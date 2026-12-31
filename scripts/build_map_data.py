#!/usr/bin/env python3
"""Build the compact Midtown map from official NYC Open Data downloads.

Sources (NYC Open Data, public domain):
  - BUILDING footprints: 5zhs-2jue
  - Street Centerline:   inkn-q76z
  - Open Space (Parks):  y6ja-fw4f

Raw downloads live in /tmp/nycdata by default. Pass --raw to override.
"""
import argparse
import json
import math
import os
import re
from datetime import date

CENTER = {"lat": 40.757, "lon": -73.986}
BOUNDS = {"north": 40.770, "south": 40.744, "west": -74.004, "east": -73.968}
M_LAT = 111132.0
M_LON = 111320.0 * math.cos(math.radians(CENTER["lat"]))
FT = 0.3048


def xy(lon, lat):
    return [
        round((lon - CENTER["lon"]) * M_LON, 2),
        round(-(lat - CENTER["lat"]) * M_LAT, 2),
    ]


def clean_ring(coords):
    pts = [xy(c[0], c[1]) for c in coords]
    if len(pts) > 1 and pts[0] == pts[-1]:
        pts = pts[:-1]
    out = []
    for p in pts:
        if not out or out[-1] != p:
            out.append(p)
    return out


def area_centroid(ring):
    n = len(ring)
    if n < 3:
        return 0.0, 0.0, 0.0
    a = cx = cz = 0.0
    for i in range(n):
        x0, z0 = ring[i]
        x1, z1 = ring[(i + 1) % n]
        cross = x0 * z1 - x1 * z0
        a += cross
        cx += (x0 + x1) * cross
        cz += (z0 + z1) * cross
    a *= 0.5
    if abs(a) < 1e-6:
        return 0.0, ring[0][0], ring[0][1]
    return abs(a), cx / (6 * a), cz / (6 * a)


def oriented_bounds(ring):
    best_len = -1.0
    best_rot = 0.0
    for i in range(len(ring)):
        x0, z0 = ring[i]
        x1, z1 = ring[(i + 1) % len(ring)]
        dx, dz = x1 - x0, z1 - z0
        length = math.hypot(dx, dz)
        if length > best_len:
            best_len = length
            best_rot = math.atan2(dz, dx)
    c, s = math.cos(-best_rot), math.sin(-best_rot)
    us, vs = [], []
    for x, z in ring:
        us.append(x * c - z * s)
        vs.append(x * s + z * c)
    return round(max(us) - min(us), 2), round(max(vs) - min(vs), 2), round(-best_rot, 4)


def polygons_of(geom):
    """Return outer rings for Polygon / MultiPolygon geometry."""
    if not geom:
        return []
    t = geom.get("type")
    coords = geom.get("coordinates") or []
    if t == "Polygon":
        return [clean_ring(coords[0])] if coords else []
    if t == "MultiPolygon":
        return [clean_ring(poly[0]) for poly in coords if poly]
    return []


def lines_of(geom):
    if not geom:
        return []
    t = geom.get("type")
    coords = geom.get("coordinates") or []
    if t == "LineString":
        return [[xy(c[0], c[1]) for c in coords]]
    if t == "MultiLineString":
        return [[xy(c[0], c[1]) for c in line] for line in coords]
    return []


def load(path):
    with open(path, "r", encoding="utf-8") as f:
        return json.load(f)


def safe_float(value, default=0.0):
    try:
        return float(value)
    except (TypeError, ValueError):
        return default


