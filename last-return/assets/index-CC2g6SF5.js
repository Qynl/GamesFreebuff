(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var e=`attached`,t=1e3,n=1001,r=1002,i=1003,a=1004,o=1005,s=1006,c=1007,l=1008,u=1009,d=1010,f=1011,p=1012,m=1013,h=1014,g=1015,_=1016,v=1017,y=1018,b=1020,x=35902,S=35899,C=1021,w=1022,T=1023,E=1026,D=1027,O=1028,k=1029,A=1030,ee=1031,te=1033,ne=33776,j=33777,M=33778,N=33779,re=35840,ie=35841,ae=35842,oe=35843,se=36196,ce=37492,P=37496,F=37488,le=37489,ue=37490,de=37491,fe=37808,pe=37809,me=37810,he=37811,ge=37812,_e=37813,ve=37814,ye=37815,be=37816,xe=37817,Se=37818,Ce=37819,we=37820,Te=37821,Ee=36492,De=36494,Oe=36495,ke=36283,Ae=36284,je=36285,Me=36286,Ne=2300,I=2301,Pe=2302,Fe=2303,Ie=2400,L=2401,Le=2402,R=3200,Re=`srgb`,ze=`srgb-linear`,Be=`linear`,Ve=`srgb`,He=7680,Ue=35044,We=35048,Ge=2e3;function Ke(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function qe(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function Je(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}function Ye(){let e=Je(`canvas`);return e.style.display=`block`,e}var Xe={};function Ze(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function Qe(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function z(...e){e=Qe(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function B(...e){e=Qe(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function $e(...e){let t=e.join(` `);t in Xe||(Xe[t]=!0,z(...e))}function et(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}var tt={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},nt=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},rt=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),it=1234567,at=Math.PI/180,ot=180/Math.PI;function st(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(rt[e&255]+rt[e>>8&255]+rt[e>>16&255]+rt[e>>24&255]+`-`+rt[t&255]+rt[t>>8&255]+`-`+rt[t>>16&15|64]+rt[t>>24&255]+`-`+rt[n&63|128]+rt[n>>8&255]+`-`+rt[n>>16&255]+rt[n>>24&255]+rt[r&255]+rt[r>>8&255]+rt[r>>16&255]+rt[r>>24&255]).toLowerCase()}function V(e,t,n){return Math.max(t,Math.min(n,e))}function ct(e,t){return(e%t+t)%t}function lt(e,t,n,r,i){return r+(e-t)*(i-r)/(n-t)}function ut(e,t,n){return e===t?0:(n-e)/(t-e)}function dt(e,t,n){return(1-n)*e+n*t}function ft(e,t,n,r){return dt(e,t,1-Math.exp(-n*r))}function pt(e,t=1){return t-Math.abs(ct(e,t*2)-t)}function mt(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t),e*e*(3-2*e))}function ht(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t),e*e*e*(e*(e*6-15)+10))}function gt(e,t){return e+Math.floor(Math.random()*(t-e+1))}function _t(e,t){return e+Math.random()*(t-e)}function vt(e){return e*(.5-Math.random())}function yt(e){e!==void 0&&(it=e);let t=it+=0x6d2b79f5;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function bt(e){return e*at}function xt(e){return e*ot}function St(e){return e>0&&Number.isInteger(e)&&2**Math.round(Math.log2(e))===e}function Ct(e){return 2**Math.ceil(Math.log(e)/Math.LN2)}function wt(e){return 2**Math.floor(Math.log(e)/Math.LN2)}function Tt(e,t,n,r,i){let a=Math.cos,o=Math.sin,s=a(n/2),c=o(n/2),l=a((t+r)/2),u=o((t+r)/2),d=a((t-r)/2),f=o((t-r)/2),p=a((r-t)/2),m=o((r-t)/2);switch(i){case`XYX`:e.set(s*u,c*d,c*f,s*l);break;case`YZY`:e.set(c*f,s*u,c*d,s*l);break;case`ZXZ`:e.set(c*d,c*f,s*u,s*l);break;case`XZX`:e.set(s*u,c*m,c*p,s*l);break;case`YXY`:e.set(c*p,s*u,c*m,s*l);break;case`ZYZ`:e.set(c*m,c*p,s*u,s*l);break;default:z(`MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: `+i)}}function Et(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Dt(e,t){if(t.constructor===Float32Array)return e;let n=Et(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function Ot(e,t){if(t.constructor===Float32Array)return e;let n=Et(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}var kt={DEG2RAD:at,RAD2DEG:ot,generateUUID:st,clamp:V,euclideanModulo:ct,mapLinear:lt,inverseLerp:ut,lerp:dt,damp:ft,pingpong:pt,smoothstep:mt,smootherstep:ht,randInt:gt,randFloat:_t,randFloatSpread:vt,seededRandom:yt,degToRad:bt,radToDeg:xt,isPowerOfTwo:St,ceilPowerOfTwo:Ct,floorPowerOfTwo:wt,setQuaternionFromProperEuler:Tt,normalize:Ot,denormalize:Dt},H=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=V(this.x,e.x,t.x),this.y=V(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=V(this.x,e,t),this.y=V(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(V(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(V(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},At=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:z(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(V(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},U=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Mt.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Mt.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=V(this.x,e.x,t.x),this.y=V(this.y,e.y,t.y),this.z=V(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=V(this.x,e,t),this.y=V(this.y,e,t),this.z=V(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(V(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return jt.copy(this).projectOnVector(e),this.sub(jt)}reflect(e){return this.sub(jt.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(V(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},jt=new U,Mt=new At,W=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return $e(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(Nt.makeScale(e,t)),this}rotate(e){return $e(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(Nt.makeRotation(-e)),this}translate(e,t){return $e(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(Nt.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Nt=new W,Pt=new W().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ft=new W().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function It(){let e={enabled:!0,workingColorSpace:ze,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=Rt(e.r),e.g=Rt(e.g),e.b=Rt(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=zt(e.r),e.g=zt(e.g),e.b=zt(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?Be:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[ze]:{primaries:t,whitePoint:r,transfer:Be,toXYZ:Pt,fromXYZ:Ft,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:Re},outputColorSpaceConfig:{drawingBufferColorSpace:Re}},[Re]:{primaries:t,whitePoint:r,transfer:Ve,toXYZ:Pt,fromXYZ:Ft,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:Re}}}),e}var Lt=It();function Rt(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function zt(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var Bt,Vt=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Bt===void 0&&(Bt=Je(`canvas`)),Bt.width=e.width,Bt.height=e.height;let t=Bt.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=Bt}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=Je(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=Rt(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(Rt(t[e]/255)*255):t[e]=Rt(t[e]);return{data:t,width:e.width,height:e.height}}return z(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},Ht=0,Ut=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Ht++}),this.uuid=st(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(Wt(r[t].image)):e.push(Wt(r[t]))}else e=Wt(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function Wt(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?Vt.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(z(`Texture: Unable to serialize Texture.`),{})}var Gt=0,Kt=new U,qt=class e extends nt{constructor(t=e.DEFAULT_IMAGE,r=e.DEFAULT_MAPPING,i=n,a=n,o=s,c=l,d=T,f=u,p=e.DEFAULT_ANISOTROPY,m=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Gt++}),this.uuid=st(),this.name=``,this.source=new Ut(t),this.mipmaps=[],this.mapping=r,this.channel=0,this.wrapS=i,this.wrapT=a,this.magFilter=o,this.minFilter=c,this.anisotropy=p,this.format=d,this.internalFormat=null,this.type=f,this.offset=new H(0,0),this.repeat=new H(1,1),this.center=new H(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new W,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=m,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Kt).x}get height(){return this.source.getSize(Kt).y}get depth(){return this.source.getSize(Kt).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){z(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?z(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case t:e.x-=Math.floor(e.x);break;case n:e.x=e.x<0?0:1;break;case r:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case t:e.y-=Math.floor(e.y);break;case n:e.y=e.y<0?0:1;break;case r:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};qt.DEFAULT_IMAGE=null,qt.DEFAULT_MAPPING=300,qt.DEFAULT_ANISOTROPY=1;var Jt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=.01,o=.1,s=e.elements,c=s[0],l=s[4],u=s[8],d=s[1],f=s[5],p=s[9],m=s[2],h=s[6],g=s[10];if(Math.abs(l-d)<a&&Math.abs(u-m)<a&&Math.abs(p-h)<a){if(Math.abs(l+d)<o&&Math.abs(u+m)<o&&Math.abs(p+h)<o&&Math.abs(c+f+g-3)<o)return this.set(1,0,0,0),this;t=Math.PI;let e=(c+1)/2,s=(f+1)/2,_=(g+1)/2,v=(l+d)/4,y=(u+m)/4,b=(p+h)/4;return e>s&&e>_?e<a?(n=0,r=.707106781,i=.707106781):(n=Math.sqrt(e),r=v/n,i=y/n):s>_?s<a?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(s),n=v/r,i=b/r):_<a?(n=.707106781,r=.707106781,i=0):(i=Math.sqrt(_),n=y/i,r=b/i),this.set(n,r,i,t),this}let _=Math.sqrt((h-p)*(h-p)+(u-m)*(u-m)+(d-l)*(d-l));return Math.abs(_)<.001&&(_=1),this.x=(h-p)/_,this.y=(u-m)/_,this.z=(d-l)/_,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=V(this.x,e.x,t.x),this.y=V(this.y,e.y,t.y),this.z=V(this.z,e.z,t.z),this.w=V(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=V(this.x,e,t),this.y=V(this.y,e,t),this.z=V(this.z,e,t),this.w=V(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(V(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Yt=class extends nt{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:s,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Jt(0,0,e,t),this.scissorTest=!1,this.viewport=new Jt(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new qt({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:s,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new Ut(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},Xt=class extends Yt{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Zt=class extends qt{constructor(e=null,t=1,r=1,a=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:r,depth:a},this.magFilter=i,this.minFilter=i,this.wrapR=n,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},Qt=class extends qt{constructor(e=null,t=1,r=1,a=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:r,depth:a},this.magFilter=i,this.minFilter=i,this.wrapR=n,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},$t=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/en.setFromMatrixColumn(e,0).length(),i=1/en.setFromMatrixColumn(e,1).length(),a=1/en.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(nn,e,rn)}lookAt(e,t,n){let r=this.elements;return sn.subVectors(e,t),sn.lengthSq()===0&&(sn.z=1),sn.normalize(),an.crossVectors(n,sn),an.lengthSq()===0&&(Math.abs(n.z)===1?sn.x+=1e-4:sn.z+=1e-4,sn.normalize(),an.crossVectors(n,sn)),an.normalize(),on.crossVectors(sn,an),r[0]=an.x,r[4]=on.x,r[8]=sn.x,r[1]=an.y,r[5]=on.y,r[9]=sn.y,r[2]=an.z,r[6]=on.z,r[10]=sn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],ee=r[10],te=r[14],ne=r[3],j=r[7],M=r[11],N=r[15];return i[0]=a*x+o*T+s*k+c*ne,i[4]=a*S+o*E+s*A+c*j,i[8]=a*C+o*D+s*ee+c*M,i[12]=a*w+o*O+s*te+c*N,i[1]=l*x+u*T+d*k+f*ne,i[5]=l*S+u*E+d*A+f*j,i[9]=l*C+u*D+d*ee+f*M,i[13]=l*w+u*O+d*te+f*N,i[2]=p*x+m*T+h*k+g*ne,i[6]=p*S+m*E+h*A+g*j,i[10]=p*C+m*D+h*ee+g*M,i[14]=p*w+m*O+h*te+g*N,i[3]=_*x+v*T+y*k+b*ne,i[7]=_*S+v*E+y*A+b*j,i[11]=_*C+v*D+y*ee+b*M,i[15]=_*w+v*O+y*te+b*N,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,k=_*O-v*D+y*E+b*T-x*w+S*C;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/k;return e[0]=(o*O-s*D+c*E)*A,e[1]=(r*D-n*O-i*E)*A,e[2]=(m*S-h*x+g*b)*A,e[3]=(d*x-u*S-f*b)*A,e[4]=(s*T-a*O-c*w)*A,e[5]=(t*O-r*T+i*w)*A,e[6]=(h*y-p*S-g*v)*A,e[7]=(l*S-d*y+f*v)*A,e[8]=(a*D-o*T+c*C)*A,e[9]=(n*T-t*D-i*C)*A,e[10]=(p*x-m*y+g*_)*A,e[11]=(u*y-l*x-f*_)*A,e[12]=(o*w-a*E-s*C)*A,e[13]=(t*E-n*w+r*C)*A,e[14]=(m*v-p*b-h*_)*A,e[15]=(l*b-u*v+d*_)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=en.set(r[0],r[1],r[2]).length(),o=en.set(r[4],r[5],r[6]).length(),s=en.set(r[8],r[9],r[10]).length();i<0&&(a=-a),tn.copy(this);let c=1/a,l=1/o,u=1/s;return tn.elements[0]*=c,tn.elements[1]*=c,tn.elements[2]*=c,tn.elements[4]*=l,tn.elements[5]*=l,tn.elements[6]*=l,tn.elements[8]*=u,tn.elements[9]*=u,tn.elements[10]*=u,t.setFromRotationMatrix(tn),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=Ge,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=Ge,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},en=new U,tn=new $t,nn=new U(0,0,0),rn=new U(1,1,1),an=new U,on=new U,sn=new U,cn=new $t,ln=new At,un=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(V(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-V(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(V(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-V(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(V(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-V(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:z(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return cn.makeRotationFromQuaternion(e),this.setFromRotationMatrix(cn,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return ln.setFromEuler(this),this.setFromQuaternion(ln,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};un.DEFAULT_ORDER=`XYZ`;var dn=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},fn=0,pn=new U,mn=new At,hn=new $t,gn=new U,_n=new U,vn=new U,yn=new At,bn=new U(1,0,0),xn=new U(0,1,0),Sn=new U(0,0,1),Cn={type:`added`},wn={type:`removed`},Tn={type:`childadded`,child:null},En={type:`childremoved`,child:null},Dn=class e extends nt{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:fn++}),this.uuid=st(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new U,n=new un,r=new At,i=new U(1,1,1);function a(){r.setFromEuler(n,!1)}function o(){n.setFromQuaternion(r,void 0,!1)}n._onChange(a),r._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new $t},normalMatrix:{value:new W}}),this.matrix=new $t,this.matrixWorld=new $t,this.matrixAutoUpdate=e.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new dn,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return mn.setFromAxisAngle(e,t),this.quaternion.multiply(mn),this}rotateOnWorldAxis(e,t){return mn.setFromAxisAngle(e,t),this.quaternion.premultiply(mn),this}rotateX(e){return this.rotateOnAxis(bn,e)}rotateY(e){return this.rotateOnAxis(xn,e)}rotateZ(e){return this.rotateOnAxis(Sn,e)}translateOnAxis(e,t){return pn.copy(e).applyQuaternion(this.quaternion),this.position.add(pn.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(bn,e)}translateY(e){return this.translateOnAxis(xn,e)}translateZ(e){return this.translateOnAxis(Sn,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(hn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?gn.copy(e):gn.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),_n.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?hn.lookAt(_n,gn,this.up):hn.lookAt(gn,_n,this.up),this.quaternion.setFromRotationMatrix(hn),r&&(hn.extractRotation(r.matrixWorld),mn.setFromRotationMatrix(hn),this.quaternion.premultiply(mn.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?(B(`Object3D.add: object can't be added as a child of itself.`,e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Cn),Tn.child=e,this.dispatchEvent(Tn),Tn.child=null):B(`Object3D.add: object not an instance of THREE.Object3D.`,e),this)}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(wn),En.child=e,this.dispatchEvent(En),En.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),hn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),hn.multiply(e.parent.matrixWorld)),e.applyMatrix4(hn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Cn),Tn.child=e,this.dispatchEvent(Tn),Tn.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_n,e,vn),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_n,yn,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}};Dn.DEFAULT_UP=new U(0,1,0),Dn.DEFAULT_MATRIX_AUTO_UPDATE=!0,Dn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var On=class extends Dn{constructor(){super(),this.isGroup=!0,this.type=`Group`}},kn={type:`move`},An=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new On,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new On,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new On,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n),i!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this})));o!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(kn)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new On;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},jn={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},Mn={h:0,s:0,l:0},Nn={h:0,s:0,l:0};function Pn(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var G=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let t=e;t&&t.isColor?this.copy(t):typeof t==`number`?this.setHex(t):typeof t==`string`&&this.setStyle(t)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Re){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Lt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=Lt.workingColorSpace){return this.r=e,this.g=t,this.b=n,Lt.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=Lt.workingColorSpace){if(e=ct(e,1),t=V(t,0,1),n=V(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=Pn(i,r,e+1/3),this.g=Pn(i,r,e),this.b=Pn(i,r,e-1/3)}return Lt.colorSpaceToWorking(this,r),this}setStyle(e,t=Re){function n(t){t!==void 0&&parseFloat(t)<1&&z(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:z(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);z(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Re){let n=jn[e.toLowerCase()];return n===void 0?z(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Rt(e.r),this.g=Rt(e.g),this.b=Rt(e.b),this}copyLinearToSRGB(e){return this.r=zt(e.r),this.g=zt(e.g),this.b=zt(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Re){return Lt.workingToColorSpace(Fn.copy(this),e),Math.round(V(Fn.r*255,0,255))*65536+Math.round(V(Fn.g*255,0,255))*256+Math.round(V(Fn.b*255,0,255))}getHexString(e=Re){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Lt.workingColorSpace){Lt.workingToColorSpace(Fn.copy(this),t);let n=Fn.r,r=Fn.g,i=Fn.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)s=0,c=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=Lt.workingColorSpace){return Lt.workingToColorSpace(Fn.copy(this),t),e.r=Fn.r,e.g=Fn.g,e.b=Fn.b,e}getStyle(e=Re){Lt.workingToColorSpace(Fn.copy(this),e);let t=Fn.r,n=Fn.g,r=Fn.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(Mn),this.setHSL(Mn.h+e,Mn.s+t,Mn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Mn),e.getHSL(Nn);let n=dt(Mn.h,Nn.h,t),r=dt(Mn.s,Nn.s,t),i=dt(Mn.l,Nn.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Fn=new G;G.NAMES=jn;var In=class e{constructor(e,t=25e-5){this.isFogExp2=!0,this.name=``,this.color=new G(e),this.density=t}clone(){return new e(this.color,this.density)}toJSON(){return{type:`FogExp2`,name:this.name,color:this.color.getHex(),density:this.density}}},Ln=class extends Dn{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new un,this.environmentIntensity=1,this.environmentRotation=new un,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Rn=new U,zn=new U,Bn=new U,Vn=new U,Hn=new U,Un=new U,Wn=new U,Gn=new U,Kn=new U,qn=new U,Jn=new Jt,Yn=new Jt,Xn=new Jt,Zn=class e{constructor(e=new U,t=new U,n=new U){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),Rn.subVectors(e,t),r.cross(Rn);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){Rn.subVectors(r,t),zn.subVectors(n,t),Bn.subVectors(e,t);let a=Rn.dot(Rn),o=Rn.dot(zn),s=Rn.dot(Bn),c=zn.dot(zn),l=zn.dot(Bn),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,Vn)!==null&&Vn.x>=0&&Vn.y>=0&&Vn.x+Vn.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,Vn)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,Vn.x),s.addScaledVector(a,Vn.y),s.addScaledVector(o,Vn.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return Jn.setScalar(0),Yn.setScalar(0),Xn.setScalar(0),Jn.fromBufferAttribute(e,t),Yn.fromBufferAttribute(e,n),Xn.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(Jn,i.x),a.addScaledVector(Yn,i.y),a.addScaledVector(Xn,i.z),a}static isFrontFacing(e,t,n,r){return Rn.subVectors(n,t),zn.subVectors(e,t),Rn.cross(zn).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Rn.subVectors(this.c,this.b),zn.subVectors(this.a,this.b),Rn.cross(zn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;Hn.subVectors(r,n),Un.subVectors(i,n),Gn.subVectors(e,n);let s=Hn.dot(Gn),c=Un.dot(Gn);if(s<=0&&c<=0)return t.copy(n);Kn.subVectors(e,r);let l=Hn.dot(Kn),u=Un.dot(Kn);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(Hn,a);qn.subVectors(e,i);let f=Hn.dot(qn),p=Un.dot(qn);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(Un,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return Wn.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(Wn,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(Hn,a).addScaledVector(Un,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Qn=class{constructor(e=new U(1/0,1/0,1/0),t=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(er.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(er.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=er.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,er):er.fromBufferAttribute(r,t),er.applyMatrix4(e.matrixWorld),this.expandByPoint(er);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),tr.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),tr.copy(e.boundingBox)),tr.applyMatrix4(e.matrixWorld),this.union(tr)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,er),er.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(cr),lr.subVectors(this.max,cr),nr.subVectors(e.a,cr),rr.subVectors(e.b,cr),ir.subVectors(e.c,cr),ar.subVectors(rr,nr),or.subVectors(ir,rr),sr.subVectors(nr,ir);let t=[0,-ar.z,ar.y,0,-or.z,or.y,0,-sr.z,sr.y,ar.z,0,-ar.x,or.z,0,-or.x,sr.z,0,-sr.x,-ar.y,ar.x,0,-or.y,or.x,0,-sr.y,sr.x,0];return!fr(t,nr,rr,ir,lr)||(t=[1,0,0,0,1,0,0,0,1],!fr(t,nr,rr,ir,lr))?!1:(ur.crossVectors(ar,or),t=[ur.x,ur.y,ur.z],fr(t,nr,rr,ir,lr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,er).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(er).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||($n[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),$n[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),$n[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),$n[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),$n[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),$n[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),$n[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),$n[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints($n)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},$n=[new U,new U,new U,new U,new U,new U,new U,new U],er=new U,tr=new Qn,nr=new U,rr=new U,ir=new U,ar=new U,or=new U,sr=new U,cr=new U,lr=new U,ur=new U,dr=new U;function fr(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){dr.fromArray(e,a);let o=i.x*Math.abs(dr.x)+i.y*Math.abs(dr.y)+i.z*Math.abs(dr.z),s=t.dot(dr),c=n.dot(dr),l=r.dot(dr);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var pr=new U,mr=new H,hr=0,gr=class extends nt{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:hr++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=Ue,this.updateRanges=[],this.gpuType=g,this.version=0,this._normalizationScale=e===void 0?void 0:Et(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)mr.fromBufferAttribute(this,t),mr.applyMatrix3(e),this.setXY(t,mr.x,mr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)pr.fromBufferAttribute(this,t),pr.applyMatrix3(e),this.setXYZ(t,pr.x,pr.y,pr.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)pr.fromBufferAttribute(this,t),pr.applyMatrix4(e),this.setXYZ(t,pr.x,pr.y,pr.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)pr.fromBufferAttribute(this,t),pr.applyNormalMatrix(e),this.setXYZ(t,pr.x,pr.y,pr.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)pr.fromBufferAttribute(this,t),pr.transformDirection(e),this.setXYZ(t,pr.x,pr.y,pr.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?Dt(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?Ot(e,this.array):Math.round(e*t)}},_r=class extends gr{constructor(e,t,n){super(new Uint16Array(e),t,n)}},vr=class extends gr{constructor(e,t,n){super(new Uint32Array(e),t,n)}},yr=class extends gr{constructor(e,t,n){super(new Float32Array(e),t,n)}},br=new Qn,xr=new U,Sr=new U,Cr=class{constructor(e=new U,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?br.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;xr.subVectors(e,this.center);let t=xr.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(xr,n/e),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Sr.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(xr.copy(e.center).add(Sr)),this.expandByPoint(xr.copy(e.center).sub(Sr))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},wr=0,Tr=new $t,Er=new Dn,Dr=new U,Or=new Qn,kr=new Qn,Ar=new U,jr=class e extends nt{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:wr++}),this.uuid=st(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(Ke(e)?vr:_r)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new W().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Tr.makeRotationFromQuaternion(e),this.applyMatrix4(Tr),this}rotateX(e){return Tr.makeRotationX(e),this.applyMatrix4(Tr),this}rotateY(e){return Tr.makeRotationY(e),this.applyMatrix4(Tr),this}rotateZ(e){return Tr.makeRotationZ(e),this.applyMatrix4(Tr),this}translate(e,t,n){return Tr.makeTranslation(e,t,n),this.applyMatrix4(Tr),this}scale(e,t,n){return Tr.makeScale(e,t,n),this.applyMatrix4(Tr),this}lookAt(e){return Er.lookAt(e),Er.updateMatrix(),this.applyMatrix4(Er.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Dr).negate(),this.translate(Dr.x,Dr.y,Dr.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new yr(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&z(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Qn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)B(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];Or.setFromBufferAttribute(n),this.morphTargetsRelative?(Ar.addVectors(this.boundingBox.min,Or.min),this.boundingBox.expandByPoint(Ar),Ar.addVectors(this.boundingBox.max,Or.max),this.boundingBox.expandByPoint(Ar)):(this.boundingBox.expandByPoint(Or.min),this.boundingBox.expandByPoint(Or.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&B(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Cr);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)B(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new U,1/0);else if(e){let n=this.boundingSphere.center;if(Or.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];kr.setFromBufferAttribute(n),this.morphTargetsRelative?(Ar.addVectors(Or.min,kr.min),Or.expandByPoint(Ar),Ar.addVectors(Or.max,kr.max),Or.expandByPoint(Ar)):(Or.expandByPoint(kr.min),Or.expandByPoint(kr.max))}Or.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)Ar.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(Ar));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)Ar.fromBufferAttribute(a,t),o&&(Dr.fromBufferAttribute(e,t),Ar.add(Dr)),r=Math.max(r,n.distanceToSquared(Ar))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&B(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){B(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new gr(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new U,s[e]=new U;let l=new U,u=new U,d=new U,f=new H,p=new H,m=new H,h=new U,g=new U;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=r+i;t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new U,b=new U,x=new U,S=new U;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new gr(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new U,i=new U,a=new U,o=new U,s=new U,c=new U,l=new U,u=new U;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Ar.fromBufferAttribute(e,t),Ar.normalize(),e.setXYZ(t,Ar.x,Ar.y,Ar.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new gr(a,r,i)}if(this.index===null)return z(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},Mr=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e===void 0?0:e.length/t,this.usage=Ue,this.updateRanges=[],this.version=0,this.uuid=st()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,i=this.stride;r<i;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Nr(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),r=new this.constructor(n,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Nr(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Nr(e){return e.buffer._uuid===void 0&&(e.buffer._uuid=st()),e.byteOffset===0&&e.byteLength===e.buffer.byteLength?e.buffer._uuid:e.buffer._uuid+`:`+e.byteOffset+`:`+e.byteLength}var Pr=new U,Fr=class e{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name=``,this.data=e,this.itemSize=t,this.offset=n,this.normalized=r,this._normalizationScale=e===void 0?void 0:Et(e.array)}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Pr.fromBufferAttribute(this,t),Pr.applyMatrix4(e),this.setXYZ(t,Pr.x,Pr.y,Pr.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Pr.fromBufferAttribute(this,t),Pr.applyNormalMatrix(e),this.setXYZ(t,Pr.x,Pr.y,Pr.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Pr.fromBufferAttribute(this,t),Pr.transformDirection(e),this.setXYZ(t,Pr.x,Pr.y,Pr.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=i,this}clone(t){if(t===void 0){Ze(`InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return new gr(new this.array.constructor(e),this.itemSize,this.normalized)}return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new e(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Ze(`InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t===void 0?Dt(e,this.data.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?Ot(e,this.data.array):Math.round(e*t)}},Ir=new U,Lr=new U,Rr=new W,zr=class{constructor(e=new U(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=Ir.subVectors(n,t).cross(Lr.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(Ir),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Rr.getNormalMatrix(e),r=this.coplanarPoint(Ir).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Br=0,Vr=class extends nt{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Br++}),this.uuid=st(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new G(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=He,this.stencilZFail=He,this.stencilZPass=He,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){z(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?z(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new G().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new zr().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new H().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new H().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},Hr=class extends Vr{constructor(e){super(),this.isSpriteMaterial=!0,this.type=`SpriteMaterial`,this.color=new G(0xffffff),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Ur,Wr=new U,Gr=new U,Kr=new U,qr=new H,Jr=new H,Yr=new $t,Xr=new U,Zr=new U,Qr=new U,$r=new H,ei=new H,ti=new H,ni=class extends Dn{constructor(e=new Hr){if(super(),this.isSprite=!0,this.type=`Sprite`,Ur===void 0){Ur=new jr;let e=new Mr(new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),5);Ur.setIndex([0,1,2,0,2,3]),Ur.setAttribute(`position`,new Fr(e,3,0,!1)),Ur.setAttribute(`uv`,new Fr(e,2,3,!1))}this.geometry=Ur,this.material=e,this.center=new H(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&B(`Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.`),Gr.setFromMatrixScale(this.matrixWorld),Yr.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Kr.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Gr.multiplyScalar(-Kr.z);let n=this.material.rotation,r,i;n!==0&&(i=Math.cos(n),r=Math.sin(n));let a=this.center;ri(Xr.set(-.5,-.5,0),Kr,a,Gr,r,i),ri(Zr.set(.5,-.5,0),Kr,a,Gr,r,i),ri(Qr.set(.5,.5,0),Kr,a,Gr,r,i),$r.set(0,0),ei.set(1,0),ti.set(1,1);let o=e.ray.intersectTriangle(Xr,Zr,Qr,!1,Wr);if(o===null&&(ri(Zr.set(-.5,.5,0),Kr,a,Gr,r,i),ei.set(0,1),o=e.ray.intersectTriangle(Xr,Qr,Zr,!1,Wr),o===null))return;let s=e.ray.origin.distanceTo(Wr);s<e.near||s>e.far||t.push({distance:s,point:Wr.clone(),uv:Zn.getInterpolation(Wr,Xr,Zr,Qr,$r,ei,ti,new H),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t}};function ri(e,t,n,r,i,a){qr.subVectors(e,n).addScalar(.5).multiply(r),i===void 0?Jr.copy(qr):(Jr.x=a*qr.x-i*qr.y,Jr.y=i*qr.x+a*qr.y),e.copy(t),e.x+=Jr.x,e.y+=Jr.y,e.applyMatrix4(Yr)}var ii=new U,ai=new U,oi=new U,si=new U,ci=class{constructor(e=new U,t=new U(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ii)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ii.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ii.copy(this.origin).addScaledVector(this.direction,t),ii.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){ai.copy(e).add(t).multiplyScalar(.5),oi.copy(t).sub(e).normalize(),si.copy(this.origin).sub(ai);let i=e.distanceTo(t)*.5,a=-this.direction.dot(oi),o=si.dot(this.direction),s=-si.dot(oi),c=si.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(ai).addScaledVector(oi,d),f}intersectSphere(e,t){if(e.radius<0)return null;ii.subVectors(e.center,this.origin);let n=ii.dot(this.direction),r=ii.dot(ii)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,ii)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,k,A,ee,te,ne;if(y>=b&&y>=x?(w=s,D=u,A=p,ne=g,s>=0?(S=c,C=l,T=d,E=f,O=m,k=h,ee=_,te=v):(S=l,C=c,T=f,E=d,O=h,k=m,ee=v,te=_)):b>=x?(w=c,D=d,A=m,ne=_,c>=0?(S=l,C=s,T=f,E=u,O=h,k=p,ee=v,te=g):(S=s,C=l,T=u,E=f,O=p,k=h,ee=g,te=v)):(w=l,D=f,A=h,ne=v,l>=0?(S=s,C=c,T=u,E=d,O=p,k=m,ee=g,te=_):(S=c,C=s,T=d,E=u,O=m,k=p,ee=_,te=g)),w===0)return null;let j=S/w,M=C/w,N=1/w,re=T-j*D,ie=E-M*D,ae=O-j*A,oe=k-M*A,se=ee-j*ne,ce=te-M*ne,P=se*oe-ce*ae,F=re*ce-ie*se,le=ae*ie-oe*re;if(r){if(P<0||F<0||le<0)return null}else if((P<0||F<0||le<0)&&(P>0||F>0||le>0))return null;let ue=P+F+le;if(ue===0)return null;let de=N*(P*D+F*A+le*ne);return(ue>0?de<0:de>0)?null:this.at(de/ue,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},li=class extends Vr{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new G(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new un,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},ui=new $t,di=new ci,fi=new Cr,pi=new U,mi=new U,hi=new U,gi=new U,_i=new U,vi=new U,yi=new U,bi=new U,xi=class extends Dn{constructor(e=new jr,t=new li){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,i=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(i&&o){vi.set(0,0,0);for(let n=0,r=i.length;n<r;n++){let r=o[n],s=i[n];r!==0&&(_i.fromBufferAttribute(s,e),a?vi.addScaledVector(_i,r):vi.addScaledVector(_i.sub(t),r))}t.add(vi)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),fi.copy(n.boundingSphere),fi.applyMatrix4(i),di.copy(e.ray).recast(e.near),fi.containsPoint(di.origin)===!1&&(di.intersectSphere(fi,pi)===null||di.origin.distanceToSquared(pi)>(e.far-e.near)**2)||(ui.copy(i).invert(),di.copy(e.ray).applyMatrix4(ui),(n.boundingBox===null||di.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,di)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);r=Ci(this,p,e,n,c,l,u,a,d,f),r&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);r=Ci(this,a,e,n,c,l,u,i,s,f),r&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;r=Ci(this,p,e,n,c,l,u,a,s,d),r&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;r=Ci(this,a,e,n,c,l,u,i,o,d),r&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function Si(e,t,n,r,i,a,o,s){let c;if(c=t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s),c===null)return null;bi.copy(s),bi.applyMatrix4(e.matrixWorld);let l=n.ray.origin.distanceTo(bi);return l<n.near||l>n.far?null:{distance:l,point:bi.clone(),object:e}}function Ci(e,t,n,r,i,a,o,s,c,l){e.getVertexPosition(s,mi),e.getVertexPosition(c,hi),e.getVertexPosition(l,gi);let u=Si(e,t,n,r,mi,hi,gi,yi);if(u){let e=new U;Zn.getBarycoord(yi,mi,hi,gi,e),i&&(u.uv=Zn.getInterpolatedAttribute(i,s,c,l,e,new H)),a&&(u.uv1=Zn.getInterpolatedAttribute(a,s,c,l,e,new H)),o&&(u.normal=Zn.getInterpolatedAttribute(o,s,c,l,e,new U),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let t={a:s,b:c,c:l,normal:new U,materialIndex:0};Zn.getNormal(mi,hi,gi,t.normal),u.face=t,u.barycoord=e}return u}var wi=new Jt,Ti=new Jt,Ei=new Jt,Di=new Jt,Oi=new $t,ki=new U,Ai=new Cr,ji=new $t,Mi=new ci,Ni=class extends xi{constructor(t,n){super(t,n),this.isSkinnedMesh=!0,this.type=`SkinnedMesh`,this.bindMode=e,this.bindMatrix=new $t,this.bindMatrixInverse=new $t,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Qn),this.boundingBox.makeEmpty();let t=e.getAttribute(`position`);for(let e=0;e<t.count;e++)this.getVertexPosition(e,ki),this.boundingBox.expandByPoint(ki)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Cr),this.boundingSphere.makeEmpty();let t=e.getAttribute(`position`);for(let e=0;e<t.count;e++)this.getVertexPosition(e,ki),this.boundingSphere.expandByPoint(ki)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}raycast(e,t){let n=this.material,r=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ai.copy(this.boundingSphere),Ai.applyMatrix4(r),e.ray.intersectsSphere(Ai)!==!1&&(ji.copy(r).invert(),Mi.copy(e.ray).applyMatrix4(ji),(this.boundingBox===null||Mi.intersectsBox(this.boundingBox)!==!1)&&this._computeIntersections(e,t,Mi)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new Jt,t=this.geometry.attributes.skinWeight;for(let n=0,r=t.count;n<r;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r===1/0?e.set(1,0,0,0):e.multiplyScalar(r),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===`attached`?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===`detached`?this.bindMatrixInverse.copy(this.bindMatrix).invert():z(`SkinnedMesh: Unrecognized bindMode: `+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,r=this.geometry;Ti.fromBufferAttribute(r.attributes.skinIndex,e),Ei.fromBufferAttribute(r.attributes.skinWeight,e),t.isVector4?(wi.copy(t),t.set(0,0,0,0)):(wi.set(t.x,t.y,t.z,1),t.set(0,0,0)),wi.applyMatrix4(this.bindMatrix);for(let e=0;e<4;e++){let r=Ei.getComponent(e);if(r!==0){let i=Ti.getComponent(e);Oi.multiplyMatrices(n.bones[i].matrixWorld,n.boneInverses[i]),t.addScaledVector(Di.copy(wi).applyMatrix4(Oi),r)}}return t.isVector4&&(t.w=wi.w),t.applyMatrix4(this.bindMatrixInverse)}},Pi=class extends Dn{constructor(){super(),this.isBone=!0,this.type=`Bone`}},Fi=class extends qt{constructor(e=null,t=1,n=1,r,a,o,s,c,l=i,u=i,d,f){super(null,o,s,c,l,u,r,a,d,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Ii=new $t,Li=new $t,Ri=class e{constructor(e=[],t=[]){this.uuid=st(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){z(`Skeleton: Number of inverse bone matrices does not match amount of bones.`),this.boneInverses=[];for(let e=0,t=this.bones.length;e<t;e++)this.boneInverses.push(new $t)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let t=new $t;this.bones[e]&&t.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(t)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let t=this.bones[e];t&&t.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let t=this.bones[e];t&&(t.parent&&t.parent.isBone?(t.matrix.copy(t.parent.matrixWorld).invert(),t.matrix.multiply(t.matrixWorld)):t.matrix.copy(t.matrixWorld),t.matrix.decompose(t.position,t.quaternion,t.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,r=this.boneTexture;for(let r=0,i=e.length;r<i;r++){let i=e[r]?e[r].matrixWorld:Li;Ii.multiplyMatrices(i,t[r]),Ii.toArray(n,r*16)}r!==null&&(r.needsUpdate=!0)}clone(){return new e(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Fi(t,e,e,T,g);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let n=this.bones[t];if(n.name===e)return n}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,r=e.bones.length;n<r;n++){let r=e.bones[n],i=t[r];i===void 0&&(z(`Skeleton: No bone found with UUID:`,r),i=new Pi),this.bones.push(i),this.boneInverses.push(new $t().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:`Skeleton`,generator:`Skeleton.toJSON`},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let r=0,i=t.length;r<i;r++){let i=t[r];e.bones.push(i.uuid);let a=n[r];e.boneInverses.push(a.toArray())}return e}},zi=new Cr,Bi=new H(.5,.5),Vi=new U,Hi=class{constructor(e=new zr,t=new zr,n=new zr,r=new zr,i=new zr,a=new zr){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Ge,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),zi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),zi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(zi)}intersectsSprite(e){return zi.center.set(0,0,0),zi.radius=.7071067811865476+Bi.distanceTo(e.center),zi.applyMatrix4(e.matrixWorld),this.intersectsSphere(zi)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(Vi.x=r.normal.x>0?e.max.x:e.min.x,Vi.y=r.normal.y>0?e.max.y:e.min.y,Vi.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Vi)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Ui=new $t,Wi=class e{constructor(){this.coordinateSystem=Ge,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];Ui.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new Hi),n[e].setFromProjectionMatrix(Ui,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new Hi),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},Gi=class extends Vr{constructor(e){super(),this.isPointsMaterial=!0,this.type=`PointsMaterial`,this.color=new G(0xffffff),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Ki=new $t,qi=new ci,Ji=new Cr,Yi=new U,Xi=class extends Dn{constructor(e=new jr,t=new Gi){super(),this.isPoints=!0,this.type=`Points`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ji.copy(n.boundingSphere),Ji.applyMatrix4(r),Ji.radius+=i,e.ray.intersectsSphere(Ji)===!1)return;Ki.copy(r).invert(),qi.copy(e.ray).applyMatrix4(Ki);let o=i/((this.scale.x+this.scale.y+this.scale.z)/3),s=o*o,c=n.index,l=n.attributes.position;if(c!==null){let n=Math.max(0,a.start),i=Math.min(c.count,a.start+a.count);for(let a=n,o=i;a<o;a++){let n=c.getX(a);Yi.fromBufferAttribute(l,n),Zi(Yi,n,s,r,e,t,this)}}else{let n=Math.max(0,a.start),i=Math.min(l.count,a.start+a.count);for(let a=n,o=i;a<o;a++)Yi.fromBufferAttribute(l,a),Zi(Yi,a,s,r,e,t,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function Zi(e,t,n,r,i,a,o){let s=qi.distanceSqToPoint(e);if(s<n){let n=new U;qi.closestPointToPoint(e,n),n.applyMatrix4(r);let c=i.ray.origin.distanceTo(n);if(c<i.near||c>i.far)return;a.push({distance:c,distanceToRay:Math.sqrt(s),point:n,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var Qi=class extends qt{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},$i=class extends qt{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},ea=class extends qt{constructor(e,t,n=h,r,a,o,s=i,c=i,l,u=E,d=1){if(u!==1026&&u!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:d},r,a,o,s,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Ut(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},ta=class extends ea{constructor(e,t=h,n=301,r,a,o=i,s=i,c,l=E){let u={width:e,height:e,depth:1},d=[u,u,u,u,u,u];super(e,e,t,n,r,a,o,s,c,l),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},na=class extends qt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},ra=class e extends jr{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new yr(c,3)),this.setAttribute(`normal`,new yr(l,3)),this.setAttribute(`uv`,new yr(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new U;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},ia=class e extends jr{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;_(),a===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(l),this.setAttribute(`position`,new yr(u,3)),this.setAttribute(`normal`,new yr(d,3)),this.setAttribute(`uv`,new yr(f,2));function _(){let a=new U,_=new U,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v}function v(n){let i=p,a=new H,m=new U,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},aa=class e extends ia{constructor(e=1,t=1,n=32,r=1,i=!1,a=0,o=Math.PI*2){super(0,e,t,n,r,i,a,o),this.type=`ConeGeometry`,this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:i,thetaStart:a,thetaLength:o}}static fromJSON(t){return new e(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},oa=class e extends jr{constructor(e=[],t=[],n=1,r=0){super(),this.type=`PolyhedronGeometry`,this.parameters={vertices:e,indices:t,radius:n,detail:r};let i=[],a=[];o(r),c(n),l(),this.setAttribute(`position`,new yr(i,3)),this.setAttribute(`normal`,new yr(i.slice(),3)),this.setAttribute(`uv`,new yr(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(e){let n=new U,r=new U,i=new U;for(let a=0;a<t.length;a+=3)f(t[a+0],n),f(t[a+1],r),f(t[a+2],i),s(n,r,i,e)}function s(e,t,n,r){let i=r+1,a=[];for(let r=0;r<=i;r++){a[r]=[];let o=e.clone().lerp(n,r/i),s=t.clone().lerp(n,r/i),c=i-r;for(let e=0;e<=c;e++)e===0&&r===i?a[r][e]=o:a[r][e]=o.clone().lerp(s,e/c)}for(let e=0;e<i;e++)for(let t=0;t<2*(i-e)-1;t++){let n=Math.floor(t/2);t%2==0?(d(a[e][n+1]),d(a[e+1][n]),d(a[e][n])):(d(a[e][n+1]),d(a[e+1][n+1]),d(a[e+1][n]))}}function c(e){let t=new U;for(let n=0;n<i.length;n+=3)t.x=i[n+0],t.y=i[n+1],t.z=i[n+2],t.normalize().multiplyScalar(e),i[n+0]=t.x,i[n+1]=t.y,i[n+2]=t.z}function l(){let e=new U;for(let t=0;t<i.length;t+=3){e.x=i[t+0],e.y=i[t+1],e.z=i[t+2];let n=h(e)/2/Math.PI+.5,r=g(e)/Math.PI+.5;a.push(n,1-r)}p(),u()}function u(){for(let e=0;e<a.length;e+=6){let t=a[e+0],n=a[e+2],r=a[e+4];Math.max(t,n,r)>.9&&Math.min(t,n,r)<.1&&(t<.2&&(a[e+0]+=1),n<.2&&(a[e+2]+=1),r<.2&&(a[e+4]+=1))}}function d(e){i.push(e.x,e.y,e.z)}function f(t,n){let r=t*3;n.x=e[r+0],n.y=e[r+1],n.z=e[r+2]}function p(){let e=new U,t=new U,n=new U,r=new U,o=new H,s=new H,c=new H;for(let l=0,u=0;l<i.length;l+=9,u+=6){e.set(i[l+0],i[l+1],i[l+2]),t.set(i[l+3],i[l+4],i[l+5]),n.set(i[l+6],i[l+7],i[l+8]),o.set(a[u+0],a[u+1]),s.set(a[u+2],a[u+3]),c.set(a[u+4],a[u+5]),r.copy(e).add(t).add(n).divideScalar(3);let d=h(r);m(o,u+0,e,d),m(s,u+2,t,d),m(c,u+4,n,d)}}function m(e,t,n,r){r<0&&e.x===1&&(a[t]=e.x-1),n.x===0&&n.z===0&&(a[t]=r/2/Math.PI+.5)}function h(e){return Math.atan2(e.z,-e.x)}function g(e){return Math.atan2(-e.y,Math.sqrt(e.x*e.x+e.z*e.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.vertices,t.indices,t.radius,t.detail)}},sa=class e extends oa{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1];super(r,[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type=`IcosahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},ca=class e extends jr{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new yr(p,3)),this.setAttribute(`normal`,new yr(m,3)),this.setAttribute(`uv`,new yr(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},la=class e extends jr{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new U,d=new U,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new yr(p,3)),this.setAttribute(`normal`,new yr(m,3)),this.setAttribute(`uv`,new yr(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},ua=class e extends jr{constructor(e=1,t=.4,n=12,r=48,i=Math.PI*2,a=0,o=Math.PI*2){super(),this.type=`TorusGeometry`,this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:i,thetaStart:a,thetaLength:o},n=Math.floor(n),r=Math.floor(r);let s=[],c=[],l=[],u=[],d=new U,f=new U,p=new U;for(let s=0;s<=n;s++){let m=a+s/n*o;for(let a=0;a<=r;a++){let o=a/r*i;f.x=(e+t*Math.cos(m))*Math.cos(o),f.y=(e+t*Math.cos(m))*Math.sin(o),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),d.x=e*Math.cos(o),d.y=e*Math.sin(o),p.subVectors(f,d).normalize(),l.push(p.x,p.y,p.z),u.push(a/r),u.push(s/n)}}for(let e=1;e<=n;e++)for(let t=1;t<=r;t++){let n=(r+1)*e+t-1,i=(r+1)*(e-1)+t-1,a=(r+1)*(e-1)+t,o=(r+1)*e+t;s.push(n,i,o),s.push(i,a,o)}this.setIndex(s),this.setAttribute(`position`,new yr(c,3)),this.setAttribute(`normal`,new yr(l,3)),this.setAttribute(`uv`,new yr(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function da(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(pa(i))i.isRenderTargetTexture?(z(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(pa(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function fa(e){let t={};for(let n=0;n<e.length;n++){let r=da(e[n]);for(let e in r)t[e]=r[e]}return t}function pa(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function ma(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function ha(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Lt.workingColorSpace}var ga={clone:da,merge:fa},_a=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,va=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ya=class extends Vr{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=_a,this.fragmentShader=va,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=da(e.uniforms),this.uniformsGroups=ma(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new G().setHex(r.value);break;case`v2`:this.uniforms[n].value=new H().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new U().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new Jt().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new W().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new $t().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},ba=class extends ya{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},xa=class extends Vr{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type=`MeshStandardMaterial`,this.defines={STANDARD:``},this.color=new G(0xffffff),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new G(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new H(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new un,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:``},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Sa=class extends xa{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:``,PHYSICAL:``},this.type=`MeshPhysicalMaterial`,this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new H(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return V(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new G(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new G(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new G(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return $e(`MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".`),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){$e(`MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".`),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:``,PHYSICAL:``},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},Ca=class extends Vr{constructor(e){super(),this.isMeshNormalMaterial=!0,this.type=`MeshNormalMaterial`,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new H(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.setValues(e)}copy(e){return super.copy(e),this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.flatShading=e.flatShading,this}},wa=class extends Vr{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=R,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Ta=class extends Vr{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Ea(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function Da(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var Oa=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],i=t[n-1],i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},ka=class extends Oa{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ie,endingEnd:Ie}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case L:i=e,o=2*t-n;break;case Le:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case L:a=e,s=2*n-t;break;case Le:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},Aa=class extends Oa{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},ja=class extends Oa{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Ma=class extends Oa{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=Fa(n,t,g,y,r);i[p]=Na(x,o,_,b,m)}return i}};function Na(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function Pa(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function Fa(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=Na(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=Pa(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var Ia=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=Ea(t,this.TimeBufferType),this.values=Ea(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Ea(e.times,Array),values:Ea(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),Da(e.settings)&&(n.settings={inTangents:Ea(e.settings.inTangents,Array),outTangents:Ea(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new ja(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Aa(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new ka(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Ma(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Ne:t=this.InterpolantFactoryMethodDiscrete;break;case I:t=this.InterpolantFactoryMethodLinear;break;case Pe:t=this.InterpolantFactoryMethodSmooth;break;case Fe:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return z(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ne;case this.InterpolantFactoryMethodLinear:return I;case this.InterpolantFactoryMethodSmooth:return Pe;case this.InterpolantFactoryMethodBezier:return Fe}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;Da(this.settings)&&(La(this.settings.inTangents,e),La(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;Da(this.settings)&&(Ra(this.settings.inTangents,e),Ra(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(B(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(B(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){B(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){B(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&qe(r))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){B(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===Pe,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,Da(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function La(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function Ra(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}Ia.prototype.ValueTypeName=``,Ia.prototype.TimeBufferType=Float32Array,Ia.prototype.ValueBufferType=Float32Array,Ia.prototype.DefaultInterpolation=I;var za=class extends Ia{constructor(e,t,n){super(e,t,n)}};za.prototype.ValueTypeName=`bool`,za.prototype.ValueBufferType=Array,za.prototype.DefaultInterpolation=Ne,za.prototype.InterpolantFactoryMethodLinear=void 0,za.prototype.InterpolantFactoryMethodSmooth=void 0;var Ba=class extends Ia{constructor(e,t,n,r){super(e,t,n,r)}};Ba.prototype.ValueTypeName=`color`;var Va=class extends Ia{constructor(e,t,n,r){super(e,t,n,r)}};Va.prototype.ValueTypeName=`number`;var Ha=class extends Oa{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)At.slerpFlat(i,0,a,c-o,a,c,s);return i}},Ua=class extends Ia{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new Ha(this.times,this.values,this.getValueSize(),e)}};Ua.prototype.ValueTypeName=`quaternion`,Ua.prototype.InterpolantFactoryMethodSmooth=void 0;var Wa=class extends Ia{constructor(e,t,n){super(e,t,n)}};Wa.prototype.ValueTypeName=`string`,Wa.prototype.ValueBufferType=Array,Wa.prototype.DefaultInterpolation=Ne,Wa.prototype.InterpolantFactoryMethodLinear=void 0,Wa.prototype.InterpolantFactoryMethodSmooth=void 0;var Ga=class extends Ia{constructor(e,t,n,r){super(e,t,n,r)}};Ga.prototype.ValueTypeName=`vector`;var Ka=class extends Dn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new G(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},qa=class extends Ka{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type=`HemisphereLight`,this.position.copy(Dn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new G(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Ja=new $t,Ya=new U,Xa=new U,Za=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new H(512,512),this.mapType=u,this.map=null,this.mapPass=null,this.matrix=new $t,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Hi,this._frameExtents=new H(1,1),this._viewportCount=1,this._viewports=[new Jt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Ya.setFromMatrixPosition(e.matrixWorld),t.position.copy(Ya),Xa.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Xa),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){Ja.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Ja,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(Ja)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Qa=new U,$a=new At,eo=new U,to=class extends Dn{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new $t,this.projectionMatrix=new $t,this.projectionMatrixInverse=new $t,this.coordinateSystem=Ge,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Qa,$a,eo),eo.x===1&&eo.y===1&&eo.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Qa,$a,eo.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(Qa,$a,eo),eo.x===1&&eo.y===1&&eo.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Qa,$a,eo.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},no=new U,ro=new H,io=new H,ao=class extends to{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=ot*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(at*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ot*2*Math.atan(Math.tan(at*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){no.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(no.x,no.y).multiplyScalar(-e/no.z),no.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(no.x,no.y).multiplyScalar(-e/no.z)}getViewSize(e,t){return this.getViewBounds(e,ro,io),t.subVectors(io,ro)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(at*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},oo=class extends Za{constructor(){super(new ao(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=ot*2*e.angle*this.focus,r=this.mapSize.width/this.mapSize.height*this.aspect,i=e.distance||t.far;(n!==t.fov||r!==t.aspect||i!==t.far)&&(t.fov=n,t.aspect=r,t.far=i,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},so=class extends Ka{constructor(e,t,n=0,r=Math.PI/3,i=0,a=2){super(e,t),this.isSpotLight=!0,this.type=`SpotLight`,this.position.copy(Dn.DEFAULT_UP),this.updateMatrix(),this.target=new Dn,this.distance=n,this.angle=r,this.penumbra=i,this.decay=a,this.map=null,this.shadow=new oo}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},co=class extends Za{constructor(){super(new ao(90,1,.5,500)),this.isPointLightShadow=!0}},lo=class extends Ka{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type=`PointLight`,this.distance=n,this.decay=r,this.shadow=new co}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},uo=class extends to{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},fo=-90,po=1,mo=class extends Dn{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new ao(fo,po,e,t);r.layers=this.layers,this.add(r);let i=new ao(fo,po,e,t);i.layers=this.layers,this.add(i);let a=new ao(fo,po,e,t);a.layers=this.layers,this.add(a);let o=new ao(fo,po,e,t);o.layers=this.layers,this.add(o);let s=new ao(fo,po,e,t);s.layers=this.layers,this.add(s);let c=new ao(fo,po,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},ho=class extends ao{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},go=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=_o.bind(this),e.addEventListener(`visibilitychange`,this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener(`visibilitychange`,this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e===void 0?performance.now():e)-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function _o(){this._document.hidden===!1&&this.reset()}var vo=`\\[\\]\\.:\\/`,yo=RegExp(`[\\[\\]\\.:\\/]`,`g`),bo=`[^\\[\\]\\.:\\/]`,xo=`[^`+vo.replace(`\\.`,``)+`]`,So=`((?:WC+[\\/:])*)`.replace(`WC`,bo),Co=`(WCOD+)?`.replace(`WCOD`,xo),wo=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,bo),To=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,bo),Eo=RegExp(`^`+So+Co+wo+To+`$`),Do=[`material`,`materials`,`bones`,`map`],Oo=class{constructor(e,t,n){let r=n||ko.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},ko=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(yo,``)}static parseTrackName(e){let t=Eo.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);Do.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){z(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){B(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){B(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){B(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){B(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){B(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){B(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){B(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){B(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){B(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){B(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ko.Composite=Oo,ko.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},ko.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},ko.prototype.GetterByBindingType=[ko.prototype._getValue_direct,ko.prototype._getValue_array,ko.prototype._getValue_arrayElement,ko.prototype._getValue_toArray],ko.prototype.SetterByBindingTypeAndVersioning=[[ko.prototype._setValue_direct,ko.prototype._setValue_direct_setNeedsUpdate,ko.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ko.prototype._setValue_array,ko.prototype._setValue_array_setNeedsUpdate,ko.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ko.prototype._setValue_arrayElement,ko.prototype._setValue_arrayElement_setNeedsUpdate,ko.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ko.prototype._setValue_fromArray,ko.prototype._setValue_fromArray_setNeedsUpdate,ko.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Ao=new $t,jo=class{constructor(e,t,n=0,r=1/0){this.ray=new ci(e,t),this.near=n,this.far=r,this.camera=null,this.layers=new dn,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):B(`Raycaster: Unsupported camera type: `+t.type)}setFromXRController(e){return Ao.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Ao),this}intersectObject(e,t=!0,n=[]){return No(e,this,n,t),n.sort(Mo),n}intersectObjects(e,t=!0,n=[]){for(let r=0,i=e.length;r<i;r++)No(e[r],this,n,t);return n.sort(Mo),n}};function Mo(e,t){return e.distance-t.distance}function No(e,t,n,r){let i=!0;if(e.layers.test(t.layers)&&e.raycast(t,n)===!1&&(i=!1),i===!0&&r===!0){let r=e.children;for(let e=0,i=r.length;e<i;e++)No(r[e],t,n,!0)}}(class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}});function Po(e,t,n,r){let i=Fo(r);switch(n){case C:return e*t;case O:case k:return e*t/i.components*i.byteLength;case A:case ee:return e*t*2/i.components*i.byteLength;case w:return e*t*3/i.components*i.byteLength;case T:case te:return e*t*4/i.components*i.byteLength;case ne:case j:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case M:case N:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case ie:case oe:return Math.max(e,16)*Math.max(t,8)/4;case re:case ae:return Math.max(e,8)*Math.max(t,8)/2;case se:case ce:case F:case le:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case P:case ue:case de:case fe:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case pe:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case me:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case he:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case ge:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case _e:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case ve:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case ye:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case be:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case xe:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case Se:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case Ce:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case we:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case Te:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case Ee:case De:case Oe:return Math.ceil(e/4)*Math.ceil(t/4)*16;case ke:case Ae:return Math.ceil(e/4)*Math.ceil(t/4)*8;case je:case Me:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function Fo(e){switch(e){case u:case d:return{byteLength:1,components:1};case p:case f:case _:return{byteLength:2,components:1};case v:case y:return{byteLength:2,components:4};case h:case m:case g:return{byteLength:4,components:1};case x:case S:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`187`}})),typeof window<`u`&&(window.__THREE__?z(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`187`);function Io(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function Lo(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer();e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback();let s;if(r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=t.isFloat16BufferAttribute?e.HALF_FLOAT:e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let i=n.array,a=n.updateRanges;if(e.bindBuffer(r,t),a.length===0)e.bufferSubData(r,0,i);else{a.sort((e,t)=>e.start-t.start);let t=0;for(let e=1;e<a.length;e++){let n=a[t],r=a[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,a[t]=r)}a.length=t+1;for(let t=0,n=a.length;t<n;t++){let n=a[t];e.bufferSubData(r,n.start*i.BYTES_PER_ELEMENT,i,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}function i(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)}function a(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))}function o(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}return{get:i,remove:a,update:o}}var Ro={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,common:`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,lights_fragment_begin:`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,depth_frag:`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,distance_vert:`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,distance_frag:`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,linedashed_frag:`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,meshbasic_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,meshbasic_frag:`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshlambert_vert:`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshlambert_frag:`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshmatcap_vert:`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,meshmatcap_frag:`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshnormal_vert:`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,meshnormal_frag:`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,meshphong_vert:`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshphong_frag:`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshphysical_vert:`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,meshphysical_frag:`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshtoon_vert:`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshtoon_frag:`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,points_vert:`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,points_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,shadow_vert:`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,shadow_frag:`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,sprite_vert:`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,sprite_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`},K={common:{diffuse:{value:new G(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new W},alphaMap:{value:null},alphaMapTransform:{value:new W},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new W}},envmap:{envMap:{value:null},envMapRotation:{value:new W},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new W}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new W}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new W},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new W},normalScale:{value:new H(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new W},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new W}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new W}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new W}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new G(0xffffff)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new G(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new W},alphaTest:{value:0},uvTransform:{value:new W}},sprite:{diffuse:{value:new G(0xffffff)},opacity:{value:1},center:{value:new H(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new W},alphaMap:{value:null},alphaMapTransform:{value:new W},alphaTest:{value:0}}},zo={basic:{uniforms:fa([K.common,K.specularmap,K.envmap,K.aomap,K.lightmap,K.fog]),vertexShader:Ro.meshbasic_vert,fragmentShader:Ro.meshbasic_frag},lambert:{uniforms:fa([K.common,K.specularmap,K.envmap,K.aomap,K.lightmap,K.emissivemap,K.bumpmap,K.normalmap,K.displacementmap,K.fog,K.lights,{emissive:{value:new G(0)},envMapIntensity:{value:1}}]),vertexShader:Ro.meshlambert_vert,fragmentShader:Ro.meshlambert_frag},phong:{uniforms:fa([K.common,K.specularmap,K.envmap,K.aomap,K.lightmap,K.emissivemap,K.bumpmap,K.normalmap,K.displacementmap,K.fog,K.lights,{emissive:{value:new G(0)},specular:{value:new G(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ro.meshphong_vert,fragmentShader:Ro.meshphong_frag},standard:{uniforms:fa([K.common,K.envmap,K.aomap,K.lightmap,K.emissivemap,K.bumpmap,K.normalmap,K.displacementmap,K.roughnessmap,K.metalnessmap,K.fog,K.lights,{emissive:{value:new G(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ro.meshphysical_vert,fragmentShader:Ro.meshphysical_frag},toon:{uniforms:fa([K.common,K.aomap,K.lightmap,K.emissivemap,K.bumpmap,K.normalmap,K.displacementmap,K.gradientmap,K.fog,K.lights,{emissive:{value:new G(0)}}]),vertexShader:Ro.meshtoon_vert,fragmentShader:Ro.meshtoon_frag},matcap:{uniforms:fa([K.common,K.bumpmap,K.normalmap,K.displacementmap,K.fog,{matcap:{value:null}}]),vertexShader:Ro.meshmatcap_vert,fragmentShader:Ro.meshmatcap_frag},points:{uniforms:fa([K.points,K.fog]),vertexShader:Ro.points_vert,fragmentShader:Ro.points_frag},dashed:{uniforms:fa([K.common,K.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ro.linedashed_vert,fragmentShader:Ro.linedashed_frag},depth:{uniforms:fa([K.common,K.displacementmap]),vertexShader:Ro.depth_vert,fragmentShader:Ro.depth_frag},normal:{uniforms:fa([K.common,K.bumpmap,K.normalmap,K.displacementmap,{opacity:{value:1}}]),vertexShader:Ro.meshnormal_vert,fragmentShader:Ro.meshnormal_frag},sprite:{uniforms:fa([K.sprite,K.fog]),vertexShader:Ro.sprite_vert,fragmentShader:Ro.sprite_frag},background:{uniforms:{uvTransform:{value:new W},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ro.background_vert,fragmentShader:Ro.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new W}},vertexShader:Ro.backgroundCube_vert,fragmentShader:Ro.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ro.cube_vert,fragmentShader:Ro.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ro.equirect_vert,fragmentShader:Ro.equirect_frag},distance:{uniforms:fa([K.common,K.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ro.distance_vert,fragmentShader:Ro.distance_frag},shadow:{uniforms:fa([K.lights,K.fog,{color:{value:new G(0)},opacity:{value:1}}]),vertexShader:Ro.shadow_vert,fragmentShader:Ro.shadow_frag}};zo.physical={uniforms:fa([zo.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new W},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new W},clearcoatNormalScale:{value:new H(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new W},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new W},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new W},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new W},sheen:{value:0},sheenColor:{value:new G(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new W},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new W},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new W},transmissionSamplerSize:{value:new H},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new W},attenuationDistance:{value:0},attenuationColor:{value:new G(0)},specularColor:{value:new G(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new W},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new W},anisotropyVector:{value:new H},anisotropyMap:{value:null},anisotropyMapTransform:{value:new W}}]),vertexShader:Ro.meshphysical_vert,fragmentShader:Ro.meshphysical_frag};var Bo={r:0,b:0,g:0},Vo=new $t,Ho=new W;Ho.set(-1,0,0,0,1,0,0,0,1);function Uo(e,t,n,r,i,a){let o=new G(0),s=i===!0?0:1,c,l,u=null,d=0,f=null;function p(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=e.backgroundBlurriness>0;n=t.get(n,r)}return n}function m(t){let r=!1,i=p(t);i===null?g(o,s):i&&i.isColor&&(g(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function h(t,n){let i=p(n);i&&i.isCubeTexture?(l===void 0&&(l=new xi(new ra(1,1,1),new ya({name:`BackgroundCubeMaterial`,uniforms:da(zo.backgroundCube.uniforms),vertexShader:zo.backgroundCube.vertexShader,fragmentShader:zo.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(Vo.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Ho),l.material.toneMapped=Lt.getTransfer(i.colorSpace)!==Ve,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new xi(new ca(2,2),new ya({name:`BackgroundMaterial`,uniforms:da(zo.background.uniforms),vertexShader:zo.background.vertexShader,fragmentShader:zo.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=Lt.getTransfer(i.colorSpace)!==Ve,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))}function g(t,r){t.getRGB(Bo,ha(e)),n.buffers.color.setClear(Bo.r,Bo.g,Bo.b,r,a)}function _(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,g(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,g(o,s)},render:m,addToRenderList:h,dispose:_}}function Wo(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=f(null),a=i,o=!1;function s(n,r,i,s,c){let u=!1,f=d(n,s,i,r);a!==f&&(a=f,l(a.object)),u=p(n,s,i,c),u&&m(n,s,i,c),c!==null&&t.update(c,e.ELEMENT_ARRAY_BUFFER),(u||o)&&(o=!1,b(n,r,i,s),c!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(c).buffer))}function c(){return e.createVertexArray()}function l(t){return e.bindVertexArray(t)}function u(t){return e.deleteVertexArray(t)}function d(e,t,n,i){let a=i.wireframe===!0,o=r[t.id];o===void 0&&(o={},r[t.id]=o);let s=e.isInstancedMesh===!0?e.id:0,l=o[s];l===void 0&&(l={},o[s]=l);let u=l[n.id];u===void 0&&(u={},l[n.id]=u);let d=u[a];return d===void 0&&(d=f(c()),u[a]=d),d}function f(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function p(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function m(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function h(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function g(e){_(e,0)}function _(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function v(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function y(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function b(n,r,i,a){h();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,p=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}v()}function x(){T();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e]}}function S(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e.id]}function C(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)u(i[e].object),delete i[e];delete r[e.id]}}}function w(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)u(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}}function T(){E(),o=!0,a!==i&&(a=i,l(a.object))}function E(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:s,reset:T,resetDefaultState:E,dispose:x,releaseStatesOfGeometry:S,releaseStatesOfObject:w,releaseStatesOfProgram:C,initAttributes:h,enableAttribute:g,disableUnusedAttributes:v}}function Go(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function Ko(e,t,n,r){let i;function a(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)}function s(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))}function c(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let l=n.precision===void 0?`highp`:n.precision,u=c(l);u!==l&&(z(`WebGLRenderer:`,l,`not supported, using`,u,`instead.`),l=u);let d=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),f=n.logarithmicDepthBuffer===!0&&d===!1;n.reversedDepthBuffer===!0&&d===!1&&z(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&d===!0&&z(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let p=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),m=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),h=e.getParameter(e.MAX_TEXTURE_SIZE),g=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),_=e.getParameter(e.MAX_VERTEX_ATTRIBS),v=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),y=e.getParameter(e.MAX_VARYING_VECTORS),b=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),x=e.getParameter(e.MAX_SAMPLES),S=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:s,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:m,maxTextureSize:h,maxCubemapSize:g,maxAttributes:_,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:b,maxSamples:x,samples:S}}function qo(e){let t=this,n=null,r=0,i=!1,a=!1,o=new zr,s=new W,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,u(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=u(e,t,0)},this.setState=function(t,o,s){let d=t.clippingPlanes,f=t.clipIntersection,p=t.clipShadows,m=e.get(t);if(!i||d===null||d.length===0||a&&!p)a?u(null):l();else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=u(d,o,t,s);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(){c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0}function u(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var Jo=class extends Xt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new Qi(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new ra(5,5,5),i=new ya({name:`CubemapFromEquirect`,uniforms:da(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new xi(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=s),new mo(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},Yo=256,Xo=3,Zo=20,Qo=256,$o=16,es=3,ts=new U,ns=new G,rs=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new mo(1,10,null),this._boxMesh=new xi(new ra(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=ts}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(ns));let h=new mo(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=us(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ls(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Yo,wt(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?Yo:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=is(e,!1,!1),n=Math.log2(e)-Xo;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=is(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=us()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=ls()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=os(),this._integrationMaterial=ss());let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/$o);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-es)a.roughness.value=s,this._renderCube(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(Qo*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._renderCube(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=cs());let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._renderCube(e,0,n),r.envMap.value=e.texture,this._renderCube(i,0,n)}};function is(e,t,n){return new Jo(e,{minFilter:l,generateMipmaps:t,type:_,colorSpace:ze,depthBuffer:n})}function as(e,t,n){return new ya({name:e,uniforms:t,vertexShader:Ro.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function os(){return as(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Qo}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function ss(){return as(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:$o}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function cs(){return as(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Zo}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function ls(){return as(`PMREMEquirectangularToCubemap`,{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function us(){return as(`PMREMCubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function ds(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t=!1){return e==null?null:t?o(e):a(e)}function a(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return s(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let i=new Jo(r.height);return i.fromEquirectangularTexture(e,n),t.set(n,i),n.addEventListener(`dispose`,l),s(i.texture,n.mapping)}return null}}}return n}function o(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,o=i===301||i===302;if(a||o){let i=n.get(t),s=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==s)return r===null&&(r=new rs(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let s=t.image;return a&&s&&s.height>0||o&&s&&c(s)?(r===null&&(r=new rs(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,u),i.texture):null}}}return t}function s(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function c(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function l(e){let n=e.target;n.removeEventListener(`dispose`,l);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function u(e){let t=e.target;t.removeEventListener(`dispose`,u);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}function d(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}return{get:i,dispose:d}}function fs(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&$e(`WebGLRenderer: `+e+` extension not supported.`),t}}}function ps(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t}function u(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)}function d(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.array.length/3-1:n.array.length,s=new(r.count>=65535?vr:_r)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}function f(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&d(e)}else d(e);return a.get(e)}function p(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}return{get:l,update:u,getWireframeAttribute:f,dispose:p}}function ms(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function hs(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function r(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:B(`WebGLInfo: Unknown draw mode:`,r)}}function i(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:i,update:r}}function gs(e,t,n){let r=new WeakMap,i=new Jt;function a(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),_=new Zt(h,p,m,u);_.type=g,_.needsUpdate=!0;let v=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*v;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}d={count:u,texture:_,size:new H(p,m)},r.set(o,d);function y(){_.dispose(),r.delete(o),o.removeEventListener(`dispose`,y)}o.addEventListener(`dispose`,y)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}return{update:a}}function _s(e,t,n,r,i){let a=new WeakMap;function o(r){let o=i.render.frame,s=r.geometry,l=t.get(r,s);if(a.get(l)!==o&&(t.update(l),a.set(l,o)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,c)===!1&&r.addEventListener(`dispose`,c),a.get(r)!==o&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,o))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==o&&(e.update(),a.set(e,o))}return l}function s(){a=new WeakMap}function c(e){let t=e.target;t.removeEventListener(`dispose`,c),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:o,dispose:s}}var vs={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function ys(e,t,n,r,i,a){let o=new Xt(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new jr;u.setAttribute(`position`,new yr([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new yr([0,2,0,0,2,0],2));let d=new ba({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),f=new xi(u,d),p=new uo(-1,1,1,-1,0,1),m=null,h=null,g=!1,v,y=null,x=[],S=!1;this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<x.length;n++){let r=x[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){x=e,S=x.length>0&&x[0].isRenderPass===!0;let t=o.width,n=o.height;x.length>0&&s===null&&(s=new Xt(t,n,{type:_,depthBuffer:!1,stencilBuffer:!1}),c=new Xt(t,n,{type:_,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&x.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new ea(t,n),a===!0&&(l.format=D,l.type=b)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<x.length;e++){let i=x[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(g||e.toneMapping===0&&x.length===0)return!1;if(y=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return S===!1&&e.setRenderTarget(o),v=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return S},this.end=function(e,t){e.toneMapping=v,g=!0;let n=o,r=s;for(let i=0;i<x.length;i++){let a=x[i];a.enabled!==!1&&(a.render(e,r,n,t),a.needsSwap!==!1&&(n=r,r=r===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},Lt.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=vs[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=n.texture,e.setRenderTarget(y),e.render(f,p),y=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),u.dispose(),d.dispose()}}var bs=new qt,xs=new ea(1,1),Ss=new ta(1),Cs=new Zt,ws=new Qt,Ts=new Qi,Es=[],Ds=[],Os=new Float32Array(16),ks=new Float32Array(9),As=new Float32Array(4);function js(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=Es[i];if(a===void 0&&(a=new Float32Array(i),Es[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function Ms(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function Ns(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function Ps(e,t){let n=Ds[t];n===void 0&&(n=new Int32Array(t),Ds[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function Fs(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function Is(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Ms(n,t))return;e.uniform2fv(this.addr,t),Ns(n,t)}}function Ls(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(Ms(n,t))return;e.uniform3fv(this.addr,t),Ns(n,t)}}function Rs(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Ms(n,t))return;e.uniform4fv(this.addr,t),Ns(n,t)}}function zs(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Ms(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),Ns(n,t)}else{if(Ms(n,r))return;As.set(r),e.uniformMatrix2fv(this.addr,!1,As),Ns(n,r)}}function Bs(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Ms(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),Ns(n,t)}else{if(Ms(n,r))return;ks.set(r),e.uniformMatrix3fv(this.addr,!1,ks),Ns(n,r)}}function Vs(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Ms(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),Ns(n,t)}else{if(Ms(n,r))return;Os.set(r),e.uniformMatrix4fv(this.addr,!1,Os),Ns(n,r)}}function Hs(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function Us(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Ms(n,t))return;e.uniform2iv(this.addr,t),Ns(n,t)}}function Ws(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Ms(n,t))return;e.uniform3iv(this.addr,t),Ns(n,t)}}function Gs(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Ms(n,t))return;e.uniform4iv(this.addr,t),Ns(n,t)}}function Ks(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function qs(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Ms(n,t))return;e.uniform2uiv(this.addr,t),Ns(n,t)}}function Js(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Ms(n,t))return;e.uniform3uiv(this.addr,t),Ns(n,t)}}function Ys(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Ms(n,t))return;e.uniform4uiv(this.addr,t),Ns(n,t)}}function Xs(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function Zs(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;a=this.type===e.SAMPLER_2D_SHADOW?Xs(xs):bs,n.setTexture2D(t||a,i)}function Qs(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||ws,i)}function $s(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;a=this.type===e.SAMPLER_CUBE_SHADOW?Xs(Ss):Ts,n.setTextureCube(t||a,i)}function ec(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||Cs,i)}function tc(e){switch(e){case 5126:return Fs;case 35664:return Is;case 35665:return Ls;case 35666:return Rs;case 35674:return zs;case 35675:return Bs;case 35676:return Vs;case 5124:case 35670:return Hs;case 35667:case 35671:return Us;case 35668:case 35672:return Ws;case 35669:case 35673:return Gs;case 5125:return Ks;case 36294:return qs;case 36295:return Js;case 36296:return Ys;case 35678:case 36198:case 36298:case 36306:case 35682:return Zs;case 35679:case 36299:case 36307:return Qs;case 35680:case 36300:case 36308:case 36293:return $s;case 36289:case 36303:case 36311:case 36292:return ec}}function nc(e,t){e.uniform1fv(this.addr,t)}function rc(e,t){let n=js(t,this.size,2);e.uniform2fv(this.addr,n)}function ic(e,t){let n=js(t,this.size,3);e.uniform3fv(this.addr,n)}function ac(e,t){let n=js(t,this.size,4);e.uniform4fv(this.addr,n)}function oc(e,t){let n=js(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function sc(e,t){let n=js(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function cc(e,t){let n=js(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function lc(e,t){e.uniform1iv(this.addr,t)}function uc(e,t){e.uniform2iv(this.addr,t)}function dc(e,t){e.uniform3iv(this.addr,t)}function fc(e,t){e.uniform4iv(this.addr,t)}function pc(e,t){e.uniform1uiv(this.addr,t)}function mc(e,t){e.uniform2uiv(this.addr,t)}function hc(e,t){e.uniform3uiv(this.addr,t)}function gc(e,t){e.uniform4uiv(this.addr,t)}function _c(e,t,n){let r=this.cache,i=t.length,a=Ps(n,i);Ms(r,a)||(e.uniform1iv(this.addr,a),Ns(r,a));let o;o=this.type===e.SAMPLER_2D_SHADOW?Xs(xs):bs;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function vc(e,t,n){let r=this.cache,i=t.length,a=Ps(n,i);Ms(r,a)||(e.uniform1iv(this.addr,a),Ns(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||ws,a[e])}function yc(e,t,n){let r=this.cache,i=t.length,a=Ps(n,i);Ms(r,a)||(e.uniform1iv(this.addr,a),Ns(r,a));let o;o=this.type===e.SAMPLER_CUBE_SHADOW?Xs(Ss):Ts;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function bc(e,t,n){let r=this.cache,i=t.length,a=Ps(n,i);Ms(r,a)||(e.uniform1iv(this.addr,a),Ns(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||Cs,a[e])}function xc(e){switch(e){case 5126:return nc;case 35664:return rc;case 35665:return ic;case 35666:return ac;case 35674:return oc;case 35675:return sc;case 35676:return cc;case 5124:case 35670:return lc;case 35667:case 35671:return uc;case 35668:case 35672:return dc;case 35669:case 35673:return fc;case 5125:return pc;case 36294:return mc;case 36295:return hc;case 36296:return gc;case 35678:case 36198:case 36298:case 36306:case 35682:return _c;case 35679:case 36299:case 36307:return vc;case 35680:case 36300:case 36308:case 36293:return yc;case 36289:case 36303:case 36311:case 36292:return bc}}var Sc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=tc(t.type)}},Cc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=xc(t.type)}},wc=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},Tc=/(\w+)(\])?(\[|\.)?/g;function Ec(e,t){e.seq.push(t),e.map[t.id]=t}function Dc(e,t,n){let r=e.name,i=r.length;for(Tc.lastIndex=0;;){let a=Tc.exec(r),o=Tc.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){Ec(n,l===void 0?new Sc(s,e,t):new Cc(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new wc(s),Ec(n,e)),n=e}}}var Oc=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);Dc(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function kc(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var Ac=37297,jc=0;function Mc(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var Nc=new W;function Pc(e){Lt._getMatrix(Nc,Lt.workingColorSpace,e);let t=`mat3( ${Nc.elements.map(e=>e.toFixed(4))} )`;switch(Lt.getTransfer(e)){case Be:return[t,`LinearTransferOETF`];case Ve:return[t,`sRGBTransferOETF`];default:return z(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function Fc(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+Mc(e.getShaderSource(t),r)}return i}function Ic(e,t){let n=Pc(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}var Lc={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`};function Rc(e,t){let n=Lc[t];return n===void 0?(z(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 `+e+`( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 `+e+`( vec3 color ) { return `+n+`ToneMapping( color ); }`}var zc=new U;function Bc(){return Lt.getLuminanceCoefficients(zc),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${zc.x.toFixed(4)}, ${zc.y.toFixed(4)}, ${zc.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)}function Vc(e){return[e.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,e.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(Wc).join(`
`)}function Hc(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function Uc(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function Wc(e){return e!==``}function Gc(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Kc(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var qc=/^[ \t]*#include +<([\w\d./]+)>/gm;function Jc(e){return e.replace(qc,Yc)}function Yc(e,t){let n=Ro[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return Jc(n)}var Xc=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Zc(e){return e.replace(Xc,Qc)}function Qc(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function $c(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}var el={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`};function tl(e){return el[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}var nl={302:`ENVMAP_MODE_REFRACTION`};function rl(e){return e.envMap===!1?`ENVMAP_MODE_REFLECTION`:nl[e.envMapMode]||`ENVMAP_MODE_REFLECTION`}var il={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function al(e){return e.envMap===!1?`ENVMAP_BLENDING_NONE`:il[e.combine]||`ENVMAP_BLENDING_NONE`}function ol(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=tl(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=rl(n),d=al(n),f=Vc(n),p=Hc(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?(h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(Wc).join(`
`),h.length>0&&(h+=`
`),g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(Wc).join(`
`),g.length>0&&(g+=`
`)):(h=[$c(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(Wc).join(`
`),g=[$c(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:Ro.tonemapping_pars_fragment,n.toneMapping===0?``:Rc(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,Ro.colorspace_pars_fragment,Ic(`linearToOutputTexel`,n.outputColorSpace),Bc(),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(Wc).join(`
`)),o=Jc(o),o=Gc(o,n),o=Kc(o,n),s=Jc(s),s=Gc(s,n),s=Kc(s,n),o=Zc(o),s=Zc(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=kc(i,i.VERTEX_SHADER,v),x=kc(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=Fc(i,b,`vertex`),n=Fc(i,x,`fragment`);B(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):z(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new Oc(i,m),w=Uc(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,Ac)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=jc++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var sl=0,cl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new ll(e),t.set(e,n)),n}},ll=class{constructor(e){this.id=sl++,this.code=e,this.usedTimes=0}};function ul(e){return e===1030||e===37490||e===36285}function dl(e,t,n,r,i,a){let o=new dn,s=new cl,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}function m(i,o,l,u,m,h){let g=u.fog,_=m.geometry,v=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,b=t.get(i.envMap||v,y),x=f[i.type],S=r.precision;i.precision!==null&&(S=r.getMaxPrecision(i.precision),S!==i.precision&&z(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,S,`instead.`));let C=_.morphAttributes.position||_.morphAttributes.normal||_.morphAttributes.color,w=C===void 0?0:C.length,T=0;_.morphAttributes.position!==void 0&&(T=1),_.morphAttributes.normal!==void 0&&(T=2),_.morphAttributes.color!==void 0&&(T=3);let E,D,O,k;if(x){let e=zo[x];E=e.vertexShader,D=e.fragmentShader}else{E=i.vertexShader,D=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),O=e.id,k=t.id}let A=e.getRenderTarget(),ee=e.state.buffers.depth.getReversed(),te=m.isInstancedMesh===!0,ne=m.isBatchedMesh===!0,j=!!i.map,M=!!i.matcap,N=!!b,re=N&&b.isPMREMTexture===!0,ie=!!i.aoMap,ae=!!i.lightMap,oe=!!i.bumpMap&&i.wireframe===!1,se=!!i.normalMap,ce=!!i.displacementMap,P=!!i.emissiveMap,F=!!i.metalnessMap,le=!!i.roughnessMap,ue=i.anisotropy>0,de=i.clearcoat>0,fe=i.diffuseRoughness>0,pe=i.dispersion>0,me=i.retroreflectivity>0,he=i.iridescence>0,ge=i.sheen>0,_e=i.transmission>0,ve=ue&&!!i.anisotropyMap,ye=de&&!!i.clearcoatMap,be=de&&!!i.clearcoatNormalMap,xe=de&&!!i.clearcoatRoughnessMap,Se=fe&&!!i.diffuseRoughnessMap,Ce=he&&!!i.iridescenceMap,we=he&&!!i.iridescenceThicknessMap,Te=ge&&!!i.sheenColorMap,Ee=ge&&!!i.sheenRoughnessMap,De=!!i.specularMap,Oe=!!i.specularColorMap,ke=!!i.specularIntensityMap,Ae=_e&&!!i.transmissionMap,je=_e&&!!i.thicknessMap,Me=!!i.gradientMap,Ne=!!i.alphaMap,I=i.alphaTest>0,Pe=!!i.alphaHash,Fe=!!i.extensions,Ie=0;i.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(Ie=e.toneMapping);let L=re?b.isCompressedCubeTexture?b.image[0].mipmaps:b.mipmaps:null,Le={shaderID:x,shaderType:i.type,shaderName:i.name,vertexShader:E,fragmentShader:D,defines:i.defines,customVertexShaderID:O,customFragmentShaderID:k,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:S,batching:ne,batchingColor:ne&&m._colorsTexture!==null,instancing:te,instancingColor:te&&m.instanceColor!==null,instancingMorph:te&&m.morphTexture!==null,outputColorSpace:A===null?e.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:Lt.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:j,matcap:M,envMap:N,envMapMode:N&&b.mapping,envMapPMREM:re,envMapMaxLod:re?L.length-1:null,envMapSize:re?L[0].width:null,aoMap:ie,lightMap:ae,bumpMap:oe,normalMap:se,displacementMap:ce,emissiveMap:P,normalMapObjectSpace:se&&i.normalMapType===1,normalMapTangentSpace:se&&i.normalMapType===0,packedNormalMap:se&&i.normalMapType===0&&ul(i.normalMap.format),metalnessMap:F,roughnessMap:le,anisotropy:ue,anisotropyMap:ve,clearcoat:de,clearcoatMap:ye,clearcoatNormalMap:be,clearcoatRoughnessMap:xe,diffuseRoughness:fe,diffuseRoughnessMap:Se,dispersion:pe,retroreflection:me,iridescence:he,iridescenceMap:Ce,iridescenceThicknessMap:we,sheen:ge,sheenColorMap:Te,sheenRoughnessMap:Ee,specularMap:De,specularColorMap:Oe,specularIntensityMap:ke,transmission:_e,transmissionMap:Ae,thicknessMap:je,gradientMap:Me,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:Ne,alphaTest:I,alphaHash:Pe,combine:i.combine,mapUv:j&&p(i.map.channel),aoMapUv:ie&&p(i.aoMap.channel),lightMapUv:ae&&p(i.lightMap.channel),bumpMapUv:oe&&p(i.bumpMap.channel),normalMapUv:se&&p(i.normalMap.channel),displacementMapUv:ce&&p(i.displacementMap.channel),emissiveMapUv:P&&p(i.emissiveMap.channel),metalnessMapUv:F&&p(i.metalnessMap.channel),roughnessMapUv:le&&p(i.roughnessMap.channel),anisotropyMapUv:ve&&p(i.anisotropyMap.channel),clearcoatMapUv:ye&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:be&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:xe&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Se&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:Ce&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:we&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:Te&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:Ee&&p(i.sheenRoughnessMap.channel),specularMapUv:De&&p(i.specularMap.channel),specularColorMapUv:Oe&&p(i.specularColorMap.channel),specularIntensityMapUv:ke&&p(i.specularIntensityMap.channel),transmissionMapUv:Ae&&p(i.transmissionMap.channel),thicknessMapUv:je&&p(i.thicknessMap.channel),alphaMapUv:Ne&&p(i.alphaMap.channel),vertexTangents:!!_.attributes.tangent&&(se||ue),vertexNormals:!!_.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!_.attributes.color&&_.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!_.attributes.uv&&(j||Ne),fog:!!g,useFog:i.fog===!0,fogExp2:!!g&&g.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||_.attributes.normal===void 0&&se===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:ee,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:_.attributes.position!==void 0,morphTargets:_.morphAttributes.position!==void 0,morphNormals:_.morphAttributes.normal!==void 0,morphColors:_.morphAttributes.color!==void 0,morphTargetsCount:w,morphTextureStride:T,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbes:o.numLightProbes,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:Ie,decodeVideoTexture:j&&i.map.isVideoTexture===!0&&Lt.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:P&&i.emissiveMap.isVideoTexture===!0&&Lt.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:Fe&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(Fe&&i.extensions.multiDraw===!0||ne)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return Le.vertexUv1s=c.has(1),Le.vertexUv2s=c.has(2),Le.vertexUv3s=c.has(3),c.clear(),Le}function h(t){let n=[];if(t.shaderID?n.push(t.shaderID):(n.push(t.customVertexShaderID),n.push(t.customFragmentShaderID)),t.defines!==void 0)for(let e in t.defines)n.push(e),n.push(t.defines[e]);return t.isRawShaderMaterial===!1&&(g(n,t),_(n,t),n.push(e.outputColorSpace)),n.push(t.customProgramCacheKey),n.join()}function g(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapPMREM),e.push(t.envMapMaxLod),e.push(t.envMapSize),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.diffuseRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.numSunLights),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numSunLightShadows),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbes),e.push(t.numLightProbeGrids),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function _(e,t){o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.retroreflection&&o.enable(24),t.diffuseRoughness&&o.enable(25),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),e.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),t.hasPositionAttribute&&o.enable(23),e.push(o.mask)}function v(e){let t=f[e.type],n;if(t){let e=zo[t];n=ga.clone(e.uniforms)}else n=e.uniforms;return n}function y(t,n){let r=u.get(n);return r===void 0?(r=new ol(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r}function b(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}}function x(e){s.remove(e)}function S(){s.dispose()}return{getParameters:m,getProgramCacheKey:h,getUniforms:v,acquireProgram:y,releaseProgram:b,releaseShaderCache:x,programs:l,dispose:S}}function fl(){let e=new WeakMap;function t(t){return e.has(t)}function n(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n}function r(t){e.delete(t)}function i(t,n,r){e.get(t)[n]=r}function a(){e=new WeakMap}return{has:t,get:n,remove:r,update:i,dispose:a}}function pl(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function ml(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function hl(){let e=[],t=0,n=[],r=[],i=[];function a(){t=0,n.length=0,r.length=0,i.length=0}function o(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function s(n,r,i,a,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:o(n),groupOrder:a,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=o(n),l.groupOrder=a,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}function c(e,t,a,o,c,l,u){u.reversedDepth===!0&&(c=-c);let d=s(e,t,a,o,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)}function l(e,t,a,o,c,l){let u=s(e,t,a,o,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)}function u(e,t){n.length>1&&n.sort(e||pl),r.length>1&&r.sort(t||ml),i.length>1&&i.sort(t||ml)}function d(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}}return{opaque:n,transmissive:r,transparent:i,init:a,push:c,unshift:l,finish:d,sort:u}}function gl(){let e=new WeakMap;function t(t,n){let r=e.get(t),i;return r===void 0?(i=new hl,e.set(t,[i])):n>=r.length?(i=new hl,r.push(i)):i=r[n],i}function n(){e=new WeakMap}return{get:t,dispose:n}}function _l(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new U,color:new G};break;case`SpotLight`:n={position:new U,direction:new U,color:new G,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new U,color:new G,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new U,skyColor:new G,groundColor:new G};break;case`RectAreaLight`:n={color:new G,position:new U,halfWidth:new U,halfHeight:new U}}return e[t.id]=n,n}}}function vl(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new H};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new H,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var yl=0;function bl(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function xl(e){let t=new _l,n=vl(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let e=0;e<9;e++)r.probe.push(new U);let i=new U,a=new $t,o=new $t;function s(i){let a=0,o=0,s=0;for(let e=0;e<9;e++)r.probe[e].set(0,0,0);let c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0,x=0;i.sort(bl);for(let e=0,S=i.length;e<S;e++){let S=i[e],C=S.color,w=S.intensity,T=S.distance,E=null;if(S.shadow&&S.shadow.map&&(E=S.shadow.map.texture.format===1030?S.shadow.map.texture:S.shadow.map.depthTexture||S.shadow.map.texture),S.isAmbientLight)a+=C.r*w,o+=C.g*w,s+=C.b*w;else if(S.isLightProbe){for(let e=0;e<9;e++)r.probe[e].addScaledVector(S.sh.coefficients[e],w);x++}else if(S.isSunLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=E;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(S.isDirectionalLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=E,r.directionalShadowMatrix[d]=S.shadow.matrix,g++}r.directional[d]=e,d++}else if(S.isSpotLight){let e=t.get(S);e.position.setFromMatrixPosition(S.matrixWorld),e.color.copy(C).multiplyScalar(w),e.distance=T,e.coneCos=Math.cos(S.angle),e.penumbraCos=Math.cos(S.angle*(1-S.penumbra)),e.decay=S.decay,r.spot[p]=e;let i=S.shadow;if(S.map&&(r.spotLightMap[y]=S.map,y++,i.updateMatrices(S),S.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,S.castShadow){let e=n.get(S);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=E,v++}p++}else if(S.isRectAreaLight){let e=t.get(S);e.color.copy(C).multiplyScalar(w),e.halfWidth.set(S.width*.5,0,0),e.halfHeight.set(0,S.height*.5,0),r.rectArea[m]=e,m++}else if(S.isPointLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),e.distance=S.distance,e.decay=S.decay,S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=E,r.pointShadowMatrix[f]=S.shadow.matrix,_++}r.point[f]=e,f++}else if(S.isHemisphereLight){let e=t.get(S);e.skyColor.copy(S.color).multiplyScalar(w),e.groundColor.copy(S.groundColor).multiplyScalar(w),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=K.LTC_FLOAT_1,r.rectAreaLTC2=K.LTC_FLOAT_2):(r.rectAreaLTC1=K.LTC_HALF_1,r.rectAreaLTC2=K.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let S=r.hash;(S.sunLength!==c||S.directionalLength!==d||S.pointLength!==f||S.spotLength!==p||S.rectAreaLength!==m||S.hemiLength!==h||S.numSunShadows!==l||S.numDirectionalShadows!==g||S.numPointShadows!==_||S.numSpotShadows!==v||S.numSpotMaps!==y||S.numLightProbes!==x)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,r.numLightProbes=x,S.sunLength=c,S.directionalLength=d,S.pointLength=f,S.spotLength=p,S.rectAreaLength=m,S.hemiLength=h,S.numSunShadows=l,S.numDirectionalShadows=g,S.numPointShadows=_,S.numSpotShadows=v,S.numSpotMaps=y,S.numLightProbes=x,r.version=yl++)}function c(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}}return{setup:s,setupView:c,state:r}}function Sl(e){let t=new xl(e),n=[],r=[],i=[];function a(e){u.camera=e,n.length=0,r.length=0,i.length=0}function o(e){e.isLightProbeGrid?i.push(e):n.push(e)}function s(e){r.push(e)}function c(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)}function l(e){t.setupView(n,e)}let u={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:u,setupLights:c,setupLightsView:l,pushLight:o,pushShadow:s}}function Cl(e){let t=new WeakMap;function n(n,r=0){let i=t.get(n),a;return i===void 0?(a=new Sl(e),t.set(n,[a])):r>=i.length?(a=new Sl(e),i.push(a)):a=i[r],a}function r(){t=new WeakMap}return{get:n,dispose:r}}var wl=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Tl=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,El=[new U(1,0,0),new U(-1,0,0),new U(0,1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1)],Dl=[new U(0,-1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1),new U(0,-1,0),new U(0,-1,0)],Ol=new $t,kl=new U,Al=new U;function jl(e,t,n){let r=new Hi,a=new H,o=new H,c=new Jt,l=new wa,u=new Ta,d={},f=n.maxTextureSize,p={0:1,1:0,2:2},m=new ya({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new H},radius:{value:4}},vertexShader:wl,fragmentShader:Tl}),v=m.clone();v.defines.HORIZONTAL_PASS=1;let y=new jr;y.setAttribute(`position`,new gr(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new xi(y,m),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let S=this.type;this.render=function(t,n,l){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||t.length===0)return;this.type===2&&(z(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let u=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),m=e.state;m.setBlending(0),m.buffers.depth.getReversed()===!0?m.buffers.color.setClear(0,0,0,0):m.buffers.color.setClear(1,1,1,1),m.buffers.depth.setTest(!0),m.setScissorTest(!1);let v=S!==this.type;v&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let u=0,d=t.length;u<d;u++){let d=t[u],p=d.shadow;if(p===void 0){z(`WebGLShadowMap:`,d,`has no shadow.`);continue}if(p.autoUpdate===!1&&p.needsUpdate===!1)continue;a.copy(p.mapSize);let y=p.getFrameExtents();a.multiply(y),o.copy(p.mapSize),(a.x>f||a.y>f)&&(a.x>f&&(o.x=Math.floor(f/y.x),a.x=o.x*y.x,p.mapSize.x=o.x),a.y>f&&(o.y=Math.floor(f/y.y),a.y=o.y*y.y,p.mapSize.y=o.y));let b=e.state.buffers.depth.getReversed();if(p.camera._reversedDepth=b,p.map===null||v===!0){if(p.map!==null&&(p.map.depthTexture!==null&&(p.map.depthTexture.dispose(),p.map.depthTexture=null),p.map.dispose()),this.type===3){if(d.isPointLight){z(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}p.map=new Xt(a.x,a.y,{format:A,type:_,minFilter:s,magFilter:s,generateMipmaps:!1}),p.map.texture.name=d.name+`.shadowMap`,p.map.depthTexture=new ea(a.x,a.y,g),p.map.depthTexture.name=d.name+`.shadowMapDepth`,p.map.depthTexture.format=E,p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=i,p.map.depthTexture.magFilter=i}else d.isPointLight?(p.map=new Jo(a.x),p.map.depthTexture=new ta(a.x,h)):(p.map=new Xt(a.x,a.y),p.map.depthTexture=new ea(a.x,a.y,h)),p.map.depthTexture.name=d.name+`.shadowMap`,p.map.depthTexture.format=E,this.type===1?(p.map.depthTexture.compareFunction=b?518:515,p.map.depthTexture.minFilter=s,p.map.depthTexture.magFilter=s):(p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=i,p.map.depthTexture.magFilter=i);p.camera.updateProjectionMatrix()}p.map.isWebGLCubeRenderTarget!==!0&&(p.map.width!==a.x||p.map.height!==a.y)&&p.map.setSize(a.x,a.y);let x=p.map.isWebGLCubeRenderTarget?6:p.getViewportCount();d.isPointLight!==!0&&p.updateMatrices(d,l);let S=p.camera.layers.mask&0xfffffffe?p.camera.layers:l.layers;for(let t=0;t<x;t++){let i=p.getCamera(t);if(d.isPointLight){let e=p.camera,n=p.matrix,r=d.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),kl.setFromMatrixPosition(d.matrixWorld),e.position.copy(kl),Al.copy(e.position),Al.add(El[t]),e.up.copy(Dl[t]),e.lookAt(Al),e.updateMatrixWorld(),n.makeTranslation(-kl.x,-kl.y,-kl.z),Ol.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),p._frustum.setFromProjectionMatrix(Ol,e.coordinateSystem,e.reversedDepth)}if(p.map.isWebGLCubeRenderTarget)e.setRenderTarget(p.map,t),e.clear();else{t===0&&(e.setRenderTarget(p.map),e.clear());let n=p.getViewport(t);c.set(o.x*n.x,o.y*n.y,o.x*n.z,o.y*n.w),m.viewport(c)}r=p.getFrustum(t),T(n,l,i,d,S,this.type)}p.isPointLightShadow!==!0&&this.type===3&&C(p,l),p.needsUpdate=!1}S=this.type,x.needsUpdate=!1,e.setRenderTarget(u,d,p)};function C(n,r){let i=t.update(b);m.defines.VSM_SAMPLES!==n.blurSamples&&(m.defines.VSM_SAMPLES=n.blurSamples,v.defines.VSM_SAMPLES=n.blurSamples,m.needsUpdate=!0,v.needsUpdate=!0),n.mapPass===null?n.mapPass=new Xt(a.x,a.y,{format:A,type:_}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),m.uniforms.shadow_pass.value=n.map.depthTexture,m.uniforms.resolution.value.set(n.map.width,n.map.height),m.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,i,m,b,null),v.uniforms.shadow_pass.value=n.mapPass.texture,v.uniforms.resolution.value.set(n.map.width,n.map.height),v.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,i,v,b,null)}function w(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?u:l,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=d[e];r===void 0&&(r={},d[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,D)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?p[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function T(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=w(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=w(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)T(l[e],i,a,o,s,c)}function D(e){e.target.removeEventListener(`dispose`,D);for(let t in d){let n=d[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function Ml(e,t){function n(){let t=!1,n=new Jt,r=null,i=new Jt(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}}function r(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?F(e.DEPTH_TEST):le(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=tt[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}}function i(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?F(e.STENCIL_TEST):le(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}}let a=new n,o=new r,s=new i,c={},l=new WeakMap,u={},d={},f={},p=new WeakMap,m=[],h=null,g=!1,_=null,v=null,y=null,b=null,x=null,S=null,C=null,w=new G(0,0,0),T=0,E=!1,D=null,O=null,k=null,A=null,ee=null,te=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),ne=!1,j=0,M=e.getParameter(e.VERSION);M.indexOf(`WebGL`)===-1?M.indexOf(`OpenGL ES`)!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(M)[1]),ne=j>=2):(j=parseFloat(/^WebGL (\d)/.exec(M)[1]),ne=j>=1);let N=null,re={},ie=e.getParameter(e.SCISSOR_BOX),ae=e.getParameter(e.VIEWPORT),oe=new Jt().fromArray(ie),se=new Jt().fromArray(ae);function ce(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let P={};P[e.TEXTURE_2D]=ce(e.TEXTURE_2D,e.TEXTURE_2D,1),P[e.TEXTURE_CUBE_MAP]=ce(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),P[e.TEXTURE_2D_ARRAY]=ce(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),P[e.TEXTURE_3D]=ce(e.TEXTURE_3D,e.TEXTURE_3D,1,1),a.setClear(0,0,0,1),o.setClear(1),s.setClear(0),F(e.DEPTH_TEST),o.setFunc(3),_e(!1),ve(1),F(e.CULL_FACE),he(0);function F(t){u[t]!==!0&&(e.enable(t),u[t]=!0)}function le(t){u[t]!==!1&&(e.disable(t),u[t]=!1)}function ue(t,n){return f[t]!==n&&(e.bindFramebuffer(t,n),f[t]=n,t===e.DRAW_FRAMEBUFFER&&(f[e.FRAMEBUFFER]=n),t===e.FRAMEBUFFER&&(f[e.DRAW_FRAMEBUFFER]=n),!0)}function de(t,n){let r=m,i=!1;if(t){r=p.get(n),r===void 0&&(r=[],p.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)}function fe(t){return h!==t&&(e.useProgram(t),h=t,!0)}let pe={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};pe[103]=e.MIN,pe[104]=e.MAX;let me={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function he(t,n,r,i,a,o,s,c,l,u){if(t===0)g===!0&&(le(e.BLEND),g=!1);else if(g===!1&&(F(e.BLEND),g=!0),t!==5){if(t!==_||u!==E){if((v!==100||x!==100)&&(e.blendEquation(e.FUNC_ADD),v=100,x=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:B(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:B(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:B(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:B(`WebGLState: Invalid blending: `,t)}y=null,b=null,S=null,C=null,w.set(0,0,0),T=0,_=t,E=u}}else a||=n,o||=r,s||=i,(n!==v||a!==x)&&(e.blendEquationSeparate(pe[n],pe[a]),v=n,x=a),(r!==y||i!==b||o!==S||s!==C)&&(e.blendFuncSeparate(me[r],me[i],me[o],me[s]),y=r,b=i,S=o,C=s),(c.equals(w)===!1||l!==T)&&(e.blendColor(c.r,c.g,c.b,l),w.copy(c),T=l),_=t,E=!1}function ge(t,n){t.side===2?le(e.CULL_FACE):F(e.CULL_FACE);let r=t.side===1;n&&(r=!r),_e(r),t.blending===1&&t.transparent===!1?he(0):he(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),o.setFunc(t.depthFunc),o.setTest(t.depthTest),o.setMask(t.depthWrite),a.setMask(t.colorWrite);let i=t.stencilWrite;s.setTest(i),i&&(s.setMask(t.stencilWriteMask),s.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),s.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),be(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?F(e.SAMPLE_ALPHA_TO_COVERAGE):le(e.SAMPLE_ALPHA_TO_COVERAGE)}function _e(t){D!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),D=t)}function ve(t){t===0?le(e.CULL_FACE):(F(e.CULL_FACE),t!==O&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),O=t}function ye(t){t!==k&&(ne&&e.lineWidth(t),k=t)}function be(t,n,r){t?(F(e.POLYGON_OFFSET_FILL),(A!==n||ee!==r)&&(A=n,ee=r,o.getReversed()&&(n=-n,r=-r),e.polygonOffset(n,r))):le(e.POLYGON_OFFSET_FILL)}function xe(t){t?F(e.SCISSOR_TEST):le(e.SCISSOR_TEST)}function Se(t){t===void 0&&(t=e.TEXTURE0+te-1),N!==t&&(e.activeTexture(t),N=t)}function Ce(t,n,r){r===void 0&&(r=N===null?e.TEXTURE0+te-1:N);let i=re[r];i===void 0&&(i={type:void 0,texture:void 0},re[r]=i),(i.type!==t||i.texture!==n)&&(N!==r&&(e.activeTexture(r),N=r),e.bindTexture(t,n||P[t]),i.type=t,i.texture=n)}function we(){let t=re[N];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)}function Te(){try{e.compressedTexImage2D(...arguments)}catch(e){B(`WebGLState:`,e)}}function Ee(){try{e.compressedTexImage3D(...arguments)}catch(e){B(`WebGLState:`,e)}}function De(){try{e.texSubImage2D(...arguments)}catch(e){B(`WebGLState:`,e)}}function Oe(){try{e.texSubImage3D(...arguments)}catch(e){B(`WebGLState:`,e)}}function ke(){try{e.compressedTexSubImage2D(...arguments)}catch(e){B(`WebGLState:`,e)}}function Ae(){try{e.compressedTexSubImage3D(...arguments)}catch(e){B(`WebGLState:`,e)}}function je(){try{e.texStorage2D(...arguments)}catch(e){B(`WebGLState:`,e)}}function Me(){try{e.texStorage3D(...arguments)}catch(e){B(`WebGLState:`,e)}}function Ne(){try{e.texImage2D(...arguments)}catch(e){B(`WebGLState:`,e)}}function I(){try{e.texImage3D(...arguments)}catch(e){B(`WebGLState:`,e)}}function Pe(t){return d[t]===void 0?e.getParameter(t):d[t]}function Fe(t,n){d[t]!==n&&(e.pixelStorei(t,n),d[t]=n)}function Ie(t){oe.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),oe.copy(t))}function L(t){se.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),se.copy(t))}function Le(t,n){let r=l.get(n);r===void 0&&(r=new WeakMap,l.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))}function R(t,n,r){let i=l.get(n).get(t);c[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),c[i]=r)}function Re(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),o.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),u={},d={},N=null,re={},f={},c={},p=new WeakMap,m=[],h=null,g=!1,_=null,v=null,y=null,b=null,x=null,S=null,C=null,w=new G(0,0,0),T=0,E=!1,D=null,O=null,k=null,A=null,ee=null,oe.set(0,0,e.canvas.width,e.canvas.height),se.set(0,0,e.canvas.width,e.canvas.height),a.reset(),o.reset(),s.reset()}return{buffers:{color:a,depth:o,stencil:s},enable:F,disable:le,bindFramebuffer:ue,drawBuffers:de,useProgram:fe,setBlending:he,setMaterial:ge,setFlipSided:_e,setCullFace:ve,setLineWidth:ye,setPolygonOffset:be,setScissorTest:xe,activeTexture:Se,bindTexture:Ce,unbindTexture:we,compressedTexImage2D:Te,compressedTexImage3D:Ee,texImage2D:Ne,texImage3D:I,pixelStorei:Fe,getParameter:Pe,updateUBOMapping:Le,uniformBlockBinding:R,texStorage2D:je,texStorage3D:Me,texSubImage2D:De,texSubImage3D:Oe,compressedTexSubImage2D:ke,compressedTexSubImage3D:Ae,scissor:Ie,viewport:L,reset:Re}}function Nl(e,u,d,f,p,m,h){let g=u.has(`WEBGL_multisampled_render_to_texture`)?u.get(`WEBGL_multisampled_render_to_texture`):null,_=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),v=new H,y=new WeakMap,b=new Set,x,S=new WeakMap,C=new Set,w=new FinalizationRegistry(e=>C.delete(e)),T=!1;try{T=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function E(e,t){return T?new OffscreenCanvas(e,t):Je(`canvas`)}function O(e,t,n){let r=1,i=Ae(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);x===void 0&&(x=E(n,a));let o=t?E(n,a):x;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),z(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&z(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function k(e){return e.generateMipmaps}function A(t){e.generateMipmap(t)}function ee(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function te(t,n,r,i,a,o=!1){if(t!==null){if(e[t]!==void 0)return e[t];z(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+t+`'`)}let s;i&&(s=u.get(`EXT_texture_norm16`),s||z(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let c=n;if(n===e.RED&&(r===e.FLOAT&&(c=e.R32F),r===e.HALF_FLOAT&&(c=e.R16F),r===e.UNSIGNED_BYTE&&(c=e.R8),r===e.UNSIGNED_SHORT&&s&&(c=s.R16_EXT),r===e.SHORT&&s&&(c=s.R16_SNORM_EXT)),n===e.RED_INTEGER&&(r===e.UNSIGNED_BYTE&&(c=e.R8UI),r===e.UNSIGNED_SHORT&&(c=e.R16UI),r===e.UNSIGNED_INT&&(c=e.R32UI),r===e.BYTE&&(c=e.R8I),r===e.SHORT&&(c=e.R16I),r===e.INT&&(c=e.R32I)),n===e.RG&&(r===e.FLOAT&&(c=e.RG32F),r===e.HALF_FLOAT&&(c=e.RG16F),r===e.UNSIGNED_BYTE&&(c=e.RG8),r===e.UNSIGNED_SHORT&&s&&(c=s.RG16_EXT),r===e.SHORT&&s&&(c=s.RG16_SNORM_EXT)),n===e.RG_INTEGER&&(r===e.UNSIGNED_BYTE&&(c=e.RG8UI),r===e.UNSIGNED_SHORT&&(c=e.RG16UI),r===e.UNSIGNED_INT&&(c=e.RG32UI),r===e.BYTE&&(c=e.RG8I),r===e.SHORT&&(c=e.RG16I),r===e.INT&&(c=e.RG32I)),n===e.RGB_INTEGER&&(r===e.UNSIGNED_BYTE&&(c=e.RGB8UI),r===e.UNSIGNED_SHORT&&(c=e.RGB16UI),r===e.UNSIGNED_INT&&(c=e.RGB32UI),r===e.BYTE&&(c=e.RGB8I),r===e.SHORT&&(c=e.RGB16I),r===e.INT&&(c=e.RGB32I)),n===e.RGBA_INTEGER&&(r===e.UNSIGNED_BYTE&&(c=e.RGBA8UI),r===e.UNSIGNED_SHORT&&(c=e.RGBA16UI),r===e.UNSIGNED_INT&&(c=e.RGBA32UI),r===e.BYTE&&(c=e.RGBA8I),r===e.SHORT&&(c=e.RGBA16I),r===e.INT&&(c=e.RGBA32I)),n===e.RGB&&(r===e.UNSIGNED_SHORT&&s&&(c=s.RGB16_EXT),r===e.SHORT&&s&&(c=s.RGB16_SNORM_EXT),r===e.UNSIGNED_INT_5_9_9_9_REV&&(c=e.RGB9_E5),r===e.UNSIGNED_INT_10F_11F_11F_REV&&(c=e.R11F_G11F_B10F)),n===e.RGBA){let t=o?Be:Lt.getTransfer(a);r===e.FLOAT&&(c=e.RGBA32F),r===e.HALF_FLOAT&&(c=e.RGBA16F),r===e.UNSIGNED_BYTE&&(c=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),r===e.UNSIGNED_SHORT&&s&&(c=s.RGBA16_EXT),r===e.SHORT&&s&&(c=s.RGBA16_SNORM_EXT),r===e.UNSIGNED_SHORT_4_4_4_4&&(c=e.RGBA4),r===e.UNSIGNED_SHORT_5_5_5_1&&(c=e.RGB5_A1)}return(c===e.R16F||c===e.R32F||c===e.RG16F||c===e.RG32F||c===e.RGBA16F||c===e.RGBA32F)&&u.get(`EXT_color_buffer_float`),c}function ne(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,z(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function j(e,t){return k(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function M(e){let t=new WeakRef(e);f.get(e).__ref=t,C.add(t),w.register(e,t,t)}function N(e){let t=f.get(e).__ref;t!==void 0&&(C.delete(t),w.unregister(t))}function re(e){ae(e.target)}function ie(e){oe(e.target)}function ae(e){e.removeEventListener(`dispose`,re),N(e),se(e),e.isVideoTexture&&y.delete(e),e.isHTMLTexture&&b.delete(e)}function oe(e){e.removeEventListener(`dispose`,ie),N(e),P(e)}function se(e){let t=f.get(e);if(t.__webglInit===void 0)return;let n=e.source,r=S.get(n);if(r){let i=r[t.__cacheKey];i.usedTimes--,i.usedTimes===0&&ce(e),Object.keys(r).length===0&&S.delete(n)}f.remove(e)}function ce(t){let n=f.get(t);e.deleteTexture(n.__webglTexture);let r=t.source,i=S.get(r);delete i[n.__cacheKey],h.memory.textures--}function P(t){let n=f.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let r=t.depthTexture;if(r&&r.renderTarget===t&&ae(r),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let i=t.textures;for(let t=0,n=i.length;t<n;t++){let n=f.get(i[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),h.memory.textures--),f.remove(i[t])}f.remove(t)}let F=0;function le(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function ue(t,n){let r=f.get(t);if(t.isVideoTexture&&Oe(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&r.__version!==t.version){let e=t.image;if(e===null)z(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)z(`WebGLRenderer: Texture marked for update but image is incomplete`);else{ye(r,t,n);return}}else t.isExternalTexture&&(r.__webglTexture=t.sourceTexture?t.sourceTexture:null);d.bindTexture(e.TEXTURE_2D,r.__webglTexture,e.TEXTURE0+n)}function de(t,n){let r=f.get(t);t.version>0&&r.__version!==t.version?be(r,t,n):d.bindTexture(e.TEXTURE_CUBE_MAP,r.__webglTexture,e.TEXTURE0+n)}let fe={[t]:e.REPEAT,[n]:e.CLAMP_TO_EDGE,[r]:e.MIRRORED_REPEAT},pe={[i]:e.NEAREST,[a]:e.NEAREST_MIPMAP_NEAREST,[o]:e.NEAREST_MIPMAP_LINEAR,[s]:e.LINEAR,[c]:e.LINEAR_MIPMAP_NEAREST,[l]:e.LINEAR_MIPMAP_LINEAR},me={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function he(t,n){if(n.type===1015&&u.has(`OES_texture_float_linear`)===!1&&(n.magFilter===1006||n.magFilter===1007||n.magFilter===1005||n.magFilter===1008||n.minFilter===1006||n.minFilter===1007||n.minFilter===1005||n.minFilter===1008)&&z(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.`),e.texParameteri(t,e.TEXTURE_WRAP_S,fe[n.wrapS]),e.texParameteri(t,e.TEXTURE_WRAP_T,fe[n.wrapT]),(t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY)&&e.texParameteri(t,e.TEXTURE_WRAP_R,fe[n.wrapR]),e.texParameteri(t,e.TEXTURE_MAG_FILTER,pe[n.magFilter]),e.texParameteri(t,e.TEXTURE_MIN_FILTER,pe[n.minFilter]),n.compareFunction&&(e.texParameteri(t,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(t,e.TEXTURE_COMPARE_FUNC,me[n.compareFunction])),u.has(`EXT_texture_filter_anisotropic`)===!0){if(n.magFilter===1003||n.minFilter!==1005&&n.minFilter!==1008||n.type===1015&&u.has(`OES_texture_float_linear`)===!1)return;if(n.anisotropy>1||f.get(n).__currentAnisotropy){let r=u.get(`EXT_texture_filter_anisotropic`);e.texParameterf(t,r.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(n.anisotropy,p.getMaxAnisotropy())),f.get(n).__currentAnisotropy=n.anisotropy}}}function ge(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,re),M(n));let i=n.source,a=S.get(i);a===void 0&&(a={},S.set(i,a));let o=le(n);if(o!==t.__cacheKey){a[o]===void 0&&(a[o]={texture:e.createTexture(),usedTimes:0},h.memory.textures++,r=!0),a[o].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&ce(n)),t.__cacheKey=o,t.__webglTexture=a[o].texture}return r}function _e(e,t,n){return Math.floor(Math.floor(e/n)/t)}function ve(t,n,r,i){let a=t.updateRanges;if(a.length===0)d.texSubImage2D(e.TEXTURE_2D,0,0,0,n.width,n.height,r,i,n.data);else{a.sort((e,t)=>e.start-t.start);let o=0;for(let e=1;e<a.length;e++){let t=a[o],r=a[e],i=t.start+t.count,s=_e(r.start,n.width,4),c=_e(t.start,n.width,4);r.start<=i+1&&s===c&&_e(r.start+r.count-1,n.width,4)===s?t.count=Math.max(t.count,r.start+r.count-t.start):(++o,a[o]=r)}a.length=o+1;let s=d.getParameter(e.UNPACK_ROW_LENGTH),c=d.getParameter(e.UNPACK_SKIP_PIXELS),l=d.getParameter(e.UNPACK_SKIP_ROWS);d.pixelStorei(e.UNPACK_ROW_LENGTH,n.width);for(let t=0,o=a.length;t<o;t++){let o=a[t],s=Math.floor(o.start/4),c=Math.ceil(o.count/4),l=s%n.width,u=Math.floor(s/n.width),f=c;d.pixelStorei(e.UNPACK_SKIP_PIXELS,l),d.pixelStorei(e.UNPACK_SKIP_ROWS,u),d.texSubImage2D(e.TEXTURE_2D,0,l,u,f,1,r,i,n.data)}t.clearUpdateRanges(),d.pixelStorei(e.UNPACK_ROW_LENGTH,s),d.pixelStorei(e.UNPACK_SKIP_PIXELS,c),d.pixelStorei(e.UNPACK_SKIP_ROWS,l)}}function ye(t,n,r){let i=e.TEXTURE_2D;(n.isDataArrayTexture||n.isCompressedArrayTexture)&&(i=e.TEXTURE_2D_ARRAY),n.isData3DTexture&&(i=e.TEXTURE_3D);let a=ge(t,n),o=n.source;d.bindTexture(i,t.__webglTexture,e.TEXTURE0+r);let s=f.get(o);if(o.version!==s.__version||a===!0){if(d.activeTexture(e.TEXTURE0+r),!(typeof ImageBitmap<`u`&&n.image instanceof ImageBitmap)){let t=Lt.getPrimaries(Lt.workingColorSpace),r=n.colorSpace===``?null:Lt.getPrimaries(n.colorSpace),i=n.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;d.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,n.flipY),d.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,n.premultiplyAlpha),d.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,i)}d.pixelStorei(e.UNPACK_ALIGNMENT,n.unpackAlignment);let t=O(n.image,!1,p.maxTextureSize);t=ke(n,t);let c=m.convert(n.format,n.colorSpace),l=m.convert(n.type),u=te(n.internalFormat,c,l,n.normalized,n.colorSpace,n.isVideoTexture);he(i,n);let f,h=n.mipmaps,g=n.isVideoTexture!==!0,_=s.__version===void 0||a===!0,v=o.dataReady,y=j(n,t);if(n.isDepthTexture)u=ne(n.format===D,n.type),_&&(g?d.texStorage2D(e.TEXTURE_2D,1,u,t.width,t.height):d.texImage2D(e.TEXTURE_2D,0,u,t.width,t.height,0,c,l,null));else if(n.isDataTexture){if(h.length>0){g&&_&&d.texStorage2D(e.TEXTURE_2D,y,u,h[0].width,h[0].height);for(let t=0,n=h.length;t<n;t++)f=h[t],g?v&&d.texSubImage2D(e.TEXTURE_2D,t,0,0,f.width,f.height,c,l,f.data):d.texImage2D(e.TEXTURE_2D,t,u,f.width,f.height,0,c,l,f.data);n.generateMipmaps=!1}else g?(_&&d.texStorage2D(e.TEXTURE_2D,y,u,t.width,t.height),v&&ve(n,t,c,l)):d.texImage2D(e.TEXTURE_2D,0,u,t.width,t.height,0,c,l,t.data)}else if(n.isCompressedTexture){if(n.isCompressedArrayTexture){g&&_&&d.texStorage3D(e.TEXTURE_2D_ARRAY,y,u,h[0].width,h[0].height,t.depth);for(let r=0,i=h.length;r<i;r++)if(f=h[r],n.format!==1023){if(c!==null){if(g){if(v){if(n.layerUpdates.size>0){let t=Po(f.width,f.height,n.format,n.type);for(let i of n.layerUpdates){let n=f.data.subarray(i*t/f.data.BYTES_PER_ELEMENT,(i+1)*t/f.data.BYTES_PER_ELEMENT);d.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,r,0,0,i,f.width,f.height,1,c,n)}}else d.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,r,0,0,0,f.width,f.height,t.depth,c,f.data)}}else d.compressedTexImage3D(e.TEXTURE_2D_ARRAY,r,u,f.width,f.height,t.depth,0,f.data,0,0)}else z(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else g?v&&d.texSubImage3D(e.TEXTURE_2D_ARRAY,r,0,0,0,f.width,f.height,t.depth,c,l,f.data):d.texImage3D(e.TEXTURE_2D_ARRAY,r,u,f.width,f.height,t.depth,0,c,l,f.data);n.layerUpdates.size>0&&n.clearLayerUpdates()}else{g&&_&&d.texStorage2D(e.TEXTURE_2D,y,u,h[0].width,h[0].height);for(let t=0,r=h.length;t<r;t++)f=h[t],n.format===1023?g?v&&d.texSubImage2D(e.TEXTURE_2D,t,0,0,f.width,f.height,c,l,f.data):d.texImage2D(e.TEXTURE_2D,t,u,f.width,f.height,0,c,l,f.data):c===null?z(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):g?v&&d.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,f.width,f.height,c,f.data):d.compressedTexImage2D(e.TEXTURE_2D,t,u,f.width,f.height,0,f.data)}}else if(n.isDataArrayTexture){if(g){if(_&&d.texStorage3D(e.TEXTURE_2D_ARRAY,y,u,t.width,t.height,t.depth),v){if(n.layerUpdates.size>0){let r=Po(t.width,t.height,n.format,n.type);for(let i of n.layerUpdates){let n=t.data.subarray(i*r/t.data.BYTES_PER_ELEMENT,(i+1)*r/t.data.BYTES_PER_ELEMENT);d.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,i,t.width,t.height,1,c,l,n)}n.clearLayerUpdates()}else d.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,t.width,t.height,t.depth,c,l,t.data)}}else d.texImage3D(e.TEXTURE_2D_ARRAY,0,u,t.width,t.height,t.depth,0,c,l,t.data)}else if(n.isData3DTexture)g?(_&&d.texStorage3D(e.TEXTURE_3D,y,u,t.width,t.height,t.depth),v&&d.texSubImage3D(e.TEXTURE_3D,0,0,0,0,t.width,t.height,t.depth,c,l,t.data)):d.texImage3D(e.TEXTURE_3D,0,u,t.width,t.height,t.depth,0,c,l,t.data);else if(n.isFramebufferTexture){if(_){if(g)d.texStorage2D(e.TEXTURE_2D,y,u,t.width,t.height);else{let n=t.width,r=t.height;for(let t=0;t<y;t++)d.texImage2D(e.TEXTURE_2D,t,u,n,r,0,c,l,null),n>>=1,r>>=1}}}else if(n.isHTMLTexture){if(`texElementImage2D`in e){let r=e.canvas;if(r.hasAttribute(`layoutsubtree`)||r.setAttribute(`layoutsubtree`,`true`),t.parentNode!==r){r.appendChild(t),b.add(n),r.onpaint=e=>{let t=e.changedElements;for(let e of b)t.includes(e.image)&&(e.needsUpdate=!0)},r.requestPaint();return}if(e.texElementImage2D.length===3)e.texElementImage2D(e.TEXTURE_2D,e.RGBA8,t);else{let n=e.RGBA,r=e.RGBA,i=e.UNSIGNED_BYTE;e.texElementImage2D(e.TEXTURE_2D,0,n,r,i,t)}e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(h.length>0){if(g&&_){let t=Ae(h[0]);d.texStorage2D(e.TEXTURE_2D,y,u,t.width,t.height)}for(let t=0,n=h.length;t<n;t++)f=h[t],g?v&&d.texSubImage2D(e.TEXTURE_2D,t,0,0,c,l,f):d.texImage2D(e.TEXTURE_2D,t,u,c,l,f);n.generateMipmaps=!1}else if(g){if(_){let n=Ae(t);d.texStorage2D(e.TEXTURE_2D,y,u,n.width,n.height)}v&&d.texSubImage2D(e.TEXTURE_2D,0,0,0,c,l,t)}else d.texImage2D(e.TEXTURE_2D,0,u,c,l,t);k(n)&&n.mipmapsAutoUpdate===!0&&A(i),s.__version=o.version,n.onUpdate&&n.onUpdate(n)}t.__version=n.version}function be(t,n,r){if(n.image.length!==6)return;let i=ge(t,n),a=n.source;d.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+r);let o=f.get(a);if(a.version!==o.__version||i===!0){d.activeTexture(e.TEXTURE0+r);let t=Lt.getPrimaries(Lt.workingColorSpace),s=n.colorSpace===``?null:Lt.getPrimaries(n.colorSpace),c=n.colorSpace===``||t===s?e.NONE:e.BROWSER_DEFAULT_WEBGL;d.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,n.flipY),d.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,n.premultiplyAlpha),d.pixelStorei(e.UNPACK_ALIGNMENT,n.unpackAlignment),d.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,c);let l=n.isCompressedTexture||n.image[0].isCompressedTexture,u=n.image[0]&&n.image[0].isDataTexture,f=[];for(let e=0;e<6;e++)!l&&!u?f[e]=O(n.image[e],!0,p.maxCubemapSize):f[e]=u?n.image[e].image:n.image[e],f[e]=ke(n,f[e]);let h=f[0],g=m.convert(n.format,n.colorSpace),_=m.convert(n.type),v=te(n.internalFormat,g,_,n.normalized,n.colorSpace),y=n.isVideoTexture!==!0,b=o.__version===void 0||i===!0,x=a.dataReady,S=j(n,h);he(e.TEXTURE_CUBE_MAP,n);let C;if(n.isDepthTexture){if(v=ne(n.format===D,n.type),b){if(y)d.texStorage2D(e.TEXTURE_CUBE_MAP,1,v,h.width,h.height);else for(let t=0;t<6;t++)d.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,h.width,h.height,0,g,_,null)}}else if(l){y&&b&&d.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,h.width,h.height);for(let t=0;t<6;t++){C=f[t].mipmaps;for(let r=0;r<C.length;r++){let i=C[r];n.format===1023?y?x&&d.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,_,i.data):d.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,i.width,i.height,0,g,_,i.data):g===null?z(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):y?x&&d.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,i.data):d.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,i.width,i.height,0,i.data)}}}else{if(C=n.mipmaps,y&&b){C.length>0&&S++;let t=Ae(f[0]);d.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,t.width,t.height)}for(let t=0;t<6;t++)if(u){y?x&&d.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,f[t].width,f[t].height,g,_,f[t].data):d.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,f[t].width,f[t].height,0,g,_,f[t].data);for(let n=0;n<C.length;n++){let r=C[n].image[t].image;y?x&&d.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,n+1,0,0,r.width,r.height,g,_,r.data):d.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,n+1,v,r.width,r.height,0,g,_,r.data)}}else{y?x&&d.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,f[t]):d.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,g,_,f[t]);for(let n=0;n<C.length;n++){let r=C[n];y?x&&d.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,n+1,0,0,g,_,r.image[t]):d.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,n+1,v,g,_,r.image[t])}}}k(n)&&n.mipmapsAutoUpdate===!0&&A(e.TEXTURE_CUBE_MAP),o.__version=a.version,n.onUpdate&&n.onUpdate(n)}t.__version=n.version}function xe(t,n,r,i,a,o){let s=m.convert(r.format,r.colorSpace),c=m.convert(r.type),l=te(r.internalFormat,s,c,r.normalized,r.colorSpace),u=f.get(n),p=f.get(r);if(p.__renderTarget=n,!u.__hasExternalTextures){let t=Math.max(1,n.width>>o),r=Math.max(1,n.height>>o);a===e.TEXTURE_3D||a===e.TEXTURE_2D_ARRAY?d.texImage3D(a,o,l,t,r,n.depth,0,s,c,null):d.texImage2D(a,o,l,t,r,0,s,c,null)}d.bindFramebuffer(e.FRAMEBUFFER,t),De(n)?g.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,i,a,p.__webglTexture,0,Ee(n)):(a===e.TEXTURE_2D||a>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&a<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,i,a,p.__webglTexture,o),d.bindFramebuffer(e.FRAMEBUFFER,null)}function Se(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=ne(n.stencilBuffer,a),s=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;De(n)?g.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Ee(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,Ee(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,s,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let a=t[i],o=m.convert(a.format,a.colorSpace),s=m.convert(a.type),c=te(a.internalFormat,o,s,a.normalized,a.colorSpace);De(n)?g.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Ee(n),c,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,Ee(n),c,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,c,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function Ce(t,n,r){let i=n.isWebGLCubeRenderTarget===!0;if(d.bindFramebuffer(e.FRAMEBUFFER,t),!(n.depthTexture&&n.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let a=f.get(n.depthTexture);a.__renderTarget=n;let o=i?n.depthTexture.image[0]:n.depthTexture.image;a.__webglTexture&&o.width===n.width&&o.height===n.height||(o.width=n.width,o.height=n.height,n.depthTexture.needsUpdate=!0),i?de(n.depthTexture,0):ue(n.depthTexture,0);let s=a.__webglTexture,c=Ee(n),l=i?e.TEXTURE_CUBE_MAP_POSITIVE_X+r:e.TEXTURE_2D,u=n.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(n.depthTexture.format===1026)De(n)?g.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,u,l,s,0,c):e.framebufferTexture2D(e.FRAMEBUFFER,u,l,s,0);else if(n.depthTexture.format===1027)De(n)?g.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,u,l,s,0,c):e.framebufferTexture2D(e.FRAMEBUFFER,u,l,s,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function we(t){let n=f.get(t),r=t.isWebGLCubeRenderTarget===!0;if(n.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(n.__depthDisposeCallback&&n.__depthDisposeCallback(),e){let t=()=>{delete n.__boundDepthTexture,delete n.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),n.__depthDisposeCallback=t}n.__boundDepthTexture=e}if(t.depthTexture&&!n.__autoAllocateDepthBuffer){if(r)for(let e=0;e<6;e++)Ce(n.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?Ce(n.__webglFramebuffer[0],t,0):Ce(n.__webglFramebuffer,t,0)}else if(r){n.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(d.bindFramebuffer(e.FRAMEBUFFER,n.__webglFramebuffer[r]),n.__webglDepthbuffer[r]===void 0)n.__webglDepthbuffer[r]=e.createRenderbuffer(),Se(n.__webglDepthbuffer[r],t,!1);else{let i=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=n.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,i,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?d.bindFramebuffer(e.FRAMEBUFFER,n.__webglFramebuffer[0]):d.bindFramebuffer(e.FRAMEBUFFER,n.__webglFramebuffer),n.__webglDepthbuffer===void 0)n.__webglDepthbuffer=e.createRenderbuffer(),Se(n.__webglDepthbuffer,t,!1);else{let r=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,i=n.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,i),e.framebufferRenderbuffer(e.FRAMEBUFFER,r,e.RENDERBUFFER,i)}d.bindFramebuffer(e.FRAMEBUFFER,null)}let Te=[];function Ee(e){return Math.min(p.maxSamples,e.samples)}function De(e){let t=f.get(e);return e.samples>0&&u.has(`WEBGL_multisampled_render_to_texture`)===!0&&t.__useRenderToTexture!==!1}function Oe(e){let t=h.render.frame;y.get(e)!==t&&(y.set(e,t),e.update())}function ke(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(Lt.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&z(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):B(`WebGLTextures: Unsupported texture color space:`,n)),t}function Ae(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(v.width=e.naturalWidth||e.width,v.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(v.width=e.displayWidth,v.height=e.displayHeight):(v.width=e.width,v.height=e.height),v}this.allocateTextureUnit=function(){let e=F;return e>=p.maxTextures&&z(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+p.maxTextures),F+=1,e},this.resetTextureUnits=function(){F=0},this.getTextureUnits=function(){return F},this.setTextureUnits=function(e){F=e},this.setTexture2D=ue,this.setTexture2DArray=function(t,n){let r=f.get(t);t.isRenderTargetTexture===!1&&t.version>0&&r.__version!==t.version?ye(r,t,n):(t.isExternalTexture&&(r.__webglTexture=t.sourceTexture?t.sourceTexture:null),d.bindTexture(e.TEXTURE_2D_ARRAY,r.__webglTexture,e.TEXTURE0+n))},this.setTexture3D=function(t,n){let r=f.get(t);t.isRenderTargetTexture===!1&&t.version>0&&r.__version!==t.version?ye(r,t,n):d.bindTexture(e.TEXTURE_3D,r.__webglTexture,e.TEXTURE0+n)},this.setTextureCube=de,this.rebindTextures=function(t,n,r){let i=f.get(t);n!==void 0&&xe(i.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),r!==void 0&&we(t)},this.setupRenderTarget=function(t){let n=t.texture,r=f.get(t),i=f.get(n);t.addEventListener(`dispose`,ie),M(t);let a=t.textures,o=t.isWebGLCubeRenderTarget===!0,s=a.length>1;if(s||(i.__webglTexture===void 0&&(i.__webglTexture=e.createTexture()),i.__version=n.version,h.memory.textures++),o){r.__webglFramebuffer=[];for(let t=0;t<6;t++)if(n.mipmaps.length>0){r.__webglFramebuffer[t]=[];for(let i=0;i<n.mipmaps.length;i++)r.__webglFramebuffer[t][i]=e.createFramebuffer()}else r.__webglFramebuffer[t]=e.createFramebuffer()}else{if(n.mipmaps.length>0){r.__webglFramebuffer=[];for(let t=0;t<n.mipmaps.length;t++)r.__webglFramebuffer[t]=e.createFramebuffer()}else r.__webglFramebuffer=e.createFramebuffer();if(s)for(let t=0,n=a.length;t<n;t++){let n=f.get(a[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),h.memory.textures++)}if(t.samples>0&&De(t)===!1){r.__webglMultisampledFramebuffer=e.createFramebuffer(),r.__webglColorRenderbuffer=[],d.bindFramebuffer(e.FRAMEBUFFER,r.__webglMultisampledFramebuffer);for(let n=0;n<a.length;n++){let i=a[n];r.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,r.__webglColorRenderbuffer[n]);let o=m.convert(i.format,i.colorSpace),s=m.convert(i.type),c=te(i.internalFormat,o,s,i.normalized,i.colorSpace,t.isXRRenderTarget===!0),l=Ee(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,l,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,r.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(r.__webglDepthRenderbuffer=e.createRenderbuffer(),Se(r.__webglDepthRenderbuffer,t,!0)),d.bindFramebuffer(e.FRAMEBUFFER,null)}}if(o){d.bindTexture(e.TEXTURE_CUBE_MAP,i.__webglTexture),he(e.TEXTURE_CUBE_MAP,n);for(let i=0;i<6;i++)if(n.mipmaps.length>0)for(let a=0;a<n.mipmaps.length;a++)xe(r.__webglFramebuffer[i][a],t,n,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+i,a);else xe(r.__webglFramebuffer[i],t,n,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+i,0);k(n)?A(e.TEXTURE_CUBE_MAP):n.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,n.mipmaps.length-1),d.unbindTexture()}else if(s){for(let n=0,i=a.length;n<i;n++){let i=a[n],o=f.get(i),s=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(s=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),d.bindTexture(s,o.__webglTexture),he(s,i),xe(r.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0+n,s,0),k(i)&&A(s)}d.unbindTexture()}else{let a=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(a=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),d.bindTexture(a,i.__webglTexture),he(a,n),n.mipmaps.length>0)for(let i=0;i<n.mipmaps.length;i++)xe(r.__webglFramebuffer[i],t,n,e.COLOR_ATTACHMENT0,a,i);else xe(r.__webglFramebuffer,t,n,e.COLOR_ATTACHMENT0,a,0);k(n)?A(a):n.mipmaps.length>0&&e.texParameteri(a,e.TEXTURE_MAX_LEVEL,n.mipmaps.length-1),d.unbindTexture()}t.depthBuffer&&we(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let n=0,r=t.length;n<r;n++){let r=t[n];if(k(r)&&r.mipmapsAutoUpdate===!0){let t=ee(e),n=f.get(r).__webglTexture;d.bindTexture(t,n),A(t),d.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(De(t)===!1){let n=t.textures,r=t.width,i=t.height,a=e.COLOR_BUFFER_BIT,o=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,s=f.get(t),c=n.length>1;if(c)for(let t=0;t<n.length;t++)d.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),d.bindFramebuffer(e.FRAMEBUFFER,s.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);d.bindFramebuffer(e.READ_FRAMEBUFFER,s.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?d.bindFramebuffer(e.DRAW_FRAMEBUFFER,s.__webglFramebuffer[0]):d.bindFramebuffer(e.DRAW_FRAMEBUFFER,s.__webglFramebuffer);for(let l=0;l<n.length;l++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(a|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(a|=e.STENCIL_BUFFER_BIT)),c){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,s.__webglColorRenderbuffer[l]);let t=f.get(n[l]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,r,i,0,0,r,i,a,e.NEAREST),_===!0&&(Te.length=0,Te.push(e.COLOR_ATTACHMENT0+l),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&Te.push(o),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,Te))}if(d.bindFramebuffer(e.READ_FRAMEBUFFER,null),d.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),c)for(let t=0;t<n.length;t++){d.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,s.__webglColorRenderbuffer[t]);let r=f.get(n[t]).__webglTexture;d.bindFramebuffer(e.FRAMEBUFFER,s.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,r,0)}d.bindFramebuffer(e.DRAW_FRAMEBUFFER,s.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&_){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=we,this.setupFrameBufferTexture=xe,this.useMultisampledRTT=De,this.dispose=function(){for(let e of C){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?oe(t):ae(t))}C.clear(),b.clear()}}function Pl(e,t){function n(n,r=``){let i,a=Lt.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if(i=t.get(`WEBGL_compressed_texture_s3tc_srgb`),i!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if(i=t.get(`WEBGL_compressed_texture_s3tc`),i!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if(i=t.get(`WEBGL_compressed_texture_pvrtc`),i!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if(i=t.get(`WEBGL_compressed_texture_etc`),i!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if(i=t.get(`WEBGL_compressed_texture_astc`),i!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if(i=t.get(`EXT_texture_compression_bptc`),i!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if(i=t.get(`EXT_texture_compression_rgtc`),i!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}return{convert:n}}var Fl=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Il=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,Ll=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new na(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new ya({vertexShader:Fl,fragmentShader:Il,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new xi(new ca(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Rl=class extends nt{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,d=null,f=null,p=null,m=null,g=typeof XRWebGLBinding<`u`,_=new Ll,v={},y=t.getContextAttributes(),x=null,S=null,C=[],w=[],O=new H,k=null,A=null,ee=new ao;ee.viewport=new Jt;let te=new ao;te.viewport=new Jt;let ne=[ee,te],j=new ho,M=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=C[e];return t===void 0&&(t=new An,C[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=C[e];return t===void 0&&(t=new An,C[e]=t),t.getGripSpace()},this.getHand=function(e){let t=C[e];return t===void 0&&(t=new An,C[e]=t),t.getHandSpace()};function re(e){let t=w.indexOf(e.inputSource);if(t===-1)return;let n=C[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function ie(){r.removeEventListener(`select`,re),r.removeEventListener(`selectstart`,re),r.removeEventListener(`selectend`,re),r.removeEventListener(`squeeze`,re),r.removeEventListener(`squeezestart`,re),r.removeEventListener(`squeezeend`,re),r.removeEventListener(`end`,ie),r.removeEventListener(`inputsourceschange`,ae);for(let e=0;e<C.length;e++){let t=w[e];t!==null&&(w[e]=null,C[e].disconnect(t))}M=null,N=null,_.reset();for(let e in v)delete v[e];if(e.setRenderTarget(x),p=null,f=null,d=null,r=null,S=null,F.stop(),n.isPresenting=!1,e.setPixelRatio(k),e.setSize(O.width,O.height,!1),A!==null){let e=A.camera;e.fov=A.fov,e.zoom=A.zoom,e.updateProjectionMatrix(),A=null}n.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&z(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&z(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return f===null?p:f},this.getBinding=function(){return d===null&&g&&(d=new XRWebGLBinding(r,t)),d},this.getFrame=function(){return m},this.getSession=function(){return r},this.setSession=async function(l){if(r=l,r!==null){if(x=e.getRenderTarget(),r.addEventListener(`select`,re),r.addEventListener(`selectstart`,re),r.addEventListener(`selectend`,re),r.addEventListener(`squeeze`,re),r.addEventListener(`squeezestart`,re),r.addEventListener(`squeezeend`,re),r.addEventListener(`end`,ie),r.addEventListener(`inputsourceschange`,ae),y.xrCompatible!==!0&&await t.makeXRCompatible(),k=e.getPixelRatio(),e.getSize(O),g&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;y.depth&&(o=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=y.stencil?D:E,a=y.stencil?b:h);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};d=this.getBinding(),f=d.createProjectionLayer(s),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),S=new Xt(f.textureWidth,f.textureHeight,{format:T,type:u,depthTexture:new ea(f.textureWidth,f.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let n={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:i};p=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),S=new Xt(p.framebufferWidth,p.framebufferHeight,{format:T,type:u,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),F.setContext(r),F.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function ae(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=w.indexOf(n);r>=0&&(w[r]=null,C[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=w.indexOf(n);if(r===-1){for(let e=0;e<C.length;e++)if(e>=w.length){w.push(n),r=e;break}else if(w[e]===null){w[e]=n,r=e;break}if(r===-1)break}let i=C[r];i&&i.connect(n)}}function oe(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;_.texture!==null&&(_.depthNear>0&&(t=_.depthNear),_.depthFar>0&&(n=_.depthFar)),j.near=te.near=ee.near=t,j.far=te.far=ee.far=n,(M!==j.near||N!==j.far)&&(r.updateRenderState({depthNear:j.near,depthFar:j.far}),M=j.near,N=j.far),j.layers.mask=e.layers.mask|6,ee.layers.mask=j.layers.mask&-5,te.layers.mask=j.layers.mask&-3;let i=e.parent,a=j.cameras;oe(j,i);for(let e=0;e<a.length;e++)oe(a[e],i);j.projectionMatrix.copy(ee.projectionMatrix),j.projectionMatrixInverse.copy(ee.projectionMatrixInverse),A===null&&e.isPerspectiveCamera&&(A={camera:e,fov:e.fov,zoom:e.zoom}),se(e,j,i)};function se(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=ot*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return j},this.getFoveation=function(){if(f!==null||p!==null)return s},this.setFoveation=function(e){s=e,f!==null&&(f.fixedFoveation=e),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=e)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(j)},this.getCameraTexture=function(e){return v[e]};let ce=null;function P(t,i){if(l=i.getViewerPose(c||a),m=i,l!==null){let t=l.views;p!==null&&(e.setRenderTargetFramebuffer(S,p.framebuffer),e.setRenderTarget(S));let i=!1;t.length!==j.cameras.length&&(j.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(p!==null)a=p.getViewport(r);else{let t=d.getViewSubImage(f,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(S,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(S))}let o=ne[n];o===void 0&&(o=new ao,o.layers.enable(n),o.viewport=new Jt,ne[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(j.matrix.copy(o.matrix),j.matrix.decompose(j.position,j.quaternion,j.scale)),i===!0&&j.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&g){d=n.getBinding();let e=d.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&_.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&g){e.state.unbindTexture(),d=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=v[n];e||(e=new na,v[n]=e);let t=d.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<C.length;e++){let t=w[e],n=C[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}ce&&ce(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),m=null}let F=new Io;F.setAnimationLoop(P),this.setAnimationLoop=function(e){ce=e},this.dispose=function(){}}},zl=new $t,Bl=new W;Bl.set(-1,0,0,0,1,0,0,0,1);function Vl(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(t,n){n.color.getRGB(t.fogColor.value,ha(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)}function i(e,t,n,r,i){t.isNodeMaterial?t.uniformsNeedUpdate=!1:t.isMeshBasicMaterial?a(e,t):t.isMeshLambertMaterial?(a(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshToonMaterial?(a(e,t),d(e,t)):t.isMeshPhongMaterial?(a(e,t),u(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshStandardMaterial?(a(e,t),f(e,t),t.isMeshPhysicalMaterial&&p(e,t,i)):t.isMeshMatcapMaterial?(a(e,t),m(e,t)):t.isMeshDepthMaterial?a(e,t):t.isMeshDistanceMaterial?(a(e,t),h(e,t)):t.isMeshNormalMaterial?a(e,t):t.isLineBasicMaterial?(o(e,t),t.isLineDashedMaterial&&s(e,t)):t.isPointsMaterial?c(e,t,n,r):t.isSpriteMaterial?l(e,t):t.isShadowMaterial?(e.color.value.copy(t.color),e.opacity.value=t.opacity):t.isShaderMaterial&&(t.uniformsNeedUpdate=!1)}function a(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(zl.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(Bl),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function o(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}function s(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}function c(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function l(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function u(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}function d(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}function f(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function p(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}function m(e,t){t.matcap&&(e.matcap.value=t.matcap)}function h(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:i}}function Hl(e,t,n,r){let i={},a={};function o(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])}function s(e,n){let o=i[e.id];o===void 0&&(m(e),o=c(e),i[e.id]=o,e.addEventListener(`dispose`,g));let s=n.program;r.updateUBOMapping(e,s);let u=t.render.frame;a[e.id]!==u&&(l(e),a[e.id]=u)}function c(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}function l(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)u(t[n],e,n,a);else u(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function u(t,n,r,i){if(f(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=h(i,!0);d(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else d(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function d(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function f(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)p(i[n],e,n)===!0&&(t=!0);return t}return p(i,r,a)}function p(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function m(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=h(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function h(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?z(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):z(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function g(t){let n=t.target;n.removeEventListener(`dispose`,g),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}function _(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}return{bind:o,update:s,dispose:_}}var Ul=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Wl=null;function Gl(){return Wl===null&&(Wl=new Fi(Ul,16,16,A,_),Wl.name=`DFG_LUT`,Wl.minFilter=s,Wl.magFilter=s,Wl.wrapS=n,Wl.wrapT=n,Wl.generateMipmaps=!1,Wl.needsUpdate=!0),Wl}var Kl=class{constructor(e={}){let{canvas:t=Ye(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:c=!1,powerPreference:d=`default`,failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:m=!1,outputBufferType:g=u}=e;this.isWebGLRenderer=!0;let x;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);x=n.getContextAttributes().alpha}else x=a;let S=g,C=new Set([te,ee,k]),w=new Set([u,h,p,b,v,y]),T=new Uint32Array(4),E=new Int32Array(4),D={textures:[],min:[],max:[],resolution:[]},O=null,A=null,ne=[],j=[],M=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let N=this,re=!1,ie=null,ae=null,oe=null,se=null;this._outputColorSpace=Re;let ce=0,P=0,F=null,le=-1,ue=null,de=new Jt,fe=new Jt,pe=null,me=new G(0),he=0,ge=t.width,_e=t.height,ve=1,ye=null,be=null,xe=new Jt(0,0,ge,_e),Se=new Jt(0,0,ge,_e),Ce=!1,we=new Hi,Te=new Wi,Ee=!1,De=!1,Oe=new $t,ke=new U,Ae=new Jt,je={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Me=!1;function Ne(){return F===null?ve:1}let I=n;function Pe(e,n){return t.getContext(e,n)}let Fe,Ie,L,Le,R,ze,Be,Ve,He,Ue,We,Ke,qe,Je,Xe,Qe,$e,tt,nt,rt,it,at,ot;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:c,powerPreference:d,failIfMajorPerformanceCaveat:f};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r187`),t.addEventListener(`webglcontextlost`,ct,!1),t.addEventListener(`webglcontextrestored`,lt,!1),t.addEventListener(`webglcontextcreationerror`,ut,!1),I===null){let t=`webgl2`;if(I=Pe(t,e),I===null)throw Pe(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}st()}catch(e){throw t.removeEventListener(`webglcontextlost`,ct,!1),t.removeEventListener(`webglcontextrestored`,lt,!1),t.removeEventListener(`webglcontextcreationerror`,ut,!1),B(`WebGLRenderer: `+e.message),e}function st(){Fe=new fs(I),Fe.init(),it=new Pl(I,Fe),Ie=new Ko(I,Fe,e,it),L=new Ml(I,Fe),Ie.reversedDepthBuffer&&m&&L.buffers.depth.setReversed(!0),ae=I.createFramebuffer(),oe=I.createFramebuffer(),se=I.createFramebuffer(),Le=new hs(I),R=new fl,ze=new Nl(I,Fe,L,R,Ie,it,Le),Be=new ds(N),Ve=new Lo(I),at=new Wo(I,Ve),He=new ps(I,Ve,Le,at),Ue=new _s(I,He,Ve,at,Le),tt=new gs(I,Ie,ze),Xe=new qo(R),We=new dl(N,Be,Fe,Ie,at,Xe),Ke=new Vl(N,R),qe=new gl,Je=new Cl(Fe),$e=new Uo(N,Be,L,Ue,x,s),Qe=new jl(N,Ue,Ie),ot=new Hl(I,Le,Ie,L),nt=new Go(I,Fe,Le),rt=new ms(I,Fe,Le),Le.programs=We.programs,N.capabilities=Ie,N.extensions=Fe,N.properties=R,N.renderLists=qe,N.shadowMap=Qe,N.state=L,N.info=Le}S!==1009&&(M=new ys(S,t.width,t.height,o,r,i));let V=new Rl(N,I);this.xr=V,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){let e=Fe.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=Fe.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return ve},this.setPixelRatio=function(e){e!==void 0&&(ve=e,this.setSize(ge,_e,!1))},this.getSize=function(e){return e.set(ge,_e)},this.setSize=function(e,n,r=!0){V.isPresenting?z(`WebGLRenderer: Can't change size while VR device is presenting.`):(ge=e,_e=n,t.width=Math.floor(e*ve),t.height=Math.floor(n*ve),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),M!==null&&M.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(ge*ve,_e*ve).floor()},this.setDrawingBufferSize=function(e,n,r){ge=e,_e=n,ve=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(S===1009)B(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){z(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}M.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(de)},this.getViewport=function(e){return e.copy(xe)},this.setViewport=function(e,t,n,r){e.isVector4?xe.set(e.x,e.y,e.z,e.w):xe.set(e,t,n,r),L.viewport(de.copy(xe).multiplyScalar(Ne()).round())},this.getScissor=function(e){return e.copy(Se)},this.setScissor=function(e,t,n,r){e.isVector4?Se.set(e.x,e.y,e.z,e.w):Se.set(e,t,n,r),L.scissor(fe.copy(Se).multiplyScalar(Ne()).round())},this.getScissorTest=function(){return Ce},this.setScissorTest=function(e){L.setScissorTest(Ce=e)},this.setOpaqueSort=function(e){ye=e},this.setTransparentSort=function(e){be=e},this.getClearColor=function(e){return e.copy($e.getClearColor())},this.setClearColor=function(){$e.setClearColor(...arguments)},this.getClearAlpha=function(){return $e.getClearAlpha()},this.setClearAlpha=function(){$e.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(F!==null){let t=F.texture.format;e=C.has(t)}if(e){let e=F.texture.type,t=w.has(e),n=$e.getClearColor(),r=$e.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(T[0]=i,T[1]=a,T[2]=o,T[3]=r,I.clearBufferuiv(I.COLOR,0,T)):(E[0]=i,E[1]=a,E[2]=o,E[3]=r,I.clearBufferiv(I.COLOR,0,E))}else r|=I.COLOR_BUFFER_BIT}t&&(r|=I.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&I.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),ie=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,ct,!1),t.removeEventListener(`webglcontextrestored`,lt,!1),t.removeEventListener(`webglcontextcreationerror`,ut,!1),$e.dispose(),qe.dispose(),Je.dispose(),ze.dispose(),R.dispose(),Be.dispose(),Ue.dispose(),He.dispose(),at.dispose(),ot.dispose(),We.dispose(),V.dispose(),V.removeEventListener(`sessionstart`,_t),V.removeEventListener(`sessionend`,vt),yt.stop()};function ct(e){e.preventDefault(),Ze(`WebGLRenderer: Context Lost.`),re=!0}function lt(){Ze(`WebGLRenderer: Context Restored.`),re=!1;let e=Le.autoReset,t=Qe.enabled,n=Qe.autoUpdate,r=Qe.needsUpdate,i=Qe.type;st(),Le.autoReset=e,Qe.enabled=t,Qe.autoUpdate=n,Qe.needsUpdate=r,Qe.type=i}function ut(e){B(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function dt(e){let t=e.target;t.removeEventListener(`dispose`,dt),ft(t)}function ft(e){pt(e),R.remove(e)}function pt(e){let t=R.get(e).programs;t!==void 0&&(t.forEach(function(e){We.releaseProgram(e)}),e.isShaderMaterial&&We.releaseShaderCache(e))}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=je);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=H(e,t,n,r,i);L.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if(c=He.getWireframeAttribute(n),c===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;at.setup(i,r,s,n,c);let h,g=nt;if(c!==null&&(h=Ve.get(c),g=rt,g.setIndex(h)),i.isMesh)r.wireframe===!0?(L.setLineWidth(r.wireframeLinewidth*Ne()),g.setMode(I.LINES)):g.setMode(I.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),L.setLineWidth(e*Ne()),i.isLineSegments?g.setMode(I.LINES):i.isLineLoop?g.setMode(I.LINE_LOOP):g.setMode(I.LINE_STRIP)}else i.isPoints?g.setMode(I.POINTS):i.isSprite&&g.setMode(I.TRIANGLES);if(i.isBatchedMesh){if(Fe.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?Ve.get(c).bytesPerElement:1,o=R.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(I,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function mt(e,t,n,r){ie!==null&&e.isNodeMaterial&&ie.setObject(r,e),Ee===!0&&Xe.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,Et(e,t,r),e.side=0,e.needsUpdate=!0,Et(e,t,r),e.side=2):Et(e,t,r)}this.compile=function(e,t,n=null){n===null&&(n=e),ie!==null&&ie.renderStart(e,t,n),A=Je.get(n),A.init(t),j.push(A),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(A.pushLight(e),e.castShadow&&A.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(A.pushLight(e),e.castShadow&&A.pushShadow(e))}),A.setupLights(),ie!==null&&ie.updateLights(A.state.lightsArray),De=this.localClippingEnabled,Ee=Xe.init(this.clippingPlanes,De),Ee===!0&&Xe.setGlobalState(this.clippingPlanes,t),ie!==null&&Qe.render(A.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];mt(o,n,t,e),r.add(o)}else mt(i,n,t,e),r.add(i)}}),A=j.pop(),ie!==null&&ie.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=R.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}Fe.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let ht=null;function gt(e){ht&&ht(e)}function _t(){yt.stop()}function vt(){yt.start()}let yt=new Io;yt.setAnimationLoop(gt),typeof self<`u`&&yt.setContext(self),this.setAnimationLoop=function(e){ht=e,V.setAnimationLoop(e),e===null?yt.stop():yt.start()},V.addEventListener(`sessionstart`,_t),V.addEventListener(`sessionend`,vt),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){B(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(re===!0)return;ie!==null&&ie.renderStart(e,t);let n=V.enabled===!0&&V.isPresenting===!0,r=M!==null&&(F===null||n)&&M.begin(N,F);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),V.enabled===!0&&V.isPresenting===!0&&(M===null||M.isCompositing()===!1)&&(V.cameraAutoUpdate===!0&&V.updateCamera(t),t=V.getCamera()),e.isScene===!0&&e.onBeforeRender(N,e,t,F),A=Je.get(e,j.length),A.init(t),A.state.textureUnits=ze.getTextureUnits(),j.push(A),Oe.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?Te.setFromArrayCamera(t):we.setFromProjectionMatrix(Oe,Ge,t.reversedDepth),De=this.localClippingEnabled,Ee=Xe.init(this.clippingPlanes,De),O=qe.get(e,ne.length),O.init(),ne.push(O),this.info.render.frame++,V.enabled===!0&&V.isPresenting===!0){let e=N.xr.getDepthSensingMesh();e!==null&&bt(e,t,-1/0,N.sortObjects)}bt(e,t,0,N.sortObjects),O.finish(),ie!==null&&ie.updateLights(A.state.lightsArray),N.sortObjects===!0&&O.sort(ye,be),Me=V.enabled===!1||V.isPresenting===!1||V.hasDepthSensing()===!1,Me&&$e.addToRenderList(O,e),this.info.autoReset===!0&&this.info.reset(),Ee===!0&&Xe.beginShadows();let i=A.state.shadowsArray;if(Qe.render(i,e,t),Ee===!0&&Xe.endShadows(),(r&&M.hasRenderPass())===!1){let n=O.opaque,r=O.transmissive;if(A.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)St(n,r,e,i[t]);Me&&$e.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];xt(O,e,n,n.viewport)}}else r.length>0&&St(n,r,e,t),Me&&$e.render(e),xt(O,e,t)}F!==null&&P===0&&(ze.updateMultisampleRenderTarget(F),ze.updateRenderTargetMipmap(F)),r&&M.end(N),e.isScene===!0&&e.onAfterRender(N,e,t),at.resetDefaultState(),le=-1,ue=null,j.pop(),j.length>0?(A=j[j.length-1],ze.setTextureUnits(A.state.textureUnits),Ee===!0&&Xe.setGlobalState(N.clippingPlanes,A.state.camera)):A=null,ne.pop(),O=ne.length>0?ne[ne.length-1]:null,ie!==null&&ie.renderEnd()};function bt(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)A.pushLight(e),e.castShadow&&A.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?Te:we;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&Ae.setFromMatrixPosition(e.matrixWorld).applyMatrix4(Oe);let i=Ue.update(e),a=e.material;a.visible&&O.push(e,i,a,n,Ae.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?Te:we;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=Ue.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),Ae.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),Ae.copy(e.boundingSphere.center)),Ae.applyMatrix4(e.matrixWorld).applyMatrix4(Oe)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&O.push(e,i,c,n,Ae.z,s,t)}}else a.visible&&O.push(e,i,a,n,Ae.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)bt(i[e],t,n,r)}function xt(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;A.setupLightsView(n),Ee===!0&&Xe.setGlobalState(N.clippingPlanes,n),r&&L.viewport(de.copy(r)),i.length>0&&Ct(i,t,n),a.length>0&&Ct(a,t,n),o.length>0&&Ct(o,t,n),L.buffers.depth.setTest(!0),L.buffers.depth.setMask(!0),L.buffers.color.setMask(!0),L.setPolygonOffset(!1)}function St(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(A.state.transmissionRenderTarget[r.id]===void 0){let e=Fe.has(`EXT_color_buffer_half_float`)||Fe.has(`EXT_color_buffer_float`);A.state.transmissionRenderTarget[r.id]=new Xt(1,1,{generateMipmaps:!0,type:e?_:u,minFilter:l,samples:Math.max(4,Ie.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Lt.workingColorSpace})}let a=A.state.transmissionRenderTarget[r.id],o=r.viewport||de;a.setSize(o.z*N.transmissionResolutionScale,o.w*N.transmissionResolutionScale);let s=N.getRenderTarget(),c=N.getActiveCubeFace(),d=N.getActiveMipmapLevel();N.setRenderTarget(a),N.getClearColor(me),he=N.getClearAlpha(),he<1&&N.setClearColor(0xffffff,.5),N.clear(),Me&&$e.render(n);let f=N.toneMapping;N.toneMapping=0;let p=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),A.setupLightsView(r),Ee===!0&&Xe.setGlobalState(N.clippingPlanes,r),Ct(e,n,r),ze.updateMultisampleRenderTarget(a),ze.updateRenderTargetMipmap(a),Fe.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,wt(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(ze.updateMultisampleRenderTarget(a),ze.updateRenderTargetMipmap(a))}N.setRenderTarget(s,c,d),N.setClearColor(me,he),p!==void 0&&(r.viewport=p),N.toneMapping=f}function Ct(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&wt(o,t,n,s,l,c)}}function wt(e,t,n,r,i,a){ie!==null&&i.isNodeMaterial&&ie.setObject(e,i),e.onBeforeRender(N,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(N,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,N.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,N.renderBufferDirect(n,t,r,i,e,a),i.side=2):N.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(N,t,n,r,i,a)}function Tt(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function Et(e,t,n){t.isScene!==!0&&(t=je);let r=R.get(e),i=A.state.lights,a=A.state.shadowsArray,o=i.state.version,s=We.getParameters(e,i.state,a,t,n,A.state.lightProbeGridArray),c=We.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=Be.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,dt),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return kt(e,s),d}else s.uniforms=We.getUniforms(e),ie!==null&&e.isNodeMaterial&&ie.build(e,n,s),e.onBeforeCompile(s,N),d=We.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=Xe.uniform),kt(e,s),r.needsLights=jt(e),r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.lightProbe.value=i.state.probe,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=Tt(A.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function Dt(e,t,n,r,i){let a=R.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=Et(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}function Ot(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=Oc.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function kt(e,t){let n=R.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function H(e,t,n,r,i){t.isScene!==!0&&(t=je),ze.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=F===null?N.outputColorSpace:F.isXRRenderTarget===!0?F.texture.colorSpace:Lt.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=Be.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(F===null||F.isXRRenderTarget===!0)&&(h=N.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=R.get(r),y=A.state.lights;if(Ee===!0&&(De===!0||e!==ue)){let t=e===ue&&r.id===le;Xe.setState(r,e,t)}let b=!1,x=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==y.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?b=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==Xe.numPlanes||v.numIntersection!==Xe.numIntersection)?b=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===Tt(A.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(x=!0):b=!0:b=!0:(b=!0,v.__version=r.version);let S=v.currentProgram;(b===!0||x===!0)&&(S=x===!0?Dt(r,t,i,s,h):Et(r,t,i),ie&&r.isNodeMaterial&&ie.onUpdateProgram(r,S,v));let C=!1,w=!1,T=!1,E=S.getUniforms(),O=v.uniforms;if(L.useProgram(S.program)&&(C=!0,w=!0,T=!0),r.id!==le&&(le=r.id,w=!0),C||ue!==e){L.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),E.setValue(I,`projectionMatrix`,e.projectionMatrix),E.setValue(I,`viewMatrix`,e.matrixWorldInverse);let t=E.map.cameraPosition;t!==void 0&&t.setValue(I,ke.setFromMatrixPosition(e.matrixWorld)),Ie.logarithmicDepthBuffer&&E.setValue(I,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&E.setValue(I,`isOrthographic`,e.isOrthographicCamera===!0),ue!==e&&(ue=e,w=!0,T=!0)}if(v.needsLights&&(y.state.sunShadowMap.length>0&&E.setValue(I,`sunShadowMap`,y.state.sunShadowMap,ze),y.state.directionalShadowMap.length>0&&E.setValue(I,`directionalShadowMap`,y.state.directionalShadowMap,ze),y.state.spotShadowMap.length>0&&E.setValue(I,`spotShadowMap`,y.state.spotShadowMap,ze),y.state.pointShadowMap.length>0&&E.setValue(I,`pointShadowMap`,y.state.pointShadowMap,ze)),i.isSkinnedMesh){E.setOptional(I,i,`bindMatrix`),E.setOptional(I,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),E.setValue(I,`boneTexture`,e.boneTexture,ze))}i.isBatchedMesh&&(E.setOptional(I,i,`batchingTexture`),E.setValue(I,`batchingTexture`,i._matricesTexture,ze),E.setOptional(I,i,`batchingIdTexture`),E.setValue(I,`batchingIdTexture`,i._indirectTexture,ze),E.setOptional(I,i,`batchingColorTexture`),i._colorsTexture!==null&&E.setValue(I,`batchingColorTexture`,i._colorsTexture,ze));let k=n.morphAttributes;if((k.position!==void 0||k.normal!==void 0||k.color!==void 0)&&tt.update(i,n,S),(w||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,E.setValue(I,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(O.envMapIntensity.value=t.environmentIntensity),O.dfgLUT!==void 0&&(O.dfgLUT.value=Gl()),w){if(E.setValue(I,`toneMappingExposure`,N.toneMappingExposure),v.needsLights&&At(O,T),a&&r.fog===!0&&Ke.refreshFogUniforms(O,a),Ke.refreshMaterialUniforms(O,r,ve,_e,A.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=D,t=0;for(let n of A.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,t++);for(let n in e)e[n].length=t;O.probesSH.value=e.textures,O.probesMin.value=e.min,O.probesMax.value=e.max,O.probesResolution.value=e.resolution}Oc.upload(I,Ot(v),O,ze)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(Oc.upload(I,Ot(v),O,ze),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&E.setValue(I,`center`,i.center),E.setValue(I,`modelViewMatrix`,i.modelViewMatrix),E.setValue(I,`normalMatrix`,i.normalMatrix),E.setValue(I,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];ot.update(n,S),ot.bind(n,S)}}return S}function At(e,t){e.ambientLightColor.needsUpdate=t,e.lightProbe.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}function jt(e){return e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0}this.getActiveCubeFace=function(){return ce},this.getActiveMipmapLevel=function(){return P},this.getRenderTarget=function(){return F},this.setRenderTargetTextures=function(e,t,n){let r=R.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),R.get(e.texture).__webglTexture=t,R.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=R.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){F=e,ce=t,P=n;let r=null,i=!1,a=!1;if(e){let o=R.get(e);if(o.__useDefaultFramebuffer!==void 0){L.bindFramebuffer(I.FRAMEBUFFER,o.__webglFramebuffer),de.copy(e.viewport),fe.copy(e.scissor),pe=e.scissorTest,L.viewport(de),L.scissor(fe),L.setScissorTest(pe),le=-1;return}if(o.__webglFramebuffer===void 0)ze.setupRenderTarget(e);else if(o.__hasExternalTextures)ze.rebindTextures(e,R.get(e.texture).__webglTexture,R.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&R.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);ze.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=R.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&ze.useMultisampledRTT(e)===!1?R.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,de.copy(e.viewport),fe.copy(e.scissor),pe=e.scissorTest}else de.copy(xe).multiplyScalar(ve).floor(),fe.copy(Se).multiplyScalar(ve).floor(),pe=Ce;if(n!==0&&(r=ae),L.bindFramebuffer(I.FRAMEBUFFER,r)&&L.drawBuffers(e,r),L.viewport(de),L.scissor(fe),L.setScissorTest(pe),i){let r=R.get(e.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a){let r=t;for(let t=0;t<e.textures.length;t++){let i=R.get(e.textures[t]);I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=R.get(e.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,t.__webglTexture,n)}le=-1};function Mt(e){let t=R.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=Ie.textureFormatReadable(e.format),t.__typeReadable=Ie.textureTypeReadable(e.type)),t}this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){B(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=R.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){L.bindFramebuffer(I.FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+s);let u=Mt(o);if(u.__formatReadable===!1){B(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){B(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&I.readPixels(t,n,r,i,it.convert(c),it.convert(l),a)}finally{let e=F===null?null:R.get(F).__webglFramebuffer;L.bindFramebuffer(I.FRAMEBUFFER,e)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=R.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){L.bindFramebuffer(I.FRAMEBUFFER,c);let o=e.textures[s],l=o.format,u=o.type;e.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+s);let d=Mt(o);if(d.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(d.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let f=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,f),I.bufferData(I.PIXEL_PACK_BUFFER,a.byteLength,I.STREAM_READ),I.readPixels(t,n,r,i,it.convert(l),it.convert(u),0),I.bindBuffer(I.PIXEL_PACK_BUFFER,null);let p=F===null?null:R.get(F).__webglFramebuffer;L.bindFramebuffer(I.FRAMEBUFFER,p);let m=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await et(I,m,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,f),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,a),I.bindBuffer(I.PIXEL_PACK_BUFFER,null),I.deleteBuffer(f),I.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;ze.setTexture2D(e,0),I.copyTexSubImage2D(I.TEXTURE_2D,n,0,0,o,s,i,a),L.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(h.width*t),s=Math.floor(h.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,l=0,u=0,d=0}r===null?(f=0,p=0,m=0):(f=r.x,p=r.y,m=r.z);let g=it.convert(t.format),_=it.convert(t.type),v;t.isData3DTexture?(ze.setTexture3D(t,0),v=I.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(ze.setTexture2DArray(t,0),v=I.TEXTURE_2D_ARRAY):(ze.setTexture2D(t,0),v=I.TEXTURE_2D),L.activeTexture(I.TEXTURE0),L.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,t.flipY),L.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),L.pixelStorei(I.UNPACK_ALIGNMENT,t.unpackAlignment);let y=L.getParameter(I.UNPACK_ROW_LENGTH),b=L.getParameter(I.UNPACK_IMAGE_HEIGHT),x=L.getParameter(I.UNPACK_SKIP_PIXELS),S=L.getParameter(I.UNPACK_SKIP_ROWS),C=L.getParameter(I.UNPACK_SKIP_IMAGES);L.pixelStorei(I.UNPACK_ROW_LENGTH,h.width),L.pixelStorei(I.UNPACK_IMAGE_HEIGHT,h.height),L.pixelStorei(I.UNPACK_SKIP_PIXELS,l),L.pixelStorei(I.UNPACK_SKIP_ROWS,u),L.pixelStorei(I.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=R.get(e),r=R.get(t),h=R.get(n.__renderTarget),g=R.get(r.__renderTarget);L.bindFramebuffer(I.READ_FRAMEBUFFER,h.__webglFramebuffer),L.bindFramebuffer(I.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,R.get(e).__webglTexture,i,d+n),I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,R.get(t).__webglTexture,a,m+n)),I.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,I.DEPTH_BUFFER_BIT,I.NEAREST);L.bindFramebuffer(I.READ_FRAMEBUFFER,null),L.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||R.has(e)){let n=R.get(e),r=R.get(t);L.bindFramebuffer(I.READ_FRAMEBUFFER,oe),L.bindFramebuffer(I.DRAW_FRAMEBUFFER,se);for(let e=0;e<c;e++)w?I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):I.framebufferTexture2D(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,n.__webglTexture,i),T?I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):I.framebufferTexture2D(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,r.__webglTexture,a),i===0?T?I.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):I.copyTexSubImage2D(v,a,f,p,l,u,o,s):I.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,I.COLOR_BUFFER_BIT,I.NEAREST);L.bindFramebuffer(I.READ_FRAMEBUFFER,null),L.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?I.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?I.compressedTexSubImage3D(v,a,f,p,m,o,s,c,g,h.data):I.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):I.texSubImage2D(I.TEXTURE_2D,a,f,p,o,s,g,_,h);L.pixelStorei(I.UNPACK_ROW_LENGTH,y),L.pixelStorei(I.UNPACK_IMAGE_HEIGHT,b),L.pixelStorei(I.UNPACK_SKIP_PIXELS,x),L.pixelStorei(I.UNPACK_SKIP_ROWS,S),L.pixelStorei(I.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&I.generateMipmap(v),L.unbindTexture()},this.initRenderTarget=function(e){R.get(e).__webglFramebuffer===void 0&&ze.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?ze.setTextureCube(e,0):e.isData3DTexture?ze.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?ze.setTexture2DArray(e,0):ze.setTexture2D(e,0),L.unbindTexture()},this.resetState=function(){ce=0,P=0,F=null,L.reset(),at.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return Ge}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Lt._getDrawingBufferColorSpace(e),t.unpackColorSpace=Lt._getUnpackColorSpace()}};function ql(e){let t=0x811c9dc5;for(let n=0;n<e.length;n++)t^=e.charCodeAt(n),t=Math.imul(t,16777619);return t^=t>>>16,t=Math.imul(t,0x7feb352d),t^=t>>>15,t=Math.imul(t,0x846ca68b),t^=t>>>16,t>>>0}function Jl(e){let t=e>>>0;return()=>{t=t+0x6d2b79f5>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}function Yl(e,t,n){return t+e()*(n-t)}function Xl(e,t,n){return Math.floor(e()*(n-t+1))+t}function Zl(e,t){return t[Math.floor(e()*t.length)%t.length]}function Ql(e,t){let n=t.slice();for(let t=n.length-1;t>0;t--){let r=Math.floor(e()*(t+1));[n[t],n[r]]=[n[r],n[t]]}return n}function $l(e,t){return e()<t}function q(e,t,n){return Math.max(t,Math.min(n,e))}function eu(e,t,n){let r=q((n-e)/(t-e),0,1);return r*r*(3-2*r)}var tu=`ABCDEFGHJKLMNPQRSTUVWXYZ23456789`;function nu(e){let t=``;for(let n=0;n<6;n++)t+=tu[Xl(e,0,31)];return t}function ru(e){return e.trim().toUpperCase().replace(/[^A-Z0-9_-]+/g,`-`).replace(/-+/g,`-`).replace(/^-|-$/g,``).slice(0,24)||`BLACKWATER`}function iu(e=new Date){return`DAILY-${e.getFullYear()}-${String(e.getMonth()+1).padStart(2,`0`)}-${String(e.getDate()).padStart(2,`0`)}`}var au=[`intake`,`lab`,`hydro`,`dorm`,`chapel`,`utility`],ou={pillars:`PILLAR HALL`,suspended:`DROPPED CEILING`,flooded:`FLOODED FLOOR`,catwalk:`CATWALK`,stairwell:`STAIRWELL`,collapsed:`COLLAPSED WALL`,deadend:`SEALED DOOR`},su={intake:`INTAKE`,lab:`CONTAINMENT LAB`,hydro:`HYDROPONICS`,dorm:`DORMITORIES`,chapel:`CHAPEL`,utility:`UTILITY`},cu={intake:[`Reception`,`Triage`,`Waiting Hall`,`Decon Lobby`,`Records Desk`,`Staff Entrance`],lab:[`Containment Lab`,`Cold Room`,`Sample Prep`,`Observation`,`Ward C`,`Imaging`],hydro:[`Hydroponics`,`Grow Bay`,`Mist House`,`Cistern`,`Seed Vault`,`North Bed`],dorm:[`Dormitory`,`Bunk Room`,`Quiet Room`,`Staff Quarters`,`Night Room`,`Bunk Four`],chapel:[`Chapel`,`Vigil Room`,`Reading Room`,`Side Chapel`,`Reliquary`,`Still Room`],utility:[`Pump Room`,`Power Room`,`Bus Room`,`Plant`,`Boiler`,`Substation`]},lu=[`Blackwater`,`Hollis`,`Marrow`,`Quiet Lake`,`Cinder`,`Ashby`,`Cold Harbor`,`Mercer`,`Ostend`,`Vale`],uu=[`Annex`,`Relay Station`,`Research Annex`,`Deep Station`,`Field Station`,`Listening Post`],du=[`BW`,`HL`,`MR`,`QL`,`CR`,`AB`,`CH`,`MC`,`OS`,`VL`];function fu(e){let t=Math.floor(e()*lu.length)%lu.length,n=Zl(e,uu),r=2+Math.floor(e()*7);return{siteName:`${lu[t]} ${n}`,siteCode:`${du[t]}-${String(r).padStart(2,`0`)}`,closedYear:1993+Math.floor(e()*6),caseNumber:4+Math.floor(e()*5)}}function pu(e,t){switch(e){case`protocol`:return{kicker:`MERIDIAN SURVEY · PROTOCOL 7C`,title:`Survey protocol`,body:`Three beacons. One pulse at a time. Your LiDAR does not decorate the dark; it measures it. Whatever the return shows is there. Whatever it does not show is only late.

Keep the scanner charged. Press Q or right mouse to fire a pulse. It costs 8% charge.`};case`history`:return{kicker:`REGIONAL ARCHIVE · SEALED FILE`,title:`The deep return`,body:`The annex was closed after the 1994 deep return. The official report says structural collapse. The attachment is a floor plan with one room more than the builders drew.

Nobody has surveyed the site since. The lights are still on in some rooms.`};case`incident`:return{kicker:`PERSONNEL LOG · FINAL ENTRY`,title:`Forty-one returns`,body:`We scanned Ward C after evacuation. Forty-one returns. We evacuated thirty-nine people.

I am not writing this down to frighten anyone. I am writing it because the count is the only part that makes sense.`};case`still`:return{kicker:`FIELD NOTE · UNSIGNED`,title:`It moves when unmeasured`,body:`It does not blink and it does not breathe. It moves only while it is outside the return.

Keep it measured. Keep the beam on it. If you look away, it closes the gap.`};case`survive`:return{kicker:`SAFETY CARD · TORN CORNER`,title:`If it gets close`,body:`If the pulse finds it, the pulse throws it back. A stare holds it, but only at distance. If it is already close, do not stare. Run, hide, pulse again.

The lockers are louder than they look. So are you.`};case`archive_code`:return{kicker:`ARCHIVIST SLIP · TAPED INSIDE`,title:`Sealed archive code`,body:`The sealed room is on the keypad by the east-side corridors. Code ${t}.

There is an anomaly core inside. Do not let the Still stand between you and the lift once the third beacon wakes.`};case`handwritten`:return{kicker:`BACK OF SUPPLY MANIFEST`,title:`Scrawled warning`,body:`It cannot close a gap you keep measured. It learns your footsteps. Walk softly. Hide in the lockers. Leave the lights off if you want to hear it first.

When the lamps turn red, it has stopped pretending.`};case`archive_core`:return{kicker:`ANOMALY CORE · INTAKE`,title:`What the core remembers`,body:`The core is the part of the site that remembers being surveyed. It is not a ghost. It is the measurement left over after the thing measured is gone.

Take it, and the next survey will look back.`}}}var mu={intake:{title:`Forty-One Seconds`,prompt:`Answer the intercom`,log:`The intercom clicks on. A voice reads forty-one names. You count the desks: forty. The last name is yours, pronounced in a tense you have not heard before.`},lab:{title:`Subject Nine`,prompt:`Touch the specimen log`,log:`The tank is dry. The scanner says something inside is breathing. Three slow returns. Then one that is too tall.`},hydro:{title:`Root Memory`,prompt:`Listen at the planter`,log:`Every vine in the bed bends toward your scanner. When the pulse dies, they stay bent toward you.`},dorm:{title:`Lullaby`,prompt:`Lift the music box`,log:`A music box plays three notes. The mattress dips in the shape of a child. It asks you to turn the light off.`},chapel:{title:`Vigil`,prompt:`Stand at the altar`,log:`The candles are cold. A congregation of shadows kneels in the return. One by one, they turn their heads toward the door.`},utility:{title:`Last Broadcast`,prompt:`Tune the dead radio`,log:`The radio finds a frequency. It is your own breathing, one second early.`}},hu={intro:[`MARA · CONTROL // Feed is live. Find the distribution board. Reset it.`,`MARA · CONTROL // Then align three survey beacons. Your pulse measures what the dark keeps.`,`MARA · CONTROL // One thing. If you see a return that does not match a wall, do not walk toward it.`],breaker:[`MARA · CONTROL // Bus is live. Beacons will take a charge now.`,`MARA · CONTROL // ...Did something move on your feed just then?`],beacon:[[`MARA · CONTROL // Beacon one aligned. Keep it measured.`,`MARA · CONTROL // It has noticed you. Charge is restored to your scanner.`],[`MARA · CONTROL // Beacon two aligned. Your signal is doubling.`,`MARA · CONTROL // Surveyor. Who is standing behind you?`],[`MARA · CONTROL // All three aligned. Lockdown is automatic.`,`MARA · CONTROL // Get to the entry lift. Do not stop for anything.`]],noPower:[`SCANNER // Beacon has no bus power. Find the distribution board.`],lowBattery:[`SCANNER // Charge critical. Turn off the torch. Let the cell recover.`],lowComposure:[`SCANNER // Pulse irregular. Get distance. Breathe.`],hidden:[`SCANNER // Locker sealed. Stay quiet.`],archiveOpen:[`SCANNER // Archive pressure released. Core returned on your next scan.`],noCode:[`SCANNER // Keypad locked. The four-digit code is written on a field note.`],wrongCode:[`SCANNER // Code refused. The keypad chirp carried.`],seeStill:[`SCANNER // Unmatched return. Shape: humanoid. Subject is observed.`],pulseStun:[`SCANNER // Return disrupted. Subject displaced.`],liftLocked:[`SCANNER // Extraction lift interlocked until three beacons are aligned.`],extraction:[`MARA · CONTROL // Lift rising. Do not look back through the glass.`]},gu=[`...still here...`,`...turn it off...`,`...you measured me...`,`...forty-one...`,`...behind the wall...`,`...don’t blink...`,`...one of us is late...`,`...put the light down...`,`...you missed a room...`,`...count the returns...`,`...it is already inside...`,`...do not map me...`],_u=[`[RETURN 041] NOT IN MANIFEST`,`COUNT AGAIN`,`STOP SCANNING THE WALLS`,`YOU ARE NOT THE FIRST SURVEYOR`,`IT IS IN THE ROOM YOU JUST LEFT`,`THE LIFT REMEMBERS YOU`,`ROOM 0 DOES NOT EXIST`,`THE SCANNER IS COUNTING YOU`],vu={unaccounted:{code:`ENDING 01 / 03`,title:`Unaccounted`,tag:`You left with a floor plan and nothing that could prove you were inside it.`,note:`The lift doors close. In the return behind you, one more silhouette stands where you were.`},witnessed:{code:`ENDING 02 / 03`,title:`Witnessed`,tag:`You brought back voices the archive cannot explain.`,note:`Control plays the echoes twice. On the second pass, one of them says your name.`},lastReturn:{code:`ENDING 03 / 03`,title:`Last Return`,tag:`You carried the core out. The next survey will look back.`,note:`The lift reaches the surface. Your scanner wakes on its own and measures the room behind you. It reads you twice.`}},yu=[`Gaze freezes it. A pulse throws it back. Use the lockers.`,`Charge recovers while your torch is off.`,`Red lamps mean lockdown. The Still is faster now.`,`A pulse pings every beacon and echo through the walls.`],bu=[`Something moved in the room you just left.`,`The radio finds a channel between stations.`,`A locker closes. You did not touch it.`,`For one frame, the corridor has one more shadow.`,`Footsteps. Not yours.`,`The lamp forgets how to stay on.`,`A door you closed is open again.`,`The air pressure drops. Something entered the passage.`],xu={intake:[`INTERCOM // ...survey team, report to intake. Survey team, report.`,`INTERCOM // This is a recording. Please do not respond.`,`INTERCOM // Intake desk, line two. Intake desk, line two.`,`INTERCOM // We counted nine rooms. The plan shows eight.`],lab:[`SCANNER // Three impacts. Glass, or bone. Not yours.`,`SCANNER // The specimen log has a new entry in your handwriting.`,`SCANNER // Cold room pressure rising. The door is already open.`,`SCANNER // Sample nine is breathing in time with you.`],hydro:[`SCANNER // The growth moved against the fan. There is no wind.`,`SCANNER // Nutrient pump running dry. Something is drinking.`,`SCANNER // Every vine has turned toward your scanner.`,`SCANNER // Roots found a pipe that is not on the plan.`],dorm:[`SCANNER // A music box, winding down. The bunks are empty.`,`SCANNER // Nine beds made. One is still warm.`,`SCANNER // The quiet-hours bell rings from inside the wall.`,`SCANNER // Someone hums three notes, then stops.`],chapel:[`SCANNER // Four returns in the pews. You are alone.`,`SCANNER // The candles are cold. The wax is fresh.`,`SCANNER // A page turns in the register. No hand on it.`,`SCANNER // The vigil has not ended. The chairs are still kneeling.`],utility:[`SCANNER // Pressure spike. Something walked through the steam.`,`SCANNER // Bus voltage is dropping in time with footsteps.`,`SCANNER // A valve closes three rooms away.`,`SCANNER // The generator is running. The fuel line is cut.`]},Su={pillars:[`SOMETHING STEPS BETWEEN THE COLUMNS`,`A SHADOW HOLDS BEHIND THE PILLARS`],suspended:[`THE CEILING PANELS SETTLE ABOVE YOU`,`A CEILING TILE LIFTS, THEN DROPS BACK`],flooded:[`THE WATER MOVES AGAINST THE DRAIN`,`FOOTSTEPS CROSS THE FLOOD`],catwalk:[`SOMETHING CROSSES THE CATWALK`,`THE CATWALK RAILING RINGS ONCE`],stairwell:[`THREE KNOCKS FROM BELOW THE STAIRS`,`SOMETHING CLIMBS THE STAIRWELL`],collapsed:[`DUST FALLS FROM THE BROKEN WALL`,`THE RUBBLE SHIFTS ON ITS OWN`],deadend:[`THE SEALED DOOR BULGES, THEN STILLS`,`SOMETHING TRIES THE HANDLE`]};function Cu(e,t,n){let r=xu[e],i=Su[t],a=Math.max(1,n);return{line:r[n%r.length],caption:i[Math.floor(a/r.length)%i.length]}}var wu=[`hall`,`alcove`,`l-wing`,`clipped`,`waist`],Tu=[`pillars`,`suspended`,`flooded`,`catwalk`,`stairwell`,`collapsed`,`deadend`],Eu={intake:6,lab:5,hydro:4,dorm:4,chapel:4,utility:5},J=3.2,Du=3.45,Ou=3.05,ku=.24,Au=function(e){return e[e.Void=0]=`Void`,e[e.Room=1]=`Room`,e[e.Corridor=2]=`Corridor`,e[e.ArchiveDoor=3]=`ArchiveDoor`,e}({});function ju(e,t){return t*25+e}function Mu(e){let t=new Set;for(let n of e)for(let e of n.doors)t.add(`${e.x},${e.z}`),e.x===e.nx?(t.add(`${e.x-1},${e.z}`),t.add(`${e.x+1},${e.z}`)):(t.add(`${e.x},${e.z-1}`),t.add(`${e.x},${e.z+1}`));return t}function Nu(e,t){return e>=0&&t>=0&&e<25&&t<25}function Y(e,t,n){return Nu(t,n)?e[ju(t,n)]:0}function Pu(e){return e===1||e===2}function Fu(e){return e===1||e===2||e===3}function Iu(e,t){return{x:(e+.5)*J,z:(t+.5)*J}}function Lu(e){let t=[];for(let n=e.z;n<e.z+e.h;n++)for(let r=e.x;r<e.x+e.w;r++)t.push({x:r,z:n});return t}var Ru=65535;function zu(e,t,n,r=!1){let i=new Uint16Array(625);if(i.fill(Ru),!Nu(t,n))return i;let a=Y(e,t,n),o=e=>r?Fu(e):Pu(e);if(!o(a))return i;let s=new Int16Array(625),c=0,l=0,u=ju(t,n);i[u]=0,s[l++]=u;let d=[1,0,-1,0,0,1,0,-1];for(;c<l;){let t=s[c++],n=t%25,r=(t-n)/25;for(let a=0;a<4;a++){let c=n+d[a*2],u=r+d[a*2+1];if(!Nu(c,u))continue;let f=ju(c,u);i[f]===Ru&&o(Y(e,c,u))&&(i[f]=i[t]+1,s[l++]=f)}}return i}function Bu(e,t,n,r,i,a=!1){let o=r-t,s=i-n,c=Math.hypot(o,s);if(c<.001)return!0;let l=Math.ceil(c/.16);for(let c=1;c<l;c++){let u=c/l,d=Math.floor(t+o*u),f=Math.floor(n+s*u),p=Y(e,d,f);if(!(a?Fu(p):Pu(p))&&(d!==Math.floor(t)||f!==Math.floor(n))&&(d!==Math.floor(r)||f!==Math.floor(i)))return!1}return!0}var Vu=class extends Error{};function Hu(e){let t=[{x:1,z:1,w:23,h:23}],n=Xl(e,9,11),r=0;for(;t.length<n&&r++<80;){let n=[];for(let e=0;e<t.length;e++)(t[e].w>=12||t[e].h>=12)&&n.push(e);if(n.length===0)break;let r=Zl(e,n),i=t[r],a=i.w>=12,o=i.h>=12;if(a&&o?i.w>i.h+2||!(i.h>i.w+2)&&e()<.5:a){let n=Xl(e,6,i.w-6);t.splice(r,1,{x:i.x,z:i.z,w:n,h:i.h},{x:i.x+n,z:i.z,w:i.w-n,h:i.h})}else{let n=Xl(e,6,i.h-6);t.splice(r,1,{x:i.x,z:i.z,w:i.w,h:n},{x:i.x,z:i.z+n,w:i.w,h:i.h-n})}}return t}function Uu(e,t,n){let r=t.w-2,i=t.h-2,a=r>=8?Xl(n,6,8):r,o=i>=8?Xl(n,6,8):i;a>=7&&$l(n,.3)&&--a,o>=7&&$l(n,.3)&&--o,a=Math.max(4,Math.min(8,a)),o=Math.max(4,Math.min(8,o));let s=t.x+1+Xl(n,0,t.w-2-a),c=t.z+1+Xl(n,0,t.h-2-o),l=s+Math.floor(a/2),u=c+Math.floor(o/2);return{id:e,x:s,z:c,w:a,h:o,cx:l,cz:u,wx:(s+a/2)*J,wz:(c+o/2)*J,minX:s*J,maxX:(s+a)*J,minZ:c*J,maxZ:(c+o)*J,theme:`intake`,name:``,doors:[],layoutSeed:0,shape:`hall`,feature:`pillars`,ceiling:Du,carved:[],fogDensity:.032,fogColor:264203,grade:[1,1,1],lampScale:1,eventLine:``,eventCaption:``,signature:``,builtFeature:null,featureFallbackFrom:null,placedKits:null,builtSignature:null}}function Wu(e){let t=Eu[e.theme],n=Jl((e.layoutSeed^0x51a7c0de)>>>0),r=Array.from({length:t},(e,t)=>t);for(let e=t-1;e>0;e--){let t=Math.floor(n()*(e+1)),i=r[e];r[e]=r[t],r[t]=i}return{kitIndices:r,count:Math.max(2,Math.min(t,2+Math.floor(n()*(t-1))))}}function Gu(e,t){let n=t.kitIndices.slice(0,t.count).slice().sort((e,t)=>e-t);return`${e}:${t.count}:${n.join(`,`)}`}function Ku(e){return Math.round(e*1e3)/1e3}function qu(e){return Math.round(e*100)/100}function Ju(e,t,n){return Math.max(t,Math.min(n,e))}var Yu=[[1,0],[-1,0],[0,1],[0,-1]];function Xu(e,t,n,r){let i=new Set,a=[];for(Y(e,n,r)===1&&(i.add(`${n},${r}`),a.push({x:n,z:r}));a.length>0;){let n=a.pop();for(let[r,o]of Yu){let s=n.x+r,c=n.z+o;if(s<t.x||s>=t.x+t.w||c<t.z||c>=t.z+t.h)continue;let l=`${s},${c}`;i.has(l)||Y(e,s,c)===1&&(i.add(l),a.push({x:s,z:c}))}}let o=0;for(let n=t.z;n<t.z+t.h;n++)for(let r=t.x;r<t.x+t.w;r++)Y(e,r,n)===1&&o++;return{ok:i.size===o,count:o}}function Zu(e,t,n){if(n===`hall`)return!0;let r=t.w,i=t.h,a=(e,n)=>({x:t.x+e,z:t.z+n}),o=n=>{if(n.x===t.cx&&n.z===t.cz||Y(e,n.x,n.z)!==1)return!1;for(let[t,r]of Yu){let i=Y(e,n.x+t,n.z+r);if(i===2||i===3)return!1}return!0},s=n=>{let a=[],s=new Set;for(let e of n){let t=`${e.x},${e.z}`;!s.has(t)&&o(e)&&(s.add(t),a.push(e))}if(a.length===0)return!1;for(let t of a)e[ju(t.x,t.z)]=0;let c=Xu(e,t,t.cx,t.cz);if(!c.ok||c.count<10||c.count<r*i*.55){for(let t of a)e[ju(t.x,t.z)]=1;return!1}for(let e of a)t.carved.push(`${e.x-t.x},${e.z-t.z}`);return!0},c=[];if(n===`clipped`)c.push([a(0,0),a(r-1,i-1)]),c.push([a(r-1,0),a(0,i-1)]);else if(n===`l-wing`)r>=4&&i>=4&&(c.push([a(0,0),a(1,0),a(0,1),a(1,1)]),c.push([a(r-1,0),a(r-2,0),a(r-1,1),a(r-2,1)]),c.push([a(0,i-1),a(1,i-1),a(0,i-2),a(1,i-2)]),c.push([a(r-1,i-1),a(r-2,i-1),a(r-1,i-2),a(r-2,i-2)]));else if(n===`alcove`){if(r>=4){let e=Math.floor((r-2)/2);c.push([a(e,0),a(e+1,0),a(e,1),a(e+1,1)]),c.push([a(e,i-1),a(e+1,i-1),a(e,i-2),a(e+1,i-2)])}if(i>=4){let e=Math.floor((i-2)/2);c.push([a(0,e),a(0,e+1),a(1,e),a(1,e+1)]),c.push([a(r-1,e),a(r-1,e+1),a(r-2,e),a(r-2,e+1)])}}else if(n===`waist`){if(r>=6&&i>=4){let e=Math.floor(r/2)-1;c.push([a(e,0),a(e+1,0),a(e,i-1),a(e+1,i-1)])}if(i>=6&&r>=4){let e=Math.floor(i/2)-1;c.push([a(0,e),a(0,e+1),a(r-1,e),a(r-1,e+1)])}}for(let e of c)if(s(e))return!0;return!1}function Qu(e,t,n){let r=Ql(n,wu),i=Ql(n,t.map(e=>e.id)),a=new Set;for(let o=0;o<i.length;o++){let s=t[i[o]],c=r[o%r.length],l=`hall`;if(Zu(e,s,c))l=c;else for(let t of Ql(n,wu))if(t!==`hall`&&Zu(e,s,t)){l=t;break}s.shape=l,a.add(l)}for(let r of Ql(n,wu)){if(a.size>=4)break;if(!(r===`hall`||a.has(r))){for(let i of Ql(n,t.slice()))if(i.shape===`hall`&&Zu(e,i,r)){i.shape=r,a.add(r);break}}}pd(e,t)}var $u={hydro:[`flooded`,`suspended`,`pillars`,`stairwell`,`collapsed`,`catwalk`,`deadend`],utility:[`catwalk`,`pillars`,`stairwell`,`collapsed`,`suspended`,`flooded`,`deadend`],lab:[`suspended`,`pillars`,`deadend`,`flooded`,`collapsed`,`catwalk`,`stairwell`],dorm:[`deadend`,`suspended`,`flooded`,`pillars`,`collapsed`,`catwalk`,`stairwell`],chapel:[`stairwell`,`collapsed`,`pillars`,`catwalk`,`suspended`,`deadend`,`flooded`],intake:[`pillars`,`catwalk`,`suspended`,`deadend`,`flooded`,`collapsed`,`stairwell`]},ed={pillars:[4.15,4.75],suspended:[3.25,3.65],flooded:[3.05,3.4],catwalk:[4.4,4.9],stairwell:[4.2,4.8],collapsed:[3.45,4.05],deadend:[3.05,3.5]},td={intake:395788,lab:330513,hydro:266509,dorm:788486,chapel:919301,utility:723206},nd={pillars:.03,suspended:.036,flooded:.048,catwalk:.034,stairwell:.055,collapsed:.044,deadend:.027},rd={intake:0,lab:-.004,hydro:.006,dorm:.002,chapel:.008,utility:.004},id={pillars:[1,1,1],suspended:[.88,.96,1.08],flooded:[.78,1.06,1],catwalk:[.9,1,1.08],stairwell:[.8,.88,1.12],collapsed:[1.16,.96,.84],deadend:[1.04,.94,.9]},ad={intake:[1,1,1.03],lab:[.9,.99,1.09],hydro:[.9,1.06,.98],dorm:[1.08,1,.9],chapel:[1.1,.98,.88],utility:[1.03,1,.92]},od={pillars:[1,1,1],suspended:[.96,.99,1.04],flooded:[.88,1.02,1.07],catwalk:[.95,1,1.04],stairwell:[.88,.94,1.08],collapsed:[1.07,.97,.9],deadend:[1.03,.97,.94]};function sd(e,t){let n=Ju(Math.round((e>>16&255)*t[0]),0,255),r=Ju(Math.round((e>>8&255)*t[1]),0,255),i=Ju(Math.round((e&255)*t[2]),0,255);return n<<16|r<<8|i}function cd(e,t,n,r){Qu(e,t,r);let i=new Map;for(let e of t){let t=$u[e.theme],n=Xl(r,0,t.length-1),a=null;for(let e of[!0,!1]){for(let r=0;r<t.length;r++){let o=t[(r+n)%t.length];if(!(e&&(i.get(o)??0)>0)){a=o;break}}if(a)break}e.feature=a??`deadend`,i.set(e.feature,(i.get(e.feature)??0)+1)}let a=new Set(t.map(e=>e.feature));for(let e of Tu){if(a.size>=6)break;if(a.has(e))continue;let n=t.filter(e=>(i.get(e.feature)??0)>1).sort((e,t)=>(i.get(t.feature)??0)-(i.get(e.feature)??0));if(n.length===0)break;let r=n[0];i.set(r.feature,(i.get(r.feature)??0)-1),r.feature=e,i.set(e,(i.get(e)??0)+1),a.add(e)}ld(t,n,r)}function ld(e,t,n){for(let t of e){let[e,r]=ed[t.feature];t.ceiling=qu(e+n()*(r-e)),t.fogColor=sd(td[t.theme],id[t.feature]),t.fogDensity=Ku(Ju(nd[t.feature]+rd[t.theme]+(n()-.5)*.005,.022,.066));let i=ad[t.theme],a=od[t.feature];t.grade=[qu(i[0]*a[0]+(n()-.5)*.04),qu(i[1]*a[1]+(n()-.5)*.04),qu(i[2]*a[2]+(n()-.5)*.04)],t.lampScale=qu(Ju(1.22-t.fogDensity*6+(n()-.5)*.08,.78,1.3))}let r=new Set,i=new Set,a=new Set,o=new Set,s=new Set;for(let c of e){let e=Cu(c.theme,c.feature,0);for(let t=0;t<24&&r.has(e.line);t++)e=Cu(c.theme,c.feature,t+1);r.has(e.line)&&(e={line:`${e.line} [${c.name.toUpperCase()}]`,caption:e.caption}),r.add(e.line),c.eventLine=e.line,c.eventCaption=e.caption;let l=!1;for(let e=0;e<96&&!l;e++){let r=c.carved.slice().sort().join(`;`),u=`${c.w}x${c.h}:${c.shape}:${c.ceiling.toFixed(2)}:${r}`,d=`${u}:${c.feature}`,f=(ql(`ROOM::${t}::${c.id}::${e}`)^Math.floor(n()*0xffffffff))>>>0;if(f===0&&(f=1),i.has(f))continue;if(a.has(d)||o.has(u)){c.ceiling=qu(Ju(c.ceiling+(e%2==0?.05:-.1),3,4.95));continue}let p=Wu({layoutSeed:f,theme:c.theme}),m=Gu(c.theme,p);s.has(m)||(c.layoutSeed=f,c.signature=d,i.add(f),a.add(d),o.add(u),s.add(m),l=!0)}if(!l)throw new Vu(`room identity collision in room ${c.id}`)}}function ud(e,t,n,r,i){let a=(n,a)=>{if(n<0||a<0||n>=25||a>=25||Y(e,n,a)!==1||n===t.cx&&a===t.cz)return!1;let o=`${n},${a}`;return!r.has(o)&&!i.has(o)},o=()=>{for(let n=t.z;n<t.z+t.h;n++)for(let r=t.x;r<t.x+t.w;r++)if(Y(e,r,n)===1)return!0;return!1},s=Math.floor(t.wx/J),c=Math.floor(t.wz/J);switch(n){case`pillars`:{let e=t.w>=7?2:1,n=t.h>=6?2:1,r=0;for(let t of[-e,e])for(let e of[-n,n])a(s+t,c+e)&&r++;if(r>=2)return r;let i=0;for(let e of[-1,1])for(let t of[-1,0,1])if(a(s+e,c+t)){i++;break}return i>0?i:null}case`suspended`:return o()?0:null;case`flooded`:if(!o())return null;for(let e of[1,-1,2,-2])for(let t of[1,-1,0,2,-2])if(a(s+e,c+t))return 1;return 0;case`catwalk`:return t.ceiling-1.42>=2.6?0:null;case`stairwell`:{let e=t.w>=t.h,n=(e?t.w:t.h)*J,r=(e?t.h:t.w)*J,i=Math.min(4.3,n-1.7);if(i<2.4)return null;let o=e?t.wx:t.wz,s=e?t.wz:t.wx,c=r>=3*3.2-.2?[-1.02,1.02]:[0,-.85,.85],l=Math.ceil((i+.4)/J)+1;for(let t of[1,-1])for(let r of c){let c=t>0?o-n/2+.4:o+n/2-.4,u=new Set,d=!0;for(let n=0;n<=l;n++){let o=c+t*Math.min(i,n*J+.4),l=e?o:s+r,f=e?s+r:o,p=Math.floor(l/J),m=Math.floor(f/J);if(!a(p,m)){d=!1;break}u.add(`${p},${m}`)}if(d)return u.size}return null}case`collapsed`:for(let e of[-1,1])for(let n of[-1,1])for(let r of[0,1])if(a(e<0?t.x+r:t.x+t.w-1-r,n<0?t.z+r:t.z+t.h-1-r))return 1;return null;case`deadend`:for(let n=t.z;n<t.z+t.h;n++)for(let r=t.x;r<t.x+t.w;r++)if(a(r,n)&&(Y(e,r+1,n)===0||Y(e,r-1,n)===0||Y(e,r,n+1)===0||Y(e,r,n-1)===0))return 1;return null}}function dd(e,t,n,r,i){let a=Mu(t),o=t=>{let r=0;for(let i=t.z;i<t.z+t.h;i++)for(let o=t.x;o<t.x+t.w;o++){if(Y(e,o,i)!==1||o===t.cx&&i===t.cz)continue;let s=`${o},${i}`;n.has(s)||a.has(s)||r++}return r},s=(t,r)=>{let i=ud(e,t,r,n,a);return i!==null&&o(t)-i>=1},c=new Map;for(let e of t)c.set(e.feature,(c.get(e.feature)??0)+1);let l=!1;for(let e of t){if(s(e,e.feature))continue;let t=$u[e.theme],n=[...t.filter(t=>t!==e.feature),...Tu.filter(n=>n!==e.feature&&!t.includes(n))],r=(c.get(e.feature)??0)<=1,i=null,a=-1/0;for(let o=0;o<n.length;o++){let l=n[o];if(!s(e,l))continue;let u=c.get(l)??0,d=-u*10+ +!!t.includes(l)-o*.01;r&&u>0&&(d-=100),d>a&&(a=d,i=l)}if(!i)throw new Vu(`room ${e.id} has no feasible feature`);c.set(e.feature,(c.get(e.feature)??1)-1),e.feature=i,c.set(i,(c.get(i)??0)+1),l=!0}let u=new Set(t.map(e=>e.feature));for(let e=0;e<Tu.length;e++){let e=!1;for(let n of Tu){if(u.has(n))continue;let r=t.filter(e=>(c.get(e.feature)??0)>1&&s(e,n)).sort((e,t)=>$u[e.theme].indexOf(n)-$u[t.theme].indexOf(n)||(c.get(t.feature)??0)-(c.get(e.feature)??0));if(r.length===0)continue;let i=r[0];c.set(i.feature,(c.get(i.feature)??1)-1),i.feature=n,c.set(n,(c.get(n)??0)+1),u.add(n),l=!0,e=!0}if(!e)break}if(u.size<6)throw new Vu(`fewer than six distinct room features`);l&&ld(t,r,i)}function fd(e,t,n,r,i,a=!1){let o=t[n],s=t[r],c=o.cx,l=o.cz,u=s.cx,d=s.cz,f=i()<.5,p=[],m=c,h=l,g=()=>p.push({x:m,z:h});if(f){for(;m!==u;)m+=Math.sign(u-m),g();for(;h!==d;)h+=Math.sign(d-h),g()}else{for(;h!==d;)h+=Math.sign(d-h),g();for(;m!==u;)m+=Math.sign(u-m),g()}if(a){for(let t of p)if(Y(e,t.x,t.z)===1&&!(t.x===c&&t.z===l||t.x===u&&t.z===d))return!1}for(let t of p){if(!Nu(t.x,t.z))return!1;Y(e,t.x,t.z)===0&&(e[ju(t.x,t.z)]=2)}return!0}function pd(e,t){for(let n of t){n.doors=[];for(let t=n.z;t<n.z+n.h;t++)for(let r=n.x;r<n.x+n.w;r++){let i=Y(e,r,t);if(i!==1&&i!==3)continue;let a=[{x:r+1,z:t},{x:r-1,z:t},{x:r,z:t+1},{x:r,z:t-1}];for(let i of a)Y(e,i.x,i.z)===2&&n.doors.push({x:r,z:t,nx:i.x,nz:i.z})}}}function md(e,t,n,r,i){let a=t[n],o=zu(e,a.cx,a.cz,i);for(let e of t)if(e.id!==r&&o[ju(e.cx,e.cz)]===Ru)return!1;return!0}function hd(e,t){let n=Hu(t);if(n.length<8)throw new Vu(`not enough leaves`);let r=n.map((e,n)=>Uu(n,e,t)),i=new Uint8Array(625);for(let e of r)for(let t=e.z;t<e.z+e.h;t++)for(let n=e.x;n<e.x+e.w;n++)i[ju(n,t)]=1;let a=e=>{if(e.length<=1)return;let n=Math.floor(e.length/2),o=e.slice(0,n),s=e.slice(n);a(o),a(s);let c=Zl(t,o),l=Zl(t,s);fd(i,r,c,l,t)};a(Ql(t,r.map(e=>e.id)));let o=0,s=Xl(t,2,3);for(let e=0;e<40&&o<s;e++){let e=Xl(t,0,r.length-1),n=Xl(t,0,r.length-1);if(e===n)continue;let a=r[e],s=r[n],c=Math.hypot(a.cx-s.cx,a.cz-s.cz);if(c<5||c>12)continue;let l=i.slice();fd(l,r,e,n,t,!0)&&(i.set(l),o++)}pd(i,r);let c=r[0],l=r.slice().sort((e,t)=>t.cz-e.cz);c=Zl(t,l.slice(0,Math.min(3,l.length)));let u=c.id,d=zu(i,c.cx,c.cz,!1);for(let e of r)if(d[ju(e.cx,e.cz)]===Ru)throw new Vu(`base layout disconnected`);let f=e=>d[ju(r[e].cx,r[e].cz)],p=r.filter(e=>e.id!==u),m=p.slice().sort((e,t)=>f(t.id)-f(e.id)),h=Zl(t,m.slice(0,Math.min(3,m.length)));if(h.doors.length<1)throw new Vu(`breaker room has no door`);let g=(e,t,n,r)=>{let a=zu(i,e,t,!1);return a[ju(n,r)]===Ru?9999:a[ju(n,r)]},_=[],v=p.filter(e=>e.id!==h.id),y=Zl(t,v.slice().sort((e,t)=>f(t.id)-f(e.id)).slice(0,Math.min(3,v.length)));for(_.push(y);_.length<3;){let e=-1,n=[];for(let t of v){if(_.some(e=>e.id===t.id))continue;let r=f(t.id);for(let e of _)r=Math.min(r,g(t.cx,t.cz,e.cx,e.cz));r>e?(e=r,n=[t]):r===e&&n.push(t)}if(n.length===0)throw new Vu(`not enough beacon rooms`);_.push(Zl(t,n))}let b=_.map(e=>e.id);if(new Set([u,h.id,...b]).size!==5)throw new Vu(`objective rooms not distinct`);let x=new Set([u,h.id,...b]),S=r.filter(e=>!x.has(e.id)&&e.doors.length>=1).sort((e,t)=>e.doors.length-t.doors.length||t.wz-e.wz),C=null;for(let e of S){let t=i.slice(),n=[],a=!0;for(let r of e.doors){t[ju(r.x,r.z)]=3;let e=((r.x+r.nx)/2+.5)*J,i=((r.z+r.nz)/2+.5)*J,a=Math.sign(r.nx-r.x),o=Math.sign(r.nz-r.z);n.push({cx:r.x,cz:r.z,nx:r.nx,nz:r.nz,x:e,z:i,rot:Math.atan2(a,o),keypadX:e+a*.42,keypadZ:i+o*.42})}if(md(t,r,u,e.id,!1)||(a=!1),a){let n=zu(t,c.cx,c.cz,!1);for(let t of e.doors)n[ju(t.nx,t.nz)]===Ru&&(a=!1)}if(a&&zu(t,c.cx,c.cz,!0)[ju(e.cx,e.cz)]===Ru&&(a=!1),a){C={roomId:e.id,grid:t,doors:n};break}}if(!C)throw new Vu(`no valid archive room`);i.set(C.grid);let w=C.roomId,T=r[w],E=[`lab`,`hydro`,`dorm`];c.theme=`intake`,h.theme=`utility`,_.forEach((e,t)=>{e.theme=E[t]}),T.theme=`chapel`;let D=r.filter(e=>!x.has(e.id)&&e.id!==w),O=[`chapel`];for(D.length>=2&&O.push($l(t,.55)?`intake`:Zl(t,au));O.length<D.length;)O.push(Zl(t,au));D.forEach((e,t)=>{e.theme=O[t]});let k={intake:new Set,lab:new Set,hydro:new Set,dorm:new Set,chapel:new Set,utility:new Set};for(let e of r)if(e.id===u)e.name=`Intake · Lift`;else if(e.id===h.id)e.name=`Power & Bus`;else if(e.id===w)e.name=`Sealed Archive`;else{let n=cu[e.theme],r=n.filter(t=>!k[e.theme].has(t)),i=r.length>0?Zl(t,r):`${n[0]} ${e.id}`;k[e.theme].add(i),e.name=i}cd(i,r,e,t);let A=new _d(i,r),ee=c.cx,te=c.cz;A.reserve(ee,te);let ne=Iu(ee,te),j=A.wallSpot(c,t),M=A.wallSpot(h,t);Math.sin(j.rot),Math.cos(j.rot);let N=Math.atan2(-(ne.x-j.x),-(ne.z-j.z)),re=_.map((e,n)=>({...A.floorSpot(e,t),index:n,label:`BEACON 0${n+1}`})),ie=A.floorSpot(T,t),ae=[],oe=au.filter(e=>e===`intake`&&T.theme===`intake`?!1:r.some(t=>t.theme===e&&t.id!==u&&t.id!==w));for(let e of oe){let n=r.filter(t=>t.theme===e&&t.id!==u&&t.id!==w),i=n.filter(e=>A.canFit(e)),a=i.length>0?i:n;if(a.length===0)continue;let o=Zl(t,a),s=A.floorSpot(o,t),c=mu[e];ae.push({...s,id:`echo-${e}`,theme:e,title:c.title,log:c.log,prompt:c.prompt})}let se=String(Xl(t,1e3,9999)),ce=new Map,P=(e,n)=>{let r=A.floorSpot(n,t),i=pu(e,se);return ce.set(n.id,(ce.get(n.id)??0)+1),{...r,id:`note-${e}`,type:e,title:i.title,kicker:i.kicker,body:i.body}},F=r.filter(e=>e.id!==w),le=()=>{let e=F.filter(e=>A.canFit(e)),n=e.length>0?e:F,r=n.filter(e=>(ce.get(e.id)??0)<2);return Zl(t,r.length>0?r:n)},ue=[];ue.push(P(`protocol`,c)),ue.push(P(`archive_core`,T)),ue.push(P(`incident`,h)),ue.push(P(`archive_code`,le())),ue.push(P(`history`,le())),ue.push(P(`still`,le())),ue.push(P(`survive`,le())),$l(t,.78)&&ue.push(P(`handwritten`,le()));let de=Xl(t,3,4),fe=[],pe=A.floorSpot(c,t);fe.push({...pe,id:`cache-0`});let me=Ql(t,r.filter(e=>e.id!==w&&e.id!==u&&A.canFit(e)));me.length===0&&me.push(...r.filter(e=>e.id!==w&&e.id!==u));for(let e=0;e<de-1;e++){let n=me[e%me.length],r=A.floorSpot(n,t);fe.push({...r,id:`cache-${e+1}`})}let he=Xl(t,5,8),ge=[],_e=Ql(t,r.filter(e=>e.id!==w).flatMap(e=>[e,e,e]));for(let e of _e){if(ge.length>=he)break;if(ge.filter(t=>t.roomId===e.id).length>=2||!A.canFit(e))continue;let n=A.wallSpot(e,t,!0);ge.push({...n,id:`locker-${ge.length}`})}return dd(i,r,A.reserved,e,t),{seedNum:e,grid:i,rooms:r,startRoomId:u,breakerRoomId:h.id,beaconRoomIds:b,archiveRoomId:w,spawn:{x:ne.x,z:ne.z,yaw:N},lift:{...j,prompt:`Extraction lift`},breaker:{...M,prompt:`Distribution board`},beacons:re,archive:{roomId:w,doors:C.doors,code:se,core:{...ie,prompt:`Anomaly core`},unlocked:!1},echoes:ae,notes:ue,caches:fe,lockers:ge,reserved:Array.from(A.reserved)}}var gd=5,_d=class{grid;reserved=new Set;blocked=new Set;roomMap;openFloorKey=null;constructor(e,t){this.grid=e,this.roomMap=new Map(t.map(e=>[e.id,e]));for(let e of Mu(t))this.blocked.add(e)}reserve(e,t){let n=`${e},${t}`;return!this.reserved.has(n)&&(this.reserved.add(n),!0)}room(e){let t=this.roomMap.get(e);if(!t)throw new Vu(`unknown room ${e}`);return t}isRoomCell(e,t,n){return t>=e.x&&t<e.x+e.w&&n>=e.z&&n<e.z+e.h&&Y(this.grid,t,n)===1}openCount(e){let t=0;for(let n=e.z;n<e.z+e.h;n++)for(let r=e.x;r<e.x+e.w;r++){if(!this.isRoomCell(e,r,n)||r===e.cx&&n===e.cz)continue;let i=`${r},${n}`;this.reserved.has(i)||this.blocked.has(i)||t++}return t}canFit(e){let t=typeof e==`number`?this.room(e):e;return this.openCount(t)>gd}usable(e,t=!1){let n=[];for(let r=e.z;r<e.z+e.h;r++)for(let i=e.x;i<e.x+e.w;i++){if(!this.isRoomCell(e,i,r))continue;let a=`${i},${r}`;this.reserved.has(a)||(t||!this.blocked.has(a))&&n.push({x:i,z:r})}return!t&&n.length>0&&!this.canFit(e)?[]:n}floorSpot(e,t,n){let r=typeof e==`number`?this.room(e):e,i=this.usable(r);if(i.length===0&&(i=this.usable(r,!0)),i.length===0)throw new Vu(`room ${r.id} (${r.name}) has no free cell for a floor spot`);let a=Zl(t,i);this.reserve(a.x,a.z);let o=Iu(a.x,a.z),s=Yl(t,-.16,.16),c=Yl(t,-.16,.16),l;return l=n===void 0?Math.atan2(r.wx-(o.x+s),r.wz-(o.z+c)):n,{x:o.x+s,z:o.z+c,rot:l,roomId:r.id,cellX:a.x,cellZ:a.z}}wallSpot(e,t,n=!1){let r=typeof e==`number`?this.room(e):e,i=[];for(let e=r.z;e<r.z+r.h;e++)for(let t=r.x;t<r.x+r.w;t++){if(!this.isRoomCell(r,t,e))continue;let n=`${t},${e}`;if(this.reserved.has(n)||this.blocked.has(n))continue;let a=[];t===r.x&&a.push(`w`),t===r.x+r.w-1&&a.push(`e`),e===r.z&&a.push(`n`),e===r.z+r.h-1&&a.push(`s`),a.length>0&&i.push({x:t,z:e,sides:a})}if(i.length===0)return{...this.floorSpot(r,t),side:`free`};let a=Zl(t,i),o=Zl(t,a.sides);this.reserve(a.x,a.z);let s=Iu(a.x,a.z),c=.34,l=s.x,u=s.z,d=0;o===`w`?(l=r.minX+c,d=Math.PI/2):o===`e`?(l=r.maxX-c,d=-Math.PI/2):o===`n`?(u=r.minZ+c,d=0):(u=r.maxZ-c,d=Math.PI);let f=n?0:Yl(t,-.18,.18);return o===`w`||o===`e`?u+=f:l+=f,{x:l,z:u,rot:d,side:o,roomId:r.id,cellX:a.x,cellZ:a.z}}};function vd(e,t){let n=0x811c9dc5;for(let t=0;t<e.length;t++)n^=e[t],n=Math.imul(n,16777619);for(let e of t){let t=Math.round(e.x*100)+Math.round(e.z*100)*1e5;n^=t,n=Math.imul(n,16777619)}return(n>>>0).toString(16).padStart(8,`0`)}function yd(e){let t=e.trim().toUpperCase()||`BLACKWATER`,n=ql(`LAST-RETURN::${t}`),r=fu(Jl(ql(`META::${t}`))),i=null;for(let e=0;e<24;e++){let a=n+Math.imul(e,0x9e3779b1)>>>0,o=Jl(a);try{let e=hd(a,o),n=[e.spawn,e.lift,e.breaker,...e.beacons,e.archive.core,...e.echoes,...e.notes,...e.caches,...e.lockers],i=vd(e.grid,n);return{...e,seed:t,seedNum:a,meta:r,hash:i}}catch(e){i=e}}throw Error(`Could not generate a valid site for seed ${t}: ${String(i)}`)}var bd=class e extends xi{constructor(t,n={}){super(t),this.isReflector=!0,this.type=`Reflector`,this.forceUpdate=!1,this._reflectionCameras=new WeakMap;let r=this,i=n.color===void 0?new G(8355711):new G(n.color),a=n.textureWidth||512,o=n.textureHeight||512,s=n.clipBias||0,c=n.shader||e.ReflectorShader,l=n.multisample===void 0?4:n.multisample,u=new zr,d=new U,f=new U,p=new U,m=new $t,h=new U(0,0,-1),g=new Jt,v=new U,y=new U,b=new Jt,x=new $t,S=new Xt(a,o,{samples:l,type:_}),C=new ya({name:c.name===void 0?`unspecified`:c.name,uniforms:ga.clone(c.uniforms),fragmentShader:c.fragmentShader,vertexShader:c.vertexShader});C.uniforms.tDiffuse.value=S.texture,C.uniforms.color.value=i,C.uniforms.textureMatrix.value=x,this.material=C,this.onBeforeRender=function(e,t,n){let i=this.getReflectionCamera(n);if(f.setFromMatrixPosition(r.matrixWorld),p.setFromMatrixPosition(n.matrixWorld),m.extractRotation(r.matrixWorld),d.set(0,0,1),d.applyMatrix4(m),v.subVectors(f,p),v.dot(d)>0&&this.forceUpdate===!1)return;v.reflect(d).negate(),v.add(f),m.extractRotation(n.matrixWorld),h.set(0,0,-1),h.applyMatrix4(m),h.add(p),y.subVectors(f,h),y.reflect(d).negate(),y.add(f),i.position.copy(v),i.up.set(0,1,0),i.up.applyMatrix4(m),i.up.reflect(d),i.lookAt(y),i.far=n.far,i.updateMatrixWorld(),i.projectionMatrix.copy(n.projectionMatrix),i.projectionMatrix.elements[8]*=-1,i.projectionMatrix.elements[12]*=-1,x.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),x.multiply(i.projectionMatrix),x.multiply(i.matrixWorldInverse),x.multiply(r.matrixWorld),u.setFromNormalAndCoplanarPoint(d,f),u.applyMatrix4(i.matrixWorldInverse),g.set(u.normal.x,u.normal.y,u.normal.z,u.constant);let a=i.projectionMatrix;i.isOrthographicCamera?(b.x=(Math.sign(g.x)+a.elements[8])/a.elements[0],b.y=(Math.sign(g.y)+a.elements[9])/a.elements[5],b.z=-n.far,b.w=1):(b.x=(Math.sign(g.x)+a.elements[8])/a.elements[0],b.y=(Math.sign(g.y)+a.elements[9])/a.elements[5],b.z=-1,b.w=(1+a.elements[10])/a.elements[14]),g.multiplyScalar(2/g.dot(b)),a.elements[2]=g.x,a.elements[6]=g.y,i.isOrthographicCamera?(a.elements[10]=g.z-s,a.elements[14]=g.w-1):(a.elements[10]=g.z+1-s,a.elements[14]=g.w),r.visible=!1;let o=e.getRenderTarget(),c=e.xr.enabled,l=e.shadowMap.autoUpdate;e.xr.enabled=!1,e.shadowMap.autoUpdate=!1,e.setRenderTarget(S),e.state.buffers.depth.setMask(!0),e.autoClear===!1&&e.clear(),e.render(t,i),e.xr.enabled=c,e.shadowMap.autoUpdate=l,e.setRenderTarget(o);let _=n.viewport;_!==void 0&&e.state.viewport(_),r.visible=!0,this.forceUpdate=!1},this.getRenderTarget=function(){return S},this.dispose=function(){S.dispose(),r.material.dispose()},this.getReflectionCamera=function(e){let t=this._reflectionCameras.get(e);return t===void 0&&(t=e.clone(),this._reflectionCameras.set(e,t)),t}}};bd.ReflectorShader={name:`ReflectorShader`,uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
		uniform mat4 textureMatrix;
		varying vec4 vUv;

		#include <common>
		#include <logdepthbuf_pars_vertex>

		void main() {

			vUv = textureMatrix * vec4( position, 1.0 );

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

			#include <logdepthbuf_vertex>

		}`,fragmentShader:`
		uniform vec3 color;
		uniform sampler2D tDiffuse;
		varying vec4 vUv;

		#include <logdepthbuf_pars_fragment>

		float blendOverlay( float base, float blend ) {

			return( base < 0.5 ? ( 2.0 * base * blend ) : ( 1.0 - 2.0 * ( 1.0 - base ) * ( 1.0 - blend ) ) );

		}

		vec3 blendOverlay( vec3 base, vec3 blend ) {

			return vec3( blendOverlay( base.r, blend.r ), blendOverlay( base.g, blend.g ), blendOverlay( base.b, blend.b ) );

		}

		void main() {

			#include <logdepthbuf_fragment>

			vec4 base = texture2DProj( tDiffuse, vUv );
			gl_FragColor = vec4( blendOverlay( base.rgb, color ), 1.0 );

			#include <tonemapping_fragment>
			#include <colorspace_fragment>

		}`};function xd(e,t=!1){let n=e[0].index!==null,r=new Set(Object.keys(e[0].attributes)),i=new Set(Object.keys(e[0].morphAttributes)),a={},o={},s=e[0].morphTargetsRelative,c=new jr;c.morphTargetsRelative=s;let l=0;for(let u=0;u<e.length;++u){let d=e[u],f=0,p=0;if(n!==(d.index!==null))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them.`),null;for(let e in d.attributes){if(!r.has(e))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure "`+e+`" attribute exists among all geometries, or in none of them.`),null;a[e]===void 0&&(a[e]=[]),a[e].push(d.attributes[e]),f++}if(f!==r.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of attributes.`),null;if(s!==d.morphTargetsRelative)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. .morphTargetsRelative must be consistent throughout all geometries.`),null;for(let t in d.morphAttributes){if(!i.has(t))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`.  .morphAttributes must be consistent throughout all geometries.`),null;if(d.morphAttributes[t].length!==e[0].morphAttributes[t].length)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have the same number of morph targets for the "`+t+`" morph attribute.`),null;o[t]===void 0&&(o[t]=[]),o[t].push(d.morphAttributes[t]),p++}if(p!==i.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of morph attributes.`),null;if(t){let e;if(n)e=d.index.count;else if(d.attributes.position!==void 0)e=d.attributes.position.count;else return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. The geometry must have either an index or a position attribute`),null;c.addGroup(l,e,u),l+=e}}if(n){let t=0,n=[];for(let r=0;r<e.length;++r){let i=e[r].index;for(let e=0;e<i.count;++e)n.push(i.getX(e)+t);t+=e[r].attributes.position.count}c.setIndex(n)}for(let e in a){let t=Sd(a[e]);if(!t)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` attribute.`),null;c.setAttribute(e,t)}for(let e in o){let t=o[e][0].length;if(t!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[e]=[];for(let n=0;n<t;++n){let t=[];for(let r=0;r<o[e].length;++r)t.push(o[e][r][n]);let r=Sd(t);if(!r)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` morphAttribute.`),null;c.morphAttributes[e].push(r)}}}return c}function Sd(e){let t,n,r,i=-1,a=0;for(let o=0;o<e.length;++o){let s=e[o];if(t===void 0&&(t=s.array.constructor),t!==s.array.constructor)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes.`),null;if(n===void 0&&(n=s.itemSize),n!==s.itemSize)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes.`),null;if(r===void 0&&(r=s.normalized),r!==s.normalized)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes.`),null;if(i===-1&&(i=s.gpuType),i!==s.gpuType)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes.`),null;a+=s.count*n}let o=new t(a),s=new gr(o,n,r),c=0;for(let t=0;t<e.length;++t){let r=e[t];if(r.isInterleavedBufferAttribute){let e=c/n;for(let t=0,i=r.count;t<i;t++)for(let i=0;i<n;i++){let n=r.getComponent(t,i);s.setComponent(t+e,i,n)}}else o.set(r.array,c);c+=r.count*n}return i!==void 0&&(s.gpuType=i),s}var Cd={concrete:{tex:`concrete`,color:0x9aa3a0,roughness:.82,metalness:.02,bumpScale:.9,pointColor:[.5,.58,.6],castShadow:!0,receiveShadow:!0},plaster:{tex:`plaster`,color:0xb0ad9e,roughness:.9,metalness:0,bumpScale:.75,pointColor:[.56,.56,.5],castShadow:!0,receiveShadow:!0},plasterLab:{tex:`plaster`,color:9611945,roughness:.84,metalness:0,bumpScale:.7,pointColor:[.45,.6,.62],castShadow:!0,receiveShadow:!0},plasterHydro:{tex:`plaster`,color:8229242,roughness:.92,metalness:0,bumpScale:.85,pointColor:[.38,.52,.4],castShadow:!0,receiveShadow:!0},plasterDorm:{tex:`plaster`,color:0xa08d80,roughness:.92,metalness:0,bumpScale:.7,pointColor:[.55,.47,.42],castShadow:!0,receiveShadow:!0},plasterChapel:{tex:`plaster`,color:8151890,roughness:.9,metalness:0,bumpScale:.8,pointColor:[.5,.38,.3],castShadow:!0,receiveShadow:!0},plasterUtility:{tex:`plaster`,color:8291970,roughness:.88,metalness:.02,bumpScale:.9,pointColor:[.42,.47,.46],castShadow:!0,receiveShadow:!0},floor:{tex:`floor`,color:9279383,roughness:.62,metalness:.04,bumpScale:.7,pointColor:[.36,.44,.47],castShadow:!1,receiveShadow:!0},ceiling:{tex:`concrete`,color:6713455,roughness:.9,metalness:.02,bumpScale:.8,pointColor:[.18,.22,.24],castShadow:!1,receiveShadow:!0},trimMetal:{tex:`metal`,color:8293e3,roughness:.44,metalness:.72,bumpScale:.45,pointColor:[.5,.62,.64],castShadow:!0,receiveShadow:!0},darkMetal:{tex:`metal`,color:2962999,roughness:.48,metalness:.62,bumpScale:.5,pointColor:[.32,.4,.42],castShadow:!0,receiveShadow:!0},rust:{tex:`rust`,color:0xb39179,roughness:.88,metalness:.25,bumpScale:.9,pointColor:[.52,.34,.24],castShadow:!0,receiveShadow:!0},wood:{tex:`wood`,color:0xb59a7c,roughness:.72,metalness:0,bumpScale:.7,pointColor:[.5,.38,.27],castShadow:!0,receiveShadow:!0},fabric:{tex:`fabric`,color:0xa6a38e,roughness:.96,metalness:0,bumpScale:.5,pointColor:[.45,.46,.42],castShadow:!0,receiveShadow:!0},plastic:{tex:`plastic`,color:9411481,roughness:.58,metalness:.02,bumpScale:.25,pointColor:[.42,.5,.5],castShadow:!0,receiveShadow:!0},paper:{tex:`paper`,color:0xf0e7d0,roughness:.92,metalness:0,bumpScale:.2,pointColor:[.7,.68,.6],castShadow:!1,receiveShadow:!0},foliage:{tex:`foliage`,color:9416317,roughness:.82,metalness:0,bumpScale:.6,pointColor:[.25,.42,.25],castShadow:!0,receiveShadow:!0},ceramic:{tex:`plaster`,color:0xc4c2b6,roughness:.35,metalness:0,bumpScale:.25,pointColor:[.6,.65,.64],castShadow:!0,receiveShadow:!0},hazard:{tex:`hazard`,color:0xffffff,roughness:.7,metalness:.05,bumpScale:.5,pointColor:[.65,.52,.22],castShadow:!1,receiveShadow:!0},rubber:{tex:`plastic`,color:2106660,roughness:.86,metalness:0,bumpScale:.4,pointColor:[.16,.2,.2],castShadow:!0,receiveShadow:!0},greenMetal:{tex:`metal`,color:5205345,roughness:.58,metalness:.45,bumpScale:.5,pointColor:[.3,.46,.42],castShadow:!0,receiveShadow:!0},glass:{tex:`plastic`,color:0x9bd1c9,roughness:.12,metalness:.12,bumpScale:.1,pointColor:[.45,.68,.68],castShadow:!1,receiveShadow:!1}};function wd(e,t,n,r,i,a,o){let s=e.getAttribute(`uv`),c=s.array,l=[[r,n],[r,n],[t,r],[t,r],[t,n],[t,n]];for(let e=0;e<6;e++)for(let t=0;t<4;t++){let n=(e*4+t)*2;c[n]=c[n]*l[e][0]*i+a,c[n+1]=c[n+1]*l[e][1]*i+o}s.needsUpdate=!0}function Td(e,t,n,r){let i=e.getAttribute(`uv`),a=i.array;for(let e=0;e<a.length;e+=2)a[e]=a[e]*Math.max(1,2*Math.PI*t)*r,a[e+1]=a[e+1]*n*r;i.needsUpdate=!0}function Ed(e){let t=e.index?e.toNonIndexed():e;for(let e of Object.keys(t.attributes))e!==`position`&&e!==`normal`&&e!==`uv`&&t.deleteAttribute(e);if(t.getAttribute(`normal`)||t.computeVertexNormals(),!t.getAttribute(`uv`)){let e=t.getAttribute(`position`).count;t.setAttribute(`uv`,new gr(new Float32Array(e*2),2))}return t}var Dd=class{lists=new Map;colliders=[];defs;constructor(e){this.defs={...Cd,...e??{}}}addGeometry(e,t,n,r,i,a=0,o=0,s=0){let c=Ed(t);o!==0&&c.rotateX(o),s!==0&&c.rotateZ(s),a!==0&&c.rotateY(a),c.translate(n,r,i);let l=this.lists.get(e);l||(l=[],this.lists.set(e,l)),l.push(c)}addBeam(e,t,n,r,i,a,o,s,c=7){let l=a-n,u=o-r,d=s-i,f=Math.hypot(l,u,d);if(f<.001)return;let p=new ia(t,t,f,c,1,!1);Td(p,t,f,.5);let m=new At().setFromUnitVectors(new U(0,1,0),new U(l/f,u/f,d/f));p.applyQuaternion(m),p.translate((n+a)/2,(r+o)/2,(i+s)/2),this.addGeometry(e,p,0,0,0)}addBox(e,t,n,r,i,a,o,s={}){let c=s.ry??0,l=s.uv??.34,u=new ra(t,n,r);if(wd(u,t,n,r,l,i*l*.31+o*l*.17,a*l*.23+o*l*.13),this.addGeometry(e,u,i,a,o,c),s.collide){let e=Math.abs(Math.cos(c)),l=Math.abs(Math.sin(c)),u=(e*t+l*r)/2,d=(l*t+e*r)/2;this.colliders.push({minX:i-u,maxX:i+u,minZ:o-d,maxZ:o+d,minY:a-n/2,maxY:a+n/2,tag:s.tag})}}addCylinder(e,t,n,r,i,a,o,s,c={}){let l=new ia(t,n,r,i,1,c.open??!1),u=c.uv??.5;if(Td(l,Math.max(t,n),r,u),this.addGeometry(e,l,a,o,s,c.ry??0,c.rx??0,c.rz??0),c.collide){let e=Math.max(t,n);this.colliders.push({minX:a-e,maxX:a+e,minZ:s-e,maxZ:s+e,minY:o-r/2,maxY:o+r/2,tag:c.tag})}}addSphere(e,t,n,r,i,a={}){let o=new la(t,a.ws??12,a.hs??8);this.addGeometry(e,o,n,r,i),a.collide&&this.colliders.push({minX:n-t,maxX:n+t,minZ:i-t,maxZ:i+t,minY:r-t,maxY:r+t})}addCollider(e,t,n,r,i=``){this.colliders.push({minX:e,maxX:t,minZ:n,maxZ:r,minY:0,maxY:2,tag:i})}build(e){let t=new On;t.name=`StaticWorld`;let n={},r={};for(let[i,a]of this.lists){if(a.length===0)continue;let o=this.defs[i],s=e[o.tex],c=new xa({name:`LR_${i}`,map:s.map,bumpMap:s.bump,bumpScale:o.bumpScale,color:o.color,roughness:o.roughness,metalness:o.metalness,envMapIntensity:.55});i===`glass`&&(c.transparent=!0,c.opacity=.28,c.depthWrite=!1,c.roughness=.08,c.metalness=.2),n[i]=c;let l=xd(a,!1);if(!l){console.warn(`[geometry] merge failed for bucket ${i}`);continue}l.computeBoundingSphere(),r[i]=l;let u=new xi(l,c);u.name=`bucket-${i}`,u.castShadow=o.castShadow??!1,u.receiveShadow=o.receiveShadow??!0,i===`glass`&&(u.renderOrder=2),u.matrixAutoUpdate=!1,u.updateMatrix(),t.add(u);for(let e of a)e.dispose()}return{group:t,materials:n,geometries:r}}};function Od(e){return Cd[e]}function kd(e,t,n,r,i,a,o){let s=new xa({map:e,roughness:.82,metalness:.02,emissive:new G(1778460),emissiveMap:e,emissiveIntensity:.35}),c=new xi(new ca(t,n),s);return c.position.set(r,i,a),c.rotation.y=o,c.receiveShadow=!0,c}function Ad(e,t,n){let r=(e.getX(t)+e.getX(t+1)+e.getX(t+2))/3,i=(e.getZ(t)+e.getZ(t+1)+e.getZ(t+2))/3,a=(e.getY(t)+e.getY(t+1)+e.getY(t+2))/3;return r>=n.minX&&r<=n.maxX&&i>=n.minZ&&i<=n.maxZ&&a<=n.maxY}function jd(e,t,n,r,i=.035,a){let o=e.getAttribute(`position`),s=e.getAttribute(`normal`),c=Math.floor(o.count/3),l=[],u=[],d=0;for(let e=0;e<c;e++){let t=e*3;if(a&&!Ad(o,t,a))continue;let n=o.getX(t+1)-o.getX(t),r=o.getY(t+1)-o.getY(t),i=o.getZ(t+1)-o.getZ(t),s=o.getX(t+2)-o.getX(t),c=o.getY(t+2)-o.getY(t),f=o.getZ(t+2)-o.getZ(t),p=r*f-i*c,m=i*s-n*f,h=n*c-r*s,g=.5*Math.sqrt(p*p+m*m+h*h);!Number.isFinite(g)||g<=0||(d+=g,l.push(e),u.push(d))}let f=Math.max(1,t),p=new Float32Array(f*3),m=new Float32Array(f*3),h=new Float32Array(f*3);if(d<=0||l.length===0)return{positions:p,normals:m,colors:h,count:f};let g=Jl(r),_=0,v=l.length-1;for(let e=0;e<f;e++){let t=g()*d;for(_=0,v=l.length-1;_<v;){let e=_+v>>1;u[e]<t?_=e+1:v=e}let r=l[_]*3,a=g(),c=g();a+c>1&&(a=1-a,c=1-c);let f=1-a-c,y=o.getX(r)*f+o.getX(r+1)*a+o.getX(r+2)*c,b=o.getY(r)*f+o.getY(r+1)*a+o.getY(r+2)*c,x=o.getZ(r)*f+o.getZ(r+1)*a+o.getZ(r+2)*c,S=s.getX(r)*f+s.getX(r+1)*a+s.getX(r+2)*c,C=s.getY(r)*f+s.getY(r+1)*a+s.getY(r+2)*c,w=s.getZ(r)*f+s.getZ(r+1)*a+s.getZ(r+2)*c,T=Math.hypot(S,C,w)||1;S/=T,C/=T,w/=T;let E=e*3;p[E]=y+S*i,p[E+1]=b+C*i,p[E+2]=x+w*i,m[E]=S,m[E+1]=C,m[E+2]=w;let D=.86+g()*.28;h[E]=n[0]*D,h[E+1]=n[1]*D,h[E+2]=n[2]*D}return{positions:p,normals:m,colors:h,count:f}}function Md(e){let t=0;for(let n of e)t+=n.count;let n=new Float32Array(t*3),r=new Float32Array(t*3),i=new Float32Array(t*3),a=0;for(let t of e)n.set(t.positions,a),r.set(t.normals,a),i.set(t.colors,a),a+=t.positions.length;return{positions:n,normals:r,colors:i,count:t}}function Nd(e){let t=Jl(e),n=new Float32Array(4096);for(let e=0;e<n.length;e++)n[e]=t();let r=(e,t)=>n[(t&63)*64+(e&63)],i=(e,t)=>{let n=Math.floor(e),i=Math.floor(t),a=e-n,o=t-i,s=a*a*(3-2*a),c=o*o*(3-2*o),l=r(n,i),u=r(n+1,i),d=r(n,i+1),f=r(n+1,i+1);return l+(u-l)*s+(d-l)*c+(l-u-d+f)*s*c};return{noise:i,fbm:(e,t,n=4,r=.5)=>{let a=.5,o=1,s=0,c=0;for(let l=0;l<n;l++)s+=i(e*o,t*o)*a,c+=a,a*=r,o*=2.03;return s/c}}}var Pd={concrete:{size:512,seed:11,paint:(e,t,n,r,i)=>{let a=i.fbm(e*4.2,t*4.2,4),o=i.fbm(e*46+11,t*46+7,2),s=i.noise(n*.91+2,r*.93+5)-.5,c=(Math.abs(i.fbm(e*3.1+4.3,t*.7,3)-.5)*2)**8,l=i.fbm(e*22+9,t*1.4+2,3),u=.43+a*.19+o*.075+s*.055-c*.22,d=eu(.011,0,Math.abs(i.fbm(e*6.3+3,t*6.3+8,4)-.5))*(.4+.6*i.fbm(e*31,t*31,2));u-=d*.15,u-=eu(.68,1,t)*.06*(.5+a);let f=q(u,0,1),p=eu(.62,.75,l)*.05;return{r:f*.93,g:f*.985,b:f*1.02+p*.5,h:q(f-d*.24+o*.08,0,1)}}},plaster:{size:512,seed:23,paint:(e,t,n,r,i)=>{let a=i.fbm(e*3.4+2,t*3.4+9,4),o=i.fbm(e*34+5,t*34+1,2),s=i.fbm(e*5.5+8,t*5.5+3,4)*.55+i.fbm(e*15+2,t*15+7,3)*.45,c=.5+a*.2+o*.06,l=eu(.55,1,t)*eu(.35,.72,i.fbm(e*4.5+1,t*4.5+3,3)),u=eu(.6,.69,s)*(.4+.6*eu(.42,.65,a)),d=eu(.008,0,Math.abs(i.fbm(e*8.5+7,t*8.5+2,4)-.5));c-=u*.11+d*.17;let f=c*1.04,p=+c,m=c*.91,h=eu(.58,.75,i.fbm(e*11+4,t*11+4,4)*.65+s*.35)*(.45+l*.55);f=f*(1-h*.72)+.05*h,p=p*(1-h*.58)+.085*h,m=m*(1-h*.68)+.06*h;let g=l*.22;return f-=g,p-=g*.9,m-=g*.95,{r:q(f,0,1),g:q(p,0,1),b:q(m,0,1),h:q(c-u*.3,0,1)}}},floor:{size:512,seed:37,paint:(e,t,n,r,i)=>{let a=e*4,o=t*4,s=a-Math.floor(a),c=o-Math.floor(o),l=eu(.028,.006,Math.min(s,1-s,c,1-c)),u=Math.floor(a)*17+Math.floor(o)*31,d=(i.noise(u*.77+3,u*.37+1)-.5)*.08,f=i.fbm(e*3.8+5,t*3.8+5,4),p=i.fbm(e*52,t*52,2),m=eu(.54,.67,i.fbm(e*4.7+1.5,t*4.7+7.3,3)*.68+i.fbm(e*12+4,t*12+2,2)*.32),h=eu(.64,.8,i.fbm(e*18+9,t*18+3,2))*.06,g=.37+d+f*.15+p*.05+m*.07-h;g=g*(1-l*.62)+l*.07;let _=eu(.0065,0,Math.abs(i.fbm(e*7.3+2,t*7.3+9,4)-.5));return g-=_*.09,{r:q(g*.95,0,1),g:q(g*.99,0,1),b:q(g*1.02,0,1),h:q(g-l*.5-m*.05+p*.07,0,1)}}},metal:{size:512,seed:53,paint:(e,t,n,r,i)=>{let a=i.fbm(e*3.2,t*110,2),o=i.fbm(e*5+3,t*5+3,4),s=eu(.72,.78,i.noise(n*.18+r*.77,r*.04+8))*.11,c=.42+a*.1+o*.12+s,l=eu(.68,.74,i.fbm(e*16+4,t*16+5,3));return c-=l*.16,{r:c*.93,g:c*.98,b:c*.98,h:q(c+a*.05,0,1)}}},rust:{size:512,seed:67,paint:(e,t,n,r,i)=>{let a=i.fbm(e*5.2+4,t*5.2+2,4),o=i.fbm(e*42+7,t*42+9,3),s=eu(.67,.74,i.fbm(e*19+3,t*19+6,3)),c=q(a*1.15+o*.25-.1,0,1);return{r:.24+c*.42+s*.05,g:.13+c*.22+s*.02,b:.075+c*.1,h:q(.4+c*.35+o*.2,0,1)}}},wood:{size:512,seed:79,paint:(e,t,n,r,i)=>{let a=e*6,o=Math.floor(a),s=a-o,c=eu(.045,.008,Math.min(s,1-s)),l=i.fbm(e*28+o*7.1,t*3.3+o*2.2,4),u=.5+.5*Math.sin((t*7+l*2.4+o)*Math.PI*2),d=i.fbm(e*3+4,t*3+8,3),f=.33+l*.24+u*.075+d*.08;return f*=1-c*.68,{r:q(f*1.22,0,1),g:q(f*.86,0,1),b:q(f*.57,0,1),h:q(f-c*.4,0,1)}}},fabric:{size:512,seed:97,paint:(e,t,n,r,i)=>{let a=.5+.25*Math.sin(e*190)+.25*Math.sin(t*190),o=i.fbm(e*4+3,t*4+5,4),s=i.noise(n*.8,r*.8),c=eu(.64,.76,i.fbm(e*6+1,t*6+4,3)),l=.34+o*.13+a*.05+s*.04-c*.12;return{r:l*.96,g:l*.98,b:l*.87,h:a*.4+s*.2}}},plastic:{size:256,seed:109,paint:(e,t,n,r,i)=>{let a=i.fbm(e*4+2,t*4+2,3),o=i.noise(n*.6,r*.6),s=.42+a*.14+o*.05;return{r:s*.92,g:s*.95,b:s*.95,h:s}}},foliage:{size:256,seed:127,paint:(e,t,n,r,i)=>{let a=i.fbm(e*7+2,t*7+6,4),o=eu(.016,0,Math.abs(i.fbm(e*9+5,t*9+1,3)-.5)),s=eu(.52,.68,a),c=.16+s*.23+i.noise(n*.5,r*.5)*.07-o*.08;return{r:q(c*.68,0,1),g:q(c*1.25,0,1),b:q(c*.55,0,1),h:.3+s*.4+o*.2}}},hazard:{size:256,seed:139,paint:(e,t,n,r,i)=>{let a=+((e*6+t*6+i.fbm(e*3,t*3,2)*.25)%1<.5),o=eu(.58,.74,i.fbm(e*14+2,t*14+6,3)),s=.7+.3*i.fbm(e*28,t*28,2)-o*.35;return{r:(a?.86:.055)*s,g:(a?.61:.06)*s,b:(a?.07:.065)*s,h:s*.5+a*.1}}},paper:{size:256,seed:151,paint:(e,t,n,r,i)=>{let a=i.fbm(e*36+1,t*36+9,2),o=eu(.6,.8,i.fbm(e*5+4,t*5+2,3)),s=eu(.06,0,Math.min(e,1-e,t,1-t)),c=.76+a*.09-o*.12-s*.23;return{r:q(c*1.02,0,1),g:q(c*.97,0,1),b:q(c*.84,0,1),h:.5+a*.3}}}};function Fd(e){let t=document.createElement(`canvas`);return t.width=e,t.height=e,t}function Id(e,n){let r=Pd[e],i=r.size,a=Jl(r.seed*7919+13),o=Nd(r.seed*31+7),c=Fd(i),u=Fd(i),d=c.getContext(`2d`),f=u.getContext(`2d`),p=d.createImageData(i,i),m=f.createImageData(i,i),h=p.data,g=m.data;for(let e=0;e<i;e++)for(let t=0;t<i;t++){let n=r.paint(t/i,e/i,t,e,o,a,i),s=(e*i+t)*4;h[s]=q(n.r,0,1)*255,h[s+1]=q(n.g,0,1)*255,h[s+2]=q(n.b,0,1)*255,h[s+3]=255;let c=q(n.h,0,1)*255;g[s]=c,g[s+1]=c,g[s+2]=c,g[s+3]=255}d.putImageData(p,0,0),f.putImageData(m,0,0);let _=new $i(c);_.colorSpace=Re,_.wrapS=_.wrapT=t,_.anisotropy=Math.min(8,n),_.minFilter=l,_.magFilter=s,_.needsUpdate=!0;let v=new $i(u);return v.colorSpace=``,v.wrapS=v.wrapT=t,v.anisotropy=Math.min(4,n),v.minFilter=l,v.magFilter=s,v.needsUpdate=!0,{map:_,bump:v}}var Ld=null;function Rd(e=4){if(Ld)return Ld;let t={};return Object.keys(Pd).forEach(n=>{t[n]=Id(n,e)}),Ld=t,t}function zd(e,t={}){let n=t.width??512,r=t.height??256,i=Fd(1);i.width=n,i.height=r;let a=i.getContext(`2d`);a.fillStyle=t.bg??`#101714`,a.fillRect(0,0,n,r);let o=a.createLinearGradient(0,0,0,r);o.addColorStop(0,`rgba(255,255,255,0.06)`),o.addColorStop(1,`rgba(0,0,0,0.45)`),a.fillStyle=o,a.fillRect(0,0,n,r);let s=Jl(e.join(`|`).length*91+7);for(let e=0;e<70;e++)a.fillStyle=`rgba(0,0,0,${.04+s()*.08})`,a.fillRect(s()*n,s()*r,1+s()*30,1+s()*3);t.border!==!1&&(a.strokeStyle=t.accent??`#ffa34d`,a.lineWidth=Math.max(4,n*.012),a.strokeRect(Bd(n),Bd(n),n-Bd(n)*2,r-Bd(n)*2));let c=t.fg??`#ece6d6`,l=t.accent??`#ffa34d`;a.textBaseline=`middle`,a.fillStyle=l,a.font=`700 ${Math.max(16,r*.13)}px "IBM Plex Mono", monospace`,a.fillText(e[0]??``,n*.07,r*.2),a.fillStyle=c;let u=e.slice(1).join(` `),d=r*.34;for(a.font=`800 ${d}px "Big Shoulders Display", "Arial Narrow", sans-serif`;a.measureText(u).width>n*.86&&d>20;)d-=4,a.font=`800 ${d}px "Big Shoulders Display", "Arial Narrow", sans-serif`;a.fillText(u,n*.07,r*.54),t.sub&&(a.fillStyle=`rgba(236,230,214,0.62)`,a.font=`500 ${Math.max(12,r*.075)}px "IBM Plex Mono", monospace`,a.fillText(t.sub,n*.07,r*.82));let f=new $i(i);return f.colorSpace=Re,f.anisotropy=4,f}function Bd(e){return Math.max(4,e*.012)/2}var Vd=Math.PI,Hd=Vd/2;function Ud(e,t,n){let r=Math.cos(e.rot),i=Math.sin(e.rot);return[e.x+t*r+n*i,e.z-t*i+n*r]}function X(e,t,n,r,i,a,o,s,c,l={}){let[u,d]=Ud(n,o,c);return e.addBox(t,r,i,a,u,s,d,{uv:l.uv??.55,ry:n.rot+(l.ry??0),collide:l.collide,tag:l.tag}),[u,d]}function Z(e,t,n,r,i,a,o,s,c,l,u={}){let[d,f]=Ud(n,s,l);return e.addCylinder(t,r,i,a,o,d,c,f,{rx:u.rx,rz:u.rz,ry:n.rot+(u.ry??0),uv:u.uv??.6,collide:u.collide,open:u.open}),[d,f]}function Wd(e,t,n,r,i,a,o,s,c,l,u=6){let[d,f]=Ud(n,i,o),[p,m]=Ud(n,s,l);e.addBeam(t,r,d,a,f,p,c,m,u)}function Gd(e,t,n,r,i=0,a=0,o=0,s=2,c=``){let[l,u]=Ud(t,i,a),d=Math.abs(Math.cos(t.rot)),f=Math.abs(Math.sin(t.rot)),p=(d*n+f*r)/2,m=(f*n+d*r)/2;e.colliders.push({minX:l-p,maxX:l+p,minZ:u-m,maxZ:u+m,minY:o,maxY:s,tag:c})}function Kd(e,t,n,r){let i=Iu(t.x,t.z);return n===`w`?{x:e.minX+r,z:i.z,rot:Hd,side:n,roomId:e.id,cellX:t.x,cellZ:t.z}:n===`e`?{x:e.maxX-r,z:i.z,rot:-Hd,side:n,roomId:e.id,cellX:t.x,cellZ:t.z}:n===`n`?{x:i.x,z:e.minZ+r,rot:0,side:n,roomId:e.id,cellX:t.x,cellZ:t.z}:{x:i.x,z:e.maxZ-r,rot:Vd,side:n,roomId:e.id,cellX:t.x,cellZ:t.z}}var qd={intake:`plaster`,lab:`plasterLab`,hydro:`plasterHydro`,dorm:`plasterDorm`,chapel:`plasterChapel`,utility:`plasterUtility`};function Jd(e,t){let n=t.grid,r=[[1,0],[-1,0],[0,1],[0,-1]],i=Array(625).fill(`plaster`),a=new Float32Array(625).fill(Du);for(let e of t.rooms)for(let t=e.z;t<e.z+e.h;t++)for(let n=e.x;n<e.x+e.w;n++)n>=0&&t>=0&&n<25&&t<25&&(i[t*25+n]=qd[e.theme],a[t*25+n]=e.ceiling);for(let t=0;t<25;t++)for(let o=0;o<25;o++){let s=Y(n,o,t);if(s===0)continue;let c=s===2?Ou:a[t*25+o],l=s===2?`plaster`:i[t*25+o],{x:u,z:d}=Iu(o,t);e.addBox(`floor`,J,.08,J,u,-.04,d,{uv:.29}),e.addBox(`ceiling`,J,.12,J,u,c+.06,d,{uv:.22}),s===2&&!(o+t&1)&&(Y(n,o+1,t)===2||Y(n,o-1,t)===2?e.addBox(`darkMetal`,.18,.24,J-.3,u,c-.14,d,{uv:.6}):e.addBox(`darkMetal`,J-.3,.24,.18,u,c-.14,d,{uv:.6}));for(let[i,a]of r){if(Y(n,o+i,t+a)!==0)continue;let r=1.18,f=c-r;if(i!==0){let t=u+J/2*i,n=t+ku/2*i;e.addBox(`concrete`,ku,r,J+.02,n,r/2,d,{uv:.3}),e.addBox(l,ku,f,J+.02,n,r+f/2,d,{uv:.3});let a=t-i*.03;if(e.addBox(`trimMetal`,.06,.09,J,a,r,d,{uv:.6}),e.addBox(`darkMetal`,.075,.24,J,a,.12,d,{uv:.6}),s===2){let n=t-i*.16;e.addCylinder(`rust`,.056,.056,J+.04,7,n,2.57,d,{rx:Hd,uv:.6}),e.addCylinder(`trimMetal`,.035,.035,J+.04,6,t-i*.11,2.75,d,{rx:Hd,uv:.6}),e.addCylinder(`darkMetal`,.075,.075,.05,8,n,2.57,d-1.2,{rx:Hd,uv:.8}),e.addCylinder(`darkMetal`,.075,.075,.05,8,n,2.57,d+1.2,{rx:Hd,uv:.8})}else e.addCylinder(`rust`,.045,.045,c-.1,6,t-i*.1,c/2,d+0,{uv:.6})}else{let t=d+J/2*a,n=t+ku/2*a;e.addBox(`concrete`,J+.02,r,ku,u,r/2,n,{uv:.3}),e.addBox(l,J+.02,f,ku,u,r+f/2,n,{uv:.3});let i=t-a*.03;if(e.addBox(`trimMetal`,J,.09,.06,u,r,i,{uv:.6}),e.addBox(`darkMetal`,J,.24,.075,u,.12,i,{uv:.6}),s===2){let n=t-a*.16;e.addCylinder(`rust`,.056,.056,J+.04,7,u,2.57,n,{rz:Hd,uv:.6}),e.addCylinder(`trimMetal`,.035,.035,J+.04,6,u,2.75,t-a*.11,{rz:Hd,uv:.6}),e.addCylinder(`darkMetal`,.075,.075,.05,8,u-1.2,2.57,n,{rz:Hd,uv:.8}),e.addCylinder(`darkMetal`,.075,.075,.05,8,u+1.2,2.57,n,{rz:Hd,uv:.8})}}}}for(let r of t.rooms){let t=Math.max(.1,r.ceiling-2.86),i=qd[r.theme];for(let a of r.doors){if(Y(n,a.x,a.z)===3)continue;let r=Math.sign(a.nx-a.x);Math.sign(a.nz-a.z);let o=((a.x+a.nx)/2+.5)*J,s=((a.z+a.nz)/2+.5)*J;if(r!==0){for(let t of[-1,1])e.addBox(`darkMetal`,.44,2.62,.3,o,1.31,s+t*(J/2-.14),{uv:.6});e.addBox(`hazard`,.46,.18,J-.5,o,2.68,s,{uv:.9}),e.addBox(i,.28,t,J,o,2.86+t/2,s,{uv:.4}),e.addBox(`hazard`,.56,.025,J-.34,o,.025,s,{uv:.8})}else{for(let t of[-1,1])e.addBox(`darkMetal`,.3,2.62,.44,o+t*(J/2-.14),1.31,s,{uv:.6});e.addBox(`hazard`,J-.5,.18,.46,o,2.68,s,{uv:.9}),e.addBox(i,J,t,.28,o,2.86+t/2,s,{uv:.4}),e.addBox(`hazard`,J-.34,.025,.56,o,.025,s,{uv:.8})}}}}function Yd(e){let[t,n]=Ud(e,.08,.08);return[t,1.56,n]}function Xd(e,t){X(e,`darkMetal`,t,2.95,.26,.38,0,2.36,.02),X(e,`trimMetal`,t,2.78,.06,.06,0,2.2,.2),X(e,`darkMetal`,t,.28,2.44,.38,-1.28,1.22,.02),X(e,`hazard`,t,.3,2.44,.385,-1.28,1.22,.022),X(e,`darkMetal`,t,.28,2.44,.38,1.28,1.22,.02),X(e,`hazard`,t,.3,2.44,.385,1.28,1.22,.022),X(e,`greenMetal`,t,1.12,2.14,.1,-.56,1.09,.06),X(e,`greenMetal`,t,1.12,2.14,.1,.56,1.09,.06),X(e,`trimMetal`,t,.045,2.14,.13,0,1.09,.07),X(e,`hazard`,t,2.12,.16,.02,0,.22,.12),X(e,`trimMetal`,t,1.9,.05,.05,0,1.7,.12),X(e,`plastic`,t,.24,.46,.08,1.58,1.32,.1),Z(e,`trimMetal`,t,.055,.055,.04,12,1.58,1.44,.15,{rx:Hd}),Z(e,`darkMetal`,t,.055,.055,.04,12,1.58,1.22,.15,{rx:Hd}),Gd(e,t,2.8,.34,0,.02,0,2.6,`lift`)}function Zd(e){let[t,n]=Ud(e,0,.62);return[t,n]}function Qd(e,t,n,r){X(e,`trimMetal`,t,1.26,1.68,.08,0,1.48,-.11),X(e,`greenMetal`,t,1.12,1.54,.22,0,1.48,-.2),X(e,`trimMetal`,t,.53,1.46,.035,-.28,1.48,-.075),X(e,`trimMetal`,t,.53,1.46,.035,.28,1.48,-.075),X(e,`darkMetal`,t,.05,.26,.06,.06,1.48,-.045),X(e,`hazard`,t,.34,.14,.025,0,.94,-.05),X(e,`plastic`,t,.26,.16,.04,0,1.97,-.06),X(e,`paper`,t,.3,.22,.015,-.3,1.86,-.055),Z(e,`rust`,t,.045,.045,1.5,6,-.38,3.05,-.22),Z(e,`rust`,t,.035,.035,1.5,6,-.25,3.05,-.22),Z(e,`darkMetal`,t,.06,.06,.08,8,.36,2.48,-.18),X(e,`plastic`,t,.38,.3,.04,.36,2.12,-.079);let i=zd([`BUS 01 · 440V`,`DISTRIBUTION`],{width:512,height:192,sub:`${n.meta.siteCode} · MERIDIAN SURVEY`,accent:`#ffa34d`}),[a,o]=Ud(t,0,-.015);r.push(kd(i,1.25,.47,a,2.48,o,t.rot)),Gd(e,t,1.3,.36,0,-.13,0,2.2,`breaker`)}function $d(e){let[t,n]=Ud(e,0,.55);return[t,n]}function ef(e,t){for(let n=0;n<3;n++){let r=.55+n*Vd*2/3,i=Math.cos(r)*.5,a=Math.sin(r)*.5;Wd(e,`rust`,t,.03,Math.cos(r)*.05,1.02,Math.sin(r)*.05,i,.045,a,6),Z(e,`rubber`,t,.085,.1,.05,10,i,.025,a),Z(e,`trimMetal`,t,.04,.04,.08,8,Math.cos(r)*.2,.58,Math.sin(r)*.2,{rz:Hd,ry:-r})}Z(e,`darkMetal`,t,.075,.095,.36,10,0,.98,0),Z(e,`trimMetal`,t,.11,.11,.07,12,0,1.16,0),X(e,`greenMetal`,t,.46,.34,.32,0,1.36,0),X(e,`hazard`,t,.47,.075,.33,0,1.235,0),Z(e,`trimMetal`,t,.11,.11,.09,14,0,1.37,.17,{rx:Hd}),Z(e,`darkMetal`,t,.075,.075,.02,14,0,1.37,.225,{rx:Hd}),X(e,`trimMetal`,t,.52,.045,.05,0,1.56,-.08),Z(e,`darkMetal`,t,.014,.014,.62,6,-.17,1.86,-.1),Z(e,`rust`,t,.03,.03,.1,8,-.17,2.17,-.1),X(e,`plastic`,t,.2,.2,.04,.27,1.37,.01),Gd(e,t,.78,.78,0,0,0,1.7,`beacon`)}function tf(e){return[e.x,e.z]}function nf(e,t){X(e,`greenMetal`,t,.88,2.04,.46,0,1.02,.02,{collide:!0,tag:`locker`}),X(e,`trimMetal`,t,.78,1.88,.035,0,1.04,.262),X(e,`darkMetal`,t,.04,.24,.05,.27,1.06,.295),X(e,`darkMetal`,t,.24,.035,.05,.14,1.06,.295);for(let n=0;n<4;n++)X(e,`darkMetal`,t,.42,.028,.025,0,1.62+n*.065,.287);X(e,`paper`,t,.22,.11,.012,-.16,1.86,.284),X(e,`trimMetal`,t,.04,.07,.04,-.41,.36,.255),X(e,`trimMetal`,t,.04,.07,.04,-.41,1.72,.255)}function rf(e){let[t,n]=Ud(e,0,.55);return[t,n]}function af(e,t){X(e,`greenMetal`,t,.86,.56,.6,0,.28,0,{collide:!0,tag:`cache`}),X(e,`greenMetal`,t,.92,.065,.66,0,.592,0,{ry:.03}),X(e,`trimMetal`,t,.07,.59,.63,-.3,.3,0),X(e,`trimMetal`,t,.07,.59,.63,.3,.3,0),X(e,`darkMetal`,t,.13,.11,.05,0,.5,.33),X(e,`hazard`,t,.5,.085,.02,0,.3,.307),X(e,`plastic`,t,.14,.14,.02,-.2,.14,.305)}function of(e){let[t,n]=Ud(e,0,.5);return[t,n]}function sf(e,t){X(e,$l(uf(t.x,t.z),.5)?`wood`:`trimMetal`,t,1.38,.075,.7,0,.765,0,{collide:!0,tag:`note-table`}),X(e,`darkMetal`,t,1.25,.07,.05,0,.69,.29);for(let n of[-1,1])for(let r of[-1,1])X(e,`darkMetal`,t,.055,.73,.055,n*.6,.365,r*.25);X(e,`darkMetal`,t,.54,.16,.5,.32,.6,0),X(e,`trimMetal`,t,.2,.025,.03,.32,.6,.26),X(e,`paper`,t,.31,.012,.23,-.2,.81,.04,{ry:.22}),X(e,`paper`,t,.29,.014,.22,-.13,.826,-.02,{ry:-.14}),X(e,`paper`,t,.27,.012,.21,.25,.81,.02,{ry:.08}),Z(e,`trimMetal`,t,.028,.028,.035,10,-.05,.825,-.02),Z(e,`plastic`,t,.025,.025,.14,8,.5,.79,.05,{rz:.12,ry:.3}),Gd(e,t,1.38,.7,0,0,0,.82,`note`)}function cf(e){let[t,n]=Ud(e,0,.04);return[t,.84,n]}function lf(e,t){switch(t.theme){case`intake`:X(e,`darkMetal`,t,.5,.95,.28,0,.475,0,{collide:!0,tag:`echo`}),X(e,`trimMetal`,t,.74,.46,.34,0,1.12,.02),X(e,`darkMetal`,t,.42,.26,.03,-.08,1.14,.2),X(e,`greenMetal`,t,.15,.3,.08,.26,1.1,.18),Wd(e,`rust`,t,.028,.22,1.32,.1,.28,1.16,.25,6),Z(e,`plastic`,t,.025,.025,.06,8,-.08,.92,.2,{rx:Hd});break;case`lab`:Z(e,`darkMetal`,t,.42,.46,.26,14,0,.13,0),Z(e,`glass`,t,.32,.32,1.15,14,0,.83,0),Z(e,`greenMetal`,t,.24,.26,.86,12,0,.72,0),Z(e,`darkMetal`,t,.36,.36,.14,14,0,1.48,0),Z(e,`trimMetal`,t,.345,.345,.05,14,0,1.06,0),X(e,`hazard`,t,.26,.1,.025,0,.2,.43),Gd(e,t,.85,.85,0,0,0,1.6,`echo`);break;case`hydro`:X(e,`wood`,t,1.25,.55,.72,0,.275,0,{collide:!0,tag:`echo`}),X(e,`rubber`,t,1.12,.05,.6,0,.57,0);for(let n=0;n<9;n++){let r=uf(t.x+n*3.7,t.z-n*2.1),i=(r()-.5)*.9,a=(r()-.5)*.42,o=.25+r()*.55;Z(e,`foliage`,t,.012,.025,o,5,i,.6+o/2,a,{rz:(r()-.5)*.7,rx:(r()-.5)*.5}),X(e,`foliage`,t,.16+r()*.1,.02,.09,i+.05,.6+o,a,{ry:r()*2})}Z(e,`trimMetal`,t,.035,.035,1.25,8,.36,1.05,-.1),X(e,`plastic`,t,.2,.12,.08,.36,1.72,-.1);break;case`dorm`:X(e,`darkMetal`,t,1.1,.28,1.95,0,.24,0,{collide:!0,tag:`echo`}),X(e,`fabric`,t,1,.17,1.84,0,.44,0),X(e,`fabric`,t,.78,.13,.42,0,.59,-.6),X(e,`wood`,t,.3,.16,.22,.1,.63,.35,{ry:.25}),Z(e,`trimMetal`,t,.035,.035,.07,8,.31,.65,.39,{rz:Hd}),X(e,`darkMetal`,t,1.06,.42,.06,0,.47,-.95);break;case`chapel`:X(e,`concrete`,t,1.6,.92,.72,0,.46,0,{collide:!0,tag:`echo`}),X(e,`trimMetal`,t,1.68,.06,.8,0,.95,0),X(e,`fabric`,t,1.2,.02,.55,0,.995,.02,{ry:.04});for(let n=0;n<5;n++){let r=-.55+n*.27,i=.24+uf(n,t.x)()*.3;Z(e,`ceramic`,t,.045,.055,i,9,r,1.01+i/2,-.16+n%2*.08),Z(e,`trimMetal`,t,.07,.08,.025,10,r,1.02,-.16+n%2*.08)}break;default:X(e,`darkMetal`,t,.95,.84,.52,0,.42,0,{collide:!0,tag:`echo`}),X(e,`trimMetal`,t,1,.06,.58,0,.87,0),X(e,`greenMetal`,t,.56,.32,.24,-.08,1.07,.02,{ry:.12}),Z(e,`darkMetal`,t,.075,.075,.04,12,-.2,1.09,.155,{rx:Hd,ry:.12}),Z(e,`darkMetal`,t,.05,.05,.04,12,0,1.09,.13,{rx:Hd,ry:.12}),X(e,`plastic`,t,.2,.12,.02,.08,1.16,.15,{ry:.12}),Z(e,`darkMetal`,t,.012,.012,.72,6,.25,1.3,-.12),X(e,`plastic`,t,.22,.26,.18,.3,1.04,.02),Z(e,`darkMetal`,t,.055,.055,.05,12,.3,1.19,.1,{rx:Hd})}}function uf(e,t){let n=(Math.floor(e*97+t*131)^5370206)>>>0;return()=>{n=n+0x6d2b79f5>>>0;let e=n;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}function df(e){let[t,n]=Ud(e,0,.7);return[t,e.theme===`dorm`?1.05:e.theme===`chapel`?1.22:1.15,n]}function ff(e,t){Z(e,`concrete`,t,.62,.72,.22,8,0,.11,0),Z(e,`darkMetal`,t,.42,.52,.78,8,0,.61,0),Z(e,`trimMetal`,t,.5,.5,.07,12,0,1.035,0),Z(e,`darkMetal`,t,.2,.28,.1,12,0,1.12,0);for(let n=0;n<4;n++){let r=Vd/2*n+Vd/4,i=Math.cos(r)*.44,a=Math.sin(r)*.44;Z(e,`trimMetal`,t,.025,.03,.72,6,i,1.42,a),Z(e,`glass`,t,.1,.1,.12,8,i,1.8,a)}X(e,`hazard`,t,.42,.08,.03,0,.53,.485),Gd(e,t,1.25,1.25,0,0,0,1.6,`core`)}function pf(e){let[t,n]=Ud(e,0,.85);return[t,1.25,n]}function mf(e,t,n){let r=t.rooms[t.archiveRoomId],i=Math.max(.1,r.ceiling-2.86),a=qd[r.theme];for(let n of t.archive.doors){let t=Math.sign(n.nx-n.cx),r=Math.sign(n.nz-n.cz),{x:o,z:s}=n;if(t!==0){for(let n of[-1,1])e.addBox(`darkMetal`,.45,2.67,.34,o,1.335,s+n*(J/2-.13),{uv:.6}),e.addBox(`rust`,.5,.42,.36,o-t*.02,.21,s+n*(J/2-.13),{uv:.8});e.addBox(`hazard`,.46,.2,J-.46,o,2.77,s,{uv:.9}),e.addBox(a,.28,i,J,o,2.86+i/2,s,{uv:.4}),e.addBox(`hazard`,.62,.025,J-.34,o,.028,s,{uv:.8})}else{for(let t of[-1,1])e.addBox(`darkMetal`,.34,2.67,.45,o+t*(J/2-.13),1.335,s,{uv:.6}),e.addBox(`rust`,.36,.42,.5,o+t*(J/2-.13),.21,s-r*.02,{uv:.8});e.addBox(`hazard`,J-.46,.2,.46,o,2.77,s,{uv:.9}),e.addBox(a,J,i,.28,o,2.86+i/2,s,{uv:.4}),e.addBox(`hazard`,J-.34,.025,.62,o,.028,s,{uv:.8})}for(let n of[-1,1])if(t!==0){let t=s+n*(J/2-.13);e.addBox(`hazard`,.48,.6,.36,o,.3,t,{uv:1.1})}else{let t=o+n*(J/2-.13);e.addBox(`hazard`,.36,.6,.48,t,.3,s,{uv:1.1})}}let o=t.archive.doors[0];if(o){let e=Math.sin(o.rot),r=Math.cos(o.rot),i=zd([`RESTRICTED ACCESS`,`SEALED ARCHIVE`],{width:512,height:192,sub:`KEYPAD REQUIRED · ${t.meta.siteCode}`,accent:`#ff5145`});n.push(kd(i,1.9,.62,o.x+e*.24,2.95,o.z+r*.24,o.rot))}}function hf(e,t){let n=t.slice();for(let t=n.length-1;t>0;t--){let r=Math.floor(e()*(t+1)),i=n[t];n[t]=n[r],n[r]=i}return n}function gf(e){let{b:t,room:n,rng:r}=e,i=Math.floor(n.wx/J),a=Math.floor(n.wz/J),o=n.w>=7?2:1,s=n.h>=6?2:1,c=[];for(let t of[-o,o])for(let n of[-s,s])e.free(i+t,a+n)&&c.push({x:i+t,z:a+n});if(c.length<2){c.length=0;for(let t of[-1,1])for(let n of[-1,0,1])if(e.free(i+t,a+n)){c.push({x:i+t,z:a+n});break}}if(c.length===0)return!1;let l=n.ceiling;for(let n of c){let i=Iu(n.x,n.z),a=(r()-.5)*.05;e.claim(n.x,n.z),t.addBox(`concrete`,.84,.22,.84,i.x,.11,i.z,{uv:.4,ry:a}),t.addBox(`concrete`,.58,l-.52,.58,i.x,.22+(l-.52)/2,i.z,{uv:.34,ry:a}),t.addBox(`darkMetal`,.66,.14,.66,i.x,1,i.z,{uv:.6}),t.addBox(`hazard`,.665,.24,.665,i.x,1.21,i.z,{uv:.9}),t.addBox(`trimMetal`,.72,.16,.72,i.x,l-.38,i.z,{uv:.6}),t.addBox(`concrete`,.9,.28,.9,i.x,l-.14,i.z,{uv:.4}),r()<.6&&t.addCylinder(`rust`,.035,.035,l,6,i.x+.32,l/2,i.z-.12,{uv:.6}),t.colliders.push({minX:i.x-.36,maxX:i.x+.36,minZ:i.z-.36,maxZ:i.z+.36,minY:0,maxY:l,tag:`pillar`})}return!0}function _f(e){let{b:t,room:n,grid:r,rng:i}=e,a=n.ceiling-.62,o=1.6,s=n.w*J,c=n.h*J,l=Math.max(1,Math.floor((s-.2)/o)),u=Math.max(1,Math.floor((c-.2)/o)),d=(s-l*o)/2,f=(c-u*o)/2,p=n.minX+d,m=n.minZ+f,h=Math.floor(i()*l),g=Math.floor(i()*u),_=qd[n.theme],v=(e,t)=>Y(r,Math.floor(e/J),Math.floor(t/J))===Au.Room;for(let e=0;e<=l;e++)t.addBox(`trimMetal`,.055,.07,u*o,p+e*o,a,m+u*o/2,{uv:.7});for(let e=0;e<=u;e++)t.addBox(`trimMetal`,l*o,.06,.055,p+l*o/2,a-.03,m+e*o,{uv:.7});let y=0;for(let e=0;e<l;e++)for(let n=0;n<u;n++){let r=p+(e+.5)*o,s=m+(n+.5)*o;if(!v(r,s))continue;let c=i();if(e===h&&n===g||c<.18)continue;let l=c>.88?.18+i()*.34:0;t.addBox(_,1.5,.045,1.5,r,a-.07-l,s,{uv:.3}),y++,l>0&&(t.addCylinder(`darkMetal`,.012,.012,.55,5,r-.5,a-.1,s+.3,{uv:.6}),t.addCylinder(`darkMetal`,.012,.012,.4,5,r+.52,a-.06,s-.35,{uv:.6}))}if(y===0)return!1;let b=p+(Math.min(h,l-1)+.5)*o,x=m+(Math.min(g,u-1)+.5)*o;t.addBox(`rubber`,1.54,a+.5-.1,1.54,b,(a+n.ceiling)/2+.08,x,{uv:.4}),t.addCylinder(`rust`,.03,.03,1.25,6,b+.4,a-.5,x-.3,{uv:.6,rz:.22}),t.addBox(`darkMetal`,.5,.1,.14,b+.52,a-1.14,x-.42,{uv:.6,ry:.4});for(let e=0;e<3;e++){let e=n.minX+.6+i()*(s-1.2),r=n.minZ+.6+i()*(c-1.2);v(e,r)&&t.addCylinder(`rubber`,.014,.014,.64,5,e,a+.32,r,{uv:.6})}return!0}function vf(e){let{b:t,room:n,grid:r,rng:i}=e,a=0;for(let e=n.z;e<n.z+n.h;e++)for(let i=n.x;i<n.x+n.w;i++){if(Y(r,i,e)!==Au.Room)continue;let n=Iu(i,e);t.addBox(`glass`,J-.04,.03,J-.04,n.x,.075,n.z,{uv:.3}),a++}if(a===0)return!1;for(let e=0;e<14;e++){let e=n.minX+.4+i()*(n.w*J-.8),a=n.minZ+.4+i()*(n.h*J-.8);if(Y(r,Math.floor(e/3.2),Math.floor(a/3.2))!==Au.Room)continue;let o=i()<.5?`rubber`:`trimMetal`;t.addBox(o,.35+i()*.9,.012,.25+i()*.5,e,.096,a,{ry:i()*Vd,uv:.4})}let o=Math.floor(n.wx/J),s=Math.floor(n.wz/J),c=null;for(let t of[1,-1,2,-2]){for(let n of[1,-1,0,2,-2])if(e.free(o+t,s+n)){c={x:o+t,z:s+n};break}if(c)break}if(c){e.claim(c.x,c.z);let r=Iu(c.x,c.z),i=n.ceiling;t.addBox(`greenMetal`,.62,.72,.56,r.x,.42,r.z,{uv:.5}),t.addBox(`rust`,.5,.06,.46,r.x,.8,r.z,{uv:.7}),t.addCylinder(`rust`,.075,.075,i-.5,8,r.x+.1,.8+(i-.5)/2,r.z-.14,{uv:.6}),t.addCylinder(`darkMetal`,.11,.11,.09,10,r.x+.1,1.35,r.z-.14,{uv:.7}),t.addBox(`hazard`,.36,.16,.02,r.x-.05,.5,r.z+.29,{uv:.9}),t.colliders.push({minX:r.x-.36,maxX:r.x+.36,minZ:r.z-.33,maxZ:r.z+.33,minY:0,maxY:.9,tag:`pump`})}for(let e=0;e<2;e++){let e=Lu(n).filter(e=>Y(r,e.x,e.z)===Au.Room&&Math.floor(i()*5)===0)[0];if(!e)continue;let a=Iu(e.x,e.z),o=i()*Vd;for(let e=0;e<5;e++)t.addBox(`wood`,1.15,.035,.16,a.x,.12,a.z+(e-2)*.22,{ry:o,uv:.5});for(let e=0;e<3;e++)t.addBox(`wood`,.12,.05,1.02,a.x+(e-1)*.45,.16,a.z,{ry:o,uv:.5})}return!0}function yf(e){let{b:t,room:n,rng:r}=e,i=n.ceiling-1.42;if(i<2.6)return!1;let a=n.w>=n.h,o=a?n.wx:n.wz,s=(a?n.wz:n.wx)+(r()-.5)*1.1,c=(a?n.w:n.h)*J-.7,l=1.25,u=(e,n,r,i,o,s,c,l={})=>{a?t.addBox(e,n,r,i,o,s,c,{uv:l.uv??.6}):t.addBox(e,i,r,n,c,s,o,{uv:l.uv??.6})},d=(e,n,r,i,o,s,c,l)=>{a?t.addBeam(e,n,r,i,o,s,c,l,6):t.addBeam(e,n,o,i,r,l,c,s,6)};u(`darkMetal`,c,.18,.1,o,i,s-l/2,{uv:.6}),u(`darkMetal`,c,.18,.1,o,i,s+l/2,{uv:.6}),u(`trimMetal`,c,.07,l,o,i+.11,s,{uv:.45});for(let e=-4;e<=4;e++)u(`darkMetal`,.055,.03,1.15,o+e/4.4*(c/2),i+.16,s,{uv:.7});u(`hazard`,c,.05,.12,o,i+.13,s-l/2+.06,{uv:1}),u(`hazard`,c,.05,.12,o,i+.13,s+l/2-.06,{uv:1});for(let e of[-1,1]){let t=s+e*(l/2-.02);u(`trimMetal`,c,.055,.055,o,i+1.16,t,{uv:.6}),u(`trimMetal`,c,.045,.045,o,i+.64,t,{uv:.6});for(let e=0;e<=6;e++)u(`trimMetal`,.055,1.06,.055,o-c/2+e/6*c,i+.64,t,{uv:.6})}for(let e of[-.36,.36])for(let r of[-1,1]){let u=n.ceiling-i-.12,d=s+r*l/2;a?t.addCylinder(`rust`,.022,.022,u,5,o+e*c,i+.14+u/2,d,{uv:.6}):t.addCylinder(`rust`,.022,.022,u,5,d,i+.14+u/2,o+e*c,{uv:.6})}let f=o+c/2-.35,p=s+l/2-.12,m=i+.1;for(let e of[-.22,.22])a?t.addCylinder(`rust`,.026,.026,m,6,f,m/2+.06,p+e,{uv:.6}):t.addCylinder(`rust`,.026,.026,m,6,p+e,m/2+.06,f,{uv:.6});for(let e=.36;e<m-.1;e+=.32)u(`trimMetal`,.04,.035,.44,f,e,p,{uv:.7});return d(`hazard`,.018,o-c/2,i+.2,s,o-c/2,i+.2,s+l/2),!0}function bf(e){let{b:t,room:n,rng:r}=e,i=n.w>=n.h,a=(i?n.w:n.h)*J,o=(i?n.h:n.w)*J,s=Math.min(4.3,a-1.7);if(s<2.4)return!1;let c=1.16,l=i?n.wx:n.wz,u=i?n.wz:n.wx,d=o>=3*3.2-.2?[-1.02,1.02]:[0,-.85,.85],f=null;for(let t of hf(r,[1,-1])){for(let n of d){let r=t>0?l-a/2+.4:l+a/2-.4,o=[],c=!0,d=Math.ceil((s+.4)/J)+1;for(let a=0;a<=d;a++){let l=r+t*Math.min(s,a*J+.4),d=i?l:u+n,f=i?u+n:l,p=Math.floor(d/J),m=Math.floor(f/J);if(!e.free(p,m)){c=!1;break}o.push({x:p,z:m})}if(c){f={start:r,lane:n,dir:t};for(let t of o)e.claim(t.x,t.z);break}}if(f)break}if(!f)return!1;let{start:p,lane:m,dir:h}=f,g=u+m,_=(e,n,r,a,o,s,c,l={})=>{i?t.addBox(e,n,r,a,o,s,c,{uv:l.uv??.6}):t.addBox(e,a,r,n,c,s,o,{uv:l.uv??.6})},v=s/11,y=2.55;for(let e of[-.61,.61]){let n=g+e,r=p,a=p+h*s;i?t.addBeam(`darkMetal`,.075,r,.08,n,a,2.5999999999999996,n,6):t.addBeam(`darkMetal`,.075,n,.08,r,n,2.5999999999999996,a,6)}for(let e=0;e<11;e++){let t=p+h*(e+.5)*v,n=(e+1)*.2318181818181818;if(_(`trimMetal`,v+.05,.05,c,t,n,g,{uv:.5}),_(e%2==0?`hazard`:`darkMetal`,.04,.04,c,t+h*(v/2-.03),n-.045,g,{uv:.9}),e%2==0)for(let e of[-.58+.05,c/2-.05])_(`darkMetal`,.06,.98,.06,t,n+.5,g+e,{uv:.6})}for(let e of[-.58+.05,c/2-.05]){let n=g+e,r=p+h*.16,a=p+h*s;_(`trimMetal`,.075,1.12,.075,r,.6,n,{uv:.6});for(let e of[.98,.52])i?t.addBeam(`trimMetal`,.032,r,1.16+e-.5,n,a,y+e,n,6):t.addBeam(`trimMetal`,.032,n,1.16+e-.5,r,n,y+e,a,6)}_(`hazard`,.1,.05,c,p+h*.12,.06,g,{uv:1});let b=1.55,x=p+h*(s+b/2-.06),S=p+h*(s+b);_(`trimMetal`,b,.07,1.2799999999999998,x,y,g,{uv:.45}),_(`hazard`,b,.06,1.3199999999999998,x,2.4949999999999997,g,{uv:.9});for(let e of[-.675,b/2-.1])for(let t of[-.58,c/2])_(`rust`,.07,y,.07,x+h*e,y/2,g+t,{uv:.6});for(let e of[-.58+.02,c/2-.02]){let n=g+e,r=p+h*s;for(let e of[.5,1])i?t.addBeam(`trimMetal`,.03,r,y+e,n,S,y+e,n,6):t.addBeam(`trimMetal`,.03,n,y+e,r,n,y+e,S,6);_(`trimMetal`,.06,1.05,.06,S-h*.04,3.07,n,{uv:.6}),_(`trimMetal`,.06,1.05,.06,x,3.07,n,{uv:.6})}for(let e of[.5,1])_(`trimMetal`,.055,.055,1.22,S,y+e,g,{uv:.6});let C=n.ceiling;_(`rubber`,1.15,.06,.95,x,C-.05,g,{uv:.4});for(let e of[-1,1])_(`trimMetal`,1.3,.14,.09,x,C-.12,g+e*.52,{uv:.6});for(let e of[-1,1])_(`trimMetal`,.09,.14,1.1,x+e*.62,C-.12,g,{uv:.6});let w=C-.2,T=w-y;for(let e of[-.21,.21])_(`trimMetal`,.035,T,.035,x-h*.36,y+T/2+.03,g+e,{uv:.6});for(let e=2.9099999999999997;e<w-.08;e+=.32)_(`trimMetal`,.04,.035,.46,x-h*.36,e,g,{uv:.7});let E=Math.min(p,S)-.15,D=Math.max(p,S)+.15,O=g-c/2-.08,k=g+c/2+.08;return i?t.colliders.push({minX:E,maxX:D,minZ:O,maxZ:k,minY:0,maxY:1.2,tag:`stairwell`}):t.colliders.push({minX:O,maxX:k,minZ:E,maxZ:D,minY:0,maxY:1.2,tag:`stairwell`}),!0}function xf(e){let{b:t,room:n,rng:r}=e;Math.floor(n.wx/J),Math.floor(n.wz/J);let i=null;for(let[t,a]of hf(r,[[-1,-1],[1,-1],[-1,1],[1,1]])){for(let r of[0,1]){let o=t<0?n.x+r:n.x+n.w-1-r,s=a<0?n.z+r:n.z+n.h-1-r;if(e.free(o,s)){i={x:o,z:s,sx:t,sz:a};break}}if(i)break}if(!i)return!1;e.claim(i.x,i.z);let a=Iu(i.x,i.z),o=i.sx<0?1:-1,s=i.sz<0?1:-1,c=i.sx<0?n.minX:n.maxX,l=i.sz<0?n.minZ:n.maxZ,u=a.x+o*.62,d=a.z+s*.62;t.addBox(`rubber`,.22,2.55,2.5,c-i.sx*.02,1.32,a.z+s*.2,{uv:.3}),t.addBox(`rubber`,2.3,2.35,.22,a.x+o*.2,1.42,l-i.sz*.02,{uv:.3});for(let e=0;e<9;e++){let e=(r()-.5)*2.5,n=.3+r()*2.7;r()<.5?t.addBox(r()<.5?`concrete`:`plaster`,.34,.28+r()*.3,.34,c-i.sx*.12,n,a.z+s*.2+e,{ry:r()*.8,uv:.4}):t.addBox(r()<.5?`concrete`:`plaster`,.3+r()*.34,.3+r()*.26,.34,a.x+o*.2+e,n,l-i.sz*.12,{ry:r()*.8,uv:.4})}t.addBox(`plaster`,2.5,.016,2,u,.018,d,{ry:.3,uv:.35}),t.addBox(`plaster`,1.3,.014,1.6,a.x-o*.5,.02,a.z-s*.35,{ry:-.5,uv:.35});for(let e=0;e<18;e++){let n=e<11?0:1,i=.28+r()*.46,a=(r()-.5)*1.9*(n?.62:1),o=(r()-.5)*1.7*(n?.62:1),s=e%4==0?`rust`:e%5==0?`plaster`:`concrete`;t.addBox(s,i*1.3,i*.7,i,u+a,i*.34+n*.42,d+o,{ry:r()*Vd,uv:.45})}t.addBox(`concrete`,1.5,.12,.95,u-o*.25,.72,d-s*.2,{ry:.55,uv:.4}),t.addBox(`concrete`,1.1,.1,.7,u+o*.15,.98,d-s*.1,{ry:1.15,uv:.4});for(let e=0;e<6;e++){let e=u+(r()-.5)*1.2,n=d+(r()-.5)*1.1,i=o*(.35+r()*.55)+(r()-.5)*.4,a=s*(.35+r()*.55)+(r()-.5)*.4;t.addBeam(`rust`,.022,e,.45+r()*.5,n,e+i,1.2+r()*.9,n+a,5)}for(let e=0;e<4;e++){let n=1.2+r()*1.4;e%2==0?t.addBeam(`rust`,.02,c,n,a.z+s*.2+(r()-.5)*1.4,c-i.sx*(.6+r()*.5),n+(r()-.3)*.7,a.z+s*.2+(r()-.5)*1.6,5):t.addBeam(`rust`,.02,a.x+o*.2+(r()-.5)*1.4,n,l,a.x+o*.2+(r()-.5)*1.6,n+(r()-.3)*.7,l-i.sz*(.6+r()*.5),5)}return t.colliders.push({minX:u-1.05,maxX:u+1.05,minZ:d-1,maxZ:d+1,minY:0,maxY:1.05,tag:`rubble`}),!0}function Sf(e){let{b:t,room:n,grid:r,rng:i,labels:a}=e,o=[{dx:0,dz:-1,side:`n`},{dx:1,dz:0,side:`e`},{dx:0,dz:1,side:`s`},{dx:-1,dz:0,side:`w`}],s=[];for(let t=n.z;t<n.z+n.h;t++)for(let i=n.x;i<n.x+n.w;i++)if(e.free(i,t))for(let e of o)Y(r,i+e.dx,t+e.dz)===Au.Void&&s.push({x:i,z:t,side:e.side});if(s.length===0)return!1;let c=Zl(i,s);e.claim(c.x,c.z);let l=Kd(n,c,c.side,.14);X(t,`rubber`,l,1.62,2.62,.05,0,1.31,.015,{uv:.3});for(let e of[-1,1])X(t,`darkMetal`,l,.17,2.66,.3,e*.9,1.33,.08,{uv:.6});X(t,`darkMetal`,l,2,.19,.3,0,2.72,.08,{uv:.6}),X(t,`rust`,l,1.86,.3,.1,0,.17,.1,{uv:.8});let u=.05+(i()-.5)*.35,d=1.1+i()*.55;for(let e=0;e<14;e++){let n=.36+e*.155;for(let r=0;r<5;r++){let a=-.68+r*.34+(e%2==0?-.06:.08);a<-.8||a>.8||((a-u)/.46)**2+((n-d)/.62)**2<1&&i()<.82||i()<.06||X(t,i()<.7?`rust`:i()<.5?`concrete`:`wood`,l,.315,.133,.15,a+(i()-.5)*.025,n,.1+i()*.04,{ry:(i()-.5)*.04,uv:.7})}}for(let e=0;e<6;e++){let n=(i()-.5)*1.5,r=.35+i()*.55;X(t,e%2==0?`rust`:`concrete`,l,.16,.09,.14,n,.055,r,{ry:i()*Vd,uv:.6})}X(t,`plaster`,l,1.7,.012,.7,0,.03,.42,{uv:.35}),X(t,`wood`,l,2.05,.2,.055,.02,1,.24,{ry:.09,uv:.55}),X(t,`wood`,l,2,.18,.05,-.03,1.36,.25,{ry:-.14,uv:.55}),X(t,`wood`,l,1.7,.17,.05,.04,.68,.24,{ry:.2,uv:.55}),X(t,`hazard`,l,1.9,.12,.02,0,1.88,.2,{ry:-.07,uv:1});let f=zd([`NO EXIT`,`SEALED 1998`],{width:512,height:192,sub:`STRUCTURAL FAILURE · ${ou.deadend}`,accent:`#ff5145`}),[p,m]=Ud(l,0,.22);return a.push(kd(f,1.25,.47,p,2.55,m,l.rot)),!0}var Cf={pillars:gf,suspended:_f,flooded:vf,catwalk:yf,stairwell:bf,collapsed:xf,deadend:Sf},wf=(e,t,n,r=0,i=0,a=!0)=>{let o=n()<.35?`fabric`:`plastic`;X(e,o,t,.52,.07,.5,r,.47,i),X(e,o,t,.52,.56,.065,r,.77,i-.225),X(e,`darkMetal`,t,.07,.46,.07,r-.21,.23,i-.2),X(e,`darkMetal`,t,.07,.46,.07,r+.21,.23,i-.2),X(e,`darkMetal`,t,.07,.46,.07,r-.21,.23,i+.2),X(e,`darkMetal`,t,.07,.46,.07,r+.21,.23,i+.2),a&&Gd(e,t,.58,.56,r,i,0,1,`chair`)},Tf={intake:[(e,t)=>{for(let n=-1;n<=1;n++)wf(e,t,uf(t.x+n,t.z),n*.64,0,!1);X(e,`trimMetal`,t,2,.06,.08,0,.39,-.2),Gd(e,t,2,.62,0,0,0,.95,`chairs`)},(e,t)=>{X(e,`wood`,t,2.15,.98,.68,0,.49,0,{collide:!0,tag:`desk`}),X(e,`trimMetal`,t,2.25,.07,.78,0,1,0),X(e,`plastic`,t,.48,.4,.42,-.52,1.235,-.02,{ry:.08}),X(e,`darkMetal`,t,.36,.28,.025,-.52,1.235,.2,{ry:.08}),X(e,`paper`,t,.32,.02,.24,.24,1.045,.05,{ry:-.2}),X(e,`plastic`,t,.5,.03,.19,.42,1.045,-.15,{ry:.08}),X(e,`greenMetal`,t,.18,.26,.12,.86,1.16,.06),Z(e,`ceramic`,t,.045,.05,.1,10,.22,1.1,.19)},(e,t)=>{for(let n=0;n<2;n++){let r=(n-.5)*.64;X(e,`greenMetal`,t,.58,1.38,.56,r,.69,0,{collide:n===0,tag:`cabinet`});for(let n=0;n<3;n++)X(e,`trimMetal`,t,.5,.39,.025,r,.27+n*.44,.292),X(e,`darkMetal`,t,.18,.035,.04,r,.36+n*.44,.315);X(e,`paper`,t,.2,.1,.012,r+.08,1.08,.312)}Gd(e,t,1.24,.58,0,0,0,1.45,`cabinets`)},(e,t,n)=>{Z(e,`ceramic`,t,.25,.19,.44,10,0,.22,0,{collide:!0}),Z(e,`rubber`,t,.21,.2,.04,10,0,.44,0);for(let r=0;r<6;r++){let i=r*1.2+n(),a=.5+n()*.5;Wd(e,`wood`,t,.018,0,.44,0,Math.cos(i)*.12,.5+a*.5,Math.sin(i)*.12,5),X(e,`foliage`,t,.11,.02,.26,Math.cos(i)*.2,.5+a*.85,Math.sin(i)*.2,{ry:i})}},(e,t,n)=>{wf(e,t,n,-.42,.08,!1),wf(e,t,n,.44,-.06,!1),X(e,`paper`,t,.3,.012,.22,.02,.03,.22,{ry:.4}),X(e,`paper`,t,.28,.012,.2,-.15,.03,.55,{ry:-.3})},(e,t)=>{X(e,`plastic`,t,.44,.9,.42,0,.45,0,{collide:!0}),Z(e,`glass`,t,.21,.22,.5,12,0,1.16,0),Z(e,`darkMetal`,t,.16,.16,.06,10,0,.92,0),X(e,`plastic`,t,.28,.1,.06,0,.84,.23)}],lab:[(e,t)=>{X(e,`trimMetal`,t,2,.07,.72,0,.56,0),X(e,`fabric`,t,1.9,.14,.66,0,.67,0),X(e,`fabric`,t,.5,.11,.42,-.6,.8,0,{ry:.1});for(let n of[-1,1]){for(let r of[-1,1])X(e,`darkMetal`,t,.055,.5,.055,n*.82,.27,r*.25),Z(e,`rubber`,t,.075,.075,.05,10,n*.82,.075,r*.25,{rz:Hd});X(e,`trimMetal`,t,.035,.04,.66,n*.5,.84,0),X(e,`trimMetal`,t,.045,.24,.045,n*.94,.68,0)}X(e,`hazard`,t,2.02,.12,.03,0,.56,.37),Gd(e,t,2.02,.76,0,0,0,.9,`gurney`)},(e,t,n)=>{Z(e,`darkMetal`,t,.5,.56,.34,16,0,.17,0),Z(e,`trimMetal`,t,.45,.45,.08,16,0,.4,0),Z(e,`glass`,t,.4,.4,1.36,16,0,1.12,0),Z(e,`greenMetal`,t,.33,.35,1.08,12,0,1,0),Z(e,`darkMetal`,t,.46,.46,.17,16,0,1.86,0),Z(e,`hazard`,t,.415,.415,.07,16,0,2,0);for(let n=0;n<3;n++){let r=.72+n*.4;X(e,`trimMetal`,t,.94,.035,.045,0,r,0),X(e,`trimMetal`,t,.045,.035,.94,0,r,0)}for(let r=0;r<5;r++)Z(e,`glass`,t,.02+n()*.02,.02,.03,6,(n()-.5)*.36,.65+n()*.9,(n()-.5)*.36);X(e,`hazard`,t,.3,.13,.025,0,.19,.52),Gd(e,t,1,1,0,0,0,2.05,`tank`)},(e,t)=>{X(e,`trimMetal`,t,2.1,.08,.72,0,.9,0),X(e,`ceramic`,t,2,.035,.65,0,.955,0);for(let n of[-1,1])for(let r of[-1,1])X(e,`darkMetal`,t,.06,.88,.06,n*.93,.44,r*.27);X(e,`greenMetal`,t,.85,.5,.52,-.38,.62,0,{collide:!0,tag:`bench`});for(let n=0;n<4;n++){let r=-.2+n*.26;Z(e,`glass`,t,.055,.065,.24+n%2*.1,9,r,1.09+n%2*.05,-.08),Z(e,`greenMetal`,t,.045,.055,.06,9,r,.995,-.08)}Z(e,`trimMetal`,t,.03,.03,.6,6,.8,1.25,.2),X(e,`plastic`,t,.44,.28,.34,.55,1.1,-.05,{ry:-.12}),X(e,`paper`,t,.32,.012,.24,.25,.98,.17,{ry:.2}),Gd(e,t,2.12,.75,0,0,0,1.05,`bench`)},(e,t)=>{for(let n of[-1,1])X(e,`trimMetal`,t,.07,2.55,.07,+n,1.275,0);X(e,`trimMetal`,t,2.08,.07,.07,0,2.52,0);for(let n=0;n<7;n++){let r=-.84+n*.28,i=1.9+n*37%5*.07;X(e,`fabric`,t,.25,i,.035,r,2.47-i/2,0,{ry:(n%3-1)*.08})}Gd(e,t,2.1,.24,0,0,0,2.5,`curtain`)},(e,t)=>{Z(e,`trimMetal`,t,.02,.02,1.8,6,-.2,.96,0);for(let n=0;n<4;n++){let r=n*Vd/2;Wd(e,`trimMetal`,t,.018,-.2,.1,0,-.2+Math.cos(r)*.28,.04,Math.sin(r)*.28,5)}X(e,`glass`,t,.15,.28,.1,-.05,1.72,.04,{ry:.2}),Wd(e,`plastic`,t,.008,-.2,1.85,0,-.05,1.5,.04,5),Wd(e,`plastic`,t,.008,-.05,1.5,0,-.3,1.02,.05,5),Z(e,`hazard`,t,.24,.2,.62,12,.3,.31,.02,{collide:!0}),Z(e,`darkMetal`,t,.27,.27,.06,12,.3,.64,.02),Gd(e,t,.7,.56,.12,0,0,1,`iv`)}],hydro:[(e,t,n)=>{X(e,`wood`,t,2.25,.5,.82,0,.25,0,{collide:!0,tag:`planter`}),X(e,`rubber`,t,2.08,.05,.68,0,.525,0);for(let n of[-.95,.95])X(e,`trimMetal`,t,.07,.56,.88,n,.28,0);for(let r=0;r<11;r++){let i=-.92+r*.185+(n()-.5)*.06,a=(n()-.5)*.44,o=.28+n()*.62;Z(e,`foliage`,t,.01,.022,o,5,i,.55+o/2,a,{rz:(n()-.5)*.75,rx:(n()-.5)*.5}),X(e,`foliage`,t,.18+n()*.14,.022,.1+n()*.08,i+(n()-.5)*.1,.55+o,a,{ry:n()*2.4}),r%3==0&&X(e,`foliage`,t,.16,.02,.11,i-.08,.72+o*.55,a+.06,{ry:n()*3})}Z(e,`rust`,t,.035,.035,2.1,6,0,.64,-.44,{rz:Hd}),Gd(e,t,2.3,.88,0,0,0,1.3,`bed`)},(e,t)=>{X(e,`rust`,t,1.7,.52,.72,0,.26,0,{collide:!0,tag:`trough`}),X(e,`glass`,t,1.55,.02,.58,0,.522,0),X(e,`trimMetal`,t,1.78,.06,.8,0,.55,0),Z(e,`rust`,t,.06,.06,.95,8,.78,.98,-.24),Z(e,`trimMetal`,t,.075,.075,.1,8,.78,.62,-.24),Z(e,`trimMetal`,t,.07,.07,.06,12,.78,1.2,-.24,{rx:Hd});for(let n=0;n<4;n++)X(e,`foliage`,t,.2,.02,.12,-.6+n*.4,.6,.34,{ry:n*.7})},(e,t,n,r)=>{for(let i=0;i<7;i++){let i=(n()-.5)*1.8,a=(n()-.5)*.5,o=.8+n()*Math.max(.8,r-1.6);Wd(e,`foliage`,t,.022,i,r-.05,a-.2,i+(n()-.5)*.4,r-o,a+(n()-.5)*.3,5),X(e,`foliage`,t,.14,.02,.2,i*.9,r-o,a,{ry:n()*3})}X(e,`rust`,t,1.7,.06,.08,0,r-.28,-.22)},(e,t)=>{X(e,`trimMetal`,t,1.05,.42,.62,0,.35,0,{collide:!0,tag:`cart`}),X(e,`fabric`,t,.45,.28,.45,-.2,.7,0,{ry:.1}),X(e,`fabric`,t,.4,.24,.42,.24,.68,.04,{ry:-.2}),Z(e,`rubber`,t,.24,.24,.1,12,0,.24,.3,{rz:Hd}),Wd(e,`trimMetal`,t,.025,-.35,.5,-.1,.72,.92,.18,5),Wd(e,`trimMetal`,t,.025,.3,.5,-.1,.72,.92,.18,5)}],dorm:[(e,t)=>{for(let n of[-1,1]){for(let r of[-1,1])X(e,`darkMetal`,t,.07,1.9,.07,+n,.95,r*.44);X(e,`darkMetal`,t,.06,.06,.94,+n,1.72,0),X(e,`darkMetal`,t,.06,.06,.94,+n,.36,0)}for(let n of[.42,1.32])X(e,`darkMetal`,t,2.04,.07,.92,0,n-.12,0),X(e,`fabric`,t,1.92,.16,.82,0,n,0),X(e,`fabric`,t,.48,.13,.55,-.66,n+.12,.02,{ry:.12}),X(e,`fabric`,t,1.15,.05,.8,.35,n+.1,.02,{ry:-.04});for(let n=0;n<4;n++)X(e,`trimMetal`,t,.045,.04,.7,1.08,.55+n*.28,0);Gd(e,t,2.15,1,0,0,0,1.95,`bunk`)},(e,t)=>{for(let n=0;n<2;n++){let r=(n-.5)*.96;X(e,`wood`,t,.9,.46,.52,r,.23,0,{collide:n===0,tag:`locker`}),X(e,`wood`,t,.94,.06,.56,r,.48,0,{ry:.02}),X(e,`darkMetal`,t,.08,.5,.56,r-.28,.26,0),X(e,`darkMetal`,t,.08,.5,.56,r+.28,.26,0),X(e,`trimMetal`,t,.12,.11,.04,r,.42,.3)}Gd(e,t,1.9,.56,0,0,0,.7,`footlockers`)},(e,t,n)=>{X(e,`wood`,t,.8,.06,.62,0,.58,0,{collide:!0,tag:`desk`});for(let n of[-1,1])for(let r of[-1,1])X(e,`darkMetal`,t,.055,.56,.055,n*.33,.28,r*.24);X(e,`plastic`,t,.28,.18,.24,-.14,.7,.02,{ry:.1}),Z(e,`ceramic`,t,.06,.05,.12,9,.22,.67,.1),X(e,`paper`,t,.26,.012,.2,.14,.612,-.14,{ry:.2}),$l(n,.7)&&wf(e,t,n,0,.62,!0)},(e,t)=>{X(e,`trimMetal`,t,.05,2.6,.05,-.9,1.3,0),X(e,`trimMetal`,t,.05,2.6,.05,.9,1.3,0),X(e,`trimMetal`,t,1.86,.05,.05,0,2.58,0),X(e,`fabric`,t,1.15,1.8,.025,-.3,1.67,0,{ry:.03}),X(e,`fabric`,t,.54,1.6,.025,.56,1.77,0,{ry:-.06}),Gd(e,t,1.85,.18,0,0,0,2.5,`sheet`)}],chapel:[(e,t)=>{for(let n=0;n<2;n++){let r=n===0?0:1.15;X(e,`wood`,t,2.15,.08,.44,0,.46,r,{collide:n===0,tag:`pew`}),X(e,`wood`,t,2.15,.62,.07,0,.82,r-.24);for(let n of[-.95,.95])X(e,`wood`,t,.09,1.06,.5,n,.53,r-.02);X(e,`wood`,t,2.12,.08,.14,0,.3,r+.2)}Gd(e,t,2.2,1.72,0,.55,0,1.15,`pews`)},(e,t)=>{X(e,`wood`,t,1.5,2.1,.38,0,1.05,0,{collide:!0,tag:`bookcase`}),X(e,`darkMetal`,t,1.38,1.96,.04,0,1.05,.18);for(let n=0;n<5;n++){let r=.28+n*.38;X(e,`wood`,t,1.46,.045,.42,0,r,.01);for(let i=0;i<8;i++){let a=-.56+i*.16+(n*3+i)%2*.02,o=.2+(n*7+i*5)%4*.035;X(e,(n+i)%3==0?`paper`:(n+i)%3==1?`fabric`:`wood`,t,.1,o,.22,a,r+.03+o/2,.04)}}},(e,t)=>{X(e,`darkMetal`,t,.9,.08,.42,0,.62,0,{collide:!0,tag:`rack`});for(let n of[-.36,.36])X(e,`darkMetal`,t,.06,.6,.3,n,.3,0);for(let n=0;n<6;n++){let r=-.34+n*.135,i=.12+n*5%3*.08;Z(e,`ceramic`,t,.03,.038,i,8,r,.68+i/2,n%2*.08-.04),Z(e,`trimMetal`,t,.05,.055,.02,8,r,.665,n%2*.08-.04)}},(e,t,n)=>{X(e,`wood`,t,1.8,.12,.34,0,.24,0,{collide:!0,tag:`kneeler`});for(let n of[-.75,.75])X(e,`wood`,t,.1,.55,.38,n,.28,0);X(e,`fabric`,t,1.6,.06,.3,0,.33,0),$l(n,.5)&&X(e,`fabric`,t,1.2,.02,.9,.2,.03,.65,{ry:.1})}],utility:[(e,t)=>{X(e,`darkMetal`,t,1.85,.26,.86,0,.13,0,{collide:!0,tag:`generator`}),X(e,`greenMetal`,t,1.75,.94,.78,0,.73,0),X(e,`darkMetal`,t,1.85,.08,.88,0,1.24,0),X(e,`hazard`,t,1.76,.14,.8,0,.32,0);for(let n=0;n<4;n++)X(e,`trimMetal`,t,.05,.55,.03,-.6+n*.4,.82,.4);Z(e,`plastic`,t,.2,.2,.06,12,.62,.84,.42,{rx:Hd}),Z(e,`darkMetal`,t,.08,.08,.03,10,.62,.84,.46,{rx:Hd}),Z(e,`rust`,t,.075,.075,.9,8,-.65,1.6,-.12),Z(e,`rust`,t,.075,.075,.3,8,-.82,2.15,-.12,{rz:Hd}),Gd(e,t,1.9,.9,0,0,0,1.3,`generator`)},(e,t)=>{for(let n=0;n<2;n++){let r=(n-.5)*.74;Z(e,n===0?`rust`:`greenMetal`,t,.34,.34,.96,14,r,.48,0,{collide:n===0});for(let n of[.26,.72])Z(e,`darkMetal`,t,.355,.355,.055,14,r,n,0);Z(e,`hazard`,t,.345,.345,.13,14,r,.5,0)}Gd(e,t,1.45,.74,0,0,0,1,`barrels`)},(e,t)=>{X(e,`trimMetal`,t,1.3,1.75,.8,0,.875,0,{collide:!0,tag:`pump`}),Z(e,`rust`,t,.3,.3,.2,12,0,1.86,0),Z(e,`rust`,t,.09,.09,.9,8,-.4,2.32,-.1),Z(e,`rust`,t,.09,.09,.5,8,-.2,2.64,-.1,{rz:Hd}),X(e,`hazard`,t,.42,.3,.025,.36,1.34,.415);let n=new ua(.25,.045,8,18),[r,i]=Ud(t,-.26,.46);e.addGeometry(`rust`,n,r,.95,i,t.rot),Z(e,`darkMetal`,t,.06,.06,.14,8,-.26,.95,.42,{rx:Hd}),Gd(e,t,1.36,.86,0,0,0,1.9,`pump`)},(e,t)=>{for(let n=0;n<2;n++){let r=(n-.5)*.72;X(e,`greenMetal`,t,.66,1.7,.46,r,1.05,0,{collide:n===0,tag:`switchgear`}),X(e,`trimMetal`,t,.55,1.5,.03,r,1.05,.24),X(e,`hazard`,t,.3,.22,.025,r,1.55,.262),Z(e,`plastic`,t,.055,.055,.05,10,r,1.1,.27,{rx:Hd}),Z(e,`rust`,t,.05,.05,.7,6,r+.16,2.22,-.06)}X(e,`rust`,t,2.2,.07,.22,0,2.6,-.1),Gd(e,t,1.45,.5,0,0,0,1.95,`switchgear`)},(e,t)=>{X(e,`wood`,t,.9,.6,.7,-.32,.3,0,{collide:!0,tag:`crates`}),X(e,`wood`,t,.74,.5,.62,.5,.25,.02,{ry:.12}),X(e,`wood`,t,.68,.46,.58,-.3,.84,.02,{ry:-.1}),X(e,`hazard`,t,.92,.1,.72,-.32,.42,0),Gd(e,t,1.65,.76,.08,0,0,1.15,`crates`)}]},Ef={intake:{lines:[`NOTICE`,`SURVEY TEAM ONLY`],sub:`AUTHORISED PERSONNEL · MERIDIAN`,accent:`#ffa34d`},lab:{lines:[`BIOHAZARD`,`CONTAINMENT 3`],sub:`REPORT EVERY RETURN`,accent:`#8cf3ff`},hydro:{lines:[`HYDROPONICS`,`KEEP DOORS SEALED`],sub:`NUTRIENT CYCLE · NIGHT`,accent:`#ffa34d`},dorm:{lines:[`QUIET HOURS`,`22:00 — 06:00`],sub:`DO NOT ANSWER THE INTERCOM`,accent:`#ece6d6`},chapel:{lines:[`REMEMBER`,`THE ONES WHO RETURNED`],sub:`ANNEX FELLOWSHIP`,accent:`#ffa34d`},utility:{lines:[`DANGER`,`HIGH VOLTAGE`],sub:`BUS 01 · 440V · LOCKOUT FIRST`,accent:`#ff5145`}};function Df(e,t,n,r,i=.065){let a=Ef[n],o=zd(a.lines,{width:512,height:384,sub:a.sub,accent:a.accent,bg:n===`chapel`?`#1b130d`:`#0e1514`}),s=t.x+Math.sin(t.rot)*i,c=t.z+Math.cos(t.rot)*i;r.push(kd(o,1.12,.84,s,2.22,c,t.rot))}function Of(e,t,n,r){let i=t.grid,a=new Set(t.reserved),o=Mu(t.rooms);for(let e of t.archive.doors)a.add(`${e.nx},${e.nz}`);Xd(e,t.lift),Qd(e,t.breaker,t,r);for(let n of t.beacons)ef(e,n);for(let n of t.lockers)nf(e,n);for(let n of t.caches)af(e,n);for(let n of t.notes)sf(e,n);for(let n of t.echoes)lf(e,n);ff(e,t.archive.core),mf(e,t,r);let s=(e,t,n,r=.42)=>{let s=[];for(let e of Lu(t)){let r=`${e.x},${e.z}`;if(a.has(r)||o.has(r)||Y(i,e.x,e.z)!==1)continue;let c=[];e.x===t.x&&c.push(`w`),e.x===t.x+t.w-1&&c.push(`e`),e.z===t.z&&c.push(`n`),e.z===t.z+t.h-1&&c.push(`s`),n&&c.length===0||s.push({x:e.x,z:e.z,sides:c})}if(s.length===0)return null;let c=Zl(e,s);if(a.add(`${c.x},${c.z}`),c.sides.length>0){let n=Zl(e,c.sides),i=r+Yl(e,-.08,.16);return Kd(t,c,n,Math.max(.06,i))}let l=Iu(c.x,c.z);return{x:l.x+Yl(e,-.14,.14),z:l.z+Yl(e,-.14,.14),rot:e()*Vd*2,side:`free`,roomId:t.id,cellX:c.x,cellZ:c.z}};for(let n of t.rooms){let c=Jl((n.layoutSeed^0x9e3779b9)>>>0);n.id!==t.archiveRoomId&&kf(r,n,t);let l={b:e,room:n,layout:t,labels:r,rng:c,grid:i,free:(e,t)=>{if(e<0||t<0||e>=25||t>=25||Y(i,e,t)!==Au.Room||e===n.cx&&t===n.cz)return!1;let r=`${e},${t}`;return!a.has(r)&&!o.has(r)},claim:(e,t)=>{a.add(`${e},${t}`)}},u=Cf[n.feature](l),d=n.feature,f=null;if(!u){f=n.feature;let e=$u[n.theme],t=[...e.filter(e=>e!==n.feature),...Tu.filter(t=>t!==n.feature&&!e.includes(t))];for(let e of t)if(Cf[e](l)){u=!0,d=e;break}u||(d=`pillars`,u=Cf.pillars(l),u||(d=null))}n.builtFeature=d,n.featureFallbackFrom=f;let p=Tf[n.theme],m=Wu(n),h=Lu(n).filter(e=>Y(i,e.x,e.z)===Au.Room&&!a.has(`${e.x},${e.z}`)&&!o.has(`${e.x},${e.z}`)).length,g=n.id===t.archiveRoomId?2:m.count,_=Math.max(1,Math.min(g,Math.floor(h/3.4)+1)),v=0,y=[];for(let t=0;t<m.kitIndices.length&&v<_;t++){let r=p[m.kitIndices[t]];if(!r)continue;let i=s(c,n,!0,.46)??s(c,n,!1,.42);if(!i)break;r(e,i,c,n.ceiling),y.push(m.kitIndices[t]),v++}n.placedKits=y;let b=n.carved.slice().sort().join(`;`);n.builtSignature=`${n.w}x${n.h}:${n.shape}:${n.ceiling.toFixed(2)}:${b}:${d??`none`}`;let x=s(c,n,!0,.07);if(x&&Df(e,x,n.theme,r),n.id===t.archiveRoomId){let t=s(c,n,!0,.46);if(t){X(e,`wood`,t,1.2,1.9,.36,0,.95,0,{collide:!0,tag:`archive-shelf`});for(let n=0;n<4;n++)X(e,`darkMetal`,t,1.08,.035,.04,0,.3+n*.4,.18);for(let n=0;n<6;n++)X(e,`paper`,t,.13+n%2*.04,.25,.2,-.42+n%3*.36,.5+Math.floor(n/3)*.4,.06)}}}}function kf(e,t,n){let r=t.doors[0];if(!r)return;let i=Math.sign(r.x-r.nx),a=Math.sign(r.z-r.nz),o=((r.x+r.nx)/2+.5)*J,s=((r.z+r.nz)/2+.5)*J,c=o+i*.28,l=s+a*.28,u=zd([`${n.meta.siteCode} / ${su[t.theme]}`,t.name.toUpperCase()],{width:640,height:144,sub:`${n.meta.siteName.toUpperCase()} · MERIDIAN SURVEY`,accent:`#ffa34d`});e.push(kd(u,2,.45,c,2.98,l,Math.atan2(i,a)))}function Af(e){let t=Math.sin(e.rot),n=Math.cos(e.rot);return{x:e.keypadX+t*.08,y:1.48,z:e.keypadZ+n*.08,rot:e.rot}}function jf(){let e=document.createElement(`canvas`);e.width=64,e.height=64;let t=e.getContext(`2d`),n=t.createRadialGradient(32,32,0,32,32,32);n.addColorStop(0,`rgba(255,255,255,1)`),n.addColorStop(.3,`rgba(255,255,255,0.65)`),n.addColorStop(.62,`rgba(255,255,255,0.18)`),n.addColorStop(1,`rgba(255,255,255,0)`),t.fillStyle=n,t.fillRect(0,0,64,64);let r=new $i(e);return r.colorSpace=Re,r}function Mf(e,t){let n=document.createElement(`canvas`);n.width=96,n.height=192;let r=n.getContext(`2d`),i=r.createImageData(96,192),a=Jl(e),o=new Float32Array(18432);for(let e=0;e<o.length;e++)o[e]=a();let c=(e,t,n)=>{let r=Math.max(0,Math.min(1,(n-e)/(t-e)));return r*r*(3-2*r)};for(let e=0;e<192;e++)for(let n=0;n<96;n++){let r=(n/96-.5)*2,a=e/192,s=0,l=(a-.13)/.095,u=r/(.2+(t===2?.03:0));s=Math.max(s,1-Math.hypot(u,l));let d=a<.3?.25:a<.58?.27-(a-.3)*.18:.22+(a-.58)*.5;if(a>.2&&a<.72&&(s=Math.max(s,1-Math.abs(r)/d)),a>.25&&a<t*.05+.83){let e=t===1?.042:.052,n=t===1?.34+(a-.25)*.03:.31+Math.sin(a*4+t)*.025;s=Math.max(s,1-Math.abs(Math.abs(r)-n)/e)}if(a>.69){let e=.085+(a-.69)*.08,t=.055-(a-.69)*.02;s=Math.max(s,1-Math.abs(Math.abs(r)-e)/t)}if(s<=.02)continue;let f=o[(e*7+Math.floor(n/3)*13)%o.length],p=o[(e*96+n)%o.length],m=c(0,.22,s+(f-.5)*.22),h=c(0,.12,a)*c(1,.86,a),g=f>.7?.55+(f-.7)*1.4:1,_=Math.min(1,m*(.62+p*.38)*h*g),v=(e*96+n)*4,y=.58+p*.42+(f>.82?.25:0);i.data[v]=182*y,i.data[v+1]=222*y,i.data[v+2]=233*y,i.data[v+3]=_*255}r.putImageData(i,0,0);let l=new $i(n);return l.colorSpace=Re,l.minFilter=s,l.magFilter=s,l}function Nf(e){let t=document.createElement(`canvas`);t.width=128,t.height=128;let n=t.getContext(`2d`),r=n.createImageData(128,128),i=Jl(e),a=new Float32Array(576);for(let e=0;e<a.length;e++)a[e]=i();let o=(e,t)=>a[(t%24+24)%24*24+(e%24+24)%24],c=(e,t)=>{let n=Math.floor(e),r=Math.floor(t),i=e-n,a=t-r,s=i*i*(3-2*i),c=a*a*(3-2*a),l=o(n,r),u=o(n+1,r),d=o(n,r+1),f=o(n+1,r+1);return l+(u-l)*s+(d-l)*c+(l-u-d+f)*s*c},l=(e,t)=>{let n=0,r=.5,i=1,a=0;for(let o=0;o<4;o++)n+=c(e*i,t*i)*r,a+=r,r*=.5,i*=2.07;return n/a};for(let t=0;t<128;t++)for(let n=0;n<128;n++){let i=(n/128-.5)*2,a=(t/128-.5)*2,o=Math.max(0,1-Math.hypot(i,a))**1.15,s=l(i*1.7+3.1+e%97*.01,a*1.4+7.7),c=l(i*3.4+11,a*3.4+5),u=Math.max(0,Math.min(1,o*(s*1.6-.42)*(.65+.55*c))),d=(t*128+n)*4,f=205+c*40;r.data[d]=f,r.data[d+1]=f,r.data[d+2]=f,r.data[d+3]=u*255}n.putImageData(r,0,0);let u=new $i(t);return u.colorSpace=Re,u.minFilter=s,u.magFilter=s,u}function Pf(e,t=1){return new ya({uniforms:{uColor:{value:new G(e)},uPower:{value:0},uTime:{value:0},uStrength:{value:t}},transparent:!0,depthWrite:!1,side:2,blending:2,vertexShader:`
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,fragmentShader:`
      uniform vec3 uColor;
      uniform float uPower;
      uniform float uTime;
      uniform float uStrength;
      varying vec2 vUv;
      void main() {
        // Cone UV: v runs from the wide base (0) to the apex (1).
        float fade = smoothstep(0.0, 0.32, vUv.y) * smoothstep(1.0, 0.74, vUv.y);
        float rays = 0.58 + 0.42 * sin(vUv.x * 43.0 + uTime * 0.5) * sin(vUv.x * 17.0 - uTime * 0.31);
        float dust = 0.74 + 0.26 * sin(vUv.y * 23.0 - uTime * 0.8 + vUv.x * 5.0);
        // Slow volumetric haze lobes drifting down the shaft give the cone real body.
        float haze = 0.66 + 0.34 * sin(vUv.y * 8.5 - uTime * 0.42 + vUv.x * 6.3 + sin(vUv.y * 3.0 + uTime * 0.21) * 1.7);
        float rim = 0.7 + 0.3 * sin(vUv.x * 6.2831 + 0.6);
        float a = fade * (0.3 + 0.7 * rays) * dust * haze * rim * uPower * uStrength * 0.058;
        gl_FragColor = vec4(uColor, a);
      }
    `})}var Ff=class{dust;dustMat;dustTex;ghosts=[];ghostTextures;mists=[];mistTex;scene;rng;beamPower=0;beamPowerTarget=0;beamDir=new U(0,0,-1);constructor(e,t,n=`high`){this.scene=e,this.rng=Jl(t^986641),this.mistTex=Nf(t^5371809);let r=Jl(t^3841569),i=n===`low`?5:n===`medium`?8:n===`ultra`?14:11;for(let e=0;e<i;e++){let e=new Hr({map:this.mistTex,transparent:!0,opacity:0,depthWrite:!1,depthTest:!0,fog:!1,color:9413549,blending:1}),t=new ni(e),n=4.4+r()*4.8;t.scale.set(n,n*(.4+r()*.2),1),t.renderOrder=1,t.frustumCulled=!1,t.visible=!1,this.scene.add(t),this.mists.push({sprite:t,mat:e,baseX:r()*18,baseZ:r()*18,baseY:.3+r()*1.15,driftX:.05+r()*.09,driftZ:(r()-.5)*.1,phase:r()*20,rotSpeed:(r()-.5)*.055,baseOpacity:.045+r()*.055})}this.ghostTextures=[0,1,2].map(e=>Mf(t+e*97,e));let a=n===`low`?260:n===`medium`?460:n===`ultra`?860:700,o=new Float32Array(a*3),s=new Float32Array(a),c=Jl(t^7842321);for(let e=0;e<a;e++)o[e*3]=(c()-.5)*15,o[e*3+1]=(c()-.5)*5.6,o[e*3+2]=(c()-.5)*15,s[e]=c();let l=new jr;l.setAttribute(`position`,new gr(o,3)),l.setAttribute(`aSeed`,new gr(s,1)),this.dustTex=jf(),this.dustMat=new ya({uniforms:{uTime:{value:0},uPower:{value:0},uPR:{value:Math.min(window.devicePixelRatio||1,1.75)},uBeamDir:{value:this.beamDir},uMap:{value:this.dustTex}},transparent:!0,depthWrite:!1,depthTest:!0,blending:2,vertexShader:`
        attribute float aSeed;
        uniform float uTime;
        uniform float uPR;
        uniform float uPower;
        uniform vec3 uBeamDir;
        varying float vGlow;
        varying float vBeam;
        varying float vSeed;
        void main() {
          vec4 wp = modelMatrix * vec4(position, 1.0);
          // Each mote drifts on its own slow current, like dust in still, cold air.
          wp.x += sin(uTime * 0.13 + aSeed * 41.0) * 0.34 + sin(uTime * 0.031 + aSeed * 9.0) * 0.5;
          wp.y += sin(uTime * 0.21 + aSeed * 63.0) * 0.24 - mod(uTime * 0.018 + aSeed * 3.0, 1.0) * 0.3;
          wp.z += cos(uTime * 0.11 + aSeed * 47.0) * 0.34;
          vec3 rel = wp.xyz - cameraPosition;
          float dist = length(rel);
          float cd = dot(rel / max(dist, 0.0001), uBeamDir);
          float ang = acos(clamp(cd, -1.0, 1.0));
          // Tight cone matching the torch: half-angle ~0.46 rad, soft rim.
          float inCone = 1.0 - smoothstep(0.4, 0.56, ang);
          float inBeam = inCone * (1.0 - smoothstep(4.2, 10.5, dist)) * smoothstep(0.35, 1.1, dist);
          float near = (1.0 - smoothstep(6.0, 10.0, dist)) * smoothstep(0.25, 0.8, dist);
          float tw = 0.55 + 0.45 * sin(uTime * (0.8 + aSeed * 2.2) + aSeed * 31.0);
          float beam = inBeam * uPower;
          vBeam = clamp(beam, 0.0, 1.0);
          vGlow = near * (0.1 * tw + beam * (2.1 + 1.2 * tw));
          vSeed = aSeed;
          vec4 mv = viewMatrix * wp;
          gl_Position = projectionMatrix * mv;
          float depth = max(-mv.z, 0.8);
          float sz = mix(1.9, 7.4, clamp(beam, 0.0, 1.0));
          gl_PointSize = clamp(sz * uPR * (2.9 / depth), 1.2, 22.0);
        }
      `,fragmentShader:`
        uniform sampler2D uMap;
        varying float vGlow;
        varying float vBeam;
        varying float vSeed;
        void main() {
          vec2 c = gl_PointCoord - 0.5;
          float r = length(c);
          if (r > 0.5) discard;
          float a = smoothstep(0.5, 0.06, r);
          vec3 cool = vec3(0.52, 0.63, 0.68);
          vec3 warm = vec3(1.0, 0.91, 0.78);
          vec3 col = mix(cool, warm, clamp(vBeam, 0.0, 1.0));
          float alpha = clamp(vGlow, 0.0, 1.4) * a;
          gl_FragColor = vec4(col * (0.7 + vGlow * 0.6), alpha);
        }
      `}),this.dust=new Xi(l,this.dustMat),this.dust.frustumCulled=!1,this.dust.renderOrder=3,e.add(this.dust)}setBeam(e,t){this.beamDir.copy(e).normalize(),this.beamPowerTarget=Math.max(0,t)}spawnGhost(e,t,n,r={}){let i=new Hr({map:this.ghostTextures[Math.floor(this.rng()*this.ghostTextures.length)],transparent:!0,opacity:0,depthWrite:!1,fog:!0,color:0xffffff}),a=new ni(i),o=r.scale??1,s=1.95*o;a.scale.set(s*.52,s,1),a.position.set(e+(r.offsetX??0),.28+s*.5,t+(r.offsetZ??0)),a.renderOrder=3,this.scene.add(a);let c=r.life??(n===`rush`?.9:2.4);this.ghosts.push({sprite:a,mat:i,life:c,maxLife:c,mode:n,vx:r.vx??0,vz:r.vz??0,baseX:a.position.x,baseZ:a.position.z,phase:this.rng()*10,bob:(n===`rush`?.02:.035)*o,height:s})}clearGhosts(){for(let e of this.ghosts)this.scene.remove(e.sprite),e.mat.dispose();this.ghosts.length=0}update(e,t,n){this.dust.position.set(n.position.x,n.position.y,n.position.z),this.beamPower+=(this.beamPowerTarget-this.beamPower)*Math.min(1,e*9),this.dustMat.uniforms.uTime.value=t,this.dustMat.uniforms.uPower.value=this.beamPower,this.dustMat.uniforms.uPR.value=Math.min(window.devicePixelRatio||1,1.75);let r=this.scene.fog instanceof In?this.scene.fog:null,i=r?Math.min(1.35,Math.max(.22,(r.density-.02)/.042)):.7,a=n.position.x,o=n.position.z;for(let e of this.mists){let n=((e.baseX+t*e.driftX-a)%18+18)%18-9,s=((e.baseZ+t*e.driftZ-o)%18+18)%18-9,c=Math.hypot(n,s),l=Math.min(1,Math.max(0,(c-.8)/1.8))*Math.max(0,1-Math.max(0,c-6.2)/3.2),u=e.baseOpacity*i*l;if(e.sprite.position.set(a+n,e.baseY+Math.sin(t*.11+e.phase)*.18,o+s),e.mat.opacity=u,e.mat.rotation=e.phase+t*e.rotSpeed,r){e.mat.color.copy(r.color).multiplyScalar(2.4);let n=.06+.035*Math.sin(t*.07+e.phase);e.mat.color.r+=n*.9,e.mat.color.g+=n,e.mat.color.b+=n*1.05}e.sprite.visible=u>.004}let s=new U;n.getWorldDirection(s);for(let r=this.ghosts.length-1;r>=0;r--){let i=this.ghosts[r];i.life-=e;let a=Math.max(0,i.life/i.maxLife),o=Math.min(1,(1-a)*7)*Math.min(1,a*3.2),c=Math.sin(t*2.4+i.phase)*.6+Math.sin(t*5.1+i.phase*1.7)*.4;if(i.mat.opacity=o*(.6+.22*c),i.sprite.position.y=.28+i.height*.5+Math.sin(t*1.3+i.phase)*i.bob,i.mode===`rush`&&(i.sprite.position.x+=i.vx*e,i.sprite.position.z+=i.vz*e),i.mode===`gaze`){let t=i.sprite.position.x-n.position.x,r=i.sprite.position.z-n.position.z,a=1.4-n.position.y,c=Math.hypot(t,a,r)||1,l=(t*s.x+a*s.y+r*s.z)/c;l>.955&&(o=Math.max(0,o-e*1.8)),l<.5&&(i.life=Math.min(i.life,.55))}i.mode===`stand`&&i.life<.5&&(o*=.5),i.mat.opacity=Math.min(i.mat.opacity,o),i.life<=0&&(this.scene.remove(i.sprite),i.mat.dispose(),this.ghosts.splice(r,1))}}get activeGhostCount(){return this.ghosts.length}dispose(){this.clearGhosts(),this.scene.remove(this.dust),this.dust.geometry.dispose(),this.dustMat.dispose(),this.dustTex.dispose();for(let e of this.ghostTextures)e.dispose();for(let e of this.mists)this.scene.remove(e.sprite),e.mat.dispose();this.mists.length=0,this.mistTex.dispose()}},If=`
  attribute vec3 aColor;
  attribute float aSeed;
  attribute float aSeen;
  attribute float aPersist;
  uniform vec3 uCenter;
  uniform vec3 uView;
  uniform float uSweepOn;
  uniform float uRadius;
  uniform float uPulse;
  uniform float uTime;
  uniform float uSize;
  uniform float uPR;
  uniform float uMaxDist;
  uniform float uGain;
  varying vec3 vColor;
  varying float vAlpha;
  varying float vHeat;

  void main() {
    vec4 wp = modelMatrix * vec4(position, 1.0);
    vec3 rel = wp.xyz - uCenter;
    float d = length(rel);
    float front = 0.0;
    float within = 0.0;
    if (uPulse > 0.002) {
      float band = 0.5 + uRadius * 0.016;
      front = exp(-pow((d - uRadius) / band, 2.0));
      within = (1.0 - smoothstep(uRadius - 0.05, uRadius + 0.25, d)) * uPulse;
    }
    // The scanner keeps a live forward fan open: surfaces in front of the lens slowly resolve.
    float sweep = 0.0;
    if (uSweepOn > 0.5 && d > 0.45 && d < 11.0) {
      float cd = dot(rel / max(d, 0.0001), uView);
      sweep = smoothstep(0.88, 0.975, cd) * (1.0 - smoothstep(6.0, 11.0, d));
    }
    float reveal = max(aSeen, max(within, sweep * 0.85));
    if (reveal < 0.015) {
      gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
      gl_PointSize = 0.0;
      vAlpha = 0.0;
      vHeat = 0.0;
      vColor = vec3(0.0);
      return;
    }
    float distFade = 1.0 - smoothstep(uMaxDist * 0.68, uMaxDist, d);
    float nearFade = smoothstep(0.45, 1.25, d);
    float twinkle = 0.62 + 0.38 * sin(uTime * 2.15 + aSeed * 43.0 + wp.x * 1.7 + wp.z * 2.3);
    // Surveyed rooms are stored permanently (aPersist): they never fade back to black.
    // uGain scales brightness down as the point budget rises, so dense tiers never white out.
    float memo = max(aSeen, aPersist * 0.92);
    float strength = (0.4 * memo * (0.58 + 0.42 * twinkle) + 0.07 * aPersist * (0.6 + 0.4 * twinkle) + front * 1.7 * uPulse + 0.07 * within * twinkle + sweep * 0.26 * (0.6 + 0.4 * twinkle)) * distFade * nearFade * uGain;
    vAlpha = clamp(strength, 0.0, 2.2);
    float heat = clamp(front * 1.3 * uPulse + within * 0.2 + sweep * 0.45, 0.0, 1.0);
    vHeat = heat;
    vec3 surveyTint = vec3(0.33, 0.8, 0.95);
    vColor = mix(mix(aColor, surveyTint, 0.55) * 1.35, vec3(0.66, 0.95, 1.0), heat);
    vec4 mv = viewMatrix * wp;
    gl_Position = projectionMatrix * mv;
    float depth = max(-mv.z, 0.85);
    float sz = uSize * uPR * (1.0 + front * 1.5 + uPulse * 0.18 + sweep * 0.2) * (8.5 / depth);
    gl_PointSize = clamp(sz, 1.2, 7.5);
  }
`,Lf=`
  varying vec3 vColor;
  varying float vAlpha;
  varying float vHeat;
  void main() {
    vec2 c = gl_PointCoord - 0.5;
    float r = length(c);
    if (r > 0.5) discard;
    float a = smoothstep(0.5, 0.08, r);
    float core = smoothstep(0.27, 0.0, r);
    vec3 col = vColor * (1.05 + vAlpha * 0.55) + vec3(0.5, 0.68, 0.74) * core * (0.35 + vHeat * 0.45);
    gl_FragColor = vec4(col * vAlpha * a, vAlpha * a * 0.92);
  }
`,Rf=class{points;material;pulse={active:!1,age:0,duration:1.08,radius:0,maxRadius:42,origin:new U,lastFiredAt:-100,lastFiredPos:new U,totalScans:0,returned:0};seen;persist;positions;seenAttr;persistAttr;count;fwd=new U(0,0,-1);constructor(e,t={}){this.count=e.count,this.positions=e.positions,this.seen=new Float32Array(e.count);let n=new jr;n.setAttribute(`position`,new gr(e.positions,3)),n.setAttribute(`normal`,new gr(e.normals,3)),n.setAttribute(`aColor`,new gr(e.colors,3));let r=new Float32Array(e.count),i=Jl(t.seed??1337);for(let t=0;t<e.count;t++)r[t]=i();n.setAttribute(`aSeed`,new gr(r,1)),this.seenAttr=new gr(this.seen,1),this.seenAttr.setUsage(We),n.setAttribute(`aSeen`,this.seenAttr),this.persist=new Float32Array(e.count),this.persistAttr=new gr(this.persist,1),this.persistAttr.setUsage(We),n.setAttribute(`aPersist`,this.persistAttr),n.boundingSphere=new Cr(new U(40,2,40),95),this.material=new ya({uniforms:{uCenter:{value:new U},uView:{value:new U(0,0,-1)},uSweepOn:{value:1},uRadius:{value:0},uPulse:{value:0},uTime:{value:0},uSize:{value:t.pointSize??2.9},uPR:{value:Math.min(window.devicePixelRatio||1,1.75)},uMaxDist:{value:42},uGain:{value:t.gain??1}},vertexShader:If,fragmentShader:Lf,transparent:!0,depthWrite:!1,depthTest:!0,blending:2}),this.points=new Xi(n,this.material),this.points.name=`LiDARPointCloud`,this.points.frustumCulled=!1,this.points.renderOrder=4}get pointCount(){return this.count}rectStats(e,t,n,r){let i=this.positions,a=0,o=0,s=0;for(let c=0,l=0;c<this.count;c++,l+=3){let u=i[l],d=i[l+2];u<e||u>t||d<n||d>r||(a++,this.seen[c]>.2&&o++,this.persist[c]>.5&&s++)}return{total:a,seen:o,persistent:s}}fire(e,t){let n=this.pulse;n.active=!0,n.age=0,n.radius=0,n.returned=0,n.origin.copy(e),n.lastFiredAt=t,n.lastFiredPos.copy(e),n.totalScans++}isRecentlyScanned(e,t){let n=this.pulse,r=e.x-n.lastFiredPos.x,i=e.z-n.lastFiredPos.z,a=Math.hypot(r,i);return n.active&&a<=Math.max(n.radius,1.5)+.8?!0:t-n.lastFiredAt<1.6&&a<n.maxRadius}scanPulseAt(e,t){let n=this.pulse;if(!n.active)return 0;let r=e.distanceTo(n.origin);return Math.exp(-(((r-n.radius)/1.4)**2))}update(e,t,n,r,i){let a=this.pulse,o=this.material.uniforms;if(o.uTime.value=n,o.uPR.value=r,o.uCenter.value.copy(t),i?(this.fwd.copy(i).normalize(),o.uView.value.copy(this.fwd),o.uSweepOn.value=1):o.uSweepOn.value=0,a.active){a.age+=e;let t=q(a.age/a.duration,0,1),n=1-(1-t)**2.6;a.radius=a.maxRadius*n,t>=1&&(a.active=!1,a.radius=a.maxRadius)}let s=a.active?1-q(a.age/a.duration,0,1)**4:0;o.uPulse.value=s,o.uRadius.value=a.active?a.radius:a.radius||0;let c=a.active,l=c?a.radius:0,u=l*l,d=t.x,f=t.y,p=t.z,m=this.positions,h=this.seen,g=this.persist,_=e*3.4,v=i?e*.55:0,y=e*.0045,b=this.fwd.x,x=this.fwd.y,S=this.fwd.z,C=!!i,w=0;for(let e=0,t=0;e<this.count;e++,t+=3){let n=m[t]-d,r=m[t+1]-f,i=m[t+2]-p,a=n*n+r*r+i*i;if(g[e]>.5)h[e]<1&&(h[e]=Math.max(h[e],Math.min(1,h[e]+_))),c&&a<u&&w++;else if(c&&a<u)w++,h[e]<1&&(h[e]=Math.min(1,h[e]+_));else if(C&&a<121&&a>.2){let t=Math.sqrt(a);if((n*b+r*x+i*S)/t>.9){h[e]<1&&(h[e]=Math.min(1,h[e]+v));continue}h[e]>0&&(h[e]=Math.max(0,h[e]-y))}else h[e]>0&&(h[e]=Math.max(0,h[e]-y))}c&&(a.returned=w),this.seenAttr.needsUpdate=!0}primeAt(e,t,n=.85){let r=this.positions,i=t*t;for(let t=0,a=0;t<this.count;t++,a+=3){let o=r[a]-e.x,s=r[a+1]-e.y,c=r[a+2]-e.z;o*o+s*s+c*c<i&&(this.seen[t]=Math.max(this.seen[t],n))}this.seenAttr.needsUpdate=!0}primeRect(e,t,n,r,i=.9,a=!1){let o=this.positions;for(let s=0,c=0;s<this.count;s++,c+=3){let l=o[c],u=o[c+2];l>=e&&l<=t&&u>=n&&u<=r&&(this.seen[s]=Math.max(this.seen[s],i),a&&(this.persist[s]=1))}this.seenAttr.needsUpdate=!0,a&&(this.persistAttr.needsUpdate=!0)}surveyRect(e,t,n,r){this.primeRect(e,t,n,r,1,!0)}reset(){this.seen.fill(0),this.persist.fill(0),this.seenAttr.needsUpdate=!0,this.persistAttr.needsUpdate=!0,this.pulse.active=!1,this.pulse.radius=0,this.pulse.age=0,this.pulse.returned=0,this.pulse.lastFiredAt=-100,this.pulse.totalScans=0}dispose(){this.points.geometry.dispose(),this.material.dispose()}},zf={name:`WetFloorShader`,uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null},tFloorMap:{value:null},uTime:{value:0},uWet:{value:.82},uPulseRadius:{value:0},uPulse:{value:0},uLockdown:{value:0},uPulseOrigin:{value:new U(0,1.6,0)}},vertexShader:`
    uniform mat4 textureMatrix;
    varying vec4 vUv;
    varying vec3 vWorldPos;
    void main() {
      vUv = textureMatrix * vec4(position, 1.0);
      vec4 wp = modelMatrix * vec4(position, 1.0);
      vWorldPos = wp.xyz;
      gl_Position = projectionMatrix * viewMatrix * wp;
    }
  `,fragmentShader:`
    uniform vec3 color;
    uniform sampler2D tDiffuse;
    uniform sampler2D tFloorMap;
    uniform float uTime;
    uniform float uWet;
    uniform float uPulseRadius;
    uniform float uPulse;
    uniform float uLockdown;
    varying vec4 vUv;
    varying vec3 vWorldPos;

    float hash21(vec2 p) {
      p = fract(p * vec2(123.34, 456.21));
      p += dot(p, p + 45.32);
      return fract(p.x * p.y);
    }
    float vnoise(vec2 p) {
      vec2 i = floor(p);
      vec2 f = fract(p);
      f = f * f * (3.0 - 2.0 * f);
      float a = hash21(i);
      float b = hash21(i + vec2(1.0, 0.0));
      float c = hash21(i + vec2(0.0, 1.0));
      float d = hash21(i + vec2(1.0, 1.0));
      return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
    }
    float fbm(vec2 p) {
      float s = 0.0;
      float a = 0.5;
      for (int i = 0; i < 4; i++) {
        s += vnoise(p) * a;
        p = p * 2.03 + vec2(13.1, 7.7);
        a *= 0.5;
      }
      return s;
    }

    void main() {
      vec3 floorCol = texture2D(tFloorMap, vWorldPos.xz * 0.245).rgb;
      floorCol = pow(max(floorCol, vec3(0.0)), vec3(2.2));
      vec2 xz = vWorldPos.xz;
      float macro = fbm(xz * 0.145 + vec2(3.7, 1.3));
      float detail = fbm(xz * 0.58 + vec2(8.1, 2.4));
      float grain = vnoise(xz * 5.3);
      float puddle = smoothstep(0.4, 0.635, macro * 0.72 + detail * 0.28) * uWet;
      // A little damp film always remains even in the dry areas.
      float damp = 0.12 + 0.2 * smoothstep(0.35, 0.6, detail);
      vec3 dry = floorCol * color * (0.7 + grain * 0.34) * 0.86;

      vec2 proj = vUv.xy / max(vUv.w, 0.0001);
      vec2 rip = vec2(
        fbm(xz * 1.9 + vec2(uTime * 0.06, 0.0)),
        fbm(xz * 1.9 + vec2(4.2, -uTime * 0.05))
      ) - 0.5;
      // Slow drip rings spread across the standing water; each cell fires on its own cycle.
      vec2 rcell = xz * 0.42;
      vec2 rc = floor(rcell);
      float rh = hash21(rc + 11.3);
      float rcyc = fract(uTime * (0.085 + rh * 0.055) + rh * 5.0);
      vec2 rcen = rc + 0.5 + (vec2(hash21(rc + 3.7), hash21(rc + 9.1)) - 0.5) * 0.55;
      vec2 rv = rcell - rcen;
      float rd = length(rv);
      float rrad = rcyc * 0.58;
      float rq = (rd - rrad) / 0.05;
      float rring = exp(-rq * rq) * (1.0 - rcyc) * smoothstep(0.0, 0.07, rcyc);
      float rmask = step(0.52, rh) * puddle;
      vec2 rdir = rv / max(rd, 0.0001);
      float blur = mix(0.017, 0.0016, puddle);
      vec3 refl = vec3(0.0);
      float wsum = 0.0;
      for (int i = 0; i < 7; i++) {
        float fi = float(i);
        float ang = fi * 2.399 + 0.4;
        float rr = sqrt((fi + 0.5) / 7.0);
        vec2 off = vec2(cos(ang), sin(ang)) * rr * blur;
        off += rip * mix(0.016, 0.0025, puddle);
        off += rdir * rring * rmask * 0.0042;
        float w = 1.0 - rr * 0.32;
        vec2 suv = clamp(proj + off, vec2(0.004), vec2(0.996));
        refl += texture2D(tDiffuse, suv).rgb * w;
        wsum += w;
      }
      refl /= wsum;

      float edge = smoothstep(0.0, 0.055, proj.x) * smoothstep(1.0, 0.945, proj.x)
                 * smoothstep(0.0, 0.055, proj.y) * smoothstep(1.0, 0.945, proj.y);
      vec3 V = normalize(cameraPosition - vWorldPos);
      float fres = pow(1.0 - clamp(V.y, 0.0, 1.0), 2.5);
      float reflAmt = mix(damp, 0.94, puddle) * mix(0.42, 1.0, fres) * edge;
      vec3 base = mix(dry, dry * 0.3, puddle);
      // Slight cold tint in the water, then add real reflected scene light.
      vec3 col = base + refl * reflAmt * vec3(0.9, 0.97, 1.0);
      col += refl * (1.0 - puddle) * 0.045 * fres * edge;
      col += vec3(0.42, 0.68, 0.78) * rring * rmask * 0.02 * (0.35 + 0.65 * fres);
      col *= mix(vec3(1.0), vec3(1.0, 0.88, 0.86), uLockdown * 0.35);

      // Scanner pulse ring and orthogonal sample grid across the floor.
      float dist = distance(vWorldPos, cameraPosition);
      float bw = 0.32 + uPulseRadius * 0.02;
      float pf = (dist - uPulseRadius) / bw;
      float front = exp(-pf * pf) * uPulse;
      vec2 g = abs(fract(vWorldPos.xz * 0.82) - 0.5);
      float lines = smoothstep(0.46, 0.492, max(g.x, g.y));
      float hash = hash21(floor(vWorldPos.xz * 7.0));
      col += vec3(0.28, 0.85, 1.0) * front * (0.16 + puddle * 0.8 + lines * (0.35 + hash * 1.5));

      gl_FragColor = vec4(col, 1.0);
    }
  `},Bf={intake:{color:0xffc58a,intensity:46,distance:16},lab:{color:0xc4e4ff,intensity:35,distance:15},hydro:{color:0x9de8ce,intensity:33,distance:14},dorm:{color:0xffbb80,intensity:36,distance:14},chapel:{color:0xffb15c,intensity:33,distance:13},utility:{color:0xffd08a,intensity:31,distance:14}},Vf=264203,Hf=.036,Uf=.42,Wf=class{scene;layout;grid;colliders;lidar;pointSample;pointGeos;pointBudget;group;reflector;textures;buildStats;renderer;camera;lamps=[];pointLights=[];hemisphere;doors=[];echoAuras=[];collectedEchoes=new Set;coreOrb;coreShell;coreMat;coreLight;beaconLeds=[];beaconBeams=[];rng;tier;lastState=null;archiveUnlocked=!1;archiveUnlockTime=-100;coreTaken=!1;now=0;beaconStates=[!1,!1,!1];blackoutUntil=0;surveyedRooms=new Map;fogColorCur=new G(Vf);fogDensityCur=Hf;fogColorTarget=new G(Vf);fogDensityTarget=Hf;constructor(e,t,n,r,i,a,o,s){this.layout=e,this.grid=e.grid.slice(),this.renderer=t,this.camera=n,this.textures=r,this.tier=i,this.pointBudget=s,this.rng=Jl(e.seedNum^5370206);let c=new Ln;c.name=`Site_${e.meta.siteCode}`,c.background=new G(132101),c.fog=new In(Vf,Hf),this.scene=c,this.hemisphere=new qa(7177364,592653,.26),c.add(this.hemisphere);for(let e=0;e<5;e++){let e=new lo(0xffffff,0,10,2);e.castShadow=!1,c.add(e),this.pointLights.push(e)}let l=new Dd,u=[];Jd(l,e),Of(l,e,e.seedNum,u);let d=this.collectLampDefs();for(let e of d)e.kind===`room`?(l.addBox(`darkMetal`,e.width,.1,e.depth,e.x,e.y+.2,e.z,{uv:.7}),l.addBox(`darkMetal`,.06,.2,.06,e.x-e.width*.3,e.y+.3,e.z,{uv:.7}),l.addBox(`darkMetal`,.06,.2,.06,e.x+e.width*.3,e.y+.3,e.z,{uv:.7})):(l.addBox(`darkMetal`,e.width+.14,.09,e.depth+.1,e.x,e.y+.14,e.z,{uv:.7}),l.addBox(`darkMetal`,.05,.24,.05,e.x,e.y+.3,e.z,{uv:.7}));let f=l.build(r);this.group=f.group,c.add(this.group);for(let e of u)c.add(e);this.colliders=l.colliders;for(let e of d){let t=new xa({color:526858,emissive:new G(e.color),emissiveIntensity:e.working?2.4:.02,roughness:.5,metalness:0}),n=new xi(e.kind===`room`?new ra(e.width-.2,.035,e.depth-.12):new ra(e.width-.18,.035,e.depth-.08),t);n.position.set(e.x,e.y,e.z),n.frustumCulled=!1,c.add(n);let r=new ni(new Hr({map:qf(),color:e.color,transparent:!0,opacity:0,depthWrite:!1,blending:2,fog:!0}));r.position.set(e.x,e.y-.04,e.z);let i=e.kind===`room`?2.7:1.55;r.scale.set(i,i*.74,1),r.renderOrder=2,c.add(r);let a=Pf(e.color,e.kind===`room`?1.25:.95),o=e.kind===`room`?2.3:1.7,s=new xi(new aa(e.kind===`room`?1.36:.72,o,20,4,!0),a);s.position.set(e.x,e.y-o*.5-.01,e.z),s.visible=!1,s.frustumCulled=!1,s.renderOrder=2,c.add(s),this.lamps.push({kind:e.kind,x:e.x,y:e.y,z:e.z,baseColor:e.color,baseIntensity:e.intensity,distance:e.distance,working:e.working,flicker:e.flicker,phase:e.phase,roomId:e.roomId,index:-1,glowMat:t,glow:n,glowSprite:r,shaft:s,shaftMat:a,flickerUntil:0,effectiveOn:e.working,effectiveIntensity:e.intensity,effectiveColor:new G(e.color)})}let p=new xa({map:r.metal.map,bumpMap:r.metal.bump,bumpScale:.6,color:4082248,roughness:.45,metalness:.68}),m=new xa({map:r.hazard.map,roughness:.7,metalness:.05});for(let t of e.archive.doors){let e=new On;e.position.set(t.x,0,t.z),e.rotation.y=t.rot;let n=new xi(new ra(J-.32,2.5,.13),p);n.position.y=1.31,n.castShadow=!0,n.receiveShadow=!0,e.add(n);for(let t of[.18,2.44]){let n=new xi(new ra(J-.36,.16,.14),m);n.position.y=t,e.add(n)}let i=new xi(new ra(.035,2.42,.15),p);i.position.set(0,1.31,.005),e.add(i);let a=new xi(new ra(.1,.38,.06),p);a.position.set(.16,1.25,.095),e.add(a),c.add(e),Af(t);let o=new xa({color:790802,emissive:new G(0xff4638),emissiveIntensity:2.2,roughness:.4}),s=new On;s.position.set(t.keypadX,1.32,t.keypadZ),s.rotation.y=t.rot;let l=new xi(new ra(.28,.4,.09),new xa({map:r.plastic.map,color:5661280,roughness:.5,metalness:.35}));s.add(l);let u=new xi(new ra(.19,.07,.02),o);u.position.set(0,.1,.05),s.add(u);for(let e=0;e<3;e++)for(let t=0;t<3;t++){let n=new xi(new ra(.042,.035,.016),new xa({color:0x99a39d,roughness:.6}));n.position.set(-.06+t*.06,-.04-e*.06,.05),s.add(n)}c.add(s),this.doors.push({cx:t.cx,cz:t.cz,nx:t.nx,nz:t.nz,group:e,baseX:t.x,baseZ:t.z,rot:t.rot,openT:0,open:!1,ledMat:o})}e.beacons.forEach((e,t)=>{let[n,r,i]=Yd(e),a=new xa({color:724752,emissive:new G(0xffa34d),emissiveIntensity:.85,roughness:.35}),o=new xi(new la(.085,14,10),a);o.position.set(n,r,i),c.add(o),this.beaconLeds.push({mesh:o,mat:a});let s=Pf(8120831,2.2),l=new xi(new aa(.95,2.15,20,4,!0),s);l.position.set(n,r-1.12,i),l.visible=!1,l.frustumCulled=!1,l.renderOrder=3,c.add(l),this.beaconBeams.push({mesh:l,mat:s}),this.lamps.push({kind:`beacon`,x:n,y:r,z:i,baseColor:8120831,baseIntensity:22,distance:12,working:!1,flicker:0,phase:t*2.1,roomId:e.roomId,index:t,glowMat:a,glow:o,glowSprite:null,shaft:null,shaftMat:null,flickerUntil:0,effectiveOn:!1,effectiveIntensity:0,effectiveColor:new G(8120831)})}),pf(e.archive.core);let h=new U(e.archive.core.x,1.34,e.archive.core.z);this.coreMat=new xa({color:463896,emissive:new G(7596287),emissiveIntensity:2.7,roughness:.2,metalness:.1}),this.coreOrb=new xi(new sa(.21,2),this.coreMat),this.coreOrb.position.copy(h),c.add(this.coreOrb),this.coreShell=new xi(new sa(.31,1),new li({color:7793151,wireframe:!0,transparent:!0,opacity:.32,blending:2,depthWrite:!1})),this.coreShell.position.copy(h),c.add(this.coreShell),this.coreLight=new lo(7792383,24,11,2),this.coreLight.position.copy(h),c.add(this.coreLight),this.lamps.push({kind:`core`,x:h.x,y:h.y,z:h.z,baseColor:7596287,baseIntensity:24,distance:11,working:!0,flicker:0,phase:0,roomId:e.archiveRoomId,index:0,glowMat:this.coreMat,glow:this.coreOrb,glowSprite:null,shaft:null,shaftMat:null,flickerUntil:0,effectiveOn:!0,effectiveIntensity:24,effectiveColor:new G(7596287)}),e.echoes.forEach((t,n)=>{let r=new Gi({color:8842239,map:Jf(),size:.1,transparent:!0,opacity:.58,alphaTest:.01,blending:2,depthWrite:!1,sizeAttenuation:!0}),i=new Float32Array(174),a=Jl(e.seedNum+n*977+13);for(let e=0;e<58;e++){let t=a()*1.82,n=t>1.38?.15:t>1.05?.26:.24,r=a()*Math.PI*2,o=Math.sqrt(a())*n*(t<.25?.45:1);i[e*3]=Math.cos(r)*o,i[e*3+1]=t+.08,i[e*3+2]=Math.sin(r)*o}let o=new jr;o.setAttribute(`position`,new gr(i,3));let s=new Xi(o,r);s.position.set(t.x,.26,t.z),s.frustumCulled=!1,c.add(s),this.echoAuras.push({id:t.id,points:s,mat:r,phase:n*1.37,visible:!0})});let g=Math.max(1,Math.floor(a)),_=Math.max(1,Math.floor(o)),v=Math.min(window.devicePixelRatio||1,i===`ultra`?1.6:1.25),y=new bd(new ca(25*J,25*J),{clipBias:.003,textureWidth:Math.max(256,Math.floor(g*v*.5)),textureHeight:Math.max(256,Math.floor(_*v*.5)),color:0xffffff,shader:zf,multisample:0});y.name=`WetFloorReflector`,y.rotation.x=-Math.PI/2,y.position.set(25*J/2,.016,25*J/2),y.visible=i===`ultra`||i===`high`;let b=y.material;b.uniforms.tFloorMap.value=r.floor.map,b.uniforms.uWet.value=.84,c.add(y),this.reflector=y,this.pointGeos=Object.entries(f.geometries);let x=this.samplePointCloud(s);this.pointSample=x.sample,this.lidar=new Rf(this.pointSample,this.lidarOpts(this.pointSample)),c.add(this.lidar.points),this.buildStats={drawCalls:0,triangles:x.triangles,points:this.pointSample.count,colliders:this.colliders.length}}roomSurveyRect(e){return{minX:e.minX-Uf,maxX:e.maxX+Uf,minZ:e.minZ-Uf,maxZ:e.maxZ+Uf}}samplePointCloud(e){let t=[],n=this.pointGeos,r=n.map(([,e])=>Yf(e)),i=r.reduce((e,t)=>e+t,0)||1,a=0;for(let[,e]of n)a+=Math.floor(e.getAttribute(`position`).count/3);let o=this.layout.rooms,s=o.map(e=>({minX:e.minX-Uf,maxX:e.maxX+Uf,minZ:e.minZ-Uf,maxZ:e.maxZ+Uf,maxY:e.ceiling+.45})),c=o.map(()=>Array(n.length).fill(0));for(let e=0;e<n.length;e++){let[t,r]=n[e];if(Od(t).samplePoints===!1)continue;let i=r.getAttribute(`position`);for(let t=0;t+2<i.count;t+=3){let n=i.getX(t+1)-i.getX(t),r=i.getY(t+1)-i.getY(t),a=i.getZ(t+1)-i.getZ(t),o=i.getX(t+2)-i.getX(t),l=i.getY(t+2)-i.getY(t),u=i.getZ(t+2)-i.getZ(t),d=r*u-a*l,f=a*o-n*u,p=n*l-r*o,m=.5*Math.sqrt(d*d+f*f+p*p);if(!Number.isFinite(m)||m<=0)continue;let h=(i.getX(t)+i.getX(t+1)+i.getX(t+2))/3,g=(i.getY(t)+i.getY(t+1)+i.getY(t+2))/3,_=(i.getZ(t)+i.getZ(t+1)+i.getZ(t+2))/3;for(let t=0;t<s.length;t++){let n=s[t];h>=n.minX&&h<=n.maxX&&_>=n.minZ&&_<=n.maxZ&&g<=n.maxY&&(c[t][e]+=m)}}}let l=c.map(e=>e.reduce((e,t)=>e+t,0)),u=l.reduce((e,t)=>e+t,0)||1,d=Math.floor(e*.84),f=e-d;for(let e=0;e<o.length;e++){let r=o[e],i=l[e];if(i<=0)continue;let a=d*(i/u*.72+.28/o.length);for(let o=0;o<n.length;o++){let l=c[e][o];if(l<=0)continue;let[u,d]=n[o],f=Od(u),p=Math.max(16,Math.round(a*l/i));u===`ceiling`&&(p=Math.max(12,Math.round(p*.45))),t.push(jd(d,p,f.pointColor,ql(`${this.layout.seed}|room${r.id}|${u}`),.035,s[e]))}}for(let e=0;e<n.length;e++){let[a,o]=n[e],s=Od(a);if(s.samplePoints===!1)continue;let c=Math.round(f*r[e]/i);c<24||(a===`ceiling`&&(c=Math.round(c*.45)),t.push(jd(o,c,s.pointColor,ql(`${this.layout.seed}|global|${a}`))))}return{sample:Md(t),triangles:a}}rebuildPointCloud(e){let{sample:t}=this.samplePointCloud(e);this.scene.remove(this.lidar.points),this.lidar.dispose(),this.pointSample=t,this.lidar=new Rf(t,this.lidarOpts(t)),this.scene.add(this.lidar.points);for(let[,e]of this.surveyedRooms)this.lidar.surveyRect(e.minX,e.maxX,e.minZ,e.maxZ);this.buildStats.points=t.count}surveyRoom(e){let t=this.layout.rooms.find(t=>t.id===e);if(!t)return{total:0,seen:0,persistent:0};let n=this.roomSurveyRect(t);return this.surveyedRooms.set(e,n),this.lidar.surveyRect(n.minX,n.maxX,n.minZ,n.maxZ),this.lidar.rectStats(n.minX,n.maxX,n.minZ,n.maxZ)}isRoomSurveyed(e){return this.surveyedRooms.has(e)}surveyedCount(){return this.surveyedRooms.size}surveyedRoomIds(){return[...this.surveyedRooms.keys()].sort((e,t)=>e-t)}roomPointStats(e){let t=this.layout.rooms.find(t=>t.id===e);if(!t)return{total:0,seen:0,persistent:0,surveyed:!1,rect:null};let n=this.roomSurveyRect(t);return{...this.lidar.rectStats(n.minX,n.maxX,n.minZ,n.maxZ),surveyed:this.isRoomSurveyed(e),rect:n}}lidarOpts(e){let t=q(Math.sqrt(24e3/Math.max(1,e.count)),.42,1.15);return{seed:this.layout.seedNum,gain:t,pointSize:2.9*(.62+.38*t)}}collectLampDefs(){let e=[],t=Jl(this.layout.seedNum^1715004);for(let n of this.layout.rooms){let r=Bf[n.theme],i=n.w*n.h,a=[];if(i>=34){let e=n.w>=n.h,t=.23;e?(a.push({x:n.wx-n.w*J*t,z:n.wz,axis:`x`}),a.push({x:n.wx+n.w*J*t,z:n.wz,axis:`x`})):(a.push({x:n.wx,z:n.wz-n.h*J*t,axis:`z`}),a.push({x:n.wx,z:n.wz+n.h*J*t,axis:`z`}))}else a.push({x:n.wx,z:n.wz,axis:n.w>=n.h?`x`:`z`});a.forEach((a,o)=>{let s=n.id===this.layout.startRoomId,c=t(),l=s?o===0||c<.7:o===0||c<.52,u=t(),d=l?o===0&&!s?u<.3?2:+(u<.72):u<.24?2:+(u<.62):0,f=n.w*J-2.4,p=n.h*J-2.4;e.push({kind:`room`,x:a.x,y:n.ceiling-.24,z:a.z,axis:a.axis,color:r.color,intensity:r.intensity*.84*(i>=34?.78:1)*n.lampScale,distance:r.distance,working:l,flicker:s&&o===0?0:d,phase:t()*20,roomId:n.id,width:Math.min(1.3,Math.max(.9,f)),depth:Math.min(.32,Math.max(.24,p))})})}let n=[];for(let e=0;e<25;e++)for(let t=0;t<25;t++)Y(this.layout.grid,t,e)===Au.Corridor&&n.push({x:t,z:e});let r=Math.max(4,Math.floor(n.length/9));for(let i=2;i<n.length&&e.length<40;i+=r){let r=n[i],a=Iu(r.x,r.z),o=Y(this.layout.grid,r.x+1,r.z)===Au.Corridor||Y(this.layout.grid,r.x-1,r.z)===Au.Corridor,s=t()<.46,c=t(),l=s?c<.34?2:+(c<.72):0;e.push({kind:`corridor`,x:a.x,y:Ou-.22,z:a.z,axis:o?`x`:`z`,color:0xffc98b,intensity:11,distance:10.5,working:s,flicker:l,phase:t()*20,roomId:-1,width:o?.95:.2,depth:o?.2:.95})}return e}unlockArchive(){if(!this.archiveUnlocked){this.archiveUnlocked=!0,this.archiveUnlockTime=this.now;for(let e of this.doors)e.open=!0,this.grid[e.cz*25+e.cx]=Au.Room,e.ledMat.emissive.setHex(8120831),e.ledMat.emissiveIntensity=2.8}}get isArchiveUnlocked(){return this.archiveUnlocked}takeCore(){this.coreTaken=!0,this.coreOrb.visible=!1,this.coreShell.visible=!1}setCoreTaken(e){this.coreTaken=e,this.coreOrb.visible=!e,this.coreShell.visible=!e}collectEcho(e){this.collectedEchoes.add(e);let t=this.echoAuras.find(t=>t.id===e);t&&(t.visible=!1,t.points.visible=!1)}forceLampFlicker(e,t,n=1.4){for(let r of this.lamps)(e<0||r.roomId===e)&&(r.kind===`room`||r.kind===`corridor`)&&(r.flickerUntil=Math.max(r.flickerUntil,t+n))}blackout(e,t=2.2){this.blackoutUntil=Math.max(this.blackoutUntil,e+t)}roomAt(e,t){let n=Math.floor(e/J),r=Math.floor(t/J);for(let e of this.layout.rooms)if(n>=e.x&&n<e.x+e.w&&r>=e.z&&r<e.z+e.h)return e;return null}resize(e,t,n){if(this.reflector){let r=Math.max(256,Math.floor(e*n*.5)),i=Math.max(256,Math.floor(t*n*.5)),a=this.reflector.getRenderTarget();(a.width!==r||a.height!==i)&&a.setSize(r,i)}}setQuality(e,t){this.tier=e,this.reflector&&(this.reflector.visible=e===`ultra`||e===`high`),t!==void 0&&t!==this.pointBudget&&this.pointGeos.length>0&&(this.pointBudget=t,this.rebuildPointCloud(t))}update(e,t,n,r){this.now=t,this.lastState=r,this.archiveUnlocked=r.archiveUnlocked,this.coreTaken=r.coreTaken,this.beaconStates=r.beaconsOn;let i=t;this.rng;for(let t of this.doors){let n=t.open||r.archiveUnlocked?1:0;t.openT=q(t.openT+Math.sign(n-t.openT)*e*.9,0,1);let i=eu(0,1,t.openT)*(J-.18);t.group.position.x=t.baseX+Math.cos(t.rot)*i,t.group.position.z=t.baseZ-Math.sin(t.rot)*i,t.group.visible=t.openT<.995}let a=i<this.blackoutUntil,o=[];for(let e of this.lamps){let s=e.working,c=e.baseColor,l=e.baseIntensity,u=1;if(e.kind===`beacon`){let t=!!r.beaconsOn[e.index];s=t,c=t?8120831:r.lockdown?0xff4b3d:0xffa34d,l=t?e.baseIntensity:.9,u=t?.92+.08*Math.sin(i*3.1+e.phase):.95}else if(e.kind===`core`)s=!r.coreTaken,c=7596287,u=.85+.15*Math.sin(i*2.2);else{if(r.lockdown&&(s=!0,c=0xff3f34,l=e.baseIntensity*.88),!s)u=0;else if(!r.reducedFlashes&&t<e.flickerUntil)u=Math.sin(i*56+e.phase*3.1)+Math.sin(i*31.7+e.phase)>.1?.12+.45*Math.abs(Math.sin(i*19+e.phase)):1.08;else if(!r.reducedFlashes&&e.flicker>0){let t=Math.sin(i*6.7+e.phase)*Math.sin(i*11.3+e.phase*1.7);(e.flicker>1?t>.42:t>.8)?u=.28:t>.3&&(u=.72)}r.lockdown&&(u*=.86+.14*Math.sin(i*2.4)),a&&(r.reducedFlashes?u*=.35:(s=!1,u=0))}if(r.reducedFlashes&&e.flicker>0&&s&&(u=Math.max(u,.82)),e.effectiveOn=s,e.effectiveIntensity=s?l*u:0,e.effectiveColor.setHex(c),e.glowSprite){let t=q(e.effectiveIntensity/Math.max(1,e.baseIntensity),0,1.25),n=e.glowSprite.material;n.color.copy(e.effectiveColor),n.opacity=q(t*(e.kind===`corridor`?.34:.46),0,.6),e.glowSprite.visible=t>.015,e.shaft&&e.shaftMat&&(e.shaft.visible=t>.02,e.shaftMat.uniforms.uPower.value=q(t,0,1.2),e.shaftMat.uniforms.uTime.value=i+e.phase,e.shaftMat.uniforms.uColor.value.copy(e.effectiveColor))}if(e.kind===`room`||e.kind===`corridor`){let t=s&&(e.working||r.lockdown)?2.5*u:0;e.glowMat.emissive.setHex(c),e.glowMat.emissiveIntensity=t}else if(e.kind===`beacon`){let t=!!r.beaconsOn[e.index];e.glowMat.emissive.setHex(c),e.glowMat.emissiveIntensity=t?3.2+.25*Math.sin(i*3.1+e.phase):r.lockdown?1.4:.72}else e.kind===`core`&&(e.glowMat.emissiveIntensity=r.coreTaken?0:2.4+.45*Math.sin(i*2.2));if(e.effectiveIntensity>.05){let t=e.x-n.x,r=e.y-n.y,i=e.z-n.z,a=t*t+r*r+i*i;a<1600&&o.push({lamp:e,dist2:a})}}o.sort((e,t)=>e.dist2-t.dist2);for(let e=0;e<this.pointLights.length;e++){let t=this.pointLights[e],n=o[e];if(!n){t.intensity=0;continue}let r=n.lamp;t.position.set(r.x,r.y-.15,r.z),t.color.copy(r.effectiveColor),t.intensity=r.effectiveIntensity,t.distance=r.distance,t.decay=2}this.beaconBeams.forEach((e,t)=>{let n=!!r.beaconsOn[t];e.mesh.visible=n,n&&(e.mat.uniforms.uTime.value=i,e.mat.uniforms.uPower.value=.82+.18*Math.sin(i*3.1+t*2.1))}),r.coreTaken||(this.coreOrb.rotation.y=i*.35,this.coreOrb.rotation.x=i*.17,this.coreOrb.position.y=1.34+Math.sin(i*1.6)*.045,this.coreShell.rotation.y=-i*.22,this.coreShell.rotation.z=i*.13,this.coreShell.position.y=this.coreOrb.position.y);for(let e of this.echoAuras){if(!e.visible)continue;let t=r.pulseIntensity*.55+.05;e.mat.opacity=.36+.14*Math.sin(i*1.9+e.phase)+t,e.points.rotation.y=i*.16+e.phase,e.points.position.y=.25+Math.sin(i*.9+e.phase)*.04}if(this.reflector){let e=this.reflector.material;e.uniforms.uTime.value=i,e.uniforms.uPulseRadius.value=r.pulseRadius,e.uniforms.uPulse.value=r.pulseIntensity,e.uniforms.uLockdown.value=+!!r.lockdown}let s=this.roomAt(n.x,n.z);s?(this.fogDensityTarget=s.fogDensity*(r.lockdown?1.12:1),this.fogColorTarget.setHex(s.fogColor)):(this.fogDensityTarget=Hf*(r.lockdown?1.12:1),this.fogColorTarget.setHex(Vf));let c=Math.min(1,e*1.7);this.fogDensityCur+=(this.fogDensityTarget-this.fogDensityCur)*c,this.fogColorCur.lerp(this.fogColorTarget,c),this.scene.fog instanceof In&&(this.scene.fog.density=this.fogDensityCur,this.scene.fog.color.copy(this.fogColorCur)),this.scene.background=this.fogColorCur.clone().multiplyScalar(.45),this.hemisphere.intensity=r.lockdown?.17:.26}atmosphereAt(e,t){return this.roomAt(e,t)}get activeLightCount(){return this.pointLights.reduce((e,t)=>e+ +(t.intensity>0),0)}get frameState(){return this.lastState}get beaconLampMeshes(){return this.beaconLeds}dispose(){this.lidar.dispose(),this.reflector&&(this.reflector.dispose(),this.scene.remove(this.reflector)),this.scene.traverse(e=>{let t=e;t.geometry&&!e.isSprite&&t.geometry.dispose()}),this.scene.clear()}},Gf=null,Kf=null;function qf(){if(Kf)return Kf;let e=document.createElement(`canvas`);e.width=128,e.height=128;let t=e.getContext(`2d`),n=t.createRadialGradient(64,64,0,64,64,64);n.addColorStop(0,`rgba(255,255,255,0.95)`),n.addColorStop(.1,`rgba(255,255,255,0.6)`),n.addColorStop(.3,`rgba(255,255,255,0.2)`),n.addColorStop(.62,`rgba(255,255,255,0.05)`),n.addColorStop(1,`rgba(255,255,255,0)`),t.fillStyle=n,t.fillRect(0,0,128,128);let r=new $i(e);return r.colorSpace=Re,Kf=r,r}function Jf(){if(Gf)return Gf;let e=document.createElement(`canvas`);e.width=64,e.height=64;let t=e.getContext(`2d`),n=t.createRadialGradient(32,32,0,32,32,32);n.addColorStop(0,`rgba(255,255,255,1)`),n.addColorStop(.22,`rgba(255,255,255,0.92)`),n.addColorStop(.5,`rgba(255,255,255,0.32)`),n.addColorStop(1,`rgba(255,255,255,0)`),t.fillStyle=n,t.fillRect(0,0,64,64);let r=new $i(e);return r.colorSpace=Re,Gf=r,r}function Yf(e){let t=e.getAttribute(`position`);if(!t)return 0;let n=0;for(let e=0;e+2<t.count;e+=3){let r=t.getX(e+1)-t.getX(e),i=t.getY(e+1)-t.getY(e),a=t.getZ(e+1)-t.getZ(e),o=t.getX(e+2)-t.getX(e),s=t.getY(e+2)-t.getY(e),c=t.getZ(e+2)-t.getZ(e),l=i*c-a*s,u=a*o-r*c,d=r*s-i*o;n+=.5*Math.sqrt(l*l+u*u+d*d)}return n}var Xf=.34,Zf=1.68,Qf=1.08,$f=1.3,ep=class{camera;canvas;x;z;yaw;pitch=0;vx=0;vz=0;keys=new Set;crouchToggle=!1;hidden=!1;sprinting=!1;crouching=!1;moving=!1;speed=0;bobPhase=0;bobAmount=0;stepAccum=0;trauma=0;sensitivity=1;invertY=!1;reducedMotion=!1;mouseLocked=!1;dragging=!1;lastMouseX=0;lastMouseY=0;fov=68;touchMove={x:0,y:0};touchSprint=!1;touchActive=!1;hidingYaw=0;hidingPitch=0;baseFov=68;tmpF=new U;onFootstep=null;onPointerLock=null;listeners=[];constructor(e,t,n,r,i,a){this.camera=e,this.canvas=t,this.x=n,this.z=r,this.yaw=i,e.rotation.order=`YXZ`,this.applySettings(a),this.attach(),this.applyCamera(0,0)}applySettings(e){this.sensitivity=e.sensitivity,this.invertY=e.invertY,this.reducedMotion=e.reducedMotion}on(e,t,n,r){e.addEventListener(t,n,r),this.listeners.push(()=>e.removeEventListener(t,n,r))}attach(){this.on(window,`keydown`,e=>{e.repeat&&e.code===`KeyC`||(this.keys.add(e.code),e.code===`KeyC`&&!this.hidden&&(this.crouchToggle=!this.crouchToggle))}),this.on(window,`keyup`,e=>{this.keys.delete(e.code)}),this.on(window,`blur`,()=>this.releaseKeys()),this.on(document,`visibilitychange`,()=>{document.hidden&&this.releaseKeys()}),this.on(document,`mousemove`,e=>{if(this.mouseLocked)this.addLook(e.movementX||0,e.movementY||0);else if(this.dragging){let t=e.clientX-this.lastMouseX,n=e.clientY-this.lastMouseY;this.lastMouseX=e.clientX,this.lastMouseY=e.clientY,this.addLook(t*1.15,n*1.15)}}),this.on(this.canvas,`mousedown`,e=>{e.button===0&&(this.dragging=!0,this.lastMouseX=e.clientX,this.lastMouseY=e.clientY)}),this.on(window,`mouseup`,()=>{this.dragging=!1}),this.on(this.canvas,`contextmenu`,e=>e.preventDefault()),this.on(document,`pointerlockchange`,()=>{let e=document.pointerLockElement===this.canvas;e!==this.mouseLocked&&(this.mouseLocked=e,this.onPointerLock?.(e))})}detach(){for(let e of this.listeners)e();this.listeners.length=0}releaseKeys(){this.keys.clear(),this.touchMove.x=0,this.touchMove.y=0,this.touchActive=!1,this.dragging=!1}requestLock(){try{let e=this.canvas.requestPointerLock?.();e&&typeof e.catch==`function`&&e.catch(()=>{})}catch{}}exitLock(){if(document.pointerLockElement===this.canvas)try{document.exitPointerLock()}catch{}}addLook(e,t){let n=.0021*this.sensitivity,r=e*n,i=t*n*(this.invertY?-1:1);this.hidden?(this.yaw=q(this.yaw-r,this.hidingYaw-.62,this.hidingYaw+.62),this.pitch=q(this.pitch-i,this.hidingPitch-.28,this.hidingPitch+.24)):(this.yaw-=r,this.pitch=q(this.pitch-i,-1.46,1.46))}setTouchMove(e,t){this.touchMove.x=q(e,-1,1),this.touchMove.y=q(t,-1,1),this.touchActive=Math.hypot(e,t)>.05}setTouchSprint(e){this.touchSprint=e}addTouchLook(e,t){this.addLook(e*1.25,t*1.25)}addTrauma(e){this.trauma=q(this.trauma+e,0,1)}teleport(e,t,n){this.x=e,this.z=t,this.vx=0,this.vz=0,n!==void 0&&(this.yaw=n),this.pitch=0,this.stepAccum=0,this.trauma=0}enterLocker(e,t,n){this.hidden=!0,this.x=e,this.z=t,this.vx=0,this.vz=0,this.hidingYaw=n,this.hidingPitch=0,this.yaw=n,this.pitch=0,this.crouchToggle=!1,this.setTouchMove(0,0)}exitLocker(e,t,n=this.hidingYaw){this.hidden=!1,this.x=e,this.z=t,this.yaw=n,this.pitch=0,this.vx=0,this.vz=0}canStand(e,t,n){for(let r=0;r<8;r++){let i=r/8*Math.PI*2,a=t+Math.cos(i)*Xf,o=n+Math.sin(i)*Xf,s=Y(e.grid,Math.floor(a/J),Math.floor(o/J));if(s!==Au.Room&&s!==Au.Corridor)return!1}for(let r of e.colliders)if(t>r.minX-Xf&&t<r.maxX+Xf&&n>r.minZ-Xf&&n<r.maxZ+Xf)return!1;return!0}update(e,t,n){let r=this.keys,i=0,a=0;if(this.sprinting=!1,this.moving=!1,this.hidden)this.vx=0,this.vz=0,this.crouching=!0,this.bobAmount+=(0-this.bobAmount)*Math.min(1,e*6);else{(r.has(`KeyW`)||r.has(`ArrowUp`))&&(a+=1),(r.has(`KeyS`)||r.has(`ArrowDown`))&&--a,(r.has(`KeyD`)||r.has(`ArrowRight`))&&(i+=1),(r.has(`KeyA`)||r.has(`ArrowLeft`))&&--i,this.touchActive&&(i+=this.touchMove.x,a+=-this.touchMove.y);let n=Math.hypot(i,a);n>1&&(i/=n,a/=n,n=1);let o=r.has(`ControlLeft`)||r.has(`ControlRight`)||this.crouchToggle;this.crouching=o;let s=(r.has(`ShiftLeft`)||r.has(`ShiftRight`)||this.touchSprint)&&a>.25&&!o&&n>.1;this.sprinting=s;let c=o?1.72:s?5.3:3.3,l=-Math.sin(this.yaw),u=-Math.cos(this.yaw),d=Math.cos(this.yaw),f=-Math.sin(this.yaw),p=(l*a+d*i)*c,m=(u*a+f*i)*c,h=1-Math.exp(-(n>.05?13:16)*e);this.vx+=(p-this.vx)*h,this.vz+=(m-this.vz)*h;let g=this.vx*e,_=this.vz*e,v=this.x,y=this.z;Math.abs(g)>1e-6&&(this.canStand(t,this.x+g,this.z)?this.x+=g:this.vx=0),Math.abs(_)>1e-6&&(this.canStand(t,this.x,this.z+_)?this.z+=_:this.vz=0);let b=Math.hypot(this.x-v,this.z-y);this.speed=e>0?b/e:0,this.moving=b>.002,this.moving||(this.vx*=Math.max(0,1-e*8),this.vz*=Math.max(0,1-e*8)),this.bobPhase+=b*(s?2.35:o?2.7:2.25);let x=this.moving?s?1:o?.34:.62:0;this.bobAmount+=(x-this.bobAmount)*Math.min(1,e*7),this.stepAccum+=b;let S=s?2.5:o?1.55:2;this.stepAccum>=S&&(this.stepAccum-=S,this.onFootstep?.(s,o))}this.trauma=Math.max(0,this.trauma-e*1.35);let o=this.hidden?60:this.sprinting?74:this.crouching?64:this.baseFov;this.fov+=(o-this.fov)*Math.min(1,e*4.5),this.applyCamera(e,n)}applyCamera(e,t){let n=this.camera,r=this.reducedMotion?.25:1,i=this.bobAmount*r,a=this.hidden?$f:this.crouching?Qf:Zf,o=Math.sin(t*1.35)*.008+Math.sin(t*.62+1.3)*.004,s=Math.sin(this.bobPhase*2)*.032*i+o*r,c=Math.cos(this.bobPhase)*.026*i+Math.sin(t*.67)*.004*r,l=Math.cos(this.yaw),u=-Math.sin(this.yaw),d=t,f=this.trauma*this.trauma,p=f*(Math.sin(d*37.1)+Math.sin(d*61.7)*.5)*.045,m=f*(Math.sin(d*43.3+1.2)+Math.sin(d*71.1)*.5)*.045,h=f*Math.sin(d*29.1+.4)*.035;n.position.set(this.x+l*c+Math.cos(this.yaw)*p,a+s+m,this.z+u*c+Math.sin(this.yaw)*p);let g=Math.cos(this.bobPhase)*.006*i+h+Math.sin(d*.7+.3)*.0024*r;n.rotation.set(this.pitch+m*.35,this.yaw,g),Math.abs(n.fov-this.fov)>.01&&(n.fov=this.fov,n.updateProjectionMatrix()),this.tmpF.set(-Math.sin(this.yaw),0,-Math.cos(this.yaw))}get forward(){return this.tmpF.set(-Math.sin(this.yaw),0,-Math.cos(this.yaw))}get eyeY(){return this.hidden?$f:this.crouching?Qf:Zf}},tp=1.56,np=[.004,2.47,.092],rp=[1.3,1.1,1.22],ip=[0,-.03,-.004],ap=[np[0]+ip[0]*rp[0],np[1]+ip[1]*rp[1],np[2]+ip[2]*rp[2]],op=[.004,2.39,.048],sp={sx:-.3,sy:2.245,upper:.7,fore:.72,side:-1},cp={sx:.285,sy:2.205,upper:.72,fore:.74,side:1},lp={hx:-.113,thigh:.77,shin:.66,side:-1},up={hx:.116,thigh:.765,shin:.66,side:1},dp=1.5,fp=sp.sy-sp.upper,pp=fp-sp.fore,mp=cp.sy-cp.upper,hp=mp-cp.fore,gp={armLUpper:sp.upper,armLFore:sp.fore,armRUpper:cp.upper,armRFore:cp.fore,handDrop:.3},_p=[[0,tp,0],op,np,[sp.sx,sp.sy,0],[sp.sx,fp,0],[sp.sx,pp,.012],[cp.sx,cp.sy,0],[cp.sx,mp,0],[cp.sx,hp,.012],[lp.hx,dp,0],[lp.hx,dp-lp.thigh,0],[up.hx,dp,0],[up.hx,dp-up.thigh,0],ap];function vp(e,t,n){let r=Math.max(0,Math.min(1,.5+.5*(t-e)/n));return t+(e-t)*r-n*r*(1-r)}function yp(e,t,n){return-vp(-e,-t,n)}function bp(e,t,n){let r=Math.max(0,Math.min(1,(e-t)/(n-t)));return r*r*(3-2*r)}function xp(e,t,n,r){let i=(e-r[0])/r[3],a=(t-r[1])/r[4],o=(n-r[2])/r[5],s=Math.sqrt(i*i+a*a+o*o);if(s<1e-6)return-Math.min(r[3],r[4],r[5]);let c=i/r[3],l=a/r[4],u=o/r[5],d=Math.sqrt(c*c+l*l+u*u);return s*(s-1)/d}function Sp(e,t,n,r){let i=r[3]-r[0],a=r[4]-r[1],o=r[5]-r[2],s=e-r[0],c=t-r[1],l=n-r[2],u=i*i+a*a+o*o,d=u>1e-9?(s*i+c*a+l*o)/u:0;d=d<0?0:d>1?1:d;let f=s-i*d,p=c-a*d,m=l-o*d;return Math.sqrt(f*f+p*p+m*m)-(r[6]+(r[7]-r[6])*d)}function Cp(e,t,n,r){let i=r.box;if(e<i[0]||e>i[3]||t<i[1]||t>i[4]||n<i[2]||n>i[5])return 9;let a=9;for(let i of r.ells)a=vp(a,xp(e,t,n,i),i[6]);for(let i of r.caps)a=vp(a,Sp(e,t,n,i),i[8]);if(r.subs)for(let i of r.subs)a=yp(a,-xp(e,t,n,i),i[6]);if(r.subCaps)for(let i of r.subCaps)a=yp(a,-Sp(e,t,n,i),i[8]);return a}function wp(){let e=[[.006,1.5,0,.135,.115,.095,.04],[0,1.44,-.02,.13,.09,.09,.04],[.004,1.62,.012,.095,.12,.075,.04],[.002,1.76,.008,.082,.11,.07,.035],[-.006,1.94,0,.165,.19,.105,.045],[-.004,2.09,.012,.195,.14,.115,.045],[.008,2.09,-.085,.15,.15,.065,.05],[.004,2.05,-.06,.14,.18,.06,.045],[-.27,2.235,-.005,.06,.075,.065,.05],[.255,2.185,0,.055,.065,.06,.045],[-.095,1.48,0,.06,.1,.075,.04],[.095,1.465,0,.058,.095,.072,.04],[-.08,2.08,.078,.075,.065,.04,.03],[.078,2.06,.075,.07,.06,.038,.03],[-.11,2.08,-.1,.06,.1,.03,.03],[.108,2.055,-.092,.058,.095,.028,.03]],t=[[.008,2.24,-.01,.004,2.4,.05,.06,.045,.04],[.004,2.4,.05,.004,2.49,.084,.045,.042,.035],[-.04,2.27,.04,-.018,2.45,.095,.012,.009,.02],[.048,2.26,.038,.026,2.44,.093,.011,.008,.02],[-.02,2.29,-.005,-.21,2.225,-.012,.038,.04,.045],[.026,2.28,-.005,.205,2.18,-.012,.036,.034,.045],[-.015,2.255,.105,-.235,2.245,.025,.016,.016,.015],[.015,2.225,.105,.225,2.205,.025,.015,.015,.015],[.004,2.24,.118,0,1.9,.11,.017,.014,.015],[-.04,1.53,.09,-.13,1.47,.02,.016,.014,.015],[.04,1.52,.088,.13,1.46,.02,.015,.013,.015]];for(let e=0;e<9;e++){let n=1.55+e*.085,r=.004+Math.sin(e*.7)*.014;t.push([r,n,-.118-(e>5?.012:0),r+.002,n+.04,-.116,.021,.019,.018])}for(let e=0;e<5;e++){let n=2.17-e*.058;t.push([-.025,n,.118,-.155,n-.03,.045,.013,.011,.012]),t.push([.03,n-.004,.116,.15,n-.034,.043,.012,.01,.012])}return{box:[-.47,1.3,-.26,.43,2.5,.26],ells:e,caps:t,subs:[[.004,2.245,.12,.018,.014,.02,.008],[.004,1.66,.095,.012,.012,.02,.006],[.004,2.32,.075,.018,.03,.02,.008],[.002,1.7,.1,.07,.1,.03,.012],[-.12,1.72,.03,.03,.1,.05,.012],[.12,1.7,.03,.028,.095,.048,.012]],subCaps:[[.002,1.84,.108,.002,1.58,.1,.006,.006,.006],[-.06,1.78,.1,.06,1.78,.1,.006,.006,.006],[-.055,1.7,.1,.055,1.7,.1,.006,.006,.006],[-.045,2.33,.06,.045,2.33,.06,.007,.007,.006],[-.04,2.29,.07,.04,2.29,.07,.006,.006,.006]]}}function Tp(e){let{sx:t,sy:n,upper:r,fore:i,side:a}=e,o=n-r,s=o-i,c=[[t-a*.01,n-.03,-.005,.052,.08,.058,.04],[t+a*.004,n-r*.4,.018,.038,r*.22,.042,.03],[t-a*.004,n-r*.45,-.02,.036,r*.23,.038,.03],[t,o,0,.042,.05,.045,.03],[t+a*.004,o-i*.25,.018,.04,i*.2,.04,.03],[t-a*.004,o-i*.3,-.018,.034,i*.2,.035,.03],[t,s-.03,.012,.028,.045,.02,.025],[t,s-.085,.018,.04,.032,.018,.025]],l=[[t,n-.02,0,t,o,.002,.046,.034,.03],[t+a*.012,o,.01,t+a*.008,s,.018,.026,.014,.02],[t-a*.012,o,-.008,t-a*.006,s,.006,.022,.012,.02],[t,o-.04,-.045,t,o+.05,-.04,.012,.009,.015],[t-a*.01,o-i*.55,.03,t-a*.006,s+.01,.022,.008,.006,.012],[t-.03,s-.1,.03,t+.03,s-.1,.03,.01,.01,.012]],u=[[t,o+.01,.045,.03,.012,.02,.006],[t,s+.01,.03,.026,.008,.015,.005],[t,s-.075,.04,.025,.02,.012,.006]],d=Math.min(t,t-.012)-.16,f=Math.max(t,t+.012)+.16;return{box:[d,s-.22,-.12,f,n+.15,.15],ells:c,caps:l,subs:u}}function Ep(e){let{hx:t,thigh:n,shin:r,side:i}=e,a=dp-n,o=a-r,s=[[t,1.47,0,.075,.115,.075,.04],[t+i*.005,dp-n*.45,.022,.055,n*.28,.058,.035],[t-i*.004,dp-n*.5,-.022,.05,n*.26,.052,.035],[t,a,.005,.048,.062,.05,.03],[t,a+.005,.045,.026,.035,.02,.025],[t,a-r*.28,-.03,.045,r*.22,.05,.03],[t+i*.003,a-r*.35,.012,.035,r*.22,.038,.03],[t,o,-.004,.03,.035,.035,.025],[t,.05,-.04,.034,.032,.038,.025],[t+i*.004,.06,.06,.038,.032,.075,.03],[t+i*.006,.04,.14,.045,.028,.035,.025]],c=[[t,dp,0,t,a,.002,.075,.045,.035],[t,a-.02,.035,t,o,.02,.018,.012,.015],[t+i*.03,a-.04,-.01,t+i*.02,o,-.005,.012,.009,.015],[t,a-r*.5,-.045,t,.08,-.05,.012,.01,.015],[t-i*.03,o,0,t+i*.03,o,0,.012,.012,.015]],l=[[t,a-.02,-.045,.035,.012,.02,.006],[t,1.42,.06,.05,.012,.02,.006],[t,o+.02,.03,.025,.008,.015,.005]],u=-i,d=[-.036,-.021,-.007,.008,.024],f=[.03,.036,.034,.032,.044];for(let e=0;e<5;e++){let n=t+d[e]*u;c.push([n,.031,.165,n+d[e]*u*.25,.029,.165+f[e],.016,.0125,.022])}return{box:[t-.14,0,-.12,t+.14,1.67,.27],ells:s,caps:c,subs:l}}var Dp=wp(),Op=Tp(sp),kp=Tp(cp),Ap=Ep(lp),jp=Ep(up),Mp=[-.155,-.18,-.17,.155,.35,.175],Np=[[0,.125,-.035,.07,.09,.085,.015],[.012,.19,-.06,.026,.035,.04,.015],[.003,.02,.035,.06,.105,.07,.018],[.006,-.04,.05,.055,.06,.045,.015],[-.004,-.095,.085,.032,.034,.03,.012],[-.065,.035,.075,.028,.024,.038,.012],[.063,.027,.07,.026,.022,.036,.012],[-.04,.105,.095,.034,.018,.028,.01],[.042,.097,.092,.032,.017,.027,.01],[-.082,.075,.02,.012,.034,.024,.01],[.08,.067,.018,.011,.032,.022,.01],[-.055,-.06,.018,.022,.028,.028,.01],[.062,-.066,.016,.026,.032,.03,.01]],Pp=[[-.078,.105,.1,-.005,.11,.108,.016,.015,.008],[-.005,.11,.108,.075,.095,.095,.014,.013,.008],[-.052,.02,.095,-.034,-.04,.086,.011,.011,.007],[.05,.015,.092,.036,-.038,.084,.01,.01,.007],[-.05,-.002,.105,0,.006,.115,.012,.012,.007],[0,.006,.115,.052,-.006,.1,.011,.011,.007],[-.042,-.072,.098,.006,-.08,.106,.012,.012,.007],[.006,-.08,.106,.048,-.068,.094,.012,.011,.007],[-.056,-.055,.022,-.024,-.094,.082,.018,.016,.009],[.062,-.062,.02,.024,-.096,.084,.02,.017,.009],[-.03,-.125,.01,-.052,-.055,0,.016,.014,.018],[.032,-.122,.008,.054,-.056,0,.016,.014,.018]],Fp=[[-.05,.075,.125,.055,.045,.085,.005],[.052,.065,.12,.05,.04,.08,.005],[-.066,-.01,.07,.042,.075,.055,.008],[.064,-.018,.065,.038,.068,.052,.008],[-.1,.09,.03,.025,.055,.05,.008],[.098,.082,.028,.023,.05,.045,.008],[.002,-.04,.125,.058,.062,.085,.004],[.002,.04,.125,.013,.032,.035,.005],[.002,.085,.12,.014,.012,.018,.005],[-.06,-.025,.1,.016,.06,.04,.006],[.002,.15,.08,.05,.008,.02,.005],[-.004,-.11,.105,.006,.018,.012,.004]],Ip=[[-.036,-.04,.11,-.08,.012,.07,.006,.008,.006],[.04,-.042,.108,.07,-.016,.075,.005,.006,.006],[-.052,.048,.105,-.022,.038,.11,.005,.005,.004],[.054,.04,.102,.026,.03,.108,.005,.005,.004]];function Lp(e,t,n){let r=Mp;if(e<r[0]||e>r[3]||t<r[1]||t>r[4]||n<r[2]||n>r[5])return 9;let i=9;for(let r of Np)i=vp(i,xp(e,t,n,r),r[6]);for(let r of Pp)i=vp(i,Sp(e,t,n,r),r[8]);for(let r of Fp)i=yp(i,-xp(e,t,n,r),r[6]);for(let r of Ip)i=yp(i,-Sp(e,t,n,r),r[8]);return i}function Rp(e,t,n){let r=Lp((e-np[0])/rp[0],(t-np[1])/rp[1],(n-np[2])/rp[2]);return r>8?9:r*1.1}function zp(e,t,n){let r=Cp(e,t,n,Dp);return r=vp(r,Cp(e,t,n,Op),.08),r=vp(r,Cp(e,t,n,kp),.08),r=vp(r,Cp(e,t,n,Ap),.032),r=vp(r,Cp(e,t,n,jp),.032),r=vp(r,Rp(e,t,n),.04)}var Bp=[-.46,0,-.2],Vp=[.44,2.9,.36],Hp=.015,Up=null,Wp=[{i:0,a:[0,1.5,0],b:[0,2.26,.01]},{i:1,a:[.004,2.27,.012],b:[.004,2.43,.068]},{i:2,a:[np[0],np[1]-.03,np[2]-.02],b:[np[0],np[1]+.27,np[2]-.08]},{i:3,a:[sp.sx,sp.sy,0],b:[sp.sx,fp,0]},{i:4,a:[sp.sx,fp,0],b:[sp.sx,pp,.012]},{i:5,a:[sp.sx,pp-.01,.014],b:[sp.sx,pp-.24,.04]},{i:6,a:[cp.sx,cp.sy,0],b:[cp.sx,mp,0]},{i:7,a:[cp.sx,mp,0],b:[cp.sx,hp,.012]},{i:8,a:[cp.sx,hp-.01,.014],b:[cp.sx,hp-.24,.04]},{i:9,a:[-.113,1.5,0],b:[-.113,.73,0]},{i:10,a:[-.113,.72,0],b:[-.113,.035,.18]},{i:11,a:[.116,1.5,0],b:[.116,.735,0]},{i:12,a:[.116,.725,0],b:[.116,.04,.18]}];function Gp(e,t,n,r,i){let a=Array(14).fill(0);for(let r of Wp){let i=e-r.a[0],o=t-r.a[1],s=n-r.a[2],c=r.b[0]-r.a[0],l=r.b[1]-r.a[1],u=r.b[2]-r.a[2],d=(i*c+o*l+s*u)/(c*c+l*l+u*u);d=d<0?0:d>1?1:d;let f=i-c*d,p=o-l*d,m=s-u*d,h=Math.sqrt(f*f+p*p+m*m);a[r.i]=1/(h+.022)**3}let o=(e-np[0])/rp[0],s=(t-np[1])/rp[1],c=(n-np[2])/rp[2],l=bp(s,-.165,-.055)*(1-bp(Math.abs(o),.11,.17))*(1-bp(-c,.14,.2));if(l>0){let e=a[2]+l*(a[1]+a[0]);a[1]*=1-l,a[0]*=1-l;let t=bp(s,-.008,-.06)*bp(c,-.04,.01)*(1-bp(Math.abs(o),.075,.11));a[13]=e*t,a[2]=e*(1-t)}let u=a.map((e,t)=>[t,e]).filter(e=>e[1]>1e-6).sort((e,t)=>t[1]-e[1]).slice(0,3),d=u.reduce((e,t)=>e+t[1],0)||1;for(let e=0;e<3;e++)r[e]=u[e]?u[e][0]:0,i[e]=u[e]?u[e][1]/d:0}function Kp(e,t,n,r){let i=.004,a=zp(e+i,t,n)-zp(e-i,t,n),o=zp(e,t+i,n)-zp(e,t-i,n),s=zp(e,t,n+i)-zp(e,t,n-i),c=Math.sqrt(a*a+o*o+s*s)||1;return r[0]=a/c,r[1]=o/c,r[2]=s/c,c/(2*i)}function qp(){if(Up)return Up;let e=Math.ceil((Vp[0]-Bp[0])/Hp)+1,t=Math.ceil((Vp[1]-Bp[1])/Hp)+1,n=Math.ceil((Vp[2]-Bp[2])/Hp)+1,r=new Float32Array(e*t*n);for(let i=0;i<n;i++){let n=Bp[2]+i*Hp;for(let a=0;a<t;a++){let o=Bp[1]+a*Hp,s=(i*t+a)*e;for(let t=0;t<e;t++)r[s+t]=zp(Bp[0]+t*Hp,o,n)}}let i=e-1,a=t-1,o=n-1,s=new Int32Array(i*a*o).fill(-1),c=[],l=[[0,1],[2,3],[4,5],[6,7],[0,2],[1,3],[4,6],[5,7],[0,4],[1,5],[2,6],[3,7]],u=new Float32Array(8);for(let n=0;n<o;n++)for(let o=0;o<a;o++)for(let d=0;d<i;d++){let f=0;for(let i=0;i<8;i++){let a=r[((n+(i>>2&1))*t+(o+(i>>1&1)))*e+(d+(i&1))];u[i]=a,a<0&&(f|=1<<i)}if(f===0||f===255)continue;let p=0,m=0,h=0,g=0;for(let[e,t]of l){let n=u[e],r=u[t];if(n<0==r<0)continue;let i=n/(n-r),a=e&1,o=e>>1&1,s=e>>2&1,c=t&1,l=t>>1&1,d=t>>2&1;p+=a+(c-a)*i,m+=o+(l-o)*i,h+=s+(d-s)*i,g++}let _=c.length/3;c.push(Bp[0]+(d+p/g)*Hp,Bp[1]+(o+m/g)*Hp,Bp[2]+(n+h/g)*Hp),s[(n*a+o)*i+d]=_}let d=c.length/3,f=new Float32Array(c),p=new Float32Array(d*3),m=new Float32Array(d*2),h=new Float32Array(d*3),g=new Uint16Array(d*4),_=new Float32Array(d*4),v=[0,1,0],y=[0,0,0],b=[0,0,0];for(let e=0;e<d;e++){let t=f[e*3],n=f[e*3+1],r=f[e*3+2];Kp(t,n,r,v),p[e*3]=v[0],p[e*3+1]=v[1],p[e*3+2]=v[2];let i=1-Math.max(0,Math.min(1,zp(t+v[0]*.035,n+v[1]*.035,r+v[2]*.035)/.035)),a=1-Math.max(0,Math.min(1,zp(t+v[0]*.09,n+v[1]*.09,r+v[2]*.09)/.09)),o=1-Math.max(0,Math.min(1,zp(t+v[0]*.2,n+v[1]*.2,r+v[2]*.2)/.2)),s=Math.max(.18,1-i*.74-a*.42-o*.24),c=.9+.07*Math.sin(t*9.1+n*5.3)*Math.sin(n*7.7+r*11.3)+.04*Math.sin(r*17-n*3.1),l=Math.min(1,s*1.02+.02)*c;h[e*3]=l*.97,h[e*3+1]=l,h[e*3+2]=l*.985;let u=Math.abs(v[0]),d=Math.abs(v[1]),x=Math.abs(v[2]);d>=u&&d>=x?(m[e*2]=t*1.15+.31,m[e*2+1]=r*1.15+.17):u>=x?(m[e*2]=r*1.15+.53,m[e*2+1]=n*1.15):(m[e*2]=t*1.15+.11,m[e*2+1]=n*1.15+.43),Gp(t,n,r,y,b);for(let t=0;t<3;t++)g[e*4+t]=y[t],_[e*4+t]=b[t]}let x=(e,t,n)=>s[(n*a+t)*i+e],S=[],C=(e,t,n,r,i,a,o)=>{if(e<0||t<0||n<0||r<0)return;let s=f[e*3],c=f[e*3+1],l=f[e*3+2],u=f[t*3]-s,d=f[t*3+1]-c,p=f[t*3+2]-l,m=f[n*3]-s,h=f[n*3+1]-c,g=f[n*3+2]-l,_=d*g-p*h,v=p*m-u*g,y=u*h-d*m;_*i+v*a+y*o>=0?S.push(e,t,n,e,n,r):S.push(e,n,t,e,r,n)},w=(n,i,a)=>r[(a*t+i)*e+n];for(let r=1;r<n-1;r++)for(let n=1;n<t-1;n++)for(let t=0;t<e-1;t++){let e=w(t,n,r),i=w(t+1,n,r);if(e<0==i<0)continue;let a=e<0?1:-1;C(x(t,n-1,r-1),x(t,n,r-1),x(t,n,r),x(t,n-1,r),a,0,0)}for(let r=1;r<n-1;r++)for(let n=0;n<t-1;n++)for(let t=1;t<e-1;t++){let e=w(t,n,r),i=w(t,n+1,r);if(e<0==i<0)continue;let a=e<0?1:-1;C(x(t-1,n,r-1),x(t-1,n,r),x(t,n,r),x(t,n,r-1),0,a,0)}for(let r=0;r<n-1;r++)for(let n=1;n<t-1;n++)for(let t=1;t<e-1;t++){let e=w(t,n,r),i=w(t,n,r+1);if(e<0==i<0)continue;let a=e<0?1:-1;C(x(t-1,n-1,r),x(t,n-1,r),x(t,n,r),x(t-1,n,r),0,0,a)}return Up={positions:f,normals:p,uvs:m,colors:h,skinIndex:g,skinWeight:_,indices:new Uint32Array(S)}}var Jp=null;function Yp(){if(Jp)return Jp;let e=Jl(356769),n=document.createElement(`canvas`);n.width=512,n.height=512;let r=n.getContext(`2d`);r.fillStyle=`rgb(64,70,66)`,r.fillRect(0,0,512,512);let i=[[140,144,132],[34,44,48],[86,98,92],[92,62,54],[18,24,28],[160,162,148]];for(let t=0;t<220;t++){let t=e()*512,n=e()*512,a=16+e()*120,o=i[Math.floor(e()*i.length)],s=r.createRadialGradient(t,n,0,t,n,a),c=.16+e()*.3;s.addColorStop(0,`rgba(${o[0]},${o[1]},${o[2]},${c})`),s.addColorStop(1,`rgba(${o[0]},${o[1]},${o[2]},0)`),r.fillStyle=s,r.fillRect(t-a,n-a,a*2,a*2)}for(let t=0;t<44;t++){let t=e()*512,n=e()*512,i=30+e()*70,a=r.createRadialGradient(t,n,0,t,n,i);a.addColorStop(0,`rgba(52,32,44,${.16+e()*.16})`),a.addColorStop(1,`rgba(52,32,44,0)`),r.fillStyle=a,r.fillRect(t-i,n-i,i*2,i*2)}for(let t=0;t<22;t++){let t=e()*512,n=e()*512,i=8+e()*24,a=r.createRadialGradient(t,n,0,t,n,i);a.addColorStop(0,`rgba(8,12,14,${.5+e()*.3})`),a.addColorStop(.55,`rgba(30,20,22,${.28+e()*.2})`),a.addColorStop(1,`rgba(20,16,18,0)`),r.fillStyle=a,r.fillRect(t-i,n-i,i*2,i*2)}for(let t=0;t<170;t++){let t=e()*512,n=e()*512,i=20+e()*150;r.strokeStyle=e()<.55?`rgba(12,20,22,${.08+e()*.16})`:`rgba(140,150,140,${.04+e()*.1})`,r.lineWidth=1+e()*4,r.beginPath(),r.moveTo(t,n),r.bezierCurveTo(t+(e()-.5)*10,n+i*.4,t+(e()-.5)*14,n+i*.8,t+(e()-.5)*8,n+i),r.stroke()}for(let t=0;t<72;t++){let t=e()*512,n=e()*512;r.strokeStyle=e()<.72?`rgba(10,28,40,${.4+e()*.34})`:`rgba(66,22,22,${.3+e()*.26})`,r.lineCap=`round`,r.lineWidth=1+e()*1.6,r.beginPath(),r.moveTo(t,n);let i=5+Math.floor(e()*7);for(let a=0;a<i;a++)t+=(e()-.5)*34+8,n+=(e()-.35)*26,r.lineTo(t,n),e()<.35&&(r.moveTo(t,n),r.lineTo(t+(e()-.5)*26,n+(e()-.2)*20),r.moveTo(t,n));r.stroke()}for(let t=0;t<9e3;t++){let t=e()*512,n=e()*512;r.fillStyle=e()<.6?`rgba(8,14,16,${.08+e()*.2})`:`rgba(182,190,176,${.04+e()*.12})`;let i=.6+e()*1.7;r.fillRect(t,n,i,i)}for(let t=0;t<520;t++){let t=e()*512,n=e()*512;r.strokeStyle=`rgba(6,12,14,${.08+e()*.16})`,r.lineWidth=.7+e()*1.2,r.beginPath(),r.moveTo(t,n),r.lineTo(t+(e()-.5)*22,n+(e()-.5)*10),r.stroke()}let a=new $i(n);a.colorSpace=Re,a.wrapS=a.wrapT=t,a.anisotropy=4;let o=document.createElement(`canvas`);o.width=512,o.height=512;let s=o.getContext(`2d`);s.fillStyle=`rgb(128,128,128)`,s.fillRect(0,0,512,512);for(let t=0;t<360;t++){let t=e()*512,n=e()*512,r=5+e()*38,i=s.createRadialGradient(t,n,0,t,n,r),a=e()<.5?62:196;i.addColorStop(0,`rgba(${a},${a},${a},0.22)`),i.addColorStop(1,`rgba(${a},${a},${a},0)`),s.fillStyle=i,s.fillRect(t-r,n-r,r*2,r*2)}for(let t=0;t<6e3;t++){let t=e()*512,n=e()*512;s.fillStyle=e()<.5?`rgba(36,36,36,${.1+e()*.3})`:`rgba(224,224,224,${.08+e()*.22})`;let r=.8+e()*2.2;s.fillRect(t,n,r,r)}for(let t=0;t<420;t++){let t=e()*512,n=e()*512;s.strokeStyle=`rgba(28,28,28,${.12+e()*.3})`,s.lineWidth=.8+e(),s.beginPath(),s.moveTo(t,n),s.lineTo(t+(e()-.5)*30,n+(e()-.5)*14),s.stroke()}let c=new $i(o);c.wrapS=c.wrapT=t;let l=document.createElement(`canvas`);l.width=512,l.height=512;let u=l.getContext(`2d`);u.fillStyle=`rgb(234,234,234)`,u.fillRect(0,0,512,512);for(let t=0;t<80;t++){let t=e()*512,n=e()*512,r=14+e()*70,i=u.createRadialGradient(t,n,0,t,n,r),a=112+Math.floor(e()*52);i.addColorStop(0,`rgba(${a},${a},${a},${.4+e()*.35})`),i.addColorStop(1,`rgba(${a},${a},${a},0)`),u.fillStyle=i,u.fillRect(t-r,n-r,r*2,r*2)}for(let t=0;t<90;t++){let t=e()*512,n=e()*512,r=18+e()*120;u.strokeStyle=`rgba(88,88,88,${.25+e()*.3})`,u.lineWidth=1+e()*3,u.beginPath(),u.moveTo(t,n),u.quadraticCurveTo(t+(e()-.5)*12,n+r*.5,t+(e()-.5)*8,n+r),u.stroke()}for(let t=0;t<260;t++){let t=e()*512,n=e()*512;u.fillStyle=`rgba(60,60,60,${.35+e()*.35})`;let r=1+e()*3.5;u.beginPath(),u.ellipse(t,n,r,r*1.4,0,0,Math.PI*2),u.fill()}let d=new $i(l);return d.wrapS=d.wrapT=t,Jp={map:a,bump:c,rough:d}}function Xp(e,t,n=[0,0,0],r=[1,1,1]){let i=new $t().compose(new U(t[0],t[1],t[2]),new At().setFromEuler(new un(n[0],n[1],n[2])),new U(r[0],r[1],r[2]));return e.applyMatrix4(i),e}function Zp(e,t,n,r,i,a,o=[0,0,0],s=14){return Xp(new la(1,s,Math.max(8,Math.round(s*.66))),[r,i,a],o,[e,t,n])}function Qp(e,t,n,r,i=8){let a=new U(e[0],e[1],e[2]),o=new U(t[0],t[1],t[2]),s=o.clone().sub(a),c=new ia(r,n,Math.max(.001,s.length()),i,2,!0),l=new At().setFromUnitVectors(new U(0,1,0),s.normalize()),u=new $t().compose(a.clone().add(o).multiplyScalar(.5),l,new U(1,1,1));return c.applyMatrix4(u),c}function $p(e,t,n,r=7){for(let i=0;i<t.length-1;i++)e.push(Qp(t[i],t[i+1],n[i],n[i+1],r)),i>0&&e.push(Zp(n[i]*1.06,n[i]*1.06,n[i]*1.06,t[i][0],t[i][1],t[i][2],[0,0,0],8))}function em(e){if(e.length===1)return e[0];let t=xd(e,!1);for(let t of e)t.dispose();if(!t)throw Error(`Still geometry merge failed`);return t}function tm(e,t){return e.translate(-t[0],-t[1],-t[2]),e}function nm(e,t=.9){let n=e.getAttribute(`position`).count,r=new Float32Array(n*3);return r.fill(t),e.setAttribute(`color`,new gr(r,3)),e}function rm(e){return[np[0]+e[0]*rp[0],np[1]+e[1]*rp[1],np[2]+e[2]*rp[2]]}function im(e,t={}){let n=Jl(e^358929),r=t.density??1,i=Yp(),a=qp(),o={uStillTime:{value:0},uStillShimmer:{value:0},uStillRim:{value:t.jumpscare?1.15:.95},uStillRimColor:{value:new G(8377318)}},s=new Sa({map:i.map,bumpMap:i.bump,bumpScale:.5,roughnessMap:i.rough,roughness:1,color:9080966,metalness:0,specularIntensity:.22,clearcoat:0,vertexColors:!0,emissive:new G(0),emissiveIntensity:0});s.onBeforeCompile=e=>{let t=e.uniforms;t.uStillTime=o.uStillTime,t.uStillShimmer=o.uStillShimmer,t.uStillRim=o.uStillRim,t.uStillRimColor=o.uStillRimColor,e.vertexShader=`uniform float uStillTime;
uniform float uStillShimmer;
`+e.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
         float stillN1 = sin(position.x * 23.0 + uStillTime * 2.1) * sin(position.y * 19.0 - uStillTime * 1.7) * sin(position.z * 21.0 + uStillTime * 1.3);
         float stillN2 = sin(position.x * 57.0 - uStillTime * 3.3) * sin(position.y * 49.0 + uStillTime * 2.6);
         transformed += objectNormal * ((stillN1 * 0.012 + stillN2 * 0.0045) * (0.5 + uStillShimmer * 1.15));`),e.fragmentShader=`uniform float uStillTime;
uniform float uStillShimmer;
uniform float uStillRim;
uniform vec3 uStillRimColor;
`+e.fragmentShader.replace(`#include <emissivemap_fragment>`,`#include <emissivemap_fragment>
         vec3 stillView = normalize(vViewPosition);
         float stillFres = pow(1.0 - clamp(abs(dot(normalize(normal), stillView)), 0.0, 1.0), 3.2);
         float stillScan = 0.84 + 0.16 * sin(stillView.y * 42.0 + uStillTime * 2.6);
         totalEmissiveRadiance += uStillRimColor * stillFres * uStillRim * stillScan * (0.085 + uStillShimmer * 0.17);`)},s.customProgramCacheKey=()=>`stillSkinV3`;let c=new xa({color:2766128,roughness:.6,metalness:0,emissive:new G(791572),emissiveIntensity:.1}),l=new xa({color:856336,roughness:.86,metalness:0,emissive:new G(66050),emissiveIntensity:.05}),u=new xa({color:197379,roughness:.98,metalness:0}),d=new xa({color:8024665,roughness:.62,metalness:0}),f=new xa({color:3808798,roughness:.78,metalness:0}),p=new xa({color:3414812,roughness:.8,metalness:0}),m={uTime:o.uStillTime,uOpacity:{value:0},uColor:{value:new G(8841471)},uSize:{value:.02},uScale:{value:480},uShimmer:o.uStillShimmer},h=new ya({uniforms:m,transparent:!0,depthWrite:!1,depthTest:!0,blending:2,vertexShader:`
      attribute float aPhase;
      uniform float uTime;
      uniform float uSize;
      uniform float uScale;
      uniform float uOpacity;
      uniform float uShimmer;
      varying float vA;
      void main() {
        vec4 mv = modelViewMatrix * vec4(position, 1.0);
        gl_Position = projectionMatrix * mv;
        float tw = 0.55 + 0.45 * sin(uTime * (2.1 + aPhase * 3.2) + aPhase * 41.0);
        float size = uSize * (1.0 + uShimmer * 0.55 * tw) * (0.72 + 0.46 * tw);
        gl_PointSize = clamp(size * uScale / max(0.32, -mv.z), 1.0, 6.0);
        vA = uOpacity * (0.24 + 0.46 * smoothstep(0.35, 1.0, tw));
      }
    `,fragmentShader:`
      uniform vec3 uColor;
      varying float vA;
      void main() {
        vec2 c = gl_PointCoord - 0.5;
        float d = length(c);
        float a = smoothstep(0.5, 0.06, d);
        gl_FragColor = vec4(uColor * (0.85 + 0.35 * (1.0 - d)), a * vA);
      }
    `}),g=new On;g.name=`TheStill`;let _=new Pi;_.name=`master`,g.add(_);let v=(e,t,n)=>{let r=new Pi;return r.name=e,r.position.set(n[0],n[1],n[2]),t.add(r),r},y=v(`torso`,_,_p[0]),b=v(`neck`,y,[_p[1][0]-_p[0][0],_p[1][1]-_p[0][1],_p[1][2]-_p[0][2]]),x=v(`head`,b,[np[0]-_p[1][0],np[1]-_p[1][1],np[2]-_p[1][2]]),S=v(`jaw`,x,[ap[0]-np[0],ap[1]-np[1],ap[2]-np[2]]),C=v(`armL`,y,[_p[3][0],_p[3][1]-_p[0][1],_p[3][2]]),w=v(`elbowL`,C,[0,-sp.upper,0]),T=v(`handL`,w,[0,-sp.fore,.008]),E=v(`armR`,y,[_p[6][0],_p[6][1]-_p[0][1],_p[6][2]]),D=v(`elbowR`,E,[0,-cp.upper,0]),O=v(`handR`,D,[0,-cp.fore,.008]),k=v(`legL`,_,_p[9]),A=v(`kneeL`,k,[0,-lp.thigh,0]),ee=v(`legR`,_,_p[11]),te=v(`kneeR`,ee,[0,-up.thigh,0]),ne=[y,b,x,C,w,T,E,D,O,k,A,ee,te,S],j=new jr;j.setAttribute(`position`,new gr(a.positions.slice(),3)),j.setAttribute(`normal`,new gr(a.normals.slice(),3)),j.setAttribute(`uv`,new gr(a.uvs.slice(),2)),j.setAttribute(`color`,new gr(a.colors.slice(),3)),j.setAttribute(`skinIndex`,new _r(a.skinIndex.slice(),4)),j.setAttribute(`skinWeight`,new yr(a.skinWeight.slice(),4)),j.setIndex(new gr(a.indices.slice(),1));let M=new Ni(j,s);M.name=`stillBody`,M.castShadow=!0,M.receiveShadow=!0,M.frustumCulled=!1,g.add(M),g.updateMatrixWorld(!0);let N=new Ri(ne);M.bind(N);let re=N.boneInverses,ie=(e,t)=>{let{sx:r,side:i}=e,a=e.sy-e.upper-e.fore,o=[];[-.032,-.011,.011,.032].forEach((e,t)=>{let i=(.235+(t===1||t===2?.05:0))*(.93+n()*.16),s=a-.108,c=[[r+e,s,.022],[r+e*1.06,s-i*.36,.05],[r+e*1.14,s-i*.7,.074],[r+e*1.1+(n()-.5)*.022,s-i,.046+t%2*.016]];$p(o,c,[.0155,.0125,.0098,.0042],7)}),$p(o,[[r-i*.03,a-.036,.024],[r-i*.07,a-.095,.052],[r-i*.088,a-.155,.068],[r-i*.078,a-.205,.05]],[.0165,.0135,.0105,.0046],7);let c=em(o);tm(c,_p[t===T?5:8]),nm(c,.92);let l=new xi(c,s);return l.castShadow=!0,l.receiveShadow=!0,l.frustumCulled=!1,t.add(l),l};ie(sp,T),ie(cp,O);let ae=rm([-.046,.068,.058]),oe=rm([.048,.058,.055]),se={sclera:[],iris:[],pupil:[]},ce=(e,t,n,r)=>{se.sclera.push(Zp(t*1.08,t*.95,t*.97,e[0],e[1],e[2])),se.iris.push(Zp(n,n*1.04,n*.42,e[0]+r[0],e[1]+r[1],e[2]+t*.8,[0,0,0],12)),se.pupil.push(Zp(n*.4,n*.46,n*.2,e[0]+r[0],e[1]+r[1],e[2]+t*.8+n*.3,[0,0,0],10))};ce(ae,.0164,.0102,[.001,-5e-4]),ce(oe,.0138,.0086,[-.001,-.0016]);let P=(e,t,n,r,i=!1)=>{let a=em(n);tm(a,t);let o=new xi(a,r);return o.castShadow=i,o.receiveShadow=i,o.frustumCulled=!1,e.add(o),o};P(x,np,se.sclera,l),P(x,np,se.iris,c),P(x,np,se.pupil,u);let F=e=>{let t=[],r=e?9:8;for(let i=0;i<r;i++){let a=i/(r-1)*2-1,o=a*.036+(n()-.5)*.003,s=i===2||i===r-3,c=(e?.0056:.005)*(s?1.12:1),l=(e?.019:.016)*(.7+n()*.6)*(s?1.55:1),u=e?.0062:.0055,d=rm([o,(e?-.044-l*.72:-.088+l*.72)+(n()-.5)*.003,(e?.112:.106)-a*a*.038]);t.push(Zp(c*1.25,l,u*1.15,d[0],d[1],d[2],[(n()-.5)*.3,n()*.7-.35,a*-.3+(n()-.5)*.24],8))}return t};P(x,np,F(!0),d),P(S,ap,F(!1),d);let le=rm([.002,-.042,.1]),ue=rm([.004,-.084,.094]);P(x,np,[Zp(.048,.011,.021,le[0],le[1],le[2],[0,0,0],12)],f),P(S,ap,[Zp(.044,.01,.019,ue[0],ue[1],ue[2],[0,0,0],12)],f);let de=rm([.002,-.046,.06]);P(x,np,[Zp(.044,.054,.036,de[0],de[1],de[2],[0,0,0],14)],u);let fe=rm([.004,-.072,.072]);P(S,ap,[Zp(.022,.008,.034,fe[0],fe[1],fe[2],[.2,0,0],12)],p);let pe=Math.round(2e3*r),me=a.positions.length/3,he=ne.map(()=>({pos:[],phase:[]}));for(let e=0;e<pe;e++){let e=Math.floor(n()*me),t=a.positions[e*3],r=a.positions[e*3+1],i=a.positions[e*3+2],o=a.normals[e*3],s=a.normals[e*3+1],c=a.normals[e*3+2],l=.01+n()*.024,u=t+o*l,d=r+s*l,f=i+c*l,p=a.skinIndex[e*4];a.skinWeight[e*4+1]>a.skinWeight[e*4]&&(p=a.skinIndex[e*4+1]);let m=re[p].elements,h=m[0]*u+m[4]*d+m[8]*f+m[12],g=m[1]*u+m[5]*d+m[9]*f+m[13],_=m[2]*u+m[6]*d+m[10]*f+m[14];u=h,d=g,f=_,he[p].pos.push(u,d,f),he[p].phase.push(n())}return ne.forEach((e,t)=>{let n=he[t];if(n.pos.length===0)return;let r=new jr;r.setAttribute(`position`,new gr(new Float32Array(n.pos),3)),r.setAttribute(`aPhase`,new gr(new Float32Array(n.phase),1));let i=new Xi(r,h);i.frustumCulled=!1,i.renderOrder=5,i.visible=!1,e.add(i)}),{root:g,torso:y,head:x,jaw:S,armL:C,armR:E,elbowL:w,elbowR:D,legL:k,legR:ee,kneeL:A,kneeR:te,bodyMat:s,eyeMat:c,cloudMat:h,setTime(e){o.uStillTime.value=e},setCloud(e,t){let n=Math.max(0,Math.min(1,e));m.uOpacity.value=n,m.uColor.value.setHex(t);let r=n>.015;g.traverse(e=>{e.isPoints&&(e.visible=r)})},setShimmer(e){o.uStillShimmer.value=Math.max(0,Math.min(1.5,e))},setRim(e){o.uStillRim.value=e},dispose(){let e=new Set,t=new Set;g.traverse(t=>{let n=t;(n.isMesh||t.isPoints)&&n.geometry&&e.add(n.geometry)});for(let t of e)t.dispose();for(let e of[s,c,l,u,d,f,p,h])t.add(e);for(let e of t)e.dispose();N.dispose(),g.removeFromParent()}}}var am={guided:{stalkSpeed:.8,chaseSpeed:2.65,attackDmg:34,stunTime:4.3,relocateEvery:13,chaseRange:5.6},field:{stalkSpeed:1,chaseSpeed:3.15,attackDmg:45,stunTime:3.7,relocateEvery:11,chaseRange:6.3},deep:{stalkSpeed:1.22,chaseSpeed:3.6,attackDmg:52,stunTime:3.1,relocateEvery:9,chaseRange:7.2}},om=65535;function sm(e,t,n){let r=(t-e+Math.PI)%(Math.PI*2)-Math.PI;return r<-Math.PI&&(r+=Math.PI*2),e+r*n}var cm=class{root;active=!1;stalkLevel=0;state=`dormant`;x=0;z=0;facing=0;observed=!1;attackCooldown=0;attackAnim=0;cloudLevel=0;difficulty=`field`;params=am.field;rng;stunTimer=0;retreatTimer=0;retreatRelocated=!1;relocateTimer=9;searchTimer=0;path=[];pathIndex=1;pathTimer=0;lastTargetKey=``;farTimer=0;animTime=0;walkPhase=0;moveBlend=0;scanning=0;glimpseActive=!1;glimpseTimer=0;glimpseObserved=0;cloudOverride=null;callbacks;rig;bodyMat;eyeMat;headGroup;jaw;armL;armR;elbowL;elbowR;legL;legR;kneeL;kneeR;torso;constructor(e,t,n){this.callbacks=t,this.rng=Jl(n^358929),this.rig=im(n);let r=this.rig.root;r.visible=!1,r.scale.setScalar(.94),this.root=r,e.add(r),this.bodyMat=this.rig.bodyMat,this.eyeMat=this.rig.eyeMat,this.headGroup=this.rig.head,this.jaw=this.rig.jaw,this.armL=this.rig.armL,this.armR=this.rig.armR,this.elbowL=this.rig.elbowL,this.elbowR=this.rig.elbowR,this.legL=this.rig.legL,this.legR=this.rig.legR,this.kneeL=this.rig.kneeL,this.kneeR=this.rig.kneeR,this.torso=this.rig.torso}setDifficulty(e){this.difficulty=e,this.params=am[e]}walkable(e,t,n){let r=Y(e.grid,t,n);return r===Au.Room||r===Au.Corridor}wake(e,t){this.active=!0,this.stalkLevel=0,this.state=`stalk`,this.root.visible=!1,this.glimpseActive=!1,this.glimpseTimer=0,this.retreatTimer=0,this.attackCooldown=1.5,this.searchTimer=0;let n=this.playerCell(t),r=zu(e.grid,n.x,n.z,!1),i=[];for(let n=0;n<25;n++)for(let a=0;a<25;a++){if(!this.walkable(e,a,n)||r[n*25+a]===om)continue;let o=Iu(a,n),s=Math.hypot(o.x-t.x,o.z-t.z);s>16&&s<34&&i.push({x:a,z:n})}if(i.length>0){let e=i[Math.floor(this.rng()*i.length)],t=Iu(e.x,e.z);this.x=t.x,this.z=t.z}else this.x=t.x,this.z=t.z;this.path=[],this.pathTimer=0,this.relocateTimer=6}escalate(e,t,n,r){this.active||=!0,this.stalkLevel=Math.max(this.stalkLevel,e),this.state=`stalk`,this.glimpseActive=!1,this.glimpseTimer=0,this.root.visible=!0,this.stunTimer=0,this.retreatTimer=0,this.searchTimer=0,this.facing=n.yaw+Math.PI,this.relocate(t,n,{min:8.5,max:13.5,preferVisible:r,unseen:!r}),this.relocateTimer=this.params.relocateEvery*(.75+this.rng()*.3),this.pathTimer=0,this.attackCooldown=Math.max(this.attackCooldown,1.3)}deactivate(e){this.active=!1,this.stalkLevel=0,this.state=`dormant`,this.root.visible=!1,this.observed=!1,this.glimpseActive=!1,this.glimpseTimer=0,this.glimpseObserved=0,this.path=[]}get isGlimpsing(){return this.glimpseActive}forceGlimpse(e,t,n=2.8,r={}){if(this.state===`stunned`||this.state===`retreat`)return!1;this.active||(this.active=!0,this.stalkLevel=0,this.state=`stalk`),r.edge?this.relocate(e,t,{min:4.8,max:8.6,preferVisible:!0,unseen:!1,edge:!0}):this.relocate(e,t,{min:6.5,max:10.5,preferVisible:!0,unseen:!1});let i=Math.hypot(t.x-this.x,t.z-this.z);if(i<(r.edge?3.2:4)||i>14)return!1;let a=this.playerCell(t),o={x:q(Math.floor(this.x/J),0,24),z:q(Math.floor(this.z/J),0,24)};return Bu(e.grid,a.x,a.z,o.x,o.z)?(this.glimpseActive=!0,this.glimpseTimer=n,this.glimpseObserved=0,this.facing=Math.atan2(t.x-this.x,t.z-this.z),this.attackAnim=0,this.moveBlend=0,this.path=[],this.root.visible=!0,this.root.position.set(this.x,0,this.z),this.root.rotation.set(0,this.facing,0),!0):!1}dismissGlimpse(e,t,n=!1){this.glimpseActive&&this.endGlimpse(e,t,n)}endGlimpse(e,t,n){this.glimpseActive=!1,this.glimpseTimer=0,this.glimpseObserved=0,this.observed=!1,this.stalkLevel>=1?(this.relocate(e,t,{min:9,max:15,preferVisible:!1,unseen:!0}),this.relocateTimer=this.params.relocateEvery,this.root.visible=!0):this.root.visible=!1,this.callbacks.onGlimpseEnd?.(n)}dispose(){this.rig.dispose(),this.rng}get distanceToPlayer(){return this.distance}distance=99;playerCell(e){return{x:Math.floor(e.x/J),z:Math.floor(e.z/J)}}relocate(e,t,n){let r=this.playerCell(t),i=zu(e.grid,r.x,r.z,!1),a=-Math.sin(t.yaw),o=-Math.cos(t.yaw),s=[],c=[],l=[],u=[];for(let d=0;d<25;d++)for(let f=0;f<25;f++){if(!this.walkable(e,f,d))continue;let p=i[d*25+f];if(p===om||p<2)continue;let m=Iu(f,d),h=m.x-t.x,g=m.z-t.z,_=Math.hypot(h,g);if(_<n.min||_>n.max)continue;u.push({x:f,z:d});let v=Bu(e.grid,r.x,r.z,f,d),y=_>.01?(h*a+g*o)/_:1;v&&y>.55&&s.push({x:f,z:d}),v&&y>.34&&y<.82&&c.push({x:f,z:d}),v&&y>.05||l.push({x:f,z:d})}let d=u;if(n.edge&&c.length>0?d=c:n.preferVisible&&s.length>0?d=s:n.unseen&&l.length>0&&(d=l),d.length===0)for(let n=0;n<25;n++)for(let r=0;r<25;r++){if(!this.walkable(e,r,n))continue;let i=Iu(r,n),a=Math.hypot(i.x-t.x,i.z-t.z);a>6&&a<16&&d.push({x:r,z:n})}if(d.length===0&&(d=u),d.length===0)return;let f=d[Math.floor(this.rng()*d.length)],p=Iu(f.x,f.z);this.x=p.x,this.z=p.z,this.path=[],this.pathIndex=1,this.pathTimer=0,this.lastTargetKey=``,this.moveBlend=0}buildPath(e,t){let n=q(Math.floor(this.x/J),0,24),r=q(Math.floor(this.z/J),0,24),i=q(Math.floor(t.x/J),0,24),a=q(Math.floor(t.z/J),0,24),o=zu(e.grid,n,r,!1);if(o[a*25+i]===om){this.path=[];return}let s=[],c=i,l=a,u=0;for(;(c!==n||l!==r)&&u++<400;){s.push({x:c,z:l});let e=o[l*25+c],t=!1;for(let[n,r]of[[1,0],[-1,0],[0,1],[0,-1]]){let i=c+n,a=l+r;if(!(i<0||a<0||i>=25||a>=25)&&o[a*25+i]===e-1){c=i,l=a,t=!0;break}}if(!t)break}s.push({x:n,z:r}),s.reverse(),this.path=s,this.pathIndex=Math.min(1,s.length-1),this.pathTimer=.38}advance(e,t,n,r){if(this.path.length===0&&(this.buildPath(n,r),this.path.length===0))return 0;let i=t*e,a=0,o=0;for(;i>1e-4&&o++<5&&!(this.pathIndex>=this.path.length&&(this.buildPath(n,r),this.path.length===0));){let e=this.path.length-1,t=this.pathIndex>=e,o=this.path[this.pathIndex],s=t?{x:r.x,z:r.z}:Iu(o.x,o.z),c=s.x-this.x,l=s.z-this.z,u=Math.hypot(c,l);if(t&&u<.9)break;if(!t&&u<.06){this.pathIndex++;continue}if(u<1e-4)break;let d=Math.min(u,i),f=this.x+c/u*d,p=this.z+l/u*d,m=Y(n.grid,Math.floor(f/J),Math.floor(p/J));if(m!==Au.Room&&m!==Au.Corridor){this.buildPath(n,r);break}this.x=f,this.z=p,a+=d,i-=d,d>=u-5e-4&&this.pathIndex++}return a}repel(e,t,n,r,i){if(this.glimpseActive||!this.active||this.stalkLevel<1||this.state===`stunned`||this.state===`retreat`)return!1;let a=this.x-e.x,o=this.z-e.z;if(Math.hypot(a,o)>16.5||!n.isRecentlyScanned(new U(this.x,1.4,this.z),r))return!1;let s=Math.floor(e.x/J),c=Math.floor(e.z/J),l=Math.floor(this.x/J),u=Math.floor(this.z/J);return Bu(t.grid,s,c,l,u)?(this.state=`stunned`,this.stunTimer=this.params.stunTime,this.observed=!0,this.scanning=1,this.callbacks.onStun(),!0):!1}fearFactor(e){if(!this.active)return 0;if(this.glimpseActive)return .28;if(this.stalkLevel<1)return 0;let t=this.distance;return q((t>18?0:1-t/17)*(this.state===`chase`||this.state===`attack`?1:this.state===`stunned`?.25:.62),0,1)}update(e,t,n,r,i,a){if(!this.active){this.root.visible=!1;return}this.animTime=t,this.attackCooldown=Math.max(0,this.attackCooldown-e),this.attackAnim=Math.max(0,this.attackAnim-e*1.25);let o=r.x-this.x,s=r.z-this.z,c=Math.max(.05,r.eyeY);if(Math.hypot(o,s,c-1.5),this.distance=Math.hypot(o,s),this.glimpseActive){let c=this.playerCell(r),l={x:q(Math.floor(this.x/J),0,24),z:q(Math.floor(this.z/J),0,24)},u=Bu(n.grid,c.x,c.z,l.x,l.z),d=-Math.sin(r.yaw),f=-Math.cos(r.yaw),p=(-o*d-s*f)/Math.max(.001,this.distance),m=i.pulse.active&&i.isRecentlyScanned(new U(this.x,1.4,this.z),t),h=!a.playerHidden&&(p>.86&&this.distance<30&&u||m);this.observed=h,h?this.glimpseObserved+=e:this.glimpseTimer-=e,this.faceTowards(o,s,e,h?.5:2.2),this.cloudLevel+=(.62-this.cloudLevel)*Math.min(1,e*4),this.animate(e,t,0,!1,u),this.updateVisual(e,t,a.playerHidden),(this.glimpseTimer<=0||this.glimpseObserved>3.4||this.distance<2.4||m)&&this.endGlimpse(n,r,h);return}if(this.stalkLevel<1){this.root.visible=!1,this.relocateTimer-=e,this.relocateTimer<=0&&(this.relocate(n,r,{min:13,max:22,preferVisible:!1,unseen:!0}),this.relocateTimer=7+this.rng()*4);return}this.root.visible=!0;let l=this.playerCell(r),u={x:q(Math.floor(this.x/J),0,24),z:q(Math.floor(this.z/J),0,24)},d=Bu(n.grid,l.x,l.z,u.x,u.z),f=-Math.sin(r.yaw),p=-Math.cos(r.yaw),m=this.x-r.x,h=this.z-r.z,g=Math.max(.001,this.distance),_=(m*f+h*p)/g>.895&&g<28&&d,v=i.isRecentlyScanned(new U(this.x,1.4,this.z),t),y=!a.playerHidden&&(_||v);this.observed=y;let b=r.x,x=r.z;if(a.playerHidden){if(a.hideKnown)b=r.x,x=r.z;else{this.searchTimer<=0&&(this.searchTimer=4.2),this.searchTimer-=e,this.faceTowards(o,s,e,3.2),this.searchTimer<=0&&(this.relocate(n,r,{min:9,max:15,preferVisible:!1,unseen:!0}),this.searchTimer=4.2),this.animate(e,t,0,v,d),this.updateVisual(e,t,a.playerHidden);return}}else this.searchTimer!==0&&!a.playerHidden&&(this.searchTimer=0);if(this.state===`stunned`){this.stunTimer-=e,this.cloudLevel+=(1-this.cloudLevel)*Math.min(1,e*7),this.stunTimer<=0&&(this.state=`stalk`,this.relocate(n,r,{min:9,max:14,preferVisible:!1,unseen:!0}),this.relocateTimer=this.params.relocateEvery),this.faceTowards(b-this.x,x-this.z,e,3.5),this.animate(e,t,0,v,d),this.updateVisual(e,t,a.playerHidden);return}if(this.state===`retreat`){this.retreatTimer-=e,!this.retreatRelocated&&this.retreatTimer<=.95&&(this.retreatRelocated=!0,this.relocate(n,r,{min:11,max:16,preferVisible:!1,unseen:!0}),this.root.visible=!1),this.retreatTimer<=0&&(this.state=`stalk`,this.root.visible=!0,this.relocate(n,r,{min:9,max:14,preferVisible:!1,unseen:!0}),this.relocateTimer=this.params.relocateEvery),this.animate(e,t,0,v,d),this.updateVisual(e,t,a.playerHidden);return}r.keys.has(`__lockdown`);let S=this.params.chaseSpeed*(this.stalkLevel>=3?1.14:1),C=this.params.stalkSpeed*(this.stalkLevel>=2?1.1:1);if(this.state===`stalk`){let e=this.distance<this.params.chaseRange+(this.stalkLevel>=3?1.2:0),t=r.sprinting&&r.moving&&this.distance<10.5&&d&&!a.playerHidden||a.hideKnown;(e||t)&&(this.state=`chase`,this.callbacks.onChaseStart())}let w=0;if(this.state===`chase`)w=y&&this.distance>3.3?0:y?S*.24:S*(this.distance>300?0:1),this.relocateTimer=this.params.relocateEvery,this.farTimer=0;else{let t=!y;if(t&&!a.playerHidden&&(w=C),this.distance>15?(this.farTimer+=e,this.farTimer>4.5&&(this.relocate(n,r,{min:8,max:13,preferVisible:!1,unseen:!0}),this.farTimer=0,this.relocateTimer=this.params.relocateEvery*.8)):this.farTimer=0,(t||a.playerHidden)&&(this.relocateTimer-=e,this.relocateTimer<=0)){let e=this.rng()<.32&&!a.playerHidden;this.relocate(n,r,{min:8.5,max:13,preferVisible:e,unseen:!e}),this.relocateTimer=this.params.relocateEvery*(.8+this.rng()*.4)}}let T=0;if(w>.001){a.playerHidden;let t=`${Math.floor(b/J)},${Math.floor(x/J)}`;this.pathTimer-=e,t!==this.lastTargetKey&&(this.lastTargetKey=t,this.pathTimer=0),this.pathTimer<=0&&this.buildPath(n,{...r,x:b,z:x}),T=this.advance(e,w,n,{...r,x:b,z:x})}if(this.attackCooldown<=0&&(this.distance<1.2||a.playerHidden&&a.hideKnown&&this.distance<1.6)&&(!a.playerHidden||a.hideKnown)){this.startAttack(r),this.animate(e,t,0,v,d),this.updateVisual(e,t,a.playerHidden);return}if(this.state===`chase`&&this.distance>12.5&&!y&&(this.state=`stalk`,this.relocateTimer=this.params.relocateEvery*.6),T>.001){let t=b-this.x,n=x-this.z;Math.hypot(t,n)>.2&&this.faceTowards(t,n,e,6)}else this.faceTowards(o,s,e,y?1.3:3.4);let E=v?1:this.distance<4.5?.45:.08;this.cloudLevel+=(E-this.cloudLevel)*Math.min(1,e*5.5),this.animate(e,t,T/Math.max(e,1e-4),v,d),this.updateVisual(e,t,a.playerHidden)}startAttack(e){this.state=`retreat`,this.retreatTimer=1.95,this.retreatRelocated=!1,this.attackCooldown=2.6,this.attackAnim=1,this.cloudLevel=1,this.facing=Math.atan2(e.x-this.x,e.z-this.z),this.callbacks.onAttack(this.params.attackDmg)}faceTowards(e,t,n,r){if(Math.abs(e)+Math.abs(t)<1e-4)return;let i=Math.atan2(e,t);this.facing=sm(this.facing,i,Math.min(1,n*r))}animate(e,t,n,r,i){let a=this;a.moveBlend+=(+(n>.05)-a.moveBlend)*Math.min(1,e*7);let o=a.state===`chase`,s=a.state===`stunned`,c=a.glimpseActive,l=a.moveBlend;a.walkPhase+=e*(o?9.4:4.8)*(.3+l);let u=Math.sin(a.walkPhase)*l*(o?.86:.46),d=Math.cos(a.walkPhase)*l,f=a.attackAnim>0?Math.sin(q(a.attackAnim,0,1)*Math.PI):0,p=r||s?Math.sin(t*41)*.012:0,m=Math.sin(t*1.15)*.014,h=t%6.7,g=h<.16?Math.sin(h*110)*.095:h>2.9&&h<3.02?Math.sin(h*85)*.07:0;a.legL.rotation.x=-.1+u*.6-f*.25,a.legR.rotation.x=-.16-u*.6+f*.1,a.kneeL.rotation.x=-.12-Math.max(0,-u)*.5-f*.35,a.kneeR.rotation.x=-.18-Math.max(0,u)*.5-f*.2,a.armL.rotation.x=-.3-u*.42-f*1.3+p,a.armR.rotation.x=-.18+u*.42-f*1.3-p,a.armL.rotation.z=.17+d*.03+p*.4,a.armR.rotation.z=-.12-d*.03-p*.4,a.elbowL.rotation.x=-.46-f*.55-Math.abs(u)*.14+(o?-.26:0),a.elbowR.rotation.x=-.54-f*.55-Math.abs(u)*.14+(o?-.26:0),a.torso.rotation.x=.13+m*.35+(o?.22:.04)*l+f*.16,a.torso.rotation.z=.045+u*.045+p*.3,a.torso.rotation.y=u*.08;let _=s?.56:o?-.3:.3;a.headGroup.rotation.z=_+Math.sin(t*.83+1.7)*.04+(a.observed?.06:.02)+g+p,a.headGroup.rotation.x=.1+(s?Math.sin(t*7)*.06:o?-.14:.04)-f*.35+m,a.headGroup.rotation.y=Math.sin(t*.47)*.09+(a.observed?0:Math.sin(t*.23)*.3)+g*.5;let v=q((c?.22:o?.24:.12)+f*.48+m*.7+(s?.2:0)+(o?Math.sin(t*5.2)*.045:0),0,.82);a.jaw.rotation.x=v,a.jaw.rotation.z=-.06+p*.35;let y=this.cloudOverride===null?q(this.cloudLevel,0,1):q(this.cloudOverride,0,1);a.rig.setTime(t),a.rig.setCloud(q(.12+y*.5+f*.16,0,.8),s?0xd6f6ff:8841471),a.rig.setShimmer(q(y*.6+(r?.35:0)+(o?.22:0)+f*.4,0,1.5)),a.rig.setRim(1+y*.35+f*.45+(s?.2:0)),a.eyeMat.emissiveIntensity=s?.26+Math.sin(t*17)*.06:o?.14:.07,a.bodyMat.emissiveIntensity=.3+(f>0?.12:0)}updateVisual(e,t,n){let r=this.attackAnim>0?Math.sin(q(this.attackAnim,0,1)*Math.PI):0,i=Math.sin(this.facing),a=Math.cos(this.facing);this.root.position.set(this.x+r*.42*i,-.035+r*.08+Math.sin(this.animTime*.9)*.014,this.z+r*.42*a),this.root.rotation.y=this.facing,this.root.rotation.z=Math.sin(this.animTime*.7)*.02,this.root.rotation.x=0}forcePlace(e,t,n,r=`stalk`,i=2){this.active=!0,this.stalkLevel=i,this.state=r,this.x=e,this.z=t,this.facing=n,this.root.visible=!0,this.root.position.set(e,0,t),this.root.rotation.set(0,n,0),this.path=[],this.pathTimer=0,this.lastTargetKey=``}forceObserved(e){this.observed=e}setCloudOverride(e){this.cloudOverride=e}setFlatPreview(e){let t=this.rig.bodyMat;e&&(t.map=null,t.bumpMap=null,t.roughnessMap=null,t.color.setHex(7238508),t.roughness=.95,t.specularIntensity=.05,t.needsUpdate=!0)}},lm={name:`CopyShader`,uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`},um=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error(`THREE.Pass: .render() must be implemented in derived pass.`)}dispose(){}},dm=new uo(-1,1,1,-1,0,1),fm=new class extends jr{constructor(){super(),this.setAttribute(`position`,new yr([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute(`uv`,new yr([0,2,0,0,2,0],2))}},pm=class{constructor(e){this._mesh=new xi(fm,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,dm)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}},mm=class extends um{constructor(e,t=`tDiffuse`){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof ya?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=ga.clone(e.uniforms),this.material=new ya({name:e.name===void 0?`unspecified`:e.name,defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new pm(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}},hm=class extends um{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let r=e.getContext(),i=e.state;i.buffers.color.setMask(!1),i.buffers.depth.setMask(!1),i.buffers.color.setLocked(!0),i.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),i.buffers.stencil.setTest(!0),i.buffers.stencil.setOp(r.REPLACE,r.REPLACE,r.REPLACE),i.buffers.stencil.setFunc(r.ALWAYS,a,0xffffffff),i.buffers.stencil.setClear(o),i.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),i.buffers.color.setLocked(!1),i.buffers.depth.setLocked(!1),i.buffers.color.setMask(!0),i.buffers.depth.setMask(!0),i.buffers.stencil.setLocked(!1),i.buffers.stencil.setFunc(r.EQUAL,1,0xffffffff),i.buffers.stencil.setOp(r.KEEP,r.KEEP,r.KEEP),i.buffers.stencil.setLocked(!0)}},gm=class extends um{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}},_m=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new H);this._width=n.width,this._height=n.height,t=new Xt(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:_}),t.texture.name=`EffectComposer.rt1`}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name=`EffectComposer.rt2`,this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new mm(lm),this.copyPass.material.blending=0,this.timer=new go}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let t=0,r=this.passes.length;t<r;t++){let r=this.passes[t];if(r.enabled!==!1){if(r.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(t),r.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),r.needsSwap){if(n){let t=this.renderer.getContext(),n=this.renderer.state.buffers.stencil;n.setFunc(t.NOTEQUAL,1,0xffffffff),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),n.setFunc(t.EQUAL,1,0xffffffff)}this.swapBuffers()}hm!==void 0&&(r instanceof hm?n=!0:r instanceof gm&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new H);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,r=this._height*this._pixelRatio;this.renderTarget1.setSize(n,r),this.renderTarget2.setSize(n,r);for(let e=0;e<this.passes.length;e++)this.passes[e].setSize(n,r)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}},vm=class extends um{constructor(e,t,n=null,r=null,i=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=r,this.clearAlpha=i,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new G}render(e,t,n){let r=e.autoClear;e.autoClear=!1;let i,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(i=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==1&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(i),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=r}},ym=class{constructor(e=Math){this.grad3=[[1,1,0],[-1,1,0],[1,-1,0],[-1,-1,0],[1,0,1],[-1,0,1],[1,0,-1],[-1,0,-1],[0,1,1],[0,-1,1],[0,1,-1],[0,-1,-1]],this.grad4=[[0,1,1,1],[0,1,1,-1],[0,1,-1,1],[0,1,-1,-1],[0,-1,1,1],[0,-1,1,-1],[0,-1,-1,1],[0,-1,-1,-1],[1,0,1,1],[1,0,1,-1],[1,0,-1,1],[1,0,-1,-1],[-1,0,1,1],[-1,0,1,-1],[-1,0,-1,1],[-1,0,-1,-1],[1,1,0,1],[1,1,0,-1],[1,-1,0,1],[1,-1,0,-1],[-1,1,0,1],[-1,1,0,-1],[-1,-1,0,1],[-1,-1,0,-1],[1,1,1,0],[1,1,-1,0],[1,-1,1,0],[1,-1,-1,0],[-1,1,1,0],[-1,1,-1,0],[-1,-1,1,0],[-1,-1,-1,0]],this.p=[];for(let t=0;t<256;t++)this.p[t]=Math.floor(e.random()*256);this.perm=[];for(let e=0;e<512;e++)this.perm[e]=this.p[e&255];this.simplex=[[0,1,2,3],[0,1,3,2],[0,0,0,0],[0,2,3,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,3,0],[0,2,1,3],[0,0,0,0],[0,3,1,2],[0,3,2,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,3,2,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,0,3],[0,0,0,0],[1,3,0,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,3,0,1],[2,3,1,0],[1,0,2,3],[1,0,3,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,3,1],[0,0,0,0],[2,1,3,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,1,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,0,1,2],[3,0,2,1],[0,0,0,0],[3,1,2,0],[2,1,0,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,1,0,2],[0,0,0,0],[3,2,0,1],[3,2,1,0]]}noise(e,t){let n,r,i,a=.5*(Math.sqrt(3)-1),o=(e+t)*a,s=Math.floor(e+o),c=Math.floor(t+o),l=(3-Math.sqrt(3))/6,u=(s+c)*l,d=s-u,f=c-u,p=e-d,m=t-f,h,g;p>m?(h=1,g=0):(h=0,g=1);let _=p-h+l,v=m-g+l,y=p-1+2*l,b=m-1+2*l,x=s&255,S=c&255,C=this.perm[x+this.perm[S]]%12,w=this.perm[x+h+this.perm[S+g]]%12,T=this.perm[x+1+this.perm[S+1]]%12,E=.5-p*p-m*m;E<0?n=0:(E*=E,n=E*E*this._dot(this.grad3[C],p,m));let D=.5-_*_-v*v;D<0?r=0:(D*=D,r=D*D*this._dot(this.grad3[w],_,v));let O=.5-y*y-b*b;return O<0?i=0:(O*=O,i=O*O*this._dot(this.grad3[T],y,b)),70*(n+r+i)}noise3d(e,t,n){let r,i,a,o,s=(e+t+n)*(1/3),c=Math.floor(e+s),l=Math.floor(t+s),u=Math.floor(n+s),d=1/6,f=(c+l+u)*d,p=c-f,m=l-f,h=u-f,g=e-p,_=t-m,v=n-h,y,b,x,S,C,w;g>=_?_>=v?(y=1,b=0,x=0,S=1,C=1,w=0):g>=v?(y=1,b=0,x=0,S=1,C=0,w=1):(y=0,b=0,x=1,S=1,C=0,w=1):_<v?(y=0,b=0,x=1,S=0,C=1,w=1):g<v?(y=0,b=1,x=0,S=0,C=1,w=1):(y=0,b=1,x=0,S=1,C=1,w=0);let T=g-y+d,E=_-b+d,D=v-x+d,O=g-S+2*d,k=_-C+2*d,A=v-w+2*d,ee=g-1+3*d,te=_-1+3*d,ne=v-1+3*d,j=c&255,M=l&255,N=u&255,re=this.perm[j+this.perm[M+this.perm[N]]]%12,ie=this.perm[j+y+this.perm[M+b+this.perm[N+x]]]%12,ae=this.perm[j+S+this.perm[M+C+this.perm[N+w]]]%12,oe=this.perm[j+1+this.perm[M+1+this.perm[N+1]]]%12,se=.6-g*g-_*_-v*v;se<0?r=0:(se*=se,r=se*se*this._dot3(this.grad3[re],g,_,v));let ce=.6-T*T-E*E-D*D;ce<0?i=0:(ce*=ce,i=ce*ce*this._dot3(this.grad3[ie],T,E,D));let P=.6-O*O-k*k-A*A;P<0?a=0:(P*=P,a=P*P*this._dot3(this.grad3[ae],O,k,A));let F=.6-ee*ee-te*te-ne*ne;return F<0?o=0:(F*=F,o=F*F*this._dot3(this.grad3[oe],ee,te,ne)),32*(r+i+a+o)}noise4d(e,t,n,r){let i=this.grad4,a=this.simplex,o=this.perm,s=(Math.sqrt(5)-1)/4,c=(5-Math.sqrt(5))/20,l,u,d,f,p,m=(e+t+n+r)*s,h=Math.floor(e+m),g=Math.floor(t+m),_=Math.floor(n+m),v=Math.floor(r+m),y=(h+g+_+v)*c,b=h-y,x=g-y,S=_-y,C=v-y,w=e-b,T=t-x,E=n-S,D=r-C,O=w>T?32:0,k=w>E?16:0,A=T>E?8:0,ee=w>D?4:0,te=T>D?2:0,ne=+(E>D),j=O+k+A+ee+te+ne,M=+(a[j][0]>=3),N=+(a[j][1]>=3),re=+(a[j][2]>=3),ie=+(a[j][3]>=3),ae=+(a[j][0]>=2),oe=+(a[j][1]>=2),se=+(a[j][2]>=2),ce=+(a[j][3]>=2),P=+(a[j][0]>=1),F=+(a[j][1]>=1),le=+(a[j][2]>=1),ue=+(a[j][3]>=1),de=w-M+c,fe=T-N+c,pe=E-re+c,me=D-ie+c,he=w-ae+2*c,ge=T-oe+2*c,_e=E-se+2*c,ve=D-ce+2*c,ye=w-P+3*c,be=T-F+3*c,xe=E-le+3*c,Se=D-ue+3*c,Ce=w-1+4*c,we=T-1+4*c,Te=E-1+4*c,Ee=D-1+4*c,De=h&255,Oe=g&255,ke=_&255,Ae=v&255,je=o[De+o[Oe+o[ke+o[Ae]]]]%32,Me=o[De+M+o[Oe+N+o[ke+re+o[Ae+ie]]]]%32,Ne=o[De+ae+o[Oe+oe+o[ke+se+o[Ae+ce]]]]%32,I=o[De+P+o[Oe+F+o[ke+le+o[Ae+ue]]]]%32,Pe=o[De+1+o[Oe+1+o[ke+1+o[Ae+1]]]]%32,Fe=.6-w*w-T*T-E*E-D*D;Fe<0?l=0:(Fe*=Fe,l=Fe*Fe*this._dot4(i[je],w,T,E,D));let Ie=.6-de*de-fe*fe-pe*pe-me*me;Ie<0?u=0:(Ie*=Ie,u=Ie*Ie*this._dot4(i[Me],de,fe,pe,me));let L=.6-he*he-ge*ge-_e*_e-ve*ve;L<0?d=0:(L*=L,d=L*L*this._dot4(i[Ne],he,ge,_e,ve));let Le=.6-ye*ye-be*be-xe*xe-Se*Se;Le<0?f=0:(Le*=Le,f=Le*Le*this._dot4(i[I],ye,be,xe,Se));let R=.6-Ce*Ce-we*we-Te*Te-Ee*Ee;return R<0?p=0:(R*=R,p=R*R*this._dot4(i[Pe],Ce,we,Te,Ee)),27*(l+u+d+f+p)}_dot(e,t,n){return e[0]*t+e[1]*n}_dot3(e,t,n,r){return e[0]*t+e[1]*n+e[2]*r}_dot4(e,t,n,r,i){return e[0]*t+e[1]*n+e[2]*r+e[3]*i}},bm={name:`SSAOShader`,defines:{PERSPECTIVE_CAMERA:1,KERNEL_SIZE:32},uniforms:{tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},kernel:{value:null},cameraNear:{value:null},cameraFar:{value:null},resolution:{value:new H},cameraProjectionMatrix:{value:new $t},cameraInverseProjectionMatrix:{value:new $t},kernelRadius:{value:8},minDistance:{value:.005},maxDistance:{value:.05}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`
		uniform highp sampler2D tNormal;
		uniform highp sampler2D tDepth;
		uniform sampler2D tNoise;

		uniform vec3 kernel[ KERNEL_SIZE ];

		uniform vec2 resolution;

		uniform float cameraNear;
		uniform float cameraFar;
		uniform mat4 cameraProjectionMatrix;
		uniform mat4 cameraInverseProjectionMatrix;

		uniform float kernelRadius;
		uniform float minDistance; // avoid artifacts caused by neighbour fragments with minimal depth difference
		uniform float maxDistance; // avoid the influence of fragments which are too far away

		varying vec2 vUv;

		#include <packing>

		#ifdef USE_REVERSED_DEPTH_BUFFER

			const float depthThreshold = 0.0;

		#else

			const float depthThreshold = 1.0;

		#endif

		float getDepth( const in vec2 screenPosition ) {

			return texture2D( tDepth, screenPosition ).x;

		}

		float getLinearDepth( const in vec2 screenPosition ) {

			#if PERSPECTIVE_CAMERA == 1

				float fragCoordZ = texture2D( tDepth, screenPosition ).x;
				float viewZ = perspectiveDepthToViewZ( fragCoordZ, cameraNear, cameraFar );
				return viewZToOrthographicDepth( viewZ, cameraNear, cameraFar );

			#else

				return texture2D( tDepth, screenPosition ).x;

			#endif

		}

		float getViewZ( const in float depth ) {

			#if PERSPECTIVE_CAMERA == 1

				return perspectiveDepthToViewZ( depth, cameraNear, cameraFar );

			#else

				return orthographicDepthToViewZ( depth, cameraNear, cameraFar );

			#endif

		}

		vec3 getViewPosition( const in vec2 screenPosition, const in float depth, const in float viewZ ) {

			float clipW = cameraProjectionMatrix[2][3] * viewZ + cameraProjectionMatrix[3][3];

			vec4 clipPosition = vec4( ( vec3( screenPosition, depth ) - 0.5 ) * 2.0, 1.0 );

			clipPosition *= clipW; // unprojection.

			return ( cameraInverseProjectionMatrix * clipPosition ).xyz;

		}

		vec3 getViewNormal( const in vec2 screenPosition ) {

			return unpackRGBToNormal( texture2D( tNormal, screenPosition ).xyz );

		}

		void main() {

			float depth = getDepth( vUv );

			if ( depth == depthThreshold ) {

				gl_FragColor = vec4( 1.0 ); // don't influence background

			} else {

				float viewZ = getViewZ( depth );

				vec3 viewPosition = getViewPosition( vUv, depth, viewZ );
				vec3 viewNormal = getViewNormal( vUv );

				vec2 noiseScale = vec2( resolution.x / 4.0, resolution.y / 4.0 );
				vec3 random = vec3( texture2D( tNoise, vUv * noiseScale ).r );

				// compute matrix used to reorient a kernel vector

				vec3 tangent = normalize( random - viewNormal * dot( random, viewNormal ) );
				vec3 bitangent = cross( viewNormal, tangent );
				mat3 kernelMatrix = mat3( tangent, bitangent, viewNormal );

				float occlusion = 0.0;

				for ( int i = 0; i < KERNEL_SIZE; i ++ ) {

					vec3 sampleVector = kernelMatrix * kernel[ i ]; // reorient sample vector in view space
					vec3 samplePoint = viewPosition + ( sampleVector * kernelRadius ); // calculate sample point

					vec4 samplePointNDC = cameraProjectionMatrix * vec4( samplePoint, 1.0 ); // project point and calculate NDC
					samplePointNDC /= samplePointNDC.w;

					vec2 samplePointUv = samplePointNDC.xy * 0.5 + 0.5; // compute uv coordinates

					float realDepth = getLinearDepth( samplePointUv ); // get linear depth from depth texture
					float sampleDepth = viewZToOrthographicDepth( samplePoint.z, cameraNear, cameraFar ); // compute linear depth of the sample view Z value
					float delta = sampleDepth - realDepth;

					if ( delta > minDistance && delta < maxDistance ) { // if fragment is before sample point, increase occlusion

						occlusion += 1.0;

					}

				}

				occlusion = clamp( occlusion / float( KERNEL_SIZE ), 0.0, 1.0 );

				gl_FragColor = vec4( vec3( 1.0 - occlusion ), 1.0 );

			}

		}`},xm={name:`SSAODepthShader`,defines:{PERSPECTIVE_CAMERA:1},uniforms:{tDepth:{value:null},cameraNear:{value:null},cameraFar:{value:null}},vertexShader:`varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`uniform sampler2D tDepth;

		uniform float cameraNear;
		uniform float cameraFar;

		varying vec2 vUv;

		#include <packing>

		float getLinearDepth( const in vec2 screenPosition ) {

			#if PERSPECTIVE_CAMERA == 1

				float fragCoordZ = texture2D( tDepth, screenPosition ).x;
				float viewZ = perspectiveDepthToViewZ( fragCoordZ, cameraNear, cameraFar );
				return viewZToOrthographicDepth( viewZ, cameraNear, cameraFar );

			#else

				return texture2D( tDepth, screenPosition ).x;

			#endif

		}

		void main() {

			float depth = getLinearDepth( vUv );
			gl_FragColor = vec4( vec3( 1.0 - depth ), 1.0 );

		}`},Sm={name:`SSAOBlurShader`,uniforms:{tDiffuse:{value:null},resolution:{value:new H}},vertexShader:`varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`uniform sampler2D tDiffuse;

		uniform vec2 resolution;

		varying vec2 vUv;

		void main() {

			vec2 texelSize = ( 1.0 / resolution );
			float result = 0.0;

			for ( int i = - 2; i <= 2; i ++ ) {

				for ( int j = - 2; j <= 2; j ++ ) {

					vec2 offset = ( vec2( float( i ), float( j ) ) ) * texelSize;
					result += texture2D( tDiffuse, vUv + offset ).r;

				}

			}

			gl_FragColor = vec4( vec3( result / ( 5.0 * 5.0 ) ), 1.0 );

		}`},Cm=class e extends um{constructor(e,t,n=512,r=512,a=32){super(),this.width=n,this.height=r,this.clear=!0,this.needsSwap=!1,this.camera=t,this.scene=e,this.kernelRadius=8,this.kernel=[],this.noiseTexture=null,this.output=0,this.minDistance=.005,this.maxDistance=.1,this._visibilityCache=[],this._generateSampleKernel(a),this._generateRandomKernelRotations();let o=new ea;o.format=D,o.type=b,this.normalRenderTarget=new Xt(this.width,this.height,{minFilter:i,magFilter:i,type:_,depthTexture:o}),this.ssaoRenderTarget=new Xt(this.width,this.height,{type:_,depthBuffer:!1}),this.blurRenderTarget=this.ssaoRenderTarget.clone(),this.ssaoMaterial=new ya({defines:Object.assign({},bm.defines),uniforms:ga.clone(bm.uniforms),vertexShader:bm.vertexShader,fragmentShader:bm.fragmentShader,blending:0}),this.ssaoMaterial.defines.KERNEL_SIZE=a,this.ssaoMaterial.uniforms.tNormal.value=this.normalRenderTarget.texture,this.ssaoMaterial.uniforms.tDepth.value=this.normalRenderTarget.depthTexture,this.ssaoMaterial.uniforms.tNoise.value=this.noiseTexture,this.ssaoMaterial.uniforms.kernel.value=this.kernel,this.ssaoMaterial.uniforms.cameraNear.value=this.camera.near,this.ssaoMaterial.uniforms.cameraFar.value=this.camera.far,this.ssaoMaterial.uniforms.resolution.value.set(this.width,this.height),this.ssaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.ssaoMaterial.uniforms.cameraInverseProjectionMatrix.value.copy(this.camera.projectionMatrixInverse),this.normalMaterial=new Ca,this.normalMaterial.blending=0,this.blurMaterial=new ya({defines:Object.assign({},Sm.defines),uniforms:ga.clone(Sm.uniforms),vertexShader:Sm.vertexShader,fragmentShader:Sm.fragmentShader}),this.blurMaterial.uniforms.tDiffuse.value=this.ssaoRenderTarget.texture,this.blurMaterial.uniforms.resolution.value.set(this.width,this.height),this.depthRenderMaterial=new ya({defines:Object.assign({},xm.defines),uniforms:ga.clone(xm.uniforms),vertexShader:xm.vertexShader,fragmentShader:xm.fragmentShader,blending:0}),this.depthRenderMaterial.uniforms.tDepth.value=this.normalRenderTarget.depthTexture,this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this.copyMaterial=new ya({uniforms:ga.clone(lm.uniforms),vertexShader:lm.vertexShader,fragmentShader:lm.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blendSrc:208,blendDst:200,blendEquation:100,blendSrcAlpha:206,blendDstAlpha:200,blendEquationAlpha:100}),this._fsQuad=new pm(null),this._originalClearColor=new G}dispose(){this.normalRenderTarget.dispose(),this.ssaoRenderTarget.dispose(),this.blurRenderTarget.dispose(),this.normalMaterial.dispose(),this.blurMaterial.dispose(),this.copyMaterial.dispose(),this.depthRenderMaterial.dispose(),this._fsQuad.dispose()}render(t,n,r){switch(this._overrideVisibility(),this._renderOverride(t,this.normalMaterial,this.normalRenderTarget,7829503,1),this._restoreVisibility(),this.ssaoMaterial.uniforms.kernelRadius.value=this.kernelRadius,this.ssaoMaterial.uniforms.minDistance.value=this.minDistance,this.ssaoMaterial.uniforms.maxDistance.value=this.maxDistance,this._renderPass(t,this.ssaoMaterial,this.ssaoRenderTarget),this._renderPass(t,this.blurMaterial,this.blurRenderTarget),this.output){case e.OUTPUT.SSAO:this.copyMaterial.uniforms.tDiffuse.value=this.ssaoRenderTarget.texture,this.copyMaterial.blending=0,this._renderPass(t,this.copyMaterial,this.renderToScreen?null:r);break;case e.OUTPUT.Blur:this.copyMaterial.uniforms.tDiffuse.value=this.blurRenderTarget.texture,this.copyMaterial.blending=0,this._renderPass(t,this.copyMaterial,this.renderToScreen?null:r);break;case e.OUTPUT.Depth:this._renderPass(t,this.depthRenderMaterial,this.renderToScreen?null:r);break;case e.OUTPUT.Normal:this.copyMaterial.uniforms.tDiffuse.value=this.normalRenderTarget.texture,this.copyMaterial.blending=0,this._renderPass(t,this.copyMaterial,this.renderToScreen?null:r);break;case e.OUTPUT.Default:this.copyMaterial.uniforms.tDiffuse.value=this.blurRenderTarget.texture,this.copyMaterial.blending=5,this._renderPass(t,this.copyMaterial,this.renderToScreen?null:r);break;default:console.warn(`THREE.SSAOPass: Unknown output type.`)}}setSize(e,t){this.width=e,this.height=t,this.ssaoRenderTarget.setSize(e,t),this.normalRenderTarget.setSize(e,t),this.blurRenderTarget.setSize(e,t),this.ssaoMaterial.uniforms.resolution.value.set(e,t),this.ssaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.ssaoMaterial.uniforms.cameraInverseProjectionMatrix.value.copy(this.camera.projectionMatrixInverse),this.blurMaterial.uniforms.resolution.value.set(e,t)}_renderPass(e,t,n,r,i){e.getClearColor(this._originalClearColor);let a=e.getClearAlpha(),o=e.autoClear;e.setRenderTarget(n),e.autoClear=!1,r!=null&&(e.setClearColor(r),e.setClearAlpha(i||0),e.clear()),this._fsQuad.material=t,this._fsQuad.render(e),e.autoClear=o,e.setClearColor(this._originalClearColor),e.setClearAlpha(a)}_renderOverride(e,t,n,r,i){e.getClearColor(this._originalClearColor);let a=e.getClearAlpha(),o=e.autoClear;e.setRenderTarget(n),e.autoClear=!1,r=t.clearColor||r,i=t.clearAlpha||i,r!=null&&(e.setClearColor(r),e.setClearAlpha(i||0),e.clear()),this.scene.overrideMaterial=t,e.render(this.scene,this.camera),this.scene.overrideMaterial=null,e.autoClear=o,e.setClearColor(this._originalClearColor),e.setClearAlpha(a)}_generateSampleKernel(e){let t=this.kernel;for(let n=0;n<e;n++){let r=new U;r.x=Math.random()*2-1,r.y=Math.random()*2-1,r.z=Math.random(),r.normalize();let i=n/e;i=kt.lerp(.1,1,i*i),r.multiplyScalar(i),t.push(r)}}_generateRandomKernelRotations(){let e=new ym,n=new Float32Array(16);for(let t=0;t<16;t++){let r=Math.random()*2-1,i=Math.random()*2-1;n[t]=e.noise3d(r,i,0)}this.noiseTexture=new Fi(n,4,4,O,g),this.noiseTexture.wrapS=t,this.noiseTexture.wrapT=t,this.noiseTexture.needsUpdate=!0}_overrideVisibility(){let e=this.scene,t=this._visibilityCache;e.traverse(function(e){(e.isPoints||e.isLine||e.isLine2)&&e.visible&&(e.visible=!1,t.push(e))})}_restoreVisibility(){let e=this._visibilityCache;for(let t=0;t<e.length;t++)e[t].visible=!0;e.length=0}};Cm.OUTPUT={Default:0,SSAO:1,Blur:2,Depth:3,Normal:4};var wm={name:`LuminosityHighPassShader`,uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new G(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`},Tm=class e extends um{constructor(e,t=1,n,r){super(),this.strength=t,this.radius=n,this.threshold=r,this.resolution=e===void 0?new H(256,256):new H(e.x,e.y),this.clearColor=new G(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let i=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new Xt(i,a,{type:_,depthBuffer:!1}),this.renderTargetBright.texture.name=`UnrealBloomPass.bright`,this.renderTargetBright.texture.generateMipmaps=!1;for(let e=0;e<this.nMips;e++){let t=new Xt(i,a,{type:_,depthBuffer:!1});t.texture.name=`UnrealBloomPass.h`+e,t.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(t);let n=new Xt(i,a,{type:_,depthBuffer:!1});n.texture.name=`UnrealBloomPass.v`+e,n.texture.generateMipmaps=!1,this.renderTargetsVertical.push(n),i=Math.round(i/2),a=Math.round(a/2)}let o=wm;this.highPassUniforms=ga.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=r,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new ya({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let s=[6,10,14,18,22];i=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let e=0;e<this.nMips;e++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(s[e])),this.separableBlurMaterials[e].uniforms.invSize.value=new H(1/i,1/a),i=Math.round(i/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new U(1,1,1),new U(1,1,1),new U(1,1,1),new U(1,1,1),new U(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=ga.clone(lm.uniforms),this.blendMaterial=new ya({uniforms:this.copyUniforms,vertexShader:lm.vertexShader,fragmentShader:lm.fragmentShader,premultipliedAlpha:!0,blending:2,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new G,this._oldClearAlpha=1,this._basic=new li,this._fsQuad=new pm(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),r=Math.round(t/2);this.renderTargetBright.setSize(n,r);for(let e=0;e<this.nMips;e++)this.renderTargetsHorizontal[e].setSize(n,r),this.renderTargetsVertical[e].setSize(n,r),this.separableBlurMaterials[e].uniforms.invSize.value=new H(1/n,1/r),n=Math.round(n/2),r=Math.round(r/2)}render(t,n,r,i,a){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();let o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),a&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=r.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=r.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let s=this.renderTargetBright;for(let n=0;n<this.nMips;n++)this._fsQuad.material=this.separableBlurMaterials[n],this.separableBlurMaterials[n].uniforms.colorTexture.value=s.texture,this.separableBlurMaterials[n].uniforms.direction.value=e.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[n]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[n].uniforms.colorTexture.value=this.renderTargetsHorizontal[n].texture,this.separableBlurMaterials[n].uniforms.direction.value=e.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[n]),t.clear(),this._fsQuad.render(t),s=this.renderTargetsVertical[n];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,a&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(r),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=o}_getSeparableBlurMaterial(e){let t=[],n=e/3;for(let r=0;r<e;r++)t.push(.39894*Math.exp(-.5*r*r/(n*n))/n);let r=[],i=[];for(let n=1;n<e;n+=2){let a=t[n],o=n+1<e?t[n+1]:0,s=a+o;r.push((n*a+(n+1)*o)/s),i.push(s)}return new ya({defines:{KERNEL_PAIRS:r.length},uniforms:{colorTexture:{value:null},invSize:{value:new H(.5,.5)},direction:{value:new H(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:r},gaussianWeights:{value:i}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				#include <common>

				varying vec2 vUv;

				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float centerWeight;
				uniform float gaussianOffsets[KERNEL_PAIRS];
				uniform float gaussianWeights[KERNEL_PAIRS];

				void main() {

					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * centerWeight;

					for ( int i = 0; i < KERNEL_PAIRS; i ++ ) {

						vec2 uvOffset = direction * invSize * gaussianOffsets[ i ];
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += ( sample1 + sample2 ) * gaussianWeights[ i ];

					}

					gl_FragColor = vec4( diffuseSum, 1.0 );

				}`})}_getCompositeMaterial(e){return new ya({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				varying vec2 vUv;

				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor( const in float factor ) {

					float mirrorFactor = 1.2 - factor;
					return mix( factor, mirrorFactor, bloomRadius );

				}

				void main() {

					// 3.0 for backwards compatibility with previous alpha-based intensity
					vec3 bloom = 3.0 * bloomStrength * (
						lerpBloomFactor( bloomFactors[ 0 ] ) * bloomTintColors[ 0 ] * texture2D( blurTexture1, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 1 ] ) * bloomTintColors[ 1 ] * texture2D( blurTexture2, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 2 ] ) * bloomTintColors[ 2 ] * texture2D( blurTexture3, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 3 ] ) * bloomTintColors[ 3 ] * texture2D( blurTexture4, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 4 ] ) * bloomTintColors[ 4 ] * texture2D( blurTexture5, vUv ).rgb
					);

					float bloomAlpha = max( bloom.r, max( bloom.g, bloom.b ) );
					gl_FragColor = vec4( bloom, bloomAlpha );

				}`})}};Tm.BlurDirectionX=new H(1,0),Tm.BlurDirectionY=new H(0,1);var Em={ultra:{dpr:1.75,ao:!0,bloom:.62,wave:1,halation:1.15,label:`ULTRA`},high:{dpr:1.35,ao:!0,bloom:.56,wave:1,halation:.95,label:`HIGH`},medium:{dpr:1,ao:!1,bloom:.47,wave:.9,halation:.65,label:`MEDIUM`},low:{dpr:.8,ao:!1,bloom:.34,wave:.7,halation:0,label:`LOW`}},Dm={name:`LiDARWaveShader`,uniforms:{tDiffuse:{value:null},tDepth:{value:null},uRadius:{value:0},uIntensity:{value:0},uTime:{value:0},uNear:{value:.08},uFar:{value:80},uInvProj:{value:new $t}},vertexShader:`
    varying vec2 vUv;
    void main() {
      vUv = uv;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
  `,fragmentShader:`
    uniform sampler2D tDiffuse;
    uniform sampler2D tDepth;
    uniform float uRadius;
    uniform float uIntensity;
    uniform float uTime;
    uniform mat4 uInvProj;
    varying vec2 vUv;

    float hash21(vec2 p) {
      p = fract(p * vec2(123.34, 456.21));
      p += dot(p, p + 45.32);
      return fract(p.x * p.y);
    }

    void main() {
      vec3 base = texture2D(tDiffuse, vUv).rgb;
      if (uIntensity > 0.002) {
        float depth = texture2D(tDepth, vUv).x;
        vec4 vp = uInvProj * vec4(vUv * 2.0 - 1.0, depth * 2.0 - 1.0, 1.0);
        vp /= vp.w;
        float dist = length(vp.xyz);
        float width = 0.16 + uRadius * 0.013;
        float pw = (dist - uRadius) / width;
        float front = exp(-pw * pw);
        float trail = dist < uRadius ? exp(-(uRadius - dist) * 0.95) * 0.045 : 0.0;
        vec2 cell = floor(vp.xy * vec2(14.0, 11.0) + vp.z * 2.3);
        float dots = smoothstep(0.62, 0.94, hash21(cell));
        float raster = smoothstep(0.86, 0.98, fract(vp.y * 21.0 + vp.z * 0.6 + uTime * 0.5)) * 0.16;
        vec3 cyan = vec3(0.3, 0.84, 1.0);
        // White-hot leading edge with a sparse cyan raster behind it.
        vec3 col = cyan * (front * (0.34 + dots * 1.45 + raster) + trail * (0.16 + dots * 0.8));
        col += vec3(0.5, 0.78, 0.86) * pow(front, 4.0) * 0.5;
        base += col * uIntensity;
      }
      gl_FragColor = vec4(base, 1.0);
    }
  `},Om={name:`FinalGradeShader`,uniforms:{tDiffuse:{value:null},uTime:{value:0},uFear:{value:0},uGlitch:{value:0},uFlash:{value:0},uExposure:{value:1.22},uVignette:{value:.44},uGrain:{value:.05},uAberration:{value:.0016},uReduced:{value:0},uBlackout:{value:0},uScare:{value:0},uHalation:{value:.95},uRoomTint:{value:new U(1,1,1)}},vertexShader:`
    varying vec2 vUv;
    void main() {
      vUv = uv;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
  `,fragmentShader:`
    uniform sampler2D tDiffuse;
    uniform float uTime;
    uniform float uFear;
    uniform float uGlitch;
    uniform float uFlash;
    uniform float uExposure;
    uniform float uVignette;
    uniform float uGrain;
    uniform float uAberration;
    uniform float uReduced;
    uniform float uBlackout;
    uniform float uScare;
    uniform float uHalation;
    uniform vec3 uRoomTint;
    varying vec2 vUv;

    float hash(vec2 p) {
      return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
    }

    vec3 aces(vec3 x) {
      const float a = 2.51, b = 0.03, c = 2.43, d = 0.59, e = 0.14;
      return clamp((x * (a * x + b)) / (x * (c * x + d) + e), 0.0, 1.0);
    }

    vec3 toSRGB(vec3 c) {
      return mix(c * 12.92, 1.055 * pow(max(c, vec3(0.0)), vec3(1.0 / 2.4)) - 0.055, step(0.0031308, c));
    }

    void main() {
      vec2 uv = vUv;
      float t = uTime;
      float sc = clamp(uScare, 0.0, 1.0);

      // Jumpscare: breathing lens warp, slipping rows and hard scan bands.
      if (sc > 0.001) {
        vec2 dc = uv - 0.5;
        float br = sin(t * 9.0) * 0.5 + 0.5;
        uv = 0.5 + dc * (1.0 + sc * (0.05 * br + 0.018 * sin(t * 31.0)));
        float row = floor(uv.y * 72.0);
        float rs = hash(vec2(row, floor(t * 29.0)));
        uv.x += step(0.93, rs) * (rs - 0.5) * 0.04 * sc;
        uv.y += step(0.94, hash(vec2(floor(t * 17.0), row + 3.0))) * (rs - 0.5) * 0.016 * sc;
      }

      // Handheld signal tear: horizontal slices slip during glitches.
      if (uGlitch > 0.001 && uReduced < 0.5) {
        float slice = floor(uv.y * 34.0);
        float seed = hash(vec2(slice, floor(t * 21.0)));
        float slip = step(0.84, seed) * (seed - 0.5) * 0.085 * uGlitch;
        uv.x += slip;
        uv.y += (hash(vec2(floor(t * 13.0), 3.1)) - 0.5) * 0.004 * uGlitch;
      }

      // Subtle breathing warp when fear is high.
      if (uFear > 0.01 && uReduced < 0.5) {
        vec2 c = uv - 0.5;
        float r = length(c);
        float warp = sin(r * 28.0 - t * 5.2) * 0.0019 * uFear * smoothstep(0.15, 0.7, r);
        uv += normalize(c + 0.0001) * warp;
      }

      vec2 dir = uv - 0.5;
      float ab = uAberration + uFear * 0.0045 + uGlitch * 0.009 + sc * 0.018;
      vec2 off = dir * ab * (0.6 + dot(dir, dir) * 2.2);
      float cr = texture2D(tDiffuse, uv + off).r;
      float cg = texture2D(tDiffuse, uv).g;
      float cb = texture2D(tDiffuse, uv - off).b;
      vec3 col = vec3(cr, cg, cb);

      // Film halation: a soft warm bloom bleeding out of the brightest HDR values (lamps, pulse, embers).
      if (uHalation > 0.001) {
        float hr = 0.015;
        vec3 halo = vec3(0.0);
        halo += texture2D(tDiffuse, uv + vec2(hr, 0.0)).rgb;
        halo += texture2D(tDiffuse, uv + vec2(-hr, 0.0)).rgb;
        halo += texture2D(tDiffuse, uv + vec2(0.0, hr)).rgb;
        halo += texture2D(tDiffuse, uv + vec2(0.0, -hr)).rgb;
        halo += texture2D(tDiffuse, uv + vec2(hr * 0.7, hr * 0.7)).rgb;
        halo += texture2D(tDiffuse, uv + vec2(-hr * 0.7, hr * 0.7)).rgb;
        halo += texture2D(tDiffuse, uv + vec2(hr * 0.7, -hr * 0.7)).rgb;
        halo += texture2D(tDiffuse, uv + vec2(-hr * 0.7, -hr * 0.7)).rgb;
        halo *= 0.125;
        vec3 hb = min(max(halo - vec3(0.82), vec3(0.0)), vec3(5.0));
        col += hb * vec3(1.0, 0.8, 0.64) * uHalation;
      }

      // Sensor noise / fine stripes in deep shadows only, keeping highlights clean.
      float lum = dot(col, vec3(0.2126, 0.7152, 0.0722));
      float shadowNoise = (1.0 - smoothstep(0.0, 0.22, lum));
      float scan = 0.5 + 0.5 * sin(uv.y * 820.0 + t * 2.0);
      col += (hash(gl_FragCoord.xy + fract(t) * 111.0) - 0.5) * 0.04 * shadowNoise * uFear;
      col *= 1.0 - 0.025 * scan * shadowNoise * (0.4 + uFear);

      if (sc > 0.001) {
        // Red/cyan sensor ghosting and interlace darkening during the scare.
        vec3 ghost = texture2D(tDiffuse, uv + vec2(0.006 * sc, 0.0)).rgb * vec3(1.0, 0.35, 0.3);
        col = mix(col, col * vec3(0.94, 1.0, 1.05) + ghost * 0.12, sc);
        float inter = 0.5 + 0.5 * sin(vUv.y * 640.0 - t * 23.0);
        col *= 1.0 - sc * (0.1 + 0.12 * inter);
      }

      // Exposure, ACES and output transform.
      col *= uExposure * (1.0 - uBlackout);
      col = aces(col);
      col = toSRGB(col);

      // Grade: desaturated cold shadows, warm sodium highlights, gentle S-curve.
      float l2 = dot(col, vec3(0.299, 0.587, 0.114));
      vec3 cold = vec3(0.86, 0.97, 1.04);
      vec3 warm = vec3(1.06, 1.0, 0.9);
      vec3 grade = mix(cold, warm, smoothstep(0.32, 0.9, l2));
      col *= mix(vec3(1.0), grade, 0.55);
      // Per-room colour grade: every room has its own tint (teal flooded, rust collapsed, cold stairwell...).
      col *= uRoomTint;
      col = (col - 0.5) * 1.075 + 0.5;
      col = mix(col, vec3(l2), uFear * 0.26);
      // Push color toward cyan in shadows when scanner is active would be done by wave pass.
      col = max(col, vec3(0.0));

      // Flash (attack / stun) is white-cyan, never pure strobing.
      col = mix(col, vec3(0.82, 0.95, 1.0), clamp(uFlash, 0.0, 1.0) * 0.7);

      // Vignette: oval, tighter with fear, blackout closes to a point.
      float vig = smoothstep(0.96, 0.28, length((vUv - 0.5) * vec2(1.06, 1.0)) * (1.22 + uFear * 0.3));
      float vigAmt = mix(1.0 - uVignette, 1.0, vig);
      col *= mix(vigAmt, 0.0, uBlackout * 0.86);

      // Fine grain + dither to kill banding.
      float grain = hash(gl_FragCoord.xy * 0.73 + vec2(t * 91.7, t * 37.3)) - 0.5;
      col += grain * (uGrain * (0.55 + shadowNoise * 0.75));
      col += (hash(gl_FragCoord.xy * 1.31 + 7.0) - 0.5) / 255.0;

      gl_FragColor = vec4(clamp(col, 0.0, 1.0), 1.0);
    }
  `},km=class{composer;renderPass;wavePass;ssaoPass;bloomPass;gradePass;renderer;scene;camera;tier;width=1;height=1;depthTexture=null;constructor(e,t,n,r,i,a){this.renderer=e,this.scene=t,this.camera=n,this.tier=r,this.width=i,this.height=a;let o=Em[r],s=Math.min(window.devicePixelRatio||1,o.dpr);e.setPixelRatio(s),e.setSize(i,a,!1);let c=this.makeTarget(i*s,a*s);if(this.depthTexture=c.depthTexture,this.composer=new _m(e,c),this.renderPass=new vm(t,n),this.composer.addPass(this.renderPass),this.wavePass=new mm(Dm),this.wavePass.uniforms.tDepth.value=this.depthTexture,this.wavePass.uniforms.uNear.value=n.near,this.wavePass.uniforms.uFar.value=n.far,this.wavePass.uniforms.uInvProj.value.copy(n.projectionMatrixInverse),this.composer.addPass(this.wavePass),this.ssaoPass=o.ao?new Cm(t,n,i*s,a*s):null,this.ssaoPass){this.ssaoPass.kernelRadius=5.5,this.ssaoPass.minDistance=.0016,this.ssaoPass.maxDistance=.055,this.ssaoPass.output=Cm.OUTPUT.Default;let e=this.ssaoPass.copyMaterial;e&&(e.fragmentShader=`
          uniform sampler2D tDiffuse;
          varying vec2 vUv;
          void main() {
            float ao = texture2D(tDiffuse, vUv).r;
            gl_FragColor = vec4(vec3(mix(1.0, ao, 0.42)), 1.0);
          }
        `,e.needsUpdate=!0),this.composer.addPass(this.ssaoPass)}this.bloomPass=new Tm(new H(i*s,a*s),o.bloom,.72,.72),this.composer.addPass(this.bloomPass),this.gradePass=new mm(Om),this.gradePass.uniforms.uHalation.value=o.halation,this.composer.addPass(this.gradePass),this.composer.setPixelRatio(s),this.composer.setSize(i,a)}makeTarget(e,t){let n=new ea(Math.max(1,Math.floor(e)),Math.max(1,Math.floor(t)));return n.minFilter=i,n.magFilter=i,new Xt(Math.max(1,Math.floor(e)),Math.max(1,Math.floor(t)),{type:_,minFilter:s,magFilter:s,depthTexture:n})}get pixelRatio(){return this.renderer.getPixelRatio()}setScene(e){if(this.scene=e,this.renderPass.scene=e,this.ssaoPass){let t=this.ssaoPass;t.scene=e}}setQuality(e){this.tier=e;let t=Em[e],n=Math.min(window.devicePixelRatio||1,t.dpr);this.renderer.setPixelRatio(n),this.composer.setPixelRatio(n),this.composer.setSize(this.width,this.height),this.ssaoPass&&(this.ssaoPass.enabled=t.ao),this.bloomPass.strength=t.bloom,this.bloomPass.enabled=t.bloom>.01,this.gradePass.uniforms.uHalation.value=t.halation}setSize(e,t){this.width=Math.max(1,e),this.height=Math.max(1,t);let n=Em[this.tier],r=Math.min(window.devicePixelRatio||1,n.dpr);this.renderer.setPixelRatio(r),this.renderer.setSize(this.width,this.height,!1),this.composer.setPixelRatio(r),this.composer.setSize(this.width,this.height)}setWave(e,t,n){let r=this.wavePass.uniforms;r.uRadius.value=e,r.uIntensity.value=t*Em[this.tier].wave,r.uTime.value=n,r.uInvProj.value.copy(this.camera.projectionMatrixInverse),r.uNear.value=this.camera.near,r.uFar.value=this.camera.far}syncDepth(){let e=this.composer.readBuffer;this.wavePass.uniforms.tDepth.value=e.depthTexture??null,this.wavePass.uniforms.uNear.value=this.camera.near,this.wavePass.uniforms.uFar.value=this.camera.far}setRenderScale(e){let t=Em[this.tier],n=Math.max(.65,Math.min(1,e))*Math.min(window.devicePixelRatio||1,t.dpr);this.renderer.setPixelRatio(n),this.composer.setPixelRatio(n),this.composer.setSize(this.width,this.height)}render(e){this.syncDepth(),this.composer.render(e)}dispose(){this.composer.dispose(),this.ssaoPass?.dispose(),this.bloomPass.dispose(),this.wavePass.dispose(),this.gradePass.dispose()}},Am=e=>440*2**((e-69)/12),jm=64,Mm=60,Nm=126,Pm=[{root:38,pad:[50,57,62,65]},{root:34,pad:[46,53,58,62]},{root:41,pad:[48,53,57,60]},{root:36,pad:[48,52,55,60]},{root:38,pad:[50,57,62,65]},{root:34,pad:[46,53,58,62]},{root:31,pad:[43,50,58,62]},{root:33,pad:[45,52,57,62]}],Fm=[{b:0,m:62,d:2,v:.8},{b:2,m:65,d:1,v:.6},{b:3,m:69,d:1,v:.62},{b:4,m:74,d:1.5,v:.85},{b:5.5,m:72,d:.5,v:.6},{b:6,m:69,d:1.5,v:.72},{b:7.5,m:65,d:.5,v:.55},{b:8,m:67,d:1,v:.62},{b:9,m:69,d:1.5,v:.72},{b:10.5,m:70,d:1,v:.62},{b:11.5,m:69,d:1,v:.62},{b:12,m:65,d:1.5,v:.68},{b:13.5,m:64,d:.5,v:.55},{b:14,m:62,d:2,v:.78},{b:16,m:69,d:1,v:.62},{b:17,m:72,d:1,v:.68},{b:18,m:74,d:1.5,v:.82},{b:19.5,m:76,d:.5,v:.62},{b:20,m:77,d:2,v:.88},{b:22,m:76,d:1,v:.68},{b:23,m:74,d:1,v:.68},{b:24,m:72,d:1,v:.68},{b:25,m:69,d:1.5,v:.72},{b:26.5,m:70,d:1,v:.62},{b:27.5,m:67,d:.5,v:.55},{b:28,m:69,d:2,v:.78},{b:30.5,m:64,d:1.5,v:.62}],Im=[{b:.5,m:86},{b:4.5,m:81},{b:8.5,m:84},{b:12.5,m:79},{b:16.5,m:81},{b:20.5,m:86},{b:24.5,m:82},{b:28.5,m:81}],Lm=[{root:38,pad:[50,57,62,65]},{root:34,pad:[46,53,57,62]},{root:31,pad:[43,50,58,62]},{root:33,pad:[45,52,57,62]}],Rm=[{root:38,pad:[50,57,62,65]},{root:34,pad:[46,53,58,62]},{root:39,pad:[51,55,58,62]},{root:33,pad:[45,52,57,61]}],zm=[{b:0,m:69,d:3,v:.9},{b:1.5,m:65,d:1.5,v:.55},{b:2.5,m:64,d:1.2,v:.5},{b:3,m:62,d:2.5,v:.72},{b:4,m:65,d:2,v:.6},{b:5.5,m:69,d:1.5,v:.55},{b:6.5,m:72,d:1.5,v:.68},{b:7,m:69,d:2.5,v:.65},{b:8,m:67,d:2,v:.6},{b:9.5,m:70,d:1.5,v:.55},{b:10.5,m:69,d:1.5,v:.55},{b:11,m:65,d:2.5,v:.65},{b:12,m:64,d:2,v:.55},{b:13.5,m:69,d:3,v:.72},{b:16,m:62,d:1.5,v:.55},{b:17,m:65,d:1.5,v:.55},{b:18,m:69,d:2.5,v:.72},{b:19.5,m:72,d:1.5,v:.6},{b:20,m:69,d:1.5,v:.55},{b:21.5,m:67,d:1.5,v:.5},{b:22,m:65,d:2.5,v:.68},{b:23.5,m:62,d:1.5,v:.55},{b:24,m:64,d:2.5,v:.65},{b:25.5,m:67,d:1.5,v:.55},{b:26.5,m:70,d:1.5,v:.6},{b:27,m:69,d:2,v:.6},{b:28,m:69,d:1,v:.5},{b:29,m:65,d:1.5,v:.5},{b:30,m:64,d:1.5,v:.55},{b:31,m:62,d:3.2,v:.75}],Bm=[{b:7.5,m:81},{b:15,m:74},{b:23.5,m:77},{b:31.5,m:74}],Vm=[[38,38,50,38,45,38,50,41],[38,38,50,38,46,38,50,41],[38,38,50,38,48,38,50,39],[38,38,50,38,49,50,39,37]],Q=new class{ctx=null;master;buses;reverb;reverbSend;analyser=null;meterBuf=null;noiseWhite=null;noiseBrown=null;started=!1;masterVolume=.85;windGain=null;droneGain=null;fearGain=null;dreadGain=null;airGain=null;heartTimer=0;stepTimer=0;entityStepTimer=0;fear=0;dread=0;dreadTarget=0;toneDensity=.3;booted=!1;musicMode=`off`;musicBeat=0;musicNextTime=0;musicTimer=null;musicSection=null;musicSections=0;musicTension=0;musicLockdown=!1;musicSilence=!1;musicDuck=1;musicScheduled=0;pendingEnding=null;ambTimer=4.5;rareTimer=15;sceneTheme=``;sceneFeature=``;get ready(){return this.started&&this.ctx!==null}get context(){return this.ctx}get mode(){return this.musicMode}async init(){if(this.booted){await this.resume();return}let e=window.AudioContext||window.webkitAudioContext;if(!e)return;try{this.ctx=new e({latencyHint:`interactive`})}catch{return}this.booted=!0;let t=this.ctx,n=t.createDynamicsCompressor();n.threshold.value=-16,n.knee.value=14,n.ratio.value=5,n.attack.value=.006,n.release.value=.22,n.connect(t.destination),this.analyser=t.createAnalyser(),this.analyser.fftSize=2048,n.connect(this.analyser),this.master=t.createGain(),this.master.gain.value=this.masterVolume,this.master.connect(n),this.buses={amb:t.createGain(),sfx:t.createGain(),fear:t.createGain(),ui:t.createGain(),music:t.createGain()},this.buses.amb.gain.value=.9,this.buses.sfx.gain.value=1,this.buses.fear.gain.value=1,this.buses.ui.gain.value=.75,this.buses.music.gain.value=.68;for(let e of Object.keys(this.buses))this.buses[e].connect(this.master);this.reverb=t.createConvolver(),this.reverb.buffer=this.makeImpulse(3.2,2.6),this.reverbSend=t.createGain(),this.reverbSend.gain.value=.55;let r=t.createGain();r.gain.value=.5,this.reverbSend.connect(this.reverb).connect(r).connect(this.master);let i=t.createGain();i.gain.value=.6;let a=t.createConvolver();a.buffer=this.makeImpulse(3.2,2.6);let o=t.createGain();o.gain.value=.5,this.rotateMusicSection(0),this.musicSection.connect(i).connect(a).connect(o).connect(this.buses.music),this.noiseWhite=this.makeNoise(2.5,`white`),this.noiseBrown=this.makeNoise(3.5,`brown`),await this.resume()}async resume(){if(this.ctx){if(this.ctx.state!==`running`)try{await this.ctx.resume()}catch{}!this.started&&this.ctx.state===`running`&&(this.started=!0,this.startAmbience())}}setVolume(e){this.masterVolume=q(e,0,1),this.ctx&&this.master.gain.setTargetAtTime(this.masterVolume,this.ctx.currentTime,.05)}setPaused(e){this.ctx&&(e?this.buses.sfx.gain.setTargetAtTime(.25,this.ctx.currentTime,.15):this.buses.sfx.gain.setTargetAtTime(1,this.ctx.currentTime,.15))}setMusicDuck(e){this.musicDuck=e?.42:1,this.applyMusicGain()}makeNoise(e,t){let n=this.ctx,r=Math.floor(n.sampleRate*e),i=n.createBuffer(1,r,n.sampleRate),a=i.getChannelData(0),o=0;for(let e=0;e<r;e++){let n=Math.random()*2-1;t===`brown`?(o=(o+.02*n)/1.02,a[e]=o*3.2):a[e]=n}return i}makeImpulse(e,t){let n=this.ctx,r=Math.floor(n.sampleRate*e),i=n.createBuffer(2,r,n.sampleRate);for(let e=0;e<2;e++){let n=i.getChannelData(e),a=0;for(let e=0;e<r;e++){let i=e/r,o=Math.random()*2-1;a+=.32*(o-a),n[e]=a*(1-i)**t*(e<300?e/300:1)}}return i}startAmbience(){let e=this.ctx,t=e.createBufferSource();t.buffer=this.noiseBrown,t.loop=!0;let n=e.createBiquadFilter();n.type=`lowpass`,n.frequency.value=320,n.Q.value=.7;let r=e.createGain();r.gain.value=.075;let i=e.createOscillator();i.frequency.value=.07;let a=e.createGain();a.gain.value=150,i.connect(a).connect(n.frequency),t.connect(n).connect(r).connect(this.buses.amb),t.start(),i.start(),this.windGain=r;let o=e.createBufferSource();o.buffer=this.noiseBrown,o.loop=!0;let s=e.createBiquadFilter();s.type=`bandpass`,s.frequency.value=620,s.Q.value=.55;let c=e.createGain();c.gain.value=.03;let l=e.createOscillator();l.frequency.value=.045;let u=e.createGain();u.gain.value=190,l.connect(u).connect(s.frequency),o.connect(s).connect(c).connect(this.buses.amb),o.start(),l.start(),this.airGain=c;let d=e.createGain();d.gain.value=.035;let f=e.createBiquadFilter();f.type=`lowpass`,f.frequency.value=150;for(let[t,n]of[[38,.6],[57.3,.32],[76.1,.18]]){let r=e.createOscillator();r.type=`sawtooth`,r.frequency.value=t;let i=e.createGain();i.gain.value=n,r.connect(i).connect(f),r.start()}f.connect(d).connect(this.buses.amb),this.droneGain=d;let p=e.createGain();p.gain.value=0;let m=e.createBiquadFilter();m.type=`bandpass`,m.frequency.value=1120,m.Q.value=2.5;for(let[t,n]of[[196,.08],[207.7,.07],[415.3,.05],[622.3,.035]]){let r=e.createOscillator();r.type=`triangle`,r.frequency.value=t;let i=e.createGain();i.gain.value=n,r.connect(i).connect(m),r.start()}m.connect(p).connect(this.buses.fear),this.fearGain=p;let h=e.createOscillator();h.type=`sine`,h.frequency.value=100;let g=e.createGain();g.gain.value=.012,h.connect(g).connect(this.buses.amb),h.start();let _=e.createGain();_.gain.value=0;let v=e.createBiquadFilter();v.type=`lowpass`,v.frequency.value=130,v.Q.value=1.4;for(let[t,n,r]of[[36.7,.5,`sawtooth`],[55,.3,`sine`],[73.4,.16,`triangle`],[110,.05,`sine`]]){let i=e.createOscillator();i.type=r,i.frequency.value=t;let a=e.createGain();a.gain.value=n,i.connect(a).connect(v),i.start()}if(v.connect(_).connect(this.buses.fear),this.dreadGain=_,this.musicTimer===null&&(this.musicNextTime=e.currentTime+.35,this.musicTimer=window.setInterval(()=>this.musicPump(),40)),this.pendingEnding){let e=this.pendingEnding;this.pendingEnding=null,this.playEnding(e===`ended-good`)}}setDread(e){this.dreadTarget=q(e,0,1)}setRoomTone(e){this.toneDensity=q((e-.026)/.03,0,1)}setRoomScene(e,t){this.sceneTheme=e,this.sceneFeature=t}rotateMusicSection(e=.22){if(!this.ctx)return;let t=this.musicSection;if(t){let n=this.ctx.currentTime;t.gain.cancelScheduledValues(n),t.gain.setValueAtTime(Math.max(1e-4,t.gain.value),n),t.gain.exponentialRampToValueAtTime(1e-4,n+Math.max(.005,e)),window.setTimeout(()=>{try{t.disconnect()}catch{}},(e+.35)*1e3)}let n=this.ctx.createGain();n.gain.value=1,n.connect(this.buses.music),this.musicSection=n,this.musicSections++}setMusicMode(e){if(this.musicMode!==e){if(this.musicMode=e,this.musicBeat=0,this.ctx&&(this.rotateMusicSection(),this.musicNextTime=this.ctx.currentTime+.18),e===`ended-good`||e===`ended-bad`)this.started&&this.ctx?this.playEnding(e===`ended-good`):this.pendingEnding=e;else if(this.pendingEnding=null,e===`chase`&&this.started&&this.ctx){let e=this.ctx.currentTime+.03;this.mKick(e,.2),this.mBell(38,e,.24,-.1,4),this.mBell(50,e+.012,.1,.12,3),this.scheduleCount(3)}}}updateMusic(e,t){this.musicTension=q(Math.max(t.tension,this.dreadTarget*.9),0,1),this.musicLockdown=t.lockdown,this.musicSilence=t.silence,this.applyMusicGain(),this.updateScatter(e,t.silence)}applyMusicGain(){if(!this.ctx||!this.buses)return;let e=this.musicSilence?.022:1,t=.68*this.musicDuck*e;this.buses.music.gain.setTargetAtTime(t,this.ctx.currentTime,this.musicSilence?.045:.3)}musicBpm(){return this.musicMode===`title`?jm:this.musicMode===`chase`?Nm:Mm}musicStepDur(){return 30/this.musicBpm()}musicBeatDur(){return 60/this.musicBpm()}scheduleCount(e){this.musicScheduled+=e}musicPump(){if(!this.started||!this.ctx)return;let e=this.musicMode;if(e===`off`||e===`ended-good`||e===`ended-bad`||this.ctx.state!==`running`)return;let t=this.ctx.currentTime;this.musicNextTime<t-.3&&(this.musicNextTime=t+.05);let n=t+.28,r=0,i=this.musicStepDur();for(;this.musicNextTime<n&&r++<10;)this.scheduleMusicStep(this.musicBeat,this.musicNextTime),this.musicBeat+=.5,this.musicNextTime+=i}scheduleMusicStep(e,t){let n=this.musicMode,r=this.musicBeatDur(),i=(e%4+4)%4,a=Math.floor(e/4),o=(e,t)=>Math.abs(e-t)<.01;if(n===`title`){let e=a%Pm.length;if(o(i,0)){let n=Pm[e];this.mPad(n.pad.map(Am),t,r*4,.041,540,2.3),this.mCello(Am(n.root),t,r*4,.062),this.scheduleCount(1+n.pad.length*2+2)}for(let e of Fm)o(e.b%32,i+a%8*4)&&(this.mPiano(e.m,t,e.d*r+1.3,e.v,e.m%2==0?-.14:.14),this.scheduleCount(1));for(let e of Im)o(e.b%32,i+a%8*4)&&(this.mBell(e.m,t,.085,e.m%2==0?.18:-.18,3.8),this.scheduleCount(1))}else if(n===`explore`){let e=this.musicLockdown?Rm:Lm,n=e[a%e.length],s=this.musicTension,c=q((s-.2)/.8,0,1);o(i,0)&&(this.mPad(n.pad.map(Am),t,r*4,.036,470,2.4),this.musicLockdown&&a%2==0?(this.mCello(Am(n.root),t,r*4,.05),this.mBell(38,t,.13,-.12,5.6),this.mBell(44,t+.02,.038,.16,4.6)):this.mCello(Am(n.root),t,r*4,.056),this.scheduleCount(1+n.pad.length*2+2),c>.01&&(this.mSub(36.71,t,r*3.6,.03+.05*c),this.mTremolo([64,65],t,r*4,.011+.032*c),c>.45&&this.mTremolo([76,77],t,r*4,.005+.015*c),c>.72&&this.mTremolo([81,82],t,r*4,.004+.009*c,900),this.scheduleCount(1))),c>.15&&(o(i,1)||o(i,3))&&(this.mSub(49,t,.34,.018+.042*c),this.mSub(43.65,t+.17,.28,.011+.026*c),this.scheduleCount(2));let l=a%8*4+i;for(let e of zm)o(e.b,l)&&(this.mPiano(e.m,t,e.d*r+1.4,e.v*(.9+.1*s),e.m%2==0?-.16:.16),this.scheduleCount(1));for(let e of Bm)o(e.b,l)&&(this.mBell(e.m,t,.055,e.m%2==0?.22:-.22,3.8),this.scheduleCount(1))}else if(n===`chase`){let e=Vm[a%Vm.length],n=Math.round(i/.5)%8,s=n===0||n===4,c=(s?.125:.085)+.025*this.musicTension;this.mPluck(e[n],t,r*.4,c),s&&this.mPluck(e[n]+12,t,r*.34,c*.42),this.scheduleCount(s?2:1),s&&(this.mKick(t,.18),this.scheduleCount(1)),(n===2||n===6)&&(this.mTick(t,.04),this.scheduleCount(1)),o(i,0)&&(this.mSub(36.71,t,r*3.8,.085),this.scheduleCount(1),a%2==0&&(this.mWail([76,77,81],t,r*4,.06+.025*this.musicTension),this.scheduleCount(1)),a%4==3&&(this.mRiser(t,r*4,.06),this.scheduleCount(1)))}}playEnding(e){if(!this.started||!this.ctx)return;this.musicDuck=1,this.musicSilence=!1,this.applyMusicGain();let t=this.ctx.currentTime+.1;e?(this.mPad([38,50,57,62,66,69].map(Am),t,4.2,.05,640,3),this.mCello(Am(38),t,4.4,.072),[62,66,69,74,78,81].forEach((e,n)=>this.mBell(e,t+.35+n*.42,.11,Math.max(.05,.25-n*.035),4.6)),this.mPiano(69,t+.35,3.8,.55,-.1),this.mPiano(74,t+1.2,3.8,.5,.1),this.mPiano(78,t+2.1,4.2,.55,0),this.mBell(86,t+3,.085,0,5),this.scheduleCount(14)):(this.mPad([26,38,39,45,50].map(Am),t,4.8,.05,320,3.2),this.mCello(Am(38),t,5,.07),this.mBell(38,t+.05,.22,0,6),this.mBell(44,t+.13,.075,.2,5),this.mTremolo([62,63,69],t+.4,4.4,.034,820),this.mPiano(62,t+1.1,3.4,.4,-.15),this.mPiano(61,t+2.3,3.6,.38,.15),this.mPiano(58,t+3.4,4,.4,0),this.scheduleCount(16))}mPiano(e,t,n,r,i=0){if(!this.started||!this.ctx)return;let a=this.ctx,o=Am(e),s=Math.max(.01,r),c=Math.max(.7,n),l=a.createGain();l.gain.setValueAtTime(1e-4,t),l.gain.linearRampToValueAtTime(.15*s,t+.012),l.gain.exponentialRampToValueAtTime(1e-4,t+c);let u=a.createBiquadFilter();u.type=`lowpass`,u.frequency.setValueAtTime(1500+1400*s,t),u.frequency.exponentialRampToValueAtTime(520,t+c);let d=a.createOscillator();d.type=`triangle`,d.frequency.value=o;let f=a.createOscillator();f.type=`sine`,f.frequency.value=o*2.003;let p=a.createGain();p.gain.value=.24;let m=a.createOscillator();m.type=`sine`,m.frequency.value=o*3.01;let h=a.createGain();h.gain.value=.065;let g=a.createOscillator();g.type=`sawtooth`,g.frequency.value=o*.999;let _=a.createGain();_.gain.value=.05,d.connect(u),f.connect(p).connect(u),m.connect(h).connect(u),g.connect(_).connect(u),u.connect(l),this.route(l,`music`,i,0);for(let e of[d,f,m,g])e.start(t),e.stop(t+c+.08)}mBell(e,t,n,r=0,i=3.4){if(!this.started||!this.ctx)return;let a=this.ctx,o=Am(e),s=Math.max(.01,n),c=a.createGain();c.gain.setValueAtTime(1e-4,t),c.gain.linearRampToValueAtTime(.11*s*3,t+.005),c.gain.exponentialRampToValueAtTime(1e-4,t+i);let l=[[1,1,`sine`],[2.756,.24,`sine`],[5.404,.065,`sine`]],u=[];for(let[e,t,n]of l){let r=a.createOscillator();r.type=n,r.frequency.value=o*e;let i=a.createGain();i.gain.value=t,r.connect(i).connect(c),u.push(r)}this.route(c,`music`,r,0);for(let e of u)e.start(t),e.stop(t+i+.1)}mPad(e,t,n,r,i=480,a=2.4){if(!this.started||!this.ctx)return;let o=this.ctx,s=o.createBiquadFilter();s.type=`lowpass`,s.Q.value=.6,s.frequency.setValueAtTime(i*.68,t),s.frequency.linearRampToValueAtTime(i,t+n*.5),s.frequency.linearRampToValueAtTime(i*.72,t+n+a);let c=o.createGain(),l=Math.min(2.1,n*.45);c.gain.setValueAtTime(1e-4,t),c.gain.linearRampToValueAtTime(r,t+l),c.gain.setValueAtTime(r,t+Math.max(l,n-.2)),c.gain.linearRampToValueAtTime(1e-4,t+n+a);let u=[];for(let t of e)for(let e of[-5.5,5.5]){let n=o.createOscillator();n.type=`sawtooth`,n.frequency.value=t,n.detune.value=e;let r=o.createGain();r.gain.value=.5,n.connect(r).connect(s),u.push(n)}s.connect(c),this.route(c,`music`,0,0);for(let e of u)e.start(t),e.stop(t+n+a+.12)}mCello(e,t,n,r,i=-.14){if(!this.started||!this.ctx)return;let a=this.ctx,o=Am(e),s=a.createGain();s.gain.setValueAtTime(1e-4,t),s.gain.linearRampToValueAtTime(r,t+.9),s.gain.setValueAtTime(r,t+Math.max(.9,n-.35)),s.gain.linearRampToValueAtTime(1e-4,t+n+.6);let c=a.createBiquadFilter();c.type=`lowpass`,c.frequency.value=390,c.Q.value=1.2;let l=[];for(let[e,t,n]of[[1,.7,`sawtooth`],[1.005,.35,`sawtooth`],[.5,.3,`sine`]]){let r=a.createOscillator();r.type=n,r.frequency.value=o*e;let i=a.createGain();i.gain.value=t,r.connect(i).connect(c),l.push(r)}let u=a.createOscillator();u.frequency.value=4.6;let d=a.createGain();d.gain.value=4.2,u.connect(d);for(let e of l)e.type===`sawtooth`&&d.connect(e.detune);c.connect(s),this.route(s,`music`,i,0);for(let e of l)e.start(t),e.stop(t+n+.72);u.start(t),u.stop(t+n+.72)}mSub(e,t,n,r){if(!this.started||!this.ctx)return;let i=this.ctx,a=Math.max(.2,n),o=i.createGain();o.gain.setValueAtTime(1e-4,t),o.gain.linearRampToValueAtTime(r,t+.05),o.gain.exponentialRampToValueAtTime(1e-4,t+a);for(let[n,r,s]of[[1,1,`sine`],[2,.18,`triangle`]]){let c=i.createOscillator();c.type=s,c.frequency.value=e*n;let l=i.createGain();l.gain.value=r,c.connect(l).connect(o),c.start(t),c.stop(t+a+.06)}this.route(o,`music`,0,0)}mTremolo(e,t,n,r,i=880){if(!this.started||!this.ctx)return;let a=this.ctx,o=a.createBiquadFilter();o.type=`bandpass`,o.frequency.value=i,o.Q.value=1.15;let s=a.createGain(),c=Math.min(1,n*.35);s.gain.setValueAtTime(1e-4,t),s.gain.linearRampToValueAtTime(r,t+c),s.gain.setValueAtTime(r,t+Math.max(c,n-.15)),s.gain.linearRampToValueAtTime(1e-4,t+n+.55);let l=a.createOscillator();l.type=`sine`,l.frequency.value=7.4+Math.random()*1.2;let u=a.createGain();u.gain.value=r*.55,l.connect(u).connect(s.gain);let d=[];for(let t of e)for(let n of[-7,7]){let r=a.createOscillator();r.type=`sawtooth`,r.frequency.value=Am(t),r.detune.value=n;let i=a.createGain();i.gain.value=.42/e.length,r.connect(i).connect(o),d.push(r)}o.connect(s),this.route(s,`music`,0,0);for(let e of d)e.start(t),e.stop(t+n+.65);l.start(t),l.stop(t+n+.65)}mPluck(e,t,n,r){if(!this.started||!this.ctx)return;let i=this.ctx,a=Am(e),o=Math.max(.14,n),s=i.createGain();s.gain.setValueAtTime(1e-4,t),s.gain.linearRampToValueAtTime(r,t+.006),s.gain.exponentialRampToValueAtTime(1e-4,t+o);let c=i.createBiquadFilter();c.type=`lowpass`,c.Q.value=2.2,c.frequency.setValueAtTime(1500,t),c.frequency.exponentialRampToValueAtTime(240,t+o*1.25);for(let[e,n,r]of[[1,.55,`sawtooth`],[1.003,.4,`square`],[.5,.5,`sine`]]){let s=i.createOscillator();s.type=r,s.frequency.value=a*e;let l=i.createGain();l.gain.value=n,s.connect(l).connect(c),s.start(t),s.stop(t+o+.06)}c.connect(s),this.route(s,`music`,0,0)}mKick(e,t){if(!this.started||!this.ctx)return;let n=this.ctx,r=n.createOscillator();r.type=`sine`,r.frequency.setValueAtTime(128,e),r.frequency.exponentialRampToValueAtTime(42,e+.14);let i=n.createGain();if(i.gain.setValueAtTime(1e-4,e),i.gain.linearRampToValueAtTime(t,e+.005),i.gain.exponentialRampToValueAtTime(1e-4,e+.26),r.connect(i),this.route(i,`music`,0,0),r.start(e),r.stop(e+.3),this.noiseBrown){let r=n.createBufferSource();r.buffer=this.noiseBrown,r.loop=!0;let i=n.createBiquadFilter();i.type=`lowpass`,i.frequency.setValueAtTime(190,e),i.frequency.exponentialRampToValueAtTime(70,e+.09);let a=n.createGain();a.gain.setValueAtTime(1e-4,e),a.gain.linearRampToValueAtTime(t*.3,e+.004),a.gain.exponentialRampToValueAtTime(1e-4,e+.11),r.connect(i).connect(a),this.route(a,`music`,0,0),r.start(e),r.stop(e+.14)}}mTick(e,t){if(!this.started||!this.ctx)return;let n=this.ctx,r=n.createBufferSource();if(!this.noiseWhite)return;r.buffer=this.noiseWhite,r.loop=!0;let i=n.createBiquadFilter();i.type=`bandpass`,i.frequency.value=2400,i.Q.value=3;let a=n.createGain();a.gain.setValueAtTime(1e-4,e),a.gain.linearRampToValueAtTime(t,e+.003),a.gain.exponentialRampToValueAtTime(1e-4,e+.05),r.connect(i).connect(a),this.route(a,`music`,.16,0),r.start(e),r.stop(e+.08)}mWail(e,t,n,r){if(!this.started||!this.ctx)return;let i=this.ctx,a=i.createBiquadFilter();a.type=`bandpass`,a.frequency.setValueAtTime(760,t),a.frequency.linearRampToValueAtTime(1180,t+n*.6),a.frequency.linearRampToValueAtTime(880,t+n),a.Q.value=2.4;let o=i.createGain();o.gain.setValueAtTime(1e-4,t),o.gain.linearRampToValueAtTime(r,t+n*.28),o.gain.setValueAtTime(r,t+n*.72),o.gain.linearRampToValueAtTime(1e-4,t+n+.5);let s=i.createOscillator();s.frequency.value=5.6;let c=i.createGain();c.gain.value=r*.4,s.connect(c).connect(o.gain);let l=[];for(let t of e)for(let n of[-9,9]){let r=i.createOscillator();r.type=`sawtooth`,r.frequency.value=Am(t),r.detune.value=n;let o=i.createGain();o.gain.value=.38/e.length,r.connect(o).connect(a),l.push(r)}a.connect(o),this.route(o,`music`,0,0);for(let e of l)e.start(t),e.stop(t+n+.62);s.start(t),s.stop(t+n+.62)}mRiser(e,t,n){if(!this.started||!this.ctx||!this.noiseWhite)return;let r=this.ctx,i=r.createBufferSource();i.buffer=this.noiseWhite,i.loop=!0;let a=r.createBiquadFilter();a.type=`bandpass`,a.Q.value=2,a.frequency.setValueAtTime(220,e),a.frequency.exponentialRampToValueAtTime(4200,e+t);let o=r.createGain();o.gain.setValueAtTime(1e-4,e),o.gain.linearRampToValueAtTime(n,e+t*.94),o.gain.linearRampToValueAtTime(1e-4,e+t+.08),i.connect(a).connect(o),this.route(o,`music`,0,0),i.start(e),i.stop(e+t+.15);let s=r.createOscillator();s.type=`sawtooth`,s.frequency.setValueAtTime(82,e),s.frequency.exponentialRampToValueAtTime(330,e+t);let c=r.createGain();c.gain.setValueAtTime(1e-4,e),c.gain.linearRampToValueAtTime(n*.5,e+t*.94),c.gain.linearRampToValueAtTime(1e-4,e+t+.08),s.connect(c),this.route(c,`music`,0,0),s.start(e),s.stop(e+t+.15)}meter(){let e=0,t=0;if(this.analyser){this.meterBuf||=new Float32Array(this.analyser.fftSize),this.analyser.getFloatTimeDomainData(this.meterBuf);let n=0;for(let e=0;e<this.meterBuf.length;e++){let r=this.meterBuf[e];n+=r*r;let i=Math.abs(r);i>t&&(t=i)}e=Math.sqrt(n/this.meterBuf.length)}return{ready:this.ready,state:this.ctx?.state??`none`,mode:this.musicMode,rms:+e.toFixed(4),peak:+t.toFixed(4),beat:+this.musicBeat.toFixed(2),scheduled:this.musicScheduled,tension:+this.musicTension.toFixed(2),duck:+this.musicDuck.toFixed(2),musicGain:+(this.ctx&&this.buses?this.buses.music.gain.value:0).toFixed(4),sections:this.musicSections}}updateScatter(e,t){if(!this.started)return;let n=this.musicMode,r=n===`title`||n===`explore`;if(this.ambTimer-=e,this.ambTimer<=0&&(this.ambTimer=4.5+Math.random()*5.5,r&&!t&&this.playAmbientOneShot()),this.rareTimer-=e,this.rareTimer<=0&&(this.rareTimer=22+Math.random()*24,r&&!t&&this.musicTension<.34&&Math.random()<.72)){let e=Math.random()*1.4-.7,t=Math.random();t<.32?this.breath(e,.028):t<.55?this.farWhisper(e,.036):t<.8?this.stepsBehind(e*.5,.028):this.distantMetal(e,.042)}}playAmbientOneShot(){let e=Math.random()*1.6-.8,t=this.sceneTheme,n=this.sceneFeature,r=Math.random();n===`flooded`||t===`hydro`?r<.46?(this.drip(e,.04+Math.random()*.03),this.drip(-e*.6,.028,.35+Math.random()*.5)):r<.76?this.waterLap(e,.032):r<.9?this.pipeKnock(e*.7,.04):this.distantMetal(e*.7,.032):t===`lab`?r<.36?this.labHum(.35+Math.random()*.35):r<.64?this.glassPing(e,.03):r<.84?this.electricBuzz(.25+Math.random()*.25,e*.4):this.knock(e*.6,.055,0):t===`dorm`?r<.4?this.woodCreak(e,.042):r<.62?this.breath(e*.5,.024):r<.8?this.distantMetal(e*.6,.03):this.windGust(e,.03):t===`chapel`?r<.44?this.choirSwell(.026):r<.7?this.bellToll(e*.4,.03):r<.86?this.woodCreak(-e,.036):this.windGust(e,.028):t===`utility`?r<.38?this.steam(e,.035+Math.random()*.03):r<.68?this.pipeKnock(e,.05):r<.86?this.electricBuzz(.25+Math.random()*.3,e):this.drip(-e,.03):t===`intake`?r<.36?this.intercomStatic(e,.028):r<.66?this.distantMetal(e*.6,.032):r<.84?this.breath(e*.5,.022):this.woodCreak(e,.032):r<.38?this.distantMetal(e,.036):r<.68?this.windGust(e,.03):r<.86?this.woodCreak(e,.036):this.drip(e*.7,.03)}waterLap(e=0,t=.035){this.noise({dur:.85,freq:520,endFreq:240,q:.6,gain:t,color:`brown`,pan:e,reverb:.6,attack:.28}),this.noise({dur:.5,freq:380,endFreq:200,q:.7,gain:t*.55,color:`brown`,pan:-e*.6,reverb:.55,attack:.2,delay:.42})}labHum(e=.4){this.tone({freq:60,dur:1.5,gain:e*.06,type:`sawtooth`,attack:.45,reverb:.25,bus:`amb`}),this.tone({freq:120.5,dur:1.3,gain:e*.03,type:`sine`,attack:.35,reverb:.2,bus:`amb`}),this.noise({dur:.2,freq:3800,q:3,gain:e*.016,color:`white`,reverb:.15,delay:.5})}glassPing(e=0,t=.03){let n=1650+Math.random()*500;this.tone({freq:n,dur:.65,gain:t,type:`sine`,pan:e,reverb:1,attack:.004}),this.tone({freq:n*2.67,dur:.35,gain:t*.3,type:`sine`,pan:e,reverb:.9,delay:.004})}woodCreak(e=0,t=.04){this.tone({freq:62,endFreq:44,dur:.85,gain:t,type:`sawtooth`,pan:e,reverb:.55,attack:.25}),this.noise({dur:.7,freq:320,endFreq:190,q:4.2,gain:t*.55,color:`brown`,pan:e,reverb:.5,attack:.28,delay:.08})}choirSwell(e=.026){this.tone({freq:146.8,dur:3.6,gain:e,type:`triangle`,attack:1.7,reverb:1,bus:`fear`}),this.tone({freq:220,dur:3.4,gain:e*.62,type:`triangle`,attack:1.5,reverb:1,bus:`fear`,delay:.12}),this.tone({freq:293.7,dur:3.2,gain:e*.34,type:`sine`,attack:1.6,reverb:1,bus:`fear`,delay:.24})}bellToll(e=0,t=.035){for(let[n,r,i]of[[98,1,0],[196.6,.42,.004],[293.2,.2,.008],[416,.1,.014]])this.tone({freq:n,endFreq:n*.994,dur:3.8,gain:t*r,type:`triangle`,pan:e,reverb:1,delay:i,attack:.006})}pipeKnock(e=0,t=.05){for(let[n,r,i]of[[224,.6,0],[359,.32,.006],[523,.16,.012]])this.tone({freq:n,endFreq:n*.99,dur:1,gain:t*r,type:`triangle`,pan:e,reverb:.85,delay:i,attack:.004});this.tone({freq:70,endFreq:46,dur:.32,gain:t*.8,type:`sine`,pan:e,reverb:.6}),this.noise({dur:.14,freq:520,endFreq:240,q:2,gain:t*.4,color:`brown`,pan:e,reverb:.7})}electricBuzz(e=.3,t=0){this.tone({freq:100,dur:.16+e*.3,gain:e*.1,type:`sawtooth`,pan:t,reverb:.1,bus:`amb`}),this.noise({dur:.12+e*.16,freq:3400,q:3,gain:e*.045,color:`white`,pan:t,reverb:.1}),this.noise({dur:.04,freq:5200,q:2,gain:e*.03,color:`white`,pan:t,reverb:.15,delay:.07})}intercomStatic(e=0,t=.028){this.noise({dur:.28,freq:1900,endFreq:1400,q:1.8,gain:t,color:`white`,pan:e,reverb:.55}),this.tone({freq:840,dur:.09,gain:t*.35,type:`square`,pan:e,reverb:.45,delay:.26})}windGust(e=0,t=.03){this.noise({dur:2.1,freq:240,endFreq:470,q:.8,gain:t,color:`brown`,pan:e,reverb:.55,attack:.85}),this.noise({dur:1.4,freq:470,endFreq:210,q:.9,gain:t*.6,color:`brown`,pan:e,reverb:.5,attack:.5,delay:.9})}farWhisper(e=0,t=.036){if(!this.started)return;let n=2+Math.floor(Math.random()*2),r=0;for(let i=0;i<n;i++){let n=760+Math.random()*420;this.noise({dur:.1+Math.random()*.08,freq:n,endFreq:n*.78,q:6,gain:t*(.7+Math.random()*.4),color:`white`,pan:e,reverb:.85,delay:r,attack:.03}),r+=.13+Math.random()*.1}}update(e,t){if(!this.started||!this.ctx)return;let n=this.ctx.currentTime,r=t.playing?q(t.fear,0,1):.08;this.fear=r;let i=t.silence,a=i?.035:1;if(this.buses&&(this.buses.amb.gain.setTargetAtTime(.9*a,n,i?.045:.1),this.buses.fear.gain.setTargetAtTime(+a,n,i?.045:.12),this.buses.sfx.gain.setTargetAtTime(+a,n,i?.04:.1)),this.dread+=(this.dreadTarget-this.dread)*Math.min(1,e*(this.dreadTarget>this.dread?1.3:5.5)),this.dreadGain&&this.dreadGain.gain.setTargetAtTime(this.dread*(i?0:.2),n,.08),this.fearGain&&this.fearGain.gain.setTargetAtTime(r*.6,n,.5),this.droneGain&&this.droneGain.gain.setTargetAtTime((.026+r*.045+this.toneDensity*.032+this.dread*.04)*(i?.15:1),n,.35),this.windGain&&this.windGain.gain.setTargetAtTime((.045+r*.03+this.toneDensity*.03)*(i?.1:1),n,.4),this.airGain&&this.airGain.gain.setTargetAtTime((.022+r*.02+this.toneDensity*.022)*(i?.1:1),n,.5),!t.playing)return;let o=t.danger>.4||this.dread>.55?.46:this.dread>.2||this.fear>.55?.62:this.fear>.3?.86:0;if(this.heartTimer-=e,o>0&&this.heartTimer<=0&&!i){this.heartTimer=o;let e=.1+Math.min(.24,Math.max(this.fear,this.dread*.9)*.24);this.tone({freq:62,endFreq:42,dur:.15,gain:e,type:`sine`,bus:`fear`,reverb:.05}),this.tone({freq:54,endFreq:38,dur:.13,gain:e*.72,type:`sine`,delay:.16,bus:`fear`,reverb:.05})}else o<=0&&(this.heartTimer=Math.min(this.heartTimer,.3));t.danger>.05&&(this.entityStepTimer-=e,this.entityStepTimer<=0&&(this.entityStepTimer=(t.danger>.55?.34:.62)+Math.random()*.08,this.entityStep(t.hidden?0:t.danger,.25+t.danger*.5)))}pulse(){this.tone({freq:1480,endFreq:340,dur:.16,gain:.075,type:`sine`,reverb:.5}),this.tone({freq:2960,endFreq:880,dur:.1,gain:.028,type:`triangle`,reverb:.5}),this.noise({dur:.22,freq:5200,endFreq:900,q:1.2,gain:.038,color:`white`,reverb:.4}),this.tone({freq:740,endFreq:620,dur:.9,gain:.022,type:`sine`,delay:.19,reverb:.85,bus:`fear`}),this.tone({freq:55,endFreq:38,dur:.28,gain:.06,type:`sine`,reverb:.15}),this.ctx&&this.pingEcho(.24)}pingEcho(e){this.tone({freq:1180,endFreq:1160,dur:.45,gain:.012,type:`sine`,delay:e,reverb:1}),this.tone({freq:1180,endFreq:1160,dur:.45,gain:.006,type:`sine`,delay:e+.28,reverb:1})}scanDenied(){this.tone({freq:190,endFreq:130,dur:.14,gain:.06,type:`square`,bus:`ui`,reverb:.05})}torchClick(){this.tone({freq:1900,endFreq:700,dur:.025,gain:.035,type:`square`,bus:`ui`,reverb:.05}),this.noise({dur:.03,freq:3200,q:2,gain:.02,bus:`ui`,reverb:.02})}footstep(e,t,n=!1){let r=(e?.1:t?.05:.074)*(.75+Math.random()*.4),i=(Math.random()-.5)*.18;this.noise({dur:.085,freq:t?210:280,endFreq:120,q:.8,gain:r,color:`brown`,pan:i,reverb:.22}),this.tone({freq:t?72:80,endFreq:46,dur:.06,gain:r*.45,type:`sine`,pan:i,reverb:.08}),this.noise({dur:.09,freq:n?1500:1250,endFreq:n?420:620,q:n?.7:1.1,gain:r*(n?.62:.38),color:`white`,pan:i,reverb:.42,delay:.012}),n&&this.noise({dur:.17,freq:900,endFreq:280,q:.6,gain:r*.32,color:`brown`,pan:i,reverb:.5,delay:.03}),e&&this.tone({freq:86,endFreq:55,dur:.07,gain:.045,type:`sine`,reverb:.05})}uiClick(){this.tone({freq:820,endFreq:620,dur:.045,gain:.04,type:`triangle`,bus:`ui`,reverb:.04})}uiHover(){this.tone({freq:1320,endFreq:1380,dur:.025,gain:.014,type:`sine`,bus:`ui`,reverb:0})}confirm(){this.tone({freq:520,endFreq:780,dur:.12,gain:.055,type:`triangle`,bus:`ui`,reverb:.2}),this.tone({freq:780,endFreq:1040,dur:.2,gain:.045,type:`sine`,delay:.1,bus:`ui`,reverb:.25})}deny(){this.tone({freq:180,endFreq:120,dur:.18,gain:.07,type:`square`,bus:`ui`,reverb:.08})}pickup(e){e===`note`?(this.noise({dur:.2,freq:2600,q:.7,gain:.03,color:`white`,reverb:.1}),this.tone({freq:640,endFreq:720,dur:.12,gain:.03,type:`triangle`,bus:`ui`,reverb:.1,delay:.08})):e===`cache`?(this.noise({dur:.16,freq:480,q:1.3,gain:.08,color:`brown`,reverb:.15}),this.tone({freq:440,endFreq:880,dur:.25,gain:.05,type:`sine`,bus:`ui`,reverb:.3,delay:.08})):e===`core`?(this.tone({freq:98,endFreq:196,dur:1.8,gain:.12,type:`sawtooth`,reverb:.7}),this.tone({freq:392,endFreq:587,dur:1.2,gain:.05,type:`sine`,reverb:.8,delay:.15}),this.noise({dur:.9,freq:900,endFreq:3200,q:.8,gain:.04,color:`white`,reverb:.6,delay:.1})):(this.whisper(.2,.12),this.tone({freq:196,endFreq:130,dur:.9,gain:.045,type:`sine`,reverb:.7,delay:.2}))}whisper(e=0,t=.08){if(!this.started)return;let n=3+Math.floor(Math.random()*3),r=0;for(let i=0;i<n;i++){let n=620+Math.random()*520;this.noise({dur:.09+Math.random()*.08,freq:n,endFreq:n*(.72+Math.random()*.2),q:5.5,gain:t*(.7+Math.random()*.5),color:`white`,pan:e,reverb:.55,delay:r,attack:.025}),this.noise({dur:.11+Math.random()*.07,freq:n*.46,endFreq:n*.34,q:3.4,gain:t*.45,color:`white`,pan:e,reverb:.5,delay:r+.012,attack:.03}),r+=.11+Math.random()*.09}this.noise({dur:.3,freq:420,endFreq:230,q:.8,gain:t*.32,color:`brown`,pan:e,reverb:.4,delay:r+.02,attack:.12})}radioBurst(e=0){this.noise({dur:.35,freq:1800,endFreq:1300,q:2.2,gain:.055,color:`white`,pan:e,reverb:.35}),this.tone({freq:1200+Math.random()*600,dur:.09,gain:.02,type:`square`,pan:e,bus:`sfx`,reverb:.2,delay:.05})}bang(e=0,t=.14){this.tone({freq:84,endFreq:36,dur:.5,gain:t,type:`sine`,pan:e,reverb:.75}),this.noise({dur:.42,freq:260,endFreq:100,q:.7,gain:t*.8,color:`brown`,pan:e,reverb:.8}),this.noise({dur:.09,freq:1900,q:1.5,gain:t*.25,color:`white`,pan:e,reverb:.7,delay:.02})}flicker(){this.tone({freq:100,endFreq:98,dur:.08,gain:.022,type:`sawtooth`,bus:`amb`,reverb:.05}),this.noise({dur:.03,freq:3800,q:3,gain:.012,color:`white`,bus:`amb`,reverb:.05})}doorCreak(e=0,t=.08){this.tone({freq:130,endFreq:88,dur:.65,gain:t,type:`sawtooth`,pan:e,reverb:.5,attack:.12}),this.noise({dur:.55,freq:640,endFreq:330,q:5,gain:t*.7,pan:e,reverb:.45,attack:.15})}locker(e){this.noise({dur:.15,freq:520,q:1.8,gain:.07,color:`brown`,pan:.1,reverb:.35}),this.tone({freq:e?330:210,endFreq:e?420:160,dur:.22,gain:.03,type:`triangle`,pan:.1,reverb:.4,delay:.06}),this.noise({dur:.06,freq:2400,q:2.5,gain:.03,color:`white`,pan:.1,reverb:.2,delay:.14})}keypad(e){e?(this.tone({freq:880,dur:.07,gain:.045,type:`square`,bus:`ui`,reverb:.05}),this.tone({freq:1320,dur:.12,gain:.045,type:`square`,bus:`ui`,reverb:.1,delay:.08})):(this.tone({freq:220,endFreq:150,dur:.16,gain:.06,type:`square`,bus:`ui`,reverb:.08}),this.tone({freq:180,endFreq:140,dur:.2,gain:.055,type:`square`,bus:`ui`,reverb:.08,delay:.12}))}beaconOn(e){this.tone({freq:130+e*14,endFreq:390+e*30,dur:.7,gain:.085,type:`sawtooth`,reverb:.55}),this.tone({freq:880+e*110,dur:.3,gain:.04,type:`sine`,reverb:.6,delay:.32}),this.noise({dur:.4,freq:500,endFreq:2600,q:1.1,gain:.04,color:`white`,reverb:.55,delay:.1}),this.bang(0,.05)}breakerOn(){this.bang(0,.12),this.tone({freq:55,dur:1.8,gain:.055,type:`sawtooth`,reverb:.35,attack:.3}),this.tone({freq:110,dur:1.2,gain:.03,type:`square`,reverb:.25,attack:.2,delay:.1}),this.noise({dur:.22,freq:3600,endFreq:900,q:1.4,gain:.05,color:`white`,reverb:.45,delay:.04});for(let e=0;e<4;e++)this.noise({dur:.035,freq:1900+e*160,q:2.4,gain:.03,color:`white`,reverb:.35,delay:.22+e*.13}),this.tone({freq:140+e*12,dur:.05,gain:.025,type:`square`,reverb:.2,delay:.22+e*.13})}lockdown(){this.tone({freq:440,dur:.55,gain:.065,type:`square`,reverb:.7}),this.tone({freq:349,dur:.55,gain:.065,type:`square`,reverb:.7,delay:.6}),this.tone({freq:440,dur:.8,gain:.06,type:`square`,reverb:.8,delay:1.2}),this.tone({freq:40,endFreq:32,dur:2.5,gain:.15,type:`sine`,reverb:.3}),this.tone({freq:220,endFreq:185,dur:1.6,gain:.055,type:`sawtooth`,reverb:.8,attack:.15,delay:1.9}),this.tone({freq:165,endFreq:138,dur:1.6,gain:.045,type:`sawtooth`,reverb:.8,attack:.15,delay:2})}entityStep(e,t){let n=.025+t*.09;this.tone({freq:62,endFreq:40,dur:.16,gain:n,type:`sine`,pan:e,reverb:.35}),this.noise({dur:.13,freq:210,q:.8,gain:n*.7,color:`brown`,pan:e,reverb:.5,delay:.015}),this.noise({dur:.05,freq:1700,q:3.5,gain:n*.16,color:`white`,pan:e,reverb:.45,delay:.035})}stinger(e=1){if(!this.started)return;let t=q(e,.3,1);this.noise({dur:.6,freq:1600,endFreq:180,q:.6,gain:.22*t,color:`white`,reverb:.7}),this.tone({freq:92,endFreq:34,dur:.9,gain:.25*t,type:`sine`,reverb:.4});for(let[e,n]of[[174.6,0],[185,.01],[261.6,.02],[369.9,.03],[554.4,.05]])this.tone({freq:e,endFreq:e*.94,dur:.85,gain:.055*t,type:`sawtooth`,reverb:.8,delay:n,attack:.015})}scream(e=0){this.noise({dur:.8,freq:2400,endFreq:160,q:2.5,gain:.22,color:`white`,pan:e,reverb:.75}),this.tone({freq:460,endFreq:68,dur:.72,gain:.15,type:`sawtooth`,pan:e,reverb:.7}),this.tone({freq:690,endFreq:100,dur:.6,gain:.08,type:`square`,pan:e,reverb:.7,delay:.02}),this.tone({freq:1240,endFreq:240,dur:.5,gain:.05,type:`sawtooth`,pan:e,reverb:.6,delay:.03})}jumpscareHit(e=0){if(this.started){this.tone({freq:96,endFreq:26,dur:.78,gain:.3,type:`sine`,pan:e,reverb:.3}),this.noise({dur:.5,freq:2800,endFreq:220,q:.7,gain:.16,color:`white`,pan:e,reverb:.6});for(let[t,n]of[[118,0],[127.3,.008],[180.5,.016],[254.2,.024]])this.tone({freq:t,endFreq:t*.82,dur:.7,gain:.06,type:`sawtooth`,pan:e,reverb:.65,delay:n,attack:.004});this.tone({freq:3200,endFreq:820,dur:.3,gain:.04,type:`square`,pan:e,reverb:.5,delay:.015})}}growl(e=0,t=.11){this.started&&(this.noise({dur:.72,freq:250,endFreq:110,q:2.2,gain:t*.9,color:`brown`,pan:e,reverb:.65,attack:.12}),this.tone({freq:66,endFreq:45,dur:.85,gain:t*.45,type:`sawtooth`,pan:e,reverb:.55,attack:.14}),this.tone({freq:420,endFreq:260,dur:.5,gain:t*.14,type:`triangle`,pan:e,reverb:.7,attack:.1,delay:.08}))}stunBurst(){this.started&&(this.tone({freq:1400,endFreq:170,dur:.3,gain:.075,type:`sawtooth`,reverb:.45}),this.noise({dur:.34,freq:4400,endFreq:520,q:1.3,gain:.055,color:`white`,reverb:.5}),this.tone({freq:72,endFreq:36,dur:.42,gain:.11,type:`sine`,reverb:.3}),this.noise({dur:.06,freq:5600,q:3,gain:.035,color:`white`,reverb:.3,delay:.11}))}extraction(){this.tone({freq:65,endFreq:98,dur:3.5,gain:.1,type:`sawtooth`,reverb:.6,attack:.4}),this.noise({dur:3.5,freq:900,endFreq:200,q:.6,gain:.06,color:`brown`,reverb:.5}),this.tone({freq:523.3,dur:.7,gain:.04,type:`sine`,reverb:.8,delay:1}),this.tone({freq:784,dur:.8,gain:.035,type:`sine`,reverb:.8,delay:1.3})}death(){this.tone({freq:73,endFreq:24,dur:2.2,gain:.18,type:`sine`,reverb:.5}),this.noise({dur:1.8,freq:1400,endFreq:60,q:.8,gain:.12,color:`white`,reverb:.7})}scanLock(){this.tone({freq:660,endFreq:990,dur:.09,gain:.035,type:`triangle`,bus:`ui`,reverb:.25}),this.tone({freq:990,endFreq:1320,dur:.14,gain:.03,type:`sine`,bus:`ui`,reverb:.3,delay:.08}),this.noise({dur:.18,freq:2400,endFreq:900,q:1.2,gain:.018,color:`white`,bus:`ui`,reverb:.2,delay:.02})}knock(e=0,t=.12,n=0){this.tone({freq:110,endFreq:62,dur:.16,gain:t,type:`sine`,pan:e,reverb:.6,delay:n}),this.noise({dur:.12,freq:420,endFreq:180,q:1.4,gain:t*.8,color:`brown`,pan:e,reverb:.65,delay:n}),this.noise({dur:.03,freq:2200,q:2,gain:t*.25,color:`white`,pan:e,reverb:.5,delay:n+.005})}musicBox(e=0,t=.07){[659.3,587.3,523.3,493.9,440,392,440,493.9].forEach((n,r)=>{let i=r*.34;this.tone({freq:n,endFreq:n*.985,dur:.42,gain:t*(.8+r%2*.2),type:`triangle`,pan:e,reverb:.85,delay:i,attack:.01}),this.tone({freq:n*2.01,dur:.22,gain:t*.22,type:`sine`,pan:e,reverb:.8,delay:i+.01})})}steam(e=0,t=.1){this.noise({dur:1.1,freq:3200,endFreq:1400,q:.9,gain:t,color:`white`,pan:e,reverb:.5,attack:.08}),this.noise({dur:.9,freq:900,endFreq:500,q:.7,gain:t*.5,color:`brown`,pan:e,reverb:.45,delay:.05,attack:.1})}rustle(e=0,t=.08){for(let n=0;n<5;n++)this.noise({dur:.12+Math.random()*.1,freq:1400+Math.random()*1600,endFreq:700,q:1.6,gain:t*(.5+Math.random()*.5),color:`white`,pan:e,reverb:.45,delay:n*.11+Math.random()*.04,attack:.03})}intercomCrackle(e=0,t=.08){this.noise({dur:.5,freq:2100,endFreq:1200,q:2.4,gain:t,color:`white`,pan:e,reverb:.5}),this.tone({freq:880,dur:.12,gain:t*.5,type:`square`,pan:e,reverb:.4,delay:.04}),this.tone({freq:660,dur:.2,gain:t*.4,type:`square`,pan:e,reverb:.4,delay:.2}),this.noise({dur:.3,freq:1500,endFreq:800,q:2,gain:t*.6,color:`white`,pan:e,reverb:.45,delay:.42})}stepsBehind(e=0,t=.1){for(let n=0;n<4;n++){let r=n*.42;this.tone({freq:58,endFreq:38,dur:.14,gain:t*(.8+n*.08),type:`sine`,pan:e,reverb:.5,delay:r}),this.noise({dur:.1,freq:240,q:.9,gain:t*.6,color:`brown`,pan:e,reverb:.55,delay:r+.01}),this.noise({dur:.035,freq:1600,q:3,gain:t*.14,color:`white`,pan:e,reverb:.45,delay:r+.03})}}glimpseOut(){this.tone({freq:520,endFreq:90,dur:.5,gain:.06,type:`sine`,reverb:.7}),this.noise({dur:.4,freq:1800,endFreq:300,q:1.2,gain:.05,color:`white`,reverb:.7,delay:.03})}distantMetal(e=0,t=.06){if(this.started){for(let[n,r,i]of[[173,.5,0],[251,.34,.004],[389,.24,.008],[541,.16,.014],[812,.1,.02]])this.tone({freq:n,endFreq:n*.992,dur:1.9+Math.random()*.7,gain:t*r,type:`triangle`,pan:e,reverb:1,delay:i,attack:.006});this.tone({freq:72,endFreq:48,dur:.6,gain:t*.8,type:`sine`,pan:e,reverb:.8}),this.noise({dur:.24,freq:520,endFreq:240,q:2.2,gain:t*.5,color:`brown`,pan:e,reverb:.95,delay:.01})}}breath(e=0,t=.05){this.noise({dur:.95,freq:480,endFreq:980,q:.9,gain:t*.7,color:`brown`,pan:e,reverb:.25,attack:.5}),this.noise({dur:1.25,freq:720,endFreq:330,q:1.1,gain:t,color:`brown`,pan:e,reverb:.3,attack:.18,delay:1})}drip(e=0,t=.06,n=0){let r=1250+Math.random()*900;this.tone({freq:r,endFreq:r*.56,dur:.13,gain:t,type:`sine`,pan:e,reverb:.9,delay:n,attack:.003}),this.noise({dur:.05,freq:r*1.8,q:2.4,gain:t*.25,color:`white`,pan:e,reverb:.7,delay:n})}stopAllTransient(){this.ctx}panner(e){if(!this.ctx)return null;if(typeof this.ctx.createStereoPanner==`function`){let t=this.ctx.createStereoPanner();return t.pan.value=q(e,-1,1),t}return null}route(e,t,n,r){let i=this.ctx,a=e;if(n!==0){let t=this.panner(n);t&&(e.connect(t),a=t)}if(a.connect(t===`music`&&this.musicSection?this.musicSection:this.buses[t]),r>0){let e=i.createGain();e.gain.value=r,a.connect(e).connect(this.reverbSend)}}tone(e){if(!this.started||!this.ctx)return;let t=this.ctx,n=t.currentTime+(e.delay??0),r=Math.max(.02,e.dur),i=e.gain??.08,a=Math.min(r*.5,e.attack??.01),o=t.createOscillator();o.type=e.type??`sine`,o.frequency.setValueAtTime(Math.max(10,e.freq),n),e.endFreq!==void 0&&o.frequency.exponentialRampToValueAtTime(Math.max(10,e.endFreq),n+r);let s=t.createGain();s.gain.setValueAtTime(1e-4,n),a>.02?s.gain.linearRampToValueAtTime(Math.max(2e-4,i),n+a):s.gain.exponentialRampToValueAtTime(Math.max(2e-4,i),n+a),s.gain.exponentialRampToValueAtTime(1e-4,n+r),o.connect(s),this.route(s,e.bus??`sfx`,e.pan??0,e.reverb??.15),o.start(n),o.stop(n+r+.05)}noise(e){if(!this.started||!this.ctx)return;let t=this.ctx,n=t.currentTime+(e.delay??0),r=Math.max(.03,e.dur),i=e.gain??.06,a=Math.min(r*.6,e.attack??.01),o=t.createBufferSource(),s=e.color===`brown`?this.noiseBrown:this.noiseWhite;if(!s)return;o.buffer=s,o.loop=!0;let c=t.createBiquadFilter();c.type=e.type??`bandpass`,c.frequency.setValueAtTime(e.freq,n),e.endFreq!==void 0&&c.frequency.exponentialRampToValueAtTime(Math.max(20,e.endFreq),n+r),c.Q.value=e.q??.9;let l=t.createGain();l.gain.setValueAtTime(1e-4,n),l.gain.exponentialRampToValueAtTime(Math.max(2e-4,i),n+a),l.gain.exponentialRampToValueAtTime(1e-4,n+r),o.connect(c).connect(l),this.route(l,e.bus??`sfx`,e.pan??0,e.reverb??.2),o.start(n),o.stop(n+r+.08)}},Hm=`last-return.save.v1`,Um={S:5,A:4,B:3,C:2,D:1};function Wm(){let e=typeof navigator<`u`&&navigator.hardwareConcurrency||4;return{quality:typeof matchMedia<`u`&&matchMedia(`(pointer: coarse)`).matches?`medium`:e>=8?`high`:`medium`,sensitivity:1,invertY:!1,master:.85,reducedMotion:!1,reducedFlashes:!1,hudScale:1}}function Gm(){return{version:1,settings:Wm(),archive:[],bestRank:`—`,bestTimeSec:null,runs:[],seenTips:!1}}function Km(){try{let e=localStorage.getItem(Hm);if(!e)return Gm();let t=JSON.parse(e),n={...Gm(),...t,settings:{...Wm(),...t.settings??{}}};return Array.isArray(n.archive)||(n.archive=[]),Array.isArray(n.runs)||(n.runs=[]),n}catch{return Gm()}}function qm(e){try{localStorage.setItem(Hm,JSON.stringify(e))}catch{}}function Jm(e,t){return!e.archive.some(e=>e.id===t.id)&&(e.archive.push({...t,foundAt:new Date().toISOString()}),!0)}function Ym(e,t){let n=!1;if(t.ended===`extracted`){let r=e.bestTimeSec,i=(Um[t.rank]??0)>(Um[e.bestRank]??0),a=t.rank===e.bestRank&&(r===null||t.timeSec<r);(i||a||e.bestRank===`—`)&&(e.bestRank=t.rank,e.bestTimeSec=t.timeSec,n=!0)}return e.runs.unshift(t),e.runs=e.runs.slice(0,12),qm(e),{newBest:n}}function Xm(e){let t=Math.max(0,Math.floor(e)),n=Math.floor(t/60),r=t%60;return`${String(n).padStart(2,`0`)}:${String(r).padStart(2,`0`)}`}var Zm={guided:{label:`GUIDED`,desc:`GUIDED · SOFTER STILL · MORE CHARGE`},field:{label:`FIELD`,desc:`FIELD · THE INTENDED SURVEY`},deep:{label:`DEEP`,desc:`DEEP · FASTER STILL · LESS MERCY`}};function $(e){let t=document.querySelector(e);if(!t)throw Error(`Missing UI element: ${e}`);return t}function Qm(e){return e.replace(/[&<>"']/g,e=>({"&":`&amp;`,"<":`&lt;`,">":`&gt;`,'"':`&quot;`,"'":`&#39;`})[e])}function $m(e){return e.split(/\n{2,}/).map(e=>`<p>${Qm(e).replace(/\n/g,`<br>`)}</p>`).join(``)}var eh=class{actions;app=$(`#app`);boot=$(`#boot`);bootBar=$(`#boot-bar`);bootPct=$(`#boot-pct`);bootStatus=$(`#boot-status`);titleEl=$(`#title`);hud=$(`#hud`);modalRoot=$(`#modal-root`);modalPanel=$(`#modal-panel`);modalBackdrop=$(`#modal-backdrop`);locker=$(`#locker-view`);appEl=$(`#app`);jumpscareEl=$(`#jumpscare`);touchEl=$(`#touch`);commsEl=$(`#comms`);commsSpeaker=$(`#comms-speaker`);commsText=$(`#comms-text`);toastEl=$(`#toast`);promptEl=$(`#hud-prompt`);promptKey=$(`#hud-prompt-key`);promptText=$(`#hud-prompt-text`);promptDetail=$(`#hud-prompt-detail`);promptFill=$(`#hud-prompt-fill`);promptBar=$(`.prompt-bar`);reticle=$(`#hud-reticle`);fxFear=$(`#fx-fear`);fxHit=$(`#fx-hit`);seedInput=$(`#seed-input`);modalKind=null;settings;keypadValue=``;isTouchDevice=!1;lastHud={};lastPromptKey=``;lastFearBucket=-1;commsQueue=[];commsActive=null;commsRemaining=0;commsGap=0;toastRemaining=0;lastHoverAt=0;lastFocus=null;keysListenerOn=!1;stickPointer=null;stickCenter={x:0,y:0};lookPointer=null;lookLast={x:0,y:0};touchSprintOn=!1;constructor(e,t){this.actions=e,this.settings={...t},this.buildCompassStrip(),this.bindStatic(),this.bindModal(),this.bindTouch(),this.bindGlobalSounds(),this.applySettingsToDom(this.settings),this.setMode(`field`)}setBoot(e,t){let n=Math.max(0,Math.min(100,Math.round(e*100)));this.bootBar.style.width=`${n}%`,this.bootPct.textContent=`${n}%`,this.bootStatus.textContent=t}finishBoot(){this.boot.classList.add(`leaving`),window.setTimeout(()=>this.boot.classList.add(`hidden`),650)}showTitle(e){this.titleEl.classList.toggle(`hidden`,!e),e&&(this.hud.classList.add(`hidden`),this.locker.classList.add(`hidden`),this.app.dataset.state=`title`)}setTitleMeta(e){this.seedInput.value=e.seed,$(`#title-site`).innerHTML=`<b>${Qm(e.siteName)}</b><span id="title-code">${Qm(e.siteCode)}</span><span id="title-theme-line">${e.themes.map(e=>Qm(su[e])).join(` · `)} · ${e.roomCount} ROOMS</span>`;let t=String(e.caseNumber).padStart(2,`0`);$(`#title-case`).textContent=t,$(`#boot-build`).textContent=`CASE ${t} · LIDAR RETURN SYSTEM`}setTitleBest(e){$(`#title-best`).textContent=e}setArchiveCount(e,t){$(`#title-archive-count`).textContent=`${String(e).padStart(2,`0`)} / ${String(t).padStart(2,`0`)}`}setTitleTelemetry(e,t){$(`#title-feed-primary`).textContent=e,$(`#title-feed-secondary`).textContent=t}setMode(e){document.querySelectorAll(`.mode-btn`).forEach(t=>{t.classList.toggle(`active`,t.dataset.mode===e),t.setAttribute(`aria-pressed`,String(t.dataset.mode===e))}),$(`#mode-desc`).textContent=Zm[e].desc}get selectedMode(){return document.querySelector(`.mode-btn.active`)?.dataset.mode??`field`}bindStatic(){$(`#btn-start`).addEventListener(`click`,()=>{let e=this.seedInput.value.trim()||`BLACKWATER`;this.actions.onStart(e,this.selectedMode)}),$(`#btn-random`).addEventListener(`click`,()=>{let e=this.actions.onRandomSeed();this.seedInput.value=e,this.actions.onSeedCommit(e)}),$(`#btn-daily`).addEventListener(`click`,()=>{let e=this.actions.onDailySeed();this.seedInput.value=e,this.actions.onSeedCommit(e)}),this.seedInput.addEventListener(`change`,()=>{let e=this.seedInput.value.trim();e&&this.actions.onSeedCommit(e)}),this.seedInput.addEventListener(`keydown`,e=>{if(e.key===`Enter`){e.preventDefault();let t=this.seedInput.value.trim()||`BLACKWATER`;this.seedInput.blur(),this.actions.onSeedCommit(t)}e.stopPropagation()}),document.querySelectorAll(`.mode-btn`).forEach(e=>{e.addEventListener(`click`,()=>{let t=e.dataset.mode;this.setMode(t),this.actions.onModeChange(t)})}),$(`#btn-title-archive`).addEventListener(`click`,()=>this.actions.onTitleArchive()),$(`#btn-title-settings`).addEventListener(`click`,()=>this.actions.onTitleSettings()),$(`#btn-title-help`).addEventListener(`click`,()=>this.actions.onTitleHelp()),this.modalBackdrop.addEventListener(`click`,()=>{this.modalKind&&this.modalKind!==`summary`&&this.actions.onModalClose()})}showHud(e){this.hud.classList.toggle(`hidden`,!e),e&&(this.app.dataset.state=`playing`)}setHud(e){let t=this.lastHud,n=(e,n)=>{if(t[e]===n)return;t[e]=n;let r=document.getElementById(e);r&&(r.textContent=n)};n(`hud-site`,e.siteName.toUpperCase()),n(`hud-room`,e.roomName.toUpperCase()),n(`hud-obj-label`,e.objectiveLabel),n(`hud-obj-detail`,e.objectiveDetail),n(`hud-battery`,String(Math.round(e.battery)));let r=$(`#hud-battery-fill`),i=`${Math.max(0,Math.min(100,e.battery))}%`;t.bw!==i&&(t.bw=i,r.style.width=i),n(`hud-torch`,e.torchOn?`TORCH ON`:`TORCH OFF`),n(`hud-pulse-status`,e.pulseReady?`PULSE READY`:e.cooldownPct>.02?`RECHARGE ${Math.round(e.cooldownPct*100)}%`:`CELL LOW`);let a=document.getElementById(`hud-pulse-status`);a&&a.classList.toggle(`charging`,!e.pulseReady),n(`hud-composure`,String(Math.max(0,Math.round(e.composure)))),n(`hud-composure-note`,e.composureNote);let o=$(`#hud-composure-fill`),s=`${Math.max(0,Math.min(100,e.composure))}%`;t.cw!==s&&(t.cw=s,o.style.width=s),n(`hud-echoes`,`${e.echoes[0]}/${e.echoes[1]}`),n(`hud-notes`,`${e.notes[0]}/${e.notes[1]}`),n(`hud-caches`,`${e.caches[0]}/${e.caches[1]}`),n(`hud-archive`,e.archiveLabel);let c=$(`#hud-archive`),l=e.archiveOpen?`open`:``;t.ac!==l&&(t.ac=l,c.classList.toggle(`open`,e.archiveOpen));let u=$(`#hud-obj-bar`),d=`${Math.max(0,Math.min(100,e.objectiveProgress*100))}%`;t.ow!==d&&(t.ow=d,u.style.width=d),this.hud.classList.toggle(`low`,e.lowComposure),this.hud.classList.toggle(`low-battery`,e.lowBattery),this.reticle.classList.toggle(`pulse-active`,e.pulseActive),this.reticle.classList.toggle(`pulse-cool`,!e.pulseReady&&!e.pulseActive);let f=(e.bearing%360+360)%360,p=document.getElementById(`compass-strip`);p&&(p.style.transform=`translateX(${-(f/360*1440).toFixed(1)}px)`),n(`hud-bearing`,`${String(Math.round(f)%360).padStart(3,`0`)}°`);let m=e.markers.map(e=>`${e.label}:${Math.round(e.bearing)}:${e.tone}`).join(`|`);if(t.mk!==m){t.mk=m;let n=$(`#compass-markers`);n.innerHTML=``;for(let t of e.markers){let e=(t.bearing-f+540)%360-180;if(Math.abs(e)>68)continue;let r=document.createElement(`div`);r.className=`cmark ${t.tone===`amber`?``:t.tone}`,r.style.left=`${50+e/68*47}%`,r.innerHTML=`<i></i><span>${Qm(t.label)}</span>`,n.appendChild(r)}}let h=Math.max(0,Math.min(1,e.fear));if(this.fxFear.style.opacity=String(Math.max(0,Math.min(.9,(h-.14)*1.05))),e.lowComposure){let e=Math.round(h*10);e!==this.lastFearBucket&&(this.lastFearBucket=e,this.fxFear.style.background=`radial-gradient(85% 85% at 50% 50%, transparent ${42-e}%, rgba(120, 10, 8, ${.34+e*.02}) 90%, rgba(60, 4, 4, 0.82) 100%)`)}}setPrompt(e,t=0){if(!e){this.lastPromptKey!==``&&(this.lastPromptKey=``,this.promptEl.classList.add(`hidden`));return}let n=`${e.key}|${e.label}|${e.detail??``}`;n!==this.lastPromptKey&&(this.lastPromptKey=n,this.promptEl.classList.remove(`hidden`),this.promptKey.textContent=e.key,this.promptText.textContent=e.label,this.promptDetail.textContent=e.detail??``);let r=Math.max(0,Math.min(1,t));this.promptFill.style.width=`${r*100}%`,this.promptBar.style.opacity=e.hold?`1`:`0`}setLocker(e,t=`LOCKER SEALED`){if(this.locker.classList.toggle(`hidden`,!e),document.body.classList.toggle(`in-locker`,e),e){let e=this.locker.querySelector(`.locker-label b`);e&&(e.textContent=t)}}flashHit(){this.fxHit.classList.add(`show`),window.setTimeout(()=>this.fxHit.classList.remove(`show`),80)}jumpscare(e,t=!1){e?(this.jumpscareEl.classList.remove(`hidden`),this.jumpscareEl.classList.toggle(`reduced`,t),this.appEl.classList.add(`scare-on`),this.jumpscareEl.offsetWidth,this.jumpscareEl.classList.add(`active`)):(this.jumpscareEl.classList.add(`hidden`),this.jumpscareEl.classList.remove(`active`),this.appEl.classList.remove(`scare-on`))}pinJumpscare(e){e?this.jumpscare(!0,!1):this.jumpscare(!1)}queueComms(e,t,n=4.4,r=!1){let i={speaker:e,text:t,duration:n};r?(this.commsQueue.length=0,this.commsActive=null,this.commsGap=0,this.startComms(i)):(this.commsQueue.length>=5&&this.commsQueue.shift(),this.commsQueue.push(i))}startComms(e){this.commsActive=e,this.commsRemaining=e.duration,this.commsSpeaker.textContent=e.speaker,this.commsText.textContent=e.text,this.commsEl.classList.add(`show`)}clearComms(){this.commsQueue.length=0,this.commsActive=null,this.commsRemaining=0,this.commsEl.classList.remove(`show`)}toast(e,t=2.6){this.toastEl.textContent=e,this.toastEl.classList.add(`show`),this.toastRemaining=t}update(e){this.commsActive?(this.commsRemaining-=e,this.commsRemaining<=0&&(this.commsActive=null,this.commsEl.classList.remove(`show`),this.commsGap=.35)):this.commsGap>0?(this.commsGap-=e,this.commsGap<=0&&this.commsQueue.length>0&&this.startComms(this.commsQueue.shift())):this.commsQueue.length>0&&this.startComms(this.commsQueue.shift()),this.toastRemaining>0&&(this.toastRemaining-=e,this.toastRemaining<=0&&this.toastEl.classList.remove(`show`))}openModal(e,t,n={}){this.modalKind&&this.modalRoot.classList.add(`hidden`),this.lastFocus=document.activeElement instanceof HTMLElement?document.activeElement:null,this.modalKind=e,this.modalPanel.className=`modal-panel cut${n.size===`wide`?` wide`:n.size===`narrow`?` narrow`:``}${n.extraClass?` ${n.extraClass}`:``}`,this.modalPanel.innerHTML=t;let r=this.modalPanel.querySelector(`.modal-title, .summary-title, .echo-title, h1, h2`)?.textContent?.replace(/\s+/g,` `).trim();this.modalPanel.setAttribute(`aria-label`,r||e),this.modalBackdrop.style.pointerEvents=n.dismissable===!1?`none`:`auto`,this.modalRoot.classList.remove(`hidden`),this.app.dataset.state=`modal`,this.commsEl.classList.remove(`show`),this.promptEl.classList.add(`hidden`),this.lastPromptKey=``;let i=(n.autofocus?this.modalPanel.querySelector(n.autofocus):null)??this.modalPanel.querySelector(`[data-autofocus]`)??this.modalPanel.querySelector(`button, input`);window.requestAnimationFrame(()=>{this.modalKind&&i?.focus({preventScroll:!0})})}closeModal(){if(this.modalKind){if(this.modalRoot.classList.add(`hidden`),this.modalPanel.innerHTML=``,this.modalKind=null,this.lastFocus&&document.contains(this.lastFocus))try{this.lastFocus.focus({preventScroll:!0})}catch{}this.lastFocus=null}}bindModal(){this.modalPanel.addEventListener(`keydown`,e=>{if(e.key!==`Tab`)return;let t=Array.from(this.modalPanel.querySelectorAll(`button:not([disabled]), a[href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])`)).filter(e=>e.getClientRects().length>0);if(t.length===0){e.preventDefault(),this.modalPanel.focus({preventScroll:!0});return}let n=t[0],r=t[t.length-1],i=document.activeElement;e.shiftKey?i!==n&&this.modalPanel.contains(i)||(e.preventDefault(),r.focus({preventScroll:!0})):i!==r&&this.modalPanel.contains(i)||(e.preventDefault(),n.focus({preventScroll:!0}))},!0),this.modalPanel.addEventListener(`click`,e=>{let t=e.target,n=t.closest(`[data-key]`);if(n){this.keypadPress(n.dataset.key??``);return}let r=t.closest(`[data-seg]`);if(r){let e=r.dataset.seg,t=r.dataset.val??``;this.modalPanel.querySelectorAll(`[data-seg="${e}"]`).forEach(e=>e.classList.toggle(`active`,e===r)),this.settings[e]=t,this.emitSettings();return}let i=t.closest(`[data-action]`);if(i){let e=i.dataset.action??``;e===`close`?this.actions.onModalClose():this.actions.onModalAction(e)}});let e=e=>{let t=e.target;if(!t||!this.modalKind)return;let n=t.dataset?.setting;n&&(t instanceof HTMLInputElement&&(t.type===`checkbox`?this.settings[n]=t.checked:t.type===`range`&&(this.settings[n]=Number(t.value))),this.emitSettings())};this.modalPanel.addEventListener(`input`,e),this.modalPanel.addEventListener(`change`,e)}applySettingsToDom(e){this.hud.style.setProperty(`--hud-scale`,String(e.hudScale)),this.fxFear.style.transition=e.reducedFlashes?`none`:``,this.app.classList.toggle(`reduced-motion`,e.reducedMotion),this.app.classList.toggle(`reduced-flashes`,e.reducedFlashes)}readSettingsFromDom(){let e=this.modalPanel,t=(t,n)=>{let r=e.querySelector(`[data-setting="${t}"]`);return r?Number(r.value):n},n=(t,n)=>{let r=e.querySelector(`[data-setting="${t}"]`);return r?r.checked:n},r={quality:this.settings.quality,sensitivity:t(`sensitivity`,this.settings.sensitivity),invertY:n(`invertY`,this.settings.invertY),master:t(`master`,this.settings.master),reducedMotion:n(`reducedMotion`,this.settings.reducedMotion),reducedFlashes:n(`reducedFlashes`,this.settings.reducedFlashes),hudScale:t(`hudScale`,this.settings.hudScale)};return this.settings={...r},{...r}}emitSettings(){let e=this.modalPanel,t=this.readSettingsFromDom(),n=e.querySelector(`output[data-out="sensitivity"]`);n&&(n.textContent=`${t.sensitivity.toFixed(2)}×`);let r=e.querySelector(`output[data-out="hudScale"]`);r&&(r.textContent=`${Math.round(t.hudScale*100)}%`);let i=e.querySelector(`output[data-out="master"]`);i&&(i.textContent=`${Math.round(t.master*100)}%`),this.applySettingsToDom(t),this.actions.onSettingsChange(t)}openSettings(e){this.settings={...e};let t=(t,n,r)=>`<button type="button" data-seg="${t}" data-val="${n}" class="${String(e[t])===n?`active`:``}">${r}</button>`,n=`
      <button class="modal-x" type="button" data-action="close" aria-label="Close settings">×</button>
      <span class="modal-kicker">SYSTEM CONFIGURATION</span>
      <h2 class="modal-title">Field <em>settings</em></h2>
      <p class="modal-lede">Tune the scanner. Changes apply immediately and are saved to this browser only.</p>
      <div class="setting-list">
        <div class="setting-row">
          <div class="setting-copy"><b>Render quality</b><span>Point cloud density, reflections and post-processing.</span></div>
          <div class="seg">${t(`quality`,`low`,`LOW`)}${t(`quality`,`medium`,`MED`)}${t(`quality`,`high`,`HIGH`)}${t(`quality`,`ultra`,`ULTRA`)}</div>
        </div>
        <div class="setting-row">
          <div class="setting-copy"><b>Look sensitivity</b><span>Mouse and touch look speed.</span></div>
          <div class="setting-control"><input data-setting="sensitivity" type="range" min="0.4" max="2" step="0.05" value="${e.sensitivity}" aria-label="Look sensitivity"><output data-out="sensitivity">${e.sensitivity.toFixed(2)}×</output></div>
        </div>
        <div class="setting-row">
          <div class="setting-copy"><b>HUD scale</b><span>Readout size for small or large displays.</span></div>
          <div class="setting-control"><input data-setting="hudScale" type="range" min="0.85" max="1.2" step="0.05" value="${e.hudScale}" aria-label="HUD scale"><output data-out="hudScale">${Math.round(e.hudScale*100)}%</output></div>
        </div>
        <div class="setting-row">
          <div class="setting-copy"><b>Master volume</b><span>Wind, drone, scanner and scares.</span></div>
          <div class="setting-control"><input data-setting="master" type="range" min="0" max="1" step="0.05" value="${e.master}" aria-label="Master volume"><output data-out="master">${Math.round(e.master*100)}%</output></div>
        </div>
        <div class="setting-row">
          <div class="setting-copy"><b>Invert vertical look</b><span>Flip mouse and touch pitch.</span></div>
          <div class="setting-control"><input data-setting="invertY" type="checkbox" ${e.invertY?`checked`:``} aria-label="Invert vertical look"></div>
        </div>
        <div class="setting-row">
          <div class="setting-copy"><b>Reduced motion</b><span>Less camera movement and sway.</span></div>
          <div class="setting-control"><input data-setting="reducedMotion" type="checkbox" ${e.reducedMotion?`checked`:``} aria-label="Reduced motion"></div>
        </div>
        <div class="setting-row">
          <div class="setting-copy"><b>Reduced flashes</b><span>Calmer lamp flicker and jumpscare flashes.</span></div>
          <div class="setting-control"><input data-setting="reducedFlashes" type="checkbox" ${e.reducedFlashes?`checked`:``} aria-label="Reduced flashes"></div>
        </div>
      </div>
      <div class="modal-actions">
        <button class="btn-solid cut" type="button" data-action="close" data-autofocus>APPLY &amp; CLOSE</button>
      </div>`;this.openModal(`settings`,n)}openPause(e){let t=yu[Math.floor(Math.random()*yu.length)],n=`
      <button class="modal-x" type="button" data-action="close" aria-label="Resume survey">×</button>
      <span class="modal-kicker">SURVEY ON HOLD · NO TIME IS PASSING</span>
      <h2 class="modal-title">Survey <em>paused</em></h2>
      <div class="pause-info">
        <div><span>SITE</span><b>${Qm(e.siteName)}</b></div>
        <div><span>SEED</span><b>${Qm(e.seed)}</b></div>
        <div><span>MODE · TIME</span><b>${Qm(e.modeLabel)} · ${Xm(e.time)}</b></div>
        <div><span>COLLECTED</span><b>${e.echoes[0]}/${e.echoes[1]} echoes · ${e.notes[0]}/${e.notes[1]} notes · ${e.caches[0]}/${e.caches[1]} caches</b></div>
      </div>
      <div class="pause-menu">
        <button class="btn-solid cut" type="button" data-action="pause-resume" data-autofocus>RESUME SURVEY →</button>
        <button class="btn-line" type="button" data-action="pause-settings">SETTINGS</button>
        <button class="btn-line" type="button" data-action="pause-restart">RESTART SITE</button>
        <button class="btn-line" type="button" data-action="pause-new">NEW SITE</button>
        <button class="btn-danger" type="button" data-action="pause-title">RETURN TO TITLE</button>
      </div>
      <p class="pause-tip"><b>FIELD NOTE //</b> ${Qm(t)}</p>`;this.openModal(`pause`,n)}openHelp(){this.openModal(`help`,`
      <button class="modal-x" type="button" data-action="close" aria-label="Close field manual">×</button>
      <span class="modal-kicker">MERIDIAN SURVEY · FIELD MANUAL 7C</span>
      <h2 class="modal-title">How to <em>come back</em></h2>
      <p class="modal-lede">The site is different every time you press BEGIN. One shift takes about ten to fifteen minutes. Learn the return, keep your composure, and do not stare at anything that is too tall.</p>
      <div class="manual-grid">
        <div class="manual-block">
          <h3>The survey</h3>
          <ol class="manual-rules">
            <li><b>Reset the distribution board.</b> Find it in the darkened utility room. Beacons have no charge before this.</li>
            <li><b>Align all three survey beacons.</b> Hold <kbd>E</kbd> at each unit. Every beacon wakes the Still a little more.</li>
            <li><b>Survive the lockdown.</b> After the third beacon the lamps turn red and the site gets faster. The extraction lift unlocks.</li>
            <li><b>Return to the entry lift.</b> Hold <kbd>E</kbd> to extract. What you carry decides your ending.</li>
            <li><b>Go further, optionally.</b> Collect echoes, field notes, charge caches and the sealed Anomaly Core. A note holds the archive keypad code.</li>
          </ol>
          <h3 style="margin-top:18px">Endings</h3>
          <p><b style="color:var(--bone)">Unaccounted</b> — leave with 0–2 echoes. <b style="color:var(--bone)">Witnessed</b> — leave with 3–4 echoes, or 5 without the core. <b style="color:var(--amber-soft)">Last Return</b> — leave with 5+ echoes and the Anomaly Core.</p>
        </div>
        <div class="manual-block">
          <h3>Controls</h3>
          <dl class="manual-keys">
            <dt><kbd>W</kbd><kbd>A</kbd><kbd>S</kbd><kbd>D</kbd></dt><dd>Move</dd>
            <dt><kbd>MOUSE</kbd></dt><dd>Look · click the scene to capture the mouse</dd>
            <dt><kbd>SHIFT</kbd></dt><dd>Sprint (loud, the Still hears you)</dd>
            <dt><kbd>C</kbd> / <kbd>CTRL</kbd></dt><dd>Crouch toggle / hold crouch</dd>
            <dt><kbd>Q</kbd> / <kbd>RMB</kbd></dt><dd>Fire a LiDAR pulse (8% cell)</dd>
            <dt><kbd>F</kbd></dt><dd>Torch on / off (cell recovers when off)</dd>
            <dt><kbd>E</kbd> / <kbd>LMB</kbd></dt><dd>Interact, read, hold to use, leave locker</dd>
            <dt><kbd>M</kbd> / <kbd>TAB</kbd></dt><dd>Site map</dd>
            <dt><kbd>ESC</kbd></dt><dd>Pause · close panel</dd>
          </dl>
          <h3 style="margin-top:18px">The Still</h3>
          <ol class="manual-rules">
            <li><b>It moves only while unobserved.</b> Keep it in the centre of your view and it freezes.</li>
            <li><b>A pulse throws it back.</b> The wavefront is white-hot in the return; if it hits the shape, the Still is stunned and displaced.</li>
            <li><b>The torch does nothing to it.</b> Light is for you, not for it.</li>
            <li><b>Hide in lockers.</b> It loses you unless it watched you climb in. Do not hide with it on top of you.</li>
            <li><b>Composure is your life.</b> Proximity and attacks drain it. Distance, beacons and caches restore it. At zero, the survey ends.</li>
          </ol>
        </div>
      </div>
      <div class="modal-actions"><button class="btn-line" type="button" data-action="close">CLOSE MANUAL</button></div>`,{size:`wide`})}openArchive(e,t){let n=(e,t)=>e.map(e=>e.found?`<div class="archive-entry"><span>${t===`echo`?`ECHO`:`FIELD NOTE`} · ${Qm(e.source)}</span><b>${Qm(e.title)}</b><p>${Qm(e.body)}</p></div>`:`<div class="archive-entry locked"><span>${t===`echo`?`ECHO`:`FIELD NOTE`} · UNRECOVERED</span><b>Undiscovered ${t===`echo`?`echo`:`note`}</b><p>Found in a future survey.</p></div>`).join(``),r=e.filter(e=>e.kind===`echo`),i=e.filter(e=>e.kind===`note`),a=`
      <button class="modal-x" type="button" data-action="close" aria-label="Close archive">×</button>
      <span class="modal-kicker">PERSISTENT RECORD · THIS BROWSER ONLY</span>
      <h2 class="modal-title">Survey <em>archive</em></h2>
      <p class="modal-lede">Every echo and field note you recover is kept here between runs, on this device. Recover all of them to complete the archive.</p>
      <div class="archive-cols">
        <div class="archive-col">
          <h3>Echoes <span>${t.echoes} FOUND</span></h3>
          ${n(r,`echo`)}
        </div>
        <div class="archive-col">
          <h3>Field notes <span>${t.notes} FOUND</span></h3>
          ${n(i,`note`)}
        </div>
      </div>
      <div class="modal-actions"><button class="btn-line" type="button" data-action="close">CLOSE ARCHIVE</button></div>`;this.openModal(`archive`,a,{size:`wide`})}openNote(e){let t=`
      <button class="modal-x" type="button" data-action="close" aria-label="Close note">×</button>
      <span class="modal-kicker">RECOVERED DOCUMENT · FIELD NOTE ${String(e.index).padStart(2,`0`)} / ${String(e.total).padStart(2,`0`)}</span>
      <div class="note-paper">
        <span class="note-kicker">${Qm(e.kicker)}</span>
        <h3>${Qm(e.title)}</h3>
        <div class="note-rule"></div>
        ${$m(e.body)}
      </div>
      <div class="note-foot">
        <span>${e.archived?`ARCHIVED TO SURVEY RECORD`:`UNREAD`}</span>
        <button class="btn-line" type="button" data-action="close" data-autofocus>RETURN TO SURVEY <kbd>E</kbd></button>
      </div>`;this.openModal(`note`,t,{extraClass:`paper-mode`,autofocus:`[data-autofocus]`})}openEcho(e){let t=`
      <button class="modal-x" type="button" data-action="close" aria-label="Release echo">×</button>
      <span class="echo-code">${Qm(e.code)}</span>
      <h2 class="echo-title">${Qm(e.title)}</h2>
      <p class="echo-quote">${Qm(e.quote)}</p>
      <div class="echo-foot">
        <span>ECHO ${String(e.index).padStart(2,`0`)} / ${String(e.total).padStart(2,`0`)} · ${e.archived?`ARCHIVED`:`RELEASED`}</span>
        <button class="btn-solid cut" type="button" data-action="close" data-autofocus>RETURN TO SURVEY</button>
      </div>`;this.openModal(`echo`,t,{extraClass:`echo-mode`})}openKeypad(e){this.keypadValue=``;let t=`
      <button class="modal-x" type="button" data-action="close" aria-label="Close keypad">×</button>
      <span class="modal-kicker">SEALED ARCHIVE · KEYPAD</span>
      <h2 class="modal-title">Archive <em>lock</em></h2>
      <p class="modal-lede">A four-digit code opens the sealed room. Wrong codes are loud.</p>
      <div class="keypad-display">${[0,1,2,3].map(e=>`<span data-slot="${e}"></span>`).join(``)}</div>
      <div class="keypad-grid">${[`1`,`2`,`3`,`4`,`5`,`6`,`7`,`8`,`9`,`C`,`0`,`OK`].map(e=>`<button type="button" data-key="${e}" aria-label="${e===`C`?`Clear`:e===`OK`?`Submit code`:`Digit ${e}`}">${e}</button>`).join(``)}</div>
      <p class="keypad-status" id="keypad-status">ENTER FOUR-DIGIT ARCHIVE CODE</p>
      <p class="keypad-hint">${e?`RECOVERED FROM FIELD NOTE: <b>${Qm(e)}</b>`:`NO CODE RECOVERED YET. SEARCH THE FIELD NOTES.`}</p>`;this.openModal(`keypad`,t,{size:`narrow`,extraClass:`keypad-mode`})}renderKeypad(){this.modalPanel.querySelectorAll(`.keypad-display span`).forEach((e,t)=>{let n=this.keypadValue[t]??``;e.textContent=n,e.classList.toggle(`filled`,n!==``)})}setKeypadStatus(e,t=``){let n=this.modalPanel.querySelector(`#keypad-status`);n&&(n.textContent=e,n.className=`keypad-status${t?` ${t}`:``}`)}keypadPress(e){if(this.modalKind===`keypad`){if(e>=`0`&&e<=`9`)this.keypadValue.length<4&&(this.keypadValue+=e,this.actions.onSfx(`click`));else if(e===`C`)this.keypadValue=``,this.actions.onSfx(`click`);else if(e===`OK`){if(this.keypadValue.length<4){this.setKeypadStatus(`FOUR DIGITS REQUIRED`,`error`),this.actions.onSfx(`deny`);return}this.actions.onKeypadSubmit(this.keypadValue);return}this.renderKeypad()}}keypadResult(e,t){this.modalKind===`keypad`&&(this.setKeypadStatus(t,e?`ok`:`error`),this.keypadValue=``,this.renderKeypad())}openMap(e,t){let n=`
      <button class="modal-x" type="button" data-action="close" aria-label="Close map">×</button>
      <span class="modal-kicker">SCHEMATIC RETURN · ${Qm(e.seed)}</span>
      <h2 class="modal-title">Site <em>map</em></h2>
      <div class="map-wrap">
        <div class="map-frame"><canvas id="map-canvas" width="720" height="720" aria-label="Generated floor plan"></canvas></div>
        <div class="map-side">
          <h3>${Qm(e.siteName)}</h3>
          <p>Every survey builds a different facility. Thick lines are measured walls. Rooms stay unnamed until the scanner maps them: fire a pulse inside a room, or hold position while the forward sweep resolves it.</p>
          <ul class="map-list">
            <li><span>Current task</span><b>${Qm(e.objective)}</b></li>
            <li><span>Archive</span><b>${Qm(e.archive)}</b></li>
            <li><span>Contact</span><b>${Qm(e.contact)}</b></li>
            <li><span>Rooms</span><b>${e.surveyed} / ${e.rooms} measured</b></li>
          </ul>
          <div class="map-legend">
            <span><i class="lg-player"></i>YOU</span>
            <span><i class="lg-room"></i>ROOM</span>
            <span><i class="lg-obj"></i>TASK</span>
            <span><i class="lg-echo"></i>ECHO</span>
            <span><i class="lg-note"></i>NOTE</span>
          </div>
          <div class="modal-actions"><button class="btn-line" type="button" data-action="close" data-autofocus>BACK TO SURVEY <kbd>M</kbd></button></div>
        </div>
      </div>`;this.openModal(`map`,n,{size:`wide`});let r=document.getElementById(`map-canvas`);if(r){let e=r.getContext(`2d`);e&&t(e,r)}}openSummary(e){let t=[[`TIME`,Xm(e.timeSec)],[`ECHOES`,`${e.echoes[0]} / ${e.echoes[1]}`],[`FIELD NOTES`,`${e.notes[0]} / ${e.notes[1]}`],[`CACHES`,`${e.caches[0]} / ${e.caches[1]}`],[`PULSES FIRED`,String(e.pulses)],[`MODE`,e.modeLabel]],n=`
      <span class="modal-kicker">${Qm(e.endingCode)}${e.failed?` · SIGNAL TERMINATED`:` · SURVEY CLOSED`}${e.newBest?` · NEW BEST`:``}</span>
      <div class="summary-head">
        <div>
          <h2 class="summary-title${e.failed?` failed`:``}">${Qm(e.endingTitle)}</h2>
        </div>
        <div class="summary-rank"><span>RANK</span><b>${Qm(e.rank)}</b></div>
      </div>
      <p class="summary-tag">${Qm(e.endingTag)}</p>
      <p class="summary-note">${Qm(e.endingNote)}</p>
      <div class="summary-stats">
        ${t.map(([e,t])=>`<div><span>${e}</span><b>${Qm(t)}</b></div>`).join(``)}
        <div><span>SITE</span><b class="small">${Qm(e.siteName)}</b></div>
        <div><span>SEED</span><b class="small">${Qm(e.seed)}</b></div>
      </div>
      <div class="summary-actions">
        ${e.failed,``}
        <button class="btn-solid cut" type="button" data-action="summary-new" data-autofocus>NEXT SURVEY →</button>
        <button class="btn-line" type="button" data-action="summary-retry">RETRY THIS SITE</button>
        <button class="btn-line" type="button" data-action="summary-title">TITLE</button>
      </div>
      <p class="keypad-hint" style="margin-top:14px">BEST RECORD: <b>${Qm(e.bestLabel)}</b>${e.failed&&e.deathCause?` · CAUSE: ${Qm(e.deathCause)}`:``}</p>`;this.openModal(`summary`,n,{size:`wide`,dismissable:!1})}get isTouch(){return this.isTouchDevice}setTouchVisible(e){this.isTouchDevice=e,this.touchEl.classList.toggle(`hidden`,!e),this.touchEl.setAttribute(`aria-hidden`,String(!e)),this.app.classList.toggle(`is-touch`,e),e||this.resetTouch()}resetTouch(){this.stickPointer=null,this.lookPointer=null,this.touchSprintOn=!1;let e=document.getElementById(`touch-knob`);e&&(e.style.transform=`translate(0px, 0px)`),this.touchEl.querySelectorAll(`.touch-btn`).forEach(e=>e.classList.remove(`down`)),this.actions.onTouchMove(0,0),this.actions.onTouchSprint(!1)}bindTouch(){let e=$(`#touch-stick`),t=$(`#touch-knob`),n=$(`#touch-look`);e.addEventListener(`pointerdown`,n=>{if(this.stickPointer!==null)return;n.preventDefault(),this.stickPointer=n.pointerId,e.setPointerCapture(n.pointerId);let r=e.getBoundingClientRect();this.stickCenter={x:r.left+r.width/2,y:r.top+r.height/2},this.updateStick(n.clientX,n.clientY,38,t,!0)}),e.addEventListener(`pointermove`,e=>{e.pointerId===this.stickPointer&&(e.preventDefault(),this.updateStick(e.clientX,e.clientY,38,t,!0))});let r=e=>{e.pointerId===this.stickPointer&&(this.stickPointer=null,t.style.transform=`translate(0px, 0px)`,this.actions.onTouchMove(0,0))};e.addEventListener(`pointerup`,r),e.addEventListener(`pointercancel`,r),n.addEventListener(`pointerdown`,e=>{this.lookPointer===null&&(e.preventDefault(),this.lookPointer=e.pointerId,n.setPointerCapture(e.pointerId),this.lookLast={x:e.clientX,y:e.clientY})}),n.addEventListener(`pointermove`,e=>{if(e.pointerId!==this.lookPointer)return;e.preventDefault();let t=e.clientX-this.lookLast.x,n=e.clientY-this.lookLast.y;this.lookLast={x:e.clientX,y:e.clientY},this.actions.onTouchLook(t*1.6,n*1.6)});let i=e=>{e.pointerId===this.lookPointer&&(this.lookPointer=null)};n.addEventListener(`pointerup`,i),n.addEventListener(`pointercancel`,i),this.touchEl.querySelectorAll(`.touch-btn`).forEach(e=>{let t=e.dataset.touch??``;if(t===`interact`){e.addEventListener(`pointerdown`,t=>{t.preventDefault(),e.classList.add(`down`),this.actions.onTouchAction(`interact-down`)});let t=t=>{t.preventDefault(),e.classList.remove(`down`),this.actions.onTouchAction(`interact-up`)};e.addEventListener(`pointerup`,t),e.addEventListener(`pointercancel`,t),e.addEventListener(`pointerleave`,t)}else e.addEventListener(`click`,n=>{n.preventDefault(),t===`sprint`?(this.touchSprintOn=!this.touchSprintOn,e.classList.toggle(`down`,this.touchSprintOn),this.actions.onTouchSprint(this.touchSprintOn)):this.actions.onTouchAction(t)})})}updateStick(e,t,n,r,i){let a=e-this.stickCenter.x,o=t-this.stickCenter.y,s=Math.hypot(a,o);s>n&&(a=a/s*n,o=o/s*n),r.style.transform=`translate(${a}px, ${o}px)`,i&&this.actions.onTouchMove(a/n,o/n)}buildCompassStrip(){let e=$(`#compass-strip`),t={0:`N`,45:`NE`,90:`E`,135:`SE`,180:`S`,225:`SW`,270:`W`,315:`NW`},n=``;for(let e=0;e<360;e+=15){let r=e/360*1440,i=e%45==0;n+=`<span class="${i?`major`:``}" style="left:${r}px"></span>`,t[e]?n+=`<b style="left:${r}px">${t[e]}</b>`:n+=`<em style="left:${r}px">${String(e).padStart(3,`0`)}</em>`}e.innerHTML=n}bindGlobalSounds(){let e=null;document.addEventListener(`pointerdown`,t=>{let n=t.target.closest?.(`button, .link-btn, .mode-btn`);n&&!n.hasAttribute(`disabled`)&&this.actions.onSfx(`click`),e=n}),document.addEventListener(`pointerover`,t=>{if(t.pointerType!==`mouse`)return;let n=t.target.closest?.(`button, .link-btn, .mode-btn`);if(n&&n!==e){let e=performance.now();e-this.lastHoverAt>80&&(this.lastHoverAt=e,this.actions.onSfx(`hover`))}})}},th=`modulepreload`,nh=function(e,t){return new URL(e,t).href},rh={},ih={},ah=function(e){return e.pathname.endsWith(`.css`)},oh=function(e,t,n){if(t in e)return e[t];let r=n();if(!r){e[t]=void 0;return}let i=r.then(()=>{e[t]=void 0},n=>{throw delete e[t],n});return e[t]=i,i},sh=function(e,t,n){let r=Promise.resolve();if(t&&t.length>0){let e,i=document.querySelector(`meta[property=csp-nonce]`),a=i?.nonce||i?.getAttribute(`nonce`);function o(e){return Promise.all(e.map(e=>Promise.resolve(e).then(e=>({status:`fulfilled`,value:e}),e=>({status:`rejected`,reason:e}))))}function s(e){return import.meta.resolve?new URL(import.meta.resolve(e)):new URL(e,import.meta.url)}r=o(t.map(t=>{t=nh(t,n);let r=s(t),i=ah(r);return oh(rh,r.href,()=>{if(e===void 0){e={all:new Set,styles:new Set};let t=document.getElementsByTagName(`link`);for(let n=t.length-1;n>=0;n--){let r=t[n];e.all.add(r.href),r.rel===`stylesheet`&&e.styles.add(r.href)}}let t=i?e.styles:e.all,n=i?ih[r.href]:void 0;if(!n&&t.has(r.href))return;let o=document.createElement(`link`);if(o.rel=i?`stylesheet`:th,i||(o.as=`script`),o.crossOrigin=``,o.href=r.href,a&&o.setAttribute(`nonce`,a),n&&delete ih[r.href],n?.isConnected?n.replaceWith(o):document.head.appendChild(o),i)return new Promise((e,t)=>{let n=i=>{o.removeEventListener(`load`,n),o.removeEventListener(`error`,n),i.type===`error`?(ih[r.href]=o,t(Error(`Unable to preload CSS for ${r}`))):e(i)};o.addEventListener(`load`,n),o.addEventListener(`error`,n)})})}).filter(e=>e!==void 0))}function i(e){let t=new Event(`vite:preloadError`,{cancelable:!0});if(t.payload=e,window.dispatchEvent(t),!t.defaultPrevented)throw e}return r.then(t=>{for(let e of t||[])e.status===`rejected`&&i(e.reason);return e().catch(i)})},ch={guided:`GUIDED`,field:`FIELD`,deep:`DEEP`},lh=[`low`,`medium`,`high`,`ultra`],uh=[`guided`,`field`,`deep`],dh={ultra:92e3,high:68e3,medium:48e3,low:34e3},fh={guided:{pulseCost:7,torchDrain:.19,regen:2,regenDelay:6.5,cacheBoost:40},field:{pulseCost:8,torchDrain:.22,regen:1.6,regenDelay:8,cacheBoost:35},deep:{pulseCost:9,torchDrain:.25,regen:1.25,regenDelay:9.5,cacheBoost:30}},ph=.5,mh=128,hh=.46,gh=6.5,_h=1.05,vh=38,yh=1.12,bh=1.15,xh=1.05,Sh=[`protocol`,`history`,`incident`,`still`,`survive`,`archive_code`,`handwritten`,`archive_core`],Ch=au.length+Sh.length;function wh(){return new Promise(e=>requestAnimationFrame(()=>e()))}function Th(e){return new Promise(t=>window.setTimeout(t,e))}function Eh(e,t,n){let r=Y(n,e,t);return r===Au.Room||r===Au.Corridor}new class{canvas;renderer;camera;ui;save;settings;params;muted;adaptive;autoStart;forceTouch;sessionRng;textures=null;postfx=null;flashlight;titleSeed;uiMode;phase=`boot`;mode=`field`;world=null;layout=null;atmosphere=null;player=null;still=null;attract=null;titleTier=null;torchBeam=null;torchBeamMat=null;scareRig=null;scareKey=null;scareRim=null;scareActive=!1;scareClock=0;scareHold=null;scareEnergy=0;scareReduced=!1;scarePos=new U;scareQuat=new At;scareEuler=new un(0,0,0,`YXZ`);width;height;titleNow=0;simNow=0;runTime=0;timeScale=1;simFrozen=!1;battery=100;composure=100;torchOn=!0;torchDebugScale=1;pulseCooldown=0;pulsesFired=0;breakerOn=!1;beaconsOn=[!1,!1,!1];archiveUnlocked=!1;lockdown=!1;coreTaken=!1;hasCore=!1;codeFound=!1;collectedEchoes=new Set;collectedNotes=new Set;collectedCaches=new Set;discovered=new Set;currentLocker=null;hideKnown=!1;lastDamageAt=-100;lastSeeStillLineAt=-100;nextScareAt=20;scareBag=[];lastScareKind=``;visitedRooms=new Set;themeEventUsed=new Set;pendingThemeEvent=null;roomStayTime=0;roomStayId=-1;glimpseCooldownUntil=0;tmpFwd=new U;nextGhostHudAt=0;dreadPhase=`quiet`;dreadBuildStart=0;dreadBuildUntil=0;dreadPhaseUntil=0;dreadCycles=0;dreadCuePlayed=!1;dreadGlimpseDone=!1;roomGradeCur=[1,1,1];torchBeamPower=0;markerPingUntil=0;pendingEchoGhost=!1;pendingKeypadTimeout=null;warnLowBattery=!1;warnLowComposure=!1;eKeyDown=!1;mouseInteract=!1;touchInteract=!1;interactEdge=!1;interactLocked=!1;holdTargetId=``;holdProgress=0;currentPrompt=null;extracting=!1;extractionTimer=0;dead=!1;deathTimer=0;deathCause=``;modalBlocksGameplay=!1;settingsFrom=null;pauseOpenedAt=-1e3;expectUnlock=!1;hadPointerLock=!1;fear=.05;glitch=0;forcedGlitch=0;screenFlash=0;renderScale=1;runRng=Jl(1);lastFrameMs=0;hudAccum=0;perf={frames:0,elapsed:0,fps:60,windows:[],frameMs:[],lastAdaptAt:0};lastRender={calls:0,triangles:0,points:0};layoutSummary=null;resizeRaf=0;constructor(){let e=document.querySelector(`#scene`);if(!e)throw Error(`Scene canvas not found`);this.canvas=e,this.save=Km(),this.settings={...this.save.settings},this.params=new URLSearchParams(window.location.search);let t=this.params.get(`quality`);t&&lh.includes(t)&&(this.settings.quality=t);let n=this.params.get(`mode`);this.uiMode=n&&uh.includes(n)?n:`field`,this.muted=this.params.get(`mute`)===`1`,this.adaptive=this.params.get(`adaptive`)!==`0`,this.autoStart=this.params.get(`autostart`)===`1`,this.forceTouch=this.params.get(`touch`)===`1`,this.titleSeed=ru(this.params.get(`seed`)||`BLACKWATER-01`),this.sessionRng=Jl((ql(`SESSION::${Date.now()}`)^Math.floor(Math.random()*0xffffffff))>>>0),this.width=Math.max(320,window.innerWidth),this.height=Math.max(240,window.innerHeight),this.renderer=new Kl({canvas:this.canvas,antialias:!1,alpha:!1,stencil:!1,depth:!0,powerPreference:`high-performance`}),this.renderer.toneMapping=0,this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=1,this.renderer.info.autoReset=!1,this.renderer.autoClear=!0,this.renderer.setClearColor(132101,1),this.camera=new ao(66,this.width/this.height,.06,95),this.camera.rotation.order=`YXZ`,this.camera.position.set(25*J/2,1.6,25*J/2);let r={onStart:(e,t)=>this.startRun(e,t),onRandomSeed:()=>this.makeRandomSeed(),onDailySeed:()=>iu(),onSeedCommit:e=>this.onSeedCommit(e),onModeChange:e=>{this.uiMode=e},onTitleArchive:()=>this.openArchiveFromTitle(),onTitleSettings:()=>this.openSettingsFromTitle(),onTitleHelp:()=>this.ui.openHelp(),onSettingsChange:e=>this.applySettings(e),onModalClose:()=>this.onModalClose(),onModalAction:e=>this.onModalAction(e),onKeypadSubmit:e=>this.onKeypadSubmit(e),onSfx:e=>this.onSfx(e),onTouchMove:(e,t)=>this.player?.setTouchMove(e,t),onTouchLook:(e,t)=>this.player?.addTouchLook(e,t),onTouchSprint:e=>this.player?.setTouchSprint(e),onTouchAction:e=>this.onTouchAction(e)};this.ui=new eh(r,this.settings),this.ui.setMode(this.uiMode),window.addEventListener(`keydown`,this.onKeyDown,!0),window.addEventListener(`keyup`,this.onKeyUp,!0),window.addEventListener(`mousedown`,this.onMouseDown),window.addEventListener(`mouseup`,this.onMouseUp),window.addEventListener(`resize`,this.onResize),document.addEventListener(`visibilitychange`,this.onVisibility)}async boot(){this.ui.setBoot(.05,`CALIBRATING RETURN`),await wh();try{await Promise.race([Promise.all([document.fonts.load(`800 64px "Big Shoulders Display"`),document.fonts.load(`700 32px "Big Shoulders Display"`),document.fonts.load(`400 14px "IBM Plex Mono"`),document.fonts.load(`600 14px "IBM Plex Mono"`)]),Th(2e3)])}catch{}this.ui.setBoot(.22,`BAKING PROCEDURAL SURFACES`),await wh();let e=Math.min(8,this.renderer.capabilities.getMaxAnisotropy());this.textures=Rd(e),this.postfx=new km(this.renderer,new Ln,this.camera,this.settings.quality,this.width,this.height),this.setupFlashlight(),this.renderer.setSize(this.width,this.height,!1),this.ui.setBoot(.5,`GENERATING SURVEY SITE`),await wh(),this.loadTitleWorld(this.titleSeed),this.ui.setBoot(.86,`CHARTING RETURN`),await wh(),this.phase=`title`,this.ui.setBoot(1,`RETURN SYSTEM READY`),await Th(180),this.ui.finishBoot(),this.ui.showTitle(!0),Q.setMusicMode(`title`),new URLSearchParams(window.location.search).get(`qa`)===`1`&&sh(()=>import(`./qa-BYJoswl0.js`).then(e=>e.installQaHooks(this)),[],import.meta.url),this.lastFrameMs=performance.now(),requestAnimationFrame(this.frame),this.autoStart&&window.setTimeout(()=>{this.phase===`title`&&this.startRun(this.titleSeed,this.uiMode)},260)}setupFlashlight(){let e=new so(0xfff0d8,0,25,hh,.62,2);e.position.set(.16,-.14,.02),e.target.position.set(0,-.04,-4.4),e.castShadow=!0,e.shadow.mapSize.set(1024,1024),e.shadow.camera.near=.15,e.shadow.camera.far=26,e.shadow.bias=-6e-4,e.shadow.normalBias=.04,e.shadow.radius=3,this.camera.add(e),this.camera.add(e.target),this.flashlight=e;let t=Pf(0xffe6c6,1.15),n=new xi(new aa(1.62,5.6,30,6,!0),t);n.rotation.x=Math.PI/2,n.position.set(.16,-.11,-2.86),n.visible=!1,n.frustumCulled=!1,n.renderOrder=4,this.camera.add(n),this.torchBeam=n,this.torchBeamMat=t}frame=e=>{requestAnimationFrame(this.frame),this.renderer.info.reset();let t=(e-this.lastFrameMs)/1e3;this.lastFrameMs=e,t>.25&&(this.perf.frames=0,this.perf.elapsed=0);let n=q(t,5e-4,.05);this.phase===`title`?(this.titleNow+=n,this.postfx&&this.world&&(this.updateTitle(n),this.postfx.render(n),this.captureRenderInfo()),this.ui.update(n)):this.phase===`playing`&&this.world&&this.player&&this.postfx?(this.ui.modalKind||(this.simFrozen||this.simulate(Math.min(.08,n*this.timeScale)),this.ui.update(n)),this.updateJumpscare(Math.min(.25,t)),this.postfx.render(n),this.captureRenderInfo()):this.phase===`ended`&&this.postfx&&(Q.updateMusic(n,{tension:0,lockdown:!1,silence:!1}),this.postfx.render(n)),this.trackPerf(t,e)};captureRenderInfo(){this.lastRender={calls:this.renderer.info.render.calls,triangles:this.renderer.info.render.triangles,points:this.renderer.info.render.points}}trackPerf(e,t){if(e>1.5||e<=0||(this.perf.frames++,this.perf.elapsed+=e,this.perf.frameMs.push(e*1e3),this.perf.frameMs.length>180&&this.perf.frameMs.shift(),this.perf.elapsed<.6))return;let n=this.perf.frames/this.perf.elapsed;if(this.perf.fps=n,this.perf.windows.push(n),this.perf.windows.length>6&&this.perf.windows.shift(),this.perf.frames=0,this.perf.elapsed=0,!this.adaptive||!this.postfx||this.phase===`boot`||this.ui.modalKind||this.perf.windows.length<4||t-this.perf.lastAdaptAt<2800)return;let r=this.perf.windows.slice(-4),i=r.reduce((e,t)=>e+t,0)/r.length;i<32&&this.renderScale>.7?(this.renderScale=Math.max(.68,this.renderScale-.12),this.applyRenderScale(),this.perf.lastAdaptAt=t,this.perf.windows.length=0):i>57&&this.renderScale<.999&&(this.renderScale=Math.min(1,this.renderScale+.06),this.applyRenderScale(),this.perf.lastAdaptAt=t,this.perf.windows.length=0)}applyRenderScale(){this.postfx&&(this.postfx.setRenderScale(this.renderScale),this.world?.resize(this.width,this.height,this.postfx.pixelRatio),this.phase===`playing`&&this.ui.toast(`RENDER SCALE ${Math.round(this.renderScale*100)}% FOR STABILITY`,2.2))}loadWorld(e,t){let n=yd(ru(e));this.player&&=(this.player.detach(),null),this.disposeScareRig(),this.still?.dispose(),this.still=null,this.atmosphere&&=(this.atmosphere.dispose(),null),this.world&&=(this.world.dispose(),null);let r=new Wf(n,this.renderer,this.camera,this.textures,t,this.width,this.height,dh[t]);return r.scene.add(this.camera),r.setQuality(t),this.world=r,this.layout=n,this.atmosphere=new Ff(r.scene,n.seedNum,t),this.postfx?.setScene(r.scene),this.camera.fov=66,this.camera.updateProjectionMatrix(),this.camera.rotation.set(0,0,0),this.renderer.setSize(this.width,this.height,!1),this.layoutSummary=this.summarizeLayout(n),{layout:n,world:r}}summarizeLayout(e){return{seed:e.seed,seedNum:e.seedNum,hash:e.hash,siteName:e.meta.siteName,siteCode:e.meta.siteCode,closedYear:e.meta.closedYear,caseNumber:e.meta.caseNumber,rooms:e.rooms.length,startRoomId:e.startRoomId,breakerRoomId:e.breakerRoomId,beaconRoomIds:e.beaconRoomIds,archiveRoomId:e.archiveRoomId,spawn:e.spawn,breaker:{x:e.breaker.x,z:e.breaker.z,roomId:e.breaker.roomId,rot:e.breaker.rot},lift:{x:e.lift.x,z:e.lift.z,roomId:e.lift.roomId,rot:e.lift.rot},beacons:e.beacons.map(e=>({index:e.index,label:e.label,x:e.x,z:e.z,roomId:e.roomId})),archive:{roomId:e.archiveRoomId,code:e.archive.code,doors:e.archive.doors.map(e=>({cx:e.cx,cz:e.cz,nx:e.nx,nz:e.nz,x:e.x,z:e.z,keypadX:e.keypadX,keypadZ:e.keypadZ})),core:{x:e.archive.core.x,z:e.archive.core.z,roomId:e.archive.core.roomId,rot:e.archive.core.rot}},echoes:e.echoes.map(e=>({id:e.id,theme:e.theme,title:e.title,prompt:e.prompt,x:e.x,z:e.z,roomId:e.roomId})),notes:e.notes.map(e=>({id:e.id,type:e.type,title:e.title,x:e.x,z:e.z,roomId:e.roomId})),caches:e.caches.map(e=>({id:e.id,x:e.x,z:e.z,roomId:e.roomId})),lockers:e.lockers.map(e=>({id:e.id,x:e.x,z:e.z,roomId:e.roomId,rot:e.rot})),roomList:e.rooms.map(e=>({id:e.id,name:e.name,theme:e.theme,x:e.x,z:e.z,w:e.w,h:e.h,wx:e.wx,wz:e.wz,shape:e.shape,feature:e.feature,ceiling:e.ceiling,fogDensity:e.fogDensity,fogColor:e.fogColor,grade:e.grade,layoutSeed:e.layoutSeed,signature:e.signature,carved:e.carved,eventLine:e.eventLine,eventCaption:e.eventCaption,plan:Wu(e),builtFeature:e.builtFeature,featureFallbackFrom:e.featureFallbackFrom,placedKits:e.placedKits,builtSignature:e.builtSignature}))}}loadTitleWorld(e){let t=ru(e);this.titleSeed=t;let{layout:n,world:r}=this.loadWorld(t,this.settings.quality);this.titleTier=this.settings.quality;let i=n.rooms.find(e=>e.id===n.startRoomId)??n.rooms[0],a=Math.max(.6,i.w*J/2-1.05),o=Math.max(.6,i.h*J/2-1.05),s=Jl(n.seedNum^0xa77ac7);this.attract={t:s()*18,cx:i.wx,cz:i.wz,rx:Math.max(.5,a*.58),rz:Math.max(.5,o*.58),a0:s()*Math.PI*2,dir:s()<.5?1:-1,lookBias:1+s()*.55,pulseTimer:1.8+s()*1.2,telemetryTimer:0,ghostTimer:3.2+s()*2.5,rng:Jl(n.seedNum^8265301)};let c=au.filter(e=>n.rooms.some(t=>t.theme===e));this.ui.setTitleMeta({seed:n.seed,siteName:n.meta.siteName,siteCode:n.meta.siteCode,closedYear:n.meta.closedYear,caseNumber:n.meta.caseNumber,themes:c,roomCount:n.rooms.length}),this.refreshTitleStats(),this.world.lidar.primeAt(this.camera.position,8,.35),this.camera.fov=62,this.camera.updateProjectionMatrix(),this.updateAttractCamera(0),this.flashlight.intensity=0}updateAttractCamera(e){let t=this.attract;if(!t)return;let n=t.a0+t.t*.07*t.dir,r=t.cx+Math.cos(n)*t.rx,i=t.cz+Math.sin(n)*t.rz,a=1.52+Math.sin(t.t*.55)*.035;this.camera.position.set(r,a,i);let o=n+t.lookBias*t.dir,s=Math.min(t.rx,t.rz),c=t.cx+Math.cos(o)*s*1.35,l=t.cz+Math.sin(o)*s*1.35,u=1.38+Math.sin(t.t*.31)*.14;this.camera.lookAt(c,u,l),this.camera.fov=62,this.camera.updateProjectionMatrix()}updateTitle(e){let t=this.world,n=this.atmosphere,r=this.attract;if(!t||!n||!r)return;this.flashlight.intensity=0,this.torchBeam&&(this.torchBeam.visible=!1),r.t+=e,this.updateAttractCamera(e);let i=t.lidar;r.pulseTimer-=e,r.pulseTimer<=0&&(i.pulse.active||(i.fire(this.camera.position,this.titleNow),this.screenFlash=Math.max(this.screenFlash,.22)),r.pulseTimer=4.2+r.rng()*2.4),this.camera.getWorldDirection(this.tmpFwd),i.update(e,this.camera.position,this.titleNow,this.postfx.pixelRatio,this.tmpFwd);let a=i.pulse,o=-1,s=0;if(a.active){let e=q(a.age/a.duration,0,1);o=a.radius,s=(1-e)**1.55}let c={lockdown:!1,beaconsOn:[!1,!1,!1],coreTaken:!1,archiveUnlocked:!1,pulseRadius:o,pulseIntensity:s,reducedFlashes:this.settings.reducedFlashes};t.update(e,this.titleNow,this.camera.position,c),t.resize(this.width,this.height,this.postfx.pixelRatio),n.update(e,this.titleNow,this.camera),this.postfx.setWave(o,s,this.titleNow),this.fear=.06,this.updateGrade(e,0);let l=t.roomAt(this.camera.position.x,this.camera.position.z);if(Q.setRoomScene(l?l.theme:``,l?l.feature:``),Q.updateMusic(e,{tension:.05,lockdown:!1,silence:!1}),r.ghostTimer-=e,r.ghostTimer<=0&&(r.ghostTimer=8+r.rng()*4,n.activeGhostCount===0)){this.camera.getWorldDirection(this.tmpFwd);let e=Math.hypot(this.tmpFwd.x,this.tmpFwd.z)||1,r=Math.cos(this.camera.rotation.y),i=-Math.sin(this.camera.rotation.y),a=this.tmpFwd.x/e+r*.42,o=this.tmpFwd.z/e+i*.42,s=Math.hypot(a,o)||1,c=Math.floor(this.camera.position.x/J),l=Math.floor(this.camera.position.z/J);for(let e of[6.4,5.4,7.4,4.6]){let r=this.camera.position.x+a/s*e,i=this.camera.position.z+o/s*e,u=Math.floor(r/J),d=Math.floor(i/J);if(Eh(u,d,t.grid)&&!this.pointBlocked(r,i,.3)&&Bu(t.grid,c,l,u,d)){n.spawnGhost(r,i,`stand`,{life:3.6,scale:1}),Q.ready&&Q.whisper(.2,.045);break}}}r.telemetryTimer-=e,r.telemetryTimer<=0&&(r.telemetryTimer=.35,a.active?this.ui.setTitleTelemetry(`PULSE SWEEPING`,`RADIUS ${a.radius.toFixed(1)} M · ${i.pointCount.toLocaleString(`en-US`)} RETURNS`):this.ui.setTitleTelemetry(`UNMEASURED DARK`,`SEED ${this.titleSeed} · ${this.layout?.rooms.length??9} ROOMS`))}makeRandomSeed(){return nu(this.sessionRng)}onSeedCommit(e){if(this.phase!==`title`)return;let t=ru(e);t===this.titleSeed&&this.world?this.ui.setTitleMeta({...this.titleMetaFor(this.layout),seed:this.layout.seed}):this.loadTitleWorld(t)}titleMetaFor(e){return{seed:e.seed,siteName:e.meta.siteName,siteCode:e.meta.siteCode,closedYear:e.meta.closedYear,caseNumber:e.meta.caseNumber,themes:au.filter(t=>e.rooms.some(e=>e.theme===t)),roomCount:e.rooms.length}}refreshTitleStats(){let e=this.save.archive.length;this.ui.setArchiveCount(Math.min(e,Ch),Ch),this.ui.setTitleBest(this.bestLabel())}bestLabel(){return!this.save.bestRank||this.save.bestRank===`—`?`NO RETURN YET`:this.save.bestTimeSec==null?this.save.bestRank:`${this.save.bestRank} · ${Xm(this.save.bestTimeSec)}`}openArchiveFromTitle(){this.ui.openArchive(this.buildArchiveItems(),{echoes:this.save.archive.filter(e=>e.kind===`echo`).length,notes:this.save.archive.filter(e=>e.kind===`note`).length})}openSettingsFromTitle(){this.settingsFrom=`title`,this.ui.openSettings(this.settings)}buildArchiveItems(){let e=this.save.archive,t=au.map(t=>{let n=[...e].reverse().find(e=>e.kind===`echo`&&e.id===`echo:${t}`);return n?{kind:`echo`,title:n.title||mu[t].title,body:n.body||mu[t].log,source:su[t],found:!0}:{kind:`echo`,title:``,body:``,source:su[t],found:!1}}),n=Sh.map(t=>{let n=[...e].reverse().find(e=>e.kind===`note`&&e.id===`note:${t}`),r=pu(t,this.layout?.archive.code??`0000`);return n?{kind:`note`,title:n.title||r.title,body:n.body||r.body,source:n.source||r.kicker,found:!0}:{kind:`note`,title:``,body:``,source:``,found:!1}});return[...t,...n]}startRun(e,t){let n=ru(e);this.pendingKeypadTimeout!==null&&(window.clearTimeout(this.pendingKeypadTimeout),this.pendingKeypadTimeout=null),this.clearInputState(),this.eKeyDown=!1,this.mouseInteract=!1,this.touchInteract=!1,this.player&&this.player.exitLock(),this.ui.closeModal(),this.ui.jumpscare(!1),this.ui.setLocker(!1),this.ui.clearComms(),this.ui.setPrompt(null),this.modalBlocksGameplay=!1,this.settingsFrom=null,this.audioPause(!1),this.mode=t,this.uiMode=t;let{layout:r}=this.loadWorld(n,this.settings.quality);this.seed=r.seed,this.resetRunState();let i=r.spawn,a=new ep(this.camera,this.canvas,i.x,i.z,i.yaw,this.settings);this.player=a,a.onFootstep=(e,t)=>this.onFootstep(e,t),a.onPointerLock=e=>this.onPointerLockChange(e),this.camera.fov=66,this.camera.updateProjectionMatrix(),this.camera.rotation.set(0,0,0),a.applyCamera(0,0),this.still=new cm(this.world.scene,{onAttack:e=>this.onStillAttack(e),onStun:()=>this.onStillStun(),onChaseStart:()=>this.onStillChaseStart(),onGlimpseEnd:e=>this.onStillGlimpseEnd(e)},r.seedNum),this.still.setDifficulty(t),this.setupScareRig(this.world,r.seedNum),this.attract=null,this.flashlight.intensity=0,this.phase=`playing`,this.expectUnlock=!1,this.hadPointerLock=!1,this.lastFrameMs=performance.now(),this.ui.showTitle(!1),this.ui.setTouchVisible(!1),this.ui.setTouchVisible(this.detectTouch()),this.ui.setMode(t),this.ui.showHud(!0),this.ui.setHud(this.buildHud()),Q.setMusicMode(`explore`),Q.setMusicDuck(!1),this.initAudio();for(let e of hu.intro)this.say(e,!1,4.3);this.world.forceLampFlicker(r.startRoomId,0,0),this.world.lidar.primeAt(this.camera.position,4,.45);let o=this.world.roomAt(i.x,i.z);o&&this.markRoomSurveyed(o,!0),a.requestLock()}seed=`BLACKWATER-01`;resetRunState(){this.battery=100,this.composure=100,this.torchOn=!0,this.pulseCooldown=0,this.pulsesFired=0,this.breakerOn=!1,this.beaconsOn=[!1,!1,!1],this.archiveUnlocked=!1,this.lockdown=!1,this.coreTaken=!1,this.hasCore=!1,this.codeFound=!1,this.collectedEchoes=new Set,this.collectedNotes=new Set,this.collectedCaches=new Set,this.discovered=new Set([`lift`]),this.currentLocker=null,this.hideKnown=!1,this.lastDamageAt=-100,this.lastSeeStillLineAt=-100,this.nextScareAt=32+this.sessionRng()*16,this.dreadPhase=`quiet`,this.dreadBuildStart=0,this.dreadBuildUntil=0,this.dreadPhaseUntil=0,this.dreadCycles=0,this.dreadCuePlayed=!1,this.dreadGlimpseDone=!1,this.roomGradeCur=[1,1,1],this.torchBeamPower=0,this.scareBag=[],this.lastScareKind=``,this.visitedRooms=new Set,this.themeEventUsed=new Set,this.pendingThemeEvent=null,this.roomStayTime=0,this.roomStayId=-1,this.glimpseCooldownUntil=0,this.nextGhostHudAt=0,this.markerPingUntil=0,this.pendingEchoGhost=!1,this.warnLowBattery=!1,this.warnLowComposure=!1,this.holdTargetId=``,this.holdProgress=0,this.currentPrompt=null,this.extracting=!1,this.extractionTimer=0,this.dead=!1,this.deathTimer=0,this.simFrozen=!1,this.deathCause=``,this.simNow=0,this.runTime=0,this.hudAccum=0,this.fear=.05,this.glitch=0,this.forcedGlitch=0,this.screenFlash=0,this.runRng=Jl((this.layout.seedNum^4139665)>>>0)}detectTouch(){if(this.forceTouch)return!0;try{return window.matchMedia(`(pointer: coarse)`).matches&&navigator.maxTouchPoints>0}catch{return!1}}initAudio(){return Q.init().then(()=>{Q.setVolume(this.effectiveVolume()),this.phase===`title`?Q.setMusicMode(`title`):this.phase===`playing`&&Q.setMusicMode(`explore`),this.phase===`playing`&&Q.setPaused(this.modalBlocksGameplay)}).catch(()=>void 0)}effectiveVolume(){return this.muted?0:this.settings.master}audioPause(e){Q.setMusicDuck(e&&this.phase===`playing`),Q.ready&&Q.setPaused(e)}onSfx(e){let t=()=>{let t=this.effectiveVolume();Q.setVolume(t),this.muted||(e===`click`?Q.uiClick():e===`hover`?Q.uiHover():e===`confirm`?Q.confirm():Q.deny())};Q.ready?t():Q.init().then(()=>t()).catch(()=>void 0)}applySettings(e){let t=this.settings.quality;if(this.settings={...e},this.save.settings={...e},qm(this.save),this.ui.applySettingsToDom(this.settings),this.player?.applySettings(this.settings),Q.ready&&Q.setVolume(this.effectiveVolume()),this.postfx){let e=t!==this.settings.quality;this.postfx.setQuality(this.settings.quality),this.world?.setQuality(this.settings.quality,dh[this.settings.quality]),this.world?.resize(this.width,this.height,this.postfx.pixelRatio),e&&(this.phase!==`title`&&(this.renderScale=1,this.postfx.setRenderScale(1)),this.world&&this.layout&&(this.atmosphere?.dispose(),this.atmosphere=new Ff(this.world.scene,this.layout.seedNum,this.settings.quality)))}}simulate(e){let t=this.world,n=this.player,r=this.atmosphere,i=this.postfx;if(!t||!n||!i)return;if(this.simNow+=e,!this.dead&&!this.extracting)this.runTime+=e,n.update(e,t,this.simNow),this.updateBatteryAndComposure(e),this.dead||this.handleInteraction(e),!this.ui.modalKind&&!this.dead&&(this.still&&this.still.update(e,this.simNow,t,n,t.lidar,{playerHidden:n.hidden,hideKnown:this.hideKnown}),this.updateDiscovery(),this.updateRooms(e),this.updateScares(e),this.updateWarnings(),this.updateFlashlight(e),this.fear=this.computeFear()),this.updatePulseAndWorld(e,!1);else if(this.extracting){if(this.extractionTimer-=e,this.fear=.14,this.player){let e=Math.max(0,1.7-this.extractionTimer)*.011;this.camera.position.y=1.68+Math.sin(this.simNow*27)*e}if(this.updatePulseAndWorld(e,!0),this.extractionTimer<=0){this.finalizeExtraction();return}}else if(this.dead&&(this.deathTimer-=e,this.fear=.06,this.updatePulseAndWorld(e,!0),this.deathTimer<=0)){this.finalizeFailure();return}let a=0;this.extracting?a=q(1-this.extractionTimer/1.7,0,1)*.92:this.dead&&(a=q(1-this.deathTimer/1.15,0,1)*.94);let o=!!(this.still&&this.still.active&&this.still.state===`chase`),s=!!(this.still&&this.still.state===`stunned`),c=this.dead||this.extracting?.08:(o?.34:0)+(s?.26:0)+this.forcedGlitch;this.glitch+=(c-this.glitch)*Math.min(1,e*7),this.forcedGlitch=Math.max(0,this.forcedGlitch-e*1.3),this.screenFlash=Math.max(0,this.screenFlash-e*2.6),this.updateGrade(e,a),this.phase===`playing`&&this.updateAudio(e),r?.update(e,this.simNow,this.camera),this.hudAccum+=e,this.hudAccum>=.08&&(this.hudAccum=0,this.ui.setHud(this.buildHud()))}updatePulseAndWorld(e,t){let n=this.world,r=this.atmosphere,i=this.postfx;if(!n||!i)return;let a=n.lidar;this.camera.getWorldDirection(this.tmpFwd),a.update(e,this.camera.position,this.simNow,i.pixelRatio,this.tmpFwd);let o=a.pulse,s=-1,c=0;if(o.active){let e=q(o.age/o.duration,0,1);s=o.radius,c=(1-e)**1.5}let l={lockdown:this.lockdown,beaconsOn:[...this.beaconsOn],coreTaken:this.coreTaken,archiveUnlocked:this.archiveUnlocked,pulseRadius:s,pulseIntensity:c,reducedFlashes:this.settings.reducedFlashes};n.update(e,this.simNow,this.camera.position,l),n.resize(this.width,this.height,i.pixelRatio),i.setWave(s,c,this.simNow);let u=n.roomAt(this.camera.position.x,this.camera.position.z);Q.setRoomTone(u?u.fogDensity:.036),Q.setRoomScene(u?u.theme:``,u?u.feature:``),r?.setBeam(this.tmpFwd,this.torchBeam&&this.torchBeam.visible?this.torchBeamPower:0),t&&r?.update(e,this.simNow,this.camera)}updateGrade(e,t){let n=this.postfx;if(!n)return;let r=n.gradePass.uniforms;r.uTime.value=this.phase===`playing`?this.simNow:this.titleNow,r.uFear.value=this.fear*(this.settings.reducedFlashes?.65:1),r.uGlitch.value=this.glitch*(this.settings.reducedFlashes?.22:1),r.uFlash.value=this.settings.reducedFlashes?Math.min(.3,this.screenFlash*.3):Math.min(1,this.screenFlash),r.uBlackout.value=t,r.uScare.value=this.scareActive?this.scareEnergy*(this.scareReduced||this.settings.reducedMotion?.25:1):0,r.uReduced.value=this.settings.reducedMotion||this.settings.reducedFlashes?1:0;let i=this.phase===`playing`&&this.world?this.world.roomAt(this.camera.position.x,this.camera.position.z):null,a=i?i.grade:[1,1,1],o=q(e,0,.05)*1.4;for(let e=0;e<3;e++)this.roomGradeCur[e]+=(a[e]-this.roomGradeCur[e])*o;r.uRoomTint.value.set(this.roomGradeCur[0],this.roomGradeCur[1],this.roomGradeCur[2])}updateFlashlight(e){let t=this.simNow,n=this.phase===`playing`&&this.torchOn&&this.battery>0&&!this.dead&&!this.extracting,r=Math.sin(t*1.62)*.62+Math.sin(t*.77+1.3)*.38,i=1+q((45-this.composure)/60,0,.8),a=0;if(n){let e=this.battery<14,n=1;e&&!this.settings.reducedFlashes&&(n=.55+.35*Math.abs(Math.sin(t*23.1)+Math.sin(t*37.3))*.5),a=mh*(1+r*.11*i)*(e?.72:1)*n,this.settings.reducedFlashes&&(a=Math.max(a,mh*.72))}a*=this.torchDebugScale,this.flashlight.intensity+=(a-this.flashlight.intensity)*Math.min(1,e*12);let o=hh*(1+r*.06*i);this.flashlight.angle+=(o-this.flashlight.angle)*Math.min(1,e*5);let s=this.phase===`playing`?q(this.flashlight.intensity/mh,0,1.3):0;if(this.torchBeamPower=n?s:0,this.torchBeamMat&&(this.torchBeamMat.uniforms.uPower.value=s,this.torchBeamMat.uniforms.uTime.value=t),this.torchBeam){this.torchBeam.visible=s>.02&&this.phase===`playing`;let e=.92+.08*s+r*.025*i;this.torchBeam.scale.set(e,.88+.12*s,1)}}updateBatteryAndComposure(e){let t=fh[this.mode],n=this.player;this.torchOn?(this.battery-=t.torchDrain*e,this.battery<=0&&(this.battery=0,this.torchOn=!1,Q.torchClick(),this.ui.toast(`CELL DEPLETED · TORCH OFF`))):this.battery=Math.min(100,this.battery+ph*e),this.pulseCooldown=Math.max(0,this.pulseCooldown-e);let r=this.still,i=0;if(r&&r.active&&r.stalkLevel>=1&&r.state!==`stunned`&&!this.dead){let e=r.distanceToPlayer;n.hidden&&!this.hideKnown?this.hideKnown?i=1.8:e<5&&r.state===`chase`&&(i=.3):n.hidden&&this.hideKnown?i=1.8:r.state===`chase`?i=e<5?3.4:e<9?1.9:.45:n.hidden||(i=e<5?1.45:e<8.5?.55:0)}if(i>0)this.composure=Math.max(0,this.composure-i*e),this.composure<=0&&this.beginDeath(`COMPOSURE LOST`);else if(this.simNow-this.lastDamageAt>t.regenDelay){let n=this.lockdown?.72:1;this.composure=Math.min(100,this.composure+t.regen*n*e)}}computeFear(){let e=this.still,t=.04;return e&&e.active&&e.stalkLevel>=1&&(t=e.fearFactor(this.player),e.state===`chase`&&(t=Math.max(t,.56)),this.player?.hidden&&this.hideKnown&&(t=Math.max(t,.68)),e.state===`stunned`&&(t*=.5)),this.composure<36&&(t=Math.max(t,(36-this.composure)/36*.46)),q(t,0,1)}dreadSilenceActive(){if(this.phase!==`playing`||this.ui.modalKind)return!1;let e=this.still,t=!!(e&&e.active&&e.state===`chase`);if(this.dead||this.extracting||t)return!1;if(this.dreadPhase===`silence`)return!0;let n=this.pendingThemeEvent;return!!(n&&n.armed&&this.simNow<n.at)}updateAudio(e){let t=this.still,n=this.player,r=0;t&&t.active&&t.stalkLevel>=1&&t.state!==`stunned`&&(r=q(1-t.distanceToPlayer/16,0,1)*(t.state===`chase`?1:.68),n?.hidden&&!this.hideKnown&&(r*=.55));let i=this.dreadSilenceActive();Q.update(e,{playing:this.phase===`playing`&&!this.ui.modalKind&&!this.dead&&!this.extracting,fear:this.fear,danger:r,moving:n?.moving??!1,sprinting:n?.sprinting??!1,crouching:n?.crouching??!1,hidden:n?.hidden??!1,silence:i});let a=!!(t&&t.active&&t.state===`chase`);Q.setMusicMode(a?`chase`:`explore`),Q.updateMusic(e,{tension:q(this.fear*.55+r*.55,0,1),lockdown:this.lockdown,silence:i})}onFootstep(e,t){let n=this.world&&this.player?this.world.roomAt(this.player.x,this.player.z):null,r=!!n&&(n.feature===`flooded`||n.theme===`hydro`);Q.footstep(e,t,r),this.settings.reducedMotion||this.player?.addTrauma(e?.028:.012),this.forcedGlitch=Math.max(this.forcedGlitch,e?.06:0)}isInteractHeld(){return this.eKeyDown||this.mouseInteract||this.touchInteract}buildInteractables(){let e=this.layout,t=this.player;if(!e||!t)return[];let n=[];if(t.hidden&&this.currentLocker){let[e,t]=rf(this.currentLocker);return n.push({id:`exit-locker`,kind:`exit-locker`,index:0,x:e,y:1.3,z:t,range:5,hold:0,enabled:!0,label:`LEAVE LOCKER`,detail:`Step out quietly.`}),n}let r=fh[this.mode];if(!this.breakerOn){let[t,r]=$d(e.breaker);n.push({id:`breaker`,kind:`breaker`,index:0,x:t,y:1.45,z:r,range:2.5,hold:1.2,enabled:!0,label:`RESET DISTRIBUTION BOARD`,detail:`Hold. Restores bus power to all beacons.`})}e.beacons.forEach((e,t)=>{if(this.beaconsOn[t])return;let[r,i]=tf(e);n.push({id:`beacon:${t}`,kind:`beacon`,index:t,x:r,y:1.35,z:i,range:2.6,hold:1.1,enabled:this.breakerOn,label:`ALIGN BEACON ${String(t+1).padStart(2,`0`)} · ${e.label.toUpperCase()}`,detail:this.breakerOn?`Hold. Cell +35%, composure +40%.`:`No bus power. Reset the distribution board first.`})});{let[t,r]=Zd(e.lift);n.push({id:`lift`,kind:`lift`,index:0,x:t,y:1.45,z:r,range:3,hold:1.2,enabled:this.lockdown,label:`EXTRACTION LIFT`,detail:this.lockdown?`Hold to extract. Bring proof.`:`Interlocked. Align all three beacons (${this.beaconsDone()}/3) first.`})}if(!this.archiveUnlocked)for(let t of e.archive.doors)n.push({id:`keypad:${t.cz},${t.cx}`,kind:`keypad`,index:0,x:t.keypadX,y:1.35,z:t.keypadZ,range:2.3,hold:0,enabled:!0,label:`ARCHIVE KEYPAD`,detail:this.codeFound?`Press to enter the four-digit code.`:`Sealed. The code is written on a field note.`});if(this.archiveUnlocked&&!this.coreTaken){let[t,r,i]=pf(e.archive.core);n.push({id:`core`,kind:`core`,index:0,x:t,y:r,z:i,range:2.4,hold:.5,enabled:!0,label:`TAKE ANOMALY CORE`,detail:`Hold. Required for the Last Return ending.`})}return e.echoes.forEach((e,t)=>{if(this.collectedEchoes.has(e.id))return;let[r,i,a]=df(e);n.push({id:`echo:${e.id}`,kind:`echo`,index:t,x:r,y:i,z:a,range:2.4,hold:.9,enabled:!0,label:e.prompt.toUpperCase(),detail:`Hold to listen. An echo is proof.`})}),e.notes.forEach((e,t)=>{if(this.collectedNotes.has(e.id))return;let[r,i,a]=cf(e);n.push({id:`note:${e.id}`,kind:`note`,index:t,x:r,y:i,z:a,range:2.5,hold:0,enabled:!0,label:`READ FIELD NOTE`,detail:e.title})}),e.caches.forEach((e,t)=>{if(this.collectedCaches.has(e.id))return;let[i,a]=of(e);n.push({id:`cache:${e.id}`,kind:`cache`,index:t,x:i,y:.78,z:a,range:2.3,hold:.7,enabled:!0,label:`OPEN CHARGE CACHE`,detail:`Hold. Cell +${r.cacheBoost}%.`})}),e.lockers.forEach((e,t)=>{let[r,i]=rf(e);n.push({id:`locker:${e.id}`,kind:`locker`,index:t,x:r,y:1.3,z:i,range:2.2,hold:0,enabled:!0,label:`HIDE IN LOCKER`,detail:`Only safe if the Still did not see you enter.`})}),n}findInteractable(){let e=this.player;if(!e)return null;let t=e.forward,n=this.buildInteractables(),r=null,i=-1/0;for(let a of n){let n=a.x-e.x,o=a.z-e.z,s=Math.hypot(n,o);if(s>a.range)continue;let c=s>.08?(n*t.x+o*t.z)/s:1;if(s>.95&&c<.22)continue;let l=c-s*.055+(a.enabled?.12:0);l>i&&(i=l,r=a)}return r}handleInteraction(e){let t=this.findInteractable();this.currentPrompt=t;let n=this.isInteractHeld();if(this.interactEdge&&(this.interactEdge=!1,t)){if(!t.enabled)Q.scanDenied(),this.interactLocked=!0;else if(t.hold<=.001&&(this.interactLocked=!0,this.triggerInteract(t),this.ui.modalKind||this.extracting||this.dead)){this.ui.setPrompt(null),this.currentPrompt=null;return}}let r=this.currentPrompt;if(r&&r.enabled&&r.hold>.001&&n&&!this.interactLocked&&r){if(this.holdTargetId!==r.id&&(this.holdTargetId=r.id,this.holdProgress=0),this.holdProgress+=e/r.hold,this.holdProgress>=1&&(this.holdProgress=0,this.holdTargetId=``,this.interactLocked=!0,this.triggerInteract(r),this.ui.modalKind||this.extracting||this.dead)){this.ui.setPrompt(null),this.currentPrompt=null;return}}else n||(this.interactLocked=!1),this.holdTargetId=``,this.holdProgress=Math.max(0,this.holdProgress-e*5);let i=this.currentPrompt;if(i){let e=i.enabled&&i.hold>.001&&this.holdTargetId===i.id;this.ui.setPrompt({key:`E`,label:i.enabled?i.label:`${i.label} · LOCKED`,detail:i.detail,hold:i.enabled&&i.hold>.001},e?this.holdProgress:0)}else this.ui.setPrompt(null)}triggerInteract(e){switch(e.kind){case`exit-locker`:this.leaveLocker();break;case`locker`:this.enterLocker(this.layout.lockers[e.index]);break;case`breaker`:this.resetBreaker();break;case`beacon`:this.alignBeacon(e.index);break;case`lift`:this.startExtraction();break;case`keypad`:this.openKeypad();break;case`core`:this.takeCore();break;case`echo`:this.collectEcho(this.layout.echoes[e.index]);break;case`note`:this.readNote(this.layout.notes[e.index]);break;case`cache`:this.openCache(this.layout.caches[e.index])}}beaconsDone(){return this.beaconsOn.reduce((e,t)=>e+ +!!t,0)}resetBreaker(){this.breakerOn||(this.breakerOn=!0,this.discovered.add(`breaker`),Q.breakerOn(),this.world.forceLampFlicker(-1,this.simNow,1.1),this.player?.addTrauma(.22),this.composure=Math.min(100,this.composure+10),this.ui.toast(`DISTRIBUTION BOARD RESET · BEACONS ONLINE`,3),this.say(hu.breaker[0],!1,3.8),this.say(hu.breaker[1],!1,4.2),this.still?.wake(this.world,this.player),this.nextScareAt=Math.min(this.nextScareAt,this.simNow+4.5))}alignBeacon(e){if(!this.breakerOn||this.beaconsOn[e]||!this.layout)return;this.beaconsOn[e]=!0;let t=this.beaconsDone(),n=fh[this.mode];this.battery=Math.min(100,this.battery+35),this.composure=Math.min(100,this.composure+40),this.lastDamageAt=Math.min(this.lastDamageAt,this.simNow-n.regenDelay),this.discovered.add(`beacon:${e}`),Q.beaconOn(e),this.player?.addTrauma(.28),this.ui.toast(`BEACON ${e+1} ALIGNED · CELL +35% · COMPOSURE +40%`,3.2);let r=hu.beacon[e];for(let e of r)this.say(e,!1,4);if(t>=3)this.lockdown=!0,this.discovered.add(`lift`),Q.lockdown(),this.world.forceLampFlicker(-1,this.simNow,2.6),this.nextScareAt=this.simNow+1.6,this.screenFlash=Math.max(this.screenFlash,.35);else{let t=this.layout.beacons[e];this.world.forceLampFlicker(t?t.roomId:-1,this.simNow,1.5)}let i=t>=2;this.still?.escalate(t,this.world,this.player,i)}openCache(e){if(this.collectedCaches.has(e.id))return;this.collectedCaches.add(e.id);let t=fh[this.mode].cacheBoost;this.battery=Math.min(100,this.battery+t),this.composure=Math.min(100,this.composure+5),Q.pickup(`cache`),this.ui.toast(`CHARGE CACHE · CELL +${t}%`,2.8),this.player?.addTrauma(.08)}readNote(e){!this.collectedNotes.has(e.id)&&this.layout&&(this.collectedNotes.add(e.id),e.type===`archive_code`&&(this.codeFound=!0,this.discovered.add(`archive`)),Jm(this.save,{id:`note:${e.type}`,kind:`note`,title:e.title,body:e.body,source:e.kicker}),qm(this.save),Q.pickup(`note`),this.enterModalBlock(),this.ui.openNote({kicker:e.kicker,title:e.title,body:e.body,index:this.collectedNotes.size,total:this.layout.notes.length,archived:!0}),e.type===`archive_code`&&this.say(`SCANNER // Archive code ${this.layout.archive.code} logged. The sealed keypad is on the archive doors.`,!1,4.6))}collectEcho(e){!this.collectedEchoes.has(e.id)&&this.layout&&(this.collectedEchoes.add(e.id),this.world.collectEcho(e.id),Jm(this.save,{id:`echo:${e.theme}`,kind:`echo`,title:e.title,body:e.log,source:su[e.theme]}),qm(this.save),Q.pickup(`echo`),Q.whisper(.1,.11),this.composure=Math.min(100,this.composure+8),this.world.forceLampFlicker(e.roomId,this.simNow,1.6),this.pendingEchoGhost=!0,this.enterModalBlock(),this.ui.openEcho({code:`ECHO ${String(this.collectedEchoes.size).padStart(2,`0`)} / MEMORY RESIDUE · ${su[e.theme]}`,title:e.title,quote:e.log,index:this.collectedEchoes.size,total:this.layout.echoes.length,archived:!0}),this.ui.toast(`ECHO RECOVERED · ${this.collectedEchoes.size}/${this.layout.echoes.length}`,2.8))}openKeypad(){this.layout&&!this.archiveUnlocked&&(this.enterModalBlock(),Q.radioBurst(.15),this.ui.openKeypad(this.codeFound?this.layout.archive.code:null))}onKeypadSubmit(e){let t=this.layout;t&&this.ui.modalKind===`keypad`&&(e===t.archive.code?(Q.keypad(!0),this.ui.keypadResult(!0,`ACCEPTED · ARCHIVE UNSEALED`),this.unlockArchiveNow(),this.pendingKeypadTimeout!==null&&window.clearTimeout(this.pendingKeypadTimeout),this.pendingKeypadTimeout=window.setTimeout(()=>{this.pendingKeypadTimeout=null,this.ui.modalKind===`keypad`&&(this.ui.closeModal(),this.resumeFromModal())},680)):(Q.keypad(!1),this.ui.keypadResult(!1,`CODE REFUSED · ATTEMPTS ARE LOUD`),this.composure=Math.max(1,this.composure-6),this.lastDamageAt=this.simNow,this.player?.addTrauma(.35),Q.bang(.3,.08),this.world.forceLampFlicker(t.archiveRoomId,this.simNow,1.2),this.still&&this.still.active&&this.still.stalkLevel>=1&&this.still.escalate(this.still.stalkLevel,this.world,this.player,!1),this.nextScareAt=this.simNow+2.5))}unlockArchiveNow(){!this.archiveUnlocked&&this.layout&&(this.archiveUnlocked=!0,this.world.unlockArchive(),this.world.forceLampFlicker(-1,this.simNow,1.3),this.discovered.add(`archive`),this.discovered.add(`core`),this.ui.toast(`ARCHIVE UNSEALED · ANOMALY CORE EXPOSED`,3.2),this.say(hu.archiveOpen[0],!1,4.2),Q.doorCreak(.1,.08))}takeCore(){!this.coreTaken&&this.archiveUnlocked&&this.world&&(this.coreTaken=!0,this.hasCore=!0,this.world.takeCore(),this.composure=Math.min(100,this.composure+15),this.player?.addTrauma(.3),Q.pickup(`core`),this.world.forceLampFlicker(-1,this.simNow,1.5),this.ui.toast(`ANOMALY CORE SECURED · IT REMEMBERS YOU`,3.4),this.say(`SCANNER // Anomaly core secured. The site knows it is missing.`,!1,4.2),this.nextScareAt=Math.min(this.nextScareAt,this.simNow+3.5),this.screenFlash=Math.max(this.screenFlash,.3))}enterLocker(e){let t=this.player;if(!t||t.hidden||!this.world)return;let n=!1,r=this.still;if(r&&r.active&&r.stalkLevel>=1&&r.state!==`stunned`){let e={x:Math.floor(t.x/J),z:Math.floor(t.z/J)},i={x:Math.floor(r.x/J),z:Math.floor(r.z/J)},a=Bu(this.world.grid,e.x,e.z,i.x,i.z);n=r.distanceToPlayer<14&&a&&(r.observed||r.state===`chase`&&r.distanceToPlayer<6)}let i=e.rot+Math.PI;t.enterLocker(e.x-Math.sin(e.rot)*.07,e.z-Math.cos(e.rot)*.07,i),this.currentLocker=e,this.hideKnown=n,this.holdTargetId=``,this.holdProgress=0,Q.locker(!0),this.ui.setLocker(!0,n?`LOCKER SEALED · IT SAW YOU`:`LOCKER SEALED`),n?(this.ui.toast(`IT SAW YOU ENTER`,2.6),this.say(`SCANNER // It watched you climb in. Do not stay.`,!0,3.2),this.nextScareAt=this.simNow+2):(this.say(`SCANNER // Locker sealed. Stay quiet.`,!1,3),this.composure=Math.min(100,this.composure+4))}leaveLocker(){let e=this.player,t=this.currentLocker;if(!e||!e.hidden||!t||!this.world)return;let n=t.rot+Math.PI,r=Math.sin(t.rot),i=Math.cos(t.rot),a=t.x+r*.7,o=t.z+i*.7;for(let n of[.55,.7,.9,1.1]){for(let s of[0,.28,-.28,.5,-.5]){let c=t.x+r*n+i*s,l=t.z+i*n-r*s;if(e.canStand(this.world,c,l)){a=c,o=l;break}}if(e.canStand(this.world,a,o))break}e.exitLocker(a,o,n),this.currentLocker=null,this.hideKnown=!1,this.holdTargetId=``,this.holdProgress=0,Q.locker(!1),this.ui.setLocker(!1)}startExtraction(){!this.lockdown||this.extracting||this.dead||(this.extracting=!0,this.extractionTimer=1.8,this.player?.releaseKeys(),this.player?.setTouchMove(0,0),this.ui.setPrompt(null),this.ui.setLocker(!1),this.currentPrompt=null,this.holdTargetId=``,this.holdProgress=0,this.clearInputState(),this.still?.deactivate(this.world.scene),this.ui.clearComms(),this.say(hu.extraction[0],!0,4),Q.extraction(),this.ui.toast(`EXTRACTION LIFT RISING`,2.6),this.screenFlash=Math.max(this.screenFlash,.25))}pulse(){if(this.phase!==`playing`||this.ui.modalKind||this.dead||this.extracting||!this.world||!this.player)return;if(this.pulseCooldown>0){Q.scanDenied();return}let e=fh[this.mode].pulseCost;if(this.battery<e){Q.scanDenied(),this.ui.toast(`CELL TOO LOW FOR PULSE`,2);return}this.battery-=e,this.pulsesFired++,this.pulseCooldown=xh,this.markerPingUntil=this.simNow+9;let t=this.camera.position.clone();this.world.lidar.fire(t,this.simNow),Q.pulse(),this.settings.reducedMotion||this.player.addTrauma(.1),this.screenFlash=Math.max(this.screenFlash,.26),this.pingDiscoveries(),this.surveyReachableRooms(this.player,5),this.still&&this.still.repel(t,this.world,this.world.lidar,this.simNow,this.player),this.player&&this.player.applyCamera(0,this.simNow)}pingDiscoveries(){let e=this.layout,t=this.player;if(e&&t){this.discovered.add(`lift`),this.breakerOn||this.discovered.add(`breaker`),this.breakerOn&&e.beacons.forEach((e,t)=>{this.beaconsOn[t]||this.discovered.add(`beacon:${t}`)}),this.archiveUnlocked||this.discovered.add(`archive`),this.archiveUnlocked&&!this.coreTaken&&this.discovered.add(`core`);for(let n of e.echoes)this.collectedEchoes.has(n.id)||Math.hypot(n.x-t.x,n.z-t.z)<17.5&&this.discovered.add(`echo:${n.id}`)}}toggleTorch(){this.phase!==`playing`||this.ui.modalKind||this.dead||this.extracting||(!this.torchOn&&this.battery<=.5?(Q.scanDenied(),this.ui.toast(`CELL EMPTY · TORCH UNAVAILABLE`,2)):(this.torchOn=!this.torchOn,Q.torchClick()))}toggleMap(){if(this.phase!==`playing`)return;if(this.ui.modalKind===`map`){this.onModalClose();return}if(this.ui.modalKind||this.dead||this.extracting||!this.layout)return;let e=this.getObjective(),t=this.coreTaken?`CORE TAKEN`:this.archiveUnlocked?`OPEN`:this.codeFound?`CODE HELD`:`SEALED`,n=this.still,r=!n||!n.active||n.stalkLevel<1?`NO RETURN`:n.state===`stunned`?`DISRUPTED`:`${Math.round(n.distanceToPlayer)} M · ${n.state.toUpperCase()}`;this.enterModalBlock(),this.ui.openMap({siteName:this.layout.meta.siteName,seed:this.layout.seed,objective:e.label,archive:t,contact:r,rooms:this.layout.rooms.length,surveyed:this.world?.surveyedCount()??0},(e,t)=>this.drawMap(e,t))}pointBlocked(e,t,n){if(!this.world)return!0;for(let r of this.world.colliders)if(e>r.minX-n&&e<r.maxX+n&&t>r.minZ-n&&t<r.maxZ+n)return!0;return!1}triggerGhostScare(e,t=`stand`,n=1){let r=this.player,i=this.world,a=this.atmosphere;if(!r||!i||!a||this.dead||this.extracting||a.activeGhostCount>=2)return!1;let o=r.forward,s=Math.atan2(o.x,o.z),c=e===`ahead`?[0,-.24,.24,-.48,.48]:e===`behind`?[Math.PI,Math.PI-.3,Math.PI+.3]:[Math.PI/2,-Math.PI/2,Math.PI/2+.35,-Math.PI/2-.35],l=t===`rush`?[6.6,5.8,7.4,5]:e===`ahead`?[5.6,4.6,6.6,3.8]:[5.2,4.4,6.2],u={x:Math.floor(r.x/J),z:Math.floor(r.z/J)};for(let e of l)for(let o of c){let c=s+o,l=r.x+Math.sin(c)*e,d=r.z+Math.cos(c)*e,f=Math.floor(l/J),p=Math.floor(d/J);if(Eh(f,p,i.grid)&&!this.pointBlocked(l,d,.22)&&(t!==`rush`||Bu(i.grid,u.x,u.z,f,p)))return t===`rush`?(a.spawnGhost(l,d,`rush`,{life:.88,vx:(r.x-l)/e*5.6,vz:(r.z-d)/e*5.6,scale:1.08}),Q.stinger(.5),Q.whisper(.15,.12),r.addTrauma(.4),this.screenFlash=Math.max(this.screenFlash,.22),this.forcedGlitch=Math.max(this.forcedGlitch,.45)):(a.spawnGhost(l,d,t,{life:t===`gaze`?2.8:2.3,scale:n}),Q.whisper(o===0?.05:Math.sign(o)*.5,.09),r.addTrauma(t===`gaze`?.12:.18)),!0}return i.forceLampFlicker(i.roomAt(r.x,r.z)?.id??-1,this.simNow,1.1),Q.flicker(),!1}updateScares(e){let t=this.still,n=this.player,r=this.world;if(!n||!r)return;let i=this.simNow;i>=this.nextGhostHudAt&&(this.nextGhostHudAt=i+32+this.runRng()*28,(this.composure<42||this.fear>.5)&&(this.ui.toast(_u[Math.floor(this.runRng()*_u.length)%_u.length],3.2),this.forcedGlitch=Math.max(this.forcedGlitch,.2)));let a=!!(t&&t.active&&t.state===`chase`);if(this.dead||this.extracting||a||this.ui.modalKind!==null)(this.dreadPhase===`build`||this.dreadPhase===`silence`)&&(this.dreadBuildStart+=e,this.dreadBuildUntil+=e,this.dreadPhaseUntil+=e),Q.setDread(0);else if(this.dreadPhase===`quiet`)Q.setDread(0),i>=this.nextScareAt&&this.enterDreadBuild();else if(this.dreadPhase===`build`){let e=Math.max(.1,this.dreadBuildUntil-this.dreadBuildStart),t=q((i-this.dreadBuildStart)/e,0,1);if(Q.setDread(t*.95),!this.dreadCuePlayed&&t>.16){this.dreadCuePlayed=!0;let e=this.runRng()*1.4-.7;r.forceLampFlicker(-1,i,.45),Q.distantMetal(e,.055),Q.breath(e*.4,.035)}if(!this.dreadGlimpseDone&&t>.42){this.dreadGlimpseDone=!0;let e=Math.max(1.2,this.dreadBuildUntil-i+1.25+.4);this.peekAtBeamEdge(e)}i>=this.dreadBuildUntil&&this.enterDreadSilence()}else this.dreadPhase===`silence`?(Q.setDread(0),i>=this.dreadPhaseUntil&&this.fireDreadHit()):(Q.setDread(0),i>=this.dreadPhaseUntil&&(this.dreadPhase=`quiet`,this.nextScareAt=i+26+this.runRng()*20-(this.composure<40?6:0)))}enterDreadBuild(){let e=this.simNow,t=gh+this.runRng()*3;this.dreadPhase=`build`,this.dreadBuildStart=e,this.dreadBuildUntil=e+t,this.dreadPhaseUntil=this.dreadBuildUntil,this.dreadCuePlayed=!1,this.dreadGlimpseDone=!1,this.dreadCycles++}enterDreadSilence(){let e=this.simNow,t=_h+this.runRng()*.3999999999999999;this.dreadPhase=`silence`,this.dreadPhaseUntil=e+t,Q.setDread(0)}fireDreadHit(){let e=this.simNow;this.still&&this.player&&this.world&&this.still.isGlimpsing&&this.still.dismissGlimpse(this.world,this.player,!1),this.nextAmbientScare(),this.dreadPhase=`release`,this.dreadPhaseUntil=e+vh+this.runRng()*24-(this.composure<40?10:0)}peekAtBeamEdge(e){let t=this.still,n=this.player,r=this.world;t&&n&&r&&(t.state===`stunned`||t.state===`retreat`||t.isGlimpsing||this.simNow<this.glimpseCooldownUntil||t.forceGlimpse(r,n,Math.max(1.2,Math.min(7.5,e)),{edge:!0})&&(this.glimpseCooldownUntil=this.simNow+20))}refillScareBag(){let e=[`blackout`,`lightKill`,`ghostAhead`,`ghostGaze`,`rush`,`whisperSweep`,`glimpse`,`hudGhost`,`stepsBehind`];for(let t=e.length-1;t>0;t--){let n=Math.floor(this.runRng()*(t+1))%(t+1);[e[t],e[n]]=[e[n],e[t]]}if(e[e.length-1]===this.lastScareKind){let t=Math.floor(this.runRng()*(e.length-1))%(e.length-1);[e[e.length-1],e[t]]=[e[t],e[e.length-1]]}this.scareBag=e}nextAmbientScare(){this.scareBag.length===0&&this.refillScareBag();let e=this.scareBag.length;for(;e-->0&&this.scareBag.length>0;){let e=this.scareBag.pop();if(this.runScareKind(e))return this.lastScareKind=e,e;let t=Math.floor(this.runRng()*(this.scareBag.length+1))%(this.scareBag.length+1);this.scareBag.splice(t,0,e)}return this.lastScareKind=`lightKill`,this.runScareKind(`lightKill`),`lightKill`}runScareKind(e){let t=this.player,n=this.world,r=this.still;if(!t||!n)return!1;let i=this.runRng()*1.4-.7,a=n.roomAt(t.x,t.z)?.id??-1;switch(e){case`blackout`:return n.blackout(this.simNow,2+this.runRng()*1.4),Q.flicker(),Q.bang(i,.08),this.ui.toast(`THE LIGHTS DIE`,2.6),t.addTrauma(.18),this.forcedGlitch=Math.max(this.forcedGlitch,.3),!0;case`lightKill`:return n.forceLampFlicker(a,this.simNow,1.5),Q.flicker(),Q.bang(i,.07),this.ui.toast(bu[Math.floor(this.runRng()*bu.length)%bu.length],2.8),t.addTrauma(.1),!0;case`ghostAhead`:{let e=this.runRng()<.5?`gaze`:`stand`,t=this.triggerGhostScare(`ahead`,e);return t&&this.ui.toast(this.runRng()<.5?`A SHAPE HOLDS IN THE RETURN`:`SOMETHING STOOD WHERE THE WALL ENDS`,2.8),t}case`ghostGaze`:{let e=this.triggerGhostScare(this.runRng()<.5?`ahead`:`side`,`gaze`);return e&&this.ui.toast(`IT IS LOOKING AT YOU`,2.6),e}case`rush`:{let e=this.triggerGhostScare(`ahead`,`rush`);return e&&this.ui.toast(`IT RUSHED THE RETURN`,2.6),e}case`whisperSweep`:{Q.whisper(i,.12),Q.radioBurst(i*.6);let e=gu[Math.floor(this.runRng()*gu.length)%gu.length];return this.ui.queueComms(`UNKNOWN CARRIER`,e,3.1),this.forcedGlitch=Math.max(this.forcedGlitch,.2),t.addTrauma(.06),!0}case`glimpse`:return!r||this.simNow<this.glimpseCooldownUntil||r.isGlimpsing||r.state===`stunned`||r.state===`retreat`||r.active&&r.state===`chase`||!r.forceGlimpse(n,t,2.6+this.runRng()*.8)?!1:(this.glimpseCooldownUntil=this.simNow+36,Q.stinger(.22),Q.whisper(0,.08),this.ui.toast(`SOMETHING STANDS IN THE RETURN`,2.8),this.forcedGlitch=Math.max(this.forcedGlitch,.16),!0);case`hudGhost`:return this.ui.toast(_u[Math.floor(this.runRng()*_u.length)%_u.length],3.4),this.forcedGlitch=Math.max(this.forcedGlitch,.38),Q.radioBurst(i),t.addTrauma(.08),!0;case`stepsBehind`:return Q.stepsBehind(-i*.8,.1),this.ui.toast(`FOOTSTEPS · NOT YOURS`,2.6),t.addTrauma(.12),!0;default:return!1}}surveyReachableRooms(e,t=5){let n=this.layout,r=this.world;if(!n||!r)return[];let i=q(Math.floor(e.x/J),0,24),a=q(Math.floor(e.z/J),0,24),o=zu(r.grid,i,a,r.isArchiveUnlocked),s=[];for(let e of n.rooms){let n=65535;for(let t=e.z;t<e.z+e.h;t++)for(let i=e.x;i<e.x+e.w;i++){if(Y(r.grid,i,t)!==Au.Room)continue;let e=o[t*25+i];e<n&&(n=e)}n<=t&&s.push(e)}let c=r.roomAt(e.x,e.z);s.sort((e,t)=>(e.id===c?.id?-1:+(t.id===c?.id))||e.id-t.id);let l=0,u=0;for(let e of s)c&&e.id===c.id?this.markRoomSurveyed(e):r.isRoomSurveyed(e.id)||(this.markRoomSurveyed(e,!0),l++,u+=r.roomPointStats(e.id).persistent);return l>0&&this.say(`SCANNER // +${l} ADJACENT ROOM${l===1?``:`S`} MAPPED · ${u.toLocaleString(`en-US`)} RETURNS`,!1,3),s}updateRooms(e){let t=this.layout,n=this.player,r=this.world;if(!t||!n||!r)return;let i=r.roomAt(n.x,n.z);if(!i)this.pendingThemeEvent=null,this.roomStayId=-1,this.roomStayTime=0;else{if(this.roomStayId!==i.id){if(this.roomStayId=i.id,this.roomStayTime=0,!this.visitedRooms.has(i.id)){this.visitedRooms.add(i.id);let e=this.dreadPhase===`quiet`&&this.nextScareAt-this.simNow>10;i.id!==t.startRoomId&&!this.themeEventUsed.has(i.id)&&e&&this.runRng()<.6&&(this.pendingThemeEvent={roomId:i.id,at:this.simNow+1.6+this.runRng()*2.2})}}else this.roomStayTime+=e;if(!r.isRoomSurveyed(i.id)&&this.roomStayTime>3.4&&this.markRoomSurveyed(i),this.pendingThemeEvent){if(this.pendingThemeEvent.roomId!==i.id)this.pendingThemeEvent=null;else if(this.simNow>=this.pendingThemeEvent.at){let e=this.pendingThemeEvent,t=!!(this.still&&this.still.active&&this.still.state===`chase`);this.dead||this.extracting||t?e.at=this.simNow+1.5:e.armed?(this.pendingThemeEvent=null,this.themeEventUsed.add(i.id),this.runThemeEvent(i)):(e.armed=!0,e.at=this.simNow+.85)}}}}mapRoomLabel(e){return this.world?.isRoomSurveyed(e.id)?e.name.toUpperCase():`UNMEASURED`}markRoomSurveyed(e,t=!1){let n=this.world;if(!n||n.isRoomSurveyed(e.id))return;let r=n.surveyRoom(e.id);this.discovered.add(`room:${e.id}`),t||(this.say(`SCANNER // ${e.name.toUpperCase()} MAPPED · ${r.persistent.toLocaleString(`en-US`)} RETURNS`,!1,3.4),this.ui.toast(`${e.name.toUpperCase()} · MEASURED`,2.2),Q.scanLock())}runThemeEvent(e){let t=this.player,n=this.world,r=this.atmosphere;if(!t||!n||!r)return;let i={line:e.eventLine,caption:e.eventCaption},a=this.runRng()*1.2-.6;switch(this.say(i.line,!1,3.8),this.ui.toast(i.caption,2.8),this.forcedGlitch=Math.max(this.forcedGlitch,.18),t.addTrauma(.14),e.theme){case`intake`:Q.intercomCrackle(a,.09),this.triggerGhostScare(`ahead`,`gaze`);break;case`lab`:Q.knock(a,.16,0),Q.knock(a*.8,.14,.42),Q.knock(a*1.1,.17,.86),this.triggerGhostScare(`ahead`,`stand`);break;case`hydro`:n.forceLampFlicker(e.id,this.simNow,1.9),Q.rustle(a,.11),this.triggerGhostScare(`ahead`,`stand`,.72);break;case`dorm`:Q.musicBox(a,.075),n.forceLampFlicker(e.id,this.simNow,2.4),this.triggerGhostScare(`ahead`,`gaze`);break;case`chapel`:Q.whisper(a,.12),Q.stinger(.3),this.forcedGlitch=Math.max(this.forcedGlitch,.4);break;case`utility`:Q.steam(a,.11),Q.knock(a,.15,.5),this.triggerGhostScare(`ahead`,`rush`)}(e=>{switch(e){case`pillars`:Q.knock(a*.8,.14,.3),Q.knock(a*.5,.16,.85);break;case`suspended`:Q.distantMetal(a*.5,.045),Q.knock(a*.4,.08,.55);break;case`flooded`:Q.drip(a,.07,.25),Q.drip(-a*.7,.05,.8),Q.steam(a*.4,.05);break;case`catwalk`:Q.distantMetal(a,.085);break;case`stairwell`:Q.knock(a,.15,.3),Q.knock(a*.7,.12,.86),Q.knock(a*.9,.14,1.44);break;case`collapsed`:Q.bang(a,.09),Q.rustle(a,.1);break;case`deadend`:Q.bang(a*.8,.08),Q.knock(a,.13,.6)}})(e.feature)}onStillGlimpseEnd(e){e?(this.ui.toast(`IT WAS NEVER THERE`,2.4),this.forcedGlitch=Math.max(this.forcedGlitch,.35),Q.glimpseOut(),this.player?.addTrauma(.25)):Q.whisper(0,.06)}updateWarnings(){if(!this.layout)return;this.battery<20&&!this.warnLowBattery?(this.warnLowBattery=!0,this.say(hu.lowBattery[0],!1,4),this.ui.toast(`CELL LOW · TORCH OFF TO RECHARGE`,2.6),Q.scanDenied()):this.battery>35&&(this.warnLowBattery=!1),this.composure<30&&!this.warnLowComposure?(this.warnLowComposure=!0,this.say(hu.lowComposure[0],!1,3.6),Q.stinger(.32)):this.composure>55&&(this.warnLowComposure=!1);let e=this.still;e&&e.active&&e.stalkLevel>=1&&e.observed&&e.state!==`stunned`&&e.distanceToPlayer<17&&this.simNow-this.lastSeeStillLineAt>30&&(this.lastSeeStillLineAt=this.simNow,this.say(hu.seeStill[0],!1,3.2),this.ui.toast(`UNMATCHED RETURN · HUMANOID · OBSERVED`,2.6),Q.radioBurst(.25))}updateDiscovery(){let e=this.layout,t=this.player;if(e&&t){if(this.breakerOn)e.beacons.forEach((e,n)=>{!this.beaconsOn[n]&&Math.hypot(e.x-t.x,e.z-t.z)<10.5&&this.discovered.add(`beacon:${n}`)});else{let n=e.breaker;Math.hypot(n.x-t.x,n.z-t.z)<9.5&&this.discovered.add(`breaker`)}if(!this.archiveUnlocked){for(let n of e.archive.doors)if(Math.hypot(n.keypadX-t.x,n.keypadZ-t.z)<9.5){this.discovered.add(`archive`);break}}if(this.archiveUnlocked&&!this.coreTaken){let n=e.archive.core;Math.hypot(n.x-t.x,n.z-t.z)<9.5&&this.discovered.add(`core`)}for(let n of e.echoes)!this.collectedEchoes.has(n.id)&&Math.hypot(n.x-t.x,n.z-t.z)<6.5&&this.discovered.add(`echo:${n.id}`)}}onStillAttack(e){if(this.dead||this.extracting||this.phase!==`playing`)return;let t=Math.round(e);this.composure=Math.max(0,this.composure-t),this.lastDamageAt=this.simNow,this.player?.addTrauma(.72),this.ui.flashHit(),this.startJumpscare(),this.screenFlash=.3,this.forcedGlitch=1,Q.scream((this.runRng()-.5)*1.2),Q.jumpscareHit((this.runRng()-.5)*.8),this.say(`SCANNER // CONTACT. COMPOSURE −${t}%.`,!0,2.8),this.ui.toast(`ATTACK · COMPOSURE −${t}`,2.6);let n=this.world?.roomAt(this.player?.x??0,this.player?.z??0);this.world?.forceLampFlicker(n?.id??-1,this.simNow,1.1),this.player?.hidden&&this.leaveLocker(),this.composure<=0&&this.beginDeath(`COMPOSURE LOST`)}onStillStun(){this.ui.toast(`RETURN DISRUPTED · SUBJECT DISPLACED`,2.8),this.say(hu.pulseStun[0],!1,3),this.player?.addTrauma(.22),this.world?.forceLampFlicker(-1,this.simNow,.8),Q.stinger(.3),Q.stunBurst()}onStillChaseStart(){this.say(`SCANNER // Subject is closing. Keep it observed or break line of sight.`,!0,3.4),this.ui.toast(`IT IS CLOSING`,2.2),Q.radioBurst(.4),Q.growl(.3,.11),this.player?.addTrauma(.32),this.nextScareAt=Math.min(this.nextScareAt,this.simNow+2)}beginDeath(e){this.dead||this.extracting||(this.dead=!0,this.deathCause=e,this.deathTimer=1.15,this.player?.releaseKeys(),this.player?.setTouchMove(0,0),this.ui.setPrompt(null),this.ui.setLocker(!1),this.currentPrompt=null,this.clearInputState(),this.eKeyDown=!1,this.mouseInteract=!1,this.touchInteract=!1,Q.death(),Q.scream(0),this.ui.flashHit(),this.player?.addTrauma(1),this.screenFlash=.7)}finalizeExtraction(){let e=this.collectedEchoes.size,t=`unaccounted`;e>=5&&this.hasCore?t=`lastReturn`:e>=3&&(t=`witnessed`),this.finishRun(!0,t)}finalizeFailure(){this.finishRun(!1)}scoreRun(e,t){let n=this.collectedEchoes.size,r=this.collectedNotes.size,i=this.collectedCaches.size,a=this.runTime/60;if(e&&t){let e=t===`lastReturn`?45:t===`witnessed`?34:18,o=n*4+r*2+i*1.5+(this.archiveUnlocked?4:0)+(this.hasCore?8:0)+(this.codeFound?2:0),s=Math.max(0,18-a*1.5),c=this.composure/100*10,l=this.mode===`deep`?7:this.mode===`field`?3:0,u=Math.round(Math.min(100,e+o+s+c+l));return{rank:u>=92?`S`:u>=78?`A`:u>=62?`B`:u>=46?`C`:`D`,score:u}}let o=n*3+r+this.beaconsDone()*3+(this.breakerOn?3:0)+(this.hasCore?5:0),s=Math.round(Math.min(60,o+Math.min(10,a)));return{rank:s>=26?`C`:`D`,score:s}}setupScareRig(e,t){let n=im(t,{jumpscare:!0,density:.6});n.root.visible=!1,n.root.scale.setScalar(bh),n.root.frustumCulled=!1,n.setCloud(0,0x9fefff),e.scene.add(n.root);let r=new lo(0xffe0bf,0,9,1.7);r.position.set(.55,3.32,1.2),n.root.add(r);let i=new lo(6937087,0,8,1.7);i.position.set(-.95,3.35,-.3),n.root.add(i),this.scareRig=n,this.scareKey=r,this.scareRim=i}disposeScareRig(){this.scareRig&&(this.world?.scene.remove(this.scareRig.root),this.scareRig.dispose()),this.scareRig=null,this.scareKey=null,this.scareRim=null,this.scareActive=!1,this.scareClock=0,this.scareHold=null,this.scareEnergy=0}startJumpscare(){this.phase===`playing`&&this.scareRig&&(this.scareActive=!0,this.scareClock=0,this.scareHold=null,this.scareReduced=this.settings.reducedFlashes,this.scareEnergy=1,this.scareRig.root.visible=!0,this.ui.jumpscare(!0,this.settings.reducedFlashes||this.settings.reducedMotion))}stopJumpscare(){this.scareActive=!1,this.scareClock=0,this.scareHold=null,this.scareEnergy=0,this.ui.jumpscare(!1),this.scareRig&&(this.scareRig.root.visible=!1,this.scareRig.setCloud(0,0x9fefff),this.scareRig.head.scale.set(1,1,1)),this.scareKey&&(this.scareKey.intensity=0),this.scareRim&&(this.scareRim.intensity=0),this.torchBeam&&this.phase!==`playing`&&(this.torchBeam.visible=!1);let e=this.postfx?.gradePass.uniforms;e&&(e.uScare.value=0),this.player&&(this.camera.fov=this.player.fov,this.camera.updateProjectionMatrix())}solveArmIK(e,t,n,r,i,a,o,s){let c=new U(0,-1,0),l=i.clone().sub(e.position),u=q(l.length(),Math.abs(n-r)+.002,(n+r)*.996);l.normalize();let d=(n*n-r*r+u*u)/(2*u),f=Math.sqrt(Math.max(0,n*n-d*d)),p=new U(a,o,s);p.addScaledVector(l,-p.dot(l)),p.lengthSq()<1e-6&&p.set(1,0,0),p.normalize();let m=e.position.clone().addScaledVector(l,d).addScaledVector(p,f),h=m.clone().sub(e.position).normalize();e.quaternion.setFromUnitVectors(c,h);let g=e.position.clone().addScaledVector(l,u).sub(m).normalize().applyQuaternion(e.quaternion.clone().invert()).normalize();t.quaternion.setFromUnitVectors(c,g)}updateJumpscare(e){let t=this.scareRig,n=this.postfx?.gradePass.uniforms;if(!t||!n)return;if(this.scareHold!==null)this.scareHold=q(this.scareHold,0,1),this.scareClock=this.scareHold*yh,this.scareActive=!0,t.root.visible=!0;else if(this.scareActive&&(this.scareClock+=e,this.scareClock>=yh)){this.stopJumpscare();return}if(!this.scareActive){n.uScare.value=0;return}let r=this.scareReduced||this.settings.reducedMotion,i=q(this.scareClock/yh,0,1),a=q(i/.16,0,1),o=1-(1-a)**2.4,s=i<.86?Math.min(1,.35+a*.65):q(1-(i-.86)/.14,0,1);this.scareEnergy=s;let c=this.scareClock,l=r?.3:1,u=(Math.sin(c*63)*.016+Math.sin(c*27.3+.8)*.01)*l,d=(Math.cos(c*57)*.014+Math.sin(c*31.1)*.008)*l,f=-1.75+o*.89+(i>.86?(i-.86)*.45:0),p=.08+u,m=-2.97+d+.03*o;this.scareEuler.set(.025+.03*Math.sin(c*9)*l,Math.sin(c*6.3)*.06*l-.03,Math.sin(c*7.7+.5)*.045*l+.025),this.scareQuat.setFromEuler(this.scareEuler),this.scarePos.set(p,m,f),this.camera.updateMatrixWorld(),this.camera.localToWorld(this.scarePos),t.root.position.copy(this.scarePos),t.root.quaternion.copy(this.camera.quaternion).multiply(this.scareQuat),t.torso.rotation.set(.04+.03*s,Math.sin(c*4.1)*.05*l,.025+Math.sin(c*5.3)*.025*l),t.head.rotation.set(.05-.03*s+Math.sin(c*21)*.02*l,Math.sin(c*4.7+.6)*.07*l+.03,-.14+Math.sin(c*3.3)*.045+Math.sin(c*19)*.018*l),t.jaw.rotation.set(.46+.32*s+Math.sin(c*17)*.04*l,0,-.05+Math.sin(c*8)*.02*l),t.legL.rotation.set(.1,0,0),t.legR.rotation.set(-.12,0,0),t.head.scale.set(1+.022*Math.sin(c*11)*l,1+.016*Math.sin(c*13+1)*l,1+.024*Math.sin(c*9+.4)*l),this.scareEuler;let h=new At().setFromEuler(this.scareEuler).invert(),g=t.torso.quaternion.clone().invert(),_=(e,n,r,i)=>i.set(e-p,n-m,r-f).applyQuaternion(h).multiplyScalar(1/bh).sub(t.torso.position).applyQuaternion(g),v=_(1.14-o*.44+Math.sin(c*11)*.02*l,-.62+o*.7+Math.sin(c*9)*.03*l,-1.28+o*.74+Math.sin(c*7+.5)*.025*l,new U),y=_(-.98+o*.48+Math.sin(c*10+1)*.02*l,-.8+o*.62+Math.sin(c*8.4+.7)*.03*l,-1.4+o*.72+Math.sin(c*6.6+1.2)*.025*l,new U);this.solveArmIK(t.armR,t.elbowR,gp.armRUpper,gp.armRFore,v,.45,-.85,.1),this.solveArmIK(t.armL,t.elbowL,gp.armLUpper,gp.armLFore,y,-.45,-.85,.1),t.setTime(c*2.2+this.simNow*3),t.setShimmer(.85+.35*s),t.setRim(.9+.3*s),t.setCloud(.12+.1*s,0x9fefff),t.eyeMat.emissiveIntensity=.05+.04*s+Math.sin(c*23)*.015*l,t.bodyMat.emissiveIntensity=.03+.05*s,this.scareKey&&(this.scareKey.intensity=2*s),this.scareRim&&(this.scareRim.intensity=1.5*s),this.flashlight.intensity*=1-.965*s,this.torchBeamMat&&(this.torchBeamMat.uniforms.uPower.value=q(this.flashlight.intensity/mh,0,1),this.torchBeamMat.uniforms.uTime.value=this.simNow),this.player&&(this.camera.fov=this.player.fov+(r?2:4.5)*s,this.camera.updateProjectionMatrix()),n.uScare.value=s*(r?.25:1),n.uFlash.value=Math.min(.26*s,this.screenFlash)}finishRun(e,t){let n=this.layout;if(!n||this.phase===`ended`)return;let{rank:r}=this.scoreRun(e,t),i={seed:n.seed,site:n.meta.siteName,ended:e?`extracted`:`lost`,ending:e&&t?vu[t].title:`Composure Lost`,rank:r,timeSec:Math.round(this.runTime),echoes:this.collectedEchoes.size,notes:this.collectedNotes.size,caches:this.collectedCaches.size,date:new Date().toISOString().slice(0,10)},{newBest:a}=Ym(this.save,i);qm(this.save),this.phase=`ended`,this.still?.deactivate(this.world?.scene),this.stopJumpscare(),this.ui.setLocker(!1),this.ui.setPrompt(null),this.ui.clearComms(),this.ui.showHud(!1),this.ui.setTouchVisible(!1),this.ui.showTitle(!1),this.player?.releaseKeys(),this.player?.setTouchMove(0,0),this.player?.setTouchSprint(!1),this.player?.exitLock(),this.clearInputState(),this.audioPause(!0),Q.setMusicMode(e?`ended-good`:`ended-bad`),this.modalBlocksGameplay=!1,this.pendingEchoGhost=!1,this.pendingKeypadTimeout!==null&&(window.clearTimeout(this.pendingKeypadTimeout),this.pendingKeypadTimeout=null);let o,s,c,l;if(e&&t){let e=vu[t];o=e.code,s=e.title,c=e.tag,l=e.note}else o=`ENDING 00 / 03`,s=`Composure Lost`,c=`The feed cuts out before you reach the lift. The site keeps the measurement.`,l=`At zero composure the Still reaches you. ${n.meta.siteName} will be different on the next survey, and it will remember this one.`;let u={failed:!e,deathCause:e?void 0:this.deathCause||`COMPOSURE LOST`,endingCode:o,endingTitle:s,endingTag:c,endingNote:l,rank:r,seed:n.seed,siteName:n.meta.siteName,modeLabel:ch[this.mode],timeSec:this.runTime,echoes:[this.collectedEchoes.size,n.echoes.length],notes:[this.collectedNotes.size,n.notes.length],caches:[this.collectedCaches.size,n.caches.length],pulses:this.pulsesFired,newBest:a,bestLabel:this.bestLabel()};this.ui.openSummary(u)}returnToTitle(e){this.clearInputState(),this.eKeyDown=!1,this.mouseInteract=!1,this.touchInteract=!1,this.player&&this.player.exitLock(),this.ui.closeModal(),this.ui.jumpscare(!1),this.ui.setLocker(!1),this.ui.setPrompt(null),this.ui.clearComms(),this.ui.showHud(!1),this.ui.setTouchVisible(!1),this.modalBlocksGameplay=!1,this.settingsFrom=null,this.extracting=!1,this.dead=!1,this.audioPause(!1),Q.setMusicDuck(!1),Q.setMusicMode(`title`),this.titleSeed=ru(e),this.phase=`title`,this.loadTitleWorld(this.titleSeed),this.ui.showTitle(!0),this.flashlight.intensity=0,this.hadPointerLock=!1,this.expectUnlock=!1,this.lastFrameMs=performance.now()}pauseInfo(){let e=this.layout;return{siteName:e.meta.siteName,seed:e.seed,modeLabel:ch[this.mode],time:this.runTime,echoes:[this.collectedEchoes.size,e.echoes.length],notes:[this.collectedNotes.size,e.notes.length],caches:[this.collectedCaches.size,e.caches.length],composure:this.composure}}openPause(){this.phase!==`playing`||this.ui.modalKind||this.dead||this.extracting||(this.pauseOpenedAt=performance.now(),this.enterModalBlock(),this.ui.openPause(this.pauseInfo()))}enterModalBlock(){this.modalBlocksGameplay=this.phase===`playing`,this.clearInputState(),this.player&&document.pointerLockElement===this.canvas&&(this.expectUnlock=!0),this.player?.exitLock(),this.player?.setTouchMove(0,0),this.player?.setTouchSprint(!1),this.holdTargetId=``,this.holdProgress=0,this.currentPrompt=null,this.ui.setPrompt(null),this.phase===`playing`&&this.audioPause(!0)}clearInputState(){this.eKeyDown=!1,this.mouseInteract=!1,this.touchInteract=!1,this.interactEdge=!1,this.interactLocked=!1,this.holdTargetId=``,this.holdProgress=0,this.currentPrompt=null,this.player?.releaseKeys(),this.player?.setTouchMove(0,0)}resumeFromModal(){let e=this.modalBlocksGameplay;this.modalBlocksGameplay=!1;let t=this.pendingEchoGhost;this.pendingEchoGhost=!1,this.phase===`playing`&&e&&(this.clearInputState(),this.audioPause(!1),this.ui.setPrompt(null),this.currentPrompt=null,t&&this.triggerGhostScare(`ahead`,`gaze`),!this.dead&&!this.extracting&&this.player?.requestLock())}closeModalAndResume(){this.ui.closeModal(),this.resumeFromModal()}onModalClose(){let e=this.ui.modalKind;if(e&&e!==`summary`){if(e===`settings`){let e=this.settingsFrom;this.settingsFrom=null,this.ui.closeModal(),e===`pause`?(this.pauseOpenedAt=performance.now(),this.ui.openPause(this.pauseInfo())):this.phase===`title`&&this.titleTier!==this.settings.quality&&this.loadTitleWorld(this.titleSeed)}else e===`pause`?(this.ui.closeModal(),this.resumeFromModal()):this.closeModalAndResume()}}onModalAction(e){switch(e){case`pause-resume`:this.ui.closeModal(),this.resumeFromModal();break;case`pause-restart`:this.ui.closeModal(),this.modalBlocksGameplay=!1,this.startRun(this.seed,this.mode);break;case`pause-new`:this.ui.closeModal(),this.modalBlocksGameplay=!1,this.startRun(this.makeRandomSeed(),this.mode);break;case`pause-settings`:this.settingsFrom=`pause`,this.ui.openSettings(this.settings);break;case`pause-title`:this.returnToTitle(this.seed);break;case`summary-new`:this.ui.closeModal(),this.modalBlocksGameplay=!1,this.startRun(this.makeRandomSeed(),this.mode);break;case`summary-retry`:this.ui.closeModal(),this.modalBlocksGameplay=!1,this.startRun(this.seed,this.mode);break;case`summary-title`:this.returnToTitle(this.seed)}}getObjective(){let e=this.beaconsDone();if(this.extracting)return{label:`EXTRACTION IN PROGRESS`,detail:`Lift rising. Do not look back.`,progress:1};if(this.dead)return{label:`SIGNAL LOST`,detail:`Composure reached zero.`,progress:1};if(!this.breakerOn)return{label:`FIND THE DISTRIBUTION BOARD`,detail:`Search the utility room. Press Q to pulse the scanner.`,progress:0};if(e<3)return{label:`ALIGN THE SURVEY BEACONS · ${e} / 3`,detail:`Hold E at each unit. Cell +35%, composure +40%. Pulse pings the beacons.`,progress:e/3};let t=`The Still is faster now. The lift is unlocked.`;return this.archiveUnlocked&&!this.coreTaken&&(t=`The archive is open. The core is still inside.`),this.coreTaken&&(t=`You carry the Anomaly Core. Reach the lift.`),{label:`REACH THE EXTRACTION LIFT`,detail:t,progress:1}}bearingTo(e,t){let n=this.player;if(!n)return 0;let r=e-n.x,i=t-n.z;return(Math.atan2(r,-i)*180/Math.PI+360)%360}buildMarkers(){let e=this.player,t=this.layout;if(!e||!t)return[];let n=[],r=(e,t,r,i)=>{n.push({bearing:this.bearingTo(e,t),label:r,tone:i})},[i,a]=Zd(t.lift);if(r(i,a,`EXIT`,this.lockdown?`amber`:`cyan`),!this.breakerOn&&this.discovered.has(`breaker`)){let[e,n]=$d(t.breaker);r(e,n,`BOARD`,`amber`)}if(this.breakerOn&&t.beacons.forEach((e,t)=>{!this.beaconsOn[t]&&this.discovered.has(`beacon:${t}`)&&r(e.x,e.z,`B${t+1}`,`amber`)}),!this.archiveUnlocked&&this.discovered.has(`archive`)){let e=t.archive.doors[0];e&&r(e.keypadX,e.keypadZ,`ARCHIVE`,`cyan`)}this.archiveUnlocked&&!this.coreTaken&&r(t.archive.core.x,t.archive.core.z,`CORE`,`cyan`);for(let e of t.echoes)!this.collectedEchoes.has(e.id)&&this.discovered.has(`echo:${e.id}`)&&r(e.x,e.z,`ECHO`,`cyan`);let o=this.still;if(o&&o.active&&o.stalkLevel>=1&&this.world){let e=new U(o.x,1.4,o.z);this.world.lidar.isRecentlyScanned(e,this.simNow)&&r(o.x,o.z,`RETURN`,`red`)}return n}buildHud(){let e=this.layout,t=this.player;if(!e||!t)return{siteName:`—`,roomName:`—`,objectiveLabel:``,objectiveDetail:``,objectiveProgress:0,battery:100,torchOn:!1,pulseReady:!0,cooldownPct:0,composure:100,composureNote:`STABLE`,echoes:[0,0],notes:[0,0],caches:[0,0],archiveLabel:`SEALED`,archiveOpen:!1,markers:[],lowComposure:!1,lowBattery:!1,pulseActive:!1,fear:0,bearing:0};let n=this.world?.roomAt(t.x,t.z)??null,r=this.getObjective(),i=fh[this.mode].pulseCost;fh[this.mode];let a=this.pulseCooldown<=0&&this.battery>=i,o=this.pulseCooldown>0?q(this.pulseCooldown/xh,0,1):0,s=this.composure,c=s<25?`CRITICAL`:s<55?`SHAKEN`:s<80?`STEADY`:`STABLE`,l=this.coreTaken?`CORE TAKEN`:this.archiveUnlocked?`OPEN`:this.codeFound?`CODE HELD`:`SEALED`,u=!!(this.world&&this.world.lidar.pulse.active),d=(-t.yaw*180/Math.PI%360+360)%360;return{siteName:e.meta.siteName,roomName:n?`${n.name}${this.world?.isRoomSurveyed(n.id)?` · MEASURED`:` · UNMEASURED`}`:`SERVICE PASSAGE`,objectiveLabel:r.label,objectiveDetail:r.detail,objectiveProgress:r.progress,battery:q(this.battery,0,100),torchOn:this.torchOn&&this.battery>0,pulseReady:a,cooldownPct:o,composure:Math.round(s),composureNote:c,echoes:[this.collectedEchoes.size,e.echoes.length],notes:[this.collectedNotes.size,e.notes.length],caches:[this.collectedCaches.size,e.caches.length],archiveLabel:l,archiveOpen:this.archiveUnlocked,markers:this.buildMarkers(),lowComposure:s<45,lowBattery:this.battery<20,pulseActive:u,fear:this.fear,bearing:d}}drawMap(e,t){let n=this.world,r=this.layout,i=this.player;if(!n||!r||!i)return;let a=t.width,o=a/25,s=n.grid;e.clearRect(0,0,a,a),e.fillStyle=`#031015`,e.fillRect(0,0,a,a),e.strokeStyle=`rgba(140,243,255,0.055)`,e.lineWidth=1;for(let t=0;t<=25;t++)e.beginPath(),e.moveTo(t*o+.5,0),e.lineTo(t*o+.5,a),e.stroke(),e.beginPath(),e.moveTo(0,t*o+.5),e.lineTo(a,t*o+.5),e.stroke();for(let t=0;t<25;t++)for(let n=0;n<25;n++){let r=Y(s,n,t);r===Au.Room?(e.fillStyle=`rgba(140,243,255,0.095)`,e.fillRect(n*o,t*o,o,o)):r===Au.Corridor?(e.fillStyle=`rgba(140,243,255,0.045)`,e.fillRect(n*o,t*o,o,o)):r===Au.ArchiveDoor&&(e.fillStyle=`rgba(255,163,77,0.16)`,e.fillRect(n*o,t*o,o,o))}let c=[[1,0,1,0],[-1,0,0,0],[0,1,0,1],[0,-1,0,0]];e.strokeStyle=`rgba(214,232,230,0.78)`,e.lineWidth=2.1,e.lineCap=`square`,e.beginPath();for(let t=0;t<25;t++)for(let n=0;n<25;n++){let r=Eh(n,t,s),i=Y(s,n,t)===Au.ArchiveDoor;if(r||i)for(let[r,a,l,u]of c){if(Eh(n+r,t+a,s)||i)continue;let c=(n+l)*o,d=(t+u)*o,f=(n+l+(r===0?0:r)+ +(r===0))*o,p=(t+u+(a===0?0:a)+ +(a===0))*o;e.moveTo(c,d),e.lineTo(f,p)}}e.stroke();for(let t=0;t<25;t++)for(let n=0;n<25;n++)Y(s,n,t)===Au.ArchiveDoor&&(e.fillStyle=`rgba(255,163,77,0.2)`,e.fillRect(n*o+3,t*o+3,o-6,o-6),e.strokeStyle=`#ffa34d`,e.lineWidth=1.8,e.strokeRect(n*o+3,t*o+3,o-6,o-6),e.beginPath(),e.moveTo(n*o+4,t*o+o-4),e.lineTo(n*o+o-4,t*o+4),e.stroke());if(n.lidar.pulse.active){let t=n.lidar.pulse.radius;e.strokeStyle=`rgba(140,243,255,0.35)`,e.lineWidth=1.5,e.beginPath(),e.arc(i.x/J*o,i.z/J*o,t/J*o,0,Math.PI*2),e.stroke()}e.textAlign=`center`,e.textBaseline=`middle`;for(let t of r.rooms){let n=this.world?.isRoomSurveyed(t.id)??!1;e.font=`600 10px "IBM Plex Mono", monospace`,e.fillStyle=n?`rgba(236,230,214,0.72)`:`rgba(140,243,255,0.3)`,e.fillText(this.mapRoomLabel(t),t.wx/J*o,t.wz/J*o,t.w*o-8)}let l=(t,n,r,i,a=!1)=>{let s=t/J*o,c=n/J*o;e.save(),e.translate(s,c),e.rotate(Math.PI/4),e.fillStyle=a?`rgba(4,16,20,0.9)`:r,e.strokeStyle=r,e.lineWidth=1.6,e.fillRect(-4,-4,8,8),e.strokeRect(-4,-4,8,8),e.restore(),e.font=`600 9px "IBM Plex Mono", monospace`,e.fillStyle=r,e.fillText(i,s,c-12)};if(!this.breakerOn&&this.discovered.has(`breaker`)){let e=r.breaker;l(e.x,e.z,`#ffa34d`,`BOARD`)}if(this.breakerOn&&r.beacons.forEach((e,t)=>{!this.beaconsOn[t]&&this.discovered.has(`beacon:${t}`)&&l(e.x,e.z,`#ffa34d`,`B${t+1}`)}),!this.archiveUnlocked&&this.discovered.has(`archive`)){let e=r.archive.doors[0];e&&l(e.keypadX,e.keypadZ,`#8cf3ff`,`KEYPAD`)}this.archiveUnlocked&&!this.coreTaken&&l(r.archive.core.x,r.archive.core.z,`#8cf3ff`,`CORE`,!0);for(let t of r.echoes)!this.collectedEchoes.has(t.id)&&this.discovered.has(`echo:${t.id}`)&&(e.strokeStyle=`#8cf3ff`,e.lineWidth=1.6,e.beginPath(),e.arc(t.x/J*o,t.z/J*o,5,0,Math.PI*2),e.stroke(),e.font=`600 8px "IBM Plex Mono", monospace`,e.fillStyle=`rgba(140,243,255,0.85)`,e.fillText(`ECHO`,t.x/J*o,t.z/J*o-10));{let[t,n]=Zd(r.lift),i=t/J*o,a=n/J*o;e.fillStyle=this.lockdown?`#ffa34d`:`#8cf3ff`,e.fillRect(i-5,a-5,10,10),e.font=`600 9px "IBM Plex Mono", monospace`,e.fillText(this.lockdown?`EXIT`:`LIFT`,i,a-12)}{let t=i.x/J*o,n=i.z/J*o,r=i.forward,a=Math.atan2(r.x,-r.z);e.save(),e.translate(t,n),e.rotate(a);let s=e.createRadialGradient(0,0,3,0,0,o*3.4);s.addColorStop(0,`rgba(255,163,77,0.3)`),s.addColorStop(1,`rgba(255,163,77,0)`),e.fillStyle=s,e.beginPath(),e.moveTo(0,0),e.arc(0,0,o*3.4,-Math.PI/2-.6,-Math.PI/2+.6),e.closePath(),e.fill(),e.fillStyle=`#ffa34d`,e.strokeStyle=`#fff0d2`,e.lineWidth=1.2,e.beginPath(),e.moveTo(0,-9),e.lineTo(6.5,7),e.lineTo(0,3.8),e.lineTo(-6.5,7),e.closePath(),e.fill(),e.stroke(),e.restore()}e.strokeStyle=`rgba(140,243,255,0.55)`,e.lineWidth=2;for(let[t,n,r,i]of[[1,1,1,1],[a-1,1,-1,1],[1,a-1,1,-1],[a-1,a-1,-1,-1]])e.beginPath(),e.moveTo(t+r*22,n),e.lineTo(t,n),e.lineTo(t,n+i*22),e.stroke()}say(e,t=!1,n){let r=e.indexOf(` // `),i=r>=0?e.slice(0,r):`SCANNER`,a=r>=0?e.slice(r+4):e,o=n??q(a.length*.052+2,3.2,6.2);this.ui.queueComms(i,a,o,t)}onKeyDown=e=>{let t=e.target;if(!t||t.tagName!==`INPUT`&&t.tagName!==`TEXTAREA`){if(e.code===`Escape`){if(this.ui.modalKind){this.ui.modalKind!==`summary`&&(e.preventDefault(),this.onModalClose()),e.stopImmediatePropagation();return}if(this.phase===`playing`){if(e.stopImmediatePropagation(),performance.now()-this.pauseOpenedAt<260)return;e.preventDefault(),this.openPause()}}else if(this.phase===`playing`&&this.ui.modalKind){e.stopImmediatePropagation();let t=this.ui.modalKind;if(t===`keypad`){if(e.repeat)return;e.code.startsWith(`Digit`)&&/^Digit[0-9]$/.test(e.code)?(e.preventDefault(),this.ui.keypadPress(e.code.slice(5))):e.code.startsWith(`Numpad`)&&/^Numpad[0-9]$/.test(e.code)?(e.preventDefault(),this.ui.keypadPress(e.code.slice(6))):e.code===`Backspace`?(e.preventDefault(),this.ui.keypadPress(`C`)):(e.code===`Enter`||e.code===`NumpadEnter`)&&(e.preventDefault(),this.ui.keypadPress(`OK`));return}if((t===`note`||t===`echo`)&&e.code===`KeyE`&&!e.repeat||t===`map`&&(e.code===`KeyM`||e.code===`Tab`)&&!e.repeat){e.preventDefault(),this.onModalClose();return}}else if(this.phase===`playing`){if(e.repeat)(e.code===`Tab`||e.code===`Space`||e.code.startsWith(`Arrow`))&&e.preventDefault();else switch(e.code){case`KeyQ`:this.pulse();break;case`KeyF`:this.toggleTorch();break;case`KeyE`:this.eKeyDown=!0,this.ui.modalKind||this.dead||this.extracting||(this.interactEdge=!0);break;case`KeyM`:case`Tab`:e.preventDefault(),this.toggleMap();break;case`Space`:e.preventDefault()}}}};onKeyUp=e=>{e.code===`KeyE`&&(this.eKeyDown=!1,this.releaseInteractIfIdle())};onMouseDown=e=>{this.phase!==`playing`||this.ui.modalKind||this.dead||this.extracting||e.target===this.canvas&&(e.button===0?(this.player?.requestLock(),this.mouseInteract=!0,this.interactEdge=!0):e.button===2&&this.pulse())};onMouseUp=e=>{e.button===0&&(this.mouseInteract=!1,this.releaseInteractIfIdle())};releaseInteractIfIdle(){this.eKeyDown||this.mouseInteract||this.touchInteract||(this.interactLocked=!1)}onTouchAction(e){if(this.phase===`playing`)switch(e){case`pulse`:this.pulse();break;case`torch`:this.toggleTorch();break;case`map`:this.toggleMap();break;case`interact-down`:this.ui.modalKind||this.dead||this.extracting||(this.touchInteract=!0,this.interactEdge=!0);break;case`interact-up`:this.touchInteract=!1,this.releaseInteractIfIdle()}}onPointerLockChange(e){if(e){this.hadPointerLock=!0,this.expectUnlock=!1;return}if(this.expectUnlock){this.expectUnlock=!1;return}let t=this.hadPointerLock;this.hadPointerLock=!1,t&&this.phase===`playing`&&!this.ui.modalKind&&!this.dead&&!this.extracting&&(this.pauseOpenedAt=performance.now(),this.openPause())}onResize=()=>{this.resizeRaf&&cancelAnimationFrame(this.resizeRaf),this.resizeRaf=requestAnimationFrame(()=>{this.resizeRaf=0,this.width=Math.max(320,window.innerWidth),this.height=Math.max(240,window.innerHeight),this.camera.aspect=this.width/this.height,this.camera.updateProjectionMatrix(),this.postfx?.setSize(this.width,this.height),this.world?.resize(this.width,this.height,this.postfx?.pixelRatio??1)})};onVisibility=()=>{document.hidden&&this.phase===`playing`&&!this.ui.modalKind&&!this.dead&&!this.extracting&&this.openPause()};snapshot(){let e=this.layout,t=this.world,n=this.player,r=this.still,i=this.perf.frameMs.slice().sort((e,t)=>e-t),a=i.length?i[Math.min(i.length-1,Math.floor(i.length*.95))]:0;return{phase:this.phase,modal:this.ui.modalKind,seed:e?.seed??this.titleSeed,titleSeed:this.titleSeed,siteName:e?.meta.siteName??null,siteCode:e?.meta.siteCode??null,mode:this.mode,time:this.runTime,simNow:this.simNow,position:n?{x:+n.x.toFixed(2),z:+n.z.toFixed(2),yaw:+n.yaw.toFixed(3),pitch:+n.pitch.toFixed(3),hidden:n.hidden}:null,room:n&&t?t.roomAt(n.x,n.z)?.name??null:null,battery:+this.battery.toFixed(1),composure:+this.composure.toFixed(1),torchOn:this.torchOn,pulseCooldown:+this.pulseCooldown.toFixed(2),pulseActive:!!t?.lidar.pulse.active,pulsesFired:this.pulsesFired,surveyed:t?.surveyedCount()??0,surveyedRooms:t?.surveyedRoomIds()??[],visitedRooms:[...this.visitedRooms].sort((e,t)=>e-t),themeEvents:[...this.themeEventUsed].sort((e,t)=>e-t),scareBag:[...this.scareBag],dread:{phase:this.dreadPhase,cycles:this.dreadCycles,lastKind:this.lastScareKind,nextScareIn:+(this.dreadPhase===`quiet`?Math.max(0,this.nextScareAt-this.simNow):0).toFixed(2)},breakerOn:this.breakerOn,beaconsOn:[...this.beaconsOn],lockdown:this.lockdown,archiveUnlocked:this.archiveUnlocked,coreTaken:this.coreTaken,codeFound:this.codeFound,echoes:[this.collectedEchoes.size,e?.echoes.length??0],notes:[this.collectedNotes.size,e?.notes.length??0],caches:[this.collectedCaches.size,e?.caches.length??0],archiveSaved:this.save.archive.length,hideKnown:this.hideKnown,prompt:this.currentPrompt?{id:this.currentPrompt.id,label:this.currentPrompt.label,enabled:this.currentPrompt.enabled}:null,holdProgress:+this.holdProgress.toFixed(2),still:r?{active:r.active,level:r.stalkLevel,state:r.state,x:+r.x.toFixed(2),z:+r.z.toFixed(2),distance:+r.distanceToPlayer.toFixed(2),observed:r.observed,visible:r.root.visible,glimpse:r.isGlimpsing}:null,jumpscare:{active:this.scareActive,progress:+q(this.scareClock/yh,0,1).toFixed(2)},world:t?{points:t.pointSample.count,triangles:t.buildStats.triangles,colliders:t.buildStats.colliders,activeLights:t.activeLightCount,ghosts:this.atmosphere?.activeGhostCount??0,blackout:this.simNow<t.blackoutUntil,roomPoints:(e?.rooms??[]).map(e=>{let n=t.roomPointStats(e.id);return{id:e.id,name:e.name,total:n.total,persistent:n.persistent,surveyed:t.isRoomSurveyed(e.id)}})}:null,render:{quality:this.settings.quality,pixelRatio:this.postfx?.pixelRatio??1,renderScale:this.renderScale,calls:this.lastRender.calls,triangles:this.lastRender.triangles,points:this.lastRender.points},perf:{fps:+this.perf.fps.toFixed(1),p95FrameMs:+a.toFixed(2),windows:this.perf.windows.map(e=>+e.toFixed(1))},touch:this.detectTouch(),best:{rank:this.save.bestRank,timeSec:this.save.bestTimeSec}}}runBench(e=4){return new Promise(t=>{let n=[],r=performance.now(),i=r,a=o=>{if(n.push(o-i),i=o,o-r<e*1e3){requestAnimationFrame(a);return}let s=n.slice().sort((e,t)=>e-t),c=n.reduce((e,t)=>e+t,0)/Math.max(1,n.length),l=s[Math.min(s.length-1,Math.floor(s.length*.95))]??0;t({seconds:e,frames:n.length,fpsAvg:+(1e3/Math.max(.01,c)).toFixed(1),avgFrameMs:+c.toFixed(2),p95FrameMs:+l.toFixed(2),maxFrameMs:+(s[s.length-1]??0).toFixed(2),quality:this.settings.quality,pixelRatio:+(this.postfx?.pixelRatio??1).toFixed(2),renderScale:this.renderScale,points:this.world?.pointSample.count??0,drawCalls:this.lastRender.calls,triangles:this.lastRender.triangles,phase:this.phase})};requestAnimationFrame(a)})}}().boot().catch(e=>{console.error(e);let t=document.querySelector(`#boot-status`),n=document.querySelector(`#boot-pct`);t&&(t.textContent=`SURVEY FAILED TO START · ${String(e?.message??e)}`),n&&(n.textContent=`!`)});export{Y as _,$d as a,jo as b,df as c,cf as d,J as f,Wu as g,Bu as h,tf as i,Zd as l,Iu as m,qm as n,of as o,Au as p,Q as r,pf as s,Jm as t,rf as u,su as v,U as x,q as y};