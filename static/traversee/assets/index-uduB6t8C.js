const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./esm-T0hHaVnt.js","./dist-BSHs01r2.js"])))=>i.map(i=>d[i]);
(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var e=4.5;function t(){return{y:0,vy:0,eau:0,tangage:0,vTangage:0,enfonce:0,vEnfonce:0,enLAir:!1,pret:!1}}function n(n,r,i,a,o=e,s=1,c=!1){if(!n.pret||a<=0||a>.2)return Object.assign(n,t(),{y:r,eau:r,tangage:i,pret:!0}),{y:r,tangage:i};if(c){let e=1-Math.exp(-a/.3);return n.y+=(r-n.y)*e,n.tangage+=(i-n.tangage)*(1-Math.exp(-a/.25)),n.eau=r,{y:Math.max(n.y,r-.15),tangage:n.tangage}}let l=(r-n.eau)/a;if(n.eau=r,n.enLAir||(n.y=r,l<n.vy-o*a?n.enLAir=!0:n.vy=l),n.enLAir&&(n.vy-=o*a,n.y+=n.vy*a,n.vTangage+=.25*a,n.y<=r)){let e=Math.max(0,l-n.vy)*s;n.vEnfonce-=e*.55,n.vTangage-=e*.09,n.y=r,n.vy=l,n.enLAir=!1}n.vEnfonce+=(-n.enfonce*60-n.vEnfonce*9)*a,n.enfonce+=n.vEnfonce*a;let u=n.enLAir?4:40;return n.vTangage+=((i-n.tangage)*u-n.vTangage*(n.enLAir?1.5:8))*a,n.tangage+=n.vTangage*a,{y:n.y+n.enfonce,tangage:n.tangage}}var r=1e3,i=1001,a=1002,o=1003,s=1004,c=1005,l=1006,u=1007,d=1008,f=1009,p=1010,m=1011,h=1012,g=1013,_=1014,v=1015,y=1016,b=1017,x=1018,S=1020,C=35902,w=35899,T=1021,E=1022,D=1023,O=1026,k=1027,A=1028,ee=1029,te=1030,ne=1031,j=1033,re=33776,M=33777,ie=33778,ae=33779,oe=35840,se=35841,ce=35842,le=35843,ue=36196,N=37492,de=37496,fe=37488,pe=37489,me=37490,he=37491,ge=37808,_e=37809,ve=37810,ye=37811,be=37812,xe=37813,Se=37814,Ce=37815,we=37816,Te=37817,Ee=37818,De=37819,Oe=37820,ke=37821,Ae=36492,je=36494,Me=36495,Ne=36283,Pe=36284,Fe=36285,P=36286,Ie=2300,Le=2301,Re=2302,F=2303,ze=2400,Be=2401,Ve=2402,He=3200,Ue=`srgb`,We=`srgb-linear`,Ge=`linear`,Ke=`srgb`,qe=7680,Je=35044,Ye=35048,Xe=2e3;function Ze(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function Qe(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function $e(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}function et(){let e=$e(`canvas`);return e.style.display=`block`,e}var tt={};function nt(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function rt(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function it(...e){e=rt(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function at(...e){e=rt(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function ot(...e){let t=e.join(` `);t in tt||(tt[t]=!0,it(...e))}function st(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}var ct={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},lt=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},ut=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),dt=1234567,ft=Math.PI/180,pt=180/Math.PI;function mt(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(ut[e&255]+ut[e>>8&255]+ut[e>>16&255]+ut[e>>24&255]+`-`+ut[t&255]+ut[t>>8&255]+`-`+ut[t>>16&15|64]+ut[t>>24&255]+`-`+ut[n&63|128]+ut[n>>8&255]+`-`+ut[n>>16&255]+ut[n>>24&255]+ut[r&255]+ut[r>>8&255]+ut[r>>16&255]+ut[r>>24&255]).toLowerCase()}function ht(e,t,n){return Math.max(t,Math.min(n,e))}function gt(e,t){return(e%t+t)%t}function _t(e,t,n,r,i){return r+(e-t)*(i-r)/(n-t)}function vt(e,t,n){return e===t?0:(n-e)/(t-e)}function yt(e,t,n){return(1-n)*e+n*t}function bt(e,t,n,r){return yt(e,t,1-Math.exp(-n*r))}function xt(e,t=1){return t-Math.abs(gt(e,t*2)-t)}function St(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t),e*e*(3-2*e))}function Ct(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t),e*e*e*(e*(e*6-15)+10))}function wt(e,t){return e+Math.floor(Math.random()*(t-e+1))}function Tt(e,t){return e+Math.random()*(t-e)}function Et(e){return e*(.5-Math.random())}function Dt(e){e!==void 0&&(dt=e);let t=dt+=0x6d2b79f5;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Ot(e){return e*ft}function kt(e){return e*pt}function At(e){return e>0&&Number.isInteger(e)&&2**Math.round(Math.log2(e))===e}function jt(e){return 2**Math.ceil(Math.log(e)/Math.LN2)}function Mt(e){return 2**Math.floor(Math.log(e)/Math.LN2)}function Nt(e,t,n,r,i){let a=Math.cos,o=Math.sin,s=a(n/2),c=o(n/2),l=a((t+r)/2),u=o((t+r)/2),d=a((t-r)/2),f=o((t-r)/2),p=a((r-t)/2),m=o((r-t)/2);switch(i){case`XYX`:e.set(s*u,c*d,c*f,s*l);break;case`YZY`:e.set(c*f,s*u,c*d,s*l);break;case`ZXZ`:e.set(c*d,c*f,s*u,s*l);break;case`XZX`:e.set(s*u,c*m,c*p,s*l);break;case`YXY`:e.set(c*p,s*u,c*m,s*l);break;case`ZYZ`:e.set(c*m,c*p,s*u,s*l);break;default:it(`MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: `+i)}}function Pt(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Ft(e,t){if(t.constructor===Float32Array)return e;let n=Pt(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function It(e,t){if(t.constructor===Float32Array)return e;let n=Pt(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}var Lt={DEG2RAD:ft,RAD2DEG:pt,generateUUID:mt,clamp:ht,euclideanModulo:gt,mapLinear:_t,inverseLerp:vt,lerp:yt,damp:bt,pingpong:xt,smoothstep:St,smootherstep:Ct,randInt:wt,randFloat:Tt,randFloatSpread:Et,seededRandom:Dt,degToRad:Ot,radToDeg:kt,isPowerOfTwo:At,ceilPowerOfTwo:jt,floorPowerOfTwo:Mt,setQuaternionFromProperEuler:Nt,normalize:It,denormalize:Ft},I=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ht(this.x,e.x,t.x),this.y=ht(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ht(this.x,e,t),this.y=ht(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ht(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ht(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Rt=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:it(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ht(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},L=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Bt.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Bt.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ht(this.x,e.x,t.x),this.y=ht(this.y,e.y,t.y),this.z=ht(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ht(this.x,e,t),this.y=ht(this.y,e,t),this.z=ht(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ht(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return zt.copy(this).projectOnVector(e),this.sub(zt)}reflect(e){return this.sub(zt.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ht(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},zt=new L,Bt=new Rt,Vt=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return ot(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(Ht.makeScale(e,t)),this}rotate(e){return ot(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(Ht.makeRotation(-e)),this}translate(e,t){return ot(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(Ht.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Ht=new Vt,Ut=new Vt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Wt=new Vt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Gt(){let e={enabled:!0,workingColorSpace:We,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=qt(e.r),e.g=qt(e.g),e.b=qt(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=Jt(e.r),e.g=Jt(e.g),e.b=Jt(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?Ge:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[We]:{primaries:t,whitePoint:r,transfer:Ge,toXYZ:Ut,fromXYZ:Wt,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:Ue},outputColorSpaceConfig:{drawingBufferColorSpace:Ue}},[Ue]:{primaries:t,whitePoint:r,transfer:Ke,toXYZ:Ut,fromXYZ:Wt,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:Ue}}}),e}var Kt=Gt();function qt(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function Jt(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var Yt,Xt=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Yt===void 0&&(Yt=$e(`canvas`)),Yt.width=e.width,Yt.height=e.height;let t=Yt.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=Yt}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=$e(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=qt(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(qt(t[e]/255)*255):t[e]=qt(t[e]);return{data:t,width:e.width,height:e.height}}return it(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},Zt=0,Qt=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Zt++}),this.uuid=mt(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push($t(r[t].image)):e.push($t(r[t]))}else e=$t(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function $t(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?Xt.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(it(`Texture: Unable to serialize Texture.`),{})}var en=0,tn=new L,nn=class e extends lt{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=i,a=i,o=l,s=d,c=D,u=f,p=e.DEFAULT_ANISOTROPY,m=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:en++}),this.uuid=mt(),this.name=``,this.source=new Qt(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=a,this.magFilter=o,this.minFilter=s,this.anisotropy=p,this.format=c,this.internalFormat=null,this.type=u,this.offset=new I(0,0),this.repeat=new I(1,1),this.center=new I(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Vt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=m,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(tn).x}get height(){return this.source.getSize(tn).y}get depth(){return this.source.getSize(tn).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){it(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?it(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case r:e.x-=Math.floor(e.x);break;case i:e.x=e.x<0?0:1;break;case a:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case r:e.y-=Math.floor(e.y);break;case i:e.y=e.y<0?0:1;break;case a:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};nn.DEFAULT_IMAGE=null,nn.DEFAULT_MAPPING=300,nn.DEFAULT_ANISOTROPY=1;var rn=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=.01,o=.1,s=e.elements,c=s[0],l=s[4],u=s[8],d=s[1],f=s[5],p=s[9],m=s[2],h=s[6],g=s[10];if(Math.abs(l-d)<a&&Math.abs(u-m)<a&&Math.abs(p-h)<a){if(Math.abs(l+d)<o&&Math.abs(u+m)<o&&Math.abs(p+h)<o&&Math.abs(c+f+g-3)<o)return this.set(1,0,0,0),this;t=Math.PI;let e=(c+1)/2,s=(f+1)/2,_=(g+1)/2,v=(l+d)/4,y=(u+m)/4,b=(p+h)/4;return e>s&&e>_?e<a?(n=0,r=.707106781,i=.707106781):(n=Math.sqrt(e),r=v/n,i=y/n):s>_?s<a?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(s),n=v/r,i=b/r):_<a?(n=.707106781,r=.707106781,i=0):(i=Math.sqrt(_),n=y/i,r=b/i),this.set(n,r,i,t),this}let _=Math.sqrt((h-p)*(h-p)+(u-m)*(u-m)+(d-l)*(d-l));return Math.abs(_)<.001&&(_=1),this.x=(h-p)/_,this.y=(u-m)/_,this.z=(d-l)/_,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ht(this.x,e.x,t.x),this.y=ht(this.y,e.y,t.y),this.z=ht(this.z,e.z,t.z),this.w=ht(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ht(this.x,e,t),this.y=ht(this.y,e,t),this.z=ht(this.z,e,t),this.w=ht(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ht(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},an=class extends lt{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:l,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new rn(0,0,e,t),this.scissorTest=!1,this.viewport=new rn(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new nn({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:l,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new Qt(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},on=class extends an{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},sn=class extends nn{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=o,this.minFilter=o,this.wrapR=i,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},cn=class extends nn{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=o,this.minFilter=o,this.wrapR=i,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},ln=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/un.setFromMatrixColumn(e,0).length(),i=1/un.setFromMatrixColumn(e,1).length(),a=1/un.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(fn,e,pn)}lookAt(e,t,n){let r=this.elements;return gn.subVectors(e,t),gn.lengthSq()===0&&(gn.z=1),gn.normalize(),mn.crossVectors(n,gn),mn.lengthSq()===0&&(Math.abs(n.z)===1?gn.x+=1e-4:gn.z+=1e-4,gn.normalize(),mn.crossVectors(n,gn)),mn.normalize(),hn.crossVectors(gn,mn),r[0]=mn.x,r[4]=hn.x,r[8]=gn.x,r[1]=mn.y,r[5]=hn.y,r[9]=gn.y,r[2]=mn.z,r[6]=hn.z,r[10]=gn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],ee=r[10],te=r[14],ne=r[3],j=r[7],re=r[11],M=r[15];return i[0]=a*x+o*T+s*k+c*ne,i[4]=a*S+o*E+s*A+c*j,i[8]=a*C+o*D+s*ee+c*re,i[12]=a*w+o*O+s*te+c*M,i[1]=l*x+u*T+d*k+f*ne,i[5]=l*S+u*E+d*A+f*j,i[9]=l*C+u*D+d*ee+f*re,i[13]=l*w+u*O+d*te+f*M,i[2]=p*x+m*T+h*k+g*ne,i[6]=p*S+m*E+h*A+g*j,i[10]=p*C+m*D+h*ee+g*re,i[14]=p*w+m*O+h*te+g*M,i[3]=_*x+v*T+y*k+b*ne,i[7]=_*S+v*E+y*A+b*j,i[11]=_*C+v*D+y*ee+b*re,i[15]=_*w+v*O+y*te+b*M,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,k=_*O-v*D+y*E+b*T-x*w+S*C;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/k;return e[0]=(o*O-s*D+c*E)*A,e[1]=(r*D-n*O-i*E)*A,e[2]=(m*S-h*x+g*b)*A,e[3]=(d*x-u*S-f*b)*A,e[4]=(s*T-a*O-c*w)*A,e[5]=(t*O-r*T+i*w)*A,e[6]=(h*y-p*S-g*v)*A,e[7]=(l*S-d*y+f*v)*A,e[8]=(a*D-o*T+c*C)*A,e[9]=(n*T-t*D-i*C)*A,e[10]=(p*x-m*y+g*_)*A,e[11]=(u*y-l*x-f*_)*A,e[12]=(o*w-a*E-s*C)*A,e[13]=(t*E-n*w+r*C)*A,e[14]=(m*v-p*b-h*_)*A,e[15]=(l*b-u*v+d*_)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=un.set(r[0],r[1],r[2]).length(),o=un.set(r[4],r[5],r[6]).length(),s=un.set(r[8],r[9],r[10]).length();i<0&&(a=-a),dn.copy(this);let c=1/a,l=1/o,u=1/s;return dn.elements[0]*=c,dn.elements[1]*=c,dn.elements[2]*=c,dn.elements[4]*=l,dn.elements[5]*=l,dn.elements[6]*=l,dn.elements[8]*=u,dn.elements[9]*=u,dn.elements[10]*=u,t.setFromRotationMatrix(dn),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=Xe,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=Xe,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},un=new L,dn=new ln,fn=new L(0,0,0),pn=new L(1,1,1),mn=new L,hn=new L,gn=new L,_n=new ln,vn=new Rt,yn=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(ht(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-ht(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(ht(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-ht(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(ht(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-ht(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:it(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return _n.makeRotationFromQuaternion(e),this.setFromRotationMatrix(_n,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return vn.setFromEuler(this),this.setFromQuaternion(vn,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};yn.DEFAULT_ORDER=`XYZ`;var bn=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},xn=0,Sn=new L,Cn=new Rt,wn=new ln,Tn=new L,En=new L,Dn=new L,On=new Rt,kn=new L(1,0,0),An=new L(0,1,0),jn=new L(0,0,1),Mn={type:`added`},Nn={type:`removed`},Pn={type:`childadded`,child:null},Fn={type:`childremoved`,child:null},In=class e extends lt{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:xn++}),this.uuid=mt(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new L,n=new yn,r=new Rt,i=new L(1,1,1);function a(){r.setFromEuler(n,!1)}function o(){n.setFromQuaternion(r,void 0,!1)}n._onChange(a),r._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new ln},normalMatrix:{value:new Vt}}),this.matrix=new ln,this.matrixWorld=new ln,this.matrixAutoUpdate=e.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new bn,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Cn.setFromAxisAngle(e,t),this.quaternion.multiply(Cn),this}rotateOnWorldAxis(e,t){return Cn.setFromAxisAngle(e,t),this.quaternion.premultiply(Cn),this}rotateX(e){return this.rotateOnAxis(kn,e)}rotateY(e){return this.rotateOnAxis(An,e)}rotateZ(e){return this.rotateOnAxis(jn,e)}translateOnAxis(e,t){return Sn.copy(e).applyQuaternion(this.quaternion),this.position.add(Sn.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(kn,e)}translateY(e){return this.translateOnAxis(An,e)}translateZ(e){return this.translateOnAxis(jn,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(wn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Tn.copy(e):Tn.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),En.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?wn.lookAt(En,Tn,this.up):wn.lookAt(Tn,En,this.up),this.quaternion.setFromRotationMatrix(wn),r&&(wn.extractRotation(r.matrixWorld),Cn.setFromRotationMatrix(wn),this.quaternion.premultiply(Cn.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?(at(`Object3D.add: object can't be added as a child of itself.`,e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Mn),Pn.child=e,this.dispatchEvent(Pn),Pn.child=null):at(`Object3D.add: object not an instance of THREE.Object3D.`,e),this)}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Nn),Fn.child=e,this.dispatchEvent(Fn),Fn.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),wn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),wn.multiply(e.parent.matrixWorld)),e.applyMatrix4(wn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Mn),Pn.child=e,this.dispatchEvent(Pn),Pn.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(En,e,Dn),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(En,On,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}};In.DEFAULT_UP=new L(0,1,0),In.DEFAULT_MATRIX_AUTO_UPDATE=!0,In.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var R=class extends In{constructor(){super(),this.isGroup=!0,this.type=`Group`}},Ln={type:`move`},Rn=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new R,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new R,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new R,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n),i!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this})));o!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Ln)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new R;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},zn={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},Bn={h:0,s:0,l:0},Vn={h:0,s:0,l:0};function Hn(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var z=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let t=e;t&&t.isColor?this.copy(t):typeof t==`number`?this.setHex(t):typeof t==`string`&&this.setStyle(t)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ue){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Kt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=Kt.workingColorSpace){return this.r=e,this.g=t,this.b=n,Kt.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=Kt.workingColorSpace){if(e=gt(e,1),t=ht(t,0,1),n=ht(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=Hn(i,r,e+1/3),this.g=Hn(i,r,e),this.b=Hn(i,r,e-1/3)}return Kt.colorSpaceToWorking(this,r),this}setStyle(e,t=Ue){function n(t){t!==void 0&&parseFloat(t)<1&&it(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:it(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);it(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ue){let n=zn[e.toLowerCase()];return n===void 0?it(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=qt(e.r),this.g=qt(e.g),this.b=qt(e.b),this}copyLinearToSRGB(e){return this.r=Jt(e.r),this.g=Jt(e.g),this.b=Jt(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ue){return Kt.workingToColorSpace(Un.copy(this),e),Math.round(ht(Un.r*255,0,255))*65536+Math.round(ht(Un.g*255,0,255))*256+Math.round(ht(Un.b*255,0,255))}getHexString(e=Ue){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Kt.workingColorSpace){Kt.workingToColorSpace(Un.copy(this),t);let n=Un.r,r=Un.g,i=Un.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)s=0,c=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=Kt.workingColorSpace){return Kt.workingToColorSpace(Un.copy(this),t),e.r=Un.r,e.g=Un.g,e.b=Un.b,e}getStyle(e=Ue){Kt.workingToColorSpace(Un.copy(this),e);let t=Un.r,n=Un.g,r=Un.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(Bn),this.setHSL(Bn.h+e,Bn.s+t,Bn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Bn),e.getHSL(Vn);let n=yt(Bn.h,Vn.h,t),r=yt(Bn.s,Vn.s,t),i=yt(Bn.l,Vn.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Un=new z;z.NAMES=zn;var Wn=class e{constructor(e,t=1,n=1e3){this.isFog=!0,this.name=``,this.color=new z(e),this.near=t,this.far=n}clone(){return new e(this.color,this.near,this.far)}toJSON(){return{type:`Fog`,name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Gn=class extends In{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new yn,this.environmentIntensity=1,this.environmentRotation=new yn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Kn=new L,qn=new L,Jn=new L,Yn=new L,Xn=new L,Zn=new L,Qn=new L,$n=new L,er=new L,tr=new L,nr=new rn,rr=new rn,ir=new rn,ar=class e{constructor(e=new L,t=new L,n=new L){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),Kn.subVectors(e,t),r.cross(Kn);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){Kn.subVectors(r,t),qn.subVectors(n,t),Jn.subVectors(e,t);let a=Kn.dot(Kn),o=Kn.dot(qn),s=Kn.dot(Jn),c=qn.dot(qn),l=qn.dot(Jn),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,Yn)!==null&&Yn.x>=0&&Yn.y>=0&&Yn.x+Yn.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,Yn)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,Yn.x),s.addScaledVector(a,Yn.y),s.addScaledVector(o,Yn.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return nr.setScalar(0),rr.setScalar(0),ir.setScalar(0),nr.fromBufferAttribute(e,t),rr.fromBufferAttribute(e,n),ir.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(nr,i.x),a.addScaledVector(rr,i.y),a.addScaledVector(ir,i.z),a}static isFrontFacing(e,t,n,r){return Kn.subVectors(n,t),qn.subVectors(e,t),Kn.cross(qn).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Kn.subVectors(this.c,this.b),qn.subVectors(this.a,this.b),Kn.cross(qn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;Xn.subVectors(r,n),Zn.subVectors(i,n),$n.subVectors(e,n);let s=Xn.dot($n),c=Zn.dot($n);if(s<=0&&c<=0)return t.copy(n);er.subVectors(e,r);let l=Xn.dot(er),u=Zn.dot(er);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(Xn,a);tr.subVectors(e,i);let f=Xn.dot(tr),p=Zn.dot(tr);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(Zn,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return Qn.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(Qn,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(Xn,a).addScaledVector(Zn,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},or=class{constructor(e=new L(1/0,1/0,1/0),t=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(cr.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(cr.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=cr.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,cr):cr.fromBufferAttribute(r,t),cr.applyMatrix4(e.matrixWorld),this.expandByPoint(cr);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),lr.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),lr.copy(e.boundingBox)),lr.applyMatrix4(e.matrixWorld),this.union(lr)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,cr),cr.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(gr),_r.subVectors(this.max,gr),ur.subVectors(e.a,gr),dr.subVectors(e.b,gr),fr.subVectors(e.c,gr),pr.subVectors(dr,ur),mr.subVectors(fr,dr),hr.subVectors(ur,fr);let t=[0,-pr.z,pr.y,0,-mr.z,mr.y,0,-hr.z,hr.y,pr.z,0,-pr.x,mr.z,0,-mr.x,hr.z,0,-hr.x,-pr.y,pr.x,0,-mr.y,mr.x,0,-hr.y,hr.x,0];return!br(t,ur,dr,fr,_r)||(t=[1,0,0,0,1,0,0,0,1],!br(t,ur,dr,fr,_r))?!1:(vr.crossVectors(pr,mr),t=[vr.x,vr.y,vr.z],br(t,ur,dr,fr,_r))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,cr).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(cr).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(sr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),sr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),sr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),sr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),sr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),sr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),sr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),sr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(sr)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},sr=[new L,new L,new L,new L,new L,new L,new L,new L],cr=new L,lr=new or,ur=new L,dr=new L,fr=new L,pr=new L,mr=new L,hr=new L,gr=new L,_r=new L,vr=new L,yr=new L;function br(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){yr.fromArray(e,a);let o=i.x*Math.abs(yr.x)+i.y*Math.abs(yr.y)+i.z*Math.abs(yr.z),s=t.dot(yr),c=n.dot(yr),l=r.dot(yr);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var xr=new L,Sr=new I,Cr=0,wr=class extends lt{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Cr++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=Je,this.updateRanges=[],this.gpuType=v,this.version=0,this._normalizationScale=e===void 0?void 0:Pt(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Sr.fromBufferAttribute(this,t),Sr.applyMatrix3(e),this.setXY(t,Sr.x,Sr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)xr.fromBufferAttribute(this,t),xr.applyMatrix3(e),this.setXYZ(t,xr.x,xr.y,xr.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)xr.fromBufferAttribute(this,t),xr.applyMatrix4(e),this.setXYZ(t,xr.x,xr.y,xr.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)xr.fromBufferAttribute(this,t),xr.applyNormalMatrix(e),this.setXYZ(t,xr.x,xr.y,xr.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)xr.fromBufferAttribute(this,t),xr.transformDirection(e),this.setXYZ(t,xr.x,xr.y,xr.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?Ft(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?It(e,this.array):Math.round(e*t)}},Tr=class extends wr{constructor(e,t,n){super(new Uint16Array(e),t,n)}},Er=class extends wr{constructor(e,t,n){super(new Uint32Array(e),t,n)}},B=class extends wr{constructor(e,t,n){super(new Float32Array(e),t,n)}},Dr=new or,Or=new L,kr=new L,Ar=class{constructor(e=new L,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?Dr.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Or.subVectors(e,this.center);let t=Or.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(Or,n/e),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(kr.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Or.copy(e.center).add(kr)),this.expandByPoint(Or.copy(e.center).sub(kr))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},jr=0,Mr=new ln,Nr=new In,Pr=new L,Fr=new or,Ir=new or,Lr=new L,Rr=class e extends lt{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:jr++}),this.uuid=mt(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(Ze(e)?Er:Tr)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new Vt().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Mr.makeRotationFromQuaternion(e),this.applyMatrix4(Mr),this}rotateX(e){return Mr.makeRotationX(e),this.applyMatrix4(Mr),this}rotateY(e){return Mr.makeRotationY(e),this.applyMatrix4(Mr),this}rotateZ(e){return Mr.makeRotationZ(e),this.applyMatrix4(Mr),this}translate(e,t,n){return Mr.makeTranslation(e,t,n),this.applyMatrix4(Mr),this}scale(e,t,n){return Mr.makeScale(e,t,n),this.applyMatrix4(Mr),this}lookAt(e){return Nr.lookAt(e),Nr.updateMatrix(),this.applyMatrix4(Nr.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Pr).negate(),this.translate(Pr.x,Pr.y,Pr.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new B(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&it(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new or);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)at(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];Fr.setFromBufferAttribute(n),this.morphTargetsRelative?(Lr.addVectors(this.boundingBox.min,Fr.min),this.boundingBox.expandByPoint(Lr),Lr.addVectors(this.boundingBox.max,Fr.max),this.boundingBox.expandByPoint(Lr)):(this.boundingBox.expandByPoint(Fr.min),this.boundingBox.expandByPoint(Fr.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&at(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ar);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)at(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new L,1/0);else if(e){let n=this.boundingSphere.center;if(Fr.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];Ir.setFromBufferAttribute(n),this.morphTargetsRelative?(Lr.addVectors(Fr.min,Ir.min),Fr.expandByPoint(Lr),Lr.addVectors(Fr.max,Ir.max),Fr.expandByPoint(Lr)):(Fr.expandByPoint(Ir.min),Fr.expandByPoint(Ir.max))}Fr.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)Lr.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(Lr));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)Lr.fromBufferAttribute(a,t),o&&(Pr.fromBufferAttribute(e,t),Lr.add(Pr)),r=Math.max(r,n.distanceToSquared(Lr))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&at(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){at(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new wr(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new L,s[e]=new L;let l=new L,u=new L,d=new L,f=new I,p=new I,m=new I,h=new L,g=new L;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=r+i;t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new L,b=new L,x=new L,S=new L;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new wr(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new L,i=new L,a=new L,o=new L,s=new L,c=new L,l=new L,u=new L;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Lr.fromBufferAttribute(e,t),Lr.normalize(),e.setXYZ(t,Lr.x,Lr.y,Lr.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new wr(a,r,i)}if(this.index===null)return it(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},zr=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e===void 0?0:e.length/t,this.usage=Je,this.updateRanges=[],this.version=0,this.uuid=mt()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,i=this.stride;r<i;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Br(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),r=new this.constructor(n,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Br(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Br(e){return e.buffer._uuid===void 0&&(e.buffer._uuid=mt()),e.byteOffset===0&&e.byteLength===e.buffer.byteLength?e.buffer._uuid:e.buffer._uuid+`:`+e.byteOffset+`:`+e.byteLength}var Vr=new L,Hr=class e{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name=``,this.data=e,this.itemSize=t,this.offset=n,this.normalized=r,this._normalizationScale=e===void 0?void 0:Pt(e.array)}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Vr.fromBufferAttribute(this,t),Vr.applyMatrix4(e),this.setXYZ(t,Vr.x,Vr.y,Vr.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Vr.fromBufferAttribute(this,t),Vr.applyNormalMatrix(e),this.setXYZ(t,Vr.x,Vr.y,Vr.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Vr.fromBufferAttribute(this,t),Vr.transformDirection(e),this.setXYZ(t,Vr.x,Vr.y,Vr.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=i,this}clone(t){if(t===void 0){nt(`InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return new wr(new this.array.constructor(e),this.itemSize,this.normalized)}return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new e(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){nt(`InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t===void 0?Ft(e,this.data.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?It(e,this.data.array):Math.round(e*t)}},Ur=new L,Wr=new L,Gr=new Vt,Kr=class{constructor(e=new L(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=Ur.subVectors(n,t).cross(Wr.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(Ur),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Gr.getNormalMatrix(e),r=this.coplanarPoint(Ur).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},qr=0,Jr=class extends lt{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:qr++}),this.uuid=mt(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new z(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=qe,this.stencilZFail=qe,this.stencilZPass=qe,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){it(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?it(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new z().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new Kr().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new I().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new I().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},Yr=class extends Jr{constructor(e){super(),this.isSpriteMaterial=!0,this.type=`SpriteMaterial`,this.color=new z(0xffffff),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Xr,Zr=new L,Qr=new L,$r=new L,ei=new I,ti=new I,ni=new ln,ri=new L,ii=new L,ai=new L,oi=new I,si=new I,ci=new I,li=class extends In{constructor(e=new Yr){if(super(),this.isSprite=!0,this.type=`Sprite`,Xr===void 0){Xr=new Rr;let e=new zr(new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),5);Xr.setIndex([0,1,2,0,2,3]),Xr.setAttribute(`position`,new Hr(e,3,0,!1)),Xr.setAttribute(`uv`,new Hr(e,2,3,!1))}this.geometry=Xr,this.material=e,this.center=new I(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&at(`Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.`),Qr.setFromMatrixScale(this.matrixWorld),ni.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),$r.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Qr.multiplyScalar(-$r.z);let n=this.material.rotation,r,i;n!==0&&(i=Math.cos(n),r=Math.sin(n));let a=this.center;ui(ri.set(-.5,-.5,0),$r,a,Qr,r,i),ui(ii.set(.5,-.5,0),$r,a,Qr,r,i),ui(ai.set(.5,.5,0),$r,a,Qr,r,i),oi.set(0,0),si.set(1,0),ci.set(1,1);let o=e.ray.intersectTriangle(ri,ii,ai,!1,Zr);if(o===null&&(ui(ii.set(-.5,.5,0),$r,a,Qr,r,i),si.set(0,1),o=e.ray.intersectTriangle(ri,ai,ii,!1,Zr),o===null))return;let s=e.ray.origin.distanceTo(Zr);s<e.near||s>e.far||t.push({distance:s,point:Zr.clone(),uv:ar.getInterpolation(Zr,ri,ii,ai,oi,si,ci,new I),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t}};function ui(e,t,n,r,i,a){ei.subVectors(e,n).addScalar(.5).multiply(r),i===void 0?ti.copy(ei):(ti.x=a*ei.x-i*ei.y,ti.y=i*ei.x+a*ei.y),e.copy(t),e.x+=ti.x,e.y+=ti.y,e.applyMatrix4(ni)}var di=new L,fi=new L,pi=new L,mi=new L,hi=class{constructor(e=new L,t=new L(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,di)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=di.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(di.copy(this.origin).addScaledVector(this.direction,t),di.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){fi.copy(e).add(t).multiplyScalar(.5),pi.copy(t).sub(e).normalize(),mi.copy(this.origin).sub(fi);let i=e.distanceTo(t)*.5,a=-this.direction.dot(pi),o=mi.dot(this.direction),s=-mi.dot(pi),c=mi.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(fi).addScaledVector(pi,d),f}intersectSphere(e,t){if(e.radius<0)return null;di.subVectors(e.center,this.origin);let n=di.dot(this.direction),r=di.dot(di)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,di)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,k,A,ee,te,ne;if(y>=b&&y>=x?(w=s,D=u,A=p,ne=g,s>=0?(S=c,C=l,T=d,E=f,O=m,k=h,ee=_,te=v):(S=l,C=c,T=f,E=d,O=h,k=m,ee=v,te=_)):b>=x?(w=c,D=d,A=m,ne=_,c>=0?(S=l,C=s,T=f,E=u,O=h,k=p,ee=v,te=g):(S=s,C=l,T=u,E=f,O=p,k=h,ee=g,te=v)):(w=l,D=f,A=h,ne=v,l>=0?(S=s,C=c,T=u,E=d,O=p,k=m,ee=g,te=_):(S=c,C=s,T=d,E=u,O=m,k=p,ee=_,te=g)),w===0)return null;let j=S/w,re=C/w,M=1/w,ie=T-j*D,ae=E-re*D,oe=O-j*A,se=k-re*A,ce=ee-j*ne,le=te-re*ne,ue=ce*se-le*oe,N=ie*le-ae*ce,de=oe*ae-se*ie;if(r){if(ue<0||N<0||de<0)return null}else if((ue<0||N<0||de<0)&&(ue>0||N>0||de>0))return null;let fe=ue+N+de;if(fe===0)return null;let pe=M*(ue*D+N*A+de*ne);return(fe>0?pe<0:pe>0)?null:this.at(pe/fe,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},gi=class extends Jr{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new z(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new yn,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},_i=new ln,vi=new hi,yi=new Ar,bi=new L,xi=new L,Si=new L,Ci=new L,wi=new L,Ti=new L,Ei=new L,Di=new L,V=class extends In{constructor(e=new Rr,t=new gi){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,i=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(i&&o){Ti.set(0,0,0);for(let n=0,r=i.length;n<r;n++){let r=o[n],s=i[n];r!==0&&(wi.fromBufferAttribute(s,e),a?Ti.addScaledVector(wi,r):Ti.addScaledVector(wi.sub(t),r))}t.add(Ti)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),yi.copy(n.boundingSphere),yi.applyMatrix4(i),vi.copy(e.ray).recast(e.near),yi.containsPoint(vi.origin)===!1&&(vi.intersectSphere(yi,bi)===null||vi.origin.distanceToSquared(bi)>(e.far-e.near)**2)||(_i.copy(i).invert(),vi.copy(e.ray).applyMatrix4(_i),(n.boundingBox===null||vi.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,vi)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);r=ki(this,p,e,n,c,l,u,a,d,f),r&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);r=ki(this,a,e,n,c,l,u,i,s,f),r&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;r=ki(this,p,e,n,c,l,u,a,s,d),r&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;r=ki(this,a,e,n,c,l,u,i,o,d),r&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function Oi(e,t,n,r,i,a,o,s){let c;if(c=t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s),c===null)return null;Di.copy(s),Di.applyMatrix4(e.matrixWorld);let l=n.ray.origin.distanceTo(Di);return l<n.near||l>n.far?null:{distance:l,point:Di.clone(),object:e}}function ki(e,t,n,r,i,a,o,s,c,l){e.getVertexPosition(s,xi),e.getVertexPosition(c,Si),e.getVertexPosition(l,Ci);let u=Oi(e,t,n,r,xi,Si,Ci,Ei);if(u){let e=new L;ar.getBarycoord(Ei,xi,Si,Ci,e),i&&(u.uv=ar.getInterpolatedAttribute(i,s,c,l,e,new I)),a&&(u.uv1=ar.getInterpolatedAttribute(a,s,c,l,e,new I)),o&&(u.normal=ar.getInterpolatedAttribute(o,s,c,l,e,new L),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let t={a:s,b:c,c:l,normal:new L,materialIndex:0};ar.getNormal(xi,Si,Ci,t.normal),u.face=t,u.barycoord=e}return u}var Ai=class extends nn{constructor(e=null,t=1,n=1,r,i,a,s,c,l=o,u=o,d,f){super(null,a,s,c,l,u,r,i,d,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},ji=class extends wr{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Mi=new ln,Ni=new ln,Pi=[],Fi=new or,Ii=new ln,Li=new V,Ri=new Ar,zi=class extends V{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ji(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,Ii)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new or),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Mi),Fi.copy(e.boundingBox).applyMatrix4(Mi),this.boundingBox.union(Fi)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ar),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Mi),Ri.copy(e.boundingSphere).applyMatrix4(Mi),this.boundingSphere.union(Ri)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture===null?null:e.morphTexture.clone(),this.instanceColor=e.instanceColor===null?null:e.instanceColor.clone(),this.count=e.count,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(Li.geometry=this.geometry,Li.material=this.material,Li.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ri.copy(this.boundingSphere),Ri.applyMatrix4(n),e.ray.intersectsSphere(Ri)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,Mi),Ni.multiplyMatrices(n,Mi),Li.matrixWorld=Ni,Li.raycast(e,Pi);for(let e=0,n=Pi.length;e<n;e++){let n=Pi[e];n.instanceId=i,n.object=this,t.push(n)}Pi.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new ji(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ai(new Float32Array(r*this.count),r,this.count,A,v));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;return i[s]=o,i.set(n,s+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Bi=new Ar,Vi=new I(.5,.5),Hi=new L,Ui=class{constructor(e=new Kr,t=new Kr,n=new Kr,r=new Kr,i=new Kr,a=new Kr){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Xe,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Bi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Bi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Bi)}intersectsSprite(e){return Bi.center.set(0,0,0),Bi.radius=.7071067811865476+Vi.distanceTo(e.center),Bi.applyMatrix4(e.matrixWorld),this.intersectsSphere(Bi)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(Hi.x=r.normal.x>0?e.max.x:e.min.x,Hi.y=r.normal.y>0?e.max.y:e.min.y,Hi.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Hi)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Wi=new ln,Gi=class e{constructor(){this.coordinateSystem=Xe,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];Wi.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new Ui),n[e].setFromProjectionMatrix(Wi,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new Ui),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},Ki=class extends Jr{constructor(e){super(),this.isLineBasicMaterial=!0,this.type=`LineBasicMaterial`,this.color=new z(0xffffff),this.map=null,this.linewidth=1,this.linecap=`round`,this.linejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},qi=new L,Ji=new L,Yi=new ln,Xi=new hi,Zi=new Ar,Qi=new L,$i=new L,ea=class extends In{constructor(e=new Rr,t=new Ki){super(),this.isLine=!0,this.type=`Line`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let e=1,r=t.count;e<r;e++)qi.fromBufferAttribute(t,e-1),Ji.fromBufferAttribute(t,e),n[e]=n[e-1],n[e]+=qi.distanceTo(Ji);e.setAttribute(`lineDistance`,new B(n,1))}else it(`Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Zi.copy(n.boundingSphere),Zi.applyMatrix4(r),Zi.radius+=i,e.ray.intersectsSphere(Zi)===!1)return;Yi.copy(r).invert(),Xi.copy(e.ray).applyMatrix4(Yi);let o=i/((this.scale.x+this.scale.y+this.scale.z)/3),s=o*o,c=this.isLineSegments?2:1,l=n.index,u=n.attributes.position;if(l!==null){let n=Math.max(0,a.start),r=Math.min(l.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=l.getX(i),r=l.getX(i+1),a=ta(this,e,Xi,s,n,r,i);a&&t.push(a)}if(this.isLineLoop){let i=l.getX(r-1),a=l.getX(n),o=ta(this,e,Xi,s,i,a,r-1);o&&t.push(o)}}else{let n=Math.max(0,a.start),r=Math.min(u.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=ta(this,e,Xi,s,i,i+1,i);n&&t.push(n)}if(this.isLineLoop){let i=ta(this,e,Xi,s,r-1,n,r-1);i&&t.push(i)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function ta(e,t,n,r,i,a,o){let s=e.geometry.attributes.position;if(qi.fromBufferAttribute(s,i),Ji.fromBufferAttribute(s,a),n.distanceSqToSegment(qi,Ji,Qi,$i)>r)return;Qi.applyMatrix4(e.matrixWorld);let c=t.ray.origin.distanceTo(Qi);if(!(c<t.near||c>t.far))return{distance:c,point:$i.clone().applyMatrix4(e.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:e}}var na=new L,ra=new L,ia=class extends ea{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type=`LineSegments`}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let e=0,r=t.count;e<r;e+=2)na.fromBufferAttribute(t,e),ra.fromBufferAttribute(t,e+1),n[e]=e===0?0:n[e-1],n[e+1]=n[e]+na.distanceTo(ra);e.setAttribute(`lineDistance`,new B(n,1))}else it(`LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}},aa=class extends Jr{constructor(e){super(),this.isPointsMaterial=!0,this.type=`PointsMaterial`,this.color=new z(0xffffff),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},oa=new ln,sa=new hi,ca=new Ar,la=new L,ua=class extends In{constructor(e=new Rr,t=new aa){super(),this.isPoints=!0,this.type=`Points`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ca.copy(n.boundingSphere),ca.applyMatrix4(r),ca.radius+=i,e.ray.intersectsSphere(ca)===!1)return;oa.copy(r).invert(),sa.copy(e.ray).applyMatrix4(oa);let o=i/((this.scale.x+this.scale.y+this.scale.z)/3),s=o*o,c=n.index,l=n.attributes.position;if(c!==null){let n=Math.max(0,a.start),i=Math.min(c.count,a.start+a.count);for(let a=n,o=i;a<o;a++){let n=c.getX(a);la.fromBufferAttribute(l,n),da(la,n,s,r,e,t,this)}}else{let n=Math.max(0,a.start),i=Math.min(l.count,a.start+a.count);for(let a=n,o=i;a<o;a++)la.fromBufferAttribute(l,a),da(la,a,s,r,e,t,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function da(e,t,n,r,i,a,o){let s=sa.distanceSqToPoint(e);if(s<n){let n=new L;sa.closestPointToPoint(e,n),n.applyMatrix4(r);let c=i.ray.origin.distanceTo(n);if(c<i.near||c>i.far)return;a.push({distance:c,distanceToRay:Math.sqrt(s),point:n,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var fa=class extends nn{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},pa=class extends nn{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},ma=class extends nn{constructor(e,t,n=_,r,i,a,s=o,c=o,l,u=O,d=1){if(u!==1026&&u!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:d},r,i,a,s,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Qt(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},ha=class extends ma{constructor(e,t=_,n=301,r,i,a=o,s=o,c,l=O){let u={width:e,height:e,depth:1},d=[u,u,u,u,u,u];super(e,e,t,n,r,i,a,s,c,l),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},ga=class extends nn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},_a=class e extends Rr{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new B(c,3)),this.setAttribute(`normal`,new B(l,3)),this.setAttribute(`uv`,new B(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new L;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},va=class e extends Rr{constructor(e=1,t=1,n=4,r=8,i=1){super(),this.type=`CapsuleGeometry`,this.parameters={radius:e,height:t,capSegments:n,radialSegments:r,heightSegments:i},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),r=Math.max(3,Math.floor(r)),i=Math.max(1,Math.floor(i));let a=[],o=[],s=[],c=[],l=t/2,u=Math.PI/2*e,d=t,f=2*u+d,p=n*2+i,m=r+1,h=new L,g=new L;for(let _=0;_<=p;_++){let v=0,y=0,b=0,x=0;if(_<=n){let t=_/n,r=t*Math.PI/2;y=-l-e*Math.cos(r),b=e*Math.sin(r),x=-e*Math.cos(r),v=t*u}else if(_<=n+i){let r=(_-n)/i;y=-l+r*t,b=e,x=0,v=u+r*d}else{let t=(_-n-i)/n,r=t*Math.PI/2;y=l+e*Math.sin(r),b=e*Math.cos(r),x=e*Math.sin(r),v=u+d+t*u}let S=Math.max(0,Math.min(1,v/f)),C=0;_===0?C=.5/r:_===p&&(C=-.5/r);for(let e=0;e<=r;e++){let t=e/r,n=t*Math.PI*2,i=Math.sin(n),a=Math.cos(n);g.x=-b*a,g.y=y,g.z=b*i,o.push(g.x,g.y,g.z),h.set(-b*a,x,b*i),h.normalize(),s.push(h.x,h.y,h.z),c.push(t+C,S)}if(_>0){let e=(_-1)*m;for(let t=0;t<r;t++){let n=e+t,r=e+t+1,i=_*m+t,o=_*m+t+1;a.push(n,r,i),a.push(r,o,i)}}}this.setIndex(a),this.setAttribute(`position`,new B(o,3)),this.setAttribute(`normal`,new B(s,3)),this.setAttribute(`uv`,new B(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},ya=class e extends Rr{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type=`CircleGeometry`,this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let i=[],a=[],o=[],s=[],c=new L,l=new I;a.push(0,0,0),o.push(0,0,1),s.push(.5,.5);for(let i=0,u=3;i<=t;i++,u+=3){let d=n+i/t*r;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),l.x=(a[u]/e+1)/2,l.y=(a[u+1]/e+1)/2,s.push(l.x,l.y)}for(let e=1;e<=t;e++)i.push(e,e+1,0);this.setIndex(i),this.setAttribute(`position`,new B(a,3)),this.setAttribute(`normal`,new B(o,3)),this.setAttribute(`uv`,new B(s,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.segments,t.thetaStart,t.thetaLength)}},ba=class e extends Rr{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;_(),a===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(l),this.setAttribute(`position`,new B(u,3)),this.setAttribute(`normal`,new B(d,3)),this.setAttribute(`uv`,new B(f,2));function _(){let a=new L,_=new L,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v}function v(n){let i=p,a=new I,m=new L,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},xa=class e extends ba{constructor(e=1,t=1,n=32,r=1,i=!1,a=0,o=Math.PI*2){super(0,e,t,n,r,i,a,o),this.type=`ConeGeometry`,this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:i,thetaStart:a,thetaLength:o}}static fromJSON(t){return new e(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Sa=class e extends Rr{constructor(e=[],t=[],n=1,r=0){super(),this.type=`PolyhedronGeometry`,this.parameters={vertices:e,indices:t,radius:n,detail:r};let i=[],a=[];o(r),c(n),l(),this.setAttribute(`position`,new B(i,3)),this.setAttribute(`normal`,new B(i.slice(),3)),this.setAttribute(`uv`,new B(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(e){let n=new L,r=new L,i=new L;for(let a=0;a<t.length;a+=3)f(t[a+0],n),f(t[a+1],r),f(t[a+2],i),s(n,r,i,e)}function s(e,t,n,r){let i=r+1,a=[];for(let r=0;r<=i;r++){a[r]=[];let o=e.clone().lerp(n,r/i),s=t.clone().lerp(n,r/i),c=i-r;for(let e=0;e<=c;e++)e===0&&r===i?a[r][e]=o:a[r][e]=o.clone().lerp(s,e/c)}for(let e=0;e<i;e++)for(let t=0;t<2*(i-e)-1;t++){let n=Math.floor(t/2);t%2==0?(d(a[e][n+1]),d(a[e+1][n]),d(a[e][n])):(d(a[e][n+1]),d(a[e+1][n+1]),d(a[e+1][n]))}}function c(e){let t=new L;for(let n=0;n<i.length;n+=3)t.x=i[n+0],t.y=i[n+1],t.z=i[n+2],t.normalize().multiplyScalar(e),i[n+0]=t.x,i[n+1]=t.y,i[n+2]=t.z}function l(){let e=new L;for(let t=0;t<i.length;t+=3){e.x=i[t+0],e.y=i[t+1],e.z=i[t+2];let n=h(e)/2/Math.PI+.5,r=g(e)/Math.PI+.5;a.push(n,1-r)}p(),u()}function u(){for(let e=0;e<a.length;e+=6){let t=a[e+0],n=a[e+2],r=a[e+4];Math.max(t,n,r)>.9&&Math.min(t,n,r)<.1&&(t<.2&&(a[e+0]+=1),n<.2&&(a[e+2]+=1),r<.2&&(a[e+4]+=1))}}function d(e){i.push(e.x,e.y,e.z)}function f(t,n){let r=t*3;n.x=e[r+0],n.y=e[r+1],n.z=e[r+2]}function p(){let e=new L,t=new L,n=new L,r=new L,o=new I,s=new I,c=new I;for(let l=0,u=0;l<i.length;l+=9,u+=6){e.set(i[l+0],i[l+1],i[l+2]),t.set(i[l+3],i[l+4],i[l+5]),n.set(i[l+6],i[l+7],i[l+8]),o.set(a[u+0],a[u+1]),s.set(a[u+2],a[u+3]),c.set(a[u+4],a[u+5]),r.copy(e).add(t).add(n).divideScalar(3);let d=h(r);m(o,u+0,e,d),m(s,u+2,t,d),m(c,u+4,n,d)}}function m(e,t,n,r){r<0&&e.x===1&&(a[t]=e.x-1),n.x===0&&n.z===0&&(a[t]=r/2/Math.PI+.5)}function h(e){return Math.atan2(e.z,-e.x)}function g(e){return Math.atan2(-e.y,Math.sqrt(e.x*e.x+e.z*e.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.vertices,t.indices,t.radius,t.detail)}},Ca=class{constructor(){this.type=`Curve`,this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){it(`Curve: .getPoint() not implemented.`)}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),i=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),i+=n.distanceTo(r),t.push(i),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,i=n.length,a;a=t||e*n[i-1];let o=0,s=i-1,c;for(;o<=s;)if(r=Math.floor(o+(s-o)/2),c=n[r]-a,c<0)o=r+1;else if(c>0)s=r-1;else{s=r;break}if(r=s,n[r]===a)return r/(i-1);let l=n[r],u=n[r+1]-l,d=(a-l)/u;return(r+d)/(i-1)}getTangent(e,t){let n=1e-4,r=e-n,i=e+n;r<0&&(r=0),i>1&&(i=1);let a=this.getPoint(r),o=this.getPoint(i),s=t||(a.isVector2?new I:new L);return s.copy(o).sub(a).normalize(),s}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new L,r=[],i=[],a=[],o=new L,s=new ln;for(let t=0;t<=e;t++){let n=t/e;r[t]=this.getTangentAt(n,new L)}i[0]=new L,a[0]=new L;let c=Number.MAX_VALUE,l=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);l<=c&&(c=l,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),i[0].crossVectors(r[0],o),a[0].crossVectors(r[0],i[0]);for(let t=1;t<=e;t++){if(i[t]=i[t-1].clone(),a[t]=a[t-1].clone(),o.crossVectors(r[t-1],r[t]),o.length()>2**-52){o.normalize();let e=Math.acos(ht(r[t-1].dot(r[t]),-1,1));i[t].applyMatrix4(s.makeRotationAxis(o,e))}a[t].crossVectors(r[t],i[t])}if(t===!0){let t=Math.acos(ht(i[0].dot(i[e]),-1,1));t/=e,r[0].dot(o.crossVectors(i[0],i[e]))>0&&(t=-t);for(let n=1;n<=e;n++)i[n].applyMatrix4(s.makeRotationAxis(r[n],t*n)),a[n].crossVectors(r[n],i[n])}return{tangents:r,normals:i,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:`Curve`,generator:`Curve.toJSON`}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},wa=class extends Ca{constructor(e=0,t=0,n=1,r=1,i=0,a=Math.PI*2,o=!1,s=0){super(),this.isEllipseCurve=!0,this.type=`EllipseCurve`,this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=i,this.aEndAngle=a,this.aClockwise=o,this.aRotation=s}getPoint(e,t=new I){let n=t,r=Math.PI*2,i=this.aEndAngle-this.aStartAngle,a=Math.abs(i)<2**-52;for(;i<0;)i+=r;for(;i>r;)i-=r;i<2**-52&&(i=a?0:r),this.aClockwise===!0&&!a&&(i===r?i=-r:i-=r);let o=this.aStartAngle+e*i,s=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let e=Math.cos(this.aRotation),t=Math.sin(this.aRotation),n=s-this.aX,r=c-this.aY;s=n*e-r*t+this.aX,c=n*t+r*e+this.aY}return n.set(s,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Ta=class extends wa{constructor(e,t,n,r,i,a){super(e,t,n,n,r,i,a),this.isArcCurve=!0,this.type=`ArcCurve`}};function Ea(){let e=0,t=0,n=0,r=0;function i(i,a,o,s){e=i,t=o,n=-3*i+3*a-2*o-s,r=2*i-2*a+o+s}return{initCatmullRom:function(e,t,n,r,a){i(t,n,a*(n-e),a*(r-t))},initNonuniformCatmullRom:function(e,t,n,r,a,o,s){let c=(t-e)/a-(n-e)/(a+o)+(n-t)/o,l=(n-t)/o-(r-t)/(o+s)+(r-n)/s;c*=o,l*=o,i(t,n,c,l)},calc:function(i){let a=i*i,o=a*i;return e+t*i+n*a+r*o}}}var Da=new L,Oa=new L,ka=new Ea,Aa=new Ea,ja=new Ea,Ma=class extends Ca{constructor(e=[],t=!1,n=`centripetal`,r=.5){super(),this.isCatmullRomCurve3=!0,this.type=`CatmullRomCurve3`,this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new L){let n=t,r=this.points,i=r.length,a=(i-+!this.closed)*e,o=Math.floor(a),s=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/i)+1)*i:s===0&&o===i-1&&(o=i-2,s=1);let c,l;this.closed||o>0?c=r[(o-1)%i]:(Oa.subVectors(r[0],r[1]).add(r[0]),c=Oa);let u=r[o%i],d=r[(o+1)%i];if(this.closed||o+2<i?l=r[(o+2)%i]:(Da.subVectors(r[i-1],r[i-2]).add(r[i-1]),l=Da),this.curveType===`centripetal`||this.curveType===`chordal`){let e=this.curveType===`chordal`?.5:.25,t=c.distanceToSquared(u)**+e,n=u.distanceToSquared(d)**+e,r=d.distanceToSquared(l)**+e;n<1e-4&&(n=1),t<1e-4&&(t=n),r<1e-4&&(r=n),ka.initNonuniformCatmullRom(c.x,u.x,d.x,l.x,t,n,r),Aa.initNonuniformCatmullRom(c.y,u.y,d.y,l.y,t,n,r),ja.initNonuniformCatmullRom(c.z,u.z,d.z,l.z,t,n,r)}else this.curveType===`catmullrom`&&(ka.initCatmullRom(c.x,u.x,d.x,l.x,this.tension),Aa.initCatmullRom(c.y,u.y,d.y,l.y,this.tension),ja.initCatmullRom(c.z,u.z,d.z,l.z,this.tension));return n.set(ka.calc(s),Aa.calc(s),ja.calc(s)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new L().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Na(e,t,n,r,i){let a=(r-t)*.5,o=(i-n)*.5,s=e*e,c=e*s;return(2*n-2*r+a+o)*c+(-3*n+3*r-2*a-o)*s+a*e+n}function Pa(e,t){let n=1-e;return n*n*t}function Fa(e,t){return 2*(1-e)*e*t}function Ia(e,t){return e*e*t}function La(e,t,n,r){return Pa(e,t)+Fa(e,n)+Ia(e,r)}function Ra(e,t){let n=1-e;return n*n*n*t}function za(e,t){let n=1-e;return 3*n*n*e*t}function Ba(e,t){return 3*(1-e)*e*e*t}function Va(e,t){return e*e*e*t}function Ha(e,t,n,r,i){return Ra(e,t)+za(e,n)+Ba(e,r)+Va(e,i)}var Ua=class extends Ca{constructor(e=new I,t=new I,n=new I,r=new I){super(),this.isCubicBezierCurve=!0,this.type=`CubicBezierCurve`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new I){let n=t,r=this.v0,i=this.v1,a=this.v2,o=this.v3;return n.set(Ha(e,r.x,i.x,a.x,o.x),Ha(e,r.y,i.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Wa=class extends Ca{constructor(e=new L,t=new L,n=new L,r=new L){super(),this.isCubicBezierCurve3=!0,this.type=`CubicBezierCurve3`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new L){let n=t,r=this.v0,i=this.v1,a=this.v2,o=this.v3;return n.set(Ha(e,r.x,i.x,a.x,o.x),Ha(e,r.y,i.y,a.y,o.y),Ha(e,r.z,i.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ga=class extends Ca{constructor(e=new I,t=new I){super(),this.isLineCurve=!0,this.type=`LineCurve`,this.v1=e,this.v2=t}getPoint(e,t=new I){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new I){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ka=class extends Ca{constructor(e=new L,t=new L){super(),this.isLineCurve3=!0,this.type=`LineCurve3`,this.v1=e,this.v2=t}getPoint(e,t=new L){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new L){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},qa=class extends Ca{constructor(e=new I,t=new I,n=new I){super(),this.isQuadraticBezierCurve=!0,this.type=`QuadraticBezierCurve`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new I){let n=t,r=this.v0,i=this.v1,a=this.v2;return n.set(La(e,r.x,i.x,a.x),La(e,r.y,i.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ja=class extends Ca{constructor(e=new L,t=new L,n=new L){super(),this.isQuadraticBezierCurve3=!0,this.type=`QuadraticBezierCurve3`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new L){let n=t,r=this.v0,i=this.v1,a=this.v2;return n.set(La(e,r.x,i.x,a.x),La(e,r.y,i.y,a.y),La(e,r.z,i.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ya=class extends Ca{constructor(e=[]){super(),this.isSplineCurve=!0,this.type=`SplineCurve`,this.points=e}getPoint(e,t=new I){let n=t,r=this.points,i=(r.length-1)*e,a=Math.floor(i),o=i-a,s=r[a===0?a:a-1],c=r[a],l=r[a>r.length-2?r.length-1:a+1],u=r[a>r.length-3?r.length-1:a+2];return n.set(Na(o,s.x,c.x,l.x,u.x),Na(o,s.y,c.y,l.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new I().fromArray(n))}return this}},Xa=Object.freeze({__proto__:null,ArcCurve:Ta,CatmullRomCurve3:Ma,CubicBezierCurve:Ua,CubicBezierCurve3:Wa,EllipseCurve:wa,LineCurve:Ga,LineCurve3:Ka,QuadraticBezierCurve:qa,QuadraticBezierCurve3:Ja,SplineCurve:Ya}),Za=class extends Ca{constructor(){super(),this.type=`CurvePath`,this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?`LineCurve`:`LineCurve3`;this.curves.push(new Xa[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),r=this.getCurveLengths(),i=0;for(;i<r.length;){if(r[i]>=n){let e=r[i]-n,a=this.curves[i],o=a.getLength(),s=o===0?0:1-e/o;return a.getPointAt(s,t)}i++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let r=0,i=this.curves;r<i.length;r++){let a=i[r],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,s=a.getPoints(o);for(let e=0;e<s.length;e++){let r=s[e];n&&n.equals(r)||(t.push(r),n=r)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(n.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let n=this.curves[t];e.curves.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(new Xa[n.type]().fromJSON(n))}return this.cacheLengths=null,this}},Qa=class extends Za{constructor(e){super(),this.type=`Path`,this.currentPoint=new I,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Ga(this.currentPoint.clone(),new I(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){let i=new qa(this.currentPoint.clone(),new I(e,t),new I(n,r));return this.curves.push(i),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,i,a){let o=new Ua(this.currentPoint.clone(),new I(e,t),new I(n,r),new I(i,a));return this.curves.push(o),this.currentPoint.set(i,a),this}splineThru(e){let t=new Ya([this.currentPoint.clone()].concat(e));return this.curves.push(t),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,i,a){let o=this.currentPoint.x,s=this.currentPoint.y;return this.absarc(e+o,t+s,n,r,i,a),this}absarc(e,t,n,r,i,a){return this.absellipse(e,t,n,n,r,i,a),this}ellipse(e,t,n,r,i,a,o,s){let c=this.currentPoint.x,l=this.currentPoint.y;return this.absellipse(e+c,t+l,n,r,i,a,o,s),this}absellipse(e,t,n,r,i,a,o,s){let c=new wa(e,t,n,r,i,a,o,s);if(this.curves.length>0){let e=c.getPoint(0);e.equals(this.currentPoint)||this.lineTo(e.x,e.y)}this.curves.push(c);let l=c.getPoint(1);return this.currentPoint.copy(l),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},$a=class extends Qa{constructor(e){super(e),this.uuid=mt(),this.type=`Shape`,this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let n=this.holes[t];e.holes.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(new Qa().fromJSON(n))}return this}};function eo(e,t,n=2){let r=t&&t.length,i=r?t[0]*n:e.length,a=to(e,0,i,n,!0),o=[];if(!a||a.next===a.prev)return o;let s,c,l;if(r&&(a=co(e,t,a,n)),e.length>80*n){s=e[0],c=e[1];let t=s,r=c;for(let a=n;a<i;a+=n){let n=e[a],i=e[a+1];n<s&&(s=n),i<c&&(c=i),n>t&&(t=n),i>r&&(r=i)}l=Math.max(t-s,r-c),l=l===0?0:32767/l}return ro(a,o,n,s,c,l,0),o}function to(e,t,n,r,i){let a;if(i===No(e,t,n,r)>0)for(let i=t;i<n;i+=r)a=Ao(i/r|0,e[i],e[i+1],a);else for(let i=n-r;i>=t;i-=r)a=Ao(i/r|0,e[i],e[i+1],a);return a&&So(a,a.next)&&(jo(a),a=a.next),a}function no(e,t){if(!e)return e;t||=e;let n=e,r;do if(r=!1,!n.steiner&&(So(n,n.next)||xo(n.prev,n,n.next)===0)){if(jo(n),n=t=n.prev,n===n.next)break;r=!0}else n=n.next;while(r||n!==t);return t}function ro(e,t,n,r,i,a,o){if(!e)return;!o&&a&&mo(e,r,i,a);let s=e;for(;e.prev!==e.next;){let c=e.prev,l=e.next;if(a?ao(e,r,i,a):io(e))t.push(c.i,e.i,l.i),jo(e),e=l.next,s=l.next;else if(e=l,e===s){o?o===1?(e=oo(no(e),t),ro(e,t,n,r,i,a,2)):o===2&&so(e,t,n,r,i,a):ro(no(e),t,n,r,i,a,1);break}}}function io(e){let t=e.prev,n=e,r=e.next;if(xo(t,n,r)>=0)return!1;let i=t.x,a=n.x,o=r.x,s=t.y,c=n.y,l=r.y,u=Math.min(i,a,o),d=Math.min(s,c,l),f=Math.max(i,a,o),p=Math.max(s,c,l),m=r.next;for(;m!==t;){if(m.x>=u&&m.x<=f&&m.y>=d&&m.y<=p&&yo(i,s,a,c,o,l,m.x,m.y)&&xo(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function ao(e,t,n,r){let i=e.prev,a=e,o=e.next;if(xo(i,a,o)>=0)return!1;let s=i.x,c=a.x,l=o.x,u=i.y,d=a.y,f=o.y,p=Math.min(s,c,l),m=Math.min(u,d,f),h=Math.max(s,c,l),g=Math.max(u,d,f),_=go(p,m,t,n,r),v=go(h,g,t,n,r),y=e.prevZ,b=e.nextZ;for(;y&&y.z>=_&&b&&b.z<=v;){if(y.x>=p&&y.x<=h&&y.y>=m&&y.y<=g&&y!==i&&y!==o&&yo(s,u,c,d,l,f,y.x,y.y)&&xo(y.prev,y,y.next)>=0||(y=y.prevZ,b.x>=p&&b.x<=h&&b.y>=m&&b.y<=g&&b!==i&&b!==o&&yo(s,u,c,d,l,f,b.x,b.y)&&xo(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;y&&y.z>=_;){if(y.x>=p&&y.x<=h&&y.y>=m&&y.y<=g&&y!==i&&y!==o&&yo(s,u,c,d,l,f,y.x,y.y)&&xo(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;b&&b.z<=v;){if(b.x>=p&&b.x<=h&&b.y>=m&&b.y<=g&&b!==i&&b!==o&&yo(s,u,c,d,l,f,b.x,b.y)&&xo(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function oo(e,t){let n=e;do{let r=n.prev,i=n.next.next;!So(r,i)&&Co(r,n,n.next,i)&&Do(r,i)&&Do(i,r)&&(t.push(r.i,n.i,i.i),jo(n),jo(n.next),n=e=i),n=n.next}while(n!==e);return no(n)}function so(e,t,n,r,i,a){let o=e;do{let e=o.next.next;for(;e!==o.prev;){if(o.i!==e.i&&bo(o,e)){let s=ko(o,e);o=no(o,o.next),s=no(s,s.next),ro(o,t,n,r,i,a,0),ro(s,t,n,r,i,a,0);return}e=e.next}o=o.next}while(o!==e)}function co(e,t,n,r){let i=[];for(let n=0,a=t.length;n<a;n++){let o=to(e,t[n]*r,n<a-1?t[n+1]*r:e.length,r,!1);o===o.next&&(o.steiner=!0),i.push(_o(o))}i.sort(lo);for(let e=0;e<i.length;e++)n=uo(i[e],n);return n}function lo(e,t){let n=e.x-t.x;return n===0&&(n=e.y-t.y,n===0&&(n=(e.next.y-e.y)/(e.next.x-e.x)-(t.next.y-t.y)/(t.next.x-t.x))),n}function uo(e,t){let n=fo(e,t);if(!n)return t;let r=ko(n,e);return no(r,r.next),no(n,n.next)}function fo(e,t){let n=t,r=e.x,i=e.y,a=-1/0,o;if(So(e,n))return n;do{if(So(e,n.next))return n.next;if(i<=n.y&&i>=n.next.y&&n.next.y!==n.y){let e=n.x+(i-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(e<=r&&e>a&&(a=e,o=n.x<n.next.x?n:n.next,e===r))return o}n=n.next}while(n!==t);if(!o)return null;let s=o,c=o.x,l=o.y,u=1/0;n=o;do{if(r>=n.x&&n.x>=c&&r!==n.x&&vo(i<l?r:a,i,c,l,i<l?a:r,i,n.x,n.y)){let t=Math.abs(i-n.y)/(r-n.x);Do(n,e)&&(t<u||t===u&&(n.x>o.x||n.x===o.x&&po(o,n)))&&(o=n,u=t)}n=n.next}while(n!==s);return o}function po(e,t){return xo(e.prev,e,t.prev)<0&&xo(t.next,e,e.next)<0}function mo(e,t,n,r){let i=e;do i.z===0&&(i.z=go(i.x,i.y,t,n,r)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==e);i.prevZ.nextZ=null,i.prevZ=null,ho(i)}function ho(e){let t,n=1;do{let r=e,i;e=null;let a=null;for(t=0;r;){t++;let o=r,s=0;for(let e=0;e<n&&(s++,o=o.nextZ,o);e++);let c=n;for(;s>0||c>0&&o;)s!==0&&(c===0||!o||r.z<=o.z)?(i=r,r=r.nextZ,s--):(i=o,o=o.nextZ,c--),a?a.nextZ=i:e=i,i.prevZ=a,a=i;r=o}a.nextZ=null,n*=2}while(t>1);return e}function go(e,t,n,r,i){return e=(e-n)*i|0,t=(t-r)*i|0,e=(e|e<<8)&0xff00ff,e=(e|e<<4)&0xf0f0f0f,e=(e|e<<2)&858993459,e=(e|e<<1)&0x55555555,t=(t|t<<8)&0xff00ff,t=(t|t<<4)&0xf0f0f0f,t=(t|t<<2)&858993459,t=(t|t<<1)&0x55555555,e|t<<1}function _o(e){let t=e,n=e;do(t.x<n.x||t.x===n.x&&t.y<n.y)&&(n=t),t=t.next;while(t!==e);return n}function vo(e,t,n,r,i,a,o,s){return(i-o)*(t-s)>=(e-o)*(a-s)&&(e-o)*(r-s)>=(n-o)*(t-s)&&(n-o)*(a-s)>=(i-o)*(r-s)}function yo(e,t,n,r,i,a,o,s){return(e!==o||t!==s)&&vo(e,t,n,r,i,a,o,s)}function bo(e,t){return e.next.i!==t.i&&e.prev.i!==t.i&&!Eo(e,t)&&(Do(e,t)&&Do(t,e)&&Oo(e,t)&&(xo(e.prev,e,t.prev)||xo(e,t.prev,t))||So(e,t)&&xo(e.prev,e,e.next)>0&&xo(t.prev,t,t.next)>0)}function xo(e,t,n){return(t.y-e.y)*(n.x-t.x)-(t.x-e.x)*(n.y-t.y)}function So(e,t){return e.x===t.x&&e.y===t.y}function Co(e,t,n,r){let i=To(xo(e,t,n)),a=To(xo(e,t,r)),o=To(xo(n,r,e)),s=To(xo(n,r,t));return!!(i!==a&&o!==s||i===0&&wo(e,n,t)||a===0&&wo(e,r,t)||o===0&&wo(n,e,r)||s===0&&wo(n,t,r))}function wo(e,t,n){return t.x<=Math.max(e.x,n.x)&&t.x>=Math.min(e.x,n.x)&&t.y<=Math.max(e.y,n.y)&&t.y>=Math.min(e.y,n.y)}function To(e){return e>0?1:e<0?-1:0}function Eo(e,t){let n=e;do{if(n.i!==e.i&&n.next.i!==e.i&&n.i!==t.i&&n.next.i!==t.i&&Co(n,n.next,e,t))return!0;n=n.next}while(n!==e);return!1}function Do(e,t){return xo(e.prev,e,e.next)<0?xo(e,t,e.next)>=0&&xo(e,e.prev,t)>=0:xo(e,t,e.prev)<0||xo(e,e.next,t)<0}function Oo(e,t){let n=e,r=!1,i=(e.x+t.x)/2,a=(e.y+t.y)/2;do n.y>a!=n.next.y>a&&n.next.y!==n.y&&i<(n.next.x-n.x)*(a-n.y)/(n.next.y-n.y)+n.x&&(r=!r),n=n.next;while(n!==e);return r}function ko(e,t){let n=Mo(e.i,e.x,e.y),r=Mo(t.i,t.x,t.y),i=e.next,a=t.prev;return e.next=t,t.prev=e,n.next=i,i.prev=n,r.next=n,n.prev=r,a.next=r,r.prev=a,r}function Ao(e,t,n,r){let i=Mo(e,t,n);return r?(i.next=r.next,i.prev=r,r.next.prev=i,r.next=i):(i.prev=i,i.next=i),i}function jo(e){e.next.prev=e.prev,e.prev.next=e.next,e.prevZ&&(e.prevZ.nextZ=e.nextZ),e.nextZ&&(e.nextZ.prevZ=e.prevZ)}function Mo(e,t,n){return{i:e,x:t,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function No(e,t,n,r){let i=0;for(let a=t,o=n-r;a<n;a+=r)i+=(e[o]-e[a])*(e[a+1]+e[o+1]),o=a;return i}var Po=class{static triangulate(e,t,n=2){return eo(e,t,n)}},Fo=class e{static area(e){let t=e.length,n=0;for(let r=t-1,i=0;i<t;r=i++)n+=e[r].x*e[i].y-e[i].x*e[r].y;return n*.5}static isClockWise(t){return e.area(t)<0}static triangulateShape(e,t){let n=[],r=[],i=[];Io(e),Lo(n,e);let a=e.length;t.forEach(Io);for(let e=0;e<t.length;e++)r.push(a),a+=t[e].length,Lo(n,t[e]);let o=Po.triangulate(n,r);for(let e=0;e<o.length;e+=3)i.push(o.slice(e,e+3));return i}};function Io(e){let t=e.length;t>2&&e[t-1].equals(e[0])&&e.pop()}function Lo(e,t){for(let n=0;n<t.length;n++)e.push(t[n].x),e.push(t[n].y)}var Ro=class e extends Rr{constructor(e=new $a([new I(.5,.5),new I(-.5,.5),new I(-.5,-.5),new I(.5,-.5)]),t={}){super(),this.type=`ExtrudeGeometry`,this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,r=[],i=[];for(let t=0,n=e.length;t<n;t++)a(e[t]);this.setAttribute(`position`,new B(r,3)),this.setAttribute(`uv`,new B(i,2)),this.computeVertexNormals();function a(e){let a=[],o=t.curveSegments===void 0?12:t.curveSegments,s=t.steps===void 0?1:t.steps,c=t.depth===void 0?1:t.depth,l=t.bevelEnabled===void 0||t.bevelEnabled,u=t.bevelThickness===void 0?.2:t.bevelThickness,d=t.bevelSize===void 0?u-.1:t.bevelSize,f=t.bevelOffset===void 0?0:t.bevelOffset,p=t.bevelSegments===void 0?3:t.bevelSegments,m=t.extrudePath,h=t.UVGenerator===void 0?zo:t.UVGenerator,g,_=!1,v,y,b,x;if(m){g=m.getSpacedPoints(s),_=!0,l=!1;let e=m.isCatmullRomCurve3?m.closed:!1;v=m.computeFrenetFrames(s,e),y=new L,b=new L,x=new L}l||(p=0,u=0,d=0,f=0);let S=e.extractPoints(o),C=S.shape,w=S.holes;if(!Fo.isClockWise(C)){C=C.reverse();for(let e=0,t=w.length;e<t;e++){let t=w[e];Fo.isClockWise(t)&&(w[e]=t.reverse())}}function T(e){let t=e[0];for(let n=1;n<=e.length;n++){let r=n%e.length,i=e[r],a=i.x-t.x,o=i.y-t.y,s=a*a+o*o,c=Math.max(Math.abs(i.x),Math.abs(i.y),Math.abs(t.x),Math.abs(t.y));s<=10000000000000001e-36*c*c?(e.splice(r,1),n--):t=i}}T(C),w.forEach(T);let E=w.length,D=C;for(let e=0;e<E;e++){let t=w[e];C=C.concat(t)}function O(e,t,n){return t||at(`ExtrudeGeometry: vec does not exist`),e.clone().addScaledVector(t,n)}let k=C.length;function A(e,t,n){let r,i,a,o=e.x-t.x,s=e.y-t.y,c=n.x-e.x,l=n.y-e.y,u=o*o+s*s,d=o*l-s*c;if(Math.abs(d)>2**-52){let d=Math.sqrt(u),f=Math.sqrt(c*c+l*l),p=t.x-s/d,m=t.y+o/d,h=n.x-l/f,g=n.y+c/f,_=((h-p)*l-(g-m)*c)/(o*l-s*c);r=p+o*_-e.x,i=m+s*_-e.y;let v=r*r+i*i;if(v<=2)return new I(r,i);a=Math.sqrt(v/2)}else{let e=!1;o>2**-52?c>2**-52&&(e=!0):o<-(2**-52)?c<-(2**-52)&&(e=!0):Math.sign(s)===Math.sign(l)&&(e=!0),e?(r=-s,i=o,a=Math.sqrt(u)):(r=o,i=s,a=Math.sqrt(u/2))}return new I(r/a,i/a)}let ee=[];for(let e=0,t=D.length,n=t-1,r=e+1;e<t;e++,n++,r++)n===t&&(n=0),r===t&&(r=0),ee[e]=A(D[e],D[n],D[r]);let te=[],ne,j=ee.concat();for(let e=0,t=E;e<t;e++){let t=w[e];ne=[];for(let e=0,n=t.length,r=n-1,i=e+1;e<n;e++,r++,i++)r===n&&(r=0),i===n&&(i=0),ne[e]=A(t[e],t[r],t[i]);te.push(ne),j=j.concat(ne)}let re;if(p===0)re=Fo.triangulateShape(D,w);else{let e=[],t=[];for(let n=0;n<p;n++){let r=n/p,i=u*Math.cos(r*Math.PI/2),a=d*Math.sin(r*Math.PI/2)+f;for(let t=0,n=D.length;t<n;t++){let n=O(D[t],ee[t],a);ce(n.x,n.y,-i),r===0&&e.push(n)}for(let e=0,n=E;e<n;e++){let n=w[e];ne=te[e];let o=[];for(let e=0,t=n.length;e<t;e++){let t=O(n[e],ne[e],a);ce(t.x,t.y,-i),r===0&&o.push(t)}r===0&&t.push(o)}}re=Fo.triangulateShape(e,t)}let M=re.length,ie=d+f;for(let e=0;e<k;e++){let t=l?O(C[e],j[e],ie):C[e];_?(b.copy(v.normals[0]).multiplyScalar(t.x),y.copy(v.binormals[0]).multiplyScalar(t.y),x.copy(g[0]).add(b).add(y),ce(x.x,x.y,x.z)):ce(t.x,t.y,0)}for(let e=1;e<=s;e++)for(let t=0;t<k;t++){let n=l?O(C[t],j[t],ie):C[t];_?(b.copy(v.normals[e]).multiplyScalar(n.x),y.copy(v.binormals[e]).multiplyScalar(n.y),x.copy(g[e]).add(b).add(y),ce(x.x,x.y,x.z)):ce(n.x,n.y,c/s*e)}for(let e=p-1;e>=0;e--){let t=e/p,n=u*Math.cos(t*Math.PI/2),r=d*Math.sin(t*Math.PI/2)+f;for(let e=0,t=D.length;e<t;e++){let t=O(D[e],ee[e],r);ce(t.x,t.y,c+n)}for(let e=0,t=w.length;e<t;e++){let t=w[e];ne=te[e];for(let e=0,i=t.length;e<i;e++){let i=O(t[e],ne[e],r);_?ce(i.x,i.y+g[s-1].y,g[s-1].x+n):ce(i.x,i.y,c+n)}}}ae(),oe();function ae(){let e=r.length/3;if(l){let e=0,t=k*e;for(let e=0;e<M;e++){let n=re[e];le(n[2]+t,n[1]+t,n[0]+t)}e=s+p*2,t=k*e;for(let e=0;e<M;e++){let n=re[e];le(n[0]+t,n[1]+t,n[2]+t)}}else{for(let e=0;e<M;e++){let t=re[e];le(t[2],t[1],t[0])}for(let e=0;e<M;e++){let t=re[e];le(t[0]+k*s,t[1]+k*s,t[2]+k*s)}}n.addGroup(e,r.length/3-e,0)}function oe(){let e=r.length/3,t=0;se(D,t),t+=D.length;for(let e=0,n=w.length;e<n;e++){let n=w[e];se(n,t),t+=n.length}n.addGroup(e,r.length/3-e,1)}function se(e,t){let n=e.length;for(;--n>=0;){let r=n,i=n-1;i<0&&(i=e.length-1);for(let e=0,n=s+p*2;e<n;e++){let n=k*e,a=k*(e+1);ue(t+r+n,t+i+n,t+i+a,t+r+a)}}}function ce(e,t,n){a.push(e),a.push(t),a.push(n)}function le(e,t,i){N(e),N(t),N(i);let a=r.length/3,o=h.generateTopUV(n,r,a-3,a-2,a-1);de(o[0]),de(o[1]),de(o[2])}function ue(e,t,i,a){N(e),N(t),N(a),N(t),N(i),N(a);let o=r.length/3,s=h.generateSideWallUV(n,r,o-6,o-3,o-2,o-1);de(s[0]),de(s[1]),de(s[3]),de(s[1]),de(s[2]),de(s[3])}function N(e){r.push(a[e*3+0]),r.push(a[e*3+1]),r.push(a[e*3+2])}function de(e){i.push(e.x),i.push(e.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return Bo(this.parameters.shapes,this.parameters.options,e)}static fromJSON(t,n){let r=[];for(let e=0,i=t.shapes.length;e<i;e++){let i=n[t.shapes[e]];r.push(i)}let i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new Xa[i.type]().fromJSON(i)),new e(r,t.options)}},zo={generateTopUV:function(e,t,n,r,i){let a=t[n*3],o=t[n*3+1],s=t[r*3],c=t[r*3+1],l=t[i*3],u=t[i*3+1];return[new I(a,o),new I(s,c),new I(l,u)]},generateSideWallUV:function(e,t,n,r,i,a){let o=t[n*3],s=t[n*3+1],c=t[n*3+2],l=t[r*3],u=t[r*3+1],d=t[r*3+2],f=t[i*3],p=t[i*3+1],m=t[i*3+2],h=t[a*3],g=t[a*3+1],_=t[a*3+2];return Math.abs(s-u)<Math.abs(o-l)?[new I(o,1-c),new I(l,1-d),new I(f,1-m),new I(h,1-_)]:[new I(s,1-c),new I(u,1-d),new I(p,1-m),new I(g,1-_)]}};function Bo(e,t,n){if(n.shapes=[],Array.isArray(e))for(let t=0,r=e.length;t<r;t++){let r=e[t];n.shapes.push(r.uuid)}else n.shapes.push(e.uuid);return n.options=Object.assign({},t),t.extrudePath!==void 0&&(n.options.extrudePath=t.extrudePath.toJSON()),n}var Vo=class e extends Sa{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1];super(r,[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type=`IcosahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},Ho=class e extends Rr{constructor(e=[new I(0,-.5),new I(.5,0),new I(0,.5)],t=12,n=0,r=Math.PI*2){super(),this.type=`LatheGeometry`,this.parameters={points:e,segments:t,phiStart:n,phiLength:r},t=Math.floor(t),r=ht(r,0,Math.PI*2);let i=[],a=[],o=[],s=[],c=[],l=1/t,u=new L,d=new I,f=new L,p=new L,m=new L,h=0,g=0;for(let t=0;t<=e.length-1;t++)switch(t){case 0:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=+g,f.y=-h,f.z=g*0,m.copy(f),f.normalize(),s.push(f.x,f.y,f.z);break;case e.length-1:m.normalize(),s.push(m.x,m.y,m.z);break;default:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=+g,f.y=-h,f.z=g*0,p.copy(f),f.x+=m.x,f.y+=m.y,f.z+=m.z,f.normalize(),s.push(f.x,f.y,f.z),m.copy(p)}for(let i=0;i<=t;i++){let f=n+i*l*r,p=Math.sin(f),m=Math.cos(f);for(let n=0;n<=e.length-1;n++){u.x=e[n].x*p,u.y=e[n].y,u.z=e[n].x*m,a.push(u.x,u.y,u.z),d.x=i/t,d.y=n/(e.length-1),o.push(d.x,d.y);let r=s[3*n+0]*p,l=s[3*n+1],f=s[3*n+0]*m;c.push(r,l,f)}}for(let n=0;n<t;n++)for(let t=0;t<e.length-1;t++){let r=t+n*e.length,a=r,o=r+e.length,s=r+e.length+1,c=r+1;i.push(a,o,c),i.push(s,c,o)}this.setIndex(i),this.setAttribute(`position`,new B(a,3)),this.setAttribute(`uv`,new B(o,2)),this.setAttribute(`normal`,new B(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.points,t.segments,t.phiStart,t.phiLength)}},Uo=class e extends Sa{constructor(e=1,t=0){super([1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2],e,t),this.type=`OctahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},Wo=class e extends Rr{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new B(p,3)),this.setAttribute(`normal`,new B(m,3)),this.setAttribute(`uv`,new B(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},Go=class e extends Rr{constructor(e=.5,t=1,n=32,r=1,i=0,a=Math.PI*2){super(),this.type=`RingGeometry`,this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:r,thetaStart:i,thetaLength:a},n=Math.max(3,n),r=Math.max(1,r);let o=[],s=[],c=[],l=[],u=e,d=(t-e)/r,f=new L,p=new I;for(let e=0;e<=r;e++){for(let e=0;e<=n;e++){let r=i+e/n*a;f.x=u*Math.cos(r),f.y=u*Math.sin(r),s.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/t+1)/2,p.y=(f.y/t+1)/2,l.push(p.x,p.y)}u+=d}for(let e=0;e<r;e++){let t=e*(n+1);for(let e=0;e<n;e++){let r=e+t,i=r,a=r+n+1,s=r+n+2,c=r+1;o.push(i,a,c),o.push(a,s,c)}}this.setIndex(o),this.setAttribute(`position`,new B(s,3)),this.setAttribute(`normal`,new B(c,3)),this.setAttribute(`uv`,new B(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},Ko=class e extends Rr{constructor(e=new $a([new I(0,.5),new I(-.5,-.5),new I(.5,-.5)]),t=12){super(),this.type=`ShapeGeometry`,this.parameters={shapes:e,curveSegments:t};let n=[],r=[],i=[],a=[],o=0,s=0;if(Array.isArray(e)===!1)c(e);else for(let t=0;t<e.length;t++)c(e[t]),this.addGroup(o,s,t),o+=s,s=0;this.setIndex(n),this.setAttribute(`position`,new B(r,3)),this.setAttribute(`normal`,new B(i,3)),this.setAttribute(`uv`,new B(a,2));function c(e){let o=r.length/3,c=e.extractPoints(t),l=c.shape,u=c.holes;Fo.isClockWise(l)===!1&&(l=l.reverse());for(let e=0,t=u.length;e<t;e++){let t=u[e];Fo.isClockWise(t)===!0&&(u[e]=t.reverse())}let d=Fo.triangulateShape(l,u);for(let e=0,t=u.length;e<t;e++){let t=u[e];l=l.concat(t)}for(let e=0,t=l.length;e<t;e++){let t=l[e];r.push(t.x,t.y,0),i.push(0,0,1),a.push(t.x,t.y)}for(let e=0,t=d.length;e<t;e++){let t=d[e],r=t[0]+o,i=t[1]+o,a=t[2]+o;n.push(r,i,a),s+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return qo(this.parameters.shapes,e)}static fromJSON(t,n){let r=[];for(let e=0,i=t.shapes.length;e<i;e++){let i=n[t.shapes[e]];r.push(i)}return new e(r,t.curveSegments)}};function qo(e,t){if(t.shapes=[],Array.isArray(e))for(let n=0,r=e.length;n<r;n++){let r=e[n];t.shapes.push(r.uuid)}else t.shapes.push(e.uuid);return t}var Jo=class e extends Rr{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new L,d=new L,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new B(p,3)),this.setAttribute(`normal`,new B(m,3)),this.setAttribute(`uv`,new B(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},Yo=class e extends Rr{constructor(e=1,t=.4,n=12,r=48,i=Math.PI*2,a=0,o=Math.PI*2){super(),this.type=`TorusGeometry`,this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:i,thetaStart:a,thetaLength:o},n=Math.floor(n),r=Math.floor(r);let s=[],c=[],l=[],u=[],d=new L,f=new L,p=new L;for(let s=0;s<=n;s++){let m=a+s/n*o;for(let a=0;a<=r;a++){let o=a/r*i;f.x=(e+t*Math.cos(m))*Math.cos(o),f.y=(e+t*Math.cos(m))*Math.sin(o),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),d.x=e*Math.cos(o),d.y=e*Math.sin(o),p.subVectors(f,d).normalize(),l.push(p.x,p.y,p.z),u.push(a/r),u.push(s/n)}}for(let e=1;e<=n;e++)for(let t=1;t<=r;t++){let n=(r+1)*e+t-1,i=(r+1)*(e-1)+t-1,a=(r+1)*(e-1)+t,o=(r+1)*e+t;s.push(n,i,o),s.push(i,a,o)}this.setIndex(s),this.setAttribute(`position`,new B(c,3)),this.setAttribute(`normal`,new B(l,3)),this.setAttribute(`uv`,new B(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}},Xo=class e extends Rr{constructor(e=new Ja(new L(-1,-1,0),new L(-1,1,0),new L(1,1,0)),t=64,n=1,r=8,i=!1){super(),this.type=`TubeGeometry`,this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:r,closed:i};let a=e.computeFrenetFrames(t,i);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new L,s=new L,c=new I,l=new L,u=[],d=[],f=[],p=[];m(),this.setIndex(p),this.setAttribute(`position`,new B(u,3)),this.setAttribute(`normal`,new B(d,3)),this.setAttribute(`uv`,new B(f,2));function m(){for(let e=0;e<t;e++)h(e);h(i===!1?t:0),_(),g()}function h(i){l=e.getPointAt(i/t,l);let c=a.normals[i],f=a.binormals[i];for(let e=0;e<=r;e++){let t=e/r*Math.PI*2,i=Math.sin(t),a=-Math.cos(t);s.x=a*c.x+i*f.x,s.y=a*c.y+i*f.y,s.z=a*c.z+i*f.z,s.normalize(),d.push(s.x,s.y,s.z),o.x=l.x+n*s.x,o.y=l.y+n*s.y,o.z=l.z+n*s.z,u.push(o.x,o.y,o.z)}}function g(){for(let e=1;e<=t;e++)for(let t=1;t<=r;t++){let n=(r+1)*(e-1)+(t-1),i=(r+1)*e+(t-1),a=(r+1)*e+t,o=(r+1)*(e-1)+t;p.push(n,i,o),p.push(i,a,o)}}function _(){for(let e=0;e<=t;e++)for(let n=0;n<=r;n++)c.x=e/t,c.y=n/r,f.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(t){return new e(new Xa[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function Zo(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if($o(i))i.isRenderTargetTexture?(it(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if($o(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function Qo(e){let t={};for(let n=0;n<e.length;n++){let r=Zo(e[n]);for(let e in r)t[e]=r[e]}return t}function $o(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function es(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function ts(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Kt.workingColorSpace}var ns={clone:Zo,merge:Qo},rs=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,is=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,as=class extends Jr{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=rs,this.fragmentShader=is,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Zo(e.uniforms),this.uniformsGroups=es(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new z().setHex(r.value);break;case`v2`:this.uniforms[n].value=new I().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new L().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new rn().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new Vt().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new ln().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},os=class extends as{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},ss=class extends Jr{constructor(e){super(),this.isMeshToonMaterial=!0,this.defines={TOON:``},this.type=`MeshToonMaterial`,this.color=new z(0xffffff),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new z(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new I(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.gradientMap=e.gradientMap,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},cs=class extends Jr{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type=`MeshLambertMaterial`,this.color=new z(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new z(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new I(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new yn,this.combine=0,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},ls=class extends Jr{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=He,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},us=class extends Jr{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function ds(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function fs(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var ps=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],i=t[n-1],i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},ms=class extends ps{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ze,endingEnd:ze}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case Be:i=e,o=2*t-n;break;case Ve:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case Be:a=e,s=2*n-t;break;case Ve:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},hs=class extends ps{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},gs=class extends ps{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},_s=class extends ps{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=bs(n,t,g,y,r);i[p]=vs(x,o,_,b,m)}return i}};function vs(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function ys(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function bs(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=vs(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=ys(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var xs=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=ds(t,this.TimeBufferType),this.values=ds(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:ds(e.times,Array),values:ds(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),fs(e.settings)&&(n.settings={inTangents:ds(e.settings.inTangents,Array),outTangents:ds(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new gs(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new hs(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new ms(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new _s(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Ie:t=this.InterpolantFactoryMethodDiscrete;break;case Le:t=this.InterpolantFactoryMethodLinear;break;case Re:t=this.InterpolantFactoryMethodSmooth;break;case F:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return it(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ie;case this.InterpolantFactoryMethodLinear:return Le;case this.InterpolantFactoryMethodSmooth:return Re;case this.InterpolantFactoryMethodBezier:return F}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;fs(this.settings)&&(Ss(this.settings.inTangents,e),Ss(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;fs(this.settings)&&(Cs(this.settings.inTangents,e),Cs(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(at(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(at(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){at(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){at(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&Qe(r))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){at(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===Re,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,fs(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function Ss(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function Cs(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}xs.prototype.ValueTypeName=``,xs.prototype.TimeBufferType=Float32Array,xs.prototype.ValueBufferType=Float32Array,xs.prototype.DefaultInterpolation=Le;var ws=class extends xs{constructor(e,t,n){super(e,t,n)}};ws.prototype.ValueTypeName=`bool`,ws.prototype.ValueBufferType=Array,ws.prototype.DefaultInterpolation=Ie,ws.prototype.InterpolantFactoryMethodLinear=void 0,ws.prototype.InterpolantFactoryMethodSmooth=void 0;var Ts=class extends xs{constructor(e,t,n,r){super(e,t,n,r)}};Ts.prototype.ValueTypeName=`color`;var Es=class extends xs{constructor(e,t,n,r){super(e,t,n,r)}};Es.prototype.ValueTypeName=`number`;var Ds=class extends ps{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)Rt.slerpFlat(i,0,a,c-o,a,c,s);return i}},Os=class extends xs{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new Ds(this.times,this.values,this.getValueSize(),e)}};Os.prototype.ValueTypeName=`quaternion`,Os.prototype.InterpolantFactoryMethodSmooth=void 0;var ks=class extends xs{constructor(e,t,n){super(e,t,n)}};ks.prototype.ValueTypeName=`string`,ks.prototype.ValueBufferType=Array,ks.prototype.DefaultInterpolation=Ie,ks.prototype.InterpolantFactoryMethodLinear=void 0,ks.prototype.InterpolantFactoryMethodSmooth=void 0;var As=class extends xs{constructor(e,t,n,r){super(e,t,n,r)}};As.prototype.ValueTypeName=`vector`;var js=class extends In{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new z(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Ms=class extends js{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type=`HemisphereLight`,this.position.copy(In.DEFAULT_UP),this.updateMatrix(),this.groundColor=new z(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Ns=new ln,Ps=new L,Fs=new L,Is=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new I(512,512),this.mapType=f,this.map=null,this.mapPass=null,this.matrix=new ln,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ui,this._frameExtents=new I(1,1),this._viewportCount=1,this._viewports=[new rn(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Ps.setFromMatrixPosition(e.matrixWorld),t.position.copy(Ps),Fs.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Fs),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){Ns.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Ns,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(Ns)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Ls=new L,Rs=new Rt,zs=new L,Bs=class extends In{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new ln,this.projectionMatrix=new ln,this.projectionMatrixInverse=new ln,this.coordinateSystem=Xe,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Ls,Rs,zs),zs.x===1&&zs.y===1&&zs.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ls,Rs,zs.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(Ls,Rs,zs),zs.x===1&&zs.y===1&&zs.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ls,Rs,zs.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Vs=new L,Hs=new I,Us=new I,Ws=class extends Bs{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=pt*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(ft*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return pt*2*Math.atan(Math.tan(ft*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Vs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Vs.x,Vs.y).multiplyScalar(-e/Vs.z),Vs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Vs.x,Vs.y).multiplyScalar(-e/Vs.z)}getViewSize(e,t){return this.getViewBounds(e,Hs,Us),t.subVectors(Us,Hs)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(ft*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Gs=class extends Bs{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Ks=class extends Is{constructor(){super(new Gs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},qs=class extends js{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(In.DEFAULT_UP),this.updateMatrix(),this.target=new In,this.shadow=new Ks}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},Js=-90,Ys=1,Xs=class extends In{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Ws(Js,Ys,e,t);r.layers=this.layers,this.add(r);let i=new Ws(Js,Ys,e,t);i.layers=this.layers,this.add(i);let a=new Ws(Js,Ys,e,t);a.layers=this.layers,this.add(a);let o=new Ws(Js,Ys,e,t);o.layers=this.layers,this.add(o);let s=new Ws(Js,Ys,e,t);s.layers=this.layers,this.add(s);let c=new Ws(Js,Ys,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Zs=class extends Ws{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},Qs=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=$s.bind(this),e.addEventListener(`visibilitychange`,this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener(`visibilitychange`,this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e===void 0?performance.now():e)-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function $s(){this._document.hidden===!1&&this.reset()}var ec=`\\[\\]\\.:\\/`,tc=RegExp(`[\\[\\]\\.:\\/]`,`g`),nc=`[^\\[\\]\\.:\\/]`,rc=`[^`+ec.replace(`\\.`,``)+`]`,ic=`((?:WC+[\\/:])*)`.replace(`WC`,nc),ac=`(WCOD+)?`.replace(`WCOD`,rc),oc=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,nc),sc=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,nc),cc=RegExp(`^`+ic+ac+oc+sc+`$`),lc=[`material`,`materials`,`bones`,`map`],uc=class{constructor(e,t,n){let r=n||dc.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},dc=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(tc,``)}static parseTrackName(e){let t=cc.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);lc.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){it(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){at(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){at(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){at(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){at(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){at(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){at(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){at(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){at(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){at(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){at(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};dc.Composite=uc,dc.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},dc.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},dc.prototype.GetterByBindingType=[dc.prototype._getValue_direct,dc.prototype._getValue_array,dc.prototype._getValue_arrayElement,dc.prototype._getValue_toArray],dc.prototype.SetterByBindingTypeAndVersioning=[[dc.prototype._setValue_direct,dc.prototype._setValue_direct_setNeedsUpdate,dc.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[dc.prototype._setValue_array,dc.prototype._setValue_array_setNeedsUpdate,dc.prototype._setValue_array_setMatrixWorldNeedsUpdate],[dc.prototype._setValue_arrayElement,dc.prototype._setValue_arrayElement_setNeedsUpdate,dc.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[dc.prototype._setValue_fromArray,dc.prototype._setValue_fromArray_setNeedsUpdate,dc.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var fc=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1,it(`Clock: This module has been deprecated. Please use THREE.Timer instead.`)}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=performance.now();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}};(class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}});function pc(e,t,n,r){let i=mc(r);switch(n){case T:return e*t;case A:case ee:return e*t/i.components*i.byteLength;case te:case ne:return e*t*2/i.components*i.byteLength;case E:return e*t*3/i.components*i.byteLength;case D:case j:return e*t*4/i.components*i.byteLength;case re:case M:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case ie:case ae:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case se:case le:return Math.max(e,16)*Math.max(t,8)/4;case oe:case ce:return Math.max(e,8)*Math.max(t,8)/2;case ue:case N:case fe:case pe:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case de:case me:case he:case ge:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case _e:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case ve:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case ye:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case be:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case xe:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case Se:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case Ce:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case we:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case Te:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case Ee:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case De:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case Oe:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case ke:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case Ae:case je:case Me:return Math.ceil(e/4)*Math.ceil(t/4)*16;case Ne:case Pe:return Math.ceil(e/4)*Math.ceil(t/4)*8;case Fe:case P:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function mc(e){switch(e){case f:case p:return{byteLength:1,components:1};case h:case m:case y:return{byteLength:2,components:1};case b:case x:return{byteLength:2,components:4};case _:case g:case v:return{byteLength:4,components:1};case C:case w:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`187`}})),typeof window<`u`&&(window.__THREE__?it(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`187`);function hc(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function gc(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer();e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback();let s;if(r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=t.isFloat16BufferAttribute?e.HALF_FLOAT:e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let i=n.array,a=n.updateRanges;if(e.bindBuffer(r,t),a.length===0)e.bufferSubData(r,0,i);else{a.sort((e,t)=>e.start-t.start);let t=0;for(let e=1;e<a.length;e++){let n=a[t],r=a[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,a[t]=r)}a.length=t+1;for(let t=0,n=a.length;t<n;t++){let n=a[t];e.bufferSubData(r,n.start*i.BYTES_PER_ELEMENT,i,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}function i(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)}function a(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))}function o(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}return{get:i,remove:a,update:o}}var _c={alphahash_fragment:`#ifdef USE_ALPHAHASH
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
}`},H={common:{diffuse:{value:new z(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new Vt},alphaMap:{value:null},alphaMapTransform:{value:new Vt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Vt}},envmap:{envMap:{value:null},envMapRotation:{value:new Vt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Vt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Vt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Vt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Vt},normalScale:{value:new I(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Vt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Vt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Vt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Vt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new z(0xffffff)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new z(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Vt},alphaTest:{value:0},uvTransform:{value:new Vt}},sprite:{diffuse:{value:new z(0xffffff)},opacity:{value:1},center:{value:new I(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Vt},alphaMap:{value:null},alphaMapTransform:{value:new Vt},alphaTest:{value:0}}},vc={basic:{uniforms:Qo([H.common,H.specularmap,H.envmap,H.aomap,H.lightmap,H.fog]),vertexShader:_c.meshbasic_vert,fragmentShader:_c.meshbasic_frag},lambert:{uniforms:Qo([H.common,H.specularmap,H.envmap,H.aomap,H.lightmap,H.emissivemap,H.bumpmap,H.normalmap,H.displacementmap,H.fog,H.lights,{emissive:{value:new z(0)},envMapIntensity:{value:1}}]),vertexShader:_c.meshlambert_vert,fragmentShader:_c.meshlambert_frag},phong:{uniforms:Qo([H.common,H.specularmap,H.envmap,H.aomap,H.lightmap,H.emissivemap,H.bumpmap,H.normalmap,H.displacementmap,H.fog,H.lights,{emissive:{value:new z(0)},specular:{value:new z(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:_c.meshphong_vert,fragmentShader:_c.meshphong_frag},standard:{uniforms:Qo([H.common,H.envmap,H.aomap,H.lightmap,H.emissivemap,H.bumpmap,H.normalmap,H.displacementmap,H.roughnessmap,H.metalnessmap,H.fog,H.lights,{emissive:{value:new z(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:_c.meshphysical_vert,fragmentShader:_c.meshphysical_frag},toon:{uniforms:Qo([H.common,H.aomap,H.lightmap,H.emissivemap,H.bumpmap,H.normalmap,H.displacementmap,H.gradientmap,H.fog,H.lights,{emissive:{value:new z(0)}}]),vertexShader:_c.meshtoon_vert,fragmentShader:_c.meshtoon_frag},matcap:{uniforms:Qo([H.common,H.bumpmap,H.normalmap,H.displacementmap,H.fog,{matcap:{value:null}}]),vertexShader:_c.meshmatcap_vert,fragmentShader:_c.meshmatcap_frag},points:{uniforms:Qo([H.points,H.fog]),vertexShader:_c.points_vert,fragmentShader:_c.points_frag},dashed:{uniforms:Qo([H.common,H.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:_c.linedashed_vert,fragmentShader:_c.linedashed_frag},depth:{uniforms:Qo([H.common,H.displacementmap]),vertexShader:_c.depth_vert,fragmentShader:_c.depth_frag},normal:{uniforms:Qo([H.common,H.bumpmap,H.normalmap,H.displacementmap,{opacity:{value:1}}]),vertexShader:_c.meshnormal_vert,fragmentShader:_c.meshnormal_frag},sprite:{uniforms:Qo([H.sprite,H.fog]),vertexShader:_c.sprite_vert,fragmentShader:_c.sprite_frag},background:{uniforms:{uvTransform:{value:new Vt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:_c.background_vert,fragmentShader:_c.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Vt}},vertexShader:_c.backgroundCube_vert,fragmentShader:_c.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:_c.cube_vert,fragmentShader:_c.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:_c.equirect_vert,fragmentShader:_c.equirect_frag},distance:{uniforms:Qo([H.common,H.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:_c.distance_vert,fragmentShader:_c.distance_frag},shadow:{uniforms:Qo([H.lights,H.fog,{color:{value:new z(0)},opacity:{value:1}}]),vertexShader:_c.shadow_vert,fragmentShader:_c.shadow_frag}};vc.physical={uniforms:Qo([vc.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Vt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Vt},clearcoatNormalScale:{value:new I(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Vt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Vt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Vt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Vt},sheen:{value:0},sheenColor:{value:new z(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Vt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Vt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Vt},transmissionSamplerSize:{value:new I},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Vt},attenuationDistance:{value:0},attenuationColor:{value:new z(0)},specularColor:{value:new z(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Vt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Vt},anisotropyVector:{value:new I},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Vt}}]),vertexShader:_c.meshphysical_vert,fragmentShader:_c.meshphysical_frag};var yc={r:0,b:0,g:0},bc=new ln,xc=new Vt;xc.set(-1,0,0,0,1,0,0,0,1);function Sc(e,t,n,r,i,a){let o=new z(0),s=i===!0?0:1,c,l,u=null,d=0,f=null;function p(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=e.backgroundBlurriness>0;n=t.get(n,r)}return n}function m(t){let r=!1,i=p(t);i===null?g(o,s):i&&i.isColor&&(g(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function h(t,n){let i=p(n);i&&i.isCubeTexture?(l===void 0&&(l=new V(new _a(1,1,1),new as({name:`BackgroundCubeMaterial`,uniforms:Zo(vc.backgroundCube.uniforms),vertexShader:vc.backgroundCube.vertexShader,fragmentShader:vc.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(bc.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(xc),l.material.toneMapped=Kt.getTransfer(i.colorSpace)!==Ke,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new V(new Wo(2,2),new as({name:`BackgroundMaterial`,uniforms:Zo(vc.background.uniforms),vertexShader:vc.background.vertexShader,fragmentShader:vc.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=Kt.getTransfer(i.colorSpace)!==Ke,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))}function g(t,r){t.getRGB(yc,ts(e)),n.buffers.color.setClear(yc.r,yc.g,yc.b,r,a)}function _(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,g(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,g(o,s)},render:m,addToRenderList:h,dispose:_}}function Cc(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=f(null),a=i,o=!1;function s(n,r,i,s,c){let u=!1,f=d(n,s,i,r);a!==f&&(a=f,l(a.object)),u=p(n,s,i,c),u&&m(n,s,i,c),c!==null&&t.update(c,e.ELEMENT_ARRAY_BUFFER),(u||o)&&(o=!1,b(n,r,i,s),c!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(c).buffer))}function c(){return e.createVertexArray()}function l(t){return e.bindVertexArray(t)}function u(t){return e.deleteVertexArray(t)}function d(e,t,n,i){let a=i.wireframe===!0,o=r[t.id];o===void 0&&(o={},r[t.id]=o);let s=e.isInstancedMesh===!0?e.id:0,l=o[s];l===void 0&&(l={},o[s]=l);let u=l[n.id];u===void 0&&(u={},l[n.id]=u);let d=u[a];return d===void 0&&(d=f(c()),u[a]=d),d}function f(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function p(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function m(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function h(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function g(e){_(e,0)}function _(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function v(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function y(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function b(n,r,i,a){h();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,p=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}v()}function x(){T();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e]}}function S(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e.id]}function C(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)u(i[e].object),delete i[e];delete r[e.id]}}}function w(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)u(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}}function T(){E(),o=!0,a!==i&&(a=i,l(a.object))}function E(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:s,reset:T,resetDefaultState:E,dispose:x,releaseStatesOfGeometry:S,releaseStatesOfObject:w,releaseStatesOfProgram:C,initAttributes:h,enableAttribute:g,disableUnusedAttributes:v}}function wc(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function Tc(e,t,n,r){let i;function a(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)}function s(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))}function c(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let l=n.precision===void 0?`highp`:n.precision,u=c(l);u!==l&&(it(`WebGLRenderer:`,l,`not supported, using`,u,`instead.`),l=u);let d=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),f=n.logarithmicDepthBuffer===!0&&d===!1;n.reversedDepthBuffer===!0&&d===!1&&it(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&d===!0&&it(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let p=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),m=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),h=e.getParameter(e.MAX_TEXTURE_SIZE),g=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),_=e.getParameter(e.MAX_VERTEX_ATTRIBS),v=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),y=e.getParameter(e.MAX_VARYING_VECTORS),b=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),x=e.getParameter(e.MAX_SAMPLES),S=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:s,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:m,maxTextureSize:h,maxCubemapSize:g,maxAttributes:_,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:b,maxSamples:x,samples:S}}function Ec(e){let t=this,n=null,r=0,i=!1,a=!1,o=new Kr,s=new Vt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,u(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=u(e,t,0)},this.setState=function(t,o,s){let d=t.clippingPlanes,f=t.clipIntersection,p=t.clipShadows,m=e.get(t);if(!i||d===null||d.length===0||a&&!p)a?u(null):l();else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=u(d,o,t,s);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(){c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0}function u(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var Dc=class extends on{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new fa(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new _a(5,5,5),i=new as({name:`CubemapFromEquirect`,uniforms:Zo(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new V(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=l),new Xs(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},Oc=256,kc=3,Ac=20,jc=256,Mc=16,Nc=3,Pc=new L,Fc=new z,Ic=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Xs(1,10,null),this._boxMesh=new V(new _a(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=Pc}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(Fc));let h=new Xs(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Uc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Hc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Oc,Mt(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?Oc:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Lc(e,!1,!1),n=Math.log2(e)-kc;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Lc(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=Uc()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Hc()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=zc(),this._integrationMaterial=Bc());let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/Mc);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-Nc)a.roughness.value=s,this._renderCube(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(jc*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._renderCube(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Vc());let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._renderCube(e,0,n),r.envMap.value=e.texture,this._renderCube(i,0,n)}};function Lc(e,t,n){return new Dc(e,{minFilter:d,generateMipmaps:t,type:y,colorSpace:We,depthBuffer:n})}function Rc(e,t,n){return new as({name:e,uniforms:t,vertexShader:_c.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function zc(){return Rc(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${jc}u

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
	`)}function Bc(){return Rc(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Mc}},`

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
	`)}function Vc(){return Rc(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Ac}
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
	`)}function Hc(){return Rc(`PMREMEquirectangularToCubemap`,{envMap:{value:null}},`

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
	`)}function Uc(){return Rc(`PMREMCubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Wc(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t=!1){return e==null?null:t?o(e):a(e)}function a(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return s(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let i=new Dc(r.height);return i.fromEquirectangularTexture(e,n),t.set(n,i),n.addEventListener(`dispose`,l),s(i.texture,n.mapping)}return null}}}return n}function o(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,o=i===301||i===302;if(a||o){let i=n.get(t),s=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==s)return r===null&&(r=new Ic(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let s=t.image;return a&&s&&s.height>0||o&&s&&c(s)?(r===null&&(r=new Ic(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,u),i.texture):null}}}return t}function s(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function c(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function l(e){let n=e.target;n.removeEventListener(`dispose`,l);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function u(e){let t=e.target;t.removeEventListener(`dispose`,u);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}function d(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}return{get:i,dispose:d}}function Gc(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&ot(`WebGLRenderer: `+e+` extension not supported.`),t}}}function Kc(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t}function u(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)}function d(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.array.length/3-1:n.array.length,s=new(r.count>=65535?Er:Tr)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}function f(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&d(e)}else d(e);return a.get(e)}function p(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}return{get:l,update:u,getWireframeAttribute:f,dispose:p}}function qc(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function Jc(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function r(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:at(`WebGLInfo: Unknown draw mode:`,r)}}function i(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:i,update:r}}function Yc(e,t,n){let r=new WeakMap,i=new rn;function a(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),g=new sn(h,p,m,u);g.type=v,g.needsUpdate=!0;let _=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*_;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}d={count:u,texture:g,size:new I(p,m)},r.set(o,d);function y(){g.dispose(),r.delete(o),o.removeEventListener(`dispose`,y)}o.addEventListener(`dispose`,y)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}return{update:a}}function Xc(e,t,n,r,i){let a=new WeakMap;function o(r){let o=i.render.frame,s=r.geometry,l=t.get(r,s);if(a.get(l)!==o&&(t.update(l),a.set(l,o)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,c)===!1&&r.addEventListener(`dispose`,c),a.get(r)!==o&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,o))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==o&&(e.update(),a.set(e,o))}return l}function s(){a=new WeakMap}function c(e){let t=e.target;t.removeEventListener(`dispose`,c),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:o,dispose:s}}var Zc={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function Qc(e,t,n,r,i,a){let o=new on(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new Rr;u.setAttribute(`position`,new B([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new B([0,2,0,0,2,0],2));let d=new os({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new V(u,d),p=new Gs(-1,1,1,-1,0,1),m=null,h=null,g=!1,_,v=null,b=[],x=!1;this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<b.length;n++){let r=b[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){b=e,x=b.length>0&&b[0].isRenderPass===!0;let t=o.width,n=o.height;b.length>0&&s===null&&(s=new on(t,n,{type:y,depthBuffer:!1,stencilBuffer:!1}),c=new on(t,n,{type:y,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&b.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new ma(t,n),a===!0&&(l.format=k,l.type=S)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<b.length;e++){let i=b[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(g||e.toneMapping===0&&b.length===0)return!1;if(v=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return x===!1&&e.setRenderTarget(o),_=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return x},this.end=function(e,t){e.toneMapping=_,g=!0;let n=o,r=s;for(let i=0;i<b.length;i++){let a=b[i];a.enabled!==!1&&(a.render(e,r,n,t),a.needsSwap!==!1&&(n=r,r=r===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},Kt.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=Zc[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=n.texture,e.setRenderTarget(v),e.render(f,p),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),u.dispose(),d.dispose()}}var $c=new nn,el=new ma(1,1),tl=new ha(1),nl=new sn,rl=new cn,il=new fa,al=[],ol=[],sl=new Float32Array(16),cl=new Float32Array(9),ll=new Float32Array(4);function ul(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=al[i];if(a===void 0&&(a=new Float32Array(i),al[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function dl(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function fl(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function pl(e,t){let n=ol[t];n===void 0&&(n=new Int32Array(t),ol[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function ml(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function hl(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(dl(n,t))return;e.uniform2fv(this.addr,t),fl(n,t)}}function gl(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(dl(n,t))return;e.uniform3fv(this.addr,t),fl(n,t)}}function _l(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(dl(n,t))return;e.uniform4fv(this.addr,t),fl(n,t)}}function vl(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(dl(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),fl(n,t)}else{if(dl(n,r))return;ll.set(r),e.uniformMatrix2fv(this.addr,!1,ll),fl(n,r)}}function yl(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(dl(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),fl(n,t)}else{if(dl(n,r))return;cl.set(r),e.uniformMatrix3fv(this.addr,!1,cl),fl(n,r)}}function bl(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(dl(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),fl(n,t)}else{if(dl(n,r))return;sl.set(r),e.uniformMatrix4fv(this.addr,!1,sl),fl(n,r)}}function xl(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function Sl(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(dl(n,t))return;e.uniform2iv(this.addr,t),fl(n,t)}}function Cl(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(dl(n,t))return;e.uniform3iv(this.addr,t),fl(n,t)}}function wl(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(dl(n,t))return;e.uniform4iv(this.addr,t),fl(n,t)}}function Tl(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function El(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(dl(n,t))return;e.uniform2uiv(this.addr,t),fl(n,t)}}function Dl(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(dl(n,t))return;e.uniform3uiv(this.addr,t),fl(n,t)}}function Ol(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(dl(n,t))return;e.uniform4uiv(this.addr,t),fl(n,t)}}function kl(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function Al(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;a=this.type===e.SAMPLER_2D_SHADOW?kl(el):$c,n.setTexture2D(t||a,i)}function jl(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||rl,i)}function Ml(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;a=this.type===e.SAMPLER_CUBE_SHADOW?kl(tl):il,n.setTextureCube(t||a,i)}function Nl(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||nl,i)}function Pl(e){switch(e){case 5126:return ml;case 35664:return hl;case 35665:return gl;case 35666:return _l;case 35674:return vl;case 35675:return yl;case 35676:return bl;case 5124:case 35670:return xl;case 35667:case 35671:return Sl;case 35668:case 35672:return Cl;case 35669:case 35673:return wl;case 5125:return Tl;case 36294:return El;case 36295:return Dl;case 36296:return Ol;case 35678:case 36198:case 36298:case 36306:case 35682:return Al;case 35679:case 36299:case 36307:return jl;case 35680:case 36300:case 36308:case 36293:return Ml;case 36289:case 36303:case 36311:case 36292:return Nl}}function Fl(e,t){e.uniform1fv(this.addr,t)}function Il(e,t){let n=ul(t,this.size,2);e.uniform2fv(this.addr,n)}function Ll(e,t){let n=ul(t,this.size,3);e.uniform3fv(this.addr,n)}function Rl(e,t){let n=ul(t,this.size,4);e.uniform4fv(this.addr,n)}function zl(e,t){let n=ul(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function Bl(e,t){let n=ul(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function Vl(e,t){let n=ul(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function Hl(e,t){e.uniform1iv(this.addr,t)}function Ul(e,t){e.uniform2iv(this.addr,t)}function Wl(e,t){e.uniform3iv(this.addr,t)}function Gl(e,t){e.uniform4iv(this.addr,t)}function Kl(e,t){e.uniform1uiv(this.addr,t)}function ql(e,t){e.uniform2uiv(this.addr,t)}function Jl(e,t){e.uniform3uiv(this.addr,t)}function Yl(e,t){e.uniform4uiv(this.addr,t)}function Xl(e,t,n){let r=this.cache,i=t.length,a=pl(n,i);dl(r,a)||(e.uniform1iv(this.addr,a),fl(r,a));let o;o=this.type===e.SAMPLER_2D_SHADOW?kl(el):$c;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function Zl(e,t,n){let r=this.cache,i=t.length,a=pl(n,i);dl(r,a)||(e.uniform1iv(this.addr,a),fl(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||rl,a[e])}function Ql(e,t,n){let r=this.cache,i=t.length,a=pl(n,i);dl(r,a)||(e.uniform1iv(this.addr,a),fl(r,a));let o;o=this.type===e.SAMPLER_CUBE_SHADOW?kl(tl):il;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function $l(e,t,n){let r=this.cache,i=t.length,a=pl(n,i);dl(r,a)||(e.uniform1iv(this.addr,a),fl(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||nl,a[e])}function eu(e){switch(e){case 5126:return Fl;case 35664:return Il;case 35665:return Ll;case 35666:return Rl;case 35674:return zl;case 35675:return Bl;case 35676:return Vl;case 5124:case 35670:return Hl;case 35667:case 35671:return Ul;case 35668:case 35672:return Wl;case 35669:case 35673:return Gl;case 5125:return Kl;case 36294:return ql;case 36295:return Jl;case 36296:return Yl;case 35678:case 36198:case 36298:case 36306:case 35682:return Xl;case 35679:case 36299:case 36307:return Zl;case 35680:case 36300:case 36308:case 36293:return Ql;case 36289:case 36303:case 36311:case 36292:return $l}}var tu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Pl(t.type)}},nu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=eu(t.type)}},ru=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},iu=/(\w+)(\])?(\[|\.)?/g;function au(e,t){e.seq.push(t),e.map[t.id]=t}function ou(e,t,n){let r=e.name,i=r.length;for(iu.lastIndex=0;;){let a=iu.exec(r),o=iu.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){au(n,l===void 0?new tu(s,e,t):new nu(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new ru(s),au(n,e)),n=e}}}var su=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);ou(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function cu(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var lu=37297,uu=0;function du(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var fu=new Vt;function pu(e){Kt._getMatrix(fu,Kt.workingColorSpace,e);let t=`mat3( ${fu.elements.map(e=>e.toFixed(4))} )`;switch(Kt.getTransfer(e)){case Ge:return[t,`LinearTransferOETF`];case Ke:return[t,`sRGBTransferOETF`];default:return it(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function mu(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+du(e.getShaderSource(t),r)}return i}function hu(e,t){let n=pu(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}var gu={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`};function _u(e,t){let n=gu[t];return n===void 0?(it(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 `+e+`( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 `+e+`( vec3 color ) { return `+n+`ToneMapping( color ); }`}var vu=new L;function yu(){return Kt.getLuminanceCoefficients(vu),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${vu.x.toFixed(4)}, ${vu.y.toFixed(4)}, ${vu.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)}function bu(e){return[e.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,e.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(Cu).join(`
`)}function xu(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function Su(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function Cu(e){return e!==``}function wu(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Tu(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Eu=/^[ \t]*#include +<([\w\d./]+)>/gm;function Du(e){return e.replace(Eu,Ou)}function Ou(e,t){let n=_c[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return Du(n)}var ku=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Au(e){return e.replace(ku,ju)}function ju(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function Mu(e){let t=`precision ${e.precision} float;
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
#define LOW_PRECISION`),t}var Nu={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`};function Pu(e){return Nu[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}var Fu={302:`ENVMAP_MODE_REFRACTION`};function Iu(e){return e.envMap===!1?`ENVMAP_MODE_REFLECTION`:Fu[e.envMapMode]||`ENVMAP_MODE_REFLECTION`}var Lu={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function Ru(e){return e.envMap===!1?`ENVMAP_BLENDING_NONE`:Lu[e.combine]||`ENVMAP_BLENDING_NONE`}function zu(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=Pu(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=Iu(n),d=Ru(n),f=bu(n),p=xu(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?(h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(Cu).join(`
`),h.length>0&&(h+=`
`),g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(Cu).join(`
`),g.length>0&&(g+=`
`)):(h=[Mu(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(Cu).join(`
`),g=[Mu(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:_c.tonemapping_pars_fragment,n.toneMapping===0?``:_u(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,_c.colorspace_pars_fragment,hu(`linearToOutputTexel`,n.outputColorSpace),yu(),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(Cu).join(`
`)),o=Du(o),o=wu(o,n),o=Tu(o,n),s=Du(s),s=wu(s,n),s=Tu(s,n),o=Au(o),s=Au(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=cu(i,i.VERTEX_SHADER,v),x=cu(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=mu(i,b,`vertex`),n=mu(i,x,`fragment`);at(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):it(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new su(i,m),w=Su(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,lu)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=uu++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var Bu=0,Vu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Hu(e),t.set(e,n)),n}},Hu=class{constructor(e){this.id=Bu++,this.code=e,this.usedTimes=0}};function Uu(e){return e===1030||e===37490||e===36285}function Wu(e,t,n,r,i,a){let o=new bn,s=new Vu,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}function m(i,o,l,u,m,h){let g=u.fog,_=m.geometry,v=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,b=t.get(i.envMap||v,y),x=f[i.type],S=r.precision;i.precision!==null&&(S=r.getMaxPrecision(i.precision),S!==i.precision&&it(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,S,`instead.`));let C=_.morphAttributes.position||_.morphAttributes.normal||_.morphAttributes.color,w=C===void 0?0:C.length,T=0;_.morphAttributes.position!==void 0&&(T=1),_.morphAttributes.normal!==void 0&&(T=2),_.morphAttributes.color!==void 0&&(T=3);let E,D,O,k;if(x){let e=vc[x];E=e.vertexShader,D=e.fragmentShader}else{E=i.vertexShader,D=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),O=e.id,k=t.id}let A=e.getRenderTarget(),ee=e.state.buffers.depth.getReversed(),te=m.isInstancedMesh===!0,ne=m.isBatchedMesh===!0,j=!!i.map,re=!!i.matcap,M=!!b,ie=M&&b.isPMREMTexture===!0,ae=!!i.aoMap,oe=!!i.lightMap,se=!!i.bumpMap&&i.wireframe===!1,ce=!!i.normalMap,le=!!i.displacementMap,ue=!!i.emissiveMap,N=!!i.metalnessMap,de=!!i.roughnessMap,fe=i.anisotropy>0,pe=i.clearcoat>0,me=i.diffuseRoughness>0,he=i.dispersion>0,ge=i.retroreflectivity>0,_e=i.iridescence>0,ve=i.sheen>0,ye=i.transmission>0,be=fe&&!!i.anisotropyMap,xe=pe&&!!i.clearcoatMap,Se=pe&&!!i.clearcoatNormalMap,Ce=pe&&!!i.clearcoatRoughnessMap,we=me&&!!i.diffuseRoughnessMap,Te=_e&&!!i.iridescenceMap,Ee=_e&&!!i.iridescenceThicknessMap,De=ve&&!!i.sheenColorMap,Oe=ve&&!!i.sheenRoughnessMap,ke=!!i.specularMap,Ae=!!i.specularColorMap,je=!!i.specularIntensityMap,Me=ye&&!!i.transmissionMap,Ne=ye&&!!i.thicknessMap,Pe=!!i.gradientMap,Fe=!!i.alphaMap,P=i.alphaTest>0,Ie=!!i.alphaHash,Le=!!i.extensions,Re=0;i.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(Re=e.toneMapping);let F=ie?b.isCompressedCubeTexture?b.image[0].mipmaps:b.mipmaps:null,ze={shaderID:x,shaderType:i.type,shaderName:i.name,vertexShader:E,fragmentShader:D,defines:i.defines,customVertexShaderID:O,customFragmentShaderID:k,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:S,batching:ne,batchingColor:ne&&m._colorsTexture!==null,instancing:te,instancingColor:te&&m.instanceColor!==null,instancingMorph:te&&m.morphTexture!==null,outputColorSpace:A===null?e.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:Kt.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:j,matcap:re,envMap:M,envMapMode:M&&b.mapping,envMapPMREM:ie,envMapMaxLod:ie?F.length-1:null,envMapSize:ie?F[0].width:null,aoMap:ae,lightMap:oe,bumpMap:se,normalMap:ce,displacementMap:le,emissiveMap:ue,normalMapObjectSpace:ce&&i.normalMapType===1,normalMapTangentSpace:ce&&i.normalMapType===0,packedNormalMap:ce&&i.normalMapType===0&&Uu(i.normalMap.format),metalnessMap:N,roughnessMap:de,anisotropy:fe,anisotropyMap:be,clearcoat:pe,clearcoatMap:xe,clearcoatNormalMap:Se,clearcoatRoughnessMap:Ce,diffuseRoughness:me,diffuseRoughnessMap:we,dispersion:he,retroreflection:ge,iridescence:_e,iridescenceMap:Te,iridescenceThicknessMap:Ee,sheen:ve,sheenColorMap:De,sheenRoughnessMap:Oe,specularMap:ke,specularColorMap:Ae,specularIntensityMap:je,transmission:ye,transmissionMap:Me,thicknessMap:Ne,gradientMap:Pe,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:Fe,alphaTest:P,alphaHash:Ie,combine:i.combine,mapUv:j&&p(i.map.channel),aoMapUv:ae&&p(i.aoMap.channel),lightMapUv:oe&&p(i.lightMap.channel),bumpMapUv:se&&p(i.bumpMap.channel),normalMapUv:ce&&p(i.normalMap.channel),displacementMapUv:le&&p(i.displacementMap.channel),emissiveMapUv:ue&&p(i.emissiveMap.channel),metalnessMapUv:N&&p(i.metalnessMap.channel),roughnessMapUv:de&&p(i.roughnessMap.channel),anisotropyMapUv:be&&p(i.anisotropyMap.channel),clearcoatMapUv:xe&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:Se&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ce&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:we&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:Te&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:Ee&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:De&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:Oe&&p(i.sheenRoughnessMap.channel),specularMapUv:ke&&p(i.specularMap.channel),specularColorMapUv:Ae&&p(i.specularColorMap.channel),specularIntensityMapUv:je&&p(i.specularIntensityMap.channel),transmissionMapUv:Me&&p(i.transmissionMap.channel),thicknessMapUv:Ne&&p(i.thicknessMap.channel),alphaMapUv:Fe&&p(i.alphaMap.channel),vertexTangents:!!_.attributes.tangent&&(ce||fe),vertexNormals:!!_.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!_.attributes.color&&_.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!_.attributes.uv&&(j||Fe),fog:!!g,useFog:i.fog===!0,fogExp2:!!g&&g.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||_.attributes.normal===void 0&&ce===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:ee,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:_.attributes.position!==void 0,morphTargets:_.morphAttributes.position!==void 0,morphNormals:_.morphAttributes.normal!==void 0,morphColors:_.morphAttributes.color!==void 0,morphTargetsCount:w,morphTextureStride:T,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbes:o.numLightProbes,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:Re,decodeVideoTexture:j&&i.map.isVideoTexture===!0&&Kt.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:ue&&i.emissiveMap.isVideoTexture===!0&&Kt.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:Le&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(Le&&i.extensions.multiDraw===!0||ne)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return ze.vertexUv1s=c.has(1),ze.vertexUv2s=c.has(2),ze.vertexUv3s=c.has(3),c.clear(),ze}function h(t){let n=[];if(t.shaderID?n.push(t.shaderID):(n.push(t.customVertexShaderID),n.push(t.customFragmentShaderID)),t.defines!==void 0)for(let e in t.defines)n.push(e),n.push(t.defines[e]);return t.isRawShaderMaterial===!1&&(g(n,t),_(n,t),n.push(e.outputColorSpace)),n.push(t.customProgramCacheKey),n.join()}function g(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapPMREM),e.push(t.envMapMaxLod),e.push(t.envMapSize),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.diffuseRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.numSunLights),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numSunLightShadows),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbes),e.push(t.numLightProbeGrids),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function _(e,t){o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.retroreflection&&o.enable(24),t.diffuseRoughness&&o.enable(25),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),e.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),t.hasPositionAttribute&&o.enable(23),e.push(o.mask)}function v(e){let t=f[e.type],n;if(t){let e=vc[t];n=ns.clone(e.uniforms)}else n=e.uniforms;return n}function y(t,n){let r=u.get(n);return r===void 0?(r=new zu(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r}function b(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}}function x(e){s.remove(e)}function S(){s.dispose()}return{getParameters:m,getProgramCacheKey:h,getUniforms:v,acquireProgram:y,releaseProgram:b,releaseShaderCache:x,programs:l,dispose:S}}function Gu(){let e=new WeakMap;function t(t){return e.has(t)}function n(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n}function r(t){e.delete(t)}function i(t,n,r){e.get(t)[n]=r}function a(){e=new WeakMap}return{has:t,get:n,remove:r,update:i,dispose:a}}function Ku(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function qu(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function Ju(){let e=[],t=0,n=[],r=[],i=[];function a(){t=0,n.length=0,r.length=0,i.length=0}function o(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function s(n,r,i,a,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:o(n),groupOrder:a,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=o(n),l.groupOrder=a,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}function c(e,t,a,o,c,l,u){u.reversedDepth===!0&&(c=-c);let d=s(e,t,a,o,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)}function l(e,t,a,o,c,l){let u=s(e,t,a,o,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)}function u(e,t){n.length>1&&n.sort(e||Ku),r.length>1&&r.sort(t||qu),i.length>1&&i.sort(t||qu)}function d(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}}return{opaque:n,transmissive:r,transparent:i,init:a,push:c,unshift:l,finish:d,sort:u}}function Yu(){let e=new WeakMap;function t(t,n){let r=e.get(t),i;return r===void 0?(i=new Ju,e.set(t,[i])):n>=r.length?(i=new Ju,r.push(i)):i=r[n],i}function n(){e=new WeakMap}return{get:t,dispose:n}}function Xu(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new L,color:new z};break;case`SpotLight`:n={position:new L,direction:new L,color:new z,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new L,color:new z,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new L,skyColor:new z,groundColor:new z};break;case`RectAreaLight`:n={color:new z,position:new L,halfWidth:new L,halfHeight:new L}}return e[t.id]=n,n}}}function Zu(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new I};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new I,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var Qu=0;function $u(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function ed(e){let t=new Xu,n=Zu(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let e=0;e<9;e++)r.probe.push(new L);let i=new L,a=new ln,o=new ln;function s(i){let a=0,o=0,s=0;for(let e=0;e<9;e++)r.probe[e].set(0,0,0);let c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0,x=0;i.sort($u);for(let e=0,S=i.length;e<S;e++){let S=i[e],C=S.color,w=S.intensity,T=S.distance,E=null;if(S.shadow&&S.shadow.map&&(E=S.shadow.map.texture.format===1030?S.shadow.map.texture:S.shadow.map.depthTexture||S.shadow.map.texture),S.isAmbientLight)a+=C.r*w,o+=C.g*w,s+=C.b*w;else if(S.isLightProbe){for(let e=0;e<9;e++)r.probe[e].addScaledVector(S.sh.coefficients[e],w);x++}else if(S.isSunLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=E;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(S.isDirectionalLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=E,r.directionalShadowMatrix[d]=S.shadow.matrix,g++}r.directional[d]=e,d++}else if(S.isSpotLight){let e=t.get(S);e.position.setFromMatrixPosition(S.matrixWorld),e.color.copy(C).multiplyScalar(w),e.distance=T,e.coneCos=Math.cos(S.angle),e.penumbraCos=Math.cos(S.angle*(1-S.penumbra)),e.decay=S.decay,r.spot[p]=e;let i=S.shadow;if(S.map&&(r.spotLightMap[y]=S.map,y++,i.updateMatrices(S),S.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,S.castShadow){let e=n.get(S);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=E,v++}p++}else if(S.isRectAreaLight){let e=t.get(S);e.color.copy(C).multiplyScalar(w),e.halfWidth.set(S.width*.5,0,0),e.halfHeight.set(0,S.height*.5,0),r.rectArea[m]=e,m++}else if(S.isPointLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),e.distance=S.distance,e.decay=S.decay,S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=E,r.pointShadowMatrix[f]=S.shadow.matrix,_++}r.point[f]=e,f++}else if(S.isHemisphereLight){let e=t.get(S);e.skyColor.copy(S.color).multiplyScalar(w),e.groundColor.copy(S.groundColor).multiplyScalar(w),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=H.LTC_FLOAT_1,r.rectAreaLTC2=H.LTC_FLOAT_2):(r.rectAreaLTC1=H.LTC_HALF_1,r.rectAreaLTC2=H.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let S=r.hash;(S.sunLength!==c||S.directionalLength!==d||S.pointLength!==f||S.spotLength!==p||S.rectAreaLength!==m||S.hemiLength!==h||S.numSunShadows!==l||S.numDirectionalShadows!==g||S.numPointShadows!==_||S.numSpotShadows!==v||S.numSpotMaps!==y||S.numLightProbes!==x)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,r.numLightProbes=x,S.sunLength=c,S.directionalLength=d,S.pointLength=f,S.spotLength=p,S.rectAreaLength=m,S.hemiLength=h,S.numSunShadows=l,S.numDirectionalShadows=g,S.numPointShadows=_,S.numSpotShadows=v,S.numSpotMaps=y,S.numLightProbes=x,r.version=Qu++)}function c(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}}return{setup:s,setupView:c,state:r}}function td(e){let t=new ed(e),n=[],r=[],i=[];function a(e){u.camera=e,n.length=0,r.length=0,i.length=0}function o(e){e.isLightProbeGrid?i.push(e):n.push(e)}function s(e){r.push(e)}function c(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)}function l(e){t.setupView(n,e)}let u={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:u,setupLights:c,setupLightsView:l,pushLight:o,pushShadow:s}}function nd(e){let t=new WeakMap;function n(n,r=0){let i=t.get(n),a;return i===void 0?(a=new td(e),t.set(n,[a])):r>=i.length?(a=new td(e),i.push(a)):a=i[r],a}function r(){t=new WeakMap}return{get:n,dispose:r}}var rd=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,id=`uniform sampler2D shadow_pass;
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
}`,ad=[new L(1,0,0),new L(-1,0,0),new L(0,1,0),new L(0,-1,0),new L(0,0,1),new L(0,0,-1)],od=[new L(0,-1,0),new L(0,-1,0),new L(0,0,1),new L(0,0,-1),new L(0,-1,0),new L(0,-1,0)],sd=new ln,cd=new L,ld=new L;function ud(e,t,n){let r=new Ui,i=new I,a=new I,s=new rn,c=new ls,u=new us,d={},f=n.maxTextureSize,p={0:1,1:0,2:2},m=new as({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new I},radius:{value:4}},vertexShader:rd,fragmentShader:id}),h=m.clone();h.defines.HORIZONTAL_PASS=1;let g=new Rr;g.setAttribute(`position`,new wr(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new V(g,m),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let S=this.type;this.render=function(t,n,c){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||t.length===0)return;this.type===2&&(it(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let u=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),m=e.state;m.setBlending(0),m.buffers.depth.getReversed()===!0?m.buffers.color.setClear(0,0,0,0):m.buffers.color.setClear(1,1,1,1),m.buffers.depth.setTest(!0),m.setScissorTest(!1);let h=S!==this.type;h&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let u=0,d=t.length;u<d;u++){let d=t[u],p=d.shadow;if(p===void 0){it(`WebGLShadowMap:`,d,`has no shadow.`);continue}if(p.autoUpdate===!1&&p.needsUpdate===!1)continue;i.copy(p.mapSize);let g=p.getFrameExtents();i.multiply(g),a.copy(p.mapSize),(i.x>f||i.y>f)&&(i.x>f&&(a.x=Math.floor(f/g.x),i.x=a.x*g.x,p.mapSize.x=a.x),i.y>f&&(a.y=Math.floor(f/g.y),i.y=a.y*g.y,p.mapSize.y=a.y));let b=e.state.buffers.depth.getReversed();if(p.camera._reversedDepth=b,p.map===null||h===!0){if(p.map!==null&&(p.map.depthTexture!==null&&(p.map.depthTexture.dispose(),p.map.depthTexture=null),p.map.dispose()),this.type===3){if(d.isPointLight){it(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}p.map=new on(i.x,i.y,{format:te,type:y,minFilter:l,magFilter:l,generateMipmaps:!1}),p.map.texture.name=d.name+`.shadowMap`,p.map.depthTexture=new ma(i.x,i.y,v),p.map.depthTexture.name=d.name+`.shadowMapDepth`,p.map.depthTexture.format=O,p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=o,p.map.depthTexture.magFilter=o}else d.isPointLight?(p.map=new Dc(i.x),p.map.depthTexture=new ha(i.x,_)):(p.map=new on(i.x,i.y),p.map.depthTexture=new ma(i.x,i.y,_)),p.map.depthTexture.name=d.name+`.shadowMap`,p.map.depthTexture.format=O,this.type===1?(p.map.depthTexture.compareFunction=b?518:515,p.map.depthTexture.minFilter=l,p.map.depthTexture.magFilter=l):(p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=o,p.map.depthTexture.magFilter=o);p.camera.updateProjectionMatrix()}p.map.isWebGLCubeRenderTarget!==!0&&(p.map.width!==i.x||p.map.height!==i.y)&&p.map.setSize(i.x,i.y);let x=p.map.isWebGLCubeRenderTarget?6:p.getViewportCount();d.isPointLight!==!0&&p.updateMatrices(d,c);let S=p.camera.layers.mask&0xfffffffe?p.camera.layers:c.layers;for(let t=0;t<x;t++){let i=p.getCamera(t);if(d.isPointLight){let e=p.camera,n=p.matrix,r=d.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),cd.setFromMatrixPosition(d.matrixWorld),e.position.copy(cd),ld.copy(e.position),ld.add(ad[t]),e.up.copy(od[t]),e.lookAt(ld),e.updateMatrixWorld(),n.makeTranslation(-cd.x,-cd.y,-cd.z),sd.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),p._frustum.setFromProjectionMatrix(sd,e.coordinateSystem,e.reversedDepth)}if(p.map.isWebGLCubeRenderTarget)e.setRenderTarget(p.map,t),e.clear();else{t===0&&(e.setRenderTarget(p.map),e.clear());let n=p.getViewport(t);s.set(a.x*n.x,a.y*n.y,a.x*n.z,a.y*n.w),m.viewport(s)}r=p.getFrustum(t),T(n,c,i,d,S,this.type)}p.isPointLightShadow!==!0&&this.type===3&&C(p,c),p.needsUpdate=!1}S=this.type,x.needsUpdate=!1,e.setRenderTarget(u,d,p)};function C(n,r){let a=t.update(b);m.defines.VSM_SAMPLES!==n.blurSamples&&(m.defines.VSM_SAMPLES=n.blurSamples,h.defines.VSM_SAMPLES=n.blurSamples,m.needsUpdate=!0,h.needsUpdate=!0),n.mapPass===null?n.mapPass=new on(i.x,i.y,{format:te,type:y}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),m.uniforms.shadow_pass.value=n.map.depthTexture,m.uniforms.resolution.value.set(n.map.width,n.map.height),m.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,m,b,null),h.uniforms.shadow_pass.value=n.mapPass.texture,h.uniforms.resolution.value.set(n.map.width,n.map.height),h.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,h,b,null)}function w(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?u:c,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=d[e];r===void 0&&(r={},d[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,E)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?p[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function T(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=w(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=w(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)T(l[e],i,a,o,s,c)}function E(e){e.target.removeEventListener(`dispose`,E);for(let t in d){let n=d[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function dd(e,t){function n(){let t=!1,n=new rn,r=null,i=new rn(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}}function r(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?N(e.DEPTH_TEST):de(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=ct[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}}function i(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?N(e.STENCIL_TEST):de(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}}let a=new n,o=new r,s=new i,c={},l=new WeakMap,u={},d={},f={},p=new WeakMap,m=[],h=null,g=!1,_=null,v=null,y=null,b=null,x=null,S=null,C=null,w=new z(0,0,0),T=0,E=!1,D=null,O=null,k=null,A=null,ee=null,te=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),ne=!1,j=0,re=e.getParameter(e.VERSION);re.indexOf(`WebGL`)===-1?re.indexOf(`OpenGL ES`)!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(re)[1]),ne=j>=2):(j=parseFloat(/^WebGL (\d)/.exec(re)[1]),ne=j>=1);let M=null,ie={},ae=e.getParameter(e.SCISSOR_BOX),oe=e.getParameter(e.VIEWPORT),se=new rn().fromArray(ae),ce=new rn().fromArray(oe);function le(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let ue={};ue[e.TEXTURE_2D]=le(e.TEXTURE_2D,e.TEXTURE_2D,1),ue[e.TEXTURE_CUBE_MAP]=le(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),ue[e.TEXTURE_2D_ARRAY]=le(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),ue[e.TEXTURE_3D]=le(e.TEXTURE_3D,e.TEXTURE_3D,1,1),a.setClear(0,0,0,1),o.setClear(1),s.setClear(0),N(e.DEPTH_TEST),o.setFunc(3),ye(!1),be(1),N(e.CULL_FACE),_e(0);function N(t){u[t]!==!0&&(e.enable(t),u[t]=!0)}function de(t){u[t]!==!1&&(e.disable(t),u[t]=!1)}function fe(t,n){return f[t]!==n&&(e.bindFramebuffer(t,n),f[t]=n,t===e.DRAW_FRAMEBUFFER&&(f[e.FRAMEBUFFER]=n),t===e.FRAMEBUFFER&&(f[e.DRAW_FRAMEBUFFER]=n),!0)}function pe(t,n){let r=m,i=!1;if(t){r=p.get(n),r===void 0&&(r=[],p.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)}function me(t){return h!==t&&(e.useProgram(t),h=t,!0)}let he={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};he[103]=e.MIN,he[104]=e.MAX;let ge={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function _e(t,n,r,i,a,o,s,c,l,u){if(t===0)g===!0&&(de(e.BLEND),g=!1);else if(g===!1&&(N(e.BLEND),g=!0),t!==5){if(t!==_||u!==E){if((v!==100||x!==100)&&(e.blendEquation(e.FUNC_ADD),v=100,x=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:at(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:at(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:at(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:at(`WebGLState: Invalid blending: `,t)}y=null,b=null,S=null,C=null,w.set(0,0,0),T=0,_=t,E=u}}else a||=n,o||=r,s||=i,(n!==v||a!==x)&&(e.blendEquationSeparate(he[n],he[a]),v=n,x=a),(r!==y||i!==b||o!==S||s!==C)&&(e.blendFuncSeparate(ge[r],ge[i],ge[o],ge[s]),y=r,b=i,S=o,C=s),(c.equals(w)===!1||l!==T)&&(e.blendColor(c.r,c.g,c.b,l),w.copy(c),T=l),_=t,E=!1}function ve(t,n){t.side===2?de(e.CULL_FACE):N(e.CULL_FACE);let r=t.side===1;n&&(r=!r),ye(r),t.blending===1&&t.transparent===!1?_e(0):_e(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),o.setFunc(t.depthFunc),o.setTest(t.depthTest),o.setMask(t.depthWrite),a.setMask(t.colorWrite);let i=t.stencilWrite;s.setTest(i),i&&(s.setMask(t.stencilWriteMask),s.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),s.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),Se(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?N(e.SAMPLE_ALPHA_TO_COVERAGE):de(e.SAMPLE_ALPHA_TO_COVERAGE)}function ye(t){D!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),D=t)}function be(t){t===0?de(e.CULL_FACE):(N(e.CULL_FACE),t!==O&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),O=t}function xe(t){t!==k&&(ne&&e.lineWidth(t),k=t)}function Se(t,n,r){t?(N(e.POLYGON_OFFSET_FILL),(A!==n||ee!==r)&&(A=n,ee=r,o.getReversed()&&(n=-n,r=-r),e.polygonOffset(n,r))):de(e.POLYGON_OFFSET_FILL)}function Ce(t){t?N(e.SCISSOR_TEST):de(e.SCISSOR_TEST)}function we(t){t===void 0&&(t=e.TEXTURE0+te-1),M!==t&&(e.activeTexture(t),M=t)}function Te(t,n,r){r===void 0&&(r=M===null?e.TEXTURE0+te-1:M);let i=ie[r];i===void 0&&(i={type:void 0,texture:void 0},ie[r]=i),(i.type!==t||i.texture!==n)&&(M!==r&&(e.activeTexture(r),M=r),e.bindTexture(t,n||ue[t]),i.type=t,i.texture=n)}function Ee(){let t=ie[M];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)}function De(){try{e.compressedTexImage2D(...arguments)}catch(e){at(`WebGLState:`,e)}}function Oe(){try{e.compressedTexImage3D(...arguments)}catch(e){at(`WebGLState:`,e)}}function ke(){try{e.texSubImage2D(...arguments)}catch(e){at(`WebGLState:`,e)}}function Ae(){try{e.texSubImage3D(...arguments)}catch(e){at(`WebGLState:`,e)}}function je(){try{e.compressedTexSubImage2D(...arguments)}catch(e){at(`WebGLState:`,e)}}function Me(){try{e.compressedTexSubImage3D(...arguments)}catch(e){at(`WebGLState:`,e)}}function Ne(){try{e.texStorage2D(...arguments)}catch(e){at(`WebGLState:`,e)}}function Pe(){try{e.texStorage3D(...arguments)}catch(e){at(`WebGLState:`,e)}}function Fe(){try{e.texImage2D(...arguments)}catch(e){at(`WebGLState:`,e)}}function P(){try{e.texImage3D(...arguments)}catch(e){at(`WebGLState:`,e)}}function Ie(t){return d[t]===void 0?e.getParameter(t):d[t]}function Le(t,n){d[t]!==n&&(e.pixelStorei(t,n),d[t]=n)}function Re(t){se.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),se.copy(t))}function F(t){ce.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),ce.copy(t))}function ze(t,n){let r=l.get(n);r===void 0&&(r=new WeakMap,l.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))}function Be(t,n,r){let i=l.get(n).get(t);c[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),c[i]=r)}function Ve(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),o.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),u={},d={},M=null,ie={},f={},c={},p=new WeakMap,m=[],h=null,g=!1,_=null,v=null,y=null,b=null,x=null,S=null,C=null,w=new z(0,0,0),T=0,E=!1,D=null,O=null,k=null,A=null,ee=null,se.set(0,0,e.canvas.width,e.canvas.height),ce.set(0,0,e.canvas.width,e.canvas.height),a.reset(),o.reset(),s.reset()}return{buffers:{color:a,depth:o,stencil:s},enable:N,disable:de,bindFramebuffer:fe,drawBuffers:pe,useProgram:me,setBlending:_e,setMaterial:ve,setFlipSided:ye,setCullFace:be,setLineWidth:xe,setPolygonOffset:Se,setScissorTest:Ce,activeTexture:we,bindTexture:Te,unbindTexture:Ee,compressedTexImage2D:De,compressedTexImage3D:Oe,texImage2D:Fe,texImage3D:P,pixelStorei:Le,getParameter:Ie,updateUBOMapping:ze,uniformBlockBinding:Be,texStorage2D:Ne,texStorage3D:Pe,texSubImage2D:ke,texSubImage3D:Ae,compressedTexSubImage2D:je,compressedTexSubImage3D:Me,scissor:Re,viewport:F,reset:Ve}}function fd(e,t,n,f,p,m,h){let g=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,_=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),v=new I,y=new WeakMap,b=new Set,x,S=new WeakMap,C=new Set,w=new FinalizationRegistry(e=>C.delete(e)),T=!1;try{T=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function E(e,t){return T?new OffscreenCanvas(e,t):$e(`canvas`)}function D(e,t,n){let r=1,i=Me(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);x===void 0&&(x=E(n,a));let o=t?E(n,a):x;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),it(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&it(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function O(e){return e.generateMipmaps}function A(t){e.generateMipmap(t)}function ee(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function te(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];it(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&(c=t.get(`EXT_texture_norm16`),c||it(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?Ge:Kt.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function ne(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,it(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function j(e,t){return O(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function re(e){let t=new WeakRef(e);f.get(e).__ref=t,C.add(t),w.register(e,t,t)}function M(e){let t=f.get(e).__ref;t!==void 0&&(C.delete(t),w.unregister(t))}function ie(e){oe(e.target)}function ae(e){se(e.target)}function oe(e){e.removeEventListener(`dispose`,ie),M(e),ce(e),e.isVideoTexture&&y.delete(e),e.isHTMLTexture&&b.delete(e)}function se(e){e.removeEventListener(`dispose`,ae),M(e),ue(e)}function ce(e){let t=f.get(e);if(t.__webglInit===void 0)return;let n=e.source,r=S.get(n);if(r){let i=r[t.__cacheKey];i.usedTimes--,i.usedTimes===0&&le(e),Object.keys(r).length===0&&S.delete(n)}f.remove(e)}function le(t){let n=f.get(t);e.deleteTexture(n.__webglTexture);let r=t.source,i=S.get(r);delete i[n.__cacheKey],h.memory.textures--}function ue(t){let n=f.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let r=t.depthTexture;if(r&&r.renderTarget===t&&oe(r),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let i=t.textures;for(let t=0,n=i.length;t<n;t++){let n=f.get(i[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),h.memory.textures--),f.remove(i[t])}f.remove(t)}let N=0;function de(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function fe(t,r){let i=f.get(t);if(t.isVideoTexture&&Ae(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&i.__version!==t.version){let e=t.image;if(e===null)it(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)it(`WebGLRenderer: Texture marked for update but image is incomplete`);else{xe(i,t,r);return}}else t.isExternalTexture&&(i.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,i.__webglTexture,e.TEXTURE0+r)}function pe(t,r){let i=f.get(t);t.version>0&&i.__version!==t.version?Se(i,t,r):n.bindTexture(e.TEXTURE_CUBE_MAP,i.__webglTexture,e.TEXTURE0+r)}let me={[r]:e.REPEAT,[i]:e.CLAMP_TO_EDGE,[a]:e.MIRRORED_REPEAT},he={[o]:e.NEAREST,[s]:e.NEAREST_MIPMAP_NEAREST,[c]:e.NEAREST_MIPMAP_LINEAR,[l]:e.LINEAR,[u]:e.LINEAR_MIPMAP_NEAREST,[d]:e.LINEAR_MIPMAP_LINEAR},ge={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function _e(n,r){if(r.type===1015&&t.has(`OES_texture_float_linear`)===!1&&(r.magFilter===1006||r.magFilter===1007||r.magFilter===1005||r.magFilter===1008||r.minFilter===1006||r.minFilter===1007||r.minFilter===1005||r.minFilter===1008)&&it(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.`),e.texParameteri(n,e.TEXTURE_WRAP_S,me[r.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,me[r.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,me[r.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,he[r.magFilter]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,he[r.minFilter]),r.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,ge[r.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(r.magFilter===1003||r.minFilter!==1005&&r.minFilter!==1008||r.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(r.anisotropy>1||f.get(r).__currentAnisotropy){let i=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,i.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(r.anisotropy,p.getMaxAnisotropy())),f.get(r).__currentAnisotropy=r.anisotropy}}}function ve(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,ie),re(n));let i=n.source,a=S.get(i);a===void 0&&(a={},S.set(i,a));let o=de(n);if(o!==t.__cacheKey){a[o]===void 0&&(a[o]={texture:e.createTexture(),usedTimes:0},h.memory.textures++,r=!0),a[o].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&le(n)),t.__cacheKey=o,t.__webglTexture=a[o].texture}return r}function ye(e,t,n){return Math.floor(Math.floor(e/n)/t)}function be(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=ye(n.start,r.width,4),c=ye(t.start,r.width,4);n.start<=i+1&&a===c&&ye(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width),f=l;n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,f,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}function xe(t,r,i){let a=e.TEXTURE_2D;(r.isDataArrayTexture||r.isCompressedArrayTexture)&&(a=e.TEXTURE_2D_ARRAY),r.isData3DTexture&&(a=e.TEXTURE_3D);let o=ve(t,r),s=r.source;n.bindTexture(a,t.__webglTexture,e.TEXTURE0+i);let c=f.get(s);if(s.version!==c.__version||o===!0){if(n.activeTexture(e.TEXTURE0+i),!(typeof ImageBitmap<`u`&&r.image instanceof ImageBitmap)){let t=Kt.getPrimaries(Kt.workingColorSpace),i=r.colorSpace===``?null:Kt.getPrimaries(r.colorSpace),a=r.colorSpace===``||t===i?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,r.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,r.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,a)}n.pixelStorei(e.UNPACK_ALIGNMENT,r.unpackAlignment);let t=D(r.image,!1,p.maxTextureSize);t=je(r,t);let l=m.convert(r.format,r.colorSpace),u=m.convert(r.type),d=te(r.internalFormat,l,u,r.normalized,r.colorSpace,r.isVideoTexture);_e(a,r);let f,h=r.mipmaps,g=r.isVideoTexture!==!0,_=c.__version===void 0||o===!0,v=s.dataReady,y=j(r,t);if(r.isDepthTexture)d=ne(r.format===k,r.type),_&&(g?n.texStorage2D(e.TEXTURE_2D,1,d,t.width,t.height):n.texImage2D(e.TEXTURE_2D,0,d,t.width,t.height,0,l,u,null));else if(r.isDataTexture){if(h.length>0){g&&_&&n.texStorage2D(e.TEXTURE_2D,y,d,h[0].width,h[0].height);for(let t=0,r=h.length;t<r;t++)f=h[t],g?v&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,f.width,f.height,l,u,f.data):n.texImage2D(e.TEXTURE_2D,t,d,f.width,f.height,0,l,u,f.data);r.generateMipmaps=!1}else g?(_&&n.texStorage2D(e.TEXTURE_2D,y,d,t.width,t.height),v&&be(r,t,l,u)):n.texImage2D(e.TEXTURE_2D,0,d,t.width,t.height,0,l,u,t.data)}else if(r.isCompressedTexture){if(r.isCompressedArrayTexture){g&&_&&n.texStorage3D(e.TEXTURE_2D_ARRAY,y,d,h[0].width,h[0].height,t.depth);for(let i=0,a=h.length;i<a;i++)if(f=h[i],r.format!==1023){if(l!==null){if(g){if(v){if(r.layerUpdates.size>0){let t=pc(f.width,f.height,r.format,r.type);for(let a of r.layerUpdates){let r=f.data.subarray(a*t/f.data.BYTES_PER_ELEMENT,(a+1)*t/f.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,a,f.width,f.height,1,l,r)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,0,f.width,f.height,t.depth,l,f.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,i,d,f.width,f.height,t.depth,0,f.data,0,0)}else it(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else g?v&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,0,f.width,f.height,t.depth,l,u,f.data):n.texImage3D(e.TEXTURE_2D_ARRAY,i,d,f.width,f.height,t.depth,0,l,u,f.data);r.layerUpdates.size>0&&r.clearLayerUpdates()}else{g&&_&&n.texStorage2D(e.TEXTURE_2D,y,d,h[0].width,h[0].height);for(let t=0,i=h.length;t<i;t++)f=h[t],r.format===1023?g?v&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,f.width,f.height,l,u,f.data):n.texImage2D(e.TEXTURE_2D,t,d,f.width,f.height,0,l,u,f.data):l===null?it(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):g?v&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,f.width,f.height,l,f.data):n.compressedTexImage2D(e.TEXTURE_2D,t,d,f.width,f.height,0,f.data)}}else if(r.isDataArrayTexture){if(g){if(_&&n.texStorage3D(e.TEXTURE_2D_ARRAY,y,d,t.width,t.height,t.depth),v){if(r.layerUpdates.size>0){let i=pc(t.width,t.height,r.format,r.type);for(let a of r.layerUpdates){let r=t.data.subarray(a*i/t.data.BYTES_PER_ELEMENT,(a+1)*i/t.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,a,t.width,t.height,1,l,u,r)}r.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,t.width,t.height,t.depth,l,u,t.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,d,t.width,t.height,t.depth,0,l,u,t.data)}else if(r.isData3DTexture)g?(_&&n.texStorage3D(e.TEXTURE_3D,y,d,t.width,t.height,t.depth),v&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,t.width,t.height,t.depth,l,u,t.data)):n.texImage3D(e.TEXTURE_3D,0,d,t.width,t.height,t.depth,0,l,u,t.data);else if(r.isFramebufferTexture){if(_){if(g)n.texStorage2D(e.TEXTURE_2D,y,d,t.width,t.height);else{let r=t.width,i=t.height;for(let t=0;t<y;t++)n.texImage2D(e.TEXTURE_2D,t,d,r,i,0,l,u,null),r>>=1,i>>=1}}}else if(r.isHTMLTexture){if(`texElementImage2D`in e){let n=e.canvas;if(n.hasAttribute(`layoutsubtree`)||n.setAttribute(`layoutsubtree`,`true`),t.parentNode!==n){n.appendChild(t),b.add(r),n.onpaint=e=>{let t=e.changedElements;for(let e of b)t.includes(e.image)&&(e.needsUpdate=!0)},n.requestPaint();return}if(e.texElementImage2D.length===3)e.texElementImage2D(e.TEXTURE_2D,e.RGBA8,t);else{let n=e.RGBA,r=e.RGBA,i=e.UNSIGNED_BYTE;e.texElementImage2D(e.TEXTURE_2D,0,n,r,i,t)}e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(h.length>0){if(g&&_){let t=Me(h[0]);n.texStorage2D(e.TEXTURE_2D,y,d,t.width,t.height)}for(let t=0,r=h.length;t<r;t++)f=h[t],g?v&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,l,u,f):n.texImage2D(e.TEXTURE_2D,t,d,l,u,f);r.generateMipmaps=!1}else if(g){if(_){let r=Me(t);n.texStorage2D(e.TEXTURE_2D,y,d,r.width,r.height)}v&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,l,u,t)}else n.texImage2D(e.TEXTURE_2D,0,d,l,u,t);O(r)&&r.mipmapsAutoUpdate===!0&&A(a),c.__version=s.version,r.onUpdate&&r.onUpdate(r)}t.__version=r.version}function Se(t,r,i){if(r.image.length!==6)return;let a=ve(t,r),o=r.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+i);let s=f.get(o);if(o.version!==s.__version||a===!0){n.activeTexture(e.TEXTURE0+i);let t=Kt.getPrimaries(Kt.workingColorSpace),c=r.colorSpace===``?null:Kt.getPrimaries(r.colorSpace),l=r.colorSpace===``||t===c?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,r.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,r.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,r.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,l);let u=r.isCompressedTexture||r.image[0].isCompressedTexture,d=r.image[0]&&r.image[0].isDataTexture,f=[];for(let e=0;e<6;e++)!u&&!d?f[e]=D(r.image[e],!0,p.maxCubemapSize):f[e]=d?r.image[e].image:r.image[e],f[e]=je(r,f[e]);let h=f[0],g=m.convert(r.format,r.colorSpace),_=m.convert(r.type),v=te(r.internalFormat,g,_,r.normalized,r.colorSpace),y=r.isVideoTexture!==!0,b=s.__version===void 0||a===!0,x=o.dataReady,S=j(r,h);_e(e.TEXTURE_CUBE_MAP,r);let C;if(r.isDepthTexture){if(v=ne(r.format===k,r.type),b){if(y)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,v,h.width,h.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,h.width,h.height,0,g,_,null)}}else if(u){y&&b&&n.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,h.width,h.height);for(let t=0;t<6;t++){C=f[t].mipmaps;for(let i=0;i<C.length;i++){let a=C[i];r.format===1023?y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,i,0,0,a.width,a.height,g,_,a.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,i,v,a.width,a.height,0,g,_,a.data):g===null?it(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):y?x&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,i,0,0,a.width,a.height,g,a.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,i,v,a.width,a.height,0,a.data)}}}else{if(C=r.mipmaps,y&&b){C.length>0&&S++;let t=Me(f[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,t.width,t.height)}for(let t=0;t<6;t++)if(d){y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,f[t].width,f[t].height,g,_,f[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,f[t].width,f[t].height,0,g,_,f[t].data);for(let r=0;r<C.length;r++){let i=C[r].image[t].image;y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,i.width,i.height,0,g,_,i.data)}}else{y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,f[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,g,_,f[t]);for(let r=0;r<C.length;r++){let i=C[r];y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,g,_,i.image[t])}}}O(r)&&r.mipmapsAutoUpdate===!0&&A(e.TEXTURE_CUBE_MAP),s.__version=o.version,r.onUpdate&&r.onUpdate(r)}t.__version=r.version}function Ce(t,r,i,a,o,s){let c=m.convert(i.format,i.colorSpace),l=m.convert(i.type),u=te(i.internalFormat,c,l,i.normalized,i.colorSpace),d=f.get(r),p=f.get(i);if(p.__renderTarget=r,!d.__hasExternalTextures){let t=Math.max(1,r.width>>s),i=Math.max(1,r.height>>s);o===e.TEXTURE_3D||o===e.TEXTURE_2D_ARRAY?n.texImage3D(o,s,u,t,i,r.depth,0,c,l,null):n.texImage2D(o,s,u,t,i,0,c,l,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),ke(r)?g.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,a,o,p.__webglTexture,0,Oe(r)):(o===e.TEXTURE_2D||o>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&o<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,a,o,p.__webglTexture,s),n.bindFramebuffer(e.FRAMEBUFFER,null)}function we(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=ne(n.stencilBuffer,a),s=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;ke(n)?g.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Oe(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,Oe(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,s,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let a=t[i],o=m.convert(a.format,a.colorSpace),s=m.convert(a.type),c=te(a.internalFormat,o,s,a.normalized,a.colorSpace);ke(n)?g.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Oe(n),c,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,Oe(n),c,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,c,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function Te(t,r,i){let a=r.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(r.depthTexture&&r.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let o=f.get(r.depthTexture);o.__renderTarget=r;let s=a?r.depthTexture.image[0]:r.depthTexture.image;o.__webglTexture&&s.width===r.width&&s.height===r.height||(s.width=r.width,s.height=r.height,r.depthTexture.needsUpdate=!0),a?pe(r.depthTexture,0):fe(r.depthTexture,0);let c=o.__webglTexture,l=Oe(r),u=a?e.TEXTURE_CUBE_MAP_POSITIVE_X+i:e.TEXTURE_2D,d=r.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(r.depthTexture.format===1026)ke(r)?g.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,d,u,c,0,l):e.framebufferTexture2D(e.FRAMEBUFFER,d,u,c,0);else if(r.depthTexture.format===1027)ke(r)?g.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,d,u,c,0,l):e.framebufferTexture2D(e.FRAMEBUFFER,d,u,c,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function Ee(t){let r=f.get(t),i=t.isWebGLCubeRenderTarget===!0;if(r.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(r.__depthDisposeCallback&&r.__depthDisposeCallback(),e){let t=()=>{delete r.__boundDepthTexture,delete r.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),r.__depthDisposeCallback=t}r.__boundDepthTexture=e}if(t.depthTexture&&!r.__autoAllocateDepthBuffer){if(i)for(let e=0;e<6;e++)Te(r.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?Te(r.__webglFramebuffer[0],t,0):Te(r.__webglFramebuffer,t,0)}else if(i){r.__webglDepthbuffer=[];for(let i=0;i<6;i++)if(n.bindFramebuffer(e.FRAMEBUFFER,r.__webglFramebuffer[i]),r.__webglDepthbuffer[i]===void 0)r.__webglDepthbuffer[i]=e.createRenderbuffer(),we(r.__webglDepthbuffer[i],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=r.__webglDepthbuffer[i];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,r.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,r.__webglFramebuffer),r.__webglDepthbuffer===void 0)r.__webglDepthbuffer=e.createRenderbuffer(),we(r.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,i=r.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,i),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,i)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let De=[];function Oe(e){return Math.min(p.maxSamples,e.samples)}function ke(e){let n=f.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function Ae(e){let t=h.render.frame;y.get(e)!==t&&(y.set(e,t),e.update())}function je(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(Kt.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&it(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):at(`WebGLTextures: Unsupported texture color space:`,n)),t}function Me(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(v.width=e.naturalWidth||e.width,v.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(v.width=e.displayWidth,v.height=e.displayHeight):(v.width=e.width,v.height=e.height),v}this.allocateTextureUnit=function(){let e=N;return e>=p.maxTextures&&it(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+p.maxTextures),N+=1,e},this.resetTextureUnits=function(){N=0},this.getTextureUnits=function(){return N},this.setTextureUnits=function(e){N=e},this.setTexture2D=fe,this.setTexture2DArray=function(t,r){let i=f.get(t);t.isRenderTargetTexture===!1&&t.version>0&&i.__version!==t.version?xe(i,t,r):(t.isExternalTexture&&(i.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,i.__webglTexture,e.TEXTURE0+r))},this.setTexture3D=function(t,r){let i=f.get(t);t.isRenderTargetTexture===!1&&t.version>0&&i.__version!==t.version?xe(i,t,r):n.bindTexture(e.TEXTURE_3D,i.__webglTexture,e.TEXTURE0+r)},this.setTextureCube=pe,this.rebindTextures=function(t,n,r){let i=f.get(t);n!==void 0&&Ce(i.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),r!==void 0&&Ee(t)},this.setupRenderTarget=function(t){let r=t.texture,i=f.get(t),a=f.get(r);t.addEventListener(`dispose`,ae),re(t);let o=t.textures,s=t.isWebGLCubeRenderTarget===!0,c=o.length>1;if(c||(a.__webglTexture===void 0&&(a.__webglTexture=e.createTexture()),a.__version=r.version,h.memory.textures++),s){i.__webglFramebuffer=[];for(let t=0;t<6;t++)if(r.mipmaps.length>0){i.__webglFramebuffer[t]=[];for(let n=0;n<r.mipmaps.length;n++)i.__webglFramebuffer[t][n]=e.createFramebuffer()}else i.__webglFramebuffer[t]=e.createFramebuffer()}else{if(r.mipmaps.length>0){i.__webglFramebuffer=[];for(let t=0;t<r.mipmaps.length;t++)i.__webglFramebuffer[t]=e.createFramebuffer()}else i.__webglFramebuffer=e.createFramebuffer();if(c)for(let t=0,n=o.length;t<n;t++){let n=f.get(o[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),h.memory.textures++)}if(t.samples>0&&ke(t)===!1){i.__webglMultisampledFramebuffer=e.createFramebuffer(),i.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,i.__webglMultisampledFramebuffer);for(let n=0;n<o.length;n++){let r=o[n];i.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,i.__webglColorRenderbuffer[n]);let a=m.convert(r.format,r.colorSpace),s=m.convert(r.type),c=te(r.internalFormat,a,s,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),l=Oe(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,l,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,i.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(i.__webglDepthRenderbuffer=e.createRenderbuffer(),we(i.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(s){n.bindTexture(e.TEXTURE_CUBE_MAP,a.__webglTexture),_e(e.TEXTURE_CUBE_MAP,r);for(let n=0;n<6;n++)if(r.mipmaps.length>0)for(let a=0;a<r.mipmaps.length;a++)Ce(i.__webglFramebuffer[n][a],t,r,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,a);else Ce(i.__webglFramebuffer[n],t,r,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);O(r)?A(e.TEXTURE_CUBE_MAP):r.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,r.mipmaps.length-1),n.unbindTexture()}else if(c){for(let r=0,a=o.length;r<a;r++){let a=o[r],s=f.get(a),c=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(c=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(c,s.__webglTexture),_e(c,a),Ce(i.__webglFramebuffer,t,a,e.COLOR_ATTACHMENT0+r,c,0),O(a)&&A(c)}n.unbindTexture()}else{let o=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(o=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(o,a.__webglTexture),_e(o,r),r.mipmaps.length>0)for(let n=0;n<r.mipmaps.length;n++)Ce(i.__webglFramebuffer[n],t,r,e.COLOR_ATTACHMENT0,o,n);else Ce(i.__webglFramebuffer,t,r,e.COLOR_ATTACHMENT0,o,0);O(r)?A(o):r.mipmaps.length>0&&e.texParameteri(o,e.TEXTURE_MAX_LEVEL,r.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&Ee(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let r=0,i=t.length;r<i;r++){let i=t[r];if(O(i)&&i.mipmapsAutoUpdate===!0){let t=ee(e),r=f.get(i).__webglTexture;n.bindTexture(t,r),A(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(ke(t)===!1){let r=t.textures,i=t.width,a=t.height,o=e.COLOR_BUFFER_BIT,s=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,c=f.get(t),l=r.length>1;if(l)for(let t=0;t<r.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,c.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,c.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,c.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,c.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,c.__webglFramebuffer);for(let n=0;n<r.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(o|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(o|=e.STENCIL_BUFFER_BIT)),l){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,c.__webglColorRenderbuffer[n]);let t=f.get(r[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,i,a,0,0,i,a,o,e.NEAREST),_===!0&&(De.length=0,De.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&De.push(s),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,De))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),l)for(let t=0;t<r.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,c.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,c.__webglColorRenderbuffer[t]);let i=f.get(r[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,c.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,i,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,c.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&_){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=Ee,this.setupFrameBufferTexture=Ce,this.useMultisampledRTT=ke,this.dispose=function(){for(let e of C){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?se(t):oe(t))}C.clear(),b.clear()}}function pd(e,t){function n(n,r=``){let i,a=Kt.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if(i=t.get(`WEBGL_compressed_texture_s3tc_srgb`),i!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if(i=t.get(`WEBGL_compressed_texture_s3tc`),i!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if(i=t.get(`WEBGL_compressed_texture_pvrtc`),i!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if(i=t.get(`WEBGL_compressed_texture_etc`),i!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if(i=t.get(`WEBGL_compressed_texture_astc`),i!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if(i=t.get(`EXT_texture_compression_bptc`),i!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if(i=t.get(`EXT_texture_compression_rgtc`),i!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}return{convert:n}}var md=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,hd=`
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

}`,gd=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new ga(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new as({vertexShader:md,fragmentShader:hd,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new V(new Wo(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},_d=class extends lt{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,u=null,d=null,p=null,m=null,h=typeof XRWebGLBinding<`u`,g=new gd,v={},y=t.getContextAttributes(),b=null,x=null,C=[],w=[],T=new I,E=null,A=null,ee=new Ws;ee.viewport=new rn;let te=new Ws;te.viewport=new rn;let ne=[ee,te],j=new Zs,re=null,M=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=C[e];return t===void 0&&(t=new Rn,C[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=C[e];return t===void 0&&(t=new Rn,C[e]=t),t.getGripSpace()},this.getHand=function(e){let t=C[e];return t===void 0&&(t=new Rn,C[e]=t),t.getHandSpace()};function ie(e){let t=w.indexOf(e.inputSource);if(t===-1)return;let n=C[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function ae(){r.removeEventListener(`select`,ie),r.removeEventListener(`selectstart`,ie),r.removeEventListener(`selectend`,ie),r.removeEventListener(`squeeze`,ie),r.removeEventListener(`squeezestart`,ie),r.removeEventListener(`squeezeend`,ie),r.removeEventListener(`end`,ae),r.removeEventListener(`inputsourceschange`,oe);for(let e=0;e<C.length;e++){let t=w[e];t!==null&&(w[e]=null,C[e].disconnect(t))}re=null,M=null,g.reset();for(let e in v)delete v[e];if(e.setRenderTarget(b),p=null,d=null,u=null,r=null,x=null,N.stop(),n.isPresenting=!1,e.setPixelRatio(E),e.setSize(T.width,T.height,!1),A!==null){let e=A.camera;e.fov=A.fov,e.zoom=A.zoom,e.updateProjectionMatrix(),A=null}n.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&it(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&it(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return d===null?p:d},this.getBinding=function(){return u===null&&h&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return m},this.getSession=function(){return r},this.setSession=async function(l){if(r=l,r!==null){if(b=e.getRenderTarget(),r.addEventListener(`select`,ie),r.addEventListener(`selectstart`,ie),r.addEventListener(`selectend`,ie),r.addEventListener(`squeeze`,ie),r.addEventListener(`squeezestart`,ie),r.addEventListener(`squeezeend`,ie),r.addEventListener(`end`,ae),r.addEventListener(`inputsourceschange`,oe),y.xrCompatible!==!0&&await t.makeXRCompatible(),E=e.getPixelRatio(),e.getSize(T),h&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;y.depth&&(o=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=y.stencil?k:O,a=y.stencil?S:_);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};u=this.getBinding(),d=u.createProjectionLayer(s),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),x=new on(d.textureWidth,d.textureHeight,{format:D,type:f,depthTexture:new ma(d.textureWidth,d.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let n={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:i};p=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),x=new on(p.framebufferWidth,p.framebufferHeight,{format:D,type:f,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),N.setContext(r),N.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function oe(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=w.indexOf(n);r>=0&&(w[r]=null,C[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=w.indexOf(n);if(r===-1){for(let e=0;e<C.length;e++)if(e>=w.length){w.push(n),r=e;break}else if(w[e]===null){w[e]=n,r=e;break}if(r===-1)break}let i=C[r];i&&i.connect(n)}}function se(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;g.texture!==null&&(g.depthNear>0&&(t=g.depthNear),g.depthFar>0&&(n=g.depthFar)),j.near=te.near=ee.near=t,j.far=te.far=ee.far=n,(re!==j.near||M!==j.far)&&(r.updateRenderState({depthNear:j.near,depthFar:j.far}),re=j.near,M=j.far),j.layers.mask=e.layers.mask|6,ee.layers.mask=j.layers.mask&-5,te.layers.mask=j.layers.mask&-3;let i=e.parent,a=j.cameras;se(j,i);for(let e=0;e<a.length;e++)se(a[e],i);j.projectionMatrix.copy(ee.projectionMatrix),j.projectionMatrixInverse.copy(ee.projectionMatrixInverse),A===null&&e.isPerspectiveCamera&&(A={camera:e,fov:e.fov,zoom:e.zoom}),ce(e,j,i)};function ce(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=pt*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return j},this.getFoveation=function(){if(d!==null||p!==null)return s},this.setFoveation=function(e){s=e,d!==null&&(d.fixedFoveation=e),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=e)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(j)},this.getCameraTexture=function(e){return v[e]};let le=null;function ue(t,i){if(l=i.getViewerPose(c||a),m=i,l!==null){let t=l.views;p!==null&&(e.setRenderTargetFramebuffer(x,p.framebuffer),e.setRenderTarget(x));let i=!1;t.length!==j.cameras.length&&(j.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(p!==null)a=p.getViewport(r);else{let t=u.getViewSubImage(d,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(x,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(x))}let o=ne[n];o===void 0&&(o=new Ws,o.layers.enable(n),o.viewport=new rn,ne[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(j.matrix.copy(o.matrix),j.matrix.decompose(j.position,j.quaternion,j.scale)),i===!0&&j.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&h){u=n.getBinding();let e=u.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&g.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&h){e.state.unbindTexture(),u=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=v[n];e||(e=new ga,v[n]=e);let t=u.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<C.length;e++){let t=w[e],n=C[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}le&&le(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),m=null}let N=new hc;N.setAnimationLoop(ue),this.setAnimationLoop=function(e){le=e},this.dispose=function(){}}},vd=new ln,yd=new Vt;yd.set(-1,0,0,0,1,0,0,0,1);function bd(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(t,n){n.color.getRGB(t.fogColor.value,ts(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)}function i(e,t,n,r,i){t.isNodeMaterial?t.uniformsNeedUpdate=!1:t.isMeshBasicMaterial?a(e,t):t.isMeshLambertMaterial?(a(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshToonMaterial?(a(e,t),d(e,t)):t.isMeshPhongMaterial?(a(e,t),u(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshStandardMaterial?(a(e,t),f(e,t),t.isMeshPhysicalMaterial&&p(e,t,i)):t.isMeshMatcapMaterial?(a(e,t),m(e,t)):t.isMeshDepthMaterial?a(e,t):t.isMeshDistanceMaterial?(a(e,t),h(e,t)):t.isMeshNormalMaterial?a(e,t):t.isLineBasicMaterial?(o(e,t),t.isLineDashedMaterial&&s(e,t)):t.isPointsMaterial?c(e,t,n,r):t.isSpriteMaterial?l(e,t):t.isShadowMaterial?(e.color.value.copy(t.color),e.opacity.value=t.opacity):t.isShaderMaterial&&(t.uniformsNeedUpdate=!1)}function a(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(vd.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(yd),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function o(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}function s(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}function c(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function l(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function u(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}function d(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}function f(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function p(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}function m(e,t){t.matcap&&(e.matcap.value=t.matcap)}function h(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:i}}function xd(e,t,n,r){let i={},a={};function o(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])}function s(e,n){let o=i[e.id];o===void 0&&(m(e),o=c(e),i[e.id]=o,e.addEventListener(`dispose`,g));let s=n.program;r.updateUBOMapping(e,s);let u=t.render.frame;a[e.id]!==u&&(l(e),a[e.id]=u)}function c(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}function l(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)u(t[n],e,n,a);else u(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function u(t,n,r,i){if(f(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=h(i,!0);d(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else d(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function d(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function f(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)p(i[n],e,n)===!0&&(t=!0);return t}return p(i,r,a)}function p(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function m(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=h(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function h(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?it(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):it(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function g(t){let n=t.target;n.removeEventListener(`dispose`,g),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}function _(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}return{bind:o,update:s,dispose:_}}var Sd=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Cd=null;function wd(){return Cd===null&&(Cd=new Ai(Sd,16,16,te,y),Cd.name=`DFG_LUT`,Cd.minFilter=l,Cd.magFilter=l,Cd.wrapS=i,Cd.wrapT=i,Cd.generateMipmaps=!1,Cd.needsUpdate=!0),Cd}var Td=class{constructor(e={}){let{canvas:t=et(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:c=!1,powerPreference:l=`default`,failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:p=!1,outputBufferType:m=f}=e;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);g=n.getContextAttributes().alpha}else g=a;let v=m,C=new Set([j,ne,ee]),w=new Set([f,_,h,S,b,x]),T=new Uint32Array(4),E=new Int32Array(4),D={textures:[],min:[],max:[],resolution:[]},O=null,k=null,A=[],te=[],re=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let M=this,ie=!1,ae=null,oe=null,se=null,ce=null;this._outputColorSpace=Ue;let le=0,ue=0,N=null,de=-1,fe=null,pe=new rn,me=new rn,he=null,ge=new z(0),_e=0,ve=t.width,ye=t.height,be=1,xe=null,Se=null,Ce=new rn(0,0,ve,ye),we=new rn(0,0,ve,ye),Te=!1,Ee=new Ui,De=new Gi,Oe=!1,ke=!1,Ae=new ln,je=new L,Me=new rn,Ne={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Pe=!1;function Fe(){return N===null?be:1}let P=n;function Ie(e,n){return t.getContext(e,n)}let Le,Re,F,ze,Be,Ve,He,We,Ge,Ke,qe,Je,Ye,Ze,Qe,$e,tt,rt,ot,ct,lt,ut,dt;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:c,powerPreference:l,failIfMajorPerformanceCaveat:u};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r187`),t.addEventListener(`webglcontextlost`,mt,!1),t.addEventListener(`webglcontextrestored`,ht,!1),t.addEventListener(`webglcontextcreationerror`,gt,!1),P===null){let t=`webgl2`;if(P=Ie(t,e),P===null)throw Ie(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}ft()}catch(e){throw t.removeEventListener(`webglcontextlost`,mt,!1),t.removeEventListener(`webglcontextrestored`,ht,!1),t.removeEventListener(`webglcontextcreationerror`,gt,!1),at(`WebGLRenderer: `+e.message),e}function ft(){Le=new Gc(P),Le.init(),lt=new pd(P,Le),Re=new Tc(P,Le,e,lt),F=new dd(P,Le),Re.reversedDepthBuffer&&p&&F.buffers.depth.setReversed(!0),oe=P.createFramebuffer(),se=P.createFramebuffer(),ce=P.createFramebuffer(),ze=new Jc(P),Be=new Gu,Ve=new fd(P,Le,F,Be,Re,lt,ze),He=new Wc(M),We=new gc(P),ut=new Cc(P,We),Ge=new Kc(P,We,ze,ut),Ke=new Xc(P,Ge,We,ut,ze),rt=new Yc(P,Re,Ve),Qe=new Ec(Be),qe=new Wu(M,He,Le,Re,ut,Qe),Je=new bd(M,Be),Ye=new Yu,Ze=new nd(Le),tt=new Sc(M,He,F,Ke,g,s),$e=new ud(M,Ke,Re),dt=new xd(P,ze,Re,F),ot=new wc(P,Le,ze),ct=new qc(P,Le,ze),ze.programs=qe.programs,M.capabilities=Re,M.extensions=Le,M.properties=Be,M.renderLists=Ye,M.shadowMap=$e,M.state=F,M.info=ze}v!==1009&&(re=new Qc(v,t.width,t.height,o,r,i));let pt=new _d(M,P);this.xr=pt,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){let e=Le.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=Le.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return be},this.setPixelRatio=function(e){e!==void 0&&(be=e,this.setSize(ve,ye,!1))},this.getSize=function(e){return e.set(ve,ye)},this.setSize=function(e,n,r=!0){pt.isPresenting?it(`WebGLRenderer: Can't change size while VR device is presenting.`):(ve=e,ye=n,t.width=Math.floor(e*be),t.height=Math.floor(n*be),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),re!==null&&re.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(ve*be,ye*be).floor()},this.setDrawingBufferSize=function(e,n,r){ve=e,ye=n,be=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(v===1009)at(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){it(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}re.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(pe)},this.getViewport=function(e){return e.copy(Ce)},this.setViewport=function(e,t,n,r){e.isVector4?Ce.set(e.x,e.y,e.z,e.w):Ce.set(e,t,n,r),F.viewport(pe.copy(Ce).multiplyScalar(Fe()).round())},this.getScissor=function(e){return e.copy(we)},this.setScissor=function(e,t,n,r){e.isVector4?we.set(e.x,e.y,e.z,e.w):we.set(e,t,n,r),F.scissor(me.copy(we).multiplyScalar(Fe()).round())},this.getScissorTest=function(){return Te},this.setScissorTest=function(e){F.setScissorTest(Te=e)},this.setOpaqueSort=function(e){xe=e},this.setTransparentSort=function(e){Se=e},this.getClearColor=function(e){return e.copy(tt.getClearColor())},this.setClearColor=function(){tt.setClearColor(...arguments)},this.getClearAlpha=function(){return tt.getClearAlpha()},this.setClearAlpha=function(){tt.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(N!==null){let t=N.texture.format;e=C.has(t)}if(e){let e=N.texture.type,t=w.has(e),n=tt.getClearColor(),r=tt.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(T[0]=i,T[1]=a,T[2]=o,T[3]=r,P.clearBufferuiv(P.COLOR,0,T)):(E[0]=i,E[1]=a,E[2]=o,E[3]=r,P.clearBufferiv(P.COLOR,0,E))}else r|=P.COLOR_BUFFER_BIT}t&&(r|=P.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&P.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),ae=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,mt,!1),t.removeEventListener(`webglcontextrestored`,ht,!1),t.removeEventListener(`webglcontextcreationerror`,gt,!1),tt.dispose(),Ye.dispose(),Ze.dispose(),Ve.dispose(),Be.dispose(),He.dispose(),Ke.dispose(),Ge.dispose(),ut.dispose(),dt.dispose(),qe.dispose(),pt.dispose(),pt.removeEventListener(`sessionstart`,Ct),pt.removeEventListener(`sessionend`,wt),Tt.stop()};function mt(e){e.preventDefault(),nt(`WebGLRenderer: Context Lost.`),ie=!0}function ht(){nt(`WebGLRenderer: Context Restored.`),ie=!1;let e=ze.autoReset,t=$e.enabled,n=$e.autoUpdate,r=$e.needsUpdate,i=$e.type;ft(),ze.autoReset=e,$e.enabled=t,$e.autoUpdate=n,$e.needsUpdate=r,$e.type=i}function gt(e){at(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function _t(e){let t=e.target;t.removeEventListener(`dispose`,_t),vt(t)}function vt(e){yt(e),Be.remove(e)}function yt(e){let t=Be.get(e).programs;t!==void 0&&(t.forEach(function(e){qe.releaseProgram(e)}),e.isShaderMaterial&&qe.releaseShaderCache(e))}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=Ne);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=It(e,t,n,r,i);F.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if(c=Ge.getWireframeAttribute(n),c===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;ut.setup(i,r,s,n,c);let h,g=ot;if(c!==null&&(h=We.get(c),g=ct,g.setIndex(h)),i.isMesh)r.wireframe===!0?(F.setLineWidth(r.wireframeLinewidth*Fe()),g.setMode(P.LINES)):g.setMode(P.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),F.setLineWidth(e*Fe()),i.isLineSegments?g.setMode(P.LINES):i.isLineLoop?g.setMode(P.LINE_LOOP):g.setMode(P.LINE_STRIP)}else i.isPoints?g.setMode(P.POINTS):i.isSprite&&g.setMode(P.TRIANGLES);if(i.isBatchedMesh){if(Le.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?We.get(c).bytesPerElement:1,o=Be.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(P,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function bt(e,t,n,r){ae!==null&&e.isNodeMaterial&&ae.setObject(r,e),Oe===!0&&Qe.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,Mt(e,t,r),e.side=0,e.needsUpdate=!0,Mt(e,t,r),e.side=2):Mt(e,t,r)}this.compile=function(e,t,n=null){n===null&&(n=e),ae!==null&&ae.renderStart(e,t,n),k=Ze.get(n),k.init(t),te.push(k),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(k.pushLight(e),e.castShadow&&k.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(k.pushLight(e),e.castShadow&&k.pushShadow(e))}),k.setupLights(),ae!==null&&ae.updateLights(k.state.lightsArray),ke=this.localClippingEnabled,Oe=Qe.init(this.clippingPlanes,ke),Oe===!0&&Qe.setGlobalState(this.clippingPlanes,t),ae!==null&&$e.render(k.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];bt(o,n,t,e),r.add(o)}else bt(i,n,t,e),r.add(i)}}),k=te.pop(),ae!==null&&ae.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=Be.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}Le.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let xt=null;function St(e){xt&&xt(e)}function Ct(){Tt.stop()}function wt(){Tt.start()}let Tt=new hc;Tt.setAnimationLoop(St),typeof self<`u`&&Tt.setContext(self),this.setAnimationLoop=function(e){xt=e,pt.setAnimationLoop(e),e===null?Tt.stop():Tt.start()},pt.addEventListener(`sessionstart`,Ct),pt.addEventListener(`sessionend`,wt),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){at(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(ie===!0)return;ae!==null&&ae.renderStart(e,t);let n=pt.enabled===!0&&pt.isPresenting===!0,r=re!==null&&(N===null||n)&&re.begin(M,N);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),pt.enabled===!0&&pt.isPresenting===!0&&(re===null||re.isCompositing()===!1)&&(pt.cameraAutoUpdate===!0&&pt.updateCamera(t),t=pt.getCamera()),e.isScene===!0&&e.onBeforeRender(M,e,t,N),k=Ze.get(e,te.length),k.init(t),k.state.textureUnits=Ve.getTextureUnits(),te.push(k),Ae.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?De.setFromArrayCamera(t):Ee.setFromProjectionMatrix(Ae,Xe,t.reversedDepth),ke=this.localClippingEnabled,Oe=Qe.init(this.clippingPlanes,ke),O=Ye.get(e,A.length),O.init(),A.push(O),this.info.render.frame++,pt.enabled===!0&&pt.isPresenting===!0){let e=M.xr.getDepthSensingMesh();e!==null&&Et(e,t,-1/0,M.sortObjects)}Et(e,t,0,M.sortObjects),O.finish(),ae!==null&&ae.updateLights(k.state.lightsArray),M.sortObjects===!0&&O.sort(xe,Se),Pe=pt.enabled===!1||pt.isPresenting===!1||pt.hasDepthSensing()===!1,Pe&&tt.addToRenderList(O,e),this.info.autoReset===!0&&this.info.reset(),Oe===!0&&Qe.beginShadows();let i=k.state.shadowsArray;if($e.render(i,e,t),Oe===!0&&Qe.endShadows(),(r&&re.hasRenderPass())===!1){let n=O.opaque,r=O.transmissive;if(k.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)Ot(n,r,e,i[t]);Pe&&tt.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];Dt(O,e,n,n.viewport)}}else r.length>0&&Ot(n,r,e,t),Pe&&tt.render(e),Dt(O,e,t)}N!==null&&ue===0&&(Ve.updateMultisampleRenderTarget(N),Ve.updateRenderTargetMipmap(N)),r&&re.end(M),e.isScene===!0&&e.onAfterRender(M,e,t),ut.resetDefaultState(),de=-1,fe=null,te.pop(),te.length>0?(k=te[te.length-1],Ve.setTextureUnits(k.state.textureUnits),Oe===!0&&Qe.setGlobalState(M.clippingPlanes,k.state.camera)):k=null,A.pop(),O=A.length>0?A[A.length-1]:null,ae!==null&&ae.renderEnd()};function Et(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)k.pushLight(e),e.castShadow&&k.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?De:Ee;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&Me.setFromMatrixPosition(e.matrixWorld).applyMatrix4(Ae);let i=Ke.update(e),a=e.material;a.visible&&O.push(e,i,a,n,Me.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?De:Ee;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=Ke.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),Me.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),Me.copy(e.boundingSphere.center)),Me.applyMatrix4(e.matrixWorld).applyMatrix4(Ae)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&O.push(e,i,c,n,Me.z,s,t)}}else a.visible&&O.push(e,i,a,n,Me.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)Et(i[e],t,n,r)}function Dt(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;k.setupLightsView(n),Oe===!0&&Qe.setGlobalState(M.clippingPlanes,n),r&&F.viewport(pe.copy(r)),i.length>0&&kt(i,t,n),a.length>0&&kt(a,t,n),o.length>0&&kt(o,t,n),F.buffers.depth.setTest(!0),F.buffers.depth.setMask(!0),F.buffers.color.setMask(!0),F.setPolygonOffset(!1)}function Ot(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(k.state.transmissionRenderTarget[r.id]===void 0){let e=Le.has(`EXT_color_buffer_half_float`)||Le.has(`EXT_color_buffer_float`);k.state.transmissionRenderTarget[r.id]=new on(1,1,{generateMipmaps:!0,type:e?y:f,minFilter:d,samples:Math.max(4,Re.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Kt.workingColorSpace})}let a=k.state.transmissionRenderTarget[r.id],o=r.viewport||pe;a.setSize(o.z*M.transmissionResolutionScale,o.w*M.transmissionResolutionScale);let s=M.getRenderTarget(),c=M.getActiveCubeFace(),l=M.getActiveMipmapLevel();M.setRenderTarget(a),M.getClearColor(ge),_e=M.getClearAlpha(),_e<1&&M.setClearColor(0xffffff,.5),M.clear(),Pe&&tt.render(n);let u=M.toneMapping;M.toneMapping=0;let p=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),k.setupLightsView(r),Oe===!0&&Qe.setGlobalState(M.clippingPlanes,r),kt(e,n,r),Ve.updateMultisampleRenderTarget(a),Ve.updateRenderTargetMipmap(a),Le.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,At(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(Ve.updateMultisampleRenderTarget(a),Ve.updateRenderTargetMipmap(a))}M.setRenderTarget(s,c,l),M.setClearColor(ge,_e),p!==void 0&&(r.viewport=p),M.toneMapping=u}function kt(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&At(o,t,n,s,l,c)}}function At(e,t,n,r,i,a){ae!==null&&i.isNodeMaterial&&ae.setObject(e,i),e.onBeforeRender(M,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(M,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,M.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,M.renderBufferDirect(n,t,r,i,e,a),i.side=2):M.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(M,t,n,r,i,a)}function jt(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function Mt(e,t,n){t.isScene!==!0&&(t=Ne);let r=Be.get(e),i=k.state.lights,a=k.state.shadowsArray,o=i.state.version,s=qe.getParameters(e,i.state,a,t,n,k.state.lightProbeGridArray),c=qe.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=He.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,_t),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return Ft(e,s),d}else s.uniforms=qe.getUniforms(e),ae!==null&&e.isNodeMaterial&&ae.build(e,n,s),e.onBeforeCompile(s,M),d=qe.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=Qe.uniform),Ft(e,s),r.needsLights=I(e),r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.lightProbe.value=i.state.probe,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=jt(k.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function Nt(e,t,n,r,i){let a=Be.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=Mt(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}function Pt(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=su.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function Ft(e,t){let n=Be.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function It(e,t,n,r,i){t.isScene!==!0&&(t=Ne),Ve.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=N===null?M.outputColorSpace:N.isXRRenderTarget===!0?N.texture.colorSpace:Kt.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=He.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(N===null||N.isXRRenderTarget===!0)&&(h=M.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=Be.get(r),y=k.state.lights;if(Oe===!0&&(ke===!0||e!==fe)){let t=e===fe&&r.id===de;Qe.setState(r,e,t)}let b=!1,x=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==y.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?b=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==Qe.numPlanes||v.numIntersection!==Qe.numIntersection)?b=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===jt(k.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(x=!0):b=!0:b=!0:(b=!0,v.__version=r.version);let S=v.currentProgram;(b===!0||x===!0)&&(S=x===!0?Nt(r,t,i,s,h):Mt(r,t,i),ae&&r.isNodeMaterial&&ae.onUpdateProgram(r,S,v));let C=!1,w=!1,T=!1,E=S.getUniforms(),O=v.uniforms;if(F.useProgram(S.program)&&(C=!0,w=!0,T=!0),r.id!==de&&(de=r.id,w=!0),C||fe!==e){F.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),E.setValue(P,`projectionMatrix`,e.projectionMatrix),E.setValue(P,`viewMatrix`,e.matrixWorldInverse);let t=E.map.cameraPosition;t!==void 0&&t.setValue(P,je.setFromMatrixPosition(e.matrixWorld)),Re.logarithmicDepthBuffer&&E.setValue(P,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&E.setValue(P,`isOrthographic`,e.isOrthographicCamera===!0),fe!==e&&(fe=e,w=!0,T=!0)}if(v.needsLights&&(y.state.sunShadowMap.length>0&&E.setValue(P,`sunShadowMap`,y.state.sunShadowMap,Ve),y.state.directionalShadowMap.length>0&&E.setValue(P,`directionalShadowMap`,y.state.directionalShadowMap,Ve),y.state.spotShadowMap.length>0&&E.setValue(P,`spotShadowMap`,y.state.spotShadowMap,Ve),y.state.pointShadowMap.length>0&&E.setValue(P,`pointShadowMap`,y.state.pointShadowMap,Ve)),i.isSkinnedMesh){E.setOptional(P,i,`bindMatrix`),E.setOptional(P,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),E.setValue(P,`boneTexture`,e.boneTexture,Ve))}i.isBatchedMesh&&(E.setOptional(P,i,`batchingTexture`),E.setValue(P,`batchingTexture`,i._matricesTexture,Ve),E.setOptional(P,i,`batchingIdTexture`),E.setValue(P,`batchingIdTexture`,i._indirectTexture,Ve),E.setOptional(P,i,`batchingColorTexture`),i._colorsTexture!==null&&E.setValue(P,`batchingColorTexture`,i._colorsTexture,Ve));let A=n.morphAttributes;if((A.position!==void 0||A.normal!==void 0||A.color!==void 0)&&rt.update(i,n,S),(w||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,E.setValue(P,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(O.envMapIntensity.value=t.environmentIntensity),O.dfgLUT!==void 0&&(O.dfgLUT.value=wd()),w){if(E.setValue(P,`toneMappingExposure`,M.toneMappingExposure),v.needsLights&&Lt(O,T),a&&r.fog===!0&&Je.refreshFogUniforms(O,a),Je.refreshMaterialUniforms(O,r,be,ye,k.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=D,t=0;for(let n of k.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,t++);for(let n in e)e[n].length=t;O.probesSH.value=e.textures,O.probesMin.value=e.min,O.probesMax.value=e.max,O.probesResolution.value=e.resolution}su.upload(P,Pt(v),O,Ve)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(su.upload(P,Pt(v),O,Ve),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&E.setValue(P,`center`,i.center),E.setValue(P,`modelViewMatrix`,i.modelViewMatrix),E.setValue(P,`normalMatrix`,i.normalMatrix),E.setValue(P,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];dt.update(n,S),dt.bind(n,S)}}return S}function Lt(e,t){e.ambientLightColor.needsUpdate=t,e.lightProbe.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}function I(e){return e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0}this.getActiveCubeFace=function(){return le},this.getActiveMipmapLevel=function(){return ue},this.getRenderTarget=function(){return N},this.setRenderTargetTextures=function(e,t,n){let r=Be.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),Be.get(e.texture).__webglTexture=t,Be.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=Be.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){N=e,le=t,ue=n;let r=null,i=!1,a=!1;if(e){let o=Be.get(e);if(o.__useDefaultFramebuffer!==void 0){F.bindFramebuffer(P.FRAMEBUFFER,o.__webglFramebuffer),pe.copy(e.viewport),me.copy(e.scissor),he=e.scissorTest,F.viewport(pe),F.scissor(me),F.setScissorTest(he),de=-1;return}if(o.__webglFramebuffer===void 0)Ve.setupRenderTarget(e);else if(o.__hasExternalTextures)Ve.rebindTextures(e,Be.get(e.texture).__webglTexture,Be.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&Be.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);Ve.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=Be.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&Ve.useMultisampledRTT(e)===!1?Be.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,pe.copy(e.viewport),me.copy(e.scissor),he=e.scissorTest}else pe.copy(Ce).multiplyScalar(be).floor(),me.copy(we).multiplyScalar(be).floor(),he=Te;if(n!==0&&(r=oe),F.bindFramebuffer(P.FRAMEBUFFER,r)&&F.drawBuffers(e,r),F.viewport(pe),F.scissor(me),F.setScissorTest(he),i){let r=Be.get(e.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a){let r=t;for(let t=0;t<e.textures.length;t++){let i=Be.get(e.textures[t]);P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=Be.get(e.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,t.__webglTexture,n)}de=-1};function Rt(e){let t=Be.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=Re.textureFormatReadable(e.format),t.__typeReadable=Re.textureTypeReadable(e.type)),t}this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){at(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=Be.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){F.bindFramebuffer(P.FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+s);let u=Rt(o);if(u.__formatReadable===!1){at(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){at(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&P.readPixels(t,n,r,i,lt.convert(c),lt.convert(l),a)}finally{let e=N===null?null:Be.get(N).__webglFramebuffer;F.bindFramebuffer(P.FRAMEBUFFER,e)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=Be.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){F.bindFramebuffer(P.FRAMEBUFFER,c);let o=e.textures[s],l=o.format,u=o.type;e.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+s);let d=Rt(o);if(d.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(d.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let f=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,f),P.bufferData(P.PIXEL_PACK_BUFFER,a.byteLength,P.STREAM_READ),P.readPixels(t,n,r,i,lt.convert(l),lt.convert(u),0),P.bindBuffer(P.PIXEL_PACK_BUFFER,null);let p=N===null?null:Be.get(N).__webglFramebuffer;F.bindFramebuffer(P.FRAMEBUFFER,p);let m=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await st(P,m,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,f),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,a),P.bindBuffer(P.PIXEL_PACK_BUFFER,null),P.deleteBuffer(f),P.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;Ve.setTexture2D(e,0),P.copyTexSubImage2D(P.TEXTURE_2D,n,0,0,o,s,i,a),F.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(h.width*t),s=Math.floor(h.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,l=0,u=0,d=0}r===null?(f=0,p=0,m=0):(f=r.x,p=r.y,m=r.z);let g=lt.convert(t.format),_=lt.convert(t.type),v;t.isData3DTexture?(Ve.setTexture3D(t,0),v=P.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(Ve.setTexture2DArray(t,0),v=P.TEXTURE_2D_ARRAY):(Ve.setTexture2D(t,0),v=P.TEXTURE_2D),F.activeTexture(P.TEXTURE0),F.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,t.flipY),F.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),F.pixelStorei(P.UNPACK_ALIGNMENT,t.unpackAlignment);let y=F.getParameter(P.UNPACK_ROW_LENGTH),b=F.getParameter(P.UNPACK_IMAGE_HEIGHT),x=F.getParameter(P.UNPACK_SKIP_PIXELS),S=F.getParameter(P.UNPACK_SKIP_ROWS),C=F.getParameter(P.UNPACK_SKIP_IMAGES);F.pixelStorei(P.UNPACK_ROW_LENGTH,h.width),F.pixelStorei(P.UNPACK_IMAGE_HEIGHT,h.height),F.pixelStorei(P.UNPACK_SKIP_PIXELS,l),F.pixelStorei(P.UNPACK_SKIP_ROWS,u),F.pixelStorei(P.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=Be.get(e),r=Be.get(t),h=Be.get(n.__renderTarget),g=Be.get(r.__renderTarget);F.bindFramebuffer(P.READ_FRAMEBUFFER,h.__webglFramebuffer),F.bindFramebuffer(P.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Be.get(e).__webglTexture,i,d+n),P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Be.get(t).__webglTexture,a,m+n)),P.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,P.DEPTH_BUFFER_BIT,P.NEAREST);F.bindFramebuffer(P.READ_FRAMEBUFFER,null),F.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||Be.has(e)){let n=Be.get(e),r=Be.get(t);F.bindFramebuffer(P.READ_FRAMEBUFFER,se),F.bindFramebuffer(P.DRAW_FRAMEBUFFER,ce);for(let e=0;e<c;e++)w?P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):P.framebufferTexture2D(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,n.__webglTexture,i),T?P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):P.framebufferTexture2D(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,r.__webglTexture,a),i===0?T?P.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):P.copyTexSubImage2D(v,a,f,p,l,u,o,s):P.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,P.COLOR_BUFFER_BIT,P.NEAREST);F.bindFramebuffer(P.READ_FRAMEBUFFER,null),F.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?P.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?P.compressedTexSubImage3D(v,a,f,p,m,o,s,c,g,h.data):P.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):P.texSubImage2D(P.TEXTURE_2D,a,f,p,o,s,g,_,h);F.pixelStorei(P.UNPACK_ROW_LENGTH,y),F.pixelStorei(P.UNPACK_IMAGE_HEIGHT,b),F.pixelStorei(P.UNPACK_SKIP_PIXELS,x),F.pixelStorei(P.UNPACK_SKIP_ROWS,S),F.pixelStorei(P.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&P.generateMipmap(v),F.unbindTexture()},this.initRenderTarget=function(e){Be.get(e).__webglFramebuffer===void 0&&Ve.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?Ve.setTextureCube(e,0):e.isData3DTexture?Ve.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?Ve.setTexture2DArray(e,0):Ve.setTexture2D(e,0),F.unbindTexture()},this.resetState=function(){le=0,ue=0,N=null,F.reset(),ut.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return Xe}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Kt._getDrawingBufferColorSpace(e),t.unpackColorSpace=Kt._getUnpackColorSpace()}};function Ed(e,t=!1){let n=e[0].index!==null,r=new Set(Object.keys(e[0].attributes)),i=new Set(Object.keys(e[0].morphAttributes)),a={},o={},s=e[0].morphTargetsRelative,c=new Rr;c.morphTargetsRelative=s;let l=0;for(let u=0;u<e.length;++u){let d=e[u],f=0,p=0;if(n!==(d.index!==null))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them.`),null;for(let e in d.attributes){if(!r.has(e))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure "`+e+`" attribute exists among all geometries, or in none of them.`),null;a[e]===void 0&&(a[e]=[]),a[e].push(d.attributes[e]),f++}if(f!==r.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of attributes.`),null;if(s!==d.morphTargetsRelative)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. .morphTargetsRelative must be consistent throughout all geometries.`),null;for(let t in d.morphAttributes){if(!i.has(t))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`.  .morphAttributes must be consistent throughout all geometries.`),null;if(d.morphAttributes[t].length!==e[0].morphAttributes[t].length)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have the same number of morph targets for the "`+t+`" morph attribute.`),null;o[t]===void 0&&(o[t]=[]),o[t].push(d.morphAttributes[t]),p++}if(p!==i.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of morph attributes.`),null;if(t){let e;if(n)e=d.index.count;else if(d.attributes.position!==void 0)e=d.attributes.position.count;else return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. The geometry must have either an index or a position attribute`),null;c.addGroup(l,e,u),l+=e}}if(n){let t=0,n=[];for(let r=0;r<e.length;++r){let i=e[r].index;for(let e=0;e<i.count;++e)n.push(i.getX(e)+t);t+=e[r].attributes.position.count}c.setIndex(n)}for(let e in a){let t=Dd(a[e]);if(!t)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` attribute.`),null;c.setAttribute(e,t)}for(let e in o){let t=o[e][0].length;if(t!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[e]=[];for(let n=0;n<t;++n){let t=[];for(let r=0;r<o[e].length;++r)t.push(o[e][r][n]);let r=Dd(t);if(!r)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` morphAttribute.`),null;c.morphAttributes[e].push(r)}}}return c}function Dd(e){let t,n,r,i=-1,a=0;for(let o=0;o<e.length;++o){let s=e[o];if(t===void 0&&(t=s.array.constructor),t!==s.array.constructor)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes.`),null;if(n===void 0&&(n=s.itemSize),n!==s.itemSize)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes.`),null;if(r===void 0&&(r=s.normalized),r!==s.normalized)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes.`),null;if(i===-1&&(i=s.gpuType),i!==s.gpuType)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes.`),null;a+=s.count*n}let o=new t(a),s=new wr(o,n,r),c=0;for(let t=0;t<e.length;++t){let r=e[t];if(r.isInterleavedBufferAttribute){let e=c/n;for(let t=0,i=r.count;t<i;t++)for(let i=0;i<n;i++){let n=r.getComponent(t,i);s.setComponent(t+e,i,n)}}else o.set(r.array,c);c+=r.count*n}return i!==void 0&&(s.gpuType=i),s}function Od(e,t=1e-4){t=Math.max(t,2**-52);let n={},r=e.getIndex(),i=e.getAttribute(`position`),a=r?r.count:i.count,o=0,s=Object.keys(e.attributes),c=[],l=new Map,u=[],d=[`getX`,`getY`,`getZ`,`getW`],f=t*.5,p=10**Math.log10(1/t),m=f*p;for(let t=0;t<a;t++){let i=r?r.getX(t):t,a=``;for(let t=0,n=s.length;t<n;t++){let n=s[t],r=e.getAttribute(n),o=r.itemSize;for(let e=0;e<o;e++)a+=`${Math.trunc(r[d[e]](i)*p+m)},`}a in n?u.push(n[a]):(c.push(i),n[a]=o,u.push(o),o++)}let h=e.clone();for(let t in e.attributes)h.setAttribute(t,kd(e.attributes[t],c,l));for(let t in e.morphAttributes)h.morphAttributes[t]=e.morphAttributes[t].map(e=>kd(e,c,l));return h.setIndex(u),h}function kd(e,t,n=new Map){let r=e.isInterleavedBufferAttribute,i=r?e.data:e,a=r?i.stride:e.itemSize,o=r?n.get(i):void 0;if(o===void 0){let s=new i.array.constructor(t.length*a);for(let e=0;e<t.length;e++)for(let n=0;n<a;n++)s[e*a+n]=i.array[t[e]*a+n];o=r?new i.constructor(s,a,i.meshPerAttribute):new e.constructor(s,e.itemSize,e.normalized,e.meshPerAttribute),o.setUsage(i.usage),r&&n.set(i,o)}let s=r?new e.constructor(o,e.itemSize,e.offset,e.normalized):o;return s.name=e.name,r||(s.gpuType=e.gpuType),s}var Ad={name:`CopyShader`,uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`},jd=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error(`THREE.Pass: .render() must be implemented in derived pass.`)}dispose(){}},Md=new Gs(-1,1,1,-1,0,1),Nd=new class extends Rr{constructor(){super(),this.setAttribute(`position`,new B([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute(`uv`,new B([0,2,0,0,2,0],2))}},Pd=class{constructor(e){this._mesh=new V(Nd,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,Md)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}},Fd=class extends jd{constructor(e,t=`tDiffuse`){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof as?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=ns.clone(e.uniforms),this.material=new as({name:e.name===void 0?`unspecified`:e.name,defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new Pd(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}},Id=class extends jd{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let r=e.getContext(),i=e.state;i.buffers.color.setMask(!1),i.buffers.depth.setMask(!1),i.buffers.color.setLocked(!0),i.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),i.buffers.stencil.setTest(!0),i.buffers.stencil.setOp(r.REPLACE,r.REPLACE,r.REPLACE),i.buffers.stencil.setFunc(r.ALWAYS,a,0xffffffff),i.buffers.stencil.setClear(o),i.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),i.buffers.color.setLocked(!1),i.buffers.depth.setLocked(!1),i.buffers.color.setMask(!0),i.buffers.depth.setMask(!0),i.buffers.stencil.setLocked(!1),i.buffers.stencil.setFunc(r.EQUAL,1,0xffffffff),i.buffers.stencil.setOp(r.KEEP,r.KEEP,r.KEEP),i.buffers.stencil.setLocked(!0)}},Ld=class extends jd{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}},Rd=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new I);this._width=n.width,this._height=n.height,t=new on(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:y}),t.texture.name=`EffectComposer.rt1`}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name=`EffectComposer.rt2`,this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Fd(Ad),this.copyPass.material.blending=0,this.timer=new Qs}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let t=0,r=this.passes.length;t<r;t++){let r=this.passes[t];if(r.enabled!==!1){if(r.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(t),r.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),r.needsSwap){if(n){let t=this.renderer.getContext(),n=this.renderer.state.buffers.stencil;n.setFunc(t.NOTEQUAL,1,0xffffffff),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),n.setFunc(t.EQUAL,1,0xffffffff)}this.swapBuffers()}Id!==void 0&&(r instanceof Id?n=!0:r instanceof Ld&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new I);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,r=this._height*this._pixelRatio;this.renderTarget1.setSize(n,r),this.renderTarget2.setSize(n,r);for(let e=0;e<this.passes.length;e++)this.passes[e].setSize(n,r)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}},zd=class extends jd{constructor(e,t,n=null,r=null,i=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=r,this.clearAlpha=i,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new z}render(e,t,n){let r=e.autoClear;e.autoClear=!1;let i,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(i=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==1&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(i),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=r}},Bd={name:`LuminosityHighPassShader`,uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new z(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`},Vd=class e extends jd{constructor(e,t=1,n,r){super(),this.strength=t,this.radius=n,this.threshold=r,this.resolution=e===void 0?new I(256,256):new I(e.x,e.y),this.clearColor=new z(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let i=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new on(i,a,{type:y,depthBuffer:!1}),this.renderTargetBright.texture.name=`UnrealBloomPass.bright`,this.renderTargetBright.texture.generateMipmaps=!1;for(let e=0;e<this.nMips;e++){let t=new on(i,a,{type:y,depthBuffer:!1});t.texture.name=`UnrealBloomPass.h`+e,t.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(t);let n=new on(i,a,{type:y,depthBuffer:!1});n.texture.name=`UnrealBloomPass.v`+e,n.texture.generateMipmaps=!1,this.renderTargetsVertical.push(n),i=Math.round(i/2),a=Math.round(a/2)}let o=Bd;this.highPassUniforms=ns.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=r,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new as({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let s=[6,10,14,18,22];i=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let e=0;e<this.nMips;e++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(s[e])),this.separableBlurMaterials[e].uniforms.invSize.value=new I(1/i,1/a),i=Math.round(i/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new L(1,1,1),new L(1,1,1),new L(1,1,1),new L(1,1,1),new L(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=ns.clone(Ad.uniforms),this.blendMaterial=new as({uniforms:this.copyUniforms,vertexShader:Ad.vertexShader,fragmentShader:Ad.fragmentShader,premultipliedAlpha:!0,blending:2,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new z,this._oldClearAlpha=1,this._basic=new gi,this._fsQuad=new Pd(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),r=Math.round(t/2);this.renderTargetBright.setSize(n,r);for(let e=0;e<this.nMips;e++)this.renderTargetsHorizontal[e].setSize(n,r),this.renderTargetsVertical[e].setSize(n,r),this.separableBlurMaterials[e].uniforms.invSize.value=new I(1/n,1/r),n=Math.round(n/2),r=Math.round(r/2)}render(t,n,r,i,a){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();let o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),a&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=r.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=r.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let s=this.renderTargetBright;for(let n=0;n<this.nMips;n++)this._fsQuad.material=this.separableBlurMaterials[n],this.separableBlurMaterials[n].uniforms.colorTexture.value=s.texture,this.separableBlurMaterials[n].uniforms.direction.value=e.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[n]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[n].uniforms.colorTexture.value=this.renderTargetsHorizontal[n].texture,this.separableBlurMaterials[n].uniforms.direction.value=e.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[n]),t.clear(),this._fsQuad.render(t),s=this.renderTargetsVertical[n];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,a&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(r),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=o}_getSeparableBlurMaterial(e){let t=[],n=e/3;for(let r=0;r<e;r++)t.push(.39894*Math.exp(-.5*r*r/(n*n))/n);let r=[],i=[];for(let n=1;n<e;n+=2){let a=t[n],o=n+1<e?t[n+1]:0,s=a+o;r.push((n*a+(n+1)*o)/s),i.push(s)}return new as({defines:{KERNEL_PAIRS:r.length},uniforms:{colorTexture:{value:null},invSize:{value:new I(.5,.5)},direction:{value:new I(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:r},gaussianWeights:{value:i}},vertexShader:`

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

				}`})}_getCompositeMaterial(e){return new as({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}};Vd.BlurDirectionX=new I(1,0),Vd.BlurDirectionY=new I(0,1);var Hd={name:`OutputShader`,uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`},Ud=class extends jd{constructor(){super(),this.isOutputPass=!0,this.uniforms=ns.clone(Hd.uniforms),this.material=new os({name:Hd.name,uniforms:this.uniforms,vertexShader:Hd.vertexShader,fragmentShader:Hd.fragmentShader}),this._fsQuad=new Pd(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},Kt.getTransfer(this._outputColorSpace)===`srgb`&&(this.material.defines.SRGB_TRANSFER=``),this._toneMapping===1?this.material.defines.LINEAR_TONE_MAPPING=``:this._toneMapping===2?this.material.defines.REINHARD_TONE_MAPPING=``:this._toneMapping===3?this.material.defines.CINEON_TONE_MAPPING=``:this._toneMapping===4?this.material.defines.ACES_FILMIC_TONE_MAPPING=``:this._toneMapping===6?this.material.defines.AGX_TONE_MAPPING=``:this._toneMapping===7?this.material.defines.NEUTRAL_TONE_MAPPING=``:this._toneMapping===5&&(this.material.defines.CUSTOM_TONE_MAPPING=``),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};function Wd(){let e=new URLSearchParams(location.search).get(`style`)?.toUpperCase();return e===`B`||e===`C`?e:`A`}var Gd=(()=>{let e=new Uint8Array(256);for(let t=0;t<64;t++){let n=t/63,r=Lt.smoothstep(n,.38,.56),i=Math.round(255*(.62+.38*r));e.set([i,i,i,255],t*4)}let t=new Ai(e,64,1,D);return t.minFilter=l,t.magFilter=l,t.generateMipmaps=!1,t.needsUpdate=!0,t})(),Kd=new WeakSet;function qd(e){Kd.has(e)||(Kd.add(e),e.gradientMap=Gd,e.onBeforeCompile=e=>{e.vertexShader=`varying float vHauteur;
`+e.vertexShader.replace(`#include <project_vertex>`,`#include <project_vertex>
 vHauteur = (modelMatrix * vec4(transformed, 1.0)).y;`),e.fragmentShader=`varying float vHauteur;
`+e.fragmentShader.replace(`#include <opaque_fragment>`,`{
        vec3 vers = normalize(vViewPosition);
        float bord = pow(1.0 - clamp(dot(normal, vers), 0.0, 1.0), 3.0);
        // Ombres teintées : les parties sombres tirent vers le bleu-violet plutôt que vers le gris.
        float lum = dot(outgoingLight, vec3(0.299, 0.587, 0.114));
        float ref = dot(diffuseColor.rgb, vec3(0.299, 0.587, 0.114)) + 1e-3;
        float ombre = clamp(1.0 - lum / ref, 0.0, 1.0);
        outgoingLight = mix(outgoingLight, outgoingLight * vec3(0.82, 0.86, 1.12), ombre * 1.2);
        // Pied des objets un peu plus sombre (au ras de l'eau) : ils se posent sur la mer au lieu de flotter.
        outgoingLight *= mix(0.72, 1.0, smoothstep(-0.3, 1.6, vHauteur));
        // Liseré clair sur les bords, comme un jouet verni.
        outgoingLight += bord * 0.35 * mix(vec3(1.0), diffuseColor.rgb, 0.4);
      }
      #include <opaque_fragment>`)},e.customProgramCacheKey=()=>`doux`,e.needsUpdate=!0)}function Jd(e,t){let n=t.color.clone().multiplyScalar(.42).lerp(new z(1714778),.35),r=.045/Math.max(.2,e.getWorldScale(new L).x),i=new gi({color:n,side:1,fog:!0});i.onBeforeCompile=e=>{e.vertexShader=e.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>\n transformed += normal * ${r.toFixed(4)};`)},i.customProgramCacheKey=()=>`contour${r.toFixed(4)}`;let a=new V(e.geometry,i);a.name=`contour`,a.raycast=()=>{},e.add(a)}var Yd=0,Xd=new WeakMap;function Zd(e,t){t!==`A`&&Yd++%20==0&&e.traverse(e=>{let n=e;if(!n.isMesh||Kd.has(n)||e.name===`contour`)return;Kd.add(n);let r=n.material;if(!r||Array.isArray(r)||!r.isMeshToonMaterial)return;let i=n.geometry;if(!/drapeau|fanion|toile|voile|foc|corde/i.test(n.name+` `+(n.parent?.name??``))&&!i.morphAttributes.position&&i.attributes.normal&&!n.isInstancedMesh){let e=Xd.get(i);if(!e){let t=i.clone();t.deleteAttribute(`normal`),e=Od(t,.001),e.computeVertexNormals(),Xd.set(i,e)}n.geometry=e}qd(r),t!==`C`||r.transparent||n.geometry.morphAttributes.position||n.isInstancedMesh||Jd(n,r)})}var Qd=null;function $d(e,t,n,r){if(r!==`C`){e.render(t,n);return}let i=e.getSize(new I);Qd||(Qd=new Rd(e),Qd.addPass(new zd(t,n)),Qd.addPass(new Vd(i,.35,.5,.82)),Qd.addPass(new Ud)),Qd.setPixelRatio(e.getPixelRatio()),Qd.setSize(i.x,i.y),Qd.render()}function ef(e){return{x:-Math.sin(e),z:-Math.cos(e)}}var tf=3.5,nf=.75,rf=.5,af={nom:`classique`,vitesseMax:16,acceleration:5,deceleration:4,vitesseApresChoc:3,rotation:1.5,rotationMin:.6,freinageVirage:.4,decelerationVirage:4,rayonBateau:2.2,allure:[-.0625,.475,-.2125,0],derive:1,tirantEau:`moyen`,vision:1},of={nom:`éclaireur`,vitesseMax:15,acceleration:9,deceleration:5,vitesseApresChoc:5,rotation:2.3,rotationMin:.7,freinageVirage:.3,decelerationVirage:3,rayonBateau:1.8,allure:[-.0119,.2977,-.2405,.0856],derive:1.15,tirantEau:`faible`,vision:1.35},sf={nom:`galion`,vitesseMax:19,acceleration:2.2,deceleration:1.8,vitesseApresChoc:2,rotation:.65,rotationMin:.5,freinageVirage:.5,decelerationVirage:2.5,rayonBateau:3.4,allure:[-.2744,.5795,-.1015,-.0532],calme:.9,derive:.55,tirantEau:`fort`,vision:.8},cf={classique:af,eclaireur:of,galion:sf};({...af});var lf=1100;function uf(e,t,n){return{x:e,z:t,cap:n,vitesse:0,temps:0,boueesPassees:0,leviers:[]}}function df(e,t){if(!e.variation)return e.angle;let{amplitude:n,periode:r}=e.variation;return e.angle+n*Math.sin(t/r*Math.PI*2)}function ff(e,t,n,r=af){if(!e)return r.calme??1;let i=t-df(e,n),[a,o,s,c]=r.allure,l=a+o*Math.cos(i)+s*Math.cos(2*i);return c!==0&&(l+=c*Math.cos(3*i)),1+e.force*l}function pf(e){if(e>=1)return 0;let t=1-e*e;return t*t}function mf(e,t){if(!e.deplacement)return e;let n=t%e.deplacement.periode;return{x:e.x+e.deplacement.vx*n,z:e.z+e.deplacement.vz*n}}function hf(e,t,n,r=0){let i=0,a=0;for(let o of e){let e=ef(o.angle),s=mf(o,r),c=t-s.x,l=n-s.z;if(o.courbure){let t=o.longueur/2,n=c*e.x+l*e.z,r=Math.abs(n)/t;if(r>=1)continue;let s=o.courbure/o.longueur,u=c*-e.z+l*e.x,d=-s*n,f=Math.sqrt(1+d*d),p=Math.abs(u-s/2*(t*t-n*n))/f/(o.largeur/2);if(p>=1)continue;let m=r<.75?1:pf((r-.75)/.25),h=o.force*pf(p)*m/f;i+=(e.x-e.z*d)*h,a+=(e.z+e.x*d)*h;continue}let u=Math.abs(c*e.x+l*e.z)/(o.longueur/2),d=Math.abs(c*-e.z+l*e.x)/(o.largeur/2);if(u>=1||d>=1)continue;let f=u<.75?1:pf((u-.75)/.25),p=o.force*pf(d)*f;i+=e.x*p,a+=e.z*p}return{x:i,z:a}}function gf(e,t){return e<=0?{x:0,z:0}:{x:e*4.5*Math.sin(t*.8)*Math.sin(t*.23+1),z:e*2.5*Math.sin(t*.55+2)}}function _f(e,t){return e?Math.sin(t/e.periode*Math.PI*2+e.phase):1}function vf(e,t,n){return e.emerge!==void 0&&_f(t,n)<e.emerge}function yf(e,t){let n=t/e.periode*Math.PI*2+e.phase;return e.cercle?{x:e.x+e.ax*Math.cos(n),z:e.z+e.az*Math.sin(n)}:{x:e.x+e.ax*Math.sin(n),z:e.z+e.az*Math.sin(n)}}function bf(e,t){return((t+e.phase)%e.periode+e.periode)%e.periode<e.duree}function xf(e,t){if(!e.sauts||e.sauts.length===0)return e;let n=e.sauts.length,r=(Math.floor((t+e.phase)/e.periode)%n+n)%n;return{x:e.x+e.sauts[r].dx,z:e.z+e.sauts[r].dz}}function Sf(e,t){let n=t%e.periode;return{x:e.x+e.vx*n,z:e.z+e.vz*n}}function Cf(e,t,n,r){let i=e.leviers?.[t];if(!i)return!1;for(let a of[r[t],e.leviersExternes?.[t]])if(a!=null&&n>=a&&n<a+i.duree)return!0;return!1}function wf(e,t,n,r){let i=e.portes?.[t];if(!i||i.cycle&&((n+i.cycle.phase)%i.cycle.periode+i.cycle.periode)%i.cycle.periode<i.cycle.ouverte)return!0;let a=e.leviers??[];for(let i=0;i<a.length;i++)if(a[i].porte===t&&Cf(e,i,n,r))return!0;return!1}function Tf(e,t,n,r){return bf(t,n)?t.levier===void 0||!Cf(e,t.levier,n,r):!1}function Ef(e,t,n,r,i){let a=e.x-t,o=e.z-n,s=Math.hypot(a,o),c=r+i.rayonBateau;return s<c&&s>0&&(e.x=t+a/s*c,e.z=n+o/s*c,e.vitesse=Math.min(e.vitesse,i.vitesseApresChoc),!0)}var Df=1.6;function Of(e,t,n){let r=ef(t.angle),i=t.x-r.x*t.longueur/2,a=t.z-r.z*t.longueur/2,o=Math.max(0,Math.min(t.longueur,(e.x-i)*r.x+(e.z-a)*r.z));return Ef(e,i+r.x*o,a+r.z*o,Df/2,n)}function kf(e,t){return Math.sin(Math.PI*t**(e.catapulte?1.36:.6))*(1-t*.3)}function Af(e,t,n){let r=0,i=0;for(let a of e){let e=t-a.x,o=n-a.z,s=Math.hypot(e,o);if(s>=a.rayon||s===0)continue;let c=s/a.rayon,l=a.force*kf(a,c),u=a.force*.3*(1-c);r+=-o/s*l*a.sens-e/s*u,i+=e/s*l*a.sens-o/s*u}return{x:r,z:i}}var jf=.2,Mf=.3,Nf={faible:.9,moyen:.5,fort:0};function Pf(e,t,n,r,i=af){let a=i;e.temps+=n;let o=e.temps,s=Math.min(1,Math.abs(t)),c=s*s,l=a.vitesseMax*ff(r.vent,e.cap,o,a)*(1-a.freinageVirage*c);if(r.hautsFonds)for(let t of r.hautsFonds)a.tirantEau===`fort`||vf(t,r.maree,o)||Math.hypot(e.x-t.x,e.z-t.z)<t.rayon&&(l*=Nf[a.tirantEau]);if(r.risees)for(let t of r.risees){let n=Sf(t,o),r=Math.hypot(e.x-n.x,e.z-n.z)/t.rayon;r<1&&(l*=1+t.bonus*pf(r))}if(r.aspiration&&(l*=1+r.aspiration),r.tourbillons)for(let t of r.tourbillons){let n=e.x-t.x,r=e.z-t.z,i=Math.hypot(n,r);if(i<t.rayon*(t.catapulte?Mf:jf))l*=.45;else if(t.catapulte&&i<t.rayon){let a=kf(t,i/t.rayon),o=ef(e.cap),s=(-r/i*o.x+n/i*o.z)*t.sens;s>0&&(l*=1+t.catapulte*s*a)}}e.vitesse=e.vitesse<l?Math.min(l,e.vitesse+a.acceleration*n):Math.max(l,e.vitesse-(a.deceleration+a.decelerationVirage*c)*n);let u=Math.min(1,e.vitesse/a.vitesseMax),d=a.rotation*(a.rotationMin+(1-a.rotationMin)*u);e.cap-=Math.max(-1,Math.min(1,t))*d*n;let f=ef(e.cap),p=hf(r.courants,e.x,e.z,o),m=gf(r.houle,o);if(a.derive===1&&!r.tourbillons)e.x+=(f.x*e.vitesse+p.x+m.x)*n,e.z+=(f.z*e.vitesse+p.z+m.z)*n;else{let t=r.tourbillons?Af(r.tourbillons,e.x,e.z):{x:0,z:0};e.x+=(f.x*e.vitesse+(p.x+m.x+t.x)*a.derive)*n,e.z+=(f.z*e.vitesse+(p.z+m.z+t.z)*a.derive)*n}let h=!1;for(let t of r.obstacles)Ef(e,t.x,t.z,t.rayon,a)&&(h=!0);if(r.hautsFonds)for(let t of r.hautsFonds)(a.tirantEau===`fort`||vf(t,r.maree,o))&&Ef(e,t.x,t.z,t.rayon,a)&&(h=!0);if(r.mobiles)for(let t of r.mobiles){let n=yf(t,o);Ef(e,n.x,n.z,t.rayon,a)&&(h=!0)}if(r.dangers)for(let t of r.dangers){if(!Tf(r,t,o,e.leviers))continue;let i=xf(t,o);if(t.eclabousse){let r=Math.hypot(e.x-i.x,e.z-i.z);if(r>=t.rayon+a.rayonBateau)continue;if(bf(t,o-n))e.vitesse*=1-rf*n;else{let n=Math.max(0,Math.min(1,(r-tf)/Math.max(1e-6,t.rayon+a.rayonBateau-tf)));e.vitesse*=1-(nf+-.55*n),h=!0}}else Ef(e,i.x,i.z,t.rayon,a)&&(h=!0)}r.leviers&&r.leviers.forEach((t,n)=>{e.leviers[n]===void 0&&Math.hypot(e.x-t.x,e.z-t.z)<t.rayon+a.rayonBateau&&(e.leviers[n]=o)}),r.portes&&r.portes.forEach((t,n)=>{!wf(r,n,o,e.leviers)&&Of(e,t,a)&&(h=!0)});let g=Math.hypot(e.x,e.z);g>lf&&(e.x*=lf/g,e.z*=lf/g,e.vitesse=Math.min(e.vitesse,a.vitesseApresChoc),h=!0);let _=r.bouees[e.boueesPassees];return _&&Math.hypot(e.x-_.x,e.z-_.z)<_.rayon&&e.boueesPassees++,h}var Ff={bras:8,anneau:34};function If(e){let t=e.face??0,n={x:Math.sin(t),z:Math.cos(t)},r={x:n.z,z:-n.x},i=e.rayon+Ff.bras,a=Math.sqrt(Ff.anneau*Ff.anneau-i*i),o=e.x-n.x*a,s=e.z-n.z*a,c=Math.atan2(i,a),l=2*Math.PI-2*c,u=Math.ceil(l*Ff.anneau/(Ff.bras*.8)),d=[];for(let e=0;e<=u;e++){let t=c+l*e/u,i=Math.cos(t),a=Math.sin(t);d.push({x:o+Ff.anneau*(i*n.x+a*r.x),z:s+Ff.anneau*(i*n.z+a*r.z),rayon:Ff.bras})}return{cx:o,cz:s,u:n,v:r,h:a,ouverture:c,bras:d}}function Lf(e,t,n){if(e.boueesPassees<t.bouees.length)return!1;if(n.face===void 0)return Math.hypot(e.x-n.x,e.z-n.z)<n.rayon;let r=Math.sin(n.face),i=Math.cos(n.face),a=e.x-n.x,o=e.z-n.z;if(a*r+o*i>0)return!1;let s=a+r*Math.sqrt(Ff.anneau**2-(n.rayon+Ff.bras)**2),c=o+i*Math.sqrt(Ff.anneau**2-(n.rayon+Ff.bras)**2);return Math.hypot(s,c)<Ff.anneau}function Rf(e,t,n){return t.bouees[e.boueesPassees]??n}function zf(e,t,n){return Bf(Math.atan2(-(t-e.x),-(n-e.z))-e.cap)}function Bf(e){let t=e;for(;t>Math.PI;)t-=Math.PI*2;for(;t<-Math.PI;)t+=Math.PI*2;return t}var Vf=`<svg class="etoile-svg" viewBox="0 0 24 24" aria-hidden="true"><use href="#etoile-ronde"/></svg>`,Hf=104,Uf=84,Wf=96,Gf=130,Kf=118,qf={tronc:170,gauche:88,droite:252},Jf=70,Yf=`http://www.w3.org/2000/svg`,Xf=27,Zf=22,Qf=[-55,45,-40,60,-60,30,-45,55,-30,40];function $f(e,t){let n=document.createElementNS(Yf,e);for(let[e,r]of Object.entries(t))n.setAttribute(e,String(r));return n}var ep=`<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="11" width="14" height="10" rx="2.5"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg>`;function tp(e,t){let n=Array(e.length).fill(0),r=Array(e.length).fill(0),i=Array(e.length).fill(`tronc`),a=[],o={tronc:0},s={tronc:0,gauche:0,droite:0},c=`tronc`;e.forEach((l,u)=>{if(l.ancre!==void 0)return;let d=t.find(e=>e.premiere===u);if(d){let e=d.route??`tronc`;if(e!==`tronc`&&o[e]===void 0&&(o[e]=o.tronc),e===`tronc`&&c!==`tronc`&&(o.tronc=Math.max(o.tronc,o.gauche??0,o.droite??0)),c=e,u>0){let e=c===`tronc`?Wf:Gf;a.push({u:o[c]+10+(e-Wf)/2,chapitre:d}),o[c]+=e+30}}let f=o[c],p=e.map((e,t)=>e.ancre===u?t:-1).filter(e=>e>=0),m=s[c]++;if(c===`tronc`){let e=Qf[m%Qf.length];r[u]=170+e,n[u]=f,p.forEach((t,i)=>{r[t]=170-Math.sign(e)*(100-i%2*18),n[t]=f+i*Uf}),f+=Math.max(Hf,p.length*Uf)}else{let e=m%2==0?-24:24;r[u]=qf[c]+e,n[u]=f,f+=Kf,p.forEach(t=>{r[t]=qf[c]-e*1.4,n[t]=f-Kf*.1,i[t]=c,f+=Kf*.9})}i[u]=c,o[c]=f});let l=160+Math.max(o.tronc,o.gauche??0,o.droite??0)-Hf,u=e=>l-Jf-e;return{points:e.map((e,t)=>({x:r[t],y:u(n[t])})),pistes:i,bannieres:a.map(e=>({y:u(e.u),chapitre:e.chapitre})),hauteur:l}}function np(e,t){return tp(e,t)}function rp(e,t,n,r){let{points:i,pistes:a,bannieres:o,hauteur:s}=tp(t,n);e.innerHTML=``,e.style.height=`${s}px`;let c=t.map((e,t)=>e.ancre===void 0?t:-1).filter(e=>e>=0),l=$f(`svg`,{width:340,height:s,viewBox:`0 0 340 ${s}`,class:`carte-fond`}),u=$f(`mask`,{id:`carte-masque`,maskUnits:`userSpaceOnUse`,x:0,y:0,width:340,height:s});u.append($f(`rect`,{width:340,height:s,fill:`#fff`})),t.forEach((e,t)=>{u.append($f(`circle`,{cx:i[t].x,cy:i[t].y,r:e.ancre===void 0?Xf:Zf,fill:`#000`}))});let d=$f(`defs`,{});d.append(u);let f=$f(`g`,{mask:`url(#carte-masque)`});l.append(d,f),t.forEach((e,t)=>{if(e.ancre===void 0||e.cache)return;let n=i[e.ancre],r=i[t];f.append($f(`path`,{d:`M${n.x} ${n.y} Q${(n.x+r.x)/2} ${Math.min(n.y,r.y)+10}, ${r.x} ${r.y}`,fill:`none`,stroke:e.ouvert?`rgba(255,255,255,0.8)`:`rgba(255,255,255,0.35)`,"stroke-width":3,"stroke-dasharray":`1 9`,"stroke-linecap":`round`}))});let p=c.find(e=>t[e].ouvert&&!t[e].fini)??-1;c.forEach((e,n)=>{if(t[e].cache)return;let r=t[e].liens??(n>0?[c[n-1]]:[]);for(let n of r){let r=i[n],a=i[e],o=(a.y-r.y)/2;f.append($f(`path`,{d:`M${r.x} ${r.y} C${r.x} ${r.y+o}, ${a.x} ${a.y-o}, ${a.x} ${a.y}`,fill:`none`,stroke:t[e].ouvert?`#fff`:`rgba(255,255,255,0.55)`,"stroke-width":t[e].ouvert?5:4,"stroke-dasharray":`2 12`,"stroke-linecap":`round`}))}}),e.append(l);for(let{y:t,chapitre:n}of o){let r=document.createElement(`div`);r.className=`banniere-chapitre`,n.ouvert||r.classList.add(`ferme`),n.route&&r.classList.add(n.route),r.style.top=`${t}px`;for(let e of[`g`,`d`]){let t=document.createElement(`i`);t.className=`clou ${e}`,r.append(t)}let i=document.createElement(`strong`),[a,...o]=n.titre.split(` · `),s=document.createElement(`em`);s.textContent=a,o.length>0&&(s.className=`avec-nom`),i.append(s,o.join(` · `));let c=document.createElement(`span`);n.ouvert||(c.innerHTML=ep),c.append(n.sousTitre),r.append(i,c),e.append(r)}let m=null,h=0;return t.forEach((t,n)=>{let o=t.ancre!==void 0;o||h++;let s=i[n],c=document.createElement(`button`);if(c.type=`button`,c.className=`carte-niveau`,o&&c.classList.add(`bonus`),a[n]!==`tronc`&&c.classList.add(`route`),t.fini&&c.classList.add(`fini`),n===p&&c.classList.add(`en-cours`),c.disabled=!t.ouvert,t.cache&&c.classList.add(`cache`),c.style.left=`${s.x}px`,c.style.top=`${s.y}px`,c.setAttribute(`aria-label`,`${o?`Île bonus`:`Niveau ${h}`} : ${t.nom}${t.ouvert?``:` (verrouillé)`}`),!t.ouvert){let e=document.createElement(`span`);e.className=`cadenas-etape`,e.innerHTML=ep,c.append(e)}if(t.fini){let e=document.createElement(`span`);e.className=`etoiles-etape`,e.innerHTML=Vf.repeat(t.etoiles)+`<span class="vide">${Vf.repeat(3-t.etoiles)}</span>`,c.append(e)}if(t.ouvert){let e=document.createElement(`span`);if(e.className=`nom-etape`,!o){let t=document.createElement(`b`);t.className=`numero-etape`,t.textContent=String(h),e.append(t)}e.append(t.nom),c.append(e)}n===p&&(m=c),c.addEventListener(`click`,()=>r(n)),e.append(c)}),m}var ip=new L;function ap(e,t,n,r,i,a){let o=2*Math.PI*i/4,s=Math.max(a-2*i,0),c=Math.PI/4;ip.copy(t),ip[r]=0,ip.normalize();let l=.5*o/(o+s),u=1-ip.angleTo(e)/c;return Math.sign(ip[n])===1?u*l:s/(o+s)+l+l*(1-u)}var op=class e extends _a{constructor(e=1,t=1,n=1,r=2,i=.1){let a=r*2+1;if(i=Math.min(e/2,t/2,n/2,i),super(1,1,1,a,a,a),this.type=`RoundedBoxGeometry`,this.parameters={width:e,height:t,depth:n,segments:r,radius:i},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let s=new L,c=new L,l=new L(e,t,n).divideScalar(2).subScalar(i),u=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,p=u.length/6,m=new L,h=.5/a;for(let r=0,a=0;r<u.length;r+=3,a+=2)switch(s.fromArray(u,r),c.copy(s),c.x-=Math.sign(c.x)*h,c.y-=Math.sign(c.y)*h,c.z-=Math.sign(c.z)*h,c.normalize(),u[r+0]=l.x*Math.sign(s.x)+c.x*i,u[r+1]=l.y*Math.sign(s.y)+c.y*i,u[r+2]=l.z*Math.sign(s.z)+c.z*i,d[r+0]=c.x,d[r+1]=c.y,d[r+2]=c.z,Math.floor(r/p)){case 0:m.set(1,0,0),f[a+0]=ap(m,c,`z`,`y`,i,n),f[a+1]=1-ap(m,c,`y`,`z`,i,t);break;case 1:m.set(-1,0,0),f[a+0]=1-ap(m,c,`z`,`y`,i,n),f[a+1]=1-ap(m,c,`y`,`z`,i,t);break;case 2:m.set(0,1,0),f[a+0]=1-ap(m,c,`x`,`z`,i,e),f[a+1]=ap(m,c,`z`,`x`,i,n);break;case 3:m.set(0,-1,0),f[a+0]=1-ap(m,c,`x`,`z`,i,e),f[a+1]=1-ap(m,c,`z`,`x`,i,n);break;case 4:m.set(0,0,1),f[a+0]=1-ap(m,c,`x`,`y`,i,e),f[a+1]=1-ap(m,c,`y`,`x`,i,t);break;case 5:m.set(0,0,-1),f[a+0]=ap(m,c,`x`,`y`,i,e),f[a+1]=1-ap(m,c,`y`,`x`,i,t)}}static fromJSON(t){return new e(t.width,t.height,t.depth,t.segments,t.radius)}},sp={sable:0xffd98a,herbe:5031996,herbe2:2402376,tronc:0xa8683a,feuille:3984198,feuille2:2074172,rocher:0x9aa4c4,bois:0xc08850,rouge:0xee3a2c,arrivee:0xffd21a,bouee:0xff7417,boueePassee:3134300},cp={beau:{ciel:[1340648,5223679,0xb5e6ff],soleil:0xfff0d2,soleilForce:2.7,hemisphere:1.1,mer:{profond:350408,clair:1367248,ecume:0xffffff},brouillard:[150,560],vagues:1,nuages:0xffffff},gris:{ciel:[5210030,9417682,0xc9dbe8],soleil:0xeef2f6,soleilForce:1.7,hemisphere:1.1,mer:{profond:1332890,clair:2274484,ecume:0xf2f8fb},brouillard:[110,460],vagues:1.4,nuages:0xdde4ea},tempete:{ciel:[1714240,3493234,6980256],soleil:0xbfd0e6,soleilForce:1.1,hemisphere:1,mer:{profond:799840,clair:1538696,ecume:0xe2ecf4},brouillard:[60,330],vagues:1.8,nuages:8753824},brume:{ciel:[9414328,0xc3d2dc,0xdde6ec],soleil:0xf4f6f8,soleilForce:1.6,hemisphere:1.25,mer:{profond:2384526,clair:3979958,ecume:0xf4f8fa},brouillard:[18,120],vagues:.7,nuages:0xe8eef2},aube:{ciel:[8039152,0xf6bed6,0xffe6bf],soleil:0xffd2a4,soleilForce:2.3,hemisphere:1.15,mer:{profond:3107536,clair:5234902,ecume:0xfff8f2},brouillard:[140,540],vagues:.9,nuages:0xffdbe6},couchant:{ciel:[3423386,0xe8687c,0xff9a4a],soleil:0xffaa5e,soleilForce:2.4,hemisphere:1.05,mer:{profond:2245786,clair:3126978,ecume:0xfff0e2},brouillard:[140,540],vagues:1,nuages:0xffb08e},nuit:{ciel:[726342,2505350,5926068],soleil:0xcad9ff,soleilForce:1.6,hemisphere:1.25,mer:{profond:732268,clair:1937332,ecume:0xe2eaff},brouillard:[130,500],vagues:.9,nuages:6976680}},lp=new L(.55,.6,.3).normalize(),up={aube:[-.75,.2,.62],couchant:[.8,.15,-.58],nuit:[.35,.55,-.75]};function dp(e){let t=up[e]??[.55,.6,.3];lp.set(t[0],t[1],t[2]).normalize()}function fp(e){return e===`beau`||e===`aube`||e===`couchant`||e===`nuit`}var pp=1;function mp(e){pp=e}var hp=[[.7,.055,.8,1.1,.35],[.42,.09,-.6,.9,1.7],[.24,.16,.2,-1.6,2.3],[.14,.27,-1.2,.4,.9]].map(([e,t,n,r,i])=>{let a=Math.hypot(n,r);return[e,t,n/a,r/a,i]}),gp=.18,_p=4,vp=[];function yp(e,t){return t>=1?0:e*gp*(1-t)**2}var bp=14;function xp(e,t){return[e+bp*(Math.sin(t*.019+1.3)+.5*Math.sin(e*.033+2.1)),t+bp*(Math.sin(e*.017+.4)+.5*Math.sin(t*.031+4.2))]}var Sp=`p = p + ${bp.toFixed(1)} * vec2(sin(p.y * 0.019 + 1.3) + 0.5 * sin(p.x * 0.033 + 2.1), sin(p.x * 0.017 + 0.4) + 0.5 * sin(p.y * 0.031 + 4.2));`;function Cp(e,t,n){let[r,i]=xp(e,t),a=0;for(let[e,t,o,s,c]of hp)a+=e*Math.sin(t*(r*o+i*s)+n*c);return a*pp-wp(e,t)}function wp(e,t){let n=0;for(let r of vp){let i=Math.hypot(e-r.x,t-r.z)/r.rayon;i<1&&(n+=r.profondeur*(1-i)**2)}return n}var Tp=(()=>{let e=new Ai(new Uint8Array([150,150,150,255,205,205,205,255,255,255,255,255]),3,1,D);return e.minFilter=o,e.magFilter=o,e.generateMipmaps=!1,e.needsUpdate=!0,e})();function U(e){let{roughness:t,metalness:n,...r}=e;return new ss({...r,gradientMap:Tp})}var Ep=(()=>{let e=new Ai(new Uint8Array([128,128,128,255,178,178,178,255,228,228,228,255,255,255,255,255]),4,1,D);return e.minFilter=l,e.magFilter=l,e.generateMipmaps=!1,e.needsUpdate=!0,e})();function Dp(){let e=new ss({vertexColors:!0,gradientMap:Ep});return e.onBeforeCompile=e=>{e.fragmentShader=e.fragmentShader.replace(`#include <opaque_fragment>`,`{ float lisere = 1.0 - clamp(dot(normalize(normal), normalize(vViewPosition)), 0.0, 1.0);
         outgoingLight += vec3(1.0, 0.95, 0.85) * pow(lisere, 3.0) * 0.2; }
       #include <opaque_fragment>`)},e}var Op=(()=>{let e=Dp();return e.userData.partage=!0,e})(),kp=new z,Ap=new z,jp=class{morceaux=[];ajouter(e,t,n,r,i=.8){let a=(e.index?e.toNonIndexed():e.clone()).applyMatrix4(n);for(let e of Object.keys(a.attributes))e!==`position`&&e!==`normal`&&a.deleteAttribute(e);let o=a.attributes.position,s=1/0,c=-1/0;for(let e=0;e<o.count;e++){let t=o.getY(e);t<s&&(s=t),t>c&&(c=t)}let l=kp.setHex(t),u=r===void 0?l.clone().lerp(new z(0xffffff),.08):new z(r),d=new Float32Array(o.count*3);for(let e=0;e<o.count;e++){let t=c>s?(o.getY(e)-s)/(c-s):1;Ap.copy(l).lerp(u,t).multiplyScalar(i+(1-i)*Math.min(1,t*1.6)),d[e*3]=Ap.r,d[e*3+1]=Ap.g,d[e*3+2]=Ap.b}a.setAttribute(`color`,new wr(d,3)),this.morceaux.push(a)}maillages(e=Op){if(!this.morceaux.length)return[];let t=Ed(this.morceaux);return this.morceaux.forEach(e=>e.dispose()),this.morceaux.length=0,t?[new V(t,e)]:[]}},Mp=new ln,Np=new Rt,Pp=new yn,Fp=new L,Ip=new L;function W(e,t,n,r=0,i=0,a=0,o=1,s=1,c=1){return Mp.compose(Fp.set(e,t,n),Np.setFromEuler(Pp.set(r,i,a)),Ip.set(o,s,c))}function G(e,t){return new ln().multiplyMatrices(e,t)}function Lp(e,t,n=0){let r=.09*Math.sin(e*3+t)+.05*Math.sin(e*7+t*2);return 1+(n>0?r*Math.min(1,1.5/(.14*n)):r)}function Rp(e){return(e-.8)/1.13}var zp=class{objet;materiau;nuages;matNuages;eclair;eclairDemande=!1;finEclair=-1;flashPrecedent=0;constructor(){this.objet=new R,this.materiau=new as({side:1,depthWrite:!1,fog:!1,uniforms:{uHaut:{value:new z},uMilieu:{value:new z},uHorizon:{value:new z},uSoleil:{value:new z},uDir:{value:lp},uSoleilVisible:{value:1},uFlash:{value:0},uNuit:{value:0},uEclairDir:{value:new L(0,.3,-1).normalize()}},vertexShader:`varying vec3 vDir;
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
          // Éclair : tout le ciel pâlit, beaucoup plus autour de l'éclair (lueur bleu lavande).
          float pres = max(dot(d, uEclairDir), 0.0);
          c = mix(c, vec3(0.86, 0.88, 1.0), uFlash * (0.35 + 0.65 * pow(pres, 6.0)));
          gl_FragColor = vec4(c, 1.0);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }`});let e=new V(new Jo(800,32,16),this.materiau);e.renderOrder=-1,e.frustumCulled=!1,this.objet.add(e),this.matNuages=new as({fog:!1,uniforms:{uLumiere:{value:new z},uOmbre:{value:new z},uBord:{value:new z},uDir:{value:lp},uFlash:{value:0}},vertexShader:`attribute float aHaut; varying vec3 vN; varying vec3 vP; varying float vH;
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
          c = mix(c, vec3(0.92, 0.93, 1.0), uFlash * 0.55);
          gl_FragColor = vec4(c, 1.0);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }`});let t=[],n=e=>{let t=Math.sin(e*127.1+311.7)*43758.5453;return t-Math.floor(t)};for(let e=0;e<14;e++){let r=e/14*Math.PI*2+Math.sin(e*7.3)*.2,i=480+e%3*70,a=[],o=5+e%3,s=(o-1)/2;for(let t=0;t<o;t++){let r=10+(1-Math.abs(t-s)/(s+1.2))*13+n(e*13+t)*4;a.push([(t-s)*15+(n(e*7+t)-.5)*5,r*.3,(n(e*5+t)-.5)*10,r])}let c=2+e%2;for(let t=0;t<c;t++){let r=11+n(e*3+t+50)*6;a.push([(t-(c-1)/2)*16+(n(e+t*9)-.5)*8,13+r*.45,(n(e*2+t)-.5)*6,r])}let l=Ed(a.map(([e,t,n,r])=>new Jo(r,16,12).translate(e,t,n))),u=l.attributes.position,d=new Float32Array(u.count);for(let e=0;e<u.count;e++){let t=u.getY(e);t<0&&(t*=.22),u.setY(e,t),d[e]=Math.min(1,Math.max(0,(t+3)/38))}l.setAttribute(`aHaut`,new wr(d,1)),l.deleteAttribute(`uv`),l.applyMatrix4(new ln().makeTranslation(Math.sin(r)*i,52+e%4*20,-Math.cos(r)*i).multiply(new ln().makeRotationY(-r)).multiply(new ln().makeScale(1,.78,1))),t.push(l)}this.nuages=new V(Ed(t),this.matNuages),this.nuages.frustumCulled=!1,this.objet.add(this.nuages);let r=new Rr;r.setAttribute(`position`,new wr(new Float32Array(432),3)),r.setAttribute(`color`,new wr(new Float32Array(576),4)),this.eclair=new V(r,new gi({vertexColors:!0,transparent:!0,blending:2,depthWrite:!1,fog:!1,side:2})),this.eclair.frustumCulled=!1,this.eclair.visible=!1,this.objet.add(this.eclair)}ambiance(e){let t=cp[e],n=this.materiau.uniforms;n.uHaut.value.setHex(t.ciel[0]),n.uMilieu.value.setHex(t.ciel[1]),n.uHorizon.value.setHex(t.ciel[2]),n.uSoleil.value.setHex(t.soleil),n.uSoleilVisible.value=fp(e)?1:e===`gris`||e===`brume`?.25:0,n.uNuit.value=+(e===`nuit`);let r=this.matNuages.uniforms;r.uLumiere.value.setHex(t.nuages),r.uOmbre.value.setHex(t.nuages).lerp(new z(e===`tempete`||e===`nuit`?t.ciel[0]:t.ciel[1]),e===`tempete`?.5:.55).lerp(new z(9209560),e===`nuit`||e===`tempete`?0:.18).multiplyScalar(e===`tempete`?.8:.9),r.uBord.value.setHex(t.soleil).multiplyScalar(e===`nuit`?1.6:fp(e)?1:.35),this.nuages.position.y=e===`tempete`?-25:e===`gris`?-12:0,this.nuages.scale.setScalar(fp(e)?1:1.35)}flash(e){this.materiau.uniforms.uFlash.value=e,this.matNuages.uniforms.uFlash.value=e,e>0&&this.flashPrecedent===0&&(this.eclairDemande=!0),this.flashPrecedent=e}dessinerEclair(){let e=Math.random()*Math.PI*2,t=Math.sin(e),n=-Math.cos(e),r=Math.cos(e),i=Math.sin(e),a=[],o=0;for(let e=0;e<=8;e++)a.push([o,150-e*19]),o+=(Math.random()-.5)*26+(e%2?7:-7);let s=3+Math.floor(Math.random()*2),c=Math.random()<.5?-1:1,l=[a[s]];for(let e=1;e<=3;e++)l.push([a[s][0]+c*e*(9+Math.random()*6),a[s][1]-e*14]);let u=this.eclair.geometry.attributes.position,d=this.eclair.geometry.attributes.color,f=0,p=(e,a,o,s,c,l)=>{for(let p=0;p+1<e.length;p++){let[m,h]=e[p],[g,_]=e[p+1],v=a*(1-p/e.length*.5),y=a*(1-(p+1)/e.length*.5),b=[[m-v,h],[m+v,h],[g+y,_],[m-v,h],[g+y,_],[g-y,_]];for(let[e,a]of b)u.setXYZ(f,t*400+r*e,a,n*400+i*e),d.setXYZW(f,o,s,c,l),f++}};p(a,6,.45,.5,.95,.45),p(l,4,.45,.5,.95,.35),p(a,1.3,1,1,1,1),p(l,.9,1,1,1,.9),this.eclair.geometry.setDrawRange(0,f),u.needsUpdate=!0,d.needsUpdate=!0,this.materiau.uniforms.uEclairDir.value.set(t*400+r*a[4][0],80,n*400+i*a[4][0]).normalize()}miseAJour(e,t){this.objet.position.set(e.position.x,0,e.position.z),this.nuages.rotation.y=t*.004,this.eclairDemande&&(this.eclairDemande=!1,t>this.finEclair&&this.dessinerEclair(),this.finEclair=t+.32),this.eclair.visible=t<this.finEclair,this.eclair.visible&&(this.eclair.material.opacity=this.flashPrecedent>0?1:.4)}},Bp={classique:[3,1.25],eclaireur:[2.5,.85],galion:[4.9,1.95]},Vp=760,Hp=128,Up=96,Wp=.15,Gp=e=>Vp/2*Wp*2/e;function Kp(e){let t=Vp/2,n=n=>{let r=n/e*2-1;return t*(Wp*r+.85*r*r*r)},r=new Float32Array((e+1)*(e+1)*3);for(let t=0;t<=e;t++)for(let i=0;i<=e;i++){let a=(t*(e+1)+i)*3;r[a]=n(i),r[a+2]=n(t)}let i=new Uint32Array(e*e*6),a=0;for(let t=0;t<e;t++)for(let n=0;n<e;n++){let r=t*(e+1)+n,o=r+e+1;i.set([r,o,r+1,r+1,o,o+1],a),a+=6}let o=new Rr;return o.setAttribute(`position`,new wr(r,3)),o.setIndex(new wr(i,1)),o}var qp=48,Jp=8,Yp=12,Xp=16,Zp=1.8,Qp=class{points=[];ajouter(e,t,n){let r=this.points[this.points.length-1];r&&(n<r.t||Math.hypot(e-r.x,t-r.z)>30)&&(this.points.length=0);let i=this.points[this.points.length-1];if(!i||n-i.t>=.2){let r=i?Math.hypot(e-i.x,t-i.z)/Math.max(n-i.t,.001):0;this.points.push({x:e,z:t,t:n,v:r})}for(;this.points.length>0&&n-this.points[0].t>Zp;)this.points.shift()}vider(){this.points.length=0}envoyer(e,t,n,r,i){let a=this.points,o=a.length?a[a.length-1].v:0;e[0].set(t,n,0,o);let s=1;for(let t=a.length-1;t>=0&&s<Xp;t--,s++)e[s].set(a[t].x,a[t].z,r-a[t].t,a[t].v);let c=1/0,l=-1/0,u=1/0,d=-1/0,f=0;for(let t=0;t<s;t++){let n=e[t];c=Math.min(c,n.x),l=Math.max(l,n.x),u=Math.min(u,n.y),d=Math.max(d,n.y),f=Math.max(f,.7+.36*n.w*n.z)}return i.set((c+l)/2,(u+d)/2,Math.hypot(l-c,d-u)/2+f+2.5),a.length?s:0}};function $p(e){return`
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
          float vie = 1.0 - clamp(age / ${Zp.toFixed(2)}, 0.0, 1.0);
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
        }`}var em=hp.map(([e,t,n,r,i])=>`vague(p, t, ${e.toFixed(3)}, ${t.toFixed(3)}, vec2(${n.toFixed(4)}, ${r.toFixed(4)}), ${i.toFixed(3)}, h, d);`).join(`
`),tm=class{maillage;uniforms;sillageJoueur=new Qp;sillageFantome=new Qp;sillageDuFantome=!1;reculPoupe=2.4;carteRivages=null;pas=Gp(Hp);carteFonds=null;constructor(){let e=Kp(Hp);this.uniforms=ns.merge([H.fog,{uTemps:{value:0},uAmplitude:{value:1},uProfond:{value:new z},uClair:{value:new z},uEcume:{value:new z},uCiel:{value:new z},uSoleil:{value:new z},uSoleilForce:{value:1},uDir:{value:lp},uRivages:{value:null},uFonds:{value:null},uBornes:{value:new rn(0,0,1,1)},uBateau:{value:new rn(0,0,1,0)},uCoque:{value:new I(Bp.classique[0],Bp.classique[1])},uVitesse:{value:0},uFantome:{value:new rn(0,0,1,0)},uFantomeVisible:{value:0},uCreux:{value:Array.from({length:_p},()=>new rn(0,0,0,0))},uCourA:{value:Array.from({length:Jp},()=>new rn(0,0,0,0))},uCourB:{value:Array.from({length:Jp},()=>new rn(0,0,0,0))},uNbCourants:{value:0},uGlaces:{value:Array.from({length:Yp},()=>new rn(0,0,0,0))},uGlacesV:{value:Array.from({length:Yp},()=>new rn(0,0,0,0))},uNbGlaces:{value:0},uTrace:{value:Array.from({length:18},()=>new rn(0,0,0,0))},uNbTrace:{value:0},uJoueur:{value:Array.from({length:Xp},()=>new rn(0,0,0,0))},uNbJoueur:{value:0},uFant:{value:Array.from({length:Xp},()=>new rn(0,0,0,0))},uNbFant:{value:0},uBorneJoueur:{value:new L},uBorneFant:{value:new L},uStyle:{value:0},uCielHaut:{value:new z},uCielMilieu:{value:new z},uCielHorizon:{value:new z},uNuages:{value:new z},uDetail:{value:1},uCalme:{value:Number(new URLSearchParams(location.search).get(`mer`)??1.5)}}]);let t=new as({fog:!0,uniforms:this.uniforms,vertexShader:`
        uniform float uTemps, uAmplitude; uniform vec4 uCreux[${_p}]; varying vec3 vPos; varying vec3 vNormale;
        #include <fog_pars_vertex>
        void vague(vec2 p, float t, float a, float k, vec2 dir, float w, inout float h, inout vec2 d){
          float ph = k * dot(p, dir) + t * w;
          h += a * sin(ph);
          d += a * k * cos(ph) * dir;
        }
        void main(){
          vec2 p0 = (modelMatrix * vec4(position, 1.0)).xz; float t = uTemps; float h = 0.0; vec2 d = vec2(0.0);
          vec2 p = p0;
          ${Sp}
          ${em}
          p = p0;
          h *= uAmplitude; d *= uAmplitude;
          // Tourbillons : la mer se creuse en entonnoir (x, z, rayon, profondeur au centre).
          for (int i = 0; i < ${_p}; i++) {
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
        uniform float uTemps, uAmplitude, uSoleilForce, uVitesse, uFantomeVisible, uStyle;
        uniform vec3 uProfond, uClair, uEcume, uCiel, uSoleil, uDir;
        uniform sampler2D uRivages; uniform sampler2D uFonds; uniform vec4 uBornes; uniform vec4 uBateau; uniform vec4 uFantome; uniform vec2 uCoque; uniform vec4 uCourA[${Jp}]; uniform vec4 uCourB[${Jp}]; uniform int uNbCourants; uniform vec4 uGlaces[${Yp}]; uniform vec4 uGlacesV[${Yp}]; uniform int uNbGlaces; uniform vec4 uTrace[18]; uniform int uNbTrace;
        uniform vec4 uJoueur[${Xp}]; uniform int uNbJoueur; uniform vec4 uFant[${Xp}]; uniform int uNbFant;
        uniform vec3 uBorneJoueur; uniform vec3 uBorneFant;
        uniform vec3 uCielHaut, uCielMilieu, uCielHorizon, uNuages; uniform float uDetail; uniform float uCalme;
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
        ${$p(`Joueur`)}
        ${$p(`Fant`)}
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
          return s * remous * 0.55;
        }
        // Traînées d'écume épaisses et transparentes, en forme de comète : tête ronde et marquée vers l'aval,
        // queue qui s'affine et s'efface vers l'amont. On voit ainsi dans quel sens file l'eau.
        // (q : mètres, x = vers l'aval, y = en travers ; avance = chemin parcouru par l'eau ; demi = demi-largeur)
        // Comme une rivière : les rangées du milieu filent plus vite que celles des bords. Chaque rangée garde sa
        // vitesse (les traînées ne se déforment jamais) ; la queue se casse en bulles vers l'amont.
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
          vec3 n = normalize(mix(normalize(vNormale), vec3(0.0, 1.0, 0.0), uCalme * 0.35));
          vec3 v = normalize(cameraPosition - vPos);
          float t = uTemps;
          float b = fbm(vPos.xz * 0.12 + vec2(t * 0.15, t * 0.1));
          float loin = length(cameraPosition - vPos);
          // Sillages du bateau et du fantôme : écume des bras, et eau lisse au milieu (moins de rides, reflets plus doux).
          vec2 sj = sillageJoueur(t, b);
          vec2 sf = sillageFant(t, b);
          float lisse = max(sj.y, sf.y * 0.6);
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
          float rivage = carte.r * ${qp.toFixed(1)};
          // Icebergs : la côte les suit, et une traînée d'eau claire s'étire derrière eux (elle montre où ils vont).
          float glace = 99.0;
          float traineeGlace = 99.0;
          for (int i = 0; i < ${Yp}; i++) {
            if (i >= uNbGlaces) break;
            vec4 g = uGlaces[i];
            vec4 gv = uGlacesV[i];
            vec2 d = vPos.xz - g.xy;
            if (dot(d, d) > (g.z + gv.z + 30.0) * (g.z + gv.z + 30.0)) continue;
            // Contour un peu ondulé (la glace n'est pas un cercle), puis capsule qui s'amincit vers l'arrière.
            float bord = length(d) - g.z * 0.85 + (bruit(vPos.xz * 0.25 + g.xy) - 0.5) * 2.0;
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
          for (int i = 0; i < ${Jp}; i++) {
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
            float motif = trainees(q0, graine, avance, demiCourant);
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
          // Eau du milieu du sillage : brassée de petites bulles, un peu plus claire et turquoise.
          c = mix(c, c * 1.08 + vec3(0.0, 0.06, 0.065), lisse * 0.6);
          if (uStyle > 0.5) {
            // Relief : les pentes tournées vers le soleil s'éclairent, les autres foncent (la houle se lit).
            float pente = dot(n.xz, normalize(uDir.xz)) * 9.0;
            c *= 1.0 + clamp(pente, -0.22, 0.22);
            // Grandes plaques d'eau un peu plus claire, qui dérivent.
            c = mix(c, c * 1.1 + vec3(0.0, 0.03, 0.04), smoothstep(0.5, 0.56, b) * 0.6);
            // Lignes d'écume dessinées, comme dans un dessin animé ; elles s'effacent au loin.
            // Fines, ondulées (le dessin est tordu par un bruit) et seulement par endroits, jamais un quadrillage.
            vec2 cp = vPos.xz * 0.2 + vec2(t * 0.06, t * 0.04);
            cp += vec2(fbm(cp * 0.7 + t * 0.05), fbm(cp * 0.7 + 3.1 - t * 0.05)) * 1.6;
            float bordCell = cellules(cp, t * 1.3);
            float paquets = smoothstep(0.52, 0.68, fbm(vPos.xz * 0.035 + vec2(t * 0.02, -t * 0.015)));
            float lignes = (1.0 - smoothstep(0.015, 0.045, bordCell)) * paquets * (1.0 - smoothstep(25.0, 90.0, loin)) * (1.0 - lisse);
            c = mix(c, vec3(1.0), lignes * 0.38);
          }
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
          // Reflets du soleil : une tache douce, et des éclats scintillants sur les rides (le chemin de lumière).
          float spec = max(dot(r, uDir), 0.0);
          if (uStyle > 0.5) {
            // Reflets francs : des éclats blancs nets, plus un large miroitement doux.
            c += uSoleil * (smoothstep(0.55, 0.62, pow(spec, 140.0)) * 1.1 + pow(spec, 24.0) * 0.12) * uSoleilForce;
          } else {
            // Paillettes : de petits points qui s'allument et s'éteignent sur le chemin du soleil.
            // (Seulement près du reflet du soleil : ailleurs pow(spec, 260) est nul, inutile de calculer le bruit.)
            float eclats = 0.0;
            if (spec > 0.97 && uDetail > 0.5) {
              float scint = bruit(vPos.xz * 4.5 + vec2(t * 2.3, -t * 1.7)) * bruit(vPos.xz * 7.1 - vec2(t * 1.9, t * 2.6));
              eclats = pow(spec, 260.0) * smoothstep(0.42, 0.62, scint) * (1.0 - smoothstep(60.0, 220.0, loin));
            }
            c += uSoleil * (pow(spec, 1200.0) * 2.5 + eclats * 5.0 * uDetail + pow(spec, 40.0) * 0.14) * uSoleilForce;
          }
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
          // Autour de la coque : l'eau s'ouvre en écume le long du bord, plus forte à l'étrave quand le bateau file.
          if (eCoque < 1.7) {
            float avant = smoothstep(0.3, -0.85, longB);
            float bordCoque = 1.0 - smoothstep(1.0, 1.18 + 0.32 * uVitesse * (0.4 + avant), eCoque + (b - 0.5) * 0.25);
            ecume += bordCoque * (0.25 + 0.6 * avant * uVitesse) * (0.6 + 0.4 * smoothstep(0.3, 0.7, bruit(vPos.xz * 1.8 + vec2(0.0, t * 2.0))));
          }
          float s = sj.x + sf.x * 0.45;
          if (uNbTrace > 1) s += traceSillage(t, b);
          // Petites crêtes blanches, plus nombreuses quand la mer est forte.
          float crete = smoothstep(1.3, 1.75, vPos.y / max(uAmplitude, 0.5) + b * 0.5) * (0.12 + 0.12 * uAmplitude) * (1.0 - uCalme * 0.3);
          c = mix(c, uEcume, clamp(ecume + s + crete + marqueCourant + bordFond, 0.0, 1.0));
          gl_FragColor = vec4(c, 1.0);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
          #include <fog_fragment>
        }`});this.maillage=new V(e,t),this.maillage.frustumCulled=!1}ambiance(e){let t=cp[e],n=this.uniforms;n.uProfond.value.setHex(t.mer.profond),n.uClair.value.setHex(t.mer.clair),n.uEcume.value.setHex(t.mer.ecume),n.uCiel.value.setHex(t.ciel[2]).lerp(new z(t.ciel[1]),.4),n.uCielHaut.value.setHex(t.ciel[0]),n.uCielMilieu.value.setHex(t.ciel[1]),n.uCielHorizon.value.setHex(t.ciel[2]),n.uNuages.value.setHex(t.nuages),n.uSoleil.value.setHex(t.soleil),n.uSoleilForce.value=e===`nuit`?.7:fp(e)?1:e===`gris`||e===`brume`?.35:.15}rivages(e){let t=(e.courants??[]).slice(0,Jp);this.uniforms.uNbCourants.value=t.length,t.forEach((e,t)=>{let n=ef(e.angle);this.uniforms.uCourA.value[t].set(e.x,e.z,n.x,n.z),this.uniforms.uCourB.value[t].set(e.longueur,e.largeur,e.courbure??0,e.force)}),vp=(e.tourbillons??[]).slice(0,_p).map(e=>({x:e.x,z:e.z,rayon:e.rayon,profondeur:e.rayon*gp})),this.uniforms.uCreux.value.forEach((e,t)=>{let n=vp[t];e.set(n?.x??0,n?.z??0,n?.rayon??0,n?.profondeur??0)});let n=[...e.iles.map((e,t)=>({x:e.x,z:e.z,r:Rp(e.rayon)*1.04,graine:t*1.7+.4})),...If(e.arrivee).bras.map(e=>({x:e.x,z:e.z,r:e.rayon*1.12,graine:null})),...e.rochers.map(e=>({x:e.x,z:e.z,r:e.rayon*1.05,graine:null})),...(e.bouees??[]).map(e=>({x:e.x,z:e.z,r:1.4,graine:null}))],r=Math.min(e.depart.x,e.arrivee.x),a=Math.max(e.depart.x,e.arrivee.x),o=Math.min(e.depart.z,e.arrivee.z),s=Math.max(e.depart.z,e.arrivee.z);for(let t of e.courants??[]){let e=Math.hypot(t.longueur,t.largeur)/2+Math.abs(t.courbure??0)*t.longueur/8;r=Math.min(r,t.x-e),a=Math.max(a,t.x+e),o=Math.min(o,t.z-e),s=Math.max(s,t.z+e)}let c=(e.hautsFonds??[]).map(e=>({x:e.x,z:e.z,r:e.rayon}));for(let e of[...n,...c])r=Math.min(r,e.x-e.r),a=Math.max(a,e.x+e.r),o=Math.min(o,e.z-e.r),s=Math.max(s,e.z+e.r);r-=58,o-=58,a+=58,s+=58;let u=1.6,d=Math.min(512,Math.ceil((a-r)/u)),f=Math.min(512,Math.ceil((s-o)/u)),p=new Uint8Array(d*f*4),m=new Uint8Array(d*f*4);for(let e=0;e<f;e++){let t=o+(e+.5)/f*(s-o);for(let i=0;i<d;i++){let o=r+(i+.5)/d*(a-r),s=qp;for(let e of n){let n=o-e.x,r=t-e.z;if(Math.abs(n)-e.r*1.2>s||Math.abs(r)-e.r*1.2>s)continue;let i=e.graine===null?e.r:e.r*Lp(Math.atan2(r,n),e.graine,e.r);s=Math.min(s,Math.hypot(n,r)-i)}let l=(e*d+i)*4;p[l]=Math.round(Math.max(0,s)/qp*255);let u=0;for(let e of c){let n=Math.atan2(t-e.z,o-e.x),r=1+.07*Math.sin(3*n+e.x*.37)+.05*Math.sin(5*n+e.z*.53),i=(Math.hypot(o-e.x,t-e.z)/(e.r*r)-.55)/.7;i<1&&(u=Math.max(u,1-Math.max(0,i)))}m[l]=Math.round(u*255)}}this.carteRivages?.dispose();let h=new Ai(p,d,f,D);h.magFilter=l,h.minFilter=l,h.wrapS=i,h.wrapT=i,h.needsUpdate=!0,this.carteRivages=h,this.uniforms.uRivages.value=h,this.carteFonds?.dispose();let g=new Ai(m,d,f,D);g.magFilter=l,g.minFilter=l,g.needsUpdate=!0,this.carteFonds=g,this.uniforms.uFonds.value=g,this.uniforms.uBornes.value.set(r,o,a-r,s-o)}traceSillage(e){let t=this.uniforms,n=Math.min(e.length,18),r=e.length-n;for(let i=0;i<n;i++){let n=e[r+i];t.uTrace.value[i].set(n.x,n.z,n.fraicheur,n.largeur)}t.uNbTrace.value=n}essaiSansSillage=!1;details(e){this.uniforms.uDetail.value=+!!e}qualite(){return this.pas===Gp(Up)?`légère`:this.uniforms.uDetail.value===0?`sans détails`:`belle`}sansDetails(){return this.uniforms.uDetail.value!==0&&(this.uniforms.uDetail.value=0,!0)}legere(){return this.sansDetails(),this.pas!==Gp(Up)&&(this.maillage.geometry.dispose(),this.maillage.geometry=Kp(Up),this.pas=Gp(Up),!0)}coque(e){let[t,n]=Bp[e];this.uniforms.uCoque.value.set(t,n),this.reculPoupe=t*.85}glaces(e){let t=Math.min(e.length,Yp);this.uniforms.uNbGlaces.value=t;for(let n=0;n<t;n++){let t=e[n],r=Math.hypot(t.vx,t.vz);this.uniforms.uGlaces.value[n].set(t.x,t.z,t.rayon,r);let i=Math.min(r*3,t.rayon*4);this.uniforms.uGlacesV.value[n].set(r>.01?t.vx/r:0,r>.01?t.vz/r:0,i,0)}}miseAJour(e,t,n,r,i=e,a=1,o=r){let s=this.pas*a,c=Math.round(i.x/s)*s,l=Math.round(i.z/s)*s;this.maillage.position.set(c,0,l),this.maillage.scale.set(a,1,a);let u=this.uniforms;u.uTemps.value=r,u.uAmplitude.value=pp,u.uVitesse.value=t,u.uBateau.value.set(e.x,e.z,Math.cos(e.cap),Math.sin(e.cap)),u.uFantomeVisible.value=+!!n,n&&u.uFantome.value.set(n.x,n.z,Math.cos(n.cap),Math.sin(n.cap));let d=(e,t)=>({x:e.x+Math.sin(e.cap)*t,z:e.z+Math.cos(e.cap)*t}),f=d(e,this.reculPoupe);if(t>.02?this.sillageJoueur.ajouter(f.x,f.z,o):this.sillageJoueur.vider(),u.uNbJoueur.value=this.essaiSansSillage?0:this.sillageJoueur.envoyer(u.uJoueur.value,f.x,f.z,o,u.uBorneJoueur.value),n&&this.sillageDuFantome){let e=d(n,this.reculPoupe);this.sillageFantome.ajouter(e.x,e.z,o),u.uNbFant.value=this.sillageFantome.envoyer(u.uFant.value,e.x,e.z,o,u.uBorneFant.value)}else this.sillageFantome.vider(),u.uNbFant.value=0}},nm=new Jo(1,10,6),rm=new Jo(1,12,9),im=new Jo(1,6,4),am=new ba(.22,.32,1,8),om=new ba(1,.8,1,10,1),K={sableMouille:0xe8b060,sable:0xffe6a6,herbeBas:3120709,herbeHaut:9429852,colline:4571214,collineHaut:0xa6ec6a,tronc:0xa4683a,troncClair:0xcf9257,palme:2533450,palmeHaut:8381546,palme2:3718482,palme2Haut:0xa0ef74,coco:7225634,cocoHaut:0x9c6436,arbre:1732678,arbreHaut:5423216,arbreJaune:8370226,arbreJauneHaut:0xd9f070,buisson:1604158,buissonHaut:5028954,fleurs:[0xff5fa8,0xffffff,0xffd030,0xb07dff,0xff8a3d],falaise:0xc2704a,falaiseHaut:0xf6c992,galet:8949946,galetHaut:0xd3d8f2,mousse:5029711,mousseHaut:0x9be56a,etoile:0xff6f5e,etoileHaut:0xffa48c,coquillage:0xffc9d6,coquillageHaut:0xfff6f0};function sm(e,t,n){let r=new L().subVectors(t,e),i=r.length(),a=new Rt().setFromUnitVectors(new L(0,1,0),r.normalize());return new ln().compose(new L().addVectors(e,t).multiplyScalar(.5),a,new L(n,i*1.02,n))}var cm=(()=>{let e=3.6,t=[],n=[];for(let n=0;n<=12;n++){let r=n/12,i=Math.sin(r*Math.PI*.8)*.85-r*r*1.7,a=.08+.72*Math.sin(Math.min(1,r*1.1)*Math.PI)**.75,o=a*.4;t.push(r*e,i+o,-a,r*e,i,0,r*e,i+o,a)}for(let e=0;e<12;e++){let t=e*3,r=t+3;n.push(t,t+1,r,r,t+1,r+1,t+1,t+2,r+1,r+1,t+2,r+2)}let r=new Rr;r.setAttribute(`position`,new B(t,3)),r.setIndex(n);let i=new Rr;i.setAttribute(`position`,new B(t,3));let a=[];for(let e=0;e<n.length;e+=3)a.push(n[e],n[e+2],n[e+1]);i.setIndex(a),r.computeVertexNormals(),i.computeVertexNormals();let o=Ed([r,i]);return r.dispose(),i.dispose(),o})();function lm(e,t,n,r,i){let a=[];for(let e=0;e<=6;e++){let t=e/6;a.push(new L(Math.sin(t*1.2)*r,t*n,0))}let o=new Ma(a),s=Math.max(5,Math.round(n/.6));for(let n=0;n<s;n++){let r=n/s,i=.36-.14*r;e.ajouter(om,n%2?K.tronc:9656623,G(t,sm(o.getPoint(r),o.getPoint((n+1)/s),i)),K.troncClair,.9)}let c=o.getPoint(1);for(let n=0;n<8;n++){let r=n/8*Math.PI*2+i,a=n%2?.28:-.08,o=.9+.2*((n*7+Math.round(i*3))%3)/2;e.ajouter(cm,n%2?K.palme:K.palme2,G(t,W(c.x,c.y+.1,c.z,0,-r,a,o,o,o)),n%2?K.palmeHaut:K.palme2Haut,.75)}for(let n=0;n<3;n++){let r=i+n*2.1;e.ajouter(im,K.coco,G(t,W(c.x+Math.cos(r)*.32,c.y-.3,c.z+Math.sin(r)*.32,0,0,0,.3,.32,.3)),K.cocoHaut)}}function um(e,t,n,r){e.ajouter(am,K.tronc,G(t,W(0,n/2,0,0,0,0,1.1,n,1.1)),K.troncClair);let i=Math.abs(Math.round(r))%3==1,a=i?K.arbreJaune:K.arbre,o=i?K.arbreJauneHaut:K.arbreHaut,s=1.7+r%2*.5,c=n+s*.55;e.ajouter(rm,a,G(t,W(0,c,0,0,0,0,s,s*.92,s)),o,.7);for(let n=0;n<3;n++){let i=r*1.7+n*2.1,l=s*(.55+n%2*.1);e.ajouter(nm,a,G(t,W(Math.cos(i)*s*.7,c-s*.25+n%2*s*.35,Math.sin(i)*s*.7,0,0,0,l,l*.92,l)),o,.7)}}function dm(e,t,n,r){let i=K.fleurs[Math.abs(Math.round(r*7))%K.fleurs.length];for(let a=0;a<2;a++){let o=r+a*3.1,s=n*(.75+a%2*.25),c=Math.cos(o)*n*.6,l=s*.55,u=Math.sin(o)*n*.6;e.ajouter(nm,K.buisson,G(t,W(c,l,u,0,0,0,s,s*.8,s)),K.buissonHaut,.75);for(let o=0;o<5;o++){let d=r*1.3+o*2.4+a,f=.35+.9*(o*3%5)/4,p=Math.cos(f)*Math.cos(d),m=Math.cos(f)*Math.sin(d),h=.22*Math.min(1.4,Math.max(.7,n));e.ajouter(im,i,G(t,W(c+p*s,l+Math.sin(f)*s*.8,u+m*s,0,0,0,h,h*.75,h)),i,1)}}}var fm=(()=>{let e=new Vo(1,2),t=e.attributes.position;for(let e=0;e<t.count;e++){let n=t.getX(e),r=t.getY(e),i=t.getZ(e),a=1+.08*Math.sin(n*2.3+i*1.4)*Math.cos(r*1.9)+.05*Math.sin(i*3.1-r*2.2);t.setXYZ(e,n*a,r*a*.82,i*a)}return e.computeVertexNormals(),e})(),pm=(()=>{let e=new Vo(1,0).toNonIndexed(),t=e.attributes.position;for(let e=0;e<t.count;e++){let n=t.getX(e),r=t.getY(e),i=t.getZ(e);t.setXYZ(e,n,Math.max(-.3,r)*(1.1+.35*n),i*.85)}return e.computeVertexNormals(),e})();function mm(e,t,n,r,i){let a=i?K.falaise:K.galet,o=i?K.falaiseHaut:K.galetHaut,s=2+Math.abs(Math.round(r*7))%2;for(let i=0;i<s;i++){let s=r*3+i*2.2,c=n*(1-i*.28),l=i===0?0:n*.75;e.ajouter(pm,a,G(t,W(Math.cos(s)*l,0,Math.sin(s)*l,.1*Math.sin(s),s,.08,c,c*(1.1+i%2*.3),c*.85)),o,.8)}}function hm(e,t,n,r,i,a,o){e.ajouter(fm,K.galet,W(t,n,r,0,a*2.1,.12*Math.sin(a*5),i,i,i),K.galetHaut,.85),o&&e.ajouter(rm,K.mousse,W(t+i*.1,n+i*.72,r,0,a,0,i*.62,i*.22,i*.58),K.mousseHaut,.9)}function gm(e,t,n,r,i){for(let a=0;a<5;a++){let o=i+a/5*Math.PI*2;e.ajouter(im,K.etoile,W(t+Math.cos(o)*.32,n,r+Math.sin(o)*.32,0,-o,0,.42,.09,.14),K.etoileHaut,.9)}e.ajouter(im,K.etoile,W(t,n+.02,r,0,0,0,.2,.1,.2),K.etoileHaut,.9)}var _m=new xa(.28,.5,7,1).rotateX(-1.2);function vm(e,t,n,r,i){e.ajouter(_m,K.coquillage,W(t,n+.1,r,0,i*3,0),K.coquillageHaut,.9)}function ym(e,t,n,r=64,i=()=>1,a=0){let o=[],s=[];for(let[s,c]of t)for(let t=0;t<r;t++){let l=t/r*Math.PI*2,u=c>1,d=u&&a?1+a*(Math.sin(l*13+n*5+c*.4)*.6+Math.sin(l*29+n)*.4):1,f=s*e*Lp(l,n,e)*d;o.push(Math.cos(l)*f,u?1+(c-1)*i(l,s):c,Math.sin(l)*f)}for(let e=0;e<t.length-1;e++)for(let t=0;t<r;t++){let n=e*r+t,i=e*r+(t+1)%r,a=n+r,o=i+r;s.push(n,a,i,i,a,o)}let c=o.length/3,l=t[t.length-1][1];o.push(0,l>1?1+(l-1)*i(0,0):l,0);let u=(t.length-1)*r;for(let e=0;e<r;e++)s.push(u+e,c,u+(e+1)%r);let d=new Rr;return d.setAttribute(`position`,new B(o,3)),d.setIndex(s),d.computeVertexNormals(),d}function bm(e,t){for(let n=e.length-1;n>0;n--){let[r,i]=e[n],[a,o]=e[n-1];if(t>=r&&t<=a)return i+(o-i)*(t-r)/Math.max(1e-6,a-r)}return t>e[0][0]?e[0][1]:e[e.length-1][1]}var xm=(()=>{let e=new ba(.7,1,1,6,3).translate(0,.5,0).toNonIndexed(),t=e.attributes.position;for(let e=0;e<t.count;e++){let n=t.getX(e),r=t.getY(e),i=t.getZ(e),a=1+.12*Math.sin(Math.atan2(i,n)*3+1)+.06*Math.round(Math.sin(r*9));t.setXYZ(e,n*a,r>=.999?1-.18*(n+.4*i):r,i*a)}return e.computeVertexNormals(),e})();function Sm(e,t,n,r,i,a=K.falaise,o=K.falaiseHaut){let s=Math.max(1.4,r*.24),c=2+Math.abs(Math.round(i*5))%2;for(let l=0;l<c;l++){let c=i*2.3+l*2.4,u=l===0?0:s*.95,d=r*(l===0?1:.55-.15*(l-1)),f=s*(l===0?1:.7);e.ajouter(xm,a,W(t+Math.cos(c)*u,-.6,n+Math.sin(c)*u,.04*Math.sin(c),i+l*1.7,.04*Math.cos(c),f,d+.6,f*.9),o,.78)}}var Cm=new Yo(1,.36,10,20,Math.PI);function wm(e,t,n,r,i){let a=W(t,-.4,n,0,Math.PI/2-r,0,i,i*1.1,i).clone();e.ajouter(Cm,K.falaise,a,K.falaiseHaut,.8),e.ajouter(rm,K.herbeBas,G(a,W(0,1.33,0,0,0,0,.45,.14,.42)),K.herbeHaut,.9);for(let t of[-1,1])e.ajouter(fm,K.falaise,G(a,W(t,.15,0,0,t,0,.5,.35,.5)),K.falaiseHaut,.85)}function Tm(e,t,n,r){let i=t.rayon,a=ym(i,[[1.2,-.9],[1.15,-.15],[1.08,.25],[.98,.55],[.8,.85],[.5,1.05],[.15,1.15]],n);e.ajouter(a,K.sableMouille,r,K.sable,.95),a.dispose();let o=e=>1.15-.6*e*e,s=i>12?3:2;for(let t=0;t<s;t++){let a=n*2.9+t*2.4,s=.25+t%2*.2,c=i*(.22-t*.03);e.ajouter(rm,K.sableMouille,G(r,W(Math.cos(a)*i*s,o(s)-c*.12,Math.sin(a)*i*s,0,a,0,c*1.3,c*.18,c)),K.sable,.95)}let c=Math.max(2,t.palmiers+(i>14?2:0));for(let t=0;t<c;t++){let a=n*2.3+t/c*Math.PI*2+.4*Math.sin(t*3.1),s=.2+.45*(t*7%5)/4;lm(e,G(r,W(Math.cos(a)*i*s,o(s)-.25,Math.sin(a)*i*s,0,-a,0)),5.5+t%3*1.5,1.2+t%2*.9,a)}for(let t=0;t<2+Math.floor(i/10);t++){let a=n*1.7+t*2.05,s=.35+t%3*.25/2;dm(e,G(r,W(Math.cos(a)*i*s,o(s)-.3,Math.sin(a)*i*s)),.6+t%2*.2,n+t)}let l=n*3.7,u=Lp(l,n,i)*i*.95;e.ajouter(am,K.tronc,W(t.x+Math.cos(l)*u,.75,t.z+Math.sin(l)*u,Math.PI/2,l+.6,0,1.1,Math.min(6,2+i*.12),1.1),K.troncClair,.9);let d=l+1.9,f=Lp(d,n,i)*i*.9;qm(e,W(t.x+Math.cos(d)*f,.95,t.z+Math.sin(d)*f,Math.PI/2,d,.3,.9,.9,.9));let p=l-2.2,m=Lp(p,n,i)*i*1.02;mm(e,W(t.x+Math.cos(p)*m,.1,t.z+Math.sin(p)*m).clone(),Math.min(2.6,1+i*.06),n,!1);let h=n*1.1+1.4,g=Lp(h,n,i)*i*1.03;gm(e,t.x+Math.cos(h)*g,.6,t.z+Math.sin(h)*g,h),vm(e,t.x+Math.cos(h+2.7)*g,.55,t.z+Math.sin(h+2.7)*g,h)}function Em(e,t,n,r=!1){let i={...t,rayon:Rp(t.rayon)},a=i.rayon,o=new ln().makeTranslation(i.x,0,i.z),s=r||!!i.fort,c=ym(a,[[1.2,-.9],[1.15,-.15],[1.09,.3],[1.01,.62],[.92,.8],[.5,.85]],n);e.ajouter(c,K.sableMouille,o,K.sable,.95),c.dispose();let l=!!i.fort,u=l?2:s?-1:Math.abs(Math.floor(Math.sin(n*12.9898)*43758))%5;if(u===4){Tm(e,i,n,o);return}let d=n*2.4,f=()=>1,p;if(u===1||u===2){let t=l?Dm:u===1?Math.min(12,5+a*.18):a<10?Math.min(11,a*1.1):Math.min(9,4+a*.12);f=l?()=>1:u===1?(e,t)=>.65+.42*t*Math.cos(e-d):(e,t)=>1+.12*t*Math.sin(e*2+n);let r=ym(a,u===1?[[.92,.5],[.9,1.2],[.87,t*.35],[.85,t*.7],[.84,t*.95],[.82,t],[.6,t-1.5],[.2,t-2]]:[[.84,.5],[.8,1.2],[.78,t*.3],[.83,t*.6],[.88,t*.85],[.87,t],[.6,t-1.5],[.2,t-2]],n,64,f,.035);e.ajouter(r,K.falaise,o,K.falaiseHaut,.75),r.dispose();let i=l?-1.1:u===2?.6:1.4,s=u===2?.86:.81;p=[[s,t-.35],[s+.035,t+.15],[s+.02,t+.6],[.7,t+.9],[.4,t+1.1+i],[.1,t+1.3+i]]}else if(s)p=[[.86,.62],[.9,.95],[.87,1.2],[.7,1.3],[.35,1.35]];else{let t=Math.min(8,2.5+a*.16)*(u===3?.7:1);f=e=>1+.22*Math.cos(e-n*1.3);let r=ym(a,[[.6,1.2],[.585,1.5+t*.45],[.565,1.5+t*.9],[.55,1.5+t],[.45,1.5+t*.5]],n+.6,64,f,.05);e.ajouter(r,u===3?K.galet:K.falaise,o,u===3?K.galetHaut:K.falaiseHaut,.75),r.dispose();let i=ym(a,[[.86,.62],[.9,1],[.87,1.4],[.76,1.6],[.62,1.75],[.55,1.8]],n+.6,64,f);e.ajouter(i,K.herbeBas,o,K.herbeHaut,.85),i.dispose(),p=[[.86,.62],[.9,1],[.87,1.4],[.76,1.6],[.62,1.75],[.555,1.3+t],[.565,1.65+t],[.55,1.95+t],[.4,2.2+t],[.1,2.5+t]]}let m=u===1||u===2,h=ym(a,!m&&!s?p.slice(5):p,m?n:n+.6,64,f);e.ajouter(h,K.herbeBas,o,K.herbeHaut,.85),h.dispose();let g=(e,t)=>{let n=bm(p,e);return n>1?1+(n-1)*f(t,e):n};if(u===0||u===3){let t=a>14?3:a>7?2:1;for(let r=0;r<t;r++){let t=n*1.3+r*2.3,i=r===0?.3:.58+r%2*.12,s=Math.min(3.2,.9+a*(r===0?.07:.05));mm(e,G(o,W(Math.cos(t)*a*i,g(i,t)-s*.1,Math.sin(t)*a*i)),s,n+r,(Math.round(n)+r)%2==0)}}if(u===2)for(let t=0;t<(a>14?2:1);t++){let r=n*1.9+1+t*2.5,o=Lp(r,n,a)*a*1;Sm(e,i.x+Math.cos(r)*o,i.z+Math.sin(r)*o,3.5+a*.08+t*1.5,n+t)}if(u===3&&a>7){let t=n*1.7+.8,r=Lp(t,n,a)*a*.98;wm(e,i.x+Math.cos(t)*r,i.z+Math.sin(t)*r,t,Math.min(7,2.5+a*.12))}for(let t=0;t<i.palmiers;t++){let s=n*2.3+t/Math.max(1,i.palmiers)*Math.PI*2,c=r?.72:.62+t%2*.08,l=G(o,W(Math.cos(s)*a*c,g(c,s)-.25,Math.sin(s)*a*c,0,-s,0));t%3==1?um(e,l,3.2+t%2*1.3,t):lm(e,l,6+t%2*2,1+t%3*.4,s)}if(!s&&a>9){let t=Math.min(4,Math.floor(a/9));for(let r=0;r<t;r++){let i=n*.7+.5+r/t*Math.PI*2+.3*Math.sin(r*2.7),s=.3+.18*(r*5%3)/2;um(e,G(o,W(Math.cos(i)*a*s,g(s,i)-.3,Math.sin(i)*a*s)),2.4+r%3*.8,r+Math.round(n))}}let _=s?1:1+Math.floor(a/7);for(let t=0;t<_;t++){let r=n*3.1+.9+t/_*Math.PI*2,i=m?.7:.74;dm(e,G(o,W(Math.cos(r)*a*i,g(i,r)-.2,Math.sin(r)*a*i)),.8+t%2*.3,n+t)}let v=Math.min(4,1+Math.floor(a/6));for(let t=0;t<v;t++){let r=n*2+t*2.1,o=Lp(r,n,a)*a*1.07,s=.55+t%3*.3;hm(e,i.x+Math.cos(r)*o,.3,i.z+Math.sin(r)*o,s,n+t,t%2==0)}let y=1+Math.floor(a/9);for(let t=0;t<y;t++){let r=n*1.1+1.4+t*2.7,o=Lp(r,n,a)*a*1.02,s=i.x+Math.cos(r)*o,c=i.z+Math.sin(r)*o;t%2==0?gm(e,s,.62,c,r):vm(e,s,.6,c,r)}}var Dm=6,Om=.4,km=4.4;function Am(e,t,n){let r=new ln().makeTranslation(t.x,6.2,t.z),i=0xe2bf9c,a=0xfbe3c6,o=0xd3a884,s=0xb48868,c=t.rayon*Om,l=km,u=1.6,d=Math.cos(n),f=Math.sin(n),p=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([e,t])=>{let n=e*c,r=t*c;return[n*d+r*f,-n*f+r*d]}),m=0,h=()=>{let e=m++*7%5;return e===0?a:e===3?o:i};for(let t=0;t<4;t++){let[n,c]=p[t],[d,f]=p[(t+1)%4],m=Math.hypot(d-n,f-c),g=Math.atan2(d-n,f-c),_=(n+d)/2,v=(c+f)/2,y=Math.hypot(_,v),b=_/y,x=v/y;e.ajouter(Nm,o,G(r,W(_+b*.3,.6,v+x*.3,0,g,0,2.6,1.2,m+1)),i,.8),e.ajouter(Nm,i,G(r,W(_,l/2,v,0,g,0,u,l,m+u)),a,.8),e.ajouter(Nm,s,G(r,W(_+b*.1,4.550000000000001,v+x*.1,0,g,0,1.9000000000000001,.3,m+u+.3)),o,.9);let S=1.0333333333333334;for(let t=0;t<3;t++){let n=1.25+(t+.5)*S,i=Math.max(1,Math.round(m/2.6)),o=m/i,s=t%2==1;for(let t=0;t<i+ +!!s;t++){let c=-m/2+o*(t+(s?0:.5)),l=o*.9;s&&(t===0||t===i)&&(l=o*.45,c=t===0?-m/2+l/2:m/2-l/2),e.ajouter(Nm,h(),G(r,W(_+b*.8600000000000001+Math.sin(g)*c,n,v+x*.8600000000000001+Math.cos(g)*c,0,g,0,.18,S*.82,l)),a,.85)}}let C=Math.max(1,Math.round(m/2.4));for(let t=0;t<C;t++){let n=-m/2+m/C*(t+.5);e.ajouter(Nm,i,G(r,W(_+b*(u/2-.3)+Math.sin(g)*n,5.25,v+x*(u/2-.3)+Math.cos(g)*n,0,g,0,.7,1.1,1.15)),a,.8)}}e.ajouter(Nm,s,G(r,G(W(0,4.2,0,0,n,0).clone(),W(0,0,0,0,0,0,c*2,.4,c*2))),o,.9);for(let[t,n]of p){e.ajouter(jm,o,G(r,W(t,.6,n,0,0,0,3,1.2,3)),i,.8),e.ajouter(Mm,i,G(r,W(t,5.05,n,0,0,0,2.5,7.7,2.5)),a,.8);for(let i=0;i<3;i++){let o=1.8+i*2.1;for(let s=0;s<6;s++){let c=(s+i%2*.5)/6*Math.PI*2;e.ajouter(Nm,h(),G(r,W(t+Math.sin(c)*2.52,o,n+Math.cos(c)*2.52,0,c,0,2,2.1*.8,.16)),a,.85)}}e.ajouter(Mm,o,G(r,W(t,9.200000000000001,n,0,0,0,2.9,.9,2.9)),a,.85);for(let o=0;o<6;o++){let s=o/6*Math.PI*2;e.ajouter(Nm,i,G(r,W(t+Math.sin(s)*2.6,10.15,n+Math.cos(s)*2.6,0,s,0,1.3,1,.6)),a,.8)}e.ajouter(Pm,0xe0453a,G(r,W(t,12.3,n,0,0,0,2.6,3.6,2.6)),0xff8a6a,.8)}for(let t of[-1,0,1]){let i=n+t*.3,a=c/Math.max(.001,Math.cos(t*.3)),o=Math.sin(i)*a,s=Math.cos(i)*a,l=W(o,5.5,s,0,n,0).clone();e.ajouter(Mm,2895670,G(r,G(l,W(0,0,.6,Math.PI/2-.15,0,0,.55,3.2,.55)))),e.ajouter(Nm,6962719,G(r,W(o-Math.sin(n)*.9,4.9,s-Math.cos(n)*.9,0,n,0,1.4,.7,1.8)))}}var jm=new ba(1,1.12,1,28),Mm=new ba(1,1,1,20),Nm=new _a(1,1,1),Pm=new xa(1,1,16);function Fm(e,t,n){let r=t.rayon*1.1+.4,i=Math.abs(Math.floor(Math.sin(n*78.233)*43758))%4,a=Math.sin(n*5.1)>0,o=a?K.falaise:K.galet,s=a?K.falaiseHaut:K.galetHaut,{x:c,z:l}=t;if(i===1)e.ajouter(pm,o,W(c,r*.2,l,0,n,0,r*.9,r*1.1,r*.95),s,.8),e.ajouter(pm,o,W(c+r*.15,r*1.15,l-r*.1,.15,n*2,.1,r*.55,r*.75,r*.6),s,.82),e.ajouter(pm,o,W(c-r*.55,r*.05,l+r*.35,0,n*3,0,r*.4,r*.5,r*.4),s,.82);else if(i===2){let t=W(c,r*.25,l,0,n*2.3,0,r*.7,r*.85,r*1.5).clone();e.ajouter(Im,o,t,s,.8),e.ajouter(rm,K.mousse,G(t,W(0,1.28,0,0,0,0,.45,.18,.4)),K.mousseHaut,.9),hm(e,c+Math.cos(n)*r*.75,0,l+Math.sin(n)*r*.75,r*.3,n+1,!1)}else if(i===3)for(let t=0;t<3;t++){let i=n*2+t*2.1,a=t===0?0:r*.5,u=r*(1.5-t*.4),d=r*(.5-t*.1);e.ajouter(xm,o,W(c+Math.cos(i)*a,-.5,l+Math.sin(i)*a,0,n+t*2,0,d,u+.5,d*.9),s,.8)}else{hm(e,c,r*.15,l,r,n,!1);for(let t=0;t<2;t++){let i=n*3.3+t*2.4;hm(e,c+Math.cos(i)*r*.72,0,l+Math.sin(i)*r*.72,r*(.32-t*.08),n+t+1,!1)}}}var Im=(()=>{let e=new Yo(1,.42,10,22),t=e.attributes.position;for(let e=0;e<t.count;e++){let n=t.getX(e),r=t.getY(e),i=t.getZ(e),a=1+.07*Math.sin(n*4.1+r*2.3)+.05*Math.cos(i*6+n*3);t.setXYZ(e,n*a,r*a,i*a*1.1)}return e.computeVertexNormals(),e})();function Lm(){let e=new R,t=new jp,n=8222864,r=0xb4afc4,i=rm;t.ajouter(i,n,W(0,9,0,0,0,0,6,5.6,5.6),r,.75);for(let e of[-2.6,2.6])t.ajouter(i,n,W(e,6.2,2.6,0,0,0,1.9,1.6,1.9),r,.85);t.ajouter(i,n,W(0,5.6,.8,0,0,0,4.6,3.2,4.4),r,.8),t.ajouter(i,n,W(0,3.2,1.4,0,0,0,3.4,2.2,3.6),r,.8);for(let e of[-2.3,2.3])t.ajouter(i,2038314,W(e,7.6,4.75,0,0,0,1.6,1.8,1),3813448,1);t.ajouter(new xa(.8,1.5,3),2038314,W(0,5.9,5.25,0,0,Math.PI,1,1,.5),3813448,1);for(let e=0;e<5;e++){let n=(e-2)*.78;t.ajouter(i,e===3?0xf0b72a:0xf4ead4,W(n,4.35,4.6-Math.abs(e-2)*.2,0,0,0,.36,.5,.3),e===3?0xffe9a0:0xffffff,.9)}for(let e=0;e<4;e++)t.ajouter(i,4866648,W(2.2+e*.35,11.6-e*.55,4.3-e*.25,0,0,.5*(e%2?1:-1),.12,.5,.12),4866648,1);t.ajouter(i,K.mousse,W(-.6,13.4,-.8,0,.4,0,4.2,1.3,3.8),K.mousseHaut,.85);for(let[e,n,r]of[[-4.6,1.8,7],[4.9,.8,6],[-2.8,4.2,4]])for(let a=0;a<r;a++){let o=12.4-a*.95,s=1-a*.35/r;t.ajouter(i,K.palme,W(e*(.9+.1*Math.sin(a)),o,n+.2*Math.sin(a*1.7),0,a,0,.42*s,.55,.42*s),K.palmeHaut,.9),a%2==1&&t.ajouter(im,K.fleurs[a%4],W(e*1.04,o,n+.4,0,0,0,.2,.16,.2),K.fleurs[a%4],1)}for(let n of t.maillages())e.add(n);for(let t of[-2.3,2.3]){let n=new V(i,U({color:0xfff2a8,emissive:0xffc23a,emissiveIntensity:1.6}));n.position.set(t,7.5,5.2),n.scale.set(.62,.7,.4),n.name=`oeil`,e.add(n)}let a=Kh(.16,3.2,6962719);a.position.set(1.8,15.2,-.6),e.add(a);let o=new V(new Jo(.6,14,10),U({color:0xfff2a8,emissive:0xffd86b,emissiveIntensity:1.6}));o.position.set(1.8,17.1,-.6),e.add(o);let s=sg(7);s.position.copy(o.position),e.add(s);let c=new V(new xa(4,60,16,1,!0).translate(0,-30,0).rotateZ(Math.PI/2),new gi({color:0xfff1b0,transparent:!0,opacity:.1,depthWrite:!1,blending:2,side:2,fog:!1}));return c.name=`faisceau`,c.position.set(1.8,17.1,-.6),e.add(c),e}function Rm(){let e=new R,t=U({color:0xffc23a,emissive:0xffb000,emissiveIntensity:.35}),n=new jp;n.ajouter(new _a(2.6,1.4,1.7,2,2,2),9392420,W(0,.7,0),0xd08a45,.8);for(let e of[-1,1])n.ajouter(new _a(.22,1.46,1.76),Wm,W(e,.7,0),Gm,1);for(let e of[-1.3,1.3])for(let t of[-.85,.85])n.ajouter(im,Wm,W(e,.08,t,0,0,0,.18,.16,.18),Gm,1);n.ajouter(new _a(.4,.5,.1),Wm,W(0,1.1,.88),Gm,1),n.ajouter(new Yo(.12,.04,6,12),3810324,W(0,1.08,.94),3810324,1);for(let t of n.maillages())e.add(t);let r=new R;r.position.set(0,1.4,-.85),r.rotation.x=-1.9;let i=new R,a=new jp,o=new ba(.85,.85,2.6,16,1,!1,0,Math.PI);a.ajouter(o,9392420,W(0,0,.85,0,Math.PI/2,Math.PI/2),0xd08a45,.85);for(let e of[-1,1])a.ajouter(new ba(.88,.88,.22,16,1,!1,0,Math.PI),Wm,W(e,0,.85,0,Math.PI/2,Math.PI/2),Gm,1);for(let e of a.maillages())i.add(e);r.add(i),e.add(r);let s=new V(new Jo(1,16,10),U({color:0xffd23a,emissive:0xffb000,emissiveIntensity:.8}));s.name=`or`,s.scale.set(1.25,.55,.8),s.position.y=1.4,e.add(s);for(let[t,n,r,i]of[[0xff4f6d,-.6,1.85,.2],[3850495,.5,1.8,-.1],[7331946,.1,1.95,.35]]){let a=new V(new Uo(.28),U({color:t,emissive:t,emissiveIntensity:.4}));a.position.set(n,r,i),e.add(a)}let c=new ba(.22,.22,.06,12);for(let n=0;n<7;n++){let r=n*2.4,i=new V(c,t);i.position.set(Math.cos(r)*(1.6+n%3*.35),.05,1+Math.sin(r)*.8),i.rotation.set(.2*Math.sin(n),0,.2*Math.cos(n)),e.add(i)}return e.scale.setScalar(1.7),e}function zm(e,t,n=8){let i=document.createElement(`canvas`);i.width=64,i.height=256;let a=i.getContext(`2d`),o=256/n;for(let r=0;r<n;r++){a.fillStyle=e[r%e.length],a.fillRect(0,r*o,64,o),a.strokeStyle=`rgba(120, 75, 35, 0.12)`,a.lineWidth=1;for(let e=0;e<3;e++){a.beginPath();let t=r*o+4+o/3*e;a.moveTo(0,t),a.bezierCurveTo(20,t+2,40,t-2,64,t+1),a.stroke()}a.fillStyle=t,a.fillRect(0,r*o,64,2)}let s=new pa(i);return s.colorSpace=Ue,s.wrapS=r,s.wrapT=r,s.anisotropy=4,s}var Bm=new Ho(Array.from({length:9},(e,t)=>{let n=t/8;return new I(.5+.1*Math.sin(Math.PI*n),n*1.3-.65)}),14),Vm=new Yo(.56,.05,8,32).rotateX(Math.PI/2),Hm=0xb8722f,Um=0xf2b867,Wm=0xd9951c,Gm=0xffd75a,Km=new ba(.5,.5,.04,14);function qm(e,t){let n=t.clone();e.ajouter(Bm,Hm,n,Um,.85);for(let t of[-.64,.64])e.ajouter(Km,0x9a5c28,G(n,W(0,t,0)),0xd9984f,1);for(let t of[-.42,.42])e.ajouter(Vm,Wm,G(n,W(0,t,0,0,0,0,1.1,1.1,1.1)),Gm,1)}var Jm=new _a(1,1,1,2,2,2);function Ym(e,t){let n=t.clone();e.ajouter(Jm,0xb0743c,n,0xe8b273,.85);for(let t of[-.5,.5])for(let r of[-.5,.5])e.ajouter(am,Wm,G(n,W(t,0,r,0,0,0,.42,1.04,.42)),Gm,1)}function Xm(){let e=new R,t=new jp;qm(t,new ln);for(let n of t.maillages())e.add(n);return e}function Zm(e){let t=new R,n=new jp;Ym(n,W(0,0,0,0,0,0,e,e*.9,e));for(let e of n.maillages())t.add(e);return t}function Qm(){let e=new R,t=zm([`#c79a68`,`#d2a674`,`#bf915f`,`#cba071`],`rgba(80,50,20,0.5)`,10),n=new V(new _a(5,.4,14),U({map:t,roughness:.85}));n.position.y=1.3,e.add(n);let r=U({color:8016948,roughness:.9});for(let t of[-2.3,2.3])for(let n of[-6.5,0,6.5]){let i=new V(new ba(.28,.3,3.6,8),r);i.position.set(t,.6,n),e.add(i)}let i=new V(new Jo(.35,12,8),U({color:0xfff2a8,emissive:0xffd86b,emissiveIntensity:1.2}));i.position.set(2.3,2.75,-6.5),e.add(i);let a=sg(3.5);a.position.copy(i.position),e.add(a);for(let[t,n,r]of[[1.4,4.6,!1],[1.3,5.9,!1],[1.35,5.25,!0],[-1.5,6,!1]]){let i=Xm();i.position.set(t,r?2.7:2.15,n),r&&(i.rotation.z=Math.PI/2,i.position.y=2.6,i.position.x=1),e.add(i)}let o=Zm(1.2);o.position.set(-1.4,2,4.6),o.rotation.y=.3,e.add(o);let s=Kh(.12,7,6962719);s.position.set(1.8,4.9,2.6),e.add(s);let c=new V(new Wo(2.4,1.7,14,4).rotateY(Math.PI/2).translate(0,0,-1.2),U({map:Xh(),side:2}));return c.rotation.y=Math.PI*.8,c.position.set(1.8,7.4,2.6),c.name=`drapeauPonton`,e.add(c),e}function $m(){let e=new R,t=Ig();t.traverse(e=>{[`voile`,`foc`,`fanion`,`drapeau`,`ombre`,`grandVoile`].includes(e.name)&&(e.visible=!1);let t=e;if(t.isMesh&&t.material&&!Array.isArray(t.material)){let e=t.material.clone();e.color&&e.color.multiplyScalar(.85).lerp(new z(9415088),.3),t.material=e}}),t.rotation.set(.07,0,.32),t.position.y=-1.3,e.add(t);let n=Kh(.1,4,5913120);n.position.set(1.6,9,1),n.rotation.z=.32,e.add(n);let r=new V(new Wo(2.2,1.5,14,4).rotateY(Math.PI/2).translate(0,0,-1.1),U({color:0xf4f1e8,side:2}));r.position.set(2.1,10.6,1),r.name=`drapeauRepaire`,e.add(r);let i=new jp;i.ajouter(rm,K.sableMouille,W(1.5,-1.75,0,0,.15,0,5,2,10),K.sable,.95);for(let[e,t,n,r]of[[4.5,7.5,1.5,0],[6,5.5,.8,1],[4,-8.5,1.2,2],[5.5,-7,.7,3],[1,10.5,1,4]])hm(i,e,-.15,t,n,r*1.9+.3,r%2==0);for(let e=0;e<7;e++){let t=e*.9,n=4+Math.cos(t)*1.5,r=Math.sin(t*1.3)*8;i.ajouter(im,K.buisson,W(n,.05,r,0,t,.3,.25,.9+e%3*.3,.25),K.buissonHaut,.8)}gm(i,4.2,.2,-3,.7),vm(i,3.8,.15,4.5,1.3);for(let t of i.maillages())e.add(t);let a=new R;a.name=`debris`,[[-6,4,!1],[-5,-6,!0],[5.5,9,!1],[6,-3,!0],[-3,12,!1],[3,-11,!1]].forEach(([e,t,n],r)=>{let i=n?Zm(1.1):Xm();n||(i.rotation.z=Math.PI/2),i.rotation.y=r*1.3,i.position.set(e,0,t),i.userData.phase=r*1.7,a.add(i)}),e.add(a);let o=new R;return o.position.set(-.4,2.2,-4),o.rotation.set(0,-Math.PI/2,.32),o.add(eh()),e.add(o),e}function eh(){let e=new R;e.name=`canon`;let t=new V(new _a(1.1,.45,1),U({color:8014374}));t.position.y=.25,e.add(t);for(let t of[-.5,.5]){let n=new V(new ba(.32,.32,.14,12),U({color:5910552}));n.rotation.x=Math.PI/2,n.position.set(.1,.3,t),e.add(n)}let n=new V(new ba(.2,.3,1.8,12),U({color:2764600}));n.rotation.z=Math.PI/2-.12,n.position.set(-.5,.7,0),e.add(n);let r=new R;r.name=`fumee`;let i=new Vo(1,2);for(let e=0;e<5;e++){let t=new V(i,U({color:0xffffff,emissive:0xffffff,emissiveIntensity:.35,transparent:!0,opacity:0,depthWrite:!1}));t.userData.direction=new L(-1-e*.35,.25+e*7%5*.12,e*3%5*.22-.44),t.userData.taille=.55+e*2%3*.18,r.add(t)}r.position.set(-1.5,.75,0),e.add(r);let a=new V(new Jo(.7,12,8),new gi({color:0xffd86b,transparent:!0,opacity:0,blending:2,depthWrite:!1}));return a.name=`eclair`,a.position.set(-1.5,.75,0),e.add(a),e}function th(e,t){let n=document.createElement(`canvas`);n.width=128,n.height=128;let r=n.getContext(`2d`);r.shadowColor=`rgba(0, 30, 60, 0.35)`,r.shadowBlur=8,r.shadowOffsetY=3,r.fillStyle=`#ffffff`,r.beginPath(),r.arc(64,62,54,0,Math.PI*2),r.fill(),r.shadowColor=`transparent`,r.fillStyle=t,r.beginPath(),r.arc(64,62,46,0,Math.PI*2),r.fill(),r.fillStyle=`#ffffff`,r.font=`800 62px "Fredoka Variable", ui-rounded, system-ui, sans-serif`,r.textAlign=`center`,r.textBaseline=`middle`,r.fillText(e,64,66);let i=new pa(n);i.colorSpace=Ue;let a=new li(new Yr({map:i,fog:!1,toneMapped:!1}));return a.scale.set(6,6,1),a}function nh(e){let t=document.createElement(`canvas`);t.width=128,t.height=128;let n=t.getContext(`2d`);if(n.shadowColor=`rgba(0, 30, 60, 0.35)`,n.shadowBlur=8,n.shadowOffsetY=3,e===`depart`)n.fillStyle=`#ffffff`,n.beginPath(),n.arc(64,62,54,0,Math.PI*2),n.fill(),n.shadowColor=`transparent`,n.fillStyle=`#2f8fd8`,n.beginPath(),n.arc(64,62,46,0,Math.PI*2),n.fill(),n.fillStyle=`#ffffff`,n.beginPath(),n.roundRect(36,28,6,68,3),n.fill(),n.fillStyle=`#1d2430`,n.beginPath(),n.moveTo(42,30),n.quadraticCurveTo(64,24,92,32),n.lineTo(92,66),n.quadraticCurveTo(64,58,42,66),n.closePath(),n.fill(),Yh(n,67,42,9,`#1d2430`);else{n.fillStyle=`#ffffff`,n.beginPath(),n.arc(64,62,54,0,Math.PI*2),n.fill(),n.shadowColor=`transparent`,n.fillStyle=`#2b3442`,n.beginPath(),n.roundRect(34,26,6,72,3),n.fill(),n.save(),n.beginPath(),n.moveTo(40,28),n.quadraticCurveTo(64,20,96,30),n.lineTo(96,70),n.quadraticCurveTo(64,60,40,70),n.closePath(),n.clip();let e=10.5;for(let t=0;t<6;t++)for(let r=0;r<5;r++)n.fillStyle=(t+r)%2==0?`#1d2430`:`#ffffff`,n.fillRect(40+t*e,20+r*e,e,e);n.restore(),n.strokeStyle=`#1d2430`,n.lineWidth=2,n.beginPath(),n.moveTo(40,28),n.quadraticCurveTo(64,20,96,30),n.lineTo(96,70),n.quadraticCurveTo(64,60,40,70),n.stroke()}let r=new pa(t);r.colorSpace=Ue;let i=new li(new Yr({map:r,fog:!1,toneMapped:!1,transparent:!0}));return i.scale.set(6,6,1),i}function rh(e,t){let n=document.createElement(`canvas`);n.width=64,n.height=64;let r=n.getContext(`2d`),i=r.createRadialGradient(32,32,2,32,32,32);return i.addColorStop(0,e),i.addColorStop(1,t),r.fillStyle=i,r.fillRect(0,0,64,64),new pa(n)}var ih=140,ah=90,oh=10,sh={largeur:140,hauteur:24,profondeur:140},ch=class{objet;positions;points;longueurs;phases;temps=0;constructor(){this.points=new Float32Array(420),this.longueurs=new Float32Array(ih),this.phases=new Float32Array(ih);for(let e=0;e<ih;e++)this.points[e*3]=(Math.random()-.5)*sh.largeur,this.points[e*3+1]=2+Math.random()*sh.hauteur,this.points[e*3+2]=(Math.random()-.5)*sh.profondeur,this.longueurs[e]=6+Math.random()*6,this.phases[e]=Math.random()*Math.PI*2;let e=2800;this.positions=new Float32Array(e*3);let t=new Float32Array(e*4);for(let e=0;e<ih;e++)for(let n=0;n<oh;n++)for(let r=0;r<2;r++){let i=((e*oh+n)*2+r)*4,a=(n+r)/oh;t[i]=1,t[i+1]=1,t[i+2]=1,t[i+3]=Math.sin(Math.PI*a)}let n=new Rr;n.setAttribute(`position`,new wr(this.positions,3)),n.setAttribute(`color`,new wr(t,4)),this.objet=new ia(n,new Ki({vertexColors:!0,transparent:!0,opacity:.6,depthWrite:!1})),this.objet.frustumCulled=!1,this.objet.visible=!1}miseAJour(e,t,n,r,i,a=1){if(this.objet.visible=r!==null&&r>0,!this.objet.visible||r===null)return;this.temps+=i;let o=ef(n),s=-o.z,c=o.x,l=12+18*r;this.objet.material.opacity=(.35+.4*r)*(a>1?.5:1);let u=a>1?ih:ah;this.objet.geometry.setDrawRange(0,u*oh*2);let d=Math.sqrt(a),f=sh.largeur/2,p=sh.profondeur/2,m=.45+.35*r;for(let n=0;n<u;n++){let r=n*3,u=this.points[r]+o.x*l*i/a,h=this.points[r+2]+o.z*l*i/a;u>f&&(u-=sh.largeur),u<-f&&(u+=sh.largeur),h>p&&(h-=sh.profondeur),h<-p&&(h+=sh.profondeur),this.points[r]=u,this.points[r+2]=h;let g=this.points[r+1],_=this.longueurs[n],v=this.phases[n],y=0,b=0,x=0;for(let r=0;r<=oh;r++){let i=r/oh,l=Math.sin(v+this.temps*5-i*5.5)*m*d*(.4+i),f=Math.cos(v*1.3+this.temps*3.5-i*4)*m*.35,p=e+u*a-o.x*_*d*i+s*l,S=g+f,C=t+h*a-o.z*_*d*i+c*l;if(r>0){let e=(n*oh+r-1)*6;this.positions[e]=y,this.positions[e+1]=b,this.positions[e+2]=x,this.positions[e+3]=p,this.positions[e+4]=S,this.positions[e+5]=C}y=p,b=S,x=C}}this.objet.geometry.attributes.position.needsUpdate=!0}},lh=600,uh=70,dh=class{objet;positions;gouttes;constructor(){this.gouttes=new Float32Array(lh*3);for(let e=0;e<lh;e++)this.gouttes[e*3]=(Math.random()-.5)*uh,this.gouttes[e*3+1]=Math.random()*30,this.gouttes[e*3+2]=(Math.random()-.5)*uh;this.positions=new Float32Array(lh*6);let e=new Rr;e.setAttribute(`position`,new wr(this.positions,3)),this.objet=new ia(e,new Ki({color:0xcfdbe6,transparent:!0,opacity:.35,depthWrite:!1})),this.objet.frustumCulled=!1,this.objet.visible=!1}miseAJour(e,t,n,r,i){if(!this.objet.visible)return;let a=uh/2;for(let o=0;o<lh;o++){let s=o*3,c=this.gouttes[s]+n*i,l=this.gouttes[s+1]-38*i,u=this.gouttes[s+2]+r*i;l<0&&(l+=30),c>a&&(c-=uh),c<-35&&(c+=uh),u>a&&(u-=uh),u<-35&&(u+=uh),this.gouttes[s]=c,this.gouttes[s+1]=l,this.gouttes[s+2]=u;let d=o*6;this.positions[d]=e+c,this.positions[d+1]=l,this.positions[d+2]=t+u,this.positions[d+3]=e+c-n*.03,this.positions[d+4]=l+1.1,this.positions[d+5]=t+u-r*.03}this.objet.geometry.attributes.position.needsUpdate=!0}};function fh(e,t){let n=new Ro(new $a(e.map(([e,t])=>new I(e,t))),{depth:t,bevelEnabled:!0,bevelThickness:t*.6,bevelSize:t*.8,bevelSegments:2,curveSegments:6});return n.rotateX(Math.PI/2),n.translate(0,t/2,0),n}function ph(e){let t=Ed(e.map(([e,t])=>{let n=e.index?e.toNonIndexed():e.clone();n.deleteAttribute(`uv`);let r=new z(t),i=n.getAttribute(`position`).count;return n.setAttribute(`color`,new B(Array(i).fill(0).flatMap(()=>[r.r,r.g,r.b]),3)),n}));return t.computeVertexNormals(),t}function mh(e){let t=0xfbfcfd,n=2830134,r=.22,i=[[new Ho([[0,-1.1],[.16,-.95],[.26,-.4],[.28,.2],[.2,.7],[.08,.95],[0,1]].map(([e,t])=>new I(e,t)),14).rotateX(Math.PI/2).scale(1,.85,1),t],[new Jo(r,14,10).translate(0,r*.55,.88),t],[new xa(r*.32,.36,8).rotateX(Math.PI/2).translate(0,r*.45,1.193),0xffc23a],[new Jo(r*.09,6,4).translate(0,r*.36,1.218),0xe8503a],[fh([[-.2,0],[.2,0],[.32,-.38],[0,-.32],[-.32,-.38]],.04).translate(0,.05,-.94),t],[fh([[.32,-.32],[.32,-.38],[0,-.32],[-.32,-.38],[-.32,-.32],[0,-.26]],.042).translate(0,.054,-.94),n]];for(let e of[-1,1])i.push([new Jo(.05,8,6).translate(e*r*.62,r*.78,.979),n]);let a=new R;a.add(new V(ph(i),e));let o=ph([[fh([[0,-.3],[1.1,-.2],[1.15,.15],[0,.3]],.05),t]]),s=ph([[fh([[0,-.2],[1.3,0],[1.75,.2],[.05,.2]],.04),t],[fh([[1.05,0],[1.75,.2],[1,.18]],.045).translate(0,.005,0),n]]),c=[],l=[];for(let t of[-1,1]){let n=new R;n.position.set(t*.18,.12,.1),n.scale.x=t,n.add(new V(o,e));let r=new R;r.position.x=1.08,r.add(new V(s,e)),n.add(r),a.add(n),c.push(n),l.push(r)}return{g:a,epaules:c,coudes:l}}var hh=class{objet=new R;oiseaux=[];constructor(){let e=U({vertexColors:!0,side:2});for(let t=0;t<4;t++){let n=mh(e);n.g.scale.setScalar(.6),this.objet.add(n.g),this.oiseaux.push({...n,rayon:14+t*7,vitesse:.35+t*.07,phase:t*1.9,hauteur:13+t*2.5})}}miseAJour(e,t,n){if(this.objet.visible)for(let r of this.oiseaux){let i=r.phase+n*r.vitesse;r.g.position.set(e+Math.cos(i)*r.rayon,r.hauteur+8+Math.sin(n*.7+r.phase)*1.5,t-70+Math.sin(i)*r.rayon),r.g.rotation.set(0,-i,.3);let a=Math.sin(n*6+r.phase)*.45;r.epaules.forEach((e,t)=>e.rotation.z=(t===0?-1:1)*a);for(let e of r.coudes)e.rotation.z=-Math.sin(n*6+r.phase-.6)*.5-.45}}};function gh(e,t){let n=new R;n.position.set(e.x,0,e.z);let r=new V(new Ho([[.01,-.6],[1.2,-.5],[1.65,.1],[1.75,.8],[1.55,1.55],[1.05,2.05],[.01,2.2]].map(([e,t])=>new I(e,t)),28),U({color:sp.bouee,roughness:.55}));r.name=`corps`,n.add(r);let i=new V(new Yo(1.74,.3,10,32).rotateX(Math.PI/2),U({color:0xffffff,roughness:.5}));i.position.y=.8,n.add(i);let a=new V(new ba(.42,.62,1.6,16),U({color:sp.bouee,roughness:.55}));a.name=`sommet`,a.position.y=2.9,n.add(a);let o=new V(new Yo(.55,.16,8,20).rotateX(Math.PI/2),U({color:0xffc83d,emissive:0xffa21a,emissiveIntensity:.35}));o.position.y=3.75,n.add(o);let s=new V(new Jo(.45,14,8,0,Math.PI*2,0,Math.PI/2),U({color:0xffffff,roughness:.5}));s.position.y=3.72,n.add(s);let c=new V(new Jo(.3,10,8),U({color:0xffffff,emissive:0xffe9a0,emissiveIntensity:1.5}));c.position.y=4.4,n.add(c);let l=sg(4.5);l.position.y=4.4,n.add(l);let u=new V(new Yo(e.rayon,.28,6,64),new gi({color:0xffffff,transparent:!0,opacity:.75}));u.name=`cercle`,u.rotation.x=-Math.PI/2,u.position.set(e.x,.6,e.z);let d=th(String(t),`#ff8a1f`);return d.scale.set(4.2,4.2,1),d.position.y=7.5,n.add(d),n.userData.cercle=u,n}var _h=new L;function vh(e,t,n,r,i,a,o=null){e.anneauArrivee.scale.setScalar(1+Math.sin(t*3)*.02);let s=e.anneauArrivee.position;s.y=Cp(s.x,s.z,t);let c=r>=e.bouees.length;for(let t of e.anneauArrivee.children){let e=t.material;e.opacity=t.name===`corde`?c?.9:.25:c?1:.35,e.transparent=e.opacity<1}let l=1.3+Math.sin(t*2.2)*.5;e.repere.traverse(e=>{e.name===`oeil`&&(e.material.emissiveIntensity=l)});let u=e.coffre.getObjectByName(`or`);u&&(u.material.emissiveIntensity=.7+Math.sin(t*3.1)*.3);let d=e.repaire.getObjectByName(`drapeauRepaire`),f=o?o.force:.3;d&&(o&&(d.rotation.y=o.angle-e.repaire.rotation.y),Vg(d,t,f));let p=e.ponton.getObjectByName(`drapeauPonton`);p&&(o&&(p.rotation.y=o.angle-e.ponton.rotation.y),Vg(p,t,f));let m=e.repaire.getObjectByName(`debris`);if(m)for(let e of m.children)e.getWorldPosition(_h),e.position.y=Cp(_h.x,_h.z,t)*.9+.1,e.rotation.x=Math.sin(t*1.3+e.userData.phase)*.15;for(let n of e.flammes)n.children.forEach((e,n)=>{let r=e.userData.h,i=e.userData.r,a=1+.22*Math.sin(t*7.3+n*1.7)+.1*Math.sin(t*17+n*2.3);e.scale.set(i*(1+.1*Math.sin(t*11+n*2)),r*a,i*(1+.1*Math.cos(t*9+n))),e.rotation.z=.12*Math.sin(t*4.3+n*3)});let h=e.repaire.getObjectByName(`canon`);if(h){let n=e.tirAu===null?99:t-e.tirAu,r=h.getObjectByName(`fumee`),i=h.getObjectByName(`eclair`);i.material.opacity=n<.25?1-n/.25:0,i.scale.setScalar(1+n*4);let a=Math.min(1,n/2.4),o=1-(1-a)**3;for(let e of r.children)e.material.opacity=n<2.4?.9*(1-a)**1.5:0,e.visible=n<2.4,e.scale.setScalar(e.userData.taille*(.4+1.6*o)),e.position.copy(e.userData.direction).multiplyScalar(2.2*o),e.position.y+=.8*a;h.position.x=n<.6?.45*Math.sin(n/.6*Math.PI):0}let g=Math.min(1,Math.max(0,(Math.hypot(i-s.x,a-s.z)-6)/40));e.colonneArrivee.material.opacity=(c?.32+Math.sin(t*2)*.06:.08)*g;let _=Math.min(1,Math.max(0,(Math.hypot(i-s.x,a-s.z)-50)/90)),v=e.faisceauArrivee.material;v.opacity=(c?.45+Math.sin(t*1.6)*.07:.12)*_,e.faisceauArrivee.visible=v.opacity>.01;let y=e.panneauDepart;y.material.opacity=Math.min(1,Math.max(0,(Math.hypot(i-y.position.x,a-y.position.z)-22)/25)),y.visible=y.material.opacity>.01;let b=e.repere.getObjectByName(`faisceau`);b&&(b.rotation.y=t*.8),e.bouees.forEach((e,n)=>{let i=Cp(e.position.x,e.position.z,t);e.position.y=i*.8-.3,e.rotation.x=(Cp(e.position.x,e.position.z-2,t)-i)*.25,e.rotation.z=(Cp(e.position.x+2,e.position.z,t)-i)*.25;let a=n<r,o=n===r,s=a?sp.boueePassee:sp.bouee;for(let t of[`corps`,`sommet`])e.getObjectByName(t).material.color.setHex(s);let c=e.userData.cercle;c.visible=!a,c.position.y=.6+i,c.scale.setScalar(o?1+Math.sin(t*4)*.08:1),c.material.color.setHex(o?sp.arrivee:0xffffff)})}var yh=Math.PI-.75;function bh(e,t){let n=If(e),r=Ff.anneau-Ff.bras*1.1-7.5,i=wh(n,yh+(2.5+t*.75+.6)/r,r),a={x:Math.cos(yh)*n.u.x+Math.sin(yh)*n.v.x,z:Math.cos(yh)*n.u.z+Math.sin(yh)*n.v.z};return{x:i.x,z:i.z,cap:Math.atan2(-a.x,-a.z)}}var xh=[];function Sh(e){let t=If(e),n=wh(t,yh,Ff.anneau+2.2*Ff.bras),r=new L(n.x,34,n.z),i=wh(t,yh-.35,Ff.anneau+.3*Ff.bras);return{departs:xh.length?xh.map(e=>e.clone()):[new L(i.x,10,i.z)],centre:r}}function Ch(e,t,n,r,i){let a=Math.atan2(i.x-t,i.z-r);e.ajouter(Nm,9067058,W(t,n+.45,r,0,a,0,1.5,.9,2).clone(),0xc08a52,.85);for(let i of[-1,1])e.ajouter(Mm,7226406,G(W(t,n+.55,r,0,a,0).clone(),W(i*.85,0,.3,0,0,Math.PI/2,.55,.18,.55)),0xf2b705,.9);let o=new L(t,n+1.1,r),s=i.clone().sub(o).normalize(),c=2.6,l=new Rt().setFromUnitVectors(new L(0,1,0),s),u=o.clone().addScaledVector(s,c*.45);e.ajouter(Mm,2828856,new ln().compose(u,l,new L(.5,c,.5)),5920880,.85),e.ajouter(rm,2828856,new ln().compose(o.clone().addScaledVector(s,-.13),l,new L(.62,.62,.62)),5920880,.85);for(let t of[.1,.55])e.ajouter(Mm,0xc9920a,new ln().compose(o.clone().addScaledVector(s,c*t),l,new L(.58,.14,.58)),0xffd75a,.95);let d=o.clone().addScaledVector(s,c*.95);return e.ajouter(Mm,2828856,new ln().compose(d,l,new L(.66,.3,.66)),0xc9920a,.9),d.addScaledVector(s,.2)}function wh(e,t,n){let r=Math.cos(t),i=Math.sin(t);return{x:e.cx+n*(r*e.u.x+i*e.v.x),z:e.cz+n*(r*e.u.z+i*e.v.z)}}function Th(e,t,n,r,i=-1/0){let a=Ff.anneau,o=Ff.bras,s=e.ouverture,c=2*Math.PI-e.ouverture,l=[],u=[],d=t=>({x:Math.cos(t)*e.u.x+Math.sin(t)*e.v.x,z:Math.cos(t)*e.u.z+Math.sin(t)*e.v.z}),f=t=>({x:-Math.sin(t)*e.u.x+Math.cos(t)*e.v.x,z:-Math.sin(t)*e.u.z+Math.cos(t)*e.v.z}),p=e=>1+.05*Math.sin(e*11+r)+.035*Math.sin(e*23+r*3);for(let[r,u]of t){let t=r*o,m=(e,t=0)=>Math.max(i,u>1?1+(u-1)*n(e,t):u),h=(e,t,n)=>l.push(e,n,t);for(let n=0;n<=72;n++){let r=s+(c-s)*n/72,i=wh(e,r,a+t*p(r));h(i.x,i.z,m(r))}let g=wh(e,c,a),_=d(c),v=f(c);for(let e=1;e<9;e++){let n=Math.PI*e/9;h(g.x+t*(Math.cos(n)*_.x+Math.sin(n)*v.x),g.z+t*(Math.cos(n)*_.z+Math.sin(n)*v.z),m(c,e/9))}for(let n=0;n<=72;n++){let r=c-(c-s)*n/72,i=wh(e,r,a-t*p(r+1.7));h(i.x,i.z,m(r,1))}let y=wh(e,s,a),b=d(s),x=f(s);for(let e=1;e<9;e++){let n=Math.PI*e/9;h(y.x-t*(Math.cos(n)*b.x+Math.sin(n)*x.x),y.z-t*(Math.cos(n)*b.z+Math.sin(n)*x.z),m(s,1-e/9))}}for(let e=0;e<t.length-1;e++)for(let t=0;t<162;t++){let n=e*162+t,r=e*162+(t+1)%162;u.push(n,r,n+162,r,r+162,n+162)}let m=new Rr;return m.setAttribute(`position`,new B(l,3)),m.setIndex(u),m.computeVertexNormals(),m}var Eh=(()=>{let e=new Rr;return e.setAttribute(`position`,new B([-.5,0,0,.5,0,0,0,-1,0,.5,0,0,-.5,0,0,0,-1,0],3)),e.computeVertexNormals(),e})(),Dh=[0xfff0c8,0xffc9cf,0xc9f2da,0xc4e6ff,0xfff1a0],Oh=[0xe8574a,4165592,0xf08a3c,9069522,3124874];function kh(e,t,n,r,i,a,o=1){let s=W(t,i===null?2.2:i+.25,n,0,r,0,o,o,o).clone(),c=Dh[a%Dh.length],l=Oh[(a*3+1)%Oh.length];if(i===null){for(let[t,n]of[[-2.1,-1.9],[2.1,-1.9],[-2.1,1.9],[2.1,1.9]])e.ajouter(am,8014890,G(s,W(t,-1.9/o,n,0,0,0,.8,3.6/o,.8)),0x9c6a3e);e.ajouter(Nm,0xb07a48,G(s,W(0,-.1,.6,0,0,0,5.2,.3,5.4)),0xd29a62,.9)}i!==null&&e.ajouter(Nm,0x9a90a8,G(s,W(0,-1.4,0,0,0,0,4.4,2.8,3.8)),0xc8c0d4,.85);let u=2.6+a%3*.5;e.ajouter(Nm,c,G(s,W(0,u/2,0,0,0,0,4,u,3.4)),c,.88);for(let[t,n]of[[-2,-1.7],[2,-1.7],[-2,1.7],[2,1.7]])e.ajouter(Nm,9067058,G(s,W(t,u/2,n,0,0,0,.3,u,.3)),0xa8744a,1);let d=jh;if(e.ajouter(d,l,G(s,W(0,u+1.1,0,0,0,0,3.3,2.2,2.9)),Mh(l),.8),a%2==0&&e.ajouter(Nm,0xb9b0a2,G(s,W(1.1,u+1.6,-.6,0,0,0,.6,1.6,.6)),0xe0d8cc,.9),e.ajouter(rm,5913122,G(s,W(-.7,.85,1.72,0,0,0,.6,1,.1)),8016434,1),e.ajouter(Nm,0xffd86b,G(s,W(.9,u*.62,1.72,0,0,0,.9,.8,.08)),0xfff2b0,1),e.ajouter(Nm,9067058,G(s,W(.9,u*.62-.5,1.8,0,0,0,1.2,.18,.3)),0xa8744a,1),a%3==1)for(let t=0;t<3;t++)e.ajouter(im,K.fleurs[(a+t)%4],G(s,W(.6+t*.3,u*.62-.3,1.85,0,0,0,.16,.14,.16)),K.fleurs[(a+t)%4],1);return new L(.9,u*.62,2.1).applyMatrix4(s)}function Ah(e,t,n,r){return e.ajouter(am,5913122,W(t,n+1.3,r,0,0,0,.45,2.6,.45).clone(),8016434,1),e.ajouter(Nm,3811866,W(t,n+2.55,r,0,0,0,.75,.12,.75).clone(),5914672,1),e.ajouter(rm,0xffc94a,W(t,n+2.95,r,0,0,0,.32,.4,.32).clone(),0xfff2b0,1),e.ajouter(jh,3811866,W(t,n+3.45,r,0,0,0,.42,.4,.42).clone(),5914672,1),new L(t,n+2.95,r)}var jh=new xa(Math.SQRT2,1,4,1).rotateY(Math.PI/4);function Mh(e){return new z(e).lerp(new z(0xffffff),.35).getHex()}function Nh(e,t){let n=[],r=If(t),i=Ff.anneau,a=Ff.bras,o=r.ouverture,s=2*Math.PI-r.ouverture,c=2.3,l=[],u=e=>{let t=Math.max(0,1-Math.min(e-o,s-e)/.7),n=Math.exp(-(((e-(Math.PI-.85))/.55)**2));return .75+.3*Math.sin(e*4+1)**2*(1-n)+.3*t*t+.75*n},d=(e,t)=>{let n=Math.min(e-o,s-e),r=Math.min(1,n/.62);return(1.25*(1-r*r*(3-2*r))-.25)*(1-.85*t*t)-.25*t},f=[[.95,.3],[.93,1.2],[.905,7*.35],[.89,7*.7],[.885,7*.95],[.87,7],[.6,5.8],[.2,5.4]],p=[[.855,6.65],[.885,7.12],[.875,7.55],[.75,7.85],[.45,8.3],[.1,8.6]],m=Th(r,[[1.24,-.9],[1.17,-.15],[1.1,.3],[1.02,.62],[.92,.8],[.5,.85],[0,.85]],()=>1,c);e.ajouter(m,K.sableMouille,new ln,K.sable,.95),m.dispose();let h=[[.86,.62],[.9,1],[.86,1.4],[.72,3.6999999999999997],[.48,6.32],[.22,7.699999999999999],[0,8]],g=Th(r,h,u,2.9);e.ajouter(g,K.herbeBas,new ln,K.herbeHaut,.85),g.dispose();let _=Th(r,f,d,4.199999999999999,-2);e.ajouter(_,K.falaise,new ln,K.falaiseHaut,.75),_.dispose();let v=Th(r,p,d,4.199999999999999,-2);e.ajouter(v,K.herbeBas,new ln,K.herbeHaut,.85),v.dispose();let y=(e,t)=>{let n=bm(h,t),r=n>1?1+(n-1)*u(e):n;if(t>.875)return r;let i=bm(p,Math.max(.1,t));return Math.max(r,1+(i-1)*d(e,0))},b=e=>Math.atan2(r.cx-e.x,r.cz-e.z);for(let[t,n]of[[o,1],[s,-1]])for(let o=0;o<5;o++){let s=wh(r,t+n*(.04+o*.13),i+(o%2?-.75:1.03)*a);hm(e,s.x,.2,s.z,2.2+o*7%3*.9,c+o*1.3+n,o%2==0)}let x=o+.14,S=wh(r,x,i),C=new L(S.x,y(x,0)-.3,S.z);for(let t=0;t<=36;t++){let n=t/36,o=.9*(1-n)+.12*n,s=x+.36*(1-n)+.07*Math.sin(n*Math.PI*3),c=wh(r,s,i-o*a);e.ajouter(Mm,0xa8784a,W(c.x,y(s,o)-.1,c.z,0,0,0,1.15,.3,1.15).clone(),0xc49a68,1)}let w=wh(r,o+.32,i+.9*a);Sm(e,w.x,w.z,7,3.3);for(let[t,c]of[[o,1],[s,-1]]){let o=wh(r,t,i),s=wh(r,t,i+1),l=wh(r,t-c*.01,i),u=Math.hypot(l.x-o.x,l.z-o.z),d=.66,f={x:o.x+d*a*((l.x-o.x)/u)*.8+d*a*.6*(s.x-o.x),z:o.z+d*a*((l.z-o.z)/u)*.8+d*a*.6*(s.z-o.z)};n.push(new L(f.x,y(t,d)-.3,f.z));for(let n=0;n<3;n++){let o=t+c*(.1+n*.17),s=wh(r,o,i+(1+n%2*.04)*a);mm(e,W(s.x,.2,s.z,0,o*3+n,0).clone(),1.3+n%2*.5,22.3+n+c,!0)}}let T=0;for(let t=o+.45;t<s-.45;t+=.31,T++){if(t>Math.PI-1.75&&t<Math.PI+1.65&&!(T%4==0&&t<Math.PI))continue;let n=T%2?.35:-.25,o=wh(r,t,i+n*a),s=y(t,Math.abs(n))-.25,l=W(o.x,s,o.z,0,t,0).clone();if(T%3==0?um(e,l,3+T%2,T):lm(e,l,6+T%2*2,.8+T%3*.4,t+T),T%2==0){let n=wh(r,t+.12,i-.6*a);dm(e,W(n.x,y(t+.12,.6)-.2,n.z).clone(),.9,c+T)}}for(let t=0;t<6;t++){let n=o+.5+t*.8,s=wh(r,n,i-a*1.03);t%2?gm(e,s.x,.62,s.z,n):vm(e,s.x,.6,s.z,n)}let E=[Math.PI+.5,Math.PI+.95,Math.PI+1.4],D=i-a*1.1-3.6;E.forEach((t,n)=>{let i=wh(r,t,D);l.push(kh(e,i.x,i.z,b(i),null,n))});let O=i-a*1.1-.6;for(let t=E[0]-.1;t<E[E.length-1];t+=.075){let n=wh(r,t,O),i=wh(r,t+.075,O);e.ajouter(Nm,0xb07a48,W((n.x+i.x)/2,2,(n.z+i.z)/2,0,Math.atan2(i.x-n.x,i.z-n.z),0,2.2,.25,Math.hypot(i.x-n.x,i.z-n.z)+.1).clone(),0xd29a62,.9),e.ajouter(am,8014890,W(n.x,.4,n.z,0,0,0,.7,3.2,.7).clone(),0x9c6a3e)}Ph(e,wh(r,E[0],D),wh(r,E[2],D),7.5,1.6,!1);for(let t=0;t<4;t++){let n=wh(r,E[0]-.05+t*.32,O+1);l.push(Ah(e,n.x,2.1,n.z))}[[Math.PI-1.45,-.55],[Math.PI-.3,-.55],[Math.PI-1.2,-.2],[Math.PI-.5,-.25],[Math.PI-.1,-.05],[Math.PI-1.6,.3],[Math.PI-1.1,.4],[Math.PI-.4,.4]].forEach(([t,n],o)=>{let s=wh(r,t,i+n*a);l.push(kh(e,s.x,s.z,b(s),y(t,Math.abs(n)),o+3,1+o%3*.08))});let k=wh(r,yh-.05,i+.05*a);l.push(kh(e,k.x,k.z,b(k),y(yh-.05,.05),11,1.5));let A=wh(r,yh+.12,i-.32*a);e.ajouter(am,8014890,W(A.x,y(yh+.12,.32)+1.5,A.z,0,0,0,.6,3.5,.6).clone(),0x9c6a3e),e.ajouter(rm,0xf2b705,W(A.x,y(yh+.12,.32)+3.4,A.z,0,b(A),0,.9,.9,.2).clone(),0xffe27a,.9);for(let t=0;t<=16;t++){let n=t/16,o=1-n,s=yh+.16*Math.sin(n*Math.PI*2.5),c=wh(r,s,i-o*a);if(e.ajouter(Mm,0xf3d9a0,W(c.x,y(s,o)-.05,c.z,0,0,0,1.3,.22,1.3).clone(),0xffecc0,1),t%5==2){let t=wh(r,s+.06,i-o*a);l.push(Ah(e,t.x,y(s+.06,o),t.z))}}{let t=wh(r,yh,i+2.2*a),n=new L(t.x,34,t.z);xh=[-.24,.24].map(t=>{let o=wh(r,yh+t,i-.72*a);return Ch(e,o.x,y(yh+t,.72)-.1,o.z,n)})}return Ph(e,wh(r,Math.PI-1.2,i-.2*a),wh(r,Math.PI-.5,i-.25*a),y(Math.PI-.85,.2)+6,1.2,!1),{halos:l,g:r,feu:C,torches:n}}function Ph(e,t,n,r,i,a,o=r){let s=Math.hypot(n.x-t.x,n.z-t.z),c=Math.max(4,Math.round(s/1.6)),l=Math.atan2(n.x-t.x,n.z-t.z),u=e=>new L(t.x+(n.x-t.x)*e,r+(o-r)*e-i*4*e*(1-e),t.z+(n.z-t.z)*e);for(let t=0;t<c;t++){let n=t/c,r=(t+1)/c;e.ajouter(am,5916212,sm(u(n),u(r),.25),5916212,1);let i=u((n+r)/2),o=a?t%2?2763306:0xffffff:[0xff6f5e,0xffd447,5224703,8381546,0xff8fd0][t%5];e.ajouter(Eh,o,W(i.x,i.y,i.z,0,l+Math.PI/2,0,s/c*.8,a?1.6:1.1,1).clone(),o,1)}}function Fh(e){let t=document.createElement(`canvas`);t.width=4,t.height=128;let n=t.getContext(`2d`),r=n.createLinearGradient(0,0,0,128);return r.addColorStop(0,`rgba(255,255,255,0)`),r.addColorStop(.6,`rgba(255,255,255,0.3)`),r.addColorStop(1,`rgba(255,255,255,1)`),n.fillStyle=r,n.fillRect(0,0,4,128),new V(new Wo(e,10),new gi({map:new pa(t),color:0xffd86b,transparent:!0,opacity:.28,depthWrite:!1,blending:2,side:2,fog:!1}))}function Ih(e){let t=new R,n=new V(new ba(.3,.3,e*2,8).rotateZ(Math.PI/2),new gi({color:sp.arrivee,transparent:!0,opacity:.9}));n.name=`corde`,t.add(n);let r=Math.max(4,Math.round(e*2/4)),i=new jp;for(let t=0;t<=r;t++)qm(i,W(-e+2*e*t/r,.15,0,.15*Math.sin(t*1.7),t*.9,.15*Math.cos(t*2.3),1.15,1.15,1.15));for(let e of i.maillages(Dp()))e.name=`tonneaux`,t.add(e);return t}function Lh(e,t=0){let n=new R,r=new jp;e.iles.forEach((e,t)=>Em(r,e,t*1.7+.4));let i=(e.dangers??[]).filter(e=>e.sorte===`boulet`),a=i.length?{x:i.reduce((e,t)=>e+t.x,0)/i.length,z:i.reduce((e,t)=>e+t.z,0)/i.length}:e.depart;for(let t of e.iles)t.fort&&Am(r,t,Math.atan2(a.x-t.x,a.z-t.z));e.rochers.forEach((e,t)=>Fm(r,e,t*.9+.2));let o=e.arrivee,{halos:s,g:c,feu:l,torches:u}=Nh(r,o),d=o.face??0,f=o.rayon;for(let e of r.maillages())n.add(e);let p=Lm();p.getObjectByName(`faisceau`).visible=(e.ambiance??`beau`)!==`beau`;let m=wh(c,2*Math.PI-c.ouverture-.12,Ff.anneau+1.5);p.position.set(m.x,.6,m.z),p.rotation.y=d,p.scale.setScalar(1.05),n.add(p);let h=ug();h.position.copy(l),h.scale.setScalar(.85),n.add(h);let g=[h.getObjectByName(`flammes`)];for(let e of u){let t=fg();t.position.copy(e),n.add(t),g.push(t.getObjectByName(`flammes`))}let _=yh,v=wh(c,_,Ff.anneau-Ff.bras*1.1-6),y=Qm();y.position.set(v.x,0,v.z),y.rotation.y=Math.atan2(v.x-c.cx,v.z-c.cz),n.add(y);let b=Rm(),x=wh(c,_+.3,Ff.anneau-Ff.bras*.82);b.position.set(x.x,1,x.z),b.rotation.y=Math.atan2(c.cx-x.x,c.cz-x.z),n.add(b);for(let e of s){let t=sg(3);t.position.copy(e),n.add(t)}let S=$m(),C=17+(t>0?t+3:0),w=e.depart.x+Math.cos(e.depart.cap)*C-Math.sin(e.depart.cap)*6,T=e.depart.z-Math.sin(e.depart.cap)*C-Math.cos(e.depart.cap)*6;S.position.set(w,0,T),S.rotation.y=e.depart.cap,n.add(S);let E=nh(`depart`);E.position.set(w,15,T),n.add(E);let D=Ih(f);D.position.set(o.x,.6,o.z),D.rotation.y=d,n.add(D);let O=Fh(f*2);O.position.set(o.x,5,o.z),O.rotation.y=d,O.renderOrder=2,n.add(O);let k=pg(f+1,2.5,90);return k.position.set(o.x,0,o.z),k.rotation.y=d,n.add(k),{groupe:n,anneauArrivee:D,colonneArrivee:O,faisceauArrivee:k,flammes:g,bouees:(e.bouees??[]).map((e,t)=>{let r=gh(e,t+1);return n.add(r,r.userData.cercle),r}),repere:p,coffre:b,repaire:S,ponton:y,tirAu:null,panneauDepart:E}}function Rh(e,t,n){return r=>e*Math.sin(Math.PI/2*Math.min(1,r/.5))**+t*(1-(1-n)*Math.max(0,(r-.55)/.45)**2)}function zh(e,t,n){return-e*Math.max(0,n)**1.5*Math.max(0,1-t/.3)**2}function Bh(e,t,n,r,i=[`#c27a3e`,`#cd8746`,`#b87137`,`#c88140`],a=0xffc23a,o=0,s=8014374){let c=[],l=[],u=[],d=-e/2;for(let i=0;i<=72;i++){let a=i/72,s=t(a),u=n(a),f=r(a),p=d+a*e;for(let t=0;t<=40;t++){let n=(t/20-1)*(Math.PI/2),r=Math.cos(n),i=s*Math.sin(n),d=-f*r**1.2+(u+f)*(1-r);c.push(i,d,p+zh(o,a,(d+f)/(u+f))),l.push(a*e/3,(d+f)/(u+f))}}for(let e=0;e<72;e++)for(let t=0;t<40;t++){let n=e*41+t,r=n+41;u.push(n,r,n+1,n+1,r,r+1)}let f=2952;for(let e=0;e<20;e++)u.push(f+e,f+e+1,2992-e),u.push(f+e+1,2992-e-1,2992-e);let p=new Rr;p.setAttribute(`position`,new B(c,3)),p.setAttribute(`uv`,new B(l,2)),p.setIndex(u),p.computeVertexNormals();let m=zm(i,`rgba(90,45,15,0.45)`);m.repeat.set(1,1.6);let h=new V(p,U({map:m,roughness:.5,side:2})),g=[],_=[],v=[],y=[];for(let i=0;i<=72;i++){let a=i/72,s=t(a),c=n(a),l=r(a),u=d+a*e,f=u+zh(o,a,(c-.08+l)/(c+l)),p=u+zh(o,a,(c+.02+l)/(c+l)),m=u+zh(o,a,(c-.16+l)/(c+l));g.push(-s*.97,c-.08,f,s*.97,c-.08,f),v.push(-s*1.01,c+.02,p,-s*1.01,c-.16,m,s*1.01,c+.02,p,s*1.01,c-.16,m)}for(let e=0;e<72;e++){let t=e*2;_.push(t,t+2,t+1,t+1,t+2,t+3);let n=e*4;y.push(n,n+4,n+1,n+1,n+4,n+5,n+2,n+3,n+6,n+3,n+7,n+6)}let b=new Rr;b.setAttribute(`position`,new B(g,3)),b.setIndex(_),b.computeVertexNormals();let x=new V(b,U({color:0xefe0c0,roughness:.8,side:2})),S=new Rr;S.setAttribute(`position`,new B(v,3)),S.setIndex(y),S.computeVertexNormals();let C=new V(S,U({color:a,emissive:a,emissiveIntensity:.12,side:2})),w=n(0),T=r(0),E=[];for(let t=0;t<=8;t++){let n=-.1+t/8*1.25,r=-T+n*(w+T),i=Math.max(0,-n)*.1;E.push(new L(0,r,d+i*e+zh(o,0,n)+.04))}let D=new V(new Xo(new Ma(E),24,.1,12),U({color:s}));D.name=`etrave`,D.userData.tete=E[E.length-1];let O=i=>{let a=[];for(let s=1;s<=72;s++){let c=s/72,l=n(c),u=r(c);a.push(new L(i*t(c)*.99,l+.03,d+c*e+zh(o,c,(l+.03+u)/(l+u))))}return new Xo(new Ma(a),96,.075,10)},k=new V(Ed([O(-1),O(1)]),U({color:s})),A=new R;return A.add(h,x,C,D,k),A}var Vh={toile:`#fff8ea`,rayures:`#e5372b`};function Hh(e,t,n=Vh.toile){let r=document.createElement(`canvas`);r.width=4,r.height=256;let i=r.getContext(`2d`);i.fillStyle=n,i.fillRect(0,0,4,256),i.fillStyle=e;let a=256/(t*2+1);for(let e=0;e<t;e++)i.fillRect(0,256-a*(e*2+2),4,a);let o=new pa(r);return o.colorSpace=Ue,o}function Uh(e,t,n,r,i){let a=new Rr;a.setAttribute(`position`,new B(e,3)),a.setAttribute(`uv`,new B(n,2)),a.setIndex(r),a.computeVertexNormals();let o=a.attributes.normal.array,s=[],c=[];for(let n of t){let t=new Rr;t.setAttribute(`position`,new B(e.map((e,t)=>e+n[t]),3)),t.setIndex(r),t.computeVertexNormals();let i=t.attributes.normal.array;s.push(new B(n,3)),c.push(new B(Array.from(i,(e,t)=>e-o[t]),3)),t.dispose()}a.morphAttributes.position=s,a.morphAttributes.normal=c,a.morphTargetsRelative=!0;let l=new V(a,U({map:i,side:2,emissive:0xffffff,emissiveIntensity:.08}));return l.name=`toile`,l.morphTargetInfluences[0]=1,l}function Wh(e,t,n,r,i){let a=[],o=[],s=[],c=[],l=[],u=[],d=[],f=new L(e[0],e[1],e[2]),p=new L(t[0],t[1],t[2]),m=new L(n[0],n[1],n[2]),h=new L;for(let e=0;e<=22;e++)for(let t=0;t<=22-e;t++){let n=e/22,i=t/22,d=1-n-i;h.set(0,0,0).addScaledVector(f,d).addScaledVector(p,n).addScaledVector(m,i),a.push(h.x,h.y,h.z),o.push(r*27*d*n*i,0,0);let g=.45*Math.sqrt(n*i)*(.3+.7*(1-d)),_=Math.PI*2*(1.6*i+.5*n);s.push(g*Math.sin(_),0,0),c.push(g*Math.cos(_),0,0),l.push((m.x-f.x)*-.94*i,(m.y-f.y)*-.94*i,(m.z-f.z)*-.94*i),u.push(i,n)}let g=(e,t)=>{let n=0;for(let t=0;t<e;t++)n+=22-t+1;return n+t};for(let e=0;e<22;e++)for(let t=0;t<22-e;t++)d.push(g(e,t),g(e+1,t),g(e,t+1)),t<22-e-1&&d.push(g(e+1,t),g(e+1,t+1),g(e,t+1));return Uh(a,[o,s,c,l],u,d,i)}function Gh(e,t,n,r,i,a){let o=[],s=[],c=[],l=[],u=[],d=[],f=[],[p,m,h,g]=[e,t,n,r].map(e=>new L(e[0],e[1],e[2])),_=new L,v=new L;for(let e=0;e<=20;e++){let t=e/20;for(let e=0;e<=20;e++){let n=e/20;_.lerpVectors(p,g,n),v.lerpVectors(m,h,n);let r=v.clone().sub(_),a=_.lerp(v,t);o.push(a.x,a.y,a.z),u.push(r.x*-.94*t,r.y*-.94*t,r.z*-.94*t);let f=Math.sin(Math.PI*n**.8)*Math.sin(Math.PI*t);s.push(i*f,0,0);let y=.4*n*(.25+.75*Math.sin(Math.PI*t)),b=Math.PI*2*(1.4*n+.4*t);c.push(y*Math.sin(b),0,0),l.push(y*Math.cos(b),0,0),d.push(n,t)}}for(let e=0;e<20;e++)for(let t=0;t<20;t++){let n=e*21+t,r=n+20+1;f.push(n,r,n+1,n+1,r,r+1)}return Uh(o,[s,c,l,u],d,f,a)}function Kh(e,t,n=sp.bois){return new V(new ba(e*.8,e,t,18),U({color:n,roughness:.55}))}function qh(e,t,n,r,i){let a=[],o=[],s=[],c=[],l=[],u=[],d=[];for(let i=0;i<=18;i++){let d=i/18,f=e+(t-e)*d;for(let e=0;e<=18;e++){let t=e/18;a.push((t-.5)*f,-d*n,0);let i=(1-(2*t-1)**2)*Math.sin(Math.PI*(.15+.85*d));o.push(0,0,-r*i);let p=.35*d**1.3*(.4+.6*(1-(2*t-1)**2)),m=Math.PI*2*(1.2*t+.8*d);s.push(0,0,p*Math.sin(m)),c.push(0,0,p*Math.cos(m)),l.push(0,d*n*.93,-.12*(1-(2*t-1)**2)),u.push(t,1-d)}}for(let e=0;e<18;e++)for(let t=0;t<18;t++){let n=e*19+t,r=n+18+1;d.push(n,r,n+1,n+1,r,r+1)}return Uh(a,[o,s,c,l],u,d,i)}function Jh(e){let t=document.createElement(`canvas`);t.width=256,t.height=4;let n=t.getContext(`2d`);n.fillStyle=Vh.toile,n.fillRect(0,0,256,4),n.fillStyle=e;for(let e=0;e<7;e++)e%2==1&&n.fillRect(e*256/7,0,256/7,4);let r=new pa(t);return r.colorSpace=Ue,r}function Yh(e,t,n,r,i,a){let o=r/24;e.save(),e.translate(t,n),e.scale(o,o),e.fillStyle=`#ffffff`,e.strokeStyle=`#ffffff`,e.lineWidth=9,e.lineCap=`round`,e.beginPath(),e.moveTo(-30,28),e.lineTo(30,42),e.moveTo(30,28),e.lineTo(-30,42),e.stroke(),e.beginPath(),e.arc(0,0,24,0,Math.PI*2),e.fill(),e.fillRect(-12,12,24,14),e.fillStyle=i,e.beginPath(),e.arc(9,0,6.5,0,Math.PI*2),a||e.arc(-9,0,6.5,0,Math.PI*2),e.fill(),a&&(e.beginPath(),e.ellipse(-9,0,8,7,0,0,Math.PI*2),e.fill(),e.lineWidth=2.5,e.strokeStyle=i,e.beginPath(),e.moveTo(-22,-10),e.lineTo(22,6),e.stroke(),e.fillStyle=a,e.beginPath(),e.arc(0,-2,25,Math.PI*1.08,Math.PI*1.92),e.closePath(),e.fill(),e.beginPath(),e.moveTo(22,-12),e.lineTo(36,-20),e.lineTo(33,-6),e.closePath(),e.fill()),e.lineWidth=3,e.strokeStyle=i,e.beginPath(),e.arc(0,12,8,.15*Math.PI,.85*Math.PI),e.stroke(),e.restore()}function Xh(){let e=document.createElement(`canvas`);e.width=128,e.height=96;let t=e.getContext(`2d`);t.fillStyle=`#1d2430`,t.fillRect(0,0,128,96),Yh(t,64,42,24,`#1d2430`);let n=new pa(e);return n.colorSpace=Ue,n}function Zh(e,t,n=5916212){let r=new L(0,1,0),i=e.map(([e,n])=>{let i=new ba(t,t,e.distanceTo(n),6,1,!0),a=new L().subVectors(n,e).normalize();return i.applyQuaternion(new Rt().setFromUnitVectors(r,a)),i.translate((e.x+n.x)/2,(e.y+n.y)/2,(e.z+n.z)/2),i}),a=new V(Ed(i),U({color:n}));for(let e of i)e.dispose();return a}function Qh(e,t,n,r,i,a,o,s=0){let c=[];for(let l of[-1,1]){let u=n.map(t=>{let n=e+t,o=(n+r/2)/r;return new L(l*(i(o)+.04),a(o),n)}),d=new L(l*.12,t,e+s);for(let e of u)c.push([e,d]);if(o)for(let e=.1;e<.75;e+=.11)for(let t=0;t+1<u.length;t++)c.push([u[t].clone().lerp(d,e),u[t+1].clone().lerp(d,e)])}return c}var $h=-.6,eg=new L(0,2.6,-5.6),tg=new L(0,6.3,-.7),ng=new L().subVectors(tg,eg).normalize();function rg(e=`classique`){let t=e===`eclaireur`?Fg():e===`galion`?Ig():Mg();return xg(t),t.userData.type=e,t}function ig(e,t,n,r,i=.36,a=.42){let o=(e,t)=>{let n=new $a,r=e/2;return n.moveTo(-r,-t/2),n.lineTo(r,-t/2),n.lineTo(r,t/2-r),n.absarc(0,t/2-r,r,0,Math.PI,!1),n.lineTo(-r,-t/2),new Ko(n,16)},s=U({color:0xfff0a0,emissive:0xffc23a,emissiveIntensity:.5}),c=new R;for(let l of e){let e=new V(o(i+.1,a+.1),r);e.position.set(l,t,n);let u=new V(o(i,a),s);u.position.set(l,t,n+.01),c.add(e,u)}return c}function ag(e,t,n,r,i){let a=new R,o=[],s=e/2,c=t/2,l=[[-s,-c,-s,c],[-s,c,s,c],[s,c,s,-c]];for(let[e,t,i,a]of l){let s=Math.max(2,Math.round(Math.hypot(i-e,a-t)/.32));for(let c=0;c<=s;c++){let l=c/s;o.push(new ba(.035,.035,.34,8).translate(e+(i-e)*l,n+.17,r+t+(a-t)*l))}let c=new ba(.05,.05,Math.hypot(i-e,a-t)+.1,10);c.applyQuaternion(new Rt().setFromUnitVectors(new L(0,1,0),new L(i-e,0,a-t).normalize())),c.translate((e+i)/2,n+.36,r+(t+a)/2),o.push(c)}a.add(new V(Ed(o),i));for(let e of o)e.dispose();return a}var og=(()=>{let e=document.createElement(`canvas`);e.width=e.height=64;let t=e.getContext(`2d`),n=t.createRadialGradient(32,32,0,32,32,32);n.addColorStop(0,`rgba(255, 236, 170, 1)`),n.addColorStop(.25,`rgba(255, 200, 110, 0.55)`),n.addColorStop(1,`rgba(255, 170, 80, 0)`),t.fillStyle=n,t.fillRect(0,0,64,64);let r=new pa(e);r.colorSpace=Ue;let i=new Yr({map:r,blending:2,depthWrite:!1,transparent:!0});return i.visible=!1,i.userData.partage=!0,i})();function sg(e){let t=new li(og);return t.name=`halo`,t.scale.set(e,e,1),t}function cg(e){og.visible=e}var lg=(()=>{let e=[];for(let t=0;t<=12;t++){let n=t/12;e.push(new I(Math.max(.001,Math.sin(Math.PI*Math.min(1,n*2.2)*.5)*(1-n)**1.3),n))}let t=new Ho(e,8),n=t.attributes.position;for(let e=0;e<n.count;e++)n.setX(e,n.getX(e)+.35*n.getY(e)**2);return t.computeVertexNormals(),t})();function ug(){let e=new R,t=new jp;for(let e=0;e<9;e++){let n=e/9*Math.PI*2+.2;hm(t,Math.cos(n)*3,-.15,Math.sin(n)*3,.5+e%3*.12,4.1+e,e%3==0)}let n=8014890,r=0xb07a45;for(let e=0;e<3;e++){let i=.25+e*.42,a=1.55-e*.2,o=3.9-e*.5;for(let s of[-1,1])e%2==0?t.ajouter(am,n,W(0,i,s*a,0,0,Math.PI/2,1.3,o,1.3),r,.9):t.ajouter(am,n,W(s*a,i,0,Math.PI/2,0,0,1.3,o,1.3),r,.9)}for(let e=0;e<8;e++){let i=e/8*Math.PI*2+.3,a=W(Math.cos(i)*1.75,0,Math.sin(i)*1.75,0,-i,0).clone();t.ajouter(am,n,G(a,W(-.75,1.75,0,0,0,.42+e%3*.05,1.1,3.9-e%2*.5,1.1)),r,.9)}t.ajouter(rm,0xc2401f,W(0,.4,0,0,0,0,1.6,.5,1.6),0xff8a3a,1);for(let n of t.maillages())e.add(n);let i=dg();i.position.y=1,i.scale.setScalar(.6),e.add(i);let a=new li(new Yr({map:og.map,color:0xffa14a,transparent:!0,opacity:.55,depthWrite:!1,blending:2,fog:!1}));a.scale.set(10,10,1),a.position.y=3,e.add(a);let o=sg(17);return o.position.y=3,e.add(o),e}function dg(){let e=new R;e.name=`flammes`;let t=[];for(let e=0;e<6;e++)t.push([0xff5a2a,1.25,4.2+e%3*1.1,e/6*Math.PI*2,1.05]);for(let e=0;e<4;e++)t.push([0xffa52e,1.05,5.2+e%2*1.4,e/4*Math.PI*2+.5,.55]);t.push([0xfff0a0,.95,4.6,0,0],[0xfff0a0,.7,3.2,2,.45]);for(let[n,r,i,a,o]of t){let t=new V(lg,new gi({color:n,transparent:!0,opacity:.93,fog:!1}));t.position.set(Math.cos(a)*o,0,Math.sin(a)*o),t.scale.set(r,i,r),t.rotation.set(0,a,Math.cos(a)*o*.12),t.userData.base=1,t.userData.h=i,t.userData.r=r,e.add(t)}return e}function fg(){let e=new R,t=new jp;t.ajouter(am,8014890,W(0,3.2,0,0,0,0,1.1,6.4,1.1),0xb07a45,.9);for(let e of[1.2,4.6])t.ajouter(Mm,0xc79a52,W(0,e,0,0,0,0,.75,.25,.75),0xf0d08a,1);t.ajouter(Mm,2895672,W(0,6.5,0,0,0,0,1,.35,1),5593702,.9);for(let e=0;e<6;e++){let n=e/6*Math.PI*2;t.ajouter(Nm,2895672,W(Math.cos(n)*.75,7,Math.sin(n)*.75,Math.sin(n)*.35,0,-Math.cos(n)*.35,.12,1.1,.12),5593702,.9)}t.ajouter(rm,0xc2401f,W(0,6.9,0,0,0,0,.8,.35,.8),0xff8a3a,1);for(let n of t.maillages())e.add(n);let n=dg();n.position.y=6.8,n.scale.setScalar(.38),e.add(n);let r=new li(new Yr({map:og.map,color:0xffa14a,transparent:!0,opacity:.6,depthWrite:!1,blending:2,fog:!1}));r.scale.set(6,6,1),r.position.y=7.6,e.add(r);let i=sg(10);return i.position.y=7.6,e.add(i),e}function pg(e,t,n){let r=document.createElement(`canvas`);r.width=4,r.height=128;let i=r.getContext(`2d`),a=i.createLinearGradient(0,0,0,128);a.addColorStop(0,`rgba(255,255,255,0)`),a.addColorStop(.5,`rgba(255,255,255,0.35)`),a.addColorStop(1,`rgba(255,255,255,1)`),i.fillStyle=a,i.fillRect(0,0,4,128);let o=new ba(.9,1,n,48,1,!0);o.scale(e,1,t),o.translate(0,n/2,0);let s=new V(o,new gi({map:new pa(r),color:0xffb648,transparent:!0,opacity:.45,depthWrite:!1,blending:2,side:2,fog:!1}));return s.renderOrder=3,s}function mg(e){let t=new R,n=U({color:2764600}),r=new V(new ba(.04,.05,.3,10),n);r.position.y=.15;let i=new V(new ba(.15,.13,.06,20),n);i.position.y=.33;let a=new V(new ba(.13,.13,.28,20),U({color:0xfff2a8,emissive:0xffd86b,emissiveIntensity:1.2}));a.position.y=.5;let o=new V(new xa(.18,.16,20),n);o.position.y=.72;let s=new V(new Yo(.06,.018,8,20),e);s.position.y=.84;let c=sg(2.2);return c.position.y=.5,t.add(r,i,a,o,s,c),t}var hg=[[0,-.62],[.045,-.6],[.05,-.56],[.03,-.53],[.04,-.5],[.1,-.49],[.128,-.46],[.13,-.4],[.13,-.16],[.122,-.14],[.118,-.12],[.104,.3],[.1,.35],[.112,.38],[.128,.44],[.13,.48],[.118,.5],[.075,.5],[.075,.44],[0,.44]],gg=null,_g=[[-.4,.133],[-.14,.125],[.38,.115]];function vg(e,t){let n=new R;if(gg??=new Ho(hg.map(([e,t])=>new I(e,t*.8)),16),n.add(new V(gg,e)),t)for(let[e,r]of _g){let i=new V(new Yo(r*.98,.014,3,14).rotateX(Math.PI/2),t);i.position.y=e*.8,n.add(i)}return n}function yg(e,t){t.updateMatrixWorld(!0);let n=t.matrixWorld.clone().invert(),r=new Map;for(let t of e){let e=t.material,i=`map`in e&&!!e.map,a=`vertexColors`in e&&!!e.vertexColors,o=(t.geometry.index?t.geometry.toNonIndexed():t.geometry.clone()).applyMatrix4(new ln().multiplyMatrices(n,t.matrixWorld));for(let e of Object.keys(o.attributes))e===`position`||e===`normal`||e===`uv`&&i||e===`color`&&a||o.deleteAttribute(e);o.attributes.normal||o.computeVertexNormals(),i&&!o.attributes.uv&&o.setAttribute(`uv`,new B(new Float32Array(o.attributes.position.count*2),2)),a&&!o.attributes.color&&o.setAttribute(`color`,new B(new Float32Array(o.attributes.position.count*3).fill(1),3)),o.morphAttributes={};let s=r.get(e)??[];s.push(o),r.set(e,s)}let i=[];for(let[e,t]of r){let n=Ed(t);t.forEach(e=>e.dispose()),n&&i.push(new V(n,e))}return i}var bg=new Set([`voile`,`foc`,`grandVoile`,`toile`,`drapeau`,`fanion`,`gouvernail`,`roue`,`ombre`]);function xg(e){e.updateMatrixWorld(!0);let t=[],n=e=>{if(bg.has(e.name))return;let r=e;r.isMesh&&r.visible&&!r.geometry.morphAttributes.position&&r.children.length===0&&t.push(r);for(let t of[...e.children])n(t)};for(let t of[...e.children])n(t);if(t.length<2)return;let r=yg(t,e);for(let e of t)e.removeFromParent();for(let t of r)e.add(t)}var Sg=.36;function Cg(e,t,n,r,i,a){let o=new R,s=t=>(t+e/2)/e,c=Sg*i-.08,l=.17*i,u=c-l,d=c+l,f=d+.1,p=.07,m=Math.min(...r)-.75,h=Math.max(...r)+.75,g=e=>{let t=Math.min(1,Math.max(0,Math.min(e-m,h-e)/.45));return t*t*(3-2*t)},_=(e,r,i,a,o)=>{let c=Math.max(2,Math.ceil((i-r)/.1)),l=[],u=[],d=[];for(let d=0;d<=c;d++){let f=r+(i-r)*d/c,m=s(f),h=t(m)*.995,g=n(m),_=g+a(f),v=g+Math.max(a(f),o(f));l.push(e*h,_,f,e*h,v,f,e*(h-p),v,f,e*(h-p),_,f),u.push(f/3,_,f/3,v,f/3+.02,v,f/3+.02,_)}for(let e=0;e<c;e++)for(let t=0;t<3;t++){let n=e*4+t;d.push(n,n+4,n+1,n+1,n+4,n+5)}for(let e of[0,c])d.push(e*4,e*4+1,e*4+2,e*4,e*4+2,e*4+3);let f=new Rr;return f.setAttribute(`position`,new B(l,3)),f.setAttribute(`uv`,new B(u,2)),f.setIndex(d),f.toNonIndexed()},v=[],y=[],b=()=>-.08,x=e=>f*g(e);for(let e of[-1,1]){let i=m;for(let t of[...r].sort((e,t)=>e-t))v.push(_(e,i,t-l,b,x)),v.push(_(e,t-l,t+l,b,()=>u)),v.push(_(e,t-l,t+l,()=>d,x)),i=t+l;v.push(_(e,i,h,b,x));let a=[];for(let r=0;r<=40;r++){let i=m+(h-m)*r/40,o=s(i);a.push(new L(e*(t(o)*.995-p/2),n(o)+x(i)+.02,i))}y.push(new Xo(new Ma(a),60,.05,8))}let S=Ed(v);S.computeVertexNormals(),o.add(new V(S,a.pavois),new V(Ed(y),a.boisFonce));for(let e of[-1,1])for(let c of r){let r=s(c),l=t(r)*.995,u=n(r),d=wg(a.noir,a.dore,a.bois,a.corde,.36);d.scale.setScalar(i),d.position.set(e*(l+.14-.62*i),u-.08,c),d.rotation.y=e>0?0:Math.PI,o.add(d)}return o}function wg(e,t,n,r,i=.6){let a=new R;for(let e of[-.15,.15]){let t=new V(new op(.72,.14,.07,1,.025),n);t.position.set(0,.17,e);let r=new V(new op(.4,.13,.07,1,.025),n);r.position.set(.12,.25,e),a.add(t,r)}let o=new ba(.1,.1,.06,10).rotateX(Math.PI/2),s=new Yo(.1,.014,3,10);for(let t of[-.24,.24]){let r=new V(new ba(.03,.03,.5,6,1,!0).rotateX(Math.PI/2),n);r.position.set(t,.1,0),a.add(r);for(let r of[-.23,.23]){let i=new V(o,n);i.position.set(t,.1,r);let c=new V(s,e);c.position.set(t,.1,r),a.add(i,c)}}let c=vg(e,t);c.rotation.z=-Math.PI/2+.06,c.position.set(.12,Sg,0),a.add(c);let l=new V(new ba(.035,.035,.36,6).rotateX(Math.PI/2),e);l.position.set(.12,Sg,0),a.add(l);let u=new L(-.38,Sg,0);for(let t of[-1,1]){let n=new L(i,.32,t*.48),o=new Ja(u,u.clone().lerp(n,.5).add(new L(0,-.12,t*.12)),n);a.add(new V(new Xo(o,8,.018,4,!1),r));let s=new V(new Yo(.035,.01,3,8).rotateY(Math.PI/2),e);s.position.copy(n),a.add(s)}return a}function Tg(e,t){let n=new R,r=new V(new op(.16,.62,.16,2,.04),e);r.position.y=.31,n.add(r);let i=new R;i.name=`roue`,i.position.set(0,.68,-.12),i.add(new V(new Yo(.34,.035,8,36),e));let a=[];for(let e=0;e<8;e++){let t=e/8*Math.PI*2;a.push(new ba(.02,.02,.34,6).translate(0,.17,0).rotateZ(t)),a.push(new va(.03,.08,4,8).translate(0,.43,0).rotateZ(t))}i.add(new V(Ed(a),e));for(let e of a)e.dispose();let o=new V(new Jo(.07,16,10),t);return i.add(o),n.add(i),n}function Eg(e,t,n,r,i){let a=new R;a.name=`gouvernail`;let o=(t-e)*.62,s=new V(new op(.1,o,n,3,.04),r);s.position.set(0,e+o/2,n/2+.03);let c=new V(new ba(.06,.06,t-e,12),r);c.position.y=(e+t)/2,a.add(s,c);for(let n of[.25,.55]){let r=new V(new Yo(.075,.022,6,16).rotateX(Math.PI/2),i);r.position.y=e+(t-e)*n,a.add(r)}return a}var Dg=.61,Og=Math.PI*2.5;function kg(e,t){let n=e.userData.barre;n||(n={roue:e.getObjectByName(`roue`),gouvernail:e.getObjectByName(`gouvernail`)},e.userData.barre=n),n.gouvernail&&(n.gouvernail.rotation.y=t*Dg),n.roue&&(n.roue.rotation.z=-t*Og)}function Ag(e){let t=.13,n=[];for(let[e,r]of[[3,t],[2,t*2.4],[1,t*3.8]])for(let i=0;i<e;i++)for(let a=0;a<e;a++)n.push(new Jo(t,14,10).translate((i-(e-1)/2)*t*2,r,(a-(e-1)/2)*t*2));let r=new V(Ed(n),e);for(let e of n)e.dispose();return r}function jg(){let e=[];for(let t=0;t<3;t++)e.push(new Yo(.24-t*.04,.05,8,28).rotateX(Math.PI/2).translate(0,.05+t*.08,0));let t=new V(Ed(e),U({color:0xc9a46a}));for(let t of e)t.dispose();return t}function Mg(){let e=new R,t=new R;t.position.y=-.45,t.scale.setScalar(.86),e.add(t);let n=U({color:0xffc23a,emissive:6964480,emissiveIntensity:.25}),r=U({color:8014374}),i=U({color:2764600}),a=7.6,o=Rh(1.75,.6,.52),s=e=>1.15+.6*(1-e)**3+.9*Math.max(0,(e-.68)/.32)**2,c=Bh(a,o,s,e=>.75*Math.sin(Math.PI*(.06+.84*e)),void 0,0xffc23a,.9);t.add(c);let l=new V(new Jo(.2,24,16),n);l.position.copy(c.getObjectByName(`etrave`).userData.tete),t.add(l);let u=new V(new op(2.3,1,1.6,4,.12),U({color:0xc4803f}));u.position.set(0,2,2.75),t.add(u);let d=new V(new op(2.5,.16,1.8,3,.06),r);d.position.set(0,2.55,2.75),t.add(d),t.add(ig([-.6,0,.6],2,3.56,n)),t.add(ag(2.3,1.6,2.63,2.75,r));let f=mg(n);f.position.set(0,2.63,3.45),t.add(f),t.add(Cg(a,o,s,[-1.05,0],1,{noir:i,dore:n,bois:r,boisFonce:r,corde:U({color:0xc9a46a}),pavois:c.children[0].material}));let p=Tg(r,n);p.position.set(0,1.12,1.72),t.add(p);for(let[e,n]of[[.72,.55],[-.78,.75]]){let r=Xm();r.scale.setScalar(.42),r.position.set(e,1.12+.27,n),t.add(r)}let m=Eg(-.55,1.5,.65,r,i);m.position.set(0,0,3.82),t.add(m);let h=new V(new op(.55,.45,.55,3,.06),U({color:0xb07a45}));h.position.set(-.62,1.34,-1.75),h.rotation.y=.35,t.add(h);let g=jg();g.position.set(.6,1.12,-1.8),t.add(g);let _=Kh(.09,2.6);_.position.copy(eg).add(new L(0,-.5,1.1)),_.rotation.x=-Math.PI/2+.45,t.add(_);let v=Kh(.15,7.8);v.position.set(0,4.6,$h),t.add(v);for(let e of[2.2,3.4,4.9]){let n=new V(new Yo(.145-(e-.7)*.004,.028,8,28).rotateX(Math.PI/2),i);n.position.set(0,e,$h),t.add(n)}let y=new V(new Jo(.14,20,14),n);y.position.set(0,8.52,$h),t.add(y);let b=new V(new ba(.55,.42,.55,32,1,!0),U({color:0xc4803f,side:2}));b.position.set(0,7.6,$h),t.add(b);let x=new V(new Yo(.55,.05,8,40).rotateX(Math.PI/2),r);x.position.set(0,7.875,$h),t.add(x);let S=new V(new ba(.42,.42,.08,32),r);S.position.set(0,7.35,$h),t.add(S),t.add(Zh(Qh($h,7.3,[.45,.9,1.35],a,o,s,!0,.16),.028));let C=new R;C.name=`voile`,C.position.set(0,0,$h);let w=Jh(Vh.rayures);for(let[e,t,n,r]of[[5.6,3,3.6,2.9],[7,2.1,2.6,1.2]]){let i=Kh(.07,t+.6);i.rotation.z=Math.PI/2,i.position.set(0,e,-.15),C.add(i);let a=qh(t,n,r,.9,w);a.position.set(0,e-.05,-.2),C.add(a)}t.add(C);let T=new R;T.name=`foc`,T.userData.axe=ng,T.position.copy(eg);let E=tg.clone().sub(eg);T.add(Wh([0,0,0],[E.x,E.y,E.z],[0,.4,2.9],.5,Hh(Vh.rayures,1))),t.add(T);let D=new V(new ba(.03,.03,eg.distanceTo(tg),8),U({color:7035464}));D.position.copy(eg).add(tg).multiplyScalar(.5),D.quaternion.setFromUnitVectors(new L(0,1,0),ng),t.add(D),t.add(Ng(8.6,$h));let O=new V(new Wo(4.6,9).rotateX(-Math.PI/2),new gi({map:rh(`rgba(0,25,45,0.4)`,`rgba(0,25,45,0)`),transparent:!0,depthWrite:!1}));return O.name=`ombre`,O.position.set(.3,.12,.2),e.add(O),e}function Ng(e,t){let n=Xh(),r=new R;r.name=`fanion`,r.position.set(0,e,t);let i=new V(new Wo(2.2,1.6,14,4).rotateY(Math.PI/2).translate(0,0,-1.1),U({map:n,side:2}));return i.name=`drapeau`,r.add(i),r.rotation.y=Math.PI,r}function Pg(e,t){let n=new V(new Wo(e,t).rotateX(-Math.PI/2),new gi({map:rh(`rgba(0,25,45,0.4)`,`rgba(0,25,45,0)`),transparent:!0,depthWrite:!1}));return n.name=`ombre`,n.position.set(.3,.12,.2),n}function Fg(){let e=new R,t=new R;t.position.y=-.35,t.scale.setScalar(.78),e.add(t);let n=7.2,r=Rh(1.35,.85,.5),i=e=>.95+.75*(1-e)**4,a=Bh(n,r,i,e=>.6*Math.sin(Math.PI*(.05+.85*e)),[`#a8662f`,`#b06d33`,`#9c5e2b`,`#ab6a31`],0xffc23a,.75);t.add(a);let o=U({color:6962719}),s=U({color:0xffc23a,emissive:6964480,emissiveIntensity:.25}),c=U({color:2764600}),l=new V(new op(1.15,.55,1.5,4,.1),U({color:9329196}));l.position.set(0,1.2,1.55),t.add(l);let u=new V(new op(1.3,.1,1.65,3,.04),o);u.position.set(0,1.52,1.55),t.add(u);let d=U({color:0xfff0a0,emissive:0xffc23a,emissiveIntensity:.5}),f=new ya(.11,24),p=new Go(.11,.16,24);for(let e of[-1,1])for(let n of[1.2,1.9])for(let[r,i]of[[f,d],[p,s]]){let a=new V(r,i);a.position.set(e*.58,1.22,n),a.rotation.y=e*Math.PI/2,t.add(a)}let m=mg(s);m.scale.setScalar(.72),m.position.set(r(6.6/n)*.72,i(.92)-.02,3),t.add(m);let h=Eg(-.45,1.1,.55,o,c);h.position.set(0,0,n/2-.05);let g=Kh(.045,1,6962719);g.rotation.x=Math.PI/2-.16,g.position.set(0,1.12,-.5),h.add(g),t.add(h);let _=Xm();_.scale.setScalar(.36),_.position.set(-.42,1.23,-1.35),t.add(_);let v=jg();v.scale.setScalar(.85),v.position.set(.38,.9,.35),t.add(v);for(let e of[-1,1]){let a=-.9,o=e*r(2.7/n),l=Kh(.05,.35,6962719);l.position.set(o,i(.375)+.12,a),t.add(l);let u=vg(c,s);u.scale.set(.75,1.1,.75),u.rotation.z=-e*Math.PI/2,u.position.set(o+e*.15,i(.375)+.3,a),t.add(u)}let y=new R,b=U({color:0xd99a1e,emissive:5913088,emissiveIntensity:.2});for(let[e,t,n,r]of[[-.35,.11,.12,.4],[.02,.13,.14,.38],[.38,.15,.16,.36]]){let i=new V(new ba(t,n,r,24),s);i.position.y=e;let a=new V(new Yo(n+.005,.025,8,24).rotateX(Math.PI/2),b);a.position.y=e+r/2,y.add(i,a)}let x=new V(new ba(.06,.08,.12,16),b);x.position.y=-.6,y.add(x),y.rotation.x=Math.PI/2-.2,y.position.set(.4,1.55,-2.1),t.add(y);let S=Kh(.04,.55,6962719);S.position.set(.4,1.25,-2.05),t.add(S);let C=a.getObjectByName(`etrave`).userData.tete,w=new L(0,C.y+.55,C.z-1.6),T=Kh(.07,2.9,9329196);T.position.copy(w).lerp(new L(0,C.y-.2,C.z+1),.5),T.quaternion.setFromUnitVectors(new L(0,1,0),new L(0,.75,-2.6).normalize()),t.add(T);let E=-.4,D=Kh(.11,8.6);D.position.set(0,5,E),t.add(D);let O=new V(new ba(.4,.32,.35,28,1,!0),U({color:9329196,side:2}));O.position.set(0,7.35,E),t.add(O);let k=new V(new Yo(.4,.04,8,32).rotateX(Math.PI/2),o);k.position.set(0,7.525,E),t.add(k);for(let e of[2.4,3.8,5.4]){let n=new V(new Yo(.105-(e-.7)*.003,.024,8,24).rotateX(Math.PI/2),c);n.position.set(0,e,E),t.add(n)}let A=mg(s);A.position.set(0,8.95,E),t.add(A),t.add(Zh(Qh(E,7.1,[-.15,.25],n,r,i,!1),.026));let ee=new R;ee.name=`grandVoile`,ee.position.set(0,0,E);let te=Kh(.07,3.9,6962719);te.rotation.x=Math.PI/2,te.position.set(0,1.75,1.95),ee.add(te);let ne=new L(0,6.7,.12),j=new L(0,8.7,3.3),re=Kh(.06,ne.distanceTo(j)+.3,6962719);re.position.copy(ne).add(j).multiplyScalar(.5),re.quaternion.setFromUnitVectors(new L(0,1,0),j.clone().sub(ne).normalize()),ee.add(re);let M=new L(0,2.2,.12),ie=new L(0,2.35,3.3);ee.userData.corne={objet:re,haut:{position:re.position.clone(),quaternion:re.quaternion.clone()},bas:{position:M.clone().add(ie).multiplyScalar(.5),quaternion:new Rt().setFromUnitVectors(new L(0,1,0),ie.clone().sub(M).normalize())}},ee.add(Gh([0,1.85,.12],[ne.x,ne.y,ne.z],[j.x,j.y-.1,j.z],[0,1.85,3.8],.6,Jh(Vh.rayures))),t.add(ee);let ae=new L(0,7.4,-.45),oe=new L().subVectors(ae,w).normalize(),se=new R;se.name=`foc`,se.userData.axe=oe,se.position.copy(w);let ce=ae.clone().sub(w);se.add(Wh([0,0,0],[ce.x,ce.y,ce.z],[0,-.1,3.4],.5,Hh(Vh.rayures,1))),t.add(se);let le=new V(new ba(.025,.025,w.distanceTo(ae),8),o);return le.position.copy(w).add(ae).multiplyScalar(.5),le.quaternion.setFromUnitVectors(new L(0,1,0),oe),t.add(le),t.add(Ng(9.9,E)),e.add(Pg(3.6,7.5)),e}function Ig(){let e=new R,t=new R;t.position.y=-.6,t.scale.setScalar(1.12),e.add(t);let n=9.6,r=Rh(2.15,.5,.58),i=e=>1.5+.7*(1-e)**3+1.5*Math.max(0,(e-.62)/.38)**2,a=Bh(n,r,i,e=>.95*Math.sin(Math.PI*(.06+.84*e)),[`#7a3f1c`,`#86471f`,`#6f3818`,`#80431e`],0xffc23a,1.1,4859152);t.add(a);let o=U({color:0xffc23a,emissive:6964480,emissiveIntensity:.25}),s=U({color:5910552}),c=U({color:2764600}),l=new V(new op(3.4,1.5,2.4,4,.14),U({color:9326372}));l.position.set(0,2.85,3.45),t.add(l);let u=new V(new op(2.8,.9,1.6,4,.12),U({color:0x9a5a2a}));u.position.set(0,4,3.75),t.add(u);for(let[e,n,r]of[[3.65,3.5,4.66],[4.5,2.9,4.56]]){let i=new V(new ba(.07,.07,n,16).rotateZ(Math.PI/2),o);i.position.set(0,e,r),t.add(i)}t.add(ig([-1.1,-.37,.37,1.1],2.85,4.66,o,.4,.55)),t.add(ig([-.7,0,.7],4,4.56,o,.4,.5)),t.add(ag(2.8,1.6,4.45,3.75,s));for(let e of[-1.25,1.25]){let n=mg(o);n.scale.setScalar(1.15),n.position.set(e,4.45,4.35),t.add(n)}let d=new V(new op(1.9,.6,1.3,4,.1),U({color:9326372}));d.position.set(0,2.15,-3),t.add(d);let f=ag(1.9,1.3,2.45,-3,s);f.rotation.y=Math.PI,f.position.z=-6,t.add(f);let p=Tg(s,o);p.scale.setScalar(1.2),p.position.set(0,1.52,1.95),t.add(p);for(let[e,n,r]of[[.55,1.46,1.25],[-.55,1.46,1.2],[-.5,1.5,-.85]]){let i=Xm();i.scale.setScalar(.45),i.position.set(e,n+.29,r),t.add(i)}let m=new V(new op(.6,.5,.6,3,.06),U({color:0xb07a45}));m.position.set(.5,1.82,-1.15),m.rotation.y=-.3,t.add(m);let h=jg();h.position.set(-.8,1.6,-1.6),t.add(h);let g=Eg(-.8,2.3,.9,s,c);g.position.set(0,0,4.819999999999999),t.add(g);let _=Ag(c);_.position.set(.55,1.5,-.3),t.add(_);let v=U({color:0xc9a46a});t.add(Cg(n,r,i,[-1.65,-.45,.6,1.75],1.15,{noir:c,dore:o,bois:s,boisFonce:s,corde:v,pavois:a.children[0].material}));let y=new V(new Jo(.32,24,16),o);y.position.copy(a.getObjectByName(`etrave`).userData.tete),t.add(y);let b=new L(0,3.2,-6.9),x=Kh(.12,3.6);x.position.set(0,2.55,-5.6),x.rotation.x=-Math.PI/2+.42,t.add(x);let S=Jh(Vh.rayures),C=[[-2.4,9,[[6.4,3.6,4.3,3.2],[8.3,2.5,3.1,1.6]]],[.2,10.6,[[7.2,4.2,5,3.7],[9.6,2.9,3.6,2]]],[2.8,8.4,[[7.2,2.6,3.1,2.2]]]],w=[];for(let[e,a,l]of C){let u=Kh(.17,a);u.position.set(0,a/2+1,e),t.add(u);let d=new V(new ba(.55,.42,.45,32,1,!0),U({color:9326372,side:2}));d.position.set(0,l[0][0]+.55,e),t.add(d);let f=new V(new Yo(.55,.05,8,40).rotateX(Math.PI/2),s);f.position.set(0,l[0][0]+.775,e),t.add(f);for(let n of[.25,.42]){let r=new V(new Yo(.165-n*.03,.03,8,28).rotateX(Math.PI/2),c);r.position.set(0,1+a*n,e),t.add(r)}let p=new V(new Jo(.16,20,14),o);p.position.set(0,a+1,e),t.add(p),w.push(...Qh(e,l[0][0]+.3,[.5,.95,1.4],n,r,i,!0,.16));let m=new R;m.name=`voile`,m.position.set(0,0,e);for(let[e,t,n,r]of l){let i=Kh(.08,t+.7);i.rotation.z=Math.PI/2,i.position.set(0,e,-.18),m.add(i);let a=qh(t,n,r,1.05,S);a.position.set(0,e-.05,-.24),m.add(a)}t.add(m)}t.add(Zh(w,.032));let T=new L(0,8.6,-2.5),E=new L().subVectors(T,b).normalize(),D=new R;D.name=`foc`,D.userData.axe=E,D.position.copy(b);let O=T.clone().sub(b);D.add(Wh([0,0,0],[O.x,O.y,O.z],[0,.3,3.4],.55,Hh(Vh.rayures,1))),t.add(D);let k=new V(new ba(.035,.035,b.distanceTo(T),8),s);return k.position.copy(b).add(T).multiplyScalar(.5),k.quaternion.setFromUnitVectors(new L(0,1,0),E),t.add(k),t.add(Ng(12.2,.2)),e.add(Pg(6,12.5)),e}var Lg=new L(0,1,0);function Rg(e,t,n,r,i,a,o){let s=e.morphTargetInfluences,c=Math.max(0,Math.min(1,o))**2;s[0]=t*c;let l=r*i+a;s[1]=n*c*Math.cos(l),s[2]=-n*c*Math.sin(l),s.length>3&&(s[3]=1-o)}function zg(e,t,n){return .05+.11*Math.max(0,Math.sin(t*1.3+n*1.9)*Math.sin(t*.53+n*.7))**3+.94*Math.max(0,1-Math.abs(e)/.35)}function Bg(e,t,n){let r=e.userData.greement;r||(r=[],e.traverse(e=>{if(e.name===`voile`||e.name===`foc`||e.name===`grandVoile`){let t=[];e.traverse(e=>{e.name===`toile`&&t.push(e)}),r.push({objet:e,toiles:t})}}),e.userData.greement=r);let i=Math.max(-1,Math.min(1,t.foc/.3)),a=t.deploiement??1;r.forEach(({objet:e,toiles:r},o)=>{if(e.name===`voile`){e.rotation.y=t.vergues;let i=zg(t.plein,n,o);r.forEach((e,r)=>Rg(e,t.plein,i,n,9,o*1.7+r*2.3,a))}else{if(e.name===`foc`)e.quaternion.setFromAxisAngle(e.userData.axe,t.foc*.75);else{e.quaternion.setFromAxisAngle(Lg,t.foc*1.05);let n=e.userData.corne;n&&(n.objet.position.lerpVectors(n.bas.position,n.haut.position,a),n.objet.quaternion.slerpQuaternions(n.bas.quaternion,n.haut.quaternion,Math.min(1,a)))}let s=zg(t.pleinFoc*Math.abs(i),n,o);for(let e of r)Rg(e,t.pleinFoc*i,s,n,13,o*2.1,a)}})}function Vg(e,t,n){let r=e.geometry.attributes.position,i=e.userData.origine;i||(i=Float32Array.from(r.array),e.userData.origine=i);let a=7+7*n,o=.14+.12*n;for(let e=0;e<r.count;e++){let s=i[e*3+1],c=-i[e*3+2],l=Math.sin(c*2.6-t*a+s*.6)+.35*Math.sin(c*4.1-t*a*1.3);r.setX(e,i[e*3]+l*o*c),r.setY(e,s-c*c*.05*(1-n))}r.needsUpdate=!0,e.geometry.computeVertexNormals()}var Hg={value:0};function Ug(e=`classique`){let t=rg(e);t.getObjectByName(`ombre`)?.removeFromParent();let n=new cs({color:0xc4ccff,emissive:9279487,emissiveIntensity:.55,transparent:!0,opacity:.4,depthWrite:!1,side:2});return n.onBeforeCompile=e=>{e.uniforms.uTempsFantome=Hg,e.vertexShader=e.vertexShader.replace(`void main() {`,`varying float vHautFantome;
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
        #include <opaque_fragment>`)},n.customProgramCacheKey=()=>`fantome-v2`,n.onBeforeRender=()=>{Hg.value=performance.now()/1e3%1e3},t.traverse(e=>{e instanceof V&&(e.material=n)}),xg(t),t}function Wg(){let e=document.createElement(`canvas`);e.width=128,e.height=128;let t=e.getContext(`2d`);t.translate(64,64);let n=t.createRadialGradient(0,0,4,0,0,62);n.addColorStop(0,`rgba(255,250,215,1)`),n.addColorStop(.3,`rgba(255,200,80,1)`),n.addColorStop(.7,`rgba(255,120,40,0.9)`),n.addColorStop(1,`rgba(255,90,30,0)`),t.fillStyle=n,t.beginPath();for(let e=0;e<16;e++){let n=e/16*Math.PI*2,r=e%2==0?e%4==0?62:46:20;t.lineTo(Math.cos(n)*r,Math.sin(n)*r)}t.closePath(),t.fill();let r=new pa(e);return r.colorSpace=Ue,r}var Gg={eclaireur:[[.8,-.4]],classique:[[1.85,0],[-1.85,-1.05]],galion:[[2.25,.6],[-2.25,-.45],[2.25,-1.65],[-2.25,1.75]]},Kg=.28,qg=class{objet=new R;coups=[];constructor(){let e=new Vo(1,3),t=[0xfffaf2,0xffe6ef,0xe9e6ff].map(e=>U({color:e,emissive:e,emissiveIntensity:.28})),n=new Jo(.55,14,10),r=new Yo(.9,.22,8,22).rotateY(Math.PI/2),i=Wg();for(let a=0;a<4;a++){let o=new R,s=[];for(let n=0;n<8;n++){let r=new V(e,t[(n+a)%3]);r.userData.direction=new L(.7+n*.42,.15+n*7%5*.1,n*3%5*.2-.4),r.userData.taille=.5+n*2%3*.17+(n>4?.12:0),r.userData.retard=n*.035,r.visible=!1,o.add(r),s.push(r)}let c=new V(n,new gi({color:0xfff0a0,transparent:!0,opacity:0,blending:2,depthWrite:!1,fog:!1}));c.position.x=.5,o.add(c);let l=new li(new Yr({map:i,transparent:!0,opacity:0,blending:2,depthWrite:!1,fog:!1}));l.position.x=.7,l.material.rotation=a*.7,o.add(l);let u=new V(r,U({color:0xffffff,emissive:0xfff4fa,emissiveIntensity:.35,transparent:!0,opacity:0,depthWrite:!1}));o.add(u),o.visible=!1,this.objet.add(o),this.coups.push({groupe:o,eclair:c,etoile:l,anneau:u,bouffees:s,debut:1/0})}}tirer(e,t,n,r,i){let a=Gg[e];return this.coups.forEach((e,o)=>{let s=a[o];if(e.groupe.visible=!!s,e.debut=s?i+o*Kg:1/0,!s)return;let[c,l]=s;e.groupe.position.set(t+c*Math.cos(r)+l*Math.sin(r),1.3,n-c*Math.sin(r)+l*Math.cos(r)),e.groupe.rotation.y=r+(c>0?0:Math.PI)}),a.length}animer(e){for(let t of this.coups){let n=e-t.debut;if(!t.groupe.visible||n<0){t.eclair.material.opacity=0,t.etoile.material.opacity=0,t.anneau.material.opacity=0;for(let e of t.bouffees)e.visible=!1;continue}let r=n<.06?n/.06:Math.max(0,1-(n-.06)/.3);t.eclair.material.opacity=r,t.eclair.scale.setScalar(.8+Math.min(n,.3)*3),t.etoile.material.opacity=r,t.etoile.scale.setScalar(1.5+Math.min(1,n/.1)*3.5);let i=Math.min(1,n/.9);t.anneau.material.opacity=.85*(1-i)**1.5,t.anneau.position.set(.8+3.2*(1-(1-i)**2),.3*i,0),t.anneau.scale.setScalar(.5+1.6*(1-(1-i)**2)),t.anneau.visible=i<1;for(let e of t.bouffees){let t=n-e.userData.retard,r=Math.min(1,Math.max(0,t/2.3));if(e.visible=t>0&&r<1,!e.visible)continue;let i=Math.min(1,t/.22),a=i<1?i*(1.25-.25*i)*1.15:1+.15*Math.max(0,1-(t-.22)/.3),o=1-Math.max(0,(r-.45)/.55)**1.6,s=1-(1-r)**3;e.scale.setScalar(e.userData.taille*a*(1+.7*s)*o),e.position.copy(e.userData.direction).multiplyScalar(.5+2.4*s),e.position.y+=1.3*r}n>2.6&&(t.groupe.visible=!1)}}},Jg=2.1,Yg=1.15;function Xg(e){return e/(Yg*Jg)}function Zg(e,t){let n=Math.sin(e*91.17+t*47.3)*43758.5453;return n-Math.floor(n)}function Qg(e,t=Jg){let[n]=e.maillages();return n.geometry.scale(t,t,t),n.geometry.computeBoundingSphere(),n.geometry.computeBoundingBox(),n}function $g(e,t=.6){let n=e.geometry.attributes.color,r=new z(0xcfc6b4),i=new z;for(let e=0;e<n.count;e++){i.setRGB(n.getX(e),n.getY(e),n.getZ(e));let a=.3*i.r+.59*i.g+.11*i.b;i.setRGB(a,a,a).lerp(r,.35),n.setXYZ(e,n.getX(e)+(i.r-n.getX(e))*t,n.getY(e)+(i.g-n.getY(e))*t,n.getZ(e)+(i.b-n.getZ(e))*t)}n.needsUpdate=!0}function e_(e,t,n,r){Em(e,{x:0,z:0,rayon:Xg(n),palmiers:r},t*1.618+.37)}function t_(e,t,n){let r=Xg(n),i=t*1.618+.37,a=ym(r,[[1.2,-.9],[1.15,-.15],[1.08,.25],[.95,.6],[.75,.95],[.45,1.2],[.12,1.3]],i);e.ajouter(a,K.sableMouille,new ln,K.sable,.95),a.dispose();for(let t=0;t<2;t++){let n=i*2.9+t*2.6,a=.2+.25*t,o=r*(.3-t*.08);e.ajouter(rm,K.sableMouille,W(Math.cos(n)*r*a,1.1-o*.12,Math.sin(n)*r*a,0,n,0,o*1.3,o*.2,o),K.sable,.95)}for(let t=0;t<3;t++){let n=i*2+t*2.1,a=r*(1+t%2*.05);hm(e,Math.cos(n)*a,.3,Math.sin(n)*a,.6+t%3*.3,i+t,!1)}let o=i*1.3+.5;mm(e,W(Math.cos(o)*r*.5,.6,Math.sin(o)*r*.5).clone(),Math.min(2.4,.9+r*.08),i,!1)}function n_(e,t){let n=new jp;if(t===`ferme`){t_(n,e,22);let t=Qg(n);return $g(t),t.name=`etape`,t}e_(n,e,24,3+Math.floor(Zg(e,1)*3));let r=Qg(n);return r.name=`etape`,r}function r_(e,t,n){let r=0x9a5a28,i=0xe0a055;e.ajouter(new _a(2.6,1.4,1.7),r,G(t,W(0,.7,0)),i,.8);for(let n of[-1,1])e.ajouter(new _a(.24,1.46,1.78),Wm,G(t,W(n,.73,0)),Gm,1);e.ajouter(new _a(.45,.55,.12),Wm,G(t,W(0,1.15,.9)),Gm,1);let a=new ba(.85,.85,2.6,14,1,!1,0,Math.PI),o=new ba(.9,.9,.24,14,1,!1,0,Math.PI),s=G(t,W(0,1.4,-.85,n?-1.9:0,0,0)),c=G(s,W(0,0,.85,0,Math.PI/2,Math.PI/2));e.ajouter(a,r,c,i,.85);for(let t of[-1,1])e.ajouter(o,Wm,G(s,W(t,0,.85,0,Math.PI/2,Math.PI/2)),Gm,1);if(n){e.ajouter(rm,0xffc21a,G(t,W(0,1.45,0,0,0,0,1.2,.55,.78)),0xfff27a,1);for(let[n,r,i,a]of[[0xff4f6d,-.6,1.85,.2],[3850495,.5,1.8,-.1],[7331946,.1,1.95,.35]])e.ajouter(im,n,G(t,W(r,i,a,0,0,0,.3,.3,.3)),0xffffff,1);for(let n=0;n<6;n++){let r=n*2.4;e.ajouter(im,0xffc21a,G(t,W(Math.cos(r)*(1.7+n%3*.35),.05,1.1+Math.sin(r)*.7,0,0,0,.26,.06,.26)),0xfff27a,1)}}}function i_(e,t){let n=new jp,r=Xg(16),i=e*1.618+.91,a=ym(r,[[1.2,-.9],[1.15,-.15],[1.07,.3],[.95,.65],[.7,1],[.35,1.2],[.1,1.25]],i);n.ajouter(a,K.sableMouille,new ln,K.sable,.95),a.dispose();let o=t!==`ferme`,s=-Math.PI/2+.6*Math.sin(i*3.1);o&&(lm(n,W(Math.cos(s)*r*.6,.9,Math.sin(s)*r*.6,0,-s,0).clone(),5,1.4,s),dm(n,W(Math.cos(s+1.3)*r*.6,.95,Math.sin(s+1.3)*r*.6).clone(),.8,i),gm(n,Math.cos(s-2)*r*1.02,.6,Math.sin(s-2)*r*1.02,s),vm(n,Math.cos(s+1.2)*r*1.03,.55,Math.sin(s+1.2)*r*1.03,s)),hm(n,Math.cos(s+3.6)*r*1.02,.3,Math.sin(s+3.6)*r*1.02,.6,i,o);let c=1.9;r_(n,W(0,1.1,r*.12,0,.25*Math.sin(i),0,c,c,c).clone(),t===`fini`);let l=Qg(n);return o||$g(l,.45),l.name=`bonus`,l}function a_(){let e=new jp,t=ym(7,[[1.2,-.9],[1.15,-.1],[1.05,.5],[.95,1.6],[.8,2.6],[.55,3],[.2,3.1]],4.2,48,()=>1,.05);e.ajouter(t,K.galet,new ln,K.galetHaut,.8),t.dispose();for(let t=0;t<4;t++){let n=.7+t*1.6;mm(e,W(Math.cos(n)*7*.95,.2,Math.sin(n)*7*.95).clone(),1.6+t%2*.6,3+t,t%2==1)}e.ajouter(rm,K.mousse,W(-2.5,2.7,2.2,0,.4,0,2.6,.6,2),K.mousseHaut,.9),dm(e,W(-3,2.8,2.6).clone(),.9,2);for(let t=0;t<6;t++){let n=t/6,r=(t+1)/6,i=2.2-.75*n,a=new ba(2.2-.75*r,i,17/6,20,1,!0),o=t%2==1;e.ajouter(a,o?0xd83a32:0xf2ece2,W(0,3+17*(n+r)/2,0),o?0xff6a55:0xffffff,.92)}e.ajouter(new ba(2.1,1.7,.6,20),4016742,W(0,20.3,0),7043744,.9),e.ajouter(new ba(1.15,1.15,2.2,16),0xffc93a,W(0,21.7,0),0xfff4a8,1);for(let t=0;t<6;t++){let n=t/6*Math.PI*2;e.ajouter(new _a(.16,2.2,.16),4016742,W(Math.cos(n)*1.18,21.7,Math.sin(n)*1.18),7043744,1)}e.ajouter(new xa(1.6,1.8,20),0xc8302a,W(0,23.7,0),0xff6a55,.9),e.ajouter(im,Wm,W(0,24.75,0,0,0,0,.35,.35,.35),Gm,1),e.ajouter(new _a(.9,1.6,.3),8014370,W(0,3.8,2.1),0xb87a40,1);let n=Qg(e,1.6);return n.name=`phare`,n}function o_(e,t){let n=new jp,r=Zg(e,7);if(t<12||r<.18){let r=t/Jg,i=Zg(e,3)<.5;mm(n,new ln,r*.55,e,i),n.ajouter(pm,i?K.falaise:K.galet,W(r*.6,0,-r*.4,0,e,0,r*.35,r*.3,r*.3),i?K.falaiseHaut:K.galetHaut,.8),Zg(e,4)<.5&&n.ajouter(rm,K.mousse,W(0,r*.62,0,0,e,0,r*.35,r*.12,r*.3),K.mousseHaut,.9)}else e_(n,e,t,2+Math.floor(Zg(e,2)*4));let i=Qg(n);return i.name=`decor`,i}var s_=16,c_=130,l_=new z(0xffffff),u_=new z(0xe9ebff),d_=new z(0xb9bdf0),f_=new z(0x9fb2e6),p_=new z(0xffe6f4);function m_(e){let t=e>>>0||1;return()=>(t=t*1664525+0x3c6ef35f>>>0,t/4294967296)}var h_=`
  uniform float uTemps;
  uniform float uLever[${s_}];
  uniform vec2 uZone[${s_}]; // zHaut, zBas
  // Avancement de la levée pour un point de la zone : le bas de la zone part le premier.
  float levee(int zone, float z, float alea) {
    float p = uLever[zone];
    if (p <= 0.0) return 0.0;
    vec2 zz = uZone[zone];
    float versLeBas = clamp((z - zz.x) / max(zz.y - zz.x, 1.0), 0.0, 1.0);
    float retard = 0.5 * (1.0 - versLeBas) + 0.15 * alea;
    return clamp((p * 1.65 - retard) / 1.0, 0.0, 1.0);
  }
`,g_=`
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
`,__=class{objet;matBoules;matTapis;lever01=Array(s_).fill(0);levees=new Map;nbZones;constructor(e){this.objet=new R,this.objet.name=`brume`,this.nbZones=Math.min(e.length,s_);let t=Array.from({length:s_},(t,n)=>n<this.nbZones?new I(e[n].zHaut,e[n].zBas):new I(0,1)),n=()=>({uTemps:{value:0},uLever:{value:this.lever01},uZone:{value:t},uBlanc:{value:l_.clone()},uFlanc:{value:u_.clone()},uOmbre:{value:d_.clone()},uCreux:{value:f_.clone()},uLisere:{value:p_.clone()}}),r=[];e.slice(0,s_).forEach((e,t)=>{let n=m_(9173+t*131),i=e.xMin-c_,a=e.xMax+c_,o=e.zBas-e.zHaut;for(let o=e.zHaut+10,s=0;o<e.zBas-20;o+=58*.82,s++)for(let e=i+s%2*58*.5;e<=a;e+=58)r.push({x:e+(n()-.5)*26,z:o+(n()-.5)*22,y:14+n()*9,r:30+n()*16,aplati:.42+n()*.12,zone:t});let s=Math.round((a-i)*o/14e3);for(let c=0;c<s;c++)r.push({x:i+n()*(a-i),z:e.zHaut+n()*(o-40),y:24+n()*8,r:16+n()*12,aplati:.55+n()*.15,zone:t});let c=n=>e.zBas-12+20*Math.sin(n/95+t*1.7)+9*Math.sin(n/37+2+t);for(let o=i,s=0;o<=a;o+=30,s++){let i=c(o);r.push({x:o+(n()-.5)*10,z:i+(n()-.5)*8,y:13+n()*6,r:24+n()*12,aplati:.6,zone:t}),(i>e.zBas-6||s%3==0)&&r.push({x:o+10+(n()-.5)*14,z:i+15+n()*6,y:11+n()*3,r:14+n()*8,aplati:.55,zone:t})}for(let o=i;o<=a;o+=40)r.push({x:o+(n()-.5)*12,z:e.zHaut-4+(n()-.5)*10,y:13+n()*6,r:24+n()*10,aplati:.55,zone:t})});let i=new Jo(1,16,7,0,Math.PI*2,0,Math.PI*.62),a=r.length,o=new Float32Array(a*4),s=new ln;this.matBoules=new as({uniforms:n(),transparent:!0,vertexShader:`
        ${h_}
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
        ${g_}
        varying vec3 vNormale;
        varying vec3 vNormaleVue;
        varying float vBas;
        varying float vLevee;
        void main() {
          vec3 c = teinte(normalize(vNormale), normalize(vNormaleVue), vBas);
          c = mix(c, uBlanc, vLevee * 0.6); // en se dissipant, le nuage blanchit
          gl_FragColor = vec4(c, 1.0);
          #include <colorspace_fragment>
        }`});let c=new zi(i,this.matBoules,a);r.forEach((e,t)=>{s.makeScale(e.r,e.r*e.aplati,e.r).setPosition(e.x,e.y,e.z),c.setMatrixAt(t,s),o[t*4]=e.zone;let n=Math.sin(t*12.9898)*43758.5453;o[t*4+1]=n-Math.floor(n),o[t*4+2]=t*2.399}),i.setAttribute(`aInfo`,new ji(o,4)),c.instanceMatrix.needsUpdate=!0,c.frustumCulled=!1,c.renderOrder=11,c.name=`brume-boules`;let l={pos:[],zone:[],ombre:[],idx:[]},u=(e,t,n,r,i,a,o)=>{let s=l.pos.length/3;l.pos.push(e,i,n,t,i,n,e,i,r,t,i,r),l.zone.push(a,a,a,a),l.ombre.push(o,o,o,o),l.idx.push(s,s+2,s+1,s+1,s+2,s+3)};e.slice(0,s_).forEach((e,t)=>{let n=e.xMin-c_-40,r=e.xMax+c_+40;u(n,r,e.zHaut+6,e.zBas+30,9,t,0),u(n,r,e.zBas-60,e.zBas+130,.6,t,1)});let d=new Rr;d.setAttribute(`position`,new B(l.pos,3)),d.setAttribute(`aZone`,new B(l.zone,1)),d.setAttribute(`aOmbre`,new B(l.ombre,1)),d.setIndex(l.idx),this.matTapis=new as({uniforms:{...n(),uCouleurOmbre:{value:new z(2051994)}},transparent:!0,depthWrite:!1,depthTest:!1,vertexShader:`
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
        ${h_}
        ${g_}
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
        }`});let f=new V(d,this.matTapis);f.frustumCulled=!1,f.renderOrder=10,f.name=`brume-tapis`,this.objet.add(f,c),a||(this.objet.visible=!1)}animer(e){for(let[t,n]of this.levees){Number.isNaN(n.debut)&&(n.debut=e);let r=n.duree>0?Math.min(1,Math.max(0,(e-n.debut)/n.duree)):1;this.lever01[t]=r,r>=1&&this.levees.delete(t)}this.matBoules.uniforms.uTemps.value=e,this.matTapis.uniforms.uTemps.value=e;let t=!1;for(let e=0;e<this.nbZones;e++)this.lever01[e]<1&&(t=!0);this.objet.visible=t}lever(e,t=1.5){e<0||e>=this.nbZones||this.lever01[e]>=1||(t<=0?(this.levees.delete(e),this.lever01[e]=1):this.levees.set(e,{debut:NaN,duree:t}))}liberer(){this.objet.traverse(e=>{e instanceof V&&(e.geometry.dispose(),e.material.dispose())})}},v_=35*Math.PI/180,y_=Math.cos(v_),b_=340,x_=700,S_=.5,C_=`
varying vec3 vMonde;
void main() {
  vec4 m = modelMatrix * vec4(position, 1.0);
  vMonde = m.xyz;
  gl_Position = projectionMatrix * viewMatrix * m;
}
`,w_=`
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
`,T_=class e{scene=new Gn;camera=new Gs(-1,1,1,-1,1,4e3);contenu=new R;mer=null;brume=null;bateau=null;ancre=new L;fonds=null;uniformes={uTemps:{value:0},uFonds:{value:null},uCadre:{value:new rn},uLongueur:{value:1}};ouverts=new Set;dejaConstruite=!1;constructor(){this.scene.background=new z(3117016),this.scene.add(new Ms(0xffffff,3833784,1.5));let e=new qs(0xffffff,2.2);e.position.copy(lp).multiplyScalar(500),this.scene.add(e,e.target),this.scene.add(this.contenu)}static versMonde(e,t){return new L(e-b_/2,0,t/y_)}construire(t,n,r,i,a){this.vider();let{points:o,pistes:s,bannieres:c,hauteur:l}=r,u=l/y_;this.uniformes.uLongueur.value=u;let d=[],f=(t,n,r)=>{let i=e.versMonde(n,r);t.position.copy(i),this.contenu.add(t)};t.forEach((t,n)=>{let r=t.ouvert?t.fini?`fini`:`ouvert`:`ferme`,a=t.ancre!==void 0,s=a?i_(n*7.3+1,r):n_(n*3.7+2,r);!a&&n===i&&s.scale.multiplyScalar(1.12),f(s,o[n].x,o[n].y);let c=e.versMonde(o[n].x,o[n].y);if(d.push({x:c.x,z:c.z,r:a?16:24}),t.phare){let t=a_(),r=o[n].x+(o[n].x<b_/2?-52:52);f(t,r,o[n].y-40);let i=e.versMonde(r,o[n].y-40);d.push({x:i.x,z:i.z,r:12})}}),t.map((e,t)=>e.ancre===void 0?t:-1).filter(e=>e>=0).forEach((n,r)=>{if(s[n]!==`tronc`)return;let i=o[n],a=t.some(e=>e.ancre===n),c=i.x<b_/2?1:-1;if(!a){let t=18+r*7%4*4,n=b_/2+c*112;f(o_(r*5.1+3,t),n,i.y+14);let a=e.versMonde(n,i.y+14);d.push({x:a.x,z:a.z,r:t})}if(r%2==0){let t=b_/2+(r%4==0?-1:1)*240,n=26+r%3*8;f(o_(r*9.7+11,n),t,i.y-30);let a=e.versMonde(t,i.y-30);d.push({x:a.x,z:a.z,r:n})}});let p=-490,m=-700,h=u+2*x_;this.fonds=E_(d,p,m,980,h),this.uniformes.uFonds.value=this.fonds,this.uniformes.uCadre.value.set(p,m,980,h);let g=new V(new Wo(980,h).rotateX(-Math.PI/2).translate(0,0,m+h/2),new as({vertexShader:C_,fragmentShader:w_,uniforms:this.uniformes}));if(g.renderOrder=-1,this.mer=g,this.contenu.add(g),i>=0){let t=o[i],n=t.x<b_/2?1:-1,r=rg(a),s=a===`galion`?4.2:a===`eclaireur`?6.5:5.4;r.scale.setScalar(s);let c=e.versMonde(t.x+n*52,t.y+4);r.position.copy(c),r.rotation.y=Math.PI+n*.5,this.ancre.copy(c),this.bateau=r,this.contenu.add(r)}let _=[],v=[];for(let e of c){let t=e.chapitre.titre,n=e.chapitre.route,r=n===`droite`?0:-300,i=n===`gauche`?0:300,a=c.filter(t=>t.y<e.y-1&&(!t.chapitre.route||!n||t.chapitre.route===n)).reduce((e,t)=>Math.max(e,t.y),-700*y_),o={zHaut:a/y_+(a>0?50:0),zBas:(e.y+40)/y_,xMin:r,xMax:i};e.chapitre.ouvert?this.dejaConstruite&&!this.ouverts.has(t)&&(v.push(_.length),_.push(o)):_.push(o),e.chapitre.ouvert&&this.ouverts.add(t)}if(_.length>0){this.brume=new __(_),this.contenu.add(this.brume.objet);for(let e of v)this.brume.lever(e,1.8)}this.dejaConstruite=!0}vider(){this.contenu.traverse(e=>{let t=e;t.isMesh&&t===this.mer&&(t.geometry.dispose(),t.material.dispose())}),this.brume?.liberer(),this.contenu.clear(),this.fonds?.dispose(),this.fonds=null,this.mer=null,this.brume=null,this.bateau=null}cadrer(t,n,r){let i=n/2-t.left,a=r/2-t.top,o=e.versMonde(i,a),s=new L(0,Math.cos(v_),Math.sin(v_));this.camera.position.copy(o).addScaledVector(s,1500),this.camera.up.set(0,Math.sin(v_),-Math.cos(v_)),this.camera.lookAt(o),this.camera.left=-n/2,this.camera.right=n/2,this.camera.top=r/2,this.camera.bottom=-r/2,this.camera.near=1,this.camera.far=3200,this.camera.updateProjectionMatrix()}animer(e){this.uniformes.uTemps.value=e,this.brume?.animer(e),this.bateau&&(this.bateau.position.y=this.ancre.y+Math.sin(e*1.3)*.6,this.bateau.rotation.z=Math.sin(e*1.1)*.05,this.bateau.rotation.x=Math.sin(e*.8+1)*.03)}};function E_(e,t,n,r,i){let a=document.createElement(`canvas`);a.width=Math.ceil(r*S_),a.height=Math.min(8192,Math.ceil(i*S_));let o=a.width/r,s=a.height/i,c=a.getContext(`2d`);c.fillStyle=`#000`,c.fillRect(0,0,a.width,a.height),c.globalCompositeOperation=`lighten`;for(let r of e){let e=(r.x-t)*o,i=(r.z-n)*s,a=r.r*2.1*o,l=c.createRadialGradient(e,i,r.r*.75*o,e,i,a);l.addColorStop(0,`rgb(255,0,0)`),l.addColorStop(.3,`rgb(200,0,0)`),l.addColorStop(1,`rgb(0,0,0)`),c.fillStyle=l,c.beginPath(),c.arc(e,i,a,0,Math.PI*2),c.fill()}let u=new pa(a);return u.flipY=!1,u.minFilter=l,u.generateMipmaps=!1,u}var D_=`TRV1`,O_=`TRV2`,k_=`TRV3`;function A_(e){return e.map(([e,t])=>t===1?`${e}`:`${e},${t}`).join(`;`)}function j_(e){let t=e.split(`;`).map(e=>{let[t,n]=e.split(`,`);return[Number(t),n===void 0?1:Number(n)]});return t.every(([e,t])=>Number.isInteger(e)&&Math.abs(e)<=100&&Number.isInteger(t)&&t>=1)?t:null}function M_(e){let t=``;for(let n of e)t+=String.fromCharCode(n);return btoa(t).replace(/\+/g,`-`).replace(/\//g,`_`).replace(/=+$/,``)}function N_(e){let t=e.replace(/-/g,`+`).replace(/_/g,`/`),n=atob(t+`=`.repeat((4-t.length%4)%4));return Uint8Array.from(n,e=>e.charCodeAt(0))}async function P_(e,t){let n=new Blob([e]).stream().pipeThrough(t);return new Uint8Array(await new Response(n).arrayBuffer())}function F_(e,t){return[e,t.temps.toFixed(3),t.empreinte??``,A_(t.gestes),...t.bateau?[t.bateau]:[]].join(`|`)}var I_=[`classique`,`eclaireur`,`galion`];function L_(e){let[t,n,r,i,a]=e.split(`|`);if(!t||i===void 0)return null;let o=j_(i);if(!o||!Number.isFinite(Number(n)))return null;let s={niveau:t,temps:Number(n),empreinte:r,gestes:o};return a&&I_.includes(a)&&(s.bateau=a),s}async function R_(e,t){let n=new TextEncoder().encode(t);return typeof CompressionStream<`u`?`${e}c${M_(await P_(n,new CompressionStream(`deflate-raw`)))}`:`${e}s${M_(n)}`}function z_(e,t){return R_(D_,F_(e,t))}function B_(e){return R_(O_,e.map(e=>F_(e.niveau,e.fantome)).join(`
`))}function V_(e,t,n,r){let i=[`${e}|${t}`,`E|${A_(n.gestes)}`];return r&&i.push(`G|${A_(r.gestes)}`),R_(k_,i.join(`
`))}function H_(e){let t=e.match(/TRV[123][cs][A-Za-z0-9_-]{8,}/);return t?t[0]:null}async function U_(e){try{let t=e[4],n=N_(e.slice(5));return t===`c`&&(n=await P_(n,new DecompressionStream(`deflate-raw`))),new TextDecoder().decode(n)}catch{return null}}async function W_(e){let t=await U_(e);if(t===null)return null;let n=t.split(`
`).map(L_);return n.length===0||n.some(e=>e===null)?null:n}async function G_(e){if(!e.startsWith(k_))return null;let t=await U_(e);if(t===null)return null;let[n,...r]=t.split(`
`),[i,a]=n.split(`|`);if(!i||a===void 0)return null;let o=null,s=null;for(let e of r){let[t,n]=e.split(`|`),r=n===void 0?null:j_(n);if(!r)return null;if(t===`E`)o=r;else if(t===`G`)s=r;else return null}return o?{niveau:i,empreinte:a,eclaireur:o,galion:s}:null}function K_(e,t){return`${e}-${Math.round(t*100)}`}function q_(e){let t=e.trim().match(/^(\d{1,2})\s*[-–.\s]\s*(\d{3,5})$/);return t?{numero:Number(t[1]),temps:Number(t[2])/100}:null}function J_(e){return Math.round(Math.max(-1,Math.min(1,e))*100)/100}var Y_=class{gestes=[];ajouter(e){let t=Math.round(e*100),n=this.gestes[this.gestes.length-1];n&&n[0]===t?n[1]++:this.gestes.push([t,1])}terminer(e,t){return{temps:e,empreinte:t,gestes:this.gestes.map(([e,t])=>[e,t])}}},X_=class{bateau;etat;fantome;monde;arrivee;bloc=0;dansBloc=0;arrive=!1;aBonPort=!1;constructor(e,t,n,r,i=af){this.bateau=i,this.fantome=e,this.monde=n,this.arrivee=r,this.etat=uf(t.x,t.z,t.cap)}pas(e){if(this.arrive)return;let t=this.fantome.gestes[this.bloc];t?(Pf(this.etat,t[0]/100,e,this.monde,this.bateau),++this.dansBloc>=t[1]&&(this.bloc++,this.dansBloc=0),Lf(this.etat,this.monde,this.arrivee)&&(this.arrive=!0,this.aBonPort=!0)):this.arrive=!0}},Z_=`traversee.fantomes.v1`;function Q_(){try{return JSON.parse(localStorage.getItem(Z_)??`{}`)}catch{return{}}}function $_(e){return t1(JSON.stringify(e,(e,t)=>typeof t==`number`?Number(t.toFixed(6)):t))}function e1(e){return t1(JSON.stringify(e))}function t1(e){let t=0x811c9dc5;for(let n=0;n<e.length;n++)t^=e.charCodeAt(n),t=Math.imul(t,16777619);return(t>>>0).toString(36)}function n1(e,t){let n=Q_()[e];return n&&n.empreinte===t?n:null}var r1=`traversee.fantomes.second.v1`;function i1(){try{return JSON.parse(localStorage.getItem(r1)??`{}`)}catch{return{}}}function a1(e,t){let n=i1()[e];return n&&n.empreinte===t?n:null}function o1(e,t){let n=Q_(),r=i1(),i=n[e]?.empreinte===t.empreinte?n[e]:null,a=r[e]?.empreinte===t.empreinte?r[e]:null;if(!i||t.temps<i.temps)n[e]=t,i&&(r[e]=i);else if(!a||t.temps<a.temps)r[e]=t;else return;try{localStorage.setItem(Z_,JSON.stringify(n)),localStorage.setItem(r1,JSON.stringify(r))}catch{}}var s1=`traversee.equipages.v1`;function c1(){try{return JSON.parse(localStorage.getItem(s1)??`{}`)}catch{return{}}}function l1(e,t){let n=c1()[e];return n&&n.empreinte===t?n:null}function u1(e,t){let n=c1(),r=n[e]?.empreinte===t.empreinte?n[e]:null;if(!(r&&r.temps<=t.temps)){n[e]=t;try{localStorage.setItem(s1,JSON.stringify(n))}catch{}}}var d1=`traversee.fantomes.parBateau.v1`;function f1(){try{return JSON.parse(localStorage.getItem(d1)??`{}`)}catch{return{}}}function p1(e,t){return Object.values(f1()[e]??{}).filter(e=>!!e&&e.empreinte===t)}function m1(e,t,n){let r=f1(),i=r[e]??={},a=i[n];if(!(a&&a.empreinte===t.empreinte&&a.temps<=t.temps)){i[n]=t;try{localStorage.setItem(d1,JSON.stringify(r))}catch{}}}function h1(e,t){return e.temps===t.temps&&(e.bateau??null)===(t.bateau??null)&&JSON.stringify(e.gestes)===JSON.stringify(t.gestes)}var g1=4;function _1(){return Math.max(140,window.innerWidth/2)-g1}var v1=.15,y1=.15,b1=3.5,x1=.06,S1=.45,C1=.05,w1=2,T1=1.8,E1=.35,D1=.15,O1=.8,k1=.3,A1=Math.PI,j1=Math.PI*.8;function M1(e){let t=1-Math.max(0,Math.min(1,e));return t*t}function N1(e){let t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)}function P1(e){return C1+.95*Math.min(1,Math.max(0,e/w1))**T1}function F1(e){return D1+.85*N1(e/O1)}function I1(e,t){let n=Math.min(1,Math.max(0,e-g1)/t),r=v1*Math.tanh(1/y1);return v1*Math.tanh(n/y1)+(1-r)*n**+b1}var L1=class{mode=`glisser`;pouce=null;doigtsToucher=new Map;doigtsRegard=new Map;angleRegard=0;gaucheClavier=null;droiteClavier=null;relaches=[];relacher(e,t){e!==0&&this.relaches.push({valeur:e,moment:performance.now(),duree:t})}constructor(e){e.addEventListener(`pointerdown`,e=>{this.mode===`toucher`?this.doigtsToucher.set(e.pointerId,{sens:this.cote(e.clientX),moment:performance.now()}):e.clientY<window.innerHeight*k1?this.doigtsRegard.set(e.pointerId,{departX:e.clientX,regardDepart:this.angleRegard}):this.pouce||={id:e.pointerId,departX:e.clientX,x:e.clientX}}),window.addEventListener(`pointermove`,e=>{let t=this.doigtsToucher.get(e.pointerId);if(t){let n=this.cote(e.clientX);n!==t.sens&&(this.relacher(t.sens*F1((performance.now()-t.moment)/1e3),S1),this.doigtsToucher.set(e.pointerId,{sens:n,moment:performance.now()}));return}let n=this.doigtsRegard.get(e.pointerId);if(n){let t=n.regardDepart+(e.clientX-n.departX)/window.innerWidth*A1;this.angleRegard=Math.max(-j1,Math.min(j1,t))}else this.pouce&&this.pouce.id===e.pointerId&&(this.pouce.x=e.clientX)});let t=e=>{let t=this.doigtsToucher.get(e.pointerId);t&&(this.relacher(t.sens*F1((performance.now()-t.moment)/1e3),S1),this.doigtsToucher.delete(e.pointerId)),this.pouce&&this.pouce.id===e.pointerId&&(this.relacher(this.barrePouce(this.pouce),S1),this.pouce=null),this.doigtsRegard.delete(e.pointerId)};window.addEventListener(`pointerup`,t),window.addEventListener(`pointercancel`,t),e.addEventListener(`contextmenu`,e=>e.preventDefault());let n=(e,t)=>{let n=t?performance.now():null,r=performance.now();(e.code===`ArrowLeft`||e.code===`KeyA`)&&(!t&&this.gaucheClavier!==null&&this.relacher(-P1((r-this.gaucheClavier)/1e3),E1),t&&this.gaucheClavier!==null||(this.gaucheClavier=n)),(e.code===`ArrowRight`||e.code===`KeyD`)&&(!t&&this.droiteClavier!==null&&this.relacher(P1((r-this.droiteClavier)/1e3),E1),t&&this.droiteClavier!==null||(this.droiteClavier=n))};window.addEventListener(`keydown`,e=>n(e,!0)),window.addEventListener(`keyup`,e=>n(e,!1)),window.addEventListener(`blur`,()=>this.reinitialiser()),document.addEventListener(`visibilitychange`,()=>this.reinitialiser())}cote(e){return e<window.innerWidth/2?-1:1}coteTouche(){let e=0;for(let t of this.doigtsToucher.values())e+=t.sens;return Math.sign(e)}barrePouce(e){let t=e.x-e.departX,n=Math.sign(t),r=window.innerWidth*x1;return(n>0?e.x>=window.innerWidth-r:n<0&&e.x<=r)?n:n*I1(Math.abs(t),_1())}direction(){let e=performance.now(),t=0;this.pouce&&(t+=this.barrePouce(this.pouce));for(let n of this.doigtsToucher.values())t+=n.sens*F1((e-n.moment)/1e3);this.gaucheClavier!==null&&(t-=P1((e-this.gaucheClavier)/1e3)),this.droiteClavier!==null&&(t+=P1((e-this.droiteClavier)/1e3)),this.relaches=this.relaches.filter(t=>e-t.moment<t.duree*1e3);for(let n of this.relaches)t+=n.valeur*M1((e-n.moment)/(n.duree*1e3));return Math.max(-1,Math.min(1,t))}regard(e){return this.doigtsRegard.size===0&&(this.angleRegard*=Math.exp(-1.5*e)),this.angleRegard}reinitialiser(){this.doigtsRegard.clear(),this.doigtsToucher.clear(),this.pouce=null,this.angleRegard=0,this.gaucheClavier=null,this.droiteClavier=null,this.relaches=[]}},R1=1/60;function z1(e,t,n,r,i=af){let a=uf(t.x,t.z,t.cap),o=[{x:a.x,z:a.z,cap:a.cap,vitesse:0,direction:0,boueesPassees:0}],s=!1;e:for(let[t,c]of e.gestes){let e=t/100;for(let t=0;t<c;t++)if(Pf(a,e,R1,n,i),o.push({x:a.x,z:a.z,cap:a.cap,vitesse:a.vitesse,direction:e,boueesPassees:a.boueesPassees}),Lf(a,n,r)){s=!0;break e}}return{points:o,arrive:s,temps:a.temps,leviers:a.leviers}}function B1(e,t){let n=e.points,r=Math.max(0,t/R1),i=Math.floor(r);if(i>=n.length-1)return{...n[n.length-1],vitesse:0,direction:0,fini:!0};let a=n[i],o=n[i+1],s=r-i,c=o.cap-a.cap;for(;c>Math.PI;)c-=Math.PI*2;for(;c<-Math.PI;)c+=Math.PI*2;return{x:a.x+(o.x-a.x)*s,z:a.z+(o.z-a.z)*s,cap:a.cap+c*s,vitesse:a.vitesse+(o.vitesse-a.vitesse)*s,direction:o.direction,boueesPassees:a.boueesPassees,fini:!1}}var V1=class{trace;etat;i=0;arrive=!1;aBonPort=!1;constructor(e){this.trace=e;let t=e.points[0];this.etat=uf(t.x,t.z,t.cap)}pas(e){if(this.arrive)return;let t=this.trace.points[++this.i];t?(Object.assign(this.etat,{x:t.x,z:t.z,cap:t.cap,vitesse:t.vitesse,boueesPassees:t.boueesPassees}),this.etat.temps+=e,this.i===this.trace.points.length-1&&(this.arrive=!0,this.aBonPort=this.trace.arrive)):(this.arrive=!0,this.aBonPort=this.trace.arrive)}},H1=4,U1=1.5,W1=class{objet=new R;couches=[];px;pz;nx;nz;ecrasement;n;constructor(e,t,n,r=[]){let i=e.points.filter((t,n)=>n%H1===0||n===e.points.length-1);this.n=i.length,this.px=new Float32Array(i.map(e=>e.x)),this.pz=new Float32Array(i.map(e=>e.z)),this.nx=new Float32Array(this.n),this.nz=new Float32Array(this.n),this.ecrasement=new Float32Array(this.n);for(let e=0;e<this.n;e++){let t=1/0;for(let n of r)t=Math.min(t,Math.hypot(i[e].x-n.x,i[e].z-n.z)-n.rayon*1.12);this.ecrasement[e]=Math.max(0,Math.min(1,(t-n*.4)/3))}for(let e=0;e<this.n;e++){let t=i[Math.max(0,e-1)],n=i[Math.min(this.n-1,e+1)],r=Math.hypot(n.x-t.x,n.z-t.z)||1;this.nx[e]=-(n.z-t.z)/r,this.nz[e]=(n.x-t.x)/r}let a=[];for(let e=0;e<this.n-1;e++){let t=e*2;a.push(t,t+1,t+2,t+1,t+3,t+2)}for(let[e,r]of[[n*1.4,.22],[n*.5,.95]]){let i=new Float32Array(this.n*6),o=new Rr;o.setAttribute(`position`,new wr(i,3).setUsage(Ye)),o.setIndex(a),o.setDrawRange(0,0);let s=new V(o,new gi({color:t,transparent:!0,opacity:r,depthWrite:!1,side:2,fog:!1}));s.frustumCulled=!1,s.renderOrder=e>n?3:4,this.objet.add(s),this.couches.push({maillage:s,positions:i,demiLargeur:e})}}montrer(e,t,n){let r=Math.floor(e/R1/H1)+1,i=Math.min(this.n,r);if(r<this.n)for(;i>0&&Math.hypot(this.px[i-1]-n.x,this.pz[i-1]-n.z)<U1;)i--;for(let e of this.couches){let a=e.positions;for(let o=0;o<i;o++){let s=o===i-1&&r<this.n&&i>1,c=s?this.px[o-1]+(n.x-this.px[o-1])*this.avance(n,o):this.px[o],l=s?this.pz[o-1]+(n.z-this.pz[o-1])*this.avance(n,o):this.pz[o],u=Cp(c,l,t)+.35,d=this.nx[o]*e.demiLargeur*this.ecrasement[o],f=this.nz[o]*e.demiLargeur*this.ecrasement[o],p=o*6;a[p]=c+d,a[p+1]=u,a[p+2]=l+f,a[p+3]=c-d,a[p+4]=u,a[p+5]=l-f}let o=e.maillage.geometry;o.getAttribute(`position`).needsUpdate=!0,o.setDrawRange(0,Math.max(0,i-1)*6)}}avance(e,t){let n=Math.hypot(e.x-this.px[t-1],e.z-this.pz[t-1]);return n>U1?(n-U1)/n:0}liberer(){for(let e of this.couches)e.maillage.geometry.dispose(),e.maillage.material.dispose()}};function G1(e){let t=1/0,n=-1/0,r=1/0,i=-1/0;for(let a of e)for(let e of a.points)t=Math.min(t,e.x),n=Math.max(n,e.x),r=Math.min(r,e.z),i=Math.max(i,e.z);return{x:(t+n)/2,z:(r+i)/2,rayon:Math.max(n-t,i-r)/2+20}}var K1=[{nom:`trois-quarts arrière`,azimut:0,elevation:46,recul:1,derive:.035,duree:6},{nom:`travelling de côté`,azimut:90,elevation:24,recul:.95,derive:0,duree:6},{nom:`trois-quarts droit`,azimut:48,elevation:56,recul:1,derive:.035,duree:6},{nom:`trois-quarts avant`,azimut:-145,elevation:34,recul:1,derive:-.03,duree:5},{nom:`dessus`,azimut:0,elevation:74,recul:1.05,derive:.035,duree:6},{nom:`trois-quarts gauche`,azimut:-52,elevation:50,recul:1,derive:.035,duree:6}],q1=46,J1=12,Y1=class{indice=0;dansPlan=0;premier=!0;capLisse=0;distanceLisse=q1;position=new L;cible=new L;voulue=new L;regard=new L;centre={x:0,z:0};get distance(){return this.distanceLisse}reinitialiser(){this.indice=0,this.dansPlan=0,this.premier=!0}planSuivant(){this.indice=(this.indice+1)%K1.length,this.dansPlan=0}cadrer(e,t,n,r,i,a){this.dansPlan+=t,!a&&this.dansPlan>K1[this.indice].duree&&this.planSuivant(),this.premier&&(this.capLisse=r.cap);let o=r.cap-this.capLisse;for(;o>Math.PI;)o-=Math.PI*2;for(;o<-Math.PI;)o+=Math.PI*2;this.capLisse+=o*(1-Math.exp(-.7*t));let s=i?(r.x+i.x)/2:r.x,c=i?(r.z+i.z)/2:r.z;this.centre.x=s,this.centre.z=c;let l=(i?Math.hypot(i.x-r.x,i.z-r.z)/2:0)+J1,u=Lt.degToRad(e.fov/2),d=Math.atan(Math.tan(u)*e.aspect),f=Math.max(q1,l/Math.sin(Math.min(u,d))*1.05),p=f>this.distanceLisse?3:.6;this.distanceLisse=this.premier?f:this.distanceLisse+(f-this.distanceLisse)*(1-Math.exp(-p*t));let m=1.1;if(a){let e=.5+n*.045,t=a.rayon;this.voulue.set(a.x+Math.sin(e)*t*.55,t*1.05+40,a.z+Math.cos(e)*t*.55),this.regard.set(a.x,0,a.z),m=.9}else{let e=K1[this.indice],t=this.capLisse+Math.PI-Lt.degToRad(e.azimut)+this.dansPlan*e.derive,n=Lt.degToRad(e.elevation),r=this.distanceLisse*e.recul,i=Math.cos(n)*r;this.voulue.set(s-Math.sin(t)*i,Math.sin(n)*r,c-Math.cos(t)*i),this.regard.set(s,0,c)}this.premier&&=(this.position.copy(this.voulue),this.cible.copy(this.regard),!1),this.position.lerp(this.voulue,1-Math.exp(-m*t)),this.cible.lerp(this.regard,1-Math.exp(-6*t)),e.position.copy(this.position),e.lookAt(this.cible)}};function X1(e){let t=1/0,n=-1/0,r=1/0,i=-1/0;for(let a of e){let e=a.rayon??0;t=Math.min(t,a.x-e),n=Math.max(n,a.x+e),r=Math.min(r,a.z-e),i=Math.max(i,a.z+e)}return{x:(t+n)/2,z:(r+i)/2,rayon:Math.hypot(n-t,i-r)/2+10}}function Z1(e){let t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)}var Q1=class{niveau;duree;ecoule=0;angleDepart;hauteur=0;constructor(e,t,n){this.niveau=e,this.duree=t,this.angleDepart=Math.atan2(n.x-e.x,n.z-e.z)}get fini(){return this.ecoule>=this.duree}cadrer(e,t,n,r){this.ecoule=Math.min(this.duree,this.ecoule+t);let i=this.ecoule/this.duree,a=this.angleDepart+.35*(Z1(i)*2-1),o=this.niveau.rayon;this.hauteur=Z1(i/.25)*(1-Z1((i-.75)/.25));let s=this.niveau.x+Math.sin(a)*o*.55,c=this.niveau.z+Math.cos(a)*o*.55,l=o*1.05+40,u=this.hauteur;e.position.set(n.x+(s-n.x)*u,n.y+(l-n.y)*u,n.z+(c-n.z)*u),e.lookAt(r.x+(this.niveau.x-r.x)*u,r.y+(0-r.y)*u,r.z+(this.niveau.z-r.z)*u)}},$1=70,e0=8,t0=[0xff5a6e,0xffd447,5231359,8381546,0xff8fd0,0xb98cff,0xffa24a],n0=1.1,r0=1.8,i0=14,a0=class{objet;positions;couleurs;alphas;tailles;fusees=[];t=0;constructor(){this.positions=new Float32Array(1704),this.couleurs=new Float32Array(1704),this.alphas=new Float32Array(568),this.tailles=new Float32Array(568);let e=new Rr;e.setAttribute(`position`,new wr(this.positions,3)),e.setAttribute(`couleur`,new wr(this.couleurs,3)),e.setAttribute(`alpha`,new wr(this.alphas,1)),e.setAttribute(`taille`,new wr(this.tailles,1));let t=new as({uniforms:{uEchelle:{value:700}},vertexShader:`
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
        }`,transparent:!0,depthWrite:!1,fog:!1});this.objet=new ua(e,t),this.objet.frustumCulled=!1,this.objet.visible=!1}lancer(e,t,n=7){this.t=0,this.fusees=[];for(let r=0;r<Math.min(n,e0);r++){let n=t.clone().add(new L((Math.random()-.5)*26,(Math.random()-.5)*10,(Math.random()-.5)*26)),i=[],a=12+Math.random()*5;for(let e=0;e<$1;e++){let t=1-2*(e+.5)/$1,n=Math.sqrt(1-t*t),r=e*2.39996+Math.random()*.3;i.push(new L(Math.cos(r)*n,t,Math.sin(r)*n).multiplyScalar(a*(.85+Math.random()*.3)))}this.fusees.push({depart:e[r%e.length].clone(),eclat:n,t0:r*.55+Math.random()*.25,couleur:new z(t0[(r*3+Math.floor(Math.random()*7))%t0.length]),vitesses:i,sons:0})}this.objet.visible=!0}arreter(){this.fusees=[],this.objet.visible=!1}animer(e,t){if(!this.objet.visible)return;this.t+=e,this.alphas.fill(0);let n=!1;this.fusees.forEach((e,r)=>{let i=this.t-e.t0,a=r*71;if(i<0){n=!0;return}if(e.sons===0&&(e.sons=1,t(`depart`)),i<.5){let t=e.eclat.clone().sub(e.depart).normalize();for(let n=0;n<i0;n++){let r=a+1+n,o=n*2.39996,s=i*(2+n%3),c=i*(5+n%4*1.5);this.positions[r*3]=e.depart.x+t.x*c+Math.cos(o)*s,this.positions[r*3+1]=e.depart.y+t.y*c+i*1.5,this.positions[r*3+2]=e.depart.z+t.z*c+Math.sin(o)*s;let l=Math.max(0,1-i/.12);this.couleurs.set([1,.75+.25*(1-l),.4+.55*(1-l)],r*3),this.alphas[r]=(1-i/.5)*.85,this.tailles[r]=1.6+i*5}}if(i<n0){let t=1-(1-i/n0)**2;this.positions.set([e.depart.x+(e.eclat.x-e.depart.x)*t,e.depart.y+(e.eclat.y-e.depart.y)*t,e.depart.z+(e.eclat.z-e.depart.z)*t],a*3),this.couleurs.set([1,.85,.5],a*3),this.alphas[a]=1,this.tailles[a]=2,n=!0;return}e.sons===1&&(e.sons=2,t(`eclat`));let o=i-n0;if(o>r0)return;n=!0;let s=(1-Math.exp(-2.2*o))/2.2,c=1.6*o*o,l=1-o/r0;for(let t=0;t<$1;t++){let n=e.vitesses[t],r=a+1+t;this.positions[r*3]=e.eclat.x+n.x*s,this.positions[r*3+1]=e.eclat.y+n.y*s-c,this.positions[r*3+2]=e.eclat.z+n.z*s,this.couleurs[r*3]=e.couleur.r,this.couleurs[r*3+1]=e.couleur.g,this.couleurs[r*3+2]=e.couleur.b,this.alphas[r]=l*(o>r0*.5?.6+.4*Math.sin(this.t*40+t*1.7):1),this.tailles[r]=2.1*(.5+.5*l)}});let r=this.objet.geometry;for(let e of[`position`,`couleur`,`alpha`,`taille`])r.attributes[e].needsUpdate=!0;n||(this.objet.visible=!1)}},o0=`traversee.reglages.v1`;function s0(){try{let e=JSON.parse(localStorage.getItem(o0)??`{}`);return{direction:e.direction===`toucher`?`toucher`:`glisser`,vibrations:e.vibrations!==!1}}catch{return{direction:`glisser`,vibrations:!0}}}var c0=s0();function l0(){return c0}function u0(e){Object.assign(c0,e);try{localStorage.setItem(o0,JSON.stringify(c0))}catch{}}function d0(e){c0.vibrations&&navigator.vibrate?.(e)}var f0=.55,p0=.7,m0=`traversee.sons.v1`;function h0(){try{let e=JSON.parse(localStorage.getItem(m0)??`{}`);return{musique:e.musique!==!1,sons:e.sons!==!1}}catch{return{musique:!0,sons:!0}}}var g0=h0();function _0(){return{...g0}}function v0(e){Object.assign(g0,e);try{localStorage.setItem(m0,JSON.stringify(g0))}catch{}y0&&(b0.gain.setTargetAtTime(g0.sons?f0:0,y0.currentTime,.05),x0.gain.setTargetAtTime(+!!g0.musique,y0.currentTime,.2))}var y0=null,b0,x0,S0,C0=null;function w0(){let e=()=>{y0||T0(),y0&&y0.state!==`running`&&y0.resume()};for(let t of[`pointerdown`,`touchend`,`keydown`])window.addEventListener(t,e,{capture:!0,passive:!0});document.addEventListener(`visibilitychange`,()=>{y0&&(document.hidden?y0.suspend():y0.resume())})}function T0(){let e=window.AudioContext??window.webkitAudioContext;if(!e)return;y0=new e;let t=y0.createDynamicsCompressor();t.threshold.value=-12,t.ratio.value=4,t.connect(y0.destination),C0=y0.createAnalyser(),C0.fftSize=2048,t.connect(C0),b0=y0.createGain(),b0.gain.value=g0.sons?f0:0,b0.connect(t),x0=y0.createGain(),x0.gain.value=+!!g0.musique,x0.connect(t),S0=y0.createBuffer(1,y0.sampleRate*2,y0.sampleRate);let n=S0.getChannelData(0);for(let e=0;e<n.length;e++)n[e]=Math.random()*2-1;O0(),Q0()}function E0(e,t,n){let r=y0,i=r.createBufferSource();i.buffer=S0,i.loop=!0,i.start(0,Math.random()*2);let a=r.createBiquadFilter();a.type=e,a.frequency.value=t,a.Q.value=n;let o=r.createGain();return o.gain.value=0,i.connect(a).connect(o).connect(b0),{filtre:a,volume:o}}var D0=null;function O0(){D0={houle:E0(`lowpass`,380,.7),clapotis:E0(`bandpass`,900,1.2),vent:E0(`bandpass`,420,.9),sifflement:E0(`bandpass`,1400,9),pluie:E0(`highpass`,3500,.5)}}function k0(e){if(!y0||!D0||y0.state!==`running`)return;let t=y0.currentTime,n=e.enCourse?e.vitesse:0,r=e.temps,i=.65+.2*Math.sin(r*1.1)+.15*Math.sin(r*.43+1),a=(e,n,r=.15)=>{e.gain.setTargetAtTime(n,t,r)};a(D0.houle.volume,(e.tempete?.45:e.enCourse?.17:.11)*i),a(D0.clapotis.volume,(.02+.13*n)*(.7+.3*Math.sin(r*7.3)*Math.sin(r*3.1)),.05),D0.clapotis.filtre.frequency.setTargetAtTime(700+600*n,t,.2);let o=e.vent??0;a(D0.vent.volume,e.vent===null?.02+.05*n:.05+.12*o+.06*n),D0.vent.filtre.frequency.setTargetAtTime(320+380*o+150*Math.sin(r*.7),t,.3),a(D0.sifflement.volume,e.tempete?.05+.04*Math.max(0,Math.sin(r*.9)):.012*o*o),D0.sifflement.filtre.frequency.setTargetAtTime(1200+500*Math.sin(r*.37),t,.4),a(D0.pluie.volume,e.tempete?.07:0,.5)}function A0(e,t,n,r,i,a=`sine`,o=.005,s){let c=y0,l=c.createOscillator();l.type=a,l.frequency.setValueAtTime(n,t),s&&l.frequency.exponentialRampToValueAtTime(s,t+r);let u=c.createGain();u.gain.setValueAtTime(1e-4,t),u.gain.exponentialRampToValueAtTime(i,t+o),u.gain.exponentialRampToValueAtTime(1e-4,t+r),l.connect(u).connect(e),l.start(t),l.stop(t+r+.05)}function j0(e,t,n,r,i,a,o=.03,s=.25){let c=y0,l=c.createOscillator();l.type=a,l.frequency.setValueAtTime(n,t);let u=c.createGain();u.gain.setValueAtTime(1e-4,t),u.gain.exponentialRampToValueAtTime(i,t+o),u.gain.setTargetAtTime(i*.75,t+o,r),u.gain.setTargetAtTime(1e-4,t+r,s/3),l.connect(u).connect(e),l.start(t),l.stop(t+r+s*2)}function M0(e,t,n,r,i,a=i,o=.8,s=.005){let c=y0,l=c.createBufferSource();l.buffer=S0;let u=c.createBiquadFilter();u.type=r,u.Q.value=o,u.frequency.setValueAtTime(i,e),u.frequency.exponentialRampToValueAtTime(a,e+t);let d=c.createGain();d.gain.setValueAtTime(1e-4,e),d.gain.exponentialRampToValueAtTime(n,e+s),d.gain.exponentialRampToValueAtTime(1e-4,e+t),l.connect(u).connect(d).connect(b0),l.start(e,Math.random()*1.5),l.stop(e+t+.05)}function N0(e,t=1,n=0){if(!y0||y0.state!==`running`||!g0.sons||t<=.01)return;let r=y0.currentTime+.01,i=Math.min(1,t);switch(e){case`tic`:A0(b0,r,880,.18,.18*i,`triangle`);break;case`partez`:A0(b0,r,1320,.35,.2*i,`triangle`);break;case`voiles`:M0(r,.5,.1*i,`bandpass`,500,1600,.9,.1),M0(r+.5,.06,.12*i,`bandpass`,1200,900,1.5),M0(r+.62,.05,.1*i,`bandpass`,1300,900,1.5),M0(r+.78,.5,.55*i,`lowpass`,420,90,.9,.02),A0(b0,r+.78,75,.35,.22*i,`sine`,.015,45),M0(r+.8,.08,.3*i,`bandpass`,900,500,1.2);break;case`canon`:case`tir`:{let t=e===`tir`;A0(b0,r,t?70:95,t?.6:.8,(t?.3:.5)*i,`sine`,.005,32),M0(r,t?.7:.9,(t?.22:.4)*i,`lowpass`,t?500:1400,120,.7),t||M0(r,.06,.4*i,`highpass`,2500,2500);break}case`cloche`:for(let[e,t]of[[0,1],[.32,.75]])for(let[n,a,o]of[[1,.16,2.2],[2,.07,1.4],[2.76,.05,1],[5.4,.025,.5]])A0(b0,r+e,740*n,o,a*t*i,`sine`,.003);break;case`choc`:A0(b0,r,140,.25,.5*i,`sine`,.003,55),M0(r,.18,.35*i,`bandpass`,500,220,1.5);break;case`chaine`:for(let e=0;e<9;e++){let t=.07*e-.0025*e*e;A0(b0,r+t,2300+300*Math.sin(e*2.7),.06,.08*i,`square`,.002),M0(r+t,.05,.12*i,`bandpass`,4200,3e3,3)}M0(r+.6,.4,.2*i,`bandpass`,900,300,1);break;case`bulles`:for(let e=0;e<6;e++){let t=300+140*(e*7%5);A0(b0,r+e*.13+.03*(e*3%2),t,.09,.12*i,`sine`,.004,t*2.2)}break;case`tentacule`:M0(r,.8,.45*i,`bandpass`,1600,400,.6,.02),A0(b0,r,90,.7,.3*i,`sawtooth`,.05,60);break;case`gerbe`:M0(r,.9,.5*i,`bandpass`,2200,350,.7,.01),A0(b0,r,220,.3,.25*i,`sine`,.004,70);break;case`dauphins`:for(let[e,t]of[[0,1800],[.16,2300],[.34,2e3]])A0(b0,r+e,t,.13,.07*i,`sine`,.01,t*1.6);break;case`tonnerre`:M0(r+.25,2.2,.55*i,`lowpass`,600,60,.6,.08),A0(b0,r+.25,55,1.8,.3*i,`sine`,.1,35);break;case`mouette`:for(let e of[0,.28])A0(b0,r+e,1500,.22,.035*i,`sawtooth`,.03,1050),A0(b0,r+e,2950,.2,.015*i,`sine`,.03,2100);break;case`fusee`:A0(b0,r,900,1,.035*i,`sine`,.05,2600),M0(r,1,.06*i,`bandpass`,2500,5e3,4,.1);break;case`petard`:A0(b0,r,80,.5,.3*i,`sine`,.004,40),M0(r,.5,.3*i,`lowpass`,1200,150,.7);for(let e=0;e<10;e++)M0(r+.25+e*.07+.03*(e*7%3),.03,.08*i,`highpass`,3500,3500);break;case`clochePort`:for(let[e,t]of[[0,1],[.9,.85],[1.8,.7]])for(let[n,a,o]of[[1,.14,3.2],[2,.06,2],[2.76,.05,1.4],[5.4,.02,.6]])A0(b0,r+e,330*n,o,a*t*i,`sine`,.003);break;case`clic`:A0(b0,r,620,.07,.07*i,`sine`,.003,900);break;case`arrivee`:[62,66,69,74].forEach((e,t)=>A0(b0,r+t*.12,P0(e),.3,.12,`triangle`,.01));for(let e of[62,66,69,74,78])A0(b0,r+.5,P0(e),1.3,.07,`triangle`,.02);for(let e of[74,78])A0(b0,r+.5,P0(e),1,.03,`square`,.02);break;case`etoile`:A0(b0,r,P0(81+4*n),.5,.11,`sine`,.004),A0(b0,r,P0(93+4*n),.25,.04,`sine`,.004);break;case`rate`:[67,65,62].forEach((e,t)=>A0(b0,r+t*.22,P0(e),.35,.1,`triangle`,.01))}}function P0(e){return 440*2**((e-69)/12)}var F0=[[[69,2],[74,1],[74,2],[76,1]],[[77,2],[76,1],[74,3]],[[76,2],[72,1],[67,2],[72,1]],[[76,2],[74,1],[72,3]],[[69,2],[74,1],[74,2],[76,1]],[[77,2],[79,1],[81,3]],[[79,2],[77,1],[76,2],[73,1]],[[76,3],[69,3]],[[72,2],[77,1],[81,2],[77,1]],[[79,2],[76,1],[72,3]],[[74,2],[77,1],[81,2],[77,1]],[[76,2],[73,1],[69,3]],[[74,1],[76,1],[77,1],[79,1],[77,1],[76,1]],[[76,2],[74,1],[72,2],[76,1]],[[76,2],[73,1],[69,2],[73,1]],[[74,6]]],I0={basse:38,notes:[62,65,69]},L0={basse:36,notes:[60,64,67]},R0={basse:33,notes:[61,64,69]},z0=[I0,I0,L0,L0,I0,I0,R0,R0,{basse:41,notes:[60,65,69]},L0,I0,R0,I0,L0,R0,I0],B0=`menu`;function V0(){return B0===`course`?.19:.235}var H0,U0=0,W0=0,G0=0,K0={flute:[66,69,72,75,78,81],violin:[54,57,60,63,66,69],accordion:[60,63,66,69],acoustic_bass:[33,36,39,42,45,48]},q0=.68,J0=new Map,Y0=!1;function X0(e){let t=[];for(let[n,r]of Object.entries(K0))for(let i of r)t.push(fetch(`sons/instruments/${n}-${i}.mp3`).then(e=>e.arrayBuffer()).then(t=>e.decodeAudioData(t)).then(e=>void J0.set(`${n}-${i}`,e)));Promise.all(t).then(()=>Y0=!0,()=>void 0)}function Z0(e,t,n,r,i,a,o=.25){let s=y0,c=K0[t][0];for(let e of K0[t])Math.abs(e-n)<Math.abs(c-n)&&(c=e);let l=J0.get(`${t}-${c}`);if(!l)return;let u=s.createBufferSource();u.buffer=l,u.playbackRate.value=2**((n-c)/12);let d=s.createGain();d.gain.setValueAtTime(a*q0,r),d.gain.setTargetAtTime(1e-4,r+i,o/3),u.connect(d).connect(e),u.start(r),u.stop(r+i+o*2)}function Q0(){let e=y0;X0(e),H0=e.createGain(),H0.gain.value=B0===`silence`?0:p0,H0.connect(x0);let t=e.createConvolver();t.buffer=$0(e,1.6);let n=e.createGain();n.gain.value=.35,H0.connect(t).connect(n).connect(x0),U0=e.currentTime+.3,window.setInterval(ev,60)}function $0(e,t){let n=e.createBuffer(2,Math.floor(e.sampleRate*t),e.sampleRate);for(let e=0;e<2;e++){let t=n.getChannelData(e);for(let e=0;e<t.length;e++)t[e]=(Math.random()*2-1)*(1-e/t.length)**3}return n}function ev(){if(!y0||y0.state!==`running`)return;let e=y0.currentTime+.3;for(U0<y0.currentTime-.5&&(U0=y0.currentTime+.05);U0<e;)B0!==`silence`&&g0.musique&&tv(U0),U0+=V0(),G0++,G0===6&&(G0=0,W0=(W0+1)%F0.length)}function tv(e){let t=V0(),n=z0[W0],r=G0,i=H0,a=B0===`course`,o=Y0,s=0;for(let[n,c]of F0[W0])s===r&&(o?(Z0(i,`flute`,n,e,c*t,a?1.25:1),a&&Z0(i,`violin`,n-12,e,c*t,.55)):(j0(i,e,P0(n),c*t,a?.07:.055,`triangle`),a&&j0(i,e,P0(n-12),c*t,.02,`square`))),s+=c;if(r===0||r===3){let a=r===0?n.basse:n.basse+7;o?Z0(i,`acoustic_bass`,a,e,t*2.6,r===0?1.7:1.3,.3):j0(i,e,P0(a),t*2.6,r===0?.12:.09,`triangle`,.015,.3)}if(r!==0&&r!==3)for(let r of n.notes)o?Z0(i,`accordion`,r,e,t*.9,a?.55:.42,.12):j0(i,e,P0(r),t*.9,a?.02:.015,`sawtooth`,.02,.12);a&&((r===0||r===3)&&A0(i,e,110,.18,.2,`sine`,.003,45),(r===2||r===5)&&nv(e,.05,.045))}function nv(e,t,n){let r=y0,i=r.createBufferSource();i.buffer=S0;let a=r.createBiquadFilter();a.type=`highpass`,a.frequency.value=6e3;let o=r.createGain();o.gain.setValueAtTime(n,e),o.gain.exponentialRampToValueAtTime(1e-4,e+t),i.connect(a).connect(o).connect(H0),i.start(e,Math.random()),i.stop(e+t+.02)}function rv(e){if(e===B0)return;let t=B0;if(B0=e,!y0)return;let n=y0.currentTime;H0.gain.cancelScheduledValues(n),H0.gain.setTargetAtTime(e===`silence`?0:p0,n,e===`silence`?.15:.6),e!==`silence`&&t!==e&&(W0=0,G0=0)}function iv(e){let t=e.parcours.ambiance??`beau`;if(t!==`beau`)return t;let n=typeof location<`u`?new URLSearchParams(location.search).get(`heure`):null;return n===`aube`||n===`couchant`||n===`nuit`?n:e.heure??`beau`}function av(e){return cf[e.bateau??`classique`]}function ov(e,t,n,r){let i=[...r].sort((e,t)=>e.x-t.x),a=[],o=t,s=(t,n)=>{let r=n-t;if(r<=0)return;if(r<28){a.push({x:(t+n)/2,z:e,rayon:r/2,palmiers:1});return}let i=Math.max(2,Math.ceil((r-28)/22)+1);for(let n=0;n<i;n++){let o=t+14+(r-28)*n/(i-1);a.push({x:o,z:e,rayon:14,palmiers:1+Math.abs(Math.round(o*7+e))%3})}};for(let e of i)s(o,e.x-e.largeur/2),o=e.x+e.largeur/2;return s(o,n),a}var sv={id:`port`,nom:`Le port`,description:`Rentre au repaire avec ton butin ! Fais le tour des îles, ou ose le passage étroit entre les deux îles jumelles.`,etoiles:{deux:41,trois:37.4},parcours:{depart:{x:0,z:0,cap:.2},arrivee:{x:0,z:-390,rayon:14},iles:[{x:-24,z:-190,rayon:18,palmiers:3},{x:24,z:-190,rayon:18,palmiers:3},{x:12,z:-300,rayon:16,palmiers:2},{x:-40,z:-85,rayon:14,palmiers:2},{x:-135,z:-190,rayon:30,palmiers:5},{x:150,z:-90,rayon:24,palmiers:3},{x:165,z:-320,rayon:34,palmiers:5},{x:-150,z:-380,rayon:28,palmiers:4},{x:60,z:90,rayon:26,palmiers:3},{x:-90,z:60,rayon:22,palmiers:2}],rochers:[{x:60,z:-190,rayon:3},{x:22,z:-60,rayon:3},{x:-62,z:-300,rayon:3.5},{x:95,z:-250,rayon:4}]}},cv={id:`archipel`,nom:`L’archipel`,description:`Chaque rangée d’îles a deux passages : un étroit, juste sur ta route, et un large, un peu à l’écart. Lequel vas-tu choisir ?`,etoiles:{deux:41,trois:37.7},parcours:{depart:{x:0,z:0,cap:0},arrivee:{x:-50,z:-470,rayon:14},iles:[...ov(-95,-210,170,[{x:2,largeur:13},{x:-34,largeur:30}]),...ov(-195,-210,170,[{x:-33,largeur:13},{x:3,largeur:30}]),...ov(-295,-210,170,[{x:-19,largeur:13},{x:-55,largeur:30}]),...ov(-390,-210,170,[{x:-53,largeur:13},{x:-17,largeur:30}]),{x:60,z:80,rayon:26,palmiers:3},{x:-90,z:50,rayon:22,palmiers:2}],rochers:[{x:18,z:-45,rayon:3},{x:30,z:-245,rayon:3},{x:-80,z:-345,rayon:3.5}]}};function lv(e,t,n,r,i){let a=[];for(let o=t;o<=n;o+=24)r.some(e=>Math.abs(o-e)<i/2+14)||a.push({x:o,z:e,rayon:14,palmiers:1+Math.abs(Math.round(o+e))%3});return a}function uv(e,t,n){let r=[];for(let i=0;i<e.length-1;i++){let a=e[i],o=e[i+1];r.push({x:(a.x+o.x)/2,z:(a.z+o.z)/2,longueur:Math.hypot(o.x-a.x,o.z-a.z)+50,largeur:t,angle:Math.atan2(-(o.x-a.x),-(o.z-a.z)),force:n})}return r}function dv(e,t,n,r=12){let i=[],a=Math.ceil((t-n)/(r*1.6));for(let o=0;o<=a;o++){let s=t-(t-n)*o/a;i.push({x:e+Math.sin(o*1.7)*3,z:s,rayon:r,palmiers:o*7%3})}return i}function fv(e,t,n,r,i){let a=[];for(let o=t;o>=n;o-=6)r.some(e=>Math.abs(o-e)<i/2+3)||a.push({x:e+Math.sin(o*.37)*1.5,z:o,rayon:3.5});return a}var q=0,pv=-Math.PI/2,mv=Math.PI,hv=Math.PI/2,gv={id:`courants`,nom:`Les courants`,description:`L’eau turquoise, c’est un courant : il pousse ton bateau. Le grand courant de gauche va très vite, mais il faut faire un détour pour l’attraper.`,etoiles:{deux:41,trois:37.5},parcours:{depart:{x:0,z:0,cap:q},arrivee:{x:0,z:-460,rayon:14},courants:[{x:-62,z:-245,longueur:330,largeur:40,angle:q,force:2.5,courbure:.44},{x:20,z:-185,longueur:160,largeur:50,angle:pv,force:7,courbure:-.5}],iles:[{x:6,z:-330,rayon:20,palmiers:3},{x:-115,z:-250,rayon:26,palmiers:4},{x:135,z:-220,rayon:30,palmiers:4},{x:-140,z:-40,rayon:24,palmiers:3},{x:60,z:80,rayon:26,palmiers:3}],rochers:[{x:75,z:-175,rayon:4},{x:92,z:-200,rayon:3.5},{x:50,z:-110,rayon:3},{x:-30,z:-420,rayon:3}]}},_v={id:`vent`,nom:`Le vent`,description:`Avec le vent dans le dos ou sur le côté, tu fonces. Face au vent, tu avances à peine ! Regarde bien le drapeau.`,etoiles:{deux:50,trois:46},parcours:{depart:{x:0,z:0,cap:q},arrivee:{x:220,z:-330,rayon:14},vent:{angle:pv,force:1},courants:[{x:105,z:-178,longueur:200,largeur:44,angle:pv,force:4.5,courbure:.5}],iles:[...ov(-120,-100,260,[{x:40,largeur:20},{x:150,largeur:24}]),...ov(-235,20,300,[{x:75,largeur:22},{x:170,largeur:20}]),{x:330,z:-200,rayon:30,palmiers:4},{x:-60,z:70,rayon:24,palmiers:3}],rochers:[{x:100,z:-180,rayon:4},{x:150,z:-290,rayon:3.5},{x:20,z:-60,rayon:3}]}},vv={id:`bouees`,nom:`Les bouées`,description:`Passe les bouées dans l’ordre, en slalom, puis file jusqu’au repaire.`,etoiles:{deux:52.5,trois:48.2},parcours:{depart:{x:0,z:0,cap:q},arrivee:{x:0,z:-430,rayon:14},vent:{angle:q,force:.4},courants:[{x:0,z:-205,longueur:260,largeur:36,angle:hv,force:6,courbure:.5}],bouees:[{x:-35,z:-85,rayon:9},{x:35,z:-165,rayon:9},{x:-35,z:-245,rayon:9},{x:35,z:-325,rayon:9}],iles:[{x:-2,z:-203,rayon:10,palmiers:1},{x:-110,z:-170,rayon:28,palmiers:4},{x:115,z:-250,rayon:28,palmiers:4},{x:-100,z:-380,rayon:24,palmiers:3},{x:60,z:80,rayon:26,palmiers:3}],rochers:[{x:0,z:-285,rayon:6},{x:-62,z:-95,rayon:3.5},{x:62,z:-175,rayon:3.5},{x:-62,z:-255,rayon:3.5},{x:62,z:-335,rayon:3.5}]}},yv={id:`tempete`,nom:`La tempête`,description:`Le vent tourne, les courants poussent, les vagues secouent, et il y a des bouées : tout à la fois !`,etoiles:{deux:51,trois:46.9},parcours:{depart:{x:0,z:0,cap:q},arrivee:{x:0,z:-500,rayon:14},vent:{angle:hv,force:.8,variation:{amplitude:.7,periode:36}},houle:1,ambiance:`tempete`,courants:[{x:0,z:-185,longueur:300,largeur:56,angle:hv,force:8,courbure:.48},{x:0,z:-320,longueur:300,largeur:56,angle:pv,force:8,courbure:-.48}],bouees:[{x:45,z:-110,rayon:10},{x:-45,z:-255,rayon:10},{x:40,z:-400,rayon:10}],iles:[{x:0,z:-182,rayon:10,palmiers:1},{x:-40,z:-120,rayon:18,palmiers:1},{x:45,z:-255,rayon:20,palmiers:2},{x:-40,z:-410,rayon:18,palmiers:1},{x:140,z:-300,rayon:30,palmiers:2},{x:-150,z:-220,rayon:30,palmiers:2}],rochers:[{x:85,z:-170,rayon:4},{x:-85,z:-330,rayon:4},{x:-2,z:-328,rayon:6},{x:28,z:-455,rayon:3.5},{x:0,z:-60,rayon:3}]}},bv=[{x:0,z:20},{x:-50,z:-150},{x:45,z:-310},{x:-25,z:-460},{x:0,z:-560}],xv=[{x:-50,z:-150},{x:-58,z:-300},{x:-25,z:-460}],Sv={id:`toboggan`,nom:`Le toboggan`,description:`Un long courant serpente jusqu’au repaire. Au milieu, il se sépare en deux : le grand virage rapide, ou le raccourci plus lent ?`,etoiles:{deux:52.5,trois:48.2},parcours:{depart:{x:0,z:0,cap:q},arrivee:{x:50,z:-580,rayon:14},courants:[...uv(bv,48,10),...uv(xv,36,7)],iles:[{x:30,z:-150,rayon:20,palmiers:3},{x:-5,z:-300,rayon:20,palmiers:3},{x:40,z:-455,rayon:18,palmiers:2},{x:-120,z:-170,rayon:26,palmiers:4},{x:120,z:-320,rayon:28,palmiers:4},{x:-100,z:-470,rayon:24,palmiers:3},{x:60,z:80,rayon:26,palmiers:3}],rochers:[{x:70,z:-230,rayon:3.5},{x:-95,z:-330,rayon:3.5},{x:50,z:-40,rayon:3}]}},Cv={id:`goulet`,bonus:`vent`,nom:`Le goulet`,description:`Le vent souffle de face : avance en zigzag. Chaque mur d’îles a un passage étroit et un autre, plus large, sur le côté.`,etoiles:{deux:54,trois:49.6},parcours:{depart:{x:0,z:0,cap:q},arrivee:{x:0,z:-270,rayon:14},vent:{angle:mv,force:1},courants:[{x:10,z:-138,longueur:300,largeur:40,angle:hv,force:6,courbure:-.48}],iles:[...ov(-90,-170,170,[{x:-20,largeur:30},{x:75,largeur:30}]),...ov(-185,-170,170,[{x:40,largeur:30},{x:-60,largeur:30}]),{x:-140,z:-260,rayon:26,palmiers:3},{x:150,z:-280,rayon:26,palmiers:3},{x:60,z:80,rayon:26,palmiers:3}],rochers:[{x:-31,z:-90,rayon:4},{x:-9,z:-90,rayon:4},{x:29,z:-185,rayon:4},{x:51,z:-185,rayon:4},{x:80,z:-45,rayon:3.5},{x:-75,z:-140,rayon:3.5}]}},wv={id:`slalom`,nom:`Le grand slalom`,description:`Vent dans le dos et courant avec toi : enchaîne les bouées sans freiner !`,etoiles:{deux:52.5,trois:48.2},parcours:{depart:{x:0,z:0,cap:q},arrivee:{x:0,z:-600,rayon:14},vent:{angle:q,force:1},courants:[{x:0,z:-300,longueur:560,largeur:70,angle:q,force:4,courbure:-.26}],bouees:[{x:-24,z:-90,rayon:10},{x:24,z:-170,rayon:10},{x:-24,z:-250,rayon:10},{x:24,z:-330,rayon:10},{x:-24,z:-410,rayon:10},{x:24,z:-490,rayon:10}],iles:[{x:-120,z:-200,rayon:30,palmiers:5},{x:125,z:-330,rayon:30,palmiers:5},{x:-115,z:-470,rayon:26,palmiers:4},{x:120,z:-110,rayon:24,palmiers:3},{x:60,z:80,rayon:26,palmiers:3}],rochers:[{x:2,z:-289,rayon:8},{x:0,z:-370,rayon:8}]}},Tv={id:`labyrinthe`,bonus:`slalom`,nom:`Le labyrinthe`,description:`Un champ de rochers et plein de chemins. Un seul cache un courant rapide : sauras-tu le trouver ?`,etoiles:{deux:52,trois:47.8},parcours:{depart:{x:0,z:0,cap:q},arrivee:{x:-20,z:-540,rayon:14},vent:{angle:hv,force:.6},courants:[{x:-80,z:-280,longueur:330,largeur:40,angle:q,force:3.5,courbure:.34}],iles:[...lv(-130,-180,180,[-85,0,95],26),...lv(-280,-180,180,[-80,30],26),...lv(-420,-180,180,[-80,10],26)],rochers:[{x:30,z:-205,rayon:4},{x:95,z:-215,rayon:3.5},{x:5,z:-350,rayon:4},{x:75,z:-365,rayon:3.5},{x:-40,z:-470,rayon:3.5},{x:45,z:-60,rayon:3}]}},Ev={id:`vent-tournant`,nom:`Le vent qui tourne`,description:`Le vent change de direction pendant la course : surveille le drapeau et change de route au bon moment.`,etoiles:{deux:51.5,trois:47.3},parcours:{depart:{x:0,z:0,cap:q},arrivee:{x:0,z:-470,rayon:14},vent:{angle:pv,force:.8,variation:{amplitude:1,periode:24}},courants:[{x:50,z:-270,longueur:200,largeur:40,angle:q,force:3.5,courbure:.5}],iles:[{x:5,z:-200,rayon:20,palmiers:3},{x:-110,z:-200,rayon:28,palmiers:4},{x:130,z:-330,rayon:30,palmiers:4},{x:-90,z:-420,rayon:22,palmiers:3},{x:110,z:-90,rayon:22,palmiers:3},{x:60,z:80,rayon:26,palmiers:3}],rochers:[{x:-20,z:-185,rayon:3.5},{x:12,z:-330,rayon:9},{x:-70,z:-60,rayon:3}]}},Dv={id:`houle`,nom:`La houle`,description:`Les grosses vagues poussent ton bateau de côté : corrige ta route sans arrêt.`,etoiles:{deux:53,trois:48.4},parcours:{depart:{x:0,z:0,cap:q},arrivee:{x:48,z:-516,rayon:14},vent:{angle:hv,force:.6,variation:{amplitude:.6,periode:30}},houle:.6,ambiance:`gris`,courants:[{x:0,z:-300,longueur:280,largeur:40,angle:pv,force:6,courbure:.5}],iles:[{x:5,z:-150,rayon:18,palmiers:2},{x:45,z:-240,rayon:16,palmiers:2},{x:-130,z:-330,rayon:28,palmiers:3},{x:140,z:-200,rayon:28,palmiers:3},{x:60,z:80,rayon:26,palmiers:3}],rochers:[{x:80,z:-140,rayon:3.5},{x:-80,z:-260,rayon:3.5},{x:3,z:-318,rayon:8},{x:15,z:-440,rayon:3}]}},Ov={id:`corail`,bonus:`slalom`,nom:`Le lagon`,description:`Dans le lagon, un courant t’aide, mais il faut slalomer entre les coraux. Au large, la mer est libre.`,etoiles:{deux:52.5,trois:48},parcours:{depart:{x:0,z:200,cap:q},arrivee:{x:46,z:-536,rayon:14},vent:{angle:pv,force:.6},courants:[{x:5,z:-150,longueur:640,largeur:44,angle:q,force:.8,courbure:.23},{x:78,z:-145,longueur:440,largeur:40,angle:q,force:4}],iles:[...dv(-50,160,-460),{x:140,z:-150,rayon:30,palmiers:4},{x:60,z:260,rayon:24,palmiers:3}],rochers:[...fv(42,160,-460,[70,-150,-360],16),{x:-2,z:60,rayon:4},{x:18,z:-20,rayon:4},{x:-12,z:-100,rayon:4},{x:14,z:-190,rayon:4},{x:-6,z:-270,rayon:4},{x:16,z:-350,rayon:4},{x:-4,z:-420,rayon:4}]}},kv={id:`caps`,bonus:`vent-tournant`,nom:`Les deux caps`,description:`Une grande île barre la route. À l’ouest, un courant longe la côte ; à l’est, un détroit tout juste assez large.`,etoiles:{deux:52.5,trois:48},parcours:{depart:{x:0,z:200,cap:q},arrivee:{x:0,z:-500,rayon:14},vent:{angle:q,force:.7,variation:{amplitude:.5,periode:30}},courants:[{x:-85,z:-150,longueur:300,largeur:36,angle:q,force:1.2,courbure:.48},{x:145,z:-140,longueur:380,largeur:44,angle:q,force:6.5,courbure:.35}],iles:[{x:12,z:-150,rayon:60,palmiers:9},{x:113,z:-150,rayon:25,palmiers:3},{x:-170,z:-150,rayon:40,palmiers:5},{x:-60,z:120,rayon:18,palmiers:2},{x:70,z:-400,rayon:22,palmiers:3},{x:-70,z:-400,rayon:22,palmiers:3}],rochers:[{x:80,z:-120,rayon:3},{x:-105,z:-60,rayon:3.5},{x:0,z:-330,rayon:4}]}},Av={id:`estuaire`,bonus:`houle`,nom:`L’estuaire`,description:`Au milieu, le fleuve descend et te freine. Le long des rives, l’eau remonte… mais attention aux rochers !`,etoiles:{deux:52.5,trois:48.2},parcours:{depart:{x:0,z:200,cap:q},arrivee:{x:46,z:-536,rayon:14},vent:{angle:q,force:1},houle:.3,courants:[{x:0,z:-150,longueur:680,largeur:80,angle:mv,force:2,courbure:.21},{x:-62,z:-150,longueur:560,largeur:26,angle:q,force:2,courbure:.26},{x:62,z:-150,longueur:560,largeur:26,angle:q,force:1.2,courbure:-.26}],iles:[...dv(-92,150,-430),...dv(92,150,-430)],rochers:[{x:2,z:-57,rayon:6},{x:-66,z:60,rayon:3},{x:-56,z:-10,rayon:3},{x:-68,z:-80,rayon:3},{x:-58,z:-150,rayon:3},{x:-66,z:-220,rayon:3},{x:-56,z:-290,rayon:3},{x:-66,z:-360,rayon:3},{x:60,z:20,rayon:6},{x:66,z:-130,rayon:6},{x:58,z:-280,rayon:6}]}},jv={id:`passes`,bonus:`tempete`,nom:`Les trois passes`,description:`Un récif barre la mer. Il a trois passes : la large, l’étroite qui serpente, et celle du courant, tout à l’est.`,etoiles:{deux:48.5,trois:44.7},parcours:{depart:{x:0,z:200,cap:q},arrivee:{x:0,z:-500,rayon:14},vent:{angle:pv,force:.8,variation:{amplitude:.8,periode:28}},houle:.4,ambiance:`gris`,courants:[{x:115,z:-150,longueur:300,largeur:32,angle:q,force:3.5}],iles:[...ov(-110,-230,260,[{x:-75,largeur:32},{x:15,largeur:14},{x:115,largeur:26}]),...ov(-190,-230,260,[{x:-75,largeur:32},{x:-12,largeur:14},{x:115,largeur:26}])],rochers:[{x:30,z:60,rayon:3.5},{x:-40,z:-330,rayon:3.5},{x:50,z:-400,rayon:3.5}]}},Mv={id:`chenaux`,bonus:`bouees`,nom:`Les chenaux`,description:`Deux rangées d’îles et trois chenaux : celui du milieu est le plus court, mais plein de rochers ; celui de gauche a un courant.`,etoiles:{deux:52.5,trois:47.9},parcours:{depart:{x:0,z:200,cap:q},arrivee:{x:0,z:-480,rayon:14},vent:{angle:pv,force:.7},courants:[{x:-72,z:-140,longueur:460,largeur:36,angle:q,force:3,courbure:-.31},{x:0,z:-420,longueur:200,largeur:70,angle:hv,force:6}],iles:[...dv(-36,90,-370,10),...dv(36,90,-370,10),{x:150,z:-100,rayon:30,palmiers:4}],rochers:[{x:-4,z:50,rayon:4},{x:4,z:-20,rayon:4},{x:-4,z:-90,rayon:4},{x:4,z:-160,rayon:4},{x:-4,z:-230,rayon:4},{x:4,z:-300,rayon:4},{x:120,z:-300,rayon:3.5}]}},Nv={id:`tourbillon`,bonus:`vent-tournant`,nom:`Le tourbillon`,description:`Autour de l’île, l’eau tourne en rond : d’un côté elle t’emporte, de l’autre elle te freine. Le chemin le plus court est-il le plus rapide ?`,etoiles:{deux:52,trois:47.8},parcours:{depart:{x:0,z:200,cap:q},arrivee:{x:0,z:-480,rayon:14},vent:{angle:q,force:.6,variation:{amplitude:.6,periode:26}},courants:[{x:-100,z:-140,longueur:220,largeur:36,angle:q,force:4,courbure:-.5},{x:46,z:-140,longueur:220,largeur:30,angle:mv,force:2.5,courbure:-.5}],iles:[{x:-28,z:-140,rayon:50,palmiers:8},{x:130,z:-160,rayon:30,palmiers:4},{x:-40,z:-360,rayon:16,palmiers:2},{x:45,z:-380,rayon:14,palmiers:2}],rochers:[{x:30,z:40,rayon:3.5},{x:0,z:-330,rayon:4},{x:-120,z:-30,rayon:3.5}]}},Pv={id:`louvoyage`,bonus:`vent`,nom:`Le grand louvoyage`,description:`Le vent souffle de face pendant toute la traversée. Zigzague entre les îles : à toi de choisir de quel côté !`,etoiles:{deux:53.5,trois:49.2},parcours:{depart:{x:0,z:150,cap:q},arrivee:{x:-50,z:-130,rayon:14},vent:{angle:mv,force:1},courants:[{x:95,z:-40,longueur:260,largeur:30,angle:q,force:1,courbure:-.5}],iles:[{x:-45,z:60,rayon:18,palmiers:2},{x:40,z:10,rayon:20,palmiers:3},{x:-25,z:-70,rayon:16,palmiers:2},{x:60,z:-110,rayon:16,palmiers:2},{x:-85,z:-40,rayon:22,palmiers:3},{x:150,z:0,rayon:28,palmiers:4},{x:-150,z:-120,rayon:28,palmiers:4}],rochers:[{x:100,z:60,rayon:3.5},{x:-50,z:-110,rayon:3.5}]}};function Fv(e,t,n,r){let i=[];for(let{z:a,trou:o}of e)for(let e=t;e<=n;e+=7)Math.abs(e-o)<r/2+3||i.push({x:e,z:a+Math.sin(e*.7)*1.2,rayon:3});return i}var Iv={id:`cotre`,nom:`Le petit cotre`,description:`Voici l’éclaireur ! Il tourne sur place et repart aussitôt. Le jardin de rochers est fait pour lui… à moins que le grand courant soit plus rapide ?`,etoiles:{deux:50,trois:45.8},bateau:`eclaireur`,chapitre:2,parcours:{depart:{x:0,z:370,cap:q},arrivee:{x:0,z:-370,rayon:14},vent:{angle:pv,force:.8},houle:.3,courants:[{x:-100,z:0,longueur:420,largeur:34,angle:q,force:2}],iles:[{x:-175,z:40,rayon:40,palmiers:6},{x:175,z:-40,rayon:40,palmiers:6},{x:120,z:170,rayon:24,palmiers:3},{x:-120,z:-200,rayon:20,palmiers:2},{x:110,z:-230,rayon:22,palmiers:3}],rochers:Fv([{z:130,trou:-24},{z:70,trou:22},{z:10,trou:-20},{z:-50,trou:24},{z:-110,trou:-22}],-72,72,15)}},Lv={id:`bancs`,nom:`Les bancs de sable`,description:`Sous l’eau claire se cachent des bancs de sable. L’éclaireur passe dessus en ralentissant à peine. Ou bien prends le chenal profond et son courant !`,etoiles:{deux:50,trois:45.9},bateau:`eclaireur`,chapitre:2,parcours:{depart:{x:0,z:370,cap:q},arrivee:{x:45,z:-370,rayon:14},vent:{angle:hv,force:.8},houle:.3,courants:uv([{x:100,z:280},{x:120,z:120},{x:85,z:-40},{x:115,z:-190},{x:50,z:-300}],34,1.2),hautsFonds:[{x:-15,z:190,rayon:42},{x:25,z:110,rayon:46},{x:-20,z:25,rayon:48},{x:20,z:-60,rayon:46},{x:-10,z:-150,rayon:44},{x:-95,z:60,rayon:36},{x:-100,z:-100,rayon:34}],iles:[{x:12,z:150,rayon:9,palmiers:1},{x:-18,z:65,rayon:10,palmiers:1},{x:15,z:-15,rayon:9,palmiers:1},{x:-12,z:-105,rayon:10,palmiers:1},{x:175,z:200,rayon:34,palmiers:4},{x:185,z:-60,rayon:40,palmiers:5},{x:55,z:230,rayon:14,palmiers:2},{x:150,z:40,rayon:18,palmiers:2},{x:60,z:-130,rayon:16,palmiers:2},{x:-170,z:-20,rayon:40,palmiers:5}],rochers:[{x:70,z:80,rayon:3.5},{x:140,z:-260,rayon:3.5},{x:-60,z:-230,rayon:3.5}]}},Rv=[[260,8],[130,15.8],[0,23.3],[-130,30.6]].map(([e,t])=>({x:60+10*t,z:e,rayon:40,vx:-10,vz:0,periode:90,bonus:.25})),zv={id:`risees`,nom:`Les risées`,description:`Les taches sombres sur l’eau sont des rafales de vent : dedans, tu files ! Elles traversent le chenal de l’est… qui est plus long.`,etoiles:{deux:52.5,trois:48.1},bateau:`eclaireur`,chapitre:2,parcours:{depart:{x:0,z:370,cap:q},arrivee:{x:0,z:-370,rayon:14},vent:{angle:hv,force:.8},houle:.3,courants:[{x:-70,z:-60,longueur:260,largeur:28,angle:mv,force:2,courbure:.5}],risees:Rv,iles:[...dv(0,210,45,16),...dv(0,-45,-200,16),{x:140,z:60,rayon:40,palmiers:5},{x:95,z:-60,rayon:14,palmiers:2},{x:-150,z:-20,rayon:44,palmiers:6},{x:130,z:-240,rayon:26,palmiers:3}],rochers:[{x:-40,z:120,rayon:3.5},{x:-45,z:-150,rayon:3.5},{x:60,z:240,rayon:3.5}]}},Bv={id:`brume`,nom:`La brume`,description:`Tout est blanc ! Pendant le survol du début, retiens bien les passages. Heureusement, l’éclaireur voit plus loin que les autres.`,etoiles:{deux:50,trois:46},bateau:`eclaireur`,chapitre:2,parcours:{depart:{x:0,z:370,cap:q},arrivee:{x:0,z:-370,rayon:14},ambiance:`brume`,vent:{angle:pv,force:.7},houle:.3,courants:[{x:115,z:0,longueur:460,largeur:30,angle:q,force:4.7,courbure:.24}],iles:[...ov(190,-170,170,[{x:-22,largeur:15},{x:80,largeur:32}]),...ov(70,-170,170,[{x:18,largeur:15},{x:-100,largeur:32},{x:115,largeur:32}]),...ov(-50,-170,170,[{x:-18,largeur:15},{x:115,largeur:32}]),...ov(-170,-170,170,[{x:20,largeur:15},{x:-90,largeur:32},{x:115,largeur:32}])],rochers:[{x:-20,z:130,rayon:3.5},{x:50,z:10,rayon:3.5},{x:-10,z:-110,rayon:3.5},{x:60,z:-250,rayon:3.5}]}},Vv={id:`remontee`,nom:`La remontée`,description:`Vent de face, bancs de sable, rafales et courant : personne ne remonte le vent mieux que l’éclaireur. Montre-le !`,etoiles:{deux:51.5,trois:47.4},bateau:`eclaireur`,chapitre:2,parcours:{depart:{x:0,z:230,cap:q},arrivee:{x:45,z:-190,rayon:14},vent:{angle:mv,force:.9},houle:.3,courants:[{x:-115,z:0,longueur:440,largeur:34,angle:q,force:2.6,courbure:-.25}],hautsFonds:[{x:10,z:110,rayon:34},{x:-15,z:20,rayon:38},{x:20,z:-70,rayon:36}],risees:[{x:105,z:-260,rayon:38,vx:0,vz:10,periode:90,bonus:.25},{x:100,z:-430,rayon:38,vx:0,vz:10,periode:90,bonus:.25},{x:95,z:-600,rayon:38,vx:0,vz:10,periode:90,bonus:.25}],iles:[{x:75,z:40,rayon:20,palmiers:3},{x:-70,z:-60,rayon:18,palmiers:2},{x:175,z:-60,rayon:40,palmiers:5},{x:-190,z:20,rayon:40,palmiers:5},{x:-60,z:150,rayon:16,palmiers:2}],rochers:[{x:40,z:-140,rayon:3.5},{x:-40,z:70,rayon:3.5},{x:100,z:140,rayon:3.5}]}},Hv={id:`galion`,nom:`Le galion`,description:`Voici le galion ! Il est long à lancer et long à tourner, mais vent arrière, rien ne l’arrête. Prends tes virages bien larges !`,etoiles:{deux:54.5,trois:49.9},bateau:`galion`,chapitre:3,parcours:{depart:{x:0,z:460,cap:q},arrivee:{x:0,z:-460,rayon:16},vent:{angle:q,force:.8},houle:.3,courants:[{x:150,z:0,longueur:500,largeur:40,angle:q,force:3,courbure:.29}],iles:[{x:-40,z:260,rayon:60,palmiers:7},{x:70,z:20,rayon:70,palmiers:8},{x:-50,z:-230,rayon:60,palmiers:7},{x:-38,z:88,rayon:32,palmiers:4},{x:-215,z:0,rayon:50,palmiers:6},{x:220,z:-260,rayon:46,palmiers:5},{x:220,z:260,rayon:40,palmiers:5}],rochers:[{x:60,z:300,rayon:4},{x:40,z:-330,rayon:4},{x:-140,z:150,rayon:4}]}},Uv={id:`raz`,nom:`Le raz`,description:`Des courants terribles barrent la mer. Un petit bateau serait emporté ; le galion, lui, les traverse en dérivant à peine.`,etoiles:{deux:53,trois:48.5},bateau:`galion`,chapitre:3,parcours:{depart:{x:0,z:440,cap:q},arrivee:{x:0,z:-440,rayon:16},vent:{angle:q,force:.7,variation:{amplitude:.5,periode:30}},houle:.4,courants:[{x:0,z:230,longueur:300,largeur:70,angle:pv,force:10,courbure:-.48},{x:0,z:0,longueur:300,largeur:70,angle:hv,force:10},{x:0,z:-230,longueur:300,largeur:70,angle:pv,force:10,courbure:.48},{x:185,z:0,longueur:640,largeur:40,angle:q,force:9,courbure:-.22},{x:-185,z:0,longueur:640,largeur:40,angle:q,force:9,courbure:.23}],iles:[{x:-12,z:115,rayon:50,palmiers:5},{x:16,z:-115,rayon:50,palmiers:5},{x:30,z:232,rayon:7,palmiers:0},{x:-30,z:2,rayon:7,palmiers:0},{x:30,z:-228,rayon:7,palmiers:0},{x:70,z:330,rayon:26,palmiers:3},{x:-70,z:-330,rayon:26,palmiers:3},{x:-255,z:0,rayon:46,palmiers:6},{x:255,z:0,rayon:46,palmiers:6}],rochers:[{x:95,z:232,rayon:4.5},{x:-95,z:2,rayon:4.5},{x:95,z:-228,rayon:4.5},{x:120,z:240,rayon:4.5},{x:-120,z:-6,rayon:4.5},{x:120,z:-236,rayon:4.5}]}},Wv={id:`chenal`,nom:`Le chenal`,description:`Le galion est trop lourd pour les bancs de sable : il s’y échoue ! Le chenal du milieu serpente ; celui du bord est plus long, mais plus large.`,etoiles:{deux:54,trois:49.6},bateau:`galion`,chapitre:3,parcours:{depart:{x:0,z:440,cap:q},arrivee:{x:0,z:-440,rayon:16},vent:{angle:q,force:.8},houle:.3,courants:[{x:-150,z:0,longueur:560,largeur:40,angle:q,force:2.5,courbure:.26}],hautsFonds:[...[300,207,114,21,-72,-165,-258].map((e,t)=>({x:t%2?42:-42,z:e,rayon:50})),{x:175,z:150,rayon:40},{x:180,z:-80,rayon:40}],iles:[{x:-255,z:150,rayon:50,palmiers:6},{x:-255,z:-180,rayon:50,palmiers:6},{x:290,z:30,rayon:50,palmiers:6}],rochers:[{x:10,z:330,rayon:4},{x:0,z:-340,rayon:4}]}},Gv={id:`chaine`,nom:`La chaîne du port`,description:`Les chaînes du port montent et descendent. Arrive au bon moment, car le galion ne s’arrête pas d’un coup ! Sinon, fais le tour.`,etoiles:{deux:52,trois:47.6},bateau:`galion`,chapitre:3,parcours:{depart:{x:0,z:440,cap:-.15},arrivee:{x:0,z:-440,rayon:16},vent:{angle:q,force:.8},houle:.3,courants:[{x:185,z:0,longueur:500,largeur:40,angle:q,force:4,courbure:.29}],portes:[{x:0,z:150,longueur:40,angle:hv,cycle:{periode:16,ouverte:7,phase:15}},{x:0,z:-170,longueur:40,angle:hv,cycle:{periode:16,ouverte:7,phase:0}}],iles:[...ov(150,-230,140,[{x:0,largeur:40},{x:-118,largeur:40}]),...ov(-170,-230,140,[{x:0,largeur:40},{x:-118,largeur:40}]),{x:300,z:0,rayon:60,palmiers:6},{x:90,z:0,rayon:30,palmiers:4},{x:-100,z:20,rayon:26,palmiers:3}],rochers:[{x:40,z:320,rayon:4},{x:-40,z:-320,rayon:4}]}},Kv={id:`traversee`,nom:`La grande traversée`,description:`Tout ce que le galion a appris : le vent arrière, le raz, le chenal et les chaînes. En route pour le grand large !`,etoiles:{deux:56,trois:51.5},bateau:`galion`,chapitre:3,parcours:{depart:{x:0,z:470,cap:q},arrivee:{x:-50,z:-508,rayon:16},ambiance:`gris`,vent:{angle:q,force:.9,variation:{amplitude:.45,periode:28}},houle:.5,courants:[{x:0,z:250,longueur:460,largeur:56,angle:hv,force:7.5,courbure:.31},{x:125,z:-110,longueur:360,largeur:36,angle:q,force:6}],hautsFonds:[{x:-70,z:60,rayon:50},{x:75,z:-20,rayon:50},{x:-60,z:-110,rayon:46}],portes:[{x:10,z:-260,longueur:40,angle:hv,cycle:{periode:14,ouverte:7,phase:5.8}}],iles:[{x:-70,z:370,rayon:30,palmiers:4},...ov(-260,-230,230,[{x:10,largeur:40},{x:150,largeur:34}]),{x:-230,z:60,rayon:46,palmiers:5},{x:250,z:-40,rayon:46,palmiers:5}],rochers:[{x:-100,z:262,rayon:4.5},{x:-125,z:245,rayon:4.5},{x:150,z:150,rayon:4},{x:-10,z:-380,rayon:4}]}};function qv(e,t,n,r){let i=[];for(let a of[-1,1])for(let o=t+a*(n/2+r);Math.abs(o)<200;o+=a*r*1.1)i.push({x:o,z:e+6*Math.sin(o*.045),rayon:r});return i}var Jv={id:`dunes`,nom:`Les dunes`,description:`Des dunes de sable sous l’eau barrent la mer, chacune avec un seul passage profond. Tu files tout droit sur le sable, ou tu zigzagues d’un passage à l’autre ?`,etoiles:{deux:53,trois:48.6},bateau:`eclaireur`,chapitre:2,bonus:`bancs`,parcours:{depart:{x:0,z:340,cap:q},arrivee:{x:-45,z:-340,rayon:14},vent:{angle:pv,force:.8,variation:{amplitude:.5,periode:26}},houle:.3,courants:[{x:110,z:0,longueur:560,largeur:34,angle:q,force:5.7,courbure:-.26}],hautsFonds:[...qv(230,42,30,34),...qv(115,-42,30,34),...qv(0,42,30,34),...qv(-115,-42,30,34),...qv(-230,42,30,34)],iles:[{x:6,z:115,rayon:7,palmiers:1},{x:-6,z:-115,rayon:7,palmiers:1},{x:205,z:120,rayon:36,palmiers:4},{x:210,z:-180,rayon:36,palmiers:4},{x:-215,z:40,rayon:44,palmiers:5}],rochers:[{x:95,z:300,rayon:3.5},{x:-90,z:-300,rayon:3.5}]}},Yv={id:`bouees-brume`,nom:`Les bouées dans la brume`,description:`Un slalom de bouées… dans la brume ! Pendant le survol, retiens où elles sont. Le courant du milieu t’aide, si tu le trouves.`,etoiles:{deux:49.5,trois:45.4},bateau:`eclaireur`,chapitre:2,bonus:`brume`,parcours:{depart:{x:0,z:300,cap:q},arrivee:{x:0,z:-300,rayon:14},ambiance:`brume`,vent:{angle:hv,force:.8},houle:.3,courants:[{x:0,z:0,longueur:300,largeur:30,angle:q,force:2.6}],bouees:[{x:-50,z:200,rayon:9},{x:50,z:70,rayon:9},{x:-50,z:-60,rayon:9},{x:50,z:-190,rayon:9}],iles:[{x:5,z:135,rayon:11,palmiers:1},{x:-5,z:5,rayon:11,palmiers:1},{x:5,z:-125,rayon:11,palmiers:1},{x:-150,z:120,rayon:40,palmiers:5},{x:150,z:-40,rayon:40,palmiers:5},{x:-140,z:-220,rayon:34,palmiers:4}],rochers:[{x:-80,z:205,rayon:3.5},{x:80,z:75,rayon:3.5},{x:-80,z:-55,rayon:3.5},{x:80,z:-185,rayon:3.5}]}},Xv={id:`vent-arriere`,nom:`Vent arrière`,description:`Grand vent dans le dos : le galion vole ! Entre les îles, prends tes virages tôt et bien larges pour garder toute ta vitesse.`,etoiles:{deux:59.5,trois:54.6},bateau:`galion`,chapitre:3,bonus:`galion`,parcours:{depart:{x:0,z:520,cap:q},arrivee:{x:0,z:-520,rayon:16},vent:{angle:q,force:1,variation:{amplitude:.35,periode:30}},houle:.3,courants:[{x:-170,z:0,longueur:640,largeur:44,angle:q,force:3,courbure:-.22}],iles:[{x:60,z:300,rayon:70,palmiers:8},{x:-55,z:40,rayon:72,palmiers:8},{x:75,z:-230,rayon:66,palmiers:7},{x:18,z:-95,rayon:30,palmiers:3},{x:260,z:60,rayon:50,palmiers:6},{x:-260,z:-260,rayon:46,palmiers:5}],rochers:[{x:-60,z:420,rayon:4},{x:150,z:140,rayon:4},{x:-40,z:-380,rayon:4}]}},Zv={id:`banc-raz`,nom:`Le banc du raz`,description:`Deux raz traversent la mer, et sous le courant, des bancs de sable attendent les galions trop pressés. Vise en amont… ou fais le grand tour par le bord.`,etoiles:{deux:55.5,trois:51},bateau:`galion`,chapitre:3,bonus:`chenal`,parcours:{depart:{x:0,z:440,cap:q},arrivee:{x:0,z:-440,rayon:16},vent:{angle:q,force:.8},houle:.3,courants:[{x:0,z:160,longueur:330,largeur:110,angle:pv,force:12,courbure:.44},{x:0,z:-170,longueur:330,largeur:110,angle:hv,force:12,courbure:.44},{x:-205,z:0,longueur:760,largeur:40,angle:q,force:6,courbure:.19}],hautsFonds:[{x:75,z:110,rayon:34},{x:95,z:165,rayon:30},{x:-75,z:-220,rayon:34},{x:-95,z:-165,rayon:30}],iles:[{x:40,z:0,rayon:40,palmiers:5},{x:-30,z:300,rayon:26,palmiers:3},{x:30,z:-320,rayon:26,palmiers:3},{x:260,z:0,rayon:60,palmiers:6},{x:-290,z:120,rayon:50,palmiers:6}],rochers:[{x:150,z:160,rayon:4.5},{x:-150,z:-170,rayon:4.5}]}};function Qv(e,t,n){return t.map(t=>({x:t,z:e,rayon:n}))}var $v={id:`equipage`,nom:`Le premier équipage`,description:`L’éclaireur part d’abord, tout seul. Sur les bancs de sable, ses deux leviers ouvrent les deux chaînes du galion. Ensuite, le galion part à côté de lui. Le temps de l’équipage, c’est celui du dernier arrivé.`,etoiles:{deux:51.5,trois:47},chapitre:4,equipage:!0,parcours:{depart:{x:0,z:330,cap:.12},arrivee:{x:0,z:-330,rayon:16},vent:{angle:pv,force:.9},houle:.3,courants:[{x:225,z:120,longueur:420,largeur:50,angle:q,force:5,courbure:.34}],hautsFonds:[{x:-40,z:190,rayon:22},...Qv(100,[-110,-55,0,120,165],40),{x:-85,z:-45,rayon:20},...Qv(-150,[-95,-40],40),{x:55,z:-150,rayon:14}],portes:[{x:60,z:100,longueur:46,angle:hv},{x:20,z:-150,longueur:46,angle:hv}],leviers:[{x:-40,z:190,rayon:6,porte:0,duree:12},{x:-85,z:-45,rayon:6,porte:1,duree:14}],iles:[{x:-100,z:100,rayon:10,palmiers:1},{x:160,z:100,rayon:9,palmiers:1},{x:-330,z:250,rayon:40,palmiers:5},{x:-360,z:-120,rayon:46,palmiers:5},{x:380,z:-150,rayon:44,palmiers:4},{x:-210,z:-250,rayon:22,palmiers:3},{x:200,z:-260,rayon:20,palmiers:2}],rochers:[{x:70,z:250,rayon:4},{x:-20,z:20,rayon:4.5},{x:45,z:-70,rayon:4}]}};function ey(e,t,n,r=18){return{banc:{x:e,z:t,rayon:r},cloche:{x:e,z:t,rayon:6,duree:n}}}var ty=ey(-25,150,14),ny={id:`cloche-fort`,nom:`La cloche du fort`,description:`Le fort bombarde le chenal du milieu. Sur son banc de sable, la cloche fait taire les canons un moment : l’éclaireur doit la sonner pour que le galion passe. Sinon, il reste le grand détour.`,etoiles:{deux:51,trois:46.8},chapitre:4,equipage:!0,parcours:{depart:{x:0,z:320,cap:q},arrivee:{x:0,z:-320,rayon:16},vent:{angle:pv,force:.9},houle:.3,courants:[{x:-105,z:0,longueur:520,largeur:40,angle:q,force:6,courbure:.28}],hautsFonds:[ty.banc],leviers:[ty.cloche],dangers:fy([[48,45],[72,22],[48,0],[72,-22],[48,-45]],4,1.8,.8,11).map(e=>({...e,levier:0})),iles:[...ov(0,-280,280,[{x:60,largeur:48},{x:-105,largeur:60}]),...dv(28,70,-70,12),...dv(92,70,-70,12),{x:160,z:40,rayon:30,palmiers:0,fort:!0},{x:250,z:200,rayon:40,palmiers:5},{x:-300,z:-200,rayon:44,palmiers:5}],rochers:[{x:40,z:230,rayon:4},{x:-110,z:-150,rayon:4.5},{x:120,z:-220,rayon:4}]}},ry=ey(-55,190,20),iy={id:`kraken-endormi`,nom:`Le kraken endormi`,description:`Le kraken garde le passage tout droit. Quand l’éclaireur sonne la cloche, le kraken s’endort un moment… et le galion peut filer entre ses tentacules. Ou alors, le galion fait le tour par l’est.`,etoiles:{deux:49.5,trois:45.5},chapitre:4,equipage:!0,parcours:{depart:{x:0,z:330,cap:-.12},arrivee:{x:0,z:-330,rayon:16},vent:{angle:hv,force:.85},houle:.3,courants:[{x:110,z:0,longueur:520,largeur:40,angle:q,force:7}],hautsFonds:[ry.banc],leviers:[ry.cloche],dangers:dy(4242,{x0:-27,x1:27,z0:-110,z1:110},3,4,4.5,2.8).map(e=>({...e,levier:0})),iles:[...ov(0,-290,300,[{x:-68,largeur:34},{x:0,largeur:80},{x:68,largeur:34}]),...dv(-40,130,-130,13),...dv(40,130,-130,13),{x:-230,z:160,rayon:44,palmiers:5},{x:260,z:-230,rayon:40,palmiers:4}],rochers:[{x:60,z:250,rayon:4},{x:-70,z:-250,rayon:4.5}]}},ay={id:`bon-moment`,nom:`Le bon moment`,description:`Cette chaîne ne reste ouverte que 16 secondes ! L’éclaireur va plus vite que le galion : s’il touche le levier trop tôt, la chaîne se referme avant que le galion arrive. Fais d’abord un petit détour !`,etoiles:{deux:49.5,trois:45.5},chapitre:4,equipage:!0,parcours:{depart:{x:0,z:320,cap:q},arrivee:{x:0,z:-320,rayon:16},vent:{angle:pv,force:.9},houle:.3,courants:[{x:-95,z:0,longueur:560,largeur:40,angle:q,force:8,courbure:-.2}],hautsFonds:[{x:40,z:170,rayon:16},{x:-50,z:-60,rayon:26},{x:52,z:-60,rayon:24}],portes:[{x:0,z:-60,longueur:62,angle:hv}],leviers:[{x:40,z:170,rayon:6,porte:0,duree:16}],iles:[{x:100,z:205,rayon:18,palmiers:2},{x:-52,z:-60,rayon:9,palmiers:1},{x:52,z:-60,rayon:9,palmiers:1},{x:300,z:200,rayon:40,palmiers:5},{x:-330,z:-220,rayon:44,palmiers:5},{x:330,z:-200,rayon:36,palmiers:4}],rochers:[{x:-60,z:220,rayon:4},{x:30,z:-220,rayon:4.5}]}},oy=ey(15,40,14),sy={id:`armada`,nom:`L’armada`,description:`La grande sortie de l’équipage ! Un levier pour la chaîne de la barre de sable, puis la cloche qui fait taire le fort. L’éclaireur a du travail : à lui de tout ouvrir au bon moment.`,etoiles:{deux:52,trois:47.8},chapitre:4,equipage:!0,parcours:{depart:{x:0,z:330,cap:q},arrivee:{x:0,z:-320,rayon:16},vent:{angle:pv,force:1},houle:.35,courants:[{x:160,z:-20,longueur:300,largeur:44,angle:q,force:5.5}],hautsFonds:[{x:-50,z:270,rayon:18},...Qv(200,[-200,-145,-90,-35,85,140,195],40),oy.banc],portes:[{x:25,z:200,longueur:46,angle:hv}],leviers:[{x:-50,z:270,rayon:6,porte:0,duree:12},oy.cloche],dangers:fy([[-52,-40],[-28,-60],[-52,-80],[-28,-100],[-52,-120]],4,1.8,.8,11).map(e=>({...e,levier:1})),iles:[...ov(-80,-300,300,[{x:-40,largeur:48},{x:110,largeur:60}]),...dv(-72,-20,-140,12),...dv(-8,-20,-140,12),{x:-150,z:-40,rayon:30,palmiers:0,fort:!0},{x:-330,z:80,rayon:44,palmiers:5},{x:230,z:-240,rayon:30,palmiers:3}],rochers:[{x:50,z:300,rayon:4},{x:-100,z:100,rayon:4.5},{x:110,z:60,rayon:4},{x:-60,z:-240,rayon:4.5}]}};function cy(e,t,n,r){return t.map(t=>({x:t,z:e,rayon:n,emerge:r}))}function ly(e,t,n,r,i,a,o=3){return Array.from({length:a},(a,s)=>{let c=t+r*(o+s*i);return{x:e,z:c,rayon:22,vx:0,vz:-r,periode:(c-n)/r,bonus:.3,sorte:`dauphins`}})}function uy(e,t,n,r,i=6){return e.map(([e,a],o)=>({x:e,z:a,rayon:i,periode:t,duree:n,phase:o*r}))}function dy(e,t,n,r,i,a,o=7){let s=e,c=()=>(s=s*16807%0x7fffffff)/0x7fffffff,l=[],u=(t.x1-t.x0)/n,d=(t.z1-t.z0)/r;for(let e=0;e<r;e++)for(let r=0;r<n;r++){let n=Math.round(t.x0+(r+.15+.7*c())*u),s=Math.round(t.z0+(e+.15+.7*c())*d);l.push({x:n,z:s,rayon:o,periode:i,duree:a,phase:Math.round(c()*i*10)/10})}return l}function fy(e,t,n,r,i=9){return e.map(([e,a],o)=>({x:e,z:a,rayon:i,periode:t,duree:n,phase:o*r,sorte:`boulet`,eclabousse:!0,sauts:py(e*31+a*17+o)}))}function py(e){let t=Math.abs(Math.round(e))%0x7ffffffe+1,n=()=>(t=t*16807%0x7fffffff)/0x7fffffff;return Array.from({length:7},()=>({dx:Math.round((n()-.5)*20),dz:Math.round((n()-.5)*18)}))}var my={id:`maree`,nom:`La marée`,description:`Regarde la jauge de la marée ! Quand la mer descend, les bancs de sable sortent de l’eau et bloquent le passage. Passe avant… ou fais le tour par les chenaux profonds.`,etoiles:{deux:52.5,trois:48},bateau:`eclaireur`,chapitre:5,parcours:{depart:{x:0,z:300,cap:q},arrivee:{x:40,z:-300,rayon:14},vent:{angle:1.75,force:.8},houle:.3,maree:{periode:40,phase:-.69},courants:[{x:150,z:0,longueur:600,largeur:40,angle:q,force:4.5,courbure:.24}],hautsFonds:[...cy(110,[-150,-105,-15,30,75,110],28,-.2),...cy(-90,[-120,-80,-40,0,40,80,110],26,-.6)],iles:[{x:-230,z:20,rayon:50,palmiers:5},{x:240,z:-40,rayon:50,palmiers:5},{x:-60,z:10,rayon:16,palmiers:2},{x:60,z:-200,rayon:18,palmiers:2}],rochers:[{x:40,z:230,rayon:3.5},{x:-30,z:-170,rayon:3.5},{x:150,z:200,rayon:4}]}},hy={id:`icebergs`,nom:`Les icebergs`,description:`Des icebergs dérivent dans le détroit, d’une rive à l’autre. Le galion tourne lentement : prévois ton passage ! Le courant de l’ouest est plus long, mais tranquille.`,etoiles:{deux:50,trois:45.7},bateau:`galion`,chapitre:5,parcours:{depart:{x:0,z:410,cap:.15},arrivee:{x:0,z:-410,rayon:16},vent:{angle:q,force:1},houle:.35,courants:[{x:-135,z:0,longueur:560,largeur:40,angle:q,force:4,courbure:-.26},{x:170,z:0,longueur:500,largeur:40,angle:q,force:4,courbure:.26}],mobiles:[{x:0,z:45,rayon:10,ax:32,az:0,periode:13,phase:0},{x:0,z:0,rayon:11,ax:32,az:0,periode:16,phase:2},{x:0,z:-45,rayon:10,ax:32,az:0,periode:11,phase:4},{x:70,z:210,rayon:8,ax:20,az:10,periode:30,phase:1,cercle:!0},{x:-50,z:-200,rayon:9,ax:26,az:0,periode:22,phase:3}],iles:[{x:-85,z:0,rayon:40,palmiers:6},{x:110,z:0,rayon:45,palmiers:6},{x:250,z:200,rayon:40,palmiers:4},{x:-260,z:-230,rayon:40,palmiers:4}],rochers:[{x:-40,z:150,rayon:4},{x:50,z:-150,rayon:4},{x:30,z:300,rayon:4.5},{x:-30,z:-310,rayon:4.5}]}},gy={id:`maelstrom`,nom:`Le maelström`,description:`Un tourbillon géant ! Au milieu, il t’attrape et te freine. Sur son bord ouest, l’eau t’emporte vers le nord : fais un grand arc pour être catapulté. Ou fais le grand tour par le courant de l’est.`,etoiles:{deux:52.5,trois:48.2},bateau:`eclaireur`,chapitre:5,parcours:{depart:{x:0,z:360,cap:q},arrivee:{x:0,z:-360,rayon:14},vent:{angle:pv,force:.8},houle:.3,tourbillons:[{x:0,z:0,rayon:90,force:10,sens:1,catapulte:.4}],courants:[{x:118,z:0,longueur:560,largeur:46,angle:q,force:8.2,courbure:.26}],iles:[{x:-150,z:10,rayon:40,palmiers:4},{x:-250,z:200,rayon:46,palmiers:5},{x:250,z:-180,rayon:46,palmiers:5},{x:60,z:170,rayon:16,palmiers:2},{x:-50,z:260,rayon:18,palmiers:2},{x:40,z:-250,rayon:18,palmiers:2}],rochers:[{x:-40,z:-170,rayon:4},{x:100,z:-140,rayon:4}]}},_y={id:`dauphins`,nom:`Les dauphins`,description:`Des bancs de dauphins filent vers le nord par le chenal de l’ouest. Glisse-toi dans leur sillage : tu iras beaucoup plus vite ! Le chenal de l’est a son courant.`,etoiles:{deux:48.5,trois:44.4},bateau:`galion`,chapitre:5,parcours:{depart:{x:0,z:420,cap:q},arrivee:{x:0,z:-420,rayon:16},vent:{angle:-.4,force:.85},houle:.35,courants:[{x:75,z:0,longueur:480,largeur:36,angle:q,force:4,courbure:.3}],risees:ly(-75,420,-330,31,4,10,1),iles:[...dv(0,190,-190,20),{x:-190,z:0,rayon:50,palmiers:5},{x:190,z:20,rayon:50,palmiers:5}],rochers:[{x:-120,z:220,rayon:4},{x:120,z:-230,rayon:4},{x:40,z:330,rayon:4},{x:-40,z:-330,rayon:4}]}},vy={id:`kraken`,nom:`Le kraken`,description:`Le kraken dort dans la passe du milieu. Quand l’eau fait des bulles, un tentacule va sortir ! Faufile-toi entre eux, ou fais le grand tour.`,etoiles:{deux:50,trois:45.9},bateau:`eclaireur`,chapitre:5,parcours:{depart:{x:0,z:360,cap:q},arrivee:{x:46,z:-396,rayon:14},vent:{angle:-1.75,force:.8},houle:.3,courants:[{x:-120,z:0,longueur:560,largeur:36,angle:q,force:5.5}],dangers:dy(1789,{x0:-24,x1:24,z0:-100,z1:100},3,3,6,2.4),iles:[...ov(0,-220,220,[{x:0,largeur:50},{x:-120,largeur:40}]),...dv(-45,110,-110,14),...dv(45,110,-110,14)],rochers:[{x:60,z:200,rayon:4},{x:-70,z:-200,rayon:4},{x:-40,z:290,rayon:4},{x:50,z:-290,rayon:4}]}},yy={id:`fort`,nom:`Les canons du fort`,description:`Le fort tire sur la passe de l’est ! Une ombre montre où tombe chaque boulet : passe juste après la gerbe. À l’ouest, pas de canons, mais un long détour.`,etoiles:{deux:50.5,trois:46.4},bateau:`galion`,chapitre:5,parcours:{depart:{x:0,z:430,cap:q},arrivee:{x:0,z:-430,rayon:16},vent:{angle:.3,force:.9},houle:.35,courants:[{x:-100,z:0,longueur:420,largeur:40,angle:q,force:2.5}],dangers:fy([[62,90],[78,45],[62,0],[78,-45],[62,-90]],5,1.3,2.75,10),iles:[{x:0,z:0,rayon:50,palmiers:5},{x:125,z:0,rayon:34,palmiers:0,fort:!0},{x:230,z:150,rayon:46,palmiers:5},{x:-240,z:-200,rayon:46,palmiers:5}],rochers:[{x:100,z:160,rayon:4},{x:-100,z:-160,rayon:4},{x:30,z:320,rayon:4.5},{x:-20,z:-330,rayon:4.5}]}},by={id:`banquise`,nom:`La banquise`,description:`Un champ d’icebergs, sous un ciel gris. Certains vont et viennent, d’autres tournent en rond. L’éclaireur est vif : trouve ton chemin !`,etoiles:{deux:49.5,trois:45.1},bateau:`eclaireur`,chapitre:5,parcours:{depart:{x:0,z:370,cap:-.15},arrivee:{x:0,z:-370,rayon:14},ambiance:`gris`,vent:{angle:1.75,force:.85},houle:.35,courants:[{x:120,z:0,longueur:500,largeur:40,angle:q,force:3,courbure:-.29}],mobiles:[{x:-20,z:170,rayon:9,ax:30,az:0,periode:12,phase:0},{x:30,z:110,rayon:8,ax:18,az:18,periode:15,phase:1,cercle:!0},{x:-30,z:50,rayon:10,ax:34,az:0,periode:14,phase:2.5},{x:20,z:-10,rayon:8,ax:20,az:20,periode:13,phase:.5,cercle:!0},{x:-10,z:-70,rayon:10,ax:36,az:0,periode:11,phase:4},{x:30,z:-130,rayon:9,ax:22,az:14,periode:16,phase:2,cercle:!0},{x:-40,z:-190,rayon:8,ax:26,az:0,periode:12,phase:1.5},{x:120,z:60,rayon:9,ax:0,az:40,periode:20,phase:0},{x:125,z:-120,rayon:9,ax:0,az:40,periode:18,phase:3}],iles:[{x:-140,z:60,rayon:50,palmiers:3},{x:-130,z:-170,rayon:40,palmiers:3},{x:230,z:0,rayon:50,palmiers:4}],rochers:[{x:70,z:230,rayon:4},{x:70,z:-240,rayon:4},{x:-40,z:290,rayon:4},{x:30,z:-300,rayon:4}]}},xy={id:`antre`,nom:`L’antre du kraken`,description:`Le kraken vit au bord d’un tourbillon. Le galion est lourd : le tourbillon le pousse moins. Mais attention aux tentacules qui sortent tout autour !`,etoiles:{deux:48.5,trois:44.2},bateau:`galion`,chapitre:5,parcours:{depart:{x:0,z:430,cap:-.15},arrivee:{x:0,z:-430,rayon:16},ambiance:`gris`,vent:{angle:-.35,force:.9},houle:.4,tourbillons:[{x:0,z:-10,rayon:80,force:9,sens:-1,catapulte:.4}],courants:[{x:-170,z:0,longueur:460,largeur:40,angle:q,force:3.5,courbure:.31}],dangers:uy([[80,40],[92,0],[80,-45],[-80,40],[-92,0],[-80,-45]],7,3,1.15,7),iles:[{x:190,z:0,rayon:60,palmiers:6},{x:-270,z:150,rayon:46,palmiers:4},{x:-260,z:-180,rayon:40,palmiers:4}],rochers:[{x:40,z:180,rayon:4.5},{x:-40,z:-190,rayon:4.5},{x:-30,z:320,rayon:4.5},{x:40,z:-320,rayon:4.5}]}},Sy={id:`grandes-marees`,nom:`Les grandes marées`,description:`Le fort garde la baie, et la mer monte et descend très vite. Les bancs du milieu ne s’ouvrent qu’à marée haute ; près du fort, les boulets tombent. À toi de choisir !`,etoiles:{deux:52.5,trois:48},bateau:`eclaireur`,chapitre:5,parcours:{depart:{x:0,z:300,cap:q},arrivee:{x:-40,z:-300,rayon:14},vent:{angle:-1.75,force:.85},houle:.35,maree:{periode:30,phase:3.66},courants:[{x:-125,z:0,longueur:460,largeur:36,angle:q,force:7,courbure:-.31}],hautsFonds:[...cy(60,[-100,-60,-20,20],26,-.3),...cy(-60,[-100,-60,-20,20],26,.1)],dangers:fy([[75,60],[85,0],[75,-60]],4.5,1.3,1.5),iles:[{x:170,z:0,rayon:34,palmiers:0,fort:!0},{x:-230,z:0,rayon:40,palmiers:4},{x:220,z:230,rayon:40,palmiers:4},{x:-40,z:180,rayon:16,palmiers:2},{x:30,z:-190,rayon:16,palmiers:2}],rochers:[{x:110,z:150,rayon:4},{x:-120,z:-150,rayon:4}]}},Cy={id:`haute-mer`,nom:`La haute mer`,description:`La grande finale ! Tempête, vent qui tourne, icebergs, tourbillon, kraken et canons. Les dauphins connaissent un passage… Montre tout ce que tu as appris !`,etoiles:{deux:56.5,trois:51.6},bateau:`galion`,chapitre:5,parcours:{depart:{x:0,z:500,cap:q},arrivee:{x:50,z:-536,rayon:16},ambiance:`tempete`,vent:{angle:q,force:.9,variation:{amplitude:.5,periode:30}},houle:.7,courants:[{x:140,z:100,longueur:480,largeur:40,angle:q,force:6,courbure:-.3}],risees:ly(-35,500,-170,31,4,12,1),mobiles:[{x:35,z:230,rayon:10,ax:32,az:0,periode:14,phase:0},{x:40,z:180,rayon:9,ax:30,az:0,periode:12,phase:3}],tourbillons:[{x:10,z:-60,rayon:70,force:9,sens:1,catapulte:.4}],dangers:[...uy([[-75,-20],[-85,-70],[-75,-120]],6.5,2.6,1.4),...fy([[60,-230],[80,-270],[60,-310]],4.5,1.3,1.3)],iles:[{x:150,z:-270,rayon:30,palmiers:0,fort:!0},{x:-170,z:120,rayon:50,palmiers:5},{x:220,z:-60,rayon:46,palmiers:4},{x:-200,z:-250,rayon:50,palmiers:5},{x:-20,z:-260,rayon:26,palmiers:3}],rochers:[{x:60,z:330,rayon:4},{x:-50,z:300,rayon:4},{x:90,z:60,rayon:4.5}]}},wy={id:`lagune`,nom:`La lagune`,description:`Une lagune peu profonde, des rafales de vent et la marée qui monte : file sur les bancs tant qu’il y a de l’eau !`,etoiles:{deux:53.5,trois:49},bateau:`eclaireur`,chapitre:5,bonus:`maree`,parcours:{depart:{x:0,z:300,cap:q},arrivee:{x:0,z:-300,rayon:14},vent:{angle:1.75,force:.85},houle:.3,maree:{periode:36,phase:Math.PI},courants:[{x:-150,z:0,longueur:500,largeur:36,angle:q,force:7,courbure:-.29}],hautsFonds:[{x:0,z:150,rayon:45,emerge:-.8},{x:10,z:40,rayon:50,emerge:.2},{x:-10,z:-80,rayon:48,emerge:.5},{x:15,z:-190,rayon:40,emerge:-.2}],risees:[{x:190,z:120,rayon:36,vx:-12,vz:0,periode:40,bonus:.25},{x:220,z:-40,rayon:36,vx:-12,vz:0,periode:40,bonus:.25},{x:250,z:-180,rayon:36,vx:-12,vz:0,periode:40,bonus:.25}],iles:[{x:110,z:60,rayon:34,palmiers:5},{x:-110,z:-50,rayon:30,palmiers:4},{x:120,z:-160,rayon:26,palmiers:3},{x:-240,z:200,rayon:44,palmiers:5}],rochers:[{x:-60,z:230,rayon:3.5},{x:70,z:-250,rayon:3.5}]}},Ty={id:`glacons`,nom:`Les glaçons`,description:`Vent dans le dos et petits icebergs qui dansent : un slalom glacé pour le galion. Laisse-le filer !`,etoiles:{deux:49.5,trois:45.2},bateau:`galion`,chapitre:5,bonus:`icebergs`,parcours:{depart:{x:0,z:420,cap:-.08},arrivee:{x:0,z:-420,rayon:16},vent:{angle:q,force:.95},houle:.3,courants:[{x:120,z:0,longueur:600,largeur:36,angle:mv,force:2.5,courbure:-.24}],mobiles:[{x:-12,z:220,rayon:4.2,ax:13,az:0,periode:9,phase:0},{x:16,z:130,rayon:4.2,ax:13,az:0,periode:10,phase:2},{x:-12,z:40,rayon:4.2,ax:13,az:0,periode:8,phase:1},{x:16,z:-50,rayon:4.2,ax:13,az:0,periode:11,phase:3},{x:-12,z:-140,rayon:4.2,ax:13,az:0,periode:9,phase:.5},{x:16,z:-230,rayon:4.2,ax:13,az:0,periode:10,phase:2.5}],iles:[...dv(-52,250,-250,14),...dv(58,250,-250,14),{x:-150,z:0,rayon:50,palmiers:5},{x:230,z:0,rayon:50,palmiers:5}],rochers:[{x:0,z:277,rayon:6},{x:60,z:280,rayon:4},{x:-60,z:-290,rayon:4}]}},Ey={id:`fronde`,nom:`La fronde`,description:`Deux tourbillons, l’un après l’autre, qui tournent en sens contraire. Fais un grand arc du bon côté de chacun et tu seras catapulté !`,etoiles:{deux:53,trois:48.4},bateau:`eclaireur`,chapitre:5,bonus:`maelstrom`,parcours:{depart:{x:0,z:380,cap:.15},arrivee:{x:0,z:-380,rayon:14},vent:{angle:pv,force:.8},houle:.3,tourbillons:[{x:10,z:120,rayon:75,force:10,sens:1,catapulte:.4},{x:-10,z:-120,rayon:75,force:10,sens:-1,catapulte:.4}],courants:[{x:150,z:0,longueur:520,largeur:36,angle:q,force:13,courbure:-.28}],iles:[{x:-150,z:120,rayon:40,palmiers:4},{x:-240,z:-150,rayon:46,palmiers:5},{x:240,z:200,rayon:46,palmiers:5}],rochers:[{x:70,z:0,rayon:4},{x:-70,z:0,rayon:4}]}},Dy={id:`epaves`,nom:`Le cimetière des épaves`,description:`Dans la brume, des rochers partout… et le kraken n’est pas loin. Va doucement, regarde les bulles !`,etoiles:{deux:52.5,trois:48},bateau:`eclaireur`,chapitre:5,bonus:`kraken`,parcours:{depart:{x:0,z:330,cap:q},arrivee:{x:-46,z:-366,rayon:14},ambiance:`brume`,vent:{angle:1.75,force:.8},houle:.3,courants:[{x:110,z:0,longueur:460,largeur:34,angle:q,force:4,courbure:.31}],dangers:[...uy([[-30,120],[10,100],[-10,60]],7,2.6,2),...uy([[20,-40],[-15,-70],[15,-110]],6,2.4,1.8)],iles:[{x:-110,z:50,rayon:40,palmiers:3},{x:200,z:140,rayon:40,palmiers:3},{x:-200,z:-170,rayon:46,palmiers:4}],rochers:[{x:30,z:200,rayon:5},{x:-40,z:180,rayon:4.5},{x:50,z:140,rayon:4.5},{x:-50,z:20,rayon:5},{x:40,z:10,rayon:4.5},{x:0,z:-10,rayon:4},{x:-45,z:-130,rayon:5},{x:50,z:-150,rayon:4.5},{x:-10,z:-200,rayon:4.5},{x:60,z:-60,rayon:4}]}},Oy=[[250,6],[120,13.5],[-10,21],[-140,28.5],[-265,36]].map(([e,t])=>({x:11*t,z:e,rayon:36,vx:-11,vz:0,periode:90,bonus:.25})),ky={id:`rafales`,nom:`Les rafales`,description:`Les rafales traversent la mer d’est en ouest, au-dessus des bancs de sable. Attrape-les au vol… ou file dans le courant, derrière la longue île.`,etoiles:{deux:52.5,trois:48.2},bateau:`eclaireur`,chapitre:2,bonus:`risees`,parcours:{depart:{x:0,z:360,cap:q},arrivee:{x:55,z:-360,rayon:14},vent:{angle:hv,force:.8},houle:.3,courants:[{x:-125,z:0,longueur:600,largeur:34,angle:q,force:4.5,courbure:.24}],risees:Oy,hautsFonds:[{x:-10,z:230,rayon:30},{x:30,z:95,rayon:30},{x:-20,z:-45,rayon:30},{x:25,z:-185,rayon:30}],iles:[...dv(-80,210,-210,14),{x:120,z:160,rayon:24,palmiers:3},{x:125,z:-105,rayon:26,palmiers:3},{x:270,z:40,rayon:46,palmiers:5},{x:-260,z:-160,rayon:40,palmiers:5}],rochers:[{x:70,z:290,rayon:3.5},{x:-40,z:160,rayon:3.5},{x:75,z:20,rayon:3.5}]}},Ay={id:`ecluses`,nom:`Les écluses`,description:`Trois digues, trois chaînes qui montent et descendent chacune à son rythme. Les passes ouvertes sont plus loin : tu attends ta chaîne, ou tu fais le tour ?`,etoiles:{deux:53.5,trois:48.9},bateau:`galion`,chapitre:3,bonus:`chaine`,parcours:{depart:{x:0,z:440,cap:-.12},arrivee:{x:-50,z:-440,rayon:16},vent:{angle:q,force:.8},houle:.3,courants:[{x:205,z:0,longueur:560,largeur:40,angle:q,force:4,courbure:.3}],portes:[{x:-60,z:200,longueur:40,angle:hv,cycle:{periode:15,ouverte:7,phase:.2}},{x:40,z:0,longueur:40,angle:hv,cycle:{periode:15,ouverte:7,phase:6}},{x:-40,z:-200,longueur:40,angle:hv,cycle:{periode:15,ouverte:7,phase:12.4}}],iles:[...ov(200,-240,240,[{x:-60,largeur:40},{x:100,largeur:44}]),...ov(0,-240,240,[{x:40,largeur:40},{x:-150,largeur:44}]),...ov(-200,-240,240,[{x:-40,largeur:40},{x:95,largeur:44}]),{x:-320,z:60,rayon:50,palmiers:6},{x:330,z:-120,rayon:50,palmiers:6}],rochers:[{x:50,z:330,rayon:4},{x:-100,z:100,rayon:4},{x:90,z:-110,rayon:4},{x:20,z:-330,rayon:4}]}},jy=ey(-65,210,26),My=ey(70,215,26),Ny=[sv,cv,gv,Sv,_v,Cv,vv,wv,Tv,Ev,Dv,Ov,kv,Av,jv,Mv,Nv,Pv,yv,Iv,Lv,zv,Bv,Vv,Hv,Uv,Wv,Gv,Kv,$v,Jv,Yv,Xv,Zv,my,hy,gy,_y,vy,yy,by,xy,Sy,Cy,wy,Ty,Ey,Dy,ny,iy,ay,sy,ky,Ay,{id:`deux-cloches`,nom:`Les deux cloches`,description:`Deux chenaux : à l’ouest le kraken, à l’est les canons du fort. Chaque cloche fait taire l’un des deux. L’éclaireur choisit sa cloche, le galion prend le chenal qui va avec… ou fait le grand tour.`,etoiles:{deux:53,trois:48.7},chapitre:4,bonus:`kraken-endormi`,equipage:!0,parcours:{depart:{x:0,z:330,cap:q},arrivee:{x:0,z:-330,rayon:16},vent:{angle:pv,force:.85},houle:.3,courants:[{x:-180,z:0,longueur:520,largeur:40,angle:q,force:10,courbure:.25}],hautsFonds:[jy.banc,My.banc],leviers:[jy.cloche,My.cloche],dangers:[...dy(9191,{x0:-112,x1:-70,z0:-90,z1:90},2,4,4.5,2.8).map(e=>({...e,levier:0})),...fy([[80,60],[102,30],[80,0],[102,-30],[80,-60]],4,1.8,.8,11).map(e=>({...e,levier:1}))],iles:[{x:0,z:0,rayon:55,palmiers:6},...dv(-140,110,-110,12),...dv(140,110,-110,12),{x:220,z:0,rayon:30,palmiers:0,fort:!0},{x:280,z:230,rayon:40,palmiers:5},{x:-300,z:-240,rayon:42,palmiers:5}],rochers:[{x:30,z:250,rayon:4},{x:-60,z:-200,rayon:4.5},{x:70,z:-230,rayon:4}]}},{id:`deux-chaines`,nom:`Les deux chaînes`,description:`Deux chaînes ferment la digue, et chaque levier ouvre la chaîne… de l’autre côté ! L’éclaireur part à gauche ou à droite, le galion de l’autre côté. Sinon, il reste la passe de l’ouest, tout au bout.`,etoiles:{deux:51,trois:46.5},chapitre:4,bonus:`equipage`,equipage:!0,parcours:{depart:{x:0,z:330,cap:q},arrivee:{x:0,z:-330,rayon:16},vent:{angle:hv,force:.85},houle:.3,courants:[{x:-150,z:0,longueur:560,largeur:44,angle:q,force:9,courbure:-.25}],hautsFonds:[{x:-70,z:40,rayon:18},{x:70,z:40,rayon:18}],portes:[{x:-55,z:-100,longueur:44,angle:hv},{x:55,z:-100,longueur:44,angle:hv}],leviers:[{x:-70,z:40,rayon:6,porte:1,duree:16},{x:70,z:40,rayon:6,porte:0,duree:16}],iles:[...ov(-100,-260,260,[{x:-55,largeur:44},{x:55,largeur:44},{x:-150,largeur:56}]),{x:0,z:140,rayon:22,palmiers:3},{x:300,z:150,rayon:44,palmiers:5},{x:-330,z:200,rayon:40,palmiers:5},{x:220,z:-240,rayon:30,palmiers:3}],rochers:[{x:-40,z:260,rayon:4},{x:140,z:20,rayon:4.5},{x:-30,z:-220,rayon:4}]}}],Py={port:1.42,archipel:1.18,courants:1.23,toboggan:1.78,vent:2.14,goulet:1.16,bouees:1.56,slalom:1.47,labyrinthe:1.47,"vent-tournant":1.58,houle:1.44,corail:1.14,caps:1.17,estuaire:1.18,chenaux:1.16,tourbillon:1.19,louvoyage:1.14,tempete:1.33,risees:1.09,dunes:1.13,maree:1.28,maelstrom:1.21,"grandes-marees":1.29,lagune:1.26,fronde:1.2,epaves:1.14,rafales:1.13},Fy=new Set([`x`,`z`,`rayon`,`longueur`,`largeur`,`ax`,`az`,`dx`,`dz`]),Iy=new Set([`periode`,`duree`,`ouverte`]),Ly=new Set([`arrivee`,`bouees`,`leviers`,`dangers`,`rochers`]);function Ry(e,t,n=``,r=!1,i=!1){if(Array.isArray(e))return e.map(e=>Ry(e,t,n,r,i));if(e&&typeof e==`object`){let i={},a=n===`dangers`||n===`cycle`;for(let[o,s]of Object.entries(e))i[o]=Ry(s,t,o,r||Ly.has(n),a);return i}return typeof e!=`number`||n===`rayon`&&r?e:Fy.has(n)||Iy.has(n)||n===`phase`&&i?e*t:e}function zy(e,t){return Ry(e,t)}for(let e of Ny){let t=Py[e.id];t&&(e.parcours=zy(e.parcours,t))}var By={remontee:-36,dunes:34};for(let e of Ny){let t=e.parcours,n=By[e.id];t.arrivee={...t.arrivee,face:n===void 0?Math.atan2(t.depart.x-t.arrivee.x,t.depart.z-t.arrivee.z):n*Math.PI/180}}function Vy(e){return[...e.arrivee.face===void 0?[]:If(e.arrivee).bras,...e.iles,...e.rochers]}function Hy(e){return{obstacles:Vy(e),courants:e.courants??[],vent:e.vent??null,bouees:e.bouees??[],houle:e.houle??0,hautsFonds:e.hautsFonds,maree:e.maree,mobiles:e.mobiles,portes:e.portes,leviers:e.leviers,tourbillons:e.tourbillons,dangers:e.dangers,risees:e.risees}}function Uy(e,t){return t<=e.etoiles.trois?3:t<=e.etoiles.deux?2:1}var Wy=[{numero:1,rang:1,nom:`La Mouette`,bateau:`classique`,presentation:`La Mouette, ton premier bateau : moyenne en tout, nulle en rien. Découvre la mer, le vent et les courants.`,apres:[],histoire:{titre:`Le butin de la baie`,texte:[`Cette nuit, les pirates de l’île du Crâne ont pillé un navire marchand.`,`Le Code des Pirates est clair : le premier rentré choisit sa part du trésor. Le dernier n’a que les miettes !`,`Hisse la voile et file au repaire !`]}},{numero:2,rang:2,nom:`L’éclaireur`,bateau:`eclaireur`,presentation:`Petit et rapide, il remonte le vent, passe partout et voit loin.`,apres:[[1]],route:`gauche`,histoire:{titre:`La route des éclaireurs`,texte:[`Bien joué ! Tes exploits ont été remarqués : tu peux désormais naviguer à bord d’un éclaireur.`,`Ce bateau est petit et vif : il remonte le vent et passe sur les bancs de sable.`,`Suis la route de l’Ouest, et file contre vents et marées !`]}},{numero:3,rang:2,nom:`Le galion`,bateau:`galion`,presentation:`Lourd et puissant : vent arrière, rien ne l’arrête.`,apres:[[1]],route:`droite`,histoire:{titre:`La route du galion`,texte:[`L’équipage du galion cherche un barreur.`,`Leur navire est énorme et lent à tourner, mais par vent arrière, il est irrattrapable.`,`Un gros navire pour de gros butins ? Prends la route de l’Est !`]}},{numero:5,rang:3,nom:`La haute mer`,bateau:`eclaireur`,presentation:`Marée, icebergs, tourbillons, kraken : le grand large, avec le bateau de ton choix.`,apres:[[2],[3]],histoire:{titre:`Le trésor du gouverneur`,texte:[`On raconte que le gouverneur cache son or loin, en haute mer.`,`Marée, icebergs, kraken, canons du fort : le retour sera dangereux.`,`Choisis ton bateau, pille le trésor et sois le premier rentré au repaire !`],note:`Tous les niveaux sont désormais rejouables avec n’importe quel navire : va battre tes records !`}},{numero:4,rang:4,nom:`L’équipage`,bateau:`galion`,presentation:`Les deux bateaux ensemble : l’éclaireur ouvre la route, le galion fonce.`,apres:[[5,2,3]],histoire:{titre:`Le grand coup`,texte:[`Ta réputation monte : tu es désormais à la tête de deux navires !`,`Utilise ta flotte au mieux pour être le premier au repaire pirate.`,`Seul le temps du plus lent de tes navires compte.`]}}];function Gy(e){return Wy.find(t=>t.numero===(e.chapitre??1))}var Ky=Wy.flatMap(e=>Ny.filter(t=>!t.bonus&&(t.chapitre??1)===e.numero));function qy(e){return Ky.filter(t=>Gy(t)===e)}function Jy(e){let t=Gy(e),n=qy(t),r=n.indexOf(e);if(r>0)return[[n[r-1]]];let i=e=>qy(Wy.find(t=>t.numero===e)).at(-1);return t.apres.map(e=>e.map(i))}function Yy(e){return Ny.filter(t=>t.bonus===e.id)}function Xy(e){return e.bonus?Ny.find(t=>t.id===e.bonus):e}var Zy={slalom:`couchant`,"vent-tournant":`aube`,corail:`nuit`,tourbillon:`couchant`,risees:`aube`,remontee:`couchant`,dunes:`couchant`,raz:`aube`,chaine:`nuit`,"vent-arriere":`couchant`,"kraken-endormi":`nuit`,armada:`couchant`,icebergs:`aube`,dauphins:`couchant`,kraken:`nuit`,fronde:`aube`};for(let e of Ny)Zy[e.id]&&(e.heure=Zy[e.id]);var Qy={eclaireur:`eclaireur`,galion:`galion`};function $y(e){return e===`eclaireur`?of:sf}function e2(e,t){let n={x:Math.cos(t.cap),z:-Math.sin(t.cap)},r=e===`eclaireur`?-5:5;return{x:t.x+n.x*r,z:t.z+n.z*r,cap:t.cap}}var t2={galion:.15,eclaireur:.06},n2=1.6,r2={eclaireur:1,galion:3};function i2(e){return 3+e/n2*3}function a2(e,t){for(Math.round(t.temps*60)%6==0&&e.push({x:t.x,z:t.z,cap:t.cap,temps:t.temps,vitesse:t.vitesse});e.length>0&&t.temps-e[0].temps>1.6;)e.shift()}function o2(e,t,n){let r=typeof n==`number`?n:t2[n],i=0,a=ef(e.cap);for(let n=0;n+1<t.length;n++){let o=t[n],s=t[n+1];if(o.vitesse<2||s.vitesse<2)continue;let c=s.x-o.x,l=s.z-o.z,u=c*c+l*l,d=u>1e-9?Math.max(0,Math.min(1,((e.x-o.x)*c+(e.z-o.z)*l)/u)):0,f=Math.hypot(e.x-(o.x+c*d),e.z-(o.z+l*d)),p=e.temps-(o.temps+(s.temps-o.temps)*d);if(p<0||p>1.6)continue;let m=i2(p);if(f>=m)continue;let h=ef(s.cap),g=a.x*h.x+a.z*h.z;if(g<=0)continue;let _=r*(1-p/n2)*(1-f/m)*g;_>i&&(i=_)}return i}function s2(e,t,n,r,i,a,o){let s=r.x-e.x,c=r.z-e.z,l=Math.hypot(s,c),u=t+i;if(l>=u)return!1;let d=l>1e-9?s/l:1,f=l>1e-9?c/l:0,p=u-l,m=n+a;e.x-=d*p*(a/m),e.z-=f*p*(a/m),r.x+=d*p*(n/m),r.z+=f*p*(n/m);let h=ef(e.cap),g=ef(r.cap);return(h.x*d+h.z*f)*e.vitesse>-(g.x*d+g.z*f)*r.vitesse?e.vitesse=Math.max(0,e.vitesse-a/m*5*o):r.vitesse=Math.max(0,r.vitesse-n/m*5*o),!0}function c2(e,t,n){return s2(e,of.rayonBateau,r2.eclaireur,t,sf.rayonBateau,r2.galion,n)}function l2(e){return{etat:uf(e.x,e.z,e.cap),enCourse:!0,sillage:[]}}function u2(e,t,n,r,i,a){let o=t.enCourse&&r.enCourse,s=o&&Math.hypot(r.etat.x-t.etat.x,r.etat.z-t.etat.z)>of.rayonBateau+sf.rayonBateau+.5,c=s?o2(t.etat,r.sillage,`galion`):0,l=s?o2(r.etat,t.sillage,`eclaireur`):0;return t.enCourse&&Pf(t.etat,n,a,c>0?{...e,aspiration:c}:e,of),r.enCourse&&Pf(r.etat,i,a,{...e,leviersExternes:t.etat.leviers,aspiration:l>0?l:void 0},sf),o&&c2(t.etat,r.etat,a),t.enCourse&&a2(t.sillage,t.etat),r.enCourse&&a2(r.sillage,r.etat),{eclaireur:c,galion:l}}function d2(e,t,n){let r=Rf(e,t,n);return Math.round(Math.max(-1,Math.min(1,-zf(e,r.x,r.z)*4))*100)/100}var f2=class{course;monde;arrivee;bloc=0;dansBloc=0;rallonge=0;constructor(e,t,n){this.course=e,this.monde=t,this.arrivee=n}suivant(e){let t=this.course.gestes[this.bloc];return t?(++this.dansBloc>=t[1]&&(this.bloc++,this.dansBloc=0),t[0]/100):this.rallonge++<600?d2(e,this.monde,this.arrivee):null}},p2=class{role;monde;arrivee;navire;gestes;sillageJoueur=[];arrive=!1;aBonPort=!1;constructor(e,t,n,r,i){this.role=e,this.monde=r,this.arrivee=i,this.gestes=new f2(t,r,i),this.navire=l2(n)}get etat(){return this.navire.etat}geste(){if(!this.navire.enCourse)return 0;let e=this.gestes.suivant(this.etat);return e===null&&this.terminer(!1),e??0}verifierArrivee(){this.navire.enCourse&&Lf(this.etat,this.monde,this.arrivee)&&this.terminer(!0)}terminer(e){this.navire.enCourse=!1,this.arrive=!0,this.aBonPort=e}pas(e){let t=this.geste();this.navire.enCourse&&(Pf(this.etat,t,e,this.monde,$y(this.role)),this.verifierArrivee())}finir(e){for(;!this.arrive;)this.pas(e);return this.aBonPort?this.etat.temps:null}};function m2(e,t,n,r,i,a){let o={etat:n,enCourse:!0,sillage:i.sillageJoueur},s=i.geste(),c=t===`eclaireur`?u2(e,o,r,i.navire,s,a).eclaireur:u2(e,i.navire,s,o,r,a).galion;return i.verifierArrivee(),c}function h2(e,t,n){let r=e.parcours,i=Hy(r),a=[{course:t,depart:e2(`eclaireur`,r.depart)},...n?[{course:n,depart:e2(`galion`,r.depart)}]:[]].map(({course:e,depart:t})=>{let n=l2(t),a=n.etat;return{lecteur:new f2(e,i,r.arrivee),navire:n,points:[{x:a.x,z:a.z,cap:a.cap,vitesse:0,direction:0,boueesPassees:0}],arrive:!1}}),[o,s]=a,c={etat:uf(0,-1e6,0),enCourse:!1,sillage:[]};for(;a.some(e=>e.navire.enCourse);){let e=a.map(e=>{if(!e.navire.enCourse)return 0;let t=e.lecteur.suivant(e.navire.etat);return t===null&&(e.navire.enCourse=!1),t??0});u2(i,o.navire,e[0],s?s.navire:c,e[1]??0,R1),a.forEach((t,n)=>{if(!t.navire.enCourse)return;let a=t.navire.etat;t.points.push({x:a.x,z:a.z,cap:a.cap,vitesse:a.vitesse,direction:e[n],boueesPassees:a.boueesPassees}),Lf(a,i,r.arrivee)&&(t.arrive=!0,t.navire.enCourse=!1)})}let l=e=>({points:e.points,arrive:e.arrive,temps:e.navire.etat.temps,leviers:e.navire.etat.leviers});return{eclaireur:l(o),galion:s?l(s):null}}function g2(e,t,n=null){return h2(e,t,n).eclaireur.leviers}function _2(e,t){return Math.max(e,t)}function v2(e,t,n){let r=h2(e,t,n),i={eclaireur:r.eclaireur.arrive?r.eclaireur.temps:null,leviers:r.eclaireur.leviers,equipage:null};return r.galion&&(i.galion=r.galion.arrive?r.galion.temps:null,i.eclaireur!==null&&i.galion!==null&&(i.equipage=_2(i.eclaireur,i.galion))),i}var y2=(()=>{let e=new Ai(new Uint8Array([90,170,255]),3,1,A);return e.minFilter=o,e.magFilter=o,e.generateMipmaps=!1,e.needsUpdate=!0,e})();function b2(e,t=0,n=0){return new ss({color:e,gradientMap:y2,emissive:t,emissiveIntensity:n})}function x2(e,t){let n=document.createElement(`canvas`);n.width=e,n.height=e,t(n.getContext(`2d`),e);let r=new pa(n);return r.colorSpace=Ue,r}function S2(e){let t=e;return()=>(t=t*16807%0x7fffffff)/0x7fffffff}function C2(e,t,n,r,i,a){let o=r*4.2,s=[];for(let e=0;e<=10;e++){let a=e/10;s.push([t+i*r*1.6*a*a,n+o*a,r*(1-a)**.9+.4])}e.fillStyle=a,e.beginPath(),s.forEach(([t,n,r],i)=>i===0?e.moveTo(t-r,n):e.lineTo(t-r,n));for(let t=s.length-1;t>=0;t--)e.lineTo(s[t][0]+s[t][2],s[t][1]);e.closePath(),e.fill(),e.beginPath(),e.arc(t,n,r,0,Math.PI*2),e.fill()}function w2(e,t,n,r,i,a,o,s){let c=t/2,l=S2(s);for(let i=0;i<9;i++){let a=l()*Math.PI*2,o=i===0?0:(.25+l()*.3)*c,s=c+Math.cos(a)*o,u=c+Math.sin(a)*o,d=(i===0?.75:.35+l()*.2)*c,f=e.createRadialGradient(s,u,0,s,u,d),[p,m,h]=n;f.addColorStop(0,`rgba(${p},${m},${h},${r})`),f.addColorStop(.6,`rgba(${p},${m},${h},${r*.6})`),f.addColorStop(1,`rgba(${p},${m},${h},0)`),e.fillStyle=f,e.fillRect(0,0,t,t)}e.lineCap=`round`,e.strokeStyle=i,e.lineWidth=t/170;for(let n=0;n<220;n++){let n=l()*Math.PI*2,r=Math.sqrt(l())*c*.8,i=c+Math.cos(n)*r,a=c+Math.sin(n)*r,o=t/64*(.6+l()*.8);e.beginPath(),e.moveTo(i-o,a),e.quadraticCurveTo(i,a-o*.45,i+o,a),e.stroke()}for(let n=0;n<o;n++){let n=l()*Math.PI*2,r=Math.sqrt(l())*c*.62;C2(e,c+Math.cos(n)*r,c+Math.sin(n)*r-c*.08,t/150*(.8+l()*.7),l()-.5,a)}}var T2=x2(256,(e,t)=>w2(e,t,[8,34,104],.36,`rgba(4,22,70,0.32)`,`rgba(250,253,255,0.85)`,26,7)),E2=x2(256,(e,t)=>w2(e,t,[110,232,226],.34,`rgba(255,255,255,0.28)`,`rgba(255,255,255,0.92)`,40,19));function D2(e,t,n){let r=t/2,i=S2(n?23:5);if(n===0){let n=e.createRadialGradient(r,r,0,r,r,r);n.addColorStop(0,`rgba(4,16,52,0.92)`),n.addColorStop(.1,`rgba(8,36,96,0.75)`),n.addColorStop(.45,`rgba(14,82,150,0.35)`),n.addColorStop(.82,`rgba(70,210,220,0.22)`),n.addColorStop(1,`rgba(70,210,220,0)`),e.fillStyle=n,e.fillRect(0,0,t,t)}let a=(e,t)=>{let n=e+t*Math.PI*2.4,i=r*(.07+.88*t);return[r+Math.cos(n)*i,r+Math.sin(n)*i]},o=(t,n,r,i,o)=>{let s=[],c=[];for(let e=0;e<=16;e++){let o=e/16,l=n+(r-n)*o,[u,d]=a(t,l),[f,p]=a(t,l+.002),m=f-u,h=p-d,g=Math.hypot(m,h)||1,_=i*(.25+.75*Math.sqrt(Math.max(0,1-o)))*Math.min(1,o*6+.55);s.push([u-h/g*_,d+m/g*_]),c.push([u+h/g*_,d-m/g*_])}e.fillStyle=`rgba(255,255,255,${o.toFixed(2)})`,e.beginPath(),s.forEach(([t,n],r)=>r===0?e.moveTo(t,n):e.lineTo(t,n));for(let t=c.length-1;t>=0;t--)e.lineTo(c[t][0],c[t][1]);e.closePath(),e.fill();let[l,u]=a(t,n);e.beginPath(),e.arc(l,u,i*.95,0,Math.PI*2),e.fill()},s=n?3:5;for(let e=0;e<s;e++){let r=e/s*Math.PI*2+i()*.3,a=n?.08:.1+i()*.05,c=n?.9:.97;for(;a<c;){let e=(n?.16:.07+a*.14)*(.8+i()*.4),s=t/256*(n?2+a*3:2.2+a*5.5),l=(n?.7:.85)*Math.min(1,(1-a)*3.2);o(r,a,Math.min(c+.03,a+e),s,l),a+=e+(n?.1:.03+a*.05)*(.7+i()*.6)}}if(n===0){for(let e=0;e<22;e++){let e=i()*Math.PI*2,n=.2+i()*.65;o(e,n,n+.06+i()*.05,t/256*(1+n*1.5),.35*Math.min(1,(1-n)*3))}e.strokeStyle=`rgba(255,255,255,0.55)`,e.lineWidth=t/110,e.setLineDash([t/40,t/70]),e.beginPath(),e.arc(r,r,r*.1,0,Math.PI*2),e.stroke(),e.setLineDash([])}}var O2=x2(512,(e,t)=>D2(e,t,0)),k2=x2(256,(e,t)=>D2(e,t,1)),A2=x2(256,(e,t)=>{let n=t/2,r=e.createRadialGradient(n,n,n*.6,n,n,n);r.addColorStop(0,`rgba(255,255,255,0)`),r.addColorStop(.42,`rgba(255,255,255,0.75)`),r.addColorStop(.55,`rgba(230,252,255,0.35)`),r.addColorStop(1,`rgba(230,252,255,0)`),e.fillStyle=r,e.fillRect(0,0,t,t);let i=S2(31);for(let r=0;r<90;r++){let r=i()*Math.PI*2,a=n*(.8+(i()-.3)*.18);e.fillStyle=`rgba(255,255,255,${(.5+i()*.45).toFixed(2)})`,e.beginPath(),e.ellipse(n+Math.cos(r)*a,n+Math.sin(r)*a,t*(.008+i()*.014),t*(.005+i()*.006),r+Math.PI/2,0,Math.PI*2),e.fill()}});function j2(e){let t=Math.floor(e*0x9e3779b1)>>>0||1;return()=>(t^=t<<13,t^=t>>>17,t^=t<<5,(t>>>0)/4294967296)}function M2(e,t,n){let r=j2(t);for(let e=0;e<4;e++)r();let i=[],a=(e,t,n)=>i.push(...e,...t,...n),o=(t,n,i,o,s,c=0)=>{let l=[],u=[],d=r()*Math.PI*2;for(let e=0;e<o;e++)l.push(d+(e+(r()-.5)*.5)/o*Math.PI*2),u.push(i*(.72+r()*.28));let f=s.map(([i,a],o)=>l.map((l,d)=>{let f=i+(o===s.length-1?(r()-.5)*e*.08:(r()-.5)*e*.03);return[t+Math.cos(l)*u[d]*a+c*Math.max(0,f),f,n+Math.sin(l)*u[d]*a]}));for(let e=0;e+1<f.length;e++)for(let t=0;t<o;t++){let n=f[e][t],r=f[e][(t+1)%o],i=f[e+1][(t+1)%o],s=f[e+1][t];a(n,i,r),a(n,s,i)}let p=f[f.length-1],m=[0,0,0];for(let e of p)for(let t=0;t<3;t++)m[t]+=e[t]/o;m[1]+=e*(.02+r()*.05);for(let e=0;e<o;e++)a(m,p[(e+1)%o],p[e])},s=e,c=-1.6;if(n===0){let e=s*(.38+r()*.14);o(0,0,s*.97,5+Math.floor(r()*3),[[c,1.03],[e*.6,1],[e,.97]],0),o((r()-.5)*s*.4,(r()-.5)*s*.4,s*.5,4,[[e-.3,1],[e+s*.22,.94]])}else if(n===1){let e=r()*Math.PI;o(Math.cos(e)*s*.25,Math.sin(e)*s*.25,s*.7,4,[[c,1.03],[s*.75,.97],[s*.95,.8]]),o(-Math.cos(e)*s*.35,-Math.sin(e)*s*.35,s*.6,5,[[c,1.03],[s*.45,.95],[s*.58,.75]])}else if(n===2)o(0,0,s*.96,6,[[c,1.03],[s*.22,.97]]),o((r()-.5)*s*.4,(r()-.5)*s*.4,s*.5,4,[[0,1],[s*.8,.7],[s*1.35,.2]],(r()-.5)*.25);else{o(0,0,s*.96,6,[[c,1.03],[s*.25,.96]]);let e=r()*Math.PI;for(let[t,n]of[[1,1],[-1,.7]])o(Math.cos(e)*s*.44*t,Math.sin(e)*s*.44*t,s*.42,4,[[0,1],[s*n*.7,.92],[s*n,.6]])}let l=new Rr;l.setAttribute(`position`,new B(i,3)),l.computeVertexNormals();let u=l.getAttribute(`normal`),d=[],f=new z(0xf6fcff),p=new z(0xc9ecfb),m=new z(7328742),h=new z;for(let e=0;e<u.count;e++){let t=i[e*3+1];h.copy(p).lerp(m,1-Math.min(1,Math.max(0,(t+.2)/(s*.25)))),h.lerp(f,Math.min(1,Math.max(0,(u.getY(e)-.55)/.3))),d.push(h.r,h.g,h.b)}return l.setAttribute(`color`,new B(d,3)),new V(l,new ss({color:0xffffff,vertexColors:!0,gradientMap:y2,emissive:0x9fdcff,emissiveIntensity:.2}))}function N2(e,t,n=1,r=O2,i=.92){let a=new Go(.01,e*n,64,24).rotateX(-Math.PI/2),o=a.attributes.position,s=a.attributes.uv;for(let n=0;n<o.count;n++){let r=Math.hypot(o.getX(n),o.getZ(n))/e;o.setY(n,-yp(e,r)),t===1&&s.setX(n,1-s.getX(n))}let c=new V(a,new gi({map:r,transparent:!0,opacity:i,depthWrite:!1}));return c.renderOrder=n<1?2:1,c}function P2(e,t,n=1){let r=new V(new ya(e,48).rotateX(-Math.PI/2),new gi({map:t,transparent:!0,opacity:n,depthWrite:!1}));return r.renderOrder=1,r}var F2=0xff3b30,I2=3331915,L2=0xffa21a,R2=.5,z2=1.5;function B2(e){let t=new R,n=new R,r=b2(0x9a5a2a),i=Math.max(3,Math.round(e/2.6)),a=new va(.55,1.2,4,10).rotateZ(Math.PI/2);for(let t=0;t<i;t++){let o=new V(a,t%2?r:b2(0xffc23a));o.position.x=-e/2+(t+.5)/i*e,n.add(o)}let o=new V(new ba(.12,.12,e,6).rotateZ(Math.PI/2),b2(3817288));o.position.y=.45,n.add(o),t.add(n);let s=[];for(let n of[-1,1]){let r=new R;r.position.x=n*e/2;let i=new V(new ba(.9,1.15,5,12),b2(0xfff4e0));i.position.y=2;let a=new V(new ba(.93,.98,1.1,12),b2(0xee3a2c));a.position.y=2.6;let o=b2(F2,F2,1.2);s.push(o);let c=new V(new Jo(.62,14,10),o);c.position.y=4.9,r.add(i,a,c),t.add(r)}return{groupe:t,barrage:n,feux:s,hauteur:0}}var V2=1.4;function H2(e,t){let n=((t+e.phase)%e.periode+e.periode)%e.periode;return n<e.duree?0:e.periode-n}var U2=x2(128,(e,t)=>{let n=t/2,r=e.createRadialGradient(n,n,0,n,n,n);r.addColorStop(0,`rgba(60,14,96,0.7)`),r.addColorStop(.6,`rgba(84,24,130,0.4)`),r.addColorStop(1,`rgba(84,24,130,0)`),e.fillStyle=r,e.fillRect(0,0,t,t);let i=11,a=()=>(i=i*16807%0x7fffffff)/0x7fffffff;e.strokeStyle=`rgba(240,225,255,0.8)`,e.lineWidth=1.5;for(let t=0;t<22;t++){let t=a()*Math.PI*2,r=(.3+.6*a())*n;e.beginPath(),e.arc(n+Math.cos(t)*r,n+Math.sin(t)*r,1.5+a()*3,0,Math.PI*2),e.stroke()}}),W2=x2(128,(e,t)=>{let n=t/2,r=e.createRadialGradient(n,n,0,n,n,n);r.addColorStop(0,`rgba(255,255,255,0.85)`),r.addColorStop(.55,`rgba(235,250,255,0.55)`),r.addColorStop(1,`rgba(235,250,255,0)`),e.fillStyle=r,e.fillRect(0,0,t,t)}),G2=x2(128,(e,t)=>{let n=t/2,r=e.createRadialGradient(n,n,0,n,n,n*.95);r.addColorStop(0,`rgba(10,20,46,0.78)`),r.addColorStop(.6,`rgba(10,20,46,0.62)`),r.addColorStop(.84,`rgba(10,20,46,0.42)`),r.addColorStop(1,`rgba(10,20,46,0)`),e.fillStyle=r,e.beginPath(),e.arc(n,n,n*.95,0,Math.PI*2),e.fill()});function K2(e,t){let n=e*3.2,r=t,i=new Ma([new L(0,-2,0),new L(e*(.18-.08*r),n*.42,0),new L(e*(.08-.06*r),n*.8,0),new L(-e*(.4+.08*r),n*(1-.02*r),0),new L(-e*(.78+.02*r),n*(.84-.02*r),0),new L(-e*(.74-.2*r),n*(.68-.02*r),0)]),a=t=>e*.44*(t>=1?0:(1-.86*t**.9)*(1+.06*Math.sin(t*30))),o=new z(0x9a3fd6),s=new z(0xc77cf5),c=new z(0xff8cc8),l=new z,u=[],d=[],f=[],p=new L,m=new L,h=new L,g=[];for(let e=0;e<=44;e++){let t=e/44;i.getPointAt(Math.min(t,.999),p),i.getTangentAt(Math.min(t,.999),m);let n=-m.y,r=m.x,f=Math.hypot(n,r)||1;g.push({centre:p.clone(),ventre:new L(n/f,r/f,0)});let _=a(t);for(let e=0;e<=14;e++){let i=e/14*Math.PI*2;h.set(n/f*Math.cos(i),r/f*Math.cos(i),Math.sin(i)),u.push(p.x+h.x*_,p.y+h.y*_,p.z+h.z*_);let a=Lt.smoothstep(Math.cos(i),-.3,.4);l.copy(o).lerp(s,t*.8).lerp(c,a).multiplyScalar(.82+.18*Math.min(1,t*2.5)),d.push(l.r,l.g,l.b)}}for(let e=0;e<44;e++)for(let t=0;t<14;t++){let n=e*15+t,r=n+14+1;f.push(n,r,n+1,r,r+1,n+1)}let _=new Rr;_.setAttribute(`position`,new B(u,3)),_.setAttribute(`color`,new B(d,3)),_.setIndex(f),_.computeVertexNormals();let v=[_.toNonIndexed()],y=new ba(1,.8,.45,12).toNonIndexed().deleteAttribute(`uv`),b=new Jo(.62,10,6,0,Math.PI*2,0,Math.PI/2).toNonIndexed().deleteAttribute(`uv`),x=(e,t)=>{let n=new z(t),r=e.attributes.position.count;return e.setAttribute(`color`,new B(Array.from({length:r*3},(e,t)=>[n.r,n.g,n.b][t%3]),3)),e},S=new L(0,1,0),C=new Rt,w=new ln;for(let e=0;e<15;e++){let t=.1+e*.055,{centre:n,ventre:r}=g[Math.round(t*44)],i=(e%2==0?1:-1)*.42,o=new L(r.x*Math.cos(i),r.y*Math.cos(i),Math.sin(i)),s=a(t),c=s*.27;C.setFromUnitVectors(S,o),w.compose(n.clone().addScaledVector(o,s*.97),C,new L(c,c,c)),v.push(x(y.clone().applyMatrix4(w),0xffd3ea)),w.compose(n.clone().addScaledVector(o,s*.97+c*.24),C.clone().multiply(new Rt().setFromAxisAngle(new L(1,0,0),Math.PI)),new L(c*.8,c*.25,c*.8)),v.push(x(b.clone().applyMatrix4(w),0xe0509a))}let T=Ed(v);return v.forEach(e=>e.dispose()),y.dispose(),b.dispose(),_.dispose(),T}function q2(e){let t=K2(e,0),n=K2(e,1);t.morphAttributes.position=[n.attributes.position],t.morphAttributes.normal=[n.attributes.normal];let r=new V(t,new ss({vertexColors:!0,gradientMap:y2,emissive:3805013,emissiveIntensity:.35}));return r.updateMorphTargets(),r}function J2(e,t){let n=new Ho([[.7,-.2],[.85,.25],[.98,.6],[1.15,.9],[1.3,1.02],[1.42,.96],[1.44,.84]].map(([t,n])=>new I(t*e,n)),36),r=n.attributes.position;for(let e=0;e<r.count;e++){let n=r.getY(e);if(n<.3)continue;let i=Math.atan2(r.getZ(e),r.getX(e));r.setY(e,n+(n-.3)*.9*(.5+.5*Math.cos(i*t)))}n.computeVertexNormals();let i=new V(n,new ss({color:0xffffff,gradientMap:y2,emissive:0xd8f4ff,emissiveIntensity:.4,transparent:!0,opacity:.95,side:2,depthWrite:!1}));return i.visible=!1,i}var Y2=18,X2=(()=>{let e=41,t=()=>(e=e*16807%0x7fffffff)/0x7fffffff;return Array.from({length:Y2},()=>{let e=t()*Math.PI*2,n=Math.sqrt(t())*.95;return{x:Math.cos(e)*n,z:Math.sin(e)*n,phase:t(),taille:.35+t()*.65,vitesse:1.1+t()*.9}})})();function Z2(){let e=new z(5218288),t=new z(0xfff0f6),n=[],r=(e,t)=>{let r=e.index?e.toNonIndexed():e,i=r.attributes.position,a=[];for(let e=0;e<i.count;e++){let n=t(i.getX(e),i.getY(e),i.getZ(e));a.push(n.r,n.g,n.b)}r.setAttribute(`color`,new B(a,3)),r.attributes.uv||r.setAttribute(`uv`,new B(new Float32Array(i.count*2),2)),n.push(r)},i=new z,a=n=>i.copy(t).lerp(e,Math.min(1,Math.max(0,(n+.12)/.3))),o=new Jo(1,24,16),s=o.attributes.position;for(let e=0;e<s.count;e++){let t=s.getZ(e),n=1-.62*Math.max(0,t)**1.3;s.setXYZ(e,s.getX(e)*.7*n,s.getY(e)*.68*n+.08*(1-t*t)*(t<0),t*2.2)}o.computeVertexNormals(),r(o,(e,t)=>a(t)),r(new Jo(1,12,8).scale(.22,.17,.55).translate(0,-.14,-2.25),(e,t)=>a(t+.06));let c=new $a;c.moveTo(-.45,0),c.quadraticCurveTo(.05,.85,.85,1.05),c.quadraticCurveTo(.45,.55,.65,0),c.closePath();let l=new Ro(c,{depth:.12,bevelEnabled:!0,bevelThickness:.05,bevelSize:.05,bevelSegments:2,curveSegments:8});l.translate(0,0,-.06).rotateY(-Math.PI/2).translate(0,.5,.15),r(l,()=>e);for(let t of[-1,1])r(new Jo(1,10,6).scale(.5,.07,.2).rotateY(-t*.6).rotateZ(t*.45).translate(t*.62,-.32,-.75),()=>e),r(new Jo(1,12,6).scale(.72,.08,.3).rotateY(t*.55).translate(t*.48,.02,2.35),()=>e),r(new Jo(.13,10,8).translate(t*.5,.06,-1.42),()=>i.setHex(1778224)),r(new Jo(.05,6,5).translate(t*.6,.13,-1.48),()=>i.setHex(0xffffff)),r(new Jo(1,10,6).scale(.06,.12,.2).translate(t*.55,-.16,-1.12),()=>i.setHex(0xff9cc4));let u=Ed(n),d=new ss({color:0xffffff,vertexColors:!0,gradientMap:y2,emissive:2772864,emissiveIntensity:.22}),f=new R;return f.add(new V(u,d)),f}var Q2=9,$2=26,e4=(()=>{let e=77,t=()=>(e=e*16807%0x7fffffff)/0x7fffffff;return Array.from({length:$2},(e,n)=>{let r=n/$2*Math.PI*2+t()*.4,i=2.5+t()*5.5;return{x:Math.cos(r)*i,y:7+t()*11,z:Math.sin(r)*i,taille:.5+t()*.7}})})(),t4=22,n4=new ln,r4=class{monde;groupe=new R;hautsFonds=[];risees=[];chaines=[];leviers=[];mobiles=[];glaces=[];tourbillons=[];coeursTourbillons=[];dangers=[];dauphins=[];constructor(e,t=[]){this.monde=e;for(let t of e.hautsFonds??[]){let e=null,n=null;if(t.emerge!==void 0){let r=new Jo(t.rayon,40,12).scale(1,.1,1),i=r.attributes.position;for(let e=0;e<i.count;e++){let n=Math.atan2(i.getZ(e),i.getX(e)),r=1+.08*Math.sin(n*3+t.x)+.05*Math.sin(n*7+t.z);i.setX(e,i.getX(e)*r),i.setZ(e,i.getZ(e)*r)}r.computeVertexNormals();let a=new z(0xffe3a3),o=new z(0xd9a866),s=[],c=new z;for(let e=0;e<i.count;e++){let n=i.getY(e)/(t.rayon*.1),r=.5+.5*Math.sin(i.getX(e)*.35+t.z)*Math.sin(i.getZ(e)*.29+t.x);c.copy(o).lerp(a,Math.min(1,Math.max(0,(n-.55)/.3))*(.82+.18*r)),s.push(c.r,c.g,c.b)}r.setAttribute(`color`,new B(s,3)),e=new V(r,new ss({color:0xffffff,vertexColors:!0,gradientMap:y2,emissive:7031326,emissiveIntensity:.25})),e.position.set(t.x,-t.rayon*.1-1,t.z),this.groupe.add(e);let l=new Go(.75,1.25,72,1).rotateX(-Math.PI/2),u=l.attributes.position;for(let e=0;e<u.count;e++){let n=Math.atan2(u.getZ(e),u.getX(e)),r=1+.08*Math.sin(n*3+t.x)+.05*Math.sin(n*7+t.z);u.setX(e,u.getX(e)*r),u.setZ(e,u.getZ(e)*r)}n=new V(l,new gi({map:A2,transparent:!0,opacity:0,depthWrite:!1})),n.renderOrder=1,n.position.set(t.x,.3,t.z),n.visible=!1,this.groupe.add(n)}this.hautsFonds.push({emerge:e,anneau:n})}for(let t of e.risees??[]){let e=t.sorte===`dauphins`,n=P2(t.rayon,e?E2:T2,.9);n.rotation.y=Math.atan2(-t.vx,-t.vz),this.groupe.add(n),this.risees.push(n);let r=null;e&&(r=new R,[[0,-.35],[-.32,.05],[.3,.12],[-.05,.45],[.5,-.3]].forEach(([e,n],i)=>{let a=Z2();a.position.set(e*t.rayon,0,n*t.rayon),a.userData.z=n*t.rayon,a.userData.phase=i*1.3,a.scale.setScalar(1.6),r.add(a)}),r.rotation.y=Math.atan2(-t.vx,-t.vz),this.groupe.add(r)),this.dauphins.push(r)}for(let t of e.portes??[]){let e=B2(t.longueur);e.groupe.position.set(t.x,0,t.z);let n=ef(t.angle);e.groupe.rotation.y=Math.atan2(-n.z,n.x),this.groupe.add(e.groupe),this.chaines.push(e)}for(let t of e.leviers??[]){let e=new R;e.position.set(t.x,0,t.z);let n=new V(new ba(1.2,1.5,1.2,16),b2(3108824));n.position.y=.2;let r=new gi({color:0xffd24a,transparent:!0,opacity:.75,depthWrite:!1}),i=new V(new Yo(t.rayon,.22,6,48),r);i.rotation.x=-Math.PI/2,i.position.y=.35,e.add(i);let a=b2(0xffc23a,0xffa21a,.6);if(t.porte===void 0){let t=b2(8014374);for(let n of[-1.4,1.4]){let r=new V(new ba(.16,.2,4.6,8),t);r.position.set(n,2.5,0),e.add(r)}let n=new V(new ba(.14,.14,3.2,8),t);n.rotation.z=Math.PI/2,n.position.y=4.7;let r=new R;r.position.y=4.6,r.name=`pivot`;let i=new V(new Ho([[0,0],[.32,-.05],[.5,-.3],[.58,-.8],[.75,-1.3],[1,-1.6],[.95,-1.7],[0,-1.62]].map(([e,t])=>new I(e,t)),20),b2(0xffc23a,0xb87a10,.35)),a=new V(new Jo(.22,8,6),t);a.position.y=-1.6,r.add(i,a),e.add(n,r)}else{let t=new V(new ba(.18,.18,3,8),b2(8014374));t.position.y=2,t.rotation.z=.5,t.name=`manche`;let n=new V(new Jo(.55,12,8),a);n.position.set(-.7,3.3,0),n.name=`boule`,e.add(t,n)}let o=new V(new ba(.2,.26,14,8),b2(8014374));o.position.set(1.1,7,0);let s=new V(new Rr().setFromPoints([new L(0,0,0),new L(0,-2.6,0),new L(4.6,-1.3,0)]),new gi({color:0xffc23a,side:2}));s.geometry.computeVertexNormals(),s.position.set(1.1,13.9,0),s.name=`fanion`;let c=new V(new Jo(.45,10,8),a);c.position.set(1.1,14.2,0),e.add(n,o,s,c),this.groupe.add(e),this.leviers.push({groupe:e,tete:a,zone:r})}(e.mobiles??[]).forEach((e,t)=>{let n=M2(e.rayon,e.x*.013+e.z*.007+t*.37+e.periode*.11+.5,(t+Math.abs(Math.round(e.x+e.z)))%4);n.rotation.y=t*1.3,this.groupe.add(n),this.mobiles.push(n)});for(let t of e.tourbillons??[]){let e=N2(t.rayon,t.sens);e.position.set(t.x,.35,t.z),this.groupe.add(e),this.tourbillons.push(e);let n=N2(t.rayon,t.sens,.55,k2,.8);n.position.set(t.x,.45,t.z),this.groupe.add(n),this.coeursTourbillons.push(n)}e.dangers?.forEach((e,n)=>{let r=new R;r.position.set(e.x,0,e.z);let i,a=null,o=null,s;if(e.sorte===`boulet`){s=P2(e.rayon*1.05,G2,0);let n=new R;n.add(new V(new Jo(1.25,16,12),b2(2764090,1053468,.3)));let c=new V(new Jo(.32,8,6),new gi({color:0xffffff}));c.position.set(-.45,.72,.62),c.scale.set(1,.7,1),n.add(c),i=n,a=new V(new Ho([[1.4,0],[1,.08],[.62,.3],[.55,.58],[.8,.78],[.7,.92],[.3,.99],[0,1]].map(([e,t])=>new I(e,t)),14),new ss({color:0xffffff,gradientMap:y2,emissive:0xa8e4ff,emissiveIntensity:.3,transparent:!0,opacity:.8,side:2})),a.scale.set(1,.01,1),o=P2(e.rayon*1.3,W2,0);let l=new zi(new Jo(.45,7,5),new ss({color:0xffffff,gradientMap:y2,emissive:0xa8e4ff,emissiveIntensity:.3,transparent:!0,opacity:.95}),$2);l.visible=!1;let u=new zi(new Vo(1,1),new ss({color:0xf1eef6,gradientMap:y2,emissive:9210528,emissiveIntensity:.25,transparent:!0,opacity:.75,depthWrite:!1}),Q2);u.visible=!1,u.frustumCulled=!1;let d=J2(e.rayon*.32,7);r.add(a,o,l,u,d);let f={x:e.x+120,y:10,z:e.z+120},p=1/0;for(let n of t){let t=Math.hypot(n.x-e.x,n.z-e.z);if(t<p){p=t;let r=n.rayon*.42/t;f={x:n.x+(e.x-n.x)*r,y:11.7,z:n.z+(e.z-n.z)*r}}}this.dangers.push({groupe:r,objet:i,alerte:s,gerbe:a,ecume:o,canon:{x:f.x-e.x,y:f.y,z:f.z-e.z},gouttes:l,fumee:u,couronne:d}),s.position.y=.55,r.add(s,i),this.groupe.add(r)}else{s=P2(e.rayon*1.2,U2,0),i=q2(e.rayon),i.rotation.y=n*2.1,i.position.y=-e.rayon*4,o=P2(e.rayon*.95,W2,0),o.position.y=.45;let t=new zi(new Jo(1,12,6,0,Math.PI*2,0,Math.PI/2),new ss({color:0xf6eeff,gradientMap:y2,emissive:0xc9a6ff,emissiveIntensity:.35,transparent:!0,opacity:.85}),Y2);t.visible=!1,t.frustumCulled=!1;let c=J2(e.rayon*.5,6);r.add(o,t,c),s.position.y=.3,r.add(s,i),this.groupe.add(r),this.dangers.push({groupe:r,objet:i,alerte:s,gerbe:a,ecume:o,bulles:t,couronne:c});return}})}animer(e,t,n,r){let i=this.monde,a=e=>1-Math.exp(-e*n);(i.hautsFonds??[]).forEach((n,r)=>{let{emerge:a,anneau:o}=this.hautsFonds[r];if(!a)return;let s=vf(n,i.maree,t),c=_f(i.maree,t),l=s?1.3:-1.4+Math.max(0,1-(c-(n.emerge??0))*3)*1.6;if(a.position.y=l-n.rayon*.1,o){let t=l/(n.rayon*.1),i=t>0?Math.sqrt(Math.max(0,1-(1-Math.min(1,t))**2)):0,a=Math.min(1,l/.4+.6);o.visible=a>.02&&i>.05;let s=n.rayon*Math.max(.12,i)*(1+.025*Math.sin(e*1.7+r));o.scale.set(s,1,s),o.rotation.y=Math.sin(e*.21+r)*.05,o.material.opacity=Math.max(0,a)*(.7+.25*Math.sin(e*2.3+r*1.7))}}),(i.risees??[]).forEach((n,r)=>{let i=Sf(n,t),a=this.risees[r];a.position.set(i.x,.4,i.z);let o=1+.05*Math.sin(e*1.3+r*2.1);a.scale.set(o,1,2-o);let s=t%n.periode/n.periode,c=Math.min(1,s*8,(1-s)*8);a.material.opacity=(n.sorte===`dauphins`?.45:.9)*c;let l=this.dauphins[r];if(l){l.position.set(i.x,0,i.z),l.visible=c>.05;for(let t of l.children){let n=((e*3.2+t.userData.phase)/(Math.PI*2)%1+1)%1,r=4.2*c,i=-3.8;if(n<.5){let e=n/.5;t.position.y=i+(r-i)*4*e*(1-e),t.position.z=t.userData.z+11*(.5-e),t.rotation.x=.8*Math.atan2((r-i)*4*(1-2*e),11)}else{let e=(n-.5)/.5;t.position.y=i-2*Math.sin(e*Math.PI),t.position.z=t.userData.z+11*(e-.5),t.rotation.x=0}}}}),(i.portes??[]).forEach((n,o)=>{let s=this.chaines[o],c=wf(i,o,t,r),l=wf(i,o,t+R2,r),u=c&&l?-2.6:0;s.hauteur+=(u-s.hauteur)*a(u<s.hauteur?5:9),s.barrage.position.y=s.hauteur+Math.sin(e*1.6+o)*.12;let d=wf(i,o,t+z2,r)!==c&&Math.sin(e*14)>0?L2:c?I2:F2;for(let e of s.feux)e.color.setHex(d),e.emissive.setHex(d)}),(i.leviers??[]).forEach((n,i)=>{let o=r[i],s=o!==void 0&&t>=o&&t<o+n.duree,c=this.leviers[i];c.tete.color.setHex(s?I2:0xffc23a),c.tete.emissive.setHex(s?I2:0xffa21a),c.zone.color.setHex(s?I2:0xffd24a),c.zone.opacity=o!==void 0&&t>=o?.25:.55+.3*Math.sin(e*3);let l=c.groupe.getObjectByName(`fanion`);l.material.color.setHex(s?I2:0xffc23a),l.rotation.y=Math.sin(e*2.3+i)*.35;let u=c.groupe.getObjectByName(`pivot`);if(u){let e=o===void 0?-1:t-o,r=s?.15+.45*(1-e/n.duree):0;u.rotation.z=r*Math.sin(e*6)}else{let e=c.groupe.getObjectByName(`manche`),t=c.groupe.getObjectByName(`boule`),n=s?-.5:.5;e.rotation.z+=(n-e.rotation.z)*a(8),t.position.x=-Math.sin(e.rotation.z)*1.5,t.position.y=2+Math.cos(e.rotation.z)*1.5}}),(i.mobiles??[]).forEach((n,r)=>{let i=yf(n,t),a=yf(n,t+.1),o=this.mobiles[r];o.position.x=i.x,o.position.z=i.z,this.glaces[r]={x:i.x,z:i.z,rayon:n.rayon,vx:(a.x-i.x)*10,vz:(a.z-i.z)*10},o.rotation.y=e*.03+r*1.3}),this.tourbillons.forEach((t,n)=>{t.rotation.y=-e*1.2*(i.tourbillons[n].sens??1)}),this.coeursTourbillons.forEach((t,n)=>{t.rotation.y=-e*2.6*(i.tourbillons[n].sens??1)}),(i.dangers??[]).forEach((o,s)=>{let c=this.dangers[s],l=Tf(i,o,t,r),u=H2(o,t),d=u>0&&Tf(i,o,t+u+.001,r),f=l?1:d&&u<1.4?1-u/V2:0,p=c.alerte.material;if(o.sauts&&(l||f>0)){let e=xf(o,l?t:t+u+.001);c.groupe.position.set(e.x,0,e.z)}if(o.sorte===`boulet`){p.opacity=l?0:f,c.alerte.scale.setScalar(.4+.6*f),c.objet.visible=!l&&f>0;let r=c.canon,i=f;c.objet.position.set(r.x*(1-i),r.y*(1-i)+152*i*(1-i),r.z*(1-i));let a=c.fumee;if(a.visible=c.objet.visible&&i>.02,a.visible){for(let e=0;e<Q2;e++){let t=i-(e+1)*.028,n=t>0?(.55+e*.13)*(1-e/Q2):.001,o=Math.max(0,t);n4.makeScale(n,n,n),n4.setPosition(r.x*(1-o),r.y*(1-o)+152*o*(1-o)+e*.08,r.z*(1-o)),a.setMatrixAt(e,n4)}a.instanceMatrix.needsUpdate=!0}!l&&f>0&&c.alerte.scale.multiplyScalar(1+.04*Math.sin(e*(8+10*f)));let s=((t+o.phase)%o.periode+o.periode)%o.periode,u=l?s:1/0,d=u<1.2?Math.sin(Math.min(1,u/.25)*Math.PI*.5)*(1-u/1.2):0,m=.8+u*1.4;c.gerbe.scale.set(m,Math.max(.01,d*o.rayon*1.5),m),c.gerbe.material.opacity=.85*Math.min(1,d*2.5),c.gerbe.visible=d>.02;let h=c.gouttes;h.visible=u<1.6,h.visible&&(e4.forEach((e,t)=>{let n=e.y*u-.5*t4*u*u,r=n>0?e.taille*(1-u/1.8):.001;n4.makeScale(r,r,r),n4.setPosition(e.x*u,Math.max(0,n),e.z*u),h.setMatrixAt(t,n4)}),h.instanceMatrix.needsUpdate=!0);let g=c.couronne;if(g.visible=u<.9,g.visible){let e=u/.9,t=Math.sin(Math.min(1,u/.18)*Math.PI*.5);g.scale.set(.7+e*1.1,Math.max(.01,t*(1-e*e)*o.rayon*.45),.7+e*1.1),g.material.opacity=.95*(1-e*e)}let _=Math.min(1,u/1.5);c.ecume.scale.setScalar(.4+_*1.1),c.ecume.material.opacity=l?.9*(1-_*.7):Math.max(0,c.ecume.material.opacity-n*.8)}else{p.opacity=(l?.5:f)*(.8+.2*Math.sin(e*9)),c.alerte.rotation.y=e*.8,c.alerte.scale.setScalar(.6+.4*f);let r=c.bulles;r.visible=f>.01&&!l,r.visible&&(X2.forEach((t,n)=>{let i=(e*t.vitesse*(.8+f)+t.phase)%1,a=n/Y2<.25+f?t.taille*o.rayon*(.08+.12*f)*Math.sin(i*Math.PI)**.6:.001;n4.makeScale(a,a*.85,a),n4.setPosition(t.x*o.rayon*1.05,.35,t.z*o.rayon*1.05),r.setMatrixAt(n,n4)}),r.instanceMatrix.needsUpdate=!0);let i=l?0:-o.rayon*4;c.objet.position.y+=(i-c.objet.position.y)*a(l?12:6),c.objet.rotation.z=Math.sin(e*2.2+s)*.18,c.objet.rotation.x=Math.sin(e*1.7+s*2)*.12;let u=c.objet.morphTargetInfluences;u&&(u[0]=.5+.5*Math.sin(e*2.6+s*1.3)),c.objet.visible=c.objet.position.y>-o.rayon*3.9;let d=((t+o.phase)%o.periode+o.periode)%o.periode,m=l?d:1/0,h=c.couronne;if(h.visible=m<.8,h.visible){let e=m/.8,t=Math.sin(Math.min(1,m/.15)*Math.PI*.5);h.scale.set(.8+e*.9,Math.max(.01,t*(1-e*e)*o.rayon*.5),.8+e*.9),h.material.opacity=.95*(1-e*e)}let g=c.ecume.material;g.opacity=l?Math.min(.85,g.opacity+n*4):Math.max(0,g.opacity-n*1.5),c.ecume.visible=g.opacity>.01,c.ecume.scale.setScalar(.85+.08*Math.sin(e*3+s))}})}liberer(){this.groupe.traverse(e=>{e instanceof V&&(e.geometry.dispose(),e.material.dispose())})}},i4=1/60,a4={classique:af,eclaireur:of,galion:sf},o4={eclaireur:1,classique:2,galion:3},s4={eclaireur:.06,classique:.1,galion:.15};function c4(e){return structuredClone(e)}function l4(e,t,n,r,i){let[a,o]=n,s=a4[t[0]],c=a4[t[1]],l=a.enCourse&&o.enCourse,u=l&&Math.hypot(o.etat.x-a.etat.x,o.etat.z-a.etat.z)>s.rayonBateau+c.rayonBateau+.5,d=u?o2(a.etat,o.sillage,s4[t[1]]):0,f=u?o2(o.etat,a.sillage,s4[t[0]]):0;a.enCourse&&Pf(a.etat,r[0],i4,{...e,leviersExternes:o.etat.leviers,aspiration:d>0?d:void 0},s),o.enCourse&&Pf(o.etat,r[1],i4,{...e,leviersExternes:a.etat.leviers,aspiration:f>0?f:void 0},c),l&&s2(a.etat,s.rayonBateau,o4[t[0]],o.etat,c.rayonBateau,o4[t[1]],i4);for(let t of n)t.enCourse&&(a2(t.sillage,t.etat),Lf(t.etat,e,i)&&(t.enCourse=!1))}function u4(e){return[e2(`eclaireur`,e),e2(`galion`,e)]}var d4=class{niveau;types;moi;base;arrivee;gestes=[[],[]];sur;present;aspiration=0;constructor(e,t,n){this.niveau=e,this.types=t,this.moi=n;let r=e.parcours;this.base=Hy(r),this.arrivee=r.arrivee;let[i,a]=u4(r.depart);this.sur={pas:0,navires:[l2(i),l2(a)]},this.present=c4(this.sur)}get ami(){return+(this.moi===0)}get monEtat(){return this.present.navires[this.moi].etat}get etatAmi(){return this.present.navires[this.ami].etat}peutAvancer(){return this.present.pas-this.gestes[this.ami].length<180}geste(e,t){let n=this.gestes[e];return t<n.length?n[t]/100:n.length>0?n[n.length-1]/100:0}pas(e){let t=[this.geste(0,e.pas),this.geste(1,e.pas)];l4(this.base,this.types,e.navires,t,this.arrivee),e.pas++}avancer(e){let t=Math.round(e*100);this.gestes[this.moi].push(t);let n=this.present.navires[this.moi],r=this.present.navires[this.ami];return this.aspiration=n.enCourse&&r.enCourse?o2(n.etat,r.sillage,s4[this.types[this.ami]]):0,this.pas(this.present),this.avancerSur(),t}recevoir(e,t){let n=this.gestes[this.ami];if(e>n.length)return;let r=n.length;for(let r=n.length-e;r<t.length;r++)n.push(t[r]);n.length!==r&&(this.avancerSur(),r<this.present.pas&&this.rejouer())}avancerSur(){let e=Math.min(this.gestes[0].length,this.gestes[1].length,this.present.pas);for(;this.sur.pas<e;)this.pas(this.sur)}rejouer(){let e=Math.max(this.present.pas,this.sur.pas),t=c4(this.sur);for(;t.pas<e;)this.pas(t);this.present=t}get jeSuisArrive(){return!this.present.navires[this.moi].enCourse}resultat(){let[e,t]=this.sur.navires;return e.enCourse||t.enCourse?null:{temps:[e.etat.temps,t.etat.temps],duo:Math.max(e.etat.temps,t.etat.temps)}}};function f4(){return String(Math.floor(1e3+Math.random()*9e3))}function p4(e,t){let n=new BroadcastChannel(`traversee-duo-${e}`),r=t?`hote`:`invite`,i={envoyer(e){n.postMessage({de:r,m:e})},surMessage:null,fermer(){n.close()}};return n.onmessage=e=>{e.data.de!==r&&i.surMessage?.(e.data.m)},i}var m4=`traversee.progression.v1`,h4=`traversee.meilleurTemps.parcours1`,g4=new Map;function _4(e){let t=g4.get(e.id);return t||(t=e1(e.equipage?{parcours:e.parcours,equipage:3,bateaux:5}:e.bateau?{parcours:e.parcours,bateau:e.bateau,bateaux:5}:e.parcours),g4.set(e.id,t)),t}function v4(){try{let e=localStorage.getItem(m4),t=e?JSON.parse(e):{},n=Number(localStorage.getItem(h4));return!t.port&&Number.isFinite(n)&&n>0&&(t.port={meilleurTemps:n}),t}catch{return{}}}var y4=v4();function b4(e){let t=y4[e.id];return t&&t.empreinte===_4(e)?t.meilleurTemps:null}function x4(e){return y4[e.id]!==void 0}function S4(e){let t=b4(e);return t===null?0:Uy(e,t)}function C4(e){if(x4(e))return!0;if(e.bonus)return x4(Xy(e));let t=Jy(e);return t.length===0||t.some(e=>e.every(x4))}function w4(e){let t=Xy(e),n=Gy(t),r=qy(n),i=r.indexOf(t);if(i<r.length-1)return r[i+1];for(let e of Wy){if(!e.apres.some(e=>e.includes(n.numero)))continue;let t=qy(e)[0];if(C4(t))return t}return Ky.find(e=>C4(e)&&!x4(e))}function T4(e,t){let n=b4(e);if(n===null||t<n){y4={...y4,[e.id]:{meilleurTemps:t,empreinte:_4(e)}};try{localStorage.setItem(m4,JSON.stringify(y4))}catch{}}return n}var E4=`traversee.aideVue4`;function D4(){try{return localStorage.getItem(E4)===`1`}catch{return!1}}function O4(){try{localStorage.setItem(E4,`1`)}catch{}}var k4=`traversee.toursVus`;function A4(e){try{return JSON.parse(localStorage.getItem(k4)??`[]`).includes(e)}catch{return!1}}function j4(e){try{let t=JSON.parse(localStorage.getItem(k4)??`[]`);t.includes(e)||localStorage.setItem(k4,JSON.stringify([...t,e]))}catch{}}var M4=`traversee.bateaux.v1`,N4=[`classique`,`eclaireur`,`galion`];function P4(e){if(e===`classique`)return!0;let t=Ky.find(e=>(e.chapitre??1)===5);if(t&&C4(t))return!0;let n=Ny.find(t=>t.id===(e===`eclaireur`?`cotre`:`galion`));return!!n&&x4(n)}function F4(e,t=Ny){let n=e.bateau??`classique`;if(e.equipage)return[n];let r=e.chapitre??1,i=x4(e),a=N4.filter(e=>e===n&&r!==5||e===`classique`&&r!==1||(i||r===5)&&P4(e)),o=a.includes(n)?n:a.find(e=>e!==`classique`)??`classique`;return[o,...a.filter(e=>e!==o)]}function I4(e){try{return JSON.parse(localStorage.getItem(M4)??`{}`)[e]??null}catch{return null}}function L4(e,t){try{let n=JSON.parse(localStorage.getItem(M4)??`{}`);n[e]=t,localStorage.setItem(M4,JSON.stringify(n))}catch{}}var R4=`modulepreload`,z4=function(e,t){return new URL(e,t).href},B4={},V4={},H4=function(e){return e.pathname.endsWith(`.css`)},U4=function(e,t,n){if(t in e)return e[t];let r=n();if(!r){e[t]=void 0;return}let i=r.then(()=>{e[t]=void 0},n=>{throw delete e[t],n});return e[t]=i,i},W4=function(e,t,n){let r=Promise.resolve();if(t&&t.length>0){let e,i=document.querySelector(`meta[property=csp-nonce]`),a=i?.nonce||i?.getAttribute(`nonce`);function o(e){return Promise.all(e.map(e=>Promise.resolve(e).then(e=>({status:`fulfilled`,value:e}),e=>({status:`rejected`,reason:e}))))}function s(e){return import.meta.resolve?new URL(import.meta.resolve(e)):new URL(e,import.meta.url)}r=o(t.map(t=>{t=z4(t,n);let r=s(t),i=H4(r);return U4(B4,r.href,()=>{if(e===void 0){e={all:new Set,styles:new Set};let t=document.getElementsByTagName(`link`);for(let n=t.length-1;n>=0;n--){let r=t[n];e.all.add(r.href),r.rel===`stylesheet`&&e.styles.add(r.href)}}let t=i?e.styles:e.all,n=i?V4[r.href]:void 0;if(!n&&t.has(r.href))return;let o=document.createElement(`link`);if(o.rel=i?`stylesheet`:R4,i||(o.as=`script`),o.crossOrigin=``,o.href=r.href,a&&o.setAttribute(`nonce`,a),n&&delete V4[r.href],n?.isConnected?n.replaceWith(o):document.head.appendChild(o),i)return new Promise((e,t)=>{let n=i=>{o.removeEventListener(`load`,n),o.removeEventListener(`error`,n),i.type===`error`?(V4[r.href]=o,t(Error(`Unable to preload CSS for ${r}`))):e(i)};o.addEventListener(`load`,n),o.addEventListener(`error`,n)})})}).filter(e=>e!==void 0))}function i(e){let t=new Event(`vite:preloadError`,{cancelable:!0});if(t.payload=e,window.dispatchEvent(t),!t.defaultPrevented)throw e}return r.then(t=>{for(let e of t||[])e.status===`rejected`&&i(e.reason);return e().catch(i)})};function J(e){return document.getElementById(e)}var G4=J(`scene`),K4=J(`hud`),q4=J(`chrono`),J4=J(`fleche`),Y4=J(`distance`),X4=J(`info-bouees`),Z4=J(`info-vent`),Q4=J(`fleche-vent`),$4=J(`info-maree`),e3=J(`niveau-maree`),t3=J(`sens-maree`),n3=J(`compteur`),r3=J(`compteur-valeur`),i3=J(`compteur-arc`),a3=J(`page-liste`),o3=J(`liste-niveaux`),s3=J(`liste-contenu`),c3=J(`liste-espace`);function l3(){c3.style.height=`${Math.max(0,s3.offsetHeight-a3.clientHeight)}px`}new ResizeObserver(l3).observe(s3),window.addEventListener(`resize`,l3);function u3(){s3.style.transform=`translate3d(0, ${-a3.scrollTop}px, 0)`}var d3=new T_,f3=J(`ecran-debut`),p3=J(`ecran-arrivee`),m3=J(`etoiles-arrivee`),h3=J(`temps-final`),g3=J(`meilleur-temps`),_3=J(`objectif-suivant`),v3=J(`bouton-suivant`),y3=J(`decompte`),b3=J(`voile-ecran`),x3=new Td({canvas:G4,antialias:!0,powerPreference:`high-performance`}),S3=Math.min(window.devicePixelRatio,1.4),C3=Number(localStorage.getItem(`traversee.resolution.v1`)),w3=C3>0?Math.min(S3,C3+.2):S3;x3.setPixelRatio(w3),x3.outputColorSpace=Ue,x3.toneMapping=7,x3.toneMappingExposure=1.05;var T3=new Gn,E3=new Wn(0xffffff,140,520);T3.fog=E3,T3.background=new z(cp.beau.ciel[2]);var D3=new Ms(0xffffff,1731240,1.1);T3.add(D3);var O3=new qs(0xffffff,2.4);O3.position.copy(lp).multiplyScalar(150),T3.add(O3);var k3=Wd(),A3=new Ws(60,1,.5,900),j3=new zp;T3.add(j3.objet);var M3=new tm;T3.add(M3.maillage);var N3=new dh;T3.add(N3.objet);var P3=new hh;T3.add(P3.objet);var F3=new a0;T3.add(F3.objet);var I3=rg();T3.add(I3);var L3=Ug();L3.visible=!1,T3.add(L3);var R3=new URLSearchParams(location.search).has(`duo`),z3=new Y_,B3=null,V3=null,H3=0,U3=[],W3=I3.getObjectByName(`fanion`),G3=I3.getObjectByName(`drapeau`);function K3(e){if(M3.coque(e),I3.userData.type!==e){for(let e of[I3,L3])T3.remove(e),y6(e);I3=rg(e),L3=Ug(e),L3.userData.role=`fantome-${e}`,L3.visible=!1,T3.add(I3,L3),W3=I3.getObjectByName(`fanion`),G3=I3.getObjectByName(`drapeau`)}}function q3(e,t=I3.userData.type){let n=e?`coequipier-${e}`:`fantome-${t}`;L3.userData.role!==n&&(T3.remove(L3),y6(L3),L3=e?rg(e):Ug(t),L3.userData.role=n,L3.visible=!1,T3.add(L3))}var J3=[],Y3=null;function X3(){for(let e of J3)T3.remove(e.objet),y6(e.objet),e.sillon&&(T3.remove(e.sillon.objet),e.sillon.liberer()),e.etiquette?.remove();J3.length=0}function Z3(e,t,n){let r=Ug(e);r.visible=!1,T3.add(r);let i=t?{x:t.etat.x,z:t.etat.z,cap:t.etat.cap}:{x:0,z:0,cap:0};J3.push({objet:r,lecteur:t,trace:n,vue:{...i},precedent:{...i},voilure:{vergues:0,foc:.5,plein:.6,pleinFoc:.6}})}function Q3(){let e=w8(),t=new Map;for(let n of[l6(n1(Y.id,e)),...p1(Y.id,e).map(e=>l6(e))]){if(!n)continue;let e=c6(n),r=t.get(e);(!r||n.temps<r.temps)&&t.set(e,n)}return t}function $3(e){let t=Y.parcours,n=Q3(),r=e&&!S8?c6(e):null;for(let[i,a]of n)i===r||e&&h1(e,a)||Z3(i,new X_(a,t.depart,X,t.arrivee,a4[i]),null)}var e6={classique:1,eclaireur:.92,galion:1.3};function t6(){return e6[I3.userData.type??`classique`]}var n6=new ch;T3.add(n6.objet);var r6=new qg;T3.add(r6.objet);function i6(){let e=window.innerWidth,t=window.innerHeight;x3.setSize(e,t,!1),A3.aspect=e/t,a6=A3.aspect<1?72:58,A3.fov=a6,A3.updateProjectionMatrix()}var a6=60;window.addEventListener(`resize`,i6),i6();var Y=Ny[0],X=Hy(Y.parcours),o6=av(Y),s6=Y.bateau??`classique`;function c6(e){return e?.bateau??Y.bateau??`classique`}function l6(e){return!e?.bateau||e.bateau===`classique`||e.versionBateaux===5||e.bateau===Y.bateau&&e.versionBateaux===void 0?e:null}function u6(e){s6=e,o6=a4[e],K3(e)}var d6=null,f6=null,Z=null,p6=null,m6=[],h6=null,g6=new Set,_6=[],v6=Hy(Ny[0].parcours);function y6(e){e.traverse(e=>{if(e instanceof V||e instanceof li){e instanceof V&&e.geometry.dispose();let t=Array.isArray(e.material)?e.material:[e.material];for(let e of t)e.userData.partage||(`map`in e&&e.map instanceof nn&&e.map.dispose(),e.dispose())}})}var b6=`beau`;function x6(e){let t=cp[e];dp(e),cg(e===`nuit`),O3.position.copy(lp).multiplyScalar(150),E3.color.setHex(t.ciel[2]),T3.background.setHex(t.ciel[2]),E3.near=t.brouillard[0]*o6.vision,E3.far=t.brouillard[1]*o6.vision,j3.ambiance(e),M3.ambiance(e),O3.color.setHex(t.soleil),O3.intensity=t.soleilForce,D3.color.setHex(t.ciel[1]),e===`nuit`&&D3.color.setHex(0x9aa8e8),D3.groundColor.setHex(t.mer.profond),D3.intensity=t.hemisphere,k3!==`A`&&(O3.color.lerp(new z(0xffc98a),.35),D3.groundColor.lerp(new z(6971328),.6),M3.uniforms.uStyle.value=1),mp(t.vagues),N3.objet.visible=e===`tempete`,P3.objet.visible=e===`beau`||e===`aube`||e===`couchant`,b6=e,document.querySelector(`meta[name="theme-color"]`)?.setAttribute(`content`,`#${new z(t.ciel[0]).getHexString()}`)}function S6(e){Y=e,X=Hy(e.parcours),v6=X,Z=e.equipage?`eclaireur`:null,p6=null,m6=[],h6=null,g6=new Set;let t=e.equipage?l1(e.id,w8(e)):null;if(t&&(p6=t.eclaireur,h6=t.galion,m6=g2(e,t.eclaireur,t.galion)),Z)o6=$y(Z),K3(Qy[Z]);else{let t=I4(e.id),n=F4(e,Ny);u6(t&&n.includes(t)?t:n[0])}q3(null),x6(iv(e)),d6&&(T3.remove(d6.groupe),y6(d6.groupe)),d6=Lh(e.parcours,e.equipage?5:0);let n=d6.repere.getObjectByName(`faisceau`);n&&iv(e)===`nuit`&&(n.visible=!0),T3.add(d6.groupe),f6&&(T3.remove(f6.groupe),f6.liberer()),f6=new r4(X,Y.parcours.iles.filter(e=>e.fort)),T3.add(f6.groupe),M3.rivages(e.parcours),$=M6(),fx=!1}function C6(e){Z=e,o6=$y(e),v6=Hy(Y.parcours),_6.length=0,X=e===`galion`?{...v6,leviersExternes:_6}:v6,K3(Qy[e]),q3(e===`galion`?`eclaireur`:h6?`galion`:null),x6(iv(Y)),f6&&(T3.remove(f6.groupe),f6.liberer()),f6=new r4(X,Y.parcours.iles.filter(e=>e.fort)),T3.add(f6.groupe),$=M6(),fx=!1}var Q=`liste`,$=M6(),w6=0,T6=1/60,E6=0,D6=0,O6=0,k6=!1,A6=new L1(G4);A6.mode=l0().direction;function j6(){let e=Y.parcours.depart;return Z?e2(Z,e):e}function M6(){let e=j6();return uf(e.x,e.z,e.cap)}function N6(e){let t=Math.floor(e/60);return`${t}:${(e-t*60).toFixed(1).padStart(4,`0`)}`}function P6(e){return[0,1,2].map(t=>t<e?Vf:`<span class="vide">${Vf}</span>`).join(``)}function F6(e){Q=e,a3.hidden=e!==`liste`,f3.hidden=e!==`debut`,p3.hidden=e!==`arrivee`,J(`ecran-relais`).hidden=e!==`relais`;let t=e===`course`||e===`depart`;K4.hidden=!t,n3.hidden=!t,J(`bouton-reglages-course`).hidden=!t,y3.hidden=e!==`depart`,J(`revoir`).hidden=e!==`revoir`,J(`tour`).hidden=e!==`tour`}function I6(e){b3.classList.add(`visible`),window.setTimeout(()=>{e(),b3.classList.remove(`visible`)},180)}function L6(e=null){S8=null,document.querySelector(`.aide-liste`).hidden=D4();let t=Ny.length*3,n=Ny.reduce((e,t)=>e+S4(t),0),r=Ny.filter(e=>x4(e)).length;J(`progression-etoiles`).innerHTML=`${Vf} ${n} / ${t}`,J(`progression-niveaux`).textContent=`${r} niveau${r>1?`x`:``} terminé${r>1?`s`:``} sur ${Ny.length}`,J(`barre-progression`).style.width=`${n/t*100}%`,M8(),fx=!1;let i=Ky.flatMap(e=>[e,...Yy(e)]),a=i.map(e=>({nom:e.nom,etoiles:S4(e),ouvert:C4(e),fini:x4(e),ancre:e.bonus?i.indexOf(Xy(e)):void 0,phare:e.id===`tempete`,liens:e.bonus?void 0:Jy(e).map(e=>i.indexOf(e[0])),cache:!C4(Ky.find(t=>Gy(t)===Gy(e)))})),o=Wy.map(e=>{let t=Ky.find(t=>Gy(t)===e);return{titre:`Chapitre ${e.rang} · ${e.nom}`,sousTitre:e.presentation,premiere:i.indexOf(t),ouvert:C4(t),route:e.route}}),s=rp(o3,a,o,e=>I6(()=>z6(i[e]))),c=i.findIndex((e,t)=>!e.bonus&&a[t].ouvert&&!a[t].fini);d3.construire(a,o,np(a,o),c,c>=0?i[c].bateau??`classique`:`classique`),F6(`liste`),l3();let l=e?o3.querySelectorAll(`.carte-niveau`)[i.findIndex(t=>t.id===e.id)]:void 0;if(l){let e=o3.offsetTop+l.offsetTop+29;a3.scrollTo({top:e+130-a3.clientHeight,behavior:`instant`})}else a3.scrollTop=s?o3.offsetTop+s.offsetTop+s.offsetHeight/2-a3.clientHeight/2:0}var R6=!0;function z6(e,t=!1){R6=!t,S8&&S8.niveau!==e.id&&(S8=null),S8||=j8(e),e.equipage&&(S8=null),document.querySelector(`.aide-debut`).hidden=D4(),e===Y&&d6||S6(e),e.equipage&&C6(`eclaireur`);let n=!!e.equipage&&p6!==null;J(`bouton-jouer`).hidden=n,J(`debut-equipage`).hidden=!n,J(`texte-jouer`).textContent=e.equipage?`Jouer l’éclaireur`:`Jouer`,J(`bouton-revoir-debut`).hidden=!!e.equipage||n1(e.id,w8(e))===null,J(`bouton-duo-debut`).hidden=!!e.equipage||!R3,$=M6(),fx=!1;let r=b4(e),i=Gy(e);J(`debut-numero`).textContent=e.bonus?`Île bonus · chapitre ${i.rang}`:`Niveau ${Ky.indexOf(e)+1} / ${Ky.length} · ${i.nom}`,J(`debut-nom`).textContent=e.nom,J(`debut-description`).textContent=e.description,J(`debut-etoiles`).innerHTML=P6(S4(e)),J(`debut-objectifs`).innerHTML=`<span class="objectif"><span class="etoiles-mini">${Vf.repeat(3)}</span> ${N6(e.etoiles.trois)}</span>`+(r===null?``:`<span class="objectif record">Record ${N6(r)}</span>`)+(e.equipage?`<span class="objectif equipage">${p6?`${g6.size>0?`Équipage avec ton ami`:`Ton équipage`} : éclaireur${g6.has(`eclaireur`)?` (ami)`:``} ${N6(p6.temps)}${h6?` · galion${g6.has(`galion`)?` (ami)`:``} ${N6(h6.temps)}`:``}`:`Manche 1 : l’éclaireur, tout seul`}</span>`:``)+(S8?`<span class="objectif defi">Défi à battre ${N6(S8.temps)}</span>`:``),q6(e),F6(`debut`),!e.bonus&&qy(i)[0]===e&&H6(i)}var B6=`traversee.histoires.v1`,V6=J(`ecran-histoire`);function H6(e,t=!1){let n=[];try{n=JSON.parse(localStorage.getItem(B6)??`[]`)}catch{}if(!t&&n.includes(e.numero))return;J(`histoire-chapitre`).textContent=`Chapitre ${e.rang} · ${e.nom}`,J(`histoire-titre`).textContent=e.histoire.titre,J(`histoire-texte`).replaceChildren(...e.histoire.texte.map(e=>{let t=document.createElement(`p`);return t.textContent=e,t}));let r=J(`histoire-note`);r.hidden=!e.histoire.note,r.textContent=e.histoire.note??``,V6.hidden=!1;try{localStorage.setItem(B6,JSON.stringify([...n.filter(t=>t!==e.numero),e.numero]))}catch{}}J(`histoire-continuer`).addEventListener(`click`,()=>{V6.hidden=!0});var U6={classique:`La Mouette`,eclaireur:`Éclaireur`,galion:`Galion`},W6=new Map;function G6(e){let t=W6.get(e);if(t)return t;let n=new Gn;n.add(new Ms(0xffffff,0x9ab8d0,1.8));let r=new qs(0xffffff,2.4);r.position.set(6,10,-4),n.add(r);let i=rg(e);i.traverse(e=>{e.name===`ombre`&&(e.visible=!1)}),n.add(i);let a=new or().setFromObject(i),o=a.getCenter(new L),s=a.getSize(new L).length()/2,c=new Ws(28,160/120,.1,1e3);c.position.copy(o).add(new L(.75,.3,-1).normalize().multiplyScalar(s*2.9)),c.lookAt(o);let l=new on(160,120,{samples:4});l.texture.colorSpace=Ue;let u=x3.getClearColor(new z),d=x3.getClearAlpha();x3.setRenderTarget(l),x3.setClearColor(0,0),x3.clear(),x3.render(n,c);let f=new Uint8Array(76800);x3.readRenderTargetPixels(l,0,0,160,120,f),x3.setRenderTarget(null),x3.setClearColor(u,d),l.dispose(),y6(i);let p=document.createElement(`canvas`);p.width=160,p.height=120;let m=p.getContext(`2d`),h=m.createImageData(160,120);for(let e=0;e<120;e++)h.data.set(f.subarray((119-e)*160*4,(120-e)*160*4),e*160*4);m.putImageData(h,0,0);let g=p.toDataURL(`image/png`);return W6.set(e,g),g}function K6(e,t,n){let r=F4(t,Ny),i=t===Y?Q3():new Map;e.replaceChildren(...[`eclaireur`,`classique`,`galion`].filter(e=>r.includes(e)).map(e=>{let t=document.createElement(`button`);t.type=`button`;let r=document.createElement(`img`);r.src=G6(e),r.alt=``;let a=document.createElement(`span`);a.textContent=U6[e],t.append(r,a);let o=i.get(e);if(o){let e=document.createElement(`small`);e.textContent=N6(o.temps),t.append(e)}return t.classList.toggle(`pris`,e===s6),t.addEventListener(`click`,()=>n(e)),t}))}function q6(e){let t=J(`choix-bateau`);t.hidden=F4(e,Ny).length<2,t.hidden||K6(t,e,t=>{t!==s6&&(L4(e.id,t),u6(t),fx=!1,q6(e))})}var J6={toucher:`Touche l’écran à gauche pour tourner à gauche, à droite pour tourner à droite. Reste appuyé pour tourner plus fort, lâche pour aller tout droit.`,glisser:`Pose le pouce n’importe où, puis glisse-le à gauche ou à droite pour tourner : un peu pour corriger, jusqu’au bord de l’écran pour tourner à fond. Lâche, ou reviens à ton point de départ, pour aller tout droit.`},Y6={toucher:`Touche l’écran à gauche ou à droite pour tourner.`,glisser:`Pose le pouce, puis glisse-le à gauche ou à droite pour tourner.`};function X6(){let e=l0().direction;J(`aide-debut`).innerHTML=`<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M3 16l5-4.5v9zM29 16l-5-4.5v9z" fill="#2a86d8"/><circle cx="16" cy="16" r="7" fill="url(#bonbon-bleu)" stroke="#1d5f9e" stroke-width="1.4"/><circle cx="13.6" cy="13.4" r="2" fill="#fff" opacity=".7"/></svg><span>${Y6[e]}</span>`,J(`aide-liste`).textContent=J6[e]+(e===`glisser`?` Glisse le doigt en haut de l’écran pour regarder autour de toi.`:``)+` Au clavier : ← → (ou Q / D). Pour changer de façon de tourner : Réglages.`}X6();function Z6(e=!1){F3.arreter(),T5=!D4()&&!V8,O4(),!Z&&!V8&&u6(s6),z3=new Y_;let t=S8?S8.gestes.length>0?{temps:S8.temps,gestes:S8.gestes,bateau:S8.bateau}:null:l6(n1(Y.id,w8())),n=Y.parcours;if(_6.length=0,V3=null,vb.length=0,H3=0,Z===`galion`&&p6?(V3=new p2(`eclaireur`,p6,e2(`eclaireur`,n.depart),v6,n.arrivee),B3=V3,Ib={fantome:p6,nom:`L’éclaireur`}):Z===`eclaireur`&&h6?(V3=new p2(`galion`,h6,e2(`galion`,n.depart),{...v6,leviersExternes:_6},n.arrivee),B3=V3,Ib={fantome:h6,nom:`Le galion`}):t&&!Z?(B3=new X_(t,n.depart,X,n.arrivee,a4[c6(t)]),q3(null,c6(t)),Ib={fantome:t,nom:S8?`Ton ami`:`Ton record`}):(B3=null,Ib=null),X3(),Y3=Z?l1(Y.id,w8()):null,Z&&Y3){let e=h2(Y,Y3.eclaireur,Y3.galion),t=Z===`eclaireur`?e.eclaireur:e.galion;Z3(Qy[Z],new V1(t),null)}!Z&&!V8&&$3(Ib?.fantome??null);let r=J(`info-bateau`);r.hidden=!Z,r.textContent=Z===`galion`?`Galion`:`Éclaireur`;let i=mb();J(`bouton-changer-bateau`).hidden=i===null,i&&(J(`nom-autre-bateau`).textContent=i===`galion`?`Galion`:`Éclaireur`),m8(!1),Fb=null,$=M6(),w6=0,E6=0,e5=0,A6.reinitialiser(),O6=0,Z4.hidden=!X.vent,$4.hidden=!X.maree,X4.hidden=X.bouees.length===0,q4.textContent=N6(0),p5=!1,ub=0,e?rb():F6(`depart`)}var Q6=5.5,$6=3.5,eb=null,tb={x:0,z:0,rayon:100},nb={pres:0,loin:0,camera:0};function rb(){let e=Y.parcours;tb=X1([e.depart,e.arrivee,xb(e.arrivee),...e.iles,...e.rochers,...e.bouees??[],...e.hautsFonds??[],...e.portes??[]]),eb=new Q1(tb,A4(Y.id)?$6:Q6,e.depart),nb={pres:E3.near,loin:E3.far,camera:A3.far},A3.far=1600,A3.updateProjectionMatrix(),J(`tour-nom`).textContent=Y.nom,F6(`tour`)}function ib(){eb&&(eb=null,j4(Y.id),E3.near=nb.pres,E3.far=nb.loin,A3.far=nb.camera,A3.updateProjectionMatrix(),ab(cx,lx),gx=Cx.cap,_x=px*t6(),vx=mx*t6()**1.5,fx=!0,F6(`depart`))}function ab(e,t){let n=-Math.sin(Cx.cap),r=-Math.cos(Cx.cap),i=t6();e.set(Cx.x-n*px*i,mx*i**1.5,Cx.z-r*px*i),t.set(Cx.x+n*hx,1.5,Cx.z+r*hx)}var ob=new L,sb=new L;function cb(e){if(!eb)return;ab(ob,sb),eb.cadrer(A3,e,ob,sb);let t=eb.hauteur;E3.near=nb.pres+(Math.max(nb.pres,420)-nb.pres)*t,E3.far=nb.loin+(Math.max(nb.loin,1100)-nb.loin)*t,Math.abs(A3.fov-a6)>.05&&(A3.fov=a6,A3.updateProjectionMatrix()),eb.fini&&ib()}var lb=1.8,ub=0;function db(e){ub+=e;let t=lb-ub,n=t>1.2?`3`:t>.6?`2`:`1`;if(y3.textContent!==n&&(y3.textContent=n,y3.dataset.chiffre=n,y3.classList.remove(`tic`),y3.offsetWidth,y3.classList.add(`tic`),N0(`tic`)),t<=0){F6(`course`);let e=r6.tirer(I3.userData.type??`classique`,Cx.x,Cx.z,Cx.cap,sx.elapsedTime);for(let t=0;t<e;t++)window.setTimeout(()=>N0(`canon`),t*Kg*1e3);N0(`partez`),a5=sx.elapsedTime,N0(`voiles`),pb(Z===`eclaireur`?`Éclaireur, en route !`:Z===`galion`?`Galion, en route !`:`Partez !`,!0)}}var fb=J(`bandeau`);function pb(e,t=!1){fb.textContent=e,fb.classList.toggle(`depart`,t),fb.classList.remove(`montre`),fb.offsetWidth,fb.classList.add(`montre`)}function mb(){return Z===`galion`?`eclaireur`:Z===`eclaireur`&&p6?`galion`:null}function hb(e){I6(()=>{C6(e),Z6()})}function gb(){J(`relais-temps`).textContent=N6(w6);let e=X.leviers?.length??0,t=m6.find(e=>e!==void 0),n=(X.leviers??[]).every(e=>e.porte===void 0);J(`relais-aide`).textContent=e===0?``:t===void 0?n?`Tu n’as pas sonné la cloche : le galion devra se débrouiller.`:`Tu n’as pas touché le levier : la chaîne restera fermée pour le galion.`:n?`Cloche sonnée à ${N6(t)} : le galion doit en profiter !`:`Chaîne ouverte à ${N6(t)} : le galion peut passer… s’il arrive à temps !`,F6(`relais`),m5=sx.elapsedTime+3,N0(`arrivee`)}function _b(){if(!V3)return null;let e=V3.etat,t={x:e.x,z:e.z,cap:e.cap,vitesse:e.vitesse};for(vb.length=0;!V3.arrive;)V3.pas(T6),vb.push({x:e.x,z:e.z,cap:e.cap,vitesse:e.vitesse});let n=V3.aBonPort?e.temps:null;return V3.aBonPort||(vb.length=0),yb=0,bb=V3.etat.leviers.slice(),V3.role===`eclaireur`&&(m6=bb,_6.length=0,_6.push(...m6)),vb.length>0&&Object.assign(e,t),n}var vb=[],yb=0,bb=[];function xb(e){let t=If(e);return{x:t.cx,z:t.cz,rayon:Ff.anneau+Ff.bras*1.3}}var Sb=null,Cb=0,wb=new L,Tb=!1,Eb=0,Db=.6;function Ob(e){let t=window.innerHeight,n=window.innerWidth,r=document.querySelector(`.fiche-arrivee`)?.getBoundingClientRect(),i=[J(`fin-principaux`),J(`fin-equipage`)].find(e=>!e.hidden)?.getBoundingClientRect(),a=r&&r.height>0?r.bottom:t*.3,o=i&&i.height>0?i.top:t*.85,s=Math.max(t*.25,o-a),c=t/2/Math.tan(Lt.degToRad(A3.fov)/2),l=e*Math.sin(Db)+14*Math.cos(Db),u=Math.max(l*c/(s*.46),e*c/(n*.47));return{recul:u*Math.cos(Db),hauteur:u*Math.sin(Db)+4,decalage:t/2-(a+o)/2}}var kb=Math.PI*2/50;window.addEventListener(`pointerdown`,()=>{(Q===`arrivee`||Q===`relais`)&&(Tb=!0)},{capture:!0});function Ab(e,t,n){if(!Sb){let n=bh(Y.parcours.arrivee,t),r=Math.hypot(n.x-e.x,n.z-e.z),i={x:-Math.sin(e.cap),z:-Math.cos(e.cap)},a={x:-Math.sin(n.cap),z:-Math.cos(n.cap)};Sb={p:[{x:e.x,z:e.z},{x:e.x+i.x*r*.45,z:e.z+i.z*r*.45},{x:n.x-a.x*r*.4,z:n.z-a.z*r*.4},{x:n.x,z:n.z}],duree:Math.min(10,Math.max(2.5,2*r*1.15/Math.max(1,e.vitesse))),t:0,cap:n.cap},Cb=0,Tb=!1}Sb.t=Math.min(Sb.duree,Sb.t+n);let r=Sb.t/Sb.duree,i=1-(1-r)**2,[a,o,s,c]=Sb.p,l=1-i;e.x=l*l*l*a.x+3*l*l*i*o.x+3*l*i*i*s.x+i*i*i*c.x,e.z=l*l*l*a.z+3*l*l*i*o.z+3*l*i*i*s.z+i*i*i*c.z;let u=3*l*l*(o.x-a.x)+6*l*i*(s.x-o.x)+3*i*i*(c.x-s.x),d=3*l*l*(o.z-a.z)+6*l*i*(s.z-o.z)+3*i*i*(c.z-s.z),f=Math.hypot(u,d);e.cap=f>.001?Math.atan2(-u,-d):Sb.cap,e.vitesse=f*2*(1-r)/Sb.duree}function jb(e,t,n){e.vitesse=Math.max(0,e.vitesse*Math.exp(-1.2*n)-4*n),e.x+=-Math.sin(e.cap)*e.vitesse*n,e.z+=-Math.cos(e.cap)*e.vitesse*n;for(let n of X.obstacles){let r=e.x-n.x,i=e.z-n.z,a=Math.hypot(r,i),o=n.rayon+t;a<o&&a>1e-6&&(e.x=n.x+r/a*o,e.z=n.z+i/a*o,e.vitesse=0)}}function Mb(e){if(!V3||!V3.arrive)return;let t=V3.etat;if(vb.length>0)for(yb+=e;yb>=T6&&vb.length>0;)yb-=T6,Object.assign(t,vb.shift());else V3.aBonPort&&jb(t,$y(V3.role).rayonBateau,e)}function Nb(){if(m5=sx.elapsedTime+3.5,Fb=z3.terminer(w6,w8()),!Z&&s6!==(Y.bateau??`classique`)&&(Fb.bateau=s6,Fb.versionBateaux=5),Z&&g6.delete(Z),Z===`eclaireur`){if(p6=Fb,m6=$.leviers.slice(),!h6){gb();return}let e=_b();e!==null&&(h6={...h6,temps:e},u1(Y.id,{temps:_2(w6,e),empreinte:Fb.empreinte,eclaireur:Fb,galion:h6})),Pb(e===null?null:_2(w6,e),{eclaireur:w6,galion:e})}else if(Z===`galion`&&p6){h6=Fb;let e=_b();if(e===null){Pb(null,{eclaireur:null,galion:w6});return}p6={...p6,temps:e},u1(Y.id,{temps:_2(e,w6),empreinte:Fb.empreinte,eclaireur:p6,galion:Fb}),Pb(_2(e,w6),{eclaireur:e,galion:w6})}else o1(Y.id,Fb),m1(Y.id,Fb,c6(Fb)),Pb(w6)}function Pb(e,t){let n=e===null?b4(Y):T4(Y,e),r=e===null?0:Uy(Y,e);m3.innerHTML=[0,1,2].map(e=>`<span class="${e<r?`gagnee`:`vide`}" style="animation-delay:${1.55+e*.22}s">${Vf}</span>`).join(``),m3.setAttribute(`aria-label`,`${r} étoile${r>1?`s`:``} sur 3`),h3.textContent=e===null?`—`:N6(e);let i=J(`detail-equipage`);if(i.hidden=!t,t&&(i.textContent=`Éclaireur ${t.eclaireur===null?`bloqué`:N6(t.eclaireur)} · Galion ${t.galion===null?`bloqué`:N6(t.galion)}`),e===null){let e=t?.eclaireur===null;J(`titre-arrivee`).textContent=e?`L’éclaireur n’arrive pas !`:`Le galion est bloqué !`,g3.textContent=n===null?``:`Ton record : ${N6(n)}`,g3.classList.remove(`record`),_3.textContent=e?`Le galion l’a trop gêné. Rejoue l’éclaireur, ou laisse-lui de la place.`:`La chaîne était fermée quand il est arrivé. Ouvre-la plus tôt, ou rejoue le galion.`}else{let t=n===null||e<n;if(g3.textContent=n===null?`Premier temps sur ce niveau !`:e<n?`Nouveau record ! Avant : ${N6(n)}`:`Ton record : ${N6(n)}`,g3.classList.toggle(`record`,t),J(`titre-arrivee`).textContent=r===3?`Parfait !`:t&&n!==null?`Record !`:`Arrivé !`,n!==null&&e<n||r===3){let{departs:e,centre:t}=Sh(Y.parcours.arrivee);F3.lancer(e,t,7)}_3.textContent=r<3?`Pour 3 étoiles : moins de ${N6(Y.etoiles.trois)}`:``}if(S8&&e!==null){let t=Math.abs(e-S8.temps).toFixed(1).replace(`.`,`,`),n=e<S8.temps;J(`titre-arrivee`).textContent=n?`Défi gagné !`:`Défi perdu…`,_3.textContent=n?`Tu bats ton ami de ${t} s !`:`Il te manque ${t} s. Rejoue !`}if(e===null)N0(`rate`);else{N0(`arrivee`);for(let e=0;e<r;e++)window.setTimeout(()=>N0(`etoile`,1,e),(1.75+e*.22)*1e3)}let a=w4(Y),o=!!a&&C4(a);v3.hidden=!o,J(`bouton-revoir`).hidden=!1,J(`fin-equipage`).hidden=!Z,J(`bouton-reessayer`).hidden=!!Z,J(`fin-principaux`).hidden=!!Z&&!o,J(`bouton-defier`).hidden=S8!==null||Z!==null,J(`bouton-envoyer-equipage`).hidden=!Z||!p6,F6(`arrivee`)}J(`bouton-jouer`).addEventListener(`click`,()=>Z6(R6));var Fb=null,Ib=null,Lb=null,Rb=new Y1,zb=0xff7a52,Bb=0xbfe9ff,Vb=0xd8c4ff,Hb=.8;function Ub(){if(!Fb)return;i8();let e=Y.parcours,t=Z&&p6?h2(Y,p6,Ib?h6:null):null,n=t?Z===`eclaireur`?t.eclaireur:t.galion:z1(Fb,j6(),X,e.arrivee,a4[c6(Fb)]),r=Ib?t?Z===`eclaireur`?t.galion:t.eclaireur:z1(Ib.fantome,e.depart,X,e.arrivee,a4[c6(Ib.fantome)]):null;t||(K3(c6(Fb)),q3(null,c6(Ib?.fantome)));let i=[...r?[new W1(r,Bb,1.1,X.obstacles)]:[],new W1(n,zb,1.4,X.obstacles)];for(let e of i)T3.add(e.objet);X3();let a=[];if(Z&&Y3&&r8===`arrivee`){let e=h2(Y,Y3.eclaireur,Y3.galion),t=e.eclaireur,n=e.galion;a.push(t,n),Z===`eclaireur`?Z3(`eclaireur`,null,t):Z3(`galion`,null,n);for(let e of J3)e.sillon=new W1(e.trace,Vb,.9,X.obstacles),T3.add(e.sillon.objet)}!Z&&Kb&&Xb(r),Lb={joueur:n,fantome:r,sillons:i,temps:0,vitesse:1,pause:!1,fin:Math.max(n.temps,r?.temps??0,...a.map(e=>e.temps),...Yb().map(e=>e.temps)),ensemble:G1([n,...r?[r]:[],...a,...Yb()]),record:a.length===2?Math.max(a[0].temps,a[1].temps):null,avant:{pres:E3.near,loin:E3.far,camera:A3.far}},E3.far=Math.max(E3.far,1100),E3.near=Math.max(E3.near,420),A3.far=1600,A3.updateProjectionMatrix(),Rb.reinitialiser();let o=r8===`debut`?`Ton record`:`Cette course`;J(`revoir-nom-joueur`).textContent=o,J(`revoir-temps-joueur`).textContent=N6(n.temps),Wb(J(`etiquette-joueur`),o,n),J(`revoir-legende-fantome`).hidden=!r,J(`etiquette-fantome`).hidden=!r,Ib&&r&&(J(`revoir-nom-fantome`).textContent=Ib.nom,J(`revoir-temps-fantome`).textContent=N6(r.temps),Wb(J(`etiquette-fantome`),Ib.nom===`Ton ami`?`Ami`:Ib.nom===`Ta 2e course`?`2e course`:Z===`galion`?`Éclaireur`:Z===`eclaireur`?`Galion`:`Record`,r)),J(`revoir-legende-record`).hidden=Lb.record===null,Lb.record!==null&&(J(`revoir-temps-record`).textContent=N6(Lb.record)),Qb(),t8(),Zb(),n8(),F6(`revoir`)}function Wb(e,t,n){if(e.textContent=t,!n.arrive)return;let r=document.createElement(`b`);r.textContent=N6(n.temps),e.append(` `,r)}var Gb=`traversee.replayTous`,Kb=(()=>{try{return localStorage.getItem(Gb)===`1`}catch{return!1}})(),qb=5,Jb=0xd8c4ff;function Yb(){return J3.flatMap(e=>e.trace?[e.trace]:[])}function Xb(e){if(!Fb)return;let t=Y.parcours,n=w8(),r=j8(Y),i=[l6(n1(Y.id,n)),...p1(Y.id,n).map(e=>l6(e)),r&&r.gestes.length>0?{temps:r.temps,gestes:r.gestes,bateau:r.bateau}:null].filter(e=>e!==null),a=[Fb,...e&&Ib?[Ib.fantome]:[]];for(let e of i){if(J3.length>=qb)break;if(a.some(t=>h1(t,e)))continue;a.push(e);let n=c6(e),r=z1(e,t.depart,X,t.arrivee,a4[n]);Z3(n,null,r);let i=J3[J3.length-1];i.sillon=new W1(r,Jb,.7,X.obstacles),T3.add(i.sillon.objet);let o=document.createElement(`span`);o.className=`etiquette-bateau precedent`,o.textContent=N6(e.temps),J(`revoir`).append(o),i.etiquette=o}}function Zb(){let e=J(`revoir-tous`);e.hidden=!!Z,e.classList.toggle(`actif`,Kb),e.setAttribute(`aria-pressed`,String(Kb)),e.setAttribute(`aria-label`,Kb?`Montrer un seul fantôme`:`Montrer tous les fantômes`)}function Qb(){let e=Lb?.vitesse===2;J(`revoir-vitesse`).classList.toggle(`actif`,e),J(`revoir-vitesse-pastille`).hidden=!e,J(`revoir-vitesse`).setAttribute(`aria-label`,e?`Vitesse normale`:`Accélérer`)}var $b=J(`revoir-pause`).innerHTML,e8=`<svg class="icone-blanche" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 5.6c0-1.2 1.3-1.9 2.3-1.3l10 6.4c.9.6.9 2 0 2.6l-10 6.4c-1 .6-2.3-.1-2.3-1.3z"/></svg>`;function t8(){let e=!!Lb?.pause;J(`revoir-pause`).innerHTML=e?e8:$b,J(`revoir-pause`).setAttribute(`aria-label`,e?`Reprendre`:`Pause`)}function n8(){J(`revoir-verdict`).hidden=!0,J(`revoir-fin`).hidden=!0,J(`revoir-bas`).hidden=!1,J(`revoir`).classList.remove(`fini`)}J(`revoir-tous`).addEventListener(`click`,()=>{let e=Lb;if(e&&!Z){Kb=!Kb;try{localStorage.setItem(Gb,Kb?`1`:`0`)}catch{}X3(),Kb&&Xb(e.fantome),e.fin=Math.max(e.joueur.temps,e.fantome?.temps??0,...Yb().map(e=>e.temps)),e.ensemble=G1([e.joueur,...e.fantome?[e.fantome]:[],...Yb()]),Zb()}});var r8=`arrivee`;J(`bouton-revoir-debut`).addEventListener(`click`,()=>{let e=l6(n1(Y.id,w8()));if(!e)return;let t=l6(a1(Y.id,w8())),n=j8(Y),r=n&&n.gestes.length>0&&(!t||n.temps<t.temps)?{fantome:{temps:n.temps,gestes:n.gestes,bateau:n.bateau},nom:`Ton ami`}:t?{fantome:t,nom:`Ta 2e course`}:null;Fb=e,Ib=r,r8=`debut`,I6(Ub)});function i8(){if(Lb){X3();for(let e of Lb.sillons)T3.remove(e.objet),e.liberer();E3.near=Lb.avant.pres,E3.far=Lb.avant.loin,A3.far=Lb.avant.camera,A3.updateProjectionMatrix(),Lb=null}}function a8(){I6(()=>{i8(),Z||u6(s6),fx=!1,F6(r8)})}function o8(e){if(Z&&e.fantome)return e.fantome.arrive?`Ton équipage : ${N6(_2(e.fantome.temps,e.joueur.temps))}`+(e.record===null?``:` · record d’avant : ${N6(e.record)}`):`Le galion est resté bloqué`;if(!e.fantome||!Ib)return`Ta course : ${N6(e.joueur.temps)}`;let t=Math.abs(e.joueur.temps-e.fantome.temps).toFixed(2).replace(`.`,`,`);if(r8===`debut`)return Math.abs(e.joueur.temps-e.fantome.temps)<.005?`Égalité parfaite !`:e.joueur.temps<e.fantome.temps?`Ton record gagne de ${t} s`:`${Ib.nom} gagne de ${t} s`;let n=Ib.nom===`Ton ami`?`ton ami`:`ton record`;return Math.abs(e.joueur.temps-e.fantome.temps)<.005?`Égalité parfaite !`:e.joueur.temps<e.fantome.temps?`Tu bats ${n} de ${t} s`:`${n===`ton ami`?`Ton ami`:`Ton record`} a encore ${t} s d’avance`}var s8=new L;function c8(e){return s8.set(e.x,9,e.z).project(A3),s8.z>=1||Math.abs(s8.x)>1.1||Math.abs(s8.y)>1.1?null:{x:(s8.x+1)/2*window.innerWidth,y:(1-s8.y)/2*window.innerHeight}}function l8(e,t){e.style.visibility=t?`visible`:`hidden`,t&&(e.style.transform=`translate(${t.x.toFixed(1)}px, ${t.y.toFixed(1)}px) translate(-50%, -100%)`)}var u8=J(`etiquette-coequipier`),d8=J(`bouton-mon-bateau`),f8=new L,p8=!1;function m8(e){p8=e,d8.hidden=!e}u8.addEventListener(`click`,()=>m8(!p8)),d8.addEventListener(`click`,()=>m8(!1));function h8(){return p8&&H8()&&(Q===`depart`||Q===`course`)}function g8(){let e=H8()&&(Q===`depart`||Q===`course`);!e&&!d8.hidden&&m8(!1);let t=e;if(u8.hidden=!t,!t)return;let n=Z===`galion`?`eclaireur`:`galion`,r=V8?.course?`Ton ami`:n===`eclaireur`?`Éclaireur`:`Galion`,i=!V8?.course&&g6.has(n),a=String(L3.userData.role??``),o=a.startsWith(`coequipier-`)?a.slice(11):n,s=window.innerWidth,c=window.innerHeight;f8.set(wx.x,7,wx.z).applyMatrix4(A3.matrixWorldInverse),s8.set(wx.x,7,wx.z).project(A3);let l=f8.z<0,u=l&&Math.abs(s8.x)<=.9&&Math.abs(s8.y)<=.85,d=``;if(u){let e=(s8.x+1)/2*s,t=(1-s8.y)/2*c;u8.style.transform=`translate(${e.toFixed(1)}px, ${t.toFixed(1)}px) translate(-50%, -100%)`}else{let e=f8.x<0,t=l?Math.min(c-160,Math.max(140,(1-s8.y)/2*c)):c-160;d=e?`gauche`:`droite`,u8.style.transform=`translate(${e?10:s-10}px, ${t.toFixed(1)}px) translate(${e?`0`:`-100%`}, -50%)`}let f=`${o}|${r}|${i}|${d}`;u8.dataset.cle!==f&&(u8.dataset.cle=f,J(`coequipier-use`).setAttribute(`href`,`#icone-${o}`),J(`coequipier-nom`).textContent=r,J(`coequipier-ami`).hidden=!i,u8.classList.toggle(`gauche`,d===`gauche`),u8.classList.toggle(`droite`,d===`droite`),u8.setAttribute(`aria-label`,i?`${r} de ton ami`:r))}function _8(){let e=c8(Cx),t=Lb?.fantome?c8(wx):null;e&&t&&Math.abs(e.x-t.x)<130&&Math.abs(e.y-t.y)<26&&(t.y=e.y+26),l8(J(`etiquette-joueur`),e),Lb?.fantome&&l8(J(`etiquette-fantome`),t);let n=[e,t].filter(e=>e!==null);for(let e of J3){if(!e.etiquette)continue;let t=c8(e.vue),r=t&&n.some(e=>Math.abs(e.x-t.x)<56&&Math.abs(e.y-t.y)<22);l8(e.etiquette,r?null:t),t&&!r&&n.push(t)}}function v8(e,t){let n=Lb;if(!n)return;let r=n.vitesse;if(n.vitesse===1){let e=Math.abs(n.temps-n.joueur.temps);e<.8&&(r=.35+e/.8*.65)}n.pause||(n.temps=Math.min(n.temps+e*r,n.fin+Hb+30));let i=B1(n.joueur,n.temps);if(Object.assign($,{x:i.x,z:i.z,cap:i.cap,vitesse:i.vitesse,temps:Math.min(n.temps,n.joueur.temps),boueesPassees:i.boueesPassees}),Object.assign(Cx,{x:i.x,z:i.z,cap:i.cap}),O6=i.direction,n.fantome){let e=B1(n.fantome,n.temps);Object.assign(wx,{x:e.x,z:e.z,cap:e.cap})}n.sillons.forEach((e,r)=>e.montrer(n.temps,t,n.fantome&&r===0?wx:Cx));for(let e of J3){if(!e.trace)continue;let r=B1(e.trace,n.temps);Object.assign(e.vue,{x:r.x,z:r.z,cap:r.cap}),e.sillon?.montrer(n.temps,t,e.vue)}J(`revoir-chrono`).textContent=N6(Math.min(n.temps,n.fin));let a=J(`revoir-verdict`);if(n.temps>n.fin+Hb&&a.hidden){J(`revoir-verdict-texte`).textContent=o8(n),a.hidden=!1,J(`revoir-fin`).hidden=!1,J(`revoir-bas`).hidden=!0,J(`revoir`).classList.add(`fini`);let e=w4(Y);J(`revoir-suivant`).hidden=!e||!C4(e)}}J(`bouton-revoir`).addEventListener(`click`,()=>{r8=`arrivee`,I6(Ub)}),J(`revoir-fermer`).addEventListener(`click`,a8),J(`revoir-plan`).addEventListener(`click`,()=>Rb.planSuivant()),J(`revoir-vitesse`).addEventListener(`click`,()=>{Lb&&(Lb.vitesse=Lb.vitesse===1?2:1,Qb())}),J(`revoir-pause`).addEventListener(`click`,()=>{Lb&&(Lb.pause=!Lb.pause,t8())});function y8(e){let t=Lb;t&&(t.temps=Math.max(0,Math.min(t.fin,e)),n8())}J(`revoir-recommencer`).addEventListener(`click`,()=>{Lb&&(y8(0),Lb.pause=!1,t8(),Rb.reinitialiser())});function b8(){!Z&&!V8&&F4(Y,Ny).length>1?z6(Y,!0):Z6()}function x8(e){I6(()=>{i8(),fx=!1,e()})}J(`revoir-reessayer`).addEventListener(`click`,()=>x8(()=>{Z&&C6(Z),b8()})),J(`revoir-suivant`).addEventListener(`click`,()=>{let e=w4(Y);e&&x8(()=>z6(e))}),J(`revoir-niveaux`).addEventListener(`click`,()=>x8(()=>L6(Y))),G4.addEventListener(`click`,()=>{Q===`revoir`?Rb.planSuivant():Q===`tour`&&ib()}),window.addEventListener(`keydown`,e=>{Q===`revoir`&&e.key===`Escape`&&a8()});var S8=null;function C8(e){return e.equipage?{regles:3,parcours:e.parcours,equipage:3,bateaux:5}:e.bateau?{regles:3,parcours:e.parcours,bateau:e.bateau,bateaux:5}:{regles:3,parcours:e.parcours}}function w8(e=Y){return e1(C8(e))}function T8(e=Y){return $_(C8(e))}async function E8(e){try{let{Capacitor:t}=await W4(async()=>{let{Capacitor:e}=await import(`./dist-BSHs01r2.js`);return{Capacitor:e}},[],import.meta.url);if(t.isNativePlatform()){let{Share:t}=await W4(async()=>{let{Share:e}=await import(`./esm-T0hHaVnt.js`);return{Share:e}},__vite__mapDeps([0,1]),import.meta.url);await t.share({text:e,dialogTitle:`Défier un ami`});return}if(navigator.share){await navigator.share({text:e});return}}catch(e){if(e instanceof Error&&/cancel|abort/i.test(e.name+e.message))return}try{await navigator.clipboard.writeText(e),pb(`Message copié !`)}catch{pb(`Partage impossible`)}}J(`bouton-defier`).addEventListener(`click`,async()=>{let e=n1(Y.id,w8());if(!e)return;let t=await z_(Y.id,{...e,empreinte:T8()}),n=K_(Ny.indexOf(Y)+1,e.temps),r=location.protocol===`https:`&&location.hostname!==`localhost`&&window.top===window;await E8(`⛵ Défi Piracing ! Bats mon temps de ${N6(e.temps)} sur « ${Y.nom} ».\n`+(r?`Touche ce lien pour jouer contre mon bateau :\n${location.origin}${location.pathname}#defi=${t}\nOu ouvre Piracing, touche « Défi reçu » et tape le code ${n}`:`Ouvre Piracing, touche « Défi reçu » et tape le code ${n}\n(ou colle tout ce message pour jouer contre mon bateau : ${t})`))});function D8(){return location.protocol===`https:`&&location.hostname!==`localhost`&&window.top===window?`${location.origin}${location.pathname}`:null}function O8(){return Ny.flatMap(e=>{let t=n1(e.id,w8(e));return t?[{niveau:e.id,fantome:{...t,empreinte:T8(e)}}]:[]})}J(`bouton-partager-tout`).addEventListener(`click`,async()=>{let e=O8();if(e.length===0)return;let t=await B_(e),n=Ny.reduce((e,t)=>e+S4(t),0),r=D8(),i=e.length>1?`x`:``;await E8(`⛵ Défi Piracing ! Bats mes temps sur ${e.length} niveau${i} (★ ${n}).\n`+(r?`Touche ce lien : mes bateaux t’attendent sur chaque niveau.\n${r}#defi=${t}`:`Ouvre Piracing, touche « Défi reçu » et colle tout ce message.\n${t}`))});var k8=`traversee-defis-ami`,A8=new Map;function j8(e){let t=A8.get(e.id);return t&&t.empreinte===T8(e)?t:null}function M8(){let e=Ny.filter(e=>j8(e));J(`bandeau-ami`).hidden=e.length===0;let t=e.filter(e=>{let t=b4(e);return t!==null&&t<j8(e).temps}).length;J(`texte-ami`).textContent=`Défis de ton ami`,J(`score-ami`).textContent=`${t} / ${e.length} battu${t>1?`s`:``}`,J(`bouton-partager-tout`).hidden=O8().length===0}function N8(e,t){A8=new Map(t.map(e=>[e.niveau,e]));try{e?localStorage.setItem(k8,e):localStorage.removeItem(k8)}catch{}}J(`bouton-oublier-ami`).addEventListener(`click`,()=>{N8(null,[]),M8()});var P8=J(`fenetre-defi`),F8=J(`texte-defi`),I8=J(`erreur-defi`);async function L8(e){let t=H_(e);if(!t){let t=q_(e),n=t?Ny[t.numero-1]:void 0;return t?n?(I6(()=>{S8={niveau:n.id,temps:t.temps,empreinte:T8(n),gestes:[]},z6(n)}),null):`Ce niveau n’existe pas dans ta version du jeu.`:`Code introuvable : il ressemble à 12-4127.`}if(t.startsWith(`TRV3`)){let e=await G_(t);if(!e)return`Ce code d’équipage est abîmé.`;let n=Ny.find(t=>t.id===e.niveau);return n?e.empreinte===T8(n)?(I6(()=>R8(n,e)),null):`Cet équipage vient d’une autre version du niveau : mettez tous les deux le jeu à jour.`:`Ce niveau n’existe pas dans ta version du jeu.`}let n=await W_(t);if(!n)return`Ce code de défi est abîmé.`;if(t.startsWith(`TRV2`)){let e=n.filter(e=>{let t=Ny.find(t=>t.id===e.niveau);return t&&e.empreinte===T8(t)});return e.length===0?`Ces défis viennent d’une autre version du jeu : mettez tous les deux le jeu à jour.`:(N8(t,n),I6(()=>{L6(),pb(`${e.length} défi${e.length>1?`s`:``} reçu${e.length>1?`s`:``} !`)}),null)}let r=n[0],i=Ny.find(e=>e.id===r.niveau);return i?r.empreinte===T8(i)?(I6(()=>{S8=r,z6(i)}),null):`Ce défi vient d’une autre version du niveau : mettez tous les deux le jeu à jour.`:`Ce niveau n’existe pas dans ta version du jeu.`}function R8(e,t){S8=null,S6(e);let n=w8(e),r={temps:0,empreinte:n,gestes:t.eclaireur},i=t.galion?{temps:0,empreinte:n,gestes:t.galion}:null,a=v2(e,r,i);a.eclaireur===null?(z6(e),pb(`L’éclaireur de ton ami n’arrive pas : rejoue-le !`)):(r.temps=a.eclaireur,p6=r,m6=a.leviers,g6=new Set([`eclaireur`]),i&&a.galion!=null&&(i.temps=a.galion,h6=i,g6.add(`galion`)),z6(e),pb(h6?`Votre équipage : ${N6(a.equipage)} !`:`Ton ami a joué l’éclaireur : à toi le galion !`))}async function z8(){if(!p6)return;let e=await V_(Y.id,T8(),p6,h6),t=D8(),n=t?`${t}#defi=${e}`:null;await E8(`${h6?`⛵ Piracing : notre équipage sur « ${Y.nom} » ! Éclaireur ${N6(p6.temps)}, galion ${N6(h6.temps)}.\nÀ toi de rejouer l’un des deux bateaux pour gagner du temps.`:`⛵ Piracing : j’ai ouvert la route avec l’éclaireur sur « ${Y.nom} » (${N6(p6.temps)}).\nÀ toi de jouer le galion ! Le temps de l’équipage, c’est celui du dernier arrivé.`}\n`+(n?`Touche ce lien :\n${n}`:`Ouvre Piracing, touche « Défi reçu » et colle tout ce message.\n${e}`))}for(let e of[`bouton-envoyer-equipage`,`relais-envoyer`])J(e).addEventListener(`click`,()=>void z8());J(`bouton-defi-recu`).addEventListener(`click`,async()=>{F8.value=``,I8.textContent=``,P8.hidden=!1;try{let e=await navigator.clipboard.readText();H_(e)&&(F8.value=e)}catch{}F8.focus()}),J(`bouton-annuler-defi`).addEventListener(`click`,()=>P8.hidden=!0),J(`bouton-relever-defi`).addEventListener(`click`,async()=>{let e=await L8(F8.value);I8.textContent=e??``,e||(P8.hidden=!0)}),F8.addEventListener(`keydown`,e=>{e.key!==`Enter`||e.shiftKey||(e.preventDefault(),J(`bouton-relever-defi`).click())});try{let e=localStorage.getItem(k8);e&&W_(e).then(e=>{e&&A8.size===0&&(A8=new Map(e.map(e=>[e.niveau,e])),M8())})}catch{}function B8(){location.hash.includes(`defi=`)&&L8(decodeURIComponent(location.hash)).then(()=>history.replaceState(null,``,location.pathname))}B8(),window.addEventListener(`hashchange`,B8),J(`bouton-reessayer`).addEventListener(`click`,()=>{if(V8)return ix();I6(b8)});for(let e of[`bouton-galion`,`fin-galion`])J(e).addEventListener(`click`,()=>hb(`galion`));for(let e of[`relais-refaire`,`fin-eclaireur`])J(e).addEventListener(`click`,()=>hb(`eclaireur`));J(`debut-eclaireur`).addEventListener(`click`,()=>I6(()=>{C6(`eclaireur`),Z6(!0)})),J(`debut-galion`).addEventListener(`click`,()=>I6(()=>{C6(`galion`),Z6(!0)})),J(`bouton-changer-bateau`).addEventListener(`click`,()=>{let e=mb();e&&hb(e)}),v3.addEventListener(`click`,()=>{let e=w4(Y);e&&I6(()=>z6(e))}),J(`bouton-quitter`).addEventListener(`click`,()=>{Z8(!0),I6(L6)}),J(`bouton-recommencer`).addEventListener(`click`,()=>I6(b8)),document.querySelectorAll(`[data-retour-liste]`).forEach(e=>e.addEventListener(`click`,()=>{Z8(!0),I6(()=>L6(Y))}));var V8=null;J(`bouton-duo`).hidden=!R3;function H8(){return(Z!==null||V8?.course!=null)&&B3!==null}var U8={get etat(){return V8.course.etatAmi},arrive:!1,aBonPort:!1,pas(){}},W8=J(`fenetre-duo`),G8=J(`duo-texte`),K8=J(`duo-code`),q8=J(`duo-saisie`),J8=J(`duo-etat`);function Y8(e){if(Z8(!0),W8.hidden=!1,J8.textContent=``,K8.hidden=!e,q8.hidden=e,J(`duo-rejoindre`).hidden=e,e){let e=f4();G8.textContent=`Niveau « ${Y.nom} ». Donne ce code à ton ami : il touche « Jouer à deux » sur la carte des niveaux et le tape.`,K8.textContent=e,J8.textContent=`En attente de ton ami…`,X8(e,!0)}else G8.textContent=`Tape le code que ton ami voit sur son écran.`,q8.value=``,q8.focus()}function X8(e,t){let n=p4(e,t);V8={canal:n,hote:t,code:e,types:null,course:null,envoyes:0,attente:!1,veutRejouer:!1,amiVeutRejouer:!1,bloqueDepuis:null,minuterie:null},n.surMessage=$8}function Z8(e){V8&&(e&&V8.canal.envoyer({t:`quitter`}),V8.minuterie!==null&&clearInterval(V8.minuterie),V8.canal.fermer(),V8=null,W8.hidden=!0,J(`bouton-recommencer`).hidden=!1)}function Q8(){let e=q8.value.replace(/\D/g,``);if(e.length!==4){J8.textContent=`Le code a 4 chiffres.`;return}X8(e,!1),J8.textContent=`Connexion…`;let t=()=>V8?.canal.envoyer({t:`bonjour`,version:1});t(),V8.minuterie=window.setInterval(t,1e3)}function $8(e){let t=V8;if(t)switch(e.t){case`bonjour`:{if(!t.hote||t.course)return;if(e.version!==1){t.canal.envoyer({t:`refus`,raison:`Vos deux jeux ne sont pas à la même version : rechargez la page tous les deux.`});return}let n=Y.bateau??`classique`;t.types=[n,n],t.canal.envoyer({t:`niveau`,id:Y.id,empreinte:T8(Y),types:t.types}),J8.textContent=`Ton ami arrive…`;return}case`niveau`:{if(t.hote||t.types)return;t.minuterie!==null&&clearInterval(t.minuterie),t.minuterie=null;let n=Ny.find(t=>t.id===e.id);if(!n||T8(n)!==e.empreinte){J8.textContent=`Ce niveau n’est pas le même chez ton ami : rechargez la page tous les deux.`;return}t.types=e.types,S6(n),t.canal.envoyer({t:`pret`}),J8.textContent=`C’est parti !`;return}case`pret`:if(!t.hote)return;t.canal.envoyer({t:`partir`}),ex();return;case`partir`:if(t.hote)return;ex();return;case`g`:t.course?.recevoir(e.d,e.v),t.course&&($=t.course.monEtat);return;case`rejouer`:t.amiVeutRejouer=!0,Q===`arrivee`&&pb(`Ton ami veut refaire la course !`),ax();return;case`refus`:J8.textContent=e.raison;return;case`quitter`:Z8(!1),pb(`Ton ami est parti.`),(Q===`course`||Q===`depart`)&&I6(()=>z6(Y));return}}function ex(){let e=V8;e&&e.types&&(W8.hidden=!0,e.course=new d4(Y,e.types,+!e.hote),e.envoyes=0,e.attente=!1,e.veutRejouer=!1,e.amiVeutRejouer=!1,e.bloqueDepuis=null,Z=null,o6=av(Y),K3(Y.bateau??`classique`),q3(e.types[e.course.ami]),I6(()=>{Z6(!1),X3(),Ib=null,B3=U8,$=e.course.monEtat,J(`bouton-recommencer`).hidden=!0,J(`bouton-changer-bateau`).hidden=!0}))}function tx(){let e=V8,t=e.course,n=t.gestes[t.moi];n.length>e.envoyes&&(e.canal.envoyer({t:`g`,d:e.envoyes,v:n.slice(e.envoyes)}),e.envoyes=n.length)}function nx(){let e=V8,t=e.course;t.jeSuisArrive&&!e.attente&&(e.attente=!0,pb(`Arrivé ! On attend ton ami…`),N0(`arrivee`)),t.resultat()&&rx()}function rx(){let e=V8.course,t=e.resultat();tx(),F6(`arrivee`),m5=sx.elapsedTime+3.5,J(`titre-arrivee`).textContent=`Arrivés !`,m3.innerHTML=``,h3.textContent=N6(t.duo);let n=J(`detail-equipage`);n.hidden=!1,n.textContent=`Toi ${N6(t.temps[e.moi])} · Ton ami ${N6(t.temps[e.ami])}`,g3.textContent=`Temps du duo : celui du dernier arrivé.`,g3.classList.remove(`record`),_3.textContent=``;for(let e of[`bouton-revoir`,`bouton-defier`,`bouton-envoyer-equipage`,`fin-equipage`])J(e).hidden=!0;J(`bouton-reessayer`).hidden=!1,v3.hidden=!0}function ix(){let e=V8;e.veutRejouer||(e.veutRejouer=!0,e.canal.envoyer({t:`rejouer`}),e.amiVeutRejouer||pb(`On attend que ton ami veuille rejouer…`),ax())}function ax(){let e=V8;e&&e.veutRejouer&&e.amiVeutRejouer&&e.hote&&(e.canal.envoyer({t:`partir`}),ex())}function ox(e){let t=V8?.course;t&&Q===`course`&&(t.peutAvancer()?V8.bloqueDepuis=null:V8.bloqueDepuis===null?V8.bloqueDepuis=e:e-V8.bloqueDepuis>2&&(pb(`Ton ami ne répond plus…`),V8.bloqueDepuis=e))}J(`bouton-duo`).addEventListener(`click`,()=>Y8(!1)),window.addEventListener(`pagehide`,()=>Z8(!0)),J(`bouton-duo-debut`).addEventListener(`click`,()=>Y8(!0)),J(`duo-annuler`).addEventListener(`click`,()=>Z8(!0)),J(`duo-rejoindre`).addEventListener(`click`,Q8),q8.addEventListener(`keydown`,e=>{e.key===`Enter`&&Q8()});var sx=new fc,cx=new L,lx=new L,ux=new L,dx=new L,fx=!1,px=17,mx=10,hx=18,gx=0,_x=16,vx=7,yx=0;function bx(e,t){if(Q===`tour`){cb(e);return}if(Q===`revoir`&&Lb){let n=Lb.temps>Lb.fin+Hb;Rb.cadrer(A3,e,t,Cx,Lb.fantome?wx:null,n?Lb.ensemble:null),Math.abs(A3.fov-a6)>.05&&(A3.fov=a6,A3.updateProjectionMatrix()),_8(),fx=!1;return}let n=Cx,r=n.cap,i=wx.x-Cx.x,a=wx.z-Cx.z,o=Math.hypot(i,a),s=h8()&&o>4,c=px*t6(),l=mx*t6()**1.5,u=hx;s&&(r=Math.atan2(-i,-a),u=Math.min(45,Math.max(hx,o*.5))),Q===`course`?(r+=A6.regard(e),c*=1+.22*H3):Q===`liste`?(r=Cx.cap+2.4+t*.07,c=34,l=13,u=-6):Q===`debut`&&k6?(r=Cx.cap+2.2+t*.06,c=30*t6(),l=4.5*t6(),u=-4):Q===`debut`?(r=Cx.cap+.9+Math.sin(t*.15)*.35,c=22*t6()**1.6,l=8*t6()**1.6,u=-2):(Q===`arrivee`||Q===`relais`)&&(Tb||(Cb+=e*kb*Math.min(1,(Sb?.t??0)/2.5)),r=(Sb?Sb.cap:Cx.cap)+Cb,c=20*t6(),l=8*t6(),u=10),fx||(gx=r,_x=c,vx=l);let d=1-Math.exp(-(Q===`course`?6:1.6)*e);gx+=Bf(r-gx)*d,_x+=(c-_x)*d,vx+=(l-vx)*d;let f=-Math.sin(gx),p=-Math.cos(gx);ux.set(n.x-f*_x,vx,n.z-p*_x);let m=wp(n.x,n.z);ux.y-=m;let h=Q===`course`||Q===`depart`?1.5:Q===`arrivee`||Q===`relais`?5:k6?7:-7;if(dx.set(n.x+f*u,h-m,n.z+p*u),(Q===`arrivee`||Q===`relais`)&&Sb){let e=xb(Y.parcours.arrivee),t=e.x+(n.x-e.x)*.35,r=e.z+(n.z-e.z)*.35,i=Math.min(1,Sb.t/4),a=i*i*(3-2*i);if(Q===`arrivee`){let n=Ob(e.rayon+6);ux.lerp(wb.set(t-f*n.recul,n.hauteur,r-p*n.recul),a),dx.lerp(wb.set(t,4,r),a),Eb=n.decalage*a}else{let e=105*Math.sqrt(t6());ux.lerp(wb.set(t-f*e,60*Math.sqrt(t6()),r-p*e),a),dx.lerp(wb.set(t,10,r),a)}}Q===`arrivee`&&Sb||(Eb=0),Math.abs(Eb)>.5?A3.setViewOffset(window.innerWidth,window.innerHeight,0,Eb,window.innerWidth,window.innerHeight):A3.view?.enabled&&A3.clearViewOffset(),fx||=(cx.copy(ux),lx.copy(dx),!0);let g=1-Math.exp(-10*e);cx.lerp(ux,g),lx.lerp(dx,g),A3.position.copy(cx),A3.position.y+=(Cp(cx.x,cx.z,t)+wp(cx.x,cx.z))*.25,yx>0&&(A3.position.x+=(Math.random()-.5)*yx,A3.position.y+=(Math.random()-.5)*yx,yx=Math.max(0,yx-e*2.5)),A3.lookAt(lx);let _=a6+(Q===`course`?Math.min(1,e5/(o6.vitesseMax*1.3))*7+H3*9:0);Math.abs(_-A3.fov)>.05&&(A3.fov+=(_-A3.fov)*(1-Math.exp(-3*e)),A3.updateProjectionMatrix())}function xx(){yx=.9,d0(60),N0(`choc`),document.body.classList.remove(`choc`),document.body.offsetWidth,document.body.classList.add(`choc`)}var Sx=0,Cx={x:0,z:0,cap:0},wx={x:0,z:0,cap:0},Tx={x:0,z:0,cap:0},Ex={x:0,z:0,cap:0};function Dx(){Object.assign(Tx,{x:$.x,z:$.z,cap:$.cap}),B3&&Object.assign(Ex,{x:B3.etat.x,z:B3.etat.z,cap:B3.etat.cap});for(let e of J3)e.lecteur&&Object.assign(e.precedent,{x:e.lecteur.etat.x,z:e.lecteur.etat.z,cap:e.lecteur.etat.cap})}function Ox(e,t,n,r){e.x=t.x+(n.x-t.x)*r,e.z=t.z+(n.z-t.z)*r,e.cap=t.cap+Bf(n.cap-t.cap)*r}function kx(e){Q!==`course`&&Dx(),Ox(Cx,Tx,$,e),B3&&Ox(wx,Ex,B3.etat,e);for(let t of J3)t.lecteur&&Ox(t.vue,t.precedent,t.lecteur.etat,e)}var Ax=new URLSearchParams(location.search).has(`saut`),jx=new URLSearchParams(location.search).get(`saut`)??``,Mx={fort:{g:3,choc:1},doux:{g:7.5,choc:.5},leger:{g:8,choc:.3}}[jx]??{g:4.5,choc:1},Nx=t();function Px(e,t,r,i,a){let o=-Math.sin(t.cap),s=-Math.cos(t.cap),c=Cp(t.x+o*2.8,t.z+s*2.8,r),l=Cp(t.x-o*2.8,t.z-s*2.8,r),u=Cp(t.x+s*1.4,t.z-o*1.4,r),d=Cp(t.x-s*1.4,t.z+o*1.4,r),f=(c+l+u+d+2*Cp(t.x,t.z,r))/6+.1,p=f,m=Math.atan2(c-l,5.6);a&&({y:p,tangage:m}=n(a.etat,f,m,a.dt,Mx.g,Mx.choc,jx===`lisse`)),e.position.set(t.x,p,t.z),e.rotation.set(0,0,0),e.rotateY(t.cap),e.rotateX(m),e.rotateZ(Math.atan2(d-u,2.8)*.8+i)}var Fx=0,Ix=0,Lx=/[?&](ips|banc)\b/.test(location.search)?document.createElement(`div`):null;Lx&&(Lx.style.cssText=`position:fixed;left:6px;bottom:6px;z-index:99;font:12px monospace;color:#fff;background:#0008;padding:3px 6px;border-radius:6px;pointer-events:none`,document.body.appendChild(Lx));var Rx=0,zx=0,Bx=new URLSearchParams(location.search).has(`banc`),Vx=[{nom:`belle`,resolution:S3},{nom:`belle`,resolution:1.75},{nom:`sans sillage`,resolution:1.4,sillage:!1},{nom:`belle`,resolution:1.2},{nom:`sans détails`,resolution:1.2,details:!1},{nom:`sans mer`,resolution:1.4,mer:!1}],Hx={essai:-1,temps:0,images:0,resultats:[]};function Ux(e){let t=Vx[e];w3=t.resolution,x3.setPixelRatio(w3),i6(),M3.details(t.details!==!1),M3.maillage.visible=t.mer!==!1,M3.essaiSansSillage=t.sillage===!1}function Wx(e){if(!Lx||Q!==`course`||Hx.essai>=Vx.length||(Hx.essai<0&&(Hx.essai=0,Ux(0),Hx.temps=-1,Hx.images=0),Hx.temps+=e,Hx.temps<0)||(Hx.images++,Hx.temps<4))return;let t=Vx[Hx.essai];Hx.resultats.push(`${Math.round(Hx.images/Hx.temps)} im/s : ${t.nom} ${t.resolution.toFixed(2)}`),Hx.essai++,Hx.essai<Vx.length?(Ux(Hx.essai),Hx.temps=-1,Hx.images=0):(Ux(0),Lx.style.whiteSpace=`pre`,Lx.style.fontSize=`14px`,Lx.textContent=`Banc (écran ${window.devicePixelRatio.toFixed(2)})\n`+Hx.resultats.join(`
`))}function Gx(e){if(Bx){Wx(e),Lx&&Hx.essai<Vx.length&&Hx.essai>=0&&(Lx.textContent=`Banc ${Hx.essai+1}/${Vx.length}…`+(Hx.resultats.length?`
`+Hx.resultats.join(`
`):``),Lx.style.whiteSpace=`pre`);return}if(Lx&&(Rx+=e,zx++,Rx>=1&&(Lx.textContent=`${Math.round(zx/Rx)} im/s · résolution ${w3.toFixed(2)} · mer ${M3.qualite()}`,Rx=0,zx=0)),Q!==`course`){Fx=-2,Ix=0;return}if(Fx+=e,Fx<0||(Ix++,Fx<3))return;let t=Fx/Ix;Fx=0,Ix=0,t>1/57&&Kx()}function Kx(){w3>1?(w3=Math.max(1,Math.round((w3-.2)*100)/100),x3.setPixelRatio(w3),i6(),localStorage.setItem(`traversee.resolution.v1`,String(w3))):new URLSearchParams(location.search).has(`hd`)||M3.sansDetails()||M3.legere()}var qx={vergues:0,foc:.5,plein:.6,pleinFoc:.6},Jx={vergues:0,foc:.5,plein:.6,pleinFoc:.6};function Yx(e,t,n){e.vergues+=(t.vergues-e.vergues)*n,e.foc+=(t.foc-e.foc)*n,e.plein+=(t.plein-e.plein)*n,e.pleinFoc+=(t.pleinFoc-e.pleinFoc)*n}var Xx={classique:.07,eclaireur:.13,galion:.045};function Zx(e,t,n,r){if(!X.vent)return 0;let i=Bf(df(X.vent,n)-t);return Xx[e]*(.5+.5*X.vent.force)*Math.sin(i)*Math.max(0,r.pleinFoc)}var Qx=1.944,$x=o6.vitesseMax*1.5,e5=0;function t5(e,t){Number.isFinite(e)&&(e5+=(e-e5)*(1-Math.exp(-6*t)),r3.textContent=String(Math.round(e5*Qx)),i3.style.strokeDasharray=`${Math.min(100,e5/$x*100).toFixed(1)} 100`,n3.classList.toggle(`rapide`,e5>o6.vitesseMax*1.05),n3.classList.toggle(`lent`,e5<o6.vitesseMax*.6))}function n5(e,t,n){let r=Math.max(0,Math.min(1,(n-e)/(t-e)));return r*r*(3-2*r)}function r5(e,t){if(!X.vent)return{vergues:0,foc:.5,plein:.6,pleinFoc:.6};let n=Bf(df(X.vent,t)-e),r=(1-Math.cos(n))/2,i=Math.sign(Math.sin(n)||1),a=.6+.4*X.vent.force;return{vergues:i*.5*r**.6,foc:-i*(.25+.95*((1+Math.cos(n))/2)),plein:a*(1-1.35*n5(.88,.985,r)),pleinFoc:a*(1-1.1*n5(.93,.995,r))}}var i5=0,a5=-1/0,o5=.55,s5=.8;function c5(){if(Q===`debut`||Q===`tour`||Q===`depart`)return{deploiement:0,gonfle:0,secousse:0};let e=Q===`course`?sx.elapsedTime-a5:1/0;if(e>=2.2)return{deploiement:1,gonfle:1,secousse:0};let t=Math.min(1,Math.max(0,e/o5))**3,n=e-o5,r=n<0?t:1+.08*Math.exp(-8*n)*Math.sin(20*n),i=e-s5;return{deploiement:r,gonfle:n5(-.12,.06,i)*(1+.75*Math.exp(-5*Math.max(0,i))*Math.cos(11*Math.max(0,i))),secousse:i>0?.026*(1-Math.exp(-12*i))*Math.exp(-2.5*i):0}}var l5={vergues:0,foc:0,plein:0,pleinFoc:0,deploiement:1};function u5(e,t){return l5.vergues=e.vergues,l5.foc=e.foc,l5.plein=e.plein*t.gonfle,l5.pleinFoc=e.pleinFoc*t.gonfle,l5.deploiement=t.deploiement,l5}function d5(){let e=Math.min(sx.getDelta(),.05);Gx(e);let t=sx.elapsedTime,n=Y.parcours.arrivee,r=0;if(w5())r=O6;else if(Q===`course`){Sb=null,r=O6;let i=$.x,a=$.z;E6+=e;let o=0,s=0;for(;E6>=T6&&Q===`course`;){if(V8?.course&&!V8.course.peutAvancer()){E6=0;break}E6-=T6,Dx(),r=J_(A6.direction()),O6=r;let e=$.vitesse,t=$.boueesPassees,i=$.leviers.slice(),a=$.temps,c=Z===`galion`?_6.slice():[];if(V3){let e=m2(v6,V3.role===`galion`?`eclaireur`:`galion`,$,r,V3,T6);s=Math.max(s,e)}else V8?.course?(V8.course.avancer(r),$=V8.course.monEtat,s=Math.max(s,V8.course.aspiration)):Pf($,r,T6,X,o6);_5(a,$.temps),$.leviers.forEach((e,t)=>{e!==void 0&&i[t]===void 0&&g5(t,!1)}),Z===`galion`&&V3&&V3.etat.leviers.forEach((e,t)=>{_6[t]=e,e!==void 0&&c[t]===void 0&&g5(t,!0)}),e-$.vitesse>3&&$.vitesse<=o6.vitesseApresChoc+.01&&xx(),$.boueesPassees>t&&(pb($.boueesPassees<X.bouees.length?`Bouée ${$.boueesPassees} ✓`:`Cap sur le repaire !`),N0(`cloche`),X4.classList.remove(`pop`),X4.offsetWidth,X4.classList.add(`pop`)),z3.ajouter(r);let l=B3!==null&&!B3.arrive;Z===`eclaireur`&&$.leviers.forEach((e,t)=>_6[t]=e),V3||B3?.pas(T6);for(let e of J3)e.lecteur?.pas(T6);Z&&l&&B3?.aBonPort&&pb(Z===`galion`?`L’éclaireur est arrivé !`:`Le galion est arrivé !`),o++,w6=$.temps,V8?.course?nx():Lf($,X,n)&&Nb()}V8?.course&&tx();let c=Math.min(1,s/t2.galion);H3+=(c-H3)*(1-Math.exp(-(c>H3?4:2)*e)),o>0&&t5(Math.hypot($.x-i,$.z-a)/(o*T6),e);let l=Rf($,X,n);if(q4.textContent=N6(w6),Y4.textContent=`${Math.round(Math.hypot(l.x-$.x,l.z-$.z))} m`,J4.style.transform=`rotate(${-zf($,l.x,l.z)}rad)`,X.bouees.length>0){let e=$.boueesPassees<X.bouees.length;X4.hidden=!e,e&&(X4.textContent=`Bouée ${$.boueesPassees+1}/${X.bouees.length}`)}ox(t)}else Q===`revoir`?(v8(e,t),r=O6):Q===`depart`?db(e):(Q===`arrivee`||Q===`relais`)&&Ab($,o6.rayonBateau,e);if((Q===`course`||Q===`arrivee`)&&Mb(e),X.vent){let e=Bf(df(X.vent,$.temps)-$.cap);Q4.style.transform=`rotate(${-Math.PI/2-e}rad)`}if(X.maree){let e=_f(X.maree,$.temps),t=_f(X.maree,$.temps+.5)>e;e3.style.height=`${Math.round(15+85*(e+1)/2)}%`;let n=Math.abs(e)>.9?`=`:t?`↑`:`↓`;t3.textContent!==n&&(t3.textContent=n)}Yx(qx,r5($.cap,$.temps),1-Math.exp(-3*e));let i=c5();Bg(I3,u5(qx,i),t),i5+=(r-i5)*Math.min(1,e*12),kg(I3,Math.max(-1,Math.min(1,i5))),v5(W3,G3,$.cap,e,t),Q!==`revoir`&&kx(Q===`course`?E6/T6:1);let a=Zx(I3.userData.type,Cx.cap,$.temps,qx);D6+=(r*.18+a-D6)*(1-Math.exp(-5*e)),Px(I3,Cx,t,D6+i.secousse*(a<0?-1:1),Ax?{etat:Nx,dt:e}:void 0);let o=H8();if(L3.visible=o&&(Q===`depart`||Q===`course`||Q===`arrivee`)||Q===`course`&&B3!==null&&!B3.arrive||Q===`revoir`&&Lb?.fantome!=null,L3.visible){Yx(Jx,r5(wx.cap,$.temps),1-Math.exp(-3*e)),Bg(L3,u5(Jx,i),t);let n=L3.getObjectByName(`fanion`),r=L3.getObjectByName(`drapeau`);n&&r&&v5(n,r,wx.cap,e,t)}if(B3&&L3.visible){let e=Zx(L3.userData.type,wx.cap,$.temps,Jx);Px(L3,wx,t,e)}for(let n of J3)n.objet.visible=n.lecteur?Q===`course`&&!n.lecteur.arrive:Q===`revoir`&&Lb!==null,n.objet.visible&&(Yx(n.voilure,r5(n.vue.cap,$.temps),1-Math.exp(-3*e)),Bg(n.objet,u5(n.voilure,i),t),Px(n.objet,n.vue,t,Zx(n.objet.userData.type,n.vue.cap,$.temps,n.voilure)));if(r6.animer(t),d6){let n=X.vent?{angle:df(X.vent,$.temps),force:X.vent.force}:null;vh(d6,t,e,$.boueesPassees,Cx.x,Cx.z,n),F3.animer(e,()=>{})}if(f6){let n=Q===`revoir`&&Lb,r=n?Lb.temps:Q===`course`||Q===`arrivee`?$.temps:0;f6.animer(t,r,e,Z===`galion`&&!n?Q===`course`||Q===`arrivee`?_6:m6:n?Lb.joueur.leviers:$.leviers)}if(Y.parcours.ambiance===`tempete`){Sx<=0&&Math.random()<e/6&&(Sx=.25,N0(`tonnerre`,.6+.4*Math.random())),Sx=Math.max(0,Sx-e);let t=+(Sx>.12||Sx>0&&Sx<.06);j3.flash(t*.8),D3.intensity=cp.tempete.hemisphere*(1+t*1.5)}else j3.flash(0);let s=X.vent?ef(df(X.vent,$.temps)):{x:0,z:0};N3.miseAJour(Cx.x,Cx.z,s.x*14,s.z*14,e),P3.miseAJour(Cx.x,Cx.z,t);let c=Q===`course`||Q===`arrivee`||Q===`revoir`?Math.min(1,$.vitesse/o6.vitesseMax):0,l=Lb&&Q===`revoir`?Lb.temps>Lb.fin+Hb?Lb.ensemble:Rb.centre:eb&&eb.hauteur>.3?tb:Cx,u=eb!==null&&eb.hauteur>.3||(Q===`arrivee`||Q===`relais`)&&Sb!==null&&Sb.t>1||Lb!==null&&Q===`revoir`&&(Lb.temps>Lb.fin+Hb||Rb.distance>150),d=Lb!==null&&Q===`revoir`||eb!==null&&eb.hauteur>.3,f=Lb&&Q===`revoir`?Lb.temps:$.temps;n6.miseAJour(d?l.x:$.x,d?l.z:$.z,X.vent?df(X.vent,f):0,X.vent?X.vent.force:null,e,d?u?4:2.2:1),U3.length=0;let p=V3?.navire.sillage??(V8?.course?V8.course.present.navires[V8.course.ami].sillage:null);if(p&&(Q===`course`||Q===`depart`))for(let e of p){let t=$.temps-e.temps;U3.push({x:e.x,z:e.z,fraicheur:e.vitesse<2?0:Math.max(0,1-t/n2),largeur:i2(t)})}M3.traceSillage(U3),M3.glaces(f6?.glaces??[]);let m=Lb&&Q===`revoir`?Lb.temps:t;M3.miseAJour(Cx,c,L3.visible?wx:null,t,l,u?2.5:1,m),y5(e,t),j5(),D5(),bx(e,t),g8(),j3.miseAJour(A3,t),Q===`liste`?(u3(),d3.cadrer(o3.getBoundingClientRect(),window.innerWidth,window.innerHeight),d3.animer(t),x3.render(d3.scene,d3.camera)):(Zd(T3,k3),$d(x3,T3,A3,k3)),requestAnimationFrame(d5)}var f5=170,p5=!1,m5=0,h5=8;function g5(e,t){let n=X.leviers?.[e];n&&(n.porte===void 0?(pb((X.dangers??[]).some(t=>t.levier===e&&t.sorte===`boulet`)?t?`L’éclaireur fait taire les canons !`:`Les canons se taisent !`:t?`L’éclaireur endort le kraken !`:`Le kraken s’endort !`),N0(`cloche`,t?.7:1)):(pb(t?`L’éclaireur ouvre la chaîne !`:`Chaîne ouverte !`),N0(`chaine`,t?.7:1)))}function _5(e,t){for(let n of X.dangers??[]){let r=1-Math.hypot(n.x-$.x,n.z-$.z)/f5;if(r<=0)continue;let i=n.sorte===`boulet`,a=null;!bf(n,e)&&Tf(X,n,t,$.leviers)?a=i?`gerbe`:`tentacule`:!bf(n,e+1.4)&&bf(n,t+1.4)&&Tf(X,n,t+1.4,$.leviers)&&(a=i?`tir`:`bulles`),a&&N0(a,r)}let n=(X.risees??[]).some(e=>{if(e.sorte!==`dauphins`)return!1;let n=Sf(e,t);return Math.hypot(n.x-$.x,n.z-$.z)<e.rayon});n&&!p5&&N0(`dauphins`),p5=n}function v5(e,t,n,r,i){let a=X.vent?Bf(df(X.vent,$.temps)-n):Math.PI;e.rotation.y=Bf(e.rotation.y+Bf(a-e.rotation.y)*(1-Math.exp(-6*r))),Vg(t,i,X.vent?X.vent.force:.3)}function y5(e,t){let n=Q===`course`&&!w5();k0({enCourse:n,vitesse:Math.min(1,$.vitesse/o6.vitesseMax),vent:X.vent?X.vent.force:null,tempete:Y.parcours.ambiance===`tempete`,temps:t}),rv(n?`course`:Q===`depart`&&!w5()||t<m5?`silence`:`menu`),h5-=e,h5<=0&&(h5=9+Math.random()*14,(b6===`beau`||b6===`aube`||b6===`couchant`)&&Q!==`revoir`&&N0(`mouette`,.5+.5*Math.random()))}var b5=J(`ecran-reglages`);function x5(){let e=l0(),t=_0();J(`choix-toucher`).setAttribute(`aria-checked`,String(e.direction===`toucher`)),J(`choix-glisser`).setAttribute(`aria-checked`,String(e.direction===`glisser`)),J(`reglage-musique`).setAttribute(`aria-checked`,String(t.musique)),J(`reglage-sons`).setAttribute(`aria-checked`,String(t.sons)),J(`reglage-vibrations`).setAttribute(`aria-checked`,String(e.vibrations))}function S5(e){u0({direction:e}),A6.mode=e,A6.reinitialiser(),X6(),x5()}var C5=`<svg viewBox="0 0 24 24" aria-hidden="true"><path fill-rule="evenodd" stroke-width="0.8" stroke-linejoin="round" d="M10.02 4.25L10.31 1.54L13.69 1.54L13.98 4.25A8.0 8.0 0 0 1 16.08 5.12L18.21 3.41L20.59 5.79L18.88 7.92A8.0 8.0 0 0 1 19.75 10.02L22.46 10.31L22.46 13.69L19.75 13.98A8.0 8.0 0 0 1 18.88 16.08L20.59 18.21L18.21 20.59L16.08 18.88A8.0 8.0 0 0 1 13.98 19.75L13.69 22.46L10.31 22.46L10.02 19.75A8.0 8.0 0 0 1 7.92 18.88L5.79 20.59L3.41 18.21L5.12 16.08A8.0 8.0 0 0 1 4.25 13.98L1.54 13.69L1.54 10.31L4.25 10.02A8.0 8.0 0 0 1 5.12 7.92L3.41 5.79L5.79 3.41L7.92 5.12A8.0 8.0 0 0 1 10.02 4.25ZM17.0 12A5.0 5.0 0 1 0 7.0 12A5.0 5.0 0 1 0 17.0 12Z"/><path d="M13.06 13.06L15.82 15.82M10.94 13.06L8.18 15.82M10.94 10.94L8.18 8.18M13.06 10.94L15.82 8.18" fill="none" stroke-width="1.6" stroke-linecap="round"/><circle cx="12" cy="12" r="2" stroke="none"/></svg>`;document.querySelectorAll(`[data-ouvrir-reglages]`).forEach(e=>{e.innerHTML=C5,e.addEventListener(`click`,()=>{x5(),b5.hidden=!1;let e=Q===`course`||Q===`depart`;b5.classList.toggle(`en-pause`,e),J(`titre-reglages`).textContent=e?`Pause`:`Réglages`,J(`fermer-reglages`).innerHTML=e?`${e8}Reprendre`:`C’est bon !`})}),J(`fermer-reglages`).addEventListener(`click`,()=>{b5.hidden=!0,A6.reinitialiser()});function w5(){return!b5.hidden&&(Q===`course`||Q===`depart`)}J(`choix-toucher`).addEventListener(`click`,()=>S5(`toucher`)),J(`choix-glisser`).addEventListener(`click`,()=>S5(`glisser`)),J(`reglage-musique`).addEventListener(`click`,()=>{v0({musique:!_0().musique}),x5()}),J(`reglage-sons`).addEventListener(`click`,()=>{v0({sons:!_0().sons}),x5()}),J(`reglage-vibrations`).addEventListener(`click`,()=>{u0({vibrations:!l0().vibrations}),x5(),d0(40)});var T5=!1,E5=J(`doigt-aide`);function D5(){T5&&Q===`course`&&(w6>6||Math.abs(O6)>.25)&&(T5=!1);let e=T5&&A6.mode===`glisser`&&(Q===`depart`&&!eb||Q===`course`);E5.hidden===e&&(E5.hidden=!e)}var O5=J(`indices-toucher`),k5=O5.querySelector(`.gauche`),A5=O5.querySelector(`.droite`);function j5(){let e=A6.mode===`toucher`&&(Q===`course`||Q===`depart`);if(O5.hidden===e&&(O5.hidden=!e),!e)return;let t=A6.coteTouche();k5.classList.toggle(`appuye`,t<0),A5.classList.toggle(`appuye`,t>0)}document.addEventListener(`click`,e=>{e.target?.closest?.(`button`)&&N0(`clic`)}),w0(),S6(Ny[0]);var M5=!x4(Ny[0]);if(location.hash.includes(`defi=`))L6();else{z6(Ny[0]);let e=J(`ecran-titre`);e.hidden=!1,k6=!0,document.body.classList.add(`titre-ouvert`);let t=()=>{e.removeEventListener(`pointerup`,t),e.classList.add(`part`),window.setTimeout(()=>{e.hidden=!0,k6=!1,document.body.classList.remove(`titre-ouvert`),M5||L6()},450)};e.addEventListener(`pointerup`,t)}{let e=[`classique`,`eclaireur`,`galion`],t=()=>{let r=e.shift();r&&(Q===`liste`?G6(r):e.unshift(r),n(t))},n=e=>{Q===`liste`?typeof window.requestIdleCallback==`function`?window.requestIdleCallback(e,{timeout:1500}):window.setTimeout(e,400):window.setTimeout(e,2e3)};window.setTimeout(()=>n(t),1200)}requestAnimationFrame(d5);export{W4 as t};