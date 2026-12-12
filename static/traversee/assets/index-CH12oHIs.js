const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./esm-BOJ7AlTx.js","./dist-BSHs01r2.js"])))=>i.map(i=>d[i]);
(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var e=1e3,t=1001,n=1002,r=1003,i=1004,a=1005,o=1006,s=1007,c=1008,l=1009,u=1010,d=1011,f=1012,p=1013,m=1014,h=1015,g=1016,_=1017,v=1018,y=1020,b=35902,x=35899,S=1021,C=1022,w=1023,T=1026,E=1027,D=1028,O=1029,k=1030,A=1031,ee=1033,j=33776,te=33777,M=33778,ne=33779,N=35840,re=35841,ie=35842,ae=35843,oe=36196,se=37492,ce=37496,le=37488,ue=37489,de=37490,fe=37491,pe=37808,me=37809,he=37810,ge=37811,_e=37812,ve=37813,ye=37814,be=37815,xe=37816,Se=37817,Ce=37818,we=37819,Te=37820,Ee=37821,De=36492,Oe=36494,ke=36495,Ae=36283,je=36284,Me=36285,Ne=36286,Pe=2300,Fe=2301,P=2302,Ie=2303,Le=2400,Re=2401,F=2402,ze=3200,Be=`srgb`,Ve=`srgb-linear`,He=`linear`,Ue=`srgb`,We=7680,Ge=35044,Ke=35048,qe=2e3;function Je(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function Ye(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function Xe(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}function Ze(){let e=Xe(`canvas`);return e.style.display=`block`,e}var Qe={};function $e(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function et(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function tt(...e){e=et(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function nt(...e){e=et(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function rt(...e){let t=e.join(` `);t in Qe||(Qe[t]=!0,tt(...e))}function it(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}var at={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},ot=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},st=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),ct=1234567,lt=Math.PI/180,ut=180/Math.PI;function dt(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(st[e&255]+st[e>>8&255]+st[e>>16&255]+st[e>>24&255]+`-`+st[t&255]+st[t>>8&255]+`-`+st[t>>16&15|64]+st[t>>24&255]+`-`+st[n&63|128]+st[n>>8&255]+`-`+st[n>>16&255]+st[n>>24&255]+st[r&255]+st[r>>8&255]+st[r>>16&255]+st[r>>24&255]).toLowerCase()}function ft(e,t,n){return Math.max(t,Math.min(n,e))}function pt(e,t){return(e%t+t)%t}function mt(e,t,n,r,i){return r+(e-t)*(i-r)/(n-t)}function ht(e,t,n){return e===t?0:(n-e)/(t-e)}function gt(e,t,n){return(1-n)*e+n*t}function _t(e,t,n,r){return gt(e,t,1-Math.exp(-n*r))}function vt(e,t=1){return t-Math.abs(pt(e,t*2)-t)}function yt(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t),e*e*(3-2*e))}function bt(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t),e*e*e*(e*(e*6-15)+10))}function xt(e,t){return e+Math.floor(Math.random()*(t-e+1))}function St(e,t){return e+Math.random()*(t-e)}function Ct(e){return e*(.5-Math.random())}function wt(e){e!==void 0&&(ct=e);let t=ct+=0x6d2b79f5;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Tt(e){return e*lt}function Et(e){return e*ut}function Dt(e){return e>0&&Number.isInteger(e)&&2**Math.round(Math.log2(e))===e}function Ot(e){return 2**Math.ceil(Math.log(e)/Math.LN2)}function kt(e){return 2**Math.floor(Math.log(e)/Math.LN2)}function At(e,t,n,r,i){let a=Math.cos,o=Math.sin,s=a(n/2),c=o(n/2),l=a((t+r)/2),u=o((t+r)/2),d=a((t-r)/2),f=o((t-r)/2),p=a((r-t)/2),m=o((r-t)/2);switch(i){case`XYX`:e.set(s*u,c*d,c*f,s*l);break;case`YZY`:e.set(c*f,s*u,c*d,s*l);break;case`ZXZ`:e.set(c*d,c*f,s*u,s*l);break;case`XZX`:e.set(s*u,c*m,c*p,s*l);break;case`YXY`:e.set(c*p,s*u,c*m,s*l);break;case`ZYZ`:e.set(c*m,c*p,s*u,s*l);break;default:tt(`MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: `+i)}}function jt(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Mt(e,t){if(t.constructor===Float32Array)return e;let n=jt(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function Nt(e,t){if(t.constructor===Float32Array)return e;let n=jt(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}var Pt={DEG2RAD:lt,RAD2DEG:ut,generateUUID:dt,clamp:ft,euclideanModulo:pt,mapLinear:mt,inverseLerp:ht,lerp:gt,damp:_t,pingpong:vt,smoothstep:yt,smootherstep:bt,randInt:xt,randFloat:St,randFloatSpread:Ct,seededRandom:wt,degToRad:Tt,radToDeg:Et,isPowerOfTwo:Dt,ceilPowerOfTwo:Ot,floorPowerOfTwo:kt,setQuaternionFromProperEuler:At,normalize:Nt,denormalize:Mt},I=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ft(this.x,e.x,t.x),this.y=ft(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ft(this.x,e,t),this.y=ft(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ft(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ft(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ft=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:tt(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ft(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},L=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Lt.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Lt.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ft(this.x,e.x,t.x),this.y=ft(this.y,e.y,t.y),this.z=ft(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ft(this.x,e,t),this.y=ft(this.y,e,t),this.z=ft(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ft(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return It.copy(this).projectOnVector(e),this.sub(It)}reflect(e){return this.sub(It.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ft(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},It=new L,Lt=new Ft,Rt=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return rt(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(zt.makeScale(e,t)),this}rotate(e){return rt(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(zt.makeRotation(-e)),this}translate(e,t){return rt(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(zt.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},zt=new Rt,Bt=new Rt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Vt=new Rt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Ht(){let e={enabled:!0,workingColorSpace:Ve,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=Wt(e.r),e.g=Wt(e.g),e.b=Wt(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=Gt(e.r),e.g=Gt(e.g),e.b=Gt(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?He:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[Ve]:{primaries:t,whitePoint:r,transfer:He,toXYZ:Bt,fromXYZ:Vt,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:Be},outputColorSpaceConfig:{drawingBufferColorSpace:Be}},[Be]:{primaries:t,whitePoint:r,transfer:Ue,toXYZ:Bt,fromXYZ:Vt,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:Be}}}),e}var Ut=Ht();function Wt(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function Gt(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var Kt,qt=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Kt===void 0&&(Kt=Xe(`canvas`)),Kt.width=e.width,Kt.height=e.height;let t=Kt.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=Kt}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=Xe(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=Wt(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(Wt(t[e]/255)*255):t[e]=Wt(t[e]);return{data:t,width:e.width,height:e.height}}return tt(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},Jt=0,Yt=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Jt++}),this.uuid=dt(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(Xt(r[t].image)):e.push(Xt(r[t]))}else e=Xt(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function Xt(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?qt.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(tt(`Texture: Unable to serialize Texture.`),{})}var Zt=0,Qt=new L,$t=class r extends ot{constructor(e=r.DEFAULT_IMAGE,n=r.DEFAULT_MAPPING,i=t,a=t,s=o,u=c,d=w,f=l,p=r.DEFAULT_ANISOTROPY,m=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Zt++}),this.uuid=dt(),this.name=``,this.source=new Yt(e),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=i,this.wrapT=a,this.magFilter=s,this.minFilter=u,this.anisotropy=p,this.format=d,this.internalFormat=null,this.type=f,this.offset=new I(0,0),this.repeat=new I(1,1),this.center=new I(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Rt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=m,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Qt).x}get height(){return this.source.getSize(Qt).y}get depth(){return this.source.getSize(Qt).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){tt(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?tt(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(r){if(this.mapping!==300)return r;if(r.applyMatrix3(this.matrix),r.x<0||r.x>1)switch(this.wrapS){case e:r.x-=Math.floor(r.x);break;case t:r.x=r.x<0?0:1;break;case n:Math.abs(Math.floor(r.x)%2)===1?r.x=Math.ceil(r.x)-r.x:r.x-=Math.floor(r.x)}if(r.y<0||r.y>1)switch(this.wrapT){case e:r.y-=Math.floor(r.y);break;case t:r.y=r.y<0?0:1;break;case n:Math.abs(Math.floor(r.y)%2)===1?r.y=Math.ceil(r.y)-r.y:r.y-=Math.floor(r.y)}return this.flipY&&(r.y=1-r.y),r}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};$t.DEFAULT_IMAGE=null,$t.DEFAULT_MAPPING=300,$t.DEFAULT_ANISOTROPY=1;var en=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=.01,o=.1,s=e.elements,c=s[0],l=s[4],u=s[8],d=s[1],f=s[5],p=s[9],m=s[2],h=s[6],g=s[10];if(Math.abs(l-d)<a&&Math.abs(u-m)<a&&Math.abs(p-h)<a){if(Math.abs(l+d)<o&&Math.abs(u+m)<o&&Math.abs(p+h)<o&&Math.abs(c+f+g-3)<o)return this.set(1,0,0,0),this;t=Math.PI;let e=(c+1)/2,s=(f+1)/2,_=(g+1)/2,v=(l+d)/4,y=(u+m)/4,b=(p+h)/4;return e>s&&e>_?e<a?(n=0,r=.707106781,i=.707106781):(n=Math.sqrt(e),r=v/n,i=y/n):s>_?s<a?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(s),n=v/r,i=b/r):_<a?(n=.707106781,r=.707106781,i=0):(i=Math.sqrt(_),n=y/i,r=b/i),this.set(n,r,i,t),this}let _=Math.sqrt((h-p)*(h-p)+(u-m)*(u-m)+(d-l)*(d-l));return Math.abs(_)<.001&&(_=1),this.x=(h-p)/_,this.y=(u-m)/_,this.z=(d-l)/_,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ft(this.x,e.x,t.x),this.y=ft(this.y,e.y,t.y),this.z=ft(this.z,e.z,t.z),this.w=ft(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ft(this.x,e,t),this.y=ft(this.y,e,t),this.z=ft(this.z,e,t),this.w=ft(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ft(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},tn=class extends ot{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:o,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new en(0,0,e,t),this.scissorTest=!1,this.viewport=new en(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new $t({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:o,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new Yt(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},nn=class extends tn{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},rn=class extends $t{constructor(e=null,n=1,i=1,a=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:n,height:i,depth:a},this.magFilter=r,this.minFilter=r,this.wrapR=t,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},an=class extends $t{constructor(e=null,n=1,i=1,a=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:n,height:i,depth:a},this.magFilter=r,this.minFilter=r,this.wrapR=t,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},on=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/sn.setFromMatrixColumn(e,0).length(),i=1/sn.setFromMatrixColumn(e,1).length(),a=1/sn.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(ln,e,un)}lookAt(e,t,n){let r=this.elements;return pn.subVectors(e,t),pn.lengthSq()===0&&(pn.z=1),pn.normalize(),dn.crossVectors(n,pn),dn.lengthSq()===0&&(Math.abs(n.z)===1?pn.x+=1e-4:pn.z+=1e-4,pn.normalize(),dn.crossVectors(n,pn)),dn.normalize(),fn.crossVectors(pn,dn),r[0]=dn.x,r[4]=fn.x,r[8]=pn.x,r[1]=dn.y,r[5]=fn.y,r[9]=pn.y,r[2]=dn.z,r[6]=fn.z,r[10]=pn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],ee=r[10],j=r[14],te=r[3],M=r[7],ne=r[11],N=r[15];return i[0]=a*x+o*T+s*k+c*te,i[4]=a*S+o*E+s*A+c*M,i[8]=a*C+o*D+s*ee+c*ne,i[12]=a*w+o*O+s*j+c*N,i[1]=l*x+u*T+d*k+f*te,i[5]=l*S+u*E+d*A+f*M,i[9]=l*C+u*D+d*ee+f*ne,i[13]=l*w+u*O+d*j+f*N,i[2]=p*x+m*T+h*k+g*te,i[6]=p*S+m*E+h*A+g*M,i[10]=p*C+m*D+h*ee+g*ne,i[14]=p*w+m*O+h*j+g*N,i[3]=_*x+v*T+y*k+b*te,i[7]=_*S+v*E+y*A+b*M,i[11]=_*C+v*D+y*ee+b*ne,i[15]=_*w+v*O+y*j+b*N,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,k=_*O-v*D+y*E+b*T-x*w+S*C;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/k;return e[0]=(o*O-s*D+c*E)*A,e[1]=(r*D-n*O-i*E)*A,e[2]=(m*S-h*x+g*b)*A,e[3]=(d*x-u*S-f*b)*A,e[4]=(s*T-a*O-c*w)*A,e[5]=(t*O-r*T+i*w)*A,e[6]=(h*y-p*S-g*v)*A,e[7]=(l*S-d*y+f*v)*A,e[8]=(a*D-o*T+c*C)*A,e[9]=(n*T-t*D-i*C)*A,e[10]=(p*x-m*y+g*_)*A,e[11]=(u*y-l*x-f*_)*A,e[12]=(o*w-a*E-s*C)*A,e[13]=(t*E-n*w+r*C)*A,e[14]=(m*v-p*b-h*_)*A,e[15]=(l*b-u*v+d*_)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=sn.set(r[0],r[1],r[2]).length(),o=sn.set(r[4],r[5],r[6]).length(),s=sn.set(r[8],r[9],r[10]).length();i<0&&(a=-a),cn.copy(this);let c=1/a,l=1/o,u=1/s;return cn.elements[0]*=c,cn.elements[1]*=c,cn.elements[2]*=c,cn.elements[4]*=l,cn.elements[5]*=l,cn.elements[6]*=l,cn.elements[8]*=u,cn.elements[9]*=u,cn.elements[10]*=u,t.setFromRotationMatrix(cn),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=qe,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=qe,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},sn=new L,cn=new on,ln=new L(0,0,0),un=new L(1,1,1),dn=new L,fn=new L,pn=new L,mn=new on,hn=new Ft,gn=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(ft(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-ft(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(ft(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-ft(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(ft(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-ft(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:tt(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return mn.makeRotationFromQuaternion(e),this.setFromRotationMatrix(mn,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return hn.setFromEuler(this),this.setFromQuaternion(hn,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};gn.DEFAULT_ORDER=`XYZ`;var _n=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},vn=0,yn=new L,bn=new Ft,xn=new on,Sn=new L,Cn=new L,wn=new L,Tn=new Ft,En=new L(1,0,0),Dn=new L(0,1,0),On=new L(0,0,1),kn={type:`added`},An={type:`removed`},jn={type:`childadded`,child:null},Mn={type:`childremoved`,child:null},Nn=class e extends ot{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:vn++}),this.uuid=dt(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new L,n=new gn,r=new Ft,i=new L(1,1,1);function a(){r.setFromEuler(n,!1)}function o(){n.setFromQuaternion(r,void 0,!1)}n._onChange(a),r._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new on},normalMatrix:{value:new Rt}}),this.matrix=new on,this.matrixWorld=new on,this.matrixAutoUpdate=e.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new _n,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return bn.setFromAxisAngle(e,t),this.quaternion.multiply(bn),this}rotateOnWorldAxis(e,t){return bn.setFromAxisAngle(e,t),this.quaternion.premultiply(bn),this}rotateX(e){return this.rotateOnAxis(En,e)}rotateY(e){return this.rotateOnAxis(Dn,e)}rotateZ(e){return this.rotateOnAxis(On,e)}translateOnAxis(e,t){return yn.copy(e).applyQuaternion(this.quaternion),this.position.add(yn.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(En,e)}translateY(e){return this.translateOnAxis(Dn,e)}translateZ(e){return this.translateOnAxis(On,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(xn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Sn.copy(e):Sn.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),Cn.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?xn.lookAt(Cn,Sn,this.up):xn.lookAt(Sn,Cn,this.up),this.quaternion.setFromRotationMatrix(xn),r&&(xn.extractRotation(r.matrixWorld),bn.setFromRotationMatrix(xn),this.quaternion.premultiply(bn.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?(nt(`Object3D.add: object can't be added as a child of itself.`,e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(kn),jn.child=e,this.dispatchEvent(jn),jn.child=null):nt(`Object3D.add: object not an instance of THREE.Object3D.`,e),this)}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(An),Mn.child=e,this.dispatchEvent(Mn),Mn.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),xn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),xn.multiply(e.parent.matrixWorld)),e.applyMatrix4(xn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(kn),jn.child=e,this.dispatchEvent(jn),jn.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Cn,e,wn),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Cn,Tn,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}};Nn.DEFAULT_UP=new L(0,1,0),Nn.DEFAULT_MATRIX_AUTO_UPDATE=!0,Nn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var R=class extends Nn{constructor(){super(),this.isGroup=!0,this.type=`Group`}},Pn={type:`move`},Fn=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new R,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new R,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new R,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n),i!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this})));o!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Pn)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new R;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},In={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},Ln={h:0,s:0,l:0},Rn={h:0,s:0,l:0};function zn(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var z=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let t=e;t&&t.isColor?this.copy(t):typeof t==`number`?this.setHex(t):typeof t==`string`&&this.setStyle(t)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Be){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ut.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=Ut.workingColorSpace){return this.r=e,this.g=t,this.b=n,Ut.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=Ut.workingColorSpace){if(e=pt(e,1),t=ft(t,0,1),n=ft(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=zn(i,r,e+1/3),this.g=zn(i,r,e),this.b=zn(i,r,e-1/3)}return Ut.colorSpaceToWorking(this,r),this}setStyle(e,t=Be){function n(t){t!==void 0&&parseFloat(t)<1&&tt(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:tt(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);tt(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Be){let n=In[e.toLowerCase()];return n===void 0?tt(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Wt(e.r),this.g=Wt(e.g),this.b=Wt(e.b),this}copyLinearToSRGB(e){return this.r=Gt(e.r),this.g=Gt(e.g),this.b=Gt(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Be){return Ut.workingToColorSpace(Bn.copy(this),e),Math.round(ft(Bn.r*255,0,255))*65536+Math.round(ft(Bn.g*255,0,255))*256+Math.round(ft(Bn.b*255,0,255))}getHexString(e=Be){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ut.workingColorSpace){Ut.workingToColorSpace(Bn.copy(this),t);let n=Bn.r,r=Bn.g,i=Bn.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)s=0,c=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=Ut.workingColorSpace){return Ut.workingToColorSpace(Bn.copy(this),t),e.r=Bn.r,e.g=Bn.g,e.b=Bn.b,e}getStyle(e=Be){Ut.workingToColorSpace(Bn.copy(this),e);let t=Bn.r,n=Bn.g,r=Bn.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(Ln),this.setHSL(Ln.h+e,Ln.s+t,Ln.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Ln),e.getHSL(Rn);let n=gt(Ln.h,Rn.h,t),r=gt(Ln.s,Rn.s,t),i=gt(Ln.l,Rn.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Bn=new z;z.NAMES=In;var Vn=class e{constructor(e,t=1,n=1e3){this.isFog=!0,this.name=``,this.color=new z(e),this.near=t,this.far=n}clone(){return new e(this.color,this.near,this.far)}toJSON(){return{type:`Fog`,name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Hn=class extends Nn{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new gn,this.environmentIntensity=1,this.environmentRotation=new gn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Un=new L,Wn=new L,Gn=new L,Kn=new L,qn=new L,Jn=new L,Yn=new L,Xn=new L,Zn=new L,Qn=new L,$n=new en,er=new en,tr=new en,nr=class e{constructor(e=new L,t=new L,n=new L){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),Un.subVectors(e,t),r.cross(Un);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){Un.subVectors(r,t),Wn.subVectors(n,t),Gn.subVectors(e,t);let a=Un.dot(Un),o=Un.dot(Wn),s=Un.dot(Gn),c=Wn.dot(Wn),l=Wn.dot(Gn),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,Kn)!==null&&Kn.x>=0&&Kn.y>=0&&Kn.x+Kn.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,Kn)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,Kn.x),s.addScaledVector(a,Kn.y),s.addScaledVector(o,Kn.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return $n.setScalar(0),er.setScalar(0),tr.setScalar(0),$n.fromBufferAttribute(e,t),er.fromBufferAttribute(e,n),tr.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector($n,i.x),a.addScaledVector(er,i.y),a.addScaledVector(tr,i.z),a}static isFrontFacing(e,t,n,r){return Un.subVectors(n,t),Wn.subVectors(e,t),Un.cross(Wn).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Un.subVectors(this.c,this.b),Wn.subVectors(this.a,this.b),Un.cross(Wn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;qn.subVectors(r,n),Jn.subVectors(i,n),Xn.subVectors(e,n);let s=qn.dot(Xn),c=Jn.dot(Xn);if(s<=0&&c<=0)return t.copy(n);Zn.subVectors(e,r);let l=qn.dot(Zn),u=Jn.dot(Zn);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(qn,a);Qn.subVectors(e,i);let f=qn.dot(Qn),p=Jn.dot(Qn);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(Jn,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return Yn.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(Yn,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(qn,a).addScaledVector(Jn,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},rr=class{constructor(e=new L(1/0,1/0,1/0),t=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(ar.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(ar.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=ar.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,ar):ar.fromBufferAttribute(r,t),ar.applyMatrix4(e.matrixWorld),this.expandByPoint(ar);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),or.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),or.copy(e.boundingBox)),or.applyMatrix4(e.matrixWorld),this.union(or)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,ar),ar.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(pr),mr.subVectors(this.max,pr),sr.subVectors(e.a,pr),cr.subVectors(e.b,pr),lr.subVectors(e.c,pr),ur.subVectors(cr,sr),dr.subVectors(lr,cr),fr.subVectors(sr,lr);let t=[0,-ur.z,ur.y,0,-dr.z,dr.y,0,-fr.z,fr.y,ur.z,0,-ur.x,dr.z,0,-dr.x,fr.z,0,-fr.x,-ur.y,ur.x,0,-dr.y,dr.x,0,-fr.y,fr.x,0];return!_r(t,sr,cr,lr,mr)||(t=[1,0,0,0,1,0,0,0,1],!_r(t,sr,cr,lr,mr))?!1:(hr.crossVectors(ur,dr),t=[hr.x,hr.y,hr.z],_r(t,sr,cr,lr,mr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ar).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ar).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(ir[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ir[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ir[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ir[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ir[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ir[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ir[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ir[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ir)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ir=[new L,new L,new L,new L,new L,new L,new L,new L],ar=new L,or=new rr,sr=new L,cr=new L,lr=new L,ur=new L,dr=new L,fr=new L,pr=new L,mr=new L,hr=new L,gr=new L;function _r(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){gr.fromArray(e,a);let o=i.x*Math.abs(gr.x)+i.y*Math.abs(gr.y)+i.z*Math.abs(gr.z),s=t.dot(gr),c=n.dot(gr),l=r.dot(gr);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var vr=new L,yr=new I,br=0,xr=class extends ot{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:br++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=Ge,this.updateRanges=[],this.gpuType=h,this.version=0,this._normalizationScale=e===void 0?void 0:jt(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)yr.fromBufferAttribute(this,t),yr.applyMatrix3(e),this.setXY(t,yr.x,yr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)vr.fromBufferAttribute(this,t),vr.applyMatrix3(e),this.setXYZ(t,vr.x,vr.y,vr.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)vr.fromBufferAttribute(this,t),vr.applyMatrix4(e),this.setXYZ(t,vr.x,vr.y,vr.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)vr.fromBufferAttribute(this,t),vr.applyNormalMatrix(e),this.setXYZ(t,vr.x,vr.y,vr.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)vr.fromBufferAttribute(this,t),vr.transformDirection(e),this.setXYZ(t,vr.x,vr.y,vr.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?Mt(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?Nt(e,this.array):Math.round(e*t)}},Sr=class extends xr{constructor(e,t,n){super(new Uint16Array(e),t,n)}},Cr=class extends xr{constructor(e,t,n){super(new Uint32Array(e),t,n)}},B=class extends xr{constructor(e,t,n){super(new Float32Array(e),t,n)}},wr=new rr,Tr=new L,Er=new L,Dr=class{constructor(e=new L,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?wr.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Tr.subVectors(e,this.center);let t=Tr.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(Tr,n/e),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Er.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Tr.copy(e.center).add(Er)),this.expandByPoint(Tr.copy(e.center).sub(Er))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Or=0,kr=new on,Ar=new Nn,jr=new L,Mr=new rr,Nr=new rr,Pr=new L,Fr=class e extends ot{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Or++}),this.uuid=dt(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(Je(e)?Cr:Sr)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new Rt().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return kr.makeRotationFromQuaternion(e),this.applyMatrix4(kr),this}rotateX(e){return kr.makeRotationX(e),this.applyMatrix4(kr),this}rotateY(e){return kr.makeRotationY(e),this.applyMatrix4(kr),this}rotateZ(e){return kr.makeRotationZ(e),this.applyMatrix4(kr),this}translate(e,t,n){return kr.makeTranslation(e,t,n),this.applyMatrix4(kr),this}scale(e,t,n){return kr.makeScale(e,t,n),this.applyMatrix4(kr),this}lookAt(e){return Ar.lookAt(e),Ar.updateMatrix(),this.applyMatrix4(Ar.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(jr).negate(),this.translate(jr.x,jr.y,jr.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new B(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&tt(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new rr);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)nt(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];Mr.setFromBufferAttribute(n),this.morphTargetsRelative?(Pr.addVectors(this.boundingBox.min,Mr.min),this.boundingBox.expandByPoint(Pr),Pr.addVectors(this.boundingBox.max,Mr.max),this.boundingBox.expandByPoint(Pr)):(this.boundingBox.expandByPoint(Mr.min),this.boundingBox.expandByPoint(Mr.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&nt(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Dr);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)nt(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new L,1/0);else if(e){let n=this.boundingSphere.center;if(Mr.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];Nr.setFromBufferAttribute(n),this.morphTargetsRelative?(Pr.addVectors(Mr.min,Nr.min),Mr.expandByPoint(Pr),Pr.addVectors(Mr.max,Nr.max),Mr.expandByPoint(Pr)):(Mr.expandByPoint(Nr.min),Mr.expandByPoint(Nr.max))}Mr.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)Pr.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(Pr));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)Pr.fromBufferAttribute(a,t),o&&(jr.fromBufferAttribute(e,t),Pr.add(jr)),r=Math.max(r,n.distanceToSquared(Pr))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&nt(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){nt(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new xr(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new L,s[e]=new L;let l=new L,u=new L,d=new L,f=new I,p=new I,m=new I,h=new L,g=new L;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=r+i;t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new L,b=new L,x=new L,S=new L;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new xr(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new L,i=new L,a=new L,o=new L,s=new L,c=new L,l=new L,u=new L;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Pr.fromBufferAttribute(e,t),Pr.normalize(),e.setXYZ(t,Pr.x,Pr.y,Pr.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new xr(a,r,i)}if(this.index===null)return tt(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},Ir=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e===void 0?0:e.length/t,this.usage=Ge,this.updateRanges=[],this.version=0,this.uuid=dt()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,i=this.stride;r<i;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Lr(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),r=new this.constructor(n,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Lr(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Lr(e){return e.buffer._uuid===void 0&&(e.buffer._uuid=dt()),e.byteOffset===0&&e.byteLength===e.buffer.byteLength?e.buffer._uuid:e.buffer._uuid+`:`+e.byteOffset+`:`+e.byteLength}var Rr=new L,zr=class e{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name=``,this.data=e,this.itemSize=t,this.offset=n,this.normalized=r,this._normalizationScale=e===void 0?void 0:jt(e.array)}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Rr.fromBufferAttribute(this,t),Rr.applyMatrix4(e),this.setXYZ(t,Rr.x,Rr.y,Rr.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Rr.fromBufferAttribute(this,t),Rr.applyNormalMatrix(e),this.setXYZ(t,Rr.x,Rr.y,Rr.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Rr.fromBufferAttribute(this,t),Rr.transformDirection(e),this.setXYZ(t,Rr.x,Rr.y,Rr.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=i,this}clone(t){if(t===void 0){$e(`InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return new xr(new this.array.constructor(e),this.itemSize,this.normalized)}return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new e(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){$e(`InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t===void 0?Mt(e,this.data.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?Nt(e,this.data.array):Math.round(e*t)}},Br=new L,Vr=new L,Hr=new Rt,Ur=class{constructor(e=new L(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=Br.subVectors(n,t).cross(Vr.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(Br),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Hr.getNormalMatrix(e),r=this.coplanarPoint(Br).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Wr=0,Gr=class extends ot{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Wr++}),this.uuid=dt(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new z(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=We,this.stencilZFail=We,this.stencilZPass=We,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){tt(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?tt(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new z().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new Ur().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new I().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new I().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},Kr=class extends Gr{constructor(e){super(),this.isSpriteMaterial=!0,this.type=`SpriteMaterial`,this.color=new z(0xffffff),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},qr,Jr=new L,Yr=new L,Xr=new L,Zr=new I,Qr=new I,$r=new on,ei=new L,ti=new L,ni=new L,ri=new I,ii=new I,ai=new I,oi=class extends Nn{constructor(e=new Kr){if(super(),this.isSprite=!0,this.type=`Sprite`,qr===void 0){qr=new Fr;let e=new Ir(new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),5);qr.setIndex([0,1,2,0,2,3]),qr.setAttribute(`position`,new zr(e,3,0,!1)),qr.setAttribute(`uv`,new zr(e,2,3,!1))}this.geometry=qr,this.material=e,this.center=new I(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&nt(`Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.`),Yr.setFromMatrixScale(this.matrixWorld),$r.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Xr.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Yr.multiplyScalar(-Xr.z);let n=this.material.rotation,r,i;n!==0&&(i=Math.cos(n),r=Math.sin(n));let a=this.center;si(ei.set(-.5,-.5,0),Xr,a,Yr,r,i),si(ti.set(.5,-.5,0),Xr,a,Yr,r,i),si(ni.set(.5,.5,0),Xr,a,Yr,r,i),ri.set(0,0),ii.set(1,0),ai.set(1,1);let o=e.ray.intersectTriangle(ei,ti,ni,!1,Jr);if(o===null&&(si(ti.set(-.5,.5,0),Xr,a,Yr,r,i),ii.set(0,1),o=e.ray.intersectTriangle(ei,ni,ti,!1,Jr),o===null))return;let s=e.ray.origin.distanceTo(Jr);s<e.near||s>e.far||t.push({distance:s,point:Jr.clone(),uv:nr.getInterpolation(Jr,ei,ti,ni,ri,ii,ai,new I),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t}};function si(e,t,n,r,i,a){Zr.subVectors(e,n).addScalar(.5).multiply(r),i===void 0?Qr.copy(Zr):(Qr.x=a*Zr.x-i*Zr.y,Qr.y=i*Zr.x+a*Zr.y),e.copy(t),e.x+=Qr.x,e.y+=Qr.y,e.applyMatrix4($r)}var ci=new L,li=new L,ui=new L,di=new L,fi=class{constructor(e=new L,t=new L(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ci)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ci.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ci.copy(this.origin).addScaledVector(this.direction,t),ci.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){li.copy(e).add(t).multiplyScalar(.5),ui.copy(t).sub(e).normalize(),di.copy(this.origin).sub(li);let i=e.distanceTo(t)*.5,a=-this.direction.dot(ui),o=di.dot(this.direction),s=-di.dot(ui),c=di.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(li).addScaledVector(ui,d),f}intersectSphere(e,t){if(e.radius<0)return null;ci.subVectors(e.center,this.origin);let n=ci.dot(this.direction),r=ci.dot(ci)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,ci)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,k,A,ee,j,te;if(y>=b&&y>=x?(w=s,D=u,A=p,te=g,s>=0?(S=c,C=l,T=d,E=f,O=m,k=h,ee=_,j=v):(S=l,C=c,T=f,E=d,O=h,k=m,ee=v,j=_)):b>=x?(w=c,D=d,A=m,te=_,c>=0?(S=l,C=s,T=f,E=u,O=h,k=p,ee=v,j=g):(S=s,C=l,T=u,E=f,O=p,k=h,ee=g,j=v)):(w=l,D=f,A=h,te=v,l>=0?(S=s,C=c,T=u,E=d,O=p,k=m,ee=g,j=_):(S=c,C=s,T=d,E=u,O=m,k=p,ee=_,j=g)),w===0)return null;let M=S/w,ne=C/w,N=1/w,re=T-M*D,ie=E-ne*D,ae=O-M*A,oe=k-ne*A,se=ee-M*te,ce=j-ne*te,le=se*oe-ce*ae,ue=re*ce-ie*se,de=ae*ie-oe*re;if(r){if(le<0||ue<0||de<0)return null}else if((le<0||ue<0||de<0)&&(le>0||ue>0||de>0))return null;let fe=le+ue+de;if(fe===0)return null;let pe=N*(le*D+ue*A+de*te);return(fe>0?pe<0:pe>0)?null:this.at(pe/fe,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},pi=class extends Gr{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new z(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new gn,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},mi=new on,hi=new fi,gi=new Dr,_i=new L,vi=new L,yi=new L,bi=new L,xi=new L,Si=new L,Ci=new L,wi=new L,V=class extends Nn{constructor(e=new Fr,t=new pi){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,i=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(i&&o){Si.set(0,0,0);for(let n=0,r=i.length;n<r;n++){let r=o[n],s=i[n];r!==0&&(xi.fromBufferAttribute(s,e),a?Si.addScaledVector(xi,r):Si.addScaledVector(xi.sub(t),r))}t.add(Si)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),gi.copy(n.boundingSphere),gi.applyMatrix4(i),hi.copy(e.ray).recast(e.near),gi.containsPoint(hi.origin)===!1&&(hi.intersectSphere(gi,_i)===null||hi.origin.distanceToSquared(_i)>(e.far-e.near)**2)||(mi.copy(i).invert(),hi.copy(e.ray).applyMatrix4(mi),(n.boundingBox===null||hi.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,hi)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);r=Ei(this,p,e,n,c,l,u,a,d,f),r&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);r=Ei(this,a,e,n,c,l,u,i,s,f),r&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;r=Ei(this,p,e,n,c,l,u,a,s,d),r&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;r=Ei(this,a,e,n,c,l,u,i,o,d),r&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function Ti(e,t,n,r,i,a,o,s){let c;if(c=t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s),c===null)return null;wi.copy(s),wi.applyMatrix4(e.matrixWorld);let l=n.ray.origin.distanceTo(wi);return l<n.near||l>n.far?null:{distance:l,point:wi.clone(),object:e}}function Ei(e,t,n,r,i,a,o,s,c,l){e.getVertexPosition(s,vi),e.getVertexPosition(c,yi),e.getVertexPosition(l,bi);let u=Ti(e,t,n,r,vi,yi,bi,Ci);if(u){let e=new L;nr.getBarycoord(Ci,vi,yi,bi,e),i&&(u.uv=nr.getInterpolatedAttribute(i,s,c,l,e,new I)),a&&(u.uv1=nr.getInterpolatedAttribute(a,s,c,l,e,new I)),o&&(u.normal=nr.getInterpolatedAttribute(o,s,c,l,e,new L),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let t={a:s,b:c,c:l,normal:new L,materialIndex:0};nr.getNormal(vi,yi,bi,t.normal),u.face=t,u.barycoord=e}return u}var Di=class extends $t{constructor(e=null,t=1,n=1,i,a,o,s,c,l=r,u=r,d,f){super(null,o,s,c,l,u,i,a,d,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Oi=class extends xr{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},ki=new on,Ai=new on,ji=[],Mi=new rr,Ni=new on,Pi=new V,Fi=new Dr,Ii=class extends V{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Oi(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,Ni)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new rr),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ki),Mi.copy(e.boundingBox).applyMatrix4(ki),this.boundingBox.union(Mi)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Dr),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ki),Fi.copy(e.boundingSphere).applyMatrix4(ki),this.boundingSphere.union(Fi)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture===null?null:e.morphTexture.clone(),this.instanceColor=e.instanceColor===null?null:e.instanceColor.clone(),this.count=e.count,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(Pi.geometry=this.geometry,Pi.material=this.material,Pi.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Fi.copy(this.boundingSphere),Fi.applyMatrix4(n),e.ray.intersectsSphere(Fi)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,ki),Ai.multiplyMatrices(n,ki),Pi.matrixWorld=Ai,Pi.raycast(e,ji);for(let e=0,n=ji.length;e<n;e++){let n=ji[e];n.instanceId=i,n.object=this,t.push(n)}ji.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Oi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new Di(new Float32Array(r*this.count),r,this.count,D,h));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;return i[s]=o,i.set(n,s+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Li=new Dr,Ri=new I(.5,.5),zi=new L,Bi=class{constructor(e=new Ur,t=new Ur,n=new Ur,r=new Ur,i=new Ur,a=new Ur){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=qe,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Li.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Li.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Li)}intersectsSprite(e){return Li.center.set(0,0,0),Li.radius=.7071067811865476+Ri.distanceTo(e.center),Li.applyMatrix4(e.matrixWorld),this.intersectsSphere(Li)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(zi.x=r.normal.x>0?e.max.x:e.min.x,zi.y=r.normal.y>0?e.max.y:e.min.y,zi.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(zi)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Vi=new on,Hi=class e{constructor(){this.coordinateSystem=qe,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];Vi.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new Bi),n[e].setFromProjectionMatrix(Vi,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new Bi),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},Ui=class extends Gr{constructor(e){super(),this.isLineBasicMaterial=!0,this.type=`LineBasicMaterial`,this.color=new z(0xffffff),this.map=null,this.linewidth=1,this.linecap=`round`,this.linejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Wi=new L,Gi=new L,Ki=new on,qi=new fi,Ji=new Dr,Yi=new L,Xi=new L,Zi=class extends Nn{constructor(e=new Fr,t=new Ui){super(),this.isLine=!0,this.type=`Line`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let e=1,r=t.count;e<r;e++)Wi.fromBufferAttribute(t,e-1),Gi.fromBufferAttribute(t,e),n[e]=n[e-1],n[e]+=Wi.distanceTo(Gi);e.setAttribute(`lineDistance`,new B(n,1))}else tt(`Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ji.copy(n.boundingSphere),Ji.applyMatrix4(r),Ji.radius+=i,e.ray.intersectsSphere(Ji)===!1)return;Ki.copy(r).invert(),qi.copy(e.ray).applyMatrix4(Ki);let o=i/((this.scale.x+this.scale.y+this.scale.z)/3),s=o*o,c=this.isLineSegments?2:1,l=n.index,u=n.attributes.position;if(l!==null){let n=Math.max(0,a.start),r=Math.min(l.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=l.getX(i),r=l.getX(i+1),a=Qi(this,e,qi,s,n,r,i);a&&t.push(a)}if(this.isLineLoop){let i=l.getX(r-1),a=l.getX(n),o=Qi(this,e,qi,s,i,a,r-1);o&&t.push(o)}}else{let n=Math.max(0,a.start),r=Math.min(u.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=Qi(this,e,qi,s,i,i+1,i);n&&t.push(n)}if(this.isLineLoop){let i=Qi(this,e,qi,s,r-1,n,r-1);i&&t.push(i)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function Qi(e,t,n,r,i,a,o){let s=e.geometry.attributes.position;if(Wi.fromBufferAttribute(s,i),Gi.fromBufferAttribute(s,a),n.distanceSqToSegment(Wi,Gi,Yi,Xi)>r)return;Yi.applyMatrix4(e.matrixWorld);let c=t.ray.origin.distanceTo(Yi);if(!(c<t.near||c>t.far))return{distance:c,point:Xi.clone().applyMatrix4(e.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:e}}var $i=new L,ea=new L,ta=class extends Zi{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type=`LineSegments`}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let e=0,r=t.count;e<r;e+=2)$i.fromBufferAttribute(t,e),ea.fromBufferAttribute(t,e+1),n[e]=e===0?0:n[e-1],n[e+1]=n[e]+$i.distanceTo(ea);e.setAttribute(`lineDistance`,new B(n,1))}else tt(`LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}},na=class extends Gr{constructor(e){super(),this.isPointsMaterial=!0,this.type=`PointsMaterial`,this.color=new z(0xffffff),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},ra=new on,ia=new fi,aa=new Dr,oa=new L,sa=class extends Nn{constructor(e=new Fr,t=new na){super(),this.isPoints=!0,this.type=`Points`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),aa.copy(n.boundingSphere),aa.applyMatrix4(r),aa.radius+=i,e.ray.intersectsSphere(aa)===!1)return;ra.copy(r).invert(),ia.copy(e.ray).applyMatrix4(ra);let o=i/((this.scale.x+this.scale.y+this.scale.z)/3),s=o*o,c=n.index,l=n.attributes.position;if(c!==null){let n=Math.max(0,a.start),i=Math.min(c.count,a.start+a.count);for(let a=n,o=i;a<o;a++){let n=c.getX(a);oa.fromBufferAttribute(l,n),ca(oa,n,s,r,e,t,this)}}else{let n=Math.max(0,a.start),i=Math.min(l.count,a.start+a.count);for(let a=n,o=i;a<o;a++)oa.fromBufferAttribute(l,a),ca(oa,a,s,r,e,t,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function ca(e,t,n,r,i,a,o){let s=ia.distanceSqToPoint(e);if(s<n){let n=new L;ia.closestPointToPoint(e,n),n.applyMatrix4(r);let c=i.ray.origin.distanceTo(n);if(c<i.near||c>i.far)return;a.push({distance:c,distanceToRay:Math.sqrt(s),point:n,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var la=class extends $t{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},ua=class extends $t{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},da=class extends $t{constructor(e,t,n=m,i,a,o,s=r,c=r,l,u=T,d=1){if(u!==1026&&u!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:d},i,a,o,s,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Yt(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},fa=class extends da{constructor(e,t=m,n=301,i,a,o=r,s=r,c,l=T){let u={width:e,height:e,depth:1},d=[u,u,u,u,u,u];super(e,e,t,n,i,a,o,s,c,l),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},pa=class extends $t{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},ma=class e extends Fr{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new B(c,3)),this.setAttribute(`normal`,new B(l,3)),this.setAttribute(`uv`,new B(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new L;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},ha=class e extends Fr{constructor(e=1,t=1,n=4,r=8,i=1){super(),this.type=`CapsuleGeometry`,this.parameters={radius:e,height:t,capSegments:n,radialSegments:r,heightSegments:i},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),r=Math.max(3,Math.floor(r)),i=Math.max(1,Math.floor(i));let a=[],o=[],s=[],c=[],l=t/2,u=Math.PI/2*e,d=t,f=2*u+d,p=n*2+i,m=r+1,h=new L,g=new L;for(let _=0;_<=p;_++){let v=0,y=0,b=0,x=0;if(_<=n){let t=_/n,r=t*Math.PI/2;y=-l-e*Math.cos(r),b=e*Math.sin(r),x=-e*Math.cos(r),v=t*u}else if(_<=n+i){let r=(_-n)/i;y=-l+r*t,b=e,x=0,v=u+r*d}else{let t=(_-n-i)/n,r=t*Math.PI/2;y=l+e*Math.sin(r),b=e*Math.cos(r),x=e*Math.sin(r),v=u+d+t*u}let S=Math.max(0,Math.min(1,v/f)),C=0;_===0?C=.5/r:_===p&&(C=-.5/r);for(let e=0;e<=r;e++){let t=e/r,n=t*Math.PI*2,i=Math.sin(n),a=Math.cos(n);g.x=-b*a,g.y=y,g.z=b*i,o.push(g.x,g.y,g.z),h.set(-b*a,x,b*i),h.normalize(),s.push(h.x,h.y,h.z),c.push(t+C,S)}if(_>0){let e=(_-1)*m;for(let t=0;t<r;t++){let n=e+t,r=e+t+1,i=_*m+t,o=_*m+t+1;a.push(n,r,i),a.push(r,o,i)}}}this.setIndex(a),this.setAttribute(`position`,new B(o,3)),this.setAttribute(`normal`,new B(s,3)),this.setAttribute(`uv`,new B(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},ga=class e extends Fr{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type=`CircleGeometry`,this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let i=[],a=[],o=[],s=[],c=new L,l=new I;a.push(0,0,0),o.push(0,0,1),s.push(.5,.5);for(let i=0,u=3;i<=t;i++,u+=3){let d=n+i/t*r;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),l.x=(a[u]/e+1)/2,l.y=(a[u+1]/e+1)/2,s.push(l.x,l.y)}for(let e=1;e<=t;e++)i.push(e,e+1,0);this.setIndex(i),this.setAttribute(`position`,new B(a,3)),this.setAttribute(`normal`,new B(o,3)),this.setAttribute(`uv`,new B(s,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.segments,t.thetaStart,t.thetaLength)}},_a=class e extends Fr{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;_(),a===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(l),this.setAttribute(`position`,new B(u,3)),this.setAttribute(`normal`,new B(d,3)),this.setAttribute(`uv`,new B(f,2));function _(){let a=new L,_=new L,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v}function v(n){let i=p,a=new I,m=new L,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},va=class e extends _a{constructor(e=1,t=1,n=32,r=1,i=!1,a=0,o=Math.PI*2){super(0,e,t,n,r,i,a,o),this.type=`ConeGeometry`,this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:i,thetaStart:a,thetaLength:o}}static fromJSON(t){return new e(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},ya=class e extends Fr{constructor(e=[],t=[],n=1,r=0){super(),this.type=`PolyhedronGeometry`,this.parameters={vertices:e,indices:t,radius:n,detail:r};let i=[],a=[];o(r),c(n),l(),this.setAttribute(`position`,new B(i,3)),this.setAttribute(`normal`,new B(i.slice(),3)),this.setAttribute(`uv`,new B(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(e){let n=new L,r=new L,i=new L;for(let a=0;a<t.length;a+=3)f(t[a+0],n),f(t[a+1],r),f(t[a+2],i),s(n,r,i,e)}function s(e,t,n,r){let i=r+1,a=[];for(let r=0;r<=i;r++){a[r]=[];let o=e.clone().lerp(n,r/i),s=t.clone().lerp(n,r/i),c=i-r;for(let e=0;e<=c;e++)e===0&&r===i?a[r][e]=o:a[r][e]=o.clone().lerp(s,e/c)}for(let e=0;e<i;e++)for(let t=0;t<2*(i-e)-1;t++){let n=Math.floor(t/2);t%2==0?(d(a[e][n+1]),d(a[e+1][n]),d(a[e][n])):(d(a[e][n+1]),d(a[e+1][n+1]),d(a[e+1][n]))}}function c(e){let t=new L;for(let n=0;n<i.length;n+=3)t.x=i[n+0],t.y=i[n+1],t.z=i[n+2],t.normalize().multiplyScalar(e),i[n+0]=t.x,i[n+1]=t.y,i[n+2]=t.z}function l(){let e=new L;for(let t=0;t<i.length;t+=3){e.x=i[t+0],e.y=i[t+1],e.z=i[t+2];let n=h(e)/2/Math.PI+.5,r=g(e)/Math.PI+.5;a.push(n,1-r)}p(),u()}function u(){for(let e=0;e<a.length;e+=6){let t=a[e+0],n=a[e+2],r=a[e+4];Math.max(t,n,r)>.9&&Math.min(t,n,r)<.1&&(t<.2&&(a[e+0]+=1),n<.2&&(a[e+2]+=1),r<.2&&(a[e+4]+=1))}}function d(e){i.push(e.x,e.y,e.z)}function f(t,n){let r=t*3;n.x=e[r+0],n.y=e[r+1],n.z=e[r+2]}function p(){let e=new L,t=new L,n=new L,r=new L,o=new I,s=new I,c=new I;for(let l=0,u=0;l<i.length;l+=9,u+=6){e.set(i[l+0],i[l+1],i[l+2]),t.set(i[l+3],i[l+4],i[l+5]),n.set(i[l+6],i[l+7],i[l+8]),o.set(a[u+0],a[u+1]),s.set(a[u+2],a[u+3]),c.set(a[u+4],a[u+5]),r.copy(e).add(t).add(n).divideScalar(3);let d=h(r);m(o,u+0,e,d),m(s,u+2,t,d),m(c,u+4,n,d)}}function m(e,t,n,r){r<0&&e.x===1&&(a[t]=e.x-1),n.x===0&&n.z===0&&(a[t]=r/2/Math.PI+.5)}function h(e){return Math.atan2(e.z,-e.x)}function g(e){return Math.atan2(-e.y,Math.sqrt(e.x*e.x+e.z*e.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.vertices,t.indices,t.radius,t.detail)}},ba=class{constructor(){this.type=`Curve`,this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){tt(`Curve: .getPoint() not implemented.`)}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),i=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),i+=n.distanceTo(r),t.push(i),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,i=n.length,a;a=t||e*n[i-1];let o=0,s=i-1,c;for(;o<=s;)if(r=Math.floor(o+(s-o)/2),c=n[r]-a,c<0)o=r+1;else if(c>0)s=r-1;else{s=r;break}if(r=s,n[r]===a)return r/(i-1);let l=n[r],u=n[r+1]-l,d=(a-l)/u;return(r+d)/(i-1)}getTangent(e,t){let n=1e-4,r=e-n,i=e+n;r<0&&(r=0),i>1&&(i=1);let a=this.getPoint(r),o=this.getPoint(i),s=t||(a.isVector2?new I:new L);return s.copy(o).sub(a).normalize(),s}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new L,r=[],i=[],a=[],o=new L,s=new on;for(let t=0;t<=e;t++){let n=t/e;r[t]=this.getTangentAt(n,new L)}i[0]=new L,a[0]=new L;let c=Number.MAX_VALUE,l=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);l<=c&&(c=l,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),i[0].crossVectors(r[0],o),a[0].crossVectors(r[0],i[0]);for(let t=1;t<=e;t++){if(i[t]=i[t-1].clone(),a[t]=a[t-1].clone(),o.crossVectors(r[t-1],r[t]),o.length()>2**-52){o.normalize();let e=Math.acos(ft(r[t-1].dot(r[t]),-1,1));i[t].applyMatrix4(s.makeRotationAxis(o,e))}a[t].crossVectors(r[t],i[t])}if(t===!0){let t=Math.acos(ft(i[0].dot(i[e]),-1,1));t/=e,r[0].dot(o.crossVectors(i[0],i[e]))>0&&(t=-t);for(let n=1;n<=e;n++)i[n].applyMatrix4(s.makeRotationAxis(r[n],t*n)),a[n].crossVectors(r[n],i[n])}return{tangents:r,normals:i,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:`Curve`,generator:`Curve.toJSON`}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},xa=class extends ba{constructor(e=0,t=0,n=1,r=1,i=0,a=Math.PI*2,o=!1,s=0){super(),this.isEllipseCurve=!0,this.type=`EllipseCurve`,this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=i,this.aEndAngle=a,this.aClockwise=o,this.aRotation=s}getPoint(e,t=new I){let n=t,r=Math.PI*2,i=this.aEndAngle-this.aStartAngle,a=Math.abs(i)<2**-52;for(;i<0;)i+=r;for(;i>r;)i-=r;i<2**-52&&(i=a?0:r),this.aClockwise===!0&&!a&&(i===r?i=-r:i-=r);let o=this.aStartAngle+e*i,s=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let e=Math.cos(this.aRotation),t=Math.sin(this.aRotation),n=s-this.aX,r=c-this.aY;s=n*e-r*t+this.aX,c=n*t+r*e+this.aY}return n.set(s,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Sa=class extends xa{constructor(e,t,n,r,i,a){super(e,t,n,n,r,i,a),this.isArcCurve=!0,this.type=`ArcCurve`}};function Ca(){let e=0,t=0,n=0,r=0;function i(i,a,o,s){e=i,t=o,n=-3*i+3*a-2*o-s,r=2*i-2*a+o+s}return{initCatmullRom:function(e,t,n,r,a){i(t,n,a*(n-e),a*(r-t))},initNonuniformCatmullRom:function(e,t,n,r,a,o,s){let c=(t-e)/a-(n-e)/(a+o)+(n-t)/o,l=(n-t)/o-(r-t)/(o+s)+(r-n)/s;c*=o,l*=o,i(t,n,c,l)},calc:function(i){let a=i*i,o=a*i;return e+t*i+n*a+r*o}}}var wa=new L,Ta=new L,Ea=new Ca,Da=new Ca,Oa=new Ca,ka=class extends ba{constructor(e=[],t=!1,n=`centripetal`,r=.5){super(),this.isCatmullRomCurve3=!0,this.type=`CatmullRomCurve3`,this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new L){let n=t,r=this.points,i=r.length,a=(i-+!this.closed)*e,o=Math.floor(a),s=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/i)+1)*i:s===0&&o===i-1&&(o=i-2,s=1);let c,l;this.closed||o>0?c=r[(o-1)%i]:(Ta.subVectors(r[0],r[1]).add(r[0]),c=Ta);let u=r[o%i],d=r[(o+1)%i];if(this.closed||o+2<i?l=r[(o+2)%i]:(wa.subVectors(r[i-1],r[i-2]).add(r[i-1]),l=wa),this.curveType===`centripetal`||this.curveType===`chordal`){let e=this.curveType===`chordal`?.5:.25,t=c.distanceToSquared(u)**+e,n=u.distanceToSquared(d)**+e,r=d.distanceToSquared(l)**+e;n<1e-4&&(n=1),t<1e-4&&(t=n),r<1e-4&&(r=n),Ea.initNonuniformCatmullRom(c.x,u.x,d.x,l.x,t,n,r),Da.initNonuniformCatmullRom(c.y,u.y,d.y,l.y,t,n,r),Oa.initNonuniformCatmullRom(c.z,u.z,d.z,l.z,t,n,r)}else this.curveType===`catmullrom`&&(Ea.initCatmullRom(c.x,u.x,d.x,l.x,this.tension),Da.initCatmullRom(c.y,u.y,d.y,l.y,this.tension),Oa.initCatmullRom(c.z,u.z,d.z,l.z,this.tension));return n.set(Ea.calc(s),Da.calc(s),Oa.calc(s)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new L().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Aa(e,t,n,r,i){let a=(r-t)*.5,o=(i-n)*.5,s=e*e,c=e*s;return(2*n-2*r+a+o)*c+(-3*n+3*r-2*a-o)*s+a*e+n}function ja(e,t){let n=1-e;return n*n*t}function Ma(e,t){return 2*(1-e)*e*t}function Na(e,t){return e*e*t}function Pa(e,t,n,r){return ja(e,t)+Ma(e,n)+Na(e,r)}function Fa(e,t){let n=1-e;return n*n*n*t}function Ia(e,t){let n=1-e;return 3*n*n*e*t}function La(e,t){return 3*(1-e)*e*e*t}function Ra(e,t){return e*e*e*t}function za(e,t,n,r,i){return Fa(e,t)+Ia(e,n)+La(e,r)+Ra(e,i)}var Ba=class extends ba{constructor(e=new I,t=new I,n=new I,r=new I){super(),this.isCubicBezierCurve=!0,this.type=`CubicBezierCurve`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new I){let n=t,r=this.v0,i=this.v1,a=this.v2,o=this.v3;return n.set(za(e,r.x,i.x,a.x,o.x),za(e,r.y,i.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Va=class extends ba{constructor(e=new L,t=new L,n=new L,r=new L){super(),this.isCubicBezierCurve3=!0,this.type=`CubicBezierCurve3`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new L){let n=t,r=this.v0,i=this.v1,a=this.v2,o=this.v3;return n.set(za(e,r.x,i.x,a.x,o.x),za(e,r.y,i.y,a.y,o.y),za(e,r.z,i.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ha=class extends ba{constructor(e=new I,t=new I){super(),this.isLineCurve=!0,this.type=`LineCurve`,this.v1=e,this.v2=t}getPoint(e,t=new I){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new I){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ua=class extends ba{constructor(e=new L,t=new L){super(),this.isLineCurve3=!0,this.type=`LineCurve3`,this.v1=e,this.v2=t}getPoint(e,t=new L){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new L){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Wa=class extends ba{constructor(e=new I,t=new I,n=new I){super(),this.isQuadraticBezierCurve=!0,this.type=`QuadraticBezierCurve`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new I){let n=t,r=this.v0,i=this.v1,a=this.v2;return n.set(Pa(e,r.x,i.x,a.x),Pa(e,r.y,i.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ga=class extends ba{constructor(e=new L,t=new L,n=new L){super(),this.isQuadraticBezierCurve3=!0,this.type=`QuadraticBezierCurve3`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new L){let n=t,r=this.v0,i=this.v1,a=this.v2;return n.set(Pa(e,r.x,i.x,a.x),Pa(e,r.y,i.y,a.y),Pa(e,r.z,i.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ka=class extends ba{constructor(e=[]){super(),this.isSplineCurve=!0,this.type=`SplineCurve`,this.points=e}getPoint(e,t=new I){let n=t,r=this.points,i=(r.length-1)*e,a=Math.floor(i),o=i-a,s=r[a===0?a:a-1],c=r[a],l=r[a>r.length-2?r.length-1:a+1],u=r[a>r.length-3?r.length-1:a+2];return n.set(Aa(o,s.x,c.x,l.x,u.x),Aa(o,s.y,c.y,l.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new I().fromArray(n))}return this}},qa=Object.freeze({__proto__:null,ArcCurve:Sa,CatmullRomCurve3:ka,CubicBezierCurve:Ba,CubicBezierCurve3:Va,EllipseCurve:xa,LineCurve:Ha,LineCurve3:Ua,QuadraticBezierCurve:Wa,QuadraticBezierCurve3:Ga,SplineCurve:Ka}),Ja=class extends ba{constructor(){super(),this.type=`CurvePath`,this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?`LineCurve`:`LineCurve3`;this.curves.push(new qa[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),r=this.getCurveLengths(),i=0;for(;i<r.length;){if(r[i]>=n){let e=r[i]-n,a=this.curves[i],o=a.getLength(),s=o===0?0:1-e/o;return a.getPointAt(s,t)}i++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let r=0,i=this.curves;r<i.length;r++){let a=i[r],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,s=a.getPoints(o);for(let e=0;e<s.length;e++){let r=s[e];n&&n.equals(r)||(t.push(r),n=r)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(n.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let n=this.curves[t];e.curves.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(new qa[n.type]().fromJSON(n))}return this.cacheLengths=null,this}},Ya=class extends Ja{constructor(e){super(),this.type=`Path`,this.currentPoint=new I,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Ha(this.currentPoint.clone(),new I(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){let i=new Wa(this.currentPoint.clone(),new I(e,t),new I(n,r));return this.curves.push(i),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,i,a){let o=new Ba(this.currentPoint.clone(),new I(e,t),new I(n,r),new I(i,a));return this.curves.push(o),this.currentPoint.set(i,a),this}splineThru(e){let t=new Ka([this.currentPoint.clone()].concat(e));return this.curves.push(t),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,i,a){let o=this.currentPoint.x,s=this.currentPoint.y;return this.absarc(e+o,t+s,n,r,i,a),this}absarc(e,t,n,r,i,a){return this.absellipse(e,t,n,n,r,i,a),this}ellipse(e,t,n,r,i,a,o,s){let c=this.currentPoint.x,l=this.currentPoint.y;return this.absellipse(e+c,t+l,n,r,i,a,o,s),this}absellipse(e,t,n,r,i,a,o,s){let c=new xa(e,t,n,r,i,a,o,s);if(this.curves.length>0){let e=c.getPoint(0);e.equals(this.currentPoint)||this.lineTo(e.x,e.y)}this.curves.push(c);let l=c.getPoint(1);return this.currentPoint.copy(l),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Xa=class extends Ya{constructor(e){super(e),this.uuid=dt(),this.type=`Shape`,this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let n=this.holes[t];e.holes.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(new Ya().fromJSON(n))}return this}};function Za(e,t,n=2){let r=t&&t.length,i=r?t[0]*n:e.length,a=Qa(e,0,i,n,!0),o=[];if(!a||a.next===a.prev)return o;let s,c,l;if(r&&(a=ao(e,t,a,n)),e.length>80*n){s=e[0],c=e[1];let t=s,r=c;for(let a=n;a<i;a+=n){let n=e[a],i=e[a+1];n<s&&(s=n),i<c&&(c=i),n>t&&(t=n),i>r&&(r=i)}l=Math.max(t-s,r-c),l=l===0?0:32767/l}return eo(a,o,n,s,c,l,0),o}function Qa(e,t,n,r,i){let a;if(i===Ao(e,t,n,r)>0)for(let i=t;i<n;i+=r)a=Do(i/r|0,e[i],e[i+1],a);else for(let i=n-r;i>=t;i-=r)a=Do(i/r|0,e[i],e[i+1],a);return a&&yo(a,a.next)&&(Oo(a),a=a.next),a}function $a(e,t){if(!e)return e;t||=e;let n=e,r;do if(r=!1,!n.steiner&&(yo(n,n.next)||vo(n.prev,n,n.next)===0)){if(Oo(n),n=t=n.prev,n===n.next)break;r=!0}else n=n.next;while(r||n!==t);return t}function eo(e,t,n,r,i,a,o){if(!e)return;!o&&a&&uo(e,r,i,a);let s=e;for(;e.prev!==e.next;){let c=e.prev,l=e.next;if(a?no(e,r,i,a):to(e))t.push(c.i,e.i,l.i),Oo(e),e=l.next,s=l.next;else if(e=l,e===s){o?o===1?(e=ro($a(e),t),eo(e,t,n,r,i,a,2)):o===2&&io(e,t,n,r,i,a):eo($a(e),t,n,r,i,a,1);break}}}function to(e){let t=e.prev,n=e,r=e.next;if(vo(t,n,r)>=0)return!1;let i=t.x,a=n.x,o=r.x,s=t.y,c=n.y,l=r.y,u=Math.min(i,a,o),d=Math.min(s,c,l),f=Math.max(i,a,o),p=Math.max(s,c,l),m=r.next;for(;m!==t;){if(m.x>=u&&m.x<=f&&m.y>=d&&m.y<=p&&go(i,s,a,c,o,l,m.x,m.y)&&vo(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function no(e,t,n,r){let i=e.prev,a=e,o=e.next;if(vo(i,a,o)>=0)return!1;let s=i.x,c=a.x,l=o.x,u=i.y,d=a.y,f=o.y,p=Math.min(s,c,l),m=Math.min(u,d,f),h=Math.max(s,c,l),g=Math.max(u,d,f),_=po(p,m,t,n,r),v=po(h,g,t,n,r),y=e.prevZ,b=e.nextZ;for(;y&&y.z>=_&&b&&b.z<=v;){if(y.x>=p&&y.x<=h&&y.y>=m&&y.y<=g&&y!==i&&y!==o&&go(s,u,c,d,l,f,y.x,y.y)&&vo(y.prev,y,y.next)>=0||(y=y.prevZ,b.x>=p&&b.x<=h&&b.y>=m&&b.y<=g&&b!==i&&b!==o&&go(s,u,c,d,l,f,b.x,b.y)&&vo(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;y&&y.z>=_;){if(y.x>=p&&y.x<=h&&y.y>=m&&y.y<=g&&y!==i&&y!==o&&go(s,u,c,d,l,f,y.x,y.y)&&vo(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;b&&b.z<=v;){if(b.x>=p&&b.x<=h&&b.y>=m&&b.y<=g&&b!==i&&b!==o&&go(s,u,c,d,l,f,b.x,b.y)&&vo(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function ro(e,t){let n=e;do{let r=n.prev,i=n.next.next;!yo(r,i)&&bo(r,n,n.next,i)&&wo(r,i)&&wo(i,r)&&(t.push(r.i,n.i,i.i),Oo(n),Oo(n.next),n=e=i),n=n.next}while(n!==e);return $a(n)}function io(e,t,n,r,i,a){let o=e;do{let e=o.next.next;for(;e!==o.prev;){if(o.i!==e.i&&_o(o,e)){let s=Eo(o,e);o=$a(o,o.next),s=$a(s,s.next),eo(o,t,n,r,i,a,0),eo(s,t,n,r,i,a,0);return}e=e.next}o=o.next}while(o!==e)}function ao(e,t,n,r){let i=[];for(let n=0,a=t.length;n<a;n++){let o=Qa(e,t[n]*r,n<a-1?t[n+1]*r:e.length,r,!1);o===o.next&&(o.steiner=!0),i.push(mo(o))}i.sort(oo);for(let e=0;e<i.length;e++)n=so(i[e],n);return n}function oo(e,t){let n=e.x-t.x;return n===0&&(n=e.y-t.y,n===0&&(n=(e.next.y-e.y)/(e.next.x-e.x)-(t.next.y-t.y)/(t.next.x-t.x))),n}function so(e,t){let n=co(e,t);if(!n)return t;let r=Eo(n,e);return $a(r,r.next),$a(n,n.next)}function co(e,t){let n=t,r=e.x,i=e.y,a=-1/0,o;if(yo(e,n))return n;do{if(yo(e,n.next))return n.next;if(i<=n.y&&i>=n.next.y&&n.next.y!==n.y){let e=n.x+(i-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(e<=r&&e>a&&(a=e,o=n.x<n.next.x?n:n.next,e===r))return o}n=n.next}while(n!==t);if(!o)return null;let s=o,c=o.x,l=o.y,u=1/0;n=o;do{if(r>=n.x&&n.x>=c&&r!==n.x&&ho(i<l?r:a,i,c,l,i<l?a:r,i,n.x,n.y)){let t=Math.abs(i-n.y)/(r-n.x);wo(n,e)&&(t<u||t===u&&(n.x>o.x||n.x===o.x&&lo(o,n)))&&(o=n,u=t)}n=n.next}while(n!==s);return o}function lo(e,t){return vo(e.prev,e,t.prev)<0&&vo(t.next,e,e.next)<0}function uo(e,t,n,r){let i=e;do i.z===0&&(i.z=po(i.x,i.y,t,n,r)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==e);i.prevZ.nextZ=null,i.prevZ=null,fo(i)}function fo(e){let t,n=1;do{let r=e,i;e=null;let a=null;for(t=0;r;){t++;let o=r,s=0;for(let e=0;e<n&&(s++,o=o.nextZ,o);e++);let c=n;for(;s>0||c>0&&o;)s!==0&&(c===0||!o||r.z<=o.z)?(i=r,r=r.nextZ,s--):(i=o,o=o.nextZ,c--),a?a.nextZ=i:e=i,i.prevZ=a,a=i;r=o}a.nextZ=null,n*=2}while(t>1);return e}function po(e,t,n,r,i){return e=(e-n)*i|0,t=(t-r)*i|0,e=(e|e<<8)&0xff00ff,e=(e|e<<4)&0xf0f0f0f,e=(e|e<<2)&858993459,e=(e|e<<1)&0x55555555,t=(t|t<<8)&0xff00ff,t=(t|t<<4)&0xf0f0f0f,t=(t|t<<2)&858993459,t=(t|t<<1)&0x55555555,e|t<<1}function mo(e){let t=e,n=e;do(t.x<n.x||t.x===n.x&&t.y<n.y)&&(n=t),t=t.next;while(t!==e);return n}function ho(e,t,n,r,i,a,o,s){return(i-o)*(t-s)>=(e-o)*(a-s)&&(e-o)*(r-s)>=(n-o)*(t-s)&&(n-o)*(a-s)>=(i-o)*(r-s)}function go(e,t,n,r,i,a,o,s){return(e!==o||t!==s)&&ho(e,t,n,r,i,a,o,s)}function _o(e,t){return e.next.i!==t.i&&e.prev.i!==t.i&&!Co(e,t)&&(wo(e,t)&&wo(t,e)&&To(e,t)&&(vo(e.prev,e,t.prev)||vo(e,t.prev,t))||yo(e,t)&&vo(e.prev,e,e.next)>0&&vo(t.prev,t,t.next)>0)}function vo(e,t,n){return(t.y-e.y)*(n.x-t.x)-(t.x-e.x)*(n.y-t.y)}function yo(e,t){return e.x===t.x&&e.y===t.y}function bo(e,t,n,r){let i=So(vo(e,t,n)),a=So(vo(e,t,r)),o=So(vo(n,r,e)),s=So(vo(n,r,t));return!!(i!==a&&o!==s||i===0&&xo(e,n,t)||a===0&&xo(e,r,t)||o===0&&xo(n,e,r)||s===0&&xo(n,t,r))}function xo(e,t,n){return t.x<=Math.max(e.x,n.x)&&t.x>=Math.min(e.x,n.x)&&t.y<=Math.max(e.y,n.y)&&t.y>=Math.min(e.y,n.y)}function So(e){return e>0?1:e<0?-1:0}function Co(e,t){let n=e;do{if(n.i!==e.i&&n.next.i!==e.i&&n.i!==t.i&&n.next.i!==t.i&&bo(n,n.next,e,t))return!0;n=n.next}while(n!==e);return!1}function wo(e,t){return vo(e.prev,e,e.next)<0?vo(e,t,e.next)>=0&&vo(e,e.prev,t)>=0:vo(e,t,e.prev)<0||vo(e,e.next,t)<0}function To(e,t){let n=e,r=!1,i=(e.x+t.x)/2,a=(e.y+t.y)/2;do n.y>a!=n.next.y>a&&n.next.y!==n.y&&i<(n.next.x-n.x)*(a-n.y)/(n.next.y-n.y)+n.x&&(r=!r),n=n.next;while(n!==e);return r}function Eo(e,t){let n=ko(e.i,e.x,e.y),r=ko(t.i,t.x,t.y),i=e.next,a=t.prev;return e.next=t,t.prev=e,n.next=i,i.prev=n,r.next=n,n.prev=r,a.next=r,r.prev=a,r}function Do(e,t,n,r){let i=ko(e,t,n);return r?(i.next=r.next,i.prev=r,r.next.prev=i,r.next=i):(i.prev=i,i.next=i),i}function Oo(e){e.next.prev=e.prev,e.prev.next=e.next,e.prevZ&&(e.prevZ.nextZ=e.nextZ),e.nextZ&&(e.nextZ.prevZ=e.prevZ)}function ko(e,t,n){return{i:e,x:t,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Ao(e,t,n,r){let i=0;for(let a=t,o=n-r;a<n;a+=r)i+=(e[o]-e[a])*(e[a+1]+e[o+1]),o=a;return i}var jo=class{static triangulate(e,t,n=2){return Za(e,t,n)}},Mo=class e{static area(e){let t=e.length,n=0;for(let r=t-1,i=0;i<t;r=i++)n+=e[r].x*e[i].y-e[i].x*e[r].y;return n*.5}static isClockWise(t){return e.area(t)<0}static triangulateShape(e,t){let n=[],r=[],i=[];No(e),Po(n,e);let a=e.length;t.forEach(No);for(let e=0;e<t.length;e++)r.push(a),a+=t[e].length,Po(n,t[e]);let o=jo.triangulate(n,r);for(let e=0;e<o.length;e+=3)i.push(o.slice(e,e+3));return i}};function No(e){let t=e.length;t>2&&e[t-1].equals(e[0])&&e.pop()}function Po(e,t){for(let n=0;n<t.length;n++)e.push(t[n].x),e.push(t[n].y)}var Fo=class e extends Fr{constructor(e=new Xa([new I(.5,.5),new I(-.5,.5),new I(-.5,-.5),new I(.5,-.5)]),t={}){super(),this.type=`ExtrudeGeometry`,this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,r=[],i=[];for(let t=0,n=e.length;t<n;t++)a(e[t]);this.setAttribute(`position`,new B(r,3)),this.setAttribute(`uv`,new B(i,2)),this.computeVertexNormals();function a(e){let a=[],o=t.curveSegments===void 0?12:t.curveSegments,s=t.steps===void 0?1:t.steps,c=t.depth===void 0?1:t.depth,l=t.bevelEnabled===void 0||t.bevelEnabled,u=t.bevelThickness===void 0?.2:t.bevelThickness,d=t.bevelSize===void 0?u-.1:t.bevelSize,f=t.bevelOffset===void 0?0:t.bevelOffset,p=t.bevelSegments===void 0?3:t.bevelSegments,m=t.extrudePath,h=t.UVGenerator===void 0?Io:t.UVGenerator,g,_=!1,v,y,b,x;if(m){g=m.getSpacedPoints(s),_=!0,l=!1;let e=m.isCatmullRomCurve3?m.closed:!1;v=m.computeFrenetFrames(s,e),y=new L,b=new L,x=new L}l||(p=0,u=0,d=0,f=0);let S=e.extractPoints(o),C=S.shape,w=S.holes;if(!Mo.isClockWise(C)){C=C.reverse();for(let e=0,t=w.length;e<t;e++){let t=w[e];Mo.isClockWise(t)&&(w[e]=t.reverse())}}function T(e){let t=e[0];for(let n=1;n<=e.length;n++){let r=n%e.length,i=e[r],a=i.x-t.x,o=i.y-t.y,s=a*a+o*o,c=Math.max(Math.abs(i.x),Math.abs(i.y),Math.abs(t.x),Math.abs(t.y));s<=10000000000000001e-36*c*c?(e.splice(r,1),n--):t=i}}T(C),w.forEach(T);let E=w.length,D=C;for(let e=0;e<E;e++){let t=w[e];C=C.concat(t)}function O(e,t,n){return t||nt(`ExtrudeGeometry: vec does not exist`),e.clone().addScaledVector(t,n)}let k=C.length;function A(e,t,n){let r,i,a,o=e.x-t.x,s=e.y-t.y,c=n.x-e.x,l=n.y-e.y,u=o*o+s*s,d=o*l-s*c;if(Math.abs(d)>2**-52){let d=Math.sqrt(u),f=Math.sqrt(c*c+l*l),p=t.x-s/d,m=t.y+o/d,h=n.x-l/f,g=n.y+c/f,_=((h-p)*l-(g-m)*c)/(o*l-s*c);r=p+o*_-e.x,i=m+s*_-e.y;let v=r*r+i*i;if(v<=2)return new I(r,i);a=Math.sqrt(v/2)}else{let e=!1;o>2**-52?c>2**-52&&(e=!0):o<-(2**-52)?c<-(2**-52)&&(e=!0):Math.sign(s)===Math.sign(l)&&(e=!0),e?(r=-s,i=o,a=Math.sqrt(u)):(r=o,i=s,a=Math.sqrt(u/2))}return new I(r/a,i/a)}let ee=[];for(let e=0,t=D.length,n=t-1,r=e+1;e<t;e++,n++,r++)n===t&&(n=0),r===t&&(r=0),ee[e]=A(D[e],D[n],D[r]);let j=[],te,M=ee.concat();for(let e=0,t=E;e<t;e++){let t=w[e];te=[];for(let e=0,n=t.length,r=n-1,i=e+1;e<n;e++,r++,i++)r===n&&(r=0),i===n&&(i=0),te[e]=A(t[e],t[r],t[i]);j.push(te),M=M.concat(te)}let ne;if(p===0)ne=Mo.triangulateShape(D,w);else{let e=[],t=[];for(let n=0;n<p;n++){let r=n/p,i=u*Math.cos(r*Math.PI/2),a=d*Math.sin(r*Math.PI/2)+f;for(let t=0,n=D.length;t<n;t++){let n=O(D[t],ee[t],a);se(n.x,n.y,-i),r===0&&e.push(n)}for(let e=0,n=E;e<n;e++){let n=w[e];te=j[e];let o=[];for(let e=0,t=n.length;e<t;e++){let t=O(n[e],te[e],a);se(t.x,t.y,-i),r===0&&o.push(t)}r===0&&t.push(o)}}ne=Mo.triangulateShape(e,t)}let N=ne.length,re=d+f;for(let e=0;e<k;e++){let t=l?O(C[e],M[e],re):C[e];_?(b.copy(v.normals[0]).multiplyScalar(t.x),y.copy(v.binormals[0]).multiplyScalar(t.y),x.copy(g[0]).add(b).add(y),se(x.x,x.y,x.z)):se(t.x,t.y,0)}for(let e=1;e<=s;e++)for(let t=0;t<k;t++){let n=l?O(C[t],M[t],re):C[t];_?(b.copy(v.normals[e]).multiplyScalar(n.x),y.copy(v.binormals[e]).multiplyScalar(n.y),x.copy(g[e]).add(b).add(y),se(x.x,x.y,x.z)):se(n.x,n.y,c/s*e)}for(let e=p-1;e>=0;e--){let t=e/p,n=u*Math.cos(t*Math.PI/2),r=d*Math.sin(t*Math.PI/2)+f;for(let e=0,t=D.length;e<t;e++){let t=O(D[e],ee[e],r);se(t.x,t.y,c+n)}for(let e=0,t=w.length;e<t;e++){let t=w[e];te=j[e];for(let e=0,i=t.length;e<i;e++){let i=O(t[e],te[e],r);_?se(i.x,i.y+g[s-1].y,g[s-1].x+n):se(i.x,i.y,c+n)}}}ie(),ae();function ie(){let e=r.length/3;if(l){let e=0,t=k*e;for(let e=0;e<N;e++){let n=ne[e];ce(n[2]+t,n[1]+t,n[0]+t)}e=s+p*2,t=k*e;for(let e=0;e<N;e++){let n=ne[e];ce(n[0]+t,n[1]+t,n[2]+t)}}else{for(let e=0;e<N;e++){let t=ne[e];ce(t[2],t[1],t[0])}for(let e=0;e<N;e++){let t=ne[e];ce(t[0]+k*s,t[1]+k*s,t[2]+k*s)}}n.addGroup(e,r.length/3-e,0)}function ae(){let e=r.length/3,t=0;oe(D,t),t+=D.length;for(let e=0,n=w.length;e<n;e++){let n=w[e];oe(n,t),t+=n.length}n.addGroup(e,r.length/3-e,1)}function oe(e,t){let n=e.length;for(;--n>=0;){let r=n,i=n-1;i<0&&(i=e.length-1);for(let e=0,n=s+p*2;e<n;e++){let n=k*e,a=k*(e+1);le(t+r+n,t+i+n,t+i+a,t+r+a)}}}function se(e,t,n){a.push(e),a.push(t),a.push(n)}function ce(e,t,i){ue(e),ue(t),ue(i);let a=r.length/3,o=h.generateTopUV(n,r,a-3,a-2,a-1);de(o[0]),de(o[1]),de(o[2])}function le(e,t,i,a){ue(e),ue(t),ue(a),ue(t),ue(i),ue(a);let o=r.length/3,s=h.generateSideWallUV(n,r,o-6,o-3,o-2,o-1);de(s[0]),de(s[1]),de(s[3]),de(s[1]),de(s[2]),de(s[3])}function ue(e){r.push(a[e*3+0]),r.push(a[e*3+1]),r.push(a[e*3+2])}function de(e){i.push(e.x),i.push(e.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return Lo(this.parameters.shapes,this.parameters.options,e)}static fromJSON(t,n){let r=[];for(let e=0,i=t.shapes.length;e<i;e++){let i=n[t.shapes[e]];r.push(i)}let i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new qa[i.type]().fromJSON(i)),new e(r,t.options)}},Io={generateTopUV:function(e,t,n,r,i){let a=t[n*3],o=t[n*3+1],s=t[r*3],c=t[r*3+1],l=t[i*3],u=t[i*3+1];return[new I(a,o),new I(s,c),new I(l,u)]},generateSideWallUV:function(e,t,n,r,i,a){let o=t[n*3],s=t[n*3+1],c=t[n*3+2],l=t[r*3],u=t[r*3+1],d=t[r*3+2],f=t[i*3],p=t[i*3+1],m=t[i*3+2],h=t[a*3],g=t[a*3+1],_=t[a*3+2];return Math.abs(s-u)<Math.abs(o-l)?[new I(o,1-c),new I(l,1-d),new I(f,1-m),new I(h,1-_)]:[new I(s,1-c),new I(u,1-d),new I(p,1-m),new I(g,1-_)]}};function Lo(e,t,n){if(n.shapes=[],Array.isArray(e))for(let t=0,r=e.length;t<r;t++){let r=e[t];n.shapes.push(r.uuid)}else n.shapes.push(e.uuid);return n.options=Object.assign({},t),t.extrudePath!==void 0&&(n.options.extrudePath=t.extrudePath.toJSON()),n}var Ro=class e extends ya{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1];super(r,[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type=`IcosahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},zo=class e extends Fr{constructor(e=[new I(0,-.5),new I(.5,0),new I(0,.5)],t=12,n=0,r=Math.PI*2){super(),this.type=`LatheGeometry`,this.parameters={points:e,segments:t,phiStart:n,phiLength:r},t=Math.floor(t),r=ft(r,0,Math.PI*2);let i=[],a=[],o=[],s=[],c=[],l=1/t,u=new L,d=new I,f=new L,p=new L,m=new L,h=0,g=0;for(let t=0;t<=e.length-1;t++)switch(t){case 0:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=+g,f.y=-h,f.z=g*0,m.copy(f),f.normalize(),s.push(f.x,f.y,f.z);break;case e.length-1:m.normalize(),s.push(m.x,m.y,m.z);break;default:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=+g,f.y=-h,f.z=g*0,p.copy(f),f.x+=m.x,f.y+=m.y,f.z+=m.z,f.normalize(),s.push(f.x,f.y,f.z),m.copy(p)}for(let i=0;i<=t;i++){let f=n+i*l*r,p=Math.sin(f),m=Math.cos(f);for(let n=0;n<=e.length-1;n++){u.x=e[n].x*p,u.y=e[n].y,u.z=e[n].x*m,a.push(u.x,u.y,u.z),d.x=i/t,d.y=n/(e.length-1),o.push(d.x,d.y);let r=s[3*n+0]*p,l=s[3*n+1],f=s[3*n+0]*m;c.push(r,l,f)}}for(let n=0;n<t;n++)for(let t=0;t<e.length-1;t++){let r=t+n*e.length,a=r,o=r+e.length,s=r+e.length+1,c=r+1;i.push(a,o,c),i.push(s,c,o)}this.setIndex(i),this.setAttribute(`position`,new B(a,3)),this.setAttribute(`uv`,new B(o,2)),this.setAttribute(`normal`,new B(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.points,t.segments,t.phiStart,t.phiLength)}},Bo=class e extends ya{constructor(e=1,t=0){super([1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2],e,t),this.type=`OctahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},Vo=class e extends Fr{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new B(p,3)),this.setAttribute(`normal`,new B(m,3)),this.setAttribute(`uv`,new B(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},Ho=class e extends Fr{constructor(e=.5,t=1,n=32,r=1,i=0,a=Math.PI*2){super(),this.type=`RingGeometry`,this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:r,thetaStart:i,thetaLength:a},n=Math.max(3,n),r=Math.max(1,r);let o=[],s=[],c=[],l=[],u=e,d=(t-e)/r,f=new L,p=new I;for(let e=0;e<=r;e++){for(let e=0;e<=n;e++){let r=i+e/n*a;f.x=u*Math.cos(r),f.y=u*Math.sin(r),s.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/t+1)/2,p.y=(f.y/t+1)/2,l.push(p.x,p.y)}u+=d}for(let e=0;e<r;e++){let t=e*(n+1);for(let e=0;e<n;e++){let r=e+t,i=r,a=r+n+1,s=r+n+2,c=r+1;o.push(i,a,c),o.push(a,s,c)}}this.setIndex(o),this.setAttribute(`position`,new B(s,3)),this.setAttribute(`normal`,new B(c,3)),this.setAttribute(`uv`,new B(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},Uo=class e extends Fr{constructor(e=new Xa([new I(0,.5),new I(-.5,-.5),new I(.5,-.5)]),t=12){super(),this.type=`ShapeGeometry`,this.parameters={shapes:e,curveSegments:t};let n=[],r=[],i=[],a=[],o=0,s=0;if(Array.isArray(e)===!1)c(e);else for(let t=0;t<e.length;t++)c(e[t]),this.addGroup(o,s,t),o+=s,s=0;this.setIndex(n),this.setAttribute(`position`,new B(r,3)),this.setAttribute(`normal`,new B(i,3)),this.setAttribute(`uv`,new B(a,2));function c(e){let o=r.length/3,c=e.extractPoints(t),l=c.shape,u=c.holes;Mo.isClockWise(l)===!1&&(l=l.reverse());for(let e=0,t=u.length;e<t;e++){let t=u[e];Mo.isClockWise(t)===!0&&(u[e]=t.reverse())}let d=Mo.triangulateShape(l,u);for(let e=0,t=u.length;e<t;e++){let t=u[e];l=l.concat(t)}for(let e=0,t=l.length;e<t;e++){let t=l[e];r.push(t.x,t.y,0),i.push(0,0,1),a.push(t.x,t.y)}for(let e=0,t=d.length;e<t;e++){let t=d[e],r=t[0]+o,i=t[1]+o,a=t[2]+o;n.push(r,i,a),s+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return Wo(this.parameters.shapes,e)}static fromJSON(t,n){let r=[];for(let e=0,i=t.shapes.length;e<i;e++){let i=n[t.shapes[e]];r.push(i)}return new e(r,t.curveSegments)}};function Wo(e,t){if(t.shapes=[],Array.isArray(e))for(let n=0,r=e.length;n<r;n++){let r=e[n];t.shapes.push(r.uuid)}else t.shapes.push(e.uuid);return t}var Go=class e extends Fr{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new L,d=new L,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new B(p,3)),this.setAttribute(`normal`,new B(m,3)),this.setAttribute(`uv`,new B(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},Ko=class e extends Fr{constructor(e=1,t=.4,n=12,r=48,i=Math.PI*2,a=0,o=Math.PI*2){super(),this.type=`TorusGeometry`,this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:i,thetaStart:a,thetaLength:o},n=Math.floor(n),r=Math.floor(r);let s=[],c=[],l=[],u=[],d=new L,f=new L,p=new L;for(let s=0;s<=n;s++){let m=a+s/n*o;for(let a=0;a<=r;a++){let o=a/r*i;f.x=(e+t*Math.cos(m))*Math.cos(o),f.y=(e+t*Math.cos(m))*Math.sin(o),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),d.x=e*Math.cos(o),d.y=e*Math.sin(o),p.subVectors(f,d).normalize(),l.push(p.x,p.y,p.z),u.push(a/r),u.push(s/n)}}for(let e=1;e<=n;e++)for(let t=1;t<=r;t++){let n=(r+1)*e+t-1,i=(r+1)*(e-1)+t-1,a=(r+1)*(e-1)+t,o=(r+1)*e+t;s.push(n,i,o),s.push(i,a,o)}this.setIndex(s),this.setAttribute(`position`,new B(c,3)),this.setAttribute(`normal`,new B(l,3)),this.setAttribute(`uv`,new B(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}},qo=class e extends Fr{constructor(e=new Ga(new L(-1,-1,0),new L(-1,1,0),new L(1,1,0)),t=64,n=1,r=8,i=!1){super(),this.type=`TubeGeometry`,this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:r,closed:i};let a=e.computeFrenetFrames(t,i);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new L,s=new L,c=new I,l=new L,u=[],d=[],f=[],p=[];m(),this.setIndex(p),this.setAttribute(`position`,new B(u,3)),this.setAttribute(`normal`,new B(d,3)),this.setAttribute(`uv`,new B(f,2));function m(){for(let e=0;e<t;e++)h(e);h(i===!1?t:0),_(),g()}function h(i){l=e.getPointAt(i/t,l);let c=a.normals[i],f=a.binormals[i];for(let e=0;e<=r;e++){let t=e/r*Math.PI*2,i=Math.sin(t),a=-Math.cos(t);s.x=a*c.x+i*f.x,s.y=a*c.y+i*f.y,s.z=a*c.z+i*f.z,s.normalize(),d.push(s.x,s.y,s.z),o.x=l.x+n*s.x,o.y=l.y+n*s.y,o.z=l.z+n*s.z,u.push(o.x,o.y,o.z)}}function g(){for(let e=1;e<=t;e++)for(let t=1;t<=r;t++){let n=(r+1)*(e-1)+(t-1),i=(r+1)*e+(t-1),a=(r+1)*e+t,o=(r+1)*(e-1)+t;p.push(n,i,o),p.push(i,a,o)}}function _(){for(let e=0;e<=t;e++)for(let n=0;n<=r;n++)c.x=e/t,c.y=n/r,f.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(t){return new e(new qa[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function Jo(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(Xo(i))i.isRenderTargetTexture?(tt(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(Xo(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function Yo(e){let t={};for(let n=0;n<e.length;n++){let r=Jo(e[n]);for(let e in r)t[e]=r[e]}return t}function Xo(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function Zo(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function Qo(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Ut.workingColorSpace}var $o={clone:Jo,merge:Yo},es=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ts=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ns=class extends Gr{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=es,this.fragmentShader=ts,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Jo(e.uniforms),this.uniformsGroups=Zo(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new z().setHex(r.value);break;case`v2`:this.uniforms[n].value=new I().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new L().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new en().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new Rt().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new on().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},rs=class extends ns{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},is=class extends Gr{constructor(e){super(),this.isMeshToonMaterial=!0,this.defines={TOON:``},this.type=`MeshToonMaterial`,this.color=new z(0xffffff),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new z(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new I(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.gradientMap=e.gradientMap,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},as=class extends Gr{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type=`MeshLambertMaterial`,this.color=new z(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new z(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new I(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new gn,this.combine=0,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},os=class extends Gr{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=ze,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},ss=class extends Gr{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function cs(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function ls(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var us=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],i=t[n-1],i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},ds=class extends us{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Le,endingEnd:Le}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case Re:i=e,o=2*t-n;break;case F:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case Re:a=e,s=2*n-t;break;case F:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},fs=class extends us{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},ps=class extends us{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},ms=class extends us{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=_s(n,t,g,y,r);i[p]=hs(x,o,_,b,m)}return i}};function hs(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function gs(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function _s(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=hs(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=gs(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var vs=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=cs(t,this.TimeBufferType),this.values=cs(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:cs(e.times,Array),values:cs(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),ls(e.settings)&&(n.settings={inTangents:cs(e.settings.inTangents,Array),outTangents:cs(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new ps(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new fs(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new ds(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new ms(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Pe:t=this.InterpolantFactoryMethodDiscrete;break;case Fe:t=this.InterpolantFactoryMethodLinear;break;case P:t=this.InterpolantFactoryMethodSmooth;break;case Ie:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return tt(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Pe;case this.InterpolantFactoryMethodLinear:return Fe;case this.InterpolantFactoryMethodSmooth:return P;case this.InterpolantFactoryMethodBezier:return Ie}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;ls(this.settings)&&(ys(this.settings.inTangents,e),ys(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;ls(this.settings)&&(bs(this.settings.inTangents,e),bs(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(nt(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(nt(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){nt(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){nt(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&Ye(r))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){nt(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===P,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,ls(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function ys(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function bs(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}vs.prototype.ValueTypeName=``,vs.prototype.TimeBufferType=Float32Array,vs.prototype.ValueBufferType=Float32Array,vs.prototype.DefaultInterpolation=Fe;var xs=class extends vs{constructor(e,t,n){super(e,t,n)}};xs.prototype.ValueTypeName=`bool`,xs.prototype.ValueBufferType=Array,xs.prototype.DefaultInterpolation=Pe,xs.prototype.InterpolantFactoryMethodLinear=void 0,xs.prototype.InterpolantFactoryMethodSmooth=void 0;var Ss=class extends vs{constructor(e,t,n,r){super(e,t,n,r)}};Ss.prototype.ValueTypeName=`color`;var Cs=class extends vs{constructor(e,t,n,r){super(e,t,n,r)}};Cs.prototype.ValueTypeName=`number`;var ws=class extends us{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)Ft.slerpFlat(i,0,a,c-o,a,c,s);return i}},Ts=class extends vs{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new ws(this.times,this.values,this.getValueSize(),e)}};Ts.prototype.ValueTypeName=`quaternion`,Ts.prototype.InterpolantFactoryMethodSmooth=void 0;var Es=class extends vs{constructor(e,t,n){super(e,t,n)}};Es.prototype.ValueTypeName=`string`,Es.prototype.ValueBufferType=Array,Es.prototype.DefaultInterpolation=Pe,Es.prototype.InterpolantFactoryMethodLinear=void 0,Es.prototype.InterpolantFactoryMethodSmooth=void 0;var Ds=class extends vs{constructor(e,t,n,r){super(e,t,n,r)}};Ds.prototype.ValueTypeName=`vector`;var Os=class extends Nn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new z(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},ks=class extends Os{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type=`HemisphereLight`,this.position.copy(Nn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new z(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},As=new on,js=new L,Ms=new L,Ns=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new I(512,512),this.mapType=l,this.map=null,this.mapPass=null,this.matrix=new on,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Bi,this._frameExtents=new I(1,1),this._viewportCount=1,this._viewports=[new en(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;js.setFromMatrixPosition(e.matrixWorld),t.position.copy(js),Ms.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Ms),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){As.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(As,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(As)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Ps=new L,Fs=new Ft,Is=new L,Ls=class extends Nn{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new on,this.projectionMatrix=new on,this.projectionMatrixInverse=new on,this.coordinateSystem=qe,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Ps,Fs,Is),Is.x===1&&Is.y===1&&Is.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ps,Fs,Is.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(Ps,Fs,Is),Is.x===1&&Is.y===1&&Is.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ps,Fs,Is.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Rs=new L,zs=new I,Bs=new I,Vs=class extends Ls{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=ut*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(lt*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ut*2*Math.atan(Math.tan(lt*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Rs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Rs.x,Rs.y).multiplyScalar(-e/Rs.z),Rs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Rs.x,Rs.y).multiplyScalar(-e/Rs.z)}getViewSize(e,t){return this.getViewBounds(e,zs,Bs),t.subVectors(Bs,zs)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(lt*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Hs=class extends Ls{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Us=class extends Ns{constructor(){super(new Hs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ws=class extends Os{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(Nn.DEFAULT_UP),this.updateMatrix(),this.target=new Nn,this.shadow=new Us}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},Gs=-90,Ks=1,qs=class extends Nn{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Vs(Gs,Ks,e,t);r.layers=this.layers,this.add(r);let i=new Vs(Gs,Ks,e,t);i.layers=this.layers,this.add(i);let a=new Vs(Gs,Ks,e,t);a.layers=this.layers,this.add(a);let o=new Vs(Gs,Ks,e,t);o.layers=this.layers,this.add(o);let s=new Vs(Gs,Ks,e,t);s.layers=this.layers,this.add(s);let c=new Vs(Gs,Ks,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Js=class extends Vs{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},Ys=`\\[\\]\\.:\\/`,Xs=RegExp(`[\\[\\]\\.:\\/]`,`g`),Zs=`[^\\[\\]\\.:\\/]`,Qs=`[^`+Ys.replace(`\\.`,``)+`]`,$s=`((?:WC+[\\/:])*)`.replace(`WC`,Zs),ec=`(WCOD+)?`.replace(`WCOD`,Qs),tc=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,Zs),nc=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,Zs),rc=RegExp(`^`+$s+ec+tc+nc+`$`),ic=[`material`,`materials`,`bones`,`map`],ac=class{constructor(e,t,n){let r=n||oc.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},oc=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(Xs,``)}static parseTrackName(e){let t=rc.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);ic.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){tt(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){nt(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){nt(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){nt(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){nt(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){nt(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){nt(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){nt(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){nt(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){nt(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){nt(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};oc.Composite=ac,oc.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},oc.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},oc.prototype.GetterByBindingType=[oc.prototype._getValue_direct,oc.prototype._getValue_array,oc.prototype._getValue_arrayElement,oc.prototype._getValue_toArray],oc.prototype.SetterByBindingTypeAndVersioning=[[oc.prototype._setValue_direct,oc.prototype._setValue_direct_setNeedsUpdate,oc.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[oc.prototype._setValue_array,oc.prototype._setValue_array_setNeedsUpdate,oc.prototype._setValue_array_setMatrixWorldNeedsUpdate],[oc.prototype._setValue_arrayElement,oc.prototype._setValue_arrayElement_setNeedsUpdate,oc.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[oc.prototype._setValue_fromArray,oc.prototype._setValue_fromArray_setNeedsUpdate,oc.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var sc=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1,tt(`Clock: This module has been deprecated. Please use THREE.Timer instead.`)}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=performance.now();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}};(class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}});function cc(e,t,n,r){let i=lc(r);switch(n){case S:return e*t;case D:case O:return e*t/i.components*i.byteLength;case k:case A:return e*t*2/i.components*i.byteLength;case C:return e*t*3/i.components*i.byteLength;case w:case ee:return e*t*4/i.components*i.byteLength;case j:case te:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case M:case ne:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case re:case ae:return Math.max(e,16)*Math.max(t,8)/4;case N:case ie:return Math.max(e,8)*Math.max(t,8)/2;case oe:case se:case le:case ue:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case ce:case de:case fe:case pe:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case me:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case he:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case ge:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case _e:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case ve:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case ye:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case be:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case xe:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case Se:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case Ce:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case we:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case Te:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case Ee:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case De:case Oe:case ke:return Math.ceil(e/4)*Math.ceil(t/4)*16;case Ae:case je:return Math.ceil(e/4)*Math.ceil(t/4)*8;case Me:case Ne:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function lc(e){switch(e){case l:case u:return{byteLength:1,components:1};case f:case d:case g:return{byteLength:2,components:1};case _:case v:return{byteLength:2,components:4};case m:case p:case h:return{byteLength:4,components:1};case b:case x:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`187`}})),typeof window<`u`&&(window.__THREE__?tt(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`187`);function uc(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function dc(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer();e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback();let s;if(r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=t.isFloat16BufferAttribute?e.HALF_FLOAT:e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let i=n.array,a=n.updateRanges;if(e.bindBuffer(r,t),a.length===0)e.bufferSubData(r,0,i);else{a.sort((e,t)=>e.start-t.start);let t=0;for(let e=1;e<a.length;e++){let n=a[t],r=a[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,a[t]=r)}a.length=t+1;for(let t=0,n=a.length;t<n;t++){let n=a[t];e.bufferSubData(r,n.start*i.BYTES_PER_ELEMENT,i,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}function i(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)}function a(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))}function o(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}return{get:i,remove:a,update:o}}var fc={alphahash_fragment:`#ifdef USE_ALPHAHASH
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
}`},H={common:{diffuse:{value:new z(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new Rt},alphaMap:{value:null},alphaMapTransform:{value:new Rt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Rt}},envmap:{envMap:{value:null},envMapRotation:{value:new Rt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Rt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Rt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Rt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Rt},normalScale:{value:new I(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Rt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Rt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Rt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Rt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new z(0xffffff)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new z(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Rt},alphaTest:{value:0},uvTransform:{value:new Rt}},sprite:{diffuse:{value:new z(0xffffff)},opacity:{value:1},center:{value:new I(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Rt},alphaMap:{value:null},alphaMapTransform:{value:new Rt},alphaTest:{value:0}}},pc={basic:{uniforms:Yo([H.common,H.specularmap,H.envmap,H.aomap,H.lightmap,H.fog]),vertexShader:fc.meshbasic_vert,fragmentShader:fc.meshbasic_frag},lambert:{uniforms:Yo([H.common,H.specularmap,H.envmap,H.aomap,H.lightmap,H.emissivemap,H.bumpmap,H.normalmap,H.displacementmap,H.fog,H.lights,{emissive:{value:new z(0)},envMapIntensity:{value:1}}]),vertexShader:fc.meshlambert_vert,fragmentShader:fc.meshlambert_frag},phong:{uniforms:Yo([H.common,H.specularmap,H.envmap,H.aomap,H.lightmap,H.emissivemap,H.bumpmap,H.normalmap,H.displacementmap,H.fog,H.lights,{emissive:{value:new z(0)},specular:{value:new z(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:fc.meshphong_vert,fragmentShader:fc.meshphong_frag},standard:{uniforms:Yo([H.common,H.envmap,H.aomap,H.lightmap,H.emissivemap,H.bumpmap,H.normalmap,H.displacementmap,H.roughnessmap,H.metalnessmap,H.fog,H.lights,{emissive:{value:new z(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:fc.meshphysical_vert,fragmentShader:fc.meshphysical_frag},toon:{uniforms:Yo([H.common,H.aomap,H.lightmap,H.emissivemap,H.bumpmap,H.normalmap,H.displacementmap,H.gradientmap,H.fog,H.lights,{emissive:{value:new z(0)}}]),vertexShader:fc.meshtoon_vert,fragmentShader:fc.meshtoon_frag},matcap:{uniforms:Yo([H.common,H.bumpmap,H.normalmap,H.displacementmap,H.fog,{matcap:{value:null}}]),vertexShader:fc.meshmatcap_vert,fragmentShader:fc.meshmatcap_frag},points:{uniforms:Yo([H.points,H.fog]),vertexShader:fc.points_vert,fragmentShader:fc.points_frag},dashed:{uniforms:Yo([H.common,H.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:fc.linedashed_vert,fragmentShader:fc.linedashed_frag},depth:{uniforms:Yo([H.common,H.displacementmap]),vertexShader:fc.depth_vert,fragmentShader:fc.depth_frag},normal:{uniforms:Yo([H.common,H.bumpmap,H.normalmap,H.displacementmap,{opacity:{value:1}}]),vertexShader:fc.meshnormal_vert,fragmentShader:fc.meshnormal_frag},sprite:{uniforms:Yo([H.sprite,H.fog]),vertexShader:fc.sprite_vert,fragmentShader:fc.sprite_frag},background:{uniforms:{uvTransform:{value:new Rt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:fc.background_vert,fragmentShader:fc.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Rt}},vertexShader:fc.backgroundCube_vert,fragmentShader:fc.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:fc.cube_vert,fragmentShader:fc.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:fc.equirect_vert,fragmentShader:fc.equirect_frag},distance:{uniforms:Yo([H.common,H.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:fc.distance_vert,fragmentShader:fc.distance_frag},shadow:{uniforms:Yo([H.lights,H.fog,{color:{value:new z(0)},opacity:{value:1}}]),vertexShader:fc.shadow_vert,fragmentShader:fc.shadow_frag}};pc.physical={uniforms:Yo([pc.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Rt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Rt},clearcoatNormalScale:{value:new I(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Rt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Rt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Rt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Rt},sheen:{value:0},sheenColor:{value:new z(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Rt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Rt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Rt},transmissionSamplerSize:{value:new I},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Rt},attenuationDistance:{value:0},attenuationColor:{value:new z(0)},specularColor:{value:new z(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Rt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Rt},anisotropyVector:{value:new I},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Rt}}]),vertexShader:fc.meshphysical_vert,fragmentShader:fc.meshphysical_frag};var mc={r:0,b:0,g:0},hc=new on,gc=new Rt;gc.set(-1,0,0,0,1,0,0,0,1);function _c(e,t,n,r,i,a){let o=new z(0),s=i===!0?0:1,c,l,u=null,d=0,f=null;function p(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=e.backgroundBlurriness>0;n=t.get(n,r)}return n}function m(t){let r=!1,i=p(t);i===null?g(o,s):i&&i.isColor&&(g(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function h(t,n){let i=p(n);i&&i.isCubeTexture?(l===void 0&&(l=new V(new ma(1,1,1),new ns({name:`BackgroundCubeMaterial`,uniforms:Jo(pc.backgroundCube.uniforms),vertexShader:pc.backgroundCube.vertexShader,fragmentShader:pc.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(hc.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(gc),l.material.toneMapped=Ut.getTransfer(i.colorSpace)!==Ue,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new V(new Vo(2,2),new ns({name:`BackgroundMaterial`,uniforms:Jo(pc.background.uniforms),vertexShader:pc.background.vertexShader,fragmentShader:pc.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=Ut.getTransfer(i.colorSpace)!==Ue,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))}function g(t,r){t.getRGB(mc,Qo(e)),n.buffers.color.setClear(mc.r,mc.g,mc.b,r,a)}function _(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,g(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,g(o,s)},render:m,addToRenderList:h,dispose:_}}function vc(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=f(null),a=i,o=!1;function s(n,r,i,s,c){let u=!1,f=d(n,s,i,r);a!==f&&(a=f,l(a.object)),u=p(n,s,i,c),u&&m(n,s,i,c),c!==null&&t.update(c,e.ELEMENT_ARRAY_BUFFER),(u||o)&&(o=!1,b(n,r,i,s),c!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(c).buffer))}function c(){return e.createVertexArray()}function l(t){return e.bindVertexArray(t)}function u(t){return e.deleteVertexArray(t)}function d(e,t,n,i){let a=i.wireframe===!0,o=r[t.id];o===void 0&&(o={},r[t.id]=o);let s=e.isInstancedMesh===!0?e.id:0,l=o[s];l===void 0&&(l={},o[s]=l);let u=l[n.id];u===void 0&&(u={},l[n.id]=u);let d=u[a];return d===void 0&&(d=f(c()),u[a]=d),d}function f(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function p(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function m(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function h(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function g(e){_(e,0)}function _(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function v(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function y(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function b(n,r,i,a){h();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,p=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}v()}function x(){T();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e]}}function S(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e.id]}function C(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)u(i[e].object),delete i[e];delete r[e.id]}}}function w(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)u(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}}function T(){E(),o=!0,a!==i&&(a=i,l(a.object))}function E(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:s,reset:T,resetDefaultState:E,dispose:x,releaseStatesOfGeometry:S,releaseStatesOfObject:w,releaseStatesOfProgram:C,initAttributes:h,enableAttribute:g,disableUnusedAttributes:v}}function yc(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function bc(e,t,n,r){let i;function a(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)}function s(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))}function c(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let l=n.precision===void 0?`highp`:n.precision,u=c(l);u!==l&&(tt(`WebGLRenderer:`,l,`not supported, using`,u,`instead.`),l=u);let d=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),f=n.logarithmicDepthBuffer===!0&&d===!1;n.reversedDepthBuffer===!0&&d===!1&&tt(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&d===!0&&tt(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let p=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),m=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),h=e.getParameter(e.MAX_TEXTURE_SIZE),g=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),_=e.getParameter(e.MAX_VERTEX_ATTRIBS),v=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),y=e.getParameter(e.MAX_VARYING_VECTORS),b=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),x=e.getParameter(e.MAX_SAMPLES),S=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:s,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:m,maxTextureSize:h,maxCubemapSize:g,maxAttributes:_,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:b,maxSamples:x,samples:S}}function xc(e){let t=this,n=null,r=0,i=!1,a=!1,o=new Ur,s=new Rt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,u(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=u(e,t,0)},this.setState=function(t,o,s){let d=t.clippingPlanes,f=t.clipIntersection,p=t.clipShadows,m=e.get(t);if(!i||d===null||d.length===0||a&&!p)a?u(null):l();else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=u(d,o,t,s);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(){c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0}function u(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var Sc=class extends nn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new la(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new ma(5,5,5),i=new ns({name:`CubemapFromEquirect`,uniforms:Jo(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new V(r,i),s=t.minFilter;return t.minFilter===1008&&(t.minFilter=o),new qs(1,10,this).update(e,a),t.minFilter=s,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},Cc=256,wc=3,Tc=20,Ec=256,Dc=16,Oc=3,kc=new L,Ac=new z,jc=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new qs(1,10,null),this._boxMesh=new V(new ma(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=kc}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(Ac));let h=new qs(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Rc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Lc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Cc,kt(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?Cc:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Mc(e,!1,!1),n=Math.log2(e)-wc;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Mc(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=Rc()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Lc()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Pc(),this._integrationMaterial=Fc());let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/Dc);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-Oc)a.roughness.value=s,this._renderCube(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(Ec*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._renderCube(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Ic());let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._renderCube(e,0,n),r.envMap.value=e.texture,this._renderCube(i,0,n)}};function Mc(e,t,n){return new Sc(e,{minFilter:c,generateMipmaps:t,type:g,colorSpace:Ve,depthBuffer:n})}function Nc(e,t,n){return new ns({name:e,uniforms:t,vertexShader:fc.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function Pc(){return Nc(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Ec}u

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
	`)}function Fc(){return Nc(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Dc}},`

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
	`)}function Ic(){return Nc(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Tc}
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
	`)}function Lc(){return Nc(`PMREMEquirectangularToCubemap`,{envMap:{value:null}},`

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
	`)}function Rc(){return Nc(`PMREMCubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function zc(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t=!1){return e==null?null:t?o(e):a(e)}function a(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return s(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let i=new Sc(r.height);return i.fromEquirectangularTexture(e,n),t.set(n,i),n.addEventListener(`dispose`,l),s(i.texture,n.mapping)}return null}}}return n}function o(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,o=i===301||i===302;if(a||o){let i=n.get(t),s=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==s)return r===null&&(r=new jc(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let s=t.image;return a&&s&&s.height>0||o&&s&&c(s)?(r===null&&(r=new jc(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,u),i.texture):null}}}return t}function s(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function c(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function l(e){let n=e.target;n.removeEventListener(`dispose`,l);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function u(e){let t=e.target;t.removeEventListener(`dispose`,u);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}function d(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}return{get:i,dispose:d}}function Bc(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&rt(`WebGLRenderer: `+e+` extension not supported.`),t}}}function Vc(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t}function u(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)}function d(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.array.length/3-1:n.array.length,s=new(r.count>=65535?Cr:Sr)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}function f(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&d(e)}else d(e);return a.get(e)}function p(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}return{get:l,update:u,getWireframeAttribute:f,dispose:p}}function Hc(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function Uc(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function r(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:nt(`WebGLInfo: Unknown draw mode:`,r)}}function i(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:i,update:r}}function Wc(e,t,n){let r=new WeakMap,i=new en;function a(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let g=new Float32Array(p*m*4*u),_=new rn(g,p,m,u);_.type=h,_.needsUpdate=!0;let v=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*v;e===!0&&(i.fromBufferAttribute(r,t),g[d+s+0]=i.x,g[d+s+1]=i.y,g[d+s+2]=i.z,g[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),g[d+s+4]=i.x,g[d+s+5]=i.y,g[d+s+6]=i.z,g[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),g[d+s+8]=i.x,g[d+s+9]=i.y,g[d+s+10]=i.z,g[d+s+11]=u.itemSize===4?i.w:1)}}d={count:u,texture:_,size:new I(p,m)},r.set(o,d);function y(){_.dispose(),r.delete(o),o.removeEventListener(`dispose`,y)}o.addEventListener(`dispose`,y)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}return{update:a}}function Gc(e,t,n,r,i){let a=new WeakMap;function o(r){let o=i.render.frame,s=r.geometry,l=t.get(r,s);if(a.get(l)!==o&&(t.update(l),a.set(l,o)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,c)===!1&&r.addEventListener(`dispose`,c),a.get(r)!==o&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,o))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==o&&(e.update(),a.set(e,o))}return l}function s(){a=new WeakMap}function c(e){let t=e.target;t.removeEventListener(`dispose`,c),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:o,dispose:s}}var Kc={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function qc(e,t,n,r,i,a){let o=new nn(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new Fr;u.setAttribute(`position`,new B([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new B([0,2,0,0,2,0],2));let d=new rs({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new V(u,d),p=new Hs(-1,1,1,-1,0,1),m=null,h=null,_=!1,v,b=null,x=[],S=!1;this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<x.length;n++){let r=x[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){x=e,S=x.length>0&&x[0].isRenderPass===!0;let t=o.width,n=o.height;x.length>0&&s===null&&(s=new nn(t,n,{type:g,depthBuffer:!1,stencilBuffer:!1}),c=new nn(t,n,{type:g,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&x.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new da(t,n),a===!0&&(l.format=E,l.type=y)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<x.length;e++){let i=x[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(_||e.toneMapping===0&&x.length===0)return!1;if(b=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return S===!1&&e.setRenderTarget(o),v=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return S},this.end=function(e,t){e.toneMapping=v,_=!0;let n=o,r=s;for(let i=0;i<x.length;i++){let a=x[i];a.enabled!==!1&&(a.render(e,r,n,t),a.needsSwap!==!1&&(n=r,r=r===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},Ut.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=Kc[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=n.texture,e.setRenderTarget(b),e.render(f,p),b=null,_=!1},this.isCompositing=function(){return _},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),u.dispose(),d.dispose()}}var Jc=new $t,Yc=new da(1,1),Xc=new fa(1),Zc=new rn,Qc=new an,$c=new la,el=[],tl=[],nl=new Float32Array(16),rl=new Float32Array(9),il=new Float32Array(4);function al(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=el[i];if(a===void 0&&(a=new Float32Array(i),el[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function ol(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function sl(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function cl(e,t){let n=tl[t];n===void 0&&(n=new Int32Array(t),tl[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function ll(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function ul(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(ol(n,t))return;e.uniform2fv(this.addr,t),sl(n,t)}}function dl(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(ol(n,t))return;e.uniform3fv(this.addr,t),sl(n,t)}}function fl(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(ol(n,t))return;e.uniform4fv(this.addr,t),sl(n,t)}}function pl(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(ol(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),sl(n,t)}else{if(ol(n,r))return;il.set(r),e.uniformMatrix2fv(this.addr,!1,il),sl(n,r)}}function ml(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(ol(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),sl(n,t)}else{if(ol(n,r))return;rl.set(r),e.uniformMatrix3fv(this.addr,!1,rl),sl(n,r)}}function hl(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(ol(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),sl(n,t)}else{if(ol(n,r))return;nl.set(r),e.uniformMatrix4fv(this.addr,!1,nl),sl(n,r)}}function gl(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function _l(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(ol(n,t))return;e.uniform2iv(this.addr,t),sl(n,t)}}function vl(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(ol(n,t))return;e.uniform3iv(this.addr,t),sl(n,t)}}function yl(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(ol(n,t))return;e.uniform4iv(this.addr,t),sl(n,t)}}function bl(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function xl(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(ol(n,t))return;e.uniform2uiv(this.addr,t),sl(n,t)}}function Sl(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(ol(n,t))return;e.uniform3uiv(this.addr,t),sl(n,t)}}function Cl(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(ol(n,t))return;e.uniform4uiv(this.addr,t),sl(n,t)}}function wl(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function Tl(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;a=this.type===e.SAMPLER_2D_SHADOW?wl(Yc):Jc,n.setTexture2D(t||a,i)}function El(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||Qc,i)}function Dl(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;a=this.type===e.SAMPLER_CUBE_SHADOW?wl(Xc):$c,n.setTextureCube(t||a,i)}function Ol(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||Zc,i)}function kl(e){switch(e){case 5126:return ll;case 35664:return ul;case 35665:return dl;case 35666:return fl;case 35674:return pl;case 35675:return ml;case 35676:return hl;case 5124:case 35670:return gl;case 35667:case 35671:return _l;case 35668:case 35672:return vl;case 35669:case 35673:return yl;case 5125:return bl;case 36294:return xl;case 36295:return Sl;case 36296:return Cl;case 35678:case 36198:case 36298:case 36306:case 35682:return Tl;case 35679:case 36299:case 36307:return El;case 35680:case 36300:case 36308:case 36293:return Dl;case 36289:case 36303:case 36311:case 36292:return Ol}}function Al(e,t){e.uniform1fv(this.addr,t)}function jl(e,t){let n=al(t,this.size,2);e.uniform2fv(this.addr,n)}function Ml(e,t){let n=al(t,this.size,3);e.uniform3fv(this.addr,n)}function Nl(e,t){let n=al(t,this.size,4);e.uniform4fv(this.addr,n)}function Pl(e,t){let n=al(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function Fl(e,t){let n=al(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function Il(e,t){let n=al(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function Ll(e,t){e.uniform1iv(this.addr,t)}function Rl(e,t){e.uniform2iv(this.addr,t)}function zl(e,t){e.uniform3iv(this.addr,t)}function Bl(e,t){e.uniform4iv(this.addr,t)}function Vl(e,t){e.uniform1uiv(this.addr,t)}function Hl(e,t){e.uniform2uiv(this.addr,t)}function Ul(e,t){e.uniform3uiv(this.addr,t)}function Wl(e,t){e.uniform4uiv(this.addr,t)}function Gl(e,t,n){let r=this.cache,i=t.length,a=cl(n,i);ol(r,a)||(e.uniform1iv(this.addr,a),sl(r,a));let o;o=this.type===e.SAMPLER_2D_SHADOW?wl(Yc):Jc;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function Kl(e,t,n){let r=this.cache,i=t.length,a=cl(n,i);ol(r,a)||(e.uniform1iv(this.addr,a),sl(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||Qc,a[e])}function ql(e,t,n){let r=this.cache,i=t.length,a=cl(n,i);ol(r,a)||(e.uniform1iv(this.addr,a),sl(r,a));let o;o=this.type===e.SAMPLER_CUBE_SHADOW?wl(Xc):$c;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function Jl(e,t,n){let r=this.cache,i=t.length,a=cl(n,i);ol(r,a)||(e.uniform1iv(this.addr,a),sl(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||Zc,a[e])}function Yl(e){switch(e){case 5126:return Al;case 35664:return jl;case 35665:return Ml;case 35666:return Nl;case 35674:return Pl;case 35675:return Fl;case 35676:return Il;case 5124:case 35670:return Ll;case 35667:case 35671:return Rl;case 35668:case 35672:return zl;case 35669:case 35673:return Bl;case 5125:return Vl;case 36294:return Hl;case 36295:return Ul;case 36296:return Wl;case 35678:case 36198:case 36298:case 36306:case 35682:return Gl;case 35679:case 36299:case 36307:return Kl;case 35680:case 36300:case 36308:case 36293:return ql;case 36289:case 36303:case 36311:case 36292:return Jl}}var Xl=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=kl(t.type)}},Zl=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Yl(t.type)}},Ql=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},$l=/(\w+)(\])?(\[|\.)?/g;function eu(e,t){e.seq.push(t),e.map[t.id]=t}function tu(e,t,n){let r=e.name,i=r.length;for($l.lastIndex=0;;){let a=$l.exec(r),o=$l.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){eu(n,l===void 0?new Xl(s,e,t):new Zl(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new Ql(s),eu(n,e)),n=e}}}var nu=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);tu(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function ru(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var iu=37297,au=0;function ou(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var su=new Rt;function cu(e){Ut._getMatrix(su,Ut.workingColorSpace,e);let t=`mat3( ${su.elements.map(e=>e.toFixed(4))} )`;switch(Ut.getTransfer(e)){case He:return[t,`LinearTransferOETF`];case Ue:return[t,`sRGBTransferOETF`];default:return tt(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function lu(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+ou(e.getShaderSource(t),r)}return i}function uu(e,t){let n=cu(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}var du={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`};function fu(e,t){let n=du[t];return n===void 0?(tt(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 `+e+`( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 `+e+`( vec3 color ) { return `+n+`ToneMapping( color ); }`}var pu=new L;function mu(){return Ut.getLuminanceCoefficients(pu),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${pu.x.toFixed(4)}, ${pu.y.toFixed(4)}, ${pu.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)}function hu(e){return[e.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,e.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(vu).join(`
`)}function gu(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function _u(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function vu(e){return e!==``}function yu(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function bu(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var xu=/^[ \t]*#include +<([\w\d./]+)>/gm;function Su(e){return e.replace(xu,Cu)}function Cu(e,t){let n=fc[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return Su(n)}var wu=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Tu(e){return e.replace(wu,Eu)}function Eu(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function Du(e){let t=`precision ${e.precision} float;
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
#define LOW_PRECISION`),t}var Ou={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`};function ku(e){return Ou[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}var Au={302:`ENVMAP_MODE_REFRACTION`};function ju(e){return e.envMap===!1?`ENVMAP_MODE_REFLECTION`:Au[e.envMapMode]||`ENVMAP_MODE_REFLECTION`}var Mu={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function Nu(e){return e.envMap===!1?`ENVMAP_BLENDING_NONE`:Mu[e.combine]||`ENVMAP_BLENDING_NONE`}function Pu(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=ku(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=ju(n),d=Nu(n),f=hu(n),p=gu(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?(h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(vu).join(`
`),h.length>0&&(h+=`
`),g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(vu).join(`
`),g.length>0&&(g+=`
`)):(h=[Du(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(vu).join(`
`),g=[Du(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:fc.tonemapping_pars_fragment,n.toneMapping===0?``:fu(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,fc.colorspace_pars_fragment,uu(`linearToOutputTexel`,n.outputColorSpace),mu(),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(vu).join(`
`)),o=Su(o),o=yu(o,n),o=bu(o,n),s=Su(s),s=yu(s,n),s=bu(s,n),o=Tu(o),s=Tu(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=ru(i,i.VERTEX_SHADER,v),x=ru(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=lu(i,b,`vertex`),n=lu(i,x,`fragment`);nt(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):tt(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new nu(i,m),w=_u(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,iu)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=au++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var Fu=0,Iu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Lu(e),t.set(e,n)),n}},Lu=class{constructor(e){this.id=Fu++,this.code=e,this.usedTimes=0}};function Ru(e){return e===1030||e===37490||e===36285}function zu(e,t,n,r,i,a){let o=new _n,s=new Iu,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}function m(i,o,l,u,m,h){let g=u.fog,_=m.geometry,v=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,b=t.get(i.envMap||v,y),x=f[i.type],S=r.precision;i.precision!==null&&(S=r.getMaxPrecision(i.precision),S!==i.precision&&tt(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,S,`instead.`));let C=_.morphAttributes.position||_.morphAttributes.normal||_.morphAttributes.color,w=C===void 0?0:C.length,T=0;_.morphAttributes.position!==void 0&&(T=1),_.morphAttributes.normal!==void 0&&(T=2),_.morphAttributes.color!==void 0&&(T=3);let E,D,O,k;if(x){let e=pc[x];E=e.vertexShader,D=e.fragmentShader}else{E=i.vertexShader,D=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),O=e.id,k=t.id}let A=e.getRenderTarget(),ee=e.state.buffers.depth.getReversed(),j=m.isInstancedMesh===!0,te=m.isBatchedMesh===!0,M=!!i.map,ne=!!i.matcap,N=!!b,re=N&&b.isPMREMTexture===!0,ie=!!i.aoMap,ae=!!i.lightMap,oe=!!i.bumpMap&&i.wireframe===!1,se=!!i.normalMap,ce=!!i.displacementMap,le=!!i.emissiveMap,ue=!!i.metalnessMap,de=!!i.roughnessMap,fe=i.anisotropy>0,pe=i.clearcoat>0,me=i.diffuseRoughness>0,he=i.dispersion>0,ge=i.retroreflectivity>0,_e=i.iridescence>0,ve=i.sheen>0,ye=i.transmission>0,be=fe&&!!i.anisotropyMap,xe=pe&&!!i.clearcoatMap,Se=pe&&!!i.clearcoatNormalMap,Ce=pe&&!!i.clearcoatRoughnessMap,we=me&&!!i.diffuseRoughnessMap,Te=_e&&!!i.iridescenceMap,Ee=_e&&!!i.iridescenceThicknessMap,De=ve&&!!i.sheenColorMap,Oe=ve&&!!i.sheenRoughnessMap,ke=!!i.specularMap,Ae=!!i.specularColorMap,je=!!i.specularIntensityMap,Me=ye&&!!i.transmissionMap,Ne=ye&&!!i.thicknessMap,Pe=!!i.gradientMap,Fe=!!i.alphaMap,P=i.alphaTest>0,Ie=!!i.alphaHash,Le=!!i.extensions,Re=0;i.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(Re=e.toneMapping);let F=re?b.isCompressedCubeTexture?b.image[0].mipmaps:b.mipmaps:null,ze={shaderID:x,shaderType:i.type,shaderName:i.name,vertexShader:E,fragmentShader:D,defines:i.defines,customVertexShaderID:O,customFragmentShaderID:k,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:S,batching:te,batchingColor:te&&m._colorsTexture!==null,instancing:j,instancingColor:j&&m.instanceColor!==null,instancingMorph:j&&m.morphTexture!==null,outputColorSpace:A===null?e.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:Ut.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:M,matcap:ne,envMap:N,envMapMode:N&&b.mapping,envMapPMREM:re,envMapMaxLod:re?F.length-1:null,envMapSize:re?F[0].width:null,aoMap:ie,lightMap:ae,bumpMap:oe,normalMap:se,displacementMap:ce,emissiveMap:le,normalMapObjectSpace:se&&i.normalMapType===1,normalMapTangentSpace:se&&i.normalMapType===0,packedNormalMap:se&&i.normalMapType===0&&Ru(i.normalMap.format),metalnessMap:ue,roughnessMap:de,anisotropy:fe,anisotropyMap:be,clearcoat:pe,clearcoatMap:xe,clearcoatNormalMap:Se,clearcoatRoughnessMap:Ce,diffuseRoughness:me,diffuseRoughnessMap:we,dispersion:he,retroreflection:ge,iridescence:_e,iridescenceMap:Te,iridescenceThicknessMap:Ee,sheen:ve,sheenColorMap:De,sheenRoughnessMap:Oe,specularMap:ke,specularColorMap:Ae,specularIntensityMap:je,transmission:ye,transmissionMap:Me,thicknessMap:Ne,gradientMap:Pe,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:Fe,alphaTest:P,alphaHash:Ie,combine:i.combine,mapUv:M&&p(i.map.channel),aoMapUv:ie&&p(i.aoMap.channel),lightMapUv:ae&&p(i.lightMap.channel),bumpMapUv:oe&&p(i.bumpMap.channel),normalMapUv:se&&p(i.normalMap.channel),displacementMapUv:ce&&p(i.displacementMap.channel),emissiveMapUv:le&&p(i.emissiveMap.channel),metalnessMapUv:ue&&p(i.metalnessMap.channel),roughnessMapUv:de&&p(i.roughnessMap.channel),anisotropyMapUv:be&&p(i.anisotropyMap.channel),clearcoatMapUv:xe&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:Se&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ce&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:we&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:Te&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:Ee&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:De&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:Oe&&p(i.sheenRoughnessMap.channel),specularMapUv:ke&&p(i.specularMap.channel),specularColorMapUv:Ae&&p(i.specularColorMap.channel),specularIntensityMapUv:je&&p(i.specularIntensityMap.channel),transmissionMapUv:Me&&p(i.transmissionMap.channel),thicknessMapUv:Ne&&p(i.thicknessMap.channel),alphaMapUv:Fe&&p(i.alphaMap.channel),vertexTangents:!!_.attributes.tangent&&(se||fe),vertexNormals:!!_.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!_.attributes.color&&_.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!_.attributes.uv&&(M||Fe),fog:!!g,useFog:i.fog===!0,fogExp2:!!g&&g.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||_.attributes.normal===void 0&&se===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:ee,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:_.attributes.position!==void 0,morphTargets:_.morphAttributes.position!==void 0,morphNormals:_.morphAttributes.normal!==void 0,morphColors:_.morphAttributes.color!==void 0,morphTargetsCount:w,morphTextureStride:T,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbes:o.numLightProbes,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:Re,decodeVideoTexture:M&&i.map.isVideoTexture===!0&&Ut.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:le&&i.emissiveMap.isVideoTexture===!0&&Ut.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:Le&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(Le&&i.extensions.multiDraw===!0||te)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return ze.vertexUv1s=c.has(1),ze.vertexUv2s=c.has(2),ze.vertexUv3s=c.has(3),c.clear(),ze}function h(t){let n=[];if(t.shaderID?n.push(t.shaderID):(n.push(t.customVertexShaderID),n.push(t.customFragmentShaderID)),t.defines!==void 0)for(let e in t.defines)n.push(e),n.push(t.defines[e]);return t.isRawShaderMaterial===!1&&(g(n,t),_(n,t),n.push(e.outputColorSpace)),n.push(t.customProgramCacheKey),n.join()}function g(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapPMREM),e.push(t.envMapMaxLod),e.push(t.envMapSize),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.diffuseRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.numSunLights),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numSunLightShadows),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbes),e.push(t.numLightProbeGrids),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function _(e,t){o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.retroreflection&&o.enable(24),t.diffuseRoughness&&o.enable(25),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),e.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),t.hasPositionAttribute&&o.enable(23),e.push(o.mask)}function v(e){let t=f[e.type],n;if(t){let e=pc[t];n=$o.clone(e.uniforms)}else n=e.uniforms;return n}function y(t,n){let r=u.get(n);return r===void 0?(r=new Pu(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r}function b(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}}function x(e){s.remove(e)}function S(){s.dispose()}return{getParameters:m,getProgramCacheKey:h,getUniforms:v,acquireProgram:y,releaseProgram:b,releaseShaderCache:x,programs:l,dispose:S}}function Bu(){let e=new WeakMap;function t(t){return e.has(t)}function n(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n}function r(t){e.delete(t)}function i(t,n,r){e.get(t)[n]=r}function a(){e=new WeakMap}return{has:t,get:n,remove:r,update:i,dispose:a}}function Vu(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function Hu(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function Uu(){let e=[],t=0,n=[],r=[],i=[];function a(){t=0,n.length=0,r.length=0,i.length=0}function o(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function s(n,r,i,a,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:o(n),groupOrder:a,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=o(n),l.groupOrder=a,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}function c(e,t,a,o,c,l,u){u.reversedDepth===!0&&(c=-c);let d=s(e,t,a,o,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)}function l(e,t,a,o,c,l){let u=s(e,t,a,o,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)}function u(e,t){n.length>1&&n.sort(e||Vu),r.length>1&&r.sort(t||Hu),i.length>1&&i.sort(t||Hu)}function d(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}}return{opaque:n,transmissive:r,transparent:i,init:a,push:c,unshift:l,finish:d,sort:u}}function Wu(){let e=new WeakMap;function t(t,n){let r=e.get(t),i;return r===void 0?(i=new Uu,e.set(t,[i])):n>=r.length?(i=new Uu,r.push(i)):i=r[n],i}function n(){e=new WeakMap}return{get:t,dispose:n}}function Gu(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new L,color:new z};break;case`SpotLight`:n={position:new L,direction:new L,color:new z,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new L,color:new z,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new L,skyColor:new z,groundColor:new z};break;case`RectAreaLight`:n={color:new z,position:new L,halfWidth:new L,halfHeight:new L}}return e[t.id]=n,n}}}function Ku(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new I};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new I,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var qu=0;function Ju(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function Yu(e){let t=new Gu,n=Ku(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let e=0;e<9;e++)r.probe.push(new L);let i=new L,a=new on,o=new on;function s(i){let a=0,o=0,s=0;for(let e=0;e<9;e++)r.probe[e].set(0,0,0);let c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0,x=0;i.sort(Ju);for(let e=0,S=i.length;e<S;e++){let S=i[e],C=S.color,w=S.intensity,T=S.distance,E=null;if(S.shadow&&S.shadow.map&&(E=S.shadow.map.texture.format===1030?S.shadow.map.texture:S.shadow.map.depthTexture||S.shadow.map.texture),S.isAmbientLight)a+=C.r*w,o+=C.g*w,s+=C.b*w;else if(S.isLightProbe){for(let e=0;e<9;e++)r.probe[e].addScaledVector(S.sh.coefficients[e],w);x++}else if(S.isSunLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=E;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(S.isDirectionalLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=E,r.directionalShadowMatrix[d]=S.shadow.matrix,g++}r.directional[d]=e,d++}else if(S.isSpotLight){let e=t.get(S);e.position.setFromMatrixPosition(S.matrixWorld),e.color.copy(C).multiplyScalar(w),e.distance=T,e.coneCos=Math.cos(S.angle),e.penumbraCos=Math.cos(S.angle*(1-S.penumbra)),e.decay=S.decay,r.spot[p]=e;let i=S.shadow;if(S.map&&(r.spotLightMap[y]=S.map,y++,i.updateMatrices(S),S.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,S.castShadow){let e=n.get(S);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=E,v++}p++}else if(S.isRectAreaLight){let e=t.get(S);e.color.copy(C).multiplyScalar(w),e.halfWidth.set(S.width*.5,0,0),e.halfHeight.set(0,S.height*.5,0),r.rectArea[m]=e,m++}else if(S.isPointLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),e.distance=S.distance,e.decay=S.decay,S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=E,r.pointShadowMatrix[f]=S.shadow.matrix,_++}r.point[f]=e,f++}else if(S.isHemisphereLight){let e=t.get(S);e.skyColor.copy(S.color).multiplyScalar(w),e.groundColor.copy(S.groundColor).multiplyScalar(w),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=H.LTC_FLOAT_1,r.rectAreaLTC2=H.LTC_FLOAT_2):(r.rectAreaLTC1=H.LTC_HALF_1,r.rectAreaLTC2=H.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let S=r.hash;(S.sunLength!==c||S.directionalLength!==d||S.pointLength!==f||S.spotLength!==p||S.rectAreaLength!==m||S.hemiLength!==h||S.numSunShadows!==l||S.numDirectionalShadows!==g||S.numPointShadows!==_||S.numSpotShadows!==v||S.numSpotMaps!==y||S.numLightProbes!==x)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,r.numLightProbes=x,S.sunLength=c,S.directionalLength=d,S.pointLength=f,S.spotLength=p,S.rectAreaLength=m,S.hemiLength=h,S.numSunShadows=l,S.numDirectionalShadows=g,S.numPointShadows=_,S.numSpotShadows=v,S.numSpotMaps=y,S.numLightProbes=x,r.version=qu++)}function c(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}}return{setup:s,setupView:c,state:r}}function Xu(e){let t=new Yu(e),n=[],r=[],i=[];function a(e){u.camera=e,n.length=0,r.length=0,i.length=0}function o(e){e.isLightProbeGrid?i.push(e):n.push(e)}function s(e){r.push(e)}function c(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)}function l(e){t.setupView(n,e)}let u={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:u,setupLights:c,setupLightsView:l,pushLight:o,pushShadow:s}}function Zu(e){let t=new WeakMap;function n(n,r=0){let i=t.get(n),a;return i===void 0?(a=new Xu(e),t.set(n,[a])):r>=i.length?(a=new Xu(e),i.push(a)):a=i[r],a}function r(){t=new WeakMap}return{get:n,dispose:r}}var Qu=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,$u=`uniform sampler2D shadow_pass;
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
}`,ed=[new L(1,0,0),new L(-1,0,0),new L(0,1,0),new L(0,-1,0),new L(0,0,1),new L(0,0,-1)],td=[new L(0,-1,0),new L(0,-1,0),new L(0,0,1),new L(0,0,-1),new L(0,-1,0),new L(0,-1,0)],nd=new on,rd=new L,id=new L;function ad(e,t,n){let i=new Bi,a=new I,s=new I,c=new en,l=new os,u=new ss,d={},f=n.maxTextureSize,p={0:1,1:0,2:2},_=new ns({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new I},radius:{value:4}},vertexShader:Qu,fragmentShader:$u}),v=_.clone();v.defines.HORIZONTAL_PASS=1;let y=new Fr;y.setAttribute(`position`,new xr(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new V(y,_),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let S=this.type;this.render=function(t,n,l){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||t.length===0)return;this.type===2&&(tt(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let u=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),_=e.state;_.setBlending(0),_.buffers.depth.getReversed()===!0?_.buffers.color.setClear(0,0,0,0):_.buffers.color.setClear(1,1,1,1),_.buffers.depth.setTest(!0),_.setScissorTest(!1);let v=S!==this.type;v&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let u=0,d=t.length;u<d;u++){let d=t[u],p=d.shadow;if(p===void 0){tt(`WebGLShadowMap:`,d,`has no shadow.`);continue}if(p.autoUpdate===!1&&p.needsUpdate===!1)continue;a.copy(p.mapSize);let y=p.getFrameExtents();a.multiply(y),s.copy(p.mapSize),(a.x>f||a.y>f)&&(a.x>f&&(s.x=Math.floor(f/y.x),a.x=s.x*y.x,p.mapSize.x=s.x),a.y>f&&(s.y=Math.floor(f/y.y),a.y=s.y*y.y,p.mapSize.y=s.y));let b=e.state.buffers.depth.getReversed();if(p.camera._reversedDepth=b,p.map===null||v===!0){if(p.map!==null&&(p.map.depthTexture!==null&&(p.map.depthTexture.dispose(),p.map.depthTexture=null),p.map.dispose()),this.type===3){if(d.isPointLight){tt(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}p.map=new nn(a.x,a.y,{format:k,type:g,minFilter:o,magFilter:o,generateMipmaps:!1}),p.map.texture.name=d.name+`.shadowMap`,p.map.depthTexture=new da(a.x,a.y,h),p.map.depthTexture.name=d.name+`.shadowMapDepth`,p.map.depthTexture.format=T,p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=r,p.map.depthTexture.magFilter=r}else d.isPointLight?(p.map=new Sc(a.x),p.map.depthTexture=new fa(a.x,m)):(p.map=new nn(a.x,a.y),p.map.depthTexture=new da(a.x,a.y,m)),p.map.depthTexture.name=d.name+`.shadowMap`,p.map.depthTexture.format=T,this.type===1?(p.map.depthTexture.compareFunction=b?518:515,p.map.depthTexture.minFilter=o,p.map.depthTexture.magFilter=o):(p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=r,p.map.depthTexture.magFilter=r);p.camera.updateProjectionMatrix()}p.map.isWebGLCubeRenderTarget!==!0&&(p.map.width!==a.x||p.map.height!==a.y)&&p.map.setSize(a.x,a.y);let x=p.map.isWebGLCubeRenderTarget?6:p.getViewportCount();d.isPointLight!==!0&&p.updateMatrices(d,l);let S=p.camera.layers.mask&0xfffffffe?p.camera.layers:l.layers;for(let t=0;t<x;t++){let r=p.getCamera(t);if(d.isPointLight){let e=p.camera,n=p.matrix,r=d.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),rd.setFromMatrixPosition(d.matrixWorld),e.position.copy(rd),id.copy(e.position),id.add(ed[t]),e.up.copy(td[t]),e.lookAt(id),e.updateMatrixWorld(),n.makeTranslation(-rd.x,-rd.y,-rd.z),nd.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),p._frustum.setFromProjectionMatrix(nd,e.coordinateSystem,e.reversedDepth)}if(p.map.isWebGLCubeRenderTarget)e.setRenderTarget(p.map,t),e.clear();else{t===0&&(e.setRenderTarget(p.map),e.clear());let n=p.getViewport(t);c.set(s.x*n.x,s.y*n.y,s.x*n.z,s.y*n.w),_.viewport(c)}i=p.getFrustum(t),E(n,l,r,d,S,this.type)}p.isPointLightShadow!==!0&&this.type===3&&C(p,l),p.needsUpdate=!1}S=this.type,x.needsUpdate=!1,e.setRenderTarget(u,d,p)};function C(n,r){let i=t.update(b);_.defines.VSM_SAMPLES!==n.blurSamples&&(_.defines.VSM_SAMPLES=n.blurSamples,v.defines.VSM_SAMPLES=n.blurSamples,_.needsUpdate=!0,v.needsUpdate=!0),n.mapPass===null?n.mapPass=new nn(a.x,a.y,{format:k,type:g}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),_.uniforms.shadow_pass.value=n.map.depthTexture,_.uniforms.resolution.value.set(n.map.width,n.map.height),_.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,i,_,b,null),v.uniforms.shadow_pass.value=n.mapPass.texture,v.uniforms.resolution.value.set(n.map.width,n.map.height),v.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,i,v,b,null)}function w(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?u:l,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=d[e];r===void 0&&(r={},d[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,D)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?p[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function E(n,r,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(i))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let i=t.update(n),s=n.material;if(Array.isArray(s)){let t=i.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=w(n,d,o,c);n.onBeforeShadow(e,n,r,a,i,t,u),e.renderBufferDirect(a,null,i,t,n,u),n.onAfterShadow(e,n,r,a,i,t,u)}}}else if(s.visible){let t=w(n,s,o,c);n.onBeforeShadow(e,n,r,a,i,t,null),e.renderBufferDirect(a,null,i,t,n,null),n.onAfterShadow(e,n,r,a,i,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)E(l[e],r,a,o,s,c)}function D(e){e.target.removeEventListener(`dispose`,D);for(let t in d){let n=d[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function od(e,t){function n(){let t=!1,n=new en,r=null,i=new en(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}}function r(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?ue(e.DEPTH_TEST):de(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=at[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}}function i(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?ue(e.STENCIL_TEST):de(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}}let a=new n,o=new r,s=new i,c={},l=new WeakMap,u={},d={},f={},p=new WeakMap,m=[],h=null,g=!1,_=null,v=null,y=null,b=null,x=null,S=null,C=null,w=new z(0,0,0),T=0,E=!1,D=null,O=null,k=null,A=null,ee=null,j=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),te=!1,M=0,ne=e.getParameter(e.VERSION);ne.indexOf(`WebGL`)===-1?ne.indexOf(`OpenGL ES`)!==-1&&(M=parseFloat(/^OpenGL ES (\d)/.exec(ne)[1]),te=M>=2):(M=parseFloat(/^WebGL (\d)/.exec(ne)[1]),te=M>=1);let N=null,re={},ie=e.getParameter(e.SCISSOR_BOX),ae=e.getParameter(e.VIEWPORT),oe=new en().fromArray(ie),se=new en().fromArray(ae);function ce(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let le={};le[e.TEXTURE_2D]=ce(e.TEXTURE_2D,e.TEXTURE_2D,1),le[e.TEXTURE_CUBE_MAP]=ce(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),le[e.TEXTURE_2D_ARRAY]=ce(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),le[e.TEXTURE_3D]=ce(e.TEXTURE_3D,e.TEXTURE_3D,1,1),a.setClear(0,0,0,1),o.setClear(1),s.setClear(0),ue(e.DEPTH_TEST),o.setFunc(3),ye(!1),be(1),ue(e.CULL_FACE),_e(0);function ue(t){u[t]!==!0&&(e.enable(t),u[t]=!0)}function de(t){u[t]!==!1&&(e.disable(t),u[t]=!1)}function fe(t,n){return f[t]!==n&&(e.bindFramebuffer(t,n),f[t]=n,t===e.DRAW_FRAMEBUFFER&&(f[e.FRAMEBUFFER]=n),t===e.FRAMEBUFFER&&(f[e.DRAW_FRAMEBUFFER]=n),!0)}function pe(t,n){let r=m,i=!1;if(t){r=p.get(n),r===void 0&&(r=[],p.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)}function me(t){return h!==t&&(e.useProgram(t),h=t,!0)}let he={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};he[103]=e.MIN,he[104]=e.MAX;let ge={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function _e(t,n,r,i,a,o,s,c,l,u){if(t===0)g===!0&&(de(e.BLEND),g=!1);else if(g===!1&&(ue(e.BLEND),g=!0),t!==5){if(t!==_||u!==E){if((v!==100||x!==100)&&(e.blendEquation(e.FUNC_ADD),v=100,x=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:nt(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:nt(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:nt(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:nt(`WebGLState: Invalid blending: `,t)}y=null,b=null,S=null,C=null,w.set(0,0,0),T=0,_=t,E=u}}else a||=n,o||=r,s||=i,(n!==v||a!==x)&&(e.blendEquationSeparate(he[n],he[a]),v=n,x=a),(r!==y||i!==b||o!==S||s!==C)&&(e.blendFuncSeparate(ge[r],ge[i],ge[o],ge[s]),y=r,b=i,S=o,C=s),(c.equals(w)===!1||l!==T)&&(e.blendColor(c.r,c.g,c.b,l),w.copy(c),T=l),_=t,E=!1}function ve(t,n){t.side===2?de(e.CULL_FACE):ue(e.CULL_FACE);let r=t.side===1;n&&(r=!r),ye(r),t.blending===1&&t.transparent===!1?_e(0):_e(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),o.setFunc(t.depthFunc),o.setTest(t.depthTest),o.setMask(t.depthWrite),a.setMask(t.colorWrite);let i=t.stencilWrite;s.setTest(i),i&&(s.setMask(t.stencilWriteMask),s.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),s.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),Se(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?ue(e.SAMPLE_ALPHA_TO_COVERAGE):de(e.SAMPLE_ALPHA_TO_COVERAGE)}function ye(t){D!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),D=t)}function be(t){t===0?de(e.CULL_FACE):(ue(e.CULL_FACE),t!==O&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),O=t}function xe(t){t!==k&&(te&&e.lineWidth(t),k=t)}function Se(t,n,r){t?(ue(e.POLYGON_OFFSET_FILL),(A!==n||ee!==r)&&(A=n,ee=r,o.getReversed()&&(n=-n,r=-r),e.polygonOffset(n,r))):de(e.POLYGON_OFFSET_FILL)}function Ce(t){t?ue(e.SCISSOR_TEST):de(e.SCISSOR_TEST)}function we(t){t===void 0&&(t=e.TEXTURE0+j-1),N!==t&&(e.activeTexture(t),N=t)}function Te(t,n,r){r===void 0&&(r=N===null?e.TEXTURE0+j-1:N);let i=re[r];i===void 0&&(i={type:void 0,texture:void 0},re[r]=i),(i.type!==t||i.texture!==n)&&(N!==r&&(e.activeTexture(r),N=r),e.bindTexture(t,n||le[t]),i.type=t,i.texture=n)}function Ee(){let t=re[N];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)}function De(){try{e.compressedTexImage2D(...arguments)}catch(e){nt(`WebGLState:`,e)}}function Oe(){try{e.compressedTexImage3D(...arguments)}catch(e){nt(`WebGLState:`,e)}}function ke(){try{e.texSubImage2D(...arguments)}catch(e){nt(`WebGLState:`,e)}}function Ae(){try{e.texSubImage3D(...arguments)}catch(e){nt(`WebGLState:`,e)}}function je(){try{e.compressedTexSubImage2D(...arguments)}catch(e){nt(`WebGLState:`,e)}}function Me(){try{e.compressedTexSubImage3D(...arguments)}catch(e){nt(`WebGLState:`,e)}}function Ne(){try{e.texStorage2D(...arguments)}catch(e){nt(`WebGLState:`,e)}}function Pe(){try{e.texStorage3D(...arguments)}catch(e){nt(`WebGLState:`,e)}}function Fe(){try{e.texImage2D(...arguments)}catch(e){nt(`WebGLState:`,e)}}function P(){try{e.texImage3D(...arguments)}catch(e){nt(`WebGLState:`,e)}}function Ie(t){return d[t]===void 0?e.getParameter(t):d[t]}function Le(t,n){d[t]!==n&&(e.pixelStorei(t,n),d[t]=n)}function Re(t){oe.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),oe.copy(t))}function F(t){se.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),se.copy(t))}function ze(t,n){let r=l.get(n);r===void 0&&(r=new WeakMap,l.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))}function Be(t,n,r){let i=l.get(n).get(t);c[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),c[i]=r)}function Ve(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),o.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),u={},d={},N=null,re={},f={},c={},p=new WeakMap,m=[],h=null,g=!1,_=null,v=null,y=null,b=null,x=null,S=null,C=null,w=new z(0,0,0),T=0,E=!1,D=null,O=null,k=null,A=null,ee=null,oe.set(0,0,e.canvas.width,e.canvas.height),se.set(0,0,e.canvas.width,e.canvas.height),a.reset(),o.reset(),s.reset()}return{buffers:{color:a,depth:o,stencil:s},enable:ue,disable:de,bindFramebuffer:fe,drawBuffers:pe,useProgram:me,setBlending:_e,setMaterial:ve,setFlipSided:ye,setCullFace:be,setLineWidth:xe,setPolygonOffset:Se,setScissorTest:Ce,activeTexture:we,bindTexture:Te,unbindTexture:Ee,compressedTexImage2D:De,compressedTexImage3D:Oe,texImage2D:Fe,texImage3D:P,pixelStorei:Le,getParameter:Ie,updateUBOMapping:ze,uniformBlockBinding:Be,texStorage2D:Ne,texStorage3D:Pe,texSubImage2D:ke,texSubImage3D:Ae,compressedTexSubImage2D:je,compressedTexSubImage3D:Me,scissor:Re,viewport:F,reset:Ve}}function sd(l,u,d,f,p,m,h){let g=u.has(`WEBGL_multisampled_render_to_texture`)?u.get(`WEBGL_multisampled_render_to_texture`):null,_=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),v=new I,y=new WeakMap,b=new Set,x,S=new WeakMap,C=new Set,w=new FinalizationRegistry(e=>C.delete(e)),T=!1;try{T=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function D(e,t){return T?new OffscreenCanvas(e,t):Xe(`canvas`)}function O(e,t,n){let r=1,i=Me(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);x===void 0&&(x=D(n,a));let o=t?D(n,a):x;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),tt(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&tt(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function k(e){return e.generateMipmaps}function A(e){l.generateMipmap(e)}function ee(e){return e.isWebGLCubeRenderTarget?l.TEXTURE_CUBE_MAP:e.isWebGL3DRenderTarget?l.TEXTURE_3D:e.isWebGLArrayRenderTarget||e.isCompressedArrayTexture?l.TEXTURE_2D_ARRAY:l.TEXTURE_2D}function j(e,t,n,r,i,a=!1){if(e!==null){if(l[e]!==void 0)return l[e];tt(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+e+`'`)}let o;r&&(o=u.get(`EXT_texture_norm16`),o||tt(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let s=t;if(t===l.RED&&(n===l.FLOAT&&(s=l.R32F),n===l.HALF_FLOAT&&(s=l.R16F),n===l.UNSIGNED_BYTE&&(s=l.R8),n===l.UNSIGNED_SHORT&&o&&(s=o.R16_EXT),n===l.SHORT&&o&&(s=o.R16_SNORM_EXT)),t===l.RED_INTEGER&&(n===l.UNSIGNED_BYTE&&(s=l.R8UI),n===l.UNSIGNED_SHORT&&(s=l.R16UI),n===l.UNSIGNED_INT&&(s=l.R32UI),n===l.BYTE&&(s=l.R8I),n===l.SHORT&&(s=l.R16I),n===l.INT&&(s=l.R32I)),t===l.RG&&(n===l.FLOAT&&(s=l.RG32F),n===l.HALF_FLOAT&&(s=l.RG16F),n===l.UNSIGNED_BYTE&&(s=l.RG8),n===l.UNSIGNED_SHORT&&o&&(s=o.RG16_EXT),n===l.SHORT&&o&&(s=o.RG16_SNORM_EXT)),t===l.RG_INTEGER&&(n===l.UNSIGNED_BYTE&&(s=l.RG8UI),n===l.UNSIGNED_SHORT&&(s=l.RG16UI),n===l.UNSIGNED_INT&&(s=l.RG32UI),n===l.BYTE&&(s=l.RG8I),n===l.SHORT&&(s=l.RG16I),n===l.INT&&(s=l.RG32I)),t===l.RGB_INTEGER&&(n===l.UNSIGNED_BYTE&&(s=l.RGB8UI),n===l.UNSIGNED_SHORT&&(s=l.RGB16UI),n===l.UNSIGNED_INT&&(s=l.RGB32UI),n===l.BYTE&&(s=l.RGB8I),n===l.SHORT&&(s=l.RGB16I),n===l.INT&&(s=l.RGB32I)),t===l.RGBA_INTEGER&&(n===l.UNSIGNED_BYTE&&(s=l.RGBA8UI),n===l.UNSIGNED_SHORT&&(s=l.RGBA16UI),n===l.UNSIGNED_INT&&(s=l.RGBA32UI),n===l.BYTE&&(s=l.RGBA8I),n===l.SHORT&&(s=l.RGBA16I),n===l.INT&&(s=l.RGBA32I)),t===l.RGB&&(n===l.UNSIGNED_SHORT&&o&&(s=o.RGB16_EXT),n===l.SHORT&&o&&(s=o.RGB16_SNORM_EXT),n===l.UNSIGNED_INT_5_9_9_9_REV&&(s=l.RGB9_E5),n===l.UNSIGNED_INT_10F_11F_11F_REV&&(s=l.R11F_G11F_B10F)),t===l.RGBA){let e=a?He:Ut.getTransfer(i);n===l.FLOAT&&(s=l.RGBA32F),n===l.HALF_FLOAT&&(s=l.RGBA16F),n===l.UNSIGNED_BYTE&&(s=e===`srgb`?l.SRGB8_ALPHA8:l.RGBA8),n===l.UNSIGNED_SHORT&&o&&(s=o.RGBA16_EXT),n===l.SHORT&&o&&(s=o.RGBA16_SNORM_EXT),n===l.UNSIGNED_SHORT_4_4_4_4&&(s=l.RGBA4),n===l.UNSIGNED_SHORT_5_5_5_1&&(s=l.RGB5_A1)}return(s===l.R16F||s===l.R32F||s===l.RG16F||s===l.RG32F||s===l.RGBA16F||s===l.RGBA32F)&&u.get(`EXT_color_buffer_float`),s}function te(e,t){let n;return e?t===null||t===1014||t===1020?n=l.DEPTH24_STENCIL8:t===1015?n=l.DEPTH32F_STENCIL8:t===1012&&(n=l.DEPTH24_STENCIL8,tt(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):t===null||t===1014||t===1020?n=l.DEPTH_COMPONENT24:t===1015?n=l.DEPTH_COMPONENT32F:t===1012&&(n=l.DEPTH_COMPONENT16),n}function M(e,t){return k(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function ne(e){let t=new WeakRef(e);f.get(e).__ref=t,C.add(t),w.register(e,t,t)}function N(e){let t=f.get(e).__ref;t!==void 0&&(C.delete(t),w.unregister(t))}function re(e){ae(e.target)}function ie(e){oe(e.target)}function ae(e){e.removeEventListener(`dispose`,re),N(e),se(e),e.isVideoTexture&&y.delete(e),e.isHTMLTexture&&b.delete(e)}function oe(e){e.removeEventListener(`dispose`,ie),N(e),le(e)}function se(e){let t=f.get(e);if(t.__webglInit===void 0)return;let n=e.source,r=S.get(n);if(r){let i=r[t.__cacheKey];i.usedTimes--,i.usedTimes===0&&ce(e),Object.keys(r).length===0&&S.delete(n)}f.remove(e)}function ce(e){let t=f.get(e);l.deleteTexture(t.__webglTexture);let n=e.source,r=S.get(n);delete r[t.__cacheKey],h.memory.textures--}function le(e){let t=f.get(e);t.__depthDisposeCallback&&t.__depthDisposeCallback();let n=e.depthTexture;if(n&&n.renderTarget===e&&ae(n),e.isWebGLCubeRenderTarget)for(let e=0;e<6;e++){if(Array.isArray(t.__webglFramebuffer[e]))for(let n=0;n<t.__webglFramebuffer[e].length;n++)l.deleteFramebuffer(t.__webglFramebuffer[e][n]);else l.deleteFramebuffer(t.__webglFramebuffer[e]);t.__webglDepthbuffer&&l.deleteRenderbuffer(t.__webglDepthbuffer[e])}else{if(Array.isArray(t.__webglFramebuffer))for(let e=0;e<t.__webglFramebuffer.length;e++)l.deleteFramebuffer(t.__webglFramebuffer[e]);else l.deleteFramebuffer(t.__webglFramebuffer);if(t.__webglDepthbuffer&&l.deleteRenderbuffer(t.__webglDepthbuffer),t.__webglMultisampledFramebuffer&&l.deleteFramebuffer(t.__webglMultisampledFramebuffer),t.__webglColorRenderbuffer)for(let e=0;e<t.__webglColorRenderbuffer.length;e++)t.__webglColorRenderbuffer[e]&&l.deleteRenderbuffer(t.__webglColorRenderbuffer[e]);t.__webglDepthRenderbuffer&&l.deleteRenderbuffer(t.__webglDepthRenderbuffer)}let r=e.textures;for(let e=0,t=r.length;e<t;e++){let t=f.get(r[e]);t.__webglTexture&&(l.deleteTexture(t.__webglTexture),h.memory.textures--),f.remove(r[e])}f.remove(e)}let ue=0;function de(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function fe(e,t){let n=f.get(e);if(e.isVideoTexture&&Ae(e),e.isRenderTargetTexture===!1&&e.isExternalTexture!==!0&&e.version>0&&n.__version!==e.version){let r=e.image;if(r===null)tt(`WebGLRenderer: Texture marked for update but no image data found.`);else if(r.complete===!1)tt(`WebGLRenderer: Texture marked for update but image is incomplete`);else{xe(n,e,t);return}}else e.isExternalTexture&&(n.__webglTexture=e.sourceTexture?e.sourceTexture:null);d.bindTexture(l.TEXTURE_2D,n.__webglTexture,l.TEXTURE0+t)}function pe(e,t){let n=f.get(e);e.version>0&&n.__version!==e.version?Se(n,e,t):d.bindTexture(l.TEXTURE_CUBE_MAP,n.__webglTexture,l.TEXTURE0+t)}let me={[e]:l.REPEAT,[t]:l.CLAMP_TO_EDGE,[n]:l.MIRRORED_REPEAT},he={[r]:l.NEAREST,[i]:l.NEAREST_MIPMAP_NEAREST,[a]:l.NEAREST_MIPMAP_LINEAR,[o]:l.LINEAR,[s]:l.LINEAR_MIPMAP_NEAREST,[c]:l.LINEAR_MIPMAP_LINEAR},ge={512:l.NEVER,519:l.ALWAYS,513:l.LESS,515:l.LEQUAL,514:l.EQUAL,518:l.GEQUAL,516:l.GREATER,517:l.NOTEQUAL};function _e(e,t){if(t.type===1015&&u.has(`OES_texture_float_linear`)===!1&&(t.magFilter===1006||t.magFilter===1007||t.magFilter===1005||t.magFilter===1008||t.minFilter===1006||t.minFilter===1007||t.minFilter===1005||t.minFilter===1008)&&tt(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.`),l.texParameteri(e,l.TEXTURE_WRAP_S,me[t.wrapS]),l.texParameteri(e,l.TEXTURE_WRAP_T,me[t.wrapT]),(e===l.TEXTURE_3D||e===l.TEXTURE_2D_ARRAY)&&l.texParameteri(e,l.TEXTURE_WRAP_R,me[t.wrapR]),l.texParameteri(e,l.TEXTURE_MAG_FILTER,he[t.magFilter]),l.texParameteri(e,l.TEXTURE_MIN_FILTER,he[t.minFilter]),t.compareFunction&&(l.texParameteri(e,l.TEXTURE_COMPARE_MODE,l.COMPARE_REF_TO_TEXTURE),l.texParameteri(e,l.TEXTURE_COMPARE_FUNC,ge[t.compareFunction])),u.has(`EXT_texture_filter_anisotropic`)===!0){if(t.magFilter===1003||t.minFilter!==1005&&t.minFilter!==1008||t.type===1015&&u.has(`OES_texture_float_linear`)===!1)return;if(t.anisotropy>1||f.get(t).__currentAnisotropy){let n=u.get(`EXT_texture_filter_anisotropic`);l.texParameterf(e,n.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(t.anisotropy,p.getMaxAnisotropy())),f.get(t).__currentAnisotropy=t.anisotropy}}}function ve(e,t){let n=!1;e.__webglInit===void 0&&(e.__webglInit=!0,t.addEventListener(`dispose`,re),ne(t));let r=t.source,i=S.get(r);i===void 0&&(i={},S.set(r,i));let a=de(t);if(a!==e.__cacheKey){i[a]===void 0&&(i[a]={texture:l.createTexture(),usedTimes:0},h.memory.textures++,n=!0),i[a].usedTimes++;let r=i[e.__cacheKey];r!==void 0&&(i[e.__cacheKey].usedTimes--,r.usedTimes===0&&ce(t)),e.__cacheKey=a,e.__webglTexture=i[a].texture}return n}function ye(e,t,n){return Math.floor(Math.floor(e/n)/t)}function be(e,t,n,r){let i=e.updateRanges;if(i.length===0)d.texSubImage2D(l.TEXTURE_2D,0,0,0,t.width,t.height,n,r,t.data);else{i.sort((e,t)=>e.start-t.start);let a=0;for(let e=1;e<i.length;e++){let n=i[a],r=i[e],o=n.start+n.count,s=ye(r.start,t.width,4),c=ye(n.start,t.width,4);r.start<=o+1&&s===c&&ye(r.start+r.count-1,t.width,4)===s?n.count=Math.max(n.count,r.start+r.count-n.start):(++a,i[a]=r)}i.length=a+1;let o=d.getParameter(l.UNPACK_ROW_LENGTH),s=d.getParameter(l.UNPACK_SKIP_PIXELS),c=d.getParameter(l.UNPACK_SKIP_ROWS);d.pixelStorei(l.UNPACK_ROW_LENGTH,t.width);for(let e=0,a=i.length;e<a;e++){let a=i[e],o=Math.floor(a.start/4),s=Math.ceil(a.count/4),c=o%t.width,u=Math.floor(o/t.width),f=s;d.pixelStorei(l.UNPACK_SKIP_PIXELS,c),d.pixelStorei(l.UNPACK_SKIP_ROWS,u),d.texSubImage2D(l.TEXTURE_2D,0,c,u,f,1,n,r,t.data)}e.clearUpdateRanges(),d.pixelStorei(l.UNPACK_ROW_LENGTH,o),d.pixelStorei(l.UNPACK_SKIP_PIXELS,s),d.pixelStorei(l.UNPACK_SKIP_ROWS,c)}}function xe(e,t,n){let r=l.TEXTURE_2D;(t.isDataArrayTexture||t.isCompressedArrayTexture)&&(r=l.TEXTURE_2D_ARRAY),t.isData3DTexture&&(r=l.TEXTURE_3D);let i=ve(e,t),a=t.source;d.bindTexture(r,e.__webglTexture,l.TEXTURE0+n);let o=f.get(a);if(a.version!==o.__version||i===!0){if(d.activeTexture(l.TEXTURE0+n),!(typeof ImageBitmap<`u`&&t.image instanceof ImageBitmap)){let e=Ut.getPrimaries(Ut.workingColorSpace),n=t.colorSpace===``?null:Ut.getPrimaries(t.colorSpace),r=t.colorSpace===``||e===n?l.NONE:l.BROWSER_DEFAULT_WEBGL;d.pixelStorei(l.UNPACK_FLIP_Y_WEBGL,t.flipY),d.pixelStorei(l.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),d.pixelStorei(l.UNPACK_COLORSPACE_CONVERSION_WEBGL,r)}d.pixelStorei(l.UNPACK_ALIGNMENT,t.unpackAlignment);let e=O(t.image,!1,p.maxTextureSize);e=je(t,e);let s=m.convert(t.format,t.colorSpace),c=m.convert(t.type),u=j(t.internalFormat,s,c,t.normalized,t.colorSpace,t.isVideoTexture);_e(r,t);let f,h=t.mipmaps,g=t.isVideoTexture!==!0,_=o.__version===void 0||i===!0,v=a.dataReady,y=M(t,e);if(t.isDepthTexture)u=te(t.format===E,t.type),_&&(g?d.texStorage2D(l.TEXTURE_2D,1,u,e.width,e.height):d.texImage2D(l.TEXTURE_2D,0,u,e.width,e.height,0,s,c,null));else if(t.isDataTexture){if(h.length>0){g&&_&&d.texStorage2D(l.TEXTURE_2D,y,u,h[0].width,h[0].height);for(let e=0,t=h.length;e<t;e++)f=h[e],g?v&&d.texSubImage2D(l.TEXTURE_2D,e,0,0,f.width,f.height,s,c,f.data):d.texImage2D(l.TEXTURE_2D,e,u,f.width,f.height,0,s,c,f.data);t.generateMipmaps=!1}else g?(_&&d.texStorage2D(l.TEXTURE_2D,y,u,e.width,e.height),v&&be(t,e,s,c)):d.texImage2D(l.TEXTURE_2D,0,u,e.width,e.height,0,s,c,e.data)}else if(t.isCompressedTexture){if(t.isCompressedArrayTexture){g&&_&&d.texStorage3D(l.TEXTURE_2D_ARRAY,y,u,h[0].width,h[0].height,e.depth);for(let n=0,r=h.length;n<r;n++)if(f=h[n],t.format!==1023){if(s!==null){if(g){if(v){if(t.layerUpdates.size>0){let e=cc(f.width,f.height,t.format,t.type);for(let r of t.layerUpdates){let t=f.data.subarray(r*e/f.data.BYTES_PER_ELEMENT,(r+1)*e/f.data.BYTES_PER_ELEMENT);d.compressedTexSubImage3D(l.TEXTURE_2D_ARRAY,n,0,0,r,f.width,f.height,1,s,t)}}else d.compressedTexSubImage3D(l.TEXTURE_2D_ARRAY,n,0,0,0,f.width,f.height,e.depth,s,f.data)}}else d.compressedTexImage3D(l.TEXTURE_2D_ARRAY,n,u,f.width,f.height,e.depth,0,f.data,0,0)}else tt(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else g?v&&d.texSubImage3D(l.TEXTURE_2D_ARRAY,n,0,0,0,f.width,f.height,e.depth,s,c,f.data):d.texImage3D(l.TEXTURE_2D_ARRAY,n,u,f.width,f.height,e.depth,0,s,c,f.data);t.layerUpdates.size>0&&t.clearLayerUpdates()}else{g&&_&&d.texStorage2D(l.TEXTURE_2D,y,u,h[0].width,h[0].height);for(let e=0,n=h.length;e<n;e++)f=h[e],t.format===1023?g?v&&d.texSubImage2D(l.TEXTURE_2D,e,0,0,f.width,f.height,s,c,f.data):d.texImage2D(l.TEXTURE_2D,e,u,f.width,f.height,0,s,c,f.data):s===null?tt(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):g?v&&d.compressedTexSubImage2D(l.TEXTURE_2D,e,0,0,f.width,f.height,s,f.data):d.compressedTexImage2D(l.TEXTURE_2D,e,u,f.width,f.height,0,f.data)}}else if(t.isDataArrayTexture){if(g){if(_&&d.texStorage3D(l.TEXTURE_2D_ARRAY,y,u,e.width,e.height,e.depth),v){if(t.layerUpdates.size>0){let n=cc(e.width,e.height,t.format,t.type);for(let r of t.layerUpdates){let t=e.data.subarray(r*n/e.data.BYTES_PER_ELEMENT,(r+1)*n/e.data.BYTES_PER_ELEMENT);d.texSubImage3D(l.TEXTURE_2D_ARRAY,0,0,0,r,e.width,e.height,1,s,c,t)}t.clearLayerUpdates()}else d.texSubImage3D(l.TEXTURE_2D_ARRAY,0,0,0,0,e.width,e.height,e.depth,s,c,e.data)}}else d.texImage3D(l.TEXTURE_2D_ARRAY,0,u,e.width,e.height,e.depth,0,s,c,e.data)}else if(t.isData3DTexture)g?(_&&d.texStorage3D(l.TEXTURE_3D,y,u,e.width,e.height,e.depth),v&&d.texSubImage3D(l.TEXTURE_3D,0,0,0,0,e.width,e.height,e.depth,s,c,e.data)):d.texImage3D(l.TEXTURE_3D,0,u,e.width,e.height,e.depth,0,s,c,e.data);else if(t.isFramebufferTexture){if(_){if(g)d.texStorage2D(l.TEXTURE_2D,y,u,e.width,e.height);else{let t=e.width,n=e.height;for(let e=0;e<y;e++)d.texImage2D(l.TEXTURE_2D,e,u,t,n,0,s,c,null),t>>=1,n>>=1}}}else if(t.isHTMLTexture){if(`texElementImage2D`in l){let n=l.canvas;if(n.hasAttribute(`layoutsubtree`)||n.setAttribute(`layoutsubtree`,`true`),e.parentNode!==n){n.appendChild(e),b.add(t),n.onpaint=e=>{let t=e.changedElements;for(let e of b)t.includes(e.image)&&(e.needsUpdate=!0)},n.requestPaint();return}if(l.texElementImage2D.length===3)l.texElementImage2D(l.TEXTURE_2D,l.RGBA8,e);else{let t=l.RGBA,n=l.RGBA,r=l.UNSIGNED_BYTE;l.texElementImage2D(l.TEXTURE_2D,0,t,n,r,e)}l.texParameteri(l.TEXTURE_2D,l.TEXTURE_MIN_FILTER,l.LINEAR),l.texParameteri(l.TEXTURE_2D,l.TEXTURE_WRAP_S,l.CLAMP_TO_EDGE),l.texParameteri(l.TEXTURE_2D,l.TEXTURE_WRAP_T,l.CLAMP_TO_EDGE)}}else if(h.length>0){if(g&&_){let e=Me(h[0]);d.texStorage2D(l.TEXTURE_2D,y,u,e.width,e.height)}for(let e=0,t=h.length;e<t;e++)f=h[e],g?v&&d.texSubImage2D(l.TEXTURE_2D,e,0,0,s,c,f):d.texImage2D(l.TEXTURE_2D,e,u,s,c,f);t.generateMipmaps=!1}else if(g){if(_){let t=Me(e);d.texStorage2D(l.TEXTURE_2D,y,u,t.width,t.height)}v&&d.texSubImage2D(l.TEXTURE_2D,0,0,0,s,c,e)}else d.texImage2D(l.TEXTURE_2D,0,u,s,c,e);k(t)&&t.mipmapsAutoUpdate===!0&&A(r),o.__version=a.version,t.onUpdate&&t.onUpdate(t)}e.__version=t.version}function Se(e,t,n){if(t.image.length!==6)return;let r=ve(e,t),i=t.source;d.bindTexture(l.TEXTURE_CUBE_MAP,e.__webglTexture,l.TEXTURE0+n);let a=f.get(i);if(i.version!==a.__version||r===!0){d.activeTexture(l.TEXTURE0+n);let e=Ut.getPrimaries(Ut.workingColorSpace),o=t.colorSpace===``?null:Ut.getPrimaries(t.colorSpace),s=t.colorSpace===``||e===o?l.NONE:l.BROWSER_DEFAULT_WEBGL;d.pixelStorei(l.UNPACK_FLIP_Y_WEBGL,t.flipY),d.pixelStorei(l.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),d.pixelStorei(l.UNPACK_ALIGNMENT,t.unpackAlignment),d.pixelStorei(l.UNPACK_COLORSPACE_CONVERSION_WEBGL,s);let c=t.isCompressedTexture||t.image[0].isCompressedTexture,u=t.image[0]&&t.image[0].isDataTexture,f=[];for(let e=0;e<6;e++)!c&&!u?f[e]=O(t.image[e],!0,p.maxCubemapSize):f[e]=u?t.image[e].image:t.image[e],f[e]=je(t,f[e]);let h=f[0],g=m.convert(t.format,t.colorSpace),_=m.convert(t.type),v=j(t.internalFormat,g,_,t.normalized,t.colorSpace),y=t.isVideoTexture!==!0,b=a.__version===void 0||r===!0,x=i.dataReady,S=M(t,h);_e(l.TEXTURE_CUBE_MAP,t);let C;if(t.isDepthTexture){if(v=te(t.format===E,t.type),b){if(y)d.texStorage2D(l.TEXTURE_CUBE_MAP,1,v,h.width,h.height);else for(let e=0;e<6;e++)d.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,v,h.width,h.height,0,g,_,null)}}else if(c){y&&b&&d.texStorage2D(l.TEXTURE_CUBE_MAP,S,v,h.width,h.height);for(let e=0;e<6;e++){C=f[e].mipmaps;for(let n=0;n<C.length;n++){let r=C[n];t.format===1023?y?x&&d.texSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,n,0,0,r.width,r.height,g,_,r.data):d.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,n,v,r.width,r.height,0,g,_,r.data):g===null?tt(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):y?x&&d.compressedTexSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,n,0,0,r.width,r.height,g,r.data):d.compressedTexImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,n,v,r.width,r.height,0,r.data)}}}else{if(C=t.mipmaps,y&&b){C.length>0&&S++;let e=Me(f[0]);d.texStorage2D(l.TEXTURE_CUBE_MAP,S,v,e.width,e.height)}for(let e=0;e<6;e++)if(u){y?x&&d.texSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,0,0,f[e].width,f[e].height,g,_,f[e].data):d.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,v,f[e].width,f[e].height,0,g,_,f[e].data);for(let t=0;t<C.length;t++){let n=C[t].image[e].image;y?x&&d.texSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,t+1,0,0,n.width,n.height,g,_,n.data):d.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,t+1,v,n.width,n.height,0,g,_,n.data)}}else{y?x&&d.texSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,0,0,g,_,f[e]):d.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,v,g,_,f[e]);for(let t=0;t<C.length;t++){let n=C[t];y?x&&d.texSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,t+1,0,0,g,_,n.image[e]):d.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,t+1,v,g,_,n.image[e])}}}k(t)&&t.mipmapsAutoUpdate===!0&&A(l.TEXTURE_CUBE_MAP),a.__version=i.version,t.onUpdate&&t.onUpdate(t)}e.__version=t.version}function Ce(e,t,n,r,i,a){let o=m.convert(n.format,n.colorSpace),s=m.convert(n.type),c=j(n.internalFormat,o,s,n.normalized,n.colorSpace),u=f.get(t),p=f.get(n);if(p.__renderTarget=t,!u.__hasExternalTextures){let e=Math.max(1,t.width>>a),n=Math.max(1,t.height>>a);i===l.TEXTURE_3D||i===l.TEXTURE_2D_ARRAY?d.texImage3D(i,a,c,e,n,t.depth,0,o,s,null):d.texImage2D(i,a,c,e,n,0,o,s,null)}d.bindFramebuffer(l.FRAMEBUFFER,e),ke(t)?g.framebufferTexture2DMultisampleEXT(l.FRAMEBUFFER,r,i,p.__webglTexture,0,Oe(t)):(i===l.TEXTURE_2D||i>=l.TEXTURE_CUBE_MAP_POSITIVE_X&&i<=l.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&l.framebufferTexture2D(l.FRAMEBUFFER,r,i,p.__webglTexture,a),d.bindFramebuffer(l.FRAMEBUFFER,null)}function we(e,t,n){if(l.bindRenderbuffer(l.RENDERBUFFER,e),t.depthBuffer){let r=t.depthTexture,i=r&&r.isDepthTexture?r.type:null,a=te(t.stencilBuffer,i),o=t.stencilBuffer?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT;ke(t)?g.renderbufferStorageMultisampleEXT(l.RENDERBUFFER,Oe(t),a,t.width,t.height):n?l.renderbufferStorageMultisample(l.RENDERBUFFER,Oe(t),a,t.width,t.height):l.renderbufferStorage(l.RENDERBUFFER,a,t.width,t.height),l.framebufferRenderbuffer(l.FRAMEBUFFER,o,l.RENDERBUFFER,e)}else{let e=t.textures;for(let r=0;r<e.length;r++){let i=e[r],a=m.convert(i.format,i.colorSpace),o=m.convert(i.type),s=j(i.internalFormat,a,o,i.normalized,i.colorSpace);ke(t)?g.renderbufferStorageMultisampleEXT(l.RENDERBUFFER,Oe(t),s,t.width,t.height):n?l.renderbufferStorageMultisample(l.RENDERBUFFER,Oe(t),s,t.width,t.height):l.renderbufferStorage(l.RENDERBUFFER,s,t.width,t.height)}}l.bindRenderbuffer(l.RENDERBUFFER,null)}function Te(e,t,n){let r=t.isWebGLCubeRenderTarget===!0;if(d.bindFramebuffer(l.FRAMEBUFFER,e),!(t.depthTexture&&t.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let i=f.get(t.depthTexture);i.__renderTarget=t;let a=r?t.depthTexture.image[0]:t.depthTexture.image;i.__webglTexture&&a.width===t.width&&a.height===t.height||(a.width=t.width,a.height=t.height,t.depthTexture.needsUpdate=!0),r?pe(t.depthTexture,0):fe(t.depthTexture,0);let o=i.__webglTexture,s=Oe(t),c=r?l.TEXTURE_CUBE_MAP_POSITIVE_X+n:l.TEXTURE_2D,u=t.depthTexture.format===1027?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT;if(t.depthTexture.format===1026)ke(t)?g.framebufferTexture2DMultisampleEXT(l.FRAMEBUFFER,u,c,o,0,s):l.framebufferTexture2D(l.FRAMEBUFFER,u,c,o,0);else if(t.depthTexture.format===1027)ke(t)?g.framebufferTexture2DMultisampleEXT(l.FRAMEBUFFER,u,c,o,0,s):l.framebufferTexture2D(l.FRAMEBUFFER,u,c,o,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function Ee(e){let t=f.get(e),n=e.isWebGLCubeRenderTarget===!0;if(t.__boundDepthTexture!==e.depthTexture){let n=e.depthTexture;if(t.__depthDisposeCallback&&t.__depthDisposeCallback(),n){let e=()=>{delete t.__boundDepthTexture,delete t.__depthDisposeCallback,n.removeEventListener(`dispose`,e)};n.addEventListener(`dispose`,e),t.__depthDisposeCallback=e}t.__boundDepthTexture=n}if(e.depthTexture&&!t.__autoAllocateDepthBuffer){if(n)for(let n=0;n<6;n++)Te(t.__webglFramebuffer[n],e,n);else e.texture.mipmaps.length>0?Te(t.__webglFramebuffer[0],e,0):Te(t.__webglFramebuffer,e,0)}else if(n){t.__webglDepthbuffer=[];for(let n=0;n<6;n++)if(d.bindFramebuffer(l.FRAMEBUFFER,t.__webglFramebuffer[n]),t.__webglDepthbuffer[n]===void 0)t.__webglDepthbuffer[n]=l.createRenderbuffer(),we(t.__webglDepthbuffer[n],e,!1);else{let r=e.stencilBuffer?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT,i=t.__webglDepthbuffer[n];l.bindRenderbuffer(l.RENDERBUFFER,i),l.framebufferRenderbuffer(l.FRAMEBUFFER,r,l.RENDERBUFFER,i)}}else if(e.texture.mipmaps.length>0?d.bindFramebuffer(l.FRAMEBUFFER,t.__webglFramebuffer[0]):d.bindFramebuffer(l.FRAMEBUFFER,t.__webglFramebuffer),t.__webglDepthbuffer===void 0)t.__webglDepthbuffer=l.createRenderbuffer(),we(t.__webglDepthbuffer,e,!1);else{let n=e.stencilBuffer?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT,r=t.__webglDepthbuffer;l.bindRenderbuffer(l.RENDERBUFFER,r),l.framebufferRenderbuffer(l.FRAMEBUFFER,n,l.RENDERBUFFER,r)}d.bindFramebuffer(l.FRAMEBUFFER,null)}let De=[];function Oe(e){return Math.min(p.maxSamples,e.samples)}function ke(e){let t=f.get(e);return e.samples>0&&u.has(`WEBGL_multisampled_render_to_texture`)===!0&&t.__useRenderToTexture!==!1}function Ae(e){let t=h.render.frame;y.get(e)!==t&&(y.set(e,t),e.update())}function je(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(Ut.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&tt(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):nt(`WebGLTextures: Unsupported texture color space:`,n)),t}function Me(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(v.width=e.naturalWidth||e.width,v.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(v.width=e.displayWidth,v.height=e.displayHeight):(v.width=e.width,v.height=e.height),v}this.allocateTextureUnit=function(){let e=ue;return e>=p.maxTextures&&tt(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+p.maxTextures),ue+=1,e},this.resetTextureUnits=function(){ue=0},this.getTextureUnits=function(){return ue},this.setTextureUnits=function(e){ue=e},this.setTexture2D=fe,this.setTexture2DArray=function(e,t){let n=f.get(e);e.isRenderTargetTexture===!1&&e.version>0&&n.__version!==e.version?xe(n,e,t):(e.isExternalTexture&&(n.__webglTexture=e.sourceTexture?e.sourceTexture:null),d.bindTexture(l.TEXTURE_2D_ARRAY,n.__webglTexture,l.TEXTURE0+t))},this.setTexture3D=function(e,t){let n=f.get(e);e.isRenderTargetTexture===!1&&e.version>0&&n.__version!==e.version?xe(n,e,t):d.bindTexture(l.TEXTURE_3D,n.__webglTexture,l.TEXTURE0+t)},this.setTextureCube=pe,this.rebindTextures=function(e,t,n){let r=f.get(e);t!==void 0&&Ce(r.__webglFramebuffer,e,e.texture,l.COLOR_ATTACHMENT0,l.TEXTURE_2D,0),n!==void 0&&Ee(e)},this.setupRenderTarget=function(e){let t=e.texture,n=f.get(e),r=f.get(t);e.addEventListener(`dispose`,ie),ne(e);let i=e.textures,a=e.isWebGLCubeRenderTarget===!0,o=i.length>1;if(o||(r.__webglTexture===void 0&&(r.__webglTexture=l.createTexture()),r.__version=t.version,h.memory.textures++),a){n.__webglFramebuffer=[];for(let e=0;e<6;e++)if(t.mipmaps.length>0){n.__webglFramebuffer[e]=[];for(let r=0;r<t.mipmaps.length;r++)n.__webglFramebuffer[e][r]=l.createFramebuffer()}else n.__webglFramebuffer[e]=l.createFramebuffer()}else{if(t.mipmaps.length>0){n.__webglFramebuffer=[];for(let e=0;e<t.mipmaps.length;e++)n.__webglFramebuffer[e]=l.createFramebuffer()}else n.__webglFramebuffer=l.createFramebuffer();if(o)for(let e=0,t=i.length;e<t;e++){let t=f.get(i[e]);t.__webglTexture===void 0&&(t.__webglTexture=l.createTexture(),h.memory.textures++)}if(e.samples>0&&ke(e)===!1){n.__webglMultisampledFramebuffer=l.createFramebuffer(),n.__webglColorRenderbuffer=[],d.bindFramebuffer(l.FRAMEBUFFER,n.__webglMultisampledFramebuffer);for(let t=0;t<i.length;t++){let r=i[t];n.__webglColorRenderbuffer[t]=l.createRenderbuffer(),l.bindRenderbuffer(l.RENDERBUFFER,n.__webglColorRenderbuffer[t]);let a=m.convert(r.format,r.colorSpace),o=m.convert(r.type),s=j(r.internalFormat,a,o,r.normalized,r.colorSpace,e.isXRRenderTarget===!0),c=Oe(e);l.renderbufferStorageMultisample(l.RENDERBUFFER,c,s,e.width,e.height),l.framebufferRenderbuffer(l.FRAMEBUFFER,l.COLOR_ATTACHMENT0+t,l.RENDERBUFFER,n.__webglColorRenderbuffer[t])}l.bindRenderbuffer(l.RENDERBUFFER,null),e.depthBuffer&&(n.__webglDepthRenderbuffer=l.createRenderbuffer(),we(n.__webglDepthRenderbuffer,e,!0)),d.bindFramebuffer(l.FRAMEBUFFER,null)}}if(a){d.bindTexture(l.TEXTURE_CUBE_MAP,r.__webglTexture),_e(l.TEXTURE_CUBE_MAP,t);for(let r=0;r<6;r++)if(t.mipmaps.length>0)for(let i=0;i<t.mipmaps.length;i++)Ce(n.__webglFramebuffer[r][i],e,t,l.COLOR_ATTACHMENT0,l.TEXTURE_CUBE_MAP_POSITIVE_X+r,i);else Ce(n.__webglFramebuffer[r],e,t,l.COLOR_ATTACHMENT0,l.TEXTURE_CUBE_MAP_POSITIVE_X+r,0);k(t)?A(l.TEXTURE_CUBE_MAP):t.mipmaps.length>0&&l.texParameteri(l.TEXTURE_CUBE_MAP,l.TEXTURE_MAX_LEVEL,t.mipmaps.length-1),d.unbindTexture()}else if(o){for(let t=0,r=i.length;t<r;t++){let r=i[t],a=f.get(r),o=l.TEXTURE_2D;(e.isWebGL3DRenderTarget||e.isWebGLArrayRenderTarget)&&(o=e.isWebGL3DRenderTarget?l.TEXTURE_3D:l.TEXTURE_2D_ARRAY),d.bindTexture(o,a.__webglTexture),_e(o,r),Ce(n.__webglFramebuffer,e,r,l.COLOR_ATTACHMENT0+t,o,0),k(r)&&A(o)}d.unbindTexture()}else{let i=l.TEXTURE_2D;if((e.isWebGL3DRenderTarget||e.isWebGLArrayRenderTarget)&&(i=e.isWebGL3DRenderTarget?l.TEXTURE_3D:l.TEXTURE_2D_ARRAY),d.bindTexture(i,r.__webglTexture),_e(i,t),t.mipmaps.length>0)for(let r=0;r<t.mipmaps.length;r++)Ce(n.__webglFramebuffer[r],e,t,l.COLOR_ATTACHMENT0,i,r);else Ce(n.__webglFramebuffer,e,t,l.COLOR_ATTACHMENT0,i,0);k(t)?A(i):t.mipmaps.length>0&&l.texParameteri(i,l.TEXTURE_MAX_LEVEL,t.mipmaps.length-1),d.unbindTexture()}e.depthBuffer&&Ee(e)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let n=0,r=t.length;n<r;n++){let r=t[n];if(k(r)&&r.mipmapsAutoUpdate===!0){let t=ee(e),n=f.get(r).__webglTexture;d.bindTexture(t,n),A(t),d.unbindTexture()}}},this.updateMultisampleRenderTarget=function(e){if(e.samples>0){if(ke(e)===!1){let t=e.textures,n=e.width,r=e.height,i=l.COLOR_BUFFER_BIT,a=e.stencilBuffer?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT,o=f.get(e),s=t.length>1;if(s)for(let e=0;e<t.length;e++)d.bindFramebuffer(l.FRAMEBUFFER,o.__webglMultisampledFramebuffer),l.framebufferRenderbuffer(l.FRAMEBUFFER,l.COLOR_ATTACHMENT0+e,l.RENDERBUFFER,null),d.bindFramebuffer(l.FRAMEBUFFER,o.__webglFramebuffer),l.framebufferTexture2D(l.DRAW_FRAMEBUFFER,l.COLOR_ATTACHMENT0+e,l.TEXTURE_2D,null,0);d.bindFramebuffer(l.READ_FRAMEBUFFER,o.__webglMultisampledFramebuffer),e.texture.mipmaps.length>0?d.bindFramebuffer(l.DRAW_FRAMEBUFFER,o.__webglFramebuffer[0]):d.bindFramebuffer(l.DRAW_FRAMEBUFFER,o.__webglFramebuffer);for(let c=0;c<t.length;c++){if(e.resolveDepthBuffer&&(e.depthBuffer&&(i|=l.DEPTH_BUFFER_BIT),e.stencilBuffer&&e.resolveStencilBuffer&&(i|=l.STENCIL_BUFFER_BIT)),s){l.framebufferRenderbuffer(l.READ_FRAMEBUFFER,l.COLOR_ATTACHMENT0,l.RENDERBUFFER,o.__webglColorRenderbuffer[c]);let e=f.get(t[c]).__webglTexture;l.framebufferTexture2D(l.DRAW_FRAMEBUFFER,l.COLOR_ATTACHMENT0,l.TEXTURE_2D,e,0)}l.blitFramebuffer(0,0,n,r,0,0,n,r,i,l.NEAREST),_===!0&&(De.length=0,De.push(l.COLOR_ATTACHMENT0+c),e.depthBuffer&&e.storeMultisampledDepthBuffer===!1&&De.push(a),l.invalidateFramebuffer(l.READ_FRAMEBUFFER,De))}if(d.bindFramebuffer(l.READ_FRAMEBUFFER,null),d.bindFramebuffer(l.DRAW_FRAMEBUFFER,null),s)for(let e=0;e<t.length;e++){d.bindFramebuffer(l.FRAMEBUFFER,o.__webglMultisampledFramebuffer),l.framebufferRenderbuffer(l.FRAMEBUFFER,l.COLOR_ATTACHMENT0+e,l.RENDERBUFFER,o.__webglColorRenderbuffer[e]);let n=f.get(t[e]).__webglTexture;d.bindFramebuffer(l.FRAMEBUFFER,o.__webglFramebuffer),l.framebufferTexture2D(l.DRAW_FRAMEBUFFER,l.COLOR_ATTACHMENT0+e,l.TEXTURE_2D,n,0)}d.bindFramebuffer(l.DRAW_FRAMEBUFFER,o.__webglMultisampledFramebuffer)}else if(e.depthBuffer&&e.storeMultisampledDepthBuffer===!1&&_){let t=e.stencilBuffer?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT;l.invalidateFramebuffer(l.DRAW_FRAMEBUFFER,[t])}}},this.setupDepthRenderbuffer=Ee,this.setupFrameBufferTexture=Ce,this.useMultisampledRTT=ke,this.dispose=function(){for(let e of C){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?oe(t):ae(t))}C.clear(),b.clear()}}function cd(e,t){function n(n,r=``){let i,a=Ut.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if(i=t.get(`WEBGL_compressed_texture_s3tc_srgb`),i!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if(i=t.get(`WEBGL_compressed_texture_s3tc`),i!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if(i=t.get(`WEBGL_compressed_texture_pvrtc`),i!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if(i=t.get(`WEBGL_compressed_texture_etc`),i!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if(i=t.get(`WEBGL_compressed_texture_astc`),i!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if(i=t.get(`EXT_texture_compression_bptc`),i!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if(i=t.get(`EXT_texture_compression_rgtc`),i!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}return{convert:n}}var ld=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,ud=`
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

}`,dd=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new pa(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new ns({vertexShader:ld,fragmentShader:ud,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new V(new Vo(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},fd=class extends ot{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,u=null,d=null,f=null,p=null,h=null,g=typeof XRWebGLBinding<`u`,_=new dd,v={},b=t.getContextAttributes(),x=null,S=null,C=[],D=[],O=new I,k=null,A=null,ee=new Vs;ee.viewport=new en;let j=new Vs;j.viewport=new en;let te=[ee,j],M=new Js,ne=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=C[e];return t===void 0&&(t=new Fn,C[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=C[e];return t===void 0&&(t=new Fn,C[e]=t),t.getGripSpace()},this.getHand=function(e){let t=C[e];return t===void 0&&(t=new Fn,C[e]=t),t.getHandSpace()};function re(e){let t=D.indexOf(e.inputSource);if(t===-1)return;let n=C[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function ie(){r.removeEventListener(`select`,re),r.removeEventListener(`selectstart`,re),r.removeEventListener(`selectend`,re),r.removeEventListener(`squeeze`,re),r.removeEventListener(`squeezestart`,re),r.removeEventListener(`squeezeend`,re),r.removeEventListener(`end`,ie),r.removeEventListener(`inputsourceschange`,ae);for(let e=0;e<C.length;e++){let t=D[e];t!==null&&(D[e]=null,C[e].disconnect(t))}ne=null,N=null,_.reset();for(let e in v)delete v[e];if(e.setRenderTarget(x),p=null,f=null,d=null,r=null,S=null,ue.stop(),n.isPresenting=!1,e.setPixelRatio(k),e.setSize(O.width,O.height,!1),A!==null){let e=A.camera;e.fov=A.fov,e.zoom=A.zoom,e.updateProjectionMatrix(),A=null}n.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&tt(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&tt(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return f===null?p:f},this.getBinding=function(){return d===null&&g&&(d=new XRWebGLBinding(r,t)),d},this.getFrame=function(){return h},this.getSession=function(){return r},this.setSession=async function(u){if(r=u,r!==null){if(x=e.getRenderTarget(),r.addEventListener(`select`,re),r.addEventListener(`selectstart`,re),r.addEventListener(`selectend`,re),r.addEventListener(`squeeze`,re),r.addEventListener(`squeezestart`,re),r.addEventListener(`squeezeend`,re),r.addEventListener(`end`,ie),r.addEventListener(`inputsourceschange`,ae),b.xrCompatible!==!0&&await t.makeXRCompatible(),k=e.getPixelRatio(),e.getSize(O),g&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;b.depth&&(o=b.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=b.stencil?E:T,a=b.stencil?y:m);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};d=this.getBinding(),f=d.createProjectionLayer(s),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),S=new nn(f.textureWidth,f.textureHeight,{format:w,type:l,depthTexture:new da(f.textureWidth,f.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:b.stencil,colorSpace:e.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let n={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:i};p=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),S=new nn(p.framebufferWidth,p.framebufferHeight,{format:w,type:l,colorSpace:e.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),ue.setContext(r),ue.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function ae(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=D.indexOf(n);r>=0&&(D[r]=null,C[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=D.indexOf(n);if(r===-1){for(let e=0;e<C.length;e++)if(e>=D.length){D.push(n),r=e;break}else if(D[e]===null){D[e]=n,r=e;break}if(r===-1)break}let i=C[r];i&&i.connect(n)}}function oe(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;_.texture!==null&&(_.depthNear>0&&(t=_.depthNear),_.depthFar>0&&(n=_.depthFar)),M.near=j.near=ee.near=t,M.far=j.far=ee.far=n,(ne!==M.near||N!==M.far)&&(r.updateRenderState({depthNear:M.near,depthFar:M.far}),ne=M.near,N=M.far),M.layers.mask=e.layers.mask|6,ee.layers.mask=M.layers.mask&-5,j.layers.mask=M.layers.mask&-3;let i=e.parent,a=M.cameras;oe(M,i);for(let e=0;e<a.length;e++)oe(a[e],i);M.projectionMatrix.copy(ee.projectionMatrix),M.projectionMatrixInverse.copy(ee.projectionMatrixInverse),A===null&&e.isPerspectiveCamera&&(A={camera:e,fov:e.fov,zoom:e.zoom}),se(e,M,i)};function se(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=ut*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(f!==null||p!==null)return s},this.setFoveation=function(e){s=e,f!==null&&(f.fixedFoveation=e),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=e)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(M)},this.getCameraTexture=function(e){return v[e]};let ce=null;function le(t,i){if(u=i.getViewerPose(c||a),h=i,u!==null){let t=u.views;p!==null&&(e.setRenderTargetFramebuffer(S,p.framebuffer),e.setRenderTarget(S));let i=!1;t.length!==M.cameras.length&&(M.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(p!==null)a=p.getViewport(r);else{let t=d.getViewSubImage(f,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(S,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(S))}let o=te[n];o===void 0&&(o=new Vs,o.layers.enable(n),o.viewport=new en,te[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(M.matrix.copy(o.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),i===!0&&M.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&g){d=n.getBinding();let e=d.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&_.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&g){e.state.unbindTexture(),d=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=v[n];e||(e=new pa,v[n]=e);let t=d.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<C.length;e++){let t=D[e],n=C[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}ce&&ce(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),h=null}let ue=new uc;ue.setAnimationLoop(le),this.setAnimationLoop=function(e){ce=e},this.dispose=function(){}}},pd=new on,md=new Rt;md.set(-1,0,0,0,1,0,0,0,1);function hd(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(t,n){n.color.getRGB(t.fogColor.value,Qo(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)}function i(e,t,n,r,i){t.isNodeMaterial?t.uniformsNeedUpdate=!1:t.isMeshBasicMaterial?a(e,t):t.isMeshLambertMaterial?(a(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshToonMaterial?(a(e,t),d(e,t)):t.isMeshPhongMaterial?(a(e,t),u(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshStandardMaterial?(a(e,t),f(e,t),t.isMeshPhysicalMaterial&&p(e,t,i)):t.isMeshMatcapMaterial?(a(e,t),m(e,t)):t.isMeshDepthMaterial?a(e,t):t.isMeshDistanceMaterial?(a(e,t),h(e,t)):t.isMeshNormalMaterial?a(e,t):t.isLineBasicMaterial?(o(e,t),t.isLineDashedMaterial&&s(e,t)):t.isPointsMaterial?c(e,t,n,r):t.isSpriteMaterial?l(e,t):t.isShadowMaterial?(e.color.value.copy(t.color),e.opacity.value=t.opacity):t.isShaderMaterial&&(t.uniformsNeedUpdate=!1)}function a(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(pd.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(md),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function o(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}function s(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}function c(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function l(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function u(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}function d(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}function f(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function p(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}function m(e,t){t.matcap&&(e.matcap.value=t.matcap)}function h(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:i}}function gd(e,t,n,r){let i={},a={};function o(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])}function s(e,n){let o=i[e.id];o===void 0&&(m(e),o=c(e),i[e.id]=o,e.addEventListener(`dispose`,g));let s=n.program;r.updateUBOMapping(e,s);let u=t.render.frame;a[e.id]!==u&&(l(e),a[e.id]=u)}function c(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}function l(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)u(t[n],e,n,a);else u(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function u(t,n,r,i){if(f(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=h(i,!0);d(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else d(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function d(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function f(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)p(i[n],e,n)===!0&&(t=!0);return t}return p(i,r,a)}function p(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function m(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=h(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function h(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?tt(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):tt(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function g(t){let n=t.target;n.removeEventListener(`dispose`,g),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}function _(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}return{bind:o,update:s,dispose:_}}var _d=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),vd=null;function yd(){return vd===null&&(vd=new Di(_d,16,16,k,g),vd.name=`DFG_LUT`,vd.minFilter=o,vd.magFilter=o,vd.wrapS=t,vd.wrapT=t,vd.generateMipmaps=!1,vd.needsUpdate=!0),vd}var bd=class{constructor(e={}){let{canvas:t=Ze(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:u=!1,powerPreference:d=`default`,failIfMajorPerformanceCaveat:p=!1,reversedDepthBuffer:h=!1,outputBufferType:b=l}=e;this.isWebGLRenderer=!0;let x;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);x=n.getContextAttributes().alpha}else x=a;let S=b,C=new Set([ee,A,O]),w=new Set([l,m,f,y,_,v]),T=new Uint32Array(4),E=new Int32Array(4),D={textures:[],min:[],max:[],resolution:[]},k=null,j=null,te=[],M=[],ne=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let N=this,re=!1,ie=null,ae=null,oe=null,se=null;this._outputColorSpace=Be;let ce=0,le=0,ue=null,de=-1,fe=null,pe=new en,me=new en,he=null,ge=new z(0),_e=0,ve=t.width,ye=t.height,be=1,xe=null,Se=null,Ce=new en(0,0,ve,ye),we=new en(0,0,ve,ye),Te=!1,Ee=new Bi,De=new Hi,Oe=!1,ke=!1,Ae=new on,je=new L,Me=new en,Ne={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Pe=!1;function Fe(){return ue===null?be:1}let P=n;function Ie(e,n){return t.getContext(e,n)}let Le,Re,F,ze,Ve,He,Ue,We,Ge,Ke,Je,Ye,Xe,Qe,et,rt,at,ot,st,ct,lt,ut,dt;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:u,powerPreference:d,failIfMajorPerformanceCaveat:p};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r187`),t.addEventListener(`webglcontextlost`,mt,!1),t.addEventListener(`webglcontextrestored`,ht,!1),t.addEventListener(`webglcontextcreationerror`,gt,!1),P===null){let t=`webgl2`;if(P=Ie(t,e),P===null)throw Ie(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}ft()}catch(e){throw t.removeEventListener(`webglcontextlost`,mt,!1),t.removeEventListener(`webglcontextrestored`,ht,!1),t.removeEventListener(`webglcontextcreationerror`,gt,!1),nt(`WebGLRenderer: `+e.message),e}function ft(){Le=new Bc(P),Le.init(),lt=new cd(P,Le),Re=new bc(P,Le,e,lt),F=new od(P,Le),Re.reversedDepthBuffer&&h&&F.buffers.depth.setReversed(!0),ae=P.createFramebuffer(),oe=P.createFramebuffer(),se=P.createFramebuffer(),ze=new Uc(P),Ve=new Bu,He=new sd(P,Le,F,Ve,Re,lt,ze),Ue=new zc(N),We=new dc(P),ut=new vc(P,We),Ge=new Vc(P,We,ze,ut),Ke=new Gc(P,Ge,We,ut,ze),ot=new Wc(P,Re,He),et=new xc(Ve),Je=new zu(N,Ue,Le,Re,ut,et),Ye=new hd(N,Ve),Xe=new Wu,Qe=new Zu(Le),at=new _c(N,Ue,F,Ke,x,s),rt=new ad(N,Ke,Re),dt=new gd(P,ze,Re,F),st=new yc(P,Le,ze),ct=new Hc(P,Le,ze),ze.programs=Je.programs,N.capabilities=Re,N.extensions=Le,N.properties=Ve,N.renderLists=Xe,N.shadowMap=rt,N.state=F,N.info=ze}S!==1009&&(ne=new qc(S,t.width,t.height,o,r,i));let pt=new fd(N,P);this.xr=pt,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){let e=Le.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=Le.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return be},this.setPixelRatio=function(e){e!==void 0&&(be=e,this.setSize(ve,ye,!1))},this.getSize=function(e){return e.set(ve,ye)},this.setSize=function(e,n,r=!0){pt.isPresenting?tt(`WebGLRenderer: Can't change size while VR device is presenting.`):(ve=e,ye=n,t.width=Math.floor(e*be),t.height=Math.floor(n*be),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),ne!==null&&ne.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(ve*be,ye*be).floor()},this.setDrawingBufferSize=function(e,n,r){ve=e,ye=n,be=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(S===1009)nt(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){tt(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}ne.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(pe)},this.getViewport=function(e){return e.copy(Ce)},this.setViewport=function(e,t,n,r){e.isVector4?Ce.set(e.x,e.y,e.z,e.w):Ce.set(e,t,n,r),F.viewport(pe.copy(Ce).multiplyScalar(Fe()).round())},this.getScissor=function(e){return e.copy(we)},this.setScissor=function(e,t,n,r){e.isVector4?we.set(e.x,e.y,e.z,e.w):we.set(e,t,n,r),F.scissor(me.copy(we).multiplyScalar(Fe()).round())},this.getScissorTest=function(){return Te},this.setScissorTest=function(e){F.setScissorTest(Te=e)},this.setOpaqueSort=function(e){xe=e},this.setTransparentSort=function(e){Se=e},this.getClearColor=function(e){return e.copy(at.getClearColor())},this.setClearColor=function(){at.setClearColor(...arguments)},this.getClearAlpha=function(){return at.getClearAlpha()},this.setClearAlpha=function(){at.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(ue!==null){let t=ue.texture.format;e=C.has(t)}if(e){let e=ue.texture.type,t=w.has(e),n=at.getClearColor(),r=at.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(T[0]=i,T[1]=a,T[2]=o,T[3]=r,P.clearBufferuiv(P.COLOR,0,T)):(E[0]=i,E[1]=a,E[2]=o,E[3]=r,P.clearBufferiv(P.COLOR,0,E))}else r|=P.COLOR_BUFFER_BIT}t&&(r|=P.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&P.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),ie=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,mt,!1),t.removeEventListener(`webglcontextrestored`,ht,!1),t.removeEventListener(`webglcontextcreationerror`,gt,!1),at.dispose(),Xe.dispose(),Qe.dispose(),He.dispose(),Ve.dispose(),Ue.dispose(),Ke.dispose(),Ge.dispose(),ut.dispose(),dt.dispose(),Je.dispose(),pt.dispose(),pt.removeEventListener(`sessionstart`,Ct),pt.removeEventListener(`sessionend`,wt),Tt.stop()};function mt(e){e.preventDefault(),$e(`WebGLRenderer: Context Lost.`),re=!0}function ht(){$e(`WebGLRenderer: Context Restored.`),re=!1;let e=ze.autoReset,t=rt.enabled,n=rt.autoUpdate,r=rt.needsUpdate,i=rt.type;ft(),ze.autoReset=e,rt.enabled=t,rt.autoUpdate=n,rt.needsUpdate=r,rt.type=i}function gt(e){nt(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function _t(e){let t=e.target;t.removeEventListener(`dispose`,_t),vt(t)}function vt(e){yt(e),Ve.remove(e)}function yt(e){let t=Ve.get(e).programs;t!==void 0&&(t.forEach(function(e){Je.releaseProgram(e)}),e.isShaderMaterial&&Je.releaseShaderCache(e))}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=Ne);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=Ft(e,t,n,r,i);F.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if(c=Ge.getWireframeAttribute(n),c===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;ut.setup(i,r,s,n,c);let h,g=st;if(c!==null&&(h=We.get(c),g=ct,g.setIndex(h)),i.isMesh)r.wireframe===!0?(F.setLineWidth(r.wireframeLinewidth*Fe()),g.setMode(P.LINES)):g.setMode(P.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),F.setLineWidth(e*Fe()),i.isLineSegments?g.setMode(P.LINES):i.isLineLoop?g.setMode(P.LINE_LOOP):g.setMode(P.LINE_STRIP)}else i.isPoints?g.setMode(P.POINTS):i.isSprite&&g.setMode(P.TRIANGLES);if(i.isBatchedMesh){if(Le.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?We.get(c).bytesPerElement:1,o=Ve.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(P,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function bt(e,t,n,r){ie!==null&&e.isNodeMaterial&&ie.setObject(r,e),Oe===!0&&et.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,Mt(e,t,r),e.side=0,e.needsUpdate=!0,Mt(e,t,r),e.side=2):Mt(e,t,r)}this.compile=function(e,t,n=null){n===null&&(n=e),ie!==null&&ie.renderStart(e,t,n),j=Qe.get(n),j.init(t),M.push(j),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(j.pushLight(e),e.castShadow&&j.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(j.pushLight(e),e.castShadow&&j.pushShadow(e))}),j.setupLights(),ie!==null&&ie.updateLights(j.state.lightsArray),ke=this.localClippingEnabled,Oe=et.init(this.clippingPlanes,ke),Oe===!0&&et.setGlobalState(this.clippingPlanes,t),ie!==null&&rt.render(j.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];bt(o,n,t,e),r.add(o)}else bt(i,n,t,e),r.add(i)}}),j=M.pop(),ie!==null&&ie.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=Ve.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}Le.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let xt=null;function St(e){xt&&xt(e)}function Ct(){Tt.stop()}function wt(){Tt.start()}let Tt=new uc;Tt.setAnimationLoop(St),typeof self<`u`&&Tt.setContext(self),this.setAnimationLoop=function(e){xt=e,pt.setAnimationLoop(e),e===null?Tt.stop():Tt.start()},pt.addEventListener(`sessionstart`,Ct),pt.addEventListener(`sessionend`,wt),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){nt(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(re===!0)return;ie!==null&&ie.renderStart(e,t);let n=pt.enabled===!0&&pt.isPresenting===!0,r=ne!==null&&(ue===null||n)&&ne.begin(N,ue);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),pt.enabled===!0&&pt.isPresenting===!0&&(ne===null||ne.isCompositing()===!1)&&(pt.cameraAutoUpdate===!0&&pt.updateCamera(t),t=pt.getCamera()),e.isScene===!0&&e.onBeforeRender(N,e,t,ue),j=Qe.get(e,M.length),j.init(t),j.state.textureUnits=He.getTextureUnits(),M.push(j),Ae.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?De.setFromArrayCamera(t):Ee.setFromProjectionMatrix(Ae,qe,t.reversedDepth),ke=this.localClippingEnabled,Oe=et.init(this.clippingPlanes,ke),k=Xe.get(e,te.length),k.init(),te.push(k),this.info.render.frame++,pt.enabled===!0&&pt.isPresenting===!0){let e=N.xr.getDepthSensingMesh();e!==null&&Et(e,t,-1/0,N.sortObjects)}Et(e,t,0,N.sortObjects),k.finish(),ie!==null&&ie.updateLights(j.state.lightsArray),N.sortObjects===!0&&k.sort(xe,Se),Pe=pt.enabled===!1||pt.isPresenting===!1||pt.hasDepthSensing()===!1,Pe&&at.addToRenderList(k,e),this.info.autoReset===!0&&this.info.reset(),Oe===!0&&et.beginShadows();let i=j.state.shadowsArray;if(rt.render(i,e,t),Oe===!0&&et.endShadows(),(r&&ne.hasRenderPass())===!1){let n=k.opaque,r=k.transmissive;if(j.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)Ot(n,r,e,i[t]);Pe&&at.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];Dt(k,e,n,n.viewport)}}else r.length>0&&Ot(n,r,e,t),Pe&&at.render(e),Dt(k,e,t)}ue!==null&&le===0&&(He.updateMultisampleRenderTarget(ue),He.updateRenderTargetMipmap(ue)),r&&ne.end(N),e.isScene===!0&&e.onAfterRender(N,e,t),ut.resetDefaultState(),de=-1,fe=null,M.pop(),M.length>0?(j=M[M.length-1],He.setTextureUnits(j.state.textureUnits),Oe===!0&&et.setGlobalState(N.clippingPlanes,j.state.camera)):j=null,te.pop(),k=te.length>0?te[te.length-1]:null,ie!==null&&ie.renderEnd()};function Et(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)j.pushLight(e),e.castShadow&&j.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?De:Ee;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&Me.setFromMatrixPosition(e.matrixWorld).applyMatrix4(Ae);let i=Ke.update(e),a=e.material;a.visible&&k.push(e,i,a,n,Me.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?De:Ee;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=Ke.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),Me.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),Me.copy(e.boundingSphere.center)),Me.applyMatrix4(e.matrixWorld).applyMatrix4(Ae)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&k.push(e,i,c,n,Me.z,s,t)}}else a.visible&&k.push(e,i,a,n,Me.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)Et(i[e],t,n,r)}function Dt(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;j.setupLightsView(n),Oe===!0&&et.setGlobalState(N.clippingPlanes,n),r&&F.viewport(pe.copy(r)),i.length>0&&kt(i,t,n),a.length>0&&kt(a,t,n),o.length>0&&kt(o,t,n),F.buffers.depth.setTest(!0),F.buffers.depth.setMask(!0),F.buffers.color.setMask(!0),F.setPolygonOffset(!1)}function Ot(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(j.state.transmissionRenderTarget[r.id]===void 0){let e=Le.has(`EXT_color_buffer_half_float`)||Le.has(`EXT_color_buffer_float`);j.state.transmissionRenderTarget[r.id]=new nn(1,1,{generateMipmaps:!0,type:e?g:l,minFilter:c,samples:Math.max(4,Re.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Ut.workingColorSpace})}let a=j.state.transmissionRenderTarget[r.id],o=r.viewport||pe;a.setSize(o.z*N.transmissionResolutionScale,o.w*N.transmissionResolutionScale);let s=N.getRenderTarget(),u=N.getActiveCubeFace(),d=N.getActiveMipmapLevel();N.setRenderTarget(a),N.getClearColor(ge),_e=N.getClearAlpha(),_e<1&&N.setClearColor(0xffffff,.5),N.clear(),Pe&&at.render(n);let f=N.toneMapping;N.toneMapping=0;let p=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),j.setupLightsView(r),Oe===!0&&et.setGlobalState(N.clippingPlanes,r),kt(e,n,r),He.updateMultisampleRenderTarget(a),He.updateRenderTargetMipmap(a),Le.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,At(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(He.updateMultisampleRenderTarget(a),He.updateRenderTargetMipmap(a))}N.setRenderTarget(s,u,d),N.setClearColor(ge,_e),p!==void 0&&(r.viewport=p),N.toneMapping=f}function kt(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&At(o,t,n,s,l,c)}}function At(e,t,n,r,i,a){ie!==null&&i.isNodeMaterial&&ie.setObject(e,i),e.onBeforeRender(N,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(N,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,N.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,N.renderBufferDirect(n,t,r,i,e,a),i.side=2):N.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(N,t,n,r,i,a)}function jt(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function Mt(e,t,n){t.isScene!==!0&&(t=Ne);let r=Ve.get(e),i=j.state.lights,a=j.state.shadowsArray,o=i.state.version,s=Je.getParameters(e,i.state,a,t,n,j.state.lightProbeGridArray),c=Je.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=Ue.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,_t),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return I(e,s),d}else s.uniforms=Je.getUniforms(e),ie!==null&&e.isNodeMaterial&&ie.build(e,n,s),e.onBeforeCompile(s,N),d=Je.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=et.uniform),I(e,s),r.needsLights=Lt(e),r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.lightProbe.value=i.state.probe,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=jt(j.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function Nt(e,t,n,r,i){let a=Ve.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=Mt(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}function Pt(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=nu.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function I(e,t){let n=Ve.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function Ft(e,t,n,r,i){t.isScene!==!0&&(t=Ne),He.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=ue===null?N.outputColorSpace:ue.isXRRenderTarget===!0?ue.texture.colorSpace:Ut.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=Ue.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(ue===null||ue.isXRRenderTarget===!0)&&(h=N.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=Ve.get(r),y=j.state.lights;if(Oe===!0&&(ke===!0||e!==fe)){let t=e===fe&&r.id===de;et.setState(r,e,t)}let b=!1,x=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==y.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?b=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==et.numPlanes||v.numIntersection!==et.numIntersection)?b=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===jt(j.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(x=!0):b=!0:b=!0:(b=!0,v.__version=r.version);let S=v.currentProgram;(b===!0||x===!0)&&(S=x===!0?Nt(r,t,i,s,h):Mt(r,t,i),ie&&r.isNodeMaterial&&ie.onUpdateProgram(r,S,v));let C=!1,w=!1,T=!1,E=S.getUniforms(),O=v.uniforms;if(F.useProgram(S.program)&&(C=!0,w=!0,T=!0),r.id!==de&&(de=r.id,w=!0),C||fe!==e){F.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),E.setValue(P,`projectionMatrix`,e.projectionMatrix),E.setValue(P,`viewMatrix`,e.matrixWorldInverse);let t=E.map.cameraPosition;t!==void 0&&t.setValue(P,je.setFromMatrixPosition(e.matrixWorld)),Re.logarithmicDepthBuffer&&E.setValue(P,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&E.setValue(P,`isOrthographic`,e.isOrthographicCamera===!0),fe!==e&&(fe=e,w=!0,T=!0)}if(v.needsLights&&(y.state.sunShadowMap.length>0&&E.setValue(P,`sunShadowMap`,y.state.sunShadowMap,He),y.state.directionalShadowMap.length>0&&E.setValue(P,`directionalShadowMap`,y.state.directionalShadowMap,He),y.state.spotShadowMap.length>0&&E.setValue(P,`spotShadowMap`,y.state.spotShadowMap,He),y.state.pointShadowMap.length>0&&E.setValue(P,`pointShadowMap`,y.state.pointShadowMap,He)),i.isSkinnedMesh){E.setOptional(P,i,`bindMatrix`),E.setOptional(P,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),E.setValue(P,`boneTexture`,e.boneTexture,He))}i.isBatchedMesh&&(E.setOptional(P,i,`batchingTexture`),E.setValue(P,`batchingTexture`,i._matricesTexture,He),E.setOptional(P,i,`batchingIdTexture`),E.setValue(P,`batchingIdTexture`,i._indirectTexture,He),E.setOptional(P,i,`batchingColorTexture`),i._colorsTexture!==null&&E.setValue(P,`batchingColorTexture`,i._colorsTexture,He));let k=n.morphAttributes;if((k.position!==void 0||k.normal!==void 0||k.color!==void 0)&&ot.update(i,n,S),(w||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,E.setValue(P,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(O.envMapIntensity.value=t.environmentIntensity),O.dfgLUT!==void 0&&(O.dfgLUT.value=yd()),w){if(E.setValue(P,`toneMappingExposure`,N.toneMappingExposure),v.needsLights&&It(O,T),a&&r.fog===!0&&Ye.refreshFogUniforms(O,a),Ye.refreshMaterialUniforms(O,r,be,ye,j.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=D,t=0;for(let n of j.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,t++);for(let n in e)e[n].length=t;O.probesSH.value=e.textures,O.probesMin.value=e.min,O.probesMax.value=e.max,O.probesResolution.value=e.resolution}nu.upload(P,Pt(v),O,He)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(nu.upload(P,Pt(v),O,He),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&E.setValue(P,`center`,i.center),E.setValue(P,`modelViewMatrix`,i.modelViewMatrix),E.setValue(P,`normalMatrix`,i.normalMatrix),E.setValue(P,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];dt.update(n,S),dt.bind(n,S)}}return S}function It(e,t){e.ambientLightColor.needsUpdate=t,e.lightProbe.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}function Lt(e){return e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0}this.getActiveCubeFace=function(){return ce},this.getActiveMipmapLevel=function(){return le},this.getRenderTarget=function(){return ue},this.setRenderTargetTextures=function(e,t,n){let r=Ve.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),Ve.get(e.texture).__webglTexture=t,Ve.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=Ve.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){ue=e,ce=t,le=n;let r=null,i=!1,a=!1;if(e){let o=Ve.get(e);if(o.__useDefaultFramebuffer!==void 0){F.bindFramebuffer(P.FRAMEBUFFER,o.__webglFramebuffer),pe.copy(e.viewport),me.copy(e.scissor),he=e.scissorTest,F.viewport(pe),F.scissor(me),F.setScissorTest(he),de=-1;return}if(o.__webglFramebuffer===void 0)He.setupRenderTarget(e);else if(o.__hasExternalTextures)He.rebindTextures(e,Ve.get(e.texture).__webglTexture,Ve.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&Ve.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);He.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=Ve.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&He.useMultisampledRTT(e)===!1?Ve.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,pe.copy(e.viewport),me.copy(e.scissor),he=e.scissorTest}else pe.copy(Ce).multiplyScalar(be).floor(),me.copy(we).multiplyScalar(be).floor(),he=Te;if(n!==0&&(r=ae),F.bindFramebuffer(P.FRAMEBUFFER,r)&&F.drawBuffers(e,r),F.viewport(pe),F.scissor(me),F.setScissorTest(he),i){let r=Ve.get(e.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a){let r=t;for(let t=0;t<e.textures.length;t++){let i=Ve.get(e.textures[t]);P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=Ve.get(e.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,t.__webglTexture,n)}de=-1};function Rt(e){let t=Ve.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=Re.textureFormatReadable(e.format),t.__typeReadable=Re.textureTypeReadable(e.type)),t}this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){nt(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=Ve.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){F.bindFramebuffer(P.FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+s);let u=Rt(o);if(u.__formatReadable===!1){nt(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){nt(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&P.readPixels(t,n,r,i,lt.convert(c),lt.convert(l),a)}finally{let e=ue===null?null:Ve.get(ue).__webglFramebuffer;F.bindFramebuffer(P.FRAMEBUFFER,e)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=Ve.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){F.bindFramebuffer(P.FRAMEBUFFER,c);let o=e.textures[s],l=o.format,u=o.type;e.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+s);let d=Rt(o);if(d.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(d.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let f=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,f),P.bufferData(P.PIXEL_PACK_BUFFER,a.byteLength,P.STREAM_READ),P.readPixels(t,n,r,i,lt.convert(l),lt.convert(u),0),P.bindBuffer(P.PIXEL_PACK_BUFFER,null);let p=ue===null?null:Ve.get(ue).__webglFramebuffer;F.bindFramebuffer(P.FRAMEBUFFER,p);let m=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await it(P,m,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,f),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,a),P.bindBuffer(P.PIXEL_PACK_BUFFER,null),P.deleteBuffer(f),P.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;He.setTexture2D(e,0),P.copyTexSubImage2D(P.TEXTURE_2D,n,0,0,o,s,i,a),F.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(h.width*t),s=Math.floor(h.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,l=0,u=0,d=0}r===null?(f=0,p=0,m=0):(f=r.x,p=r.y,m=r.z);let g=lt.convert(t.format),_=lt.convert(t.type),v;t.isData3DTexture?(He.setTexture3D(t,0),v=P.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(He.setTexture2DArray(t,0),v=P.TEXTURE_2D_ARRAY):(He.setTexture2D(t,0),v=P.TEXTURE_2D),F.activeTexture(P.TEXTURE0),F.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,t.flipY),F.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),F.pixelStorei(P.UNPACK_ALIGNMENT,t.unpackAlignment);let y=F.getParameter(P.UNPACK_ROW_LENGTH),b=F.getParameter(P.UNPACK_IMAGE_HEIGHT),x=F.getParameter(P.UNPACK_SKIP_PIXELS),S=F.getParameter(P.UNPACK_SKIP_ROWS),C=F.getParameter(P.UNPACK_SKIP_IMAGES);F.pixelStorei(P.UNPACK_ROW_LENGTH,h.width),F.pixelStorei(P.UNPACK_IMAGE_HEIGHT,h.height),F.pixelStorei(P.UNPACK_SKIP_PIXELS,l),F.pixelStorei(P.UNPACK_SKIP_ROWS,u),F.pixelStorei(P.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=Ve.get(e),r=Ve.get(t),h=Ve.get(n.__renderTarget),g=Ve.get(r.__renderTarget);F.bindFramebuffer(P.READ_FRAMEBUFFER,h.__webglFramebuffer),F.bindFramebuffer(P.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Ve.get(e).__webglTexture,i,d+n),P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Ve.get(t).__webglTexture,a,m+n)),P.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,P.DEPTH_BUFFER_BIT,P.NEAREST);F.bindFramebuffer(P.READ_FRAMEBUFFER,null),F.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||Ve.has(e)){let n=Ve.get(e),r=Ve.get(t);F.bindFramebuffer(P.READ_FRAMEBUFFER,oe),F.bindFramebuffer(P.DRAW_FRAMEBUFFER,se);for(let e=0;e<c;e++)w?P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):P.framebufferTexture2D(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,n.__webglTexture,i),T?P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):P.framebufferTexture2D(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,r.__webglTexture,a),i===0?T?P.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):P.copyTexSubImage2D(v,a,f,p,l,u,o,s):P.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,P.COLOR_BUFFER_BIT,P.NEAREST);F.bindFramebuffer(P.READ_FRAMEBUFFER,null),F.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?P.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?P.compressedTexSubImage3D(v,a,f,p,m,o,s,c,g,h.data):P.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):P.texSubImage2D(P.TEXTURE_2D,a,f,p,o,s,g,_,h);F.pixelStorei(P.UNPACK_ROW_LENGTH,y),F.pixelStorei(P.UNPACK_IMAGE_HEIGHT,b),F.pixelStorei(P.UNPACK_SKIP_PIXELS,x),F.pixelStorei(P.UNPACK_SKIP_ROWS,S),F.pixelStorei(P.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&P.generateMipmap(v),F.unbindTexture()},this.initRenderTarget=function(e){Ve.get(e).__webglFramebuffer===void 0&&He.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?He.setTextureCube(e,0):e.isData3DTexture?He.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?He.setTexture2DArray(e,0):He.setTexture2D(e,0),F.unbindTexture()},this.resetState=function(){ce=0,le=0,ue=null,F.reset(),ut.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return qe}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Ut._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ut._getUnpackColorSpace()}};function xd(e){return{x:-Math.sin(e),z:-Math.cos(e)}}var Sd=3.5,Cd=.75,wd=.5,Td=[0,.7],Ed=1.8,Dd=1.4,Od=3,kd=.6;function Ad(e,t,n,r){if(e.departParfait&&n-r<.8&&n>=.8&&(e.turbo=Ed,e.dernierTurbo={quoi:`depart`,temps:n}),t.vent){let r=pf(e.cap-Ld(t.vent,n)),i=Math.PI-Math.abs(r)<kd,a=r>=0?1:-1;i?e.faceDebut===void 0&&(e.faceDebut=n):(e.faceDebut!==void 0&&e.bord!==void 0&&a!==e.bord&&n-e.faceDebut<1.3&&(e.turbo=Math.max(e.turbo??0,Dd),e.dernierTurbo={quoi:`virement`,temps:n}),e.faceDebut=void 0,e.bord=a)}}var jd={nom:`classique`,vitesseMax:16,acceleration:5,deceleration:4,vitesseApresChoc:3,rotation:1.5,rotationMin:.6,freinageVirage:.4,decelerationVirage:4,rayonBateau:2.2,allure:[-.0625,.475,-.2125,0],derive:1,tirantEau:`moyen`,vision:1},Md={nom:`éclaireur`,vitesseMax:15,acceleration:9,deceleration:5,vitesseApresChoc:5,rotation:2.3,rotationMin:.7,freinageVirage:.3,decelerationVirage:3,rayonBateau:1.8,allure:[-.0119,.2977,-.2405,.0856],derive:1.15,tirantEau:`faible`,vision:1.35},Nd={nom:`galion`,vitesseMax:19,acceleration:2.2,deceleration:1.8,vitesseApresChoc:2,rotation:.65,rotationMin:.5,freinageVirage:.5,decelerationVirage:2.5,rayonBateau:3.4,allure:[-.2744,.5795,-.1015,-.0532],calme:.9,derive:.55,tirantEau:`fort`,vision:.8},Pd={classique:jd,eclaireur:Md,galion:Nd};({...jd});var Fd=1100;function Id(e,t,n){return{x:e,z:t,cap:n,vitesse:0,temps:0,boueesPassees:0,leviers:[]}}function Ld(e,t){if(!e.variation)return e.angle;let{amplitude:n,periode:r}=e.variation;return e.angle+n*Math.sin(t/r*Math.PI*2)}function Rd(e,t,n,r=jd){if(!e)return r.calme??1;let i=t-Ld(e,n),[a,o,s,c]=r.allure,l=a+o*Math.cos(i)+s*Math.cos(2*i);return c!==0&&(l+=c*Math.cos(3*i)),1+e.force*l}function zd(e){if(e>=1)return 0;let t=1-e*e;return t*t}function Bd(e,t){if(!e.deplacement)return e;let n=t%e.deplacement.periode;return{x:e.x+e.deplacement.vx*n,z:e.z+e.deplacement.vz*n}}function Vd(e,t,n,r=0){let i=0,a=0;for(let o of e){let e=xd(o.angle),s=Bd(o,r),c=t-s.x,l=n-s.z;if(o.courbure){let t=o.longueur/2,n=c*e.x+l*e.z,r=Math.abs(n)/t;if(r>=1)continue;let s=o.courbure/o.longueur,u=c*-e.z+l*e.x,d=-s*n,f=Math.sqrt(1+d*d),p=Math.abs(u-s/2*(t*t-n*n))/f/(o.largeur/2);if(p>=1)continue;let m=r<.75?1:zd((r-.75)/.25),h=o.force*zd(p)*m/f;i+=(e.x-e.z*d)*h,a+=(e.z+e.x*d)*h;continue}let u=Math.abs(c*e.x+l*e.z)/(o.longueur/2),d=Math.abs(c*-e.z+l*e.x)/(o.largeur/2);if(u>=1||d>=1)continue;let f=u<.75?1:zd((u-.75)/.25),p=o.force*zd(d)*f;i+=e.x*p,a+=e.z*p}return{x:i,z:a}}function Hd(e,t){return e<=0?{x:0,z:0}:{x:e*4.5*Math.sin(t*.8)*Math.sin(t*.23+1),z:e*2.5*Math.sin(t*.55+2)}}function Ud(e,t){return e?Math.sin(t/e.periode*Math.PI*2+e.phase):1}function Wd(e,t,n){return e.emerge!==void 0&&Ud(t,n)<e.emerge}function Gd(e,t){let n=t/e.periode*Math.PI*2+e.phase;return e.cercle?{x:e.x+e.ax*Math.cos(n),z:e.z+e.az*Math.sin(n)}:{x:e.x+e.ax*Math.sin(n),z:e.z+e.az*Math.sin(n)}}function Kd(e,t){return((t+e.phase)%e.periode+e.periode)%e.periode<e.duree}function qd(e,t){if(!e.sauts||e.sauts.length===0)return e;let n=e.sauts.length,r=(Math.floor((t+e.phase)/e.periode)%n+n)%n;return{x:e.x+e.sauts[r].dx,z:e.z+e.sauts[r].dz}}function Jd(e,t){let n=t%e.periode;return{x:e.x+e.vx*n,z:e.z+e.vz*n}}function Yd(e,t,n,r){let i=e.leviers?.[t];if(!i)return!1;for(let a of[r[t],e.leviersExternes?.[t]])if(a!=null&&n>=a&&n<a+i.duree)return!0;return!1}function Xd(e,t,n,r){let i=e.portes?.[t];if(!i||i.cycle&&((n+i.cycle.phase)%i.cycle.periode+i.cycle.periode)%i.cycle.periode<i.cycle.ouverte)return!0;let a=e.leviers??[];for(let i=0;i<a.length;i++)if(a[i].porte===t&&Yd(e,i,n,r))return!0;return!1}function Zd(e,t,n,r){return Kd(t,n)?t.levier===void 0||!Yd(e,t.levier,n,r):!1}function Qd(e,t,n,r,i){let a=e.x-t,o=e.z-n,s=Math.hypot(a,o),c=r+i.rayonBateau;return s<c&&s>0&&(e.x=t+a/s*c,e.z=n+o/s*c,e.vitesse=Math.min(e.vitesse,i.vitesseApresChoc),!0)}var $d=1.6;function ef(e,t,n){let r=xd(t.angle),i=t.x-r.x*t.longueur/2,a=t.z-r.z*t.longueur/2,o=Math.max(0,Math.min(t.longueur,(e.x-i)*r.x+(e.z-a)*r.z));return Qd(e,i+r.x*o,a+r.z*o,$d/2,n)}function tf(e,t){return Math.sin(Math.PI*t**(e.catapulte?1.36:.6))*(1-t*.3)}function nf(e,t,n){let r=0,i=0;for(let a of e){let e=t-a.x,o=n-a.z,s=Math.hypot(e,o);if(s>=a.rayon||s===0)continue;let c=s/a.rayon,l=a.force*tf(a,c),u=a.force*.3*(1-c);r+=-o/s*l*a.sens-e/s*u,i+=e/s*l*a.sens-o/s*u}return{x:r,z:i}}var rf=.2,af=.3,of={faible:.9,moyen:.5,fort:0};function sf(e,t,n,r,i=jd){let a=i;e.temps+=n;let o=e.temps,s=Math.min(1,Math.abs(t)),c=s*s,l=a.vitesseMax*Rd(r.vent,e.cap,o,a)*(1-a.freinageVirage*c),u=a.acceleration;if(r.fun&&(Ad(e,r,o,n),e.turbo&&e.turbo>0&&(l*=1.35,u*=Od,e.turbo=Math.max(0,e.turbo-n))),r.hautsFonds)for(let t of r.hautsFonds)a.tirantEau===`fort`||Wd(t,r.maree,o)||Math.hypot(e.x-t.x,e.z-t.z)<t.rayon&&(l*=of[a.tirantEau]);if(r.risees)for(let t of r.risees){let n=Jd(t,o),r=Math.hypot(e.x-n.x,e.z-n.z)/t.rayon;r<1&&(l*=1+t.bonus*zd(r))}if(r.aspiration&&(l*=1+r.aspiration),r.tourbillons)for(let t of r.tourbillons){let n=e.x-t.x,r=e.z-t.z,i=Math.hypot(n,r);if(i<t.rayon*(t.catapulte?af:rf))l*=.45;else if(t.catapulte&&i<t.rayon){let a=tf(t,i/t.rayon),o=xd(e.cap),s=(-r/i*o.x+n/i*o.z)*t.sens;s>0&&(l*=1+t.catapulte*s*a)}}e.vitesse=e.vitesse<l?Math.min(l,e.vitesse+u*n):Math.max(l,e.vitesse-(a.deceleration+a.decelerationVirage*c)*n);let d=Math.min(1,e.vitesse/a.vitesseMax),f=a.rotation*(a.rotationMin+(1-a.rotationMin)*d);e.cap-=Math.max(-1,Math.min(1,t))*f*n;let p=xd(e.cap),m=Vd(r.courants,e.x,e.z,o),h=Hd(r.houle,o);if(a.derive===1&&!r.tourbillons)e.x+=(p.x*e.vitesse+m.x+h.x)*n,e.z+=(p.z*e.vitesse+m.z+h.z)*n;else{let t=r.tourbillons?nf(r.tourbillons,e.x,e.z):{x:0,z:0};e.x+=(p.x*e.vitesse+(m.x+h.x+t.x)*a.derive)*n,e.z+=(p.z*e.vitesse+(m.z+h.z+t.z)*a.derive)*n}let g=!1;for(let t of r.obstacles)Qd(e,t.x,t.z,t.rayon,a)&&(g=!0);if(r.hautsFonds)for(let t of r.hautsFonds)(a.tirantEau===`fort`||Wd(t,r.maree,o))&&Qd(e,t.x,t.z,t.rayon,a)&&(g=!0);if(r.mobiles)for(let t of r.mobiles){let n=Gd(t,o);Qd(e,n.x,n.z,t.rayon,a)&&(g=!0)}if(r.dangers)for(let t of r.dangers){if(!Zd(r,t,o,e.leviers))continue;let i=qd(t,o);if(t.eclabousse){let r=Math.hypot(e.x-i.x,e.z-i.z);if(r>=t.rayon+a.rayonBateau)continue;if(Kd(t,o-n))e.vitesse*=1-wd*n;else{let n=Math.max(0,Math.min(1,(r-Sd)/Math.max(1e-6,t.rayon+a.rayonBateau-Sd)));e.vitesse*=1-(Cd+-.55*n),g=!0}}else Qd(e,i.x,i.z,t.rayon,a)&&(g=!0)}r.leviers&&r.leviers.forEach((t,n)=>{e.leviers[n]===void 0&&Math.hypot(e.x-t.x,e.z-t.z)<t.rayon+a.rayonBateau&&(e.leviers[n]=o)}),r.portes&&r.portes.forEach((t,n)=>{!Xd(r,n,o,e.leviers)&&ef(e,t,a)&&(g=!0)});let _=Math.hypot(e.x,e.z);_>Fd&&(e.x*=Fd/_,e.z*=Fd/_,e.vitesse=Math.min(e.vitesse,a.vitesseApresChoc),g=!0);let v=r.bouees[e.boueesPassees];return v&&Math.hypot(e.x-v.x,e.z-v.z)<v.rayon&&e.boueesPassees++,g}var cf={bras:8,anneau:34};function lf(e){let t=e.face??0,n={x:Math.sin(t),z:Math.cos(t)},r={x:n.z,z:-n.x},i=e.rayon+cf.bras,a=Math.sqrt(cf.anneau*cf.anneau-i*i),o=e.x-n.x*a,s=e.z-n.z*a,c=Math.atan2(i,a),l=2*Math.PI-2*c,u=Math.ceil(l*cf.anneau/(cf.bras*.8)),d=[];for(let e=0;e<=u;e++){let t=c+l*e/u,i=Math.cos(t),a=Math.sin(t);d.push({x:o+cf.anneau*(i*n.x+a*r.x),z:s+cf.anneau*(i*n.z+a*r.z),rayon:cf.bras})}return{cx:o,cz:s,u:n,v:r,h:a,ouverture:c,bras:d}}function uf(e,t,n){if(e.boueesPassees<t.bouees.length)return!1;if(n.face===void 0)return Math.hypot(e.x-n.x,e.z-n.z)<n.rayon;let r=Math.sin(n.face),i=Math.cos(n.face),a=e.x-n.x,o=e.z-n.z;if(a*r+o*i>0)return!1;let s=a+r*Math.sqrt(cf.anneau**2-(n.rayon+cf.bras)**2),c=o+i*Math.sqrt(cf.anneau**2-(n.rayon+cf.bras)**2);return Math.hypot(s,c)<cf.anneau}function df(e,t,n){return t.bouees[e.boueesPassees]??n}function ff(e,t,n){return pf(Math.atan2(-(t-e.x),-(n-e.z))-e.cap)}function pf(e){let t=e;for(;t>Math.PI;)t-=Math.PI*2;for(;t<-Math.PI;)t+=Math.PI*2;return t}var mf=`<svg class="etoile-svg" viewBox="0 0 24 24" aria-hidden="true"><use href="#etoile-ronde"/></svg>`,hf=104,gf=84,_f=96,vf=130,yf=118,bf={tronc:170,gauche:88,droite:252},xf=70,Sf=`http://www.w3.org/2000/svg`,Cf=27,wf=22,Tf=[-55,45,-40,60,-60,30,-45,55,-30,40];function Ef(e,t){let n=document.createElementNS(Sf,e);for(let[e,r]of Object.entries(t))n.setAttribute(e,String(r));return n}var Df=`<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="11" width="14" height="10" rx="2.5"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg>`;function Of(e,t){let n=Array(e.length).fill(0),r=Array(e.length).fill(0),i=Array(e.length).fill(`tronc`),a=[],o={tronc:0},s={tronc:0,gauche:0,droite:0},c=`tronc`;e.forEach((l,u)=>{if(l.ancre!==void 0)return;let d=t.find(e=>e.premiere===u);if(d){let e=d.route??`tronc`;if(e!==`tronc`&&o[e]===void 0&&(o[e]=o.tronc),e===`tronc`&&c!==`tronc`&&(o.tronc=Math.max(o.tronc,o.gauche??0,o.droite??0)),c=e,u>0){let e=c===`tronc`?_f:vf;a.push({u:o[c]+10+(e-_f)/2,chapitre:d}),o[c]+=e+30}}let f=o[c],p=e.map((e,t)=>e.ancre===u?t:-1).filter(e=>e>=0),m=s[c]++;if(c===`tronc`){let e=Tf[m%Tf.length];r[u]=170+e,n[u]=f,p.forEach((t,i)=>{r[t]=170-Math.sign(e)*(100-i%2*18),n[t]=f+i*gf}),f+=Math.max(hf,p.length*gf)}else{let e=m%2==0?-24:24;r[u]=bf[c]+e,n[u]=f,f+=yf,p.forEach(t=>{r[t]=bf[c]-e*1.4,n[t]=f-yf*.1,i[t]=c,f+=yf*.9})}i[u]=c,o[c]=f});let l=160+Math.max(o.tronc,o.gauche??0,o.droite??0)-hf,u=e=>l-xf-e;return{points:e.map((e,t)=>({x:r[t],y:u(n[t])})),pistes:i,bannieres:a.map(e=>({y:u(e.u),chapitre:e.chapitre})),hauteur:l}}function kf(e,t){return Of(e,t)}function Af(e,t,n,r){let{points:i,pistes:a,bannieres:o,hauteur:s}=Of(t,n);e.innerHTML=``,e.style.height=`${s}px`;let c=t.map((e,t)=>e.ancre===void 0?t:-1).filter(e=>e>=0),l=Ef(`svg`,{width:340,height:s,viewBox:`0 0 340 ${s}`,class:`carte-fond`}),u=Ef(`mask`,{id:`carte-masque`,maskUnits:`userSpaceOnUse`,x:0,y:0,width:340,height:s});u.append(Ef(`rect`,{width:340,height:s,fill:`#fff`})),t.forEach((e,t)=>{u.append(Ef(`circle`,{cx:i[t].x,cy:i[t].y,r:e.ancre===void 0?Cf:wf,fill:`#000`}))});let d=Ef(`defs`,{});d.append(u);let f=Ef(`g`,{mask:`url(#carte-masque)`});l.append(d,f),t.forEach((e,t)=>{if(e.ancre===void 0||e.cache)return;let n=i[e.ancre],r=i[t];f.append(Ef(`path`,{d:`M${n.x} ${n.y} Q${(n.x+r.x)/2} ${Math.min(n.y,r.y)+10}, ${r.x} ${r.y}`,fill:`none`,stroke:e.ouvert?`rgba(255,255,255,0.8)`:`rgba(255,255,255,0.35)`,"stroke-width":3,"stroke-dasharray":`1 9`,"stroke-linecap":`round`}))});let p=c.find(e=>t[e].ouvert&&!t[e].fini)??-1;c.forEach((e,n)=>{if(t[e].cache)return;let r=t[e].liens??(n>0?[c[n-1]]:[]);for(let n of r){let r=i[n],a=i[e],o=(a.y-r.y)/2;f.append(Ef(`path`,{d:`M${r.x} ${r.y} C${r.x} ${r.y+o}, ${a.x} ${a.y-o}, ${a.x} ${a.y}`,fill:`none`,stroke:t[e].ouvert?`#fff`:`rgba(255,255,255,0.55)`,"stroke-width":t[e].ouvert?5:4,"stroke-dasharray":`2 12`,"stroke-linecap":`round`}))}}),e.append(l);for(let{y:t,chapitre:n}of o){let r=document.createElement(`div`);r.className=`banniere-chapitre`,n.ouvert||r.classList.add(`ferme`),n.route&&r.classList.add(n.route),r.style.top=`${t}px`;for(let e of[`g`,`d`]){let t=document.createElement(`i`);t.className=`clou ${e}`,r.append(t)}let i=document.createElement(`strong`),[a,...o]=n.titre.split(` · `),s=document.createElement(`em`);s.textContent=a,o.length>0&&(s.className=`avec-nom`),i.append(s,o.join(` · `));let c=document.createElement(`span`);n.ouvert||(c.innerHTML=Df),c.append(n.sousTitre),r.append(i,c),e.append(r)}let m=null,h=0;return t.forEach((t,n)=>{let o=t.ancre!==void 0;o||h++;let s=i[n],c=document.createElement(`button`);if(c.type=`button`,c.className=`carte-niveau`,o&&c.classList.add(`bonus`),a[n]!==`tronc`&&c.classList.add(`route`),t.fini&&c.classList.add(`fini`),n===p&&c.classList.add(`en-cours`),c.disabled=!t.ouvert,t.cache&&c.classList.add(`cache`),c.style.left=`${s.x}px`,c.style.top=`${s.y}px`,c.setAttribute(`aria-label`,`${o?`Île bonus`:`Niveau ${h}`} : ${t.nom}${t.ouvert?``:` (verrouillé)`}`),!t.ouvert){let e=document.createElement(`span`);e.className=`cadenas-etape`,e.innerHTML=Df,c.append(e)}if(t.fini){let e=document.createElement(`span`);e.className=`etoiles-etape`,e.innerHTML=mf.repeat(t.etoiles)+`<span class="vide">${mf.repeat(3-t.etoiles)}</span>`,c.append(e)}if(t.ouvert){let e=document.createElement(`span`);if(e.className=`nom-etape`,!o){let t=document.createElement(`b`);t.className=`numero-etape`,t.textContent=String(h),e.append(t)}e.append(t.nom),c.append(e)}n===p&&(m=c),c.addEventListener(`click`,()=>r(n)),e.append(c)}),m}function jf(e,t=!1){let n=e[0].index!==null,r=new Set(Object.keys(e[0].attributes)),i=new Set(Object.keys(e[0].morphAttributes)),a={},o={},s=e[0].morphTargetsRelative,c=new Fr;c.morphTargetsRelative=s;let l=0;for(let u=0;u<e.length;++u){let d=e[u],f=0,p=0;if(n!==(d.index!==null))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them.`),null;for(let e in d.attributes){if(!r.has(e))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure "`+e+`" attribute exists among all geometries, or in none of them.`),null;a[e]===void 0&&(a[e]=[]),a[e].push(d.attributes[e]),f++}if(f!==r.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of attributes.`),null;if(s!==d.morphTargetsRelative)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. .morphTargetsRelative must be consistent throughout all geometries.`),null;for(let t in d.morphAttributes){if(!i.has(t))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`.  .morphAttributes must be consistent throughout all geometries.`),null;if(d.morphAttributes[t].length!==e[0].morphAttributes[t].length)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have the same number of morph targets for the "`+t+`" morph attribute.`),null;o[t]===void 0&&(o[t]=[]),o[t].push(d.morphAttributes[t]),p++}if(p!==i.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of morph attributes.`),null;if(t){let e;if(n)e=d.index.count;else if(d.attributes.position!==void 0)e=d.attributes.position.count;else return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. The geometry must have either an index or a position attribute`),null;c.addGroup(l,e,u),l+=e}}if(n){let t=0,n=[];for(let r=0;r<e.length;++r){let i=e[r].index;for(let e=0;e<i.count;++e)n.push(i.getX(e)+t);t+=e[r].attributes.position.count}c.setIndex(n)}for(let e in a){let t=Mf(a[e]);if(!t)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` attribute.`),null;c.setAttribute(e,t)}for(let e in o){let t=o[e][0].length;if(t!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[e]=[];for(let n=0;n<t;++n){let t=[];for(let r=0;r<o[e].length;++r)t.push(o[e][r][n]);let r=Mf(t);if(!r)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` morphAttribute.`),null;c.morphAttributes[e].push(r)}}}return c}function Mf(e){let t,n,r,i=-1,a=0;for(let o=0;o<e.length;++o){let s=e[o];if(t===void 0&&(t=s.array.constructor),t!==s.array.constructor)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes.`),null;if(n===void 0&&(n=s.itemSize),n!==s.itemSize)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes.`),null;if(r===void 0&&(r=s.normalized),r!==s.normalized)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes.`),null;if(i===-1&&(i=s.gpuType),i!==s.gpuType)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes.`),null;a+=s.count*n}let o=new t(a),s=new xr(o,n,r),c=0;for(let t=0;t<e.length;++t){let r=e[t];if(r.isInterleavedBufferAttribute){let e=c/n;for(let t=0,i=r.count;t<i;t++)for(let i=0;i<n;i++){let n=r.getComponent(t,i);s.setComponent(t+e,i,n)}}else o.set(r.array,c);c+=r.count*n}return i!==void 0&&(s.gpuType=i),s}var Nf=new L;function Pf(e,t,n,r,i,a){let o=2*Math.PI*i/4,s=Math.max(a-2*i,0),c=Math.PI/4;Nf.copy(t),Nf[r]=0,Nf.normalize();let l=.5*o/(o+s),u=1-Nf.angleTo(e)/c;return Math.sign(Nf[n])===1?u*l:s/(o+s)+l+l*(1-u)}var Ff=class e extends ma{constructor(e=1,t=1,n=1,r=2,i=.1){let a=r*2+1;if(i=Math.min(e/2,t/2,n/2,i),super(1,1,1,a,a,a),this.type=`RoundedBoxGeometry`,this.parameters={width:e,height:t,depth:n,segments:r,radius:i},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let s=new L,c=new L,l=new L(e,t,n).divideScalar(2).subScalar(i),u=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,p=u.length/6,m=new L,h=.5/a;for(let r=0,a=0;r<u.length;r+=3,a+=2)switch(s.fromArray(u,r),c.copy(s),c.x-=Math.sign(c.x)*h,c.y-=Math.sign(c.y)*h,c.z-=Math.sign(c.z)*h,c.normalize(),u[r+0]=l.x*Math.sign(s.x)+c.x*i,u[r+1]=l.y*Math.sign(s.y)+c.y*i,u[r+2]=l.z*Math.sign(s.z)+c.z*i,d[r+0]=c.x,d[r+1]=c.y,d[r+2]=c.z,Math.floor(r/p)){case 0:m.set(1,0,0),f[a+0]=Pf(m,c,`z`,`y`,i,n),f[a+1]=1-Pf(m,c,`y`,`z`,i,t);break;case 1:m.set(-1,0,0),f[a+0]=1-Pf(m,c,`z`,`y`,i,n),f[a+1]=1-Pf(m,c,`y`,`z`,i,t);break;case 2:m.set(0,1,0),f[a+0]=1-Pf(m,c,`x`,`z`,i,e),f[a+1]=Pf(m,c,`z`,`x`,i,n);break;case 3:m.set(0,-1,0),f[a+0]=1-Pf(m,c,`x`,`z`,i,e),f[a+1]=1-Pf(m,c,`z`,`x`,i,n);break;case 4:m.set(0,0,1),f[a+0]=1-Pf(m,c,`x`,`y`,i,e),f[a+1]=1-Pf(m,c,`y`,`x`,i,t);break;case 5:m.set(0,0,-1),f[a+0]=Pf(m,c,`x`,`y`,i,e),f[a+1]=1-Pf(m,c,`y`,`x`,i,t)}}static fromJSON(t){return new e(t.width,t.height,t.depth,t.segments,t.radius)}},If={sable:0xffd98a,herbe:5031996,herbe2:2402376,tronc:0xa8683a,feuille:3984198,feuille2:2074172,rocher:0x9aa4c4,bois:0xc08850,rouge:0xee3a2c,arrivee:0xffd21a,bouee:0xff7417,boueePassee:3134300},Lf={beau:{ciel:[1340648,5223679,0xb5e6ff],soleil:0xfff0d2,soleilForce:2.7,hemisphere:1.1,mer:{profond:350408,clair:1367248,ecume:0xffffff},brouillard:[150,560],vagues:1,nuages:0xffffff},gris:{ciel:[5210030,9417682,0xc9dbe8],soleil:0xeef2f6,soleilForce:1.7,hemisphere:1.1,mer:{profond:1332890,clair:2274484,ecume:0xf2f8fb},brouillard:[110,460],vagues:1.4,nuages:0xdde4ea},tempete:{ciel:[1714240,3493234,6980256],soleil:0xbfd0e6,soleilForce:1.1,hemisphere:1,mer:{profond:799840,clair:1538696,ecume:0xe2ecf4},brouillard:[60,330],vagues:1.8,nuages:8753824},brume:{ciel:[9414328,0xc3d2dc,0xdde6ec],soleil:0xf4f6f8,soleilForce:1.6,hemisphere:1.25,mer:{profond:2384526,clair:3979958,ecume:0xf4f8fa},brouillard:[18,120],vagues:.7,nuages:0xe8eef2},aube:{ciel:[8039152,0xf6bed6,0xffe6bf],soleil:0xffd2a4,soleilForce:2.3,hemisphere:1.15,mer:{profond:3107536,clair:5234902,ecume:0xfff8f2},brouillard:[140,540],vagues:.9,nuages:0xffdbe6},couchant:{ciel:[3423386,0xe8687c,0xff9a4a],soleil:0xffaa5e,soleilForce:2.4,hemisphere:1.05,mer:{profond:2245786,clair:3126978,ecume:0xfff0e2},brouillard:[140,540],vagues:1,nuages:0xffb08e},nuit:{ciel:[726342,2505350,5926068],soleil:0xcad9ff,soleilForce:1.6,hemisphere:1.25,mer:{profond:732268,clair:1937332,ecume:0xe2eaff},brouillard:[130,500],vagues:.9,nuages:6976680}},Rf=new L(.55,.6,.3).normalize(),zf={aube:[-.75,.2,.62],couchant:[.8,.15,-.58],nuit:[.35,.55,-.75]};function Bf(e){let t=zf[e]??[.55,.6,.3];Rf.set(t[0],t[1],t[2]).normalize()}function Vf(e){return e===`beau`||e===`aube`||e===`couchant`||e===`nuit`}var Hf=1;function Uf(e){Hf=e}var Wf=[[.7,.055,.8,1.1,.35],[.42,.09,-.6,.9,1.7],[.24,.16,.2,-1.6,2.3],[.14,.27,-1.2,.4,.9]].map(([e,t,n,r,i])=>{let a=Math.hypot(n,r);return[e,t,n/a,r/a,i]}),Gf=.18,Kf=4,qf=[],Jf=14;function Yf(e,t){return[e+Jf*(Math.sin(t*.019+1.3)+.5*Math.sin(e*.033+2.1)),t+Jf*(Math.sin(e*.017+.4)+.5*Math.sin(t*.031+4.2))]}var Xf=`p = p + ${Jf.toFixed(1)} * vec2(sin(p.y * 0.019 + 1.3) + 0.5 * sin(p.x * 0.033 + 2.1), sin(p.x * 0.017 + 0.4) + 0.5 * sin(p.y * 0.031 + 4.2));`;function Zf(e,t,n){let[r,i]=Yf(e,t),a=0;for(let[e,t,o,s,c]of Wf)a+=e*Math.sin(t*(r*o+i*s)+n*c);return a*Hf-Qf(e,t)}function Qf(e,t){let n=0;for(let r of qf){let i=Math.hypot(e-r.x,t-r.z)/r.rayon;i<1&&(n+=r.profondeur*(1-i)**2)}return n}var $f=(()=>{let e=new Di(new Uint8Array([150,150,150,255,205,205,205,255,255,255,255,255]),3,1,w);return e.minFilter=r,e.magFilter=r,e.generateMipmaps=!1,e.needsUpdate=!0,e})();function ep(e){let{roughness:t,metalness:n,...r}=e;return new is({...r,gradientMap:$f})}var tp=(()=>{let e=new Di(new Uint8Array([128,128,128,255,178,178,178,255,228,228,228,255,255,255,255,255]),4,1,w);return e.minFilter=o,e.magFilter=o,e.generateMipmaps=!1,e.needsUpdate=!0,e})();function np(){let e=new is({vertexColors:!0,gradientMap:tp});return e.onBeforeCompile=e=>{e.fragmentShader=e.fragmentShader.replace(`#include <opaque_fragment>`,`{ float lisere = 1.0 - clamp(dot(normalize(normal), normalize(vViewPosition)), 0.0, 1.0);
         outgoingLight += vec3(1.0, 0.95, 0.85) * pow(lisere, 3.0) * 0.2; }
       #include <opaque_fragment>`)},e}var rp=(()=>{let e=np();return e.userData.partage=!0,e})(),ip=new z,ap=new z,op=class{morceaux=[];ajouter(e,t,n,r,i=.8){let a=(e.index?e.toNonIndexed():e.clone()).applyMatrix4(n);for(let e of Object.keys(a.attributes))e!==`position`&&e!==`normal`&&a.deleteAttribute(e);let o=a.attributes.position,s=1/0,c=-1/0;for(let e=0;e<o.count;e++){let t=o.getY(e);t<s&&(s=t),t>c&&(c=t)}let l=ip.setHex(t),u=r===void 0?l.clone().lerp(new z(0xffffff),.08):new z(r),d=new Float32Array(o.count*3);for(let e=0;e<o.count;e++){let t=c>s?(o.getY(e)-s)/(c-s):1;ap.copy(l).lerp(u,t).multiplyScalar(i+(1-i)*Math.min(1,t*1.6)),d[e*3]=ap.r,d[e*3+1]=ap.g,d[e*3+2]=ap.b}a.setAttribute(`color`,new xr(d,3)),this.morceaux.push(a)}maillages(e=rp){if(!this.morceaux.length)return[];let t=jf(this.morceaux);return this.morceaux.forEach(e=>e.dispose()),this.morceaux.length=0,t?[new V(t,e)]:[]}},sp=new on,cp=new Ft,lp=new gn,up=new L,dp=new L;function U(e,t,n,r=0,i=0,a=0,o=1,s=1,c=1){return sp.compose(up.set(e,t,n),cp.setFromEuler(lp.set(r,i,a)),dp.set(o,s,c))}function W(e,t){return new on().multiplyMatrices(e,t)}function fp(e,t,n=0){let r=.09*Math.sin(e*3+t)+.05*Math.sin(e*7+t*2);return 1+(n>0?r*Math.min(1,1.5/(.14*n)):r)}function pp(e){return(e-.8)/1.13}var mp=class{objet;materiau;nuages;hauteurNuages=0;matNuages;eclair;eclairDemande=!1;finEclair=-1;flashPrecedent=0;regard=new L;constructor(){this.objet=new R,this.materiau=new ns({side:1,depthWrite:!1,fog:!1,uniforms:{uHaut:{value:new z},uMilieu:{value:new z},uHorizon:{value:new z},uSoleil:{value:new z},uDir:{value:Rf},uSoleilVisible:{value:1},uFlash:{value:0},uNuit:{value:0},uEclairDir:{value:new L(0,.3,-1).normalize()}},vertexShader:`varying vec3 vDir;
        void main(){ vDir = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,fragmentShader:`
        uniform vec3 uHaut, uMilieu, uHorizon, uSoleil, uDir, uEclairDir; uniform float uSoleilVisible, uFlash, uNuit; varying vec3 vDir;
        float hasard(vec3 p){ p = fract(p * 0.1031); p += dot(p, p.yzx + 33.33); return fract((p.x + p.y) * p.z); }
        void main(){
          vec3 d = normalize(vDir);
          float y = max(d.y, 0.0);
          vec3 c = mix(uHorizon, uMilieu, smoothstep(0.0, 0.18, y));
          c = mix(c, uHaut, smoothstep(0.15, 0.7, y));
          float s = max(dot(d, uDir), 0.0);
          if (uNuit > 0.5) {
            // Lune : disque net un peu tacheté, halo bleuté ; étoiles qui scintillent à peine.
            float disque = smoothstep(0.9988, 0.9991, s);
            float taches = 0.88 + 0.12 * hasard(floor(d * 900.0));
            c = mix(c, vec3(1.0, 0.98, 0.9) * taches, disque);
            c += uSoleil * (pow(s, 60.0) * 0.35 + pow(s, 8.0) * 0.12) * (1.0 - disque);
            vec3 q = floor(d * 260.0);
            float e = step(0.9965, hasard(q)) * smoothstep(0.08, 0.35, y);
            c += vec3(0.9, 0.93, 1.0) * e * (0.6 + 0.4 * hasard(q + 7.0));
          } else {
            c += uSoleil * (pow(s, 900.0) * 3.0 + pow(s, 12.0) * 0.35) * uSoleilVisible;
          }
          // Éclair : une lueur lavande autour de l'éclair, le reste du ciel pâlit à peine.
          float pres = max(dot(d, uEclairDir), 0.0);
          c = mix(c, vec3(0.78, 0.76, 1.0), uFlash * (0.08 + 0.55 * pow(pres, 4.0) + 0.35 * pow(pres, 40.0)));
          gl_FragColor = vec4(c, 1.0);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }`});let e=new V(new Go(800,32,16),this.materiau);e.renderOrder=-1,e.frustumCulled=!1,this.objet.add(e),this.matNuages=new ns({fog:!1,uniforms:{uLumiere:{value:new z},uOmbre:{value:new z},uBord:{value:new z},uDir:{value:Rf},uFlash:{value:0}},vertexShader:`attribute float aHaut; varying vec3 vN; varying vec3 vP; varying float vH;
        void main(){
          vN = normalize(mat3(modelMatrix) * normal); vH = aHaut;
          vec4 p = modelMatrix * vec4(position, 1.0); vP = p.xyz;
          gl_Position = projectionMatrix * viewMatrix * p;
        }`,fragmentShader:`uniform vec3 uLumiere, uOmbre, uBord, uDir; uniform float uFlash; varying vec3 vN; varying vec3 vP; varying float vH;
        void main(){
          vec3 n = normalize(vN);
          float l = dot(n, uDir) * 0.5 + 0.5;
          // Ombrage doux : la lumière vient du soleil et du haut du nuage ; un léger palier, façon dessin animé.
          // Chaque boule est arrondie par la lumière d'en haut : on voit les boules dodues, pas une masse plate.
          float f = smoothstep(0.3, 0.82, (n.y * 0.5 + 0.5) * 0.5 + l * 0.25 + vH * 0.4);
          f = mix(f, smoothstep(0.42, 0.62, f), 0.3);
          vec3 c = mix(uOmbre, uLumiere, f);
          vec3 v = normalize(cameraPosition - vP);
          float bord = pow(1.0 - max(dot(n, v), 0.0), 3.0) * smoothstep(0.45, 1.0, l);
          c += uBord * bord * 0.45;
          c = mix(c, vec3(0.85, 0.84, 1.0), uFlash * 0.25);
          gl_FragColor = vec4(c, 1.0);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }`});let t=[],n=e=>{let t=Math.sin(e*127.1+311.7)*43758.5453;return t-Math.floor(t)};for(let e=0;e<14;e++){let r=e/14*Math.PI*2+Math.sin(e*7.3)*.2,i=480+e%3*70,a=[],o=5+e%3,s=(o-1)/2;for(let t=0;t<o;t++){let r=10+(1-Math.abs(t-s)/(s+1.2))*13+n(e*13+t)*4;a.push([(t-s)*15+(n(e*7+t)-.5)*5,r*.3,(n(e*5+t)-.5)*10,r])}let c=2+e%2;for(let t=0;t<c;t++){let r=11+n(e*3+t+50)*6;a.push([(t-(c-1)/2)*16+(n(e+t*9)-.5)*8,13+r*.45,(n(e*2+t)-.5)*6,r])}let l=jf(a.map(([e,t,n,r])=>new Go(r,16,12).translate(e,t,n))),u=l.attributes.position,d=new Float32Array(u.count);for(let e=0;e<u.count;e++){let t=u.getY(e);t<0&&(t*=.22),u.setY(e,t),d[e]=Math.min(1,Math.max(0,(t+3)/38))}l.setAttribute(`aHaut`,new xr(d,1)),l.deleteAttribute(`uv`),l.applyMatrix4(new on().makeTranslation(Math.sin(r)*i,52+e%4*20,-Math.cos(r)*i).multiply(new on().makeRotationY(-r)).multiply(new on().makeScale(1,.78,1))),t.push(l)}this.nuages=new V(jf(t),this.matNuages),this.nuages.frustumCulled=!1,this.objet.add(this.nuages);let r=new Fr;r.setAttribute(`position`,new xr(new Float32Array(432),3)),r.setAttribute(`color`,new xr(new Float32Array(576),4)),this.eclair=new V(r,new pi({vertexColors:!0,transparent:!0,blending:2,depthWrite:!1,fog:!1,side:2})),this.eclair.frustumCulled=!1,this.eclair.visible=!1,this.objet.add(this.eclair)}ambiance(e){let t=Lf[e],n=this.materiau.uniforms;n.uHaut.value.setHex(t.ciel[0]),n.uMilieu.value.setHex(t.ciel[1]),n.uHorizon.value.setHex(t.ciel[2]),n.uSoleil.value.setHex(t.soleil),n.uSoleilVisible.value=Vf(e)?1:e===`gris`||e===`brume`?.25:0,n.uNuit.value=+(e===`nuit`);let r=this.matNuages.uniforms;r.uLumiere.value.setHex(t.nuages),r.uOmbre.value.setHex(t.nuages).lerp(new z(e===`tempete`||e===`nuit`?t.ciel[0]:t.ciel[1]),e===`tempete`?.5:.55).lerp(new z(9209560),e===`nuit`||e===`tempete`?0:.18).multiplyScalar(e===`tempete`?.8:.9),r.uBord.value.setHex(t.soleil).multiplyScalar(e===`nuit`?1.6:Vf(e)?1:.35),this.hauteurNuages=e===`tempete`?-25:e===`gris`?-12:0,this.nuages.scale.setScalar(Vf(e)?1:1.35)}get directionEclair(){return this.materiau.uniforms.uEclairDir.value}flash(e){this.materiau.uniforms.uFlash.value=e,this.matNuages.uniforms.uFlash.value=e,e>0&&this.flashPrecedent===0&&(this.eclairDemande=!0),this.flashPrecedent=e}dessinerEclair(e){e.getWorldDirection(this.regard);let t=Math.atan2(this.regard.x,-this.regard.z)+(Math.random()-.5)*.6,n=Math.sin(t),r=-Math.cos(t),i=Math.cos(t),a=Math.sin(t),o=[],s=0;for(let e=0;e<=8;e++)o.push([s,125-e*15.5]),s+=(Math.random()-.5)*26+(e%2?7:-7);let c=3+Math.floor(Math.random()*2),l=Math.random()<.5?-1:1,u=[o[c]];for(let e=1;e<=3;e++)u.push([o[c][0]+l*e*(9+Math.random()*6),o[c][1]-e*14]);let d=this.eclair.geometry.attributes.position,f=this.eclair.geometry.attributes.color,p=0,m=(e,t,o,s,c,l)=>{for(let u=0;u+1<e.length;u++){let[m,h]=e[u],[g,_]=e[u+1],v=t*(1-u/e.length*.5),y=t*(1-(u+1)/e.length*.5),b=[[m-v,h],[m+v,h],[g+y,_],[m-v,h],[g+y,_],[g-y,_]];for(let[e,t]of b)d.setXYZ(p,n*400+i*e,t,r*400+a*e),f.setXYZW(p,o,s,c,l),p++}};m(o,6,.45,.5,.95,.45),m(u,4,.45,.5,.95,.35),m(o,1.3,1,1,1,1),m(u,.9,1,1,1,.9),this.eclair.geometry.setDrawRange(0,p),d.needsUpdate=!0,f.needsUpdate=!0,this.materiau.uniforms.uEclairDir.value.set(n*400+i*o[4][0],80,r*400+a*o[4][0]).normalize()}miseAJour(e,t){this.objet.position.set(e.position.x,0,e.position.z),this.nuages.position.y=this.hauteurNuages+Math.max(0,e.position.y-12),this.nuages.rotation.y=t*.004,this.eclairDemande&&(this.eclairDemande=!1,t>this.finEclair&&this.dessinerEclair(e),this.finEclair=t+.32),this.eclair.visible=t<this.finEclair,this.eclair.visible&&(this.eclair.material.opacity=this.flashPrecedent>0?1:.4)}},hp={classique:[3,1.25],eclaireur:[2.5,.85],galion:[4.9,1.95]},gp=760,_p=128,vp=96,yp=.15,bp=e=>gp/2*yp*2/e;function xp(e){let t=gp/2,n=n=>{let r=n/e*2-1;return t*(yp*r+.85*r*r*r)},r=new Float32Array((e+1)*(e+1)*3);for(let t=0;t<=e;t++)for(let i=0;i<=e;i++){let a=(t*(e+1)+i)*3;r[a]=n(i),r[a+2]=n(t)}let i=new Uint32Array(e*e*6),a=0;for(let t=0;t<e;t++)for(let n=0;n<e;n++){let r=t*(e+1)+n,o=r+e+1;i.set([r,o,r+1,r+1,o,o+1],a),a+=6}let o=new Fr;return o.setAttribute(`position`,new xr(r,3)),o.setIndex(new xr(i,1)),o}var Sp=48,Cp=8,wp=12,Tp=10,Ep=16,Dp=1.8;function Op(e){return hp[e][0]*.85}var kp=class{points=[];ajouter(e,t,n){let r=this.points[this.points.length-1];r&&(n<r.t||Math.hypot(e-r.x,t-r.z)>30)&&(this.points.length=0);let i=this.points[this.points.length-1];if(!i||n-i.t>=.2){let r=i?Math.hypot(e-i.x,t-i.z)/Math.max(n-i.t,.001):0;this.points.push({x:e,z:t,t:n,v:r})}for(;this.points.length>0&&n-this.points[0].t>Dp;)this.points.shift()}vider(){this.points.length=0}envoyer(e,t,n,r,i){let a=this.points,o=a.length?a[a.length-1].v:0;e[0].set(t,n,0,o);let s=1;for(let t=a.length-1;t>=0&&s<Ep;t--,s++)e[s].set(a[t].x,a[t].z,r-a[t].t,a[t].v);let c=1/0,l=-1/0,u=1/0,d=-1/0,f=0;for(let t=0;t<s;t++){let n=e[t];c=Math.min(c,n.x),l=Math.max(l,n.x),u=Math.min(u,n.y),d=Math.max(d,n.y),f=Math.max(f,.7+.36*n.w*n.z)}return i.set((c+l)/2,(u+d)/2,Math.hypot(l-c,d-u)/2+f+2.5),a.length?s:0}};function Ap(e){return`
        // Rend (écume, eau lisse) : deux fines lignes d'écume qui s'écartent en V, un remous blanc juste derrière
        // la poupe, et, entre les deux bras, une eau aplatie par le passage de la coque (plus lisse, un peu plus claire).
        vec2 sillage${e}(float t, float bf){
          // Point de la trace le plus proche (distance continue, même dans les virages) : son âge et sa vitesse.
          // Loin de tout le sillage : rien à calculer (la plus grande partie de la mer).
          if (uNb${e} == 0 || length(vPos.xz - uBorne${e}.xy) > uBorne${e}.z) return vec2(0.0);
          float dMin = 1e9; float age = 0.0; float v = 0.0;
          for (int i = 0; i < 15; i++) {
            if (i + 1 >= uNb${e}) break;
            vec4 a = u${e}[i]; vec4 b = u${e}[i + 1];
            vec2 ab = b.xy - a.xy;
            float l2 = max(dot(ab, ab), 1e-4);
            float k = dot(vPos.xz - a.xy, ab) / l2;
            // Devant la poupe (avant le premier point) : pas de sillage.
            if (i == 0 && k < 0.0) continue;
            k = clamp(k, 0.0, 1.0);
            vec2 e = vPos.xz - a.xy - ab * k;
            float d2 = dot(e, e);
            if (d2 < dMin) { dMin = d2; age = mix(a.z, b.z, k); v = mix(a.w, b.w, k); }
          }
          // (distances au carré dans la boucle : une seule racine)
          if (dMin > 1600.0) return vec2(0.0);
          dMin = sqrt(dMin);
          // Les deux bras du V s'écartent de la trace à ≈ 0,36 × la distance parcourue depuis (≈ 20°).
          float ecart = 0.7 + 0.36 * v * age;
          float vie = 1.0 - clamp(age / ${Dp.toFixed(2)}, 0.0, 1.0);
          float force = clamp(v / 12.0, 0.0, 1.0);
          // L'écume se défait en vieillissant : la ligne se casse en morceaux, puis en points.
          float miettes = smoothstep(0.32, 0.62, fbm(vPos.xz * 1.6 + vec2(t * 0.35, -t * 0.2)));
          float defait = mix(1.0, miettes, smoothstep(0.15, 1.4, age));
          // Bras : une ligne fine et nette (≈ 30 cm), qui s'élargit un peu et pâlit avec l'âge.
          float largeur = 0.16 + age * 0.16;
          float bras = 1.0 - smoothstep(largeur * 0.4, largeur, abs(dMin - ecart) + (bf - 0.5) * 0.25);
          // Petites rides en plumes à l'extérieur des bras (les vagues du sillage qui s'éloignent).
          float plumes = (1.0 - smoothstep(0.0, 0.12, abs(fract((dMin - ecart) * 1.4 - age * 0.6) - 0.5) - 0.38))
            * step(ecart, dMin) * (1.0 - smoothstep(0.0, 1.6, dMin - ecart)) * 0.12 * miettes;
          // Remous derrière la poupe : un ruban blanc étroit et brassé, qui s'efface en un peu plus d'une seconde.
          float remous = (1.0 - smoothstep(0.15, 0.45 + age * 0.55, dMin + (bf - 0.5) * 0.3)) * (1.0 - smoothstep(0.1, 1.3, age))
            * (0.6 + 0.4 * miettes);
          float ecume = (max(bras * 0.85, plumes) * defait + remous * 0.8) * vie * vie * force;
          // Eau lisse entre les bras : elle dure plus longtemps que l'écume.
          float lisse = (1.0 - smoothstep(ecart * 0.75, ecart * 1.02, dMin)) * vie * force;
          return vec2(ecume, lisse);
        }`}var jp=Wf.map(([e,t,n,r,i])=>`vague(p, t, ${e.toFixed(3)}, ${t.toFixed(3)}, vec2(${n.toFixed(4)}, ${r.toFixed(4)}), ${i.toFixed(3)}, h, d);`).join(`
`),Mp=class{maillage;uniforms;sillageJoueur=new kp;sillageFantome=new kp;sillageAutre=new kp;autresManuels=!1;sillageDuFantome=!1;reculPoupe=2.4;carteRivages=null;pas=bp(_p);carteFonds=null;constructor(){let e=xp(_p);this.uniforms=$o.merge([H.fog,{uTemps:{value:0},uAmplitude:{value:1},uProfond:{value:new z},uClair:{value:new z},uEcume:{value:new z},uCiel:{value:new z},uSoleil:{value:new z},uSoleilForce:{value:1},uDir:{value:Rf},uRivages:{value:null},uFonds:{value:null},uBornes:{value:new en(0,0,1,1)},uBateau:{value:new en(0,0,1,0)},uCoque:{value:new I(hp.classique[0],hp.classique[1])},uVitesse:{value:0},uFantome:{value:new en(0,0,1,0)},uFantomeVisible:{value:0},uCreux:{value:Array.from({length:Kf},()=>new en(0,0,0,0))},uCreuxSens:{value:Array.from({length:Kf},()=>1)},uCourA:{value:Array.from({length:Cp},()=>new en(0,0,0,0))},uCourB:{value:Array.from({length:Cp},()=>new en(0,0,0,0))},uNbCourants:{value:0},uGlaces:{value:Array.from({length:wp},()=>new en(0,0,0,0))},uGlacesV:{value:Array.from({length:wp},()=>new en(0,0,0,0))},uNbGlaces:{value:0},uRisees:{value:Array.from({length:Tp},()=>new en(0,0,0,0))},uRiseesV:{value:Array.from({length:Tp},()=>new en(0,0,0,0))},uNbRisees:{value:0},uTrace:{value:Array.from({length:18},()=>new en(0,0,0,0))},uNbTrace:{value:0},uAspire:{value:0},uJoueur:{value:Array.from({length:Ep},()=>new en(0,0,0,0))},uNbJoueur:{value:0},uFant:{value:Array.from({length:Ep},()=>new en(0,0,0,0))},uNbFant:{value:0},uBorneJoueur:{value:new L},uBorneFant:{value:new L},uAutre:{value:Array.from({length:Ep},()=>new en(0,0,0,0))},uNbAutre:{value:0},uBorneAutre:{value:new L},uPoidsFant:{value:.45},uAutresCoques:{value:[new en,new en]},uAutresTailles:{value:[new L(1,1,0),new L(1,1,0)]},uNbAutresCoques:{value:0},uCielHaut:{value:new z},uFlash:{value:0},uPluie:{value:0},uEclairDir:{value:new L(0,.3,-1).normalize()},uCielMilieu:{value:new z},uCielHorizon:{value:new z},uNuages:{value:new z},uDetail:{value:1},uCalme:{value:Number(new URLSearchParams(location.search).get(`mer`)??1.5)}}]);let t=new ns({fog:!0,uniforms:this.uniforms,vertexShader:`
        uniform float uTemps, uAmplitude; uniform vec4 uCreux[${Kf}]; varying vec3 vPos; varying vec3 vNormale;
        #include <fog_pars_vertex>
        void vague(vec2 p, float t, float a, float k, vec2 dir, float w, inout float h, inout vec2 d){
          float ph = k * dot(p, dir) + t * w;
          h += a * sin(ph);
          d += a * k * cos(ph) * dir;
        }
        void main(){
          vec2 p0 = (modelMatrix * vec4(position, 1.0)).xz; float t = uTemps; float h = 0.0; vec2 d = vec2(0.0);
          vec2 p = p0;
          ${Xf}
          ${jp}
          p = p0;
          h *= uAmplitude; d *= uAmplitude;
          // Tourbillons : la mer se creuse en entonnoir (x, z, rayon, profondeur au centre).
          for (int i = 0; i < ${Kf}; i++) {
            vec4 c = uCreux[i];
            if (c.z <= 0.0) continue;
            vec2 e = p - c.xy; float r = length(e); float u = r / c.z;
            if (u >= 1.0) continue;
            h -= c.w * (1.0 - u) * (1.0 - u);
            if (r > 0.001) d += (2.0 * c.w * (1.0 - u) / c.z) * (e / r);
          }
          vPos = vec3(p.x, h, p.y);
          vNormale = normalize(vec3(-d.x, 1.0, -d.y));
          vec4 mvPosition = viewMatrix * vec4(vPos, 1.0);
          gl_Position = projectionMatrix * mvPosition;
          #include <fog_vertex>
        }`,fragmentShader:`
        uniform float uAspire;
        uniform float uTemps, uAmplitude, uSoleilForce, uVitesse, uFantomeVisible;
        uniform vec3 uProfond, uClair, uEcume, uCiel, uSoleil, uDir;
        uniform sampler2D uRivages; uniform sampler2D uFonds; uniform vec4 uBornes; uniform vec4 uBateau; uniform vec4 uFantome; uniform vec2 uCoque; uniform vec4 uCourA[${Cp}]; uniform vec4 uCourB[${Cp}]; uniform int uNbCourants; uniform vec4 uGlaces[${wp}]; uniform vec4 uGlacesV[${wp}]; uniform int uNbGlaces; uniform vec4 uTrace[18]; uniform int uNbTrace;
        uniform vec4 uCreux[${Kf}]; uniform float uCreuxSens[${Kf}];
        uniform vec4 uRisees[${Tp}]; uniform vec4 uRiseesV[${Tp}]; uniform int uNbRisees;
        uniform vec4 uJoueur[${Ep}]; uniform int uNbJoueur; uniform vec4 uFant[${Ep}]; uniform int uNbFant;
        uniform vec3 uBorneJoueur; uniform vec3 uBorneFant;
        uniform vec4 uAutre[${Ep}]; uniform int uNbAutre; uniform vec3 uBorneAutre; uniform float uPoidsFant;
        uniform vec4 uAutresCoques[2]; uniform vec3 uAutresTailles[2]; uniform int uNbAutresCoques;
        uniform vec3 uCielHaut, uCielMilieu, uCielHorizon, uNuages, uEclairDir; uniform float uDetail; uniform float uCalme; uniform float uFlash; uniform float uPluie;
        varying vec3 vPos; varying vec3 vNormale;
        #include <fog_pars_fragment>
        // Hasard sans sinus (bien moins cher sur téléphone, et sans perte de précision loin de l'origine).
        float hash(vec2 p){ vec3 p3 = fract(vec3(p.xyx) * 0.1031); p3 += dot(p3, p3.yzx + 33.33); return fract((p3.x + p3.y) * p3.z); }
        float bruit(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
          return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), f.x), f.y); }
        float fbm(vec2 p){ return bruit(p) * 0.55 + bruit(p * 2.1) * 0.3 + bruit(p * 4.3) * 0.15; }
        // Petites rides : pente (d/dx, d/dz) d'une somme de vaguelettes qui croisent la houle.
        // px : taille d'un pixel sur l'eau (mètres) ; une vaguelette trop fine pour l'écran s'efface (sinon : moiré).
        // m : la crête est tordue par le bruit lent de la mer (b), différemment pour chaque ride : jamais de lignes droites.
        void ride(vec2 p, float t, vec2 dir, float k, float a, float px, float m, inout vec2 d){
          float net = 1.0 - smoothstep(0.35, 0.9, k * px);
          if (net <= 0.0) return;
          float ph = k * dot(p, dir) + t * sqrt(9.81 * k) + m;
          d += a * k * cos(ph) * dir * net;
        }
        vec2 rides(vec2 p, float t, float px, float b){
          vec2 d = vec2(0.0);
          // Crêtes courbes : la position est tordue doucement (deux sinus), puis chaque ride est décalée par le bruit.
          p += vec2(sin(p.y * 0.13 + t * 0.21), sin(p.x * 0.11 - t * 0.17)) * 1.6;
          ride(p, t, vec2(0.62, 0.78), 1.21, 0.045, px, b * 9.0, d);
          ride(p, t, vec2(-0.83, 0.56), 2.03, 0.026, px, -b * 13.0, d);
          ride(p, t, vec2(0.17, -0.98), 3.14, 0.016, px, b * 17.0, d);
          ride(p, t, vec2(0.97, 0.26), 4.71, 0.010, px, -b * 23.0, d);
          // Par plaques : ici l'eau frise, là elle est plus calme.
          return d * (0.45 + 1.1 * b);
        }
        // Couleur du ciel dans une direction (même dégradé que le dôme), avec des nuages doux qui défilent.
        vec3 cielDans(vec3 r, float poids){
          float y = max(r.y, 0.0);
          vec3 c = mix(uCielHorizon, uCielMilieu, smoothstep(0.0, 0.18, y));
          c = mix(c, uCielHaut, smoothstep(0.15, 0.7, y));
          // Nuages seulement là où le reflet compte (au loin, au ras de l'eau).
          if (poids > 0.08) {
            vec2 pn = r.xz / (y + 0.12) * 0.9 + vec2(uTemps * 0.004, uTemps * 0.002);
            float nu = smoothstep(0.45, 0.8, bruit(pn));
            c = mix(c, uNuages, nu * 0.45 * smoothstep(0.03, 0.25, y));
          }
          return c;
        }
        // Cellules qui ondulent lentement : renvoie la distance au bord de la cellule (lignes d'écume dessinées).
        float cellules(vec2 p, float t){
          vec2 i = floor(p), f = fract(p); float d1 = 8.0, d2 = 8.0;
          for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) {
            vec2 g = vec2(float(x), float(y));
            vec2 o = vec2(hash(i + g), hash(i + g + 17.3));
            o = 0.5 + 0.4 * sin(t * 0.5 + 6.2831 * o);
            float d = length(g + o - f);
            if (d < d1) { d2 = d1; d1 = d; } else if (d < d2) { d2 = d; }
          }
          return d2 - d1;
        }
        // Sillage en V derrière un bateau (b = x, z, cos cap, sin cap).
        float sillage(vec4 b, float t, float bf){
          vec2 q = vPos.xz - b.xy;
          // L'avant du bateau est (-sin cap, -cos cap) : « derriere » compte les mètres vers l'arrière.
          float derriere = q.x * b.w + q.y * b.z;
          float cote = q.x * b.z - q.y * b.w;
          if (derriere < 1.5 || derriere > 26.0) return 0.0;
          float fondu = 1.0 - derriere / 26.0; fondu *= fondu * fondu;
          float casse = smoothstep(0.3, 0.75, fbm(vPos.xz * 0.6 + vec2(0.0, t * 0.8)));
          float bras = abs(abs(cote) - (0.8 + derriere * 0.34));
          float s = (1.0 - smoothstep(0.0, 0.4 + derriere * 0.03, bras + bf * 1.2)) * fondu * casse * 0.8;
          s += (1.0 - smoothstep(0.0, 0.9 + derriere * 0.02, abs(cote) + bf)) * fondu * casse * 0.75;
          return s;
        }
        ${Ap(`Joueur`)}
        ${Ap(`Fant`)}
        ${Ap(`Autre`)}
        // Écume tout autour d'une coque (bat = x, z, cos cap, sin cap ; taille = demi-longueur, demi-largeur ; vit 0 à 1) :
        // une fine dentelle collée à la coque qui file vers l'arrière, la vague d'étrave en « moustache » qui s'écarte
        // de chaque bord en reculant, et un bourrelet blanc juste devant l'étrave. e = distance « en coques » (1 = le bord).
        float ecumeDeCoque(vec4 bat, vec2 taille, float vit, float bf, float t, out float e){
          vec2 q = vPos.xz - bat.xy;
          float lo = q.x * bat.w + q.y * bat.z; // vers l'arrière (m)
          float la = q.x * bat.z - q.y * bat.w; // en travers (m)
          float L = lo / taille.x;
          float W = la / taille.y;
          e = sqrt(L * L + W * W);
          if (e > 2.4 || e < 1.0) return 0.0;
          float s = clamp((L + 1.0) * 0.5, 0.0, 1.0); // 0 à l'étrave, 1 au tableau arrière
          float dentelle = smoothstep(0.36, 0.64, bruit(vec2(lo * 1.4 - t * (0.8 + 7.0 * vit), la * 2.6)));
          float contact = (1.0 - smoothstep(0.0, 0.05 + 0.08 * vit, e - 1.0)) * (0.3 + 0.7 * dentelle);
          float cible = 1.03 + (0.1 + 0.6 * vit) * s;
          float largeur = 0.025 + 0.06 * s;
          float moustache = (1.0 - smoothstep(largeur * 0.35, largeur, abs(e - cible + (bf - 0.5) * 0.06)))
            * vit * (1.0 - smoothstep(0.3, 0.8, s)) * (0.5 + 0.5 * dentelle);
          float etrave = (1.0 - smoothstep(1.0, 1.1 + 0.22 * vit, e)) * (1.0 - smoothstep(0.0, 0.2, s)) * vit;
          return clamp(contact * 0.7 + moustache * 0.95 + etrave * 0.85, 0.0, 1.0);
        }
        // Sillage laissé par l'autre bateau (équipage) : une bande d'eau brassée qui suit sa trajectoire et pâlit
        // en vieillissant. C'est là qu'on est aspiré (même calcul que aspirationDans dans equipage.ts).
        float traceSillage(float t, float bf){
          float s = 0.0;
          for (int i = 0; i < 18 - 1; i++) {
            if (i + 1 >= uNbTrace) break;
            vec4 a = uTrace[i]; vec4 b = uTrace[i + 1];
            vec2 ab = b.xy - a.xy;
            float l2 = max(dot(ab, ab), 1e-4);
            float k = clamp(dot(vPos.xz - a.xy, ab) / l2, 0.0, 1.0);
            float d = length(vPos.xz - a.xy - ab * k);
            float largeur = mix(a.w, b.w, k);
            if (d > largeur) continue;
            float frais = mix(a.z, b.z, k);
            float bande = 1.0 - smoothstep(largeur * 0.35, largeur, d + bf * 1.5);
            s = max(s, bande * frais);
          }
          float remous = 0.55 + 0.45 * smoothstep(0.25, 0.7, fbm(vPos.xz * 0.45 + vec2(t * 0.3, -t * 0.5)));
          // Quand on est aspiré, la bande s'allume (plus d'écume, voir aussi la lueur turquoise plus bas).
          return s * remous * (0.55 + 0.35 * uAspire);
        }
        // Traînées d'écume épaisses et transparentes, en forme de comète : tête ronde et marquée vers l'aval,
        // queue qui s'affine et s'efface vers l'amont. On voit ainsi dans quel sens file l'eau.
        // (q : mètres, x = vers l'aval, y = en travers ; avance = chemin parcouru par l'eau ; demi = demi-largeur)
        // Comme une rivière : les rangées du milieu filent plus vite que celles des bords. Chaque rangée garde sa
        // vitesse (les traînées ne se déforment jamais) ; la queue se casse en bulles vers l'amont.
        // Lignes de flot (choix de Nad, avec les traînées) : longues lignes fines et ondulées le long du courant,
        // avec un éclat plus clair qui file sur chacune ; elles montrent la courbe du courant.
        float lignesFlot(vec2 q, float graine, float avance, float demi){
          float ecart = 5.5;
          float y = q.y + sin(q.x * 0.045 + graine) * 1.3;
          float rangee = floor(y / ecart);
          float d = abs(fract(y / ecart) - 0.5) * ecart;
          float ligne = 1.0 - smoothstep(0.1, 0.32, d);
          float h = hash(vec2(rangee, graine));
          float eclat = fract((q.x - avance * (0.9 + 0.4 * h)) / 34.0 + h);
          eclat = smoothstep(0.55, 0.92, eclat) * (1.0 - smoothstep(0.92, 1.0, eclat));
          return ligne * (0.28 + 0.9 * eclat);
        }
        float trainees(vec2 q, float graine, float avance, float demi){
          vec2 taille = vec2(21.0, 4.6);
          float rangee = floor(q.y / taille.y);
          float milieu = 1.0 - clamp(abs((rangee + 0.5) * taille.y) / demi, 0.0, 1.0);
          // Rangées décalées, pour que les traînées ne soient pas alignées.
          q.x += hash(vec2(rangee, graine)) * taille.x - avance * (0.55 + 0.65 * milieu);
          vec2 id = floor(q / taille);
          float r = hash(id + graine);
          if (r < 0.32) return 0.0;
          vec2 f = (fract(q / taille) - 0.5) * taille;
          f.y += (hash(id + 3.3) - 0.5) * 1.6 + sin(f.x * 0.3 + r * 6.0) * 0.3;
          float longueur = 8.0 + r * 9.0;
          float u = clamp((f.x + longueur * 0.5) / longueur, 0.0, 1.0);
          // Tête ronde et dodue vers l'aval, corps qui s'affine vers l'amont.
          float rt = 0.55 + 0.25 * r;
          float xt = longueur * 0.5 - rt;
          float d = f.x > xt ? length(vec2(f.x - xt, f.y)) - rt : abs(f.y) - rt * (0.15 + 0.85 * u * u);
          float dans = (1.0 - smoothstep(-0.25, 0.18, d)) * step(-longueur * 0.5, f.x);
          // Queue en bulles : des trous de plus en plus grands vers l'amont.
          float bulles = smoothstep(0.15, 0.4, fract(f.x * 0.42 + r * 3.0) - (1.0 - u) * 0.35);
          dans *= mix(bulles, 1.0, smoothstep(0.45, 0.75, u));
          return dans * (0.2 + 0.8 * u * u) * (0.75 + 0.25 * r);
        }
        void main(){
          // Pas d'eau à l'intérieur de la coque : sinon les crêtes des vagues traversent le pont.
          vec2 qb = vPos.xz - uBateau.xy;
          float longB = (qb.x * uBateau.w + qb.y * uBateau.z) / uCoque.x;
          float largB = (qb.x * uBateau.z - qb.y * uBateau.w) / uCoque.y;
          float eCoque = sqrt(longB * longB + largB * largB);
          if (eCoque < 1.0) discard;
          for (int i = 0; i < 2; i++) {
            if (i >= uNbAutresCoques) break;
            vec2 qa = vPos.xz - uAutresCoques[i].xy;
            float la1 = (qa.x * uAutresCoques[i].w + qa.y * uAutresCoques[i].z) / uAutresTailles[i].x;
            float la2 = (qa.x * uAutresCoques[i].z - qa.y * uAutresCoques[i].w) / uAutresTailles[i].y;
            if (la1 * la1 + la2 * la2 < 1.0) discard;
          }
          vec3 n = normalize(mix(normalize(vNormale), vec3(0.0, 1.0, 0.0), uCalme * 0.35));
          vec3 v = normalize(cameraPosition - vPos);
          float t = uTemps;
          float b = fbm(vPos.xz * 0.12 + vec2(t * 0.15, t * 0.1));
          float loin = length(cameraPosition - vPos);
          // Sillages du bateau et du fantôme : écume des bras, et eau lisse au milieu (moins de rides, reflets plus doux).
          vec2 sj = sillageJoueur(t, b);
          vec2 sf = sillageFant(t, b);
          vec2 sa = sillageAutre(t, b);
          float lisse = max(max(sj.y, sf.y * 0.6), sa.y);
          n = normalize(mix(n, vec3(0.0, 1.0, 0.0), lisse * 0.8));
          // Rides au pixel (elles s'effacent au loin, où elles scintilleraient, et dans l'eau lisse du sillage).
          vec3 nSansRides = n;
          float forceRides = step(uCalme, 0.5) * uDetail * (1.0 - lisse * 0.85) * (1.0 - smoothstep(30.0, 150.0, loin)) * (0.75 + 0.25 * uAmplitude);
          if (forceRides > 0.01) {
            vec2 dpx = fwidth(vPos.xz);
            vec2 dr = rides(vPos.xz, t, max(dpx.x, dpx.y), b) * forceRides;
            n = normalize(n + vec3(-dr.x, 0.0, -dr.y));
          }
          // Distance à la côte la plus proche (carte précalculée pour le niveau).
          vec2 uv = (vPos.xz - uBornes.xy) / uBornes.zw;
          vec4 carte = texture2D(uRivages, uv);
          float rivage = carte.r * ${Sp.toFixed(1)};
          // Icebergs : la côte les suit, et une traînée d'eau claire s'étire derrière eux (elle montre où ils vont).
          float glace = 99.0;
          float traineeGlace = 99.0;
          for (int i = 0; i < ${wp}; i++) {
            if (i >= uNbGlaces) break;
            vec4 g = uGlaces[i];
            vec4 gv = uGlacesV[i];
            vec2 d = vPos.xz - g.xy;
            if (dot(d, d) > (g.z + gv.z + 30.0) * (g.z + gv.z + 30.0)) continue;
            // Contour un peu ondulé (la glace n'est pas un cercle), puis capsule qui s'amincit vers l'arrière.
            float bord = length(d) - g.z * 0.85 + (bruit(d * 0.25 + float(i) * 7.3) - 0.5) * 2.0;
            glace = min(glace, bord);
            float s = clamp(dot(d, -gv.xy), 0.0, gv.z);
            float k = gv.z > 0.01 ? s / gv.z : 0.0;
            float tr = length(d + gv.xy * s) - g.z * (0.9 - 0.5 * k) + k * 3.0 + (bruit(vPos.xz * 0.18 - gv.xy * uTemps * 0.6) - 0.5) * 3.0;
            traineeGlace = min(traineeGlace, tr);
          }
          float rivageEcume = min(rivage, glace + 1.8);
          bool deGlace = min(glace, traineeGlace) < rivage;
          rivage = min(rivage, min(glace, traineeGlace));
          // Clair près des côtes, profond au large.
          vec3 c = mix(uClair, uProfond, smoothstep(0.0, 24.0, rivage + b * 6.0));
          // Tout près de la côte, l'eau est transparente : on voit le sable du fond, et la lumière qui danse dessus.
          float peu = 1.0 - smoothstep(0.0, 7.0, rivage + (b - 0.5) * 3.0);
          if (peu > 0.0) {
            // Sous la glace, pas de sable : un bleu-vert lumineux (la glace immergée).
            vec3 fondSable = mix(uClair * 1.05, deGlace ? vec3(0.3, 0.84, 0.9) : vec3(0.96, 0.86, 0.6), 0.6);
            c = mix(c, fondSable, peu * peu * 0.75);
            if (uDetail > 0.5) {
              // Fines lignes de lumière ondulées (le motif est tordu par un bruit, pour ne pas faire « verre cassé »).
              vec2 pc = vPos.xz * 0.6 + vec2(t * 0.05, -t * 0.03);
              pc += vec2(bruit(pc * 0.5 + t * 0.1), bruit(pc * 0.5 + 4.0 - t * 0.1)) * 1.2;
              float caus = cellules(pc, t * 1.4);
              c += vec3(1.0, 1.0, 0.9) * (1.0 - smoothstep(0.0, 0.07, caus)) * peu * peu * 0.13;
            }
          }
          float marqueCourant = 0.0;
          // Courant le plus fort à cet endroit : mêmes formules que pousseeCourants (bateau.ts), courbure comprise.
          // q = position le long du courant et en travers de sa ligne du milieu : les traînées suivent la courbe.
          float intensite = 0.0;
          float vitesseFlot = 0.0;
          vec2 q0 = vec2(0.0);
          float graine = 0.0;
          float demiCourant = 1.0;
          float coeurCourant = 0.0;
          // Couverture : le plus fort de tous les courants ici (là où deux courants se croisent, pas de bord sombre).
          float couverture = 0.0;
          for (int i = 0; i < ${Cp}; i++) {
            if (i >= uNbCourants) break;
            vec4 ca = uCourA[i];
            vec4 cb = uCourB[i];
            vec2 d = vPos.xz - ca.xy;
            float sl = dot(d, ca.zw);
            float demi = cb.x * 0.5;
            float lg = abs(sl) / demi;
            if (lg >= 1.0) continue;
            float kc = cb.z / cb.x;
            float pente = -kc * sl;
            float norme = sqrt(1.0 + pente * pente);
            float ecart = (dot(d, vec2(-ca.w, ca.z)) - kc * 0.5 * (demi * demi - sl * sl)) / norme;
            float tv = abs(ecart) / (cb.y * 0.5);
            if (tv >= 1.0) continue;
            float pt = 1.0 - tv * tv;
            float pl = lg < 0.75 ? 1.0 : 1.0 - pow((lg - 0.75) / 0.25, 2.0);
            float iv0 = pt * pt * pl * pl;
            couverture = max(couverture, iv0);
            if (iv0 * cb.w > intensite * vitesseFlot) {
              intensite = iv0;
              vitesseFlot = cb.w;
              q0 = vec2(sl * norme, ecart);
              graine = float(i) * 7.3;
              demiCourant = cb.y * 0.5;
              coeurCourant = pt * pl;
            }
          }
          // Le courant forme une « rivière » d'eau turquoise plus claire, avec des traînées
          // d'écume qui filent dans son sens.
          if (intensite > 0.02 && vitesseFlot > 0.05) {
            // Bords irréguliers : un bruit lent, qui dérive avec le courant, grignote les bords (jamais le cœur).
            float nc = fbm(vec2(q0.x - t * 0.5, q0.y) * 0.035 + graine);
            float iv = clamp(couverture - smoothstep(0.3, 0.7, nc) * (1.0 - couverture), 0.0, 1.0);
            // Les courants faibles se voient moins, mais se voient toujours.
            float visible = clamp(0.45 + vitesseFlot / 8.0 * 0.55, 0.0, 1.0);
            // Le motif avance en continu, sans boucle, à la vitesse du courant (plus vite au milieu, voir trainees).
            float avance = vitesseFlot * 1.3 * t;
            // Traînées d'écume en comète, et dessous de fines lignes de flot.
            float motif = max(trainees(q0, graine, avance, demiCourant) * 0.85, lignesFlot(q0, graine + 2.0, avance, demiCourant) * 0.6);
            vec3 turquoise = mix(uClair, vec3(0.55, 0.95, 0.92), 0.35) * 1.08;
            c = mix(c, turquoise, smoothstep(0.0, 0.8, iv) * 0.55 * visible);
            // Veine du milieu un peu plus claire, et longues moires étirées dans le sens du flot qui défilent avec lui :
            // on lit une rivière qui file, même entre les traînées.
            c = mix(c, turquoise * 1.1 + vec3(0.03, 0.05, 0.05), coeurCourant * coeurCourant * 0.3 * visible);
            float moire = bruit(vec2((q0.x - avance * 1.1) * 0.045, q0.y * 0.5 + graine));
            c += vec3(0.07, 0.12, 0.12) * smoothstep(0.58, 0.78, moire) * smoothstep(0.15, 0.7, iv) * visible;
            // Au loin, les traînées s'effacent un peu (elles faisaient un semis de tirets) : la rivière turquoise suffit.
            marqueCourant = motif * smoothstep(0.1, 0.6, iv) * 0.62 * visible * (1.0 - 0.55 * smoothstep(90.0, 220.0, loin));
          }
          // Tourbillons (dessinés par la mer elle-même : rien ne passe au-dessus) : bord turquoise, eau qui fonce
          // jusqu'à l'œil bleu nuit, longs filets d'écume en spirale qui s'enroulent vers le centre dans le sens
          // de l'eau (le cœur tourne plus vite), couronne d'écume qui bouillonne au bord, liseré autour de l'œil.
          float ecumeTourb = 0.0;
          for (int i = 0; i < ${Kf}; i++) {
            vec4 cr = uCreux[i];
            if (cr.z <= 0.0) continue;
            vec2 e = vPos.xz - cr.xy; float r = length(e); float u = r / cr.z;
            if (u >= 1.12) continue;
            float sens = uCreuxSens[i];
            float a = atan(e.y, e.x);
            float dedans = 1.0 - smoothstep(0.92, 1.06, u);
            vec3 turq = mix(uClair, vec3(0.42, 0.95, 0.92), 0.45);
            c = mix(c, turq, dedans * smoothstep(0.5, 0.95, u) * 0.5);
            float creuxC = pow(1.0 - smoothstep(0.0, 0.8, u), 1.5);
            c = mix(c, vec3(0.02, 0.07, 0.22), dedans * creuxC * 0.88);
            // La pente tournée vers le soleil s'éclaire, l'autre s'assombrit : on lit l'entonnoir.
            if (r > 0.01) c *= 1.0 + dot(-e / r, normalize(uDir.xz)) * 0.22 * dedans * (1.0 - u);
            float lu = log(max(u, 0.02));
            // Bruit qui tourne avec l'eau (pas de couture à l'angle ±π).
            float ang = sens * t * 0.32;
            vec2 pr = mat2(cos(ang), sin(ang), -sin(ang), cos(ang)) * e;
            float casse = fbm(pr * 0.09 + vec2(lu * 2.0, 0.0));
            // Grands filets : 5 bras en spirale logarithmique, qui tournent ; chaque bras est un fil fin et cassé.
            float phi = a + sens * 2.6 * lu - sens * t * 0.32;
            float s1 = abs(fract(phi * 5.0 / 6.2832 + casse * 0.6) - 0.5);
            float fil1 = (1.0 - smoothstep(0.02, 0.09 + 0.05 * u, s1)) * smoothstep(0.3, 0.62, casse);
            // Fins filets du cœur, plus serrés et plus rapides.
            float phi2 = a + sens * 3.4 * lu - sens * t * 0.75;
            float s2 = abs(fract(phi2 * 9.0 / 6.2832 + casse * 0.9) - 0.5);
            float fil2 = (1.0 - smoothstep(0.015, 0.07, s2)) * smoothstep(0.35, 0.6, casse) * (1.0 - smoothstep(0.35, 0.7, u));
            float profil = smoothstep(0.07, 0.2, u) * (1.0 - smoothstep(0.82, 0.97, u));
            ecumeTourb = max(ecumeTourb, max(fil1 * 0.75, fil2 * 0.6) * profil);
            // Couronne d'écume qui bouillonne au bord (où l'eau commence à tourner).
            float ondule = 0.025 * sin(a * 7.0 + sens * t * 1.1) + 0.02 * (casse - 0.5);
            float couronne = 1.0 - smoothstep(0.0, 0.045, abs(u - 0.97 - ondule));
            float bouillon = smoothstep(0.38, 0.62, fbm(pr * 0.22 + vec2(t * 0.4, -t * 0.3)));
            ecumeTourb = max(ecumeTourb, couronne * (0.35 + 0.55 * bouillon));
            // Liseré blanc autour de l'œil.
            ecumeTourb = max(ecumeTourb, (1.0 - smoothstep(0.0, 0.025, abs(u - 0.085 - 0.01 * sin(a * 5.0 - sens * t * 2.0)))) * 0.6);
          }
          // Hauts-fonds : « eau peu profonde ». Un anneau d'eau turquoise lumineuse (lagon), puis le sable doré
          // qui affleure vers le cœur, avec ses rides et la lumière qui danse dessus ; au bord, de petites vagues
          // qui arrivent vers le banc et cassent en écume. Le bord est flou et irrégulier (un bruit grignote
          // le bord, jamais le cœur). fv ≈ 0,36 au bord logique du banc (le cercle du bateau).
          float fond = texture2D(uFonds, uv).r;
          float bordFond = 0.0;
          if (fond > 0.003) {
            float nf = fbm(vPos.xz * 0.045 + vec2(5.2, 1.3));
            float fv = clamp(fond - smoothstep(0.3, 0.7, nf) * 0.9 * (1.0 - fond), 0.0, 1.0);
            float taches = fbm(vPos.xz * 0.22 + vec2(1.7, 8.1));
            vec3 lagon = mix(uClair, vec3(0.2, 0.9, 0.86), 0.7) * 1.06;
            c = mix(c, lagon, smoothstep(0.0, 0.42, fv) * 0.85);
            // Sable vu à travers l'eau : doré, teinté de turquoise sur les bords, rides ondulées du fond.
            float ridesSable = sin(dot(vPos.xz, vec2(0.62, 0.36)) + taches * 6.0) * 0.5 + 0.5;
            vec3 sable = mix(vec3(1.0, 0.88, 0.6), lagon, 0.42 - 0.3 * smoothstep(0.5, 1.0, fv));
            sable *= 0.93 + 0.09 * taches + 0.06 * ridesSable;
            c = mix(c, sable, smoothstep(0.3, 0.8, fv) * 0.88);
            if (uDetail > 0.5) {
              // Lumière qui danse sur le sable (même motif que près des plages).
              vec2 pf = vPos.xz * 0.5 + vec2(t * 0.05, -t * 0.03);
              pf += vec2(bruit(pf * 0.5 + t * 0.1), bruit(pf * 0.5 + 4.0 - t * 0.1)) * 1.2;
              float causF = cellules(pf, t * 1.4);
              c += vec3(1.0, 1.0, 0.9) * (1.0 - smoothstep(0.0, 0.08, causF)) * smoothstep(0.25, 0.7, fv) * 0.16;
            }
            // Petites vagues qui arrivent vers le banc (elles avancent vers le cœur) et se cassent par endroits.
            float bandeF = smoothstep(0.1, 0.24, fv) * (1.0 - smoothstep(0.44, 0.56, fv));
            float phaseV = fract(fv * 9.0 - t * 0.45 + nf * 0.8);
            float creteF = smoothstep(0.72, 0.93, phaseV) * (1.0 - smoothstep(0.93, 1.0, phaseV));
            float casseesF = smoothstep(0.38, 0.62, fbm(vPos.xz * 0.16 + vec2(t * 0.06, -t * 0.04)));
            // Et un liseré d'écume qui respire tout autour, sur le bord du banc.
            float lisereF = 1.0 - smoothstep(0.0, 0.05, abs(fv - 0.34 - 0.025 * sin(t * 1.4 + nf * 9.0)));
            bordFond = bandeF * creteF * casseesF * 0.75 + lisereF * smoothstep(0.3, 0.55, taches) * 0.55;
          }
          // Risées (rafales qui glissent) : l'eau fonce (bleu nuit) et se ride de petites rides serrées qui filent avec
          // la rafale, le bord avant (là où le vent arrive) un peu plus sombre. Peu de calcul : deux bruits par pixel,
          // seulement dans une risée.
          for (int i = 0; i < ${Tp}; i++) {
            if (i >= uNbRisees) break;
            vec4 ra = uRisees[i];
            vec2 d = vPos.xz - ra.xy;
            if (dot(d, d) > ra.z * ra.z * 1.5) continue;
            vec2 dir = uRiseesV[i].xy;
            vec2 q = vec2(dot(d, dir), dot(d, vec2(-dir.y, dir.x)));
            float nr = bruit(q * 0.07 + vec2(-t * 0.3, float(i) * 3.7));
            float k = length(q * vec2(0.9, 1.05)) / ra.z + (nr - 0.5) * 0.35;
            float w = (1.0 - smoothstep(0.55, 1.0, k)) * ra.w;
            if (w <= 0.001) continue;
            c = mix(c, vec3(0.02, 0.09, 0.28), w * 0.78);
            float avant = smoothstep(0.0, 0.6, q.x / ra.z) * (1.0 - smoothstep(0.0, 0.18, abs(k - 0.82)));
            c *= 1.0 - avant * 0.3 * ra.w;
            vec2 qr = q + vec2(sin(q.y * 0.25 + nr * 4.0) * 1.2, 0.0);
            float ride = smoothstep(0.55, 0.95, sin(qr.x * 2.2 - t * 9.0 + nr * 6.0)) * smoothstep(0.3, 0.6, bruit(q * vec2(0.5, 0.18) + vec2(-t * 1.5, 0.0)));
            c += vec3(0.4, 0.55, 0.75) * ride * w * 0.3 * (0.5 + 0.5 * uSoleilForce);
          }
          // Eau du milieu du sillage : brassée de petites bulles, un peu plus claire et turquoise.
          c = mix(c, c * 1.08 + vec3(0.0, 0.06, 0.065), lisse * 0.6);
          // Les rides et les vagues prennent la lumière : faces tournées vers le soleil plus claires, creux plus sombres.
          float eclaire = dot(n, uDir) - dot(nSansRides, uDir);
          c *= 1.0 + clamp(eclaire * 2.2, -0.16, 0.2) * (0.4 + 0.6 * uSoleilForce);
          // Lumière à travers les crêtes : vue à contre-jour, la crête des vagues devient turquoise.
          float haut = clamp(vPos.y / max(uAmplitude * 0.9, 0.4), 0.0, 1.0);
          float contreJour = pow(clamp(dot(-v, uDir) * 0.5 + 0.5, 0.0, 1.0), 3.0);
          c += uClair * haut * haut * haut * (0.03 + 0.16 * contreJour) * uSoleilForce * (1.0 - uCalme * 0.5);
          if (uCalme > 0.0) {
            float calme = min(uCalme, 1.0);
            // Mer calme : la houle prend une lumière douce (côté soleil plus clair), sans reflets nets.
            vec3 nh = normalize(vNormale);
            c *= 1.0 + clamp(dot(nh.xz, normalize(uDir.xz)) * 2.2, -0.12, 0.12) * calme;
            // Et de grandes plaques d'eau plus claires, un peu turquoise, qui dérivent (sans aucune ligne).
            float plaque = smoothstep(0.3, 0.8, fbm(vPos.xz * 0.025 + vec2(t * 0.012, -t * 0.008)));
            c = mix(c, c * 1.12 + vec3(0.0, 0.035, 0.04), plaque * 0.55 * calme);
          }
          // Ciel et nuages reflétés (Fresnel : presque rien en regardant droit dans l'eau, beaucoup au ras de l'eau).
          vec3 r = reflect(-v, n);
          r.y = abs(r.y);
          float cosv = max(dot(n, v), 0.0);
          float fres = 0.02 + 0.98 * pow(1.0 - cosv, 5.0);
          // Mer calme : le ciel se reflète moins, l'eau garde sa couleur.
          float poidsCiel = clamp(fres * (1.15 - 0.35 * uCalme), 0.0, 0.8 - 0.2 * uCalme);
          c = mix(c, cielDans(r, poidsCiel), poidsCiel);
          // Éclair : la mer renvoie un éclat lavande, surtout sous l'éclair et au ras de l'eau.
          if (uFlash > 0.0) c += vec3(0.62, 0.62, 0.85) * uFlash * (pow(max(dot(r, uEclairDir), 0.0), 16.0) * 0.6 + fres * 0.08);
          // Reflets du soleil : une tache douce, et des éclats scintillants sur les rides (le chemin de lumière).
          float spec = max(dot(r, uDir), 0.0);
          // Paillettes : de petits points qui s'allument et s'éteignent sur le chemin du soleil.
          // (Seulement près du reflet du soleil : ailleurs pow(spec, 260) est nul, inutile de calculer le bruit.)
          float eclats = 0.0;
          if (spec > 0.97 && uDetail > 0.5) {
            float scint = bruit(vPos.xz * 4.5 + vec2(t * 2.3, -t * 1.7)) * bruit(vPos.xz * 7.1 - vec2(t * 1.9, t * 2.6));
            eclats = pow(spec, 260.0) * smoothstep(0.42, 0.62, scint) * (1.0 - smoothstep(60.0, 220.0, loin));
          }
          c += uSoleil * (pow(spec, 1200.0) * 2.5 + eclats * 5.0 * uDetail + pow(spec, 40.0) * 0.14) * uSoleilForce;
          // Écume du rivage, qui respire avec les vagues.
          // (Pas d'écume le long de la traînée d'un iceberg : seulement autour de la glace, rivageEcume.)
          float bord = rivageEcume - (0.8 + 0.8 * sin(t * 1.6 + rivageEcume * 0.6)) + b * 1.5;
          float ecume = 1.0 - smoothstep(0.0, 2.6, bord);
          ecume += (1.0 - smoothstep(0.0, 0.7, abs(rivageEcume - 5.5 - sin(t * 1.3) * 1.5 + b * 2.0))) * 0.45;
          // Vagues qui arrivent vers la plage : des lignes d'écume qui avancent vers la côte et se défont.
          if (rivageEcume < 13.0 && rivageEcume > 1.0) {
            float arrivee = fract(rivageEcume / 4.5 + t * 0.22 + b * 0.35);
            float ligne = smoothstep(0.82, 0.95, arrivee) * (1.0 - smoothstep(0.95, 1.0, arrivee));
            ecume += ligne * smoothstep(0.35, 0.65, bruit(vPos.xz * 0.35 + vec2(t * 0.1, 0.0)))
              * (1.0 - smoothstep(4.0, 13.0, rivageEcume)) * smoothstep(1.0, 3.0, rivageEcume) * 0.55;
          }
          // Ombre de la coque sur l'eau : une zone bleu sombre et douce autour du bateau, un peu décalée à l'opposé
          // du soleil (le bateau paraît posé dans l'eau). Sous l'écume du bord ; rien à l'intérieur (trou de la coque).
          if (eCoque < 2.6) {
            vec2 qo = qb + normalize(uDir.xz + vec2(1e-4)) * 0.9;
            float lo = (qo.x * uBateau.w + qo.y * uBateau.z) / (uCoque.x * 1.12);
            float la = (qo.x * uBateau.z - qo.y * uBateau.w) / (uCoque.y * 1.45);
            float ombreCoque = 1.0 - smoothstep(0.75, 1.75, sqrt(lo * lo + la * la));
            c = mix(c, uProfond * 0.6, ombreCoque * 0.38);
          }
          // Autour de la coque : dentelle collée au bord, vague d'étrave en moustache, bourrelet devant l'étrave.
          if (eCoque < 2.4) {
            float eTmp;
            ecume += ecumeDeCoque(uBateau, uCoque, uVitesse, b, t, eTmp);
          }
          // Écran titre : les deux autres bateaux ont aussi leur écume (et pas d'eau dans leur coque).
          for (int i = 0; i < 2; i++) {
            if (i >= uNbAutresCoques) break;
            float eA;
            ecume += ecumeDeCoque(uAutresCoques[i], uAutresTailles[i].xy, uAutresTailles[i].z, b, t, eA);
          }
          float s = sj.x + sf.x * uPoidsFant + sa.x;
          float sillageAutre = uNbTrace > 1 ? traceSillage(t, b) : 0.0;
          s += sillageAutre;
          // Petites crêtes blanches, plus nombreuses quand la mer est forte.
          float crete = smoothstep(1.3, 1.75, vPos.y / max(uAmplitude, 0.5) + b * 0.5) * (0.12 + 0.12 * uAmplitude) * (1.0 - uCalme * 0.3);
          // Pluie : près de la caméra, de petits ronds qui s'ouvrent là où tombent les gouttes (un par case de 0,9 m,
          // pas tous en même temps). Seulement sous la pluie.
          float pluie = 0.0;
          if (uPluie > 0.0) {
            float dc = distance(vPos.xz, cameraPosition.xz);
            if (dc < 40.0) {
              vec2 gp = vPos.xz * 1.1;
              vec2 ci = floor(gp);
              float hp = hash(ci);
              vec2 op = vec2(hash(ci + 7.1), hash(ci + 3.3)) - 0.5;
              float ph = fract(uTemps * 1.4 + hp * 5.0);
              float dp = length(fract(gp) - 0.5 - op * 0.45);
              pluie = smoothstep(0.045, 0.0, abs(dp - ph * 0.32)) * (1.0 - ph) * (1.0 - ph) * step(0.55, hp) * (1.0 - dc / 40.0) * uPluie * 0.32;
            }
          }
          c = mix(c, uEcume, clamp(ecume + s + crete + marqueCourant + bordFond + ecumeTourb + pluie, 0.0, 1.0));
          // Aspiré : le sillage de l'autre bateau s'allume en turquoise, avec des reflets qui filent dans son sens.
          if (uAspire > 0.0 && sillageAutre > 0.0) {
            float file = 0.7 + 0.3 * sin(dot(vPos.xz, vec2(0.9, 0.6)) * 1.3 - t * 6.0);
            c = mix(c, vec3(0.42, 0.98, 0.92), clamp(sillageAutre * 2.2, 0.0, 1.0) * uAspire * 0.55 * file);
          }
          gl_FragColor = vec4(c, 1.0);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
          #include <fog_fragment>
        }`});this.maillage=new V(e,t),this.maillage.frustumCulled=!1}flash(e,t){this.uniforms.uFlash.value=e,this.uniforms.uEclairDir.value.copy(t)}ambiance(e){let t=Lf[e],n=this.uniforms;n.uProfond.value.setHex(t.mer.profond),n.uClair.value.setHex(t.mer.clair),n.uEcume.value.setHex(t.mer.ecume),n.uCiel.value.setHex(t.ciel[2]).lerp(new z(t.ciel[1]),.4),n.uCielHaut.value.setHex(t.ciel[0]),n.uCielMilieu.value.setHex(t.ciel[1]),n.uCielHorizon.value.setHex(t.ciel[2]),n.uNuages.value.setHex(t.nuages),n.uSoleil.value.setHex(t.soleil),n.uSoleilForce.value=e===`nuit`?.7:Vf(e)?1:e===`gris`||e===`brume`?.35:.15,n.uPluie.value=+(e===`tempete`)}rivages(e){let n=(e.courants??[]).slice(0,Cp);this.uniforms.uNbCourants.value=n.length,n.forEach((e,t)=>{let n=xd(e.angle);this.uniforms.uCourA.value[t].set(e.x,e.z,n.x,n.z),this.uniforms.uCourB.value[t].set(e.longueur,e.largeur,e.courbure??0,e.force)}),qf=(e.tourbillons??[]).slice(0,Kf).map(e=>({x:e.x,z:e.z,rayon:e.rayon,profondeur:e.rayon*Gf})),this.uniforms.uCreux.value.forEach((e,t)=>{let n=qf[t];e.set(n?.x??0,n?.z??0,n?.rayon??0,n?.profondeur??0)}),this.uniforms.uCreuxSens.value.forEach((t,n,r)=>r[n]=e.tourbillons?.[n]?.sens??1);let r=[...e.iles.map((e,t)=>({x:e.x,z:e.z,r:pp(e.rayon)*1.04,graine:t*1.7+.4})),...lf(e.arrivee).bras.map(e=>({x:e.x,z:e.z,r:e.rayon*1.12,graine:null})),...e.rochers.map(e=>({x:e.x,z:e.z,r:e.rayon*1.05,graine:null})),...(e.bouees??[]).map(e=>({x:e.x,z:e.z,r:1.4,graine:null}))],i=Math.min(e.depart.x,e.arrivee.x),a=Math.max(e.depart.x,e.arrivee.x),s=Math.min(e.depart.z,e.arrivee.z),c=Math.max(e.depart.z,e.arrivee.z);for(let t of e.courants??[]){let e=Math.hypot(t.longueur,t.largeur)/2+Math.abs(t.courbure??0)*t.longueur/8;i=Math.min(i,t.x-e),a=Math.max(a,t.x+e),s=Math.min(s,t.z-e),c=Math.max(c,t.z+e)}let l=(e.hautsFonds??[]).map(e=>({x:e.x,z:e.z,r:e.rayon}));for(let e of[...r,...l])i=Math.min(i,e.x-e.r),a=Math.max(a,e.x+e.r),s=Math.min(s,e.z-e.r),c=Math.max(c,e.z+e.r);i-=58,s-=58,a+=58,c+=58;let u=1.6,d=Math.min(512,Math.ceil((a-i)/u)),f=Math.min(512,Math.ceil((c-s)/u)),p=new Uint8Array(d*f*4),m=new Uint8Array(d*f*4);for(let e=0;e<f;e++){let t=s+(e+.5)/f*(c-s);for(let n=0;n<d;n++){let o=i+(n+.5)/d*(a-i),s=Sp;for(let e of r){let n=o-e.x,r=t-e.z;if(Math.abs(n)-e.r*1.2>s||Math.abs(r)-e.r*1.2>s)continue;let i=e.graine===null?e.r:e.r*fp(Math.atan2(r,n),e.graine,e.r);s=Math.min(s,Math.hypot(n,r)-i)}let c=(e*d+n)*4;p[c]=Math.round(Math.max(0,s)/Sp*255);let u=0;for(let e of l){let n=Math.atan2(t-e.z,o-e.x),r=1+.07*Math.sin(3*n+e.x*.37)+.05*Math.sin(5*n+e.z*.53),i=(Math.hypot(o-e.x,t-e.z)/(e.r*r)-.55)/.7;i<1&&(u=Math.max(u,1-Math.max(0,i)))}m[c]=Math.round(u*255)}}this.carteRivages?.dispose();let h=new Di(p,d,f,w);h.magFilter=o,h.minFilter=o,h.wrapS=t,h.wrapT=t,h.needsUpdate=!0,this.carteRivages=h,this.uniforms.uRivages.value=h,this.carteFonds?.dispose();let g=new Di(m,d,f,w);g.magFilter=o,g.minFilter=o,g.needsUpdate=!0,this.carteFonds=g,this.uniforms.uFonds.value=g,this.uniforms.uBornes.value.set(i,s,a-i,c-s)}traceSillage(e){let t=this.uniforms,n=Math.min(e.length,18),r=e.length-n;for(let i=0;i<n;i++){let n=e[r+i];t.uTrace.value[i].set(n.x,n.z,n.fraicheur,n.largeur)}t.uNbTrace.value=n}aspiration(e){this.uniforms.uAspire.value=e}essaiSansSillage=!1;details(e){this.uniforms.uDetail.value=+!!e}qualite(){return this.pas===bp(vp)?`légère`:this.uniforms.uDetail.value===0?`sans détails`:`belle`}sansDetails(){return this.uniforms.uDetail.value!==0&&(this.uniforms.uDetail.value=0,!0)}legere(){return this.sansDetails(),this.pas!==bp(vp)&&(this.maillage.geometry.dispose(),this.maillage.geometry=xp(vp),this.pas=bp(vp),!0)}coque(e){let[t,n]=hp[e];this.uniforms.uCoque.value.set(t,n),this.reculPoupe=t*.85}risees(e){let t=Math.min(e.length,Tp);this.uniforms.uNbRisees.value=t;for(let n=0;n<t;n++){let t=e[n];this.uniforms.uRisees.value[n].set(t.x,t.z,t.rayon,t.visible),this.uniforms.uRiseesV.value[n].set(t.dx,t.dz,0,0)}}autresSillages(e,t){let n=this.uniforms;this.autresManuels=!!e,n.uPoidsFant.value=e?1:.45,[[this.sillageFantome,`Fant`],[this.sillageAutre,`Autre`]].forEach(([r,i],a)=>{let o=e?.[a];if(!o){r.vider(),n[`uNb${i}`].value=0;return}let s=o.x+Math.sin(o.cap)*o.recul,c=o.z+Math.cos(o.cap)*o.recul;r.ajouter(s,c,t),n[`uNb${i}`].value=r.envoyer(n[`u${i}`].value,s,c,t,n[`uBorne${i}`].value)})}autresCoques(e){let t=this.uniforms,n=Math.min(2,e?.length??0);t.uNbAutresCoques.value=n;for(let r=0;r<n;r++){let n=e[r],[i,a]=hp[n.type];t.uAutresCoques.value[r].set(n.x,n.z,Math.cos(n.cap),Math.sin(n.cap)),t.uAutresTailles.value[r].set(i,a,n.vitesse)}}glaces(e){let t=Math.min(e.length,wp);this.uniforms.uNbGlaces.value=t;for(let n=0;n<t;n++){let t=e[n],r=Math.hypot(t.vx,t.vz);this.uniforms.uGlaces.value[n].set(t.x,t.z,t.rayon,r);let i=Math.min(r*3,t.rayon*4);this.uniforms.uGlacesV.value[n].set(r>.01?t.vx/r:0,r>.01?t.vz/r:0,i,0)}}miseAJour(e,t,n,r,i=e,a=1,o=r){let s=this.pas*a,c=Math.round(i.x/s)*s,l=Math.round(i.z/s)*s;this.maillage.position.set(c,0,l),this.maillage.scale.set(a,1,a);let u=this.uniforms;u.uTemps.value=r,u.uAmplitude.value=Hf,u.uVitesse.value=t,u.uBateau.value.set(e.x,e.z,Math.cos(e.cap),Math.sin(e.cap)),u.uFantomeVisible.value=+!!n,n&&u.uFantome.value.set(n.x,n.z,Math.cos(n.cap),Math.sin(n.cap));let d=(e,t)=>({x:e.x+Math.sin(e.cap)*t,z:e.z+Math.cos(e.cap)*t}),f=d(e,this.reculPoupe);if(t>.02?this.sillageJoueur.ajouter(f.x,f.z,o):this.sillageJoueur.vider(),u.uNbJoueur.value=this.essaiSansSillage?0:this.sillageJoueur.envoyer(u.uJoueur.value,f.x,f.z,o,u.uBorneJoueur.value),!this.autresManuels){if(n&&this.sillageDuFantome){let e=d(n,this.reculPoupe);this.sillageFantome.ajouter(e.x,e.z,o),u.uNbFant.value=this.sillageFantome.envoyer(u.uFant.value,e.x,e.z,o,u.uBorneFant.value)}else this.sillageFantome.vider(),u.uNbFant.value=0}}},Np=new Go(1,10,6),Pp=new Go(1,12,9),Fp=new Go(1,6,4),Ip=new _a(.22,.32,1,8),Lp=new _a(1,.8,1,10,1),G={sableMouille:0xe8b060,sable:0xffe6a6,herbeBas:3120709,herbeHaut:9429852,colline:4571214,collineHaut:0xa6ec6a,tronc:0xa4683a,troncClair:0xcf9257,palme:2533450,palmeHaut:8381546,palme2:3718482,palme2Haut:0xa0ef74,coco:7225634,cocoHaut:0x9c6436,arbre:1732678,arbreHaut:5423216,arbreJaune:8370226,arbreJauneHaut:0xd9f070,buisson:1604158,buissonHaut:5028954,fleurs:[0xff5fa8,0xffffff,0xffd030,0xb07dff,0xff8a3d],falaise:0xc2704a,falaiseHaut:0xf6c992,galet:8949946,galetHaut:0xd3d8f2,mousse:5029711,mousseHaut:0x9be56a,etoile:0xff6f5e,etoileHaut:0xffa48c,coquillage:0xffc9d6,coquillageHaut:0xfff6f0},Rp={...G,fleurs:[...G.fleurs]},zp={sableMouille:0xa99a88,sable:0xe6dccd,herbeBas:0xc6d8f0,herbeHaut:0xffffff,colline:0xd2e0f4,collineHaut:0xffffff,buisson:3107416,buissonHaut:6068864,fleurs:[0xffffff,0xf4f8ff,0xe8f2ff,0xffffff,0xf0f6ff],falaise:9076630,falaiseHaut:0xc8c2d8,mousse:0xdfe9f8,mousseHaut:0xffffff,etoile:9085640,etoileHaut:0xc4d4ee},Bp=!1;function Vp(e){Bp=e,Object.assign(G,Rp,e?zp:{})}var Hp=new va(1,1,9,1);function Up(e,t,n,r){let i=n*.95;e.ajouter(Ip,8014378,W(t,U(0,i*.12,0,0,0,0,1.2,i*.24,1.2)),0xa4683a);for(let n=0;n<4;n++){let a=n/4,o=(1-a*.68)*(.32*i+.6),s=i*(.22+a*.62),c=i*.34,l=r*2.3+n*.7;e.ajouter(Hp,2054726,W(t,U(0,s+c/2,0,0,l,0,o,c,o)),4164202,.7),e.ajouter(Hp,0xdfeafa,W(t,U(0,s+c*.62,0,0,l+.35,0,o*.72,c*.62,o*.72)),0xffffff,.95)}}function Wp(e,t,n){let r=new L().subVectors(t,e),i=r.length(),a=new Ft().setFromUnitVectors(new L(0,1,0),r.normalize());return new on().compose(new L().addVectors(e,t).multiplyScalar(.5),a,new L(n,i*1.02,n))}var Gp=(()=>{let e=3.6,t=[],n=[];for(let n=0;n<=12;n++){let r=n/12,i=Math.sin(r*Math.PI*.8)*.85-r*r*1.7,a=.08+.72*Math.sin(Math.min(1,r*1.1)*Math.PI)**.75,o=a*.4;t.push(r*e,i+o,-a,r*e,i,0,r*e,i+o,a)}for(let e=0;e<12;e++){let t=e*3,r=t+3;n.push(t,t+1,r,r,t+1,r+1,t+1,t+2,r+1,r+1,t+2,r+2)}let r=new Fr;r.setAttribute(`position`,new B(t,3)),r.setIndex(n);let i=new Fr;i.setAttribute(`position`,new B(t,3));let a=[];for(let e=0;e<n.length;e+=3)a.push(n[e],n[e+2],n[e+1]);i.setIndex(a),r.computeVertexNormals(),i.computeVertexNormals();let o=jf([r,i]);return r.dispose(),i.dispose(),o})();function Kp(e,t,n,r,i){if(Bp)return Up(e,t,n*.85,i);let a=[];for(let e=0;e<=6;e++){let t=e/6;a.push(new L(Math.sin(t*1.2)*r,t*n,0))}let o=new ka(a),s=Math.max(5,Math.round(n/.6));for(let n=0;n<s;n++){let r=n/s,i=.36-.14*r;e.ajouter(Lp,n%2?G.tronc:9656623,W(t,Wp(o.getPoint(r),o.getPoint((n+1)/s),i)),G.troncClair,.9)}let c=o.getPoint(1);for(let n=0;n<8;n++){let r=n/8*Math.PI*2+i,a=n%2?.28:-.08,o=.9+.2*((n*7+Math.round(i*3))%3)/2;e.ajouter(Gp,n%2?G.palme:G.palme2,W(t,U(c.x,c.y+.1,c.z,0,-r,a,o,o,o)),n%2?G.palmeHaut:G.palme2Haut,.75)}for(let n=0;n<3;n++){let r=i+n*2.1;e.ajouter(Fp,G.coco,W(t,U(c.x+Math.cos(r)*.32,c.y-.3,c.z+Math.sin(r)*.32,0,0,0,.3,.32,.3)),G.cocoHaut)}}function qp(e,t,n,r){if(Bp)return Up(e,t,n*1.6,r);e.ajouter(Ip,G.tronc,W(t,U(0,n/2,0,0,0,0,1.1,n,1.1)),G.troncClair);let i=Math.abs(Math.round(r))%3==1,a=i?G.arbreJaune:G.arbre,o=i?G.arbreJauneHaut:G.arbreHaut,s=1.7+r%2*.5,c=n+s*.55;e.ajouter(Pp,a,W(t,U(0,c,0,0,0,0,s,s*.92,s)),o,.7);for(let n=0;n<3;n++){let i=r*1.7+n*2.1,l=s*(.55+n%2*.1);e.ajouter(Np,a,W(t,U(Math.cos(i)*s*.7,c-s*.25+n%2*s*.35,Math.sin(i)*s*.7,0,0,0,l,l*.92,l)),o,.7)}}function Jp(e,t,n,r){let i=G.fleurs[Math.abs(Math.round(r*7))%G.fleurs.length];for(let a=0;a<2;a++){let o=r+a*3.1,s=n*(.75+a%2*.25),c=Math.cos(o)*n*.6,l=s*.55,u=Math.sin(o)*n*.6;e.ajouter(Np,G.buisson,W(t,U(c,l,u,0,0,0,s,s*.8,s)),G.buissonHaut,.75);for(let o=0;o<5;o++){let d=r*1.3+o*2.4+a,f=.35+.9*(o*3%5)/4,p=Math.cos(f)*Math.cos(d),m=Math.cos(f)*Math.sin(d),h=.22*Math.min(1.4,Math.max(.7,n));e.ajouter(Fp,i,W(t,U(c+p*s,l+Math.sin(f)*s*.8,u+m*s,0,0,0,h,h*.75,h)),i,1)}}}var Yp=(()=>{let e=new Ro(1,2),t=e.attributes.position;for(let e=0;e<t.count;e++){let n=t.getX(e),r=t.getY(e),i=t.getZ(e),a=1+.08*Math.sin(n*2.3+i*1.4)*Math.cos(r*1.9)+.05*Math.sin(i*3.1-r*2.2);t.setXYZ(e,n*a,r*a*.82,i*a)}return e.computeVertexNormals(),e})(),Xp=(()=>{let e=new Ro(1,0).toNonIndexed(),t=e.attributes.position;for(let e=0;e<t.count;e++){let n=t.getX(e),r=t.getY(e),i=t.getZ(e);t.setXYZ(e,n,Math.max(-.3,r)*(1.1+.35*n),i*.85)}return e.computeVertexNormals(),e})();function Zp(e,t,n,r,i){let a=i?G.falaise:G.galet,o=i?G.falaiseHaut:G.galetHaut,s=2+Math.abs(Math.round(r*7))%2;for(let i=0;i<s;i++){let s=r*3+i*2.2,c=n*(1-i*.28),l=i===0?0:n*.75;e.ajouter(Xp,a,W(t,U(Math.cos(s)*l,0,Math.sin(s)*l,.1*Math.sin(s),s,.08,c,c*(1.1+i%2*.3),c*.85)),o,.8)}}function Qp(e,t,n,r,i,a,o){e.ajouter(Yp,G.galet,U(t,n,r,0,a*2.1,.12*Math.sin(a*5),i,i,i),G.galetHaut,.85),o&&e.ajouter(Pp,G.mousse,U(t+i*.1,n+i*.72,r,0,a,0,i*.62,i*.22,i*.58),G.mousseHaut,.9)}function $p(e,t,n,r,i){for(let a=0;a<5;a++){let o=i+a/5*Math.PI*2;e.ajouter(Fp,G.etoile,U(t+Math.cos(o)*.32,n,r+Math.sin(o)*.32,0,-o,0,.42,.09,.14),G.etoileHaut,.9)}e.ajouter(Fp,G.etoile,U(t,n+.02,r,0,0,0,.2,.1,.2),G.etoileHaut,.9)}var em=new va(.28,.5,7,1).rotateX(-1.2);function tm(e,t,n,r,i){e.ajouter(em,G.coquillage,U(t,n+.1,r,0,i*3,0),G.coquillageHaut,.9)}function nm(e,t,n,r=64,i=()=>1,a=0){let o=[],s=[];for(let[s,c]of t)for(let t=0;t<r;t++){let l=t/r*Math.PI*2,u=c>1,d=u&&a?1+a*(Math.sin(l*13+n*5+c*.4)*.6+Math.sin(l*29+n)*.4):1,f=s*e*fp(l,n,e)*d;o.push(Math.cos(l)*f,u?1+(c-1)*i(l,s):c,Math.sin(l)*f)}for(let e=0;e<t.length-1;e++)for(let t=0;t<r;t++){let n=e*r+t,i=e*r+(t+1)%r,a=n+r,o=i+r;s.push(n,a,i,i,a,o)}let c=o.length/3,l=t[t.length-1][1];o.push(0,l>1?1+(l-1)*i(0,0):l,0);let u=(t.length-1)*r;for(let e=0;e<r;e++)s.push(u+e,c,u+(e+1)%r);let d=new Fr;return d.setAttribute(`position`,new B(o,3)),d.setIndex(s),d.computeVertexNormals(),d}function rm(e,t){for(let n=e.length-1;n>0;n--){let[r,i]=e[n],[a,o]=e[n-1];if(t>=r&&t<=a)return i+(o-i)*(t-r)/Math.max(1e-6,a-r)}return t>e[0][0]?e[0][1]:e[e.length-1][1]}var im=(()=>{let e=new _a(.7,1,1,6,3).translate(0,.5,0).toNonIndexed(),t=e.attributes.position;for(let e=0;e<t.count;e++){let n=t.getX(e),r=t.getY(e),i=t.getZ(e),a=1+.12*Math.sin(Math.atan2(i,n)*3+1)+.06*Math.round(Math.sin(r*9));t.setXYZ(e,n*a,r>=.999?1-.18*(n+.4*i):r,i*a)}return e.computeVertexNormals(),e})();function am(e,t,n,r,i,a=G.falaise,o=G.falaiseHaut){let s=Math.max(1.4,r*.24),c=2+Math.abs(Math.round(i*5))%2;for(let l=0;l<c;l++){let c=i*2.3+l*2.4,u=l===0?0:s*.95,d=r*(l===0?1:.55-.15*(l-1)),f=s*(l===0?1:.7);e.ajouter(im,a,U(t+Math.cos(c)*u,-.6,n+Math.sin(c)*u,.04*Math.sin(c),i+l*1.7,.04*Math.cos(c),f,d+.6,f*.9),o,.78)}}var om=new Ko(1,.36,10,20,Math.PI);function sm(e,t,n,r,i){let a=U(t,-.4,n,0,Math.PI/2-r,0,i,i*1.1,i).clone();e.ajouter(om,G.falaise,a,G.falaiseHaut,.8),e.ajouter(Pp,G.herbeBas,W(a,U(0,1.33,0,0,0,0,.45,.14,.42)),G.herbeHaut,.9);for(let t of[-1,1])e.ajouter(Yp,G.falaise,W(a,U(t,.15,0,0,t,0,.5,.35,.5)),G.falaiseHaut,.85)}function cm(e,t,n,r){let i=t.rayon,a=nm(i,[[1.2,-.9],[1.15,-.15],[1.08,.25],[.98,.55],[.8,.85],[.5,1.05],[.15,1.15]],n);e.ajouter(a,G.sableMouille,r,G.sable,.95),a.dispose();let o=e=>1.15-.6*e*e,s=i>12?3:2;for(let t=0;t<s;t++){let a=n*2.9+t*2.4,s=.25+t%2*.2,c=i*(.22-t*.03);e.ajouter(Pp,G.sableMouille,W(r,U(Math.cos(a)*i*s,o(s)-c*.12,Math.sin(a)*i*s,0,a,0,c*1.3,c*.18,c)),G.sable,.95)}let c=Math.max(2,t.palmiers+(i>14?2:0));for(let t=0;t<c;t++){let a=n*2.3+t/c*Math.PI*2+.4*Math.sin(t*3.1),s=.2+.45*(t*7%5)/4;Kp(e,W(r,U(Math.cos(a)*i*s,o(s)-.25,Math.sin(a)*i*s,0,-a,0)),5.5+t%3*1.5,1.2+t%2*.9,a)}for(let t=0;t<2+Math.floor(i/10);t++){let a=n*1.7+t*2.05,s=.35+t%3*.25/2;Jp(e,W(r,U(Math.cos(a)*i*s,o(s)-.3,Math.sin(a)*i*s)),.6+t%2*.2,n+t)}let l=n*3.7,u=fp(l,n,i)*i*.95;e.ajouter(Ip,G.tronc,U(t.x+Math.cos(l)*u,.75,t.z+Math.sin(l)*u,Math.PI/2,l+.6,0,1.1,Math.min(6,2+i*.12),1.1),G.troncClair,.9);let d=l+1.9,f=fp(d,n,i)*i*.9;Am(e,U(t.x+Math.cos(d)*f,.95,t.z+Math.sin(d)*f,Math.PI/2,d,.3,.9,.9,.9));let p=l-2.2,m=fp(p,n,i)*i*1.02;Zp(e,U(t.x+Math.cos(p)*m,.1,t.z+Math.sin(p)*m).clone(),Math.min(2.6,1+i*.06),n,!1);let h=n*1.1+1.4,g=fp(h,n,i)*i*1.03;$p(e,t.x+Math.cos(h)*g,.6,t.z+Math.sin(h)*g,h),tm(e,t.x+Math.cos(h+2.7)*g,.55,t.z+Math.sin(h+2.7)*g,h)}function lm(e,t,n,r=!1){let i={...t,rayon:pp(t.rayon)},a=i.rayon,o=new on().makeTranslation(i.x,0,i.z),s=r||!!i.fort,c=nm(a,[[1.2,-.9],[1.15,-.15],[1.09,.3],[1.01,.62],[.92,.8],[.5,.85]],n);e.ajouter(c,G.sableMouille,o,G.sable,.95),c.dispose();let l=!!i.fort,u=l?2:s?-1:Math.abs(Math.floor(Math.sin(n*12.9898)*43758))%5;if(u===4){cm(e,i,n,o);return}let d=n*2.4,f=()=>1,p;if(u===1||u===2){let t=l?um:u===1?Math.min(12,5+a*.18):a<10?Math.min(11,a*1.1):Math.min(9,4+a*.12);f=l?()=>1:u===1?(e,t)=>.65+.42*t*Math.cos(e-d):(e,t)=>1+.12*t*Math.sin(e*2+n);let r=nm(a,u===1?[[.92,.5],[.9,1.2],[.87,t*.35],[.85,t*.7],[.84,t*.95],[.82,t],[.6,t-1.5],[.2,t-2]]:[[.84,.5],[.8,1.2],[.78,t*.3],[.83,t*.6],[.88,t*.85],[.87,t],[.6,t-1.5],[.2,t-2]],n,64,f,.035);e.ajouter(r,G.falaise,o,G.falaiseHaut,.75),r.dispose();let i=l?-1.1:u===2?.6:1.4,s=u===2?.86:.81;p=[[s,t-.35],[s+.035,t+.15],[s+.02,t+.6],[.7,t+.9],[.4,t+1.1+i],[.1,t+1.3+i]]}else if(s)p=[[.86,.62],[.9,.95],[.87,1.2],[.7,1.3],[.35,1.35]];else{let t=Math.min(8,2.5+a*.16)*(u===3?.7:1);f=e=>1+.22*Math.cos(e-n*1.3);let r=nm(a,[[.6,1.2],[.585,1.5+t*.45],[.565,1.5+t*.9],[.55,1.5+t],[.45,1.5+t*.5]],n+.6,64,f,.05);e.ajouter(r,u===3?G.galet:G.falaise,o,u===3?G.galetHaut:G.falaiseHaut,.75),r.dispose();let i=nm(a,[[.86,.62],[.9,1],[.87,1.4],[.76,1.6],[.62,1.75],[.55,1.8]],n+.6,64,f);e.ajouter(i,G.herbeBas,o,G.herbeHaut,.85),i.dispose(),p=[[.86,.62],[.9,1],[.87,1.4],[.76,1.6],[.62,1.75],[.555,1.3+t],[.565,1.65+t],[.55,1.95+t],[.4,2.2+t],[.1,2.5+t]]}let m=u===1||u===2,h=nm(a,!m&&!s?p.slice(5):p,m?n:n+.6,64,f);e.ajouter(h,G.herbeBas,o,G.herbeHaut,.85),h.dispose();let g=(e,t)=>{let n=rm(p,e);return n>1?1+(n-1)*f(t,e):n};if(u===0||u===3){let t=a>14?3:a>7?2:1;for(let r=0;r<t;r++){let t=n*1.3+r*2.3,i=r===0?.3:.58+r%2*.12,s=Math.min(3.2,.9+a*(r===0?.07:.05));Zp(e,W(o,U(Math.cos(t)*a*i,g(i,t)-s*.1,Math.sin(t)*a*i)),s,n+r,(Math.round(n)+r)%2==0)}}if(u===2)for(let t=0;t<(a>14?2:1);t++){let r=n*1.9+1+t*2.5,o=fp(r,n,a)*a*1;am(e,i.x+Math.cos(r)*o,i.z+Math.sin(r)*o,3.5+a*.08+t*1.5,n+t)}if(u===3&&a>7){let t=n*1.7+.8,r=fp(t,n,a)*a*.98;sm(e,i.x+Math.cos(t)*r,i.z+Math.sin(t)*r,t,Math.min(7,2.5+a*.12))}for(let t=0;t<i.palmiers;t++){let s=n*2.3+t/Math.max(1,i.palmiers)*Math.PI*2,c=r?.72:.62+t%2*.08,l=W(o,U(Math.cos(s)*a*c,g(c,s)-.25,Math.sin(s)*a*c,0,-s,0));t%3==1?qp(e,l,3.2+t%2*1.3,t):Kp(e,l,6+t%2*2,1+t%3*.4,s)}if(!s&&a>9){let t=Math.min(4,Math.floor(a/9));for(let r=0;r<t;r++){let i=n*.7+.5+r/t*Math.PI*2+.3*Math.sin(r*2.7),s=.3+.18*(r*5%3)/2;qp(e,W(o,U(Math.cos(i)*a*s,g(s,i)-.3,Math.sin(i)*a*s)),2.4+r%3*.8,r+Math.round(n))}}let _=s?1:1+Math.floor(a/7);for(let t=0;t<_;t++){let r=n*3.1+.9+t/_*Math.PI*2,i=m?.7:.74;Jp(e,W(o,U(Math.cos(r)*a*i,g(i,r)-.2,Math.sin(r)*a*i)),.8+t%2*.3,n+t)}let v=Math.min(4,1+Math.floor(a/6));for(let t=0;t<v;t++){let r=n*2+t*2.1,o=fp(r,n,a)*a*1.07,s=.55+t%3*.3;Qp(e,i.x+Math.cos(r)*o,.3,i.z+Math.sin(r)*o,s,n+t,t%2==0)}let y=1+Math.floor(a/9);for(let t=0;t<y;t++){let r=n*1.1+1.4+t*2.7,o=fp(r,n,a)*a*1.02,s=i.x+Math.cos(r)*o,c=i.z+Math.sin(r)*o;t%2==0?$p(e,s,.62,c,r):tm(e,s,.6,c,r)}}var um=6,dm=.4,fm=4.4;function pm(e,t,n){let r=new on().makeTranslation(t.x,6.2,t.z),i=0xe2bf9c,a=0xfbe3c6,o=0xd3a884,s=0xb48868,c=t.rayon*dm,l=fm,u=1.6,d=Math.cos(n),f=Math.sin(n),p=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([e,t])=>{let n=e*c,r=t*c;return[n*d+r*f,-n*f+r*d]}),m=0,h=()=>{let e=m++*7%5;return e===0?a:e===3?o:i};for(let t=0;t<4;t++){let[n,c]=p[t],[d,f]=p[(t+1)%4],m=Math.hypot(d-n,f-c),g=Math.atan2(d-n,f-c),_=(n+d)/2,v=(c+f)/2,y=Math.hypot(_,v),b=_/y,x=v/y;e.ajouter(gm,o,W(r,U(_+b*.3,.6,v+x*.3,0,g,0,2.6,1.2,m+1)),i,.8),e.ajouter(gm,i,W(r,U(_,l/2,v,0,g,0,u,l,m+u)),a,.8),e.ajouter(gm,s,W(r,U(_+b*.1,4.550000000000001,v+x*.1,0,g,0,1.9000000000000001,.3,m+u+.3)),o,.9);let S=1.0333333333333334;for(let t=0;t<3;t++){let n=1.25+(t+.5)*S,i=Math.max(1,Math.round(m/2.6)),o=m/i,s=t%2==1;for(let t=0;t<i+ +!!s;t++){let c=-m/2+o*(t+(s?0:.5)),l=o*.9;s&&(t===0||t===i)&&(l=o*.45,c=t===0?-m/2+l/2:m/2-l/2),e.ajouter(gm,h(),W(r,U(_+b*.8600000000000001+Math.sin(g)*c,n,v+x*.8600000000000001+Math.cos(g)*c,0,g,0,.18,S*.82,l)),a,.85)}}let C=Math.max(1,Math.round(m/2.4));for(let t=0;t<C;t++){let n=-m/2+m/C*(t+.5);e.ajouter(gm,i,W(r,U(_+b*(u/2-.3)+Math.sin(g)*n,5.25,v+x*(u/2-.3)+Math.cos(g)*n,0,g,0,.7,1.1,1.15)),a,.8)}}e.ajouter(gm,s,W(r,W(U(0,4.2,0,0,n,0).clone(),U(0,0,0,0,0,0,c*2,.4,c*2))),o,.9);for(let[t,n]of p){e.ajouter(mm,o,W(r,U(t,.6,n,0,0,0,3,1.2,3)),i,.8),e.ajouter(hm,i,W(r,U(t,5.05,n,0,0,0,2.5,7.7,2.5)),a,.8);for(let i=0;i<3;i++){let o=1.8+i*2.1;for(let s=0;s<6;s++){let c=(s+i%2*.5)/6*Math.PI*2;e.ajouter(gm,h(),W(r,U(t+Math.sin(c)*2.52,o,n+Math.cos(c)*2.52,0,c,0,2,2.1*.8,.16)),a,.85)}}e.ajouter(hm,o,W(r,U(t,9.200000000000001,n,0,0,0,2.9,.9,2.9)),a,.85);for(let o=0;o<6;o++){let s=o/6*Math.PI*2;e.ajouter(gm,i,W(r,U(t+Math.sin(s)*2.6,10.15,n+Math.cos(s)*2.6,0,s,0,1.3,1,.6)),a,.8)}e.ajouter(_m,0xe0453a,W(r,U(t,12.3,n,0,0,0,2.6,3.6,2.6)),0xff8a6a,.8)}for(let t of[-1,0,1]){let i=n+t*.3,a=c/Math.max(.001,Math.cos(t*.3)),o=Math.sin(i)*a,s=Math.cos(i)*a,l=U(o,5.5,s,0,n,0).clone();e.ajouter(hm,2895670,W(r,W(l,U(0,0,.6,Math.PI/2-.15,0,0,.55,3.2,.55)))),e.ajouter(gm,6962719,W(r,U(o-Math.sin(n)*.9,4.9,s-Math.cos(n)*.9,0,n,0,1.4,.7,1.8)))}}var mm=new _a(1,1.12,1,28),hm=new _a(1,1,1,20),gm=new ma(1,1,1),_m=new va(1,1,16);function vm(e,t,n){let r=t.rayon*1.1+.4,i=Math.abs(Math.floor(Math.sin(n*78.233)*43758))%4,a=Math.sin(n*5.1)>0,o=a?G.falaise:G.galet,s=a?G.falaiseHaut:G.galetHaut,{x:c,z:l}=t;if(i===1)e.ajouter(Xp,o,U(c,r*.2,l,0,n,0,r*.9,r*1.1,r*.95),s,.8),e.ajouter(Xp,o,U(c+r*.15,r*1.15,l-r*.1,.15,n*2,.1,r*.55,r*.75,r*.6),s,.82),e.ajouter(Xp,o,U(c-r*.55,r*.05,l+r*.35,0,n*3,0,r*.4,r*.5,r*.4),s,.82);else if(i===2){let t=U(c,r*.25,l,0,n*2.3,0,r*.7,r*.85,r*1.5).clone();e.ajouter(ym,o,t,s,.8),e.ajouter(Pp,G.mousse,W(t,U(0,1.28,0,0,0,0,.45,.18,.4)),G.mousseHaut,.9),Qp(e,c+Math.cos(n)*r*.75,0,l+Math.sin(n)*r*.75,r*.3,n+1,!1)}else if(i===3)for(let t=0;t<3;t++){let i=n*2+t*2.1,a=t===0?0:r*.5,u=r*(1.5-t*.4),d=r*(.5-t*.1);e.ajouter(im,o,U(c+Math.cos(i)*a,-.5,l+Math.sin(i)*a,0,n+t*2,0,d,u+.5,d*.9),s,.8)}else{Qp(e,c,r*.15,l,r,n,!1);for(let t=0;t<2;t++){let i=n*3.3+t*2.4;Qp(e,c+Math.cos(i)*r*.72,0,l+Math.sin(i)*r*.72,r*(.32-t*.08),n+t+1,!1)}}}var ym=(()=>{let e=new Ko(1,.42,10,22),t=e.attributes.position;for(let e=0;e<t.count;e++){let n=t.getX(e),r=t.getY(e),i=t.getZ(e),a=1+.07*Math.sin(n*4.1+r*2.3)+.05*Math.cos(i*6+n*3);t.setXYZ(e,n*a,r*a,i*a*1.1)}return e.computeVertexNormals(),e})();function bm(){let e=new R,t=new op,n=8222864,r=0xb4afc4,i=Pp;t.ajouter(i,n,U(0,9,0,0,0,0,6,5.6,5.6),r,.75);for(let e of[-2.6,2.6])t.ajouter(i,n,U(e,6.2,2.6,0,0,0,1.9,1.6,1.9),r,.85);t.ajouter(i,n,U(0,5.6,.8,0,0,0,4.6,3.2,4.4),r,.8),t.ajouter(i,n,U(0,3.2,1.4,0,0,0,3.4,2.2,3.6),r,.8);for(let e of[-2.3,2.3])t.ajouter(i,2038314,U(e,7.6,4.75,0,0,0,1.6,1.8,1),3813448,1);t.ajouter(new va(.8,1.5,3),2038314,U(0,5.9,5.25,0,0,Math.PI,1,1,.5),3813448,1);for(let e=0;e<5;e++){let n=(e-2)*.78;t.ajouter(i,e===3?0xf0b72a:0xf4ead4,U(n,4.35,4.6-Math.abs(e-2)*.2,0,0,0,.36,.5,.3),e===3?0xffe9a0:0xffffff,.9)}for(let e=0;e<4;e++)t.ajouter(i,4866648,U(2.2+e*.35,11.6-e*.55,4.3-e*.25,0,0,.5*(e%2?1:-1),.12,.5,.12),4866648,1);t.ajouter(i,G.mousse,U(-.6,13.4,-.8,0,.4,0,4.2,1.3,3.8),G.mousseHaut,.85);for(let[e,n,r]of[[-4.6,1.8,7],[4.9,.8,6],[-2.8,4.2,4]])for(let a=0;a<r;a++){let o=12.4-a*.95,s=1-a*.35/r;t.ajouter(i,G.palme,U(e*(.9+.1*Math.sin(a)),o,n+.2*Math.sin(a*1.7),0,a,0,.42*s,.55,.42*s),G.palmeHaut,.9),a%2==1&&t.ajouter(Fp,G.fleurs[a%4],U(e*1.04,o,n+.4,0,0,0,.2,.16,.2),G.fleurs[a%4],1)}for(let n of t.maillages())e.add(n);for(let t of[-2.3,2.3]){let n=new V(i,ep({color:0xfff2a8,emissive:0xffc23a,emissiveIntensity:1.6}));n.position.set(t,7.5,5.2),n.scale.set(.62,.7,.4),n.name=`oeil`,e.add(n)}let a=Nh(.16,3.2,6962719);a.position.set(1.8,15.2,-.6),e.add(a);let o=new V(new Go(.6,14,10),ep({color:0xfff2a8,emissive:0xffd86b,emissiveIntensity:1.6}));o.position.set(1.8,17.1,-.6),e.add(o);let s=Xh(7);s.position.copy(o.position),e.add(s);let c=new V(new va(4,60,16,1,!0).translate(0,-30,0).rotateZ(Math.PI/2),new pi({color:0xfff1b0,transparent:!0,opacity:.1,depthWrite:!1,blending:2,side:2,fog:!1}));return c.name=`faisceau`,c.position.set(1.8,17.1,-.6),e.add(c),e}function xm(){let e=new R,t=ep({color:0xffc23a,emissive:0xffb000,emissiveIntensity:.35}),n=new op;n.ajouter(new ma(2.6,1.4,1.7,2,2,2),9392420,U(0,.7,0),0xd08a45,.8);for(let e of[-1,1])n.ajouter(new ma(.22,1.46,1.76),Dm,U(e,.7,0),Om,1);for(let e of[-1.3,1.3])for(let t of[-.85,.85])n.ajouter(Fp,Dm,U(e,.08,t,0,0,0,.18,.16,.18),Om,1);n.ajouter(new ma(.4,.5,.1),Dm,U(0,1.1,.88),Om,1),n.ajouter(new Ko(.12,.04,6,12),3810324,U(0,1.08,.94),3810324,1);for(let t of n.maillages())e.add(t);let r=new R;r.position.set(0,1.4,-.85),r.rotation.x=-1.9;let i=new R,a=new op,o=new _a(.85,.85,2.6,16,1,!1,0,Math.PI);a.ajouter(o,9392420,U(0,0,.85,0,Math.PI/2,Math.PI/2),0xd08a45,.85);for(let e of[-1,1])a.ajouter(new _a(.88,.88,.22,16,1,!1,0,Math.PI),Dm,U(e,0,.85,0,Math.PI/2,Math.PI/2),Om,1);for(let e of a.maillages())i.add(e);r.add(i),e.add(r);let s=new V(new Go(1,16,10),ep({color:0xffd23a,emissive:0xffb000,emissiveIntensity:.8}));s.name=`or`,s.scale.set(1.25,.55,.8),s.position.y=1.4,e.add(s);for(let[t,n,r,i]of[[0xff4f6d,-.6,1.85,.2],[3850495,.5,1.8,-.1],[7331946,.1,1.95,.35]]){let a=new V(new Bo(.28),ep({color:t,emissive:t,emissiveIntensity:.4}));a.position.set(n,r,i),e.add(a)}let c=new _a(.22,.22,.06,12);for(let n=0;n<7;n++){let r=n*2.4,i=new V(c,t);i.position.set(Math.cos(r)*(1.6+n%3*.35),.05,1+Math.sin(r)*.8),i.rotation.set(.2*Math.sin(n),0,.2*Math.cos(n)),e.add(i)}return e.scale.setScalar(1.7),e}function Sm(t,n,r=8){let i=document.createElement(`canvas`);i.width=64,i.height=256;let a=i.getContext(`2d`),o=256/r;for(let e=0;e<r;e++){a.fillStyle=t[e%t.length],a.fillRect(0,e*o,64,o),a.strokeStyle=`rgba(120, 75, 35, 0.12)`,a.lineWidth=1;for(let t=0;t<3;t++){a.beginPath();let n=e*o+4+o/3*t;a.moveTo(0,n),a.bezierCurveTo(20,n+2,40,n-2,64,n+1),a.stroke()}a.fillStyle=n,a.fillRect(0,e*o,64,2)}let s=new ua(i);return s.colorSpace=Be,s.wrapS=e,s.wrapT=e,s.anisotropy=4,s}var Cm=new zo(Array.from({length:9},(e,t)=>{let n=t/8;return new I(.5+.1*Math.sin(Math.PI*n),n*1.3-.65)}),14),wm=new Ko(.56,.05,8,32).rotateX(Math.PI/2),Tm=0xb8722f,Em=0xf2b867,Dm=0xd9951c,Om=0xffd75a,km=new _a(.5,.5,.04,14);function Am(e,t){let n=t.clone();e.ajouter(Cm,Tm,n,Em,.85);for(let t of[-.64,.64])e.ajouter(km,0x9a5c28,W(n,U(0,t,0)),0xd9984f,1);for(let t of[-.42,.42])e.ajouter(wm,Dm,W(n,U(0,t,0,0,0,0,1.1,1.1,1.1)),Om,1)}var jm=new ma(1,1,1,2,2,2);function Mm(e,t){let n=t.clone();e.ajouter(jm,0xb0743c,n,0xe8b273,.85);for(let t of[-.5,.5])for(let r of[-.5,.5])e.ajouter(Ip,Dm,W(n,U(t,0,r,0,0,0,.42,1.04,.42)),Om,1)}function Nm(){let e=new R,t=new op;Am(t,new on);for(let n of t.maillages())e.add(n);return e}function Pm(e){let t=new R,n=new op;Mm(n,U(0,0,0,0,0,0,e,e*.9,e));for(let e of n.maillages())t.add(e);return t}function Fm(){let e=new R,t=Sm([`#c79a68`,`#d2a674`,`#bf915f`,`#cba071`],`rgba(80,50,20,0.5)`,10),n=new V(new ma(5,.4,14),ep({map:t,roughness:.85}));n.position.y=1.3,e.add(n);let r=ep({color:8016948,roughness:.9});for(let t of[-2.3,2.3])for(let n of[-6.5,0,6.5]){let i=new V(new _a(.28,.3,3.6,8),r);i.position.set(t,.6,n),e.add(i)}let i=new V(new Go(.35,12,8),ep({color:0xfff2a8,emissive:0xffd86b,emissiveIntensity:1.2}));i.position.set(2.3,2.75,-6.5),e.add(i);let a=Xh(3.5);a.position.copy(i.position),e.add(a);for(let[t,n,r]of[[1.4,4.6,!1],[1.3,5.9,!1],[1.35,5.25,!0],[-1.5,6,!1]]){let i=Nm();i.position.set(t,r?2.7:2.15,n),r&&(i.rotation.z=Math.PI/2,i.position.y=2.6,i.position.x=1),e.add(i)}let o=Pm(1.2);o.position.set(-1.4,2,4.6),o.rotation.y=.3,e.add(o);let s=Nh(.12,7,6962719);s.position.set(1.8,4.9,2.6),e.add(s);let c=new V(new Vo(2.4,1.7,14,4).rotateY(Math.PI/2).translate(0,0,-1.2),ep({map:Lh(),side:2}));return c.rotation.y=Math.PI*.8,c.position.set(1.8,7.4,2.6),c.name=`drapeauPonton`,e.add(c),e}function Im(){let e=new R,t=Tg(),n=new Map,r=[],i=e=>{if([`voile`,`foc`,`fanion`,`drapeau`,`ombre`,`grandVoile`].includes(e.name)||!e.visible)return;let t=e;if(t.isMesh&&t.material&&!Array.isArray(t.material)){let e=t.material,i=[e.type,e.color?.getHex(),e.map?.uuid,e.side,e.transparent,e.opacity,e.emissive?.getHex(),e.emissiveIntensity,e.vertexColors].join(`|`),a=n.get(i);if(!a){let t=e.clone();t.color&&t.color.multiplyScalar(.85).lerp(new z(9415088),.3),n.set(i,t),a=t}t.material=a,t.geometry.morphAttributes.position||r.push(t)}for(let t of e.children)i(t)};i(t),t.rotation.set(.07,0,.32),t.position.y=-1.3,e.add(t);let a=cg(r,t);t.clear();for(let e of a)t.add(e);let o=new op;o.ajouter(Pp,G.sableMouille,U(1.5,-1.75,0,0,.15,0,5,2,10),G.sable,.95);for(let[e,t,n,r]of[[4.5,7.5,1.5,0],[6,5.5,.8,1],[4,-8.5,1.2,2],[5.5,-7,.7,3],[1,10.5,1,4]])Qp(o,e,-.15,t,n,r*1.9+.3,r%2==0);for(let e=0;e<7;e++){let t=e*.9,n=4+Math.cos(t)*1.5,r=Math.sin(t*1.3)*8;o.ajouter(Fp,G.buisson,U(n,.05,r,0,t,.3,.25,.9+e%3*.3,.25),G.buissonHaut,.8)}$p(o,4.2,.2,-3,.7),tm(o,3.8,.15,4.5,1.3);for(let t of o.maillages())e.add(t);let s=new R;return s.name=`debris`,[[-6,4,!1],[-5,-6,!0],[5.5,9,!1],[6,-3,!0],[-3,12,!1],[3,-11,!1]].forEach(([e,t,n],r)=>{let i=n?Pm(1.1):Nm();n||(i.rotation.z=Math.PI/2),i.rotation.y=r*1.3,i.position.set(e,0,t),i.userData.phase=r*1.7,s.add(i)}),e.add(s),e}function Lm(e,t){let n=document.createElement(`canvas`);n.width=128,n.height=128;let r=n.getContext(`2d`);r.shadowColor=`rgba(0, 30, 60, 0.35)`,r.shadowBlur=8,r.shadowOffsetY=3,r.fillStyle=`#ffffff`,r.beginPath(),r.arc(64,62,54,0,Math.PI*2),r.fill(),r.shadowColor=`transparent`,r.fillStyle=t,r.beginPath(),r.arc(64,62,46,0,Math.PI*2),r.fill(),r.fillStyle=`#ffffff`,r.font=`800 62px "Fredoka Variable", ui-rounded, system-ui, sans-serif`,r.textAlign=`center`,r.textBaseline=`middle`,r.fillText(e,64,66);let i=new ua(n);i.colorSpace=Be;let a=new oi(new Kr({map:i,fog:!1,toneMapped:!1}));return a.scale.set(6,6,1),a}function Rm(e,t){let n=document.createElement(`canvas`);n.width=64,n.height=64;let r=n.getContext(`2d`),i=r.createRadialGradient(32,32,2,32,32,32);return i.addColorStop(0,e),i.addColorStop(1,t),r.fillStyle=i,r.fillRect(0,0,64,64),new ua(n)}var zm=140,Bm=90,Vm=14,Hm={largeur:140,hauteur:24,profondeur:140},Um=class{objet;positions;points;longueurs;phases;temps=0;constructor(){this.points=new Float32Array(420),this.longueurs=new Float32Array(zm),this.phases=new Float32Array(zm);for(let e=0;e<zm;e++)this.points[e*3]=(Math.random()-.5)*Hm.largeur,this.points[e*3+1]=2+Math.random()*Hm.hauteur,this.points[e*3+2]=(Math.random()-.5)*Hm.profondeur,this.longueurs[e]=6+Math.random()*6,this.phases[e]=Math.random()*Math.PI*2;let e=3920;this.positions=new Float32Array(e*3);let t=new Float32Array(e*4);for(let e=0;e<zm;e++)for(let n=0;n<Vm;n++)for(let r=0;r<2;r++){let i=((e*Vm+n)*2+r)*4,a=(n+r)/Vm;t[i]=1,t[i+1]=1,t[i+2]=1,t[i+3]=Math.sin(Math.PI*a)}let n=new Fr;n.setAttribute(`position`,new xr(this.positions,3)),n.setAttribute(`color`,new xr(t,4)),this.objet=new ta(n,new Ui({vertexColors:!0,transparent:!0,opacity:.6,depthWrite:!1})),this.objet.frustumCulled=!1,this.objet.visible=!1}gris(e){this.objet.material.color.setHex(e?0xaab4c4:0xffffff)}miseAJour(e,t,n,r,i,a=1){if(this.objet.visible=r!==null&&r>0,!this.objet.visible||r===null)return;this.temps+=i;let o=xd(n),s=-o.z,c=o.x,l=12+18*r;this.objet.material.opacity=(.35+.4*r)*(a>1?.5:1);let u=Math.min(1,r),d=Math.round((a>1?zm:Bm)*(.3+.7*u)),f=.6+.8*u;this.objet.geometry.setDrawRange(0,d*Vm*2);let p=Math.sqrt(a),m=Hm.largeur/2,h=Hm.profondeur/2,g=.45+.35*r;for(let n=0;n<d;n++){let r=n*3,u=this.points[r]+o.x*l*i/a,d=this.points[r+2]+o.z*l*i/a;u>m&&(u-=Hm.largeur),u<-m&&(u+=Hm.largeur),d>h&&(d-=Hm.profondeur),d<-h&&(d+=Hm.profondeur),this.points[r]=u,this.points[r+2]=d;let _=this.points[r+1],v=this.longueurs[n]*f,y=this.phases[n],b=n%3==0?Math.min(1,Math.max(0,(Math.sin(this.temps*.6+y*3)-.35)/.35)):0,x=v*.12*p,S=0,C=0,w=0;for(let r=0;r<=Vm;r++){let i=r/Vm,l=Math.sin(y+this.temps*5-i*5.5)*g*p*(.4+i),f=Math.cos(y*1.3+this.temps*3.5-i*4)*g*.35,m,h,T;if(b>0&&i<.35){let n=(.35-i)/.35*Math.PI*1.75*b,r=v*p*.35-Math.sin(n)*x;m=e+u*a-o.x*r+s*l,h=_+f+(1-Math.cos(n))*x,T=t+d*a-o.z*r+c*l}else m=e+u*a-o.x*v*p*i+s*l,h=_+f,T=t+d*a-o.z*v*p*i+c*l;if(r>0){let e=(n*Vm+r-1)*6;this.positions[e]=S,this.positions[e+1]=C,this.positions[e+2]=w,this.positions[e+3]=m,this.positions[e+4]=h,this.positions[e+5]=T}S=m,C=h,w=T}}this.objet.geometry.attributes.position.needsUpdate=!0}},Wm=600,Gm=70,Km=class{objet;positions;gouttes;longueurs;constructor(){this.gouttes=new Float32Array(Wm*3);for(let e=0;e<Wm;e++)this.gouttes[e*3]=(Math.random()-.5)*Gm,this.gouttes[e*3+1]=Math.random()*30,this.gouttes[e*3+2]=(Math.random()-.5)*Gm;this.positions=new Float32Array(Wm*6);let e=new Fr;e.setAttribute(`position`,new xr(this.positions,3));let t=new Float32Array(Wm*8);for(let e=0;e<Wm;e++){let n=.35+.35*Math.random();t.set([.86,.91,.97,n,.86,.91,.97,0],e*8)}e.setAttribute(`color`,new xr(t,4)),this.longueurs=new Float32Array(Wm).map(()=>.55+Math.random()*.6),this.objet=new ta(e,new Ui({vertexColors:!0,transparent:!0,depthWrite:!1})),this.objet.frustumCulled=!1,this.objet.visible=!1}miseAJour(e,t,n,r,i){if(!this.objet.visible)return;let a=Gm/2;for(let o=0;o<Wm;o++){let s=o*3,c=this.gouttes[s]+n*i,l=this.gouttes[s+1]-38*i,u=this.gouttes[s+2]+r*i;l<0&&(l+=30),c>a&&(c-=Gm),c<-35&&(c+=Gm),u>a&&(u-=Gm),u<-35&&(u+=Gm),this.gouttes[s]=c,this.gouttes[s+1]=l,this.gouttes[s+2]=u;let d=o*6;this.positions[d]=e+c,this.positions[d+1]=l,this.positions[d+2]=t+u;let f=this.longueurs[o];this.positions[d+3]=e+c-n*.027*f,this.positions[d+4]=l+f,this.positions[d+5]=t+u-r*.027*f}this.objet.geometry.attributes.position.needsUpdate=!0}};function qm(){let e=document.createElement(`canvas`);e.width=128,e.height=64;let t=e.getContext(`2d`);for(let e=0;e<7;e++){let n=30+e*11+Math.sin(e*2.3)*5,r=34+Math.sin(e*1.7)*4,i=18+Math.cos(e*1.3)*5,a=t.createRadialGradient(n,r,0,n,r,i);a.addColorStop(0,`rgba(255,255,255,0.75)`),a.addColorStop(1,`rgba(255,255,255,0)`),t.fillStyle=a,t.fillRect(0,0,128,64)}let n=new ua(e);return n.colorSpace=Be,n}var Jm=14,Ym=220,Xm=class{objet=new R;nappes=[];constructor(){let e=new Kr({map:qm(),transparent:!0,depthWrite:!1,opacity:.8,fog:!0});for(let t=0;t<Jm;t++){let n=new oi(e),r=40+t*37%30;n.scale.set(r,r*.22,1),n.position.y=r*.11-.6+t%3*.8,this.objet.add(n),this.nappes.push({s:n,x:(t*71%100/100-.5)*Ym,z:(t*43%100/100-.5)*Ym})}this.objet.visible=!1}miseAJour(e,t,n,r,i){if(!this.objet.visible)return;let a=Ym/2,o=e=>((e+a)%Ym+Ym)%Ym-a;for(let a of this.nappes)a.x=e+o(a.x+n*i-e),a.z=t+o(a.z+r*i-t),a.s.position.set(a.x,a.s.position.y,a.z),a.s.visible=Math.hypot(a.x-e,a.z-t)>14}};function Zm(e,t){let n=new Fo(new Xa(e.map(([e,t])=>new I(e,t))),{depth:t,bevelEnabled:!0,bevelThickness:t*.6,bevelSize:t*.8,bevelSegments:2,curveSegments:6});return n.rotateX(Math.PI/2),n.translate(0,t/2,0),n}function Qm(e){let t=jf(e.map(([e,t])=>{let n=e.index?e.toNonIndexed():e.clone();n.deleteAttribute(`uv`);let r=new z(t),i=n.getAttribute(`position`).count;return n.setAttribute(`color`,new B(Array(i).fill(0).flatMap(()=>[r.r,r.g,r.b]),3)),n}));return t.computeVertexNormals(),t}function $m(e){let t=0xfbfcfd,n=2830134,r=.22,i=[[new zo([[0,-1.1],[.16,-.95],[.26,-.4],[.28,.2],[.2,.7],[.08,.95],[0,1]].map(([e,t])=>new I(e,t)),14).rotateX(Math.PI/2).scale(1,.85,1),t],[new Go(r,14,10).translate(0,r*.55,.88),t],[new va(r*.32,.36,8).rotateX(Math.PI/2).translate(0,r*.45,1.193),0xffc23a],[new Go(r*.09,6,4).translate(0,r*.36,1.218),0xe8503a],[Zm([[-.2,0],[.2,0],[.32,-.38],[0,-.32],[-.32,-.38]],.04).translate(0,.05,-.94),t],[Zm([[.32,-.32],[.32,-.38],[0,-.32],[-.32,-.38],[-.32,-.32],[0,-.26]],.042).translate(0,.054,-.94),n]];for(let e of[-1,1])i.push([new Go(.05,8,6).translate(e*r*.62,r*.78,.979),n]);let a=new R;a.add(new V(Qm(i),e));let o=Qm([[Zm([[0,-.3],[1.1,-.2],[1.15,.15],[0,.3]],.05),t]]),s=Qm([[Zm([[0,-.2],[1.3,0],[1.75,.2],[.05,.2]],.04),t],[Zm([[1.05,0],[1.75,.2],[1,.18]],.045).translate(0,.005,0),n]]),c=[],l=[];for(let t of[-1,1]){let n=new R;n.position.set(t*.18,.12,.1),n.scale.x=t,n.add(new V(o,e));let r=new R;r.position.x=1.08,r.add(new V(s,e)),n.add(r),a.add(n),c.push(n),l.push(r)}return{g:a,epaules:c,coudes:l}}var eh=class{objet=new R;oiseaux=[];constructor(){let e=ep({vertexColors:!0,side:2});for(let t=0;t<4;t++){let n=$m(e);n.g.scale.setScalar(.6),this.objet.add(n.g),this.oiseaux.push({...n,rayon:14+t*7,vitesse:.35+t*.07,phase:t*1.9,hauteur:13+t*2.5})}}miseAJour(e,t,n){if(this.objet.visible)for(let r of this.oiseaux){let i=r.phase+n*r.vitesse;r.g.position.set(e+Math.cos(i)*r.rayon,r.hauteur+8+Math.sin(n*.7+r.phase)*1.5,t-70+Math.sin(i)*r.rayon),r.g.rotation.set(0,-i,.3);let a=Math.sin(n*6+r.phase)*.45;r.epaules.forEach((e,t)=>e.rotation.z=(t===0?-1:1)*a);for(let e of r.coudes)e.rotation.z=Math.sin(n*6+r.phase-1.4)*.5-.3}}};function th(e,t,n){let r=[];for(let i=0;i<t;i++){let a=i/t*Math.PI*2;r.push(new Go(n,10,6).scale(1,.7,1).translate(Math.cos(a)*e,0,Math.sin(a)*e))}return jf(r)}function nh(e,t){let n=new R;n.position.set(e.x,0,e.z);let r=ep({color:0xd9a35a,roughness:.7}),i=ep({color:0xffc83d,emissive:0xffa21a,emissiveIntensity:.3}),a=[[.01,-.5],[1.25,-.5],[1.55,.5],[1.65,1.2],[1.55,1.9],[1.25,2.7],[.01,2.7]].map(([e,t])=>new I(e,t));n.add(new V(new zo(a,24),r));let o=[[.05,1.42],[2.35,1.38]].map(([e,t])=>new Ko(t,.11,6,28).rotateX(Math.PI/2).translate(0,e,0));n.add(new V(jf(o),i));let s=new V(new _a(1.68,1.68,.8,28,1,!0),ep({color:If.bouee,roughness:.55}));s.name=`corps`,s.position.y=1.2,n.add(s);let c=new V(new _a(.09,.12,3.2,8),r);c.position.y=4.2,n.add(c);let l=new V(new Uo(new Xa([new I(0,0),new I(1.8,-.55),new I(0,-1.1)])),ep({color:If.bouee,side:2}));l.name=`sommet`,l.position.set(.08,5.7,0),n.add(l);let u=5.95,d=new V(new Go(.28,10,8),ep({color:0xffffff,emissive:0xffe9a0,emissiveIntensity:1.5}));d.position.y=u,n.add(d);let f=Xh(4.5);f.position.y=u,n.add(f);let p=new V(th(e.rayon,22,.42),new pi({color:0xffffff}));p.name=`cercle`,p.position.set(e.x,.15,e.z);let m=Lm(String(t),`#ff8a1f`);return m.scale.set(3.4,3.4,1),m.position.y=8.55,n.add(m),n.userData.cercle=p,n}var rh=new L;function ih(e,t,n,r,i,a,o=null){e.anneauArrivee.scale.setScalar(1+Math.sin(t*3)*.02);let s=e.anneauArrivee.position;s.y=Zf(s.x,s.z,t);let c=r>=e.bouees.length;for(let t of e.anneauArrivee.children){let e=t.material;e.opacity=t.name===`corde`?c?.9:.25:c?1:.35,e.transparent=e.opacity<1}let l=1.3+Math.sin(t*2.2)*.5;e.repere.traverse(e=>{e.name===`oeil`&&(e.material.emissiveIntensity=l)});let u=e.coffre.getObjectByName(`or`);u&&(u.material.emissiveIntensity=.7+Math.sin(t*3.1)*.3);let d=o?o.force:.3,f=e.ponton.getObjectByName(`drapeauPonton`);f&&(o&&(f.rotation.y=o.angle-e.ponton.rotation.y),Ag(f,t,d));let p=e.repaire.getObjectByName(`debris`);if(p)for(let e of p.children)e.getWorldPosition(rh),e.position.y=Zf(rh.x,rh.z,t)*.9+.1,e.rotation.x=Math.sin(t*1.3+e.userData.phase)*.15;for(let n of e.flammes)n.children.forEach((e,n)=>{let r=e.userData.h,i=e.userData.r,a=1+.22*Math.sin(t*7.3+n*1.7)+.1*Math.sin(t*17+n*2.3);e.scale.set(i*(1+.1*Math.sin(t*11+n*2)),r*a,i*(1+.1*Math.cos(t*9+n))),e.rotation.z=.12*Math.sin(t*4.3+n*3)});let m=Math.min(1,Math.max(0,(Math.hypot(i-s.x,a-s.z)-6)/40));e.colonneArrivee.material.opacity=(c?.32+Math.sin(t*2)*.06:.08)*m;let h=Math.min(1,Math.max(0,(Math.hypot(i-s.x,a-s.z)-50)/90)),g=e.faisceauArrivee.material;g.opacity=(c?.45+Math.sin(t*1.6)*.07:.12)*h,e.faisceauArrivee.visible=g.opacity>.01;let _=e.repere.getObjectByName(`faisceau`);_&&(_.rotation.y=t*.8),e.bouees.forEach((e,n)=>{let i=Zf(e.position.x,e.position.z,t);e.position.y=i*.8-.3,e.rotation.x=(Zf(e.position.x,e.position.z-2,t)-i)*.25,e.rotation.z=(Zf(e.position.x+2,e.position.z,t)-i)*.25;let a=n<r,o=n===r,s=a?If.boueePassee:If.bouee;for(let t of[`corps`,`sommet`])(e.getObjectByName(t)?.material)?.color.setHex(s);let c=e.userData.cercle;c.visible=!a,c.position.y=.15+i,c.scale.setScalar(o?1+Math.sin(t*4)*.08:1),c.material.color.setHex(o?If.arrivee:0xffffff)})}var ah=Math.PI-.75;function oh(e,t,n=1){let r=lf(e),i=cf.anneau-cf.bras*1.1-7.5,a=uh(r,ah+n*(2.5+t*.75+.6)/i,i),o={x:Math.cos(ah)*r.u.x+Math.sin(ah)*r.v.x,z:Math.cos(ah)*r.u.z+Math.sin(ah)*r.v.z};return{x:a.x,z:a.z,cap:Math.atan2(-o.x,-o.z)}}var sh=[];function ch(e){let t=lf(e),n=uh(t,ah,cf.anneau*.15),r=new L(n.x,30,n.z),i=uh(t,ah-.35,cf.anneau+.3*cf.bras);return{departs:sh.length?sh.map(e=>e.clone()):[new L(i.x,10,i.z)],centre:r}}function lh(e,t,n,r,i){let a=Math.atan2(i.x-t,i.z-r);e.ajouter(gm,9067058,U(t,n+.45,r,0,a,0,1.5,.9,2).clone(),0xc08a52,.85);for(let i of[-1,1])e.ajouter(hm,7226406,W(U(t,n+.55,r,0,a,0).clone(),U(i*.85,0,.3,0,0,Math.PI/2,.55,.18,.55)),0xf2b705,.9);let o=new L(t,n+1.1,r),s=i.clone().sub(o).normalize(),c=2.6,l=new Ft().setFromUnitVectors(new L(0,1,0),s),u=o.clone().addScaledVector(s,c*.45);e.ajouter(hm,2828856,new on().compose(u,l,new L(.5,c,.5)),5920880,.85),e.ajouter(Pp,2828856,new on().compose(o.clone().addScaledVector(s,-.13),l,new L(.62,.62,.62)),5920880,.85);for(let t of[.1,.55])e.ajouter(hm,0xc9920a,new on().compose(o.clone().addScaledVector(s,c*t),l,new L(.58,.14,.58)),0xffd75a,.95);let d=o.clone().addScaledVector(s,c*.95);return e.ajouter(hm,2828856,new on().compose(d,l,new L(.66,.3,.66)),0xc9920a,.9),d.addScaledVector(s,.2)}function uh(e,t,n){let r=Math.cos(t),i=Math.sin(t);return{x:e.cx+n*(r*e.u.x+i*e.v.x),z:e.cz+n*(r*e.u.z+i*e.v.z)}}function dh(e,t,n,r,i=-1/0){let a=cf.anneau,o=cf.bras,s=e.ouverture,c=2*Math.PI-e.ouverture,l=[],u=[],d=t=>({x:Math.cos(t)*e.u.x+Math.sin(t)*e.v.x,z:Math.cos(t)*e.u.z+Math.sin(t)*e.v.z}),f=t=>({x:-Math.sin(t)*e.u.x+Math.cos(t)*e.v.x,z:-Math.sin(t)*e.u.z+Math.cos(t)*e.v.z}),p=e=>1+.05*Math.sin(e*11+r)+.035*Math.sin(e*23+r*3);for(let[r,u]of t){let t=r*o,m=(e,t=0)=>Math.max(i,u>1?1+(u-1)*n(e,t):u),h=(e,t,n)=>l.push(e,n,t);for(let n=0;n<=72;n++){let r=s+(c-s)*n/72,i=uh(e,r,a+t*p(r));h(i.x,i.z,m(r))}let g=uh(e,c,a),_=d(c),v=f(c);for(let e=1;e<9;e++){let n=Math.PI*e/9;h(g.x+t*(Math.cos(n)*_.x+Math.sin(n)*v.x),g.z+t*(Math.cos(n)*_.z+Math.sin(n)*v.z),m(c,e/9))}for(let n=0;n<=72;n++){let r=c-(c-s)*n/72,i=uh(e,r,a-t*p(r+1.7));h(i.x,i.z,m(r,1))}let y=uh(e,s,a),b=d(s),x=f(s);for(let e=1;e<9;e++){let n=Math.PI*e/9;h(y.x-t*(Math.cos(n)*b.x+Math.sin(n)*x.x),y.z-t*(Math.cos(n)*b.z+Math.sin(n)*x.z),m(s,1-e/9))}}for(let e=0;e<t.length-1;e++)for(let t=0;t<162;t++){let n=e*162+t,r=e*162+(t+1)%162;u.push(n,r,n+162,r,r+162,n+162)}let m=new Fr;return m.setAttribute(`position`,new B(l,3)),m.setIndex(u),m.computeVertexNormals(),m}var fh=(()=>{let e=new Fr;return e.setAttribute(`position`,new B([-.5,0,0,.5,0,0,0,-1,0,.5,0,0,-.5,0,0,0,-1,0],3)),e.computeVertexNormals(),e})(),ph=[0xfff0c8,0xffc9cf,0xc9f2da,0xc4e6ff,0xfff1a0],mh=[0xe8574a,4165592,0xf08a3c,9069522,3124874];function hh(e,t,n,r,i,a,o=1){let s=U(t,i===null?2.2:i+.25,n,0,r,0,o,o,o).clone(),c=ph[a%ph.length],l=mh[(a*3+1)%mh.length];if(i===null){for(let[t,n]of[[-2.1,-1.9],[2.1,-1.9],[-2.1,1.9],[2.1,1.9]])e.ajouter(Ip,8014890,W(s,U(t,-1.9/o,n,0,0,0,.8,3.6/o,.8)),0x9c6a3e);e.ajouter(gm,0xb07a48,W(s,U(0,-.1,.6,0,0,0,5.2,.3,5.4)),0xd29a62,.9)}i!==null&&e.ajouter(gm,0x9a90a8,W(s,U(0,-1.4,0,0,0,0,4.4,2.8,3.8)),0xc8c0d4,.85);let u=2.6+a%3*.5;e.ajouter(gm,c,W(s,U(0,u/2,0,0,0,0,4,u,3.4)),c,.88);for(let[t,n]of[[-2,-1.7],[2,-1.7],[-2,1.7],[2,1.7]])e.ajouter(gm,9067058,W(s,U(t,u/2,n,0,0,0,.3,u,.3)),0xa8744a,1);let d=_h;if(e.ajouter(d,l,W(s,U(0,u+1.1,0,0,0,0,3.3,2.2,2.9)),vh(l),.8),a%2==0&&e.ajouter(gm,0xb9b0a2,W(s,U(1.1,u+1.6,-.6,0,0,0,.6,1.6,.6)),0xe0d8cc,.9),e.ajouter(Pp,5913122,W(s,U(-.7,.85,1.72,0,0,0,.6,1,.1)),8016434,1),e.ajouter(gm,0xffd86b,W(s,U(.9,u*.62,1.72,0,0,0,.9,.8,.08)),0xfff2b0,1),e.ajouter(gm,9067058,W(s,U(.9,u*.62-.5,1.8,0,0,0,1.2,.18,.3)),0xa8744a,1),a%3==1)for(let t=0;t<3;t++)e.ajouter(Fp,G.fleurs[(a+t)%4],W(s,U(.6+t*.3,u*.62-.3,1.85,0,0,0,.16,.14,.16)),G.fleurs[(a+t)%4],1);return new L(.9,u*.62,2.1).applyMatrix4(s)}function gh(e,t,n,r){return e.ajouter(Ip,5913122,U(t,n+1.3,r,0,0,0,.45,2.6,.45).clone(),8016434,1),e.ajouter(gm,3811866,U(t,n+2.55,r,0,0,0,.75,.12,.75).clone(),5914672,1),e.ajouter(Pp,0xffc94a,U(t,n+2.95,r,0,0,0,.32,.4,.32).clone(),0xfff2b0,1),e.ajouter(_h,3811866,U(t,n+3.45,r,0,0,0,.42,.4,.42).clone(),5914672,1),new L(t,n+2.95,r)}var _h=new va(Math.SQRT2,1,4,1).rotateY(Math.PI/4);function vh(e){return new z(e).lerp(new z(0xffffff),.35).getHex()}function yh(e,t){let n=[],r=lf(t),i=cf.anneau,a=cf.bras,o=r.ouverture,s=2*Math.PI-r.ouverture,c=2.3,l=[],u=e=>{let t=Math.max(0,1-Math.min(e-o,s-e)/.7),n=Math.exp(-(((e-(Math.PI-.85))/.55)**2));return .75+.3*Math.sin(e*4+1)**2*(1-n)+.3*t*t+.75*n},d=(e,t)=>{let n=Math.min(e-o,s-e),r=Math.min(1,n/.62);return(1.25*(1-r*r*(3-2*r))-.25)*(1-.85*t*t)-.25*t},f=[[.95,.3],[.93,1.2],[.905,7*.35],[.89,7*.7],[.885,7*.95],[.87,7],[.6,5.8],[.2,5.4]],p=[[.855,6.65],[.885,7.12],[.875,7.55],[.75,7.85],[.45,8.3],[.1,8.6]],m=dh(r,[[1.24,-.9],[1.17,-.15],[1.1,.3],[1.02,.62],[.92,.8],[.5,.85],[0,.85]],()=>1,c);e.ajouter(m,G.sableMouille,new on,G.sable,.95),m.dispose();let h=[[.86,.62],[.9,1],[.86,1.4],[.72,3.6999999999999997],[.48,6.32],[.22,7.699999999999999],[0,8]],g=dh(r,h,u,2.9);e.ajouter(g,G.herbeBas,new on,G.herbeHaut,.85),g.dispose();let _=dh(r,f,d,4.199999999999999,-2);e.ajouter(_,G.falaise,new on,G.falaiseHaut,.75),_.dispose();let v=dh(r,p,d,4.199999999999999,-2);e.ajouter(v,G.herbeBas,new on,G.herbeHaut,.85),v.dispose();let y=(e,t)=>{let n=rm(h,t),r=n>1?1+(n-1)*u(e):n;if(t>.875)return r;let i=rm(p,Math.max(.1,t));return Math.max(r,1+(i-1)*d(e,0))},b=e=>Math.atan2(r.cx-e.x,r.cz-e.z);for(let[t,n]of[[o,1],[s,-1]])for(let o=0;o<5;o++){let s=uh(r,t+n*(.04+o*.13),i+(o%2?-.75:1.03)*a);Qp(e,s.x,.2,s.z,2.2+o*7%3*.9,c+o*1.3+n,o%2==0)}let x=o+.14,S=uh(r,x,i),C=new L(S.x,y(x,0)-.3,S.z);for(let t=0;t<=36;t++){let n=t/36,o=.9*(1-n)+.12*n,s=x+.36*(1-n)+.07*Math.sin(n*Math.PI*3),c=uh(r,s,i-o*a);e.ajouter(hm,0xa8784a,U(c.x,y(s,o)-.1,c.z,0,0,0,1.15,.3,1.15).clone(),0xc49a68,1)}let w=uh(r,o+.32,i+.9*a);am(e,w.x,w.z,7,3.3);for(let[t,c]of[[o,1],[s,-1]]){let o=uh(r,t,i),s=uh(r,t,i+1),l=uh(r,t-c*.01,i),u=Math.hypot(l.x-o.x,l.z-o.z),d=.66,f={x:o.x+d*a*((l.x-o.x)/u)*.8+d*a*.6*(s.x-o.x),z:o.z+d*a*((l.z-o.z)/u)*.8+d*a*.6*(s.z-o.z)};n.push(new L(f.x,y(t,d)-.3,f.z));for(let n=0;n<3;n++){let o=t+c*(.1+n*.17),s=uh(r,o,i+(1+n%2*.04)*a);Zp(e,U(s.x,.2,s.z,0,o*3+n,0).clone(),1.3+n%2*.5,22.3+n+c,!0)}}let T=0;for(let t=o+.45;t<s-.45;t+=.31,T++){if(t>Math.PI-1.75&&t<Math.PI+1.65&&!(T%4==0&&t<Math.PI))continue;let n=T%2?.35:-.25,o=uh(r,t,i+n*a),s=y(t,Math.abs(n))-.25,l=U(o.x,s,o.z,0,t,0).clone();if(T%3==0?qp(e,l,3+T%2,T):Kp(e,l,6+T%2*2,.8+T%3*.4,t+T),T%2==0){let n=uh(r,t+.12,i-.6*a);Jp(e,U(n.x,y(t+.12,.6)-.2,n.z).clone(),.9,c+T)}}for(let t=0;t<6;t++){let n=o+.5+t*.8,s=uh(r,n,i-a*1.03);t%2?$p(e,s.x,.62,s.z,n):tm(e,s.x,.6,s.z,n)}let E=[Math.PI+.5,Math.PI+.95,Math.PI+1.4],D=i-a*1.1-3.6;E.forEach((t,n)=>{let i=uh(r,t,D);l.push(hh(e,i.x,i.z,b(i),null,n))});let O=i-a*1.1-.6;for(let t=E[0]-.1;t<E[E.length-1];t+=.075){let n=uh(r,t,O),i=uh(r,t+.075,O);e.ajouter(gm,0xb07a48,U((n.x+i.x)/2,2,(n.z+i.z)/2,0,Math.atan2(i.x-n.x,i.z-n.z),0,2.2,.25,Math.hypot(i.x-n.x,i.z-n.z)+.1).clone(),0xd29a62,.9),e.ajouter(Ip,8014890,U(n.x,.4,n.z,0,0,0,.7,3.2,.7).clone(),0x9c6a3e)}bh(e,uh(r,E[0],D),uh(r,E[2],D),7.5,1.6,!1);for(let t=0;t<4;t++){let n=uh(r,E[0]-.05+t*.32,O+1);l.push(gh(e,n.x,2.1,n.z))}[[Math.PI-1.45,-.55],[Math.PI-.3,-.55],[Math.PI-1.2,-.2],[Math.PI-.5,-.25],[Math.PI-.1,-.05],[Math.PI-1.6,.3],[Math.PI-1.1,.4],[Math.PI-.4,.4]].forEach(([t,n],o)=>{let s=uh(r,t,i+n*a);l.push(hh(e,s.x,s.z,b(s),y(t,Math.abs(n)),o+3,1+o%3*.08))});let k=uh(r,ah-.05,i+.05*a);l.push(hh(e,k.x,k.z,b(k),y(ah-.05,.05),11,1.5));let A=uh(r,ah+.12,i-.32*a);e.ajouter(Ip,8014890,U(A.x,y(ah+.12,.32)+1.5,A.z,0,0,0,.6,3.5,.6).clone(),0x9c6a3e),e.ajouter(Pp,0xf2b705,U(A.x,y(ah+.12,.32)+3.4,A.z,0,b(A),0,.9,.9,.2).clone(),0xffe27a,.9);for(let t=0;t<=16;t++){let n=t/16,o=1-n,s=ah+.16*Math.sin(n*Math.PI*2.5),c=uh(r,s,i-o*a);if(e.ajouter(hm,0xf3d9a0,U(c.x,y(s,o)-.05,c.z,0,0,0,1.3,.22,1.3).clone(),0xffecc0,1),t%5==2){let t=uh(r,s+.06,i-o*a);l.push(gh(e,t.x,y(s+.06,o),t.z))}}{let t=uh(r,ah,i*.15),n=new L(t.x,30,t.z);sh=[-.24,.24].map(t=>{let o=uh(r,ah+t,i-.72*a);return lh(e,o.x,y(ah+t,.72)-.1,o.z,n)})}return bh(e,uh(r,Math.PI-1.2,i-.2*a),uh(r,Math.PI-.5,i-.25*a),y(Math.PI-.85,.2)+6,1.2,!1),{halos:l,g:r,feu:C,torches:n}}function bh(e,t,n,r,i,a,o=r){let s=Math.hypot(n.x-t.x,n.z-t.z),c=Math.max(4,Math.round(s/1.6)),l=Math.atan2(n.x-t.x,n.z-t.z),u=e=>new L(t.x+(n.x-t.x)*e,r+(o-r)*e-i*4*e*(1-e),t.z+(n.z-t.z)*e);for(let t=0;t<c;t++){let n=t/c,r=(t+1)/c;e.ajouter(Ip,5916212,Wp(u(n),u(r),.25),5916212,1);let i=u((n+r)/2),o=a?t%2?2763306:0xffffff:[0xff6f5e,0xffd447,5224703,8381546,0xff8fd0][t%5];e.ajouter(fh,o,U(i.x,i.y,i.z,0,l+Math.PI/2,0,s/c*.8,a?1.6:1.1,1).clone(),o,1)}}function xh(e){let t=document.createElement(`canvas`);t.width=4,t.height=128;let n=t.getContext(`2d`),r=n.createLinearGradient(0,0,0,128);return r.addColorStop(0,`rgba(255,255,255,0)`),r.addColorStop(.6,`rgba(255,255,255,0.3)`),r.addColorStop(1,`rgba(255,255,255,1)`),n.fillStyle=r,n.fillRect(0,0,4,128),new V(new Vo(e,10),new pi({map:new ua(t),color:0xffd86b,transparent:!0,opacity:.28,depthWrite:!1,blending:2,side:2,fog:!1}))}function Sh(e){let t=new R,n=new V(new _a(.3,.3,e*2,8).rotateZ(Math.PI/2),new pi({color:If.arrivee,transparent:!0,opacity:.9}));n.name=`corde`,t.add(n);let r=Math.max(4,Math.round(e*2/4)),i=new op;for(let t=0;t<=r;t++)Am(i,U(-e+2*e*t/r,.15,0,.15*Math.sin(t*1.7),t*.9,.15*Math.cos(t*2.3),1.15,1.15,1.15));for(let e of i.maillages(np()))e.name=`tonneaux`,t.add(e);return t}function Ch(e,t=0){Vp((e.mobiles??[]).length>0);try{return wh(e,t)}finally{Vp(!1)}}function wh(e,t){let n=new R,r=new op;e.iles.forEach((e,t)=>lm(r,e,t*1.7+.4));let i=(e.dangers??[]).filter(e=>e.sorte===`boulet`),a=i.length?{x:i.reduce((e,t)=>e+t.x,0)/i.length,z:i.reduce((e,t)=>e+t.z,0)/i.length}:e.depart;for(let t of e.iles)t.fort&&pm(r,t,Math.atan2(a.x-t.x,a.z-t.z));e.rochers.forEach((e,t)=>vm(r,e,t*.9+.2));let o=e.arrivee,{halos:s,g:c,feu:l,torches:u}=yh(r,o),d=o.face??0,f=o.rayon;for(let e of r.maillages())n.add(e);let p=bm();p.getObjectByName(`faisceau`).visible=(e.ambiance??`beau`)!==`beau`;let m=uh(c,2*Math.PI-c.ouverture-.12,cf.anneau+1.5);p.position.set(m.x,.6,m.z),p.rotation.y=d,p.scale.setScalar(1.05),n.add(p);let h=$h();h.position.copy(l),h.scale.setScalar(.85),n.add(h);let g=[h.getObjectByName(`flammes`)];for(let e of u){let t=tg();t.position.copy(e),n.add(t),g.push(t.getObjectByName(`flammes`))}let _=ah,v=uh(c,_,cf.anneau-cf.bras*1.1-6),y=Fm();y.position.set(v.x,0,v.z),y.rotation.y=Math.atan2(v.x-c.cx,v.z-c.cz),n.add(y);let b=xm(),x=uh(c,_+.3,cf.anneau-cf.bras*.82);b.position.set(x.x,1,x.z),b.rotation.y=Math.atan2(c.cx-x.x,c.cz-x.z),n.add(b);for(let e of s){let t=Xh(3);t.position.copy(e),n.add(t)}let S=Im(),C=17+(t>0?t+3:0),w=e.depart.x+Math.cos(e.depart.cap)*C-Math.sin(e.depart.cap)*6,T=e.depart.z-Math.sin(e.depart.cap)*C-Math.cos(e.depart.cap)*6;S.position.set(w,0,T),S.rotation.y=e.depart.cap,n.add(S);let E=Sh(f);E.position.set(o.x,.6,o.z),E.rotation.y=d,n.add(E);let D=xh(f*2);D.position.set(o.x,5,o.z),D.rotation.y=d,D.renderOrder=2,n.add(D);let O=ng(f+1,2.5,90);return O.position.set(o.x,0,o.z),O.rotation.y=d,n.add(O),{groupe:n,anneauArrivee:E,colonneArrivee:D,faisceauArrivee:O,flammes:g,bouees:(e.bouees??[]).map((e,t)=>{let r=nh(e,t+1);return n.add(r,r.userData.cercle),r}),repere:p,coffre:b,repaire:S,ponton:y}}function Th(e,t,n){return r=>e*Math.sin(Math.PI/2*Math.min(1,r/.5))**+t*(1-(1-n)*Math.max(0,(r-.55)/.45)**2)}function Eh(e,t,n){return-e*Math.max(0,n)**1.5*Math.max(0,1-t/.3)**2}function Dh(e,t,n,r,i=[`#c27a3e`,`#cd8746`,`#b87137`,`#c88140`],a=0xffc23a,o=0,s=8014374){let c=[],l=[],u=[],d=-e/2;for(let i=0;i<=72;i++){let a=i/72,s=t(a),u=n(a),f=r(a),p=d+a*e;for(let t=0;t<=40;t++){let n=(t/20-1)*(Math.PI/2),r=Math.cos(n),i=s*Math.sin(n),d=-f*r**1.2+(u+f)*(1-r);c.push(i,d,p+Eh(o,a,(d+f)/(u+f))),l.push(a*e/3,(d+f)/(u+f))}}for(let e=0;e<72;e++)for(let t=0;t<40;t++){let n=e*41+t,r=n+41;u.push(n,r,n+1,n+1,r,r+1)}let f=2952;for(let e=0;e<20;e++)u.push(f+e,f+e+1,2992-e),u.push(f+e+1,2992-e-1,2992-e);let p=new Fr;p.setAttribute(`position`,new B(c,3)),p.setAttribute(`uv`,new B(l,2)),p.setIndex(u),p.computeVertexNormals();let m=Sm(i,`rgba(90,45,15,0.45)`);m.repeat.set(1,1.6);let h=new V(p,ep({map:m,roughness:.5,side:2})),g=[],_=[],v=[],y=[];for(let i=0;i<=72;i++){let a=i/72,s=t(a),c=n(a),l=r(a),u=d+a*e,f=u+Eh(o,a,(c-.08+l)/(c+l)),p=u+Eh(o,a,(c+.02+l)/(c+l)),m=u+Eh(o,a,(c-.16+l)/(c+l));g.push(-s*.97,c-.08,f,s*.97,c-.08,f),v.push(-s*1.01,c+.02,p,-s*1.01,c-.16,m,s*1.01,c+.02,p,s*1.01,c-.16,m)}for(let e=0;e<72;e++){let t=e*2;_.push(t,t+2,t+1,t+1,t+2,t+3);let n=e*4;y.push(n,n+4,n+1,n+1,n+4,n+5,n+2,n+3,n+6,n+3,n+7,n+6)}{let r=t(1)*1.01,i=n(1),a=d+e+.012,o=v.length/3;v.push(-r,i+.02,a,-r,i-.16,a,r,i+.02,a,r,i-.16,a),y.push(o,o+2,o+1,o+1,o+2,o+3)}let b=new Fr;b.setAttribute(`position`,new B(g,3)),b.setIndex(_),b.computeVertexNormals();let x=new V(b,ep({color:0xefe0c0,roughness:.8,side:2})),S=new Fr;S.setAttribute(`position`,new B(v,3)),S.setIndex(y),S.computeVertexNormals();let C=ep({color:a,emissive:a,emissiveIntensity:.12,side:2});C.userData.liston={couleur:a,emissif:a,intensite:.12};let w=new V(S,C),T=n(0),E=r(0),D=[];for(let t=0;t<=8;t++){let n=-.1+t/8*1.25,r=-E+n*(T+E),i=Math.max(0,-n)*.1;D.push(new L(0,r,d+i*e+Eh(o,0,n)+.04))}let O=new V(new qo(new ka(D),24,.1,12),ep({color:s}));O.name=`etrave`,O.userData.tete=D[D.length-1];let k=i=>{let a=[];for(let s=1;s<=72;s++){let c=s/72,l=n(c),u=r(c);a.push(new L(i*(t(c)+.02),l+.08,d+c*e+Eh(o,c,(l+.08+u)/(l+u))))}return new qo(new ka(a),96,.075,10)},A=ep({color:s}),ee=new V(jf([k(-1),k(1)]),A),j=Math.max(.24,t(.5)*.16),te=[],M=[],ne=[],N=[],re=[];for(let i=0;i<=72;i++){let a=i/72,s=t(a),c=n(a),l=r(a),u=t=>d+a*e+Eh(o,a,(t+l)/(c+l)),f=Math.max(0,s-j),p=s+.03,m=c+.05;for(let t of[-1,1])te.push(t*f,c-.1,u(c-.1),t*f,m,u(m)),M.push(a*e/3,.9,a*e/3,1),N.push(t*f,m,u(m),t*p,m,u(m),t*p,c-.04,u(c-.04))}for(let e=0;e<72;e++)for(let t=0;t<2;t++){let n=e*4+t*2,r=n+4;ne.push(n,r,n+1,n+1,r,r+1);let i=e*6+t*3,a=i+6;re.push(i,a,i+1,i+1,a,a+1,i+1,a+1,i+2,i+2,a+1,a+2)}let ie=new Fr;ie.setAttribute(`position`,new B(te,3)),ie.setAttribute(`uv`,new B(M,2)),ie.setIndex(ne),ie.computeVertexNormals();let ae=new V(ie,h.material),oe=new Fr;oe.setAttribute(`position`,new B(N,3)),oe.setIndex(re);let se=new V(oe.toNonIndexed(),ep({color:0xd9a066,roughness:.7}));se.geometry.computeVertexNormals();let ce=new R;return ce.add(h,x,w,O,ee,ae,se),ce}var Oh={toile:`#fff8ea`,rayures:`#e5372b`};function kh(e,t,n=Oh.toile){let r=document.createElement(`canvas`);r.width=4,r.height=256;let i=r.getContext(`2d`);i.fillStyle=n,i.fillRect(0,0,4,256),i.fillStyle=e;let a=256/(t*2+1);for(let e=0;e<t;e++)i.fillRect(0,256-a*(e*2+2),4,a);let o=new ua(r);return o.colorSpace=Be,o}function Ah(e,t,n,r,i){let a=new Fr;a.setAttribute(`position`,new B(e,3)),a.setAttribute(`uv`,new B(n,2)),a.setIndex(r),a.computeVertexNormals();let o=a.attributes.normal.array,s=[],c=[];for(let n of t){let t=new Fr;t.setAttribute(`position`,new B(e.map((e,t)=>e+n[t]),3)),t.setIndex(r),t.computeVertexNormals();let i=t.attributes.normal.array;s.push(new B(n,3)),c.push(new B(Array.from(i,(e,t)=>e-o[t]),3)),t.dispose()}a.morphAttributes.position=s,a.morphAttributes.normal=c,a.morphTargetsRelative=!0;let l=new V(a,ep({map:i,side:2,emissive:0xffffff,emissiveIntensity:.08}));return l.name=`toile`,l.morphTargetInfluences[0]=1,l}function jh(e,t,n,r,i){let a=[],o=[],s=[],c=[],l=[],u=[],d=[],f=new L(e[0],e[1],e[2]),p=new L(t[0],t[1],t[2]),m=new L(n[0],n[1],n[2]),h=new L;for(let e=0;e<=22;e++)for(let t=0;t<=22-e;t++){let n=e/22,i=t/22,d=1-n-i;h.set(0,0,0).addScaledVector(f,d).addScaledVector(p,n).addScaledVector(m,i),a.push(h.x,h.y,h.z),o.push(r*27*d*n*i,0,0);let g=.45*Math.sqrt(n*i)*(.3+.7*(1-d)),_=Math.PI*2*(1.6*i+.5*n);s.push(g*Math.sin(_),0,0),c.push(g*Math.cos(_),0,0),l.push((m.x-f.x)*-.94*i,(m.y-f.y)*-.94*i,(m.z-f.z)*-.94*i),u.push(i,n)}let g=(e,t)=>{let n=0;for(let t=0;t<e;t++)n+=22-t+1;return n+t};for(let e=0;e<22;e++)for(let t=0;t<22-e;t++)d.push(g(e,t),g(e+1,t),g(e,t+1)),t<22-e-1&&d.push(g(e+1,t),g(e+1,t+1),g(e,t+1));return Ah(a,[o,s,c,l],u,d,i)}function Mh(e,t,n,r,i,a){let o=[],s=[],c=[],l=[],u=[],d=[],f=[],[p,m,h,g]=[e,t,n,r].map(e=>new L(e[0],e[1],e[2])),_=new L,v=new L;for(let e=0;e<=20;e++){let t=e/20;for(let e=0;e<=20;e++){let n=e/20;_.lerpVectors(p,g,n),v.lerpVectors(m,h,n);let r=v.clone().sub(_),a=_.lerp(v,t);o.push(a.x,a.y,a.z),u.push(r.x*-.94*t,r.y*-.94*t,r.z*-.94*t);let f=Math.sin(Math.PI*n**.8)*Math.sin(Math.PI*t);s.push(i*f,0,0);let y=.4*n*(.25+.75*Math.sin(Math.PI*t)),b=Math.PI*2*(1.4*n+.4*t);c.push(y*Math.sin(b),0,0),l.push(y*Math.cos(b),0,0),d.push(n,t)}}for(let e=0;e<20;e++)for(let t=0;t<20;t++){let n=e*21+t,r=n+20+1;f.push(n,r,n+1,n+1,r,r+1)}return Ah(o,[s,c,l,u],d,f,a)}function Nh(e,t,n=If.bois){return new V(new _a(e*.8,e,t,18),ep({color:n,roughness:.55}))}function Ph(e,t,n,r,i){let a=[],o=[],s=[],c=[],l=[],u=[],d=[];for(let i=0;i<=18;i++){let d=i/18,f=e+(t-e)*d;for(let e=0;e<=18;e++){let t=e/18;a.push((t-.5)*f,-d*n,0);let i=(1-(2*t-1)**2)*Math.sin(Math.PI*(.15+.85*d));o.push(0,0,-r*i);let p=.35*d**1.3*(.4+.6*(1-(2*t-1)**2)),m=Math.PI*2*(1.2*t+.8*d);s.push(0,0,p*Math.sin(m)),c.push(0,0,p*Math.cos(m)),l.push(0,d*n*.93,-.12*(1-(2*t-1)**2)),u.push(t,1-d)}}for(let e=0;e<18;e++)for(let t=0;t<18;t++){let n=e*19+t,r=n+18+1;d.push(n,r,n+1,n+1,r,r+1)}return Ah(a,[o,s,c,l],u,d,i)}function Fh(e){let t=document.createElement(`canvas`);t.width=256,t.height=4;let n=t.getContext(`2d`);n.fillStyle=Oh.toile,n.fillRect(0,0,256,4),n.fillStyle=e;for(let e=0;e<7;e++)e%2==1&&n.fillRect(e*256/7,0,256/7,4);let r=new ua(t);return r.colorSpace=Be,r}function Ih(e,t,n,r,i,a){let o=r/24;e.save(),e.translate(t,n),e.scale(o,o),e.fillStyle=`#ffffff`,e.strokeStyle=`#ffffff`,e.lineWidth=9,e.lineCap=`round`,e.beginPath(),e.moveTo(-30,28),e.lineTo(30,42),e.moveTo(30,28),e.lineTo(-30,42),e.stroke(),e.beginPath(),e.arc(0,0,24,0,Math.PI*2),e.fill(),e.fillRect(-12,12,24,14),e.fillStyle=i,e.beginPath(),e.arc(9,0,6.5,0,Math.PI*2),a||e.arc(-9,0,6.5,0,Math.PI*2),e.fill(),a&&(e.beginPath(),e.ellipse(-9,0,8,7,0,0,Math.PI*2),e.fill(),e.lineWidth=2.5,e.strokeStyle=i,e.beginPath(),e.moveTo(-22,-10),e.lineTo(22,6),e.stroke(),e.fillStyle=a,e.beginPath(),e.arc(0,-2,25,Math.PI*1.08,Math.PI*1.92),e.closePath(),e.fill(),e.beginPath(),e.moveTo(22,-12),e.lineTo(36,-20),e.lineTo(33,-6),e.closePath(),e.fill()),e.lineWidth=3,e.strokeStyle=i,e.beginPath(),e.arc(0,12,8,.15*Math.PI,.85*Math.PI),e.stroke(),e.restore()}function Lh(){let e=document.createElement(`canvas`);e.width=128,e.height=96;let t=e.getContext(`2d`);t.fillStyle=`#1d2430`,t.fillRect(0,0,128,96),Ih(t,64,42,24,`#1d2430`);let n=new ua(e);return n.colorSpace=Be,n}function Rh(e,t,n=5916212){let r=new L(0,1,0),i=e.map(([e,n])=>{let i=new _a(t,t,e.distanceTo(n),6,1,!0),a=new L().subVectors(n,e).normalize();return i.applyQuaternion(new Ft().setFromUnitVectors(r,a)),i.translate((e.x+n.x)/2,(e.y+n.y)/2,(e.z+n.z)/2),i}),a=new V(jf(i),ep({color:n}));for(let e of i)e.dispose();return a}function zh(e,t,n,r,i,a,o,s=0){let c=[];for(let l of[-1,1]){let u=n.map(t=>{let n=e+t,o=(n+r/2)/r;return new L(l*(i(o)+.04),a(o),n)}),d=new L(l*.12,t,e+s);for(let e of u)c.push([e,d]);if(o)for(let e=.1;e<.75;e+=.11)for(let t=0;t+1<u.length;t++)c.push([u[t].clone().lerp(d,e),u[t+1].clone().lerp(d,e)])}return c}var Bh=-.6,Vh=new L(0,2.6,-5.6),Hh=new L(0,6.3,-.7),Uh=new L().subVectors(Hh,Vh).normalize();function Wh(e,t){e.traverse(e=>{let n=e.material,r=n?.userData.liston;n&&e.isMesh&&r&&(t?(n.color.set(t),n.emissive.set(t),n.emissiveIntensity=.18):(n.color.setHex(r.couleur),n.emissive.setHex(r.emissif),n.emissiveIntensity=r.intensite))})}function Gh(){let e=ep({color:0xffc23a,emissive:6964480,emissiveIntensity:.25});return e.userData.liston={couleur:0xffc23a,emissif:6964480,intensite:.25},e}function Kh(e=`classique`){let t=e===`eclaireur`?wg():e===`galion`?Tg():xg();return ug(t),t.userData.type=e,t}function qh(e,t,n,r,i=.36,a=.42){let o=(e,t)=>{let n=new Xa,r=e/2;return n.moveTo(-r,-t/2),n.lineTo(r,-t/2),n.lineTo(r,t/2-r),n.absarc(0,t/2-r,r,0,Math.PI,!1),n.lineTo(-r,-t/2),new Uo(n,16)},s=ep({color:0xfff0a0,emissive:0xffc23a,emissiveIntensity:.5}),c=new R;for(let l of e){let e=new V(o(i+.1,a+.1),r);e.position.set(l,t,n);let u=new V(o(i,a),s);u.position.set(l,t,n+.01),c.add(e,u)}return c}function Jh(e,t,n,r,i){let a=new R,o=[],s=e/2,c=t/2,l=[[-s,-c,-s,c],[-s,c,s,c],[s,c,s,-c]];for(let[e,t,i,a]of l){let s=Math.max(2,Math.round(Math.hypot(i-e,a-t)/.32));for(let c=0;c<=s;c++){let l=c/s;o.push(new _a(.035,.035,.34,8).translate(e+(i-e)*l,n+.17,r+t+(a-t)*l))}let c=new _a(.05,.05,Math.hypot(i-e,a-t)+.1,10);c.applyQuaternion(new Ft().setFromUnitVectors(new L(0,1,0),new L(i-e,0,a-t).normalize())),c.translate((e+i)/2,n+.36,r+(t+a)/2),o.push(c)}a.add(new V(jf(o),i));for(let e of o)e.dispose();return a}var Yh=(()=>{let e=document.createElement(`canvas`);e.width=e.height=64;let t=e.getContext(`2d`),n=t.createRadialGradient(32,32,0,32,32,32);n.addColorStop(0,`rgba(255, 236, 170, 1)`),n.addColorStop(.25,`rgba(255, 200, 110, 0.55)`),n.addColorStop(1,`rgba(255, 170, 80, 0)`),t.fillStyle=n,t.fillRect(0,0,64,64);let r=new ua(e);r.colorSpace=Be;let i=new Kr({map:r,blending:2,depthWrite:!1,transparent:!0});return i.visible=!1,i.userData.partage=!0,i})();function Xh(e){let t=new oi(Yh);return t.name=`halo`,t.scale.set(e,e,1),t}function Zh(e){Yh.visible=e}var Qh=(()=>{let e=[];for(let t=0;t<=12;t++){let n=t/12;e.push(new I(Math.max(.001,Math.sin(Math.PI*Math.min(1,n*2.2)*.5)*(1-n)**1.3),n))}let t=new zo(e,8),n=t.attributes.position;for(let e=0;e<n.count;e++)n.setX(e,n.getX(e)+.35*n.getY(e)**2);return t.computeVertexNormals(),t})();function $h(){let e=new R,t=new op;for(let e=0;e<9;e++){let n=e/9*Math.PI*2+.2;Qp(t,Math.cos(n)*3,-.15,Math.sin(n)*3,.5+e%3*.12,4.1+e,e%3==0)}let n=8014890,r=0xb07a45;for(let e=0;e<3;e++){let i=.25+e*.42,a=1.55-e*.2,o=3.9-e*.5;for(let s of[-1,1])e%2==0?t.ajouter(Ip,n,U(0,i,s*a,0,0,Math.PI/2,1.3,o,1.3),r,.9):t.ajouter(Ip,n,U(s*a,i,0,Math.PI/2,0,0,1.3,o,1.3),r,.9)}for(let e=0;e<8;e++){let i=e/8*Math.PI*2+.3,a=U(Math.cos(i)*1.75,0,Math.sin(i)*1.75,0,-i,0).clone();t.ajouter(Ip,n,W(a,U(-.75,1.75,0,0,0,.42+e%3*.05,1.1,3.9-e%2*.5,1.1)),r,.9)}t.ajouter(Pp,0xc2401f,U(0,.4,0,0,0,0,1.6,.5,1.6),0xff8a3a,1);for(let n of t.maillages())e.add(n);let i=eg();i.position.y=1,i.scale.setScalar(.6),e.add(i);let a=new oi(new Kr({map:Yh.map,color:0xffa14a,transparent:!0,opacity:.55,depthWrite:!1,blending:2,fog:!1}));a.scale.set(10,10,1),a.position.y=3,e.add(a);let o=Xh(17);return o.position.y=3,e.add(o),e}function eg(){let e=new R;e.name=`flammes`;let t=[];for(let e=0;e<6;e++)t.push([0xff5a2a,1.25,4.2+e%3*1.1,e/6*Math.PI*2,1.05]);for(let e=0;e<4;e++)t.push([0xffa52e,1.05,5.2+e%2*1.4,e/4*Math.PI*2+.5,.55]);t.push([0xfff0a0,.95,4.6,0,0],[0xfff0a0,.7,3.2,2,.45]);for(let[n,r,i,a,o]of t){let t=new V(Qh,new pi({color:n,transparent:!0,opacity:.93,fog:!1}));t.position.set(Math.cos(a)*o,0,Math.sin(a)*o),t.scale.set(r,i,r),t.rotation.set(0,a,Math.cos(a)*o*.12),t.userData.base=1,t.userData.h=i,t.userData.r=r,e.add(t)}return e}function tg(){let e=new R,t=new op;t.ajouter(Ip,8014890,U(0,3.2,0,0,0,0,1.1,6.4,1.1),0xb07a45,.9);for(let e of[1.2,4.6])t.ajouter(hm,0xc79a52,U(0,e,0,0,0,0,.75,.25,.75),0xf0d08a,1);t.ajouter(hm,2895672,U(0,6.5,0,0,0,0,1,.35,1),5593702,.9);for(let e=0;e<6;e++){let n=e/6*Math.PI*2;t.ajouter(gm,2895672,U(Math.cos(n)*.75,7,Math.sin(n)*.75,Math.sin(n)*.35,0,-Math.cos(n)*.35,.12,1.1,.12),5593702,.9)}t.ajouter(Pp,0xc2401f,U(0,6.9,0,0,0,0,.8,.35,.8),0xff8a3a,1);for(let n of t.maillages())e.add(n);let n=eg();n.position.y=6.8,n.scale.setScalar(.38),e.add(n);let r=new oi(new Kr({map:Yh.map,color:0xffa14a,transparent:!0,opacity:.6,depthWrite:!1,blending:2,fog:!1}));r.scale.set(6,6,1),r.position.y=7.6,e.add(r);let i=Xh(10);return i.position.y=7.6,e.add(i),e}function ng(e,t,n){let r=document.createElement(`canvas`);r.width=4,r.height=128;let i=r.getContext(`2d`),a=i.createLinearGradient(0,0,0,128);a.addColorStop(0,`rgba(255,255,255,0)`),a.addColorStop(.5,`rgba(255,255,255,0.35)`),a.addColorStop(1,`rgba(255,255,255,1)`),i.fillStyle=a,i.fillRect(0,0,4,128);let o=new _a(.9,1,n,48,1,!0);o.scale(e,1,t),o.translate(0,n/2,0);let s=new V(o,new pi({map:new ua(r),color:0xffb648,transparent:!0,opacity:.45,depthWrite:!1,blending:2,side:2,fog:!1}));return s.renderOrder=3,s}function rg(e){let t=new R,n=ep({color:2764600}),r=new V(new _a(.04,.05,.3,10),n);r.position.y=.15;let i=new V(new _a(.15,.13,.06,20),n);i.position.y=.33;let a=new V(new _a(.13,.13,.28,20),ep({color:0xfff2a8,emissive:0xffd86b,emissiveIntensity:1.2}));a.position.y=.5;let o=new V(new va(.18,.16,20),n);o.position.y=.72;let s=new V(new Ko(.06,.018,8,20),e);s.position.y=.84;let c=Xh(2.2);return c.position.y=.5,t.add(r,i,a,o,s,c),t}var ig=[[0,-.62],[.045,-.6],[.05,-.56],[.03,-.53],[.04,-.5],[.1,-.49],[.128,-.46],[.13,-.4],[.13,-.16],[.122,-.14],[.118,-.12],[.104,.3],[.1,.35],[.112,.38],[.128,.44],[.13,.48],[.118,.5],[.075,.5],[.075,.44],[0,.44]],ag=null,og=[[-.4,.133],[-.14,.125],[.38,.115]];function sg(e,t){let n=new R;if(ag??=new zo(ig.map(([e,t])=>new I(e,t*.8)),16),n.add(new V(ag,e)),t)for(let[e,r]of og){let i=new V(new Ko(r*.98,.014,3,14).rotateX(Math.PI/2),t);i.position.y=e*.8,n.add(i)}return n}function cg(e,t){t.updateMatrixWorld(!0);let n=t.matrixWorld.clone().invert(),r=new Map;for(let t of e){let e=t.material,i=`map`in e&&!!e.map,a=`vertexColors`in e&&!!e.vertexColors,o=(t.geometry.index?t.geometry.toNonIndexed():t.geometry.clone()).applyMatrix4(new on().multiplyMatrices(n,t.matrixWorld));for(let e of Object.keys(o.attributes))e===`position`||e===`normal`||e===`uv`&&i||e===`color`&&a||o.deleteAttribute(e);o.attributes.normal||o.computeVertexNormals(),i&&!o.attributes.uv&&o.setAttribute(`uv`,new B(new Float32Array(o.attributes.position.count*2),2)),a&&!o.attributes.color&&o.setAttribute(`color`,new B(new Float32Array(o.attributes.position.count*3).fill(1),3)),o.morphAttributes={};let s=r.get(e)??[];s.push(o),r.set(e,s)}let i=[];for(let[e,t]of r){let n=jf(t);t.forEach(e=>e.dispose()),n&&i.push(new V(n,e))}return i}var lg=new Set([`voile`,`foc`,`grandVoile`,`toile`,`drapeau`,`fanion`,`gouvernail`,`roue`,`ombre`]);function ug(e){e.updateMatrixWorld(!0);let t=[],n=e=>{if(lg.has(e.name))return;let r=e;r.isMesh&&r.visible&&!r.geometry.morphAttributes.position&&r.children.length===0&&t.push(r);for(let t of[...e.children])n(t)};for(let t of[...e.children])n(t);if(t.length<2)return;let r=cg(t,e);for(let e of t)e.removeFromParent();for(let t of r)e.add(t)}var dg=.36;function fg(e,t,n,r,i,a){let o=new R,s=t=>(t+e/2)/e,c=dg*i-.08,l=.17*i,u=c-l,d=c+l,f=d+.1,p=.13,m=Math.min(...r)-.75,h=Math.max(...r)+.75,g=e=>{let t=Math.min(1,Math.max(0,Math.min(e-m,h-e)/.45));return t*t*(3-2*t)},_=(e,r,i,a,o)=>{let c=Math.max(2,Math.ceil((i-r)/.1)),l=[],u=[],d=[];for(let d=0;d<=c;d++){let f=r+(i-r)*d/c,m=s(f),h=t(m)*.995,g=n(m),_=g+a(f),v=g+Math.max(a(f),o(f));l.push(e*h,_,f,e*h,v,f,e*(h-p),v,f,e*(h-p),_,f),u.push(f/3,_,f/3,v,f/3+.02,v,f/3+.02,_)}for(let e=0;e<c;e++)for(let t=0;t<3;t++){let n=e*4+t;d.push(n,n+4,n+1,n+1,n+4,n+5)}for(let e of[0,c])d.push(e*4,e*4+1,e*4+2,e*4,e*4+2,e*4+3);let f=new Fr;return f.setAttribute(`position`,new B(l,3)),f.setAttribute(`uv`,new B(u,2)),f.setIndex(d),f.toNonIndexed()},v=[],y=[],b=()=>-.08,x=e=>f*g(e);for(let e of[-1,1]){let i=m;for(let t of[...r].sort((e,t)=>e-t))v.push(_(e,i,t-l,b,x)),v.push(_(e,t-l,t+l,b,()=>u)),v.push(_(e,t-l,t+l,()=>d,x)),i=t+l;v.push(_(e,i,h,b,x));let a=[];for(let r=0;r<=40;r++){let i=m+(h-m)*r/40,o=s(i);a.push(new L(e*(t(o)*.995-p/2),n(o)+x(i)+.02,i))}y.push(new qo(new ka(a),60,.05,8))}let S=jf(v);S.computeVertexNormals(),o.add(new V(S,a.pavois),new V(jf(y),a.boisFonce));for(let e of[-1,1])for(let c of r){let r=s(c),l=t(r)*.995,u=n(r),d=pg(a.noir,a.dore,a.bois,a.corde,.36);d.scale.setScalar(i),d.position.set(e*(l+.14-.62*i),u-.08,c),d.rotation.y=e>0?0:Math.PI,o.add(d)}return o}function pg(e,t,n,r,i=.6){let a=new R;for(let e of[-.15,.15]){let t=new V(new Ff(.72,.14,.07,1,.025),n);t.position.set(0,.17,e);let r=new V(new Ff(.4,.13,.07,1,.025),n);r.position.set(.12,.25,e),a.add(t,r)}let o=new _a(.1,.1,.06,10).rotateX(Math.PI/2),s=new Ko(.1,.014,3,10);for(let t of[-.24,.24]){let r=new V(new _a(.03,.03,.5,6,1,!0).rotateX(Math.PI/2),n);r.position.set(t,.1,0),a.add(r);for(let r of[-.23,.23]){let i=new V(o,n);i.position.set(t,.1,r);let c=new V(s,e);c.position.set(t,.1,r),a.add(i,c)}}let c=sg(e,t);c.rotation.z=-Math.PI/2+.06,c.position.set(.12,dg,0),a.add(c);let l=new V(new _a(.035,.035,.36,6).rotateX(Math.PI/2),e);l.position.set(.12,dg,0),a.add(l);let u=new L(-.38,dg,0);for(let t of[-1,1]){let n=new L(i,.32,t*.48),o=new Ga(u,u.clone().lerp(n,.5).add(new L(0,-.12,t*.12)),n);a.add(new V(new qo(o,8,.018,4,!1),r));let s=new V(new Ko(.035,.01,3,8).rotateY(Math.PI/2),e);s.position.copy(n),a.add(s)}return a}function mg(e,t){let n=new R,r=new V(new Ff(.16,.62,.16,2,.04),e);r.position.y=.31,n.add(r);let i=new R;i.name=`roue`,i.position.set(0,.68,-.12),i.add(new V(new Ko(.34,.035,8,36),e));let a=[];for(let e=0;e<8;e++){let t=e/8*Math.PI*2;a.push(new _a(.02,.02,.34,6).translate(0,.17,0).rotateZ(t)),a.push(new ha(.03,.08,4,8).translate(0,.43,0).rotateZ(t))}i.add(new V(jf(a),e));for(let e of a)e.dispose();let o=new V(new Go(.07,16,10),t);return i.add(o),n.add(i),n}function hg(e,t,n,r,i){let a=new R;a.name=`gouvernail`;let o=(t-e)*.62,s=new V(new Ff(.1,o,n,3,.04),r);s.position.set(0,e+o/2,n/2+.03);let c=new V(new _a(.06,.06,t-e,12),r);c.position.y=(e+t)/2,a.add(s,c);for(let n of[.25,.55]){let r=new V(new Ko(.075,.022,6,16).rotateX(Math.PI/2),i);r.position.y=e+(t-e)*n,a.add(r)}return a}var gg=.61,_g=Math.PI*2.5;function vg(e,t){let n=e.userData.barre;n||(n={roue:e.getObjectByName(`roue`),gouvernail:e.getObjectByName(`gouvernail`)},e.userData.barre=n),n.gouvernail&&(n.gouvernail.rotation.y=t*gg),n.roue&&(n.roue.rotation.z=-t*_g)}function yg(e){let t=.13,n=[];for(let[e,r]of[[3,t],[2,t*2.4],[1,t*3.8]])for(let i=0;i<e;i++)for(let a=0;a<e;a++)n.push(new Go(t,14,10).translate((i-(e-1)/2)*t*2,r,(a-(e-1)/2)*t*2));let r=new V(jf(n),e);for(let e of n)e.dispose();return r}function bg(){let e=[];for(let t=0;t<3;t++)e.push(new Ko(.24-t*.04,.05,8,28).rotateX(Math.PI/2).translate(0,.05+t*.08,0));let t=new V(jf(e),ep({color:0xc9a46a}));for(let t of e)t.dispose();return t}function xg(){let e=new R,t=new R;t.position.y=-.45,t.scale.setScalar(.86),e.add(t);let n=ep({color:0xffc23a,emissive:6964480,emissiveIntensity:.25}),r=ep({color:8014374}),i=ep({color:2764600}),a=7.6,o=Th(1.75,.6,.52),s=e=>1.15+.6*(1-e)**3+.9*Math.max(0,(e-.68)/.32)**2,c=Dh(a,o,s,e=>.75*Math.sin(Math.PI*(.06+.84*e)),void 0,0xffc23a,.9);t.add(c);let l=new V(new Go(.2,24,16),n);l.position.copy(c.getObjectByName(`etrave`).userData.tete),t.add(l);let u=new V(new Ff(2.3,1,1.6,4,.12),ep({color:0xc4803f}));u.position.set(0,2,2.75),t.add(u);let d=new V(new Ff(2.5,.16,1.8,3,.06),r);d.position.set(0,2.55,2.75),t.add(d),t.add(qh([-.6,0,.6],2,3.56,n)),t.add(Jh(2.3,1.6,2.63,2.75,r));let f=rg(n);f.position.set(0,2.63,3.45),t.add(f),t.add(fg(a,o,s,[-1.05,0],1,{noir:i,dore:n,bois:r,boisFonce:r,corde:ep({color:0xc9a46a}),pavois:c.children[0].material}));let p=mg(r,n);p.position.set(0,1.12,1.72),t.add(p);for(let[e,n]of[[.72,.55],[-.78,.75]]){let r=Nm();r.scale.setScalar(.42),r.position.set(e,1.12+.27,n),t.add(r)}let m=hg(-.55,1.5,.65,r,i);m.position.set(0,0,3.82),t.add(m);let h=new V(new Ff(.55,.45,.55,3,.06),ep({color:0xb07a45}));h.position.set(-.62,1.34,-1.75),h.rotation.y=.35,t.add(h);let g=bg();g.position.set(.6,1.12,-1.8),t.add(g);let _=Nh(.09,2.6);_.position.copy(Vh).add(new L(0,-.5,1.1)),_.rotation.x=-Math.PI/2+.45,t.add(_);let v=Nh(.15,7.8);v.position.set(0,4.6,Bh),t.add(v);for(let e of[2.2,3.4,4.9]){let n=new V(new Ko(.145-(e-.7)*.004,.028,8,28).rotateX(Math.PI/2),i);n.position.set(0,e,Bh),t.add(n)}let y=new V(new Go(.14,20,14),Gh());y.position.set(0,8.52,Bh),t.add(y);let b=new V(new _a(.55,.42,.55,32,1,!0),ep({color:0xc4803f,side:2}));b.position.set(0,7.6,Bh),t.add(b);let x=new V(new Ko(.55,.05,8,40).rotateX(Math.PI/2),r);x.position.set(0,7.875,Bh),t.add(x);let S=new V(new _a(.42,.42,.08,32),r);S.position.set(0,7.35,Bh),t.add(S),t.add(Rh(zh(Bh,7.3,[.45,.9,1.35],a,o,s,!0,.16),.028));let C=new R;C.name=`voile`,C.position.set(0,0,Bh);let w=Fh(Oh.rayures);for(let[e,t,n,r]of[[5.6,3,3.6,2.9],[7,2.1,2.6,1.2]]){let i=Nh(.07,t+.6);i.rotation.z=Math.PI/2,i.position.set(0,e,-.15),C.add(i);let a=Ph(t,n,r,.9,w);a.position.set(0,e-.05,-.2),C.add(a)}t.add(C);let T=new R;T.name=`foc`,T.userData.axe=Uh,T.position.copy(Vh);let E=Hh.clone().sub(Vh);T.add(jh([0,0,0],[E.x,E.y,E.z],[0,.4,2.9],.5,kh(Oh.rayures,1))),t.add(T);let D=new V(new _a(.03,.03,Vh.distanceTo(Hh),8),ep({color:7035464}));D.position.copy(Vh).add(Hh).multiplyScalar(.5),D.quaternion.setFromUnitVectors(new L(0,1,0),Uh),t.add(D),t.add(Sg(8.6,Bh));let O=new V(new Vo(4.6,9).rotateX(-Math.PI/2),new pi({map:Rm(`rgba(0,25,45,0.4)`,`rgba(0,25,45,0)`),transparent:!0,depthWrite:!1}));return O.name=`ombre`,O.position.set(.3,.12,.2),e.add(O),e}function Sg(e,t){let n=Lh(),r=new R;r.name=`fanion`,r.position.set(0,e-.55,t);let i=new V(new Vo(1.32,.96,14,4).rotateY(Math.PI/2).translate(0,0,-.66),ep({map:n,side:2}));return i.name=`drapeau`,r.add(i),r.rotation.y=Math.PI,r}function Cg(e,t){let n=new V(new Vo(e,t).rotateX(-Math.PI/2),new pi({map:Rm(`rgba(0,25,45,0.4)`,`rgba(0,25,45,0)`),transparent:!0,depthWrite:!1}));return n.name=`ombre`,n.position.set(.3,.12,.2),n}function wg(){let e=new R,t=new R;t.position.y=-.35,t.scale.setScalar(.78),e.add(t);let n=7.2,r=Th(1.35,.85,.5),i=e=>.95+.75*(1-e)**4,a=Dh(n,r,i,e=>.6*Math.sin(Math.PI*(.05+.85*e)),[`#a8662f`,`#b06d33`,`#9c5e2b`,`#ab6a31`],0xffc23a,.75);t.add(a);let o=ep({color:6962719}),s=ep({color:0xffc23a,emissive:6964480,emissiveIntensity:.25}),c=ep({color:2764600}),l=new V(new Ff(1.15,.55,1.5,4,.1),ep({color:9329196}));l.position.set(0,1.2,1.55),t.add(l);let u=new V(new Ff(1.3,.1,1.65,3,.04),o);u.position.set(0,1.52,1.55),t.add(u);let d=ep({color:0xfff0a0,emissive:0xffc23a,emissiveIntensity:.5}),f=new ga(.11,24),p=new Ho(.11,.16,24);for(let e of[-1,1])for(let n of[1.2,1.9])for(let[r,i]of[[f,d],[p,s]]){let a=new V(r,i);a.position.set(e*.58,1.22,n),a.rotation.y=e*Math.PI/2,t.add(a)}let m=rg(s);m.scale.setScalar(.72),m.position.set(r(6.6/n)*.72,i(.92)-.02,3),t.add(m);let h=hg(-.45,1.1,.55,o,c);h.position.set(0,0,n/2-.05);let g=Nh(.045,1,6962719);g.rotation.x=Math.PI/2-.16,g.position.set(0,1.12,-.5),h.add(g),t.add(h);let _=Nm();_.scale.setScalar(.36),_.position.set(-.42,1.23,-1.35),t.add(_);let v=bg();v.scale.setScalar(.85),v.position.set(.38,.9,.35),t.add(v);for(let e of[-1,1]){let a=-.9,o=e*r(2.7/n),l=Nh(.05,.35,6962719);l.position.set(o,i(.375)+.12,a),t.add(l);let u=sg(c,s);u.scale.set(.75,1.1,.75),u.rotation.z=-e*Math.PI/2,u.position.set(o+e*.15,i(.375)+.3,a),t.add(u)}let y=new R,b=ep({color:0xd99a1e,emissive:5913088,emissiveIntensity:.2});for(let[e,t,n,r]of[[-.35,.11,.12,.4],[.02,.13,.14,.38],[.38,.15,.16,.36]]){let i=new V(new _a(t,n,r,24),s);i.position.y=e;let a=new V(new Ko(n+.005,.025,8,24).rotateX(Math.PI/2),b);a.position.y=e+r/2,y.add(i,a)}let x=new V(new _a(.06,.08,.12,16),b);x.position.y=-.6,y.add(x),y.rotation.x=Math.PI/2-.2,y.position.set(.4,1.55,-2.1),t.add(y);let S=Nh(.04,.55,6962719);S.position.set(.4,1.25,-2.05),t.add(S);let C=a.getObjectByName(`etrave`).userData.tete,w=new L(0,C.y+.55,C.z-1.6),T=Nh(.07,2.9,9329196);T.position.copy(w).lerp(new L(0,C.y-.2,C.z+1),.5),T.quaternion.setFromUnitVectors(new L(0,1,0),new L(0,.75,-2.6).normalize()),t.add(T);let E=-.4,D=Nh(.11,8.6);D.position.set(0,5,E),t.add(D);let O=new V(new _a(.4,.32,.35,28,1,!0),ep({color:9329196,side:2}));O.position.set(0,7.35,E),t.add(O);let k=new V(new Ko(.4,.04,8,32).rotateX(Math.PI/2),o);k.position.set(0,7.525,E),t.add(k);for(let e of[2.4,3.8,5.4]){let n=new V(new Ko(.105-(e-.7)*.003,.024,8,24).rotateX(Math.PI/2),c);n.position.set(0,e,E),t.add(n)}let A=rg(s);A.position.set(0,8.95,E),t.add(A),t.add(Rh(zh(E,7.1,[-.15,.25],n,r,i,!1),.026));let ee=new R;ee.name=`grandVoile`,ee.position.set(0,0,E);let j=Nh(.07,3.9,6962719);j.rotation.x=Math.PI/2,j.position.set(0,1.75,1.95),ee.add(j);let te=new L(0,6.7,.12),M=new L(0,8.7,3.3),ne=Nh(.06,te.distanceTo(M)+.3,6962719);ne.position.copy(te).add(M).multiplyScalar(.5),ne.quaternion.setFromUnitVectors(new L(0,1,0),M.clone().sub(te).normalize()),ee.add(ne);let N=new L(0,2.2,.12),re=new L(0,2.35,3.3);ee.userData.corne={objet:ne,haut:{position:ne.position.clone(),quaternion:ne.quaternion.clone()},bas:{position:N.clone().add(re).multiplyScalar(.5),quaternion:new Ft().setFromUnitVectors(new L(0,1,0),re.clone().sub(N).normalize())}},ee.add(Mh([0,1.85,.12],[te.x,te.y,te.z],[M.x,M.y-.1,M.z],[0,1.85,3.8],.6,Fh(Oh.rayures))),t.add(ee);let ie=new L(0,7.4,-.45),ae=new L().subVectors(ie,w).normalize(),oe=new R;oe.name=`foc`,oe.userData.axe=ae,oe.position.copy(w);let se=ie.clone().sub(w);oe.add(jh([0,0,0],[se.x,se.y,se.z],[0,-.1,3.4],.5,kh(Oh.rayures,1))),t.add(oe);let ce=new V(new _a(.025,.025,w.distanceTo(ie),8),o);return ce.position.copy(w).add(ie).multiplyScalar(.5),ce.quaternion.setFromUnitVectors(new L(0,1,0),ae),t.add(ce),t.add(Sg(9.9,E)),e.add(Cg(3.6,7.5)),e}function Tg(){let e=new R,t=new R;t.position.y=-.6,t.scale.setScalar(1.12),e.add(t);let n=9.6,r=Th(2.15,.5,.58),i=e=>1.5+.7*(1-e)**3+1.5*Math.max(0,(e-.62)/.38)**2,a=Dh(n,r,i,e=>.95*Math.sin(Math.PI*(.06+.84*e)),[`#7a3f1c`,`#86471f`,`#6f3818`,`#80431e`],0xffc23a,1.1,4859152);t.add(a);let o=ep({color:0xffc23a,emissive:6964480,emissiveIntensity:.25}),s=ep({color:5910552}),c=ep({color:2764600}),l=new V(new Ff(3.4,1.5,2.4,4,.14),ep({color:9326372}));l.position.set(0,2.85,3.45),t.add(l);let u=new V(new Ff(2.8,.9,1.6,4,.12),ep({color:0x9a5a2a}));u.position.set(0,4,3.75),t.add(u);for(let[e,n,r]of[[3.65,3.5,4.66],[4.5,2.9,4.56]]){let i=new V(new _a(.07,.07,n,16).rotateZ(Math.PI/2),o);i.position.set(0,e,r),t.add(i)}t.add(qh([-1.1,-.37,.37,1.1],2.85,4.66,o,.4,.55)),t.add(qh([-.7,0,.7],4,4.56,o,.4,.5)),t.add(Jh(2.8,1.6,4.45,3.75,s));for(let e of[-1.25,1.25]){let n=rg(o);n.scale.setScalar(1.15),n.position.set(e,4.45,4.35),t.add(n)}let d=new V(new Ff(1.9,.6,1.3,4,.1),ep({color:9326372}));d.position.set(0,2.15,-3),t.add(d);let f=Jh(1.9,1.3,2.45,-3,s);f.rotation.y=Math.PI,f.position.z=-6,t.add(f);let p=mg(s,o);p.scale.setScalar(1.2),p.position.set(0,1.52,1.95),t.add(p);for(let[e,n,r]of[[.55,1.46,1.25],[-.55,1.46,1.2],[-.5,1.5,-.85]]){let i=Nm();i.scale.setScalar(.45),i.position.set(e,n+.29,r),t.add(i)}let m=new V(new Ff(.6,.5,.6,3,.06),ep({color:0xb07a45}));m.position.set(.5,1.82,-1.15),m.rotation.y=-.3,t.add(m);let h=bg();h.position.set(-.8,1.6,-1.6),t.add(h);let g=hg(-.8,2.3,.9,s,c);g.position.set(0,0,4.819999999999999),t.add(g);let _=yg(c);_.position.set(.55,1.5,-.3),t.add(_);let v=ep({color:0xc9a46a});t.add(fg(n,r,i,[-1.65,-.45,.6,1.75],1.15,{noir:c,dore:o,bois:s,boisFonce:s,corde:v,pavois:a.children[0].material}));let y=new V(new Go(.32,24,16),o);y.position.copy(a.getObjectByName(`etrave`).userData.tete),t.add(y);let b=new L(0,3.2,-6.9),x=Nh(.12,3.6);x.position.set(0,2.55,-5.6),x.rotation.x=-Math.PI/2+.42,t.add(x);let S=Fh(Oh.rayures),C=[[-2.4,9,[[6.4,3.6,4.3,3.2],[8.3,2.5,3.1,1.6]]],[.2,10.6,[[7.2,4.2,5,3.7],[9.6,2.9,3.6,2]]],[2.8,8.4,[[7.2,2.6,3.1,2.2]]]],w=[],T=Gh();for(let[e,a,o]of C){let l=Nh(.17,a);l.position.set(0,a/2+1,e),t.add(l);let u=new V(new _a(.55,.42,.45,32,1,!0),ep({color:9326372,side:2}));u.position.set(0,o[0][0]+.55,e),t.add(u);let d=new V(new Ko(.55,.05,8,40).rotateX(Math.PI/2),s);d.position.set(0,o[0][0]+.775,e),t.add(d);for(let n of[.25,.42]){let r=new V(new Ko(.165-n*.03,.03,8,28).rotateX(Math.PI/2),c);r.position.set(0,1+a*n,e),t.add(r)}let f=new V(new Go(.16,20,14),T);f.position.set(0,a+1,e),t.add(f),w.push(...zh(e,o[0][0]+.3,[.5,.95,1.4],n,r,i,!0,.16));let p=new R;p.name=`voile`,p.position.set(0,0,e);for(let[e,t,n,r]of o){let i=Nh(.08,t+.7);i.rotation.z=Math.PI/2,i.position.set(0,e,-.18),p.add(i);let a=Ph(t,n,r,1.05,S);a.position.set(0,e-.05,-.24),p.add(a)}t.add(p)}t.add(Rh(w,.032));let E=new L(0,8.6,-2.5),D=new L().subVectors(E,b).normalize(),O=new R;O.name=`foc`,O.userData.axe=D,O.position.copy(b);let k=E.clone().sub(b);O.add(jh([0,0,0],[k.x,k.y,k.z],[0,.3,3.4],.55,kh(Oh.rayures,1))),t.add(O);let A=new V(new _a(.035,.035,b.distanceTo(E),8),s);return A.position.copy(b).add(E).multiplyScalar(.5),A.quaternion.setFromUnitVectors(new L(0,1,0),D),t.add(A),t.add(Sg(12.2,.2)),e.add(Cg(6,12.5)),e}var Eg=new L(0,1,0);function Dg(e,t,n,r,i,a,o){let s=e.morphTargetInfluences,c=Math.max(0,Math.min(1,o))**2;s[0]=t*c;let l=r*i+a;s[1]=n*c*Math.cos(l),s[2]=-n*c*Math.sin(l),s.length>3&&(s[3]=1-o)}function Og(e,t,n){return .05+.11*Math.max(0,Math.sin(t*1.3+n*1.9)*Math.sin(t*.53+n*.7))**3+.94*Math.max(0,1-Math.abs(e)/.35)}function kg(e,t,n){let r=e.userData.greement;r||(r=[],e.traverse(e=>{if(e.name===`voile`||e.name===`foc`||e.name===`grandVoile`){let t=[];e.traverse(e=>{e.name===`toile`&&t.push(e)}),r.push({objet:e,toiles:t})}}),e.userData.greement=r);let i=Math.max(-1,Math.min(1,t.foc/.3)),a=t.deploiement??1;r.forEach(({objet:e,toiles:r},o)=>{if(e.name===`voile`){e.rotation.y=t.vergues;let i=Og(t.plein,n,o);r.forEach((e,r)=>Dg(e,t.plein,i,n,9,o*1.7+r*2.3,a))}else{if(e.name===`foc`)e.quaternion.setFromAxisAngle(e.userData.axe,t.foc*.75);else{e.quaternion.setFromAxisAngle(Eg,t.foc*1.05);let n=e.userData.corne;n&&(n.objet.position.lerpVectors(n.bas.position,n.haut.position,a),n.objet.quaternion.slerpQuaternions(n.bas.quaternion,n.haut.quaternion,Math.min(1,a)))}let s=Og(t.pleinFoc*Math.abs(i),n,o);for(let e of r)Dg(e,t.pleinFoc*i,s,n,13,o*2.1,a)}})}function Ag(e,t,n){let r=e.geometry.attributes.position,i=e.userData.origine;i||(i=Float32Array.from(r.array),e.userData.origine=i);let a=7+7*n,o=.14+.12*n;for(let e=0;e<r.count;e++){let s=i[e*3+1],c=-i[e*3+2],l=Math.sin(c*2.6-t*a+s*.6)+.35*Math.sin(c*4.1-t*a*1.3);r.setX(e,i[e*3]+l*o*c),r.setY(e,s-c*c*.05*(1-n))}r.needsUpdate=!0,e.geometry.computeVertexNormals()}var jg={value:0};function Mg(e=`classique`){let t=Kh(e);t.getObjectByName(`ombre`)?.removeFromParent();let n=new as({color:0xc4ccff,emissive:9279487,emissiveIntensity:.55,transparent:!0,opacity:.4,depthWrite:!1,side:2});return n.onBeforeCompile=e=>{e.uniforms.uTempsFantome=jg,e.vertexShader=e.vertexShader.replace(`void main() {`,`varying float vHautFantome;
void main() {`).replace(`#include <worldpos_vertex>`,`#include <worldpos_vertex>
  vHautFantome = (modelMatrix * vec4(transformed, 1.0)).y;`),e.fragmentShader=e.fragmentShader.replace(`void main() {`,`uniform float uTempsFantome;
varying float vHautFantome;
void main() {`).replace(`#include <opaque_fragment>`,`// Liseré : les faces vues par la tranche s'illuminent (contour doux, sans trait noir).
        float bordF = 1.0 - abs(dot(normal, normalize(vViewPosition)));
        bordF = bordF * bordF * bordF;
        // Scintillement : une bande plus claire qui monte le long du navire, et une respiration lente.
        float bandeF = smoothstep(0.82, 1.0, sin(vHautFantome * 0.9 - uTempsFantome * 2.6));
        float souffleF = 0.9 + 0.1 * sin(uTempsFantome * 1.7);
        outgoingLight = outgoingLight * souffleF + vec3(0.88, 0.93, 1.0) * (bordF * 0.9 + bandeF * 0.22);
        diffuseColor.a = clamp(diffuseColor.a * souffleF + bordF * 0.45 + bandeF * 0.1, 0.0, 0.9);
        #include <opaque_fragment>`)},n.customProgramCacheKey=()=>`fantome-v2`,n.onBeforeRender=()=>{jg.value=performance.now()/1e3%1e3},t.traverse(e=>{e instanceof V&&(e.material=n)}),ug(t),t}function Ng(){let e=document.createElement(`canvas`);e.width=128,e.height=128;let t=e.getContext(`2d`);t.translate(64,64);let n=t.createRadialGradient(0,0,4,0,0,62);n.addColorStop(0,`rgba(255,250,215,1)`),n.addColorStop(.3,`rgba(255,200,80,1)`),n.addColorStop(.7,`rgba(255,120,40,0.9)`),n.addColorStop(1,`rgba(255,90,30,0)`),t.fillStyle=n,t.beginPath();for(let e=0;e<16;e++){let n=e/16*Math.PI*2,r=e%2==0?e%4==0?62:46:20;t.lineTo(Math.cos(n)*r,Math.sin(n)*r)}t.closePath(),t.fill();let r=new ua(e);return r.colorSpace=Be,r}var Pg={eclaireur:[[.8,-.4]],classique:[[1.85,0],[-1.85,-1.05]],galion:[[2.25,.6],[-2.25,-.45],[2.25,-1.65],[-2.25,1.75]]},Fg=.28,Ig=class{objet=new R;coups=[];constructor(){let e=new Ro(1,3),t=[0xffffff,0xf4f1ec,0xe8e6e4].map(e=>ep({color:e,emissive:e,emissiveIntensity:.12})),n=new Go(.11,6,4),r=new pi({color:0xffb340,fog:!1}),i=new Go(.55,14,10),a=new Ko(.9,.22,8,22).rotateY(Math.PI/2),o=Ng();for(let s=0;s<4;s++){let c=new R,l=[];for(let n=0;n<13;n++){let r=new V(e,t[(n+s)%3]);r.userData.direction=new L(.6+n%7*.4,.1+n*7%5*.12,n*3%5*.28-.56),r.userData.taille=.55+n*2%3*.22+(n%7>3?.2:0),r.userData.retard=n*.035,r.visible=!1,c.add(r),l.push(r)}let u=new V(i,new pi({color:0xfff0a0,transparent:!0,opacity:0,blending:2,depthWrite:!1,fog:!1}));u.position.x=.5,c.add(u);let d=new oi(new Kr({map:o,transparent:!0,opacity:0,blending:2,depthWrite:!1,fog:!1}));d.position.x=.7,d.material.rotation=s*.7,c.add(d);let f=new V(a,ep({color:0xffffff,emissive:0xfff4fa,emissiveIntensity:.35,transparent:!0,opacity:0,depthWrite:!1}));c.add(f);let p=[];for(let e=0;e<7;e++){let t=new V(n,r);t.userData.v=new L(7+e%3*2.5,2+e*5%4*1.2,e*3%5*1.4-2.8),t.visible=!1,c.add(t),p.push(t)}c.visible=!1,this.objet.add(c),this.coups.push({groupe:c,eclair:u,etoile:d,anneau:f,bouffees:l,etincelles:p,debut:1/0})}}tirer(e,t,n,r,i){let a=Pg[e];return this.coups.forEach((e,o)=>{let s=a[o];if(e.groupe.visible=!!s,e.debut=s?i+o*Fg:1/0,!s)return;let[c,l]=s;e.groupe.position.set(t+c*Math.cos(r)+l*Math.sin(r),1.3,n-c*Math.sin(r)+l*Math.cos(r)),e.groupe.rotation.y=r+(c>0?0:Math.PI)}),a.length}animer(e){for(let t of this.coups){let n=e-t.debut;if(!t.groupe.visible||n<0){t.eclair.material.opacity=0,t.etoile.material.opacity=0,t.anneau.material.opacity=0;for(let e of t.bouffees)e.visible=!1;continue}let r=n<.06?n/.06:Math.max(0,1-(n-.06)/.3);t.eclair.material.opacity=r,t.eclair.scale.setScalar(.8+Math.min(n,.3)*3),t.etoile.material.opacity=r,t.etoile.scale.setScalar(1.5*(1.5+Math.min(1,n/.1)*3.5));let i=Math.min(1,n/.9);t.anneau.material.opacity=.85*(1-i)**1.5,t.anneau.position.set(.8+3.2*(1-(1-i)**2),.3*i,0),t.anneau.scale.setScalar(.5+1.6*(1-(1-i)**2)),t.anneau.visible=i<1;for(let e of t.bouffees){let t=n-e.userData.retard,r=Math.min(1,Math.max(0,t/2.3));if(e.visible=t>0&&r<1,!e.visible)continue;let i=Math.min(1,t/.22),a=i<1?i*(1.25-.25*i)*1.15:1+.15*Math.max(0,1-(t-.22)/.3),o=1-Math.max(0,(r-.45)/.55)**1.6,s=1-(1-r)**3;e.scale.setScalar(e.userData.taille*a*(1+.7*s)*o),e.position.copy(e.userData.direction).multiplyScalar(.5+2.4*s),e.position.y+=1.3*r}for(let e of t.etincelles){if(e.visible=n<.7,!e.visible)continue;let t=e.userData.v;e.position.set(.6+t.x*n,t.y*n-6*n*n,t.z*n),e.scale.setScalar(1-n/.7)}n>2.6&&(t.groupe.visible=!1)}}},Lg=18,Rg=4,zg=class{objet;positions;couleurs;cotes=new Float32Array(Lg);hauteurs=new Float32Array(Lg);longueurs=new Float32Array(Lg);phases=new Float32Array(Lg);seuils=new Float32Array(Lg);temps=0;constructor(){for(let e=0;e<Lg;e++)this.cotes[e]=(e%2?1:-1)*(1.3+Math.random()*2.6),this.hauteurs[e]=.4+Math.random()*4.5,this.longueurs[e]=2.5+Math.random()*3,this.phases[e]=Math.random(),this.seuils[e]=e/Lg*.7;this.positions=new Float32Array(432),this.couleurs=new Float32Array(576).fill(1);let e=new Fr;e.setAttribute(`position`,new xr(this.positions,3)),e.setAttribute(`color`,new xr(this.couleurs,4)),this.objet=new ta(e,new Ui({vertexColors:!0,transparent:!0,opacity:.85,depthWrite:!1})),this.objet.frustumCulled=!1,this.objet.visible=!1}miseAJour(e,t,n,r,i,a,o){if(this.objet.visible=i>.02,!this.objet.visible)return;this.temps+=o;let s=-Math.sin(r),c=-Math.cos(r),l=-c,u=s;for(let r=0;r<Lg;r++){let o=(this.phases[r]+this.temps*(1.1+r%3*.25))%1,d=(7-o*19)*a,f=this.cotes[r]*a*(1+.15*Math.sin(Math.PI*o)),p=Math.max(0,Math.min(1,(i-this.seuils[r])/.25))*Math.sin(Math.PI*o),m=this.longueurs[r]*(.6+.6*i)*a;for(let i=0;i<Rg;i++)for(let o=0;o<2;o++){let h=(i+o)/Rg,g=d-h*m,_=(r*Rg+i)*2+o;this.positions[_*3]=e+s*g+l*f,this.positions[_*3+1]=t+this.hauteurs[r]*a,this.positions[_*3+2]=n+c*g+u*f,this.couleurs[_*4+3]=p*(1-h)*(h<.1?h/.1:1)}}let d=this.objet.geometry;d.attributes.position.needsUpdate=!0,d.attributes.color.needsUpdate=!0}},Bg=2.1,Vg=1.15;function Hg(e){return e/(Vg*Bg)}function Ug(e,t){let n=Math.sin(e*91.17+t*47.3)*43758.5453;return n-Math.floor(n)}function Wg(e,t=Bg){let[n]=e.maillages();return n.geometry.scale(t,t,t),n.geometry.computeBoundingSphere(),n.geometry.computeBoundingBox(),n}function Gg(e,t=.6){let n=e.geometry.attributes.color,r=new z(0xcfc6b4),i=new z;for(let e=0;e<n.count;e++){i.setRGB(n.getX(e),n.getY(e),n.getZ(e));let a=.3*i.r+.59*i.g+.11*i.b;i.setRGB(a,a,a).lerp(r,.35),n.setXYZ(e,n.getX(e)+(i.r-n.getX(e))*t,n.getY(e)+(i.g-n.getY(e))*t,n.getZ(e)+(i.b-n.getZ(e))*t)}n.needsUpdate=!0}function Kg(e,t,n,r){lm(e,{x:0,z:0,rayon:Hg(n),palmiers:r},t*1.618+.37)}function qg(e,t,n){let r=Hg(n),i=t*1.618+.37,a=nm(r,[[1.2,-.9],[1.15,-.15],[1.08,.25],[.95,.6],[.75,.95],[.45,1.2],[.12,1.3]],i);e.ajouter(a,G.sableMouille,new on,G.sable,.95),a.dispose();for(let t=0;t<2;t++){let n=i*2.9+t*2.6,a=.2+.25*t,o=r*(.3-t*.08);e.ajouter(Pp,G.sableMouille,U(Math.cos(n)*r*a,1.1-o*.12,Math.sin(n)*r*a,0,n,0,o*1.3,o*.2,o),G.sable,.95)}for(let t=0;t<3;t++){let n=i*2+t*2.1,a=r*(1+t%2*.05);Qp(e,Math.cos(n)*a,.3,Math.sin(n)*a,.6+t%3*.3,i+t,!1)}let o=i*1.3+.5;Zp(e,U(Math.cos(o)*r*.5,.6,Math.sin(o)*r*.5).clone(),Math.min(2.4,.9+r*.08),i,!1)}function Jg(e,t){let n=new op;if(t===`ferme`){qg(n,e,22);let t=Wg(n);return Gg(t),t.name=`etape`,t}Kg(n,e,24,3+Math.floor(Ug(e,1)*3));let r=Wg(n);return r.name=`etape`,r}function Yg(e,t,n){let r=0x9a5a28,i=0xe0a055;e.ajouter(new ma(2.6,1.4,1.7),r,W(t,U(0,.7,0)),i,.8);for(let n of[-1,1])e.ajouter(new ma(.24,1.46,1.78),Dm,W(t,U(n,.73,0)),Om,1);e.ajouter(new ma(.45,.55,.12),Dm,W(t,U(0,1.15,.9)),Om,1);let a=new _a(.85,.85,2.6,14,1,!1,0,Math.PI),o=new _a(.9,.9,.24,14,1,!1,0,Math.PI),s=W(t,U(0,1.4,-.85,n?-1.9:0,0,0)),c=W(s,U(0,0,.85,0,Math.PI/2,Math.PI/2));e.ajouter(a,r,c,i,.85);for(let t of[-1,1])e.ajouter(o,Dm,W(s,U(t,0,.85,0,Math.PI/2,Math.PI/2)),Om,1);if(n){e.ajouter(Pp,0xffc21a,W(t,U(0,1.45,0,0,0,0,1.2,.55,.78)),0xfff27a,1);for(let[n,r,i,a]of[[0xff4f6d,-.6,1.85,.2],[3850495,.5,1.8,-.1],[7331946,.1,1.95,.35]])e.ajouter(Fp,n,W(t,U(r,i,a,0,0,0,.3,.3,.3)),0xffffff,1);for(let n=0;n<6;n++){let r=n*2.4;e.ajouter(Fp,0xffc21a,W(t,U(Math.cos(r)*(1.7+n%3*.35),.05,1.1+Math.sin(r)*.7,0,0,0,.26,.06,.26)),0xfff27a,1)}}}function Xg(e,t){let n=new op,r=Hg(16),i=e*1.618+.91,a=nm(r,[[1.2,-.9],[1.15,-.15],[1.07,.3],[.95,.65],[.7,1],[.35,1.2],[.1,1.25]],i);n.ajouter(a,G.sableMouille,new on,G.sable,.95),a.dispose();let o=t!==`ferme`,s=-Math.PI/2+.6*Math.sin(i*3.1);o&&(Kp(n,U(Math.cos(s)*r*.6,.9,Math.sin(s)*r*.6,0,-s,0).clone(),5,1.4,s),Jp(n,U(Math.cos(s+1.3)*r*.6,.95,Math.sin(s+1.3)*r*.6).clone(),.8,i),$p(n,Math.cos(s-2)*r*1.02,.6,Math.sin(s-2)*r*1.02,s),tm(n,Math.cos(s+1.2)*r*1.03,.55,Math.sin(s+1.2)*r*1.03,s)),Qp(n,Math.cos(s+3.6)*r*1.02,.3,Math.sin(s+3.6)*r*1.02,.6,i,o);let c=1.9;Yg(n,U(0,1.1,r*.12,0,.25*Math.sin(i),0,c,c,c).clone(),t===`fini`);let l=Wg(n);return o||Gg(l,.45),l.name=`bonus`,l}function Zg(e,t){let n=new op,r=Ug(e,7);if(t<12||r<.18){let r=t/Bg,i=Ug(e,3)<.5;Zp(n,new on,r*.55,e,i),n.ajouter(Xp,i?G.falaise:G.galet,U(r*.6,0,-r*.4,0,e,0,r*.35,r*.3,r*.3),i?G.falaiseHaut:G.galetHaut,.8),Ug(e,4)<.5&&n.ajouter(Pp,G.mousse,U(0,r*.62,0,0,e,0,r*.35,r*.12,r*.3),G.mousseHaut,.9)}else Kg(n,e,t,2+Math.floor(Ug(e,2)*4));let i=Wg(n);return i.name=`decor`,i}var Qg=16,$g=130,e_=new z(0xffffff),t_=new z(0xe9ebff),n_=new z(0xb9bdf0),r_=new z(0x9fb2e6),i_=new z(0xffe6f4);function a_(e){let t=e>>>0||1;return()=>(t=t*1664525+0x3c6ef35f>>>0,t/4294967296)}var o_=`
  uniform float uTemps;
  uniform float uLever[${Qg}];
  uniform vec2 uZone[${Qg}]; // zHaut, zBas
  // Avancement de la levée pour un point de la zone : le bas de la zone part le premier.
  float levee(int zone, float z, float alea) {
    float p = uLever[zone];
    if (p <= 0.0) return 0.0;
    vec2 zz = uZone[zone];
    float versLeBas = clamp((z - zz.x) / max(zz.y - zz.x, 1.0), 0.0, 1.0);
    float retard = 0.5 * (1.0 - versLeBas) + 0.15 * alea;
    return clamp((p * 1.65 - retard) / 1.0, 0.0, 1.0);
  }
`,s_=`
  uniform vec3 uBlanc, uFlanc, uOmbre, uCreux, uLisere;
  // Ombrage doux à 3 tons (comme le décor) : blanc au soleil, lavande dans l'ombre, bleuté au creux.
  vec3 teinte(vec3 n, vec3 nVue, float bas) {
    vec3 L = normalize(vec3(-0.45, 0.85, -0.3));
    float d = dot(n, L) * 0.5 + 0.5;
    vec3 c = mix(uOmbre, uFlanc, smoothstep(0.42, 0.58, d));
    c = mix(c, uBlanc, smoothstep(0.68, 0.84, d));
    c = mix(c, uCreux, bas);
    float lisere = 1.0 - clamp(nVue.z, 0.0, 1.0);
    c = mix(c, uLisere, pow(lisere, 3.0) * 0.45);
    return c;
  }
`,c_=class{objet;matBoules;matTapis;lever01=Array(Qg).fill(0);levees=new Map;nbZones;constructor(e){this.objet=new R,this.objet.name=`brume`,this.nbZones=Math.min(e.length,Qg);let t=Array.from({length:Qg},(t,n)=>n<this.nbZones?new I(e[n].zHaut,e[n].zBas):new I(0,1)),n=()=>({uTemps:{value:0},uLever:{value:this.lever01},uZone:{value:t},uBlanc:{value:e_.clone()},uFlanc:{value:t_.clone()},uOmbre:{value:n_.clone()},uCreux:{value:r_.clone()},uLisere:{value:i_.clone()}}),r=[];e.slice(0,Qg).forEach((e,t)=>{let n=a_(9173+t*131),i=e.xMin-$g,a=e.xMax+$g,o=e.zBas-e.zHaut;for(let o=e.zHaut+10,s=0;o<e.zBas-20;o+=58*.82,s++)for(let e=i+s%2*58*.5;e<=a;e+=58)r.push({x:e+(n()-.5)*26,z:o+(n()-.5)*22,y:14+n()*9,r:30+n()*16,aplati:.42+n()*.12,zone:t});let s=Math.round((a-i)*o/14e3);for(let c=0;c<s;c++)r.push({x:i+n()*(a-i),z:e.zHaut+n()*(o-40),y:24+n()*8,r:16+n()*12,aplati:.55+n()*.15,zone:t});let c=n=>e.zBas-12+20*Math.sin(n/95+t*1.7)+9*Math.sin(n/37+2+t);for(let o=i,s=0;o<=a;o+=30,s++){let i=c(o);r.push({x:o+(n()-.5)*10,z:i+(n()-.5)*8,y:13+n()*6,r:24+n()*12,aplati:.6,zone:t}),(i>e.zBas-6||s%3==0)&&r.push({x:o+10+(n()-.5)*14,z:i+15+n()*6,y:11+n()*3,r:14+n()*8,aplati:.55,zone:t})}for(let o=i;o<=a;o+=40)r.push({x:o+(n()-.5)*12,z:e.zHaut-4+(n()-.5)*10,y:13+n()*6,r:24+n()*10,aplati:.55,zone:t})});let i=new Go(1,16,7,0,Math.PI*2,0,Math.PI*.62),a=r.length,o=new Float32Array(a*4),s=new on;this.matBoules=new ns({uniforms:n(),transparent:!0,vertexShader:`
        ${o_}
        attribute vec4 aInfo; // zone, hasard, phase, (libre)
        varying vec3 vNormale;
        varying vec3 vNormaleVue;
        varying float vBas;
        varying float vLevee;
        void main() {
          int zone = int(aInfo.x + 0.5);
          float alea = aInfo.y, phase = aInfo.z;
          vec3 centre = instanceMatrix[3].xyz;
          vec3 echelle = vec3(length(instanceMatrix[0].xyz), length(instanceMatrix[1].xyz), length(instanceMatrix[2].xyz));
          // Respiration et dérive lente.
          float souffle = 1.0 + 0.05 * sin(uTemps * 0.7 + phase);
          vec3 derive = vec3(sin(uTemps * 0.13 + phase) * 6.0, sin(uTemps * 0.5 + phase * 1.7) * 1.2, cos(uTemps * 0.11 + phase * 1.3) * 4.0);
          // Levée : les boules s'écartent vers les côtés en montant, gonflent un peu puis fondent.
          float e = levee(zone, centre.z, alea);
          float ee = e * e * (3.0 - 2.0 * e);
          float cote = centre.x >= 0.0 ? 1.0 : -1.0;
          if (abs(centre.x) < 40.0) cote = alea > 0.5 ? 1.0 : -1.0;
          float e2 = e * e;
          vec3 fuite = vec3(cote * (220.0 + 220.0 * alea) * e2, 45.0 * ee, -25.0 * ee);
          float taille = souffle * (1.0 + 0.25 * smoothstep(0.0, 0.3, e)) * (1.0 - smoothstep(0.55, 1.0, e));
          vec3 p = centre + derive + fuite + position * echelle * taille;
          vNormale = normalize(normal / echelle);
          vNormaleVue = normalize(mat3(viewMatrix) * vNormale);
          vBas = (1.0 - smoothstep(-0.15, 0.6, position.y)) * 0.7;
          vLevee = e;
          gl_Position = projectionMatrix * viewMatrix * modelMatrix * vec4(p, 1.0);
        }`,fragmentShader:`
        ${s_}
        varying vec3 vNormale;
        varying vec3 vNormaleVue;
        varying float vBas;
        varying float vLevee;
        void main() {
          vec3 c = teinte(normalize(vNormale), normalize(vNormaleVue), vBas);
          c = mix(c, uBlanc, vLevee * 0.6); // en se dissipant, le nuage blanchit
          gl_FragColor = vec4(c, 1.0);
          #include <colorspace_fragment>
        }`});let c=new Ii(i,this.matBoules,a);r.forEach((e,t)=>{s.makeScale(e.r,e.r*e.aplati,e.r).setPosition(e.x,e.y,e.z),c.setMatrixAt(t,s),o[t*4]=e.zone;let n=Math.sin(t*12.9898)*43758.5453;o[t*4+1]=n-Math.floor(n),o[t*4+2]=t*2.399}),i.setAttribute(`aInfo`,new Oi(o,4)),c.instanceMatrix.needsUpdate=!0,c.frustumCulled=!1,c.renderOrder=11,c.name=`brume-boules`;let l={pos:[],zone:[],ombre:[],idx:[]},u=(e,t,n,r,i,a,o)=>{let s=l.pos.length/3;l.pos.push(e,i,n,t,i,n,e,i,r,t,i,r),l.zone.push(a,a,a,a),l.ombre.push(o,o,o,o),l.idx.push(s,s+2,s+1,s+1,s+2,s+3)};e.slice(0,Qg).forEach((e,t)=>{let n=e.xMin-$g-40,r=e.xMax+$g+40;u(n,r,e.zHaut+6,e.zBas+30,9,t,0),u(n,r,e.zBas-60,e.zBas+130,.6,t,1)});let d=new Fr;d.setAttribute(`position`,new B(l.pos,3)),d.setAttribute(`aZone`,new B(l.zone,1)),d.setAttribute(`aOmbre`,new B(l.ombre,1)),d.setIndex(l.idx),this.matTapis=new ns({uniforms:{...n(),uCouleurOmbre:{value:new z(2051994)}},transparent:!0,depthWrite:!1,depthTest:!1,vertexShader:`
        attribute float aZone;
        attribute float aOmbre;
        varying vec3 vMonde;
        varying float vZone;
        varying float vOmbre;
        void main() {
          vZone = aZone;
          vOmbre = aOmbre;
          vec4 m = modelMatrix * vec4(position, 1.0);
          vMonde = m.xyz;
          gl_Position = projectionMatrix * viewMatrix * m;
        }`,fragmentShader:`
        ${o_}
        ${s_}
        varying vec3 vMonde;
        varying float vZone;
        varying float vOmbre;
        uniform vec3 uCouleurOmbre;
        float bruit(vec2 p) {
          vec2 i = floor(p), f = fract(p);
          f = f * f * (3.0 - 2.0 * f);
          float a = fract(sin(dot(i, vec2(127.1, 311.7))) * 43758.5453);
          float b = fract(sin(dot(i + vec2(1, 0), vec2(127.1, 311.7))) * 43758.5453);
          float c = fract(sin(dot(i + vec2(0, 1), vec2(127.1, 311.7))) * 43758.5453);
          float d = fract(sin(dot(i + vec2(1, 1), vec2(127.1, 311.7))) * 43758.5453);
          return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
        }
        void main() {
          int zone = int(vZone + 0.5);
          vec2 q = vMonde.xz / 70.0 + vec2(uTemps * 0.02, uTemps * 0.013);
          float b = bruit(q) * 0.65 + bruit(q * 2.3 + 5.0) * 0.35;
          // Bord festonné (même courbe que la rangée de boules du bord).
          float fz = float(zone);
          float bord = uZone[zone].y - 12.0 + 20.0 * sin(vMonde.x / 95.0 + fz * 1.7) + 9.0 * sin(vMonde.x / 37.0 + 2.0 + fz);
          if (vOmbre > 0.5) {
            // Ombre sur la mer, un peu décalée vers le bas.
            float d = vMonde.z - bord - 14.0;
            float ao = 0.28 * (1.0 - smoothstep(0.0, 60.0 + 30.0 * b, d)) * smoothstep(-60.0, -30.0, d);
            ao *= 1.0 - smoothstep(0.0, 0.5, uLever[zone]);
            if (ao <= 0.003) discard;
            gl_FragColor = vec4(uCouleurOmbre, ao);
            #include <colorspace_fragment>
            return;
          }
          if (vMonde.z > bord - 4.0) discard; // le bord du tapis reste caché sous les boules du bord
          // Creux entre les boules : lavande bleuté, avec des marbrures plus claires.
          vec3 c = mix(uCreux, uOmbre, smoothstep(0.3, 0.75, b));
          c = mix(c, uFlanc, smoothstep(0.7, 0.95, b) * 0.6);
          // Levée : le tapis se déchire en lambeaux, du bas vers le haut.
          float e = levee(zone, vMonde.z, b);
          float a = 1.0 - smoothstep(0.1 + b * 0.35, 0.3 + b * 0.35, e);
          if (a <= 0.003) discard;
          gl_FragColor = vec4(mix(c, uBlanc, e * 0.5), a);
          #include <colorspace_fragment>
        }`});let f=new V(d,this.matTapis);f.frustumCulled=!1,f.renderOrder=10,f.name=`brume-tapis`,this.objet.add(f,c),a||(this.objet.visible=!1)}animer(e){for(let[t,n]of this.levees){Number.isNaN(n.debut)&&(n.debut=e);let r=n.duree>0?Math.min(1,Math.max(0,(e-n.debut)/n.duree)):1;this.lever01[t]=r,r>=1&&this.levees.delete(t)}this.matBoules.uniforms.uTemps.value=e,this.matTapis.uniforms.uTemps.value=e;let t=!1;for(let e=0;e<this.nbZones;e++)this.lever01[e]<1&&(t=!0);this.objet.visible=t}lever(e,t=1.5){e<0||e>=this.nbZones||this.lever01[e]>=1||(t<=0?(this.levees.delete(e),this.lever01[e]=1):this.levees.set(e,{debut:NaN,duree:t}))}liberer(){this.objet.traverse(e=>{e instanceof V&&(e.geometry.dispose(),e.material.dispose())})}},l_=35*Math.PI/180,u_=Math.cos(l_),d_=340,f_=700,p_=.5,m_=`
varying vec3 vMonde;
void main() {
  vec4 m = modelMatrix * vec4(position, 1.0);
  vMonde = m.xyz;
  gl_Position = projectionMatrix * viewMatrix * m;
}
`,h_=`
uniform float uTemps;
uniform sampler2D uFonds;
uniform vec4 uCadre; // xMin, zMin, largeur, longueur de la carte des eaux claires
uniform float uLongueur;
varying vec3 vMonde;

float bruit(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  float a = fract(sin(dot(i, vec2(127.1, 311.7))) * 43758.5453);
  float b = fract(sin(dot(i + vec2(1.0, 0.0), vec2(127.1, 311.7))) * 43758.5453);
  float c = fract(sin(dot(i + vec2(0.0, 1.0), vec2(127.1, 311.7))) * 43758.5453);
  float d = fract(sin(dot(i + vec2(1.0, 1.0), vec2(127.1, 311.7))) * 43758.5453);
  return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
}

void main() {
  vec2 p = vMonde.xz;
  // Plus profond vers le large (le haut de la carte, z petit) : bleu nuit doux en haut, bleu bonbon en bas.
  float k = clamp(p.y / uLongueur, 0.0, 1.0);
  vec3 profond = mix(vec3(0.07, 0.3, 0.66), vec3(0.11, 0.5, 0.88), smoothstep(0.0, 0.85, k));
  // Grandes plaques d'eau plus claire qui dérivent lentement.
  float plaques = bruit(p * 0.012 + vec2(uTemps * 0.02, uTemps * 0.012));
  vec3 couleur = profond + vec3(0.04, 0.07, 0.08) * smoothstep(0.45, 0.9, plaques);
  // Eaux claires autour des îles (carte précalculée) : turquoise, puis un anneau d'écume qui respire.
  vec2 uv = (p - uCadre.xy) / uCadre.zw;
  float fond = texture2D(uFonds, uv).r;
  couleur = mix(couleur, vec3(0.33, 0.86, 0.9), smoothstep(0.05, 0.6, fond) * 0.85);
  float ondule = 0.04 * sin(uTemps * 1.6 + p.x * 0.09 + p.y * 0.07) + 0.03 * (bruit(p * 0.15 + uTemps * 0.3) - 0.5);
  float anneau = smoothstep(0.66, 0.72, fond + ondule) * (1.0 - smoothstep(0.78, 0.86, fond + ondule));
  couleur = mix(couleur, vec3(0.97, 1.0, 1.0), anneau * 0.85);
  // Petites vagues : des virgules claires qui glissent (pas de lignes droites).
  vec2 q = p * vec2(0.055, 0.09);
  float v = sin(q.x * 6.0 + sin(q.y * 3.0 + uTemps * 0.5) * 1.8 + uTemps * 0.7) * sin(q.y * 7.0 - uTemps * 0.45);
  float tache = bruit(p * 0.04 + vec2(0.0, uTemps * 0.05));
  couleur += vec3(0.16, 0.2, 0.22) * smoothstep(0.88, 0.97, v) * smoothstep(0.35, 0.7, tache) * (1.0 - fond);
  gl_FragColor = vec4(couleur, 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}
`,g_=class e{scene=new Hn;camera=new Hs(-1,1,1,-1,1,4e3);contenu=new R;mer=null;brume=null;bateau=null;ancre=new L;fonds=null;uniformes={uTemps:{value:0},uFonds:{value:null},uCadre:{value:new en},uLongueur:{value:1}};ouverts=new Set;dejaConstruite=!1;constructor(){this.scene.background=new z(3117016),this.scene.add(new ks(0xffffff,3833784,1.5));let e=new Ws(0xffffff,2.2);e.position.copy(Rf).multiplyScalar(500),this.scene.add(e,e.target),this.scene.add(this.contenu)}static versMonde(e,t){return new L(e-d_/2,0,t/u_)}construire(t,n,r,i,a){this.vider();let{points:o,pistes:s,bannieres:c,hauteur:l}=r,u=l/u_;this.uniformes.uLongueur.value=u;let d=[],f=(t,n,r)=>{let i=e.versMonde(n,r);t.position.copy(i),this.contenu.add(t)};t.forEach((t,n)=>{let r=t.ouvert?t.fini?`fini`:`ouvert`:`ferme`,a=t.ancre!==void 0,s=a?Xg(n*7.3+1,r):Jg(n*3.7+2,r);!a&&n===i&&s.scale.multiplyScalar(1.12),f(s,o[n].x,o[n].y);let c=e.versMonde(o[n].x,o[n].y);d.push({x:c.x,z:c.z,r:a?16:24})}),t.map((e,t)=>e.ancre===void 0?t:-1).filter(e=>e>=0).forEach((n,r)=>{if(s[n]!==`tronc`)return;let i=o[n],a=t.some(e=>e.ancre===n),c=i.x<d_/2?1:-1;if(!a){let t=18+r*7%4*4,n=d_/2+c*112;f(Zg(r*5.1+3,t),n,i.y+14);let a=e.versMonde(n,i.y+14);d.push({x:a.x,z:a.z,r:t})}if(r%2==0){let t=d_/2+(r%4==0?-1:1)*240,n=26+r%3*8;f(Zg(r*9.7+11,n),t,i.y-30);let a=e.versMonde(t,i.y-30);d.push({x:a.x,z:a.z,r:n})}});let p=-490,m=-700,h=u+2*f_;this.fonds=__(d,p,m,980,h),this.uniformes.uFonds.value=this.fonds,this.uniformes.uCadre.value.set(p,m,980,h);let g=new V(new Vo(980,h).rotateX(-Math.PI/2).translate(0,0,m+h/2),new ns({vertexShader:m_,fragmentShader:h_,uniforms:this.uniformes}));if(g.renderOrder=-1,this.mer=g,this.contenu.add(g),i>=0){let t=o[i],n=t.x<d_/2?1:-1,r=Kh(a),s=a===`galion`?4.2:a===`eclaireur`?6.5:5.4;r.scale.setScalar(s);let c=e.versMonde(t.x+n*52,t.y+4);r.position.copy(c),r.rotation.y=Math.PI+n*.5,this.ancre.copy(c),this.bateau=r,this.contenu.add(r)}let _=[],v=[];for(let e of c){let t=e.chapitre.titre,n=e.chapitre.route,r=n===`droite`?0:-300,i=n===`gauche`?0:300,a=c.filter(t=>t.y<e.y-1&&(!t.chapitre.route||!n||t.chapitre.route===n)).reduce((e,t)=>Math.max(e,t.y),-700*u_),o={zHaut:a/u_+(a>0?50:0),zBas:(e.y+40)/u_,xMin:r,xMax:i};e.chapitre.ouvert?this.dejaConstruite&&!this.ouverts.has(t)&&(v.push(_.length),_.push(o)):_.push(o),e.chapitre.ouvert&&this.ouverts.add(t)}if(_.length>0){this.brume=new c_(_),this.contenu.add(this.brume.objet);for(let e of v)this.brume.lever(e,1.8)}this.dejaConstruite=!0}vider(){this.contenu.traverse(e=>{let t=e;t.isMesh&&t===this.mer&&(t.geometry.dispose(),t.material.dispose())}),this.brume?.liberer(),this.contenu.clear(),this.fonds?.dispose(),this.fonds=null,this.mer=null,this.brume=null,this.bateau=null}cadrer(t,n,r){let i=n/2-t.left,a=r/2-t.top,o=e.versMonde(i,a),s=new L(0,Math.cos(l_),Math.sin(l_));this.camera.position.copy(o).addScaledVector(s,1500),this.camera.up.set(0,Math.sin(l_),-Math.cos(l_)),this.camera.lookAt(o),this.camera.left=-n/2,this.camera.right=n/2,this.camera.top=r/2,this.camera.bottom=-r/2,this.camera.near=1,this.camera.far=3200,this.camera.updateProjectionMatrix()}animer(e){this.uniformes.uTemps.value=e,this.brume?.animer(e),this.bateau&&(this.bateau.position.y=this.ancre.y+Math.sin(e*1.3)*.6,this.bateau.rotation.z=Math.sin(e*1.1)*.05,this.bateau.rotation.x=Math.sin(e*.8+1)*.03)}};function __(e,t,n,r,i){let a=document.createElement(`canvas`);a.width=Math.ceil(r*p_),a.height=Math.min(8192,Math.ceil(i*p_));let s=a.width/r,c=a.height/i,l=a.getContext(`2d`);l.fillStyle=`#000`,l.fillRect(0,0,a.width,a.height),l.globalCompositeOperation=`lighten`;for(let r of e){let e=(r.x-t)*s,i=(r.z-n)*c,a=r.r*2.1*s,o=l.createRadialGradient(e,i,r.r*.75*s,e,i,a);o.addColorStop(0,`rgb(255,0,0)`),o.addColorStop(.3,`rgb(200,0,0)`),o.addColorStop(1,`rgb(0,0,0)`),l.fillStyle=o,l.beginPath(),l.arc(e,i,a,0,Math.PI*2),l.fill()}let u=new ua(a);return u.flipY=!1,u.minFilter=o,u.generateMipmaps=!1,u}var v_=`TRV1`,y_=`TRV2`,b_=`TRV3`;function x_(e){return e.map(([e,t])=>t===1?`${e}`:`${e},${t}`).join(`;`)}function S_(e){let t=e.split(`;`).map(e=>{let[t,n]=e.split(`,`);return[Number(t),n===void 0?1:Number(n)]});return t.every(([e,t])=>Number.isInteger(e)&&Math.abs(e)<=100&&Number.isInteger(t)&&t>=1)?t:null}function C_(e){let t=``;for(let n of e)t+=String.fromCharCode(n);return btoa(t).replace(/\+/g,`-`).replace(/\//g,`_`).replace(/=+$/,``)}function w_(e){let t=e.replace(/-/g,`+`).replace(/_/g,`/`),n=atob(t+`=`.repeat((4-t.length%4)%4));return Uint8Array.from(n,e=>e.charCodeAt(0))}async function T_(e,t){let n=new Blob([e]).stream().pipeThrough(t);return new Uint8Array(await new Response(n).arrayBuffer())}function E_(e,t){return[e,t.temps.toFixed(3),t.empreinte??``,x_(t.gestes),...t.bateau?[t.bateau]:[]].join(`|`)}var D_=[`classique`,`eclaireur`,`galion`];function O_(e){let[t,n,r,i,a]=e.split(`|`);if(!t||i===void 0)return null;let o=S_(i);if(!o||!Number.isFinite(Number(n)))return null;let s={niveau:t,temps:Number(n),empreinte:r,gestes:o};return a&&D_.includes(a)&&(s.bateau=a),s}async function k_(e,t){let n=new TextEncoder().encode(t);return typeof CompressionStream<`u`?`${e}c${C_(await T_(n,new CompressionStream(`deflate-raw`)))}`:`${e}s${C_(n)}`}function A_(e,t){return k_(v_,E_(e,t))}function j_(e){return k_(y_,e.map(e=>E_(e.niveau,e.fantome)).join(`
`))}function M_(e,t,n,r){let i=[`${e}|${t}`,`E|${x_(n.gestes)}`];return r&&i.push(`G|${x_(r.gestes)}`),k_(b_,i.join(`
`))}function N_(e){let t=e.match(/TRV[123][cs][A-Za-z0-9_-]{8,}/);return t?t[0]:null}async function P_(e){try{let t=e[4],n=w_(e.slice(5));return t===`c`&&(n=await T_(n,new DecompressionStream(`deflate-raw`))),new TextDecoder().decode(n)}catch{return null}}async function F_(e){let t=await P_(e);if(t===null)return null;let n=t.split(`
`).map(O_);return n.length===0||n.some(e=>e===null)?null:n}async function I_(e){if(!e.startsWith(b_))return null;let t=await P_(e);if(t===null)return null;let[n,...r]=t.split(`
`),[i,a]=n.split(`|`);if(!i||a===void 0)return null;let o=null,s=null;for(let e of r){let[t,n]=e.split(`|`),r=n===void 0?null:S_(n);if(!r)return null;if(t===`E`)o=r;else if(t===`G`)s=r;else return null}return o?{niveau:i,empreinte:a,eclaireur:o,galion:s}:null}function L_(e,t){return`${e}-${Math.round(t*100)}`}function R_(e){let t=e.trim().match(/^(\d{1,2})\s*[-–.\s]\s*(\d{3,5})$/);return t?{numero:Number(t[1]),temps:Number(t[2])/100}:null}function z_(e){return Math.round(Math.max(-1,Math.min(1,e))*100)/100}var B_=class{gestes=[];ajouter(e){let t=Math.round(e*100),n=this.gestes[this.gestes.length-1];n&&n[0]===t?n[1]++:this.gestes.push([t,1])}terminer(e,t){return{temps:e,empreinte:t,gestes:this.gestes.map(([e,t])=>[e,t])}}},V_=class{bateau;etat;fantome;monde;arrivee;bloc=0;dansBloc=0;arrive=!1;aBonPort=!1;constructor(e,t,n,r,i=jd){this.bateau=i,this.fantome=e,this.monde=n,this.arrivee=r,this.etat=Id(t.x,t.z,t.cap),e.departParfait&&(this.etat.departParfait=!0)}pas(e){if(this.arrive)return;let t=this.fantome.gestes[this.bloc];t?(sf(this.etat,t[0]/100,e,this.monde,this.bateau),++this.dansBloc>=t[1]&&(this.bloc++,this.dansBloc=0),uf(this.etat,this.monde,this.arrivee)&&(this.arrive=!0,this.aBonPort=!0)):this.arrive=!0}},H_=`traversee.fantomes.v1`;function U_(){try{return JSON.parse(localStorage.getItem(H_)??`{}`)}catch{return{}}}function W_(e){return K_(JSON.stringify(e,(e,t)=>typeof t==`number`?Number(t.toFixed(6)):t))}function G_(e){return K_(JSON.stringify(e))}function K_(e){let t=0x811c9dc5;for(let n=0;n<e.length;n++)t^=e.charCodeAt(n),t=Math.imul(t,16777619);return(t>>>0).toString(36)}function q_(e,t){let n=U_()[e];return n&&n.empreinte===t?n:null}var J_=`traversee.fantomes.second.v1`;function Y_(){try{return JSON.parse(localStorage.getItem(J_)??`{}`)}catch{return{}}}function X_(e,t){let n=Y_()[e];return n&&n.empreinte===t?n:null}function Z_(e,t){let n=U_(),r=Y_(),i=n[e]?.empreinte===t.empreinte?n[e]:null,a=r[e]?.empreinte===t.empreinte?r[e]:null;if(!i||t.temps<i.temps)n[e]=t,i&&(r[e]=i);else if(!a||t.temps<a.temps)r[e]=t;else return;try{localStorage.setItem(H_,JSON.stringify(n)),localStorage.setItem(J_,JSON.stringify(r))}catch{}}var Q_=`traversee.equipages.v1`;function $_(){try{return JSON.parse(localStorage.getItem(Q_)??`{}`)}catch{return{}}}function e1(e,t){let n=$_()[e];return n&&n.empreinte===t?n:null}function t1(e,t){let n=$_(),r=n[e]?.empreinte===t.empreinte?n[e]:null;if(!(r&&r.temps<=t.temps)){n[e]=t;try{localStorage.setItem(Q_,JSON.stringify(n))}catch{}}}var n1=`traversee.fantomes.parBateau.v1`;function r1(){try{return JSON.parse(localStorage.getItem(n1)??`{}`)}catch{return{}}}function i1(e,t){return Object.values(r1()[e]??{}).filter(e=>!!e&&e.empreinte===t)}function a1(e,t,n){let r=r1(),i=r[e]??={},a=i[n];if(!(a&&a.empreinte===t.empreinte&&a.temps<=t.temps)){i[n]=t;try{localStorage.setItem(n1,JSON.stringify(r))}catch{}}}function o1(e,t){return e.temps===t.temps&&(e.bateau??null)===(t.bateau??null)&&JSON.stringify(e.gestes)===JSON.stringify(t.gestes)}var s1=4;function c1(){return Math.max(140,window.innerWidth/2)-s1}var l1=.15,u1=.15,d1=3.5,f1=.06,p1=.45,m1=.05,h1=2,g1=1.8,_1=.35,v1=.15,y1=.8,b1=.3,x1=Math.PI,S1=Math.PI*.8;function C1(e){let t=1-Math.max(0,Math.min(1,e));return t*t}function w1(e){let t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)}function T1(e){return m1+.95*Math.min(1,Math.max(0,e/h1))**g1}function E1(e){return v1+.85*w1(e/y1)}function D1(e,t){let n=Math.min(1,Math.max(0,e-s1)/t),r=l1*Math.tanh(1/u1);return l1*Math.tanh(n/u1)+(1-r)*n**+d1}var O1=class{mode=`glisser`;pouce=null;doigtsToucher=new Map;doigtsRegard=new Map;angleRegard=0;gaucheClavier=null;droiteClavier=null;relaches=[];relacher(e,t){e!==0&&this.relaches.push({valeur:e,moment:performance.now(),duree:t})}constructor(e){e.addEventListener(`pointerdown`,e=>{this.mode===`toucher`?this.doigtsToucher.set(e.pointerId,{sens:this.cote(e.clientX),moment:performance.now()}):e.clientY<window.innerHeight*b1?this.doigtsRegard.set(e.pointerId,{departX:e.clientX,regardDepart:this.angleRegard}):this.pouce||={id:e.pointerId,departX:e.clientX,x:e.clientX}}),window.addEventListener(`pointermove`,e=>{let t=this.doigtsToucher.get(e.pointerId);if(t){let n=this.cote(e.clientX);n!==t.sens&&(this.relacher(t.sens*E1((performance.now()-t.moment)/1e3),p1),this.doigtsToucher.set(e.pointerId,{sens:n,moment:performance.now()}));return}let n=this.doigtsRegard.get(e.pointerId);if(n){let t=n.regardDepart+(e.clientX-n.departX)/window.innerWidth*x1;this.angleRegard=Math.max(-S1,Math.min(S1,t))}else this.pouce&&this.pouce.id===e.pointerId&&(this.pouce.x=e.clientX)});let t=e=>{let t=this.doigtsToucher.get(e.pointerId);t&&(this.relacher(t.sens*E1((performance.now()-t.moment)/1e3),p1),this.doigtsToucher.delete(e.pointerId)),this.pouce&&this.pouce.id===e.pointerId&&(this.relacher(this.barrePouce(this.pouce),p1),this.pouce=null),this.doigtsRegard.delete(e.pointerId)};window.addEventListener(`pointerup`,t),window.addEventListener(`pointercancel`,t),e.addEventListener(`contextmenu`,e=>e.preventDefault());let n=(e,t)=>{let n=t?performance.now():null,r=performance.now();(e.code===`ArrowLeft`||e.code===`KeyA`)&&(!t&&this.gaucheClavier!==null&&this.relacher(-T1((r-this.gaucheClavier)/1e3),_1),t&&this.gaucheClavier!==null||(this.gaucheClavier=n)),(e.code===`ArrowRight`||e.code===`KeyD`)&&(!t&&this.droiteClavier!==null&&this.relacher(T1((r-this.droiteClavier)/1e3),_1),t&&this.droiteClavier!==null||(this.droiteClavier=n))};window.addEventListener(`keydown`,e=>n(e,!0)),window.addEventListener(`keyup`,e=>n(e,!1)),window.addEventListener(`blur`,()=>this.reinitialiser()),document.addEventListener(`visibilitychange`,()=>this.reinitialiser())}cote(e){return e<window.innerWidth/2?-1:1}coteTouche(){let e=0;for(let t of this.doigtsToucher.values())e+=t.sens;return Math.sign(e)}barrePouce(e){let t=e.x-e.departX,n=Math.sign(t),r=window.innerWidth*f1;return(n>0?e.x>=window.innerWidth-r:n<0&&e.x<=r)?n:n*D1(Math.abs(t),c1())}direction(){let e=performance.now(),t=0;this.pouce&&(t+=this.barrePouce(this.pouce));for(let n of this.doigtsToucher.values())t+=n.sens*E1((e-n.moment)/1e3);this.gaucheClavier!==null&&(t-=T1((e-this.gaucheClavier)/1e3)),this.droiteClavier!==null&&(t+=T1((e-this.droiteClavier)/1e3)),this.relaches=this.relaches.filter(t=>e-t.moment<t.duree*1e3);for(let n of this.relaches)t+=n.valeur*C1((e-n.moment)/(n.duree*1e3));return Math.max(-1,Math.min(1,t))}regard(e){return this.doigtsRegard.size===0&&(this.angleRegard*=Math.exp(-1.5*e)),this.angleRegard}reinitialiser(){this.doigtsRegard.clear(),this.doigtsToucher.clear(),this.pouce=null,this.angleRegard=0,this.gaucheClavier=null,this.droiteClavier=null,this.relaches=[]}},k1=1/60;function A1(e,t,n,r,i=jd){let a=Id(t.x,t.z,t.cap);e.departParfait&&(a.departParfait=!0);let o=[{x:a.x,z:a.z,cap:a.cap,vitesse:0,direction:0,boueesPassees:0}],s=!1;e:for(let[t,c]of e.gestes){let e=t/100;for(let t=0;t<c;t++)if(sf(a,e,k1,n,i),o.push({x:a.x,z:a.z,cap:a.cap,vitesse:a.vitesse,direction:e,boueesPassees:a.boueesPassees}),uf(a,n,r)){s=!0;break e}}return{points:o,arrive:s,temps:a.temps,leviers:a.leviers}}function j1(e,t){let n=e.points,r=Math.max(0,t/k1),i=Math.floor(r);if(i>=n.length-1)return{...n[n.length-1],vitesse:0,direction:0,fini:!0};let a=n[i],o=n[i+1],s=r-i,c=o.cap-a.cap;for(;c>Math.PI;)c-=Math.PI*2;for(;c<-Math.PI;)c+=Math.PI*2;return{x:a.x+(o.x-a.x)*s,z:a.z+(o.z-a.z)*s,cap:a.cap+c*s,vitesse:a.vitesse+(o.vitesse-a.vitesse)*s,direction:o.direction,boueesPassees:a.boueesPassees,fini:!1}}var M1=class{trace;etat;i=0;arrive=!1;aBonPort=!1;constructor(e){this.trace=e;let t=e.points[0];this.etat=Id(t.x,t.z,t.cap)}pas(e){if(this.arrive)return;let t=this.trace.points[++this.i];t?(Object.assign(this.etat,{x:t.x,z:t.z,cap:t.cap,vitesse:t.vitesse,boueesPassees:t.boueesPassees}),this.etat.temps+=e,this.i===this.trace.points.length-1&&(this.arrive=!0,this.aBonPort=this.trace.arrive)):(this.arrive=!0,this.aBonPort=this.trace.arrive)}},N1=4,P1=1.5,F1=class{objet=new R;couches=[];px;pz;nx;nz;ecrasement;n;constructor(e,t,n,r=[]){let i=e.points.filter((t,n)=>n%N1===0||n===e.points.length-1);this.n=i.length,this.px=new Float32Array(i.map(e=>e.x)),this.pz=new Float32Array(i.map(e=>e.z)),this.nx=new Float32Array(this.n),this.nz=new Float32Array(this.n),this.ecrasement=new Float32Array(this.n);for(let e=0;e<this.n;e++){let t=1/0;for(let n of r)t=Math.min(t,Math.hypot(i[e].x-n.x,i[e].z-n.z)-n.rayon*1.12);this.ecrasement[e]=Math.max(0,Math.min(1,(t-n*.4)/3))}for(let e=0;e<this.n;e++){let t=i[Math.max(0,e-1)],n=i[Math.min(this.n-1,e+1)],r=Math.hypot(n.x-t.x,n.z-t.z)||1;this.nx[e]=-(n.z-t.z)/r,this.nz[e]=(n.x-t.x)/r}let a=[];for(let e=0;e<this.n-1;e++){let t=e*2;a.push(t,t+1,t+2,t+1,t+3,t+2)}for(let[e,r]of[[n*1.4,.22],[n*.5,.95]]){let i=new Float32Array(this.n*6),o=new Fr;o.setAttribute(`position`,new xr(i,3).setUsage(Ke)),o.setIndex(a),o.setDrawRange(0,0);let s=new V(o,new pi({color:t,transparent:!0,opacity:r,depthWrite:!1,side:2,fog:!1}));s.frustumCulled=!1,s.renderOrder=e>n?3:4,this.objet.add(s),this.couches.push({maillage:s,positions:i,demiLargeur:e})}}montrer(e,t,n){let r=Math.floor(e/k1/N1)+1,i=Math.min(this.n,r);if(r<this.n)for(;i>0&&Math.hypot(this.px[i-1]-n.x,this.pz[i-1]-n.z)<P1;)i--;for(let e of this.couches){let a=e.positions;for(let o=0;o<i;o++){let s=o===i-1&&r<this.n&&i>1,c=s?this.px[o-1]+(n.x-this.px[o-1])*this.avance(n,o):this.px[o],l=s?this.pz[o-1]+(n.z-this.pz[o-1])*this.avance(n,o):this.pz[o],u=Zf(c,l,t)+.35,d=this.nx[o]*e.demiLargeur*this.ecrasement[o],f=this.nz[o]*e.demiLargeur*this.ecrasement[o],p=o*6;a[p]=c+d,a[p+1]=u,a[p+2]=l+f,a[p+3]=c-d,a[p+4]=u,a[p+5]=l-f}let o=e.maillage.geometry;o.getAttribute(`position`).needsUpdate=!0,o.setDrawRange(0,Math.max(0,i-1)*6)}}avance(e,t){let n=Math.hypot(e.x-this.px[t-1],e.z-this.pz[t-1]);return n>P1?(n-P1)/n:0}liberer(){for(let e of this.couches)e.maillage.geometry.dispose(),e.maillage.material.dispose()}};function I1(e){let t=1/0,n=-1/0,r=1/0,i=-1/0;for(let a of e)for(let e of a.points)t=Math.min(t,e.x),n=Math.max(n,e.x),r=Math.min(r,e.z),i=Math.max(i,e.z);return{x:(t+n)/2,z:(r+i)/2,rayon:Math.max(n-t,i-r)/2+20}}var L1=[{nom:`trois-quarts arrière`,azimut:0,elevation:46,recul:1,derive:.035,duree:6},{nom:`travelling de côté`,azimut:90,elevation:24,recul:.95,derive:0,duree:6},{nom:`trois-quarts droit`,azimut:48,elevation:56,recul:1,derive:.035,duree:6},{nom:`trois-quarts avant`,azimut:-145,elevation:34,recul:1,derive:-.03,duree:5},{nom:`dessus`,azimut:0,elevation:74,recul:1.05,derive:.035,duree:6},{nom:`trois-quarts gauche`,azimut:-52,elevation:50,recul:1,derive:.035,duree:6}],R1=46,z1=12,B1=class{indice=0;dansPlan=0;premier=!0;capLisse=0;distanceLisse=R1;position=new L;cible=new L;voulue=new L;regard=new L;centre={x:0,z:0};get distance(){return this.distanceLisse}reinitialiser(){this.indice=0,this.dansPlan=0,this.premier=!0}planSuivant(){this.indice=(this.indice+1)%L1.length,this.dansPlan=0}cadrer(e,t,n,r,i,a){this.dansPlan+=t,!a&&this.dansPlan>L1[this.indice].duree&&this.planSuivant(),this.premier&&(this.capLisse=r.cap);let o=r.cap-this.capLisse;for(;o>Math.PI;)o-=Math.PI*2;for(;o<-Math.PI;)o+=Math.PI*2;this.capLisse+=o*(1-Math.exp(-.7*t));let s=i?(r.x+i.x)/2:r.x,c=i?(r.z+i.z)/2:r.z;this.centre.x=s,this.centre.z=c;let l=(i?Math.hypot(i.x-r.x,i.z-r.z)/2:0)+z1,u=Pt.degToRad(e.fov/2),d=Math.atan(Math.tan(u)*e.aspect),f=Math.max(R1,l/Math.sin(Math.min(u,d))*1.05),p=f>this.distanceLisse?3:.6;this.distanceLisse=this.premier?f:this.distanceLisse+(f-this.distanceLisse)*(1-Math.exp(-p*t));let m=1.1;if(a){let e=.5+n*.045,t=a.rayon;this.voulue.set(a.x+Math.sin(e)*t*.55,t*1.05+40,a.z+Math.cos(e)*t*.55),this.regard.set(a.x,0,a.z),m=.9}else{let e=L1[this.indice],t=this.capLisse+Math.PI-Pt.degToRad(e.azimut)+this.dansPlan*e.derive,n=Pt.degToRad(e.elevation),r=this.distanceLisse*e.recul,i=Math.cos(n)*r;this.voulue.set(s-Math.sin(t)*i,Math.sin(n)*r,c-Math.cos(t)*i),this.regard.set(s,0,c)}this.premier&&=(this.position.copy(this.voulue),this.cible.copy(this.regard),!1),this.position.lerp(this.voulue,1-Math.exp(-m*t)),this.cible.lerp(this.regard,1-Math.exp(-6*t)),e.position.copy(this.position),e.lookAt(this.cible)}};function V1(e){let t=1/0,n=-1/0,r=1/0,i=-1/0;for(let a of e){let e=a.rayon??0;t=Math.min(t,a.x-e),n=Math.max(n,a.x+e),r=Math.min(r,a.z-e),i=Math.max(i,a.z+e)}return{x:(t+n)/2,z:(r+i)/2,rayon:Math.hypot(n-t,i-r)/2+10}}function H1(e){let t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)}var U1=class{niveau;duree;ecoule=0;angleDepart;hauteur=0;constructor(e,t,n){this.niveau=e,this.duree=t,this.angleDepart=Math.atan2(n.x-e.x,n.z-e.z)}get fini(){return this.ecoule>=this.duree}cadrer(e,t,n,r){this.ecoule=Math.min(this.duree,this.ecoule+t);let i=this.ecoule/this.duree,a=this.angleDepart+.35*(H1(i)*2-1),o=this.niveau.rayon;this.hauteur=H1(i/.25)*(1-H1((i-.75)/.25));let s=this.niveau.x+Math.sin(a)*o*.55,c=this.niveau.z+Math.cos(a)*o*.55,l=o*1.05+40,u=this.hauteur;e.position.set(n.x+(s-n.x)*u,n.y+(l-n.y)*u,n.z+(c-n.z)*u),e.lookAt(r.x+(this.niveau.x-r.x)*u,r.y+(0-r.y)*u,r.z+(this.niveau.z-r.z)*u)}},W1=70,G1=8,K1=[0xff5a6e,0xffd447,5231359,8381546,0xff8fd0,0xb98cff,0xffa24a],q1=1.1,J1=1.8,Y1=14,X1=class{objet;positions;couleurs;alphas;tailles;fusees=[];t=0;constructor(){this.positions=new Float32Array(1704),this.couleurs=new Float32Array(1704),this.alphas=new Float32Array(568),this.tailles=new Float32Array(568);let e=new Fr;e.setAttribute(`position`,new xr(this.positions,3)),e.setAttribute(`couleur`,new xr(this.couleurs,3)),e.setAttribute(`alpha`,new xr(this.alphas,1)),e.setAttribute(`taille`,new xr(this.tailles,1));let t=new ns({uniforms:{uEchelle:{value:700}},vertexShader:`
        attribute vec3 couleur;
        attribute float alpha;
        attribute float taille;
        uniform float uEchelle;
        varying vec3 vCouleur;
        varying float vAlpha;
        void main() {
          vCouleur = couleur;
          vAlpha = alpha;
          vec4 mv = modelViewMatrix * vec4(position, 1.0);
          gl_PointSize = taille * uEchelle / max(1.0, -mv.z);
          gl_Position = projectionMatrix * mv;
        }`,fragmentShader:`
        varying vec3 vCouleur;
        varying float vAlpha;
        void main() {
          float d = length(gl_PointCoord - 0.5);
          float a = smoothstep(0.5, 0.15, d) * vAlpha;
          if (a < 0.01) discard;
          gl_FragColor = vec4(mix(vCouleur, vec3(1.0), smoothstep(0.22, 0.0, d)), a);
        }`,transparent:!0,depthWrite:!1,fog:!1});this.objet=new sa(e,t),this.objet.frustumCulled=!1,this.objet.visible=!1}lancer(e,t,n=7){this.t=0,this.fusees=[];for(let r=0;r<Math.min(n,G1);r++){let n=t.clone().add(new L((Math.random()-.5)*26,(Math.random()-.5)*10,(Math.random()-.5)*26)),i=[],a=12+Math.random()*5;for(let e=0;e<W1;e++){let t=1-2*(e+.5)/W1,n=Math.sqrt(1-t*t),r=e*2.39996+Math.random()*.3;i.push(new L(Math.cos(r)*n,t,Math.sin(r)*n).multiplyScalar(a*(.85+Math.random()*.3)))}this.fusees.push({depart:e[r%e.length].clone(),eclat:n,t0:r*.55+Math.random()*.25,couleur:new z(K1[(r*3+Math.floor(Math.random()*7))%K1.length]),vitesses:i,sons:0})}this.objet.visible=!0}arreter(){this.fusees=[],this.objet.visible=!1}animer(e,t){if(!this.objet.visible)return;this.t+=e,this.alphas.fill(0);let n=!1;this.fusees.forEach((e,r)=>{let i=this.t-e.t0,a=r*71;if(i<0){n=!0;return}if(e.sons===0&&(e.sons=1,t(`depart`)),i<.5){let t=e.eclat.clone().sub(e.depart).normalize();for(let n=0;n<Y1;n++){let r=a+1+n,o=n*2.39996,s=i*(2+n%3),c=i*(5+n%4*1.5);this.positions[r*3]=e.depart.x+t.x*c+Math.cos(o)*s,this.positions[r*3+1]=e.depart.y+t.y*c+i*1.5,this.positions[r*3+2]=e.depart.z+t.z*c+Math.sin(o)*s;let l=Math.max(0,1-i/.12);this.couleurs.set([1,.75+.25*(1-l),.4+.55*(1-l)],r*3),this.alphas[r]=(1-i/.5)*.85,this.tailles[r]=1.6+i*5}}if(i<q1){let t=1-(1-i/q1)**2;this.positions.set([e.depart.x+(e.eclat.x-e.depart.x)*t,e.depart.y+(e.eclat.y-e.depart.y)*t,e.depart.z+(e.eclat.z-e.depart.z)*t],a*3),this.couleurs.set([1,.85,.5],a*3),this.alphas[a]=1,this.tailles[a]=2,n=!0;return}e.sons===1&&(e.sons=2,t(`eclat`));let o=i-q1;if(o>J1)return;n=!0;let s=(1-Math.exp(-2.2*o))/2.2,c=1.6*o*o,l=1-o/J1;for(let t=0;t<W1;t++){let n=e.vitesses[t],r=a+1+t;this.positions[r*3]=e.eclat.x+n.x*s,this.positions[r*3+1]=e.eclat.y+n.y*s-c,this.positions[r*3+2]=e.eclat.z+n.z*s,this.couleurs[r*3]=e.couleur.r,this.couleurs[r*3+1]=e.couleur.g,this.couleurs[r*3+2]=e.couleur.b,this.alphas[r]=l*(o>J1*.5?.6+.4*Math.sin(this.t*40+t*1.7):1),this.tailles[r]=2.1*(.5+.5*l)}});let r=this.objet.geometry;for(let e of[`position`,`couleur`,`alpha`,`taille`])r.attributes[e].needsUpdate=!0;n||(this.objet.visible=!1)}},Z1=`traversee.reglages.v1`;function Q1(){try{let e=JSON.parse(localStorage.getItem(Z1)??`{}`);return{direction:e.direction===`toucher`?`toucher`:`glisser`,vibrations:e.vibrations!==!1}}catch{return{direction:`glisser`,vibrations:!0}}}var $1=Q1();function e0(){return $1}function t0(e){Object.assign($1,e);try{localStorage.setItem(Z1,JSON.stringify($1))}catch{}}function n0(e){$1.vibrations&&navigator.vibrate?.(e)}var r0=.55,i0=.7,a0=`traversee.sons.v1`;function o0(){try{let e=JSON.parse(localStorage.getItem(a0)??`{}`),t=e=>typeof e==`number`&&e>=0&&e<=1?e:1;return{musique:e.musique!==!1,sons:e.sons!==!1,volumeMusique:t(e.volumeMusique),volumeSons:t(e.volumeSons)}}catch{return{musique:!0,sons:!0,volumeMusique:1,volumeSons:1}}}var s0=o0();function c0(){return{...s0}}function l0(e){Object.assign(s0,e);try{localStorage.setItem(a0,JSON.stringify(s0))}catch{}f0&&(p0.gain.setTargetAtTime(u0(),f0.currentTime,.05),m0.gain.setTargetAtTime(d0(),f0.currentTime,.2))}function u0(){return s0.sons?r0*s0.volumeSons**2:0}function d0(){return s0.musique?s0.volumeMusique**2:0}var f0=null,p0,m0,h0,g0=null;function _0(){let e=()=>{f0||v0(),f0&&f0.state!==`running`&&f0.resume()};for(let t of[`pointerdown`,`touchend`,`keydown`])window.addEventListener(t,e,{capture:!0,passive:!0});document.addEventListener(`visibilitychange`,()=>{f0&&(document.hidden?f0.suspend():f0.resume())})}function v0(){let e=window.AudioContext??window.webkitAudioContext;if(!e)return;f0=new e;let t=f0.createDynamicsCompressor();t.threshold.value=-12,t.ratio.value=4,t.connect(f0.destination),g0=f0.createAnalyser(),g0.fftSize=2048,t.connect(g0),p0=f0.createGain(),p0.gain.value=u0(),p0.connect(t),m0=f0.createGain(),m0.gain.value=d0(),m0.connect(t),h0=f0.createBuffer(1,f0.sampleRate*2,f0.sampleRate);let n=h0.getChannelData(0);for(let e=0;e<n.length;e++)n[e]=Math.random()*2-1;x0(),G0()}function y0(e,t,n){let r=f0,i=r.createBufferSource();i.buffer=h0,i.loop=!0,i.start(0,Math.random()*2);let a=r.createBiquadFilter();a.type=e,a.frequency.value=t,a.Q.value=n;let o=r.createGain();return o.gain.value=0,i.connect(a).connect(o).connect(p0),{filtre:a,volume:o}}var b0=null;function x0(){b0={houle:y0(`lowpass`,380,.7),clapotis:y0(`bandpass`,900,1.2),vent:y0(`bandpass`,420,.9),sifflement:y0(`bandpass`,1400,9),pluie:y0(`highpass`,3500,.5)}}function S0(e){if(!f0||!b0||f0.state!==`running`)return;let t=f0.currentTime,n=e.enCourse?e.vitesse:0,r=e.temps,i=.65+.2*Math.sin(r*1.1)+.15*Math.sin(r*.43+1),a=(e,n,r=.15)=>{e.gain.setTargetAtTime(n,t,r)};a(b0.houle.volume,(e.tempete?.45:e.enCourse?.17:.11)*i),a(b0.clapotis.volume,(.02+.13*n)*(.7+.3*Math.sin(r*7.3)*Math.sin(r*3.1)),.05),b0.clapotis.filtre.frequency.setTargetAtTime(700+600*n,t,.2);let o=e.vent??0;a(b0.vent.volume,e.vent===null?.02+.05*n:.05+.12*o+.06*n),b0.vent.filtre.frequency.setTargetAtTime(320+380*o+150*Math.sin(r*.7),t,.3),a(b0.sifflement.volume,e.tempete?.05+.04*Math.max(0,Math.sin(r*.9)):.012*o*o),b0.sifflement.filtre.frequency.setTargetAtTime(1200+500*Math.sin(r*.37),t,.4),a(b0.pluie.volume,e.tempete?.07:0,.5)}function C0(e,t,n,r,i,a=`sine`,o=.005,s){let c=f0,l=c.createOscillator();l.type=a,l.frequency.setValueAtTime(n,t),s&&l.frequency.exponentialRampToValueAtTime(s,t+r);let u=c.createGain();u.gain.setValueAtTime(1e-4,t),u.gain.exponentialRampToValueAtTime(i,t+o),u.gain.exponentialRampToValueAtTime(1e-4,t+r),l.connect(u).connect(e),l.start(t),l.stop(t+r+.05)}function w0(e,t,n,r,i,a,o=.03,s=.25){let c=f0,l=c.createOscillator();l.type=a,l.frequency.setValueAtTime(n,t);let u=c.createGain();u.gain.setValueAtTime(1e-4,t),u.gain.exponentialRampToValueAtTime(i,t+o),u.gain.setTargetAtTime(i*.75,t+o,r),u.gain.setTargetAtTime(1e-4,t+r,s/3),l.connect(u).connect(e),l.start(t),l.stop(t+r+s*2)}function T0(e,t,n,r,i,a=i,o=.8,s=.005){let c=f0,l=c.createBufferSource();l.buffer=h0;let u=c.createBiquadFilter();u.type=r,u.Q.value=o,u.frequency.setValueAtTime(i,e),u.frequency.exponentialRampToValueAtTime(a,e+t);let d=c.createGain();d.gain.setValueAtTime(1e-4,e),d.gain.exponentialRampToValueAtTime(n,e+s),d.gain.exponentialRampToValueAtTime(1e-4,e+t),l.connect(u).connect(d).connect(p0),l.start(e,Math.random()*1.5),l.stop(e+t+.05)}function E0(e,t=1,n=0){if(!f0||f0.state!==`running`||!s0.sons||t<=.01)return;let r=f0.currentTime+.01,i=Math.min(1,t);switch(e){case`tic`:C0(p0,r,880,.18,.18*i,`triangle`);break;case`partez`:C0(p0,r,1320,.35,.2*i,`triangle`);break;case`voiles`:T0(r,.5,.1*i,`bandpass`,500,1600,.9,.1),T0(r+.5,.06,.12*i,`bandpass`,1200,900,1.5),T0(r+.62,.05,.1*i,`bandpass`,1300,900,1.5),T0(r+.78,.5,.55*i,`lowpass`,420,90,.9,.02),C0(p0,r+.78,75,.35,.22*i,`sine`,.015,45),T0(r+.8,.08,.3*i,`bandpass`,900,500,1.2);break;case`canon`:case`tir`:{let t=e===`tir`;C0(p0,r,t?70:95,t?.6:.8,(t?.3:.5)*i,`sine`,.005,32),T0(r,t?.7:.9,(t?.22:.4)*i,`lowpass`,t?500:1400,120,.7),t||T0(r,.06,.4*i,`highpass`,2500,2500);break}case`cloche`:for(let[e,t]of[[0,1],[.32,.75]])for(let[n,a,o]of[[1,.16,2.2],[2,.07,1.4],[2.76,.05,1],[5.4,.025,.5]])C0(p0,r+e,740*n,o,a*t*i,`sine`,.003);break;case`choc`:C0(p0,r,140,.25,.5*i,`sine`,.003,55),T0(r,.18,.35*i,`bandpass`,500,220,1.5);break;case`chaine`:for(let e=0;e<9;e++){let t=.07*e-.0025*e*e;C0(p0,r+t,2300+300*Math.sin(e*2.7),.06,.08*i,`square`,.002),T0(r+t,.05,.12*i,`bandpass`,4200,3e3,3)}T0(r+.6,.4,.2*i,`bandpass`,900,300,1);break;case`bulles`:for(let e=0;e<6;e++){let t=300+140*(e*7%5);C0(p0,r+e*.13+.03*(e*3%2),t,.09,.12*i,`sine`,.004,t*2.2)}break;case`tentacule`:T0(r,.8,.45*i,`bandpass`,1600,400,.6,.02),C0(p0,r,90,.7,.3*i,`sawtooth`,.05,60);break;case`gerbe`:T0(r,.9,.5*i,`bandpass`,2200,350,.7,.01),C0(p0,r,220,.3,.25*i,`sine`,.004,70);break;case`dauphins`:for(let[e,t]of[[0,1800],[.16,2300],[.34,2e3]])C0(p0,r+e,t,.13,.07*i,`sine`,.01,t*1.6);break;case`tonnerre`:T0(r+.25,2.2,.55*i,`lowpass`,600,60,.6,.08),C0(p0,r+.25,55,1.8,.3*i,`sine`,.1,35);break;case`mouette`:for(let e of[0,.28])C0(p0,r+e,1500,.22,.035*i,`sawtooth`,.03,1050),C0(p0,r+e,2950,.2,.015*i,`sine`,.03,2100);break;case`fusee`:C0(p0,r,900,1,.035*i,`sine`,.05,2600),T0(r,1,.06*i,`bandpass`,2500,5e3,4,.1);break;case`petard`:C0(p0,r,80,.5,.3*i,`sine`,.004,40),T0(r,.5,.3*i,`lowpass`,1200,150,.7);for(let e=0;e<10;e++)T0(r+.25+e*.07+.03*(e*7%3),.03,.08*i,`highpass`,3500,3500);break;case`clochePort`:for(let[e,t]of[[0,1],[.9,.85],[1.8,.7]])for(let[n,a,o]of[[1,.14,3.2],[2,.06,2],[2.76,.05,1.4],[5.4,.02,.6]])C0(p0,r+e,330*n,o,a*t*i,`sine`,.003);break;case`clic`:C0(p0,r,620,.07,.07*i,`sine`,.003,900);break;case`arrivee`:[62,66,69,74].forEach((e,t)=>C0(p0,r+t*.12,D0(e),.3,.12,`triangle`,.01));for(let e of[62,66,69,74,78])C0(p0,r+.5,D0(e),1.3,.07,`triangle`,.02);for(let e of[74,78])C0(p0,r+.5,D0(e),1,.03,`square`,.02);break;case`etoile`:C0(p0,r,D0(81+4*n),.5,.11,`sine`,.004),C0(p0,r,D0(93+4*n),.25,.04,`sine`,.004);break;case`rate`:[67,65,62].forEach((e,t)=>C0(p0,r+t*.22,D0(e),.35,.1,`triangle`,.01))}}function D0(e){return 440*2**((e-69)/12)}var O0=[[[69,2],[74,1],[74,2],[76,1]],[[77,2],[76,1],[74,3]],[[76,2],[72,1],[67,2],[72,1]],[[76,2],[74,1],[72,3]],[[69,2],[74,1],[74,2],[76,1]],[[77,2],[79,1],[81,3]],[[79,2],[77,1],[76,2],[73,1]],[[76,3],[69,3]],[[72,2],[77,1],[81,2],[77,1]],[[79,2],[76,1],[72,3]],[[74,2],[77,1],[81,2],[77,1]],[[76,2],[73,1],[69,3]],[[74,1],[76,1],[77,1],[79,1],[77,1],[76,1]],[[76,2],[74,1],[72,2],[76,1]],[[76,2],[73,1],[69,2],[73,1]],[[74,6]]],k0={basse:38,notes:[62,65,69]},A0={basse:36,notes:[60,64,67]},j0={basse:33,notes:[61,64,69]},M0=[k0,k0,A0,A0,k0,k0,j0,j0,{basse:41,notes:[60,65,69]},A0,k0,j0,k0,A0,j0,k0],N0=`menu`;function P0(){return N0===`course`?.19:.235}var F0,I0=0,L0=0,R0=0,z0={flute:[66,69,72,75,78,81],violin:[54,57,60,63,66,69],accordion:[60,63,66,69],acoustic_bass:[33,36,39,42,45,48]},B0=.68,V0=new Map,H0=!1;function U0(e){let t=[];for(let[n,r]of Object.entries(z0))for(let i of r)t.push(fetch(`sons/instruments/${n}-${i}.mp3`).then(e=>e.arrayBuffer()).then(t=>e.decodeAudioData(t)).then(e=>void V0.set(`${n}-${i}`,e)));Promise.all(t).then(()=>H0=!0,()=>void 0)}function W0(e,t,n,r,i,a,o=.25){let s=f0,c=z0[t][0];for(let e of z0[t])Math.abs(e-n)<Math.abs(c-n)&&(c=e);let l=V0.get(`${t}-${c}`);if(!l)return;let u=s.createBufferSource();u.buffer=l,u.playbackRate.value=2**((n-c)/12);let d=s.createGain();d.gain.setValueAtTime(a*B0,r),d.gain.setTargetAtTime(1e-4,r+i,o/3),u.connect(d).connect(e),u.start(r),u.stop(r+i+o*2)}function G0(){let e=f0;U0(e),F0=e.createGain(),F0.gain.value=N0===`silence`?0:i0,F0.connect(m0);let t=e.createConvolver();t.buffer=K0(e,1.6);let n=e.createGain();n.gain.value=.35,F0.connect(t).connect(n).connect(m0),I0=e.currentTime+.3,window.setInterval(q0,60)}function K0(e,t){let n=e.createBuffer(2,Math.floor(e.sampleRate*t),e.sampleRate);for(let e=0;e<2;e++){let t=n.getChannelData(e);for(let e=0;e<t.length;e++)t[e]=(Math.random()*2-1)*(1-e/t.length)**3}return n}function q0(){if(!f0||f0.state!==`running`)return;let e=f0.currentTime+.3;for(I0<f0.currentTime-.5&&(I0=f0.currentTime+.05);I0<e;)N0!==`silence`&&s0.musique&&J0(I0),I0+=P0(),R0++,R0===6&&(R0=0,L0=(L0+1)%O0.length)}function J0(e){let t=P0(),n=M0[L0],r=R0,i=F0,a=N0===`course`,o=H0,s=0;for(let[n,c]of O0[L0])s===r&&(o?(W0(i,`flute`,n,e,c*t,a?1.25:1),a&&W0(i,`violin`,n-12,e,c*t,.55)):(w0(i,e,D0(n),c*t,a?.07:.055,`triangle`),a&&w0(i,e,D0(n-12),c*t,.02,`square`))),s+=c;if(r===0||r===3){let a=r===0?n.basse:n.basse+7;o?W0(i,`acoustic_bass`,a,e,t*2.6,r===0?1.7:1.3,.3):w0(i,e,D0(a),t*2.6,r===0?.12:.09,`triangle`,.015,.3)}if(r!==0&&r!==3)for(let r of n.notes)o?W0(i,`accordion`,r,e,t*.9,a?.55:.42,.12):w0(i,e,D0(r),t*.9,a?.02:.015,`sawtooth`,.02,.12);a&&((r===0||r===3)&&C0(i,e,110,.18,.2,`sine`,.003,45),(r===2||r===5)&&Y0(e,.05,.045))}function Y0(e,t,n){let r=f0,i=r.createBufferSource();i.buffer=h0;let a=r.createBiquadFilter();a.type=`highpass`,a.frequency.value=6e3;let o=r.createGain();o.gain.setValueAtTime(n,e),o.gain.exponentialRampToValueAtTime(1e-4,e+t),i.connect(a).connect(o).connect(F0),i.start(e,Math.random()),i.stop(e+t+.02)}function X0(e){if(e===N0)return;let t=N0;if(N0=e,!f0)return;let n=f0.currentTime;F0.gain.cancelScheduledValues(n),F0.gain.setTargetAtTime(e===`silence`?0:i0,n,e===`silence`?.15:.6),e!==`silence`&&t!==e&&(L0=0,R0=0)}var Z0=new Map;function Q0(e){let t=Z0.get(e);if(!t){let n=f0;t=fetch(`sons/bruits/${e}.mp3`).then(e=>e.arrayBuffer()).then(e=>n.decodeAudioData(e)).catch(()=>null),Z0.set(e,t)}return t}var $0=null;function ev(){if($0)return $0;let e=f0;$0=e.createGain();let t=e.createBiquadFilter();t.type=`lowpass`,t.frequency.value=5e3,$0.connect(t).connect(p0);let n=e.createConvolver();n.buffer=K0(e,2.8);let r=e.createGain();return r.gain.value=.28,t.connect(n).connect(r).connect(p0),$0}function tv(e,t,n,r=1,i=0,a){let o=f0;Q0(e).then(e=>{if(!e)return;let s=o.createBufferSource();s.buffer=e,s.playbackRate.value=r;let c=o.createGain();c.gain.value=n;let l=Math.max(t,o.currentTime+.01);a&&(c.gain.setValueAtTime(n,l+a*.7),c.gain.linearRampToValueAtTime(1e-4,l+a)),s.connect(c).connect(ev()),s.start(l,i,a)})}function nv(e,t,n){let r=ev();for(let[i,a,o]of[[.5,.5,4.5],[1,1,3.5],[1.19,.45,2.6],[1.5,.3,2],[2,.55,1.8],[2.52,.18,1.1],[3.01,.14,.8],[4.17,.07,.5]])for(let s of[-.7,.7])C0(r,e,t*i+s,o,n*a*.5,`sine`,.002);T0(e,.04,n*.35,`bandpass`,3200,2400,2)}function rv(e,t,n){let r=ev();C0(r,e,t,1.2,n,`sine`,.002),C0(r,e,t*2.76,.35,n*.3,`sine`,.002),C0(r,e,t*5.4,.12,n*.12,`sine`,.002)}function iv(e){C0(ev(),e,1100,.8,.012,`sine`,.08,2300),T0(e,.8,.02,`bandpass`,2600,4200,5,.15),tv(`eclat-${1+Math.floor(Math.random()*6)}`,e+.85,.85)}function av(e){T0(e,.3,.06,`lowpass`,700,200,.7,.03),tv(`eclat-${1+Math.floor(Math.random()*6)}`,e+.9,.45),tv(`crepitement`,e+1.05,.22,1,Math.random()*1.2,1.4)}function ov(e){let t=f0.currentTime+.05;for(let n of[0,.7,1.5,1.9,2.8,3.3,4.2,4.6])e(t+n)}function sv(){let e=()=>f0.currentTime+.05;return[{famille:`L’arrivée`,sons:[{titre:`Cloche du port`,note:`Sonne quand on franchit la ligne (coupée depuis l’étape 72).`,versions:[{nom:`A · aujourd’hui`,jouer:()=>E0(`clochePort`)},{nom:`B · cloche fabriquée, 2 coups`,jouer:()=>{let t=e();nv(t,262,.09),nv(t+1.6,262,.075)}},{nom:`C · gong enregistré, ralenti`,jouer:()=>{let t=e();tv(`gong`,t,.5,.55),tv(`gong`,t+1.8,.4,.55)}}]},{titre:`Une fusée du feu d’artifice`,note:`Départ, montée, éclat (record battu ou 3 étoiles).`,versions:[{nom:`A · aujourd’hui`,jouer:()=>{E0(`fusee`),window.setTimeout(()=>E0(`petard`),1e3)}},{nom:`B · petit sifflement + éclat enregistré`,jouer:()=>iv(e())},{nom:`C · sans sifflement, éclat + crépitement`,jouer:()=>av(e())}]},{titre:`Tout le feu d’artifice`,note:`Huit fusées, comme au-dessus de la crique.`,versions:[{nom:`B`,jouer:()=>ov(iv)},{nom:`C`,jouer:()=>ov(av)}]},{titre:`Mouettes`,note:`Partout par beau temps, plus nombreuses près de la crique.`,versions:[{nom:`A · aujourd’hui`,jouer:()=>E0(`mouette`)},{nom:`B · enregistrées`,jouer:()=>tv(`mouette-${1+Math.floor(Math.random()*7)}`,e(),.45)},{nom:`C · enregistrées, au loin`,jouer:()=>tv(`mouette-${1+Math.floor(Math.random()*7)}`,e(),.2,.97)}]},{titre:`Fanfare de l’arrivée`,note:`Quand on franchit la ligne.`,versions:[{nom:`A · aujourd’hui`,jouer:()=>E0(`arrivee`)},{nom:`B · jouée par les instruments de la musique`,jouer:()=>{let t=e();[62,66,69,74].forEach((e,n)=>W0(p0,`violin`,e,t+n*.13,.2,.55));for(let e of[66,69,74])W0(p0,`accordion`,e,t+.55,1.1,.35,.6);W0(p0,`flute`,78,t+.55,1.1,.5,.6),W0(p0,`acoustic_bass`,38,t+.55,1.1,.7,.5)}}]},{titre:`Étoiles (trois)`,note:`Une note par étoile gagnée, qui monte.`,versions:[{nom:`A · aujourd’hui`,jouer:()=>[0,1,2].forEach(e=>window.setTimeout(()=>E0(`etoile`,1,e),e*220))},{nom:`B · clochette enregistrée`,jouer:()=>{let t=e();[0,1,2].forEach(e=>tv(`clochette`,t+e*.22,.4,.5*2**(4*e/12)))}},{nom:`C · glockenspiel fabriqué`,jouer:()=>{let t=e();[0,1,2].forEach(e=>rv(t+e*.22,D0(81+4*e),.09))}}]}]}]}function cv(){return!!f0}function lv(e){let t=e.parcours.ambiance??`beau`;if(t!==`beau`)return t;let n=typeof location<`u`?new URLSearchParams(location.search).get(`heure`):null;return n===`aube`||n===`couchant`||n===`nuit`?n:n===`jour`?`beau`:e.heure??`beau`}function uv(e){return Pd[e.bateau??`classique`]}function dv(e,t,n,r){let i=[...r].sort((e,t)=>e.x-t.x),a=[],o=t,s=(t,n)=>{let r=n-t;if(r<=0)return;if(r<28){a.push({x:(t+n)/2,z:e,rayon:r/2,palmiers:1});return}let i=Math.max(2,Math.ceil((r-28)/22)+1);for(let n=0;n<i;n++){let o=t+14+(r-28)*n/(i-1);a.push({x:o,z:e,rayon:14,palmiers:1+Math.abs(Math.round(o*7+e))%3})}};for(let e of i)s(o,e.x-e.largeur/2),o=e.x+e.largeur/2;return s(o,n),a}var fv={id:`port`,nom:`Le port`,description:`Rentre au repaire avec ton butin ! Fais le tour des îles, ou ose le passage étroit entre les deux îles jumelles.`,etoiles:{deux:41,trois:37.4},parcours:{depart:{x:0,z:0,cap:.2},arrivee:{x:0,z:-390,rayon:14},iles:[{x:-24,z:-190,rayon:18,palmiers:3},{x:24,z:-190,rayon:18,palmiers:3},{x:12,z:-300,rayon:16,palmiers:2},{x:-40,z:-85,rayon:14,palmiers:2},{x:-135,z:-190,rayon:30,palmiers:5},{x:150,z:-90,rayon:24,palmiers:3},{x:165,z:-320,rayon:34,palmiers:5},{x:-150,z:-380,rayon:28,palmiers:4},{x:60,z:90,rayon:26,palmiers:3},{x:-90,z:60,rayon:22,palmiers:2}],rochers:[{x:60,z:-190,rayon:3},{x:22,z:-60,rayon:3},{x:-62,z:-300,rayon:3.5},{x:95,z:-250,rayon:4}]}},pv={id:`archipel`,nom:`L’archipel`,description:`Chaque rangée d’îles a deux passages : un étroit, juste sur ta route, et un large, un peu à l’écart. Lequel vas-tu choisir ?`,etoiles:{deux:41,trois:37.7},parcours:{depart:{x:0,z:0,cap:0},arrivee:{x:-50,z:-470,rayon:14},iles:[...dv(-95,-210,170,[{x:2,largeur:13},{x:-34,largeur:30}]),...dv(-195,-210,170,[{x:-33,largeur:13},{x:3,largeur:30}]),...dv(-295,-210,170,[{x:-19,largeur:13},{x:-55,largeur:30}]),...dv(-390,-210,170,[{x:-53,largeur:13},{x:-17,largeur:30}]),{x:60,z:80,rayon:26,palmiers:3},{x:-90,z:50,rayon:22,palmiers:2}],rochers:[{x:18,z:-45,rayon:3},{x:30,z:-245,rayon:3},{x:-80,z:-345,rayon:3.5}]}};function mv(e,t,n,r,i){let a=[];for(let o=t;o<=n;o+=24)r.some(e=>Math.abs(o-e)<i/2+14)||a.push({x:o,z:e,rayon:14,palmiers:1+Math.abs(Math.round(o+e))%3});return a}function hv(e,t,n){let r=[];for(let i=0;i<e.length-1;i++){let a=e[i],o=e[i+1];r.push({x:(a.x+o.x)/2,z:(a.z+o.z)/2,longueur:Math.hypot(o.x-a.x,o.z-a.z)+50,largeur:t,angle:Math.atan2(-(o.x-a.x),-(o.z-a.z)),force:n})}return r}function gv(e,t,n,r=12){let i=[],a=Math.ceil((t-n)/(r*1.6));for(let o=0;o<=a;o++){let s=t-(t-n)*o/a;i.push({x:e+Math.sin(o*1.7)*3,z:s,rayon:r,palmiers:o*7%3})}return i}function _v(e,t,n,r,i){let a=[];for(let o=t;o>=n;o-=6)r.some(e=>Math.abs(o-e)<i/2+3)||a.push({x:e+Math.sin(o*.37)*1.5,z:o,rayon:3.5});return a}var K=0,vv=-Math.PI/2,yv=Math.PI,bv=Math.PI/2,xv={id:`courants`,nom:`Les courants`,description:`L’eau turquoise, c’est un courant : il pousse ton bateau. Le grand courant de gauche va très vite, mais il faut faire un détour pour l’attraper.`,etoiles:{deux:41,trois:37.5},parcours:{depart:{x:0,z:0,cap:K},arrivee:{x:0,z:-460,rayon:14},courants:[{x:-62,z:-245,longueur:330,largeur:40,angle:K,force:2.5,courbure:.44},{x:20,z:-185,longueur:160,largeur:50,angle:vv,force:7,courbure:-.5}],iles:[{x:6,z:-330,rayon:20,palmiers:3},{x:-115,z:-250,rayon:26,palmiers:4},{x:135,z:-220,rayon:30,palmiers:4},{x:-140,z:-40,rayon:24,palmiers:3},{x:60,z:80,rayon:26,palmiers:3}],rochers:[{x:75,z:-175,rayon:4},{x:92,z:-200,rayon:3.5},{x:50,z:-110,rayon:3},{x:-30,z:-420,rayon:3}]}},Sv={id:`vent`,nom:`Le vent`,description:`Avec le vent dans le dos ou sur le côté, tu fonces. Face au vent, tu avances à peine ! Regarde bien le drapeau.`,etoiles:{deux:50,trois:46},parcours:{depart:{x:0,z:0,cap:K},arrivee:{x:220,z:-330,rayon:14},vent:{angle:vv,force:1},courants:[{x:105,z:-178,longueur:200,largeur:44,angle:vv,force:4.5,courbure:.5}],iles:[...dv(-120,-100,260,[{x:40,largeur:20},{x:150,largeur:24}]),...dv(-235,20,300,[{x:75,largeur:22},{x:170,largeur:20}]),{x:330,z:-200,rayon:30,palmiers:4},{x:-60,z:70,rayon:24,palmiers:3}],rochers:[{x:100,z:-180,rayon:4},{x:150,z:-290,rayon:3.5},{x:20,z:-60,rayon:3}]}},Cv={id:`bouees`,nom:`Les bouées`,description:`Passe les bouées dans l’ordre, en slalom, puis file jusqu’au repaire.`,etoiles:{deux:52.5,trois:48.2},parcours:{depart:{x:0,z:0,cap:K},arrivee:{x:0,z:-430,rayon:14},vent:{angle:K,force:.4},courants:[{x:0,z:-205,longueur:260,largeur:36,angle:bv,force:6,courbure:.5}],bouees:[{x:-35,z:-85,rayon:9},{x:35,z:-165,rayon:9},{x:-35,z:-245,rayon:9},{x:35,z:-325,rayon:9}],iles:[{x:-2,z:-203,rayon:10,palmiers:1},{x:-110,z:-170,rayon:28,palmiers:4},{x:115,z:-250,rayon:28,palmiers:4},{x:-100,z:-380,rayon:24,palmiers:3},{x:60,z:80,rayon:26,palmiers:3}],rochers:[{x:0,z:-285,rayon:6},{x:-62,z:-95,rayon:3.5},{x:62,z:-175,rayon:3.5},{x:-62,z:-255,rayon:3.5},{x:62,z:-335,rayon:3.5}]}},wv={id:`tempete`,nom:`La tempête`,description:`Le vent tourne, les courants poussent, les vagues secouent, et il y a des bouées : tout à la fois !`,etoiles:{deux:51,trois:46.9},parcours:{depart:{x:0,z:0,cap:K},arrivee:{x:0,z:-500,rayon:14},vent:{angle:bv,force:.8,variation:{amplitude:.7,periode:36}},houle:1,ambiance:`tempete`,courants:[{x:0,z:-185,longueur:300,largeur:56,angle:bv,force:8,courbure:.48},{x:0,z:-320,longueur:300,largeur:56,angle:vv,force:8,courbure:-.48}],bouees:[{x:45,z:-110,rayon:10},{x:-45,z:-255,rayon:10},{x:40,z:-400,rayon:10}],iles:[{x:0,z:-182,rayon:10,palmiers:1},{x:-40,z:-120,rayon:18,palmiers:1},{x:45,z:-255,rayon:20,palmiers:2},{x:-40,z:-410,rayon:18,palmiers:1},{x:140,z:-300,rayon:30,palmiers:2},{x:-150,z:-220,rayon:30,palmiers:2}],rochers:[{x:85,z:-170,rayon:4},{x:-85,z:-330,rayon:4},{x:-2,z:-328,rayon:6},{x:28,z:-455,rayon:3.5},{x:0,z:-60,rayon:3}]}},Tv=[{x:0,z:20},{x:-50,z:-150},{x:45,z:-310},{x:-25,z:-460},{x:0,z:-560}],Ev=[{x:-50,z:-150},{x:-58,z:-300},{x:-25,z:-460}],Dv={id:`toboggan`,nom:`Le toboggan`,description:`Un long courant serpente jusqu’au repaire. Au milieu, il se sépare en deux : le grand virage rapide, ou le raccourci plus lent ?`,etoiles:{deux:52.5,trois:48.2},parcours:{depart:{x:0,z:0,cap:K},arrivee:{x:50,z:-580,rayon:14},courants:[...hv(Tv,48,10),...hv(Ev,36,7)],iles:[{x:30,z:-150,rayon:20,palmiers:3},{x:-5,z:-300,rayon:20,palmiers:3},{x:40,z:-455,rayon:18,palmiers:2},{x:-120,z:-170,rayon:26,palmiers:4},{x:120,z:-320,rayon:28,palmiers:4},{x:-100,z:-470,rayon:24,palmiers:3},{x:60,z:80,rayon:26,palmiers:3}],rochers:[{x:70,z:-230,rayon:3.5},{x:-95,z:-330,rayon:3.5},{x:50,z:-40,rayon:3}]}},Ov={id:`goulet`,bonus:`vent`,nom:`Le goulet`,description:`Le vent souffle de face : avance en zigzag. Chaque mur d’îles a un passage étroit et un autre, plus large, sur le côté.`,etoiles:{deux:54,trois:49.6},parcours:{depart:{x:0,z:0,cap:K},arrivee:{x:0,z:-270,rayon:14},vent:{angle:yv,force:1},courants:[{x:10,z:-138,longueur:300,largeur:40,angle:bv,force:6,courbure:-.48}],iles:[...dv(-90,-170,170,[{x:-20,largeur:30},{x:75,largeur:30}]),...dv(-185,-170,170,[{x:40,largeur:30},{x:-60,largeur:30}]),{x:-140,z:-260,rayon:26,palmiers:3},{x:150,z:-280,rayon:26,palmiers:3},{x:60,z:80,rayon:26,palmiers:3}],rochers:[{x:-31,z:-90,rayon:4},{x:-9,z:-90,rayon:4},{x:29,z:-185,rayon:4},{x:51,z:-185,rayon:4},{x:80,z:-45,rayon:3.5},{x:-75,z:-140,rayon:3.5}]}},kv={id:`slalom`,nom:`Le grand slalom`,description:`Vent dans le dos et courant avec toi : enchaîne les bouées sans freiner !`,etoiles:{deux:52.5,trois:48.2},parcours:{depart:{x:0,z:0,cap:K},arrivee:{x:0,z:-600,rayon:14},vent:{angle:K,force:1},courants:[{x:0,z:-300,longueur:560,largeur:70,angle:K,force:4,courbure:-.26}],bouees:[{x:-24,z:-90,rayon:10},{x:24,z:-170,rayon:10},{x:-24,z:-250,rayon:10},{x:24,z:-330,rayon:10},{x:-24,z:-410,rayon:10},{x:24,z:-490,rayon:10}],iles:[{x:-120,z:-200,rayon:30,palmiers:5},{x:125,z:-330,rayon:30,palmiers:5},{x:-115,z:-470,rayon:26,palmiers:4},{x:120,z:-110,rayon:24,palmiers:3},{x:60,z:80,rayon:26,palmiers:3}],rochers:[{x:2,z:-289,rayon:8},{x:0,z:-370,rayon:8}]}},Av={id:`labyrinthe`,bonus:`slalom`,nom:`Le labyrinthe`,description:`Un champ de rochers et plein de chemins. Un seul cache un courant rapide : sauras-tu le trouver ?`,etoiles:{deux:52,trois:47.8},parcours:{depart:{x:0,z:0,cap:K},arrivee:{x:-20,z:-540,rayon:14},vent:{angle:bv,force:.6},courants:[{x:-80,z:-280,longueur:330,largeur:40,angle:K,force:3.5,courbure:.34}],iles:[...mv(-130,-180,180,[-85,0,95],26),...mv(-280,-180,180,[-80,30],26),...mv(-420,-180,180,[-80,10],26)],rochers:[{x:30,z:-205,rayon:4},{x:95,z:-215,rayon:3.5},{x:5,z:-350,rayon:4},{x:75,z:-365,rayon:3.5},{x:-40,z:-470,rayon:3.5},{x:45,z:-60,rayon:3}]}},jv={id:`vent-tournant`,nom:`Le vent qui tourne`,description:`Le vent change de direction pendant la course : surveille le drapeau et change de route au bon moment.`,etoiles:{deux:51.5,trois:47.3},parcours:{depart:{x:0,z:0,cap:K},arrivee:{x:0,z:-470,rayon:14},vent:{angle:vv,force:.8,variation:{amplitude:1,periode:24}},courants:[{x:50,z:-270,longueur:200,largeur:40,angle:K,force:3.5,courbure:.5}],iles:[{x:5,z:-200,rayon:20,palmiers:3},{x:-110,z:-200,rayon:28,palmiers:4},{x:130,z:-330,rayon:30,palmiers:4},{x:-90,z:-420,rayon:22,palmiers:3},{x:110,z:-90,rayon:22,palmiers:3},{x:60,z:80,rayon:26,palmiers:3}],rochers:[{x:-20,z:-185,rayon:3.5},{x:12,z:-330,rayon:9},{x:-70,z:-60,rayon:3}]}},Mv={id:`houle`,nom:`La houle`,description:`Les grosses vagues poussent ton bateau de côté : corrige ta route sans arrêt.`,etoiles:{deux:53,trois:48.4},parcours:{depart:{x:0,z:0,cap:K},arrivee:{x:48,z:-516,rayon:14},vent:{angle:bv,force:.6,variation:{amplitude:.6,periode:30}},houle:.6,ambiance:`gris`,courants:[{x:0,z:-300,longueur:280,largeur:40,angle:vv,force:6,courbure:.5}],iles:[{x:5,z:-150,rayon:18,palmiers:2},{x:45,z:-240,rayon:16,palmiers:2},{x:-130,z:-330,rayon:28,palmiers:3},{x:140,z:-200,rayon:28,palmiers:3},{x:60,z:80,rayon:26,palmiers:3}],rochers:[{x:80,z:-140,rayon:3.5},{x:-80,z:-260,rayon:3.5},{x:3,z:-318,rayon:8},{x:15,z:-440,rayon:3}]}},Nv={id:`corail`,bonus:`slalom`,nom:`Le lagon`,description:`Dans le lagon, un courant t’aide, mais il faut slalomer entre les coraux. Au large, la mer est libre.`,etoiles:{deux:52.5,trois:48},parcours:{depart:{x:0,z:200,cap:K},arrivee:{x:46,z:-536,rayon:14},vent:{angle:vv,force:.6},courants:[{x:5,z:-150,longueur:640,largeur:44,angle:K,force:.8,courbure:.23},{x:78,z:-145,longueur:440,largeur:40,angle:K,force:4}],iles:[...gv(-50,160,-460),{x:140,z:-150,rayon:30,palmiers:4},{x:60,z:260,rayon:24,palmiers:3}],rochers:[..._v(42,160,-460,[70,-150,-360],16),{x:-2,z:60,rayon:4},{x:18,z:-20,rayon:4},{x:-12,z:-100,rayon:4},{x:14,z:-190,rayon:4},{x:-6,z:-270,rayon:4},{x:16,z:-350,rayon:4},{x:-4,z:-420,rayon:4}]}},Pv={id:`caps`,bonus:`vent-tournant`,nom:`Les deux caps`,description:`Une grande île barre la route. À l’ouest, un courant longe la côte ; à l’est, un détroit tout juste assez large.`,etoiles:{deux:52.5,trois:48},parcours:{depart:{x:0,z:200,cap:K},arrivee:{x:0,z:-500,rayon:14},vent:{angle:K,force:.7,variation:{amplitude:.5,periode:30}},courants:[{x:-85,z:-150,longueur:300,largeur:36,angle:K,force:1.2,courbure:.48},{x:145,z:-140,longueur:380,largeur:44,angle:K,force:6.5,courbure:.35}],iles:[{x:12,z:-150,rayon:60,palmiers:9},{x:113,z:-150,rayon:25,palmiers:3},{x:-170,z:-150,rayon:40,palmiers:5},{x:-60,z:120,rayon:18,palmiers:2},{x:70,z:-400,rayon:22,palmiers:3},{x:-70,z:-400,rayon:22,palmiers:3}],rochers:[{x:80,z:-120,rayon:3},{x:-105,z:-60,rayon:3.5},{x:0,z:-330,rayon:4}]}},Fv={id:`estuaire`,bonus:`houle`,nom:`L’estuaire`,description:`Au milieu, le fleuve descend et te freine. Le long des rives, l’eau remonte… mais attention aux rochers !`,etoiles:{deux:52.5,trois:48.2},parcours:{depart:{x:0,z:200,cap:K},arrivee:{x:46,z:-536,rayon:14},vent:{angle:K,force:1},houle:.3,courants:[{x:0,z:-150,longueur:680,largeur:80,angle:yv,force:2,courbure:.21},{x:-62,z:-150,longueur:560,largeur:26,angle:K,force:2,courbure:.26},{x:62,z:-150,longueur:560,largeur:26,angle:K,force:1.2,courbure:-.26}],iles:[...gv(-92,150,-430),...gv(92,150,-430)],rochers:[{x:2,z:-57,rayon:6},{x:-66,z:60,rayon:3},{x:-56,z:-10,rayon:3},{x:-68,z:-80,rayon:3},{x:-58,z:-150,rayon:3},{x:-66,z:-220,rayon:3},{x:-56,z:-290,rayon:3},{x:-66,z:-360,rayon:3},{x:60,z:20,rayon:6},{x:66,z:-130,rayon:6},{x:58,z:-280,rayon:6}]}},Iv={id:`passes`,bonus:`tempete`,nom:`Les trois passes`,description:`Un récif barre la mer. Il a trois passes : la large, l’étroite qui serpente, et celle du courant, tout à l’est.`,etoiles:{deux:48.5,trois:44.7},parcours:{depart:{x:0,z:200,cap:K},arrivee:{x:0,z:-500,rayon:14},vent:{angle:vv,force:.8,variation:{amplitude:.8,periode:28}},houle:.4,ambiance:`gris`,courants:[{x:115,z:-150,longueur:300,largeur:32,angle:K,force:3.5}],iles:[...dv(-110,-230,260,[{x:-75,largeur:32},{x:15,largeur:14},{x:115,largeur:26}]),...dv(-190,-230,260,[{x:-75,largeur:32},{x:-12,largeur:14},{x:115,largeur:26}])],rochers:[{x:30,z:60,rayon:3.5},{x:-40,z:-330,rayon:3.5},{x:50,z:-400,rayon:3.5}]}},Lv={id:`chenaux`,bonus:`bouees`,nom:`Les chenaux`,description:`Deux rangées d’îles et trois chenaux : celui du milieu est le plus court, mais plein de rochers ; celui de gauche a un courant.`,etoiles:{deux:52.5,trois:47.9},parcours:{depart:{x:0,z:200,cap:K},arrivee:{x:0,z:-480,rayon:14},vent:{angle:vv,force:.7},courants:[{x:-72,z:-140,longueur:460,largeur:36,angle:K,force:3,courbure:-.31},{x:0,z:-420,longueur:200,largeur:70,angle:bv,force:6}],iles:[...gv(-36,90,-370,10),...gv(36,90,-370,10),{x:150,z:-100,rayon:30,palmiers:4}],rochers:[{x:-4,z:50,rayon:4},{x:4,z:-20,rayon:4},{x:-4,z:-90,rayon:4},{x:4,z:-160,rayon:4},{x:-4,z:-230,rayon:4},{x:4,z:-300,rayon:4},{x:120,z:-300,rayon:3.5}]}},Rv={id:`tourbillon`,bonus:`vent-tournant`,nom:`Le tourbillon`,description:`Autour de l’île, l’eau tourne en rond : d’un côté elle t’emporte, de l’autre elle te freine. Le chemin le plus court est-il le plus rapide ?`,etoiles:{deux:52,trois:47.8},parcours:{depart:{x:0,z:200,cap:K},arrivee:{x:0,z:-480,rayon:14},vent:{angle:K,force:.6,variation:{amplitude:.6,periode:26}},courants:[{x:-100,z:-140,longueur:220,largeur:36,angle:K,force:4,courbure:-.5},{x:46,z:-140,longueur:220,largeur:30,angle:yv,force:2.5,courbure:-.5}],iles:[{x:-28,z:-140,rayon:50,palmiers:8},{x:130,z:-160,rayon:30,palmiers:4},{x:-40,z:-360,rayon:16,palmiers:2},{x:45,z:-380,rayon:14,palmiers:2}],rochers:[{x:30,z:40,rayon:3.5},{x:0,z:-330,rayon:4},{x:-120,z:-30,rayon:3.5}]}},zv={id:`louvoyage`,bonus:`vent`,nom:`Le grand louvoyage`,description:`Le vent souffle de face pendant toute la traversée. Zigzague entre les îles : à toi de choisir de quel côté !`,etoiles:{deux:53.5,trois:49.2},parcours:{depart:{x:0,z:150,cap:K},arrivee:{x:-50,z:-130,rayon:14},vent:{angle:yv,force:1},courants:[{x:95,z:-40,longueur:260,largeur:30,angle:K,force:1,courbure:-.5}],iles:[{x:-45,z:60,rayon:18,palmiers:2},{x:40,z:10,rayon:20,palmiers:3},{x:-25,z:-70,rayon:16,palmiers:2},{x:60,z:-110,rayon:16,palmiers:2},{x:-85,z:-40,rayon:22,palmiers:3},{x:150,z:0,rayon:28,palmiers:4},{x:-150,z:-120,rayon:28,palmiers:4}],rochers:[{x:100,z:60,rayon:3.5},{x:-50,z:-110,rayon:3.5}]}},Bv={id:`essai-vivant`,nom:`Course vivante (essai)`,description:`Touche l’écran juste après « Partez ! » pour border les voiles : coup de vent ! Face au vent, vire de bord franchement (barre à fond) : virement parfait, nouveau coup de vent.`,etoiles:{deux:53.5,trois:49.2},parcours:{...zv.parcours,fun:!0}};function Vv(e,t,n,r){let i=[];for(let{z:a,trou:o}of e)for(let e=t;e<=n;e+=7)Math.abs(e-o)<r/2+3||i.push({x:e,z:a+Math.sin(e*.7)*1.2,rayon:3});return i}var Hv={id:`cotre`,nom:`Le petit cotre`,description:`Voici l’éclaireur ! Il tourne sur place et repart aussitôt. Le jardin de rochers est fait pour lui… à moins que le grand courant soit plus rapide ?`,etoiles:{deux:50,trois:45.8},bateau:`eclaireur`,chapitre:2,parcours:{depart:{x:0,z:370,cap:K},arrivee:{x:0,z:-370,rayon:14},vent:{angle:vv,force:.8},houle:.3,courants:[{x:-100,z:0,longueur:420,largeur:34,angle:K,force:2}],iles:[{x:-175,z:40,rayon:40,palmiers:6},{x:175,z:-40,rayon:40,palmiers:6},{x:120,z:170,rayon:24,palmiers:3},{x:-120,z:-200,rayon:20,palmiers:2},{x:110,z:-230,rayon:22,palmiers:3}],rochers:Vv([{z:130,trou:-24},{z:70,trou:22},{z:10,trou:-20},{z:-50,trou:24},{z:-110,trou:-22}],-72,72,15)}},Uv={id:`bancs`,nom:`Les bancs de sable`,description:`Sous l’eau claire se cachent des bancs de sable. L’éclaireur passe dessus en ralentissant à peine. Ou bien prends le chenal profond et son courant !`,etoiles:{deux:50,trois:45.9},bateau:`eclaireur`,chapitre:2,parcours:{depart:{x:0,z:370,cap:K},arrivee:{x:45,z:-370,rayon:14},vent:{angle:bv,force:.8},houle:.3,courants:hv([{x:100,z:280},{x:120,z:120},{x:85,z:-40},{x:115,z:-190},{x:50,z:-300}],34,1.2),hautsFonds:[{x:-15,z:190,rayon:42},{x:25,z:110,rayon:46},{x:-20,z:25,rayon:48},{x:20,z:-60,rayon:46},{x:-10,z:-150,rayon:44},{x:-95,z:60,rayon:36},{x:-100,z:-100,rayon:34}],iles:[{x:12,z:150,rayon:9,palmiers:1},{x:-18,z:65,rayon:10,palmiers:1},{x:15,z:-15,rayon:9,palmiers:1},{x:-12,z:-105,rayon:10,palmiers:1},{x:175,z:200,rayon:34,palmiers:4},{x:185,z:-60,rayon:40,palmiers:5},{x:55,z:230,rayon:14,palmiers:2},{x:150,z:40,rayon:18,palmiers:2},{x:60,z:-130,rayon:16,palmiers:2},{x:-170,z:-20,rayon:40,palmiers:5}],rochers:[{x:70,z:80,rayon:3.5},{x:140,z:-260,rayon:3.5},{x:-60,z:-230,rayon:3.5}]}},Wv=[[260,8],[130,15.8],[0,23.3],[-130,30.6]].map(([e,t])=>({x:60+10*t,z:e,rayon:40,vx:-10,vz:0,periode:90,bonus:.25})),Gv={id:`risees`,nom:`Les risées`,description:`Les taches sombres sur l’eau sont des rafales de vent : dedans, tu files ! Elles traversent le chenal de l’est… qui est plus long.`,etoiles:{deux:52.5,trois:48.1},bateau:`eclaireur`,chapitre:2,parcours:{depart:{x:0,z:370,cap:K},arrivee:{x:0,z:-370,rayon:14},vent:{angle:bv,force:.8},houle:.3,courants:[{x:-70,z:-60,longueur:260,largeur:28,angle:yv,force:2,courbure:.5}],risees:Wv,iles:[...gv(0,210,45,16),...gv(0,-45,-200,16),{x:140,z:60,rayon:40,palmiers:5},{x:95,z:-60,rayon:14,palmiers:2},{x:-150,z:-20,rayon:44,palmiers:6},{x:130,z:-240,rayon:26,palmiers:3}],rochers:[{x:-40,z:120,rayon:3.5},{x:-45,z:-150,rayon:3.5},{x:60,z:240,rayon:3.5}]}},Kv={id:`brume`,nom:`La brume`,description:`Tout est blanc ! Pendant le survol du début, retiens bien les passages. Heureusement, l’éclaireur voit plus loin que les autres.`,etoiles:{deux:50,trois:46},bateau:`eclaireur`,chapitre:2,parcours:{depart:{x:0,z:370,cap:K},arrivee:{x:0,z:-370,rayon:14},ambiance:`brume`,vent:{angle:vv,force:.7},houle:.3,courants:[{x:115,z:0,longueur:460,largeur:30,angle:K,force:4.7,courbure:.24}],iles:[...dv(190,-170,170,[{x:-22,largeur:15},{x:80,largeur:32}]),...dv(70,-170,170,[{x:18,largeur:15},{x:-100,largeur:32},{x:115,largeur:32}]),...dv(-50,-170,170,[{x:-18,largeur:15},{x:115,largeur:32}]),...dv(-170,-170,170,[{x:20,largeur:15},{x:-90,largeur:32},{x:115,largeur:32}])],rochers:[{x:-20,z:130,rayon:3.5},{x:50,z:10,rayon:3.5},{x:-10,z:-110,rayon:3.5},{x:60,z:-250,rayon:3.5}]}},qv={id:`remontee`,nom:`La remontée`,description:`Vent de face, bancs de sable, rafales et courant : personne ne remonte le vent mieux que l’éclaireur. Montre-le !`,etoiles:{deux:51.5,trois:47.4},bateau:`eclaireur`,chapitre:2,parcours:{depart:{x:0,z:230,cap:K},arrivee:{x:45,z:-190,rayon:14},vent:{angle:yv,force:.9},houle:.3,courants:[{x:-115,z:0,longueur:440,largeur:34,angle:K,force:2.6,courbure:-.25}],hautsFonds:[{x:10,z:110,rayon:34},{x:-15,z:20,rayon:38},{x:20,z:-70,rayon:36}],risees:[{x:105,z:-260,rayon:38,vx:0,vz:10,periode:90,bonus:.25},{x:100,z:-430,rayon:38,vx:0,vz:10,periode:90,bonus:.25},{x:95,z:-600,rayon:38,vx:0,vz:10,periode:90,bonus:.25}],iles:[{x:75,z:40,rayon:20,palmiers:3},{x:-70,z:-60,rayon:18,palmiers:2},{x:175,z:-60,rayon:40,palmiers:5},{x:-190,z:20,rayon:40,palmiers:5},{x:-60,z:150,rayon:16,palmiers:2}],rochers:[{x:40,z:-140,rayon:3.5},{x:-40,z:70,rayon:3.5},{x:100,z:140,rayon:3.5}]}},Jv={id:`galion`,nom:`Le galion`,description:`Voici le galion ! Il est long à lancer et long à tourner, mais vent arrière, rien ne l’arrête. Prends tes virages bien larges !`,etoiles:{deux:54.5,trois:49.9},bateau:`galion`,chapitre:3,parcours:{depart:{x:0,z:460,cap:K},arrivee:{x:0,z:-460,rayon:16},vent:{angle:K,force:.8},houle:.3,courants:[{x:150,z:0,longueur:500,largeur:40,angle:K,force:3,courbure:.29}],iles:[{x:-40,z:260,rayon:60,palmiers:7},{x:70,z:20,rayon:70,palmiers:8},{x:-50,z:-230,rayon:60,palmiers:7},{x:-38,z:88,rayon:32,palmiers:4},{x:-215,z:0,rayon:50,palmiers:6},{x:220,z:-260,rayon:46,palmiers:5},{x:220,z:260,rayon:40,palmiers:5}],rochers:[{x:60,z:300,rayon:4},{x:40,z:-330,rayon:4},{x:-140,z:150,rayon:4}]}},Yv={id:`raz`,nom:`Le raz`,description:`Des courants terribles barrent la mer. Un petit bateau serait emporté ; le galion, lui, les traverse en dérivant à peine.`,etoiles:{deux:53,trois:48.5},bateau:`galion`,chapitre:3,parcours:{depart:{x:0,z:440,cap:K},arrivee:{x:0,z:-440,rayon:16},vent:{angle:K,force:.7,variation:{amplitude:.5,periode:30}},houle:.4,courants:[{x:0,z:230,longueur:300,largeur:70,angle:vv,force:10,courbure:-.48},{x:0,z:0,longueur:300,largeur:70,angle:bv,force:10},{x:0,z:-230,longueur:300,largeur:70,angle:vv,force:10,courbure:.48},{x:185,z:0,longueur:640,largeur:40,angle:K,force:9,courbure:-.22},{x:-185,z:0,longueur:640,largeur:40,angle:K,force:9,courbure:.23}],iles:[{x:-12,z:115,rayon:50,palmiers:5},{x:16,z:-115,rayon:50,palmiers:5},{x:30,z:232,rayon:7,palmiers:0},{x:-30,z:2,rayon:7,palmiers:0},{x:30,z:-228,rayon:7,palmiers:0},{x:70,z:330,rayon:26,palmiers:3},{x:-70,z:-330,rayon:26,palmiers:3},{x:-255,z:0,rayon:46,palmiers:6},{x:255,z:0,rayon:46,palmiers:6}],rochers:[{x:95,z:232,rayon:4.5},{x:-95,z:2,rayon:4.5},{x:95,z:-228,rayon:4.5},{x:120,z:240,rayon:4.5},{x:-120,z:-6,rayon:4.5},{x:120,z:-236,rayon:4.5}]}},Xv={id:`chenal`,nom:`Le chenal`,description:`Le galion est trop lourd pour les bancs de sable : il s’y échoue ! Le chenal du milieu serpente ; celui du bord est plus long, mais plus large.`,etoiles:{deux:54,trois:49.6},bateau:`galion`,chapitre:3,parcours:{depart:{x:0,z:440,cap:K},arrivee:{x:0,z:-440,rayon:16},vent:{angle:K,force:.8},houle:.3,courants:[{x:-150,z:0,longueur:560,largeur:40,angle:K,force:2.5,courbure:.26}],hautsFonds:[...[300,207,114,21,-72,-165,-258].map((e,t)=>({x:t%2?42:-42,z:e,rayon:50})),{x:175,z:150,rayon:40},{x:180,z:-80,rayon:40}],iles:[{x:-255,z:150,rayon:50,palmiers:6},{x:-255,z:-180,rayon:50,palmiers:6},{x:290,z:30,rayon:50,palmiers:6}],rochers:[{x:10,z:330,rayon:4},{x:0,z:-340,rayon:4}]}},Zv={id:`chaine`,nom:`La chaîne du port`,description:`Les chaînes du port montent et descendent. Arrive au bon moment, car le galion ne s’arrête pas d’un coup ! Sinon, fais le tour.`,etoiles:{deux:52,trois:47.6},bateau:`galion`,chapitre:3,parcours:{depart:{x:0,z:440,cap:-.15},arrivee:{x:0,z:-440,rayon:16},vent:{angle:K,force:.8},houle:.3,courants:[{x:185,z:0,longueur:500,largeur:40,angle:K,force:4,courbure:.29}],portes:[{x:0,z:150,longueur:40,angle:bv,cycle:{periode:16,ouverte:7,phase:15}},{x:0,z:-170,longueur:40,angle:bv,cycle:{periode:16,ouverte:7,phase:0}}],iles:[...dv(150,-230,140,[{x:0,largeur:40},{x:-118,largeur:40}]),...dv(-170,-230,140,[{x:0,largeur:40},{x:-118,largeur:40}]),{x:300,z:0,rayon:60,palmiers:6},{x:90,z:0,rayon:30,palmiers:4},{x:-100,z:20,rayon:26,palmiers:3}],rochers:[{x:40,z:320,rayon:4},{x:-40,z:-320,rayon:4}]}},Qv={id:`traversee`,nom:`La grande traversée`,description:`Tout ce que le galion a appris : le vent arrière, le raz, le chenal et les chaînes. En route pour le grand large !`,etoiles:{deux:56,trois:51.5},bateau:`galion`,chapitre:3,parcours:{depart:{x:0,z:470,cap:K},arrivee:{x:-50,z:-508,rayon:16},ambiance:`gris`,vent:{angle:K,force:.9,variation:{amplitude:.45,periode:28}},houle:.5,courants:[{x:0,z:250,longueur:460,largeur:56,angle:bv,force:7.5,courbure:.31},{x:125,z:-110,longueur:360,largeur:36,angle:K,force:6}],hautsFonds:[{x:-70,z:60,rayon:50},{x:75,z:-20,rayon:50},{x:-60,z:-110,rayon:46}],portes:[{x:10,z:-260,longueur:40,angle:bv,cycle:{periode:14,ouverte:7,phase:5.8}}],iles:[{x:-70,z:370,rayon:30,palmiers:4},...dv(-260,-230,230,[{x:10,largeur:40},{x:150,largeur:34}]),{x:-230,z:60,rayon:46,palmiers:5},{x:250,z:-40,rayon:46,palmiers:5}],rochers:[{x:-100,z:262,rayon:4.5},{x:-125,z:245,rayon:4.5},{x:150,z:150,rayon:4},{x:-10,z:-380,rayon:4}]}};function $v(e,t,n,r){let i=[];for(let a of[-1,1])for(let o=t+a*(n/2+r);Math.abs(o)<200;o+=a*r*1.1)i.push({x:o,z:e+6*Math.sin(o*.045),rayon:r});return i}var ey={id:`dunes`,nom:`Les dunes`,description:`Des dunes de sable sous l’eau barrent la mer, chacune avec un seul passage profond. Tu files tout droit sur le sable, ou tu zigzagues d’un passage à l’autre ?`,etoiles:{deux:53,trois:48.6},bateau:`eclaireur`,chapitre:2,bonus:`bancs`,parcours:{depart:{x:0,z:340,cap:K},arrivee:{x:-45,z:-340,rayon:14},vent:{angle:vv,force:.8,variation:{amplitude:.5,periode:26}},houle:.3,courants:[{x:110,z:0,longueur:560,largeur:34,angle:K,force:5.7,courbure:-.26}],hautsFonds:[...$v(230,42,30,34),...$v(115,-42,30,34),...$v(0,42,30,34),...$v(-115,-42,30,34),...$v(-230,42,30,34)],iles:[{x:6,z:115,rayon:7,palmiers:1},{x:-6,z:-115,rayon:7,palmiers:1},{x:205,z:120,rayon:36,palmiers:4},{x:210,z:-180,rayon:36,palmiers:4},{x:-215,z:40,rayon:44,palmiers:5}],rochers:[{x:95,z:300,rayon:3.5},{x:-90,z:-300,rayon:3.5}]}},ty={id:`bouees-brume`,nom:`Les bouées dans la brume`,description:`Un slalom de bouées… dans la brume ! Pendant le survol, retiens où elles sont. Le courant du milieu t’aide, si tu le trouves.`,etoiles:{deux:49.5,trois:45.4},bateau:`eclaireur`,chapitre:2,bonus:`brume`,parcours:{depart:{x:0,z:300,cap:K},arrivee:{x:0,z:-300,rayon:14},ambiance:`brume`,vent:{angle:bv,force:.8},houle:.3,courants:[{x:0,z:0,longueur:300,largeur:30,angle:K,force:2.6}],bouees:[{x:-50,z:200,rayon:9},{x:50,z:70,rayon:9},{x:-50,z:-60,rayon:9},{x:50,z:-190,rayon:9}],iles:[{x:5,z:135,rayon:11,palmiers:1},{x:-5,z:5,rayon:11,palmiers:1},{x:5,z:-125,rayon:11,palmiers:1},{x:-150,z:120,rayon:40,palmiers:5},{x:150,z:-40,rayon:40,palmiers:5},{x:-140,z:-220,rayon:34,palmiers:4}],rochers:[{x:-80,z:205,rayon:3.5},{x:80,z:75,rayon:3.5},{x:-80,z:-55,rayon:3.5},{x:80,z:-185,rayon:3.5}]}},ny={id:`vent-arriere`,nom:`Vent arrière`,description:`Grand vent dans le dos : le galion vole ! Entre les îles, prends tes virages tôt et bien larges pour garder toute ta vitesse.`,etoiles:{deux:59.5,trois:54.6},bateau:`galion`,chapitre:3,bonus:`galion`,parcours:{depart:{x:0,z:520,cap:K},arrivee:{x:0,z:-520,rayon:16},vent:{angle:K,force:1,variation:{amplitude:.35,periode:30}},houle:.3,courants:[{x:-170,z:0,longueur:640,largeur:44,angle:K,force:3,courbure:-.22}],iles:[{x:60,z:300,rayon:70,palmiers:8},{x:-55,z:40,rayon:72,palmiers:8},{x:75,z:-230,rayon:66,palmiers:7},{x:18,z:-95,rayon:30,palmiers:3},{x:260,z:60,rayon:50,palmiers:6},{x:-260,z:-260,rayon:46,palmiers:5}],rochers:[{x:-60,z:420,rayon:4},{x:150,z:140,rayon:4},{x:-40,z:-380,rayon:4}]}},ry={id:`banc-raz`,nom:`Le banc du raz`,description:`Deux raz traversent la mer, et sous le courant, des bancs de sable attendent les galions trop pressés. Vise en amont… ou fais le grand tour par le bord.`,etoiles:{deux:55.5,trois:51},bateau:`galion`,chapitre:3,bonus:`chenal`,parcours:{depart:{x:0,z:440,cap:K},arrivee:{x:0,z:-440,rayon:16},vent:{angle:K,force:.8},houle:.3,courants:[{x:0,z:160,longueur:330,largeur:110,angle:vv,force:12,courbure:.44},{x:0,z:-170,longueur:330,largeur:110,angle:bv,force:12,courbure:.44},{x:-205,z:0,longueur:760,largeur:40,angle:K,force:6,courbure:.19}],hautsFonds:[{x:75,z:110,rayon:34},{x:95,z:165,rayon:30},{x:-75,z:-220,rayon:34},{x:-95,z:-165,rayon:30}],iles:[{x:40,z:0,rayon:40,palmiers:5},{x:-30,z:300,rayon:26,palmiers:3},{x:30,z:-320,rayon:26,palmiers:3},{x:260,z:0,rayon:60,palmiers:6},{x:-290,z:120,rayon:50,palmiers:6}],rochers:[{x:150,z:160,rayon:4.5},{x:-150,z:-170,rayon:4.5}]}};function iy(e,t,n){return t.map(t=>({x:t,z:e,rayon:n}))}var ay={id:`equipage`,nom:`Le premier équipage`,description:`L’éclaireur part d’abord, tout seul. Sur les bancs de sable, ses deux leviers ouvrent les deux chaînes du galion. Ensuite, le galion part à côté de lui. Le temps de l’équipage, c’est celui du dernier arrivé.`,etoiles:{deux:51.5,trois:47},chapitre:4,equipage:!0,parcours:{depart:{x:0,z:330,cap:.12},arrivee:{x:0,z:-330,rayon:16},vent:{angle:vv,force:.9},houle:.3,courants:[{x:225,z:120,longueur:420,largeur:50,angle:K,force:5,courbure:.34}],hautsFonds:[{x:-40,z:190,rayon:22},...iy(100,[-110,-55,0,120,165],40),{x:-85,z:-45,rayon:20},...iy(-150,[-95,-40],40),{x:55,z:-150,rayon:14}],portes:[{x:60,z:100,longueur:46,angle:bv},{x:20,z:-150,longueur:46,angle:bv}],leviers:[{x:-40,z:190,rayon:6,porte:0,duree:12},{x:-85,z:-45,rayon:6,porte:1,duree:14}],iles:[{x:-100,z:100,rayon:10,palmiers:1},{x:160,z:100,rayon:9,palmiers:1},{x:-330,z:250,rayon:40,palmiers:5},{x:-360,z:-120,rayon:46,palmiers:5},{x:380,z:-150,rayon:44,palmiers:4},{x:-210,z:-250,rayon:22,palmiers:3},{x:200,z:-260,rayon:20,palmiers:2}],rochers:[{x:70,z:250,rayon:4},{x:-20,z:20,rayon:4.5},{x:45,z:-70,rayon:4}]}};function oy(e,t,n,r=18){return{banc:{x:e,z:t,rayon:r},cloche:{x:e,z:t,rayon:6,duree:n}}}var sy=oy(-25,150,14),cy={id:`cloche-fort`,nom:`La cloche du fort`,description:`Le fort bombarde le chenal du milieu. Sur son banc de sable, la cloche fait taire les canons un moment : l’éclaireur doit la sonner pour que le galion passe. Sinon, il reste le grand détour.`,etoiles:{deux:51,trois:46.8},chapitre:4,equipage:!0,parcours:{depart:{x:0,z:320,cap:K},arrivee:{x:0,z:-320,rayon:16},vent:{angle:vv,force:.9},houle:.3,courants:[{x:-105,z:0,longueur:520,largeur:40,angle:K,force:6,courbure:.28}],hautsFonds:[sy.banc],leviers:[sy.cloche],dangers:vy([[48,45],[72,22],[48,0],[72,-22],[48,-45]],4,1.8,.8,11).map(e=>({...e,levier:0})),iles:[...dv(0,-280,280,[{x:60,largeur:48},{x:-105,largeur:60}]),...gv(28,70,-70,12),...gv(92,70,-70,12),{x:160,z:40,rayon:30,palmiers:0,fort:!0},{x:250,z:200,rayon:40,palmiers:5},{x:-300,z:-200,rayon:44,palmiers:5}],rochers:[{x:40,z:230,rayon:4},{x:-110,z:-150,rayon:4.5},{x:120,z:-220,rayon:4}]}},ly=oy(-55,190,20),uy={id:`kraken-endormi`,nom:`Le kraken endormi`,description:`Le kraken garde le passage tout droit. Quand l’éclaireur sonne la cloche, le kraken s’endort un moment… et le galion peut filer entre ses tentacules. Ou alors, le galion fait le tour par l’est.`,etoiles:{deux:49.5,trois:45.5},chapitre:4,equipage:!0,parcours:{depart:{x:0,z:330,cap:-.12},arrivee:{x:0,z:-330,rayon:16},vent:{angle:bv,force:.85},houle:.3,courants:[{x:110,z:0,longueur:520,largeur:40,angle:K,force:7}],hautsFonds:[ly.banc],leviers:[ly.cloche],dangers:_y(4242,{x0:-27,x1:27,z0:-110,z1:110},3,4,4.5,2.8).map(e=>({...e,levier:0})),iles:[...dv(0,-290,300,[{x:-68,largeur:34},{x:0,largeur:80},{x:68,largeur:34}]),...gv(-40,130,-130,13),...gv(40,130,-130,13),{x:-230,z:160,rayon:44,palmiers:5},{x:260,z:-230,rayon:40,palmiers:4}],rochers:[{x:60,z:250,rayon:4},{x:-70,z:-250,rayon:4.5}]}},dy={id:`bon-moment`,nom:`Le bon moment`,description:`Cette chaîne ne reste ouverte que 16 secondes ! L’éclaireur va plus vite que le galion : s’il touche le levier trop tôt, la chaîne se referme avant que le galion arrive. Fais d’abord un petit détour !`,etoiles:{deux:49.5,trois:45.5},chapitre:4,equipage:!0,parcours:{depart:{x:0,z:320,cap:K},arrivee:{x:0,z:-320,rayon:16},vent:{angle:vv,force:.9},houle:.3,courants:[{x:-95,z:0,longueur:560,largeur:40,angle:K,force:8,courbure:-.2}],hautsFonds:[{x:40,z:170,rayon:16},{x:-50,z:-60,rayon:26},{x:52,z:-60,rayon:24}],portes:[{x:0,z:-60,longueur:62,angle:bv}],leviers:[{x:40,z:170,rayon:6,porte:0,duree:16}],iles:[{x:100,z:205,rayon:18,palmiers:2},{x:-52,z:-60,rayon:9,palmiers:1},{x:52,z:-60,rayon:9,palmiers:1},{x:300,z:200,rayon:40,palmiers:5},{x:-330,z:-220,rayon:44,palmiers:5},{x:330,z:-200,rayon:36,palmiers:4}],rochers:[{x:-60,z:220,rayon:4},{x:30,z:-220,rayon:4.5}]}},fy=oy(15,40,14),py={id:`armada`,nom:`L’armada`,description:`La grande sortie de l’équipage ! Un levier pour la chaîne de la barre de sable, puis la cloche qui fait taire le fort. L’éclaireur a du travail : à lui de tout ouvrir au bon moment.`,etoiles:{deux:52,trois:47.8},chapitre:4,equipage:!0,parcours:{depart:{x:0,z:330,cap:K},arrivee:{x:0,z:-320,rayon:16},vent:{angle:vv,force:1},houle:.35,courants:[{x:160,z:-20,longueur:300,largeur:44,angle:K,force:5.5}],hautsFonds:[{x:-50,z:270,rayon:18},...iy(200,[-200,-145,-90,-35,85,140,195],40),fy.banc],portes:[{x:25,z:200,longueur:46,angle:bv}],leviers:[{x:-50,z:270,rayon:6,porte:0,duree:12},fy.cloche],dangers:vy([[-52,-40],[-28,-60],[-52,-80],[-28,-100],[-52,-120]],4,1.8,.8,11).map(e=>({...e,levier:1})),iles:[...dv(-80,-300,300,[{x:-40,largeur:48},{x:110,largeur:60}]),...gv(-72,-20,-140,12),...gv(-8,-20,-140,12),{x:-150,z:-40,rayon:30,palmiers:0,fort:!0},{x:-330,z:80,rayon:44,palmiers:5},{x:230,z:-240,rayon:30,palmiers:3}],rochers:[{x:50,z:300,rayon:4},{x:-100,z:100,rayon:4.5},{x:110,z:60,rayon:4},{x:-60,z:-240,rayon:4.5}]}};function my(e,t,n,r){return t.map(t=>({x:t,z:e,rayon:n,emerge:r}))}function hy(e,t,n,r,i,a,o=3){return Array.from({length:a},(a,s)=>{let c=t+r*(o+s*i);return{x:e,z:c,rayon:22,vx:0,vz:-r,periode:(c-n)/r,bonus:.3,sorte:`dauphins`}})}function gy(e,t,n,r,i=6){return e.map(([e,a],o)=>({x:e,z:a,rayon:i,periode:t,duree:n,phase:o*r}))}function _y(e,t,n,r,i,a,o=7){let s=e,c=()=>(s=s*16807%0x7fffffff)/0x7fffffff,l=[],u=(t.x1-t.x0)/n,d=(t.z1-t.z0)/r;for(let e=0;e<r;e++)for(let r=0;r<n;r++){let n=Math.round(t.x0+(r+.15+.7*c())*u),s=Math.round(t.z0+(e+.15+.7*c())*d);l.push({x:n,z:s,rayon:o,periode:i,duree:a,phase:Math.round(c()*i*10)/10})}return l}function vy(e,t,n,r,i=9){return e.map(([e,a],o)=>({x:e,z:a,rayon:i,periode:t,duree:n,phase:o*r,sorte:`boulet`,eclabousse:!0,sauts:yy(e*31+a*17+o)}))}function yy(e){let t=Math.abs(Math.round(e))%0x7ffffffe+1,n=()=>(t=t*16807%0x7fffffff)/0x7fffffff;return Array.from({length:7},()=>({dx:Math.round((n()-.5)*20),dz:Math.round((n()-.5)*18)}))}var by={id:`maree`,nom:`La marée`,description:`Regarde la jauge de la marée ! Quand la mer descend, les bancs de sable sortent de l’eau et bloquent le passage. Passe avant… ou fais le tour par les chenaux profonds.`,etoiles:{deux:52.5,trois:48},bateau:`eclaireur`,chapitre:5,parcours:{depart:{x:0,z:300,cap:K},arrivee:{x:40,z:-300,rayon:14},vent:{angle:1.75,force:.8},houle:.3,maree:{periode:40,phase:-.69},courants:[{x:150,z:0,longueur:600,largeur:40,angle:K,force:4.5,courbure:.24}],hautsFonds:[...my(110,[-150,-105,-15,30,75,110],28,-.2),...my(-90,[-120,-80,-40,0,40,80,110],26,-.6)],iles:[{x:-230,z:20,rayon:50,palmiers:5},{x:240,z:-40,rayon:50,palmiers:5},{x:-60,z:10,rayon:16,palmiers:2},{x:60,z:-200,rayon:18,palmiers:2}],rochers:[{x:40,z:230,rayon:3.5},{x:-30,z:-170,rayon:3.5},{x:150,z:200,rayon:4}]}},xy={id:`icebergs`,nom:`Les icebergs`,description:`Des icebergs dérivent dans le détroit, d’une rive à l’autre. Le galion tourne lentement : prévois ton passage ! Le courant de l’ouest est plus long, mais tranquille.`,etoiles:{deux:50,trois:45.7},bateau:`galion`,chapitre:5,parcours:{depart:{x:0,z:410,cap:.15},arrivee:{x:0,z:-410,rayon:16},vent:{angle:K,force:1},houle:.35,courants:[{x:-135,z:0,longueur:560,largeur:40,angle:K,force:4,courbure:-.26},{x:170,z:0,longueur:500,largeur:40,angle:K,force:4,courbure:.26}],mobiles:[{x:0,z:45,rayon:10,ax:32,az:0,periode:13,phase:0},{x:0,z:0,rayon:11,ax:32,az:0,periode:16,phase:2},{x:0,z:-45,rayon:10,ax:32,az:0,periode:11,phase:4},{x:70,z:210,rayon:8,ax:20,az:10,periode:30,phase:1,cercle:!0},{x:-50,z:-200,rayon:9,ax:26,az:0,periode:22,phase:3}],iles:[{x:-85,z:0,rayon:40,palmiers:6},{x:110,z:0,rayon:45,palmiers:6},{x:250,z:200,rayon:40,palmiers:4},{x:-260,z:-230,rayon:40,palmiers:4}],rochers:[{x:-40,z:150,rayon:4},{x:50,z:-150,rayon:4},{x:30,z:300,rayon:4.5},{x:-30,z:-310,rayon:4.5}]}},Sy={id:`maelstrom`,nom:`Le maelström`,description:`Un tourbillon géant ! Au milieu, il t’attrape et te freine. Sur son bord ouest, l’eau t’emporte vers le nord : fais un grand arc pour être catapulté. Ou fais le grand tour par le courant de l’est.`,etoiles:{deux:52.5,trois:48.2},bateau:`eclaireur`,chapitre:5,parcours:{depart:{x:0,z:360,cap:K},arrivee:{x:0,z:-360,rayon:14},vent:{angle:vv,force:.8},houle:.3,tourbillons:[{x:0,z:0,rayon:90,force:10,sens:1,catapulte:.4}],courants:[{x:118,z:0,longueur:560,largeur:46,angle:K,force:8.2,courbure:.26}],iles:[{x:-150,z:10,rayon:40,palmiers:4},{x:-250,z:200,rayon:46,palmiers:5},{x:250,z:-180,rayon:46,palmiers:5},{x:60,z:170,rayon:16,palmiers:2},{x:-50,z:260,rayon:18,palmiers:2},{x:40,z:-250,rayon:18,palmiers:2}],rochers:[{x:-40,z:-170,rayon:4},{x:100,z:-140,rayon:4}]}},Cy={id:`dauphins`,nom:`Les dauphins`,description:`Des bancs de dauphins filent vers le nord par le chenal de l’ouest. Glisse-toi dans leur sillage : tu iras beaucoup plus vite ! Le chenal de l’est a son courant.`,etoiles:{deux:48.5,trois:44.4},bateau:`galion`,chapitre:5,parcours:{depart:{x:0,z:420,cap:K},arrivee:{x:0,z:-420,rayon:16},vent:{angle:-.4,force:.85},houle:.35,courants:[{x:75,z:0,longueur:480,largeur:36,angle:K,force:4,courbure:.3}],risees:hy(-75,420,-330,31,4,10,1),iles:[...gv(0,190,-190,20),{x:-190,z:0,rayon:50,palmiers:5},{x:190,z:20,rayon:50,palmiers:5}],rochers:[{x:-120,z:220,rayon:4},{x:120,z:-230,rayon:4},{x:40,z:330,rayon:4},{x:-40,z:-330,rayon:4}]}},wy={id:`kraken`,nom:`Le kraken`,description:`Le kraken dort dans la passe du milieu. Quand l’eau fait des bulles, un tentacule va sortir ! Faufile-toi entre eux, ou fais le grand tour.`,etoiles:{deux:50,trois:45.9},bateau:`eclaireur`,chapitre:5,parcours:{depart:{x:0,z:360,cap:K},arrivee:{x:46,z:-396,rayon:14},vent:{angle:-1.75,force:.8},houle:.3,courants:[{x:-120,z:0,longueur:560,largeur:36,angle:K,force:5.5}],dangers:_y(1789,{x0:-24,x1:24,z0:-100,z1:100},3,3,6,2.4),iles:[...dv(0,-220,220,[{x:0,largeur:50},{x:-120,largeur:40}]),...gv(-45,110,-110,14),...gv(45,110,-110,14)],rochers:[{x:60,z:200,rayon:4},{x:-70,z:-200,rayon:4},{x:-40,z:290,rayon:4},{x:50,z:-290,rayon:4}]}},Ty={id:`fort`,nom:`Les canons du fort`,description:`Le fort tire sur la passe de l’est ! Une ombre montre où tombe chaque boulet : passe juste après la gerbe. À l’ouest, pas de canons, mais un long détour.`,etoiles:{deux:50.5,trois:46.4},bateau:`galion`,chapitre:5,parcours:{depart:{x:0,z:430,cap:K},arrivee:{x:0,z:-430,rayon:16},vent:{angle:.3,force:.9},houle:.35,courants:[{x:-100,z:0,longueur:420,largeur:40,angle:K,force:2.5}],dangers:vy([[62,90],[78,45],[62,0],[78,-45],[62,-90]],5,1.3,2.75,10),iles:[{x:0,z:0,rayon:50,palmiers:5},{x:125,z:0,rayon:34,palmiers:0,fort:!0},{x:230,z:150,rayon:46,palmiers:5},{x:-240,z:-200,rayon:46,palmiers:5}],rochers:[{x:100,z:160,rayon:4},{x:-100,z:-160,rayon:4},{x:30,z:320,rayon:4.5},{x:-20,z:-330,rayon:4.5}]}},Ey={id:`banquise`,nom:`La banquise`,description:`Un champ d’icebergs, sous un ciel gris. Certains vont et viennent, d’autres tournent en rond. L’éclaireur est vif : trouve ton chemin !`,etoiles:{deux:49.5,trois:45.1},bateau:`eclaireur`,chapitre:5,parcours:{depart:{x:0,z:370,cap:-.15},arrivee:{x:0,z:-370,rayon:14},ambiance:`gris`,vent:{angle:1.75,force:.85},houle:.35,courants:[{x:120,z:0,longueur:500,largeur:40,angle:K,force:3,courbure:-.29}],mobiles:[{x:-20,z:170,rayon:9,ax:30,az:0,periode:12,phase:0},{x:30,z:110,rayon:8,ax:18,az:18,periode:15,phase:1,cercle:!0},{x:-30,z:50,rayon:10,ax:34,az:0,periode:14,phase:2.5},{x:20,z:-10,rayon:8,ax:20,az:20,periode:13,phase:.5,cercle:!0},{x:-10,z:-70,rayon:10,ax:36,az:0,periode:11,phase:4},{x:30,z:-130,rayon:9,ax:22,az:14,periode:16,phase:2,cercle:!0},{x:-40,z:-190,rayon:8,ax:26,az:0,periode:12,phase:1.5},{x:120,z:60,rayon:9,ax:0,az:40,periode:20,phase:0},{x:125,z:-120,rayon:9,ax:0,az:40,periode:18,phase:3}],iles:[{x:-140,z:60,rayon:50,palmiers:3},{x:-130,z:-170,rayon:40,palmiers:3},{x:230,z:0,rayon:50,palmiers:4}],rochers:[{x:70,z:230,rayon:4},{x:70,z:-240,rayon:4},{x:-40,z:290,rayon:4},{x:30,z:-300,rayon:4}]}},Dy={id:`antre`,nom:`L’antre du kraken`,description:`Le kraken vit au bord d’un tourbillon. Le galion est lourd : le tourbillon le pousse moins. Mais attention aux tentacules qui sortent tout autour !`,etoiles:{deux:48.5,trois:44.2},bateau:`galion`,chapitre:5,parcours:{depart:{x:0,z:430,cap:-.15},arrivee:{x:0,z:-430,rayon:16},ambiance:`gris`,vent:{angle:-.35,force:.9},houle:.4,tourbillons:[{x:0,z:-10,rayon:80,force:9,sens:-1,catapulte:.4}],courants:[{x:-170,z:0,longueur:460,largeur:40,angle:K,force:3.5,courbure:.31}],dangers:gy([[80,40],[92,0],[80,-45],[-80,40],[-92,0],[-80,-45]],7,3,1.15,7),iles:[{x:190,z:0,rayon:60,palmiers:6},{x:-270,z:150,rayon:46,palmiers:4},{x:-260,z:-180,rayon:40,palmiers:4}],rochers:[{x:40,z:180,rayon:4.5},{x:-40,z:-190,rayon:4.5},{x:-30,z:320,rayon:4.5},{x:40,z:-320,rayon:4.5}]}},Oy={id:`grandes-marees`,nom:`Les grandes marées`,description:`Le fort garde la baie, et la mer monte et descend très vite. Les bancs du milieu ne s’ouvrent qu’à marée haute ; près du fort, les boulets tombent. À toi de choisir !`,etoiles:{deux:52.5,trois:48},bateau:`eclaireur`,chapitre:5,parcours:{depart:{x:0,z:300,cap:K},arrivee:{x:-40,z:-300,rayon:14},vent:{angle:-1.75,force:.85},houle:.35,maree:{periode:30,phase:3.66},courants:[{x:-125,z:0,longueur:460,largeur:36,angle:K,force:7,courbure:-.31}],hautsFonds:[...my(60,[-100,-60,-20,20],26,-.3),...my(-60,[-100,-60,-20,20],26,.1)],dangers:vy([[75,60],[85,0],[75,-60]],4.5,1.3,1.5),iles:[{x:170,z:0,rayon:34,palmiers:0,fort:!0},{x:-230,z:0,rayon:40,palmiers:4},{x:220,z:230,rayon:40,palmiers:4},{x:-40,z:180,rayon:16,palmiers:2},{x:30,z:-190,rayon:16,palmiers:2}],rochers:[{x:110,z:150,rayon:4},{x:-120,z:-150,rayon:4}]}},ky={id:`haute-mer`,nom:`La haute mer`,description:`La grande finale ! Tempête, vent qui tourne, icebergs, tourbillon, kraken et canons. Les dauphins connaissent un passage… Montre tout ce que tu as appris !`,etoiles:{deux:56.5,trois:51.6},bateau:`galion`,chapitre:5,parcours:{depart:{x:0,z:500,cap:K},arrivee:{x:50,z:-536,rayon:16},ambiance:`tempete`,vent:{angle:K,force:.9,variation:{amplitude:.5,periode:30}},houle:.7,courants:[{x:140,z:100,longueur:480,largeur:40,angle:K,force:6,courbure:-.3}],risees:hy(-35,500,-170,31,4,12,1),mobiles:[{x:35,z:230,rayon:10,ax:32,az:0,periode:14,phase:0},{x:40,z:180,rayon:9,ax:30,az:0,periode:12,phase:3}],tourbillons:[{x:10,z:-60,rayon:70,force:9,sens:1,catapulte:.4}],dangers:[...gy([[-75,-20],[-85,-70],[-75,-120]],6.5,2.6,1.4),...vy([[60,-230],[80,-270],[60,-310]],4.5,1.3,1.3)],iles:[{x:150,z:-270,rayon:30,palmiers:0,fort:!0},{x:-170,z:120,rayon:50,palmiers:5},{x:220,z:-60,rayon:46,palmiers:4},{x:-200,z:-250,rayon:50,palmiers:5},{x:-20,z:-260,rayon:26,palmiers:3}],rochers:[{x:60,z:330,rayon:4},{x:-50,z:300,rayon:4},{x:90,z:60,rayon:4.5}]}},Ay={id:`lagune`,nom:`La lagune`,description:`Une lagune peu profonde, des rafales de vent et la marée qui monte : file sur les bancs tant qu’il y a de l’eau !`,etoiles:{deux:53.5,trois:49},bateau:`eclaireur`,chapitre:5,bonus:`maree`,parcours:{depart:{x:0,z:300,cap:K},arrivee:{x:0,z:-300,rayon:14},vent:{angle:1.75,force:.85},houle:.3,maree:{periode:36,phase:Math.PI},courants:[{x:-150,z:0,longueur:500,largeur:36,angle:K,force:7,courbure:-.29}],hautsFonds:[{x:0,z:150,rayon:45,emerge:-.8},{x:10,z:40,rayon:50,emerge:.2},{x:-10,z:-80,rayon:48,emerge:.5},{x:15,z:-190,rayon:40,emerge:-.2}],risees:[{x:190,z:120,rayon:36,vx:-12,vz:0,periode:40,bonus:.25},{x:220,z:-40,rayon:36,vx:-12,vz:0,periode:40,bonus:.25},{x:250,z:-180,rayon:36,vx:-12,vz:0,periode:40,bonus:.25}],iles:[{x:110,z:60,rayon:34,palmiers:5},{x:-110,z:-50,rayon:30,palmiers:4},{x:120,z:-160,rayon:26,palmiers:3},{x:-240,z:200,rayon:44,palmiers:5}],rochers:[{x:-60,z:230,rayon:3.5},{x:70,z:-250,rayon:3.5}]}},jy={id:`glacons`,nom:`Les glaçons`,description:`Vent dans le dos et petits icebergs qui dansent : un slalom glacé pour le galion. Laisse-le filer !`,etoiles:{deux:49.5,trois:45.2},bateau:`galion`,chapitre:5,bonus:`icebergs`,parcours:{depart:{x:0,z:420,cap:-.08},arrivee:{x:0,z:-420,rayon:16},vent:{angle:K,force:.95},houle:.3,courants:[{x:120,z:0,longueur:600,largeur:36,angle:yv,force:2.5,courbure:-.24}],mobiles:[{x:-12,z:220,rayon:4.2,ax:13,az:0,periode:9,phase:0},{x:16,z:130,rayon:4.2,ax:13,az:0,periode:10,phase:2},{x:-12,z:40,rayon:4.2,ax:13,az:0,periode:8,phase:1},{x:16,z:-50,rayon:4.2,ax:13,az:0,periode:11,phase:3},{x:-12,z:-140,rayon:4.2,ax:13,az:0,periode:9,phase:.5},{x:16,z:-230,rayon:4.2,ax:13,az:0,periode:10,phase:2.5}],iles:[...gv(-52,250,-250,14),...gv(58,250,-250,14),{x:-150,z:0,rayon:50,palmiers:5},{x:230,z:0,rayon:50,palmiers:5}],rochers:[{x:0,z:277,rayon:6},{x:60,z:280,rayon:4},{x:-60,z:-290,rayon:4}]}},My={id:`fronde`,nom:`La fronde`,description:`Deux tourbillons, l’un après l’autre, qui tournent en sens contraire. Fais un grand arc du bon côté de chacun et tu seras catapulté !`,etoiles:{deux:53,trois:48.4},bateau:`eclaireur`,chapitre:5,bonus:`maelstrom`,parcours:{depart:{x:0,z:380,cap:.15},arrivee:{x:0,z:-380,rayon:14},vent:{angle:vv,force:.8},houle:.3,tourbillons:[{x:10,z:120,rayon:75,force:10,sens:1,catapulte:.4},{x:-10,z:-120,rayon:75,force:10,sens:-1,catapulte:.4}],courants:[{x:150,z:0,longueur:520,largeur:36,angle:K,force:13,courbure:-.28}],iles:[{x:-150,z:120,rayon:40,palmiers:4},{x:-240,z:-150,rayon:46,palmiers:5},{x:240,z:200,rayon:46,palmiers:5}],rochers:[{x:70,z:0,rayon:4},{x:-70,z:0,rayon:4}]}},Ny={id:`epaves`,nom:`Le cimetière des épaves`,description:`Dans la brume, des rochers partout… et le kraken n’est pas loin. Va doucement, regarde les bulles !`,etoiles:{deux:52.5,trois:48},bateau:`eclaireur`,chapitre:5,bonus:`kraken`,parcours:{depart:{x:0,z:330,cap:K},arrivee:{x:-46,z:-366,rayon:14},ambiance:`brume`,vent:{angle:1.75,force:.8},houle:.3,courants:[{x:110,z:0,longueur:460,largeur:34,angle:K,force:4,courbure:.31}],dangers:[...gy([[-30,120],[10,100],[-10,60]],7,2.6,2),...gy([[20,-40],[-15,-70],[15,-110]],6,2.4,1.8)],iles:[{x:-110,z:50,rayon:40,palmiers:3},{x:200,z:140,rayon:40,palmiers:3},{x:-200,z:-170,rayon:46,palmiers:4}],rochers:[{x:30,z:200,rayon:5},{x:-40,z:180,rayon:4.5},{x:50,z:140,rayon:4.5},{x:-50,z:20,rayon:5},{x:40,z:10,rayon:4.5},{x:0,z:-10,rayon:4},{x:-45,z:-130,rayon:5},{x:50,z:-150,rayon:4.5},{x:-10,z:-200,rayon:4.5},{x:60,z:-60,rayon:4}]}},Py=[[250,6],[120,13.5],[-10,21],[-140,28.5],[-265,36]].map(([e,t])=>({x:11*t,z:e,rayon:36,vx:-11,vz:0,periode:90,bonus:.25})),Fy={id:`rafales`,nom:`Les rafales`,description:`Les rafales traversent la mer d’est en ouest, au-dessus des bancs de sable. Attrape-les au vol… ou file dans le courant, derrière la longue île.`,etoiles:{deux:52.5,trois:48.2},bateau:`eclaireur`,chapitre:2,bonus:`risees`,parcours:{depart:{x:0,z:360,cap:K},arrivee:{x:55,z:-360,rayon:14},vent:{angle:bv,force:.8},houle:.3,courants:[{x:-125,z:0,longueur:600,largeur:34,angle:K,force:4.5,courbure:.24}],risees:Py,hautsFonds:[{x:-10,z:230,rayon:30},{x:30,z:95,rayon:30},{x:-20,z:-45,rayon:30},{x:25,z:-185,rayon:30}],iles:[...gv(-80,210,-210,14),{x:120,z:160,rayon:24,palmiers:3},{x:125,z:-105,rayon:26,palmiers:3},{x:270,z:40,rayon:46,palmiers:5},{x:-260,z:-160,rayon:40,palmiers:5}],rochers:[{x:70,z:290,rayon:3.5},{x:-40,z:160,rayon:3.5},{x:75,z:20,rayon:3.5}]}},Iy={id:`ecluses`,nom:`Les écluses`,description:`Trois digues, trois chaînes qui montent et descendent chacune à son rythme. Les passes ouvertes sont plus loin : tu attends ta chaîne, ou tu fais le tour ?`,etoiles:{deux:53.5,trois:48.9},bateau:`galion`,chapitre:3,bonus:`chaine`,parcours:{depart:{x:0,z:440,cap:-.12},arrivee:{x:-50,z:-440,rayon:16},vent:{angle:K,force:.8},houle:.3,courants:[{x:205,z:0,longueur:560,largeur:40,angle:K,force:4,courbure:.3}],portes:[{x:-60,z:200,longueur:40,angle:bv,cycle:{periode:15,ouverte:7,phase:.2}},{x:40,z:0,longueur:40,angle:bv,cycle:{periode:15,ouverte:7,phase:6}},{x:-40,z:-200,longueur:40,angle:bv,cycle:{periode:15,ouverte:7,phase:12.4}}],iles:[...dv(200,-240,240,[{x:-60,largeur:40},{x:100,largeur:44}]),...dv(0,-240,240,[{x:40,largeur:40},{x:-150,largeur:44}]),...dv(-200,-240,240,[{x:-40,largeur:40},{x:95,largeur:44}]),{x:-320,z:60,rayon:50,palmiers:6},{x:330,z:-120,rayon:50,palmiers:6}],rochers:[{x:50,z:330,rayon:4},{x:-100,z:100,rayon:4},{x:90,z:-110,rayon:4},{x:20,z:-330,rayon:4}]}},Ly=oy(-65,210,26),Ry=oy(70,215,26),zy=[fv,pv,xv,Dv,Sv,Ov,Cv,kv,Av,jv,Mv,Nv,Pv,Fv,Iv,Lv,Rv,zv,wv,Hv,Uv,Gv,Kv,qv,Jv,Yv,Xv,Zv,Qv,ay,ey,ty,ny,ry,by,xy,Sy,Cy,wy,Ty,Ey,Dy,Oy,ky,Ay,jy,My,Ny,cy,uy,dy,py,Fy,Iy,{id:`deux-cloches`,nom:`Les deux cloches`,description:`Deux chenaux : à l’ouest le kraken, à l’est les canons du fort. Chaque cloche fait taire l’un des deux. L’éclaireur choisit sa cloche, le galion prend le chenal qui va avec… ou fait le grand tour.`,etoiles:{deux:53,trois:48.7},chapitre:4,bonus:`kraken-endormi`,equipage:!0,parcours:{depart:{x:0,z:330,cap:K},arrivee:{x:0,z:-330,rayon:16},vent:{angle:vv,force:.85},houle:.3,courants:[{x:-180,z:0,longueur:520,largeur:40,angle:K,force:10,courbure:.25}],hautsFonds:[Ly.banc,Ry.banc],leviers:[Ly.cloche,Ry.cloche],dangers:[..._y(9191,{x0:-112,x1:-70,z0:-90,z1:90},2,4,4.5,2.8).map(e=>({...e,levier:0})),...vy([[80,60],[102,30],[80,0],[102,-30],[80,-60]],4,1.8,.8,11).map(e=>({...e,levier:1}))],iles:[{x:0,z:0,rayon:55,palmiers:6},...gv(-140,110,-110,12),...gv(140,110,-110,12),{x:220,z:0,rayon:30,palmiers:0,fort:!0},{x:280,z:230,rayon:40,palmiers:5},{x:-300,z:-240,rayon:42,palmiers:5}],rochers:[{x:30,z:250,rayon:4},{x:-60,z:-200,rayon:4.5},{x:70,z:-230,rayon:4}]}},{id:`deux-chaines`,nom:`Les deux chaînes`,description:`Deux chaînes ferment la digue, et chaque levier ouvre la chaîne… de l’autre côté ! L’éclaireur part à gauche ou à droite, le galion de l’autre côté. Sinon, il reste la passe de l’ouest, tout au bout.`,etoiles:{deux:51,trois:46.5},chapitre:4,bonus:`equipage`,equipage:!0,parcours:{depart:{x:0,z:330,cap:K},arrivee:{x:0,z:-330,rayon:16},vent:{angle:bv,force:.85},houle:.3,courants:[{x:-150,z:0,longueur:560,largeur:44,angle:K,force:9,courbure:-.25}],hautsFonds:[{x:-70,z:40,rayon:18},{x:70,z:40,rayon:18}],portes:[{x:-55,z:-100,longueur:44,angle:bv},{x:55,z:-100,longueur:44,angle:bv}],leviers:[{x:-70,z:40,rayon:6,porte:1,duree:16},{x:70,z:40,rayon:6,porte:0,duree:16}],iles:[...dv(-100,-260,260,[{x:-55,largeur:44},{x:55,largeur:44},{x:-150,largeur:56}]),{x:0,z:140,rayon:22,palmiers:3},{x:300,z:150,rayon:44,palmiers:5},{x:-330,z:200,rayon:40,palmiers:5},{x:220,z:-240,rayon:30,palmiers:3}],rochers:[{x:-40,z:260,rayon:4},{x:140,z:20,rayon:4.5},{x:-30,z:-220,rayon:4}]}}],By={port:1.42,archipel:1.18,courants:1.23,toboggan:1.78,vent:2.14,goulet:1.16,bouees:1.56,slalom:1.47,labyrinthe:1.47,"vent-tournant":1.58,houle:1.44,corail:1.14,caps:1.17,estuaire:1.18,chenaux:1.16,tourbillon:1.19,louvoyage:1.14,tempete:1.33,risees:1.09,dunes:1.13,maree:1.28,maelstrom:1.21,"grandes-marees":1.29,lagune:1.26,fronde:1.2,epaves:1.14,rafales:1.13},Vy=new Set([`x`,`z`,`rayon`,`longueur`,`largeur`,`ax`,`az`,`dx`,`dz`]),Hy=new Set([`periode`,`duree`,`ouverte`]),Uy=new Set([`arrivee`,`bouees`,`leviers`,`dangers`,`rochers`]);function Wy(e,t,n=``,r=!1,i=!1){if(Array.isArray(e))return e.map(e=>Wy(e,t,n,r,i));if(e&&typeof e==`object`){let i={},a=n===`dangers`||n===`cycle`;for(let[o,s]of Object.entries(e))i[o]=Wy(s,t,o,r||Uy.has(n),a);return i}return typeof e!=`number`||n===`rayon`&&r?e:Vy.has(n)||Hy.has(n)||n===`phase`&&i?e*t:e}function Gy(e,t){return Wy(e,t)}for(let e of zy){let t=By[e.id];t&&(e.parcours=Gy(e.parcours,t))}var Ky={remontee:-36,dunes:34};for(let e of zy){let t=e.parcours,n=Ky[e.id];t.arrivee={...t.arrivee,face:n===void 0?Math.atan2(t.depart.x-t.arrivee.x,t.depart.z-t.arrivee.z):n*Math.PI/180}}function qy(e){return[...e.arrivee.face===void 0?[]:lf(e.arrivee).bras,...e.iles,...e.rochers]}function Jy(e){return{obstacles:qy(e),courants:e.courants??[],vent:e.vent??null,bouees:e.bouees??[],houle:e.houle??0,hautsFonds:e.hautsFonds,maree:e.maree,mobiles:e.mobiles,portes:e.portes,leviers:e.leviers,tourbillons:e.tourbillons,dangers:e.dangers,risees:e.risees,fun:e.fun}}function Yy(e,t){return t<=e.etoiles.trois?3:t<=e.etoiles.deux?2:1}var Xy=[{numero:1,rang:1,nom:`La Mouette`,bateau:`classique`,presentation:`La Mouette, ton premier bateau : moyenne en tout, nulle en rien. Découvre la mer, le vent et les courants.`,apres:[],histoire:{titre:`Le butin de la baie`,texte:[`Cette nuit, les pirates de l’île du Crâne ont pillé un navire marchand.`,`Le Code des Pirates est clair : le premier rentré choisit sa part du trésor. Le dernier n’a que les miettes !`,`Hisse la voile et file au repaire !`]}},{numero:2,rang:2,nom:`L’éclaireur`,bateau:`eclaireur`,presentation:`Petit et rapide, il remonte le vent, passe partout et voit loin.`,apres:[[1]],route:`gauche`,histoire:{titre:`La route des éclaireurs`,texte:[`Bien joué ! Tes exploits ont été remarqués : tu peux désormais naviguer à bord d’un éclaireur.`,`Ce bateau est petit et vif : il remonte le vent et passe sur les bancs de sable.`,`Suis la route de l’Ouest, et file contre vents et marées !`]}},{numero:3,rang:2,nom:`Le galion`,bateau:`galion`,presentation:`Lourd et puissant : vent arrière, rien ne l’arrête.`,apres:[[1]],route:`droite`,histoire:{titre:`La route du galion`,texte:[`L’équipage du galion cherche un barreur.`,`Leur navire est énorme et lent à tourner, mais par vent arrière, il est irrattrapable.`,`Un gros navire pour de gros butins ? Prends la route de l’Est !`]}},{numero:5,rang:3,nom:`La haute mer`,bateau:`eclaireur`,presentation:`Marée, icebergs, tourbillons, kraken : le grand large, avec le bateau de ton choix.`,apres:[[2],[3]],histoire:{titre:`Le trésor du gouverneur`,texte:[`On raconte que le gouverneur cache son or loin, en haute mer.`,`Marée, icebergs, kraken, canons du fort : le retour sera dangereux.`,`Choisis ton bateau, pille le trésor et sois le premier rentré au repaire !`],note:`Tous les niveaux sont désormais rejouables avec n’importe quel navire : va battre tes records !`}},{numero:4,rang:4,nom:`L’équipage`,bateau:`galion`,presentation:`Les deux bateaux ensemble : l’éclaireur ouvre la route, le galion fonce.`,apres:[[5,2,3]],histoire:{titre:`Le grand coup`,texte:[`Ta réputation monte : tu es désormais à la tête de deux navires !`,`Utilise ta flotte au mieux pour être le premier au repaire pirate.`,`Seul le temps du plus lent de tes navires compte.`]}}];function Zy(e){return Xy.find(t=>t.numero===(e.chapitre??1))}var Qy=Xy.flatMap(e=>zy.filter(t=>!t.bonus&&(t.chapitre??1)===e.numero));function $y(e){return Qy.filter(t=>Zy(t)===e)}function e2(e){let t=Zy(e),n=$y(t),r=n.indexOf(e);if(r>0)return[[n[r-1]]];let i=e=>$y(Xy.find(t=>t.numero===e)).at(-1);return t.apres.map(e=>e.map(i))}function t2(e){return zy.filter(t=>t.bonus===e.id)}function n2(e){return e.bonus?zy.find(t=>t.id===e.bonus):e}var r2={slalom:`couchant`,"vent-tournant":`aube`,corail:`nuit`,tourbillon:`couchant`,risees:`aube`,remontee:`couchant`,dunes:`couchant`,raz:`aube`,chaine:`nuit`,"vent-arriere":`couchant`,"kraken-endormi":`nuit`,armada:`couchant`,icebergs:`aube`,dauphins:`couchant`,kraken:`nuit`,fronde:`aube`};for(let e of zy)r2[e.id]&&(e.heure=r2[e.id]);var i2={eclaireur:`eclaireur`,galion:`galion`};function a2(e){return e===`eclaireur`?Md:Nd}function o2(e,t){let n={x:Math.cos(t.cap),z:-Math.sin(t.cap)},r=e===`eclaireur`?-5:5;return{x:t.x+n.x*r,z:t.z+n.z*r,cap:t.cap}}var s2={galion:.15,eclaireur:.06},c2={eclaireur:1,galion:3};function l2(e){return 3+e/3*4}function u2(e,t){for(Math.round(t.temps*60)%6==0&&e.push({x:t.x,z:t.z,cap:t.cap,temps:t.temps,vitesse:t.vitesse});e.length>0&&t.temps-e[0].temps>3;)e.shift()}function d2(e,t,n){let r=typeof n==`number`?n:s2[n],i=0,a=xd(e.cap);for(let n=0;n+1<t.length;n++){let o=t[n],s=t[n+1];if(o.vitesse<2||s.vitesse<2)continue;let c=s.x-o.x,l=s.z-o.z,u=c*c+l*l,d=u>1e-9?Math.max(0,Math.min(1,((e.x-o.x)*c+(e.z-o.z)*l)/u)):0,f=Math.hypot(e.x-(o.x+c*d),e.z-(o.z+l*d)),p=e.temps-(o.temps+(s.temps-o.temps)*d);if(p<0||p>3)continue;let m=l2(p);if(f>=m)continue;let h=xd(s.cap),g=a.x*h.x+a.z*h.z;if(g<=0)continue;let _=r*(1-p/3)*(1-f/m)*g;_>i&&(i=_)}return i}function f2(e,t,n,r,i,a,o){let s=r.x-e.x,c=r.z-e.z,l=Math.hypot(s,c),u=t+i;if(l>=u)return!1;let d=l>1e-9?s/l:1,f=l>1e-9?c/l:0,p=u-l,m=n+a;e.x-=d*p*(a/m),e.z-=f*p*(a/m),r.x+=d*p*(n/m),r.z+=f*p*(n/m);let h=xd(e.cap),g=xd(r.cap);return(h.x*d+h.z*f)*e.vitesse>-(g.x*d+g.z*f)*r.vitesse?e.vitesse=Math.max(0,e.vitesse-a/m*5*o):r.vitesse=Math.max(0,r.vitesse-n/m*5*o),!0}function p2(e,t,n){return f2(e,Md.rayonBateau,c2.eclaireur,t,Nd.rayonBateau,c2.galion,n)}function m2(e){return{etat:Id(e.x,e.z,e.cap),enCourse:!0,sillage:[]}}function h2(e,t,n,r,i,a){let o=t.enCourse&&r.enCourse,s=o&&Math.hypot(r.etat.x-t.etat.x,r.etat.z-t.etat.z)>Md.rayonBateau+Nd.rayonBateau+.5,c=s?d2(t.etat,r.sillage,`galion`):0,l=s?d2(r.etat,t.sillage,`eclaireur`):0;return t.enCourse&&sf(t.etat,n,a,c>0?{...e,aspiration:c}:e,Md),r.enCourse&&sf(r.etat,i,a,{...e,leviersExternes:t.etat.leviers,aspiration:l>0?l:void 0},Nd),o&&p2(t.etat,r.etat,a),t.enCourse&&u2(t.sillage,t.etat),r.enCourse&&u2(r.sillage,r.etat),{eclaireur:c,galion:l}}function g2(e,t,n){let r=df(e,t,n);return Math.round(Math.max(-1,Math.min(1,-ff(e,r.x,r.z)*4))*100)/100}var _2=class{course;monde;arrivee;bloc=0;dansBloc=0;rallonge=0;constructor(e,t,n){this.course=e,this.monde=t,this.arrivee=n}suivant(e){let t=this.course.gestes[this.bloc];return t?(++this.dansBloc>=t[1]&&(this.bloc++,this.dansBloc=0),t[0]/100):this.rallonge++<600?g2(e,this.monde,this.arrivee):null}},v2=class{role;monde;arrivee;navire;gestes;sillageJoueur=[];arrive=!1;aBonPort=!1;constructor(e,t,n,r,i){this.role=e,this.monde=r,this.arrivee=i,this.gestes=new _2(t,r,i),this.navire=m2(n)}get etat(){return this.navire.etat}geste(){if(!this.navire.enCourse)return 0;let e=this.gestes.suivant(this.etat);return e===null&&this.terminer(!1),e??0}verifierArrivee(){this.navire.enCourse&&uf(this.etat,this.monde,this.arrivee)&&this.terminer(!0)}terminer(e){this.navire.enCourse=!1,this.arrive=!0,this.aBonPort=e}pas(e){let t=this.geste();this.navire.enCourse&&(sf(this.etat,t,e,this.monde,a2(this.role)),this.verifierArrivee())}finir(e){for(;!this.arrive;)this.pas(e);return this.aBonPort?this.etat.temps:null}};function y2(e,t,n,r,i,a){let o={etat:n,enCourse:!0,sillage:i.sillageJoueur},s=i.geste(),c=t===`eclaireur`?h2(e,o,r,i.navire,s,a).eclaireur:h2(e,i.navire,s,o,r,a).galion;return i.verifierArrivee(),c}function b2(e,t,n){let r=e.parcours,i=Jy(r),a=[{course:t,depart:o2(`eclaireur`,r.depart)},...n?[{course:n,depart:o2(`galion`,r.depart)}]:[]].map(({course:e,depart:t})=>{let n=m2(t),a=n.etat;return{lecteur:new _2(e,i,r.arrivee),navire:n,points:[{x:a.x,z:a.z,cap:a.cap,vitesse:0,direction:0,boueesPassees:0}],arrive:!1}}),[o,s]=a,c={etat:Id(0,-1e6,0),enCourse:!1,sillage:[]};for(;a.some(e=>e.navire.enCourse);){let e=a.map(e=>{if(!e.navire.enCourse)return 0;let t=e.lecteur.suivant(e.navire.etat);return t===null&&(e.navire.enCourse=!1),t??0});h2(i,o.navire,e[0],s?s.navire:c,e[1]??0,k1),a.forEach((t,n)=>{if(!t.navire.enCourse)return;let a=t.navire.etat;t.points.push({x:a.x,z:a.z,cap:a.cap,vitesse:a.vitesse,direction:e[n],boueesPassees:a.boueesPassees}),uf(a,i,r.arrivee)&&(t.arrive=!0,t.navire.enCourse=!1)})}let l=e=>({points:e.points,arrive:e.arrive,temps:e.navire.etat.temps,leviers:e.navire.etat.leviers});return{eclaireur:l(o),galion:s?l(s):null}}function x2(e,t,n=null){return b2(e,t,n).eclaireur.leviers}function S2(e,t){return Math.max(e,t)}function C2(e,t,n){let r=b2(e,t,n),i={eclaireur:r.eclaireur.arrive?r.eclaireur.temps:null,leviers:r.eclaireur.leviers,equipage:null};return r.galion&&(i.galion=r.galion.arrive?r.galion.temps:null,i.eclaireur!==null&&i.galion!==null&&(i.equipage=S2(i.eclaireur,i.galion))),i}var w2=(()=>{let e=new Di(new Uint8Array([90,170,255]),3,1,D);return e.minFilter=r,e.magFilter=r,e.generateMipmaps=!1,e.needsUpdate=!0,e})();function T2(e,t=0,n=0){return new is({color:e,gradientMap:w2,emissive:t,emissiveIntensity:n})}function E2(e,t){let n=document.createElement(`canvas`);n.width=e,n.height=e,t(n.getContext(`2d`),e);let r=new ua(n);return r.colorSpace=Be,r}function D2(e){let t=e;return()=>(t=t*16807%0x7fffffff)/0x7fffffff}function O2(e,t,n,r,i,a){let o=r*4.2,s=[];for(let e=0;e<=10;e++){let a=e/10;s.push([t+i*r*1.6*a*a,n+o*a,r*(1-a)**.9+.4])}e.fillStyle=a,e.beginPath(),s.forEach(([t,n,r],i)=>i===0?e.moveTo(t-r,n):e.lineTo(t-r,n));for(let t=s.length-1;t>=0;t--)e.lineTo(s[t][0]+s[t][2],s[t][1]);e.closePath(),e.fill(),e.beginPath(),e.arc(t,n,r,0,Math.PI*2),e.fill()}function k2(e,t,n,r,i,a,o,s){let c=t/2,l=D2(s);for(let i=0;i<9;i++){let a=l()*Math.PI*2,o=i===0?0:(.25+l()*.3)*c,s=c+Math.cos(a)*o,u=c+Math.sin(a)*o,d=(i===0?.75:.35+l()*.2)*c,f=e.createRadialGradient(s,u,0,s,u,d),[p,m,h]=n;f.addColorStop(0,`rgba(${p},${m},${h},${r})`),f.addColorStop(.6,`rgba(${p},${m},${h},${r*.6})`),f.addColorStop(1,`rgba(${p},${m},${h},0)`),e.fillStyle=f,e.fillRect(0,0,t,t)}e.lineCap=`round`,e.strokeStyle=i,e.lineWidth=t/170;for(let n=0;n<220;n++){let n=l()*Math.PI*2,r=Math.sqrt(l())*c*.8,i=c+Math.cos(n)*r,a=c+Math.sin(n)*r,o=t/64*(.6+l()*.8);e.beginPath(),e.moveTo(i-o,a),e.quadraticCurveTo(i,a-o*.45,i+o,a),e.stroke()}for(let n=0;n<o;n++){let n=l()*Math.PI*2,r=Math.sqrt(l())*c*.62;O2(e,c+Math.cos(n)*r,c+Math.sin(n)*r-c*.08,t/150*(.8+l()*.7),l()-.5,a)}}var A2=E2(256,(e,t)=>k2(e,t,[8,34,104],.36,`rgba(4,22,70,0.32)`,`rgba(250,253,255,0.85)`,26,7)),j2=E2(256,(e,t)=>k2(e,t,[110,232,226],.34,`rgba(255,255,255,0.28)`,`rgba(255,255,255,0.92)`,40,19)),M2=E2(256,(e,t)=>{let n=t/2,r=e.createRadialGradient(n,n,n*.6,n,n,n);r.addColorStop(0,`rgba(255,255,255,0)`),r.addColorStop(.42,`rgba(255,255,255,0.75)`),r.addColorStop(.55,`rgba(230,252,255,0.35)`),r.addColorStop(1,`rgba(230,252,255,0)`),e.fillStyle=r,e.fillRect(0,0,t,t);let i=D2(31);for(let r=0;r<90;r++){let r=i()*Math.PI*2,a=n*(.8+(i()-.3)*.18);e.fillStyle=`rgba(255,255,255,${(.5+i()*.45).toFixed(2)})`,e.beginPath(),e.ellipse(n+Math.cos(r)*a,n+Math.sin(r)*a,t*(.008+i()*.014),t*(.005+i()*.006),r+Math.PI/2,0,Math.PI*2),e.fill()}});function N2(e){let t=Math.floor(e*0x9e3779b1)>>>0||1;return()=>(t^=t<<13,t^=t>>>17,t^=t<<5,(t>>>0)/4294967296)}var P2=new ns({uniforms:{uTemps:{value:0},uForce:{value:1}},vertexShader:`attribute float phase; uniform float uTemps; varying float vEclat;
    void main(){
      vec4 mv = modelViewMatrix * vec4(position, 1.0);
      // Chaque éclat brille un court instant, puis s'éteint (pas tous en même temps).
      float c = fract(uTemps * 0.35 + phase);
      vEclat = pow(max(0.0, 1.0 - abs(c - 0.5) * 8.0), 1.5);
      gl_PointSize = (1.0 + 4.5 * vEclat) * 300.0 / max(1.0, -mv.z) ;
      gl_Position = projectionMatrix * mv;
    }`,fragmentShader:`uniform float uForce; varying float vEclat;
    void main(){
      vec2 d = abs(gl_PointCoord - 0.5) * 2.0;
      // Étoile à quatre branches fines et un cœur rond.
      float etoile = max(max(0.0, 1.0 - d.x * 9.0) * (1.0 - d.y), max(0.0, 1.0 - d.y * 9.0) * (1.0 - d.x));
      float coeur = max(0.0, 1.0 - length(d) * 2.2);
      float a = (etoile + coeur) * vEclat * uForce * 0.45;
      if (a < 0.01) discard;
      gl_FragColor = vec4(1.0, 1.0, 1.0, a);
    }`,transparent:!0,depthWrite:!1,blending:2});function F2(e,t,n){let r=N2(t);for(let e=0;e<4;e++)r();let i=[],a=[],o=(e,t,n)=>i.push(...e,...t,...n),s=(t,n,i,s,c,l=0)=>{let u=[],d=[],f=r()*Math.PI*2;for(let e=0;e<s;e++)u.push(f+(e+(r()-.5)*.5)/s*Math.PI*2),d.push(i*(.72+r()*.28));let p=c.map(([i,a],o)=>u.map((s,u)=>{let f=i+(o===c.length-1?(r()-.5)*e*.08:(r()-.5)*e*.03);return[t+Math.cos(s)*d[u]*a+l*Math.max(0,f),f,n+Math.sin(s)*d[u]*a]}));for(let e=0;e+1<p.length;e++)for(let t=0;t<s;t++){let n=p[e][t],r=p[e][(t+1)%s],i=p[e+1][(t+1)%s],a=p[e+1][t];o(n,i,r),o(n,a,i)}let m=p[p.length-1],h=[0,0,0];for(let e of m)for(let t=0;t<3;t++)h[t]+=e[t]/s;h[1]+=e*(.02+r()*.05);for(let e=0;e<s;e++)o(h,m[(e+1)%s],m[e]);a.push(h);for(let e=0;e<s;e+=2)a.push(m[e])},c=e,l=-1.6;if(n===0){let e=c*(.38+r()*.14);s(0,0,c*.97,5+Math.floor(r()*3),[[l,1.03],[e*.6,1],[e,.97]],0),s((r()-.5)*c*.4,(r()-.5)*c*.4,c*.5,4,[[e-.3,1],[e+c*.22,.94]])}else if(n===1){let e=r()*Math.PI;s(Math.cos(e)*c*.25,Math.sin(e)*c*.25,c*.7,4,[[l,1.03],[c*.75,.97],[c*.95,.8]]),s(-Math.cos(e)*c*.35,-Math.sin(e)*c*.35,c*.6,5,[[l,1.03],[c*.45,.95],[c*.58,.75]])}else if(n===2)s(0,0,c*.96,6,[[l,1.03],[c*.22,.97]]),s((r()-.5)*c*.4,(r()-.5)*c*.4,c*.5,4,[[0,1],[c*.8,.7],[c*1.35,.2]],(r()-.5)*.25);else{s(0,0,c*.96,6,[[l,1.03],[c*.25,.96]]);let e=r()*Math.PI;for(let[t,n]of[[1,1],[-1,.7]])s(Math.cos(e)*c*.44*t,Math.sin(e)*c*.44*t,c*.42,4,[[0,1],[c*n*.7,.92],[c*n,.6]])}let u=new Fr;u.setAttribute(`position`,new B(i,3)),u.computeVertexNormals();let d=u.getAttribute(`normal`),f=[],p=new z(0xf6fcff),m=new z(0xc9ecfb),h=new z(7328742),g=new z;for(let e=0;e<d.count;e++){let t=i[e*3+1];g.copy(m).lerp(h,1-Math.min(1,Math.max(0,(t+.2)/(c*.25)))),g.lerp(p,Math.min(1,Math.max(0,(d.getY(e)-.55)/.3))),f.push(g.r,g.g,g.b)}u.setAttribute(`color`,new B(f,3));let _=new V(u,new is({color:0xffffff,vertexColors:!0,gradientMap:w2,emissive:0x9fdcff,emissiveIntensity:.2})),v=[],y=[];for(let e of a)e[1]<c*.2||r()<.4||(v.push(e[0],e[1]+.05,e[2]),y.push(r()));if(v.length){let e=new Fr;e.setAttribute(`position`,new B(v,3)),e.setAttribute(`phase`,new B(y,1));let t=new sa(e,P2);t.renderOrder=3,_.add(t)}return _}function I2(e,t){let n=new op,r=N2(t+.5),i=t=>e*.1*Math.sqrt(Math.max(0,1-(t/e)**2)),a=(t,n)=>{let a=r()*Math.PI*2,o=e*(t+r()*(n-t));return[Math.cos(a)*o,i(o),Math.sin(a)*o]};for(let e=0;e<3;e++){let[e,t,i]=a(.05,.45);n.ajouter(u4,8378600,U(e,t+.02,i,0,r()*3,0,1.2+r()*1.5,.05,.8+r()).clone(),0xc8f4ff,1)}for(let e=0;e<4;e++){let[e,t,i]=a(.3,.6);for(let a=0;a<4;a++)n.ajouter(Pp,4033114,U(e+(r()-.5)*1.2,t+.08,i+(r()-.5)*1.2,0,r()*3,0,.5,.12,.22).clone(),7126906,.9)}for(let e=0;e<4;e++){let[t,r,i]=a(.1,.55);if(e%2==0)for(let a=0;a<5;a++){let o=a/5*Math.PI*2+e;n.ajouter(Pp,0xff7a4a,U(t+Math.cos(o)*.28,r+.06,i+Math.sin(o)*.28,0,-o,0,.34,.06,.12).clone(),0xffa07a,1)}else n.ajouter(Pp,0xfff0dc,U(t,r+.05,i,0,e,0,.22,.1,.3).clone(),0xffffff,1)}{let[e,t,r]=a(.15,.4);n.ajouter(Pp,0xe0453a,U(e,t+.18,r,0,0,0,.42,.22,.32).clone(),0xff7a5c,.85);for(let i of[-1,1])n.ajouter(Pp,0xe0453a,U(e+i*.48,t+.25,r+.3,0,0,0,.16,.14,.2).clone(),0xff7a5c,.9),n.ajouter(Pp,2038314,U(e+i*.12,t+.42,r+.22,0,0,0,.05,.05,.05).clone(),2038314,1)}if(e>20){let[e,t,i]=a(.1,.3),o=U(e,t+.15,i,0,r()*6,0).clone(),s=e=>new on().multiplyMatrices(o,e);n.ajouter(d4,5917256,s(U(0,0,0,0,0,0,.22,.2,3)),9071194,.9),n.ajouter(d4,5917256,s(U(0,0,-1.2,0,0,0,1.6,.18,.2)),9071194,.9),n.ajouter(new Ko(.9,.12,5,12,Math.PI).rotateX(-Math.PI/2),5917256,s(U(0,0,1,0,Math.PI,0)),9071194,.9),n.ajouter(new Ko(.3,.07,5,10),5917256,s(U(0,0,-1.65,Math.PI/2,0,0)),9071194,.9)}return n.maillages()}var L2=9,R2=new L,z2=new gn,B2=new Ft,V2=new L,H2=new on,U2=(()=>{let e=new op;e.ajouter(new _a(.55,.55,1.3,10).rotateZ(Math.PI/2),0xb5803e,U(0,0,0).clone(),0xe0aa5c,.85);for(let t of[-.42,.42])e.ajouter(new _a(.6,.6,.12,10).rotateZ(Math.PI/2),0xd9a33a,U(t,0,0).clone(),0xffd36a,.9);let t=new op;t.ajouter(new ma(.5,.16,3.2),0x9a6a3c,U(0,0,0).clone(),0xc89660,.85),t.ajouter(new ma(.5,.16,2.2),9067058,U(.55,0,.3,0,.12,0).clone(),0xb5844e,.85);let n=new op;n.ajouter(new ma(1.2,1,1.2),0xb5803e,U(0,.1,0).clone(),0xe0aa5c,.85);for(let e of[-.25,.45])n.ajouter(new ma(1.26,.14,1.26),9067058,U(0,e,0).clone(),0xb07a48,.9);return[e,t,n].map(e=>e.maillages()[0].geometry)})();function W2(e,t,n=1){let r=new V(new ga(e,48).rotateX(-Math.PI/2),new pi({map:t,transparent:!0,opacity:n,depthWrite:!1}));return r.renderOrder=1,r}var G2=0xff3b30,K2=3331915,q2=0xffa21a,J2=.5,Y2=1.5,X2=[0xffc23a,4892927,0xc77cf5,6280074],Z2=new Ko(.42,.13,6,12).scale(1.35,1,1),Q2=new is({color:4869980,gradientMap:w2,emissive:1711398,emissiveIntensity:.3});function $2(e,t){let n=new R,r=new R,i=Math.max(6,Math.round(e/.92)),a=new Ii(Z2,Q2,i),o=new on,s=new Ft,c=new gn;for(let t=0;t<i;t++){let n=(t+.5)/i,r=-e/2+n*e,l=1.5-1.2*(1-(2*n-1)**2),u=-2.4*(2*n-1)*2/e;c.set(t%2?Math.PI/2:0,0,Math.atan(u)),o.compose(new L(r,l,0),s.setFromEuler(c),new L(1,1,1)),a.setMatrixAt(t,o)}r.add(a),n.add(r);let l=[];for(let r of[-1,1]){let i=new R;i.position.x=r*e/2,i.add(...c4(r,t));let a=T2(G2,G2,1.1);l.push(a);let o=new V(new _a(.62,.62,1.15,8),a);o.position.y=e4+1.05,i.add(o),n.add(i)}return{groupe:n,barrage:r,feux:l,hauteur:0}}var e4=5.2,t4=0xe2bf9c,n4=0xfbe3c6,r4=0xd3a884,i4=9067058,a4=0xb07a48,o4=3948362,s4=6975100;function c4(e,t){let n=new op,r=1.35;for(let t=0;t<4;t++){let r=t*1.7+e;n.ajouter(Xp,G.galet,U(Math.cos(r)*1.6,-.2,Math.sin(r)*1.6,0,r,0,1,.8+t%2*.35,.9).clone(),G.galetHaut,.8)}n.ajouter(Pp,G.mousse,U(Math.cos(e+1.7)*1.7,.75,Math.sin(e+1.7)*1.7,0,0,0,.7,.25,.6).clone(),G.mousseHaut,.9),n.ajouter(l4,r4,U(0,.3,0,0,0,0,1.8,1.2,1.8).clone(),t4,.8),n.ajouter(u4,t4,U(0,3,0,0,0,0,r,4.4,r).clone(),n4,.8);for(let e=0;e<3;e++){let t=1.4+e*1.15;for(let r=0;r<7;r++){let i=(r+e%2*.5)/7*Math.PI*2,a=(e*7+r*3)%5;n.ajouter(d4,a===0?n4:a===3?r4:t4,U(Math.sin(i)*1.37,t,Math.cos(i)*1.37,0,i,0,1,.92,.14).clone(),n4,.85)}}n.ajouter(l4,r4,U(0,5.1000000000000005,0,Math.PI,0,0,1.7000000000000002,.6,1.7000000000000002).clone(),t4,.85),n.ajouter(u4,t4,U(0,5.5,0,0,0,0,1.75,.5,1.75).clone(),n4,.85);for(let e=0;e<6;e++){let t=e/6*Math.PI*2+.26;n.ajouter(d4,t4,U(Math.sin(t)*1.55,6.15,Math.cos(t)*1.55,0,t,0,.8,.8,.45).clone(),n4,.8)}n.ajouter(u4,o4,U(0,5.65,0,0,0,0,.85,.25,.85).clone(),s4,.9);for(let e=0;e<4;e++){let t=e/4*Math.PI*2+Math.PI/4;n.ajouter(d4,o4,U(Math.sin(t)*.72,6.25,Math.cos(t)*.72,0,t,0,.13,1.3,.13).clone(),s4,.9)}n.ajouter(f4,o4,U(0,7.25,0,0,Math.PI/4,0,1.05,.8,1.05).clone(),s4,.85),n.ajouter(Pp,0xf0b72a,U(0,7.75,0,0,0,0,.18,.18,.18).clone(),0xffe9a0,1),n.ajouter(p4,o4,U(-e*1.5,1.5,0,0,Math.PI/2,0,1,1,1).clone(),s4,.9),n.ajouter(d4,o4,U(-e*1.4000000000000001,1.95,0,0,0,0,.3,.35,.5).clone(),s4,.9);let i=n.maillages(),a=new is({map:g4(t??0xe0453a),gradientMap:w2,alphaTest:.5,side:2});for(let e of[-1,1]){let t=new V(m4,a);t.position.set(0,3.6500000000000004,e*1.4200000000000002),t.rotation.y=e>0?0:Math.PI,i.push(t)}return i}var l4=new _a(1,1.12,1,16),u4=new _a(1,1,1,16),d4=new ma(1,1,1),f4=new va(1,1,4),p4=new Ko(.45,.13,6,12),m4=(()=>{let e=new Vo(1.3,2.2,4,4),t=e.attributes.position;for(let e=0;e<t.count;e++)t.setZ(e,.12*Math.cos(t.getX(e)/.65*Math.PI*.5)*(.4+.6*(1.1-t.getY(e))/2.2));return e.computeVertexNormals(),e})(),h4=new Map;function g4(e){let t=h4.get(e);if(t)return t;let n=`#`+e.toString(16).padStart(6,`0`);return t=E2(128,(e,t)=>{e.clearRect(0,0,t,t);let r=()=>{e.beginPath(),e.moveTo(t*.2,0),e.lineTo(t*.8,0),e.lineTo(t*.8,t*.8),e.lineTo(t*.5,t),e.lineTo(t*.2,t*.8),e.closePath()};e.fillStyle=`#f5c84a`,r(),e.fill(),e.save(),e.translate(t*.5,t*.47),e.scale(.82,.9),e.translate(-t*.5,-t*.47),e.fillStyle=n,r(),e.fill(),e.restore(),_4(e,t*.5,t*.4,t*.55)}),h4.set(e,t),t}function _4(e,t,n,r){e.strokeStyle=`#fff`,e.lineWidth=r*.1,e.lineCap=`round`,e.beginPath(),e.moveTo(t-r*.3,n+r*.12),e.lineTo(t+r*.3,n+r*.52),e.stroke(),e.beginPath(),e.moveTo(t+r*.3,n+r*.12),e.lineTo(t-r*.3,n+r*.52),e.stroke(),e.fillStyle=`#fff`,e.beginPath(),e.arc(t,n,r*.24,0,Math.PI*2),e.fill(),e.fillRect(t-r*.14,n+r*.1,r*.28,r*.18),e.fillStyle=`#2a2230`,e.beginPath(),e.arc(t-r*.09,n,r*.065,0,Math.PI*2),e.arc(t+r*.09,n,r*.065,0,Math.PI*2),e.fill()}function v4(e){return new V(new Vo(3.6,2.4,10,3).translate(1.8,-1.2,0).rotateY(Math.PI/2),new is({map:b4(e),gradientMap:w2,alphaTest:.5,side:2}))}var y4=new Map;function b4(e){let t=y4.get(e);return t||(t=E2(128,(t,n)=>{t.clearRect(0,0,n,n),t.fillStyle=`#`+e.toString(16).padStart(6,`0`),t.beginPath(),t.moveTo(0,n*.08),t.lineTo(n,n*.08),t.lineTo(n*.72,n*.5),t.lineTo(n,n*.92),t.lineTo(0,n*.92),t.closePath(),t.fill(),_4(t,n*.36,n*.36,n*.5)}),y4.set(e,t),t)}var x4=1.4;function S4(e,t){let n=((t+e.phase)%e.periode+e.periode)%e.periode;return n<e.duree?0:e.periode-n}var C4=E2(128,(e,t)=>{let n=t/2,r=e.createRadialGradient(n,n,0,n,n,n);r.addColorStop(0,`rgba(40,8,70,0.85)`),r.addColorStop(.45,`rgba(52,12,92,0.7)`),r.addColorStop(.75,`rgba(70,20,120,0.35)`),r.addColorStop(1,`rgba(70,20,120,0)`),e.fillStyle=r,e.fillRect(0,0,t,t)}),w4=E2(128,(e,t)=>{let n=t/2,r=e.createRadialGradient(n,n,0,n,n,n);r.addColorStop(0,`rgba(255,255,255,0.85)`),r.addColorStop(.55,`rgba(235,250,255,0.55)`),r.addColorStop(1,`rgba(235,250,255,0)`),e.fillStyle=r,e.fillRect(0,0,t,t)}),T4=E2(128,(e,t)=>{let n=t/2,r=e.createRadialGradient(n,n,0,n,n,n*.95);r.addColorStop(0,`rgba(10,20,46,0.78)`),r.addColorStop(.6,`rgba(10,20,46,0.62)`),r.addColorStop(.84,`rgba(10,20,46,0.42)`),r.addColorStop(1,`rgba(10,20,46,0)`),e.fillStyle=r,e.beginPath(),e.arc(n,n,n*.95,0,Math.PI*2),e.fill()});function E4(e,t){let n=e*3.2,r=t,i=new ka([new L(0,-2,0),new L(e*(.18-.08*r),n*.42,0),new L(e*(.08-.06*r),n*.8,0),new L(-e*(.4+.08*r),n*(1-.02*r),0),new L(-e*(.78+.02*r),n*(.84-.02*r),0),new L(-e*(.74-.2*r),n*(.68-.02*r),0)]),a=t=>e*.44*(t>=1?0:(1-.86*t**.9)*(1+.06*Math.sin(t*30))),o=new z(0x9a3fd6),s=new z(0xc77cf5),c=new z(0xff8cc8),l=new z,u=[],d=[],f=[],p=new L,m=new L,h=new L,g=[];for(let e=0;e<=44;e++){let t=e/44;i.getPointAt(Math.min(t,.999),p),i.getTangentAt(Math.min(t,.999),m);let n=-m.y,r=m.x,f=Math.hypot(n,r)||1;g.push({centre:p.clone(),ventre:new L(n/f,r/f,0)});let _=a(t);for(let e=0;e<=14;e++){let i=e/14*Math.PI*2;h.set(n/f*Math.cos(i),r/f*Math.cos(i),Math.sin(i)),u.push(p.x+h.x*_,p.y+h.y*_,p.z+h.z*_);let a=Pt.smoothstep(Math.cos(i),-.3,.4);l.copy(o).lerp(s,t*.8).lerp(c,a).multiplyScalar(.82+.18*Math.min(1,t*2.5)),d.push(l.r,l.g,l.b)}}for(let e=0;e<44;e++)for(let t=0;t<14;t++){let n=e*15+t,r=n+14+1;f.push(n,r,n+1,r,r+1,n+1)}let _=new Fr;_.setAttribute(`position`,new B(u,3)),_.setAttribute(`color`,new B(d,3)),_.setIndex(f),_.computeVertexNormals();let v=[_.toNonIndexed()],y=new _a(1,.8,.45,12).toNonIndexed().deleteAttribute(`uv`),b=new Go(.62,10,6,0,Math.PI*2,0,Math.PI/2).toNonIndexed().deleteAttribute(`uv`),x=(e,t)=>{let n=new z(t),r=e.attributes.position.count;return e.setAttribute(`color`,new B(Array.from({length:r*3},(e,t)=>[n.r,n.g,n.b][t%3]),3)),e},S=new L(0,1,0),C=new Ft,w=new on;for(let e=0;e<15;e++){let t=.1+e*.055,{centre:n,ventre:r}=g[Math.round(t*44)],i=(e%2==0?1:-1)*.42,o=new L(r.x*Math.cos(i),r.y*Math.cos(i),Math.sin(i)),s=a(t),c=s*.27;C.setFromUnitVectors(S,o),w.compose(n.clone().addScaledVector(o,s*.97),C,new L(c,c,c)),v.push(x(y.clone().applyMatrix4(w),0xffa8d4)),w.compose(n.clone().addScaledVector(o,s*.97+c*.24),C.clone().multiply(new Ft().setFromAxisAngle(new L(1,0,0),Math.PI)),new L(c*.85,c*.3,c*.85)),v.push(x(b.clone().applyMatrix4(w),0xb02a74))}let T=jf(v);return v.forEach(e=>e.dispose()),y.dispose(),b.dispose(),_.dispose(),T}function D4(e){let t=E4(e,0),n=E4(e,1);t.morphAttributes.position=[n.attributes.position],t.morphAttributes.normal=[n.attributes.normal];let r=new V(t,new is({vertexColors:!0,gradientMap:w2,emissive:3805013,emissiveIntensity:.35}));return r.updateMorphTargets(),r}function O4(e,t){let n=new zo([[.7,-.2],[.85,.25],[.98,.6],[1.15,.9],[1.3,1.02],[1.42,.96],[1.44,.84]].map(([t,n])=>new I(t*e,n)),36),r=n.attributes.position;for(let e=0;e<r.count;e++){let n=r.getY(e);if(n<.3)continue;let i=Math.atan2(r.getZ(e),r.getX(e));r.setY(e,n+(n-.3)*.9*(.5+.5*Math.cos(i*t)))}n.computeVertexNormals();let i=new V(n,new is({color:0xffffff,gradientMap:w2,emissive:0xd8f4ff,emissiveIntensity:.4,transparent:!0,opacity:.95,side:2,depthWrite:!1}));return i.visible=!1,i}var k4=(()=>{let e=new Go(1,12,8),t=e.attributes.position,n=[],r=new z(0xd9c4ff),i=new z(0xf4ecff),a=new z;for(let e=0;e<t.count;e++){let o=t.getX(e),s=t.getY(e),c=t.getZ(e),l=Math.max(0,o*-.35+s*.85+c*.4);a.copy(r).lerp(i,Math.max(0,s)*.5).lerp(new z(0xffffff),l**6),n.push(a.r,a.g,a.b)}return e.setAttribute(`color`,new B(n,3)),e})(),A4=new pi({vertexColors:!0,transparent:!0,opacity:.75,depthWrite:!1}),j4=18,M4=(()=>{let e=41,t=()=>(e=e*16807%0x7fffffff)/0x7fffffff;return Array.from({length:j4},()=>{let e=t()*Math.PI*2,n=Math.sqrt(t())*.95;return{x:Math.cos(e)*n,z:Math.sin(e)*n,phase:t(),taille:.35+t()*.65,vitesse:1.1+t()*.9}})})();function N4(e){let t=Math.sin(e*12.9898+4.1)*43758.5453;return t-Math.floor(t)}var P4=(()=>{let e=[];for(let t=0;t<7;t++){let n=t/7*Math.PI*2+.3,r=.75+.25*Math.sin(t*2.7);e.push(new Go(1,8,6).scale(.22,.5*r,.22).translate(0,.5*r,0).rotateZ(-.5).rotateY(n).translate(Math.cos(n)*.55,0,-Math.sin(n)*.55))}return e.push(new Go(1,10,6).scale(.38,.6,.38).translate(0,.45,0)),jf(e)})(),F4=new pi({color:0xffffff,transparent:!0,opacity:.85,depthWrite:!1}),I4=new on,L4=new L,R4=new Ft,z4=new L;function B4(e,t,n,r){let i=((e+n)%t+t)%t,a=[],o=-3.4,s=(e,t,n,r,s)=>{let c=(i-e)/t,l=n-o,u=Math.min(.99,3.4/l),d=(1-Math.sqrt(1-u))/2;for(let n of[d,1-d])a.push({age:i-(e+n*t),dz:r*(.5-n),force:s});return c<0||c>1?null:{y:o+l*4*c*(1-c),dz:r*(.5-c),tangage:.55*Math.atan2(l*4*(1-2*c),r)}},c=-1.1*r+-3*(1-r),l=s(0,1.1,c,7,0)??s(1.7,1.1,c,7,0)??s(3.5,1.5,o+5.4*r,15,1),u=a.slice(4);return{y:l?.y??-5,dz:l?.dz??0,tangage:l?.tangage??0,gerbes:u}}var V4=5604536,H4=0xf7f3e8,U4=0xa8c6e6;function W4(e,t){if(t<=e[0][0])return e[0][1];for(let n=1;n<e.length;n++){let[r,i]=e[n],[a,o]=e[n-1];if(t<=r){let e=(t-a)/(r-a);return o+(i-o)*e*e*(3-2*e)}}return e[e.length-1][1]}function G4(){let e=4.6,t=new z(V4),n=new z(U4),r=new z(H4),i=new z,a=[[0,.07],[.06,.11],[.085,.15],[.13,.3],[.22,.44],[.38,.5],[.58,.36],[.78,.14],[.9,.07],[1,.05]],o=[[0,.06],[.06,.1],[.085,.16],[.12,.42],[.22,.56],[.38,.6],[.58,.45],[.78,.22],[.9,.13],[1,.08]],s=e=>.18*Math.sin(Math.PI*e)-.16*(1-W4([[.06,0],[.13,1]],e)),c=[],l=[],u=[];for(let u=0;u<=40;u++){let d=u/40,f=W4(a,d),p=W4(o,d),m=s(d);for(let a=0;a<=16;a++){let o=a/16*Math.PI*2,s=Math.cos(o)*f,u=Math.sin(o),h=m+u*p*(u<0?.85:1);c.push(s,h,(d-.5)*e);let g=-.25+.35*d;l.push(...(u<g-.25?i.copy(r):u<g+.1?i.copy(n):i.copy(t)).toArray())}}for(let e=0;e<40;e++)for(let t=0;t<16;t++){let n=e*17+t,r=n+16+1;u.push(n,n+1,r,n+1,r+1,r)}let d=new Fr;d.setAttribute(`position`,new B(c,3)),d.setAttribute(`color`,new B(l,3)),d.setIndex(u),d.computeVertexNormals();let f=[d.toNonIndexed()],p=(e,t)=>{let n=e.index?e.toNonIndexed():e;n.deleteAttribute(`uv`),n.deleteAttribute(`normal`),n.computeVertexNormals();let r=[];for(let e=0;e<n.attributes.position.count;e++)r.push(t.r,t.g,t.b);n.setAttribute(`color`,new B(r,3)),f.push(n)},m=t=>(t-.5)*e,h=.45,g=new Xa;g.moveTo(-.55,0),g.bezierCurveTo(-.25,.55,.1,.95,.6,1.05),g.bezierCurveTo(.3,.75,.25,.35,.45,0),g.closePath();let _=new Fo(g,{depth:.08,bevelEnabled:!0,bevelThickness:.03,bevelSize:.03,bevelSegments:1,curveSegments:6});_.scale(.95,.8,1).translate(0,0,-.04).rotateY(-Math.PI/2).translate(0,s(h)+W4(o,h)-.08,m(h)),p(_,t);let v=new Xa;v.moveTo(0,-.08),v.bezierCurveTo(.35,-.05,.75,.15,.95,.5),v.bezierCurveTo(.6,.38,.3,.3,0,.12),v.closePath();for(let e of[-1,1]){let n=new Fo(v,{depth:.05,bevelEnabled:!0,bevelThickness:.025,bevelSize:.025,bevelSegments:1,curveSegments:6});n.translate(0,0,-.025).rotateX(Math.PI/2).scale(e*1.25,1,1.25).translate(0,s(1),m(1)-.1),p(n,t),p(new Go(1,8,5).scale(.42,.05,.17).rotateY(-e*.7).rotateZ(e*.55).translate(e*(W4(a,.3)+.12),s(.3)-.3,m(.3)),t);let r=.17,o=.07,c=W4(a,r)*.93;p(new Go(o,8,6).translate(e*c,s(r)+.02,m(r)),i.setHex(1778224).clone()),p(new Go(o*.38,5,4).translate(e*(c+o*.5),s(r)+.02+o*.4,m(r)-o*.35),i.setHex(0xffffff).clone()),p(new Go(1,6,4).scale(.02,.02,.3).rotateX(-.35).translate(e*W4(a,.09)*.95,s(.09)-.06,m(.09)+.05),i.setHex(2766160).clone())}let y=jf(f.map(e=>(e.deleteAttribute(`uv`),e))),b=new is({color:0xffffff,vertexColors:!0,gradientMap:w2,emissive:2772864,emissiveIntensity:.18,side:2}),x=new R;return x.add(new V(y,b)),x}var K4=9,q4=26,J4=(()=>{let e=77,t=()=>(e=e*16807%0x7fffffff)/0x7fffffff;return Array.from({length:q4},(e,n)=>{let r=n/q4*Math.PI*2+t()*.4,i=2.5+t()*5.5;return{x:Math.cos(r)*i,y:7+t()*11,z:Math.sin(r)*i,taille:.5+t()*.7}})})(),Y4=22,X4=new on,Z4=class{monde;groupe=new R;hautsFonds=[];risees=[];chaines=[];leviers=[];mobiles=[];glaces=[];riseesMer=[];debris=[];debrisMaillages=[];dangers=[];dauphins=[];constructor(e,t=[]){this.monde=e;for(let t of e.hautsFonds??[]){let e=null,n=null;if(t.emerge!==void 0){let r=new Go(t.rayon,40,12).scale(1,.1,1),i=r.attributes.position;for(let e=0;e<i.count;e++){let n=Math.atan2(i.getZ(e),i.getX(e)),r=1+.08*Math.sin(n*3+t.x)+.05*Math.sin(n*7+t.z);i.setX(e,i.getX(e)*r),i.setZ(e,i.getZ(e)*r)}r.computeVertexNormals();let a=new z(0xffe3a3),o=new z(0xd9a866),s=[],c=new z;for(let e=0;e<i.count;e++){let n=i.getY(e)/(t.rayon*.1),r=.5+.5*Math.sin(i.getX(e)*.35+t.z)*Math.sin(i.getZ(e)*.29+t.x);c.copy(o).lerp(a,Math.min(1,Math.max(0,(n-.55)/.3))*(.82+.18*r)),s.push(c.r,c.g,c.b)}r.setAttribute(`color`,new B(s,3)),e=new V(r,new is({color:0xffffff,vertexColors:!0,gradientMap:w2,emissive:7031326,emissiveIntensity:.25})),e.position.set(t.x,-t.rayon*.1-1,t.z),this.groupe.add(e),e.add(...I2(t.rayon,t.x*.37+t.z*.11));let l=new Ho(.75,1.25,72,1).rotateX(-Math.PI/2),u=l.attributes.position;for(let e=0;e<u.count;e++){let n=Math.atan2(u.getZ(e),u.getX(e)),r=1+.08*Math.sin(n*3+t.x)+.05*Math.sin(n*7+t.z);u.setX(e,u.getX(e)*r),u.setZ(e,u.getZ(e)*r)}n=new V(l,new pi({map:M2,transparent:!0,opacity:0,depthWrite:!1})),n.renderOrder=1,n.position.set(t.x,.3,t.z),n.visible=!1,this.groupe.add(n)}this.hautsFonds.push({emerge:e,anneau:n})}for(let t of e.risees??[]){let e=t.sorte===`dauphins`,n=W2(t.rayon,e?j2:A2,.9);n.visible=e,n.rotation.y=Math.atan2(-t.vx,-t.vz),this.groupe.add(n),this.risees.push(n);let r=null;if(e){r=new R;let e=[[0,-.35],[-.32,.05],[.3,.12],[-.05,.45],[.5,-.3]];e.forEach(([e,n],i)=>{let a=G4();a.position.set(e*t.rayon,-5,n*t.rayon),a.userData.x=e*t.rayon,a.userData.z=n*t.rayon;let o=N4(i*3.1+this.dauphins.length*17.7),s=N4(i*7.3+this.dauphins.length*5.9+1);a.userData.periode=6.4+1.8*s,a.userData.phase=o*a.userData.periode,a.scale.setScalar(1.6),r.add(a)});let n=new Ii(P4,F4,e.length*2);n.frustumCulled=!1,r.userData.gerbes=n,r.add(n),r.rotation.y=Math.atan2(-t.vx,-t.vz),this.groupe.add(r)}this.dauphins.push(r)}for(let[t,n]of(e.portes??[]).entries()){let r=(e.leviers??[]).findIndex(e=>e.porte===t),i=$2(n.longueur,r>=0?X2[t%X2.length]:null);i.groupe.position.set(n.x,0,n.z);let a=xd(n.angle);i.groupe.rotation.y=Math.atan2(-a.z,a.x),this.groupe.add(i.groupe),this.chaines.push(i)}for(let t of e.leviers??[]){let e=new R;e.position.set(t.x,0,t.z);let n=t.porte===void 0?0xffc23a:X2[t.porte%X2.length],r=new pi({color:0xffd24a,transparent:!0,opacity:.75,depthWrite:!1}),i=new V(new Ko(t.rayon,.22,6,48),r);i.rotation.x=-Math.PI/2,i.position.y=.35,e.add(i);let a=T2(0xffc23a,0xffa21a,.6);if(t.porte===void 0){let t=new op,n=-.7;t.ajouter(l4,r4,U(n,.35,0,0,Math.PI/8,0,2.1,.9,2.1).clone(),t4,.8),t.ajouter(u4,t4,U(n,.9,0,0,Math.PI/8,0,1.9,.3,1.9).clone(),n4,.85);for(let e=0;e<8;e++){let r=e/8*Math.PI*2+Math.PI/8;t.ajouter(d4,e%3?t4:n4,U(n+Math.sin(r)*2.02,.5,Math.cos(r)*2.02,0,r,0,1.2,.5,.16).clone(),n4,.85)}let r=1.05;for(let[e,i]of[[-1.05,-1.05],[r,-1.05],[-1.05,r],[r,r]])t.ajouter(d4,i4,U(n+e,3.15,i,0,0,0,.28,4.3,.28).clone(),a4,.85),t.ajouter(d4,a4,U(n+e*.78,4.75,i,0,0,Math.sign(e)*.75,.16,.9,.16).clone(),0xd09a62,.9);for(let e of[-1.05,r])t.ajouter(d4,a4,U(n,5.3,e,0,0,0,2.5,.26,.3).clone(),0xd09a62,.9);for(let e of[-1.05,r])t.ajouter(d4,a4,U(n+e,5.3,0,0,0,0,.3,.26,2.5).clone(),0xd09a62,.9);for(let e of[-1.05,r])t.ajouter(d4,a4,U(n,1.75,e,0,0,0,2.1,.14,.14).clone(),0xd09a62,.9);t.ajouter(d4,a4,U(-1.75,1.75,0,0,0,0,.14,.14,2.1).clone(),0xd09a62,.9),t.ajouter(d4,0xa8443c,U(n,5.55,0,0,0,0,2.9,.18,2.9).clone(),0xc85a4c,.85),t.ajouter(f4,0xd8524a,U(n,6.75,0,0,Math.PI/4,0,2.15,2.3,2.15).clone(),0xff8a6e,.75),t.ajouter(Pp,0xffc23a,U(n,8,0,0,0,0,.28,.28,.28).clone(),0xfff0a0,1),e.add(...t.maillages());let i=new R;i.position.set(n,5.15,0),i.name=`pivot`;let a=new V(new zo([[0,.12],[.18,.1],[.3,-.05],[.45,-.3],[.52,-.75],[.66,-1.2],[.92,-1.52],[.97,-1.62],[.9,-1.68],[0,-1.6]].map(([e,t])=>new I(e,t)),24),T2(0xffc23a,0xb87a10,.35)),o=new V(new Ko(.16,.06,6,10),T2(0xd99a20));o.position.y=.2;let s=new V(new Go(.2,8,6),T2(o4));s.position.y=-1.55;let c=new V(new _a(.045,.045,1.9,5),T2(0xd8b27a));c.position.y=-2.45,i.add(a,o,s,c),e.add(i)}else{let t=new R;t.name=`cabestan`,t.position.set(-.5,1.1,.3),t.scale.setScalar(1.45);let r=new op;r.ajouter(u4,i4,U(0,.75,0,0,0,0,.55,1.5,.55).clone(),a4,.75);for(let e of[.25,1.2])r.ajouter(u4,o4,U(0,e,0,0,0,0,.6,.14,.6).clone(),s4,.9);r.ajouter(u4,n,U(0,1.6,0,0,0,0,.72,.22,.72).clone(),0xffffff,.9);for(let e=0;e<6;e++){let t=e/6*Math.PI*2;r.ajouter(d4,a4,U(Math.sin(t)*1.15,1.35,Math.cos(t)*1.15,0,t,0,.14,.14,1.4).clone(),0xd09a62,.9),r.ajouter(Pp,i4,U(Math.sin(t)*1.85,1.35,Math.cos(t)*1.85,0,0,0,.12,.12,.12).clone(),a4,1)}t.add(...r.maillages()),e.add(t);let i=new op;i.ajouter(u4,i4,U(0,.85,0,0,0,0,2.7,.3,2.7).clone(),a4,.85);for(let e=0;e<6;e++){let t=-2.25+e*.9,n=2*Math.sqrt(Math.max(.1,2.7**2-t*t))-.1;i.ajouter(d4,e%2?a4:0xa06a3c,U(t,1.03,0,0,0,0,.82,.08,n).clone(),0xd09a62,.95)}for(let e=0;e<6;e++){let t=e/6*Math.PI*2+.3;i.ajouter(Ip,6964264,U(Math.sin(t)*2.45,.2,Math.cos(t)*2.45,0,0,0,1,1.6,1).clone(),i4,.8)}i.ajouter(new Ko(.42,.16,6,12),0xd8b27a,U(1.4,1.2,1.2,Math.PI/2,0,0).clone(),0xf0d2a0,.9),i.ajouter(u4,0xc9a26a,U(-1.9,.7,1.6,.9,.6,0,.09,2.6,.09).clone(),0xe8c890,.9),e.add(...i.maillages())}let o=new op,s=t.porte===void 0?2.3:1.6;o.ajouter(Ip,i4,U(s,7.2,0,0,0,0,.85,14,.85).clone(),a4,.85);for(let e of[1.6,4.5,7.5])o.ajouter(u4,o4,U(s,e,0,0,0,0,.3,.16,.3).clone(),s4,.9);o.ajouter(l4,i4,U(s,10.4,0,Math.PI,0,0,.95,.7,.95).clone(),a4,.85),o.ajouter(u4,a4,U(s,10.85,0,0,0,0,1,.25,1).clone(),0xd09a62,.9),o.ajouter(d4,a4,U(s,12.6,0,0,0,0,.12,.12,2.6).clone(),0xd09a62,.9),e.add(...o.maillages());let c=v4(n);c.position.set(s,14.1,0),c.rotation.y=-Math.PI/2,c.name=`fanion`;let l=new V(new Go(.42,10,8),a);l.position.set(s,14.5,0),e.add(c,l),this.groupe.add(e),this.leviers.push({groupe:e,tete:a,zone:r})}(e.mobiles??[]).forEach((e,t)=>{let n=F2(e.rayon,e.x*.013+e.z*.007+t*.37+e.periode*.11+.5,(t+Math.abs(Math.round(e.x+e.z)))%4);n.rotation.y=t*1.3,this.groupe.add(n),this.mobiles.push(n)});for(let t of e.tourbillons??[])this.debris.push({t,k0:this.debris.length});e.dangers?.forEach((e,n)=>{let r=new R;r.position.set(e.x,0,e.z);let i,a=null,o=null,s;if(e.sorte===`boulet`){s=W2(e.rayon*1.05,T4,0);let n=new R;n.add(new V(new Go(1.25,16,12),T2(2764090,1053468,.3)));let c=new V(new Go(.32,8,6),new pi({color:0xffffff}));c.position.set(-.45,.72,.62),c.scale.set(1,.7,1),n.add(c),i=n,a=new V(new zo([[1.4,0],[1,.08],[.62,.3],[.55,.58],[.8,.78],[.7,.92],[.3,.99],[0,1]].map(([e,t])=>new I(e,t)),14),new is({color:0xffffff,gradientMap:w2,emissive:0xa8e4ff,emissiveIntensity:.3,transparent:!0,opacity:.8,side:2})),a.scale.set(1,.01,1),o=W2(e.rayon*1.3,w4,0);let l=new Ii(new Go(.45,7,5),new is({color:0xffffff,gradientMap:w2,emissive:0xa8e4ff,emissiveIntensity:.3,transparent:!0,opacity:.95}),q4);l.visible=!1;let u=new Ii(new Ro(1,1),new is({color:0xf1eef6,gradientMap:w2,emissive:9210528,emissiveIntensity:.25,transparent:!0,opacity:.75,depthWrite:!1}),K4);u.visible=!1,u.frustumCulled=!1;let d=O4(e.rayon*.32,7);r.add(a,o,l,u,d);let f={x:e.x+120,y:10,z:e.z+120},p=1/0;for(let n of t){let t=Math.hypot(n.x-e.x,n.z-e.z);if(t<p){p=t;let r=n.rayon*.42/t;f={x:n.x+(e.x-n.x)*r,y:11.7,z:n.z+(e.z-n.z)*r}}}this.dangers.push({groupe:r,objet:i,alerte:s,gerbe:a,ecume:o,canon:{x:f.x-e.x,y:f.y,z:f.z-e.z},gouttes:l,fumee:u,couronne:d}),s.position.y=.55,r.add(s,i),this.groupe.add(r)}else{s=W2(e.rayon*1.2,C4,0),i=D4(e.rayon),i.rotation.y=n*2.1,i.position.y=-e.rayon*4,o=W2(e.rayon*.95,w4,0),o.position.y=.45;let t=new Ii(k4,A4,j4);t.visible=!1,t.frustumCulled=!1;let c=new V(P4,F4.clone());c.visible=!1,r.add(o,t,c),s.position.y=.3,r.add(s,i),this.groupe.add(r),this.dangers.push({groupe:r,objet:i,alerte:s,gerbe:a,ecume:o,bulles:t,couronne:c});return}})}animerDebris(e){if(this.debris.length){if(!this.debrisMaillages.length){let e=this.debris.length*L2;this.debrisMaillages=U2.map(t=>{let n=new Ii(t,rp,Math.ceil(e/U2.length)+1);return n.count=0,n.frustumCulled=!1,n.userData.partage=!0,this.groupe.add(n),n})}for(let e of this.debrisMaillages)e.count=0;for(let{t}of this.debris)for(let n=0;n<L2;n++){let r=n%U2.length,i=(e/(30+n%4*4)+n/L2+t.x*.001)%1,a=.93-.8*i**.85,o=n*2.39+t.sens*(e*.12+5.5*i*i),s=t.x+Math.cos(o)*a*t.rayon,c=t.z+Math.sin(o)*a*t.rayon,l=Math.max(0,(i-.88)/.12)*2.5+Math.max(0,(.06-i)/.06)*2.5;R2.set(s,Zf(s,c,e)+.15-l,c),z2.set(Math.sin(e*1.3+n)*.12,-(o+t.sens*Math.PI/2),Math.cos(e*1.1+n)*.12+t.sens*(1-a)*.25),H2.compose(R2,B2.setFromEuler(z2),V2.setScalar(1.8));let u=this.debrisMaillages[r];u.setMatrixAt(u.count++,H2)}for(let e of this.debrisMaillages)e.instanceMatrix.needsUpdate=!0}}animer(e,t,n,r){let i=this.monde,a=e=>1-Math.exp(-e*n);(i.hautsFonds??[]).forEach((n,r)=>{let{emerge:a,anneau:o}=this.hautsFonds[r];if(!a)return;let s=Wd(n,i.maree,t),c=Ud(i.maree,t),l=s?1.3:-1.4+Math.max(0,1-(c-(n.emerge??0))*3)*1.6;if(a.position.y=l-n.rayon*.1,o){let t=l/(n.rayon*.1),i=t>0?Math.sqrt(Math.max(0,1-(1-Math.min(1,t))**2)):0,a=Math.min(1,l/.4+.6);o.visible=a>.02&&i>.05;let s=n.rayon*Math.max(.12,i)*(1+.025*Math.sin(e*1.7+r));o.scale.set(s,1,s),o.rotation.y=Math.sin(e*.21+r)*.05,o.material.opacity=Math.max(0,a)*(.7+.25*Math.sin(e*2.3+r*1.7))}}),(i.risees??[]).forEach((n,r)=>{let i=Jd(n,t),a=this.risees[r];a.position.set(i.x,.4,i.z);let o=1+.05*Math.sin(e*1.3+r*2.1);a.scale.set(o,1,2-o);let s=t%n.periode/n.periode,c=Math.min(1,s*8,(1-s)*8);if(a.material.opacity=(n.sorte===`dauphins`?.45:.9)*c,n.sorte!==`dauphins`){let e=Math.hypot(n.vx,n.vz)||1;this.riseesMer[r]={x:i.x,z:i.z,rayon:n.rayon,dx:n.vx/e,dz:n.vz/e,visible:c}}let l=this.dauphins[r];if(l){l.position.set(i.x,0,i.z),l.visible=c>.05;let t=l.userData.gerbes,n=0;for(let r of l.children){if(r===t)continue;let i=B4(e,r.userData.periode,r.userData.phase,c);r.position.set(r.userData.x,i.y,r.userData.z+i.dz),r.rotation.x=i.tangage;for(let e of i.gerbes){let i=e.age/.7,a=i>=0&&i<1?e.force*c:0;I4.compose(L4.set(r.userData.x,.1,r.userData.z+e.dz),R4,z4.set(a*(.8+.9*i),a*2.4*Math.sin(Math.PI*Math.min(1,i*1.2))+.001,a*(.8+.9*i))),t.setMatrixAt(n++,I4)}}t.instanceMatrix.needsUpdate=!0}}),(i.portes??[]).forEach((n,o)=>{let s=this.chaines[o],c=Xd(i,o,t,r),l=Xd(i,o,t+J2,r),u=c&&l?-2.6:0;s.hauteur+=(u-s.hauteur)*a(u<s.hauteur?5:9),s.barrage.position.y=s.hauteur+Math.sin(e*1.6+o)*.12;let d=Xd(i,o,t+Y2,r)!==c&&Math.sin(e*14)>0?q2:c?K2:G2;for(let e of s.feux)e.color.setHex(d),e.emissive.setHex(d)}),(i.leviers??[]).forEach((n,i)=>{let a=r[i],o=a!==void 0&&t>=a&&t<a+n.duree,s=this.leviers[i];s.tete.color.setHex(o?K2:0xffc23a),s.tete.emissive.setHex(o?K2:0xffa21a),s.zone.color.setHex(o?K2:0xffd24a),s.zone.opacity=a!==void 0&&t>=a?.25:.55+.3*Math.sin(e*3),Ag(s.groupe.getObjectByName(`fanion`),e+i,.7);let c=s.groupe.getObjectByName(`pivot`);if(c){let e=a===void 0?-1:t-a,r=o?.15+.45*(1-e/n.duree):0;c.rotation.z=r*Math.sin(e*6)}else{let e=s.groupe.getObjectByName(`cabestan`);o&&(e.rotation.y=(t-a)*2.2)}}),(i.mobiles??[]).forEach((n,r)=>{let i=Gd(n,t),a=Gd(n,t+.1),o=this.mobiles[r];o.position.x=i.x,o.position.z=i.z,this.glaces[r]={x:i.x,z:i.z,rayon:n.rayon,vx:(a.x-i.x)*10,vz:(a.z-i.z)*10},o.rotation.y=e*.03+r*1.3}),P2.uniforms.uTemps.value=e,this.animerDebris(e),(i.dangers??[]).forEach((o,s)=>{let c=this.dangers[s],l=Zd(i,o,t,r),u=S4(o,t),d=u>0&&Zd(i,o,t+u+.001,r),f=l?1:d&&u<1.4?1-u/x4:0,p=c.alerte.material;if(o.sauts&&(l||f>0)){let e=qd(o,l?t:t+u+.001);c.groupe.position.set(e.x,0,e.z)}if(o.sorte===`boulet`){p.opacity=l?0:f,c.alerte.scale.setScalar(.4+.6*f),c.objet.visible=!l&&f>0;let r=c.canon,i=f;c.objet.position.set(r.x*(1-i),r.y*(1-i)+152*i*(1-i),r.z*(1-i));let a=c.fumee;if(a.visible=c.objet.visible&&i>.02,a.visible){for(let e=0;e<K4;e++){let t=i-(e+1)*.028,n=t>0?(.55+e*.13)*(1-e/K4):.001,o=Math.max(0,t);X4.makeScale(n,n,n),X4.setPosition(r.x*(1-o),r.y*(1-o)+152*o*(1-o)+e*.08,r.z*(1-o)),a.setMatrixAt(e,X4)}a.instanceMatrix.needsUpdate=!0}!l&&f>0&&c.alerte.scale.multiplyScalar(1+.04*Math.sin(e*(8+10*f)));let s=((t+o.phase)%o.periode+o.periode)%o.periode,u=l?s:1/0,d=u<1.2?Math.sin(Math.min(1,u/.25)*Math.PI*.5)*(1-u/1.2):0,m=.8+u*1.4;c.gerbe.scale.set(m,Math.max(.01,d*o.rayon*1.5),m),c.gerbe.material.opacity=.85*Math.min(1,d*2.5),c.gerbe.visible=d>.02;let h=c.gouttes;h.visible=u<1.6,h.visible&&(J4.forEach((e,t)=>{let n=e.y*u-.5*Y4*u*u,r=n>0?e.taille*(1-u/1.8):.001;X4.makeScale(r,r,r),X4.setPosition(e.x*u,Math.max(0,n),e.z*u),h.setMatrixAt(t,X4)}),h.instanceMatrix.needsUpdate=!0);let g=c.couronne;if(g.visible=u<.9,g.visible){let e=u/.9,t=Math.sin(Math.min(1,u/.18)*Math.PI*.5);g.scale.set(.7+e*1.1,Math.max(.01,t*(1-e*e)*o.rayon*.45),.7+e*1.1),g.material.opacity=.95*(1-e*e)}let _=Math.min(1,u/1.5);c.ecume.scale.setScalar(.4+_*1.1),c.ecume.material.opacity=l?.9*(1-_*.7):Math.max(0,c.ecume.material.opacity-n*.8)}else{p.opacity=(l?.5:f)*(.8+.2*Math.sin(e*9)),c.alerte.rotation.y=e*.8,c.alerte.scale.setScalar(.3+.8*f);let u=c.bulles;u.visible=f>.01&&!l,u.visible&&(M4.forEach((t,n)=>{let r=(e*t.vitesse*(.8+f)+t.phase)%1,i=n/j4<.25+f,a=r<.85?.5+r/.85*.5:1.25*(1-(r-.85)/.15),s=i?t.taille*o.rayon*(.07+.1*f)*Math.max(.001,a):.001;X4.makeScale(s,s,s),X4.setPosition(t.x*o.rayon*1*(.5+.5*f),.35+s*(Math.min(1,r/.5)-.6),t.z*o.rayon*(.5+.5*f)),u.setMatrixAt(n,X4)}),u.instanceMatrix.needsUpdate=!0);let d=l?0:-o.rayon*4;c.objet.position.y+=(d-c.objet.position.y)*a(l?12:9),c.objet.rotation.z=Math.sin(e*2.2+s)*.18,c.objet.rotation.x=Math.sin(e*1.7+s*2)*.12;let m=c.objet.morphTargetInfluences;m&&(m[0]=.5+.5*Math.sin(e*2.6+s*1.3)),c.objet.visible=c.objet.position.y>-o.rayon*3.9;let h=((t+o.phase)%o.periode+o.periode)%o.periode,g=!l&&h>=o.duree&&h-o.duree<.8&&Zd(i,o,t-(h-o.duree)-.001,r),_=l?h:g?h-o.duree:1/0,v=c.couronne;if(v.visible=_<.8,v.visible){let e=_/.8,t=Math.sin(Math.min(1,_/.15)*Math.PI*.5),n=o.rayon*(g?.45:.55)*(1+e*.7);v.scale.set(n,Math.max(.01,t*(1-e*e)*o.rayon*(g?.9:1.3)),n),v.material.opacity=.85*(1-e*e)}let y=c.ecume.material;y.opacity=l?Math.min(.85,y.opacity+n*4):Math.max(0,y.opacity-n*1.5),c.ecume.visible=y.opacity>.01,c.ecume.scale.setScalar(.85+.08*Math.sin(e*3+s))}})}liberer(){this.groupe.traverse(e=>{if(e instanceof V){if(e.userData.partage)return;e.geometry.dispose();let t=e.material;t.userData.partage||t.dispose()}})}},Q4=1/60,$4={classique:jd,eclaireur:Md,galion:Nd},e3={eclaireur:1,classique:2,galion:3},t3={eclaireur:.06,classique:.1,galion:.15};function n3(e){return structuredClone(e)}function r3(e,t,n,r,i){let[a,o]=n,s=$4[t[0]],c=$4[t[1]],l=a.enCourse&&o.enCourse,u=l&&Math.hypot(o.etat.x-a.etat.x,o.etat.z-a.etat.z)>s.rayonBateau+c.rayonBateau+.5,d=u?d2(a.etat,o.sillage,t3[t[1]]):0,f=u?d2(o.etat,a.sillage,t3[t[0]]):0;a.enCourse&&sf(a.etat,r[0],Q4,{...e,leviersExternes:o.etat.leviers,aspiration:d>0?d:void 0},s),o.enCourse&&sf(o.etat,r[1],Q4,{...e,leviersExternes:a.etat.leviers,aspiration:f>0?f:void 0},c),l&&f2(a.etat,s.rayonBateau,e3[t[0]],o.etat,c.rayonBateau,e3[t[1]],Q4);for(let t of n)t.enCourse&&(u2(t.sillage,t.etat),uf(t.etat,e,i)&&(t.enCourse=!1))}function i3(e){return[o2(`eclaireur`,e),o2(`galion`,e)]}var a3=class{niveau;types;moi;base;arrivee;gestes=[[],[]];sur;present;aspiration=0;amiParti=!1;constructor(e,t,n){this.niveau=e,this.types=t,this.moi=n;let r=e.parcours;this.base=Jy(r),this.arrivee=r.arrivee;let[i,a]=i3(r.depart);this.sur={pas:0,navires:[m2(i),m2(a)]},this.present=n3(this.sur)}get ami(){return+(this.moi===0)}get monEtat(){return this.present.navires[this.moi].etat}get etatAmi(){return this.present.navires[this.ami].etat}peutAvancer(){return this.amiParti?!0:this.present.pas-this.gestes[this.ami].length<180}geste(e,t){let n=this.gestes[e];return t<n.length?n[t]/100:n.length>0?n[n.length-1]/100:0}pas(e){let t=[this.geste(0,e.pas),this.geste(1,e.pas)];r3(this.base,this.types,e.navires,t,this.arrivee),e.pas++}avancer(e){let t=Math.round(e*100);this.gestes[this.moi].push(t);let n=this.present.navires[this.moi],r=this.present.navires[this.ami];return this.aspiration=n.enCourse&&r.enCourse?d2(n.etat,r.sillage,t3[this.types[this.ami]]):0,this.pas(this.present),this.avancerSur(),t}recevoir(e,t){if(this.amiParti)return;let n=this.gestes[this.ami];if(e>n.length)return;let r=n.length;for(let r=n.length-e;r<t.length;r++)n.push(t[r]);n.length!==r&&(this.avancerSur(),r<this.present.pas&&this.rejouer())}abandon(){this.amiParti||(this.amiParti=!0,this.present.navires[this.ami].enCourse=!1,this.sur=n3(this.present))}get retardAmi(){return this.amiParti||!this.present.navires[this.ami].enCourse?0:Math.max(0,this.present.pas-this.gestes[this.ami].length)}avancerSur(){if(this.amiParti){this.sur=this.present;return}let e=Math.min(this.gestes[0].length,this.gestes[1].length,this.present.pas);for(;this.sur.pas<e;)this.pas(this.sur)}rejouer(){let e=Math.max(this.present.pas,this.sur.pas),t=n3(this.sur);for(;t.pas<e;)this.pas(t);this.present=t}get jeSuisArrive(){return!this.present.navires[this.moi].enCourse}resultat(){let[e,t]=this.sur.navires;if(this.amiParti){let n=this.sur.navires[this.moi];return n.enCourse?null:{temps:[e.etat.temps,t.etat.temps],duo:n.etat.temps,seul:!0}}return e.enCourse||t.enCourse?null:{temps:[e.etat.temps,t.etat.temps],duo:Math.max(e.etat.temps,t.etat.temps),seul:!1}}};function o3(e,t,n){let r=e.parcours,i=Jy(r),[a,o]=i3(r.depart),s={pas:0,navires:[m2(a),m2(o)]},c=(e,t)=>({x:e.etat.x,z:e.etat.z,cap:e.etat.cap,vitesse:e.etat.vitesse,direction:t,boueesPassees:e.etat.boueesPassees}),l=[[c(s.navires[0],0)],[c(s.navires[1],0)]],u=[!1,!1],d=Math.max(n[0].length,n[1].length);for(;s.pas<d&&(s.navires[0].enCourse||s.navires[1].enCourse);){let e=e=>{let t=n[e];return(s.pas<t.length?t[s.pas]:t[t.length-1]??0)/100},a=[e(0),e(1)],o=[s.navires[0].enCourse,s.navires[1].enCourse];r3(i,t,s.navires,a,r.arrivee),s.pas++;for(let e of[0,1])o[e]&&(l[e].push(c(s.navires[e],a[e])),s.navires[e].enCourse||(u[e]=!0))}let f=e=>({points:l[e],arrive:u[e],temps:s.navires[e].etat.temps,leviers:s.navires[e].etat.leviers});return[f(0),f(1)]}function s3(){return String(Math.floor(1e3+Math.random()*9e3))}function c3(e,t){let n=new BroadcastChannel(`traversee-duo-${e}`),r=t?`hote`:`invite`,i={envoyer(e){n.postMessage({de:r,m:e})},surMessage:null,fermer(){n.close()}};return n.onmessage=e=>{e.data.de!==r&&i.surMessage?.(e.data.m)},i}function l3(e){return`${location.origin}${location.pathname}#coop=${e}`}function u3(e){let t=/coop=(\d{4,8})/.exec(e);return t?t[1]:null}function d3(){let e=new URLSearchParams(location.search);return e.has(`local`)?null:e.get(`relais`)||`wss://piracing-relais.dulionpaul.workers.dev`}function f3(e,t){let n=d3();return n?p3(n,e,t):c3(e,t)}function p3(e,t,n){let r=Math.random().toString(36).slice(2,12),i=`${e.replace(/\/$/,``)}/salle/${t}?place=${n?`hote`:`invite`}&joueur=${r}`,a=[],o=null,s=!1,c=0,l={envoyer(e){let t=JSON.stringify(e);o&&o.readyState===WebSocket.OPEN?o.send(t):a.push(t)},surMessage:null,surEtat:null,surComplet:null,fermer(){s=!0,o&&o.readyState===WebSocket.OPEN&&o.close(1e3),o=null}},u=()=>{let e=new WebSocket(i);o=e,e.onopen=()=>{c=0,l.surEtat?.(!0);for(let t of a.splice(0))e.send(t)},e.onmessage=e=>{try{l.surMessage?.(JSON.parse(String(e.data)))}catch{}},e.onclose=t=>{s||o!==e||t.code===4e3||(t.code===4001?(s=!0,l.surComplet?.()):(l.surEtat?.(!1),c<8&&(c++,setTimeout(()=>!s&&u(),c*1e3))))}};return u(),l}function m3(){return new URLSearchParams(location.search).get(`serveur`)||`https://piracing-relais.dulionpaul.workers.dev`}function h3(e=new Date){return new Intl.DateTimeFormat(`fr-CA`,{timeZone:`Europe/Paris`,year:`numeric`,month:`2-digit`,day:`2-digit`}).format(e)}function g3(e=new Date){let t=new Intl.DateTimeFormat(`fr-FR`,{timeZone:`Europe/Paris`,hour:`numeric`,minute:`numeric`,second:`numeric`,hourCycle:`h23`}).formatToParts(e).reduce((e,t)=>(e[t.type]=Number(t.value),e),{});return((23-t.hour)*3600+(59-t.minute)*60+(60-t.second))*1e3}function _3(){return zy.filter(e=>!e.equipage)}function v3(e){let t=0x811c9dc5;for(let n=0;n<e.length;n++)t^=e.charCodeAt(n),t=Math.imul(t,16777619);return t>>>0}function y3(e){let t=_3(),n=e=>v3(`piracing-${e}`)%t.length,r=new Date(Date.parse(`${e}T12:00:00Z`)-864e5).toISOString().slice(0,10),i=n(e);return i===n(r)&&(i=(i+1)%t.length),t[i]}function b3(e){return e.bateau??`classique`}var x3=`traversee.joueur.v1`,S3=`traversee.jour.attente.v1`;function C3(){try{let e=localStorage.getItem(x3);return e||(e=`${Date.now().toString(36)}-${Math.random().toString(36).slice(2,12)}`,localStorage.setItem(x3,e)),e}catch{return`x-${Math.random().toString(36).slice(2,14)}`}}function w3(e,t,n,r){return`${m3()}/jour/${e}/${t.id}/${encodeURIComponent(n)}/${r}`}async function T3(e,t){let n=await fetch(e,{...t,signal:AbortSignal.timeout(8e3)});if(!n.ok)throw Error(`serveur ${n.status}`);return await n.json()}function E3(e,t,n){return T3(`${w3(e,t,n,`classement`)}?joueur=${C3()}`)}function D3(e,t,n,r){return T3(`${w3(e,t,n,`fantomes`)}?n=${r}`)}async function O3(e){let t=zy.find(t=>t.id===e.niveau);try{let n=await T3(w3(e.date,t,e.empreinte,`course`),{method:`POST`,body:JSON.stringify({joueur:C3(),nom:e.nom,couleur:e.couleur,bateau:e.bateau,temps:e.course.temps,gestes:e.course.gestes})});return j3(e),n}catch(t){throw A3(e),t}}function k3(){try{return JSON.parse(localStorage.getItem(S3)??`null`)}catch{return null}}function A3(e){let t=k3();if(!(t&&t.date===e.date&&t.niveau===e.niveau&&t.course.temps<=e.course.temps))try{localStorage.setItem(S3,JSON.stringify(e))}catch{}}function j3(e){let t=k3();t&&t.date===e.date&&t.niveau===e.niveau&&t.course.temps>=e.course.temps&&localStorage.removeItem(S3)}async function M3(){let e=k3();e&&(e.date===h3()?await O3(e).catch(()=>void 0):localStorage.removeItem(S3))}var N3=[`#ff6b5a`,`#2f8fe0`,`#34b36b`,`#9a6be6`,`#f2b322`,`#ef6fb0`],P3=`traversee.profil.v1`,F3=`traversee.coop.v1`;function I3(e){return String(e??``).replace(/[\u0000-\u001f<>]/g,``).trim().slice(0,12)||`Pirate`}function L3(e){let t=e??{},n=Number(t.couleur);return{nom:I3(t.nom),couleur:Number.isInteger(n)&&n>=0&&n<N3.length?n:1}}function R3(){try{let e=localStorage.getItem(P3);if(e)return L3(JSON.parse(e))}catch{}return{nom:`Pirate`,couleur:Math.floor(Math.random()*N3.length)}}function z3(e){try{localStorage.setItem(P3,JSON.stringify(L3(e)))}catch{}}function B3(){try{return JSON.parse(localStorage.getItem(F3)??`{}`)}catch{return{}}}function V3(e,t){let n=B3()[e];return n&&n.empreinte===t?n.temps:null}function H3(e,t,n){let r=V3(e,t);if(r===null||n<r)try{localStorage.setItem(F3,JSON.stringify({...B3(),[e]:{temps:n,empreinte:t}}))}catch{}return r}var U3=[{mot:`À bâbord !`,icone:`<path d="M14 6l-7 6 7 6"/><path d="M7 12h12"/>`},{mot:`À tribord !`,icone:`<path d="M10 6l7 6-7 6"/><path d="M17 12H5"/>`},{mot:`Prends mon sillage !`,icone:`<path d="M3 9c2-2 4-2 6 0s4 2 6 0 4-2 6 0M3 15c2-2 4-2 6 0s4 2 6 0 4-2 6 0"/>`},{mot:`Attends-moi, moussaillon !`,icone:`<path d="M7 20V9.5a1.5 1.5 0 0 1 3 0V12M10 12V5.5a1.5 1.5 0 0 1 3 0V12M13 12V6.5a1.5 1.5 0 0 1 3 0V13M16 13v-2.5a1.5 1.5 0 0 1 3 0V15c0 3-2.5 5-5.5 5H11c-2 0-3-1-4-2"/>`},{mot:`Fonce, matelot !`,icone:`<path d="M6 13l6-7 6 7"/><path d="M12 6v13"/>`},{mot:`J’ouvre la chaîne !`,icone:`<rect x="2.5" y="8.5" width="11" height="7" rx="3.5"/><rect x="10.5" y="8.5" width="11" height="7" rx="3.5"/>`},{mot:`Hissez haut !`,icone:`<path d="M12 3.5l2.6 5.3 5.8.8-4.2 4.1 1 5.8-5.2-2.7-5.2 2.7 1-5.8-4.2-4.1 5.8-.8z"/>`},{mot:`Aaargh !`,icone:`<circle cx="12" cy="12" r="8.5"/><path d="M8.5 16c1-1 2.2-1.5 3.5-1.5s2.5.5 3.5 1.5"/><path d="M8 9l2 1.2M16 9l-2 1.2"/>`}],W3=`traversee.progression.v1`,G3=`traversee.meilleurTemps.parcours1`,K3=new Map;function q3(e){let t=K3.get(e.id);return t||(t=G_(e.equipage?{parcours:e.parcours,equipage:4,bateaux:5}:e.bateau?{parcours:e.parcours,bateau:e.bateau,bateaux:5}:e.parcours),K3.set(e.id,t)),t}function J3(){try{let e=localStorage.getItem(W3),t=e?JSON.parse(e):{},n=Number(localStorage.getItem(G3));return!t.port&&Number.isFinite(n)&&n>0&&(t.port={meilleurTemps:n}),t}catch{return{}}}var Y3=J3();function X3(e){let t=Y3[e.id];return t&&t.empreinte===q3(e)?t.meilleurTemps:null}function Z3(e){return Y3[e.id]!==void 0}function Q3(e){let t=X3(e);return t===null?0:Yy(e,t)}function $3(e){if(Z3(e))return!0;if(e.bonus)return Z3(n2(e));let t=e2(e);return t.length===0||t.some(e=>e.every(Z3))}function e6(e){let t=n2(e),n=Zy(t),r=$y(n),i=r.indexOf(t);if(i<r.length-1)return r[i+1];for(let e of Xy){if(!e.apres.some(e=>e.includes(n.numero)))continue;let t=$y(e)[0];if($3(t))return t}return Qy.find(e=>$3(e)&&!Z3(e))}function t6(e,t){let n=X3(e);if(n===null||t<n){Y3={...Y3,[e.id]:{meilleurTemps:t,empreinte:q3(e)}};try{localStorage.setItem(W3,JSON.stringify(Y3))}catch{}}return n}var n6=`traversee.aideVue4`;function r6(){try{return localStorage.getItem(n6)===`1`}catch{return!1}}function i6(){try{localStorage.setItem(n6,`1`)}catch{}}var a6=`traversee.toursVus`;function o6(e){try{return JSON.parse(localStorage.getItem(a6)??`[]`).includes(e)}catch{return!1}}function s6(e){try{let t=JSON.parse(localStorage.getItem(a6)??`[]`);t.includes(e)||localStorage.setItem(a6,JSON.stringify([...t,e]))}catch{}}var c6=`traversee.bateaux.v1`,l6=[`classique`,`eclaireur`,`galion`];function u6(e){if(e===`classique`)return!0;let t=Qy.find(e=>(e.chapitre??1)===5);if(t&&$3(t))return!0;let n=zy.find(t=>t.id===(e===`eclaireur`?`cotre`:`galion`));return!!n&&Z3(n)}function d6(e,t=zy){let n=e.bateau??`classique`;if(e.equipage)return[n];let r=e.chapitre??1,i=Z3(e),a=l6.filter(e=>e===n&&r!==5||e===`classique`&&r!==1||(i||r===5)&&u6(e)),o=a.includes(n)?n:a.find(e=>e!==`classique`)??`classique`;return[o,...a.filter(e=>e!==o)]}function f6(e){try{return JSON.parse(localStorage.getItem(c6)??`{}`)[e]??null}catch{return null}}function p6(e,t){try{let n=JSON.parse(localStorage.getItem(c6)??`{}`);n[e]=t,localStorage.setItem(c6,JSON.stringify(n))}catch{}}var m6=`modulepreload`,h6=function(e,t){return new URL(e,t).href},g6={},_6={},v6=function(e){return e.pathname.endsWith(`.css`)},y6=function(e,t,n){if(t in e)return e[t];let r=n();if(!r){e[t]=void 0;return}let i=r.then(()=>{e[t]=void 0},n=>{throw delete e[t],n});return e[t]=i,i},b6=function(e,t,n){let r=Promise.resolve();if(t&&t.length>0){let e,i=document.querySelector(`meta[property=csp-nonce]`),a=i?.nonce||i?.getAttribute(`nonce`);function o(e){return Promise.all(e.map(e=>Promise.resolve(e).then(e=>({status:`fulfilled`,value:e}),e=>({status:`rejected`,reason:e}))))}function s(e){return import.meta.resolve?new URL(import.meta.resolve(e)):new URL(e,import.meta.url)}r=o(t.map(t=>{t=h6(t,n);let r=s(t),i=v6(r);return y6(g6,r.href,()=>{if(e===void 0){e={all:new Set,styles:new Set};let t=document.getElementsByTagName(`link`);for(let n=t.length-1;n>=0;n--){let r=t[n];e.all.add(r.href),r.rel===`stylesheet`&&e.styles.add(r.href)}}let t=i?e.styles:e.all,n=i?_6[r.href]:void 0;if(!n&&t.has(r.href))return;let o=document.createElement(`link`);if(o.rel=i?`stylesheet`:m6,i||(o.as=`script`),o.crossOrigin=``,o.href=r.href,a&&o.setAttribute(`nonce`,a),n&&delete _6[r.href],n?.isConnected?n.replaceWith(o):document.head.appendChild(o),i)return new Promise((e,t)=>{let n=i=>{o.removeEventListener(`load`,n),o.removeEventListener(`error`,n),i.type===`error`?(_6[r.href]=o,t(Error(`Unable to preload CSS for ${r}`))):e(i)};o.addEventListener(`load`,n),o.addEventListener(`error`,n)})})}).filter(e=>e!==void 0))}function i(e){let t=new Event(`vite:preloadError`,{cancelable:!0});if(t.payload=e,window.dispatchEvent(t),!t.defaultPrevented)throw e}return r.then(t=>{for(let e of t||[])e.status===`rejected`&&i(e.reason);return e().catch(i)})};function q(e){return document.getElementById(e)}var x6=q(`scene`),S6=q(`hud`),C6=q(`chrono`),w6=q(`fleche`),T6=q(`distance`),E6=q(`info-bouees`),D6=q(`info-vent`),O6=q(`fleche-vent`),k6=q(`info-maree`),A6=q(`niveau-maree`),j6=q(`sens-maree`),M6=q(`compteur`),N6=q(`compteur-valeur`),P6=q(`compteur-arc`),F6=q(`page-liste`),I6=q(`liste-niveaux`),L6=q(`liste-contenu`),R6=q(`liste-espace`);function z6(){R6.style.height=`${Math.max(0,L6.offsetHeight-F6.clientHeight)}px`}new ResizeObserver(z6).observe(L6),window.addEventListener(`resize`,z6);function B6(){L6.style.transform=`translate3d(0, ${-F6.scrollTop}px, 0)`}var V6=new g_,H6=q(`ecran-debut`),U6=q(`ecran-arrivee`),W6=q(`etoiles-arrivee`),G6=q(`temps-final`),K6=q(`meilleur-temps`),q6=q(`objectif-suivant`),J6=q(`bouton-suivant`),Y6=document.getElementById(`chargement`),X6=0,Z6=q(`decompte`),Q6=q(`voile-ecran`),$6=new bd({canvas:x6,antialias:!0,powerPreference:`high-performance`}),eb=Math.min(window.devicePixelRatio,1.4),tb=Number(localStorage.getItem(`traversee.resolution.v1`)),nb=tb>0?Math.min(eb,tb+.2):eb;$6.setPixelRatio(nb),$6.outputColorSpace=Be,$6.toneMapping=7;var rb=Number(new URLSearchParams(location.search).get(`sat`))||1.15;fc.tonemapping_fragment=fc.tonemapping_fragment.replace(`gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );`,`gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
  gl_FragColor.rgb = max( mix( vec3( dot( gl_FragColor.rgb, vec3( 0.2126, 0.7152, 0.0722 ) ) ), gl_FragColor.rgb, ${rb.toFixed(3)} ), 0.0 );`),$6.toneMappingExposure=1.05;var ib=new Hn,ab=new Vn(0xffffff,140,520);ib.fog=ab,ib.background=new z(Lf.beau.ciel[2]);var ob=new ks(0xffffff,1731240,1.1);ib.add(ob);var sb=new Ws(0xffffff,2.4);sb.position.copy(Rf).multiplyScalar(150),ib.add(sb);var cb=new Vs(60,1,.5,900),lb=new mp;ib.add(lb.objet);var ub=new Mp;ib.add(ub.maillage);var db=new Km;ib.add(db.objet);var fb=new Xm;ib.add(fb.objet);var pb=new eh;ib.add(pb.objet);var mb=new X1;ib.add(mb.objet);var hb=Kh();ib.add(hb);var gb=Mg();gb.visible=!1,ib.add(gb);var _b=new URLSearchParams(location.search).has(`duo`)||d3()!==null,vb=new B_,yb=null,bb=null,xb=0,Sb=[],Cb=hb.getObjectByName(`fanion`),wb=hb.getObjectByName(`drapeau`);function Tb(e){if(ub.coque(e),hb.userData.type!==e){for(let e of[hb,gb])ib.remove(e),t8(e);hb=Kh(e),gb=Mg(e),gb.userData.role=`fantome-${e}`,gb.visible=!1,ib.add(hb,gb),Cb=hb.getObjectByName(`fanion`),wb=hb.getObjectByName(`drapeau`)}}function Eb(e,t=hb.userData.type){let n=e?`coequipier-${e}`:`fantome-${t}`;gb.userData.role!==n&&(ib.remove(gb),t8(gb),gb=e?Kh(e):Mg(t),gb.userData.role=n,gb.visible=!1,ib.add(gb))}var Db=[],Ob=null,kb=null;function Ab(){for(let e of Db)ib.remove(e.objet),t8(e.objet),e.sillon&&(ib.remove(e.sillon.objet),e.sillon.liberer()),e.etiquette?.remove();Db.length=0}function jb(e,t,n){let r=Mg(e);r.visible=!1,ib.add(r);let i=t?{x:t.etat.x,z:t.etat.z,cap:t.etat.cap}:{x:0,z:0,cap:0};Db.push({objet:r,lecteur:t,trace:n,vue:{...i},precedent:{...i},voilure:{vergues:0,foc:.5,plein:.6,pleinFoc:.6}})}function Mb(){let e=y5(),t=new Map;for(let n of[Gb(q_(J.id,e)),...i1(J.id,e).map(e=>Gb(e))]){if(!n)continue;let e=Wb(n),r=t.get(e);(!r||n.temps<r.temps)&&t.set(e,n)}return t}function Nb(e){let t=J.parcours,n=Mb(),r=e&&!g5?Wb(e):null;for(let[i,a]of n)i===r||e&&o1(e,a)||jb(i,new V_(a,t.depart,Y,t.arrivee,$4[i]),null)}var Pb={classique:1,eclaireur:.92,galion:1.3};function Fb(){return Pb[hb.userData.type??`classique`]}var Ib=new Um;ib.add(Ib.objet);var Lb=new zg;ib.add(Lb.objet);var Rb=new Ig;ib.add(Rb.objet);var zb=``;function Bb(){let e=window.innerWidth,t=window.innerHeight;zb=`${e}x${t}`,$6.setSize(e,t,!1),cb.aspect=e/t,Vb=cb.aspect<1?72:58,cb.fov=Vb,cb.updateProjectionMatrix()}var Vb=60;window.addEventListener(`resize`,Bb),Bb();var J=zy[0],Y=Jy(J.parcours),Hb=uv(J),Ub=J.bateau??`classique`;function Wb(e){return e?.bateau??J.bateau??`classique`}function Gb(e){return!e?.bateau||e.bateau===`classique`||e.versionBateaux===5||e.bateau===J.bateau&&e.versionBateaux===void 0?e:null}function Kb(e){Ub=e,Hb=$4[e],Tb(e)}var qb=null,Jb=null,X=null,Yb=null,Xb=[],Zb=null,Qb=new Set,$b=[],e8=Jy(zy[0].parcours);function t8(e){e.traverse(e=>{if(e instanceof V||e instanceof oi){e instanceof V&&e.geometry.dispose();let t=Array.isArray(e.material)?e.material:[e.material];for(let e of t)e.userData.partage||(`map`in e&&e.map instanceof $t&&e.map.dispose(),e.dispose())}})}var n8=`beau`;function r8(e){let t=Lf[e];Bf(e),Zh(e===`nuit`),Ib.gris(e===`tempete`),sb.position.copy(Rf).multiplyScalar(150),ab.color.setHex(t.ciel[2]),ib.background.setHex(t.ciel[2]),ab.near=t.brouillard[0]*Hb.vision,ab.far=t.brouillard[1]*Hb.vision,lb.ambiance(e),ub.ambiance(e),sb.color.setHex(t.soleil),sb.intensity=t.soleilForce,ob.color.setHex(t.ciel[1]),e===`nuit`&&ob.color.setHex(0x9aa8e8),ob.groundColor.setHex(t.mer.profond),ob.intensity=t.hemisphere,Uf(t.vagues),db.objet.visible=e===`tempete`,fb.objet.visible=e===`brume`,pb.objet.visible=e===`beau`||e===`aube`||e===`couchant`,n8=e,document.querySelector(`meta[name="theme-color"]`)?.setAttribute(`content`,`#${new z(t.ciel[0]).getHexString()}`)}function i8(e){J=e,Y=Jy(e.parcours),e8=Y,X=e.equipage?`eclaireur`:null,Yb=null,Xb=[],Zb=null,Qb=new Set;let t=e.equipage?e1(e.id,y5(e)):null;if(t&&(Yb=t.eclaireur,Zb=t.galion,Xb=x2(e,t.eclaireur,t.galion)),X)Hb=a2(X),Tb(i2[X]);else{let t=f6(e.id),n=d6(e,zy);Kb(t&&n.includes(t)?t:n[0])}Eb(null),r8(lv(e)),qb&&(ib.remove(qb.groupe),t8(qb.groupe)),qb=Ch(e.parcours,e.equipage?5:0);let n=qb.repere.getObjectByName(`faisceau`);n&&lv(e)===`nuit`&&(n.visible=!0),ib.add(qb.groupe),Jb&&(ib.remove(Jb.groupe),Jb.liberer()),Jb=new Z4(Y,J.parcours.iles.filter(e=>e.fort)),ib.add(Jb.groupe),ub.rivages(e.parcours),Q=m8(),C9=!1}function a8(e){X=e,Hb=a2(e),e8=Jy(J.parcours),$b.length=0,Y=e===`galion`?{...e8,leviersExternes:$b}:e8,Tb(i2[e]),Eb(e===`galion`?`eclaireur`:Zb?`galion`:null),r8(lv(J)),Jb&&(ib.remove(Jb.groupe),Jb.liberer()),Jb=new Z4(Y,J.parcours.iles.filter(e=>e.fort)),ib.add(Jb.groupe),Q=m8(),C9=!1}var Z=`liste`,Q=m8(),o8=0,s8=1/60,c8=0,l8=0,u8=0,d8=!1,f8=new O1(x6);f8.mode=e0().direction;function p8(){let e=J.parcours.depart;return X?o2(X,e):e}function m8(){let e=p8();return Id(e.x,e.z,e.cap)}function h8(e){let t=Math.floor(e/60);return`${t}:${(e-t*60).toFixed(1).padStart(4,`0`)}`}function g8(e){return[0,1,2].map(t=>t<e?mf:`<span class="vide">${mf}</span>`).join(``)}function _8(e){Z=e,F6.hidden=e!==`liste`,H6.hidden=e!==`debut`,U6.hidden=e!==`arrivee`,q(`ecran-relais`).hidden=e!==`relais`;let t=e===`course`||e===`depart`;S6.hidden=!t,M6.hidden=!t,q(`bouton-reglages-course`).hidden=!t,Z6.hidden=e!==`depart`,q(`revoir`).hidden=e!==`revoir`,q(`tour`).hidden=e!==`tour`}function v8(e){Q6.classList.add(`visible`),window.setTimeout(()=>{e(),Q6.classList.remove(`visible`)},180)}function y8(e=null){g5=null,I5=null,document.querySelector(`.aide-liste`).hidden=r6();let t=zy.length*3,n=zy.reduce((e,t)=>e+Q3(t),0),r=zy.filter(e=>Z3(e)).length;q(`progression-etoiles`).innerHTML=`${mf} ${n} / ${t}`,q(`progression-niveaux`).textContent=`${r} / ${zy.length} niveaux finis`,q(`barre-progression`).style.width=`${n/t*100}%`,D5(),document.querySelector(`.boutons-defis`).hidden=!!$,$&&(q(`bandeau-ami`).hidden=!0),C9=!1;let i=Qy.flatMap(e=>[e,...t2(e)]),a=$&&!$.hote&&$.carteChef?.length===i.length?$.carteChef:null,o=e=>{let t=i.indexOf(e),n=a?.[t];return n?{etoiles:n>=`0`&&n<=`3`?Number(n):0,ouvert:n!==`-`,fini:n>=`0`&&n<=`3`}:{etoiles:Q3(e),ouvert:$3(e),fini:Z3(e)}};if(a){let e=[...a].reduce((e,t)=>e+(t>=`0`&&t<=`3`?Number(t):0),0),t=[...a].filter(e=>e>=`0`&&e<=`3`).length;q(`progression-etoiles`).innerHTML=`${mf} ${e}`,q(`progression-niveaux`).textContent=`Carte de ${l7($).nom} : ${t} niveau${t>1?`x`:``} fini${t>1?`s`:``}`,q(`barre-progression`).style.width=`${Math.min(1,e/(i.length*3))*100}%`}let s=i.map(e=>({nom:e.nom,...o(e),ancre:e.bonus?i.indexOf(n2(e)):void 0,liens:e.bonus?void 0:e2(e).map(e=>i.indexOf(e[0])),cache:!o(Qy.find(t=>Zy(t)===Zy(e))).ouvert})),c=Xy.map(e=>{let t=Qy.find(t=>Zy(t)===e);return{titre:`Chapitre ${e.rang} · ${e.nom}`,sousTitre:e.presentation,premiere:i.indexOf(t),ouvert:o(t).ouvert,route:e.route}}),l=Af(I6,s,c,e=>{a9(i[e])||v8(()=>x8(i[e]))}),u=i.findIndex((e,t)=>!e.bonus&&s[t].ouvert&&!s[t].fini);V6.construire(s,c,kf(s,c),u,u>=0?i[u].bateau??`classique`:`classique`),_8(`liste`),z6();let d=e?I6.querySelectorAll(`.carte-niveau`)[i.findIndex(t=>t.id===e.id)]:void 0;if(d){let e=I6.offsetTop+d.offsetTop+29;F6.scrollTo({top:e+130-F6.clientHeight,behavior:`instant`})}else F6.scrollTop=l?I6.offsetTop+l.offsetTop+l.offsetHeight/2-F6.clientHeight/2:0}var b8=!0;function x8(e,t=!1){b8=!t,q(`debut-coop`).hidden=!0,q(`bouton-jouer`).classList.remove(`secondaire`),g5&&g5.niveau!==e.id&&(g5=null),g5||=E5(e),e.equipage&&(g5=null),document.querySelector(`.aide-debut`).hidden=r6(),e===J&&qb||i8(e),e.equipage&&a8(`eclaireur`);let n=!!e.equipage&&Yb!==null;q(`bouton-jouer`).hidden=n,q(`debut-equipage`).hidden=!n,q(`texte-jouer`).textContent=e.equipage?`Jouer l’éclaireur`:`Jouer`,q(`bouton-revoir-debut`).hidden=!!e.equipage||q_(e.id,y5(e))===null,Q=m8(),C9=!1;let r=X3(e),i=Zy(e);q(`debut-numero`).textContent=e.parcours.fun?`Niveau d’essai · La Mouette`:e.bonus?`Île bonus · chapitre ${i.rang}`:`Niveau ${Qy.indexOf(e)+1} / ${Qy.length} · ${i.nom}`,q(`debut-nom`).textContent=e.nom,q(`debut-description`).textContent=e.description,q(`debut-etoiles`).innerHTML=g8(Q3(e)),q(`debut-objectifs`).innerHTML=`<span class="objectif"><span class="etoiles-mini">${mf.repeat(3)}</span> ${h8(e.etoiles.trois)}</span>`+(r===null?``:`<span class="objectif record">Record ${h8(r)}</span>`)+(e.equipage?`<span class="objectif equipage">${Yb?`${Qb.size>0?`Équipage avec ton ami`:`Ton équipage`} : éclaireur${Qb.has(`eclaireur`)?` (ami)`:``} ${h8(Yb.temps)}${Zb?` · galion${Qb.has(`galion`)?` (ami)`:``} ${h8(Zb.temps)}`:``}`:`Manche 1 : l’éclaireur, tout seul`}</span>`:``)+(g5?`<span class="objectif defi">Défi à battre ${h8(g5.temps)}</span>`:``),k8(e),_8(`debut`),!$&&!e.bonus&&$y(i)[0]===e&&w8(i)}var S8=`traversee.histoires.v1`,C8=q(`ecran-histoire`);function w8(e,t=!1){let n=[];try{n=JSON.parse(localStorage.getItem(S8)??`[]`)}catch{}if(!t&&n.includes(e.numero))return;q(`histoire-chapitre`).textContent=`Chapitre ${e.rang} · ${e.nom}`,q(`histoire-titre`).textContent=e.histoire.titre,q(`histoire-texte`).replaceChildren(...e.histoire.texte.map(e=>{let t=document.createElement(`p`);return t.textContent=e,t}));let r=q(`histoire-note`);r.hidden=!e.histoire.note,r.textContent=e.histoire.note??``,C8.hidden=!1;try{localStorage.setItem(S8,JSON.stringify([...n.filter(t=>t!==e.numero),e.numero]))}catch{}}q(`histoire-continuer`).addEventListener(`click`,()=>{C8.hidden=!0});var T8={classique:`La Mouette`,eclaireur:`Éclaireur`,galion:`Galion`},E8=new Map;function D8(e){let t=E8.get(e);if(t)return t;let n=new Hn;n.add(new ks(0xffffff,0x9ab8d0,1.8));let r=new Ws(0xffffff,2.4);r.position.set(6,10,-4),n.add(r);let i=Kh(e);i.traverse(e=>{e.name===`ombre`&&(e.visible=!1)}),n.add(i);let a=new rr().setFromObject(i),o=a.getCenter(new L),s=a.getSize(new L).length()/2,c=new Vs(28,160/120,.1,1e3);c.position.copy(o).add(new L(.75,.3,-1).normalize().multiplyScalar(s*2.9)),c.lookAt(o);let l=new nn(160,120,{samples:4});l.texture.colorSpace=Be;let u=$6.getClearColor(new z),d=$6.getClearAlpha();$6.setRenderTarget(l),$6.setClearColor(0,0),$6.clear(),$6.render(n,c);let f=new Uint8Array(76800);$6.readRenderTargetPixels(l,0,0,160,120,f),$6.setRenderTarget(null),$6.setClearColor(u,d),l.dispose(),t8(i);let p=document.createElement(`canvas`);p.width=160,p.height=120;let m=p.getContext(`2d`),h=m.createImageData(160,120);for(let e=0;e<120;e++)h.data.set(f.subarray((119-e)*160*4,(120-e)*160*4),e*160*4);m.putImageData(h,0,0);let g=p.toDataURL(`image/png`);return E8.set(e,g),g}function O8(e,t,n){let r=d6(t,zy),i=t===J?Mb():new Map;e.replaceChildren(...[`eclaireur`,`classique`,`galion`].filter(e=>r.includes(e)).map(e=>{let t=document.createElement(`button`);t.type=`button`;let r=document.createElement(`img`);r.src=D8(e),r.alt=``;let a=document.createElement(`span`);a.textContent=T8[e],t.append(r,a);let o=i.get(e);if(o){let e=document.createElement(`small`);e.textContent=h8(o.temps),t.append(e)}return t.classList.toggle(`pris`,e===Ub),t.addEventListener(`click`,()=>n(e)),t}))}function k8(e){let t=q(`choix-bateau`);t.hidden=d6(e,zy).length<2,t.hidden||O8(t,e,t=>{t!==Ub&&(p6(e.id,t),Kb(t),C9=!1,k8(e))})}var A8={toucher:`Touche l’écran à gauche ou à droite pour tourner.`,glisser:`Pose le pouce, puis glisse-le à gauche ou à droite pour tourner.`};function j8(){let e=e0().direction;q(`aide-debut`).innerHTML=`<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M3 16l5-4.5v9zM29 16l-5-4.5v9z" fill="#2a86d8"/><circle cx="16" cy="16" r="7" fill="url(#bonbon-bleu)" stroke="#1d5f9e" stroke-width="1.4"/><circle cx="13.6" cy="13.4" r="2" fill="#fff" opacity=".7"/></svg><span>${A8[e]}</span>`;let t=window.matchMedia(`(hover: hover) and (pointer: fine)`).matches?`<small>Au clavier : ← → (ou Q / D).</small>`:``;q(`aide-liste`).innerHTML=`<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M3 16l5-4.5v9zM29 16l-5-4.5v9z" fill="#2a86d8"/><circle cx="16" cy="16" r="7" fill="url(#bonbon-bleu)" stroke="#1d5f9e" stroke-width="1.4"/><circle cx="13.6" cy="13.4" r="2" fill="#fff" opacity=".7"/></svg><span>${A8[e]}${t}</span>`}j8();function M8(e=!1){mb.arreter(),f9.hidden=!0,hC=!r6()&&!$,i6(),!X&&!$&&Kb(Ub),vb=new B_;let t=I5?I5.adversaire?.fantome??null:g5?g5.gestes.length>0?{temps:g5.temps,gestes:g5.gestes,bateau:g5.bateau}:null:Gb(q_(J.id,y5())),n=J.parcours;if($b.length=0,bb=null,ix=null,gx[0]=gx[1]=null,$8.length=0,xb=0,M9=0,N9=!1,X===`galion`&&Yb?(bb=new v2(`eclaireur`,Yb,o2(`eclaireur`,n.depart),e8,n.arrivee),yb=bb,Sx={fantome:Yb,nom:`L’éclaireur`}):X===`eclaireur`&&Zb?(bb=new v2(`galion`,Zb,o2(`galion`,n.depart),{...e8,leviersExternes:$b},n.arrivee),yb=bb,Sx={fantome:Zb,nom:`Le galion`}):t&&!X?(yb=new V_(t,n.depart,Y,n.arrivee,$4[Wb(t)]),Eb(null,Wb(t)),Sx={fantome:t,nom:I5?.adversaire?I5.adversaire.nom:g5?`Ton ami`:`Ton record`}):(yb=null,Sx=null),Ab(),Ob=X===`galion`&&kb&&kb.eclaireur===Yb?kb.record:X?e1(J.id,y5()):null,X&&Ob){let e=b2(J,Ob.eclaireur,Ob.galion),t=X===`eclaireur`?e.eclaireur:e.galion;jb(i2[X],new M1(t),null)}X||$||I5||Nb(Sx?.fantome??null),q(`info-bateau`).hidden=!0,q(`bouton-changer-bateau`).hidden=!0,a5(!1),xx=null,Q=m8(),o8=0,c8=0,BS=0,f8.reinitialiser(),u8=0,D6.hidden=!Y.vent,k6.hidden=!Y.maree,E6.hidden=Y.bouees.length===0,C6.textContent=h8(0),$S=!1,G8=0,e?R8():_8(`depart`)}var N8=5.5,P8=3.5,F8=null,I8={x:0,z:0,rayon:100},L8={pres:0,loin:0,camera:0};function R8(){let e=J.parcours;I8=V1([e.depart,e.arrivee,nx(e.arrivee),...e.iles,...e.rochers,...e.bouees??[],...e.hautsFonds??[],...e.portes??[]]),F8=new U1(I8,o6(J.id)?P8:N8,e.depart),L8={pres:ab.near,loin:ab.far,camera:cb.far},cb.far=1600,cb.updateProjectionMatrix(),q(`tour-nom`).textContent=J.nom,_8(`tour`)}function z8(){F8&&(F8=null,s6(J.id),ab.near=L8.pres,ab.far=L8.loin,cb.far=L8.camera,cb.updateProjectionMatrix(),B8(y9,b9),D9=R9.cap,O9=w9*Fb(),k9=T9*Fb()**1.5,C9=!0,_8(`depart`))}function B8(e,t){let n=-Math.sin(R9.cap),r=-Math.cos(R9.cap),i=Fb();e.set(R9.x-n*w9*i,T9*i**1.5,R9.z-r*w9*i),t.set(R9.x+n*E9,1.5,R9.z+r*E9)}var V8=new L,H8=new L;function U8(e){if(!F8)return;B8(V8,H8),F8.cadrer(cb,e,V8,H8);let t=F8.hauteur;ab.near=L8.pres+(Math.max(L8.pres,420)-L8.pres)*t,ab.far=L8.loin+(Math.max(L8.loin,1100)-L8.loin)*t,Math.abs(cb.fov-Vb)>.05&&(cb.fov=Vb,cb.updateProjectionMatrix()),F8.fini&&z8()}var W8=1.8,G8=0;function K8(e){G8+=e;let t=W8-G8,n=t>1.2?`3`:t>.6?`2`:`1`;if(Z6.textContent!==n&&(Z6.textContent=n,Z6.dataset.chiffre=n,Z6.classList.remove(`tic`),Z6.offsetWidth,Z6.classList.add(`tic`),E0(`tic`)),t<=0){_8(`course`);let e=Rb.tirer(hb.userData.type??`classique`,R9.x,R9.z,R9.cap,v9.elapsedTime);for(let t=0;t<e;t++)window.setTimeout(()=>E0(`canon`),t*Fg*1e3);E0(`partez`),GS=v9.elapsedTime,E0(`voiles`),J8(X===`eclaireur`?`Éclaireur, en route !`:X===`galion`?`Galion, en route !`:`Partez !`,!0)}}var q8=q(`bandeau`);function J8(e,t=!1){q8.textContent=e,q8.classList.toggle(`depart`,t),q8.classList.remove(`montre`),q8.offsetWidth,q8.classList.add(`montre`)}function Y8(){return X===`galion`?`eclaireur`:X===`eclaireur`&&Yb?`galion`:null}function X8(e){v8(()=>{a8(e),M8()})}function Z8(){q(`relais-temps`).textContent=h8(o8);let e=Y.leviers?.length??0,t=Xb.find(e=>e!==void 0),n=(Y.leviers??[]).every(e=>e.porte===void 0);q(`relais-aide`).textContent=e===0?``:t===void 0?n?`Tu n’as pas sonné la cloche : le galion devra se débrouiller.`:`Tu n’as pas touché le levier : la chaîne restera fermée pour le galion.`:n?`Cloche sonnée à ${h8(t)} : le galion doit en profiter !`:`Chaîne ouverte à ${h8(t)} : le galion peut passer… s’il arrive à temps !`,_8(`relais`),eC=v9.elapsedTime+3,E0(`arrivee`)}function Q8(){if(!bb)return null;let e=bb.etat,t={x:e.x,z:e.z,cap:e.cap,vitesse:e.vitesse};for($8.length=0;!bb.arrive;)bb.pas(s8),$8.push({x:e.x,z:e.z,cap:e.cap,vitesse:e.vitesse});let n=bb.aBonPort?e.temps:null;return bb.aBonPort||($8.length=0),ex=0,tx=bb.etat.leviers.slice(),bb.role===`eclaireur`&&(Xb=tx,$b.length=0,$b.push(...Xb)),$8.length>0&&Object.assign(e,t),n}var $8=[],ex=0,tx=[];function nx(e){let t=lf(e);return{x:t.cx,z:t.cz,rayon:cf.anneau+cf.bras*1.3}}var rx=null,ix=null;function ax(e){return e===`eclaireur`?-1:1}var ox=0,sx=new L,cx=!1,lx=0,ux=.6;function dx(e){let t=window.innerHeight,n=window.innerWidth,r=document.querySelector(`.fiche-arrivee`)?.getBoundingClientRect(),i=[q(`fin-principaux`),q(`fin-equipage`)].find(e=>!e.hidden)?.getBoundingClientRect(),a=r&&r.height>0?r.bottom:t*.3,o=i&&i.height>0?i.top:t*.85,s=Math.max(t*.25,o-a),c=t/2/Math.tan(Pt.degToRad(cb.fov)/2),l=e*Math.sin(ux)+14*Math.cos(ux),u=Math.max(l*c/(s*.46),e*c/(n*.47));return{recul:u*Math.cos(ux),hauteur:u*Math.sin(ux)+4,decalage:t/2-(a+o)/2}}var fx=Math.PI*2/50;window.addEventListener(`pointerdown`,()=>{(Z===`arrivee`||Z===`relais`)&&(cx=!0)},{capture:!0});function px(e,t,n){rx||(rx=mx(e,t,ax(X)),ox=0,cx=!1),hx(e,rx,n)}function mx(e,t,n){let r=oh(J.parcours.arrivee,t,n),i=Math.hypot(r.x-e.x,r.z-e.z),a={x:-Math.sin(e.cap),z:-Math.cos(e.cap)},o={x:-Math.sin(r.cap),z:-Math.cos(r.cap)};return{p:[{x:e.x,z:e.z},{x:e.x+a.x*i*.45,z:e.z+a.z*i*.45},{x:r.x-o.x*i*.4,z:r.z-o.z*i*.4},{x:r.x,z:r.z}],duree:Math.min(10,Math.max(2.5,2*i*1.15/Math.max(1,e.vitesse))),t:0,cap:r.cap}}function hx(e,t,n){t.t=Math.min(t.duree,t.t+n);let r=t.t/t.duree,i=1-(1-r)**2,[a,o,s,c]=t.p,l=1-i;e.x=l*l*l*a.x+3*l*l*i*o.x+3*l*i*i*s.x+i*i*i*c.x,e.z=l*l*l*a.z+3*l*l*i*o.z+3*l*i*i*s.z+i*i*i*c.z;let u=3*l*l*(o.x-a.x)+6*l*i*(s.x-o.x)+3*i*i*(c.x-s.x),d=3*l*l*(o.z-a.z)+6*l*i*(s.z-o.z)+3*i*i*(c.z-s.z),f=Math.hypot(u,d);e.cap=f>.001?Math.atan2(-u,-d):t.cap,e.vitesse=f*2*(1-r)/t.duree}var gx=[null,null];function _x(e){let t=$,n=t?.course;if(t&&n&&t.types)for(let r of[0,1]){let i=n.present.navires[r],a=gx[r];if(!a){if(i.enCourse||r===n.ami&&n.amiParti||r===n.moi&&!n.jeSuisArrive)continue;let e={...i.etat,leviers:[...i.etat.leviers]};a=gx[r]={etat:e,amarre:mx(e,$4[t.types[r]].rayonBateau,r===0?1:-1)},r===n.moi&&(rx=a.amarre,ox=0,cx=!1)}hx(a.etat,a.amarre,e)}}function vx(e){if(!bb||!bb.arrive)return;let t=bb.etat;if($8.length>0)for(ex+=e;ex>=s8&&$8.length>0;)ex-=s8,Object.assign(t,$8.shift());else bb.aBonPort&&(ix??=mx(t,a2(bb.role).rayonBateau,ax(bb.role)),hx(t,ix,e))}function yx(){if(eC=v9.elapsedTime+3.5,xx=vb.terminer(o8,y5()),Q.departParfait&&(xx.departParfait=!0),!X&&Ub!==(J.bateau??`classique`)&&(xx.bateau=Ub,xx.versionBateaux=5),X&&Qb.delete(X),X===`eclaireur`){if(Yb=xx,kb={record:Ob,eclaireur:xx},Xb=Q.leviers.slice(),!Zb){Z8();return}let e=Q8();e!==null&&(Zb={...Zb,temps:e},t1(J.id,{temps:S2(o8,e),empreinte:xx.empreinte,eclaireur:xx,galion:Zb})),bx(e===null?null:S2(o8,e),{eclaireur:o8,galion:e})}else if(X===`galion`&&Yb){Zb=xx;let e=Q8();if(e===null){bx(null,{eclaireur:null,galion:o8});return}Yb={...Yb,temps:e},t1(J.id,{temps:S2(e,o8),empreinte:xx.empreinte,eclaireur:Yb,galion:xx}),bx(S2(e,o8),{eclaireur:e,galion:o8})}else{if(I5)return q5(xx);Z_(J.id,xx),a1(J.id,xx,Wb(xx)),bx(o8)}}function bx(e,t){let n=e===null?X3(J):t6(J,e),r=e===null?0:Yy(J,e);W6.innerHTML=[0,1,2].map(e=>`<span class="${e<r?`gagnee`:`vide`}" style="animation-delay:${1.55+e*.22}s">${mf}</span>`).join(``),W6.setAttribute(`aria-label`,`${r} étoile${r>1?`s`:``} sur 3`),G6.textContent=e===null?`—`:h8(e);let i=q(`detail-equipage`);if(i.hidden=!t,t&&(i.textContent=`Éclaireur ${t.eclaireur===null?`bloqué`:h8(t.eclaireur)} · Galion ${t.galion===null?`bloqué`:h8(t.galion)}`),e===null){let e=t?.eclaireur===null;q(`titre-arrivee`).textContent=e?`L’éclaireur n’arrive pas !`:`Le galion est bloqué !`,K6.textContent=n===null?``:`Ton record : ${h8(n)}`,K6.classList.remove(`record`),q6.textContent=e?`Le galion l’a trop gêné. Rejoue l’éclaireur, ou laisse-lui de la place.`:`La chaîne était fermée quand il est arrivé. Ouvre-la plus tôt, ou rejoue le galion.`}else{let t=n===null||e<n;if(K6.textContent=n===null?`Premier temps sur ce niveau !`:e<n?`Nouveau record ! Avant : ${h8(n)}`:`Ton record : ${h8(n)}`,K6.classList.toggle(`record`,t),q(`titre-arrivee`).textContent=r===3?`Parfait !`:t&&n!==null?`Record !`:`Arrivé !`,n!==null&&e<n||r===3){let{departs:e,centre:t}=ch(J.parcours.arrivee);mb.lancer(e,t,7)}q6.textContent=r<3?`Pour 3 étoiles : moins de ${h8(J.etoiles.trois)}`:``}if(g5&&e!==null){let t=Math.abs(e-g5.temps).toFixed(1).replace(`.`,`,`),n=e<g5.temps;q(`titre-arrivee`).textContent=n?`Défi gagné !`:`Défi perdu…`,q6.textContent=n?`Tu bats ton ami de ${t} s !`:`Il te manque ${t} s. Rejoue !`}if(e===null)E0(`rate`);else{E0(`arrivee`);for(let e=0;e<r;e++)window.setTimeout(()=>E0(`etoile`,1,e),(1.75+e*.22)*1e3)}let a=e6(J),o=!!a&&$3(a)&&!J.parcours.fun;J6.hidden=!o,q(`bouton-revoir`).hidden=!1,q(`fin-equipage`).hidden=!X,q(`bouton-reessayer`).hidden=!!X,q(`fin-principaux`).hidden=!!X&&!o,q(`bouton-defier`).hidden=g5!==null||X!==null,q(`bouton-envoyer-equipage`).hidden=!X||!Yb,_8(`arrivee`)}q(`bouton-jouer`).addEventListener(`click`,()=>$?.etape===`prep`&&!$.course?U7():M8(b8));var xx=null,Sx=null,Cx=null,wx=new B1,Tx=0xff7a52,Ex=0xbfe9ff,Dx=0xd8c4ff,Ox=.8;function kx(){let e=$;if(!e?.derniere)return;Kx();let{types:t,gestes:n}=e.derniere,r=o3(J,t,n),i=c7(e),a=+(i===0),o=r[i],s=r[a];Tb(t[i]),Eb(t[a]),Ab();let c=[new F1(s,Ex,1.1,Y.obstacles),new F1(o,Tx,1.4,Y.obstacles)];for(let e of c)ib.add(e.objet);Cx={joueur:o,fantome:s,sillons:c,temps:0,vitesse:1,pause:!1,fin:Math.max(o.temps,s.temps),ensemble:I1([o,s]),record:null,avant:{pres:ab.near,loin:ab.far,camera:cb.far}},ab.far=Math.max(ab.far,1100),ab.near=Math.max(ab.near,420),cb.far=1600,cb.updateProjectionMatrix(),wx.reinitialiser();let l=l7(e).nom;q(`revoir-nom-joueur`).textContent=`Toi`,q(`revoir-temps-joueur`).textContent=h8(o.temps),jx(q(`etiquette-joueur`),`Toi`,o),q(`revoir-legende-fantome`).hidden=!1,q(`etiquette-fantome`).hidden=!1,q(`revoir-nom-fantome`).textContent=l,q(`revoir-temps-fantome`).textContent=h8(s.temps),jx(q(`etiquette-fantome`),l,s),q(`revoir-legende-record`).hidden=!0,Bx(),Ux(),zx(),Wx(),_8(`revoir`)}function Ax(){if(X5()?.derniere)return kx();if(!xx)return;Kx();let e=J.parcours,t=X&&Yb?b2(J,Yb,Sx?Zb:null):null,n=t?X===`eclaireur`?t.eclaireur:t.galion:A1(xx,p8(),Y,e.arrivee,$4[Wb(xx)]),r=Sx?t?X===`eclaireur`?t.galion:t.eclaireur:A1(Sx.fantome,e.depart,Y,e.arrivee,$4[Wb(Sx.fantome)]):null;t||(Tb(Wb(xx)),Eb(null,Wb(Sx?.fantome)));let i=[...r?[new F1(r,Ex,1.1,Y.obstacles)]:[],new F1(n,Tx,1.4,Y.obstacles)];for(let e of i)ib.add(e.objet);Ab();let a=[];if(X&&Ob&&Gx===`arrivee`){let e=b2(J,Ob.eclaireur,Ob.galion),t=e.eclaireur,n=e.galion;a.push(t,n);let r=(e,t)=>!!e&&!!t&&JSON.stringify(e.gestes)===JSON.stringify(t.gestes);X===`galion`&&r(Ob.eclaireur,Yb)||jb(`eclaireur`,null,t),X===`eclaireur`&&r(Ob.galion,Zb)||jb(`galion`,null,n);for(let e of Db){e.sillon=new F1(e.trace,Dx,.9,Y.obstacles),ib.add(e.sillon.objet);let t=document.createElement(`span`);t.className=`etiquette-bateau precedent`,jx(t,`Record`,e.trace),q(`revoir`).append(t),e.etiquette=t}}!X&&Nx&&Lx(r),Cx={joueur:n,fantome:r,sillons:i,temps:0,vitesse:1,pause:!1,fin:Math.max(n.temps,r?.temps??0,...a.map(e=>e.temps),...Ix().map(e=>e.temps)),ensemble:I1([n,...r?[r]:[],...a,...Ix()]),record:a.length===2?Math.max(a[0].temps,a[1].temps):null,avant:{pres:ab.near,loin:ab.far,camera:cb.far}},ab.far=Math.max(ab.far,1100),ab.near=Math.max(ab.near,420),cb.far=1600,cb.updateProjectionMatrix(),wx.reinitialiser();let o=L5&&I5?.adversaire?`1. ${I5.adversaire.nom}`:Gx===`debut`?`Ton record`:`Cette course`;q(`revoir-nom-joueur`).textContent=o,q(`revoir-temps-joueur`).textContent=h8(n.temps),jx(q(`etiquette-joueur`),o,n),q(`revoir-legende-fantome`).hidden=!r,q(`etiquette-fantome`).hidden=!r,Sx&&r&&(q(`revoir-nom-fantome`).textContent=Sx.nom,q(`revoir-temps-fantome`).textContent=h8(r.temps),jx(q(`etiquette-fantome`),I5?L5?`2. ${Sx.nom}`:Sx.nom:Sx.nom===`Ton ami`?`Ami`:Sx.nom===`Ta 2e course`?`2e course`:X===`galion`?`Éclaireur`:X===`eclaireur`?`Galion`:`Record`,r)),q(`revoir-legende-record`).hidden=Cx.record===null,Cx.record!==null&&(q(`revoir-temps-record`).textContent=h8(Cx.record)),Bx(),Ux(),zx(),Wx(),_8(`revoir`)}function jx(e,t,n){if(e.textContent=t,!n.arrive)return;let r=document.createElement(`b`);r.textContent=h8(n.temps),e.append(` `,r)}var Mx=`traversee.replayTous`,Nx=(()=>{try{return localStorage.getItem(Mx)===`1`}catch{return!1}})(),Px=5,Fx=0xd8c4ff;function Ix(){return Db.flatMap(e=>e.trace?[e.trace]:[])}function Lx(e){if(!xx)return;let t=J.parcours;if(I5?.tous)return Rx(I5.tous,e);let n=y5(),r=E5(J),i=[Gb(q_(J.id,n)),...i1(J.id,n).map(e=>Gb(e)),r&&r.gestes.length>0?{temps:r.temps,gestes:r.gestes,bateau:r.bateau}:null].filter(e=>e!==null),a=[xx,...e&&Sx?[Sx.fantome]:[]];for(let e of i){if(Db.length>=Px)break;if(a.some(t=>o1(t,e)))continue;a.push(e);let n=Wb(e),r=A1(e,t.depart,Y,t.arrivee,$4[n]);jb(n,null,r);let i=Db[Db.length-1];i.sillon=new F1(r,Fx,.7,Y.obstacles),ib.add(i.sillon.objet);let o=document.createElement(`span`);o.className=`etiquette-bateau precedent`,o.textContent=h8(e.temps),q(`revoir`).append(o),i.etiquette=o}}function Rx(e,t){let n=J.parcours,r=[xx,...t&&Sx?[Sx.fantome]:[]];for(let t of e){if(Db.length>=20)break;let e={temps:t.temps,gestes:t.gestes,bateau:t.bateau};if(r.some(t=>o1(t,e)))continue;r.push(e);let i=Wb(e),a=A1(e,n.depart,Y,n.arrivee,$4[i]);jb(i,null,a);let o=Db[Db.length-1];o.sillon=new F1(a,Fx,.6,Y.obstacles),ib.add(o.sillon.objet);let s=document.createElement(`span`);s.className=`etiquette-bateau precedent`,s.textContent=`${t.rang}. ${t.nom} ${h8(t.temps)}`,q(`revoir`).append(s),o.etiquette=s}}function zx(){let e=q(`revoir-tous`);e.hidden=!!X||!!$?.derniere,e.classList.toggle(`actif`,Nx),e.setAttribute(`aria-pressed`,String(Nx)),e.setAttribute(`aria-label`,Nx?`Montrer un seul fantôme`:`Montrer tous les fantômes`)}function Bx(){let e=Cx?.vitesse===2;q(`revoir-vitesse`).classList.toggle(`actif`,e),q(`revoir-vitesse-pastille`).hidden=!e,q(`revoir-vitesse`).setAttribute(`aria-label`,e?`Vitesse normale`:`Accélérer`)}var Vx=q(`revoir-pause`).innerHTML,Hx=`<svg class="icone-blanche" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 5.6c0-1.2 1.3-1.9 2.3-1.3l10 6.4c.9.6.9 2 0 2.6l-10 6.4c-1 .6-2.3-.1-2.3-1.3z"/></svg>`;function Ux(){let e=!!Cx?.pause;q(`revoir-pause`).innerHTML=e?Hx:Vx,q(`revoir-pause`).setAttribute(`aria-label`,e?`Reprendre`:`Pause`)}function Wx(){q(`revoir-verdict`).hidden=!0,q(`revoir-fin`).hidden=!0,q(`revoir-bas`).hidden=!1,q(`revoir`).classList.remove(`fini`)}q(`revoir-tous`).addEventListener(`click`,()=>{let e=Cx;if(e&&!X){Nx=!Nx;try{localStorage.setItem(Mx,Nx?`1`:`0`)}catch{}Ab(),Nx&&Lx(e.fantome),e.fin=Math.max(e.joueur.temps,e.fantome?.temps??0,...Ix().map(e=>e.temps)),e.ensemble=I1([e.joueur,...e.fantome?[e.fantome]:[],...Ix()]),zx()}});var Gx=`arrivee`;q(`bouton-revoir-debut`).addEventListener(`click`,()=>{let e=Gb(q_(J.id,y5()));if(!e)return;let t=Gb(X_(J.id,y5())),n=E5(J),r=n&&n.gestes.length>0&&(!t||n.temps<t.temps)?{fantome:{temps:n.temps,gestes:n.gestes,bateau:n.bateau},nom:`Ton ami`}:t?{fantome:t,nom:`Ta 2e course`}:null;xx=e,Sx=r,Gx=`debut`,v8(Ax)});function Kx(){if(Cx){Ab();for(let e of Cx.sillons)ib.remove(e.objet),e.liberer();ab.near=Cx.avant.pres,ab.far=Cx.avant.loin,cb.far=Cx.avant.camera,cb.updateProjectionMatrix(),Cx=null}}function qx(){v8(()=>{Kx(),L5?(L5=!1,y8(),U5()):(!X&&!$&&Kb(Ub),C9=!1,_8(Gx))})}function Jx(e){if($?.derniere&&e.fantome)return e.fantome.arrive?`Temps de l’équipe : ${h8(S2(e.fantome.temps,e.joueur.temps))}`:`Ta course : ${h8(e.joueur.temps)}`;if(X&&e.fantome)return e.fantome.arrive?`Ton équipage : ${h8(S2(e.fantome.temps,e.joueur.temps))}`+(e.record===null?``:` · record d’avant : ${h8(e.record)}`):`Le galion est resté bloqué`;if(!e.fantome||!Sx)return`Ta course : ${h8(e.joueur.temps)}`;let t=Math.abs(e.joueur.temps-e.fantome.temps).toFixed(2).replace(`.`,`,`);if(I5)return L5?`${I5.adversaire?.nom??`Le premier`} gagne de ${t} s`:Math.abs(e.joueur.temps-e.fantome.temps)<.005?`Égalité parfaite !`:e.joueur.temps<e.fantome.temps?`Tu bats ${Sx.nom} de ${t} s !`:`${Sx.nom} a encore ${t} s d’avance`;if(Gx===`debut`)return Math.abs(e.joueur.temps-e.fantome.temps)<.005?`Égalité parfaite !`:e.joueur.temps<e.fantome.temps?`Ton record gagne de ${t} s`:`${Sx.nom} gagne de ${t} s`;let n=Sx.nom===`Ton ami`?`ton ami`:`ton record`;return Math.abs(e.joueur.temps-e.fantome.temps)<.005?`Égalité parfaite !`:e.joueur.temps<e.fantome.temps?`Tu bats ${n} de ${t} s`:`${n===`ton ami`?`Ton ami`:`Ton record`} a encore ${t} s d’avance`}var Yx=new L;function Xx(e){return Yx.set(e.x,9,e.z).project(cb),Yx.z>=1||Math.abs(Yx.x)>1.1||Math.abs(Yx.y)>1.1?null:{x:(Yx.x+1)/2*window.innerWidth,y:(1-Yx.y)/2*window.innerHeight}}function Zx(e,t){e.style.visibility=t?`visible`:`hidden`,t&&(e.style.transform=`translate(${t.x.toFixed(1)}px, ${t.y.toFixed(1)}px) translate(-50%, -100%)`)}var Qx=q(`etiquette-coequipier`),$x=q(`bouton-mon-bateau`),e5=new L,t5=2.5,n5=null,r5=0;function i5(e){n5===e&&v9.elapsedTime<r5?n5=null:(n5=e,r5=v9.elapsedTime+t5)}function a5(e){e||(n5=null),$x.hidden=!0}Qx.addEventListener(`click`,()=>i5(z9));function o5(){return!n5||v9.elapsedTime>=r5||Z!==`depart`&&Z!==`course`?null:n5}var s5=[];function c5(e){for(;s5.length<=e;){let e=document.createElement(`button`);e.type=`button`,e.className=`icone-fantome`,e.setAttribute(`aria-label`,`Regarder ce fantôme`),e.innerHTML=`<svg aria-hidden="true"><use href="#icone-classique"/></svg>`;let t={bouton:e,use:e.querySelector(`use`),cible:null};e.addEventListener(`click`,()=>t.cible&&i5(t.cible)),q(`hud`).append(e),s5.push(t)}return s5[e]}function l5(){let e=(Z===`depart`||Z===`course`)&&!X&&!$&&!d8,t=[];if(e){gb.visible&&t.push({vue:z9,type:String(gb.userData.type??`classique`)});for(let e of Db)e.objet.visible&&t.push({vue:e.vue,type:String(e.objet.userData.type??`classique`)})}let n=window.innerWidth,r=window.innerHeight;t.forEach((e,t)=>{let i=c5(t);Yx.set(e.vue.x,7,e.vue.z).project(cb),e5.set(e.vue.x,7,e.vue.z).applyMatrix4(cb.matrixWorldInverse);let a=Math.hypot(e.vue.x-R9.x,e.vue.z-R9.z)>120,o=e5.z<0&&Math.abs(Yx.x)<=.95&&Math.abs(Yx.y)<=.9&&!a;if(i.bouton.hidden=!o,i.cible=e.vue,!o)return;i.bouton.style.transform=`translate(${((Yx.x+1)/2*n).toFixed(1)}px, ${((1-Yx.y)/2*r).toFixed(1)}px) translate(-50%, -100%)`;let s=`#icone-${e.type===`eclaireur`||e.type===`galion`?e.type:`classique`}`;i.use.getAttribute(`href`)!==s&&i.use.setAttribute(`href`,s)});for(let e=t.length;e<s5.length;e++)s5[e].bouton.hidden=!0}function u5(){cb.updateMatrixWorld(),l5();let e=Z5()&&(Z===`depart`||Z===`course`);e||(n5=null);let t=e;if(Qx.hidden=!t,!t)return;let n=X===`galion`?`eclaireur`:`galion`,r=$?.course?l7().nom:n===`eclaireur`?`Éclaireur`:`Galion`,i=!$?.course&&Qb.has(n),a=String(gb.userData.role??``),o=a.startsWith(`coequipier-`)?a.slice(11):n,s=window.innerWidth,c=window.innerHeight;e5.set(z9.x,7,z9.z).applyMatrix4(cb.matrixWorldInverse),Yx.set(z9.x,7,z9.z).project(cb);let l=e5.z<0,u=l&&Math.abs(Yx.x)<=.9&&Math.abs(Yx.y)<=.85,d=``;if(u){let e=(Yx.x+1)/2*s,t=(1-Yx.y)/2*c;Qx.style.transform=`translate(${e.toFixed(1)}px, ${t.toFixed(1)}px) translate(-50%, -100%)`}else{let e=e5.x<0,t=l?Math.min(c-160,Math.max(140,(1-Yx.y)/2*c)):c-160;d=e?`gauche`:`droite`,Qx.style.transform=`translate(${e?10:s-10}px, ${t.toFixed(1)}px) translate(${e?`0`:`-100%`}, -50%)`}let f=`${o}|${r}|${i}|${d}`;Qx.dataset.cle!==f&&(Qx.dataset.cle=f,q(`coequipier-use`).setAttribute(`href`,`#icone-${o}`),q(`coequipier-nom`).textContent=r,q(`coequipier-ami`).hidden=!i,Qx.classList.toggle(`coop`,!!$?.course),Qx.classList.toggle(`icone-seule`,!$?.course),$?.course&&Qx.style.setProperty(`--couleur`,u7($,+!!$.hote)),Qx.classList.toggle(`gauche`,d===`gauche`),Qx.classList.toggle(`droite`,d===`droite`),Qx.setAttribute(`aria-label`,i?`${r} de ton ami`:r))}function d5(){let e=Xx(R9),t=Cx?.fantome?Xx(z9):null;e&&t&&Math.abs(e.x-t.x)<130&&Math.abs(e.y-t.y)<26&&(t.y=e.y+26),Zx(q(`etiquette-joueur`),e),Cx?.fantome&&Zx(q(`etiquette-fantome`),t);let n=[e,t].filter(e=>e!==null);for(let e of Db){if(!e.etiquette)continue;let t=Xx(e.vue),r=t&&n.some(e=>Math.abs(e.x-t.x)<56&&Math.abs(e.y-t.y)<22);Zx(e.etiquette,r?null:t),t&&!r&&n.push(t)}}function f5(e,t){let n=Cx;if(!n)return;let r=n.vitesse;if(n.vitesse===1){let e=Math.abs(n.temps-n.joueur.temps);e<.8&&(r=.35+e/.8*.65)}n.pause||(n.temps=Math.min(n.temps+e*r,n.fin+Ox+30));let i=j1(n.joueur,n.temps);if(Object.assign(Q,{x:i.x,z:i.z,cap:i.cap,vitesse:i.vitesse,temps:Math.min(n.temps,n.joueur.temps),boueesPassees:i.boueesPassees}),Object.assign(R9,{x:i.x,z:i.z,cap:i.cap}),u8=i.direction,n.fantome){let e=j1(n.fantome,n.temps);Object.assign(z9,{x:e.x,z:e.z,cap:e.cap})}n.sillons.forEach((e,r)=>e.montrer(n.temps,t,n.fantome&&r===0?z9:R9));for(let e of Db){if(!e.trace)continue;let r=j1(e.trace,n.temps);Object.assign(e.vue,{x:r.x,z:r.z,cap:r.cap}),e.sillon?.montrer(n.temps,t,e.vue)}q(`revoir-chrono`).textContent=h8(Math.min(n.temps,n.fin));let a=q(`revoir-verdict`);if(n.temps>n.fin+Ox&&a.hidden){q(`revoir-verdict-texte`).textContent=Jx(n),a.hidden=!1,q(`revoir-fin`).hidden=!1,q(`revoir-bas`).hidden=!0,q(`revoir`).classList.add(`fini`);let e=$?e9(J):e6(J);q(`revoir-suivant`).hidden=!e||!$3(e)||!!$?.amiParti||!!I5||!!J.parcours.fun,q(`revoir-reessayer`).hidden=!!$?.amiParti}}q(`bouton-revoir`).addEventListener(`click`,()=>{Gx=`arrivee`,v8(Ax)}),q(`revoir-fermer`).addEventListener(`click`,qx),q(`revoir-plan`).addEventListener(`click`,()=>wx.planSuivant()),q(`revoir-vitesse`).addEventListener(`click`,()=>{Cx&&(Cx.vitesse=Cx.vitesse===1?2:1,Bx())}),q(`revoir-pause`).addEventListener(`click`,()=>{Cx&&(Cx.pause=!Cx.pause,Ux())});function p5(e){let t=Cx;t&&(t.temps=Math.max(0,Math.min(t.fin,e)),Wx())}q(`revoir-recommencer`).addEventListener(`click`,()=>{Cx&&(p5(0),Cx.pause=!1,Ux(),wx.reinitialiser())});function m5(){X&&Y8()||!X&&!$&&!I5&&d6(J,zy).length>1?x8(J,!0):M8()}function h5(e){L5=!1,v8(()=>{Kx(),C9=!1,e()})}q(`revoir-reessayer`).addEventListener(`click`,()=>$?t9(`rejouer`):h5(()=>{X&&a8(X),m5()})),q(`revoir-suivant`).addEventListener(`click`,()=>{if($)return t9(`suivant`);let e=e6(J);e&&h5(()=>x8(e))}),q(`revoir-niveaux`).addEventListener(`click`,()=>$?i9():h5(()=>y8(J))),x6.addEventListener(`click`,()=>{Z===`revoir`?wx.planSuivant():Z===`tour`&&z8()}),window.addEventListener(`keydown`,e=>{Z===`revoir`&&e.key===`Escape`&&qx()});var g5=null;function _5(e){return e.equipage?{regles:3,parcours:e.parcours,equipage:4,bateaux:5}:e.bateau?{regles:3,parcours:e.parcours,bateau:e.bateau,bateaux:5}:{regles:3,parcours:e.parcours}}function v5(e){return`${b5(e)}-e4`}function y5(e=J){return G_(_5(e))}function b5(e=J){return W_(_5(e))}async function x5(e){try{let{Capacitor:t}=await b6(async()=>{let{Capacitor:e}=await import(`./dist-BSHs01r2.js`);return{Capacitor:e}},[],import.meta.url);if(t.isNativePlatform()){let{Share:t}=await b6(async()=>{let{Share:e}=await import(`./esm-BOJ7AlTx.js`);return{Share:e}},__vite__mapDeps([0,1]),import.meta.url);await t.share({text:e,dialogTitle:`Défier un ami`});return}if(navigator.share){await navigator.share({text:e});return}}catch(e){if(e instanceof Error&&/cancel|abort/i.test(e.name+e.message))return}try{await navigator.clipboard.writeText(e),J8(`Message copié !`)}catch{J8(`Partage impossible`)}}q(`bouton-defier`).addEventListener(`click`,async()=>{let e=q_(J.id,y5());if(!e)return;let t=await A_(J.id,{...e,empreinte:b5()}),n=L_(zy.indexOf(J)+1,e.temps),r=location.protocol===`https:`&&location.hostname!==`localhost`&&window.top===window;await x5(`⛵ Défi Piracing ! Bats mon temps de ${h8(e.temps)} sur « ${J.nom} ».\n`+(r?`Touche ce lien pour jouer contre mon bateau :\n${location.origin}${location.pathname}#defi=${t}\nOu ouvre Piracing, touche « Défi reçu » et tape le code ${n}`:`Ouvre Piracing, touche « Défi reçu » et tape le code ${n}\n(ou colle tout ce message pour jouer contre mon bateau : ${t})`))});function S5(){return location.protocol===`https:`&&location.hostname!==`localhost`&&window.top===window?`${location.origin}${location.pathname}`:null}function C5(){return zy.flatMap(e=>{let t=q_(e.id,y5(e));return t?[{niveau:e.id,fantome:{...t,empreinte:b5(e)}}]:[]})}q(`bouton-partager-tout`).addEventListener(`click`,async()=>{let e=C5();if(e.length===0)return;let t=await j_(e),n=zy.reduce((e,t)=>e+Q3(t),0),r=S5(),i=e.length>1?`x`:``;await x5(`⛵ Défi Piracing ! Bats mes temps sur ${e.length} niveau${i} (★ ${n}).\n`+(r?`Touche ce lien : mes bateaux t’attendent sur chaque niveau.\n${r}#defi=${t}`:`Ouvre Piracing, touche « Défi reçu » et colle tout ce message.\n${t}`))});var w5=`traversee-defis-ami`,T5=new Map;function E5(e){let t=T5.get(e.id);return t&&t.empreinte===b5(e)?t:null}function D5(){let e=zy.filter(e=>E5(e));q(`bandeau-ami`).hidden=e.length===0;let t=e.filter(e=>{let t=X3(e);return t!==null&&t<E5(e).temps}).length;q(`texte-ami`).textContent=`Défis de ton ami`,q(`score-ami`).textContent=`${t} / ${e.length} battu${t>1?`s`:``}`,q(`bouton-partager-tout`).hidden=C5().length===0}function O5(e,t){T5=new Map(t.map(e=>[e.niveau,e]));try{e?localStorage.setItem(w5,e):localStorage.removeItem(w5)}catch{}}q(`bouton-oublier-ami`).addEventListener(`click`,()=>{O5(null,[]),D5()});var k5=q(`fenetre-defi`),A5=q(`texte-defi`),j5=q(`erreur-defi`);async function M5(e){let t=N_(e);if(!t){let t=R_(e),n=t?zy[t.numero-1]:void 0;return t?n?(v8(()=>{g5={niveau:n.id,temps:t.temps,empreinte:b5(n),gestes:[]},x8(n)}),null):`Ce niveau n’existe pas dans ta version du jeu.`:`Code introuvable : il ressemble à 12-4127.`}if(t.startsWith(`TRV3`)){let e=await I_(t);if(!e)return`Ce code d’équipage est abîmé.`;let n=zy.find(t=>t.id===e.niveau);return n?e.empreinte===b5(n)?(v8(()=>N5(n,e)),null):`Cet équipage vient d’une autre version du niveau : mettez tous les deux le jeu à jour.`:`Ce niveau n’existe pas dans ta version du jeu.`}let n=await F_(t);if(!n)return`Ce code de défi est abîmé.`;if(t.startsWith(`TRV2`)){let e=n.filter(e=>{let t=zy.find(t=>t.id===e.niveau);return t&&e.empreinte===b5(t)});return e.length===0?`Ces défis viennent d’une autre version du jeu : mettez tous les deux le jeu à jour.`:(O5(t,n),v8(()=>{y8(),J8(`${e.length} défi${e.length>1?`s`:``} reçu${e.length>1?`s`:``} !`)}),null)}let r=n[0],i=zy.find(e=>e.id===r.niveau);return i?r.empreinte===b5(i)?(v8(()=>{g5=r,x8(i)}),null):`Ce défi vient d’une autre version du niveau : mettez tous les deux le jeu à jour.`:`Ce niveau n’existe pas dans ta version du jeu.`}function N5(e,t){g5=null,i8(e);let n=y5(e),r={temps:0,empreinte:n,gestes:t.eclaireur},i=t.galion?{temps:0,empreinte:n,gestes:t.galion}:null,a=C2(e,r,i);a.eclaireur===null?(x8(e),J8(`L’éclaireur de ton ami n’arrive pas : rejoue-le !`)):(r.temps=a.eclaireur,Yb=r,Xb=a.leviers,Qb=new Set([`eclaireur`]),i&&a.galion!=null&&(i.temps=a.galion,Zb=i,Qb.add(`galion`)),x8(e),J8(Zb?`Votre équipage : ${h8(a.equipage)} !`:`Ton ami a joué l’éclaireur : à toi le galion !`))}async function P5(){if(!Yb)return;let e=await M_(J.id,b5(),Yb,Zb),t=S5(),n=t?`${t}#defi=${e}`:null;await x5(`${Zb?`⛵ Piracing : notre équipage sur « ${J.nom} » ! Éclaireur ${h8(Yb.temps)}, galion ${h8(Zb.temps)}.\nÀ toi de rejouer l’un des deux bateaux pour gagner du temps.`:`⛵ Piracing : j’ai ouvert la route avec l’éclaireur sur « ${J.nom} » (${h8(Yb.temps)}).\nÀ toi de jouer le galion ! Le temps de l’équipage, c’est celui du dernier arrivé.`}\n`+(n?`Touche ce lien :\n${n}`:`Ouvre Piracing, touche « Défi reçu » et colle tout ce message.\n${e}`))}for(let e of[`bouton-envoyer-equipage`,`relais-envoyer`])q(e).addEventListener(`click`,()=>void P5());q(`bouton-defi-recu`).addEventListener(`click`,async()=>{A5.value=``,j5.textContent=``,k5.hidden=!1;try{let e=await navigator.clipboard.readText();N_(e)&&(A5.value=e)}catch{}A5.focus()}),q(`bouton-annuler-defi`).addEventListener(`click`,()=>k5.hidden=!0),q(`bouton-relever-defi`).addEventListener(`click`,async()=>{let e=await M5(A5.value);j5.textContent=e??``,e||(k5.hidden=!0)}),A5.addEventListener(`keydown`,e=>{e.key!==`Enter`||e.shiftKey||(e.preventDefault(),q(`bouton-relever-defi`).click())});try{let e=localStorage.getItem(w5);e&&F_(e).then(e=>{e&&T5.size===0&&(T5=new Map(e.map(e=>[e.niveau,e])),D5())})}catch{}function F5(){location.hash.includes(`defi=`)&&M5(decodeURIComponent(location.hash)).then(()=>history.replaceState(null,``,location.pathname))}F5(),window.addEventListener(`hashchange`,F5),q(`bouton-reessayer`).addEventListener(`click`,()=>{if($)return t9(`rejouer`);v8(m5)});for(let e of[`bouton-galion`,`fin-galion`])q(e).addEventListener(`click`,()=>X8(`galion`));for(let e of[`relais-refaire`,`fin-eclaireur`])q(e).addEventListener(`click`,()=>X8(`eclaireur`));q(`debut-eclaireur`).addEventListener(`click`,()=>v8(()=>{a8(`eclaireur`),M8(!0)})),q(`debut-galion`).addEventListener(`click`,()=>v8(()=>{a8(`galion`),M8(!0)})),q(`bouton-changer-bateau`).addEventListener(`click`,()=>{let e=Y8();e&&X8(e)}),J6.addEventListener(`click`,()=>{if($)return t9(`suivant`);let e=e6(J);e&&v8(()=>x8(e))}),q(`bouton-quitter`).addEventListener(`click`,()=>{O7(!0),v8(y8)}),q(`bouton-recommencer`).addEventListener(`click`,()=>v8(m5)),document.querySelectorAll(`[data-retour-liste]`).forEach(e=>e.addEventListener(`click`,()=>{if($)return i9();v8(()=>y8(J))}));var I5=null,L5=!1,R5=q(`ecran-jour`),z5=q(`jour-etat`),B5=q(`jour-pseudo`);function V5(){let e=h3(),t=y3(e);return{date:e,niveau:t,empreinte:b5(t),adversaire:null,tous:null}}function H5(){let e=Math.ceil(g3()/6e4),t=Math.floor(e/60);return t>0?`${t} h ${String(e%60).padStart(2,`0`)}`:`${e} min`}function U5(){let e=V5();C8.hidden=!0,R5.hidden=!1,q(`jour-niveau`).textContent=e.niveau.nom,q(`jour-bateau`).textContent={classique:`avec La Mouette`,eclaireur:`avec l’éclaireur`,galion:`avec le galion`}[b3(e.niveau)],q(`jour-prochain`).textContent=`Nouveau défi dans ${H5()}.`,B5.value=s7.nom,q(`jour-moi`).textContent=``,q(`jour-classement`).replaceChildren(),q(`jour-replay-premier`).hidden=!0,q(`jour-replay-tous`).hidden=!0,z5.textContent=`Chargement du classement…`,M3().then(()=>E3(e.date,e.niveau,e.empreinte)).then(e=>{R5.hidden||(W5(e),z5.textContent=e.total===0?`Personne n’a encore joué aujourd’hui : à toi l’honneur !`:``,q(`jour-replay-premier`).hidden=e.total===0,q(`jour-replay-tous`).hidden=e.total<3)}).catch(()=>{z5.textContent=`Pas de réseau : tu peux jouer, ton temps partira plus tard.`})}function W5(e){let t=e=>{let t=document.createElement(`li`);t.style.setProperty(`--couleur`,N3[e.couleur]??`#ccc`),t.classList.toggle(`moi`,!!e.moi);let n=document.createElement(`span`);n.className=`rang`,n.textContent=`${e.rang}.`;let r=document.createElement(`span`);r.className=`nom`,r.textContent=e.nom+(e.moi?` (toi)`:``);let i=document.createElement(`span`);return i.className=`temps`,i.textContent=h8(e.temps),t.append(n,r,i),t},n=e.haut.map(t);if(e.autour.length>0){let r=document.createElement(`li`);r.className=`trou`,r.textContent=`…`,n.push(r,...e.autour.map(t))}q(`jour-classement`).replaceChildren(...n),q(`jour-moi`).textContent=e.moi?`Ton meilleur temps : ${h8(e.moi.temps)} · ${e.moi.rang}${e.moi.rang===1?`er`:`e`} sur ${e.total}`:e.total>0?`${e.total} pirate${e.total>1?`s ont`:` a`} déjà joué aujourd’hui.`:``}function G5(){s7={...s7,nom:I3(B5.value)},z3(s7)}async function K5(){G5();let e=V5();z5.textContent=`On hisse les voiles…`;try{let[t]=await D3(e.date,e.niveau,e.empreinte,1);t&&(e.adversaire={nom:t.nom,fantome:{temps:t.temps,gestes:t.gestes,bateau:t.bateau}})}catch{}R5.hidden=!0,v8(()=>{i8(e.niveau),I5=e,Kb(b3(e.niveau)),M8(!0)})}function q5(e){let t=I5;_8(`arrivee`),eC=v9.elapsedTime+3.5,q(`titre-arrivee`).textContent=`Défi du jour`,W6.innerHTML=``,G6.textContent=h8(e.temps),q(`detail-equipage`).hidden=!0,K6.classList.remove(`record`),K6.textContent=`Envoi au classement…`,q6.textContent=``;for(let e of[`bouton-defier`,`bouton-envoyer-equipage`,`fin-equipage`])q(e).hidden=!0;q(`bouton-revoir`).hidden=!1,q(`bouton-reessayer`).hidden=!1,J6.hidden=!0,O3({date:t.date,niveau:t.niveau.id,empreinte:t.empreinte,nom:s7.nom,couleur:s7.couleur,bateau:b3(t.niveau),course:e}).then(n=>{if(I5!==t)return;let r=n.moi;if(!r)return;let i=Math.abs(r.temps-e.temps)<.005;K6.textContent=i?`${r.rang}${r.rang===1?`er`:`e`} sur ${n.total} aujourd’hui !`:`Ton meilleur du jour reste ${h8(r.temps)} (${r.rang}${r.rang===1?`er`:`e`} sur ${n.total}).`,K6.classList.toggle(`record`,i&&r.rang<=3),q6.textContent=r.rang>1&&n.haut[0]?`Le premier : ${n.haut[0].nom} en ${h8(n.haut[0].temps)}`:``}).catch(()=>{I5===t&&(K6.textContent=`Pas de réseau : ton temps partira au classement plus tard.`)}),D3(t.date,t.niveau,t.empreinte,20).then(e=>{I5===t&&(t.tous=e)}).catch(()=>void 0)}async function J5(e){let t=V5();z5.textContent=`Chargement…`;let n;try{n=await D3(t.date,t.niveau,t.empreinte,e?20:2)}catch{z5.textContent=`Pas de réseau.`;return}if(n.length===0)return;z5.textContent=``,R5.hidden=!0;let r=e=>({temps:e.temps,gestes:e.gestes,bateau:e.bateau});v8(()=>{i8(t.niveau),t.tous=e?n:null,I5=t,Nx=e,xx=r(n[0]),Sx=n[1]?{fantome:r(n[1]),nom:n[1].nom}:null,t.adversaire={nom:n[0].nom,fantome:xx},Gx=`debut`,L5=!0,Ax()})}q(`bouton-jour`).addEventListener(`click`,U5),q(`bouton-essai`).addEventListener(`click`,()=>v8(()=>x8(Bv))),q(`jour-fermer`).addEventListener(`click`,()=>{G5(),R5.hidden=!0,Z!==`liste`&&v8(()=>y8())}),q(`jour-jouer`).addEventListener(`click`,()=>void K5()),q(`jour-replay-premier`).addEventListener(`click`,()=>void J5(!1)),q(`jour-replay-tous`).addEventListener(`click`,()=>void J5(!0)),B5.addEventListener(`change`,G5);var $=null,Y5=[`eclaireur`,`classique`,`galion`];q(`bouton-duo`).hidden=!_b,q(`titre-coop`).hidden=!_b;function X5(){return $}function Z5(){return(X!==null||$?.course!=null)&&yb!==null}var Q5=Id(0,0,0),$5={get etat(){return $?.course&&(Q5=$.course.etatAmi),Q5},arrive:!1,aBonPort:!1,pas(){}},e7=q(`fenetre-duo`),t7=q(`duo-code`),n7=q(`duo-saisie`),r7=q(`duo-etat`),i7=q(`coop-etat`),a7=q(`coop-pseudo`),o7=q(`info-coop`),s7=R3();function c7(e){return+!e.hote}function l7(e=$){return e?.joueurs[+!!e.hote]?.profil??{nom:`Ton ami`,couleur:1}}function u7(e,t){let n=e.joueurs[t]?.profil.couleur??1,r=e.joueurs[0]?.profil.couleur;return N3[t===1&&r===n?(n+1)%N3.length:n]??N3[0]}function d7(){let e=(e,t)=>{e.userData.lisere!==t&&(e.userData.lisere=t,Wh(e,t))};e(hb,$?u7($,+!$.hote):null);let t=$?.course&&String(gb.userData.role??``).startsWith(`coequipier-`);e(gb,t?u7($,+!!$.hote):null)}function f7(e=$){return!!e&&!!e.joueurs[+!!e.hote]&&!e.amiParti}var p7=0;function m7(){o7.dataset.ou=Z===`course`||Z===`depart`?`course`:Z===`arrivee`||Z===`revoir`?`fin`:`haut`}function h7(e,t=``,n=!1){o7.innerHTML=t?`<svg viewBox="0 0 24 24" aria-hidden="true">${t}</svg>`:``,o7.append(e),m7(),o7.hidden=!1,p7=n?1/0:performance.now()+2600,n||window.setTimeout(()=>{performance.now()>=p7-10&&(o7.hidden=!0)},2600)}function g7(){p7=0,o7.hidden=!0}var _7=`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 3v18" class="hampe"/><path d="M6.5 4.5h12l-3 4 3 4h-12z" class="toile"/></svg>`;function v7(){q(`coop-couleurs`).replaceChildren(...N3.map((e,t)=>{let n=document.createElement(`button`);return n.type=`button`,n.className=`pavillon`,n.style.setProperty(`--couleur`,e),n.setAttribute(`role`,`radio`),n.setAttribute(`aria-checked`,String(t===s7.couleur)),n.setAttribute(`aria-label`,`Pavillon ${t+1}`),n.innerHTML=_7,n.addEventListener(`click`,()=>{s7={...s7,couleur:t},z3(s7),v7(),x7()}),n}))}function y7(){$&&!$.amiParti?$.hote?k7($.etape===`carte`?`salon`:$.etape):A7($.etape):(O7(!0),C8.hidden=!0,e7.hidden=!1,q(`coop-accueil`).hidden=!1,q(`coop-salon`).hidden=!0,q(`coop-choisir`).hidden=!0,r7.textContent=``,n7.value=``)}function b7(){s7={...s7,nom:I3(a7.value)},z3(s7)}function x7(){let e=$;if(!e)return;let t=e.joueurs[c7(e)];t&&(t.profil=s7),e.hote?j7():f7(e)&&e.canal.envoyer({t:`bonjour`,version:5,profil:s7}),B7()}var S7=0;a7.addEventListener(`input`,()=>{window.clearTimeout(S7),S7=window.setTimeout(()=>{a7.value.trim()&&(b7(),x7())},400)}),a7.addEventListener(`change`,()=>{b7(),a7.value=s7.nom,x7()});function C7(){let e=e=>Qy.indexOf(n2(e))*2+ +!!e.bonus;return zy.filter(e=>!e.equipage&&$3(e)).sort((t,n)=>e(t)-e(n))}function w7(e){let t=e.bateau??`classique`;return u6(t)?t:`classique`}function T7(){let e=C7(),t=e.includes(J)?J:e[0];D7(s3(),!0,t.id),$.joueurs[0]={profil:s7,type:w7(t),pret:!1},A7(`salon`)}function E7(e){let t=(e??n7.value).replace(/\D/g,``);if(t.length!==4){r7.textContent=`Le code a 4 chiffres.`;return}D7(t,!1,J.id),r7.textContent=`Connexion…`;let n=()=>$?.canal.envoyer({t:`bonjour`,version:5,profil:s7});n(),$.minuterie=window.setInterval(n,1e3)}function D7(e,t,n){let r=f3(e,t);$={canal:r,hote:t,code:e,joueurs:[{profil:s7,type:`classique`,pret:!1},null],etape:`salon`,niveauId:n,types:null,course:null,envoyes:0,attente:!1,veut:null,amiVeut:null,amiParti:!1,bloqueDepuis:null,minuterie:null,enLigne:!0,derniere:null},r.surMessage=q7,`surEtat`in r&&(r.surEtat=e=>{$&&($.enLigne=e),q(`coop-salon`).hidden?e7.hidden?e||h7(`Liaison coupée, on réessaie…`):r7.textContent=e?`Connexion…`:`Liaison coupée, on réessaie…`:B7()}),`surComplet`in r&&(r.surComplet=()=>{O7(!1),y7(),r7.textContent=t?`Ce code est déjà pris : crée une autre partie.`:`Cette partie est déjà complète (deux joueurs).`})}function O7(e){$&&(e&&!$.amiParti&&$.canal.envoyer({t:`quitter`}),$.minuterie!==null&&clearInterval($.minuterie),$.canal.fermer(),$=null,e7.hidden=!0,p7===1/0&&g7(),q(`palette-messages`).hidden=!0,q(`debut-coop`).hidden=!0,q(`liaison`).hidden=!0,r9(!1),s9())}function k7(e,t){let n=$;n&&n.hote&&(t&&(n.niveauId=t.id),A7(e),j7())}function A7(e){let t=$;if(!t)return;let n=t.etape;t.etape=e;let r=zy.find(e=>e.id===t.niveauId)??J;if(e!==`prep`||n!==`prep`||J!==r){t.veut=t.amiVeut=null;for(let e of t.joueurs)e&&(e.pret=!1)}v8(()=>{if(Kx(),p7===1/0&&g7(),t.course=null,t.attente=!1,yb===$5&&(yb=null),e===`salon`)(Z!==`debut`||J!==r)&&(i8(r),x8(r,!0)),q(`debut-coop`).hidden=!0,e7.hidden=!1,q(`coop-accueil`).hidden=!0,q(`coop-salon`).hidden=!1,B7();else if(e===`carte`)e7.hidden=!0,y8(r),h7(t.hote?`Choisis le niveau pour vous deux.`:`${l7(t).nom} choisit le niveau…`,``,!t.hote);else{e7.hidden=!0,i8(r),x8(r,!0);let e=t.joueurs[c7(t)];u6(e.type)&&n===`prep`||(e.type=w7(r)),Kb(e.type),t.hote||t.canal.envoyer({t:`choix`,type:e.type,pret:!1}),V7()}r9(!0),s9()})}function j7(){let e=$;if(!e||!e.hote||!e.joueurs[1])return;let t=zy.find(t=>t.id===e.niveauId);e.canal.envoyer({t:`salon`,etape:e.etape,niveau:t.id,empreinte:b5(t),joueurs:[e.joueurs[0],e.joueurs[1]],carte:e.etape===`carte`?M7():void 0})}function M7(){return Qy.flatMap(e=>[e,...t2(e)]).map(e=>Z3(e)?String(Q3(e)):$3(e)?`.`:`-`).join(``)}var N7=-1,P7=null;F6.addEventListener(`scroll`,()=>{let e=$;e&&e.hote&&e.etape===`carte`&&e.joueurs[1]&&P7===null&&(P7=window.setTimeout(()=>{if(P7=null,!$||$.etape!==`carte`)return;let e=F7();e>=0&&e!==N7&&(N7=e,$.canal.envoyer({t:`vue`,i:e}))},250))});function F7(){let e=F6.scrollTop+F6.clientHeight/2,t=-1,n=1/0;return I6.querySelectorAll(`.carte-niveau`).forEach((r,i)=>{let a=Math.abs(I6.offsetTop+r.offsetTop+r.offsetHeight/2-e);a<n&&(n=a,t=i)}),t}function I7(e){let t=I6.querySelectorAll(`.carte-niveau`)[e];t&&Z===`liste`&&F6.scrollTo({top:I6.offsetTop+t.offsetTop+t.offsetHeight/2-F6.clientHeight/2,behavior:`smooth`})}var L7=0;function R7(e,t,n){let r=++L7,i=document.createElement(`span`);return i.className=`fanion-coop ${n}`,i.style.setProperty(`--c`,e),i.innerHTML=`<svg viewBox="0 0 34 40" aria-hidden="true"><defs><linearGradient id="fc-t${r}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" class="clair"/><stop offset=".55" class="moyen"/><stop offset="1" class="fonce"/></linearGradient><linearGradient id="fc-h${r}" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#c98a4b"/><stop offset="1" stop-color="#7a4520"/></linearGradient><radialGradient id="fc-o${r}" cx=".35" cy=".35" r=".7"><stop offset="0" stop-color="#fff6c8"/><stop offset=".5" stop-color="#f7c533"/><stop offset="1" stop-color="#b9780e"/></radialGradient></defs><rect x="6.6" y="3" width="2.8" height="36" rx="1.4" fill="url(#fc-h${r})" stroke="#4a2a10" stroke-width=".9"/><g class="toile"><path d="M9 5C14 2 18 8 23 5C25 4 27 4 29 5L29 17C27 16 25 16 23 17C18 20 14 14 9 17Z" fill="url(#fc-t${r})" stroke="rgba(0,0,0,.45)" stroke-width="1.1" stroke-linejoin="round"/><g transform="translate(19 11)"><circle r="3.2" fill="#fff"/><rect x="-1.9" y="1.6" width="3.8" height="2" rx=".6" fill="#fff"/><circle cx="-1.2" cy="-.2" r=".9" class="yeux"/><circle cx="1.2" cy="-.2" r=".9" class="yeux"/></g></g><circle cx="8" cy="3.2" r="2.6" fill="url(#fc-o${r})" stroke="#7a4a08" stroke-width=".7"/></svg>`+(t?`<span class="sceau">✓</span>`:``),i}function z7(e){return[0,1].map(t=>{let n=e.joueurs[t],r=document.createElement(`li`);if(r.className=`coop-joueur`,!n)return r.classList.add(`absent`),r.textContent=e.hote?`En attente du second…`:`…`,r;r.style.setProperty(`--couleur`,u7(e,t)),r.innerHTML=_7;let i=document.createElement(`span`);i.className=`nom`,i.textContent=n.profil.nom+(t===c7(e)?` (toi)`:``);let a=document.createElement(`small`);return a.className=`role`,a.textContent=t===0?`Chef`:`Second`,r.append(i,a),r})}function B7(){let e=$;if(!e||q(`coop-salon`).hidden)return;t7.textContent=e.code,q(`coop-joueurs`).replaceChildren(...z7(e)),document.activeElement!==a7&&(a7.value=s7.nom),v7();let t=f7(e),n=q(`coop-choisir`);n.hidden=!e.hote,n.toggleAttribute(`disabled`,!t),i7.textContent=e.enLigne?t?e.hote?`Tu es le chef d’équipage : choisis le niveau.`:`${l7(e).nom} est le chef d’équipage : il choisit le niveau.`:e.hote?`Donne le code à ton ami, ou touche « Inviter ».`:`Connexion…`:`Liaison coupée, on réessaie…`}function V7(){let e=$;if(!e||e.etape!==`prep`||Z!==`debut`)return;let t=e.joueurs[c7(e)],n=q(`choix-bateau`),r=Y5.filter(e=>u6(e));n.hidden=r.length<2,n.replaceChildren(...r.map(n=>{let r=document.createElement(`button`);r.type=`button`;let i=document.createElement(`img`);i.src=D8(n),i.alt=``;let a=document.createElement(`span`);return a.textContent=T8[n],r.append(i,a),r.classList.toggle(`pris`,n===t.type),[0,1].forEach(t=>{let i=e.joueurs[t];i&&i.type===n&&r.append(R7(u7(e,t),i.pret,t===0?`chef`:`second`))}),r.addEventListener(`click`,()=>H7(n)),r})),q(`debut-coop`).hidden=!1;let i=[0,1].map(t=>e.joueurs[t]).filter(e=>e),a=i.filter(e=>e.pret).map(e=>e.profil.nom),o=i.filter(e=>!e.pret).map(e=>e.profil.nom);q(`debut-coop-etat`).textContent=[...a.length?[`${a.join(` et `)} ${a.length>1?`sont prêts`:`est prêt`}`]:[],...o.length?[`on attend ${o.join(` et `)}`]:[]].join(` · `),q(`coop-changer-niveau`).hidden=!e.hote,q(`bouton-revoir-debut`).hidden=!0,q(`debut-equipage`).hidden=!0,q(`bouton-jouer`).hidden=!1,q(`texte-jouer`).textContent=t.pret?`Pas prêt`:`Prêt !`,q(`bouton-jouer`).classList.toggle(`secondaire`,t.pret);let s=zy.find(t=>t.id===e.niveauId),c=V3(s.id,v5(s));q(`debut-objectifs`).innerHTML=`<span class="objectif"><span class="etoiles-mini">${mf.repeat(3)}</span> ${h8(s.etoiles.trois)}</span>`+(c===null?``:`<span class="objectif record">Record coop ${h8(c)}</span>`)}function H7(e){let t=$;if(!t)return;let n=t.joueurs[c7(t)];n.type=e,n.pret=!1,Kb(e),C9=!1,W7()}function U7(){let e=$;if(!e)return;let t=e.joueurs[c7(e)];t.pret=!t.pret,W7(),t.pret&&!e.joueurs[+!!e.hote]?.pret&&h7(`On attend ${l7(e).nom}…`)}function W7(){let e=$,t=e.joueurs[c7(e)];e.hote?j7():e.canal.envoyer({t:`choix`,type:t.type,pret:t.pret}),V7(),e.hote&&G7()}function G7(){let e=$;if(!e||!e.hote||!e.joueurs[1]||e.etape!==`prep`)return;let[t,n]=e.joueurs;if(!t.pret||!n.pret)return;let r=[t.type,n.type],i=zy.find(t=>t.id===e.niveauId);e.canal.envoyer({t:`partir`,niveau:i.id,empreinte:b5(i),types:r}),e.types=r,Y7(i)}async function K7(){let e=$;if(!e)return;let t=l3(e.code),n=`Viens jouer avec moi à Piracing ! Code ${e.code}`;try{if(navigator.share){await navigator.share({title:`Piracing`,text:n,url:t});return}}catch{return}try{await navigator.clipboard.writeText(`${n} : ${t}`),h7(`Lien copié !`)}catch{h7(`Code : ${e.code}`)}}function q7(e){let t=$;if(t)switch(e.t){case`bonjour`:{if(!t.hote)return;if(e.version!==5){t.canal.envoyer({t:`refus`,raison:`Vos deux jeux ne sont pas à la même version : rechargez la page tous les deux.`});return}let n=!t.joueurs[1];t.joueurs[1]={profil:L3(e.profil),type:t.joueurs[1]?.type??`classique`,pret:!1},j7(),B7(),s9(),n&&(h7(`${t.joueurs[1].profil.nom} monte à bord !`),E0(`cloche`));return}case`salon`:{if(t.hote)return;let n=zy.find(t=>t.id===e.niveau);if(!n||b5(n)!==e.empreinte){r7.textContent=`Ce niveau n’est pas le même chez ton ami : rechargez la page tous les deux.`,h7(`Ce niveau n’est pas le même chez ton ami : rechargez la page tous les deux.`);return}let r=t.minuterie!==null;t.minuterie!==null&&clearInterval(t.minuterie),t.minuterie=null;let i=t.joueurs[1]??{profil:s7,type:w7(n),pret:!1};t.joueurs=[{...e.joueurs[0],profil:L3(e.joueurs[0].profil)},{...i,profil:s7}];let a=e.carte!==void 0&&e.carte!==t.carteChef;e.carte!==void 0&&(t.carteChef=e.carte);let o=r||t.etape!==e.etape||t.niveauId!==n.id||e.etape===`carte`&&a;if(t.niveauId=n.id,t.course&&(Z===`course`||Z===`depart`))return;o?A7(e.etape):t.etape===`salon`?B7():V7();return}case`choix`:if(!t.hote||!t.joueurs[1])return;t.joueurs[1].type=Y5.includes(e.type)?e.type:`classique`,t.joueurs[1].pret=!!e.pret,j7(),V7(),G7();return;case`partir`:{if(t.hote)return;let n=zy.find(t=>t.id===e.niveau);if(!n||b5(n)!==e.empreinte)return;t.niveauId=n.id,t.types=e.types,Y7(n);return}case`g`:t.course?.recevoir(e.d,e.v),t.course&&(Q=t.course.monEtat);return;case`msg`:U3[e.i]&&m9(e.i);return;case`veut`:t.amiVeut=e.quoi===`suivant`?`suivant`:`rejouer`,t.veut!==t.amiVeut&&h7(`${l7().nom} veut ${t.amiVeut===`rejouer`?`réessayer`:`passer au suivant`}`),n9();return;case`vue`:!t.hote&&t.etape===`carte`&&Number.isInteger(e.i)&&I7(e.i);return;case`retour`:if(!t.hote||Z===`course`||Z===`depart`)return;k7(`salon`);return;case`refus`:r7.textContent=e.raison,h7(e.raison);return;case`quitter`:J7(`${l7().nom} est parti.`);return}}function J7(e){let t=$;if(!t)return;if(t.course&&(Z===`course`||Z===`depart`)&&!t.course.resultat()){t.course.abandon(),t.amiParti=!0,t.minuterie!==null&&clearInterval(t.minuterie),t.canal.fermer(),r9(!1),s9(),h7(`${e} Tu finis seul.`);return}let n=!e7.hidden,r=t.etape===`prep`&&Z===`debut`;if(O7(!1),h7(e),n)y7();else if(r)x8(J,!0);else if(Z===`arrivee`||Z===`revoir`){for(let e of[`bouton-reessayer`,`revoir-reessayer`,`bouton-revoir`])q(e).hidden=!0;J6.hidden=!0,q(`revoir-suivant`).hidden=!0}else Z===`liste`&&y8(J)}function Y7(e){let t=$;if(!t||!t.types)return;let n=t.types;v8(()=>{Kx(),g7(),e7.hidden=!0,C8.hidden=!0,q(`debut-coop`).hidden=!0,J!==e&&i8(e),t.course=new a3(e,n,c7(t)),t.envoyes=0,t.attente=!1,t.veut=t.amiVeut=null,t.bloqueDepuis=null;for(let e of t.joueurs)e&&(e.pret=!1);X=null,Hb=$4[n[c7(t)]],Tb(n[c7(t)]),M8(!1),Eb(n[t.course.ami]),Ab(),Sx=null,yb=$5,Q=t.course.monEtat,q(`bouton-recommencer`).hidden=!0,q(`bouton-changer-bateau`).hidden=!0,r9(!0)})}function X7(){let e=$,t=e.course;if(e.amiParti)return;let n=t.gestes[t.moi];n.length>e.envoyes&&(e.canal.envoyer({t:`g`,d:e.envoyes,v:n.slice(e.envoyes)}),e.envoyes=n.length)}function Z7(){let e=$,t=e.course;t.jeSuisArrive&&!e.attente&&(e.attente=!0,t.resultat()||h7(`Arrivé ! On suit ${l7().nom}…`),E0(`arrivee`)),t.resultat()&&$7()}function Q7(){let e=$?.course;return!!e&&Z===`course`&&e.jeSuisArrive&&!e.amiParti&&e.present.navires[e.ami].enCourse}function $7(){let e=$,t=e.course,n=t.resultat();X7(),e.derniere={types:e.types,gestes:[t.gestes[0].slice(),t.gestes[1].slice()]},_8(`arrivee`),eC=v9.elapsedTime+3.5;let r=l7(e).nom;q(`titre-arrivee`).textContent=n.seul?`Arrivé !`:`Arrivés !`,G6.textContent=h8(n.duo);let i=q(`detail-equipage`);if(i.hidden=n.seul,i.textContent=`Toi ${h8(n.temps[t.moi])} · ${r} ${h8(n.temps[t.ami])}`,q6.textContent=``,K6.classList.remove(`record`),n.seul)W6.innerHTML=``,K6.textContent=`${r} est parti : cette course ne compte pas en coop.`;else{let e=H3(J.id,v5(J),n.duo);W6.innerHTML=g8(Yy(J,n.duo)),e===null||n.duo<e?(K6.textContent=e===null?`Premier record en coop !`:`Nouveau record en coop ! (avant : ${h8(e)})`,K6.classList.add(`record`)):K6.textContent=`Record en coop : ${h8(e)}`}for(let e of[`bouton-defier`,`bouton-envoyer-equipage`,`fin-equipage`])q(e).hidden=!0;q(`bouton-revoir`).hidden=!1,q(`bouton-reessayer`).hidden=e.amiParti,J6.hidden=e.amiParti||!e9(J)}function e9(e){let t=$;if(!t)return null;if(!t.hote)return e;let n=C7(),r=n.indexOf(e);return r>=0&&r<n.length-1?n[r+1]:null}function t9(e){let t=$;t&&!t.amiParti&&Z!==`course`&&Z!==`depart`&&(t.veut=e,t.canal.envoyer({t:`veut`,quoi:e}),t.amiVeut!==e&&h7(`On attend ${l7().nom}…`),n9())}function n9(){let e=$;if(!e||!e.hote||!e.veut||e.veut!==e.amiVeut)return;let t=e.veut;if(e.veut=e.amiVeut=null,t===`suivant`){let e=e9(J);if(!e){k7(`carte`);return}k7(`prep`,e)}else k7(`prep`,J)}function r9(e){for(let t of[...document.querySelectorAll(`[data-retour-liste]`),q(`revoir-niveaux`)]){let n=[...t.childNodes].reverse().find(e=>e.nodeType===Node.TEXT_NODE&&e.textContent.trim());n&&(n.textContent=e?` Salon`:` Niveaux`)}}function i9(){let e=$;e&&(e.amiParti?(O7(!1),v8(()=>y8(J))):e.hote?k7(`salon`):(e.canal.envoyer({t:`retour`}),h7(`On demande le salon à ${l7(e).nom}…`)))}function a9(e){let t=$;return!t||t.etape!==`carte`?!1:t.hote?e.equipage?(h7(`L’équipage se joue chacun son tour, pas en coop.`),!0):($3(e)&&k7(`prep`,e),!0):(h7(`C’est ${l7(t).nom} qui choisit le niveau.`),!0)}function o9(e){let t=$?.course;t&&Z===`course`&&(t.peutAvancer()?$.bloqueDepuis=null:$.bloqueDepuis===null?$.bloqueDepuis=e:e-$.bloqueDepuis>15?J7(`${l7().nom} ne répond plus.`):Math.floor(e-$.bloqueDepuis)%3==2&&Math.floor(e-$.bloqueDepuis-.02)%3!=2&&h7(`${l7().nom} ne répond plus…`))}function s9(){let e=f7();q(`bouton-messages`).hidden=!e,e||(q(`palette-messages`).hidden=!0)}var c9=0,l9=-1;function u9(e){document.body.classList.toggle(`en-course`,Z===`course`||Z===`depart`);let t=$?.course,n=!!t&&(Z===`course`||Z===`depart`);if(q(`liaison`).hidden=!n,!n)return;c9+=(t.retardAmi-c9)*Math.min(1,e*3);let r=$.amiParti||!$.enLigne?0:c9<15?3:c9<45?2:1;r!==l9&&(l9=r,q(`liaison`).dataset.barres=String(r),q(`liaison`).setAttribute(`aria-label`,[`Liaison coupée`,`Liaison faible`,`Liaison moyenne`,`Bonne liaison`][r]))}var d9=q(`palette-messages`);d9.replaceChildren(...U3.map((e,t)=>{let n=document.createElement(`button`);return n.type=`button`,n.innerHTML=`<svg viewBox="0 0 24 24" aria-hidden="true">${e.icone}</svg><span>${e.mot}</span>`,n.addEventListener(`click`,e=>{e.stopPropagation(),d9.hidden=!0,f7()&&($.canal.envoyer({t:`msg`,i:t}),g9(t,s7,!0))}),n})),q(`bouton-messages`).addEventListener(`click`,e=>{e.stopPropagation(),d9.hidden=!d9.hidden});var f9=q(`bulle-ami`),p9=0;function m9(e){if(E0(`cloche`,.4),g9(e,l7(),!1),!$?.course||Z!==`depart`&&Z!==`course`)return;let t=U3[e];f9.innerHTML=`<svg class="icone-fil" viewBox="0 0 24 24" aria-hidden="true">${t.icone}</svg>`,f9.append(t.mot),f9.classList.remove(`part`),f9.hidden=!1,window.clearTimeout(p9),p9=window.setTimeout(()=>{f9.classList.add(`part`),p9=window.setTimeout(()=>f9.hidden=!0,400)},3e3)}var h9=q(`fil-messages`);function g9(e,t,n){let r=U3[e];h9.dataset.ou=Z===`arrivee`||Z===`revoir`?`fin`:`haut`;let i=document.createElement(`div`);for(i.className=n?`fil-msg moi`:`fil-msg`,i.style.setProperty(`--couleur`,N3[t.couleur]??N3[0]),i.innerHTML=`${_7.replace(`<svg `,`<svg class="pavillon-fil" `)}<svg class="icone-fil" viewBox="0 0 24 24" aria-hidden="true">${r.icone}</svg>`,i.append(r.mot),h9.append(i);h9.children.length>3;)h9.firstElementChild.remove();window.setTimeout(()=>i.classList.add(`part`),3e3),window.setTimeout(()=>i.remove(),3400)}q(`bouton-duo`).addEventListener(`click`,y7),q(`coop-creer`).addEventListener(`click`,T7),q(`duo-rejoindre`).addEventListener(`click`,()=>E7()),n7.addEventListener(`keydown`,e=>{e.key===`Enter`&&E7()}),a7.addEventListener(`change`,b7),q(`coop-inviter`).addEventListener(`click`,()=>void K7()),q(`coop-choisir`).addEventListener(`click`,()=>k7(`carte`)),q(`coop-changer-niveau`).addEventListener(`click`,()=>k7(`carte`)),q(`coop-equipage`).addEventListener(`click`,()=>{O7(!0);let e=Qy.find(e=>e.equipage);v8(()=>y8(e??null))}),window.addEventListener(`pagehide`,()=>O7(!0)),q(`duo-annuler`).addEventListener(`click`,()=>{let e=!!$;O7(!0),e7.hidden=!0,e?y7():Z!==`liste`&&v8(()=>y8(J))});function _9(){let e=u3(location.hash);return!e||!_b?!1:(history.replaceState(null,``,location.pathname+location.search),y7(),E7(e),!0)}window.addEventListener(`hashchange`,()=>void _9());var v9=new sc,y9=new L,b9=new L,x9=new L,S9=new L,C9=!1,w9=17,T9=10,E9=18,D9=0,O9=16,k9=7,A9=0;function j9(e,t){if(Z===`tour`){U8(e);return}if(Z===`revoir`&&Cx){let n=Cx.temps>Cx.fin+Ox;wx.cadrer(cb,e,t,R9,Cx.fantome?z9:null,n?Cx.ensemble:null),Math.abs(cb.fov-Vb)>.05&&(cb.fov=Vb,cb.updateProjectionMatrix()),d5(),C9=!1;return}let n=Q7()?z9:R9,r=n.cap,i=o5(),a=(i??z9).x-R9.x,o=(i??z9).z-R9.z,s=Math.hypot(a,o),c=i!==null&&s>4,l=w9*Fb(),u=T9*Fb()**1.5,d=E9;c&&(r=Math.atan2(-a,-o),d=Math.min(45,Math.max(E9,s*.5))),Z===`course`?(r+=f8.regard(e),l*=1+.22*xb):Z===`liste`?(r=R9.cap+2.4+t*.07,l=34,u=13,d=-6):Z===`debut`&&d8?(r=R9.cap+2.2+t*.06,l=30*Fb(),u=4.5*Fb(),d=-4):Z===`debut`?(r=R9.cap+.9+Math.sin(t*.15)*.35,l=22*Fb()**1.6,u=8*Fb()**1.6,d=-2):(Z===`arrivee`||Z===`relais`)&&(cx||(ox+=e*fx*Math.min(1,(rx?.t??0)/2.5)),r=(rx?rx.cap:R9.cap)+ox,l=20*Fb(),u=8*Fb(),d=10),C9||(D9=r,O9=l,k9=u);let f=1-Math.exp(-(Z===`course`?6:1.6)*e);D9+=pf(r-D9)*f,O9+=(l-O9)*f,k9+=(u-k9)*f;let p=-Math.sin(D9),m=-Math.cos(D9);x9.set(n.x-p*O9,k9,n.z-m*O9);let h=Qf(n.x,n.z);x9.y-=h;let g=Z===`course`||Z===`depart`?1.5:Z===`arrivee`||Z===`relais`?5:d8?7:-7;if(S9.set(n.x+p*d,g-h,n.z+m*d),(Z===`arrivee`||Z===`relais`)&&rx){let e=nx(J.parcours.arrivee),t=e.x+(n.x-e.x)*.35,r=e.z+(n.z-e.z)*.35,i=Math.min(1,rx.t/4),a=i*i*(3-2*i);if(Z===`arrivee`){let n=dx(e.rayon+6);x9.lerp(sx.set(t-p*n.recul,n.hauteur,r-m*n.recul),a),S9.lerp(sx.set(t,4,r),a),lx=n.decalage*a}else{let e=105*Math.sqrt(Fb());x9.lerp(sx.set(t-p*e,60*Math.sqrt(Fb()),r-m*e),a),S9.lerp(sx.set(t,10,r),a)}}Z===`arrivee`&&rx||(lx=0),Math.abs(lx)>.5?cb.setViewOffset(window.innerWidth,window.innerHeight,0,lx,window.innerWidth,window.innerHeight):cb.view?.enabled&&cb.clearViewOffset(),C9||=(y9.copy(x9),b9.copy(S9),!0);let _=1-Math.exp(-10*e);y9.lerp(x9,_),b9.lerp(S9,_),cb.position.copy(y9),cb.position.y+=(Zf(y9.x,y9.z,t)+Qf(y9.x,y9.z))*.25,A9>0&&(cb.position.x+=(Math.random()-.5)*A9,cb.position.y+=(Math.random()-.5)*A9,A9=Math.max(0,A9-e*2.5)),cb.lookAt(b9),M9=Z===`course`&&(Q.turbo??0)>0?Math.min(1,M9+e*6):Math.max(0,M9-e*1.5);let v=Vb+(Z===`course`?Math.min(1,BS/(Hb.vitesseMax*1.3))*7+xb*9+M9*10:0);Math.abs(v-cb.fov)>.05&&(cb.fov+=(v-cb.fov)*(1-Math.exp(-3*e)),cb.updateProjectionMatrix())}var M9=0,N9=!1;function P9(e){J8(e===`depart`?`Bien bordé !`:`Virement parfait !`),A9=Math.max(A9,.12),E0(`voiles`),n0(25)}function F9(){!Y.fun||X||$||(Z===`depart`?N9||(N9=!0,J8(`Trop tôt !`)):Z!==`course`||N9||Q.departParfait||(Q.temps>=Td[0]&&Q.temps<=Td[1]?Q.departParfait=!0:N9=!0))}window.addEventListener(`pointerdown`,F9,!0),window.addEventListener(`keydown`,e=>{e.repeat||F9()},!0);function I9(){A9=.9,n0(60),E0(`choc`),document.body.classList.remove(`choc`),document.body.offsetWidth,document.body.classList.add(`choc`)}var L9=0,R9={x:0,z:0,cap:0},z9={x:0,z:0,cap:0},B9={x:0,z:0,cap:0},V9={x:0,z:0,cap:0};function H9(){Object.assign(B9,{x:Q.x,z:Q.z,cap:Q.cap}),yb&&Object.assign(V9,{x:yb.etat.x,z:yb.etat.z,cap:yb.etat.cap});for(let e of Db)e.lecteur&&Object.assign(e.precedent,{x:e.lecteur.etat.x,z:e.lecteur.etat.z,cap:e.lecteur.etat.cap})}function U9(e,t,n,r){e.x=t.x+(n.x-t.x)*r,e.z=t.z+(n.z-t.z)*r,e.cap=t.cap+pf(n.cap-t.cap)*r}function W9(e){Z!==`course`&&H9(),U9(R9,B9,Q,e),yb&&U9(z9,V9,yb.etat,e);let t=$?.course;if(t){let e=gx[t.moi],n=gx[t.ami];e&&Object.assign(R9,{x:e.etat.x,z:e.etat.z,cap:e.etat.cap}),n&&yb===$5&&Object.assign(z9,{x:n.etat.x,z:n.etat.z,cap:n.etat.cap})}for(let t of Db)t.lecteur&&U9(t.vue,t.precedent,t.lecteur.etat,e)}var G9=null,K9={x:2600,z:-400},q9=.55,J9=13,Y9=3,X9=6,Z9=90,Q9=e=>55*Math.sin(e/140)+24*Math.sin(e/63+1),$9=e=>55/140*Math.cos(e/140)+24/63*Math.cos(e/63+1);function eS(e,t){let n=xd(q9),r={x:-n.z,z:n.x},i=Q9(e),a=$9(e),o=Math.hypot(1,a),s=(n.x+r.x*a)/o,c=(n.z+r.z*a)/o;return{x:K9.x+n.x*e+r.x*i+-c*t,z:K9.z+n.z*e+r.z*i+s*t,fx:s,fz:c}}function tS(){let e=7,t=()=>(e=e*16807%0x7fffffff)/0x7fffffff,n=[],r=[],i=(e,t,r,i,a=36)=>{let o=eS(e,t*(a+r));n.push({x:o.x,z:o.z,rayon:r,palmiers:i})},a=(e,t,n,i=33)=>{let a=eS(e,t*(i+n));r.push({x:a.x,z:a.z,rayon:n})};for(let e=0;e<6;e++)i(30+e*48,e%2?1:-1,12+t()*9,3+Math.floor(t()*4),38+t()*12);for(let e=0;e<16;e++)a(320+e*15+t()*6,e%2?1:-1,2.5+t()*3.5,31+t()*9);i(370,1,26,2,52),i(470,-1,24,1,50),i(620,-1,34,6,40),i(700,1,30,5,42);for(let e=0;e<5;e++)a(580+e*40,e%2?-1:1,2+t()*2,32);for(let e=0;e<5;e++)i(830+e*55,e%2?1:-1,8+t()*5,1+Math.floor(t()*3),36+t()*20);let o=eS(1040,98),s=eS(-70,-40);return{depart:{x:s.x,z:s.z,cap:Math.atan2(-s.fx,-s.fz)-.6},arrivee:{x:o.x,z:o.z,rayon:12,face:Math.atan2(o.fz,-o.fx)},iles:n,rochers:r}}function nS(e){let t=[[`eclaireur`,0],[`classique`,2*Math.PI/3],[`galion`,4*Math.PI/3]].map(([e,t])=>{let n=Kh(e);ib.add(n);let r=new rr().setFromObject(n),i=r.getSize(new L);return{type:e,objet:n,fanion:n.getObjectByName(`fanion`),drapeau:n.getObjectByName(`drapeau`),phase:t,pose:{x:0,z:0,cap:0},rayon:Math.max(i.x,i.z)*.5,haut:r.max.y}}),n=tS(),r=Ch(n);qb&&(qb.groupe.visible=!1),ib.add(r.groupe),G9={bateaux:t,t0:e,decor:r,decorNiveau:qb},qb=r,ub.rivages(n),Uf(Y9)}function rS(){if(G9){for(let e of G9.bateaux)ib.remove(e.objet),t8(e.objet);qb===G9.decor?(ib.remove(G9.decor.groupe),t8(G9.decor.groupe),qb=G9.decorNiveau,qb&&(qb.groupe.visible=!0),ub.rivages(J.parcours)):G9.decorNiveau&&(ib.remove(G9.decorNiveau.groupe),t8(G9.decorNiveau.groupe)),ub.autresSillages(null,0),ub.autresCoques(null),G9=null,hb.visible=!0,Uf(Lf[lv(J)].vagues)}}function iS(e,t){let n=.095*t+.7*Math.sin(.041*t)+.3*Math.sin(.13*t+1)+e.phase;return{s:J9*t+17*Math.cos(n),l:10*Math.sin(n)}}function aS(e,t,n){let r=iS(e,t),i=eS(r.s,r.l),a=iS(e,t+.1),o=eS(a.s,a.l);n.x=i.x,n.z=i.z,n.cap=Math.atan2(-(o.x-i.x),-(o.z-i.z))}var oS={vergues:.12,foc:-.55,plein:1,pleinFoc:1,deploiement:1};function sS(e){G9||nS(e);let t=G9,n=(e-t.t0)%Z9;hb.visible=!1;for(let r of t.bateaux){aS(r,n-1/60,r.pose);let t=r.pose.cap;aS(r,n,r.pose);let i=Math.atan2(Math.sin(r.pose.cap-t),Math.cos(r.pose.cap-t)),a=IS[r.type]*.8*Math.sin(r.pose.cap-q9+.9)+Pt.clamp(i*6,-.08,.08);bS(r.objet,r.pose,e,a),kg(r.objet,oS,e),Ag(r.drapeau,e,.8),r.fanion.rotation.y=Math.PI}Object.assign(R9,t.bateaux[1].pose)}var cS=new L,lS={plan:-1,t:0,d:0,decale:0},uS=new L,dS=new L,fS=new L,pS=new L,mS=new L,hS=null;function gS(e){let t=hS;if(t&&t.l===window.innerWidth&&t.h===window.innerHeight&&Math.abs(e-t.t)<.5)return t;let n=_S();return hS={...n,l:window.innerWidth,h:window.innerHeight,t:e},n}function _S(){let e=document.querySelector(`#ecran-titre .titre-logo`)?.getBoundingClientRect(),t=document.querySelector(`#ecran-titre .titre-boutons`)?.getBoundingClientRect(),n=window.innerHeight;return!e||!t||!n||t.top<=e.bottom?{haut:.42,bas:.76}:{haut:(e.bottom+8)/n,bas:(t.top-8)/n}}var vS=[e=>({tour:2.45+.35*e,plongee:.1}),e=>({tour:.2-.15*e,plongee:.16}),e=>({tour:-.9-.5*e,plongee:.38+.25*e}),e=>({tour:Math.PI+.25-.5*e,plongee:.07}),e=>({tour:1.25+.25*e,plongee:.12}),e=>({tour:.7+.3*e,plongee:.95})];function yS(e){if(!G9)return;let t=(e-G9.t0)%Z9,n=Math.floor((e-G9.t0)/X9)%vS.length,r=t%X9/X9,i=G9.bateaux,a=eS(J9*(t-r*X9+X9/2),0),o=(i[0].pose.x+i[1].pose.x+i[2].pose.x)/3,s=(i[0].pose.z+i[1].pose.z+i[2].pose.z)/3,{tour:c,plongee:l}=vS[n](r),u=Math.cos(c),d=Math.sin(c),f=a.fx*u-a.fz*d,p=a.fz*u+a.fx*d;dS.set(f*Math.cos(l),-Math.sin(l),p*Math.cos(l)).normalize(),fS.crossVectors(dS,Nn.DEFAULT_UP).normalize(),pS.crossVectors(fS,dS);let m=Math.tan(Pt.degToRad(cb.fov)/2),h=m*cb.aspect*.9,g=gS(e),_=(1-2*g.haut)*m,v=(1-2*g.bas)*m,y=[];for(let e of i)for(let t of[0,e.haut])mS.set(e.pose.x-o,t,e.pose.z-s),y.push({x:mS.dot(fS),y:mS.dot(pS),z:mS.dot(dS),r:t===0?e.rayon:e.rayon*.4});let b=8;for(let e of y)b=Math.max(b,(Math.abs(e.x)+e.r)/h-e.z+e.r);let x=0;for(let e=0;e<600;e++){let e=-1/0,t=1/0;for(let n of y){let r=n.z+b;e=Math.max(e,n.y-_*r),t=Math.min(t,n.y-v*r)}if(e<=t){x=(e+t)/2;break}b+=.2}let S=lS;if(S.plan===n&&e>S.t){let t=1-Math.exp(-3*(e-S.t));b=S.d+(b-S.d)*t,x=S.decale+(x-S.decale)*t}Object.assign(S,{plan:n,t:e,d:b,decale:x}),cS.set(o,0,s).addScaledVector(dS,-b).addScaledVector(pS,x),uS.copy(cS).add(dS);let C=Zf(cS.x,cS.z,e)+1.8;cS.y<C&&(uS.y+=C-cS.y,cS.y=C),cb.position.copy(cS),cb.lookAt(uS)}function bS(e,t,n,r){let i=-Math.sin(t.cap),a=-Math.cos(t.cap),o=Zf(t.x+i*2.8,t.z+a*2.8,n),s=Zf(t.x-i*2.8,t.z-a*2.8,n),c=Zf(t.x+a*1.4,t.z-i*1.4,n),l=Zf(t.x-a*1.4,t.z+i*1.4,n),u=(o+s+c+l+2*Zf(t.x,t.z,n))/6+.1;e.position.set(t.x,u,t.z),e.rotation.set(0,0,0),e.rotateY(t.cap),e.rotateX(Math.atan2(o-s,5.6)),e.rotateZ(Math.atan2(l-c,2.8)*.8+r)}var xS=0,SS=0,CS=/[?&](ips|banc)\b/.test(location.search)?document.createElement(`div`):null;CS&&(CS.style.cssText=`position:fixed;left:6px;bottom:6px;z-index:99;font:12px monospace;color:#fff;background:#0008;padding:3px 6px;border-radius:6px;pointer-events:none`,document.body.appendChild(CS));var wS=0,TS=0,ES=new URLSearchParams(location.search).has(`banc`),DS=[{nom:`belle`,resolution:eb},{nom:`belle`,resolution:1.75},{nom:`sans sillage`,resolution:1.4,sillage:!1},{nom:`belle`,resolution:1.2},{nom:`sans détails`,resolution:1.2,details:!1},{nom:`sans mer`,resolution:1.4,mer:!1}],OS={essai:-1,temps:0,images:0,resultats:[]};function kS(e){let t=DS[e];nb=t.resolution,$6.setPixelRatio(nb),Bb(),ub.details(t.details!==!1),ub.maillage.visible=t.mer!==!1,ub.essaiSansSillage=t.sillage===!1}function AS(e){if(!CS||Z!==`course`||OS.essai>=DS.length||(OS.essai<0&&(OS.essai=0,kS(0),OS.temps=-1,OS.images=0),OS.temps+=e,OS.temps<0)||(OS.images++,OS.temps<4))return;let t=DS[OS.essai];OS.resultats.push(`${Math.round(OS.images/OS.temps)} im/s : ${t.nom} ${t.resolution.toFixed(2)}`),OS.essai++,OS.essai<DS.length?(kS(OS.essai),OS.temps=-1,OS.images=0):(kS(0),CS.style.whiteSpace=`pre`,CS.style.fontSize=`14px`,CS.textContent=`Banc (écran ${window.devicePixelRatio.toFixed(2)})\n`+OS.resultats.join(`
`))}function jS(e){if(ES){AS(e),CS&&OS.essai<DS.length&&OS.essai>=0&&(CS.textContent=`Banc ${OS.essai+1}/${DS.length}…`+(OS.resultats.length?`
`+OS.resultats.join(`
`):``),CS.style.whiteSpace=`pre`);return}if(CS&&(wS+=e,TS++,wS>=1&&(CS.textContent=`${Math.round(TS/wS)} im/s · résolution ${nb.toFixed(2)} · mer ${ub.qualite()}`,wS=0,TS=0)),Z!==`course`){xS=-2,SS=0;return}if(xS+=e,xS<0||(SS++,xS<3))return;let t=xS/SS;xS=0,SS=0,t>1/57&&MS()}function MS(){nb>1?(nb=Math.max(1,Math.round((nb-.2)*100)/100),$6.setPixelRatio(nb),Bb(),localStorage.setItem(`traversee.resolution.v1`,String(nb))):new URLSearchParams(location.search).has(`hd`)||ub.sansDetails()||ub.legere()}var NS={vergues:0,foc:.5,plein:.6,pleinFoc:.6},PS={vergues:0,foc:.5,plein:.6,pleinFoc:.6};function FS(e,t,n){e.vergues+=(t.vergues-e.vergues)*n,e.foc+=(t.foc-e.foc)*n,e.plein+=(t.plein-e.plein)*n,e.pleinFoc+=(t.pleinFoc-e.pleinFoc)*n}var IS={classique:.07,eclaireur:.13,galion:.045};function LS(e,t,n,r){if(!Y.vent)return 0;let i=pf(Ld(Y.vent,n)-t);return IS[e]*(.5+.5*Y.vent.force)*Math.sin(i)*Math.max(0,r.pleinFoc)}var RS=1.944,zS=Hb.vitesseMax*1.5,BS=0;function VS(e,t){Number.isFinite(e)&&(BS+=(e-BS)*(1-Math.exp(-6*t)),N6.textContent=String(Math.round(BS*RS)),P6.style.strokeDasharray=`${Math.min(100,BS/zS*100).toFixed(1)} 100`,M6.classList.toggle(`rapide`,BS>Hb.vitesseMax*1.05),M6.classList.toggle(`lent`,BS<Hb.vitesseMax*.6))}function HS(e,t,n){let r=Math.max(0,Math.min(1,(n-e)/(t-e)));return r*r*(3-2*r)}function US(e,t){if(!Y.vent)return{vergues:0,foc:.5,plein:.6,pleinFoc:.6};let n=pf(Ld(Y.vent,t)-e),r=(1-Math.cos(n))/2,i=Math.sign(Math.sin(n)||1),a=.6+.4*Y.vent.force;return{vergues:i*.5*r**.6,foc:-i*(.25+.95*((1+Math.cos(n))/2)),plein:a*(1-1.35*HS(.88,.985,r)),pleinFoc:a*(1-1.1*HS(.93,.995,r))}}var WS=0,GS=-1/0,KS=.55,qS=.8;function JS(){if(Z===`debut`||Z===`tour`||Z===`depart`)return{deploiement:0,gonfle:0,secousse:0};let e=Z===`course`?v9.elapsedTime-GS:1/0;if(e>=2.2)return{deploiement:1,gonfle:1,secousse:0};let t=Math.min(1,Math.max(0,e/KS))**3,n=e-KS,r=n<0?t:1+.08*Math.exp(-8*n)*Math.sin(20*n),i=e-qS;return{deploiement:r,gonfle:HS(-.12,.06,i)*(1+.75*Math.exp(-5*Math.max(0,i))*Math.cos(11*Math.max(0,i))),secousse:i>0?.026*(1-Math.exp(-12*i))*Math.exp(-2.5*i):0}}var YS={vergues:0,foc:0,plein:0,pleinFoc:0,deploiement:1};function XS(e,t){return YS.vergues=e.vergues,YS.foc=e.foc,YS.plein=e.plein*t.gonfle,YS.pleinFoc=e.pleinFoc*t.gonfle,YS.deploiement=t.deploiement,YS}function ZS(){let e=Math.min(v9.getDelta(),.05);jS(e),u9(e);let t=v9.elapsedTime,n=J.parcours.arrivee,r=0;if(pC())r=u8;else if(Z===`course`){rx=null,r=u8;let i=Q.x,a=Q.z;c8+=e;let o=0,s=0;for(;c8>=s8&&Z===`course`;){if($?.course&&!$.course.peutAvancer()){c8=0;break}c8-=s8,H9(),r=z_(f8.direction()),u8=r;let e=Q.vitesse,t=Q.boueesPassees,i=Q.leviers.slice(),a=Q.temps,c=X===`galion`?$b.slice():[];if(bb){let e=y2(e8,bb.role===`galion`?`eclaireur`:`galion`,Q,r,bb,s8);s=Math.max(s,e)}else $?.course?($.course.avancer(r),Q=$.course.monEtat,s=Math.max(s,$.course.aspiration)):sf(Q,r,s8,Y,Hb);rC(a,Q.temps),Q.leviers.forEach((e,t)=>{e!==void 0&&i[t]===void 0&&nC(t,!1)}),X===`galion`&&bb&&bb.etat.leviers.forEach((e,t)=>{$b[t]=e,e!==void 0&&c[t]===void 0&&nC(t,!0)}),e-Q.vitesse>3&&Q.vitesse<=Hb.vitesseApresChoc+.01&&I9(),Q.dernierTurbo&&Q.dernierTurbo.temps>a&&P9(Q.dernierTurbo.quoi),Q.boueesPassees>t&&(J8(Q.boueesPassees<Y.bouees.length?`Bouée ${Q.boueesPassees} ✓`:`Cap sur le repaire !`),E0(`cloche`),E6.classList.remove(`pop`),E6.offsetWidth,E6.classList.add(`pop`)),vb.ajouter(r);let l=yb!==null&&!yb.arrive;X===`eclaireur`&&Q.leviers.forEach((e,t)=>$b[t]=e),bb||yb?.pas(s8);for(let e of Db)e.lecteur?.pas(s8);X&&l&&yb?.aBonPort&&J8(X===`galion`?`L’éclaireur est arrivé !`:`Le galion est arrivé !`),o++,o8=Q.temps,$?.course?Z7():uf(Q,Y,n)&&yx()}$?.course&&X7();let c=Math.min(1,s/s2.galion);xb+=(c-xb)*(1-Math.exp(-(c>xb?4:2)*e)),o>0&&VS(Math.hypot(Q.x-i,Q.z-a)/(o*s8),e);let l=df(Q,Y,n);if(C6.textContent=h8(o8),T6.textContent=`${Math.round(Math.hypot(l.x-Q.x,l.z-Q.z))} m`,w6.style.transform=`rotate(${-ff(Q,l.x,l.z)}rad)`,Y.bouees.length>0){let e=Q.boueesPassees<Y.bouees.length;E6.hidden=!e,e&&(E6.textContent=`Bouée ${Q.boueesPassees+1}/${Y.bouees.length}`)}o9(t),Q7()&&(C6.textContent=h8($.course.etatAmi.temps))}else Z===`revoir`?(f5(e,t),r=u8):Z===`depart`?K8(e):Z!==`arrivee`&&Z!==`relais`||$?.course||px(Q,Hb.rayonBateau,e);if($?.course&&(Z===`course`||Z===`arrivee`)&&_x(e),(Z===`course`||Z===`arrivee`)&&vx(e),Y.vent){let e=pf(Ld(Y.vent,Q.temps)-Q.cap);O6.style.transform=`rotate(${-Math.PI/2-e}rad)`}if(Y.maree){let e=Ud(Y.maree,Q.temps),t=Ud(Y.maree,Q.temps+.5)>e;A6.style.height=`${Math.round(15+85*(e+1)/2)}%`;let n=Math.abs(e)>.9?`=`:t?`↑`:`↓`;j6.textContent!==n&&(j6.textContent=n)}FS(NS,US(Q.cap,Q.temps),1-Math.exp(-3*e));let i=JS();kg(hb,XS(NS,i),t),WS+=(r-WS)*Math.min(1,e*12),vg(hb,Math.max(-1,Math.min(1,WS))),iC(Cb,wb,Q.cap,e,t),Z!==`revoir`&&W9(Z===`course`?c8/s8:1);let a=LS(hb.userData.type,R9.cap,Q.temps,NS);l8+=(r*.18+a-l8)*(1-Math.exp(-5*e)),bS(hb,R9,t,l8+i.secousse*(a<0?-1:1)),d8?sS(t):G9&&rS();let o=Z5();if(gb.visible=o&&(Z===`depart`||Z===`course`||Z===`arrivee`)||Z===`course`&&yb!==null&&!yb.arrive||Z===`revoir`&&Cx?.fantome!=null,gb.visible){FS(PS,US(z9.cap,Q.temps),1-Math.exp(-3*e)),kg(gb,XS(PS,i),t);let n=gb.getObjectByName(`fanion`),r=gb.getObjectByName(`drapeau`);n&&r&&iC(n,r,z9.cap,e,t)}if(yb&&gb.visible){let e=LS(gb.userData.type,z9.cap,Q.temps,PS);bS(gb,z9,t,e)}for(let n of Db)n.objet.visible=n.lecteur?Z===`course`&&!n.lecteur.arrive:Z===`revoir`&&Cx!==null,n.objet.visible&&(FS(n.voilure,US(n.vue.cap,Q.temps),1-Math.exp(-3*e)),kg(n.objet,XS(n.voilure,i),t),bS(n.objet,n.vue,t,LS(n.objet.userData.type,n.vue.cap,Q.temps,n.voilure)));if(Rb.animer(t),qb){let n=Y.vent?{angle:Ld(Y.vent,Q.temps),force:Y.vent.force}:null;ih(qb,t,e,Q.boueesPassees,R9.x,R9.z,n),mb.animer(e,()=>{})}if(Jb){let n=Z===`revoir`&&Cx,r=n?Cx.temps:Z===`course`||Z===`arrivee`?Q.temps:0;Jb.animer(t,r,e,X===`galion`&&!n?Z===`course`||Z===`arrivee`?$b:Xb:n?Cx.joueur.leviers:Q.leviers)}if(J.parcours.ambiance===`tempete`){L9<=0&&Math.random()<e/6&&(L9=.25,E0(`tonnerre`,.6+.4*Math.random())),L9=Math.max(0,L9-e);let t=+(L9>.12||L9>0&&L9<.06);lb.flash(t*.8),ub.flash(t*.8,lb.directionEclair),ob.intensity=Lf.tempete.hemisphere*(1+t*.8)}else lb.flash(0),ub.flash(0,lb.directionEclair);let s=Y.vent?xd(Ld(Y.vent,Q.temps)):{x:0,z:0};db.miseAJour(R9.x,R9.z,s.x*14,s.z*14,e),fb.miseAJour(cb.position.x,cb.position.z,s.x*1.5,s.z*1.5,e),pb.miseAJour(R9.x,R9.z,t);let c=d8?.75:Z===`course`||Z===`arrivee`||Z===`revoir`?Math.min(1,Q.vitesse/Hb.vitesseMax):0,l=Cx&&Z===`revoir`?Cx.temps>Cx.fin+Ox?Cx.ensemble:wx.centre:F8&&F8.hauteur>.3?I8:R9,u=F8!==null&&F8.hauteur>.3||(Z===`arrivee`||Z===`relais`)&&rx!==null&&rx.t>1||Cx!==null&&Z===`revoir`&&(Cx.temps>Cx.fin+Ox||wx.distance>150),d=Cx!==null&&Z===`revoir`||F8!==null&&F8.hauteur>.3,f=Cx&&Z===`revoir`?Cx.temps:Q.temps;Ib.miseAJour(d?l.x:Q.x,d?l.z:Q.z,Y.vent?Ld(Y.vent,f):0,Y.vent?Y.vent.force:null,e,d?u?4:2.2:1),Sb.length=0;let p=bb?.navire.sillage??($?.course?$.course.present.navires[$.course.ami].sillage:null);if(p&&(Z===`course`||Z===`depart`))for(let e of p){let t=Q.temps-e.temps;Sb.push({x:e.x,z:e.z,fraicheur:e.vitesse<2?0:Math.max(0,1-t/3),largeur:l2(t)})}ub.traceSillage(Sb);let m=Z===`course`?xb:0;ub.aspiration(m);let h=hb.userData.type??`classique`;Lb.miseAJour(R9.x,hb.position.y,R9.z,R9.cap,m,h===`galion`?1.5:1,e),ub.glaces(Jb?.glaces??[]),ub.risees((Jb?.riseesMer??[]).filter(e=>e));let g=Cx&&Z===`revoir`?Cx.temps:t;if(ub.miseAJour(R9,c,gb.visible?z9:null,t,l,u?2.5:1,g),d8&&G9&&(ub.autresSillages([G9.bateaux[0],G9.bateaux[2]].map(e=>({...e.pose,recul:Op(e.type)})),g),ub.autresCoques([G9.bateaux[0],G9.bateaux[2]].map(e=>({...e.pose,type:e.type,vitesse:.75})))),aC(e,t),CC(),_C(),j9(e,t),d8&&yS(t),u5(),d7(),lb.miseAJour(cb,t),zb!==`${window.innerWidth}x${window.innerHeight}`&&Bb(),Z===`liste`&&!fC()?(B6(),V6.cadrer(I6.getBoundingClientRect(),window.innerWidth,window.innerHeight),V6.animer(t),$6.render(V6.scene,V6.camera)):$6.render(ib,cb),Y6&&++X6>=2){let e=Y6;Y6=null,e.classList.add(`part`),window.setTimeout(()=>e.remove(),500)}requestAnimationFrame(ZS)}var QS=170,$S=!1,eC=0,tC=8;function nC(e,t){let n=Y.leviers?.[e];n&&(n.porte===void 0?(J8((Y.dangers??[]).some(t=>t.levier===e&&t.sorte===`boulet`)?t?`L’éclaireur fait taire les canons !`:`Les canons se taisent !`:t?`L’éclaireur endort le kraken !`:`Le kraken s’endort !`),E0(`cloche`,t?.7:1)):(J8(t?`L’éclaireur ouvre la chaîne !`:`Chaîne ouverte !`),E0(`chaine`,t?.7:1)))}function rC(e,t){for(let n of Y.dangers??[]){let r=1-Math.hypot(n.x-Q.x,n.z-Q.z)/QS;if(r<=0)continue;let i=n.sorte===`boulet`,a=null;!Kd(n,e)&&Zd(Y,n,t,Q.leviers)?a=i?`gerbe`:`tentacule`:!Kd(n,e+1.4)&&Kd(n,t+1.4)&&Zd(Y,n,t+1.4,Q.leviers)&&(a=i?`tir`:`bulles`),a&&E0(a,r)}let n=(Y.risees??[]).some(e=>{if(e.sorte!==`dauphins`)return!1;let n=Jd(e,t);return Math.hypot(n.x-Q.x,n.z-Q.z)<e.rayon});n&&!$S&&E0(`dauphins`),$S=n}function iC(e,t,n,r,i){let a=Y.vent?pf(Ld(Y.vent,Q.temps)-n):Math.PI;e.rotation.y=pf(e.rotation.y+pf(a-e.rotation.y)*(1-Math.exp(-6*r))),Ag(t,i,Y.vent?Y.vent.force:.3)}function aC(e,t){let n=Z===`course`&&!pC();S0({enCourse:n,vitesse:Math.min(1,Q.vitesse/Hb.vitesseMax),vent:Y.vent?Y.vent.force:null,tempete:J.parcours.ambiance===`tempete`,temps:t}),X0(n?`course`:Z===`depart`&&!pC()||t<eC?`silence`:`menu`),tC-=e,tC<=0&&(tC=9+Math.random()*14,(n8===`beau`||n8===`aube`||n8===`couchant`)&&Z!==`revoir`&&E0(`mouette`,.5+.5*Math.random()))}var oC=q(`ecran-reglages`),sC=q(`volume-musique`),cC=q(`volume-sons`);function lC(){let e=e0(),t=c0();q(`choix-toucher`).setAttribute(`aria-checked`,String(e.direction===`toucher`)),q(`choix-glisser`).setAttribute(`aria-checked`,String(e.direction===`glisser`)),q(`reglage-musique`).setAttribute(`aria-checked`,String(t.musique)),q(`reglage-sons`).setAttribute(`aria-checked`,String(t.sons));for(let[e,n]of[[sC,t.volumeMusique],[cC,t.volumeSons]])e.value=String(Math.round(n*100)),e.style.setProperty(`--v`,e.value);q(`reglage-vibrations`).setAttribute(`aria-checked`,String(e.vibrations))}function uC(e){t0({direction:e}),f8.mode=e,f8.reinitialiser(),j8(),lC()}var dC=`<svg viewBox="0 0 24 24" aria-hidden="true"><path fill-rule="evenodd" stroke-width="0.8" stroke-linejoin="round" d="M10.02 4.25L10.31 1.54L13.69 1.54L13.98 4.25A8.0 8.0 0 0 1 16.08 5.12L18.21 3.41L20.59 5.79L18.88 7.92A8.0 8.0 0 0 1 19.75 10.02L22.46 10.31L22.46 13.69L19.75 13.98A8.0 8.0 0 0 1 18.88 16.08L20.59 18.21L18.21 20.59L16.08 18.88A8.0 8.0 0 0 1 13.98 19.75L13.69 22.46L10.31 22.46L10.02 19.75A8.0 8.0 0 0 1 7.92 18.88L5.79 20.59L3.41 18.21L5.12 16.08A8.0 8.0 0 0 1 4.25 13.98L1.54 13.69L1.54 10.31L4.25 10.02A8.0 8.0 0 0 1 5.12 7.92L3.41 5.79L5.79 3.41L7.92 5.12A8.0 8.0 0 0 1 10.02 4.25ZM17.0 12A5.0 5.0 0 1 0 7.0 12A5.0 5.0 0 1 0 17.0 12Z"/><path d="M13.06 13.06L15.82 15.82M10.94 13.06L8.18 15.82M10.94 10.94L8.18 8.18M13.06 10.94L15.82 8.18" fill="none" stroke-width="1.6" stroke-linecap="round"/><circle cx="12" cy="12" r="2" stroke="none"/></svg>`;document.querySelectorAll(`[data-ouvrir-reglages]`).forEach(e=>{e.innerHTML=dC,e.addEventListener(`click`,()=>{lC(),oC.hidden=!1;let e=Z===`course`||Z===`depart`;oC.classList.toggle(`en-pause`,e),q(`titre-reglages`).textContent=e?`Pause`:`Réglages`,q(`fermer-reglages`).innerHTML=e?`${Hx}Reprendre`:`C’est bon !`,q(`pause-liens`).hidden=!e,q(`pause-recommencer`).hidden=q(`bouton-recommencer`).hidden,q(`pause-niveaux`).hidden=q(`bouton-quitter`).hidden})});for(let[e,t]of[[`pause-recommencer`,`bouton-recommencer`],[`pause-niveaux`,`bouton-quitter`]])q(e).addEventListener(`click`,()=>{oC.hidden=!0,f8.reinitialiser(),q(t).click()});q(`fermer-reglages`).addEventListener(`click`,()=>{oC.hidden=!0,f8.reinitialiser()});function fC(){return!oC.hidden||!k5.hidden||!e7.hidden||!R5.hidden}function pC(){return!oC.hidden&&(Z===`course`||Z===`depart`)&&!$?.course}q(`choix-toucher`).addEventListener(`click`,()=>uC(`toucher`)),q(`choix-glisser`).addEventListener(`click`,()=>uC(`glisser`)),q(`reglage-musique`).addEventListener(`click`,()=>{l0({musique:!c0().musique}),lC()}),q(`reglage-sons`).addEventListener(`click`,()=>{l0({sons:!c0().sons}),lC()});var mC=0;sC.addEventListener(`input`,()=>{l0({volumeMusique:Number(sC.value)/100,musique:!0}),lC()}),cC.addEventListener(`input`,()=>{l0({volumeSons:Number(cC.value)/100,sons:!0}),lC(),performance.now()-mC>150&&(mC=performance.now(),E0(`clic`))}),q(`reglage-vibrations`).addEventListener(`click`,()=>{t0({vibrations:!e0().vibrations}),lC(),n0(40)});var hC=!1,gC=q(`doigt-aide`);function _C(){hC&&Z===`course`&&(o8>6||Math.abs(u8)>.25)&&(hC=!1);let e=hC&&f8.mode===`glisser`&&(Z===`depart`&&!F8||Z===`course`);gC.hidden===e&&(gC.hidden=!e)}var vC=q(`indices-toucher`),yC=vC.querySelector(`.indice-toucher.gauche`),bC=vC.querySelector(`.indice-toucher.droite`),xC=vC.querySelector(`.zone-toucher.gauche`),SC=vC.querySelector(`.zone-toucher.droite`);function CC(){let e=f8.mode===`toucher`&&(Z===`course`||Z===`depart`);if(vC.hidden===e&&(vC.hidden=!e),!e)return;let t=f8.coteTouche();yC.classList.toggle(`appuye`,t<0),bC.classList.toggle(`appuye`,t>0),xC.classList.toggle(`appuye`,t<0),SC.classList.toggle(`appuye`,t>0)}document.addEventListener(`click`,e=>{e.target?.closest?.(`button`)&&E0(`clic`)}),_0(),new URLSearchParams(location.search).has(`sons`)&&b6(()=>import(`./banc-sons-JxIlk-NY.js`).then(e=>e.ouvrirBancSons()),[],import.meta.url),i8(zy[0]);var wC=!Z3(zy[0]);if(location.hash.includes(`defi=`))y8();else if(u3(location.hash)&&_b)x8(zy[0],!0),_9();else{x8(zy[0]);let e=q(`ecran-titre`);e.hidden=!1,d8=!0,document.body.classList.add(`titre-ouvert`);let t=n=>{let r=!!n.target?.closest(`#titre-coop`),i=!!n.target?.closest(`#titre-jour`);e.removeEventListener(`pointerup`,t),e.classList.add(`part`),window.setTimeout(()=>{e.hidden=!0,d8=!1,document.body.classList.remove(`titre-ouvert`),r?(y8(),y7()):i?(y8(),U5()):wC||y8()},450)};e.addEventListener(`pointerup`,t)}{let e=[`classique`,`eclaireur`,`galion`],t=()=>{let r=e.shift();r&&(Z===`liste`?D8(r):e.unshift(r),n(t))},n=e=>{Z===`liste`?typeof window.requestIdleCallback==`function`?window.requestIdleCallback(e,{timeout:1500}):window.setTimeout(e,400):window.setTimeout(e,2e3)};window.setTimeout(()=>n(t),1200)}requestAnimationFrame(ZS);export{sv as n,cv as r,b6 as t};