def building_kind_default(height, area):
    if height > 160:
        return 240.0
    if area > 1400:
        return 26.0
    return 18.0


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--raw", default="/tmp/nycdata")
    ap.add_argument("--out", default="public/data/midtown.json")
    args = ap.parse_args()

    raw_b = load(os.path.join(args.raw, "buildings.json"))
    raw_s = load(os.path.join(args.raw, "streets.json"))
    raw_p = load(os.path.join(args.raw, "parks.json"))

    buildings = []
    for row in raw_b:
        height_ft = safe_float(row.get("height_roof"), 0.0)
        height = height_ft * FT
        if not (2.0 <= height <= 520.0):
            # A tiny number of rows use missing or sentinel heights.
            area_guess = safe_float(row.get("shape_area"), 0.0)
            height = building_kind_default(height, area_guess)
        for ring in polygons_of(row.get("the_geom")):
            if len(ring) < 3:
                continue
            area, cx, cz = area_centroid(ring)
            if area < 4.0:
                continue
            w, d, rot = oriented_bounds(ring)
            item = {
                "id": str(row.get("bin") or row.get("objectid") or len(buildings)),
                "pts": [v for p in ring for v in p],
                "cx": round(cx, 2),
                "cz": round(cz, 2),
                "w": w,
                "d": d,
                "rot": rot,
                "height": round(height, 2),
                "area": round(area, 2),
            }
            if row.get("name"):
                item["name"] = str(row["name"]).strip()
            year = safe_float(row.get("construction_year"), 0.0)
            if 1750 <= year <= 2027:
                item["year"] = int(year)
            buildings.append(item)

    streets = []
    for row in raw_s:
        width_ft = safe_float(row.get("streetwidth"), 0.0)
        raw_name = str(row.get("full_street_name") or row.get("stname_label") or "Street").strip()
        avenue_match = re.match(r"^(\d+)\s+Ave$", raw_name, re.I)
        if avenue_match:
            number = int(avenue_match.group(1))
            suffix = "th" if 10 <= number % 100 <= 20 else {1: "st", 2: "nd", 3: "rd"}.get(number % 10, "th")
            name = f"{number}{suffix} Avenue"
        else:
            name = raw_name.title()
        if "Broadway" in name:
            width = 24.0 if width_ft <= 0 else min(max(width_ft * FT, 18.0), 32.0)
        else:
            width = 20.0 if width_ft <= 0 else min(max(width_ft * FT, 9.0), 34.0)
        upper = name.upper()
        if any(k in upper for k in ["AVE", "AVENUE", "BROADWAY", "BOWL", "DRIVE", "PLAZA"]):
            kind = "avenue" if "BROADWAY" in upper or "AVE" in upper else "other"
        elif any(c.isdigit() for c in name):
            kind = "street"
        else:
            kind = "other"
        lanes = int(safe_float(row.get("number_total_lanes"), 2.0))
        for line in lines_of(row.get("the_geom")):
            if len(line) < 2:
                continue
            streets.append({
                "name": name,
                "width": round(width, 2),
                "lanes": max(1, min(lanes, 8)),
                "kind": kind,
                "pts": [v for p in line for v in p],
            })

    # Merge park polygons by name to keep the dataset compact.
    park_map = {}
    for row in raw_p:
        name = str(row.get("park_name") or "").strip()
        if not name:
            name = "Plaza"
        kind_raw = str(row.get("landuse") or "").lower()
        if "park" in kind_raw or "park" in name.lower():
            kind = "park"
        elif "plaza" in name.lower() or "square" in name.lower() or "mall" in name.lower():
            kind = "plaza"
        elif "garden" in name.lower():
            kind = "garden"
        else:
            kind = "green"
        rings = []
        for ring in polygons_of(row.get("the_geom")):
            if len(ring) >= 3:
                rings.append([v for p in ring for v in p])
        if rings:
            entry = park_map.setdefault(name, {"name": name, "kind": kind, "rings": []})
            entry["rings"].extend(rings)

    parks = sorted(park_map.values(), key=lambda p: p["name"])

    meta = {
        "title": "Midtown Manhattan",
        "center": CENTER,
        "bounds": BOUNDS,
        "sources": [
            {"name": "NYC Open Data — BUILDING", "dataset": "5zhs-2jue", "url": "https://data.cityofnewyork.us/City-Government/BUILDING/5zhs-2jue"},
            {"name": "NYC Open Data — Street Centerline", "dataset": "inkn-q76z", "url": "https://data.cityofnewyork.us/Transportation/Street-Centerline/inkn-q76z"},
            {"name": "NYC Open Data — Open Space (Parks)", "dataset": "y6ja-fw4f", "url": "https://data.cityofnewyork.us/City-Government/NYC-Planimetric-Database-Open-Space-Parks-/y6ja-fw4f"},
        ],
        "counts": {"buildings": len(buildings), "streets": len(streets), "parks": len(parks)},
        "heightUnit": "meters",
        "note": "Roof heights converted from feet to meters. Footprints are real; facades, landmarks and street life are procedural interpretations, not survey-grade replicas.",
        "generated": str(date.today()),
    }
    out = {"meta": meta, "buildings": buildings, "streets": streets, "parks": parks}
    os.makedirs(os.path.dirname(args.out), exist_ok=True)
    with open(args.out, "w", encoding="utf-8") as f:
        json.dump(out, f, ensure_ascii=False, separators=(",", ":"))
    print(json.dumps(meta["counts"]), "->", args.out, os.path.getsize(args.out), "bytes")
    heights = sorted(b["height"] for b in buildings)
    print("height m: min %.1f med %.1f p95 %.1f max %.1f" % (
        heights[0], heights[len(heights) // 2], heights[int(len(heights) * 0.95)], heights[-1]))
    print("tallest:", [(b.get("name", b["id"]), b["height"]) for b in sorted(buildings, key=lambda b: -b["height"])[:8]])


if __name__ == "__main__":
    main()
