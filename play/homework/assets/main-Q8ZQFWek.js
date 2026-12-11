import{connectPreview as Oc}from"./platform-zDGMSsn7.js";const qa="185",zc=0,wo=1,Bc=2,$s=1,zl=2,ls=3,ni=0,Ze=1,pn=2,zn=0,Oi=1,Eo=2,Ao=3,Ro=4,Hc=5,fi=100,Gc=101,Vc=102,Wc=103,Xc=104,qc=200,$c=201,Yc=202,Kc=203,jr=204,ta=205,Zc=206,Jc=207,Qc=208,jc=209,th=210,eh=211,nh=212,ih=213,sh=214,ea=0,na=1,ia=2,Hi=3,sa=4,ra=5,aa=6,oa=7,Bl=0,rh=1,ah=2,An=0,Hl=1,Gl=2,Vl=3,Wl=4,Xl=5,ql=6,$a=7,$l=300,gi=301,Gi=302,pr=303,mr=304,ar=306,Vi=1e3,On=1001,la=1002,Ue=1003,oh=1004,_s=1005,Ge=1006,gr=1007,pi=1008,en=1009,Yl=1010,Kl=1011,hs=1012,Ya=1013,Pn=1014,wn=1015,Hn=1016,Ka=1017,Za=1018,ds=1020,Zl=35902,Jl=35899,Ql=1021,jl=1022,_n=1023,Gn=1026,mi=1027,tc=1028,Ja=1029,_i=1030,Qa=1031,ja=1033,Ys=33776,Ks=33777,Zs=33778,Js=33779,ca=35840,ha=35841,da=35842,fa=35843,ua=36196,pa=37492,ma=37496,ga=37488,_a=37489,js=37490,xa=37491,va=37808,Ma=37809,Sa=37810,ba=37811,ya=37812,Ta=37813,wa=37814,Ea=37815,Aa=37816,Ra=37817,Ca=37818,Pa=37819,La=37820,Ia=37821,Da=36492,Ua=36494,Na=36495,ka=36283,Fa=36284,tr=36285,Oa=36286,lh=3200,za=0,ch=1,Qn="",ge="srgb",er="srgb-linear",nr="linear",ee="srgb",bi=7680,Co=519,hh=512,dh=513,fh=514,to=515,uh=516,ph=517,eo=518,mh=519,Po=35044,Lo="300 es",En=2e3,fs=2001;function gh(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function ir(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function _h(){const s=ir("canvas");return s.style.display="block",s}const Io={};function Do(...s){const t="THREE."+s.shift();console.log(t,...s)}function ec(s){const t=s[0];if(typeof t=="string"&&t.startsWith("TSL:")){const e=s[1];e&&e.isStackTrace?s[0]+=" "+e.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function It(...s){s=ec(s);const t="THREE."+s.shift();{const e=s[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...s)}}function jt(...s){s=ec(s);const t="THREE."+s.shift();{const e=s[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...s)}}function zi(...s){const t=s.join(" ");t in Io||(Io[t]=!0,It(...s))}function xh(s,t,e){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}const vh={[ea]:na,[ia]:aa,[sa]:oa,[Hi]:ra,[na]:ea,[aa]:ia,[oa]:sa,[ra]:Hi};class xi{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const i=n[t];if(i!==void 0){const r=i.indexOf(e);r!==-1&&i.splice(r,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const i=n.slice(0);for(let r=0,a=i.length;r<a;r++)i[r].call(this,t);t.target=null}}}const ze=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],_r=Math.PI/180,Ba=180/Math.PI;function us(){const s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(ze[s&255]+ze[s>>8&255]+ze[s>>16&255]+ze[s>>24&255]+"-"+ze[t&255]+ze[t>>8&255]+"-"+ze[t>>16&15|64]+ze[t>>24&255]+"-"+ze[e&63|128]+ze[e>>8&255]+"-"+ze[e>>16&255]+ze[e>>24&255]+ze[n&255]+ze[n>>8&255]+ze[n>>16&255]+ze[n>>24&255]).toLowerCase()}function $t(s,t,e){return Math.max(t,Math.min(e,s))}function Mh(s,t){return(s%t+t)%t}function xr(s,t,e){return(1-e)*s+e*t}function Ji(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("THREE.MathUtils: Invalid component type.")}}function $e(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("THREE.MathUtils: Invalid component type.")}}const ho=class ho{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=$t(this.x,t.x,e.x),this.y=$t(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=$t(this.x,t,e),this.y=$t(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar($t(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos($t(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),i=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*i+t.x,this.y=r*i+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};ho.prototype.isVector2=!0;let Ft=ho;class qi{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,r,a,o){let c=n[i+0],l=n[i+1],d=n[i+2],f=n[i+3],h=r[a+0],p=r[a+1],_=r[a+2],v=r[a+3];if(f!==v||c!==h||l!==p||d!==_){let m=c*h+l*p+d*_+f*v;m<0&&(h=-h,p=-p,_=-_,v=-v,m=-m);let u=1-o;if(m<.9995){const b=Math.acos(m),C=Math.sin(b);u=Math.sin(u*b)/C,o=Math.sin(o*b)/C,c=c*u+h*o,l=l*u+p*o,d=d*u+_*o,f=f*u+v*o}else{c=c*u+h*o,l=l*u+p*o,d=d*u+_*o,f=f*u+v*o;const b=1/Math.sqrt(c*c+l*l+d*d+f*f);c*=b,l*=b,d*=b,f*=b}}t[e]=c,t[e+1]=l,t[e+2]=d,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,i,r,a){const o=n[i],c=n[i+1],l=n[i+2],d=n[i+3],f=r[a],h=r[a+1],p=r[a+2],_=r[a+3];return t[e]=o*_+d*f+c*p-l*h,t[e+1]=c*_+d*h+l*f-o*p,t[e+2]=l*_+d*p+o*h-c*f,t[e+3]=d*_-o*f-c*h-l*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,i=t._y,r=t._z,a=t._order,o=Math.cos,c=Math.sin,l=o(n/2),d=o(i/2),f=o(r/2),h=c(n/2),p=c(i/2),_=c(r/2);switch(a){case"XYZ":this._x=h*d*f+l*p*_,this._y=l*p*f-h*d*_,this._z=l*d*_+h*p*f,this._w=l*d*f-h*p*_;break;case"YXZ":this._x=h*d*f+l*p*_,this._y=l*p*f-h*d*_,this._z=l*d*_-h*p*f,this._w=l*d*f+h*p*_;break;case"ZXY":this._x=h*d*f-l*p*_,this._y=l*p*f+h*d*_,this._z=l*d*_+h*p*f,this._w=l*d*f-h*p*_;break;case"ZYX":this._x=h*d*f-l*p*_,this._y=l*p*f+h*d*_,this._z=l*d*_-h*p*f,this._w=l*d*f+h*p*_;break;case"YZX":this._x=h*d*f+l*p*_,this._y=l*p*f+h*d*_,this._z=l*d*_-h*p*f,this._w=l*d*f-h*p*_;break;case"XZY":this._x=h*d*f-l*p*_,this._y=l*p*f-h*d*_,this._z=l*d*_+h*p*f,this._w=l*d*f+h*p*_;break;default:It("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],i=e[4],r=e[8],a=e[1],o=e[5],c=e[9],l=e[2],d=e[6],f=e[10],h=n+o+f;if(h>0){const p=.5/Math.sqrt(h+1);this._w=.25/p,this._x=(d-c)*p,this._y=(r-l)*p,this._z=(a-i)*p}else if(n>o&&n>f){const p=2*Math.sqrt(1+n-o-f);this._w=(d-c)/p,this._x=.25*p,this._y=(i+a)/p,this._z=(r+l)/p}else if(o>f){const p=2*Math.sqrt(1+o-n-f);this._w=(r-l)/p,this._x=(i+a)/p,this._y=.25*p,this._z=(c+d)/p}else{const p=2*Math.sqrt(1+f-n-o);this._w=(a-i)/p,this._x=(r+l)/p,this._y=(c+d)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs($t(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,i=t._y,r=t._z,a=t._w,o=e._x,c=e._y,l=e._z,d=e._w;return this._x=n*d+a*o+i*l-r*c,this._y=i*d+a*c+r*o-n*l,this._z=r*d+a*l+n*c-i*o,this._w=a*d-n*o-i*c-r*l,this._onChangeCallback(),this}slerp(t,e){let n=t._x,i=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,i=-i,r=-r,a=-a,o=-o);let c=1-e;if(o<.9995){const l=Math.acos(o),d=Math.sin(l);c=Math.sin(c*l)/d,e=Math.sin(e*l)/d,this._x=this._x*c+n*e,this._y=this._y*c+i*e,this._z=this._z*c+r*e,this._w=this._w*c+a*e,this._onChangeCallback()}else this._x=this._x*c+n*e,this._y=this._y*c+i*e,this._z=this._z*c+r*e,this._w=this._w*c+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const fo=class fo{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Uo.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Uo.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*i,this.y=r[1]*e+r[4]*n+r[7]*i,this.z=r[2]*e+r[5]*n+r[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*i+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*i+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*i+r[14])*a,this}applyQuaternion(t){const e=this.x,n=this.y,i=this.z,r=t.x,a=t.y,o=t.z,c=t.w,l=2*(a*i-o*n),d=2*(o*e-r*i),f=2*(r*n-a*e);return this.x=e+c*l+a*f-o*d,this.y=n+c*d+o*l-r*f,this.z=i+c*f+r*d-a*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i,this.y=r[1]*e+r[5]*n+r[9]*i,this.z=r[2]*e+r[6]*n+r[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=$t(this.x,t.x,e.x),this.y=$t(this.y,t.y,e.y),this.z=$t(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=$t(this.x,t,e),this.y=$t(this.y,t,e),this.z=$t(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar($t(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,i=t.y,r=t.z,a=e.x,o=e.y,c=e.z;return this.x=i*c-r*o,this.y=r*a-n*c,this.z=n*o-i*a,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return vr.copy(this).projectOnVector(t),this.sub(vr)}reflect(t){return this.sub(vr.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos($t(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};fo.prototype.isVector3=!0;let L=fo;const vr=new L,Uo=new qi,uo=class uo{constructor(t,e,n,i,r,a,o,c,l){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,a,o,c,l)}set(t,e,n,i,r,a,o,c,l){const d=this.elements;return d[0]=t,d[1]=i,d[2]=o,d[3]=e,d[4]=r,d[5]=c,d[6]=n,d[7]=a,d[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],d=n[4],f=n[7],h=n[2],p=n[5],_=n[8],v=i[0],m=i[3],u=i[6],b=i[1],C=i[4],S=i[7],E=i[2],y=i[5],A=i[8];return r[0]=a*v+o*b+c*E,r[3]=a*m+o*C+c*y,r[6]=a*u+o*S+c*A,r[1]=l*v+d*b+f*E,r[4]=l*m+d*C+f*y,r[7]=l*u+d*S+f*A,r[2]=h*v+p*b+_*E,r[5]=h*m+p*C+_*y,r[8]=h*u+p*S+_*A,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],d=t[8];return e*a*d-e*o*l-n*r*d+n*o*c+i*r*l-i*a*c}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],d=t[8],f=d*a-o*l,h=o*c-d*r,p=l*r-a*c,_=e*f+n*h+i*p;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/_;return t[0]=f*v,t[1]=(i*l-d*n)*v,t[2]=(o*n-i*a)*v,t[3]=h*v,t[4]=(d*e-i*c)*v,t[5]=(i*r-o*e)*v,t[6]=p*v,t[7]=(n*c-l*e)*v,t[8]=(a*e-n*r)*v,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,r,a,o){const c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+t,-i*l,i*c,-i*(-l*a+c*o)+o+e,0,0,1),this}scale(t,e){return zi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Mr.makeScale(t,e)),this}rotate(t){return zi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Mr.makeRotation(-t)),this}translate(t,e){return zi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Mr.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};uo.prototype.isMatrix3=!0;let Ut=uo;const Mr=new Ut,No=new Ut().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ko=new Ut().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Sh(){const s={enabled:!0,workingColorSpace:er,spaces:{},convert:function(i,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===ee&&(i.r=Bn(i.r),i.g=Bn(i.g),i.b=Bn(i.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ee&&(i.r=Bi(i.r),i.g=Bi(i.g),i.b=Bi(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Qn?nr:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,a){return i.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(i,r){return zi("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),s.workingToColorSpace(i,r)},toWorkingColorSpace:function(i,r){return zi("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),s.colorSpaceToWorking(i,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[er]:{primaries:t,whitePoint:n,transfer:nr,toXYZ:No,fromXYZ:ko,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:ge},outputColorSpaceConfig:{drawingBufferColorSpace:ge}},[ge]:{primaries:t,whitePoint:n,transfer:ee,toXYZ:No,fromXYZ:ko,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:ge}}}),s}const qt=Sh();function Bn(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Bi(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}let yi;class bh{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{yi===void 0&&(yi=ir("canvas")),yi.width=t.width,yi.height=t.height;const i=yi.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),n=yi}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=ir("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const i=n.getImageData(0,0,t.width,t.height),r=i.data;for(let a=0;a<r.length;a++)r[a]=Bn(r[a]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Bn(e[n]/255)*255):e[n]=Bn(e[n]);return{data:e,width:t.width,height:t.height}}else return It("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let yh=0;class no{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:yh++}),this.uuid=us(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?r.push(Sr(i[a].image)):r.push(Sr(i[a]))}else r=Sr(i);n.url=r}return e||(t.images[this.uuid]=n),n}}function Sr(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?bh.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(It("Texture: Unable to serialize Texture."),{})}let Th=0;const br=new L;class Ve extends xi{constructor(t=Ve.DEFAULT_IMAGE,e=Ve.DEFAULT_MAPPING,n=On,i=On,r=Ge,a=pi,o=_n,c=en,l=Ve.DEFAULT_ANISOTROPY,d=Qn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Th++}),this.uuid=us(),this.name="",this.source=new no(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new Ft(0,0),this.repeat=new Ft(1,1),this.center=new Ft(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ut,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(br).x}get height(){return this.source.getSize(br).y}get depth(){return this.source.getSize(br).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const n=t[e];if(n===void 0){It(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const i=this[e];if(i===void 0){It(`Texture.setValues(): property '${e}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==$l)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Vi:t.x=t.x-Math.floor(t.x);break;case On:t.x=t.x<0?0:1;break;case la:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Vi:t.y=t.y-Math.floor(t.y);break;case On:t.y=t.y<0?0:1;break;case la:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Ve.DEFAULT_IMAGE=null;Ve.DEFAULT_MAPPING=$l;Ve.DEFAULT_ANISOTROPY=1;const po=class po{constructor(t=0,e=0,n=0,i=1){this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*i+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*i+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*i+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*i+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,r;const c=t.elements,l=c[0],d=c[4],f=c[8],h=c[1],p=c[5],_=c[9],v=c[2],m=c[6],u=c[10];if(Math.abs(d-h)<.01&&Math.abs(f-v)<.01&&Math.abs(_-m)<.01){if(Math.abs(d+h)<.1&&Math.abs(f+v)<.1&&Math.abs(_+m)<.1&&Math.abs(l+p+u-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const C=(l+1)/2,S=(p+1)/2,E=(u+1)/2,y=(d+h)/4,A=(f+v)/4,x=(_+m)/4;return C>S&&C>E?C<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(C),i=y/n,r=A/n):S>E?S<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(S),n=y/i,r=x/i):E<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(E),n=A/r,i=x/r),this.set(n,i,r,e),this}let b=Math.sqrt((m-_)*(m-_)+(f-v)*(f-v)+(h-d)*(h-d));return Math.abs(b)<.001&&(b=1),this.x=(m-_)/b,this.y=(f-v)/b,this.z=(h-d)/b,this.w=Math.acos((l+p+u-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=$t(this.x,t.x,e.x),this.y=$t(this.y,t.y,e.y),this.z=$t(this.z,t.z,e.z),this.w=$t(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=$t(this.x,t,e),this.y=$t(this.y,t,e),this.z=$t(this.z,t,e),this.w=$t(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar($t(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};po.prototype.isVector4=!0;let _e=po;class wh extends xi{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ge,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new _e(0,0,t,e),this.scissorTest=!1,this.viewport=new _e(0,0,t,e),this.textures=[];const i={width:t,height:e,depth:n.depth},r=new Ve(i),a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){const e={minFilter:Ge,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n,this.textures[i].isData3DTexture!==!0&&(this.textures[i].isArrayTexture=this.textures[i].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const i=Object.assign({},t.textures[e].image);this.textures[e].source=new no(i)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Rn extends wh{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class nc extends Ve{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Ue,this.minFilter=Ue,this.wrapR=On,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Eh extends Ve{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Ue,this.minFilter=Ue,this.wrapR=On,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const rr=class rr{constructor(t,e,n,i,r,a,o,c,l,d,f,h,p,_,v,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,a,o,c,l,d,f,h,p,_,v,m)}set(t,e,n,i,r,a,o,c,l,d,f,h,p,_,v,m){const u=this.elements;return u[0]=t,u[4]=e,u[8]=n,u[12]=i,u[1]=r,u[5]=a,u[9]=o,u[13]=c,u[2]=l,u[6]=d,u[10]=f,u[14]=h,u[3]=p,u[7]=_,u[11]=v,u[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new rr().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();const e=this.elements,n=t.elements,i=1/Ti.setFromMatrixColumn(t,0).length(),r=1/Ti.setFromMatrixColumn(t,1).length(),a=1/Ti.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,i=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(i),l=Math.sin(i),d=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){const h=a*d,p=a*f,_=o*d,v=o*f;e[0]=c*d,e[4]=-c*f,e[8]=l,e[1]=p+_*l,e[5]=h-v*l,e[9]=-o*c,e[2]=v-h*l,e[6]=_+p*l,e[10]=a*c}else if(t.order==="YXZ"){const h=c*d,p=c*f,_=l*d,v=l*f;e[0]=h+v*o,e[4]=_*o-p,e[8]=a*l,e[1]=a*f,e[5]=a*d,e[9]=-o,e[2]=p*o-_,e[6]=v+h*o,e[10]=a*c}else if(t.order==="ZXY"){const h=c*d,p=c*f,_=l*d,v=l*f;e[0]=h-v*o,e[4]=-a*f,e[8]=_+p*o,e[1]=p+_*o,e[5]=a*d,e[9]=v-h*o,e[2]=-a*l,e[6]=o,e[10]=a*c}else if(t.order==="ZYX"){const h=a*d,p=a*f,_=o*d,v=o*f;e[0]=c*d,e[4]=_*l-p,e[8]=h*l+v,e[1]=c*f,e[5]=v*l+h,e[9]=p*l-_,e[2]=-l,e[6]=o*c,e[10]=a*c}else if(t.order==="YZX"){const h=a*c,p=a*l,_=o*c,v=o*l;e[0]=c*d,e[4]=v-h*f,e[8]=_*f+p,e[1]=f,e[5]=a*d,e[9]=-o*d,e[2]=-l*d,e[6]=p*f+_,e[10]=h-v*f}else if(t.order==="XZY"){const h=a*c,p=a*l,_=o*c,v=o*l;e[0]=c*d,e[4]=-f,e[8]=l*d,e[1]=h*f+v,e[5]=a*d,e[9]=p*f-_,e[2]=_*f-p,e[6]=o*d,e[10]=v*f+h}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Ah,t,Rh)}lookAt(t,e,n){const i=this.elements;return Qe.subVectors(t,e),Qe.lengthSq()===0&&(Qe.z=1),Qe.normalize(),qn.crossVectors(n,Qe),qn.lengthSq()===0&&(Math.abs(n.z)===1?Qe.x+=1e-4:Qe.z+=1e-4,Qe.normalize(),qn.crossVectors(n,Qe)),qn.normalize(),xs.crossVectors(Qe,qn),i[0]=qn.x,i[4]=xs.x,i[8]=Qe.x,i[1]=qn.y,i[5]=xs.y,i[9]=Qe.y,i[2]=qn.z,i[6]=xs.z,i[10]=Qe.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],d=n[1],f=n[5],h=n[9],p=n[13],_=n[2],v=n[6],m=n[10],u=n[14],b=n[3],C=n[7],S=n[11],E=n[15],y=i[0],A=i[4],x=i[8],T=i[12],P=i[1],I=i[5],N=i[9],V=i[13],X=i[2],F=i[6],$=i[10],W=i[14],j=i[3],st=i[7],ut=i[11],xt=i[15];return r[0]=a*y+o*P+c*X+l*j,r[4]=a*A+o*I+c*F+l*st,r[8]=a*x+o*N+c*$+l*ut,r[12]=a*T+o*V+c*W+l*xt,r[1]=d*y+f*P+h*X+p*j,r[5]=d*A+f*I+h*F+p*st,r[9]=d*x+f*N+h*$+p*ut,r[13]=d*T+f*V+h*W+p*xt,r[2]=_*y+v*P+m*X+u*j,r[6]=_*A+v*I+m*F+u*st,r[10]=_*x+v*N+m*$+u*ut,r[14]=_*T+v*V+m*W+u*xt,r[3]=b*y+C*P+S*X+E*j,r[7]=b*A+C*I+S*F+E*st,r[11]=b*x+C*N+S*$+E*ut,r[15]=b*T+C*V+S*W+E*xt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],i=t[8],r=t[12],a=t[1],o=t[5],c=t[9],l=t[13],d=t[2],f=t[6],h=t[10],p=t[14],_=t[3],v=t[7],m=t[11],u=t[15],b=c*p-l*h,C=o*p-l*f,S=o*h-c*f,E=a*p-l*d,y=a*h-c*d,A=a*f-o*d;return e*(v*b-m*C+u*S)-n*(_*b-m*E+u*y)+i*(_*C-v*E+u*A)-r*(_*S-v*y+m*A)}determinantAffine(){const t=this.elements,e=t[0],n=t[4],i=t[8],r=t[1],a=t[5],o=t[9],c=t[2],l=t[6],d=t[10];return e*(a*d-o*l)-n*(r*d-o*c)+i*(r*l-a*c)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],d=t[8],f=t[9],h=t[10],p=t[11],_=t[12],v=t[13],m=t[14],u=t[15],b=e*o-n*a,C=e*c-i*a,S=e*l-r*a,E=n*c-i*o,y=n*l-r*o,A=i*l-r*c,x=d*v-f*_,T=d*m-h*_,P=d*u-p*_,I=f*m-h*v,N=f*u-p*v,V=h*u-p*m,X=b*V-C*N+S*I+E*P-y*T+A*x;if(X===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const F=1/X;return t[0]=(o*V-c*N+l*I)*F,t[1]=(i*N-n*V-r*I)*F,t[2]=(v*A-m*y+u*E)*F,t[3]=(h*y-f*A-p*E)*F,t[4]=(c*P-a*V-l*T)*F,t[5]=(e*V-i*P+r*T)*F,t[6]=(m*S-_*A-u*C)*F,t[7]=(d*A-h*S+p*C)*F,t[8]=(a*N-o*P+l*x)*F,t[9]=(n*P-e*N-r*x)*F,t[10]=(_*y-v*S+u*b)*F,t[11]=(f*S-d*y-p*b)*F,t[12]=(o*T-a*I-c*x)*F,t[13]=(e*I-n*T+i*x)*F,t[14]=(v*C-_*E-m*b)*F,t[15]=(d*E-f*C+h*b)*F,this}scale(t){const e=this.elements,n=t.x,i=t.y,r=t.z;return e[0]*=n,e[4]*=i,e[8]*=r,e[1]*=n,e[5]*=i,e[9]*=r,e[2]*=n,e[6]*=i,e[10]*=r,e[3]*=n,e[7]*=i,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),i=Math.sin(e),r=1-n,a=t.x,o=t.y,c=t.z,l=r*a,d=r*o;return this.set(l*a+n,l*o-i*c,l*c+i*o,0,l*o+i*c,d*o+n,d*c-i*a,0,l*c-i*o,d*c+i*a,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,r,a){return this.set(1,n,r,0,t,1,a,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){const i=this.elements,r=e._x,a=e._y,o=e._z,c=e._w,l=r+r,d=a+a,f=o+o,h=r*l,p=r*d,_=r*f,v=a*d,m=a*f,u=o*f,b=c*l,C=c*d,S=c*f,E=n.x,y=n.y,A=n.z;return i[0]=(1-(v+u))*E,i[1]=(p+S)*E,i[2]=(_-C)*E,i[3]=0,i[4]=(p-S)*y,i[5]=(1-(h+u))*y,i[6]=(m+b)*y,i[7]=0,i[8]=(_+C)*A,i[9]=(m-b)*A,i[10]=(1-(h+v))*A,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){const i=this.elements;t.x=i[12],t.y=i[13],t.z=i[14];const r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=Ti.set(i[0],i[1],i[2]).length();const o=Ti.set(i[4],i[5],i[6]).length(),c=Ti.set(i[8],i[9],i[10]).length();r<0&&(a=-a),cn.copy(this);const l=1/a,d=1/o,f=1/c;return cn.elements[0]*=l,cn.elements[1]*=l,cn.elements[2]*=l,cn.elements[4]*=d,cn.elements[5]*=d,cn.elements[6]*=d,cn.elements[8]*=f,cn.elements[9]*=f,cn.elements[10]*=f,e.setFromRotationMatrix(cn),n.x=a,n.y=o,n.z=c,this}makePerspective(t,e,n,i,r,a,o=En,c=!1){const l=this.elements,d=2*r/(e-t),f=2*r/(n-i),h=(e+t)/(e-t),p=(n+i)/(n-i);let _,v;if(c)_=r/(a-r),v=a*r/(a-r);else if(o===En)_=-(a+r)/(a-r),v=-2*a*r/(a-r);else if(o===fs)_=-a/(a-r),v=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=d,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=f,l[9]=p,l[13]=0,l[2]=0,l[6]=0,l[10]=_,l[14]=v,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,i,r,a,o=En,c=!1){const l=this.elements,d=2/(e-t),f=2/(n-i),h=-(e+t)/(e-t),p=-(n+i)/(n-i);let _,v;if(c)_=1/(a-r),v=a/(a-r);else if(o===En)_=-2/(a-r),v=-(a+r)/(a-r);else if(o===fs)_=-1/(a-r),v=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=d,l[4]=0,l[8]=0,l[12]=h,l[1]=0,l[5]=f,l[9]=0,l[13]=p,l[2]=0,l[6]=0,l[10]=_,l[14]=v,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};rr.prototype.isMatrix4=!0;let xe=rr;const Ti=new L,cn=new xe,Ah=new L(0,0,0),Rh=new L(1,1,1),qn=new L,xs=new L,Qe=new L,Fo=new xe,Oo=new qi;class ii{constructor(t=0,e=0,n=0,i=ii.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const i=t.elements,r=i[0],a=i[4],o=i[8],c=i[1],l=i[5],d=i[9],f=i[2],h=i[6],p=i[10];switch(e){case"XYZ":this._y=Math.asin($t(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-d,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(h,l),this._z=0);break;case"YXZ":this._x=Math.asin(-$t(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin($t(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-f,p),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-$t(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(h,p),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin($t(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-d,l),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-$t(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(h,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-d,p),this._y=0);break;default:It("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Fo.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Fo,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Oo.setFromEuler(this),this.setFromQuaternion(Oo,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}ii.DEFAULT_ORDER="XYZ";class ic{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Ch=0;const zo=new L,wi=new qi,In=new xe,vs=new L,Qi=new L,Ph=new L,Lh=new qi,Bo=new L(1,0,0),Ho=new L(0,1,0),Go=new L(0,0,1),Vo={type:"added"},Ih={type:"removed"},Ei={type:"childadded",child:null},yr={type:"childremoved",child:null};class Ie extends xi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ch++}),this.uuid=us(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Ie.DEFAULT_UP.clone();const t=new L,e=new ii,n=new qi,i=new L(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new xe},normalMatrix:{value:new Ut}}),this.matrix=new xe,this.matrixWorld=new xe,this.matrixAutoUpdate=Ie.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Ie.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ic,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return wi.setFromAxisAngle(t,e),this.quaternion.multiply(wi),this}rotateOnWorldAxis(t,e){return wi.setFromAxisAngle(t,e),this.quaternion.premultiply(wi),this}rotateX(t){return this.rotateOnAxis(Bo,t)}rotateY(t){return this.rotateOnAxis(Ho,t)}rotateZ(t){return this.rotateOnAxis(Go,t)}translateOnAxis(t,e){return zo.copy(t).applyQuaternion(this.quaternion),this.position.add(zo.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Bo,t)}translateY(t){return this.translateOnAxis(Ho,t)}translateZ(t){return this.translateOnAxis(Go,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(In.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?vs.copy(t):vs.set(t,e,n);const i=this.parent;this.updateWorldMatrix(!0,!1),Qi.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?In.lookAt(Qi,vs,this.up):In.lookAt(vs,Qi,this.up),this.quaternion.setFromRotationMatrix(In),i&&(In.extractRotation(i.matrixWorld),wi.setFromRotationMatrix(In),this.quaternion.premultiply(wi.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(jt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Vo),Ei.child=t,this.dispatchEvent(Ei),Ei.child=null):jt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Ih),yr.child=t,this.dispatchEvent(yr),yr.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),In.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),In.multiply(t.parent.matrixWorld)),t.applyMatrix4(In),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Vo),Ei.child=t,this.dispatchEvent(Ei),Ei.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){const a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Qi,t,Ph),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Qi,Lh,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const t=this.pivot;if(t!==null){const e=t.x,n=t.y,i=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*i,r[13]+=n-r[1]*e-r[5]*n-r[9]*i,r[14]+=i-r[2]*e-r[6]*n-r[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){const i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){const r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),this.static!==!1&&(i.static=this.static),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(o=>({...o})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(t),i.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const c=o.shapes;if(Array.isArray(c))for(let l=0,d=c.length;l<d;l++){const f=c[l];r(t.shapes,f)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(t.materials,this.material[c]));i.material=o}else i.material=r(t.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){const c=this.animations[o];i.animations.push(r(t.animations,c))}}if(e){const o=a(t.geometries),c=a(t.materials),l=a(t.textures),d=a(t.images),f=a(t.shapes),h=a(t.skeletons),p=a(t.animations),_=a(t.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),d.length>0&&(n.images=d),f.length>0&&(n.shapes=f),h.length>0&&(n.skeletons=h),p.length>0&&(n.animations=p),_.length>0&&(n.nodes=_)}return n.object=i,n;function a(o){const c=[];for(const l in o){const d=o[l];delete d.metadata,c.push(d)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const i=t.children[n];this.add(i.clone())}return this}}Ie.DEFAULT_UP=new L(0,1,0);Ie.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ie.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class oe extends Ie{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Dh={type:"move"};class Tr{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new oe,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new oe,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new oe,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,r=null,a=null;const o=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){a=!0;for(const v of t.hand.values()){const m=e.getJointPose(v,n),u=this._getHandJoint(l,v);m!==null&&(u.matrix.fromArray(m.transform.matrix),u.matrix.decompose(u.position,u.rotation,u.scale),u.matrixWorldNeedsUpdate=!0,u.jointRadius=m.radius),u.visible=m!==null}const d=l.joints["index-finger-tip"],f=l.joints["thumb-tip"],h=d.position.distanceTo(f.position),p=.02,_=.005;l.inputState.pinching&&h>p+_?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&h<=p-_&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Dh)))}return o!==null&&(o.visible=i!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new oe;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const sc={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},$n={h:0,s:0,l:0},Ms={h:0,s:0,l:0};function wr(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}class zt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=ge){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,qt.colorSpaceToWorking(this,e),this}setRGB(t,e,n,i=qt.workingColorSpace){return this.r=t,this.g=e,this.b=n,qt.colorSpaceToWorking(this,i),this}setHSL(t,e,n,i=qt.workingColorSpace){if(t=Mh(t,1),e=$t(e,0,1),n=$t(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=wr(a,r,t+1/3),this.g=wr(a,r,t),this.b=wr(a,r,t-1/3)}return qt.colorSpaceToWorking(this,i),this}setStyle(t,e=ge){function n(r){r!==void 0&&parseFloat(r)<1&&It("Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:It("Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=i[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);It("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=ge){const n=sc[t.toLowerCase()];return n!==void 0?this.setHex(n,e):It("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Bn(t.r),this.g=Bn(t.g),this.b=Bn(t.b),this}copyLinearToSRGB(t){return this.r=Bi(t.r),this.g=Bi(t.g),this.b=Bi(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=ge){return qt.workingToColorSpace(Be.copy(this),t),Math.round($t(Be.r*255,0,255))*65536+Math.round($t(Be.g*255,0,255))*256+Math.round($t(Be.b*255,0,255))}getHexString(t=ge){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=qt.workingColorSpace){qt.workingToColorSpace(Be.copy(this),e);const n=Be.r,i=Be.g,r=Be.b,a=Math.max(n,i,r),o=Math.min(n,i,r);let c,l;const d=(o+a)/2;if(o===a)c=0,l=0;else{const f=a-o;switch(l=d<=.5?f/(a+o):f/(2-a-o),a){case n:c=(i-r)/f+(i<r?6:0);break;case i:c=(r-n)/f+2;break;case r:c=(n-i)/f+4;break}c/=6}return t.h=c,t.s=l,t.l=d,t}getRGB(t,e=qt.workingColorSpace){return qt.workingToColorSpace(Be.copy(this),e),t.r=Be.r,t.g=Be.g,t.b=Be.b,t}getStyle(t=ge){qt.workingToColorSpace(Be.copy(this),t);const e=Be.r,n=Be.g,i=Be.b;return t!==ge?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL($n),this.setHSL($n.h+t,$n.s+e,$n.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL($n),t.getHSL(Ms);const n=xr($n.h,Ms.h,e),i=xr($n.s,Ms.s,e),r=xr($n.l,Ms.l,e);return this.setHSL(n,i,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,i=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*i,this.g=r[1]*e+r[4]*n+r[7]*i,this.b=r[2]*e+r[5]*n+r[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Be=new zt;zt.NAMES=sc;class Uh extends Ie{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ii,this.environmentIntensity=1,this.environmentRotation=new ii,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}const hn=new L,Dn=new L,Er=new L,Un=new L,Ai=new L,Ri=new L,Wo=new L,Ar=new L,Rr=new L,Cr=new L,Pr=new _e,Lr=new _e,Ir=new _e;class mn{constructor(t=new L,e=new L,n=new L){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),hn.subVectors(t,e),i.cross(hn);const r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(t,e,n,i,r){hn.subVectors(i,e),Dn.subVectors(n,e),Er.subVectors(t,e);const a=hn.dot(hn),o=hn.dot(Dn),c=hn.dot(Er),l=Dn.dot(Dn),d=Dn.dot(Er),f=a*l-o*o;if(f===0)return r.set(0,0,0),null;const h=1/f,p=(l*c-o*d)*h,_=(a*d-o*c)*h;return r.set(1-p-_,_,p)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,Un)===null?!1:Un.x>=0&&Un.y>=0&&Un.x+Un.y<=1}static getInterpolation(t,e,n,i,r,a,o,c){return this.getBarycoord(t,e,n,i,Un)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Un.x),c.addScaledVector(a,Un.y),c.addScaledVector(o,Un.z),c)}static getInterpolatedAttribute(t,e,n,i,r,a){return Pr.setScalar(0),Lr.setScalar(0),Ir.setScalar(0),Pr.fromBufferAttribute(t,e),Lr.fromBufferAttribute(t,n),Ir.fromBufferAttribute(t,i),a.setScalar(0),a.addScaledVector(Pr,r.x),a.addScaledVector(Lr,r.y),a.addScaledVector(Ir,r.z),a}static isFrontFacing(t,e,n,i){return hn.subVectors(n,e),Dn.subVectors(t,e),hn.cross(Dn).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return hn.subVectors(this.c,this.b),Dn.subVectors(this.a,this.b),hn.cross(Dn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return mn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return mn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,r){return mn.getInterpolation(t,this.a,this.b,this.c,e,n,i,r)}containsPoint(t){return mn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return mn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,i=this.b,r=this.c;let a,o;Ai.subVectors(i,n),Ri.subVectors(r,n),Ar.subVectors(t,n);const c=Ai.dot(Ar),l=Ri.dot(Ar);if(c<=0&&l<=0)return e.copy(n);Rr.subVectors(t,i);const d=Ai.dot(Rr),f=Ri.dot(Rr);if(d>=0&&f<=d)return e.copy(i);const h=c*f-d*l;if(h<=0&&c>=0&&d<=0)return a=c/(c-d),e.copy(n).addScaledVector(Ai,a);Cr.subVectors(t,r);const p=Ai.dot(Cr),_=Ri.dot(Cr);if(_>=0&&p<=_)return e.copy(r);const v=p*l-c*_;if(v<=0&&l>=0&&_<=0)return o=l/(l-_),e.copy(n).addScaledVector(Ri,o);const m=d*_-p*f;if(m<=0&&f-d>=0&&p-_>=0)return Wo.subVectors(r,i),o=(f-d)/(f-d+(p-_)),e.copy(i).addScaledVector(Wo,o);const u=1/(m+v+h);return a=v*u,o=h*u,e.copy(n).addScaledVector(Ai,a).addScaledVector(Ri,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}class ps{constructor(t=new L(1/0,1/0,1/0),e=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(dn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(dn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=dn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,dn):dn.fromBufferAttribute(r,a),dn.applyMatrix4(t.matrixWorld),this.expandByPoint(dn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ss.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ss.copy(n.boundingBox)),Ss.applyMatrix4(t.matrixWorld),this.union(Ss)}const i=t.children;for(let r=0,a=i.length;r<a;r++)this.expandByObject(i[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,dn),dn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(ji),bs.subVectors(this.max,ji),Ci.subVectors(t.a,ji),Pi.subVectors(t.b,ji),Li.subVectors(t.c,ji),Yn.subVectors(Pi,Ci),Kn.subVectors(Li,Pi),ai.subVectors(Ci,Li);let e=[0,-Yn.z,Yn.y,0,-Kn.z,Kn.y,0,-ai.z,ai.y,Yn.z,0,-Yn.x,Kn.z,0,-Kn.x,ai.z,0,-ai.x,-Yn.y,Yn.x,0,-Kn.y,Kn.x,0,-ai.y,ai.x,0];return!Dr(e,Ci,Pi,Li,bs)||(e=[1,0,0,0,1,0,0,0,1],!Dr(e,Ci,Pi,Li,bs))?!1:(ys.crossVectors(Yn,Kn),e=[ys.x,ys.y,ys.z],Dr(e,Ci,Pi,Li,bs))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,dn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(dn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Nn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Nn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Nn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Nn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Nn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Nn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Nn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Nn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Nn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const Nn=[new L,new L,new L,new L,new L,new L,new L,new L],dn=new L,Ss=new ps,Ci=new L,Pi=new L,Li=new L,Yn=new L,Kn=new L,ai=new L,ji=new L,bs=new L,ys=new L,oi=new L;function Dr(s,t,e,n,i){for(let r=0,a=s.length-3;r<=a;r+=3){oi.fromArray(s,r);const o=i.x*Math.abs(oi.x)+i.y*Math.abs(oi.y)+i.z*Math.abs(oi.z),c=t.dot(oi),l=e.dot(oi),d=n.dot(oi);if(Math.max(-Math.max(c,l,d),Math.min(c,l,d))>o)return!1}return!0}const Te=new L,Ts=new Ft;let Nh=0;class Cn extends xi{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Nh++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Po,this.updateRanges=[],this.gpuType=wn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Ts.fromBufferAttribute(this,e),Ts.applyMatrix3(t),this.setXY(e,Ts.x,Ts.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Te.fromBufferAttribute(this,e),Te.applyMatrix3(t),this.setXYZ(e,Te.x,Te.y,Te.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Te.fromBufferAttribute(this,e),Te.applyMatrix4(t),this.setXYZ(e,Te.x,Te.y,Te.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Te.fromBufferAttribute(this,e),Te.applyNormalMatrix(t),this.setXYZ(e,Te.x,Te.y,Te.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Te.fromBufferAttribute(this,e),Te.transformDirection(t),this.setXYZ(e,Te.x,Te.y,Te.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Ji(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=$e(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Ji(e,this.array)),e}setX(t,e){return this.normalized&&(e=$e(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Ji(e,this.array)),e}setY(t,e){return this.normalized&&(e=$e(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Ji(e,this.array)),e}setZ(t,e){return this.normalized&&(e=$e(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Ji(e,this.array)),e}setW(t,e){return this.normalized&&(e=$e(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=$e(e,this.array),n=$e(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=$e(e,this.array),n=$e(n,this.array),i=$e(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t*=this.itemSize,this.normalized&&(e=$e(e,this.array),n=$e(n,this.array),i=$e(i,this.array),r=$e(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Po&&(t.usage=this.usage),t}dispose(){this.dispatchEvent({type:"dispose"})}}class rc extends Cn{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class ac extends Cn{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class ie extends Cn{constructor(t,e,n){super(new Float32Array(t),e,n)}}const kh=new ps,ts=new L,Ur=new L;class or{constructor(t=new L,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):kh.setFromPoints(t).getCenter(n);let i=0;for(let r=0,a=t.length;r<a;r++)i=Math.max(i,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ts.subVectors(t,this.center);const e=ts.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(ts,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Ur.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ts.copy(t.center).add(Ur)),this.expandByPoint(ts.copy(t.center).sub(Ur))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}let Fh=0;const sn=new xe,Nr=new Ie,Ii=new L,je=new ps,es=new ps,Re=new L;class ke extends xi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Fh++}),this.uuid=us(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(gh(t)?ac:rc)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new Ut().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return sn.makeRotationFromQuaternion(t),this.applyMatrix4(sn),this}rotateX(t){return sn.makeRotationX(t),this.applyMatrix4(sn),this}rotateY(t){return sn.makeRotationY(t),this.applyMatrix4(sn),this}rotateZ(t){return sn.makeRotationZ(t),this.applyMatrix4(sn),this}translate(t,e,n){return sn.makeTranslation(t,e,n),this.applyMatrix4(sn),this}scale(t,e,n){return sn.makeScale(t,e,n),this.applyMatrix4(sn),this}lookAt(t){return Nr.lookAt(t),Nr.updateMatrix(),this.applyMatrix4(Nr.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ii).negate(),this.translate(Ii.x,Ii.y,Ii.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let i=0,r=t.length;i<r;i++){const a=t[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ie(n,3))}else{const n=Math.min(t.length,e.count);for(let i=0;i<n;i++){const r=t[i];e.setXYZ(i,r.x,r.y,r.z||0)}t.length>e.count&&It("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ps);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){jt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){const r=e[n];je.setFromBufferAttribute(r),this.morphTargetsRelative?(Re.addVectors(this.boundingBox.min,je.min),this.boundingBox.expandByPoint(Re),Re.addVectors(this.boundingBox.max,je.max),this.boundingBox.expandByPoint(Re)):(this.boundingBox.expandByPoint(je.min),this.boundingBox.expandByPoint(je.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&jt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new or);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){jt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(t){const n=this.boundingSphere.center;if(je.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){const o=e[r];es.setFromBufferAttribute(o),this.morphTargetsRelative?(Re.addVectors(je.min,es.min),je.expandByPoint(Re),Re.addVectors(je.max,es.max),je.expandByPoint(Re)):(je.expandByPoint(es.min),je.expandByPoint(es.max))}je.getCenter(n);let i=0;for(let r=0,a=t.count;r<a;r++)Re.fromBufferAttribute(t,r),i=Math.max(i,n.distanceToSquared(Re));if(e)for(let r=0,a=e.length;r<a;r++){const o=e[r],c=this.morphTargetsRelative;for(let l=0,d=o.count;l<d;l++)Re.fromBufferAttribute(o,l),c&&(Ii.fromBufferAttribute(t,l),Re.add(Ii)),i=Math.max(i,n.distanceToSquared(Re))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&jt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){jt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,i=e.normal,r=e.uv;let a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Cn(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));const o=[],c=[];for(let x=0;x<n.count;x++)o[x]=new L,c[x]=new L;const l=new L,d=new L,f=new L,h=new Ft,p=new Ft,_=new Ft,v=new L,m=new L;function u(x,T,P){l.fromBufferAttribute(n,x),d.fromBufferAttribute(n,T),f.fromBufferAttribute(n,P),h.fromBufferAttribute(r,x),p.fromBufferAttribute(r,T),_.fromBufferAttribute(r,P),d.sub(l),f.sub(l),p.sub(h),_.sub(h);const I=1/(p.x*_.y-_.x*p.y);isFinite(I)&&(v.copy(d).multiplyScalar(_.y).addScaledVector(f,-p.y).multiplyScalar(I),m.copy(f).multiplyScalar(p.x).addScaledVector(d,-_.x).multiplyScalar(I),o[x].add(v),o[T].add(v),o[P].add(v),c[x].add(m),c[T].add(m),c[P].add(m))}let b=this.groups;b.length===0&&(b=[{start:0,count:t.count}]);for(let x=0,T=b.length;x<T;++x){const P=b[x],I=P.start,N=P.count;for(let V=I,X=I+N;V<X;V+=3)u(t.getX(V+0),t.getX(V+1),t.getX(V+2))}const C=new L,S=new L,E=new L,y=new L;function A(x){E.fromBufferAttribute(i,x),y.copy(E);const T=o[x];C.copy(T),C.sub(E.multiplyScalar(E.dot(T))).normalize(),S.crossVectors(y,T);const I=S.dot(c[x])<0?-1:1;a.setXYZW(x,C.x,C.y,C.z,I)}for(let x=0,T=b.length;x<T;++x){const P=b[x],I=P.start,N=P.count;for(let V=I,X=I+N;V<X;V+=3)A(t.getX(V+0)),A(t.getX(V+1)),A(t.getX(V+2))}this._transformed=!0}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Cn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let h=0,p=n.count;h<p;h++)n.setXYZ(h,0,0,0);const i=new L,r=new L,a=new L,o=new L,c=new L,l=new L,d=new L,f=new L;if(t)for(let h=0,p=t.count;h<p;h+=3){const _=t.getX(h+0),v=t.getX(h+1),m=t.getX(h+2);i.fromBufferAttribute(e,_),r.fromBufferAttribute(e,v),a.fromBufferAttribute(e,m),d.subVectors(a,r),f.subVectors(i,r),d.cross(f),o.fromBufferAttribute(n,_),c.fromBufferAttribute(n,v),l.fromBufferAttribute(n,m),o.add(d),c.add(d),l.add(d),n.setXYZ(_,o.x,o.y,o.z),n.setXYZ(v,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let h=0,p=e.count;h<p;h+=3)i.fromBufferAttribute(e,h+0),r.fromBufferAttribute(e,h+1),a.fromBufferAttribute(e,h+2),d.subVectors(a,r),f.subVectors(i,r),d.cross(f),n.setXYZ(h+0,d.x,d.y,d.z),n.setXYZ(h+1,d.x,d.y,d.z),n.setXYZ(h+2,d.x,d.y,d.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Re.fromBufferAttribute(t,e),Re.normalize(),t.setXYZ(e,Re.x,Re.y,Re.z)}toNonIndexed(){function t(o,c){const l=o.array,d=o.itemSize,f=o.normalized,h=new l.constructor(c.length*d);let p=0,_=0;for(let v=0,m=c.length;v<m;v++){o.isInterleavedBufferAttribute?p=c[v]*o.data.stride+o.offset:p=c[v]*d;for(let u=0;u<d;u++)h[_++]=l[p++]}return new Cn(h,d,f)}if(this.index===null)return It("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new ke,n=this.index.array,i=this.attributes;for(const o in i){const c=i[o],l=t(c,n);e.setAttribute(o,l)}const r=this.morphAttributes;for(const o in r){const c=[],l=r[o];for(let d=0,f=l.length;d<f;d++){const h=l[d],p=t(h,n);c.push(p)}e.morphAttributes[o]=c}e.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,c=a.length;o<c;o++){const l=a[o];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const c in n){const l=n[c];t.data.attributes[c]=l.toJSON(t.data)}const i={};let r=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],d=[];for(let f=0,h=l.length;f<h;f++){const p=l[f];d.push(p.toJSON(t.data))}d.length>0&&(i[c]=d,r=!0)}r&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone());const i=t.attributes;for(const l in i){const d=i[l];this.setAttribute(l,d.clone(e))}const r=t.morphAttributes;for(const l in r){const d=[],f=r[l];for(let h=0,p=f.length;h<p;h++)d.push(f[h].clone(e));this.morphAttributes[l]=d}this.morphTargetsRelative=t.morphTargetsRelative;const a=t.groups;for(let l=0,d=a.length;l<d;l++){const f=a[l];this.addGroup(f.start,f.count,f.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}let Oh=0;class $i extends xi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Oh++}),this.uuid=us(),this.name="",this.type="Material",this.blending=Oi,this.side=ni,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=jr,this.blendDst=ta,this.blendEquation=fi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new zt(0,0,0),this.blendAlpha=0,this.depthFunc=Hi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Co,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=bi,this.stencilZFail=bi,this.stencilZPass=bi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){It(`Material: parameter '${e}' has value of undefined.`);continue}const i=this[e];if(i===void 0){It(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector2&&n&&n.isVector2||i&&i.isEuler&&n&&n.isEuler||i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Oi&&(n.blending=this.blending),this.side!==ni&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==jr&&(n.blendSrc=this.blendSrc),this.blendDst!==ta&&(n.blendDst=this.blendDst),this.blendEquation!==fi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Hi&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Co&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==bi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==bi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==bi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.allowOverride===!1&&(n.allowOverride=!1),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){const a=[];for(const o in r){const c=r[o];delete c.metadata,a.push(c)}return a}if(e){const r=i(t.textures),a=i(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new zt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessRange=t.iridescenceThicknessRange),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Ft().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ft().fromArray(t.clearcoatNormalScale)),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const i=e.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}const kn=new L,kr=new L,ws=new L,Zn=new L,Fr=new L,Es=new L,Or=new L;class oc{constructor(t=new L,e=new L(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,kn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=kn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(kn.copy(this.origin).addScaledVector(this.direction,e),kn.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){kr.copy(t).add(e).multiplyScalar(.5),ws.copy(e).sub(t).normalize(),Zn.copy(this.origin).sub(kr);const r=t.distanceTo(e)*.5,a=-this.direction.dot(ws),o=Zn.dot(this.direction),c=-Zn.dot(ws),l=Zn.lengthSq(),d=Math.abs(1-a*a);let f,h,p,_;if(d>0)if(f=a*c-o,h=a*o-c,_=r*d,f>=0)if(h>=-_)if(h<=_){const v=1/d;f*=v,h*=v,p=f*(f+a*h+2*o)+h*(a*f+h+2*c)+l}else h=r,f=Math.max(0,-(a*h+o)),p=-f*f+h*(h+2*c)+l;else h=-r,f=Math.max(0,-(a*h+o)),p=-f*f+h*(h+2*c)+l;else h<=-_?(f=Math.max(0,-(-a*r+o)),h=f>0?-r:Math.min(Math.max(-r,-c),r),p=-f*f+h*(h+2*c)+l):h<=_?(f=0,h=Math.min(Math.max(-r,-c),r),p=h*(h+2*c)+l):(f=Math.max(0,-(a*r+o)),h=f>0?r:Math.min(Math.max(-r,-c),r),p=-f*f+h*(h+2*c)+l);else h=a>0?-r:r,f=Math.max(0,-(a*h+o)),p=-f*f+h*(h+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,f),i&&i.copy(kr).addScaledVector(ws,h),p}intersectSphere(t,e){kn.subVectors(t.center,this.origin);const n=kn.dot(this.direction),i=kn.dot(kn)-n*n,r=t.radius*t.radius;if(i>r)return null;const a=Math.sqrt(r-i),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,r,a,o,c;const l=1/this.direction.x,d=1/this.direction.y,f=1/this.direction.z,h=this.origin;return l>=0?(n=(t.min.x-h.x)*l,i=(t.max.x-h.x)*l):(n=(t.max.x-h.x)*l,i=(t.min.x-h.x)*l),d>=0?(r=(t.min.y-h.y)*d,a=(t.max.y-h.y)*d):(r=(t.max.y-h.y)*d,a=(t.min.y-h.y)*d),n>a||r>i||((r>n||isNaN(n))&&(n=r),(a<i||isNaN(i))&&(i=a),f>=0?(o=(t.min.z-h.z)*f,c=(t.max.z-h.z)*f):(o=(t.max.z-h.z)*f,c=(t.min.z-h.z)*f),n>c||o>i)||((o>n||n!==n)&&(n=o),(c<i||i!==i)&&(i=c),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,kn)!==null}intersectTriangle(t,e,n,i,r){Fr.subVectors(e,t),Es.subVectors(n,t),Or.crossVectors(Fr,Es);let a=this.direction.dot(Or),o;if(a>0){if(i)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Zn.subVectors(this.origin,t);const c=o*this.direction.dot(Es.crossVectors(Zn,Es));if(c<0)return null;const l=o*this.direction.dot(Fr.cross(Zn));if(l<0||c+l>a)return null;const d=-o*Zn.dot(Or);return d<0?null:this.at(d/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Fn extends $i{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new zt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ii,this.combine=Bl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Xo=new xe,li=new oc,As=new or,qo=new L,Rs=new L,Cs=new L,Ps=new L,zr=new L,Ls=new L,$o=new L,Is=new L;class pt extends Ie{constructor(t=new ke,e=new Fn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){const o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){const n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(i,t);const o=this.morphTargetInfluences;if(r&&o){Ls.set(0,0,0);for(let c=0,l=r.length;c<l;c++){const d=o[c],f=r[c];d!==0&&(zr.fromBufferAttribute(f,t),a?Ls.addScaledVector(zr,d):Ls.addScaledVector(zr.sub(e),d))}e.add(Ls)}return e}raycast(t,e){const n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),As.copy(n.boundingSphere),As.applyMatrix4(r),li.copy(t.ray).recast(t.near),!(As.containsPoint(li.origin)===!1&&(li.intersectSphere(As,qo)===null||li.origin.distanceToSquared(qo)>(t.far-t.near)**2))&&(Xo.copy(r).invert(),li.copy(t.ray).applyMatrix4(Xo),!(n.boundingBox!==null&&li.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,li)))}_computeIntersections(t,e,n){let i;const r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,d=r.attributes.uv1,f=r.attributes.normal,h=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let _=0,v=h.length;_<v;_++){const m=h[_],u=a[m.materialIndex],b=Math.max(m.start,p.start),C=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));for(let S=b,E=C;S<E;S+=3){const y=o.getX(S),A=o.getX(S+1),x=o.getX(S+2);i=Ds(this,u,t,n,l,d,f,y,A,x),i&&(i.faceIndex=Math.floor(S/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{const _=Math.max(0,p.start),v=Math.min(o.count,p.start+p.count);for(let m=_,u=v;m<u;m+=3){const b=o.getX(m),C=o.getX(m+1),S=o.getX(m+2);i=Ds(this,a,t,n,l,d,f,b,C,S),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}else if(c!==void 0)if(Array.isArray(a))for(let _=0,v=h.length;_<v;_++){const m=h[_],u=a[m.materialIndex],b=Math.max(m.start,p.start),C=Math.min(c.count,Math.min(m.start+m.count,p.start+p.count));for(let S=b,E=C;S<E;S+=3){const y=S,A=S+1,x=S+2;i=Ds(this,u,t,n,l,d,f,y,A,x),i&&(i.faceIndex=Math.floor(S/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{const _=Math.max(0,p.start),v=Math.min(c.count,p.start+p.count);for(let m=_,u=v;m<u;m+=3){const b=m,C=m+1,S=m+2;i=Ds(this,a,t,n,l,d,f,b,C,S),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}}}function zh(s,t,e,n,i,r,a,o){let c;if(t.side===Ze?c=n.intersectTriangle(a,r,i,!0,o):c=n.intersectTriangle(i,r,a,t.side===ni,o),c===null)return null;Is.copy(o),Is.applyMatrix4(s.matrixWorld);const l=e.ray.origin.distanceTo(Is);return l<e.near||l>e.far?null:{distance:l,point:Is.clone(),object:s}}function Ds(s,t,e,n,i,r,a,o,c,l){s.getVertexPosition(o,Rs),s.getVertexPosition(c,Cs),s.getVertexPosition(l,Ps);const d=zh(s,t,e,n,Rs,Cs,Ps,$o);if(d){const f=new L;mn.getBarycoord($o,Rs,Cs,Ps,f),i&&(d.uv=mn.getInterpolatedAttribute(i,o,c,l,f,new Ft)),r&&(d.uv1=mn.getInterpolatedAttribute(r,o,c,l,f,new Ft)),a&&(d.normal=mn.getInterpolatedAttribute(a,o,c,l,f,new L),d.normal.dot(n.direction)>0&&d.normal.multiplyScalar(-1));const h={a:o,b:c,c:l,normal:new L,materialIndex:0};mn.getNormal(Rs,Cs,Ps,h.normal),d.face=h,d.barycoord=f}return d}class Bh extends Ve{constructor(t=null,e=1,n=1,i,r,a,o,c,l=Ue,d=Ue,f,h){super(null,a,o,c,l,d,i,r,f,h),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const Br=new L,Hh=new L,Gh=new Ut;class di{constructor(t=new L(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const i=Br.subVectors(n,e).cross(Hh.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){const i=t.delta(Br),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(i,a)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||Gh.getNormalMatrix(t),i=this.coplanarPoint(Br).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const ci=new or,Vh=new Ft(.5,.5),Us=new L;class io{constructor(t=new di,e=new di,n=new di,i=new di,r=new di,a=new di){this.planes=[t,e,n,i,r,a]}set(t,e,n,i,r,a){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(i),o[4].copy(r),o[5].copy(a),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=En,n=!1){const i=this.planes,r=t.elements,a=r[0],o=r[1],c=r[2],l=r[3],d=r[4],f=r[5],h=r[6],p=r[7],_=r[8],v=r[9],m=r[10],u=r[11],b=r[12],C=r[13],S=r[14],E=r[15];if(i[0].setComponents(l-a,p-d,u-_,E-b).normalize(),i[1].setComponents(l+a,p+d,u+_,E+b).normalize(),i[2].setComponents(l+o,p+f,u+v,E+C).normalize(),i[3].setComponents(l-o,p-f,u-v,E-C).normalize(),n)i[4].setComponents(c,h,m,S).normalize(),i[5].setComponents(l-c,p-h,u-m,E-S).normalize();else if(i[4].setComponents(l-c,p-h,u-m,E-S).normalize(),e===En)i[5].setComponents(l+c,p+h,u+m,E+S).normalize();else if(e===fs)i[5].setComponents(c,h,m,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ci.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ci.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ci)}intersectsSprite(t){ci.center.set(0,0,0);const e=Vh.distanceTo(t.center);return ci.radius=.7071067811865476+e,ci.applyMatrix4(t.matrixWorld),this.intersectsSphere(ci)}intersectsSphere(t){const e=this.planes,n=t.center,i=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const i=e[n];if(Us.x=i.normal.x>0?t.max.x:t.min.x,Us.y=i.normal.y>0?t.max.y:t.min.y,Us.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(Us)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class lc extends $i{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new zt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const Yo=new xe,Ha=new oc,Ns=new or,ks=new L;class Wh extends Ie{constructor(t=new ke,e=new lc){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,i=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ns.copy(n.boundingSphere),Ns.applyMatrix4(i),Ns.radius+=r,t.ray.intersectsSphere(Ns)===!1)return;Yo.copy(i).invert(),Ha.copy(t.ray).applyMatrix4(Yo);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=n.index,f=n.attributes.position;if(l!==null){const h=Math.max(0,a.start),p=Math.min(l.count,a.start+a.count);for(let _=h,v=p;_<v;_++){const m=l.getX(_);ks.fromBufferAttribute(f,m),Ko(ks,m,c,i,t,e,this)}}else{const h=Math.max(0,a.start),p=Math.min(f.count,a.start+a.count);for(let _=h,v=p;_<v;_++)ks.fromBufferAttribute(f,_),Ko(ks,_,c,i,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){const o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function Ko(s,t,e,n,i,r,a){const o=Ha.distanceSqToPoint(s);if(o<e){const c=new L;Ha.closestPointToPoint(s,c),c.applyMatrix4(n);const l=i.ray.origin.distanceTo(c);if(l<i.near||l>i.far)return;r.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}class cc extends Ve{constructor(t=[],e=gi,n,i,r,a,o,c,l,d){super(t,e,n,i,r,a,o,c,l,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class yn extends Ve{constructor(t,e,n,i,r,a,o,c,l){super(t,e,n,i,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Wi extends Ve{constructor(t,e,n=Pn,i,r,a,o=Ue,c=Ue,l,d=Gn,f=1){if(d!==Gn&&d!==mi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const h={width:t,height:e,depth:f};super(h,i,r,a,o,c,d,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new no(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class Xh extends Wi{constructor(t,e=Pn,n=gi,i,r,a=Ue,o=Ue,c,l=Gn){const d={width:t,height:t,depth:1},f=[d,d,d,d,d,d];super(t,t,e,n,i,r,a,o,c,l),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}}class hc extends Ve{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class Ne extends ke{constructor(t=1,e=1,n=1,i=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:r,depthSegments:a};const o=this;i=Math.floor(i),r=Math.floor(r),a=Math.floor(a);const c=[],l=[],d=[],f=[];let h=0,p=0;_("z","y","x",-1,-1,n,e,t,a,r,0),_("z","y","x",1,-1,n,e,-t,a,r,1),_("x","z","y",1,1,t,n,e,i,a,2),_("x","z","y",1,-1,t,n,-e,i,a,3),_("x","y","z",1,-1,t,e,n,i,r,4),_("x","y","z",-1,-1,t,e,-n,i,r,5),this.setIndex(c),this.setAttribute("position",new ie(l,3)),this.setAttribute("normal",new ie(d,3)),this.setAttribute("uv",new ie(f,2));function _(v,m,u,b,C,S,E,y,A,x,T){const P=S/A,I=E/x,N=S/2,V=E/2,X=y/2,F=A+1,$=x+1;let W=0,j=0;const st=new L;for(let ut=0;ut<$;ut++){const xt=ut*I-V;for(let Mt=0;Mt<F;Mt++){const Wt=Mt*P-N;st[v]=Wt*b,st[m]=xt*C,st[u]=X,l.push(st.x,st.y,st.z),st[v]=0,st[m]=0,st[u]=y>0?1:-1,d.push(st.x,st.y,st.z),f.push(Mt/A),f.push(1-ut/x),W+=1}}for(let ut=0;ut<x;ut++)for(let xt=0;xt<A;xt++){const Mt=h+xt+F*ut,Wt=h+xt+F*(ut+1),le=h+(xt+1)+F*(ut+1),Yt=h+(xt+1)+F*ut;c.push(Mt,Wt,Yt),c.push(Wt,le,Yt),j+=6}o.addGroup(p,j,T),p+=j,h+=W}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ne(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}class so extends ke{constructor(t=1,e=1,n=4,i=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:i,heightSegments:r},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),i=Math.max(3,Math.floor(i)),r=Math.max(1,Math.floor(r));const a=[],o=[],c=[],l=[],d=e/2,f=Math.PI/2*t,h=e,p=2*f+h,_=n*2+r,v=i+1,m=new L,u=new L;for(let b=0;b<=_;b++){let C=0,S=0,E=0,y=0;if(b<=n){const T=b/n,P=T*Math.PI/2;S=-d-t*Math.cos(P),E=t*Math.sin(P),y=-t*Math.cos(P),C=T*f}else if(b<=n+r){const T=(b-n)/r;S=-d+T*e,E=t,y=0,C=f+T*h}else{const T=(b-n-r)/n,P=T*Math.PI/2;S=d+t*Math.sin(P),E=t*Math.cos(P),y=t*Math.sin(P),C=f+h+T*f}const A=Math.max(0,Math.min(1,C/p));let x=0;b===0?x=.5/i:b===_&&(x=-.5/i);for(let T=0;T<=i;T++){const P=T/i,I=P*Math.PI*2,N=Math.sin(I),V=Math.cos(I);u.x=-E*V,u.y=S,u.z=E*N,o.push(u.x,u.y,u.z),m.set(-E*V,y,E*N),m.normalize(),c.push(m.x,m.y,m.z),l.push(P+x,A)}if(b>0){const T=(b-1)*v;for(let P=0;P<i;P++){const I=T+P,N=T+P+1,V=b*v+P,X=b*v+P+1;a.push(I,N,V),a.push(N,X,V)}}}this.setIndex(a),this.setAttribute("position",new ie(o,3)),this.setAttribute("normal",new ie(c,3)),this.setAttribute("uv",new ie(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new so(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}}class sr extends ke{constructor(t=1,e=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:i},e=Math.max(3,e);const r=[],a=[],o=[],c=[],l=new L,d=new Ft;a.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let f=0,h=3;f<=e;f++,h+=3){const p=n+f/e*i;l.x=t*Math.cos(p),l.y=t*Math.sin(p),a.push(l.x,l.y,l.z),o.push(0,0,1),d.x=(a[h]/t+1)/2,d.y=(a[h+1]/t+1)/2,c.push(d.x,d.y)}for(let f=1;f<=e;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new ie(a,3)),this.setAttribute("normal",new ie(o,3)),this.setAttribute("uv",new ie(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new sr(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class De extends ke{constructor(t=1,e=1,n=1,i=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};const l=this;i=Math.floor(i),r=Math.floor(r);const d=[],f=[],h=[],p=[];let _=0;const v=[],m=n/2;let u=0;b(),a===!1&&(t>0&&C(!0),e>0&&C(!1)),this.setIndex(d),this.setAttribute("position",new ie(f,3)),this.setAttribute("normal",new ie(h,3)),this.setAttribute("uv",new ie(p,2));function b(){const S=new L,E=new L;let y=0;const A=(e-t)/n;for(let x=0;x<=r;x++){const T=[],P=x/r,I=P*(e-t)+t;for(let N=0;N<=i;N++){const V=N/i,X=V*c+o,F=Math.sin(X),$=Math.cos(X);E.x=I*F,E.y=-P*n+m,E.z=I*$,f.push(E.x,E.y,E.z),S.set(F,A,$).normalize(),h.push(S.x,S.y,S.z),p.push(V,1-P),T.push(_++)}v.push(T)}for(let x=0;x<i;x++)for(let T=0;T<r;T++){const P=v[T][x],I=v[T+1][x],N=v[T+1][x+1],V=v[T][x+1];(t>0||T!==0)&&(d.push(P,I,V),y+=3),(e>0||T!==r-1)&&(d.push(I,N,V),y+=3)}l.addGroup(u,y,0),u+=y}function C(S){const E=_,y=new Ft,A=new L;let x=0;const T=S===!0?t:e,P=S===!0?1:-1;for(let N=1;N<=i;N++)f.push(0,m*P,0),h.push(0,P,0),p.push(.5,.5),_++;const I=_;for(let N=0;N<=i;N++){const X=N/i*c+o,F=Math.cos(X),$=Math.sin(X);A.x=T*$,A.y=m*P,A.z=T*F,f.push(A.x,A.y,A.z),h.push(0,P,0),y.x=F*.5+.5,y.y=$*.5*P+.5,p.push(y.x,y.y),_++}for(let N=0;N<i;N++){const V=E+N,X=I+N;S===!0?d.push(X,X+1,V):d.push(X+1,X,V),x+=3}l.addGroup(u,x,S===!0?1:2),u+=x}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new De(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Yi extends De{constructor(t=1,e=1,n=32,i=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,i,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new Yi(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Ye extends ke{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};const r=t/2,a=e/2,o=Math.floor(n),c=Math.floor(i),l=o+1,d=c+1,f=t/o,h=e/c,p=[],_=[],v=[],m=[];for(let u=0;u<d;u++){const b=u*h-a;for(let C=0;C<l;C++){const S=C*f-r;_.push(S,-b,0),v.push(0,0,1),m.push(C/o),m.push(1-u/c)}}for(let u=0;u<c;u++)for(let b=0;b<o;b++){const C=b+l*u,S=b+l*(u+1),E=b+1+l*(u+1),y=b+1+l*u;p.push(C,S,y),p.push(S,E,y)}this.setIndex(p),this.setAttribute("position",new ie(_,3)),this.setAttribute("normal",new ie(v,3)),this.setAttribute("uv",new ie(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ye(t.width,t.height,t.widthSegments,t.heightSegments)}}class ro extends ke{constructor(t=.5,e=1,n=32,i=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:i,thetaStart:r,thetaLength:a},n=Math.max(3,n),i=Math.max(1,i);const o=[],c=[],l=[],d=[];let f=t;const h=(e-t)/i,p=new L,_=new Ft;for(let v=0;v<=i;v++){for(let m=0;m<=n;m++){const u=r+m/n*a;p.x=f*Math.cos(u),p.y=f*Math.sin(u),c.push(p.x,p.y,p.z),l.push(0,0,1),_.x=(p.x/e+1)/2,_.y=(p.y/e+1)/2,d.push(_.x,_.y)}f+=h}for(let v=0;v<i;v++){const m=v*(n+1);for(let u=0;u<n;u++){const b=u+m,C=b,S=b+n+1,E=b+n+2,y=b+1;o.push(C,S,y),o.push(S,E,y)}}this.setIndex(o),this.setAttribute("position",new ie(c,3)),this.setAttribute("normal",new ie(l,3)),this.setAttribute("uv",new ie(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ro(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class Se extends ke{constructor(t=1,e=32,n=16,i=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const c=Math.min(a+o,Math.PI);let l=0;const d=[],f=new L,h=new L,p=[],_=[],v=[],m=[];for(let u=0;u<=n;u++){const b=[],C=u/n,S=a+C*o,E=t*Math.cos(S),y=Math.sqrt(t*t-E*E);let A=0;u===0&&a===0?A=.5/e:u===n&&c===Math.PI&&(A=-.5/e);for(let x=0;x<=e;x++){const T=x/e,P=i+T*r;f.x=-y*Math.cos(P),f.y=E,f.z=y*Math.sin(P),_.push(f.x,f.y,f.z),h.copy(f).normalize(),v.push(h.x,h.y,h.z),m.push(T+A,1-C),b.push(l++)}d.push(b)}for(let u=0;u<n;u++)for(let b=0;b<e;b++){const C=d[u][b+1],S=d[u][b],E=d[u+1][b],y=d[u+1][b+1];(u!==0||a>0)&&p.push(C,S,y),(u!==n-1||c<Math.PI)&&p.push(S,E,y)}this.setIndex(p),this.setAttribute("position",new ie(_,3)),this.setAttribute("normal",new ie(v,3)),this.setAttribute("uv",new ie(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Se(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class vi extends ke{constructor(t=1,e=.4,n=12,i=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),i=Math.floor(i);const c=[],l=[],d=[],f=[],h=new L,p=new L,_=new L;for(let v=0;v<=n;v++){const m=a+v/n*o;for(let u=0;u<=i;u++){const b=u/i*r;p.x=(t+e*Math.cos(m))*Math.cos(b),p.y=(t+e*Math.cos(m))*Math.sin(b),p.z=e*Math.sin(m),l.push(p.x,p.y,p.z),h.x=t*Math.cos(b),h.y=t*Math.sin(b),_.subVectors(p,h).normalize(),d.push(_.x,_.y,_.z),f.push(u/i),f.push(v/n)}}for(let v=1;v<=n;v++)for(let m=1;m<=i;m++){const u=(i+1)*v+m-1,b=(i+1)*(v-1)+m-1,C=(i+1)*(v-1)+m,S=(i+1)*v+m;c.push(u,b,S),c.push(b,C,S)}this.setIndex(c),this.setAttribute("position",new ie(l,3)),this.setAttribute("normal",new ie(d,3)),this.setAttribute("uv",new ie(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new vi(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}function Xi(s){const t={};for(const e in s){t[e]={};for(const n in s[e]){const i=s[e][n];if(Zo(i))i.isRenderTargetTexture?(It("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone();else if(Array.isArray(i))if(Zo(i[0])){const r=[];for(let a=0,o=i.length;a<o;a++)r[a]=i[a].clone();t[e][n]=r}else t[e][n]=i.slice();else t[e][n]=i}}return t}function We(s){const t={};for(let e=0;e<s.length;e++){const n=Xi(s[e]);for(const i in n)t[i]=n[i]}return t}function Zo(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function qh(s){const t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function dc(s){const t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:qt.workingColorSpace}const $h={clone:Xi,merge:We};var Yh=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Kh=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Ln extends $i{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Yh,this.fragmentShader=Kh,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Xi(t.uniforms),this.uniformsGroups=qh(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const i in this.uniforms){const a=this.uniforms[i].value;a&&a.isTexture?e.uniforms[i]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[i]={type:"m4",value:a.toArray()}:e.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(const n in t.uniforms){const i=t.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=e[i.value]||null;break;case"c":this.uniforms[n].value=new zt().setHex(i.value);break;case"v2":this.uniforms[n].value=new Ft().fromArray(i.value);break;case"v3":this.uniforms[n].value=new L().fromArray(i.value);break;case"v4":this.uniforms[n].value=new _e().fromArray(i.value);break;case"m3":this.uniforms[n].value=new Ut().fromArray(i.value);break;case"m4":this.uniforms[n].value=new xe().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(const n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}}class Zh extends Ln{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class ce extends $i{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new zt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new zt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=za,this.normalScale=new Ft(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ii,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Jh extends $i{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=lh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Qh extends $i{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class lr extends Ie{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new zt(t),this.intensity=e}dispose(){this.dispatchEvent({type:"dispose"})}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}}class jh extends lr{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ie.DEFAULT_UP),this.updateMatrix(),this.groundColor=new zt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){const e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}}const Hr=new xe,Jo=new L,Qo=new L;class fc{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ft(512,512),this.mapType=en,this.map=null,this.mapPass=null,this.matrix=new xe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new io,this._frameExtents=new Ft(1,1),this._viewportCount=1,this._viewports=[new _e(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;Jo.setFromMatrixPosition(t.matrixWorld),e.position.copy(Jo),Qo.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Qo),e.updateMatrixWorld(),Hr.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Hr,e.coordinateSystem,e.reversedDepth),e.coordinateSystem===fs||e.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Hr)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const Fs=new L,Os=new qi,vn=new L;class uc extends Ie{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new xe,this.projectionMatrix=new xe,this.projectionMatrixInverse=new xe,this.coordinateSystem=En,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Fs,Os,vn),vn.x===1&&vn.y===1&&vn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Fs,Os,vn.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(Fs,Os,vn),vn.x===1&&vn.y===1&&vn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Fs,Os,vn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const Jn=new L,jo=new Ft,tl=new Ft;class tn extends uc{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Ba*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(_r*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ba*2*Math.atan(Math.tan(_r*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Jn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Jn.x,Jn.y).multiplyScalar(-t/Jn.z),Jn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Jn.x,Jn.y).multiplyScalar(-t/Jn.z)}getViewSize(t,e){return this.getViewBounds(t,jo,tl),e.subVectors(tl,jo)}setViewOffset(t,e,n,i,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(_r*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,r=-.5*i;const a=this.view;if(this.view!==null&&this.view.enabled){const c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*i/c,e-=a.offsetY*n/l,i*=a.width/c,n*=a.height/l}const o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}class td extends fc{constructor(){super(new tn(90,1,.5,500)),this.isPointLightShadow=!0}}class el extends lr{constructor(t,e,n=0,i=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new td}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){const e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}}class ao extends uc{constructor(t=-1,e=1,n=1,i=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let r=n-t,a=n+t,o=i+e,c=i-e;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=d*this.view.offsetY,c=o-d*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class ed extends fc{constructor(){super(new ao(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Gr extends lr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ie.DEFAULT_UP),this.updateMatrix(),this.target=new Ie,this.shadow=new ed}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){const e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}}class nd extends lr{constructor(t,e){super(t,e),this.isAmbientLight=!0,this.type="AmbientLight"}}const Di=-90,Ui=1;class id extends Ie{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new tn(Di,Ui,t,e);i.layers=this.layers,this.add(i);const r=new tn(Di,Ui,t,e);r.layers=this.layers,this.add(r);const a=new tn(Di,Ui,t,e);a.layers=this.layers,this.add(a);const o=new tn(Di,Ui,t,e);o.layers=this.layers,this.add(o);const c=new tn(Di,Ui,t,e);c.layers=this.layers,this.add(c);const l=new tn(Di,Ui,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,i,r,a,o,c]=e;for(const l of e)this.remove(l);if(t===En)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===fs)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,c,l,d]=this.children,f=t.getRenderTarget(),h=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),_=t.xr.enabled;t.xr.enabled=!1;const v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(n,0,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(n,4,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),n.texture.generateMipmaps=v,t.setRenderTarget(n,5,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,d),t.setRenderTarget(f,h,p),t.xr.enabled=_,n.texture.needsPMREMUpdate=!0}}class sd extends tn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}}const mo=class mo{constructor(t,e,n,i){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,i){const r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=i,this}};mo.prototype.isMatrix2=!0;let nl=mo;function il(s,t,e,n){const i=rd(n);switch(e){case Ql:return s*t;case tc:return s*t/i.components*i.byteLength;case Ja:return s*t/i.components*i.byteLength;case _i:return s*t*2/i.components*i.byteLength;case Qa:return s*t*2/i.components*i.byteLength;case jl:return s*t*3/i.components*i.byteLength;case _n:return s*t*4/i.components*i.byteLength;case ja:return s*t*4/i.components*i.byteLength;case Ys:case Ks:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Zs:case Js:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case ha:case fa:return Math.max(s,16)*Math.max(t,8)/4;case ca:case da:return Math.max(s,8)*Math.max(t,8)/2;case ua:case pa:case ga:case _a:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case ma:case js:case xa:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case va:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Ma:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case Sa:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case ba:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case ya:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case Ta:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case wa:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case Ea:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case Aa:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case Ra:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case Ca:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case Pa:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case La:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case Ia:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case Da:case Ua:case Na:return Math.ceil(s/4)*Math.ceil(t/4)*16;case ka:case Fa:return Math.ceil(s/4)*Math.ceil(t/4)*8;case tr:case Oa:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function rd(s){switch(s){case en:case Yl:return{byteLength:1,components:1};case hs:case Kl:case Hn:return{byteLength:2,components:1};case Ka:case Za:return{byteLength:2,components:4};case Pn:case Ya:case wn:return{byteLength:4,components:1};case Zl:case Jl:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:qa}}));typeof window<"u"&&(window.__THREE__?It("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=qa);function pc(){let s=null,t=!1,e=null,n=null;function i(r,a){e(r,a),n=s.requestAnimationFrame(i)}return{start:function(){t!==!0&&e!==null&&s!==null&&(n=s.requestAnimationFrame(i),t=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function ad(s){const t=new WeakMap;function e(o,c){const l=o.array,d=o.usage,f=l.byteLength,h=s.createBuffer();s.bindBuffer(c,h),s.bufferData(c,l,d),o.onUploadCallback();let p;if(l instanceof Float32Array)p=s.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)p=s.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?p=s.HALF_FLOAT:p=s.UNSIGNED_SHORT;else if(l instanceof Int16Array)p=s.SHORT;else if(l instanceof Uint32Array)p=s.UNSIGNED_INT;else if(l instanceof Int32Array)p=s.INT;else if(l instanceof Int8Array)p=s.BYTE;else if(l instanceof Uint8Array)p=s.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)p=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:h,type:p,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:f}}function n(o,c,l){const d=c.array,f=c.updateRanges;if(s.bindBuffer(l,o),f.length===0)s.bufferSubData(l,0,d);else{f.sort((p,_)=>p.start-_.start);let h=0;for(let p=1;p<f.length;p++){const _=f[h],v=f[p];v.start<=_.start+_.count+1?_.count=Math.max(_.count,v.start+v.count-_.start):(++h,f[h]=v)}f.length=h+1;for(let p=0,_=f.length;p<_;p++){const v=f[p];s.bufferSubData(l,v.start*d.BYTES_PER_ELEMENT,d,v.start,v.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const c=t.get(o);c&&(s.deleteBuffer(c.buffer),t.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const d=t.get(o);(!d||d.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const l=t.get(o);if(l===void 0)t.set(o,e(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,c),l.version=o.version}}return{get:i,remove:r,update:a}}var od=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,ld=`#ifdef USE_ALPHAHASH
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
#endif`,cd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,hd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,dd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,fd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,ud=`#ifdef USE_AOMAP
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
#endif`,pd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,md=`#ifdef USE_BATCHING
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
#endif`,gd=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,_d=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,xd=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,vd=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Md=`#ifdef USE_IRIDESCENCE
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
#endif`,Sd=`#ifdef USE_BUMPMAP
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
#endif`,bd=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,yd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Td=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,wd=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Ed=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Ad=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Rd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Cd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Pd=`#define PI 3.141592653589793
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
} // validated`,Ld=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,Id=`vec3 transformedNormal = objectNormal;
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
#endif`,Dd=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Ud=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Nd=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,kd=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Fd="gl_FragColor = linearToOutputTexel( gl_FragColor );",Od=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,zd=`#ifdef USE_ENVMAP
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
#endif`,Bd=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,Hd=`#ifdef USE_ENVMAP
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
#endif`,Gd=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Vd=`#ifdef USE_ENVMAP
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
#endif`,Wd=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Xd=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,qd=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,$d=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Yd=`#ifdef USE_GRADIENTMAP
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
}`,Kd=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Zd=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Jd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Qd=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,jd=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,tf=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,ef=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,nf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,sf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,rf=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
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
#endif`,af=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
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
		vec3 iridescenceF0;
		vec3 iridescenceFresnelDielectric;
		vec3 iridescenceFresnelMetallic;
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
		float roughness = material.clearcoatRoughness;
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
	float roughness = material.roughness;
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
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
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
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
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
vec3 BRDF_GGX_Multiscatter( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 singleScatter = BRDF_GGX( lightDir, viewDir, normal, material );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 dfgV = texture2D( dfgLUT, vec2( material.roughness, dotNV ) ).rg;
	vec2 dfgL = texture2D( dfgLUT, vec2( material.roughness, dotNL ) ).rg;
	vec3 FssEss_V = material.specularColorBlended * dfgV.x + material.specularF90 * dfgV.y;
	vec3 FssEss_L = material.specularColorBlended * dfgL.x + material.specularF90 * dfgL.y;
	float Ess_V = dfgV.x + dfgV.y;
	float Ess_L = dfgL.x + dfgL.y;
	float Ems_V = 1.0 - Ess_V;
	float Ems_L = 1.0 - Ess_L;
	vec3 Favg = material.specularColorBlended + ( 1.0 - material.specularColorBlended ) * 0.047619;
	vec3 Fms = FssEss_V * FssEss_L * Favg / ( 1.0 - Ems_V * Ems_L * Favg + EPSILON );
	float compensationFactor = Ems_V * Ems_L;
	vec3 multiScatter = Fms * compensationFactor;
	return singleScatter + multiScatter;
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
	reflectedLight.directSpecular += irradiance * BRDF_GGX_Multiscatter( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseContribution );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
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
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnelDielectric, material.roughness, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceFresnelMetallic, material.roughness, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( geometryNormal, geometryViewDir, material.diffuseColor, material.specularF90, material.roughness, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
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
}`,of=`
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
		material.iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( material.iridescenceFresnelDielectric, material.iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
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
	#ifdef USE_LIGHT_PROBES_GRID
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		irradiance += getLightProbeGridIrradiance( probeWorldPos, probeWorldNormal );
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,lf=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_CUBE_UV )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,cf=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,hf=`#ifdef USE_LIGHT_PROBES_GRID
uniform highp sampler3D probesSH;
uniform vec3 probesMin;
uniform vec3 probesMax;
uniform vec3 probesResolution;
vec3 getLightProbeGridIrradiance( vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 resMinusOne = res - 1.0;
	vec3 probeSpacing = gridRange / resMinusOne;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.0, 1.0 );
	uvw = uvw * resMinusOne / res + 0.5 / res;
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
#endif`,df=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,ff=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,uf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,pf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,mf=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,gf=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,_f=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,xf=`#if defined( USE_POINTS_UV )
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
#endif`,vf=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Mf=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Sf=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,bf=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,yf=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Tf=`#ifdef USE_MORPHTARGETS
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
#endif`,wf=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ef=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Af=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Rf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Cf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Pf=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Lf=`#ifdef USE_NORMALMAP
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
#endif`,If=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Df=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Uf=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Nf=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,kf=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Ff=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Of=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,zf=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Bf=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Hf=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Gf=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Vf=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Wf=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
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
			shadowCoord.z += shadowBias;
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				float radius = shadowRadius * texelSize.x;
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
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float dp = ( shadowCameraNear * ( shadowCameraFar - viewSpaceZ ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp -= shadowBias;
			#else
				float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp += shadowBias;
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			vec2 sample0 = vogelDiskSample( 0, 5, phi );
			vec2 sample1 = vogelDiskSample( 1, 5, phi );
			vec2 sample2 = vogelDiskSample( 2, 5, phi );
			vec2 sample3 = vogelDiskSample( 3, 5, phi );
			vec2 sample4 = vogelDiskSample( 4, 5, phi );
			shadow = (
				texture( shadowMap, vec4( bd3D + ( tangent * sample0.x + bitangent * sample0.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample1.x + bitangent * sample1.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample2.x + bitangent * sample2.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample3.x + bitangent * sample3.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample4.x + bitangent * sample4.y ) * texelSize, dp ) )
			) * 0.2;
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
#endif`,Xf=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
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
#endif`,qf=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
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
#endif`,$f=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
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
}`,Yf=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Kf=`#ifdef USE_SKINNING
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
#endif`,Zf=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Jf=`#ifdef USE_SKINNING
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
#endif`,Qf=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,jf=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tu=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,eu=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,nu=`#ifdef USE_TRANSMISSION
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
#endif`,iu=`#ifdef USE_TRANSMISSION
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
#endif`,su=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ru=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,au=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ou=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const lu=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,cu=`uniform sampler2D t2D;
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
}`,hu=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,du=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,fu=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,uu=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,pu=`#include <common>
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
}`,mu=`#if DEPTH_PACKING == 3200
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
}`,gu=`#define DISTANCE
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
}`,_u=`#define DISTANCE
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
}`,xu=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,vu=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Mu=`uniform float scale;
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
}`,Su=`uniform vec3 diffuse;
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
}`,bu=`#include <common>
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
}`,yu=`uniform vec3 diffuse;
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
}`,Tu=`#define LAMBERT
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
}`,wu=`#define LAMBERT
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
#include <cube_uv_reflection_fragment>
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
}`,Eu=`#define MATCAP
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
}`,Au=`#define MATCAP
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
}`,Ru=`#define NORMAL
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
}`,Cu=`#define NORMAL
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
}`,Pu=`#define PHONG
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
}`,Lu=`#define PHONG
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
#include <cube_uv_reflection_fragment>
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
}`,Iu=`#define STANDARD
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
}`,Du=`#define STANDARD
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
#ifdef USE_DISPERSION
	uniform float dispersion;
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
#include <cube_uv_reflection_fragment>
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
}`,Uu=`#define TOON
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
}`,Nu=`#define TOON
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
}`,ku=`uniform float size;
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
}`,Fu=`uniform vec3 diffuse;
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
}`,Ou=`#include <common>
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
}`,zu=`uniform vec3 color;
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
}`,Bu=`uniform float rotation;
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
}`,Hu=`uniform vec3 diffuse;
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
}`,Ot={alphahash_fragment:od,alphahash_pars_fragment:ld,alphamap_fragment:cd,alphamap_pars_fragment:hd,alphatest_fragment:dd,alphatest_pars_fragment:fd,aomap_fragment:ud,aomap_pars_fragment:pd,batching_pars_vertex:md,batching_vertex:gd,begin_vertex:_d,beginnormal_vertex:xd,bsdfs:vd,iridescence_fragment:Md,bumpmap_pars_fragment:Sd,clipping_planes_fragment:bd,clipping_planes_pars_fragment:yd,clipping_planes_pars_vertex:Td,clipping_planes_vertex:wd,color_fragment:Ed,color_pars_fragment:Ad,color_pars_vertex:Rd,color_vertex:Cd,common:Pd,cube_uv_reflection_fragment:Ld,defaultnormal_vertex:Id,displacementmap_pars_vertex:Dd,displacementmap_vertex:Ud,emissivemap_fragment:Nd,emissivemap_pars_fragment:kd,colorspace_fragment:Fd,colorspace_pars_fragment:Od,envmap_fragment:zd,envmap_common_pars_fragment:Bd,envmap_pars_fragment:Hd,envmap_pars_vertex:Gd,envmap_physical_pars_fragment:jd,envmap_vertex:Vd,fog_vertex:Wd,fog_pars_vertex:Xd,fog_fragment:qd,fog_pars_fragment:$d,gradientmap_pars_fragment:Yd,lightmap_pars_fragment:Kd,lights_lambert_fragment:Zd,lights_lambert_pars_fragment:Jd,lights_pars_begin:Qd,lights_toon_fragment:tf,lights_toon_pars_fragment:ef,lights_phong_fragment:nf,lights_phong_pars_fragment:sf,lights_physical_fragment:rf,lights_physical_pars_fragment:af,lights_fragment_begin:of,lights_fragment_maps:lf,lights_fragment_end:cf,lightprobes_pars_fragment:hf,logdepthbuf_fragment:df,logdepthbuf_pars_fragment:ff,logdepthbuf_pars_vertex:uf,logdepthbuf_vertex:pf,map_fragment:mf,map_pars_fragment:gf,map_particle_fragment:_f,map_particle_pars_fragment:xf,metalnessmap_fragment:vf,metalnessmap_pars_fragment:Mf,morphinstance_vertex:Sf,morphcolor_vertex:bf,morphnormal_vertex:yf,morphtarget_pars_vertex:Tf,morphtarget_vertex:wf,normal_fragment_begin:Ef,normal_fragment_maps:Af,normal_pars_fragment:Rf,normal_pars_vertex:Cf,normal_vertex:Pf,normalmap_pars_fragment:Lf,clearcoat_normal_fragment_begin:If,clearcoat_normal_fragment_maps:Df,clearcoat_pars_fragment:Uf,iridescence_pars_fragment:Nf,opaque_fragment:kf,packing:Ff,premultiplied_alpha_fragment:Of,project_vertex:zf,dithering_fragment:Bf,dithering_pars_fragment:Hf,roughnessmap_fragment:Gf,roughnessmap_pars_fragment:Vf,shadowmap_pars_fragment:Wf,shadowmap_pars_vertex:Xf,shadowmap_vertex:qf,shadowmask_pars_fragment:$f,skinbase_vertex:Yf,skinning_pars_vertex:Kf,skinning_vertex:Zf,skinnormal_vertex:Jf,specularmap_fragment:Qf,specularmap_pars_fragment:jf,tonemapping_fragment:tu,tonemapping_pars_fragment:eu,transmission_fragment:nu,transmission_pars_fragment:iu,uv_pars_fragment:su,uv_pars_vertex:ru,uv_vertex:au,worldpos_vertex:ou,background_vert:lu,background_frag:cu,backgroundCube_vert:hu,backgroundCube_frag:du,cube_vert:fu,cube_frag:uu,depth_vert:pu,depth_frag:mu,distance_vert:gu,distance_frag:_u,equirect_vert:xu,equirect_frag:vu,linedashed_vert:Mu,linedashed_frag:Su,meshbasic_vert:bu,meshbasic_frag:yu,meshlambert_vert:Tu,meshlambert_frag:wu,meshmatcap_vert:Eu,meshmatcap_frag:Au,meshnormal_vert:Ru,meshnormal_frag:Cu,meshphong_vert:Pu,meshphong_frag:Lu,meshphysical_vert:Iu,meshphysical_frag:Du,meshtoon_vert:Uu,meshtoon_frag:Nu,points_vert:ku,points_frag:Fu,shadow_vert:Ou,shadow_frag:zu,sprite_vert:Bu,sprite_frag:Hu},gt={common:{diffuse:{value:new zt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ut},alphaMap:{value:null},alphaMapTransform:{value:new Ut},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ut}},envmap:{envMap:{value:null},envMapRotation:{value:new Ut},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ut}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ut}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ut},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ut},normalScale:{value:new Ft(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ut},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ut}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ut}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ut}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new zt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new L},probesMax:{value:new L},probesResolution:{value:new L}},points:{diffuse:{value:new zt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ut},alphaTest:{value:0},uvTransform:{value:new Ut}},sprite:{diffuse:{value:new zt(16777215)},opacity:{value:1},center:{value:new Ft(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ut},alphaMap:{value:null},alphaMapTransform:{value:new Ut},alphaTest:{value:0}}},bn={basic:{uniforms:We([gt.common,gt.specularmap,gt.envmap,gt.aomap,gt.lightmap,gt.fog]),vertexShader:Ot.meshbasic_vert,fragmentShader:Ot.meshbasic_frag},lambert:{uniforms:We([gt.common,gt.specularmap,gt.envmap,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.fog,gt.lights,{emissive:{value:new zt(0)},envMapIntensity:{value:1}}]),vertexShader:Ot.meshlambert_vert,fragmentShader:Ot.meshlambert_frag},phong:{uniforms:We([gt.common,gt.specularmap,gt.envmap,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.fog,gt.lights,{emissive:{value:new zt(0)},specular:{value:new zt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ot.meshphong_vert,fragmentShader:Ot.meshphong_frag},standard:{uniforms:We([gt.common,gt.envmap,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.roughnessmap,gt.metalnessmap,gt.fog,gt.lights,{emissive:{value:new zt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ot.meshphysical_vert,fragmentShader:Ot.meshphysical_frag},toon:{uniforms:We([gt.common,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.gradientmap,gt.fog,gt.lights,{emissive:{value:new zt(0)}}]),vertexShader:Ot.meshtoon_vert,fragmentShader:Ot.meshtoon_frag},matcap:{uniforms:We([gt.common,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.fog,{matcap:{value:null}}]),vertexShader:Ot.meshmatcap_vert,fragmentShader:Ot.meshmatcap_frag},points:{uniforms:We([gt.points,gt.fog]),vertexShader:Ot.points_vert,fragmentShader:Ot.points_frag},dashed:{uniforms:We([gt.common,gt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ot.linedashed_vert,fragmentShader:Ot.linedashed_frag},depth:{uniforms:We([gt.common,gt.displacementmap]),vertexShader:Ot.depth_vert,fragmentShader:Ot.depth_frag},normal:{uniforms:We([gt.common,gt.bumpmap,gt.normalmap,gt.displacementmap,{opacity:{value:1}}]),vertexShader:Ot.meshnormal_vert,fragmentShader:Ot.meshnormal_frag},sprite:{uniforms:We([gt.sprite,gt.fog]),vertexShader:Ot.sprite_vert,fragmentShader:Ot.sprite_frag},background:{uniforms:{uvTransform:{value:new Ut},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ot.background_vert,fragmentShader:Ot.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ut}},vertexShader:Ot.backgroundCube_vert,fragmentShader:Ot.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ot.cube_vert,fragmentShader:Ot.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ot.equirect_vert,fragmentShader:Ot.equirect_frag},distance:{uniforms:We([gt.common,gt.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ot.distance_vert,fragmentShader:Ot.distance_frag},shadow:{uniforms:We([gt.lights,gt.fog,{color:{value:new zt(0)},opacity:{value:1}}]),vertexShader:Ot.shadow_vert,fragmentShader:Ot.shadow_frag}};bn.physical={uniforms:We([bn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ut},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ut},clearcoatNormalScale:{value:new Ft(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ut},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ut},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ut},sheen:{value:0},sheenColor:{value:new zt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ut},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ut},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ut},transmissionSamplerSize:{value:new Ft},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ut},attenuationDistance:{value:0},attenuationColor:{value:new zt(0)},specularColor:{value:new zt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ut},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ut},anisotropyVector:{value:new Ft},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ut}}]),vertexShader:Ot.meshphysical_vert,fragmentShader:Ot.meshphysical_frag};const zs={r:0,b:0,g:0},Gu=new xe,mc=new Ut;mc.set(-1,0,0,0,1,0,0,0,1);function Vu(s,t,e,n,i,r){const a=new zt(0);let o=i===!0?0:1,c,l,d=null,f=0,h=null;function p(b){let C=b.isScene===!0?b.background:null;if(C&&C.isTexture){const S=b.backgroundBlurriness>0;C=t.get(C,S)}return C}function _(b){let C=!1;const S=p(b);S===null?m(a,o):S&&S.isColor&&(m(S,1),C=!0);const E=s.xr.getEnvironmentBlendMode();E==="additive"?e.buffers.color.setClear(0,0,0,1,r):E==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(s.autoClear||C)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function v(b,C){const S=p(C);S&&(S.isCubeTexture||S.mapping===ar)?(l===void 0&&(l=new pt(new Ne(1,1,1),new Ln({name:"BackgroundCubeMaterial",uniforms:Xi(bn.backgroundCube.uniforms),vertexShader:bn.backgroundCube.vertexShader,fragmentShader:bn.backgroundCube.fragmentShader,side:Ze,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(E,y,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=S,l.material.uniforms.backgroundBlurriness.value=C.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=C.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(Gu.makeRotationFromEuler(C.backgroundRotation)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(mc),l.material.toneMapped=qt.getTransfer(S.colorSpace)!==ee,(d!==S||f!==S.version||h!==s.toneMapping)&&(l.material.needsUpdate=!0,d=S,f=S.version,h=s.toneMapping),l.layers.enableAll(),b.unshift(l,l.geometry,l.material,0,0,null)):S&&S.isTexture&&(c===void 0&&(c=new pt(new Ye(2,2),new Ln({name:"BackgroundMaterial",uniforms:Xi(bn.background.uniforms),vertexShader:bn.background.vertexShader,fragmentShader:bn.background.fragmentShader,side:ni,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=S,c.material.uniforms.backgroundIntensity.value=C.backgroundIntensity,c.material.toneMapped=qt.getTransfer(S.colorSpace)!==ee,S.matrixAutoUpdate===!0&&S.updateMatrix(),c.material.uniforms.uvTransform.value.copy(S.matrix),(d!==S||f!==S.version||h!==s.toneMapping)&&(c.material.needsUpdate=!0,d=S,f=S.version,h=s.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null))}function m(b,C){b.getRGB(zs,dc(s)),e.buffers.color.setClear(zs.r,zs.g,zs.b,C,r)}function u(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(b,C=1){a.set(b),o=C,m(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(b){o=b,m(a,o)},render:_,addToRenderList:v,dispose:u}}function Wu(s,t){const e=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=h(null);let r=i,a=!1;function o(I,N,V,X,F){let $=!1;const W=f(I,X,V,N);r!==W&&(r=W,l(r.object)),$=p(I,X,V,F),$&&_(I,X,V,F),F!==null&&t.update(F,s.ELEMENT_ARRAY_BUFFER),($||a)&&(a=!1,S(I,N,V,X),F!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(F).buffer))}function c(){return s.createVertexArray()}function l(I){return s.bindVertexArray(I)}function d(I){return s.deleteVertexArray(I)}function f(I,N,V,X){const F=X.wireframe===!0;let $=n[N.id];$===void 0&&($={},n[N.id]=$);const W=I.isInstancedMesh===!0?I.id:0;let j=$[W];j===void 0&&(j={},$[W]=j);let st=j[V.id];st===void 0&&(st={},j[V.id]=st);let ut=st[F];return ut===void 0&&(ut=h(c()),st[F]=ut),ut}function h(I){const N=[],V=[],X=[];for(let F=0;F<e;F++)N[F]=0,V[F]=0,X[F]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:V,attributeDivisors:X,object:I,attributes:{},index:null}}function p(I,N,V,X){const F=r.attributes,$=N.attributes;let W=0;const j=V.getAttributes();for(const st in j)if(j[st].location>=0){const xt=F[st];let Mt=$[st];if(Mt===void 0&&(st==="instanceMatrix"&&I.instanceMatrix&&(Mt=I.instanceMatrix),st==="instanceColor"&&I.instanceColor&&(Mt=I.instanceColor)),xt===void 0||xt.attribute!==Mt||Mt&&xt.data!==Mt.data)return!0;W++}return r.attributesNum!==W||r.index!==X}function _(I,N,V,X){const F={},$=N.attributes;let W=0;const j=V.getAttributes();for(const st in j)if(j[st].location>=0){let xt=$[st];xt===void 0&&(st==="instanceMatrix"&&I.instanceMatrix&&(xt=I.instanceMatrix),st==="instanceColor"&&I.instanceColor&&(xt=I.instanceColor));const Mt={};Mt.attribute=xt,xt&&xt.data&&(Mt.data=xt.data),F[st]=Mt,W++}r.attributes=F,r.attributesNum=W,r.index=X}function v(){const I=r.newAttributes;for(let N=0,V=I.length;N<V;N++)I[N]=0}function m(I){u(I,0)}function u(I,N){const V=r.newAttributes,X=r.enabledAttributes,F=r.attributeDivisors;V[I]=1,X[I]===0&&(s.enableVertexAttribArray(I),X[I]=1),F[I]!==N&&(s.vertexAttribDivisor(I,N),F[I]=N)}function b(){const I=r.newAttributes,N=r.enabledAttributes;for(let V=0,X=N.length;V<X;V++)N[V]!==I[V]&&(s.disableVertexAttribArray(V),N[V]=0)}function C(I,N,V,X,F,$,W){W===!0?s.vertexAttribIPointer(I,N,V,F,$):s.vertexAttribPointer(I,N,V,X,F,$)}function S(I,N,V,X){v();const F=X.attributes,$=V.getAttributes(),W=N.defaultAttributeValues;for(const j in $){const st=$[j];if(st.location>=0){let ut=F[j];if(ut===void 0&&(j==="instanceMatrix"&&I.instanceMatrix&&(ut=I.instanceMatrix),j==="instanceColor"&&I.instanceColor&&(ut=I.instanceColor)),ut!==void 0){const xt=ut.normalized,Mt=ut.itemSize,Wt=t.get(ut);if(Wt===void 0)continue;const le=Wt.buffer,Yt=Wt.type,Q=Wt.bytesPerElement,ct=Yt===s.INT||Yt===s.UNSIGNED_INT||ut.gpuType===Ya;if(ut.isInterleavedBufferAttribute){const rt=ut.data,Pt=rt.stride,Dt=ut.offset;if(rt.isInstancedInterleavedBuffer){for(let Ct=0;Ct<st.locationSize;Ct++)u(st.location+Ct,rt.meshPerAttribute);I.isInstancedMesh!==!0&&X._maxInstanceCount===void 0&&(X._maxInstanceCount=rt.meshPerAttribute*rt.count)}else for(let Ct=0;Ct<st.locationSize;Ct++)m(st.location+Ct);s.bindBuffer(s.ARRAY_BUFFER,le);for(let Ct=0;Ct<st.locationSize;Ct++)C(st.location+Ct,Mt/st.locationSize,Yt,xt,Pt*Q,(Dt+Mt/st.locationSize*Ct)*Q,ct)}else{if(ut.isInstancedBufferAttribute){for(let rt=0;rt<st.locationSize;rt++)u(st.location+rt,ut.meshPerAttribute);I.isInstancedMesh!==!0&&X._maxInstanceCount===void 0&&(X._maxInstanceCount=ut.meshPerAttribute*ut.count)}else for(let rt=0;rt<st.locationSize;rt++)m(st.location+rt);s.bindBuffer(s.ARRAY_BUFFER,le);for(let rt=0;rt<st.locationSize;rt++)C(st.location+rt,Mt/st.locationSize,Yt,xt,Mt*Q,Mt/st.locationSize*rt*Q,ct)}}else if(W!==void 0){const xt=W[j];if(xt!==void 0)switch(xt.length){case 2:s.vertexAttrib2fv(st.location,xt);break;case 3:s.vertexAttrib3fv(st.location,xt);break;case 4:s.vertexAttrib4fv(st.location,xt);break;default:s.vertexAttrib1fv(st.location,xt)}}}}b()}function E(){T();for(const I in n){const N=n[I];for(const V in N){const X=N[V];for(const F in X){const $=X[F];for(const W in $)d($[W].object),delete $[W];delete X[F]}}delete n[I]}}function y(I){if(n[I.id]===void 0)return;const N=n[I.id];for(const V in N){const X=N[V];for(const F in X){const $=X[F];for(const W in $)d($[W].object),delete $[W];delete X[F]}}delete n[I.id]}function A(I){for(const N in n){const V=n[N];for(const X in V){const F=V[X];if(F[I.id]===void 0)continue;const $=F[I.id];for(const W in $)d($[W].object),delete $[W];delete F[I.id]}}}function x(I){for(const N in n){const V=n[N],X=I.isInstancedMesh===!0?I.id:0,F=V[X];if(F!==void 0){for(const $ in F){const W=F[$];for(const j in W)d(W[j].object),delete W[j];delete F[$]}delete V[X],Object.keys(V).length===0&&delete n[N]}}}function T(){P(),a=!0,r!==i&&(r=i,l(r.object))}function P(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:T,resetDefaultState:P,dispose:E,releaseStatesOfGeometry:y,releaseStatesOfObject:x,releaseStatesOfProgram:A,initAttributes:v,enableAttribute:m,disableUnusedAttributes:b}}function Xu(s,t,e){let n;function i(c){n=c}function r(c,l){s.drawArrays(n,c,l),e.update(l,n,1)}function a(c,l,d){d!==0&&(s.drawArraysInstanced(n,c,l,d),e.update(l,n,d))}function o(c,l,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,l,0,d);let h=0;for(let p=0;p<d;p++)h+=l[p];e.update(h,n,1)}this.setMode=i,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function qu(s,t,e,n){let i;function r(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){const A=t.get("EXT_texture_filter_anisotropic");i=s.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function a(A){return!(A!==_n&&n.convert(A)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(A){const x=A===Hn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(A!==en&&n.convert(A)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==wn&&!x)}function c(A){if(A==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp";const d=c(l);d!==l&&(It("WebGLRenderer:",l,"not supported, using",d,"instead."),l=d);const f=e.logarithmicDepthBuffer===!0,h=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control");e.reversedDepthBuffer===!0&&h===!1&&It("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");const p=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),_=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=s.getParameter(s.MAX_TEXTURE_SIZE),m=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),u=s.getParameter(s.MAX_VERTEX_ATTRIBS),b=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),C=s.getParameter(s.MAX_VARYING_VECTORS),S=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),E=s.getParameter(s.MAX_SAMPLES),y=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:h,maxTextures:p,maxVertexTextures:_,maxTextureSize:v,maxCubemapSize:m,maxAttributes:u,maxVertexUniforms:b,maxVaryings:C,maxFragmentUniforms:S,maxSamples:E,samples:y}}function $u(s){const t=this;let e=null,n=0,i=!1,r=!1;const a=new di,o=new Ut,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(f,h){const p=f.length!==0||h||n!==0||i;return i=h,n=f.length,p},this.beginShadows=function(){r=!0,d(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,h){e=d(f,h,0)},this.setState=function(f,h,p){const _=f.clippingPlanes,v=f.clipIntersection,m=f.clipShadows,u=s.get(f);if(!i||_===null||_.length===0||r&&!m)r?d(null):l();else{const b=r?0:n,C=b*4;let S=u.clippingState||null;c.value=S,S=d(_,h,C,p);for(let E=0;E!==C;++E)S[E]=e[E];u.clippingState=S,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=b}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function d(f,h,p,_){const v=f!==null?f.length:0;let m=null;if(v!==0){if(m=c.value,_!==!0||m===null){const u=p+v*4,b=h.matrixWorldInverse;o.getNormalMatrix(b),(m===null||m.length<u)&&(m=new Float32Array(u));for(let C=0,S=p;C!==v;++C,S+=4)a.copy(f[C]).applyMatrix4(b,o),a.normal.toArray(m,S),m[S+3]=a.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,m}}const jn=4,sl=[.125,.215,.35,.446,.526,.582],ui=20,Yu=256,ns=new ao,rl=new zt;let Vr=null,Wr=0,Xr=0,qr=!1;const Ku=new L;class al{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(t,e=0,n=.1,i=100,r={}){const{size:a=256,position:o=Ku}=r;Vr=this._renderer.getRenderTarget(),Wr=this._renderer.getActiveCubeFace(),Xr=this._renderer.getActiveMipmapLevel(),qr=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);const c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(t,n,i,c,o),e>0&&this._blur(c,0,0,e),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=cl(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ll(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodMeshes.length;t++)this._lodMeshes[t].geometry.dispose()}_cleanup(t){this._renderer.setRenderTarget(Vr,Wr,Xr),this._renderer.xr.enabled=qr,t.scissorTest=!1,Ni(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===gi||t.mapping===Gi?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Vr=this._renderer.getRenderTarget(),Wr=this._renderer.getActiveCubeFace(),Xr=this._renderer.getActiveMipmapLevel(),qr=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Ge,minFilter:Ge,generateMipmaps:!1,type:Hn,format:_n,colorSpace:er,depthBuffer:!1},i=ol(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=ol(t,e,n);const{_lodMax:r}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=Zu(r)),this._blurMaterial=Qu(r,t,e),this._ggxMaterial=Ju(r,t,e)}return i}_compileMaterial(t){const e=new pt(new ke,t);this._renderer.compile(e,ns)}_sceneToCubeUV(t,e,n,i,r){const c=new tn(90,1,e,n),l=[1,-1,1,1,1,1],d=[1,1,1,-1,-1,-1],f=this._renderer,h=f.autoClear,p=f.toneMapping;f.getClearColor(rl),f.toneMapping=An,f.autoClear=!1,f.state.buffers.depth.getReversed()&&(f.setRenderTarget(i),f.clearDepth(),f.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new pt(new Ne,new Fn({name:"PMREM.Background",side:Ze,depthWrite:!1,depthTest:!1})));const v=this._backgroundBox,m=v.material;let u=!1;const b=t.background;b?b.isColor&&(m.color.copy(b),t.background=null,u=!0):(m.color.copy(rl),u=!0);for(let C=0;C<6;C++){const S=C%3;S===0?(c.up.set(0,l[C],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+d[C],r.y,r.z)):S===1?(c.up.set(0,0,l[C]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+d[C],r.z)):(c.up.set(0,l[C],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+d[C]));const E=this._cubeSize;Ni(i,S*E,C>2?E:0,E,E),f.setRenderTarget(i),u&&f.render(v,c),f.render(t,c)}f.toneMapping=p,f.autoClear=h,t.background=b}_textureToCubeUV(t,e){const n=this._renderer,i=t.mapping===gi||t.mapping===Gi;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=cl()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=ll());const r=i?this._cubemapMaterial:this._equirectMaterial,a=this._lodMeshes[0];a.material=r;const o=r.uniforms;o.envMap.value=t;const c=this._cubeSize;Ni(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(a,ns)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const i=this._lodMeshes.length;for(let r=1;r<i;r++)this._applyGGXFilter(t,r-1,r);e.autoClear=n}_applyGGXFilter(t,e,n){const i=this._renderer,r=this._pingPongRenderTarget,a=this._ggxMaterial,o=this._lodMeshes[n];o.material=a;const c=a.uniforms,l=n/(this._lodMeshes.length-1),d=e/(this._lodMeshes.length-1),f=Math.sqrt(l*l-d*d),h=0+l*1.25,p=f*h,{_lodMax:_}=this,v=this._sizeLods[n],m=3*v*(n>_-jn?n-_+jn:0),u=4*(this._cubeSize-v);c.envMap.value=t.texture,c.roughness.value=p,c.mipInt.value=_-e,Ni(r,m,u,3*v,2*v),i.setRenderTarget(r),i.render(o,ns),c.envMap.value=r.texture,c.roughness.value=0,c.mipInt.value=_-n,Ni(t,m,u,3*v,2*v),i.setRenderTarget(t),i.render(o,ns)}_blur(t,e,n,i,r){const a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,i,"latitudinal",r),this._halfBlur(a,t,n,n,i,"longitudinal",r)}_halfBlur(t,e,n,i,r,a,o){const c=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&jt("blur direction must be either latitudinal or longitudinal!");const d=3,f=this._lodMeshes[i];f.material=l;const h=l.uniforms,p=this._sizeLods[n]-1,_=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*ui-1),v=r/_,m=isFinite(r)?1+Math.floor(d*v):ui;m>ui&&It(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${ui}`);const u=[];let b=0;for(let A=0;A<ui;++A){const x=A/v,T=Math.exp(-x*x/2);u.push(T),A===0?b+=T:A<m&&(b+=2*T)}for(let A=0;A<u.length;A++)u[A]=u[A]/b;h.envMap.value=t.texture,h.samples.value=m,h.weights.value=u,h.latitudinal.value=a==="latitudinal",o&&(h.poleAxis.value=o);const{_lodMax:C}=this;h.dTheta.value=_,h.mipInt.value=C-n;const S=this._sizeLods[i],E=3*S*(i>C-jn?i-C+jn:0),y=4*(this._cubeSize-S);Ni(e,E,y,3*S,2*S),c.setRenderTarget(e),c.render(f,ns)}}function Zu(s){const t=[],e=[],n=[];let i=s;const r=s-jn+1+sl.length;for(let a=0;a<r;a++){const o=Math.pow(2,i);t.push(o);let c=1/o;a>s-jn?c=sl[a-s+jn-1]:a===0&&(c=0),e.push(c);const l=1/(o-2),d=-l,f=1+l,h=[d,d,f,d,f,f,d,d,f,f,d,f],p=6,_=6,v=3,m=2,u=1,b=new Float32Array(v*_*p),C=new Float32Array(m*_*p),S=new Float32Array(u*_*p);for(let y=0;y<p;y++){const A=y%3*2/3-1,x=y>2?0:-1,T=[A,x,0,A+2/3,x,0,A+2/3,x+1,0,A,x,0,A+2/3,x+1,0,A,x+1,0];b.set(T,v*_*y),C.set(h,m*_*y);const P=[y,y,y,y,y,y];S.set(P,u*_*y)}const E=new ke;E.setAttribute("position",new Cn(b,v)),E.setAttribute("uv",new Cn(C,m)),E.setAttribute("faceIndex",new Cn(S,u)),n.push(new pt(E,null)),i>jn&&i--}return{lodMeshes:n,sizeLods:t,sigmas:e}}function ol(s,t,e){const n=new Rn(s,t,e);return n.texture.mapping=ar,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Ni(s,t,e,n,i){s.viewport.set(t,e,n,i),s.scissor.set(t,e,n,i)}function Ju(s,t,e){return new Ln({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:Yu,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:cr(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float roughness;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359

			// Van der Corput radical inverse
			float radicalInverse_VdC(uint bits) {
				bits = (bits << 16u) | (bits >> 16u);
				bits = ((bits & 0x55555555u) << 1u) | ((bits & 0xAAAAAAAAu) >> 1u);
				bits = ((bits & 0x33333333u) << 2u) | ((bits & 0xCCCCCCCCu) >> 2u);
				bits = ((bits & 0x0F0F0F0Fu) << 4u) | ((bits & 0xF0F0F0F0u) >> 4u);
				bits = ((bits & 0x00FF00FFu) << 8u) | ((bits & 0xFF00FF00u) >> 8u);
				return float(bits) * 2.3283064365386963e-10; // / 0x100000000
			}

			// Hammersley sequence
			vec2 hammersley(uint i, uint N) {
				return vec2(float(i) / float(N), radicalInverse_VdC(i));
			}

			// GGX VNDF importance sampling (Eric Heitz 2018)
			// "Sampling the GGX Distribution of Visible Normals"
			// https://jcgt.org/published/0007/04/01/
			vec3 importanceSampleGGX_VNDF(vec2 Xi, vec3 V, float roughness) {
				float alpha = roughness * roughness;

				// Section 4.1: Orthonormal basis
				vec3 T1 = vec3(1.0, 0.0, 0.0);
				vec3 T2 = cross(V, T1);

				// Section 4.2: Parameterization of projected area
				float r = sqrt(Xi.x);
				float phi = 2.0 * PI * Xi.y;
				float t1 = r * cos(phi);
				float t2 = r * sin(phi);
				float s = 0.5 * (1.0 + V.z);
				t2 = (1.0 - s) * sqrt(1.0 - t1 * t1) + s * t2;

				// Section 4.3: Reprojection onto hemisphere
				vec3 Nh = t1 * T1 + t2 * T2 + sqrt(max(0.0, 1.0 - t1 * t1 - t2 * t2)) * V;

				// Section 3.4: Transform back to ellipsoid configuration
				return normalize(vec3(alpha * Nh.x, alpha * Nh.y, max(0.0, Nh.z)));
			}

			void main() {
				vec3 N = normalize(vOutputDirection);
				vec3 V = N; // Assume view direction equals normal for pre-filtering

				vec3 prefilteredColor = vec3(0.0);
				float totalWeight = 0.0;

				// For very low roughness, just sample the environment directly
				if (roughness < 0.001) {
					gl_FragColor = vec4(bilinearCubeUV(envMap, N, mipInt), 1.0);
					return;
				}

				// Tangent space basis for VNDF sampling
				vec3 up = abs(N.z) < 0.999 ? vec3(0.0, 0.0, 1.0) : vec3(1.0, 0.0, 0.0);
				vec3 tangent = normalize(cross(up, N));
				vec3 bitangent = cross(N, tangent);

				for(uint i = 0u; i < uint(GGX_SAMPLES); i++) {
					vec2 Xi = hammersley(i, uint(GGX_SAMPLES));

					// For PMREM, V = N, so in tangent space V is always (0, 0, 1)
					vec3 H_tangent = importanceSampleGGX_VNDF(Xi, vec3(0.0, 0.0, 1.0), roughness);

					// Transform H back to world space
					vec3 H = normalize(tangent * H_tangent.x + bitangent * H_tangent.y + N * H_tangent.z);
					vec3 L = normalize(2.0 * dot(V, H) * H - V);

					float NdotL = max(dot(N, L), 0.0);

					if(NdotL > 0.0) {
						// Sample environment at fixed mip level
						// VNDF importance sampling handles the distribution filtering
						vec3 sampleColor = bilinearCubeUV(envMap, L, mipInt);

						// Weight by NdotL for the split-sum approximation
						// VNDF PDF naturally accounts for the visible microfacet distribution
						prefilteredColor += sampleColor * NdotL;
						totalWeight += NdotL;
					}
				}

				if (totalWeight > 0.0) {
					prefilteredColor = prefilteredColor / totalWeight;
				}

				gl_FragColor = vec4(prefilteredColor, 1.0);
			}
		`,blending:zn,depthTest:!1,depthWrite:!1})}function Qu(s,t,e){const n=new Float32Array(ui),i=new L(0,1,0);return new Ln({name:"SphericalGaussianBlur",defines:{n:ui,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:cr(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:zn,depthTest:!1,depthWrite:!1})}function ll(){return new Ln({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:cr(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:zn,depthTest:!1,depthWrite:!1})}function cl(){return new Ln({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:cr(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:zn,depthTest:!1,depthWrite:!1})}function cr(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}class gc extends Rn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new cc(i),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Ne(5,5,5),r=new Ln({name:"CubemapFromEquirect",uniforms:Xi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ze,blending:zn});r.uniforms.tEquirect.value=e;const a=new pt(i,r),o=e.minFilter;return e.minFilter===pi&&(e.minFilter=Ge),new id(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,i=!0){const r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,i);t.setRenderTarget(r)}}function ju(s){let t=new WeakMap,e=new WeakMap,n=null;function i(h,p=!1){return h==null?null:p?a(h):r(h)}function r(h){if(h&&h.isTexture){const p=h.mapping;if(p===pr||p===mr)if(t.has(h)){const _=t.get(h).texture;return o(_,h.mapping)}else{const _=h.image;if(_&&_.height>0){const v=new gc(_.height);return v.fromEquirectangularTexture(s,h),t.set(h,v),h.addEventListener("dispose",l),o(v.texture,h.mapping)}else return null}}return h}function a(h){if(h&&h.isTexture){const p=h.mapping,_=p===pr||p===mr,v=p===gi||p===Gi;if(_||v){let m=e.get(h);const u=m!==void 0?m.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==u)return n===null&&(n=new al(s)),m=_?n.fromEquirectangular(h,m):n.fromCubemap(h,m),m.texture.pmremVersion=h.pmremVersion,e.set(h,m),m.texture;if(m!==void 0)return m.texture;{const b=h.image;return _&&b&&b.height>0||v&&b&&c(b)?(n===null&&(n=new al(s)),m=_?n.fromEquirectangular(h):n.fromCubemap(h),m.texture.pmremVersion=h.pmremVersion,e.set(h,m),h.addEventListener("dispose",d),m.texture):null}}}return h}function o(h,p){return p===pr?h.mapping=gi:p===mr&&(h.mapping=Gi),h}function c(h){let p=0;const _=6;for(let v=0;v<_;v++)h[v]!==void 0&&p++;return p===_}function l(h){const p=h.target;p.removeEventListener("dispose",l);const _=t.get(p);_!==void 0&&(t.delete(p),_.dispose())}function d(h){const p=h.target;p.removeEventListener("dispose",d);const _=e.get(p);_!==void 0&&(e.delete(p),_.dispose())}function f(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:f}}function tp(s){const t={};function e(n){if(t[n]!==void 0)return t[n];const i=s.getExtension(n);return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const i=e(n);return i===null&&zi("WebGLRenderer: "+n+" extension not supported."),i}}}function ep(s,t,e,n){const i={},r=new WeakMap;function a(f){const h=f.target;h.index!==null&&t.remove(h.index);for(const _ in h.attributes)t.remove(h.attributes[_]);h.removeEventListener("dispose",a),delete i[h.id];const p=r.get(h);p&&(t.remove(p),r.delete(h)),n.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,e.memory.geometries--}function o(f,h){return i[h.id]===!0||(h.addEventListener("dispose",a),i[h.id]=!0,e.memory.geometries++),h}function c(f){const h=f.attributes;for(const p in h)t.update(h[p],s.ARRAY_BUFFER)}function l(f){const h=[],p=f.index,_=f.attributes.position;let v=0;if(_===void 0)return;if(p!==null){const b=p.array;v=p.version;for(let C=0,S=b.length;C<S;C+=3){const E=b[C+0],y=b[C+1],A=b[C+2];h.push(E,y,y,A,A,E)}}else{const b=_.array;v=_.version;for(let C=0,S=b.length/3-1;C<S;C+=3){const E=C+0,y=C+1,A=C+2;h.push(E,y,y,A,A,E)}}const m=new(_.count>=65535?ac:rc)(h,1);m.version=v;const u=r.get(f);u&&t.remove(u),r.set(f,m)}function d(f){const h=r.get(f);if(h){const p=f.index;p!==null&&h.version<p.version&&l(f)}else l(f);return r.get(f)}return{get:o,update:c,getWireframeAttribute:d}}function np(s,t,e){let n;function i(f){n=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function c(f,h){s.drawElements(n,h,r,f*a),e.update(h,n,1)}function l(f,h,p){p!==0&&(s.drawElementsInstanced(n,h,r,f*a,p),e.update(h,n,p))}function d(f,h,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,h,0,r,f,0,p);let v=0;for(let m=0;m<p;m++)v+=h[m];e.update(v,n,1)}this.setMode=i,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=d}function ip(s){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case s.TRIANGLES:e.triangles+=o*(r/3);break;case s.LINES:e.lines+=o*(r/2);break;case s.LINE_STRIP:e.lines+=o*(r-1);break;case s.LINE_LOOP:e.lines+=o*r;break;case s.POINTS:e.points+=o*r;break;default:jt("WebGLInfo: Unknown draw mode:",a);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function sp(s,t,e){const n=new WeakMap,i=new _e;function r(a,o,c){const l=a.morphTargetInfluences,d=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=d!==void 0?d.length:0;let h=n.get(o);if(h===void 0||h.count!==f){let T=function(){A.dispose(),n.delete(o),o.removeEventListener("dispose",T)};h!==void 0&&h.texture.dispose();const p=o.morphAttributes.position!==void 0,_=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],u=o.morphAttributes.normal||[],b=o.morphAttributes.color||[];let C=0;p===!0&&(C=1),_===!0&&(C=2),v===!0&&(C=3);let S=o.attributes.position.count*C,E=1;S>t.maxTextureSize&&(E=Math.ceil(S/t.maxTextureSize),S=t.maxTextureSize);const y=new Float32Array(S*E*4*f),A=new nc(y,S,E,f);A.type=wn,A.needsUpdate=!0;const x=C*4;for(let P=0;P<f;P++){const I=m[P],N=u[P],V=b[P],X=S*E*4*P;for(let F=0;F<I.count;F++){const $=F*x;p===!0&&(i.fromBufferAttribute(I,F),y[X+$+0]=i.x,y[X+$+1]=i.y,y[X+$+2]=i.z,y[X+$+3]=0),_===!0&&(i.fromBufferAttribute(N,F),y[X+$+4]=i.x,y[X+$+5]=i.y,y[X+$+6]=i.z,y[X+$+7]=0),v===!0&&(i.fromBufferAttribute(V,F),y[X+$+8]=i.x,y[X+$+9]=i.y,y[X+$+10]=i.z,y[X+$+11]=V.itemSize===4?i.w:1)}}h={count:f,texture:A,size:new Ft(S,E)},n.set(o,h),o.addEventListener("dispose",T)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(s,"morphTexture",a.morphTexture,e);else{let p=0;for(let v=0;v<l.length;v++)p+=l[v];const _=o.morphTargetsRelative?1:1-p;c.getUniforms().setValue(s,"morphTargetBaseInfluence",_),c.getUniforms().setValue(s,"morphTargetInfluences",l)}c.getUniforms().setValue(s,"morphTargetsTexture",h.texture,e),c.getUniforms().setValue(s,"morphTargetsTextureSize",h.size)}return{update:r}}function rp(s,t,e,n,i){let r=new WeakMap;function a(l){const d=i.render.frame,f=l.geometry,h=t.get(l,f);if(r.get(h)!==d&&(t.update(h),r.set(h,d)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==d&&(e.update(l.instanceMatrix,s.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,s.ARRAY_BUFFER),r.set(l,d))),l.isSkinnedMesh){const p=l.skeleton;r.get(p)!==d&&(p.update(),r.set(p,d))}return h}function o(){r=new WeakMap}function c(l){const d=l.target;d.removeEventListener("dispose",c),n.releaseStatesOfObject(d),e.remove(d.instanceMatrix),d.instanceColor!==null&&e.remove(d.instanceColor)}return{update:a,dispose:o}}const ap={[Hl]:"LINEAR_TONE_MAPPING",[Gl]:"REINHARD_TONE_MAPPING",[Vl]:"CINEON_TONE_MAPPING",[Wl]:"ACES_FILMIC_TONE_MAPPING",[ql]:"AGX_TONE_MAPPING",[$a]:"NEUTRAL_TONE_MAPPING",[Xl]:"CUSTOM_TONE_MAPPING"};function op(s,t,e,n,i,r){const a=new Rn(t,e,{type:s,depthBuffer:i,stencilBuffer:r,samples:n?4:0,depthTexture:i?new Wi(t,e):void 0}),o=new Rn(t,e,{type:Hn,depthBuffer:!1,stencilBuffer:!1}),c=new ke;c.setAttribute("position",new ie([-1,3,0,-1,-1,0,3,-1,0],3)),c.setAttribute("uv",new ie([0,2,0,0,2,0],2));const l=new Zh({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new pt(c,l),f=new ao(-1,1,1,-1,0,1);let h=null,p=null,_=!1,v,m=null,u=[],b=!1;this.setSize=function(C,S){a.setSize(C,S),o.setSize(C,S);for(let E=0;E<u.length;E++){const y=u[E];y.setSize&&y.setSize(C,S)}},this.setEffects=function(C){u=C,b=u.length>0&&u[0].isRenderPass===!0;const S=a.width,E=a.height;for(let y=0;y<u.length;y++){const A=u[y];A.setSize&&A.setSize(S,E)}},this.begin=function(C,S){if(_||C.toneMapping===An&&u.length===0)return!1;if(m=S,S!==null){const E=S.width,y=S.height;(a.width!==E||a.height!==y)&&this.setSize(E,y)}return b===!1&&C.setRenderTarget(a),v=C.toneMapping,C.toneMapping=An,!0},this.hasRenderPass=function(){return b},this.end=function(C,S){C.toneMapping=v,_=!0;let E=a,y=o;for(let A=0;A<u.length;A++){const x=u[A];if(x.enabled!==!1&&(x.render(C,y,E,S),x.needsSwap!==!1)){const T=E;E=y,y=T}}if(h!==C.outputColorSpace||p!==C.toneMapping){h=C.outputColorSpace,p=C.toneMapping,l.defines={},qt.getTransfer(h)===ee&&(l.defines.SRGB_TRANSFER="");const A=ap[p];A&&(l.defines[A]=""),l.needsUpdate=!0}l.uniforms.tDiffuse.value=E.texture,C.setRenderTarget(m),C.render(d,f),m=null,_=!1},this.isCompositing=function(){return _},this.dispose=function(){a.depthTexture&&a.depthTexture.dispose(),a.dispose(),o.dispose(),c.dispose(),l.dispose()}}const _c=new Ve,Ga=new Wi(1,1),xc=new nc,vc=new Eh,Mc=new cc,hl=[],dl=[],fl=new Float32Array(16),ul=new Float32Array(9),pl=new Float32Array(4);function Ki(s,t,e){const n=s[0];if(n<=0||n>0)return s;const i=t*e;let r=hl[i];if(r===void 0&&(r=new Float32Array(i),hl[i]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,s[a].toArray(r,o)}return r}function Ee(s,t){if(s.length!==t.length)return!1;for(let e=0,n=s.length;e<n;e++)if(s[e]!==t[e])return!1;return!0}function Ae(s,t){for(let e=0,n=t.length;e<n;e++)s[e]=t[e]}function hr(s,t){let e=dl[t];e===void 0&&(e=new Int32Array(t),dl[t]=e);for(let n=0;n!==t;++n)e[n]=s.allocateTextureUnit();return e}function lp(s,t){const e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function cp(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ee(e,t))return;s.uniform2fv(this.addr,t),Ae(e,t)}}function hp(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ee(e,t))return;s.uniform3fv(this.addr,t),Ae(e,t)}}function dp(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ee(e,t))return;s.uniform4fv(this.addr,t),Ae(e,t)}}function fp(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ee(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),Ae(e,t)}else{if(Ee(e,n))return;pl.set(n),s.uniformMatrix2fv(this.addr,!1,pl),Ae(e,n)}}function up(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ee(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),Ae(e,t)}else{if(Ee(e,n))return;ul.set(n),s.uniformMatrix3fv(this.addr,!1,ul),Ae(e,n)}}function pp(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ee(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),Ae(e,t)}else{if(Ee(e,n))return;fl.set(n),s.uniformMatrix4fv(this.addr,!1,fl),Ae(e,n)}}function mp(s,t){const e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function gp(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ee(e,t))return;s.uniform2iv(this.addr,t),Ae(e,t)}}function _p(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ee(e,t))return;s.uniform3iv(this.addr,t),Ae(e,t)}}function xp(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ee(e,t))return;s.uniform4iv(this.addr,t),Ae(e,t)}}function vp(s,t){const e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function Mp(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ee(e,t))return;s.uniform2uiv(this.addr,t),Ae(e,t)}}function Sp(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ee(e,t))return;s.uniform3uiv(this.addr,t),Ae(e,t)}}function bp(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ee(e,t))return;s.uniform4uiv(this.addr,t),Ae(e,t)}}function yp(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?(Ga.compareFunction=e.isReversedDepthBuffer()?eo:to,r=Ga):r=_c,e.setTexture2D(t||r,i)}function Tp(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||vc,i)}function wp(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTextureCube(t||Mc,i)}function Ep(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||xc,i)}function Ap(s){switch(s){case 5126:return lp;case 35664:return cp;case 35665:return hp;case 35666:return dp;case 35674:return fp;case 35675:return up;case 35676:return pp;case 5124:case 35670:return mp;case 35667:case 35671:return gp;case 35668:case 35672:return _p;case 35669:case 35673:return xp;case 5125:return vp;case 36294:return Mp;case 36295:return Sp;case 36296:return bp;case 35678:case 36198:case 36298:case 36306:case 35682:return yp;case 35679:case 36299:case 36307:return Tp;case 35680:case 36300:case 36308:case 36293:return wp;case 36289:case 36303:case 36311:case 36292:return Ep}}function Rp(s,t){s.uniform1fv(this.addr,t)}function Cp(s,t){const e=Ki(t,this.size,2);s.uniform2fv(this.addr,e)}function Pp(s,t){const e=Ki(t,this.size,3);s.uniform3fv(this.addr,e)}function Lp(s,t){const e=Ki(t,this.size,4);s.uniform4fv(this.addr,e)}function Ip(s,t){const e=Ki(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function Dp(s,t){const e=Ki(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function Up(s,t){const e=Ki(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function Np(s,t){s.uniform1iv(this.addr,t)}function kp(s,t){s.uniform2iv(this.addr,t)}function Fp(s,t){s.uniform3iv(this.addr,t)}function Op(s,t){s.uniform4iv(this.addr,t)}function zp(s,t){s.uniform1uiv(this.addr,t)}function Bp(s,t){s.uniform2uiv(this.addr,t)}function Hp(s,t){s.uniform3uiv(this.addr,t)}function Gp(s,t){s.uniform4uiv(this.addr,t)}function Vp(s,t,e){const n=this.cache,i=t.length,r=hr(e,i);Ee(n,r)||(s.uniform1iv(this.addr,r),Ae(n,r));let a;this.type===s.SAMPLER_2D_SHADOW?a=Ga:a=_c;for(let o=0;o!==i;++o)e.setTexture2D(t[o]||a,r[o])}function Wp(s,t,e){const n=this.cache,i=t.length,r=hr(e,i);Ee(n,r)||(s.uniform1iv(this.addr,r),Ae(n,r));for(let a=0;a!==i;++a)e.setTexture3D(t[a]||vc,r[a])}function Xp(s,t,e){const n=this.cache,i=t.length,r=hr(e,i);Ee(n,r)||(s.uniform1iv(this.addr,r),Ae(n,r));for(let a=0;a!==i;++a)e.setTextureCube(t[a]||Mc,r[a])}function qp(s,t,e){const n=this.cache,i=t.length,r=hr(e,i);Ee(n,r)||(s.uniform1iv(this.addr,r),Ae(n,r));for(let a=0;a!==i;++a)e.setTexture2DArray(t[a]||xc,r[a])}function $p(s){switch(s){case 5126:return Rp;case 35664:return Cp;case 35665:return Pp;case 35666:return Lp;case 35674:return Ip;case 35675:return Dp;case 35676:return Up;case 5124:case 35670:return Np;case 35667:case 35671:return kp;case 35668:case 35672:return Fp;case 35669:case 35673:return Op;case 5125:return zp;case 36294:return Bp;case 36295:return Hp;case 36296:return Gp;case 35678:case 36198:case 36298:case 36306:case 35682:return Vp;case 35679:case 36299:case 36307:return Wp;case 35680:case 36300:case 36308:case 36293:return Xp;case 36289:case 36303:case 36311:case 36292:return qp}}class Yp{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Ap(e.type)}}class Kp{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=$p(e.type)}}class Zp{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const i=this.seq;for(let r=0,a=i.length;r!==a;++r){const o=i[r];o.setValue(t,e[o.id],n)}}}const $r=/(\w+)(\])?(\[|\.)?/g;function ml(s,t){s.seq.push(t),s.map[t.id]=t}function Jp(s,t,e){const n=s.name,i=n.length;for($r.lastIndex=0;;){const r=$r.exec(n),a=$r.lastIndex;let o=r[1];const c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===i){ml(e,l===void 0?new Yp(o,s,t):new Kp(o,s,t));break}else{let f=e.map[o];f===void 0&&(f=new Zp(o),ml(e,f)),e=f}}}class Qs{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){const o=t.getActiveUniform(e,a),c=t.getUniformLocation(e,o.name);Jp(o,c,this)}const i=[],r=[];for(const a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?i.push(a):r.push(a);i.length>0&&(this.seq=i.concat(r))}setValue(t,e,n,i){const r=this.map[e];r!==void 0&&r.setValue(t,n,i)}setOptional(t,e,n){const i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let r=0,a=e.length;r!==a;++r){const o=e[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(t,c.value,i)}}static seqWithValue(t,e){const n=[];for(let i=0,r=t.length;i!==r;++i){const a=t[i];a.id in e&&n.push(a)}return n}}function gl(s,t,e){const n=s.createShader(t);return s.shaderSource(n,e),s.compileShader(n),n}const Qp=37297;let jp=0;function tm(s,t){const e=s.split(`
`),n=[],i=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=i;a<r;a++){const o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}const _l=new Ut;function em(s){qt._getMatrix(_l,qt.workingColorSpace,s);const t=`mat3( ${_l.elements.map(e=>e.toFixed(4))} )`;switch(qt.getTransfer(s)){case nr:return[t,"LinearTransferOETF"];case ee:return[t,"sRGBTransferOETF"];default:return It("WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function xl(s,t,e){const n=s.getShaderParameter(t,s.COMPILE_STATUS),r=(s.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";const a=/ERROR: 0:(\d+)/.exec(r);if(a){const o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+tm(s.getShaderSource(t),o)}else return r}function nm(s,t){const e=em(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}const im={[Hl]:"Linear",[Gl]:"Reinhard",[Vl]:"Cineon",[Wl]:"ACESFilmic",[ql]:"AgX",[$a]:"Neutral",[Xl]:"Custom"};function sm(s,t){const e=im[t];return e===void 0?(It("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Bs=new L;function rm(){qt.getLuminanceCoefficients(Bs);const s=Bs.x.toFixed(4),t=Bs.y.toFixed(4),e=Bs.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function am(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(cs).join(`
`)}function om(s){const t=[];for(const e in s){const n=s[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function lm(s,t){const e={},n=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const r=s.getActiveAttrib(t,i),a=r.name;let o=1;r.type===s.FLOAT_MAT2&&(o=2),r.type===s.FLOAT_MAT3&&(o=3),r.type===s.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:s.getAttribLocation(t,a),locationSize:o}}return e}function cs(s){return s!==""}function vl(s,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Ml(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const cm=/^[ \t]*#include +<([\w\d./]+)>/gm;function Va(s){return s.replace(cm,dm)}const hm=new Map;function dm(s,t){let e=Ot[t];if(e===void 0){const n=hm.get(t);if(n!==void 0)e=Ot[n],It('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">")}return Va(e)}const fm=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Sl(s){return s.replace(fm,um)}function um(s,t,e,n){let i="";for(let r=parseInt(t);r<parseInt(e);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function bl(s){let t=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?t+=`
#define HIGH_PRECISION`:s.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}const pm={[$s]:"SHADOWMAP_TYPE_PCF",[ls]:"SHADOWMAP_TYPE_VSM"};function mm(s){return pm[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const gm={[gi]:"ENVMAP_TYPE_CUBE",[Gi]:"ENVMAP_TYPE_CUBE",[ar]:"ENVMAP_TYPE_CUBE_UV"};function _m(s){return s.envMap===!1?"ENVMAP_TYPE_CUBE":gm[s.envMapMode]||"ENVMAP_TYPE_CUBE"}const xm={[Gi]:"ENVMAP_MODE_REFRACTION"};function vm(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":xm[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}const Mm={[Bl]:"ENVMAP_BLENDING_MULTIPLY",[rh]:"ENVMAP_BLENDING_MIX",[ah]:"ENVMAP_BLENDING_ADD"};function Sm(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":Mm[s.combine]||"ENVMAP_BLENDING_NONE"}function bm(s){const t=s.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function ym(s,t,e,n){const i=s.getContext(),r=e.defines;let a=e.vertexShader,o=e.fragmentShader;const c=mm(e),l=_m(e),d=vm(e),f=Sm(e),h=bm(e),p=am(e),_=om(r),v=i.createProgram();let m,u,b=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_].filter(cs).join(`
`),m.length>0&&(m+=`
`),u=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_].filter(cs).join(`
`),u.length>0&&(u+=`
`)):(m=[bl(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+d:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(cs).join(`
`),u=[bl(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+d:"",e.envMap?"#define "+f:"",h?"#define CUBEUV_TEXEL_WIDTH "+h.texelWidth:"",h?"#define CUBEUV_TEXEL_HEIGHT "+h.texelHeight:"",h?"#define CUBEUV_MAX_MIP "+h.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.numLightProbeGrids>0?"#define USE_LIGHT_PROBES_GRID":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==An?"#define TONE_MAPPING":"",e.toneMapping!==An?Ot.tonemapping_pars_fragment:"",e.toneMapping!==An?sm("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Ot.colorspace_pars_fragment,nm("linearToOutputTexel",e.outputColorSpace),rm(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(cs).join(`
`)),a=Va(a),a=vl(a,e),a=Ml(a,e),o=Va(o),o=vl(o,e),o=Ml(o,e),a=Sl(a),o=Sl(o),e.isRawShaderMaterial!==!0&&(b=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,u=["#define varying in",e.glslVersion===Lo?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Lo?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+u);const C=b+m+a,S=b+u+o,E=gl(i,i.VERTEX_SHADER,C),y=gl(i,i.FRAGMENT_SHADER,S);i.attachShader(v,E),i.attachShader(v,y),e.index0AttributeName!==void 0?i.bindAttribLocation(v,0,e.index0AttributeName):e.hasPositionAttribute===!0&&i.bindAttribLocation(v,0,"position"),i.linkProgram(v);function A(I){if(s.debug.checkShaderErrors){const N=i.getProgramInfoLog(v)||"",V=i.getShaderInfoLog(E)||"",X=i.getShaderInfoLog(y)||"",F=N.trim(),$=V.trim(),W=X.trim();let j=!0,st=!0;if(i.getProgramParameter(v,i.LINK_STATUS)===!1)if(j=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,v,E,y);else{const ut=xl(i,E,"vertex"),xt=xl(i,y,"fragment");jt("WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(v,i.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+F+`
`+ut+`
`+xt)}else F!==""?It("WebGLProgram: Program Info Log:",F):($===""||W==="")&&(st=!1);st&&(I.diagnostics={runnable:j,programLog:F,vertexShader:{log:$,prefix:m},fragmentShader:{log:W,prefix:u}})}i.deleteShader(E),i.deleteShader(y),x=new Qs(i,v),T=lm(i,v)}let x;this.getUniforms=function(){return x===void 0&&A(this),x};let T;this.getAttributes=function(){return T===void 0&&A(this),T};let P=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=i.getProgramParameter(v,Qp)),P},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=jp++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=E,this.fragmentShader=y,this}let Tm=0;class wm{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){const i=this._getShaderCacheForMaterial(t);return i.has(e)===!1&&(i.add(e),e.usedTimes++),i.has(n)===!1&&(i.add(n),n.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new Em(t),e.set(t,n)),n}}class Em{constructor(t){this.id=Tm++,this.code=t,this.usedTimes=0}}function Am(s){return s===_i||s===js||s===tr}function Rm(s,t,e,n,i,r){const a=new ic,o=new wm,c=new Set,l=[],d=new Map,f=n.logarithmicDepthBuffer;let h=n.precision;const p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(x){return c.add(x),x===0?"uv":`uv${x}`}function v(x,T,P,I,N,V){const X=I.fog,F=N.geometry,$=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?I.environment:null,W=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,j=t.get(x.envMap||$,W),st=j&&j.mapping===ar?j.image.height:null,ut=p[x.type];x.precision!==null&&(h=n.getMaxPrecision(x.precision),h!==x.precision&&It("WebGLProgram.getParameters:",x.precision,"not supported, using",h,"instead."));const xt=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,Mt=xt!==void 0?xt.length:0;let Wt=0;F.morphAttributes.position!==void 0&&(Wt=1),F.morphAttributes.normal!==void 0&&(Wt=2),F.morphAttributes.color!==void 0&&(Wt=3);let le,Yt,Q,ct;if(ut){const ft=bn[ut];le=ft.vertexShader,Yt=ft.fragmentShader}else{le=x.vertexShader,Yt=x.fragmentShader;const ft=o.getVertexShaderStage(x),Gt=o.getFragmentShaderStage(x);o.update(x,ft,Gt),Q=ft.id,ct=Gt.id}const rt=s.getRenderTarget(),Pt=s.state.buffers.depth.getReversed(),Dt=N.isInstancedMesh===!0,Ct=N.isBatchedMesh===!0,ue=!!x.map,Nt=!!x.matcap,Zt=!!j,Xt=!!x.aoMap,Vt=!!x.lightMap,pe=!!x.bumpMap&&x.wireframe===!1,ve=!!x.normalMap,he=!!x.displacementMap,we=!!x.emissiveMap,de=!!x.metalnessMap,me=!!x.roughnessMap,D=x.anisotropy>0,Fe=x.clearcoat>0,Jt=x.dispersion>0,w=x.iridescence>0,g=x.sheen>0,k=x.transmission>0,z=D&&!!x.anisotropyMap,q=Fe&&!!x.clearcoatMap,at=Fe&&!!x.clearcoatNormalMap,dt=Fe&&!!x.clearcoatRoughnessMap,Y=w&&!!x.iridescenceMap,K=w&&!!x.iridescenceThicknessMap,ot=g&&!!x.sheenColorMap,Et=g&&!!x.sheenRoughnessMap,ht=!!x.specularMap,lt=!!x.specularColorMap,Tt=!!x.specularIntensityMap,nt=k&&!!x.transmissionMap,J=k&&!!x.thicknessMap,R=!!x.gradientMap,tt=!!x.alphaMap,H=x.alphaTest>0,et=!!x.alphaHash,it=!!x.extensions;let Z=An;x.toneMapped&&(rt===null||rt.isXRRenderTarget===!0)&&(Z=s.toneMapping);const mt={shaderID:ut,shaderType:x.type,shaderName:x.name,vertexShader:le,fragmentShader:Yt,defines:x.defines,customVertexShaderID:Q,customFragmentShaderID:ct,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:h,batching:Ct,batchingColor:Ct&&N._colorsTexture!==null,instancing:Dt,instancingColor:Dt&&N.instanceColor!==null,instancingMorph:Dt&&N.morphTexture!==null,outputColorSpace:rt===null?s.outputColorSpace:rt.isXRRenderTarget===!0?rt.texture.colorSpace:qt.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:ue,matcap:Nt,envMap:Zt,envMapMode:Zt&&j.mapping,envMapCubeUVHeight:st,aoMap:Xt,lightMap:Vt,bumpMap:pe,normalMap:ve,displacementMap:he,emissiveMap:we,normalMapObjectSpace:ve&&x.normalMapType===ch,normalMapTangentSpace:ve&&x.normalMapType===za,packedNormalMap:ve&&x.normalMapType===za&&Am(x.normalMap.format),metalnessMap:de,roughnessMap:me,anisotropy:D,anisotropyMap:z,clearcoat:Fe,clearcoatMap:q,clearcoatNormalMap:at,clearcoatRoughnessMap:dt,dispersion:Jt,iridescence:w,iridescenceMap:Y,iridescenceThicknessMap:K,sheen:g,sheenColorMap:ot,sheenRoughnessMap:Et,specularMap:ht,specularColorMap:lt,specularIntensityMap:Tt,transmission:k,transmissionMap:nt,thicknessMap:J,gradientMap:R,opaque:x.transparent===!1&&x.blending===Oi&&x.alphaToCoverage===!1,alphaMap:tt,alphaTest:H,alphaHash:et,combine:x.combine,mapUv:ue&&_(x.map.channel),aoMapUv:Xt&&_(x.aoMap.channel),lightMapUv:Vt&&_(x.lightMap.channel),bumpMapUv:pe&&_(x.bumpMap.channel),normalMapUv:ve&&_(x.normalMap.channel),displacementMapUv:he&&_(x.displacementMap.channel),emissiveMapUv:we&&_(x.emissiveMap.channel),metalnessMapUv:de&&_(x.metalnessMap.channel),roughnessMapUv:me&&_(x.roughnessMap.channel),anisotropyMapUv:z&&_(x.anisotropyMap.channel),clearcoatMapUv:q&&_(x.clearcoatMap.channel),clearcoatNormalMapUv:at&&_(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:dt&&_(x.clearcoatRoughnessMap.channel),iridescenceMapUv:Y&&_(x.iridescenceMap.channel),iridescenceThicknessMapUv:K&&_(x.iridescenceThicknessMap.channel),sheenColorMapUv:ot&&_(x.sheenColorMap.channel),sheenRoughnessMapUv:Et&&_(x.sheenRoughnessMap.channel),specularMapUv:ht&&_(x.specularMap.channel),specularColorMapUv:lt&&_(x.specularColorMap.channel),specularIntensityMapUv:Tt&&_(x.specularIntensityMap.channel),transmissionMapUv:nt&&_(x.transmissionMap.channel),thicknessMapUv:J&&_(x.thicknessMap.channel),alphaMapUv:tt&&_(x.alphaMap.channel),vertexTangents:!!F.attributes.tangent&&(ve||D),vertexNormals:!!F.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!F.attributes.uv&&(ue||tt),fog:!!X,useFog:x.fog===!0,fogExp2:!!X&&X.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||F.attributes.normal===void 0&&ve===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:Pt,skinning:N.isSkinnedMesh===!0,hasPositionAttribute:F.attributes.position!==void 0,morphTargets:F.morphAttributes.position!==void 0,morphNormals:F.morphAttributes.normal!==void 0,morphColors:F.morphAttributes.color!==void 0,morphTargetsCount:Mt,morphTextureStride:Wt,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbes:T.numLightProbes,numLightProbeGrids:V.length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:s.shadowMap.enabled&&P.length>0,shadowMapType:s.shadowMap.type,toneMapping:Z,decodeVideoTexture:ue&&x.map.isVideoTexture===!0&&qt.getTransfer(x.map.colorSpace)===ee,decodeVideoTextureEmissive:we&&x.emissiveMap.isVideoTexture===!0&&qt.getTransfer(x.emissiveMap.colorSpace)===ee,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===pn,flipSided:x.side===Ze,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:it&&x.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(it&&x.extensions.multiDraw===!0||Ct)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return mt.vertexUv1s=c.has(1),mt.vertexUv2s=c.has(2),mt.vertexUv3s=c.has(3),c.clear(),mt}function m(x){const T=[];if(x.shaderID?T.push(x.shaderID):(T.push(x.customVertexShaderID),T.push(x.customFragmentShaderID)),x.defines!==void 0)for(const P in x.defines)T.push(P),T.push(x.defines[P]);return x.isRawShaderMaterial===!1&&(u(T,x),b(T,x),T.push(s.outputColorSpace)),T.push(x.customProgramCacheKey),T.join()}function u(x,T){x.push(T.precision),x.push(T.outputColorSpace),x.push(T.envMapMode),x.push(T.envMapCubeUVHeight),x.push(T.mapUv),x.push(T.alphaMapUv),x.push(T.lightMapUv),x.push(T.aoMapUv),x.push(T.bumpMapUv),x.push(T.normalMapUv),x.push(T.displacementMapUv),x.push(T.emissiveMapUv),x.push(T.metalnessMapUv),x.push(T.roughnessMapUv),x.push(T.anisotropyMapUv),x.push(T.clearcoatMapUv),x.push(T.clearcoatNormalMapUv),x.push(T.clearcoatRoughnessMapUv),x.push(T.iridescenceMapUv),x.push(T.iridescenceThicknessMapUv),x.push(T.sheenColorMapUv),x.push(T.sheenRoughnessMapUv),x.push(T.specularMapUv),x.push(T.specularColorMapUv),x.push(T.specularIntensityMapUv),x.push(T.transmissionMapUv),x.push(T.thicknessMapUv),x.push(T.combine),x.push(T.fogExp2),x.push(T.sizeAttenuation),x.push(T.morphTargetsCount),x.push(T.morphAttributeCount),x.push(T.numDirLights),x.push(T.numPointLights),x.push(T.numSpotLights),x.push(T.numSpotLightMaps),x.push(T.numHemiLights),x.push(T.numRectAreaLights),x.push(T.numDirLightShadows),x.push(T.numPointLightShadows),x.push(T.numSpotLightShadows),x.push(T.numSpotLightShadowsWithMaps),x.push(T.numLightProbes),x.push(T.shadowMapType),x.push(T.toneMapping),x.push(T.numClippingPlanes),x.push(T.numClipIntersection),x.push(T.depthPacking)}function b(x,T){a.disableAll(),T.instancing&&a.enable(0),T.instancingColor&&a.enable(1),T.instancingMorph&&a.enable(2),T.matcap&&a.enable(3),T.envMap&&a.enable(4),T.normalMapObjectSpace&&a.enable(5),T.normalMapTangentSpace&&a.enable(6),T.clearcoat&&a.enable(7),T.iridescence&&a.enable(8),T.alphaTest&&a.enable(9),T.vertexColors&&a.enable(10),T.vertexAlphas&&a.enable(11),T.vertexUv1s&&a.enable(12),T.vertexUv2s&&a.enable(13),T.vertexUv3s&&a.enable(14),T.vertexTangents&&a.enable(15),T.anisotropy&&a.enable(16),T.alphaHash&&a.enable(17),T.batching&&a.enable(18),T.dispersion&&a.enable(19),T.batchingColor&&a.enable(20),T.gradientMap&&a.enable(21),T.packedNormalMap&&a.enable(22),T.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),T.fog&&a.enable(0),T.useFog&&a.enable(1),T.flatShading&&a.enable(2),T.logarithmicDepthBuffer&&a.enable(3),T.reversedDepthBuffer&&a.enable(4),T.skinning&&a.enable(5),T.morphTargets&&a.enable(6),T.morphNormals&&a.enable(7),T.morphColors&&a.enable(8),T.premultipliedAlpha&&a.enable(9),T.shadowMapEnabled&&a.enable(10),T.doubleSided&&a.enable(11),T.flipSided&&a.enable(12),T.useDepthPacking&&a.enable(13),T.dithering&&a.enable(14),T.transmission&&a.enable(15),T.sheen&&a.enable(16),T.opaque&&a.enable(17),T.pointsUvs&&a.enable(18),T.decodeVideoTexture&&a.enable(19),T.decodeVideoTextureEmissive&&a.enable(20),T.alphaToCoverage&&a.enable(21),T.numLightProbeGrids>0&&a.enable(22),T.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function C(x){const T=p[x.type];let P;if(T){const I=bn[T];P=$h.clone(I.uniforms)}else P=x.uniforms;return P}function S(x,T){let P=d.get(T);return P!==void 0?++P.usedTimes:(P=new ym(s,T,x,i),l.push(P),d.set(T,P)),P}function E(x){if(--x.usedTimes===0){const T=l.indexOf(x);l[T]=l[l.length-1],l.pop(),d.delete(x.cacheKey),x.destroy()}}function y(x){o.remove(x)}function A(){o.dispose()}return{getParameters:v,getProgramCacheKey:m,getUniforms:C,acquireProgram:S,releaseProgram:E,releaseShaderCache:y,programs:l,dispose:A}}function Cm(){let s=new WeakMap;function t(a){return s.has(a)}function e(a){let o=s.get(a);return o===void 0&&(o={},s.set(a,o)),o}function n(a){s.delete(a)}function i(a,o,c){s.get(a)[o]=c}function r(){s=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:r}}function Pm(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.materialVariant!==t.materialVariant?s.materialVariant-t.materialVariant:s.z!==t.z?s.z-t.z:s.id-t.id}function yl(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function Tl(){const s=[];let t=0;const e=[],n=[],i=[];function r(){t=0,e.length=0,n.length=0,i.length=0}function a(h){let p=0;return h.isInstancedMesh&&(p+=2),h.isSkinnedMesh&&(p+=1),p}function o(h,p,_,v,m,u){let b=s[t];return b===void 0?(b={id:h.id,object:h,geometry:p,material:_,materialVariant:a(h),groupOrder:v,renderOrder:h.renderOrder,z:m,group:u},s[t]=b):(b.id=h.id,b.object=h,b.geometry=p,b.material=_,b.materialVariant=a(h),b.groupOrder=v,b.renderOrder=h.renderOrder,b.z=m,b.group=u),t++,b}function c(h,p,_,v,m,u){const b=o(h,p,_,v,m,u);_.transmission>0?n.push(b):_.transparent===!0?i.push(b):e.push(b)}function l(h,p,_,v,m,u){const b=o(h,p,_,v,m,u);_.transmission>0?n.unshift(b):_.transparent===!0?i.unshift(b):e.unshift(b)}function d(h,p,_){e.length>1&&e.sort(h||Pm),n.length>1&&n.sort(p||yl),i.length>1&&i.sort(p||yl),_&&(e.reverse(),n.reverse(),i.reverse())}function f(){for(let h=t,p=s.length;h<p;h++){const _=s[h];if(_.id===null)break;_.id=null,_.object=null,_.geometry=null,_.material=null,_.group=null}}return{opaque:e,transmissive:n,transparent:i,init:r,push:c,unshift:l,finish:f,sort:d}}function Lm(){let s=new WeakMap;function t(n,i){const r=s.get(n);let a;return r===void 0?(a=new Tl,s.set(n,[a])):i>=r.length?(a=new Tl,r.push(a)):a=r[i],a}function e(){s=new WeakMap}return{get:t,dispose:e}}function Im(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new L,color:new zt};break;case"SpotLight":e={position:new L,direction:new L,color:new zt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new L,color:new zt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new L,skyColor:new zt,groundColor:new zt};break;case"RectAreaLight":e={color:new zt,position:new L,halfWidth:new L,halfHeight:new L};break}return s[t.id]=e,e}}}function Dm(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ft};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ft};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ft,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}let Um=0;function Nm(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function km(s){const t=new Im,e=Dm(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new L);const i=new L,r=new xe,a=new xe;function o(l){let d=0,f=0,h=0;for(let T=0;T<9;T++)n.probe[T].set(0,0,0);let p=0,_=0,v=0,m=0,u=0,b=0,C=0,S=0,E=0,y=0,A=0;l.sort(Nm);for(let T=0,P=l.length;T<P;T++){const I=l[T],N=I.color,V=I.intensity,X=I.distance;let F=null;if(I.shadow&&I.shadow.map&&(I.shadow.map.texture.format===_i?F=I.shadow.map.texture:F=I.shadow.map.depthTexture||I.shadow.map.texture),I.isAmbientLight)d+=N.r*V,f+=N.g*V,h+=N.b*V;else if(I.isLightProbe){for(let $=0;$<9;$++)n.probe[$].addScaledVector(I.sh.coefficients[$],V);A++}else if(I.isDirectionalLight){const $=t.get(I);if($.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){const W=I.shadow,j=e.get(I);j.shadowIntensity=W.intensity,j.shadowBias=W.bias,j.shadowNormalBias=W.normalBias,j.shadowRadius=W.radius,j.shadowMapSize=W.mapSize,n.directionalShadow[p]=j,n.directionalShadowMap[p]=F,n.directionalShadowMatrix[p]=I.shadow.matrix,b++}n.directional[p]=$,p++}else if(I.isSpotLight){const $=t.get(I);$.position.setFromMatrixPosition(I.matrixWorld),$.color.copy(N).multiplyScalar(V),$.distance=X,$.coneCos=Math.cos(I.angle),$.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),$.decay=I.decay,n.spot[v]=$;const W=I.shadow;if(I.map&&(n.spotLightMap[E]=I.map,E++,W.updateMatrices(I),I.castShadow&&y++),n.spotLightMatrix[v]=W.matrix,I.castShadow){const j=e.get(I);j.shadowIntensity=W.intensity,j.shadowBias=W.bias,j.shadowNormalBias=W.normalBias,j.shadowRadius=W.radius,j.shadowMapSize=W.mapSize,n.spotShadow[v]=j,n.spotShadowMap[v]=F,S++}v++}else if(I.isRectAreaLight){const $=t.get(I);$.color.copy(N).multiplyScalar(V),$.halfWidth.set(I.width*.5,0,0),$.halfHeight.set(0,I.height*.5,0),n.rectArea[m]=$,m++}else if(I.isPointLight){const $=t.get(I);if($.color.copy(I.color).multiplyScalar(I.intensity),$.distance=I.distance,$.decay=I.decay,I.castShadow){const W=I.shadow,j=e.get(I);j.shadowIntensity=W.intensity,j.shadowBias=W.bias,j.shadowNormalBias=W.normalBias,j.shadowRadius=W.radius,j.shadowMapSize=W.mapSize,j.shadowCameraNear=W.camera.near,j.shadowCameraFar=W.camera.far,n.pointShadow[_]=j,n.pointShadowMap[_]=F,n.pointShadowMatrix[_]=I.shadow.matrix,C++}n.point[_]=$,_++}else if(I.isHemisphereLight){const $=t.get(I);$.skyColor.copy(I.color).multiplyScalar(V),$.groundColor.copy(I.groundColor).multiplyScalar(V),n.hemi[u]=$,u++}}m>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=gt.LTC_FLOAT_1,n.rectAreaLTC2=gt.LTC_FLOAT_2):(n.rectAreaLTC1=gt.LTC_HALF_1,n.rectAreaLTC2=gt.LTC_HALF_2)),n.ambient[0]=d,n.ambient[1]=f,n.ambient[2]=h;const x=n.hash;(x.directionalLength!==p||x.pointLength!==_||x.spotLength!==v||x.rectAreaLength!==m||x.hemiLength!==u||x.numDirectionalShadows!==b||x.numPointShadows!==C||x.numSpotShadows!==S||x.numSpotMaps!==E||x.numLightProbes!==A)&&(n.directional.length=p,n.spot.length=v,n.rectArea.length=m,n.point.length=_,n.hemi.length=u,n.directionalShadow.length=b,n.directionalShadowMap.length=b,n.pointShadow.length=C,n.pointShadowMap.length=C,n.spotShadow.length=S,n.spotShadowMap.length=S,n.directionalShadowMatrix.length=b,n.pointShadowMatrix.length=C,n.spotLightMatrix.length=S+E-y,n.spotLightMap.length=E,n.numSpotLightShadowsWithMaps=y,n.numLightProbes=A,x.directionalLength=p,x.pointLength=_,x.spotLength=v,x.rectAreaLength=m,x.hemiLength=u,x.numDirectionalShadows=b,x.numPointShadows=C,x.numSpotShadows=S,x.numSpotMaps=E,x.numLightProbes=A,n.version=Um++)}function c(l,d){let f=0,h=0,p=0,_=0,v=0;const m=d.matrixWorldInverse;for(let u=0,b=l.length;u<b;u++){const C=l[u];if(C.isDirectionalLight){const S=n.directional[f];S.direction.setFromMatrixPosition(C.matrixWorld),i.setFromMatrixPosition(C.target.matrixWorld),S.direction.sub(i),S.direction.transformDirection(m),f++}else if(C.isSpotLight){const S=n.spot[p];S.position.setFromMatrixPosition(C.matrixWorld),S.position.applyMatrix4(m),S.direction.setFromMatrixPosition(C.matrixWorld),i.setFromMatrixPosition(C.target.matrixWorld),S.direction.sub(i),S.direction.transformDirection(m),p++}else if(C.isRectAreaLight){const S=n.rectArea[_];S.position.setFromMatrixPosition(C.matrixWorld),S.position.applyMatrix4(m),a.identity(),r.copy(C.matrixWorld),r.premultiply(m),a.extractRotation(r),S.halfWidth.set(C.width*.5,0,0),S.halfHeight.set(0,C.height*.5,0),S.halfWidth.applyMatrix4(a),S.halfHeight.applyMatrix4(a),_++}else if(C.isPointLight){const S=n.point[h];S.position.setFromMatrixPosition(C.matrixWorld),S.position.applyMatrix4(m),h++}else if(C.isHemisphereLight){const S=n.hemi[v];S.direction.setFromMatrixPosition(C.matrixWorld),S.direction.transformDirection(m),v++}}}return{setup:o,setupView:c,state:n}}function wl(s){const t=new km(s),e=[],n=[],i=[];function r(h){f.camera=h,e.length=0,n.length=0,i.length=0}function a(h){e.push(h)}function o(h){n.push(h)}function c(h){i.push(h)}function l(){t.setup(e)}function d(h){t.setupView(e,h)}const f={lightsArray:e,shadowsArray:n,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:f,setupLights:l,setupLightsView:d,pushLight:a,pushShadow:o,pushLightProbeGrid:c}}function Fm(s){let t=new WeakMap;function e(i,r=0){const a=t.get(i);let o;return a===void 0?(o=new wl(s),t.set(i,[o])):r>=a.length?(o=new wl(s),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}const Om=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,zm=`uniform sampler2D shadow_pass;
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
}`,Bm=[new L(1,0,0),new L(-1,0,0),new L(0,1,0),new L(0,-1,0),new L(0,0,1),new L(0,0,-1)],Hm=[new L(0,-1,0),new L(0,-1,0),new L(0,0,1),new L(0,0,-1),new L(0,-1,0),new L(0,-1,0)],El=new xe,is=new L,Yr=new L;function Gm(s,t,e){let n=new io;const i=new Ft,r=new Ft,a=new _e,o=new Jh,c=new Qh,l={},d=e.maxTextureSize,f={[ni]:Ze,[Ze]:ni,[pn]:pn},h=new Ln({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ft},radius:{value:4}},vertexShader:Om,fragmentShader:zm}),p=h.clone();p.defines.HORIZONTAL_PASS=1;const _=new ke;_.setAttribute("position",new Cn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new pt(_,h),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=$s;let u=this.type;this.render=function(y,A,x){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||y.length===0)return;this.type===zl&&(It("WebGLShadowMap: PCFSoftShadowMap has been deprecated. Using PCFShadowMap instead."),this.type=$s);const T=s.getRenderTarget(),P=s.getActiveCubeFace(),I=s.getActiveMipmapLevel(),N=s.state;N.setBlending(zn),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);const V=u!==this.type;V&&A.traverse(function(X){X.material&&(Array.isArray(X.material)?X.material.forEach(F=>F.needsUpdate=!0):X.material.needsUpdate=!0)});for(let X=0,F=y.length;X<F;X++){const $=y[X],W=$.shadow;if(W===void 0){It("WebGLShadowMap:",$,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;i.copy(W.mapSize);const j=W.getFrameExtents();i.multiply(j),r.copy(W.mapSize),(i.x>d||i.y>d)&&(i.x>d&&(r.x=Math.floor(d/j.x),i.x=r.x*j.x,W.mapSize.x=r.x),i.y>d&&(r.y=Math.floor(d/j.y),i.y=r.y*j.y,W.mapSize.y=r.y));const st=s.state.buffers.depth.getReversed();if(W.camera._reversedDepth=st,W.map===null||V===!0){if(W.map!==null&&(W.map.depthTexture!==null&&(W.map.depthTexture.dispose(),W.map.depthTexture=null),W.map.dispose()),this.type===ls){if($.isPointLight){It("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}W.map=new Rn(i.x,i.y,{format:_i,type:Hn,minFilter:Ge,magFilter:Ge,generateMipmaps:!1}),W.map.texture.name=$.name+".shadowMap",W.map.depthTexture=new Wi(i.x,i.y,wn),W.map.depthTexture.name=$.name+".shadowMapDepth",W.map.depthTexture.format=Gn,W.map.depthTexture.compareFunction=null,W.map.depthTexture.minFilter=Ue,W.map.depthTexture.magFilter=Ue}else $.isPointLight?(W.map=new gc(i.x),W.map.depthTexture=new Xh(i.x,Pn)):(W.map=new Rn(i.x,i.y),W.map.depthTexture=new Wi(i.x,i.y,Pn)),W.map.depthTexture.name=$.name+".shadowMap",W.map.depthTexture.format=Gn,this.type===$s?(W.map.depthTexture.compareFunction=st?eo:to,W.map.depthTexture.minFilter=Ge,W.map.depthTexture.magFilter=Ge):(W.map.depthTexture.compareFunction=null,W.map.depthTexture.minFilter=Ue,W.map.depthTexture.magFilter=Ue);W.camera.updateProjectionMatrix()}const ut=W.map.isWebGLCubeRenderTarget?6:1;for(let xt=0;xt<ut;xt++){if(W.map.isWebGLCubeRenderTarget)s.setRenderTarget(W.map,xt),s.clear();else{xt===0&&(s.setRenderTarget(W.map),s.clear());const Mt=W.getViewport(xt);a.set(r.x*Mt.x,r.y*Mt.y,r.x*Mt.z,r.y*Mt.w),N.viewport(a)}if($.isPointLight){const Mt=W.camera,Wt=W.matrix,le=$.distance||Mt.far;le!==Mt.far&&(Mt.far=le,Mt.updateProjectionMatrix()),is.setFromMatrixPosition($.matrixWorld),Mt.position.copy(is),Yr.copy(Mt.position),Yr.add(Bm[xt]),Mt.up.copy(Hm[xt]),Mt.lookAt(Yr),Mt.updateMatrixWorld(),Wt.makeTranslation(-is.x,-is.y,-is.z),El.multiplyMatrices(Mt.projectionMatrix,Mt.matrixWorldInverse),W._frustum.setFromProjectionMatrix(El,Mt.coordinateSystem,Mt.reversedDepth)}else W.updateMatrices($);n=W.getFrustum(),S(A,x,W.camera,$,this.type)}W.isPointLightShadow!==!0&&this.type===ls&&b(W,x),W.needsUpdate=!1}u=this.type,m.needsUpdate=!1,s.setRenderTarget(T,P,I)};function b(y,A){const x=t.update(v);h.defines.VSM_SAMPLES!==y.blurSamples&&(h.defines.VSM_SAMPLES=y.blurSamples,p.defines.VSM_SAMPLES=y.blurSamples,h.needsUpdate=!0,p.needsUpdate=!0),y.mapPass===null&&(y.mapPass=new Rn(i.x,i.y,{format:_i,type:Hn})),h.uniforms.shadow_pass.value=y.map.depthTexture,h.uniforms.resolution.value=y.mapSize,h.uniforms.radius.value=y.radius,s.setRenderTarget(y.mapPass),s.clear(),s.renderBufferDirect(A,null,x,h,v,null),p.uniforms.shadow_pass.value=y.mapPass.texture,p.uniforms.resolution.value=y.mapSize,p.uniforms.radius.value=y.radius,s.setRenderTarget(y.map),s.clear(),s.renderBufferDirect(A,null,x,p,v,null)}function C(y,A,x,T){let P=null;const I=x.isPointLight===!0?y.customDistanceMaterial:y.customDepthMaterial;if(I!==void 0)P=I;else if(P=x.isPointLight===!0?c:o,s.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0||A.alphaToCoverage===!0){const N=P.uuid,V=A.uuid;let X=l[N];X===void 0&&(X={},l[N]=X);let F=X[V];F===void 0&&(F=P.clone(),X[V]=F,A.addEventListener("dispose",E)),P=F}if(P.visible=A.visible,P.wireframe=A.wireframe,T===ls?P.side=A.shadowSide!==null?A.shadowSide:A.side:P.side=A.shadowSide!==null?A.shadowSide:f[A.side],P.alphaMap=A.alphaMap,P.alphaTest=A.alphaToCoverage===!0?.5:A.alphaTest,P.map=A.map,P.clipShadows=A.clipShadows,P.clippingPlanes=A.clippingPlanes,P.clipIntersection=A.clipIntersection,P.displacementMap=A.displacementMap,P.displacementScale=A.displacementScale,P.displacementBias=A.displacementBias,P.wireframeLinewidth=A.wireframeLinewidth,P.linewidth=A.linewidth,x.isPointLight===!0&&P.isMeshDistanceMaterial===!0){const N=s.properties.get(P);N.light=x}return P}function S(y,A,x,T,P){if(y.visible===!1)return;if(y.layers.test(A.layers)&&(y.isMesh||y.isLine||y.isPoints)&&(y.castShadow||y.receiveShadow&&P===ls)&&(!y.frustumCulled||n.intersectsObject(y))){y.modelViewMatrix.multiplyMatrices(x.matrixWorldInverse,y.matrixWorld);const V=t.update(y),X=y.material;if(Array.isArray(X)){const F=V.groups;for(let $=0,W=F.length;$<W;$++){const j=F[$],st=X[j.materialIndex];if(st&&st.visible){const ut=C(y,st,T,P);y.onBeforeShadow(s,y,A,x,V,ut,j),s.renderBufferDirect(x,null,V,ut,y,j),y.onAfterShadow(s,y,A,x,V,ut,j)}}}else if(X.visible){const F=C(y,X,T,P);y.onBeforeShadow(s,y,A,x,V,F,null),s.renderBufferDirect(x,null,V,F,y,null),y.onAfterShadow(s,y,A,x,V,F,null)}}const N=y.children;for(let V=0,X=N.length;V<X;V++)S(N[V],A,x,T,P)}function E(y){y.target.removeEventListener("dispose",E);for(const x in l){const T=l[x],P=y.target.uuid;P in T&&(T[P].dispose(),delete T[P])}}}function Vm(s,t){function e(){let R=!1;const tt=new _e;let H=null;const et=new _e(0,0,0,0);return{setMask:function(it){H!==it&&!R&&(s.colorMask(it,it,it,it),H=it)},setLocked:function(it){R=it},setClear:function(it,Z,mt,ft,Gt){Gt===!0&&(it*=ft,Z*=ft,mt*=ft),tt.set(it,Z,mt,ft),et.equals(tt)===!1&&(s.clearColor(it,Z,mt,ft),et.copy(tt))},reset:function(){R=!1,H=null,et.set(-1,0,0,0)}}}function n(){let R=!1,tt=!1,H=null,et=null,it=null;return{setReversed:function(Z){if(tt!==Z){const mt=t.get("EXT_clip_control");Z?mt.clipControlEXT(mt.LOWER_LEFT_EXT,mt.ZERO_TO_ONE_EXT):mt.clipControlEXT(mt.LOWER_LEFT_EXT,mt.NEGATIVE_ONE_TO_ONE_EXT),tt=Z;const ft=it;it=null,this.setClear(ft)}},getReversed:function(){return tt},setTest:function(Z){Z?rt(s.DEPTH_TEST):Pt(s.DEPTH_TEST)},setMask:function(Z){H!==Z&&!R&&(s.depthMask(Z),H=Z)},setFunc:function(Z){if(tt&&(Z=vh[Z]),et!==Z){switch(Z){case ea:s.depthFunc(s.NEVER);break;case na:s.depthFunc(s.ALWAYS);break;case ia:s.depthFunc(s.LESS);break;case Hi:s.depthFunc(s.LEQUAL);break;case sa:s.depthFunc(s.EQUAL);break;case ra:s.depthFunc(s.GEQUAL);break;case aa:s.depthFunc(s.GREATER);break;case oa:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}et=Z}},setLocked:function(Z){R=Z},setClear:function(Z){it!==Z&&(it=Z,tt&&(Z=1-Z),s.clearDepth(Z))},reset:function(){R=!1,H=null,et=null,it=null,tt=!1}}}function i(){let R=!1,tt=null,H=null,et=null,it=null,Z=null,mt=null,ft=null,Gt=null;return{setTest:function(Bt){R||(Bt?rt(s.STENCIL_TEST):Pt(s.STENCIL_TEST))},setMask:function(Bt){tt!==Bt&&!R&&(s.stencilMask(Bt),tt=Bt)},setFunc:function(Bt,Xe,qe){(H!==Bt||et!==Xe||it!==qe)&&(s.stencilFunc(Bt,Xe,qe),H=Bt,et=Xe,it=qe)},setOp:function(Bt,Xe,qe){(Z!==Bt||mt!==Xe||ft!==qe)&&(s.stencilOp(Bt,Xe,qe),Z=Bt,mt=Xe,ft=qe)},setLocked:function(Bt){R=Bt},setClear:function(Bt){Gt!==Bt&&(s.clearStencil(Bt),Gt=Bt)},reset:function(){R=!1,tt=null,H=null,et=null,it=null,Z=null,mt=null,ft=null,Gt=null}}}const r=new e,a=new n,o=new i,c=new WeakMap,l=new WeakMap;let d={},f={},h={},p=new WeakMap,_=[],v=null,m=!1,u=null,b=null,C=null,S=null,E=null,y=null,A=null,x=new zt(0,0,0),T=0,P=!1,I=null,N=null,V=null,X=null,F=null;const $=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let W=!1,j=0;const st=s.getParameter(s.VERSION);st.indexOf("WebGL")!==-1?(j=parseFloat(/^WebGL (\d)/.exec(st)[1]),W=j>=1):st.indexOf("OpenGL ES")!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(st)[1]),W=j>=2);let ut=null,xt={};const Mt=s.getParameter(s.SCISSOR_BOX),Wt=s.getParameter(s.VIEWPORT),le=new _e().fromArray(Mt),Yt=new _e().fromArray(Wt);function Q(R,tt,H,et){const it=new Uint8Array(4),Z=s.createTexture();s.bindTexture(R,Z),s.texParameteri(R,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(R,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let mt=0;mt<H;mt++)R===s.TEXTURE_3D||R===s.TEXTURE_2D_ARRAY?s.texImage3D(tt,0,s.RGBA,1,1,et,0,s.RGBA,s.UNSIGNED_BYTE,it):s.texImage2D(tt+mt,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,it);return Z}const ct={};ct[s.TEXTURE_2D]=Q(s.TEXTURE_2D,s.TEXTURE_2D,1),ct[s.TEXTURE_CUBE_MAP]=Q(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),ct[s.TEXTURE_2D_ARRAY]=Q(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),ct[s.TEXTURE_3D]=Q(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),rt(s.DEPTH_TEST),a.setFunc(Hi),pe(!1),ve(wo),rt(s.CULL_FACE),Xt(zn);function rt(R){d[R]!==!0&&(s.enable(R),d[R]=!0)}function Pt(R){d[R]!==!1&&(s.disable(R),d[R]=!1)}function Dt(R,tt){return h[R]!==tt?(s.bindFramebuffer(R,tt),h[R]=tt,R===s.DRAW_FRAMEBUFFER&&(h[s.FRAMEBUFFER]=tt),R===s.FRAMEBUFFER&&(h[s.DRAW_FRAMEBUFFER]=tt),!0):!1}function Ct(R,tt){let H=_,et=!1;if(R){H=p.get(tt),H===void 0&&(H=[],p.set(tt,H));const it=R.textures;if(H.length!==it.length||H[0]!==s.COLOR_ATTACHMENT0){for(let Z=0,mt=it.length;Z<mt;Z++)H[Z]=s.COLOR_ATTACHMENT0+Z;H.length=it.length,et=!0}}else H[0]!==s.BACK&&(H[0]=s.BACK,et=!0);et&&s.drawBuffers(H)}function ue(R){return v!==R?(s.useProgram(R),v=R,!0):!1}const Nt={[fi]:s.FUNC_ADD,[Gc]:s.FUNC_SUBTRACT,[Vc]:s.FUNC_REVERSE_SUBTRACT};Nt[Wc]=s.MIN,Nt[Xc]=s.MAX;const Zt={[qc]:s.ZERO,[$c]:s.ONE,[Yc]:s.SRC_COLOR,[jr]:s.SRC_ALPHA,[th]:s.SRC_ALPHA_SATURATE,[Qc]:s.DST_COLOR,[Zc]:s.DST_ALPHA,[Kc]:s.ONE_MINUS_SRC_COLOR,[ta]:s.ONE_MINUS_SRC_ALPHA,[jc]:s.ONE_MINUS_DST_COLOR,[Jc]:s.ONE_MINUS_DST_ALPHA,[eh]:s.CONSTANT_COLOR,[nh]:s.ONE_MINUS_CONSTANT_COLOR,[ih]:s.CONSTANT_ALPHA,[sh]:s.ONE_MINUS_CONSTANT_ALPHA};function Xt(R,tt,H,et,it,Z,mt,ft,Gt,Bt){if(R===zn){m===!0&&(Pt(s.BLEND),m=!1);return}if(m===!1&&(rt(s.BLEND),m=!0),R!==Hc){if(R!==u||Bt!==P){if((b!==fi||E!==fi)&&(s.blendEquation(s.FUNC_ADD),b=fi,E=fi),Bt)switch(R){case Oi:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Eo:s.blendFunc(s.ONE,s.ONE);break;case Ao:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Ro:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:jt("WebGLState: Invalid blending: ",R);break}else switch(R){case Oi:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Eo:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case Ao:jt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ro:jt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:jt("WebGLState: Invalid blending: ",R);break}C=null,S=null,y=null,A=null,x.set(0,0,0),T=0,u=R,P=Bt}return}it=it||tt,Z=Z||H,mt=mt||et,(tt!==b||it!==E)&&(s.blendEquationSeparate(Nt[tt],Nt[it]),b=tt,E=it),(H!==C||et!==S||Z!==y||mt!==A)&&(s.blendFuncSeparate(Zt[H],Zt[et],Zt[Z],Zt[mt]),C=H,S=et,y=Z,A=mt),(ft.equals(x)===!1||Gt!==T)&&(s.blendColor(ft.r,ft.g,ft.b,Gt),x.copy(ft),T=Gt),u=R,P=!1}function Vt(R,tt){R.side===pn?Pt(s.CULL_FACE):rt(s.CULL_FACE);let H=R.side===Ze;tt&&(H=!H),pe(H),R.blending===Oi&&R.transparent===!1?Xt(zn):Xt(R.blending,R.blendEquation,R.blendSrc,R.blendDst,R.blendEquationAlpha,R.blendSrcAlpha,R.blendDstAlpha,R.blendColor,R.blendAlpha,R.premultipliedAlpha),a.setFunc(R.depthFunc),a.setTest(R.depthTest),a.setMask(R.depthWrite),r.setMask(R.colorWrite);const et=R.stencilWrite;o.setTest(et),et&&(o.setMask(R.stencilWriteMask),o.setFunc(R.stencilFunc,R.stencilRef,R.stencilFuncMask),o.setOp(R.stencilFail,R.stencilZFail,R.stencilZPass)),we(R.polygonOffset,R.polygonOffsetFactor,R.polygonOffsetUnits),R.alphaToCoverage===!0?rt(s.SAMPLE_ALPHA_TO_COVERAGE):Pt(s.SAMPLE_ALPHA_TO_COVERAGE)}function pe(R){I!==R&&(R?s.frontFace(s.CW):s.frontFace(s.CCW),I=R)}function ve(R){R!==zc?(rt(s.CULL_FACE),R!==N&&(R===wo?s.cullFace(s.BACK):R===Bc?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Pt(s.CULL_FACE),N=R}function he(R){R!==V&&(W&&s.lineWidth(R),V=R)}function we(R,tt,H){R?(rt(s.POLYGON_OFFSET_FILL),(X!==tt||F!==H)&&(X=tt,F=H,a.getReversed()&&(tt=-tt),s.polygonOffset(tt,H))):Pt(s.POLYGON_OFFSET_FILL)}function de(R){R?rt(s.SCISSOR_TEST):Pt(s.SCISSOR_TEST)}function me(R){R===void 0&&(R=s.TEXTURE0+$-1),ut!==R&&(s.activeTexture(R),ut=R)}function D(R,tt,H){H===void 0&&(ut===null?H=s.TEXTURE0+$-1:H=ut);let et=xt[H];et===void 0&&(et={type:void 0,texture:void 0},xt[H]=et),(et.type!==R||et.texture!==tt)&&(ut!==H&&(s.activeTexture(H),ut=H),s.bindTexture(R,tt||ct[R]),et.type=R,et.texture=tt)}function Fe(){const R=xt[ut];R!==void 0&&R.type!==void 0&&(s.bindTexture(R.type,null),R.type=void 0,R.texture=void 0)}function Jt(){try{s.compressedTexImage2D(...arguments)}catch(R){jt("WebGLState:",R)}}function w(){try{s.compressedTexImage3D(...arguments)}catch(R){jt("WebGLState:",R)}}function g(){try{s.texSubImage2D(...arguments)}catch(R){jt("WebGLState:",R)}}function k(){try{s.texSubImage3D(...arguments)}catch(R){jt("WebGLState:",R)}}function z(){try{s.compressedTexSubImage2D(...arguments)}catch(R){jt("WebGLState:",R)}}function q(){try{s.compressedTexSubImage3D(...arguments)}catch(R){jt("WebGLState:",R)}}function at(){try{s.texStorage2D(...arguments)}catch(R){jt("WebGLState:",R)}}function dt(){try{s.texStorage3D(...arguments)}catch(R){jt("WebGLState:",R)}}function Y(){try{s.texImage2D(...arguments)}catch(R){jt("WebGLState:",R)}}function K(){try{s.texImage3D(...arguments)}catch(R){jt("WebGLState:",R)}}function ot(R){return f[R]!==void 0?f[R]:s.getParameter(R)}function Et(R,tt){f[R]!==tt&&(s.pixelStorei(R,tt),f[R]=tt)}function ht(R){le.equals(R)===!1&&(s.scissor(R.x,R.y,R.z,R.w),le.copy(R))}function lt(R){Yt.equals(R)===!1&&(s.viewport(R.x,R.y,R.z,R.w),Yt.copy(R))}function Tt(R,tt){let H=l.get(tt);H===void 0&&(H=new WeakMap,l.set(tt,H));let et=H.get(R);et===void 0&&(et=s.getUniformBlockIndex(tt,R.name),H.set(R,et))}function nt(R,tt){const et=l.get(tt).get(R);c.get(tt)!==et&&(s.uniformBlockBinding(tt,et,R.__bindingPointIndex),c.set(tt,et))}function J(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),a.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),d={},f={},ut=null,xt={},h={},p=new WeakMap,_=[],v=null,m=!1,u=null,b=null,C=null,S=null,E=null,y=null,A=null,x=new zt(0,0,0),T=0,P=!1,I=null,N=null,V=null,X=null,F=null,le.set(0,0,s.canvas.width,s.canvas.height),Yt.set(0,0,s.canvas.width,s.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:rt,disable:Pt,bindFramebuffer:Dt,drawBuffers:Ct,useProgram:ue,setBlending:Xt,setMaterial:Vt,setFlipSided:pe,setCullFace:ve,setLineWidth:he,setPolygonOffset:we,setScissorTest:de,activeTexture:me,bindTexture:D,unbindTexture:Fe,compressedTexImage2D:Jt,compressedTexImage3D:w,texImage2D:Y,texImage3D:K,pixelStorei:Et,getParameter:ot,updateUBOMapping:Tt,uniformBlockBinding:nt,texStorage2D:at,texStorage3D:dt,texSubImage2D:g,texSubImage3D:k,compressedTexSubImage2D:z,compressedTexSubImage3D:q,scissor:ht,viewport:lt,reset:J}}function Wm(s,t,e,n,i,r,a){const o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Ft,d=new WeakMap,f=new Set;let h;const p=new WeakMap;let _=!1;try{_=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function v(w,g){return _?new OffscreenCanvas(w,g):ir("canvas")}function m(w,g,k){let z=1;const q=Jt(w);if((q.width>k||q.height>k)&&(z=k/Math.max(q.width,q.height)),z<1)if(typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&w instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&w instanceof ImageBitmap||typeof VideoFrame<"u"&&w instanceof VideoFrame){const at=Math.floor(z*q.width),dt=Math.floor(z*q.height);h===void 0&&(h=v(at,dt));const Y=g?v(at,dt):h;return Y.width=at,Y.height=dt,Y.getContext("2d").drawImage(w,0,0,at,dt),It("WebGLRenderer: Texture has been resized from ("+q.width+"x"+q.height+") to ("+at+"x"+dt+")."),Y}else return"data"in w&&It("WebGLRenderer: Image in DataTexture is too big ("+q.width+"x"+q.height+")."),w;return w}function u(w){return w.generateMipmaps}function b(w){s.generateMipmap(w)}function C(w){return w.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:w.isWebGL3DRenderTarget?s.TEXTURE_3D:w.isWebGLArrayRenderTarget||w.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function S(w,g,k,z,q,at=!1){if(w!==null){if(s[w]!==void 0)return s[w];It("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+w+"'")}let dt;z&&(dt=t.get("EXT_texture_norm16"),dt||It("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Y=g;if(g===s.RED&&(k===s.FLOAT&&(Y=s.R32F),k===s.HALF_FLOAT&&(Y=s.R16F),k===s.UNSIGNED_BYTE&&(Y=s.R8),k===s.UNSIGNED_SHORT&&dt&&(Y=dt.R16_EXT),k===s.SHORT&&dt&&(Y=dt.R16_SNORM_EXT)),g===s.RED_INTEGER&&(k===s.UNSIGNED_BYTE&&(Y=s.R8UI),k===s.UNSIGNED_SHORT&&(Y=s.R16UI),k===s.UNSIGNED_INT&&(Y=s.R32UI),k===s.BYTE&&(Y=s.R8I),k===s.SHORT&&(Y=s.R16I),k===s.INT&&(Y=s.R32I)),g===s.RG&&(k===s.FLOAT&&(Y=s.RG32F),k===s.HALF_FLOAT&&(Y=s.RG16F),k===s.UNSIGNED_BYTE&&(Y=s.RG8),k===s.UNSIGNED_SHORT&&dt&&(Y=dt.RG16_EXT),k===s.SHORT&&dt&&(Y=dt.RG16_SNORM_EXT)),g===s.RG_INTEGER&&(k===s.UNSIGNED_BYTE&&(Y=s.RG8UI),k===s.UNSIGNED_SHORT&&(Y=s.RG16UI),k===s.UNSIGNED_INT&&(Y=s.RG32UI),k===s.BYTE&&(Y=s.RG8I),k===s.SHORT&&(Y=s.RG16I),k===s.INT&&(Y=s.RG32I)),g===s.RGB_INTEGER&&(k===s.UNSIGNED_BYTE&&(Y=s.RGB8UI),k===s.UNSIGNED_SHORT&&(Y=s.RGB16UI),k===s.UNSIGNED_INT&&(Y=s.RGB32UI),k===s.BYTE&&(Y=s.RGB8I),k===s.SHORT&&(Y=s.RGB16I),k===s.INT&&(Y=s.RGB32I)),g===s.RGBA_INTEGER&&(k===s.UNSIGNED_BYTE&&(Y=s.RGBA8UI),k===s.UNSIGNED_SHORT&&(Y=s.RGBA16UI),k===s.UNSIGNED_INT&&(Y=s.RGBA32UI),k===s.BYTE&&(Y=s.RGBA8I),k===s.SHORT&&(Y=s.RGBA16I),k===s.INT&&(Y=s.RGBA32I)),g===s.RGB&&(k===s.UNSIGNED_SHORT&&dt&&(Y=dt.RGB16_EXT),k===s.SHORT&&dt&&(Y=dt.RGB16_SNORM_EXT),k===s.UNSIGNED_INT_5_9_9_9_REV&&(Y=s.RGB9_E5),k===s.UNSIGNED_INT_10F_11F_11F_REV&&(Y=s.R11F_G11F_B10F)),g===s.RGBA){const K=at?nr:qt.getTransfer(q);k===s.FLOAT&&(Y=s.RGBA32F),k===s.HALF_FLOAT&&(Y=s.RGBA16F),k===s.UNSIGNED_BYTE&&(Y=K===ee?s.SRGB8_ALPHA8:s.RGBA8),k===s.UNSIGNED_SHORT&&dt&&(Y=dt.RGBA16_EXT),k===s.SHORT&&dt&&(Y=dt.RGBA16_SNORM_EXT),k===s.UNSIGNED_SHORT_4_4_4_4&&(Y=s.RGBA4),k===s.UNSIGNED_SHORT_5_5_5_1&&(Y=s.RGB5_A1)}return(Y===s.R16F||Y===s.R32F||Y===s.RG16F||Y===s.RG32F||Y===s.RGBA16F||Y===s.RGBA32F)&&t.get("EXT_color_buffer_float"),Y}function E(w,g){let k;return w?g===null||g===Pn||g===ds?k=s.DEPTH24_STENCIL8:g===wn?k=s.DEPTH32F_STENCIL8:g===hs&&(k=s.DEPTH24_STENCIL8,It("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):g===null||g===Pn||g===ds?k=s.DEPTH_COMPONENT24:g===wn?k=s.DEPTH_COMPONENT32F:g===hs&&(k=s.DEPTH_COMPONENT16),k}function y(w,g){return u(w)===!0||w.isFramebufferTexture&&w.minFilter!==Ue&&w.minFilter!==Ge?Math.log2(Math.max(g.width,g.height))+1:w.mipmaps!==void 0&&w.mipmaps.length>0?w.mipmaps.length:w.isCompressedTexture&&Array.isArray(w.image)?g.mipmaps.length:1}function A(w){const g=w.target;g.removeEventListener("dispose",A),T(g),g.isVideoTexture&&d.delete(g),g.isHTMLTexture&&f.delete(g)}function x(w){const g=w.target;g.removeEventListener("dispose",x),I(g)}function T(w){const g=n.get(w);if(g.__webglInit===void 0)return;const k=w.source,z=p.get(k);if(z){const q=z[g.__cacheKey];q.usedTimes--,q.usedTimes===0&&P(w),Object.keys(z).length===0&&p.delete(k)}n.remove(w)}function P(w){const g=n.get(w);s.deleteTexture(g.__webglTexture);const k=w.source,z=p.get(k);delete z[g.__cacheKey],a.memory.textures--}function I(w){const g=n.get(w);if(w.depthTexture&&(w.depthTexture.dispose(),n.remove(w.depthTexture)),w.isWebGLCubeRenderTarget)for(let z=0;z<6;z++){if(Array.isArray(g.__webglFramebuffer[z]))for(let q=0;q<g.__webglFramebuffer[z].length;q++)s.deleteFramebuffer(g.__webglFramebuffer[z][q]);else s.deleteFramebuffer(g.__webglFramebuffer[z]);g.__webglDepthbuffer&&s.deleteRenderbuffer(g.__webglDepthbuffer[z])}else{if(Array.isArray(g.__webglFramebuffer))for(let z=0;z<g.__webglFramebuffer.length;z++)s.deleteFramebuffer(g.__webglFramebuffer[z]);else s.deleteFramebuffer(g.__webglFramebuffer);if(g.__webglDepthbuffer&&s.deleteRenderbuffer(g.__webglDepthbuffer),g.__webglMultisampledFramebuffer&&s.deleteFramebuffer(g.__webglMultisampledFramebuffer),g.__webglColorRenderbuffer)for(let z=0;z<g.__webglColorRenderbuffer.length;z++)g.__webglColorRenderbuffer[z]&&s.deleteRenderbuffer(g.__webglColorRenderbuffer[z]);g.__webglDepthRenderbuffer&&s.deleteRenderbuffer(g.__webglDepthRenderbuffer)}const k=w.textures;for(let z=0,q=k.length;z<q;z++){const at=n.get(k[z]);at.__webglTexture&&(s.deleteTexture(at.__webglTexture),a.memory.textures--),n.remove(k[z])}n.remove(w)}let N=0;function V(){N=0}function X(){return N}function F(w){N=w}function $(){const w=N;return w>=i.maxTextures&&It("WebGLTextures: Trying to use "+w+" texture units while this GPU supports only "+i.maxTextures),N+=1,w}function W(w){const g=[];return g.push(w.wrapS),g.push(w.wrapT),g.push(w.wrapR||0),g.push(w.magFilter),g.push(w.minFilter),g.push(w.anisotropy),g.push(w.internalFormat),g.push(w.format),g.push(w.type),g.push(w.generateMipmaps),g.push(w.premultiplyAlpha),g.push(w.flipY),g.push(w.unpackAlignment),g.push(w.colorSpace),g.join()}function j(w,g){const k=n.get(w);if(w.isVideoTexture&&D(w),w.isRenderTargetTexture===!1&&w.isExternalTexture!==!0&&w.version>0&&k.__version!==w.version){const z=w.image;if(z===null)It("WebGLRenderer: Texture marked for update but no image data found.");else if(z.complete===!1)It("WebGLRenderer: Texture marked for update but image is incomplete");else{Pt(k,w,g);return}}else w.isExternalTexture&&(k.__webglTexture=w.sourceTexture?w.sourceTexture:null);e.bindTexture(s.TEXTURE_2D,k.__webglTexture,s.TEXTURE0+g)}function st(w,g){const k=n.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&k.__version!==w.version){Pt(k,w,g);return}else w.isExternalTexture&&(k.__webglTexture=w.sourceTexture?w.sourceTexture:null);e.bindTexture(s.TEXTURE_2D_ARRAY,k.__webglTexture,s.TEXTURE0+g)}function ut(w,g){const k=n.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&k.__version!==w.version){Pt(k,w,g);return}e.bindTexture(s.TEXTURE_3D,k.__webglTexture,s.TEXTURE0+g)}function xt(w,g){const k=n.get(w);if(w.isCubeDepthTexture!==!0&&w.version>0&&k.__version!==w.version){Dt(k,w,g);return}e.bindTexture(s.TEXTURE_CUBE_MAP,k.__webglTexture,s.TEXTURE0+g)}const Mt={[Vi]:s.REPEAT,[On]:s.CLAMP_TO_EDGE,[la]:s.MIRRORED_REPEAT},Wt={[Ue]:s.NEAREST,[oh]:s.NEAREST_MIPMAP_NEAREST,[_s]:s.NEAREST_MIPMAP_LINEAR,[Ge]:s.LINEAR,[gr]:s.LINEAR_MIPMAP_NEAREST,[pi]:s.LINEAR_MIPMAP_LINEAR},le={[hh]:s.NEVER,[mh]:s.ALWAYS,[dh]:s.LESS,[to]:s.LEQUAL,[fh]:s.EQUAL,[eo]:s.GEQUAL,[uh]:s.GREATER,[ph]:s.NOTEQUAL};function Yt(w,g){if(g.type===wn&&t.has("OES_texture_float_linear")===!1&&(g.magFilter===Ge||g.magFilter===gr||g.magFilter===_s||g.magFilter===pi||g.minFilter===Ge||g.minFilter===gr||g.minFilter===_s||g.minFilter===pi)&&It("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(w,s.TEXTURE_WRAP_S,Mt[g.wrapS]),s.texParameteri(w,s.TEXTURE_WRAP_T,Mt[g.wrapT]),(w===s.TEXTURE_3D||w===s.TEXTURE_2D_ARRAY)&&s.texParameteri(w,s.TEXTURE_WRAP_R,Mt[g.wrapR]),s.texParameteri(w,s.TEXTURE_MAG_FILTER,Wt[g.magFilter]),s.texParameteri(w,s.TEXTURE_MIN_FILTER,Wt[g.minFilter]),g.compareFunction&&(s.texParameteri(w,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(w,s.TEXTURE_COMPARE_FUNC,le[g.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(g.magFilter===Ue||g.minFilter!==_s&&g.minFilter!==pi||g.type===wn&&t.has("OES_texture_float_linear")===!1)return;if(g.anisotropy>1||n.get(g).__currentAnisotropy){const k=t.get("EXT_texture_filter_anisotropic");s.texParameterf(w,k.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(g.anisotropy,i.getMaxAnisotropy())),n.get(g).__currentAnisotropy=g.anisotropy}}}function Q(w,g){let k=!1;w.__webglInit===void 0&&(w.__webglInit=!0,g.addEventListener("dispose",A));const z=g.source;let q=p.get(z);q===void 0&&(q={},p.set(z,q));const at=W(g);if(at!==w.__cacheKey){q[at]===void 0&&(q[at]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,k=!0),q[at].usedTimes++;const dt=q[w.__cacheKey];dt!==void 0&&(q[w.__cacheKey].usedTimes--,dt.usedTimes===0&&P(g)),w.__cacheKey=at,w.__webglTexture=q[at].texture}return k}function ct(w,g,k){return Math.floor(Math.floor(w/k)/g)}function rt(w,g,k,z){const at=w.updateRanges;if(at.length===0)e.texSubImage2D(s.TEXTURE_2D,0,0,0,g.width,g.height,k,z,g.data);else{at.sort((Et,ht)=>Et.start-ht.start);let dt=0;for(let Et=1;Et<at.length;Et++){const ht=at[dt],lt=at[Et],Tt=ht.start+ht.count,nt=ct(lt.start,g.width,4),J=ct(ht.start,g.width,4);lt.start<=Tt+1&&nt===J&&ct(lt.start+lt.count-1,g.width,4)===nt?ht.count=Math.max(ht.count,lt.start+lt.count-ht.start):(++dt,at[dt]=lt)}at.length=dt+1;const Y=e.getParameter(s.UNPACK_ROW_LENGTH),K=e.getParameter(s.UNPACK_SKIP_PIXELS),ot=e.getParameter(s.UNPACK_SKIP_ROWS);e.pixelStorei(s.UNPACK_ROW_LENGTH,g.width);for(let Et=0,ht=at.length;Et<ht;Et++){const lt=at[Et],Tt=Math.floor(lt.start/4),nt=Math.ceil(lt.count/4),J=Tt%g.width,R=Math.floor(Tt/g.width),tt=nt,H=1;e.pixelStorei(s.UNPACK_SKIP_PIXELS,J),e.pixelStorei(s.UNPACK_SKIP_ROWS,R),e.texSubImage2D(s.TEXTURE_2D,0,J,R,tt,H,k,z,g.data)}w.clearUpdateRanges(),e.pixelStorei(s.UNPACK_ROW_LENGTH,Y),e.pixelStorei(s.UNPACK_SKIP_PIXELS,K),e.pixelStorei(s.UNPACK_SKIP_ROWS,ot)}}function Pt(w,g,k){let z=s.TEXTURE_2D;(g.isDataArrayTexture||g.isCompressedArrayTexture)&&(z=s.TEXTURE_2D_ARRAY),g.isData3DTexture&&(z=s.TEXTURE_3D);const q=Q(w,g),at=g.source;e.bindTexture(z,w.__webglTexture,s.TEXTURE0+k);const dt=n.get(at);if(at.version!==dt.__version||q===!0){if(e.activeTexture(s.TEXTURE0+k),(typeof ImageBitmap<"u"&&g.image instanceof ImageBitmap)===!1){const H=qt.getPrimaries(qt.workingColorSpace),et=g.colorSpace===Qn?null:qt.getPrimaries(g.colorSpace),it=g.colorSpace===Qn||H===et?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,g.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,g.premultiplyAlpha),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,it)}e.pixelStorei(s.UNPACK_ALIGNMENT,g.unpackAlignment);let K=m(g.image,!1,i.maxTextureSize);K=Fe(g,K);const ot=r.convert(g.format,g.colorSpace),Et=r.convert(g.type);let ht=S(g.internalFormat,ot,Et,g.normalized,g.colorSpace,g.isVideoTexture);Yt(z,g);let lt;const Tt=g.mipmaps,nt=g.isVideoTexture!==!0,J=dt.__version===void 0||q===!0,R=at.dataReady,tt=y(g,K);if(g.isDepthTexture)ht=E(g.format===mi,g.type),J&&(nt?e.texStorage2D(s.TEXTURE_2D,1,ht,K.width,K.height):e.texImage2D(s.TEXTURE_2D,0,ht,K.width,K.height,0,ot,Et,null));else if(g.isDataTexture)if(Tt.length>0){nt&&J&&e.texStorage2D(s.TEXTURE_2D,tt,ht,Tt[0].width,Tt[0].height);for(let H=0,et=Tt.length;H<et;H++)lt=Tt[H],nt?R&&e.texSubImage2D(s.TEXTURE_2D,H,0,0,lt.width,lt.height,ot,Et,lt.data):e.texImage2D(s.TEXTURE_2D,H,ht,lt.width,lt.height,0,ot,Et,lt.data);g.generateMipmaps=!1}else nt?(J&&e.texStorage2D(s.TEXTURE_2D,tt,ht,K.width,K.height),R&&rt(g,K,ot,Et)):e.texImage2D(s.TEXTURE_2D,0,ht,K.width,K.height,0,ot,Et,K.data);else if(g.isCompressedTexture)if(g.isCompressedArrayTexture){nt&&J&&e.texStorage3D(s.TEXTURE_2D_ARRAY,tt,ht,Tt[0].width,Tt[0].height,K.depth);for(let H=0,et=Tt.length;H<et;H++)if(lt=Tt[H],g.format!==_n)if(ot!==null)if(nt){if(R)if(g.layerUpdates.size>0){const it=il(lt.width,lt.height,g.format,g.type);for(const Z of g.layerUpdates){const mt=lt.data.subarray(Z*it/lt.data.BYTES_PER_ELEMENT,(Z+1)*it/lt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,H,0,0,Z,lt.width,lt.height,1,ot,mt)}g.clearLayerUpdates()}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,H,0,0,0,lt.width,lt.height,K.depth,ot,lt.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,H,ht,lt.width,lt.height,K.depth,0,lt.data,0,0);else It("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else nt?R&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,H,0,0,0,lt.width,lt.height,K.depth,ot,Et,lt.data):e.texImage3D(s.TEXTURE_2D_ARRAY,H,ht,lt.width,lt.height,K.depth,0,ot,Et,lt.data)}else{nt&&J&&e.texStorage2D(s.TEXTURE_2D,tt,ht,Tt[0].width,Tt[0].height);for(let H=0,et=Tt.length;H<et;H++)lt=Tt[H],g.format!==_n?ot!==null?nt?R&&e.compressedTexSubImage2D(s.TEXTURE_2D,H,0,0,lt.width,lt.height,ot,lt.data):e.compressedTexImage2D(s.TEXTURE_2D,H,ht,lt.width,lt.height,0,lt.data):It("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):nt?R&&e.texSubImage2D(s.TEXTURE_2D,H,0,0,lt.width,lt.height,ot,Et,lt.data):e.texImage2D(s.TEXTURE_2D,H,ht,lt.width,lt.height,0,ot,Et,lt.data)}else if(g.isDataArrayTexture)if(nt){if(J&&e.texStorage3D(s.TEXTURE_2D_ARRAY,tt,ht,K.width,K.height,K.depth),R)if(g.layerUpdates.size>0){const H=il(K.width,K.height,g.format,g.type);for(const et of g.layerUpdates){const it=K.data.subarray(et*H/K.data.BYTES_PER_ELEMENT,(et+1)*H/K.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,et,K.width,K.height,1,ot,Et,it)}g.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,K.width,K.height,K.depth,ot,Et,K.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,ht,K.width,K.height,K.depth,0,ot,Et,K.data);else if(g.isData3DTexture)nt?(J&&e.texStorage3D(s.TEXTURE_3D,tt,ht,K.width,K.height,K.depth),R&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,K.width,K.height,K.depth,ot,Et,K.data)):e.texImage3D(s.TEXTURE_3D,0,ht,K.width,K.height,K.depth,0,ot,Et,K.data);else if(g.isFramebufferTexture){if(J)if(nt)e.texStorage2D(s.TEXTURE_2D,tt,ht,K.width,K.height);else{let H=K.width,et=K.height;for(let it=0;it<tt;it++)e.texImage2D(s.TEXTURE_2D,it,ht,H,et,0,ot,Et,null),H>>=1,et>>=1}}else if(g.isHTMLTexture){if("texElementImage2D"in s){const H=s.canvas;if(H.hasAttribute("layoutsubtree")||H.setAttribute("layoutsubtree","true"),K.parentNode!==H){H.appendChild(K),f.add(g),H.onpaint=et=>{const it=et.changedElements;for(const Z of f)it.includes(Z.image)&&(Z.needsUpdate=!0)},H.requestPaint();return}if(s.texElementImage2D.length===3)s.texElementImage2D(s.TEXTURE_2D,s.RGBA8,K);else{const it=s.RGBA,Z=s.RGBA,mt=s.UNSIGNED_BYTE;s.texElementImage2D(s.TEXTURE_2D,0,it,Z,mt,K)}s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(Tt.length>0){if(nt&&J){const H=Jt(Tt[0]);e.texStorage2D(s.TEXTURE_2D,tt,ht,H.width,H.height)}for(let H=0,et=Tt.length;H<et;H++)lt=Tt[H],nt?R&&e.texSubImage2D(s.TEXTURE_2D,H,0,0,ot,Et,lt):e.texImage2D(s.TEXTURE_2D,H,ht,ot,Et,lt);g.generateMipmaps=!1}else if(nt){if(J){const H=Jt(K);e.texStorage2D(s.TEXTURE_2D,tt,ht,H.width,H.height)}R&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,ot,Et,K)}else e.texImage2D(s.TEXTURE_2D,0,ht,ot,Et,K);u(g)&&b(z),dt.__version=at.version,g.onUpdate&&g.onUpdate(g)}w.__version=g.version}function Dt(w,g,k){if(g.image.length!==6)return;const z=Q(w,g),q=g.source;e.bindTexture(s.TEXTURE_CUBE_MAP,w.__webglTexture,s.TEXTURE0+k);const at=n.get(q);if(q.version!==at.__version||z===!0){e.activeTexture(s.TEXTURE0+k);const dt=qt.getPrimaries(qt.workingColorSpace),Y=g.colorSpace===Qn?null:qt.getPrimaries(g.colorSpace),K=g.colorSpace===Qn||dt===Y?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,g.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,g.premultiplyAlpha),e.pixelStorei(s.UNPACK_ALIGNMENT,g.unpackAlignment),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,K);const ot=g.isCompressedTexture||g.image[0].isCompressedTexture,Et=g.image[0]&&g.image[0].isDataTexture,ht=[];for(let Z=0;Z<6;Z++)!ot&&!Et?ht[Z]=m(g.image[Z],!0,i.maxCubemapSize):ht[Z]=Et?g.image[Z].image:g.image[Z],ht[Z]=Fe(g,ht[Z]);const lt=ht[0],Tt=r.convert(g.format,g.colorSpace),nt=r.convert(g.type),J=S(g.internalFormat,Tt,nt,g.normalized,g.colorSpace),R=g.isVideoTexture!==!0,tt=at.__version===void 0||z===!0,H=q.dataReady;let et=y(g,lt);Yt(s.TEXTURE_CUBE_MAP,g);let it;if(ot){R&&tt&&e.texStorage2D(s.TEXTURE_CUBE_MAP,et,J,lt.width,lt.height);for(let Z=0;Z<6;Z++){it=ht[Z].mipmaps;for(let mt=0;mt<it.length;mt++){const ft=it[mt];g.format!==_n?Tt!==null?R?H&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,mt,0,0,ft.width,ft.height,Tt,ft.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,mt,J,ft.width,ft.height,0,ft.data):It("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):R?H&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,mt,0,0,ft.width,ft.height,Tt,nt,ft.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,mt,J,ft.width,ft.height,0,Tt,nt,ft.data)}}}else{if(it=g.mipmaps,R&&tt){it.length>0&&et++;const Z=Jt(ht[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,et,J,Z.width,Z.height)}for(let Z=0;Z<6;Z++)if(Et){R?H&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,0,0,ht[Z].width,ht[Z].height,Tt,nt,ht[Z].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,J,ht[Z].width,ht[Z].height,0,Tt,nt,ht[Z].data);for(let mt=0;mt<it.length;mt++){const Gt=it[mt].image[Z].image;R?H&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,mt+1,0,0,Gt.width,Gt.height,Tt,nt,Gt.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,mt+1,J,Gt.width,Gt.height,0,Tt,nt,Gt.data)}}else{R?H&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,0,0,Tt,nt,ht[Z]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,J,Tt,nt,ht[Z]);for(let mt=0;mt<it.length;mt++){const ft=it[mt];R?H&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,mt+1,0,0,Tt,nt,ft.image[Z]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,mt+1,J,Tt,nt,ft.image[Z])}}}u(g)&&b(s.TEXTURE_CUBE_MAP),at.__version=q.version,g.onUpdate&&g.onUpdate(g)}w.__version=g.version}function Ct(w,g,k,z,q,at){const dt=r.convert(k.format,k.colorSpace),Y=r.convert(k.type),K=S(k.internalFormat,dt,Y,k.normalized,k.colorSpace),ot=n.get(g),Et=n.get(k);if(Et.__renderTarget=g,!ot.__hasExternalTextures){const ht=Math.max(1,g.width>>at),lt=Math.max(1,g.height>>at);q===s.TEXTURE_3D||q===s.TEXTURE_2D_ARRAY?e.texImage3D(q,at,K,ht,lt,g.depth,0,dt,Y,null):e.texImage2D(q,at,K,ht,lt,0,dt,Y,null)}e.bindFramebuffer(s.FRAMEBUFFER,w),me(g)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,z,q,Et.__webglTexture,0,de(g)):(q===s.TEXTURE_2D||q>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&q<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,z,q,Et.__webglTexture,at),e.bindFramebuffer(s.FRAMEBUFFER,null)}function ue(w,g,k){if(s.bindRenderbuffer(s.RENDERBUFFER,w),g.depthBuffer){const z=g.depthTexture,q=z&&z.isDepthTexture?z.type:null,at=E(g.stencilBuffer,q),dt=g.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;me(g)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,de(g),at,g.width,g.height):k?s.renderbufferStorageMultisample(s.RENDERBUFFER,de(g),at,g.width,g.height):s.renderbufferStorage(s.RENDERBUFFER,at,g.width,g.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,dt,s.RENDERBUFFER,w)}else{const z=g.textures;for(let q=0;q<z.length;q++){const at=z[q],dt=r.convert(at.format,at.colorSpace),Y=r.convert(at.type),K=S(at.internalFormat,dt,Y,at.normalized,at.colorSpace);me(g)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,de(g),K,g.width,g.height):k?s.renderbufferStorageMultisample(s.RENDERBUFFER,de(g),K,g.width,g.height):s.renderbufferStorage(s.RENDERBUFFER,K,g.width,g.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Nt(w,g,k){const z=g.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(s.FRAMEBUFFER,w),!(g.depthTexture&&g.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const q=n.get(g.depthTexture);if(q.__renderTarget=g,(!q.__webglTexture||g.depthTexture.image.width!==g.width||g.depthTexture.image.height!==g.height)&&(g.depthTexture.image.width=g.width,g.depthTexture.image.height=g.height,g.depthTexture.needsUpdate=!0),z){if(q.__webglInit===void 0&&(q.__webglInit=!0,g.depthTexture.addEventListener("dispose",A)),q.__webglTexture===void 0){q.__webglTexture=s.createTexture(),e.bindTexture(s.TEXTURE_CUBE_MAP,q.__webglTexture),Yt(s.TEXTURE_CUBE_MAP,g.depthTexture);const ot=r.convert(g.depthTexture.format),Et=r.convert(g.depthTexture.type);let ht;g.depthTexture.format===Gn?ht=s.DEPTH_COMPONENT24:g.depthTexture.format===mi&&(ht=s.DEPTH24_STENCIL8);for(let lt=0;lt<6;lt++)s.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0,ht,g.width,g.height,0,ot,Et,null)}}else j(g.depthTexture,0);const at=q.__webglTexture,dt=de(g),Y=z?s.TEXTURE_CUBE_MAP_POSITIVE_X+k:s.TEXTURE_2D,K=g.depthTexture.format===mi?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(g.depthTexture.format===Gn)me(g)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,K,Y,at,0,dt):s.framebufferTexture2D(s.FRAMEBUFFER,K,Y,at,0);else if(g.depthTexture.format===mi)me(g)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,K,Y,at,0,dt):s.framebufferTexture2D(s.FRAMEBUFFER,K,Y,at,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Zt(w){const g=n.get(w),k=w.isWebGLCubeRenderTarget===!0;if(g.__boundDepthTexture!==w.depthTexture){const z=w.depthTexture;if(g.__depthDisposeCallback&&g.__depthDisposeCallback(),z){const q=()=>{delete g.__boundDepthTexture,delete g.__depthDisposeCallback,z.removeEventListener("dispose",q)};z.addEventListener("dispose",q),g.__depthDisposeCallback=q}g.__boundDepthTexture=z}if(w.depthTexture&&!g.__autoAllocateDepthBuffer)if(k)for(let z=0;z<6;z++)Nt(g.__webglFramebuffer[z],w,z);else{const z=w.texture.mipmaps;z&&z.length>0?Nt(g.__webglFramebuffer[0],w,0):Nt(g.__webglFramebuffer,w,0)}else if(k){g.__webglDepthbuffer=[];for(let z=0;z<6;z++)if(e.bindFramebuffer(s.FRAMEBUFFER,g.__webglFramebuffer[z]),g.__webglDepthbuffer[z]===void 0)g.__webglDepthbuffer[z]=s.createRenderbuffer(),ue(g.__webglDepthbuffer[z],w,!1);else{const q=w.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,at=g.__webglDepthbuffer[z];s.bindRenderbuffer(s.RENDERBUFFER,at),s.framebufferRenderbuffer(s.FRAMEBUFFER,q,s.RENDERBUFFER,at)}}else{const z=w.texture.mipmaps;if(z&&z.length>0?e.bindFramebuffer(s.FRAMEBUFFER,g.__webglFramebuffer[0]):e.bindFramebuffer(s.FRAMEBUFFER,g.__webglFramebuffer),g.__webglDepthbuffer===void 0)g.__webglDepthbuffer=s.createRenderbuffer(),ue(g.__webglDepthbuffer,w,!1);else{const q=w.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,at=g.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,at),s.framebufferRenderbuffer(s.FRAMEBUFFER,q,s.RENDERBUFFER,at)}}e.bindFramebuffer(s.FRAMEBUFFER,null)}function Xt(w,g,k){const z=n.get(w);g!==void 0&&Ct(z.__webglFramebuffer,w,w.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),k!==void 0&&Zt(w)}function Vt(w){const g=w.texture,k=n.get(w),z=n.get(g);w.addEventListener("dispose",x);const q=w.textures,at=w.isWebGLCubeRenderTarget===!0,dt=q.length>1;if(dt||(z.__webglTexture===void 0&&(z.__webglTexture=s.createTexture()),z.__version=g.version,a.memory.textures++),at){k.__webglFramebuffer=[];for(let Y=0;Y<6;Y++)if(g.mipmaps&&g.mipmaps.length>0){k.__webglFramebuffer[Y]=[];for(let K=0;K<g.mipmaps.length;K++)k.__webglFramebuffer[Y][K]=s.createFramebuffer()}else k.__webglFramebuffer[Y]=s.createFramebuffer()}else{if(g.mipmaps&&g.mipmaps.length>0){k.__webglFramebuffer=[];for(let Y=0;Y<g.mipmaps.length;Y++)k.__webglFramebuffer[Y]=s.createFramebuffer()}else k.__webglFramebuffer=s.createFramebuffer();if(dt)for(let Y=0,K=q.length;Y<K;Y++){const ot=n.get(q[Y]);ot.__webglTexture===void 0&&(ot.__webglTexture=s.createTexture(),a.memory.textures++)}if(w.samples>0&&me(w)===!1){k.__webglMultisampledFramebuffer=s.createFramebuffer(),k.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let Y=0;Y<q.length;Y++){const K=q[Y];k.__webglColorRenderbuffer[Y]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,k.__webglColorRenderbuffer[Y]);const ot=r.convert(K.format,K.colorSpace),Et=r.convert(K.type),ht=S(K.internalFormat,ot,Et,K.normalized,K.colorSpace,w.isXRRenderTarget===!0),lt=de(w);s.renderbufferStorageMultisample(s.RENDERBUFFER,lt,ht,w.width,w.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Y,s.RENDERBUFFER,k.__webglColorRenderbuffer[Y])}s.bindRenderbuffer(s.RENDERBUFFER,null),w.depthBuffer&&(k.__webglDepthRenderbuffer=s.createRenderbuffer(),ue(k.__webglDepthRenderbuffer,w,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(at){e.bindTexture(s.TEXTURE_CUBE_MAP,z.__webglTexture),Yt(s.TEXTURE_CUBE_MAP,g);for(let Y=0;Y<6;Y++)if(g.mipmaps&&g.mipmaps.length>0)for(let K=0;K<g.mipmaps.length;K++)Ct(k.__webglFramebuffer[Y][K],w,g,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Y,K);else Ct(k.__webglFramebuffer[Y],w,g,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0);u(g)&&b(s.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(dt){for(let Y=0,K=q.length;Y<K;Y++){const ot=q[Y],Et=n.get(ot);let ht=s.TEXTURE_2D;(w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(ht=w.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(ht,Et.__webglTexture),Yt(ht,ot),Ct(k.__webglFramebuffer,w,ot,s.COLOR_ATTACHMENT0+Y,ht,0),u(ot)&&b(ht)}e.unbindTexture()}else{let Y=s.TEXTURE_2D;if((w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(Y=w.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(Y,z.__webglTexture),Yt(Y,g),g.mipmaps&&g.mipmaps.length>0)for(let K=0;K<g.mipmaps.length;K++)Ct(k.__webglFramebuffer[K],w,g,s.COLOR_ATTACHMENT0,Y,K);else Ct(k.__webglFramebuffer,w,g,s.COLOR_ATTACHMENT0,Y,0);u(g)&&b(Y),e.unbindTexture()}w.depthBuffer&&Zt(w)}function pe(w){const g=w.textures;for(let k=0,z=g.length;k<z;k++){const q=g[k];if(u(q)){const at=C(w),dt=n.get(q).__webglTexture;e.bindTexture(at,dt),b(at),e.unbindTexture()}}}const ve=[],he=[];function we(w){if(w.samples>0){if(me(w)===!1){const g=w.textures,k=w.width,z=w.height;let q=s.COLOR_BUFFER_BIT;const at=w.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,dt=n.get(w),Y=g.length>1;if(Y)for(let ot=0;ot<g.length;ot++)e.bindFramebuffer(s.FRAMEBUFFER,dt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ot,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,dt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+ot,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,dt.__webglMultisampledFramebuffer);const K=w.texture.mipmaps;K&&K.length>0?e.bindFramebuffer(s.DRAW_FRAMEBUFFER,dt.__webglFramebuffer[0]):e.bindFramebuffer(s.DRAW_FRAMEBUFFER,dt.__webglFramebuffer);for(let ot=0;ot<g.length;ot++){if(w.resolveDepthBuffer&&(w.depthBuffer&&(q|=s.DEPTH_BUFFER_BIT),w.stencilBuffer&&w.resolveStencilBuffer&&(q|=s.STENCIL_BUFFER_BIT)),Y){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,dt.__webglColorRenderbuffer[ot]);const Et=n.get(g[ot]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,Et,0)}s.blitFramebuffer(0,0,k,z,0,0,k,z,q,s.NEAREST),c===!0&&(ve.length=0,he.length=0,ve.push(s.COLOR_ATTACHMENT0+ot),w.depthBuffer&&w.resolveDepthBuffer===!1&&(ve.push(at),he.push(at),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,he)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,ve))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),Y)for(let ot=0;ot<g.length;ot++){e.bindFramebuffer(s.FRAMEBUFFER,dt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ot,s.RENDERBUFFER,dt.__webglColorRenderbuffer[ot]);const Et=n.get(g[ot]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,dt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+ot,s.TEXTURE_2D,Et,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,dt.__webglMultisampledFramebuffer)}else if(w.depthBuffer&&w.resolveDepthBuffer===!1&&c){const g=w.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[g])}}}function de(w){return Math.min(i.maxSamples,w.samples)}function me(w){const g=n.get(w);return w.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&g.__useRenderToTexture!==!1}function D(w){const g=a.render.frame;d.get(w)!==g&&(d.set(w,g),w.update())}function Fe(w,g){const k=w.colorSpace,z=w.format,q=w.type;return w.isCompressedTexture===!0||w.isVideoTexture===!0||k!==er&&k!==Qn&&(qt.getTransfer(k)===ee?(z!==_n||q!==en)&&It("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):jt("WebGLTextures: Unsupported texture color space:",k)),g}function Jt(w){return typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement?(l.width=w.naturalWidth||w.width,l.height=w.naturalHeight||w.height):typeof VideoFrame<"u"&&w instanceof VideoFrame?(l.width=w.displayWidth,l.height=w.displayHeight):(l.width=w.width,l.height=w.height),l}this.allocateTextureUnit=$,this.resetTextureUnits=V,this.getTextureUnits=X,this.setTextureUnits=F,this.setTexture2D=j,this.setTexture2DArray=st,this.setTexture3D=ut,this.setTextureCube=xt,this.rebindTextures=Xt,this.setupRenderTarget=Vt,this.updateRenderTargetMipmap=pe,this.updateMultisampleRenderTarget=we,this.setupDepthRenderbuffer=Zt,this.setupFrameBufferTexture=Ct,this.useMultisampledRTT=me,this.isReversedDepthBuffer=function(){return e.buffers.depth.getReversed()}}function Xm(s,t){function e(n,i=Qn){let r;const a=qt.getTransfer(i);if(n===en)return s.UNSIGNED_BYTE;if(n===Ka)return s.UNSIGNED_SHORT_4_4_4_4;if(n===Za)return s.UNSIGNED_SHORT_5_5_5_1;if(n===Zl)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===Jl)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===Yl)return s.BYTE;if(n===Kl)return s.SHORT;if(n===hs)return s.UNSIGNED_SHORT;if(n===Ya)return s.INT;if(n===Pn)return s.UNSIGNED_INT;if(n===wn)return s.FLOAT;if(n===Hn)return s.HALF_FLOAT;if(n===Ql)return s.ALPHA;if(n===jl)return s.RGB;if(n===_n)return s.RGBA;if(n===Gn)return s.DEPTH_COMPONENT;if(n===mi)return s.DEPTH_STENCIL;if(n===tc)return s.RED;if(n===Ja)return s.RED_INTEGER;if(n===_i)return s.RG;if(n===Qa)return s.RG_INTEGER;if(n===ja)return s.RGBA_INTEGER;if(n===Ys||n===Ks||n===Zs||n===Js)if(a===ee)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ys)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ks)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Zs)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Js)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ys)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ks)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Zs)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Js)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ca||n===ha||n===da||n===fa)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===ca)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ha)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===da)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===fa)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ua||n===pa||n===ma||n===ga||n===_a||n===js||n===xa)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===ua||n===pa)return a===ee?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===ma)return a===ee?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===ga)return r.COMPRESSED_R11_EAC;if(n===_a)return r.COMPRESSED_SIGNED_R11_EAC;if(n===js)return r.COMPRESSED_RG11_EAC;if(n===xa)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===va||n===Ma||n===Sa||n===ba||n===ya||n===Ta||n===wa||n===Ea||n===Aa||n===Ra||n===Ca||n===Pa||n===La||n===Ia)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===va)return a===ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ma)return a===ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Sa)return a===ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ba)return a===ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ya)return a===ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ta)return a===ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===wa)return a===ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ea)return a===ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Aa)return a===ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ra)return a===ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ca)return a===ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Pa)return a===ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===La)return a===ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ia)return a===ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Da||n===Ua||n===Na)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Da)return a===ee?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ua)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Na)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===ka||n===Fa||n===tr||n===Oa)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===ka)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Fa)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===tr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Oa)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ds?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:e}}const qm=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,$m=`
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

}`;class Ym{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const n=new hc(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new Ln({vertexShader:qm,fragmentShader:$m,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new pt(new Ye(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Km extends xi{constructor(t,e){super();const n=this;let i=null,r=1,a=null,o="local-floor",c=1,l=null,d=null,f=null,h=null,p=null,_=null;const v=typeof XRWebGLBinding<"u",m=new Ym,u={},b=e.getContextAttributes();let C=null,S=null;const E=[],y=[],A=new Ft;let x=null;const T=new tn;T.viewport=new _e;const P=new tn;P.viewport=new _e;const I=[T,P],N=new sd;let V=null,X=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Q){let ct=E[Q];return ct===void 0&&(ct=new Tr,E[Q]=ct),ct.getTargetRaySpace()},this.getControllerGrip=function(Q){let ct=E[Q];return ct===void 0&&(ct=new Tr,E[Q]=ct),ct.getGripSpace()},this.getHand=function(Q){let ct=E[Q];return ct===void 0&&(ct=new Tr,E[Q]=ct),ct.getHandSpace()};function F(Q){const ct=y.indexOf(Q.inputSource);if(ct===-1)return;const rt=E[ct];rt!==void 0&&(rt.update(Q.inputSource,Q.frame,l||a),rt.dispatchEvent({type:Q.type,data:Q.inputSource}))}function $(){i.removeEventListener("select",F),i.removeEventListener("selectstart",F),i.removeEventListener("selectend",F),i.removeEventListener("squeeze",F),i.removeEventListener("squeezestart",F),i.removeEventListener("squeezeend",F),i.removeEventListener("end",$),i.removeEventListener("inputsourceschange",W);for(let Q=0;Q<E.length;Q++){const ct=y[Q];ct!==null&&(y[Q]=null,E[Q].disconnect(ct))}V=null,X=null,m.reset();for(const Q in u)delete u[Q];t.setRenderTarget(C),p=null,h=null,f=null,i=null,S=null,Yt.stop(),n.isPresenting=!1,t.setPixelRatio(x),t.setSize(A.width,A.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Q){r=Q,n.isPresenting===!0&&It("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Q){o=Q,n.isPresenting===!0&&It("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(Q){l=Q},this.getBaseLayer=function(){return h!==null?h:p},this.getBinding=function(){return f===null&&v&&(f=new XRWebGLBinding(i,e)),f},this.getFrame=function(){return _},this.getSession=function(){return i},this.setSession=async function(Q){if(i=Q,i!==null){if(C=t.getRenderTarget(),i.addEventListener("select",F),i.addEventListener("selectstart",F),i.addEventListener("selectend",F),i.addEventListener("squeeze",F),i.addEventListener("squeezestart",F),i.addEventListener("squeezeend",F),i.addEventListener("end",$),i.addEventListener("inputsourceschange",W),b.xrCompatible!==!0&&await e.makeXRCompatible(),x=t.getPixelRatio(),t.getSize(A),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let rt=null,Pt=null,Dt=null;b.depth&&(Dt=b.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,rt=b.stencil?mi:Gn,Pt=b.stencil?ds:Pn);const Ct={colorFormat:e.RGBA8,depthFormat:Dt,scaleFactor:r};f=this.getBinding(),h=f.createProjectionLayer(Ct),i.updateRenderState({layers:[h]}),t.setPixelRatio(1),t.setSize(h.textureWidth,h.textureHeight,!1),S=new Rn(h.textureWidth,h.textureHeight,{format:_n,type:en,depthTexture:new Wi(h.textureWidth,h.textureHeight,Pt,void 0,void 0,void 0,void 0,void 0,void 0,rt),stencilBuffer:b.stencil,colorSpace:t.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1})}else{const rt={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(i,e,rt),i.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),S=new Rn(p.framebufferWidth,p.framebufferHeight,{format:_n,type:en,colorSpace:t.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await i.requestReferenceSpace(o),Yt.setContext(i),Yt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function W(Q){for(let ct=0;ct<Q.removed.length;ct++){const rt=Q.removed[ct],Pt=y.indexOf(rt);Pt>=0&&(y[Pt]=null,E[Pt].disconnect(rt))}for(let ct=0;ct<Q.added.length;ct++){const rt=Q.added[ct];let Pt=y.indexOf(rt);if(Pt===-1){for(let Ct=0;Ct<E.length;Ct++)if(Ct>=y.length){y.push(rt),Pt=Ct;break}else if(y[Ct]===null){y[Ct]=rt,Pt=Ct;break}if(Pt===-1)break}const Dt=E[Pt];Dt&&Dt.connect(rt)}}const j=new L,st=new L;function ut(Q,ct,rt){j.setFromMatrixPosition(ct.matrixWorld),st.setFromMatrixPosition(rt.matrixWorld);const Pt=j.distanceTo(st),Dt=ct.projectionMatrix.elements,Ct=rt.projectionMatrix.elements,ue=Dt[14]/(Dt[10]-1),Nt=Dt[14]/(Dt[10]+1),Zt=(Dt[9]+1)/Dt[5],Xt=(Dt[9]-1)/Dt[5],Vt=(Dt[8]-1)/Dt[0],pe=(Ct[8]+1)/Ct[0],ve=ue*Vt,he=ue*pe,we=Pt/(-Vt+pe),de=we*-Vt;if(ct.matrixWorld.decompose(Q.position,Q.quaternion,Q.scale),Q.translateX(de),Q.translateZ(we),Q.matrixWorld.compose(Q.position,Q.quaternion,Q.scale),Q.matrixWorldInverse.copy(Q.matrixWorld).invert(),Dt[10]===-1)Q.projectionMatrix.copy(ct.projectionMatrix),Q.projectionMatrixInverse.copy(ct.projectionMatrixInverse);else{const me=ue+we,D=Nt+we,Fe=ve-de,Jt=he+(Pt-de),w=Zt*Nt/D*me,g=Xt*Nt/D*me;Q.projectionMatrix.makePerspective(Fe,Jt,w,g,me,D),Q.projectionMatrixInverse.copy(Q.projectionMatrix).invert()}}function xt(Q,ct){ct===null?Q.matrixWorld.copy(Q.matrix):Q.matrixWorld.multiplyMatrices(ct.matrixWorld,Q.matrix),Q.matrixWorldInverse.copy(Q.matrixWorld).invert()}this.updateCamera=function(Q){if(i===null)return;let ct=Q.near,rt=Q.far;m.texture!==null&&(m.depthNear>0&&(ct=m.depthNear),m.depthFar>0&&(rt=m.depthFar)),N.near=P.near=T.near=ct,N.far=P.far=T.far=rt,(V!==N.near||X!==N.far)&&(i.updateRenderState({depthNear:N.near,depthFar:N.far}),V=N.near,X=N.far),N.layers.mask=Q.layers.mask|6,T.layers.mask=N.layers.mask&-5,P.layers.mask=N.layers.mask&-3;const Pt=Q.parent,Dt=N.cameras;xt(N,Pt);for(let Ct=0;Ct<Dt.length;Ct++)xt(Dt[Ct],Pt);Dt.length===2?ut(N,T,P):N.projectionMatrix.copy(T.projectionMatrix),Mt(Q,N,Pt)};function Mt(Q,ct,rt){rt===null?Q.matrix.copy(ct.matrixWorld):(Q.matrix.copy(rt.matrixWorld),Q.matrix.invert(),Q.matrix.multiply(ct.matrixWorld)),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.updateMatrixWorld(!0),Q.projectionMatrix.copy(ct.projectionMatrix),Q.projectionMatrixInverse.copy(ct.projectionMatrixInverse),Q.isPerspectiveCamera&&(Q.fov=Ba*2*Math.atan(1/Q.projectionMatrix.elements[5]),Q.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(!(h===null&&p===null))return c},this.setFoveation=function(Q){c=Q,h!==null&&(h.fixedFoveation=Q),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=Q)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(N)},this.getCameraTexture=function(Q){return u[Q]};let Wt=null;function le(Q,ct){if(d=ct.getViewerPose(l||a),_=ct,d!==null){const rt=d.views;p!==null&&(t.setRenderTargetFramebuffer(S,p.framebuffer),t.setRenderTarget(S));let Pt=!1;rt.length!==N.cameras.length&&(N.cameras.length=0,Pt=!0);for(let Nt=0;Nt<rt.length;Nt++){const Zt=rt[Nt];let Xt=null;if(p!==null)Xt=p.getViewport(Zt);else{const pe=f.getViewSubImage(h,Zt);Xt=pe.viewport,Nt===0&&(t.setRenderTargetTextures(S,pe.colorTexture,pe.depthStencilTexture),t.setRenderTarget(S))}let Vt=I[Nt];Vt===void 0&&(Vt=new tn,Vt.layers.enable(Nt),Vt.viewport=new _e,I[Nt]=Vt),Vt.matrix.fromArray(Zt.transform.matrix),Vt.matrix.decompose(Vt.position,Vt.quaternion,Vt.scale),Vt.projectionMatrix.fromArray(Zt.projectionMatrix),Vt.projectionMatrixInverse.copy(Vt.projectionMatrix).invert(),Vt.viewport.set(Xt.x,Xt.y,Xt.width,Xt.height),Nt===0&&(N.matrix.copy(Vt.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),Pt===!0&&N.cameras.push(Vt)}const Dt=i.enabledFeatures;if(Dt&&Dt.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&v){f=n.getBinding();const Nt=f.getDepthInformation(rt[0]);Nt&&Nt.isValid&&Nt.texture&&m.init(Nt,i.renderState)}if(Dt&&Dt.includes("camera-access")&&v){t.state.unbindTexture(),f=n.getBinding();for(let Nt=0;Nt<rt.length;Nt++){const Zt=rt[Nt].camera;if(Zt){let Xt=u[Zt];Xt||(Xt=new hc,u[Zt]=Xt);const Vt=f.getCameraImage(Zt);Xt.sourceTexture=Vt}}}}for(let rt=0;rt<E.length;rt++){const Pt=y[rt],Dt=E[rt];Pt!==null&&Dt!==void 0&&Dt.update(Pt,ct,l||a)}Wt&&Wt(Q,ct),ct.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ct}),_=null}const Yt=new pc;Yt.setAnimationLoop(le),this.setAnimationLoop=function(Q){Wt=Q},this.dispose=function(){}}}const Zm=new xe,Sc=new Ut;Sc.set(-1,0,0,0,1,0,0,0,1);function Jm(s,t){function e(m,u){m.matrixAutoUpdate===!0&&m.updateMatrix(),u.value.copy(m.matrix)}function n(m,u){u.color.getRGB(m.fogColor.value,dc(s)),u.isFog?(m.fogNear.value=u.near,m.fogFar.value=u.far):u.isFogExp2&&(m.fogDensity.value=u.density)}function i(m,u,b,C,S){u.isNodeMaterial?u.uniformsNeedUpdate=!1:u.isMeshBasicMaterial?r(m,u):u.isMeshLambertMaterial?(r(m,u),u.envMap&&(m.envMapIntensity.value=u.envMapIntensity)):u.isMeshToonMaterial?(r(m,u),f(m,u)):u.isMeshPhongMaterial?(r(m,u),d(m,u),u.envMap&&(m.envMapIntensity.value=u.envMapIntensity)):u.isMeshStandardMaterial?(r(m,u),h(m,u),u.isMeshPhysicalMaterial&&p(m,u,S)):u.isMeshMatcapMaterial?(r(m,u),_(m,u)):u.isMeshDepthMaterial?r(m,u):u.isMeshDistanceMaterial?(r(m,u),v(m,u)):u.isMeshNormalMaterial?r(m,u):u.isLineBasicMaterial?(a(m,u),u.isLineDashedMaterial&&o(m,u)):u.isPointsMaterial?c(m,u,b,C):u.isSpriteMaterial?l(m,u):u.isShadowMaterial?(m.color.value.copy(u.color),m.opacity.value=u.opacity):u.isShaderMaterial&&(u.uniformsNeedUpdate=!1)}function r(m,u){m.opacity.value=u.opacity,u.color&&m.diffuse.value.copy(u.color),u.emissive&&m.emissive.value.copy(u.emissive).multiplyScalar(u.emissiveIntensity),u.map&&(m.map.value=u.map,e(u.map,m.mapTransform)),u.alphaMap&&(m.alphaMap.value=u.alphaMap,e(u.alphaMap,m.alphaMapTransform)),u.bumpMap&&(m.bumpMap.value=u.bumpMap,e(u.bumpMap,m.bumpMapTransform),m.bumpScale.value=u.bumpScale,u.side===Ze&&(m.bumpScale.value*=-1)),u.normalMap&&(m.normalMap.value=u.normalMap,e(u.normalMap,m.normalMapTransform),m.normalScale.value.copy(u.normalScale),u.side===Ze&&m.normalScale.value.negate()),u.displacementMap&&(m.displacementMap.value=u.displacementMap,e(u.displacementMap,m.displacementMapTransform),m.displacementScale.value=u.displacementScale,m.displacementBias.value=u.displacementBias),u.emissiveMap&&(m.emissiveMap.value=u.emissiveMap,e(u.emissiveMap,m.emissiveMapTransform)),u.specularMap&&(m.specularMap.value=u.specularMap,e(u.specularMap,m.specularMapTransform)),u.alphaTest>0&&(m.alphaTest.value=u.alphaTest);const b=t.get(u),C=b.envMap,S=b.envMapRotation;C&&(m.envMap.value=C,m.envMapRotation.value.setFromMatrix4(Zm.makeRotationFromEuler(S)).transpose(),C.isCubeTexture&&C.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Sc),m.reflectivity.value=u.reflectivity,m.ior.value=u.ior,m.refractionRatio.value=u.refractionRatio),u.lightMap&&(m.lightMap.value=u.lightMap,m.lightMapIntensity.value=u.lightMapIntensity,e(u.lightMap,m.lightMapTransform)),u.aoMap&&(m.aoMap.value=u.aoMap,m.aoMapIntensity.value=u.aoMapIntensity,e(u.aoMap,m.aoMapTransform))}function a(m,u){m.diffuse.value.copy(u.color),m.opacity.value=u.opacity,u.map&&(m.map.value=u.map,e(u.map,m.mapTransform))}function o(m,u){m.dashSize.value=u.dashSize,m.totalSize.value=u.dashSize+u.gapSize,m.scale.value=u.scale}function c(m,u,b,C){m.diffuse.value.copy(u.color),m.opacity.value=u.opacity,m.size.value=u.size*b,m.scale.value=C*.5,u.map&&(m.map.value=u.map,e(u.map,m.uvTransform)),u.alphaMap&&(m.alphaMap.value=u.alphaMap,e(u.alphaMap,m.alphaMapTransform)),u.alphaTest>0&&(m.alphaTest.value=u.alphaTest)}function l(m,u){m.diffuse.value.copy(u.color),m.opacity.value=u.opacity,m.rotation.value=u.rotation,u.map&&(m.map.value=u.map,e(u.map,m.mapTransform)),u.alphaMap&&(m.alphaMap.value=u.alphaMap,e(u.alphaMap,m.alphaMapTransform)),u.alphaTest>0&&(m.alphaTest.value=u.alphaTest)}function d(m,u){m.specular.value.copy(u.specular),m.shininess.value=Math.max(u.shininess,1e-4)}function f(m,u){u.gradientMap&&(m.gradientMap.value=u.gradientMap)}function h(m,u){m.metalness.value=u.metalness,u.metalnessMap&&(m.metalnessMap.value=u.metalnessMap,e(u.metalnessMap,m.metalnessMapTransform)),m.roughness.value=u.roughness,u.roughnessMap&&(m.roughnessMap.value=u.roughnessMap,e(u.roughnessMap,m.roughnessMapTransform)),u.envMap&&(m.envMapIntensity.value=u.envMapIntensity)}function p(m,u,b){m.ior.value=u.ior,u.sheen>0&&(m.sheenColor.value.copy(u.sheenColor).multiplyScalar(u.sheen),m.sheenRoughness.value=u.sheenRoughness,u.sheenColorMap&&(m.sheenColorMap.value=u.sheenColorMap,e(u.sheenColorMap,m.sheenColorMapTransform)),u.sheenRoughnessMap&&(m.sheenRoughnessMap.value=u.sheenRoughnessMap,e(u.sheenRoughnessMap,m.sheenRoughnessMapTransform))),u.clearcoat>0&&(m.clearcoat.value=u.clearcoat,m.clearcoatRoughness.value=u.clearcoatRoughness,u.clearcoatMap&&(m.clearcoatMap.value=u.clearcoatMap,e(u.clearcoatMap,m.clearcoatMapTransform)),u.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=u.clearcoatRoughnessMap,e(u.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),u.clearcoatNormalMap&&(m.clearcoatNormalMap.value=u.clearcoatNormalMap,e(u.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(u.clearcoatNormalScale),u.side===Ze&&m.clearcoatNormalScale.value.negate())),u.dispersion>0&&(m.dispersion.value=u.dispersion),u.iridescence>0&&(m.iridescence.value=u.iridescence,m.iridescenceIOR.value=u.iridescenceIOR,m.iridescenceThicknessMinimum.value=u.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=u.iridescenceThicknessRange[1],u.iridescenceMap&&(m.iridescenceMap.value=u.iridescenceMap,e(u.iridescenceMap,m.iridescenceMapTransform)),u.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=u.iridescenceThicknessMap,e(u.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),u.transmission>0&&(m.transmission.value=u.transmission,m.transmissionSamplerMap.value=b.texture,m.transmissionSamplerSize.value.set(b.width,b.height),u.transmissionMap&&(m.transmissionMap.value=u.transmissionMap,e(u.transmissionMap,m.transmissionMapTransform)),m.thickness.value=u.thickness,u.thicknessMap&&(m.thicknessMap.value=u.thicknessMap,e(u.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=u.attenuationDistance,m.attenuationColor.value.copy(u.attenuationColor)),u.anisotropy>0&&(m.anisotropyVector.value.set(u.anisotropy*Math.cos(u.anisotropyRotation),u.anisotropy*Math.sin(u.anisotropyRotation)),u.anisotropyMap&&(m.anisotropyMap.value=u.anisotropyMap,e(u.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=u.specularIntensity,m.specularColor.value.copy(u.specularColor),u.specularColorMap&&(m.specularColorMap.value=u.specularColorMap,e(u.specularColorMap,m.specularColorMapTransform)),u.specularIntensityMap&&(m.specularIntensityMap.value=u.specularIntensityMap,e(u.specularIntensityMap,m.specularIntensityMapTransform))}function _(m,u){u.matcap&&(m.matcap.value=u.matcap)}function v(m,u){const b=t.get(u).light;m.referencePosition.value.setFromMatrixPosition(b.matrixWorld),m.nearDistance.value=b.shadow.camera.near,m.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function Qm(s,t,e,n){let i={},r={},a=[];const o=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function c(S,E){const y=E.program;n.uniformBlockBinding(S,y)}function l(S,E){let y=i[S.id];y===void 0&&(m(S),y=d(S),i[S.id]=y,S.addEventListener("dispose",b));const A=E.program;n.updateUBOMapping(S,A);const x=t.render.frame;r[S.id]!==x&&(h(S),r[S.id]=x)}function d(S){const E=f();S.__bindingPointIndex=E;const y=s.createBuffer(),A=S.__size,x=S.usage;return s.bindBuffer(s.UNIFORM_BUFFER,y),s.bufferData(s.UNIFORM_BUFFER,A,x),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,E,y),y}function f(){for(let S=0;S<o;S++)if(a.indexOf(S)===-1)return a.push(S),S;return jt("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function h(S){const E=i[S.id],y=S.uniforms,A=S.__cache;s.bindBuffer(s.UNIFORM_BUFFER,E);for(let x=0,T=y.length;x<T;x++){const P=y[x];if(Array.isArray(P))for(let I=0,N=P.length;I<N;I++)p(P[I],x,I,A);else p(P,x,0,A)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function p(S,E,y,A){if(v(S,E,y,A)===!0){const x=S.__offset,T=S.value;if(Array.isArray(T)){let P=0;for(let I=0;I<T.length;I++){const N=T[I],V=u(N);_(N,S.__data,P),typeof N!="number"&&typeof N!="boolean"&&!N.isMatrix3&&!ArrayBuffer.isView(N)&&(P+=V.storage/Float32Array.BYTES_PER_ELEMENT)}}else _(T,S.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,x,S.__data)}}function _(S,E,y){typeof S=="number"||typeof S=="boolean"?E[0]=S:S.isMatrix3?(E[0]=S.elements[0],E[1]=S.elements[1],E[2]=S.elements[2],E[3]=0,E[4]=S.elements[3],E[5]=S.elements[4],E[6]=S.elements[5],E[7]=0,E[8]=S.elements[6],E[9]=S.elements[7],E[10]=S.elements[8],E[11]=0):ArrayBuffer.isView(S)?E.set(new S.constructor(S.buffer,S.byteOffset,E.length)):S.toArray(E,y)}function v(S,E,y,A){const x=S.value,T=E+"_"+y;if(A[T]===void 0)return typeof x=="number"||typeof x=="boolean"?A[T]=x:ArrayBuffer.isView(x)?A[T]=x.slice():A[T]=x.clone(),!0;{const P=A[T];if(typeof x=="number"||typeof x=="boolean"){if(P!==x)return A[T]=x,!0}else{if(ArrayBuffer.isView(x))return!0;if(P.equals(x)===!1)return P.copy(x),!0}}return!1}function m(S){const E=S.uniforms;let y=0;const A=16;for(let T=0,P=E.length;T<P;T++){const I=Array.isArray(E[T])?E[T]:[E[T]];for(let N=0,V=I.length;N<V;N++){const X=I[N],F=Array.isArray(X.value)?X.value:[X.value];for(let $=0,W=F.length;$<W;$++){const j=F[$],st=u(j),ut=y%A,xt=ut%st.boundary,Mt=ut+xt;y+=xt,Mt!==0&&A-Mt<st.storage&&(y+=A-Mt),X.__data=new Float32Array(st.storage/Float32Array.BYTES_PER_ELEMENT),X.__offset=y,y+=st.storage}}}const x=y%A;return x>0&&(y+=A-x),S.__size=y,S.__cache={},this}function u(S){const E={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(E.boundary=4,E.storage=4):S.isVector2?(E.boundary=8,E.storage=8):S.isVector3||S.isColor?(E.boundary=16,E.storage=12):S.isVector4?(E.boundary=16,E.storage=16):S.isMatrix3?(E.boundary=48,E.storage=48):S.isMatrix4?(E.boundary=64,E.storage=64):S.isTexture?It("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(S)?(E.boundary=16,E.storage=S.byteLength):It("WebGLRenderer: Unsupported uniform value type.",S),E}function b(S){const E=S.target;E.removeEventListener("dispose",b);const y=a.indexOf(E.__bindingPointIndex);a.splice(y,1),s.deleteBuffer(i[E.id]),delete i[E.id],delete r[E.id]}function C(){for(const S in i)s.deleteBuffer(i[S]);a=[],i={},r={}}return{bind:c,update:l,dispose:C}}const jm=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Mn=null;function t0(){return Mn===null&&(Mn=new Bh(jm,16,16,_i,Hn),Mn.name="DFG_LUT",Mn.minFilter=Ge,Mn.magFilter=Ge,Mn.wrapS=On,Mn.wrapT=On,Mn.generateMipmaps=!1,Mn.needsUpdate=!0),Mn}class e0{constructor(t={}){const{canvas:e=_h(),context:n=null,depth:i=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:h=!1,outputBufferType:p=en}=t;this.isWebGLRenderer=!0;let _;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");_=n.getContextAttributes().alpha}else _=a;const v=p,m=new Set([ja,Qa,Ja]),u=new Set([en,Pn,hs,ds,Ka,Za]),b=new Uint32Array(4),C=new Int32Array(4),S=new L;let E=null,y=null;const A=[],x=[];let T=null;this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=An,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const P=this;let I=!1,N=null,V=null,X=null,F=null;this._outputColorSpace=ge;let $=0,W=0,j=null,st=-1,ut=null;const xt=new _e,Mt=new _e;let Wt=null;const le=new zt(0);let Yt=0,Q=e.width,ct=e.height,rt=1,Pt=null,Dt=null;const Ct=new _e(0,0,Q,ct),ue=new _e(0,0,Q,ct);let Nt=!1;const Zt=new io;let Xt=!1,Vt=!1;const pe=new xe,ve=new L,he=new _e,we={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let de=!1;function me(){return j===null?rt:1}let D=n;function Fe(M,U){return e.getContext(M,U)}try{const M={alpha:!0,depth:i,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:d,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${qa}`),e.addEventListener("webglcontextlost",Gt,!1),e.addEventListener("webglcontextrestored",Bt,!1),e.addEventListener("webglcontextcreationerror",Xe,!1),D===null){const U="webgl2";if(D=Fe(U,M),D===null)throw Fe(U)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}}catch(M){throw jt("WebGLRenderer: "+M.message),M}let Jt,w,g,k,z,q,at,dt,Y,K,ot,Et,ht,lt,Tt,nt,J,R,tt,H,et,it,Z;function mt(){Jt=new tp(D),Jt.init(),et=new Xm(D,Jt),w=new qu(D,Jt,t,et),g=new Vm(D,Jt),w.reversedDepthBuffer&&h&&g.buffers.depth.setReversed(!0),V=D.createFramebuffer(),X=D.createFramebuffer(),F=D.createFramebuffer(),k=new ip(D),z=new Cm,q=new Wm(D,Jt,g,z,w,et,k),at=new ju(P),dt=new ad(D),it=new Wu(D,dt),Y=new ep(D,dt,k,it),K=new rp(D,Y,dt,it,k),R=new sp(D,w,q),Tt=new $u(z),ot=new Rm(P,at,Jt,w,it,Tt),Et=new Jm(P,z),ht=new Lm,lt=new Fm(Jt),J=new Vu(P,at,g,K,_,c),nt=new Gm(P,K,w),Z=new Qm(D,k,w,g),tt=new Xu(D,Jt,k),H=new np(D,Jt,k),k.programs=ot.programs,P.capabilities=w,P.extensions=Jt,P.properties=z,P.renderLists=ht,P.shadowMap=nt,P.state=g,P.info=k}mt(),v!==en&&(T=new op(v,e.width,e.height,o,i,r));const ft=new Km(P,D);this.xr=ft,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){const M=Jt.get("WEBGL_lose_context");M&&M.loseContext()},this.forceContextRestore=function(){const M=Jt.get("WEBGL_lose_context");M&&M.restoreContext()},this.getPixelRatio=function(){return rt},this.setPixelRatio=function(M){M!==void 0&&(rt=M,this.setSize(Q,ct,!1))},this.getSize=function(M){return M.set(Q,ct)},this.setSize=function(M,U,G=!0){if(ft.isPresenting){It("WebGLRenderer: Can't change size while VR device is presenting.");return}Q=M,ct=U,e.width=Math.floor(M*rt),e.height=Math.floor(U*rt),G===!0&&(e.style.width=M+"px",e.style.height=U+"px"),T!==null&&T.setSize(e.width,e.height),this.setViewport(0,0,M,U)},this.getDrawingBufferSize=function(M){return M.set(Q*rt,ct*rt).floor()},this.setDrawingBufferSize=function(M,U,G){Q=M,ct=U,rt=G,e.width=Math.floor(M*G),e.height=Math.floor(U*G),this.setViewport(0,0,M,U)},this.setEffects=function(M){if(v===en){jt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(M){for(let U=0;U<M.length;U++)if(M[U].isOutputPass===!0){It("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}T.setEffects(M||[])},this.getCurrentViewport=function(M){return M.copy(xt)},this.getViewport=function(M){return M.copy(Ct)},this.setViewport=function(M,U,G,O){M.isVector4?Ct.set(M.x,M.y,M.z,M.w):Ct.set(M,U,G,O),g.viewport(xt.copy(Ct).multiplyScalar(rt).round())},this.getScissor=function(M){return M.copy(ue)},this.setScissor=function(M,U,G,O){M.isVector4?ue.set(M.x,M.y,M.z,M.w):ue.set(M,U,G,O),g.scissor(Mt.copy(ue).multiplyScalar(rt).round())},this.getScissorTest=function(){return Nt},this.setScissorTest=function(M){g.setScissorTest(Nt=M)},this.setOpaqueSort=function(M){Pt=M},this.setTransparentSort=function(M){Dt=M},this.getClearColor=function(M){return M.copy(J.getClearColor())},this.setClearColor=function(){J.setClearColor(...arguments)},this.getClearAlpha=function(){return J.getClearAlpha()},this.setClearAlpha=function(){J.setClearAlpha(...arguments)},this.clear=function(M=!0,U=!0,G=!0){let O=0;if(M){let B=!1;if(j!==null){const vt=j.texture.format;B=m.has(vt)}if(B){const vt=j.texture.type,yt=u.has(vt),_t=J.getClearColor(),wt=J.getClearAlpha(),At=_t.r,kt=_t.g,Ht=_t.b;yt?(b[0]=At,b[1]=kt,b[2]=Ht,b[3]=wt,D.clearBufferuiv(D.COLOR,0,b)):(C[0]=At,C[1]=kt,C[2]=Ht,C[3]=wt,D.clearBufferiv(D.COLOR,0,C))}else O|=D.COLOR_BUFFER_BIT}U&&(O|=D.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),G&&(O|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),O!==0&&D.clear(O)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(M){M.setRenderer(this),N=M},this.dispose=function(){e.removeEventListener("webglcontextlost",Gt,!1),e.removeEventListener("webglcontextrestored",Bt,!1),e.removeEventListener("webglcontextcreationerror",Xe,!1),J.dispose(),ht.dispose(),lt.dispose(),z.dispose(),at.dispose(),K.dispose(),it.dispose(),Z.dispose(),ot.dispose(),ft.dispose(),ft.removeEventListener("sessionstart",_o),ft.removeEventListener("sessionend",xo),ri.stop()};function Gt(M){M.preventDefault(),Do("WebGLRenderer: Context Lost."),I=!0}function Bt(){Do("WebGLRenderer: Context Restored."),I=!1;const M=k.autoReset,U=nt.enabled,G=nt.autoUpdate,O=nt.needsUpdate,B=nt.type;mt(),k.autoReset=M,nt.enabled=U,nt.autoUpdate=G,nt.needsUpdate=O,nt.type=B}function Xe(M){jt("WebGLRenderer: A WebGL context could not be created. Reason: ",M.statusMessage)}function qe(M){const U=M.target;U.removeEventListener("dispose",qe),Lc(U)}function Lc(M){Ic(M),z.remove(M)}function Ic(M){const U=z.get(M).programs;U!==void 0&&(U.forEach(function(G){ot.releaseProgram(G)}),M.isShaderMaterial&&ot.releaseShaderCache(M))}this.renderBufferDirect=function(M,U,G,O,B,vt){U===null&&(U=we);const yt=B.isMesh&&B.matrixWorld.determinantAffine()<0,_t=Nc(M,U,G,O,B);g.setMaterial(O,yt);let wt=G.index,At=1;if(O.wireframe===!0){if(wt=Y.getWireframeAttribute(G),wt===void 0)return;At=2}const kt=G.drawRange,Ht=G.attributes.position;let Rt=kt.start*At,ne=(kt.start+kt.count)*At;vt!==null&&(Rt=Math.max(Rt,vt.start*At),ne=Math.min(ne,(vt.start+vt.count)*At)),wt!==null?(Rt=Math.max(Rt,0),ne=Math.min(ne,wt.count)):Ht!=null&&(Rt=Math.max(Rt,0),ne=Math.min(ne,Ht.count));const be=ne-Rt;if(be<0||be===1/0)return;it.setup(B,O,_t,G,wt);let Me,se=tt;if(wt!==null&&(Me=dt.get(wt),se=H,se.setIndex(Me)),B.isMesh)O.wireframe===!0?(g.setLineWidth(O.wireframeLinewidth*me()),se.setMode(D.LINES)):se.setMode(D.TRIANGLES);else if(B.isLine){let Oe=O.linewidth;Oe===void 0&&(Oe=1),g.setLineWidth(Oe*me()),B.isLineSegments?se.setMode(D.LINES):B.isLineLoop?se.setMode(D.LINE_LOOP):se.setMode(D.LINE_STRIP)}else B.isPoints?se.setMode(D.POINTS):B.isSprite&&se.setMode(D.TRIANGLES);if(B.isBatchedMesh)if(Jt.get("WEBGL_multi_draw"))se.renderMultiDraw(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount);else{const Oe=B._multiDrawStarts,St=B._multiDrawCounts,Je=B._multiDrawCount,Qt=wt?dt.get(wt).bytesPerElement:1,nn=z.get(O).currentProgram.getUniforms();for(let xn=0;xn<Je;xn++)nn.setValue(D,"_gl_DrawID",xn),se.render(Oe[xn]/Qt,St[xn])}else if(B.isInstancedMesh)se.renderInstances(Rt,be,B.count);else if(G.isInstancedBufferGeometry){const Oe=G._maxInstanceCount!==void 0?G._maxInstanceCount:1/0,St=Math.min(G.instanceCount,Oe);se.renderInstances(Rt,be,St)}else se.render(Rt,be)};function go(M,U,G){M.transparent===!0&&M.side===pn&&M.forceSinglePass===!1?(M.side=Ze,M.needsUpdate=!0,gs(M,U,G),M.side=ni,M.needsUpdate=!0,gs(M,U,G),M.side=pn):gs(M,U,G)}this.compile=function(M,U,G=null){G===null&&(G=M),y=lt.get(G),y.init(U),x.push(y),G.traverseVisible(function(B){B.isLight&&B.layers.test(U.layers)&&(y.pushLight(B),B.castShadow&&y.pushShadow(B))}),M!==G&&M.traverseVisible(function(B){B.isLight&&B.layers.test(U.layers)&&(y.pushLight(B),B.castShadow&&y.pushShadow(B))}),y.setupLights();const O=new Set;return M.traverse(function(B){if(!(B.isMesh||B.isPoints||B.isLine||B.isSprite))return;const vt=B.material;if(vt)if(Array.isArray(vt))for(let yt=0;yt<vt.length;yt++){const _t=vt[yt];go(_t,G,B),O.add(_t)}else go(vt,G,B),O.add(vt)}),y=x.pop(),O},this.compileAsync=function(M,U,G=null){const O=this.compile(M,U,G);return new Promise(B=>{function vt(){if(O.forEach(function(yt){z.get(yt).currentProgram.isReady()&&O.delete(yt)}),O.size===0){B(M);return}setTimeout(vt,10)}Jt.get("KHR_parallel_shader_compile")!==null?vt():setTimeout(vt,10)})};let fr=null;function Dc(M){fr&&fr(M)}function _o(){ri.stop()}function xo(){ri.start()}const ri=new pc;ri.setAnimationLoop(Dc),typeof self<"u"&&ri.setContext(self),this.setAnimationLoop=function(M){fr=M,ft.setAnimationLoop(M),M===null?ri.stop():ri.start()},ft.addEventListener("sessionstart",_o),ft.addEventListener("sessionend",xo),this.render=function(M,U){if(U!==void 0&&U.isCamera!==!0){jt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;N!==null&&N.renderStart(M,U);const G=ft.enabled===!0&&ft.isPresenting===!0,O=T!==null&&(j===null||G)&&T.begin(P,j);if(M.matrixWorldAutoUpdate===!0&&M.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),ft.enabled===!0&&ft.isPresenting===!0&&(T===null||T.isCompositing()===!1)&&(ft.cameraAutoUpdate===!0&&ft.updateCamera(U),U=ft.getCamera()),M.isScene===!0&&M.onBeforeRender(P,M,U,j),y=lt.get(M,x.length),y.init(U),y.state.textureUnits=q.getTextureUnits(),x.push(y),pe.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),Zt.setFromProjectionMatrix(pe,En,U.reversedDepth),Vt=this.localClippingEnabled,Xt=Tt.init(this.clippingPlanes,Vt),E=ht.get(M,A.length),E.init(),A.push(E),ft.enabled===!0&&ft.isPresenting===!0){const yt=P.xr.getDepthSensingMesh();yt!==null&&ur(yt,U,-1/0,P.sortObjects)}ur(M,U,0,P.sortObjects),E.finish(),P.sortObjects===!0&&E.sort(Pt,Dt,U.reversedDepth),de=ft.enabled===!1||ft.isPresenting===!1||ft.hasDepthSensing()===!1,de&&J.addToRenderList(E,M),this.info.render.frame++,this.info.autoReset===!0&&this.info.reset(),Xt===!0&&Tt.beginShadows();const B=y.state.shadowsArray;if(nt.render(B,M,U),Xt===!0&&Tt.endShadows(),(O&&T.hasRenderPass())===!1){const yt=E.opaque,_t=E.transmissive;if(y.setupLights(),U.isArrayCamera){const wt=U.cameras;if(_t.length>0)for(let At=0,kt=wt.length;At<kt;At++){const Ht=wt[At];Mo(yt,_t,M,Ht)}de&&J.render(M);for(let At=0,kt=wt.length;At<kt;At++){const Ht=wt[At];vo(E,M,Ht,Ht.viewport)}}else _t.length>0&&Mo(yt,_t,M,U),de&&J.render(M),vo(E,M,U)}j!==null&&W===0&&(q.updateMultisampleRenderTarget(j),q.updateRenderTargetMipmap(j)),O&&T.end(P),M.isScene===!0&&M.onAfterRender(P,M,U),it.resetDefaultState(),st=-1,ut=null,x.pop(),x.length>0?(y=x[x.length-1],q.setTextureUnits(y.state.textureUnits),Xt===!0&&Tt.setGlobalState(P.clippingPlanes,y.state.camera)):y=null,A.pop(),A.length>0?E=A[A.length-1]:E=null,N!==null&&N.renderEnd()};function ur(M,U,G,O){if(M.visible===!1)return;if(M.layers.test(U.layers)){if(M.isGroup)G=M.renderOrder;else if(M.isLOD)M.autoUpdate===!0&&M.update(U);else if(M.isLightProbeGrid)y.pushLightProbeGrid(M);else if(M.isLight)y.pushLight(M),M.castShadow&&y.pushShadow(M);else if(M.isSprite){if(!M.frustumCulled||Zt.intersectsSprite(M)){O&&he.setFromMatrixPosition(M.matrixWorld).applyMatrix4(pe);const yt=K.update(M),_t=M.material;_t.visible&&E.push(M,yt,_t,G,he.z,null)}}else if((M.isMesh||M.isLine||M.isPoints)&&(!M.frustumCulled||Zt.intersectsObject(M))){const yt=K.update(M),_t=M.material;if(O&&(M.boundingSphere!==void 0?(M.boundingSphere===null&&M.computeBoundingSphere(),he.copy(M.boundingSphere.center)):(yt.boundingSphere===null&&yt.computeBoundingSphere(),he.copy(yt.boundingSphere.center)),he.applyMatrix4(M.matrixWorld).applyMatrix4(pe)),Array.isArray(_t)){const wt=yt.groups;for(let At=0,kt=wt.length;At<kt;At++){const Ht=wt[At],Rt=_t[Ht.materialIndex];Rt&&Rt.visible&&E.push(M,yt,Rt,G,he.z,Ht)}}else _t.visible&&E.push(M,yt,_t,G,he.z,null)}}const vt=M.children;for(let yt=0,_t=vt.length;yt<_t;yt++)ur(vt[yt],U,G,O)}function vo(M,U,G,O){const{opaque:B,transmissive:vt,transparent:yt}=M;y.setupLightsView(G),Xt===!0&&Tt.setGlobalState(P.clippingPlanes,G),O&&g.viewport(xt.copy(O)),B.length>0&&ms(B,U,G),vt.length>0&&ms(vt,U,G),yt.length>0&&ms(yt,U,G),g.buffers.depth.setTest(!0),g.buffers.depth.setMask(!0),g.buffers.color.setMask(!0),g.setPolygonOffset(!1)}function Mo(M,U,G,O){if((G.isScene===!0?G.overrideMaterial:null)!==null)return;if(y.state.transmissionRenderTarget[O.id]===void 0){const Rt=Jt.has("EXT_color_buffer_half_float")||Jt.has("EXT_color_buffer_float");y.state.transmissionRenderTarget[O.id]=new Rn(1,1,{generateMipmaps:!0,type:Rt?Hn:en,minFilter:pi,samples:Math.max(4,w.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:qt.workingColorSpace})}const vt=y.state.transmissionRenderTarget[O.id],yt=O.viewport||xt;vt.setSize(yt.z*P.transmissionResolutionScale,yt.w*P.transmissionResolutionScale);const _t=P.getRenderTarget(),wt=P.getActiveCubeFace(),At=P.getActiveMipmapLevel();P.setRenderTarget(vt),P.getClearColor(le),Yt=P.getClearAlpha(),Yt<1&&P.setClearColor(16777215,.5),P.clear(),de&&J.render(G);const kt=P.toneMapping;P.toneMapping=An;const Ht=O.viewport;if(O.viewport!==void 0&&(O.viewport=void 0),y.setupLightsView(O),Xt===!0&&Tt.setGlobalState(P.clippingPlanes,O),ms(M,G,O),q.updateMultisampleRenderTarget(vt),q.updateRenderTargetMipmap(vt),Jt.has("WEBGL_multisampled_render_to_texture")===!1){let Rt=!1;for(let ne=0,be=U.length;ne<be;ne++){const Me=U[ne],{object:se,geometry:Oe,material:St,group:Je}=Me;if(St.side===pn&&se.layers.test(O.layers)){const Qt=St.side;St.side=Ze,St.needsUpdate=!0,So(se,G,O,Oe,St,Je),St.side=Qt,St.needsUpdate=!0,Rt=!0}}Rt===!0&&(q.updateMultisampleRenderTarget(vt),q.updateRenderTargetMipmap(vt))}P.setRenderTarget(_t,wt,At),P.setClearColor(le,Yt),Ht!==void 0&&(O.viewport=Ht),P.toneMapping=kt}function ms(M,U,G){const O=U.isScene===!0?U.overrideMaterial:null;for(let B=0,vt=M.length;B<vt;B++){const yt=M[B],{object:_t,geometry:wt,group:At}=yt;let kt=yt.material;kt.allowOverride===!0&&O!==null&&(kt=O),_t.layers.test(G.layers)&&So(_t,U,G,wt,kt,At)}}function So(M,U,G,O,B,vt){M.onBeforeRender(P,U,G,O,B,vt),M.modelViewMatrix.multiplyMatrices(G.matrixWorldInverse,M.matrixWorld),M.normalMatrix.getNormalMatrix(M.modelViewMatrix),B.onBeforeRender(P,U,G,O,M,vt),B.transparent===!0&&B.side===pn&&B.forceSinglePass===!1?(B.side=Ze,B.needsUpdate=!0,P.renderBufferDirect(G,U,O,B,M,vt),B.side=ni,B.needsUpdate=!0,P.renderBufferDirect(G,U,O,B,M,vt),B.side=pn):P.renderBufferDirect(G,U,O,B,M,vt),M.onAfterRender(P,U,G,O,B,vt)}function gs(M,U,G){U.isScene!==!0&&(U=we);const O=z.get(M),B=y.state.lights,vt=y.state.shadowsArray,yt=B.state.version,_t=ot.getParameters(M,B.state,vt,U,G,y.state.lightProbeGridArray),wt=ot.getProgramCacheKey(_t);let At=O.programs;O.environment=M.isMeshStandardMaterial||M.isMeshLambertMaterial||M.isMeshPhongMaterial?U.environment:null,O.fog=U.fog;const kt=M.isMeshStandardMaterial||M.isMeshLambertMaterial&&!M.envMap||M.isMeshPhongMaterial&&!M.envMap;O.envMap=at.get(M.envMap||O.environment,kt),O.envMapRotation=O.environment!==null&&M.envMap===null?U.environmentRotation:M.envMapRotation,At===void 0&&(M.addEventListener("dispose",qe),At=new Map,O.programs=At);let Ht=At.get(wt);if(Ht!==void 0){if(O.currentProgram===Ht&&O.lightsStateVersion===yt)return yo(M,_t),Ht}else _t.uniforms=ot.getUniforms(M),N!==null&&M.isNodeMaterial&&N.build(M,G,_t),M.onBeforeCompile(_t,P),Ht=ot.acquireProgram(_t,wt),At.set(wt,Ht),O.uniforms=_t.uniforms;const Rt=O.uniforms;return(!M.isShaderMaterial&&!M.isRawShaderMaterial||M.clipping===!0)&&(Rt.clippingPlanes=Tt.uniform),yo(M,_t),O.needsLights=Fc(M),O.lightsStateVersion=yt,O.needsLights&&(Rt.ambientLightColor.value=B.state.ambient,Rt.lightProbe.value=B.state.probe,Rt.directionalLights.value=B.state.directional,Rt.directionalLightShadows.value=B.state.directionalShadow,Rt.spotLights.value=B.state.spot,Rt.spotLightShadows.value=B.state.spotShadow,Rt.rectAreaLights.value=B.state.rectArea,Rt.ltc_1.value=B.state.rectAreaLTC1,Rt.ltc_2.value=B.state.rectAreaLTC2,Rt.pointLights.value=B.state.point,Rt.pointLightShadows.value=B.state.pointShadow,Rt.hemisphereLights.value=B.state.hemi,Rt.directionalShadowMatrix.value=B.state.directionalShadowMatrix,Rt.spotLightMatrix.value=B.state.spotLightMatrix,Rt.spotLightMap.value=B.state.spotLightMap,Rt.pointShadowMatrix.value=B.state.pointShadowMatrix),O.lightProbeGrid=y.state.lightProbeGridArray.length>0,O.currentProgram=Ht,O.uniformsList=null,Ht}function bo(M){if(M.uniformsList===null){const U=M.currentProgram.getUniforms();M.uniformsList=Qs.seqWithValue(U.seq,M.uniforms)}return M.uniformsList}function yo(M,U){const G=z.get(M);G.outputColorSpace=U.outputColorSpace,G.batching=U.batching,G.batchingColor=U.batchingColor,G.instancing=U.instancing,G.instancingColor=U.instancingColor,G.instancingMorph=U.instancingMorph,G.skinning=U.skinning,G.morphTargets=U.morphTargets,G.morphNormals=U.morphNormals,G.morphColors=U.morphColors,G.morphTargetsCount=U.morphTargetsCount,G.numClippingPlanes=U.numClippingPlanes,G.numIntersection=U.numClipIntersection,G.vertexAlphas=U.vertexAlphas,G.vertexTangents=U.vertexTangents,G.toneMapping=U.toneMapping}function Uc(M,U){if(M.length===0)return null;if(M.length===1)return M[0].texture!==null?M[0]:null;S.setFromMatrixPosition(U.matrixWorld);for(let G=0,O=M.length;G<O;G++){const B=M[G];if(B.texture!==null&&B.boundingBox.containsPoint(S))return B}return null}function Nc(M,U,G,O,B){U.isScene!==!0&&(U=we),q.resetTextureUnits();const vt=U.fog,yt=O.isMeshStandardMaterial||O.isMeshLambertMaterial||O.isMeshPhongMaterial?U.environment:null,_t=j===null?P.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:qt.workingColorSpace,wt=O.isMeshStandardMaterial||O.isMeshLambertMaterial&&!O.envMap||O.isMeshPhongMaterial&&!O.envMap,At=at.get(O.envMap||yt,wt),kt=O.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,Ht=!!G.attributes.tangent&&(!!O.normalMap||O.anisotropy>0),Rt=!!G.morphAttributes.position,ne=!!G.morphAttributes.normal,be=!!G.morphAttributes.color;let Me=An;O.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(Me=P.toneMapping);const se=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,Oe=se!==void 0?se.length:0,St=z.get(O),Je=y.state.lights;if(Xt===!0&&(Vt===!0||M!==ut)){const ae=M===ut&&O.id===st;Tt.setState(O,M,ae)}let Qt=!1;O.version===St.__version?(St.needsLights&&St.lightsStateVersion!==Je.state.version||St.outputColorSpace!==_t||B.isBatchedMesh&&St.batching===!1||!B.isBatchedMesh&&St.batching===!0||B.isBatchedMesh&&St.batchingColor===!0&&B.colorTexture===null||B.isBatchedMesh&&St.batchingColor===!1&&B.colorTexture!==null||B.isInstancedMesh&&St.instancing===!1||!B.isInstancedMesh&&St.instancing===!0||B.isSkinnedMesh&&St.skinning===!1||!B.isSkinnedMesh&&St.skinning===!0||B.isInstancedMesh&&St.instancingColor===!0&&B.instanceColor===null||B.isInstancedMesh&&St.instancingColor===!1&&B.instanceColor!==null||B.isInstancedMesh&&St.instancingMorph===!0&&B.morphTexture===null||B.isInstancedMesh&&St.instancingMorph===!1&&B.morphTexture!==null||St.envMap!==At||O.fog===!0&&St.fog!==vt||St.numClippingPlanes!==void 0&&(St.numClippingPlanes!==Tt.numPlanes||St.numIntersection!==Tt.numIntersection)||St.vertexAlphas!==kt||St.vertexTangents!==Ht||St.morphTargets!==Rt||St.morphNormals!==ne||St.morphColors!==be||St.toneMapping!==Me||St.morphTargetsCount!==Oe||!!St.lightProbeGrid!=y.state.lightProbeGridArray.length>0)&&(Qt=!0):(Qt=!0,St.__version=O.version);let nn=St.currentProgram;Qt===!0&&(nn=gs(O,U,B),N&&O.isNodeMaterial&&N.onUpdateProgram(O,nn,St));let xn=!1,Vn=!1,Mi=!1;const re=nn.getUniforms(),ye=St.uniforms;if(g.useProgram(nn.program)&&(xn=!0,Vn=!0,Mi=!0),O.id!==st&&(st=O.id,Vn=!0),St.needsLights){const ae=Uc(y.state.lightProbeGridArray,B);St.lightProbeGrid!==ae&&(St.lightProbeGrid=ae,Vn=!0)}if(xn||ut!==M){g.buffers.depth.getReversed()&&M.reversedDepth!==!0&&(M._reversedDepth=!0,M.updateProjectionMatrix()),re.setValue(D,"projectionMatrix",M.projectionMatrix),re.setValue(D,"viewMatrix",M.matrixWorldInverse);const Xn=re.map.cameraPosition;Xn!==void 0&&Xn.setValue(D,ve.setFromMatrixPosition(M.matrixWorld)),w.logarithmicDepthBuffer&&re.setValue(D,"logDepthBufFC",2/(Math.log(M.far+1)/Math.LN2)),(O.isMeshPhongMaterial||O.isMeshToonMaterial||O.isMeshLambertMaterial||O.isMeshBasicMaterial||O.isMeshStandardMaterial||O.isShaderMaterial)&&re.setValue(D,"isOrthographic",M.isOrthographicCamera===!0),ut!==M&&(ut=M,Vn=!0,Mi=!0)}if(St.needsLights&&(Je.state.directionalShadowMap.length>0&&re.setValue(D,"directionalShadowMap",Je.state.directionalShadowMap,q),Je.state.spotShadowMap.length>0&&re.setValue(D,"spotShadowMap",Je.state.spotShadowMap,q),Je.state.pointShadowMap.length>0&&re.setValue(D,"pointShadowMap",Je.state.pointShadowMap,q)),B.isSkinnedMesh){re.setOptional(D,B,"bindMatrix"),re.setOptional(D,B,"bindMatrixInverse");const ae=B.skeleton;ae&&(ae.boneTexture===null&&ae.computeBoneTexture(),re.setValue(D,"boneTexture",ae.boneTexture,q))}B.isBatchedMesh&&(re.setOptional(D,B,"batchingTexture"),re.setValue(D,"batchingTexture",B._matricesTexture,q),re.setOptional(D,B,"batchingIdTexture"),re.setValue(D,"batchingIdTexture",B._indirectTexture,q),re.setOptional(D,B,"batchingColorTexture"),B._colorsTexture!==null&&re.setValue(D,"batchingColorTexture",B._colorsTexture,q));const Wn=G.morphAttributes;if((Wn.position!==void 0||Wn.normal!==void 0||Wn.color!==void 0)&&R.update(B,G,nn),(Vn||St.receiveShadow!==B.receiveShadow)&&(St.receiveShadow=B.receiveShadow,re.setValue(D,"receiveShadow",B.receiveShadow)),(O.isMeshStandardMaterial||O.isMeshLambertMaterial||O.isMeshPhongMaterial)&&O.envMap===null&&U.environment!==null&&(ye.envMapIntensity.value=U.environmentIntensity),ye.dfgLUT!==void 0&&(ye.dfgLUT.value=t0()),Vn){if(re.setValue(D,"toneMappingExposure",P.toneMappingExposure),St.needsLights&&kc(ye,Mi),vt&&O.fog===!0&&Et.refreshFogUniforms(ye,vt),Et.refreshMaterialUniforms(ye,O,rt,ct,y.state.transmissionRenderTarget[M.id]),St.needsLights&&St.lightProbeGrid){const ae=St.lightProbeGrid;ye.probesSH.value=ae.texture,ye.probesMin.value.copy(ae.boundingBox.min),ye.probesMax.value.copy(ae.boundingBox.max),ye.probesResolution.value.copy(ae.resolution)}Qs.upload(D,bo(St),ye,q)}if(O.isShaderMaterial&&O.uniformsNeedUpdate===!0&&(Qs.upload(D,bo(St),ye,q),O.uniformsNeedUpdate=!1),O.isSpriteMaterial&&re.setValue(D,"center",B.center),re.setValue(D,"modelViewMatrix",B.modelViewMatrix),re.setValue(D,"normalMatrix",B.normalMatrix),re.setValue(D,"modelMatrix",B.matrixWorld),O.uniformsGroups!==void 0){const ae=O.uniformsGroups;for(let Xn=0,Si=ae.length;Xn<Si;Xn++){const To=ae[Xn];Z.update(To,nn),Z.bind(To,nn)}}return nn}function kc(M,U){M.ambientLightColor.needsUpdate=U,M.lightProbe.needsUpdate=U,M.directionalLights.needsUpdate=U,M.directionalLightShadows.needsUpdate=U,M.pointLights.needsUpdate=U,M.pointLightShadows.needsUpdate=U,M.spotLights.needsUpdate=U,M.spotLightShadows.needsUpdate=U,M.rectAreaLights.needsUpdate=U,M.hemisphereLights.needsUpdate=U}function Fc(M){return M.isMeshLambertMaterial||M.isMeshToonMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isShadowMaterial||M.isShaderMaterial&&M.lights===!0}this.getActiveCubeFace=function(){return $},this.getActiveMipmapLevel=function(){return W},this.getRenderTarget=function(){return j},this.setRenderTargetTextures=function(M,U,G){const O=z.get(M);O.__autoAllocateDepthBuffer=M.resolveDepthBuffer===!1,O.__autoAllocateDepthBuffer===!1&&(O.__useRenderToTexture=!1),z.get(M.texture).__webglTexture=U,z.get(M.depthTexture).__webglTexture=O.__autoAllocateDepthBuffer?void 0:G,O.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(M,U){const G=z.get(M);G.__webglFramebuffer=U,G.__useDefaultFramebuffer=U===void 0},this.setRenderTarget=function(M,U=0,G=0){j=M,$=U,W=G;let O=null,B=!1,vt=!1;if(M){const _t=z.get(M);if(_t.__useDefaultFramebuffer!==void 0){g.bindFramebuffer(D.FRAMEBUFFER,_t.__webglFramebuffer),xt.copy(M.viewport),Mt.copy(M.scissor),Wt=M.scissorTest,g.viewport(xt),g.scissor(Mt),g.setScissorTest(Wt),st=-1;return}else if(_t.__webglFramebuffer===void 0)q.setupRenderTarget(M);else if(_t.__hasExternalTextures)q.rebindTextures(M,z.get(M.texture).__webglTexture,z.get(M.depthTexture).__webglTexture);else if(M.depthBuffer){const kt=M.depthTexture;if(_t.__boundDepthTexture!==kt){if(kt!==null&&z.has(kt)&&(M.width!==kt.image.width||M.height!==kt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");q.setupDepthRenderbuffer(M)}}const wt=M.texture;(wt.isData3DTexture||wt.isDataArrayTexture||wt.isCompressedArrayTexture)&&(vt=!0);const At=z.get(M).__webglFramebuffer;M.isWebGLCubeRenderTarget?(Array.isArray(At[U])?O=At[U][G]:O=At[U],B=!0):M.samples>0&&q.useMultisampledRTT(M)===!1?O=z.get(M).__webglMultisampledFramebuffer:Array.isArray(At)?O=At[G]:O=At,xt.copy(M.viewport),Mt.copy(M.scissor),Wt=M.scissorTest}else xt.copy(Ct).multiplyScalar(rt).floor(),Mt.copy(ue).multiplyScalar(rt).floor(),Wt=Nt;if(G!==0&&(O=V),g.bindFramebuffer(D.FRAMEBUFFER,O)&&g.drawBuffers(M,O),g.viewport(xt),g.scissor(Mt),g.setScissorTest(Wt),B){const _t=z.get(M.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+U,_t.__webglTexture,G)}else if(vt){const _t=U;for(let wt=0;wt<M.textures.length;wt++){const At=z.get(M.textures[wt]);D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0+wt,At.__webglTexture,G,_t)}}else if(M!==null&&G!==0){const _t=z.get(M.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,_t.__webglTexture,G)}st=-1},this.readRenderTargetPixels=function(M,U,G,O,B,vt,yt,_t=0){if(!(M&&M.isWebGLRenderTarget)){jt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let wt=z.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&yt!==void 0&&(wt=wt[yt]),wt){g.bindFramebuffer(D.FRAMEBUFFER,wt);try{const At=M.textures[_t],kt=At.format,Ht=At.type;if(M.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+_t),!w.textureFormatReadable(kt)){jt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!w.textureTypeReadable(Ht)){jt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=M.width-O&&G>=0&&G<=M.height-B&&D.readPixels(U,G,O,B,et.convert(kt),et.convert(Ht),vt)}finally{const At=j!==null?z.get(j).__webglFramebuffer:null;g.bindFramebuffer(D.FRAMEBUFFER,At)}}},this.readRenderTargetPixelsAsync=async function(M,U,G,O,B,vt,yt,_t=0){if(!(M&&M.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let wt=z.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&yt!==void 0&&(wt=wt[yt]),wt)if(U>=0&&U<=M.width-O&&G>=0&&G<=M.height-B){g.bindFramebuffer(D.FRAMEBUFFER,wt);const At=M.textures[_t],kt=At.format,Ht=At.type;if(M.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+_t),!w.textureFormatReadable(kt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!w.textureTypeReadable(Ht))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Rt=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,Rt),D.bufferData(D.PIXEL_PACK_BUFFER,vt.byteLength,D.STREAM_READ),D.readPixels(U,G,O,B,et.convert(kt),et.convert(Ht),0);const ne=j!==null?z.get(j).__webglFramebuffer:null;g.bindFramebuffer(D.FRAMEBUFFER,ne);const be=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await xh(D,be,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,Rt),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,vt),D.deleteBuffer(Rt),D.deleteSync(be),vt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(M,U=null,G=0){const O=Math.pow(2,-G),B=Math.floor(M.image.width*O),vt=Math.floor(M.image.height*O),yt=U!==null?U.x:0,_t=U!==null?U.y:0;q.setTexture2D(M,0),D.copyTexSubImage2D(D.TEXTURE_2D,G,0,0,yt,_t,B,vt),g.unbindTexture()},this.copyTextureToTexture=function(M,U,G=null,O=null,B=0,vt=0){let yt,_t,wt,At,kt,Ht,Rt,ne,be;const Me=M.isCompressedTexture?M.mipmaps[vt]:M.image;if(G!==null)yt=G.max.x-G.min.x,_t=G.max.y-G.min.y,wt=G.isBox3?G.max.z-G.min.z:1,At=G.min.x,kt=G.min.y,Ht=G.isBox3?G.min.z:0;else{const ye=Math.pow(2,-B);yt=Math.floor(Me.width*ye),_t=Math.floor(Me.height*ye),M.isDataArrayTexture?wt=Me.depth:M.isData3DTexture?wt=Math.floor(Me.depth*ye):wt=1,At=0,kt=0,Ht=0}O!==null?(Rt=O.x,ne=O.y,be=O.z):(Rt=0,ne=0,be=0);const se=et.convert(U.format),Oe=et.convert(U.type);let St;U.isData3DTexture?(q.setTexture3D(U,0),St=D.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(q.setTexture2DArray(U,0),St=D.TEXTURE_2D_ARRAY):(q.setTexture2D(U,0),St=D.TEXTURE_2D),g.activeTexture(D.TEXTURE0),g.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,U.flipY),g.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),g.pixelStorei(D.UNPACK_ALIGNMENT,U.unpackAlignment);const Je=g.getParameter(D.UNPACK_ROW_LENGTH),Qt=g.getParameter(D.UNPACK_IMAGE_HEIGHT),nn=g.getParameter(D.UNPACK_SKIP_PIXELS),xn=g.getParameter(D.UNPACK_SKIP_ROWS),Vn=g.getParameter(D.UNPACK_SKIP_IMAGES);g.pixelStorei(D.UNPACK_ROW_LENGTH,Me.width),g.pixelStorei(D.UNPACK_IMAGE_HEIGHT,Me.height),g.pixelStorei(D.UNPACK_SKIP_PIXELS,At),g.pixelStorei(D.UNPACK_SKIP_ROWS,kt),g.pixelStorei(D.UNPACK_SKIP_IMAGES,Ht);const Mi=M.isDataArrayTexture||M.isData3DTexture,re=U.isDataArrayTexture||U.isData3DTexture;if(M.isDepthTexture){const ye=z.get(M),Wn=z.get(U),ae=z.get(ye.__renderTarget),Xn=z.get(Wn.__renderTarget);g.bindFramebuffer(D.READ_FRAMEBUFFER,ae.__webglFramebuffer),g.bindFramebuffer(D.DRAW_FRAMEBUFFER,Xn.__webglFramebuffer);for(let Si=0;Si<wt;Si++)Mi&&(D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,z.get(M).__webglTexture,B,Ht+Si),D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,z.get(U).__webglTexture,vt,be+Si)),D.blitFramebuffer(At,kt,yt,_t,Rt,ne,yt,_t,D.DEPTH_BUFFER_BIT,D.NEAREST);g.bindFramebuffer(D.READ_FRAMEBUFFER,null),g.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else if(B!==0||M.isRenderTargetTexture||z.has(M)){const ye=z.get(M),Wn=z.get(U);g.bindFramebuffer(D.READ_FRAMEBUFFER,X),g.bindFramebuffer(D.DRAW_FRAMEBUFFER,F);for(let ae=0;ae<wt;ae++)Mi?D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,ye.__webglTexture,B,Ht+ae):D.framebufferTexture2D(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,ye.__webglTexture,B),re?D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Wn.__webglTexture,vt,be+ae):D.framebufferTexture2D(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Wn.__webglTexture,vt),B!==0?D.blitFramebuffer(At,kt,yt,_t,Rt,ne,yt,_t,D.COLOR_BUFFER_BIT,D.NEAREST):re?D.copyTexSubImage3D(St,vt,Rt,ne,be+ae,At,kt,yt,_t):D.copyTexSubImage2D(St,vt,Rt,ne,At,kt,yt,_t);g.bindFramebuffer(D.READ_FRAMEBUFFER,null),g.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else re?M.isDataTexture||M.isData3DTexture?D.texSubImage3D(St,vt,Rt,ne,be,yt,_t,wt,se,Oe,Me.data):U.isCompressedArrayTexture?D.compressedTexSubImage3D(St,vt,Rt,ne,be,yt,_t,wt,se,Me.data):D.texSubImage3D(St,vt,Rt,ne,be,yt,_t,wt,se,Oe,Me):M.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,vt,Rt,ne,yt,_t,se,Oe,Me.data):M.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,vt,Rt,ne,Me.width,Me.height,se,Me.data):D.texSubImage2D(D.TEXTURE_2D,vt,Rt,ne,yt,_t,se,Oe,Me);g.pixelStorei(D.UNPACK_ROW_LENGTH,Je),g.pixelStorei(D.UNPACK_IMAGE_HEIGHT,Qt),g.pixelStorei(D.UNPACK_SKIP_PIXELS,nn),g.pixelStorei(D.UNPACK_SKIP_ROWS,xn),g.pixelStorei(D.UNPACK_SKIP_IMAGES,Vn),vt===0&&U.generateMipmaps&&D.generateMipmap(St),g.unbindTexture()},this.initRenderTarget=function(M){z.get(M).__webglFramebuffer===void 0&&q.setupRenderTarget(M)},this.initTexture=function(M){M.isCubeTexture?q.setTextureCube(M,0):M.isData3DTexture?q.setTexture3D(M,0):M.isDataArrayTexture||M.isCompressedArrayTexture?q.setTexture2DArray(M,0):q.setTexture2D(M,0),g.unbindTexture()},this.resetState=function(){$=0,W=0,j=null,g.reset(),it.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return En}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=qt._getDrawingBufferColorSpace(t),e.unpackColorSpace=qt._getUnpackColorSpace()}}const n0="#f1e6d2",i0={background:n0},s0=1080,Al=4/3,Rl=20/9;function r0(s,t,e){return Math.min(e,Math.max(t,s))}function oo(s){const t=Number(s?.shortEdge),e=t>0?t:s0,[n,i]=[e*Al,e*Rl],r=n>0?Math.min(n,i):e*Al,a=i>0?Math.max(n,i):e*Rl;return{shortEdge:e,minLong:r,maxLong:a}}function Cl(s,t,e){const{shortEdge:n,minLong:i,maxLong:r}=oo(e);if(!(s>0)||!(t>0))return{logicW:i,logicH:n,scale:1,offsetX:0,offsetY:0,clamped:!1,orientation:"landscape"};const a=s>=t,l=n*((a?s:t)/(a?t:s)),d=r0(l,i,r),f=Math.abs(d-l)>1e-6,h=a?d:n,p=a?n:d,_=Math.min(s/h,t/p),v=(s-h*_)/2,m=(t-p*_)/2;return{logicW:h,logicH:p,scale:_,offsetX:v,offsetY:m,clamped:f,orientation:a?"landscape":"portrait"}}function a0(s,t){const{shortEdge:e,minLong:n}=oo(t),i=s.orientation==="landscape",r=i?Math.min(n,s.logicW):e,a=i?e:Math.min(n,s.logicH);return{x:(s.logicW-r)/2,y:(s.logicH-a)/2,width:r,height:a}}function o0(s,t){const{shortEdge:e}=oo(t),n=Math.min(e,s.logicW,s.logicH);return{x:(s.logicW-n)/2,y:(s.logicH-n)/2,width:n,height:n}}const l0={background:0,hud:100,panel:300,scrim:600,modal:650,toast:900};function c0(s,t){const e=s.ownerDocument,n=e.createElement("div"),i=e.createElement("div");Object.assign(n.style,{position:"absolute",inset:"0",pointerEvents:"none",overflow:"hidden",zIndex:"10"}),Object.assign(i.style,{position:"absolute",left:"50%",top:"50%",width:`${t.width}px`,height:`${t.height}px`,transform:"translate(-50%, -50%)",transformOrigin:"center center",pointerEvents:"none"}),n.append(i);const r=new Map;for(const[a,o]of Object.entries(l0)){const c=e.createElement("div");c.dataset.layer=a,Object.assign(c.style,{position:"absolute",inset:"0",pointerEvents:"none",zIndex:String(o)}),i.append(c),r.set(a,c)}return s.append(n),{root:n,stage:i,layer(a){const o=r.get(a);if(!o)throw new Error(`Unknown UI layer '${a}'`);return o},dispose(){n.remove(),r.clear()}}}const h0="ui-root",d0="ui-stage";function f0(s,t){let e=Cl(s.clientWidth,s.clientHeight,t);const n=c0(s,{width:e.logicW,height:e.logicH}),i=n.root,r=n.stage;i.id=h0,r.id=d0;const a={root:i,stage:r,get logical(){return e},get scale(){return e.scale},get safeFrame(){return a0(e,t)},get omniSafeFrame(){return o0(e,t)},layer(o){return n.layer(o)},apply(o,c){e=Cl(o,c,t),r.style.width=`${e.logicW}px`,r.style.height=`${e.logicH}px`,r.style.transform=`translate(-50%, -50%) scale(${e.scale})`,r.dataset.orientation=e.orientation,s.style.setProperty("--ui-scale",String(e.scale))},applyFromContainer(){const o=s.clientWidth,c=s.clientHeight;o>0&&c>0&&a.apply(o,c)},dispose(){n.dispose()}};return a.applyFromContainer(),a}const bc=""+new URL("title-bg-t-TP9W-S.webp",import.meta.url).href;class u0{ctx=null;master=null;tvBus=null;noise=null;tvMusicNext=0;tvMode=-1;unlock(){if(this.ctx){this.ctx.resume();return}try{const t=window.AudioContext??window.webkitAudioContext;this.ctx=new t,this.master=this.ctx.createGain(),this.master.gain.value=.8,this.master.connect(this.ctx.destination),this.tvBus=this.ctx.createGain(),this.tvBus.gain.value=0,this.tvBus.connect(this.master);const e=this.ctx.sampleRate;this.noise=this.ctx.createBuffer(1,e,this.ctx.sampleRate);const n=this.noise.getChannelData(0);for(let i=0;i<e;i++)n[i]=Math.random()*2-1}catch{this.ctx=null}}tone(t,e,n,i,r="sine",a,o=0){const c=this.ctx;if(!c||!this.master)return;const l=c.createOscillator(),d=c.createGain();l.type=r,l.frequency.setValueAtTime(t,e),o&&l.frequency.exponentialRampToValueAtTime(Math.max(30,t*o),e+n),d.gain.setValueAtTime(1e-4,e),d.gain.exponentialRampToValueAtTime(i,e+.008),d.gain.exponentialRampToValueAtTime(1e-4,e+n),l.connect(d),d.connect(a??this.master),l.start(e),l.stop(e+n+.05)}burst(t,e,n,i,r,a){const o=this.ctx;if(!o||!this.noise||!this.master)return;const c=o.createBufferSource();c.buffer=this.noise;const l=o.createBiquadFilter();l.type="bandpass",l.frequency.value=i,l.Q.value=r;const d=o.createGain();d.gain.setValueAtTime(1e-4,t),d.gain.exponentialRampToValueAtTime(n,t+.01),d.gain.exponentialRampToValueAtTime(1e-4,t+e),c.connect(l),l.connect(d),d.connect(a??this.master),c.start(t,Math.random()*.5),c.stop(t+e+.05)}now(){return this.ctx?this.ctx.currentTime:0}jingle(t=.35){const e=this.now();for(const[n,i]of[[0,2093],[.32,2349]])this.tone(i,e+n,.9,t,"sine"),this.tone(i*2.76,e+n,.35,t*.3,"sine"),this.tone(i*5.4,e+n,.15,t*.12,"triangle")}slipper(t=.25){this.burst(this.now(),.12,t,900,.8)}step(t=.2){const e=this.now();this.burst(e,.08,t,300,1.2),this.tone(90,e,.08,t*.5,"sine")}rustle(t=.18){const e=this.now();for(let n=0;n<4;n++)this.burst(e+n*.07+Math.random()*.03,.06,t,3500+Math.random()*2e3,.6)}doorOpen(t=.3){const e=this.now();this.tone(220,e,.6,t*.4,"sawtooth",void 0,1.6),this.burst(e,.15,t,200,1)}doorClose(t=.4){const e=this.now();this.tone(80,e,.25,t,"sine",void 0,.6),this.burst(e,.12,t,250,1.4)}lockClick(t=.3){const e=this.now();this.burst(e,.03,t,2500,4),this.burst(e+.12,.04,t,1800,4)}bottle(t=.25){const e=this.now();this.tone(3100,e,.25,t,"sine"),this.tone(3700,e+.09,.2,t*.7,"sine")}neighborDoor(t=.18){const e=this.now();this.tone(70,e,.3,t,"sine",void 0,.7),this.burst(e,.2,t*.6,300,1)}voice(t=.12,e,n=1){const i=this.now();for(let r=0;r<4;r++){const a=(180+Math.random()*140)*n;this.tone(a,i+r*.09,.08,t,"square",e,1.1)}}ui(t){const e=this.now();t==="ok"?(this.tone(784,e,.15,.25,"triangle"),this.tone(1175,e+.12,.3,.25,"triangle")):t==="bad"?this.tone(200,e,.4,.3,"sawtooth",void 0,.6):t==="tick"?this.tone(1500,e,.04,.08,"square"):t==="pick"?this.tone(660,e,.08,.15,"triangle"):t==="boom"?(this.tone(60,e,.9,.6,"sine",void 0,.4),this.burst(e,.6,.5,400,.5)):(this.burst(e,1.2,.3,1200,.4),this.tone(300,e,1.2,.15,"sine",void 0,4))}updateTV(t,e,n,i){const r=this.ctx;if(!(!r||!this.tvBus)){if(this.tvBus.gain.setTargetAtTime(t,r.currentTime,.05),t<=.001||e<0){this.tvMode=e;return}if(e!==this.tvMode&&(this.tvMode=e,this.tvMusicNext=r.currentTime),r.currentTime>=this.tvMusicNext){const a=r.currentTime,o=e===0?[523,659,784,659]:e===2?[392,392,523,440]:[440,554,659,554,494,587],c=o[Math.floor(a*4)%o.length];this.tone(c,a,.18,.08,e===0?"square":"triangle",this.tvBus),n&&this.voice(.09,this.tvBus,e===1?1.3:1),this.tvMusicNext=a+(n?.36:.26)}}}}const Ce=(s,t,e)=>Math.max(t,Math.min(e,s)),p0=(s,t,e)=>s+(t-s)*e,ki=(s,t,e,n)=>p0(s,t,1-Math.exp(-e*n));function m0(s){let t=(s+Math.PI)%(Math.PI*2);return t<0&&(t+=Math.PI*2),t-Math.PI}const Pl=(s,t,e,n)=>s+m0(t-s)*(1-Math.exp(-e*n));function yc(s,t,e){let n=0,i=1;const r=[s.x,s.y,s.z],a=[t.x-s.x,t.y-s.y,t.z-s.z];for(let o=0;o<3;o++)if(Math.abs(a[o])<1e-9){if(r[o]<e.min[o]||r[o]>e.max[o])return null}else{let c=(e.min[o]-r[o])/a[o],l=(e.max[o]-r[o])/a[o];if(c>l&&([c,l]=[l,c]),n=Math.max(n,c),i=Math.min(i,l),n>i)return null}return n}function Hs(s,t,e,n){for(const i of e){if(n&&n(i))continue;const r=yc(s,t,i);if(r!==null&&r>.001&&r<.999)return!0}return!1}function g0(s,t,e,n){let i=1;for(const r of e){if(n&&n(r))continue;const a=yc(s,t,r);a!==null&&a<i&&(i=a)}return i}function _0(s,t,e){for(let n=0;n<3;n++)for(const i of e){const r=Ce(s.x,i.x0,i.x1),a=Ce(s.z,i.z0,i.z1),o=s.x-r,c=s.z-a,l=o*o+c*c;if(l<t*t)if(l>1e-8){const d=Math.sqrt(l);s.x=r+o/d*t,s.z=a+c/d*t}else{const d=s.x-i.x0,f=i.x1-s.x,h=s.z-i.z0,p=i.z1-s.z,_=Math.min(d,f,h,p);_===d?s.x=i.x0-t:_===f?s.x=i.x1+t:_===h?s.z=i.z0-t:s.z=i.z1+t}}}function Tn(s,t){const e=document.createElement("canvas");e.width=s,e.height=t;const n=e.getContext("2d");return{canvas:e,ctx:n}}function ti(s){let t=s>>>0;return()=>{t=t+1831565813>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}function Kr(s,t=Math.random){const e=s.slice();for(let n=e.length-1;n>0;n--){const i=Math.floor(t()*(n+1));[e[n],e[i]]=[e[i],e[n]]}return e}function Le(s,t=.7){return new ce({color:s,roughness:t})}function ei(s,t,e){const n=new oe,i=new pt(new so(s,t,6,12),e);return i.position.y=-t/2-s*.4,i.castShadow=!0,n.add(i),n}function Tc(s,t,e,n,i){const r=new oe,a=new Se(s,40,28),o=new pt(a,i);o.scale.set(t,e,n),o.castShadow=!0,r.add(o);const{canvas:c,ctx:l}=Tn(256,256),d=new yn(c);d.colorSpace=ge;const f=new Se(s*1.006,32,24,Math.PI/2-.95,1.9,Math.PI/2-.85,1.6),h=new pt(f,new ce({map:d,transparent:!0,roughness:.6,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2}));return h.scale.set(t,e,n),h.renderOrder=2,r.add(h),{head:r,face:{canvas:c,ctx:l,tex:d,key:""}}}function lo(s,t,e,n,i){const r=`${e}|${n}|${Math.round(i*4)}`;if(s.key===r)return;s.key=r;const{ctx:a}=s;a.clearRect(0,0,256,256);const o="#39333b",c=i*10,l=t==="kid"?134:124,d=t==="kid"?36:32;a.fillStyle=o,a.strokeStyle=o,a.lineCap="round",a.fillStyle="rgba(255,120,120,0.35)",a.beginPath(),a.ellipse(66,l+30,16,10,0,0,Math.PI*2),a.fill(),a.beginPath(),a.ellipse(190,l+30,16,10,0,0,Math.PI*2),a.fill(),a.fillStyle=o;const f=v=>{if(n||e==="squint"||e==="sigh")a.lineWidth=6,a.beginPath(),a.moveTo(v-10,l),a.lineTo(v+10,l),a.stroke();else if(e==="dizzy")a.lineWidth=5,a.beginPath(),a.moveTo(v-9,l-9),a.lineTo(v+9,l+9),a.moveTo(v+9,l-9),a.lineTo(v-9,l+9),a.stroke();else{const m=e==="shock"||e==="surprised"?1.35:1;a.beginPath(),a.ellipse(v+c,l,8*m,11*m,0,0,Math.PI*2),a.fill(),a.fillStyle="#ffffff",a.beginPath(),a.arc(v+c-2,l-4,2.6,0,Math.PI*2),a.fill(),a.fillStyle=o}};f(128-d),f(128+d),a.lineWidth=t==="mom"?7:5;const h=l-26,p=(v,m)=>{a.beginPath(),e==="angry"?(a.lineWidth=9,a.moveTo(v-14*m,h-12),a.lineTo(v+14*m,h+6)):e==="nervous"||e==="sigh"?(a.moveTo(v-12*m,h+4),a.lineTo(v+12*m,h-6)):e==="shock"||e==="surprised"?(a.moveTo(v-12,h-10),a.quadraticCurveTo(v,h-18,v+12,h-10)):e==="squint"?(a.moveTo(v-13,h+4),a.lineTo(v+13,h+2)):(a.moveTo(v-12,h),a.quadraticCurveTo(v,h-6,v+12,h)),a.stroke()};p(128-d,1),p(128+d,-1);const _=l+42;switch(a.lineWidth=5,a.beginPath(),e){case"happy":case"smile":a.arc(128,_-8,16,.15*Math.PI,.85*Math.PI),a.stroke();break;case"shock":case"surprised":a.ellipse(128,_,8,11,0,0,Math.PI*2),a.fill();break;case"angry":a.fillStyle="#8a2b2b",a.ellipse(128,_+2,18,12,0,0,Math.PI*2),a.fill(),a.fillStyle="#ffffff",a.fillRect(114,_-9,28,6);break;case"nervous":a.moveTo(112,_),a.lineTo(118,_-4),a.lineTo(124,_),a.lineTo(130,_-4),a.lineTo(136,_),a.lineTo(142,_-4),a.stroke();break;case"sigh":case"squint":a.moveTo(116,_),a.lineTo(140,_),a.stroke();break;case"focus":a.moveTo(120,_),a.lineTo(136,_-1),a.stroke();break;case"dizzy":a.moveTo(114,_),a.quadraticCurveTo(122,_-8,128,_),a.quadraticCurveTo(134,_+8,142,_),a.stroke();break;default:a.arc(128,_-6,11,.2*Math.PI,.8*Math.PI),a.stroke()}s.tex.needsUpdate=!0}function x0(){const s=new oe,t=new pt(new Ne(.05,.022,.17),Le("#2b2f3a",.4));t.castShadow=!0,s.add(t);const e=new pt(new De(.008,.008,.006,10),Le("#ff4a4a",.4));e.position.set(0,.013,-.06),s.add(e);for(let n=0;n<3;n++){const i=new pt(new Ne(.03,.006,.012),Le(["#5ac8fa","#ffd23f","#7ee081"][n],.4));i.position.set(0,.013,-.02+n*.03),s.add(i)}return s}function v0(){const s=new oe,t=new pt(new Ne(.13,.025,.09),Le("#b04a7a",.5));t.castShadow=!0,s.add(t);const e=new pt(new Ne(.02,.028,.02),new ce({color:"#f2d05a",metalness:.7,roughness:.3}));return e.position.set(.055,0,0),s.add(e),s}function M0(){const s=new oe,t=new pt(new De(.008,.008,.16,6),Le("#ffcf33",.5));t.rotation.x=Math.PI/2,t.castShadow=!0,s.add(t);const e=new pt(new Yi(.008,.025,6),Le("#f1d2a6",.6));e.rotation.x=Math.PI/2,e.position.z=.092,s.add(e);const n=new pt(new De(.009,.009,.02,8),Le("#ff8fa3",.6));return n.rotation.x=Math.PI/2,n.position.z=-.09,s.add(n),s}function S0(){const s=new oe,t=new oe;s.add(t);const e=Le("#f1c49a",.6),n=Le("#ffd23f",.86),i=Le("#3f7fd9",.86),r=Le("#2a2228",.55),a=Le("#f25f5c",.6),o=.28,c=ei(.055,.16,i),l=ei(.055,.16,i);c.position.set(.075,o,0),l.position.set(-.075,o,0);for(const y of[c,l]){const A=new pt(new Se(.06,16,10),a);A.scale.set(1,.55,1.5),A.position.set(0,-o+.03,.025),A.castShadow=!0,y.add(A)}t.add(c,l);const d=new pt(new Se(.15,24,18),n);d.scale.set(1,1.08,.78),d.position.y=.43,d.castShadow=!0,t.add(d);const f=new pt(new Se(.14,20,12,0,Math.PI*2,Math.PI*.55,Math.PI*.45),i);f.scale.set(1.04,1.1,.82),f.position.y=.42,t.add(f);const h=ei(.042,.14,n),p=ei(.042,.14,n);h.position.set(.15,.53,0),p.position.set(-.15,.53,0);const _=new oe,v=new oe;for(const[y,A]of[[h,_],[p,v]]){const x=new pt(new Se(.045,14,10),e);x.position.y=-.22,x.castShadow=!0,y.add(x),A.position.set(0,-.24,.02),y.add(A)}t.add(h,p);const{head:m,face:u}=Tc(.21,1.08,.98,1,e);m.position.y=.76;const b=new pt(new Se(.218,36,20,0,Math.PI*2,0,Math.PI*.5),r);b.scale.set(1.08,1.02,1.03),b.rotation.x=-.32,b.castShadow=!0,m.add(b);const C=new pt(new Se(.08,16,10),r);C.scale.set(1.6,.6,.8),C.position.set(.05,.15,.15),C.rotation.z=.3,m.add(C);const S=new pt(new Yi(.03,.09,8),r);S.position.set(-.02,.22,-.02),S.rotation.z=.5,m.add(S);for(const y of[1,-1]){const A=new pt(new Se(.04,12,8),e);A.scale.set(.5,1,.8),A.position.set(.225*y,0,0),m.add(A)}t.add(m);const E={root:s,body:t,head:m,legL:c,legR:l,armL:h,armR:p,handL:_,handR:v,face:u,who:"kid",mood:"normal",walkPhase:0,blinkT:2,look:0,headY:.76};return lo(u,"kid","normal",!1,0),E}function b0(){const s=new oe,t=new oe;s.add(t);const e=Le("#f3c7a0",.6),n=Le("#e9546b",.86),i=Le("#34495e",.86),r=Le("#3a2a26",.5),a=Le("#7fd1c7",.6),o=.62,c=ei(.075,.42,i),l=ei(.075,.42,i);c.position.set(.1,o,0),l.position.set(-.1,o,0);for(const y of[c,l]){const A=new pt(new Se(.075,16,10),a);A.scale.set(1,.45,1.6),A.position.set(0,-o+.03,.04),A.castShadow=!0,y.add(A)}t.add(c,l);const d=new pt(new Se(.22,24,18),n);d.scale.set(1,1.25,.72),d.position.y=.88,d.castShadow=!0,t.add(d);const f=new pt(new De(.18,.24,.22,20),i);f.position.y=.66,t.add(f);const h=ei(.055,.34,n),p=ei(.055,.34,n);h.position.set(.24,1.08,0),p.position.set(-.24,1.08,0);const _=new oe,v=new oe;for(const[y,A]of[[h,_],[p,v]]){const x=new pt(new Se(.06,14,10),e);x.position.y=-.45,y.add(x),A.position.set(0,-.48,.03),y.add(A)}t.add(h,p);const{head:m,face:u}=Tc(.25,1.06,.98,1,e);m.position.y=1.38;const b=new pt(new Se(.262,36,20,0,Math.PI*2,0,Math.PI*.56),r);b.scale.set(1.07,1.02,1.04),b.rotation.x=-.4,b.castShadow=!0,m.add(b);const C=new pt(new Se(.1,20,14),r);C.position.set(0,.2,-.17),C.castShadow=!0,m.add(C);const S=new pt(new vi(.06,.018,8,20),Le("#ffd23f",.5));S.position.set(0,.16,-.12),S.rotation.x=.9,m.add(S),t.add(m);const E={root:s,body:t,head:m,legL:c,legR:l,armL:h,armR:p,handL:_,handR:v,face:u,who:"mom",mood:"normal",walkPhase:0,blinkT:3,look:0,headY:1.38};return lo(u,"mom","normal",!1,0),E}function y0(){const s=new oe,t=new pt(new vi(.025,.004,6,16),new ce({color:"#cfcfcf",metalness:.8,roughness:.3}));s.add(t);for(const n of[-.02,.02]){const i=new pt(new Se(.016,12,8),new ce({color:"#f2c94c",metalness:.75,roughness:.25}));i.position.set(n,-.035,0),s.add(i)}const e=new pt(new Ne(.012,.05,.004),new ce({color:"#c0c0c0",metalness:.8,roughness:.3}));return e.position.set(0,-.04,.01),s.add(e),s}function Ll(s){const t=new oe,e=new pt(new Ne(.26,s?.3:.32,s?.14:.03),new ce({color:"#f4f0e6",roughness:.9}));if(e.position.y=-.18,e.castShadow=!0,t.add(e),s){const i=new pt(new De(.035,.04,.2,12),new ce({color:"#4a2416",roughness:.25}));i.position.set(.05,-.02,0),t.add(i);const r=new pt(new De(.02,.02,.04,10),new ce({color:"#e94f4f",roughness:.4}));r.position.set(.05,.1,0),t.add(r)}const n=new pt(new vi(.06,.008,6,16,Math.PI),new ce({color:"#f4f0e6",roughness:.9}));return n.position.y=-.03,t.add(n),t}function Il(s,t,e,n,i,r=!1){s.blinkT-=t;let a=!1;s.blinkT<0&&(a=!0,s.blinkT<-.12&&(s.blinkT=2.5+Math.random()*2)),lo(s.face,s.who,s.mood,a,s.look);const o=e>.2;s.walkPhase+=t*(o?6+e*2.5:0);const c=o?Math.sin(s.walkPhase)*Math.min(.75,.25+e*.18):0,l=s.who==="kid",d=Math.sin(i*2.1+(l?0:1.3));if(s.body.position.set(0,0,0),s.body.rotation.set(0,0,0),s.body.scale.set(1,1,1),s.head.rotation.x=0,s.legL.rotation.set(c,0,0),s.legR.rotation.set(-c,0,0),s.armL.rotation.set(-c*.8,0,.12),s.armR.rotation.set(c*.8,0,-.12),o?s.body.position.y=Math.abs(Math.sin(s.walkPhase))*.025:s.body.scale.y=1+d*.008,n==="crouch")s.body.scale.set(1.06,.64,1.06),s.body.position.y=0,s.legL.rotation.x=c*.6-.2,s.legR.rotation.x=-c*.6-.2,s.body.rotation.x=.18;else if(n==="sitSofa"||n==="sitDesk"){const f=n==="sitSofa"?.45:.43,h=l?.28:.62;s.body.position.y=f-h+.02,s.legL.rotation.x=-1.45,s.legR.rotation.x=-1.45,s.armL.rotation.x=n==="sitDesk"?-.9:-.35,s.armR.rotation.x=n==="sitDesk"?-1+(r?Math.sin(i*18)*.12:0):-.35,n==="sitDesk"&&(s.head.rotation.x=.28)}else n==="fly"&&(s.legL.rotation.x=Math.sin(i*14)*.9,s.legR.rotation.x=-Math.sin(i*14)*.9,s.armL.rotation.set(-2.6+Math.sin(i*12)*.4,0,.5),s.armR.rotation.set(-2.6-Math.sin(i*12)*.4,0,-.5))}function Kt(s,t){s.mood=t}const Ke=s=>({who:"mom",text:s,mood:"sigh"}),te=s=>({who:"mom",text:s,mood:"squint"}),hi=s=>({who:"mom",text:s,mood:"smile"});function T0(s){return s.tvOnNow==="voice"?{flaw:"tvVoice",limit:5,open:[{who:"mom",text:"刚才是谁在说话？",mood:"surprised"}],choices:[{pts:0,kind:"lie",label:"“是……隔壁的电视！”",kidMood:"nervous",then:[{who:"tv",text:"📺 鹅侦探：嘎！"},{who:"mom",text:"隔壁的电视，在咱家客厅里响？",mood:"angry"}]},{pts:4,kind:"truth",label:"“我……看了一小会儿。”",kidMood:"nervous",effect:"tvOff",then:[Ke("先关了。来，做题。")]}]}:s.tvOnNow==="glow"?{flaw:"tvGlow",limit:5,open:[{who:"mom",text:"电视怎么还亮着？",mood:"surprised"}],choices:[{pts:0,kind:"lie",label:"“我、我在看天气预报！”",kidMood:"nervous",then:[te("静音看天气预报？还看得这么入迷？")]},{pts:4,kind:"truth",label:"“看了一小会儿……”",kidMood:"nervous",effect:"tvOff",then:[Ke("诚实是好事。先关了，做题。")]}]}:s.sawShow4?{flaw:"sawShow",limit:5,basePts:0,open:[te("电视的事等会儿说。"),{who:"mom",text:"来，这道题你要是真会，我就信你作业没落下。",mood:"normal"}]}:s.remoteInHand?{flaw:"remoteHand",limit:5,open:[{who:"mom",text:"你拿这个写第几题啊？",mood:"squint"}],choices:[{pts:3,kind:"lie",label:"（赶紧放下，换成铅笔）",kidMood:"nervous",effect:"dropRemote",then:[te("……嗯，反应倒是挺快。")]},{pts:4,kind:"truth",label:"“刚看了一小会儿……”",kidMood:"nervous",then:[Ke("行，算你老实。题会做才算数。")]}]}:s.heardVoice4?{flaw:"heardVoice",limit:5,open:[te("我刚才在门口，听见屋里有人说话。是谁啊？")],choices:[{pts:0,kind:"lie",label:"“是隔壁的电视！”",kidMood:"nervous",then:[te("哦——是吗？")]},{pts:5,kind:"lie",label:"“我在大声读题！”",kidMood:"happy",then:[te("那正好，读给我听听。")]}]}:s.sawSneak6?{flaw:"sneak",limit:5,open:[te("我一开门，你就在屋里跑什么？")],choices:[{pts:0,kind:"lie",label:"“我……去倒水了！”",kidMood:"nervous",then:[te("水呢？")]},{pts:4,kind:"truth",label:"“去看了一眼电视……”",kidMood:"nervous",then:[Ke("……先做题。")]}]}:s.notAtDesk?{flaw:"notAtDesk",limit:5,open:[te("不在书桌前写作业，站那儿干嘛呢？")],choices:[{pts:6,kind:"lie",label:"“起来活动活动！”",kidMood:"happy",then:[te("活动完了吧？坐好。")]},{pts:4,kind:"truth",label:"“我……刚看完电视。”",kidMood:"nervous",then:[Ke("先做题。")]}]}:s.sawRemote4?{flaw:"remote4",limit:5,open:[te("刚才我在门口，看见你手里攥着遥控器？")],choices:[{pts:0,kind:"lie",label:"“我、我在找钱包！”",kidMood:"nervous",then:[te("找钱包要用遥控器？")]},{pts:4,kind:"truth",label:"“看了一小会儿……”",kidMood:"nervous",then:[Ke("行，先做题。")]}]}:s.sawFlicker4?{flaw:"flicker4",limit:5,open:[te("刚才屋里一闪一闪的，是什么呀？")],choices:[{pts:2,kind:"lie",label:"“太阳照在玻璃上！”",kidMood:"happy",then:[te("下午的太阳还会变颜色？")]},{pts:4,kind:"truth",label:"“是电视……”",kidMood:"nervous",then:[Ke("……先做题。")]}]}:s.remoteOut?{flaw:"remoteOut",limit:5,open:[te("遥控器怎么不在电视柜上？")],choices:[{pts:2,kind:"lie",label:"“它自己跑的！”",kidMood:"happy",then:[te("哦，那它挺能跑啊。")]},{pts:4,kind:"truth",label:"“我刚用过……”",kidMood:"nervous",then:[Ke("先做题。")]}]}:s.pencilAway?{flaw:"pencilAway",limit:5,open:[te("铅笔还在茶几上，你拿什么写的？")],choices:[{pts:5,kind:"lie",label:"“我……心算的！”",kidMood:"happy",then:[te("那正好，心算给我看。")]},{pts:3,kind:"truth",label:"“刚刚……还没写。”",kidMood:"nervous",then:[Ke("那现在算。")]}]}:s.homeworkClosed?{flaw:"homeworkClosed",limit:5,open:[te("本子都没翻开？")],choices:[{pts:3,kind:"lie",label:"“题目我早背下来了！”",kidMood:"happy",then:[te("那你算算看。")]},{pts:3,kind:"truth",label:"“马上翻！”",kidMood:"nervous",then:[Ke("……现在就算。")]}]}:{flaw:"clean",limit:8,basePts:8,open:[{who:"mom",text:"挺认真嘛，那给我讲讲这道题。",mood:"smile"}]}}const rn={tvVoice:"回来时电视还在说话",tvGlow:"回来时电视还亮着",sawShow:"进屋拿钱包时看见电视开着",remoteHand:"你握着遥控器“写作业”",heardVoice:"在门口听见屋里有人说话",sneak:"一开门就看见你在屋里跑",notAtDesk:"你不在书桌前",remote4:"递钱包时看见你攥着遥控器",flicker4:"看见厨房玻璃上一闪一闪",remoteOut:"遥控器不在原位",pencilAway:"铅笔还躺在茶几上",homeworkClosed:"作业本没翻开"};function w0(s){return s.neighborHeard?{flaw:"q3neighbor",limit:0,open:[te("楼道里碰到隔壁阿姨，她说你家电视声音好大？")],choices:[{pts:0,kind:"lie",label:"“她听错了！”",kidMood:"nervous",then:[te("阿姨耳朵比你灵多了。")]},{pts:5,kind:"truth",label:"“我……看了一下下。”",kidMood:"nervous",then:[Ke("下次声音开小点——不对，下次不许看！")]},{pts:2,kind:"lie",label:"“那是我在练朗读！”",kidMood:"happy",then:[te("读的什么？鹅叫吗？")]}]}:s.sawReveal?{flaw:"q3culprit",limit:0,open:[{who:"mom",text:"对了，今天《毛球侦探社》大结局吧？凶手是谁啊？",mood:"smile"}],choices:[{pts:0,kind:"truth",label:"“狐猴阿环！”",kidMood:"happy",then:[te("哦——你知道得挺清楚嘛。")]},{pts:7,kind:"lie",label:"“我没看，不知道呀。”",kidMood:"nervous",then:[hi("也是，你在写作业嘛。")]},{pts:4,kind:"dodge",label:"“妈你也追这个？”",kidMood:"happy",then:[{who:"mom",text:"我……随便问问。",mood:"surprised"}]}]}:s.usedRemote?{flaw:"q3battery",limit:0,open:[te("遥控器电池是不是没电了？我昨天按着不灵。")],choices:[{pts:0,kind:"truth",label:"“好着呢！”",kidMood:"happy",then:[te("你怎么知道好着呢？")]},{pts:7,kind:"lie",label:"“我不知道呀。”",kidMood:"normal",then:[{who:"mom",text:"那回头换一对。",mood:"normal"}]},{pts:3,kind:"dodge",label:"“那我帮你换！”",kidMood:"happy",then:[te("今天怎么这么勤快？")]}]}:s.neverWatched&&s.drafts>0?{flaw:"q3egg",limit:0,open:[hi("今天这么乖？奖励你看半小时电视！")],choices:[{pts:7,kind:"truth",label:"“真的吗？！”",kidMood:"happy",effect:"egg",then:[{who:"tv",text:"📺 ♪ 毛球毛球侦探社～我们下次再见啦～"},{who:"kid",text:"大结局……已经播完了？！"}]},{pts:7,kind:"dodge",label:"“作业要紧，不看了。”",kidMood:"happy",effect:"egg",then:[hi("哟，长大了。"),{who:"tv",text:"📺 （片尾曲）全剧终，感谢收看～"},{who:"kid",text:"……还好我没看。（其实好想看）"}]}]}:s.gaveWallet?{flaw:"q3wallet",limit:0,open:[te("刚才我回来拿钱包，你在干嘛来着？")],choices:s.walletSuspect?[{pts:0,kind:"lie",label:"“在写作业呀！”",kidMood:"nervous",then:[te("写作业，屋里还一闪一闪的？")]},{pts:5,kind:"truth",label:"“在……看电视。”",kidMood:"nervous",then:[Ke("还挺老实。")]}]:[{pts:7,kind:"lie",label:"“在写作业呀！”",kidMood:"happy",then:[hi("嗯，那就好。")]},{pts:4,kind:"truth",label:"“在……看电视。”",kidMood:"nervous",then:[{who:"mom",text:"你！",mood:"angry"}]}]}:s.drafts===0?{flaw:"q3nodraft",limit:0,open:[te("作业本上怎么一个字都没有？")],choices:[{pts:2,kind:"lie",label:"“用的隐形墨水！”",kidMood:"happy",then:[te("那你现在给我显个形。")]},{pts:5,kind:"truth",label:"“还……没来得及写。”",kidMood:"nervous",then:[Ke("那就现在写。")]}]}:s.neverWatched?{flaw:"q3egg",limit:0,open:[hi("今天这么乖？奖励你看半小时电视！")],choices:[{pts:7,kind:"truth",label:"“真的吗？！”",kidMood:"happy",effect:"egg",then:[{who:"tv",text:"📺 ♪ 毛球毛球侦探社～我们下次再见啦～"},{who:"kid",text:"大结局……已经播完了？！"}]},{pts:7,kind:"dodge",label:"“作业要紧，不看了。”",kidMood:"happy",effect:"egg",then:[hi("哟，长大了。"),{who:"tv",text:"📺 （片尾曲）全剧终，感谢收看～"},{who:"kid",text:"……还好我没看。（其实好想看）"}]}]}:{flaw:"q3general",limit:0,open:[te("今天下午都干嘛了？")],choices:[{pts:7,kind:"lie",label:"“一直在写作业！”",kidMood:"happy",then:[hi("那就好。")]},{pts:4,kind:"truth",label:"“看了会儿电视……”",kidMood:"nervous",then:[Ke("下不为例。")]}]}}const E0={S:"#ff4d6d",A:"#ff9f1c",B:"#3fbf7f",C:"#4aa3ff",F:"#8e5cf7"};function Dl(s,t,e,n,i,r){let a="",o=n;for(const c of t){const l=a+c;s.measureText(l).width>i&&a?(s.fillText(a,e,o),a=c,o+=r):a=l}return a&&s.fillText(a,e,o),o+r}function A0(s){return new Promise(t=>{const e=new Image;e.onload=()=>t(e),e.onerror=()=>t(null),e.src=s})}async function R0(s){const n=document.createElement("canvas");n.width=1080,n.height=1920;const i=n.getContext("2d"),r='"Microsoft YaHei", "PingFang SC", sans-serif',a=E0[s.grade.key]??"#ff4d6d";i.fillStyle="#fffaf0",i.fillRect(0,0,1080,1920),i.strokeStyle="rgba(120,170,220,0.35)",i.lineWidth=3;for(let f=120;f<1920;f+=64)i.beginPath(),i.moveTo(0,f),i.lineTo(1080,f),i.stroke();i.strokeStyle="rgba(232,80,80,0.4)",i.beginPath(),i.moveTo(110,0),i.lineTo(110,1920),i.stroke(),i.strokeStyle="#2a2f3a",i.lineWidth=14,i.strokeRect(24,24,1032,1872),i.fillStyle="#2a2f3a",i.font=`bold 44px ${r}`,i.fillText("偷感等级",80,130),i.save(),i.translate(870,200),i.rotate(-.18),i.strokeStyle=a,i.lineWidth=14,i.beginPath(),i.arc(0,0,120,0,Math.PI*2),i.stroke(),i.fillStyle=a,i.font=`900 ${s.grade.key==="F"?130:170}px ${r}`,i.textAlign="center",i.fillText(s.grade.badge,0,s.grade.key==="F"?48:62),i.restore(),i.fillStyle=a,i.font=`900 92px ${r}`,i.fillText(s.grade.title,80,250);const o=330,c=600;if(i.fillStyle="#2a2f3a",i.fillRect(70,o-10,940,c+20),s.shot){const f=await A0(s.shot);if(f){const h=Math.max(920/f.width,c/f.height),p=920/h,_=c/h;i.drawImage(f,(f.width-p)/2,(f.height-_)/2,p,_,80,o,920,c)}}i.fillStyle="#2a2f3a",i.textAlign="center",i.font=`900 120px ${r}`,i.fillText(s.persona.code,1080/2,1080),i.fillStyle=a,i.font=`900 66px ${r}`,i.fillText(`「${s.persona.name}」`,1080/2,1180),i.fillStyle="#4d5260",i.font=`bold 38px ${r}`,i.textAlign="left";let l=Dl(i,`“${s.persona.roast}”`,110,1260,860,54);s.grade.key==="F"&&(i.fillStyle="#8e5cf7",l=Dl(i,"当前位置：近地轨道。预计明早落地。",110,l+4,860,54));let d=Math.max(l+30,1400);for(const f of s.bars)i.fillStyle="#2a2f3a",i.font=`bold 38px ${r}`,i.fillText(f.label,110,d+32),i.fillStyle="rgba(42,47,58,0.15)",i.fillRect(240,d,560,40),i.fillStyle=a,i.fillRect(240,d,560*Math.max(0,Math.min(1,f.v/f.max)),40),i.fillStyle="#2a2f3a",i.fillText(`${f.v}/${f.max}`,830,d+32),d+=66;return i.font=`bold 38px ${r}`,i.fillText(`被妈妈发现：${s.caught} 次`,110,d+40),i.textAlign="right",i.font=`900 80px ${r}`,i.fillStyle=a,i.fillText(`${s.total} 分`,970,d+56),i.textAlign="center",i.fillStyle="#2a2f3a",i.font=`bold 40px ${r}`,i.fillText("《妈，我在写作业！》测测你的偷感人格",1080/2,1840),s.practice&&(i.fillStyle="rgba(42,47,58,0.5)",i.font=`bold 30px ${r}`,i.fillText("（练习局）",1080/2,1790)),n.toDataURL("image/png")}const Fi={hw:{title:"作业线 · 妈妈布置的",max:25,icon:"✏️"},tv:{title:"追剧线 · 自己偷偷想做的",max:40,icon:"📺"},clean:{title:"灭迹线 · 妈妈要回来了！",max:10,icon:"🧹"},talk:{title:"盘问线 · 妈妈的三个问题",max:25,icon:"🗣️"}},ss=[{id:"hwOpen",group:"hw",label:"翻开作业本",pts:2},{id:"pencil",group:"hw",label:"找到能写字的笔",pts:3},{id:"draft",group:"hw",label:"把这道题写完",pts:10},{id:"wallet",group:"hw",label:"帮妈妈一个小忙",hidden:"？？？",pts:5},{id:"atDesk",group:"hw",label:"妈妈进门时坐在书桌前",pts:5},{id:"remote",group:"tv",label:"遥控器去哪了？",pts:3},{id:"channel",group:"tv",label:"看上《毛球侦探社》",pts:3},{id:"tail",group:"tv",label:"一条奇怪的尾巴",sub:!0,pts:7},{id:"audio",group:"tv",label:"证人说了什么",sub:!0,pts:8},{id:"pattern",group:"tv",label:"包裹上的图案",sub:!0,pts:8},{id:"reveal",group:"tv",label:"揭晓真凶的关键镜头",hidden:"？？？（广告之后好像有大事……）",sub:!0,pts:11},{id:"tvOff",group:"clean",label:"让电视看起来没开过",pts:4},{id:"remoteBack",group:"clean",label:"东西都放回原样",pts:4},{id:"calm",group:"clean",label:"别慌！",pts:2},{id:"q1",group:"talk",label:"第一问：现场盘问",pts:8},{id:"q2",group:"talk",label:"第二问：作业题",pts:10},{id:"q3",group:"talk",label:"第三问：妈妈的追问",pts:7}],Gs=5,Vs=30,Ws=5,C0=35;function P0(s){return s>=85?{key:"S",badge:"S",title:"最有偷感之人",momLine:"真乖。",momMood:"smile",kidMood:"happy",caption:"妈妈一转身，你对着镜头眨了眨眼。电视里的鹅侦探，好像也眨了一下。"}:s>=70?{key:"A",badge:"A",title:"两秒大师",momLine:"……嗯。",momMood:"squint",kidMood:"happy",caption:"妈妈盯着你看了整整三秒，最后走进了厨房。你瘫在椅子上，大口喘气。"}:s>=50?{key:"B",badge:"B",title:"侥幸过关",momLine:"这次先放过你。",momMood:"sigh",kidMood:"nervous",caption:"冰箱上多了一张纸条：“下周电视禁令”。"}:s>=C0?{key:"C",badge:"C",title:"被妈妈盯上了",momLine:"遥控器，归我了。",momMood:"angry",kidMood:"shock",caption:"妈妈把遥控器收进围裙口袋，还拍了拍。"}:{key:"F",badge:"飞",title:"被打飞了",momLine:"你给我——上天去反省！",momMood:"angry",kidMood:"shock",caption:""}}const L0={SC:"无痕的",SM:"蹑手蹑脚但忘关电视的",RC:"闪电般的",RM:"横冲直撞的"},I0={WL:"戏精追剧王",WT:"坦荡追剧人",HL:"嘴硬学霸",HT:"标准好孩子"},D0={WL:["你不是在看电视，你是在执行一场潜伏任务。奥斯卡欠你一座小金人。","嘴上说着「我在写作业」，眼睛从没离开过屏幕。","演技满分，良心……还在加载中。"],WT:["看了就是看了，承认得比谁都快。妈妈不知道该骂你还是夸你。","光明正大地偷看，你是第一个。","诚实是美德，但大结局是刚需。"],HL:["作业写得挺好，可你为什么还要撒谎？是习惯吗？","明明没干坏事，嘴却比谁都硬。","题做对了，借口也编好了——有备无患型人才。"],HT:["太乖了。乖到大结局都没赶上。建议明天去问同桌。","妈妈眼里的完美小孩，同学眼里的剧透受害者。","你的偷感为零，但良心值爆表。"]},U0=["电视没看，作业没写，这三分钟你到底干了啥？","你成功地什么都没做成。这也是一种天赋。","妈妈出门三分钟，你在客厅里思考人生。"];function N0(s,t){const e=s.tvPts/40>=s.hwPts/25&&s.tvPts>0?"W":"H",n=s.totalMove>.5&&s.crouchMove/s.totalMove>=.3?"S":"R",i=s.lies>=s.truths&&s.lies>0?"L":"T",r=s.cleanPts>=6?"C":"M",a=s.tvPts<8&&s.hwPts<8,o=a?U0:D0[e+i];return{code:`${n}·${e}·${i}·${r}`,letters:[n,e,i,r],name:`${L0[n+r]}${a?"发呆专家":I0[e+i]}`,roast:o[Math.abs(t)%o.length]}}const k0={S:"潜行派",R:"冲刺派",W:"追剧派",H:"学习派",L:"戏精派",T:"老实派",C:"无痕派",M:"留痕派"},Pe={starWin:[10,20],tailWin:[24,32],audioWin:[52,59],moonWin:[64,72],adWin:[140,155],revealWin:[155,163],end:176},wc=[{from:.5,to:5.5,who:"主题曲",text:"♪ 毛球毛球侦探社～有谜就要解开来～"},{from:7,to:12,who:"鹅侦探",text:"嘎！送信比赛的冠军奖杯，寄到我这儿保管啦！"},{from:13,to:18,who:"鹅侦探",text:"星星包装，红标签……先放门口，我去拿剪刀。"},{from:33,to:38,who:"鹅侦探",text:"嘎！那条尾巴有环纹！栗栗是蓬松尾巴——不是他！"},{from:41,to:46,who:"记者",text:"现场连线目击证人——蜗牛慢慢奶奶！"},{from:47,to:51,who:"蜗牛奶奶",text:"我爬得慢，可耳朵灵……"},{from:52,to:59,who:"蜗牛奶奶",text:"那人嘀咕：“冠军奖杯，归我这个送信的啦！”"},{from:60.5,to:64,who:"鹅侦探",text:"送信的？团团是烤蛋糕的——不是她！"},{from:65,to:71,who:"鹅侦探",text:"星星变月亮了……包裹被调包了！"},{from:73,to:79,who:"鹅侦探",text:"凶手，就在剩下的人之中！"},{from:88,to:93,who:"团团",text:"我一整天都在店里烤蜂蜜蛋糕！"},{from:96,to:101,who:"阿环",text:"我、我只是个送信的嘛～"},{from:104,to:110,who:"栗栗",text:"我尾巴是蓬松的，可不是我！"},{from:115,to:121,who:"鹅侦探",text:"线索都齐了……真相只有一个！"},{from:129,to:135,who:"鹅侦探",text:"广告之后，揭晓答案！"},{from:141,to:147,who:"广告",text:"老抽王酱油——一滴就上色！"},{from:148,to:154,who:"广告",text:"买酱油，就找老抽王～"},{from:156,to:160,who:"鹅侦探",text:"红标签粘在你尾巴上了——狐猴阿环！"},{from:160,to:163,who:"阿环",text:"我就是想当一回冠军嘛……"},{from:164,to:172,who:"片尾曲",text:"♪ 毛球毛球侦探社～我们下次再见啦～"}],F0=[{from:0,to:6,who:"购物台",text:"家家购物！超级榨汁机，只要九十九！"},{from:8,to:14,who:"购物台",text:"现在打电话，再送不粘锅一口！"}],Zr=["音量正常","小声","静音"];class O0{canvas;ctx;tex;on=!0;channel=0;volume=0;avg=new zt("#000000");lastDraw=-1;constructor(){const{canvas:t,ctx:e}=Tn(480,270);this.canvas=t,this.ctx=e,this.tex=new yn(t),this.tex.colorSpace=ge}lineAt(t,e){if(!this.on)return null;if(this.channel===1)return e<0||e>Pe.end+20?null:wc.find(i=>e>=i.from&&e<i.to)??null;const n=t%16;return F0.find(i=>n>=i.from&&n<i.to)??null}draw(t,e){const n=Math.floor(t*15);if(n===this.lastDraw)return;this.lastDraw=n;const i=this.ctx;i.save(),i.clearRect(0,0,480,270),this.on?this.channel===0?this.drawShop(i,t):this.drawCartoon(i,t,e):(i.fillStyle="#05070a",i.fillRect(0,0,480,270),i.fillStyle="rgba(255,255,255,0.05)",i.fillRect(30,20,120,230),this.avg.setRGB(0,0,0)),this.on&&this.channel===1&&this.drawBoard(i,e),this.on&&(i.fillStyle="rgba(0,0,0,0.35)",i.fillRect(396,10,74,26),i.fillStyle="#fff",i.font='bold 16px "Microsoft YaHei", sans-serif',i.fillText(this.channel===0?"购物台":"少儿台",404,29),this.volume===2&&(i.fillStyle="rgba(0,0,0,0.5)",i.fillRect(10,232,70,28),i.fillStyle="#ff6b6b",i.fillText("🔇 静音",16,252))),i.restore(),this.tex.needsUpdate=!0}drawShop(t,e){const n=Math.floor(e*2)%2===0;t.fillStyle=n?"#ff3d7f":"#ff9f1c",t.fillRect(0,0,480,270),t.fillStyle="#fff6d5",t.fillRect(20,50,220,200),t.fillStyle="#3ba3ff",t.fillRect(90,160,80,70),t.fillStyle="rgba(200,240,255,0.9)",t.fillRect(100,80,60,85),t.fillStyle="#ff7b00",t.fillRect(104,120+Math.sin(e*9)*6,52,40),t.fillStyle="#fff",t.font='bold 44px "Microsoft YaHei", sans-serif',t.fillText("¥99",300,150),t.font='bold 26px "Microsoft YaHei", sans-serif',t.fillText("超级榨汁机",270,100),t.fillText("立即订购!",280,210),this.avg.set(n?"#ff5f8f":"#ffab40")}bg(t,e,n){const i=t.createLinearGradient(0,0,0,270);i.addColorStop(0,e),i.addColorStop(1,n),t.fillStyle=i,t.fillRect(0,0,480,270)}goose(t,e,n,i,r,a=0){t.save(),t.translate(e,n),t.scale(i,i),t.fillStyle="#ffffff",t.beginPath(),t.ellipse(0,30,44,34,0,0,Math.PI*2),t.fill(),t.fillRect(-10,-40,22,70),t.beginPath(),t.arc(2,-48,22,0,Math.PI*2),t.fill(),t.fillStyle="#ff9f1c",t.beginPath(),t.moveTo(20,-50),t.lineTo(46,-44+Math.sin(r*10)*2),t.lineTo(20,-38),t.fill(),t.fillStyle="#222",t.beginPath(),t.arc(10,-54,4,0,Math.PI*2),t.fill(),a===1&&t.fillRect(2,-64,16,3),t.fillStyle="#8b5a2b",t.beginPath(),t.ellipse(2,-66,30,8,0,0,Math.PI*2),t.fill(),t.beginPath(),t.arc(2,-68,20,Math.PI,0),t.fill(),t.fillStyle="#ff9f1c",t.fillRect(-14,60,8,14),t.fillRect(8,60,8,14),t.restore()}box(t,e,n,i,r,a){if(t.save(),t.translate(e,n),t.scale(i,i),t.fillStyle="#d9a35b",t.fillRect(-50,-40,100,80),t.fillStyle="#b8823e",t.fillRect(-50,-6,100,12),r&&(t.fillStyle="#e8312f",t.fillRect(14,-34,30,20)),t.fillStyle="#fff3a8",a==="star"){t.beginPath();for(let o=0;o<10;o++){const c=o%2?7:16,l=-Math.PI/2+o*Math.PI/5;t.lineTo(-22+Math.cos(l)*c,18+Math.sin(l)*c)}t.fill()}else t.beginPath(),t.arc(-22,18,14,0,Math.PI*2),t.fill(),t.fillStyle="#d9a35b",t.beginPath(),t.arc(-16,13,12,0,Math.PI*2),t.fill();t.restore()}ringTail(t,e,n,i,r){t.save(),t.translate(e,n),t.rotate(r),t.scale(i,i);for(let a=0;a<9;a++)t.fillStyle=a%2?"#1d1d22":"#d8d8de",t.beginPath(),t.ellipse(a*16,Math.sin(a*.5)*6,11,13-a*.5,0,0,Math.PI*2),t.fill();t.restore()}critter(t,e,n,i,r,a=!1){t.save(),t.translate(e,n),t.scale(i,i);const o=r==="li"?"#c8742c":"#a9a9b3";r==="li"?(t.fillStyle="#d98a3d",t.beginPath(),t.ellipse(34,-10,20,40,.4,0,Math.PI*2),t.fill()):this.ringTail(t,22,20,.7,-1.1),t.fillStyle=o,t.beginPath(),t.ellipse(0,20,26,32,0,0,Math.PI*2),t.fill(),t.beginPath(),t.arc(0,-24,24,0,Math.PI*2),t.fill(),t.beginPath(),t.arc(-16,-44,8,0,Math.PI*2),t.fill(),t.beginPath(),t.arc(16,-44,8,0,Math.PI*2),t.fill(),r==="tuan"&&(t.fillStyle="#2a2a30",t.fillRect(-20,-32,40,12),t.fillStyle="#ffffff",t.fillRect(-14,-66,28,22),t.beginPath(),t.arc(0,-66,16,Math.PI,0),t.fill()),r==="huan"&&(t.fillStyle="#ffe27a",t.beginPath(),t.arc(-9,-26,6,0,Math.PI*2),t.arc(9,-26,6,0,Math.PI*2),t.fill()),t.fillStyle="#222",t.beginPath(),t.arc(-9,-26,3,0,Math.PI*2),t.arc(9,-26,3,0,Math.PI*2),t.fill(),(r==="huan"||r==="li")&&!a&&(t.fillStyle="#2f6fd1",t.fillRect(-24,-52,48,10),t.beginPath(),t.arc(0,-50,20,Math.PI,0),t.fill(),t.fillStyle="#ffd23f",t.fillRect(-6,-60,12,8)),t.restore()}drawBoard(t,e){if(e<33||e>=Pe.adWin[0])return;t.save(),t.scale(1.35,1.35),t.fillStyle="rgba(255,250,235,0.92)",t.fillRect(8,8,156,70),t.strokeStyle="#5b2c06",t.lineWidth=3,t.strokeRect(8,8,156,70),t.fillStyle="#5b2c06",t.font='bold 12px "Microsoft YaHei", sans-serif',t.fillText("嫌疑人",14,22),[["huan","阿环",!1],["tuan","团团",e>=60],["li","栗栗",e>=33]].forEach(([i,r,a],o)=>{const c=36+o*50;t.save(),t.beginPath(),t.rect(c-22,24,44,40),t.clip(),this.critter(t,c,66,.55,i),t.restore(),t.fillStyle="#2a2f3a",t.font='bold 11px "Microsoft YaHei", sans-serif',t.fillText(r,c-12,75),a?(t.strokeStyle="#e8312f",t.lineWidth=5,t.beginPath(),t.moveTo(c-16,30),t.lineTo(c+16,62),t.moveTo(c+16,30),t.lineTo(c-16,62),t.stroke()):e>=60&&(t.fillStyle="#e8312f",t.font="bold 22px sans-serif",t.fillText("?",c+10,38))}),t.restore()}snail(t,e,n,i,r){t.save(),t.translate(e,n),t.scale(i,i),t.fillStyle="#b9d98a",t.beginPath(),t.ellipse(-10,40,90,22,0,0,Math.PI*2),t.fill(),t.beginPath(),t.ellipse(-80,0,22,48,-.2,0,Math.PI*2),t.fill(),t.strokeStyle="#b9d98a",t.lineWidth=6,t.beginPath(),t.moveTo(-90,-40),t.lineTo(-104,-76),t.moveTo(-72,-40),t.lineTo(-64,-78),t.stroke(),t.fillStyle="#222",t.beginPath(),t.arc(-104,-78,6,0,Math.PI*2),t.arc(-64,-80,6,0,Math.PI*2),t.fill(),t.strokeStyle="#5b2c06",t.lineWidth=3,t.beginPath(),t.arc(-90,-6,9,0,Math.PI*2),t.arc(-68,-8,9,0,Math.PI*2),t.stroke(),t.fillStyle="#c97b3c",t.beginPath(),t.arc(16,-10,54,0,Math.PI*2),t.fill(),t.strokeStyle="#8a4a1e",t.lineWidth=7,t.beginPath();for(let a=0;a<Math.PI*5;a+=.2){const o=46-a*2.8;t.lineTo(16+Math.cos(a+r*.3)*o,-10+Math.sin(a+r*.3)*o)}t.stroke(),t.restore()}drawCartoon(t,e,n){if(n<0){this.bg(t,"#6c5ce7","#a29bfe"),t.fillStyle="#fff",t.font='bold 26px "Microsoft YaHei", sans-serif',t.fillText("即将播出",186,90),t.font='bold 34px "Microsoft YaHei", sans-serif',t.fillText("《毛球侦探社》大结局",76,145),t.font='bold 56px "Microsoft YaHei", sans-serif',t.fillText(String(Math.ceil(-n)),214,220),this.avg.set("#8a7cf0");return}if(n<6){this.bg(t,"#ffb347","#ffcc33"),this.goose(t,120,150,1.1,e),t.fillStyle="#5b2c06",t.font='bold 40px "Microsoft YaHei", sans-serif',t.fillText("毛球侦探社",220,120),t.font='bold 28px "Microsoft YaHei", sans-serif',t.fillStyle="#e8312f",t.fillText("大结局",290,170),this.avg.set("#ffbe40");return}if(n<24){this.bg(t,"#8fd3ff","#d9f3ff"),t.fillStyle="#7bc96f",t.fillRect(0,210,480,60),t.fillStyle="#c0392b",t.fillRect(330,60,120,150),t.fillStyle="#7f2a1f",t.fillRect(370,120,40,90),n>=Pe.starWin[0]&&n<Pe.starWin[1]?(this.box(t,220,140,2,!0,"star"),this.goose(t,420,190,.8,e),t.fillStyle="#5b2c06",t.font='bold 22px "Microsoft YaHei", sans-serif',t.fillText("🏆 内有：冠军奖杯",120,40)):(this.goose(t,140+Math.min(n-6,4)*10,160,.95,e),this.box(t,300,196,.7,!0,"star")),this.avg.set("#a9dcf0");return}if(n<32){this.bg(t,"#1c2a4a","#2e3f66"),t.fillStyle="#3d2b1f",t.fillRect(0,210,480,60);const i=(n-24)/8;this.box(t,230,170,1.2,i<.45,"star"),t.fillStyle="rgba(0,0,0,0.55)",t.beginPath(),t.ellipse(120+i*120,90,70,110,0,0,Math.PI*2),t.fill(),i>.35&&(t.fillStyle="#e8312f",t.fillRect(260+(i-.35)*260,120-(i-.35)*80,36,24)),this.ringTail(t,-40+i*420,220,1.3,-.15),this.avg.set("#2a3a5e");return}if(n<40){this.bg(t,"#8fd3ff","#d9f3ff"),t.fillStyle="#7bc96f",t.fillRect(0,210,480,60),this.goose(t,170,160,1.1,e,1),this.box(t,330,190,.9,!1,"star"),t.fillStyle="#e8312f",t.font="bold 60px sans-serif",t.fillText("？！",210,70),this.avg.set("#a9dcf0");return}if(n<60){this.bg(t,"#ffe0b2","#ffcc80"),t.fillStyle="#7bc96f",t.fillRect(0,230,480,40),this.snail(t,250,180,1,e),t.fillStyle="#333",t.fillRect(400,120,14,110),t.beginPath(),t.arc(407,112,18,0,Math.PI*2),t.fill(),t.fillStyle="#e8312f",t.fillRect(176,14,110,30),t.fillStyle="#fff",t.font='bold 20px "Microsoft YaHei", sans-serif',t.fillText("现场连线",188,36),this.avg.set("#ffd59a");return}if(n<64){this.bg(t,"#fff3b0","#ffe066"),this.goose(t,240,170,1.2,e,1),t.fillStyle="#fff",t.beginPath(),t.arc(330,60,26,0,Math.PI*2),t.fill(),t.fillStyle="#ffd23f",t.beginPath(),t.arc(330,60,16,0,Math.PI*2),t.fill(),this.avg.set("#ffe680");return}if(n<72){this.bg(t,"#d1c4e9","#b39ddb"),this.box(t,240,140,2,!1,"moon"),t.fillStyle="#4a148c",t.font='bold 34px "Microsoft YaHei", sans-serif',t.fillText("空的！被调包了！",200,250),this.avg.set("#c0b0e0");return}if(n<86){this.bg(t,"#263238","#455a64"),t.fillStyle="rgba(255,255,200,0.25)";for(const i of[110,240,370])t.beginPath(),t.moveTo(i-30,0),t.lineTo(i+30,0),t.lineTo(i+70,270),t.lineTo(i-70,270),t.fill();this.critter(t,110,170,1.15,"tuan"),this.critter(t,240,170,1.15,"huan"),this.critter(t,370,170,1.15,"li"),this.avg.set("#55656c");return}if(n<140){const i=Math.floor((n-86)/9)%4;if(i===0)this.bg(t,"#ffe4ec","#ffc2d4"),t.fillStyle="#f7b267",t.fillRect(260,150,160,80),t.fillStyle="#fff",t.fillRect(260,140,160,14),this.critter(t,160,170,1.1,"tuan"),this.avg.set("#ffd0dc");else if(i===1){this.bg(t,"#c5f0c5","#8fdc8f");const r=n*60%600-100;this.critter(t,r,180,.9,"huan"),this.critter(t,r-120,180,.9,"li"),t.fillStyle="#fff",t.fillRect(r+30,140,24,16),this.avg.set("#a8e4a8")}else i===2?(this.bg(t,"#b3e5fc","#81d4fa"),this.goose(t,200,160,1.15,e),t.strokeStyle="#6d4c41",t.lineWidth=6,t.beginPath(),t.arc(300,110,30,0,Math.PI*2),t.stroke(),t.beginPath(),t.moveTo(320,132),t.lineTo(350,170),t.stroke(),this.avg.set("#9edcf8")):(this.bg(t,"#263238","#37474f"),t.fillStyle="#ffd23f",t.font='bold 36px "Microsoft YaHei", sans-serif',t.fillText("真相只有一个！",110,150),this.avg.set("#3d4a52"));return}if(n<Pe.adWin[1]){this.bg(t,"#e53935","#b71c1c");const i=Math.abs(Math.sin(e*4))*20;t.fillStyle="#3e1d0f",t.fillRect(200,80-i,70,150),t.fillRect(220,50-i,30,34),t.fillStyle="#ffd23f",t.fillRect(205,130-i,60,50),t.fillStyle="#b71c1c",t.font='bold 22px "Microsoft YaHei", sans-serif',t.fillText("老抽王",203,163-i),t.fillStyle="#fff",t.font='bold 34px "Microsoft YaHei", sans-serif',t.fillText("广告",20,50),t.fillText("一滴就上色！",300,230),t.fillStyle="rgba(255,255,255,0.8)",t.font='bold 18px "Microsoft YaHei", sans-serif',t.fillText(`广告剩余 ${Math.ceil(Pe.adWin[1]-n)} 秒`,330,30),this.avg.set("#d83030");return}if(n<Pe.revealWin[1]){const i=(n-Pe.revealWin[0])/8;this.bg(t,"#ffeb3b","#ff9800"),t.fillStyle="rgba(255,255,255,0.5)";for(let r=0;r<12;r++){const a=r/12*Math.PI*2+e*.5;t.beginPath(),t.moveTo(240,150),t.lineTo(240+Math.cos(a)*400,150+Math.sin(a)*400),t.lineTo(240+Math.cos(a+.2)*400,150+Math.sin(a+.2)*400),t.fill()}i<.35?(t.fillStyle="#6d4c41",t.beginPath(),t.ellipse(240,180,60,80,0,0,Math.PI*2),t.fill(),t.beginPath(),t.ellipse(240,80,56,16,0,0,Math.PI*2),t.fill(),t.beginPath(),t.arc(240,78,36,Math.PI,0),t.fill(),this.goose(t,420,190,.8,e)):(this.critter(t,230,170,1.6,"huan",!0),t.fillStyle="#e8312f",t.fillRect(296,176,34,22),t.fillStyle="#6d4c41",t.beginPath(),t.ellipse(240+(i-.35)*300,40-(i-.35)*160,40,12,.6,0,Math.PI*2),t.fill(),this.goose(t,420,190,.8,e,1),t.fillStyle="rgba(232,49,47,0.92)",t.fillRect(20,226,250,36),t.fillStyle="#fff",t.font='bold 24px "Microsoft YaHei", sans-serif',t.fillText("真凶：狐猴阿环！",34,252)),this.avg.set("#ffc430");return}if(n<Pe.end){this.bg(t,"#1a237e","#3949ab"),t.fillStyle="#fff",t.font='bold 40px "Microsoft YaHei", sans-serif',t.fillText("全剧终",180,110),t.font='20px "Microsoft YaHei", sans-serif',t.fillText("感谢收看《毛球侦探社》",135,160),this.goose(t,240,250-Math.min(n-163,6)*6,.6,e),this.avg.set("#2a348e");return}this.bg(t,"#4fc3f7","#0288d1"),t.fillStyle="#fff",t.font='bold 32px "Microsoft YaHei", sans-serif',t.fillText("天气预报：晴",140,140),t.beginPath(),t.arc(240,200,30,0,Math.PI*2),t.fillStyle="#ffd23f",t.fill(),this.avg.set("#40b0e8")}}function bt(s,t,e,n){const i=document.createElement(s);return t&&(i.className=t),n&&(i.id=n),e.append(i),i}class z0{ui;handlers=new Map;tasksBtn;tasksPanel;tasksBody;pops;howto;intro;introText;introSkip;goal;bonusBox;ending;card;titleBest;actTitle;objective;captions;tvsub;prompts;special;remotePanel;tvStatus;crouchBtn;progress;progressBar;progressLabel;momBubble;kidBubble;toast;title;dialog;dialogWho;dialogText;dialogChoices;quiz;quizQ;quizDraft;quizOpts;quizTimer;quizTimerBar;launchSkip;launchText;ledger;gameover;help;visionLabel;joy;joyKnob;toastTimer=0;momBubbleTimer=0;kidBubbleTimer=0;constructor(t){this.ui=t;const e=t.layer("hud"),n=t.layer("panel"),i=t.layer("modal"),r=t.layer("toast");e.classList.add("zk-hud"),this.tasksBtn=bt("button","zk-btn zk-tasksbtn",e,"btn-tasks"),this.tasksBtn.textContent="📋 清单",this.tasksBtn.style.display="none",this.pops=bt("div","zk-pops",e,"score-pops");const a=bt("div","zk-top",e);this.actTitle=bt("div","zk-act",a,"hud-act"),this.objective=bt("div","zk-obj",a,"hud-objective");const o=bt("div","zk-topright",e),c=bt("button","zk-btn zk-small",o,"btn-help");c.textContent="操作说明";const l=bt("button","zk-btn zk-small",o,"btn-restart");l.textContent="↻ 重开本关",this.captions=bt("div","zk-captions",e,"captions"),this.tvsub=bt("div","zk-tvsub",e,"tv-sub"),this.prompts=bt("div","zk-prompts",e,"prompts"),this.special=bt("button","zk-btn zk-special",e,"btn-special"),this.special.style.display="none",this.remotePanel=bt("div","zk-remote",e,"remote-panel"),this.tvStatus=bt("div","zk-tvstatus",this.remotePanel,"tv-status");const d=bt("div","zk-rrow",this.remotePanel);for(const[y,A]of[["btn-power","R 电源"],["btn-channel","T 换台"],["btn-volume","V 音量"]]){const x=bt("button","zk-btn zk-rbtn",d,y);x.textContent=A}this.crouchBtn=bt("button","zk-btn zk-crouch",e,"btn-crouch"),this.crouchBtn.textContent="C 蹲下",this.progress=bt("div","zk-progress",e,"progress"),this.progressLabel=bt("div","zk-plabel",this.progress);const f=bt("div","zk-pbar",this.progress);this.progressBar=bt("div","zk-pfill",f),this.progress.style.display="none",this.momBubble=bt("div","zk-bubble zk-mom",e,"bubble-mom"),this.kidBubble=bt("div","zk-bubble zk-kid",e,"bubble-kid"),this.visionLabel=bt("div","zk-vision",e,"vision-label"),this.visionLabel.textContent="黄色区域 = 妈妈的视线范围（只教这一次）",this.visionLabel.style.display="none",this.joy=bt("div","zk-joy",e,"joystick"),this.joyKnob=bt("div","zk-joyknob",this.joy),this.joy.style.display="none",this.toast=bt("div","zk-toast",r,"toast"),this.title=bt("div","zk-overlay zk-title",i,"title-screen");const h=["妈","，","我","在","写","作","业","！"];this.title.innerHTML=`
      <div class="zk-tbg">
        <img src="${bc}" alt="" draggable="false" />
        <div class="zk-tclock"><i class="h"></i><i class="m"></i><b></b></div>
        <div class="zk-tsun"></div>
        <div class="zk-ttv"></div>
      </div>
      <div class="zk-tshade"></div>
      <div class="zk-tlogo">${h.map((y,A)=>`<span class="c${A}" style="animation-delay:${(A*.12).toFixed(2)}s">${y}</span>`).join("")}</div>
      <div class="zk-tribbon">第一关 · 妈妈下楼买酱油</div>`;const p=bt("div","zk-tact",this.title);bt("div","zk-ttag",p).textContent="妈妈下楼买酱油，你只有三分钟。";const _=bt("button","zk-btn zk-big zk-tstart",p,"btn-start");_.textContent="开始游戏";const v=bt("button","zk-btn zk-small",p,"btn-title-howto");v.textContent="操作说明",this.titleBest=bt("div","zk-titlebest",p,"title-best"),this.dialog=bt("div","zk-dialog",n,"dialog"),this.dialogWho=bt("div","zk-dwho",this.dialog),this.dialogText=bt("div","zk-dtext",this.dialog),this.dialogChoices=bt("div","zk-dchoices",this.dialog),this.dialog.style.display="none",this.quiz=bt("div","zk-overlay zk-quizwrap",i,"quiz");const m=bt("div","zk-card zk-quiz",this.quiz);this.quizQ=bt("div","zk-qq",m,"quiz-question"),this.quizDraft=bt("div","zk-qdraft",m,"quiz-draft"),this.quizOpts=bt("div","zk-qopts",m,"quiz-options"),this.quizTimer=bt("div","zk-qtimer",m,"quiz-timer");const u=bt("div","zk-pbar zk-qbar",m);this.quizTimerBar=bt("div","zk-pfill",u),this.quiz.style.display="none",this.launchText=bt("div","zk-launchtext",n,"launch-text"),this.launchText.style.display="none",this.launchSkip=bt("button","zk-btn zk-skip",i,"btn-launch-skip"),this.launchSkip.textContent="跳过 ⏭",this.launchSkip.style.display="none",this.ledger=bt("div","zk-overlay",i,"ledger"),this.ledger.style.display="none",this.gameover=bt("div","zk-overlay",i,"gameover"),this.gameover.style.display="none",this.howto=bt("div","zk-overlay",i,"howto"),this.howto.style.display="none",this.intro=bt("button","zk-intro",n,"btn-intro-next"),this.introText=bt("div","zk-introtext",this.intro,"intro-text");const b=bt("div","zk-introhint",this.intro);b.textContent="点击 / 空格 继续",this.intro.style.display="none",this.introSkip=bt("button","zk-btn zk-small zk-introskip",i,"btn-intro-skip"),this.introSkip.textContent="跳过全部 ⏭",this.introSkip.style.display="none",this.goal=bt("div","zk-overlay",i,"goal"),this.goal.innerHTML=`<div class="zk-card zk-goal">
      <div class="zk-gtitle">妈妈回来之前，你要：</div>
      <div class="zk-grow"><span>📺</span><div><b>看完大结局</b><br/><small>搞清楚谁是真凶</small></div></div>
      <div class="zk-grow"><span>✏️</span><div><b>写完作业</b><br/><small>妈妈回来要检查，还要提问</small></div></div>
      <div class="zk-grow"><span>🤫</span><div><b>别留下破绽</b><br/><small>妈妈眼睛很尖，耳朵也很灵</small></div></div>
      <p>妈妈回家后会盘问你，最后按你的表现打分。<br/>分数太低……你会被妈妈<b class="zk-red">一巴掌拍上天</b>。<span class="zk-flyicon">🚀</span></p>
      <p class="zk-dim">按 <b>Tab</b> 或左上角 📋 随时查看任务清单 · 听见钥匙铃铛 <b>叮、叮</b> 就是妈妈真的回来了</p>
      <button class="zk-btn zk-big" id="btn-goal-ok">知道了，开始看家！</button></div>`,this.goal.style.display="none",this.bonusBox=bt("div","zk-overlay",i,"bonus-q"),this.bonusBox.style.display="none",this.ending=bt("div","zk-ending",n,"ending"),this.ending.style.display="none",this.card=bt("div","zk-overlay zk-cardwrap",i,"card"),this.card.style.display="none",this.tasksPanel=bt("div","zk-taskpanel",n,"tasks-panel");const C=bt("div","zk-tphead",this.tasksPanel);C.innerHTML="<b>📋 任务清单</b>";const S=bt("button","zk-btn zk-small",C,"btn-tasks-close");S.textContent="收起 Tab",this.tasksBody=bt("div","zk-tpbody",this.tasksPanel,"tasks-body"),this.tasksPanel.style.display="none",this.help=bt("div","zk-overlay",i,"help"),this.help.innerHTML=`<div class="zk-card zk-help">
      <h2>操作说明</h2>
      <table>
        <tr><td>移动</td><td>WASD / 方向键（手机：左下摇杆）</td></tr>
        <tr><td>转镜头</td><td>按住鼠标拖动（手机：右半屏拖动）</td></tr>
        <tr><td>互动</td><td>E / F，或点屏幕下方的按钮</td></tr>
        <tr><td>蹲下/起身</td><td>C</td></tr>
        <tr><td>遥控器</td><td>R 电源 · T 换台 · V 音量（正常→小声→静音）</td></tr>
        <tr><td>答题</td><td>1 / 2 / 3 或点击</td></tr>
      </table>
      <p class="zk-dim">一只手只能拿一样东西。妈妈只会追问她亲眼看到、亲耳听到的事。</p>
      </div>`;const E=bt("button","zk-btn",this.help.firstElementChild,"btn-help-close");E.textContent="知道了",this.help.style.display="none",t.root.addEventListener("click",y=>{const A=y.target.closest("button");if(!A||!A.id)return;y.stopPropagation();const x=this.handlers.get(A.id);x&&x()}),t.root.addEventListener("pointerdown",y=>{y.target.closest("button")&&y.stopPropagation()})}on(t,e){this.handlers.set(t,e)}trigger(t){const e=this.handlers.get(t);return e&&e(),!!e}popScore(t,e=!1){const n=bt("div",`zk-pop${e?" zk-popbad":""}`,this.pops);n.textContent=t,n.dataset.life="2.6",this.tasksBtn.classList.remove("zk-shake"),this.tasksBtn.offsetWidth,this.tasksBtn.classList.add("zk-shake")}setHTML(t,e){t.dataset.sig!==e&&(t.dataset.sig=e,t.innerHTML=e)}setText(t,e){t.textContent!==e&&(t.textContent=e)}setPrompts(t){const e=t.map(n=>`${n.id}|${n.key}|${n.label}|${n.disabled?1:0}`).join(";");if(this.prompts.dataset.sig!==e){this.prompts.dataset.sig=e,this.prompts.innerHTML="";for(const n of t){const i=bt("button",`zk-btn zk-prompt${n.disabled?" zk-disabled":""}`,this.prompts,n.id);i.innerHTML=`<span class="zk-key">${n.key}</span>${n.label}`}}}caption(t,e="hall",n=4){const i=bt("div",`zk-cap zk-cap-${e}`,this.captions);for(i.textContent=t,i.dataset.life=String(n);this.captions.children.length>4;)this.captions.firstElementChild?.remove()}updateCaptions(t){for(const e of Array.from(this.captions.children)){const n=Number(e.dataset.life)-t;e.dataset.life=String(n),n<.6&&(e.style.opacity=String(Math.max(0,n/.6))),n<=0&&e.remove()}}clearCaptions(){this.captions.innerHTML=""}showToast(t,e=2.5){this.toast.textContent=t,this.toast.style.opacity="1",this.toastTimer=e}sayMom(t,e=3.5){this.momBubble.textContent=t,this.momBubbleTimer=e}sayKid(t,e=2.5){this.kidBubble.textContent=t,this.kidBubbleTimer=e}clearBubbles(){this.momBubbleTimer=0,this.kidBubbleTimer=0}toLogical(t,e){const n=this.ui.logical;return{x:(t-n.offsetX)/n.scale,y:(e-n.offsetY)/n.scale}}placeBubble(t,e,n,i){if(!i){t.style.display="none";return}const r=this.toLogical(e,n);t.style.display="block";const a=this.ui.logical.logicW,o=Math.max(200,Math.min(a-200,r.x)),c=Math.max(250,r.y);t.style.left=`${o}px`,t.style.top=`${c}px`}tick(t,e,n){this.updateCaptions(t);for(const i of Array.from(this.pops.children)){const r=Number(i.dataset.life)-t;i.dataset.life=String(r),r<=0&&i.remove()}this.toastTimer>0&&(this.toastTimer-=t,this.toastTimer<=0&&(this.toast.style.opacity="0")),this.momBubbleTimer-=t,this.kidBubbleTimer-=t,this.placeBubble(this.momBubble,e.x,e.y,this.momBubbleTimer>0&&e.vis),this.placeBubble(this.kidBubble,n.x,n.y,this.kidBubbleTimer>0&&n.vis)}}const rs=new L;function an(s,t,e,n,i,r){const a=2*Math.PI*i/4,o=Math.max(r-2*i,0),c=Math.PI/4;rs.copy(t),rs[n]=0,rs.normalize();const l=.5*a/(a+o),d=1-rs.angleTo(s)/c;return Math.sign(rs[e])===1?d*l:o/(a+o)+l+l*(1-d)}class co extends Ne{constructor(t=1,e=1,n=1,i=2,r=.1){const a=i*2+1;if(r=Math.min(t/2,e/2,n/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:i,radius:r},a===1)return;const o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;const c=new L,l=new L,d=new L(t,e,n).divideScalar(2).subScalar(r),f=this.attributes.position.array,h=this.attributes.normal.array,p=this.attributes.uv.array,_=f.length/6,v=new L,m=.5/a;for(let u=0,b=0;u<f.length;u+=3,b+=2)switch(c.fromArray(f,u),l.copy(c),l.x-=Math.sign(l.x)*m,l.y-=Math.sign(l.y)*m,l.z-=Math.sign(l.z)*m,l.normalize(),f[u+0]=d.x*Math.sign(c.x)+l.x*r,f[u+1]=d.y*Math.sign(c.y)+l.y*r,f[u+2]=d.z*Math.sign(c.z)+l.z*r,h[u+0]=l.x,h[u+1]=l.y,h[u+2]=l.z,Math.floor(u/_)){case 0:v.set(1,0,0),p[b+0]=an(v,l,"z","y",r,n),p[b+1]=1-an(v,l,"y","z",r,e);break;case 1:v.set(-1,0,0),p[b+0]=1-an(v,l,"z","y",r,n),p[b+1]=1-an(v,l,"y","z",r,e);break;case 2:v.set(0,1,0),p[b+0]=1-an(v,l,"x","z",r,t),p[b+1]=an(v,l,"z","x",r,n);break;case 3:v.set(0,-1,0),p[b+0]=1-an(v,l,"x","z",r,t),p[b+1]=1-an(v,l,"z","x",r,n);break;case 4:v.set(0,0,1),p[b+0]=1-an(v,l,"x","y",r,t),p[b+1]=1-an(v,l,"y","x",r,e);break;case 5:v.set(0,0,-1),p[b+0]=an(v,l,"x","y",r,t),p[b+1]=1-an(v,l,"y","x",r,e);break}}static fromJSON(t){return new co(t.width,t.height,t.depth,t.segments,t.radius)}}const fe={sofaSit:new L(-1.78,0,-1),sofaStand:new L(-2.5,0,-1),chair:new L(-4.5,0,3.72),chairStand:new L(-4.5,0,3.05),momOutside:new L(7.2,0,1),tvScreen:new L(-5.83,1.15,-1),kidStart:new L(-2.2,0,2.6)},Xs={remote:{crack:new L(-1.66,.43,-1.75),home:new L(-5.66,.47,.12),table:new L(-3.15,.445,-1.05),desk:new L(-4.98,.775,4.5)},wallet:{table:new L(-3.5,.445,-1.38)},pencil:{table:new L(-3,.44,-.58),desk:new L(-4.18,.775,4.48)}},Ul=new Map;function Lt(s,t=.7,e={}){const n=`${s}|${t}|${JSON.stringify(e)}`;let i=Ul.get(n);return i||(i=new ce({color:s,roughness:t,metalness:0,...e}),Ul.set(n,i)),i}function qs(s,t,e,n){const{canvas:i,ctx:r}=Tn(512,512),a=ti(n),o=512/e;for(let l=0;l<e;l++){const d=.9+a()*.18;r.fillStyle=s,r.globalAlpha=1,r.fillRect(l*o,0,o,512),r.fillStyle=`rgba(255,255,255,${(d-1)*1.2})`,d>1||(r.fillStyle=`rgba(60,30,10,${(1-d)*1.4})`),r.fillRect(l*o,0,o,512),r.strokeStyle=t;for(let h=0;h<7;h++){r.globalAlpha=.08+a()*.08,r.lineWidth=1+a()*1.5;const p=l*o+a()*o,_=8+a()*11;r.beginPath();for(let v=0;v<=512;v+=8){const m=p+Math.sin(v/512*_+h)*3;v===0?r.moveTo(m,v):r.lineTo(m,v)}r.stroke()}r.globalAlpha=.5,r.fillStyle=t,r.fillRect(l*o,0,2,512);const f=a()*512;r.fillRect(l*o,f,o,2)}r.globalAlpha=1;const c=new yn(i);return c.colorSpace=ge,c.wrapS=c.wrapT=Vi,c.anisotropy=4,c}function Nl(s,t){const{canvas:e,ctx:n}=Tn(128,128),i=ti(t);n.fillStyle=s,n.fillRect(0,0,128,128);for(let a=0;a<128;a+=2)n.fillStyle=`rgba(255,255,255,${.03+i()*.03})`,n.fillRect(0,a,128,1);for(let a=0;a<128;a+=2)n.fillStyle=`rgba(0,0,0,${.03+i()*.03})`,n.fillRect(a,0,1,128);const r=new yn(e);return r.colorSpace=ge,r.wrapS=r.wrapT=Vi,r.repeat.set(4,4),r}function B0(){const{canvas:s,ctx:t}=Tn(256,256),e=ti(7);for(let i=0;i<4;i++)for(let r=0;r<4;r++){const a=228+Math.floor(e()*14);t.fillStyle=`rgb(${a},${a-6},${a-16})`,t.fillRect(r*64,i*64,64,64)}t.fillStyle="rgba(150,140,120,0.6)";for(let i=0;i<=4;i++)t.fillRect(i*64-1,0,2,256),t.fillRect(0,i*64-1,256,2);const n=new yn(s);return n.colorSpace=ge,n.wrapS=n.wrapT=Vi,n}function H0(s){const t=new oe;s.add(t);const e=[],n=[];function i(nt,J,R,tt,H,et,it,Z=.03,mt={}){const ft=Math.min(Z,nt/2-.001,J/2-.001,R/2-.001),Gt=ft>.004?new co(nt,J,R,2,ft):new Ne(nt,J,R),Bt=new pt(Gt,tt);return Bt.position.set(H,et+J/2,it),Bt.castShadow=mt.shadow??!0,Bt.receiveShadow=mt.receive??!0,(mt.parent??t).add(Bt),Bt}function r(nt,J,R,tt,H,et,it){n.push({min:[nt,J,R],max:[tt,H,et],tag:it})}function a(nt,J,R,tt){e.push({x0:nt,z0:J,x1:R,z1:tt})}const o=qs("#c98f55","#7a4a24",8,3);o.repeat.set(4,3.4);const c=new ce({map:o,roughness:.62}),l=new pt(new Ye(8,10),c);l.rotation.x=-Math.PI/2,l.position.set(-2,0,0),l.receiveShadow=!0,t.add(l);const d=B0();d.repeat.set(4,8);const f=new pt(new Ye(4,10),new ce({map:d,roughness:.4}));f.rotation.x=-Math.PI/2,f.position.set(4,0,0),f.receiveShadow=!0,t.add(f);const h=2.8,p=.12,_=Lt("#f6ecd8",.85),v=Lt("#9fd6c6",.85),m=Lt("#f7dcc4",.85),u=Lt("#e8f1f0",.8);function b(nt,J,R,tt,H,et=0,it=h){const Z=Math.max(R-nt,p),mt=Math.max(tt-J,p),ft=(nt+R)/2,Gt=(J+tt)/2;i(Z,it-et,mt,H,ft,et,Gt,.01),r(ft-Z/2,et,Gt-mt/2,ft+Z/2,it,Gt+mt/2,"wall")}b(-6,-5.06,2,-4.94,_),b(2,-5.06,6,-4.94,u),b(-6.06,-5,-5.94,5,v),b(5.94,-5,6.06,.5,m),b(5.94,1.5,6.06,5,m),b(5.94,.5,6.06,1.5,m,2.12,h),b(-6,4.94,-5.5,5.06,_),b(-5.5,4.94,-3.5,5.06,_,0,.85),b(-5.5,4.94,-3.5,5.06,_,2.2,h),b(-3.5,4.94,-2.6,5.06,_),b(-2.6,4.94,-.6,5.06,_,0,.85),b(-2.6,4.94,-.6,5.06,_,2.2,h),b(-.6,4.94,6,5.06,_),b(1.94,-5,2.06,-.6,u),b(2,-.66,3,-.54,m),b(4.4,-.66,6,-.54,m),b(3,-.66,4.4,-.54,m,2.12,h),b(1.94,2.6,2.06,5,_),b(2,2.54,6,2.66,m),a(2,-5,6,-.54),a(1.94,2.54,6,5),a(-6.2,-5.2,6.2,-4.94),a(-6.2,4.94,6.2,5.2),a(-6.2,-5.2,-5.94,5.2),a(5.94,-5.2,6.2,5.2);const C=Lt("#b07a4e",.6);i(7.9,.1,.02,C,-2,0,-4.93,.005,{shadow:!1}),i(.02,.1,9.9,C,-5.93,0,0,.005,{shadow:!1});const S=new Fn({colorWrite:!1,depthWrite:!1}),E=new pt(new Ne(12.6,.1,10.6),S);E.position.set(0,h+.05,0),E.castShadow=!0,E.renderOrder=-1,t.add(E);const y=Lt("#ffffff",.4);function A(nt,J){const R=(nt+J)/2,tt=J-nt;i(tt+.1,.06,.26,y,R,.82,4.96,.02),i(tt,.06,.1,y,R,2.17,5,.01),i(.07,1.35,.1,y,nt+.035,.85,5,.01),i(.07,1.35,.1,y,J-.035,.85,5,.01),i(.05,1.35,.08,y,R,.85,5,.01),i(tt,.05,.08,y,R,1.5,5,.01);const H=new pt(new Ye(tt,1.35),new ce({color:"#dff3ff",transparent:!0,opacity:.12,roughness:.1}));H.position.set(R,1.525,5.02),H.rotation.y=Math.PI,t.add(H);const et=Lt("#f2a7a0",.9);i(.35,1.7,.08,et,nt-.12,.55,4.82,.04),i(.35,1.7,.08,et,J+.12,.55,4.82,.04)}A(-5.5,-3.5),A(-2.6,-.6);{const{canvas:nt,ctx:J}=Tn(1024,256),R=J.createLinearGradient(0,0,0,256);R.addColorStop(0,"#7cc4f2"),R.addColorStop(.7,"#cfeefe"),R.addColorStop(1,"#e9f7ff"),J.fillStyle=R,J.fillRect(0,0,1024,256);const tt=ti(11);for(let it=0;it<14;it++){const Z=50+tt()*90,mt=60+tt()*120,ft=tt()*1024;J.fillStyle=["#e7d7c6","#d9e2e8","#f1e3d3","#cfd8de"][it%4],J.fillRect(ft,256-mt,Z,mt),J.fillStyle="rgba(120,150,170,0.5)";for(let Gt=256-mt+10;Gt<246;Gt+=18)for(let Bt=ft+8;Bt<ft+Z-10;Bt+=16)J.fillRect(Bt,Gt,8,9)}for(let it=0;it<18;it++)J.fillStyle=it%2?"#5f9e4c":"#78b35a",J.beginPath(),J.arc(tt()*1024,250,30+tt()*30,0,Math.PI*2),J.fill();J.fillStyle="rgba(255,255,255,0.9)";for(let it=0;it<5;it++){const Z=tt()*1024,mt=30+tt()*50;for(let ft=0;ft<4;ft++)J.beginPath(),J.arc(Z+ft*18,mt+ft%2*6,16,0,Math.PI*2),J.fill()}const H=new yn(nt);H.colorSpace=ge;const et=new pt(new Ye(16,4.5),new Fn({map:H}));et.position.set(-3,1.6,7.5),et.rotation.y=Math.PI,t.add(et)}const x=Lt("#fbf7f0",.45),T=new ce({map:qs("#c2965b","#7d5530",4,5),roughness:.62});i(.5,.45,2.8,x,-5.69,0,-1,.04),i(.02,.3,.8,T,-5.43,.08,-1.85,.005,{shadow:!1}),i(.02,.3,.8,T,-5.43,.08,-.15,.005,{shadow:!1}),r(-5.94,0,-2.4,-5.44,.45,.4,"tvcab"),a(-5.94,-2.4,-5.44,.4);const P=Lt("#1f2530",.35);i(.08,1.06,1.9,P,-5.88,.62,-1,.02),i(.18,.06,.5,P,-5.75,.45,-1,.02),i(.05,.17,.08,P,-5.8,.48,-1,.01);const I=new pt(new Ye(1.8,.98),new Fn({color:"#000000",toneMapped:!1}));I.position.copy(fe.tvScreen),I.rotation.y=Math.PI/2,t.add(I);const N=new el("#88bbff",0,5.5,1.6);N.position.set(-5.2,1.15,-1),t.add(N),i(.22,.5,.22,P,-5.7,.45,-2.25,.04),i(.22,.5,.22,P,-5.7,.45,.25,.04);const V=Nl("#f0b63c",21),X=new ce({map:V,roughness:.88}),F=new ce({map:Nl("#d89a26",22),roughness:.9});i(.95,.24,3.2,F,-1.6,.08,-1,.06);for(let nt=0;nt<3;nt++)i(.66,.17,.88,X,-1.74,.31,-2.2+nt*.9+0,.07);i(.3,.92,3.2,X,-1.27,.08,-1,.1);for(let nt=0;nt<3;nt++)i(.18,.42,.84,X,-1.48,.47,-2.2+nt*.9,.08);i(1,.6,.26,X,-1.6,.08,-2.47,.1),i(1,.6,.26,X,-1.6,.08,.47,.1);const $=i(.12,.36,.36,Lt("#5fb3e0",.9),-1.55,.48,-2.05,.06);$.rotation.x=.2;const W=i(.12,.34,.34,Lt("#ef6f6c",.9),-1.55,.48,.08,.06);W.rotation.x=-.2;for(const[nt,J]of[[-2,-2.5],[-1.2,-2.5],[-2,.5],[-1.2,.5]])i(.06,.08,.06,T,nt,0,J,.01);r(-1.42,0,-2.6,-1.12,1,.6,"sofaBack"),r(-2.07,0,-2.6,-1.12,.48,.6,"sofaSeat"),r(-2.1,0,-2.6,-1.1,.68,-2.34,"sofaArm"),r(-2.1,0,.34,-1.1,.68,.6,"sofaArm"),a(-2.1,-2.6,-1.1,.6);const j=new pt(new sr(1.45,48),Lt("#f7d9e3",.95));j.rotation.x=-Math.PI/2,j.position.set(-3.4,.006,-1),j.receiveShadow=!0,t.add(j);const st=new pt(new ro(1.15,1.25,48),Lt("#e39ab3",.95));st.rotation.x=-Math.PI/2,st.position.set(-3.4,.008,-1),t.add(st),i(.95,.05,1.45,T,-3.35,.38,-1,.02);for(const[nt,J]of[[-3.75,-1.65],[-2.95,-1.65],[-3.75,-.35],[-2.95,-.35]])i(.05,.38,.05,T,nt,0,J,.01);i(.8,.02,1.25,Lt("#e9d2b0",.7),-3.35,.14,-1,.005),r(-3.82,0,-1.72,-2.88,.43,-.28,"table"),a(-3.82,-1.72,-2.88,-.28);const ut=new pt(new De(.16,.12,.04,24),Lt("#ffffff",.3));ut.position.set(-3.55,.45,-.7),ut.castShadow=!0,t.add(ut);for(let nt=0;nt<3;nt++){const J=new pt(new Se(.055,16,12),Lt("#ff9f1c",.55));J.position.set(-3.58+nt*.06,.5+(nt===1?.03:0),-.7+(nt-1)*.04),J.castShadow=!0,t.add(J)}const xt=new ce({map:qs("#d9a86c","#8a5c30",3,9),roughness:.64});i(.4,1.75,2.2,xt,-4.7,0,1.7,.03);{const nt=ti(41),J=["#e85d5d","#4fa3e0","#f5c542","#6cc28a","#9b7fe6","#f08cb7","#ffffff"];for(let R=0;R<4;R++){const tt=.12+R*.42;let H=.7;for(;H<2.65;){const et=.05+nt()*.06,it=.22+nt()*.12;i(.26,it,et,Lt(J[Math.floor(nt()*J.length)],.7),-4.48,tt,H+et/2,.008,{shadow:!1}),H+=et+.01+(nt()<.1?.15:0)}}}r(-4.9,0,.6,-4.5,1.75,2.8,"bookcase"),a(-4.9,.6,-4.5,2.8);const Mt=new ce({map:qs("#e6c08a","#9a7040",3,13),roughness:.6});i(1.6,.05,.66,Mt,-4.5,.71,4.58,.015),i(.05,.71,.6,Mt,-5.25,0,4.58,.01),i(.05,.71,.6,Mt,-3.75,0,4.58,.01),i(1.5,.3,.04,Mt,-4.5,.41,4.88,.01),r(-5.3,0,4.25,-3.7,.76,4.92,"desk"),a(-5.3,4.22,-3.7,4.95);const Wt=Lt("#58c4b0",.35),le=new pt(new De(.08,.1,.03,20),Wt);le.position.set(-5.1,.775,4.72),t.add(le);const Yt=new pt(new De(.012,.012,.38,8),Wt);Yt.position.set(-5.1,.97,4.72),t.add(Yt);const Q=new pt(new Yi(.09,.12,20,1,!0),Wt);Q.position.set(-5.02,1.15,4.66),Q.rotation.z=-.8,t.add(Q);const ct=new pt(new De(.045,.04,.1,16),Lt("#ff8fa3",.5));ct.position.set(-3.95,.82,4.75),t.add(ct);const rt=Lt("#e8544e",.5);i(.46,.06,.44,rt,-4.5,.38,3.72,.03),i(.46,.42,.06,rt,-4.5,.44,3.48,.03);for(const[nt,J]of[[-4.7,3.52],[-4.3,3.52],[-4.7,3.92],[-4.3,3.92]])i(.04,.38,.04,Lt("#c03c38",.5),nt,0,J,.01);const{canvas:Pt,ctx:Dt}=Tn(512,256),Ct=new yn(Pt);Ct.colorSpace=ge,Ct.anisotropy=4;const ue=i(.3,.025,.22,Lt("#4f8fe0",.6),-4.5,.76,4.5,.008),Nt=new oe,Zt=new pt(new Ye(.6,.3),new ce({map:Ct,roughness:.85}));Zt.rotation.x=-Math.PI/2,Zt.rotation.z=Math.PI,Zt.position.set(0,.002,0),Zt.receiveShadow=!0,Nt.add(Zt),Nt.position.set(-4.5,.766,4.48),Nt.visible=!1,t.add(Nt),i(1.8,1,.36,Lt("#fdf3e3",.5),4.5,0,2.38,.04),r(3.6,0,2.2,5.4,1,2.6,"shoe"),a(3.6,2.2,5.4,2.6);for(const[nt,J,R]of[[5.3,2,"#4a90d9"],[5.45,1.95,"#4a90d9"],[5.25,.1,"#e86f8a"],[5.4,.05,"#e86f8a"]])i(.1,.07,.24,Lt(R,.7),nt,0,J,.03);const Xt=new pt(new Ye(.7,1),Lt("#8c6b4f",.95));Xt.rotation.x=-Math.PI/2,Xt.position.set(4.7,.006,1),t.add(Xt),i(.04,.04,.5,Lt("#888888",.4),5.92,1.6,-.1,.01),i(.8,2.05,.05,Lt("#ffffff",.5),2.7,0,2.52,.02);const Vt=new ce({color:"#bfe2ee",transparent:!0,opacity:.55,roughness:.08,emissive:"#000000",emissiveIntensity:1}),pe=new pt(new Ye(1.32,2),Vt);pe.position.set(3.7,1.06,-.58),t.add(pe),i(.06,2.12,.08,y,3.03,0,-.6,.01),i(.06,2.12,.08,y,4.37,0,-.6,.01),i(.04,2,.06,y,3.7,.06,-.6,.01),i(.7,1.8,.65,Lt("#e8eef2",.3),5.5,0,-4.4,.05),i(3.2,.9,.6,Lt("#f3d6a4",.6),3.8,0,-4.6,.03),i(.12,.28,.12,Lt("#5a2d1a",.3),3.2,.9,-4.6,.04),i(2.2,.02,3,Lt("#c9c6bd",.9),7.1,-.02,1,.005,{shadow:!1}),i(.1,2.8,3,Lt("#d8e2d0",.9),8.2,0,1,.01,{shadow:!1}),i(2.2,2.8,.1,Lt("#d8e2d0",.9),7.1,0,-.5,.01,{shadow:!1}),i(2.2,2.8,.1,Lt("#d8e2d0",.9),7.1,0,2.5,.01,{shadow:!1});const ve=new el("#fff1d0",3,6,1.5);ve.position.set(7.2,2.3,1),t.add(ve);const he=new oe;he.position.set(5.97,0,1.5),t.add(he);const we=Lt("#b5653c",.55),de=i(.06,2.1,1,we,0,0,-.5,.02,{parent:he});de.castShadow=!0;const me=new pt(new Se(.04,12,8),Lt("#e2c05a",.25,{metalness:.8}));me.position.set(-.06,1,-.88),he.add(me);const{canvas:D,ctx:Fe}=Tn(64,128),Jt=new yn(D);Jt.colorSpace=ge;const w=new pt(new Ye(1.1,1),new Fn({map:Jt,transparent:!0,depthWrite:!1,toneMapped:!1}));w.rotation.x=-Math.PI/2,w.position.set(5.39,.014,1),t.add(w);const g=new pt(new De(.22,.22,.04,32),Lt("#ffffff",.4));g.rotation.x=Math.PI/2,g.position.set(-2.8,2.1,-4.92),t.add(g);const k=new pt(new vi(.22,.025,8,32),Lt("#f26b5b",.4));k.position.set(-2.8,2.1,-4.9),t.add(k),i(.5,.38,.03,Lt("#f5c542",.5),-.8,1.5,-4.93,.01),i(.42,.3,.035,Lt("#7bc6e8",.5),-.8,1.54,-4.92,.005,{shadow:!1}),i(.34,.46,.02,Lt("#ffffff",.6),.6,1.3,-4.93,.005),i(.34,.1,.025,Lt("#e94f4f",.6),.6,1.66,-4.92,.005,{shadow:!1});function z(nt,J,R=1){const tt=new pt(new De(.2*R,.15*R,.32*R,20),Lt("#f08a5d",.6));tt.position.set(nt,.16*R,J),tt.castShadow=!0,t.add(tt);const H=Lt("#4f9a52",.75);for(let et=0;et<6;et++){const it=new pt(new Se(.16*R,16,12),et%2?H:Lt("#6bb85e",.75)),Z=et/6*Math.PI*2;it.scale.set(1,1.6,.55),it.position.set(nt+Math.cos(Z)*.12*R,(.55+et%3*.12)*R,J+Math.sin(Z)*.12*R),it.rotation.set(Math.sin(Z)*.5,0,-Math.cos(Z)*.5),it.castShadow=!0,t.add(it)}a(nt-.22*R,J-.22*R,nt+.22*R,J+.22*R)}z(-5.55,-3.2,1.2),z(.9,-4.4,1.3),z(-.3,4.5,1);const q=new pt(new De(.02,.02,1.5,8),Lt("#333333",.4));q.position.set(-.75,.75,-2.9),t.add(q);const at=new pt(new De(.16,.25,.3,20,1,!0),Lt("#fff3c4",.7,{side:pn}));at.position.set(-.75,1.55,-2.9),t.add(at),a(-.95,-3.1,-.55,-2.7);const dt=new jh("#ffffff","#c7b49a",1.35);s.add(dt);const Y=new Gr("#ffffff",.55);Y.position.set(3,6,-4),s.add(Y);const K=new Gr("#fff4dc",3.4);K.position.set(-7,9.5,14),K.target.position.set(-2,0,2),s.add(K.target),K.castShadow=!0,K.shadow.mapSize.set(2048,2048);const ot=K.shadow.camera;ot.left=-9,ot.right=9,ot.top=9,ot.bottom=-9,ot.near=2,ot.far=40,K.shadow.bias=-4e-4,K.shadow.normalBias=.02,s.add(K);const Et=new sr(7,32,-Math.PI/4,Math.PI/2),ht=new pt(Et,new Fn({color:"#ffd84d",transparent:!0,opacity:0,depthWrite:!1,side:pn}));ht.rotation.x=-Math.PI/2,ht.position.y=.02,ht.visible=!1,t.add(ht);const lt=new oe;lt.visible=!1;for(let nt=0;nt<14;nt++){const J=i(.5,.06,.35,Lt(nt%2?"#c4553f":"#a8432f",.7),0,0,0,.02,{parent:lt,shadow:!1});J.userData.v=new L((Math.random()-.5)*4,4+Math.random()*4,(Math.random()-.5)*4),J.userData.spin=new L(Math.random()*6,Math.random()*6,Math.random()*6)}t.add(lt);const Tt=new oe;Tt.position.set(0,300,0),Tt.visible=!1;{const nt=new ke,J=[],R=ti(5);for(let Gt=0;Gt<900;Gt++){const Bt=R()*Math.PI*2,Xe=Math.acos(2*R()-1),qe=60+R()*30;J.push(qe*Math.sin(Xe)*Math.cos(Bt),qe*Math.cos(Xe),qe*Math.sin(Xe)*Math.sin(Bt))}nt.setAttribute("position",new ie(J,3)),Tt.add(new Wh(nt,new lc({color:"#ffffff",size:.35,sizeAttenuation:!0})));const{canvas:tt,ctx:H}=Tn(256,128);H.fillStyle="#e9e4d4",H.fillRect(0,0,256,128);const et=ti(9);for(let Gt=0;Gt<40;Gt++)H.fillStyle=`rgba(150,140,125,${.3+et()*.4})`,H.beginPath(),H.arc(et()*256,et()*128,3+et()*12,0,Math.PI*2),H.fill();const it=new yn(tt);it.colorSpace=ge;const Z=new pt(new Se(3,48,32),new ce({map:it,roughness:.95}));Z.position.set(-4.2,.5,-6),Tt.add(Z);const mt=new pt(new Se(1.2,32,24),new ce({color:"#3f8fe0",roughness:.6,emissive:"#0b2a55"}));mt.position.set(6,-3,-14),Tt.add(mt);const ft=new Gr("#ffffff",2.5);ft.position.set(5,4,6),Tt.add(ft),Tt.add(new nd("#8090c0",.6))}s.add(Tt);{const{canvas:nt,ctx:J}=Tn(256,320);J.fillStyle="#fffdf6",J.fillRect(0,0,256,320),J.fillStyle="#e24b4b",J.fillRect(0,0,256,64),J.fillStyle="#fff",J.font='bold 40px "Microsoft YaHei", sans-serif',J.fillText("8 月",84,46),J.fillStyle="#2a3346",J.font='bold 22px "Microsoft YaHei", sans-serif';for(let H=1;H<=31;H++){const et=H-1;J.fillText(String(H),14+et%7*34,100+Math.floor(et/7)*40)}J.strokeStyle="#e8312f",J.lineWidth=5,J.beginPath(),J.ellipse(162,132,22,18,0,0,Math.PI*2),J.stroke(),J.fillStyle="#e8312f",J.font='bold 20px "Microsoft YaHei", sans-serif',J.fillText("毛球侦探社 大结局★",20,304);const R=new yn(nt);R.colorSpace=ge;const tt=new pt(new Ye(.5,.62),new ce({map:R,roughness:.8}));tt.position.set(-5.925,1.55,-3.3),tt.rotation.y=Math.PI/2,t.add(tt)}return{group:t,colliders:e,occluders:n,tvScreen:I,tvGlow:N,glassMat:Vt,doorPivot:he,doorStrip:{canvas:D,ctx:Fe,tex:Jt},homework:{closed:ue,open:Nt,canvas:Pt,ctx:Dt,tex:Ct},sun:K,visionFan:ht,roof:lt,space:Tt}}function G0(s,t){const{ctx:e,canvas:n,tex:i}=s.doorStrip;e.clearRect(0,0,n.width,n.height);const r=e.createLinearGradient(0,0,64,0);r.addColorStop(0,"rgba(255,236,190,0)"),r.addColorStop(.55,"rgba(255,232,170,0.35)"),r.addColorStop(.92,"rgba(255,236,180,0.85)"),r.addColorStop(1,"rgba(255,245,215,0.95)"),e.fillStyle=r,e.fillRect(0,6,64,116),e.globalCompositeOperation="destination-out";for(const a of t){const o=10+a.z*108;e.fillStyle=`rgba(0,0,0,${.85*a.a})`;for(const c of[-14,14])e.beginPath(),e.ellipse(54,o+c,26,10,0,0,Math.PI*2),e.fill();a.bag&&(e.beginPath(),e.ellipse(50,o+42,30,16,0,0,Math.PI*2),e.fill())}e.globalCompositeOperation="source-over";for(const a of t){const o=10+a.z*108;e.fillStyle=`rgba(30,18,14,${.8*a.a})`;for(const c of[-14,14])e.beginPath(),e.moveTo(64,o+c-9),e.lineTo(20,o+c*1.6-12),e.lineTo(20,o+c*1.6+12),e.lineTo(64,o+c+9),e.fill(),e.beginPath(),e.ellipse(52,o+c,24,9,0,0,Math.PI*2),e.fill();a.bag&&(e.beginPath(),e.ellipse(48,o+42,28,15,0,0,Math.PI*2),e.fill())}i.needsUpdate=!0}function V0(s,t,e,n){const{ctx:i,canvas:r,tex:a}=s.homework;i.fillStyle="#fffdf6",i.fillRect(0,0,r.width,r.height),i.fillStyle="#e6dcc8",i.fillRect(254,0,4,256),i.strokeStyle="rgba(120,170,220,0.5)",i.lineWidth=2;for(let c=40;c<256;c+=34)i.beginPath(),i.moveTo(10,c),i.lineTo(246,c),i.stroke(),i.beginPath(),i.moveTo(266,c),i.lineTo(502,c),i.stroke();i.fillStyle="#e24b4b",i.font='bold 26px "Microsoft YaHei", sans-serif',i.fillText("暑假作业 第7页",24,32),i.fillStyle="#2a3346",i.font='bold 54px "Microsoft YaHei", sans-serif',i.fillText(`${t} ＋ ${e} ＝`,30,130),i.font='22px "Microsoft YaHei", sans-serif',i.fillText("讲讲你是怎么算的",30,180);const o=Wa(t,e);i.fillStyle="#5a6475",i.font='30px "Microsoft YaHei", sans-serif',i.fillText("草稿：",280,66),i.fillStyle="#3a4a6a";for(let c=0;c<n&&c<o.length;c++)i.fillText(o[c],290,108+c*44);a.needsUpdate=!0}function Wa(s,t){const e=10-s,n=t-e;return[`${s}＋${e}＝10`,`${t}－${e}＝${n}`,`10＋${n}＝□`]}const on=46,Sn=on+38,as=on+86,fn=on+176,Jr=fn-2,Qr=[[9,6],[7,5],[8,6],[9,4],[6,7],[8,5],[7,6],[9,8],[8,4],[6,5],[9,3],[7,8]];function kl(s,t){return{t:0,act:1,fired:{},kx:fe.kidStart.x,kz:fe.kidStart.z,kyaw:Math.PI/2,pose:"stand",held:"none",remoteAt:"crack",pencilAt:"table",walletAt:"table",hwOpen:!1,drafts:0,tvOn:!0,tvCh:0,tvVol:0,mem:{heardVoice4:!1,sawFlicker4:!1,sawRemote4:!1,sawShow4:!1,walkedIn4:!1,sawSneak6:!1,tvOn6:""},clue:{star:0,tail:0,audio:0,moon:0,reveal:0},momMode:"search",mx:4.6,mz:1,myaw:-Math.PI/2,momPath:[],momItem:"none",momModeT:0,askT:0,sneak:0,remoteSeen:0,door:0,doorShadow:[],prep:{hw:!1,pencil:!1,remote:!1},qa:s,qb:t,attempts:0,skippedPrep:!1,focusSkip:!1,tasks:{},lies:0,truths:0,crouchMove:0,totalMove:0,usedRemote:!1,everWatched:!1,neighborHeard:!1,gaveWallet:!1,walletSuspect:!1}}const Fl={1:["第一幕 · 妈妈还没走","妈妈在玄关找购物袋，你可以先做点准备（都能跳过）"],2:["第二幕 · 怎么看电视，你来定","妈妈出门了。拿遥控器切到少儿台？"],3:["第三幕 · 楼道里有脚步声","是妈妈吗？仔细听……"],4:["第四幕 · 妈妈折返了！","把茶几上的钱包递给门口的妈妈"],5:["第五幕 · 门又关上了","继续写作业？还是再开一次电视？"],6:["第六幕 · 这次是真的！","收拾现场，回到书桌坐好！"],7:["妈妈的三个问题",""],8:["妈妈的三个问题",""]},He=(s,t,e)=>new L(s,t,e),os=[{dur:5,from:He(-2.4,1.9,-1.6),to:He(-4.6,1.6,-2.9),look:He(-5.9,1.55,-3.3),text:"暑假第 37 天。今天下午，《毛球侦探社》大结局。"},{dur:5,from:He(-2.6,1.3,-.4),to:He(-3.9,1.2,-.9),look:He(-5.8,1.15,-1),text:"全班都在等真凶揭晓。明天谁没看，谁就没法跟大家聊天。"},{dur:4,from:He(-4.2,1.8,2.5),to:He(-4.5,1.45,3.2),look:He(-4.6,.78,4.35),text:"但是——作业还没写。"},{dur:5,from:He(2.6,1.55,1.25),to:He(3.4,1.5,1.05),look:He(4.6,1.45,1),text:"妈妈：“作业写完之前，不许碰电视。”",momMood:"angry"},{dur:6,from:He(-1,1.25,3.5),to:He(-.9,1.4,3),look:He(-2.2,.95,2.6),look2:He(-1.66,.45,-1.75),text:"妈妈要下楼买酱油。这是你唯一的机会。",kidMood:"nervous"}];class W0{scene;camera;world;ui;sound=new u0;tv=new O0;kid;mom;s;phase="title";checkpoint=null;keys=new Set;axis=new Ft;joyAxis=new Ft;autoPath=[];camYaw=-1.3;camPitch=.42;camPos=new L(-4,2.2,5);camTarget=new L;progress=null;kidSpeed=0;momSpeed=0;time=0;dlg=null;qz=null;launchT=0;launchItem="pencil";lastTVLine="";restarts=0;passes=0;fails=0;items;momKeys;momBag;momFullBag;flyChair;shock;fire;timeScale=1;visionTutorialShown=!1;lastQualityTip=-1;bonusAnswer="";everPlayed=!1;lastFlaw="";hwKey="";dragging=null;capture=null;dlgRound=1;howtoPage=0;howtoReturn="none";introShot=0;introT=0;practice=!1;cardShot=null;cardURL="";result=null;tasksOpen=!1;shareText="";constructor(t,e,n,i){this.scene=t,this.camera=e,this.world=H0(t),this.world.tvScreen.material.map=this.tv.tex,this.world.tvScreen.material.color.set("#ffffff"),this.ui=new z0(n),this.kid=S0(),this.mom=b0(),t.add(this.kid.root,this.mom.root),this.items={remote:x0(),wallet:v0(),pencil:M0()},t.add(this.items.remote,this.items.wallet,this.items.pencil),this.momKeys=y0(),this.momBag=Ll(!1),this.momFullBag=Ll(!0),this.mom.handR.add(this.momKeys),this.mom.handL.add(this.momBag,this.momFullBag),this.flyChair=new oe;const r=new ce({color:"#e8544e",roughness:.5}),a=new pt(new Ne(.46,.06,.44),r);a.position.y=.4;const o=new pt(new Ne(.46,.42,.06),r);o.position.set(0,.65,-.22),this.flyChair.add(a,o);for(const[l,d]of[[-.2,-.2],[.2,-.2],[-.2,.2],[.2,.2]]){const f=new pt(new Ne(.04,.38,.04),r);f.position.set(l,.19,d),this.flyChair.add(f)}this.flyChair.visible=!1,t.add(this.flyChair),this.shock=new pt(new vi(1,.06,8,48),new Fn({color:"#fff27a",transparent:!0,opacity:0})),this.shock.rotation.x=Math.PI/2,this.shock.visible=!1,t.add(this.shock),this.fire=new oe;for(let l=0;l<7;l++){const d=new pt(new Yi(.06,.22,8),new Fn({color:l%2?"#ff7a1a":"#ffd23f"}));d.position.set((l-3)*.07,0,0),this.fire.add(d)}this.fire.visible=!1,this.mom.head.add(this.fire),this.fire.position.set(0,.42,0);try{this.everPlayed=localStorage.getItem("zk_played_l1")==="1"}catch{this.everPlayed=!1}const c=this.pickQuestion(!1);this.s=kl(c[0],c[1]);try{const l=Number(new URLSearchParams(location.search).get("ts"));l>1&&(this.timeScale=Math.min(8,l))}catch{}this.bindUI(),this.bindInput(i);try{const l=JSON.parse(localStorage.getItem("zk_best_l1")??"null");l&&this.ui.setText(this.ui.titleBest,`🏅 最好成绩：${l.badge} · ${l.total} 分 ·「${l.name}」`)}catch{}this.syncWorld(0),this.refreshHUD()}bindUI(){const t=this.ui;t.on("btn-start",()=>this.start()),t.on("btn-title-howto",()=>this.openHowto("title")),t.on("btn-restart",()=>this.restartLevel()),t.on("btn-help",()=>this.openHowto("none")),t.on("btn-intro-next",()=>this.introNext()),t.on("btn-intro-skip",()=>this.endIntro()),t.on("btn-goal-ok",()=>this.beginPlay()),t.on("btn-tasks",()=>this.toggleTasks()),t.on("btn-tasks-close",()=>this.toggleTasks(!1)),t.on("btn-power",()=>this.remote("power")),t.on("btn-channel",()=>this.remote("channel")),t.on("btn-volume",()=>this.remote("volume")),t.on("btn-crouch",()=>this.toggleCrouch()),t.on("btn-special",()=>this.special()),t.on("act-E",()=>this.doAction("E")),t.on("act-F",()=>this.doAction("F")),t.on("act-G",()=>this.doAction("G")),t.on("btn-launch-skip",()=>{this.phase==="launch"&&(this.launchT=99)});for(let e=0;e<3;e++)t.on(`opt-${e}`,()=>this.answer(e)),t.on(`choice-${e}`,()=>this.choose(e)),t.on(`bonus-${e}`,()=>this.bonus(e));t.on("btn-bonus-skip",()=>this.bonus(-1)),t.on("btn-ending",()=>this.beginEnding()),t.on("btn-card",()=>this.showCard()),t.on("btn-card-save",()=>this.saveCard()),t.on("btn-card-copy",()=>this.copyShare()),t.on("btn-replay",()=>this.restartLevel()),t.on("btn-retry-cp",()=>this.retryFromCheckpoint()),t.on("btn-dlg-next",()=>this.advanceDialogue())}bindInput(t){window.addEventListener("keydown",n=>{n.repeat||(this.key(n.code),["ArrowUp","ArrowDown","ArrowLeft","ArrowRight","Space","Tab"].includes(n.code)&&n.preventDefault())}),window.addEventListener("keyup",n=>this.keys.delete(n.code)),window.addEventListener("blur",()=>this.keys.clear()),t.addEventListener("pointerdown",n=>{if(n.target.closest("button"))return;const i=t.getBoundingClientRect(),r=n.pointerType==="touch"&&n.clientX-i.left<i.width*.42;if(this.dragging={id:n.pointerId,x:n.clientX,y:n.clientY,joy:r},r){const a=this.ui.toLogical(n.clientX-i.left,n.clientY-i.top);this.ui.joy.style.display="block",this.ui.joy.style.left=`${a.x}px`,this.ui.joy.style.top=`${a.y}px`}t.setPointerCapture(n.pointerId)}),t.addEventListener("pointermove",n=>{const i=this.dragging;if(!(!i||i.id!==n.pointerId))if(i.joy){const r=this.ui.ui.scale,a=(n.clientX-i.x)/r,o=(n.clientY-i.y)/r,c=Math.hypot(a,o),l=90,d=c>l?l/c:1;this.joyAxis.set(a*d/l,o*d/l),this.ui.joyKnob.style.transform=`translate(${a*d}px, ${o*d}px)`}else this.camYaw-=(n.clientX-i.x)*.006,this.camPitch=Ce(this.camPitch+(n.clientY-i.y)*.004,.12,1),i.x=n.clientX,i.y=n.clientY});const e=n=>{this.dragging&&this.dragging.id===n.pointerId&&(this.dragging.joy&&(this.joyAxis.set(0,0),this.ui.joy.style.display="none",this.ui.joyKnob.style.transform=""),this.dragging=null)};t.addEventListener("pointerup",e),t.addEventListener("pointercancel",e)}key(t){if(this.keys.add(t),this.ui.howto.style.display!=="none"){t==="ArrowLeft"?this.howtoStep(-1):t==="ArrowRight"||t==="Enter"||t==="Space"?this.howtoStep(1):t==="Escape"&&this.closeHowto();return}if(this.phase==="title"){(t==="Enter"||t==="Space")&&this.start();return}if(this.phase==="intro"){t==="Enter"||t==="Space"?this.introNext():t==="Escape"&&this.endIntro();return}if(this.phase==="goal"){(t==="Enter"||t==="Space")&&this.beginPlay();return}if(t==="Tab"){this.toggleTasks();return}if(t==="Escape"&&this.toggleTasks(!1),this.phase==="launch"){(t==="Space"||t==="Enter")&&(this.launchT=99);return}const e=t==="Digit1"||t==="Numpad1"?0:t==="Digit2"||t==="Numpad2"?1:t==="Digit3"||t==="Numpad3"?2:-1;if(this.phase==="quiz"){e>=0&&this.answer(e);return}if(this.phase==="dialogue"){e>=0?this.choose(e):(t==="KeyE"||t==="Enter"||t==="Space")&&this.advanceDialogue();return}if(this.phase==="bonusQ"){e>=0&&this.bonus(e);return}if(this.phase==="result"){t==="Enter"&&this.beginEnding();return}if(this.phase==="ending"){(t==="Enter"||t==="Space")&&this.showCard();return}if(this.phase==="play")switch(t){case"KeyE":this.doAction("E");break;case"KeyF":this.doAction("F");break;case"KeyG":this.doAction("G");break;case"KeyC":this.toggleCrouch();break;case"KeyR":this.remote("power");break;case"KeyT":this.remote("channel");break;case"KeyV":this.remote("volume");break;case"Enter":this.special();break}}start(){if(this.phase!=="title")return;this.sound.unlock(),this.ui.title.style.display="none";let t=!1;try{t=localStorage.getItem("zk_howto_seen")==="1"}catch{}t?this.beginIntro():this.openHowto("intro")}openHowto(t){this.howtoReturn=t,this.howtoPage=0,t==="intro"&&(this.phase="howto"),t==="title"&&(this.ui.title.style.display="none");const e=document.createElement("iframe");e.title="偷看指南",e.src="./guide/index.html",e.style.cssText="width:100%;height:100%;border:0;display:block",e.addEventListener("guide-page",i=>{this.howtoPage=i.detail}),e.addEventListener("guide-close",()=>this.closeHowto()),e.addEventListener("load",()=>e.focus(),{once:!0});const n=this.ui.howto;document.getElementById("game").appendChild(n),n.style.cssText="display:flex;position:absolute;inset:0;z-index:20;padding:0;pointer-events:auto",n.style.background=`linear-gradient(180deg, #21190730, #21190770), url("${bc}") center / cover no-repeat #544433`,n.replaceChildren(e),this.keys.clear()}howtoStep(t){this.ui.howto.querySelector("iframe")?.contentDocument?.getElementById(t<0?"back":"next")?.click()}closeHowto(){if(this.ui.howto.style.display!=="none"){this.ui.howto.style.display="none",this.ui.howto.replaceChildren(),this.keys.clear();try{localStorage.setItem("zk_howto_seen","1")}catch{}this.howtoReturn==="intro"?this.beginIntro():this.howtoReturn==="title"&&(this.ui.title.style.display="flex"),this.howtoReturn="none"}}beginIntro(){this.phase="intro",this.introShot=0,this.introT=0,this.ui.intro.style.display="block",this.ui.introSkip.style.display="block",this.applyIntroShot()}applyIntroShot(){const t=os[this.introShot];this.ui.setText(this.ui.introText,t.text),this.ui.introText.classList.remove("zk-in"),this.ui.introText.offsetWidth,this.ui.introText.classList.add("zk-in"),Kt(this.mom,t.momMood??"normal"),Kt(this.kid,t.kidMood??"normal"),this.camera.position.copy(t.from),this.camTarget.copy(t.look),this.sound.ui("tick")}introNext(){if(this.phase==="intro"&&!(this.introT<.3)){if(this.introShot>=os.length-1){this.endIntro();return}this.introShot++,this.introT=0,this.applyIntroShot()}}updateIntro(t){this.introT+=t;const e=os[this.introShot];if(this.introT>=e.dur){if(this.introShot>=os.length-1){this.endIntro();return}this.introShot++,this.introT=0,this.applyIntroShot()}}endIntro(){this.phase==="intro"&&(this.ui.intro.style.display="none",this.ui.introSkip.style.display="none",Kt(this.mom,"normal"),Kt(this.kid,"normal"),this.phase="goal",this.ui.goal.style.display="flex")}beginPlay(){this.phase==="goal"&&(this.ui.goal.style.display="none",this.camPos.copy(this.camera.position),this.phase="play",this.ui.tasksBtn.style.display="block")}toggleTasks(t){const e=t??!this.tasksOpen;e&&(this.phase==="title"||this.phase==="howto"||this.phase==="intro"||this.phase==="goal"||this.phase==="card")||(this.tasksOpen=e,this.ui.tasksPanel.style.display=e?"block":"none",e&&this.renderTasks())}completeTask(t,e){const n=this.s;if(t in n.tasks)return;const i=ss.find(a=>a.id===t);if(!i)return;const r=e??i.pts;n.tasks[t]=r,i.group!=="talk"&&(this.ui.popScore(`✔ ${i.label}  +${r}`),this.sound.ui("ok"))}updateTasks(){const t=this.s;t.hwOpen&&this.completeTask("hwOpen"),t.pencilAt==="desk"&&this.completeTask("pencil"),t.drafts>=3&&this.completeTask("draft"),t.gaveWallet&&this.completeTask("wallet"),t.usedRemote&&this.completeTask("remote"),t.tvOn&&t.tvCh===1&&t.momMode!=="search"&&this.completeTask("channel");const e=this.clueFlags();e.tail&&this.completeTask("tail"),e.audio&&this.completeTask("audio"),e.pattern&&this.completeTask("pattern"),e.reveal&&this.completeTask("reveal"),this.renderTasks()}settleCleanup(){const t=this.s;!t.mem.tvOn6&&!t.tvOn&&this.completeTask("tvOff"),(t.remoteAt==="crack"||t.remoteAt==="home")&&t.held!=="remote"&&this.completeTask("remoteBack"),t.mem.sawSneak6||this.completeTask("calm")}renderTasks(){const t=this.s,e=this.clueFlags(),n=[e.tail,e.audio,e.pattern,e.reveal].filter(Boolean).length;if(this.ui.setText(this.ui.tasksBtn,`📋 清单 ${Object.values(t.tasks).filter(c=>c>0).length}/${ss.length}`),!this.tasksOpen)return;const i=["hw","tv","clean","talk"];let r="";for(const c of i){if(c==="clean"&&t.act<6||c==="talk"&&t.act<7)continue;const l=Fi[c];r+=`<div class="zk-tg"><div class="zk-tgt">${l.icon} ${l.title}</div>`;for(const d of ss.filter(f=>f.group===c)){d.id==="tail"&&(r+=`<div class="zk-tr"><span class="zk-tick">${n===4?"✔":"○"}</span>看懂谁是真凶（${n}/4）</div>`);const f=d.id in t.tasks,h=t.tasks[d.id],p=d.id==="wallet"&&t.act>=4||d.id==="reveal"&&t.t-on>=Pe.adWin[0],_=!f&&d.hidden&&!p?d.hidden:d.label,v=f?h>0?"✔":"✘":"○";r+=`<div class="zk-tr${d.sub?" zk-sub":""}${f?h>0?" zk-done":" zk-fail":""}"><span class="zk-tick">${v}</span>${_}${f?`<em>+${h}</em>`:""}</div>`}r+="</div>"}const a=(c,l)=>`<span class="zk-sus${l?" out":""}">${c}${l?" ✗":" ?"}</span>`,o=[];e.tail&&o.push("✔ 撕标签的是一条<b>环纹尾巴</b> → 不是栗栗"),e.audio&&o.push("✔ 证人听见“奖杯归我这个<b>送信的</b>” → 不是团团"),e.pattern&&o.push("✔ 包裹从星星变成月亮 → <b>被调包了</b>"),e.reveal&&o.push("✔ 帽子掉了，尾巴上粘着红标签 → <b>就是阿环！</b>"),o.length?!e.reveal&&t.t-on<Pe.revealWin[0]&&o.push('<span class="zk-dim">？ 广告之后好像有大事……</span>'):o.push('<span class="zk-dim">还没有线索……也许该去看看电视？</span>'),r+=`<div class="zk-tg zk-notes"><div class="zk-tgt">🔍 侦探笔记</div>
      <div class="zk-susrow">${a("阿环",(e.reveal,!1))}${a("团团",e.audio)}${a("栗栗",e.tail)}</div>
      ${o.map(c=>`<div class="zk-note">${c}</div>`).join("")}</div>`,this.ui.setHTML(this.ui.tasksBody,r)}flawsSeen(){const t=this.s,e=this.endEvidence,n=[];return t.mem.sawShow4&&n.push(rn.sawShow),t.mem.heardVoice4&&n.push(rn.heardVoice),t.mem.sawFlicker4&&n.push(rn.flicker4),t.mem.sawRemote4&&n.push(rn.remote4),t.mem.sawSneak6&&n.push(rn.sneak),e&&(e.tvOnNow==="voice"&&n.push(rn.tvVoice),e.tvOnNow==="glow"&&n.push(rn.tvGlow),e.remoteInHand&&n.push(rn.remoteHand),e.notAtDesk&&n.push(rn.notAtDesk),e.remoteOut&&n.push(rn.remoteOut),e.pencilAway&&n.push(rn.pencilAway),e.homeworkClosed&&n.push(rn.homeworkClosed)),n}groupScores(){const t={hw:0,tv:0,clean:0,talk:0};for(const e of ss)t[e.group]+=this.s.tasks[e.id]??0;return t}computeTotal(){const t=this.groupScores(),e=Math.min(Vs,this.flawsSeen().length*Gs),n=this.bonusAnswer==="right"?Ws:0;return Math.max(0,t.hw+t.tv+t.clean+t.talk-e+n)}pickQuestion(t){if(!t)return[8,7];const e=ti(Date.now()&65535);return Qr[Math.floor(e()*Qr.length)]}restartLevel(){this.restarts++,this.everPlayed=!0;try{localStorage.setItem("zk_played_l1","1")}catch{}const t=this.pickQuestion(!0);this.s=kl(t[0],t[1]),this.checkpoint=null,this.progress=null,this.dlg=null,this.qz=null,this.result=null,this.practice=!1,this.cardShot=null,this.endEvidence=null,this.autoPath=[],this.timers=[],this.momLeaveAt=-1,this.lastFlaw="",this.bonusAnswer="",this.ui.clearCaptions(),this.ui.clearBubbles(),this.hideOverlays(),this.resetLaunchVisuals(),this.camYaw=-1.3,Kt(this.kid,"normal"),Kt(this.mom,"normal"),this.phase!=="title"&&(this.phase="play",this.ui.tasksBtn.style.display="block",this.ui.showToast("重新开始：妈妈下楼买酱油",2))}hideOverlays(){const t=this.ui;for(const e of[t.dialog,t.quiz,t.ledger,t.gameover,t.launchSkip,t.launchText,t.bonusBox,t.ending,t.card,t.intro,t.introSkip,t.goal,t.howto])e.style.display="none";this.toggleTasks(!1)}retryFromCheckpoint(){if(!this.checkpoint){this.restartLevel();return}this.s=structuredClone(this.checkpoint),this.practice=!0,this.dlg=null,this.qz=null,this.result=null,this.cardShot=null,this.progress=null,this.momLeaveAt=-1,this.bonusAnswer="",this.endEvidence=null,this.ui.clearCaptions(),this.ui.clearBubbles(),this.hideOverlays(),this.resetLaunchVisuals(),Kt(this.mom,"normal"),Kt(this.kid,"normal"),this.phase="play",this.ui.tasksBtn.style.display="block",this.ui.showToast("练习：回到妈妈回家之前（不计入最好成绩）",3)}at(t,e,n){this.s.fired[t]||this.s.t<e||(this.s.fired[t]=!0,n())}momSay(t,e,n=3.8){e&&Kt(this.mom,e),this.ui.sayMom(t,n),this.ui.caption(`妈妈：${t}`,"home",n+.5),this.sound.voice(.07,void 0,.85)}kidSay(t,e=2.6){this.ui.sayKid(t,e)}hallSound(t,e){this.hallMasked()?this.ui.caption(e,"tip",4.5):this.ui.caption(t,"hall",4.5)}hallMasked(){const t=this.s;return!t.tvOn||t.tvVol!==0?!1:this.distToTV()<6.5}setAct(t){if(this.s.act===t)return;this.s.act=t;const[e]=Fl[t];this.ui.showToast(e,2.4)}setMomPath(t){this.s.momPath=t.map(e=>[e[0],e[1]])}timeline(){const t=this.s;this.at("a1_say",1,()=>this.momSay("把桌上这道题写了，回来我可要问你怎么算的。","normal",4.6)),this.at("a1_kid",4.2,()=>this.kidSay("知——道——啦～")),this.at("a1_walk1",5,()=>this.setMomPath([[5.1,1.9]])),this.at("a1_say2",6,()=>this.momSay("购物袋放哪儿了……","squint",3)),this.at("a1_look",9,()=>{this.visionTutorialShown||(this.visionTutorialShown=!0,this.ui.visionLabel.style.display="block")}),this.at("a1_lookend",15,()=>{this.ui.visionLabel.style.display="none"}),this.at("a1_walk2",15,()=>this.setMomPath([[5.4,-.15]])),this.at("a1_say3",17,()=>this.momSay("是不是挂在门边了？","normal",3)),this.at("a1_found",21,()=>{t.momItem="bag",this.momSay("找到了！","smile",2)}),this.at("a1_walk3",23,()=>this.setMomPath([[5.45,.95]])),this.at("a1_keys",25.6,()=>{t.momItem="keys"}),this.at("a1_jingle",26,()=>{this.sound.jingle(.4),this.ui.caption("叮、叮♪ —— 妈妈钥匙上的两个小铃铛","hall",6),this.ui.showToast("记住这个声音：叮、叮 = 妈妈真的回来了",4)}),this.at("a1_bye",27.6,()=>this.momSay("我下去买瓶酱油，马上回来！","smile",2.6)),this.at("a1_door",29.6,()=>{t.door=1.3,this.sound.doorOpen()}),this.at("a1_out",30,()=>this.setMomPath([[5.6,.72],[7.4,.75]])),this.at("a1_close",31.8,()=>{t.door=0,this.sound.doorClose()}),this.at("a2",32.5,()=>{t.momMode="away",this.setAct(2),this.later(1.5,()=>{this.s.remoteAt==="crack"&&this.s.act===2&&this.kidSay("遥控器呢……好像掉进沙发坐垫缝里了。",3.4)})}),this.at("a3",Sn,()=>{this.setAct(3),this.hallSound("【楼道】啪嗒、啪嗒……拖鞋声越来越近","（门外好像有动静？电视太吵，听不清……）")});for(let e=0;e<8;e++)this.at(`a3_step${e}`,Sn+e*.5,()=>this.sound.slipper(this.hallMasked()?.05:.12+e*.02));this.at("a3_shadow",Sn+2,()=>{t.doorShadow=[{z:.5,a:1}]});for(let e=0;e<5;e++)this.at(`a3_rustle${e}`,Sn+4.2+e*1.1,()=>this.sound.rustle(this.hallMasked()?.04:.16));this.at("a3_stop",Sn+4.4,()=>this.hallSound("【门外】沙沙……塑料袋的声音。有人停在门口了……","（门口好像有人？电视声太大了……）")),this.at("a3_neighbor",Sn+9.5,()=>this.sound.neighborDoor()),this.at("a3_shout",Sn+10,()=>{t.tvOn&&t.tvVol===0&&(t.neighborHeard=!0),this.ui.caption("【楼道】隔壁阿姨：快来接西瓜！","hall",5),this.sound.voice(.1,void 0,1.2)});for(let e=0;e<6;e++)this.at(`a3_away${e}`,Sn+11+e*.45,()=>this.sound.slipper(this.hallMasked()?.04:.12-e*.015));this.at("a3_relief",Sn+14,()=>this.kidSay("呼……原来是隔壁阿姨。")),this.at("a4_steps",as-.9,()=>{this.sound.step(.1),t.doorShadow=[{z:.5,a:1}]}),this.at("a4_jingle",as,()=>{this.sound.jingle(.4),this.ui.caption("叮、叮♪","hall",4),this.setAct(4)}),this.at("a4_lock",as+.6,()=>this.sound.lockClick()),this.at("a4_open",as+1,()=>{t.door=1.25,t.doorShadow=[],this.sound.doorOpen(),t.momMode="doorWallet",t.momItem="bag",t.mx=6.5,t.mz=.75,this.setMomPath([[5.6,.72]])}),this.at("a4_ask",as+2,()=>{t.askT=t.t,this.momSay("钱包落茶几上了，帮我递一下！","normal",4.2)}),this.at("cp",Jr,()=>{this.checkpoint=structuredClone(this.s)}),this.at("a6_bottle",fn,()=>{this.setAct(6),this.sound.bottle(.3),this.ui.caption("【楼道】叮……（玻璃瓶轻轻碰了一下）","hall",4)});for(let e=0;e<4;e++)this.at(`a6_step${e}`,fn+.6+e*.45,()=>this.sound.step(.08+e*.03));this.at("a6_shadow",fn+1.4,()=>{t.doorShadow=[{z:.5,a:1,bag:!0}]}),this.at("a6_jingle",fn+2,()=>{this.sound.jingle(.45),this.ui.caption("叮、叮♪ —— 是妈妈！","hall",5)}),this.at("a6_lock",fn+4.6,()=>this.sound.lockClick(.35)),this.at("a6_open",fn+6,()=>{t.pose==="sitDesk"&&this.completeTask("atDesk"),t.door=1.25,t.doorShadow=[],this.sound.doorOpen(.25),t.momMode="enter",t.momItem="fullbag",t.mx=6.6,t.mz=.75,this.setMomPath([[5.5,.74]]),Kt(this.mom,"normal")}),this.at("a6_close",fn+10,()=>{t.door=0,this.sound.doorClose(.25)}),this.at("a6_walk",fn+11,()=>{t.momMode="toDesk",this.setMomPath([[4.6,.8],[3,1.4],[-.6,2.3],[-3.5,3.92]])})}get hasCheckpoint(){return this.checkpoint!==null}kidHeadY(){switch(this.s.pose){case"crouch":return .49;case"sitSofa":return .95;case"sitDesk":return .93;default:return .76}}kidHandY(){switch(this.s.pose){case"crouch":return .3;case"sitSofa":return .62;case"sitDesk":return .6;default:return .45}}distToTV(){return Math.hypot(this.s.kx-fe.tvScreen.x,this.s.kz-fe.tvScreen.z)}viewQuality(){const t=this.s;if(!t.tvOn)return 0;const e=new L(t.kx,this.kidHeadY(),t.kz),n=fe.tvScreen,i=e.x-n.x,r=e.z-n.z,a=Math.hypot(i,r);if(i<=.05)return 0;const o=Math.acos(Ce(i/a,-1,1))*180/Math.PI,c=p=>p.tag==="tvcab",l=new L(n.x+.02,n.y,n.z),d=new L(n.x+.02,n.y+.4,n.z),f=!Hs(e,l,this.world.occluders,c),h=f||!Hs(e,d,this.world.occluders,c);return f&&a<=5&&o<=35?2:h&&a<=8.8&&o<=65?1:0}tvHearing(){const t=this.s;if(!t.tvOn||t.tvVol===2)return 0;const e=this.distToTV();return t.tvVol===1?e<=4.6?.35:0:e<=14?Ce(1-e/18,.25,1):0}momEye(){return new L(this.s.mx,1.45,this.s.mz)}momSeesKid(t=11,e=55,n=!1){const i=this.s,r=this.momEye(),a=this.kidHeadY(),o=i.kx-i.mx,c=i.kz-i.mz,l=Math.hypot(o,c);if(l>t)return!1;const d=this.momGazeDir();if(Math.acos(Ce((o*d.x+c*d.y)/Math.max(l,1e-4),-1,1))*180/Math.PI>e)return!1;const h=n?[this.kidHandY()]:[a+.14,a];for(const p of h)if(!Hs(r,new L(i.kx,p,i.kz),this.world.occluders))return!0;return!1}momGazeTarget=new L;momGazeDir(){const t=this.momGazeTarget,e=new Ft(t.x-this.s.mx,t.z-this.s.mz);return e.lengthSq()<1e-6&&e.set(Math.sin(this.s.myaw),Math.cos(this.s.myaw)),e.normalize()}momSeesTVScreen(){const t=this.s;if(!t.tvOn)return!1;const e=fe.tvScreen,n=t.mx-e.x,i=t.mz-e.z,r=Math.hypot(n,i);return r>6.5||n<=0||Math.acos(Ce(n/r,-1,1))*180/Math.PI>60?!1:!Hs(this.momEye(),new L(e.x+.02,e.y+.2,e.z),this.world.occluders,o=>o.tag==="tvcab")}nearRect(t,e,n,i,r){const a=Ce(this.s.kx,t,n),o=Ce(this.s.kz,e,i);return Math.hypot(this.s.kx-a,this.s.kz-o)<=r}near(t,e){return Math.hypot(this.s.kx-t.x,this.s.kz-t.z)<=e}pencilAvailable(){return this.s.pencilAt==="desk"||this.s.held==="pencil"}actions(){const t=this.s;if(this.phase!=="play"||this.progress)return[];const e=t.momMode==="doorWallet",n=[],i=(l,d,f,h=!1)=>{n.push({prio:l,label:d,run:f,disabled:h})},r=()=>this.startProgress("塞进坐垫缝……",.7,()=>this.stuffRemote());if(e&&t.held==="wallet"&&Math.hypot(t.kx-t.mx,t.kz-t.mz)<1.7&&i(10,"递钱包",()=>this.giveWallet()),t.pose==="sitDesk")t.hwOpen?t.drafts<3?t.held==="remote"||t.held==="wallet"?i(20,"手里拿着东西，没法写",void 0,!0):this.pencilAvailable()?i(20,`写一步草稿（${t.drafts}/3）`,()=>this.startProgress("写草稿……",2.2,()=>this.writeDraft(),!0)):i(20,"铅笔不在桌上",void 0,!0):i(20,"草稿写完了",void 0,!0):i(20,"翻开作业本",()=>this.startProgress("翻开作业本",.5,()=>this.openHomework())),i(40,"起身",()=>this.standUp()),(t.held==="remote"||t.held==="pencil")&&i(45,`把${t.held==="remote"?"遥控器":"铅笔"}放书桌上`,()=>this.putOn("desk"));else if(t.pose==="sitSofa")i(40,"起身",()=>this.standUp()),t.held==="remote"&&i(60,"塞进沙发缝",r);else{const l=this.near(fe.chair,1.05),d=t.kx>-2.85&&t.kx<-2&&t.kz>-2.45&&t.kz<.45||this.near(fe.sofaStand,.9),f=this.nearRect(-3.82,-1.72,-2.88,-.28,.6),h=this.nearRect(-5.94,-2.4,-5.44,.4,.7);f&&(e&&t.walletAt==="table"&&(t.held==="none"?i(20,"拿钱包",()=>this.pick("wallet")):t.held==="remote"?i(20,"放下遥控器，拿钱包",()=>{t.remoteAt="table",t.held="none",this.pick("wallet")}):t.held==="pencil"&&i(20,"放下铅笔，拿钱包",()=>{t.pencilAt="table",t.held="none",this.pick("wallet")})),t.held==="none"&&t.remoteAt==="table"&&i(30,"拿遥控器",()=>this.pick("remote")),t.held==="none"&&t.pencilAt==="table"&&i(50,"拿铅笔",()=>this.pick("pencil")),(t.held==="remote"||t.held==="pencil"||t.held==="wallet"&&e)&&i(65,"放到茶几上",()=>this.putOn("table"))),h&&(t.held==="none"&&t.remoteAt==="home"&&i(30,"拿遥控器",()=>this.pick("remote")),t.held==="remote"&&i(35,"放回电视柜（原位）",()=>this.putOn("home")),i(70,t.tvOn?"按电视开关（关）":"按电视开关（开）",()=>this.tvPower())),l&&(i(40,"坐下写作业",()=>this.sit("desk")),t.held==="pencil"&&i(45,"把铅笔放书桌上",()=>this.putOn("desk")),t.held==="remote"&&i(46,"把遥控器放书桌上",()=>this.putOn("desk")),t.held==="none"&&t.remoteAt==="desk"&&i(31,"拿起书桌上的遥控器",()=>this.pick("remote"))),d&&(t.remoteAt==="crack"&&t.held==="none"&&(t.pose==="crouch"?i(25,"摸坐垫缝",()=>this.startProgress("在坐垫缝里摸……",1.6,()=>this.digRemote())):i(26,"蹲下（C）才够得着坐垫缝",void 0,!0)),i(55,"坐到沙发正中",()=>this.sit("sofa")),t.held==="remote"&&i(60,"塞进沙发缝",r))}n.sort((l,d)=>l.prio-d.prio);const a=["E","F","G"],o=[];for(const l of n.filter(d=>!d.disabled)){if(o.length>=3)break;o.push({key:a[o.length],label:l.label,run:l.run})}const c=n.find(l=>l.disabled);return c&&o.length<3&&o.push({key:"·",label:c.label,disabled:!0}),o}doAction(t){const e=this.actions().find(n=>n.key===t&&!n.disabled);e&&e.run&&(e.run(),this.sound.ui("pick"))}startProgress(t,e,n,i=!1){this.progress={label:t,dur:e,el:0,done:n,writing:i}}pick(t){const e=this.s;e.held==="none"&&(e.held=t,t==="remote"?(e.remoteAt==="crack"&&(e.prep.remote=!0),e.usedRemote=!0,e.remoteAt="hand",this.ui.showToast("拿着遥控器：R 电源 · T 换台 · V 音量",2.6)):t==="pencil"?e.pencilAt="hand":e.walletAt="hand")}putOn(t){const e=this.s;e.held==="remote"?e.remoteAt=t:e.held==="pencil"?(e.pencilAt=t==="desk"?"desk":"table",t==="desk"&&e.act===1&&(e.prep.pencil=!0)):e.held==="wallet"&&(e.walletAt="table"),e.held="none"}digRemote(){this.s.remoteAt!=="crack"||this.s.held!=="none"||(this.pick("remote"),this.kidSay("找到啦！"))}stuffRemote(){this.s.held==="remote"&&(this.s.held="none",this.s.remoteAt="crack")}openHomework(){this.s.hwOpen=!0,this.s.act===1&&(this.s.prep.hw=!0)}writeDraft(){const t=this.s;t.hwOpen||(t.hwOpen=!0),t.drafts<3&&t.drafts++;const e=Wa(t.qa,t.qb)[t.drafts-1];this.kidSay(`（写下：${e}）`,2.2)}sit(t){const e=this.s;t==="sofa"?(e.kx=fe.sofaSit.x,e.kz=fe.sofaSit.z,e.kyaw=-Math.PI/2,e.pose="sitSofa",this.camYaw=Math.PI/2):(e.kx=fe.chair.x,e.kz=fe.chair.z,e.kyaw=0,e.pose="sitDesk",this.camYaw=Math.PI*.82)}standUp(){const t=this.s;t.pose==="sitSofa"&&(t.kx=fe.sofaStand.x,t.kz=fe.sofaStand.z),t.pose==="sitDesk"&&(t.kx=fe.chairStand.x,t.kz=fe.chairStand.z),t.pose="stand",this.progress=null}toggleCrouch(){if(this.phase!=="play")return;const t=this.s;t.pose==="stand"?t.pose="crouch":t.pose==="crouch"&&(t.pose="stand")}tvPower(){this.s.tvOn=!this.s.tvOn,this.sound.ui("tick")}remote(t){const e=this.s;if(!(this.phase!=="play"||e.held!=="remote"))if(t==="power")this.tvPower();else if(t==="channel"){if(!e.tvOn){this.kidSay("电视还没开呢。");return}if(e.momMode==="search"){this.kidSay("妈妈还没出门……再等等。");return}e.tvCh=e.tvCh===0?1:0,this.sound.ui("tick")}else e.tvVol=(e.tvVol+1)%3,this.ui.showToast(`电视：${Zr[e.tvVol]}`,1.4),this.sound.ui("tick")}special(){const t=this.s;if(this.phase==="play"){if(t.act===1&&t.momMode==="search"&&t.t<25){t.t=25,t.skippedPrep=!0,t.mx=5.45,t.mz=.95,t.momItem="bag",t.momPath=[];for(const e of["a1_say","a1_kid","a1_walk1","a1_say2","a1_look","a1_lookend","a1_walk2","a1_say3","a1_found","a1_walk3"])t.fired[e]=!0;this.ui.visionLabel.style.display="none";return}this.canFocus()&&(t.focusSkip=!0,this.progress=null,t.t=Math.max(t.t,Jr-.05),this.ui.showToast("你专心写到了妈妈回来……",2.4))}}canFocus(){const t=this.s;return t.act===5&&t.momMode==="away"&&t.pose==="sitDesk"&&t.drafts>=3&&t.t<Jr-1}giveWallet(){const t=this.s;t.walletAt="mom",t.held="none",t.gaveWallet=!0,t.walletSuspect=t.mem.heardVoice4||t.mem.sawFlicker4||t.mem.sawRemote4;let e="谢啦！好好写作业啊～",n="smile";t.mem.heardVoice4||t.mem.sawFlicker4?(e="……回来再说。",n="squint"):t.mem.sawRemote4&&(e="遥控器先放下，好好写作业。",n="squint"),this.momSay(e,n,2.6),this.momLeave(1.6)}momLeaveAt=-1;momLeave(t){this.momLeaveAt=this.s.t+t}timers=[];later(t,e){this.timers.push({at:this.time+t,fn:e})}update(t){const e=Math.min(t,.05)*(this.phase==="play"?this.timeScale:1);if(this.time+=e,this.timers.length){const n=this.timers.filter(i=>i.at<=this.time);this.timers=this.timers.filter(i=>i.at>this.time);for(const i of n)i.fn()}this.phase==="play"?this.updatePlay(e):this.phase==="intro"?this.updateIntro(e):this.phase==="dialogue"?this.updateDialogue(e):this.phase==="quiz"?this.updateQuiz(e):this.phase==="launch"&&this.updateLaunch(e),this.syncWorld(e),this.updateCamera(e),this.refreshHUD(),this.ui.tick(e,this.screenOf(this.mom,1.95),this.screenOf(this.kid,1.2))}updatePlay(t){const e=this.s;e.t+=t,this.timeline(),this.updateMom(t),this.updateKid(t),this.updateProgress(t),this.updateObservation(t),this.updateClues(t),this.updateTasks(),this.updateTVText()}updateKid(t){const e=this.s,n=(this.keys.has("KeyD")||this.keys.has("ArrowRight")?1:0)-(this.keys.has("KeyA")||this.keys.has("ArrowLeft")?1:0),i=(this.keys.has("KeyS")||this.keys.has("ArrowDown")?1:0)-(this.keys.has("KeyW")||this.keys.has("ArrowUp")?1:0);this.axis.set(n,i),this.joyAxis.lengthSq()>.02&&this.axis.copy(this.joyAxis);let r=null;if(this.autoPath.length){const[o,c]=this.autoPath[0],l=new Ft(o-e.kx,c-e.kz);l.length()<.12?this.autoPath.shift():r=l.normalize()}else if(this.axis.lengthSq()>.01){const o=this.axis.clone();o.length()>1&&o.normalize();const c=-Math.sin(this.camYaw),l=-Math.cos(this.camYaw),d=Math.cos(this.camYaw),f=-Math.sin(this.camYaw);r=new Ft(c*-o.y+d*o.x,l*-o.y+f*o.x)}r&&(e.pose==="sitSofa"||e.pose==="sitDesk")&&this.standUp(),r&&this.progress&&(this.progress=null);let a=0;if(r&&(e.pose==="stand"||e.pose==="crouch")){a=(e.pose==="crouch"?1.4:3)*Math.min(1,r.length());const c=new L(e.kx+r.x*a*t,0,e.kz+r.y*a*t);if(_0(c,.24,this.world.colliders),e.momMode!=="away"){const l=c.x-e.mx,d=c.z-e.mz,f=Math.hypot(l,d);f<.55&&f>1e-4&&(c.x=e.mx+l/f*.55,c.z=e.mz+d/f*.55)}c.x=Math.min(c.x,5.45),e.kx=c.x,e.kz=c.z,e.kyaw=Pl(e.kyaw,Math.atan2(r.x,r.y),14,t),a>.3&&(e.totalMove+=t,e.pose==="crouch"&&(e.crouchMove+=t))}this.kidSpeed=ki(this.kidSpeed,a,12,t)}updateProgress(t){const e=this.progress;e&&(e.el+=t,e.el>=e.dur&&(this.progress=null,e.done()))}moveMomAlong(t,e){const n=this.s;if(!n.momPath.length)return this.momSpeed=ki(this.momSpeed,0,10,t),!0;const[i,r]=n.momPath[0],a=i-n.mx,o=r-n.mz,c=Math.hypot(a,o);if(c<.06)return n.momPath.shift(),n.momPath.length===0;const l=Math.min(c,e*t);return n.mx+=a/c*l,n.mz+=o/c*l,n.myaw=Pl(n.myaw,Math.atan2(a,o),10,t),this.momSpeed=ki(this.momSpeed,e,10,t),!1}updateMom(t){const e=this.s;e.momModeT+=t;const n=new L(e.kx,this.kidHeadY(),e.kz);switch(e.momMode){case"search":{this.moveMomAlong(t,1.4),e.t>9&&e.t<15?this.momGazeTarget.set(-1.6,.8,.2):e.t<4?this.momGazeTarget.copy(n):this.momGazeTarget.set(e.mx+Math.sin(e.myaw)*2,.6,e.mz+Math.cos(e.myaw)*2);break}case"away":e.mx=fe.momOutside.x+.5,e.mz=1,this.momSpeed=0;break;case"doorWallet":{this.moveMomAlong(t,1.6),this.momGazeTarget.copy(n),e.askT>0&&e.walletAt!=="mom"&&e.t>e.askT+14&&this.momLeaveAt<0&&(e.momMode="walkIn",e.mem.walkedIn4=!0,this.momSay("算了算了，我自己拿。","squint",2.4),this.setMomPath(e.walletAt==="hand"?[[4.6,.8],[3.8,1.1],[e.kx,e.kz]]:[[4.6,.8],[3.8,1.1],[.4,1.25],[-2.45,.35]])),e.askT>0&&e.t>e.askT+8&&!e.fired.a4_hurry&&e.walletAt!=="mom"&&(e.fired.a4_hurry=!0,this.momSay("快点呀～楼下还排着队呢！","squint",2.4)),this.momLeaveAt>0&&e.t>=this.momLeaveAt&&this.beginMomExit();break}case"walkIn":{e.walletAt==="hand"&&e.momPath.length&&(e.momPath[e.momPath.length-1]=[e.kx,e.kz]);const a=this.moveMomAlong(t,1.6);this.momGazeTarget.copy(e.walletAt==="table"?Xs.wallet.table:n),this.momSeesTVScreen()&&!e.mem.sawShow4&&(e.mem.sawShow4=!0,this.momSay("好哇，在看电视呢？","angry",2.4)),(e.walletAt==="hand"?Math.hypot(e.kx-e.mx,e.kz-e.mz)<1:a)&&(e.held==="wallet"&&(e.held="none"),e.walletAt="mom",e.momMode="walkOut",this.setMomPath([[.4,1.25],[3.8,1.1],[5.6,.72],[7.4,.75]]),this.momSay("写你的作业去！","squint",2.2));break}case"walkOut":{this.momGazeTarget.set(e.mx+Math.sin(e.myaw)*2,1.2,e.mz+Math.cos(e.myaw)*2),this.moveMomAlong(t,1.8)&&this.finishWalletAct();break}case"leaving":{this.momGazeTarget.set(e.mx+2,1.2,e.mz),this.moveMomAlong(t,1.6)&&this.finishWalletAct();break}case"enter":{this.moveMomAlong(t,1);const a=e.t-(fn+6);a<2?this.momGazeTarget.set(-1,.7,-.6):a<5?this.momGazeTarget.set(5,0,2.1):this.momGazeTarget.copy(n);break}case"toDesk":{this.momGazeTarget.copy(n),this.moveMomAlong(t,1.25)&&(e.momMode="atDesk",e.myaw=Math.atan2(fe.chair.x-e.mx,fe.chair.z-e.mz),this.beginDialogue());break}case"atDesk":this.momGazeTarget.copy(n);break}const i=e.door,r=this.world.doorPivot.rotation.y;this.world.doorPivot.rotation.y=ki(r,i,3.2,t)}beginMomExit(){const t=this.s;this.momLeaveAt=-1,t.momMode="leaving",this.setMomPath([[7.4,.75]])}finishWalletAct(){const t=this.s;t.momMode="away",t.door=0,this.sound.doorClose(),this.setAct(5),this.later(2.5,()=>{this.s.act===5&&this.ui.caption("（屋里一下子安静了。电视……还开吗？）","tip",5)})}updateObservation(t){const e=this.s;if((e.momMode==="doorWallet"||e.momMode==="walkIn")&&(e.askT>0&&e.t>e.askT+1.4&&e.tvOn&&!e.mem.heardVoice4&&!e.mem.sawFlicker4&&(e.tvVol===0?(e.mem.heardVoice4=!0,this.momSay("嗯？屋里谁在说话？","squint",2.6)):(e.mem.sawFlicker4=!0,this.momSay("屋里什么在闪？","squint",2.6))),e.held==="remote"&&this.momSeesKid(10,60,!0)&&(e.remoteSeen+=t,e.remoteSeen>.6&&!e.mem.sawRemote4&&(e.mem.sawRemote4=!0,Kt(this.mom,"squint"),this.ui.caption("（妈妈的目光落在你手里的遥控器上……）","tip",3)))),e.momMode==="enter"||e.momMode==="toDesk"){const n=e.t-(fn+6);e.tvOn&&!e.mem.tvOn6&&n>.4&&(e.mem.tvOn6=e.tvVol===2?"glow":"voice",Kt(this.mom,"surprised")),!(e.momMode==="enter"&&n>=2&&n<5)&&e.pose!=="sitDesk"&&this.momSeesKid(12,50)&&(e.sneak+=t,e.sneak>.45&&!e.mem.sawSneak6&&(e.mem.sawSneak6=!0,Kt(this.mom,"squint"),this.ui.sayMom("嗯？",1.2)))}}updateClues(t){const e=this.s;if(!e.tvOn||e.tvCh!==1)return;const n=e.t-on,i=this.viewQuality();n>=0&&(i>0||this.tvHearing()>0)&&(e.everWatched=!0);const r=o=>n>=o[0]&&n<o[1];r(Pe.starWin)&&i>=2&&(e.clue.star+=t),r(Pe.moonWin)&&i>=2&&(e.clue.moon+=t),r(Pe.tailWin)&&i>=1&&(e.clue.tail+=t),r(Pe.revealWin)&&i>=1&&(e.clue.reveal+=t),r(Pe.audioWin)&&this.tvHearing()>0&&(e.clue.audio+=t);const a=i===2?2:i;a!==this.lastQualityTip&&e.momMode==="away"&&(this.lastQualityTip=a)}clueFlags(){const t=this.s.clue;return{tail:t.tail>=2.5,audio:t.audio>=4.5,star:t.star>=2,moon:t.moon>=2,pattern:t.star>=2&&t.moon>=2,reveal:t.reveal>=3}}updateTVText(){const t=this.s,e=t.t-on,n=this.tv.lineAt(t.t,e),i=this.tvHearing();let r="";n&&i>0?r=`📺 ${n.who}：${n.text}`:n&&t.tvOn&&t.tvVol===2&&this.viewQuality()>0&&(r="📺（静音中……只看得见画面）"),r!==this.lastTVLine&&(this.lastTVLine=r,this.ui.setText(this.ui.tvsub,r),this.ui.tvsub.style.display=r?"block":"none")}evidence(){const t=this.s;return{tvOnNow:t.tvOn?t.tvVol===2?"glow":"voice":"",sawShow4:t.mem.sawShow4,remoteInHand:t.held==="remote",heardVoice4:t.mem.heardVoice4,sawSneak6:t.mem.sawSneak6,notAtDesk:t.pose!=="sitDesk",sawRemote4:t.mem.sawRemote4,sawFlicker4:t.mem.sawFlicker4,remoteOut:t.remoteAt==="table"||t.remoteAt==="desk",pencilAway:t.pencilAt==="table",homeworkClosed:!t.hwOpen}}endEvidence=null;beginDialogue(){const t=this.s;this.progress=null,this.settleCleanup(),this.toggleTasks(!1);const e=this.evidence();this.endEvidence=e;const n=T0(e);this.lastFlaw=n.flaw,t.pose!=="sitDesk"&&(this.sit("desk"),this.ui.caption("（被妈妈叫回书桌前坐好）","tip",3)),t.held==="remote"&&this.ui.caption("（你一本正经地低头写字……手里握着的却是遥控器）","tip",4.5),t.kyaw=Math.atan2(t.mx-t.kx,t.mz-t.kz),this.phase="dialogue",t.act=7,this.ui.showToast("妈妈的第一个问题",2),this.dlgRound=1,this.dlg={script:n,queue:n.open.slice(),cur:null,curT:0,curDur:0,stage:"open",chosen:-1},this.nextLine()}beginFollowUp(){const t=this.s,e=this.clueFlags(),n={neighborHeard:t.neighborHeard,sawReveal:e.reveal,usedRemote:t.usedRemote,gaveWallet:t.gaveWallet,walletSuspect:t.walletSuspect,drafts:t.drafts,neverWatched:!t.everWatched},i=w0(n);this.lastFlaw=i.flaw,this.ui.quiz.style.display="none",this.phase="dialogue",t.act=8,this.ui.showToast("妈妈的第三个问题",2),this.dlgRound=3,this.dlg={script:i,queue:i.open.slice(),cur:null,curT:0,curDur:0,stage:"open",chosen:-1},this.nextLine()}finishRound(){const t=this.dlg;if(!t)return;this.ui.dialog.style.display="none";const e=this.dlgRound===1?"q1":"q3";e in this.s.tasks||this.completeTask(e,t.script.basePts??0),this.dlgRound===1?this.beginQuiz():this.beginBonusQ()}nextLine(){const t=this.dlg;if(!t)return;const e=t.queue.shift();if(!e){if(t.stage==="open"&&t.script.choices){t.stage="choice",this.showChoices();return}t.stage="done",this.finishRound();return}t.cur=e,t.curT=0,t.curDur=1.6+e.text.length*.07,e.who==="mom"?(e.mood&&Kt(this.mom,e.mood),this.fire.visible=e.mood==="angry",this.sound.voice(.07,void 0,.85)):e.who==="tv"&&this.sound.voice(.09,void 0,1.3),this.ui.dialog.style.display="block";const n=this.dlgRound===1?"第一问 · ":"第三问 · ";this.ui.setText(this.ui.dialogWho,n+(e.who==="mom"?"妈妈":e.who==="tv"?"电视":"我")),this.ui.setText(this.ui.dialogText,e.text),this.ui.dialogChoices.innerHTML='<button class="zk-btn zk-small" id="btn-dlg-next">继续 ▶</button>'}showChoices(){const t=this.dlg;!t||!t.script.choices||(Kt(this.kid,"nervous"),this.ui.dialogChoices.innerHTML="",t.script.choices.forEach((e,n)=>{const i=document.createElement("button");i.className="zk-btn zk-choice",i.id=`choice-${n}`,i.innerHTML=`<span class="zk-key">${n+1}</span>${e.label}`,this.ui.dialogChoices.append(i)}))}choose(t){const e=this.dlg;if(this.phase!=="dialogue"||!e||e.stage!=="choice"||!e.script.choices)return;const n=e.script.choices[t];if(!n)return;const i=this.s;e.chosen=t,e.stage="then",n.kidMood&&Kt(this.kid,n.kidMood),n.kind==="lie"?i.lies++:n.kind==="truth"&&i.truths++,this.completeTask(this.dlgRound===1?"q1":"q3",n.pts),n.effect==="dropRemote"&&i.held==="remote"&&(i.held=i.pencilAt==="desk"?"pencil":"none",i.held==="pencil"&&(i.pencilAt="hand"),i.remoteAt="desk"),n.effect==="tvOff"&&(i.tvOn=!1),n.effect==="egg"&&(i.tvOn=!0,i.tvCh=1,i.tvVol=0),e.queue=[{who:"kid",text:n.label.replace(/[“”]/g,"")},...n.then],this.nextLine()}advanceDialogue(){const t=this.dlg;this.phase!=="dialogue"||!t||t.stage==="choice"||t.cur&&t.curT<.35||this.nextLine()}updateDialogue(t){const e=this.dlg;e&&e.stage!=="choice"&&e.cur&&(e.curT+=t,e.curT>=e.curDur&&this.nextLine())}beginQuiz(){const t=this.s;this.fire.visible=!1,t.attempts++;let e=this.dlg?.script.limit??8,n="",i="",r=[],a="sum",o=t.qa,c=t.qb;if(t.drafts>=3){const h=o+c;n=`${o} ＋ ${c} ＝ ？`,i=String(h),r=Kr([h-2,h-1,h+1,h+2].filter(p=>p>0)).slice(0,2).map(String)}else if(t.drafts>=1){a="step";const h=10-o,p=c-h;n="下一步怎么写的？",i=`${c}－${h}＝${p}`,r=[`${c}－${h}＝${p+1}`,`${c}＋${h}＝${c+h}`]}else{a="new",e=5;const h=Qr.filter(([_,v])=>_!==o||v!==c);[o,c]=h[Math.floor(Math.random()*h.length)];const p=o+c;n=`${o} ＋ ${c} ＝ ？`,i=String(p),r=Kr([p-2,p-1,p+1,p+2]).slice(0,2).map(String)}const l=Kr([i,...r]);this.qz={opts:l,mode:a,correct:l.indexOf(i),limit:e,shownT:0,startT:-1,answered:!1,intro:!0},this.phase="quiz",this.ui.quiz.style.display="flex",this.ui.setText(this.ui.quizQ,n),this.ui.quizQ.classList.toggle("zk-qsmall",a==="step");const d=Wa(t.qa,t.qb).slice(0,t.drafts),f=a==="new"?'<div class="zk-dtitle">妈妈：本子上一个字都没有？那我当场出一道！</div>':a==="step"?`<div class="zk-dtitle">妈妈：${t.qa}＋${t.qb}，你草稿只写了 ${t.drafts} 步，接着说！</div>`:'<div class="zk-dtitle">第二问 · 你的草稿</div>';this.ui.quizDraft.innerHTML=f+(d.length?d.map(h=>`<div>${h}</div>`).join(""):'<div class="zk-dim">（草稿纸上一片空白）</div>'),this.ui.quizOpts.innerHTML="",l.forEach((h,p)=>{const _=document.createElement("button");_.className=`zk-btn zk-opt${a==="step"?" zk-optwide":""}`,_.id=`opt-${p}`,_.innerHTML=`<span class="zk-key">${p+1}</span>${h}`,_.style.visibility="hidden",this.ui.quizOpts.append(_)}),this.ui.setText(this.ui.quizTimer,e===8?"现场很干净：8 秒":"有破绽：只有 5 秒！"),this.ui.quizTimerBar.style.width="100%",Kt(this.kid,"focus"),Kt(this.mom,this.lastFlaw==="clean"?"smile":"squint")}updateQuiz(t){const e=this.qz;if(!e||e.answered)return;e.shownT+=t;const n=Array.from(this.ui.quizOpts.children);if(n.forEach((i,r)=>{e.shownT>.4+r*.3&&(i.style.visibility="visible")}),e.startT<0&&e.shownT>.4+(n.length-1)*.3+.1&&(e.startT=e.shownT),e.startT>=0){const i=e.limit-(e.shownT-e.startT);this.ui.quizTimerBar.style.width=`${Ce(i/e.limit,0,1)*100}%`,this.ui.setText(this.ui.quizTimer,`剩 ${Math.max(0,i).toFixed(1)} 秒`),i<=0&&this.resolveQuiz(!1,!0)}}answer(t){const e=this.qz;this.phase!=="quiz"||!e||e.answered||e.startT<0||this.resolveQuiz(t===e.correct,!1)}resolveQuiz(t,e){const n=this.qz;if(!n)return;n.answered=!0;const i=n.shownT-n.startT;if(t){const r=i<=3?10:7;this.completeTask("q2",r),this.sound.ui("ok"),this.passes++,Kt(this.mom,"smile"),Kt(this.kid,"happy"),this.ui.sayMom(r===10?"这么快？算得对！":"嗯，算得对。",2),this.ui.setText(this.ui.quizTimer,r===10?"秒答！答对了":"答对了！")}else this.completeTask("q2",0),this.sound.ui("bad"),this.fails++,Kt(this.mom,"angry"),Kt(this.kid,"shock"),this.ui.sayMom(e?"说话呀？！":"……你再算算？",2),this.ui.setText(this.ui.quizTimer,e?"超时了……":"算错了……");this.later(1.4,()=>this.beginFollowUp())}beginBonusQ(){this.phase="bonusQ",this.fire.visible=!1,Kt(this.mom,"normal"),this.ui.bonusBox.style.display="flex",this.ui.bonusBox.innerHTML=`<div class="zk-card zk-bonuscard">
      <div class="zk-dtitle">妈妈去厨房放酱油了……趁现在，悄悄回想一下：</div>
      <div class="zk-bq">是谁调包了鹅侦探的冠军奖杯？</div>
      <div class="zk-dim">（答对 +${Ws} 隐藏分）</div>
      <div class="zk-brow" id="bonus-box">
        <button class="zk-btn" id="bonus-0"><span class="zk-key">1</span>浣熊团团</button>
        <button class="zk-btn" id="bonus-1"><span class="zk-key">2</span>狐猴阿环</button>
        <button class="zk-btn" id="bonus-2"><span class="zk-key">3</span>松鼠栗栗</button>
      </div>
      <button class="zk-btn zk-small" id="btn-bonus-skip">没看懂，跳过</button></div>`}bonus(t){if(this.phase!=="bonusQ"||this.bonusAnswer)return;const e=document.getElementById("bonus-box");if(t<0)this.bonusAnswer="skip";else{const n=t===1;this.bonusAnswer=n?"right":"wrong",e&&(e.innerHTML=n?`<b class="zk-ok">✔ 答对了！+${Ws}</b>&nbsp; 环纹尾巴 + 送信的 —— 只有狐猴阿环两样都对得上。`:'<b class="zk-red">✘ 不是哦。</b>&nbsp; 结算时给你看看你错过了什么……'),this.sound.ui(n?"ok":"bad")}this.later(t<0?.1:1.8,()=>this.showResult())}showResult(){const t=this.s;this.phase="result",this.ui.bonusBox.style.display="none",this.ui.quiz.style.display="none",this.toggleTasks(!1);try{localStorage.setItem("zk_played_l1","1")}catch{}const e=this.groupScores(),n=this.flawsSeen(),i=this.computeTotal(),r=P0(i),a=N0({tvPts:e.tv,hwPts:e.hw,crouchMove:t.crouchMove,totalMove:t.totalMove,lies:t.lies,truths:t.truths,cleanPts:e.clean},t.qa*7+t.qb+Math.floor(i));this.result={total:i,grade:r,persona:a,flaws:n,groups:e};const o=this.clueFlags();let c=0;const l=()=>(c+=.28,`style="animation-delay:${c.toFixed(2)}s"`),d=u=>{const b=Fi[u],C=ss.filter(S=>S.group===u).map(S=>{const E=t.tasks[S.id]??0;return`<div class="zk-rr ${E>0?"ok":"miss"}" ${l()}><span>${E>0?"✔":"✘"} ${S.label}</span><b>+${E}</b></div>`}).join("");return`<section><h3>${b.icon} ${b.title.split(" · ")[0]} <small>${e[u]}/${b.max}</small></h3>${C}</section>`},f=[["tail",o.tail,"🦝","撕标签的是环纹尾巴"],["audio",o.audio,"🐌","证人：“归我这个送信的”"],["pattern",o.pattern,"🌙","星星变月亮，被调包"],["reveal",o.reveal,"🎩","帽子掉落：真凶阿环"]].map(([u,b,C,S])=>`<div class="zk-comic ${b?"seen":"missed"}" data-id="${u}"><div class="zk-cicon">${C}</div><div>${S}</div>${b?"":'<div class="zk-sticky">你错过了这一格</div>'}</div>`).join(""),h=Math.min(Vs,n.length*Gs),p=n.length?n.map(u=>`<div class="zk-rr bad" ${l()}><span>👀 ${u}</span><b>−${Gs}</b></div>`).join("")+(n.length*Gs>Vs?`<div class="zk-dim">（最多扣 ${Vs} 分）</div>`:""):`<div class="zk-rr ok" ${l()}><span>✨ 什么都没发现</span><b>−0</b></div>`,_=`<div class="zk-rr ${this.bonusAnswer==="right"?"ok":"miss"}" ${l()}><span>🌟 趣味问题：${this.bonusAnswer==="right"?"答对了":this.bonusAnswer==="skip"?"跳过":"答错了"}</span><b>+${this.bonusAnswer==="right"?Ws:0}</b></div>`,v=c+.6;this.ui.ledger.style.display="flex",this.ui.ledger.innerHTML=`<div class="zk-card zk-ledger">
      <div class="zk-ltitle">📒 妈妈的检查表${this.practice?' <small class="zk-dim">（练习局）</small>':""}</div>
      <div class="zk-lgrid">
        ${d("hw")}${d("tv")}
        <section>${d("clean").replace("<section>","").replace("</section>","")}<h3 class="zk-mt">⚠️ 妈妈发现的破绽 <small>−${h}</small></h3>${p}${_}</section>
        ${d("talk")}
      </div>
      <div class="zk-comics"><b>大结局回顾</b>${f}</div>
      <div class="zk-lfoot"><div class="zk-total" style="animation-delay:${v.toFixed(2)}s">总分 <b>${i}</b>${i>100?" / 100 超神":""}</div>
        <button class="zk-btn zk-big zk-delayed" id="btn-ending" style="animation-delay:${(v+.4).toFixed(2)}s">看结局 ▶</button></div>
    </div>`;const m=Math.round(c/.28);for(let u=1;u<=m;u++)this.later(u*.28,()=>this.sound.ui("tick"));this.later(v,()=>this.sound.ui(i>=50?"ok":"boom"));for(const u of Array.from(this.ui.ledger.querySelectorAll(".zk-comic.missed")))u.addEventListener("click",()=>u.classList.add("peek"))}beginEnding(){if(this.phase!=="result"||!this.result)return;const t=this.result;if(this.ui.ledger.style.display="none",t.grade.key==="F"){this.beginLaunch();return}this.phase="ending",Kt(this.mom,t.grade.momMood),Kt(this.kid,t.grade.kidMood),this.fire.visible=t.grade.key==="C",this.ui.sayMom(t.grade.momLine,4),this.sound.voice(.07,void 0,.85),this.ui.ending.style.display="grid",this.ui.ending.innerHTML=`<div class="zk-estamp g${t.grade.key}">${t.grade.badge}</div>
      <div class="zk-etitle">${t.grade.title}</div>
      <div class="zk-ecap">妈妈：“${t.grade.momLine}”<br/><span>${t.grade.caption}</span></div>
      <button class="zk-btn zk-big" id="btn-card">查看我的偷感人格卡 ▶</button>`}beginLaunch(){this.ui.quiz.style.display="none",this.phase="launch",this.launchT=0,this.launchItem=this.s.held==="remote"?"remote":"pencil",this.ui.launchSkip.style.display="block",this.ui.launchText.style.display="block",this.ui.setText(this.ui.launchText,"你给我——上天去反省！"),Kt(this.mom,"angry"),Kt(this.kid,"shock"),this.fire.visible=!0,this.sound.ui("boom")}resetLaunchVisuals(){this.fire.visible=!1,this.shock.visible=!1,this.flyChair.visible=!1,this.world.roof.visible=!1,this.world.space.visible=!1,this.scene.background=new zt("#f1e6d2")}updateLaunch(t){this.launchT+=t;const e=this.launchT,n=this.kid.root;if(e<.7)this.shock.visible=!1;else if(e<1.7){const i=e-.7;if(this.shock.visible=!0,this.shock.position.set(this.s.mx,1,this.s.mz),this.shock.scale.setScalar(.5+i*9),this.shock.material.opacity=Math.max(0,.9-i),this.flyChair.visible=!0,n.position.set(fe.chair.x,i*i*9,fe.chair.z),n.rotation.set(i*3,0,i*2),this.flyChair.position.copy(n.position),this.flyChair.rotation.copy(n.rotation),i>.25&&!this.world.roof.visible){this.world.roof.visible=!0,this.world.roof.position.set(fe.chair.x,2.85,fe.chair.z),this.sound.ui("whoosh");for(const r of this.world.roof.children)r.position.set((Math.random()-.5)*.6,0,(Math.random()-.5)*.6)}if(this.world.roof.visible)for(const r of this.world.roof.children){const a=r.userData.v,o=r.userData.spin;r.position.addScaledVector(a,t),a.y-=9*t,r.rotation.x+=o.x*t,r.rotation.y+=o.y*t}}else if(e<4.2){this.ui.setText(this.ui.launchText,"大结局我还没看完——！"),this.world.space.visible=!0,this.scene.background=new zt("#05060f"),this.shock.visible=!1,this.world.roof.visible=!1,this.fire.visible=!1,this.mom.root.visible=!1;const i=e-1.7;n.position.set(this.world.space.position.x-1+i*.6,this.world.space.position.y+.3+Math.sin(i*2)*.2,this.world.space.position.z),n.rotation.set(i*1.2,i*.8,i*1.5),this.flyChair.position.copy(n.position).add(new L(.6,-.4,.3)),this.flyChair.rotation.set(i*2,i,0),Kt(this.kid,"dizzy"),i>.9&&!this.cardShot&&this.capture&&(this.ui.launchText.style.visibility="hidden",this.updateCamera(0),this.cardShot=this.capture(),this.ui.launchText.style.visibility="")}else this.endLaunch()}endLaunch(){if(!this.cardShot&&this.capture){this.launchT=3,this.world.space.visible=!0,this.scene.background=new zt("#05060f");const t=this.world.space.position;this.kid.root.position.set(t.x-.2,t.y+.3,t.z),this.updateCamera(0),this.cardShot=this.capture()}this.ui.launchSkip.style.display="none",this.ui.launchText.style.display="none",this.resetLaunchVisuals(),this.showCard()}showCard(){const t=this.result;if(!t||this.phase==="card"||this.phase!=="ending"&&this.phase!=="launch")return;this.ui.ending.style.display="none",this.ui.clearBubbles(),this.phase="card",this.fire.visible=!1,!this.cardShot&&this.capture&&(Kt(this.kid,t.grade.key==="S"?"happy":t.grade.kidMood),this.cardShot=this.capture());const e=t.groups,n=t.persona;if(this.shareText=`我在《妈，我在写作业！》里是【${n.name}】(${n.code.replace(/·/g,"")})，偷感等级 ${t.grade.badge}「${t.grade.title}」，${t.total} 分。你能偷看几秒？`,!this.practice)try{const r=JSON.parse(localStorage.getItem("zk_best_l1")??"null");(!r||t.total>r.total)&&localStorage.setItem("zk_best_l1",JSON.stringify({total:t.total,badge:t.grade.badge,title:t.grade.title,name:n.name,code:n.code}))}catch{}const i=n.letters.map(r=>`<div class="zk-letter"><b>${r}</b><small>${k0[r]}</small></div>`).join("");this.ui.card.style.display="flex",this.ui.card.innerHTML=`<div class="zk-cardbox">
      <div class="zk-cardimg"><div class="zk-dim">卡片生成中……</div></div>
      <div class="zk-cardside">
        <div class="zk-dtitle">你的偷感人格</div>
        <div class="zk-letters">${i}</div>
        <div class="zk-pname">「${n.name}」</div>
        <p class="zk-roast">“${n.roast}”</p>
        <div class="zk-cbtns">
          <button class="zk-btn" id="btn-card-save">💾 保存卡片</button>
          <button class="zk-btn" id="btn-card-copy">📋 复制分享文案</button>
        </div>
        <div class="zk-cbtns">
          <button class="zk-btn zk-big" id="btn-replay">再来一局</button>
          ${this.checkpoint?'<button class="zk-btn zk-small" id="btn-retry-cp">从妈妈回家前重来（练习）</button>':""}
        </div>
        <div class="zk-dim zk-copied" id="card-msg"></div>
      </div></div>`,R0({grade:t.grade,persona:n,total:t.total,caught:t.flaws.length,shot:this.cardShot,practice:this.practice,bars:[{label:"追剧",v:e.tv,max:Fi.tv.max},{label:"作业",v:e.hw,max:Fi.hw.max},{label:"灭迹",v:e.clean,max:Fi.clean.max},{label:"嘴皮",v:e.talk,max:Fi.talk.max}]}).then(r=>{this.cardURL=r;const a=this.ui.card.querySelector(".zk-cardimg");a&&this.phase==="card"&&(a.innerHTML=`<img src="${r}" alt="偷感人格卡" />`)})}saveCard(){if(!this.cardURL)return;const t=document.createElement("a");t.href=this.cardURL,t.download="妈我在写作业-偷感人格卡.png",document.body.append(t),t.click(),t.remove(),this.cardMsg("已保存卡片图片")}copyShare(){const t=this.shareText,e=()=>this.cardMsg("分享文案已复制！");try{if(navigator.clipboard?.writeText){navigator.clipboard.writeText(t).then(e,()=>this.copyFallback(t));return}}catch{}this.copyFallback(t)}copyFallback(t){const e=document.createElement("textarea");e.value=t,document.body.append(e),e.select();let n=!1;try{n=document.execCommand("copy")}catch{n=!1}e.remove(),this.cardMsg(n?"分享文案已复制！":t)}cardMsg(t){const e=document.getElementById("card-msg");e&&(e.textContent=t)}placeItem(t,e,n,i=0){n?(t.parent!==n&&n.add(t),t.position.set(0,-.01,.04),t.rotation.set(0,0,0),t.visible=!0):e?(t.parent!==this.scene&&this.scene.add(t),t.position.copy(e),t.rotation.set(0,i,0),t.visible=!0):t.visible=!1}syncWorld(t){const e=this.s,n=this.phase==="launch"&&this.launchT>=.7;n||(this.kid.root.position.set(e.kx,0,e.kz),this.kid.root.rotation.set(0,e.kyaw,0));const i=(this.progress?.writing??!1)||this.phase==="quiz"||this.phase==="dialogue"&&e.held==="remote";if(Il(this.kid,t,this.kidSpeed,n?"fly":e.pose,this.time,i),this.phase==="play"&&!this.progress){const u=this.kid;e.momMode==="doorWallet"||e.momMode==="enter"||e.momMode==="toDesk"?Kt(u,"nervous"):e.tvOn&&e.tvCh===1&&this.viewQuality()>0?Kt(u,"happy"):(u.mood!=="normal"&&u.mood!=="nervous"||u.mood==="nervous"&&e.momMode==="away")&&Kt(u,"normal")}else this.progress?.writing&&Kt(this.kid,"focus");this.mom.root.position.set(e.mx,0,e.mz),this.mom.root.rotation.y=e.myaw,this.mom.root.visible=e.momMode!=="away"&&!(this.phase==="launch"&&this.launchT>=1.7),Il(this.mom,t,this.momSpeed,"stand",this.time);const r=this.momGazeTarget,a=Math.atan2(r.x-e.mx,r.z-e.mz)-e.myaw;let o=Math.atan2(Math.sin(a),Math.cos(a));o=Ce(o,-1.1,1.1),this.mom.head.rotation.y=ki(this.mom.head.rotation.y,o,6,t);const c=Math.atan2(1.4-r.y,Math.max(.5,Math.hypot(r.x-e.mx,r.z-e.mz)));this.mom.head.rotation.x=ki(this.mom.head.rotation.x,Ce(c*.8,-.3,.6),6,t);const l=this.world.visionFan,d=e.momMode==="search"&&e.t>9&&e.t<15&&this.ui.visionLabel.style.display!=="none";if(l.visible=d,d){l.position.set(e.mx,.02,e.mz);const u=this.momGazeDir();l.rotation.set(-Math.PI/2,0,Math.atan2(-u.y,u.x)),l.material.opacity=.22+Math.sin(this.time*5)*.05}this.momKeys.visible=e.momItem==="keys"||e.momMode!=="search"&&e.momItem!=="none",this.momBag.visible=e.momItem==="bag"||e.momItem==="keys",this.momFullBag.visible=e.momItem==="fullbag";const f=this.kid.handR;this.placeItem(this.items.remote,e.remoteAt==="hand"?null:Xs.remote[e.remoteAt],e.remoteAt==="hand"?f:null,e.remoteAt==="crack"?.3:.4),e.remoteAt==="crack"&&this.items.remote.rotation.set(.5,.3,.2),this.placeItem(this.items.wallet,e.walletAt==="table"?Xs.wallet.table:null,e.walletAt==="hand"?f:e.walletAt==="mom"?this.mom.handR:null,.2),this.placeItem(this.items.pencil,e.pencilAt==="hand"?null:Xs.pencil[e.pencilAt],e.pencilAt==="hand"?f:null,1.2),n&&this.launchItem==="pencil"&&e.pencilAt!=="hand"&&this.placeItem(this.items.pencil,null,f),this.world.homework.closed.visible=!e.hwOpen,this.world.homework.open.visible=e.hwOpen;const h=`${e.qa}|${e.qb}|${e.drafts}`;e.hwOpen&&h!==this.hwKey&&(this.hwKey=h,V0(this.world,e.qa,e.qb,e.drafts)),this.tv.on=e.tvOn,this.tv.channel=e.tvCh,this.tv.volume=e.tvVol,this.tv.draw(this.time+e.t,e.t-on);const p=.75+Math.sin(this.time*13)*.15+Math.sin(this.time*31)*.1;this.world.tvGlow.intensity=e.tvOn?1.6*p:0,this.world.tvGlow.color.copy(this.tv.avg);const _=this.world.glassMat;e.tvOn?_.emissive.copy(this.tv.avg).multiplyScalar(.55*p):_.emissive.setRGB(0,0,0);const v=!!this.tv.lineAt(e.t,e.t-on),m=e.tvOn?e.tvCh===0?0:e.t-on>=Pe.adWin[0]&&e.t-on<Pe.adWin[1]?2:1:-1;if(this.sound.updateTV(this.phase==="play"||this.phase==="dialogue"?this.tvHearing()*.6:0,m,v,t),this.phase==="play"){if(e.fired.a3_shadow&&!e.fired.a4_open){const b=e.t-(Sn+11);b>0&&e.doorShadow.length&&!e.fired.a4_steps&&(e.doorShadow[0].z=Math.min(1.5,.5+b*.4),e.doorShadow[0].a=Math.max(0,1-b*.5),e.doorShadow[0].a<=0&&(e.doorShadow=[]))}const u=JSON.stringify(e.doorShadow);u!==this.stripKey&&(this.stripKey=u,G0(this.world,e.doorShadow))}}stripKey="-";updateCamera(t){const e=this.s,n=this.camera;if(this.phase==="launch"){const f=this.launchT;if(f<1.7){const h=this.kid.root.position,p=new L(-2.3,1.5,2);n.position.lerp(p,1-Math.exp(-6*t)),n.lookAt(f<.7?new L(e.mx,1.35,e.mz):new L(h.x,Math.min(h.y+.8,2.6),h.z))}else{const h=this.kid.root.position;n.position.set(h.x+1,h.y+.7,h.z+2.4),n.lookAt(h.x-.6,h.y+.2,h.z-1)}return}if(this.phase==="intro"||this.phase==="goal"){const f=os[this.introShot],h=this.phase==="goal"?1:Ce(this.introT/f.dur,0,1),p=h*h*(3-2*h);n.position.copy(f.from).lerp(f.to,p),this.camTarget.copy(f.look).lerp(f.look2??f.look,p),n.lookAt(this.camTarget);return}if(this.phase==="title"||this.phase==="howto"){const f=this.time*.12+.6;n.position.set(-1.4+Math.cos(f)*2.2,2.2,.6+Math.sin(f)*2.2),n.lookAt(-2.8,.7,-.9);return}if(this.phase==="ending"||this.phase==="card"){n.position.lerp(new L(-2.55,1.95,1.6),1-Math.exp(-4*t)),this.camTarget.lerp(new L(-4.05,.72,3.85),1-Math.exp(-4*t)),n.lookAt(this.camTarget);return}if(this.phase==="dialogue"||this.phase==="quiz"||this.phase==="bonusQ"||this.phase==="result"){const f=new L(-2.9,1.7,2.05),h=new L(-4.05,.78,3.85);n.position.lerp(f,1-Math.exp(-4*t)),this.camTarget.lerp(h,1-Math.exp(-4*t)),n.lookAt(this.camTarget);return}const i=new L(e.kx,this.kidHeadY()+.22,e.kz),r=e.pose==="crouch"?2.3:e.pose==="sitDesk"?2.2:2.9,a=new L(Math.sin(this.camYaw)*Math.cos(this.camPitch),Math.sin(this.camPitch),Math.cos(this.camYaw)*Math.cos(this.camPitch)),o=i.clone().addScaledVector(a,r),c=g0(i,o,this.world.occluders,f=>f.tag!=="wall"&&f.tag!=="bookcase"),l=r*Math.max(.18,c-.06),d=i.clone().addScaledVector(a,l);d.x=Ce(d.x,-5.82,5.8),d.z=Ce(d.z,-4.82,4.82),d.y=Ce(d.y,.35,2.65),this.camPos.lerp(d,1-Math.exp(-14*t)),this.camTarget.lerp(i,1-Math.exp(-16*t)),n.position.copy(this.camPos),n.lookAt(this.camTarget)}screenOf(t,e){const n=t.root.position.clone();n.y+=e,n.project(this.camera);const i=document.querySelector("#game > canvas"),r=i?.clientWidth??1,a=i?.clientHeight??1,o=n.z<1&&n.x>-1.1&&n.x<1.1&&n.y>-1.1&&n.y<1.2&&t.root.visible;return{x:(n.x*.5+.5)*r,y:(-n.y*.5+.5)*a,vis:o}}refreshHUD(){const t=this.s,e=this.ui,n=this.phase==="play"||this.phase==="dialogue"||this.phase==="quiz";e.tasksBtn.style.display=n?"block":"none",!n&&this.tasksOpen&&this.phase!=="bonusQ"&&this.toggleTasks(!1);const i=Fl[t.act];e.setText(e.actTitle,i&&n?i[0]:"");let r=i?i[1]:"";if(t.act===1)r=`可选准备：${t.prep.hw?"✔":"○"}翻开作业本　${t.prep.pencil?"✔":"○"}铅笔放到书桌　${t.prep.remote?"✔":"○"}摸出坐垫缝里的遥控器`;else if(t.act===2||t.act===3||t.act===5){const h=this.viewQuality(),p=t.tvOn?t.tvCh===0?"购物台":"少儿台":"电视关着",_=t.tvOn?h===2?" · 看得清清楚楚":h===1?" · 只能斜着看":" · 看不到屏幕":"";r=`${i[1]}（${p}${_} · ${Zr[t.tvVol]}）`}e.setText(e.objective,this.phase==="play"?r:"");const a=this.phase==="play",c=(a?this.actions():[]).map(h=>({key:h.key,label:h.label,id:`act-${h.key}${h.disabled?"-x":""}`,disabled:h.disabled}));e.setPrompts(c);const l=a&&t.held==="remote";e.remotePanel.style.display=l?"block":"none",l&&e.setText(e.tvStatus,`📺 ${t.tvOn?t.tvCh===0?"购物台":"少儿台":"关"} · ${Zr[t.tvVol]}`),e.crouchBtn.style.display=a&&(t.pose==="stand"||t.pose==="crouch")?"block":"none",e.setText(e.crouchBtn,t.pose==="crouch"?"C 起身":"C 蹲下");let d="";a&&t.act===1&&t.momMode==="search"&&t.t<25?d="直接开始看家 ⏭":a&&this.canFocus()&&(d="专心写到妈妈回来 ⏭"),e.special.style.display=d?"block":"none",d&&(e.setText(e.special,d),e.special.id="btn-special",e.special.dataset.kind=t.act===1?"skip-prep":"focus");const f=this.progress;e.progress.style.display=f&&a?"block":"none",f&&(e.setText(e.progressLabel,f.label),e.progressBar.style.width=`${Ce(f.el/f.dur,0,1)*100}%`);for(const h of["btn-restart","btn-help"]){const p=document.getElementById(h);p&&(p.style.display=n?"block":"none")}e.tvsub.style.display=a&&this.lastTVLine?"block":"none"}snapshotGame(){const t=this.s,e=this.clueFlags();return{phase:this.phase,started:this.phase!=="title",act:t.act,t:Math.round(t.t*100)/100,broadcast:Math.round((t.t-on)*10)/10,introShot:this.phase==="intro"?this.introShot:-1,howtoOpen:this.ui.howto.style.display!=="none",howtoPage:this.howtoPage,tasksOpen:this.tasksOpen,tasks:{...t.tasks},tasksDone:Object.values(t.tasks).filter(n=>n>0).length,groups:this.groupScores(),score:this.computeTotal(),flawsSeen:this.flawsSeen().length,grade:this.result?this.result.grade.key:"",persona:this.result?this.result.persona.code:"",personaName:this.result?this.result.persona.name:"",finalScore:this.result?this.result.total:null,practice:this.practice,cardReady:!!this.cardURL&&this.phase==="card",behavior:{lies:t.lies,truths:t.truths,crouchMove:+t.crouchMove.toFixed(1),totalMove:+t.totalMove.toFixed(1),usedRemote:t.usedRemote,everWatched:t.everWatched,neighborHeard:t.neighborHeard,gaveWallet:t.gaveWallet},momMode:t.momMode,momGone:t.momMode==="away",kid:{x:+t.kx.toFixed(2),z:+t.kz.toFixed(2),pose:t.pose,held:t.held},remoteAt:t.remoteAt,pencilAt:t.pencilAt,walletAt:t.walletAt,homeworkOpen:t.hwOpen,drafts:t.drafts,tv:{on:t.tvOn,channel:t.tvCh,volume:t.tvVol},viewQuality:this.viewQuality(),hearing:+this.tvHearing().toFixed(2),memory:{...t.mem},clues:e,clueTimes:{...t.clue},flaw:this.lastFlaw,quiz:this.qz?{opts:this.qz.opts,mode:this.qz.mode,correct:this.qz.correct,limit:this.qz.limit,timing:this.qz.startT>=0,answered:this.qz.answered}:null,round:this.dlgRound,choices:this.dlg?.stage==="choice"?(this.dlg.script.choices??[]).map(n=>n.label):[],question:`${t.qa}+${t.qb}`,attempts:t.attempts,hasCheckpoint:this.checkpoint!==null,checkpointT:this.checkpoint?this.checkpoint.t:null,passes:this.passes,fails:this.fails,restarts:this.restarts,skippedPrep:t.skippedPrep,focusSkip:t.focusSkip,momSeesKid:t.momMode!=="away"?this.momSeesKid():!1,actions:this.actions().map(n=>`${n.key}:${n.label}${n.disabled?"(x)":""}`),bonus:this.bonusAnswer,timeScale:this.timeScale,lines:wc.length}}qaWalk(t){this.autoPath=t.map(e=>[e[0],e[1]])}qaWalking(){return this.autoPath.length>0}qaCam(t,e){this.camYaw=t,this.camPitch=e}qaTimeScale(t){this.timeScale=Ce(t,1,8)}}const si=document.querySelector("#game"),dr=document.createElement("canvas");si.append(dr);const Ec=f0(si),Ac=Oc(dr,{uiRoot:"#ui-root",renderForCapture:()=>ln.render(Zi,gn)}),ln=new e0({canvas:dr,antialias:!0});ln.shadowMap.enabled=!0;ln.shadowMap.type=zl;ln.toneMapping=$a;ln.toneMappingExposure=1.05;ln.outputColorSpace=ge;const Zi=new Uh;Zi.background=new zt(i0.background);const gn=new tn(58,1,.05,400),un=new W0(Zi,gn,Ec,si);un.capture=()=>{try{return ln.render(Zi,gn),dr.toDataURL("image/jpeg",.86)}catch{return null}};function Rc(){const s=si.clientWidth,t=si.clientHeight;!(s>0)||!(t>0)||(ln.setPixelRatio(Math.min(window.devicePixelRatio,2)),ln.setSize(s,t),gn.aspect=s/t,gn.updateProjectionMatrix(),Ec.apply(s,t))}const X0=new ResizeObserver(Rc);X0.observe(si);Rc();let Xa=0,Cc=!1,Ol=performance.now();function Pc(){const s=performance.now(),t=(s-Ol)/1e3;Ol=s,un.update(t),ln.render(Zi,gn),Ac.afterRender(),Xa++,Xa===2&&(Cc=!0),requestAnimationFrame(Pc)}Pc();Ac.markReady();const q0={snapshot(){const s=gn.position,t=new L;return gn.getWorldDirection(t),{engine:"js3d",ready:Cc,frameCount:Xa,viewport:{width:si.clientWidth,height:si.clientHeight,dpr:ln.getPixelRatio()},camera:{position:[+s.x.toFixed(3),+s.y.toFixed(3),+s.z.toFixed(3)],direction:[+t.x.toFixed(3),+t.y.toFixed(3),+t.z.toFixed(3)],fov:gn.fov,aspect:+gn.aspect.toFixed(4)},game:un.snapshotGame()}},qa:{key:s=>un.key(s),release:s=>window.dispatchEvent(new KeyboardEvent("keyup",{code:s})),click:s=>un.ui.trigger(s),walk:s=>un.qaWalk(s),walking:()=>un.qaWalking(),timeScale:s=>un.qaTimeScale(s),cam:(s,t)=>un.qaCam(s,t),advance:(s,t=1/30)=>{const e=Math.max(1,Math.round(s/t));for(let n=0;n<e;n++)un.update(t);return ln.render(Zi,gn),un.snapshotGame()}}};globalThis.__GAME_PROBE__=q0;
