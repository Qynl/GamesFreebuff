(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n)}})();var e=1e3,t=1001,n=1002,r=1003,i=1004,a=1005,o=1006,s=1007,c=1008,l=1009,u=1010,d=1011,f=1012,p=1013,m=1014,h=1015,g=1016,_=1017,v=1018,y=1020,b=35902,x=35899,S=1021,C=1022,w=1023,T=1026,E=1027,D=1028,O=1029,k=1030,A=1031,ee=1033,j=33776,te=33777,M=33778,ne=33779,N=35840,re=35841,P=35842,ie=35843,ae=36196,oe=37492,se=37496,ce=37488,le=37489,ue=37490,de=37491,fe=37808,pe=37809,me=37810,he=37811,ge=37812,_e=37813,ve=37814,ye=37815,be=37816,xe=37817,Se=37818,Ce=37819,we=37820,Te=37821,Ee=36492,et=36494,tt=36495,nt=36283,rt=36284,it=36285,at=36286,ot=2300,st=2301,F=2302,ct=2303,lt=2400,ut=2401,I=2402,dt=3200,ft=`srgb`,pt=`srgb-linear`,mt=`linear`,ht=`srgb`,gt=7680,_t=35044,vt=2e3;function yt(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function bt(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function xt(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}function St(){let e=xt(`canvas`);return e.style.display=`block`,e}var Ct={};function wt(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function Tt(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function L(...e){e=Tt(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function Et(...e){e=Tt(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function en(...e){let t=e.join(` `);t in Ct||(Ct[t]=!0,L(...e))}function tn(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}var nn={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},rn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},an=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),on=Math.PI/180,sn=180/Math.PI;function cn(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(an[e&255]+an[e>>8&255]+an[e>>16&255]+an[e>>24&255]+`-`+an[t&255]+an[t>>8&255]+`-`+an[t>>16&15|64]+an[t>>24&255]+`-`+an[n&63|128]+an[n>>8&255]+`-`+an[n>>16&255]+an[n>>24&255]+an[r&255]+an[r>>8&255]+an[r>>16&255]+an[r>>24&255]).toLowerCase()}function ln(e,t,n){return Math.max(t,Math.min(n,e))}function un(e,t){return(e%t+t)%t}function dn(e,t,n){return(1-n)*e+n*t}function fn(e){return 2**Math.floor(Math.log(e)/Math.LN2)}function pn(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127}}function mn(e,t){if(t.constructor===Float32Array)return e;let n=pn(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function hn(e,t){if(t.constructor===Float32Array)return e;let n=pn(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}var R=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ln(this.x,e.x,t.x),this.y=ln(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ln(this.x,e,t),this.y=ln(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ln(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ln(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},gn=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:L(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ln(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},z=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(vn.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(vn.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ln(this.x,e.x,t.x),this.y=ln(this.y,e.y,t.y),this.z=ln(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ln(this.x,e,t),this.y=ln(this.y,e,t),this.z=ln(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ln(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return _n.copy(this).projectOnVector(e),this.sub(_n)}reflect(e){return this.sub(_n.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ln(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},_n=new z,vn=new gn,yn=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return en(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(bn.makeScale(e,t)),this}rotate(e){return en(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(bn.makeRotation(-e)),this}translate(e,t){return en(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(bn.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},bn=new yn,xn=new yn().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Sn=new yn().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),Cn=function(){let e={enabled:!0,workingColorSpace:pt,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=wn(e.r),e.g=wn(e.g),e.b=wn(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=Tn(e.r),e.g=Tn(e.g),e.b=Tn(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?mt:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[pt]:{primaries:t,whitePoint:r,transfer:mt,toXYZ:xn,fromXYZ:Sn,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:ft},outputColorSpaceConfig:{drawingBufferColorSpace:ft}},[ft]:{primaries:t,whitePoint:r,transfer:ht,toXYZ:xn,fromXYZ:Sn,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:ft}}}),e}();function wn(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function Tn(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var En,er=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{En===void 0&&(En=xt(`canvas`)),En.width=e.width,En.height=e.height;let t=En.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=En}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=xt(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=wn(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(wn(t[e]/255)*255):t[e]=wn(t[e]);return{data:t,width:e.width,height:e.height}}return L(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},tr=0,nr=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:tr++}),this.uuid=cn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(rr(r[t].image)):e.push(rr(r[t]))}else e=rr(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function rr(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?er.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(L(`Texture: Unable to serialize Texture.`),{})}var ir=0,ar=new z,or=class r extends rn{constructor(e=r.DEFAULT_IMAGE,n=r.DEFAULT_MAPPING,i=t,a=t,s=o,u=c,d=w,f=l,p=r.DEFAULT_ANISOTROPY,m=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ir++}),this.uuid=cn(),this.name=``,this.source=new nr(e),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=i,this.wrapT=a,this.magFilter=s,this.minFilter=u,this.anisotropy=p,this.format=d,this.internalFormat=null,this.type=f,this.offset=new R(0,0),this.repeat=new R(1,1),this.center=new R(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new yn,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=m,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(ar).x}get height(){return this.source.getSize(ar).y}get depth(){return this.source.getSize(ar).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){L(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?L(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(r){if(this.mapping!==300)return r;if(r.applyMatrix3(this.matrix),r.x<0||r.x>1)switch(this.wrapS){case e:r.x-=Math.floor(r.x);break;case t:r.x=r.x<0?0:1;break;case n:Math.abs(Math.floor(r.x)%2)===1?r.x=Math.ceil(r.x)-r.x:r.x-=Math.floor(r.x)}if(r.y<0||r.y>1)switch(this.wrapT){case e:r.y-=Math.floor(r.y);break;case t:r.y=r.y<0?0:1;break;case n:Math.abs(Math.floor(r.y)%2)===1?r.y=Math.ceil(r.y)-r.y:r.y-=Math.floor(r.y)}return this.flipY&&(r.y=1-r.y),r}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};or.DEFAULT_IMAGE=null,or.DEFAULT_MAPPING=300,or.DEFAULT_ANISOTROPY=1;var sr=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=.01,o=.1,s=e.elements,c=s[0],l=s[4],u=s[8],d=s[1],f=s[5],p=s[9],m=s[2],h=s[6],g=s[10];if(Math.abs(l-d)<a&&Math.abs(u-m)<a&&Math.abs(p-h)<a){if(Math.abs(l+d)<o&&Math.abs(u+m)<o&&Math.abs(p+h)<o&&Math.abs(c+f+g-3)<o)return this.set(1,0,0,0),this;t=Math.PI;let e=(c+1)/2,s=(f+1)/2,_=(g+1)/2,v=(l+d)/4,y=(u+m)/4,b=(p+h)/4;return e>s&&e>_?e<a?(n=0,i=r=.707106781):(n=Math.sqrt(e),r=v/n,i=y/n):s>_?s<a?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(s),n=v/r,i=b/r):_<a?(r=n=.707106781,i=0):(i=Math.sqrt(_),n=y/i,r=b/i),this.set(n,r,i,t),this}let _=Math.sqrt((h-p)*(h-p)+(u-m)*(u-m)+(d-l)*(d-l));return Math.abs(_)<.001&&(_=1),this.x=(h-p)/_,this.y=(u-m)/_,this.z=(d-l)/_,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ln(this.x,e.x,t.x),this.y=ln(this.y,e.y,t.y),this.z=ln(this.z,e.z,t.z),this.w=ln(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ln(this.x,e,t),this.y=ln(this.y,e,t),this.z=ln(this.z,e,t),this.w=ln(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ln(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},cr=class extends rn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:o,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new sr(0,0,e,t),this.scissorTest=!1,this.viewport=new sr(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new or({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:o,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new nr(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},lr=class extends cr{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},ur=class extends or{constructor(e=null,n=1,i=1,a=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:n,height:i,depth:a},this.magFilter=r,this.minFilter=r,this.wrapR=t,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},dr=class extends or{constructor(e=null,n=1,i=1,a=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:n,height:i,depth:a},this.magFilter=r,this.minFilter=r,this.wrapR=t,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},fr=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/pr.setFromMatrixColumn(e,0).length(),i=1/pr.setFromMatrixColumn(e,1).length(),a=1/pr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(hr,e,gr)}lookAt(e,t,n){let r=this.elements;return yr.subVectors(e,t),yr.lengthSq()===0&&(yr.z=1),yr.normalize(),_r.crossVectors(n,yr),_r.lengthSq()===0&&(Math.abs(n.z)===1?yr.x+=1e-4:yr.z+=1e-4,yr.normalize(),_r.crossVectors(n,yr)),_r.normalize(),vr.crossVectors(yr,_r),r[0]=_r.x,r[4]=vr.x,r[8]=yr.x,r[1]=_r.y,r[5]=vr.y,r[9]=yr.y,r[2]=_r.z,r[6]=vr.z,r[10]=yr.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],ee=r[10],j=r[14],te=r[3],M=r[7],ne=r[11],N=r[15];return i[0]=a*x+o*T+s*k+c*te,i[4]=a*S+o*E+s*A+c*M,i[8]=a*C+o*D+s*ee+c*ne,i[12]=a*w+o*O+s*j+c*N,i[1]=l*x+u*T+d*k+f*te,i[5]=l*S+u*E+d*A+f*M,i[9]=l*C+u*D+d*ee+f*ne,i[13]=l*w+u*O+d*j+f*N,i[2]=p*x+m*T+h*k+g*te,i[6]=p*S+m*E+h*A+g*M,i[10]=p*C+m*D+h*ee+g*ne,i[14]=p*w+m*O+h*j+g*N,i[3]=_*x+v*T+y*k+b*te,i[7]=_*S+v*E+y*A+b*M,i[11]=_*C+v*D+y*ee+b*ne,i[15]=_*w+v*O+y*j+b*N,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,k=_*O-v*D+y*E+b*T-x*w+S*C;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/k;return e[0]=(o*O-s*D+c*E)*A,e[1]=(r*D-n*O-i*E)*A,e[2]=(m*S-h*x+g*b)*A,e[3]=(d*x-u*S-f*b)*A,e[4]=(s*T-a*O-c*w)*A,e[5]=(t*O-r*T+i*w)*A,e[6]=(h*y-p*S-g*v)*A,e[7]=(l*S-d*y+f*v)*A,e[8]=(a*D-o*T+c*C)*A,e[9]=(n*T-t*D-i*C)*A,e[10]=(p*x-m*y+g*_)*A,e[11]=(u*y-l*x-f*_)*A,e[12]=(o*w-a*E-s*C)*A,e[13]=(t*E-n*w+r*C)*A,e[14]=(m*v-p*b-h*_)*A,e[15]=(l*b-u*v+d*_)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=pr.set(r[0],r[1],r[2]).length(),o=pr.set(r[4],r[5],r[6]).length(),s=pr.set(r[8],r[9],r[10]).length();i<0&&(a=-a),mr.copy(this);let c=1/a,l=1/o,u=1/s;return mr.elements[0]*=c,mr.elements[1]*=c,mr.elements[2]*=c,mr.elements[4]*=l,mr.elements[5]*=l,mr.elements[6]*=l,mr.elements[8]*=u,mr.elements[9]*=u,mr.elements[10]*=u,t.setFromRotationMatrix(mr),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=vt,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=vt,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},pr=new z,mr=new fr,hr=new z(0,0,0),gr=new z(1,1,1),_r=new z,vr=new z,yr=new z,br=new fr,xr=new gn,Sr=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(ln(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-ln(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(ln(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-ln(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(ln(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-ln(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:L(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return br.makeRotationFromQuaternion(e),this.setFromRotationMatrix(br,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return xr.setFromEuler(this),this.setFromQuaternion(xr,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Sr.DEFAULT_ORDER=`XYZ`;var Cr=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},wr=0,Tr=new z,Er=new gn,ei=new fr,ti=new z,ni=new z,ri=new z,ii=new gn,ai=new z(1,0,0),oi=new z(0,1,0),si=new z(0,0,1),ci={type:`added`},li={type:`removed`},ui={type:`childadded`,child:null},di={type:`childremoved`,child:null},fi=class e extends rn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:wr++}),this.uuid=cn(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new z,n=new Sr,r=new gn,i=new z(1,1,1);n._onChange(function(){r.setFromEuler(n,!1)}),r._onChange(function(){n.setFromQuaternion(r,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new fr},normalMatrix:{value:new yn}}),this.matrix=new fr,this.matrixWorld=new fr,this.matrixAutoUpdate=e.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Cr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Er.setFromAxisAngle(e,t),this.quaternion.multiply(Er),this}rotateOnWorldAxis(e,t){return Er.setFromAxisAngle(e,t),this.quaternion.premultiply(Er),this}rotateX(e){return this.rotateOnAxis(ai,e)}rotateY(e){return this.rotateOnAxis(oi,e)}rotateZ(e){return this.rotateOnAxis(si,e)}translateOnAxis(e,t){return Tr.copy(e).applyQuaternion(this.quaternion),this.position.add(Tr.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(ai,e)}translateY(e){return this.translateOnAxis(oi,e)}translateZ(e){return this.translateOnAxis(si,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ei.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ti.copy(e):ti.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),ni.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ei.lookAt(ni,ti,this.up):ei.lookAt(ti,ni,this.up),this.quaternion.setFromRotationMatrix(ei),r&&(ei.extractRotation(r.matrixWorld),Er.setFromRotationMatrix(ei),this.quaternion.premultiply(Er.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?(Et(`Object3D.add: object can't be added as a child of itself.`,e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(ci),ui.child=e,this.dispatchEvent(ui),ui.child=null):Et(`Object3D.add: object not an instance of THREE.Object3D.`,e),this)}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(li),di.child=e,this.dispatchEvent(di),di.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ei.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ei.multiply(e.parent.matrixWorld)),e.applyMatrix4(ei),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(ci),ui.child=e,this.dispatchEvent(ui),ui.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ni,e,ri),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ni,ii,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}};fi.DEFAULT_UP=new z(0,1,0),fi.DEFAULT_MATRIX_AUTO_UPDATE=!0,fi.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var pi=class extends fi{constructor(){super(),this.isGroup=!0,this.type=`Group`}},mi={type:`move`},hi=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new pi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new pi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new pi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new z,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n))!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this}));o!==null&&((r=t.getPose(e.targetRaySpace,n))===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(mi)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new pi;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},gi={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},_i={h:0,s:0,l:0},vi={h:0,s:0,l:0};function yi(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var B=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let t=e;t&&t.isColor?this.copy(t):typeof t==`number`?this.setHex(t):typeof t==`string`&&this.setStyle(t)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=ft){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Cn.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=Cn.workingColorSpace){return this.r=e,this.g=t,this.b=n,Cn.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=Cn.workingColorSpace){if(e=un(e,1),t=ln(t,0,1),n=ln(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=yi(i,r,e+1/3),this.g=yi(i,r,e),this.b=yi(i,r,e-1/3)}return Cn.colorSpaceToWorking(this,r),this}setStyle(e,t=ft){function n(t){t!==void 0&&parseFloat(t)<1&&L(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:L(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);L(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=ft){let n=gi[e.toLowerCase()];return n===void 0?L(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=wn(e.r),this.g=wn(e.g),this.b=wn(e.b),this}copyLinearToSRGB(e){return this.r=Tn(e.r),this.g=Tn(e.g),this.b=Tn(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=ft){return Cn.workingToColorSpace(bi.copy(this),e),Math.round(ln(bi.r*255,0,255))*65536+Math.round(ln(bi.g*255,0,255))*256+Math.round(ln(bi.b*255,0,255))}getHexString(e=ft){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Cn.workingColorSpace){Cn.workingToColorSpace(bi.copy(this),t);let n=bi.r,r=bi.g,i=bi.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)c=s=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=Cn.workingColorSpace){return Cn.workingToColorSpace(bi.copy(this),t),e.r=bi.r,e.g=bi.g,e.b=bi.b,e}getStyle(e=ft){Cn.workingToColorSpace(bi.copy(this),e);let t=bi.r,n=bi.g,r=bi.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(_i),this.setHSL(_i.h+e,_i.s+t,_i.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(_i),e.getHSL(vi);let n=dn(_i.h,vi.h,t),r=dn(_i.s,vi.s,t),i=dn(_i.l,vi.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},bi=new B;B.NAMES=gi;var xi=class e{constructor(e,t=1,n=1e3){this.isFog=!0,this.name=``,this.color=new B(e),this.near=t,this.far=n}clone(){return new e(this.color,this.near,this.far)}toJSON(){return{type:`Fog`,name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Si=class extends fi{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Sr,this.environmentIntensity=1,this.environmentRotation=new Sr,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Ci=new z,wi=new z,Ti=new z,Ei=new z,ea=new z,ta=new z,na=new z,ra=new z,ia=new z,aa=new z,oa=new sr,sa=new sr,ca=new sr,la=class e{constructor(e=new z,t=new z,n=new z){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),Ci.subVectors(e,t),r.cross(Ci);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){Ci.subVectors(r,t),wi.subVectors(n,t),Ti.subVectors(e,t);let a=Ci.dot(Ci),o=Ci.dot(wi),s=Ci.dot(Ti),c=wi.dot(wi),l=wi.dot(Ti),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,Ei)!==null&&Ei.x>=0&&Ei.y>=0&&Ei.x+Ei.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,Ei)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,Ei.x),s.addScaledVector(a,Ei.y),s.addScaledVector(o,Ei.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return oa.setScalar(0),sa.setScalar(0),ca.setScalar(0),oa.fromBufferAttribute(e,t),sa.fromBufferAttribute(e,n),ca.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(oa,i.x),a.addScaledVector(sa,i.y),a.addScaledVector(ca,i.z),a}static isFrontFacing(e,t,n,r){return Ci.subVectors(n,t),wi.subVectors(e,t),Ci.cross(wi).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ci.subVectors(this.c,this.b),wi.subVectors(this.a,this.b),Ci.cross(wi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;ea.subVectors(r,n),ta.subVectors(i,n),ra.subVectors(e,n);let s=ea.dot(ra),c=ta.dot(ra);if(s<=0&&c<=0)return t.copy(n);ia.subVectors(e,r);let l=ea.dot(ia),u=ta.dot(ia);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(ea,a);aa.subVectors(e,i);let f=ea.dot(aa),p=ta.dot(aa);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(ta,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return na.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(na,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(ea,a).addScaledVector(ta,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},ua=class{constructor(e=new z(1/0,1/0,1/0),t=new z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(fa.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(fa.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=fa.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,fa):fa.fromBufferAttribute(r,t),fa.applyMatrix4(e.matrixWorld),this.expandByPoint(fa);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),pa.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),pa.copy(e.boundingBox)),pa.applyMatrix4(e.matrixWorld),this.union(pa)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,fa),fa.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ba),xa.subVectors(this.max,ba),ma.subVectors(e.a,ba),ha.subVectors(e.b,ba),ga.subVectors(e.c,ba),_a.subVectors(ha,ma),va.subVectors(ga,ha),ya.subVectors(ma,ga);let t=[0,-_a.z,_a.y,0,-va.z,va.y,0,-ya.z,ya.y,_a.z,0,-_a.x,va.z,0,-va.x,ya.z,0,-ya.x,-_a.y,_a.x,0,-va.y,va.x,0,-ya.y,ya.x,0];return!wa(t,ma,ha,ga,xa)||(t=[1,0,0,0,1,0,0,0,1],!wa(t,ma,ha,ga,xa))?!1:(Sa.crossVectors(_a,va),t=[Sa.x,Sa.y,Sa.z],wa(t,ma,ha,ga,xa))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,fa).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(fa).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(da[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),da[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),da[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),da[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),da[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),da[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),da[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),da[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(da)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},da=[new z,new z,new z,new z,new z,new z,new z,new z],fa=new z,pa=new ua,ma=new z,ha=new z,ga=new z,_a=new z,va=new z,ya=new z,ba=new z,xa=new z,Sa=new z,Ca=new z;function wa(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){Ca.fromArray(e,a);let o=i.x*Math.abs(Ca.x)+i.y*Math.abs(Ca.y)+i.z*Math.abs(Ca.z),s=t.dot(Ca),c=n.dot(Ca),l=r.dot(Ca);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var Ta=new z,Ea=new R,eo=0,to=class extends rn{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:eo++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=_t,this.updateRanges=[],this.gpuType=h,this.version=0,this._normalizationScale=e===void 0?void 0:pn(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Ea.fromBufferAttribute(this,t),Ea.applyMatrix3(e),this.setXY(t,Ea.x,Ea.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Ta.fromBufferAttribute(this,t),Ta.applyMatrix3(e),this.setXYZ(t,Ta.x,Ta.y,Ta.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Ta.fromBufferAttribute(this,t),Ta.applyMatrix4(e),this.setXYZ(t,Ta.x,Ta.y,Ta.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Ta.fromBufferAttribute(this,t),Ta.applyNormalMatrix(e),this.setXYZ(t,Ta.x,Ta.y,Ta.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Ta.fromBufferAttribute(this,t),Ta.transformDirection(e),this.setXYZ(t,Ta.x,Ta.y,Ta.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?mn(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?hn(e,this.array):Math.round(e*t)}},no=class extends to{constructor(e,t,n){super(new Uint16Array(e),t,n)}},ro=class extends to{constructor(e,t,n){super(new Uint32Array(e),t,n)}},io=class extends to{constructor(e,t,n){super(new Float32Array(e),t,n)}},ao=new ua,oo=new z,so=new z,co=class{constructor(e=new z,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?ao.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;oo.subVectors(e,this.center);let t=oo.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(oo,n/e),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(so.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(oo.copy(e.center).add(so)),this.expandByPoint(oo.copy(e.center).sub(so))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},lo=0,uo=new fr,fo=new fi,po=new z,mo=new ua,ho=new ua,go=new z,_o=class e extends rn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:lo++}),this.uuid=cn(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(yt(e)?ro:no)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new yn().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return uo.makeRotationFromQuaternion(e),this.applyMatrix4(uo),this}rotateX(e){return uo.makeRotationX(e),this.applyMatrix4(uo),this}rotateY(e){return uo.makeRotationY(e),this.applyMatrix4(uo),this}rotateZ(e){return uo.makeRotationZ(e),this.applyMatrix4(uo),this}translate(e,t,n){return uo.makeTranslation(e,t,n),this.applyMatrix4(uo),this}scale(e,t,n){return uo.makeScale(e,t,n),this.applyMatrix4(uo),this}lookAt(e){return fo.lookAt(e),fo.updateMatrix(),this.applyMatrix4(fo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(po).negate(),this.translate(po.x,po.y,po.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new io(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&L(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ua);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)Et(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new z(-1/0,-1/0,-1/0),new z(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];mo.setFromBufferAttribute(n),this.morphTargetsRelative?(go.addVectors(this.boundingBox.min,mo.min),this.boundingBox.expandByPoint(go),go.addVectors(this.boundingBox.max,mo.max),this.boundingBox.expandByPoint(go)):(this.boundingBox.expandByPoint(mo.min),this.boundingBox.expandByPoint(mo.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Et(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new co);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)Et(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new z,1/0);else if(e){let n=this.boundingSphere.center;if(mo.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];ho.setFromBufferAttribute(n),this.morphTargetsRelative?(go.addVectors(mo.min,ho.min),mo.expandByPoint(go),go.addVectors(mo.max,ho.max),mo.expandByPoint(go)):(mo.expandByPoint(ho.min),mo.expandByPoint(ho.max))}mo.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)go.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(go));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)go.fromBufferAttribute(a,t),o&&(po.fromBufferAttribute(e,t),go.add(po)),r=Math.max(r,n.distanceToSquared(go))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&Et(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Et(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new to(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new z,s[e]=new z;let l=new z,u=new z,d=new z,f=new R,p=new R,m=new R,h=new z,g=new z;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=r+i;t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new z,b=new z,x=new z,S=new z;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new to(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new z,i=new z,a=new z,o=new z,s=new z,c=new z,l=new z,u=new z;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)go.fromBufferAttribute(e,t),go.normalize(),e.setXYZ(t,go.x,go.y,go.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new to(a,r,i)}if(this.index===null)return L(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},vo=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e===void 0?0:e.length/t,this.usage=_t,this.updateRanges=[],this.version=0,this.uuid=cn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,i=this.stride;r<i;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=yo(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),r=new this.constructor(n,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=yo(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function yo(e){return e.buffer._uuid===void 0&&(e.buffer._uuid=cn()),e.byteOffset===0&&e.byteLength===e.buffer.byteLength?e.buffer._uuid:e.buffer._uuid+`:`+e.byteOffset+`:`+e.byteLength}var bo=new z,xo=class e{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name=``,this.data=e,this.itemSize=t,this.offset=n,this.normalized=r,this._normalizationScale=e===void 0?void 0:pn(e.array)}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)bo.fromBufferAttribute(this,t),bo.applyMatrix4(e),this.setXYZ(t,bo.x,bo.y,bo.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)bo.fromBufferAttribute(this,t),bo.applyNormalMatrix(e),this.setXYZ(t,bo.x,bo.y,bo.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)bo.fromBufferAttribute(this,t),bo.transformDirection(e),this.setXYZ(t,bo.x,bo.y,bo.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=i,this}clone(t){if(t===void 0){wt(`InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return new to(new this.array.constructor(e),this.itemSize,this.normalized)}return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new e(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){wt(`InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t===void 0?mn(e,this.data.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?hn(e,this.data.array):Math.round(e*t)}},So=new z,Co=new z,wo=new yn,To=class{constructor(e=new z(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=So.subVectors(n,t).cross(Co.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(So),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||wo.getNormalMatrix(e),r=this.coplanarPoint(So).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Eo=0,es=class extends rn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Eo++}),this.uuid=cn(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new B(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=gt,this.stencilZFail=gt,this.stencilZPass=gt,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){L(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?L(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new B().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new To().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new R().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new R().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},ts=class extends es{constructor(e){super(),this.isSpriteMaterial=!0,this.type=`SpriteMaterial`,this.color=new B(0xffffff),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},ns,rs=new z,is=new z,as=new z,os=new R,ss=new R,cs=new fr,ls=new z,us=new z,ds=new z,fs=new R,ps=new R,ms=new R,hs=class extends fi{constructor(e=new ts){if(super(),this.isSprite=!0,this.type=`Sprite`,ns===void 0){ns=new _o;let e=new vo(new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),5);ns.setIndex([0,1,2,0,2,3]),ns.setAttribute(`position`,new xo(e,3,0,!1)),ns.setAttribute(`uv`,new xo(e,2,3,!1))}this.geometry=ns,this.material=e,this.center=new R(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&Et(`Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.`),is.setFromMatrixScale(this.matrixWorld),cs.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),as.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&is.multiplyScalar(-as.z);let n=this.material.rotation,r,i;n!==0&&(i=Math.cos(n),r=Math.sin(n));let a=this.center;gs(ls.set(-.5,-.5,0),as,a,is,r,i),gs(us.set(.5,-.5,0),as,a,is,r,i),gs(ds.set(.5,.5,0),as,a,is,r,i),fs.set(0,0),ps.set(1,0),ms.set(1,1);let o=e.ray.intersectTriangle(ls,us,ds,!1,rs);if(o===null&&(gs(us.set(-.5,.5,0),as,a,is,r,i),ps.set(0,1),(o=e.ray.intersectTriangle(ls,ds,us,!1,rs))===null))return;let s=e.ray.origin.distanceTo(rs);s<e.near||s>e.far||t.push({distance:s,point:rs.clone(),uv:la.getInterpolation(rs,ls,us,ds,fs,ps,ms,new R),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t}};function gs(e,t,n,r,i,a){os.subVectors(e,n).addScalar(.5).multiply(r),i===void 0?ss.copy(os):(ss.x=a*os.x-i*os.y,ss.y=i*os.x+a*os.y),e.copy(t),e.x+=ss.x,e.y+=ss.y,e.applyMatrix4(cs)}var _s=new z,vs=new z,ys=new z,bs=new z,xs=class{constructor(e=new z,t=new z(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,_s)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=_s.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(_s.copy(this.origin).addScaledVector(this.direction,t),_s.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){vs.copy(e).add(t).multiplyScalar(.5),ys.copy(t).sub(e).normalize(),bs.copy(this.origin).sub(vs);let i=e.distanceTo(t)*.5,a=-this.direction.dot(ys),o=bs.dot(this.direction),s=-bs.dot(ys),c=bs.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(vs).addScaledVector(ys,d),f}intersectSphere(e,t){if(e.radius<0)return null;_s.subVectors(e.center,this.origin);let n=_s.dot(this.direction),r=_s.dot(_s)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,_s)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,k,A,ee,j,te;if(y>=b&&y>=x?(w=s,D=u,A=p,te=g,s>=0?(S=c,C=l,T=d,E=f,O=m,k=h,ee=_,j=v):(S=l,C=c,T=f,E=d,O=h,k=m,ee=v,j=_)):b>=x?(w=c,D=d,A=m,te=_,c>=0?(S=l,C=s,T=f,E=u,O=h,k=p,ee=v,j=g):(S=s,C=l,T=u,E=f,O=p,k=h,ee=g,j=v)):(w=l,D=f,A=h,te=v,l>=0?(S=s,C=c,T=u,E=d,O=p,k=m,ee=g,j=_):(S=c,C=s,T=d,E=u,O=m,k=p,ee=_,j=g)),w===0)return null;let M=S/w,ne=C/w,N=1/w,re=T-M*D,P=E-ne*D,ie=O-M*A,ae=k-ne*A,oe=ee-M*te,se=j-ne*te,ce=oe*ae-se*ie,le=re*se-P*oe,ue=ie*P-ae*re;if(r){if(ce<0||le<0||ue<0)return null}else if((ce<0||le<0||ue<0)&&(ce>0||le>0||ue>0))return null;let de=ce+le+ue;if(de===0)return null;let fe=N*(ce*D+le*A+ue*te);return(de>0?fe<0:fe>0)?null:this.at(fe/de,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ss=class extends es{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new B(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Sr,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Cs=new fr,ws=new xs,Ts=new co,Es=new z,ec=new z,tc=new z,nc=new z,rc=new z,ic=new z,ac=new z,oc=new z,V=class extends fi{constructor(e=new _o,t=new Ss){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,i=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(i&&o){ic.set(0,0,0);for(let n=0,r=i.length;n<r;n++){let r=o[n],s=i[n];r!==0&&(rc.fromBufferAttribute(s,e),a?ic.addScaledVector(rc,r):ic.addScaledVector(rc.sub(t),r))}t.add(ic)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ts.copy(n.boundingSphere),Ts.applyMatrix4(i),ws.copy(e.ray).recast(e.near),Ts.containsPoint(ws.origin)===!1&&(ws.intersectSphere(Ts,Es)===null||ws.origin.distanceToSquared(Es)>(e.far-e.near)**2)||(Cs.copy(i).invert(),ws.copy(e.ray).applyMatrix4(Cs),(n.boundingBox===null||ws.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,ws)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);(r=cc(this,p,e,n,c,l,u,a,d,f))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);(r=cc(this,a,e,n,c,l,u,i,s,f))&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;(r=cc(this,p,e,n,c,l,u,a,s,d))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;(r=cc(this,a,e,n,c,l,u,i,o,d))&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function sc(e,t,n,r,i,a,o,s){if((t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s))===null)return null;oc.copy(s),oc.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(oc);return c<n.near||c>n.far?null:{distance:c,point:oc.clone(),object:e}}function cc(e,t,n,r,i,a,o,s,c,l){e.getVertexPosition(s,ec),e.getVertexPosition(c,tc),e.getVertexPosition(l,nc);let u=sc(e,t,n,r,ec,tc,nc,ac);if(u){let e=new z;la.getBarycoord(ac,ec,tc,nc,e),i&&(u.uv=la.getInterpolatedAttribute(i,s,c,l,e,new R)),a&&(u.uv1=la.getInterpolatedAttribute(a,s,c,l,e,new R)),o&&(u.normal=la.getInterpolatedAttribute(o,s,c,l,e,new z),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let t={a:s,b:c,c:l,normal:new z,materialIndex:0};la.getNormal(ec,tc,nc,t.normal),u.face=t,u.barycoord=e}return u}var lc=class extends or{constructor(e=null,t=1,n=1,i,a,o,s,c,l=r,u=r,d,f){super(null,o,s,c,l,u,i,a,d,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},uc=new co,dc=new R(.5,.5),fc=new z,pc=class{constructor(e=new To,t=new To,n=new To,r=new To,i=new To,a=new To){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=vt,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),uc.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),uc.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(uc)}intersectsSprite(e){return uc.center.set(0,0,0),uc.radius=.7071067811865476+dc.distanceTo(e.center),uc.applyMatrix4(e.matrixWorld),this.intersectsSphere(uc)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(fc.x=r.normal.x>0?e.max.x:e.min.x,fc.y=r.normal.y>0?e.max.y:e.min.y,fc.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(fc)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},mc=new fr,hc=class e{constructor(){this.coordinateSystem=vt,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];mc.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new pc),n[e].setFromProjectionMatrix(mc,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new pc),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},gc=class extends es{constructor(e){super(),this.isPointsMaterial=!0,this.type=`PointsMaterial`,this.color=new B(0xffffff),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},_c=new fr,vc=new xs,yc=new co,bc=new z,xc=class extends fi{constructor(e=new _o,t=new gc){super(),this.isPoints=!0,this.type=`Points`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),yc.copy(n.boundingSphere),yc.applyMatrix4(r),yc.radius+=i,e.ray.intersectsSphere(yc)===!1)return;_c.copy(r).invert(),vc.copy(e.ray).applyMatrix4(_c);let o=i/((this.scale.x+this.scale.y+this.scale.z)/3),s=o*o,c=n.index,l=n.attributes.position;if(c!==null){let n=Math.max(0,a.start),i=Math.min(c.count,a.start+a.count);for(let a=n,o=i;a<o;a++){let n=c.getX(a);bc.fromBufferAttribute(l,n),Sc(bc,n,s,r,e,t,this)}}else{let n=Math.max(0,a.start),i=Math.min(l.count,a.start+a.count);for(let a=n,o=i;a<o;a++)bc.fromBufferAttribute(l,a),Sc(bc,a,s,r,e,t,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function Sc(e,t,n,r,i,a,o){let s=vc.distanceSqToPoint(e);if(s<n){let n=new z;vc.closestPointToPoint(e,n),n.applyMatrix4(r);let c=i.ray.origin.distanceTo(n);if(c<i.near||c>i.far)return;a.push({distance:c,distanceToRay:Math.sqrt(s),point:n,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var Cc=class extends or{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},wc=class extends or{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Tc=class extends or{constructor(e,t,n=m,i,a,o,s=r,c=r,l,u=T,d=1){if(u!==1026&&u!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:d},i,a,o,s,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new nr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Ec=class extends Tc{constructor(e,t=m,n=301,i,a,o=r,s=r,c,l=T){let u={width:e,height:e,depth:1},d=[u,u,u,u,u,u];super(e,e,t,n,i,a,o,s,c,l),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},el=class extends or{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},tl=class e extends _o{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new io(c,3)),this.setAttribute(`normal`,new io(l,3)),this.setAttribute(`uv`,new io(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new z;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},nl=class e extends _o{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type=`CircleGeometry`,this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let i=[],a=[],o=[],s=[],c=new z,l=new R;a.push(0,0,0),o.push(0,0,1),s.push(.5,.5);for(let i=0,u=3;i<=t;i++,u+=3){let d=n+i/t*r;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),l.x=(a[u]/e+1)/2,l.y=(a[u+1]/e+1)/2,s.push(l.x,l.y)}for(let e=1;e<=t;e++)i.push(e,e+1,0);this.setIndex(i),this.setAttribute(`position`,new io(a,3)),this.setAttribute(`normal`,new io(o,3)),this.setAttribute(`uv`,new io(s,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.segments,t.thetaStart,t.thetaLength)}},rl=class e extends _o{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;(function(){let a=new z,_=new z,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v})(),a===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(l),this.setAttribute(`position`,new io(u,3)),this.setAttribute(`normal`,new io(d,3)),this.setAttribute(`uv`,new io(f,2));function _(n){let i=p,a=new R,m=new z,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},il=class{constructor(){this.type=`Curve`,this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){L(`Curve: .getPoint() not implemented.`)}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),i=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),i+=n.distanceTo(r),t.push(i),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,i=n.length,a;a=t||e*n[i-1];let o=0,s=i-1,c;for(;o<=s;)if(r=Math.floor(o+(s-o)/2),(c=n[r]-a)<0)o=r+1;else if(c>0)s=r-1;else{s=r;break}if(r=s,n[r]===a)return r/(i-1);let l=n[r],u=n[r+1]-l,d=(a-l)/u;return(r+d)/(i-1)}getTangent(e,t){let n=1e-4,r=e-n,i=e+n;r<0&&(r=0),i>1&&(i=1);let a=this.getPoint(r),o=this.getPoint(i),s=t||(a.isVector2?new R:new z);return s.copy(o).sub(a).normalize(),s}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new z,r=[],i=[],a=[],o=new z,s=new fr;for(let t=0;t<=e;t++){let n=t/e;r[t]=this.getTangentAt(n,new z)}i[0]=new z,a[0]=new z;let c=Number.MAX_VALUE,l=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);l<=c&&(c=l,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),i[0].crossVectors(r[0],o),a[0].crossVectors(r[0],i[0]);for(let t=1;t<=e;t++){if(i[t]=i[t-1].clone(),a[t]=a[t-1].clone(),o.crossVectors(r[t-1],r[t]),o.length()>2**-52){o.normalize();let e=Math.acos(ln(r[t-1].dot(r[t]),-1,1));i[t].applyMatrix4(s.makeRotationAxis(o,e))}a[t].crossVectors(r[t],i[t])}if(t===!0){let t=Math.acos(ln(i[0].dot(i[e]),-1,1));t/=e,r[0].dot(o.crossVectors(i[0],i[e]))>0&&(t=-t);for(let n=1;n<=e;n++)i[n].applyMatrix4(s.makeRotationAxis(r[n],t*n)),a[n].crossVectors(r[n],i[n])}return{tangents:r,normals:i,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:`Curve`,generator:`Curve.toJSON`}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},al=class extends il{constructor(e=0,t=0,n=1,r=1,i=0,a=Math.PI*2,o=!1,s=0){super(),this.isEllipseCurve=!0,this.type=`EllipseCurve`,this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=i,this.aEndAngle=a,this.aClockwise=o,this.aRotation=s}getPoint(e,t=new R){let n=t,r=Math.PI*2,i=this.aEndAngle-this.aStartAngle,a=Math.abs(i)<2**-52;for(;i<0;)i+=r;for(;i>r;)i-=r;i<2**-52&&(i=a?0:r),this.aClockwise===!0&&!a&&(i===r?i=-r:i-=r);let o=this.aStartAngle+e*i,s=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let e=Math.cos(this.aRotation),t=Math.sin(this.aRotation),n=s-this.aX,r=c-this.aY;s=n*e-r*t+this.aX,c=n*t+r*e+this.aY}return n.set(s,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},ol=class extends al{constructor(e,t,n,r,i,a){super(e,t,n,n,r,i,a),this.isArcCurve=!0,this.type=`ArcCurve`}};function sl(){let e=0,t=0,n=0,r=0;function i(i,a,o,s){e=i,t=o,n=-3*i+3*a-2*o-s,r=2*i-2*a+o+s}return{initCatmullRom:function(e,t,n,r,a){i(t,n,a*(n-e),a*(r-t))},initNonuniformCatmullRom:function(e,t,n,r,a,o,s){let c=(t-e)/a-(n-e)/(a+o)+(n-t)/o,l=(n-t)/o-(r-t)/(o+s)+(r-n)/s;c*=o,l*=o,i(t,n,c,l)},calc:function(i){let a=i*i,o=a*i;return e+t*i+n*a+r*o}}}var cl=new z,ll=new z,ul=new sl,dl=new sl,fl=new sl,pl=class extends il{constructor(e=[],t=!1,n=`centripetal`,r=.5){super(),this.isCatmullRomCurve3=!0,this.type=`CatmullRomCurve3`,this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new z){let n=t,r=this.points,i=r.length,a=(i-+!this.closed)*e,o=Math.floor(a),s=a-o,c,l;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/i)+1)*i:s===0&&o===i-1&&(o=i-2,s=1),this.closed||o>0?c=r[(o-1)%i]:(ll.subVectors(r[0],r[1]).add(r[0]),c=ll);let u=r[o%i],d=r[(o+1)%i];if(this.closed||o+2<i?l=r[(o+2)%i]:(cl.subVectors(r[i-1],r[i-2]).add(r[i-1]),l=cl),this.curveType===`centripetal`||this.curveType===`chordal`){let e=this.curveType===`chordal`?.5:.25,t=c.distanceToSquared(u)**+e,n=u.distanceToSquared(d)**+e,r=d.distanceToSquared(l)**+e;n<1e-4&&(n=1),t<1e-4&&(t=n),r<1e-4&&(r=n),ul.initNonuniformCatmullRom(c.x,u.x,d.x,l.x,t,n,r),dl.initNonuniformCatmullRom(c.y,u.y,d.y,l.y,t,n,r),fl.initNonuniformCatmullRom(c.z,u.z,d.z,l.z,t,n,r)}else this.curveType===`catmullrom`&&(ul.initCatmullRom(c.x,u.x,d.x,l.x,this.tension),dl.initCatmullRom(c.y,u.y,d.y,l.y,this.tension),fl.initCatmullRom(c.z,u.z,d.z,l.z,this.tension));return n.set(ul.calc(s),dl.calc(s),fl.calc(s)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new z().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function ml(e,t,n,r,i){let a=(r-t)*.5,o=(i-n)*.5,s=e*e,c=e*s;return(2*n-2*r+a+o)*c+(-3*n+3*r-2*a-o)*s+a*e+n}function hl(e,t,n,r){return function(e,t){let n=1-e;return n*n*t}(e,t)+function(e,t){return 2*(1-e)*e*t}(e,n)+function(e,t){return e*e*t}(e,r)}function gl(e,t,n,r,i){return function(e,t){let n=1-e;return n*n*n*t}(e,t)+function(e,t){let n=1-e;return 3*n*n*e*t}(e,n)+function(e,t){return 3*(1-e)*e*e*t}(e,r)+function(e,t){return e*e*e*t}(e,i)}var _l=class extends il{constructor(e=new R,t=new R,n=new R,r=new R){super(),this.isCubicBezierCurve=!0,this.type=`CubicBezierCurve`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new R){let n=t,r=this.v0,i=this.v1,a=this.v2,o=this.v3;return n.set(gl(e,r.x,i.x,a.x,o.x),gl(e,r.y,i.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},vl=class extends il{constructor(e=new z,t=new z,n=new z,r=new z){super(),this.isCubicBezierCurve3=!0,this.type=`CubicBezierCurve3`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new z){let n=t,r=this.v0,i=this.v1,a=this.v2,o=this.v3;return n.set(gl(e,r.x,i.x,a.x,o.x),gl(e,r.y,i.y,a.y,o.y),gl(e,r.z,i.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},yl=class extends il{constructor(e=new R,t=new R){super(),this.isLineCurve=!0,this.type=`LineCurve`,this.v1=e,this.v2=t}getPoint(e,t=new R){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new R){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},bl=class extends il{constructor(e=new z,t=new z){super(),this.isLineCurve3=!0,this.type=`LineCurve3`,this.v1=e,this.v2=t}getPoint(e,t=new z){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new z){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},xl=class extends il{constructor(e=new R,t=new R,n=new R){super(),this.isQuadraticBezierCurve=!0,this.type=`QuadraticBezierCurve`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new R){let n=t,r=this.v0,i=this.v1,a=this.v2;return n.set(hl(e,r.x,i.x,a.x),hl(e,r.y,i.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Sl=class extends il{constructor(e=new z,t=new z,n=new z){super(),this.isQuadraticBezierCurve3=!0,this.type=`QuadraticBezierCurve3`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new z){let n=t,r=this.v0,i=this.v1,a=this.v2;return n.set(hl(e,r.x,i.x,a.x),hl(e,r.y,i.y,a.y),hl(e,r.z,i.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Cl=Object.freeze({__proto__:null,ArcCurve:ol,CatmullRomCurve3:pl,CubicBezierCurve:_l,CubicBezierCurve3:vl,EllipseCurve:al,LineCurve:yl,LineCurve3:bl,QuadraticBezierCurve:xl,QuadraticBezierCurve3:Sl,SplineCurve:class extends il{constructor(e=[]){super(),this.isSplineCurve=!0,this.type=`SplineCurve`,this.points=e}getPoint(e,t=new R){let n=t,r=this.points,i=(r.length-1)*e,a=Math.floor(i),o=i-a,s=r[a===0?a:a-1],c=r[a],l=r[a>r.length-2?r.length-1:a+1],u=r[a>r.length-3?r.length-1:a+2];return n.set(ml(o,s.x,c.x,l.x,u.x),ml(o,s.y,c.y,l.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new R().fromArray(n))}return this}}}),wl=class e extends _o{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new io(p,3)),this.setAttribute(`normal`,new io(m,3)),this.setAttribute(`uv`,new io(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},Tl=class e extends _o{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new z,d=new z,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new io(p,3)),this.setAttribute(`normal`,new io(m,3)),this.setAttribute(`uv`,new io(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},El=class e extends _o{constructor(e=1,t=.4,n=12,r=48,i=Math.PI*2,a=0,o=Math.PI*2){super(),this.type=`TorusGeometry`,this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:i,thetaStart:a,thetaLength:o},n=Math.floor(n),r=Math.floor(r);let s=[],c=[],l=[],u=[],d=new z,f=new z,p=new z;for(let s=0;s<=n;s++){let m=a+s/n*o;for(let a=0;a<=r;a++){let o=a/r*i;f.x=(e+t*Math.cos(m))*Math.cos(o),f.y=(e+t*Math.cos(m))*Math.sin(o),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),d.x=e*Math.cos(o),d.y=e*Math.sin(o),p.subVectors(f,d).normalize(),l.push(p.x,p.y,p.z),u.push(a/r),u.push(s/n)}}for(let e=1;e<=n;e++)for(let t=1;t<=r;t++){let n=(r+1)*e+t-1,i=(r+1)*(e-1)+t-1,a=(r+1)*(e-1)+t,o=(r+1)*e+t;s.push(n,i,o),s.push(i,a,o)}this.setIndex(s),this.setAttribute(`position`,new io(c,3)),this.setAttribute(`normal`,new io(l,3)),this.setAttribute(`uv`,new io(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}},eu=class e extends _o{constructor(e=new Sl(new z(-1,-1,0),new z(-1,1,0),new z(1,1,0)),t=64,n=1,r=8,i=!1){super(),this.type=`TubeGeometry`,this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:r,closed:i};let a=e.computeFrenetFrames(t,i);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new z,s=new z,c=new R,l=new z,u=[],d=[],f=[],p=[];(function(){for(let e=0;e<t;e++)m(e);m(i===!1?t:0),function(){for(let e=0;e<=t;e++)for(let n=0;n<=r;n++)c.x=e/t,c.y=n/r,f.push(c.x,c.y)}(),h()})(),this.setIndex(p),this.setAttribute(`position`,new io(u,3)),this.setAttribute(`normal`,new io(d,3)),this.setAttribute(`uv`,new io(f,2));function m(i){l=e.getPointAt(i/t,l);let c=a.normals[i],f=a.binormals[i];for(let e=0;e<=r;e++){let t=e/r*Math.PI*2,i=Math.sin(t),a=-Math.cos(t);s.x=a*c.x+i*f.x,s.y=a*c.y+i*f.y,s.z=a*c.z+i*f.z,s.normalize(),d.push(s.x,s.y,s.z),o.x=l.x+n*s.x,o.y=l.y+n*s.y,o.z=l.z+n*s.z,u.push(o.x,o.y,o.z)}}function h(){for(let e=1;e<=t;e++)for(let t=1;t<=r;t++){let n=(r+1)*(e-1)+(t-1),i=(r+1)*e+(t-1),a=(r+1)*e+t,o=(r+1)*(e-1)+t;p.push(n,i,o),p.push(i,a,o)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(t){return new e(new Cl[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function tu(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(ru(i))i.isRenderTargetTexture?(L(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(ru(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function nu(e){let t={};for(let n=0;n<e.length;n++){let r=tu(e[n]);for(let e in r)t[e]=r[e]}return t}function ru(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function iu(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function au(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Cn.workingColorSpace}var ou={clone:tu,merge:nu},su=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,cu=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,lu=class extends es{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=su,this.fragmentShader=cu,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=tu(e.uniforms),this.uniformsGroups=iu(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new B().setHex(r.value);break;case`v2`:this.uniforms[n].value=new R().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new z().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new sr().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new yn().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new fr().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},uu=class extends lu{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},H=class extends es{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type=`MeshStandardMaterial`,this.defines={STANDARD:``},this.color=new B(0xffffff),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new B(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new R(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Sr,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:``},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},du=class extends H{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:``,PHYSICAL:``},this.type=`MeshPhysicalMaterial`,this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new R(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return ln(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new B(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new B(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new B(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return en(`MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".`),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){en(`MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".`),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:``,PHYSICAL:``},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},fu=class extends es{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=dt,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},pu=class extends es{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function mu(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function hu(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var gu=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],(i=t[n-1])===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},_u=class extends gu{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:lt,endingEnd:lt}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case ut:i=e,o=2*t-n;break;case I:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case ut:a=e,s=2*n-t;break;case I:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},vu=class extends gu{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},yu=class extends gu{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},bu=class extends gu{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=Cu(n,t,g,y,r);i[p]=xu(x,o,_,b,m)}return i}};function xu(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function Su(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function Cu(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=xu(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=Su(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var wu=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=mu(t,this.TimeBufferType),this.values=mu(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:mu(e.times,Array),values:mu(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),hu(e.settings)&&(n.settings={inTangents:mu(e.settings.inTangents,Array),outTangents:mu(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new yu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new vu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new _u(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new bu(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case ot:t=this.InterpolantFactoryMethodDiscrete;break;case st:t=this.InterpolantFactoryMethodLinear;break;case F:t=this.InterpolantFactoryMethodSmooth;break;case ct:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return L(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ot;case this.InterpolantFactoryMethodLinear:return st;case this.InterpolantFactoryMethodSmooth:return F;case this.InterpolantFactoryMethodBezier:return ct}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;hu(this.settings)&&(Tu(this.settings.inTangents,e),Tu(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;hu(this.settings)&&(Eu(this.settings.inTangents,e),Eu(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Et(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(Et(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){Et(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){Et(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&bt(r))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){Et(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===F,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,hu(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function Tu(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function Eu(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}wu.prototype.ValueTypeName=``,wu.prototype.TimeBufferType=Float32Array,wu.prototype.ValueBufferType=Float32Array,wu.prototype.DefaultInterpolation=st;var ed=class extends wu{constructor(e,t,n){super(e,t,n)}};ed.prototype.ValueTypeName=`bool`,ed.prototype.ValueBufferType=Array,ed.prototype.DefaultInterpolation=ot,ed.prototype.InterpolantFactoryMethodLinear=void 0,ed.prototype.InterpolantFactoryMethodSmooth=void 0;var td=class extends wu{constructor(e,t,n,r){super(e,t,n,r)}};td.prototype.ValueTypeName=`color`;var nd=class extends wu{constructor(e,t,n,r){super(e,t,n,r)}};nd.prototype.ValueTypeName=`number`;var rd=class extends gu{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)gn.slerpFlat(i,0,a,c-o,a,c,s);return i}},id=class extends wu{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new rd(this.times,this.values,this.getValueSize(),e)}};id.prototype.ValueTypeName=`quaternion`,id.prototype.InterpolantFactoryMethodSmooth=void 0;var ad=class extends wu{constructor(e,t,n){super(e,t,n)}};ad.prototype.ValueTypeName=`string`,ad.prototype.ValueBufferType=Array,ad.prototype.DefaultInterpolation=ot,ad.prototype.InterpolantFactoryMethodLinear=void 0,ad.prototype.InterpolantFactoryMethodSmooth=void 0;var od=class extends wu{constructor(e,t,n,r){super(e,t,n,r)}};od.prototype.ValueTypeName=`vector`;var sd=class extends fi{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new B(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},cd=class extends sd{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type=`HemisphereLight`,this.position.copy(fi.DEFAULT_UP),this.updateMatrix(),this.groundColor=new B(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},ld=new fr,ud=new z,dd=new z,fd=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new R(512,512),this.mapType=l,this.map=null,this.mapPass=null,this.matrix=new fr,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new pc,this._frameExtents=new R(1,1),this._viewportCount=1,this._viewports=[new sr(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;ud.setFromMatrixPosition(e.matrixWorld),t.position.copy(ud),dd.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(dd),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){ld.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(ld,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(ld)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},pd=new z,md=new gn,hd=new z,gd=class extends fi{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new fr,this.projectionMatrix=new fr,this.projectionMatrixInverse=new fr,this.coordinateSystem=vt,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(pd,md,hd),hd.x===1&&hd.y===1&&hd.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(pd,md,hd.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(pd,md,hd),hd.x===1&&hd.y===1&&hd.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(pd,md,hd.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},_d=new z,vd=new R,yd=new R,bd=class extends gd{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=sn*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(on*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return sn*2*Math.atan(Math.tan(on*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){_d.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(_d.x,_d.y).multiplyScalar(-e/_d.z),_d.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(_d.x,_d.y).multiplyScalar(-e/_d.z)}getViewSize(e,t){return this.getViewBounds(e,vd,yd),t.subVectors(yd,vd)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(on*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},xd=class extends fd{constructor(){super(new bd(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=sn*2*e.angle*this.focus,r=this.mapSize.width/this.mapSize.height*this.aspect,i=e.distance||t.far;(n!==t.fov||r!==t.aspect||i!==t.far)&&(t.fov=n,t.aspect=r,t.far=i,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},Sd=class extends sd{constructor(e,t,n=0,r=Math.PI/3,i=0,a=2){super(e,t),this.isSpotLight=!0,this.type=`SpotLight`,this.position.copy(fi.DEFAULT_UP),this.updateMatrix(),this.target=new fi,this.distance=n,this.angle=r,this.penumbra=i,this.decay=a,this.map=null,this.shadow=new xd}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},Cd=class extends fd{constructor(){super(new bd(90,1,.5,500)),this.isPointLightShadow=!0}},wd=class extends sd{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type=`PointLight`,this.distance=n,this.decay=r,this.shadow=new Cd}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Td=class extends gd{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Ed=class extends fd{constructor(){super(new Td(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ef=class extends sd{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(fi.DEFAULT_UP),this.updateMatrix(),this.target=new fi,this.shadow=new Ed}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},tf=class extends sd{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type=`AmbientLight`}},nf=-90,rf=1,af=class extends fi{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new bd(nf,rf,e,t);r.layers=this.layers,this.add(r);let i=new bd(nf,rf,e,t);i.layers=this.layers,this.add(i);let a=new bd(nf,rf,e,t);a.layers=this.layers,this.add(a);let o=new bd(nf,rf,e,t);o.layers=this.layers,this.add(o);let s=new bd(nf,rf,e,t);s.layers=this.layers,this.add(s);let c=new bd(nf,rf,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},of=class extends bd{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},sf=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=cf.bind(this),e.addEventListener(`visibilitychange`,this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener(`visibilitychange`,this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e===void 0?performance.now():e)-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function cf(){this._document.hidden===!1&&this.reset()}var lf=RegExp(`[\\[\\]\\.:\\/]`,`g`),uf=`[^\\[\\]\\.:\\/]`,df=`((?:WC+[\\/:])*)`.replace(`WC`,uf),ff=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,uf),pf=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,uf),mf=RegExp(`^`+df+`([^\\[\\]:\\/]+)?`+ff+pf+`$`),hf=[`material`,`materials`,`bones`,`map`],gf=class{constructor(e,t,n){let r=n||_f.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},_f=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(lf,``)}static parseTrackName(e){let t=mf.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);hf.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){L(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){Et(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){Et(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){Et(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){Et(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){Et(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){Et(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){Et(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){Et(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){Et(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){Et(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};_f.Composite=gf,_f.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},_f.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},_f.prototype.GetterByBindingType=[_f.prototype._getValue_direct,_f.prototype._getValue_array,_f.prototype._getValue_arrayElement,_f.prototype._getValue_toArray],_f.prototype.SetterByBindingTypeAndVersioning=[[_f.prototype._setValue_direct,_f.prototype._setValue_direct_setNeedsUpdate,_f.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[_f.prototype._setValue_array,_f.prototype._setValue_array_setNeedsUpdate,_f.prototype._setValue_array_setMatrixWorldNeedsUpdate],[_f.prototype._setValue_arrayElement,_f.prototype._setValue_arrayElement_setNeedsUpdate,_f.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[_f.prototype._setValue_fromArray,_f.prototype._setValue_fromArray_setNeedsUpdate,_f.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]],class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}};function vf(e,t,n,r){let i=yf(r);switch(n){case S:return e*t;case D:case O:return e*t/i.components*i.byteLength;case k:case A:return e*t*2/i.components*i.byteLength;case C:return e*t*3/i.components*i.byteLength;case w:case ee:return e*t*4/i.components*i.byteLength;case j:case te:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case M:case ne:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case re:case ie:return Math.max(e,16)*Math.max(t,8)/4;case N:case P:return Math.max(e,8)*Math.max(t,8)/2;case ae:case oe:case ce:case le:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case se:case ue:case de:case fe:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case pe:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case me:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case he:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case ge:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case _e:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case ve:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case ye:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case be:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case xe:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case Se:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case Ce:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case we:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case Te:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case Ee:case et:case tt:return Math.ceil(e/4)*Math.ceil(t/4)*16;case nt:case rt:return Math.ceil(e/4)*Math.ceil(t/4)*8;case it:case at:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function yf(e){switch(e){case l:case u:return{byteLength:1,components:1};case f:case d:case g:return{byteLength:2,components:1};case _:case v:return{byteLength:2,components:4};case m:case p:case h:return{byteLength:4,components:1};case b:case x:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`187`}})),typeof window<`u`&&(window.__THREE__?L(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`187`);function bf(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function xf(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=t.isFloat16BufferAttribute?e.HALF_FLOAT:e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let i=n.array,a=n.updateRanges;if(e.bindBuffer(r,t),a.length===0)e.bufferSubData(r,0,i);else{a.sort((e,t)=>e.start-t.start);let t=0;for(let e=1;e<a.length;e++){let n=a[t],r=a[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,a[t]=r)}a.length=t+1;for(let t=0,n=a.length;t<n;t++){let n=a[t];e.bufferSubData(r,n.start*i.BYTES_PER_ELEMENT,i,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}}}var Sf={alphahash_fragment:`#ifdef USE_ALPHAHASH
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
}`},U={common:{diffuse:{value:new B(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new yn},alphaMap:{value:null},alphaMapTransform:{value:new yn},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new yn}},envmap:{envMap:{value:null},envMapRotation:{value:new yn},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new yn}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new yn}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new yn},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new yn},normalScale:{value:new R(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new yn},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new yn}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new yn}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new yn}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new B(0xffffff)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new B(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new yn},alphaTest:{value:0},uvTransform:{value:new yn}},sprite:{diffuse:{value:new B(0xffffff)},opacity:{value:1},center:{value:new R(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new yn},alphaMap:{value:null},alphaMapTransform:{value:new yn},alphaTest:{value:0}}},Cf={basic:{uniforms:nu([U.common,U.specularmap,U.envmap,U.aomap,U.lightmap,U.fog]),vertexShader:Sf.meshbasic_vert,fragmentShader:Sf.meshbasic_frag},lambert:{uniforms:nu([U.common,U.specularmap,U.envmap,U.aomap,U.lightmap,U.emissivemap,U.bumpmap,U.normalmap,U.displacementmap,U.fog,U.lights,{emissive:{value:new B(0)},envMapIntensity:{value:1}}]),vertexShader:Sf.meshlambert_vert,fragmentShader:Sf.meshlambert_frag},phong:{uniforms:nu([U.common,U.specularmap,U.envmap,U.aomap,U.lightmap,U.emissivemap,U.bumpmap,U.normalmap,U.displacementmap,U.fog,U.lights,{emissive:{value:new B(0)},specular:{value:new B(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Sf.meshphong_vert,fragmentShader:Sf.meshphong_frag},standard:{uniforms:nu([U.common,U.envmap,U.aomap,U.lightmap,U.emissivemap,U.bumpmap,U.normalmap,U.displacementmap,U.roughnessmap,U.metalnessmap,U.fog,U.lights,{emissive:{value:new B(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Sf.meshphysical_vert,fragmentShader:Sf.meshphysical_frag},toon:{uniforms:nu([U.common,U.aomap,U.lightmap,U.emissivemap,U.bumpmap,U.normalmap,U.displacementmap,U.gradientmap,U.fog,U.lights,{emissive:{value:new B(0)}}]),vertexShader:Sf.meshtoon_vert,fragmentShader:Sf.meshtoon_frag},matcap:{uniforms:nu([U.common,U.bumpmap,U.normalmap,U.displacementmap,U.fog,{matcap:{value:null}}]),vertexShader:Sf.meshmatcap_vert,fragmentShader:Sf.meshmatcap_frag},points:{uniforms:nu([U.points,U.fog]),vertexShader:Sf.points_vert,fragmentShader:Sf.points_frag},dashed:{uniforms:nu([U.common,U.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Sf.linedashed_vert,fragmentShader:Sf.linedashed_frag},depth:{uniforms:nu([U.common,U.displacementmap]),vertexShader:Sf.depth_vert,fragmentShader:Sf.depth_frag},normal:{uniforms:nu([U.common,U.bumpmap,U.normalmap,U.displacementmap,{opacity:{value:1}}]),vertexShader:Sf.meshnormal_vert,fragmentShader:Sf.meshnormal_frag},sprite:{uniforms:nu([U.sprite,U.fog]),vertexShader:Sf.sprite_vert,fragmentShader:Sf.sprite_frag},background:{uniforms:{uvTransform:{value:new yn},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Sf.background_vert,fragmentShader:Sf.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new yn}},vertexShader:Sf.backgroundCube_vert,fragmentShader:Sf.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Sf.cube_vert,fragmentShader:Sf.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Sf.equirect_vert,fragmentShader:Sf.equirect_frag},distance:{uniforms:nu([U.common,U.displacementmap,{referencePosition:{value:new z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Sf.distance_vert,fragmentShader:Sf.distance_frag},shadow:{uniforms:nu([U.lights,U.fog,{color:{value:new B(0)},opacity:{value:1}}]),vertexShader:Sf.shadow_vert,fragmentShader:Sf.shadow_frag}};Cf.physical={uniforms:nu([Cf.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new yn},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new yn},clearcoatNormalScale:{value:new R(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new yn},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new yn},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new yn},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new yn},sheen:{value:0},sheenColor:{value:new B(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new yn},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new yn},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new yn},transmissionSamplerSize:{value:new R},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new yn},attenuationDistance:{value:0},attenuationColor:{value:new B(0)},specularColor:{value:new B(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new yn},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new yn},anisotropyVector:{value:new R},anisotropyMap:{value:null},anisotropyMapTransform:{value:new yn}}]),vertexShader:Sf.meshphysical_vert,fragmentShader:Sf.meshphysical_frag};var wf={r:0,b:0,g:0},Tf=new fr,Ef=new yn;Ef.set(-1,0,0,0,1,0,0,0,1);function ep(e,t,n,r,i,a){let o=new B(0),s=i===!0?0:1,c,l,u=null,d=0,f=null;function p(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=e.backgroundBlurriness>0;n=t.get(n,r)}return n}function m(t,r){t.getRGB(wf,au(e)),n.buffers.color.setClear(wf.r,wf.g,wf.b,r,a)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,m(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,m(o,s)},render:function(t){let r=!1,i=p(t);i===null?m(o,s):i&&i.isColor&&(m(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(t,n){let i=p(n);i&&i.isCubeTexture?(l===void 0&&(l=new V(new tl(1,1,1),new lu({name:`BackgroundCubeMaterial`,uniforms:tu(Cf.backgroundCube.uniforms),vertexShader:Cf.backgroundCube.vertexShader,fragmentShader:Cf.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(Tf.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Ef),l.material.toneMapped=Cn.getTransfer(i.colorSpace)!==ht,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new V(new wl(2,2),new lu({name:`BackgroundMaterial`,uniforms:tu(Cf.background.uniforms),vertexShader:Cf.background.vertexShader,fragmentShader:Cf.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=Cn.getTransfer(i.colorSpace)!==ht,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}}}function tp(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=u(null),a=i,o=!1;function s(t){return e.bindVertexArray(t)}function c(t){return e.deleteVertexArray(t)}function l(t,n,i,a){let o=a.wireframe===!0,s=r[n.id];s===void 0&&(s={},r[n.id]=s);let c=t.isInstancedMesh===!0?t.id:0,l=s[c];l===void 0&&(l={},s[c]=l);let d=l[i.id];d===void 0&&(d={},l[i.id]=d);let f=d[o];return f===void 0&&(f=u(e.createVertexArray()),d[o]=f),f}function u(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function d(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function f(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function p(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function m(e){h(e,0)}function h(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function g(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function _(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function v(n,r,i,a){p();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,p=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)h(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)m(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)_(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)h(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)m(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)_(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}g()}function y(){b(),o=!0,a!==i&&(a=i,s(a.object))}function b(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,r,i,c,u){let p=!1,m=l(n,c,i,r);a!==m&&(a=m,s(a.object)),(p=d(n,c,i,u))&&f(n,c,i,u),u!==null&&t.update(u,e.ELEMENT_ARRAY_BUFFER),(p||o)&&(o=!1,v(n,r,i,c),u!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(u).buffer))},reset:y,resetDefaultState:b,dispose:function(){y();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e.id]},releaseStatesOfObject:function(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)c(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)c(i[e].object),delete i[e];delete r[e.id]}}},initAttributes:p,enableAttribute:m,disableUnusedAttributes:g}}function np(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function rp(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(L(`WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),l=n.logarithmicDepthBuffer===!0&&c===!1;n.reversedDepthBuffer===!0&&c===!1&&L(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&c===!0&&L(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),h=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),g=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),v=e.getParameter(e.MAX_SAMPLES),y=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))},precision:o,logarithmicDepthBuffer:l,reversedDepthBuffer:c,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:h,maxVaryings:g,maxFragmentUniforms:_,maxSamples:v,samples:y}}function ip(e){let t=this,n=null,r=0,i=!1,a=!1,o=new To,s=new yn,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=l(e,t,0)},this.setState=function(o,s,u){let d=o.clippingPlanes,f=o.clipIntersection,p=o.clipShadows,m=e.get(o);if(!i||d===null||d.length===0||a&&!p)a?l(null):(c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0);else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=l(d,s,t,u);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var ap=class extends lr{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new Cc(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new tl(5,5,5),i=new lu({name:`CubemapFromEquirect`,uniforms:tu(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new V(r,i),s=t.minFilter;return t.minFilter===1008&&(t.minFilter=o),new af(1,10,this).update(e,a),t.minFilter=s,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},op=256,sp=3,cp=20,lp=256,up=16,dp=3,fp=new z,pp=new B,mp=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new af(1,10,null),this._boxMesh=new V(new tl(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=fp}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(pp));let h=new af(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=xp(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=bp(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(op,fn(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?op:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=hp(e,!1,!1),n=Math.log2(e)-sp;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=hp(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=xp()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=bp()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=_p(),this._integrationMaterial=vp());let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/up);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-dp)a.roughness.value=s,this._renderCube(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(lp*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._renderCube(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=yp());let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._renderCube(e,0,n),r.envMap.value=e.texture,this._renderCube(i,0,n)}};function hp(e,t,n){return new ap(e,{minFilter:c,generateMipmaps:t,type:g,colorSpace:pt,depthBuffer:n})}function gp(e,t,n){return new lu({name:e,uniforms:t,vertexShader:Sf.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function _p(){return gp(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${lp}u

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
	`)}function vp(){return gp(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:up}},`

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
	`)}function yp(){return gp(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${cp}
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
	`)}function bp(){return gp(`PMREMEquirectangularToCubemap`,{envMap:{value:null}},`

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
	`)}function xp(){return gp(`PMREMCubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Sp(e){let t=new WeakMap,n=new WeakMap,r=null;function i(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return o(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let i=new ap(r.height);return i.fromEquirectangularTexture(e,n),t.set(n,i),n.addEventListener(`dispose`,c),o(i.texture,n.mapping)}return null}}}return n}function a(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,o=i===301||i===302;if(a||o){let i=n.get(t),c=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==c)return r===null&&(r=new mp(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let c=t.image;return a&&c&&c.height>0||o&&c&&s(c)?(r===null&&(r=new mp(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,l),i.texture):null}}}return t}function o(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function s(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function c(e){let n=e.target;n.removeEventListener(`dispose`,c);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function l(e){let t=e.target;t.removeEventListener(`dispose`,l);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}return{get:function(e,t=!1){return e==null?null:t?a(e):i(e)},dispose:function(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}}}function Cp(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&en(`WebGLRenderer: `+e+` extension not supported.`),t}}}function wp(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.array.length/3-1:n.array.length,s=new(r.count>=65535?ro:no)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}return{get:function(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)},dispose:function(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}}}function Tp(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function Ep(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:Et(`WebGLInfo: Unknown draw mode:`,r)}}}}function em(e,t,n){let r=new WeakMap,i=new sr;return{update:function(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let g=new Float32Array(p*m*4*u),_=new ur(g,p,m,u);_.type=h,_.needsUpdate=!0;let v=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*v;e===!0&&(i.fromBufferAttribute(r,t),g[d+s+0]=i.x,g[d+s+1]=i.y,g[d+s+2]=i.z,g[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),g[d+s+4]=i.x,g[d+s+5]=i.y,g[d+s+6]=i.z,g[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),g[d+s+8]=i.x,g[d+s+9]=i.y,g[d+s+10]=i.z,g[d+s+11]=u.itemSize===4?i.w:1)}}d={count:u,texture:_,size:new R(p,m)},r.set(o,d);function y(){_.dispose(),r.delete(o),o.removeEventListener(`dispose`,y)}o.addEventListener(`dispose`,y)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}}}function tm(e,t,n,r,i){let a=new WeakMap;function o(e){let t=e.target;t.removeEventListener(`dispose`,o),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(r){let s=i.render.frame,c=r.geometry,l=t.get(r,c);if(a.get(l)!==s&&(t.update(l),a.set(l,s)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,o)===!1&&r.addEventListener(`dispose`,o),a.get(r)!==s&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,s))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==s&&(e.update(),a.set(e,s))}return l},dispose:function(){a=new WeakMap}}}var nm={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function rm(e,t,n,r,i,a){let o=new lr(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new _o;u.setAttribute(`position`,new io([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new io([0,2,0,0,2,0],2));let d=new uu({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new V(u,d),p=new Td(-1,1,1,-1,0,1),m=null,h=null,_=!1,v,b=null,x=[],S=!1;this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<x.length;n++){let r=x[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){x=e,S=x.length>0&&x[0].isRenderPass===!0;let t=o.width,n=o.height;x.length>0&&s===null&&(s=new lr(t,n,{type:g,depthBuffer:!1,stencilBuffer:!1}),c=new lr(t,n,{type:g,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&x.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new Tc(t,n),a===!0&&(l.format=E,l.type=y)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<x.length;e++){let i=x[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(_||e.toneMapping===0&&x.length===0)return!1;if(b=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return S===!1&&e.setRenderTarget(o),v=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return S},this.end=function(e,t){e.toneMapping=v,_=!0;let n=o,r=s;for(let i=0;i<x.length;i++){let a=x[i];a.enabled!==!1&&(a.render(e,r,n,t),a.needsSwap!==!1&&(n=r,r=r===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},Cn.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=nm[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=n.texture,e.setRenderTarget(b),e.render(f,p),b=null,_=!1},this.isCompositing=function(){return _},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),u.dispose(),d.dispose()}}var im=new or,am=new Tc(1,1),om=new Ec(1),sm=new ur,cm=new dr,lm=new Cc,um=[],dm=[],fm=new Float32Array(16),pm=new Float32Array(9),mm=new Float32Array(4);function hm(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=um[i];if(a===void 0&&(a=new Float32Array(i),um[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function gm(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function _m(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function vm(e,t){let n=dm[t];n===void 0&&(n=new Int32Array(t),dm[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function ym(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function bm(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(gm(n,t))return;e.uniform2fv(this.addr,t),_m(n,t)}}function xm(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(gm(n,t))return;e.uniform3fv(this.addr,t),_m(n,t)}}function Sm(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(gm(n,t))return;e.uniform4fv(this.addr,t),_m(n,t)}}function Cm(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(gm(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),_m(n,t)}else{if(gm(n,r))return;mm.set(r),e.uniformMatrix2fv(this.addr,!1,mm),_m(n,r)}}function wm(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(gm(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),_m(n,t)}else{if(gm(n,r))return;pm.set(r),e.uniformMatrix3fv(this.addr,!1,pm),_m(n,r)}}function Tm(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(gm(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),_m(n,t)}else{if(gm(n,r))return;fm.set(r),e.uniformMatrix4fv(this.addr,!1,fm),_m(n,r)}}function Em(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function eh(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(gm(n,t))return;e.uniform2iv(this.addr,t),_m(n,t)}}function th(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(gm(n,t))return;e.uniform3iv(this.addr,t),_m(n,t)}}function nh(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(gm(n,t))return;e.uniform4iv(this.addr,t),_m(n,t)}}function rh(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function ih(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(gm(n,t))return;e.uniform2uiv(this.addr,t),_m(n,t)}}function ah(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(gm(n,t))return;e.uniform3uiv(this.addr,t),_m(n,t)}}function oh(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(gm(n,t))return;e.uniform4uiv(this.addr,t),_m(n,t)}}function sh(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function ch(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_2D_SHADOW?sh(am):im,n.setTexture2D(t||a,i)}function lh(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||cm,i)}function uh(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_CUBE_SHADOW?sh(om):lm,n.setTextureCube(t||a,i)}function dh(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||sm,i)}function fh(e){switch(e){case 5126:return ym;case 35664:return bm;case 35665:return xm;case 35666:return Sm;case 35674:return Cm;case 35675:return wm;case 35676:return Tm;case 5124:case 35670:return Em;case 35667:case 35671:return eh;case 35668:case 35672:return th;case 35669:case 35673:return nh;case 5125:return rh;case 36294:return ih;case 36295:return ah;case 36296:return oh;case 35678:case 36198:case 36298:case 36306:case 35682:return ch;case 35679:case 36299:case 36307:return lh;case 35680:case 36300:case 36308:case 36293:return uh;case 36289:case 36303:case 36311:case 36292:return dh}}function ph(e,t){e.uniform1fv(this.addr,t)}function mh(e,t){let n=hm(t,this.size,2);e.uniform2fv(this.addr,n)}function hh(e,t){let n=hm(t,this.size,3);e.uniform3fv(this.addr,n)}function gh(e,t){let n=hm(t,this.size,4);e.uniform4fv(this.addr,n)}function _h(e,t){let n=hm(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function vh(e,t){let n=hm(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function yh(e,t){let n=hm(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function bh(e,t){e.uniform1iv(this.addr,t)}function xh(e,t){e.uniform2iv(this.addr,t)}function Sh(e,t){e.uniform3iv(this.addr,t)}function Ch(e,t){e.uniform4iv(this.addr,t)}function wh(e,t){e.uniform1uiv(this.addr,t)}function Th(e,t){e.uniform2uiv(this.addr,t)}function Eh(e,t){e.uniform3uiv(this.addr,t)}function eg(e,t){e.uniform4uiv(this.addr,t)}function tg(e,t,n){let r=this.cache,i=t.length,a=vm(n,i),o;gm(r,a)||(e.uniform1iv(this.addr,a),_m(r,a)),o=this.type===e.SAMPLER_2D_SHADOW?sh(am):im;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function ng(e,t,n){let r=this.cache,i=t.length,a=vm(n,i);gm(r,a)||(e.uniform1iv(this.addr,a),_m(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||cm,a[e])}function rg(e,t,n){let r=this.cache,i=t.length,a=vm(n,i),o;gm(r,a)||(e.uniform1iv(this.addr,a),_m(r,a)),o=this.type===e.SAMPLER_CUBE_SHADOW?sh(om):lm;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function ig(e,t,n){let r=this.cache,i=t.length,a=vm(n,i);gm(r,a)||(e.uniform1iv(this.addr,a),_m(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||sm,a[e])}function ag(e){switch(e){case 5126:return ph;case 35664:return mh;case 35665:return hh;case 35666:return gh;case 35674:return _h;case 35675:return vh;case 35676:return yh;case 5124:case 35670:return bh;case 35667:case 35671:return xh;case 35668:case 35672:return Sh;case 35669:case 35673:return Ch;case 5125:return wh;case 36294:return Th;case 36295:return Eh;case 36296:return eg;case 35678:case 36198:case 36298:case 36306:case 35682:return tg;case 35679:case 36299:case 36307:return ng;case 35680:case 36300:case 36308:case 36293:return rg;case 36289:case 36303:case 36311:case 36292:return ig}}var og=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=fh(t.type)}},sg=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=ag(t.type)}},cg=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},lg=/(\w+)(\])?(\[|\.)?/g;function ug(e,t){e.seq.push(t),e.map[t.id]=t}function dg(e,t,n){let r=e.name,i=r.length;for(lg.lastIndex=0;;){let a=lg.exec(r),o=lg.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){ug(n,l===void 0?new og(s,e,t):new sg(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new cg(s),ug(n,e)),n=e}}}var fg=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);dg(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function pg(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var mg=37297,hg=0;function gg(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var _g=new yn;function vg(e){Cn._getMatrix(_g,Cn.workingColorSpace,e);let t=`mat3( ${_g.elements.map(e=>e.toFixed(4))} )`;switch(Cn.getTransfer(e)){case mt:return[t,`LinearTransferOETF`];case ht:return[t,`sRGBTransferOETF`];default:return L(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function yg(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+gg(e.getShaderSource(t),r)}return i}var bg={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`},xg=new z;function Sg(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function Cg(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function wg(e){return e!==``}function Tg(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Eg(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var e_=/^[ \t]*#include +<([\w\d./]+)>/gm;function t_(e){return e.replace(e_,n_)}function n_(e,t){let n=Sf[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return t_(n)}var r_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function i_(e){return e.replace(r_,a_)}function a_(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function o_(e){let t=`precision ${e.precision} float;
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
#define LOW_PRECISION`),t}var s_={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`},c_={302:`ENVMAP_MODE_REFRACTION`},l_={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function u_(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=function(e){return s_[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=n.envMap===!1?`ENVMAP_MODE_REFLECTION`:c_[n.envMapMode]||`ENVMAP_MODE_REFLECTION`,d=n.envMap===!1?`ENVMAP_BLENDING_NONE`:l_[n.combine]||`ENVMAP_BLENDING_NONE`,f=[n.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,n.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(wg).join(`
`),p=Sg(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(wg).join(`
`)).length>0&&(h+=`
`),(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(wg).join(`
`)).length>0&&(g+=`
`)):(h=[o_(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(wg).join(`
`),g=[o_(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:Sf.tonemapping_pars_fragment,n.toneMapping===0?``:function(e,t){let n=bg[t];return n===void 0?(L(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 toneMapping( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 toneMapping( vec3 color ) { return `+n+`ToneMapping( color ); }`}(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,Sf.colorspace_pars_fragment,function(e,t){let n=vg(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}(`linearToOutputTexel`,n.outputColorSpace),(Cn.getLuminanceCoefficients(xg),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${xg.x.toFixed(4)}, ${xg.y.toFixed(4)}, ${xg.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(wg).join(`
`)),o=t_(o),o=Tg(o,n),o=Eg(o,n),s=t_(s),s=Tg(s,n),s=Eg(s,n),o=i_(o),s=i_(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=pg(i,i.VERTEX_SHADER,v),x=pg(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=yg(i,b,`vertex`),n=yg(i,x,`fragment`);Et(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):L(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new fg(i,m),w=Cg(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,mg)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=hg++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var d_=0,f_=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new p_(e),t.set(e,n)),n}},p_=class{constructor(e){this.id=d_++,this.code=e,this.usedTimes=0}};function m_(e,t,n,r,i,a){let o=new Cr,s=new f_,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}function m(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapPMREM),e.push(t.envMapMaxLod),e.push(t.envMapSize),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.diffuseRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.numSunLights),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numSunLightShadows),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbes),e.push(t.numLightProbeGrids),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function h(e,t){o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.retroreflection&&o.enable(24),t.diffuseRoughness&&o.enable(25),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),e.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),t.hasPositionAttribute&&o.enable(23),e.push(o.mask)}return{getParameters:function(i,o,l,u,m,h){var g;let _=u.fog,v=m.geometry,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,x=t.get(i.envMap||y,b),S=f[i.type],C=r.precision;i.precision!==null&&(C=r.getMaxPrecision(i.precision))!==i.precision&&L(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,C,`instead.`);let w=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,T=w===void 0?0:w.length,E=0,D,O,k,A;if(v.morphAttributes.position!==void 0&&(E=1),v.morphAttributes.normal!==void 0&&(E=2),v.morphAttributes.color!==void 0&&(E=3),S){let e=Cf[S];D=e.vertexShader,O=e.fragmentShader}else{D=i.vertexShader,O=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),k=e.id,A=t.id}let ee=e.getRenderTarget(),j=e.state.buffers.depth.getReversed(),te=m.isInstancedMesh===!0,M=m.isBatchedMesh===!0,ne=!!i.map,N=!!i.matcap,re=!!x,P=re&&x.isPMREMTexture===!0,ie=!!i.aoMap,ae=!!i.lightMap,oe=!!i.bumpMap&&i.wireframe===!1,se=!!i.normalMap,ce=!!i.displacementMap,le=!!i.emissiveMap,ue=!!i.metalnessMap,de=!!i.roughnessMap,fe=i.anisotropy>0,pe=i.clearcoat>0,me=i.diffuseRoughness>0,he=i.dispersion>0,ge=i.retroreflectivity>0,_e=i.iridescence>0,ve=i.sheen>0,ye=i.transmission>0,be=fe&&!!i.anisotropyMap,xe=pe&&!!i.clearcoatMap,Se=pe&&!!i.clearcoatNormalMap,Ce=pe&&!!i.clearcoatRoughnessMap,we=me&&!!i.diffuseRoughnessMap,Te=_e&&!!i.iridescenceMap,Ee=_e&&!!i.iridescenceThicknessMap,et=ve&&!!i.sheenColorMap,tt=ve&&!!i.sheenRoughnessMap,nt=!!i.specularMap,rt=!!i.specularColorMap,it=!!i.specularIntensityMap,at=ye&&!!i.transmissionMap,ot=ye&&!!i.thicknessMap,st=!!i.gradientMap,F=!!i.alphaMap,ct=i.alphaTest>0,lt=!!i.alphaHash,ut=!!i.extensions,I=0;i.toneMapped&&(ee===null||ee.isXRRenderTarget===!0)&&(I=e.toneMapping);let dt=P?x.isCompressedCubeTexture?x.image[0].mipmaps:x.mipmaps:null,ft={shaderID:S,shaderType:i.type,shaderName:i.name,vertexShader:D,fragmentShader:O,defines:i.defines,customVertexShaderID:k,customFragmentShaderID:A,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:C,batching:M,batchingColor:M&&m._colorsTexture!==null,instancing:te,instancingColor:te&&m.instanceColor!==null,instancingMorph:te&&m.morphTexture!==null,outputColorSpace:ee===null?e.outputColorSpace:ee.isXRRenderTarget===!0?ee.texture.colorSpace:Cn.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:ne,matcap:N,envMap:re,envMapMode:re&&x.mapping,envMapPMREM:P,envMapMaxLod:P?dt.length-1:null,envMapSize:P?dt[0].width:null,aoMap:ie,lightMap:ae,bumpMap:oe,normalMap:se,displacementMap:ce,emissiveMap:le,normalMapObjectSpace:se&&i.normalMapType===1,normalMapTangentSpace:se&&i.normalMapType===0,packedNormalMap:se&&i.normalMapType===0&&((g=i.normalMap.format)===1030||g===37490||g===36285),metalnessMap:ue,roughnessMap:de,anisotropy:fe,anisotropyMap:be,clearcoat:pe,clearcoatMap:xe,clearcoatNormalMap:Se,clearcoatRoughnessMap:Ce,diffuseRoughness:me,diffuseRoughnessMap:we,dispersion:he,retroreflection:ge,iridescence:_e,iridescenceMap:Te,iridescenceThicknessMap:Ee,sheen:ve,sheenColorMap:et,sheenRoughnessMap:tt,specularMap:nt,specularColorMap:rt,specularIntensityMap:it,transmission:ye,transmissionMap:at,thicknessMap:ot,gradientMap:st,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:F,alphaTest:ct,alphaHash:lt,combine:i.combine,mapUv:ne&&p(i.map.channel),aoMapUv:ie&&p(i.aoMap.channel),lightMapUv:ae&&p(i.lightMap.channel),bumpMapUv:oe&&p(i.bumpMap.channel),normalMapUv:se&&p(i.normalMap.channel),displacementMapUv:ce&&p(i.displacementMap.channel),emissiveMapUv:le&&p(i.emissiveMap.channel),metalnessMapUv:ue&&p(i.metalnessMap.channel),roughnessMapUv:de&&p(i.roughnessMap.channel),anisotropyMapUv:be&&p(i.anisotropyMap.channel),clearcoatMapUv:xe&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:Se&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ce&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:we&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:Te&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:Ee&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:et&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:tt&&p(i.sheenRoughnessMap.channel),specularMapUv:nt&&p(i.specularMap.channel),specularColorMapUv:rt&&p(i.specularColorMap.channel),specularIntensityMapUv:it&&p(i.specularIntensityMap.channel),transmissionMapUv:at&&p(i.transmissionMap.channel),thicknessMapUv:ot&&p(i.thicknessMap.channel),alphaMapUv:F&&p(i.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(se||fe),vertexNormals:!!v.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!v.attributes.uv&&(ne||F),fog:!!_,useFog:i.fog===!0,fogExp2:!!_&&_.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||v.attributes.normal===void 0&&se===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:j,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:v.attributes.position!==void 0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbes:o.numLightProbes,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:I,decodeVideoTexture:ne&&i.map.isVideoTexture===!0&&Cn.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:le&&i.emissiveMap.isVideoTexture===!0&&Cn.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:ut&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(ut&&i.extensions.multiDraw===!0||M)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return ft.vertexUv1s=c.has(1),ft.vertexUv2s=c.has(2),ft.vertexUv3s=c.has(3),c.clear(),ft},getProgramCacheKey:function(t){let n=[];if(t.shaderID?n.push(t.shaderID):(n.push(t.customVertexShaderID),n.push(t.customFragmentShaderID)),t.defines!==void 0)for(let e in t.defines)n.push(e),n.push(t.defines[e]);return t.isRawShaderMaterial===!1&&(m(n,t),h(n,t),n.push(e.outputColorSpace)),n.push(t.customProgramCacheKey),n.join()},getUniforms:function(e){let t=f[e.type],n;if(t){let e=Cf[t];n=ou.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r=u.get(n);return r===void 0?(r=new u_(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r},releaseProgram:function(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}},releaseShaderCache:function(e){s.remove(e)},programs:l,dispose:function(){s.dispose()}}}function h_(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function g_(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function __(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function v_(){let e=[],t=0,n=[],r=[],i=[];function a(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function o(n,r,i,o,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:a(n),groupOrder:o,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=a(n),l.groupOrder=o,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,a,s,c,l,u){u.reversedDepth===!0&&(c=-c);let d=o(e,t,a,s,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)},unshift:function(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||g_),r.length>1&&r.sort(t||__),i.length>1&&i.sort(t||__)}}}function y_(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new v_,e.set(t,[i])):n>=r.length?(i=new v_,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function b_(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new z,color:new B};break;case`SpotLight`:n={position:new z,direction:new z,color:new B,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new z,color:new B,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new z,skyColor:new B,groundColor:new B};break;case`RectAreaLight`:n={color:new B,position:new z,halfWidth:new z,halfHeight:new z}}return e[t.id]=n,n}}}function x_(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new R};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new R,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var S_=0;function C_(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function w_(e){let t=new b_,n=x_(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let e=0;e<9;e++)r.probe.push(new z);let i=new z,a=new fr,o=new fr;return{setup:function(i){let a=0,o=0,s=0;for(let e=0;e<9;e++)r.probe[e].set(0,0,0);let c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0,x=0;i.sort(C_);for(let e=0,S=i.length;e<S;e++){let S=i[e],C=S.color,w=S.intensity,T=S.distance,E=null;if(S.shadow&&S.shadow.map&&(E=S.shadow.map.texture.format===1030?S.shadow.map.texture:S.shadow.map.depthTexture||S.shadow.map.texture),S.isAmbientLight)a+=C.r*w,o+=C.g*w,s+=C.b*w;else if(S.isLightProbe){for(let e=0;e<9;e++)r.probe[e].addScaledVector(S.sh.coefficients[e],w);x++}else if(S.isSunLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=E;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(S.isDirectionalLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=E,r.directionalShadowMatrix[d]=S.shadow.matrix,g++}r.directional[d]=e,d++}else if(S.isSpotLight){let e=t.get(S);e.position.setFromMatrixPosition(S.matrixWorld),e.color.copy(C).multiplyScalar(w),e.distance=T,e.coneCos=Math.cos(S.angle),e.penumbraCos=Math.cos(S.angle*(1-S.penumbra)),e.decay=S.decay,r.spot[p]=e;let i=S.shadow;if(S.map&&(r.spotLightMap[y]=S.map,y++,i.updateMatrices(S),S.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,S.castShadow){let e=n.get(S);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=E,v++}p++}else if(S.isRectAreaLight){let e=t.get(S);e.color.copy(C).multiplyScalar(w),e.halfWidth.set(S.width*.5,0,0),e.halfHeight.set(0,S.height*.5,0),r.rectArea[m]=e,m++}else if(S.isPointLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),e.distance=S.distance,e.decay=S.decay,S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=E,r.pointShadowMatrix[f]=S.shadow.matrix,_++}r.point[f]=e,f++}else if(S.isHemisphereLight){let e=t.get(S);e.skyColor.copy(S.color).multiplyScalar(w),e.groundColor.copy(S.groundColor).multiplyScalar(w),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=U.LTC_FLOAT_1,r.rectAreaLTC2=U.LTC_FLOAT_2):(r.rectAreaLTC1=U.LTC_HALF_1,r.rectAreaLTC2=U.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let S=r.hash;(S.sunLength!==c||S.directionalLength!==d||S.pointLength!==f||S.spotLength!==p||S.rectAreaLength!==m||S.hemiLength!==h||S.numSunShadows!==l||S.numDirectionalShadows!==g||S.numPointShadows!==_||S.numSpotShadows!==v||S.numSpotMaps!==y||S.numLightProbes!==x)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,r.numLightProbes=x,S.sunLength=c,S.directionalLength=d,S.pointLength=f,S.spotLength=p,S.rectAreaLength=m,S.hemiLength=h,S.numSunShadows=l,S.numDirectionalShadows=g,S.numPointShadows=_,S.numSpotShadows=v,S.numSpotMaps=y,S.numLightProbes=x,r.version=S_++)},setupView:function(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}},state:r}}function T_(e){let t=new w_(e),n=[],r=[],i=[],a={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:function(e){a.camera=e,n.length=0,r.length=0,i.length=0},state:a,setupLights:function(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){e.isLightProbeGrid?i.push(e):n.push(e)},pushShadow:function(e){r.push(e)}}}function E_(e){let t=new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new T_(e),t.set(n,[a])):r>=i.length?(a=new T_(e),i.push(a)):a=i[r],a},dispose:function(){t=new WeakMap}}}var e1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,t1=`uniform sampler2D shadow_pass;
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
}`,n1=[new z(1,0,0),new z(-1,0,0),new z(0,1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1)],r1=[new z(0,-1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1),new z(0,-1,0),new z(0,-1,0)],i1=new fr,a1=new z,o1=new z;function s1(e,t,n){let i=new pc,a=new R,s=new R,c=new sr,l=new fu,u=new pu,d={},f=n.maxTextureSize,p={0:1,1:0,2:2},_=new lu({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new R},radius:{value:4}},vertexShader:e1,fragmentShader:t1}),v=_.clone();v.defines.HORIZONTAL_PASS=1;let y=new _o;y.setAttribute(`position`,new to(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new V(y,_),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let S=this.type;this.render=function(t,n,l){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||t.length===0)return;this.type===2&&(L(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let u=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),_=e.state;_.setBlending(0),_.buffers.depth.getReversed()===!0?_.buffers.color.setClear(0,0,0,0):_.buffers.color.setClear(1,1,1,1),_.buffers.depth.setTest(!0),_.setScissorTest(!1);let v=S!==this.type;v&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let u=0,d=t.length;u<d;u++){let d=t[u],p=d.shadow;if(p===void 0){L(`WebGLShadowMap:`,d,`has no shadow.`);continue}if(p.autoUpdate===!1&&p.needsUpdate===!1)continue;a.copy(p.mapSize);let y=p.getFrameExtents();a.multiply(y),s.copy(p.mapSize),(a.x>f||a.y>f)&&(a.x>f&&(s.x=Math.floor(f/y.x),a.x=s.x*y.x,p.mapSize.x=s.x),a.y>f&&(s.y=Math.floor(f/y.y),a.y=s.y*y.y,p.mapSize.y=s.y));let b=e.state.buffers.depth.getReversed();if(p.camera._reversedDepth=b,p.map===null||v===!0){if(p.map!==null&&(p.map.depthTexture!==null&&(p.map.depthTexture.dispose(),p.map.depthTexture=null),p.map.dispose()),this.type===3){if(d.isPointLight){L(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}p.map=new lr(a.x,a.y,{format:k,type:g,minFilter:o,magFilter:o,generateMipmaps:!1}),p.map.texture.name=d.name+`.shadowMap`,p.map.depthTexture=new Tc(a.x,a.y,h),p.map.depthTexture.name=d.name+`.shadowMapDepth`,p.map.depthTexture.format=T,p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=r,p.map.depthTexture.magFilter=r}else d.isPointLight?(p.map=new ap(a.x),p.map.depthTexture=new Ec(a.x,m)):(p.map=new lr(a.x,a.y),p.map.depthTexture=new Tc(a.x,a.y,m)),p.map.depthTexture.name=d.name+`.shadowMap`,p.map.depthTexture.format=T,this.type===1?(p.map.depthTexture.compareFunction=b?518:515,p.map.depthTexture.minFilter=o,p.map.depthTexture.magFilter=o):(p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=r,p.map.depthTexture.magFilter=r);p.camera.updateProjectionMatrix()}p.map.isWebGLCubeRenderTarget!==!0&&(p.map.width!==a.x||p.map.height!==a.y)&&p.map.setSize(a.x,a.y);let x=p.map.isWebGLCubeRenderTarget?6:p.getViewportCount();d.isPointLight!==!0&&p.updateMatrices(d,l);let S=p.camera.layers.mask&0xfffffffe?p.camera.layers:l.layers;for(let t=0;t<x;t++){let r=p.getCamera(t);if(d.isPointLight){let e=p.camera,n=p.matrix,r=d.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),a1.setFromMatrixPosition(d.matrixWorld),e.position.copy(a1),o1.copy(e.position),o1.add(n1[t]),e.up.copy(r1[t]),e.lookAt(o1),e.updateMatrixWorld(),n.makeTranslation(-a1.x,-a1.y,-a1.z),i1.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),p._frustum.setFromProjectionMatrix(i1,e.coordinateSystem,e.reversedDepth)}if(p.map.isWebGLCubeRenderTarget)e.setRenderTarget(p.map,t),e.clear();else{t===0&&(e.setRenderTarget(p.map),e.clear());let n=p.getViewport(t);c.set(s.x*n.x,s.y*n.y,s.x*n.z,s.y*n.w),_.viewport(c)}i=p.getFrustum(t),E(n,l,r,d,S,this.type)}p.isPointLightShadow!==!0&&this.type===3&&C(p,l),p.needsUpdate=!1}S=this.type,x.needsUpdate=!1,e.setRenderTarget(u,d,p)};function C(n,r){let i=t.update(b);_.defines.VSM_SAMPLES!==n.blurSamples&&(_.defines.VSM_SAMPLES=n.blurSamples,v.defines.VSM_SAMPLES=n.blurSamples,_.needsUpdate=!0,v.needsUpdate=!0),n.mapPass===null?n.mapPass=new lr(a.x,a.y,{format:k,type:g}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),_.uniforms.shadow_pass.value=n.map.depthTexture,_.uniforms.resolution.value.set(n.map.width,n.map.height),_.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,i,_,b,null),v.uniforms.shadow_pass.value=n.mapPass.texture,v.uniforms.resolution.value.set(n.map.width,n.map.height),v.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,i,v,b,null)}function w(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?u:l,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=d[e];r===void 0&&(r={},d[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,D)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?p[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function E(n,r,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(i))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let i=t.update(n),s=n.material;if(Array.isArray(s)){let t=i.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=w(n,d,o,c);n.onBeforeShadow(e,n,r,a,i,t,u),e.renderBufferDirect(a,null,i,t,n,u),n.onAfterShadow(e,n,r,a,i,t,u)}}}else if(s.visible){let t=w(n,s,o,c);n.onBeforeShadow(e,n,r,a,i,t,null),e.renderBufferDirect(a,null,i,t,n,null),n.onAfterShadow(e,n,r,a,i,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)E(l[e],r,a,o,s,c)}function D(e){e.target.removeEventListener(`dispose`,D);for(let t in d){let n=d[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function c1(e,t){let n=new function(){let t=!1,n=new sr,r=null,i=new sr(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},r=new function(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?oe(e.DEPTH_TEST):se(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=nn[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}},i=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?oe(e.STENCIL_TEST):se(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},a={},o=new WeakMap,s={},c={},l={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new B(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,k=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),A=!1,ee=0,j=e.getParameter(e.VERSION);j.indexOf(`WebGL`)===-1?j.indexOf(`OpenGL ES`)!==-1&&(ee=parseFloat(/^OpenGL ES (\d)/.exec(j)[1]),A=ee>=2):(ee=parseFloat(/^WebGL (\d)/.exec(j)[1]),A=ee>=1);let te=null,M={},ne=e.getParameter(e.SCISSOR_BOX),N=e.getParameter(e.VIEWPORT),re=new sr().fromArray(ne),P=new sr().fromArray(N);function ie(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let ae={};ae[e.TEXTURE_2D]=ie(e.TEXTURE_2D,e.TEXTURE_2D,1),ae[e.TEXTURE_CUBE_MAP]=ie(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),ae[e.TEXTURE_2D_ARRAY]=ie(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),ae[e.TEXTURE_3D]=ie(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),i.setClear(0),oe(e.DEPTH_TEST),r.setFunc(3),de(!1),fe(1),oe(e.CULL_FACE),ue(0);function oe(t){s[t]!==!0&&(e.enable(t),s[t]=!0)}function se(t){s[t]!==!1&&(e.disable(t),s[t]=!1)}let ce={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};ce[103]=e.MIN,ce[104]=e.MAX;let le={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function ue(t,n,r,i,a,o,s,c,l,u){if(t===0)p===!0&&(se(e.BLEND),p=!1);else if(p===!1&&(oe(e.BLEND),p=!0),t!==5){if(t!==m||u!==C){if((h!==100||v!==100)&&(e.blendEquation(e.FUNC_ADD),h=100,v=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:Et(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:Et(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:Et(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:Et(`WebGLState: Invalid blending: `,t)}g=null,_=null,y=null,b=null,x.set(0,0,0),S=0,m=t,C=u}}else a||=n,o||=r,s||=i,(n!==h||a!==v)&&(e.blendEquationSeparate(ce[n],ce[a]),h=n,v=a),(r!==g||i!==_||o!==y||s!==b)&&(e.blendFuncSeparate(le[r],le[i],le[o],le[s]),g=r,_=i,y=o,b=s),(c.equals(x)===!1||l!==S)&&(e.blendColor(c.r,c.g,c.b,l),x.copy(c),S=l),m=t,C=!1}function de(t){w!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),w=t)}function fe(t){t===0?se(e.CULL_FACE):(oe(e.CULL_FACE),t!==T&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),T=t}function pe(t,n,i){t?(oe(e.POLYGON_OFFSET_FILL),(D!==n||O!==i)&&(D=n,O=i,r.getReversed()&&(n=-n,i=-i),e.polygonOffset(n,i))):se(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:i},enable:oe,disable:se,bindFramebuffer:function(t,n){return l[t]!==n&&(e.bindFramebuffer(t,n),l[t]=n,t===e.DRAW_FRAMEBUFFER&&(l[e.FRAMEBUFFER]=n),t===e.FRAMEBUFFER&&(l[e.DRAW_FRAMEBUFFER]=n),!0)},drawBuffers:function(t,n){let r=d,i=!1;if(t){(r=u.get(n))===void 0&&(r=[],u.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return f!==t&&(e.useProgram(t),f=t,!0)},setBlending:ue,setMaterial:function(t,a){t.side===2?se(e.CULL_FACE):oe(e.CULL_FACE);let o=t.side===1;a&&(o=!o),de(o),t.blending===1&&t.transparent===!1?ue(0):ue(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),r.setFunc(t.depthFunc),r.setTest(t.depthTest),r.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;i.setTest(s),s&&(i.setMask(t.stencilWriteMask),i.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),i.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),pe(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?oe(e.SAMPLE_ALPHA_TO_COVERAGE):se(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:de,setCullFace:fe,setLineWidth:function(t){t!==E&&(A&&e.lineWidth(t),E=t)},setPolygonOffset:pe,setScissorTest:function(t){t?oe(e.SCISSOR_TEST):se(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+k-1),te!==t&&(e.activeTexture(t),te=t)},bindTexture:function(t,n,r){r===void 0&&(r=te===null?e.TEXTURE0+k-1:te);let i=M[r];i===void 0&&(i={type:void 0,texture:void 0},M[r]=i),(i.type!==t||i.texture!==n)&&(te!==r&&(e.activeTexture(r),te=r),e.bindTexture(t,n||ae[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=M[te];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(e){Et(`WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(e){Et(`WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(e){Et(`WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(e){Et(`WebGLState:`,e)}},pixelStorei:function(t,n){c[t]!==n&&(e.pixelStorei(t,n),c[t]=n)},getParameter:function(t){return c[t]===void 0?e.getParameter(t):c[t]},updateUBOMapping:function(t,n){let r=o.get(n);r===void 0&&(r=new WeakMap,o.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))},uniformBlockBinding:function(t,n,r){let i=o.get(n).get(t);a[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),a[i]=r)},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(e){Et(`WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(e){Et(`WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(e){Et(`WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(e){Et(`WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(e){Et(`WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(e){Et(`WebGLState:`,e)}},scissor:function(t){re.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),re.copy(t))},viewport:function(t){P.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),P.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),s={},c={},te=null,M={},l={},a={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new B(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,re.set(0,0,e.canvas.width,e.canvas.height),P.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),i.reset()}}}function l1(l,u,d,f,p,m,h){let g=u.has(`WEBGL_multisampled_render_to_texture`)?u.get(`WEBGL_multisampled_render_to_texture`):null,_=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),v=new R,y=new WeakMap,b=new Set,x,S=new WeakMap,C=new Set,w=new FinalizationRegistry(e=>C.delete(e)),T=!1;try{T=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function D(e,t){return T?new OffscreenCanvas(e,t):xt(`canvas`)}function O(e,t,n){let r=1,i=rt(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);x===void 0&&(x=D(n,a));let o=t?D(n,a):x;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),L(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&L(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function k(e){return e.generateMipmaps}function A(e){l.generateMipmap(e)}function ee(e){return e.isWebGLCubeRenderTarget?l.TEXTURE_CUBE_MAP:e.isWebGL3DRenderTarget?l.TEXTURE_3D:e.isWebGLArrayRenderTarget||e.isCompressedArrayTexture?l.TEXTURE_2D_ARRAY:l.TEXTURE_2D}function j(e,t,n,r,i,a=!1){if(e!==null){if(l[e]!==void 0)return l[e];L(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+e+`'`)}let o;r&&((o=u.get(`EXT_texture_norm16`))||L(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let s=t;if(t===l.RED&&(n===l.FLOAT&&(s=l.R32F),n===l.HALF_FLOAT&&(s=l.R16F),n===l.UNSIGNED_BYTE&&(s=l.R8),n===l.UNSIGNED_SHORT&&o&&(s=o.R16_EXT),n===l.SHORT&&o&&(s=o.R16_SNORM_EXT)),t===l.RED_INTEGER&&(n===l.UNSIGNED_BYTE&&(s=l.R8UI),n===l.UNSIGNED_SHORT&&(s=l.R16UI),n===l.UNSIGNED_INT&&(s=l.R32UI),n===l.BYTE&&(s=l.R8I),n===l.SHORT&&(s=l.R16I),n===l.INT&&(s=l.R32I)),t===l.RG&&(n===l.FLOAT&&(s=l.RG32F),n===l.HALF_FLOAT&&(s=l.RG16F),n===l.UNSIGNED_BYTE&&(s=l.RG8),n===l.UNSIGNED_SHORT&&o&&(s=o.RG16_EXT),n===l.SHORT&&o&&(s=o.RG16_SNORM_EXT)),t===l.RG_INTEGER&&(n===l.UNSIGNED_BYTE&&(s=l.RG8UI),n===l.UNSIGNED_SHORT&&(s=l.RG16UI),n===l.UNSIGNED_INT&&(s=l.RG32UI),n===l.BYTE&&(s=l.RG8I),n===l.SHORT&&(s=l.RG16I),n===l.INT&&(s=l.RG32I)),t===l.RGB_INTEGER&&(n===l.UNSIGNED_BYTE&&(s=l.RGB8UI),n===l.UNSIGNED_SHORT&&(s=l.RGB16UI),n===l.UNSIGNED_INT&&(s=l.RGB32UI),n===l.BYTE&&(s=l.RGB8I),n===l.SHORT&&(s=l.RGB16I),n===l.INT&&(s=l.RGB32I)),t===l.RGBA_INTEGER&&(n===l.UNSIGNED_BYTE&&(s=l.RGBA8UI),n===l.UNSIGNED_SHORT&&(s=l.RGBA16UI),n===l.UNSIGNED_INT&&(s=l.RGBA32UI),n===l.BYTE&&(s=l.RGBA8I),n===l.SHORT&&(s=l.RGBA16I),n===l.INT&&(s=l.RGBA32I)),t===l.RGB&&(n===l.UNSIGNED_SHORT&&o&&(s=o.RGB16_EXT),n===l.SHORT&&o&&(s=o.RGB16_SNORM_EXT),n===l.UNSIGNED_INT_5_9_9_9_REV&&(s=l.RGB9_E5),n===l.UNSIGNED_INT_10F_11F_11F_REV&&(s=l.R11F_G11F_B10F)),t===l.RGBA){let e=a?mt:Cn.getTransfer(i);n===l.FLOAT&&(s=l.RGBA32F),n===l.HALF_FLOAT&&(s=l.RGBA16F),n===l.UNSIGNED_BYTE&&(s=e===`srgb`?l.SRGB8_ALPHA8:l.RGBA8),n===l.UNSIGNED_SHORT&&o&&(s=o.RGBA16_EXT),n===l.SHORT&&o&&(s=o.RGBA16_SNORM_EXT),n===l.UNSIGNED_SHORT_4_4_4_4&&(s=l.RGBA4),n===l.UNSIGNED_SHORT_5_5_5_1&&(s=l.RGB5_A1)}return(s===l.R16F||s===l.R32F||s===l.RG16F||s===l.RG32F||s===l.RGBA16F||s===l.RGBA32F)&&u.get(`EXT_color_buffer_float`),s}function te(e,t){let n;return e?t===null||t===1014||t===1020?n=l.DEPTH24_STENCIL8:t===1015?n=l.DEPTH32F_STENCIL8:t===1012&&(n=l.DEPTH24_STENCIL8,L(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):t===null||t===1014||t===1020?n=l.DEPTH_COMPONENT24:t===1015?n=l.DEPTH_COMPONENT32F:t===1012&&(n=l.DEPTH_COMPONENT16),n}function M(e,t){return k(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function ne(e){let t=new WeakRef(e);f.get(e).__ref=t,C.add(t),w.register(e,t,t)}function N(e){let t=f.get(e).__ref;t!==void 0&&(C.delete(t),w.unregister(t))}function re(e){ie(e.target)}function P(e){ae(e.target)}function ie(e){e.removeEventListener(`dispose`,re),N(e),oe(e),e.isVideoTexture&&y.delete(e),e.isHTMLTexture&&b.delete(e)}function ae(e){e.removeEventListener(`dispose`,P),N(e),ce(e)}function oe(e){let t=f.get(e);if(t.__webglInit===void 0)return;let n=e.source,r=S.get(n);if(r){let i=r[t.__cacheKey];i.usedTimes--,i.usedTimes===0&&se(e),Object.keys(r).length===0&&S.delete(n)}f.remove(e)}function se(e){let t=f.get(e);l.deleteTexture(t.__webglTexture);let n=e.source,r=S.get(n);delete r[t.__cacheKey],h.memory.textures--}function ce(e){let t=f.get(e);t.__depthDisposeCallback&&t.__depthDisposeCallback();let n=e.depthTexture;if(n&&n.renderTarget===e&&ie(n),e.isWebGLCubeRenderTarget)for(let e=0;e<6;e++){if(Array.isArray(t.__webglFramebuffer[e]))for(let n=0;n<t.__webglFramebuffer[e].length;n++)l.deleteFramebuffer(t.__webglFramebuffer[e][n]);else l.deleteFramebuffer(t.__webglFramebuffer[e]);t.__webglDepthbuffer&&l.deleteRenderbuffer(t.__webglDepthbuffer[e])}else{if(Array.isArray(t.__webglFramebuffer))for(let e=0;e<t.__webglFramebuffer.length;e++)l.deleteFramebuffer(t.__webglFramebuffer[e]);else l.deleteFramebuffer(t.__webglFramebuffer);if(t.__webglDepthbuffer&&l.deleteRenderbuffer(t.__webglDepthbuffer),t.__webglMultisampledFramebuffer&&l.deleteFramebuffer(t.__webglMultisampledFramebuffer),t.__webglColorRenderbuffer)for(let e=0;e<t.__webglColorRenderbuffer.length;e++)t.__webglColorRenderbuffer[e]&&l.deleteRenderbuffer(t.__webglColorRenderbuffer[e]);t.__webglDepthRenderbuffer&&l.deleteRenderbuffer(t.__webglDepthRenderbuffer)}let r=e.textures;for(let e=0,t=r.length;e<t;e++){let t=f.get(r[e]);t.__webglTexture&&(l.deleteTexture(t.__webglTexture),h.memory.textures--),f.remove(r[e])}f.remove(e)}let le=0;function ue(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function de(e,t){let n=f.get(e);if(e.isVideoTexture&&function(e){let t=h.render.frame;y.get(e)!==t&&(y.set(e,t),e.update())}(e),e.isRenderTargetTexture===!1&&e.isExternalTexture!==!0&&e.version>0&&n.__version!==e.version){let r=e.image;if(r===null)L(`WebGLRenderer: Texture marked for update but no image data found.`);else if(r.complete===!1)L(`WebGLRenderer: Texture marked for update but image is incomplete`);else{be(n,e,t);return}}else e.isExternalTexture&&(n.__webglTexture=e.sourceTexture?e.sourceTexture:null);d.bindTexture(l.TEXTURE_2D,n.__webglTexture,l.TEXTURE0+t)}function fe(e,t){let n=f.get(e);e.version>0&&n.__version!==e.version?xe(n,e,t):d.bindTexture(l.TEXTURE_CUBE_MAP,n.__webglTexture,l.TEXTURE0+t)}let pe={[e]:l.REPEAT,[t]:l.CLAMP_TO_EDGE,[n]:l.MIRRORED_REPEAT},me={[r]:l.NEAREST,[i]:l.NEAREST_MIPMAP_NEAREST,[a]:l.NEAREST_MIPMAP_LINEAR,[o]:l.LINEAR,[s]:l.LINEAR_MIPMAP_NEAREST,[c]:l.LINEAR_MIPMAP_LINEAR},he={512:l.NEVER,519:l.ALWAYS,513:l.LESS,515:l.LEQUAL,514:l.EQUAL,518:l.GEQUAL,516:l.GREATER,517:l.NOTEQUAL};function ge(e,t){if(t.type===1015&&u.has(`OES_texture_float_linear`)===!1&&(t.magFilter===1006||t.magFilter===1007||t.magFilter===1005||t.magFilter===1008||t.minFilter===1006||t.minFilter===1007||t.minFilter===1005||t.minFilter===1008)&&L(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.`),l.texParameteri(e,l.TEXTURE_WRAP_S,pe[t.wrapS]),l.texParameteri(e,l.TEXTURE_WRAP_T,pe[t.wrapT]),(e===l.TEXTURE_3D||e===l.TEXTURE_2D_ARRAY)&&l.texParameteri(e,l.TEXTURE_WRAP_R,pe[t.wrapR]),l.texParameteri(e,l.TEXTURE_MAG_FILTER,me[t.magFilter]),l.texParameteri(e,l.TEXTURE_MIN_FILTER,me[t.minFilter]),t.compareFunction&&(l.texParameteri(e,l.TEXTURE_COMPARE_MODE,l.COMPARE_REF_TO_TEXTURE),l.texParameteri(e,l.TEXTURE_COMPARE_FUNC,he[t.compareFunction])),u.has(`EXT_texture_filter_anisotropic`)===!0){if(t.magFilter===1003||t.minFilter!==1005&&t.minFilter!==1008||t.type===1015&&u.has(`OES_texture_float_linear`)===!1)return;if(t.anisotropy>1||f.get(t).__currentAnisotropy){let n=u.get(`EXT_texture_filter_anisotropic`);l.texParameterf(e,n.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(t.anisotropy,p.getMaxAnisotropy())),f.get(t).__currentAnisotropy=t.anisotropy}}}function _e(e,t){let n=!1;e.__webglInit===void 0&&(e.__webglInit=!0,t.addEventListener(`dispose`,re),ne(t));let r=t.source,i=S.get(r);i===void 0&&(i={},S.set(r,i));let a=ue(t);if(a!==e.__cacheKey){i[a]===void 0&&(i[a]={texture:l.createTexture(),usedTimes:0},h.memory.textures++,n=!0),i[a].usedTimes++;let r=i[e.__cacheKey];r!==void 0&&(i[e.__cacheKey].usedTimes--,r.usedTimes===0&&se(t)),e.__cacheKey=a,e.__webglTexture=i[a].texture}return n}function ve(e,t,n){return Math.floor(Math.floor(e/n)/t)}function ye(e,t,n,r){let i=e.updateRanges;if(i.length===0)d.texSubImage2D(l.TEXTURE_2D,0,0,0,t.width,t.height,n,r,t.data);else{i.sort((e,t)=>e.start-t.start);let a=0;for(let e=1;e<i.length;e++){let n=i[a],r=i[e],o=n.start+n.count,s=ve(r.start,t.width,4),c=ve(n.start,t.width,4);r.start<=o+1&&s===c&&ve(r.start+r.count-1,t.width,4)===s?n.count=Math.max(n.count,r.start+r.count-n.start):(++a,i[a]=r)}i.length=a+1;let o=d.getParameter(l.UNPACK_ROW_LENGTH),s=d.getParameter(l.UNPACK_SKIP_PIXELS),c=d.getParameter(l.UNPACK_SKIP_ROWS);d.pixelStorei(l.UNPACK_ROW_LENGTH,t.width);for(let e=0,a=i.length;e<a;e++){let a=i[e],o=Math.floor(a.start/4),s=Math.ceil(a.count/4),c=o%t.width,u=Math.floor(o/t.width),f=s;d.pixelStorei(l.UNPACK_SKIP_PIXELS,c),d.pixelStorei(l.UNPACK_SKIP_ROWS,u),d.texSubImage2D(l.TEXTURE_2D,0,c,u,f,1,n,r,t.data)}e.clearUpdateRanges(),d.pixelStorei(l.UNPACK_ROW_LENGTH,o),d.pixelStorei(l.UNPACK_SKIP_PIXELS,s),d.pixelStorei(l.UNPACK_SKIP_ROWS,c)}}function be(e,t,n){let r=l.TEXTURE_2D;(t.isDataArrayTexture||t.isCompressedArrayTexture)&&(r=l.TEXTURE_2D_ARRAY),t.isData3DTexture&&(r=l.TEXTURE_3D);let i=_e(e,t),a=t.source;d.bindTexture(r,e.__webglTexture,l.TEXTURE0+n);let o=f.get(a);if(a.version!==o.__version||i===!0){if(d.activeTexture(l.TEXTURE0+n),!(typeof ImageBitmap<`u`&&t.image instanceof ImageBitmap)){let e=Cn.getPrimaries(Cn.workingColorSpace),n=t.colorSpace===``?null:Cn.getPrimaries(t.colorSpace),r=t.colorSpace===``||e===n?l.NONE:l.BROWSER_DEFAULT_WEBGL;d.pixelStorei(l.UNPACK_FLIP_Y_WEBGL,t.flipY),d.pixelStorei(l.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),d.pixelStorei(l.UNPACK_COLORSPACE_CONVERSION_WEBGL,r)}d.pixelStorei(l.UNPACK_ALIGNMENT,t.unpackAlignment);let e=O(t.image,!1,p.maxTextureSize);e=nt(t,e);let s=m.convert(t.format,t.colorSpace),c=m.convert(t.type),u=j(t.internalFormat,s,c,t.normalized,t.colorSpace,t.isVideoTexture);ge(r,t);let f,h=t.mipmaps,g=t.isVideoTexture!==!0,_=o.__version===void 0||i===!0,v=a.dataReady,y=M(t,e);if(t.isDepthTexture)u=te(t.format===E,t.type),_&&(g?d.texStorage2D(l.TEXTURE_2D,1,u,e.width,e.height):d.texImage2D(l.TEXTURE_2D,0,u,e.width,e.height,0,s,c,null));else if(t.isDataTexture){if(h.length>0){g&&_&&d.texStorage2D(l.TEXTURE_2D,y,u,h[0].width,h[0].height);for(let e=0,t=h.length;e<t;e++)f=h[e],g?v&&d.texSubImage2D(l.TEXTURE_2D,e,0,0,f.width,f.height,s,c,f.data):d.texImage2D(l.TEXTURE_2D,e,u,f.width,f.height,0,s,c,f.data);t.generateMipmaps=!1}else g?(_&&d.texStorage2D(l.TEXTURE_2D,y,u,e.width,e.height),v&&ye(t,e,s,c)):d.texImage2D(l.TEXTURE_2D,0,u,e.width,e.height,0,s,c,e.data)}else if(t.isCompressedTexture){if(t.isCompressedArrayTexture){g&&_&&d.texStorage3D(l.TEXTURE_2D_ARRAY,y,u,h[0].width,h[0].height,e.depth);for(let n=0,r=h.length;n<r;n++)if(f=h[n],t.format!==1023){if(s!==null){if(g){if(v){if(t.layerUpdates.size>0){let e=vf(f.width,f.height,t.format,t.type);for(let r of t.layerUpdates){let t=f.data.subarray(r*e/f.data.BYTES_PER_ELEMENT,(r+1)*e/f.data.BYTES_PER_ELEMENT);d.compressedTexSubImage3D(l.TEXTURE_2D_ARRAY,n,0,0,r,f.width,f.height,1,s,t)}}else d.compressedTexSubImage3D(l.TEXTURE_2D_ARRAY,n,0,0,0,f.width,f.height,e.depth,s,f.data)}}else d.compressedTexImage3D(l.TEXTURE_2D_ARRAY,n,u,f.width,f.height,e.depth,0,f.data,0,0)}else L(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else g?v&&d.texSubImage3D(l.TEXTURE_2D_ARRAY,n,0,0,0,f.width,f.height,e.depth,s,c,f.data):d.texImage3D(l.TEXTURE_2D_ARRAY,n,u,f.width,f.height,e.depth,0,s,c,f.data);t.layerUpdates.size>0&&t.clearLayerUpdates()}else{g&&_&&d.texStorage2D(l.TEXTURE_2D,y,u,h[0].width,h[0].height);for(let e=0,n=h.length;e<n;e++)f=h[e],t.format===1023?g?v&&d.texSubImage2D(l.TEXTURE_2D,e,0,0,f.width,f.height,s,c,f.data):d.texImage2D(l.TEXTURE_2D,e,u,f.width,f.height,0,s,c,f.data):s===null?L(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):g?v&&d.compressedTexSubImage2D(l.TEXTURE_2D,e,0,0,f.width,f.height,s,f.data):d.compressedTexImage2D(l.TEXTURE_2D,e,u,f.width,f.height,0,f.data)}}else if(t.isDataArrayTexture){if(g){if(_&&d.texStorage3D(l.TEXTURE_2D_ARRAY,y,u,e.width,e.height,e.depth),v){if(t.layerUpdates.size>0){let n=vf(e.width,e.height,t.format,t.type);for(let r of t.layerUpdates){let t=e.data.subarray(r*n/e.data.BYTES_PER_ELEMENT,(r+1)*n/e.data.BYTES_PER_ELEMENT);d.texSubImage3D(l.TEXTURE_2D_ARRAY,0,0,0,r,e.width,e.height,1,s,c,t)}t.clearLayerUpdates()}else d.texSubImage3D(l.TEXTURE_2D_ARRAY,0,0,0,0,e.width,e.height,e.depth,s,c,e.data)}}else d.texImage3D(l.TEXTURE_2D_ARRAY,0,u,e.width,e.height,e.depth,0,s,c,e.data)}else if(t.isData3DTexture)g?(_&&d.texStorage3D(l.TEXTURE_3D,y,u,e.width,e.height,e.depth),v&&d.texSubImage3D(l.TEXTURE_3D,0,0,0,0,e.width,e.height,e.depth,s,c,e.data)):d.texImage3D(l.TEXTURE_3D,0,u,e.width,e.height,e.depth,0,s,c,e.data);else if(t.isFramebufferTexture){if(_){if(g)d.texStorage2D(l.TEXTURE_2D,y,u,e.width,e.height);else{let t=e.width,n=e.height;for(let e=0;e<y;e++)d.texImage2D(l.TEXTURE_2D,e,u,t,n,0,s,c,null),t>>=1,n>>=1}}}else if(t.isHTMLTexture){if(`texElementImage2D`in l){let n=l.canvas;if(n.hasAttribute(`layoutsubtree`)||n.setAttribute(`layoutsubtree`,`true`),e.parentNode!==n){n.appendChild(e),b.add(t),n.onpaint=e=>{let t=e.changedElements;for(let e of b)t.includes(e.image)&&(e.needsUpdate=!0)},n.requestPaint();return}if(l.texElementImage2D.length===3)l.texElementImage2D(l.TEXTURE_2D,l.RGBA8,e);else{let t=l.RGBA,n=l.RGBA,r=l.UNSIGNED_BYTE;l.texElementImage2D(l.TEXTURE_2D,0,t,n,r,e)}l.texParameteri(l.TEXTURE_2D,l.TEXTURE_MIN_FILTER,l.LINEAR),l.texParameteri(l.TEXTURE_2D,l.TEXTURE_WRAP_S,l.CLAMP_TO_EDGE),l.texParameteri(l.TEXTURE_2D,l.TEXTURE_WRAP_T,l.CLAMP_TO_EDGE)}}else if(h.length>0){if(g&&_){let e=rt(h[0]);d.texStorage2D(l.TEXTURE_2D,y,u,e.width,e.height)}for(let e=0,t=h.length;e<t;e++)f=h[e],g?v&&d.texSubImage2D(l.TEXTURE_2D,e,0,0,s,c,f):d.texImage2D(l.TEXTURE_2D,e,u,s,c,f);t.generateMipmaps=!1}else if(g){if(_){let t=rt(e);d.texStorage2D(l.TEXTURE_2D,y,u,t.width,t.height)}v&&d.texSubImage2D(l.TEXTURE_2D,0,0,0,s,c,e)}else d.texImage2D(l.TEXTURE_2D,0,u,s,c,e);k(t)&&t.mipmapsAutoUpdate===!0&&A(r),o.__version=a.version,t.onUpdate&&t.onUpdate(t)}e.__version=t.version}function xe(e,t,n){if(t.image.length!==6)return;let r=_e(e,t),i=t.source;d.bindTexture(l.TEXTURE_CUBE_MAP,e.__webglTexture,l.TEXTURE0+n);let a=f.get(i);if(i.version!==a.__version||r===!0){d.activeTexture(l.TEXTURE0+n);let e=Cn.getPrimaries(Cn.workingColorSpace),o=t.colorSpace===``?null:Cn.getPrimaries(t.colorSpace),s=t.colorSpace===``||e===o?l.NONE:l.BROWSER_DEFAULT_WEBGL;d.pixelStorei(l.UNPACK_FLIP_Y_WEBGL,t.flipY),d.pixelStorei(l.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),d.pixelStorei(l.UNPACK_ALIGNMENT,t.unpackAlignment),d.pixelStorei(l.UNPACK_COLORSPACE_CONVERSION_WEBGL,s);let c=t.isCompressedTexture||t.image[0].isCompressedTexture,u=t.image[0]&&t.image[0].isDataTexture,f=[];for(let e=0;e<6;e++)!c&&!u?f[e]=O(t.image[e],!0,p.maxCubemapSize):f[e]=u?t.image[e].image:t.image[e],f[e]=nt(t,f[e]);let h=f[0],g=m.convert(t.format,t.colorSpace),_=m.convert(t.type),v=j(t.internalFormat,g,_,t.normalized,t.colorSpace),y=t.isVideoTexture!==!0,b=a.__version===void 0||r===!0,x=i.dataReady,S=M(t,h),C;if(ge(l.TEXTURE_CUBE_MAP,t),t.isDepthTexture){if(v=te(t.format===E,t.type),b){if(y)d.texStorage2D(l.TEXTURE_CUBE_MAP,1,v,h.width,h.height);else for(let e=0;e<6;e++)d.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,v,h.width,h.height,0,g,_,null)}}else if(c){y&&b&&d.texStorage2D(l.TEXTURE_CUBE_MAP,S,v,h.width,h.height);for(let e=0;e<6;e++){C=f[e].mipmaps;for(let n=0;n<C.length;n++){let r=C[n];t.format===1023?y?x&&d.texSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,n,0,0,r.width,r.height,g,_,r.data):d.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,n,v,r.width,r.height,0,g,_,r.data):g===null?L(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):y?x&&d.compressedTexSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,n,0,0,r.width,r.height,g,r.data):d.compressedTexImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,n,v,r.width,r.height,0,r.data)}}}else{if(C=t.mipmaps,y&&b){C.length>0&&S++;let e=rt(f[0]);d.texStorage2D(l.TEXTURE_CUBE_MAP,S,v,e.width,e.height)}for(let e=0;e<6;e++)if(u){y?x&&d.texSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,0,0,f[e].width,f[e].height,g,_,f[e].data):d.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,v,f[e].width,f[e].height,0,g,_,f[e].data);for(let t=0;t<C.length;t++){let n=C[t].image[e].image;y?x&&d.texSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,t+1,0,0,n.width,n.height,g,_,n.data):d.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,t+1,v,n.width,n.height,0,g,_,n.data)}}else{y?x&&d.texSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,0,0,g,_,f[e]):d.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,v,g,_,f[e]);for(let t=0;t<C.length;t++){let n=C[t];y?x&&d.texSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,t+1,0,0,g,_,n.image[e]):d.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,t+1,v,g,_,n.image[e])}}}k(t)&&t.mipmapsAutoUpdate===!0&&A(l.TEXTURE_CUBE_MAP),a.__version=i.version,t.onUpdate&&t.onUpdate(t)}e.__version=t.version}function Se(e,t,n,r,i,a){let o=m.convert(n.format,n.colorSpace),s=m.convert(n.type),c=j(n.internalFormat,o,s,n.normalized,n.colorSpace),u=f.get(t),p=f.get(n);if(p.__renderTarget=t,!u.__hasExternalTextures){let e=Math.max(1,t.width>>a),n=Math.max(1,t.height>>a);i===l.TEXTURE_3D||i===l.TEXTURE_2D_ARRAY?d.texImage3D(i,a,c,e,n,t.depth,0,o,s,null):d.texImage2D(i,a,c,e,n,0,o,s,null)}d.bindFramebuffer(l.FRAMEBUFFER,e),tt(t)?g.framebufferTexture2DMultisampleEXT(l.FRAMEBUFFER,r,i,p.__webglTexture,0,et(t)):(i===l.TEXTURE_2D||i>=l.TEXTURE_CUBE_MAP_POSITIVE_X&&i<=l.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&l.framebufferTexture2D(l.FRAMEBUFFER,r,i,p.__webglTexture,a),d.bindFramebuffer(l.FRAMEBUFFER,null)}function Ce(e,t,n){if(l.bindRenderbuffer(l.RENDERBUFFER,e),t.depthBuffer){let r=t.depthTexture,i=r&&r.isDepthTexture?r.type:null,a=te(t.stencilBuffer,i),o=t.stencilBuffer?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT;tt(t)?g.renderbufferStorageMultisampleEXT(l.RENDERBUFFER,et(t),a,t.width,t.height):n?l.renderbufferStorageMultisample(l.RENDERBUFFER,et(t),a,t.width,t.height):l.renderbufferStorage(l.RENDERBUFFER,a,t.width,t.height),l.framebufferRenderbuffer(l.FRAMEBUFFER,o,l.RENDERBUFFER,e)}else{let e=t.textures;for(let r=0;r<e.length;r++){let i=e[r],a=m.convert(i.format,i.colorSpace),o=m.convert(i.type),s=j(i.internalFormat,a,o,i.normalized,i.colorSpace);tt(t)?g.renderbufferStorageMultisampleEXT(l.RENDERBUFFER,et(t),s,t.width,t.height):n?l.renderbufferStorageMultisample(l.RENDERBUFFER,et(t),s,t.width,t.height):l.renderbufferStorage(l.RENDERBUFFER,s,t.width,t.height)}}l.bindRenderbuffer(l.RENDERBUFFER,null)}function we(e,t,n){let r=t.isWebGLCubeRenderTarget===!0;if(d.bindFramebuffer(l.FRAMEBUFFER,e),!(t.depthTexture&&t.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let i=f.get(t.depthTexture);i.__renderTarget=t;let a=r?t.depthTexture.image[0]:t.depthTexture.image;i.__webglTexture&&a.width===t.width&&a.height===t.height||(a.width=t.width,a.height=t.height,t.depthTexture.needsUpdate=!0),r?fe(t.depthTexture,0):de(t.depthTexture,0);let o=i.__webglTexture,s=et(t),c=r?l.TEXTURE_CUBE_MAP_POSITIVE_X+n:l.TEXTURE_2D,u=t.depthTexture.format===1027?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT;if(t.depthTexture.format===1026)tt(t)?g.framebufferTexture2DMultisampleEXT(l.FRAMEBUFFER,u,c,o,0,s):l.framebufferTexture2D(l.FRAMEBUFFER,u,c,o,0);else if(t.depthTexture.format===1027)tt(t)?g.framebufferTexture2DMultisampleEXT(l.FRAMEBUFFER,u,c,o,0,s):l.framebufferTexture2D(l.FRAMEBUFFER,u,c,o,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function Te(e){let t=f.get(e),n=e.isWebGLCubeRenderTarget===!0;if(t.__boundDepthTexture!==e.depthTexture){let n=e.depthTexture;if(t.__depthDisposeCallback&&t.__depthDisposeCallback(),n){let e=()=>{delete t.__boundDepthTexture,delete t.__depthDisposeCallback,n.removeEventListener(`dispose`,e)};n.addEventListener(`dispose`,e),t.__depthDisposeCallback=e}t.__boundDepthTexture=n}if(e.depthTexture&&!t.__autoAllocateDepthBuffer){if(n)for(let n=0;n<6;n++)we(t.__webglFramebuffer[n],e,n);else e.texture.mipmaps.length>0?we(t.__webglFramebuffer[0],e,0):we(t.__webglFramebuffer,e,0)}else if(n){t.__webglDepthbuffer=[];for(let n=0;n<6;n++)if(d.bindFramebuffer(l.FRAMEBUFFER,t.__webglFramebuffer[n]),t.__webglDepthbuffer[n]===void 0)t.__webglDepthbuffer[n]=l.createRenderbuffer(),Ce(t.__webglDepthbuffer[n],e,!1);else{let r=e.stencilBuffer?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT,i=t.__webglDepthbuffer[n];l.bindRenderbuffer(l.RENDERBUFFER,i),l.framebufferRenderbuffer(l.FRAMEBUFFER,r,l.RENDERBUFFER,i)}}else if(e.texture.mipmaps.length>0?d.bindFramebuffer(l.FRAMEBUFFER,t.__webglFramebuffer[0]):d.bindFramebuffer(l.FRAMEBUFFER,t.__webglFramebuffer),t.__webglDepthbuffer===void 0)t.__webglDepthbuffer=l.createRenderbuffer(),Ce(t.__webglDepthbuffer,e,!1);else{let n=e.stencilBuffer?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT,r=t.__webglDepthbuffer;l.bindRenderbuffer(l.RENDERBUFFER,r),l.framebufferRenderbuffer(l.FRAMEBUFFER,n,l.RENDERBUFFER,r)}d.bindFramebuffer(l.FRAMEBUFFER,null)}let Ee=[];function et(e){return Math.min(p.maxSamples,e.samples)}function tt(e){let t=f.get(e);return e.samples>0&&u.has(`WEBGL_multisampled_render_to_texture`)===!0&&t.__useRenderToTexture!==!1}function nt(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(Cn.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&L(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):Et(`WebGLTextures: Unsupported texture color space:`,n)),t}function rt(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(v.width=e.naturalWidth||e.width,v.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(v.width=e.displayWidth,v.height=e.displayHeight):(v.width=e.width,v.height=e.height),v}this.allocateTextureUnit=function(){let e=le;return e>=p.maxTextures&&L(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+p.maxTextures),le+=1,e},this.resetTextureUnits=function(){le=0},this.getTextureUnits=function(){return le},this.setTextureUnits=function(e){le=e},this.setTexture2D=de,this.setTexture2DArray=function(e,t){let n=f.get(e);e.isRenderTargetTexture===!1&&e.version>0&&n.__version!==e.version?be(n,e,t):(e.isExternalTexture&&(n.__webglTexture=e.sourceTexture?e.sourceTexture:null),d.bindTexture(l.TEXTURE_2D_ARRAY,n.__webglTexture,l.TEXTURE0+t))},this.setTexture3D=function(e,t){let n=f.get(e);e.isRenderTargetTexture===!1&&e.version>0&&n.__version!==e.version?be(n,e,t):d.bindTexture(l.TEXTURE_3D,n.__webglTexture,l.TEXTURE0+t)},this.setTextureCube=fe,this.rebindTextures=function(e,t,n){let r=f.get(e);t!==void 0&&Se(r.__webglFramebuffer,e,e.texture,l.COLOR_ATTACHMENT0,l.TEXTURE_2D,0),n!==void 0&&Te(e)},this.setupRenderTarget=function(e){let t=e.texture,n=f.get(e),r=f.get(t);e.addEventListener(`dispose`,P),ne(e);let i=e.textures,a=e.isWebGLCubeRenderTarget===!0,o=i.length>1;if(o||(r.__webglTexture===void 0&&(r.__webglTexture=l.createTexture()),r.__version=t.version,h.memory.textures++),a){n.__webglFramebuffer=[];for(let e=0;e<6;e++)if(t.mipmaps.length>0){n.__webglFramebuffer[e]=[];for(let r=0;r<t.mipmaps.length;r++)n.__webglFramebuffer[e][r]=l.createFramebuffer()}else n.__webglFramebuffer[e]=l.createFramebuffer()}else{if(t.mipmaps.length>0){n.__webglFramebuffer=[];for(let e=0;e<t.mipmaps.length;e++)n.__webglFramebuffer[e]=l.createFramebuffer()}else n.__webglFramebuffer=l.createFramebuffer();if(o)for(let e=0,t=i.length;e<t;e++){let t=f.get(i[e]);t.__webglTexture===void 0&&(t.__webglTexture=l.createTexture(),h.memory.textures++)}if(e.samples>0&&tt(e)===!1){n.__webglMultisampledFramebuffer=l.createFramebuffer(),n.__webglColorRenderbuffer=[],d.bindFramebuffer(l.FRAMEBUFFER,n.__webglMultisampledFramebuffer);for(let t=0;t<i.length;t++){let r=i[t];n.__webglColorRenderbuffer[t]=l.createRenderbuffer(),l.bindRenderbuffer(l.RENDERBUFFER,n.__webglColorRenderbuffer[t]);let a=m.convert(r.format,r.colorSpace),o=m.convert(r.type),s=j(r.internalFormat,a,o,r.normalized,r.colorSpace,e.isXRRenderTarget===!0),c=et(e);l.renderbufferStorageMultisample(l.RENDERBUFFER,c,s,e.width,e.height),l.framebufferRenderbuffer(l.FRAMEBUFFER,l.COLOR_ATTACHMENT0+t,l.RENDERBUFFER,n.__webglColorRenderbuffer[t])}l.bindRenderbuffer(l.RENDERBUFFER,null),e.depthBuffer&&(n.__webglDepthRenderbuffer=l.createRenderbuffer(),Ce(n.__webglDepthRenderbuffer,e,!0)),d.bindFramebuffer(l.FRAMEBUFFER,null)}}if(a){d.bindTexture(l.TEXTURE_CUBE_MAP,r.__webglTexture),ge(l.TEXTURE_CUBE_MAP,t);for(let r=0;r<6;r++)if(t.mipmaps.length>0)for(let i=0;i<t.mipmaps.length;i++)Se(n.__webglFramebuffer[r][i],e,t,l.COLOR_ATTACHMENT0,l.TEXTURE_CUBE_MAP_POSITIVE_X+r,i);else Se(n.__webglFramebuffer[r],e,t,l.COLOR_ATTACHMENT0,l.TEXTURE_CUBE_MAP_POSITIVE_X+r,0);k(t)?A(l.TEXTURE_CUBE_MAP):t.mipmaps.length>0&&l.texParameteri(l.TEXTURE_CUBE_MAP,l.TEXTURE_MAX_LEVEL,t.mipmaps.length-1),d.unbindTexture()}else if(o){for(let t=0,r=i.length;t<r;t++){let r=i[t],a=f.get(r),o=l.TEXTURE_2D;(e.isWebGL3DRenderTarget||e.isWebGLArrayRenderTarget)&&(o=e.isWebGL3DRenderTarget?l.TEXTURE_3D:l.TEXTURE_2D_ARRAY),d.bindTexture(o,a.__webglTexture),ge(o,r),Se(n.__webglFramebuffer,e,r,l.COLOR_ATTACHMENT0+t,o,0),k(r)&&A(o)}d.unbindTexture()}else{let i=l.TEXTURE_2D;if((e.isWebGL3DRenderTarget||e.isWebGLArrayRenderTarget)&&(i=e.isWebGL3DRenderTarget?l.TEXTURE_3D:l.TEXTURE_2D_ARRAY),d.bindTexture(i,r.__webglTexture),ge(i,t),t.mipmaps.length>0)for(let r=0;r<t.mipmaps.length;r++)Se(n.__webglFramebuffer[r],e,t,l.COLOR_ATTACHMENT0,i,r);else Se(n.__webglFramebuffer,e,t,l.COLOR_ATTACHMENT0,i,0);k(t)?A(i):t.mipmaps.length>0&&l.texParameteri(i,l.TEXTURE_MAX_LEVEL,t.mipmaps.length-1),d.unbindTexture()}e.depthBuffer&&Te(e)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let n=0,r=t.length;n<r;n++){let r=t[n];if(k(r)&&r.mipmapsAutoUpdate===!0){let t=ee(e),n=f.get(r).__webglTexture;d.bindTexture(t,n),A(t),d.unbindTexture()}}},this.updateMultisampleRenderTarget=function(e){if(e.samples>0){if(tt(e)===!1){let t=e.textures,n=e.width,r=e.height,i=l.COLOR_BUFFER_BIT,a=e.stencilBuffer?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT,o=f.get(e),s=t.length>1;if(s)for(let e=0;e<t.length;e++)d.bindFramebuffer(l.FRAMEBUFFER,o.__webglMultisampledFramebuffer),l.framebufferRenderbuffer(l.FRAMEBUFFER,l.COLOR_ATTACHMENT0+e,l.RENDERBUFFER,null),d.bindFramebuffer(l.FRAMEBUFFER,o.__webglFramebuffer),l.framebufferTexture2D(l.DRAW_FRAMEBUFFER,l.COLOR_ATTACHMENT0+e,l.TEXTURE_2D,null,0);d.bindFramebuffer(l.READ_FRAMEBUFFER,o.__webglMultisampledFramebuffer),e.texture.mipmaps.length>0?d.bindFramebuffer(l.DRAW_FRAMEBUFFER,o.__webglFramebuffer[0]):d.bindFramebuffer(l.DRAW_FRAMEBUFFER,o.__webglFramebuffer);for(let c=0;c<t.length;c++){if(e.resolveDepthBuffer&&(e.depthBuffer&&(i|=l.DEPTH_BUFFER_BIT),e.stencilBuffer&&e.resolveStencilBuffer&&(i|=l.STENCIL_BUFFER_BIT)),s){l.framebufferRenderbuffer(l.READ_FRAMEBUFFER,l.COLOR_ATTACHMENT0,l.RENDERBUFFER,o.__webglColorRenderbuffer[c]);let e=f.get(t[c]).__webglTexture;l.framebufferTexture2D(l.DRAW_FRAMEBUFFER,l.COLOR_ATTACHMENT0,l.TEXTURE_2D,e,0)}l.blitFramebuffer(0,0,n,r,0,0,n,r,i,l.NEAREST),_===!0&&(Ee.length=0,Ee.push(l.COLOR_ATTACHMENT0+c),e.depthBuffer&&e.storeMultisampledDepthBuffer===!1&&Ee.push(a),l.invalidateFramebuffer(l.READ_FRAMEBUFFER,Ee))}if(d.bindFramebuffer(l.READ_FRAMEBUFFER,null),d.bindFramebuffer(l.DRAW_FRAMEBUFFER,null),s)for(let e=0;e<t.length;e++){d.bindFramebuffer(l.FRAMEBUFFER,o.__webglMultisampledFramebuffer),l.framebufferRenderbuffer(l.FRAMEBUFFER,l.COLOR_ATTACHMENT0+e,l.RENDERBUFFER,o.__webglColorRenderbuffer[e]);let n=f.get(t[e]).__webglTexture;d.bindFramebuffer(l.FRAMEBUFFER,o.__webglFramebuffer),l.framebufferTexture2D(l.DRAW_FRAMEBUFFER,l.COLOR_ATTACHMENT0+e,l.TEXTURE_2D,n,0)}d.bindFramebuffer(l.DRAW_FRAMEBUFFER,o.__webglMultisampledFramebuffer)}else if(e.depthBuffer&&e.storeMultisampledDepthBuffer===!1&&_){let t=e.stencilBuffer?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT;l.invalidateFramebuffer(l.DRAW_FRAMEBUFFER,[t])}}},this.setupDepthRenderbuffer=Te,this.setupFrameBufferTexture=Se,this.useMultisampledRTT=tt,this.dispose=function(){for(let e of C){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?ae(t):ie(t))}C.clear(),b.clear()}}function u1(e,t){return{convert:function(n,r=``){let i,a=Cn.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if((i=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((i=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((i=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if((i=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((i=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((i=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((i=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}var d1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,f1=`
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

}`,p1=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new el(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new lu({vertexShader:d1,fragmentShader:f1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new V(new wl(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},m1=class extends rn{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,u=null,d=null,f=null,p=null,h=null,g=typeof XRWebGLBinding<`u`,_=new p1,v={},b=t.getContextAttributes(),x=null,S=null,C=[],D=[],O=new R,k=null,A=null,ee=new bd;ee.viewport=new sr;let j=new bd;j.viewport=new sr;let te=[ee,j],M=new of,ne=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=C[e];return t===void 0&&(t=new hi,C[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=C[e];return t===void 0&&(t=new hi,C[e]=t),t.getGripSpace()},this.getHand=function(e){let t=C[e];return t===void 0&&(t=new hi,C[e]=t),t.getHandSpace()};function re(e){let t=D.indexOf(e.inputSource);if(t===-1)return;let n=C[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function P(){r.removeEventListener(`select`,re),r.removeEventListener(`selectstart`,re),r.removeEventListener(`selectend`,re),r.removeEventListener(`squeeze`,re),r.removeEventListener(`squeezestart`,re),r.removeEventListener(`squeezeend`,re),r.removeEventListener(`end`,P),r.removeEventListener(`inputsourceschange`,ie);for(let e=0;e<C.length;e++){let t=D[e];t!==null&&(D[e]=null,C[e].disconnect(t))}ne=null,N=null,_.reset();for(let e in v)delete v[e];if(e.setRenderTarget(x),p=null,f=null,d=null,r=null,S=null,ce.stop(),n.isPresenting=!1,e.setPixelRatio(k),e.setSize(O.width,O.height,!1),A!==null){let e=A.camera;e.fov=A.fov,e.zoom=A.zoom,e.updateProjectionMatrix(),A=null}n.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&L(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&L(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return f===null?p:f},this.getBinding=function(){return d===null&&g&&(d=new XRWebGLBinding(r,t)),d},this.getFrame=function(){return h},this.getSession=function(){return r},this.setSession=async function(u){if((r=u)!==null){if(x=e.getRenderTarget(),r.addEventListener(`select`,re),r.addEventListener(`selectstart`,re),r.addEventListener(`selectend`,re),r.addEventListener(`squeeze`,re),r.addEventListener(`squeezestart`,re),r.addEventListener(`squeezeend`,re),r.addEventListener(`end`,P),r.addEventListener(`inputsourceschange`,ie),b.xrCompatible!==!0&&await t.makeXRCompatible(),k=e.getPixelRatio(),e.getSize(O),g&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;b.depth&&(o=b.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=b.stencil?E:T,a=b.stencil?y:m);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};d=this.getBinding(),f=d.createProjectionLayer(s),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),S=new lr(f.textureWidth,f.textureHeight,{format:w,type:l,depthTexture:new Tc(f.textureWidth,f.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:b.stencil,colorSpace:e.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let n={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:i};p=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),S=new lr(p.framebufferWidth,p.framebufferHeight,{format:w,type:l,colorSpace:e.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),ce.setContext(r),ce.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function ie(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=D.indexOf(n);r>=0&&(D[r]=null,C[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=D.indexOf(n);if(r===-1){for(let e=0;e<C.length;e++)if(e>=D.length){D.push(n),r=e;break}else if(D[e]===null){D[e]=n,r=e;break}if(r===-1)break}let i=C[r];i&&i.connect(n)}}function ae(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;_.texture!==null&&(_.depthNear>0&&(t=_.depthNear),_.depthFar>0&&(n=_.depthFar)),M.near=j.near=ee.near=t,M.far=j.far=ee.far=n,(ne!==M.near||N!==M.far)&&(r.updateRenderState({depthNear:M.near,depthFar:M.far}),ne=M.near,N=M.far),M.layers.mask=e.layers.mask|6,ee.layers.mask=M.layers.mask&-5,j.layers.mask=M.layers.mask&-3;let i=e.parent,a=M.cameras;ae(M,i);for(let e=0;e<a.length;e++)ae(a[e],i);M.projectionMatrix.copy(ee.projectionMatrix),M.projectionMatrixInverse.copy(ee.projectionMatrixInverse),A===null&&e.isPerspectiveCamera&&(A={camera:e,fov:e.fov,zoom:e.zoom}),oe(e,M,i)};function oe(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=sn*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(f!==null||p!==null)return s},this.setFoveation=function(e){s=e,f!==null&&(f.fixedFoveation=e),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=e)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(M)},this.getCameraTexture=function(e){return v[e]};let se=null,ce=new bf;ce.setAnimationLoop(function(t,i){if(u=i.getViewerPose(c||a),h=i,u!==null){let t=u.views;p!==null&&(e.setRenderTargetFramebuffer(S,p.framebuffer),e.setRenderTarget(S));let i=!1;t.length!==M.cameras.length&&(M.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(p!==null)a=p.getViewport(r);else{let t=d.getViewSubImage(f,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(S,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(S))}let o=te[n];o===void 0&&(o=new bd,o.layers.enable(n),o.viewport=new sr,te[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(M.matrix.copy(o.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),i===!0&&M.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&g){d=n.getBinding();let e=d.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&_.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&g){e.state.unbindTexture(),d=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=v[n];e||(e=new el,v[n]=e);let t=d.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<C.length;e++){let t=D[e],n=C[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}se&&se(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),h=null}),this.setAnimationLoop=function(e){se=e},this.dispose=function(){}}},h1=new fr,g1=new yn;g1.set(-1,0,0,0,1,0,0,0,1);function _1(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(h1.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(g1),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function i(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function a(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function o(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function s(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,au(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,c,l,u,d){c.isNodeMaterial?c.uniformsNeedUpdate=!1:c.isMeshBasicMaterial?r(e,c):c.isMeshLambertMaterial?(r(e,c),c.envMap&&(e.envMapIntensity.value=c.envMapIntensity)):c.isMeshToonMaterial?(r(e,c),function(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}(e,c)):c.isMeshPhongMaterial?(r(e,c),function(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}(e,c),c.envMap&&(e.envMapIntensity.value=c.envMapIntensity)):c.isMeshStandardMaterial?(r(e,c),o(e,c),c.isMeshPhysicalMaterial&&s(e,c,d)):c.isMeshMatcapMaterial?(r(e,c),function(e,t){t.matcap&&(e.matcap.value=t.matcap)}(e,c)):c.isMeshDepthMaterial?r(e,c):c.isMeshDistanceMaterial?(r(e,c),function(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}(e,c)):c.isMeshNormalMaterial?r(e,c):c.isLineBasicMaterial?(function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}(e,c),c.isLineDashedMaterial&&function(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}(e,c)):c.isPointsMaterial?i(e,c,l,u):c.isSpriteMaterial?a(e,c):c.isShadowMaterial?(e.color.value.copy(c.color),e.opacity.value=c.opacity):c.isShaderMaterial&&(c.uniformsNeedUpdate=!1)}}}function v1(e,t,n,r){let i={},a={};function o(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)s(t[n],e,n,a);else s(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function s(t,n,r,i){if(l(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=f(i,!0);c(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else c(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function c(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function l(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)u(i[n],e,n)===!0&&(t=!0);return t}return u(i,r,a)}function u(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function d(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=f(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function f(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?L(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):L(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function p(t){let n=t.target;n.removeEventListener(`dispose`,p),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])},update:function(n,s){let c=i[n.id];c===void 0&&(d(n),c=function(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}(n),i[n.id]=c,n.addEventListener(`dispose`,p));let l=s.program;r.updateUBOMapping(n,l);let u=t.render.frame;a[n.id]!==u&&(o(n),a[n.id]=u)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}}}var y1=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),b1=null;function x1(){return b1===null&&(b1=new lc(y1,16,16,k,g),b1.name=`DFG_LUT`,b1.minFilter=o,b1.magFilter=o,b1.wrapS=t,b1.wrapT=t,b1.generateMipmaps=!1,b1.needsUpdate=!0),b1}var S1=class{constructor(e={}){let{canvas:t=St(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:u=!1,powerPreference:d=`default`,failIfMajorPerformanceCaveat:p=!1,reversedDepthBuffer:h=!1,outputBufferType:b=l}=e;this.isWebGLRenderer=!0;let x;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);x=n.getContextAttributes().alpha}else x=a;let S=b,C=new Set([ee,A,O]),w=new Set([l,m,f,y,_,v]),T=new Uint32Array(4),E=new Int32Array(4),D={textures:[],min:[],max:[],resolution:[]},k=null,j=null,te=[],M=[],ne=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let N=this,re=!1,P=null,ie=null,ae=null,oe=null;this._outputColorSpace=ft;let se=0,ce=0,le=null,ue=-1,de=null,fe=new sr,pe=new sr,me=null,he=new B(0),ge=0,_e=t.width,ve=t.height,ye=1,be=null,xe=null,Se=new sr(0,0,_e,ve),Ce=new sr(0,0,_e,ve),we=!1,Te=new pc,Ee=new hc,et=!1,tt=!1,nt=new fr,rt=new z,it=new sr,at={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ot=!1;function st(){return le===null?ye:1}let F=n;function ct(e,n){return t.getContext(e,n)}let lt,ut,I,dt,pt,mt,ht,gt,_t,yt,bt,xt,Ct,Tt,en,nn,rn,an,on,sn,cn,ln,un;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:u,powerPreference:d,failIfMajorPerformanceCaveat:p};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r187`),t.addEventListener(`webglcontextlost`,pn,!1),t.addEventListener(`webglcontextrestored`,mn,!1),t.addEventListener(`webglcontextcreationerror`,hn,!1),F===null){let t=`webgl2`;if((F=ct(t,e))===null)throw ct(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}dn()}catch(e){throw t.removeEventListener(`webglcontextlost`,pn,!1),t.removeEventListener(`webglcontextrestored`,mn,!1),t.removeEventListener(`webglcontextcreationerror`,hn,!1),Et(`WebGLRenderer: `+e.message),e}function dn(){lt=new Cp(F),lt.init(),cn=new u1(F,lt),ut=new rp(F,lt,e,cn),I=new c1(F,lt),ut.reversedDepthBuffer&&h&&I.buffers.depth.setReversed(!0),ie=F.createFramebuffer(),ae=F.createFramebuffer(),oe=F.createFramebuffer(),dt=new Ep(F),pt=new h_,mt=new l1(F,lt,I,pt,ut,cn,dt),ht=new Sp(N),gt=new xf(F),ln=new tp(F,gt),_t=new wp(F,gt,dt,ln),yt=new tm(F,_t,gt,ln,dt),an=new em(F,ut,mt),en=new ip(pt),bt=new m_(N,ht,lt,ut,ln,en),xt=new _1(N,pt),Ct=new y_,Tt=new E_(lt),rn=new ep(N,ht,I,yt,x,s),nn=new s1(N,yt,ut),un=new v1(F,dt,ut,I),on=new np(F,lt,dt),sn=new Tp(F,lt,dt),dt.programs=bt.programs,N.capabilities=ut,N.extensions=lt,N.properties=pt,N.renderLists=Ct,N.shadowMap=nn,N.state=I,N.info=dt}S!==1009&&(ne=new rm(S,t.width,t.height,o,r,i));let fn=new m1(N,F);this.xr=fn,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let e=lt.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=lt.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return ye},this.setPixelRatio=function(e){e!==void 0&&(ye=e,this.setSize(_e,ve,!1))},this.getSize=function(e){return e.set(_e,ve)},this.setSize=function(e,n,r=!0){fn.isPresenting?L(`WebGLRenderer: Can't change size while VR device is presenting.`):(_e=e,ve=n,t.width=Math.floor(e*ye),t.height=Math.floor(n*ye),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),ne!==null&&ne.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(_e*ye,ve*ye).floor()},this.setDrawingBufferSize=function(e,n,r){_e=e,ve=n,ye=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(S===1009)Et(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){L(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}ne.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(fe)},this.getViewport=function(e){return e.copy(Se)},this.setViewport=function(e,t,n,r){e.isVector4?Se.set(e.x,e.y,e.z,e.w):Se.set(e,t,n,r),I.viewport(fe.copy(Se).multiplyScalar(st()).round())},this.getScissor=function(e){return e.copy(Ce)},this.setScissor=function(e,t,n,r){e.isVector4?Ce.set(e.x,e.y,e.z,e.w):Ce.set(e,t,n,r),I.scissor(pe.copy(Ce).multiplyScalar(st()).round())},this.getScissorTest=function(){return we},this.setScissorTest=function(e){I.setScissorTest(we=e)},this.setOpaqueSort=function(e){be=e},this.setTransparentSort=function(e){xe=e},this.getClearColor=function(e){return e.copy(rn.getClearColor())},this.setClearColor=function(){rn.setClearColor(...arguments)},this.getClearAlpha=function(){return rn.getClearAlpha()},this.setClearAlpha=function(){rn.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(le!==null){let t=le.texture.format;e=C.has(t)}if(e){let e=le.texture.type,t=w.has(e),n=rn.getClearColor(),r=rn.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(T[0]=i,T[1]=a,T[2]=o,T[3]=r,F.clearBufferuiv(F.COLOR,0,T)):(E[0]=i,E[1]=a,E[2]=o,E[3]=r,F.clearBufferiv(F.COLOR,0,E))}else r|=F.COLOR_BUFFER_BIT}t&&(r|=F.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&F.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),P=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,pn,!1),t.removeEventListener(`webglcontextrestored`,mn,!1),t.removeEventListener(`webglcontextcreationerror`,hn,!1),rn.dispose(),Ct.dispose(),Tt.dispose(),mt.dispose(),pt.dispose(),ht.dispose(),yt.dispose(),_t.dispose(),ln.dispose(),un.dispose(),bt.dispose(),fn.dispose(),fn.removeEventListener(`sessionstart`,vn),fn.removeEventListener(`sessionend`,yn),bn.stop()};function pn(e){e.preventDefault(),wt(`WebGLRenderer: Context Lost.`),re=!0}function mn(){wt(`WebGLRenderer: Context Restored.`),re=!1;let e=dt.autoReset,t=nn.enabled,n=nn.autoUpdate,r=nn.needsUpdate,i=nn.type;dn(),dt.autoReset=e,nn.enabled=t,nn.autoUpdate=n,nn.needsUpdate=r,nn.type=i}function hn(e){Et(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function R(e){let t=e.target;t.removeEventListener(`dispose`,R),function(e){(function(e){let t=pt.get(e).programs;t!==void 0&&(t.forEach(function(e){bt.releaseProgram(e)}),e.isShaderMaterial&&bt.releaseShaderCache(e))})(e),pt.remove(e)}(t)}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=at);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=ar(e,t,n,r,i);I.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if((c=_t.getWireframeAttribute(n))===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;ln.setup(i,r,s,n,c);let h,g=on;if(c!==null&&(h=gt.get(c),(g=sn).setIndex(h)),i.isMesh)r.wireframe===!0?(I.setLineWidth(r.wireframeLinewidth*st()),g.setMode(F.LINES)):g.setMode(F.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),I.setLineWidth(e*st()),i.isLineSegments?g.setMode(F.LINES):i.isLineLoop?g.setMode(F.LINE_LOOP):g.setMode(F.LINE_STRIP)}else i.isPoints?g.setMode(F.POINTS):i.isSprite&&g.setMode(F.TRIANGLES);if(i.isBatchedMesh){if(lt.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?gt.get(c).bytesPerElement:1,o=pt.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(F,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function gn(e,t,n,r){P!==null&&e.isNodeMaterial&&P.setObject(r,e),et===!0&&en.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,tr(e,t,r),e.side=0,e.needsUpdate=!0,tr(e,t,r),e.side=2):tr(e,t,r)}this.compile=function(e,t,n=null){n===null&&(n=e),P!==null&&P.renderStart(e,t,n),j=Tt.get(n),j.init(t),M.push(j),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(j.pushLight(e),e.castShadow&&j.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(j.pushLight(e),e.castShadow&&j.pushShadow(e))}),j.setupLights(),P!==null&&P.updateLights(j.state.lightsArray),tt=this.localClippingEnabled,(et=en.init(this.clippingPlanes,tt))===!0&&en.setGlobalState(this.clippingPlanes,t),P!==null&&nn.render(j.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];gn(o,n,t,e),r.add(o)}else gn(i,n,t,e),r.add(i)}}),j=M.pop(),P!==null&&P.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=pt.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}lt.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let _n=null;function vn(){bn.stop()}function yn(){bn.start()}let bn=new bf;bn.setAnimationLoop(function(e){_n&&_n(e)}),typeof self<`u`&&bn.setContext(self),this.setAnimationLoop=function(e){_n=e,fn.setAnimationLoop(e),e===null?bn.stop():bn.start()},fn.addEventListener(`sessionstart`,vn),fn.addEventListener(`sessionend`,yn),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){Et(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(re===!0)return;P!==null&&P.renderStart(e,t);let n=fn.enabled===!0&&fn.isPresenting===!0,r=ne!==null&&(le===null||n)&&ne.begin(N,le);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),fn.enabled===!0&&fn.isPresenting===!0&&(ne===null||ne.isCompositing()===!1)&&(fn.cameraAutoUpdate===!0&&fn.updateCamera(t),t=fn.getCamera()),e.isScene===!0&&e.onBeforeRender(N,e,t,le),j=Tt.get(e,M.length),j.init(t),j.state.textureUnits=mt.getTextureUnits(),M.push(j),nt.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?Ee.setFromArrayCamera(t):Te.setFromProjectionMatrix(nt,vt,t.reversedDepth),tt=this.localClippingEnabled,et=en.init(this.clippingPlanes,tt),k=Ct.get(e,te.length),k.init(),te.push(k),this.info.render.frame++,fn.enabled===!0&&fn.isPresenting===!0){let e=N.xr.getDepthSensingMesh();e!==null&&xn(e,t,-1/0,N.sortObjects)}xn(e,t,0,N.sortObjects),k.finish(),P!==null&&P.updateLights(j.state.lightsArray),N.sortObjects===!0&&k.sort(be,xe),(ot=fn.enabled===!1||fn.isPresenting===!1||fn.hasDepthSensing()===!1)&&rn.addToRenderList(k,e),this.info.autoReset===!0&&this.info.reset(),et===!0&&en.beginShadows();let i=j.state.shadowsArray;if(nn.render(i,e,t),et===!0&&en.endShadows(),(r&&ne.hasRenderPass())===!1){let n=k.opaque,r=k.transmissive;if(j.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)wn(n,r,e,i[t]);ot&&rn.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];Sn(k,e,n,n.viewport)}}else r.length>0&&wn(n,r,e,t),ot&&rn.render(e),Sn(k,e,t)}le!==null&&ce===0&&(mt.updateMultisampleRenderTarget(le),mt.updateRenderTargetMipmap(le)),r&&ne.end(N),e.isScene===!0&&e.onAfterRender(N,e,t),ln.resetDefaultState(),ue=-1,de=null,M.pop(),M.length>0?(j=M[M.length-1],mt.setTextureUnits(j.state.textureUnits),et===!0&&en.setGlobalState(N.clippingPlanes,j.state.camera)):j=null,te.pop(),k=te.length>0?te[te.length-1]:null,P!==null&&P.renderEnd()};function xn(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)j.pushLight(e),e.castShadow&&j.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?Ee:Te;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&it.setFromMatrixPosition(e.matrixWorld).applyMatrix4(nt);let i=yt.update(e),a=e.material;a.visible&&k.push(e,i,a,n,it.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?Ee:Te;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=yt.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),it.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),it.copy(e.boundingSphere.center)),it.applyMatrix4(e.matrixWorld).applyMatrix4(nt)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&k.push(e,i,c,n,it.z,s,t)}}else a.visible&&k.push(e,i,a,n,it.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)xn(i[e],t,n,r)}function Sn(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;j.setupLightsView(n),et===!0&&en.setGlobalState(N.clippingPlanes,n),r&&I.viewport(fe.copy(r)),i.length>0&&Tn(i,t,n),a.length>0&&Tn(a,t,n),o.length>0&&Tn(o,t,n),I.buffers.depth.setTest(!0),I.buffers.depth.setMask(!0),I.buffers.color.setMask(!0),I.setPolygonOffset(!1)}function wn(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(j.state.transmissionRenderTarget[r.id]===void 0){let e=lt.has(`EXT_color_buffer_half_float`)||lt.has(`EXT_color_buffer_float`);j.state.transmissionRenderTarget[r.id]=new lr(1,1,{generateMipmaps:!0,type:e?g:l,minFilter:c,samples:Math.max(4,ut.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Cn.workingColorSpace})}let a=j.state.transmissionRenderTarget[r.id],o=r.viewport||fe;a.setSize(o.z*N.transmissionResolutionScale,o.w*N.transmissionResolutionScale);let s=N.getRenderTarget(),u=N.getActiveCubeFace(),d=N.getActiveMipmapLevel();N.setRenderTarget(a),N.getClearColor(he),(ge=N.getClearAlpha())<1&&N.setClearColor(0xffffff,.5),N.clear(),ot&&rn.render(n);let f=N.toneMapping;N.toneMapping=0;let p=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),j.setupLightsView(r),et===!0&&en.setGlobalState(N.clippingPlanes,r),Tn(e,n,r),mt.updateMultisampleRenderTarget(a),mt.updateRenderTargetMipmap(a),lt.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,En(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(mt.updateMultisampleRenderTarget(a),mt.updateRenderTargetMipmap(a))}N.setRenderTarget(s,u,d),N.setClearColor(he,ge),p!==void 0&&(r.viewport=p),N.toneMapping=f}function Tn(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&En(o,t,n,s,l,c)}}function En(e,t,n,r,i,a){P!==null&&i.isNodeMaterial&&P.setObject(e,i),e.onBeforeRender(N,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(N,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,N.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,N.renderBufferDirect(n,t,r,i,e,a),i.side=2):N.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(N,t,n,r,i,a)}function er(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function tr(e,t,n){t.isScene!==!0&&(t=at);let r=pt.get(e),i=j.state.lights,a=j.state.shadowsArray,o=i.state.version,s=bt.getParameters(e,i.state,a,t,n,j.state.lightProbeGridArray),c=bt.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=ht.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,R),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return ir(e,s),d}else s.uniforms=bt.getUniforms(e),P!==null&&e.isNodeMaterial&&P.build(e,n,s),e.onBeforeCompile(s,N),d=bt.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=en.uniform),ir(e,s),r.needsLights=e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0,r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.lightProbe.value=i.state.probe,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=er(j.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function nr(e,t,n,r,i){let a=pt.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=tr(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}function rr(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=fg.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function ir(e,t){let n=pt.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function ar(e,t,n,r,i){t.isScene!==!0&&(t=at),mt.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=le===null?N.outputColorSpace:le.isXRRenderTarget===!0?le.texture.colorSpace:Cn.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=ht.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(le===null||le.isXRRenderTarget===!0)&&(h=N.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=pt.get(r),y=j.state.lights;if(et===!0&&(tt===!0||e!==de)){let t=e===de&&r.id===ue;en.setState(r,e,t)}let b=!1,x=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==y.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?b=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==en.numPlanes||v.numIntersection!==en.numIntersection)?b=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===er(j.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(x=!0):b=!0:b=!0:(b=!0,v.__version=r.version);let S=v.currentProgram;(b===!0||x===!0)&&(S=x===!0?nr(r,t,i,s,h):tr(r,t,i),P&&r.isNodeMaterial&&P.onUpdateProgram(r,S,v));let C=!1,w=!1,T=!1,E=S.getUniforms(),O=v.uniforms;if(I.useProgram(S.program)&&(T=w=C=!0),r.id!==ue&&(ue=r.id,w=!0),C||de!==e){I.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),E.setValue(F,`projectionMatrix`,e.projectionMatrix),E.setValue(F,`viewMatrix`,e.matrixWorldInverse);let t=E.map.cameraPosition;t!==void 0&&t.setValue(F,rt.setFromMatrixPosition(e.matrixWorld)),ut.logarithmicDepthBuffer&&E.setValue(F,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&E.setValue(F,`isOrthographic`,e.isOrthographicCamera===!0),de!==e&&(de=e,T=w=!0)}if(v.needsLights&&(y.state.sunShadowMap.length>0&&E.setValue(F,`sunShadowMap`,y.state.sunShadowMap,mt),y.state.directionalShadowMap.length>0&&E.setValue(F,`directionalShadowMap`,y.state.directionalShadowMap,mt),y.state.spotShadowMap.length>0&&E.setValue(F,`spotShadowMap`,y.state.spotShadowMap,mt),y.state.pointShadowMap.length>0&&E.setValue(F,`pointShadowMap`,y.state.pointShadowMap,mt)),i.isSkinnedMesh){E.setOptional(F,i,`bindMatrix`),E.setOptional(F,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),E.setValue(F,`boneTexture`,e.boneTexture,mt))}i.isBatchedMesh&&(E.setOptional(F,i,`batchingTexture`),E.setValue(F,`batchingTexture`,i._matricesTexture,mt),E.setOptional(F,i,`batchingIdTexture`),E.setValue(F,`batchingIdTexture`,i._indirectTexture,mt),E.setOptional(F,i,`batchingColorTexture`),i._colorsTexture!==null&&E.setValue(F,`batchingColorTexture`,i._colorsTexture,mt));let k=n.morphAttributes;if((k.position!==void 0||k.normal!==void 0||k.color!==void 0)&&an.update(i,n,S),(w||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,E.setValue(F,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(O.envMapIntensity.value=t.environmentIntensity),O.dfgLUT!==void 0&&(O.dfgLUT.value=x1()),w){if(E.setValue(F,`toneMappingExposure`,N.toneMappingExposure),v.needsLights&&or(O,T),a&&r.fog===!0&&xt.refreshFogUniforms(O,a),xt.refreshMaterialUniforms(O,r,ye,ve,j.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=D,t=0;for(let n of j.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,t++);for(let n in e)e[n].length=t;O.probesSH.value=e.textures,O.probesMin.value=e.min,O.probesMax.value=e.max,O.probesResolution.value=e.resolution}fg.upload(F,rr(v),O,mt)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(fg.upload(F,rr(v),O,mt),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&E.setValue(F,`center`,i.center),E.setValue(F,`modelViewMatrix`,i.modelViewMatrix),E.setValue(F,`normalMatrix`,i.normalMatrix),E.setValue(F,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];un.update(n,S),un.bind(n,S)}}return S}function or(e,t){e.ambientLightColor.needsUpdate=t,e.lightProbe.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}this.getActiveCubeFace=function(){return se},this.getActiveMipmapLevel=function(){return ce},this.getRenderTarget=function(){return le},this.setRenderTargetTextures=function(e,t,n){let r=pt.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),pt.get(e.texture).__webglTexture=t,pt.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=pt.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){le=e,se=t,ce=n;let r=null,i=!1,a=!1;if(e){let o=pt.get(e);if(o.__useDefaultFramebuffer!==void 0){I.bindFramebuffer(F.FRAMEBUFFER,o.__webglFramebuffer),fe.copy(e.viewport),pe.copy(e.scissor),me=e.scissorTest,I.viewport(fe),I.scissor(pe),I.setScissorTest(me),ue=-1;return}if(o.__webglFramebuffer===void 0)mt.setupRenderTarget(e);else if(o.__hasExternalTextures)mt.rebindTextures(e,pt.get(e.texture).__webglTexture,pt.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&pt.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);mt.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=pt.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&mt.useMultisampledRTT(e)===!1?pt.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,fe.copy(e.viewport),pe.copy(e.scissor),me=e.scissorTest}else fe.copy(Se).multiplyScalar(ye).floor(),pe.copy(Ce).multiplyScalar(ye).floor(),me=we;if(n!==0&&(r=ie),I.bindFramebuffer(F.FRAMEBUFFER,r)&&I.drawBuffers(e,r),I.viewport(fe),I.scissor(pe),I.setScissorTest(me),i){let r=pt.get(e.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a){let r=t;for(let t=0;t<e.textures.length;t++){let i=pt.get(e.textures[t]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=pt.get(e.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,t.__webglTexture,n)}ue=-1};function cr(e){let t=pt.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=ut.textureFormatReadable(e.format),t.__typeReadable=ut.textureTypeReadable(e.type)),t}this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){Et(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=pt.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){I.bindFramebuffer(F.FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+s);let u=cr(o);if(u.__formatReadable===!1){Et(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){Et(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&F.readPixels(t,n,r,i,cn.convert(c),cn.convert(l),a)}finally{let e=le===null?null:pt.get(le).__webglFramebuffer;I.bindFramebuffer(F.FRAMEBUFFER,e)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=pt.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){I.bindFramebuffer(F.FRAMEBUFFER,c);let o=e.textures[s],l=o.format,u=o.type;e.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+s);let d=cr(o);if(d.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(d.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let f=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,f),F.bufferData(F.PIXEL_PACK_BUFFER,a.byteLength,F.STREAM_READ),F.readPixels(t,n,r,i,cn.convert(l),cn.convert(u),0),F.bindBuffer(F.PIXEL_PACK_BUFFER,null);let p=le===null?null:pt.get(le).__webglFramebuffer;I.bindFramebuffer(F.FRAMEBUFFER,p);let m=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await tn(F,m,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,f),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,a),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),F.deleteBuffer(f),F.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;mt.setTexture2D(e,0),F.copyTexSubImage2D(F.TEXTURE_2D,n,0,0,o,s,i,a),I.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(h.width*t),s=Math.floor(h.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,d=u=l=0}r===null?m=p=f=0:(f=r.x,p=r.y,m=r.z);let g=cn.convert(t.format),_=cn.convert(t.type),v;t.isData3DTexture?(mt.setTexture3D(t,0),v=F.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(mt.setTexture2DArray(t,0),v=F.TEXTURE_2D_ARRAY):(mt.setTexture2D(t,0),v=F.TEXTURE_2D),I.activeTexture(F.TEXTURE0),I.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,t.flipY),I.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),I.pixelStorei(F.UNPACK_ALIGNMENT,t.unpackAlignment);let y=I.getParameter(F.UNPACK_ROW_LENGTH),b=I.getParameter(F.UNPACK_IMAGE_HEIGHT),x=I.getParameter(F.UNPACK_SKIP_PIXELS),S=I.getParameter(F.UNPACK_SKIP_ROWS),C=I.getParameter(F.UNPACK_SKIP_IMAGES);I.pixelStorei(F.UNPACK_ROW_LENGTH,h.width),I.pixelStorei(F.UNPACK_IMAGE_HEIGHT,h.height),I.pixelStorei(F.UNPACK_SKIP_PIXELS,l),I.pixelStorei(F.UNPACK_SKIP_ROWS,u),I.pixelStorei(F.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=pt.get(e),r=pt.get(t),h=pt.get(n.__renderTarget),g=pt.get(r.__renderTarget);I.bindFramebuffer(F.READ_FRAMEBUFFER,h.__webglFramebuffer),I.bindFramebuffer(F.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,pt.get(e).__webglTexture,i,d+n),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,pt.get(t).__webglTexture,a,m+n)),F.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,F.DEPTH_BUFFER_BIT,F.NEAREST);I.bindFramebuffer(F.READ_FRAMEBUFFER,null),I.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||pt.has(e)){let n=pt.get(e),r=pt.get(t);I.bindFramebuffer(F.READ_FRAMEBUFFER,ae),I.bindFramebuffer(F.DRAW_FRAMEBUFFER,oe);for(let e=0;e<c;e++)w?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,n.__webglTexture,i),T?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,r.__webglTexture,a),i===0?T?F.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):F.copyTexSubImage2D(v,a,f,p,l,u,o,s):F.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,F.COLOR_BUFFER_BIT,F.NEAREST);I.bindFramebuffer(F.READ_FRAMEBUFFER,null),I.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?F.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?F.compressedTexSubImage3D(v,a,f,p,m,o,s,c,g,h.data):F.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):F.texSubImage2D(F.TEXTURE_2D,a,f,p,o,s,g,_,h);I.pixelStorei(F.UNPACK_ROW_LENGTH,y),I.pixelStorei(F.UNPACK_IMAGE_HEIGHT,b),I.pixelStorei(F.UNPACK_SKIP_PIXELS,x),I.pixelStorei(F.UNPACK_SKIP_ROWS,S),I.pixelStorei(F.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&F.generateMipmap(v),I.unbindTexture()},this.initRenderTarget=function(e){pt.get(e).__webglFramebuffer===void 0&&mt.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?mt.setTextureCube(e,0):e.isData3DTexture?mt.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?mt.setTexture2DArray(e,0):mt.setTexture2D(e,0),I.unbindTexture()},this.resetState=function(){se=0,ce=0,le=null,I.reset(),ln.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return vt}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Cn._getDrawingBufferColorSpace(e),t.unpackColorSpace=Cn._getUnpackColorSpace()}},W=Math.PI*2,G=(e,t=0,n=1)=>e<t?t:e>n?n:e,K=(e,t,n)=>e+(t-e)*n,q=(e,t,n)=>{let r=G((n-e)/(t-e));return r*r*(3-2*r)},C1=(e,t,n,r)=>e+(t-e)*(1-Math.exp(-n*r)),w1=(e,t)=>(e%t+t)%t;function T1(e,t,n,r){return e+function(e,t){let n=(t-e)%W;return n>Math.PI&&(n-=W),n<-Math.PI&&(n+=W),n}(e,t)*(1-Math.exp(-n*r))}function J(e,t,n=0){let r=Math.imul(e|0,374761393)^Math.imul(t|0,668265263)^Math.imul(n|0,0x85ebca77);return r=Math.imul(r^r>>>13,0x4bf19f61),((r^=r>>>16)>>>0)/4294967296}function E1(e,t,n,r=0){let i=Math.imul(e|0,374761393)^Math.imul(t|0,668265263)^Math.imul(n|0,0x4bf19f61)^Math.imul(r|0,0x85ebca77);return i=Math.imul(i^i>>>13,0xc2b2ae3d),((i^=i>>>16)>>>0)/4294967296}function e0(e){let t=0x811c9dc5;for(let n=0;n<e.length;n++)t^=e.charCodeAt(n),t=Math.imul(t,16777619);return t>>>0}function Y(e){let t=e>>>0;return function(){t=t+0x6d2b79f5>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),(((e^=e+Math.imul(e^e>>>7,e|61))^e>>>14)>>>0)/4294967296}}function t0(e,t,n,r=0){let i=w1(e,1)*n,a=w1(t,1)*n,o=Math.floor(i),s=Math.floor(a),c=i-o,l=a-s,u=c*c*(3-2*c),d=l*l*(3-2*l),f=w1(o,n),p=w1(o+1,n),m=w1(s,n),h=w1(s+1,n),g=J(f,m,r),_=J(p,m,r),v=J(f,h,r),y=J(p,h,r);return K(K(g,_,u),K(v,y,u),d)}function n0(e,t,n,r=0,i=3){let a=.5,o=0,s=0,c=n;for(let n=0;n<i;n++)o+=t0(e,t,c,r+n*101)*a,s+=a,a*=.5,c*=2;return o/s}function r0(e){let t=(e>>>0).toString(16).toUpperCase().padStart(8,`0`);return`${t.slice(0,4)}-${t.slice(4)}`}function i0(e){let t=String(e??``).trim();if(!t)return Math.random()*0xffffffff>>>0;let n=t.replace(/-/g,``);return/^[0-9a-fA-F]{8}$/.test(n)?parseInt(n,16)>>>0:e0(t.toUpperCase())||439041101}function a0(e,t){let n=Math.floor(e*9973)+13,r=t*6.7+e*23,i=J(Math.floor(r),17,n);return J(Math.floor(r*.33),91,n+5)<.3?i>.85?.97:.04:.93+.07*Math.sin(t*27+e*31)}function o0(e,t=e){let n=document.createElement(`canvas`);return n.width=e,n.height=t,[n,n.getContext(`2d`,{willReadFrequently:!0})]}function s0(n,{srgb:r=!1,repeat:i=!0,aniso:a=8,clampT:s=!1}={}){let l=new wc(n);return l.wrapS=i?e:t,l.wrapT=i&&!s?e:t,l.colorSpace=r?ft:``,l.anisotropy=a,l.generateMipmaps=!0,l.minFilter=c,l.magFilter=o,l.needsUpdate=!0,l}function c0(e,t,n,r=2){let[i,a]=o0(t,n),o=a.createImageData(t,n),s=o.data,c=(r,i)=>e[w1(i,n)*t+w1(r,t)];for(let e=0;e<n;e++)for(let n=0;n<t;n++){let i=(c(n+1,e-1)+2*c(n+1,e)+c(n+1,e+1)-c(n-1,e-1)-2*c(n-1,e)-c(n-1,e+1))/8,a=(c(n-1,e+1)+2*c(n,e+1)+c(n+1,e+1)-c(n-1,e-1)-2*c(n,e-1)-c(n+1,e-1))/8,o=-i*r,l=a*r,u=1,d=Math.hypot(o,l,u)||1;o/=d,l/=d,u/=d;let f=(e*t+n)*4;s[f]=(o*.5+.5)*255,s[f+1]=(l*.5+.5)*255,s[f+2]=(u*.5+.5)*255,s[f+3]=255}return a.putImageData(o,0,0),i}function l0(e,t,n){let[r,i]=o0(t,n),a=i.createImageData(t,n);for(let r=0;r<t*n;r++){let t=G(e[r])*255;a.data[r*4]=a.data[r*4+1]=a.data[r*4+2]=t,a.data[r*4+3]=255}return i.putImageData(a,0,0),r}function u0(e){return new Promise(t=>{try{let n=new URL(`./textures/`,window.location.href).href,r=new Image;r.decoding=`async`,r.onload=()=>t(r),r.onerror=()=>t(null),r.src=n+e}catch{t(null)}})}function d0(e,t){let n=n0(e,t,3,91,3),r=n0(e,t,11,17,2),i=J(Math.floor(e*1024),Math.floor(t*1024),55),a=.5+.5*Math.sin(W*e*8),o=Math.sin(W*e*16+.7)*.5+.5,s=e*4,c=t*4,l=Math.floor(c),u=w1(s+l%2*.5,1)-.5,d=w1(c,1)-.5,f=.155*Math.max(0,1-2*d*(2*d))**.62,p=Math.abs(u)/(f+5e-4),m=q(1.06,.88,p)*q(.47,.42,Math.abs(d)),h=q(1.34,1.1,p)*q(.49,.44,Math.abs(d))*(1-m),g=Math.exp(-(u*u)/16e-5)*q(.43,.26,Math.abs(d))*m,_=w1(s+.5+l%2*.5,1)-.5,v=q(.075,.03,Math.hypot(_*1.4,d*1.1)),y=e*4,b=Math.abs(y-Math.round(y)),x=1-q(0,.009,b),S=(1-q(.009,.02,Math.abs(y-Math.round(y)-.02)))*(b>.005),C=1+(n-.5)*.15+(r-.5)*.075+(i-.5)*.035;C+=.02*a+.007*o,C*=1-.062*m-.022*h+.02*g-.018*v-.055*x+.012*S;let w=(n-.5)*.045;return{r:(.795+w)*C,g:(.705-w*.3)*C,b:(.405-w*.5)*C,h:.48+.1*a+.24*m+.08*h+.1*g+.06*v-.42*x+.06*(i-.5)+.08*(r-.5),rough:G(.8+(n-.5)*.22+(i-.5)*.08-.08*m,.55,.96)}}function f0(e,t=null){let r=1024,[i,a]=o0(r);if(t)a.imageSmoothingEnabled=!0,a.imageSmoothingQuality=`high`,a.drawImage(t,0,0,r,r);else{let e=a.createImageData(r,r);for(let t=0;t<r;t++)for(let n=0;n<r;n++){let i=d0(n/r,t/r),a=(t*r+n)*4;e.data[a]=G(i.r)*255,e.data[a+1]=G(i.g)*255,e.data[a+2]=G(i.b)*255,e.data[a+3]=255}a.putImageData(e,0,0)}let o=a.getImageData(0,0,r,r),s=t=>{let[i,a]=o0(r),s=a.createImageData(r,r);for(let e=0;e<r*r;e++){let n=e*4,i=t(o.data[n]/255,o.data[n+1]/255,o.data[n+2]/255,e%r/r,Math.floor(e/r)/r);s.data[n]=G(i[0])*255,s.data[n+1]=G(i[1])*255,s.data[n+2]=G(i[2])*255,s.data[n+3]=255}a.putImageData(s,0,0);let c=s0(i,{srgb:!0,aniso:e});return c.wrapS=c.wrapT=n,c},c=s0(i,{srgb:!0,aniso:e});c.wrapS=c.wrapT=n;let l=s((e,t,n)=>{let r=e*.34+t*.52+n*.14;return[r*1.075,r*1.035,r*.9]}),u=s((e,t,n)=>{let r=e*.34+t*.52+n*.14;return[r*.7+(e-r)*.3,r*.16+(t-r)*.12,r*.125+(n-r)*.12]}),d=new Float32Array(262144),f=new Float32Array(262144);if(t){let[e,n]=o0(512);n.drawImage(t,0,0,512,512);let r=n.getImageData(0,0,512,512).data;for(let e=0;e<262144;e++){let t=(r[e*4]*.2126+r[e*4+1]*.7152+r[e*4+2]*.0722)/255;d[e]=t,f[e]=G(.82+(.72-t)*.3,.62,.95)}}else for(let e=0;e<512;e++)for(let t=0;t<512;t++){let n=d0(t/512,e/512);d[e*512+t]=n.h,f[e*512+t]=n.rough}let p=s0(c0(d,512,512,t?1.5:3.2),{repeat:!0,aniso:e});p.wrapS=p.wrapT=n;let m=s0(l0(f,512,512),{repeat:!0,aniso:e});return m.wrapS=m.wrapT=n,{base:c,arch:l,red:u,normal:p,rough:m}}function p0(e){let t=1024,[n,r]=o0(t),i=r.createImageData(t,t);for(let e=0;e<t;e++)for(let n=0;n<t;n++){let r=n/t,a=e/t,o=n0(r,a,4,121,3),s=n0(r,a,24,313,2),c=J(n,e,41),l=.5+.5*Math.sin(W*a*86+Math.sin(r*W*2)*.4),u=1-q(0,.006,Math.min(w1(a*16,1),1-w1(a*16,1))),d=1+(o-.5)*.16+(s-.5)*.08+(c-.5)*.035;d+=.022*l,d*=1-.1*u*.35;let f=Math.exp(-(((r-.33)/.12)**2)-((a-.62)/.09)**2),p=Math.exp(-((Math.hypot(r-.33,(a-.62)*1.6)-.115)**2)/18e-5);d*=1-.14*f-.08*p;let m=(e*t+n)*4;i.data[m]=G(.79*d+.02*o)*255,i.data[m+1]=G(.665*d)*255,i.data[m+2]=G(.445*d)*255,i.data[m+3]=255}return r.putImageData(i,0,0),r.save(),r.translate(t*.66,t*.3),r.rotate(-.16),r.strokeStyle=`rgba(44, 46, 70, 0.34)`,r.lineWidth=5,r.strokeRect(-190,-88,380,176),r.fillStyle=`rgba(44, 46, 70, 0.36)`,r.font=`900 62px "Arial Narrow", Arial, sans-serif`,r.textAlign=`center`,r.fillText(`M.E.G.`,0,-12),r.font=`700 29px "Arial Narrow", Arial, sans-serif`,r.fillText(`FIELD COPY · LEVEL 0`,0,30),r.font=`600 22px "Arial Narrow", Arial, sans-serif`,r.fillText(`DO NOT REMOVE`,0,62),r.restore(),r.save(),r.translate(t*.15,t*.82),r.rotate(.05),r.fillStyle=`rgba(44, 46, 70, 0.25)`,r.font=`700 34px "Arial Narrow", Arial, sans-serif`,r.fillText(`FORM 0-L // WANDERER INTAKE`,0,0),r.fillRect(0,18,520,3),r.restore(),s0(n,{srgb:!0,aniso:e})}function m0(e,t,n,r){let i=t*122,a=Math.floor(i),o=e*106+(a&1?.5:0),s=Math.floor(o),c=o-s,l=i-a,u=.5+(J(s,a,11)-.5)*.28,d=.5+(J(s,a,29)-.5)*.28,f=(c-u)*1.08,p=l-d,m=G(1-Math.hypot(f,p*.94)/.62)**.58,h=J(s,a,73),g=.9+.22*J(s,a+300,7),_=n0(e,t,3,5,3),v=n0(e,t,13,51,2),y=E1(n,r,3,23),b=q(.46,.7,_*.72+v*.28),x=E1(s,a,4,97),S=.56+m*.56+(h-.5)*.16+(y-.5)*.1;S*=g,S*=1+(_-.5)*.28+(v-.5)*.1,S*=1-b*.3;let C=(h-.5)*.07+(_-.5)*.06,w=(.55+C)*S,T=(.475+C*.4)*S,E=(.295-C*.2)*S;x>.965?(w*=1.28,T*=1.22,E*=1.1):x<.045&&(w*=.6,T*=.62,E*=.68);let D=.2+m*.64+(y-.5)*.12+(v-.5)*.2,O=G(.76-b*.3+(1-m)*.13+(y-.5)*.1,.3,.97);return{r:w,g:T,b:E,h:D,rough:O,wet:b}}function h0(e,t=null){let r=1024;if(t){let[i,a]=o0(r);a.imageSmoothingEnabled=!0,a.imageSmoothingQuality=`high`,a.drawImage(t,0,0,r,r);let o=s0(i,{srgb:!0,aniso:e});o.wrapS=o.wrapT=n;let[s,c]=o0(512);c.drawImage(t,0,0,512,512);let l=c.getImageData(0,0,512,512).data,u=new Float32Array(262144),d=new Float32Array(262144);for(let e=0;e<262144;e++){let t=(l[e*4]*.2126+l[e*4+1]*.7152+l[e*4+2]*.0722)/255;u[e]=G((t-.32)*1.25,0,1),d[e]=G(.88-(.52-t)*.42,.56,.97)}let f=s0(c0(u,512,512,2.4),{repeat:!0,aniso:e});f.wrapS=f.wrapT=n;let p=s0(l0(d,512,512),{repeat:!0,aniso:e});return p.wrapS=p.wrapT=n,{albedo:o,normal:f,rough:p}}let[i,a]=o0(r),o=a.createImageData(r,r);for(let e=0;e<r;e++)for(let t=0;t<r;t++){let n=m0(t/r,e/r,t,e),i=(e*r+t)*4;o.data[i]=G(n.r)*255,o.data[i+1]=G(n.g)*255,o.data[i+2]=G(n.b)*255,o.data[i+3]=255}a.putImageData(o,0,0);let s=new Float32Array(262144),c=new Float32Array(262144);for(let e=0;e<512;e++)for(let t=0;t<512;t++){let n=m0(t/512,e/512,t*2,e*2);s[e*512+t]=n.h,c[e*512+t]=n.rough}return{albedo:s0(i,{srgb:!0,aniso:e}),normal:s0(c0(s,512,512,4.2),{repeat:!0,aniso:e}),rough:s0(l0(c,512,512),{repeat:!0,aniso:e})}}function g0(e,t=null){let n=1024;if(t){let[r,i]=o0(n);[[0,0,512,512,1,1,1],[512,0,512,512,1,.97,.91],[0,512,512,512,.92,.9,.82],[512,512,512,512,.96,.93,.86]].forEach(([e,n,r,a,o,s,c],l)=>{let u=l%2*512,d=Math.floor(l/2)*512;i.save(),i.beginPath(),i.rect(u,d,512,512),i.clip(),i.translate(u,d),i.drawImage(t,e,n,r,a,0,0,512,512),i.globalCompositeOperation=`multiply`,i.fillStyle=`rgb(${Math.round(o*255)},${Math.round(s*255)},${Math.round(c*255)})`,i.fillRect(0,0,512,512),i.restore()});let a=s0(r,{srgb:!0,aniso:e,repeat:!1}),[o,s]=o0(512);s.drawImage(r,0,0,512,512);let c=s.getImageData(0,0,512,512).data,l=new Float32Array(262144),u=new Float32Array(262144);for(let e=0;e<262144;e++){let t=(c[e*4]*.2126+c[e*4+1]*.7152+c[e*4+2]*.0722)/255;l[e]=G((t-.38)*1.5,0,1),u[e]=G(.88+(.68-t)*.2,.7,.98)}return{map:a,normal:s0(c0(l,512,512,1.8),{repeat:!1,aniso:e}),rough:s0(l0(u,512,512),{repeat:!1,aniso:e})}}let[r,i]=o0(n),a=i.createImageData(n,n),[o,s]=o0(n),c=s.createImageData(n,n),[l,u]=o0(n),d=u.createImageData(n,n),f=Y(7331),p=[];for(let e=0;e<4;e++){let t=[],n=e===0?2:3;for(let e=0;e<n;e++){let e=80+f()*350,n=80+f()*350,r=f()*W,i=[[e,n]],a=5+Math.floor(f()*5);for(let t=0;t<a;t++)r+=(f()-.5)*1.2,e+=Math.cos(r)*(18+f()*26),n+=Math.sin(r)*(18+f()*26),i.push([e,n]);t.push(i)}p.push(t)}for(let e=0;e<n;e++){let t=e<512?0:1,r=e%512;for(let i=0;i<n;i++){let o=i<512?0:1,s=i%512,l=o+t*2,u=s/512,f=r/512,p=n0(u,f,3,31+l*17,3),m=t0(u,f,38,71+l*3),h=Math.floor(r/7),g=(h&1)*3.5,_=w1(s+g,7)-3.5,v=w1(r,7)-3.5,y=+(Math.hypot(_,v)<1.8);J(Math.round((s+g)/7),h,100+l)<.12&&(y*=.35);let b=1-.09*(1-G(Math.min(s,r,511-s,511-r)/34)),x=[.795,.75,.625],S=l===0?[.99,.98,.95]:l===1?[1.02,.97,.88]:l===2?[.94,.91,.82]:[.89,.86,.77],C=x[0]*S[0]*(1+(p-.5)*.18+(m-.5)*.07)*b;C*=1-y*.5;let w=C,T=C*(x[1]/x[0])*S[1],E=C*(x[2]/x[0])*S[2];if(l===2){let e=Math.hypot((u-.52)*1.1,(f-.47)*1.25),t=Math.exp(-((e-.27)**2)/55e-5)+.45*Math.exp(-((e-.2)**2)/.0012);w*=1-t*.2,T*=1-t*.27,E*=1-t*.4}if(l===3){let e=Math.exp(-(((u-.3)/.3)**2)-((f-.25)/.3)**2);w*=1-e*.1,T*=1-e*.15,E*=1-e*.24}let D=(e*n+i)*4;a.data[D]=G(w)*255,a.data[D+1]=G(T)*255,a.data[D+2]=G(E)*255,a.data[D+3]=255;let O=G(.55-y*.42+(m-.5)*.15+(J(s,r,9)-.5)*.12);c.data[D]=c.data[D+1]=c.data[D+2]=O*255,c.data[D+3]=255;let k=G(.86+(p-.5)*.14-y*.05);d.data[D]=d.data[D+1]=d.data[D+2]=k*255,d.data[D+3]=255}}i.putImageData(a,0,0),s.putImageData(c,0,0),u.putImageData(d,0,0),i.lineCap=`round`;for(let e=0;e<4;e++){let t=e%2*512,n=Math.floor(e/2)*512;for(let r of p[e]){i.beginPath(),i.moveTo(t+r[0][0],n+r[0][1]);for(let e=1;e<r.length;e++)i.lineTo(t+r[e][0],n+r[e][1]);i.strokeStyle=`rgba(40, 34, 22, 0.42)`,i.lineWidth=2.1,i.stroke(),i.strokeStyle=`rgba(238, 230, 202, 0.25)`,i.lineWidth=1,i.translate(1,1),i.stroke(),i.translate(-1,-1)}}return{map:s0(r,{srgb:!0,aniso:e,repeat:!1}),normal:s0(o,{repeat:!1,aniso:e}),rough:s0(l,{repeat:!1,aniso:e})}}function _0(e){let[t,n]=o0(1024),r=Y(99881),i=e=>({ox:e%4*256,oy:Math.floor(e/4)*256}),a=(e,t,n,r,i,a=1)=>{let o=e.createRadialGradient(t,n,0,t,n,r);o.addColorStop(0,i.replace(`A`,String(a))),o.addColorStop(.55,i.replace(`A`,String(a*.65))),o.addColorStop(1,i.replace(`A`,`0`)),e.fillStyle=o,e.beginPath(),e.arc(t,n,r,0,W),e.fill()};for(let e=0;e<4;e++){let{ox:t,oy:o}=i(e);n.save(),n.beginPath(),n.rect(t+6,o+6,244,244),n.clip();let s=t+128,c=o+128,l=42+e*8,u=[[`rgba(24,28,14,A)`,`rgba(52,56,26,A)`],[`rgba(18,22,12,A)`,`rgba(40,48,24,A)`],[`rgba(30,30,16,A)`,`rgba(60,54,30,A)`],[`rgba(20,24,15,A)`,`rgba(46,52,34,A)`]][e];for(let e=0;e<26;e++){let t=r()*W,i=r()**.7*l;a(n,s+Math.cos(t)*i,c+Math.sin(t)*i*(.7+r()*.5),16+r()*42,e%3==0?u[1]:u[0],.24+r()*.32)}for(let e=0;e<420;e++){let t=r()*W,i=Math.abs((r()+r()+r()-1.5)/1.5)*96,a=s+Math.cos(t)*i,o=c+Math.sin(t)*i;n.fillStyle=e%4==0?`rgba(12,14,8,0.55)`:`rgba(36,42,20,0.42)`,n.beginPath(),n.arc(a,o,.8+r()*2.6,0,W),n.fill()}n.restore()}for(let e=0;e<3;e++){let{ox:t,oy:o}=i(4+e),s=t+128,c=o+128;if(e<2){a(n,s,c,100,`rgba(82,60,32,A)`,.3);for(let t=0;t<4;t++){let i=34+t*20+e*7;n.strokeStyle=`rgba(58,40,20,${.26-t*.04})`,n.lineWidth=2.5+r()*2,n.beginPath(),n.ellipse(s+(r()-.5)*10,c+(r()-.5)*10,i*1.05,i*.86,r()*.6,0,W),n.stroke()}for(let e=0;e<7;e++){let e=s+(r()-.5)*90,t=c-20+r()*30,i=40+r()*70,a=n.createLinearGradient(e,t,e,t+i);a.addColorStop(0,`rgba(62,44,24,0.3)`),a.addColorStop(1,`rgba(62,44,24,0)`),n.fillStyle=a,n.fillRect(e-3-r()*4,t,6+r()*8,i)}}else for(let e=0;e<8;e++){let e=t+70+r()*116,i=o+20+r()*40,a=120+r()*90,s=n.createLinearGradient(e,i,e,i+a);s.addColorStop(0,`rgba(70,50,26,0.44)`),s.addColorStop(.7,`rgba(76,56,30,0.2)`),s.addColorStop(1,`rgba(76,56,30,0)`),n.fillStyle=s,n.fillRect(e-2-r()*5,i,4+r()*10,a)}}for(let e=0;e<3;e++){let{ox:t,oy:o}=i(7+e),s=t+128,c=o+128;for(let t=0;t<16;t++){let t=r()*W,i=r()*56;a(n,s+Math.cos(t)*i,c+Math.sin(t)*i*.8,34+r()*40,e===2?`rgba(36,29,16,A)`:`rgba(42,34,20,A)`,.2+r()*.2)}for(let e=0;e<90;e++)n.fillStyle=`rgba(28,22,12,0.25)`,n.beginPath(),n.arc(s+(r()-.5)*170,c+(r()-.5)*140,.7+r()*2,0,W),n.fill()}for(let e=0;e<2;e++){let{ox:t,oy:a}=i(10+e);n.save(),n.translate(t+128,a+128),n.rotate(e===0?-.12:.16);let o=[];for(let e=0;e<14;e++){let t=e/14*W,n=70+r()*38;o.push([Math.cos(t)*n*1,Math.sin(t)*n*.82])}n.beginPath(),o.forEach(([e,t],r)=>r?n.lineTo(e,t):n.moveTo(e,t)),n.closePath(),n.fillStyle=e===0?`rgba(40,31,18,0.55)`:`rgba(32,25,14,0.5)`,n.fill(),n.translate(-5,-6),n.beginPath(),o.forEach(([e,t],r)=>r?n.lineTo(e*.93,t*.9):n.moveTo(e*.93,t*.9)),n.closePath();let s=n.createLinearGradient(-60,-60,60,60);s.addColorStop(0,`rgba(205,187,122,0.95)`),s.addColorStop(.6,`rgba(170,148,86,0.92)`),s.addColorStop(1,`rgba(112,94,52,0.9)`),n.fillStyle=s,n.fill(),n.strokeStyle=`rgba(238,225,170,0.6)`,n.lineWidth=2.4,n.stroke();for(let e=0;e<6;e++)n.strokeStyle=`rgba(70,55,28,0.35)`,n.lineWidth=1.2,n.beginPath(),n.moveTo(-40+r()*80,-36+r()*60),n.lineTo(-50+r()*100,-10+r()*70),n.stroke();n.restore()}{let{ox:e,oy:t}=i(12);for(let i=0;i<12;i++)a(n,e+70+r()*116,t+70+r()*116,28+r()*38,r()>.5?`rgba(94,52,24,A)`:`rgba(52,34,18,A)`,.25+r()*.25)}{let{ox:e,oy:t}=i(13);for(let i=0;i<5;i++){let a=t+70+i*26+r()*10;n.strokeStyle=`rgba(22,18,12,${.3+r()*.25})`,n.lineWidth=5+r()*6,n.lineCap=`round`,n.beginPath(),n.moveTo(e+50+r()*30,a),n.quadraticCurveTo(e+130,a-12+r()*22,e+196+r()*20,a+(r()-.5)*16),n.stroke()}}{let{ox:e,oy:t}=i(14);for(let i=0;i<18;i++)a(n,e+70+r()*116,t+80+r()*100,24+r()*36,`rgba(34,27,15,A)`,.2+r()*.2)}{let{ox:e,oy:t}=i(15),r=e+128,o=t+128;a(n,r,o,88,`rgba(96,72,38,A)`,.2);for(let e=0;e<4;e++)n.strokeStyle=`rgba(66,46,22,${.3-e*.06})`,n.lineWidth=5-e,n.beginPath(),n.ellipse(r,o,30+e*17,25+e*15,.3,0,W),n.stroke()}return s0(t,{srgb:!0,repeat:!1,aniso:e})}function v0(e){let[t,n]=o0(256),r=n.createImageData(256,256);for(let e=0;e<256;e++)for(let t=0;t<256;t++){let n=t/256,i=e/256,a=.78+(t0(n,i,3,77)*.5+t0(n*6,i*20,4,55)*.25+t0(n*20,i*4,8,3)*.25-.5)*.35+(J(t,e,5)-.5)*.06,o=(e*256+t)*4;r.data[o]=r.data[o+1]=r.data[o+2]=G(a)*255,r.data[o+3]=255}return n.putImageData(r,0,0),s0(t,{srgb:!0,aniso:e})}function y0(e){let[t,n]=o0(256),r=n.createImageData(256,256);for(let e=0;e<256;e++)for(let t=0;t<256;t++){let n=t/256,i=e/256,a=Math.abs(w1(n*16+i*10,1)-.5),o=Math.abs(w1(n*16-i*10,1)-.5),s=.5+.5*Math.sin(W*i*60),c=1-q(0,.055,Math.min(a,o)),l=G(.74+.2*q(0,.12,Math.min(i,1-i))-.2*c+.035*s+(J(t,e,9)-.5)*.04),u=(e*256+t)*4;r.data[u]=r.data[u+1]=r.data[u+2]=l*255,r.data[u+3]=255}return n.putImageData(r,0,0),s0(t,{srgb:!0,repeat:!0,aniso:e})}function b0(e){let t=Y(4242);return[0,1,2].map(n=>{let[r,i]=o0(256,340);i.save(),i.beginPath();let a=()=>(t()-.5)*9,o=18+t()*8,s=16+t()*8,c=238-t()*8,l=324-t()*8;i.moveTo(o,s);for(let e=1;e<=8;e++)i.lineTo(K(o,c,e/8),s+a());for(let e=1;e<=9;e++)i.lineTo(c+a(),K(s,l,e/9));for(let e=1;e<=8;e++)i.lineTo(K(c,o,e/8),l+a());for(let e=1;e<=8;e++)i.lineTo(o+a(),K(l,s,e/8));i.closePath();let u=i.createLinearGradient(0,0,256,340);n===1?(u.addColorStop(0,`#d7cba5`),u.addColorStop(1,`#ab9a6e`)):(u.addColorStop(0,`#e6dcc0`),u.addColorStop(.6,`#cfc099`),u.addColorStop(1,`#a8966c`)),i.fillStyle=u,i.fill(),i.clip();for(let e=0;e<700;e++)i.fillStyle=t()>.5?`rgba(70,54,30,0.07)`:`rgba(255,248,224,0.07)`,i.fillRect(t()*256,t()*340,1+t()*3,1+t()*3);let d=i.createRadialGradient(200,60,0,200,60,70);d.addColorStop(0,`rgba(92,66,34,0.28)`),d.addColorStop(.7,`rgba(92,66,34,0.12)`),d.addColorStop(1,`rgba(92,66,34,0)`),i.fillStyle=d,i.fillRect(0,0,256,340),i.strokeStyle=`rgba(36, 30, 24, 0.68)`,i.lineWidth=2.1,i.lineCap=`round`;for(let e=0;e<11;e++){let n=66+e*22+t()*2,r=34,a=184+t()*42;for(i.beginPath(),i.moveTo(r,n);r<a;){let e=4+t()*10;i.quadraticCurveTo(r+e*.5,n-3-t()*5,r+e,n+(t()-.5)*2.5),r+=e+2+t()*4}i.stroke()}return i.strokeStyle=`rgba(110, 28, 20, 0.75)`,i.lineWidth=2.6,i.beginPath(),i.moveTo(44,292),i.lineTo(150+t()*50,286+t()*10),i.stroke(),i.restore(),s0(r,{srgb:!0,repeat:!1,aniso:e})})}function x0(e){let t=1024,[n,r]=o0(t,256);r.fillStyle=`#ddd0a8`,r.fillRect(0,0,t,256);let i=Y(919);for(let e=0;e<2200;e++)r.fillStyle=i()>.5?`rgba(90,70,36,0.06)`:`rgba(255,250,230,0.08)`,r.fillRect(i()*t,i()*256,1+i()*4,1+i()*2);for(let e=0;e<2;e++){let t=e*512;r.strokeStyle=`#2d3a2a`,r.lineWidth=5,r.strokeRect(t+22,18,468,220),r.strokeStyle=`rgba(45,58,42,0.55)`,r.lineWidth=2,r.strokeRect(t+32,28,448,200),r.fillStyle=`#243524`,r.textAlign=`center`,r.font=`900 72px "Arial Narrow", Impact, sans-serif`,r.fillText(`ALMOND`,t+256,100),r.fillText(`WATER`,t+256,168),r.font=`700 21px Arial, sans-serif`,r.fillStyle=`rgba(36,53,36,0.9)`,r.fillText(`M.E.G. FIELD RATION  ·  500 mL`,t+256,204),r.save(),r.translate(t+410,64),r.rotate(.55),r.fillStyle=`#7a5a2c`,r.beginPath(),r.ellipse(0,0,30,13,0,0,W),r.fill(),r.fillStyle=`rgba(226,208,168,0.5)`,r.beginPath(),r.ellipse(-4,-2,17,5,0,0,W),r.fill(),r.restore()}return r.fillStyle=`rgba(75,58,30,0.22)`,r.fillRect(0,0,t,9),r.fillRect(0,247,t,9),s0(n,{srgb:!0,repeat:!1,aniso:e})}function S0(e){let[t,n]=o0(512,512),r=n.createImageData(512,512),i=new Float32Array(262144),[a,o]=o0(512,512),s=o.createImageData(512,512);for(let e=0;e<512;e++)for(let t=0;t<512;t++){let n=t/512,a=e/512,o=n0(n,a,3,141,3),c=n0(n,a,9,211,3),l=n0(n,a,22,57,2),u=t0(n,a,90,33),d=J(t,e,33),f=q(.56,.72,n0(n,a,2,77,2)),p=q(.68,.8,n0(n,a,5,72,2)*.62+c*.38),m=q(.7,.82,Math.abs(n0(n,a,4,131,2)-.5)*4)*q(.45,.7,o),h=.36,g=.315,_=.275,v=1+(o-.5)*.55+(c-.5)*.34+(l-.5)*.22+(d-.5)*.07;h*=v,g*=v,_*=v,h=K(h,h*.42+.012,f*.72),g=K(g,g*.38+.01,f*.72),_=K(_,_*.44+.014,f*.72),h=K(h,.36,p*.55),g=K(g,.115,p*.58),_=K(_,.09,p*.58),h=K(h,.5,m*.35),g=K(g,.47,m*.35),_=K(_,.44,m*.35);let y=q(.55,.2,c)*.38;h*=1-y,g*=1-y*1.05,_*=1-y*1.12;let b=(e*512+t)*4;r.data[b]=G(h)*255,r.data[b+1]=G(g)*255,r.data[b+2]=G(_)*255,r.data[b+3]=255;let x=Math.sin(a*26*Math.PI+c*6.5+o*3.2)*.16+Math.sin(n*14*Math.PI+o*5)*.08,S=q(.72,.9,u)*.22;i[e*512+t]=G(.5+x+(c-.5)*.42+(l-.5)*.34-S+(d-.5)*.12);let C=G(.52+(c-.5)*.36-p*.28-f*.1+S*.5+(d-.5)*.08,.2,.94);s.data[b]=s.data[b+1]=s.data[b+2]=C*255,s.data[b+3]=255}n.putImageData(r,0,0),o.putImageData(s,0,0);let c=Y(2012);n.lineCap=`round`;for(let e=0;e<54;e++){let e=c()*512,t=c()*512,r=c()*W;n.beginPath(),n.moveTo(e,t);let i=4+Math.floor(c()*5);for(let a=0;a<i;a++)r+=(c()-.5)*1.1,e+=Math.cos(r)*(10+c()*26),t+=Math.sin(r)*(10+c()*26),n.lineTo(e,t);n.strokeStyle=`rgba(48, 28, 44, ${.16+c()*.22})`,n.lineWidth=.8+c()*1.8,n.stroke()}for(let e=0;e<260;e++){let e=c()*512,t=c()*512,r=.6+c()*2.2;n.fillStyle=`rgba(22, 16, 13, ${.18+c()*.32})`,n.beginPath(),n.ellipse(e,t,r,r*(.6+c()*.7),c()*W,0,W),n.fill()}return{skinAlbedo:s0(t,{srgb:!0,aniso:e}),skinNormal:s0(C0(l0(i,512,512)),{aniso:e}),skinRough:s0(a,{aniso:e})}}function C0(e){let t=e.width,n=e.height,r=e.getContext(`2d`,{willReadFrequently:!0}).getImageData(0,0,t,n).data,i=new Float32Array(t*n);for(let e=0;e<t*n;e++)i[e]=r[e*4]/255;return c0(i,t,n,3)}function w0(e){let[t,n]=o0(128),r=n.createRadialGradient(64,64,0,64,64,64);return r.addColorStop(0,`rgba(255,255,255,1)`),r.addColorStop(.25,`rgba(255,255,255,0.55)`),r.addColorStop(.6,`rgba(255,255,255,0.15)`),r.addColorStop(1,`rgba(255,255,255,0)`),n.fillStyle=r,n.fillRect(0,0,128,128),s0(t,{srgb:!0,repeat:!1,aniso:e})}function T0(e){let[t,n]=o0(512,256),r=n.createLinearGradient(0,0,0,256);r.addColorStop(0,`#f7f4da`),r.addColorStop(.3,`#cfcca0`),r.addColorStop(.52,`#8f8b5c`),r.addColorStop(.7,`#4f4a2c`),r.addColorStop(1,`#19160c`),n.fillStyle=r,n.fillRect(0,0,512,256);for(let e=0;e<8;e++){let t=32+e*64,r=n.createRadialGradient(t,96,0,t,96,42);r.addColorStop(0,`rgba(255,246,210,0.5)`),r.addColorStop(1,`rgba(255,246,210,0)`),n.fillStyle=r,n.fillRect(t-50,50,100,100)}let i=s0(t,{srgb:!0,repeat:!1,aniso:e});return i.mapping=303,i}function E0(e){let t=(t,n=512)=>{let[r,i]=o0(n,n),a=i.createImageData(n,n),o=a.data,s=new Float32Array(n*n),c=new Float32Array(n*n),l=t===`floor`?3100:t===`wall`?4100:5100;for(let e=0;e<n;e++){let r=e/n;for(let i=0;i<n;i++){let a=i/n,u=n0(a,r,3,l+1,3),d=n0(a,r,9,l+2,2),f=n0(a,r,5,l+3,2),p=n0(a,r,2,l+4,3),m=J(i,e,l+5),h=J(i>>1,e>>1,l+6),g,_,v,y,b,x;if(t===`floor`){let e=Math.min(a,1-a,r,1-r),t=1-q(.004,.012,e),n=(1-q(.012,.032,e))*(1-t),i=q(.955,.992,1-Math.abs(2*n0(a,r,4,l+7,3)-1))*q(.48,.66,p),o=q(.58,.78,p*.7+f*.3),s=q(.55,.8,f),c=q(.62,.9,n0(a,r,11,l+8,2))*s;g=.5+(u-.5)*.15+(d-.5)*.075+(m-.5)*.06,g+=(h>.93?.05:0)-(h<.065?.06:0),g-=o*.085+t*.15+i*.2+c*.05,g+=n*.022+s*.025;let S=(u-.5)*.03;_=g*.962-S-o*.02,v=g*.998+o*.004,y=g*.972+S*.5-o*.014,b=.52+(d-.5)*.14+(m-.5)*.1-t*.42-i*.3+s*.025,x=G(.87-o*.3-s*.06-t*.08+(d-.5)*.12,.45,.97)}else if(t===`wall`){let e=a*4%1,t=r*3%1,n=1-q(.006,.02,Math.min(e,1-e)),i=1-q(.004,.016,Math.min(t,1-t)),o=(e-.5)/4,s=(t-.5)/3,c=1-q(.011,.02,Math.hypot(o,s*.8)),h=Math.max(0,s),S=Math.max(0,1-Math.abs(o)/.035)*q(0,.05,h)*(1-q(.08,.34,h))*(.45+.55*f),C=q(.962,.994,1-Math.abs(2*n0(a,r,3,l+7,3)-1))*q(.5,.68,p),w=q(.56,.78,p*.65+f*.35),T=q(.63,.75,n0(a,r,8,l+2,2))*q(.52,.68,p);g=.56+(u-.5)*.13+(d-.5)*.07+(m-.5)*.045,g-=n*.085+i*.065+c*.34+C*.22+w*.07+T*.05,_=g*.962-w*.022+S*.075,v=g*.998-w*.004+S*.028,y=g*.978+S*.004-w*.012,b=.5+(d-.5)*.16+(m-.5)*.12-n*.35-i*.25-c*.6-C*.28-T*.06,x=G(.88-w*.18-S*.22+(d-.5)*.1,.5,.97)}else{let e=a*2%1,t=r*2%1,n=Math.max(1-q(.008,.03,Math.min(e,1-e)),1-q(.006,.024,Math.min(t,1-t))),i=q(.6,.8,p*.6+u*.4),o=q(.968,.995,1-Math.abs(2*n0(a,r,4,l+7,3)-1))*q(.55,.7,p);g=.355+(u-.5)*.12+(d-.5)*.06+(m-.5)*.04,g-=n*.09+i*.05+o*.12,_=g*.96,v=g*.995,y=g*.98,b=.5+(d-.5)*.14-n*.3-o*.22,x=G(.92-i*.2+(d-.5)*.08,.6,.98)}let S=(e*n+i)*4;o[S]=G(_)*255,o[S+1]=G(v)*255,o[S+2]=G(y)*255,o[S+3]=255,s[e*n+i]=G(b),c[e*n+i]=x}}return i.putImageData(a,0,0),{map:s0(r,{srgb:!0,aniso:e}),normalMap:s0(c0(s,n,n,t===`wall`?2.6:2.2),{aniso:e}),roughnessMap:s0(l0(c,n,n),{aniso:e})}};return{floor:t(`floor`,512),wall:t(`wall`,512),ceiling:t(`ceiling`,256),brick:(()=>{let[t,n]=o0(256,256),r=n.createImageData(256,256),i=new Float32Array(65536);for(let e=0;e<256;e++)for(let t=0;t<256;t++){let n=t/256,a=e/256,o=Math.floor(a*8),s=o&1?.5:0,c=(n*4+s)%1,l=a*8%1,u=c<.045||c>.955||l<.085||l>.915,d=J(Math.floor(n*4+s)+o*7,o,33),f=J(t,e,41),p,m,h,g;if(u){let e=.44+f*.1;p=e,m=e*.98,h=e*.93,g=.3+f*.08}else{let e=.86+(d-.5)*.34+(f-.5)*.12;p=.46*e,m=.245*e,h=.175*e,g=.62+(f-.5)*.18}let _=(e*256+t)*4;r.data[_]=G(p)*255,r.data[_+1]=G(m)*255,r.data[_+2]=G(h)*255,r.data[_+3]=255,i[e*256+t]=g}return n.putImageData(r,0,0),{map:s0(t,{srgb:!0,aniso:e}),normalMap:s0(c0(i,256,256,2.4),{aniso:e})}})(),crate:(()=>{let[t,n]=o0(256,256),r=Y(7711);n.fillStyle=`#8d7045`,n.fillRect(0,0,256,256);for(let e=0;e<4;e++){let t=26+e*51,i=.9+r()*.22;n.fillStyle=`rgb(${Math.round(141*i)},${Math.round(112*i)},${Math.round(69*i)})`,n.fillRect(0,t,256,51),n.fillStyle=`rgba(40,26,12,0.55)`,n.fillRect(0,t+49,256,2),n.strokeStyle=`rgba(52,34,16,0.28)`,n.lineWidth=1;for(let e=0;e<7;e++){let i=t+5+r()*42;n.beginPath(),n.moveTo(0,i);for(let t=0;t<=256;t+=32)n.lineTo(t,i+Math.sin(t*.05+e)*2.2+(r()-.5)*2);n.stroke()}}let i=(e,t,r,i,a=0)=>{n.save(),n.translate(e+r/2,t+i/2),n.rotate(a),n.fillStyle=`#6d5431`,n.fillRect(-r/2,-i/2,r,i),n.fillStyle=`rgba(255,230,180,0.1)`,n.fillRect(-r/2,-i/2,r,3),n.fillStyle=`rgba(20,12,5,0.45)`,n.fillRect(-r/2,i/2-3,r,3),n.restore()};i(0,0,256,26),i(0,230,256,26),i(0,26,24,204),i(232,26,24,204),n.save(),n.translate(128,128),n.rotate(-Math.atan2(204,204)),i(-153.6,-11,307.2,22),n.restore(),n.fillStyle=`#2f2a25`;for(let e of[12,244])for(let t of[13,243])n.beginPath(),n.arc(e,t,3.2,0,W),n.fill(),n.fillStyle=`rgba(255,255,255,0.18)`,n.beginPath(),n.arc(e-1,t-1,1,0,W),n.fill(),n.fillStyle=`#2f2a25`;n.save(),n.translate(128,130),n.rotate(-Math.PI/4),n.fillStyle=`rgba(24,22,18,0.62)`,n.font=`700 30px "IBM Plex Mono", ui-monospace, monospace`,n.textAlign=`center`,n.textBaseline=`middle`,n.fillText(`M.E.G.`,0,0),n.restore();for(let e=0;e<90;e++)n.fillStyle=`rgba(30,22,12,${.04+r()*.07})`,n.beginPath(),n.ellipse(r()*256,r()*256,4+r()*22,2+r()*9,r()*3,0,W),n.fill();return n.strokeStyle=`rgba(0,0,0,0.3)`,n.lineWidth=5,n.strokeRect(2.5,2.5,251,251),s0(t,{srgb:!0,repeat:!1,aniso:e})})(),exitSign:(()=>{let[t,n]=o0(256,128);return n.fillStyle=`#0c1710`,n.fillRect(0,0,256,128),n.strokeStyle=`#1c3325`,n.lineWidth=8,n.strokeRect(4,4,248,120),n.save(),n.shadowColor=`#58ff8e`,n.shadowBlur=16,n.fillStyle=`#a2ffbf`,n.font=`700 74px "Barlow Condensed", "Arial Narrow", Arial, sans-serif`,n.textAlign=`center`,n.textBaseline=`middle`,n.fillText(`EXIT`,104,68),n.beginPath(),n.moveTo(184,46),n.lineTo(212,64),n.lineTo(184,82),n.lineTo(184,72),n.lineTo(166,72),n.lineTo(166,56),n.lineTo(184,56),n.closePath(),n.fill(),n.restore(),s0(t,{srgb:!0,repeat:!1,aniso:e})})(),signs:(()=>{let[t,n]=o0(512,512);n.clearRect(0,0,512,512);let r=(e,t,r=null)=>{let i=e%4*128,a=Math.floor(e/4)*128;n.save(),n.beginPath(),n.rect(i,a,128,128),n.clip(),n.translate(i,a),r&&(n.fillStyle=r,n.fillRect(0,0,128,128)),t(n),n.restore()},i=(e,t=`rgba(232,236,228,0.9)`,n=46,r=700,i=`"Barlow Condensed", "Arial Narrow", Arial, sans-serif`)=>a=>{a.fillStyle=t,a.font=`${r} ${n}px ${i}`,a.textAlign=`center`,a.textBaseline=`middle`,a.fillText(e,64,66),a.globalCompositeOperation=`destination-out`;let o=Y(e.length*97+n);for(let e=0;e<46;e++)a.fillStyle=`rgba(0,0,0,${.25+o()*.5})`,a.fillRect(o()*128,o()*128,1+o()*7,1+o()*2)};return r(0,i(`LEVEL 1`,`rgba(235,238,228,0.92)`,40)),r(1,e=>{e.fillStyle=`rgba(150,255,182,0.95)`,e.font=`700 40px "Barlow Condensed", Arial, sans-serif`,e.textAlign=`center`,e.textBaseline=`middle`,e.fillText(`EXIT`,50,66),e.fillRect(86,58,30,16),e.beginPath(),e.moveTo(116,46),e.lineTo(124,66),e.lineTo(116,86),e.fill()}),r(2,e=>{i(`AQUILA`,`rgba(235,238,228,0.88)`,44,700)(e),e.fillStyle=`rgba(235,238,228,0.8)`,e.font=`600 18px "IBM Plex Mono", monospace`,e.textAlign=`center`,e.fillText(`SECTOR`,64,26)}),r(3,e=>{i(`M.E.G.`,`rgba(235,238,228,0.88)`,48)(e),e.fillStyle=`rgba(235,238,228,0.7)`,e.font=`600 16px "IBM Plex Mono", monospace`,e.textAlign=`center`,e.fillText(`SUPPLY`,64,100)}),r(4,e=>{e.fillStyle=`#d7b32c`,e.fillRect(0,0,128,128),e.fillStyle=`#191817`;for(let t=-128;t<256;t+=40)e.beginPath(),e.moveTo(t,0),e.lineTo(t+20,0),e.lineTo(t-128+20,128),e.lineTo(t-128,128),e.closePath(),e.fill()}),r(5,e=>{e.fillStyle=`rgba(235,238,228,0.9)`,e.fillRect(26,54,56,20),e.beginPath(),e.moveTo(80,34),e.lineTo(112,64),e.lineTo(80,94),e.fill()}),r(6,e=>{e.fillStyle=`#d7b32c`,e.fillRect(4,30,120,68),e.fillStyle=`#161513`,e.font=`700 26px "Barlow Condensed", Arial, sans-serif`,e.textAlign=`center`,e.textBaseline=`middle`,e.fillText(`KEEP`,64,48),e.fillText(`CLEAR`,64,76)}),r(7,i(`SECTOR A`,`rgba(235,238,228,0.88)`,38)),r(8,e=>{let t=Y(812);e.strokeStyle=`rgba(14,15,14,0.9)`,e.lineCap=`round`;for(let n=0;n<3;n++){let r=14+t()*30,i=t()*20+4;e.lineWidth=3.2-n*.6,e.beginPath(),e.moveTo(r,i);for(let n=0;n<12;n++)r+=5+t()*7,i+=4+t()*7,e.lineTo(r,Math.min(124,i)),t()<.3&&(e.moveTo(r,i),r+=t()*14-7,e.lineTo(r,i+6+t()*8),e.moveTo(r,i));e.stroke()}}),r(9,e=>{let t=Y(99);for(let n=0;n<26;n++)e.fillStyle=`rgba(46,44,32,${.06+t()*.07})`,e.beginPath(),e.ellipse(64+(t()-.5)*50,64+(t()-.5)*50,18+t()*34,14+t()*30,t()*3,0,W),e.fill()}),r(10,e=>{let t=Y(101);for(let n=0;n<18;n++)e.fillStyle=`rgba(8,9,9,${.2+t()*.2})`,e.beginPath(),e.ellipse(64+(t()-.5)*44,64+(t()-.5)*44,20+t()*30,16+t()*26,t()*3,0,W),e.fill()}),r(11,e=>{let t=Y(111);for(let n=0;n<30;n++)e.fillStyle=`rgba(22,30,22,${.05+t()*.08})`,e.beginPath(),e.ellipse(64+(t()-.5)*90,64+(t()-.5)*90,12+t()*26,8+t()*18,t()*3,0,W),e.fill()}),r(12,e=>{e.fillStyle=`#c9b458`,e.fillRect(0,0,128,128),e.fillStyle=`#8c6a2b`,e.fillRect(78,40,34,70),e.fillStyle=`#3a2c12`,e.fillRect(0,106,128,22),e.strokeStyle=`#15130f`,e.lineWidth=5,e.beginPath(),e.arc(44,52,10,0,W),e.moveTo(44,62),e.lineTo(44,92),e.moveTo(44,70),e.lineTo(28,84),e.moveTo(44,70),e.lineTo(60,84),e.moveTo(44,92),e.lineTo(32,110),e.moveTo(44,92),e.lineTo(58,110),e.stroke(),e.fillStyle=`rgba(20,16,8,0.2)`,e.fillRect(0,0,128,8),e.fillRect(0,0,8,128)},`#c9b458`),r(13,e=>{e.fillStyle=`#131c2c`,e.fillRect(0,0,128,128),e.strokeStyle=`#e8e4d2`,e.lineWidth=4,e.beginPath();for(let t=0;t<20;t+=.25){let n=3+t*2.4;e.lineTo(64+Math.cos(t)*n,64+Math.sin(t)*n)}e.stroke(),e.fillStyle=`#e8e4d2`,e.beginPath(),e.ellipse(36,94,12,6,0,0,W),e.ellipse(92,94,12,6,0,0,W),e.fill(),e.fillStyle=`#131c2c`,e.beginPath(),e.arc(36,94,4,0,W),e.arc(92,94,4,0,W),e.fill()},`#131c2c`),r(14,e=>{e.fillStyle=`#8fb7d9`,e.fillRect(0,0,128,72),e.fillStyle=`#5f8f4c`,e.fillRect(0,72,128,56),e.fillStyle=`#d8b13a`,e.beginPath(),e.arc(100,26,13,0,W),e.fill(),e.fillStyle=`#b3482f`,e.fillRect(30,58,48,38),e.beginPath(),e.moveTo(22,58),e.lineTo(54,34),e.lineTo(86,58),e.fill(),e.fillStyle=`#3d2a1a`,e.fillRect(48,74,14,22),e.fillStyle=`#e8e4d2`,e.fillRect(36,64,10,10),e.fillRect(64,64,10,10)},`#8fb7d9`),r(15,e=>{e.fillStyle=`#5b1512`,e.fillRect(0,0,128,128),e.fillStyle=`#d9b596`,e.beginPath(),e.ellipse(64,58,26,34,0,0,W),e.fill(),e.fillStyle=`#17130f`,e.beginPath(),e.ellipse(53,54,5,8,0,0,W),e.ellipse(76,54,5,8,0,0,W),e.fill(),e.beginPath(),e.ellipse(64,82,9,14,0,0,W),e.fill(),e.fillStyle=`#2a0c0b`,e.beginPath(),e.moveTo(22,128),e.quadraticCurveTo(64,84,106,128),e.fill()},`#5b1512`),s0(t,{srgb:!0,repeat:!1,aniso:e})})(),flag:(()=>{let[t,n]=o0(320,200),r=Y(3131),i=n.createLinearGradient(0,0,320,200);i.addColorStop(0,`#d7e246`),i.addColorStop(.5,`#c3d136`),i.addColorStop(1,`#a9bb2c`),n.fillStyle=i,n.fillRect(0,0,320,200);for(let e=0;e<9;e++)n.fillStyle=`rgba(40,46,8,${.04+r()*.08})`,n.fillRect(0,e*23+r()*8,320,5+r()*8),n.fillStyle=`rgba(255,255,220,${.03+r()*.05})`,n.fillRect(0,e*23+10+r()*6,320,3+r()*5);n.fillStyle=`#232a12`,n.beginPath(),n.moveTo(86,82),n.quadraticCurveTo(140,44,160,64),n.quadraticCurveTo(180,44,234,82),n.quadraticCurveTo(200,78,184,92),n.lineTo(188,124),n.lineTo(160,142),n.lineTo(132,124),n.lineTo(136,92),n.quadraticCurveTo(120,78,86,82),n.closePath(),n.fill(),n.beginPath(),n.arc(160,52,13,0,W),n.fill(),n.fillStyle=`#c3d136`,n.beginPath(),n.moveTo(160,96),n.lineTo(172,108),n.lineTo(160,128),n.lineTo(148,108),n.closePath(),n.fill(),n.fillStyle=`#232a12`,n.font=`700 40px "Barlow Condensed", "Arial Narrow", Arial, sans-serif`,n.textAlign=`center`,n.fillText(`M.E.G.`,160,176),n.font=`600 15px "IBM Plex Mono", ui-monospace, monospace`,n.fillText(`BASE ALPHA · AQUILA`,160,194);for(let e=0;e<40;e++)n.fillStyle=`rgba(30,34,10,${.04+r()*.08})`,n.fillRect(r()*320,r()*200,6+r()*30,2+r()*6);return s0(t,{srgb:!0,repeat:!1,aniso:e})})(),mist:(()=>{let[e,t]=o0(256,256),n=t.createImageData(256,256);for(let e=0;e<256;e++)for(let t=0;t<256;t++){let r=t/256,i=e/256,a=r-.5,o=i-.5,s=G(G(1-Math.hypot(a*1.08,o*1.55)*2.05)**1.6*q(.3,.78,n0(r,i,4,9091,3)*.72+n0(r,i,9,9093,2)*.28)),c=(e*256+t)*4;n.data[c]=255,n.data[c+1]=255,n.data[c+2]=255,n.data[c+3]=Math.round(s*255)}return t.putImageData(n,0,0),s0(e,{srgb:!0,repeat:!1,aniso:2})})()}}async function ev(e=8,t=()=>{}){let n=async(e,n)=>(t(e),await new Promise(e=>setTimeout(e,0)),n()),[r,i,a]=await Promise.all([u0(`wallpaper.jpg`),u0(`carpet.jpg`),u0(`ceiling.jpg`)]);return{wall:await n(`Unrolling the sprig wallpaper`,()=>f0(e,r)),manila:await n(`Filing manila folders`,()=>p0(e)),carpet:await n(`Laying the golden loop carpet`,()=>h0(e,i)),ceiling:await n(`Fitting acoustic ceiling tiles`,()=>g0(e,a)),decals:await n(`Growing mold and water stains`,()=>_0(e)),trim:await n(`Aging skirting boards`,()=>v0(e)),diffuser:await n(`Installing fluorescent troffers`,()=>y0(e)),notes:await n(`Leaving notes behind`,()=>b0(e)),almondLabel:await n(`Labeling Almond Water`,()=>x0(e)),hound:await n(`Waking Entity 8`,()=>S0(e)),level1:await n(`Pouring Level 1’s concrete`,()=>E0(e)),glow:w0(e),env:T0(e)}}function tv(e,t=.92){let n=0;for(let t=0;t<e.length;t++){let r=Math.abs(e[t]);r>n&&(n=r)}if(n<1e-6)return e;let r=t/n;for(let t=0;t<e.length;t++)e[t]*=r;return e}function nv(e,t,n){let r=Math.exp(-W*t/n);return e.v=e.v*r+e.in*(1-r),e.v}function rv(e,t,n=1.05){let r=0;for(let i=1;i<=t;i++)r+=Math.sin(e*i)/i**+n;return r}function iv(e,t,n,{peak:r=.92,loopable:i=!1,seam:a=.04}={}){let o=e.sampleRate,s=Math.floor(t*o),c=i?Math.min(Math.floor(o*a),Math.floor(s/3)):0,l=s-c,u=e.createBuffer(1,l,o),d=u.getChannelData(0);for(let e=0;e<l;e++)d[e]=n(e/o,e,o,s);if(i&&c>0)for(let e=0;e<c;e++){let t=n((l+e)/o,l+e,o,s),r=e/c*Math.PI*.5;d[e]=d[e]*Math.sin(r)+t*Math.cos(r)}else if(!i){let e=Math.min(Math.floor(o*.006),Math.floor(l/4));for(let t=0;t<e;t++)d[t]*=t/e,d[l-1-t]*=t/e}return tv(d,r),u}function av(e,t,n,r=.9){let i=e.sampleRate,a=Math.floor(t*i),o=e.createBuffer(2,a,i);for(let e=0;e<2;e++){let t=o.getChannelData(e);for(let r=0;r<a;r++)t[r]=n(r/i,r,i,a,e);tv(t,r)}return o}var ov=class{constructor(){this.ctx=null,this.ready=!1,this.started=!1,this.buffers={},this.loops={},this.muted=!1,this.volume=.85,this._eventTimer=9,this._stepFlip=0,this._lastZone=`normal`,this._tracks=null,this._prevMusicMode=null,this._preExplore=!1}async prepare(e=()=>{}){if(this.ctx)return;let t=window.AudioContext||window.webkitAudioContext;if(!t)return;try{this.ctx=new t({latencyHint:`interactive`})}catch{return}e(`Synthesizing fluorescent hum`),await new Promise(e=>setTimeout(e,0)),this._buildGraph(),this._initMusic();let n=[[`Wiring the hum`,()=>this._makeHum()],[`Recording corridor air`,()=>this._makeAmbience()],[`Laying damp carpet`,()=>this._makeFootsteps()],[`Distant throat sounds`,()=>this._makeHoundSounds()],[`Tuning the dread`,()=>this._makeMisc()],[`Scoring the dark`,()=>this._makeCinema()]];for(let[t,r]of n)e(t),await new Promise(e=>setTimeout(e,0)),r();e(`Audio ready`),this.ready=!0}_buildGraph(){let e=this.ctx;this.master=e.createGain(),this.master.gain.value=this.volume,this.compressor=e.createDynamicsCompressor(),this.compressor.threshold.value=-9,this.compressor.knee.value=16,this.compressor.ratio.value=3,this.compressor.attack.value=.006,this.compressor.release.value=.25,this.master.connect(this.compressor),this.compressor.connect(e.destination),this.sfxBus=e.createGain(),this.sfxBus.gain.value=.9,this.sfxBus.connect(this.master);let t=av(e,2.6,(e,t,n,r,i)=>{let a=Y(9001+i*77),o=(1-t/r)**2.4;return(a()*2-1)*o*(.65+.35*Math.sin(e*19+i))},.7);this.convolver=e.createConvolver(),this.convolver.buffer=t,this.wetBus=e.createGain(),this.wetBus.gain.value=.62,this.wetBus.connect(this.convolver),this.convolver.connect(this.master),this.humFilter=e.createBiquadFilter(),this.humFilter.type=`lowpass`,this.humFilter.frequency.value=16e3,this.humFilter.Q.value=.4,this.humGain=e.createGain(),this.humGain.gain.value=0,this.humFilter.connect(this.humGain),this.humGain.connect(this.master),this.spikeGain=e.createGain(),this.spikeGain.gain.value=0,this.spikeGain.connect(this.humFilter),this.ambGain=e.createGain(),this.ambGain.gain.value=0,this.ambGain.connect(this.master),this.chaseGain=e.createGain(),this.chaseGain.gain.value=0,this.chaseGain.connect(this.master),this.heartGain=e.createGain(),this.heartGain.gain.value=0,this.heartGain.connect(this.master),this.manilaGain=e.createGain(),this.manilaGain.gain.value=0,this.manilaGain.connect(this.master),this.whisperTap=e.createGain(),this.whisperTap.gain.value=1,this.whisperTap.connect(this.sfxBus)}_makeHum(){let e=this.ctx,t=[];for(let e=1;e<=72;e++){let n=60*e,r=.16/e**.95;e%2==0&&(r*=1.12),n>1500&&n<5600&&(r*=.85),n>7e3&&(r*=.28),t.push({f:n,amp:r,phase:e*1.618%W})}let n=iv(e,4,e=>{let n=0;for(let r of t)n+=r.amp*Math.sin(W*r.f*e+r.phase);let r=.84+.1*Math.sin(W*.5*e)+.06*Math.sin(W*7.25*e+1);return n*r},{peak:.85,loopable:!0,seam:.45}),r=iv(e,4,e=>{let t=0;for(let n=2;n<=110;n+=2){let r=60*n,i=.12/n**.5*(r>2200&&r<6200?2.6:1);t+=i*Math.sin(W*r*e+n*.7)}t+=.14*Math.sin(W*3540*e+Math.sin(W*30*e)),t+=.1*Math.sin(W*4720*e+Math.sin(W*20*e+1)),t+=.07*Math.sin(W*6600*e+Math.sin(W*31*e));let n=.7+.3*Math.sin(W*30*e);return t*n},{peak:.9,loopable:!0,seam:.45});this.buffers.hum=n,this.buffers.spike=r}_makeAmbience(){let e=this.ctx,t=e.sampleRate,n=Y(31337),r={v:0},i=iv(e,6,e=>{r.in=n()*2-1;let i=nv(r,110,t),a=.7+.22*Math.sin(W*.1666667*e)+.08*Math.sin(W*.5*e+2),o=.11*Math.sin(W*36*e+Math.sin(W*.1666667*e)*.7)+.07*Math.sin(W*38.2*e+.4)+.05*Math.sin(W*53.9*e+Math.sin(W*.25*e)*.5)+.03*Math.sin(W*80.6*e+1.1);return(i*2.1*a+o)*(.86+.14*Math.sin(W*.3333333*e))},{peak:.62,loopable:!0,seam:1.2}),a=iv(e,4,e=>{let t=.55+.45*Math.sin(W*.25*e),r=.6+.4*Math.sin(+W*e+.4),i=.46*Math.sin(W*41*e)+.34*Math.sin(W*43.5*e+.7)+.2*Math.sin(W*58.2*e+.3),a=n()*2-1;return i*r*t+a*.045*(.5+.5*Math.sin(W*.5*e))},{peak:.75,loopable:!0,seam:.8}),o=iv(e,4,e=>(.75+.25*Math.sin(W*.25*e))*(.34*Math.sin(W*98*e)+.22*Math.sin(W*146.75*e+.5)+.16*Math.sin(W*196*e+1.1)+.07*Math.sin(W*261.75*e+.2)),{peak:.55,loopable:!0,seam:.6});this.buffers.amb=i,this.buffers.chase=a,this.buffers.manila=o}_makeFootsteps(){let e=this.ctx,t=[];for(let n=0;n<4;n++){let r=Y(500+n*43),i={v:0},a=e.sampleRate;t.push(iv(e,.34,(e,t,o)=>{let s=Math.exp(-e*28)*(1-Math.exp(-e*420)),c=Math.sin(W*(64+n*5)*e*(1-e*.6))*Math.exp(-e*24);i.in=r()*2-1;let l=nv(i,780+n*120,a)*2.6,u=Math.sin(W*(700+n*70)*e+Math.sin(W*45*e)*2.2)*Math.exp(-(((e-.06)/.05)**2))*.075,d=(r()*2-1)*Math.exp(-e*70)*.14;return(c*.55+l*.55+u+d)*s},{peak:.64}))}this.buffers.steps=t}_makeHoundSounds(){let e=this.ctx,t=[],n=[],r=[],i=[];for(let t=0;t<3;t++){let r=Y(700+t*17),i=1.5+t*.35;n.push(iv(e,i,e=>{let n=q(0,.14,e)*(1-q(i-.3,i,e)),a=W*(56+t*9+12*Math.sin(W*.9*e+t)+14*q(0,i,e))*e+Math.sin(W*3.1*e)*.7,o=.52+.48*Math.sin(W*(26+t*3)*e+.8*Math.sin(W*2.3*e)),s=rv(a,10,.95)*.42*o,c=(r()*2-1)*.16*(.4+.6*Math.sin(W*11*e+1)**2);return Math.tanh((s+c)*1.9)*n},{peak:.85}))}{let t=Y(833),r=1.25;n.push(iv(e,r,e=>{let n=q(0,.08,e)*(1-q(.9,r,e)),i=W*(86+55*q(0,.4,e)-25*q(.5,r,e))*e+Math.sin(W*5.6*e)*1.4,a=.5+.5*Math.sin(W*34*e+1.2*Math.sin(W*4*e)),o=rv(i,16,.9)*.36*a,s=(t()*2-1)*.28*q(.2,.5,e)*(1-q(.8,r,e));return Math.tanh((o*1.6+s*1.2+.25*a)*2.1)*n},{peak:.9}))}for(let t=0;t<2;t++){let n=Y(910+t*29),i=2.7+t*.35;r.push(iv(e,i,e=>{let r=q(.12,.95,e),a=1-q(i-.85,i-.05,e),o=118+t*26+190*r*a+7*Math.sin(W*6.2*e)*r+16*q(.15,.6,Math.sin(Math.PI*G(e/i))),s=W*o*e+.35*Math.sin(W*5.7*e),c=W*o*1.498*e+.5*Math.sin(W*4.3*e+1),l=rv(s,12,1.18)*.34+rv(c,7,1.3)*.16,u=(n()*2-1)*.12*(.6+.4*Math.sin(W*2.6*e)),d=q(.05,.5,e)*a*(.88+.12*Math.sin(W*7.1*e));return Math.tanh((l+u)*1.35)*d},{peak:.9}))}{let t=Y(1201),r=1.05,i=iv(e,r,e=>{let n=q(0,.045,e)*Math.exp(-Math.max(0,e-.3)*4.4),i=780+720*q(0,.35,e)+300*Math.sin(W*15*e)-420*q(.45,r,e),a=Math.sin(W*i*1.51*e)*3.6,o=Math.sin(W*i*e+a)*.5+Math.sin(W*i*.5*e+.8)*.3,s=.65+.35*Math.sin(W*(47-18*e)*e),c=(t()*2-1)*.25*Math.exp(-e*6);return Math.tanh((o*2.1+c)*(1.2+1.6*s))*n*s},{peak:.92});n.push(i)}{let n=Y(1500),r=1.45,i=iv(e,r,e=>{let t=q(0,.03,e)*(1-q(1.2,r,e)),i=rv(W*(72+24*Math.sin(W*2.2*e)+30*q(0,.3,e))*e,12,.9)*.42*(.55+.45*Math.sin(W*31*e)),a=880+520*q(0,.25,e)-330*q(.4,r,e),o=Math.sin(W*a*e+Math.sin(W*a*1.5*e)*3.1)*.34,s=(n()*2-1)*.32*q(.02,.12,e);return Math.tanh((i+o+s)*2.2)*t},{peak:.94});t.push(i)}for(let t=0;t<3;t++){let n=Y(1700+t*31),r=e.sampleRate,a={v:0};i.push(iv(e,.26,e=>{let i=Math.sin(W*(58+t*4)*e-e*34)*Math.exp(-e*32);a.in=n()*2-1;let o=nv(a,1200,r)*Math.exp(-e*36)*1.6,s=(n()*2-1)*Math.exp(-e*190)*.55+Math.sin(W*2700*e)*Math.exp(-e*140)*.14;return i*.55+o*.5+s},{peak:.7}))}this.buffers.growl=n,this.buffers.howl=r,this.buffers.houndStep=i,this.buffers.attack=t}_makeMisc(){let e=this.ctx,t=e.sampleRate;{let t=(e,t,n)=>{let r=e-t;return r<0?0:n*Math.exp(-r*19)*Math.sin(W*(58-12*r)*r)*q(0,.012,r)};this.buffers.heart=iv(e,1,e=>t(e,.02,1)+t(e,.29,.72),{peak:.82,loopable:!0,seam:.04})}{let n=[];for(let r=0;r<3;r++){let i=Y(2100+r*11),a={v:0};n.push(iv(e,2.1+r*.3,(e,n,o,s)=>{let c=e/(s/t),l=q(.05,.22,c)*(1-q(.7,1,c)),u=.5+.5*Math.sin(W*(3.6+r*.7)*e+1.7*Math.sin(W*1.1*e+r)),d=.55+.45*Math.sin(W*(1250+420*Math.sin(W*.8*e+r))*e*4e-4),f=i()*2-1;return a.in=f,(nv(a,2500+900*Math.sin(W*.6*e+r),t)*2.4*d+f*.05)*u**1.6*l},{peak:.6}))}this.buffers.whisper=n}{let n=[];for(let r=0;r<2;r++){let i=Y(2400+r*13),a={v:0},o={v:0};n.push(iv(e,2,e=>{let n=0,s=7+r*2;for(let t=0;t<s;t++){let r=e-(.08+1.65/s*t+(i()-.5)*.04);r>0&&r<.16&&(n=Math.max(n,Math.exp(-r*24)*(1-Math.exp(-r*300))))}let c=i()*2-1;o.in=c-a.v,a.in=c;let l=nv(a,3800,t);return(nv(o,1600,t)*1.6+l*.4)*n},{peak:.62}))}this.buffers.scratch=n}{let n=[];for(let r=0;r<2;r++){let i=Y(2700+r*19),a={v:0};n.push(iv(e,1.25,e=>{let n=q(0,.06,e)*(1-q(.5,1.15,e)),o=42+r*11+16*Math.sin(W*1.4*e+r)+10*e,s=Math.sin(W*o*e+Math.sin(W*5*e)*.8)*Math.exp(-e*3.2);return a.in=i()*2-1,(s*.7+nv(a,220,t)*1.5*Math.exp(-e*6))*n},{peak:.6}))}this.buffers.creak=n}{let n=Y(3101),r={v:0};this.buffers.paper=iv(e,.5,e=>{let i=(.5+.5*Math.sin(W*47*e+Math.sin(W*17*e)*2))**3;return r.in=n()*2-1,nv(r,4800,t)*1.5*i*q(0,.03,e)*(1-q(.3,.5,e))},{peak:.55})}{let t=iv(e,.55,e=>{let t=Math.exp(-e*15);return(Math.sin(W*1318*e)*.5+Math.sin(W*1972*e+.4)*.28+Math.sin(W*2637*e)*.16)*t*q(0,.008,e)},{peak:.6});this.buffers.pickup=t}{let t=Y(3201);this.buffers.drink=iv(e,1.25,e=>{let n=0;for(let r=0;r<3;r++){let i=e-(.1+r*.36);if(i>0&&i<.32){let e=190-i*190;n+=Math.sin(W*e*i+Math.sin(W*28*i)*1.2)*Math.exp(-i*9)*(1-Math.exp(-i*90))*.7,n+=(t()*2-1)*Math.exp(-i*34)*.16}}return n},{peak:.6})}this.buffers.click=iv(e,.07,e=>Math.sin(W*920*e)*Math.exp(-e*90)*.6,{peak:.4});{let n=Y(3501),r={v:0};this.buffers.whoosh=iv(e,1.6,(e,i,a,o)=>{let s=e/(o/t),c=Math.sin(Math.PI*s**.7)**1.4;r.in=n()*2-1;let l=180+2600*s**1.8,u=nv(r,l,t)*2.2,d=Math.sin(W*(70-42*s)*e)*.55*(1-s)*q(0,.1,s);return(u*.6+d)*c},{peak:.8})}{let n=Y(3601),r={v:0};this.buffers.drip=iv(e,.5,e=>{let i=Math.exp(-e*18)*(1-Math.exp(-e*800)),a=Math.sin(W*1450*e)*.6+Math.sin(W*2170*e)*.25;return r.in=n()*2-1,(a+nv(r,1500,t)*.6)*i},{peak:.45})}}_makeCinema(){let e=this.ctx,t=e.sampleRate;{let t=Y(4101);this.buffers.knock=iv(e,.55,e=>{let n=e,r=Math.sin(W*62*n*(1-n*.35))*Math.exp(-n*16),i=Math.sin(W*118*n)*Math.exp(-n*30)*.4,a=(t()*2-1)*Math.exp(-n*80)*.35;return(r+i+a)*q(0,.004,n)},{peak:.82})}{let n=Y(4207),r={v:0},i={v:0};this.buffers.rumble=iv(e,3.4,(e,a,o,s)=>{let c=e/(s/t),l=q(0,.22,c)*(1-q(.78,1,c));r.in=n()*2-1;let u=nv(r,64,t)*3;i.in=n()*2-1;let d=nv(i,180,t)*.8,f=Math.sin(W*29*e+Math.sin(W*.7*e)*.6)*.55+Math.sin(W*43.5*e+.8)*.25;return(u+d*.5+f*(.55+.45*Math.sin(W*.5*e+1)))*l},{peak:.85})}{let n=Y(4303),r={v:0},i={v:0};this.buffers.tear=iv(e,2.8,(e,a,o,s)=>{let c=e/(s/t),l=q(0,.05,c)*(.55+.45*Math.sin(Math.PI*Math.min(1,c*1.08))**.55)*(1-q(.9,1,c)),u=n()*2-1;r.in=u,i.in=u;let d=nv(i,2600,t)-nv(r,420,t),f=(.5+.5*Math.sin(W*23*e+Math.sin(W*7*e)*2))**1.6,p=n()>.965?(n()*2-1)*1.6:0;return(d*(1.7+2*f)+p*.5)*l},{peak:.88})}{let n=Y(4409),r={v:0};this.buffers.impact=iv(e,2.4,e=>{let i=q(0,.006,e),a=78*Math.exp(-e*4.2)+32,o=Math.sin(W*a*e)*Math.exp(-e*3.6),s=Math.sin(W*41*e)*Math.exp(-e*2.2)*.4;r.in=n()*2-1;let c=nv(r,220,t)*Math.exp(-e*8)*2.4,l=(n()*2-1)*Math.exp(-e*4.5)*q(.06,.2,e)*.16;return(o+s+c+l)*i},{peak:.95})}{let n=Y(4417),r={v:0},i={v:0};this.buffers.killBite=iv(e,.7,e=>{let a=q(0,.003,e),o=Math.sin(W*190*e)*Math.exp(-e*55)+Math.sin(W*560*e+.5)*Math.exp(-e*85)*.6;r.in=n()*2-1;let s=nv(r,1900,t)*Math.exp(-e*24)*2.2;i.in=n()*2-1;let c=(i.in-nv(i,260,t))*Math.exp(-e*15)*.9*(.5+.5*Math.sin(W*13*e)),l=Math.sin(W*(72*Math.exp(-e*6)+34)*e)*Math.exp(-e*11)*.9;return Math.tanh((o*.8+s*.85+c+l)*1.35)*a},{peak:.95})}{let t=Y(4513);this.buffers.static=iv(e,.5,e=>{let n=q(0,.01,e)*(1-q(.38,.5,e)),r=Math.sin(W*47*e)>-.2?1:.25;return((t()*2-1)*.8+Math.sin(W*118*e)*.25)*r*n},{peak:.6})}{let n=Y(4611),r={v:0};this.buffers.riser=iv(e,3.2,(e,i,a,o)=>{let s=e/(o/t),c=s**1.7*(1-q(.965,1,s)),l=92*2**(s*2.35),u=.7+.3*Math.sin(W*(5+16*s)*e),d=Math.sin(W*l*e+.8*Math.sin(W*l*.5*e))*.48+Math.sin(W*l*1.5*e+.4)*.18;r.in=n()*2-1;let f=nv(r,260+3600*s*s,t)*2.2;return(d*.6+f*.55)*u*c},{peak:.82})}this.buffers.tinnitus=iv(e,5.2,(e,n,r,i)=>{let a=e/(i/t),o=q(0,.15,e)*(1-a)**1.35;return(Math.sin(W*3940*e)*.5+Math.sin(W*5210*e+.6)*.26+Math.sin(W*6170*e+1.3)*.12)*o},{peak:.32});{let n=Y(4733),r={v:0};this.buffers.push=iv(e,1.4,e=>{let i=Math.exp(-(((e-.42)/.24)**2))*.7+Math.exp(-(((e-.86)/.2)**2))*.45;r.in=n()*2-1;let a=nv(r,1300,t)*2*i,o=Math.sin(W*58*e)*Math.exp(-(((e-.28)/.09)**2))*.7;return a*.55+o},{peak:.55})}}_initMusic(){if(this._tracks||!this.ctx)return;let e=this.ctx;this.musicBus=e.createGain(),this.musicBus.gain.value=.95,this.musicBus.connect(this.master),this.musicFilter=e.createBiquadFilter(),this.musicFilter.type=`lowpass`,this.musicFilter.frequency.value=2e4,this.musicFilter.Q.value=.5,this.musicFilter.connect(this.musicBus),this._tracks={};for(let t of[{key:`intro`,file:`music/house-of-leaves-intro.mp3`,loop:!1},{key:`explore`,file:`music/ossuary6-air-loop.mp3`,loop:!0}]){let n=new Audio;n.preload=`auto`,n.loop=t.loop,n.src=new URL(`./${t.file}`,document.baseURI).href,n.setAttribute(`playsinline`,``);let r=e.createGain();r.gain.value=0;try{e.createMediaElementSource(n).connect(r),r.connect(this.musicFilter)}catch(e){console.warn(`Music graph fallback`,e)}try{n.load()}catch{}this._tracks[t.key]={el:n,gain:r,wanted:!1,stopAt:0,lastTry:-10}}}_tryPlayTrack(e){let t=this._tracks&&this._tracks[e];if(!t||!this.ctx||!t.el.paused)return;let n=this.ctx.currentTime;if(!(n-t.lastTry<.35)){t.lastTry=n;try{let e=t.el.play();e&&typeof e.catch==`function`&&e.catch(()=>{})}catch{}}}fadeToExplore(){this._preExplore=!0;let e=this._tracks&&this._tracks.intro;e&&(e.wanted=!1,e.stopAt=this._now()+3.2)}_updateMusic(e,t){if(!this.ready||!this.ctx||!this._tracks||!this.started)return;let n=this.ctx.currentTime,r=t.musicMode||`none`;r!==`intro`&&r!==`cutscene`&&(this._preExplore=!1);let i=r===`intro`&&!this._preExplore,a=[`play`,`pause`,`dying`,`sighting`].includes(r),o=i,s=r===`intro`&&this._preExplore||a,c=this._tracks.intro;if(c){if(o){if(c.wanted=!0,c.stopAt=0,this._prevMusicMode!==`intro`){try{c.el.currentTime=0}catch{}this._tryPlayTrack(`intro`),c.gain.gain.setTargetAtTime(.95,n,.45)}else c.el.ended?c.gain.gain.setTargetAtTime(0,n,.8):(this._tryPlayTrack(`intro`),c.gain.gain.setTargetAtTime(.95,n,.45))}else if(c.wanted=!1,c.gain.gain.setTargetAtTime(0,n,.8),c.stopAt||=n+3.4,n>=c.stopAt&&!c.el.paused)try{c.el.pause(),c.el.currentTime=0}catch{}}let l=2e4,u=this._tracks.explore;if(u){if(s){u.wanted=!0,u.stopAt=0,this._tryPlayTrack(`explore`);let e=t.zone||`normal`,a=G(t.danger||0,0,1),o=.88;r===`intro`?o=.9:r===`play`?(o=.86+.08*a,e===`manila`?(o*=.55,l=6800):e===`blackout`||e===`dark`?(o*=.78,l=4200):e===`red`?(o*=.95,l=9e3):e===`wet`?(o*=.92,l=11e3):e===`storage`?(o*=.9,l=1e4):e===`exit`&&(o*=1,l=15e3),a>.55&&l>12e3&&(l=18e3)):r===`pause`?(o=.34,l=1100):r===`sighting`?(o=.46,l=750):r===`dying`&&(o=.6,l=1400);let s=i?.75:r===`pause`?.3:r===`sighting`?.4:.55;u.gain.gain.setTargetAtTime(o,n,s)}else if(u.wanted=!1,u.gain.gain.setTargetAtTime(0,n,.6),u.stopAt||=n+3,n>=u.stopAt&&!u.el.paused)try{u.el.pause()}catch{}}this.musicFilter&&(i||r===`intro`||r===`play`?r===`play`&&l===2e4&&(l=16e3):l=r===`pause`?1100:r===`sighting`?750:r===`dying`?1400:700,this.musicFilter.frequency.setTargetAtTime(G(l,200,2e4),n,.4)),this._prevMusicMode=r}debugMusic(){if(!this._tracks)return null;let e={mode:this._prevMusicMode,preExplore:this._preExplore,ctx:this.ctx?this.ctx.state:`none`,started:this.started,filter:this.musicFilter?Math.round(this.musicFilter.frequency.value):null};for(let[t,n]of Object.entries(this._tracks))e[t]={paused:n.el.paused,currentTime:Number(n.el.currentTime.toFixed(2)),duration:Number.isFinite(n.el.duration)?Number(n.el.duration.toFixed(1)):null,gain:Number(n.gain.gain.value.toFixed(3)),wanted:n.wanted,readyState:n.el.readyState,error:n.el.error?n.el.error.code:null};return e}cue(e,t={}){if(!this.ready)return;let n=this.buffers[e];n&&this.playBuffer(n,{gain:t.gain??.85,rate:t.rate??1,pan:t.pan??0,reverb:t.reverb??.2,when:t.when??0})}async start(){if(this.ctx||await this.prepare(),!this.ctx||!this.ready)return!1;try{this.ctx.state===`suspended`&&this.ctx.resume().catch(()=>{})}catch{}if(!this.started){this.started=!0;let e=this.ctx,t=(t,n,r=1)=>{let i=e.createBufferSource();i.buffer=this.buffers[t],i.loop=!0;let a=e.createGain();return a.gain.value=r,i.connect(a),a.connect(n),i.start(0),{src:i,gain:a}};this.loops.hum=t(`hum`,this.humFilter,1),this.loops.spike=t(`spike`,this.spikeGain,1),this.loops.amb=t(`amb`,this.ambGain,1),this.loops.chase=t(`chase`,this.chaseGain,1),this.loops.heart=t(`heart`,this.heartGain,1),this.loops.manila=t(`manila`,this.manilaGain,1)}for(let e of Object.values(this._tracks||{}))e.wanted&&(e.lastTry=-10,this._tryPlayTrack(e===this._tracks.intro?`intro`:`explore`));return!0}setVolume(e){this.volume=G(e,0,1),this.master&&this.master.gain.setTargetAtTime(this.volume,this.ctx.currentTime,.05)}_now(){return this.ctx?this.ctx.currentTime:0}_set(e,t,n=.1){e&&e.setTargetAtTime(t,this.ctx.currentTime,n)}_makePanner(e){let t=this.ctx.createPanner();return t.panningModel=`HRTF`,t.distanceModel=`inverse`,t.refDistance=2.2,t.maxDistance=55,t.rolloffFactor=1.25,t.positionX?(t.positionX.value=e.x,t.positionY.value=e.y??1.2,t.positionZ.value=e.z):t.setPosition&&t.setPosition(e.x,e.y??1.2,e.z),t}_connectOut(e,t,{pan:n=0,reverb:r=0,bus:i=null,position:a=null}={}){let o=this.ctx,s=o.createGain();s.gain.value=t,e.connect(s);let c=s;if(a){let e=this._makePanner(a);s.connect(e),c=e}else if(n!==0&&o.createStereoPanner){let e=o.createStereoPanner();e.pan.value=G(n,-1,1),s.connect(e),c=e}if(c.connect(i||this.sfxBus),r>0){let e=o.createGain();e.gain.value=r,c.connect(e),e.connect(this.wetBus)}return{gain:s,out:c}}playBuffer(e,{gain:t=1,rate:n=1,pan:r=0,reverb:i=0,position:a=null,when:o=0,bus:s=null,rateEnd:c=null}={}){if(!this.ready||!this.ctx||!e)return;let l=this.ctx.createBufferSource();l.buffer=e,c===null?l.playbackRate.value=n:(l.playbackRate.setValueAtTime(n,this.ctx.currentTime+o),l.playbackRate.linearRampToValueAtTime(c,this.ctx.currentTime+o+e.duration)),this._connectOut(l,t,{pan:r,reverb:i,position:a,bus:s}),l.start(this.ctx.currentTime+o)}uiClick(){this.playBuffer(this.buffers.click,{gain:.7})}playStep(e=`walk`,t=!1){if(!this.ready)return;let n=this.buffers.steps,r=n[this._stepFlip++%n.length],i=(e===`sprint`?1.1:e===`crouch`?.86:1)*(.94+Math.random()*.12),a=(e===`sprint`?.56:e===`crouch`?.22:.36)*(t?1.15:1);this.playBuffer(r,{gain:a,rate:i,pan:(Math.random()-.5)*.08,reverb:t?.18:.06})}playPaper(){this.playBuffer(this.buffers.paper,{gain:.7,rate:.92+Math.random()*.15,reverb:.04})}playPickup(){this.playBuffer(this.buffers.pickup,{gain:.55,rate:.95+Math.random()*.1,reverb:.1}),this.playBuffer(this.buffers.paper,{gain:.22,rate:1.4,when:.03})}playDrink(){this.playBuffer(this.buffers.drink,{gain:.7,rate:1,reverb:.03})}playWhoosh(e=1){this.playBuffer(this.buffers.whoosh,{gain:.9,rate:e,reverb:.25})}playCreak(e=0,t=.45){let n=this.buffers.creak;this.playBuffer(n[Math.floor(Math.random()*n.length)],{gain:t,rate:.8+Math.random()*.4,pan:e,reverb:.25})}playWhisper(e=0,t=.4){let n=this.buffers.whisper;this.playBuffer(n[Math.floor(Math.random()*n.length)],{gain:t,rate:.85+Math.random()*.3,pan:e,reverb:.3})}playScratch(e=0,t=.45){let n=this.buffers.scratch;this.playBuffer(n[Math.floor(Math.random()*n.length)],{gain:t,rate:.9+Math.random()*.2,pan:e,reverb:.25})}playDrip(e=0,t=.35){this.playBuffer(this.buffers.drip,{gain:t,rate:.85+Math.random()*.3,pan:e,reverb:.45})}playHound(e,t=null,n={}){if(!this.ready)return;let r=t?{x:t.x,y:t.y??1.3,z:t.z}:null;if(e===`howl`||e===`finalHowl`){let t=this.buffers.howl,i=t[Math.floor(Math.random()*t.length)],a=e===`finalHowl`?1:n.gain??.9;this.playBuffer(i,{gain:a,rate:.93+Math.random()*.12,reverb:.55,position:r})}else if(e===`shriek`){let e=this.buffers.growl[4];this.playBuffer(e,{gain:.95,rate:.96+Math.random()*.08,reverb:.5,position:r})}else if(e===`snarl`){let e=this.buffers.growl[3];this.playBuffer(e,{gain:.8,rate:.86,reverb:.4,position:r})}else if(e===`growl`){let e=n.soft||n.state===`stalk`,t=n.state===`chase`?1:Math.floor(Math.random()*3),i=this.buffers.growl[t];this.playBuffer(i,{gain:e?.46:n.state===`eyelock`?.8:.68,rate:.9+Math.random()*.18,reverb:.34,position:r})}else if(e===`attack`)this.playBuffer(this.buffers.attack[0],{gain:1,rate:1,reverb:.2,position:null});else if(e===`step`){let e=this.buffers.houndStep,t=e[Math.floor(Math.random()*e.length)],i=(n.speed||0)>2.6;this.playBuffer(t,{gain:i?.62:.42,rate:.86+Math.random()*.22,reverb:.2,position:r})}}updateListener(e,t){if(!this.ready||!this.ctx)return;let n=this.ctx.listener,r=this.ctx.currentTime,i=e||{x:0,y:1.6,z:0},a=t||{x:0,y:0,z:-1};try{n.positionX?(n.positionX.setTargetAtTime(i.x,r,.02),n.positionY.setTargetAtTime(i.y,r,.02),n.positionZ.setTargetAtTime(i.z,r,.02),n.forwardX.setTargetAtTime(a.x,r,.02),n.forwardY.setTargetAtTime(a.y,r,.02),n.forwardZ.setTargetAtTime(a.z,r,.02),n.upX.value=0,n.upY.value=1,n.upZ.value=0):n.setPosition&&(n.setPosition(i.x,i.y,i.z),n.setOrientation(a.x,a.y,a.z,0,1,0))}catch{}}update(e,t){if(!this.ready||!this.ctx||!this.started)return;this._updateMusic(e,t||{});let n=t.active,r=this.ctx.currentTime,i=t.zone||`normal`,a=G(t.buzz||0,0,1),o=!!t.earsCovered,s=G(t.danger||0,0,1),c=G(t.sanity??100,0,100),l=!!t.paused,u=l||!n?.25:1,d=.09;i===`blackout`?d=.018:i===`manila`?d=.035:i===`red`?d=.075:i===`exit`?d=.08:i===`base`?d=.04:i===`corridor`||i===`office`||i===`rubber`||i===`brick`||i===`infirmary`||i===`art`?d=.06:i===`exit2`?d=.055:i===`hall`&&(d=.095);let f=o?.14:1;this._set(this.humGain.gain,d*(1+1.5*a)*f*u,.09),this._set(this.spikeGain.gain,a*.28*(o?.06:1)*u,.07),this._set(this.humFilter.frequency,o?320:a>.04?6500:15e3,.08),this.loops.hum&&this._set(this.loops.hum.src.playbackRate,1+.03*a+.004*Math.sin(r*.7),.15);let p=i===`blackout`?.36:i===`red`?.27:i===`manila`?.1:i===`normal`?.2:.21;i===`base`?p=.1:i===`corridor`||i===`office`||i===`rubber`||i===`brick`||i===`infirmary`||i===`art`?p=.17:i===`hall`?p=.24:i===`exit2`&&(p=.26),this._set(this.ambGain.gain,p*u,.2),this._set(this.chaseGain.gain,(.03+.16*s)*(l||!n?0:1)*q(.06,.62,s+.02),.25),this._set(this.manilaGain.gain,(i===`manila`?.22:i===`base`?.16:0)*u,.3);let m=n&&!l?G((s*.68+(1-c/100)*.22)*(s>.12||c<32),0,.58):0;if(this._set(this.heartGain.gain,m,.18),this.loops.heart&&this._set(this.loops.heart.src.playbackRate,.95+.55*s+(c<30?.12:0),.3),n&&!l&&t.events!==!1&&(this._eventTimer-=e,this._eventTimer<=0)){let e=c<45,t=Math.random(),n=(Math.random()-.5)*1.6;e&&t<.42?this.playWhisper(n,.28+(1-c/100)*.2):t<.58?this.playScratch(n,.3):(i===`blackout`||i===`hall`||i===`exit2`||i===`corridor`)&&t<.8?this.playDrip(n,.3):this.playCreak(n,.34);let r=e?6.5:10.5;this._eventTimer=r+Math.random()*(i===`blackout`?7:9)}this.updateListener(t.listenerPos,t.listenerForward)}},sv={name:`CopyShader`,uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`},cv=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error(`THREE.Pass: .render() must be implemented in derived pass.`)}dispose(){}},lv=new Td(-1,1,1,-1,0,1),uv=new class extends _o{constructor(){super(),this.setAttribute(`position`,new io([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute(`uv`,new io([0,2,0,0,2,0],2))}},dv=class{constructor(e){this._mesh=new V(uv,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,lv)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}},fv=class extends cv{constructor(e,t=`tDiffuse`){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof lu?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=ou.clone(e.uniforms),this.material=new lu({name:e.name===void 0?`unspecified`:e.name,defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new dv(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}},pv=class extends cv{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let r=e.getContext(),i=e.state,a,o;i.buffers.color.setMask(!1),i.buffers.depth.setMask(!1),i.buffers.color.setLocked(!0),i.buffers.depth.setLocked(!0),this.inverse?(a=0,o=1):(a=1,o=0),i.buffers.stencil.setTest(!0),i.buffers.stencil.setOp(r.REPLACE,r.REPLACE,r.REPLACE),i.buffers.stencil.setFunc(r.ALWAYS,a,0xffffffff),i.buffers.stencil.setClear(o),i.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),i.buffers.color.setLocked(!1),i.buffers.depth.setLocked(!1),i.buffers.color.setMask(!0),i.buffers.depth.setMask(!0),i.buffers.stencil.setLocked(!1),i.buffers.stencil.setFunc(r.EQUAL,1,0xffffffff),i.buffers.stencil.setOp(r.KEEP,r.KEEP,r.KEEP),i.buffers.stencil.setLocked(!0)}},mv=class extends cv{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}},hv=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new R);this._width=n.width,this._height=n.height,t=new lr(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:g}),t.texture.name=`EffectComposer.rt1`}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name=`EffectComposer.rt2`,this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new fv(sv),this.copyPass.material.blending=0,this.timer=new sf}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let t=0,r=this.passes.length;t<r;t++){let r=this.passes[t];if(r.enabled!==!1){if(r.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(t),r.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),r.needsSwap){if(n){let t=this.renderer.getContext(),n=this.renderer.state.buffers.stencil;n.setFunc(t.NOTEQUAL,1,0xffffffff),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),n.setFunc(t.EQUAL,1,0xffffffff)}this.swapBuffers()}pv!==void 0&&(r instanceof pv?n=!0:r instanceof mv&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new R);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,(e=this.renderTarget1.clone()).setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,r=this._height*this._pixelRatio;this.renderTarget1.setSize(n,r),this.renderTarget2.setSize(n,r);for(let e=0;e<this.passes.length;e++)this.passes[e].setSize(n,r)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}},gv=class extends cv{constructor(e,t,n=null,r=null,i=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=r,this.clearAlpha=i,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new B}render(e,t,n){let r=e.autoClear,i,a;e.autoClear=!1,this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(i=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==1&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(i),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=r}},_v={name:`LuminosityHighPassShader`,uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new B(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`},vv=class e extends cv{constructor(e,t=1,n,r){super(),this.strength=t,this.radius=n,this.threshold=r,this.resolution=e===void 0?new R(256,256):new R(e.x,e.y),this.clearColor=new B(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let i=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new lr(i,a,{type:g,depthBuffer:!1}),this.renderTargetBright.texture.name=`UnrealBloomPass.bright`,this.renderTargetBright.texture.generateMipmaps=!1;for(let e=0;e<this.nMips;e++){let t=new lr(i,a,{type:g,depthBuffer:!1});t.texture.name=`UnrealBloomPass.h`+e,t.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(t);let n=new lr(i,a,{type:g,depthBuffer:!1});n.texture.name=`UnrealBloomPass.v`+e,n.texture.generateMipmaps=!1,this.renderTargetsVertical.push(n),i=Math.round(i/2),a=Math.round(a/2)}let o=_v;this.highPassUniforms=ou.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=r,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new lu({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let s=[6,10,14,18,22];i=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let e=0;e<this.nMips;e++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(s[e])),this.separableBlurMaterials[e].uniforms.invSize.value=new R(1/i,1/a),i=Math.round(i/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new z(1,1,1),new z(1,1,1),new z(1,1,1),new z(1,1,1),new z(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=ou.clone(sv.uniforms),this.blendMaterial=new lu({uniforms:this.copyUniforms,vertexShader:sv.vertexShader,fragmentShader:sv.fragmentShader,premultipliedAlpha:!0,blending:2,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new B,this._oldClearAlpha=1,this._basic=new Ss,this._fsQuad=new dv(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),r=Math.round(t/2);this.renderTargetBright.setSize(n,r);for(let e=0;e<this.nMips;e++)this.renderTargetsHorizontal[e].setSize(n,r),this.renderTargetsVertical[e].setSize(n,r),this.separableBlurMaterials[e].uniforms.invSize.value=new R(1/n,1/r),n=Math.round(n/2),r=Math.round(r/2)}render(t,n,r,i,a){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();let o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),a&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=r.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=r.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let s=this.renderTargetBright;for(let n=0;n<this.nMips;n++)this._fsQuad.material=this.separableBlurMaterials[n],this.separableBlurMaterials[n].uniforms.colorTexture.value=s.texture,this.separableBlurMaterials[n].uniforms.direction.value=e.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[n]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[n].uniforms.colorTexture.value=this.renderTargetsHorizontal[n].texture,this.separableBlurMaterials[n].uniforms.direction.value=e.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[n]),t.clear(),this._fsQuad.render(t),s=this.renderTargetsVertical[n];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,a&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(r),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=o}_getSeparableBlurMaterial(e){let t=[],n=e/3;for(let r=0;r<e;r++)t.push(.39894*Math.exp(-.5*r*r/(n*n))/n);let r=[],i=[];for(let n=1;n<e;n+=2){let a=t[n],o=n+1<e?t[n+1]:0,s=a+o;r.push((n*a+(n+1)*o)/s),i.push(s)}return new lu({defines:{KERNEL_PAIRS:r.length},uniforms:{colorTexture:{value:null},invSize:{value:new R(.5,.5)},direction:{value:new R(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:r},gaussianWeights:{value:i}},vertexShader:`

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

				}`})}_getCompositeMaterial(e){return new lu({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}};vv.BlurDirectionX=new R(1,0),vv.BlurDirectionY=new R(0,1);var yv={name:`OutputShader`,uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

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

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`},bv=class extends cv{constructor(){super(),this.isOutputPass=!0,this.uniforms=ou.clone(yv.uniforms),this.material=new uu({name:yv.name,uniforms:this.uniforms,vertexShader:yv.vertexShader,fragmentShader:yv.fragmentShader}),this._fsQuad=new dv(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},Cn.getTransfer(this._outputColorSpace)===`srgb`&&(this.material.defines.SRGB_TRANSFER=``),this._toneMapping===1?this.material.defines.LINEAR_TONE_MAPPING=``:this._toneMapping===2?this.material.defines.REINHARD_TONE_MAPPING=``:this._toneMapping===3?this.material.defines.CINEON_TONE_MAPPING=``:this._toneMapping===4?this.material.defines.ACES_FILMIC_TONE_MAPPING=``:this._toneMapping===6?this.material.defines.AGX_TONE_MAPPING=``:this._toneMapping===7?this.material.defines.NEUTRAL_TONE_MAPPING=``:this._toneMapping===5&&(this.material.defines.CUSTOM_TONE_MAPPING=``),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}},xv={name:`FXAAShader`,uniforms:{tDiffuse:{value:null},resolution:{value:new R(1/1024,1/512)}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec2 resolution;
		varying vec2 vUv;

		#define EDGE_STEP_COUNT 6
		#define EDGE_GUESS 8.0
		#define EDGE_STEPS 1.0, 1.5, 2.0, 2.0, 2.0, 4.0
		const float edgeSteps[EDGE_STEP_COUNT] = float[EDGE_STEP_COUNT]( EDGE_STEPS );

		float _ContrastThreshold = 0.0312;
		float _RelativeThreshold = 0.063;
		float _SubpixelBlending = 1.0;

		vec4 Sample( sampler2D  tex2D, vec2 uv ) {

			return texture( tex2D, uv );

		}

		float SampleLuminance( sampler2D tex2D, vec2 uv ) {

			return dot( Sample( tex2D, uv ).rgb, vec3( 0.3, 0.59, 0.11 ) );

		}

		float SampleLuminance( sampler2D tex2D, vec2 texSize, vec2 uv, float uOffset, float vOffset ) {

			uv += texSize * vec2(uOffset, vOffset);
			return SampleLuminance(tex2D, uv);

		}

		struct LuminanceData {

			float m, n, e, s, w;
			float ne, nw, se, sw;
			float highest, lowest, contrast;

		};

		LuminanceData SampleLuminanceNeighborhood( sampler2D tex2D, vec2 texSize, vec2 uv ) {

			LuminanceData l;
			l.m = SampleLuminance( tex2D, uv );
			l.n = SampleLuminance( tex2D, texSize, uv,  0.0,  1.0 );
			l.e = SampleLuminance( tex2D, texSize, uv,  1.0,  0.0 );
			l.s = SampleLuminance( tex2D, texSize, uv,  0.0, -1.0 );
			l.w = SampleLuminance( tex2D, texSize, uv, -1.0,  0.0 );

			l.ne = SampleLuminance( tex2D, texSize, uv,  1.0,  1.0 );
			l.nw = SampleLuminance( tex2D, texSize, uv, -1.0,  1.0 );
			l.se = SampleLuminance( tex2D, texSize, uv,  1.0, -1.0 );
			l.sw = SampleLuminance( tex2D, texSize, uv, -1.0, -1.0 );

			l.highest = max( max( max( max( l.n, l.e ), l.s ), l.w ), l.m );
			l.lowest = min( min( min( min( l.n, l.e ), l.s ), l.w ), l.m );
			l.contrast = l.highest - l.lowest;
			return l;

		}

		bool ShouldSkipPixel( LuminanceData l ) {

			float threshold = max( _ContrastThreshold, _RelativeThreshold * l.highest );
			return l.contrast < threshold;

		}

		float DeterminePixelBlendFactor( LuminanceData l ) {

			float f = 2.0 * ( l.n + l.e + l.s + l.w );
			f += l.ne + l.nw + l.se + l.sw;
			f *= 1.0 / 12.0;
			f = abs( f - l.m );
			f = clamp( f / l.contrast, 0.0, 1.0 );

			float blendFactor = smoothstep( 0.0, 1.0, f );
			return blendFactor * blendFactor * _SubpixelBlending;

		}

		struct EdgeData {

			bool isHorizontal;
			float pixelStep;
			float oppositeLuminance, gradient;

		};

		EdgeData DetermineEdge( vec2 texSize, LuminanceData l ) {

			EdgeData e;
			float horizontal =
				abs( l.n + l.s - 2.0 * l.m ) * 2.0 +
				abs( l.ne + l.se - 2.0 * l.e ) +
				abs( l.nw + l.sw - 2.0 * l.w );
			float vertical =
				abs( l.e + l.w - 2.0 * l.m ) * 2.0 +
				abs( l.ne + l.nw - 2.0 * l.n ) +
				abs( l.se + l.sw - 2.0 * l.s );
			e.isHorizontal = horizontal >= vertical;

			float pLuminance = e.isHorizontal ? l.n : l.e;
			float nLuminance = e.isHorizontal ? l.s : l.w;
			float pGradient = abs( pLuminance - l.m );
			float nGradient = abs( nLuminance - l.m );

			e.pixelStep = e.isHorizontal ? texSize.y : texSize.x;

			if (pGradient < nGradient) {

				e.pixelStep = -e.pixelStep;
				e.oppositeLuminance = nLuminance;
				e.gradient = nGradient;

			} else {

				e.oppositeLuminance = pLuminance;
				e.gradient = pGradient;

			}

			return e;

		}

		float DetermineEdgeBlendFactor( sampler2D  tex2D, vec2 texSize, LuminanceData l, EdgeData e, vec2 uv ) {

			vec2 uvEdge = uv;
			vec2 edgeStep;
			if (e.isHorizontal) {

				uvEdge.y += e.pixelStep * 0.5;
				edgeStep = vec2( texSize.x, 0.0 );

			} else {

				uvEdge.x += e.pixelStep * 0.5;
				edgeStep = vec2( 0.0, texSize.y );

			}

			float edgeLuminance = ( l.m + e.oppositeLuminance ) * 0.5;
			float gradientThreshold = e.gradient * 0.25;

			vec2 puv = uvEdge + edgeStep * edgeSteps[0];
			float pLuminanceDelta = SampleLuminance( tex2D, puv ) - edgeLuminance;
			bool pAtEnd = abs( pLuminanceDelta ) >= gradientThreshold;

			for ( int i = 1; i < EDGE_STEP_COUNT && !pAtEnd; i++ ) {

				puv += edgeStep * edgeSteps[i];
				pLuminanceDelta = SampleLuminance( tex2D, puv ) - edgeLuminance;
				pAtEnd = abs( pLuminanceDelta ) >= gradientThreshold;

			}

			if ( !pAtEnd ) {

				puv += edgeStep * EDGE_GUESS;

			}

			vec2 nuv = uvEdge - edgeStep * edgeSteps[0];
			float nLuminanceDelta = SampleLuminance( tex2D, nuv ) - edgeLuminance;
			bool nAtEnd = abs( nLuminanceDelta ) >= gradientThreshold;

			for ( int i = 1; i < EDGE_STEP_COUNT && !nAtEnd; i++ ) {

				nuv -= edgeStep * edgeSteps[i];
				nLuminanceDelta = SampleLuminance( tex2D, nuv ) - edgeLuminance;
				nAtEnd = abs( nLuminanceDelta ) >= gradientThreshold;

			}

			if ( !nAtEnd ) {

				nuv -= edgeStep * EDGE_GUESS;

			}

			float pDistance, nDistance;
			if ( e.isHorizontal ) {

				pDistance = puv.x - uv.x;
				nDistance = uv.x - nuv.x;

			} else {

				pDistance = puv.y - uv.y;
				nDistance = uv.y - nuv.y;

			}

			float shortestDistance;
			bool deltaSign;
			if ( pDistance <= nDistance ) {

				shortestDistance = pDistance;
				deltaSign = pLuminanceDelta >= 0.0;

			} else {

				shortestDistance = nDistance;
				deltaSign = nLuminanceDelta >= 0.0;

			}

			if ( deltaSign == ( l.m - edgeLuminance >= 0.0 ) ) {

				return 0.0;

			}

			return 0.5 - shortestDistance / ( pDistance + nDistance );

		}

		vec4 ApplyFXAA( sampler2D  tex2D, vec2 texSize, vec2 uv ) {

			LuminanceData luminance = SampleLuminanceNeighborhood( tex2D, texSize, uv );
			if ( ShouldSkipPixel( luminance ) ) {

				return Sample( tex2D, uv );

			}

			float pixelBlend = DeterminePixelBlendFactor( luminance );
			EdgeData edge = DetermineEdge( texSize, luminance );
			float edgeBlend = DetermineEdgeBlendFactor( tex2D, texSize, luminance, edge, uv );
			float finalBlend = max( pixelBlend, edgeBlend );

			if (edge.isHorizontal) {

				uv.y += edge.pixelStep * finalBlend;

			} else {

				uv.x += edge.pixelStep * finalBlend;

			}

			return Sample( tex2D, uv );

		}

		void main() {

			gl_FragColor = ApplyFXAA( tDiffuse, resolution.xy, vUv );

		}`},Sv=class extends fv{constructor(){super(xv)}setSize(e,t){this.material.uniforms.resolution.value.set(1/e,1/t)}},Cv={uniforms:{tDiffuse:{value:null},uTime:{value:0},uRes:{value:new R(1280,720)},uFear:{value:0},uDanger:{value:0},uEyelock:{value:0},uBuzz:{value:0},uRed:{value:0},uBlackout:{value:0},uExhaust:{value:0},uDamage:{value:0},uFlash:{value:0},uFlashColor:{value:new B(1,.96,.86)},uFade:{value:0},uFadeColor:{value:new B(0,0,0)}},vertexShader:`
    varying vec2 vUv;
    void main() {
      vUv = uv;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
  `,fragmentShader:`
    uniform sampler2D tDiffuse;
    uniform float uTime;
    uniform vec2 uRes;
    uniform float uFear;
    uniform float uDanger;
    uniform float uEyelock;
    uniform float uBuzz;
    uniform float uRed;
    uniform float uBlackout;
    uniform float uExhaust;
    uniform float uDamage;
    uniform float uFlash;
    uniform vec3 uFlashColor;
    uniform float uFade;
    uniform vec3 uFadeColor;
    varying vec2 vUv;

    float hash(vec2 p) {
      p = fract(p * vec2(123.34, 456.21));
      p += dot(p, p + 45.32);
      return fract(p.x * p.y);
    }
    float vnoise(vec2 p) {
      vec2 i = floor(p), f = fract(p);
      f = f * f * (3.0 - 2.0 * f);
      return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x),
                 mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x), f.y);
    }
    float fbm(vec2 p) {
      float s = 0.0, a = 0.55;
      for (int i = 0; i < 4; i++) {
        s += vnoise(p) * a;
        p = p * 2.03 + vec2(13.1, 7.7);
        a *= 0.5;
      }
      return s;
    }
    vec3 sampleScene(vec2 uv) {
      return texture2D(tDiffuse, clamp(uv, 0.001, 0.999)).rgb;
    }

    void main() {
      vec2 uv = vUv;
      vec2 c = uv - 0.5;
      float r2 = dot(c, c);

      // Always-on gentle lens curve, then fear breathing.
      uv = 0.5 + c * (1.0 - 0.010 * r2);
      float fear = clamp(uFear, 0.0, 1.0);
      float breath = sin(uTime * 1.55) * 0.5 + 0.5;
      uv.x += sin(uv.y * 17.0 + uTime * 2.1) * 0.0024 * fear * (0.35 + 0.65 * uExhaust);
      uv.y += sin(uv.x * 12.0 + uTime * 1.7) * 0.0020 * fear * (0.4 + 0.6 * breath);
      uv += c * (0.012 * fear * (0.4 + 0.6 * breath) + 0.02 * uDanger * (0.5 + 0.5 * sin(uTime * 9.0)));

      // Light-spike tearing: rows slip sideways.
      float buzz = clamp(uBuzz, 0.0, 1.0);
      if (buzz > 0.02) {
        float frame = floor(uTime * 24.0);
        float row = floor(uv.y * 96.0);
        float tear = step(0.855, hash(vec2(row * 1.7, frame)));
        float slip = (hash(vec2(row, frame + 3.0)) - 0.5) * 0.085 * buzz * tear;
        float block = step(0.93, hash(vec2(floor(uv.x * 9.0), frame * 0.7)));
        uv.x += slip + block * (hash(vec2(frame, 9.0)) - 0.5) * 0.02 * buzz;
      }

      // Chromatic aberration grows with stress.
      float ab = 0.0007 + 0.0048 * fear + 0.0042 * uDanger + 0.0036 * buzz + 0.0045 * uEyelock + 0.0032 * uDamage;
      vec2 dir = uv - 0.5;
      vec3 col;
      col.r = sampleScene(uv + dir * ab).r;
      col.g = sampleScene(uv).g;
      col.b = sampleScene(uv - dir * ab).b;

      // Ghosting / double vision when composure is low or the Hound is close.
      float ghost = 0.16 * fear + 0.1 * uDanger + 0.2 * uExhaust * fear;
      if (ghost > 0.005) {
        vec2 gOff = vec2(0.011, 0.0045 * sin(uTime * 1.3 + 0.7));
        gOff = gOff * (0.7 + 0.6 * fear);
        vec3 g = sampleScene(uv + gOff) * 0.55 + sampleScene(uv - gOff * 0.6) * 0.45;
        col = mix(col, g, clamp(ghost, 0.0, 0.5));
      }

      // Footage-like colour grade: near-neutral cream highlights, soft olive shadows.
      float luma = dot(col, vec3(0.2126, 0.7152, 0.0722));
      col = pow(max(col, 0.0), vec3(0.98, 1.0, 1.015));
      col = col * vec3(1.015, 1.01, 0.955) + vec3(0.006, 0.006, 0.003);
      col = mix(col * vec3(0.985, 1.0, 0.94), col, smoothstep(0.0, 0.42, luma));
      // Gentle S-curve, then a small saturation lift so the yellow-green palette stays rich.
      col = mix(col, col * col * (3.0 - 2.0 * col), 0.22);
      col = mix(vec3(dot(col, vec3(0.2126, 0.7152, 0.0722))), col, 1.08);

      // Composure loss drains colour toward a sickly yellow-grey.
      float desat = clamp(0.06 + 0.36 * fear + 0.16 * uDanger + 0.14 * uBlackout, 0.0, 0.72);
      vec3 sick = vec3(luma) * vec3(1.03, 1.01, 0.86);
      col = mix(col, sick, desat);

      // Red rooms push the image hot; the red channel bleeds.
      col = mix(col, col * vec3(1.18, 0.78, 0.72) + vec3(0.03, 0.0, 0.0), uRed * 0.55);

      // Blackout: crush the shadows, pull highlights slightly blue.
      col = mix(col, col * vec3(0.86, 0.93, 1.08), uBlackout * 0.5);

      // Eyelock pulse.
      float pulse = 0.55 + 0.45 * sin(uTime * 7.4);

      // Vignette.
      float r = length(c * vec2(1.06, 1.0));
      float vig = 1.0 - smoothstep(0.28, 0.98, r);
      float vigAmt = 0.3 + 0.24 * fear + 0.26 * uEyelock + 0.22 * uDanger + 0.18 * uBlackout + 0.14 * uExhaust + 0.3 * uDamage;
      col *= mix(1.0, vig, clamp(vigAmt, 0.0, 0.95));
      col += vec3(0.34, 0.025, 0.01) * uEyelock * pow(1.0 - vig, 1.8) * (0.4 + 0.6 * pulse) * 0.55;

      // Low-composure dark "ink" creeping in from the edges.
      if (fear > 0.2) {
        float n = fbm(uv * 3.2 + vec2(uTime * 0.035, -uTime * 0.022));
        float edge = smoothstep(0.46, 0.02, vig);
        col *= 1.0 - edge * smoothstep(0.42, 0.78, n) * (fear - 0.2) * 0.85;
      }

      // Grain, stronger in shadows and under stress.
      vec2 px = uv * uRes;
      float g1 = hash(px + vec2(fract(uTime) * 911.3, fract(uTime * 1.37) * 357.7));
      float g2 = hash(px * 0.5 + vec2(fract(uTime * 2.1) * 211.9, 17.3));
      float grain = (g1 - 0.5) * 0.7 + (g2 - 0.5) * 0.3;
      float grainAmt = 0.032 + 0.055 * fear + 0.03 * uDanger + 0.025 * buzz;
      col += grain * grainAmt * (1.1 - luma * 0.55);

      // Faint horizontal scan / camcorder lines.
      col *= 1.0 - 0.012 * (0.5 + 0.5 * sin(vUv.y * uRes.y * 1.05));
      if (buzz > 0.02) {
        col.r += 0.14 * buzz * step(0.985, hash(vec2(floor(vUv.y * 130.0), floor(uTime * 28.0)))) * (0.4 + 0.6 * fear);
        float bar = smoothstep(0.06, 0.0, abs(fract(vUv.y + uTime * 0.35) - 0.5));
        col += vec3(0.09, 0.085, 0.06) * bar * buzz * 0.4;
      }

      // Hit flash and fade-to-colour.
      col = mix(col, uFlashColor * (0.55 + 0.45 * vig), uFlash);
      col = mix(col, uFadeColor, clamp(uFade, 0.0, 1.0));

      gl_FragColor = vec4(clamp(col, 0.0, 1.0), 1.0);
    }
  `},wv=class{constructor(e,t,n,r={}){this.renderer=e,this.scene=t,this.camera=n,this.quality=r.quality||`high`;let i=e.getDrawingBufferSize(new R),a=new lr(Math.max(2,i.x),Math.max(2,i.y),{type:g,samples:this.quality===`low`?0:4});a.texture.name=`backrooms.scene`,this.composer=new hv(e,a),this.composer._width=window.innerWidth,this.composer._height=window.innerHeight,this.renderPass=new gv(t,n),this.composer.addPass(this.renderPass),this.bloomPass=new vv(new R(window.innerWidth,window.innerHeight),.13,.34,1.18),this.bloomPass.enabled=!0,this.composer.addPass(this.bloomPass),this.outputPass=new bv,this.composer.addPass(this.outputPass),this.fxaaPass=new Sv,this.fxaaPass.enabled=this.quality!==`low`,this.composer.addPass(this.fxaaPass),this.fxPass=new fv(Cv),this.fxPass.uniforms.uFadeColor.value=new B(0,0,0),this.fxPass.uniforms.uFlashColor.value=new B(1,.96,.86),this.composer.addPass(this.fxPass),this.u=this.fxPass.uniforms,this.setSize(window.innerWidth,window.innerHeight,e.getPixelRatio())}setScene(e,t){this.scene=e,t&&(this.camera=t),this.renderPass.scene=e,this.renderPass.camera=this.camera}setSize(e,t,n){this.composer.setPixelRatio(n),this.composer.setSize(e,t),this.u.uRes.value.set(e*n,t*n)}setQuality(e){this.quality=e,this.fxaaPass.enabled=e!==`low`,this.bloomPass.strength=e===`low`?.09:.13}render(e,t={}){let n=this.u;n.uTime.value=e,n.uFear.value=t.fear??0,n.uDanger.value=t.danger??0,n.uEyelock.value=t.eyelock??0,n.uBuzz.value=t.buzz??0,n.uRed.value=t.red??0,n.uBlackout.value=t.blackout??0,n.uExhaust.value=t.exhaust??0,n.uDamage.value=t.damage??0,n.uFlash.value=t.flash??0,n.uFade.value=t.fade??0,t.fadeColor&&n.uFadeColor.value.setRGB(t.fadeColor[0],t.fadeColor[1],t.fadeColor[2]),t.flashColor&&n.uFlashColor.value.setRGB(t.flashColor[0],t.flashColor[1],t.flashColor[2]),this.composer.render()}},X=2.9,Z=.16,Tv=.5,Ev=[[0,-1],[1,0],[0,1],[-1,0]],ey=(e,t)=>`${e},${t}`;function ty(e,t,n){return n===1?{kind:`v`,k:e+1,i:t,key:`v:${e+1}:${t}`}:n===3?{kind:`v`,k:e,i:t,key:`v:${e}:${t}`}:n===2?{kind:`h`,k:t+1,i:e,key:`h:${t+1}:${e}`}:{kind:`h`,k:t,i:e,key:`h:${t}:${e}`}}function ny(e,t,n){return e===`v`?[{x:t-1,z:n},{x:t,z:n}]:[{x:n,z:t-1},{x:n,z:t}]}function ry(e,t){return e===0&&t===-1?0:e===1&&t===0?1:e===0&&t===1?2:3}function iy(e,t,n){return e===`v`?{cx:Math.floor(t/4),cz:Math.floor(n/4)}:{cx:Math.floor(n/4),cz:Math.floor(t/4)}}function ay(e,t,n){return e===`v`?{kind:e,k:t,i:n,midX:t*4,midZ:(n+.5)*4,alongX:0,alongZ:1,cells:ny(e,t,n)}:{kind:e,k:t,i:n,midX:(n+.5)*4,midZ:t*4,alongX:1,alongZ:0,cells:ny(e,t,n)}}function oy(e){let t=t=>Math.floor(e()*t);return[{dir:0,count:3},{dir:1,count:4+t(3)},{dir:0,count:3+t(3)},{dir:3,count:3+t(3)},{dir:0,count:2+t(2)},{dir:e()<.5?1:3,count:4+t(3)}]}var sy={first:{title:`TORN PAGE — FIRST NIGHT`,tag:`Recovered from the carpet`,body:`I woke on the carpet. The lights never stop humming. No doors. No windows. No clocks.

If you are reading this, you are in Level 0, "The Lobby". It is not empty, whatever the reports say.

Keep moving. Do not drink from the floor. And when you find the wall that flickers — go through it.`,sign:`— wanderer, 03:12`},buzz:{title:`M.E.G. FIELD NOTE — LIGHT SPIKE`,tag:`M.E.G. field copy`,body:`The buzz does not stay level. When it climbs, cover your ears and keep walking. It will pass.

The walls will scratch. Ignore that. The scratching is rarely what gets you.

Press R to cover your ears. Hold it until the lights settle.`,sign:`— M.E.G. field log, L0`},hound:{title:`WANDERER'S WARNING — ENTITY 8`,tag:`Scratched into the back of a form`,body:`It came from an area like this one. A Hound. Four legs, black hair, far too many teeth.

It hears running. It hears everything. If it sees you, do not turn your back. Keep your eyes on it. Direct eye contact holds it. It slows. It stops. It backs off.

Then go quiet, and do not let it see you again.`,sign:`— Entity 8, "Hound"`},sanctuary:{title:`THE MANILA ROOM`,tag:`Taped above a small table`,body:`Manila walls. One orange lamp. The last quiet place in the Yellow Hell.

The Hound will not enter here. Rest. Take the water.

When the lamps stutter, do not stay. The flickering wall is close. Look for the place where the yellow peels into black.`,sign:`— M.E.G. intake form 0-L`},red:{title:`RED ROOM — DO NOT STAY`,tag:`Written in a shaking hand`,body:`Some rooms came through wrong. The red ones are still Level 0, only angrier. The carpet is wetter here. The lights hurt.

I took one bottle and left. I am writing this so I remember which way the door was.`,sign:`— no name`},threshold:{title:`LAST ENTRY — RECOVERY LOG`,tag:`M.E.G. recovery note`,body:`We found the breach by its hum: a wall of yellow that stutters into black. Throw yourself through. Level 1 is on the other side.

If you hear claws behind you, do not stop. Hold E at the wall. You are already close enough.`,sign:`— M.E.G. recovery team`},wet:{title:`MAINTENANCE SLIP — CEILING LEAK`,tag:`Soggy work order, room 0-W`,body:`The tiles come down in sheets. The carpet drinks it and never dries.

Under the water it is colder than it should be, and the room smells like a swimming pool that nobody has cleaned since the seventies.

I keep hearing the drip behind me. When I turn, the puddle has moved.`,sign:`— building services, no date`},storage:{title:`STOCK COUNT — SUB-BASEMENT`,tag:`Clipboard left on a crate`,body:`Boxes with no labels. Boxes with labels for shops that never existed. Every stack is heavier than it looks.

This room is a good place to lose something. It is an even better place to be found. Listen before you switch on a light.`,sign:`— night porter, shift 9`}},cy=class{constructor(e=439041101){this.id=`level0`,this.number=0,this.seed=e>>>0,this.name=`The Lobby`,this.alias=`Threshold`,this.cellSize=4,this.chunkSize=16,this.chunkCells=4,this.wallHeight=X,this.wallThickness=Z,this.tile=Tv,this.openProbability=.35,this.description=`Class 1 · Safe · Unstable · Unconfirmed Entities`,this.forcedOpen=new Set,this.forcedClosed=new Set,this.sites=new Map,this.portals=new Map,this.solidProps=[],this.pillars=[],this.holes=new Map,this._rng=Y((this.seed^0x51ed270b)>>>0),this._buildRoute(),this._buildLobby(),this._buildSites(),this._buildExtraRooms(),this._buildHoles(),this._buildPillars(),this._buildItems(),this._buildSignalMap()}_buildRoute(){let e=oy(Y((this.seed^0x9e3779b9)>>>0));this.route=[{x:0,z:0}];let t=new Set([`0,0`]),n=0,r=0;for(let i of e){let[e,a]=Ev[i.dir];for(let o=0;o<i.count;o++)n+=e,r+=a,t.has(`${n},${r}`)||(this.route.push({x:n,z:r}),t.add(`${n},${r}`))}if(this.route.length<16)for(;this.route.length<20;)n+=1,--r,t.has(`${n},${r}`)||(this.route.push({x:n,z:r}),t.add(`${n},${r}`));this.routeIndex=new Map,this.dirsAlong=[],this.routeEdges=new Set;for(let e=0;e<this.route.length;e++)if(this.routeIndex.set(ey(this.route[e].x,this.route[e].z),e),e<this.route.length-1){let t=this.route[e+1],n=ry(t.x-this.route[e].x,t.z-this.route[e].z);this.dirsAlong.push(n);let r=ty(this.route[e].x,this.route[e].z,n);this.routeEdges.add(r.key),this.forcedOpen.add(r.key)}this.dirsAlong.push(this.dirsAlong[this.dirsAlong.length-1]??0),this.exitIndex=this.route.length-1,this.spawn={cell:this.route[0],x:(this.route[0].x+.5)*4+.55,z:(this.route[0].z+.5)*4+.15,yaw:.11};let i=(e,t)=>{let n=this.route[e],r=ty(n.x,n.z,t);this.routeEdges.has(r.key)||this.forcedClosed.add(r.key)};for(let e=0;e<3;e++){let t=this.dirsAlong[e];i(e,(t+1)%4)}i(0,(this.dirsAlong[0]+2)%4)}_buildLobby(){let e=[],t=new Set;for(let n=-2;n<=0;n++)for(let r=-3;r<=-1;r++)e.push({x:r,z:n}),t.add(ey(r,n)),this._site(r,n,`lobby`);for(let n of e)for(let e=0;e<4;e++){let r=ty(n.x,n.z,e),[i,a]=ny(r.kind,r.k,r.i),o=t.has(ey(i.x,i.z)),s=t.has(ey(a.x,a.z));o&&s?(this.forcedOpen.add(r.key),this.forcedClosed.delete(r.key)):o!==s&&this.forcedClosed.add(r.key)}for(let e=-2;e<=0;e++){let t=ty(0,e,3);this.forcedOpen.add(t.key),this.forcedClosed.delete(t.key)}this.lobby={cells:e,minX:-12,maxX:0,minZ:-8,maxZ:4,center:{x:-6,z:-2},cornerPillars:[[-2,-1],[-1,-1],[-2,0],[-1,0]]}}_site(e,t,n,r={}){this.sites.set(ey(e,t),{type:n,cx:e,cz:t,...r})}_pickSideRoom(e,t){let n=this.route[e],r=e>0?ry(this.route[e-1].x-n.x,this.route[e-1].z-n.z):-1,i=e<this.route.length-1?ry(this.route[e+1].x-n.x,this.route[e+1].z-n.z):-1,a=[(this.dirsAlong[e]+1)%4,(this.dirsAlong[e]+3)%4,(this.dirsAlong[e]+2)%4,this.dirsAlong[e]];for(let e of a){if(e===r||e===i)continue;let[a,o]=Ev[e],s=n.x+a,c=n.z+o,l=ey(s,c);if(!(this.routeIndex.has(l)||this.sites.has(l)||t&&t.has(l)))return{side:e,x:s,z:c}}return null}_sealRoom(e,t,n){for(let r=0;r<4;r++){let i=ty(e,t,r);i.key!==n&&this.forcedClosed.add(i.key)}this.forcedClosed.delete(n),this.forcedOpen.add(n)}_buildSites(){let e=this.route.length,t=this.route[0];this._site(t.x,t.z,`spawn`);let n=G(Math.round(e*.2),4,e-7),r=this.route[n],i=this.dirsAlong[n];this._site(r.x,r.z,`arch`,{index:n});for(let e of[(i+1)%4,(i+3)%4]){let t=ty(r.x,r.z,e);this.routeEdges.has(t.key)||this.forcedClosed.add(t.key)}this.arch={index:n,cell:r,dir:i};let a=G(Math.round(e*.4),n+2,e-8),o=this._pickSideRoom(a);if(o){let e=ty(o.x,o.z,(o.side+2)%4);this._sealRoom(o.x,o.z,e.key),this.portals.set(e.key,{type:`manila`,width:1.45,height:2.3}),this._site(o.x,o.z,`manila`,{portalSide:o.side,portalKey:e.key});let[t,n]=Ev[o.side],r={x:(o.x+.5)*4,z:(o.z+.5)*4},i={x:r.x+t*.72+(n===0?0:.3),z:r.z+n*.72+(t===0?0:.3),w:t===0?1.28:.74,d:t===0?.74:1.28,h:.76};this.manila={index:a,cell:o,portalSide:o.side,portalKey:e.key,center:r,table:i},this.solidProps.push({type:`table`,minX:i.x-i.w/2,maxX:i.x+i.w/2,minZ:i.z-i.d/2,maxZ:i.z+i.d/2,height:i.h})}let s=G(Math.round(e*.54),n+2,e-6);for(let t=0;t<3;t++){let n=s+t;if(n>=e-2)break;let r=this.route[n];this._site(r.x,r.z,`blackout`,{index:n})}this.blackout={start:s,end:Math.min(e-3,s+3-1)};let c=G(Math.round(e*.66),s+1,e-5),l=this._pickSideRoom(c);if(l){let e=ty(l.x,l.z,(l.side+2)%4);this._sealRoom(l.x,l.z,e.key),this.portals.set(e.key,{type:`red`,width:1.35,height:2.25}),this._site(l.x,l.z,`red`,{portalSide:l.side,portalKey:e.key});let[t,n]=Ev[l.side];this.red={index:c,cell:l,portalSide:l.side,portalKey:e.key,center:{x:(l.x+.5)*4,z:(l.z+.5)*4},awayX:-t,awayZ:-n}}let u=this.route[e-1],d=this.route[e-2],f=ry(d.x-u.x,d.z-u.z),p=(f+2)%4,m=ty(u.x,u.z,f).key;for(let e=0;e<4;e++){let t=ty(u.x,u.z,e);t.key!==m&&this.forcedClosed.add(t.key)}let h=ty(u.x,u.z,p),[g,_]=Ev[p],v={x:h.kind===`v`?h.k*4:(h.i+.5)*4,z:h.kind===`h`?h.k*4:(h.i+.5)*4};this._site(u.x,u.z,`exit`,{index:e-1,breachSide:p}),this.exit={cell:u,center:{x:(u.x+.5)*4,z:(u.z+.5)*4},entrySide:f,breachSide:p,breachEdgeKey:h.key,breach:{x:v.x-g*.1,z:v.z-_*.1,nx:g,nz:_,yaw:Math.atan2(-g,-_),kind:h.kind,edgeX:v.x,edgeZ:v.z}};let y=this.route[e-2],b=this.dirsAlong[e-2];for(let e of[(b+1)%4,(b+3)%4]){let t=ty(y.x,y.z,e);!this.routeEdges.has(t.key)&&!this.portals.has(t.key)&&this.forcedClosed.add(t.key)}}_buildExtraRooms(){let e=this.route.length,t=new Set,n=(e,n)=>{let r=this._pickSideRoom(n,t);if(!r)return null;t.add(ey(r.x,r.z));let i=ty(r.x,r.z,(r.side+2)%4);this._sealRoom(r.x,r.z,i.key),this.portals.set(i.key,{type:`open`,width:1.62,height:2.42});let[a,o]=Ev[r.side],s={index:n,cell:r,portalSide:r.side,portalKey:i.key,center:{x:(r.x+.5)*4,z:(r.z+.5)*4},awayX:-a,awayZ:-o,px:o,pz:-a};return this._site(r.x,r.z,e,{portalSide:r.side,portalKey:i.key,index:n}),s},r=(this.arch?.index??4)+2,i=n(`wet`,G(Math.round(e*.475),r,e-7)),a=n(`storage`,G(Math.round(e*.605),r+1,e-6)),o=n(`dark`,G(Math.round(e*.745),r+2,e-5));if(i&&(this.wet=i),a){this.storage=a;let e=Y((this.seed^334462)>>>0),t=[],{center:n,awayX:r,awayZ:i,px:o,pz:s}=a;for(let[a,c]of[[1.05,.95],[1.05,-.95],[.25,1.2],[.25,-1.2],[-.45,1.1]]){let l=.52+e()*.3,u=.5+e()*.28,d=.5+e()*.55,f=n.x+r*a+o*c,p=n.z+i*a+s*c,m=f-l/2,h=f+l/2,g=p-u/2,_=p+u/2;Math.hypot(f-n.x,p-n.z)<.3||(t.push({x:f,z:p,w:l,d:u,h:d,yaw:(e()-.5)*.5}),this.solidProps.push({type:`crate`,minX:m,maxX:h,minZ:g,maxZ:_,height:d}))}this.storage.boxes=t}o&&(this.dark=o)}_buildHoles(){let e=Y((this.seed^16613)>>>0),t=1/0,n=-1/0,r=1/0,i=-1/0;for(let e of this.route)t=Math.min(t,e.x),n=Math.max(n,e.x),r=Math.min(r,e.z),i=Math.max(i,e.z);let a=[],o=(e,t,n)=>{let r=e===`v`?`v:${t}:${n}`:`h:${t}:${n}`;if(this.holes.has(r)||this.portals.has(r)||this.routeEdges.has(r)||this.forcedClosed.has(r))return;let[i,o]=ny(e,t,n);if(this.cellType(i.x,i.z)!==`normal`||this.cellType(o.x,o.z)!==`normal`||this.routeIndex.has(ey(i.x,i.z))||this.routeIndex.has(ey(o.x,o.z))||!this.isOpenEdge(e,t,n))return;let s=e===`v`?J(t*3+11,n*5+2,(this.seed^7848158)>>>0):J(t*5+3,n*3+7,(this.seed^110773)>>>0);s>.07||a.push({key:r,kind:e,k:t,i:n,a:ey(i.x,i.z),b:ey(o.x,o.z),h:s})};for(let e=r-8;e<=i+8;e++)for(let r=t-8;r<=n+8;r++)o(`v`,r,e),o(`h`,e,r);for(let t=a.length-1;t>0;t--){let n=Math.floor(e()*(t+1));[a[t],a[n]]=[a[n],a[t]]}let s=new Set,c=[];for(let t of a){if(c.length>=12)break;if(s.has(t.a)||s.has(t.b))continue;s.add(t.a),s.add(t.b);let n={key:t.key,kind:t.kind,k:t.k,i:t.i,width:1.05+e()*.42,height:1.84+e()*.22,r1:e(),r2:e(),r3:e(),seed:t.h/.07};this.holes.set(t.key,n),c.push(n)}this.holeList=c}holeAt(e,t,n){let r=e===`v`?`v:${t}:${n}`:`h:${t}:${n}`;return this.holes.get(r)||null}_buildPillars(){let e=.31,t=(t,n)=>{let r=t*4,i=n*4;this.pillars.push({gx:t,gz:n,x:r,z:i,half:e}),this.solidProps.push({type:`pillar`,minX:r-e,maxX:r+e,minZ:i-e,maxZ:i+e,height:X})},n=(e,t)=>[{x:e-1,z:t-1},{x:e,z:t-1},{x:e-1,z:t},{x:e,z:t}],r=(e,t)=>[{kind:`v`,k:e,i:t-1},{kind:`v`,k:e,i:t},{kind:`h`,k:t,i:e-1},{kind:`h`,k:t,i:e}],i=new Set,a=(e,a)=>{let o=`${e},${a}`;if(!i.has(o)){i.add(o);for(let t of n(e,a)){let e=this.cellType(t.x,t.z);if(e!==`normal`&&e!==`lobby`||this.routeIndex.has(ey(t.x,t.z)))return}for(let t of r(e,a))if(!this.isOpenEdge(t.kind,t.k,t.i)||this.portalAt(t.kind,t.k,t.i))return;t(e,a)}};if(this.lobby)for(let[e,t]of this.lobby.cornerPillars)a(e,t);let o=1/0,s=-1/0,c=1/0,l=-1/0;for(let e of this.route)o=Math.min(o,e.x),s=Math.max(s,e.x),c=Math.min(c,e.z),l=Math.max(l,e.z);for(let e=c-9;e<=l+10;e++)for(let t=o-9;t<=s+10;t++)J(t,e,(this.seed^4005722)>>>0)>.2||a(t,e)}_buildItems(){let e=this.route.length,t=Y((this.seed^7842321)>>>0);this.notes=[],this.bottles=[];let n=(e,n,r)=>{let i=this.route[e],[a,o]=Ev[this.dirsAlong[e]],s=-o,c=a;return{x:(i.x+.5)*4+s*n+a*r,z:(i.z+.5)*4+c*n+o*r,yaw:Math.atan2(a,o)+(t()-.5)*1.3}},r=(e,n,r={})=>{this.notes.push({id:e,...sy[e],x:n.x,z:n.z,y:n.y??.015,yaw:n.yaw??t()*W,variant:this.notes.length%3,...r})},i=(e,n)=>{this.bottles.push({id:e,x:n.x,y:n.y??0,z:n.z,yaw:n.yaw??t()*W})};if(i(`water-lobby`,{x:-5.2,y:0,z:-1.6}),r(`first`,n(2,1.05,.15)),r(`hound`,n(G((this.arch?.index??4)+2,3,e-6),-1.05,.25)),r(`buzz`,n(G((this.blackout?.start??8)-2,3,e-5),1,-.12)),i(`water-route`,n(G((this.arch?.index??4)+3,4,e-7),1.25,-.35)),r(`threshold`,n(e-3,-.95,.2)),this.manila){let{table:e,center:t}=this.manila;r(`sanctuary`,{x:e.x-.28,y:e.h+.004,z:e.z+.04,yaw:.28}),i(`water-manila`,{x:e.x+.3,y:e.h,z:e.z-.1,yaw:.6})}if(this.red){let{center:e,awayX:t,awayZ:n}=this.red;r(`red`,{x:e.x+t*.85+n*.5,z:e.z+n*.85+t*.5,y:.015,yaw:1.1}),i(`water-red`,{x:e.x+t*.5-n*.7,z:e.z+n*.5-t*.7})}if(this.wet){let{center:e,awayX:t,awayZ:n,px:a,pz:o}=this.wet;r(`wet`,{x:e.x+t*.75+a*.85,z:e.z+n*.75+o*.85,y:.015,yaw:2.2}),i(`water-wet`,{x:e.x+t*.55-a*.6,z:e.z+n*.55-o*.6,y:0})}if(this.storage){let{center:e,awayX:t,awayZ:n,px:a,pz:o}=this.storage,s=this.storage.boxes||[],c=s.find(t=>t.x-e.x<.1&&t.z-e.z<.1)||s[0];r(`storage`,{x:c?c.x+.05:e.x+t*.5,y:c?c.h+.006:.015,z:c?c.z-.04:e.z+n*.5,yaw:.6}),i(`water-storage`,{x:e.x-t*.55+a*.2,z:e.z-n*.55+o*.2,y:0})}if(this.dark){let{center:e,awayX:t,awayZ:n,px:r,pz:a}=this.dark;i(`water-dark`,{x:e.x+t*.9+r*.8,z:e.z+n*.9+a*.8,y:0})}this.notesById=new Map(this.notes.map(e=>[e.id,e])),this.noteCount=this.notes.length}_buildSignalMap(){let{x:e,z:t}=this.exit.cell,n=new Map([[ey(e,t),0]]),r=[{x:e,z:t,d:0}];for(;r.length;){let e=r.shift();if(!(e.d>=12))for(let t=0;t<4;t++){let[i,a]=Ev[t],o=e.x+i,s=e.z+a,c=ey(o,s);if(n.has(c))continue;let l=ty(e.x,e.z,t);if(!this.isOpenEdge(l.kind,l.k,l.i))continue;let u=this.sites.get(c);u&&[`manila`,`red`,`wet`,`storage`,`dark`].includes(u.type)||(n.set(c,e.d+1),r.push({x:o,z:s,d:e.d+1}))}}this.signalMap=n}_escapeSide(e,t){return Math.floor(J(e,t,(this.seed^0x9e3779b9)>>>0)*4)%4}isOpenEdge(e,t,n){let r=e===`v`?`v:${t}:${n}`:`h:${t}:${n}`;if(this.forcedOpen.has(r))return!0;if(this.forcedClosed.has(r))return!1;let i=ny(e,t,n),a=i.some(e=>this.routeIndex.has(ey(e.x,e.z)))?.62:.5;if((e===`v`?J(t,n,(this.seed^0x51ed270b)>>>0):J(t,n,(this.seed^796597309)>>>0))<a)return!0;for(let a of i){let i=this._escapeSide(a.x,a.z),[o,s]=Ev[i],c=ty(a.x,a.z,i);if(c.kind===e&&c.k===t&&c.i===n&&(a.x+o,a.z+s,!this.forcedClosed.has(r)))return!0}return!1}isOpen(e,t,n){let r=ty(e,t,n);return this.isOpenEdge(r.kind,r.k,r.i)}siteAt(e,t){return this.sites.get(ey(e,t))||null}cellType(e,t){return this.siteAt(e,t)?.type??`normal`}routeAt(e,t){return this.routeIndex.get(ey(e,t))}portalAt(e,t,n){let r=e===`v`?`v:${t}:${n}`:`h:${t}:${n}`;return this.portals.get(r)||null}isSanctuaryCell(e,t){return this.cellType(e,t)===`manila`}fixturesForCell(e,t){let n=this.siteAt(e,t)?.type??`normal`,r=this.routeIndex.get(ey(e,t)),i=J(e,t,(this.seed^0x7f4a7c15)>>>0),a,o=0;if(n===`exit`||n===`blackout`||n===`dark`)a=0;else if(n===`manila`)a=4;else if(n===`red`)a=3;else if(n===`wet`)a=J(e,t,(this.seed^0x6a09e667)>>>0)<.62?2:0,o=0;else if(n===`storage`)a=J(e,t,(this.seed^0xbb67ae85)>>>0)<.45?2:0,o=1;else if(n===`lobby`){let n=J(e,t,(this.seed^0x3b9aca07)>>>0);a=n<.86?1:n<.95?2:0,o=0}else if(r!==void 0){if(r<3)a=1;else{let e=(r*7+(this.seed&15))%12;a=e===0?0:e===4||e===9?2:1}let e=this.dirsAlong[r];o=+(e===0||e===2)}else{let r=J(e,t,(this.seed^739982445)>>>0);a=n===`arch`?r<.08?2:1:r<.1?0:r<.22?2:1,o=i<.5?0:1}let s=J(e,t,(this.seed^324508639)>>>0);return[{x:e*4+2,z:t*4+2,y:2.882,rot:o,mode:a,seed:s,cellX:e,cellZ:t,type:n}]}signalAt(e,t){let n=Math.floor(e/4),r=Math.floor(t/4),i=this.signalMap.get(ey(n,r));return i===void 0?{strength:0,steps:null,near:!1}:{strength:G(1-i/11),steps:i,near:i<=4}}describeCell(e,t){return{cx:e,cz:t,idx:this.routeIndex.get(ey(e,t)),type:this.siteAt(e,t)?.type??`normal`}}};function ly(e,t=!1){let n=e[0].index!==null,r=new Set(Object.keys(e[0].attributes)),i=new Set(Object.keys(e[0].morphAttributes)),a={},o={},s=e[0].morphTargetsRelative,c=new _o;c.morphTargetsRelative=s;let l=0;for(let u=0;u<e.length;++u){let d=e[u],f=0,p=0;if(n!==(d.index!==null))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them.`),null;for(let e in d.attributes){if(!r.has(e))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure "`+e+`" attribute exists among all geometries, or in none of them.`),null;a[e]===void 0&&(a[e]=[]),a[e].push(d.attributes[e]),f++}if(f!==r.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of attributes.`),null;if(s!==d.morphTargetsRelative)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. .morphTargetsRelative must be consistent throughout all geometries.`),null;for(let t in d.morphAttributes){if(!i.has(t))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`.  .morphAttributes must be consistent throughout all geometries.`),null;if(d.morphAttributes[t].length!==e[0].morphAttributes[t].length)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have the same number of morph targets for the "`+t+`" morph attribute.`),null;o[t]===void 0&&(o[t]=[]),o[t].push(d.morphAttributes[t]),p++}if(p!==i.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of morph attributes.`),null;if(t){let e;if(n)e=d.index.count;else if(d.attributes.position!==void 0)e=d.attributes.position.count;else return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. The geometry must have either an index or a position attribute`),null;c.addGroup(l,e,u),l+=e}}if(n){let t=0,n=[];for(let r=0;r<e.length;++r){let i=e[r].index;for(let e=0;e<i.count;++e)n.push(i.getX(e)+t);t+=e[r].attributes.position.count}c.setIndex(n)}for(let e in a){let t=uy(a[e]);if(!t)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` attribute.`),null;c.setAttribute(e,t)}for(let e in o){let t=o[e][0].length;if(t!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[e]=[];for(let n=0;n<t;++n){let t=[];for(let r=0;r<o[e].length;++r)t.push(o[e][r][n]);let r=uy(t);if(!r)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` morphAttribute.`),null;c.morphAttributes[e].push(r)}}}return c}function uy(e){let t,n,r,i=-1,a=0;for(let o=0;o<e.length;++o){let s=e[o];if(t===void 0&&(t=s.array.constructor),t!==s.array.constructor)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes.`),null;if(n===void 0&&(n=s.itemSize),n!==s.itemSize)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes.`),null;if(r===void 0&&(r=s.normalized),r!==s.normalized)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes.`),null;if(i===-1&&(i=s.gpuType),i!==s.gpuType)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes.`),null;a+=s.count*n}let o=new t(a),s=new to(o,n,r),c=0;for(let t=0;t<e.length;++t){let r=e[t];if(r.isInterleavedBufferAttribute){let e=c/n;for(let t=0,i=r.count;t<i;t++)for(let i=0;i<n;i++){let n=r.getComponent(t,i);s.setComponent(t+e,i,n)}}else o.set(r.array,c);c+=r.count*n}return i!==void 0&&(s.gpuType=i),s}var dy=2,fy=1.35,py=.004,my=.65,hy=.29,gy=.61,_y=.25,vy=.18,yy=e=>{let t=new B(e);return[t.r,t.g,t.b]},by={ivory:yy(0xd6cdb4),ivoryDirty:yy(0xb7ad91),socket:yy(1841427),screw:yy(9407100),cameraBody:yy(0xb9b09b),cameraDark:yy(2367772),cameraLens:yy(658704),cable:yy(1315342),redLed:yy(0xff3b22),archTrim:yy(0xe2d9bd),brass:yy(0xb08d48),darkGap:yy(394500),rust:yy(4995621),paper:yy(0xd6ccb0),brownPlate:yy(8149814),ventFrame:yy(0xb8b19c),ventDark:yy(2235928)},xy={normal:[.94,.895,.8],spawn:[.94,.895,.8],lobby:[.94,.895,.8],arch:[1,.97,.88],blackout:[.56,.52,.45],manila:[1.06,.98,.84],red:[.86,.43,.36],exit:[.92,.9,.86],wet:[.7,.76,.66],storage:[.88,.84,.76],dark:[.5,.48,.43]},Sy={normal:[1,.995,.965],spawn:[1,.995,.965],lobby:[1,.995,.965],arch:[1.04,1.02,.95],blackout:[.56,.52,.44],manila:[1.08,.99,.84],red:[.82,.45,.37],exit:[.98,.96,.92],wet:[.8,.86,.78],storage:[.86,.84,.78],dark:[.5,.49,.44]},Cy={normal:[1,1,.985],spawn:[1,1,.985],lobby:[1,1,.985],arch:[1,1,1],blackout:[.84,.82,.75],manila:[1,1,1],red:[1,1,1],exit:[.97,.96,.93],wet:[.84,.9,.82],storage:[.9,.88,.8],dark:[.6,.59,.52]};function wy(e,t){let n=e.attributes.position.count,r=new Float32Array(n*3),[i,a,o]=t;for(let e=0;e<n;e++)r[e*3]=i,r[e*3+1]=a,r[e*3+2]=o;return e.setAttribute(`color`,new to(r,3)),e}function Ty(e,t,n,r){if(!t.length)return null;let i=ly(t,!1);if(!i)return console.warn(`merge failed`,r),null;i.computeBoundingSphere();let a=new V(i,n);return a.name=r,e.add(a),a}function Ey(e,t,n,r,i,a=0){let o=new tl(e[0],e[1],e[2]);return wy(o,t),a&&o.rotateY(a),o.translate(n,r,i),o}function e2(e,t,n,r){let i=n/4-.5,a=r/4-.5,o=Math.floor(i),s=Math.floor(a),c=q(0,1,i-o),l=q(0,1,a-s),u=(t,n)=>xy[e.cellType(t,n)]||xy.normal,d=u(o,s),f=u(o+1,s),p=u(o,s+1),m=u(o+1,s+1),h=K(K(d[0],f[0],c),K(p[0],m[0],c),l),g=K(K(d[1],f[1],c),K(p[1],m[1],c),l),_=K(K(d[2],f[2],c),K(p[2],m[2],c),l),v=.985+.03*Math.sin(n*.43+1.7*Math.sin(r*.21))*Math.cos(r*.37);return[h*v,g*v,_*v]}function t2(e,t,n){let r=1.3,i=0,a=Math.floor(t/4),o=Math.floor(n/4);for(let s=a;s<=a+1;s++){let a=Math.abs(t-s*4);if(!(a>=r))for(let t=o-1;t<=o+1;t++){if(e.isOpenEdge(`v`,s,t))continue;let o=G(n,t*4,(t+1)*4),c=Math.abs(n-o),l=Math.hypot(a,c);l<r&&(i=Math.max(i,1-l/r))}}for(let s=o;s<=o+1;s++){let o=Math.abs(n-s*4);if(!(o>=r))for(let n=a-1;n<=a+1;n++){if(e.isOpenEdge(`h`,s,n))continue;let a=G(t,n*4,(n+1)*4),c=Math.abs(t-a),l=Math.hypot(o,c);l<r&&(i=Math.max(i,1-l/r))}}return 1-.36*i**1.5}function n2(e,t,n,r,i){let a=new wl(16,16,32,32);a.rotateX(-Math.PI/2),a.translate(r+8,0,i+8);let o=a.attributes.position,s=a.attributes.uv,c=new Float32Array(o.count*3);for(let e=0;e<o.count;e++){let r=o.getX(e),i=o.getZ(e);s.setXY(e,r/fy,i/fy);let a=e2(t,n,r,i),l=t2(t,r,i);c[e*3]=a[0]*l,c[e*3+1]=a[1]*l,c[e*3+2]=a[2]*l}a.setAttribute(`color`,new to(c,3)),e.floor.push(a)}function r2(e,t,n,r,i,a){let o=Math.floor(n/4),s=Math.floor(r/4),c=Sy[e.cellType(o,s)]||Sy.normal,l=.95+J(i,a,t^608135816)*.075;return[c[0]*l,c[1]*l,c[2]*l]}function i2(e,t,n,r,i,a,o,s,c){let l=[],u=[],d=[],f=[],p=[],m=Math.round(16/Tv),h=0;for(let e=0;e<m;e++)for(let a=0;a<m;a++){let o=r/Tv+a,m=i/Tv+e,g=r+a*Tv,_=i+e*Tv,v=g+Tv,y=_+Tv,b=g+Tv/2,x=_+Tv/2;if(c.has(`${o},${m}`))continue;let S=!1;for(let e of s)if(b>e.minX-.005&&b<e.maxX+.005&&x>e.minZ-.005&&x<e.maxZ+.005){S=!0;break}if(S)continue;let C=Math.floor(J(o,m,n^320440878)*4)%4,w=C%2,T=Math.floor(C/2),E=w*.5+py*.25,D=1-T*.5-py*.25,O=E+.5-py*.5,k=D-.5+py*.5,A=J(o,m,n^0xa4093822)>.5,ee=J(o,m,n^698298832)>.5,j=A?O:E,te=A?E:O,M=ee?D:k,ne=ee?k:D,N=X;l.push(g,N,_,v,N,_,v,N,y,g,N,y),u.push(0,-1,0,0,-1,0,0,-1,0,0,-1,0),d.push(j,M,te,M,te,ne,j,ne);let re=r2(t,n,b,x,o,m),P=.92+.08*J(o,m+55,n^0x82efa98),ie=[re[0]*P*.96,re[1]*P*.96,re[2]*P*.96],ae=[re[0]*P,re[1]*P,re[2]*P];f.push(...ie,...ae,...ie,...ie),p.push(h,h+1,h+2,h,h+2,h+3),h+=4}if(!h)return null;let g=new _o;g.setAttribute(`position`,new io(l,3)),g.setAttribute(`normal`,new io(u,3)),g.setAttribute(`uv`,new io(d,2)),g.setAttribute(`color`,new io(f,3)),g.setIndex(p),e.tiles.push(g)}function a2(e,t,n,r,i){let a=Math.round(16/Tv),o=[.6,.575,.485],s=X-.006;for(let t=1;t<=a;t++){let a=r+t*Tv,c=i+t*Tv,l=.94+.1*J(t,4,n^0x452821e6),u=[o[0]*l,o[1]*l,o[2]*l];e.grid.push(Ey([.022,.012,16],u,a,s,i+8)),e.grid.push(Ey([16,.012,.022],u,r+8,s,c))}}function o2(e,t,n,r,i=1){let a=r===0?my:hy,o=r===0?hy:my,s=[.74*i,.72*i,.645*i],c=X-.018,l=.045,u=.04;e.grid.push(Ey([a*2,u,l],s,t,c,n-o+l/2)),e.grid.push(Ey([a*2,u,l],s,t,c,n+o-l/2)),e.grid.push(Ey([l,u,o*2-l*2],s,t-a+l/2,c,n)),e.grid.push(Ey([l,u,o*2-l*2],s,t+a-l/2,c,n));let d=[.48*i,.465*i,.41*i];e.grid.push(Ey([a*2-l*2,.016,.02],d,t,c-.018,n-o+l-.004)),e.grid.push(Ey([a*2-l*2,.016,.02],d,t,c-.018,n+o-l+.004)),e.grid.push(Ey([.02,.016,o*2-l*2],d,t-a+l-.004,c-.018,n)),e.grid.push(Ey([.02,.016,o*2-l*2],d,t+a-l+.004,c-.018,n))}function s2(e,t){let n=[],r=[],i=[],a=[],o=[],s=[],c=0;for(let e of t){let t=e.rot===0?gy:_y,l=e.rot===0?_y:gy,u=X-.031,d=e.x-t,f=e.x+t,p=e.z-l,m=e.z+l;n.push(d,u,p,f,u,p,f,u,m,d,u,m),r.push(0,0,1,0,1,1,0,1);for(let t=0;t<4;t++)i.push(e.seed),a.push(e.mode),o.push(e.rot);s.push(c,c+1,c+2,c,c+2,c+3),c+=4}if(!c)return null;let l=new _o;l.setAttribute(`position`,new io(n,3)),l.setAttribute(`uv`,new io(r,2)),l.setAttribute(`aSeed`,new io(i,1)),l.setAttribute(`aMode`,new io(a,1)),l.setAttribute(`aRot`,new io(o,1)),l.setIndex(s),e.push(l)}function c2(e,t,n,r){return{kind:e,k:t,i:n,sign:r,yaw:e===`v`?r>0?Math.PI/2:-Math.PI/2:r>0?0:Math.PI,at(n,i,a=0){return e===`v`?new z(t*4+r*(Z/2+a),i,n):new z(n,i,t*4+r*(Z/2+a))}}}function l2(e,t,{kind:n,k:r,i,sign:a,cell:o,type:s,s0:c,s1:l,y0:u=0,y1:d=X,seed:f}){let p=l-c,m=d-u;if(p<=.01||m<=.01)return;let h=new wl(p,m,Math.max(2,Math.min(10,Math.round(p*2.5))),3),g=h.attributes.position,_=h.attributes.uv,v=J(r*3+(n===`v`?0:7),i*5+ +(a>0),f^0x9e3779b9)*2.4,y=u/dy;for(let e=0;e<g.count;e++){let t=g.getX(e),n=g.getY(e);_.setXY(e,v+(t+p/2)/dy,y+(n+m/2)/dy)}let b=new Float32Array(g.count*3),x=Cy[s]||Cy.normal,S=.93+.09*J(r+(a>0?31:17),i+3,f^0x85ebca6b);for(let e=0;e<g.count;e++){let t=g.getX(e)+p/2,n=g.getY(e)+m/2,r=t/p,i=G(n/m,0,1),a=1-.11*(1-i)**2.2-.12*i**5;a*=1-.075*((1-r)**5+r**5);let o=a*S;b[e*3]=x[0]*o,b[e*3+1]=x[1]*o,b[e*3+2]=x[2]*o}h.setAttribute(`color`,new to(b,3));let C=n===`v`?a>0?Math.PI/2:-Math.PI/2:a>0?0:Math.PI;h.rotateY(C);let w=(c+l)/2;n===`v`?h.translate(r*4+a*(Z/2+.004),(u+d)/2,w):h.translate(w,(u+d)/2,r*4+a*(Z/2+.004)),e.walls[s===`arch`?`arch`:s===`red`?`red`:s===`manila`?`manila`:`normal`].push(h)}function u2(e,t,n,r,i,a,o,s,c,l,u){let d=n===`v`?new tl(l,c,a):new tl(a,c,l);wy(d,u),n===`v`?d.translate(r*4+o,s,i):d.translate(i,s,r*4+o),e[t].push(d)}function d2(e){return e===`red`?[.52,.26,.2]:e===`manila`?[.64,.49,.28]:e===`arch`?[.8,.75,.6]:[.54,.39,.21]}function f2(e,t,n,r,i,a){u2(e,`trim`,t,n,r,i,0,vy/2,vy,Z+.075,a),u2(e,`trim`,t,n,r,i+.004,0,.194,.028,Z+.108,[a[0]*1.07,a[1]*1.07,a[2]*1.07])}function p2(e,t,n,r,i,a,o,s,c,l){let u=c-s;u2(e,`trim`,t,n,r,i,0,(s+c)/2,u,Z-.014,l===`red`?[.28,.12,.1]:l===`manila`?[.36,.28,.16]:l===`arch`?[.46,.42,.32]:[.3,.25,.14])}function m2(e,t,n,r,i,a={}){let{lx:o=0,ly:s=0,lz:c=0,pitch:l=0,bucket:u=`detail`}=a,d=new tl(t[0],t[1],t[2]);wy(d,i);let f=new gn().setFromEuler(new Sr(l,r,0,`YXZ`)),p=new z(o,s,c).applyQuaternion(f);d.applyQuaternion(f),d.translate(n.x+p.x,n.y+p.y,n.z+p.z),e[u].push(d)}function h2(e,t,n,r,i,a,o,s,c=[1,1,1],l=!1,u=0,d=!1){let f=new wl(n,r),p=t%4,m=Math.floor(t/4),h=p/4+py,g=1-(m+1)/4+py,_=(p+1)/4-py,v=1-m/4-py,y=f.attributes.uv;for(let e=0;e<y.count;e++){let t=y.getX(e),n=y.getY(e);y.setXY(e,K(d?_:h,d?h:_,t),K(g,v,n))}wy(f,c),l?(f.rotateX(-Math.PI/2),s&&f.rotateY(s)):(u&&f.rotateZ(u),s&&f.rotateY(s)),f.translate(i,a,o),e.decals.push(f)}function g2(e,t,n,r,i,a,o,s){let c=Y((o^0x51ed270b)>>>0),l=(i+a)/2,u=i+.55,d=a-.55,f=(e,t)=>e+(t-e)*c(),p=r===`red`||r===`manila`,m=r===`red`?[.85,.62,.58]:r===`manila`?[.95,.88,.74]:r===`arch`?[.95,.93,.86]:r===`blackout`?[.72,.7,.62]:[.95,.93,.87];if(!p){if(c()<.085){let t=f(u,d),r=f(.32,.66),i=f(.5,1.05),a=Math.floor(c()*4),o=n.at(t,i,.008);h2(e,a,r,r*f(.8,1.1),o.x,i,o.z,n.yaw,m,!1,(c()-.5)*.5,c()>.5)}if(c()<.085){let t=f(u,d),r=f(.5,.95),i=f(1.35,2.35),a=4+Math.floor(c()*3),o=n.at(t,i,.009);h2(e,a,r,r*f(.9,1.2),o.x,i,o.z,n.yaw,m,!1,0,c()>.5)}if(c()<.022){let t=f(u,d),r=f(.45,.72),i=f(.9,1.85),a=n.at(t,i,.01);h2(e,10+Math.floor(c()*2),r*.8,r,a.x,i,a.z,n.yaw,m,!1,(c()-.5)*.8,c()>.5)}if(c()<.02){let t=f(u,d),r=f(2.35,2.65),i=n.at(t,r,.009);h2(e,12+Math.floor(c()*2),.55,.42,i.x,r,i.z,n.yaw,m,!1,0,c()>.5)}}if(!p||c()<.5){if(c()<.26){let t=f(u+.2,d-.2),r=n.at(t,.32,.006),i=c(),a=i<.45?by.brownPlate:i<.75?by.ivoryDirty:by.ivory;m2(e,[.086,.126,.016],r,n.yaw,a,{lz:.006}),m2(e,[.034,.03,.008],r,n.yaw,by.socket,{lx:-.016,ly:.024,lz:.015}),m2(e,[.034,.03,.008],r,n.yaw,by.socket,{lx:.016,ly:-.018,lz:.015}),m2(e,[.012,.012,.008],r,n.yaw,by.screw,{ly:.002,lz:.016})}if(c()<.06){let t=f(u+.2,d-.2),r=n.at(t,1.16,.006);m2(e,[.086,.126,.016],r,n.yaw,by.ivory,{lz:.006}),m2(e,[.028,.046,.03],r,n.yaw,by.ivoryDirty,{ly:.002,lz:.022})}if(c()<.05){let t=c()<.5?i+.32:a-.32,r=n.at(t,2.62,0);m2(e,[.13,.14,.025],r,n.yaw,by.cameraDark,{lz:.014}),m2(e,[.06,.06,.16],r,n.yaw,by.cameraDark,{lz:.09,pitch:.12}),m2(e,[.135,.1,.26],r,n.yaw,by.cameraBody,{lz:.24,ly:-.03,pitch:.28}),m2(e,[.07,.07,.06],r,n.yaw,by.cameraLens,{lz:.385,ly:-.071,pitch:.28}),m2(e,[.018,.018,.012],r,n.yaw,by.redLed,{lx:.045,ly:-.005,lz:.375,pitch:.28}),m2(e,[.03,.22,.03],r,n.yaw,by.cameraDark,{ly:.16,lz:.02})}}if(r===`arch`){let t=n.at(l,1.46,.03),r=new El(.56,.035,6,18,Math.PI);wy(r,by.archTrim),r.rotateY(n.yaw),r.translate(t.x,t.y,t.z),e.detail.push(r);for(let t of[-1,1])m2(e,[.07,.92,.07],n.at(l,1,.03),n.yaw,by.archTrim,{lx:t*.56});let i=new wl(1.04,1.66),a=i.attributes.uv;for(let e=0;e<a.count;e++)a.setXY(e,a.getX(e)*.5+.25,a.getY(e)*.8+.2);wy(i,[1.02,1.01,.97]),i.rotateY(n.yaw);let o=n.at(l,1.05,.016);i.translate(o.x,o.y,o.z),e.walls.arch.push(i)}}function _2(e,t,n,r,i,a,o,s,c,l){g2(e,null,r,i,a,o,J(c*5+3,l*7+(r.sign>0?1:2),n^668265263),i)}function v2(e,t,n,r,i){let{layout:a,seed:o}=t,[s,c]=ay(n,r,i).cells,l=a.cellType(s.x,s.z),u=a.cellType(c.x,c.z),d=Z,f=i*4,p=f+4,m=f-d/2,h=p+d/2,g=(f+p)/2,_=c2(n,r,i,-1),v=c2(n,r,i,1),y=J(r*11+5,i*13+(n===`v`?1:2),o^374761393);l2(e,t,{kind:n,k:r,i,sign:-1,cell:s,type:l,s0:m,s1:h,seed:y}),l2(e,t,{kind:n,k:r,i,sign:1,cell:c,type:u,s0:m,s1:h,seed:y}),p2(e,n,r,g,h-m,f,p,0,X,l===`normal`||l===`spawn`||l===`blackout`||l===`exit`?u:l);let b=u===`manila`||u===`red`||u===`arch`?u:l;f2(e,n,r,g,h-m+.01,d2(b)),_2(e,a,o,_,l,f,p,n,r,i),_2(e,a,o,v,u,f,p,n,r,i)}function y2(e,t,n,r,i,a){let{layout:o,seed:s}=t,[c,l]=ay(n,r,i).cells,u=o.cellType(c.x,c.z),d=o.cellType(l.x,l.z),f=u===`manila`||u===`red`?u:d,p=u===`manila`||u===`red`?-1:1,m=Z,h=i*4,g=h+4,_=h-m/2,v=g+m/2,y=(h+g)/2,b=a.width/2,x=a.height,S=J(r*11+5,i*13+(n===`v`?1:2),s^0x7feb352d),C=c2(n,r,i,-1),w=c2(n,r,i,1),T=[[_,y-b],[y+b,v]];for(let[a,o]of T)o-a<.05||(l2(e,t,{kind:n,k:r,i,sign:-1,cell:c,type:u,s0:a,s1:o,seed:S}),l2(e,t,{kind:n,k:r,i,sign:1,cell:l,type:d,s0:a,s1:o,seed:S}),p2(e,n,r,(a+o)/2,o-a,a,o,0,X,f),f2(e,n,r,(a+o)/2,o-a+.01,d2(f)));l2(e,t,{kind:n,k:r,i,sign:-1,cell:c,type:u,s0:_,s1:v,y0:x+.04,y1:X,seed:S}),l2(e,t,{kind:n,k:r,i,sign:1,cell:l,type:d,s0:_,s1:v,y0:x+.04,y1:X,seed:S}),p2(e,n,r,y,v-_,h,g,x+.04,X,f);let E=J(r*7+1,i*9+4,s^0x3c6ef372);for(let[t,n]of T)n-t<1.1||(g2(e,null,C,u,t,n,E+.13,u),g2(e,null,w,d,t,n,E+.57,d));let D=[.64,.46,.25],O=[.42,.29,.15],k=m+.065;for(let t of[-1,1]){let i=y+t*(b+.035);u2(e,`trim`,n,r,i,.085,0,(x+.02)/2,x+.04,k,D),u2(e,`trim`,n,r,i-t*.06,.02,0,1.1,x,m+.085,O)}if(u2(e,`trim`,n,r,y,a.width+.26,0,x+.055,.12,k+.02,D),u2(e,`trim`,n,r,y,a.width+.05,0,x+.005,.03,m+.06,O),a.type===`open`)return;let A=a.width-.1,ee=x-.06,j=y-b+.045,te=+(n===`h`),M=+(n===`v`),ne=n===`v`?p:0,N=n===`h`?p:0,re=2.62,P=Math.cos(re)*te+Math.sin(re)*ne,ie=Math.cos(re)*M+Math.sin(re)*N,ae=n===`v`?new z(r*4+p*(m/2+.035),0,j):new z(j,0,r*4+p*(m/2+.035)),oe=Math.atan2(-ie,P),se=new tl(A,ee,.046);wy(se,D),se.translate(A/2,ee/2+.015,0),se.rotateY(oe),se.translate(ae.x,0,ae.z),e.trim.push(se);for(let[t,n]of[[.5,.62],[1.42,.86]]){let r=new tl(A*.68,n,.016);wy(r,O),r.translate(A/2,t,.03),r.rotateY(oe),r.translate(ae.x,0,ae.z),e.trim.push(r);let i=r.clone();i.translate(-P*.01,0,-ie*.01),e.trim.push(i)}for(let t of[-.05,.05]){let n=new Tl(.035,8,6);wy(n,by.brass);let r=ae.x+P*(A-.14)-ie*t,i=ae.z+ie*(A-.14)+P*t;n.translate(r,1.02,i),e.detail.push(n)}}function b2(e,t,n,r,i,a,o=.012){let s=new nl(1,26),c=s.attributes.position;for(let e=0;e<c.count;e++){let t=c.getX(e),n=c.getZ(e);if(Math.hypot(t,n)>.001){let r=Math.atan2(n,t),i=1+.16*Math.sin(3*r+a)+.08*Math.sin(5*r+a*2.1);c.setXY(e,t*i,n*i)}}s.rotateX(-Math.PI/2),s.scale(r,1,i),s.translate(t,o,n),e.puddles.push(s)}function x2(e,t,n,r,i){let a=t.cellType(r,i);if(a===`manila`)return;let o=Y(J(r,i,(n^0x94d049bb)>>>0)*0xffffffff>>>0),s=r*4,c=i*4,l=a===`red`?[.7,.46,.42]:a===`blackout`?[.66,.63,.56]:a===`wet`?[.6,.7,.6]:a===`dark`?[.6,.58,.5]:[1,.96,.88],u=a===`blackout`?.9:a===`red`?.65:a===`wet`?1:a===`storage`?.3:.14;if(o()<u){let t=a===`blackout`||a===`red`?2:a===`wet`?4:1;for(let n=0;n<t;n++){let t=s+.8+o()*2.4,n=c+.8+o()*2.4,r=.9+o()*1.15;h2(e,7+Math.floor(o()*3),r,r*(.75+o()*.5),t,.007,n,o()*W,l,!0,0,o()>.5)}}if(o()<.05){let t=s+1.1+o()*1.8,n=c+1.1+o()*1.8;h2(e,14,1+o()*.6,.9+o()*.5,t,.0075,n,o()*W,l,!0,0,o()>.5)}o()<.035&&h2(e,13,.8,.5,s+1+o()*2,.0078,c+1+o()*2,o()*W,l,!0,0,o()>.5);let d=t.routeAt(r,i);if(a===`normal`&&(d===void 0||d>4)&&J(r*3+1,i*5+7,(n^4133031)>>>0)<.045){let t=s+1+J(r,i,31)*2,n=c+1+J(r,i,47)*2,a=.24+J(r,i,59)*.2,o=new nl(a,20),l=o.attributes.position;for(let e=0;e<l.count;e++){let t=l.getX(e),n=l.getY(e);if(Math.hypot(t,n)>.001){let a=Math.atan2(n,t),o=1+.2*Math.sin(3*a+r)+.12*Math.sin(7*a+i*1.7)+.08*Math.sin(11*a);l.setXY(e,t*o,n*o)}}o.rotateX(-Math.PI/2),o.translate(t,.004,n),e.void.push(o),h2(e,7+Math.floor(J(r,i,61)*3),a*5.2,a*4.6,t,.006,n,J(r,i,67)*W,[.62,.54,.4],!0,0,!0);let u=Y(J(r,i,71)*0xffffffff>>>0);for(let r=0;r<5;r++){let r=u()*W,i=a*(.55+u()*.4),o=S2({bx:Math.cos(r)*a*.9,by:Math.sin(r)*a*.9,tx:-Math.sin(r),ty:Math.cos(r),ix:Math.cos(r),iy:Math.sin(r),width:a*(.45+u()*.3),len:i,bend:1.25+u()*.9,texOff:u(),shade:.8+u()*.14,segs:5});o.rotateX(-Math.PI/2),o.translate(t,.007,n),e.flaps.push(o)}}let f=a===`wet`?1:a===`blackout`?.92:a===`red`?.5:a===`exit`?.45:a===`dark`?.1:.035;if(o()<f){let t=a===`wet`?5:a===`blackout`?2:1;for(let n=0;n<t;n++){let t=s+.8+o()*2.4,n=c+.8+o()*2.4,r=a===`wet`?1.7:1,i=(.34+o()*.48)*r;b2(e,t,n,i,i*(.55+o()*.5),o()*W)}}}function S2({bx:e,by:t,tx:n,ty:r,ix:i,iy:a,width:o,len:s,bend:c=1.6,cup:l=.035,droop:u=0,texOff:d=0,shade:f=1,segs:p=7}){let m=s/Math.max(.2,c),h=[],g=[],_=[],v=[],y=[-.5,0,.5],b=0;for(let x=0;x<=p;x++){let S=x/p,C=c*S,w=m*Math.sin(C),T=m*(1-Math.cos(C)),E=e+i*w,D=t+a*w-u*S*S,O=o*(1-.6*S**1.35);for(let e=0;e<3;e++){let t=y[e],i=l*Math.cos(t*Math.PI)*Math.sin(S*7+e*1.3);h.push(E+n*t*O,D+r*t*O,T+i),g.push(d+(t*o+.5)/2,d*.7+S*s/2);let a=(.95-.24*S+.1*(1-Math.abs(t)))*f;_.push(a,a*.985,a*.9)}if(x<p)for(let e=0;e<2;e++){let t=b+e,n=t+1,r=t+3,i=t+4;v.push(t,r,n,n,r,i)}b+=3}let x=new _o;return x.setAttribute(`position`,new io(h,3)),x.setAttribute(`uv`,new io(g,2)),x.setAttribute(`color`,new io(_,3)),x.setIndex(v),x.computeVertexNormals(),x}function C2(e,t,n,r,i,a,o=.004){let s=Z/2+o;return t===`v`?(e.rotateY(i*Math.PI/2),e.translate(n*4+i*s,0,a)):(i<0&&e.rotateY(Math.PI),e.translate(a,0,n*4+i*s)),e}function w2(e,t,n,r,i,a){let{layout:o,seed:s}=t,[c,l]=ay(n,r,i).cells,u=o.cellType(c.x,c.z),d=o.cellType(l.x,l.z),f=Z,p=i*4,m=p+4,h=p-f/2,g=m+f/2,_=(p+m)/2,v=a.width/2,y=a.height,b=J(r*11+5,i*13+(n===`v`?1:2),s^668265263);for(let[a,o]of[[h,_-v],[_+v,g]])l2(e,t,{kind:n,k:r,i,sign:-1,cell:c,type:u,s0:a,s1:o,seed:b}),l2(e,t,{kind:n,k:r,i,sign:1,cell:l,type:d,s0:a,s1:o,seed:b}),p2(e,n,r,(a+o)/2,o-a,a,o,0,X,`normal`),f2(e,n,r,(a+o)/2,o-a+.01,d2(`normal`));l2(e,t,{kind:n,k:r,i,sign:-1,cell:c,type:u,s0:h,s1:g,y0:y,y1:X,seed:b}),l2(e,t,{kind:n,k:r,i,sign:1,cell:l,type:d,s0:h,s1:g,y0:y,y1:X,seed:b}),p2(e,n,r,_,g-h,p,m,y,X,`normal`);let x=[.42,.37,.27],S=[.3,.26,.19];for(let t of[-1,1])u2(e,`detail`,n,r,_+t*v,.03,0,y/2,y,f+.012,S);let C=n===`v`?new tl(f+.01,.035,a.width):new tl(a.width,.035,f+.01);wy(C,x),n===`v`?C.translate(r*4,y-.018,_):C.translate(_,y-.018,r*4),e.detail.push(C);let w=Y(J(r*3+1,i*5+2,(s^18967)>>>0)*0xffffffff>>>0);for(let t=0;t<22;t++){let i=w()<.5?-1:1,o=t<7,s=!o&&w()<.5,c=o?_+(w()-.5)*a.width*.94:(s?_-v:_+v)+(s?1:-1)*(w()-.5)*.05,l=o?y+(w()-.35)*.11:.12+w()*(y-.3),u=.05+w()*.12,d=.05+w()*.15,p=w()<.5?x:[.34,.31,.23],m=(w()-.5)*.07,h;n===`v`?(h=new tl(.05,d,u),wy(h,p),h.rotateX((w()-.5)*.7),h.translate(r*4+i*(f/2-.01+w()*.012)+m*.2,l,c)):(h=new tl(u,d,.05),wy(h,p),h.rotateZ((w()-.5)*.7),h.translate(c,l,r*4+i*(f/2-.01+w()*.012)+m*.2)),e.detail.push(h)}let T=[.34,.31,.23];for(let t=-1;t<=1;t+=2)for(let i=0;i<5;i++){let a=.13+(i+w()*.85)*((y-.18)/6),o=.1+w()*.2,s=.045+w()*.11,c=_+t*(v-s/2),l;n===`v`?(l=new tl(f*.88,o,s),wy(l,T),l.rotateX((w()-.5)*.6),l.translate(r*4,a,c)):(l=new tl(s,o,f*.88),wy(l,T),l.rotateZ((w()-.5)*.6),l.translate(c,a,r*4)),e.detail.push(l)}for(let t=0;t<8;t++){let i=_+(w()-.5)*a.width*.92,o=.06+w()*.16,s=.06+w()*.15,c;n===`v`?(c=new tl(f*.88,o,s),wy(c,t%3==0?x:T),c.rotateZ((w()-.5)*.4),c.translate(r*4,y-o/2+.012,i)):(c=new tl(s,o,f*.88),wy(c,t%3==0?x:T),c.rotateX((w()-.5)*.4),c.translate(i,y-o/2+.012,r*4)),e.detail.push(c)}for(let t of[-1,1]){let o=J(r*7+(t>0?3:1),i*5+2,s^39441)*.8;for(let c=0;c<7;c++){let l=J(r*5+c,i*7+(t>0?2:5),(s^29097)>>>0),u;if(c<2)u=S2({bx:(l-.5)*a.width*.82,by:y-.008,tx:1,ty:0,ix:0,iy:-1,width:.085+l*.075,len:.15+l*.22,bend:.4+l*.5,texOff:o+c*.37,shade:.96,segs:5});else if(c===2){let e=l<.5?-1:1;u=S2({bx:e*(v-.015),by:y*(.58+l*.26),tx:0,ty:1,ix:-e,iy:.22,width:.1+l*.08,len:.15+l*.17,bend:.9+l,texOff:o+.61,shade:.93,segs:5})}else{let e=l<.5?-1:1;u=S2({bx:e*v,by:.28+l*(y-.55),tx:0,ty:1,ix:-e*.92,iy:(l-.5)*.4,width:.075+l*.06,len:.1+l*.15,bend:1+l*.7,texOff:o+c*.29,shade:.92,segs:5})}C2(u,n,r,i,t,_,.004),e.flaps.push(u)}}for(let t=0;t<9;t++){let t=_+(w()-.5)*(a.width+.7),i=(w()-.5)*(f+.75),o=.035+w()*.07,s=new tl(o,.012+w()*.014,o*(.6+w()*.7));wy(s,w()<.6?[.72,.67,.5]:S),s.rotateY(w()*W),n===`v`?s.translate(r*4+i,.012,t):s.translate(t,.012,r*4+i),e.detail.push(s)}}function T2(e,t,n,r,i){let a=e.exit,o=a.cell.x,s=a.cell.z;if(Math.floor(o/4)!==n||Math.floor(s/4)!==r)return null;let c=a.breach,l=new pi;l.name=`breach`,l.position.set(c.x,0,c.z),l.rotation.y=c.yaw??Math.atan2(-c.nx,-c.nz);let u=new V(new wl(2.4,2.95),t.breachVoid);u.position.set(0,1.22,-.012),u.name=`breachVoid`,l.add(u);let d=[],f=(e,t,n,r,i,a,o)=>{let s=new tl(e,t,n);wy(s,o),s.translate(r,i,a),d.push(s)};f(.055,2.5,.036,-.52,1.25,-.035,[.15,.11,.065]),f(.055,2.5,.036,.49,1.25,-.035,[.14,.1,.06]),f(.05,2.5,.036,-.04,1.25,-.04,[.16,.115,.07]),f(1.15,.065,.036,0,1.02,-.035,[.14,.1,.06]),f(1.15,.065,.036,0,2.1,-.035,[.15,.11,.065]),f(.06,.9,.03,-.26,1.55,-.03,[.13,.095,.055]);let p=new V(ly(d,!1),t.detail);p.name=`breachTimber`,l.add(p);let m=new V(new wl(2.6,3),t.breach);m.position.set(0,1.451,.012),m.renderOrder=3,m.name=`breachPaper`,l.add(m);let h=[];for(let e=0;e<15;e++){let t=e/15*W+(J(e,3,91)-.5)*.3,n=.6+J(e,5,13)*.07,r=.74+J(e,9,23)*.09,i=Math.cos(t),a=Math.sin(t),o=J(e,7,41),s=J(e,11,57);h.push(S2({bx:i*n,by:a*r,tx:-a,ty:i,ix:-i,iy:-a,width:.15+o*.16,len:.2+s*.26,bend:1.15+o*1.15,droop:a>.15?.1+s*.18:0,texOff:o*.9,shade:.92+s*.1,segs:7}))}for(let[e,t,n,r,i]of[[-.34,.64,.1,.62,.5],[-.12,.72,.085,.8,.38],[.14,.69,.115,.72,.46],[.35,.6,.08,.52,.56]])h.push(S2({bx:e,by:t,tx:1,ty:0,ix:0,iy:-1,width:n,len:r,bend:i,cup:.045,texOff:e+.5,shade:.97,segs:9}));let g=ly(h,!1);g.translate(0,1.22,0);let _=new V(g,t.breachFlap);_.name=`breachFlaps`,l.add(_);let v=[],y=[[.7,.66,.47],[.56,.5,.36],[.62,.57,.4],[.48,.4,.26]];for(let e=0;e<22;e++){let t=J(e,4,71),n=J(e,8,37),r=.05+t*.15,i=.04+n*.12,a=new tl(r,.01+n*.012,i);wy(a,y[e%y.length]),a.rotateY(t*W),a.translate((n-.5)*1.9,.012,.03+t*.75),v.push(a)}let b=new V(ly(v,!1),t.detail);return b.name=`breachDebris`,l.add(b),i.add(l),l}function E2(e,t,n,r){let i=t.manila;if(!i||Math.floor(i.cell.x/4)!==n||Math.floor(i.cell.z/4)!==r)return;let{table:a}=i,o=[.54,.38,.21],s=[.37,.25,.13],c=a.h-.025;e.trim.push(Ey([a.w,.05,a.d],o,a.x,c,a.z));let l=a.h-.05;for(let t of[-1,1])for(let n of[-1,1]){let r=a.x+t*(a.w/2-.07),i=a.z+n*(a.d/2-.07);e.trim.push(Ey([.065,l,.065],s,r,l/2,i))}e.trim.push(Ey([a.w-.12,.09,.03],s,a.x,c-.07,a.z-a.d/2+.07)),e.trim.push(Ey([a.w-.12,.09,.03],s,a.x,c-.07,a.z+a.d/2-.07));let u=a.x+(a.w>a.d?a.w/2+.42:0),d=a.z+(a.w>a.d?0:a.d/2+.42);e.trim.push(Ey([.44,.045,.44],o,u,.46,d));for(let t of[-1,1])for(let n of[-1,1])e.trim.push(Ey([.045,.46,.045],s,u+t*.18,.23,d+n*.18));e.trim.push(Ey([.44,.5,.045],o,u,.72,d+.2)),e.trim.push(Ey([.36,.34,.02],s,u,.72,d+.175));let f=a.x-(a.w>a.d?a.w/2+.18:.25),p=a.z+(a.w>a.d?.1:a.d/2+.18);e.detail.push(Ey([.52,.36,.42],[.36,.27,.16],f,.18,p,.2)),e.detail.push(Ey([.38,.26,.32],[.41,.31,.19],f+.04,.49,p-.02,-.28))}function e4(e,t,n,r){let i=X-.034,a=r===0?.58:.38,o=r===0?.38:.58;e.grid.push(Ey([a,.022,o],by.ventFrame,t,i,n)),e.grid.push(Ey([a-.09,.012,o-.09],by.ventDark,t,i-.014,n));for(let s=0;s<5;s++){let c=(s+.5)/5-.5;r===0?e.grid.push(Ey([a-.11,.012,.024],by.ventFrame,t,i-.023,n+c*(o-.12))):e.grid.push(Ey([.024,.012,o-.11],by.ventFrame,t+c*(a-.12),i-.023,n))}}function t4(e,t,n,r,i){let a=t.storage;if(!a||!a.boxes)return;let o=[.6,.49,.31];for(let t of a.boxes){if(Math.floor(t.x/16)!==n||Math.floor(t.z/16)!==r)continue;let a=J(Math.round(t.x*10),Math.round(t.z*10),i^22441),s=[.4+a*.07,.29+a*.05,.165+a*.03],c=[s[0]*.76,s[1]*.76,s[2]*.76],l=t.w,u=t.d,d=t.h;e.detail.push(Ey([l*.94,d,u*.94],s,t.x,d/2,t.z,t.yaw)),e.detail.push(Ey([l,.028,u],c,t.x,d-.014,t.z,t.yaw)),e.detail.push(Ey([l*.96,.006,.085],o,t.x,d+.004,t.z,t.yaw+.02)),e.detail.push(Ey([l*.94+.006,d*.62,.012],c,t.x,d*.55,t.z+u*.47,t.yaw))}}function n4(e,t,n,r,i,a){let o=t.wet;if(!o)return;let{center:s,awayX:c,awayZ:l,px:u,pz:d}=o,f=Math.floor(s.x/4),p=Math.floor(s.z/4);if(Math.floor(f/4)!==n||Math.floor(p/4)!==r)return;let m=s.x+c*1.12+u*1.12,h=s.z+l*1.12+d*1.12,g=Math.round(m/Tv)-1,_=Math.round(h/Tv)-1;for(let e=0;e<2;e++)for(let t=0;t<2;t++)a.add(`${g+e},${_+t}`);let v=(g+1)*Tv,y=(_+1)*Tv,b=new wl(Tv*2,Tv*2);b.rotateX(Math.PI/2),b.translate(v,X+.46,y),e.void.push(b);for(let t of[-1,1])e.detail.push(Ey([Tv*2,.46,.02],[.07,.06,.05],v,X+.23,y+t*Tv)),e.detail.push(Ey([.02,.46,Tv*2],[.07,.06,.05],v+t*Tv,X+.23,y));let x=new rl(.045,.045,.62,10);wy(x,[.2,.17,.13]),x.rotateZ(.26),x.translate(v-.12,X-.1,y+.08),e.detail.push(x);let S=new tl(.028,.52,.028);wy(S,by.cable),S.rotateZ(-.2),S.rotateX(.15),S.translate(v+.16,X-.06,y-.1),e.detail.push(S);let C=Y(J(n*3+2,r*5+4,(i^30695)>>>0)*0xffffffff>>>0);for(let t=0;t<5;t++){let n=t%4,r=(C()-.5)*Tv*1.5,i=.22+C()*.26,a=.16+C()*.42,o;n===0||n===2?(o=new tl(i,.02,.24+C()*.14),wy(o,[.8,.775,.68]),o.rotateX((n===0?1:-1)*a*.45),o.translate(v+r,X-.025-Math.sin(a)*.09,y+(n===0?-1:1)*(Tv-.05))):(o=new tl(.24+C()*.14,.02,i),wy(o,[.78,.755,.66]),o.rotateZ((n===1?1:-1)*a*.45),o.translate(v+(n===1?1:-1)*(Tv-.05),X-.025-Math.sin(a)*.09,y+r)),e.detail.push(o)}let w=new tl(.64,.024,.62);wy(w,[.79,.765,.655]),w.rotateY(.5),w.rotateZ(.055),w.translate(v-.18,.075,y-.1),e.detail.push(w),b2(e,v,y,.95,.82,1.3,.0125)}function r4(e,t,n,r){let i=t.pillars;if(!i||!i.length)return;let a=Cy.normal,o=X;for(let s of i){if(Math.floor(s.x/16)!==n||Math.floor(s.z/16)!==r)continue;let i=s.half;[{nx:0,nz:1,yaw:0},{nx:0,nz:-1,yaw:Math.PI},{nx:1,nz:0,yaw:Math.PI/2},{nx:-1,nz:0,yaw:-Math.PI/2}].forEach((n,r)=>{let c=new wl(i*2,o,2,3),l=c.attributes.position,u=c.attributes.uv,d=J(s.gx*3+r,s.gz*5+2,(t.seed^5370206)>>>0)*2;for(let e=0;e<l.count;e++)u.setXY(e,d+(l.getX(e)+i)/dy,l.getY(e)/dy);let f=new Float32Array(l.count*3);for(let e=0;e<l.count;e++){let t=l.getX(e)/(i*2)+.5,n=G(l.getY(e)/o+.5,0,1),r=(1-.13*(1-n)**2.4-.14*n**6)*(1-.06*((1-t)**4+t**4));f[e*3]=a[0]*r,f[e*3+1]=a[1]*r,f[e*3+2]=a[2]*r}c.setAttribute(`color`,new to(f,3)),c.rotateY(n.yaw),c.translate(s.x+n.nx*(i+.002),o/2,s.z+n.nz*(i+.002)),e.walls.normal.push(c)});let c=d2(`normal`);e.trim.push(Ey([i*2+.09,vy,i*2+.09],c,s.x,vy/2,s.z)),e.trim.push(Ey([i*2+.125,.028,i*2+.125],[c[0]*1.07,c[1]*1.07,c[2]*1.07],s.x,.194,s.z)),e.trim.push(Ey([i*2+.05,.07,i*2+.05],[.66,.63,.53],s.x,X-.035,s.z))}}function i4(e,t,n){let{layout:r,materials:i,seed:a}=e,o={walls:{normal:[],arch:[],red:[],manila:[]},floor:[],trim:[],grid:[],detail:[],decals:[],puddles:[],void:[],tiles:[],flaps:[]},s=t*16,c=n*16,l=t*4,u=n*4,d=new pi;d.name=`chunk:${t},${n}`,d.matrixAutoUpdate=!1;let f=[],p=[];for(let e=0;e<4;e++)for(let t=0;t<4;t++){let n=r.fixturesForCell(l+t,u+e);for(let e of n){f.push(e);let t=(e.rot===0?my:hy)+.05,n=(e.rot===0?hy:my)+.05;p.push({minX:e.x-t,maxX:e.x+t,minZ:e.z-n,maxZ:e.z+n})}}let m=new Set,h=Math.round(16/Tv);if(J(t,n,(a^0x6c8e9cf5)>>>0)<.2){let e=2+Math.floor(J(t*3,n*5+1,a^0xa54ff53a)*(h-5)),i=2+Math.floor(J(t*7+2,n*3,a^0x510e527f)*(h-5)),l=s+e*Tv+Tv/2,u=c+i*Tv+Tv/2,d=Math.floor(l/4),f=Math.floor(u/4),g=r.routeAt(d,f),_=r.cellType(d,f);if((_===`normal`||_===`spawn`||_===`lobby`)&&(g===void 0||g>=6)){let t=!1;for(let e of p)l>e.minX-.65&&l<e.maxX+.65&&u>e.minZ-.65&&u<e.maxZ+.65&&(t=!0);if(!t){let t=Math.floor(J(e,i,a^528734635)*4),n=[[0,0]];t===1?n.push([1,0],[0,1]):t===2?n.push([1,0],[0,1],[1,1]):t===3&&n.push([+(J(e,i,77)>.5),+(J(e,i,78)>.5)]);let r=new Set;for(let[t,a]of n)r.add(`${s/Tv+e+t},${c/Tv+i+a}`);for(let e of r)m.add(e);let d=0,f=0,p=0,h=0;for(let[e,t]of n)d=Math.min(d,e),f=Math.max(f,e),p=Math.min(p,t),h=Math.max(h,t);let g=(f-d+1)*Tv,_=(h-p+1)*Tv,v=l+(d+f)*Tv/2,y=u+(p+h)*Tv/2,b=new wl(g+.02,_+.02);b.rotateX(Math.PI/2),b.translate(v,X+.34,y),o.void.push(b);for(let e of[-1,1])o.detail.push(Ey([g,.34,.018],[.06,.055,.045],v,X+.17,y+e*_/2)),o.detail.push(Ey([.018,.34,_],[.06,.055,.045],v+e*g/2,X+.17,y));let x=.5+J(e,i,7)*.45,S=new tl(.035,x,.035);wy(S,by.cable),S.rotateZ(.18+J(e,i,9)*.25),S.translate(v+.06,X-x/2+.16,y+.08),o.detail.push(S);let C=new tl(.03,.55,.03);wy(C,[.66,.63,.54]),C.rotateX(.6),C.translate(v-g*.25,X-.2,y),o.detail.push(C);let w=J(e,i,13)<.5?1:-1,T=new tl(Tv*.9,.022,Tv*.8);wy(T,[.79,.765,.66]),T.rotateX(w*.5),T.translate(v-g*.25,X-.075,y+w*(_*.5+.06)),o.detail.push(T)}}}for(let e=0;e<4;e++)for(let t=0;t<4;t++){let n=l+t,i=u+e,s=r.cellType(n,i);if(s!==`normal`&&s!==`spawn`&&s!==`lobby`&&s!==`arch`&&s!==`exit`||J(n*5+1,i*7+3,(a^5370206)>>>0)>.24)continue;let c=Math.floor(J(n*3+2,i*3+5,(a^6915)>>>0)*4)%4,d=n*4+(c&1?3:1),f=i*4+(c&2?3:1);m.has(`${Math.floor(d/.5)},${Math.floor(f/.5)}`)||e4(o,d,f,J(n+7,i+11,(a^31249)>>>0)<.5?0:1)}n4(o,r,t,n,a,m),n2(o,r,a,s,c),i2(o,r,a,s,c,l,u,p,m),a2(o,r,a,s,c);let g=[];for(let e of f){let t=e.mode===3?.72:e.mode===4?.9:1;o2(o,e.x,e.z,e.rot,t)}s2(g,f);for(let e=0;e<4;e++)for(let t=0;t<4;t++)x2(o,r,a,l+t,u+e);for(let i=t*4;i<t*4+4;i++)for(let t=n*4;t<n*4+4;t++){let n=r.portalAt(`v`,i,t),a=r.isOpenEdge(`v`,i,t),s=a&&!n?r.holeAt(`v`,i,t):null;!a&&!n?v2(o,e,`v`,i,t):n&&a?y2(o,e,`v`,i,t,n):s&&w2(o,e,`v`,i,t,s)}for(let i=n*4;i<n*4+4;i++)for(let n=t*4;n<t*4+4;n++){let t=r.portalAt(`h`,i,n),a=r.isOpenEdge(`h`,i,n),s=a&&!t?r.holeAt(`h`,i,n):null;!a&&!t?v2(o,e,`h`,i,n):t&&a?y2(o,e,`h`,i,n,t):s&&w2(o,e,`h`,i,n,s)}E2(o,r,t,n),t4(o,r,t,n,a),r4(o,r,t,n);let _=[],v=(e,t,n)=>{let r=Ty(d,e,t,n);r&&_.push(r)};v(o.floor,i.floor,`floor`),v(o.tiles,i.ceiling,`ceiling`),v(o.grid,i.grid,`grid`),v(o.trim,i.trim,`trim`),v(o.detail,i.detail,`detail`);for(let e of[`normal`,`arch`,`red`,`manila`])v(o.walls[e],i.walls[e],`walls:${e}`);if(v(o.decals,i.decals,`decals`),v(o.puddles,i.puddle,`puddles`),v(o.void,i.void,`void`),v(o.flaps,i.breachFlap,`flaps`),g.length){let e=ly(g,!1);if(e){let t=new V(e,i.panels);t.name=`panels`,t.frustumCulled=!0,t.renderOrder=1,d.add(t),_.push(t)}for(let e of g)e.dispose()}let y=T2(r,i,t,n,d);for(let e of _)e.name===`decals`&&(e.renderOrder=3),e.name===`puddles`&&(e.renderOrder=4);return{cx:t,cz:n,group:d,fixtures:f,breach:y,disposables:_.map(e=>e.geometry)}}var Q={core:[.34,.355,.35],plinth:[.27,.29,.285],steel:[.4,.43,.44],steelDark:[.19,.215,.225],steelLight:[.58,.61,.61],pipe:[.33,.37,.38],pipeRust:[.38,.24,.14],pipeGreen:[.24,.36,.31],pipeTeal:[.2,.38,.4],rust:[.42,.23,.12],rebar:[.37,.2,.11],door:[.15,.235,.205],doorBar:[.6,.62,.6],yellow:[.7,.55,.11],black:[.055,.06,.06],white:[.78,.79,.76],wood:[.46,.33,.18],woodDark:[.31,.215,.115],woodBatten:[.38,.27,.14],concrete:[.47,.49,.48],concreteDark:[.3,.32,.315],mattress:[.73,.74,.68],pillow:[.82,.82,.77],blanket:[.29,.33,.24],sheet:[.62,.68,.68],rubber:[.16,.23,.185],chair:[.115,.14,.12],beige:[.55,.53,.43],screen:[.1,.25,.17],paper:[.78,.76,.67],redPaint:[.5,.14,.1],bluePaint:[.13,.24,.46],yellowPaint:[.62,.48,.1],cloth:[.6,.64,.6],olive:[.33,.36,.24],amber:[.9,.62,.34],gaugeFace:[.76,.77,.7],tealPipe:[.22,.42,.43]},a4={hall:[.95,.97,.965],corridor:[.76,.8,.79],base:[1,.965,.9],office:[.95,.95,.88],rubber:[.76,.85,.79],brick:[.95,.93,.9],infirmary:[1,1.02,1],art:[.93,.93,.93],exit2:[.74,.86,.88],void:[.85,.85,.85]},o4={hall:[.93,.955,.955],corridor:[.7,.76,.75],base:[.96,.93,.87],office:[.86,.86,.8],rubber:[.66,.77,.69],brick:[.86,.82,.78],infirmary:[.95,.97,.95],art:[.86,.86,.86],exit2:[.68,.8,.82],void:[.7,.7,.7]};function s4(e,t,n,r){return Math.floor(e/16)===n&&Math.floor(t/16)===r}function c4(e,t){let n=e.attributes.position.count,r=new Float32Array(n*3);for(let e=0;e<n;e++)r[e*3]=t[0],r[e*3+1]=t[1],r[e*3+2]=t[2];return e.setAttribute(`color`,new to(r,3)),e}function $(e,t,n,r,i,a,o,s=0){let c=new tl(e,t,n);return s&&c.rotateY(s),c.translate(r,i,a),c4(c,o)}function l4(e,t,n,r,i,a,o,s,c,l,u){let d=new tl(t,n,r);if(l){let e=Math.cos(l),t=Math.sin(l),n=i*e+o*t,r=-i*t+o*e;d.rotateY(l),d.translate(s+n,a,c+r)}else d.translate(s+i,a,c+o);e.push(c4(d,u))}function u4(e,t,n,r,i,a,o,s,c=7,l=o){let u=r-e,d=i-t,f=a-n,p=Math.hypot(u,d,f)||.001,m=new rl(l,o,p,c,1),h=new gn().setFromUnitVectors(new z(0,1,0),new z(u/p,d/p,f/p));return m.applyQuaternion(h),m.translate((e+r)/2,(t+i)/2,(n+a)/2),c4(m,s)}function d4(e,t,n,r,i,a,o,s=8){let c=new rl(a,a,i,s,1);return e===`x`?c.rotateZ(Math.PI/2):e===`z`&&c.rotateX(Math.PI/2),c.translate(t,n,r),c4(c,o)}function f4(e,t,n,r,i,a=8){let o=new Tl(e,a,Math.max(4,a-2));return o.translate(t,n,r),c4(o,i)}function p4(e,t,n,r,i,a,o,s=[1,1,1],c={}){let{floor:l=!1,tilt:u=0,pad:d=.004}=c,f=new wl(t,n),p=e%4,m=Math.floor(e/4),h=p/4+d,g=(p+1)/4-d,_=1-(m+1)/4+d,v=1-m/4-d,y=f.attributes.uv;for(let e=0;e<y.count;e++)y.setXY(e,h+y.getX(e)*(g-h),_+y.getY(e)*(v-_));return l&&f.rotateX(-Math.PI/2),u&&f.rotateX(u),o&&f.rotateY(o),f.translate(r,i,a),c4(f,s)}function m4(e,t,n,r,i,a,o=.006){return e===`v`?{x:t*4+r*(Z/2+o),y:a,z:i}:{x:i,y:a,z:t*4+r*(Z/2+o)}}function h4(e,t,n,r,i,a,o,s,c,l,u=1,d=1){let f=a-i,p=s-o;if(f<=.012||p<=.012)return null;let m=new wl(f,p,Math.max(1,Math.round(f*2)),2),h=m.attributes.position,g=m.attributes.uv;for(let e=0;e<h.count;e++)g.setXY(e,l+(h.getX(e)+f/2)/2,(h.getY(e)+p/2+o)/2);let _=(.93+.09*J(t*5+(r>0?31:17),n*3+1,u))*d,v=new Float32Array(h.count*3);for(let e=0;e<h.count;e++){let t=h.getX(e)+f/2,n=h.getY(e)+p/2+o,r=t/f,i=Math.max(0,Math.min(1,n/X)),a=1-.15*(1-i)**2.4-.13*i**6;a*=1-.08*((1-r)**5+r**5);let s=a*_;v[e*3]=c[0]*s,v[e*3+1]=c[1]*s,v[e*3+2]=c[2]*s}return m.setAttribute(`color`,new to(v,3)),m.rotateY(function(e,t){return{yaw:e===`v`?t>0?Math.PI/2:-Math.PI/2:t>0?0:Math.PI}}(e,r).yaw),e===`v`?m.translate(t*4+r*(Z/2+.004),(o+s)/2,(i+a)/2):m.translate((i+a)/2,(o+s)/2,t*4+r*(Z/2+.004)),m}function g4(e,t,n,r,i,a,o,s,c){let l=e===`v`?new tl(s,o,r):new tl(r,o,s);return e===`v`?l.translate(t*4+i,a,n):l.translate(n,a,t*4+i),c4(l,c)}function _4(e,t,n,r,i,a){let o=new nl(1,14),s=o.attributes.position;for(let e=0;e<s.count;e++){let t=Math.atan2(s.getY(e),s.getX(e)),n=1+.2*Math.sin(t*3+a*19)+.12*Math.sin(t*5+a*41);s.setXY(e,s.getX(e)*n,s.getY(e)*n)}return o.scale(n,r,1),o.rotateX(-Math.PI/2),o.rotateY(i),o.translate(e,.012,t),o}function v4(e,t,n,r,i){let a=new wl(n,r);return a.translate(0,r*.46,0),a.rotateY(i),a.translate(e,0,t),a}function y4(e,t,n,r,i,a,o,s=1){let c=e.detail,l=Q.wood.map(e=>e*s),u=Q.woodBatten.map(e=>e*s),d=Q.woodDark.map(e=>e*s);c.push($(i,a,o,t,n+a/2,r,l));let f=.055;Math.min(.065,i*.09);for(let e of[-1,1])for(let s of[-1,1])c.push($(.07,a+.01,.07,t+e*(i/2-.02),n+a/2,r+s*(o/2-.02),u));for(let e of[0,1]){let s=n+(e?a-f/2:f/2);c.push($(i+.02,f,.03,t,s,r+o/2+.012,u)),c.push($(i+.02,f,.03,t,s,r-o/2-.012,u)),c.push($(.03,f,o+.02,t+i/2+.012,s,r,u)),c.push($(.03,f,o+.02,t-i/2-.012,s,r,u))}for(let e of[-1,1]){let s=new tl(Math.hypot(i-.16,a-.16),.06,.026);s.rotateZ(e>0?.66:-.66),s.translate(t,n+a/2,r+e*(o/2+.014)),c.push(c4(s,u))}c.push($(i+.012,.02,o+.012,t,n+a-.012,r,d))}function b4(e,t,n,r,i=Q.chair,a=0){let o=e.metal;l4(o,.44,.05,.44,0,a+.46,0,t,n,r,i);for(let e of[-1,1])for(let s of[-1,1])l4(o,.035,.46,.035,e*.19,a+.23,s*.19,t,n,r,i);l4(o,.42,.46,.045,0,a+.72,-.2,t,n,r,i),l4(o,.035,.26,.035,-.18,a+.59,-.2,t,n,r,i),l4(o,.035,.26,.035,.18,a+.59,-.2,t,n,r,i)}function x4(e,t,n=.94,r=.085){let i=t.rot===0?n:r,a=t.rot===0?r:n,o=t.y,s=t.x-i,c=t.x+i,l=t.z-a,u=t.z+a,d=new _o;d.setAttribute(`position`,new io([s,o,l,c,o,l,c,o,u,s,o,u],3)),d.setAttribute(`uv`,new io([0,0,1,0,1,1,0,1],2)),d.setAttribute(`aSeed`,new io([t.seed,t.seed,t.seed,t.seed],1)),d.setAttribute(`aMode`,new io([t.mode,t.mode,t.mode,t.mode],1)),d.setAttribute(`aRot`,new io([t.rot,t.rot,t.rot,t.rot],1)),d.setIndex([0,1,2,0,2,3]),e.push(d)}function S4(e,t,n,r,i){let a=(e,t,n,r,i,a)=>{let o=new wl(e,t);return o.rotateY(a),o.translate(n,r,i),o};i===`z`?(e.metal.push($(.62,.3,.085,t,n,r,Q.steelDark)),e.exitSign.push(a(.56,.27,t,n,r+.0435,0)),e.exitSign.push(a(.56,.27,t,n,r-.0435,Math.PI))):(e.metal.push($(.085,.3,.62,t,n,r,Q.steelDark)),e.exitSign.push(a(.56,.27,t+.0435,n,r,Math.PI/2)),e.exitSign.push(a(.56,.27,t-.0435,n,r,-Math.PI/2)))}function C4(e,t,n,r,i,a,o,s,c,l){if(s-o<3.2)return;let u=J(r*7+(n===`v`?1:3),i*11+(a>0?5:2),(l^0x5bd1e995)>>>0),d=J(r*13+2,i*17+(a>0?3:4),(l^461845907)>>>0),f=(o+s)/2,p=n===`v`?a>0?Math.PI/2:-Math.PI/2:a>0?0:Math.PI;if((c===`hall`||c===`corridor`||c===`exit2`||c===`base`)&&d<.34){let t=d<.12?10:d<.24?9:11,o=m4(n,r,i,a,f+(d-.17)*9,1.05,.008);e.decals.push(p4(t,1.5+u*.5,1.2+d,o.x,o.y,o.z,p))}let m=-1,h=1,g=1,_=1.6,v=[.78,.8,.76];if(c===`corridor`?u<.2&&(m=[7,5,2,0][Math.floor(d*97)%4],h=m===4?1.3:1,g=m===4?.5:1):c===`hall`?u<.085&&(m=[2,7,0,4][Math.floor(d*53)%4],h=m===4?1.4:1.05,g=m===4?.55:1.05,_=m===4?1:1.65):c===`base`?u<.3&&(m=d<.5?2:3,g=h=.95,_=1.7,v=[.85,.82,.6]):c===`exit2`?u<.4&&(m=d<.5?4:5,h=1.2,g=m===4?.5:.8,_=1.1):(c===`office`||c===`infirmary`)&&u<.22&&(m=11,h=1.3,g=1.1,_=1.3),m>=0){let t=m4(n,r,i,a,f+(d-.5)*1.3,_,.009);e.decals.push(p4(m,h,g,t.x,t.y,t.z,p,v))}}function w4(e,t,n,r,i){let{layout:a,seed:o}=t,s=ny(n,r,i),c=a.cellType(s[0].x,s[0].z),l=a.cellType(s[1].x,s[1].z);if(c===`void`&&l===`void`)return;let u=i*4,d=u+4;e.wall.push(g4(n,r,(u+d)/2,4,0,X/2,X,Z-.012,Q.core));for(let t of[-1,1]){let s=t<0?c:l;if(s===`void`)continue;let f=h4(n,r,i,t,u,d,0,X,a4[s]||a4.hall,J(r*3+(n===`v`?0:7),i*5+ +(t>0),(o^0x9e3779b9)>>>0)*2.4,o);e[s===`brick`?`brick`:`wall`].push(f);let p=t*(Z/2+.012);e.detail.push(g4(n,r,(u+d)/2,4,p,.055,.11,.03,Q.plinth)),C4(e,a,n,r,i,t,u,d,s,o)}}function T4(e,t,n,r,i,a,o,s,c,l){let u=new tl(i,a,o);u.rotateX(s),u.rotateY(c),u.rotateZ(l),u.translate(t,n,r),e.detail.push(u);let d=u.attributes.position.count,f=new Float32Array(d*3);for(let e=0;e<d;e++)f[e*3]=.4,f[e*3+1]=.42,f[e*3+2]=.41;u.setAttribute(`color`,new to(f,3))}function E4(e,t,n,r,i,a){let{layout:o,seed:s}=t,c=ny(n,r,i),l=i*4,u=l+2,d=a.width/2,f=a.height;for(let t of[-1,1]){let a=t<0?c[0]:c[1],p=o.cellType(a.x,a.z);if(p===`void`)continue;let m=a4[p]||a4.hall,h=J(r*3+(n===`v`?0:7),i*5+ +(t>0),(s^0x9e3779b9)>>>0)*2.4;e.wall.push(h4(n,r,i,t,l,u-d,0,X,m,h,s)),e.wall.push(h4(n,r,i,t,u+d,l+4,0,X,m,h,s)),e.wall.push(h4(n,r,i,t,u-d,u+d,f,X,m,h,s))}e.wall.push(g4(n,r,(l+u-d)/2,u-d-l,0,X/2,X,Z-.012,Q.core)),e.wall.push(g4(n,r,(u+d+l+4)/2,l+4-u-d,0,X/2,X,Z-.012,Q.core)),e.wall.push(g4(n,r,u,a.width,0,(f+X)/2,X-f,Z-.012,Q.core));let p=J(r*3+5,i*7+1,(s^625341585)>>>0),m=J(r*11+9,i*5+2,(s^625341585)>>>0),h=(t,i,a,o,s,c,l,u,d)=>{T4(e,n===`v`?r*4+a:t,i,n===`v`?t:r*4+a,o,s,c,l,u,d)};h(u-d+.06,.35+p*.5,0,.2,.42,.24,.2,0,.25),h(u+d-.05,1.2+m*.5,0,.22,.36,.26,-.2,0,-.3),h(u-d+.03,f-.18,0,.3,.28,.22,.3,.2,.35),h(u+d-.04,f-.3,0,.26,.3,.24,-.25,-.2,-.2);for(let t=0;t<7;t++){let i=t%2==0,a=i?u-d:u+d,o=i?1:-1,s=.45+(t*.37+p)%1*(f-.7),c=(t%3-1)*.07,l=.4+(t*.61+m)%1*.5,h=(t%2?1:-1)*(.1+m*.22),g=n===`v`?{x:r*4+c,z:a-o*.06}:{x:a-o*.06,z:r*4+c},_=n===`v`?{x:r*4+c*1.6,z:a+o*l}:{x:a+o*l,z:r*4+c*1.6},v={x:(g.x+_.x)/2,y:s+h*.25,z:(g.z+_.z)/2};e.metal.push(u4(g.x,s,g.z,v.x,v.y,v.z,.015,Q.rebar,6)),e.metal.push(u4(v.x,v.y,v.z,_.x,_.y?s+h*.9:s+h,_.z,.014,Q.rust,6))}let g=[[u-d-.25,.1,.26,.2,.3,.3],[u+d+.3,.07,.2,.14,.24,.5],[u-d-.7,.06,.16,.12,.2,.8],[u+d+.75,.08,.22,.16,.26,1.1],[u+.2,.05,.14,.1,.18,.3]];for(let[t,i,a,o,s,c]of g)for(let l of[-.55,.55])T4(e,n===`v`?r*4+l:t,i,n===`v`?t:r*4+l,a,o,s,c*.2,c,c*.35);let _=n===`v`?{x:r*4,z:u}:{x:u,z:r*4};e.decals.push(p4(11,2.6,2.2,_.x,.016,_.z,0,[.8,.8,.8],{floor:!0}))}function e3(e,t,n,r,i,a){let{layout:o,seed:s}=t,c=ny(n,r,i),l=i*4,u=l+4,d=(l+u)/2,f=a.width/2,p=a.height,m=a.type;for(let t of[-1,1]){let a=t<0?c[0]:c[1],m=o.cellType(a.x,a.z);if(m===`void`)continue;let h=a4[m]||a4.hall,g=J(r*3+(n===`v`?0:7),i*5+ +(t>0),(s^0x9e3779b9)>>>0)*2.4;e.wall.push(h4(n,r,i,t,l,d-f,0,X,h,g,s)),e.wall.push(h4(n,r,i,t,d+f,u,0,X,h,g,s)),e.wall.push(h4(n,r,i,t,d-f,d+f,p,X,h,g,s));let _=t*(Z/2+.012);e.detail.push(g4(n,r,(l+d-f)/2,d-f-l,_,.055,.11,.03,Q.plinth)),e.detail.push(g4(n,r,(d+f+u)/2,u-d-f,_,.055,.11,.03,Q.plinth))}e.wall.push(g4(n,r,(l+d-f)/2,d-f-l,0,X/2,X,Z-.012,Q.core)),e.wall.push(g4(n,r,(d+f+u)/2,u-d-f,0,X/2,X,Z-.012,Q.core)),e.wall.push(g4(n,r,d,a.width,0,(p+X)/2,X-p,Z-.012,Q.core));let h=m===`door`?Q.steelDark:m===`base`?[.36,.35,.2]:Q.steel;e.metal.push(g4(n,r,d-f-.035,.07,0,p/2,p,Z+.055,h)),e.metal.push(g4(n,r,d+f+.035,.07,0,p/2,p,Z+.055,h)),e.metal.push(g4(n,r,d,a.width+.14,0,p+.035,.07,Z+.055,h)),e.metal.push(g4(n,r,d,a.width,0,.008,.016,Z+.16,[.28,.3,.3]));let g=o.cellType(c[0].x,c[0].z)===`corridor`||o.cellType(c[0].x,c[0].z)===`exit2`?-1:1;if(m===`door`){let t=1.72;for(let i of[1,-1]){let a=f-.06,o=p-.1,s=d+i*(f+.015),c=n===`v`?r*4:s,l=n===`v`?s:r*4,u=n===`h`?i>0?0:Math.PI:i>0?-Math.PI/2:Math.PI/2,m=n===`h`?u-i*g*t:u+i*g*t;l4(e.metal,a,o,.05,i*a/2,o/2+.03,0,c,l,m,Q.door),l4(e.metal,a*.98,.2,.056,i*a/2,.17,0,c,l,m,[.1,.14,.125]);for(let t of[.045,-.045])l4(e.metal,a*.68,.055,.036,i*a*.52,1.04,t,c,l,m,Q.doorBar);l4(e.detail,a*.34,.16,.056,i*a*.5,o-.32,0,c,l,m,[.05,.07,.07])}let i=p+.37;if(n===`h`)for(let t of[-1,1])S4(e,d,i,r*4+t*(Z/2+.06),`z`);else for(let t of[-1,1])S4(e,r*4+t*(Z/2+.06),i,d,`x`);let a=n===`h`?{x:d,z:r*4-g*(Z/2+.008)}:{x:r*4-g*(Z/2+.008),z:d},o=n===`h`?g>0?Math.PI:0:g>0?-Math.PI/2:Math.PI/2;e.decals.push(p4(4,1.7,.26,a.x,p+.1,a.z,o,[1,1,1]))}else if(m===`base`){for(let t of[-1,1])e.metal.push(g4(n,r,d+t*(f+.035),.09,0,.95,.35,Z+.075,Q.yellow));for(let t of[-1,1]){let a=m4(n,r,i,t,d,p+.42,.01),o=n===`v`?t>0?Math.PI/2:-Math.PI/2:t>0?0:Math.PI;e.decals.push(p4(3,.95,.95,a.x,a.y,a.z,o,[1,.95,.55]))}}else if(m===`room`){let t=f-.04,i=p-.08,a=d+f+.01,o=n===`v`?r*4:a,s=n===`v`?a:r*4,c=n===`h`?Math.PI:Math.PI/2,l=1.8,u=n===`h`?c+g*l:c-g*l;l4(e.detail,t,i,.045,t/2,i/2+.02,0,o,s,u,Q.woodDark),l4(e.metal,.05,.14,.06,t-.09,1.02,0,o,s,u,Q.steel),l4(e.metal,.05,.14,.06,t-.09,1.02,.045,o,s,u,Q.steel),l4(e.metal,.05,.14,.06,t-.09,1.02,-.045,o,s,u,Q.steel)}}function t3(e,t,n,r){let{layout:i}=t,a=n*4,o=r*4;for(let t=0;t<4;t++)for(let n=0;n<4;n++){let r=a+n,s=o+t,c=i.cellType(r,s);if(c===`void`)continue;let l=r*4,u=s*4,d=new wl(4,4,3,3);d.rotateX(-Math.PI/2),d.translate(l+2,0,u+2);let f=d.attributes.position,p=d.attributes.uv,m=o4[c]||o4.hall,h=new Float32Array(f.count*3);for(let e=0;e<f.count;e++){let t=f.getX(e),n=f.getZ(e);p.setXY(e,t/4,n/4);let r=n3(i,t,n);h[e*3]=m[0]*r,h[e*3+1]=m[1]*r,h[e*3+2]=m[2]*r}d.setAttribute(`color`,new to(h,3)),e.floor.push(d)}}function n3(e,t,n){let r=1.25,i=0,a=Math.floor(t/4),o=Math.floor(n/4);for(let s=a;s<=a+1;s++){let a=Math.abs(t-s*4);if(!(a>=r))for(let t=o-1;t<=o+1;t++){let o=e.isOpenEdge(`v`,s,t),c=e.holeAt(`v`,s,t);if(o)continue;let l=Math.max(t*4,Math.min(n,(t+1)*4)),u=Math.hypot(a,n-l);u<r&&(i=Math.max(i,(c?.5:1)*(1-u/r)))}}for(let s=o;s<=o+1;s++){let o=Math.abs(n-s*4);if(!(o>=r))for(let n=a-1;n<=a+1;n++){let a=e.isOpenEdge(`h`,s,n),c=e.holeAt(`h`,s,n);if(a)continue;let l=Math.max(n*4,Math.min(t,(n+1)*4)),u=Math.hypot(o,t-l);u<r&&(i=Math.max(i,(c?.5:1)*(1-u/r)))}}return 1-.34*i**1.5}function r3(e,t,n,r){let{layout:i}=t,a=n*4,o=r*4;for(let t=0;t<4;t++)for(let n=0;n<4;n++){let r=a+n,s=o+t,c=i.cellType(r,s);if(c===`void`)continue;let l=r*4,u=s*4,d=new wl(4,4,1,1);d.rotateX(Math.PI/2),d.translate(l+2,X,u+2);let f=d.attributes.position,p=d.attributes.uv,m=a4[c]||a4.hall,h=.78,g=new Float32Array(f.count*3);for(let e=0;e<f.count;e++){p.setXY(e,f.getX(e)/3,f.getZ(e)/3);let t=1-.1*(Math.abs(f.getX(e)-(l+2))>1.9||Math.abs(f.getZ(e)-(u+2))>1.9);g[e*3]=m[0]*h*t,g[e*3+1]=m[1]*h*t,g[e*3+2]=m[2]*h*t}d.setAttribute(`color`,new to(g,3)),e.ceil.push(d)}}function i3(e,t,n,r){let{layout:i,seed:a}=t;for(let t of i.pillars||[]){if(Math.floor(t.x/16)!==n||Math.floor(t.z/16)!==r)continue;let i=t.half,o=X,s=a4.hall;[{nx:0,nz:1,yaw:0},{nx:0,nz:-1,yaw:Math.PI},{nx:1,nz:0,yaw:Math.PI/2},{nx:-1,nz:0,yaw:-Math.PI/2}].forEach((n,r)=>{let c=new wl(i*2,o,2,3),l=c.attributes.position,u=c.attributes.uv,d=J(r+3,Math.round(t.x)+r,(a^5370206)>>>0)*2,f=new Float32Array(l.count*3);for(let e=0;e<l.count;e++){u.setXY(e,d+(l.getX(e)+i)/2,(l.getY(e)+o/2)/2);let t=l.getX(e)/(i*2)+.5,n=Math.max(0,Math.min(1,l.getY(e)/o+.5)),r=(1-.16*(1-n)**2.4-.14*n**6)*(1-.07*((1-t)**4+t**4));f[e*3]=s[0]*r,f[e*3+1]=s[1]*r,f[e*3+2]=s[2]*r}if(c.setAttribute(`color`,new to(f,3)),c.rotateY(n.yaw),c.translate(t.x+n.nx*(i+.002),o/2,t.z+n.nz*(i+.002)),e.wall.push(c),r<4){let r=n.nx*(i+.006),a=n.nz*(i+.006);e.decals.push(p4(4,i*1.84,.24,t.x+r,.98,t.z+a,n.yaw,[1,1,1])),e.decals.push(p4(11,i*1.9,1.3,t.x+r,2,t.z+a,n.yaw))}}),e.detail.push($(i*2+.08,.14,i*2+.08,t.x,.07,t.z,Q.plinth)),e.detail.push($(i*2+.07,.1,i*2+.07,t.x,X-.05,t.z,Q.concreteDark)),J(Math.round(t.x),Math.round(t.z),(a^30673)>>>0)<.5&&(e.metal.push(u4(t.x+i+.02,0,t.z+.3,t.x+i+.22,.34,t.z+.36,.013,Q.rebar,6)),e.metal.push(u4(t.x-i-.02,0,t.z-.2,t.x-i-.18,.28,t.z-.3,.012,Q.rust,6)))}}function a3(e,t,n,r){for(let i of t.layout.decorCrates||[])Math.floor(i.x/16)===n&&Math.floor(i.z/16)===r&&y4(e,i.x,i.y,i.z,i.w,i.h,i.d,.94+.1*J(Math.round(i.x*3),Math.round(i.z*5),17))}function o3(e,t,n,r){let{layout:i,seed:a}=t,o=n*4,s=r*4;for(let t=0;t<4;t++)for(let n=0;n<4;n++){let r=o+n,c=s+t;if(i.cellType(r,c)!==`hall`)continue;let l=r*4,u=c*4,d=l+2,f=u+2;e.detail.push($(4,.22,.26,d,X-.11,u,Q.concreteDark)),e.detail.push($(.2,.14,4,l+(r+c&1?2:1),X-.07,f,Q.concreteDark.map(e=>e*.9)));let p=J(0,c,(a^4005674)>>>0);p<.5&&e.metal.push(d4(`x`,d,X-.3,f+1.15,4,.034,Q.pipe,6)),p>.78&&e.metal.push(d4(`x`,d,X-.27,f-1.2,4,.03,[.36,.14,.1],6));let m=J(r,c,(a^23582)>>>0);if(m<.15){let t=l+.8+m*2.4,n=u+1+m*7.13%1*2;e.metal.push(u4(t,0,n,t+.08,.3+m*.25,n+.05,.013,Q.rebar,6)),e.metal.push(u4(t+.14,0,n-.05,t+.16,.22+m*.2,n-.14,.011,Q.rust,6))}}}function s3(e,t,n,r){let{layout:i,seed:a}=t,o=n*4,s=r*4;for(let t=0;t<4;t++)for(let n=0;n<4;n++){let r=o+n,c=s+t,l=i.cellType(r,c);if(l!==`corridor`&&l!==`exit2`)continue;let u=r*4,d=c*4,f=u+2,p=d+2,m=i.isOpenEdge(`v`,r,c)||i.isOpenEdge(`v`,r+1,c),h=l===`exit2`,g=h?1:c>=5&&r===11?.6:0,_=J(r,c,(a^0x6a09e667)>>>0),v=h?[{off:-1.15,y:X-.24,r:.07,col:Q.pipeTeal},{off:-.93,y:X-.4,r:.04,col:Q.pipeRust},{off:.35,y:X-.2,r:.06,col:Q.pipe},{off:.58,y:X-.34,r:.034,col:Q.steelLight},{off:1.22,y:X-.23,r:.05,col:Q.pipe}]:_<g?[{off:-1.1,y:X-.22,r:.05,col:Q.pipe},{off:.72,y:X-.17,r:.038,col:Q.pipeRust},{off:.9,y:X-.28,r:.045,col:Q.pipeTeal}]:[{off:-1.12,y:X-.22,r:.05,col:Q.pipe},{off:.76,y:X-.17,r:.038,col:Q.pipeRust}];for(let t of v)m?e.metal.push(d4(`x`,f,t.y,p+t.off,4,t.r,t.col,6)):e.metal.push(d4(`z`,f+t.off,t.y,p,4,t.r,t.col,6));let y=-.9;m?e.metal.push($(.06,.05,2.5,u+.35,X-.1,p+y+.2,Q.steelDark)):e.metal.push($(2.5,.05,.06,f+y+.2,X-.1,d+.35,Q.steelDark));let b=_<.5?-1:1,x=1.83,S=_<.3?Q.pipeGreen:Q.pipeRust;if(m){e.metal.push(d4(`x`,f,1.86,p+b*x,4,.032,S,6));for(let t of[-1.3,1.3])e.metal.push($(.06,.1,.08,f+t,1.86,p+b*1.8800000000000001,Q.steelDark))}else{e.metal.push(d4(`z`,f+b*x,1.86,p,4,.032,S,6));for(let t of[-1.3,1.3])e.metal.push($(.08,.1,.06,f+b*1.8800000000000001,1.86,p+t,Q.steelDark))}let C=i.corridorSigns||{row:[10,5,-1,-6],col:[-8,-2,3,7]},w=m?C.row.includes(r):!1,T=!m&&C.col.includes(c);if(w||T){S4(e,f,2.72,p,m?`x`:`z`);for(let t of[-.25,.25])m?e.metal.push(u4(f+t,2.87,p,f+t,X,p,.012,Q.steelDark,5)):e.metal.push(u4(f,2.87,p+t,f,X,p+t,.012,Q.steelDark,5))}}}function c3(e,t,n,r){let{layout:i,seed:a}=t,o=n*4,s=r*4,c={hall:.46,corridor:.34,exit2:.5,base:.1,office:.24,infirmary:.18,rubber:.12,brick:.24,art:.18},l={hall:.44,corridor:.15,exit2:.4,base:.05,office:.06,infirmary:.08,rubber:.1,brick:.1,art:.06};for(let t=0;t<4;t++)for(let n=0;n<4;n++){let r=o+n,u=s+t,d=i.cellType(r,u);if(d===`void`)continue;let f=Y(J(r,u,(a^0x94d049bb)>>>0)*0xffffffff>>>0),p=r*4,m=u*4,h=p+2,g=m+2;if(f()<(c[d]??.25)){let t=d===`hall`?1+ +(f()<.4):1;for(let n=0;n<t;n++){let t=p+.95+f()*2.1,n=m+.95+f()*2.1,r=d===`hall`?.45+f()*.8:.28+f()*.36;e.puddles.push(_4(t,n,r,r*(.5+f()*.55),f()*W,f()*10))}}let _=d===`hall`?.5:d===`corridor`?.34:d===`exit2`?.3:.16;if(f()<_){let t=f()<.4?10:f()<.6?9:11,n=p+1+f()*2,r=m+1+f()*2;e.decals.push(p4(t,1.5+f()*1,1.2+f()*.8,n,.014,r,f()*W,[1,1,1],{floor:!0}))}if(d===`hall`&&f()<.12){let t=[5,4,0,6][Math.floor(f()*4)],n=t===4?1.5:t===6?1.1:1,r=t===4?.5:t===6?.6:t===0?.62:.8,i=Math.round(f()*4)*Math.PI/2;e.decals.push(p4(t,n,r,h+(f()-.5)*1.4,.017,g+(f()-.5)*1.4,i,t===0||t===6?[.85,.82,.72]:[1,1,1],{floor:!0}))}else if(d===`corridor`&&f()<.13){let t=f()<.5?5:1;e.decals.push(p4(t,t===5?.8:.95,t===5?.45:.48,h,.017,g,Math.round(f()*4)*Math.PI/2,t===1?[.8,1,.85]:[.85,.86,.82],{floor:!0}))}else d===`exit2`&&f()<.6&&e.decals.push(p4(5,.9,.5,h,.017,g,Math.PI/2,[.8,.95,.95],{floor:!0}));if(f()<(l[d]??.1)){let t=h+(f()-.5)*1.4,n=g+(f()-.5)*1.4,r=4.2+f()*2.2,i=1.35+f()*.65,a=f()*Math.PI;e.mist.push(v4(t,n,r,i,a),v4(t,n,r,i,a+Math.PI/2))}}}function l3(e,t,n,r){e.metal.push(u4(t,X,r,t,n+.2,r,.011,[.06,.06,.06],5)),e.metal.push($(.075,.075,.075,t,n+.17,r,Q.steelDark));let i=new rl(.055,.19,.11,12,1,!0);i.translate(t,n+.12,r),e.metal.push(i);let a=i.attributes.position.count,o=new Float32Array(a*3);for(let e=0;e<a;e++)o[e*3]=.24,o[e*3+1]=.26,o[e*3+2]=.26;i.setAttribute(`color`,new to(o,3)),e.bulb.push(f4(.07,t,n-.015,r,[1,1,1],10))}function u3(e,t,n,r=.79){let i=r;e.metal.push($(.18,.03,.18,t,i+.015,n,Q.steelDark));for(let r of[-1,1])for(let a of[-1,1])e.metal.push($(.02,.19,.02,t+r*.07,i+.115,n+a*.07,Q.steelDark));e.bulb.push($(.11,.15,.11,t,i+.115,n,[1,1,1])),e.metal.push($(.2,.03,.2,t,i+.225,n,Q.steelDark)),e.metal.push($(.14,.025,.025,t,i+.265,n,Q.steel));for(let r of[-1,1])e.metal.push($(.02,.04,.02,t+r*.07,i+.25,n,Q.steel))}function d3(e,t,n,r){for(let n of r){if(n.sign){n.mode===5&&(n.y<=2.05?u3(e,n.x,n.z):l3(e,n.x,n.y,n.z));continue}x4(t,n);let r=n.rot===0,i=2.06,a=.31;e.metal.push($(r?i:a,.055,r?a:i,n.x,n.y+.04,n.z,Q.steelDark));for(let t of[-1,1])e.metal.push($(r?.05:.335,.085,r?.335:.05,n.x+(r?t*i/2:0),n.y+.04,n.z+(r?0:t*i/2),Q.steel));for(let t of[-.64,.64]){let i=n.x+(r?t:0),a=n.z+(r?0:t);e.metal.push(u4(i,n.y+.07,a,i,X,a,.012,Q.steelDark,5))}}}function f3(e,t,n,r,i,a,o,s){e.decals.push(p4(t,o,s,n,r,i,a,[1,1,1]));let c=Math.cos(a),l=Math.sin(a),u=(e,t)=>({x:n+e*c+t*l,z:i-e*l+t*c}),d=.05,f=[[o+d*2,d,0,s/2+d/2],[o+d*2,d,0,-s/2-d/2],[d,s,-o/2-d/2,0],[d,s,o/2+d/2,0]];for(let[t,n,i,o]of f){let s=u(i,-.02),c=new tl(t,n,.035);c.rotateY(a),c.translate(s.x,r+o,s.z);let l=c.attributes.position.count,d=new Float32Array(l*3);for(let e=0;e<l;e++)d[e*3]=Q.woodDark[0],d[e*3+1]=Q.woodDark[1],d[e*3+2]=Q.woodDark[2];c.setAttribute(`color`,new to(d,3)),e.detail.push(c)}}function p3(e,t,n,r){let i=t.x-2.45,a=t.z-.25;if(s4(i,a,n,r)){let t=e.detail;t.push($(.8,.05,1.74,i,.755,a,Q.wood)),t.push($(.7,.7,.05,i,.37,a-.82,Q.woodDark)),t.push($(.7,.7,.05,i,.37,a+.82,Q.woodDark)),t.push($(.66,.56,.42,i+.02,.32,a+.5,[.27,.29,.28]));for(let e of[.18,.32,.46])t.push($(.03,.115,.36,i+.36,e,a+.5,[.4,.42,.41]));t.push($(.44,.36,.42,i-.04,.965,a-.52,Q.beige)),t.push($(.2,.26,.34,i-.32,.94,a-.52,[.45,.43,.35])),e.decals.push(p4(11,.3,.24,i+.185,.965,a-.52,Math.PI/2,[.8,1,.9])),t.push($(.06,.16,.3,i-.02,.86,a-.52,Q.beige)),t.push($(.17,.028,.42,i+.44,.795,a-.52,Q.beige)),t.push($(.1,.04,.12,i+.42,.82,a-.12,[.2,.22,.22])),e.metal.push($(.26,.32,.26,i+.15,.16,a-.98,[.24,.26,.26])),e.detail.push($(.08,.09,.08,i+.34,.83,a+.12,Q.yellowPaint))}if(s4(t.x-1.2,t.z-.45,n,r)&&b4(e,t.x-1.2,t.z-.45,-Math.PI/2,[.17,.19,.18]),s4(-12.85,-55.4,n,r)){let t=e.metal;t.push($(.5,1.32,.62,-12.85,.66,-55.42,[.3,.34,.32]));for(let e of[.24,.66,1.08])t.push($(.025,.37,.54,-12.6,e,-55.42,[.38,.42,.4])),t.push($(.04,.03,.16,-12.57,e+.04,-55.42,Q.steelLight));e.detail.push($(.34,.07,.26,-12.9,1.36,-55.42,Q.paper))}s4(t.x-3.2,t.z+1.4,n,r)&&(e.detail.push($(.52,.42,.5,t.x-3.2,.21,t.z+1.4,[.42,.34,.22],.2)),e.detail.push($(.4,.3,.38,t.x-3.16,.57,t.z+1.38,[.38,.3,.2],-.15)))}function m3(e,t,n,r){if(!s4(t.x,t.z,n,r))return;let i=e.metal,a=t.x-2.6,o=t.z-.55;for(let e of[-.43,.43])for(let t of[-.12,.9])i.push($(.04,.42,.04,a+e,.21,o-.92+t,Q.steelLight));i.push($(.92,.05,.04,a,.42,o-.98,Q.steelLight)),i.push($(.92,.05,.04,a,.42,o+.98,Q.steelLight));for(let e of[-.45,.45])i.push($(.04,.05,1.96,a+e,.48,o,Q.steelLight));i.push($(.9,.5,.035,a,.72,o-.985,Q.steelLight)),e.detail.push($(.88,.12,1.9,a,.57,o,Q.mattress)),e.detail.push($(.62,.09,.34,a,.67,o-.68,Q.pillow)),e.detail.push($(.93,.055,1.14,a,.655,o+.36,Q.sheet));let s=t.x+2.75,c=t.z-.2;for(let e of[-.43,.43])for(let t of[-.12,.9])i.push($(.04,.42,.04,s+e,.21,c-.92+t,Q.steelLight));i.push($(.92,.05,.04,s,.42,c-.98,Q.steelLight)),i.push($(.92,.05,.04,s,.42,c+.98,Q.steelLight));for(let e of[-.45,.45])i.push($(.04,.05,1.96,s+e,.48,c,Q.steelLight));e.detail.push($(.88,.12,1.9,s,.57,c,Q.mattress)),e.detail.push($(.62,.09,.34,s,.67,c-.68,Q.pillow)),e.detail.push($(.93,.055,.9,s,.655,c+.5,Q.cloth));let l=t.x+1.95,u=t.z+.55;e.detail.push($(.64,.04,.64,l,.72,u,[.52,.55,.53]));for(let e of[-.27,.27])for(let t of[-.27,.27])i.push($(.035,.7,.035,l+e,.35,u+t,Q.steelLight));i.push($(.58,.025,.58,l,.26,u,Q.steel));let d=t.x-3.25,f=t.z+.95;i.push(u4(d,.03,f,d,1.9,f,.016,Q.steelLight,6)),i.push($(.3,.04,.3,d,.03,f,Q.steel)),i.push($(.34,.025,.025,d,1.86,f,Q.steelLight)),e.detail.push($(.13,.2,.05,d+.13,1.68,f,[.66,.74,.72])),i.push(u4(t.x-3.1,2.35,t.z+1.05,t.x+3.1,2.35,t.z+1.05,.018,Q.steelLight,6));for(let[n,r]of[[t.x-1.45,.62],[t.x+.9,.55]])e.detail.push($(r,1.86,.035,n,1.4,t.z+1.05,Q.cloth)),e.detail.push($(r+.02,.03,.06,n,2.335,t.z+1.05,Q.steelLight));i.push($(.44,1.15,.56,t.x+3.4,.6,t.z-1.5,[.66,.68,.64])),e.detail.push($(.03,.3,.09,t.x+3.16,.85,t.z-1.5,Q.redPaint)),e.detail.push($(.03,.09,.3,t.x+3.16,.85,t.z-1.5,Q.redPaint))}function h3(e,t,n,r){if(!s4(t.x,t.z,n,r))return;b4(e,t.x+.05,t.z-.25,.22,Q.chair);let i=e.detail,a=0+Z/2+.02,o=8-Z/2-.02,s=t.z-2+Z/2+.02,c=t.z+2-Z/2-.02;for(let e of[.75,1.65,2.45]){for(let n of[t.z-1.45,t.z-.5,t.z+.5,t.z+1.45])i.push($(.045,.78,.86,a,e,n,Q.rubber)),n>t.z-1.2&&n<t.z+.8&&i.push($(.045,.78,.86,o,e,n,Q.rubber));for(let t of[.5,4.2,5.4,6.8])i.push($(.86,.78,.045,t,e,s,Q.rubber)),i.push($(.86,.78,.045,t,e,c,Q.rubber))}}function g3(e,t,n,r){if(!s4(t.x,t.z,n,r))return;let i=e.metal;i.push($(.1,.52,.38,12+Z/2+.07,1.5,t.z-.5,[.3,.34,.32])),i.push($(.03,.42,.3,12+Z/2+.13,1.5,t.z-.5,[.4,.44,.42])),i.push($(.05,.03,.05,12+Z/2+.15,1.5,t.z-.5,Q.steelLight)),i.push(u4(12+Z/2+.06,1.76,t.z-.5,12+Z/2+.06,2.9,t.z-.5,.022,Q.steelDark,6)),i.push(u4(12+Z/2+.06,1.24,t.z-.5,12+Z/2+.06,.02,t.z-.5,.018,Q.steelDark,6));for(let e=0;e<4;e++){let n=new tl(.07,1.05,.14);n.rotateZ(.2),n.translate(15.75-e*.005,.54,t.z+.2-e*.19),i.push(c4(n,Q.woodBatten))}e.detail.push($(.12,.07,.86,15.88,.24,t.z-.09,Q.woodBatten)),e.detail.push($(.12,.07,.86,15.83,.7,t.z-.09,Q.woodBatten)),e.metal.push($(.44,.015,.44,t.x+.4,.014,t.z+.8,[.16,.17,.17]));for(let n=-1;n<=1;n++)e.metal.push($(.38,.02,.04,t.x+.4,.018,t.z+.8+n*.11,Q.rust))}function _3(e,t,n,r){if(!s4(t.x,t.z,n,r))return;let i=Z/2+.022,a=-56+i,o=-52-i,s=36+i,c=44-i;f3(e,12,t.x-1.1,1.62,a,0,1.2,.9),f3(e,14,t.x+1.5,1.55,a,0,.92,1.12),f3(e,13,c,1.62,t.z-.7,-Math.PI/2,1.02,.8),f3(e,15,s,1.62,t.z-.85,Math.PI/2,.9,1.1),f3(e,12,t.x+2.1,1.6,o,Math.PI,.95,.82);let l=t.x-2.25,u=t.z+.72,d=.42;e.detail.push($(1.28,.035,1,l,.018,u,Q.woodDark,d)),e.decals.push(p4(14,1.17,.9,l,.04,u,d,[1,1,1],{floor:!0})),e.detail.push($(.3,.2,.05,l-.75,.1,u-.3,Q.woodDark,d));let f=t.x+2.95,p=t.z-1.62;e.detail.push(u4(f,0,p,f,1.75,p-.18,.03,Q.wood,6)),e.detail.push(u4(f,0,p,f-.42,1.45,p+.12,.028,Q.wood,6)),e.detail.push(u4(f,0,p,f+.42,1.45,p+.12,.028,Q.wood,6)),e.decals.push(p4(12,.72,.58,f,1.28,p+.28,.1,[1,1,1])),e.detail.push($(.78,.64,.03,f,1.28,p+.25,Q.woodDark,.1));for(let[t,n,r]of[[f-.8,p+.55,Q.redPaint],[f-1.02,p+.4,Q.bluePaint],[f-.62,p+.42,Q.yellowPaint]])e.metal.push($(.11,.14,.11,t,.07,n,r));e.detail.push(f4(.06,t.x+1.3,.06,t.z+1.2,Q.paper,6)),e.detail.push(f4(.05,t.x+1.55,.05,t.z+1.05,Q.paper,6))}function v3(e,t,n,r){let i=t.layout.rooms;for(let t of i){let i=t.center;t.type===`office`?p3(e,i,n,r):t.type===`infirmary`?m3(e,i,n,r):t.type===`rubber`?h3(e,i,n,r):t.type===`brick`?g3(e,i,n,r):t.type===`art`&&_3(e,i,n,r)}}function y3(e,t,n,r){let{x:i,z:a}=t.layout.landmark;if(!s4(i,a,n,r))return;let o=a+Z/2+.03,s=new wl(2.8,1.75);s.translate(i,1.98,o),e.flag.push(s);let c=e.metal;for(let e of[-1.46,1.46])c.push(u4(i+e,.82,o+.02,i+e,2.96,o+.02,.028,Q.steelDark,6));c.push(u4(i-1.5,2.9,o+.02,i+1.5,2.9,o+.02,.026,Q.steelDark,6)),c.push(u4(i-1.5,1.06,o+.02,i+1.5,1.06,o+.02,.02,Q.steelDark,6));for(let e of[-1,1])c.push($(.06,.07,.14,i+e*1.1,2.9,o+.06,Q.steel)),c.push($(.06,.07,.14,i+e*1.1,1.06,o+.06,Q.steel));e.decals.push(p4(4,1.5,.3,i,.017,a-.45,0,[1,1,1],{floor:!0}))}function b3(e,t,n){let r=e.metal,i=e.detail;for(let e of[-.42,.42])for(let i of[-.92,.92])r.push($(.04,.5,.04,t+e,.25,n+i,Q.steelDark));for(let e of[-.44,.44])r.push($(.04,.055,1.95,t+e,.51,n,Q.steelDark));r.push($(.9,.52,.04,t,.76,n-.98,Q.steelDark)),r.push($(.9,.36,.04,t,.68,n+.98,Q.steelDark)),i.push($(.86,.12,1.9,t,.6,n,Q.mattress)),i.push($(.58,.09,.32,t,.705,n-.68,Q.pillow)),i.push($(.9,.05,1.16,t,.685,n+.36,Q.blanket)),i.push($(.93,.085,.34,t,.675,n-.28,Q.cloth))}function x3(e,t,n,r,i){e.detail.push($(r,.05,i,t,.765,n,Q.wood));for(let a of[-1,1])for(let o of[-1,1])e.metal.push($(.05,.74,.05,t+a*(r/2-.07),.37,n+o*(i/2-.07),Q.steelDark));e.metal.push($(r-.14,.04,.04,t,.22,n-i/2+.07,Q.steelDark)),e.metal.push($(r-.14,.04,.04,t,.22,n+i/2-.07,Q.steelDark))}function S3(e,t,n,r){let i=e.detail,a=e.metal;if(s4(52,-7.9,n,r)){let t=-8+Z/2+.035,n=new wl(3.2,2);n.translate(52,2,t),e.flag.push(n),a.push(u4(50.26,.86,t+.02,50.26,2.99,t+.02,.03,Q.steelDark,6)),a.push(u4(53.74,.86,t+.02,53.74,2.99,t+.02,.03,Q.steelDark,6)),a.push(u4(50.2,2.975,t+.02,53.8,2.975,t+.02,.028,Q.steelDark,6)),a.push(u4(50.2,1,t+.02,53.8,1,t+.02,.022,Q.steelDark,6));for(let e of[-1.25,-.45,.45,1.25])a.push($(.05,.08,.12,52+e,2.975,t+.06,Q.steel))}for(let t of[-6,-3,0,3,6])s4(54.7,t,n,r)&&b3(e,54.7,t);if(s4(49.35,-5.45,n,r)){x3(e,49.35,-5.45,.9,1.9),a.push($(.3,.17,.17,49.15,.875,-4.85,[.24,.26,.25],.15)),i.push($(.2,.07,.02,49.15,.89,-4.75,Q.steelLight,.15)),a.push(u4(49.2,.96,-4.9,49.55,1.3,-4.95,.008,Q.steelLight,5));for(let[e,t]of[[-.12,[.5,.5,.45]],[.05,[.42,.3,.16]],[.26,[.48,.48,.46]]]){let n=new rl(.042,.042,.11,8);n.translate(49.62,.845,-6.15+e);let r=n.attributes.position.count,a=new Float32Array(r*3);for(let e=0;e<r;e++)a[e*3]=t[0],a[e*3+1]=t[1],a[e*3+2]=t[2];n.setAttribute(`color`,new to(a,3)),i.push(n)}i.push($(.26,.02,.34,49.45,.8,-5.1,Q.paper,.3))}if(s4(49.35,6,n,r)){x3(e,49.35,6,.9,1.6),i.push($(.3,.22,.4,49.5,.9,5.55,[.36,.3,.2],.1)),i.push($(.24,.05,.32,49.4,.815,6.3,[.3,.2,.16],-.2)),i.push($(.22,.04,.3,49.42,.86,6.31,[.22,.3,.36],-.1));let t=new rl(.045,.045,.2,8);t.translate(49.62,.89,6),e.bulb.push(c4(t,[1,1,1]))}for(let t of[-4.4,1.4])if(s4(55.7,t,n,r)){a.push($(.26,.035,1.3,55.72,1.62,t,Q.woodDark));for(let e of[-.5,.5])a.push($(.22,.035,.035,55.7,1.48,t+e,Q.steelDark));i.push($(.18,.2,.3,55.72,1.74,t-.3,[.4,.34,.22])),i.push($(.16,.16,.24,55.72,1.72,t+.25,[.26,.32,.3])),t<0&&e.metal.push($(.1,.14,.3,55.72,1.71,t+.02,[.34,.4,.34]))}s4(49.3,2,n,r)&&(a.push($(.9,.014,.1,49.3,.012,2,Q.yellow)),a.push($(.1,.014,1.5,49.72,.012,2,Q.yellow)),e.decals.push(p4(3,.95,.95,50.9,.016,2,0,[.95,.9,.55],{floor:!0}))),s4(49.2,-1.2,n,r)&&(i.push($(.5,.36,.72,49.2,.18,-1.2,Q.wood,.04)),i.push($(.46,.03,.68,49.2,.37,-1.2,Q.woodBatten,.04)))}function C3(e,t,n,r,i,a,o){let s=e.metal,c=e.detail,l=t+i*.04,u=new rl(a*1.12,a*1.12,.08,14);u.rotateZ(Math.PI/2),u.translate(l,n,r),e.metal.push(c4(u,Q.steel));let d=new El(a,.02,6,16);d.rotateY(Math.PI/2),d.translate(t+i*.085,n,r),s.push(c4(d,Q.steelLight));let f=new nl(a*.9,16);f.rotateY(i>0?Math.PI/2:-Math.PI/2),f.translate(t+i*.083,n,r);let p=f.attributes.position.count,m=new Float32Array(p*3);for(let e=0;e<p;e++)m[e*3]=Q.gaugeFace[0],m[e*3+1]=Q.gaugeFace[1],m[e*3+2]=Q.gaugeFace[2];f.setAttribute(`color`,new to(m,3)),c.push(f);let h=new tl(.016,a*1.12,.026);h.translate(0,a*.38,0),h.rotateX(o),h.translate(t+i*.094,n,r);let g=h.attributes.position.count,_=new Float32Array(g*3);for(let e=0;e<g;e++)_[e*3]=Q.redPaint[0],_[e*3+1]=Q.redPaint[1],_[e*3+2]=Q.redPaint[2];h.setAttribute(`color`,new to(_,3)),c.push(h),s.push(u4(t+i*.075,n,r,t+i*.1,n,r,.026,Q.steelDark,6))}function w3(e,t,n,r,i,a){let o=e.metal,s=[.42,.12,.085],c=new El(a,.03,6,16);c.rotateY(Math.PI/2),c.translate(t+i*.1,n,r),o.push(c4(c,s));for(let[e,c,l]of[[.028,a*2,.034],[.028,.034,a*2]]){let a=new tl(e,c,l);a.translate(t+i*.1,n,r),o.push(c4(a,s))}let l=new rl(.045,.045,.09,10);l.rotateZ(Math.PI/2),l.translate(t+i*.065,n,r),o.push(c4(l,Q.steelDark)),o.push(u4(t,n,r,t+i*.07,n,r,.035,Q.steelDark,6))}function T3(e,t,n,r){let{layout:i}=t;if(!s4(46,35,n,r)&&i.cellType(11,8)!==`exit2`||n!==2||r!==2)return;let a=e.metal;e.detail;let o=44+Z/2+.01,s=48-Z/2-.01;for(let[t,n,r,i]of[[33.1,1.42,.14,.5],[34.6,1.72,.1,-.8],[36.2,1.38,.16,1.9],[37.5,1.74,.11,-1.2],[38.8,1.44,.13,.2],[35.4,1.25,.085,2.4]])C3(e,o,n,t,1,r,i);a.push($(.09,.62,.5,o+.035,1.5,36.95,[.24,.27,.27]));for(let[t,n,r]of[[33.6,1.55,.22],[36,1.25,.17],[38.4,1.62,.25]])w3(e,s,n,t,-1,r),a.push(d4(`z`,s-.12,n,t+.01,.9,.075,Q.pipeTeal,8));for(let[e,t,n,r]of[[o+.08,33.9,.06,Q.pipeTeal],[o+.08,35.9,.045,Q.pipeRust],[o+.08,38,.07,Q.pipe],[s-.08,34.6,.05,Q.pipe],[s-.08,37.1,.065,Q.pipeTeal],[s-.08,39.4,.04,Q.pipeRust]]){a.push(u4(e,0,t,e,X-.16,t,n,r,8));for(let r of[.5,1.9]){let i=new rl(n*1.6,n*1.6,.05,10);i.translate(e,r,t),a.push(c4(i,Q.steel))}}for(let[e,t,n,r,i,c]of[[o+.05,2.12,36,8,.045,Q.pipeTeal],[o+.05,2.36,36,8,.06,Q.pipe],[s-.05,2.2,36,8,.05,Q.pipeRust],[s-.05,1.92,36.2,7.6,.035,Q.pipeTeal]])a.push(d4(`z`,e,t,n,r,i,c,8));let c=new El(.2,.028,6,16);c.rotateX(Math.PI/2),c.translate(46.5,X-.55,39.05),a.push(c4(c,[.42,.12,.085])),a.push(u4(46.5,X-.2,39.05,46.5,X-.55,39.05,.03,Q.steelDark,6)),a.push($(.62,.016,.62,46,.014,38.9,[.15,.16,.16]));for(let e=-2;e<=2;e++)a.push($(.56,.022,.045,46,.02,38.9+e*.11,Q.rust));e.decals.push(p4(4,2,.36,46,.018,39.45,0,[1,1,1],{floor:!0})),e.decals.push(p4(5,.85,.48,46,.018,37.4,Math.PI/2,[.78,.9,.9],{floor:!0})),e.decals.push(p4(4,1.6,.3,46,2.55,35.9,0,[1,1,1]))}function E3(e,t,n){let{layout:r,materials:i}=e;if(r.hasChunk&&!r.hasChunk(t,n))return null;let a={floor:[],ceil:[],wall:[],brick:[],detail:[],metal:[],decals:[],puddles:[],mist:[],exitSign:[],flag:[],bulb:[]},o=[],s=t*16,c=n*16,l=new pi;l.name=`chunk:${t},${n}`,l.matrixAutoUpdate=!1;let u=[];for(let e=0;e<4;e++)for(let i=0;i<4;i++){let a=r.fixturesForCell(t*4+i,n*4+e);for(let e of a)e.x<s||e.x>=s+16||e.z<c||e.z>=c+16||u.push(e)}t3(a,e,t,n),r3(a,e,t,n),o3(a,e,t,n),s3(a,e,t,n),c3(a,e,t,n),i3(a,e,t,n),a3(a,e,t,n),d3(a,o,e,u),v3(a,e,t,n),S3(a,e,t,n),y3(a,e,t,n),T3(a,e,t,n);let d=t*4,f=n*4;for(let i=d-1;i<=d+4;i++)for(let o=f-1;o<=f+4;o++){let s=iy(`v`,i,o);if(s.cx!==t||s.cz!==n)continue;let c=r.portalAt(`v`,i,o),l=r.isOpenEdge(`v`,i,o),u=r.holeAt(`v`,i,o);l?c&&e3(a,e,`v`,i,o,c):u?E4(a,e,`v`,i,o,u):w4(a,e,`v`,i,o)}for(let i=f-1;i<=f+4;i++)for(let o=d-1;o<=d+4;o++){let s=iy(`h`,i,o);if(s.cx!==t||s.cz!==n)continue;let c=r.portalAt(`h`,i,o),l=r.isOpenEdge(`h`,i,o),u=r.holeAt(`h`,i,o);l?c&&e3(a,e,`h`,i,o,c):u?E4(a,e,`h`,i,o,u):w4(a,e,`h`,i,o)}let p=[],m=(e,r,i)=>{if(!e.length||!r)return;let a=ly(e,!1);if(!a){console.warn(`L1 merge failed`,i,t,n);return}a.computeBoundingSphere();let o=new V(a,r);o.name=i,l.add(o),p.push(o)};if(m(a.floor,i.floor,`floor`),m(a.ceil,i.ceil,`ceil`),m(a.wall,i.wall,`wall`),m(a.brick,i.brick,`brick`),m(a.detail,i.detail,`detail`),m(a.metal,i.metal,`metal`),m(a.decals,i.decals,`decals`),m(a.puddles,i.puddle,`puddles`),m(a.mist,i.mist,`mist`),m(a.exitSign,i.exitSign,`exitSign`),m(a.flag,i.flag,`flag`),m(a.bulb,i.bulb,`bulb`),o.length){let e=ly(o,!1);if(e){e.computeBoundingSphere();let t=new V(e,i.panels);t.name=`panels`,t.frustumCulled=!0,t.renderOrder=1,l.add(t),p.push(t)}for(let e of o)e.dispose()}for(let e of p)(e.name===`exitSign`||e.name===`bulb`)&&(e.renderOrder=2),e.name===`decals`&&(e.renderOrder=3),e.name===`puddles`&&(e.renderOrder=4),e.name===`mist`&&(e.renderOrder=6);return{cx:t,cz:n,group:l,fixtures:u,breach:null,disposables:p.map(e=>e.geometry)}}var e6=`
  attribute float aSeed;
  attribute float aMode;
  attribute float aRot;
  varying vec2 vUv;
  varying float vSeed;
  varying float vMode;
  varying float vRot;
  void main() {
    vUv = uv;
    vSeed = aSeed;
    vMode = aMode;
    vRot = aRot;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,t6=`
  uniform float uTime;
  uniform float uBuzz;
  uniform sampler2D uMap;
  varying vec2 vUv;
  varying float vSeed;
  varying float vMode;
  varying float vRot;

  float hash(float n) { return fract(sin(n) * 43758.5453123); }
  float flick(float seed, float t) {
    float x = t * 6.7 + seed * 23.0;
    float a = hash(floor(x) + seed * 91.7 + 3.0);
    float b = hash(floor(x * 0.33) + seed * 17.3 + 9.0);
    if (b < 0.22) return a > 0.84 ? 0.98 : 0.06;
    return 0.95 + 0.05 * sin(t * 27.0 + seed * 31.0);
  }

  void main() {
    // p.x runs along the long axis of the troffer, p.y along its width.
    vec2 p = vRot < 0.5 ? vUv : vec2(vUv.y, 1.0 - vUv.x);
    float prism = texture2D(uMap, p).r;
    // Two soft tube bands behind the prismatic diffuser.
    float tubes = exp(-pow((p.y - 0.31) / 0.15, 2.0)) + exp(-pow((p.y - 0.69) / 0.15, 2.0));
    float soft = 0.52 + 0.34 * tubes + 0.14 * sin(p.x * 3.14159);
    float edge = smoothstep(0.0, 0.05, p.x) * smoothstep(1.0, 0.95, p.x) * smoothstep(0.0, 0.1, p.y) * smoothstep(1.0, 0.9, p.y);
    vec3 col = vec3(0.0);
    if (vMode < 0.5) {
      // Dead diffuser: dull louvered cells, no glow.
      col = vec3(0.2, 0.195, 0.175) * (0.56 + 0.52 * prism) * (0.85 + 0.15 * edge);
    } else if (vMode < 1.5) {
      float b = 0.98 + 0.02 * sin(uTime * 3.1 + vSeed * 18.0);
      col = vec3(1.0, 0.965, 0.875) * (0.6 + 0.26 * prism + soft * 0.55) * edge * b * 1.9;
    } else if (vMode < 2.5) {
      float b = max(flick(vSeed, uTime), 0.03);
      col = vec3(1.0, 0.965, 0.875) * (0.6 + 0.26 * prism + soft * 0.55) * edge * b * 1.9;
    } else if (vMode < 3.5) {
      float b = 0.93 + 0.07 * sin(uTime * 5.0 + vSeed * 10.0);
      col = vec3(1.0, 0.14, 0.06) * (0.6 + 0.26 * prism + soft * 0.55) * edge * b * 1.5;
    } else {
      float b = 0.93 + 0.07 * sin(uTime * 31.0 + vSeed * 40.0);
      col = vec3(1.0, 0.55, 0.19) * (0.6 + 0.26 * prism + soft * 0.55) * edge * b * 1.4;
    }
    if (vMode > 0.5 && vMode < 1.5) col *= 1.0 - 0.14 * uBuzz;
    gl_FragColor = vec4(col, 1.0);
  }
`,n6=`
  attribute float aSeed;
  attribute float aMode;
  attribute float aRot;
  varying vec2 vUv;
  varying float vSeed;
  varying float vMode;
  varying float vRot;
  void main() {
    vUv = uv;
    vSeed = aSeed;
    vMode = aMode;
    vRot = aRot;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,r6=`
  uniform float uTime;
  uniform float uBlackout;
  varying vec2 vUv;
  varying float vSeed;
  varying float vMode;
  varying float vRot;

  float hash(float n) { return fract(sin(n) * 43758.5453123); }
  float stutter(float seed, float t) {
    float x = t * 7.3 + seed * 23.0;
    float a = hash(floor(x) + seed * 91.7 + 3.0);
    float b = hash(floor(x * 0.31) + seed * 17.3 + 9.0);
    if (b < 0.3) return a > 0.82 ? 0.97 : 0.1;
    return 0.93 + 0.07 * sin(t * 29.0 + seed * 17.0);
  }

  void main() {
    vec2 p = vRot < 0.5 ? vUv : vec2(vUv.y, 1.0 - vUv.x);
    float t1 = exp(-pow((p.y - 0.3) / 0.15, 2.0));
    float t2 = exp(-pow((p.y - 0.7) / 0.15, 2.0));
    float tubes = clamp(t1 + t2, 0.0, 1.0);
    float ends = smoothstep(0.0, 0.04, p.x) * smoothstep(1.0, 0.96, p.x);
    float mask = smoothstep(0.04, 0.34, tubes) * ends;
    vec3 col = vec3(0.035, 0.04, 0.042) + vec3(0.05, 0.056, 0.058) * (1.0 - mask) * ends;
    float b = 0.0;
    vec3 tint = vec3(0.84, 0.93, 0.89);
    if (vMode < 0.5) {
      col += vec3(0.03, 0.04, 0.038) * tubes * ends;
      gl_FragColor = vec4(col, 1.0);
      return;
    } else if (vMode < 1.5) {
      float em = 0.3 + 0.05 * sin(uTime * 9.0 + vSeed * 13.0) * step(0.88, hash(floor(uTime * 8.0) + vSeed * 7.0));
      b = mix(1.0, em, uBlackout) * (0.94 + 0.06 * sin(uTime * 2.7 + vSeed * 20.0));
      tint = mix(vec3(0.8, 0.9, 0.86), vec3(0.45, 0.76, 0.58), uBlackout);
    } else if (vMode < 2.5) {
      b = (1.0 - uBlackout) * (0.95 + 0.05 * sin(uTime * 2.3 + vSeed * 15.0));
    } else {
      b = (1.0 - uBlackout) * stutter(vSeed, uTime);
    }
    col += tint * mask * b * 2.35 + tint * tubes * ends * b * 0.2;
    gl_FragColor = vec4(col, 1.0);
  }
`,i6=`
  varying vec2 vUv;
  varying float vDist;
  void main() {
    vUv = uv;
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    vDist = -mv.z;
    gl_Position = projectionMatrix * mv;
  }
`,a6=`
  uniform float uTime;
  uniform float uSurge;
  uniform sampler2D uWall;
  uniform vec2 uUvOff;
  uniform float uLight;
  uniform vec3 uFogColor;
  uniform float uFogNear;
  uniform float uFogFar;
  varying vec2 vUv;
  varying float vDist;
  float hash21(vec2 p) {
    p = fract(p * vec2(123.34, 456.21));
    p += dot(p, p + 45.32);
    return fract(p.x * p.y);
  }
  float noise2(vec2 p) {
    vec2 i = floor(p), f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    return mix(mix(hash21(i), hash21(i + vec2(1.0, 0.0)), f.x),
               mix(hash21(i + vec2(0.0, 1.0)), hash21(i + vec2(1.0, 1.0)), f.x), f.y);
  }
  float fbm2(vec2 p) {
    return noise2(p) * 0.62 + noise2(p * 2.13 + 4.7) * 0.38;
  }
  void main() {
    vec2 uv = vUv;
    float t = uTime;
    // Elliptical hole coordinates in metres (the wall patch is 2.6 m x 3.0 m).
    vec2 p = (uv - vec2(0.5, 0.423)) * vec2(2.6, 3.0);
    vec2 e = p / vec2(1.02, 1.24);
    float r = length(e);
    // Vertical rip bias: features are narrow sideways and long top to bottom.
    float nA = fbm2(e * vec2(2.4, 1.7) + 4.1);
    float nB = noise2(e * vec2(8.5, 2.0) + 13.0);
    float nC = noise2(e * vec2(21.0, 4.5) + 3.0);
    // Slow breathing plus a fast failing-lamp stutter on the tear line.
    float stutter = step(0.72, hash21(vec2(floor(t * 11.0), 5.0))) * (0.5 + 0.5 * sin(t * 53.0));
    float edgeR = 0.63 + 0.36 * (nA - 0.5) + 0.26 * (nB - 0.5) + 0.09 * (nC - 0.5)
      + 0.012 * sin(t * 1.9 + e.y * 3.0) + 0.02 * stutter + 0.30 * uSurge;
    edgeR = max(edgeR, 0.34);
    float d = r - edgeR;

    // Inside the tear: discard so the dark void plane behind is visible.
    float hole = 1.0 - smoothstep(-0.058, -0.034, d);
    if (hole > 0.62) discard;

    // Wallpaper keeps its real texture, mapped at the room's wallpaper scale.
    vec2 wuv = uv * vec2(2.6, 3.0) / 2.0 + uUvOff;
    vec3 paper = texture2D(uWall, wuv).rgb;
    // Failing fluorescent light.
    float flick = 0.9 + 0.1 * sin(t * 6.1) + 0.16 * (hash21(vec2(floor(t * 13.0), 7.0)) - 0.5) * (0.45 + 0.55 * uSurge);
    float light = uLight * flick;
    vec3 col = paper * light * 0.92;

    // Curl shadow just outside the tear, then pale paper fibre on the torn lip.
    float curl = smoothstep(0.14, 0.0, d) * (1.0 - smoothstep(-0.01, 0.02, d));
    col *= 1.0 - 0.34 * curl;
    float fibre = smoothstep(-0.036, -0.004, d) * (1.0 - smoothstep(0.012, 0.05, d));
    float fibreN = noise2(e * 34.0 + vec2(0.0, 5.0));
    col = mix(col, vec3(0.86, 0.83, 0.69) * light, fibre * (0.55 + 0.4 * fibreN));
    // Exposed plaster core band between the paper lip and the void.
    float plaster = smoothstep(-0.06, -0.04, d) * (1.0 - smoothstep(-0.022, -0.004, d));
    float plasterN = noise2(e * 26.0 + 9.0);
    vec3 core = vec3(0.5, 0.43, 0.31) * (0.72 + 0.34 * plasterN) * light;
    col = mix(col, core, plaster * 0.95);
    // Faint cold glow spilling out of the void onto the torn lip.
    col += vec3(0.2, 0.25, 0.34) * smoothstep(0.1, -0.02, d) * (0.14 + 0.6 * uSurge + 0.08 * stutter) * (1.0 - plaster);

    // Blend into the intact wall around the patch border.
    float border = max(abs(uv.x - 0.5) * 2.6, abs(uv.y - 0.5) * 3.0);
    float alpha = 1.0 - smoothstep(1.18, 1.42, border);
    alpha *= 1.0 - hole;
    if (alpha < 0.01) discard;
    col = mix(col, uFogColor, smoothstep(uFogNear, uFogFar, vDist));
    gl_FragColor = vec4(col, alpha);
  }
`,o6=`
  uniform float uTime;
  uniform float uSurge;
  varying vec2 vUv;
  float hash21(vec2 p) {
    p = fract(p * vec2(123.34, 456.21));
    p += dot(p, p + 45.32);
    return fract(p.x * p.y);
  }
  float noise2(vec2 p) {
    vec2 i = floor(p), f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    return mix(mix(hash21(i), hash21(i + vec2(1.0, 0.0)), f.x),
               mix(hash21(i + vec2(0.0, 1.0)), hash21(i + vec2(1.0, 1.0)), f.x), f.y);
  }
  float fbm3(vec2 p) {
    float s = 0.0, a = 0.55;
    for (int i = 0; i < 3; i++) { s += noise2(p) * a; p = p * 2.07 + 5.1; a *= 0.5; }
    return s;
  }
  void main() {
    vec2 uv = vUv;
    float t = uTime;
    vec2 q = (uv - vec2(0.5, 0.46)) * vec2(1.0, 1.32);
    // Ash and damp air drifting upward through a very large dark room.
    float smoke = fbm3(vec2(uv.x * 2.6, uv.y * 3.4 - t * 0.045) + vec2(t * 0.013, 0.0));
    vec3 col = vec3(0.0035, 0.0042, 0.0065) + vec3(0.014, 0.017, 0.023) * smoke;
    // Far-off cold glow, like a single strip light lost in the distance.
    vec2 g = (q - vec2(-0.04, 0.19)) * vec2(4.4, 6.2);
    float glow = exp(-dot(g, g));
    float breathe = 0.62 + 0.38 * sin(t * 0.73 + sin(t * 0.21) * 1.4);
    col += vec3(0.07, 0.09, 0.13) * glow * (breathe + 2.6 * uSurge);
    col += vec3(0.05, 0.075, 0.11) * uSurge * (0.35 + 0.65 * smoothstep(1.2, 0.1, length(q)));
    // Rare motes hanging far inside.
    vec2 grid = floor(uv * vec2(150.0, 190.0));
    float seed = hash21(grid);
    float life = fract(t * 0.045 + seed * 7.3);
    float speck = step(0.994, seed) * smoothstep(0.0, 0.1, life) * smoothstep(0.9, 0.4, life);
    col += vec3(0.3, 0.34, 0.42) * speck * (0.5 + 2.0 * uSurge);
    // The centre of the hole is the deepest black; the rim stays a touch lighter.
    float rim = smoothstep(0.25, 1.0, length(q));
    col *= 0.42 + 0.58 * rim;
    gl_FragColor = vec4(col, 1.0);
  }
`,s6={fog:[.33,.315,.2],fogNear:13,fogFar:52,ambientColor:0xfff3d4,ambient:.54,hemi:.27,dust:.16,exposure:1},c6={normal:s6,spawn:s6,lobby:s6,arch:{fog:[.39,.38,.28],fogNear:11,fogFar:50,ambientColor:0xfff5dc,ambient:.66,hemi:.36,dust:.2,exposure:1},blackout:{fog:[.018,.016,.011],fogNear:2.6,fogFar:17,ambientColor:0x9cb0d0,ambient:.2,hemi:.045,dust:.045,exposure:1.04},red:{fog:[.17,.038,.03],fogNear:5,fogFar:26,ambientColor:0xff9c83,ambient:.46,hemi:.22,dust:.16,exposure:1},manila:{fog:[.3,.2,.085],fogNear:5,fogFar:23,ambientColor:0xffcb93,ambient:.6,hemi:.32,dust:.18,exposure:1},exit:{fog:[.31,.295,.195],fogNear:10,fogFar:42,ambientColor:0xfff0cc,ambient:.5,hemi:.26,dust:.2,exposure:1},wet:{fog:[.2,.245,.19],fogNear:5,fogFar:24,ambientColor:0xbcd8c2,ambient:.4,hemi:.22,dust:.22,exposure:.98},storage:{fog:[.2,.185,.14],fogNear:4,fogFar:24,ambientColor:0xffedd0,ambient:.26,hemi:.12,dust:.2,exposure:1},dark:{fog:[.014,.016,.02],fogNear:1.8,fogFar:12,ambientColor:0x9cb0d0,ambient:.11,hemi:.025,dust:.04,exposure:1.04}},l6={hall:{fog:[.1,.118,.12],fogNear:6,fogFar:50,ambientColor:0xdfeaf2,ambient:.44,hemi:.34,dust:.26,exposure:1},corridor:{fog:[.055,.07,.068],fogNear:3.5,fogFar:26,ambientColor:0xcfe0e2,ambient:.3,hemi:.16,dust:.2,exposure:1.02},office:{fog:[.09,.08,.06],fogNear:3,fogFar:20,ambientColor:0xffd7a8,ambient:.3,hemi:.14,dust:.16,exposure:1},rubber:{fog:[.045,.06,.052],fogNear:3,fogFar:20,ambientColor:0xbcd6c4,ambient:.26,hemi:.13,dust:.16,exposure:1},brick:{fog:[.085,.065,.05],fogNear:3,fogFar:20,ambientColor:0xe0cdb8,ambient:.3,hemi:.15,dust:.18,exposure:1},infirmary:{fog:[.085,.1,.1],fogNear:3,fogFar:22,ambientColor:0xe2edf0,ambient:.34,hemi:.18,dust:.2,exposure:1},art:{fog:[.085,.088,.09],fogNear:3,fogFar:22,ambientColor:0xdfe5ea,ambient:.32,hemi:.17,dust:.18,exposure:1},base:{fog:[.12,.095,.065],fogNear:4,fogFar:26,ambientColor:0xffd9a8,ambient:.36,hemi:.2,dust:.16,exposure:1},exit2:{fog:[.045,.08,.085],fogNear:3,fogFar:22,ambientColor:0xbfe4e8,ambient:.32,hemi:.18,dust:.24,exposure:1},dark:{fog:[.006,.008,.012],fogNear:1.2,fogFar:11,ambientColor:9414340,ambient:.055,hemi:.012,dust:.04,exposure:1.06}},u6=6,d6=class{constructor(e,t,n,r={}){this.scene=e,this.layout=t,this.textures=n,this.seed=t.seed,this.cell=4,this.chunkSize=16,this.chunkCells=4,this.viewRadius=r.chunkRadius??3,this.quality=r.quality??`high`,this.chunks=new Map,this.queue=[],this.time=0,this.poolTimer=0,this.pool=[],this.breachActive=!1,this.breachMesh=null,this.breachSurge=0,this.levelId=t.id||`level0`,this.atmos=this.levelId===`level1`?l6:c6,this.currentZone=t.initialZone||`spawn`;let i=this.atmos[this.currentZone]||this.atmos[this.levelId===`level1`?`hall`:`spawn`];this._zoneMix={...i,fog:[...i.fog]},this.fogScale=this.viewRadius>=3?1:.72,this.buzz=0,this.blackout=0,this.zoneTime={blackout:0,red:0,manila:0,arch:0},this._buildMaterials(),this._buildLights(),this._buildDust(),e.fog=new xi(0x9a9470,12*this.fogScale,50*this.fogScale),e.fog.color.setRGB(i.fog[0],i.fog[1],i.fog[2]),e.background=new B().setRGB(i.fog[0],i.fog[1],i.fog[2]),e.environment=n.env,`environmentIntensity`in e&&(e.environmentIntensity=.24)}_buildL1Materials(){let e=this.textures.level1,t=e=>new H(e),n=t({map:e.floor.map,normalMap:e.floor.normalMap,roughnessMap:e.floor.roughnessMap,roughness:1,metalness:0,vertexColors:!0,normalScale:new R(.9,.9),envMapIntensity:.42}),r=t({map:e.wall.map,normalMap:e.wall.normalMap,roughnessMap:e.wall.roughnessMap,roughness:1,metalness:0,vertexColors:!0,normalScale:new R(.85,.85),envMapIntensity:.3}),i=t({map:e.brick.map,normalMap:e.brick.normalMap,roughness:.95,metalness:0,vertexColors:!0,normalScale:new R(.8,.8),envMapIntensity:.2}),a=t({map:e.ceiling.map,normalMap:e.ceiling.normalMap,roughnessMap:e.ceiling.roughnessMap,roughness:1,metalness:0,vertexColors:!0,normalScale:new R(.7,.7),envMapIntensity:.22}),o=t({vertexColors:!0,roughness:.78,metalness:.06,envMapIntensity:.35}),s=t({vertexColors:!0,roughness:.44,metalness:.55,envMapIntensity:.7}),c=t({map:e.signs,transparent:!0,depthWrite:!1,vertexColors:!0,roughness:.92,metalness:0,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,alphaTest:.015}),l=new du({color:791574,roughness:.1,metalness:0,clearcoat:.7,clearcoatRoughness:.12,transparent:!0,opacity:.34,depthWrite:!1,envMapIntensity:.45,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3}),u=new lu({vertexShader:n6,fragmentShader:r6,uniforms:{uTime:{value:0},uBlackout:{value:0}}}),d=new Ss({map:e.mist,transparent:!0,opacity:.5,depthWrite:!1,side:2,color:0xb9c7c9,fog:!0}),f=t({map:e.exitSign,emissive:8847280,emissiveMap:e.exitSign,emissiveIntensity:1.7,roughness:.55,metalness:0}),p=t({map:e.flag,roughness:.9,metalness:0,side:2,envMapIntensity:.2}),m=new Ss({color:0xffcf96});this.materials={floor:n,wall:r,brick:i,ceil:a,detail:o,metal:s,decals:c,puddle:l,panels:u,mist:d,exitSign:f,flag:p,bulb:m}}_buildMaterials(){if(this.levelId===`level1`&&this.textures.level1){this._buildL1Materials();return}let e=this.textures,t={roughness:1,metalness:0,vertexColors:!0,normalScale:new R(.55,.55),envMapIntensity:.25},n={normal:new H({...t,map:e.wall.base,normalMap:e.wall.normal,roughnessMap:e.wall.rough}),arch:new H({...t,map:e.wall.arch,normalMap:e.wall.normal,roughnessMap:e.wall.rough,normalScale:new R(.45,.45)}),red:new H({...t,map:e.wall.red,normalMap:e.wall.normal,roughnessMap:e.wall.rough}),manila:new H({...t,map:e.manila,normalMap:e.wall.normal,roughnessMap:e.wall.rough,normalScale:new R(.35,.35),roughness:1})},r=new H({map:e.carpet.albedo,normalMap:e.carpet.normal,roughnessMap:e.carpet.rough,roughness:.95,metalness:0,vertexColors:!0,normalScale:new R(.95,.95),envMapIntensity:.55}),i=new H({map:e.ceiling.map,normalMap:e.ceiling.normal,roughnessMap:e.ceiling.rough,roughness:1,metalness:0,vertexColors:!0,normalScale:new R(.65,.65),envMapIntensity:.22}),a=new H({map:e.trim,roughness:.74,metalness:0,vertexColors:!0,envMapIntensity:.25}),o=new H({vertexColors:!0,roughness:.62,metalness:.05,envMapIntensity:.5}),s=new H({vertexColors:!0,roughness:.46,metalness:.32,envMapIntensity:.7}),c=new H({map:e.decals,transparent:!0,depthWrite:!1,vertexColors:!0,roughness:.94,metalness:0,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,alphaTest:.012}),l=new du({color:1315340,roughness:.2,metalness:0,clearcoat:.55,clearcoatRoughness:.16,transparent:!0,opacity:.26,depthWrite:!1,envMapIntensity:.22,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3}),u=new Ss({color:262914,fog:!1}),d=new lu({vertexShader:e6,fragmentShader:t6,uniforms:{uTime:{value:0},uBuzz:{value:0},uMap:{value:e.diffuser}}}),f=new lu({vertexShader:i6,fragmentShader:a6,uniforms:{uTime:{value:0},uSurge:{value:0},uWall:{value:e.wall.base},uUvOff:{value:new R(.37,.11)},uLight:{value:1},uFogColor:{value:new B(.33,.315,.2)},uFogNear:{value:13},uFogFar:{value:52}},side:2,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3}),p=new lu({vertexShader:i6,fragmentShader:o6,uniforms:{uTime:{value:0},uSurge:{value:0}},side:2,depthWrite:!0}),m=new H({map:e.wall.base,color:0xece4c6,roughness:.94,metalness:0,side:2,vertexColors:!0,normalScale:new R(.6,.6),envMapIntensity:.3});this.materials={walls:n,floor:r,ceiling:i,trim:a,detail:o,grid:s,decals:c,puddle:l,void:u,panels:d,breach:f,breachVoid:p,breachFlap:m}}_buildLights(){let e=this.levelId===`level1`;this.ambient=new tf(e?0xdfeaf2:0xfff3d4,e?.44:.54),this.hemi=new cd(e?0xdfe9f0:0xfff6e0,e?2304558:7035958,e?.34:.27),this.scene.add(this.ambient,this.hemi),this.poolLights=[];for(let t=0;t<u6;t++){let t=new wd(e?0xdfeef2:0xfff4da,0,16,2);t.castShadow=!1,this.scene.add(t),this.poolLights.push(t)}this.pool=Array(u6).fill(null),this.breachLight=new wd(0xd9e6ff,0,14,2),this.scene.add(this.breachLight)}_buildDust(){let e=new Float32Array(660),t=new Float32Array(660);for(let e=0;e<220;e++)t[e*3]=(J(e,1,77)-.5)*9,t[e*3+1]=J(e,2,77)*2.7+.1,t[e*3+2]=(J(e,3,77)-.5)*9;e.set(t);let n=new _o;n.setAttribute(`position`,new to(e,3));let r=new gc({map:this.textures.glow,color:this.levelId===`level1`?0xcfe0e2:0xfff0c8,size:.036,sizeAttenuation:!0,transparent:!0,opacity:.24,depthWrite:!1,blending:2}),i=new xc(n,r);i.frustumCulled=!1,i.name=`dust`,this.dustBases=t,this.dustPoints=i,this.dustMat=r,this.scene.add(i)}async preload(e,t,n=()=>{}){let r=Math.floor(e/16),i=Math.floor(t/16),a=this.viewRadius,o=[];for(let e=-a;e<=a;e++)for(let t=-a;t<=a;t++)o.push({cx:r+t,cz:i+e,d:t*t+e*e});o.sort((e,t)=>e.d-t.d);let s=0;for(let e of o){let t=`${e.cx},${e.cz}`;if(!this.chunks.has(t)&&this._hasContent(e.cx,e.cz)){let t=this._buildChunk(e.cx,e.cz);t&&this._addChunk(t)}++s%2==0&&(n(s/o.length),await new Promise(e=>setTimeout(e,0)))}n(1),this.refreshPool({x:e,z:t})}_hasContent(e,t){return!this.layout.hasChunk||this.layout.hasChunk(e,t)}_buildChunk(e,t){try{return this._hasContent(e,t)?this.levelId===`level1`?E3(this,e,t):i4(this,e,t):null}catch(n){return console.error(`chunk build failed`,e,t,n),null}}_addChunk(e){let t=`${e.cx},${e.cz}`;this.chunks.set(t,e),this.scene.add(e.group),e.breach&&(this.breachActive=!0,this.breachMesh=e.breach)}_unloadChunk(e){let t=this.chunks.get(e);if(!t)return;this.scene.remove(t.group);let n=new Set;t.group.traverse(e=>{e.isMesh&&e.geometry&&!n.has(e.geometry)&&(n.add(e.geometry),e.geometry.dispose())}),t.breach&&(this.breachActive=!1,this.breachMesh=null),this.chunks.delete(e)}_stream(e,t=!0){let n=Math.floor(e.x/16),r=Math.floor(e.z/16),i=this.viewRadius;for(let e of[...this.chunks.keys()]){let[t,a]=e.split(`,`).map(Number);(Math.abs(t-n)>i||Math.abs(a-r)>i)&&this._unloadChunk(e)}if(!t)return;let a=null;e:for(let e=1;e<=i;e++)for(let t=-e;t<=e;t++)for(let o=-e;o<=e;o++){if(Math.max(Math.abs(o),Math.abs(t))!==e)continue;let s=n+o,c=r+t,l=`${s},${c}`;if(!this.chunks.has(l)&&this._hasContent(s,c)&&(Math.abs(o)!==i||Math.abs(t)!==i)){a={cx:s,cz:c};break e}}if(a){let e=this._buildChunk(a.cx,a.cz);e&&this._addChunk(e)}}refreshPool(e){let t=[];for(let n of this.chunks.values())for(let r of n.fixtures){if(r.mode===0)continue;let n=r.x-e.x,i=r.z-e.z,a=n*n+i*i;a>676||this.hasLOS(r.x,r.z,e.x,e.z,!0,{ignoreProps:!0})&&t.push({f:r,d2:a})}t.sort((e,t)=>e.d2-t.d2);for(let e=0;e<u6;e++){let n=t[e]?.f??null;this.pool[e]=n;let r=this.poolLights[e];n?this.levelId===`level1`?(r.position.set(n.x,(n.y??2.84)-.22,n.z),n.mode===1?(r.color.setHex(0xdfeef2),r.distance=13):n.mode===4?(r.color.setHex(5570444),r.distance=9):n.mode===5?(r.color.setHex(0xffb066),r.distance=10.5):(r.color.setHex(0xe9f4ee),r.distance=17)):(r.position.set(n.x,2.05,n.z),n.mode===3?(r.color.setHex(0xff2c16),r.distance=9.5):n.mode===4?(r.color.setHex(0xff9a42),r.distance=8.5):(r.color.setHex(0xfff4da),r.distance=16)):r.intensity=0}}_updatePoolLights(e,t){if(this.levelId===`level1`){let t={1:6.6,2:9.6,3:9.6,4:4.8,5:7},n=this.blackout;for(let r=0;r<u6;r++){let i=this.pool[r],a=this.poolLights[r];if(!i){a.intensity=0;continue}let o=1;i.mode===1?(o=(1-.7*n)*(.95+.05*Math.sin(e*2.6+i.seed*18)),n>.4&&(o*=.92+.08*Math.sin(e*9+i.seed*13)*(J(Math.floor(e*8),3,77)>.88?.4:0))):i.mode===2?o=(1-n)*(.96+.04*Math.sin(e*2.3+i.seed*15)):i.mode===3?o=(1-n)*Math.max(.07,a0(i.seed,e)):i.mode===4?o=.82+.1*Math.sin(e*2+i.seed*9)+.06*Math.sin(e*11+i.seed):i.mode===5&&(o=.92+.08*Math.sin(e*4+i.seed*10)),a.intensity=(t[i.mode]??8)*o}return}let n={1:8.2,2:8.4,3:7,4:6.2};for(let r=0;r<u6;r++){let i=this.pool[r],a=this.poolLights[r];if(!i){a.intensity=0;continue}let o=1;i.mode===2?o=a0(i.seed,e):i.mode===1?o=.97+.03*Math.sin(e*3.1+i.seed*18):i.mode===3?o=.9+.1*Math.sin(e*5+i.seed*12):i.mode===4&&(o=.9+.1*Math.sin(e*31+i.seed*40)),a.intensity=(n[i.mode]??12)*o*(1-.18*t)}}_updateAtmosphere(e,t){let n=this.atmos,r=n[t]||n[this.levelId===`level1`?`hall`:`normal`],i=new B(r.ambientColor),a=this.levelId===`level1`&&t!==`base`?this.blackout:0,o;if(a>.001){let e=n.dark;o={fog:[K(r.fog[0],e.fog[0],a),K(r.fog[1],e.fog[1],a),K(r.fog[2],e.fog[2],a)],fogNear:K(r.fogNear,e.fogNear,a),fogFar:K(r.fogFar,e.fogFar,a)*this.fogScale,ambient:K(r.ambient,e.ambient,a),hemi:K(r.hemi,e.hemi,a),dust:K(r.dust,e.dust,a),exposure:K(r.exposure,e.exposure,a)},i.lerp(new B(e.ambientColor),a)}else o={...r,fogFar:r.fogFar*this.fogScale};let s=this._zoneMix,c=1-Math.exp(-2.6*e);s.fog[0]=K(s.fog[0],o.fog[0],c),s.fog[1]=K(s.fog[1],o.fog[1],c),s.fog[2]=K(s.fog[2],o.fog[2],c),s.fogNear=K(s.fogNear,o.fogNear*(this.fogScale<1?.85:1),c),s.fogFar=K(s.fogFar,o.fogFar,c),s.ambient=K(s.ambient,o.ambient*(this.quality===`low`?1.16:1),c),s.hemi=K(s.hemi,o.hemi,c),s.dust=K(s.dust,o.dust,c),s.exposure=K(s.exposure,o.exposure,c);let l=this.scene.fog;return l.color.setRGB(s.fog[0],s.fog[1],s.fog[2]),l.near=s.fogNear,l.far=s.fogFar,this.scene.background.copy(l.color),this.ambient.intensity=s.ambient,this.hemi.intensity=s.hemi,this.dustMat.opacity=s.dust,this.ambient.color.lerp(i,c),s}update(e,t,n,r={}){this.time=t;let i=r.buzz??0;this.buzz=i;let a=this.levelId===`level1`?G(r.blackout??0,0,1):0;this.blackout=C1(this.blackout,a,a>this.blackout?7.5:4.2,e);let o=r.surge??0;this.breachSurge=C1(this.breachSurge,o,o>this.breachSurge?5:3,e);let s=this.layout.cellType(Math.floor(n.x/4),Math.floor(n.z/4));this.currentZone=s,this._stream(n,r.stream!==!1),this.poolTimer-=e,this.poolTimer<=0&&(this.poolTimer=.16,this.refreshPool(n)),this._updatePoolLights(t,i);let c=this.materials.panels.uniforms;if(c.uTime.value=t,c.uBuzz&&(c.uBuzz.value=i),c.uBlackout&&(c.uBlackout.value=this.blackout),this.materials.breach&&(this.materials.breach.uniforms.uTime.value=t,this.materials.breach.uniforms.uSurge.value=this.breachSurge,this.materials.breachVoid.uniforms.uTime.value=t,this.materials.breachVoid.uniforms.uSurge.value=this.breachSurge),this.breachActive&&this.layout.exit&&this.layout.exit.breach){let e=this.layout.exit.breach,r=e.x-n.x,i=e.z-n.z,a=Math.hypot(r,i),o=Math.floor(t*9),s=J(o,5,77),c=J(o,91,12)>.55?1:.45,l=.45+.35*Math.sin(t*2.1)+.5*s*c;this.breachLight.position.set(e.x-e.nx*.65,1.55,e.z-e.nz*.65),this.breachLight.intensity=a<18?(14+44*this.breachSurge)*Math.max(.15,l):0}else this.breachLight.intensity=0;let l=this._updateAtmosphere(e,s),u=this.materials.breach&&this.materials.breach.uniforms;if(u&&(u.uFogColor.value.setRGB(l.fog[0],l.fog[1],l.fog[2]),u.uFogNear.value=l.fogNear,u.uFogFar.value=l.fogFar,u.uLight.value=K(.78,1.04,G(l.ambient/.54,0,1.4))),this.dustPoints&&l.dust>.03){let e=this.dustPoints.geometry.attributes.position,r=e.array,i=this.dustBases,a=n.x,o=n.z,s=t;for(let e=0;e<r.length/3;e++){let t=i[e*3]+Math.sin(s*.17+e*1.7)*.25,n=i[e*3+1]+Math.sin(s*.13+e*.6)*.12,c=i[e*3+2]+Math.cos(s*.15+e*2.1)*.25,l=((t-a+4.5)%9+9)%9-4.5+a,u=((c-o+4.5)%9+9)%9-4.5+o;r[e*3]=l,r[e*3+1]=n,r[e*3+2]=u}e.needsUpdate=!0,this.dustPoints.visible=!0}else this.dustPoints&&(this.dustPoints.visible=!1);return{zone:s,mix:l}}_pushOut(e,t,n,r,i,a){let o=G(e.x,n,r),s=G(e.z,i,a),c=e.x-o,l=e.z-s,u=c*c+l*l;if(u>=t*t)return!1;if(u>1e-9){let n=Math.sqrt(u),r=(t-n)/n;return e.x+=c*r,e.z+=l*r,!0}let d=e.x-n,f=r-e.x,p=e.z-i,m=a-e.z,h=Math.min(d,f,p,m);return h===d?e.x=n-t:h===f?e.x=r+t:e.z=h===p?i-t:a+t,!0}_resolveEdgeCollider(e,t,n,r,i){let a=Z,o=this.layout.isOpenEdge(n,r,i),s=this.layout.portalAt(n,r,i);if(!o)return n===`v`?this._pushOut(e,t,r*4-a/2,r*4+a/2,i*4-a/2,(i+1)*4+a/2):this._pushOut(e,t,i*4-a/2,(i+1)*4+a/2,r*4-a/2,r*4+a/2);let c=s?null:this.layout.holeAt(n,r,i);if(s||c){let o=s||c,l=i*4,u=(i+1)*4,d=(l+u)/2,f=o.width/2,p=!1;for(let[i,o]of[[l-a/2,d-f],[d+f,u+a/2]])o-i<.03||(p=n===`v`?this._pushOut(e,t,r*4-a/2,r*4+a/2,i,o)||p:this._pushOut(e,t,i,o,r*4-a/2,r*4+a/2)||p);return p}return!1}resolveCircle(e,t=.28,n=!1){let r=!1;for(let i=0;i<3;i++){let i=!1,a=Math.floor(e.x/4),o=Math.floor(e.z/4);for(let n=o-1;n<=o+1;n++)for(let r=a-1;r<=a+1;r++)for(let a of[0,3]){let o=ty(r,n,a);this._resolveEdgeCollider(e,t,o.kind,o.k,o.i)&&(i=!0)}let s=n?[this.layout.solidProps]:[this.layout.solidProps,this.layout.dynamicProps];for(let n of s)if(n)for(let r of n)Math.abs(e.x-(r.minX+r.maxX)/2)>3||Math.abs(e.z-(r.minZ+r.maxZ)/2)>3||this._pushOut(e,t,r.minX,r.maxX,r.minZ,r.maxZ)&&(i=!0);if(r||=i,!i)break}return r}setQuality(e){let t=e===`low`?`low`:`high`,n=t===`low`?2:3,r=this.quality!==t||this.viewRadius!==n;return this.quality=t,this.viewRadius=n,this.fogScale=n>=3?1:.72,r&&(this.poolTimer=0),r}pruneChunks(e,t){let n=Math.floor(e/16),r=Math.floor(t/16),i=this.viewRadius;for(let e of[...this.chunks.keys()]){let[t,a]=e.split(`,`).map(Number);(Math.abs(t-n)>i||Math.abs(a-r)>i)&&this._unloadChunk(e)}this.poolTimer=0}_segmentBlockedByBox(e,t,n,r,i){let a=0,o=1,s=.02,c=i.minX-s,l=i.maxX+s,u=i.minZ-s,d=i.maxZ+s;if(Math.abs(n)<1e-7){if(e<c||e>l)return!1}else{let t=(c-e)/n,r=(l-e)/n;if(t>r){let e=t;t=r,r=e}if(a=Math.max(a,t),o=Math.min(o,r),a>=o)return!1}if(Math.abs(r)<1e-7){if(t<u||t>d)return!1}else{let e=(u-t)/r,n=(d-t)/r;if(e>n){let t=e;e=n,n=t}if(a=Math.max(a,e),o=Math.min(o,n),a>=o)return!1}return o>.015&&a<.985}hasLOS(e,t,n,r,i=!1,a={}){let o=n-e,s=r-t;if(Math.abs(o)+Math.abs(s)<1e-4)return!0;if(!a.ignoreProps){for(let n of[this.layout.solidProps,this.layout.dynamicProps])if(n){for(let r of n)if(this._segmentBlockedByBox(e,t,o,s,r))return!1}}let c=Math.floor(e/4),l=Math.floor(t/4),u=o>0?1:o<0?-1:0,d=s>0?1:s<0?-1:0,f=u===0?1/0:Math.abs(4/o),p=d===0?1/0:Math.abs(4/s),m=u===0?1/0:((u>0?(c+1)*4:c*4)-e)/o,h=d===0?1/0:((d>0?(l+1)*4:l*4)-t)/s,g=0;for(;g++<300;){let n,r;if(m<h){if(m>1)break;r=m,m+=f,n=u>0?1:3}else{if(h>1)break;r=h,h+=p,n=d>0?2:0}let a=ty(c,l,n);if(!this.layout.isOpenEdge(a.kind,a.k,a.i))return!1;let g=this.layout.portalAt(a.kind,a.k,a.i)||this.layout.holeAt(a.kind,a.k,a.i);if(g){if(!i)return!1;let n=e+o*r,c=t+s*r,l=a.kind===`v`?c:n,u=(a.i+.5)*4;if(Math.abs(l-u)>g.width/2-.08)return!1}n===1?c+=1:n===3?--c:n===2?l+=1:--l}return!0}zoneAt(e,t){return this.layout.cellType(Math.floor(e/4),Math.floor(t/4))}get loadedCount(){return this.chunks.size}},f6=class{constructor(e,t,n){this.scene=e,this.layout=t,this.textures=n,this.items=[],this.bottlesTaken=new Set,this.readNotes=new Set,this.target=null,this._noteMats=n.notes.map(e=>new H({map:e,transparent:!0,alphaTest:.35,side:2,roughness:.92,metalness:0,envMapIntensity:.25})),this._bottleMats={plastic:new du({color:0xc8d2cd,roughness:.16,metalness:0,transparent:!0,opacity:.55,clearcoat:1,clearcoatRoughness:.08,envMapIntensity:1,depthWrite:!1}),liquid:new H({color:0xcbb789,roughness:.25,metalness:0,transparent:!0,opacity:.92}),label:new H({map:n.almondLabel,roughness:.82,metalness:0,side:2}),cap:new H({color:0xd9d0b8,roughness:.5,metalness:0}),capBand:new H({color:3951159,roughness:.55,metalness:0})},this._crateMat=null,this._crateInnerMat=null,this._crateLidMat=null,this._buildNotes(),this._buildBottles(),this._buildCrates()}_buildCrates(){let e=this.layout.crates;if(!e||!e.length)return;let t=this.textures.level1&&this.textures.level1.crate;this._crateMat=new H({map:t||null,color:t?0xffffff:9269317,roughness:.86,metalness:0,envMapIntensity:.25}),this._crateLidMat=new H({map:t||null,color:t?0xf2e6cf:8216632,roughness:.86,metalness:0,envMapIntensity:.25}),this._crateInnerMat=new H({color:2826771,roughness:.95,metalness:0}),this._crateStrawMat=new H({color:0xa08a55,roughness:.95,metalness:0});let n=new tl(.62,.5,.62),r=new tl(.66,.07,.66),i=new tl(.54,.07,.54),a=new tl(.48,.05,.48);for(let t of e){let e=new pi;e.name=`crate:${t.id}`;let o=new V(n,this._crateMat);o.position.y=.25,e.add(o);let s=new pi,c=new V(i,this._crateInnerMat);c.position.y=.455;let l=new V(a,this._crateStrawMat);l.position.set(.01,.49,-.01),l.rotation.y=.12,s.add(c,l),s.visible=!1,e.add(s);let u=new pi;u.position.set(0,.5,-.31);let d=new V(r,this._crateLidMat);d.position.set(0,.04,.31),u.add(d),e.add(u),e.position.set(t.x,0,t.z),e.rotation.y=t.yaw||0,e.visible=!!t.active,this.scene.add(e),this.items.push({type:`crate`,id:t.id,crate:t,x:t.x,y:.35,z:t.z,mesh:e,lidPivot:u,inner:s})}}syncCrates(){for(let e of this.items){if(e.type!==`crate`)continue;let t=e.crate;e.mesh.visible=!!t.active,e.inner.visible=!!t.opened,e.lidPivot.rotation.x=t.opened?-1.95:0}this.target&&this.target.type===`crate`&&(!this.target.crate.active||this.target.crate.opened)&&(this.target=null)}_buildNotes(){for(let e of this.layout.notes){let t=new wl(.34,.45);t.rotateX(-Math.PI/2),t.rotateY(e.yaw);let n=new V(t,this._noteMats[e.variant%this._noteMats.length]);n.position.set(e.x,e.y+.006,e.z),n.name=`note:${e.id}`,n.renderOrder=5,this.scene.add(n),this.items.push({type:`note`,id:e.id,note:e,x:e.x,y:e.y+.1,z:e.z,mesh:n})}}_makeBottleMesh(){let e=new pi,t=this._bottleMats,n=new V(new rl(.036,.039,.155,16),t.liquid);n.position.y=.092,e.add(n);let r=new V(new rl(.041,.043,.195,18,1,!0),t.plastic);r.position.y=.108,r.renderOrder=2,e.add(r);let i=new V(new rl(.022,.041,.042,18,1,!0),t.plastic);i.position.y=.2265,i.renderOrder=2,e.add(i);let a=new V(new rl(.021,.022,.03,14),t.cap);a.position.y=.262,e.add(a);let o=new V(new rl(.026,.026,.026,14),t.cap);o.position.y=.285,e.add(o);let s=new V(new rl(.0265,.0265,.008,14),t.capBand);s.position.y=.27,e.add(s);let c=new V(new rl(.0438,.0445,.118,20,1,!0),t.label);return c.position.y=.098,c.rotation.y=Math.PI*.5,e.add(c),e}_buildBottles(){for(let e of this.layout.bottles){let t=this._makeBottleMesh();t.position.set(e.x,e.y+.002,e.z),t.rotation.y=e.yaw||0,t.name=`bottle:${e.id}`,this.scene.add(t),this.items.push({type:`bottle`,id:e.id,x:e.x,y:e.y+.13,z:e.z,mesh:t})}}resetState(){this.bottlesTaken.clear(),this.readNotes.clear();for(let e of this.items)e.type===`bottle`&&(e.mesh.visible=!0);this.target=null}syncFromRun(e){this.readNotes=new Set(e.notesRead),this.bottlesTaken=new Set(e.bottlesTaken);for(let e of this.items)e.type===`bottle`&&(e.mesh.visible=!this.bottlesTaken.has(e.id))}update(e,t){let n=null,r=1/0;for(let i of this.items){if(i.type===`bottle`&&this.bottlesTaken.has(i.id)||i.type===`note`&&!i.mesh.visible||i.type===`crate`&&(!i.crate.active||i.crate.opened||!i.mesh.visible))continue;let a=i.x-e.x,o=i.z-e.z,s=Math.hypot(a,o);if(s>2.15)continue;let c=1;if(s>.85){let e=1/(s||1);if((c=(a*t.x+o*t.z)*e)<.12)continue}let l=s-c*.45+(i.type===`bottle`?.12:0)+(i.type===`crate`?.1:0);l<r&&(r=l,n=i)}return this.target=n,n}promptFor(e){return e?e.type===`note`?{key:`E`,text:`${this.readNotes.has(e.id)?`RE-READ`:`READ`} — ${e.note.title}`,action:`read`}:e.type===`crate`?{key:`E`,text:e.crate.kind===`junk`?`OPEN CRATE`:`OPEN SUPPLY CRATE`,action:`crate`}:{key:`E`,text:`TAKE ALMOND WATER`,action:`bottle`}:null}interact(e,t){if(!e)return null;if(e.type===`note`){let n=!this.readNotes.has(e.id);return this.readNotes.add(e.id),t.notesRead.add(e.id),{type:`note`,note:e.note,first:n}}if(e.type===`bottle`)return t.bottles>=t.maxBottles?{type:`full`}:(this.bottlesTaken.add(e.id),t.bottlesTaken.add(e.id),t.bottles+=1,e.mesh.visible=!1,{type:`bottle`,id:e.id});if(e.type===`crate`){let t=e.crate;return!t.active||t.opened?null:(t.opened=!0,this.syncCrates(),{type:`crate`,crate:t,loot:t.loot})}return null}},p6=new z(0,1,0),m6=.95,h6=-.08,g6=.078,_6=new z;new z;var v6=new z,y6=new z,b6=new z,x6=new z,S6=new z,C6=new z,w6=new z,T6=new gn,E6=new gn,eb=new gn,tb=[{z:-.585,y:.03,rx:.07,top:.05,bot:.045},{z:-.54,y:.025,rx:.125,top:.085,bot:.08},{z:-.44,y:.015,rx:.172,top:.118,bot:.105},{z:-.32,y:.005,rx:.16,top:.11,bot:.1},{z:-.2,y:-.005,rx:.13,top:.085,bot:.085},{z:-.1,y:-.01,rx:.128,top:.085,bot:.1},{z:.02,y:-.01,rx:.165,top:.108,bot:.155},{z:.14,y:-.005,rx:.198,top:.13,bot:.215},{z:.25,y:.005,rx:.195,top:.145,bot:.205},{z:.34,y:.02,rx:.16,top:.13,bot:.155},{z:.41,y:.04,rx:.12,top:.1,bot:.115},{z:.45,y:.05,rx:.095,top:.085,bot:.095}],nb=[{z:0,y:0,rx:.095,top:.085,bot:.095},{z:.1,y:.005,rx:.092,top:.078,bot:.095},{z:.22,y:.01,rx:.084,top:.07,bot:.085},{z:.33,y:.012,rx:.078,top:.064,bot:.076},{z:.42,y:.015,rx:.07,top:.058,bot:.064}],rb=[{z:-.16,y:.01,rx:.05,top:.04,bot:.045},{z:-.1,y:.012,rx:.084,top:.072,bot:.068},{z:-.02,y:.012,rx:.098,top:.082,bot:.072},{z:.05,y:.004,rx:.094,top:.072,bot:.062},{z:.11,y:-.004,rx:.076,top:.056,bot:.052},{z:.19,y:-.01,rx:.056,top:.038,bot:.04},{z:.28,y:-.014,rx:.047,top:.031,bot:.032},{z:.37,y:-.018,rx:.04,top:.025,bot:.026},{z:.425,y:-.02,rx:.03,top:.019,bot:.017}],ib=[{z:-.045,y:-.022,rx:.074,top:.026,bot:.03},{z:0,y:-.034,rx:.076,top:.024,bot:.034},{z:.08,y:-.044,rx:.064,top:.02,bot:.03},{z:.17,y:-.05,rx:.052,top:.017,bot:.026},{z:.26,y:-.054,rx:.042,top:.015,bot:.023},{z:.33,y:-.054,rx:.031,top:.012,bot:.019},{z:.36,y:-.054,rx:.02,top:.008,bot:.012}];function ab(e,t){if(t<=e[0].z)return e[0];let n=e[e.length-1];if(t>=n.z)return n;for(let n=0;n<e.length-1;n++){let r=e[n],i=e[n+1];if(t>=r.z&&t<=i.z){let e=(t-r.z)/(i.z-r.z);return{z:t,y:K(r.y,i.y,e),rx:K(r.rx,i.rx,e),top:K(r.top,i.top,e),bot:K(r.bot,i.bot,e)}}}return n}function ob(e){let t=e.filter(Boolean);if(!t.length)return null;let n=ly(t,!1);if(!n)throw Error(`hound geometry merge failed`);return n.computeBoundingSphere(),n}function sb(e,t,n=12,r=null){let i=new Tl(1,n,Math.max(7,Math.round(n*.7)));return i.scale(t[0],t[1],t[2]),r&&(r[0]&&i.rotateX(r[0]),r[1]&&i.rotateY(r[1]),r[2]&&i.rotateZ(r[2])),i.translate(e[0],e[1],e[2]),i}function cb(e,t,n,r,i){let a=i*i,o=a*i;return .5*(2*t+(-e+n)*i+(2*e-5*t+4*n-r)*a+(-e+3*t-3*n+r)*o)}function lb(e,t=18,n=3,{capStart:r=!0,capEnd:i=!0,vScale:a=1}={}){let o=[`z`,`y`,`rx`,`top`,`bot`],s=[];for(let t=0;t<e.length-1;t++){let r=e[Math.max(0,t-1)],i=e[t],a=e[t+1],c=e[Math.min(e.length-1,t+2)];for(let e=0;e<n;e++){let t=e/n,l={};for(let e of o){let n=i[e]??0,o=r[e]??n,s=n,u=a[e]??s;l[e]=cb(o,s,u,c[e]??u,t)}s.push(l)}}s.push({...e[e.length-1]});let c=t,l=s.length,u=[],d=[],f=[];for(let e=0;e<l;e++){let t=s[e];for(let n=0;n<c;n++){let r=n/c*W,i=Math.cos(r),o=Math.sin(r),s=Math.sign(i)*Math.abs(i)**.92*Math.max(.001,t.rx),f=t.y+(o>=0?o**.92*Math.max(.001,t.top):-((-o)**.92)*Math.max(.001,t.bot));u.push(s,f,t.z),d.push(n/c,e/(l-1)*a)}}for(let e=0;e<l-1;e++)for(let t=0;t<c;t++){let n=(t+1)%c,r=e*c+t,i=e*c+n,a=(e+1)*c+t,o=(e+1)*c+n;f.push(r,i,a,i,o,a)}if(r){let e=s[0],t=u.length/3;u.push(0,e.y,e.z),d.push(.5,0);for(let e=0;e<c;e++)f.push(t,(e+1)%c,e)}if(i){let e=s[l-1],t=u.length/3;u.push(0,e.y,e.z),d.push(.5,1);let n=(l-1)*c;for(let e=0;e<c;e++)f.push(t,n+e,n+(e+1)%c)}let p=new _o;return p.setAttribute(`position`,new io(u,3)),p.setAttribute(`uv`,new io(d,2)),p.setIndex(f),p.computeVertexNormals(),p}function ub(e,t,n=4){let r=[],i=[],a=[],o=n,s=e.length,c=new z,l=new z,u=new z,d=new z;for(let n=0;n<s;n++){let a=e[n],f=e[Math.max(0,n-1)],p=e[Math.min(s-1,n+1)];c.copy(p).sub(f),c.lengthSq()<1e-10&&c.set(0,1,0),c.normalize(),d.set(0,1,0),Math.abs(c.y)>.92&&d.set(1,0,0),l.crossVectors(d,c),l.lengthSq()<1e-8&&l.set(1,0,0),l.normalize(),u.crossVectors(c,l).normalize();let m=Math.max(8e-4,t[n]);for(let e=0;e<o;e++){let t=e/o*W,c=Math.cos(t)*m,d=Math.sin(t)*m;r.push(a.x+l.x*c+u.x*d,a.y+l.y*c+u.y*d,a.z+l.z*c+u.z*d),i.push(e/o,n/(s-1))}}for(let e=0;e<s-1;e++)for(let t=0;t<o;t++){let n=(t+1)%o,r=e*o+t,i=e*o+n,s=(e+1)*o+t,c=(e+1)*o+n;a.push(r,i,s,i,c,s)}let f=r.length/3;r.push(e[0].x,e[0].y,e[0].z),i.push(.5,0);for(let e=0;e<o;e++)a.push(f,(e+1)%o,e);let p=r.length/3,m=e[s-1];r.push(m.x,m.y,m.z),i.push(.5,1);let h=(s-1)*o;for(let e=0;e<o;e++)a.push(p,h+e,h+(e+1)%o);let g=new _o;return g.setAttribute(`position`,new io(r,3)),g.setAttribute(`uv`,new io(i,2)),g.setIndex(a),g.computeVertexNormals(),g}function db(e,t,n,r,i,a,o,s,c={}){let{hang:l=.92,back:u=.22,curl:d=.3,wave:f=0,phase:p=0,flip:m=1}=c,h=Math.hypot(i,a)||1,g=i/h,_=a/h,v=new z(t,n,r),y=new z(t+g*o*.2,n+m*o*(.03-l*.2),r+_*o*.2-o*u*.2),b=new z(t+g*o*(.15+d*.16)+Math.sin(p)*f*o,n-m*o*l,r+_*o*(.15+d*.16)-o*u+Math.cos(p)*f*o),x=[],S=[];for(let e=0;e<6;e++){let t=e/5,n=(1-t)*(1-t),r=2*(1-t)*t,i=t*t;x.push(new z(n*v.x+r*y.x+i*b.x,n*v.y+r*y.y+i*b.y,n*v.z+r*y.z+i*b.z)),S.push(s*(1-t)**.72*(1+.18*Math.sin(t*9+p))+.0012)}e.push(ub(x,S,3))}function fb(e,t,n,r,i,a,o,s,c,l,u,d,f=5){let p=Math.hypot(i,a,o)||1;i/=p,a/=p,o/=p;let m=[],h=[];for(let e=0;e<5;e++){let f=e/4;m.push(new z(t+i*s*f+l*f*f,n+a*s*f+u*f*f,r+o*s*f+d*f*f)),h.push(c*(1-f)**.82+6e-4)}e.push(ub(m,h,f))}function pb(e,t,n,r,{bulge:i=0,bow:a=0}={}){let o=lb([{z:0,y:0,rx:t*.92,top:t*.92,bot:t*.92},{z:e*.12,y:a*.35,rx:t,top:t,bot:t},{z:e*.38,y:a*.9,rx:n,top:n,bot:n},{z:e*.62,y:a,rx:K(n,r,.35)*(1+i),top:K(n,r,.35)*(1+i),bot:K(n,r,.35)*(1+i)},{z:e*.86,y:a*.45,rx:K(n,r,.8),top:K(n,r,.8),bot:K(n,r,.8)},{z:e,y:0,rx:r*.86,top:r*.86,bot:r*.86}],10,2,{vScale:1.6});return o.rotateX(-Math.PI/2),o}function mb(e,t,n,r,i){let a=new z().subVectors(t,e),o=a.length();a.multiplyScalar(1/o);let s=pb(o,n,r,i);return s.applyQuaternion(new gn().setFromUnitVectors(p6,a)),s.translate(e.x,e.y,e.z),s}function hb(){let e=[],t=[];e.push(sb([0,-.05,.032],[.05,.03,.068],10)),e.push(sb([0,-.056,-.012],[.038,.024,.044],9));for(let[n,r,i]of[[-.04,-.4,.92],[-.014,-.14,1],[.014,.14,1],[.04,.4,.92]]){let a=Math.sin(r),o=Math.cos(r),s=.068;e.push(sb([n*.78,-.044,.062000000000000006],[.019,.024,.034],8,[.25,-r,0]));let c=n+a*.032*i,l=s+o*.04*i;e.push(sb([c,-.05,l],[.017,.02,.03],8,[.2,-r*1.1,0]));let u=n+a*.072*i,d=s+o*.085*i;e.push(sb([u,-.058,d-.014],[.015,.016,.025],8,[.35,-r*1.2,0])),fb(t,u-a*.004,-.05,d-.006,a*.55*i,-.3,o*.85,.058,.0105,a*.02,-.014,-.02,5)}return{skin:ob(e),claws:ob(t)}}var gb=class{constructor(e){let t=e.hound;this.seed=3.17,this.phase=0,this.time=0,this.cur={rear:0,jaw:.16,headYaw:0,headPitch:.12,lunge:0},this.twitch=0,this.materials={skin:new H({map:t.skinAlbedo,normalMap:t.skinNormal,roughnessMap:t.skinRough,roughness:.92,metalness:0,normalScale:new R(1.45,1.45),envMapIntensity:.6,color:0xffffff}),gum:new H({color:4066577,roughness:.32,metalness:0}),mouth:new H({color:721411,roughness:.45,metalness:0}),tongue:new H({color:4856351,roughness:.28,metalness:0}),teeth:new H({color:0xd6c9a4,roughness:.24,metalness:0,envMapIntensity:.9}),claw:new H({color:789e3,roughness:.3,metalness:0}),nose:new H({color:854794,roughness:.22,metalness:0}),innerEar:new H({color:2364435,roughness:.65,metalness:0}),hair:new H({color:1051915,roughness:.36,metalness:0,envMapIntensity:.55}),sclera:new H({color:3812384,roughness:.12,metalness:0}),iris:new H({color:0xf0dfa6,emissive:0xe2bb66,emissiveIntensity:1.5,roughness:.16,metalness:0}),pupil:new H({color:131586,roughness:.08,metalness:0}),socket:new H({color:393987,roughness:.8,metalness:0})},this.salivaMat=new H({color:0xcfc9b4,roughness:.12,metalness:0,transparent:!0,opacity:.42,depthWrite:!1}),this.root=new pi,this.root.name=`hound`,this.root.visible=!1,this.root.scale.setScalar(1.08),this.bodyRig=new pi,this.bodyRig.position.set(0,m6,h6),this.root.add(this.bodyRig),this._buildTorso(),this._buildNeckHead(),this._buildTail(),this._buildLimbs(),this._buildShadow()}_mesh(e,t,n=``){let r=new V(e,t);return r.name=n,r}_buildTorso(){let e=this.materials,t=[];t.push(lb(tb,22,3,{vScale:2.2}));for(let e of[-1,1])t.push(sb([e*.155,-.115,.205],[.085,.145,.115],12,[.25,0,e*.1])),t.push(sb([e*.135,.005,-.4],[.06,.115,.135],12,[-.25,0,e*-.08])),t.push(sb([e*.125,.095,-.4],[.036,.042,.075],9,[-.2,e*.25,0]));for(let e=0;e<5;e++){let n=.015+e*.052;for(let r of[-1,1]){let i=[new z(r*.045,.115-e*.004,n-.03),new z(r*.145,.108-e*.004,n-.012),new z(r*.202-e*.004,.045,n+.012),new z(r*.208-e*.006,-.035,n+.022),new z(r*.165,-.118+e*.014,n+.02),new z(r*.085,-.168+e*.022,n+.008)];t.push(new eu(new pl(i),12,.0115,5,!1))}}for(let e=0;e<5;e++)t.push(sb([0,-.196+Math.abs(e-1.5)*.012,.04+e*.045],[.03,.022,.036],8));for(let e=0;e<13;e++){let n=e/12,r=K(.36,-.5,n),i=ab(tb,r),a=.026+.006*Math.sin(n*Math.PI);t.push(sb([0,i.y+i.top-.006,r],[a*.72,a*1.15,a*1.25],7,[.15,0,0]))}this.bodyRig.add(this._mesh(ob(t),e.skin,`torso`));let n=[],r=Y(8842);for(let e=0;e<16;e++){let t=.37-e*.041,i=ab(tb,t),a=.14+.18*Math.exp(-(((t-.15)/.26)**2));for(let[e,o,s]of[[.015,1,.017],[.045,.88,.015],[.075,.72,.013],[.105,.52,.011]])for(let c of[-1,1]){let l=a*o*(.82+r()*.36);db(n,c*e,i.y+i.top*Math.sqrt(Math.max(.05,1-(e/(i.rx*1.25))**2))-.004,t+(r()-.5)*.02,c*(.55+r()*.25),.02-r()*.12,l,s,{hang:.97,back:.2+r()*.1,curl:.25+r()*.2,wave:.05,phase:r()*W})}}for(let e=0;e<12;e++){let e=K(.3,-.46,r()),t=ab(tb,e);for(let i of[-1,1]){if(r()<.35)continue;let a=.08+r()*.1;db(n,i*(.14+r()*.04),t.y+t.top*.25-r()*.05,e,i,.02,a,.014,{hang:.85,back:.15,curl:.2,phase:r()*W})}}for(let e=0;e<8;e++){let t=e%2?1:-1,i=.06+r()*.24,a=ab(tb,i);db(n,t*(.06+r()*.06),a.y-a.bot+.02,i,t*.35,.25,.07+r()*.07,.012,{hang:1,back:.3,phase:r()*W})}for(let e of[-1,1]){for(let t=0;t<5;t++){let i=.16+t*.035;db(n,e*.205,.03-t*.012,i,e,-.1,.13+r()*.11,.02,{hang:.95,back:.18,curl:.3,phase:r()*W})}for(let t=0;t<3;t++)db(n,e*.155,.02,-.34-t*.05,e*.9,-.35,.12+r()*.08,.018,{hang:.9,back:.3,phase:r()*W})}this.bodyHairGroup=new pi,this.bodyHairGroup.add(this._mesh(ob(n),e.hair,`bodyHair`)),this.bodyRig.add(this.bodyHairGroup)}_buildNeckHead(){let e=this.materials;this.neckRig=new pi,this.neckRig.position.set(0,.05,.42),this.bodyRig.add(this.neckRig),this.neckRig.add(this._mesh(lb(nb,18,3,{vScale:1.6}),e.skin,`neck`));let t=[];for(let e=0;e<6;e++){let n=.04+e*.065,r=ab(nb,n);t.push(sb([0,r.y+r.top-.004,n],[.022,.028,.03],7))}this.neckRig.add(this._mesh(ob(t),e.skin,`neckKnobs`));let n=[],r=Y(5521);for(let e=0;e<9;e++){let t=.03+e*.043,i=ab(nb,t);for(let[a,o]of[[.025,1],[.06,.86],[.085,.66]])for(let s of[-1,1]){let c=(.17+.11*Math.sin(e/8*Math.PI))*o*(.8+r()*.4),l=i.y+i.top*Math.sqrt(Math.max(.05,1-(a/(i.rx*1.2))**2))-.004;db(n,s*a,l,t,s*(.9+r()*.2),-.15,c,.019*o+.004,{hang:.95,back:.22,curl:.3,phase:r()*W})}}for(let e=0;e<5;e++){let t=e%2?1:-1;db(n,t*.035,-.075,.08+e*.055,t*.3,.15,.1+r()*.08,.014,{hang:1,back:.28,phase:r()*W})}this.neckRig.add(this._mesh(ob(n),e.hair,`neckHair`)),this.headRig=new pi,this.headRig.position.set(0,.02,.4),this.neckRig.add(this.headRig);let i=[lb(rb,22,3,{vScale:1.8})];for(let e of[-1,1]){i.push(sb([e*.058,.06,.08],[.047,.02,.048],10,[.18,0,e*-.26]));let t=new pl([new z(e*.088,-.014,.035),new z(e*.102,0,.075),new z(e*.082,.002,.112)]);i.push(new eu(t,8,.016,6,!1)),i.push(sb([e*.082,-.034,.03],[.032,.055,.08],10,[-.2,0,e*.08])),i.push(sb([e*.044,-.036,.3],[.01,.02,.095],8,[-.15,0,0]))}this.headRig.add(this._mesh(ob(i),e.skin,`headSkin`)),this.headRig.add(this._mesh(sb([0,-.012,.429],[.026,.018,.016],12),e.nose,`nose`));let a=[];for(let e of[-1,1])a.push(sb([e*.012,-.011,.442],[.006,.007,.004],7));this.headRig.add(this._mesh(ob(a),e.pupil,`nostrils`)),this.eyeRigs=[];for(let t of[-1,1]){let n=new pi;n.position.set(t*.068,.022,.126),n.rotation.y=t*.38,n.add(this._mesh(sb([0,0,-.01],[.034,.032,.018],10),e.socket,`socket`)),n.add(this._mesh(sb([0,0,0],[.025,.025,.024],14),e.sclera,`sclera`));let r=this._mesh(new Tl(.017,14,10),e.iris,`iris`);r.position.set(0,0,.021),r.scale.set(1,1,.4),n.add(r);let i=this._mesh(new Tl(.0082,10,8),e.pupil,`pupil`);i.position.set(0,0,.0268),i.scale.set(.62,1,.3),n.add(i),n.add(this._mesh(sb([0,.0195,.009],[.03,.008,.018],10),e.skin,`lidU`)),n.add(this._mesh(sb([0,-.0205,.008],[.029,.007,.016],10),e.skin,`lidL`)),this.headRig.add(n),this.eyeRigs.push(n)}this.earRigs=[];for(let t of[-1,1]){let n=new pi;n.position.set(t*.072,.07,-.035),n.rotation.order=`YXZ`,n.rotation.set(-2.05,t*.42,t*-.22);let r=t<0?.155:.122,i=lb([{z:0,y:0,rx:.016,top:.052,bot:.052},{z:.04,y:0,rx:.013,top:.046,bot:.04},{z:.09,y:0,rx:.009,top:.026,bot:.022},{z:r*.98,y:0,rx:.004,top:.008,bot:.006},{z:r,y:0,rx:.002,top:.003,bot:.003}],8,2,{});n.add(this._mesh(i,e.skin,`ear`)),n.add(this._mesh(sb([0,.004,.045],[.012,.03,.055],8),e.innerEar,`innerEar`)),this.headRig.add(n),this.earRigs.push(n)}this.headRig.add(this._mesh(sb([0,-.04,.255],[.048,.015,.165],12),e.gum,`upperGum`));let o=[];for(let e=0;e<6;e++){let t=(e-2.5)/2.5;fb(o,t*.0285,-.043,.408-Math.abs(t)*.02,t*.18,-1,.04,.022+(e===0||e===5?.004:0),.0052,-t*.002,0,-.006,5)}for(let e of[-1,1])fb(o,e*.04,-.041,.352,e*.12,-1,.02,.078,.0125,-e*.008,0,-.018,6);let s=[[.046,.312,.04,.0095],[.052,.268,.037,.0105],[.055,.224,.032,.0105],[.055,.182,.026,.01],[.052,.146,.02,.009]];for(let e of[-1,1])for(let t=0;t<s.length;t++){let[n,r,i,a]=s[t],c=e>0&&t===2?.55:1;fb(o,e*n,-.04,r,e*.26,-1,-.06,i*c,a,-e*.004,0,-.008,5)}this.headRig.add(this._mesh(ob(o),e.teeth,`upperTeeth`));let c=ob([sb([0,-.055,.08],[.052,.07,.11],10),sb([0,-.058,.2],[.036,.03,.12],10)]);this.headRig.add(this._mesh(c,e.mouth,`throat`)),this.jawRig=new pi,this.jawRig.position.set(0,-.022,.005),this.headRig.add(this.jawRig);let l=[lb(ib,18,3,{vScale:1.6})];for(let e of[-1,1]){let t=[new z(e*.066,-.02,-.03),new z(e*.068,-.05,.035),new z(e*.058,-.06,.12),new z(e*.044,-.064,.22),new z(e*.028,-.062,.32)];l.push(new eu(new pl(t),10,.013,6,!1))}l.push(sb([0,-.058,.345],[.028,.018,.03],9)),this.jawRig.add(this._mesh(ob(l),e.skin,`jawSkin`)),this.jawRig.add(this._mesh(sb([0,-.036,.16],[.048,.013,.18],12),e.gum,`lowerGum`)),this.jawRig.add(this._mesh(sb([0,-.04,.1],[.044,.015,.14],10),e.mouth,`jawCavity`));let u=[];for(let e=0;e<6;e++){let t=(e-2.5)/2.5;fb(u,t*.0245,-.034,.342-Math.abs(t)*.018,t*.16,1,.04,.018+(e===0||e===5?.003:0),.0046,-t*.002,0,-.004,5)}for(let e of[-1,1])fb(u,e*.033,-.033,.33,e*.1,1,.1,.064,.011,e*.002,0,-.012,6);let d=[[.04,.262,.032,.009],[.046,.22,.03,.01],[.05,.178,.026,.01],[.05,.136,.021,.009],[.047,.1,.016,.008]];for(let e of[-1,1])for(let t=0;t<d.length;t++){let[n,r,i,a]=d[t];fb(u,e*n,-.034,r,e*.2,1,-.05,i,a,-e*.004,0,.006,5)}this.jawRig.add(this._mesh(ob(u),e.teeth,`lowerTeeth`)),this.tongueRig=new pi,this.tongueRig.position.set(0,-.041,.06),this.jawRig.add(this.tongueRig);let f=lb([{z:0,y:0,rx:.02,top:.01,bot:.01},{z:.06,y:.004,rx:.026,top:.012,bot:.01},{z:.13,y:.006,rx:.025,top:.011,bot:.009},{z:.2,y:.006,rx:.019,top:.009,bot:.007},{z:.25,y:.004,rx:.009,top:.006,bot:.004}],10,2,{});this.tongueRig.add(this._mesh(f,e.tongue,`tongue`)),this.saliva=[];let p=new rl(.0022,.0034,1,5,1,!0);for(let e of[{u:[.034,-.046,.3],l:[.03,-.04,.29]},{u:[-.026,-.046,.335],l:[-.022,-.04,.31]},{u:[.046,-.044,.24],l:[.041,-.038,.235]},{u:[-.048,-.044,.22],l:[-.042,-.038,.21]}]){let t=new V(p,this.salivaMat);t.visible=!1,t.frustumCulled=!1,t.renderOrder=4,this.headRig.add(t),this.saliva.push({mesh:t,u:new z(...e.u),l:new z(...e.l)})}let m=[],h=Y(3341);for(let e=0;e<10;e++){let t=e/9,n=K(.09,-.1,t),r=ab(rb,n),i=(e%2?1:-1)*(.012+h()*.022),a=.085+.085*Math.sin(t*Math.PI)+h()*.03;db(m,i,r.y+r.top+.002,n,i*8,-.9,a,.014,{hang:.28,back:1.05,curl:.1,phase:h()*W,wave:.05})}for(let e of[-1,1]){for(let t=0;t<5;t++){let n=.05-t*.032,r=.13+h()*.12;db(m,e*(.082+h()*.012),.012-t*.008,n,e,-.35,r,.018,{hang:.95,back:.35,curl:.25,phase:h()*W})}db(m,e*.055,-.045,-.06,e*.7,-.5,.16,.017,{hang:.95,back:.3,phase:h()*W})}for(let e=0;e<4;e++){let t=e%2?1:-1;db(m,t*(.02+e*.01),-.065,-.02-e*.01,t*.4,.1,.12+h()*.07,.014,{hang:1,back:.25,phase:h()*W})}this.headHairGroup=new pi,this.headHairGroup.add(this._mesh(ob(m),e.hair,`headHair`)),this.headRig.add(this.headHairGroup)}_buildTail(){let e=this.materials;this.tailRig=new pi,this.tailRig.position.set(0,.055,-.49),this.bodyRig.add(this.tailRig);let t=(e,t,n)=>{let r=[];for(let i=0;i<=6;i++){let a=i/6,o=K(t,n,a**.8);r.push({z:a*e,y:0,rx:o,top:o,bot:o})}let i=lb(r,9,2,{vScale:1.5});return i.rotateY(Math.PI),i};this.tailA=new pi,this.tailRig.add(this.tailA),this.tailA.add(this._mesh(t(.3,.048,.032),e.skin,`tailA`));let n=Y(7719),r=[];for(let e=0;e<9;e++){let t=-.04-e*.028,i=n()*W,a=K(.048,.032,-t/.3);db(r,Math.cos(i)*a*.6,Math.sin(i)*a*.6+.01,t,Math.cos(i),Math.sin(i)-.25,.1+n()*.08,.013,{hang:.85+n()*.2,back:.45,phase:n()*W})}this.tailA.add(this._mesh(ob(r),e.hair,`tailHairA`)),this.tailB=new pi,this.tailB.position.set(0,0,-.3),this.tailA.add(this.tailB),this.tailB.add(this._mesh(t(.32,.032,.008),e.skin,`tailB`));let i=[];for(let e=0;e<16;e++){let e=-.02-n()*.28,t=n()*W,r=K(.03,.01,-e/.32),a=.13+n()*.16*(.4+-e/.32);db(i,Math.cos(t)*r,Math.sin(t)*r+.005,e,Math.cos(t),Math.sin(t),a,.013+n()*.004,{hang:.8+n()*.2,back:.5+n()*.3,curl:.1,wave:.06,phase:n()*W})}this.tailB.add(this._mesh(ob(i),e.hair,`tailHairB`))}_buildLimbs(){let e=this.materials;this.limbs={};for(let t of[{key:`FL`,front:!0,side:-1},{key:`FR`,front:!0,side:1},{key:`BL`,front:!1,side:-1},{key:`BR`,front:!1,side:1}]){let n=t.side,r={def:t};if(t.front){r.anchor=new z(n*.165,-.215,.225),r.L1=.32,r.L2=.42,r.upper=this._mesh(pb(r.L1,.08,.064,.05,{bow:.01}),e.skin,`bone-${t.key}-u`),r.lower=this._mesh(pb(r.L2,.054,.045,.03,{bow:-.012}),e.skin,`bone-${t.key}-l`),r.joint=this._mesh(new Tl(.05,12,9),e.skin,`joint-${t.key}`);let i=[];for(let e=0;e<4;e++)db(i,(e-1.5)*.012,.02,-.036,(e-1.5)*.2,-.8,.12+e%2*.04,.016,{hang:.95,back:0,curl:.05,phase:e*1.7,flip:-1});r.lower.add(this._mesh(ob(i),e.hair,`hair-${t.key}`));let a=hb();r.pawRig=new pi,r.pawRig.add(this._mesh(ob([a.skin,sb([0,0,-.004],[.036,.036,.042],10)]),e.skin,`paw-${t.key}`)),r.pawRig.add(this._mesh(a.claws,e.claw,`claws-${t.key}`))}else{r.anchor=new z(n*.148,-.055,-.405),r.L1=.39,r.L2=.38,r.hockY=.306,r.upper=this._mesh(pb(r.L1,.105,.1,.058,{bulge:.04,bow:.015}),e.skin,`bone-${t.key}-u`),r.lower=this._mesh(pb(r.L2,.062,.046,.032,{bow:.02}),e.skin,`bone-${t.key}-l`),r.joint=this._mesh(new Tl(.06,12,9),e.skin,`joint-${t.key}`);let i=[];for(let e=0;e<5;e++)db(i,n*.02*(e-2),.02,-.032,n*.2*(e-2),-.9,.12+e%3*.03,.015,{hang:.9,back:0,phase:e*1.3,flip:-1});r.lower.add(this._mesh(ob(i),e.hair,`hair-${t.key}`));let a=hb(),o=new z(0,-.228,.115),s=[];s.push(mb(new z(0,0,0),o,.038,.032,.027)),s.push(sb([0,-.004,-.008],[.044,.055,.05],10));let c=a.skin.clone();c.translate(o.x,o.y,o.z);let l=a.claws.clone();l.translate(o.x,o.y,o.z),s.push(c),s.push(sb([o.x,o.y,o.z-.004],[.034,.036,.042],9)),r.pawRig=new pi,r.pawRig.add(this._mesh(ob(s),e.skin,`hindpaw-${t.key}`)),r.pawRig.add(this._mesh(l,e.claw,`claws-${t.key}`));let u=[];db(u,0,.01,-.02,0,-.8,.15,.017,{hang:.9,back:-.25,phase:1}),db(u,n*.025,0,-.015,n*.6,-.7,.12,.015,{hang:.9,back:-.3,phase:2}),r.pawRig.add(this._mesh(ob(u),e.hair,`hockhair-${t.key}`))}this.root.add(r.upper,r.lower,r.joint,r.pawRig),this.limbs[t.key]=r}}_buildShadow(){let e=document.createElement(`canvas`);e.width=e.height=128;let t=e.getContext(`2d`),n=t.createRadialGradient(64,64,4,64,64,62);n.addColorStop(0,`rgba(0,0,0,0.78)`),n.addColorStop(.5,`rgba(0,0,0,0.48)`),n.addColorStop(1,`rgba(0,0,0,0)`),t.fillStyle=n,t.fillRect(0,0,128,128);let r=new Ss({map:new wc(e),transparent:!0,opacity:.8,depthWrite:!1,color:0});r.polygonOffset=!0,r.polygonOffsetFactor=-1;let i=new wl(1.55,2.9);i.rotateX(-Math.PI/2);let a=new V(i,r);a.position.set(0,.012,.06),a.renderOrder=1,a.name=`houndShadow`,this.root.add(a),this.shadow=a}headWorld(e=new z){return this.root.updateMatrixWorld(!0),e.set(0,0,.3).applyMatrix4(this.headRig.matrixWorld)}update(e,t,n={}){this.time=t;let r=this.cur,i=n.speed??0,a=G(i/.5,0,1),o=G(.22+i*.085,.22,.52);if(i>.03){let t=i*Math.PI/(2*o);this.phase+=t*e}let s=this.phase,c=!!n.direct,l=(t,n,i)=>{r[t]=c?n:C1(r[t],n,i,e)};l(`rear`,n.rear??0,6.5),l(`jaw`,n.jaw??.18,9),l(`headYaw`,n.headYaw??0,5),l(`headPitch`,n.headPitch??.12,6),l(`lunge`,n.lunge??0,8);let u=r.rear,d=r.lunge,f=Math.floor(t*1.7+this.seed),p=Math.sin(f*12.9898+this.seed*78.233)*43758.5453%1,m=p>.82?(p-.905)*5:0;this.twitch=C1(this.twitch,m,22,e);let h=o*a,g=(1-a)*(1-u),_=Math.sin(s*2)*.028*a+Math.sin(t*1.7)*.006-.075*g,v=-.035-.7*u+.06*d*(1-.4*u)+Math.sin(s*2+.4)*.022*a,y=Math.sin(s)*.04*a+Math.sin(t*.8)*.006*(1-a)+Math.sin(t*2.4)*.012*u,b=Math.sin(s)*.06*a,x=this.bodyRig;x.position.set(0,m6+_-.095*u,h6-.1*u+.1*d),x.rotation.set(v,b,y),x.updateMatrix(),T6.setFromEuler(x.rotation);let S=x.position,C=this.neckRig;C.position.set(0,.05+.02*u,.42+.1*d),C.rotation.set(-v*.62+.16*g+.05*Math.sin(t*1.4)*(1-a),r.headYaw*.55+Math.sin(s)*.06*a+this.twitch*.25,y*.35),this.headRig.rotation.set(r.headPitch-v*.38+this.twitch*.18+.02*Math.sin(t*1.9),r.headYaw*.45+this.twitch*.6,Math.sin(s+.8)*.05*a+this.twitch*.35-y*.2);let w=u>.35?Math.sin(t*39)*.018*u:0,T=.05+r.jaw*.66+w;this.jawRig.rotation.x=T,this.jawRig.rotation.z=Math.sin(t*2.1)*.018*u,this.tongueRig.rotation.set(.15+.22*Math.sin(t*2.7)*r.jaw,Math.sin(t*2.2+1)*.18*r.jaw,.08*Math.sin(t*3.9));let E=1+.1*u;for(let e of this.eyeRigs)e.scale.setScalar(E);this.materials.iris.emissiveIntensity=1.5+.8*u+.08*Math.sin(t*9)*u;for(let e=0;e<2;e++){let t=e===0?-1:1,n=this.earRigs[e];n.rotation.x=-2.05-.5*u+this.twitch*.35,n.rotation.y=t*(.42+.16*u),n.rotation.z=t*(-.22-.08*u)}let D=Math.cos(T),O=Math.sin(T);for(let e of this.saliva){let t=-.022+e.l.y*D-e.l.z*O,n=.005+e.l.y*O+e.l.z*D;C6.set(e.u.x-e.l.x,e.u.y-t,e.u.z-n);let i=C6.length(),a=r.jaw>.28&&i>.02;e.mesh.visible=a,a&&(e.mesh.position.set((e.u.x+e.l.x)*.5,(e.u.y+t)*.5,(e.u.z+n)*.5),e.mesh.quaternion.setFromUnitVectors(p6,C6.multiplyScalar(1/i)),e.mesh.scale.set(1,i,1))}this.bodyHairGroup.rotation.x=.025*Math.sin(t*1.5)-.03*a+.03*u,this.headHairGroup.rotation.x=.03*Math.sin(t*1.8+.6)+.05*u,this.tailRig.rotation.x=-.5+.35*u+Math.sin(s)*.08*a+Math.sin(t*1.3)*.04,this.tailRig.rotation.y=Math.sin(t*1.7)*.2+Math.sin(s)*.14*a,this.tailB.rotation.x=-.22+.18*Math.sin(t*1.5-.9)+.2*u,this.tailB.rotation.y=Math.sin(t*1.7-.8)*.28;for(let e of[`FL`,`FR`,`BL`,`BR`]){let n=this.limbs[e],r=n.def,i=r.side;_6.copy(n.anchor).applyQuaternion(T6).add(S);let o,c,l,d=0,f=i*.07;if(r.front){let e=s+(i>0?Math.PI:0),n=Math.cos(e)*h*(1-.25*u),r=Math.max(0,-Math.sin(e))*.15*a,p=r/.15,m=i*.165,g=g6+r,_=.4+n,v=p*.55+.05*Math.sin(e)*a;if(u>.001){let n=t*3.1+(i>0?1.4:0),r=i*(.245+.055*Math.sin(t*2.3+i*.8)),s=.66+.11*Math.sin(n)+.05*u,d=.34+.11*Math.sin(n*.63+.7)+.1*Math.sin(e)*a;o=K(m,r,u),c=K(g,s,u),l=K(_,d,u),v=K(v,.85+.18*Math.sin(n-.6),u),f=K(f,i*(.12+.1*u),u)}else o=m,c=g,l=_;d=v}else{let e=s+(i<0?Math.PI:0),t=Math.cos(e)*h*.95*(1-.3*u),r=Math.max(0,-Math.sin(e))*.14*a*(1-.7*u),f=r/.14;o=i*(.152+.025*u),l=-.505+.04*u+t,c=n.hockY+r,d=.55*f}v6.set(o,c,l).sub(_6);let p=v6.length(),m=n.L1,g=n.L2,_=m+g-.015,v=Math.abs(m-g)+.04;p<1e-4&&(v6.set(0,-1,0),p=1e-4),v6.multiplyScalar(1/p);let y=G(p,v,_),b=(m*m-g*g+y*y)/(2*y),x=Math.sqrt(Math.max(0,m*m-b*b));r.front?y6.set(i*.62,K(.18,-.55,u),K(-.95,-.55,u)):y6.set(i*.4,.28,1),b6.copy(y6).sub(C6.copy(v6).multiplyScalar(y6.dot(v6))),b6.lengthSq()<1e-6&&b6.set(i,.3,-.2),b6.normalize(),x6.copy(_6).addScaledVector(v6,b).addScaledVector(b6,x),S6.copy(_6).addScaledVector(v6,y),C6.copy(x6).sub(_6).normalize(),E6.setFromUnitVectors(p6,C6),n.upper.position.copy(_6),n.upper.quaternion.copy(E6),w6.copy(S6).sub(x6).normalize(),eb.setFromUnitVectors(p6,w6),n.lower.position.copy(x6),n.lower.quaternion.copy(eb),n.joint.position.copy(x6),n.pawRig.position.copy(S6),n.pawRig.rotation.set(d,f,0)}}},_b=.42;new z(0,1,0);function vb(e,t){return{x:Math.floor(e/4),z:Math.floor(t/4)}}function yb(e,t){return{x:(e+.5)*4,z:(t+.5)*4}}var bb=class{constructor({scene:e,world:t,layout:n,textures:r,onEvent:i=()=>{}}){this.scene=e,this.world=t,this.layout=n,this.onEvent=i,this.rng=Y((n.seed^0x48f1a3c7)>>>0),this.model=new gb(r),this.root=this.model.root,e.add(this.root),this.state=`dormant`,this.x=0,this.z=0,this.yaw=0,this.speed=0,this.waypoints=[],this.repathTimer=0,this.idleTimer=0,this.lostTimer=0,this.investigateTimer=0,this.growlTimer=0,this.stepAccum=0,this.gaze=0,this.gazeHold=0,this.gazeImmune=0,this.gazing=!1,this.seesPlayer=!1,this.los=!1,this.lastKnown=null,this.retreatTimer=0,this.retreatPicked=!1,this.attackTimer=0,this.attackEmitted=!1,this.finalChase=!1,this.activated=!1,this.lastNoise=null,this.debugLabel=`dormant`,this._head=new z,this._tmp={x:0,z:0},this._chaseTime=0,this._orbitAngle=0,this._wedgeTime=0,this._directBlocked=0}get active(){return this.state!==`dormant`}get isAttacking(){return this.state===`attack`}get isChasing(){return this.state===`chase`}cell(){return vb(this.x,this.z)}headPosition(e=new z){if(this.model&&typeof this.model.headWorld==`function`)return this.model.headWorld(e);let t=this.model.cur.rear,n=1.02+.32*t;return e.set(this.x+Math.sin(this.yaw)*n,1.12+.98*t,this.z+Math.cos(this.yaw)*n)}_findPath(e,t,n,r){let i=this.layout;if(i.cellType(n,r)===`manila`)return null;let a=(e,t)=>`${e},${t}`,o=a(e,t),s=a(n,r);if(o===s)return[{x:e,z:t}];let c=Math.min(e,n)-14,l=Math.max(e,n)+14,u=Math.min(t,r)-14,d=Math.max(t,r)+14,f=[{x:e,z:t,g:0,f:Math.abs(n-e)+Math.abs(r-t)}],p=new Map([[o,0]]),m=new Map,h=new Set,g=0;for(;f.length&&g<2200;){let e=0;for(let t=1;t<f.length;t++)f[t].f<f[e].f&&(e=t);let t=f.splice(e,1)[0],o=a(t.x,t.z);if(!h.has(o)){if(h.add(o),g++,o===s){let e=[{x:t.x,z:t.z}],n=o,r=m.get(n);for(;r;)e.push({x:r.x,z:r.z}),n=a(r.x,r.z),r=m.get(n);return e.reverse(),e}for(let e=0;e<4;e++){let[o,s]=Ev[e],g=t.x+o,_=t.z+s;if(g<c||g>l||_<u||_>d||i.cellType(g,_)===`manila`)continue;let v=ty(t.x,t.z,e);if(!i.isOpenEdge(v.kind,v.k,v.i))continue;let y=a(g,_);if(h.has(y))continue;let b=t.g+1;if(b<(p.get(y)??1/0)){p.set(y,b),m.set(y,{x:t.x,z:t.z});let e=b+Math.abs(n-g)+Math.abs(r-_);f.push({x:g,z:_,g:b,f:e})}}}}return null}_setWaypointsFromPath(e,t=null,n=0){if(!e||e.length===0)return this.waypoints=[],!1;let r=e;n>0&&(r=e.slice(0,Math.max(1,e.length-n)));let i=[];for(let e=1;e<r.length;e++)i.push(yb(r[e].x,r[e].z));if(t){let e=i[i.length-1];(!e||Math.hypot(e.x-t.x,e.z-t.z)>.7)&&i.push({x:t.x,z:t.z})}for(;i.length&&Math.hypot(i[0].x-this.x,i[0].z-this.z)<.35;)i.shift();return this.waypoints=i,!0}_pathExists(e,t,n,r){return!!this._findPath(e,t,n,r)}_chooseSpawnCell(e,t=5,n=7){let r=vb(e.x,e.z);for(let i=0;i<90;i++){let i=Math.floor(this.rng()*(n*2+1))-n,a=Math.floor(this.rng()*(n*2+1))-n,o=Math.abs(i)+Math.abs(a);if(o<t||o>n)continue;let s=r.x+i,c=r.z+a,l=this.layout.cellType(s,c);if(l===`manila`||l===`red`||l===`exit`)continue;let u=yb(s,c);if(!this.world.hasLOS(u.x,u.z,e.x,e.z,!0)&&this._pathExists(s,c,r.x,r.z))return{cx:s,cz:c}}for(let e=0;e<80;e++){let e=Math.floor(this.rng()*15)-7,t=Math.floor(this.rng()*15)-7;if(e===0&&t===0)continue;let n=r.x+e,i=r.z+t,a=this.layout.cellType(n,i);if(a!==`manila`&&a!==`red`&&a!==`exit`&&this._pathExists(n,i,r.x,r.z))return{cx:n,cz:i}}return null}activate(e){if(this.activated)return;let t=this._chooseSpawnCell(e);if(!t)return;let n=yb(t.cx,t.cz);this.x=n.x,this.z=n.z,this.yaw=Math.atan2(e.x-this.x,e.z-this.z),this.activated=!0,this.root.visible=!0,this.state=`stalk`,this.speed=0,this.waypoints=[],this.repathTimer=0,this.gaze=0,this.gazeImmune=0,this.finalChase=!1,this.idleTimer=0,this.model.cur.rear=0,this.model.cur.jaw=.2,this.onEvent(`howl`,{x:this.x,z:this.z,reason:`spawn`})}deactivate(){this.state=`dormant`,this.activated=!1,this.root.visible=!1,this.speed=0,this.waypoints=[],this.gaze=0,this.attackTimer=0,this.finalChase=!1}resetForRetry(e,t){this.deactivate(),t&&(this.activated=!1)}triggerFinalChase(e){let t=this.activated&&this.state!==`dormant`;this.attackTimer=0,this.attackEmitted=!1,this._directBlocked=0,this._wedgeTime=0,this.activated||(this.activated=!0,this.root.visible=!0,this.model.cur.rear=0,this.model.cur.jaw=.5);let n=Math.hypot(e.x-this.x,e.z-this.z);if(!t||n>26||n<4.5){let e=this.layout.route,t=Math.max(0,e.length-9),n=yb(e[t].x,e[t].z);this.x=n.x,this.z=n.z}this.yaw=Math.atan2(e.x-this.x,e.z-this.z),this.state=`chase`,this.finalChase=!0,this.lastKnown={x:e.x,z:e.z},this.waypoints=[],this.repathTimer=0,this.lostTimer=0,this.gaze=0,this.gazeImmune=0,this._chaseTime=0,this.onEvent(`finalHowl`,{x:this.x,z:this.z})}_enterChase(e,t=`sight`){this.state!==`chase`&&(this.state=`chase`,this.waypoints=[],this.repathTimer=0,this.lostTimer=0,this.gazeHold=0,this._chaseTime=0,this.lastKnown={x:e.x,z:e.z},this.rearTarget=.08,this.onEvent(`shriek`,{x:this.x,z:this.z,reason:t}))}_enterEyeLock(){this.state!==`eyelock`&&(this.state=`eyelock`,this.waypoints=[],this.gazeHold=0,this.speed=C1(this.speed,0,8,.016),this.onEvent(`snarl`,{x:this.x,z:this.z}))}_startAttack(){this.state!==`attack`&&(this.state=`attack`,this.attackTimer=0,this.attackEmitted=!1,this.waypoints=[],this.speed=0,this._directBlocked=0,this._wedgeTime=0,this.onEvent(`attack`,{x:this.x,z:this.z}))}_startRetreat(e,t=6.5,n=!0){this.state=`retreat`,this.retreatTimer=t,this.retreatPicked=!1,this.waypoints=[],this.repathTimer=0,this.idleTimer=0,this.gaze=0,this.gazeHold=0,this.gazeImmune=t+4,this._retreatPlayer={x:e.x,z:e.z},n&&this.onEvent(`howl`,{x:this.x,z:this.z,reason:`retreat`})}_pickRetreatGoal(e){let t=vb(this.x,this.z),n=vb(e.x,e.z);for(let e=0;e<60;e++){let e=this.rng()*W,r=6+Math.floor(this.rng()*4),i=Math.round(n.x+Math.cos(e)*r),a=Math.round(n.z+Math.sin(e)*r),o=this.layout.cellType(i,a);if(o===`manila`||o===`red`||o===`exit`)continue;let s=this._findPath(t.x,t.z,i,a);if(!(!s||s.length<2))return this._setWaypointsFromPath(s),this.retreatGoal={x:i,z:a},this.retreatPicked=!0,!0}return!1}_pickRoamTarget(e){let t=vb(this.x,this.z),n=vb(e.x,e.z);for(let e=0;e<35;e++){let e=this.rng()*W,r=2+this.rng()*3.2,i=Math.round(n.x+Math.cos(e)*r),a=Math.round(n.z+Math.sin(e)*r);if(i===n.x&&a===n.z)continue;let o=this.layout.cellType(i,a);if(o===`manila`||o===`red`||o===`exit`)continue;let s=this._findPath(t.x,t.z,i,a);if(!(!s||s.length<2))return this._setWaypointsFromPath(s),!0}return!1}onNoise(e,t,n,r){if(!this.activated||this.state===`dormant`||this.state===`retreat`||this.state===`eyelock`||this.state===`attack`)return;let i=1.4+n*16.5;Math.hypot(e-this.x,t-this.z)>i||(this.lastKnown={x:e,z:t},this.lastNoise={x:e,z:t,loudness:n,t:performance.now()},this.state===`stalk`?(this.state=`investigate`,this.repathTimer=0,this.investigateTimer=0,this.waypoints=[],this.onEvent(`growl`,{x:this.x,z:this.z,soft:!0})):this.state===`investigate`&&(this.repathTimer=0,this.investigateTimer=0))}_moveToward(e,t,n,r,i=!1){let a=t.x-this.x,o=t.z-this.z,s=Math.hypot(a,o),c=0,l=0,u;s>.05&&(c=a/s,l=o/s),this.speed=C1(this.speed,n,3.6,e),s<.05&&(this.speed=C1(this.speed,0,8,e)),u=r?Math.atan2(r.x-this.x,r.z-this.z):Math.atan2(c,l),this.yaw=T1(this.yaw,u,7.5,e);let d=this.speed*e;if(s>.02&&d>0){let t=Math.min(d,s+.02),n=this.x+c*t,r=this.z+l*t,a=this._tmp;a.x=n,a.z=r,this.world.resolveCircle(a,_b);let o=Math.hypot(a.x-this.x,a.z-this.z);this.x=a.x,this.z=a.z,this.stepAccum+=o,this.stepAccum>1.12&&(this.stepAccum=0,this.onEvent(`step`,{x:this.x,z:this.z,speed:this.speed})),i&&d>.01&&o<t*.3&&this.speed>1?(this.repathTimer=0,this._wedgeTime+=e,this._wedgeTime>.28&&(this._wedgeTime=0,this._directBlocked=.9,this.waypoints=[])):i&&(this._wedgeTime=0)}else i&&(this._wedgeTime=0)}_advanceWaypoint(){for(;this.waypoints.length;){let e=this.waypoints[0];if(Math.hypot(e.x-this.x,e.z-this.z)<.42)this.waypoints.shift();else{if(this.waypoints.length>1){let e=this.waypoints[1];if(this.world.hasLOS(this.x,this.z,e.x,e.z,!0)){this.waypoints.shift();continue}}break}}return this.waypoints[0]||null}_pickGrowl(e,t){if(this.growlTimer-=e,this.growlTimer<=0){let[e,n]={stalk:[3.4,5.6],investigate:[2.4,3.8],chase:[1.7,2.6],eyelock:[.55,.9],retreat:[2.8,4.2]}[t]||[3,5];this.growlTimer=e+this.rng()*(n-e),this.onEvent(`growl`,{x:this.x,z:this.z,state:t})}}update(e,t,n){if(this.state===`dormant`){this.root.visible=!1,this.debugLabel=`dormant`;return}let r=n.player;this.gazeImmune=Math.max(0,this.gazeImmune-e);let i=r.x-this.x,a=r.z-this.z,o=Math.hypot(i,a);this.distance=o;let s=n.playerZone===`manila`;this.los=!s&&this.world.hasLOS(this.x,this.z,r.x,r.z,!0);let c=o>.001?(Math.sin(this.yaw)*i+Math.cos(this.yaw)*a)/o:1,l=this.state===`stalk`||this.state===`investigate`?18:24;n.crouching&&(l*=.78),n.playerZone===`blackout`&&!n.lightOn&&(l*=.82),this.seesPlayer=this.los&&o<l&&(this.state===`chase`||this.state===`eyelock`||c>.02);let u=!1;if(this.state!==`retreat`&&this.state!==`attack`&&!s&&this.gazeImmune<=0&&o<21){this.headPosition(this._head);let e=this._head.clone().sub(n.cameraPos),t=e.length();if(t>.2){e.multiplyScalar(1/t);let r=e.dot(n.cameraDir),i=this.world.hasLOS(n.cameraPos.x,n.cameraPos.z,this.x,this.z,!0);r>.947&&i&&(u=!0)}}if(this.gazing=u,u){let t=this.state===`chase`?1/1.85:1/1.35;this.gaze=G(this.gaze+e*t,0,1)}else this.gaze=G(this.gaze-e*2.6,0,1);let d=0,f=.18,p=.14,m=0,h=!1;switch(this.state){case`stalk`:{if(s){this._startRetreat(r,7.5,!1);break}if(u&&this.gaze>.2){this._enterEyeLock();break}if(this.seesPlayer){this._enterChase(r,`sight`);break}if(this.repathTimer-=e,this.repathTimer<=0){this.repathTimer=1.55+this.rng()*.5;let e=vb(this.x,this.z),t=vb(r.x,r.z),n=this._findPath(e.x,e.z,t.x,t.z);n&&n.length>3?(this._setWaypointsFromPath(n,null,2),this.idleTimer=0):(this.idleTimer>1.8||!n)&&(this._pickRoamTarget(r),this.idleTimer=0)}let t=this._advanceWaypoint();t?(this.idleTimer=0,this._moveToward(e,t,1.52,null,!1)):(this.idleTimer+=e,this.speed=C1(this.speed,0,7,e),this.los&&(this.yaw=T1(this.yaw,Math.atan2(i,a),1.8,e))),d=0,f=.24+(this.los?.06:0),p=.26,this._pickGrowl(e,`stalk`);break}case`investigate`:{if(s){this._startRetreat(r,7.5,!1);break}if(u&&this.gaze>.2){this._enterEyeLock();break}if(this.seesPlayer){this._enterChase(r,`noise`);break}this.repathTimer-=e;let t=this.lastKnown||r;if(this.repathTimer<=0){this.repathTimer=.8+this.rng()*.35;let e=vb(this.x,this.z),n=vb(t.x,t.z),r=this._findPath(e.x,e.z,n.x,n.z);r&&this._setWaypointsFromPath(r,{x:t.x,z:t.z})}let n=this._advanceWaypoint();n?(this.investigateTimer=0,this._moveToward(e,n,2.35,null,!1)):(this.speed=C1(this.speed,0,8,e),this.investigateTimer+=e,this.investigateTimer>2.7?(this.state=`stalk`,this.repathTimer=0,this.idleTimer=2,this.waypoints=[]):this.los&&(this.yaw=T1(this.yaw,Math.atan2(i,a),4.5,e))),d=.05,f=.42,p=.16,this._pickGrowl(e,`investigate`);break}case`chase`:if(s){this._startRetreat(r,7.5,!0);break}if(this._chaseTime+=e,this.los?(this.lostTimer=0,this.lastKnown={x:r.x,z:r.z}):this.lostTimer+=e,u&&this.gaze>.2&&this.gazeImmune<=0){this._enterEyeLock();break}if(this.los&&o<1.95){this._startAttack();break}if(this._directBlocked=Math.max(0,this._directBlocked-e),this.los&&o<18&&this._directBlocked<=0)this.waypoints=[],this._moveToward(e,{x:r.x,z:r.z},4.05,{x:r.x,z:r.z},!0),h=!0;else{this.repathTimer-=e;let t=this.lastKnown||r;if(this.repathTimer<=0){this.repathTimer=.42;let e=vb(this.x,this.z),n=vb(t.x,t.z),r=this._findPath(e.x,e.z,n.x,n.z);r?this._setWaypointsFromPath(r,t):this.waypoints=[]}let n=this._advanceWaypoint();n?this._moveToward(e,n,4.05,null,!1):(this.speed=C1(this.speed,0,8,e),this.lostTimer>1.8&&(this.state=`investigate`,this.investigateTimer=0,this.repathTimer=0,this.waypoints=[],this.onEvent(`growl`,{x:this.x,z:this.z,state:`search`})))}if(this.lostTimer>6.5){this.state=`investigate`,this.investigateTimer=0,this.repathTimer=0,this.waypoints=[];break}d=.1,f=.74,p=0,this._pickGrowl(e,`chase`);break;case`eyelock`:if(s){this._startRetreat(r,7,!1);break}if(h=!0,this.yaw=T1(this.yaw,Math.atan2(i,a),10,e),this.speed=C1(this.speed,0,10,e),this.los&&o<1.62){this._startAttack();break}if(!u||!this.los){if(this.gazeHold+=e,this.gazeHold>.48||this.gaze<=.015){this.los||o<14?(this.state=`chase`,this.repathTimer=0,this.waypoints=[],this.lostTimer=0,this.lastKnown={x:r.x,z:r.z},this.gazeHold=0,this.onEvent(`shriek`,{x:this.x,z:this.z,reason:`resume`})):(this.state=`investigate`,this.repathTimer=0,this.investigateTimer=0,this.waypoints=[]);break}}else this.gazeHold=0;if(this.gaze>=1){this._startRetreat(r,6.8+this.rng()*1.4,!0);break}d=1,f=.9+.05*Math.sin(t*20),p=-.06,this._pickGrowl(e,`eyelock`);break;case`retreat`:{this.retreatTimer-=e,this.repathTimer-=e,(!this.retreatPicked||this.waypoints.length===0&&this.repathTimer<=0)&&(!this.retreatPicked||this.repathTimer<=-.2)&&(this._pickRetreatGoal(r),this.repathTimer=1.6);let t=this._advanceWaypoint();t?this._moveToward(e,t,3.25,null,!1):this.speed=C1(this.speed,0,7,e),d=0,f=.22,p=.2,this.retreatTimer<=0&&(s?this._startRetreat(r,6,!1):(this.state=`stalk`,this.repathTimer=0,this.gazeImmune=4.5,this.idleTimer=0,this.waypoints=[]));break}case`attack`:if(h=!0,this.attackTimer+=e,this.yaw=T1(this.yaw,Math.atan2(i,a),14,e),this.speed=0,this.attackEmitted||=!0,s){this._startRetreat(r,6.2,!0);break}if(this.attackTimer>.88){this.attackEmitted=!1,this.attackTimer=0,this.gazeImmune=Math.max(this.gazeImmune,1.2),this.waypoints=[],this.repathTimer=0,this.lostTimer=0,this.lastKnown={x:r.x,z:r.z},this.los&&o<12?this.state=`chase`:(this.state=`investigate`,this.investigateTimer=0);break}f=d=1,p=-.12,m=q(.04,.32,this.attackTimer)*1.15}this.state===`chase`&&this.los&&o<2.8&&(h=!0),h&&this.state!==`attack`&&(this.yaw=T1(this.yaw,Math.atan2(i,a),10,e));let g=this.state===`attack`;this.model.update(e,t,{speed:this.speed,rear:d,jaw:f,headYaw:0,headPitch:p,lunge:g?m:0,attacking:g});let _=g?q(.05,.35,this.attackTimer)*.28:0;this.root.position.set(this.x+Math.sin(this.yaw)*_,0,this.z+Math.cos(this.yaw)*_),this.root.rotation.y=this.yaw,this.root.visible=!0,this.debugLabel=`${this.state} d=${o.toFixed(1)} g=${this.gaze.toFixed(2)}`}},xb=(e,t,n)=>`${e}:${t}:${n}`,Sb=(e,t)=>({x:(e+.5)*4,z:(t+.5)*4}),Cb=(e,t,n)=>e>=n.x0&&e<=n.x1&&t>=n.z0&&t<=n.z1,wb={x0:-10,x1:10,z0:-12,z1:10},Tb={x:11,z:9},Eb={x0:12,x1:13,z0:-2,z1:2},e8={office:{x0:-5,x1:-4,z0:-14,z1:-14},rubber:{x0:0,x1:1,z0:-14,z1:-14},brick:{x0:3,x1:3,z0:-14,z1:-14},infirmary:{x0:5,x1:6,z0:-14,z1:-14},art:{x0:9,x1:10,z0:-14,z1:-14}},t8={office:`Office`,rubber:`Rubber Room`,brick:`Brick Room`,infirmary:`Infirmary`,art:`Painting Room`},n8={welcome:{title:`WELCOME TO LEVEL 1`,tag:`M.E.G. intake note, Aquila Sector`,body:`You came through the wall. Good. This is Level 1, the Habitable Zone.

Endless poured-concrete halls. Puddles that never dry. Strip lights that hum, stutter and die. Crates that appear behind your back. And when the lights die, something in the dark starts looking.

Before anything else: find a green EXIT door. The signs above them stay lit. Behind those doors are the Corridors, and M.E.G. Base Alpha is through them.`,sign:`— M.E.G. intake, L1`},flicker:{title:`FLICKERING — WHEN THE LIGHTS DIE`,tag:`Taped beside a green exit door`,body:`The lights do not fail by accident. When they begin to stutter you have seconds.

Do NOT switch on a light source to walk to the door. If you become the only bright thing in the dark, you will not reach it.

Do not run. Find the green EXIT sign. Get into the Corridors. They go dark too, but the dullers rarely wander there. Find a room and wait until the strip lights come back.`,sign:`— M.E.G. safety briefing, L1`},crates:{title:`CRATES — TAKE WHAT YOU NEED`,tag:`Scrawled on flattened cardboard`,body:`Crates appear all through the Halls. Usually behind your back. Usually after a Flickering event.

Almond Water, food, batteries, tools, dry clothes, medicine. Or junk: car parts, crayons, syringes, burned paper, shoelaces, loose change, hair.

If you stop looking at an unopened crate, it may not be there when you look back. Open it while you can.`,sign:`— wanderer, no name`},duller:{title:`ENTITY — THE DULLERS`,tag:`M.E.G. entity warning`,body:`They come out in the dark. Tall, humanoid shapes that the light refuses to hold. Wanderers call them dullers.

Some are neutral. Most are predators. During a Flickering event they keep to the Halls, and they follow anything bright.

If the lights fail and you are still in the Halls: switch off your camcorder light with F, keep moving, and do not run.`,sign:`— M.E.G. field log, L1`},corridors:{title:`THE CORRIDORS`,tag:`Note left on a steel ledge`,body:`Behind the green EXIT doors the Halls fold into a tight concrete labyrinth. Low ceilings. Pipes. Fewer lights. Green signs on every turn.

Small doors off the Corridors open into quiet rooms. An office. A brick room. A rubber room with one chair. An infirmary. A painting room.

Entities rarely wander the Corridors. Rest here. Read. Then go back out.`,sign:`— M.E.G. intake form 1-C`},alpha:{title:`M.E.G. BASE ALPHA`,tag:`Pinned beside a yellow banner`,body:`You found us. Base Alpha is the Major Exploration Group's foothold in the Aquila Sector of Level 1.

The lamps here stay on. Rest, drink, and take a crate if you need one. When you leave, look for our mark: bright yellow cloth with an eagle.

If you fall, you wake here. When you are ready, follow the Corridors south. The pipes and dials are the way down to Level 2.`,sign:`— M.E.G. Base Alpha, Aquila`},office:{title:`OFFICE — LOG 04`,tag:`Printed from an old computer`,body:`The computer still boots. No network. No files newer than 1997.

The same sentence is typed on every machine we open in this level: "IT IS SAFER IN THE CORRIDORS WHEN THE LIGHTS GO OUT."

So we keep the green signs lit day and night. They are the one thing the dark never touches.`,sign:`— M.E.G. records, office 1-A`},infirmary:{title:`INFIRMARY — TREATMENT LOG`,tag:`Clipboard at the foot of the bed`,body:`Most injuries here come from running in the dark.

Bandages, rest and a quiet room fix more than we can tell you. The fog stays out of the small rooms. So do the dullers.

Drink the Almond Water before you move on. You will want a steady hand for the places below.`,sign:`— M.E.G. medical, L1`},exit2:{title:`SMOOTH THRESHOLD — LEVEL 2`,tag:`Placard bolted beside a wall of pipes`,body:`This is how the level lets go of you: walk far enough in one direction and it starts to change around you. First a pipe on the ceiling. Then a row of them. Then dials, gauges, valve wheels. The concrete turns cold.

Keep walking. You cross into Level 2, the Abandoned Utility Halls, before you notice any door.

Hold your nerve.`,sign:`— M.E.G. survey team`}},r8=[{label:`BANDAGES & ANTISEPTIC`,detail:`Clean gauze and a bottle that still smells of alcohol.`},{label:`A DRY BLANKET`,detail:`Wool. Damp at one corner, warm everywhere else.`},{label:`BATTERIES & A DRY SHIRT`,detail:`Enough charge for the camcorder, and something that fits.`},{label:`TINNED FOOD`,detail:`A dented can with a pull ring. The label is gone. It is still food.`},{label:`A TOOL ROLL`,detail:`A wrench, a driver, a roll of tape. Better than nothing in the dark.`}],i8=[{label:`A BOX OF CRAYONS`,detail:`Every one is worn down to the wrapper. Wax and dust.`},{label:`USED SYRINGES`,detail:`You drop them back in and shut the lid.`},{label:`BURNED PAPER`,detail:`A corner of a drawing. Whatever it showed is gone.`},{label:`A HANDFUL OF SHOELACES`,detail:`No shoes. Just the laces, tied together end to end.`},{label:`LOOSE CHANGE`,detail:`Coins from no country you know. They are warm.`},{label:`A CAR CARBURETOR`,detail:`Greasy, heavy, and completely useless to you.`},{label:`A BALL OF HAIR`,detail:`You decide not to think about whose it was.`},{label:`A DEAD MOUSE`,detail:`Small and dry, like it was left here on purpose.`},{label:`ONE LEFT SHOE`,detail:`Still laced. Still slightly warm.`},{label:`A CRACKED MIRROR`,detail:`In the glass you are standing a little further back than you are.`}],a8=[{x:21.2,z:-39.6,crates:[{dx:0,dz:0,dy:0,w:1,h:.9,d:1},{dx:1.06,dz:.04,dy:0,w:.92,h:.8,d:.96},{dx:.5,dz:.02,dy:.9,w:.88,h:.72,d:.86}]},{x:33.6,z:-41.2,crates:[{dx:0,dz:0,dy:0,w:1.1,h:.95,d:1.1},{dx:0,dz:1.16,dy:0,w:1,h:.85,d:1},{dx:1.14,dz:.1,dy:0,w:.9,h:.75,d:.9}]},{x:-20.4,z:-39.4,crates:[{dx:0,dz:0,dy:0,w:1,h:.9,d:1},{dx:1.08,dz:-.06,dy:0,w:.86,h:.7,d:.9}]},{x:2.2,z:9.4,crates:[{dx:0,dz:0,dy:0,w:1,h:.92,d:1},{dx:.04,dz:1.1,dy:0,w:.92,h:.8,d:.92},{dx:.02,dz:.04,dy:.92,w:.8,h:.66,d:.8}]},{x:38.6,z:30.2,crates:[{dx:0,dz:0,dy:0,w:1.05,h:.9,d:1.05},{dx:0,dz:1.14,dy:0,w:.9,h:.76,d:.9}]},{x:-31.4,z:38.6,crates:[{dx:0,dz:0,dy:0,w:1,h:.88,d:1},{dx:1.08,dz:.04,dy:0,w:.94,h:.84,d:.96},{dx:.52,dz:.02,dy:.88,w:.82,h:.7,d:.84}]},{x:14.2,z:14.4,crates:[{dx:0,dz:0,dy:0,w:1,h:.9,d:1},{dx:.02,dz:1.1,dy:0,w:.86,h:.72,d:.88}]},{x:-6.2,z:-40.6,crates:[{dx:0,dz:0,dy:0,w:.96,h:.86,d:.96},{dx:1.04,dz:.02,dy:0,w:.9,h:.78,d:.9}]}],o8=[[-24.4,14.6],[-13.4,22.6],[-31.2,34.6],[-8.2,30.6],[2,27.6],[17.4,31.2],[23.6,20.8],[-22.4,1.6],[-4.6,-6.4],[8.6,-12.4],[21.6,-17.6],[30.4,-35.2],[13.8,-41.2],[-12.4,-33.4],[3.6,-38.4],[28.4,8.6],[52.2,-6.6],[50.8,6.2]],s8=[[`door-a`,`h`,-12,-4],[`door-b`,`h`,-12,2],[`door-c`,`h`,-12,8],[`door-d`,`v`,11,-1],[`door-e`,`v`,11,5]],c8=[[`office`,`h`,-13,-4],[`rubber`,`h`,-13,0],[`brick`,`h`,-13,3],[`infirmary`,`h`,-13,6],[`art`,`h`,-13,9]],l8=class{constructor(e=439041101){this.id=`level1`,this.number=1,this.seed=e>>>0,this.name=`Habitable Zone`,this.alias=`The Habitable Zone`,this.cellSize=4,this.chunkSize=16,this.chunkCells=4,this.wallHeight=X,this.wallThickness=Z,this.tile=Tv,this.description=`Class 1 · Safe and Secure · Presence of Anomalous Resources`,this.initialZone=`hall`,this.openEdges=new Set,this.portals=new Map,this.holes=new Map,this.sites=new Map,this.solidProps=[],this.dynamicProps=[],this.pillars=[],this.doors=[],this.rooms=[],this.decorCrates=[],this.crates=[],this.notes=[],this.bottles=[],this.extraFixtures=new Map,this.chunks=new Set,this.route=[],this.routeIndex=new Map,this.dirsAlong=[],this._rng=Y((this.seed^0x51ed270b)>>>0),this._buildMap(),this._buildProps(),this._buildCrates(),this._buildItems(),this._buildExtras(),this._buildSignalMaps(),this._buildDebugSpots()}_connect(e,t){if(e.x===t.x){let n=Math.max(e.z,t.z);this.openEdges.add(xb(`h`,n,e.x))}else{let n=Math.max(e.x,t.x);this.openEdges.add(xb(`v`,n,e.z))}}_setType(e,t,n){this.sites.set(ey(e,t),{type:n}),this.chunks.add(`${Math.floor(e/4)},${Math.floor(t/4)}`)}_addPortal(e,t,n,r,i){let a=xb(t,n,r);return this.openEdges.add(a),this.portals.set(a,{id:e,kind:t,k:n,i:r,...i}),ny(t,n,r)}_buildMap(){for(let e=wb.z0;e<=wb.z1;e++)for(let t=wb.x0;t<=wb.x1;t++)this._setType(t,e,`hall`);for(let e=-6;e<=11;e++)this._setType(e,-13,`corridor`);for(let e=-12;e<=7;e++)this._setType(11,e,`corridor`);for(let e=8;e<=9;e++)this._setType(11,e,`exit2`);for(let e=Eb.z0;e<=Eb.z1;e++)for(let t=Eb.x0;t<=Eb.x1;t++)this._setType(t,e,`base`);for(let[e,t]of Object.entries(e8))for(let n=t.z0;n<=t.z1;n++)for(let r=t.x0;r<=t.x1;r++)this._setType(r,n,e);let e=[{x0:4,x1:10,z0:-12,z1:-7},{x0:-10,x1:-5,z0:3,z1:10}],t=new Set([`v:4:-9`,`h:-6:8`,`v:-4:6`,`h:3:-8`]),n=new Set;for(let e=-2;e<=3;e++)n.add(xb(`h`,2,e));for(let e=-10;e<=-6;e++)e!==-8&&n.add(xb(`v`,-1,e));for(let e=3;e<=9;e++)n.add(xb(`h`,6,e));for(let e of n)t.has(e)&&n.delete(e);this.holes.set(`h:6:8`,{id:`hole-w3`,width:2.1,height:2.35,type:`rebar`}),this.holes.set(`v:4:-11`,{id:`hole-ne-a`,width:2,height:2.3,type:`rebar`}),this.holes.set(`h:-6:5`,{id:`hole-ne-b`,width:2.2,height:2.35,type:`rebar`});for(let r=wb.z0;r<=wb.z1;r++)for(let i=wb.x0;i<=wb.x1;i++){let a=e.find(e=>Cb(i,r,e));for(let[o,s]of[[1,0],[0,1]]){let c=i+o,l=r+s;if(!Cb(c,l,wb))continue;let u=xb(o?`v`:`h`,o?c:l,o?r:i);if(n.has(u)||this.holes.has(u))continue;let d=e.find(e=>Cb(c,l,e));(t.has(u)||a&&d===a||!a&&!d)&&this._connect({x:i,z:r},{x:c,z:l})}}for(let e=-6;e<11;e++)this._connect({x:e,z:-13},{x:e+1,z:-13});for(let e=-13;e<7;e++)this._connect({x:11,z:e},{x:11,z:e+1});this._connect({x:11,z:7},{x:11,z:8}),this._connect({x:11,z:8},{x:11,z:9});for(let[e,t,n,r]of s8){let i=this._addPortal(e,t,n,r,{type:`door`,width:1.7,height:2.25}),a=i.find(e=>this.cellType(e.x,e.z)===`hall`),o=i.find(e=>this.cellType(e.x,e.z)===`corridor`),s=t===`v`?{x:n*4,z:(r+.5)*4}:{x:(r+.5)*4,z:n*4};this.doors.push({id:e,kind:t,k:n,i:r,x:s.x,z:s.z,hallCell:a,corrCell:o})}for(let[e,t,n,r]of c8)this._addPortal(`room-${e}`,t,n,r,{type:`room`,width:1.5,height:2.2,room:e});this._addPortal(`base`,`v`,12,0,{type:`base`,width:1.9,height:2.3});for(let e=Eb.z0;e<=Eb.z1;e++)for(let t=Eb.x0;t<=Eb.x1;t++)t<Eb.x1&&this._connect({x:t,z:e},{x:t+1,z:e}),e<Eb.z1&&this._connect({x:t,z:e},{x:t,z:e+1});for(let[e,t]of Object.entries(e8)){for(let e=t.z0;e<=t.z1;e++)for(let n=t.x0;n<=t.x1;n++)n<t.x1&&this._connect({x:n,z:e},{x:n+1,z:e}),e<t.z1&&this._connect({x:n,z:e},{x:n,z:e+1});let n=Sb((t.x0+t.x1)/2,(t.z0+t.z1)/2);this.rooms.push({type:e,name:t8[e],rect:t,cells:(t.x1-t.x0+1)*(t.z1-t.z0+1),center:n,bounds:{minX:t.x0*4,maxX:(t.x1+1)*4,minZ:t.z0*4,maxZ:(t.z1+1)*4}})}let r=Sb(-7,6);this.spawn={cell:{x:-7,z:6},x:r.x,z:r.z,yaw:-Math.PI/2},this.base={rect:Eb,bounds:{minX:Eb.x0*4,maxX:(Eb.x1+1)*4,minZ:Eb.z0*4,maxZ:(Eb.z1+1)*4},center:{x:52,z:0},respawn:{x:49.9,z:2,yaw:-Math.PI/2},label:`M.E.G. Base Alpha`},this.exit={type:`level2`,level:`level2`,name:`Abandoned Utility Halls`,cell:{...Tb},x:(Tb.x+.5)*4,z:(Tb.z+.5)*4},this.landmark={label:`M.E.G. landmark`,wallX:-22,wallZ:12,x:-22,z:13.6,lamp:{x:-22,z:12.75,y:2.55}},this.corridorSigns={row:[10,5,-1,-6],col:[-8,-2,3,7]}}_buildProps(){let e=this._crateSpotsSafe();for(let t=-9;t<=9;t+=3)for(let n=-9;n<=9;n+=3){if(![[n-1,t-1],[n,t-1],[n-1,t],[n,t]].every(([e,t])=>this.cellType(e,t)===`hall`)||![xb(`v`,n,t-1),xb(`v`,n,t),xb(`h`,t,n-1),xb(`h`,t,n)].every(e=>this.openEdges.has(e)&&!this.portals.has(e)&&!this.holes.has(e)))continue;let r=n*4,i=t*4;if(Math.hypot(r-this.spawn.x,i-this.spawn.z)<4.6)continue;let a=!1;for(let e of this.doors)Math.hypot(r-e.x,i-e.z)<4.2&&(a=!0);for(let e of[`h:6:8`,`v:4:-11`,`h:-6:5`]){let[t,n,o]=e.split(`:`),s=t===`h`?(o+.5)*4:n*4,c=t===`h`?n*4:(o+.5)*4;Math.hypot(r-s,i-c)<3.2&&(a=!0)}for(let[t,n]of e)Math.hypot(r-t,i-n)<2.8&&(a=!0);for(let e of a8)Math.hypot(r-e.x,i-e.z)<2.6&&(a=!0);if(Math.hypot(r-this.landmark.wallX,i-(this.landmark.wallZ+1.6))<3.2&&(a=!0),a)continue;let o=.36;this.pillars.push({x:r,z:i,half:o,h:X}),this.solidProps.push({minX:r-o,maxX:r+o,minZ:i-o,maxZ:i+o,kind:`pillar`})}for(let e of a8)for(let t of e.crates){let n=e.x+t.dx,r=e.z+t.dz;this.decorCrates.push({x:n,y:t.dy,z:r,w:t.w,h:t.h,d:t.d,base:t.dy===0}),this.solidProps.push({minX:n-t.w/2,maxX:n+t.w/2,minZ:r-t.d/2,maxZ:r+t.d/2,kind:`crates`})}}_crateSpotsSafe(){return o8}_buildCrates(){let e=this.seed;o8.forEach(([t,n],r)=>{let i=J(r*13+1,r*7+3,(e^49734321)>>>0),a=J(r*5+2,r*11+4,(e^0x6c8e9cf5)>>>0),o,s;i<.42?(o=`almond`,s={kind:o,label:`ALMOND WATER`,detail:`A plastic bottle of Almond Water, still cold. Crates are where it comes from.`}):i<.66?(o=`supply`,s={kind:o,...r8[Math.floor(a*r8.length)%r8.length]}):(o=`junk`,s={kind:o,...i8[Math.floor(a*i8.length)%i8.length]});let c={id:`crate-${r+1}`,index:r,x:t,z:n,yaw:(J(r,91,(e^0x51ed270b)>>>0)-.5)*.9,kind:o,loot:s,active:!1,opened:!1,size:.62};c.spawn={x:t,yaw:c.yaw},this.crates.push(c)});let t=new Set([0,1,3,4,5,7,8,10,12,14,15,16,17]);for(let e of this.crates)e.active=t.has(e.index);this._refreshCrateProps()}_refreshCrateProps(){let e=[];for(let t of this.crates){if(!t.active)continue;let n=t.size/2+.02;e.push({minX:t.x-n,maxX:t.x+n,minZ:t.z-n,maxZ:t.z+n,kind:`supplyCrate`})}this.dynamicProps=e}setCrateActive(e,t){e.active!==t&&(e.active=t,this._refreshCrateProps())}_buildItems(){let e=Y((this.seed^7842321)>>>0),t=Object.fromEntries(this.rooms.map(e=>[e.type,e])),n=(t,n,r,i={})=>{this.notes.push({id:`l1-${t}`,...n8[t],x:n,z:r,y:i.y??.015,yaw:i.yaw??e()*Math.PI*2,variant:this.notes.length%3})},r=(t,n,r,i,a=e()*Math.PI*2)=>{this.bottles.push({id:`l1-${t}`,x:n,y:r,z:i,yaw:a})};n(`welcome`,-23.5,13.5,{yaw:.25}),n(`flicker`,-13.1,-44.8,{yaw:-.5}),n(`crates`,3.3,26.2,{yaw:.7}),n(`duller`,17.4,-40.6,{yaw:-.3}),n(`corridors`,46.3,-14.6,{yaw:1.1}),n(`alpha`,49.1,3,{yaw:-.4}),n(`office`,t.office.center.x-2.35,t.office.center.z-.25,{y:.785,yaw:.3}),n(`infirmary`,t.infirmary.center.x+1.75,t.infirmary.center.z+.55,{y:.745,yaw:-.2}),n(`exit2`,46.4,29.4,{yaw:.15}),r(`landmark`,-21.3,0,14),r(`office`,t.office.center.x-2.65,.775,t.office.center.z+.35),r(`infirmary`,t.infirmary.center.x+2.15,.745,t.infirmary.center.z+.75),r(`base-table`,49.75,.775,-5.9),r(`rubber`,t.rubber.center.x+1.35,0,t.rubber.center.z+1.1),r(`corridor`,45.1,0,-25.2),this.noteCount=this.notes.length}_addExtra(e,t,n){let r=Math.floor(e/4),i=Math.floor(t/4),a=ey(r,i);this.extraFixtures.has(a)||this.extraFixtures.set(a,[]),this.extraFixtures.get(a).push({x:e,z:t,y:n.y??2.84,rot:n.rot??0,mode:n.mode??1,sign:!!n.sign,seed:J(Math.round(e*7.3),Math.round(t*5.9),(this.seed^324508639)>>>0),cellX:r,cellZ:i,type:this.cellType(r,i)})}_buildExtras(){for(let e of this.doors){let t=e.kind===`h`,n=.42,r=e.hallCell,i=e.corrCell,a=t?e.x:e.x-n,o=t?e.z-n:e.z,s=t?e.x:e.x+n,c=t?e.z+n:e.z,l={y:2.62,mode:4,sign:!0,rot:+!t};this._addExtra(r?a:s,r?o:c,l),this._addExtra(i?s:a,i?c:o,l)}for(let e of this.corridorSigns.row)this._addExtra((e+.5)*4,-50,{y:2.72,mode:4,sign:!0,rot:0});for(let e of this.corridorSigns.col)this._addExtra(46,(e+.5)*4,{y:2.72,mode:4,sign:!0,rot:1});this._addExtra(45.55,2,{y:2.62,mode:4,sign:!0,rot:1});for(let e=-6;e<=11;e++)this._addExtra((e+.5)*4,-50,{rot:0,mode:1});for(let e=-12;e<=7;e++)this._addExtra(46,(e+.5)*4,{rot:1,mode:1});for(let e=8;e<=9;e++)this._addExtra(46,(e+.5)*4,{rot:1,mode:1});let e=Object.fromEntries(this.rooms.map(e=>[e.type,e]));this._addExtra(e.office.center.x-.6,e.office.center.z-.2,{y:2.34,mode:5,sign:!0}),this._addExtra(e.office.center.x+1.9,e.office.center.z,{rot:0,mode:1});for(let t of[`rubber`,`brick`,`infirmary`,`art`])this._addExtra(e[t].center.x,e[t].center.z,{rot:0,mode:1});this._addExtra(49.3,-5.4,{y:1.55,mode:5,sign:!0}),this._addExtra(49.3,6,{y:1.55,mode:5,sign:!0}),this._addExtra(52.2,.4,{y:2.42,mode:5,sign:!0}),this._addExtra(53.8,-6,{y:2.42,mode:5,sign:!0}),this._addExtra(this.landmark.lamp.x,this.landmark.lamp.z,{y:this.landmark.lamp.y,mode:5,sign:!0})}fixturesForCell(e,t){let n=[],r=this.cellType(e,t),i=this.seed;if(r===`hall`&&!(e+t&1)){let a=J(e,t,(i^521288629)>>>0),o=a<.1?0:a<.36?3:2;n.push({x:(e+.5)*4,z:(t+.5)*4,y:X-.07,rot:e&1?0:1,mode:o,sign:!1,seed:J(e*3+1,t*5+2,i),cellX:e,cellZ:t,type:r})}let a=this.extraFixtures.get(ey(e,t));if(a)for(let e of a)n.push(e);return n}hasChunk(e,t){return this.chunks.has(`${e},${t}`)}isOpenEdge(e,t,n){return this.openEdges.has(xb(e,t,n))}isOpen(e,t,n){let r=ty(e,t,n);return this.isOpenEdge(r.kind,r.k,r.i)}portalAt(e,t,n){return this.portals.get(xb(e,t,n))||null}holeAt(e,t,n){return this.holes.get(xb(e,t,n))||null}siteAt(e,t){return this.sites.get(ey(e,t))||null}cellType(e,t){return this.sites.get(ey(e,t))?.type??`void`}routeAt(){}isSanctuaryCell(e,t){return this.cellType(e,t)===`base`}_buildSignalMaps(){let e=(e,t)=>{let n=new Map,r=[];for(let t of e){let e=ey(t.x,t.z);n.has(e)||(n.set(e,0),r.push({x:t.x,z:t.z,d:0}))}let i=0;for(;i<r.length;){let e=r[i++];for(let i=0;i<4;i++){let a=ty(e.x,e.z,i);if(!this.isOpenEdge(a.kind,a.k,a.i))continue;let o=ny(a.kind,a.k,a.i),s=o[0].x===e.x&&o[0].z===e.z?o[1].x:o[0].x,c=o[0].x===e.x&&o[0].z===e.z?o[1].z:o[0].z;if(!t(this.cellType(s,c)))continue;let l=ey(s,c);n.has(l)||(n.set(l,e.d+1),r.push({x:s,z:c,d:e.d+1}))}}return n},t=this.doors.map(e=>e.hallCell).filter(Boolean);this.hallSignal=e(t,e=>e===`hall`),this.exitSignal=e([this.exit.cell],e=>e!==`void`&&e!==`hall`)}signalAt(e,t){let n=Math.floor(e/4),r=Math.floor(t/4),i=this.cellType(n,r)===`hall`,a=(i?this.hallSignal:this.exitSignal).get(ey(n,r));return a===void 0?{strength:0,steps:null,near:!1,target:i?`exit-door`:`level2`}:{strength:G(1-a/(i?24:16)),steps:a,near:i?a<=2:a<=3,target:i?`exit-door`:`level2`}}_buildDebugSpots(){let e=Object.fromEntries(this.rooms.map(e=>[e.type,e])),t={};t.spawn={...this.spawn,look:`hall`},t.landmark={x:-22,z:16.2,yaw:.1,look:`landmark`},t[`door-a`]={x:-14,z:-43.2,yaw:0,look:`door-a`},t[`corridor-a`]={x:-14,z:-50,yaw:Math.PI,look:`corridor`},t.corridor={x:46,z:-14,yaw:0,look:`corridor`},t.base={...this.base.respawn},t[`base-interior`]={x:50.6,z:.2,yaw:-Math.PI/2+.35},t.exit2={x:46,z:30,yaw:Math.PI},t.exit={x:46,z:36,yaw:Math.PI},t.bay={x:28,z:-34,yaw:.6};for(let n of Object.keys(e)){let r=e[n];t[n]={x:r.center.x,z:r.center.z+.4,yaw:0}}this.debugSpots=t}},u8=.5,d8=.7,f8=Math.SQRT2,p8=.3,m8=1.3,h8=.8,g8=.65,_8=.7,v8=.45,y8=class{constructor({scene:e,world:t,layout:n,onEvent:r=()=>{}}){this.scene=e,this.world=t,this.layout=n,this.onEvent=r,this.rng=Y((n.seed^0x5ad3f00d)>>>0),this.pool=[],this.spawnTimer=1.4,this.nearestDist=1/0,this.activeCount=0,this.drawState={light:!1,run:!1,speedMul:1,spawnMul:1},this._nav=null;for(let e=0;e<4;e++)this.pool.push(this._makeShade());this._ensureNav()}_makeShade(){let e=new pi;e.visible=!1;let t=new H({color:592913,roughness:.58,metalness:.1,envMapIntensity:.18,transparent:!0,opacity:0}),n=new Ss({color:0xd9e9ff,transparent:!0,opacity:0}),r=new pi;e.add(r);let i=new V(new rl(.225,.13,.8,7,1),t);i.scale.z=.6,i.position.y=1.32,r.add(i);let a=new V(new rl(.135,.11,.24,7,1),t);a.scale.z=.68,a.position.y=.9,r.add(a);let o=new V(new rl(.045,.06,.16,6),t);o.position.set(0,1.76,.02),r.add(o);let s=new pi;s.position.set(0,1.85,.03);let c=new V(new Tl(.125,10,8),t);c.scale.set(.8,1.26,.9),c.position.y=.08,s.add(c);let l=new Tl(.018,6,5);for(let e of[-.044,.044]){let t=new V(l,n);t.position.set(e,.1,.108),s.add(t)}r.add(s);let u=[];for(let e of[-1,1]){let n=new pi;n.position.set(e*.245,1.63,0),n.rotation.z=e*.14;let i=new V(new rl(.046,.038,.54,6),t);i.position.y=-.27,n.add(i);let a=new pi;a.position.y=-.54;let o=new V(new rl(.037,.027,.58,6),t);o.position.y=-.29,a.add(o);for(let e of[-.03,0,.03]){let n=new V(new rl(.011,.004,.2,4),t);n.position.set(e,-.66,.025),n.rotation.x=-.22,a.add(n)}n.add(a),r.add(n),u.push({shoulder:n,elbow:a,sx:e})}let d=[];for(let e of[-1,1]){let n=new pi;n.position.set(e*.105,.86,0);let i=new V(new rl(.06,.046,.46,6),t);i.position.y=-.23,n.add(i);let a=new pi;a.position.y=-.46;let o=new V(new rl(.043,.03,.42,6),t);o.position.y=-.21,a.add(o);let s=new V(new tl(.075,.035,.2),t);s.position.set(0,-.42,.055),a.add(s),n.add(a),r.add(n),d.push({hip:n,knee:a,sx:e})}return this.scene.add(e),{root:e,body:r,headPivot:s,arms:u,legs:d,mat:t,eyeMat:n,active:!1,dissolving:!1,x:0,z:0,yaw:0,phase:0,speed:0,strikeCd:0,path:[],goalNode:-1,repathTimer:0,stuckTimer:0,forcePath:0}}reset(){for(let e of this.pool)this._deactivate(e);this.spawnTimer=1.4,this.nearestDist=1/0,this.activeCount=0,this.drawState={light:!1,run:!1,speedMul:1,spawnMul:1}}_deactivate(e){e.active=!1,e.dissolving=!1,e.root.visible=!1,e.root.position.y=0,e.mat.opacity=0,e.eyeMat.opacity=0,e.speed=0,e.path.length=0,e.goalNode=-1,e.repathTimer=0,e.stuckTimer=0,e.forcePath=0}_startDissolve(e){e.dissolving||(e.dissolving=!0,e.path.length=0)}_ensureNav(){if(this._nav){let e=this._nav;return e.dynRef!==this.layout.dynamicProps&&this._syncDynamic(e),e}let e=wb.x0*4,t=wb.z0*4,n=(wb.x1+1)*4,r=(wb.z1+1)*4,i=Math.round((n-e)/u8),a=Math.round((r-t)/u8),o=i*a,s={minX:e,minZ:t,maxX:n,maxZ:r,w:i,h:a,step:u8,staticWalk:new Uint8Array(o),dynBlocked:new Uint8Array(o),dynRef:null,gScore:new Float32Array(o),fScore:new Float32Array(o),came:new Int32Array(o),closed:new Uint8Array(o),heap:[],walkable:[]},c={x:0,z:0};for(let n=0;n<a;n++){let r=t+(n+.5)*u8;for(let t=0;t<i;t++){let a=e+(t+.5)*u8;if(this.layout.cellType(Math.floor(a/4),Math.floor(r/4))!==`hall`||(c.x=a,c.z=r,this.world.resolveCircle(c,d8,!0),Math.hypot(c.x-a,c.z-r)>.002))continue;let o=n*i+t;s.staticWalk[o]=1,s.walkable.push(o)}}return this._nav=s,this._syncDynamic(s),s}_syncDynamic(e){e.dynRef=this.layout.dynamicProps,e.dynBlocked.fill(0);let t=this.layout.dynamicProps;if(t&&t.length)for(let n of t){let t=n.minX-d8,r=n.maxX+d8,i=n.minZ-d8,a=n.maxZ+d8,o=Math.floor((t-e.minX)/e.step),s=Math.floor((r-e.minX)/e.step),c=Math.floor((i-e.minZ)/e.step),l=Math.floor((a-e.minZ)/e.step);if(!(s<0||l<0||o>=e.w||c>=e.h)){o=Math.max(0,o),c=Math.max(0,c),s=Math.min(e.w-1,s),l=Math.min(e.h-1,l);for(let n=c;n<=l;n++){let c=e.minZ+(n+.5)*e.step;if(!(c<=i||c>=a))for(let i=o;i<=s;i++){let a=e.minX+(i+.5)*e.step;a>t&&a<r&&(e.dynBlocked[n*e.w+i]=1)}}}}}_nodeFree(e,t){return e.staticWalk[t]===1&&e.dynBlocked[t]===0}_nodeWorld(e,t){let n=t%e.w,r=t/e.w|0;return{x:e.minX+(n+.5)*e.step,z:e.minZ+(r+.5)*e.step}}_nearestNode(e,t,n=18){let r=this._ensureNav(),i=Math.floor((e-r.minX)/r.step),a=Math.floor((t-r.minZ)/r.step);for(let o=0;o<=n;o++){let n=-1,s=1/0;for(let c=-o;c<=o;c++){let l=a+c;if(!(l<0||l>=r.h))for(let a=-o;a<=o;a++){if(Math.max(Math.abs(a),Math.abs(c))!==o)continue;let u=i+a;if(u<0||u>=r.w)continue;let d=l*r.w+u;if(!this._nodeFree(r,d))continue;let f=r.minX+(u+.5)*r.step,p=r.minZ+(l+.5)*r.step,m=(f-e)*(f-e)+(p-t)*(p-t);m<s&&(s=m,n=d)}}if(n>=0)return n}return-1}_pointFree(e,t){let n=this._ensureNav(),r=Math.floor((e-n.minX)/n.step),i=Math.floor((t-n.minZ)/n.step);return r<0||i<0||r>=n.w||i>=n.h?!1:this._nodeFree(n,i*n.w+r)}_clearWalk(e,t,n,r,i=0){this._ensureNav();let a=n-e,o=r-t,s=Math.hypot(a,o);if(s<.05)return!0;let c=Math.max(1,Math.ceil(s/.25)),l=Math.min(i,s*.25);for(let n=0;n<=c;n++){let r=n/c,i=r*s;if(!(i<l||s-i<l)&&!this._pointFree(e+a*r,t+o*r))return!1}return!0}_heapPush(e,t){let n=e.heap,r=e.fScore,i=n.length;for(n.push(t);i>0;){let e=i-1>>1;if(r[n[e]]<=r[t])break;n[i]=n[e],i=e}n[i]=t}_heapPop(e){let t=e.heap,n=e.fScore,r=t[0],i=t.pop(),a=t.length;if(a){let e=0;for(;;){let r=e*2+1;if(r>=a)break;let o=r+1;if(o<a&&n[t[o]]<n[t[r]]&&(r=o),n[t[r]]>=n[i])break;t[e]=t[r],e=r}t[e]=i}return r}_findNavPath(e,t,n,r){let i=this._ensureNav(),a=this._nearestNode(e,t,16);if(a<0)return null;let o=this._nearestNode(n,r,20);if(o<0)return null;if(a===o)return{goalNode:o,nodes:[o]};let s=i.w,c=i.h,l=i.gScore,u=i.fScore,d=i.came,f=i.closed,p=i.heap;l.fill(1/0),u.fill(1/0),d.fill(-1),f.fill(0),p.length=0;let m=o%s,h=o/s|0,g=e=>{let t=e%s,n=e/s|0,r=Math.abs(t-m),i=Math.abs(n-h);return Math.max(r,i)+(f8-1)*Math.min(r,i)};l[a]=0,u[a]=g(a),p.push(a);let _=!1,v=0;for(;p.length;){let e=this._heapPop(i);if(f[e])continue;if(f[e]=1,e===o){_=!0;break}if(++v>18e3)break;let t=e%s,n=e/s|0;for(let r=-1;r<=1;r++)for(let a=-1;a<=1;a++){if(!a&&!r)continue;let o=t+a,p=n+r;if(o<0||p<0||o>=s||p>=c)continue;let m=p*s+o;if(f[m]||!this._nodeFree(i,m)||a&&r&&(!this._nodeFree(i,n*s+o)||!this._nodeFree(i,p*s+t)))continue;let h=a&&r?f8:1,_=l[e]+h;_<l[m]-1e-4&&(l[m]=_,d[m]=e,u[m]=_+g(m),this._heapPush(i,m))}}if(!_)return null;let y=[],b=o,x=0;for(;b!==-1&&x++<6e3&&(y.push(b),b!==a);)b=d[b];return y[y.length-1]===a?(y.reverse(),{goalNode:o,nodes:y}):null}_smoothNavPath(e,t,n){let r=this._ensureNav(),i=e.map(e=>this._nodeWorld(r,e));if(!i.length)return[];let a=[];Math.hypot(t-i[0].x,n-i[0].z)>.3&&a.push(i[0]);let o=i[0].x,s=i[0].z,c=0;for(;c<i.length-1;){let e=c+1,t=Math.min(i.length-1,c+80);for(let n=t;n>c+1;n--)if(this._clearWalk(o,s,i[n].x,i[n].z,0)){e=n;break}a.push(i[e]),o=i[e].x,s=i[e].z,c=e}return a}_followPath(e,t,n,r){if(e.repathTimer-=t,!e.path.length||e.repathTimer<=0){let t=this._findNavPath(e.x,e.z,n,r);t?(e.path=this._smoothNavPath(t.nodes,e.x,e.z),e.goalNode=t.goalNode):(e.path.length=0,e.goalNode=-1),e.repathTimer=.42+e.phase*.37%.16}for(;e.path.length;){let t=e.path[0];if(Math.hypot(t.x-e.x,t.z-e.z)<(e.path.length===1?.55:.42))e.path.shift();else break}if(!e.path.length)return null;let i=e.path[0],a=Math.hypot(i.x-e.x,i.z-e.z)||1;return{x:(i.x-e.x)/a,z:(i.z-e.z)/a,onPath:!0}}_drawInfo(e,t){let n=t&&e.inHall===!0,r=n&&!!e.lightOn,i=n&&!!e.sprinting;return{light:r,run:i,speedMul:Math.min(2.8,(1+(r?h8:0))*(1+(i?g8:0))),spawnMul:Math.min(2.3,(1+(r?_8:0))*(1+(i?v8:0))),any:r||i}}spawnAt(e,t,n,r,i,a={}){let o=this._ensureNav(),s=o.walkable.length;if(!s)return!1;let c=!!a.drawn,l=c?6.8:8.5,u=c?6.4:8.5;for(let a=0;a<90;a++){let c=o.walkable[Math.floor(this.rng()*s)];if(!this._nodeFree(o,c))continue;let d=this._nodeWorld(o,c),f=d.x-t,p=d.z-n,m=Math.hypot(f,p);if(!(m<l||m>l+u)&&!((f*r+p*i)/m>.3&&a<76))return e.active=!0,e.dissolving=!1,e.x=d.x,e.z=d.z,e.yaw=Math.atan2(t-e.x,n-e.z),e.phase=this.rng()*W,e.speed=0,e.strikeCd=.55,e.path.length=0,e.goalNode=-1,e.repathTimer=0,e.stuckTimer=0,e.forcePath=0,e.mat.opacity=0,e.eyeMat.opacity=0,e.root.position.set(e.x,0,e.z),e.root.rotation.set(0,e.yaw,0),e.root.visible=!0,!0}return!1}_stepShade(e,t,n,r,i){let{px:a,pz:o,inHall:s}=r,c=a-e.x,l=o-e.z,u=Math.hypot(c,l)||.001,d=!1,f=0;if(s&&u>1.12){f=(1.25+Math.min(.5,(r.flickerCount||0)*.08))*i.speedMul,u<7&&(f*=1.12),e.forcePath=Math.max(0,e.forcePath-t);let s=this.world.hasLOS(e.x,e.z,a,o,!1),p=!1;e.forcePath<=0&&s&&(p=u<2.4||this._clearWalk(e.x,e.z,a,o,.35));let m,h,g=!1;if(p){e.path.length=0,e.goalNode=-1,e.repathTimer=0;let t=c/u,r=l/u,i=Math.sin(n*1.25+e.phase*3.1)*.24*Math.min(1,u/6);m=t-r*i,h=r+t*i}else{let r=this._followPath(e,t,a,o);r?(m=r.x,h=r.z,g=!0):(m=c/u,h=l/u,e.repathTimer=0);let i=Math.sin(n*1.25+e.phase*3.1)*.07,s=m-h*i,d=h+m*i;m=s,h=d}let _=Math.hypot(m,h)||1;m/=_,h/=_;let v=f*t,y=(t,n)=>{let r=Math.hypot(t,n)||1,i=e.x+t/r*v,a=e.z+n/r*v;if(this.layout.cellType(Math.floor(i/4),Math.floor(a/4))!==`hall`)return 0;let o={x:i,z:a};if(this.world.resolveCircle(o,p8),this.layout.cellType(Math.floor(o.x/4),Math.floor(o.z/4))!==`hall`)return 0;let s=Math.hypot(o.x-e.x,o.z-e.z);return s<v*.25?0:(e.x=o.x,e.z=o.z,s)},b=y(m,h);if(!b){let t=Math.sin(n*.9+e.phase*2)>=0?1:-1;for(let[e,n]of[[.55,t],[.55,-t],[1,t],[1,-t]]){let t=e*n,r=Math.cos(t),i=Math.sin(t);if(b=y(m*r-h*i,m*i+h*r))break}}b?(d=!0,b<v*.55?e.stuckTimer+=t:e.stuckTimer=Math.max(0,e.stuckTimer-t*2)):(e.stuckTimer+=t,e.repathTimer=0,g&&(e.path.length=0)),e.stuckTimer>.35&&(e.stuckTimer=0,e.forcePath=.9,e.repathTimer=0,e.path.length=0,e.goalNode=-1);let x=g?Math.atan2(m,h):Math.atan2(a-e.x,o-e.z),S=Math.atan2(Math.sin(x-e.yaw),Math.cos(x-e.yaw));e.yaw+=S*Math.min(1,t*7),e.speed=C1(e.speed,d?f:0,6,t)}else e.speed=C1(e.speed,0,7,t),e.yaw+=Math.sin(n*.8+e.phase)*t*.35,e.path.length=0,e.repathTimer=0,e.stuckTimer=0;if(u<m8&&s&&e.strikeCd<=0){e.strikeCd=10,this.onEvent(`strike`,{x:e.x,z:e.z}),this._startDissolve(e);return}e.strikeCd-=t;let p=d&&e.speed>.2;e.phase+=t*(p?2.1+e.speed*2.3:1.1);let m=Math.sin(e.phase)*(p?.58:.07);e.legs[0].hip.rotation.x=m,e.legs[1].hip.rotation.x=-m,e.legs[0].knee.rotation.x=Math.max(0,-m)*.6,e.legs[1].knee.rotation.x=Math.max(0,m)*.6,e.body.position.y=Math.abs(Math.sin(e.phase))*(p?.05:.02),e.body.rotation.z=Math.sin(e.phase*.5)*.055,e.body.rotation.x=p?.1:.03;let h=s?Math.max(0,1-u/6):.2,g=.28+.72*h;e.arms[0].shoulder.rotation.x=-g*.95-m*.32,e.arms[1].shoulder.rotation.x=-g*.95+m*.32,e.arms[0].elbow.rotation.x=-.22-g*.5,e.arms[1].elbow.rotation.x=-.22-g*.5+m*.12,e.headPivot.rotation.z=Math.sin(n*1.9+e.phase)*.14,e.headPivot.rotation.x=.12+h*.2,e.root.position.set(e.x,0,e.z),e.root.rotation.y=e.yaw}update(e,t,n){let r=n.alive&&n.phase===`dark`&&n.dark>.55,i=this._drawInfo(n,r);this.drawState={light:i.light,run:i.run,speedMul:Number(i.speedMul.toFixed(2)),spawnMul:Number(i.spawnMul.toFixed(2))};let a=n.maxShades??3,o=this.pool.filter(e=>e.active&&!e.dissolving).length;if(r&&(this.spawnTimer-=e*i.spawnMul,this.spawnTimer<=0&&o<a)){let e=this.pool.find(e=>!e.active);if(e&&this.spawnAt(e,n.px,n.pz,n.fx,n.fz,{drawn:i.any})){let t=1.35+this.rng()*1.5-Math.min(.6,(n.flickerCount||0)*.08);this.spawnTimer=Math.max(.35,t),this.onEvent(`spawn`,{x:e.x,z:e.z,drawn:i.any})}else this.spawnTimer=.5}let s=1/0,c=0;for(let a of this.pool)if(a.active){if(!r&&!a.dissolving&&this._startDissolve(a),a.dissolving)a.mat.opacity=Math.max(0,a.mat.opacity-e*1.7),a.eyeMat.opacity=Math.max(0,a.eyeMat.opacity-e*2.4),a.body.rotation.x=C1(a.body.rotation.x,-.15,5,e),a.root.position.y=-(1-a.mat.opacity)*.4,a.mat.opacity<=.012&&this._deactivate(a);else{a.mat.opacity=Math.min(1,a.mat.opacity+e*.85),a.eyeMat.opacity=Math.min(i.any?1:.95,a.eyeMat.opacity+e*1.2),this._stepShade(a,e,t,n,i);let r=Math.hypot(n.px-a.x,n.pz-a.z);a.dissolving||(c++,r<s&&(s=r))}}this.nearestDist=s,this.activeCount=c}};function b8(t,n,r,i=1,a=1){let o=document.createElement(`canvas`);o.width=t,o.height=n,r(o.getContext(`2d`),t,n);let s=new wc(o);return s.colorSpace=ft,s.wrapS=s.wrapT=e,s.repeat.set(i,a),s.anisotropy=8,s}function x8(e,t,n,r,i,a=2){let o=12345,s=()=>(o=o*1664525+0x3c6ef35f>>>0)/4294967296;e.fillStyle=i;for(let i=0;i<r;i++){let r=.5+s()*a;e.fillRect(s()*t,s()*n,r,r)}}var S8=`
  uniform float uTear;
  uniform float uBulge;
  uniform float uTime;
  varying vec2 vUv;
  void main() {
    vUv = uv;
    vec3 p = position;
    vec2 q = (uv - vec2(0.51, 0.485)) * vec2(4.7, 2.72);
    vec2 e = q / vec2(0.92, 1.10);
    float r = length(e);
    float pulse = 0.82 + 0.12 * sin(uTime * 5.6) + 0.06 * sin(uTime * 12.3 + 0.7);
    float b = exp(-r * r * 1.9) * uBulge * pulse;
    b *= 1.0 - 0.55 * smoothstep(0.05, 0.85, uTear);
    p.z += b * 0.62;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
  }
`,C8=`
  uniform sampler2D uMap;
  uniform float uTear;
  uniform float uBulge;
  uniform float uTime;
  varying vec2 vUv;
  float hash21(vec2 p) { p = fract(p * vec2(127.1, 311.7)); p += dot(p, p + 34.7); return fract(p.x * p.y); }
  float noise2(vec2 p) {
    vec2 i = floor(p), f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    return mix(mix(hash21(i), hash21(i + vec2(1.0, 0.0)), f.x),
               mix(hash21(i + vec2(0.0, 1.0)), hash21(i + vec2(1.0, 1.0)), f.x), f.y);
  }
  void main() {
    vec2 uv = vUv;
    float t = uTear;
    vec2 p = (uv - vec2(0.51, 0.485)) * vec2(4.7, 2.72);
    vec2 e = p / vec2(0.92, 1.10);
    float r = length(e);
    float ang = atan(e.y, e.x);
    float nA = noise2(e * vec2(2.2, 1.8) + 4.0);
    float nB = noise2(e * vec2(8.5, 2.6) + 9.0);
    float grow = smoothstep(0.0, 0.94, t);
    float edgeR = grow * (0.06 + 0.82 * (1.0 + 0.26 * (nA - 0.5) + 0.20 * (nB - 0.5)));
    edgeR += 0.03 * sin(t * 61.0) * grow * (1.0 - smoothstep(0.82, 1.0, t));
    float d = r - edgeR;
    if (grow > 0.001 && d < -0.012) discard;

    // Sample the plaster with a radial stretch so the wall reads as a swelling
    // membrane instead of a flat plane pushed forward.
    float br = length(e);
    float crownMask = exp(-br * br * 1.9);
    vec2 warp = e * 0.075 * clamp(uBulge, 0.0, 1.6) * crownMask;
    vec3 col = texture2D(uMap, (uv + warp) * vec2(4.7, 2.72) / 1.9).rgb;
    vec2 q = (uv - 0.5) * vec2(4.7, 2.72);
    vec2 l1 = q - vec2(0.3, 0.95);
    vec2 l2 = q - vec2(-1.35, -0.3);
    float lum = 0.09 + 0.52 * exp(-dot(l1, l1) * 0.7) + 0.2 * exp(-dot(l2, l2) * 1.0);
    lum *= 0.95 + 0.05 * sin(uTime * 52.0) * step(0.94, hash21(vec2(floor(uTime * 12.0), 2.0)));
    col *= vec3(1.02, 0.945, 0.85) * lum;

    // The plaster swells outward like something is pushing through it. Fake
    // directional shading: highlight the crown, shadow the lower shoulder.
    float crown = crownMask * uBulge;
    float shoulder = exp(-pow((br - 0.62) / 0.26, 2.0)) * uBulge;
    vec2 slope = e * crown * 2.2;
    float lit = dot(slope, normalize(vec2(0.25, 0.85)));
    col *= 1.0 + 0.8 * clamp(lit, -0.5, 0.9);
    col *= 1.0 - 0.4 * clamp(-lit, 0.0, 0.6);
    col *= 1.0 - 0.3 * clamp(shoulder, 0.0, 1.0);
    col *= 1.0 - 0.32 * smoothstep(0.55, 1.45, br) * clamp(uBulge, 0.0, 1.2);
    col += vec3(0.075, 0.062, 0.036) * clamp(crown, 0.0, 1.5);

    // Crumbled ring, peeled paint lip and hairline fractures as the wall gives.
    float ring = smoothstep(0.2, 0.012, d);
    float crackN = abs(noise2(vec2(ang * 6.5, 1.3)) - 0.5) + abs(noise2(e * 7.0) - 0.5) * 0.45;
    float crackMask = smoothstep(0.008, 0.12, t);
    float cracksNear = smoothstep(0.045, 0.0, crackN) * smoothstep(0.85, 0.0, d);
    float rayN = abs(noise2(vec2(ang * 2.3, 4.2)) - 0.5);
    float cracksFar = smoothstep(0.022, 0.0, rayN) * smoothstep(0.3, 0.05, d) * smoothstep(1.9, 0.35, br) * 0.7;
    float cracks = clamp(cracksNear + cracksFar, 0.0, 1.0) * crackMask;
    col = mix(col, vec3(0.74, 0.71, 0.62) * (0.45 + 0.6 * lum), ring * (0.3 + 0.4 * grow) * step(0.015, t));
    col *= 1.0 - 0.8 * cracks;
    // Sick yellow light leaks through the cracks before the wall opens.
    col += vec3(0.8, 0.6, 0.2) * cracks * (0.25 + 0.75 * smoothstep(0.03, 0.55, t)) * (0.65 + 0.35 * sin(uTime * 24.0 + ang * 3.0));
    // The Lobby's yellow light spilling out around the tear.
    float spill = exp(-max(d, 0.0) * 6.5) * grow;
    col += vec3(0.95, 0.74, 0.3) * spill * (0.3 + 0.16 * sin(uTime * 37.0) * grow);
    // Thin bright torn lip: raw gypsum with a yellow inner glow.
    col = mix(col, vec3(0.86, 0.83, 0.68), smoothstep(0.022, 0.0, d) * (0.25 + 0.3 * grow));
    gl_FragColor = vec4(col, 1.0);
  }
`,w8={x:.047,y:1.32,z:-1.9},T8=27.5,E8=3.1,ex=1.4,tx=1.7,nx=1,rx=[[8.2,.5],[8.46,.3],[10.6,.6],[10.92,.36],[12.44,.5],[12.6,.42],[12.76,.55],[14.08,.62],[14.3,.44],[14.52,.66]];function ix(e){return b8(256,330,(t,n,r)=>{t.fillStyle=`#ece7d8`,t.fillRect(0,0,n,r);let i=e*7919+13,a=()=>(i=i*1664525+0x3c6ef35f>>>0)/4294967296;for(let e=0;e<20;e++){let e=a()*n,i=a()*r,o=16+a()*60,s=t.createRadialGradient(e,i,0,e,i,o);s.addColorStop(0,`rgba(${a()>.5?`120,108,86`:`255,252,240`},0.08)`),s.addColorStop(1,`rgba(0,0,0,0)`),t.fillStyle=s,t.fillRect(e-o,i-o,o*2,o*2)}t.fillStyle=`rgba(58,54,46,0.8)`,t.fillRect(26,26,118,9),t.fillStyle=`rgba(58,54,46,0.45)`,t.fillRect(26,44,70,4);for(let e=0;e<17;e++){let n=70+a()*130;t.fillStyle=`rgba(50,46,40,${.24+a()*.22})`,t.fillRect(26,72+e*13,n,2.5)}t.strokeStyle=`rgba(150,40,30,0.55)`,t.lineWidth=4,t.beginPath(),t.arc(196,268,30,0,W),t.stroke()})}new z;var ax=new z,ox=class{constructor(e){this.game=e,this.active=!1,this.mode=null,this.ownScene=!1,this.t=0,this.scene=null,this.camera=new bd(62,16/9,.045,80),this.camera.rotation.order=`YXZ`,this._built=!1,this._events=new Set,this._phase=`real`,this._tl=0,this._sighting=null,this._wallMat=null,this._lobbyGlow=null,this._lobbyLights=[],this._lobbyTrofferMats=[],this._lobbySet=null,this._officeDust=null,this._officeDustBases=[],this._papers=[],this._streamPapers=[],this._paperMats=[],this._chair=null,this._ceilLight=null,this._deskLight=null,this._cool=null,this._domeMat=null,this._debris=null,this._landDust=null,this._landDustParts=[],this._landed=!1,this._el={root:document.getElementById(`cine`),cam:document.getElementById(`cine-cam`),cap:document.getElementById(`cine-cap`),title:document.getElementById(`cine-title`),sub:document.getElementById(`cine-sub`),skip:document.getElementById(`cine-skip`),flash:document.getElementById(`cine-flash`)},this._overlayState={}}resize(e,t){this.camera.aspect=e/Math.max(1,t),this.camera.updateProjectionMatrix()}setOverlay({show:e=!0,cam:t=``,cap:n=``,title:r=``,sub:i=``,skip:a=!0,flash:o=0,titleBig:s=!1}={}){let c=this._el;if(!c.root)return;c.root.classList.toggle(`hidden`,!e),c.root.classList.toggle(`cine-own`,this.ownScene);let l=e&&o>.01&&!t&&!n&&!r&&!i;c.root.classList.toggle(`cine-flash-only`,l),e?(c.cam&&c.cam.textContent!==t&&(c.cam.textContent=t),c.cap&&c.cap.textContent!==n&&(c.cap.textContent=n),c.title&&c.title.textContent!==r&&(c.title.textContent=r),c.sub&&c.sub.textContent!==i&&(c.sub.textContent=i),c.title.classList.toggle(`on`,!!r),c.title.classList.toggle(`big`,!!s),c.sub.classList.toggle(`on`,!!i),c.cap.classList.toggle(`on`,!!n),c.cam.classList.toggle(`on`,!!t),c.cam.parentElement?.classList.toggle(`cine-rec`,!!t&&t.startsWith(`REC`)),c.skip.classList.toggle(`on`,!!a&&!l),c.flash&&(c.flash.style.opacity=String(G(o,0,1))),c.root.classList.toggle(`cine-flash-on`,o>.01)):(c.root.classList.remove(`cine-flash-on`),c.flash&&(c.flash.style.opacity=`0`))}startIntro(){this._built||this._buildRealRoom();let e=this.game,t=e.layout.spawn;this.mode=`intro`,this.active=!0,this.ownScene=!0,this._phase=`office`,this.t=0,this._tl=0,this._landed=!1,this._events.clear(),this._spawn={x:t.x,z:t.z,yaw:t.yaw??0},this._resetIntroScene(),this.camera.fov=62,this.camera.updateProjectionMatrix(),this.camera.position.set(.14,1.58,1.86),this.camera.rotation.set(0,0,0),e.fadeColor=[.006,.005,.004],e.fadeValue=1,e.flash=0,e.shake=0,this.setOverlay({cam:`REC · OFFICE 6B · 02:14 AM`,cap:``,skip:!0,flash:0,title:``,sub:``})}_resetIntroScene(){if(this._wallMat){let e=this._wallMat.uniforms;e.uTear.value=0,e.uBulge.value=0,e.uTime.value=0}this._ceilLight&&(this._ceilLight.intensity=2.9),this._domeMat&&(this._domeMat.emissiveIntensity=2.4),this._deskLight&&(this._deskLight.intensity=3.4),this._cool&&(this._cool.intensity=.34),this._lobbyGlow&&(this._lobbyGlow.intensity=0);for(let e of this._lobbyLights)e.light.intensity=0;for(let e of this._lobbyTrofferMats)e.mat.color.setRGB(.05,.04,.025);this._officeDust&&(this._officeDust.visible=!0);for(let e of this._streamPapers)e.mesh.visible=!1;this._chair&&(this._chair.position.set(-1.05,0,-.2),this._chair.rotation.set(0,.12,0)),this._animateOfficePapers(0),this._animateOfficeDust(0),this._cleanupFallFx()}_ensureFallDebris(){if(this._debris)return;let e=this.game;if(!e.scene)return;let t=Y(4242),n=new pi;n.name=`intro-debris`;let r=new H({color:0xd9d2bd,roughness:.95,side:2,emissive:4866086,emissiveIntensity:.14}),i=new wl(.36,.36);this._fallTiles=[];for(let e=0;e<16;e++){let e=new V(i,r);n.add(e);let a=t()*W,o=1.15+t()*1.9;Math.hypot(Math.cos(a)*o-1.15,Math.sin(a)*o-.85)<.95&&(o+=1),this._fallTiles.push({mesh:e,ang:a,rad:o,startY:2.5+t()*.75,driftX:(t()-.5)*1.3,driftZ:(t()-.5)*1.3,rx:(t()-.5)*5.5,rz:(t()-.5)*5.5,seeded:t(),delay:t()*.55})}let a=new wl(.17,.24);this._fallPapers=[];for(let e=0;e<12;e++){let r=new V(a,this._paperMats[e%this._paperMats.length]);n.add(r);let i=t()*W,o=.85+t()*1.5;Math.hypot(Math.cos(i)*o-1.15,Math.sin(i)*o-.85)<.8&&(o+=.9),this._fallPapers.push({mesh:r,ang:i,rad:o,startY:2.05+t()*.95,driftX:(t()-.5)*.9,driftZ:(t()-.5)*.9,rx:(t()-.5)*7,rz:(t()-.5)*7,delay:t()*.7,spin:.9+t()*1.8})}this._debris=n;let o=new Float32Array(168);this._landDustParts=[];for(let e=0;e<56;e++){let n=t()*W,r=.3+t()*1.6;this._landDustParts.push({dx:Math.cos(n)*r,dz:Math.sin(n)*r,up:.05+t()*.55,s:t()}),o[e*3+1]=-50}let s=new _o;s.setAttribute(`position`,new to(o,3));let c=new gc({map:e.textures&&e.textures.glow||null,color:0xffe6a8,size:.1,sizeAttenuation:!0,transparent:!0,opacity:0,depthWrite:!1,blending:2,fog:!1});this._landDust=new xc(s,c),this._landDust.frustumCulled=!1}_cleanupFallFx(){let e=this.game;this._debris&&e.scene&&e.scene.remove(this._debris),this._landDust&&e.scene&&e.scene.remove(this._landDust),this._debris&&(this._debris.visible=!1),this._landDust&&(this._landDust.visible=!1,this._landDust.material.opacity=0)}_updateFallDebris(e,t){if(!this._debris)return;let n=this._spawn,r=E8;if(this._fallTiles)for(let i of this._fallTiles){let a=G(Math.max(0,e-i.delay*.4)/(r*.86+i.seeded*.5),0,1),o=a**1.65,s=n.x+Math.cos(i.ang)*i.rad+i.driftX*o+Math.sin(a*4+i.ang)*.18*(1-a),c=n.z+Math.sin(i.ang)*i.rad+i.driftZ*o,l=Math.max(.035,i.startY-(i.startY-.035)*o);i.mesh.position.set(s,l,c),i.mesh.rotation.set(i.rx*a+Math.sin(t*1.3+i.ang)*.2,i.ang+a*2.2,i.rz*a)}if(this._fallPapers)for(let t of this._fallPapers){let i=G(Math.max(0,e-t.delay*.5)/(r*1.25+t.delay),0,1),a=i**1.45,o=n.x+Math.cos(t.ang)*t.rad*(1-.2*a)+Math.sin(i*5+t.ang)*.3+t.driftX*a,s=n.z+Math.sin(t.ang)*t.rad*(1-.2*a)+Math.cos(i*4+t.ang)*.3+t.driftZ*a,c=Math.max(.02,t.startY-(t.startY-.015)*a+Math.sin(i*7+t.ang)*.12*(1-i));t.mesh.position.set(o,c,s),t.mesh.rotation.set(t.rx*i+t.ang,t.ang+t.spin*i*2.2,t.rz*i)}let i=this._landDust;if(i){let t=G((e-E8)/1.5,0,1),r=e>=E8&&t<1;if(i.visible=r,r){let e=i.geometry.attributes.position.array;for(let r=0;r<this._landDustParts.length;r++){let i=this._landDustParts[r],a=t*(.35+i.s*.65);e[r*3]=n.x+i.dx*a**.6*2.3,e[r*3+1]=.05+i.up*Math.sin(Math.PI*Math.min(1,t*1.05))+i.s*.12*t,e[r*3+2]=n.z+i.dz*a**.6*2.3}i.geometry.attributes.position.needsUpdate=!0,i.material.opacity=(1-t)*.8*q(0,.12,t)}}}_buildRealRoom(){this._built=!0;let e=new Si;this.scene=e,e.background=new B(591879),e.fog=new xi(657671,5.5,13);let n=b8(512,512,(e,t,n)=>{e.fillStyle=`#d7d0c1`,e.fillRect(0,0,t,n);let r=77,i=()=>(r=r*1664525+0x3c6ef35f>>>0)/4294967296;for(let r=0;r<90;r++){let r=i()*t,a=i()*n,o=20+i()*80,s=e.createRadialGradient(r,a,0,r,a,o),c=i()>.5;s.addColorStop(0,c?`rgba(120,108,92,0.07)`:`rgba(255,250,238,0.08)`),s.addColorStop(1,`rgba(0,0,0,0)`),e.fillStyle=s,e.fillRect(r-o,a-o,o*2,o*2)}x8(e,t,n,4200,`rgba(90,82,70,0.1)`,2.2),x8(e,t,n,1800,`rgba(255,252,244,0.12)`,1.6);for(let r=0;r<26;r++)e.fillStyle=`rgba(110,100,86,${.025+i()*.04})`,e.fillRect(i()*t,i()*n*.7,2+i()*10,60+i()*220)},2.4,1.4),r=new H({map:b8(512,512,(e,t,n)=>{let r=t/5,i=[`#5a4029`,`#4d3521`,`#63472d`,`#523a25`,`#5e432b`];for(let t=0;t<5;t++){e.fillStyle=i[t%i.length],e.fillRect(t*r,0,r,n);let a=900+t*31,o=()=>(a=a*1664525+0x3c6ef35f>>>0)/4294967296;for(let i=0;i<70;i++){e.strokeStyle=`rgba(${o()>.5?`30,20,12`:`150,115,80`},${.04+o()*.1})`,e.lineWidth=.6+o()*1.6;let i=t*r+o()*r;e.beginPath(),e.moveTo(i,0),e.bezierCurveTo(i+(o()-.5)*14,n*.33,i+(o()-.5)*18,n*.66,i+(o()-.5)*10,n),e.stroke()}for(let i=0;i<2;i++){let i=o()*n;e.fillStyle=`rgba(14,9,5,0.55)`,e.fillRect(t*r,i,r,3)}e.fillStyle=`rgba(10,7,4,0.75)`,e.fillRect(t*r,0,3,n)}},2.2,2.2),roughness:.5,metalness:0,envMapIntensity:.4}),i=new H({map:n,roughness:.94,metalness:0,color:0xe8e2d6}),a=new H({map:n,roughness:.96,color:0xcfc9bc}),o=new H({color:0xd9d3c6,roughness:.55,metalness:0}),s=(t,n,r,i,a,o,s,c=0,l=0,u=0,d=e)=>{let f=new V(new tl(t,n,r),i);return f.position.set(a,o,s),f.rotation.set(l,c,u),d.add(f),f},c=new V(new wl(4.7,4.5),r);c.rotation.x=-Math.PI/2,c.position.set(0,0,.3),e.add(c);let l=new V(new wl(4.7,4.5),a);l.rotation.x=Math.PI/2,l.position.set(0,2.72,.3),e.add(l);let u=new V(new wl(4.5,2.72),i);u.rotation.y=Math.PI/2,u.position.set(-2.35,1.36,.3),e.add(u);let d=new V(new wl(4.5,2.72),i);d.rotation.y=-Math.PI/2,d.position.set(2.35,1.36,.3),e.add(d);let f=new V(new wl(4.7,2.72),i);f.rotation.y=Math.PI,f.position.set(0,1.36,2.5),e.add(f),this._wallMat=new lu({vertexShader:S8,fragmentShader:C8,uniforms:{uMap:{value:n},uTear:{value:0},uBulge:{value:0},uTime:{value:0}}});let p=new V(new wl(4.7,2.72,32,20),this._wallMat);p.position.set(0,1.36,-1.9),e.add(p),this._buildLobbySet(e),this._buildDustAndPapers(e),this._lobbyGlow=new wd(0xffd47a,0,11,1.8),this._lobbyGlow.position.set(.05,1.5,-2.35),e.add(this._lobbyGlow);let m=new cd(9280184,2760984,.24);e.add(m);let h=new ef(8361672,.34);h.position.set(-1.6,2.2,2.4),e.add(h),this._cool=h;let g=new wd(0xffcb98,2.9,9,2);g.position.set(.2,1.98,.35),e.add(g),this._ceilLight=g,s(.42,.045,.42,new H({color:0xbdb6a8,roughness:.5,metalness:.3}),.2,2.695,.35);let _=new V(new rl(.17,.2,.07,20),new H({color:0xfff0d2,emissive:0xffd9a6,emissiveIntensity:2.4,roughness:.4}));_.position.set(.2,2.65,.35),e.add(_),this._domeMat=_.material,s(4.7,.13,.03,o,0,.065,-1.875),s(.03,.13,4.5,o,-2.335,.065,.3),s(.03,.13,4.5,o,2.335,.065,.3);let v=b8(128,128,(e,t,n)=>{let r=e.createRadialGradient(t/2,n/2,t*.06,t/2,n/2,t*.5);r.addColorStop(0,`rgba(0,0,0,0.92)`),r.addColorStop(.5,`rgba(0,0,0,0.55)`),r.addColorStop(1,`rgba(0,0,0,0)`),e.fillStyle=r,e.fillRect(0,0,t,n)});v.wrapS=v.wrapT=t;let y=b8(64,64,(e,t,n)=>{let r=e.createLinearGradient(0,0,0,n);r.addColorStop(0,`rgba(0,0,0,0)`),r.addColorStop(.62,`rgba(0,0,0,0.35)`),r.addColorStop(1,`rgba(0,0,0,0.85)`),e.fillStyle=r,e.fillRect(0,0,t,n)});y.wrapS=y.wrapT=t;let b=(e,t=.7)=>new Ss({map:e,color:0,transparent:!0,opacity:t,depthWrite:!1,fog:!1}),x=(t,n,r,i,a=.62,o=v)=>{let s=new V(new wl(t,n),b(o,a));return s.rotation.x=-Math.PI/2,s.position.set(r,.007,i),e.add(s),s};x(2.1,1.25,-1.18,-.92,.72),x(.95,.95,-1.05,-.18,.5),x(.95,1,1.86,-.85,.55),x(.95,.9,-1.86,.65,.5),x(.55,.55,2,.45,.42),x(4.7,.42,0,-1.72,.42,y),x(.42,4.5,-2.12,.3,.34,y),x(.42,4.5,2.12,.3,.34,y),x(4.7,.42,0,2.28,.34,y);let S=new Ss({map:y,color:0,transparent:!0,opacity:.3,depthWrite:!1,fog:!1}),C=(t,n,r,i)=>{let a=new V(new wl(t,.42),S);a.position.set(n,.21,r),a.rotation.y=i,e.add(a)};C(4.7,0,-1.868,0),C(4.5,-2.348,.3,Math.PI/2),C(4.5,2.348,.3,-Math.PI/2),C(4.7,0,2.498,Math.PI),s(.98,2.1,.07,new H({map:b8(256,512,(e,t,n)=>{e.fillStyle=`#5c3e24`,e.fillRect(0,0,t,n);let r=17,i=()=>(r=r*1664525+0x3c6ef35f>>>0)/4294967296;for(let r=0;r<120;r++){e.strokeStyle=`rgba(${i()>.5?`30,18,9`:`150,105,62`},${.06+i()*.1})`,e.lineWidth=1+i()*2;let r=i()*t;e.beginPath(),e.moveTo(r,0),e.bezierCurveTo(r+(i()-.5)*16,n*.35,r+(i()-.5)*16,n*.7,r+(i()-.5)*10,n),e.stroke()}for(let[r,i,a,o]of[[.14,.08,.72,.36],[.14,.52,.72,.38]]){let s=r*t,c=i*n,l=a*t,u=o*n;e.fillStyle=`rgba(20,11,5,0.5)`,e.fillRect(s,c,l,u),e.fillStyle=`rgba(108,76,46,0.55)`,e.fillRect(s+7,c+7,l-14,u-14),e.fillStyle=`rgba(20,11,5,0.45)`,e.fillRect(s,c,l,6),e.fillRect(s,c,6,u)}}),roughness:.58,metalness:0}),1.32,1.05,-1.855),s(.085,2.2,.11,o,.8,1.1,-1.85),s(.085,2.2,.11,o,1.84,1.1,-1.85),s(1.13,.09,.11,o,1.32,2.19,-1.85);let w=new H({color:0xb6934e,roughness:.28,metalness:.85}),T=new V(new Tl(.038,14,10),w);T.position.set(.95,1.02,-1.8),e.add(T),s(.045,.12,.012,w,.95,1.02,-1.812);let E=b8(256,320,(e,t,n)=>{e.fillStyle=`#efe9d8`,e.fillRect(0,0,t,n),e.fillStyle=`#8f3325`,e.fillRect(0,0,t,54),e.fillStyle=`#efe3c9`,e.font=`bold 30px Georgia, serif`,e.fillText(`OCTOBER`,22,38),e.strokeStyle=`rgba(60,52,40,0.4)`,e.lineWidth=1;for(let t=0;t<5;t++)for(let n=0;n<7;n++)e.strokeRect(16+n*32,74+t*42,32,42),e.fillStyle=`rgba(52,46,36,0.55)`,e.font=`14px Arial, sans-serif`,e.fillText(String(t*7+n+1),24+n*32,100+t*42);e.fillStyle=`rgba(190,40,30,0.35)`,e.beginPath(),e.arc(160,179,15,0,W),e.fill()});s(.56,.7,.03,new H({color:3811868,roughness:.5}),-1.22,1.72,-1.875);let D=new V(new wl(.5,.63),new H({map:E,roughness:.9}));D.position.set(-1.22,1.72,-1.857),e.add(D);let O=new H({color:0xe4dfd2,roughness:.45});s(.09,.13,.02,O,2.02,1.26,-1.885),s(.035,.05,.02,O,2.02,1.26,-1.872);let k=new H({color:7304810,roughness:.48,metalness:.35}),A=new H({color:5001800,roughness:.5,metalness:.35}),ee=new H({color:9071172,roughness:.9}),j=new pi;j.position.set(1.98,0,-.85),j.rotation.y=-Math.PI/2,e.add(j),s(.52,1.32,.6,k,0,.66,0,0,0,0,j);for(let e=0;e<3;e++)s(.46,.36,.02,A,0,.26+e*.41,.31,0,0,0,j),s(.16,.025,.03,w,0,.34+e*.41,.33,0,0,0,j);s(.42,.3,.42,ee,.02,1.47,0,.18,0,0,j),s(.44,.012,.07,new H({color:0xb59a6a,roughness:.7}),.02,1.624,0,.18,0,0,j);let te=new H({color:4994596,roughness:.55}),M=new H({color:3022869,roughness:.6});s(1.55,.055,.74,te,-1.18,.755,-.95),s(.06,.73,.66,M,-1.9,.365,-.95),s(.06,.73,.66,M,-.46,.365,-.95),s(1.42,.5,.04,M,-1.18,.44,-.6),s(.26,.025,.18,M,-1.05,.795,-1.1),s(.05,.24,.05,M,-1.05,.92,-1.12),s(.66,.42,.035,new H({color:855568,roughness:.35}),-1.05,1.18,-1.06,0,-.06);let ne=b8(256,160,(e,t,n)=>{e.fillStyle=`#0a1220`,e.fillRect(0,0,t,n),e.fillStyle=`#16283f`,e.fillRect(0,0,t,22),e.fillStyle=`#27456b`,e.fillRect(16,40,120,8),e.fillStyle=`#1e3552`,e.fillRect(16,58,180,6),e.fillRect(16,74,150,6),e.fillRect(16,90,200,6),e.fillStyle=`#c9a34a`,e.fillRect(16,112,64,22),e.fillStyle=`#3d6ea3`,e.fillRect(92,112,52,22)}),N=new V(new wl(.6,.36),new Ss({map:ne,fog:!1}));N.position.set(-1.05,1.18,-1.04),N.rotation.x=-.06,e.add(N),s(.44,.022,.15,new H({color:1579291,roughness:.6}),-1.05,.795,-.72,0,0,0);let re=new H({color:0xece6d6,roughness:.9});s(.24,.008,.32,re,-.62,.787,-.78,.24),s(.22,.006,.3,re,-.66,.793,-.8,-.12);let P=new V(new rl(.045,.04,.095,16),new H({color:0xd8d2c4,roughness:.35}));P.position.set(-1.58,.83,-.72),e.add(P);let ie=new H({color:9202484,roughness:.3,metalness:.8});s(.16,.025,.12,ie,-1.82,.795,-1.12),s(.022,.3,.022,ie,-1.82,.94,-1.12);let ae=new H({color:2054970,emissive:0xffb968,emissiveIntensity:.55,roughness:.5}),oe=new V(new rl(.07,.13,.12,16,1,!0,0,Math.PI),ae);oe.position.set(-1.74,1.12,-1.06),oe.rotation.set(.35,.5,0),oe.material.side=2,e.add(oe);let se=new wd(0xffb470,3.4,4.6,2);se.position.set(-1.7,1.02,-1),e.add(se),this._deskLight=se;let ce=new pi;ce.position.set(-1.05,0,-.2),ce.rotation.y=.12,e.add(ce),this._chair=ce;let le=new H({color:2500652,roughness:.85});s(.46,.055,.46,le,0,.47,0,0,0,0,ce),s(.44,.48,.05,le,0,.74,.22,0,-.08,0,ce),s(.04,.46,.04,M,-.2,.23,-.18,0,0,0,ce),s(.04,.46,.04,M,.2,.23,-.18,0,0,0,ce),s(.04,.46,.04,M,-.2,.23,.18,0,0,0,ce),s(.04,.46,.04,M,.2,.23,.18,0,0,0,ce),s(.6,.46,.52,ee,-1.86,.23,.65,.2),s(.46,.36,.42,new H({color:9926479,roughness:.9}),-1.84,.64,.62,-.15),s(.5,.012,.08,new H({color:0xb59a6a,roughness:.7}),-1.86,.464,.65,.2);let ue=new V(new rl(.17,.14,.4,16,1,!0),new H({color:3159098,roughness:.6,metalness:.4,side:2}));ue.position.set(2,.2,.45),e.add(ue);let de=b8(128,128,(e,t,n)=>{let r=e.createRadialGradient(t/2,n/2,2,t/2,n/2,t/2);r.addColorStop(0,`rgba(255,232,190,0.55)`),r.addColorStop(1,`rgba(255,232,190,0)`),e.fillStyle=r,e.fillRect(0,0,t,n)});de.wrapS=de.wrapT=t;let fe=new V(new wl(1.6,1.6),new Ss({map:de,transparent:!0,depthWrite:!1,blending:2,fog:!1}));fe.rotation.x=-Math.PI/2,fe.position.set(.2,.012,.35),e.add(fe)}_buildLobbySet(t){let r=this.game.textures||{},i=new pi;i.name=`mini-lobby`,t.add(i),this._lobbySet=i;let a=(t,r,i,a=!1)=>{if(!t)return null;let o=t.clone();return o.wrapS=o.wrapT=a?n:e,o.repeat.set(r,i),o.needsUpdate=!0,o},o=(e,t)=>{let n=a(r.wall?.base,e,t,!0);return new H({color:0xffffff,map:n,normalMap:a(r.wall?.normal,e,t,!0),roughnessMap:a(r.wall?.rough,e,t,!0),roughness:1,metalness:0,emissive:9071646,emissiveMap:n,emissiveIntensity:.3,fog:!1,envMapIntensity:.25})},s=a(r.carpet?.albedo,2.4,7.6),c=new H({map:s,color:0xffffff,normalMap:a(r.carpet?.normal,2.4,7.6),roughnessMap:a(r.carpet?.rough,2.4,7.6),roughness:.97,metalness:0,emissive:6968608,emissiveMap:s,emissiveIntensity:.2,fog:!1}),l=a(r.ceiling?.map,2,6.3),u=new H({map:l,normalMap:a(r.ceiling?.normal,2,6.3),roughnessMap:a(r.ceiling?.rough,2,6.3),roughness:1,metalness:0,emissive:5194268,emissiveMap:l,emissiveIntensity:.26,fog:!1}),d=new H({color:0xe3dcc4,roughness:.7,emissive:4867120,emissiveIntensity:.4,fog:!1}),f=new H({color:0xcfc7ad,roughness:.55,emissive:5591100,emissiveIntensity:.35,fog:!1}),p=new Ss({color:723205,fog:!1}),m=r.glow||null,h=(e,t,n,r,a,o=0,s=0,c=0)=>{let l=new V(e,t);return l.position.set(n,r,a),l.rotation.set(o,s,c),i.add(l),l},g=(e,t,n,r,i,a,o)=>h(new tl(e,t,n),r,i,a,o);h(new wl(3.8,12),c,0,.002,-7.95,-Math.PI/2),h(new wl(3.8,12),u,0,2.9,-7.95,Math.PI/2),h(new wl(12,2.9),o(5.4,1.4),-1.9,1.45,-7.95,0,Math.PI/2),h(new wl(12,2.9),o(5.4,1.4),1.9,1.45,-7.95,0,-Math.PI/2),h(new wl(3.8,2.9),o(1.9,1.4),0,1.45,-13.95),g(.05,.15,12,d,-1.865,.075,-7.95),g(.05,.15,12,d,1.865,.075,-7.95),g(.035,.02,12,f,0,2.885,-7.95);for(let e=-2.95;e>-13.6;e-=2)g(3.8,.02,.035,f,0,2.885,e);h(new wl(1.05,2.1),p,.3,1.05,-13.93),g(.1,2.22,.06,d,-.27,1.11,-13.9),g(.1,2.22,.06,d,.87,1.11,-13.9),g(1.24,.1,.06,d,.3,2.19,-13.9),h(new wl(1.05,2.1),p,1.88,1.05,-6.7,0,-Math.PI/2),g(.06,2.22,.1,d,1.85,1.11,-7.27),g(.06,2.22,.1,d,1.85,1.11,-6.13),g(.06,.1,1.24,d,1.85,2.19,-6.7);for(let e of[{x:-.55,z:-3.5,base:4.4,seed:1.3},{x:.55,z:-6.3,base:3.8,seed:2.9},{x:-.55,z:-9.1,base:3.2,seed:4.1},{x:.55,z:-11.9,base:2.6,seed:5.6}]){g(.76,.05,1.28,d,e.x,2.875,e.z);let t=new Ss({map:a(r.diffuser,1,2),color:new B(1.55,1.3,.8),fog:!1});if(h(new wl(.58,1.08),t,e.x,2.84,e.z,Math.PI/2),this._lobbyTrofferMats.push({mat:t,seed:e.seed}),m){let t=new hs(new ts({map:m,color:0xffd98a,transparent:!0,opacity:.3,depthWrite:!1,blending:2,fog:!1}));t.position.set(e.x,2.55,e.z),t.scale.set(1.8,1.25,1),i.add(t)}let n=new wd(0xffe09a,0,12,1.65);n.position.set(e.x,2.5,e.z),i.add(n),this._lobbyLights.push({light:n,base:e.base,seed:e.seed})}if(m){let e=new hs(new ts({map:m,color:0xffcc66,transparent:!0,opacity:.16,depthWrite:!1,blending:2,fog:!1}));e.position.set(.05,1.65,-11.2),e.scale.set(5.4,4.4,1),i.add(e)}this._paperMats.length||(this._paperMats=[0,1,2].map(e=>new H({map:ix(e+1),color:0xf2ecdc,roughness:.92,side:2,emissive:0x9a8a62,emissiveIntensity:.5,fog:!1})));let _=Y(5521),v=new wl(.21,.297);for(let e=0;e<26;e++){let t=new V(v,this._paperMats[e%this._paperMats.length]||new H({color:0xeee8d8,side:2,roughness:.9,fog:!1}));t.visible=!1,i.add(t),this._streamPapers.push({mesh:t,seeded:_(),speed:.11+_()*.09,phase:_(),spin:_()*W,radius:.35+_()*.95,spinRate:2.4+_()*3.2})}}_buildDustAndPapers(e){let t=this.game.textures||{};this._paperMats.length||(this._paperMats=[0,1,2].map(e=>new H({map:ix(e+1),color:0xf2ecdc,roughness:.92,side:2,emissive:0x9a8a62,emissiveIntensity:.5,fog:!1})));let n=Y(6011),r=new Float32Array(720);this._officeDustBases=[];for(let e=0;e<240;e++){let t={x:(n()-.5)*4.2,y:.15+n()*2.4,z:-1.8+n()*4.1,seed:n()};this._officeDustBases.push(t),r[e*3]=t.x,r[e*3+1]=t.y,r[e*3+2]=t.z}let i=new _o;i.setAttribute(`position`,new to(r,3));let a=new gc({map:t.glow||null,color:0xe9ddc2,size:.02,sizeAttenuation:!0,transparent:!0,opacity:.3,depthWrite:!1,blending:2,fog:!1});this._officeDust=new xc(i,a),this._officeDust.frustumCulled=!1,e.add(this._officeDust);let o=new wl(.21,.297),s=Y(7711),c=[],l=0;for(;c.length<16&&l++<300;){let e=-1.35+s()*2.7,t=-1.58+s()*2.15;e<-.32&&t<-.42||Math.hypot(e+1.05,t+.2)<.5||c.push({x:e,y:.013+c.length*2e-4,z:t})}for(let[e,t]of[[-.76,-1.05],[-1.38,-.88],[-.95,-.68],[-1.64,-.95],[-.8,-.9]])c.push({x:e,y:.795,z:t});for(let t=0;t<c.length;t++){let n=c[t],r=new V(o,this._paperMats[t%this._paperMats.length]),i=s()*W;r.position.set(n.x,n.y,n.z),r.rotation.set(-Math.PI/2,0,i),e.add(r),this._papers.push({mesh:r,hx:n.x,hy:n.y,hz:n.z,yaw:i,seed:s(),start:14+s()*2.4})}}_tearAt(e){if(e<12.9)return 0;let t=.12*q(12.9,14.6,e)+.09*q(14.7,16.6,e)+.34*q(16.6,20.6,e)+.31*q(20.6,23.1,e)+.14*q(23.1,24.5,e);return t+=.012*Math.sin(e*34)*q(12.9,14,e)*(1-q(24,24.6,e)),G(t,0,1)}_bulgeAt(e){if(e<3.8)return 0;let t=.26*q(3.8,8,e)+.035*Math.sin(e*1.7)*q(3.8,6,e);for(let[n,r]of rx)e>=n&&(t+=r*.58*Math.exp(-(e-n)*4.2)*(1-Math.exp(-(e-n)*30)));return t+=.45*q(12.6,14.8,e),t*=.25+.75*(1-q(13.4,18.5,e)),G(t,0,2.2)}_knockAt(e){let t=0;for(let[n,r]of rx)e>=n&&(t+=r*Math.exp(-(e-n)*9));return t}_captionAt(e){return e<.55?``:e<4.7?`02:14 AM. SIXTH FLOOR. EVERYONE ELSE WENT HOME.`:e<8?`THE HUM IS COMING FROM BEHIND THE WALL.`:e<12.1?`SOMETHING KNOCKS BACK.`:e<15.9?`IT IS NOT KNOCKING FROM THE HALL.`:e<19.8?`THE WALL ISN'T BREAKING. IT'S OPENING.`:e<22.7?`OLD CARPET. WET WALLPAPER. FLUORESCENT LIGHT.`:e<26.5?`IT PULLS.`:``}_flashAt(e){let t=0,n=(t,n,r)=>Math.exp(-(((e-t)/n)**2))*r;return t=Math.max(t,n(4.5,.07,.1),n(8.26,.07,.09),n(10.7,.07,.08),n(12.55,.07,.09),n(16.9,.06,.08),n(22.4,.08,.14),n(24.35,.1,.22)),e>26.55&&(t=Math.max(t,q(26.55,27.25,e))),G(t,0,1)}_stutter(e,t){return Math.sin(e*41.3+t*7.1)*Math.sin(e*13.7+t*2.9)>.34?.4:Math.sin(e*67.1+t)>.87?.22:1}_animateOfficePapers(e){for(let t of this._papers){let n=t.mesh,r=G((e-t.start)/2.4,0,1);if(e<t.start){n.visible=!0;let r=Math.max(0,1-Math.hypot(t.hx-w8.x,t.hz-w8.z)/2.2),i=.008*Math.max(0,this._knockAt(e)-.15)*r;n.position.set(t.hx,t.hy+i,t.hz),n.rotation.set(-Math.PI/2+i*4,0,t.yaw);continue}if(r>=1){n.visible=!1,n.position.y=-50;continue}n.visible=!0;let i=r*r*(3-2*r),a=t.seed*W+r*(5.5+t.seed*5),o=(.22+.55*t.seed)*Math.sin(Math.PI*Math.min(1,r*1.04))*(1-.45*r),s=K(t.hx,w8.x,i)+Math.cos(a)*o,c=K(t.hy,w8.y,i)+Math.sin(a)*o*.75+.22*Math.sin(Math.PI*r)*(.4+t.seed),l=K(t.hz,w8.z+.08,r**1.3);n.position.set(s,c,l),n.rotation.set(-Math.PI/2+r*(5.5+t.seed*3),r*(7.5+t.seed*2),t.yaw+r*6.2),n.scale.setScalar(1-.25*q(.75,1,r))}}_animateOfficeDust(e){let t=this._officeDust;if(!t)return;let n=t.geometry.attributes.position.array,r=this._officeDustBases;for(let t=0;t<r.length;t++){let i=r[t],a=i.x+Math.sin(e*.31+i.seed*40)*.12,o=i.y+Math.sin(e*.23+i.seed*17)*.07,s=i.z+Math.cos(e*.27+i.seed*23)*.12,c=G((e-(14.6+i.seed*2))/2.6,0,1);if(c>=1)o=-50;else if(c>0){let e=c*c*(3-2*c),t=i.seed*W+c*(6+i.seed*5),n=(.18+i.seed*.5)*Math.sin(Math.PI*Math.min(1,c*1.03))*(1-.4*c);a=K(a,w8.x,e)+Math.cos(t)*n,o=K(o,w8.y,e)+Math.sin(t)*n*.8,s=K(s,w8.z+.1,c**1.35)}n[t*3]=a,n[t*3+1]=o,n[t*3+2]=s}t.geometry.attributes.position.needsUpdate=!0,t.material.opacity=.26+.26*q(14,18,e)}_animateLobby(e,t,n){let r=q(.03,.75,n);for(let e=0;e<this._lobbyLights.length;e++){let n=this._lobbyLights[e],i=r>.005?this._stutter(t,n.seed):0;n.light.intensity=n.base*r*i*(.9+.1*Math.sin(t*27+e))}for(let e of this._lobbyTrofferMats){let n=r*this._stutter(t,e.seed);e.mat.color.setRGB(1.55*n,1.3*n,.8*n)}for(let t of this._streamPapers){let n=r>.01;if(t.mesh.visible=n,!n)continue;t.mesh.material.emissiveIntensity=.5+.25*r;let i=((e*t.speed+t.phase)%1+1)%1,a=K(-9.8,-1.98,i),o=t.spin+i*W*1.6+e*.6,s=t.radius*(.3+.7*Math.sin(Math.PI*i)),c=G(w8.x+Math.cos(o)*s,-1.68,1.68),l=G(1.2+Math.sin(o)*s*.6+.2*Math.sin(i*5+t.phase*9),.15,2.65);t.mesh.position.set(c,l,a),t.mesh.rotation.set(e*t.spinRate+t.phase*6,e*t.spinRate*.7,i*5+t.spin),t.mesh.scale.setScalar(.78+.3*Math.sin(Math.PI*i))}}_cueOffice(e){let t=this.game.audio;if(!t)return;let n=this._events,r=(t,r,i)=>{!n.has(t)&&e>=r&&(n.add(t),i())};r(`step1`,1.5,()=>t.playStep(`walk`,!1)),r(`step2`,2.9,()=>t.playStep(`walk`,!1)),r(`step3`,4.35,()=>t.playStep(`walk`,!1)),r(`step4`,5.85,()=>t.playStep(`walk`,!1)),r(`step5`,7.25,()=>t.playStep(`walk`,!1)),r(`creak1`,.35,()=>t.playCreak(-.3,.35)),r(`static1`,4.48,()=>t.cue(`static`,{gain:.28}));for(let e=0;e<rx.length;e++){let[n,i]=rx[e];r(`knock${e}`,n,()=>t.cue(`knock`,{gain:.5+i*.85,rate:.92+e*7%5*.035,reverb:.3}))}r(`static2`,8.42,()=>t.cue(`static`,{gain:.3})),r(`static3`,10.76,()=>t.cue(`static`,{gain:.32})),r(`rumble1`,11.9,()=>t.cue(`rumble`,{gain:.65,reverb:.1})),r(`static4`,12.6,()=>t.cue(`static`,{gain:.38})),r(`rip1`,13.1,()=>t.cue(`tear`,{gain:.7,rate:1.08,reverb:.25})),r(`rip2`,14.85,()=>t.cue(`tear`,{gain:.95,reverb:.25})),r(`rumble2`,15.6,()=>t.cue(`rumble`,{gain:.8,reverb:.1})),r(`rip3`,16.65,()=>t.cue(`tear`,{gain:.85,rate:.94,reverb:.25})),r(`static5`,17.3,()=>t.cue(`static`,{gain:.35})),r(`riser1`,18.2,()=>t.cue(`riser`,{gain:.72,reverb:.3})),r(`rip4`,20.8,()=>t.cue(`tear`,{gain:1,rate:.88,reverb:.25})),r(`riser2`,21.9,()=>t.cue(`riser`,{gain:.85,reverb:.3})),r(`whoosh1`,22.3,()=>t.playWhoosh(.62)),r(`tear5`,23.45,()=>t.cue(`tear`,{gain:.95,rate:1.15,reverb:.25})),r(`whoosh2`,23.8,()=>t.playWhoosh(.55)),r(`whoosh3`,24.9,()=>t.playWhoosh(1.08)),r(`static6`,26.2,()=>t.cue(`static`,{gain:.5})),r(`whoosh4`,26.7,()=>t.playWhoosh(1.25)),r(`pullHit`,27.15,()=>t.playWhoosh(.42))}_safeDartDistance(e,t,n,r,i=2.7){let a=this.game.world;if(!a)return 0;let o=0,s={x:0,z:0},c=Math.hypot(n,r)||1,l=n/c,u=r/c;for(let n=.15;n<=i+.001;n+=.15){let r=e+l*n,i=t+u*n;if(a.zoneAt(r,i)===`manila`||(s.x=r,s.z=i,a.resolveCircle(s,.42),Math.hypot(s.x-r,s.z-i)>.04)||!a.hasLOS(e,t,r,i,!0))break;o=n}return o}startSighting(e){let t=this.game;this.mode=`sighting`,this.active=!0,this.ownScene=!1,this.t=0,this._tl=0,this._events.clear();let n=Math.max(.5,Math.hypot(e.hx-t.player.x,e.hz-t.player.z)),r=(e.hx-t.player.x)/n,i=(e.hz-t.player.z)/n;this._sighting={hx:e.hx,hz:e.hz,playerX:t.player.x,playerZ:t.player.z,yaw0:t.yaw,pitch0:t.pitch,fov0:t.camera.fov||72,houndYaw:e.houndYaw,dartX:e.dartX??1,dartZ:e.dartZ??0,dartDist:this._safeDartDistance(e.hx,e.hz,e.dartX??1,e.dartZ??0,2.7),d0:n,ux:r,uz:i,push:G(n-2.7,.35,6.2),ok:!0},t.keys.clear(),t.crouch=!1,t.ears=!1,t.breach.hold=0,t._el.hud.classList.add(`hidden`),t._el.lockhint&&t._el.lockhint.classList.add(`hidden`),this.setOverlay({cam:`REC · LOBBY CAM · 02:47 AM`,cap:`ENTITY 8 — THE HOUND`,skip:!0,flash:0,title:``,sub:``}),t.audio.playHound(`howl`,{x:e.hx,y:1.2,z:e.hz},{gain:.9})}_updateSighting(e,t){let n=this.game,r=n.hound,i=this._sighting;if(!r||!i){this._finishSighting(!0);return}let a=this.t,o=this._events,s=1.55,c=1.45,l=2.15,u=2.62,d=3.24,f=i.hx,p=i.hz,m=q(u,d,a);if(a>=u){let e=i.dartDist??0;f=i.hx+i.dartX*e*m,p=i.hz+i.dartZ*e*m}let h=i.houndYaw+m*1.05,g=q(c,l,a),_=.05+.88*g*(1-.72*m),v=.2+.74*q(1.5,2.2,a)+.05*Math.sin(t*19)*g*(1-m);a>=u&&(v=K(v,1,m));let y=Math.exp(-(((a-.82)*9)**2)),b=Math.exp(-(((a-1.24)*11)**2)),x=Math.exp(-(((a-2.08)*10)**2));r.x=f,r.z=p,r.root.position.set(f,0,p),r.root.rotation.y=h,r.root.visible=a<3.29,r.model.update(e,t,{speed:0,rear:_,jaw:v,headYaw:Math.sin(t*1.25)*.06+(y-b)*.35+x*.22*(1-m),headPitch:.2-.02*g+.02*m,lunge:.2*g*(1-m)+.75*m,attacking:!1}),r.model.root.position.set(f,0,p),r.model.root.rotation.y=h,r.distance=Math.hypot(i.playerX-f,i.playerZ-p);let S=q(2.74,3.9299999999999997,a),C=q(0,s,a)*(1-S),w=i.playerX+i.ux*i.push*C,T=i.playerZ+i.uz*i.push*C,E=q(c,l,a)*(1-q(3.14,3.54,a)),D=1.62-.07*C+Math.sin(t*1.5)*.007-.02*E;r.headPosition(ax),ax.y-=.06;let O=1-q(2.67,2.94,a),k=K(i.hx,ax.x,O),A=K(1.05,ax.y,O),ee=K(i.hz,ax.z,O),j=Math.atan2(-(k-w),-(ee-T)),te=Math.atan2(A-D,Math.max(.4,Math.hypot(k-w,ee-T)))-.01,M=j-i.yaw0;M=Math.atan2(Math.sin(M),Math.cos(M)),n.yaw=i.yaw0+M*(1-S),n.pitch=K(te,i.pitch0,S);let ne=Math.sin(t*.9)*.01+(Math.sin(t*23)*.005+Math.sin(t*41)*.003)*E,N=Math.sin(t*1.3+.8)*.008+Math.sin(t*29)*.006*E,re=Math.sin(t*.7)*.006+.018*E*Math.sin(t*37)+.03*q(u,2.8000000000000003,a)*(1-S);n.camera.position.set(w,D,T),n.camera.rotation.set(n.pitch+N,n.yaw+ne,re),n._updateForwardVec();let P=Math.exp(-(((a-u)/.12)**2)),ie=K(K(i.fov0,44,q(.05,s,a)),i.fov0,S)+3*P;Math.abs(n.camera.fov-ie)>.02&&(n.camera.fov=ie,n.camera.updateProjectionMatrix()),a>=.78&&!o.has(`snarl`)&&(o.add(`snarl`),n.audio.playHound(`snarl`,{x:i.hx,y:1.1,z:i.hz})),a>=1.47&&!o.has(`rise`)&&(o.add(`rise`),n.audio.playHound(`growl`,{x:i.hx,y:1.2,z:i.hz},{state:`eyelock`})),a>=u&&!o.has(`shriek`)&&(o.add(`shriek`),n.audio.playHound(`shriek`,{x:i.hx+i.dartX*.6,y:1,z:i.hz+i.dartZ*.6}),n.audio.playHound(`step`,{x:i.hx,y:.1,z:i.hz},{speed:3}),n.flash=Math.max(n.flash,.16),n.flashColor=[.9,.86,.72],n.shake=Math.max(n.shake,.42)),a>=3.04&&!o.has(`cap2`)&&(o.add(`cap2`),this.setOverlay({cam:`REC · LOBBY CAM · 02:47 AM`,cap:`IT KNOWS YOU ARE HERE.`,skip:!0})),a>=u&&a<d&&(n.flash=Math.max(n.flash,.035+.03*Math.sin(t*60))),a>=4.05&&this._finishSighting(!1)}_finishSighting(e){let t=this.game,n=this._sighting,r=t.hound;if(this.active=!1,this.mode=null,this._sighting=null,t.camera.fov=72,t.camera.updateProjectionMatrix(),r&&n){let e={x:n.hx,z:n.hz};t.world.resolveCircle(e,.42),r.x=e.x,r.z=e.z,r.yaw=Math.atan2(t.player.x-r.x,t.player.z-r.z),r.activated=!0,r.root.visible=!0,r.root.position.set(r.x,0,r.z),r.root.rotation.y=r.yaw,r.state=`retreat`,r.retreatTimer=2.6,r.retreatPicked=!1,r.speed=0,r.waypoints=[],r.repathTimer=0,r.idleTimer=0,r.lostTimer=0,r.gaze=0,r.gazeHold=0,r.gazeImmune=4.5,r.finalChase=!1,r.distance=Math.hypot(t.player.x-r.x,t.player.z-r.z),r.debugLabel=`retreat (after sighting)`}t.yaw=n?n.yaw0:t.yaw,t.pitch=n?n.pitch0:t.pitch,t.syncCameraImmediate(),this.setOverlay({show:!1}),t._el.hud.classList.remove(`hidden`),t.state=`playing`,t.last=performance.now(),t.houndTriggered=!0,t.houndCooldown=0,t.updateLockHint(),t.toast(e?`IT IS OUT THERE. IT KNOWS YOU ARE HERE.`:`IT MELTS BACK INTO THE DARK. IT KNOWS YOU ARE HERE.`,{kind:`danger`,duration:5e3}),t.updateHud(.016,!0)}update(e,t){this.active&&(this.t+=e,this.mode===`intro`?this._updateIntro(e,t):this.mode===`sighting`&&this._updateSighting(e,t))}_updateIntro(e,t){this._phase===`office`?this._updateOffice(this.t,t):(this._tl+=e,this._updateFall(t))}_updateOffice(e,t){let n=this.game,r=this.camera;this._cueOffice(e);let i=this._tearAt(e),a=this._bulgeAt(e),o=this._knockAt(e),s=q(21.2,24.2,e);this._wallMat&&(this._wallMat.uniforms.uTear.value=i,this._wallMat.uniforms.uBulge.value=a,this._wallMat.uniforms.uTime.value=t),this._animateOfficePapers(e),this._animateOfficeDust(e),this._animateLobby(e,t,i);let c=1;for(let[t,n]of[[4.4,.4],[8.18,.5],[10.58,.55],[12.43,.6],[14.05,.68]])e>t&&e<t+n&&(c*=.25+.65*Math.abs(Math.sin((e-t)*38)));if(e>15.2){let t=q(15.2,17.4,e);c=t>=1?0:(1-t)*(.35+.65*Math.abs(Math.sin(e*41)))}this._ceilLight&&(this._ceilLight.intensity=2.9*Math.max(0,c)),this._domeMat&&(this._domeMat.emissiveIntensity=2.4*Math.max(.03,c));let l=1;if(e>11.9&&(l=Math.max(0,1-q(11.9,13.1,e))*(.55+.45*Math.abs(Math.sin(e*33)))),this._deskLight&&(this._deskLight.intensity=3.4*l),this._cool&&(this._cool.intensity=.34*(1-.82*i)*(1-.45*q(15,18.5,e))),this._lobbyGlow&&(this._lobbyGlow.intensity=10.5*q(.03,.72,i)*(.9+.1*Math.sin(e*27))*(1+.5*s)),this._chair){let t=o+s*.9;this._chair.position.set(-1.05+Math.sin(e*53)*.012*t,0,-.2+s*.16+Math.cos(e*47)*.02*t),this._chair.rotation.set(Math.sin(e*61)*.015*t,.12+Math.sin(e*43)*.07*t,Math.sin(e*57)*.03*t)}let u=q(1.2,8,e),d=K(.14,.035,u),f=K(1.86,.95,u);f=K(f,.72,q(8,13.2,e)),f=K(f,.34,q(13.2,17.6,e)),f=K(f,.05,q(17.6,21.8,e)),f=K(f,-.82,s*s);let p=q(24.2,25.7,e);f=K(f,-4.9,p),d=K(d,w8.x,q(20.5,24.4,e));let m=1.58,h=(1-q(7.4,8.6,e))*q(1,1.9,e);if(u>0&&h>.001){let t=e*6.9;m+=Math.abs(Math.sin(t))*.018*h-.007*h,d+=Math.sin(t)*.018*h}if(m=K(m,1.35,q(21.5,24.3,e)),e>24.2){let t=q(24.2,25,e);m+=Math.sin(e*7.5)*.05*t,d+=Math.sin(e*5.1)*.13*t}let g=.0032+.003*q(8,13,e)+o*.013+q(22,24,e)*.045+(e>24.2?.055:0);d+=(Math.sin(e*39.1)+.5*Math.sin(e*61.7))*g,m+=(Math.sin(e*43.7+1.3)+.5*Math.sin(e*71.3))*g;let _=q(23.6,24.8,e),v=K(w8.x,Math.sin(e*2.3)*.15,_),y=K(1.36+.04*Math.sin(e*1.2),2.15+.35*Math.sin(e*2.1),_),b=K(w8.z,-9.5,_),x=Math.atan2(-(v-d),-(b-f)),S=Math.atan2(y-m,Math.max(.4,Math.hypot(v-d,b-f)));x+=Math.sin(e*.83)*.012+Math.sin(e*.41+1.2)*.01+Math.sin(e*47.3)*g*.9,S+=Math.sin(e*.67+.4)*.008+Math.cos(e*53.1)*g*.8;let C=Math.sin(e*.9)*.006+Math.sin(e*37.1)*g*.5;if(C+=q(22.4,24.3,e)*(.2+.14*Math.sin(e*6.3)),e>24){let t=q(24,27.4,e);C+=t*(1.15+.75*Math.sin(e*1.7+.5)),S+=t*.25*Math.sin(e*2.3),x+=t*.32*Math.sin(e*1.9+1)}let w=62+4*q(13.5,21.5,e)+16*q(21.8,24.6,e)+12*q(24.6,26.8,e);if(r.position.set(d,m,f),r.rotation.set(S,x,C),Math.abs(r.fov-w)>.01&&(r.fov=w,r.updateProjectionMatrix()),n.fadeValue=1-q(0,1.9,e),e>=T8){this._enterFall(t);return}let T=i>.5&&Math.sin(e*19)>.35?`REC · SIGNAL UNSTABLE`:`REC · OFFICE 6B · 02:14 AM`;this.setOverlay({cam:T,cap:this._captionAt(e),skip:!0,flash:this._flashAt(e),title:``,sub:``})}_enterFall(e){let t=this.game;this._phase=`fall`,this._tl=0,this.ownScene=!1,this._wallMat&&(this._wallMat.uniforms.uTear.value=1,this._wallMat.uniforms.uBulge.value=0),this._lobbyGlow&&(this._lobbyGlow.intensity=0);for(let e of this._lobbyLights)e.light.intensity=0;this._officeDust&&(this._officeDust.visible=!1);for(let e of this._papers)e.mesh.visible=!1,e.mesh.position.y=-50;for(let e of this._streamPapers)e.mesh.visible=!1;this._ensureFallDebris(),this._debris&&(this._debris.visible=!0,t.scene&&t.scene.add(this._debris)),this._landDust&&(this._landDust.visible=!1,t.scene&&t.scene.add(this._landDust)),t.fadeColor=[.02,.016,.012],t.fadeValue=0,t.flash=1,t.flashColor=[1,.9,.62],t.camera.fov=84,t.camera.updateProjectionMatrix(),this._landed=!1,t.audio.cue(`static`,{gain:.5}),t.audio.playWhoosh(.58),this._updateFall(e)}_updateFall(e){let t=this.game,n=this._spawn,r=t.camera,i=this._tl;t.fadeValue=0,t.fadeColor=[0,0,0];let a=n.x,o=1.62,s=n.z,c=n.yaw,l=.015,u=0,d=0,f=72;if(i<E8){let e=G(i/E8,0,1),r=e**1.55;a=K(n.x-1.15,n.x,q(0,1,e)),s=K(n.z-.85,n.z,q(0,1,e)),o=K(2.68,.36,r);let p=1-e;c=n.yaw+p*(1.9+1.4*Math.cos(e*6.8+.4)),l=K(.62,.2,e)+Math.sin(e*8.8)*.34*p,u=K(1.05,.64,e)+Math.sin(e*6.4+.5)*.62*p,f=K(84,76,e),d=(1-Math.min(1,i/.9))**2.1,i>.3&&!this._events.has(`fallWhoosh`)&&(this._events.add(`fallWhoosh`),t.audio.playWhoosh(.36))}else if(i<3.4){let e=(i-E8)/.3;a=n.x,s=n.z,o=.36+.12*Math.sin(e*Math.PI),c=n.yaw,l=.2,u=K(.64,.95,e),f=76,d=.42*(1-e)}else if(i<4.5){let t=(i-E8)/ex,r=q(0,1,t);a=n.x,s=n.z,o=K(.36,.33,r)+.004*Math.sin(e*3.1),c=n.yaw+Math.sin(t*Math.PI)*.06,l=K(.2,.26,r)+.015*Math.sin(e*1.7),u=K(.95,1.06,r)-q(.72,1,t)*.22,f=K(76,72,r)}else if(i<6.2){let e=G((i-E8-ex)/tx,0,1),r=q(0,1,e);a=n.x,s=n.z,o=K(.33,1.62,r)+Math.sin(e*Math.PI*2)*.018,c=n.yaw,l=K(.26,.015,r)+Math.sin(e*Math.PI)*.05,u=K(.84,0,e**.8)+Math.sin(e*Math.PI*2)*.035*(1-e),f=72,!this._events.has(`riseCue`)&&e>.02&&(this._events.add(`riseCue`),t.audio.cue(`push`,{gain:.9})),!this._events.has(`riseStep1`)&&e>.42&&(this._events.add(`riseStep1`),t.audio.playStep(`crouch`,!1)),!this._events.has(`riseStep2`)&&e>.78&&(this._events.add(`riseStep2`),t.audio.playStep(`walk`,!1))}else{let t=i-6.2,r=q(0,1,t/nx);a=n.x,s=n.z,o=1.62+Math.sin(e*1.8)*.006,c=n.yaw+Math.sin(e*.41)*.022*r,l=.015+Math.sin(t*Math.PI)*.012+Math.sin(e*.7)*.004,u=Math.sin(e*.5)*.004,f=72}let p=i>=E8?Math.max(0,1-(i-E8)/.7):0;if(p>.001){let t=.07*p*p;a+=Math.sin(e*57.1)*t,o+=Math.sin(e*63.7+1.1)*t*.8,u+=Math.sin(e*49.3)*t*.5}r.position.set(a,o,s),r.rotation.set(l,c,u),Math.abs(r.fov-f)>.01&&(r.fov=f,r.updateProjectionMatrix()),!this._landed&&i>=E8&&(this._landed=!0,t.shake=1,t.flash=.5,t.flashColor=[1,.9,.66],t.audio.cue(`impact`,{gain:1}),t.audio.playStep(`sprint`,!0),t.audio.cue(`tinnitus`,{gain:.5})),this._updateFallDebris(i,e);let m=``,h=``,g=``,_=!1,v=`REC · SIGNAL LOST`;i>=E8&&(v=`REC · LEVEL 0`,i<5?g=`THE FLOOR IS CARPET. IT GOES ON FOREVER.`:i<7.550000000000004&&(g=`YOU ARE NOT IN THE OFFICE ANYMORE.`)),i>=7.550000000000004&&(m=`LEVEL 0`,h=`THE LOBBY`,g=`FIND THE FLICKERING WALL.`,_=!0,v=`REC · LEVEL 0`,this._events.has(`titleCue`)||(this._events.add(`titleCue`),t.audio.fadeToExplore(),t.audio.cue(`rumble`,{gain:.3}))),i>=13.650000000000006&&(g=h=m=``);let y=i>=14.350000000000001;this.setOverlay({show:!y,cam:v,cap:g,title:m,sub:h,skip:!0,flash:d,titleBig:_}),i>=14.899999999999999&&this._finishIntro(!1)}_finishIntro(e){let t=this.game;this.active=!1,this.ownScene=!1,this.mode=null,this._phase=null,this.camera.fov=62,this.camera.updateProjectionMatrix(),this._wallMat&&(this._wallMat.uniforms.uTear.value=0,this._wallMat.uniforms.uBulge.value=0),this._lobbyGlow&&(this._lobbyGlow.intensity=0);for(let e of this._lobbyLights)e.light.intensity=0;this._cleanupFallFx(),this.setOverlay({show:!1,flash:0,cam:``,cap:``,title:``,sub:``}),t.audio&&t.audio.fadeToExplore&&t.audio.fadeToExplore(),t.enterFromIntro(!!e)}skip(){this.active&&(this.mode===`intro`?this._finishIntro(!0):this.mode===`sighting`&&this._finishSighting(!0))}clear(){this.active=!1,this.mode=null,this.ownScene=!1,this._sighting=null,this.setOverlay({show:!1})}},sx=[{id:`level0`,number:0,name:`The Lobby`,alias:`Threshold`,tagline:`The Yellow Hell`,available:!0,create:e=>function(e){return new cy(e)}(e)},{id:`level1`,number:1,name:`Habitable Zone`,alias:`The Habitable Zone`,tagline:`Endless concrete and dying lights`,available:!0,create:e=>function(e){return new l8(e)}(e)},{id:`level2`,number:2,name:`Abandoned Utility Halls`,alias:`Unmapped`,tagline:`Registered — not yet mapped`,available:!1,create:null}];function cx(e){return sx.find(t=>t.id===e)||null}function lx(e,t){let n=cx(e);return!n||!n.available||!n.create?null:n.create(t)}var ux=`qynl_backrooms_save_v1`,dx=`qynl_backrooms_settings_v1`,fx=e=>document.getElementById(e),px=(e,t,n)=>e+(t-e)*n,mx={spawn:`THE LOBBY`,normal:`THE LOBBY`,arch:`ARCH PASSAGE`,blackout:`BLACKOUT`,red:`RED ROOM`,manila:`MANILA ROOM · SAFE`,exit:`THE BREACH`,wet:`FLOODED ROOM`,storage:`CRATE STORE`,dark:`DEAD-LIGHT ROOM`},hx={arch:`ARCH PASSAGE — PALE, QUIET, WRONG.`,blackout:`BLACKOUT — THE LIGHTS ARE DEAD HERE. USE [F].`,red:`RED ROOM — DO NOT STAY LONG.`,manila:`THE MANILA ROOM — NOTHING FOLLOWS YOU IN HERE.`,exit:`THE BREACH — THE WALL THAT FLICKERS. HOLD [E].`,wet:`FLOODED ROOM — THE CEILING IS COMING DOWN. WATCH THE WATER.`,storage:`CRATE STORE — BOXES WITH NO LABELS. LISTEN BEFORE YOU SWITCH ON A LIGHT.`,dark:`DEAD-LIGHT ROOM — NO LAMPS. USE YOUR CAMCORDER LIGHT [F].`},gx={hall:`THE HALLS`,corridor:`THE CORRIDORS`,office:`OFFICE`,rubber:`RUBBER ROOM`,brick:`BRICK ROOM`,infirmary:`INFIRMARY`,art:`PAINTING ROOM`,base:`M.E.G. BASE ALPHA · SAFE`,exit2:`SERVICE PASSAGE · LEVEL 2`},_x={corridor:`THE CORRIDORS — QUIETER, DIMMER, SAFER. GREEN SIGNS SHOW THE WAY.`,exit2:`SERVICE PASSAGE — THE PIPES AND DIALS THICKEN. LEVEL 2 IS AHEAD.`,office:`OFFICE — COLD LIGHT, AN OLD COMPUTER, AND A NOTE ON THE DESK.`,infirmary:`INFIRMARY — CLEAN SHEETS AND A QUIET BED. REST A MOMENT.`,rubber:`RUBBER ROOM — ONE CHAIR. NOTHING ELSE.`,brick:`BRICK ROOM — OLD BRICKS, A FUSE BOX, AND A DRAIN.`,art:`PAINTING ROOM — SOMEBODY HUNG THESE FOR A REASON.`};function vx(e){let t=Math.max(0,Math.floor(e)),n=Math.floor(t/60),r=t%60;return`${String(n).padStart(2,`0`)}:${String(r).padStart(2,`0`)}`}function yx(e){return{seed:e>>>0,notesRead:new Set,bottlesTaken:new Set,bottles:1,maxBottles:3,composure:100,checkpoint:null,deaths:0,time:0,exitEntered:!1,visitedZones:new Set([`spawn`]),finished:!1,warned50:!1,warned25:!1,sightingSeen:!1,level:`level0`,cratesOpened:0,flickers:0}}function bx(){let e=window.devicePixelRatio||1,t={sensitivity:1,volume:.85,quality:(navigator.hardwareConcurrency||8)<=4||e>2.2?`low`:`high`};try{let e=JSON.parse(localStorage.getItem(dx)||`null`);if(e&&typeof e==`object`)return{sensitivity:G(Number(e.sensitivity)||1,.4,2),volume:G(Number.isFinite(e.volume)?e.volume:.85,0,1),quality:e.quality===`low`?`low`:`high`}}catch{}return t}function xx(){try{let e=JSON.parse(localStorage.getItem(ux)||`null`);return!e||e.v!==1||typeof e.seed!=`number`||!e.checkpoint||typeof e.checkpoint.x!=`number`||typeof e.checkpoint.z!=`number`?null:e}catch{return null}}var Sx=new class{constructor(){this.canvas=fx(`gl`),this.settings=bx(),this.audio=new ov,this.textures=null,this.postfx=null,this.renderer=null,this.camera=null,this.scene=null,this.world=null,this.items=null,this.hound=null,this.shades=null,this.layout=null,this.spot=null,this.cine=null,this.levelId=`level0`,this.state=`boot`,this.busy=!1,this.time=0,this.last=0,this.run=null,this.logReturn=`playing`,this.openNoteData=null,this.player={x:0,z:0},this.yaw=0,this.pitch=0,this.vel={x:0,z:0},this.keys=new Set,this.crouch=!1,this.crouchBlend=0,this.ears=!1,this.sprinting=!1,this.stamina=100,this.exhausted=!1,this.staminaDelay=0,this.eyeH=1.62,this.bobPhase=0,this.moveK=0,this.footAccum=0,this.wasMoving=!1,this.lightOn=!1,this.shake=0,this.flash=0,this.flashColor=[1,.96,.86],this.fadeValue=0,this.fadeColor=[0,0,0],this.spike={phase:`idle`,timer:0,cooldown:16+Math.random()*6,target:0},this.buzzLevel=0,this.breach={hold:0,near:!1},this.houndTriggered=!1,this.houndCooldown=0,this.lastHoundState=`dormant`,this.simZone=`normal`,this.postDanger=0,this.eyelockGlow=0,this.zoneDamp={red:0,blackout:0,manila:0},this.dying=null,this.endingOut=null,this.saveTick=0,this.targetItem=null,this.lastPromptSig=``,this.gazeTaught=!1,this.flicker={phase:`idle`,timer:0,cooldown:24,dark:0,count:0,maxShades:3,cue1:!1,drip:0},this.flickerDark=0,this.crateTimer=3,this._enterFx=0,this._spikeWarn=``,this._drawCue={light:!1,run:!1,cd:0},this.ptrLocked=!1,this.dragging=!1,this.canPointerLock=typeof this.canvas.requestPointerLock==`function`,this.lockFailed=!1,this.lockPending=!1,this._mouseAvg=10,this._mouseSkipEvent=!1,this._fwd=new z(0,0,-1),this._tmpV=new z,this._fh={x:0,z:0},this._el=this._bindUi(),this._bindEvents(),this._frame=this._frame.bind(this)}_bindUi(){let e=`gl.boot.boot-fill.boot-step.title.btn-continue.continue-meta.seed-input.btn-dice.btn-start.sel-quality.rng-sens.out-sens.pause.btn-resume.btn-pause-log.btn-pause-restart.btn-pause-title.pause-stats.pause-sens.pause-sens-out.pause-vol.pause-vol-out.pause-quality.fieldlog.btn-log-close.log-grid.log-progress.log-seed.note.note-paper.note-tag.note-title.note-body.note-sign.note-progress.death.death-kicker.death-title.death-text.death-stats.btn-respawn.btn-death-title.ending.ending-stats.ending-registry.btn-ending-new.btn-ending-title.hud.hud-seed.hud-signal.signal-bars.signal-text.rec-time.crosshair.hud-gaze.gaze-label.gaze-fill.gaze-sub.hud-spike.spike-warn.spike-fill.spike-sub.hud-prompt.prompt-key.prompt-text.hud-breach.breach-fill.breach-label.hud-ears.toasts.sanity-val.sanity-fill.stamina-val.stamina-fill.chip-water.chip-notes.chip-zone.chip-light.hud-keys.lockhint.lockhint-text.hud-vitals.pause-credit.hud-level.log-title.log-foot.pause-title.pause-quote.ending-kicker.ending-title.ending-name.ending-status.ending-text.ending-credit`.split(`.`),t={};for(let n of e)t[n]=fx(n);return t.signalBars=t[`signal-bars`]?[...t[`signal-bars`].children]:[],t}async init(){try{this.renderer=new S1({canvas:this.canvas,antialias:!1,alpha:!1,stencil:!1,powerPreference:`high-performance`})}catch{this._bootFail(`WebGL could not start in this browser. Try a desktop browser with hardware acceleration on.`);return}this.renderer.outputColorSpace=ft,this.renderer.toneMapping=4,this.renderer.toneMappingExposure=1,this.renderer.setClearColor(328707,1),this.camera=new bd(72,window.innerWidth/window.innerHeight,.045,120),this.camera.rotation.order=`YXZ`,this.scene=new Si,this.camera.position.set(2,1.6,2.35),this.scene.add(this.camera),this.spot=new Sd(0xffeccb,0,19,.5,.68,1.45),this.spot.position.set(.16,-.12,.05),this.spot.target.position.set(0,-.04,-1),this.camera.add(this.spot),this.camera.add(this.spot.target),this.applyResolution(),window.addEventListener(`resize`,()=>this.onResize()),this.setBoot(.02,`Waking up on the carpet…`);let e=()=>new Promise(e=>setTimeout(e,0)),t=0;this.textures=await ev(this._aniso(),e=>{t++,this.setBoot(.04+Math.min(t,9)*.05,e)}),await e();let n=0;await this.audio.prepare(e=>{n++,this.setBoot(.5+Math.min(n,8)*.022,e)}),await e();let r=new URLSearchParams(window.location.search).get(`seed`),i=xx(),a;a=r?i0(r):i?i.seed>>>0:i0(``),this._el[`seed-input`].value=r0(a),this._syncSettingsUi(),await this.buildSession(a,`level0`,(e,t)=>this.setBoot(.72+e*.28,t)),this.postfx=new wv(this.renderer,this.scene,this.camera,{quality:this.settings.quality}),this.cine=new ox(this),this.applyResolution(),this.hideBoot(),this._el.title.classList.remove(`hidden`),this.state=`title`,this.resetTitleCamera(),this.updateContinueButton(),this.audio.volume!==this.settings.volume&&this.audio.setVolume(this.settings.volume),this.last=performance.now(),requestAnimationFrame(this._frame)}_bootFail(e){let t=this._el?this._el[`boot-step`]:fx(`boot-step`);t&&(t.textContent=e)}_aniso(){try{return Math.min(8,this.renderer.capabilities.getMaxAnisotropy())}catch{return 4}}computePixelRatio(){let e=window.devicePixelRatio||1;return this.settings.quality===`low`?Math.min(e,1):Math.min(e,1.5)}applyResolution(){let e=window.innerWidth,t=window.innerHeight,n=this.computePixelRatio();this.renderer&&(this.renderer.setPixelRatio(n),this.renderer.setSize(e,t,!1)),this.camera&&(this.camera.aspect=e/Math.max(1,t),this.camera.updateProjectionMatrix()),this.postfx&&this.postfx.setSize(e,t,n),this.cine&&this.cine.resize(e,t)}onResize(){this.applyResolution()}async buildSession(e,t=`level0`,n=()=>{}){let r=cx(t);if(!r||!r.available)throw Error(`Level registry has no playable ${t} entry.`);let i=lx(t,e);if(!i)throw Error(`Could not create ${t} layout.`);let a=t===`level1`;this.disposeSession();let o=new Si,s=this.settings.quality,c=new d6(o,i,this.textures,{chunkRadius:s===`low`?2:3,quality:s}),l=new f6(o,i,this.textures),u=a?null:new bb({scene:o,world:c,layout:i,textures:this.textures,onEvent:(e,t)=>this.onHoundEvent(e,t)}),d=a?new y8({scene:o,world:c,layout:i,onEvent:(e,t)=>this.onShadeEvent(e,t)}):null;o.add(this.camera),this.spot.intensity=0,this.scene=o,this.world=c,this.items=l,this.hound=u,this.shades=d,this.layout=i,this.levelId=t;let f=i.spawn.x,p=i.spawn.z,m=a?`Streaming chunks around the Halls…`:`Streaming chunks around the Lobby…`;n(0,m),await c.preload(f,p,e=>n(e,m)),this.simZone=i.initialZone||`spawn`,this.lastHoundState=`dormant`,this._syncLevelUi(),this.postfx&&(this.postfx.setScene(o,this.camera),this.postfx.setQuality(s))}disposeSession(){if(this.hound)try{this.hound.deactivate()}catch{}this.shades&&this.shades.reset(),this.scene&&(this.scene.remove(this.camera),this.scene.traverse(e=>{(e.isMesh||e.isPoints)&&e.geometry&&e.geometry.dispose()})),this.scene=null,this.world=null,this.items=null,this.hound=null,this.shades=null,this.layout=null}_syncLevelUi(){let e=this._el,t=this.layout;if(!e||!t)return;let n=t.id===`level1`,r=t.number??+!!n;e[`hud-level`]&&(e[`hud-level`].textContent=`LEVEL ${r} — ${String(t.name||``).toUpperCase()}`),e[`log-title`]&&(e[`log-title`].textContent=`NOTES FROM LEVEL ${r}`),e[`log-foot`]&&(e[`log-foot`].textContent=n?`Level 1 holds nine notes: the Halls, the Corridors, the small rooms and Base Alpha. They stay in your log after you wake. Reading them takes time you may not have.`:`The Lobby holds eight notes, spread across the route and its side rooms. They stay in your log after you wake at a mark. Reading them takes time you may not have.`),e[`pause-title`]&&(e[`pause-title`].textContent=n?`THE LIGHTS FALTER`:`THE HUM CONTINUES`),e[`pause-quote`]&&(e[`pause-quote`].textContent=n?`“The strip lights die at random here. When they do, the dullers come out. Find a green exit door. Do not run.”`:`“If you are not careful, the Lobby will not let you go. There is nothing behind the walls. Do not listen to the hum.”`)}_notesFound(e=this.layout){if(!e||!this.run)return 0;let t=0;for(let n of e.notes||[])this.run.notesRead.has(n.id)&&t++;return t}setBoot(e,t){let n=this._el||{},r=n[`boot-fill`]||fx(`boot-fill`),i=n[`boot-step`]||fx(`boot-step`);r&&(r.style.width=`${Math.round(G(e,0,1)*100)}%`),i&&t&&(i.textContent=t)}showBoot(e){let t=this._el;t.title.classList.add(`hidden`),t.pause.classList.add(`hidden`),t.fieldlog.classList.add(`hidden`),t.note.classList.add(`hidden`),t.death.classList.add(`hidden`),t.ending.classList.add(`hidden`),t.hud.classList.add(`hidden`),t.lockhint.classList.add(`hidden`),t.boot.classList.remove(`hidden`),this.setBoot(.03,e||`Working…`)}hideBoot(){this._el.boot.classList.add(`hidden`)}toast(e,{kind:t=`info`,duration:n=4200}={}){let r=this._el.toasts;if(!r)return;let i=document.createElement(`div`);for(i.className=`toast toast-${t}`,i.textContent=e,r.appendChild(i);r.children.length>4;)r.removeChild(r.firstChild);window.setTimeout(()=>{i.parentNode===r&&i.classList.add(`out`),window.setTimeout(()=>{i.parentNode===r&&r.removeChild(i)},420)},n)}_syncSettingsUi(){let e=this._el;e[`sel-quality`]&&(e[`sel-quality`].value=this.settings.quality),e[`rng-sens`]&&(e[`rng-sens`].value=String(this.settings.sensitivity)),e[`out-sens`]&&(e[`out-sens`].textContent=Number(this.settings.sensitivity).toFixed(2)),e[`pause-sens`]&&(e[`pause-sens`].value=String(this.settings.sensitivity)),e[`pause-sens-out`]&&(e[`pause-sens-out`].textContent=Number(this.settings.sensitivity).toFixed(2)),e[`pause-vol`]&&(e[`pause-vol`].value=String(this.settings.volume)),e[`pause-vol-out`]&&(e[`pause-vol-out`].textContent=`${Math.round(this.settings.volume*100)}%`),e[`pause-quality`]&&(e[`pause-quality`].value=this.settings.quality)}saveSettings(){try{localStorage.setItem(dx,JSON.stringify(this.settings))}catch{}}updateLockHint(){let e=this._el.lockhint;if(!e)return;let t=this.state===`playing`&&!this.ptrLocked;if(e.classList.toggle(`hidden`,!t),t){let e=`CLICK TO GRAB THE MOUSE — ESC TO RELEASE`;this.canPointerLock?this.lockFailed&&(e=`CLICK TO GRAB THE MOUSE — OR DRAG TO LOOK`):e=`DRAG TO LOOK AROUND — WASD TO MOVE — ESC TO PAUSE`;let t=this._el[`lockhint-text`];t&&t.textContent!==e&&(t.textContent=e)}}requestLock(){if(!this.canPointerLock||this.ptrLocked||this.lockPending)this.updateLockHint();else{this.lockPending=!0,clearTimeout(this._lockTimer),this._lockTimer=setTimeout(()=>{this.ptrLocked||(this.lockPending=!1,this.updateLockHint())},1200);try{let e=this.canvas.requestPointerLock();e&&typeof e.catch==`function`&&e.catch(()=>{clearTimeout(this._lockTimer),this.lockPending=!1,this.lockFailed=!0,this.ptrLocked=!1,this.updateLockHint()})}catch{clearTimeout(this._lockTimer),this.lockPending=!1,this.lockFailed=!0,this.updateLockHint()}}}exitLock(){if(clearTimeout(this._lockTimer),this.lockPending=!1,document.pointerLockElement===this.canvas)try{document.exitPointerLock()}catch{}this.ptrLocked=!1}_bindEvents(){let e=this._el;e[`btn-start`].addEventListener(`click`,()=>this.onStartClick()),e[`btn-continue`].addEventListener(`click`,()=>this.onContinueClick()),e[`btn-dice`].addEventListener(`click`,()=>{e[`seed-input`].value=r0(i0(``)),this.audio.start().catch(()=>{}),this.audio.uiClick()}),e[`seed-input`].addEventListener(`keydown`,t=>{t.key===`Enter`&&(t.preventDefault(),e[`seed-input`].blur(),this.onStartClick()),t.stopPropagation()}),e[`seed-input`].addEventListener(`blur`,()=>{e[`seed-input`].value=r0(i0(e[`seed-input`].value))}),e[`sel-quality`].addEventListener(`change`,e=>this.setQualitySetting(e.target.value)),e[`rng-sens`].addEventListener(`input`,e=>this.setSensitivity(e.target.value)),e[`btn-resume`].addEventListener(`click`,()=>this.resumeGame()),e[`btn-pause-log`].addEventListener(`click`,()=>this.openLogFromPause()),e[`btn-pause-restart`].addEventListener(`click`,()=>this.restartRun()),e[`btn-pause-title`].addEventListener(`click`,()=>this.quitToTitle()),e[`pause-sens`].addEventListener(`input`,e=>this.setSensitivity(e.target.value)),e[`pause-vol`].addEventListener(`input`,e=>this.setVolume(e.target.value)),e[`pause-quality`].addEventListener(`change`,e=>this.setQualitySetting(e.target.value)),e[`btn-log-close`].addEventListener(`click`,()=>this.closeLog()),e.note.addEventListener(`click`,()=>this.closeNote()),e[`btn-respawn`].addEventListener(`click`,()=>this.respawnFromDeath()),e[`btn-death-title`].addEventListener(`click`,()=>this.quitToTitle()),e[`btn-ending-new`].addEventListener(`click`,()=>this.newSeedFromEnding()),e[`btn-ending-title`].addEventListener(`click`,()=>this.quitToTitle()),window.addEventListener(`keydown`,e=>this.onKeyDown(e)),window.addEventListener(`keyup`,e=>{this.keys.delete(e.code)}),window.addEventListener(`blur`,()=>{this.keys.clear(),this.dragging=!1}),window.addEventListener(`pointerdown`,()=>{this.state===`cutscene`&&this.cine?(this.audio.start().catch(()=>{}),this.cine.skip()):this.state===`dying`&&this.skipDying()},!0),window.addEventListener(`mousemove`,e=>{if(this.state!==`playing`||!(this.ptrLocked||this.dragging))return;let t=e.movementX||0,n=e.movementY||0;if(t===0&&n===0)return;if(this.ptrLocked){if(this._mouseSkipEvent){this._mouseSkipEvent=!1;return}let e=Math.max(Math.abs(t),Math.abs(n)),r=Math.max(150,this._mouseAvg*11);if(this._mouseAvg=this._mouseAvg*.9+Math.min(e,80)*.1,e>r)return}let r=this.settings.sensitivity*.00165;this.yaw-=t*r,this.pitch=G(this.pitch-n*r,-1.45,1.45)}),window.addEventListener(`mouseup`,()=>{this.dragging=!1}),this.canvas.addEventListener(`mousedown`,e=>{e.button===0&&(this.audio.start().catch(()=>{}),this.state===`cutscene`?this.cine&&this.cine.skip():this.state===`dying`?this.skipDying():this.state===`endingOut`?this.skipEnding():this.state===`playing`&&(this.ptrLocked||(this.dragging=!0,this.requestLock())))}),this.canvas.addEventListener(`contextmenu`,e=>e.preventDefault()),document.addEventListener(`pointerlockchange`,()=>{let e=document.pointerLockElement===this.canvas;this.ptrLocked=e,clearTimeout(this._lockTimer),this.lockPending=!1,e?(this.lockFailed=!1,this._mouseSkipEvent=!0,this._mouseAvg=10):this.state===`playing`&&(this.dragging=!1,this.keys.clear(),this.pauseGame()),this.updateLockHint()}),document.addEventListener(`pointerlockerror`,()=>{clearTimeout(this._lockTimer),this.lockPending=!1,this.lockFailed=!0,this.ptrLocked=!1,this.updateLockHint()}),document.addEventListener(`visibilitychange`,()=>{document.hidden&&(this.keys.clear(),this.state===`playing`&&this.pauseGame(),this.run&&this.run.checkpoint&&this.persistRun())})}_isInteractiveTarget(e){let t=e.target;if(!t||typeof t.closest!=`function`)return!1;let n=t.closest(`button, input, select, textarea, summary, a[href], [contenteditable="true"]`);return!n||n.disabled?!1:n.getClientRects().length>0}_escHandledByControl(e){let t=e.target;return!t||typeof t.closest!=`function`||t.getClientRects().length===0?!1:!!t.closest(`select, textarea, [contenteditable="true"], input:not([type="range"]):not([type="checkbox"]):not([type="radio"])`)}onKeyDown(e){let t=this.state,n=this._isInteractiveTarget(e);if(t===`cutscene`)([`Space`,`Enter`,`Escape`].includes(e.code)||[` `,`Spacebar`,`Enter`,`Escape`].includes(e.key))&&(e.preventDefault(),this.cine&&this.cine.skip());else if(t===`dying`)([`Space`,`Enter`,`Escape`].includes(e.code)||[` `,`Spacebar`,`Enter`,`Escape`].includes(e.key))&&(e.preventDefault(),this.skipDying());else if(t===`endingOut`)([`Space`,`Enter`,`Escape`].includes(e.code)||[` `,`Spacebar`,`Enter`,`Escape`].includes(e.key))&&(e.preventDefault(),this.skipEnding());else{if(e.code===`Tab`){if(t===`playing`){e.preventDefault(),this.openLog();return}if(t===`log`){e.preventDefault(),this.closeLog();return}}if(t===`playing`){if([`KeyW`,`KeyA`,`KeyS`,`KeyD`,`KeyE`,`KeyR`,`ShiftLeft`,`ShiftRight`].includes(e.code)&&this.keys.add(e.code),e.repeat)return;switch(e.code){case`KeyE`:e.preventDefault(),this.tryInteract();break;case`KeyC`:this.crouch=!this.crouch;break;case`KeyF`:this.toggleLight();break;case`KeyQ`:this.drinkWater();break;case`Escape`:e.preventDefault(),this.pauseGame()}}else t===`note`?[`KeyE`,`Escape`,`Space`,`Enter`].includes(e.code)&&(e.repeat||(e.preventDefault(),this.closeNote())):t===`log`?e.code===`Escape`&&(e.preventDefault(),this.closeLog()):t===`paused`?e.code===`Escape`&&!this._escHandledByControl(e)&&(e.preventDefault(),this.resumeGame()):t===`title`?e.code===`Enter`&&!e.repeat&&!n&&document.activeElement!==this._el[`seed-input`]&&(e.preventDefault(),this.onStartClick()):(t===`dead`&&e.code===`Enter`&&!e.repeat&&!n&&(e.preventDefault(),this.respawnFromDeath()),t===`ending`&&e.code===`Enter`&&!e.repeat&&!n&&(e.preventDefault(),this.newSeedFromEnding()))}}updateContinueButton(){let e=this._el,t=xx();if(t&&t.checkpoint){e[`btn-continue`].classList.remove(`hidden`);let n=Array.isArray(t.notesRead)?t.notesRead.length:0,r=(t.checkpoint.level||t.level)===`level1`?`LEVEL 1`:`LEVEL 0`;e[`continue-meta`].textContent=`${r} · SEED ${r0(t.seed)} · ${n} NOTES · ${vx(t.time||0)}`}else e[`btn-continue`].classList.add(`hidden`)}setQualitySetting(e){if(this.settings.quality=e===`low`?`low`:`high`,this.saveSettings(),this._syncSettingsUi(),this.postfx&&this.postfx.setQuality(this.settings.quality),this.applyResolution(),this.world&&this.world.setQuality(this.settings.quality)){let e=this.run&&this.state!==`title`&&this.state!==`boot`?this.player:{x:this.camera.position.x,z:this.camera.position.z};this.world.pruneChunks(e.x,e.z),this.world.preload(e.x,e.z).catch(()=>{})}}setSensitivity(e){this.settings.sensitivity=G(Number(e)||1,.4,2),this.saveSettings(),this._syncSettingsUi()}setVolume(e){this.settings.volume=G(Number(e),0,1),this.audio.setVolume(this.settings.volume),this.saveSettings(),this._syncSettingsUi()}async reshape(e,t,n=`level0`){this.showBoot(t||`Reshaping the Lobby…`),this.state=`boot`,await this.buildSession(e,n,(e,t)=>this.setBoot(.05+e*.95,t))}async onStartClick(){if(this.busy||this.state!==`title`)return;this.audio.start().catch(()=>{}),this.audio.uiClick();let e=i0(this._el[`seed-input`].value);this._el[`seed-input`].value=r0(e),this.busy=!0;try{this.layout&&this.layout.seed===e||await this.reshape(e,`Reshaping the Lobby for this seed…`),this.hideBoot(),this.startNewRun(e)}catch(e){console.error(e),this._bootFail(`The Lobby failed to build. Reload the page and try again.`)}this.busy=!1}async onContinueClick(){if(this.busy||this.state!==`title`)return;let e=xx();if(!e)this.updateContinueButton();else{this.audio.start().catch(()=>{}),this.audio.uiClick(),this.busy=!0;try{let t=(e.checkpoint&&e.checkpoint.level||e.level||`level0`)===`level1`?`level1`:`level0`;this.layout&&this.layout.seed===e.seed&&this.layout.id===t||(this._el[`seed-input`].value=r0(e.seed),await this.reshape(e.seed,`Resuming your descent…`,t)),this.hideBoot(),this.applySaveRun(e)}catch(e){console.error(e),this._bootFail(`Could not resume the save. Reload and start a new descent.`)}this.busy=!1}}resetSystems(){this.keys.clear(),this.vel.x=0,this.vel.z=0,this.crouch=!1,this.crouchBlend=0,this.ears=!1,this.sprinting=!1,this.stamina=100,this.exhausted=!1,this.staminaDelay=0,this.eyeH=1.62,this.bobPhase=0,this.moveK=0,this.footAccum=0,this.wasMoving=!1,this.lightOn=!1,this.shake=0,this.flash=0,this.fadeValue=0,this.flashColor=[1,.96,.86],this.fadeColor=[0,0,0],this.spike={phase:`idle`,timer:0,cooldown:15+Math.random()*6,target:0},this.buzzLevel=0,this.breach={hold:0,near:!1},this.houndTriggered=!1,this.houndCooldown=0,this.lastHoundState=`dormant`,this.flicker={phase:`idle`,timer:0,cooldown:22+Math.random()*8,dark:0,count:0,maxShades:3,cue1:!1,drip:0},this.flickerDark=0,this.crateTimer=2.5,this._enterFx=0,this._spikeWarn=``,this._drawCue={light:!1,run:!1,cd:0},this.shades&&this.shades.reset(),this.simZone=`normal`,this.postDanger=0,this.eyelockGlow=0,this.zoneDamp={red:0,blackout:0,manila:0},this.dying=null,this.endingOut=null,this.saveTick=0,this.targetItem=null,this.lastPromptSig=``,this.dragging=!1,this.gazeTaught=!1,this._endingFlash=0,this.spot&&(this.spot.intensity=0),this.hound&&this.hound.deactivate()}startNewRun(e,t={}){this.run=yx(e),this.run.level=this.layout&&this.layout.id||`level0`,this.resetSystems(),this.items.resetState(),this.items.syncCrates(),this._syncLevelUi(),this._el.note.classList.add(`hidden`),this._el.toasts.textContent=``,this.clearSave();let n=this.layout.spawn;this.player.x=n.x,this.player.z=n.z,this.yaw=n.yaw??0,this.pitch=.015,this.syncCameraImmediate(),this._el.title.classList.add(`hidden`),this._el.boot.classList.add(`hidden`),this._el.pause.classList.add(`hidden`),this._el.fieldlog.classList.add(`hidden`),this._el.death.classList.add(`hidden`),this._el.ending.classList.add(`hidden`),this._el[`hud-seed`].textContent=`SEED ${r0(e)}`,t.intro!==!1&&this.cine?(this._el.hud.classList.add(`hidden`),this.state=`cutscene`,this.fadeValue=0,this.flash=0,this.shake=0,this.last=performance.now(),this.updateLockHint(),this.cine.startIntro()):(this.cine&&this.cine.clear(),this._el.hud.classList.remove(`hidden`),this.state=`playing`,this.fadeValue=1,this.last=performance.now(),this.requestLock(),this.updateLockHint(),this.toast(this.levelId===`level1`?`LEVEL 1 — THE HABITABLE ZONE. FIND A GREEN EXIT SIGN.`:`LEVEL 0 — THE LOBBY. FIND THE FLICKERING WALL.`,{duration:5200}),this.updateHud(.016,!0))}enterFromIntro(e){if(!this.run||!this.layout)return;let t=this.layout.spawn;this.player.x=t.x,this.player.z=t.z,this.yaw=t.yaw??0,this.pitch=.015,this.vel.x=0,this.vel.z=0,this.syncCameraImmediate(),this.world.refreshPool(this.player),this.camera.fov=72,this.camera.updateProjectionMatrix(),this._el.hud.classList.remove(`hidden`),this.state=`playing`,this.fadeColor=[0,0,0],this.fadeValue=+!!e,this.flash=0,this.shake=e?0:.15,this.last=performance.now(),this.audio&&this.audio.fadeToExplore&&this.audio.fadeToExplore(),this.updateLockHint(),this.toast(`LEVEL 0 — THE LOBBY. FIND THE FLICKERING WALL.`,{duration:5200}),this.updateHud(.016,!0)}applySaveRun(e){let t=this.levelId===`level1`,n=yx(e.seed);n.notesRead=new Set(Array.isArray(e.notesRead)?e.notesRead:[]),n.bottlesTaken=new Set(Array.isArray(e.bottlesTaken)?e.bottlesTaken:[]),n.bottles=G(Number(e.bottles)||0,0,n.maxBottles),n.composure=G(Number(e.composure)||82,25,100),n.deaths=Number(e.deaths)||0,n.time=Number(e.time)||0,n.checkpoint={...e.checkpoint},n.level=t?`level1`:`level0`,n.cratesOpened=Number(e.cratesOpened)||0,n.flickers=Number(e.flickers)||0,n.visitedZones=t?new Set([`base`,`corridor`]):new Set([`spawn`,`arch`,`manila`]),this.run=n,this.resetSystems(),this.items.syncFromRun(n),t&&Array.isArray(e.crates)&&Array.isArray(this.layout.crates)&&(e.crates.forEach((e,t)=>{let n=this.layout.crates[t];n&&(n.opened=e===2,n.active=e===1||e===2)}),this.layout._refreshCrateProps&&this.layout._refreshCrateProps()),this.items.syncCrates(),this._el.toasts.textContent=``;let r=n.checkpoint;if(this._placePlayerAt(r.x,r.z,r.yaw??0),t?(this.flicker.cooldown=13+Math.random()*6,this.crateTimer=1.5):(this.houndTriggered=!0,this.houndCooldown=6.5),this.cine&&this.cine.clear(),this._el.title.classList.add(`hidden`),this._el.boot.classList.add(`hidden`),this._el.hud.classList.remove(`hidden`),this._el[`hud-seed`].textContent=`SEED ${r0(n.seed)}`,this.state=`playing`,this.fadeValue=1,this.fadeColor=[0,0,0],this.flashColor=t?[.9,.96,.92]:[1,.96,.86],this.last=performance.now(),this.requestLock(),this.updateLockHint(),this._syncLevelUi(),t){let e=(r.label||``).includes(`Base Alpha`);this.toast(e?`YOU WAKE AT M.E.G. BASE ALPHA. THE LAMPS ARE STILL ON.`:`YOU WAKE IN THE HALLS. LEVEL 1 — THE HABITABLE ZONE.`,{duration:5200})}else this.toast(`YOU WAKE IN THE MANILA ROOM. IT IS STILL OUT THERE.`,{duration:5200});this.updateHud(.016,!0)}_placePlayerAt(e,t,n){this.player.x=e,this.player.z=t,this.yaw=n,this.pitch=.01,this.vel.x=0,this.vel.z=0,this.world.resolveCircle(this.player,.3),this.syncCameraImmediate(),this.world.refreshPool(this.player)}syncCameraImmediate(){this.camera.position.set(this.player.x,1.62,this.player.z),this.camera.rotation.set(this.pitch,this.yaw,0),this.eyeH=1.62,this._updateForwardVec()}_updateForwardVec(){let e=Math.cos(this.pitch);this._fwd.set(-Math.sin(this.yaw)*e,Math.sin(this.pitch),-Math.cos(this.yaw)*e)}_updateForwardHorizontal(){return this._fh.x=-Math.sin(this.yaw),this._fh.z=-Math.cos(this.yaw),this._fh}persistRun(){let e=this.run;if(!e||!e.checkpoint||e.finished)return;let t={v:1,seed:e.seed,level:e.level||this.layout&&this.layout.id||`level0`,notesRead:[...e.notesRead],bottlesTaken:[...e.bottlesTaken],bottles:e.bottles,composure:Math.round(G(Math.max(e.composure,80),0,100)),deaths:e.deaths,time:Math.round(e.time),cratesOpened:e.cratesOpened||0,flickers:e.flickers||0,crates:Array.isArray(this.layout&&this.layout.crates)?this.layout.crates.map(e=>e.opened?2:+!!e.active):void 0,checkpoint:{...e.checkpoint,level:e.checkpoint.level||e.level||`level0`},savedAt:Date.now()};try{localStorage.setItem(ux,JSON.stringify(t))}catch{}}clearSave(){try{localStorage.removeItem(ux)}catch{}}resetTitleCamera(){if(!this.layout)return;let e=this.layout.spawn;this.camera.position.set(e.x,1.6,e.z+.15),this.camera.rotation.set(.018,0,0),this.spot&&(this.spot.intensity=0)}updateTitleCamera(e){let t=this.time,n=this.layout.spawn;this.camera.position.set(n.x+Math.sin(t*.11)*.04,1.6+Math.sin(t*.5)*.012,n.z+.15),this.camera.rotation.set(.018+Math.sin(t*.33)*.006,Math.sin(t*.2)*.035,Math.sin(t*.17)*.004)}pauseGame(){this.state===`playing`&&(this.state=`paused`,this.keys.clear(),this.dragging=!1,this.ears=!1,this.exitLock(),this.populatePause(),this._el.pause.classList.remove(`hidden`),this._el.fieldlog.classList.add(`hidden`),this.updateLockHint())}populatePause(){let e=this.run;if(!e)return;let t=this.levelId===`level1`,n=e.checkpoint&&(e.checkpoint.level||`level0`)===(this.layout.id||`level0`)?e.checkpoint:null,r=n?String(n.label||(t?`BASE ALPHA`:`MANILA ROOM`)).toUpperCase():t?`NONE — RETURN TO THE HALLS`:`NONE — BACK TO THE CARPET`;this._el[`pause-stats`].innerHTML=`<div><span>SEED</span><b>${r0(e.seed)}</b></div><div><span>${t?`TIME IN THE BACKROOMS`:`TIME IN THE LOBBY`}</span><b>${vx(e.time)}</b></div><div><span>COMPOSURE</span><b>${Math.round(e.composure)}%</b></div><div><span>FIELD LOG</span><b>${this._notesFound()} / ${this.layout.noteCount}</b></div><div><span>ALMOND WATER</span><b>× ${e.bottles}</b></div><div><span>LAST MARK</span><b>${r}</b></div>`}resumeGame(){this.state===`paused`&&(this.audio.start().catch(()=>{}),this.audio.uiClick(),this._el.pause.classList.add(`hidden`),this.state=`playing`,this.keys.clear(),this.last=performance.now(),this.requestLock(),this.updateLockHint())}openLogFromPause(){this.state===`paused`&&(this.audio.uiClick(),this.logReturn=`paused`,this._el.pause.classList.add(`hidden`),this.buildLogGrid(),this._el.fieldlog.classList.remove(`hidden`),this.state=`log`,this.updateLockHint())}openLog(){this.state===`playing`&&(this.audio.playPaper(),this.logReturn=`playing`,this.state=`log`,this.keys.clear(),this.dragging=!1,this.ears=!1,this.exitLock(),this.buildLogGrid(),this._el.fieldlog.classList.remove(`hidden`),this.updateLockHint())}closeLog(){this.state===`log`&&(this.audio.uiClick(),this._el.fieldlog.classList.add(`hidden`),this.logReturn===`paused`?(this.state=`paused`,this.populatePause(),this._el.pause.classList.remove(`hidden`)):(this.state=`playing`,this.last=performance.now(),this.requestLock()),this.updateLockHint())}buildLogGrid(){let e=this._el,t=this.run;if(!t)return;let n=e[`log-grid`];n.textContent=``;let r=this.layout.id===`level1`,i=this.layout.notes;i.forEach((e,i)=>{let a=t.notesRead.has(e.id),o=document.createElement(`article`);if(o.className=`log-note ${a?`found`:`locked`}`,a){let t=document.createElement(`div`);t.className=`log-tag`,t.textContent=`NOTE 0${i+1} · ${e.tag}`;let n=document.createElement(`h3`);n.textContent=e.title;let r=document.createElement(`p`);r.textContent=e.body;let a=document.createElement(`footer`);a.textContent=e.sign,o.append(t,n,r,a)}else{let e=document.createElement(`div`);e.className=`log-tag`,e.textContent=`NOTE 0${i+1} · NOT RECOVERED`;let t=document.createElement(`h3`);t.textContent=`— ? ? ? —`;let n=document.createElement(`p`);n.textContent=r?`Still out there in the Halls, the Corridors, or one of the small rooms. Watch for green EXIT signs and M.E.G. marks.`:`Still out there on the carpet, or on a table in one of the side rooms. Search the blind corners and the red ones.`,o.append(e,t,n)}n.appendChild(o)}),e[`log-progress`].textContent=`${this._notesFound()} / ${i.length} RECOVERED`,e[`log-seed`].textContent=r0(t.seed)}openNote(e){if(!e||!e.note)return;let t=this._el,n=e.note;t[`note-tag`].textContent=n.tag,t[`note-title`].textContent=n.title,t[`note-body`].textContent=n.body,t[`note-sign`].textContent=n.sign,t[`note-paper`].dataset.variant=String(n.variant??0);let r=this._notesFound();t[`note-progress`].textContent=e.first?`LOGGED — ${r} / ${this.layout.noteCount} NOTES RECOVERED · NEW`:`ALREADY IN YOUR FIELD LOG — ${r} / ${this.layout.noteCount}`,this.openNoteData=e,this.state=`note`,this.keys.clear(),this.dragging=!1,this.ears=!1,this.exitLock(),t.note.classList.remove(`hidden`),this.updateLockHint()}closeNote(){this.state===`note`&&(this.audio.uiClick(),this._el.note.classList.add(`hidden`),this.openNoteData=null,this.state=`playing`,this.last=performance.now(),this.requestLock(),this.updateLockHint())}toggleLight(){this.state===`playing`&&(this.lightOn=!this.lightOn,this.audio.uiClick(),this.toast(this.lightOn?`CAMCORDER LIGHT — ON`:`CAMCORDER LIGHT — OFF`,{duration:1500}))}drinkWater(){if(this.state!==`playing`)return;let e=this.run;e.bottles<=0?this.toast(this.levelId===`level1`?`NO ALMOND WATER LEFT. SEARCH THE CRATES AND ROOMS.`:`NO ALMOND WATER LEFT. SEARCH THE ROOMS.`,{kind:`warn`,duration:2600}):e.composure>=98.5?this.toast(`YOU ARE STEADY ENOUGH. SAVE IT.`,{duration:2400}):(--e.bottles,e.composure=Math.min(100,e.composure+46),e.composure>=60&&(e.warned50=!1),e.composure>=35&&(e.warned25=!1),this.audio.playDrink(),this.audio.uiClick(),this.hound&&this.hound.onNoise(this.player.x,this.player.z,.3,this.player),this.toast(`ALMOND WATER — COMPOSURE RESTORED.`,{kind:`good`,duration:2600}),e.checkpoint&&this.persistRun())}tryInteract(){if(this.state!==`playing`||!this.items||!this.run)return;let e=this._updateForwardHorizontal(),t=this.items.update(this.player,e);if(this.targetItem=t,!t)return;let n=this.items.interact(t,this.run);n&&(n.type===`note`?(this.audio.playPaper(),this.hound&&this.hound.onNoise(this.player.x,this.player.z,.22,this.player),this.run.checkpoint&&this.persistRun(),this.openNote(n)):n.type===`bottle`?(this.audio.playPickup(),this.hound&&this.hound.onNoise(this.player.x,this.player.z,.34,this.player),this.toast(`ALMOND WATER +1 · [Q] TO DRINK · CARRYING ${this.run.bottles}/${this.run.maxBottles}`,{kind:`good`,duration:3e3}),this.run.checkpoint&&this.persistRun()):n.type===`full`?this.toast(`YOU CAN ONLY CARRY ${this.run.maxBottles} BOTTLES.`,{kind:`warn`,duration:2600}):n.type===`crate`&&this.handleCrateLoot(n.loot))}handleCrateLoot(e){let t=this.run;t&&e&&(t.cratesOpened=(t.cratesOpened||0)+1,this.audio.playCreak(0,.5),this.audio.playPaper(),e.kind===`almond`?t.bottles<t.maxBottles?(t.bottles+=1,this.audio.playPickup(),this.toast(`CRATE — ${e.label}. [Q] TO DRINK · CARRYING ${t.bottles}/${t.maxBottles}`,{kind:`good`,duration:4200})):(t.composure=G(t.composure+14,0,100),this.audio.playDrink(),this.toast(`CRATE — ALMOND WATER. PACK FULL — YOU DRINK IT HERE. COMPOSURE RESTORED.`,{kind:`good`,duration:4400})):e.kind===`supply`?(t.composure=G(t.composure+15,0,100),this.audio.playPickup(),this.toast(`CRATE — ${e.label}. ${e.detail} COMPOSURE RESTORED.`,{kind:`good`,duration:5200})):(this.audio.playCreak(0,.3),this.toast(`CRATE — ${e.label}. ${e.detail}`,{duration:5400})),this.run.checkpoint&&this.persistRun())}onShadeEvent(e,t){if(!this.audio)return;let n=0;if(t&&(n=G((t.x-this.player.x)*.09,-.8,.8)),e===`spawn`){let e=!!(t&&t.drawn);this.audio.playWhisper(n,e?.58:.3),Math.random()<(e?.75:.5)&&this.audio.playCreak(n,e?.4:.28)}else e===`strike`&&(this.audio.playScratch(n,.85),this.audio.playWhisper(n,.8),this.run&&(this.run.composure=G(this.run.composure-36,0,100),this.flash=Math.max(this.flash,.5),this.flashColor=[.7,.8,.95],this.shake=Math.max(this.shake,.85),this.toast(`COLD HANDS IN THE DARK — COMPOSURE HIT. GET TO THE LIGHT.`,{kind:`danger`,duration:3400})))}onHoundEvent(e,t){if(!this.audio)return;let n=t&&typeof t.x==`number`?{x:t.x,y:1.3,z:t.z}:null;switch(e){case`howl`:this.audio.playHound(`howl`,n,{gain:t&&t.reason===`retreat`?.75:.95});break;case`finalHowl`:this.audio.playHound(`finalHowl`,n);break;case`shriek`:this.audio.playHound(`shriek`,n),this.shake=Math.max(this.shake,.4);break;case`snarl`:this.audio.playHound(`snarl`,n);break;case`growl`:this.audio.playHound(`growl`,n,{state:t&&t.state,soft:t&&t.soft});break;case`attack`:this.audio.playHound(`attack`,null),this.shake=1;break;case`step`:this.audio.playHound(`step`,n,{speed:t&&t.speed||0})}}die(e){this.state===`playing`&&(this.state=`dying`,this.dying={t:0,cause:e,ev:new Set,kill:null,damage:0},this.keys.clear(),this.ears=!1,this.dragging=!1,this.vel.x=0,this.vel.z=0,this.breach.hold=0,this.exitLock(),this.updateLockHint(),e===`hound`?(this._beginHoundKill(),this.flash=.55,this.flashColor=[.95,.86,.72],this.shake=1):(this.flash=.35,this.flashColor=[.92,.88,.74],this.shake=.45))}showDeath(e){this.state=`dead`,this.camera.fov!==72&&(this.camera.fov=72,this.camera.updateProjectionMatrix()),this.cine&&this.cine.setOverlay({show:!1});let t=this.run;t.deaths+=1;let n=this.layout&&this.layout.id===`level1`,r=this.layout.id||`level0`,i=t.checkpoint&&(t.checkpoint.level||`level0`)===r?t.checkpoint:null,a=!!i,o=i?String(i.label||(n?`Base Alpha`:`Manila Room`)):null,s=n&&a&&/base alpha/i.test(o),c=this._el;e===`hound`?(c[`death-kicker`].textContent=`SIGNAL LOST — ENTITY 8`,c[`death-title`].textContent=`IT FOUND YOU`,c[`death-text`].textContent=`It had your eyes for a moment, then it had the rest of you. The rooms do not remember this. You will wake at your last mark, if you made one.`):e===`buzz`?(c[`death-kicker`].textContent=`SIGNAL LOST — SENSORY OVERLOAD`,c[`death-title`].textContent=`THE BUZZ FILLED EVERYTHING`,c[`death-text`].textContent=`The light spike drove everything else out of your head. Next time: hold [R] and cover your ears until the lights settle.`):n&&e===`shade`?(c[`death-kicker`].textContent=`SIGNAL LOST — THE DARK`,c[`death-title`].textContent=`SOMETHING IN THE BLACK`,c[`death-text`].textContent=`The dullers found you while the strip lights were dead. Next time the lights stutter: switch your camcorder light off [F], walk to the green EXIT sign, and wait in the Corridors. Do not run.`):n?(c[`death-kicker`].textContent=`SIGNAL LOST — THE HABITABLE ZONE`,c[`death-title`].textContent=`YOUR NERVE GAVE OUT`,c[`death-text`].textContent=`Too long in the dark, or too many frights. Your composure ran out on the concrete. Drink almond water sooner, rest at M.E.G. Base Alpha, and open crates when you find them.`):(c[`death-kicker`].textContent=`SIGNAL LOST — THE LOBBY WON`,c[`death-title`].textContent=`YOU CAME APART QUIETLY`,c[`death-text`].textContent=`Too long in the dark, or too long in the red. Your composure ran out before the rooms did. Drink almond water sooner.`),c[`btn-respawn`].textContent=a?n?s?`WAKE UP AT BASE ALPHA`:`WAKE UP IN THE HALLS`:`WAKE UP IN THE MANILA ROOM`:n?`WAKE UP IN THE HALLS`:`WAKE UP ON THE CARPET`,c[`death-stats`].innerHTML=`<div><span>${n?`TIME IN THE BACKROOMS`:`TIME IN THE LOBBY`}</span><b>${vx(t.time)}</b></div><div><span>NOTES RECOVERED</span><b>${this._notesFound()} / ${this.layout.noteCount}</b></div><div><span>TIMES CAUGHT</span><b>${t.deaths}</b></div><div><span>LAST MARK</span><b>${a?o.toUpperCase():`NONE`}</b></div>`,c.hud.classList.add(`hidden`),c.death.classList.remove(`hidden`),this.fadeValue=0,this.flash=0,this.updateLockHint(),a&&this.persistRun()}respawnFromDeath(){if(this.state!==`dead`)return;this.audio.start().catch(()=>{}),this.audio.uiClick();let e=this._el,t=this.run,n=this.levelId===`level1`,r=this.layout.id||`level0`,i=t.checkpoint&&(t.checkpoint.level||`level0`)===r?t.checkpoint:null,a=!!i;if(e.death.classList.add(`hidden`),a)this._placePlayerAt(i.x,i.z,i.yaw??0),t.composure=Math.max(t.composure,84);else{let e=this.layout.spawn;this._placePlayerAt(e.x,e.z,e.yaw??0),t.composure=100}if(t.exitEntered=!1,t.warned50=!1,t.warned25=!1,this.keys.clear(),this.crouch=!1,this.crouchBlend=0,this.ears=!1,this.sprinting=!1,this.stamina=100,this.exhausted=!1,this.staminaDelay=0,this.breach.hold=0,this.spike={phase:`idle`,timer:0,cooldown:9+Math.random()*4,target:0},this.buzzLevel=0,this.hound&&this.hound.deactivate(),this.lastHoundState=`dormant`,this.houndTriggered=!0,this.houndCooldown=11,n&&(this.flicker={phase:`idle`,timer:0,cooldown:11+Math.random()*5,dark:0,count:0,maxShades:3,cue1:!1,drip:0},this.flickerDark=0,this.crateTimer=2,this.lightOn=!1,this._drawCue={light:!1,run:!1,cd:0},this.shades&&this.shades.reset()),this.dying=null,this.endingOut=null,this.shake=0,this.flash=0,this.zoneDamp={red:0,blackout:0,manila:0},this.fadeValue=1,this.fadeColor=[0,0,0],this.flashColor=n?[.9,.96,.92]:[1,.96,.86],this.postDanger=0,e.hud.classList.remove(`hidden`),this.state=`playing`,this.last=performance.now(),this.requestLock(),this.updateLockHint(),n){let e=a&&/base alpha/i.test(i.label||``);this.toast(e?`YOU WAKE AT M.E.G. BASE ALPHA. THE LAMPS ARE STILL ON.`:`YOU WAKE IN THE HALLS. THE LIGHT IS BACK — FOR NOW.`,{kind:`warn`,duration:4600})}else this.toast(a?`YOU WAKE IN THE MANILA ROOM. YOUR EARS ARE RINGING.`:`YOU WAKE ON THE CARPET. NO DOORS. NO CLOCKS.`,{kind:`warn`,duration:4600});a&&this.persistRun()}finishLevel(){this.state===`playing`&&(this.state=`endingOut`,this.endingOut={t:0,ev:new Set,mode:`toLevel1`},this.keys.clear(),this.ears=!1,this.dragging=!1,this.exitLock(),this.updateLockHint(),this.breach.hold=1,this.flash=.85,this.flashColor=[1,.97,.9],this.fadeValue=0,this.fadeColor=[.008,.01,.016],this.shake=.2,this.hound&&this.hound.deactivate(),this._el.hud.classList.add(`hidden`),this._el.lockhint.classList.add(`hidden`),this.cine&&this.cine.setOverlay({cam:`REC · THE BREACH`,cap:`THROW YOURSELF THROUGH.`,skip:!0}),this.audio.playWhoosh(.8))}skipEnding(){this.state===`endingOut`&&(this.endingOut&&this.endingOut.mode===`level2`?this.showEnding():this._beginEnterLevel1())}_beginEnterLevel1(){let e=this.endingOut;e&&!e.loading&&this.state===`endingOut`&&(e.loading=!0,this.state=`loadingLevel`,this.fadeValue=1,this.fadeColor=[.93,.95,.89],this.flash=0,this.shake=0,this._el.hud.classList.add(`hidden`),this._el.lockhint.classList.add(`hidden`),this.cine&&this.cine.setOverlay({show:!1,cam:``,cap:``,skip:!1}),this._enterLevel1().catch(e=>{console.error(e);try{this.showEnding()}catch{}}))}async _enterLevel1(){let e=this.run?this.run.seed:this.layout?this.layout.seed:i0(``);await this.buildSession(e,`level1`,()=>{});let t=this.layout;this.resetSystems(),this.items.resetState(),this.items.syncCrates();let n=this.run;n.level=`level1`,n.exitEntered=!1,n.finished=!1;let r=t.spawn;this._placePlayerAt(r.x,r.z,r.yaw??0),n.checkpoint={...t.checkpoint||{},x:r.x,z:r.z,yaw:r.yaw??0,label:`The Halls — Arrival`,level:`level1`},this.flicker={phase:`idle`,timer:0,cooldown:19+Math.random()*6,dark:0,count:0,maxShades:3,cue1:!1,drip:0},this.flickerDark=0,this.crateTimer=2.5,this.breach.hold=0,this.breach.near=!1,this.buzzLevel=0,this.simZone=t.initialZone||`hall`,this.zoneDamp={red:0,blackout:0,manila:0},this.postDanger=0,this.eyelockGlow=0,this.cine&&this.cine.clear(),this.endingOut=null,this.dying=null,this.shake=.25,this.flash=.55,this.flashColor=[.9,.97,.9],this.fadeValue=1,this.fadeColor=[.86,.92,.87],this._enterFx=1.15,this._el.death.classList.add(`hidden`),this._el.pause.classList.add(`hidden`),this._el.fieldlog.classList.add(`hidden`),this._el.note.classList.add(`hidden`),this._el.hud.classList.remove(`hidden`),this._el[`hud-seed`].textContent=`SEED ${r0(n.seed)}`,this._el[`hud-level`].textContent=`LEVEL ${t.number??1} — ${String(t.name||`Habitable Zone`).toUpperCase()}`,this.state=`playing`,this.last=performance.now(),this.persistRun(),this.requestLock(),this.updateLockHint(),this.world.refreshPool(this.player),this._syncLevelUi(),this.toast(`LEVEL 1 — THE HABITABLE ZONE. WELCOME TO THE HALLS.`,{duration:5600}),this.updateHud(.016,!0)}finishLevel1(){this.state===`playing`&&(this.state=`endingOut`,this.endingOut={t:0,ev:new Set,mode:`level2`},this.keys.clear(),this.ears=!1,this.dragging=!1,this.exitLock(),this.updateLockHint(),this.flash=.45,this.flashColor=[.8,.96,.88],this.shake=.15,this.shades&&this.shades.reset(),this._el.hud.classList.add(`hidden`),this._el.lockhint.classList.add(`hidden`),this.cine&&this.cine.setOverlay({cam:`REC · THE THRESHOLD`,cap:`LEVEL 2 — ABANDONED UTILITY HALLS.`,skip:!0}),this.audio.playWhoosh(.7))}showEnding(){this.state=`ending`,this.endingOut=null;let e=this.run;e.finished=!0,this.clearSave(),this.exitLock(),this.shades&&this.shades.reset();let t=this._el;t.hud.classList.add(`hidden`),t[`ending-stats`].innerHTML=`<div><span>TIME IN THE BACKROOMS</span><b>${vx(e.time)}</b></div><div><span>NOTES RECOVERED</span><b>${e.notesRead.size}</b></div><div><span>CRATES OPENED</span><b>${e.cratesOpened||0}</b></div><div><span>ALMOND WATER CARRIED</span><b>× ${e.bottles}</b></div><div><span>TIMES CAUGHT</span><b>${e.deaths}</b></div><div><span>SEED</span><b>${r0(e.seed)}</b></div>`;let n=t[`ending-registry`];n.textContent=``;for(let e of sx){let t=e.id===`level0`||e.id===`level1`,r=document.createElement(`div`);r.className=`reg-row ${t?`reg-done`:`reg-next`}`;let i=document.createElement(`span`);i.textContent=`LEVEL ${e.number}`;let a=document.createElement(`b`);a.textContent=String(e.name||``).toUpperCase();let o=document.createElement(`em`);o.textContent=e.id===`level0`?`CLEARED — THRESHOLD CROSSED`:e.id===`level1`?`CLEARED — HABITABLE ZONE LEFT BEHIND`:e.available?`READY`:`REGISTERED — NOT YET MAPPED`,r.append(i,a,o),n.appendChild(r)}t[`ending-kicker`]&&(t[`ending-kicker`].textContent=`THRESHOLD CROSSED · LEVEL 1 CLEARED`),t[`ending-title`]&&(t[`ending-title`].textContent=`2`),t[`ending-name`]&&(t[`ending-name`].textContent=`ABANDONED UTILITY HALLS`),t[`ending-status`]&&(t[`ending-status`].textContent=`REGISTERED — NOT YET MAPPED IN THIS BUILD`),t[`ending-text`]&&(t[`ending-text`].innerHTML=`The concrete thins. Pipes and dials gather on the walls, one fixture at a time, until the Habitable Zone lets you go: you walk across the smooth threshold into <b>Level 2, the Abandoned Utility Halls</b>. That floor is registered, but it is not mapped in this build. Level 0 is behind you. Level 1 is behind you. For now the tape stops here.`),t.ending.classList.remove(`hidden`),this.fadeValue=0,this.flash=0,this._endingFlash=.92,this.cine&&this.cine.setOverlay({show:!0,cam:``,cap:``,title:``,sub:``,skip:!1,flash:.92}),this.updateLockHint()}async newSeedFromEnding(){if(this.busy||this.state!==`ending`)return;this.busy=!0,this.audio.start().catch(()=>{}),this.audio.uiClick();let e=i0(``);this.layout&&e===this.layout.seed&&(e=e+0x9e3779b9>>>0),this._el[`seed-input`].value=r0(e);try{await this.reshape(e,`Descending with a new seed…`),this.hideBoot(),this.startNewRun(e)}catch(e){console.error(e),this._bootFail(`Could not build the new seed. Reload and try again.`)}this.busy=!1}restartRun(){if(!(this.state!==`paused`||this.busy)){if(this.audio.start().catch(()=>{}),this.audio.uiClick(),this._el.pause.classList.add(`hidden`),this.layout&&this.layout.id!==`level0`){this.busy=!0;let e=this.layout.seed;this.exitLock(),this.keys.clear(),this.state=`boot`,this.showBoot(`Rewinding the tape to the Lobby…`),this.buildSession(e,`level0`,(e,t)=>this.setBoot(.05+e*.95,t)).then(()=>{this.hideBoot(),this.startNewRun(e,{intro:!1}),this.toast(`THE TAPE REWINDS TO LEVEL 0. SAME SEED.`,{duration:4200}),this.busy=!1}).catch(e=>{console.error(e),this.busy=!1,this._bootFail(`Could not rebuild the Lobby. Reload and try again.`)})}else this.startNewRun(this.layout.seed,{intro:!1}),this.toast(`THE TAPE REWINDS. SAME ROOMS, SAME SEED.`,{duration:4200})}}async quitToTitle(){this.busy||[`paused`,`dead`,`log`,`note`,`ending`].includes(this.state)&&(this.audio.uiClick(),this.run&&this.run.checkpoint&&!this.run.finished&&this.persistRun(),await this.goTitle())}async goTitle(){if(!this.busy){this.busy=!0,this.exitLock(),this.keys.clear(),this.dragging=!1,this.ears=!1,this.hound&&this.hound.deactivate(),this.lastHoundState=`dormant`,this.run&&!this.run.finished&&(this.run.exitEntered=!1),this.state=`boot`,this.showBoot(`Rewinding the tape…`);try{if(this.layout&&this.layout.id!==`level0`){let e=this.layout.seed;await this.buildSession(e,`level0`,(e,t)=>this.setBoot(.05+e*.95,t))}this.world&&this.layout&&(this.resetTitleCamera(),await this.world.preload(this.camera.position.x,this.camera.position.z,e=>this.setBoot(.08+e*.9,`Rewinding the tape…`)))}catch(e){console.error(e)}this.hideBoot(),this._el.title.classList.remove(`hidden`),this._el.hud.classList.add(`hidden`),this.state=`title`,this.resetTitleCamera(),this.simZone=`spawn`,this.zoneDamp={red:0,blackout:0,manila:0},this.buzzLevel=0,this.postDanger=0,this.shake=0,this.flash=0,this.fadeValue=0,this.updateContinueButton(),this.updateLockHint(),this.last=performance.now(),this.busy=!1}}_frame(e){requestAnimationFrame(this._frame),this.last||=e;let t=(e-this.last)/1e3;this.last=e,t>0||(t=.016);let n=this.state===`cutscene`?1:.05;t>n&&(t=n),this.tick(t)}tick(e){if(this.state===`boot`||!this.renderer||!this.postfx)return;if(this.time+=e,this.state===`loadingLevel`){this.renderFrame(e);return}this.state===`cutscene`&&this.cine?this.cine.update(e,this.time):this.state===`playing`&&!this.debugNoSim?this.simulate(e):this.state===`dying`?this.simulateDying(e):this.state===`endingOut`&&this.simulateEndingOut(e);let t=`normal`;if(this.world){this.state===`title`&&this.updateTitleCamera(e);let n=!!(this.cine&&this.cine.ownScene),r=n?this.cine.camera:this.camera,i=[`title`,`playing`,`dying`,`endingOut`].includes(this.state),a=this.state===`playing`||this.state===`dying`?this.buzzLevel:0,o=this.state===`endingOut`&&this.endingOut&&this.endingOut.mode!==`level2`?G(this.endingOut.t/1.05,0,1):0,s=this.state===`cutscene`&&n?this.player:r.position,c=this.world.update(e,this.time,s,{stream:i,buzz:a,surge:o,blackout:this.levelId===`level1`?this.flickerDark:0});this.state===`cutscene`||this.state===`endingOut`?(this.simZone=c.zone,this.state===`cutscene`&&(t=c.zone)):this.run&&[`playing`,`dying`,`paused`,`note`,`log`,`dead`].includes(this.state)?(t=c.zone,this.simZone=t):this.state===`title`&&(t=`normal`,this.simZone=`normal`)}let n=this.run&&[`playing`,`dying`,`endingOut`,`paused`,`note`,`log`,`dead`].includes(this.state);if(this.zoneDamp.red=C1(this.zoneDamp.red,n&&t===`red`?1:0,2.6,e),this.zoneDamp.blackout=C1(this.zoneDamp.blackout,n&&t===`blackout`?1:0,2.4,e),this.zoneDamp.manila=C1(this.zoneDamp.manila,n&&t===`manila`?1:0,2.2,e),this.spot){let t=!!(this.run&&this.lightOn&&[`playing`,`paused`,`note`,`log`].includes(this.state)),n=t?26:0;t&&(n*=.94+.06*Math.sin(this.time*37+Math.sin(this.time*3.1)*2)),t&&this.buzzLevel>.2&&(n*=1-.18*this.buzzLevel*(.5+.5*Math.sin(this.time*61))),this.spot.intensity=C1(this.spot.intensity,n,14,e)}if(this.run){let n=this.state===`cutscene`?0:this.computeDanger();this.postDanger=C1(this.postDanger,n,this.state===`dying`?12:5,e);let r=this.hound,i=0;this.state===`playing`&&r&&r.active&&t!==`manila`&&(r.state===`eyelock`?i=G(.5+.5*r.gaze,0,1):r.gazing&&(r.state===`chase`||r.state===`stalk`||r.state===`investigate`)&&(i=r.gaze*.6)),this.eyelockGlow=C1(this.eyelockGlow,i,6,e),this.state===`playing`&&(this.fadeValue=C1(this.fadeValue,0,2.8,e))}else this.postDanger=0,this.eyelockGlow=0;if(this._enterFx>0&&(this._enterFx=Math.max(0,this._enterFx-e),this.state===`playing`)){let e=this._enterFx/1.15,t=Math.sin(this._enterFx*74)>.1?1:.3;this.fadeValue=Math.max(this.fadeValue,G(e*1.15,0,1)*t),this.fadeColor=[.86,.92,.87]}this.shake=Math.max(0,this.shake-e*2.2)*Math.exp(-e*2),this.flash=Math.max(0,this.flash-e*(this.state===`endingOut`?.35:1.7)),this.state===`ending`&&this._endingFlash>0&&(this._endingFlash=Math.max(0,this._endingFlash-e*1.5),this.cine&&this.cine.setOverlay({show:this._endingFlash>.012,flash:this._endingFlash,skip:!1,cam:``,cap:``,title:``,sub:``})),(this.state===`playing`||this.state===`dying`)&&this.updateHud(e),this.run&&this.state===`playing`&&(this.saveTick+=e,this.saveTick>8&&(this.saveTick=0,this.run.checkpoint&&this.persistRun())),this.updateAudio(e),this.renderFrame(e)}updateAudio(e){if(!this.audio)return;let t=this.state===`cutscene`,n=t&&this.cine&&this.cine.active?this.cine.mode:null,r=!!(this.run&&[`playing`,`paused`,`note`,`log`,`dying`,`cutscene`].includes(this.state)),i=`none`;t?i=n===`intro`?`intro`:n===`sighting`?`sighting`:`cutscene`:this.state===`playing`?i=`play`:[`paused`,`note`,`log`].includes(this.state)?i=`pause`:this.state===`dying`?i=`dying`:this.state===`dead`?i=`dead`:this.state===`endingOut`||this.state===`ending`?i=`ending`:this.state===`title`&&(i=`title`);let a=this.cine&&this.cine.ownScene?this.cine.camera:this.camera,o=this._tmpV.set(0,0,-1).applyQuaternion(a.quaternion);this.audio.update(e,{active:this.state===`playing`||t,paused:this.state!==`playing`&&this.state!==`dying`&&!t,events:this.state===`playing`||t&&n===`sighting`,musicMode:i,zone:r?t?`normal`:this.simZone:`normal`,buzz:this.state===`playing`||this.state===`dying`?this.buzzLevel:0,earsCovered:this.ears&&this.state===`playing`,danger:r&&!t?this.postDanger:0,sanity:r&&this.run?this.run.composure:100,listenerPos:a.position,listenerForward:{x:o.x,y:o.y,z:o.z}})}renderFrame(e){let t=.07,n=0;this.run&&[`playing`,`paused`,`note`,`log`,`dying`,`dead`,`endingOut`].includes(this.state)&&(t=G(1-this.run.composure/100,0,1),n=G(1-this.stamina/100,0,1)*(this.stamina<40?1:.35)),this.state===`title`&&(t=.08,n=0),this.state===`ending`&&(n=t=0),this.state===`cutscene`&&(t=.045,n=0);let r=0;this.state===`dying`&&this.dying&&(r=this.dying.cause===`hound`?G(this.dying.damage||0,0,1):q(.02,.55,this.dying.t)*.9);let i=this.state===`playing`||this.state===`dying`?this.buzzLevel:0;this.ears&&this.state===`playing`&&(i*=.35);let a=this.state===`title`?0:this.postDanger;this.state===`cutscene`&&this.cine&&(a=this.cine.mode===`sighting`?.2+.4*q(1.3,1.9,this.cine.t):0),this.cine&&(this.cine.ownScene&&this.cine.scene?this.postfx.setScene(this.cine.scene,this.cine.camera):this.postfx.setScene(this.scene,this.camera));let o={fear:t,danger:a,eyelock:this.state===`title`?0:this.eyelockGlow,buzz:i,red:this.zoneDamp.red,blackout:this.zoneDamp.blackout,exhaust:n,damage:r,flash:this.flash,flashColor:this.flashColor,fade:this.fadeValue,fadeColor:this.fadeColor};this.postfx.render(this.time,o)}simulate(e){let t=this.run;if(!t||!this.layout||!this.world)return;let n=this.levelId===`level1`;t.time+=e;let r=Math.floor(this.player.x/4),i=Math.floor(this.player.z/4),a=this.layout.cellType(r,i);t.visitedZones.has(a)||(t.visitedZones.add(a),n?a!==`base`&&_x[a]&&this.toast(_x[a],{kind:`info`,duration:4600}):hx[a]&&this.toast(hx[a],{kind:a===`red`?`danger`:`info`,duration:4600})),n?this.checkLevel1Checkpoint(a):this.checkManilaCheckpoint(a);let o=this.keys,s=+!!o.has(`KeyW`)-!!o.has(`KeyS`),c=+!!o.has(`KeyD`)-!!o.has(`KeyA`);this.ears=!n&&o.has(`KeyR`);let l=o.has(`ShiftLeft`)||o.has(`ShiftRight`),u=this._updateForwardHorizontal(),d=this.items.update(this.player,u);this.targetItem=d;let f=this.layout.exit,p=!1;f&&f.breach&&(p=Math.hypot(this.player.x-f.breach.x,this.player.z-f.breach.z)<2.85&&a===`exit`),this.breach.near=p;let m=p&&!d&&o.has(`KeyE`);if(m){if(this.breach.hold=G(this.breach.hold+e/1.85,0,1),this.shake=Math.max(this.shake,.03),this.breach.hold>=1){this.finishLevel();return}}else this.breach.hold=Math.max(0,this.breach.hold-e*1.5);if(n&&f&&f.type===`level2`&&a===`exit2`&&Math.hypot(this.player.x-f.x,this.player.z-f.z)<1.75){this.finishLevel1();return}let h=(s!==0||c!==0)&&!m;this.sprinting=l&&h&&!this.crouch&&!this.ears&&this.stamina>0&&!this.exhausted;let g=2.35;this.crouch?g=1.45:this.ears?g=1.6:this.sprinting&&(g=4.35),h||(g=0);let _=-Math.sin(this.yaw)*s+Math.cos(this.yaw)*c,v=-Math.cos(this.yaw)*s-Math.sin(this.yaw)*c,y=Math.hypot(_,v);y>1e-4?(_/=y,v/=y):v=_=0,this.vel.x=C1(this.vel.x,_*g,h?13:17,e),this.vel.z=C1(this.vel.z,v*g,h?13:17,e),Math.abs(this.vel.x)<.002&&(this.vel.x=0),Math.abs(this.vel.z)<.002&&(this.vel.z=0);let b=this.player.x,x=this.player.z;this.player.x+=this.vel.x*e,this.player.z+=this.vel.z*e,this.world.resolveCircle(this.player,.3);let S=Math.hypot(this.player.x-b,this.player.z-x),C=e>1e-5?S/e:0;this.sprinting&&h?(this.stamina=Math.max(0,this.stamina-14.5*e),this.staminaDelay=.9,this.stamina<=0&&(this.exhausted=!0,this.sprinting=!1,this.toast(`OUT OF BREATH — SLOW DOWN.`,{kind:`warn`,duration:2200}))):(this.staminaDelay-=e,this.staminaDelay<=0&&(this.stamina=Math.min(100,this.stamina+(this.crouch?22:16)*e)),this.exhausted&&this.stamina>28&&(this.exhausted=!1));let w=this.sprinting?`sprint`:this.crouch?`crouch`:`walk`,T=this.sprinting?.98:this.crouch?.62:.78;if(S>2e-4&&C>.35){if(this.footAccum+=S,this.footAccum>=T){this.footAccum-=T;let e=n?Math.random()<.38:a===`red`||a===`blackout`?Math.random()<.45:Math.random()<.2;this.audio.playStep(w,e);let t=this.sprinting?.95:this.crouch?.14:.42;this.ears&&(t*=.22),this.hound&&this.hound.onNoise(this.player.x,this.player.z,G(t,0,1),this.player)}}else this.footAccum=Math.min(this.footAccum,T*.6);let E=this.crouch?5.4:this.sprinting?11.4:8.1;this.moveK=C1(this.moveK,C>.3?G(C/2.35,0,1.55):0,9,e),this.bobPhase+=e*E*G(C/2.35,0,1.5),this.crouchBlend=C1(this.crouchBlend,+!!this.crouch,10,e),this.updateCamera(e),n?(this.updateFlicker(e,a,t),this.updateCrates(e)):this.updateSpike(e,a,t),this.updateComposure(e,a,t),this.state===`playing`&&(n?this.updateShades(e,a,t):this.hound&&this.updateHound(e,a,t))}updateFlicker(e,t,n){let r=this.flicker,i=t===`base`;switch(r.phase){case`idle`:r.dark=0,i?r.cooldown=Math.max(r.cooldown,10):(r.cooldown-=e,r.cooldown<=0&&(r.phase=`warn`,r.timer=4.2,r.cue1=!1,this.audio.playWhoosh(.45),this.toast(`THE LIGHTS STUTTER — FLICKERING INCOMING. FIND A GREEN EXIT SIGN. DO NOT RUN.`,{kind:`warn`,duration:4200})));break;case`warn`:{if(i){r.phase=`idle`,r.dark=0,r.cue1=!1,r.cooldown=9+Math.random()*5;break}r.timer-=e;let t=G(1-r.timer/4.2,0,1);r.dark=t*.22*(Math.sin(this.time*(9+t*22))>0?.4+.6*t:.15+.5*t),t>.45&&!r.cue1&&(r.cue1=!0,this.audio.playScratch(0,.35),this.audio.playWhoosh(.5)),r.timer<=0&&(r.phase=`dark`,r.timer=12+Math.random()*4.5,r.dark=1,r.count=(n.flickers||0)+1,n.flickers=r.count,r.maxShades=Math.min(4,2+Math.floor((r.count-1)/2)),r.drip=1.2+Math.random()*2.5,this.audio.playScratch(0,.5),this.audio.playWhoosh(.7),this.audio.playWhisper(0,.5),this.shake=Math.max(this.shake,.22),this.flash=Math.max(this.flash,.2),this.flashColor=[.6,.72,.9],this.shades&&(this.shades.spawnTimer=.9),this.toast(`BLACKOUT — DO NOT USE YOUR LIGHT. KEEP OUT OF THE HALLS. DO NOT RUN.`,{kind:`danger`,duration:4600}));break}case`dark`:r.timer-=e,r.dark=1,r.drip-=e,r.drip<=0&&(r.drip=3.4+Math.random()*4.2,Math.random()<.55?this.audio.playWhisper(G((Math.random()-.5)*1.4,-.8,.8),.36):this.audio.playCreak(G((Math.random()-.5)*1.2,-.8,.8),.32)),r.timer<=0&&(r.phase=`return`,r.timer=1.6);break;case`return`:r.timer-=e,r.dark=1-G(1-r.timer/1.6,0,1),r.cue1||(r.cue1=!0,this.audio.playWhoosh(.75),this.audio.playScratch(0,.28),this._refreshCrates(2+ +(Math.random()<.5)),this.flash=Math.max(this.flash,.32),this.flashColor=[.92,.98,.94]),r.timer<=0&&(r.phase=`idle`,r.dark=0,r.cooldown=26+Math.random()*14,r.cue1=!1);break;default:r.phase=`idle`,r.dark=0,r.cooldown=24}this._updateDrawCue(e,t),this.flickerDark=C1(this.flickerDark,r.dark,r.phase===`dark`?14:9,e),r.dark===0&&this.flickerDark<.002&&(this.flickerDark=0)}_updateDrawCue(e,t){let n=this._drawCue||={light:!1,run:!1,cd:0};if(this.flicker.phase!==`dark`||t!==`hall`){n.light=!1,n.run=!1,n.cd=0;return}n.cd=Math.max(0,n.cd-e);let r=!!this.lightOn,i=!!this.sprinting,a=r&&!n.light,o=i&&!n.run;if((a||o)&&n.cd<=0){let e;e=r&&i?`LIGHT AND RUNNING — THE DULLERS ARE DRAWN TO YOU. THEY MOVE FASTER AND COME SOONER. [F] LIGHT OFF · STOP RUNNING.`:r?`YOUR LIGHT CUTS THE DARK — THE DULLERS ARE DRAWN TO IT. THEY MOVE FASTER. [F] SWITCH IT OFF.`:`YOUR RUNNING ECHOES — THE DULLERS ARE DRAWN TO IT. THEY COME SOONER. STOP RUNNING.`,this.toast(e,{kind:`danger`,duration:3900}),this.audio.playWhisper(0,r?.55:.36),r&&this.audio.playScratch(0,.24),n.cd=3.2}n.light=r,n.run=i}updateShades(e,t,n){let r=this.shades;if(!r)return;this._updateForwardHorizontal();let i=t===`hall`;r.update(e,this.time,{px:this.player.x,pz:this.player.z,fx:this._fh.x,fz:this._fh.z,dark:this.flickerDark,phase:this.flicker.phase,inHall:i,lightOn:this.lightOn,sprinting:this.sprinting,alive:this.state===`playing`,maxShades:this.flicker.maxShades||3,flickerCount:this.flicker.count||0})}_refreshCrates(e){let t=this.layout;if(!t||!t.crates||!this.items)return;let n=-Math.sin(this.yaw),r=-Math.cos(this.yaw),i=this.player.x,a=this.player.z,o=t.crates.filter(e=>!e.active);if(!o.length)return;for(let e=o.length-1;e>0;e--){let t=Math.floor(Math.random()*(e+1));[o[e],o[t]]=[o[t],o[e]]}let s=0;for(let c of o){if(s>=e)break;let o=c.x-i,l=c.z-a,u=Math.hypot(o,l);u<5.5||u>34||(o*n+l*r)/u>.1&&u<18||(c.opened=!1,t.setCrateActive(c,!0),s++)}if(s<e)for(let c of o){if(s>=e)break;if(c.active)continue;let o=c.x-i,l=c.z-a,u=Math.hypot(o,l);u<3.2||(o*n+l*r)/Math.max(u,.01)>.3&&u<16||(c.opened=!1,t.setCrateActive(c,!0),s++)}this.items.syncCrates()}updateCrates(e){if(this.crateTimer>0){this.crateTimer-=e;return}let t=this.layout;if(!t||!t.crates||!this.items){this.crateTimer=2.5;return}this.crateTimer=2.2+Math.random()*1.6;let n=-Math.sin(this.yaw),r=-Math.cos(this.yaw),i=this.player.x,a=this.player.z,o=!1;for(let e of t.crates){if(!e.active||e.opened)continue;let s=Math.hypot(e.x-i,e.z-a);s<3.6||((e.x-i)*n+(e.z-a)*r)/s<-.25&&Math.random()<.16&&(t.setCrateActive(e,!1),o=!0)}o&&this.items.syncCrates()}checkLevel1Checkpoint(e){let t=this.run;if(e!==`base`||!this.layout.base)return;let n=t.checkpoint;Math.hypot(this.player.x-this.layout.base.respawn.x,this.player.z-this.layout.base.respawn.z)>7.5||n&&n.level===`level1`&&/base alpha/i.test(n.label||``)&&t.baseSaved||(t.baseSaved=!0,t.checkpoint={x:this.layout.base.respawn.x,z:this.layout.base.respawn.z,yaw:this.layout.base.respawn.yaw,label:`M.E.G. Base Alpha`,level:`level1`,at:Math.round(t.time)},this.audio.playPickup(),n&&n.label===`M.E.G. Base Alpha`||this.toast(`CHECKPOINT — M.E.G. BASE ALPHA. THE LAMPS STAY LIT HERE. GAME SAVED.`,{kind:`good`,duration:5400}),this.persistRun())}updateCamera(e){let t=this.moveK,n=this.sprinting?1.45:1,r=Math.sin(this.bobPhase*2)*.026*t*n*(1-.45*this.crouchBlend),i=Math.sin(this.bobPhase)*.016*t*(1-.3*this.crouchBlend),a=px(1.62,1.04,this.crouchBlend)-(this.sprinting?.02:0);this.eyeH=C1(this.eyeH,a,12,e);let o=Math.cos(this.yaw),s=-Math.sin(this.yaw),c=this.eyeH+r,l=this.run?G(1-this.run.composure/100,0,1):0,u=(this.ears?0:this.buzzLevel)*.0045,d=this.yaw+Math.sin(this.time*.9)*.006*l+this.shake*.02*Math.sin(this.time*61),f=this.pitch+Math.cos(this.bobPhase*2)*.006*t+Math.sin(this.time*1.3)*.005*l+this.shake*.02*Math.sin(this.time*73)+Math.sin(this.time*37)*u,p=Math.sin(this.bobPhase)*.008*t*(this.sprinting?1.3:1)+Math.sin(this.time*.7)*.008*l+this.shake*.035*Math.sin(this.time*47)+Math.sin(this.time*29)*u*1.8;if(this.breach.hold>.01&&this.breach.near){let e=this.breach.hold;c+=Math.sin(this.time*9)*.007*e,p+=Math.sin(this.time*13)*.018*e}this.camera.position.set(this.player.x+o*i,c,this.player.z+s*i),this.camera.rotation.set(f,d,p),this._updateForwardVec()}updateSpike(e,t,n){let r=this.spike,i=t===`manila`||t===`blackout`||t===`dark`;switch((r.phase===`warn`||r.phase===`peak`)&&i&&(r.phase=`fade`,r.timer=Math.min(r.timer,.9),r.cooldown=5.5),r.phase){case`idle`:r.target=0,i?r.cooldown=Math.max(r.cooldown,4):(r.cooldown-=e,r.cooldown<=0&&(r.phase=`warn`,r.timer=2.6,this.toast(`LIGHT SPIKE INCOMING — HOLD [R] TO COVER YOUR EARS`,{kind:`warn`,duration:3400})));break;case`warn`:r.timer-=e,r.target=.04+.42*G(1-r.timer/2.6,0,1),r.timer<=0&&(r.phase=`peak`,r.timer=5.2);break;case`peak`:r.timer-=e,r.target=G(.8+.14*Math.sin(this.time*17.3)+.07*Math.sin(this.time*43.1),.5,1),r.timer<=0&&(r.phase=`fade`,r.timer=1.5);break;case`fade`:r.timer-=e,r.target=.78*Math.max(0,r.timer/1.5),r.timer<=0&&(r.phase=`idle`,r.timer=0,r.target=0,r.cooldown=21+Math.random()*11);break;default:r.phase=`idle`,r.target=0}return this.buzzLevel=C1(this.buzzLevel,r.target,r.phase===`peak`?18:9,e),r.target===0&&this.buzzLevel<.002&&(this.buzzLevel=0),r.phase===`peak`&&this.buzzLevel>.2&&(this.ears?n.composure=Math.min(100,n.composure+.75*e):(n.composure-=8.6*this.buzzLevel*e,this.shake=Math.max(this.shake,.045*this.buzzLevel))),this.buzzLevel}updateComposure(e,t,n){let r=0,i=this.levelId===`level1`;if(i){let e=this.flickerDark>.55,n=t===`hall`;r+=t===`base`?9:n?e?-2.2:.15:t===`exit2`?-.5:.35,n&&e&&this.lightOn&&(r-=.5)}else r+=t===`blackout`||t===`dark`?this.lightOn?-.35:-1.5:t===`red`?-1.1:t===`manila`?11:t===`exit`?-.25:t===`wet`?-.35:t===`storage`?0:.12;let a=this.hound;if(a&&a.active&&t!==`manila`){let e=Math.hypot(this.player.x-a.x,this.player.z-a.z);a.state===`chase`?r-=2.1*G(1.2-e/22,.25,1):a.state===`eyelock`?r-=.9*G(1.1-e/20,.2,1):(a.state===`stalk`||a.state===`investigate`)&&e<11&&(r-=.5)}if(i&&this.shades&&t!==`base`){let e=this.shades.nearestDist;e<9&&(r-=G(1-e/9,0,1)*(this.flickerDark>.55?1.6:.6))}if(n.composure=G(n.composure+r*e,0,100),n.composure<=50&&!n.warned50&&(n.warned50=!0,i?this.toast(t===`hall`?`YOUR HANDS ARE SHAKING. FIND A GREEN EXIT SIGN — OR M.E.G. BASE ALPHA. DRINK [Q].`:`YOUR HANDS ARE SHAKING. BASE ALPHA IS YOUR SAFE BED. DRINK [Q].`,{kind:`warn`,duration:4400}):this.toast(`YOUR HANDS ARE SHAKING. FIND THE MANILA ROOM. DRINK [Q].`,{kind:`warn`,duration:4200})),n.composure<=25&&!n.warned25&&(n.warned25=!0,this.toast(i?`EVERYTHING IS TOO CLOSE. YOU NEED ALMOND WATER — [Q] — OR A WARM LAMP AT BASE ALPHA.`:`EVERYTHING IS TOO LOUD. YOU NEED ALMOND WATER — [Q].`,{kind:`danger`,duration:4200})),n.composure>60&&(n.warned50=!1),n.composure>35&&(n.warned25=!1),n.composure<=0){let e;e=i?t===`hall`&&this.flickerDark>.5||this.shades&&this.shades.nearestDist<6&&this.flickerDark>.5?`shade`:`collapse`:this.buzzLevel>.15&&!this.ears?`buzz`:`collapse`,this.die(e)}}computeManilaRespawn(){let e=this.layout.manila;if(!e)return{x:this.layout.spawn.x,z:this.layout.spawn.z,yaw:0};let[t,n]=Ev[e.portalSide];return{x:e.center.x-t*1.25,z:e.center.z-n*1.25,yaw:Math.atan2(-t,-n)}}checkManilaCheckpoint(e){let t=this.run;if(e!==`manila`||t.checkpoint||!this.layout.manila)return;let n=this.computeManilaRespawn();t.checkpoint={x:n.x,z:n.z,yaw:n.yaw,label:`Manila Room`,at:Math.round(t.time)},this.audio.playPickup(),this.toast(`CHECKPOINT — THE MANILA ROOM. IT WILL NOT FOLLOW YOU IN HERE. GAME SAVED.`,{kind:`good`,duration:5400}),this.persistRun()}updateHound(e,t,n){let r=this.hound,i=Math.floor(this.player.x/4),a=Math.floor(this.player.z/4),o=this.layout.routeAt(i,a);if(!r.activated&&this.houndTriggered&&(this.houndCooldown>0&&(this.houndCooldown-=e),this.houndCooldown<=0&&t!==`manila`&&(r.activate(this.player),r.activated?this.toast(`A HOWL ROLLS THROUGH THE WALLS. IT KNOWS YOU ARE HERE.`,{kind:`danger`,duration:5200}):this.houndCooldown=2.5)),!this.houndTriggered&&t!==`manila`){let e=this.layout.arch?this.layout.arch.index:4,t=n.notesRead.has(`hound`),r=o!==void 0&&o>=e+4;if(t&&o!==void 0&&o>=e+2||r||n.time>95){if(this.houndTriggered=!0,!n.sightingSeen&&this.tryStartSighting(o))return;this.houndCooldown=.9}}t===`exit`&&!n.exitEntered&&(n.exitEntered=!0,this.houndTriggered=!0,this.houndCooldown=0,r.triggerFinalChase(this.player),this.toast(`IT IS COMING. HOLD ITS EYES, THEN HOLD [E] AT THE FLICKERING WALL.`,{kind:`danger`,duration:5600}));let s=r.state;if(this._updateForwardVec(),r.update(e,this.time,{player:this.player,cameraPos:this.camera.position,cameraDir:this._fwd,playerZone:t,crouching:this.crouch||this.crouchBlend>.5,lightOn:this.lightOn}),r.state!==s&&this.onHoundStateChange(s,r.state,r),this.lastHoundState=r.state,r.state===`attack`){let e=Math.hypot(this.player.x-r.x,this.player.z-r.z);r.attackTimer>.3&&e<2.55&&this.die(`hound`)}}tryStartSighting(e){if(!this.hound||!this.world||!this.layout||!this.cine)return!1;let t=this.hound,n=this.layout.route,r=Math.floor(this.player.x/4),i=Math.floor(this.player.z/4),a=[];if(e!==void 0)for(let t=2;t<=5;t++){let r=e+t;r<n.length-1&&a.push(n[r])}for(let e=-5;e<=5;e++)for(let t=-5;t<=5;t++){let n=Math.abs(t)+Math.abs(e);n<3||n>6||a.push({x:r+t,z:i+e})}for(let e of a){let n=this.layout.cellType(e.x,e.z);if([`manila`,`red`,`exit`,`wet`,`storage`,`dark`].includes(n))continue;let a=(e.x+.5)*4,o=(e.z+.5)*4,s=Math.hypot(a-this.player.x,o-this.player.z);if(s<4.2||s>11.5||!this.world.hasLOS(this.player.x,this.player.z,a,o,!0))continue;let c=Math.atan2(-(a-this.player.x),-(o-this.player.z)),l=Math.atan2(Math.sin(c-this.yaw),Math.cos(c-this.yaw));if(Math.abs(l)>1.2||!t._pathExists(r,i,e.x,e.z))continue;let u=Math.atan2(this.player.x-a,this.player.z-o),d={x:a,z:o};return this.world.resolveCircle(d,.42),t.x=d.x,t.z=d.z,t.yaw=u,t.activated=!0,t.root.visible=!0,t.root.position.set(t.x,0,t.z),t.root.rotation.y=t.yaw,t.state=`stalk`,t.speed=0,t.waypoints=[],t.repathTimer=0,t.idleTimer=0,t.gaze=0,t.gazeHold=0,t.gazeImmune=99,t.finalChase=!1,t.distance=s,t.model.cur.rear=0,t.lastKnown={x:this.player.x,z:this.player.z},this.run.sightingSeen=!0,this.simZone=this.layout.cellType(r,i),this.keys.clear(),this.vel.x=0,this.vel.z=0,this.breach.hold=0,this.crouch=!1,this.ears=!1,this.sprinting=!1,this.state=`cutscene`,this.last=performance.now(),this.updateLockHint(),this.cine.startSighting({hx:d.x,hz:d.z,houndYaw:u,dartX:Math.cos(u),dartZ:-Math.sin(u)}),!0}return!1}onHoundStateChange(e,t,n){t===`eyelock`&&e!==`eyelock`?this.toast(`IT STOPPED — HOLD ITS EYES. DO NOT LOOK AWAY.`,{kind:`danger`,duration:2400}):t===`chase`&&e!==`chase`?this.toast(e===`eyelock`?`IT SHRIEKS AND LUNGES. RUN.`:`IT SEES YOU — RUN, OR STARE IT DOWN.`,{kind:`danger`,duration:2800}):e===`chase`&&t===`investigate`?this.toast(`IT LOST YOU. STAY QUIET AND KEEP MOVING.`,{kind:`good`,duration:3200}):t===`retreat`&&e===`eyelock`&&this.toast(`IT IS BACKING OFF. GO — QUIETLY.`,{kind:`good`,duration:3200})}computeDanger(){if(!this.run)return 0;if(this.levelId===`level1`){let e=0,t=this.flickerDark||0;this.flicker.phase===`warn`&&(e=Math.max(e,.12+.2*(1-G(this.flicker.timer/4.2,0,1)))),t>.1&&(e=Math.max(e,t*.34));let n=this.shades;return n&&n.nearestDist<12&&(e=Math.max(e,G(1-n.nearestDist/12,0,1)*.85*G(t,.2,1))),G(e,0,1)}if(!this.hound||!this.hound.active)return 0;if(this.simZone===`manila`)return .04;let e=this.hound,t=G(1-(typeof e.distance==`number`?e.distance:Math.hypot(this.player.x-e.x,this.player.z-e.z))/15,0,1),n=0;switch(e.state){case`chase`:n=.5+.5*t;break;case`eyelock`:n=.42+.4*t;break;case`attack`:n=1;break;case`investigate`:n=.16+.34*t;break;case`stalk`:n=.08+.38*t;break;case`retreat`:n=.1*t;break;default:n=0}return G(n,0,1)}skipDying(){this.state===`dying`&&this.dying&&this.dying.cause===`hound`&&(this.dying.t<.4||this.showDeath(`hound`))}_beginHoundKill(){let e=this.hound,t=this.player.x,n=this.player.z,r=-Math.sin(this.yaw),i=-Math.cos(this.yaw),a=1.5;if(e){let o=e.x-t,s=e.z-n,c=Math.hypot(o,s);c>.2&&c<4.5&&(r=o/c,i=s/c,a=c)}let o=G(a,1.3,1.65);for(let e=0;e<4;e++){let e=t+r*o,a=n+i*o,s={x:e,z:a};if(!(this.world&&this.world.resolveCircle(s,.5))||Math.hypot(s.x-e,s.z-a)<.25)break;o=Math.max(.95,o-.22)}let s={x:t-r*.38,z:n-i*.38};this.world&&this.world.resolveCircle(s,.22);let c=Math.atan2(-r,-i);this.dying.kill={nx:r,nz:i,D0:o,yawToHound:c,startYaw:this.yaw,startPitch:this.pitch,startEye:this.eyeH||1.62,floorX:s.x,floorZ:s.z},e&&(e.activated=!0,e.root.visible=!0,e.x=t+r*o,e.z=n+i*o,e.yaw=c,e.root.position.set(e.x,0,e.z),e.root.rotation.y=c,e.state=`attack`,e.speed=0,e.model.cur.rear=.3,e.model.cur.jaw=.95,e.model.cur.lunge=.35,e.model.cur.headPitch=-.1,e.debugLabel=`kill`),this.camera.fov=72,this.camera.updateProjectionMatrix(),this._el.hud.classList.add(`hidden`),this._el.lockhint.classList.add(`hidden`),this.cine&&this.cine.setOverlay({show:!0,cam:`REC · LEVEL 0 · 02:47 AM`,cap:``,skip:!0,flash:0}),this.audio&&this.audio.cue(`impact`,{gain:.55,rate:1.15})}_simulateHoundKill(e,t,n){let r=t.t,i=t.kill,a=t.ev;if(r>=3.6){this.showDeath(`hound`);return}let o=this.player.x,s=this.player.z,c,l,u,d,f=0,p,m=0;if(r<.28){let e=q(0,.28,r);c=px(i.D0+.45,1.34,e),l=px(.3,.75,e),u=1,p=px(.3,.5,e),d=-.08,m=.12*Math.sin(e*Math.PI)}else if(r<1.4){let e=q(.28,.85,r);c=px(1.34,1.12,e),l=px(.75,.04,e),u=px(.92,.56,e)+.05*Math.sin(r*11)*q(.5,.9,r),u=px(u,1,q(1.15,1.4,r)),p=px(.5,.82,e)+.15*q(1.15,1.4,r),d=px(-.08,.64,q(.35,1.1,r))+.03*Math.sin(r*2.6),f=.14*Math.sin(r*1.5)*(1-q(.95,1.3,r))}else if(r<1.88){let e=q(1.4,1.54,r),t=q(1.62,1.88,r);c=px(1.12,.99,e)+.02*t,l=px(.04,.1,e)+.24*t,u=1-.96*q(1.48,1.575,r),p=px(.97,1.12,e)-.06*t,d=px(.6,.5,e),f=.06*Math.sin(r*42)*t}else if(r<2.46){let e=r-1.88;c=1+.03*Math.sin(r*8),l=.42+.06*Math.sin(r*9),u=.26+.2*Math.abs(Math.sin(r*9.5)),p=.98+.08*Math.sin(r*12),d=.42+.09*Math.sin(r*10.5),f=.3*Math.sin(e*11.5)*Math.exp(-e*1.1)}else if(r<3){let e=q(2.46,2.7,r),t=q(2.76,2.9,r);c=px(1,.98,e),l=px(.42,.72,e),p=px(.98,1.14,e),u=(.35+.65*q(2.46,2.6,r))*(1-t)+.02,d=px(.42,.3,e),f=.05*Math.sin((r-2.46)*22)*(1-t)}else c=.98,l=.72,p=1.14,u=.02,d=.3,f=.02*Math.sin(r*30);let h=o+i.nx*c,g=s+i.nz*c;n.x=h,n.z=g,n.yaw=i.yawToHound,n.root.position.set(h,m,g),n.root.rotation.y=i.yawToHound,n.root.visible=!0,n.model.update(e,this.time,{speed:0,rear:l,jaw:u,headYaw:f,headPitch:d,lunge:p,attacking:!0,direct:!0}),n.root.updateMatrixWorld(!0);let _=n.model.headWorld(this._tmpV);r>=.62&&!a.has(`growl1`)&&(a.add(`growl1`),this.audio.playHound(`growl`,null,{state:`eyelock`})),r>=1.05&&!a.has(`snarl1`)&&(a.add(`snarl1`),this.audio.playHound(`snarl`)),r>=1.56&&!a.has(`bite1`)&&(a.add(`bite1`),this.audio.cue(`killBite`,{gain:1,rate:1.02}),this.flash=Math.max(this.flash,.42),this.flashColor=[.5,.02,.015],this.shake=Math.max(this.shake,.75)),r>=1.95&&!a.has(`snarl2`)&&(a.add(`snarl2`),this.audio.playHound(`snarl`)),r>=2.5&&!a.has(`lunge2`)&&(a.add(`lunge2`),this.audio.playHound(`growl`,null,{state:`eyelock`}),this.audio.playHound(`snarl`)),r>=2.78&&!a.has(`bite2`)&&(a.add(`bite2`),this.audio.cue(`killBite`,{gain:1,rate:.84}),this.audio.cue(`impact`,{gain:.6,rate:.9}),this.flash=Math.max(this.flash,.5),this.flashColor=[.42,.015,.012],this.shake=Math.max(this.shake,1)),r>=3.05&&!a.has(`ring`)&&(a.add(`ring`),this.audio.cue(`tinnitus`,{gain:.45}));let v=q(0,.24,r),y=px(o,i.floorX,v),b=px(s,i.floorZ,v),x=px(i.startEye,.44,v);x+=-.06*q(1.5,1.62,r)-.05*q(1.62,1.9,r)-.13*q(2.72,2.94,r),x=Math.max(.13,x);let S=px(.04,0,q(2.46,2.7,r))+.1*(1-q(.3,.8,r)),C=_.x-y,w=_.y-S-x,T=_.z-b,E=Math.atan2(-C,-T),D=Math.atan2(w,Math.max(.2,Math.hypot(C,T))),O=q(0,.26,r),k=E-i.startYaw;k=Math.atan2(Math.sin(k),Math.cos(k));let A=i.startYaw+k*O,ee=px(i.startPitch,D,O),j=.22*v+.02*Math.sin(r*2.7);j+=.24*q(1.56,1.75,r)*(1-.35*q(2,2.4,r)),j+=.52*q(2.72,3.02,r);let te=.05*this.shake+.01+.05*Math.exp(-(((r-1.56)/.06)**2))+.07*Math.exp(-(((r-2.78)/.07)**2)),M=te*(Math.sin(this.time*58)+.55*Math.sin(this.time*83+1.3)),ne=te*(Math.sin(this.time*67+.7)+.55*Math.sin(this.time*91+2.1)),N=q(1.9,2,r)*(1-q(2.4,2.5,r));ee+=M+N*.07*Math.sin(r*14),A+=ne+N*.09*Math.sin(r*12+.6),j+=M*1.4,this.yaw=A,this.pitch=ee,this.camera.position.set(y,x,b),this.camera.rotation.set(ee,A,j),this._updateForwardVec();let re=px(72,56,q(0,.55,r));re+=9*Math.exp(-r*7)+7*Math.exp(-(((r-1.52)/.12)**2))+8*Math.exp(-(((r-2.72)/.14)**2)),re=G(re,48,84),Math.abs(this.camera.fov-re)>.03&&(this.camera.fov=re,this.camera.updateProjectionMatrix()),t.damage=G(.32+.4*v+.34*q(1.5,1.62,r)+.3*q(2.72,2.9,r),0,1),this.fadeColor=[.03,.005,.004],this.fadeValue=q(2.88,3.36,r)}simulateDying(e){let t=this.dying;if(!t)return;t.t+=e;let n=this.hound;if(t.cause===`hound`){n&&t.kill?this._simulateHoundKill(e,t,n):t.t>=1.08&&this.showDeath(`hound`);return}let r=q(0,.75,t.t);this.eyeH=px(this.eyeH,.42,1-Math.exp(-6*e)),this.camera.position.set(this.player.x+Math.sin(this.time*1.3)*.03*r,this.eyeH,this.player.z),this.camera.rotation.set(this.pitch+.16*r,this.yaw+Math.sin(this.time*.7)*.12*r,.4*r*Math.sin(this.time*1.1)),this.fadeValue=q(.15,.85,t.t)*.95,this.fadeColor=[.015,.012,.008],t.t>=.95&&this.showDeath(t.cause)}simulateEndingOut(e){let t=this.endingOut;if(!t||!this.layout.exit||t.loading)return;if(t.mode===`level2`){t.t+=e;let n=t.t,r=t.ev;this._updateForwardHorizontal();let i=n<1.7?2.1:Math.max(0,2.1-(n-1.7)*2.4);this.player.x+=this._fh.x*i*e,this.player.z+=this._fh.z*i*e,this.world.resolveCircle(this.player,.25);let a=q(.15,2.3,n);if(this.camera.position.set(this.player.x+Math.sin(this.time*41)*.012*(1-a),px(1.62,1.5,a)+Math.sin(n*6.2)*.01,this.player.z),this.camera.rotation.set(this.pitch*(1-a*.5)+Math.sin(n*2.1)*.01,this.yaw+Math.sin(n*1.15)*.028*a,Math.sin(n*.95)*.016*a),this.shake=Math.max(0,this.shake-e*2),n<2.25)this.fadeColor=[.86,.95,.9],this.fadeValue=q(.45,2.25,n)*.86,!r.has(`w1`)&&n>.12&&(r.add(`w1`),this.audio.playWhoosh(.6));else{let e=Math.sin(n*52)>-.1?1:.55;this.fadeColor=[.93,.97,.93],this.fadeValue=Math.min(1,.86+(n-2.25)*.6)*(.92+.08*e),!r.has(`white`)&&n>2.4&&(r.add(`white`),this.audio.playWhoosh(.45))}n>=3.05&&this.showEnding();return}t.t+=e;let n=t.t,r=t.ev,i=this.layout.exit.breach;if(!i){this._beginEnterLevel1();return}let a=i.x-this.player.x,o=i.z-this.player.z,s=Math.hypot(a,o)||1,c=a/s,l=o/s,u=q(0,.8,n)*3.4;n<1.25&&(this.player.x+=c*u*e,this.player.z+=l*u*e,this.world.resolveCircle(this.player,.2));let d=q(.15,1.2,n);if(this.camera.position.set(this.player.x+Math.sin(this.time*55)*.022*Math.max(0,1-n*.9),px(1.56,1.32,d)+Math.sin(n*9)*.02,this.player.z),this.camera.rotation.set(.02+Math.sin(this.time*39)*.03*Math.max(0,1-n*.8)-.03*d,Math.atan2(-c,-l)+Math.sin(this.time*31)*.05*Math.max(0,1-n*1.3),Math.sin(this.time*47)*.07*Math.max(0,1-n*1.4)+.04*d),n<1.2)this.fadeValue=0,this.flash=Math.max(this.flash,G(.8-n*.8,0,1)),this.flashColor=[1,.97,.9],this.fadeColor=[.008,.01,.016],this.shake=Math.max(this.shake,.16+.55*d),r.has(`w1`)||(r.add(`w1`),this.audio.playWhoosh(.86)),n>.42&&!r.has(`w2`)&&(r.add(`w2`),this.audio.playWhoosh(1.14)),n>.82&&!r.has(`over`)&&(r.add(`over`),this.cine&&this.cine.setOverlay({cam:`REC · THE BREACH`,cap:`THE LOBBY LETS GO.`,skip:!0}));else if(n<1.85)this.fadeColor=[.008,.01,.016],this.fadeValue=q(1.2,1.85,n),this.flash=Math.max(0,this.flash-e*2.4),r.has(`black`)||(r.add(`black`),this.cine&&this.cine.setOverlay({cam:``,cap:``,skip:!0}));else if(n<2.65)this.fadeColor=[.008,.01,.016],this.fadeValue=1,r.has(`void`)||(r.add(`void`),this.cine&&this.cine.setOverlay({cam:``,cap:`YOU FALL THROUGH.`,skip:!0}));else if(n<3.05){this.fadeColor=[.93,.95,.89];let e=Math.sin((n-2.65)*64)>-.25?1:.32;this.fadeValue=.72+.28*e,r.has(`white`)||(r.add(`white`),this.cine&&this.cine.setOverlay({cam:``,cap:``,skip:!1}),this.audio.playWhoosh(.5))}else this._beginEnterLevel1()}updateHud(e){let t=this._el,n=this.run,r=this.hound,i=this.layout;if(!n||!i)return;let a=this.state===`playing`,o=G(n.composure,0,100);t[`sanity-fill`].style.width=`${o.toFixed(1)}%`,t[`sanity-fill`].classList.toggle(`low`,o<35),t[`sanity-fill`].classList.toggle(`mid`,o>=35&&o<62),t[`sanity-val`].textContent=String(Math.round(o));let s=G(this.stamina,0,100);t[`stamina-fill`].style.width=`${s.toFixed(1)}%`,t[`stamina-fill`].classList.toggle(`low`,s<25||this.exhausted),t[`stamina-val`].textContent=String(Math.round(s));let c=i.id===`level1`;t[`chip-water`].textContent=`ALMOND WATER ×${n.bottles}`,t[`chip-water`].classList.toggle(`chip-empty`,n.bottles<=0),t[`chip-notes`].textContent=`FIELD LOG ${this._notesFound()}/${i.noteCount}`;let l=Math.floor(this.player.x/4),u=Math.floor(this.player.z/4),d=i.cellType(l,u);t[`chip-zone`].textContent=c?gx[d]||`THE HALLS`:mx[d]||`THE LOBBY`,t[`chip-zone`].classList.toggle(`chip-safe`,c?d===`base`||d===`corridor`||d===`infirmary`||d===`office`||d===`rubber`||d===`brick`||d===`art`:d===`manila`),t[`chip-light`].textContent=this.lightOn?`LIGHT ON`:`LIGHT OFF`,t[`chip-light`].classList.toggle(`chip-on`,this.lightOn),t[`chip-light`].classList.toggle(`chip-danger`,c&&this.lightOn&&this.flicker.phase===`dark`&&d===`hall`),t[`rec-time`].textContent=vx(n.time);let f=i.signalAt(this.player.x,this.player.z),p=f.strength>0?Math.max(1,Math.round(G(f.strength,0,1)*8)):0,m;this._barsOn!==p&&(this._barsOn=p,t.signalBars.forEach((e,t)=>e.classList.toggle(`on`,t<p))),m=f.strength<=0?`NO SIGNAL`:c?f.steps===0?f.target===`exit-door`?`GREEN EXIT`:`LEVEL 2 THRESHOLD`:`${f.steps} STEP${f.steps===1?``:`S`} ${f.target===`exit-door`?`TO EXIT`:`TO LEVEL 2`}`:f.steps===0?`THE SOURCE`:`${f.steps} ROOM${f.steps===1?``:`S`} AWAY`,t[`signal-text`].textContent=m,t[`hud-signal`].classList.toggle(`signal-near`,f.near);let h=!1;if(a&&r&&r.active&&d!==`manila`&&(r.state===`eyelock`||r.gazing&&r.gaze>.04&&[`chase`,`stalk`,`investigate`].includes(r.state))&&(h=!0),t[`hud-gaze`].classList.toggle(`hidden`,!h),t.crosshair.classList.toggle(`gaze-on`,h),t.crosshair.classList.toggle(`gaze-lock`,h&&!!r&&r.state===`eyelock`),h&&r){t[`gaze-fill`].style.width=`${Math.round(G(r.gaze,0,1)*100)}%`;let e=r.state===`eyelock`;t[`gaze-label`].textContent=e?`HOLD YOUR GAZE`:`KEEP STARING`,t[`gaze-sub`].textContent=e?`IT HAS STOPPED — DO NOT LOOK AWAY`:`EYE CONTACT SLOWS IT — IT STOPS WHEN YOU STARE`,t[`hud-gaze`].classList.toggle(`gaze-near`,r.gaze>.75)}let g=this.spike,_=this.flicker,v=c?a&&_.phase!==`idle`:a&&(g.phase!==`idle`||this.buzzLevel>.02);if(t[`hud-spike`].classList.toggle(`hidden`,!v),t.hud.classList.toggle(`spike-on`,v),v&&c){let e,n,r=0,i=!0,a=!1;if(_.phase===`warn`)e=`FLICKERING INCOMING — FIND A GREEN <kbd>EXIT</kbd> SIGN`,n=`LIGHTS FAILING — ${Math.max(0,_.timer).toFixed(1)} SEC`,r=G(1-_.timer/4.2,0,1)*.5;else if(_.phase===`dark`){let t=[];d===`hall`&&(this.lightOn&&t.push(`LIGHT ON`),this.sprinting&&t.push(`RUNNING`)),e=d===`hall`?`BLACKOUT — NO LIGHT · NO RUNNING`:d===`base`?`BLACKOUT OUTSIDE — THE LAMPS HOLD HERE`:`BLACKOUT — THE CORRIDORS HOLD`,n=`DARK — ${Math.max(0,_.timer).toFixed(1)} SEC`,t.length&&(n+=` · ${t.join(` + `)}: DRAWS DULLERS`,a=!0),r=1,i=!1}else e=`THE STRIP LIGHTS ARE COMING BACK`,n=`HOLD ON…`,r=G(_.timer/1.6,0,1)*.6;this._spikeWarn!==e&&(this._spikeWarn=e,t[`spike-warn`].innerHTML=`<span class="spike-icon">!!</span> ${e}`),t[`spike-sub`].textContent=n,t[`spike-fill`].style.width=`${Math.round(G(r,0,1)*100)}%`,t[`hud-spike`].classList.toggle(`safe`,i),t[`hud-spike`].classList.toggle(`draw-on`,a)}else if(v){let e,n;g.phase===`warn`?(e=`LIGHT SPIKE INCOMING — HOLD <kbd>R</kbd> TO COVER YOUR EARS`,n=`BRACE — ${Math.max(0,g.timer).toFixed(1)} SEC`):g.phase===`peak`?(e=this.ears?`EARS COVERED — HOLD ON`:`COVER YOUR EARS — HOLD <kbd>R</kbd>`,n=this.ears?`PROTECTED — ${Math.max(0,g.timer).toFixed(1)} SEC`:`EXPOSED — ${Math.max(0,g.timer).toFixed(1)} SEC`):(e=`THE LIGHT IS SETTLING — KEEP HOLDING <kbd>R</kbd>`,n=`HOLD ON…`),this._spikeWarn!==e&&(this._spikeWarn=e,t[`spike-warn`].innerHTML=`<span class="spike-icon">!!</span> ${e}`),t[`spike-sub`].textContent=n,t[`spike-fill`].style.width=`${Math.round(G(this.buzzLevel,0,1)*100)}%`,t[`hud-spike`].classList.toggle(`safe`,this.ears||g.phase!==`peak`)}t[`hud-ears`].classList.toggle(`hidden`,!(a&&this.ears&&!c));let y=null;a&&(this.targetItem?y=this.items.promptFor(this.targetItem):this.breach.near&&i.exit&&i.exit.breach&&(y={key:`E`,hold:!0,text:this.keys.has(`KeyE`)?`DON'T LET GO — HOLD [E]`:`HOLD [E] — THROW YOURSELF THROUGH THE WALL`}));let b=y?`${y.key}|${y.text}|${+!!y.hold}`:``;b!==this.lastPromptSig&&(this.lastPromptSig=b,y?(t[`hud-prompt`].classList.remove(`hidden`),t[`hud-prompt`].classList.toggle(`prompt-hold`,!!y.hold),t[`prompt-key`].textContent=y.key,t[`prompt-text`].textContent=y.text):t[`hud-prompt`].classList.add(`hidden`));let x=a&&this.breach.hold>.015&&i.exit&&i.exit.breach;t[`hud-breach`].classList.toggle(`hidden`,!x),x&&(t[`breach-fill`].style.width=`${Math.round(this.breach.hold*100)}%`,t[`breach-label`].textContent=`THROW YOURSELF THROUGH — ${Math.round(this.breach.hold*100)}%`)}async debugStart(e,t={}){if(this.busy)return!1;let n=i0(e??this._el[`seed-input`].value);return this._el[`seed-input`].value=r0(n),this.state!==`title`&&await this.goTitle(),this.audio.start().catch(()=>{}),this.layout&&this.layout.seed===n||(await this.reshape(n,`Debug: reshaping the Lobby…`),this.hideBoot()),this.startNewRun(n,{intro:t.intro===!0}),!0}async debugStartIntro(e=`LOBBY26`){if(this.busy)return!1;let t=i0(e);return this._el[`seed-input`].value=r0(t),this.state!==`title`&&await this.goTitle(),this.audio.start().catch(()=>{}),this.layout&&this.layout.seed===t||(await this.reshape(t,`Debug: reshaping the Lobby…`),this.hideBoot()),this.startNewRun(t,{intro:!0}),!0}debugLookAt(e,t,n=1.2){let r=e-this.player.x,i=t-this.player.z;this.yaw=Math.atan2(-r,-i),this.pitch=G(Math.atan2(n-1.62,Math.max(.3,Math.hypot(r,i))),-1.3,1.3),this.syncCameraImmediate()}debugLookAtHound(e=0){let t=this.hound;if(!t)return;let n=t.headPosition(this._tmpV),r=n.x-this.player.x,i=n.z-this.player.z;this.yaw=Math.atan2(-r,-i),this.pitch=G(Math.atan2(n.y-1.62,Math.max(.3,Math.hypot(r,i)))+e,-1.3,1.3),this.syncCameraImmediate()}debugCalmHound(){this.hound&&(this.hound.deactivate(),this.houndTriggered=!0,this.houndCooldown=99999,this.lastHoundState=`dormant`)}async _debugPlace(e,t,n,r={}){let i=this.layout;if(!this.run)return null;r.calm!==!1&&this.debugCalmHound(),this.keys.clear(),this.vel.x=0,this.vel.z=0,this.breach.hold=0,this.crouch=!1,this.crouchBlend=0,this.ears=!1,this.stamina=100,this.exhausted=!1,this.exhausted=!1,r.resetSpike!==!1&&(this.spike={phase:`idle`,timer:0,cooldown:16,target:0},this.buzzLevel=0),r.clearToasts!==!1&&(this._el.toasts.textContent=``);let a=i.cellType(Math.floor(e/4),Math.floor(t/4));return i.signalMap&&this.run.visitedZones.add(a),this._placePlayerAt(e,t,n),r.pitch!==void 0&&(this.pitch=r.pitch,this.syncCameraImmediate()),r.lookAt&&this.debugLookAt(r.lookAt.x,r.lookAt.z,r.lookAt.y??1.2),await this.world.preload(this.player.x,this.player.z),this._barsOn=-1,this.zoneDamp.red=+(a===`red`),this.zoneDamp.blackout=+(a===`blackout`),this.zoneDamp.manila=+(a===`manila`),this.zoneDamp.manila=+(a===`manila`),this.simZone=a,{x:this.player.x,z:this.player.z,yaw:this.yaw,zone:a}}async debugGotoRoute(e,t={}){let n=this.layout;if(!n||!this.run)return null;let r=G(Math.round(e),0,n.route.length-1),i=n.route[r],[a,o]=Ev[n.dirsAlong[Math.min(r,n.dirsAlong.length-1)]],s=t.yaw===void 0?Math.atan2(-a,-o)+(t.yawOffset||0):t.yaw;return r===n.exitIndex&&(this.run.exitEntered=!0),this._debugPlace((i.x+.5)*4,(i.z+.5)*4,s,t)}async debugGotoSite(e,t={}){let n=this.layout;if(!n||!this.run)return null;let r=(e,n)=>Math.atan2(-e,-n)+(t.yawOffset||0),i,a,o;if(e===`spawn`){let e=n.spawn;i=e.x,a=e.z,o=e.yaw??0}else if(e===`arch`&&n.arch){let e=n.arch.cell,[t,s]=Ev[n.arch.dir];i=(e.x+.5)*4,a=(e.z+.5)*4,o=r(t,s)}else if(e===`manila`&&n.manila){let e=this.computeManilaRespawn();i=e.x,a=e.z,o=e.yaw+(t.yawOffset||0)}else if(e===`manilaOut`&&n.manila){let e=n.manila,t=n.route[e.index],[s,c]=Ev[e.portalSide];i=(t.x+.5)*4,a=(t.z+.5)*4,o=r(s,c)}else if(e===`red`&&n.red){let e=n.red;i=e.center.x+e.awayX*.65,a=e.center.z+e.awayZ*.65,o=r(e.awayX,e.awayZ)}else if(e===`redOut`&&n.red){let e=n.red,t=n.route[e.index],[s,c]=Ev[e.portalSide];i=(t.x+.5)*4,a=(t.z+.5)*4,o=r(s,c)}else if(e===`blackout`&&n.blackout){let e=n.route[n.blackout.start],[t,s]=Ev[n.dirsAlong[n.blackout.start]];i=(e.x+.5)*4,a=(e.z+.5)*4,o=r(t,s)}else if(e===`blackoutMid`&&n.blackout){let e=n.blackout.start+1,t=n.route[e],[s,c]=Ev[n.dirsAlong[e]];i=(t.x+.5)*4,a=(t.z+.5)*4,o=r(s,c)}else if(e===`exit`&&n.exit){let e=n.exit.cell,[t,s]=Ev[n.exit.breachSide];i=(e.x+.5)*4,a=(e.z+.5)*4,o=r(t,s),this.run.exitEntered=!0}else if(e===`breach`&&n.exit){let e=n.exit.breach,t=n.exit.center;i=t.x-e.nx*.1,a=t.z-e.nz*.1,o=r(e.nx,e.nz),this.run.exitEntered=!0}else if([`wet`,`storage`,`dark`].includes(e)&&n[e]){let t=n[e];i=t.center.x-t.awayX*.95,a=t.center.z-t.awayZ*.95,o=r(t.awayX,t.awayZ)}else if([`wetOut`,`storageOut`,`darkOut`].includes(e)&&n[e.slice(0,-3)]){let t=n[e.slice(0,-3)],s=n.route[t.index],[c,l]=Ev[t.portalSide];i=(s.x+.5)*4,a=(s.z+.5)*4,o=r(c,l)}else if(e===`hole`&&n.holeList&&n.holeList.length){let e=n.holeList[t.index??0],s=e.kind===`v`?e.k*4:(e.i+.5)*4,c=e.kind===`v`?(e.i+.5)*4:e.k*4,l=e.kind===`v`?-1:0,u=e.kind===`h`?-1:0;i=s+l*(t.dist??2.1),a=c+u*(t.dist??2.1),o=r(-l,-u)}else return null;return this._debugPlace(i,a,o,t)}debugPoseHound(e=`stalk`,t=3.2){let n=this.hound,r=this.run;if(!n||!r||!this.world)return null;this._updateForwardHorizontal();let i=this.player.x+this._fh.x*t,a=this.player.z+this._fh.z*t;for(let e=0;e<16;e++){let n=Math.max(1.25,t-e*.2),r=this.player.x+this._fh.x*n,o=this.player.z+this._fh.z*n,s={x:r,z:o};if(!(this.world.resolveCircle(s,.45)&&Math.hypot(s.x-r,s.z-o)>.04)&&this.world.hasLOS(r,o,this.player.x,this.player.z,!1)){i=r,a=o;break}}return n.activated=!0,n.root.visible=!0,n.x=i,n.z=a,n.waypoints=[],n.speed=0,n.repathTimer=0,n.idleTimer=0,n.lostTimer=0,n.attackTimer=0,n.attackEmitted=!1,n.retreatTimer=0,n.finalChase=!1,n.yaw=Math.atan2(this.player.x-i,this.player.z-a),n.state=e,n.gaze=e===`eyelock`?.14:0,n.gazeHold=0,n.gazeImmune=e===`eyelock`?0:40,n.lastKnown={x:this.player.x,z:this.player.z},n.distance=Math.hypot(this.player.x-i,this.player.z-a),n.model.cur.rear=0,n.model.cur.jaw=.25,n.debugLabel=e,this.houndTriggered=!0,this.houndCooldown=99999,this.lastHoundState=`dormant`,e===`eyelock`?this.debugLookAtHound():this.debugLookAtHound(.12),this.updateLockHint(),{x:i,z:a,dist:n.distance,state:n.state}}debugFreeze(e=!0){this.debugNoSim=!!e}debugSpike(e=`peak`){e===`peak`?(this.spike.phase=`peak`,this.spike.timer=4.2,this.spike.target=.9,this.buzzLevel=.9):e===`warn`?(this.spike.phase=`warn`,this.spike.timer=2,this.spike.target=.4,this.buzzLevel=.35):(this.spike.phase=`idle`,this.spike.timer=0,this.spike.target=0,this.spike.cooldown=20,this.buzzLevel=0)}async debugEnterLevel1(e,t={}){if(this.busy)return!1;let n=i0(e??(this.layout?r0(this.layout.seed):`LOBBY26`));if(this.audio.start().catch(()=>{}),this.state===`title`&&await this.goTitle(),this.run=this.run||yx(n),this.run.seed=n,await this.buildSession(n,`level1`,()=>{}),t.autoRun!==!1){this.resetSystems(),this.items.resetState(),this.items.syncCrates();let e=this.run;e.level=`level1`;let r=this.layout.spawn;this._placePlayerAt(r.x,r.z,r.yaw??0),e.checkpoint={x:r.x,z:r.z,yaw:r.yaw??0,label:`The Halls — Arrival`,level:`level1`},this.flicker={phase:`idle`,timer:0,cooldown:t.cooldown??24,dark:0,count:0,maxShades:3,cue1:!1,drip:0},this.flickerDark=0,this.crateTimer=2.5,this.breach.hold=0,this.breach.near=!1,this.cine&&this.cine.clear(),this.endingOut=null,this.dying=null,this.shake=0,this.flash=0,this.fadeValue=0,this.fadeColor=[0,0,0],this.postDanger=0,this.eyelockGlow=0,this.buzzLevel=0,this.zoneDamp={red:0,blackout:0,manila:0},this._el.death.classList.add(`hidden`),this._el.pause.classList.add(`hidden`),this._el.fieldlog.classList.add(`hidden`),this._el.note.classList.add(`hidden`),this._el.title.classList.add(`hidden`),this._el.boot.classList.add(`hidden`),this._el.ending.classList.add(`hidden`),this._el[`hud-seed`].textContent=`SEED ${r0(n)}`,this._el.hud.classList.remove(`hidden`),this.simZone=this.layout.initialZone||`hall`,this.state=`playing`,this._syncLevelUi(),this.updateHud(.016,!0)}return!0}async debugGoto1(e,t={}){let n=this.layout;if(!n||n.id!==`level1`||!this.run)return null;let r=n.debugSpots[e];if(!r)return null;this.shades&&this.shades.reset(),this.keys.clear(),this.vel.x=0,this.vel.z=0,this.breach.hold=0,this.breach.near=!1,this.crouch=!1,this.crouchBlend=0,this.ears=!1,this.stamina=100,this.exhausted=!1,this.flicker.phase=`idle`,this.flicker.dark=0,this.flicker.cooldown=24,this.flicker.cue1=!1,this.flickerDark=0,this._drawCue={light:!1,run:!1,cd:0},t.clearToasts!==!1&&(this._el.toasts.textContent=``),this._placePlayerAt(r.x,r.z,r.yaw??0),t.lookAt&&this.debugLookAt(t.lookAt.x,t.lookAt.z,t.lookAt.y??1.2),await this.world.preload(this.player.x,this.player.z),this.world.refreshPool(this.player),this._barsOn=-1;let i=n.cellType(Math.floor(this.player.x/4),Math.floor(this.player.z/4));return this.simZone=i,t.flicker===`dark`?this.debugFlicker(`dark`):t.flicker===`warn`&&this.debugFlicker(`warn`),t.persist!==!1&&this.persistRun(),this.updateHud(.016,!0),{x:this.player.x,z:this.player.z,yaw:this.yaw,zone:i}}debugFlicker(e=`dark`){let t=this.flicker;this._drawCue={light:!1,run:!1,cd:0},e===`dark`?(t.phase=`dark`,t.timer=14,t.dark=1,t.cue1=!1,t.drip=1.2,t.count=(this.run?.flickers||0)+1,this.run&&(this.run.flickers=t.count),t.maxShades=3,this.flickerDark=1,this.shades&&(this.shades.spawnTimer=.4)):e===`warn`?(t.phase=`warn`,t.timer=2,t.dark=.15,t.cue1=!1):e===`return`?(t.phase=`return`,t.timer=1.2,t.dark=.5,t.cue1=!1):(t.phase=`idle`,t.timer=0,t.dark=0,t.cooldown=24,t.cue1=!1,this.flickerDark=0,this.shades&&this.shades.reset())}debugTriggerFinal(){this.hound&&this.run&&(this.run.exitEntered=!0,this.houndTriggered=!0,this.hound.triggerFinalChase(this.player))}debugKill(e=`hound`){this.die(e)}debugEnding(){this.run&&(this.hound&&this.hound.deactivate(),this.showEnding(),this._endingFlash=0,this.cine&&this.cine.setOverlay({show:!1,flash:0}))}debugSkipCutscene(){this.state===`cutscene`&&this.cine&&this.cine.skip()}async debugSighting(){if(!this.run||!this.layout)return null;this.debugCalmHound(),this.houndTriggered=!1,this.run.sightingSeen=!1;let e=this.layout.routeAt(Math.floor(this.player.x/4),Math.floor(this.player.z/4));return{ok:this.tryStartSighting(e),state:this.state}}debugCutsceneInfo(){if(!this.cine)return null;let e=this.cine._el;return{active:this.cine.active,mode:this.cine.mode,t:Number(this.cine.t.toFixed(2)),ownScene:this.cine.ownScene,phase:this.cine._phase,cam:e&&e.cam?e.cam.textContent:``,cap:e&&e.cap?e.cap.textContent:``,title:e&&e.title?e.title.textContent:``,sub:e&&e.sub?e.sub.textContent:``,skipOn:!!(e&&e.skip&&e.skip.classList.contains(`on`)),overlayHidden:!!(e&&e.root&&e.root.classList.contains(`hidden`))}}debugStepCine(e,t=1/30){if(!this.cine||!this.cine.active)return null;let n=Math.max(1,Math.round(e/t));for(let e=0;e<n&&(this.time+=t,this.cine.update(t,this.time),this.cine.active);e++);if(this.world){let e=this.cine.ownScene?this.player:this.camera.position;this.world.update(.016,this.time,e,{stream:!1,buzz:0})}return this.flash=0,this.last=performance.now(),this.debugCutsceneInfo()}debugMusic(){return this.audio?this.audio.debugMusic():null}debugState(){let e=this.hound;return{state:this.state,seed:this.layout?r0(this.layout.seed):null,routeLen:this.layout?this.layout.route.length:0,player:{x:Number(this.player.x.toFixed(2)),z:Number(this.player.z.toFixed(2)),yaw:Number(this.yaw.toFixed(2)),pitch:Number(this.pitch.toFixed(2))},zone:this.simZone,level:this.layout?this.layout.id:`level0`,flicker:{phase:this.flicker.phase,timer:Number(this.flicker.timer.toFixed(1)),dark:Number(this.flickerDark.toFixed(2)),count:this.flicker.count||0},shades:this.shades?{active:this.shades.activeCount,nearest:Number.isFinite(this.shades.nearestDist)?Number(this.shades.nearestDist.toFixed(2)):null,draw:this.shades.drawState||null}:null,crates:this.layout&&this.layout.crates?{active:this.layout.crates.filter(e=>e.active).length,opened:this.layout.crates.filter(e=>e.opened).length}:null,composure:this.run?Number(this.run.composure.toFixed(1)):null,stamina:Number(this.stamina.toFixed(1)),bottles:this.run?this.run.bottles:null,notes:this.run?[...this.run.notesRead]:[],checkpoint:this.run?this.run.checkpoint:null,spike:this.spike.phase,buzz:Number(this.buzzLevel.toFixed(2)),hound:e?{state:e.state,active:e.active,gaze:Number(e.gaze.toFixed(2)),dist:typeof e.distance==`number`?Number(e.distance.toFixed(2)):null}:null,chunks:this.world?this.world.loadedCount:0,time:this.run?Number(this.run.time.toFixed(1)):0,audio:this.audio?{ready:this.audio.ready,started:this.audio.started,ctx:this.audio.ctx?this.audio.ctx.state:`none`}:null}}};window.__BR=Sx,Sx.init().catch(e=>{console.error(`Backrooms failed to start:`,e);let t=document.getElementById(`boot-step`);t&&(t.textContent=`Failed to start: ${e&&e.message?e.message:e}`)});