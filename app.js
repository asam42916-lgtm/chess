(()=>{var l0=Object.defineProperty;var c0=(i,t,e)=>t in i?l0(i,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):i[t]=e;var Ye=(i,t,e)=>c0(i,typeof t!="symbol"?t+"":t,e);var vd=0,nu=1,yd=2;var fa=1,Md=2,Gr=3,Es=0,wn=1,Yn=2,js=0,Vr=1,iu=2,su=3,ru=4,Sd=5;var tr=100,bd=101,wd=102,Ed=103,Td=104,Ad=200,Rd=201,Cd=202,Pd=203,ou=204,au=205,Id=206,Ld=207,Nd=208,Dd=209,Ud=210,Fd=211,Od=212,Bd=213,kd=214,_l=0,xl=1,vl=2,ms=3,yl=4,Ml=5,Ir=6,Sl=7,Jl=0,zd=1,Hd=2,Bi=0,lu=1,cu=2,hu=3,uu=4,fu=5,du=6,da=7;var pu=300,er=301,Wr=302,Ql=303,jl=304,Lr=1e3,Ni=1001,bl=1002,xn=1003,Gd=1004;var pa=1005;var Gn=1006,tc=1007;var ts=1008;var Kn=1009,mu=1010,gu=1011,qr=1012,ec=1013,Ti=1014,xi=1015,Ai=1016,nc=1017,ic=1018,nr=1020,_u=35902,xu=35899,vu=1021,yu=1022,Ri=1023,Zi=1026,es=1027,sc=1028,rc=1029,Ts=1030,oc=1031;var ac=1033,ma=33776,ga=33777,_a=33778,xa=33779,lc=35840,cc=35841,hc=35842,uc=35843,fc=36196,dc=37492,pc=37496,mc=37488,gc=37489,va=37490,_c=37491,xc=37808,vc=37809,yc=37810,Mc=37811,Sc=37812,bc=37813,wc=37814,Ec=37815,Tc=37816,Ac=37817,Rc=37818,Cc=37819,Pc=37820,Ic=37821,Lc=36492,Nc=36494,Dc=36495,Uc=36283,Fc=36284,ya=36285,Oc=36286;var Lo=2300,wl=2301,ml=2302,Vh=2303,Wh=2400,qh=2401,Xh=2402;var Vd=3200;var Ma=0,Wd=1,ns="",Hn="srgb",No="srgb-linear",Do="linear",ze="srgb";var gl=7680;var qd=519,Xd=512,$d=513,Yd=514,Mu=515,Kd=516,Zd=517,Su=518,bu=519,Jd=35044;var wu="300 es",pi=2e3,Nr=2001;function h0(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function u0(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Uo(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Qd(){let i=Uo("canvas");return i.style.display="block",i}var zf={},Dr=null;function Eu(...i){let t="THREE."+i.shift();Dr?Dr("log",t,...i):console.log(t,...i)}function jd(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function se(...i){i=jd(i);let t="THREE."+i.shift();if(Dr)Dr("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function re(...i){i=jd(i);let t="THREE."+i.shift();if(Dr)Dr("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Co(...i){let t=i.join(" ");t in zf||(zf[t]=!0,se(...i))}function tp(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var ep={[_l]:_l,[vl]:Ir,[yl]:yl,[ms]:Ml,[xl]:xl,[Ir]:vl,[Sl]:Sl,[Ml]:ms},Ui=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},In=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var xh=Math.PI/180,El=180/Math.PI;function Xr(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(In[i&255]+In[i>>8&255]+In[i>>16&255]+In[i>>24&255]+"-"+In[t&255]+In[t>>8&255]+"-"+In[t>>16&15|64]+In[t>>24&255]+"-"+In[e&63|128]+In[e>>8&255]+"-"+In[e>>16&255]+In[e>>24&255]+In[n&255]+In[n>>8&255]+In[n>>16&255]+In[n>>24&255]).toLowerCase()}function Re(i,t,e){return Math.max(t,Math.min(e,i))}function f0(i,t){return(i%t+t)%t}function vh(i,t,e){return(1-e)*i+e*t}function np(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Tu(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function d0(i,t){if(t.constructor===Float32Array)return i;let e=Tu(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function p0(i,t){if(t.constructor===Float32Array)return i;let e=Tu(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var Lu=class Lu{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Re(this.x,t.x,e.x),this.y=Re(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Re(this.x,t,e),this.y=Re(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Re(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Re(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Lu.prototype.isVector2=!0;var yt=Lu,cn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],f=n[s+2],u=n[s+3],h=r[o+0],d=r[o+1],g=r[o+2],v=r[o+3];if(u!==v||l!==h||c!==d||f!==g){let m=l*h+c*d+f*g+u*v;m<0&&(h=-h,d=-d,g=-g,v=-v,m=-m);let _=1-a;if(m<.9995){let x=Math.acos(m),E=Math.sin(x);_=Math.sin(_*x)/E,a=Math.sin(a*x)/E,l=l*_+h*a,c=c*_+d*a,f=f*_+g*a,u=u*_+v*a}else{l=l*_+h*a,c=c*_+d*a,f=f*_+g*a,u=u*_+v*a;let x=1/Math.sqrt(l*l+c*c+f*f+u*u);l*=x,c*=x,f*=x,u*=x}}t[e]=l,t[e+1]=c,t[e+2]=f,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],f=n[s+3],u=r[o],h=r[o+1],d=r[o+2],g=r[o+3];return t[e]=a*g+f*u+l*d-c*h,t[e+1]=l*g+f*h+c*u-a*d,t[e+2]=c*g+f*d+a*h-l*u,t[e+3]=f*g-a*u-l*h-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),f=a(s/2),u=a(r/2),h=l(n/2),d=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=h*f*u+c*d*g,this._y=c*d*u-h*f*g,this._z=c*f*g+h*d*u,this._w=c*f*u-h*d*g;break;case"YXZ":this._x=h*f*u+c*d*g,this._y=c*d*u-h*f*g,this._z=c*f*g-h*d*u,this._w=c*f*u+h*d*g;break;case"ZXY":this._x=h*f*u-c*d*g,this._y=c*d*u+h*f*g,this._z=c*f*g+h*d*u,this._w=c*f*u-h*d*g;break;case"ZYX":this._x=h*f*u-c*d*g,this._y=c*d*u+h*f*g,this._z=c*f*g-h*d*u,this._w=c*f*u+h*d*g;break;case"YZX":this._x=h*f*u+c*d*g,this._y=c*d*u+h*f*g,this._z=c*f*g-h*d*u,this._w=c*f*u-h*d*g;break;case"XZY":this._x=h*f*u-c*d*g,this._y=c*d*u-h*f*g,this._z=c*f*g+h*d*u,this._w=c*f*u+h*d*g;break;default:se("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],f=e[6],u=e[10],h=n+a+u;if(h>0){let d=.5/Math.sqrt(h+1);this._w=.25/d,this._x=(f-l)*d,this._y=(r-c)*d,this._z=(o-s)*d}else if(n>a&&n>u){let d=2*Math.sqrt(1+n-a-u);this._w=(f-l)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+c)/d}else if(a>u){let d=2*Math.sqrt(1+a-n-u);this._w=(r-c)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(l+f)/d}else{let d=2*Math.sqrt(1+u-n-a);this._w=(o-s)/d,this._x=(r+c)/d,this._y=(l+f)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Re(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,f=e._w;return this._x=n*f+o*a+s*c-r*l,this._y=s*f+o*l+r*a-n*c,this._z=r*f+o*c+n*l-s*a,this._w=o*f-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l=1-e;if(a<.9995){let c=Math.acos(a),f=Math.sin(c);l=Math.sin(l*c)/f,e=Math.sin(e*c)/f,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Nu=class Nu{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Hf.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Hf.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),f=2*(a*e-r*s),u=2*(r*n-o*e);return this.x=e+l*c+o*u-a*f,this.y=n+l*f+a*c-r*u,this.z=s+l*u+r*f-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Re(this.x,t.x,e.x),this.y=Re(this.y,t.y,e.y),this.z=Re(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Re(this.x,t,e),this.y=Re(this.y,t,e),this.z=Re(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Re(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return yh.copy(this).projectOnVector(t),this.sub(yh)}reflect(t){return this.sub(yh.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Re(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Nu.prototype.isVector3=!0;var V=Nu,yh=new V,Hf=new cn,Du=class Du{constructor(t,e,n,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){let f=this.elements;return f[0]=t,f[1]=s,f[2]=a,f[3]=e,f[4]=r,f[5]=l,f[6]=n,f[7]=o,f[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],f=n[4],u=n[7],h=n[2],d=n[5],g=n[8],v=s[0],m=s[3],_=s[6],x=s[1],E=s[4],S=s[7],P=s[2],R=s[5],p=s[8];return r[0]=o*v+a*x+l*P,r[3]=o*m+a*E+l*R,r[6]=o*_+a*S+l*p,r[1]=c*v+f*x+u*P,r[4]=c*m+f*E+u*R,r[7]=c*_+f*S+u*p,r[2]=h*v+d*x+g*P,r[5]=h*m+d*E+g*R,r[8]=h*_+d*S+g*p,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],f=t[8];return e*o*f-e*a*c-n*r*f+n*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],f=t[8],u=f*o-a*c,h=a*l-f*r,d=c*r-o*l,g=e*u+n*h+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/g;return t[0]=u*v,t[1]=(s*c-f*n)*v,t[2]=(a*n-s*o)*v,t[3]=h*v,t[4]=(f*e-s*l)*v,t[5]=(s*r-a*e)*v,t[6]=d*v,t[7]=(n*l-c*e)*v,t[8]=(o*e-n*r)*v,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return Co("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Mh.makeScale(t,e)),this}rotate(t){return Co("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Mh.makeRotation(-t)),this}translate(t,e){return Co("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Mh.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Du.prototype.isMatrix3=!0;var ue=Du,Mh=new ue,Gf=new ue().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Vf=new ue().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function m0(){let i={enabled:!0,workingColorSpace:No,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===ze&&(s.r=Ki(s.r),s.g=Ki(s.g),s.b=Ki(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===ze&&(s.r=Pr(s.r),s.g=Pr(s.g),s.b=Pr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ns?Do:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[No]:{primaries:t,whitePoint:n,transfer:Do,toXYZ:Gf,fromXYZ:Vf,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Hn},outputColorSpaceConfig:{drawingBufferColorSpace:Hn}},[Hn]:{primaries:t,whitePoint:n,transfer:ze,toXYZ:Gf,fromXYZ:Vf,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Hn}}}),i}var Ie=m0();function Ki(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Pr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var gr,Tl=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{gr===void 0&&(gr=Uo("canvas")),gr.width=t.width,gr.height=t.height;let s=gr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=gr}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Uo("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Ki(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Ki(e[n]/255)*255):e[n]=Ki(e[n]);return{data:e,width:t.width,height:t.height}}else return se("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},g0=0,Ur=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:g0++}),this.uuid=Xr(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Sh(s[o].image)):r.push(Sh(s[o]))}else r=Sh(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Sh(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Tl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(se("Texture: Unable to serialize Texture."),{})}var _0=0,bh=new V,Vn=class i extends Ui{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Ni,s=Ni,r=Gn,o=ts,a=Ri,l=Kn,c=i.DEFAULT_ANISOTROPY,f=ns){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:_0++}),this.uuid=Xr(),this.name="",this.source=new Ur(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new yt(0,0),this.repeat=new yt(1,1),this.center=new yt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ue,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(bh).x}get height(){return this.source.getSize(bh).y}get depth(){return this.source.getSize(bh).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){se(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){se(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==pu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Lr:t.x=t.x-Math.floor(t.x);break;case Ni:t.x=t.x<0?0:1;break;case bl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Lr:t.y=t.y-Math.floor(t.y);break;case Ni:t.y=t.y<0?0:1;break;case bl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Vn.DEFAULT_IMAGE=null;Vn.DEFAULT_MAPPING=pu;Vn.DEFAULT_ANISOTROPY=1;var Uu=class Uu{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],f=l[4],u=l[8],h=l[1],d=l[5],g=l[9],v=l[2],m=l[6],_=l[10];if(Math.abs(f-h)<.01&&Math.abs(u-v)<.01&&Math.abs(g-m)<.01){if(Math.abs(f+h)<.1&&Math.abs(u+v)<.1&&Math.abs(g+m)<.1&&Math.abs(c+d+_-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let E=(c+1)/2,S=(d+1)/2,P=(_+1)/2,R=(f+h)/4,p=(u+v)/4,y=(g+m)/4;return E>S&&E>P?E<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(E),s=R/n,r=p/n):S>P?S<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(S),n=R/s,r=y/s):P<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(P),n=p/r,s=y/r),this.set(n,s,r,e),this}let x=Math.sqrt((m-g)*(m-g)+(u-v)*(u-v)+(h-f)*(h-f));return Math.abs(x)<.001&&(x=1),this.x=(m-g)/x,this.y=(u-v)/x,this.z=(h-f)/x,this.w=Math.acos((c+d+_-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Re(this.x,t.x,e.x),this.y=Re(this.y,t.y,e.y),this.z=Re(this.z,t.z,e.z),this.w=Re(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Re(this.x,t,e),this.y=Re(this.y,t,e),this.z=Re(this.z,t,e),this.w=Re(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Re(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Uu.prototype.isVector4=!0;var Ke=Uu,Al=class extends Ui{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Gn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Ke(0,0,t,e),this.scissorTest=!1,this.viewport=new Ke(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Vn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Gn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Ur(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},si=class extends Al{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Fo=class extends Vn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=xn,this.minFilter=xn,this.wrapR=Ni,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Rl=class extends Vn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=xn,this.minFilter=xn,this.wrapR=Ni,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Zl=class Zl{constructor(t,e,n,s,r,o,a,l,c,f,u,h,d,g,v,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,f,u,h,d,g,v,m)}set(t,e,n,s,r,o,a,l,c,f,u,h,d,g,v,m){let _=this.elements;return _[0]=t,_[4]=e,_[8]=n,_[12]=s,_[1]=r,_[5]=o,_[9]=a,_[13]=l,_[2]=c,_[6]=f,_[10]=u,_[14]=h,_[3]=d,_[7]=g,_[11]=v,_[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Zl().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/_r.setFromMatrixColumn(t,0).length(),r=1/_r.setFromMatrixColumn(t,1).length(),o=1/_r.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),f=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let h=o*f,d=o*u,g=a*f,v=a*u;e[0]=l*f,e[4]=-l*u,e[8]=c,e[1]=d+g*c,e[5]=h-v*c,e[9]=-a*l,e[2]=v-h*c,e[6]=g+d*c,e[10]=o*l}else if(t.order==="YXZ"){let h=l*f,d=l*u,g=c*f,v=c*u;e[0]=h+v*a,e[4]=g*a-d,e[8]=o*c,e[1]=o*u,e[5]=o*f,e[9]=-a,e[2]=d*a-g,e[6]=v+h*a,e[10]=o*l}else if(t.order==="ZXY"){let h=l*f,d=l*u,g=c*f,v=c*u;e[0]=h-v*a,e[4]=-o*u,e[8]=g+d*a,e[1]=d+g*a,e[5]=o*f,e[9]=v-h*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let h=o*f,d=o*u,g=a*f,v=a*u;e[0]=l*f,e[4]=g*c-d,e[8]=h*c+v,e[1]=l*u,e[5]=v*c+h,e[9]=d*c-g,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let h=o*l,d=o*c,g=a*l,v=a*c;e[0]=l*f,e[4]=v-h*u,e[8]=g*u+d,e[1]=u,e[5]=o*f,e[9]=-a*f,e[2]=-c*f,e[6]=d*u+g,e[10]=h-v*u}else if(t.order==="XZY"){let h=o*l,d=o*c,g=a*l,v=a*c;e[0]=l*f,e[4]=-u,e[8]=c*f,e[1]=h*u+v,e[5]=o*f,e[9]=d*u-g,e[2]=g*u-d,e[6]=a*f,e[10]=v*u+h}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(x0,t,v0)}lookAt(t,e,n){let s=this.elements;return ei.subVectors(t,e),ei.lengthSq()===0&&(ei.z=1),ei.normalize(),cs.crossVectors(n,ei),cs.lengthSq()===0&&(Math.abs(n.z)===1?ei.x+=1e-4:ei.z+=1e-4,ei.normalize(),cs.crossVectors(n,ei)),cs.normalize(),Xa.crossVectors(ei,cs),s[0]=cs.x,s[4]=Xa.x,s[8]=ei.x,s[1]=cs.y,s[5]=Xa.y,s[9]=ei.y,s[2]=cs.z,s[6]=Xa.z,s[10]=ei.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],f=n[1],u=n[5],h=n[9],d=n[13],g=n[2],v=n[6],m=n[10],_=n[14],x=n[3],E=n[7],S=n[11],P=n[15],R=s[0],p=s[4],y=s[8],T=s[12],w=s[1],C=s[5],F=s[9],q=s[13],I=s[2],B=s[6],z=s[10],D=s[14],Q=s[3],Z=s[7],nt=s[11],ut=s[15];return r[0]=o*R+a*w+l*I+c*Q,r[4]=o*p+a*C+l*B+c*Z,r[8]=o*y+a*F+l*z+c*nt,r[12]=o*T+a*q+l*D+c*ut,r[1]=f*R+u*w+h*I+d*Q,r[5]=f*p+u*C+h*B+d*Z,r[9]=f*y+u*F+h*z+d*nt,r[13]=f*T+u*q+h*D+d*ut,r[2]=g*R+v*w+m*I+_*Q,r[6]=g*p+v*C+m*B+_*Z,r[10]=g*y+v*F+m*z+_*nt,r[14]=g*T+v*q+m*D+_*ut,r[3]=x*R+E*w+S*I+P*Q,r[7]=x*p+E*C+S*B+P*Z,r[11]=x*y+E*F+S*z+P*nt,r[15]=x*T+E*q+S*D+P*ut,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],f=t[2],u=t[6],h=t[10],d=t[14],g=t[3],v=t[7],m=t[11],_=t[15],x=l*d-c*h,E=a*d-c*u,S=a*h-l*u,P=o*d-c*f,R=o*h-l*f,p=o*u-a*f;return e*(v*x-m*E+_*S)-n*(g*x-m*P+_*R)+s*(g*E-v*P+_*p)-r*(g*S-v*R+m*p)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],o=t[5],a=t[9],l=t[2],c=t[6],f=t[10];return e*(o*f-a*c)-n*(r*f-a*l)+s*(r*c-o*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],f=t[8],u=t[9],h=t[10],d=t[11],g=t[12],v=t[13],m=t[14],_=t[15],x=e*a-n*o,E=e*l-s*o,S=e*c-r*o,P=n*l-s*a,R=n*c-r*a,p=s*c-r*l,y=f*v-u*g,T=f*m-h*g,w=f*_-d*g,C=u*m-h*v,F=u*_-d*v,q=h*_-d*m,I=x*q-E*F+S*C+P*w-R*T+p*y;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let B=1/I;return t[0]=(a*q-l*F+c*C)*B,t[1]=(s*F-n*q-r*C)*B,t[2]=(v*p-m*R+_*P)*B,t[3]=(h*R-u*p-d*P)*B,t[4]=(l*w-o*q-c*T)*B,t[5]=(e*q-s*w+r*T)*B,t[6]=(m*S-g*p-_*E)*B,t[7]=(f*p-h*S+d*E)*B,t[8]=(o*F-a*w+c*y)*B,t[9]=(n*w-e*F-r*y)*B,t[10]=(g*R-v*S+_*x)*B,t[11]=(u*S-f*R-d*x)*B,t[12]=(a*T-o*C-l*y)*B,t[13]=(e*C-n*T+s*y)*B,t[14]=(v*E-g*P-m*x)*B,t[15]=(f*P-u*E+h*x)*B,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,f=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,f*a+n,f*l-s*o,0,c*l-s*a,f*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,f=o+o,u=a+a,h=r*c,d=r*f,g=r*u,v=o*f,m=o*u,_=a*u,x=l*c,E=l*f,S=l*u,P=n.x,R=n.y,p=n.z;return s[0]=(1-(v+_))*P,s[1]=(d+S)*P,s[2]=(g-E)*P,s[3]=0,s[4]=(d-S)*R,s[5]=(1-(h+_))*R,s[6]=(m+x)*R,s[7]=0,s[8]=(g+E)*p,s[9]=(m-x)*p,s[10]=(1-(h+v))*p,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let o=_r.set(s[0],s[1],s[2]).length(),a=_r.set(s[4],s[5],s[6]).length(),l=_r.set(s[8],s[9],s[10]).length();r<0&&(o=-o),Si.copy(this);let c=1/o,f=1/a,u=1/l;return Si.elements[0]*=c,Si.elements[1]*=c,Si.elements[2]*=c,Si.elements[4]*=f,Si.elements[5]*=f,Si.elements[6]*=f,Si.elements[8]*=u,Si.elements[9]*=u,Si.elements[10]*=u,e.setFromRotationMatrix(Si),n.x=o,n.y=a,n.z=l,this}makePerspective(t,e,n,s,r,o,a=pi,l=!1){let c=this.elements,f=2*r/(e-t),u=2*r/(n-s),h=(e+t)/(e-t),d=(n+s)/(n-s),g,v;if(l)g=r/(o-r),v=o*r/(o-r);else if(a===pi)g=-(o+r)/(o-r),v=-2*o*r/(o-r);else if(a===Nr)g=-o/(o-r),v=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=f,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=u,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=pi,l=!1){let c=this.elements,f=2/(e-t),u=2/(n-s),h=-(e+t)/(e-t),d=-(n+s)/(n-s),g,v;if(l)g=1/(o-r),v=o/(o-r);else if(a===pi)g=-2/(o-r),v=-(o+r)/(o-r);else if(a===Nr)g=-1/(o-r),v=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=f,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=u,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=g,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};Zl.prototype.isMatrix4=!0;var Ue=Zl,_r=new V,Si=new Ue,x0=new V(0,0,0),v0=new V(1,1,1),cs=new V,Xa=new V,ei=new V,Wf=new Ue,qf=new cn,ri=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],f=s[9],u=s[2],h=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(Re(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-f,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Re(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Re(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Re(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(h,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Re(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-f,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-Re(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-f,d),this._y=0);break;default:se("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Wf.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Wf,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return qf.setFromEuler(this),this.setFromQuaternion(qf,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ri.DEFAULT_ORDER="XYZ";var Fr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},y0=0,Xf=new V,xr=new cn,Wi=new Ue,$a=new V,So=new V,M0=new V,S0=new cn,$f=new V(1,0,0),Yf=new V(0,1,0),Kf=new V(0,0,1),Zf={type:"added"},b0={type:"removed"},vr={type:"childadded",child:null},wh={type:"childremoved",child:null},hn=class i extends Ui{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:y0++}),this.uuid=Xr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new V,e=new ri,n=new cn,s=new V(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ue},normalMatrix:{value:new ue}}),this.matrix=new Ue,this.matrixWorld=new Ue,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Fr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return xr.setFromAxisAngle(t,e),this.quaternion.multiply(xr),this}rotateOnWorldAxis(t,e){return xr.setFromAxisAngle(t,e),this.quaternion.premultiply(xr),this}rotateX(t){return this.rotateOnAxis($f,t)}rotateY(t){return this.rotateOnAxis(Yf,t)}rotateZ(t){return this.rotateOnAxis(Kf,t)}translateOnAxis(t,e){return Xf.copy(t).applyQuaternion(this.quaternion),this.position.add(Xf.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis($f,t)}translateY(t){return this.translateOnAxis(Yf,t)}translateZ(t){return this.translateOnAxis(Kf,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Wi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?$a.copy(t):$a.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),So.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Wi.lookAt(So,$a,this.up):Wi.lookAt($a,So,this.up),this.quaternion.setFromRotationMatrix(Wi),s&&(Wi.extractRotation(s.matrixWorld),xr.setFromRotationMatrix(Wi),this.quaternion.premultiply(xr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(re("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Zf),vr.child=t,this.dispatchEvent(vr),vr.child=null):re("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(b0),wh.child=t,this.dispatchEvent(wh),wh.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Wi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Wi.multiply(t.parent.matrixWorld)),t.applyMatrix4(Wi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Zf),vr.child=t,this.dispatchEvent(vr),vr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(So,t,M0),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(So,S0,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,f=l.length;c<f;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),f=o(t.images),u=o(t.shapes),h=o(t.skeletons),d=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),f.length>0&&(n.images=f),u.length>0&&(n.shapes=u),h.length>0&&(n.skeletons=h),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let l=[];for(let c in a){let f=a[c];delete f.metadata,l.push(f)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};hn.DEFAULT_UP=new V(0,1,0);hn.DEFAULT_MATRIX_AUTO_UPDATE=!0;hn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Ei=class extends hn{constructor(){super(),this.isGroup=!0,this.type="Group"}},w0={type:"move"},Or=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ei,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ei,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new V,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new V),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ei,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new V,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new V,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let v of t.hand.values()){let m=e.getJointPose(v,n),_=this._getHandJoint(c,v);m!==null&&(_.matrix.fromArray(m.transform.matrix),_.matrix.decompose(_.position,_.quaternion,_.scale),_.matrixWorldNeedsUpdate=!0,_.jointRadius=m.radius),_.visible=m!==null}let f=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],h=f.position.distanceTo(u.position),d=.02,g=.005;c.inputState.pinching&&h>d+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&h<=d-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(w0)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Ei;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},ip={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},hs={h:0,s:0,l:0},Ya={h:0,s:0,l:0};function Eh(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var ve=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Hn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Ie.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=Ie.workingColorSpace){return this.r=t,this.g=e,this.b=n,Ie.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=Ie.workingColorSpace){if(t=f0(t,1),e=Re(e,0,1),n=Re(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Eh(o,r,t+1/3),this.g=Eh(o,r,t),this.b=Eh(o,r,t-1/3)}return Ie.colorSpaceToWorking(this,s),this}setStyle(t,e=Hn){function n(r){r!==void 0&&parseFloat(r)<1&&se("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:se("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);se("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Hn){let n=ip[t.toLowerCase()];return n!==void 0?this.setHex(n,e):se("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ki(t.r),this.g=Ki(t.g),this.b=Ki(t.b),this}copyLinearToSRGB(t){return this.r=Pr(t.r),this.g=Pr(t.g),this.b=Pr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Hn){return Ie.workingToColorSpace(Ln.copy(this),t),Math.round(Re(Ln.r*255,0,255))*65536+Math.round(Re(Ln.g*255,0,255))*256+Math.round(Re(Ln.b*255,0,255))}getHexString(t=Hn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Ie.workingColorSpace){Ie.workingToColorSpace(Ln.copy(this),e);let n=Ln.r,s=Ln.g,r=Ln.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,f=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=f<=.5?u/(o+a):u/(2-o-a),o){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=f,t}getRGB(t,e=Ie.workingColorSpace){return Ie.workingToColorSpace(Ln.copy(this),e),t.r=Ln.r,t.g=Ln.g,t.b=Ln.b,t}getStyle(t=Hn){Ie.workingToColorSpace(Ln.copy(this),t);let e=Ln.r,n=Ln.g,s=Ln.b;return t!==Hn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(hs),this.setHSL(hs.h+t,hs.s+e,hs.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(hs),t.getHSL(Ya);let n=vh(hs.h,Ya.h,e),s=vh(hs.s,Ya.s,e),r=vh(hs.l,Ya.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ln=new ve;ve.NAMES=ip;var Oo=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new ve(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Ji=class extends hn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ri,this.environmentIntensity=1,this.environmentRotation=new ri,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},bi=new V,qi=new V,Th=new V,Xi=new V,yr=new V,Mr=new V,Jf=new V,Ah=new V,Rh=new V,Ch=new V,Ph=new Ke,Ih=new Ke,Lh=new Ke,ps=class i{constructor(t=new V,e=new V,n=new V){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),bi.subVectors(t,e),s.cross(bi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){bi.subVectors(s,e),qi.subVectors(n,e),Th.subVectors(t,e);let o=bi.dot(bi),a=bi.dot(qi),l=bi.dot(Th),c=qi.dot(qi),f=qi.dot(Th),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let h=1/u,d=(c*l-a*f)*h,g=(o*f-a*l)*h;return r.set(1-d-g,g,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Xi)===null?!1:Xi.x>=0&&Xi.y>=0&&Xi.x+Xi.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,Xi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Xi.x),l.addScaledVector(o,Xi.y),l.addScaledVector(a,Xi.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return Ph.setScalar(0),Ih.setScalar(0),Lh.setScalar(0),Ph.fromBufferAttribute(t,e),Ih.fromBufferAttribute(t,n),Lh.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Ph,r.x),o.addScaledVector(Ih,r.y),o.addScaledVector(Lh,r.z),o}static isFrontFacing(t,e,n,s){return bi.subVectors(n,e),qi.subVectors(t,e),bi.cross(qi).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return bi.subVectors(this.c,this.b),qi.subVectors(this.a,this.b),bi.cross(qi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;yr.subVectors(s,n),Mr.subVectors(r,n),Ah.subVectors(t,n);let l=yr.dot(Ah),c=Mr.dot(Ah);if(l<=0&&c<=0)return e.copy(n);Rh.subVectors(t,s);let f=yr.dot(Rh),u=Mr.dot(Rh);if(f>=0&&u<=f)return e.copy(s);let h=l*u-f*c;if(h<=0&&l>=0&&f<=0&&l-f>0)return o=l/(l-f),e.copy(n).addScaledVector(yr,o);Ch.subVectors(t,r);let d=yr.dot(Ch),g=Mr.dot(Ch);if(g>=0&&d<=g)return e.copy(r);let v=d*c-l*g;if(v<=0&&c>=0&&g<=0)return a=c/(c-g),e.copy(n).addScaledVector(Mr,a);let m=f*g-d*u;if(m<=0&&u-f>=0&&d-g>=0)return Jf.subVectors(r,s),a=(u-f)/(u-f+(d-g)),e.copy(s).addScaledVector(Jf,a);let _=1/(m+v+h);return o=v*_,a=h*_,e.copy(n).addScaledVector(yr,o).addScaledVector(Mr,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},mi=class{constructor(t=new V(1/0,1/0,1/0),e=new V(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(wi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(wi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=wi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,wi):wi.fromBufferAttribute(r,o),wi.applyMatrix4(t.matrixWorld),this.expandByPoint(wi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ka.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ka.copy(n.boundingBox)),Ka.applyMatrix4(t.matrixWorld),this.union(Ka)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,wi),wi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(bo),Za.subVectors(this.max,bo),Sr.subVectors(t.a,bo),br.subVectors(t.b,bo),wr.subVectors(t.c,bo),us.subVectors(br,Sr),fs.subVectors(wr,br),Vs.subVectors(Sr,wr);let e=[0,-us.z,us.y,0,-fs.z,fs.y,0,-Vs.z,Vs.y,us.z,0,-us.x,fs.z,0,-fs.x,Vs.z,0,-Vs.x,-us.y,us.x,0,-fs.y,fs.x,0,-Vs.y,Vs.x,0];return!Nh(e,Sr,br,wr,Za)||(e=[1,0,0,0,1,0,0,0,1],!Nh(e,Sr,br,wr,Za))?!1:(Ja.crossVectors(us,fs),e=[Ja.x,Ja.y,Ja.z],Nh(e,Sr,br,wr,Za))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,wi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(wi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:($i[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),$i[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),$i[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),$i[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),$i[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),$i[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),$i[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),$i[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints($i),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},$i=[new V,new V,new V,new V,new V,new V,new V,new V],wi=new V,Ka=new mi,Sr=new V,br=new V,wr=new V,us=new V,fs=new V,Vs=new V,bo=new V,Za=new V,Ja=new V,Ws=new V;function Nh(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Ws.fromArray(i,r);let a=s.x*Math.abs(Ws.x)+s.y*Math.abs(Ws.y)+s.z*Math.abs(Ws.z),l=t.dot(Ws),c=e.dot(Ws),f=n.dot(Ws);if(Math.max(-Math.max(l,c,f),Math.min(l,c,f))>a)return!1}return!0}var nn=new V,Qa=new yt,E0=0,bn=class extends Ui{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:E0++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Jd,this.updateRanges=[],this.gpuType=xi,this.version=0,this._normalizationScale=t!==void 0?Tu(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Qa.fromBufferAttribute(this,e),Qa.applyMatrix3(t),this.setXY(e,Qa.x,Qa.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)nn.fromBufferAttribute(this,e),nn.applyMatrix3(t),this.setXYZ(e,nn.x,nn.y,nn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)nn.fromBufferAttribute(this,e),nn.applyMatrix4(t),this.setXYZ(e,nn.x,nn.y,nn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)nn.fromBufferAttribute(this,e),nn.applyNormalMatrix(t),this.setXYZ(e,nn.x,nn.y,nn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)nn.fromBufferAttribute(this,e),nn.transformDirection(t),this.setXYZ(e,nn.x,nn.y,nn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):d0(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):p0(t,this.array)}};var Bo=class extends bn{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var ko=class extends bn{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var ge=class extends bn{constructor(t,e,n){super(new Float32Array(t),e,n)}},T0=new mi,wo=new V,Dh=new V,gs=class{constructor(t=new V,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):T0.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;wo.subVectors(t,this.center);let e=wo.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(wo,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Dh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(wo.copy(t.center).add(Dh)),this.expandByPoint(wo.copy(t.center).sub(Dh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},A0=0,di=new Ue,Uh=new hn,Er=new V,ni=new mi,Eo=new mi,_n=new V,je=class i extends Ui{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:A0++}),this.uuid=Xr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(h0(t)?ko:Bo)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ue().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return di.makeRotationFromQuaternion(t),this.applyMatrix4(di),this}rotateX(t){return di.makeRotationX(t),this.applyMatrix4(di),this}rotateY(t){return di.makeRotationY(t),this.applyMatrix4(di),this}rotateZ(t){return di.makeRotationZ(t),this.applyMatrix4(di),this}translate(t,e,n){return di.makeTranslation(t,e,n),this.applyMatrix4(di),this}scale(t,e,n){return di.makeScale(t,e,n),this.applyMatrix4(di),this}lookAt(t){return Uh.lookAt(t),Uh.updateMatrix(),this.applyMatrix4(Uh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Er).negate(),this.translate(Er.x,Er.y,Er.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ge(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&se("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new mi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){re("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new V(-1/0,-1/0,-1/0),new V(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];ni.setFromBufferAttribute(r),this.morphTargetsRelative?(_n.addVectors(this.boundingBox.min,ni.min),this.boundingBox.expandByPoint(_n),_n.addVectors(this.boundingBox.max,ni.max),this.boundingBox.expandByPoint(_n)):(this.boundingBox.expandByPoint(ni.min),this.boundingBox.expandByPoint(ni.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&re('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new gs);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){re("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new V,1/0);return}if(t){let n=this.boundingSphere.center;if(ni.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Eo.setFromBufferAttribute(a),this.morphTargetsRelative?(_n.addVectors(ni.min,Eo.min),ni.expandByPoint(_n),_n.addVectors(ni.max,Eo.max),ni.expandByPoint(_n)):(ni.expandByPoint(Eo.min),ni.expandByPoint(Eo.max))}ni.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)_n.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(_n));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,f=a.count;c<f;c++)_n.fromBufferAttribute(a,c),l&&(Er.fromBufferAttribute(t,c),_n.add(Er)),s=Math.max(s,n.distanceToSquared(_n))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&re('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){re("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new bn(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let T=0;T<n.count;T++)a[T]=new V,l[T]=new V;let f=new V,u=new V,h=new V,d=new yt,g=new yt,v=new yt,m=new V,_=new V;function x(T,w,C){c[T]=c[w]=c[C]=1,f.fromBufferAttribute(n,T),u.fromBufferAttribute(n,w),h.fromBufferAttribute(n,C),d.fromBufferAttribute(r,T),g.fromBufferAttribute(r,w),v.fromBufferAttribute(r,C),u.sub(f),h.sub(f),g.sub(d),v.sub(d);let F=1/(g.x*v.y-v.x*g.y);isFinite(F)&&(m.copy(u).multiplyScalar(v.y).addScaledVector(h,-g.y).multiplyScalar(F),_.copy(h).multiplyScalar(g.x).addScaledVector(u,-v.x).multiplyScalar(F),a[T].add(m),a[w].add(m),a[C].add(m),l[T].add(_),l[w].add(_),l[C].add(_))}let E=this.groups;E.length===0&&(E=[{start:0,count:t.count}]);for(let T=0,w=E.length;T<w;++T){let C=E[T],F=C.start,q=C.count;for(let I=F,B=F+q;I<B;I+=3)x(t.getX(I+0),t.getX(I+1),t.getX(I+2))}let S=new V,P=new V,R=new V,p=new V;function y(T){R.fromBufferAttribute(s,T),p.copy(R);let w=a[T];S.copy(w),S.sub(R.multiplyScalar(R.dot(w))).normalize(),P.crossVectors(p,w);let F=P.dot(l[T])<0?-1:1;o.setXYZW(T,S.x,S.y,S.z,F)}for(let T=0,w=n.count;T<w;++T)c[T]&&y(T);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new bn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let h=0,d=n.count;h<d;h++)n.setXYZ(h,0,0,0);let s=new V,r=new V,o=new V,a=new V,l=new V,c=new V,f=new V,u=new V;if(t)for(let h=0,d=t.count;h<d;h+=3){let g=t.getX(h+0),v=t.getX(h+1),m=t.getX(h+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,v),o.fromBufferAttribute(e,m),f.subVectors(o,r),u.subVectors(s,r),f.cross(u),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,m),a.add(f),l.add(f),c.add(f),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let h=0,d=e.count;h<d;h+=3)s.fromBufferAttribute(e,h+0),r.fromBufferAttribute(e,h+1),o.fromBufferAttribute(e,h+2),f.subVectors(o,r),u.subVectors(s,r),f.cross(u),n.setXYZ(h+0,f.x,f.y,f.z),n.setXYZ(h+1,f.x,f.y,f.z),n.setXYZ(h+2,f.x,f.y,f.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)_n.fromBufferAttribute(t,e),_n.normalize(),t.setXYZ(e,_n.x,_n.y,_n.z)}toNonIndexed(){function t(a,l){let c=a.array,f=a.itemSize,u=a.normalized,h=new c.constructor(l.length*f),d=0,g=0;for(let v=0,m=l.length;v<m;v++){a.isInterleavedBufferAttribute?d=l[v]*a.data.stride+a.offset:d=l[v]*f;for(let _=0;_<f;_++)h[g++]=c[d++]}return new bn(h,f,u)}if(this.index===null)return se("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let f=0,u=c.length;f<u;f++){let h=c[f],d=t(h,n);l.push(d)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],f=[];for(let u=0,h=c.length;u<h;u++){let d=c[u];f.push(d.toJSON(t.data))}f.length>0&&(s[l]=f,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let f=s[c];this.setAttribute(c,f.clone(e))}let r=t.morphAttributes;for(let c in r){let f=[],u=r[c];for(let h=0,d=u.length;h<d;h++)f.push(u[h].clone(e));this.morphAttributes[c]=f}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,f=o.length;c<f;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Fh=new V,R0=new V,C0=new ue,ii=class{constructor(t=new V(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Fh.subVectors(n,e).cross(R0.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(Fh),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||C0.getNormalMatrix(t),s=this.coplanarPoint(Fh).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},P0=0,Qi=class extends Ui{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:P0++}),this.uuid=Xr(),this.name="",this.type="Material",this.blending=Vr,this.side=Es,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ou,this.blendDst=au,this.blendEquation=tr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ve(0,0,0),this.blendAlpha=0,this.depthFunc=ms,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=qd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=gl,this.stencilZFail=gl,this.stencilZPass=gl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){se(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){se(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new ve().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new ii().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new yt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new yt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Yi=new V,Oh=new V,ja=new V,tl=new V,zo=class{constructor(t=new V,e=new V(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Yi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Yi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Yi.copy(this.origin).addScaledVector(this.direction,e),Yi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Oh.copy(t).add(e).multiplyScalar(.5),ja.copy(e).sub(t).normalize(),tl.copy(this.origin).sub(Oh);let r=t.distanceTo(e)*.5,o=-this.direction.dot(ja),a=tl.dot(this.direction),l=-tl.dot(ja),c=tl.lengthSq(),f=Math.abs(1-o*o),u,h,d,g;if(f>0)if(u=o*l-a,h=o*a-l,g=r*f,u>=0)if(h>=-g)if(h<=g){let v=1/f;u*=v,h*=v,d=u*(u+o*h+2*a)+h*(o*u+h+2*l)+c}else h=r,u=Math.max(0,-(o*h+a)),d=-u*u+h*(h+2*l)+c;else h=-r,u=Math.max(0,-(o*h+a)),d=-u*u+h*(h+2*l)+c;else h<=-g?(u=Math.max(0,-(-o*r+a)),h=u>0?-r:Math.min(Math.max(-r,-l),r),d=-u*u+h*(h+2*l)+c):h<=g?(u=0,h=Math.min(Math.max(-r,-l),r),d=h*(h+2*l)+c):(u=Math.max(0,-(o*r+a)),h=u>0?r:Math.min(Math.max(-r,-l),r),d=-u*u+h*(h+2*l)+c);else h=o>0?-r:r,u=Math.max(0,-(o*h+a)),d=-u*u+h*(h+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Oh).addScaledVector(ja,h),d}intersectSphere(t,e){if(t.radius<0)return null;Yi.subVectors(t.center,this.origin);let n=Yi.dot(this.direction),s=Yi.dot(Yi)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l,c=1/this.direction.x,f=1/this.direction.y,u=1/this.direction.z,h=this.origin;return c>=0?(n=(t.min.x-h.x)*c,s=(t.max.x-h.x)*c):(n=(t.max.x-h.x)*c,s=(t.min.x-h.x)*c),f>=0?(r=(t.min.y-h.y)*f,o=(t.max.y-h.y)*f):(r=(t.max.y-h.y)*f,o=(t.min.y-h.y)*f),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-h.z)*u,l=(t.max.z-h.z)*u):(a=(t.max.z-h.z)*u,l=(t.min.z-h.z)*u),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Yi)!==null}intersectTriangle(t,e,n,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,f=a.z,u=t.x-o.x,h=t.y-o.y,d=t.z-o.z,g=e.x-o.x,v=e.y-o.y,m=e.z-o.z,_=n.x-o.x,x=n.y-o.y,E=n.z-o.z,S=Math.abs(l),P=Math.abs(c),R=Math.abs(f),p,y,T,w,C,F,q,I,B,z,D,Q;if(S>=P&&S>=R?(T=l,F=u,B=g,Q=_,l>=0?(p=c,y=f,w=h,C=d,q=v,I=m,z=x,D=E):(p=f,y=c,w=d,C=h,q=m,I=v,z=E,D=x)):P>=R?(T=c,F=h,B=v,Q=x,c>=0?(p=f,y=l,w=d,C=u,q=m,I=g,z=E,D=_):(p=l,y=f,w=u,C=d,q=g,I=m,z=_,D=E)):(T=f,F=d,B=m,Q=E,f>=0?(p=l,y=c,w=u,C=h,q=g,I=v,z=_,D=x):(p=c,y=l,w=h,C=u,q=v,I=g,z=x,D=_)),T===0)return null;let Z=p/T,nt=y/T,ut=1/T,Lt=w-Z*F,Ot=C-nt*F,it=q-Z*B,Rt=I-nt*B,Pt=z-Z*Q,Xt=D-nt*Q,It=Pt*Rt-Xt*it,Yt=Lt*Xt-Ot*Pt,Fe=it*Ot-Rt*Lt;if(s){if(It<0||Yt<0||Fe<0)return null}else if((It<0||Yt<0||Fe<0)&&(It>0||Yt>0||Fe>0))return null;let Dt=It+Yt+Fe;if(Dt===0)return null;let _e=ut*(It*F+Yt*B+Fe*Q);return(Dt>0?_e<0:_e>0)?null:this.at(_e/Dt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},_s=class extends Qi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ve(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ri,this.combine=Jl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Qf=new Ue,qs=new zo,el=new gs,jf=new V,nl=new V,il=new V,sl=new V,Bh=new V,rl=new V,td=new V,ol=new V,Ne=class extends hn{constructor(t=new je,e=new _s){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){rl.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let f=a[l],u=r[l];f!==0&&(Bh.fromBufferAttribute(u,t),o?rl.addScaledVector(Bh,f):rl.addScaledVector(Bh.sub(e),f))}e.add(rl)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),el.copy(n.boundingSphere),el.applyMatrix4(r),qs.copy(t.ray).recast(t.near),!(el.containsPoint(qs.origin)===!1&&(qs.intersectSphere(el,jf)===null||qs.origin.distanceToSquared(jf)>(t.far-t.near)**2))&&(Qf.copy(r).invert(),qs.copy(t.ray).applyMatrix4(Qf),!(n.boundingBox!==null&&qs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,qs)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,f=r.attributes.uv1,u=r.attributes.normal,h=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,v=h.length;g<v;g++){let m=h[g],_=o[m.materialIndex],x=Math.max(m.start,d.start),E=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let S=x,P=E;S<P;S+=3){let R=a.getX(S),p=a.getX(S+1),y=a.getX(S+2);s=al(this,_,t,n,c,f,u,R,p,y),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,d.start),v=Math.min(a.count,d.start+d.count);for(let m=g,_=v;m<_;m+=3){let x=a.getX(m),E=a.getX(m+1),S=a.getX(m+2);s=al(this,o,t,n,c,f,u,x,E,S),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,v=h.length;g<v;g++){let m=h[g],_=o[m.materialIndex],x=Math.max(m.start,d.start),E=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let S=x,P=E;S<P;S+=3){let R=S,p=S+1,y=S+2;s=al(this,_,t,n,c,f,u,R,p,y),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,d.start),v=Math.min(l.count,d.start+d.count);for(let m=g,_=v;m<_;m+=3){let x=m,E=m+1,S=m+2;s=al(this,o,t,n,c,f,u,x,E,S),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function I0(i,t,e,n,s,r,o,a){let l;if(t.side===wn?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===Es,a),l===null)return null;ol.copy(a),ol.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(ol);return c<e.near||c>e.far?null:{distance:c,point:ol.clone(),object:i}}function al(i,t,e,n,s,r,o,a,l,c){i.getVertexPosition(a,nl),i.getVertexPosition(l,il),i.getVertexPosition(c,sl);let f=I0(i,t,e,n,nl,il,sl,td);if(f){let u=new V;ps.getBarycoord(td,nl,il,sl,u),s&&(f.uv=ps.getInterpolatedAttribute(s,a,l,c,u,new yt)),r&&(f.uv1=ps.getInterpolatedAttribute(r,a,l,c,u,new yt)),o&&(f.normal=ps.getInterpolatedAttribute(o,a,l,c,u,new V),f.normal.dot(n.direction)>0&&f.normal.multiplyScalar(-1));let h={a,b:l,c,normal:new V,materialIndex:0};ps.getNormal(nl,il,sl,h.normal),f.face=h,f.barycoord=u}return f}var Ho=class extends Vn{constructor(t=null,e=1,n=1,s,r,o,a,l,c=xn,f=xn,u,h){super(null,o,a,l,c,f,s,r,u,h),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Go=class extends bn{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Tr=new Ue,ed=new Ue,ll=[],nd=new mi,L0=new Ue,To=new Ne,Ao=new gs,$s=class extends Ne{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Go(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,L0)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new mi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Tr),nd.copy(t.boundingBox).applyMatrix4(Tr),this.boundingBox.union(nd)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new gs),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Tr),Ao.copy(t.boundingSphere).applyMatrix4(Tr),this.boundingSphere.union(Ao)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(To.geometry=this.geometry,To.material=this.material,To.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ao.copy(this.boundingSphere),Ao.applyMatrix4(n),t.ray.intersectsSphere(Ao)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Tr),ed.multiplyMatrices(n,Tr),To.matrixWorld=ed,To.raycast(t,ll);for(let o=0,a=ll.length;o<a;o++){let l=ll[o];l.instanceId=r,l.object=this,e.push(l)}ll.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Go(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ho(new Float32Array(s*this.count),s,this.count,sc,xi));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Xs=new gs,N0=new yt(.5,.5),cl=new V,xs=class{constructor(t=new ii,e=new ii,n=new ii,s=new ii,r=new ii,o=new ii){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=pi,n=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],f=r[4],u=r[5],h=r[6],d=r[7],g=r[8],v=r[9],m=r[10],_=r[11],x=r[12],E=r[13],S=r[14],P=r[15];if(s[0].setComponents(c-o,d-f,_-g,P-x).normalize(),s[1].setComponents(c+o,d+f,_+g,P+x).normalize(),s[2].setComponents(c+a,d+u,_+v,P+E).normalize(),s[3].setComponents(c-a,d-u,_-v,P-E).normalize(),n)s[4].setComponents(l,h,m,S).normalize(),s[5].setComponents(c-l,d-h,_-m,P-S).normalize();else if(s[4].setComponents(c-l,d-h,_-m,P-S).normalize(),e===pi)s[5].setComponents(c+l,d+h,_+m,P+S).normalize();else if(e===Nr)s[5].setComponents(l,h,m,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Xs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Xs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Xs)}intersectsSprite(t){Xs.center.set(0,0,0);let e=N0.distanceTo(t.center);return Xs.radius=.7071067811865476+e,Xs.applyMatrix4(t.matrixWorld),this.intersectsSphere(Xs)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(cl.x=s.normal.x>0?t.max.x:t.min.x,cl.y=s.normal.y>0?t.max.y:t.min.y,cl.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(cl)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},id=new Ue,Cl=class i{constructor(){this.coordinateSystem=pi,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];id.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new xs),n[s].setFromProjectionMatrix(id,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new xs),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var Vo=class extends Vn{constructor(t=[],e=er,n,s,r,o,a,l,c,f){super(t,e,n,s,r,o,a,l,c,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Wo=class extends Vn{constructor(t,e,n,s,r,o,a,l,c){super(t,e,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var ji=class extends Vn{constructor(t,e,n=Ti,s,r,o,a=xn,l=xn,c,f=Zi,u=1){if(f!==Zi&&f!==es)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:t,height:e,depth:u};super(h,s,r,o,a,l,f,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Ur(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},qo=class extends ji{constructor(t,e=Ti,n=er,s,r,o=xn,a=xn,l,c=Zi){let f={width:t,height:t,depth:1},u=[f,f,f,f,f,f];super(t,t,e,n,s,r,o,a,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Xo=class extends Vn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Fi=class i extends je{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],f=[],u=[],h=0,d=0;g("z","y","x",-1,-1,n,e,t,o,r,0),g("z","y","x",1,-1,n,e,-t,o,r,1),g("x","z","y",1,1,t,n,e,s,o,2),g("x","z","y",1,-1,t,n,-e,s,o,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new ge(c,3)),this.setAttribute("normal",new ge(f,3)),this.setAttribute("uv",new ge(u,2));function g(v,m,_,x,E,S,P,R,p,y,T){let w=S/p,C=P/y,F=S/2,q=P/2,I=R/2,B=p+1,z=y+1,D=0,Q=0,Z=new V;for(let nt=0;nt<z;nt++){let ut=nt*C-q;for(let Lt=0;Lt<B;Lt++){let Ot=Lt*w-F;Z[v]=Ot*x,Z[m]=ut*E,Z[_]=I,c.push(Z.x,Z.y,Z.z),Z[v]=0,Z[m]=0,Z[_]=R>0?1:-1,f.push(Z.x,Z.y,Z.z),u.push(Lt/p),u.push(1-nt/y),D+=1}}for(let nt=0;nt<y;nt++)for(let ut=0;ut<p;ut++){let Lt=h+ut+B*nt,Ot=h+ut+B*(nt+1),it=h+(ut+1)+B*(nt+1),Rt=h+(ut+1)+B*nt;l.push(Lt,Ot,Rt),l.push(Ot,it,Rt),Q+=6}a.addGroup(d,Q,T),d+=Q,h+=D}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var $o=class i extends je{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],l=[],c=new V,f=new yt;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,h=3;u<=e;u++,h+=3){let d=n+u/e*s;c.x=t*Math.cos(d),c.y=t*Math.sin(d),o.push(c.x,c.y,c.z),a.push(0,0,1),f.x=(o[h]/t+1)/2,f.y=(o[h+1]/t+1)/2,l.push(f.x,f.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new ge(o,3)),this.setAttribute("normal",new ge(a,3)),this.setAttribute("uv",new ge(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},vs=class i extends je{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let f=[],u=[],h=[],d=[],g=0,v=[],m=n/2,_=0;x(),o===!1&&(t>0&&E(!0),e>0&&E(!1)),this.setIndex(f),this.setAttribute("position",new ge(u,3)),this.setAttribute("normal",new ge(h,3)),this.setAttribute("uv",new ge(d,2));function x(){let S=new V,P=new V,R=0,p=(e-t)/n;for(let y=0;y<=r;y++){let T=[],w=y/r,C=w*(e-t)+t;for(let F=0;F<=s;F++){let q=F/s,I=q*l+a,B=Math.sin(I),z=Math.cos(I);P.x=C*B,P.y=-w*n+m,P.z=C*z,u.push(P.x,P.y,P.z),S.set(B,p,z).normalize(),h.push(S.x,S.y,S.z),d.push(q,1-w),T.push(g++)}v.push(T)}for(let y=0;y<s;y++)for(let T=0;T<r;T++){let w=v[T][y],C=v[T+1][y],F=v[T+1][y+1],q=v[T][y+1];(t>0||T!==0)&&(f.push(w,C,q),R+=3),(e>0||T!==r-1)&&(f.push(C,F,q),R+=3)}c.addGroup(_,R,0),_+=R}function E(S){let P=g,R=new yt,p=new V,y=0,T=S===!0?t:e,w=S===!0?1:-1;for(let F=1;F<=s;F++)u.push(0,m*w,0),h.push(0,w,0),d.push(.5,.5),g++;let C=g;for(let F=0;F<=s;F++){let I=F/s*l+a,B=Math.cos(I),z=Math.sin(I);p.x=T*z,p.y=m*w,p.z=T*B,u.push(p.x,p.y,p.z),h.push(0,w,0),R.x=B*.5+.5,R.y=z*.5*w+.5,d.push(R.x,R.y),g++}for(let F=0;F<s;F++){let q=P+F,I=C+F;S===!0?f.push(I,I+1,q):f.push(I+1,I,q),y+=3}c.addGroup(_,y,S===!0?1:2),_+=y}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Pl=class i extends je{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],o=[];a(s),c(n),f(),this.setAttribute("position",new ge(r,3)),this.setAttribute("normal",new ge(r.slice(),3)),this.setAttribute("uv",new ge(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(x){let E=new V,S=new V,P=new V;for(let R=0;R<e.length;R+=3)d(e[R+0],E),d(e[R+1],S),d(e[R+2],P),l(E,S,P,x)}function l(x,E,S,P){let R=P+1,p=[];for(let y=0;y<=R;y++){p[y]=[];let T=x.clone().lerp(S,y/R),w=E.clone().lerp(S,y/R),C=R-y;for(let F=0;F<=C;F++)F===0&&y===R?p[y][F]=T:p[y][F]=T.clone().lerp(w,F/C)}for(let y=0;y<R;y++)for(let T=0;T<2*(R-y)-1;T++){let w=Math.floor(T/2);T%2===0?(h(p[y][w+1]),h(p[y+1][w]),h(p[y][w])):(h(p[y][w+1]),h(p[y+1][w+1]),h(p[y+1][w]))}}function c(x){let E=new V;for(let S=0;S<r.length;S+=3)E.x=r[S+0],E.y=r[S+1],E.z=r[S+2],E.normalize().multiplyScalar(x),r[S+0]=E.x,r[S+1]=E.y,r[S+2]=E.z}function f(){let x=new V;for(let E=0;E<r.length;E+=3){x.x=r[E+0],x.y=r[E+1],x.z=r[E+2];let S=m(x)/2/Math.PI+.5,P=_(x)/Math.PI+.5;o.push(S,1-P)}g(),u()}function u(){for(let x=0;x<o.length;x+=6){let E=o[x+0],S=o[x+2],P=o[x+4],R=Math.max(E,S,P),p=Math.min(E,S,P);R>.9&&p<.1&&(E<.2&&(o[x+0]+=1),S<.2&&(o[x+2]+=1),P<.2&&(o[x+4]+=1))}}function h(x){r.push(x.x,x.y,x.z)}function d(x,E){let S=x*3;E.x=t[S+0],E.y=t[S+1],E.z=t[S+2]}function g(){let x=new V,E=new V,S=new V,P=new V,R=new yt,p=new yt,y=new yt;for(let T=0,w=0;T<r.length;T+=9,w+=6){x.set(r[T+0],r[T+1],r[T+2]),E.set(r[T+3],r[T+4],r[T+5]),S.set(r[T+6],r[T+7],r[T+8]),R.set(o[w+0],o[w+1]),p.set(o[w+2],o[w+3]),y.set(o[w+4],o[w+5]),P.copy(x).add(E).add(S).divideScalar(3);let C=m(P);v(R,w+0,x,C),v(p,w+2,E,C),v(y,w+4,S,C)}}function v(x,E,S,P){P<0&&x.x===1&&(o[E]=x.x-1),S.x===0&&S.z===0&&(o[E]=P/2/Math.PI+.5)}function m(x){return Math.atan2(x.z,-x.x)}function _(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}};var oi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){se("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let f=n[s],h=n[s+1]-f,d=(o-f)/h;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new yt:new V);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new V,s=[],r=[],o=[],a=new V,l=new Ue;for(let d=0;d<=t;d++){let g=d/t;s[d]=this.getTangentAt(g,new V)}r[0]=new V,o[0]=new V;let c=Number.MAX_VALUE,f=Math.abs(s[0].x),u=Math.abs(s[0].y),h=Math.abs(s[0].z);f<=c&&(c=f,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),h<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(Re(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(a,g))}o[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(Re(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(d=-d);for(let g=1;g<=t;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],d*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},Br=class extends oi{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new yt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let f=Math.cos(this.aRotation),u=Math.sin(this.aRotation),h=l-this.aX,d=c-this.aY;l=h*f-d*u+this.aX,c=h*u+d*f+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Il=class extends Br{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Au(){let i=0,t=0,e=0,n=0;function s(r,o,a,l){i=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,f,u){let h=(o-r)/c-(a-r)/(c+f)+(a-o)/f,d=(a-o)/f-(l-o)/(f+u)+(l-a)/u;h*=f,d*=f,s(o,a,h,d)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var sd=new V,rd=new V,kh=new Au,zh=new Au,Hh=new Au,Ys=class extends oi{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new V){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,f;this.closed||a>0?c=s[(a-1)%r]:(rd.subVectors(s[0],s[1]).add(s[0]),c=rd);let u=s[a%r],h=s[(a+1)%r];if(this.closed||a+2<r?f=s[(a+2)%r]:(sd.subVectors(s[r-1],s[r-2]).add(s[r-1]),f=sd),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(u),d),v=Math.pow(u.distanceToSquared(h),d),m=Math.pow(h.distanceToSquared(f),d);v<1e-4&&(v=1),g<1e-4&&(g=v),m<1e-4&&(m=v),kh.initNonuniformCatmullRom(c.x,u.x,h.x,f.x,g,v,m),zh.initNonuniformCatmullRom(c.y,u.y,h.y,f.y,g,v,m),Hh.initNonuniformCatmullRom(c.z,u.z,h.z,f.z,g,v,m)}else this.curveType==="catmullrom"&&(kh.initCatmullRom(c.x,u.x,h.x,f.x,this.tension),zh.initCatmullRom(c.y,u.y,h.y,f.y,this.tension),Hh.initCatmullRom(c.z,u.z,h.z,f.z,this.tension));return n.set(kh.calc(l),zh.calc(l),Hh.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new V().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function od(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,l=i*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*i+e}function D0(i,t){let e=1-i;return e*e*t}function U0(i,t){return 2*(1-i)*i*t}function F0(i,t){return i*i*t}function Po(i,t,e,n){return D0(i,t)+U0(i,e)+F0(i,n)}function O0(i,t){let e=1-i;return e*e*e*t}function B0(i,t){let e=1-i;return 3*e*e*i*t}function k0(i,t){return 3*(1-i)*i*i*t}function z0(i,t){return i*i*i*t}function Io(i,t,e,n,s){return O0(i,t)+B0(i,e)+k0(i,n)+z0(i,s)}var Yo=class extends oi{constructor(t=new yt,e=new yt,n=new yt,s=new yt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new yt){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Io(t,s.x,r.x,o.x,a.x),Io(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Ll=class extends oi{constructor(t=new V,e=new V,n=new V,s=new V){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new V){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Io(t,s.x,r.x,o.x,a.x),Io(t,s.y,r.y,o.y,a.y),Io(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Ko=class extends oi{constructor(t=new yt,e=new yt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new yt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new yt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Nl=class extends oi{constructor(t=new V,e=new V){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new V){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new V){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Zo=class extends oi{constructor(t=new yt,e=new yt,n=new yt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new yt){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Po(t,s.x,r.x,o.x),Po(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Dl=class extends oi{constructor(t=new V,e=new V,n=new V){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new V){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Po(t,s.x,r.x,o.x),Po(t,s.y,r.y,o.y),Po(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Jo=class extends oi{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new yt){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],f=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(od(a,l.x,c.x,f.x,u.x),od(a,l.y,c.y,f.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new yt().fromArray(s))}return this}},$h=Object.freeze({__proto__:null,ArcCurve:Il,CatmullRomCurve3:Ys,CubicBezierCurve:Yo,CubicBezierCurve3:Ll,EllipseCurve:Br,LineCurve:Ko,LineCurve3:Nl,QuadraticBezierCurve:Zo,QuadraticBezierCurve3:Dl,SplineCurve:Jo}),Ul=class extends oi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new $h[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let f=l[c];n&&n.equals(f)||(e.push(f),n=f)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new $h[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Ks=class extends Ul{constructor(t){super(),this.type="Path",this.currentPoint=new yt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Ko(this.currentPoint.clone(),new yt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new Zo(this.currentPoint.clone(),new yt(t,e),new yt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){let a=new Yo(this.currentPoint.clone(),new yt(t,e),new yt(n,s),new yt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Jo(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,l){let c=this.currentPoint.x,f=this.currentPoint.y;return this.absellipse(t+c,e+f,n,s,r,o,a,l),this}absellipse(t,e,n,s,r,o,a,l){let c=new Br(t,e,n,s,r,o,a,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let f=c.getPoint(1);return this.currentPoint.copy(f),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},gi=class extends Ks{constructor(t){super(t),this.uuid=Xr(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new Ks().fromJSON(s))}return this}};function H0(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=sp(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=X0(i,t,r,e)),i.length>80*e){a=i[0],l=i[1];let f=a,u=l;for(let h=e;h<s;h+=e){let d=i[h],g=i[h+1];d<a&&(a=d),g<l&&(l=g),d>f&&(f=d),g>u&&(u=g)}c=Math.max(f-a,u-l),c=c!==0?32767/c:0}return Qo(r,o,e,a,l,c,0),o}function sp(i,t,e,n,s){let r;if(s===ig(i,t,e,n)>0)for(let o=t;o<e;o+=n)r=ad(o/n|0,i[o],i[o+1],r);else for(let o=e-n;o>=t;o-=n)r=ad(o/n|0,i[o],i[o+1],r);return r&&kr(r,r.next)&&(ta(r),r=r.next),r}function Zs(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(kr(e,e.next)||Je(e.prev,e,e.next)===0)){if(ta(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Qo(i,t,e,n,s,r,o){if(!i)return;!o&&r&&J0(i,n,s,r);let a=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?V0(i,n,s,r):G0(i)){t.push(l.i,i.i,c.i),ta(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=W0(Zs(i),t),Qo(i,t,e,n,s,r,2)):o===2&&q0(i,t,e,n,s,r):Qo(Zs(i),t,e,n,s,r,1);break}}}function G0(i){let t=i.prev,e=i,n=i.next;if(Je(t,e,n)>=0)return!1;let s=t.x,r=e.x,o=n.x,a=t.y,l=e.y,c=n.y,f=Math.min(s,r,o),u=Math.min(a,l,c),h=Math.max(s,r,o),d=Math.max(a,l,c),g=n.next;for(;g!==t;){if(g.x>=f&&g.x<=h&&g.y>=u&&g.y<=d&&Ro(s,a,r,l,o,c,g.x,g.y)&&Je(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function V0(i,t,e,n){let s=i.prev,r=i,o=i.next;if(Je(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,f=s.y,u=r.y,h=o.y,d=Math.min(a,l,c),g=Math.min(f,u,h),v=Math.max(a,l,c),m=Math.max(f,u,h),_=Yh(d,g,t,e,n),x=Yh(v,m,t,e,n),E=i.prevZ,S=i.nextZ;for(;E&&E.z>=_&&S&&S.z<=x;){if(E.x>=d&&E.x<=v&&E.y>=g&&E.y<=m&&E!==s&&E!==o&&Ro(a,f,l,u,c,h,E.x,E.y)&&Je(E.prev,E,E.next)>=0||(E=E.prevZ,S.x>=d&&S.x<=v&&S.y>=g&&S.y<=m&&S!==s&&S!==o&&Ro(a,f,l,u,c,h,S.x,S.y)&&Je(S.prev,S,S.next)>=0))return!1;S=S.nextZ}for(;E&&E.z>=_;){if(E.x>=d&&E.x<=v&&E.y>=g&&E.y<=m&&E!==s&&E!==o&&Ro(a,f,l,u,c,h,E.x,E.y)&&Je(E.prev,E,E.next)>=0)return!1;E=E.prevZ}for(;S&&S.z<=x;){if(S.x>=d&&S.x<=v&&S.y>=g&&S.y<=m&&S!==s&&S!==o&&Ro(a,f,l,u,c,h,S.x,S.y)&&Je(S.prev,S,S.next)>=0)return!1;S=S.nextZ}return!0}function W0(i,t){let e=i;do{let n=e.prev,s=e.next.next;!kr(n,s)&&op(n,e,e.next,s)&&jo(n,s)&&jo(s,n)&&(t.push(n.i,e.i,s.i),ta(e),ta(e.next),e=i=s),e=e.next}while(e!==i);return Zs(e)}function q0(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&tg(o,a)){let l=ap(o,a);o=Zs(o,o.next),l=Zs(l,l.next),Qo(o,t,e,n,s,r,0),Qo(l,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function X0(i,t,e,n){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*n,l=r<o-1?t[r+1]*n:i.length,c=sp(i,a,l,n,!1);c===c.next&&(c.steiner=!0),s.push(j0(c))}s.sort($0);for(let r=0;r<s.length;r++)e=Y0(s[r],e);return e}function $0(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function Y0(i,t){let e=K0(i,t);if(!e)return t;let n=ap(e,i);return Zs(n,n.next),Zs(e,e.next)}function K0(i,t){let e=t,n=i.x,s=i.y,r=-1/0,o;if(kr(i,e))return e;do{if(kr(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let u=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=n&&u>r&&(r=u,o=e.x<e.next.x?e:e.next,u===n))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,l=o.x,c=o.y,f=1/0;e=o;do{if(n>=e.x&&e.x>=l&&n!==e.x&&rp(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){let u=Math.abs(s-e.y)/(n-e.x);jo(e,i)&&(u<f||u===f&&(e.x>o.x||e.x===o.x&&Z0(o,e)))&&(o=e,f=u)}e=e.next}while(e!==a);return o}function Z0(i,t){return Je(i.prev,i,t.prev)<0&&Je(t.next,i,i.next)<0}function J0(i,t,e,n){let s=i;do s.z===0&&(s.z=Yh(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Q0(s)}function Q0(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let o=n,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,e*=2}while(t>1);return i}function Yh(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function j0(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function rp(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function Ro(i,t,e,n,s,r,o,a){return!(i===o&&t===a)&&rp(i,t,e,n,s,r,o,a)}function tg(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!eg(i,t)&&(jo(i,t)&&jo(t,i)&&ng(i,t)&&(Je(i.prev,i,t.prev)||Je(i,t.prev,t))||kr(i,t)&&Je(i.prev,i,i.next)>0&&Je(t.prev,t,t.next)>0)}function Je(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function kr(i,t){return i.x===t.x&&i.y===t.y}function op(i,t,e,n){let s=ul(Je(i,t,e)),r=ul(Je(i,t,n)),o=ul(Je(e,n,i)),a=ul(Je(e,n,t));return!!(s!==r&&o!==a||s===0&&hl(i,e,t)||r===0&&hl(i,n,t)||o===0&&hl(e,i,n)||a===0&&hl(e,t,n))}function hl(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function ul(i){return i>0?1:i<0?-1:0}function eg(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&op(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function jo(i,t){return Je(i.prev,i,i.next)<0?Je(i,t,i.next)>=0&&Je(i,i.prev,t)>=0:Je(i,t,i.prev)<0||Je(i,i.next,t)<0}function ng(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function ap(i,t){let e=Kh(i.i,i.x,i.y),n=Kh(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function ad(i,t,e,n){let s=Kh(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function ta(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Kh(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function ig(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var Zh=class{static triangulate(t,e,n=2){return H0(t,e,n)}},Di=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];ld(t),cd(n,t);let o=t.length;e.forEach(ld);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,cd(n,e[l]);let a=Zh.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function ld(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function cd(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var ys=class i extends je{constructor(t=new gi([new yt(.5,.5),new yt(-.5,.5),new yt(-.5,-.5),new yt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let a=0,l=t.length;a<l;a++){let c=t[a];o(c)}this.setAttribute("position",new ge(s,3)),this.setAttribute("uv",new ge(r,2)),this.computeVertexNormals();function o(a){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,f=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,h=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:d-.1,v=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,_=e.extrudePath,x=e.UVGenerator!==void 0?e.UVGenerator:sg,E,S=!1,P,R,p,y;if(_){E=_.getSpacedPoints(f),S=!0,h=!1;let ht=_.isCatmullRomCurve3?_.closed:!1;P=_.computeFrenetFrames(f,ht),R=new V,p=new V,y=new V}h||(m=0,d=0,g=0,v=0);let T=a.extractPoints(c),w=T.shape,C=T.holes;if(!Di.isClockWise(w)){w=w.reverse();for(let ht=0,Et=C.length;ht<Et;ht++){let Tt=C[ht];Di.isClockWise(Tt)&&(C[ht]=Tt.reverse())}}function q(ht){let Tt=10000000000000001e-36,Ut=ht[0];for(let Ct=1;Ct<=ht.length;Ct++){let le=Ct%ht.length,kt=ht[le],ie=kt.x-Ut.x,ye=kt.y-Ut.y,Ce=ie*ie+ye*ye,W=Math.max(Math.abs(kt.x),Math.abs(kt.y),Math.abs(Ut.x),Math.abs(Ut.y)),pe=Tt*W*W;if(Ce<=pe){ht.splice(le,1),Ct--;continue}Ut=kt}}q(w),C.forEach(q);let I=C.length,B=w;for(let ht=0;ht<I;ht++){let Et=C[ht];w=w.concat(Et)}function z(ht,Et,Tt){return Et||re("ExtrudeGeometry: vec does not exist"),ht.clone().addScaledVector(Et,Tt)}let D=w.length;function Q(ht,Et,Tt){let Ut,Ct,le,kt=ht.x-Et.x,ie=ht.y-Et.y,ye=Tt.x-ht.x,Ce=Tt.y-ht.y,W=kt*kt+ie*ie,pe=kt*Ce-ie*ye;if(Math.abs(pe)>Number.EPSILON){let he=Math.sqrt(W),Pe=Math.sqrt(ye*ye+Ce*Ce),Mt=Et.x-ie/he,We=Et.y+kt/he,Jt=Tt.x-Ce/Pe,te=Tt.y+ye/Pe,L=((Jt-Mt)*Ce-(te-We)*ye)/(kt*Ce-ie*ye);Ut=Mt+kt*L-ht.x,Ct=We+ie*L-ht.y;let b=Ut*Ut+Ct*Ct;if(b<=2)return new yt(Ut,Ct);le=Math.sqrt(b/2)}else{let he=!1;kt>Number.EPSILON?ye>Number.EPSILON&&(he=!0):kt<-Number.EPSILON?ye<-Number.EPSILON&&(he=!0):Math.sign(ie)===Math.sign(Ce)&&(he=!0),he?(Ut=-ie,Ct=kt,le=Math.sqrt(W)):(Ut=kt,Ct=ie,le=Math.sqrt(W/2))}return new yt(Ut/le,Ct/le)}let Z=[];for(let ht=0,Et=B.length,Tt=Et-1,Ut=ht+1;ht<Et;ht++,Tt++,Ut++)Tt===Et&&(Tt=0),Ut===Et&&(Ut=0),Z[ht]=Q(B[ht],B[Tt],B[Ut]);let nt=[],ut,Lt=Z.concat();for(let ht=0,Et=I;ht<Et;ht++){let Tt=C[ht];ut=[];for(let Ut=0,Ct=Tt.length,le=Ct-1,kt=Ut+1;Ut<Ct;Ut++,le++,kt++)le===Ct&&(le=0),kt===Ct&&(kt=0),ut[Ut]=Q(Tt[Ut],Tt[le],Tt[kt]);nt.push(ut),Lt=Lt.concat(ut)}let Ot;if(m===0)Ot=Di.triangulateShape(B,C);else{let ht=[],Et=[];for(let Tt=0;Tt<m;Tt++){let Ut=Tt/m,Ct=d*Math.cos(Ut*Math.PI/2),le=g*Math.sin(Ut*Math.PI/2)+v;for(let kt=0,ie=B.length;kt<ie;kt++){let ye=z(B[kt],Z[kt],le);Yt(ye.x,ye.y,-Ct),Ut===0&&ht.push(ye)}for(let kt=0,ie=I;kt<ie;kt++){let ye=C[kt];ut=nt[kt];let Ce=[];for(let W=0,pe=ye.length;W<pe;W++){let he=z(ye[W],ut[W],le);Yt(he.x,he.y,-Ct),Ut===0&&Ce.push(he)}Ut===0&&Et.push(Ce)}}Ot=Di.triangulateShape(ht,Et)}let it=Ot.length,Rt=g+v;for(let ht=0;ht<D;ht++){let Et=h?z(w[ht],Lt[ht],Rt):w[ht];S?(p.copy(P.normals[0]).multiplyScalar(Et.x),R.copy(P.binormals[0]).multiplyScalar(Et.y),y.copy(E[0]).add(p).add(R),Yt(y.x,y.y,y.z)):Yt(Et.x,Et.y,0)}for(let ht=1;ht<=f;ht++)for(let Et=0;Et<D;Et++){let Tt=h?z(w[Et],Lt[Et],Rt):w[Et];S?(p.copy(P.normals[ht]).multiplyScalar(Tt.x),R.copy(P.binormals[ht]).multiplyScalar(Tt.y),y.copy(E[ht]).add(p).add(R),Yt(y.x,y.y,y.z)):Yt(Tt.x,Tt.y,u/f*ht)}for(let ht=m-1;ht>=0;ht--){let Et=ht/m,Tt=d*Math.cos(Et*Math.PI/2),Ut=g*Math.sin(Et*Math.PI/2)+v;for(let Ct=0,le=B.length;Ct<le;Ct++){let kt=z(B[Ct],Z[Ct],Ut);Yt(kt.x,kt.y,u+Tt)}for(let Ct=0,le=C.length;Ct<le;Ct++){let kt=C[Ct];ut=nt[Ct];for(let ie=0,ye=kt.length;ie<ye;ie++){let Ce=z(kt[ie],ut[ie],Ut);S?Yt(Ce.x,Ce.y+E[f-1].y,E[f-1].x+Tt):Yt(Ce.x,Ce.y,u+Tt)}}}Pt(),Xt();function Pt(){let ht=s.length/3;if(h){let Et=0,Tt=D*Et;for(let Ut=0;Ut<it;Ut++){let Ct=Ot[Ut];Fe(Ct[2]+Tt,Ct[1]+Tt,Ct[0]+Tt)}Et=f+m*2,Tt=D*Et;for(let Ut=0;Ut<it;Ut++){let Ct=Ot[Ut];Fe(Ct[0]+Tt,Ct[1]+Tt,Ct[2]+Tt)}}else{for(let Et=0;Et<it;Et++){let Tt=Ot[Et];Fe(Tt[2],Tt[1],Tt[0])}for(let Et=0;Et<it;Et++){let Tt=Ot[Et];Fe(Tt[0]+D*f,Tt[1]+D*f,Tt[2]+D*f)}}n.addGroup(ht,s.length/3-ht,0)}function Xt(){let ht=s.length/3,Et=0;It(B,Et),Et+=B.length;for(let Tt=0,Ut=C.length;Tt<Ut;Tt++){let Ct=C[Tt];It(Ct,Et),Et+=Ct.length}n.addGroup(ht,s.length/3-ht,1)}function It(ht,Et){let Tt=ht.length;for(;--Tt>=0;){let Ut=Tt,Ct=Tt-1;Ct<0&&(Ct=ht.length-1);for(let le=0,kt=f+m*2;le<kt;le++){let ie=D*le,ye=D*(le+1),Ce=Et+Ut+ie,W=Et+Ct+ie,pe=Et+Ct+ye,he=Et+Ut+ye;Dt(Ce,W,pe,he)}}}function Yt(ht,Et,Tt){l.push(ht),l.push(Et),l.push(Tt)}function Fe(ht,Et,Tt){_e(ht),_e(Et),_e(Tt);let Ut=s.length/3,Ct=x.generateTopUV(n,s,Ut-3,Ut-2,Ut-1);Se(Ct[0]),Se(Ct[1]),Se(Ct[2])}function Dt(ht,Et,Tt,Ut){_e(ht),_e(Et),_e(Ut),_e(Et),_e(Tt),_e(Ut);let Ct=s.length/3,le=x.generateSideWallUV(n,s,Ct-6,Ct-3,Ct-2,Ct-1);Se(le[0]),Se(le[1]),Se(le[3]),Se(le[1]),Se(le[2]),Se(le[3])}function _e(ht){s.push(l[ht*3+0]),s.push(l[ht*3+1]),s.push(l[ht*3+2])}function Se(ht){r.push(ht.x),r.push(ht.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return rg(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];n.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new $h[s.type]().fromJSON(s)),new i(n,t.options)}},sg={generateTopUV:function(i,t,e,n,s){let r=t[e*3],o=t[e*3+1],a=t[n*3],l=t[n*3+1],c=t[s*3],f=t[s*3+1];return[new yt(r,o),new yt(a,l),new yt(c,f)]},generateSideWallUV:function(i,t,e,n,s,r){let o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[n*3],f=t[n*3+1],u=t[n*3+2],h=t[s*3],d=t[s*3+1],g=t[s*3+2],v=t[r*3],m=t[r*3+1],_=t[r*3+2];return Math.abs(a-f)<Math.abs(o-c)?[new yt(o,1-l),new yt(c,1-u),new yt(h,1-g),new yt(v,1-_)]:[new yt(a,1-l),new yt(f,1-u),new yt(d,1-g),new yt(m,1-_)]}};function rg(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var ea=class i extends je{constructor(t=[new yt(0,-.5),new yt(.5,0),new yt(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=Re(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],f=1/e,u=new V,h=new yt,d=new V,g=new V,v=new V,m=0,_=0;for(let x=0;x<=t.length-1;x++)switch(x){case 0:m=t[x+1].x-t[x].x,_=t[x+1].y-t[x].y,d.x=_*1,d.y=-m,d.z=_*0,v.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case t.length-1:v.normalize(),l.push(v.x,v.y,v.z);break;default:m=t[x+1].x-t[x].x,_=t[x+1].y-t[x].y,d.x=_*1,d.y=-m,d.z=_*0,g.copy(d),d.x+=v.x,d.y+=v.y,d.z+=v.z,d.normalize(),l.push(d.x,d.y,d.z),v.copy(g)}for(let x=0;x<=e;x++){let E=n+x*f*s,S=Math.sin(E),P=Math.cos(E);for(let R=0;R<=t.length-1;R++){u.x=t[R].x*S,u.y=t[R].y,u.z=t[R].x*P,o.push(u.x,u.y,u.z),h.x=x/e,h.y=R/(t.length-1),a.push(h.x,h.y);let p=l[3*R+0]*S,y=l[3*R+1],T=l[3*R+0]*P;c.push(p,y,T)}}for(let x=0;x<e;x++)for(let E=0;E<t.length-1;E++){let S=E+x*t.length,P=S,R=S+t.length,p=S+t.length+1,y=S+1;r.push(P,R,y),r.push(p,y,R)}this.setIndex(r),this.setAttribute("position",new ge(o,3)),this.setAttribute("uv",new ge(a,2)),this.setAttribute("normal",new ge(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}};var _i=class i extends je{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,f=l+1,u=t/a,h=e/l,d=[],g=[],v=[],m=[];for(let _=0;_<f;_++){let x=_*h-o;for(let E=0;E<c;E++){let S=E*u-r;g.push(S,-x,0),v.push(0,0,1),m.push(E/a),m.push(1-_/l)}}for(let _=0;_<l;_++)for(let x=0;x<a;x++){let E=x+c*_,S=x+c*(_+1),P=x+1+c*(_+1),R=x+1+c*_;d.push(E,S,R),d.push(S,P,R)}this.setIndex(d),this.setAttribute("position",new ge(g,3)),this.setAttribute("normal",new ge(v,3)),this.setAttribute("uv",new ge(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},zr=class i extends je{constructor(t=.5,e=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],l=[],c=[],f=[],u=t,h=(e-t)/s,d=new V,g=new yt;for(let v=0;v<=s;v++){for(let m=0;m<=n;m++){let _=r+m/n*o;d.x=u*Math.cos(_),d.y=u*Math.sin(_),l.push(d.x,d.y,d.z),c.push(0,0,1),g.x=(d.x/e+1)/2,g.y=(d.y/e+1)/2,f.push(g.x,g.y)}u+=h}for(let v=0;v<s;v++){let m=v*(n+1);for(let _=0;_<n;_++){let x=_+m,E=x,S=x+n+1,P=x+n+2,R=x+1;a.push(E,S,R),a.push(S,P,R)}}this.setIndex(a),this.setAttribute("position",new ge(l,3)),this.setAttribute("normal",new ge(c,3)),this.setAttribute("uv",new ge(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},Ms=class i extends je{constructor(t=new gi([new yt(0,.5),new yt(-.5,-.5),new yt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],s=[],r=[],o=[],a=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let f=0;f<t.length;f++)c(t[f]),this.addGroup(a,l,f),a+=l,l=0;this.setIndex(n),this.setAttribute("position",new ge(s,3)),this.setAttribute("normal",new ge(r,3)),this.setAttribute("uv",new ge(o,2));function c(f){let u=s.length/3,h=f.extractPoints(e),d=h.shape,g=h.holes;Di.isClockWise(d)===!1&&(d=d.reverse());for(let m=0,_=g.length;m<_;m++){let x=g[m];Di.isClockWise(x)===!0&&(g[m]=x.reverse())}let v=Di.triangulateShape(d,g);for(let m=0,_=g.length;m<_;m++){let x=g[m];d=d.concat(x)}for(let m=0,_=d.length;m<_;m++){let x=d[m];s.push(x.x,x.y,0),r.push(0,0,1),o.push(x.x,x.y)}for(let m=0,_=v.length;m<_;m++){let x=v[m],E=x[0]+u,S=x[1]+u,P=x[2]+u;n.push(E,S,P),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return og(e,t)}static fromJSON(t,e){let n=[];for(let s=0,r=t.shapes.length;s<r;s++){let o=e[t.shapes[s]];n.push(o)}return new i(n,t.curveSegments)}};function og(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){let s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}var na=class i extends je{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,f=[],u=new V,h=new V,d=[],g=[],v=[],m=[];for(let _=0;_<=n;_++){let x=[],E=_/n,S=o+E*a,P=t*Math.cos(S),R=Math.sqrt(t*t-P*P),p=0;_===0&&o===0?p=.5/e:_===n&&l===Math.PI&&(p=-.5/e);for(let y=0;y<=e;y++){let T=y/e,w=s+T*r;u.x=-R*Math.cos(w),u.y=P,u.z=R*Math.sin(w),g.push(u.x,u.y,u.z),h.copy(u).normalize(),v.push(h.x,h.y,h.z),m.push(T+p,1-E),x.push(c++)}f.push(x)}for(let _=0;_<n;_++)for(let x=0;x<e;x++){let E=f[_][x+1],S=f[_][x],P=f[_+1][x],R=f[_+1][x+1];(_!==0||o>0)&&d.push(E,S,R),(_!==n-1||l<Math.PI)&&d.push(S,P,R)}this.setIndex(d),this.setAttribute("position",new ge(g,3)),this.setAttribute("normal",new ge(v,3)),this.setAttribute("uv",new ge(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},ia=class i extends Pl{constructor(t=1,e=0){let n=[1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],s=[2,1,0,0,3,2,1,3,0,2,3,1];super(n,s,t,e),this.type="TetrahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},sa=class i extends je{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],f=[],u=[],h=new V,d=new V,g=new V;for(let v=0;v<=n;v++){let m=o+v/n*a;for(let _=0;_<=s;_++){let x=_/s*r;d.x=(t+e*Math.cos(m))*Math.cos(x),d.y=(t+e*Math.cos(m))*Math.sin(x),d.z=e*Math.sin(m),c.push(d.x,d.y,d.z),h.x=t*Math.cos(x),h.y=t*Math.sin(x),g.subVectors(d,h).normalize(),f.push(g.x,g.y,g.z),u.push(_/s),u.push(v/n)}}for(let v=1;v<=n;v++)for(let m=1;m<=s;m++){let _=(s+1)*v+m-1,x=(s+1)*(v-1)+m-1,E=(s+1)*(v-1)+m,S=(s+1)*v+m;l.push(_,x,S),l.push(x,E,S)}this.setIndex(l),this.setAttribute("position",new ge(c,3)),this.setAttribute("normal",new ge(f,3)),this.setAttribute("uv",new ge(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function ir(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(hd(s))s.isRenderTargetTexture?(se("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(hd(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function Dn(i){let t={};for(let e=0;e<i.length;e++){let n=ir(i[e]);for(let s in n)t[s]=n[s]}return t}function hd(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function ag(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Ru(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Ie.workingColorSpace}var lp={clone:ir,merge:Dn},lg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,cg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Oi=class extends Qi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=lg,this.fragmentShader=cg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ir(t.uniforms),this.uniformsGroups=ag(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new ve().setHex(s.value);break;case"v2":this.uniforms[n].value=new yt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new V().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Ke().fromArray(s.value);break;case"m3":this.uniforms[n].value=new ue().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Ue().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Fl=class extends Oi{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Nn=class extends Qi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ve(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ve(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ma,this.normalScale=new yt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ri,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var ra=class extends Qi{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new ve(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ve(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ma,this.normalScale=new yt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ri,this.combine=Jl,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Ol=class extends Qi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Vd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Bl=class extends Qi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Ar(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function fl(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Ss=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},kl=class extends Ss{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Wh,endingEnd:Wh}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case qh:r=t,a=2*e-n;break;case Xh:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case qh:o=t,l=2*n-e;break;case Xh:o=1,l=n+s[1]-s[0];break;default:o=t-1,l=e}let c=(n-e)*.5,f=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*f,this._offsetNext=o*f}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,f=this._offsetPrev,u=this._offsetNext,h=this._weightPrev,d=this._weightNext,g=(n-e)/(s-e),v=g*g,m=v*g,_=-h*m+2*h*v-h*g,x=(1+h)*m+(-1.5-2*h)*v+(-.5+h)*g+1,E=(-1-d)*m+(1.5+d)*v+.5*g,S=d*m-d*v;for(let P=0;P!==a;++P)r[P]=_*o[f+P]+x*o[c+P]+E*o[l+P]+S*o[u+P];return r}},zl=class extends Ss{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,f=(n-e)/(s-e),u=1-f;for(let h=0;h!==a;++h)r[h]=o[c+h]*u+o[l+h]*f;return r}},Hl=class extends Ss{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Gl=class extends Ss{interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,f=this.inTangents,u=this.outTangents;if(!f||!u){let g=(n-e)/(s-e),v=1-g;for(let m=0;m!==a;++m)r[m]=o[c+m]*v+o[l+m]*g;return r}let h=a*2,d=t-1;for(let g=0;g!==a;++g){let v=o[c+g],m=o[l+g],_=d*h+g*2,x=u[_],E=u[_+1],S=t*h+g*2,P=f[S],R=f[S+1],p=ug(n,e,x,P,s);r[g]=cp(p,v,E,R,m)}return r}};function cp(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function hg(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function ug(i,t,e,n,s){let r=(i-t)/(s-t);for(let o=0;o<8;o++){let a=cp(r,t,e,n,s)-i;if(Math.abs(a)<1e-10)break;let l=hg(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var ai=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Ar(e,this.TimeBufferType),this.values=Ar(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Ar(t.times,Array),values:Ar(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),fl(t.settings)&&(n.settings={inTangents:Ar(t.settings.inTangents,Array),outTangents:Ar(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Hl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new zl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new kl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Gl(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Lo:e=this.InterpolantFactoryMethodDiscrete;break;case wl:e=this.InterpolantFactoryMethodLinear;break;case ml:e=this.InterpolantFactoryMethodSmooth;break;case Vh:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return se("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Lo;case this.InterpolantFactoryMethodLinear:return wl;case this.InterpolantFactoryMethodSmooth:return ml;case this.InterpolantFactoryMethodBezier:return Vh}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;fl(this.settings)&&(ud(this.settings.inTangents,t),ud(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;fl(this.settings)&&(fd(this.settings.inTangents,t),fd(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(re("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(re("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){re("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){re("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&u0(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){re("KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===ml,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],f=t[a+1];if(c!==f&&(a!==1||c!==t[0]))if(s)l=!0;else{let u=a*n,h=u-n,d=u+n;for(let g=0;g!==n;++g){let v=e[u+g];if(v!==e[h+g]||v!==e[d+g]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let u=a*n,h=o*n;for(let d=0;d!==n;++d)e[h+d]=e[u+d]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,fl(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function ud(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function fd(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}ai.prototype.ValueTypeName="";ai.prototype.TimeBufferType=Float32Array;ai.prototype.ValueBufferType=Float32Array;ai.prototype.DefaultInterpolation=wl;var bs=class extends ai{constructor(t,e,n){super(t,e,n)}};bs.prototype.ValueTypeName="bool";bs.prototype.ValueBufferType=Array;bs.prototype.DefaultInterpolation=Lo;bs.prototype.InterpolantFactoryMethodLinear=void 0;bs.prototype.InterpolantFactoryMethodSmooth=void 0;var Vl=class extends ai{constructor(t,e,n,s){super(t,e,n,s)}};Vl.prototype.ValueTypeName="color";var Wl=class extends ai{constructor(t,e,n,s){super(t,e,n,s)}};Wl.prototype.ValueTypeName="number";var ql=class extends Ss{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(s-e),c=t*a;for(let f=c+a;c!==f;c+=4)cn.slerpFlat(r,0,o,c-a,o,c,l);return r}},oa=class extends ai{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new ql(this.times,this.values,this.getValueSize(),t)}};oa.prototype.ValueTypeName="quaternion";oa.prototype.InterpolantFactoryMethodSmooth=void 0;var ws=class extends ai{constructor(t,e,n){super(t,e,n)}};ws.prototype.ValueTypeName="string";ws.prototype.ValueBufferType=Array;ws.prototype.DefaultInterpolation=Lo;ws.prototype.InterpolantFactoryMethodLinear=void 0;ws.prototype.InterpolantFactoryMethodSmooth=void 0;var Xl=class extends ai{constructor(t,e,n,s){super(t,e,n,s)}};Xl.prototype.ValueTypeName="vector";var $l=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(f){a++,r===!1&&s.onStart!==void 0&&s.onStart(f,o,a),r=!0},this.itemEnd=function(f){o++,s.onProgress!==void 0&&s.onProgress(f,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(f){s.onError!==void 0&&s.onError(f)},this.resolveURL=function(f){return f=f.normalize("NFC"),l?l(f):f},this.setURLModifier=function(f){return l=f,this},this.addHandler=function(f,u){return c.push(f,u),this},this.removeHandler=function(f){let u=c.indexOf(f);return u!==-1&&c.splice(u,2),this},this.getHandler=function(f){for(let u=0,h=c.length;u<h;u+=2){let d=c[u],g=c[u+1];if(d.global&&(d.lastIndex=0),d.test(f))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},hp=new $l,Yl=class{constructor(t){this.manager=t!==void 0?t:hp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Yl.DEFAULT_MATERIAL_NAME="__DEFAULT";var aa=class extends hn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new ve(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}};var Gh=new Ue,dd=new V,pd=new V,la=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new yt(512,512),this.mapType=Kn,this.map=null,this.mapPass=null,this.matrix=new Ue,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new xs,this._frameExtents=new yt(1,1),this._viewportCount=1,this._viewports=[new Ke(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;dd.setFromMatrixPosition(t.matrixWorld),e.position.copy(dd),pd.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(pd),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){Gh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Gh,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===Nr||t.reversedDepth?e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),e.multiply(Gh)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},dl=new V,pl=new cn,Li=new V,ca=class extends hn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ue,this.projectionMatrix=new Ue,this.projectionMatrixInverse=new Ue,this.coordinateSystem=pi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(dl,pl,Li),Li.x===1&&Li.y===1&&Li.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(dl,pl,Li.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(dl,pl,Li),Li.x===1&&Li.y===1&&Li.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(dl,pl,Li.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},ds=new V,md=new yt,gd=new yt,Sn=class extends ca{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=El*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(xh*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return El*2*Math.atan(Math.tan(xh*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){ds.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ds.x,ds.y).multiplyScalar(-t/ds.z),ds.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ds.x,ds.y).multiplyScalar(-t/ds.z)}getViewSize(t,e){return this.getViewBounds(t,md,gd),e.subVectors(gd,md)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(xh*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Jh=class extends la{constructor(){super(new Sn(90,1,.5,500)),this.isPointLightShadow=!0}},ha=class extends aa{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Jh}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},Js=class extends ca{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=f*this.view.offsetY,l=a-f*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Qh=class extends la{constructor(){super(new Js(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Qs=class extends aa{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(hn.DEFAULT_UP),this.updateMatrix(),this.target=new hn,this.shadow=new Qh}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Rr=-90,Cr=1,Hr=class extends hn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Sn(Rr,Cr,t,e);s.layers=this.layers,this.add(s);let r=new Sn(Rr,Cr,t,e);r.layers=this.layers,this.add(r);let o=new Sn(Rr,Cr,t,e);o.layers=this.layers,this.add(o);let a=new Sn(Rr,Cr,t,e);a.layers=this.layers,this.add(a);let l=new Sn(Rr,Cr,t,e);l.layers=this.layers,this.add(l);let c=new Sn(Rr,Cr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===pi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Nr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,f]=this.children,u=t.getRenderTarget(),h=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let v=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=v,t.setRenderTarget(n,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,f),t.setRenderTarget(u,h,d),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Kl=class extends Sn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Cu="\\[\\]\\.:\\/",fg=new RegExp("["+Cu+"]","g"),Pu="[^"+Cu+"]",dg="[^"+Cu.replace("\\.","")+"]",pg=/((?:WC+[\/:])*)/.source.replace("WC",Pu),mg=/(WCOD+)?/.source.replace("WCOD",dg),gg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Pu),_g=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Pu),xg=new RegExp("^"+pg+mg+gg+_g+"$"),vg=["material","materials","bones","map"],jh=class{constructor(t,e,n){let s=n||$e.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},$e=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(fg,"")}static parseTrackName(t){let e=xg.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);vg.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){se("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){re("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){re("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){re("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let f=0;f<t.length;f++)if(t[f].name===c){c=f;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){re("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){re("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){re("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){re("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;re("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){re("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){re("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};$e.Composite=jh;$e.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};$e.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};$e.prototype.GetterByBindingType=[$e.prototype._getValue_direct,$e.prototype._getValue_array,$e.prototype._getValue_arrayElement,$e.prototype._getValue_toArray];$e.prototype.SetterByBindingTypeAndVersioning=[[$e.prototype._setValue_direct,$e.prototype._setValue_direct_setNeedsUpdate,$e.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[$e.prototype._setValue_array,$e.prototype._setValue_array_setNeedsUpdate,$e.prototype._setValue_array_setMatrixWorldNeedsUpdate],[$e.prototype._setValue_arrayElement,$e.prototype._setValue_arrayElement_setNeedsUpdate,$e.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[$e.prototype._setValue_fromArray,$e.prototype._setValue_fromArray_setNeedsUpdate,$e.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var kM=new Float32Array(1);var _d=new Ue,ua=class{constructor(t,e,n=0,s=1/0){this.ray=new zo(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new Fr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):re("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return _d.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(_d),this}intersectObject(t,e=!0,n=[]){return tu(t,this,n,e),n.sort(xd),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)tu(t[s],this,n,e);return n.sort(xd),n}};function xd(i,t){return i.distance-t.distance}function tu(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)tu(r[o],t,e,!0)}}var Fu=class Fu{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};Fu.prototype.isMatrix2=!0;var eu=Fu;function Iu(i,t,e,n){let s=yg(n);switch(e){case vu:return i*t;case sc:return i*t/s.components*s.byteLength;case rc:return i*t/s.components*s.byteLength;case Ts:return i*t*2/s.components*s.byteLength;case oc:return i*t*2/s.components*s.byteLength;case yu:return i*t*3/s.components*s.byteLength;case Ri:return i*t*4/s.components*s.byteLength;case ac:return i*t*4/s.components*s.byteLength;case ma:case ga:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case _a:case xa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case cc:case uc:return Math.max(i,16)*Math.max(t,8)/4;case lc:case hc:return Math.max(i,8)*Math.max(t,8)/2;case fc:case dc:case mc:case gc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case pc:case va:case _c:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case xc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case vc:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case yc:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Mc:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Sc:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case bc:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case wc:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Ec:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Tc:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Ac:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Rc:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Cc:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Pc:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Ic:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Lc:case Nc:case Dc:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Uc:case Fc:return Math.ceil(i/4)*Math.ceil(t/4)*8;case ya:case Oc:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function yg(i){switch(i){case Kn:case mu:return{byteLength:1,components:1};case qr:case gu:case Ai:return{byteLength:2,components:1};case nc:case ic:return{byteLength:2,components:4};case Ti:case ec:case xi:return{byteLength:4,components:1};case _u:case xu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?se("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function Lp(){let i=null,t=!1,e=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Sg(i){let t=new WeakMap;function e(a,l){let c=a.array,f=a.usage,u=c.byteLength,h=i.createBuffer();i.bindBuffer(l,h),i.bufferData(l,c,f),a.onUploadCallback();let d;if(c instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=i.SHORT;else if(c instanceof Uint32Array)d=i.UNSIGNED_INT;else if(c instanceof Int32Array)d=i.INT;else if(c instanceof Int8Array)d=i.BYTE;else if(c instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:h,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,l,c){let f=l.array,u=l.updateRanges;if(i.bindBuffer(c,a),u.length===0)i.bufferSubData(c,0,f);else{u.sort((d,g)=>d.start-g.start);let h=0;for(let d=1;d<u.length;d++){let g=u[h],v=u[d];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++h,u[h]=v)}u.length=h+1;for(let d=0,g=u.length;d<g;d++){let v=u[d];i.bufferSubData(c,v.start*f.BYTES_PER_ELEMENT,f,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(i.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let f=t.get(a);(!f||f.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var bg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,wg=`#ifdef USE_ALPHAHASH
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
#endif`,Eg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Tg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Ag=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Rg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Cg=`#ifdef USE_AOMAP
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
#endif`,Pg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ig=`#ifdef USE_BATCHING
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
#endif`,Lg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Ng=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Dg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Ug=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Fg=`#ifdef USE_IRIDESCENCE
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
#endif`,Og=`#ifdef USE_BUMPMAP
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
#endif`,Bg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,kg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,zg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Hg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Gg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Vg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Wg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,qg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Xg=`#define PI 3.141592653589793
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
} // validated`,$g=`vec3 transformedNormal = objectNormal;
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
#endif`,Yg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Kg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Zg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Jg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Qg="gl_FragColor = linearToOutputTexel( gl_FragColor );",jg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,t_=`#ifdef USE_ENVMAP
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
#endif`,e_=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,n_=`#ifdef USE_ENVMAP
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
#endif`,i_=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,s_=`#ifdef USE_ENVMAP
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
#endif`,r_=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,o_=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,a_=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,l_=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,c_=`#ifdef USE_GRADIENTMAP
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
}`,h_=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,u_=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,f_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,d_=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,p_=`#ifdef USE_ENVMAP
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
#endif`,m_=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,g_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,__=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,x_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,v_=`PhysicalMaterial material;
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
#endif`,y_=`uniform sampler2D dfgLUT;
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
}`,M_=`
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
#endif`,S_=`#if defined( RE_IndirectDiffuse )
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
#endif`,b_=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,w_=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,E_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,T_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,A_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,R_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,C_=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,P_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,I_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,L_=`#if defined( USE_POINTS_UV )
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
#endif`,N_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,D_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,U_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,F_=`#if defined( USE_MORPHCOLORS )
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
#endif`,O_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,B_=`#ifdef USE_MORPHTARGETS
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
#endif`,k_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,z_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,H_=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,G_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,V_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,W_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,q_=`#ifdef USE_NORMALMAP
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
#endif`,X_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,$_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Y_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,K_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Z_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,J_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Q_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,j_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,tx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,ex=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,nx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,ix=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,sx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,rx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ox=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,ax=`float getShadowMask() {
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
}`,lx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,cx=`#ifdef USE_SKINNING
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
#endif`,hx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,ux=`#ifdef USE_SKINNING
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
#endif`,fx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,dx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,px=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,mx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,gx=`#ifdef USE_TRANSMISSION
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
#endif`,_x=`#ifdef USE_TRANSMISSION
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
#endif`,xx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,vx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,yx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Mx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Sx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,bx=`uniform sampler2D t2D;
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
}`,wx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ex=`uniform float backgroundBlurriness;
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
}`,Tx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ax=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Rx=`#include <common>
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
}`,Cx=`#if DEPTH_PACKING == 3200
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
}`,Px=`#define DISTANCE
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
}`,Ix=`#define DISTANCE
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
}`,Lx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Nx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Dx=`uniform float scale;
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
}`,Ux=`uniform vec3 diffuse;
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
}`,Fx=`#include <common>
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
}`,Ox=`uniform vec3 diffuse;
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
}`,Bx=`#define LAMBERT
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
}`,kx=`#define LAMBERT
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
}`,zx=`#define MATCAP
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
}`,Hx=`#define MATCAP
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
}`,Gx=`#define NORMAL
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
}`,Vx=`#define NORMAL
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
}`,Wx=`#define PHONG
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
}`,qx=`#define PHONG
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
}`,Xx=`#define STANDARD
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
}`,$x=`#define STANDARD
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
}`,Yx=`#define TOON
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
}`,Kx=`#define TOON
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
}`,Zx=`uniform float size;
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
}`,Jx=`uniform vec3 diffuse;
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
}`,Qx=`#include <common>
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
}`,jx=`uniform vec3 color;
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
}`,tv=`uniform float rotation;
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
}`,ev=`uniform vec3 diffuse;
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
}`,Ee={alphahash_fragment:bg,alphahash_pars_fragment:wg,alphamap_fragment:Eg,alphamap_pars_fragment:Tg,alphatest_fragment:Ag,alphatest_pars_fragment:Rg,aomap_fragment:Cg,aomap_pars_fragment:Pg,batching_pars_vertex:Ig,batching_vertex:Lg,begin_vertex:Ng,beginnormal_vertex:Dg,bsdfs:Ug,iridescence_fragment:Fg,bumpmap_pars_fragment:Og,clipping_planes_fragment:Bg,clipping_planes_pars_fragment:kg,clipping_planes_pars_vertex:zg,clipping_planes_vertex:Hg,color_fragment:Gg,color_pars_fragment:Vg,color_pars_vertex:Wg,color_vertex:qg,common:Xg,defaultnormal_vertex:$g,displacementmap_pars_vertex:Yg,displacementmap_vertex:Kg,emissivemap_fragment:Zg,emissivemap_pars_fragment:Jg,colorspace_fragment:Qg,colorspace_pars_fragment:jg,envmap_fragment:t_,envmap_common_pars_fragment:e_,envmap_pars_fragment:n_,envmap_pars_vertex:i_,envmap_physical_pars_fragment:p_,envmap_vertex:s_,fog_vertex:r_,fog_pars_vertex:o_,fog_fragment:a_,fog_pars_fragment:l_,gradientmap_pars_fragment:c_,lightmap_pars_fragment:h_,lights_lambert_fragment:u_,lights_lambert_pars_fragment:f_,lights_pars_begin:d_,lights_toon_fragment:m_,lights_toon_pars_fragment:g_,lights_phong_fragment:__,lights_phong_pars_fragment:x_,lights_physical_fragment:v_,lights_physical_pars_fragment:y_,lights_fragment_begin:M_,lights_fragment_maps:S_,lights_fragment_end:b_,lightprobes_pars_fragment:w_,logdepthbuf_fragment:E_,logdepthbuf_pars_fragment:T_,logdepthbuf_pars_vertex:A_,logdepthbuf_vertex:R_,map_fragment:C_,map_pars_fragment:P_,map_particle_fragment:I_,map_particle_pars_fragment:L_,metalnessmap_fragment:N_,metalnessmap_pars_fragment:D_,morphinstance_vertex:U_,morphcolor_vertex:F_,morphnormal_vertex:O_,morphtarget_pars_vertex:B_,morphtarget_vertex:k_,normal_fragment_begin:z_,normal_fragment_maps:H_,normal_pars_fragment:G_,normal_pars_vertex:V_,normal_vertex:W_,normalmap_pars_fragment:q_,clearcoat_normal_fragment_begin:X_,clearcoat_normal_fragment_maps:$_,clearcoat_pars_fragment:Y_,iridescence_pars_fragment:K_,opaque_fragment:Z_,packing:J_,premultiplied_alpha_fragment:Q_,project_vertex:j_,dithering_fragment:tx,dithering_pars_fragment:ex,roughnessmap_fragment:nx,roughnessmap_pars_fragment:ix,shadowmap_pars_fragment:sx,shadowmap_pars_vertex:rx,shadowmap_vertex:ox,shadowmask_pars_fragment:ax,skinbase_vertex:lx,skinning_pars_vertex:cx,skinning_vertex:hx,skinnormal_vertex:ux,specularmap_fragment:fx,specularmap_pars_fragment:dx,tonemapping_fragment:px,tonemapping_pars_fragment:mx,transmission_fragment:gx,transmission_pars_fragment:_x,uv_pars_fragment:xx,uv_pars_vertex:vx,uv_vertex:yx,worldpos_vertex:Mx,background_vert:Sx,background_frag:bx,backgroundCube_vert:wx,backgroundCube_frag:Ex,cube_vert:Tx,cube_frag:Ax,depth_vert:Rx,depth_frag:Cx,distance_vert:Px,distance_frag:Ix,equirect_vert:Lx,equirect_frag:Nx,linedashed_vert:Dx,linedashed_frag:Ux,meshbasic_vert:Fx,meshbasic_frag:Ox,meshlambert_vert:Bx,meshlambert_frag:kx,meshmatcap_vert:zx,meshmatcap_frag:Hx,meshnormal_vert:Gx,meshnormal_frag:Vx,meshphong_vert:Wx,meshphong_frag:qx,meshphysical_vert:Xx,meshphysical_frag:$x,meshtoon_vert:Yx,meshtoon_frag:Kx,points_vert:Zx,points_frag:Jx,shadow_vert:Qx,shadow_frag:jx,sprite_vert:tv,sprite_frag:ev},Nt={common:{diffuse:{value:new ve(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ue},alphaMap:{value:null},alphaMapTransform:{value:new ue},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ue}},envmap:{envMap:{value:null},envMapRotation:{value:new ue},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ue}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ue}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ue},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ue},normalScale:{value:new yt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ue},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ue}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ue}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ue}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ve(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new ve(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ue},alphaTest:{value:0},uvTransform:{value:new ue}},sprite:{diffuse:{value:new ve(16777215)},opacity:{value:1},center:{value:new yt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ue},alphaMap:{value:null},alphaMapTransform:{value:new ue},alphaTest:{value:0}}},zi={basic:{uniforms:Dn([Nt.common,Nt.specularmap,Nt.envmap,Nt.aomap,Nt.lightmap,Nt.fog]),vertexShader:Ee.meshbasic_vert,fragmentShader:Ee.meshbasic_frag},lambert:{uniforms:Dn([Nt.common,Nt.specularmap,Nt.envmap,Nt.aomap,Nt.lightmap,Nt.emissivemap,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.fog,Nt.lights,{emissive:{value:new ve(0)},envMapIntensity:{value:1}}]),vertexShader:Ee.meshlambert_vert,fragmentShader:Ee.meshlambert_frag},phong:{uniforms:Dn([Nt.common,Nt.specularmap,Nt.envmap,Nt.aomap,Nt.lightmap,Nt.emissivemap,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.fog,Nt.lights,{emissive:{value:new ve(0)},specular:{value:new ve(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ee.meshphong_vert,fragmentShader:Ee.meshphong_frag},standard:{uniforms:Dn([Nt.common,Nt.envmap,Nt.aomap,Nt.lightmap,Nt.emissivemap,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.roughnessmap,Nt.metalnessmap,Nt.fog,Nt.lights,{emissive:{value:new ve(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ee.meshphysical_vert,fragmentShader:Ee.meshphysical_frag},toon:{uniforms:Dn([Nt.common,Nt.aomap,Nt.lightmap,Nt.emissivemap,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.gradientmap,Nt.fog,Nt.lights,{emissive:{value:new ve(0)}}]),vertexShader:Ee.meshtoon_vert,fragmentShader:Ee.meshtoon_frag},matcap:{uniforms:Dn([Nt.common,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.fog,{matcap:{value:null}}]),vertexShader:Ee.meshmatcap_vert,fragmentShader:Ee.meshmatcap_frag},points:{uniforms:Dn([Nt.points,Nt.fog]),vertexShader:Ee.points_vert,fragmentShader:Ee.points_frag},dashed:{uniforms:Dn([Nt.common,Nt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ee.linedashed_vert,fragmentShader:Ee.linedashed_frag},depth:{uniforms:Dn([Nt.common,Nt.displacementmap]),vertexShader:Ee.depth_vert,fragmentShader:Ee.depth_frag},normal:{uniforms:Dn([Nt.common,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,{opacity:{value:1}}]),vertexShader:Ee.meshnormal_vert,fragmentShader:Ee.meshnormal_frag},sprite:{uniforms:Dn([Nt.sprite,Nt.fog]),vertexShader:Ee.sprite_vert,fragmentShader:Ee.sprite_frag},background:{uniforms:{uvTransform:{value:new ue},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ee.background_vert,fragmentShader:Ee.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ue}},vertexShader:Ee.backgroundCube_vert,fragmentShader:Ee.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ee.cube_vert,fragmentShader:Ee.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ee.equirect_vert,fragmentShader:Ee.equirect_frag},distance:{uniforms:Dn([Nt.common,Nt.displacementmap,{referencePosition:{value:new V},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ee.distance_vert,fragmentShader:Ee.distance_frag},shadow:{uniforms:Dn([Nt.lights,Nt.fog,{color:{value:new ve(0)},opacity:{value:1}}]),vertexShader:Ee.shadow_vert,fragmentShader:Ee.shadow_frag}};zi.physical={uniforms:Dn([zi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ue},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ue},clearcoatNormalScale:{value:new yt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ue},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ue},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ue},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ue},sheen:{value:0},sheenColor:{value:new ve(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ue},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ue},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ue},transmissionSamplerSize:{value:new yt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ue},attenuationDistance:{value:0},attenuationColor:{value:new ve(0)},specularColor:{value:new ve(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ue},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ue},anisotropyVector:{value:new yt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ue}}]),vertexShader:Ee.meshphysical_vert,fragmentShader:Ee.meshphysical_frag};var Bc={r:0,b:0,g:0},nv=new Ue,Np=new ue;Np.set(-1,0,0,0,1,0,0,0,1);function iv(i,t,e,n,s,r){let o=new ve(0),a=s===!0?0:1,l,c,f=null,u=0,h=null;function d(x){let E=x.isScene===!0?x.background:null;if(E&&E.isTexture){let S=x.backgroundBlurriness>0;E=t.get(E,S)}return E}function g(x){let E=!1,S=d(x);S===null?m(o,a):S&&S.isColor&&(m(S,1),E=!0);let P=i.xr.getEnvironmentBlendMode();P==="additive"?e.buffers.color.setClear(0,0,0,1,r):P==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||E)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function v(x,E){let S=d(E);S&&S.isCubeTexture?(c===void 0&&(c=new Ne(new Fi(1,1,1),new Oi({name:"BackgroundCubeMaterial",uniforms:ir(zi.backgroundCube.uniforms),vertexShader:zi.backgroundCube.vertexShader,fragmentShader:zi.backgroundCube.fragmentShader,side:wn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(P,R,p){this.matrixWorld.copyPosition(p.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=S,c.material.uniforms.backgroundBlurriness.value=E.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(nv.makeRotationFromEuler(E.backgroundRotation)).transpose(),S.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Np),c.material.toneMapped=Ie.getTransfer(S.colorSpace)!==ze,(f!==S||u!==S.version||h!==i.toneMapping)&&(c.material.needsUpdate=!0,f=S,u=S.version,h=i.toneMapping),c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null)):S&&S.isTexture&&(l===void 0&&(l=new Ne(new _i(2,2),new Oi({name:"BackgroundMaterial",uniforms:ir(zi.background.uniforms),vertexShader:zi.background.vertexShader,fragmentShader:zi.background.fragmentShader,side:Es,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=S,l.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,l.material.toneMapped=Ie.getTransfer(S.colorSpace)!==ze,S.matrixAutoUpdate===!0&&S.updateMatrix(),l.material.uniforms.uvTransform.value.copy(S.matrix),(f!==S||u!==S.version||h!==i.toneMapping)&&(l.material.needsUpdate=!0,f=S,u=S.version,h=i.toneMapping),l.layers.enableAll(),x.unshift(l,l.geometry,l.material,0,0,null))}function m(x,E){x.getRGB(Bc,Ru(i)),e.buffers.color.setClear(Bc.r,Bc.g,Bc.b,E,r)}function _(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(x,E=1){o.set(x),a=E,m(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(x){a=x,m(o,a)},render:g,addToRenderList:v,dispose:_}}function sv(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=h(null),r=s,o=!1;function a(C,F,q,I,B){let z=!1,D=u(C,I,q,F);r!==D&&(r=D,c(r.object)),z=d(C,I,q,B),z&&g(C,I,q,B),B!==null&&t.update(B,i.ELEMENT_ARRAY_BUFFER),(z||o)&&(o=!1,S(C,F,q,I),B!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(B).buffer))}function l(){return i.createVertexArray()}function c(C){return i.bindVertexArray(C)}function f(C){return i.deleteVertexArray(C)}function u(C,F,q,I){let B=I.wireframe===!0,z=n[F.id];z===void 0&&(z={},n[F.id]=z);let D=C.isInstancedMesh===!0?C.id:0,Q=z[D];Q===void 0&&(Q={},z[D]=Q);let Z=Q[q.id];Z===void 0&&(Z={},Q[q.id]=Z);let nt=Z[B];return nt===void 0&&(nt=h(l()),Z[B]=nt),nt}function h(C){let F=[],q=[],I=[];for(let B=0;B<e;B++)F[B]=0,q[B]=0,I[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:q,attributeDivisors:I,object:C,attributes:{},index:null}}function d(C,F,q,I){let B=r.attributes,z=F.attributes,D=0,Q=q.getAttributes();for(let Z in Q)if(Q[Z].location>=0){let ut=B[Z],Lt=z[Z];if(Lt===void 0&&(Z==="instanceMatrix"&&C.instanceMatrix&&(Lt=C.instanceMatrix),Z==="instanceColor"&&C.instanceColor&&(Lt=C.instanceColor)),ut===void 0||ut.attribute!==Lt||Lt&&ut.data!==Lt.data)return!0;D++}return r.attributesNum!==D||r.index!==I}function g(C,F,q,I){let B={},z=F.attributes,D=0,Q=q.getAttributes();for(let Z in Q)if(Q[Z].location>=0){let ut=z[Z];ut===void 0&&(Z==="instanceMatrix"&&C.instanceMatrix&&(ut=C.instanceMatrix),Z==="instanceColor"&&C.instanceColor&&(ut=C.instanceColor));let Lt={};Lt.attribute=ut,ut&&ut.data&&(Lt.data=ut.data),B[Z]=Lt,D++}r.attributes=B,r.attributesNum=D,r.index=I}function v(){let C=r.newAttributes;for(let F=0,q=C.length;F<q;F++)C[F]=0}function m(C){_(C,0)}function _(C,F){let q=r.newAttributes,I=r.enabledAttributes,B=r.attributeDivisors;q[C]=1,I[C]===0&&(i.enableVertexAttribArray(C),I[C]=1),B[C]!==F&&(i.vertexAttribDivisor(C,F),B[C]=F)}function x(){let C=r.newAttributes,F=r.enabledAttributes;for(let q=0,I=F.length;q<I;q++)F[q]!==C[q]&&(i.disableVertexAttribArray(q),F[q]=0)}function E(C,F,q,I,B,z,D){D===!0?i.vertexAttribIPointer(C,F,q,B,z):i.vertexAttribPointer(C,F,q,I,B,z)}function S(C,F,q,I){v();let B=I.attributes,z=q.getAttributes(),D=F.defaultAttributeValues;for(let Q in z){let Z=z[Q];if(Z.location>=0){let nt=B[Q];if(nt===void 0&&(Q==="instanceMatrix"&&C.instanceMatrix&&(nt=C.instanceMatrix),Q==="instanceColor"&&C.instanceColor&&(nt=C.instanceColor)),nt!==void 0){let ut=nt.normalized,Lt=nt.itemSize,Ot=t.get(nt);if(Ot===void 0)continue;let it=Ot.buffer,Rt=Ot.type,Pt=Ot.bytesPerElement,Xt=Rt===i.INT||Rt===i.UNSIGNED_INT||nt.gpuType===ec;if(nt.isInterleavedBufferAttribute){let It=nt.data,Yt=It.isInterleavedBuffer===!0?It.stride:It.itemSize,Fe=nt.offset;if(It.isInstancedInterleavedBuffer||It.isInstancedBufferAttribute){for(let Dt=0;Dt<Z.locationSize;Dt++)_(Z.location+Dt,It.meshPerAttribute);C.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=It.meshPerAttribute*It.count)}else for(let Dt=0;Dt<Z.locationSize;Dt++)m(Z.location+Dt);i.bindBuffer(i.ARRAY_BUFFER,it);for(let Dt=0;Dt<Z.locationSize;Dt++)E(Z.location+Dt,Lt/Z.locationSize,Rt,ut,Yt*Pt,(Fe+Lt/Z.locationSize*Dt)*Pt,Xt)}else{if(nt.isInstancedBufferAttribute){for(let It=0;It<Z.locationSize;It++)_(Z.location+It,nt.meshPerAttribute);C.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=nt.meshPerAttribute*nt.count)}else for(let It=0;It<Z.locationSize;It++)m(Z.location+It);i.bindBuffer(i.ARRAY_BUFFER,it);for(let It=0;It<Z.locationSize;It++)E(Z.location+It,Lt/Z.locationSize,Rt,ut,Lt*Pt,Lt/Z.locationSize*It*Pt,Xt)}}else if(D!==void 0){let ut=D[Q];if(ut!==void 0)switch(ut.length){case 2:i.vertexAttrib2fv(Z.location,ut);break;case 3:i.vertexAttrib3fv(Z.location,ut);break;case 4:i.vertexAttrib4fv(Z.location,ut);break;default:i.vertexAttrib1fv(Z.location,ut)}}}}x()}function P(){T();for(let C in n){let F=n[C];for(let q in F){let I=F[q];for(let B in I){let z=I[B];for(let D in z)f(z[D].object),delete z[D];delete I[B]}}delete n[C]}}function R(C){if(n[C.id]===void 0)return;let F=n[C.id];for(let q in F){let I=F[q];for(let B in I){let z=I[B];for(let D in z)f(z[D].object),delete z[D];delete I[B]}}delete n[C.id]}function p(C){for(let F in n){let q=n[F];for(let I in q){let B=q[I];if(B[C.id]===void 0)continue;let z=B[C.id];for(let D in z)f(z[D].object),delete z[D];delete B[C.id]}}}function y(C){for(let F in n){let q=n[F],I=C.isInstancedMesh===!0?C.id:0,B=q[I];if(B!==void 0){for(let z in B){let D=B[z];for(let Q in D)f(D[Q].object),delete D[Q];delete B[z]}delete q[I],Object.keys(q).length===0&&delete n[F]}}}function T(){w(),o=!0,r!==s&&(r=s,c(r.object))}function w(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:T,resetDefaultState:w,dispose:P,releaseStatesOfGeometry:R,releaseStatesOfObject:y,releaseStatesOfProgram:p,initAttributes:v,enableAttribute:m,disableUnusedAttributes:x}}function rv(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function o(l,c,f){f!==0&&(i.drawArraysInstanced(n,l,c,f),e.update(c,n,f))}function a(l,c,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,f);let h=0;for(let d=0;d<f;d++)h+=c[d];e.update(h,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function ov(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let p=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(p.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(p){return!(p!==Ri&&n.convert(p)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(p){let y=p===Ai&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(p!==Kn&&p!==xi&&!y&&n.convert(p)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(p){if(p==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";p="mediump"}return p==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",f=l(c);f!==c&&(se("WebGLRenderer:",c,"not supported, using",f,"instead."),c=f);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),h=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&se("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&se("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),_=i.getParameter(i.MAX_VERTEX_ATTRIBS),x=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),E=i.getParameter(i.MAX_VARYING_VECTORS),S=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),P=i.getParameter(i.MAX_SAMPLES),R=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:u,maxTextures:d,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:m,maxAttributes:_,maxVertexUniforms:x,maxVaryings:E,maxFragmentUniforms:S,maxSamples:P,samples:R}}function av(i){let t=this,e=null,n=0,s=!1,r=!1,o=new ii,a=new ue,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,h){let d=u.length!==0||h||n!==0||s;return s=h,n=u.length,d},this.beginShadows=function(){r=!0,f(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,h){e=f(u,h,0)},this.setState=function(u,h,d){let g=u.clippingPlanes,v=u.clipIntersection,m=u.clipShadows,_=i.get(u);if(!s||g===null||g.length===0||r&&!m)r?f(null):c();else{let x=r?0:n,E=x*4,S=_.clippingState||null;l.value=S,S=f(g,h,E,d);for(let P=0;P!==E;++P)S[P]=e[P];_.clippingState=S,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=x}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function f(u,h,d,g){let v=u!==null?u.length:0,m=null;if(v!==0){if(m=l.value,g!==!0||m===null){let _=d+v*4,x=h.matrixWorldInverse;a.getNormalMatrix(x),(m===null||m.length<_)&&(m=new Float32Array(_));for(let E=0,S=d;E!==v;++E,S+=4)o.copy(u[E]).applyMatrix4(x,a),o.normal.toArray(m,S),m[S+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,m}}var wa=class extends si{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Vo(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Fi(5,5,5),r=new Oi({name:"CubemapFromEquirect",uniforms:ir(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:wn,blending:js});r.uniforms.tEquirect.value=e;let o=new Ne(s,r),a=e.minFilter;return e.minFilter===ts&&(e.minFilter=Gn),new Hr(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},up=256,lv=3,cv=20,Dp=256,Up=16,hv=3,uv=new V,fv=new ve,Yr=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Hr(1,10,null),this._boxMesh=new Ne(new Fi(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=uv}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),f=this._getSourceTarget(!0);e>0&&(f.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,h=l.autoClearColor,d=l.autoClearDepth,g=l.autoClearStencil,v=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,v===null&&(t.background=l.getClearColor(fv));let m=new Hr(n,s,f);return m.position.copy(a),m.update(l,t),l.autoClear=u,l.autoClearColor=h,l.autoClearDepth=d,l.autoClearStencil=g,t.background=v,e>0&&(f.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=pp(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=dp(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(up,np(t))}_fromTexture(t,e){t.mapping===er||t.mapping===Wr?this._setSize(t.image.length===0?up:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=fp(t,!1,!1),n=Math.log2(t)-lv;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=fp(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===er||t.mapping===Wr?(this._cubemapMaterial===null&&(this._cubemapMaterial=pp()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=dp()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=dv(),this._integrationMaterial=pv());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Up);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-hv)r.roughness.value=a,this._renderCube(t,o,this._integrationMaterial);else{let l=a>0?Math.log2(e)+.5*Math.log2(6/(Dp*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._renderCube(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=mv());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(t,0,n),s.envMap.value=t.texture,this._renderCube(r,0,n)}};function fp(i,t,e){return new wa(i,{minFilter:ts,generateMipmaps:t,type:Ai,colorSpace:No,depthBuffer:e})}function Ea(i,t,e){return new Oi({name:i,uniforms:t,vertexShader:Ee.cube_vert,fragmentShader:e,side:wn,blending:js,depthTest:!1,depthWrite:!1})}function dv(){return Ea("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Dp}u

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
	`)}function pv(){return Ea("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Up}},`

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
	`)}function mv(){return Ea("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${cv}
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
	`)}function dp(){return Ea("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function pp(){return Ea("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function gv(i){let t=new WeakMap,e=new WeakMap,n=null;function s(h,d=!1){return h==null?null:d?o(h):r(h)}function r(h){if(h&&h.isTexture){let d=h.mapping;if(d===Ql||d===jl)if(t.has(h)){let g=t.get(h).texture;return a(g,h.mapping)}else{let g=h.image;if(g&&g.height>0){let v=new wa(g.height);return v.fromEquirectangularTexture(i,h),t.set(h,v),h.addEventListener("dispose",c),a(v.texture,h.mapping)}else return null}}return h}function o(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){let d=h.mapping,g=d===Ql||d===jl,v=d===er||d===Wr;if(g||v){let m=e.get(h),_=m!==void 0?m.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==_)return n===null&&(n=new Yr(i)),m=g?n.fromEquirectangular(h,m):n.fromCubemap(h,m),m.texture.pmremVersion=h.pmremVersion,e.set(h,m),m.texture;if(m!==void 0)return m.texture;{let x=h.image;return g&&x&&x.height>0||v&&x&&l(x)?(n===null&&(n=new Yr(i)),m=g?n.fromEquirectangular(h):n.fromCubemap(h),m.texture.pmremVersion=h.pmremVersion,e.set(h,m),h.addEventListener("dispose",f),m.texture):null}}}return h}function a(h,d){return d===Ql?h.mapping=er:d===jl&&(h.mapping=Wr),h}function l(h){let d=0,g=6;for(let v=0;v<g;v++)h[v]!==void 0&&d++;return d===g}function c(h){let d=h.target;d.removeEventListener("dispose",c);let g=t.get(d);g!==void 0&&(t.delete(d),g.dispose())}function f(h){let d=h.target;d.removeEventListener("dispose",f);let g=e.get(d);g!==void 0&&(e.delete(d),g.dispose())}function u(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function _v(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Co("WebGLRenderer: "+n+" extension not supported."),s}}}function xv(i,t,e,n){let s={},r=new WeakMap,o=new FinalizationRegistry(g=>delete s[g]);function a(g){l(g.target)}function l(g){g.index!==null&&t.remove(g.index);for(let m in g.attributes)t.remove(g.attributes[m]);g.removeEventListener("dispose",a),delete s[g.id],o.unregister(g);let v=r.get(g);v&&(t.remove(v),r.delete(g)),n.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,e.memory.geometries--}function c(g,v){return s[v.id]!==void 0||(v.addEventListener("dispose",a),s[v.id]=new WeakRef(v),o.register(v,v.id,v),e.memory.geometries++),v}function f(g){let v=g.attributes;for(let m in v)t.update(v[m],i.ARRAY_BUFFER)}function u(g){let v=g.index,m=g.attributes.position,_=0;if(m===void 0)return;let x=v!==null?v.array.length:m.array.length/3-1,E=m.count>=65535?ko:Bo,S=new E(Math.ceil(x/3)*6,1),P=S.array;if(v!==null){let p=v.array;_=v.version;for(let y=0,T=0;y<x;y+=3){let w=p[y+0],C=p[y+1],F=p[y+2];P[T++]=w,P[T++]=C,P[T++]=C,P[T++]=F,P[T++]=F,P[T++]=w}}else{_=m.version;for(let p=0,y=0;p<x;p+=3){let T=p+0,w=p+1,C=p+2;P[y++]=T,P[y++]=w,P[y++]=w,P[y++]=C,P[y++]=C,P[y++]=T}}S.version=_;let R=r.get(g);R&&t.remove(R),r.set(g,S)}function h(g){let v=r.get(g);if(v){let m=g.index;m!==null&&v.version<m.version&&u(g)}else u(g);return r.get(g)}function d(){for(let g in s){let v=s[g].deref();v!==void 0&&l(v)}}return{get:c,update:f,getWireframeAttribute:h,dispose:d}}function vv(i,t,e){let n;function s(u){n=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function l(u,h){i.drawElements(n,h,r,u*o),e.update(h,n,1)}function c(u,h,d){d!==0&&(i.drawElementsInstanced(n,h,r,u*o,d),e.update(h,n,d))}function f(u,h,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,h,0,r,u,0,d);let v=0;for(let m=0;m<d;m++)v+=h[m];e.update(v,n,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=f}function yv(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:re("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Mv(i,t,e){let n=new WeakMap,s=new Ke;function r(o,a,l){let c=o.morphTargetInfluences,f=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=f!==void 0?f.length:0,h=n.get(a);if(h===void 0||h.count!==u){let T=function(){p.dispose(),n.delete(a),a.removeEventListener("dispose",T)};h!==void 0&&h.texture.dispose();let d=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],_=a.morphAttributes.normal||[],x=a.morphAttributes.color||[],E=0;d===!0&&(E=1),g===!0&&(E=2),v===!0&&(E=3);let S=a.attributes.position.count*E,P=1;S>t.maxTextureSize&&(P=Math.ceil(S/t.maxTextureSize),S=t.maxTextureSize);let R=new Float32Array(S*P*4*u),p=new Fo(R,S,P,u);p.type=xi,p.needsUpdate=!0;let y=E*4;for(let w=0;w<u;w++){let C=m[w],F=_[w],q=x[w],I=S*P*4*w;for(let B=0;B<C.count;B++){let z=B*y;d===!0&&(s.fromBufferAttribute(C,B),R[I+z+0]=s.x,R[I+z+1]=s.y,R[I+z+2]=s.z,R[I+z+3]=0),g===!0&&(s.fromBufferAttribute(F,B),R[I+z+4]=s.x,R[I+z+5]=s.y,R[I+z+6]=s.z,R[I+z+7]=0),v===!0&&(s.fromBufferAttribute(q,B),R[I+z+8]=s.x,R[I+z+9]=s.y,R[I+z+10]=s.z,R[I+z+11]=q.itemSize===4?s.w:1)}}h={count:u,texture:p,size:new yt(S,P)},n.set(a,h),a.addEventListener("dispose",T)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let d=0;for(let v=0;v<c.length;v++)d+=c[v];let g=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",h.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",h.size)}return{update:r}}function Sv(i,t,e,n,s){let r=new WeakMap;function o(c){let f=s.render.frame,u=c.geometry,h=t.get(c,u);if(r.get(h)!==f&&(t.update(h),r.set(h,f)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==f&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,f))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==f&&(d.update(),r.set(d,f))}return h}function a(){r=new WeakMap}function l(c){let f=c.target;f.removeEventListener("dispose",l),n.releaseStatesOfObject(f),e.remove(f.instanceMatrix),f.instanceColor!==null&&e.remove(f.instanceColor)}return{update:o,dispose:a}}var bv={[lu]:"LINEAR_TONE_MAPPING",[cu]:"REINHARD_TONE_MAPPING",[hu]:"CINEON_TONE_MAPPING",[uu]:"ACES_FILMIC_TONE_MAPPING",[du]:"AGX_TONE_MAPPING",[da]:"NEUTRAL_TONE_MAPPING",[fu]:"CUSTOM_TONE_MAPPING"};function wv(i,t,e,n,s,r){let o=new si(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,f=new je;f.setAttribute("position",new ge([-1,3,0,-1,-1,0,3,-1,0],3)),f.setAttribute("uv",new ge([0,2,0,0,2,0],2));let u=new Fl({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new Ne(f,u),d=new Js(-1,1,1,-1,0,1),g=null,v=null,m=!1,_,x=null,E=[],S=!1;this.setSize=function(P,R){o.setSize(P,R),a!==null&&a.setSize(P,R),l!==null&&l.setSize(P,R);for(let p=0;p<E.length;p++){let y=E[p];y.setSize&&y.setSize(P,R)}},this.setEffects=function(P){E=P,S=E.length>0&&E[0].isRenderPass===!0;let R=o.width,p=o.height;E.length>0&&a===null&&(a=new si(R,p,{type:Ai,depthBuffer:!1,stencilBuffer:!1}),l=new si(R,p,{type:Ai,depthBuffer:!1,stencilBuffer:!1}));let y=s===!0&&E.some(T=>T.needsDepthTexture===!0);y!==(o.depthTexture!==null)&&(y===!0&&c===null&&(c=new ji(R,p),r===!0&&(c.format=es,c.type=nr)),o.dispose(),o.depthTexture=y?c:null,o.resolveDepthBuffer=y,o.storeMultisampledDepthBuffer=y);for(let T=0;T<E.length;T++){let w=E[T];w.setSize&&w.setSize(R,p),y&&w.needsDepthTexture===!0&&w.setDepthTexture&&w.setDepthTexture(c)}},this.begin=function(P,R){if(m||P.toneMapping===Bi&&E.length===0)return!1;if(x=R,R!==null){let p=R.width,y=R.height;(o.width!==p||o.height!==y)&&this.setSize(p,y)}return S===!1&&P.setRenderTarget(o),_=P.toneMapping,P.toneMapping=Bi,!0},this.hasRenderPass=function(){return S},this.end=function(P,R){P.toneMapping=_,m=!0;let p=o,y=a;for(let T=0;T<E.length;T++){let w=E[T];w.enabled!==!1&&(w.render(P,y,p,R),w.needsSwap!==!1&&(p=y,y=y===a?l:a))}if(g!==P.outputColorSpace||v!==P.toneMapping){g=P.outputColorSpace,v=P.toneMapping,u.defines={},Ie.getTransfer(g)===ze&&(u.defines.SRGB_TRANSFER="");let T=bv[v];T&&(u.defines[T]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=p.texture,P.setRenderTarget(x),P.render(h,d),x=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),f.dispose(),u.dispose()}}var Fp=new Vn,Op=new ji(1,1),Bp=new qo(1),kp=new Fo,zp=new Rl,Hp=new Vo,mp=[],gp=[],_p=new Float32Array(16),xp=new Float32Array(9),vp=new Float32Array(4);function Kr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=mp[s];if(r===void 0&&(r=new Float32Array(s),mp[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function un(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function fn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Hc(i,t){let e=gp[t];e===void 0&&(e=new Int32Array(t),gp[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Ev(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Tv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(un(e,t))return;i.uniform2fv(this.addr,t),fn(e,t)}}function Av(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(un(e,t))return;i.uniform3fv(this.addr,t),fn(e,t)}}function Rv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(un(e,t))return;i.uniform4fv(this.addr,t),fn(e,t)}}function Cv(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(un(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),fn(e,t)}else{if(un(e,n))return;vp.set(n),i.uniformMatrix2fv(this.addr,!1,vp),fn(e,n)}}function Pv(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(un(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),fn(e,t)}else{if(un(e,n))return;xp.set(n),i.uniformMatrix3fv(this.addr,!1,xp),fn(e,n)}}function Iv(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(un(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),fn(e,t)}else{if(un(e,n))return;_p.set(n),i.uniformMatrix4fv(this.addr,!1,_p),fn(e,n)}}function Lv(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Nv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(un(e,t))return;i.uniform2iv(this.addr,t),fn(e,t)}}function Dv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(un(e,t))return;i.uniform3iv(this.addr,t),fn(e,t)}}function Uv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(un(e,t))return;i.uniform4iv(this.addr,t),fn(e,t)}}function Fv(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Ov(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(un(e,t))return;i.uniform2uiv(this.addr,t),fn(e,t)}}function Bv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(un(e,t))return;i.uniform3uiv(this.addr,t),fn(e,t)}}function kv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(un(e,t))return;i.uniform4uiv(this.addr,t),fn(e,t)}}function Gc(i){return i.version===0&&(i.compareFunction=bu,i.needsUpdate=!0),i}function zv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Gc(Op):r=Fp,e.setTexture2D(t||r,s)}function Hv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||zp,s)}function Gv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Gc(Bp):r=Hp,e.setTextureCube(t||r,s)}function Vv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||kp,s)}function Wv(i){switch(i){case 5126:return Ev;case 35664:return Tv;case 35665:return Av;case 35666:return Rv;case 35674:return Cv;case 35675:return Pv;case 35676:return Iv;case 5124:case 35670:return Lv;case 35667:case 35671:return Nv;case 35668:case 35672:return Dv;case 35669:case 35673:return Uv;case 5125:return Fv;case 36294:return Ov;case 36295:return Bv;case 36296:return kv;case 35678:case 36198:case 36298:case 36306:case 35682:return zv;case 35679:case 36299:case 36307:return Hv;case 35680:case 36300:case 36308:case 36293:return Gv;case 36289:case 36303:case 36311:case 36292:return Vv}}function qv(i,t){i.uniform1fv(this.addr,t)}function Xv(i,t){let e=Kr(t,this.size,2);i.uniform2fv(this.addr,e)}function $v(i,t){let e=Kr(t,this.size,3);i.uniform3fv(this.addr,e)}function Yv(i,t){let e=Kr(t,this.size,4);i.uniform4fv(this.addr,e)}function Kv(i,t){let e=Kr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Zv(i,t){let e=Kr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Jv(i,t){let e=Kr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Qv(i,t){i.uniform1iv(this.addr,t)}function jv(i,t){i.uniform2iv(this.addr,t)}function ty(i,t){i.uniform3iv(this.addr,t)}function ey(i,t){i.uniform4iv(this.addr,t)}function ny(i,t){i.uniform1uiv(this.addr,t)}function iy(i,t){i.uniform2uiv(this.addr,t)}function sy(i,t){i.uniform3uiv(this.addr,t)}function ry(i,t){i.uniform4uiv(this.addr,t)}function oy(i,t,e){let n=this.cache,s=t.length,r=Hc(e,s);un(n,r)||(i.uniform1iv(this.addr,r),fn(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=Gc(Op):o=Fp;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function ay(i,t,e){let n=this.cache,s=t.length,r=Hc(e,s);un(n,r)||(i.uniform1iv(this.addr,r),fn(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||zp,r[o])}function ly(i,t,e){let n=this.cache,s=t.length,r=Hc(e,s);un(n,r)||(i.uniform1iv(this.addr,r),fn(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=Gc(Bp):o=Hp;for(let a=0;a!==s;++a)e.setTextureCube(t[a]||o,r[a])}function cy(i,t,e){let n=this.cache,s=t.length,r=Hc(e,s);un(n,r)||(i.uniform1iv(this.addr,r),fn(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||kp,r[o])}function hy(i){switch(i){case 5126:return qv;case 35664:return Xv;case 35665:return $v;case 35666:return Yv;case 35674:return Kv;case 35675:return Zv;case 35676:return Jv;case 5124:case 35670:return Qv;case 35667:case 35671:return jv;case 35668:case 35672:return ty;case 35669:case 35673:return ey;case 5125:return ny;case 36294:return iy;case 36295:return sy;case 36296:return ry;case 35678:case 36198:case 36298:case 36306:case 35682:return oy;case 35679:case 36299:case 36307:return ay;case 35680:case 36300:case 36308:case 36293:return ly;case 36289:case 36303:case 36311:case 36292:return cy}}var ku=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Wv(e.type)}},zu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=hy(e.type)}},Hu=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},Ou=/(\w+)(\])?(\[|\.)?/g;function yp(i,t){i.seq.push(t),i.map[t.id]=t}function uy(i,t,e){let n=i.name,s=n.length;for(Ou.lastIndex=0;;){let r=Ou.exec(n),o=Ou.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){yp(e,c===void 0?new ku(a,i,t):new zu(a,i,t));break}else{let u=e.map[a];u===void 0&&(u=new Hu(a),yp(e,u)),e=u}}}var $r=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);uy(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function Mp(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var fy=37297,dy=0;function py(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var Sp=new ue;function my(i){Ie._getMatrix(Sp,Ie.workingColorSpace,i);let t=`mat3( ${Sp.elements.map(e=>e.toFixed(4))} )`;switch(Ie.getTransfer(i)){case Do:return[t,"LinearTransferOETF"];case ze:return[t,"sRGBTransferOETF"];default:return se("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function bp(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+py(i.getShaderSource(t),a)}else return r}function gy(i,t){let e=my(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var _y={[lu]:"Linear",[cu]:"Reinhard",[hu]:"Cineon",[uu]:"ACESFilmic",[du]:"AgX",[da]:"Neutral",[fu]:"Custom"};function xy(i,t){let e=_y[t];return e===void 0?(se("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var kc=new V;function vy(){Ie.getLuminanceCoefficients(kc);let i=kc.x.toFixed(4),t=kc.y.toFixed(4),e=kc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function yy(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ba).join(`
`)}function My(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Sy(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function ba(i){return i!==""}function wp(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Ep(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var by=/^[ \t]*#include +<([\w\d./]+)>/gm;function Gu(i){return i.replace(by,wy)}function wy(i,t){let e=Ee[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Gu(e)}var Ey=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Tp(i){return i.replace(Ey,Ty)}function Ty(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Ap(i){let t=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var Ay={[fa]:"SHADOWMAP_TYPE_PCF",[Gr]:"SHADOWMAP_TYPE_VSM"};function Ry(i){return Ay[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Cy={[Wr]:"ENVMAP_MODE_REFRACTION"};function Py(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Cy[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Iy={[Jl]:"ENVMAP_BLENDING_MULTIPLY",[zd]:"ENVMAP_BLENDING_MIX",[Hd]:"ENVMAP_BLENDING_ADD"};function Ly(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Iy[i.combine]||"ENVMAP_BLENDING_NONE"}function Ny(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=Ry(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",f=Py(e),u=Ly(e),h=yy(e),d=My(r),g=s.createProgram(),v,m,_=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(v=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(ba).join(`
`),v.length>0&&(v+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(ba).join(`
`),m.length>0&&(m+=`
`)):(v=[Ap(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+f:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ba).join(`
`),m=[Ap(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+f:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Bi?"#define TONE_MAPPING":"",e.toneMapping!==Bi?Ee.tonemapping_pars_fragment:"",e.toneMapping!==Bi?xy("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Ee.colorspace_pars_fragment,gy("linearToOutputTexel",e.outputColorSpace),vy(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ba).join(`
`)),o=Gu(o),o=wp(o,e),o=Ep(o,e),a=Gu(a),a=wp(a,e),a=Ep(a,e),o=Tp(o),a=Tp(a),e.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,v=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,m=["#define varying in",e.glslVersion===wu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===wu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let x=_+v+o,E=_+m+a,S=Mp(s,s.VERTEX_SHADER,x),P=Mp(s,s.FRAGMENT_SHADER,E);s.attachShader(g,S),s.attachShader(g,P),e.index0AttributeName!==void 0?s.bindAttribLocation(g,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function R(w){if(i.debug.checkShaderErrors){let C=s.getProgramInfoLog(g)||"",F=s.getShaderInfoLog(S)||"",q=s.getShaderInfoLog(P)||"",I=C.trim(),B=F.trim(),z=q.trim(),D=!0,Q=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(D=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,S,P);else{let Z=bp(s,S,"vertex"),nt=bp(s,P,"fragment");re("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+w.name+`
Material Type: `+w.type+`

Program Info Log: `+I+`
`+Z+`
`+nt)}else I!==""?se("WebGLProgram: Program Info Log:",I):(B===""||z==="")&&(Q=!1);Q&&(w.diagnostics={runnable:D,programLog:I,vertexShader:{log:B,prefix:v},fragmentShader:{log:z,prefix:m}})}s.deleteShader(S),s.deleteShader(P),p=new $r(s,g),y=Sy(s,g)}let p;this.getUniforms=function(){return p===void 0&&R(this),p};let y;this.getAttributes=function(){return y===void 0&&R(this),y};let T=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=s.getProgramParameter(g,fy)),T},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=dy++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=S,this.fragmentShader=P,this}var Dy=0,Vu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Wu(t),e.set(t,n)),n}},Wu=class{constructor(t){this.id=Dy++,this.code=t,this.usedTimes=0}};function Uy(i){return i===Ts||i===va||i===ya}function Fy(i,t,e,n,s,r){let o=new Fr,a=new Vu,l=new Set,c=[],f=new Map,u=n.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(p){return l.add(p),p===0?"uv":`uv${p}`}function g(p,y,T,w,C,F){let q=w.fog,I=C.geometry,B=p.isMeshStandardMaterial||p.isMeshLambertMaterial||p.isMeshPhongMaterial?w.environment:null,z=p.isMeshStandardMaterial||p.isMeshLambertMaterial&&!p.envMap||p.isMeshPhongMaterial&&!p.envMap,D=t.get(p.envMap||B,z),Q=h[p.type],Z=n.precision;p.precision!==null&&(Z=n.getMaxPrecision(p.precision),Z!==p.precision&&se("WebGLProgram.getParameters:",p.precision,"not supported, using",Z,"instead."));let nt=I.morphAttributes.position||I.morphAttributes.normal||I.morphAttributes.color,ut=nt!==void 0?nt.length:0,Lt=0;I.morphAttributes.position!==void 0&&(Lt=1),I.morphAttributes.normal!==void 0&&(Lt=2),I.morphAttributes.color!==void 0&&(Lt=3);let Ot,it,Rt,Pt;if(Q){let j=zi[Q];Ot=j.vertexShader,it=j.fragmentShader}else{Ot=p.vertexShader,it=p.fragmentShader;let j=a.getVertexShaderStage(p),we=a.getFragmentShaderStage(p);a.update(p,j,we),Rt=j.id,Pt=we.id}let Xt=i.getRenderTarget(),It=i.state.buffers.depth.getReversed(),Yt=C.isInstancedMesh===!0,Fe=C.isBatchedMesh===!0,Dt=!!p.map,_e=!!p.matcap,Se=!!D,ht=Se&&D.isPMREMTexture===!0,Et=!!p.aoMap,Tt=!!p.lightMap,Ut=!!p.bumpMap&&p.wireframe===!1,Ct=!!p.normalMap,le=!!p.displacementMap,kt=!!p.emissiveMap,ie=!!p.metalnessMap,ye=!!p.roughnessMap,Ce=p.anisotropy>0,W=p.clearcoat>0,pe=p.diffuseRoughness>0,he=p.dispersion>0,Pe=p.retroreflectivity>0,Mt=p.iridescence>0,We=p.sheen>0,Jt=p.transmission>0,te=Ce&&!!p.anisotropyMap,L=W&&!!p.clearcoatMap,b=W&&!!p.clearcoatNormalMap,J=W&&!!p.clearcoatRoughnessMap,xt=pe&&!!p.diffuseRoughnessMap,ot=Mt&&!!p.iridescenceMap,ft=Mt&&!!p.iridescenceThicknessMap,St=We&&!!p.sheenColorMap,rt=We&&!!p.sheenRoughnessMap,at=!!p.specularMap,bt=!!p.specularColorMap,k=!!p.specularIntensityMap,ct=Jt&&!!p.transmissionMap,st=Jt&&!!p.thicknessMap,At=!!p.gradientMap,vt=!!p.alphaMap,wt=p.alphaTest>0,$t=!!p.alphaHash,K=!!p.extensions,mt=Bi;p.toneMapped&&(Xt===null||Xt.isXRRenderTarget===!0)&&(mt=i.toneMapping);let Bt=ht?D.isCompressedCubeTexture?D.image[0].mipmaps:D.mipmaps:null,ne={shaderID:Q,shaderType:p.type,shaderName:p.name,vertexShader:Ot,fragmentShader:it,defines:p.defines,customVertexShaderID:Rt,customFragmentShaderID:Pt,isRawShaderMaterial:p.isRawShaderMaterial===!0,glslVersion:p.glslVersion,precision:Z,batching:Fe,batchingColor:Fe&&C._colorsTexture!==null,instancing:Yt,instancingColor:Yt&&C.instanceColor!==null,instancingMorph:Yt&&C.morphTexture!==null,outputColorSpace:Xt===null?i.outputColorSpace:Xt.isXRRenderTarget===!0?Xt.texture.colorSpace:Ie.workingColorSpace,alphaToCoverage:!!p.alphaToCoverage,map:Dt,matcap:_e,envMap:Se,envMapMode:Se&&D.mapping,envMapPMREM:ht,envMapMaxLod:ht?Bt.length-1:null,envMapSize:ht?Bt[0].width:null,aoMap:Et,lightMap:Tt,bumpMap:Ut,normalMap:Ct,displacementMap:le,emissiveMap:kt,normalMapObjectSpace:Ct&&p.normalMapType===Wd,normalMapTangentSpace:Ct&&p.normalMapType===Ma,packedNormalMap:Ct&&p.normalMapType===Ma&&Uy(p.normalMap.format),metalnessMap:ie,roughnessMap:ye,anisotropy:Ce,anisotropyMap:te,clearcoat:W,clearcoatMap:L,clearcoatNormalMap:b,clearcoatRoughnessMap:J,diffuseRoughness:pe,diffuseRoughnessMap:xt,dispersion:he,retroreflection:Pe,iridescence:Mt,iridescenceMap:ot,iridescenceThicknessMap:ft,sheen:We,sheenColorMap:St,sheenRoughnessMap:rt,specularMap:at,specularColorMap:bt,specularIntensityMap:k,transmission:Jt,transmissionMap:ct,thicknessMap:st,gradientMap:At,opaque:p.transparent===!1&&p.blending===Vr&&p.alphaToCoverage===!1,alphaMap:vt,alphaTest:wt,alphaHash:$t,combine:p.combine,mapUv:Dt&&d(p.map.channel),aoMapUv:Et&&d(p.aoMap.channel),lightMapUv:Tt&&d(p.lightMap.channel),bumpMapUv:Ut&&d(p.bumpMap.channel),normalMapUv:Ct&&d(p.normalMap.channel),displacementMapUv:le&&d(p.displacementMap.channel),emissiveMapUv:kt&&d(p.emissiveMap.channel),metalnessMapUv:ie&&d(p.metalnessMap.channel),roughnessMapUv:ye&&d(p.roughnessMap.channel),anisotropyMapUv:te&&d(p.anisotropyMap.channel),clearcoatMapUv:L&&d(p.clearcoatMap.channel),clearcoatNormalMapUv:b&&d(p.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:J&&d(p.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:xt&&d(p.diffuseRoughnessMap.channel),iridescenceMapUv:ot&&d(p.iridescenceMap.channel),iridescenceThicknessMapUv:ft&&d(p.iridescenceThicknessMap.channel),sheenColorMapUv:St&&d(p.sheenColorMap.channel),sheenRoughnessMapUv:rt&&d(p.sheenRoughnessMap.channel),specularMapUv:at&&d(p.specularMap.channel),specularColorMapUv:bt&&d(p.specularColorMap.channel),specularIntensityMapUv:k&&d(p.specularIntensityMap.channel),transmissionMapUv:ct&&d(p.transmissionMap.channel),thicknessMapUv:st&&d(p.thicknessMap.channel),alphaMapUv:vt&&d(p.alphaMap.channel),vertexTangents:!!I.attributes.tangent&&(Ct||Ce),vertexNormals:!!I.attributes.normal,vertexColors:p.vertexColors,vertexAlphas:p.vertexColors===!0&&!!I.attributes.color&&I.attributes.color.itemSize===4,pointsUvs:C.isPoints===!0&&!!I.attributes.uv&&(Dt||vt),fog:!!q,useFog:p.fog===!0,fogExp2:!!q&&q.isFogExp2,flatShading:p.wireframe===!1&&(p.flatShading===!0||I.attributes.normal===void 0&&Ct===!1&&(p.isMeshLambertMaterial||p.isMeshPhongMaterial||p.isMeshStandardMaterial||p.isMeshPhysicalMaterial)),sizeAttenuation:p.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:It,skinning:C.isSkinnedMesh===!0,hasPositionAttribute:I.attributes.position!==void 0,morphTargets:I.morphAttributes.position!==void 0,morphNormals:I.morphAttributes.normal!==void 0,morphColors:I.morphAttributes.color!==void 0,morphTargetsCount:ut,morphTextureStride:Lt,numSunLights:y.sun.length,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numSunLightShadows:y.sunShadowMap.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numLightProbeGrids:F.filter(j=>j.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:p.dithering,shadowMapEnabled:i.shadowMap.enabled&&T.length>0,shadowMapType:i.shadowMap.type,toneMapping:mt,decodeVideoTexture:Dt&&p.map.isVideoTexture===!0&&Ie.getTransfer(p.map.colorSpace)===ze,decodeVideoTextureEmissive:kt&&p.emissiveMap.isVideoTexture===!0&&Ie.getTransfer(p.emissiveMap.colorSpace)===ze,premultipliedAlpha:p.premultipliedAlpha,doubleSided:p.side===Yn,flipSided:p.side===wn,useDepthPacking:p.depthPacking>=0,depthPacking:p.depthPacking||0,index0AttributeName:p.index0AttributeName,extensionClipCullDistance:K&&p.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(K&&p.extensions.multiDraw===!0||Fe)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:p.customProgramCacheKey()};return ne.vertexUv1s=l.has(1),ne.vertexUv2s=l.has(2),ne.vertexUv3s=l.has(3),l.clear(),ne}function v(p){let y=[];if(p.shaderID?y.push(p.shaderID):(y.push(p.customVertexShaderID),y.push(p.customFragmentShaderID)),p.defines!==void 0)for(let T in p.defines)y.push(T),y.push(p.defines[T]);return p.isRawShaderMaterial===!1&&(m(y,p),_(y,p),y.push(i.outputColorSpace)),y.push(p.customProgramCacheKey),y.join()}function m(p,y){p.push(y.precision),p.push(y.outputColorSpace),p.push(y.envMapMode),p.push(y.envMapPMREM),p.push(y.envMapMaxLod),p.push(y.envMapSize),p.push(y.mapUv),p.push(y.alphaMapUv),p.push(y.lightMapUv),p.push(y.aoMapUv),p.push(y.bumpMapUv),p.push(y.normalMapUv),p.push(y.displacementMapUv),p.push(y.emissiveMapUv),p.push(y.metalnessMapUv),p.push(y.roughnessMapUv),p.push(y.anisotropyMapUv),p.push(y.clearcoatMapUv),p.push(y.clearcoatNormalMapUv),p.push(y.clearcoatRoughnessMapUv),p.push(y.diffuseRoughnessMapUv),p.push(y.iridescenceMapUv),p.push(y.iridescenceThicknessMapUv),p.push(y.sheenColorMapUv),p.push(y.sheenRoughnessMapUv),p.push(y.specularMapUv),p.push(y.specularColorMapUv),p.push(y.specularIntensityMapUv),p.push(y.transmissionMapUv),p.push(y.thicknessMapUv),p.push(y.combine),p.push(y.fogExp2),p.push(y.sizeAttenuation),p.push(y.morphTargetsCount),p.push(y.numSunLights),p.push(y.numDirLights),p.push(y.numPointLights),p.push(y.numSpotLights),p.push(y.numSpotLightMaps),p.push(y.numHemiLights),p.push(y.numRectAreaLights),p.push(y.numSunLightShadows),p.push(y.numDirLightShadows),p.push(y.numPointLightShadows),p.push(y.numSpotLightShadows),p.push(y.numSpotLightShadowsWithMaps),p.push(y.numLightProbes),p.push(y.numLightProbeGrids),p.push(y.shadowMapType),p.push(y.toneMapping),p.push(y.numClippingPlanes),p.push(y.numClipIntersection),p.push(y.depthPacking)}function _(p,y){o.disableAll(),y.instancing&&o.enable(0),y.instancingColor&&o.enable(1),y.instancingMorph&&o.enable(2),y.matcap&&o.enable(3),y.envMap&&o.enable(4),y.normalMapObjectSpace&&o.enable(5),y.normalMapTangentSpace&&o.enable(6),y.clearcoat&&o.enable(7),y.iridescence&&o.enable(8),y.alphaTest&&o.enable(9),y.vertexColors&&o.enable(10),y.vertexAlphas&&o.enable(11),y.vertexUv1s&&o.enable(12),y.vertexUv2s&&o.enable(13),y.vertexUv3s&&o.enable(14),y.vertexTangents&&o.enable(15),y.anisotropy&&o.enable(16),y.alphaHash&&o.enable(17),y.batching&&o.enable(18),y.dispersion&&o.enable(19),y.retroreflection&&o.enable(24),y.diffuseRoughness&&o.enable(25),y.batchingColor&&o.enable(20),y.gradientMap&&o.enable(21),y.packedNormalMap&&o.enable(22),y.vertexNormals&&o.enable(23),p.push(o.mask),o.disableAll(),y.fog&&o.enable(0),y.useFog&&o.enable(1),y.flatShading&&o.enable(2),y.logarithmicDepthBuffer&&o.enable(3),y.reversedDepthBuffer&&o.enable(4),y.skinning&&o.enable(5),y.morphTargets&&o.enable(6),y.morphNormals&&o.enable(7),y.morphColors&&o.enable(8),y.premultipliedAlpha&&o.enable(9),y.shadowMapEnabled&&o.enable(10),y.doubleSided&&o.enable(11),y.flipSided&&o.enable(12),y.useDepthPacking&&o.enable(13),y.dithering&&o.enable(14),y.transmission&&o.enable(15),y.sheen&&o.enable(16),y.opaque&&o.enable(17),y.pointsUvs&&o.enable(18),y.decodeVideoTexture&&o.enable(19),y.decodeVideoTextureEmissive&&o.enable(20),y.alphaToCoverage&&o.enable(21),y.numLightProbeGrids>0&&o.enable(22),y.hasPositionAttribute&&o.enable(23),p.push(o.mask)}function x(p){let y=h[p.type],T;if(y){let w=zi[y];T=lp.clone(w.uniforms)}else T=p.uniforms;return T}function E(p,y){let T=f.get(y);return T!==void 0?++T.usedTimes:(T=new Ny(i,y,p,s),c.push(T),f.set(y,T)),T}function S(p){if(--p.usedTimes===0){let y=c.indexOf(p);c[y]=c[c.length-1],c.pop(),f.delete(p.cacheKey),p.destroy()}}function P(p){a.remove(p)}function R(){a.dispose()}return{getParameters:g,getProgramCacheKey:v,getUniforms:x,acquireProgram:E,releaseProgram:S,releaseShaderCache:P,programs:c,dispose:R}}function Oy(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function By(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Rp(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Cp(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(h){let d=0;return h.isInstancedMesh&&(d+=2),h.isSkinnedMesh&&(d+=1),d}function a(h,d,g,v,m,_){let x=i[t];return x===void 0?(x={id:h.id,object:h,geometry:d,material:g,materialVariant:o(h),groupOrder:v,renderOrder:h.renderOrder,z:m,group:_},i[t]=x):(x.id=h.id,x.object=h,x.geometry=d,x.material=g,x.materialVariant=o(h),x.groupOrder=v,x.renderOrder=h.renderOrder,x.z=m,x.group=_),t++,x}function l(h,d,g,v,m,_,x){x.reversedDepth===!0&&(m=-m);let E=a(h,d,g,v,m,_);g.transmission>0?n.push(E):g.transparent===!0?s.push(E):e.push(E)}function c(h,d,g,v,m,_){let x=a(h,d,g,v,m,_);g.transmission>0?n.unshift(x):g.transparent===!0?s.unshift(x):e.unshift(x)}function f(h,d){e.length>1&&e.sort(h||By),n.length>1&&n.sort(d||Rp),s.length>1&&s.sort(d||Rp)}function u(){for(let h=t,d=i.length;h<d;h++){let g=i[h];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:u,sort:f}}function ky(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new Cp,i.set(n,[o])):s>=r.length?(o=new Cp,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function zy(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new V,color:new ve};break;case"SpotLight":e={position:new V,direction:new V,color:new ve,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new V,color:new ve,distance:0,decay:0};break;case"HemisphereLight":e={direction:new V,skyColor:new ve,groundColor:new ve};break;case"RectAreaLight":e={color:new ve,position:new V,halfWidth:new V,halfHeight:new V};break}return i[t.id]=e,e}}}function Hy(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new yt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new yt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new yt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var Gy=0;function Vy(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Wy(i){let t=new zy,e=Hy(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new V);let s=new V,r=new Ue,o=new Ue;function a(c){let f=0,u=0,h=0;for(let F=0;F<9;F++)n.probe[F].set(0,0,0);let d=0,g=0,v=0,m=0,_=0,x=0,E=0,S=0,P=0,R=0,p=0,y=0,T=0,w=0;c.sort(Vy);for(let F=0,q=c.length;F<q;F++){let I=c[F],B=I.color,z=I.intensity,D=I.distance,Q=null;if(I.shadow&&I.shadow.map&&(I.shadow.map.texture.format===Ts?Q=I.shadow.map.texture:Q=I.shadow.map.depthTexture||I.shadow.map.texture),I.isAmbientLight)f+=B.r*z,u+=B.g*z,h+=B.b*z;else if(I.isLightProbe){for(let Z=0;Z<9;Z++)n.probe[Z].addScaledVector(I.sh.coefficients[Z],z);w++}else if(I.isSunLight){let Z=t.get(I);if(Z.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let nt=I.shadow,ut=e.get(I);ut.shadowIntensity=nt.intensity,ut.shadowBias=nt.bias,ut.shadowNormalBias=nt.normalBias,ut.shadowRadius=nt.radius,ut.shadowMapSize.copy(nt.mapSize).multiply(nt.getFrameExtents()),n.sunShadow[g]=ut,n.sunShadowMap[g]=Q;let Lt=nt.getViewportCount();for(let Ot=0;Ot<Lt;Ot++)n.sunShadowMatrix[v+Ot]=nt.getMatrix(Ot),n.sunShadowCascade[v+Ot]=nt._cascadeData[Ot];v+=Lt,g++}n.sun[d]=Z,d++}else if(I.isDirectionalLight){let Z=t.get(I);if(Z.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let nt=I.shadow,ut=e.get(I);ut.shadowIntensity=nt.intensity,ut.shadowBias=nt.bias,ut.shadowNormalBias=nt.normalBias,ut.shadowRadius=nt.radius,ut.shadowMapSize=nt.mapSize,n.directionalShadow[m]=ut,n.directionalShadowMap[m]=Q,n.directionalShadowMatrix[m]=I.shadow.matrix,P++}n.directional[m]=Z,m++}else if(I.isSpotLight){let Z=t.get(I);Z.position.setFromMatrixPosition(I.matrixWorld),Z.color.copy(B).multiplyScalar(z),Z.distance=D,Z.coneCos=Math.cos(I.angle),Z.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),Z.decay=I.decay,n.spot[x]=Z;let nt=I.shadow;if(I.map&&(n.spotLightMap[y]=I.map,y++,nt.updateMatrices(I),I.castShadow&&T++),n.spotLightMatrix[x]=nt.matrix,I.castShadow){let ut=e.get(I);ut.shadowIntensity=nt.intensity,ut.shadowBias=nt.bias,ut.shadowNormalBias=nt.normalBias,ut.shadowRadius=nt.radius,ut.shadowMapSize=nt.mapSize,n.spotShadow[x]=ut,n.spotShadowMap[x]=Q,p++}x++}else if(I.isRectAreaLight){let Z=t.get(I);Z.color.copy(B).multiplyScalar(z),Z.halfWidth.set(I.width*.5,0,0),Z.halfHeight.set(0,I.height*.5,0),n.rectArea[E]=Z,E++}else if(I.isPointLight){let Z=t.get(I);if(Z.color.copy(I.color).multiplyScalar(I.intensity),Z.distance=I.distance,Z.decay=I.decay,I.castShadow){let nt=I.shadow,ut=e.get(I);ut.shadowIntensity=nt.intensity,ut.shadowBias=nt.bias,ut.shadowNormalBias=nt.normalBias,ut.shadowRadius=nt.radius,ut.shadowMapSize=nt.mapSize,ut.shadowCameraNear=nt.camera.near,ut.shadowCameraFar=nt.camera.far,n.pointShadow[_]=ut,n.pointShadowMap[_]=Q,n.pointShadowMatrix[_]=I.shadow.matrix,R++}n.point[_]=Z,_++}else if(I.isHemisphereLight){let Z=t.get(I);Z.skyColor.copy(I.color).multiplyScalar(z),Z.groundColor.copy(I.groundColor).multiplyScalar(z),n.hemi[S]=Z,S++}}E>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Nt.LTC_FLOAT_1,n.rectAreaLTC2=Nt.LTC_FLOAT_2):(n.rectAreaLTC1=Nt.LTC_HALF_1,n.rectAreaLTC2=Nt.LTC_HALF_2)),n.ambient[0]=f,n.ambient[1]=u,n.ambient[2]=h;let C=n.hash;(C.sunLength!==d||C.directionalLength!==m||C.pointLength!==_||C.spotLength!==x||C.rectAreaLength!==E||C.hemiLength!==S||C.numSunShadows!==g||C.numDirectionalShadows!==P||C.numPointShadows!==R||C.numSpotShadows!==p||C.numSpotMaps!==y||C.numLightProbes!==w)&&(n.sun.length=d,n.directional.length=m,n.spot.length=x,n.rectArea.length=E,n.point.length=_,n.hemi.length=S,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=v,n.sunShadowCascade.length=v,n.directionalShadow.length=P,n.directionalShadowMap.length=P,n.directionalShadowMatrix.length=P,n.pointShadow.length=R,n.pointShadowMap.length=R,n.pointShadowMatrix.length=R,n.spotShadow.length=p,n.spotShadowMap.length=p,n.spotLightMatrix.length=p+y-T,n.spotLightMap.length=y,n.numSpotLightShadowsWithMaps=T,n.numLightProbes=w,C.sunLength=d,C.directionalLength=m,C.pointLength=_,C.spotLength=x,C.rectAreaLength=E,C.hemiLength=S,C.numSunShadows=g,C.numDirectionalShadows=P,C.numPointShadows=R,C.numSpotShadows=p,C.numSpotMaps=y,C.numLightProbes=w,n.version=Gy++)}function l(c,f){let u=0,h=0,d=0,g=0,v=0,m=0,_=f.matrixWorldInverse;for(let x=0,E=c.length;x<E;x++){let S=c[x];if(S.isSunLight){let P=n.sun[u];P.direction.setFromMatrixPosition(S.matrixWorld),P.direction.transformDirection(_),u++}else if(S.isDirectionalLight){let P=n.directional[h];P.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),P.direction.sub(s),P.direction.transformDirection(_),h++}else if(S.isSpotLight){let P=n.spot[g];P.position.setFromMatrixPosition(S.matrixWorld),P.position.applyMatrix4(_),P.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),P.direction.sub(s),P.direction.transformDirection(_),g++}else if(S.isRectAreaLight){let P=n.rectArea[v];P.position.setFromMatrixPosition(S.matrixWorld),P.position.applyMatrix4(_),o.identity(),r.copy(S.matrixWorld),r.premultiply(_),o.extractRotation(r),P.halfWidth.set(S.width*.5,0,0),P.halfHeight.set(0,S.height*.5,0),P.halfWidth.applyMatrix4(o),P.halfHeight.applyMatrix4(o),v++}else if(S.isPointLight){let P=n.point[d];P.position.setFromMatrixPosition(S.matrixWorld),P.position.applyMatrix4(_),d++}else if(S.isHemisphereLight){let P=n.hemi[m];P.direction.setFromMatrixPosition(S.matrixWorld),P.direction.transformDirection(_),m++}}}return{setup:a,setupView:l,state:n}}function Pp(i){let t=new Wy(i),e=[],n=[],s=[];function r(u){f.camera=u,e.length=0,n.length=0,s.length=0}function o(u){u.isLightProbeGrid?s.push(u):e.push(u)}function a(u){n.push(u)}function l(){t.setup(e),s.sort((u,h)=>u.priority-h.priority||u.id-h.id)}function c(u){t.setupView(e,u)}let f={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:f,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function qy(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new Pp(i),t.set(s,[a])):r>=o.length?(a=new Pp(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var Xy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,$y=`uniform sampler2D shadow_pass;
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
}`,Yy=[new V(1,0,0),new V(-1,0,0),new V(0,1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1)],Ky=[new V(0,-1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1),new V(0,-1,0),new V(0,-1,0)],Ip=new Ue,Sa=new V,Bu=new V;function Zy(i,t,e){let n=new xs,s=new yt,r=new yt,o=new Ke,a=new Ol,l=new Bl,c={},f=e.maxTextureSize,u={[Es]:wn,[wn]:Es,[Yn]:Yn},h=new Oi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new yt},radius:{value:4}},vertexShader:Xy,fragmentShader:$y}),d=h.clone();d.defines.HORIZONTAL_PASS=1;let g=new je;g.setAttribute("position",new bn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new Ne(g,h),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=fa;let _=this.type;this.render=function(R,p,y){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||R.length===0)return;this.type===Md&&(se("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=fa);let T=i.getRenderTarget(),w=i.getActiveCubeFace(),C=i.getActiveMipmapLevel(),F=i.state;F.setBlending(js),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);let q=_!==this.type;q&&p.traverse(function(I){I.material&&(Array.isArray(I.material)?I.material.forEach(B=>B.needsUpdate=!0):I.material.needsUpdate=!0)});for(let I=0,B=R.length;I<B;I++){let z=R[I],D=z.shadow;if(D===void 0){se("WebGLShadowMap:",z,"has no shadow.");continue}if(D.autoUpdate===!1&&D.needsUpdate===!1)continue;s.copy(D.mapSize);let Q=D.getFrameExtents();s.multiply(Q),r.copy(D.mapSize),(s.x>f||s.y>f)&&(s.x>f&&(r.x=Math.floor(f/Q.x),s.x=r.x*Q.x,D.mapSize.x=r.x),s.y>f&&(r.y=Math.floor(f/Q.y),s.y=r.y*Q.y,D.mapSize.y=r.y));let Z=i.state.buffers.depth.getReversed();if(D.camera._reversedDepth=Z,D.map===null||q===!0){if(D.map!==null&&(D.map.depthTexture!==null&&(D.map.depthTexture.dispose(),D.map.depthTexture=null),D.map.dispose()),this.type===Gr){if(z.isPointLight){se("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}D.map=new si(s.x,s.y,{format:Ts,type:Ai,minFilter:Gn,magFilter:Gn,generateMipmaps:!1}),D.map.texture.name=z.name+".shadowMap",D.map.depthTexture=new ji(s.x,s.y,xi),D.map.depthTexture.name=z.name+".shadowMapDepth",D.map.depthTexture.format=Zi,D.map.depthTexture.compareFunction=null,D.map.depthTexture.minFilter=xn,D.map.depthTexture.magFilter=xn}else z.isPointLight?(D.map=new wa(s.x),D.map.depthTexture=new qo(s.x,Ti)):(D.map=new si(s.x,s.y),D.map.depthTexture=new ji(s.x,s.y,Ti)),D.map.depthTexture.name=z.name+".shadowMap",D.map.depthTexture.format=Zi,this.type===fa?(D.map.depthTexture.compareFunction=Z?Su:Mu,D.map.depthTexture.minFilter=Gn,D.map.depthTexture.magFilter=Gn):(D.map.depthTexture.compareFunction=null,D.map.depthTexture.minFilter=xn,D.map.depthTexture.magFilter=xn);D.camera.updateProjectionMatrix()}D.map.isWebGLCubeRenderTarget!==!0&&(D.map.width!==s.x||D.map.height!==s.y)&&D.map.setSize(s.x,s.y);let nt=D.map.isWebGLCubeRenderTarget?6:D.getViewportCount();z.isPointLight!==!0&&D.updateMatrices(z,y);let ut=(D.camera.layers.mask&4294967294)!==0?D.camera.layers:y.layers;for(let Lt=0;Lt<nt;Lt++){let Ot=D.getCamera(Lt);if(z.isPointLight){let it=D.camera,Rt=D.matrix,Pt=z.distance||it.far;Pt!==it.far&&(it.far=Pt,it.updateProjectionMatrix()),Sa.setFromMatrixPosition(z.matrixWorld),it.position.copy(Sa),Bu.copy(it.position),Bu.add(Yy[Lt]),it.up.copy(Ky[Lt]),it.lookAt(Bu),it.updateMatrixWorld(),Rt.makeTranslation(-Sa.x,-Sa.y,-Sa.z),Ip.multiplyMatrices(it.projectionMatrix,it.matrixWorldInverse),D._frustum.setFromProjectionMatrix(Ip,it.coordinateSystem,it.reversedDepth)}if(D.map.isWebGLCubeRenderTarget)i.setRenderTarget(D.map,Lt),i.clear();else{Lt===0&&(i.setRenderTarget(D.map),i.clear());let it=D.getViewport(Lt);o.set(r.x*it.x,r.y*it.y,r.x*it.z,r.y*it.w),F.viewport(o)}n=D.getFrustum(Lt),S(p,y,Ot,z,ut,this.type)}D.isPointLightShadow!==!0&&this.type===Gr&&x(D,y),D.needsUpdate=!1}_=this.type,m.needsUpdate=!1,i.setRenderTarget(T,w,C)};function x(R,p){let y=t.update(v);h.defines.VSM_SAMPLES!==R.blurSamples&&(h.defines.VSM_SAMPLES=R.blurSamples,d.defines.VSM_SAMPLES=R.blurSamples,h.needsUpdate=!0,d.needsUpdate=!0),R.mapPass===null?R.mapPass=new si(s.x,s.y,{format:Ts,type:Ai}):(R.mapPass.width!==R.map.width||R.mapPass.height!==R.map.height)&&R.mapPass.setSize(R.map.width,R.map.height),h.uniforms.shadow_pass.value=R.map.depthTexture,h.uniforms.resolution.value.set(R.map.width,R.map.height),h.uniforms.radius.value=R.radius,i.setRenderTarget(R.mapPass),i.clear(),i.renderBufferDirect(p,null,y,h,v,null),d.uniforms.shadow_pass.value=R.mapPass.texture,d.uniforms.resolution.value.set(R.map.width,R.map.height),d.uniforms.radius.value=R.radius,i.setRenderTarget(R.map),i.clear(),i.renderBufferDirect(p,null,y,d,v,null)}function E(R,p,y,T){let w=null,C=y.isPointLight===!0?R.customDistanceMaterial:R.customDepthMaterial;if(C!==void 0)w=C;else if(w=y.isPointLight===!0?l:a,i.localClippingEnabled&&p.clipShadows===!0&&Array.isArray(p.clippingPlanes)&&p.clippingPlanes.length!==0||p.displacementMap&&p.displacementScale!==0||p.alphaMap&&p.alphaTest>0||p.map&&p.alphaTest>0||p.alphaToCoverage===!0){let F=w.uuid,q=p.uuid,I=c[F];I===void 0&&(I={},c[F]=I);let B=I[q];B===void 0&&(B=w.clone(),I[q]=B,p.addEventListener("dispose",P)),w=B}if(w.visible=p.visible,w.wireframe=p.wireframe,T===Gr?w.side=p.shadowSide!==null?p.shadowSide:p.side:w.side=p.shadowSide!==null?p.shadowSide:u[p.side],w.alphaMap=p.alphaMap,w.alphaTest=p.alphaToCoverage===!0?.5:p.alphaTest,w.map=p.map,w.clipShadows=p.clipShadows,w.clippingPlanes=p.clippingPlanes,w.clipIntersection=p.clipIntersection,w.displacementMap=p.displacementMap,w.displacementScale=p.displacementScale,w.displacementBias=p.displacementBias,w.wireframeLinewidth=p.wireframeLinewidth,w.linewidth=p.linewidth,y.isPointLight===!0&&w.isMeshDistanceMaterial===!0){let F=i.properties.get(w);F.light=y}return w}function S(R,p,y,T,w,C){if(R.visible===!1)return;if(R.layers.test(w)&&(R.isMesh||R.isLine||R.isPoints)&&(R.castShadow||R.receiveShadow&&C===Gr)&&(!R.frustumCulled||R.intersectsFrustum(n))){R.modelViewMatrix.multiplyMatrices(y.matrixWorldInverse,R.matrixWorld);let I=t.update(R),B=R.material;if(Array.isArray(B)){let z=I.groups;for(let D=0,Q=z.length;D<Q;D++){let Z=z[D],nt=B[Z.materialIndex];if(nt&&nt.visible){let ut=E(R,nt,T,C);R.onBeforeShadow(i,R,p,y,I,ut,Z),i.renderBufferDirect(y,null,I,ut,R,Z),R.onAfterShadow(i,R,p,y,I,ut,Z)}}}else if(B.visible){let z=E(R,B,T,C);R.onBeforeShadow(i,R,p,y,I,z,null),i.renderBufferDirect(y,null,I,z,R,null),R.onAfterShadow(i,R,p,y,I,z,null)}}let q=R.children;for(let I=0,B=q.length;I<B;I++)S(q[I],p,y,T,w,C)}function P(R){R.target.removeEventListener("dispose",P);for(let y in c){let T=c[y],w=R.target.uuid;w in T&&(T[w].dispose(),delete T[w])}}}function Jy(i,t){function e(){let k=!1,ct=new Ke,st=null,At=new Ke(0,0,0,0);return{setMask:function(vt){st!==vt&&!k&&(i.colorMask(vt,vt,vt,vt),st=vt)},setLocked:function(vt){k=vt},setClear:function(vt,wt,$t,K,mt){mt===!0&&(vt*=K,wt*=K,$t*=K),ct.set(vt,wt,$t,K),At.equals(ct)===!1&&(i.clearColor(vt,wt,$t,K),At.copy(ct))},reset:function(){k=!1,st=null,At.set(-1,0,0,0)}}}function n(){let k=!1,ct=!1,st=null,At=null,vt=null;return{setReversed:function(wt){if(ct!==wt){let $t=t.get("EXT_clip_control");wt?$t.clipControlEXT($t.LOWER_LEFT_EXT,$t.ZERO_TO_ONE_EXT):$t.clipControlEXT($t.LOWER_LEFT_EXT,$t.NEGATIVE_ONE_TO_ONE_EXT),ct=wt;let K=vt;vt=null,this.setClear(K)}},getReversed:function(){return ct},setTest:function(wt){wt?It(i.DEPTH_TEST):Yt(i.DEPTH_TEST)},setMask:function(wt){st!==wt&&!k&&(i.depthMask(wt),st=wt)},setFunc:function(wt){if(ct&&(wt=ep[wt]),At!==wt){switch(wt){case _l:i.depthFunc(i.NEVER);break;case xl:i.depthFunc(i.ALWAYS);break;case vl:i.depthFunc(i.LESS);break;case ms:i.depthFunc(i.LEQUAL);break;case yl:i.depthFunc(i.EQUAL);break;case Ml:i.depthFunc(i.GEQUAL);break;case Ir:i.depthFunc(i.GREATER);break;case Sl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}At=wt}},setLocked:function(wt){k=wt},setClear:function(wt){vt!==wt&&(vt=wt,ct&&(wt=1-wt),i.clearDepth(wt))},reset:function(){k=!1,st=null,At=null,vt=null,ct=!1}}}function s(){let k=!1,ct=null,st=null,At=null,vt=null,wt=null,$t=null,K=null,mt=null;return{setTest:function(Bt){k||(Bt?It(i.STENCIL_TEST):Yt(i.STENCIL_TEST))},setMask:function(Bt){ct!==Bt&&!k&&(i.stencilMask(Bt),ct=Bt)},setFunc:function(Bt,ne,j){(st!==Bt||At!==ne||vt!==j)&&(i.stencilFunc(Bt,ne,j),st=Bt,At=ne,vt=j)},setOp:function(Bt,ne,j){(wt!==Bt||$t!==ne||K!==j)&&(i.stencilOp(Bt,ne,j),wt=Bt,$t=ne,K=j)},setLocked:function(Bt){k=Bt},setClear:function(Bt){mt!==Bt&&(i.clearStencil(Bt),mt=Bt)},reset:function(){k=!1,ct=null,st=null,At=null,vt=null,wt=null,$t=null,K=null,mt=null}}}let r=new e,o=new n,a=new s,l={},c=new WeakMap,f={},u={},h={},d=new WeakMap,g=[],v=null,m=!1,_=null,x=null,E=null,S=null,P=null,R=null,p=null,y=new ve(0,0,0),T=0,w=!1,C=null,F=null,q=null,I=null,B=null,z=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),D=!1,Q=0,Z=i.getParameter(i.VERSION);Z.indexOf("WebGL")!==-1?(Q=parseFloat(/^WebGL (\d)/.exec(Z)[1]),D=Q>=1):Z.indexOf("OpenGL ES")!==-1&&(Q=parseFloat(/^OpenGL ES (\d)/.exec(Z)[1]),D=Q>=2);let nt=null,ut={},Lt=i.getParameter(i.SCISSOR_BOX),Ot=i.getParameter(i.VIEWPORT),it=new Ke().fromArray(Lt),Rt=new Ke().fromArray(Ot);function Pt(k,ct,st,At){let vt=new Uint8Array(4),wt=i.createTexture();i.bindTexture(k,wt),i.texParameteri(k,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(k,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let $t=0;$t<st;$t++)k===i.TEXTURE_3D||k===i.TEXTURE_2D_ARRAY?i.texImage3D(ct,0,i.RGBA,1,1,At,0,i.RGBA,i.UNSIGNED_BYTE,vt):i.texImage2D(ct+$t,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,vt);return wt}let Xt={};Xt[i.TEXTURE_2D]=Pt(i.TEXTURE_2D,i.TEXTURE_2D,1),Xt[i.TEXTURE_CUBE_MAP]=Pt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Xt[i.TEXTURE_2D_ARRAY]=Pt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Xt[i.TEXTURE_3D]=Pt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),It(i.DEPTH_TEST),o.setFunc(ms),Ut(!1),Ct(nu),It(i.CULL_FACE),Et(js);function It(k){f[k]!==!0&&(i.enable(k),f[k]=!0)}function Yt(k){f[k]!==!1&&(i.disable(k),f[k]=!1)}function Fe(k,ct){return h[k]!==ct?(i.bindFramebuffer(k,ct),h[k]=ct,k===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=ct),k===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=ct),!0):!1}function Dt(k,ct){let st=g,At=!1;if(k){st=d.get(ct),st===void 0&&(st=[],d.set(ct,st));let vt=k.textures;if(st.length!==vt.length||st[0]!==i.COLOR_ATTACHMENT0){for(let wt=0,$t=vt.length;wt<$t;wt++)st[wt]=i.COLOR_ATTACHMENT0+wt;st.length=vt.length,At=!0}}else st[0]!==i.BACK&&(st[0]=i.BACK,At=!0);At&&i.drawBuffers(st)}function _e(k){return v!==k?(i.useProgram(k),v=k,!0):!1}let Se={[tr]:i.FUNC_ADD,[bd]:i.FUNC_SUBTRACT,[wd]:i.FUNC_REVERSE_SUBTRACT};Se[Ed]=i.MIN,Se[Td]=i.MAX;let ht={[Ad]:i.ZERO,[Rd]:i.ONE,[Cd]:i.SRC_COLOR,[ou]:i.SRC_ALPHA,[Ud]:i.SRC_ALPHA_SATURATE,[Nd]:i.DST_COLOR,[Id]:i.DST_ALPHA,[Pd]:i.ONE_MINUS_SRC_COLOR,[au]:i.ONE_MINUS_SRC_ALPHA,[Dd]:i.ONE_MINUS_DST_COLOR,[Ld]:i.ONE_MINUS_DST_ALPHA,[Fd]:i.CONSTANT_COLOR,[Od]:i.ONE_MINUS_CONSTANT_COLOR,[Bd]:i.CONSTANT_ALPHA,[kd]:i.ONE_MINUS_CONSTANT_ALPHA};function Et(k,ct,st,At,vt,wt,$t,K,mt,Bt){if(k===js){m===!0&&(Yt(i.BLEND),m=!1);return}if(m===!1&&(It(i.BLEND),m=!0),k!==Sd){if(k!==_||Bt!==w){if((x!==tr||P!==tr)&&(i.blendEquation(i.FUNC_ADD),x=tr,P=tr),Bt)switch(k){case Vr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case iu:i.blendFunc(i.ONE,i.ONE);break;case su:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case ru:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:re("WebGLState: Invalid blending: ",k);break}else switch(k){case Vr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case iu:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case su:re("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case ru:re("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:re("WebGLState: Invalid blending: ",k);break}E=null,S=null,R=null,p=null,y.set(0,0,0),T=0,_=k,w=Bt}return}vt=vt||ct,wt=wt||st,$t=$t||At,(ct!==x||vt!==P)&&(i.blendEquationSeparate(Se[ct],Se[vt]),x=ct,P=vt),(st!==E||At!==S||wt!==R||$t!==p)&&(i.blendFuncSeparate(ht[st],ht[At],ht[wt],ht[$t]),E=st,S=At,R=wt,p=$t),(K.equals(y)===!1||mt!==T)&&(i.blendColor(K.r,K.g,K.b,mt),y.copy(K),T=mt),_=k,w=!1}function Tt(k,ct){k.side===Yn?Yt(i.CULL_FACE):It(i.CULL_FACE);let st=k.side===wn;ct&&(st=!st),Ut(st),k.blending===Vr&&k.transparent===!1?Et(js):Et(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),o.setFunc(k.depthFunc),o.setTest(k.depthTest),o.setMask(k.depthWrite),r.setMask(k.colorWrite);let At=k.stencilWrite;a.setTest(At),At&&(a.setMask(k.stencilWriteMask),a.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),a.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),kt(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?It(i.SAMPLE_ALPHA_TO_COVERAGE):Yt(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ut(k){C!==k&&(k?i.frontFace(i.CW):i.frontFace(i.CCW),C=k)}function Ct(k){k!==vd?(It(i.CULL_FACE),k!==F&&(k===nu?i.cullFace(i.BACK):k===yd?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Yt(i.CULL_FACE),F=k}function le(k){k!==q&&(D&&i.lineWidth(k),q=k)}function kt(k,ct,st){k?(It(i.POLYGON_OFFSET_FILL),(I!==ct||B!==st)&&(I=ct,B=st,o.getReversed()&&(ct=-ct,st=-st),i.polygonOffset(ct,st))):Yt(i.POLYGON_OFFSET_FILL)}function ie(k){k?It(i.SCISSOR_TEST):Yt(i.SCISSOR_TEST)}function ye(k){k===void 0&&(k=i.TEXTURE0+z-1),nt!==k&&(i.activeTexture(k),nt=k)}function Ce(k,ct,st){st===void 0&&(nt===null?st=i.TEXTURE0+z-1:st=nt);let At=ut[st];At===void 0&&(At={type:void 0,texture:void 0},ut[st]=At),(At.type!==k||At.texture!==ct)&&(nt!==st&&(i.activeTexture(st),nt=st),i.bindTexture(k,ct||Xt[k]),At.type=k,At.texture=ct)}function W(){let k=ut[nt];k!==void 0&&k.type!==void 0&&(i.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function pe(){try{i.compressedTexImage2D(...arguments)}catch(k){re("WebGLState:",k)}}function he(){try{i.compressedTexImage3D(...arguments)}catch(k){re("WebGLState:",k)}}function Pe(){try{i.texSubImage2D(...arguments)}catch(k){re("WebGLState:",k)}}function Mt(){try{i.texSubImage3D(...arguments)}catch(k){re("WebGLState:",k)}}function We(){try{i.compressedTexSubImage2D(...arguments)}catch(k){re("WebGLState:",k)}}function Jt(){try{i.compressedTexSubImage3D(...arguments)}catch(k){re("WebGLState:",k)}}function te(){try{i.texStorage2D(...arguments)}catch(k){re("WebGLState:",k)}}function L(){try{i.texStorage3D(...arguments)}catch(k){re("WebGLState:",k)}}function b(){try{i.texImage2D(...arguments)}catch(k){re("WebGLState:",k)}}function J(){try{i.texImage3D(...arguments)}catch(k){re("WebGLState:",k)}}function xt(k){return u[k]!==void 0?u[k]:i.getParameter(k)}function ot(k,ct){u[k]!==ct&&(i.pixelStorei(k,ct),u[k]=ct)}function ft(k){it.equals(k)===!1&&(i.scissor(k.x,k.y,k.z,k.w),it.copy(k))}function St(k){Rt.equals(k)===!1&&(i.viewport(k.x,k.y,k.z,k.w),Rt.copy(k))}function rt(k,ct){let st=c.get(ct);st===void 0&&(st=new WeakMap,c.set(ct,st));let At=st.get(k);At===void 0&&(At=i.getUniformBlockIndex(ct,k.name),i.uniformBlockBinding(ct,At,At),st.set(k,At))}function at(k,ct,st){let vt=c.get(ct).get(k);l[vt]!==st&&(i.bindBufferBase(i.UNIFORM_BUFFER,vt,st),l[vt]=st)}function bt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),f={},u={},nt=null,ut={},h={},l={},d=new WeakMap,g=[],v=null,m=!1,_=null,x=null,E=null,S=null,P=null,R=null,p=null,y=new ve(0,0,0),T=0,w=!1,C=null,F=null,q=null,I=null,B=null,it.set(0,0,i.canvas.width,i.canvas.height),Rt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:It,disable:Yt,bindFramebuffer:Fe,drawBuffers:Dt,useProgram:_e,setBlending:Et,setMaterial:Tt,setFlipSided:Ut,setCullFace:Ct,setLineWidth:le,setPolygonOffset:kt,setScissorTest:ie,activeTexture:ye,bindTexture:Ce,unbindTexture:W,compressedTexImage2D:pe,compressedTexImage3D:he,texImage2D:b,texImage3D:J,pixelStorei:ot,getParameter:xt,updateUBOMapping:rt,uniformBlockBinding:at,texStorage2D:te,texStorage3D:L,texSubImage2D:Pe,texSubImage3D:Mt,compressedTexSubImage2D:We,compressedTexSubImage3D:Jt,scissor:ft,viewport:St,reset:bt}}function Qy(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new yt,f=new WeakMap,u=new Set,h,d=new WeakMap,g=new Set,v=new FinalizationRegistry(L=>g.delete(L)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(L,b){return m?new OffscreenCanvas(L,b):Uo("canvas")}function x(L,b,J){let xt=1,ot=te(L);if((ot.width>J||ot.height>J)&&(xt=J/Math.max(ot.width,ot.height)),xt<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){let ft=Math.floor(xt*ot.width),St=Math.floor(xt*ot.height);h===void 0&&(h=_(ft,St));let rt=b?_(ft,St):h;return rt.width=ft,rt.height=St,rt.getContext("2d").drawImage(L,0,0,ft,St),se("WebGLRenderer: Texture has been resized from ("+ot.width+"x"+ot.height+") to ("+ft+"x"+St+")."),rt}else return"data"in L&&se("WebGLRenderer: Image in DataTexture is too big ("+ot.width+"x"+ot.height+")."),L;return L}function E(L){return L.generateMipmaps}function S(L){i.generateMipmap(L)}function P(L){return L.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?i.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function R(L,b,J,xt,ot,ft=!1){if(L!==null){if(i[L]!==void 0)return i[L];se("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let St;xt&&(St=t.get("EXT_texture_norm16"),St||se("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let rt=b;if(b===i.RED&&(J===i.FLOAT&&(rt=i.R32F),J===i.HALF_FLOAT&&(rt=i.R16F),J===i.UNSIGNED_BYTE&&(rt=i.R8),J===i.UNSIGNED_SHORT&&St&&(rt=St.R16_EXT),J===i.SHORT&&St&&(rt=St.R16_SNORM_EXT)),b===i.RED_INTEGER&&(J===i.UNSIGNED_BYTE&&(rt=i.R8UI),J===i.UNSIGNED_SHORT&&(rt=i.R16UI),J===i.UNSIGNED_INT&&(rt=i.R32UI),J===i.BYTE&&(rt=i.R8I),J===i.SHORT&&(rt=i.R16I),J===i.INT&&(rt=i.R32I)),b===i.RG&&(J===i.FLOAT&&(rt=i.RG32F),J===i.HALF_FLOAT&&(rt=i.RG16F),J===i.UNSIGNED_BYTE&&(rt=i.RG8),J===i.UNSIGNED_SHORT&&St&&(rt=St.RG16_EXT),J===i.SHORT&&St&&(rt=St.RG16_SNORM_EXT)),b===i.RG_INTEGER&&(J===i.UNSIGNED_BYTE&&(rt=i.RG8UI),J===i.UNSIGNED_SHORT&&(rt=i.RG16UI),J===i.UNSIGNED_INT&&(rt=i.RG32UI),J===i.BYTE&&(rt=i.RG8I),J===i.SHORT&&(rt=i.RG16I),J===i.INT&&(rt=i.RG32I)),b===i.RGB_INTEGER&&(J===i.UNSIGNED_BYTE&&(rt=i.RGB8UI),J===i.UNSIGNED_SHORT&&(rt=i.RGB16UI),J===i.UNSIGNED_INT&&(rt=i.RGB32UI),J===i.BYTE&&(rt=i.RGB8I),J===i.SHORT&&(rt=i.RGB16I),J===i.INT&&(rt=i.RGB32I)),b===i.RGBA_INTEGER&&(J===i.UNSIGNED_BYTE&&(rt=i.RGBA8UI),J===i.UNSIGNED_SHORT&&(rt=i.RGBA16UI),J===i.UNSIGNED_INT&&(rt=i.RGBA32UI),J===i.BYTE&&(rt=i.RGBA8I),J===i.SHORT&&(rt=i.RGBA16I),J===i.INT&&(rt=i.RGBA32I)),b===i.RGB&&(J===i.UNSIGNED_SHORT&&St&&(rt=St.RGB16_EXT),J===i.SHORT&&St&&(rt=St.RGB16_SNORM_EXT),J===i.UNSIGNED_INT_5_9_9_9_REV&&(rt=i.RGB9_E5),J===i.UNSIGNED_INT_10F_11F_11F_REV&&(rt=i.R11F_G11F_B10F)),b===i.RGBA){let at=ft?Do:Ie.getTransfer(ot);J===i.FLOAT&&(rt=i.RGBA32F),J===i.HALF_FLOAT&&(rt=i.RGBA16F),J===i.UNSIGNED_BYTE&&(rt=at===ze?i.SRGB8_ALPHA8:i.RGBA8),J===i.UNSIGNED_SHORT&&St&&(rt=St.RGBA16_EXT),J===i.SHORT&&St&&(rt=St.RGBA16_SNORM_EXT),J===i.UNSIGNED_SHORT_4_4_4_4&&(rt=i.RGBA4),J===i.UNSIGNED_SHORT_5_5_5_1&&(rt=i.RGB5_A1)}return(rt===i.R16F||rt===i.R32F||rt===i.RG16F||rt===i.RG32F||rt===i.RGBA16F||rt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),rt}function p(L,b){let J;return L?b===null||b===Ti||b===nr?J=i.DEPTH24_STENCIL8:b===xi?J=i.DEPTH32F_STENCIL8:b===qr&&(J=i.DEPTH24_STENCIL8,se("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===Ti||b===nr?J=i.DEPTH_COMPONENT24:b===xi?J=i.DEPTH_COMPONENT32F:b===qr&&(J=i.DEPTH_COMPONENT16),J}function y(L,b){return E(L)===!0||L.isFramebufferTexture&&L.minFilter!==xn&&L.minFilter!==Gn?Math.log2(Math.max(b.width,b.height))+1:L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?b.mipmaps.length:1}function T(L){let b=new WeakRef(L);n.get(L).__ref=b,g.add(b),v.register(L,b,b)}function w(L){let b=n.get(L).__ref;b!==void 0&&(g.delete(b),v.unregister(b))}function C(L){q(L.target)}function F(L){I(L.target)}function q(L){L.removeEventListener("dispose",C),w(L),z(L),L.isVideoTexture&&f.delete(L),L.isHTMLTexture&&u.delete(L)}function I(L){L.removeEventListener("dispose",F),w(L),Q(L)}function B(){for(let L of g){let b=L.deref();b!==void 0&&(b.isRenderTarget===!0?I(b):q(b))}g.clear(),u.clear()}function z(L){let b=n.get(L);if(b.__webglInit===void 0)return;let J=L.source,xt=d.get(J);if(xt){let ot=xt[b.__cacheKey];ot.usedTimes--,ot.usedTimes===0&&D(L),Object.keys(xt).length===0&&d.delete(J)}n.remove(L)}function D(L){let b=n.get(L);i.deleteTexture(b.__webglTexture);let J=L.source,xt=d.get(J);delete xt[b.__cacheKey],o.memory.textures--}function Q(L){let b=n.get(L);b.__depthDisposeCallback&&b.__depthDisposeCallback();let J=L.depthTexture;if(J&&J.renderTarget===L&&q(J),L.isWebGLCubeRenderTarget)for(let ot=0;ot<6;ot++){if(Array.isArray(b.__webglFramebuffer[ot]))for(let ft=0;ft<b.__webglFramebuffer[ot].length;ft++)i.deleteFramebuffer(b.__webglFramebuffer[ot][ft]);else i.deleteFramebuffer(b.__webglFramebuffer[ot]);b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer[ot])}else{if(Array.isArray(b.__webglFramebuffer))for(let ot=0;ot<b.__webglFramebuffer.length;ot++)i.deleteFramebuffer(b.__webglFramebuffer[ot]);else i.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&i.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let ot=0;ot<b.__webglColorRenderbuffer.length;ot++)b.__webglColorRenderbuffer[ot]&&i.deleteRenderbuffer(b.__webglColorRenderbuffer[ot]);b.__webglDepthRenderbuffer&&i.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let xt=L.textures;for(let ot=0,ft=xt.length;ot<ft;ot++){let St=n.get(xt[ot]);St.__webglTexture&&(i.deleteTexture(St.__webglTexture),o.memory.textures--),n.remove(xt[ot])}n.remove(L)}let Z=0;function nt(){Z=0}function ut(){return Z}function Lt(L){Z=L}function Ot(){let L=Z;return L>=s.maxTextures&&se("WebGLTextures: Trying to use "+(L+1)+" texture units while this GPU supports only "+s.maxTextures),Z+=1,L}function it(L){let b=[];return b.push(L.wrapS),b.push(L.wrapT),b.push(L.wrapR||0),b.push(L.magFilter),b.push(L.minFilter),b.push(L.anisotropy),b.push(L.internalFormat),b.push(L.format),b.push(L.type),b.push(L.generateMipmaps),b.push(L.mipmapsAutoUpdate),b.push(L.premultiplyAlpha),b.push(L.flipY),b.push(L.unpackAlignment),b.push(L.colorSpace),b.join()}function Rt(L,b){let J=n.get(L);if(L.isVideoTexture&&We(L),L.isRenderTargetTexture===!1&&L.isExternalTexture!==!0&&L.version>0&&J.__version!==L.version){let xt=L.image;if(xt===null)se("WebGLRenderer: Texture marked for update but no image data found.");else if(xt.complete===!1)se("WebGLRenderer: Texture marked for update but image is incomplete");else{Tt(J,L,b);return}}else L.isExternalTexture&&(J.__webglTexture=L.sourceTexture?L.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,J.__webglTexture,i.TEXTURE0+b)}function Pt(L,b){let J=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&J.__version!==L.version){Tt(J,L,b);return}else L.isExternalTexture&&(J.__webglTexture=L.sourceTexture?L.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,J.__webglTexture,i.TEXTURE0+b)}function Xt(L,b){let J=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&J.__version!==L.version){Tt(J,L,b);return}e.bindTexture(i.TEXTURE_3D,J.__webglTexture,i.TEXTURE0+b)}function It(L,b){let J=n.get(L);if(L.version>0&&J.__version!==L.version){Ut(J,L,b);return}e.bindTexture(i.TEXTURE_CUBE_MAP,J.__webglTexture,i.TEXTURE0+b)}let Yt={[Lr]:i.REPEAT,[Ni]:i.CLAMP_TO_EDGE,[bl]:i.MIRRORED_REPEAT},Fe={[xn]:i.NEAREST,[Gd]:i.NEAREST_MIPMAP_NEAREST,[pa]:i.NEAREST_MIPMAP_LINEAR,[Gn]:i.LINEAR,[tc]:i.LINEAR_MIPMAP_NEAREST,[ts]:i.LINEAR_MIPMAP_LINEAR},Dt={[Xd]:i.NEVER,[bu]:i.ALWAYS,[$d]:i.LESS,[Mu]:i.LEQUAL,[Yd]:i.EQUAL,[Su]:i.GEQUAL,[Kd]:i.GREATER,[Zd]:i.NOTEQUAL};function _e(L,b){if(b.type===xi&&t.has("OES_texture_float_linear")===!1&&(b.magFilter===Gn||b.magFilter===tc||b.magFilter===pa||b.magFilter===ts||b.minFilter===Gn||b.minFilter===tc||b.minFilter===pa||b.minFilter===ts)&&se("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(L,i.TEXTURE_WRAP_S,Yt[b.wrapS]),i.texParameteri(L,i.TEXTURE_WRAP_T,Yt[b.wrapT]),(L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY)&&i.texParameteri(L,i.TEXTURE_WRAP_R,Yt[b.wrapR]),i.texParameteri(L,i.TEXTURE_MAG_FILTER,Fe[b.magFilter]),i.texParameteri(L,i.TEXTURE_MIN_FILTER,Fe[b.minFilter]),b.compareFunction&&(i.texParameteri(L,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(L,i.TEXTURE_COMPARE_FUNC,Dt[b.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===xn||b.minFilter!==pa&&b.minFilter!==ts||b.type===xi&&t.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){let J=t.get("EXT_texture_filter_anisotropic");i.texParameterf(L,J.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function Se(L,b){let J=!1;L.__webglInit===void 0&&(L.__webglInit=!0,b.addEventListener("dispose",C),T(b));let xt=b.source,ot=d.get(xt);ot===void 0&&(ot={},d.set(xt,ot));let ft=it(b);if(ft!==L.__cacheKey){ot[ft]===void 0&&(ot[ft]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,J=!0),ot[ft].usedTimes++;let St=ot[L.__cacheKey];St!==void 0&&(ot[L.__cacheKey].usedTimes--,St.usedTimes===0&&D(b)),L.__cacheKey=ft,L.__webglTexture=ot[ft].texture}return J}function ht(L,b,J){return Math.floor(Math.floor(L/J)/b)}function Et(L,b,J,xt){let ft=L.updateRanges;if(ft.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,b.width,b.height,J,xt,b.data);else{ft.sort((k,ct)=>k.start-ct.start);let St=0;for(let k=1;k<ft.length;k++){let ct=ft[St],st=ft[k],At=ct.start+ct.count,vt=ht(st.start,b.width,4),wt=ht(ct.start,b.width,4);st.start<=At+1&&vt===wt&&ht(st.start+st.count-1,b.width,4)===vt?ct.count=Math.max(ct.count,st.start+st.count-ct.start):(++St,ft[St]=st)}ft.length=St+1;let rt=e.getParameter(i.UNPACK_ROW_LENGTH),at=e.getParameter(i.UNPACK_SKIP_PIXELS),bt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,b.width);for(let k=0,ct=ft.length;k<ct;k++){let st=ft[k],At=Math.floor(st.start/4),vt=Math.ceil(st.count/4),wt=At%b.width,$t=Math.floor(At/b.width),K=vt,mt=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,wt),e.pixelStorei(i.UNPACK_SKIP_ROWS,$t),e.texSubImage2D(i.TEXTURE_2D,0,wt,$t,K,mt,J,xt,b.data)}L.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,rt),e.pixelStorei(i.UNPACK_SKIP_PIXELS,at),e.pixelStorei(i.UNPACK_SKIP_ROWS,bt)}}function Tt(L,b,J){let xt=i.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(xt=i.TEXTURE_2D_ARRAY),b.isData3DTexture&&(xt=i.TEXTURE_3D);let ot=Se(L,b),ft=b.source;e.bindTexture(xt,L.__webglTexture,i.TEXTURE0+J);let St=n.get(ft);if(ft.version!==St.__version||ot===!0){if(e.activeTexture(i.TEXTURE0+J),(typeof ImageBitmap<"u"&&b.image instanceof ImageBitmap)===!1){let mt=Ie.getPrimaries(Ie.workingColorSpace),Bt=b.colorSpace===ns?null:Ie.getPrimaries(b.colorSpace),ne=b.colorSpace===ns||mt===Bt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ne)}e.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment);let at=x(b.image,!1,s.maxTextureSize);at=Jt(b,at);let bt=r.convert(b.format,b.colorSpace),k=r.convert(b.type),ct=R(b.internalFormat,bt,k,b.normalized,b.colorSpace,b.isVideoTexture);_e(xt,b);let st,At=b.mipmaps,vt=b.isVideoTexture!==!0,wt=St.__version===void 0||ot===!0,$t=ft.dataReady,K=y(b,at);if(b.isDepthTexture)ct=p(b.format===es,b.type),wt&&(vt?e.texStorage2D(i.TEXTURE_2D,1,ct,at.width,at.height):e.texImage2D(i.TEXTURE_2D,0,ct,at.width,at.height,0,bt,k,null));else if(b.isDataTexture)if(At.length>0){vt&&wt&&e.texStorage2D(i.TEXTURE_2D,K,ct,At[0].width,At[0].height);for(let mt=0,Bt=At.length;mt<Bt;mt++)st=At[mt],vt?$t&&e.texSubImage2D(i.TEXTURE_2D,mt,0,0,st.width,st.height,bt,k,st.data):e.texImage2D(i.TEXTURE_2D,mt,ct,st.width,st.height,0,bt,k,st.data);b.generateMipmaps=!1}else vt?(wt&&e.texStorage2D(i.TEXTURE_2D,K,ct,at.width,at.height),$t&&Et(b,at,bt,k)):e.texImage2D(i.TEXTURE_2D,0,ct,at.width,at.height,0,bt,k,at.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){vt&&wt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,K,ct,At[0].width,At[0].height,at.depth);for(let mt=0,Bt=At.length;mt<Bt;mt++)if(st=At[mt],b.format!==Ri)if(bt!==null)if(vt){if($t)if(b.layerUpdates.size>0){let ne=Iu(st.width,st.height,b.format,b.type);for(let j of b.layerUpdates){let we=st.data.subarray(j*ne/st.data.BYTES_PER_ELEMENT,(j+1)*ne/st.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,mt,0,0,j,st.width,st.height,1,bt,we)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,mt,0,0,0,st.width,st.height,at.depth,bt,st.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,mt,ct,st.width,st.height,at.depth,0,st.data,0,0);else se("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else vt?$t&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,mt,0,0,0,st.width,st.height,at.depth,bt,k,st.data):e.texImage3D(i.TEXTURE_2D_ARRAY,mt,ct,st.width,st.height,at.depth,0,bt,k,st.data);b.layerUpdates.size>0&&b.clearLayerUpdates()}else{vt&&wt&&e.texStorage2D(i.TEXTURE_2D,K,ct,At[0].width,At[0].height);for(let mt=0,Bt=At.length;mt<Bt;mt++)st=At[mt],b.format!==Ri?bt!==null?vt?$t&&e.compressedTexSubImage2D(i.TEXTURE_2D,mt,0,0,st.width,st.height,bt,st.data):e.compressedTexImage2D(i.TEXTURE_2D,mt,ct,st.width,st.height,0,st.data):se("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):vt?$t&&e.texSubImage2D(i.TEXTURE_2D,mt,0,0,st.width,st.height,bt,k,st.data):e.texImage2D(i.TEXTURE_2D,mt,ct,st.width,st.height,0,bt,k,st.data)}else if(b.isDataArrayTexture)if(vt){if(wt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,K,ct,at.width,at.height,at.depth),$t)if(b.layerUpdates.size>0){let mt=Iu(at.width,at.height,b.format,b.type);for(let Bt of b.layerUpdates){let ne=at.data.subarray(Bt*mt/at.data.BYTES_PER_ELEMENT,(Bt+1)*mt/at.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Bt,at.width,at.height,1,bt,k,ne)}b.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,at.width,at.height,at.depth,bt,k,at.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,ct,at.width,at.height,at.depth,0,bt,k,at.data);else if(b.isData3DTexture)vt?(wt&&e.texStorage3D(i.TEXTURE_3D,K,ct,at.width,at.height,at.depth),$t&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,at.width,at.height,at.depth,bt,k,at.data)):e.texImage3D(i.TEXTURE_3D,0,ct,at.width,at.height,at.depth,0,bt,k,at.data);else if(b.isFramebufferTexture){if(wt)if(vt)e.texStorage2D(i.TEXTURE_2D,K,ct,at.width,at.height);else{let mt=at.width,Bt=at.height;for(let ne=0;ne<K;ne++)e.texImage2D(i.TEXTURE_2D,ne,ct,mt,Bt,0,bt,k,null),mt>>=1,Bt>>=1}}else if(b.isHTMLTexture){if("texElementImage2D"in i){let mt=i.canvas;if(mt.hasAttribute("layoutsubtree")||mt.setAttribute("layoutsubtree","true"),at.parentNode!==mt){mt.appendChild(at),u.add(b),mt.onpaint=Bt=>{let ne=Bt.changedElements;for(let j of u)ne.includes(j.image)&&(j.needsUpdate=!0)},mt.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,at);else{let ne=i.RGBA,j=i.RGBA,we=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,ne,j,we,at)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(At.length>0){if(vt&&wt){let mt=te(At[0]);e.texStorage2D(i.TEXTURE_2D,K,ct,mt.width,mt.height)}for(let mt=0,Bt=At.length;mt<Bt;mt++)st=At[mt],vt?$t&&e.texSubImage2D(i.TEXTURE_2D,mt,0,0,bt,k,st):e.texImage2D(i.TEXTURE_2D,mt,ct,bt,k,st);b.generateMipmaps=!1}else if(vt){if(wt){let mt=te(at);e.texStorage2D(i.TEXTURE_2D,K,ct,mt.width,mt.height)}$t&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,bt,k,at)}else e.texImage2D(i.TEXTURE_2D,0,ct,bt,k,at);E(b)&&b.mipmapsAutoUpdate===!0&&S(xt),St.__version=ft.version,b.onUpdate&&b.onUpdate(b)}L.__version=b.version}function Ut(L,b,J){if(b.image.length!==6)return;let xt=Se(L,b),ot=b.source;e.bindTexture(i.TEXTURE_CUBE_MAP,L.__webglTexture,i.TEXTURE0+J);let ft=n.get(ot);if(ot.version!==ft.__version||xt===!0){e.activeTexture(i.TEXTURE0+J);let St=Ie.getPrimaries(Ie.workingColorSpace),rt=b.colorSpace===ns?null:Ie.getPrimaries(b.colorSpace),at=b.colorSpace===ns||St===rt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,at);let bt=b.isCompressedTexture||b.image[0].isCompressedTexture,k=b.image[0]&&b.image[0].isDataTexture,ct=[];for(let j=0;j<6;j++)!bt&&!k?ct[j]=x(b.image[j],!0,s.maxCubemapSize):ct[j]=k?b.image[j].image:b.image[j],ct[j]=Jt(b,ct[j]);let st=ct[0],At=r.convert(b.format,b.colorSpace),vt=r.convert(b.type),wt=R(b.internalFormat,At,vt,b.normalized,b.colorSpace),$t=b.isVideoTexture!==!0,K=ft.__version===void 0||xt===!0,mt=ot.dataReady,Bt=y(b,st);_e(i.TEXTURE_CUBE_MAP,b);let ne;if(b.isDepthTexture){if(wt=p(b.format===es,b.type),K)if($t)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,wt,st.width,st.height);else for(let j=0;j<6;j++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,wt,st.width,st.height,0,At,vt,null)}else if(bt){$t&&K&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Bt,wt,st.width,st.height);for(let j=0;j<6;j++){ne=ct[j].mipmaps;for(let we=0;we<ne.length;we++){let me=ne[we];b.format!==Ri?At!==null?$t?mt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,we,0,0,me.width,me.height,At,me.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,we,wt,me.width,me.height,0,me.data):se("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):$t?mt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,we,0,0,me.width,me.height,At,vt,me.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,we,wt,me.width,me.height,0,At,vt,me.data)}}}else{if(ne=b.mipmaps,$t&&K){ne.length>0&&Bt++;let j=te(ct[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Bt,wt,j.width,j.height)}for(let j=0;j<6;j++)if(k){$t?mt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,0,0,ct[j].width,ct[j].height,At,vt,ct[j].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,wt,ct[j].width,ct[j].height,0,At,vt,ct[j].data);for(let we=0;we<ne.length;we++){let Ae=ne[we].image[j].image;$t?mt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,we+1,0,0,Ae.width,Ae.height,At,vt,Ae.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,we+1,wt,Ae.width,Ae.height,0,At,vt,Ae.data)}}else{$t?mt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,0,0,At,vt,ct[j]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,wt,At,vt,ct[j]);for(let we=0;we<ne.length;we++){let me=ne[we];$t?mt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,we+1,0,0,At,vt,me.image[j]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,we+1,wt,At,vt,me.image[j])}}}E(b)&&b.mipmapsAutoUpdate===!0&&S(i.TEXTURE_CUBE_MAP),ft.__version=ot.version,b.onUpdate&&b.onUpdate(b)}L.__version=b.version}function Ct(L,b,J,xt,ot,ft){let St=r.convert(J.format,J.colorSpace),rt=r.convert(J.type),at=R(J.internalFormat,St,rt,J.normalized,J.colorSpace),bt=n.get(b),k=n.get(J);if(k.__renderTarget=b,!bt.__hasExternalTextures){let ct=Math.max(1,b.width>>ft),st=Math.max(1,b.height>>ft);ot===i.TEXTURE_3D||ot===i.TEXTURE_2D_ARRAY?e.texImage3D(ot,ft,at,ct,st,b.depth,0,St,rt,null):e.texImage2D(ot,ft,at,ct,st,0,St,rt,null)}e.bindFramebuffer(i.FRAMEBUFFER,L),Mt(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,xt,ot,k.__webglTexture,0,Pe(b)):(ot===i.TEXTURE_2D||ot>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ot<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,xt,ot,k.__webglTexture,ft),e.bindFramebuffer(i.FRAMEBUFFER,null)}function le(L,b,J){if(i.bindRenderbuffer(i.RENDERBUFFER,L),b.depthBuffer){let xt=b.depthTexture,ot=xt&&xt.isDepthTexture?xt.type:null,ft=p(b.stencilBuffer,ot),St=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Mt(b)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Pe(b),ft,b.width,b.height):J?i.renderbufferStorageMultisample(i.RENDERBUFFER,Pe(b),ft,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,ft,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,St,i.RENDERBUFFER,L)}else{let xt=b.textures;for(let ot=0;ot<xt.length;ot++){let ft=xt[ot],St=r.convert(ft.format,ft.colorSpace),rt=r.convert(ft.type),at=R(ft.internalFormat,St,rt,ft.normalized,ft.colorSpace);Mt(b)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Pe(b),at,b.width,b.height):J?i.renderbufferStorageMultisample(i.RENDERBUFFER,Pe(b),at,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,at,b.width,b.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function kt(L,b,J){let xt=b.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,L),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ot=n.get(b.depthTexture);ot.__renderTarget=b;let ft=xt?b.depthTexture.image[0]:b.depthTexture.image;(!ot.__webglTexture||ft.width!==b.width||ft.height!==b.height)&&(ft.width=b.width,ft.height=b.height,b.depthTexture.needsUpdate=!0),xt?It(b.depthTexture,0):Rt(b.depthTexture,0);let St=ot.__webglTexture,rt=Pe(b),at=xt?i.TEXTURE_CUBE_MAP_POSITIVE_X+J:i.TEXTURE_2D,bt=b.depthTexture.format===es?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(b.depthTexture.format===Zi)Mt(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,bt,at,St,0,rt):i.framebufferTexture2D(i.FRAMEBUFFER,bt,at,St,0);else if(b.depthTexture.format===es)Mt(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,bt,at,St,0,rt):i.framebufferTexture2D(i.FRAMEBUFFER,bt,at,St,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ie(L){let b=n.get(L),J=L.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==L.depthTexture){let xt=L.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),xt){let ot=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,xt.removeEventListener("dispose",ot)};xt.addEventListener("dispose",ot),b.__depthDisposeCallback=ot}b.__boundDepthTexture=xt}if(L.depthTexture&&!b.__autoAllocateDepthBuffer)if(J)for(let xt=0;xt<6;xt++)kt(b.__webglFramebuffer[xt],L,xt);else L.texture.mipmaps.length>0?kt(b.__webglFramebuffer[0],L,0):kt(b.__webglFramebuffer,L,0);else if(J){b.__webglDepthbuffer=[];for(let xt=0;xt<6;xt++)if(e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[xt]),b.__webglDepthbuffer[xt]===void 0)b.__webglDepthbuffer[xt]=i.createRenderbuffer(),le(b.__webglDepthbuffer[xt],L,!1);else{let ot=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ft=b.__webglDepthbuffer[xt];i.bindRenderbuffer(i.RENDERBUFFER,ft),i.framebufferRenderbuffer(i.FRAMEBUFFER,ot,i.RENDERBUFFER,ft)}}else if(L.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=i.createRenderbuffer(),le(b.__webglDepthbuffer,L,!1);else{let ot=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ft=b.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ft),i.framebufferRenderbuffer(i.FRAMEBUFFER,ot,i.RENDERBUFFER,ft)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function ye(L,b,J){let xt=n.get(L);b!==void 0&&Ct(xt.__webglFramebuffer,L,L.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),J!==void 0&&ie(L)}function Ce(L){let b=L.texture,J=n.get(L),xt=n.get(b);L.addEventListener("dispose",F),T(L);let ot=L.textures,ft=L.isWebGLCubeRenderTarget===!0,St=ot.length>1;if(St||(xt.__webglTexture===void 0&&(xt.__webglTexture=i.createTexture()),xt.__version=b.version,o.memory.textures++),ft){J.__webglFramebuffer=[];for(let rt=0;rt<6;rt++)if(b.mipmaps.length>0){J.__webglFramebuffer[rt]=[];for(let at=0;at<b.mipmaps.length;at++)J.__webglFramebuffer[rt][at]=i.createFramebuffer()}else J.__webglFramebuffer[rt]=i.createFramebuffer()}else{if(b.mipmaps.length>0){J.__webglFramebuffer=[];for(let rt=0;rt<b.mipmaps.length;rt++)J.__webglFramebuffer[rt]=i.createFramebuffer()}else J.__webglFramebuffer=i.createFramebuffer();if(St)for(let rt=0,at=ot.length;rt<at;rt++){let bt=n.get(ot[rt]);bt.__webglTexture===void 0&&(bt.__webglTexture=i.createTexture(),o.memory.textures++)}if(L.samples>0&&Mt(L)===!1){J.__webglMultisampledFramebuffer=i.createFramebuffer(),J.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,J.__webglMultisampledFramebuffer);for(let rt=0;rt<ot.length;rt++){let at=ot[rt];J.__webglColorRenderbuffer[rt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,J.__webglColorRenderbuffer[rt]);let bt=r.convert(at.format,at.colorSpace),k=r.convert(at.type),ct=R(at.internalFormat,bt,k,at.normalized,at.colorSpace,L.isXRRenderTarget===!0),st=Pe(L);i.renderbufferStorageMultisample(i.RENDERBUFFER,st,ct,L.width,L.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+rt,i.RENDERBUFFER,J.__webglColorRenderbuffer[rt])}i.bindRenderbuffer(i.RENDERBUFFER,null),L.depthBuffer&&(J.__webglDepthRenderbuffer=i.createRenderbuffer(),le(J.__webglDepthRenderbuffer,L,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ft){e.bindTexture(i.TEXTURE_CUBE_MAP,xt.__webglTexture),_e(i.TEXTURE_CUBE_MAP,b);for(let rt=0;rt<6;rt++)if(b.mipmaps.length>0)for(let at=0;at<b.mipmaps.length;at++)Ct(J.__webglFramebuffer[rt][at],L,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,at);else Ct(J.__webglFramebuffer[rt],L,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0);E(b)?S(i.TEXTURE_CUBE_MAP):b.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),e.unbindTexture()}else if(St){for(let rt=0,at=ot.length;rt<at;rt++){let bt=ot[rt],k=n.get(bt),ct=i.TEXTURE_2D;(L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(ct=L.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(ct,k.__webglTexture),_e(ct,bt),Ct(J.__webglFramebuffer,L,bt,i.COLOR_ATTACHMENT0+rt,ct,0),E(bt)&&S(ct)}e.unbindTexture()}else{let rt=i.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(rt=L.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(rt,xt.__webglTexture),_e(rt,b),b.mipmaps.length>0)for(let at=0;at<b.mipmaps.length;at++)Ct(J.__webglFramebuffer[at],L,b,i.COLOR_ATTACHMENT0,rt,at);else Ct(J.__webglFramebuffer,L,b,i.COLOR_ATTACHMENT0,rt,0);E(b)?S(rt):b.mipmaps.length>0&&i.texParameteri(rt,i.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),e.unbindTexture()}L.depthBuffer&&ie(L)}function W(L){let b=L.textures;for(let J=0,xt=b.length;J<xt;J++){let ot=b[J];if(E(ot)&&ot.mipmapsAutoUpdate===!0){let ft=P(L),St=n.get(ot).__webglTexture;e.bindTexture(ft,St),S(ft),e.unbindTexture()}}}let pe=[];function he(L){if(L.samples>0){if(Mt(L)===!1){let b=L.textures,J=L.width,xt=L.height,ot=i.COLOR_BUFFER_BIT,ft=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,St=n.get(L),rt=b.length>1;if(rt)for(let bt=0;bt<b.length;bt++)e.bindFramebuffer(i.FRAMEBUFFER,St.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+bt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,St.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+bt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,St.__webglMultisampledFramebuffer),L.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,St.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,St.__webglFramebuffer);for(let bt=0;bt<b.length;bt++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(ot|=i.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(ot|=i.STENCIL_BUFFER_BIT)),rt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,St.__webglColorRenderbuffer[bt]);let k=n.get(b[bt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,k,0)}i.blitFramebuffer(0,0,J,xt,0,0,J,xt,ot,i.NEAREST),l===!0&&(pe.length=0,pe.push(i.COLOR_ATTACHMENT0+bt),L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&pe.push(ft),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,pe))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),rt)for(let bt=0;bt<b.length;bt++){e.bindFramebuffer(i.FRAMEBUFFER,St.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+bt,i.RENDERBUFFER,St.__webglColorRenderbuffer[bt]);let k=n.get(b[bt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,St.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+bt,i.TEXTURE_2D,k,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,St.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&l){let b=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[b])}}}function Pe(L){return Math.min(s.maxSamples,L.samples)}function Mt(L){let b=n.get(L);return L.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function We(L){let b=o.render.frame;f.get(L)!==b&&(f.set(L,b),L.update())}function Jt(L,b){let J=L.colorSpace,xt=L.format,ot=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||J!==No&&J!==ns&&(Ie.getTransfer(J)===ze?(xt!==Ri||ot!==Kn)&&se("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):re("WebGLTextures: Unsupported texture color space:",J)),b}function te(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(c.width=L.naturalWidth||L.width,c.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(c.width=L.displayWidth,c.height=L.displayHeight):(c.width=L.width,c.height=L.height),c}this.allocateTextureUnit=Ot,this.resetTextureUnits=nt,this.getTextureUnits=ut,this.setTextureUnits=Lt,this.setTexture2D=Rt,this.setTexture2DArray=Pt,this.setTexture3D=Xt,this.setTextureCube=It,this.rebindTextures=ye,this.setupRenderTarget=Ce,this.updateRenderTargetMipmap=W,this.updateMultisampleRenderTarget=he,this.setupDepthRenderbuffer=ie,this.setupFrameBufferTexture=Ct,this.useMultisampledRTT=Mt,this.dispose=B}function jy(i,t){function e(n,s=ns){let r,o=Ie.getTransfer(s);if(n===Kn)return i.UNSIGNED_BYTE;if(n===nc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===ic)return i.UNSIGNED_SHORT_5_5_5_1;if(n===_u)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===xu)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===mu)return i.BYTE;if(n===gu)return i.SHORT;if(n===qr)return i.UNSIGNED_SHORT;if(n===ec)return i.INT;if(n===Ti)return i.UNSIGNED_INT;if(n===xi)return i.FLOAT;if(n===Ai)return i.HALF_FLOAT;if(n===vu)return i.ALPHA;if(n===yu)return i.RGB;if(n===Ri)return i.RGBA;if(n===Zi)return i.DEPTH_COMPONENT;if(n===es)return i.DEPTH_STENCIL;if(n===sc)return i.RED;if(n===rc)return i.RED_INTEGER;if(n===Ts)return i.RG;if(n===oc)return i.RG_INTEGER;if(n===ac)return i.RGBA_INTEGER;if(n===ma||n===ga||n===_a||n===xa)if(o===ze)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ma)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ga)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===_a)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===xa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ma)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ga)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===_a)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===xa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===lc||n===cc||n===hc||n===uc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===lc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===cc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===hc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===uc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===fc||n===dc||n===pc||n===mc||n===gc||n===va||n===_c)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===fc||n===dc)return o===ze?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===pc)return o===ze?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===mc)return r.COMPRESSED_R11_EAC;if(n===gc)return r.COMPRESSED_SIGNED_R11_EAC;if(n===va)return r.COMPRESSED_RG11_EAC;if(n===_c)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===xc||n===vc||n===yc||n===Mc||n===Sc||n===bc||n===wc||n===Ec||n===Tc||n===Ac||n===Rc||n===Cc||n===Pc||n===Ic)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===xc)return o===ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===vc)return o===ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===yc)return o===ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Mc)return o===ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Sc)return o===ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===bc)return o===ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===wc)return o===ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ec)return o===ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Tc)return o===ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ac)return o===ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Rc)return o===ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Cc)return o===ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Pc)return o===ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ic)return o===ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Lc||n===Nc||n===Dc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Lc)return o===ze?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Nc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Dc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Uc||n===Fc||n===ya||n===Oc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Uc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Fc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ya)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Oc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===nr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var t1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,e1=`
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

}`,qu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Xo(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Oi({vertexShader:t1,fragmentShader:e1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ne(new _i(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Xu=class extends Ui{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,f=null,u=null,h=null,d=null,g=null,v=typeof XRWebGLBinding<"u",m=new qu,_={},x=e.getContextAttributes(),E=null,S=null,P=[],R=[],p=new yt,y=null,T=null,w=new Sn;w.viewport=new Ke;let C=new Sn;C.viewport=new Ke;let F=[w,C],q=new Kl,I=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(it){let Rt=P[it];return Rt===void 0&&(Rt=new Or,P[it]=Rt),Rt.getTargetRaySpace()},this.getControllerGrip=function(it){let Rt=P[it];return Rt===void 0&&(Rt=new Or,P[it]=Rt),Rt.getGripSpace()},this.getHand=function(it){let Rt=P[it];return Rt===void 0&&(Rt=new Or,P[it]=Rt),Rt.getHandSpace()};function z(it){let Rt=R.indexOf(it.inputSource);if(Rt===-1)return;let Pt=P[Rt];Pt!==void 0&&(Pt.update(it.inputSource,it.frame,c||o),Pt.dispatchEvent({type:it.type,data:it.inputSource}))}function D(){s.removeEventListener("select",z),s.removeEventListener("selectstart",z),s.removeEventListener("selectend",z),s.removeEventListener("squeeze",z),s.removeEventListener("squeezestart",z),s.removeEventListener("squeezeend",z),s.removeEventListener("end",D),s.removeEventListener("inputsourceschange",Q);for(let it=0;it<P.length;it++){let Rt=R[it];Rt!==null&&(R[it]=null,P[it].disconnect(Rt))}I=null,B=null,m.reset();for(let it in _)delete _[it];if(t.setRenderTarget(E),d=null,h=null,u=null,s=null,S=null,Ot.stop(),n.isPresenting=!1,t.setPixelRatio(y),t.setSize(p.width,p.height,!1),T!==null){let it=T.camera;it.fov=T.fov,it.zoom=T.zoom,it.updateProjectionMatrix(),T=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(it){r=it,n.isPresenting===!0&&se("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(it){a=it,n.isPresenting===!0&&se("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(it){c=it},this.getBaseLayer=function(){return h!==null?h:d},this.getBinding=function(){return u===null&&v&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(it){if(s=it,s!==null){if(E=t.getRenderTarget(),s.addEventListener("select",z),s.addEventListener("selectstart",z),s.addEventListener("selectend",z),s.addEventListener("squeeze",z),s.addEventListener("squeezestart",z),s.addEventListener("squeezeend",z),s.addEventListener("end",D),s.addEventListener("inputsourceschange",Q),x.xrCompatible!==!0&&await e.makeXRCompatible(),y=t.getPixelRatio(),t.getSize(p),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let Pt=null,Xt=null,It=null;x.depth&&(It=x.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Pt=x.stencil?es:Zi,Xt=x.stencil?nr:Ti);let Yt={colorFormat:e.RGBA8,depthFormat:It,scaleFactor:r};u=this.getBinding(),h=u.createProjectionLayer(Yt),s.updateRenderState({layers:[h]}),t.setPixelRatio(1),t.setSize(h.textureWidth,h.textureHeight,!1),S=new si(h.textureWidth,h.textureHeight,{format:Ri,type:Kn,depthTexture:new ji(h.textureWidth,h.textureHeight,Xt,void 0,void 0,void 0,void 0,void 0,void 0,Pt),stencilBuffer:x.stencil,colorSpace:t.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{let Pt={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,Pt),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),S=new si(d.framebufferWidth,d.framebufferHeight,{format:Ri,type:Kn,colorSpace:t.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Ot.setContext(s),Ot.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function Q(it){for(let Rt=0;Rt<it.removed.length;Rt++){let Pt=it.removed[Rt],Xt=R.indexOf(Pt);Xt>=0&&(R[Xt]=null,P[Xt].disconnect(Pt))}for(let Rt=0;Rt<it.added.length;Rt++){let Pt=it.added[Rt],Xt=R.indexOf(Pt);if(Xt===-1){for(let Yt=0;Yt<P.length;Yt++)if(Yt>=R.length){R.push(Pt),Xt=Yt;break}else if(R[Yt]===null){R[Yt]=Pt,Xt=Yt;break}if(Xt===-1)break}let It=P[Xt];It&&It.connect(Pt)}}function Z(it,Rt){Rt===null?it.matrixWorld.copy(it.matrix):it.matrixWorld.multiplyMatrices(Rt.matrixWorld,it.matrix),it.matrixWorldInverse.copy(it.matrixWorld).invert()}this.updateCamera=function(it){if(s===null)return;let Rt=it.near,Pt=it.far;m.texture!==null&&(m.depthNear>0&&(Rt=m.depthNear),m.depthFar>0&&(Pt=m.depthFar)),q.near=C.near=w.near=Rt,q.far=C.far=w.far=Pt,(I!==q.near||B!==q.far)&&(s.updateRenderState({depthNear:q.near,depthFar:q.far}),I=q.near,B=q.far),q.layers.mask=it.layers.mask|6,w.layers.mask=q.layers.mask&-5,C.layers.mask=q.layers.mask&-3;let Xt=it.parent,It=q.cameras;Z(q,Xt);for(let Yt=0;Yt<It.length;Yt++)Z(It[Yt],Xt);q.projectionMatrix.copy(w.projectionMatrix),q.projectionMatrixInverse.copy(w.projectionMatrixInverse),T===null&&it.isPerspectiveCamera&&(T={camera:it,fov:it.fov,zoom:it.zoom}),nt(it,q,Xt)};function nt(it,Rt,Pt){Pt===null?it.matrix.copy(Rt.matrixWorld):(it.matrix.copy(Pt.matrixWorld),it.matrix.invert(),it.matrix.multiply(Rt.matrixWorld)),it.matrix.decompose(it.position,it.quaternion,it.scale),it.updateMatrixWorld(!0),it.projectionMatrix.copy(Rt.projectionMatrix),it.projectionMatrixInverse.copy(Rt.projectionMatrixInverse),it.isPerspectiveCamera&&(it.fov=El*2*Math.atan(1/it.projectionMatrix.elements[5]),it.zoom=1)}this.getCamera=function(){return q},this.getFoveation=function(){if(!(h===null&&d===null))return l},this.setFoveation=function(it){l=it,h!==null&&(h.fixedFoveation=it),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=it)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(q)},this.getCameraTexture=function(it){return _[it]};let ut=null;function Lt(it,Rt){if(f=Rt.getViewerPose(c||o),g=Rt,f!==null){let Pt=f.views;d!==null&&(t.setRenderTargetFramebuffer(S,d.framebuffer),t.setRenderTarget(S));let Xt=!1;Pt.length!==q.cameras.length&&(q.cameras.length=0,Xt=!0);for(let Dt=0;Dt<Pt.length;Dt++){let _e=Pt[Dt],Se=null;if(d!==null)Se=d.getViewport(_e);else{let Et=u.getViewSubImage(h,_e);Se=Et.viewport,Dt===0&&(t.setRenderTargetTextures(S,Et.colorTexture,Et.depthStencilTexture),t.setRenderTarget(S))}let ht=F[Dt];ht===void 0&&(ht=new Sn,ht.layers.enable(Dt),ht.viewport=new Ke,F[Dt]=ht),ht.matrix.fromArray(_e.transform.matrix),ht.matrix.decompose(ht.position,ht.quaternion,ht.scale),ht.projectionMatrix.fromArray(_e.projectionMatrix),ht.projectionMatrixInverse.copy(ht.projectionMatrix).invert(),ht.viewport.set(Se.x,Se.y,Se.width,Se.height),Dt===0&&(q.matrix.copy(ht.matrix),q.matrix.decompose(q.position,q.quaternion,q.scale)),Xt===!0&&q.cameras.push(ht)}let It=s.enabledFeatures;if(It&&It.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){u=n.getBinding();let Dt=u.getDepthInformation(Pt[0]);Dt&&Dt.isValid&&Dt.texture&&m.init(Dt,s.renderState)}if(It&&It.includes("camera-access")&&v){t.state.unbindTexture(),u=n.getBinding();for(let Dt=0;Dt<Pt.length;Dt++){let _e=Pt[Dt].camera;if(_e){let Se=_[_e];Se||(Se=new Xo,_[_e]=Se);let ht=u.getCameraImage(_e);Se.sourceTexture=ht}}}}for(let Pt=0;Pt<P.length;Pt++){let Xt=R[Pt],It=P[Pt];Xt!==null&&It!==void 0&&It.update(Xt,Rt,c||o)}ut&&ut(it,Rt),Rt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Rt}),g=null}let Ot=new Lp;Ot.setAnimationLoop(Lt),this.setAnimationLoop=function(it){ut=it},this.dispose=function(){}}},n1=new Ue,Gp=new ue;Gp.set(-1,0,0,0,1,0,0,0,1);function i1(i,t){function e(m,_){m.matrixAutoUpdate===!0&&m.updateMatrix(),_.value.copy(m.matrix)}function n(m,_){_.color.getRGB(m.fogColor.value,Ru(i)),_.isFog?(m.fogNear.value=_.near,m.fogFar.value=_.far):_.isFogExp2&&(m.fogDensity.value=_.density)}function s(m,_,x,E,S){_.isNodeMaterial?_.uniformsNeedUpdate=!1:_.isMeshBasicMaterial?r(m,_):_.isMeshLambertMaterial?(r(m,_),_.envMap&&(m.envMapIntensity.value=_.envMapIntensity)):_.isMeshToonMaterial?(r(m,_),u(m,_)):_.isMeshPhongMaterial?(r(m,_),f(m,_),_.envMap&&(m.envMapIntensity.value=_.envMapIntensity)):_.isMeshStandardMaterial?(r(m,_),h(m,_),_.isMeshPhysicalMaterial&&d(m,_,S)):_.isMeshMatcapMaterial?(r(m,_),g(m,_)):_.isMeshDepthMaterial?r(m,_):_.isMeshDistanceMaterial?(r(m,_),v(m,_)):_.isMeshNormalMaterial?r(m,_):_.isLineBasicMaterial?(o(m,_),_.isLineDashedMaterial&&a(m,_)):_.isPointsMaterial?l(m,_,x,E):_.isSpriteMaterial?c(m,_):_.isShadowMaterial?(m.color.value.copy(_.color),m.opacity.value=_.opacity):_.isShaderMaterial&&(_.uniformsNeedUpdate=!1)}function r(m,_){m.opacity.value=_.opacity,_.color&&m.diffuse.value.copy(_.color),_.emissive&&m.emissive.value.copy(_.emissive).multiplyScalar(_.emissiveIntensity),_.map&&(m.map.value=_.map,e(_.map,m.mapTransform)),_.alphaMap&&(m.alphaMap.value=_.alphaMap,e(_.alphaMap,m.alphaMapTransform)),_.bumpMap&&(m.bumpMap.value=_.bumpMap,e(_.bumpMap,m.bumpMapTransform),m.bumpScale.value=_.bumpScale,_.side===wn&&(m.bumpScale.value*=-1)),_.normalMap&&(m.normalMap.value=_.normalMap,e(_.normalMap,m.normalMapTransform),m.normalScale.value.copy(_.normalScale),_.side===wn&&m.normalScale.value.negate()),_.displacementMap&&(m.displacementMap.value=_.displacementMap,e(_.displacementMap,m.displacementMapTransform),m.displacementScale.value=_.displacementScale,m.displacementBias.value=_.displacementBias),_.emissiveMap&&(m.emissiveMap.value=_.emissiveMap,e(_.emissiveMap,m.emissiveMapTransform)),_.specularMap&&(m.specularMap.value=_.specularMap,e(_.specularMap,m.specularMapTransform)),_.alphaTest>0&&(m.alphaTest.value=_.alphaTest);let x=t.get(_),E=x.envMap,S=x.envMapRotation;E&&(m.envMap.value=E,m.envMapRotation.value.setFromMatrix4(n1.makeRotationFromEuler(S)).transpose(),E.isCubeTexture&&E.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Gp),m.reflectivity.value=_.reflectivity,m.ior.value=_.ior,m.refractionRatio.value=_.refractionRatio),_.lightMap&&(m.lightMap.value=_.lightMap,m.lightMapIntensity.value=_.lightMapIntensity,e(_.lightMap,m.lightMapTransform)),_.aoMap&&(m.aoMap.value=_.aoMap,m.aoMapIntensity.value=_.aoMapIntensity,e(_.aoMap,m.aoMapTransform))}function o(m,_){m.diffuse.value.copy(_.color),m.opacity.value=_.opacity,_.map&&(m.map.value=_.map,e(_.map,m.mapTransform))}function a(m,_){m.dashSize.value=_.dashSize,m.totalSize.value=_.dashSize+_.gapSize,m.scale.value=_.scale}function l(m,_,x,E){m.diffuse.value.copy(_.color),m.opacity.value=_.opacity,m.size.value=_.size*x,m.scale.value=E*.5,_.map&&(m.map.value=_.map,e(_.map,m.uvTransform)),_.alphaMap&&(m.alphaMap.value=_.alphaMap,e(_.alphaMap,m.alphaMapTransform)),_.alphaTest>0&&(m.alphaTest.value=_.alphaTest)}function c(m,_){m.diffuse.value.copy(_.color),m.opacity.value=_.opacity,m.rotation.value=_.rotation,_.map&&(m.map.value=_.map,e(_.map,m.mapTransform)),_.alphaMap&&(m.alphaMap.value=_.alphaMap,e(_.alphaMap,m.alphaMapTransform)),_.alphaTest>0&&(m.alphaTest.value=_.alphaTest)}function f(m,_){m.specular.value.copy(_.specular),m.shininess.value=Math.max(_.shininess,1e-4)}function u(m,_){_.gradientMap&&(m.gradientMap.value=_.gradientMap)}function h(m,_){m.metalness.value=_.metalness,_.metalnessMap&&(m.metalnessMap.value=_.metalnessMap,e(_.metalnessMap,m.metalnessMapTransform)),m.roughness.value=_.roughness,_.roughnessMap&&(m.roughnessMap.value=_.roughnessMap,e(_.roughnessMap,m.roughnessMapTransform)),_.envMap&&(m.envMapIntensity.value=_.envMapIntensity)}function d(m,_,x){m.ior.value=_.ior,_.diffuseRoughness>0&&(m.diffuseRoughness.value=_.diffuseRoughness,_.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=_.diffuseRoughnessMap,e(_.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),_.sheen>0&&(m.sheenColor.value.copy(_.sheenColor).multiplyScalar(_.sheen),m.sheenRoughness.value=_.sheenRoughness,_.sheenColorMap&&(m.sheenColorMap.value=_.sheenColorMap,e(_.sheenColorMap,m.sheenColorMapTransform)),_.sheenRoughnessMap&&(m.sheenRoughnessMap.value=_.sheenRoughnessMap,e(_.sheenRoughnessMap,m.sheenRoughnessMapTransform))),_.clearcoat>0&&(m.clearcoat.value=_.clearcoat,m.clearcoatRoughness.value=_.clearcoatRoughness,_.clearcoatMap&&(m.clearcoatMap.value=_.clearcoatMap,e(_.clearcoatMap,m.clearcoatMapTransform)),_.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=_.clearcoatRoughnessMap,e(_.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),_.clearcoatNormalMap&&(m.clearcoatNormalMap.value=_.clearcoatNormalMap,e(_.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(_.clearcoatNormalScale),_.side===wn&&m.clearcoatNormalScale.value.negate())),_.dispersion>0&&(m.dispersion.value=_.dispersion),_.retroreflectivity>0&&(m.retroreflectivity.value=_.retroreflectivity),_.iridescence>0&&(m.iridescence.value=_.iridescence,m.iridescenceIOR.value=_.iridescenceIOR,m.iridescenceThicknessMinimum.value=_.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=_.iridescenceThicknessMaximum,_.iridescenceMap&&(m.iridescenceMap.value=_.iridescenceMap,e(_.iridescenceMap,m.iridescenceMapTransform)),_.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=_.iridescenceThicknessMap,e(_.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),_.transmission>0&&(m.transmission.value=_.transmission,m.transmissionSamplerMap.value=x.texture,m.transmissionSamplerSize.value.set(x.width,x.height),_.transmissionMap&&(m.transmissionMap.value=_.transmissionMap,e(_.transmissionMap,m.transmissionMapTransform)),m.thickness.value=_.thickness,_.thicknessMap&&(m.thicknessMap.value=_.thicknessMap,e(_.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=_.attenuationDistance,m.attenuationColor.value.copy(_.attenuationColor)),_.anisotropy>0&&(m.anisotropyVector.value.set(_.anisotropy*Math.cos(_.anisotropyRotation),_.anisotropy*Math.sin(_.anisotropyRotation)),_.anisotropyMap&&(m.anisotropyMap.value=_.anisotropyMap,e(_.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=_.specularIntensity,m.specularColor.value.copy(_.specularColor),_.specularColorMap&&(m.specularColorMap.value=_.specularColorMap,e(_.specularColorMap,m.specularColorMapTransform)),_.specularIntensityMap&&(m.specularIntensityMap.value=_.specularIntensityMap,e(_.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,_){_.matcap&&(m.matcap.value=_.matcap)}function v(m,_){let x=t.get(_).light;m.referencePosition.value.setFromMatrixPosition(x.matrixWorld),m.nearDistance.value=x.shadow.camera.near,m.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function s1(i,t,e,n){let s={},r={};function o(x,E){let S=E.program;n.uniformBlockBinding(x,S,s[x.id])}function a(x,E){let S=s[x.id];S===void 0&&(g(x),S=l(x),s[x.id]=S,x.addEventListener("dispose",m));let P=E.program;n.updateUBOMapping(x,P);let R=t.render.frame;r[x.id]!==R&&(c(x),r[x.id]=R)}function l(x){let E=i.createBuffer(),S=x.__size,P=x.usage;return i.bindBuffer(i.UNIFORM_BUFFER,E),i.bufferData(i.UNIFORM_BUFFER,S,P),i.bindBuffer(i.UNIFORM_BUFFER,null),E}function c(x){let E=s[x.id],S=x.uniforms,P=x.__cache;i.bindBuffer(i.UNIFORM_BUFFER,E);for(let R=0,p=S.length;R<p;R++){let y=S[R];if(Array.isArray(y))for(let T=0,w=y.length;T<w;T++)f(y[T],R,T,P);else f(y,R,0,P)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(x,E,S,P){if(h(x,E,S,P)===!0){let R=x.__offset,p=x.value;if(Array.isArray(p)){let y=0;for(let T=0;T<p.length;T++){let w=p[T],C=v(w,!0);u(w,x.__data,y),y+=C.storage/Float32Array.BYTES_PER_ELEMENT}}else u(p,x.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,R,x.__data)}}function u(x,E,S){typeof x=="number"||typeof x=="boolean"?E[S]=x:x.isMatrix3?(E[S]=x.elements[0],E[S+1]=x.elements[1],E[S+2]=x.elements[2],E[S+3]=0,E[S+4]=x.elements[3],E[S+5]=x.elements[4],E[S+6]=x.elements[5],E[S+7]=0,E[S+8]=x.elements[6],E[S+9]=x.elements[7],E[S+10]=x.elements[8],E[S+11]=0):ArrayBuffer.isView(x)?E.set(x.subarray(0,E.length-S),S):x.toArray(E,S)}function h(x,E,S,P){let R=x.value,p=E+"_"+S;if(Array.isArray(R)){P[p]===void 0&&(P[p]=[]);let y=P[p],T=!1;for(let w=0;w<R.length;w++)d(R[w],y,w)===!0&&(T=!0);return T}return d(R,P,p)}function d(x,E,S){if(E[S]===void 0)return typeof x=="number"||typeof x=="boolean"?E[S]=x:ArrayBuffer.isView(x)?E[S]=x.slice():E[S]=x.clone(),!0;{let P=E[S];if(typeof x=="number"||typeof x=="boolean"){if(P!==x)return E[S]=x,!0}else{if(ArrayBuffer.isView(x))return!0;if(P.equals(x)===!1)return P.copy(x),!0}}return!1}function g(x){let E=x.uniforms,S=0,P=16;for(let p=0,y=E.length;p<y;p++){let T=Array.isArray(E[p])?E[p]:[E[p]];for(let w=0,C=T.length;w<C;w++){let F=T[w],q=Array.isArray(F.value)?F.value:[F.value],I=Array.isArray(E[p])||Array.isArray(F.value),B=S;for(let D=0,Q=q.length;D<Q;D++){let Z=q[D],nt=v(Z,I),ut=S%P,Lt=ut%nt.boundary,Ot=ut+Lt;S+=Lt,Ot!==0&&P-Ot<nt.storage&&(S+=P-Ot),D===0&&(B=S),S+=nt.storage}let z=F.type==="int"?Int32Array:F.type==="uint"?Uint32Array:Float32Array;F.__data=new z((S-B)/Float32Array.BYTES_PER_ELEMENT),F.__offset=B}}let R=S%P;return R>0&&(S+=P-R),x.__size=S,x.__cache={},this}function v(x,E){let S={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(S.boundary=4,S.storage=4):x.isVector2?(S.boundary=8,S.storage=8):x.isVector3||x.isColor?(S.boundary=16,S.storage=12):x.isVector4?(S.boundary=16,S.storage=16):x.isMatrix3?(S.boundary=16,S.storage=48):x.isMatrix4?(S.boundary=16,S.storage=64):x.isTexture?se("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(x)?(S.boundary=16,S.storage=x.byteLength):se("WebGLRenderer: Unsupported uniform value type.",x),E===!0&&(S.boundary=16,S.storage=Math.ceil(S.storage/16)*16),S}function m(x){let E=x.target;E.removeEventListener("dispose",m),i.deleteBuffer(s[E.id]),delete s[E.id],delete r[E.id]}function _(){for(let x in s)i.deleteBuffer(s[x]);s={},r={}}return{bind:o,update:a,dispose:_}}var r1=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ki=null;function o1(){return ki===null&&(ki=new Ho(r1,16,16,Ts,Ai),ki.name="DFG_LUT",ki.minFilter=Gn,ki.magFilter=Gn,ki.wrapS=Ni,ki.wrapT=Ni,ki.generateMipmaps=!1,ki.needsUpdate=!0),ki}var zc=class{constructor(t={}){let{canvas:e=Qd(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:h=!1,outputBufferType:d=Kn}=t;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=o;let v=d,m=new Set([ac,oc,rc]),_=new Set([Kn,Ti,qr,nr,nc,ic]),x=new Uint32Array(4),E=new Int32Array(4),S={textures:[],min:[],max:[],resolution:[]},P=null,R=null,p=[],y=[],T=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Bi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let w=this,C=!1,F=null,q=null,I=null,B=null;this._outputColorSpace=Hn;let z=0,D=0,Q=null,Z=-1,nt=null,ut=new Ke,Lt=new Ke,Ot=null,it=new ve(0),Rt=0,Pt=e.width,Xt=e.height,It=1,Yt=null,Fe=null,Dt=new Ke(0,0,Pt,Xt),_e=new Ke(0,0,Pt,Xt),Se=!1,ht=new xs,Et=new Cl,Tt=!1,Ut=!1,Ct=new Ue,le=new V,kt=new Ke,ie={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ye=!1;function Ce(){return Q===null?It:1}let W=n;function pe(M,N){return e.getContext(M,N)}let he,Pe,Mt,We,Jt,te,L,b,J,xt,ot,ft,St,rt,at,bt,k,ct,st,At,vt,wt,$t;try{let M={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:f,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",Bt,!1),e.addEventListener("webglcontextrestored",ne,!1),e.addEventListener("webglcontextcreationerror",j,!1),W===null){let N="webgl2";if(W=pe(N,M),W===null)throw pe(N)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}K()}catch(M){throw e.removeEventListener("webglcontextlost",Bt,!1),e.removeEventListener("webglcontextrestored",ne,!1),e.removeEventListener("webglcontextcreationerror",j,!1),re("WebGLRenderer: "+M.message),M}function K(){he=new _v(W),he.init(),vt=new jy(W,he),Pe=new ov(W,he,t,vt),Mt=new Jy(W,he),Pe.reversedDepthBuffer&&h&&Mt.buffers.depth.setReversed(!0),q=W.createFramebuffer(),I=W.createFramebuffer(),B=W.createFramebuffer(),We=new yv(W),Jt=new Oy,te=new Qy(W,he,Mt,Jt,Pe,vt,We),L=new gv(w),b=new Sg(W),wt=new sv(W,b),J=new xv(W,b,We,wt),xt=new Sv(W,J,b,wt,We),ct=new Mv(W,Pe,te),at=new av(Jt),ot=new Fy(w,L,he,Pe,wt,at),ft=new i1(w,Jt),St=new ky,rt=new qy(he),k=new iv(w,L,Mt,xt,g,l),bt=new Zy(w,xt,Pe),$t=new s1(W,We,Pe,Mt),st=new rv(W,he,We),At=new vv(W,he,We),We.programs=ot.programs,w.capabilities=Pe,w.extensions=he,w.properties=Jt,w.renderLists=St,w.shadowMap=bt,w.state=Mt,w.info=We}v!==Kn&&(T=new wv(v,e.width,e.height,a,s,r));let mt=new Xu(w,W);this.xr=mt,this.getContext=function(){return W},this.getContextAttributes=function(){return W.getContextAttributes()},this.forceContextLoss=function(){let M=he.get("WEBGL_lose_context");M&&M.loseContext()},this.forceContextRestore=function(){let M=he.get("WEBGL_lose_context");M&&M.restoreContext()},this.getPixelRatio=function(){return It},this.setPixelRatio=function(M){M!==void 0&&(It=M,this.setSize(Pt,Xt,!1))},this.getSize=function(M){return M.set(Pt,Xt)},this.setSize=function(M,N,$=!0){if(mt.isPresenting){se("WebGLRenderer: Can't change size while VR device is presenting.");return}Pt=M,Xt=N,e.width=Math.floor(M*It),e.height=Math.floor(N*It),$===!0&&(e.style.width=M+"px",e.style.height=N+"px"),T!==null&&T.setSize(e.width,e.height),this.setViewport(0,0,M,N)},this.getDrawingBufferSize=function(M){return M.set(Pt*It,Xt*It).floor()},this.setDrawingBufferSize=function(M,N,$){Pt=M,Xt=N,It=$,e.width=Math.floor(M*$),e.height=Math.floor(N*$),this.setViewport(0,0,M,N)},this.setEffects=function(M){if(v===Kn){re("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(M){for(let N=0;N<M.length;N++)if(M[N].isOutputPass===!0){se("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}T.setEffects(M||[])},this.getCurrentViewport=function(M){return M.copy(ut)},this.getViewport=function(M){return M.copy(Dt)},this.setViewport=function(M,N,$,H){M.isVector4?Dt.set(M.x,M.y,M.z,M.w):Dt.set(M,N,$,H),Mt.viewport(ut.copy(Dt).multiplyScalar(Ce()).round())},this.getScissor=function(M){return M.copy(_e)},this.setScissor=function(M,N,$,H){M.isVector4?_e.set(M.x,M.y,M.z,M.w):_e.set(M,N,$,H),Mt.scissor(Lt.copy(_e).multiplyScalar(Ce()).round())},this.getScissorTest=function(){return Se},this.setScissorTest=function(M){Mt.setScissorTest(Se=M)},this.setOpaqueSort=function(M){Yt=M},this.setTransparentSort=function(M){Fe=M},this.getClearColor=function(M){return M.copy(k.getClearColor())},this.setClearColor=function(){k.setClearColor(...arguments)},this.getClearAlpha=function(){return k.getClearAlpha()},this.setClearAlpha=function(){k.setClearAlpha(...arguments)},this.clear=function(M=!0,N=!0,$=!0){let H=0;if(M){let A=!1;if(Q!==null){let O=Q.texture.format;A=m.has(O)}if(A){let O=Q.texture.type,U=_.has(O),Y=k.getClearColor(),et=k.getClearAlpha(),_t=Y.r,Zt=Y.g,jt=Y.b;U?(x[0]=_t,x[1]=Zt,x[2]=jt,x[3]=et,W.clearBufferuiv(W.COLOR,0,x)):(E[0]=_t,E[1]=Zt,E[2]=jt,E[3]=et,W.clearBufferiv(W.COLOR,0,E))}else H|=W.COLOR_BUFFER_BIT}N&&(H|=W.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),$&&(H|=W.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),H!==0&&W.clear(H)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(M){M.setRenderer(this),F=M},this.dispose=function(){e.removeEventListener("webglcontextlost",Bt,!1),e.removeEventListener("webglcontextrestored",ne,!1),e.removeEventListener("webglcontextcreationerror",j,!1),k.dispose(),St.dispose(),rt.dispose(),te.dispose(),Jt.dispose(),L.dispose(),xt.dispose(),J.dispose(),wt.dispose(),$t.dispose(),ot.dispose(),mt.dispose(),mt.removeEventListener("sessionstart",as),mt.removeEventListener("sessionend",Kt),ti.stop()};function Bt(M){M.preventDefault(),Eu("WebGLRenderer: Context Lost."),C=!0}function ne(){Eu("WebGLRenderer: Context Restored."),C=!1;let M=We.autoReset,N=bt.enabled,$=bt.autoUpdate,H=bt.needsUpdate,A=bt.type;K(),We.autoReset=M,bt.enabled=N,bt.autoUpdate=$,bt.needsUpdate=H,bt.type=A}function j(M){re("WebGLRenderer: A WebGL context could not be created. Reason: ",M.statusMessage)}function we(M){let N=M.target;N.removeEventListener("dispose",we),me(N)}function me(M){Ae(M),Jt.remove(M)}function Ae(M){let N=Jt.get(M).programs;N!==void 0&&(N.forEach(function($){ot.releaseProgram($)}),M.isShaderMaterial&&ot.releaseShaderCache(M))}this.renderBufferDirect=function(M,N,$,H,A,O){N===null&&(N=ie);let U=A.isMesh&&A.matrixWorld.determinantAffine()<0,Y=Ht(M,N,$,H,A);Mt.setMaterial(H,U);let et=$.index,_t=1;if(H.wireframe===!0){if(et=J.getWireframeAttribute($),et===void 0)return;_t=2}let Zt=$.drawRange,jt=$.attributes.position,Ft=Zt.start*_t,be=(Zt.start+Zt.count)*_t;O!==null&&(Ft=Math.max(Ft,O.start*_t),be=Math.min(be,(O.start+O.count)*_t)),et!==null?(Ft=Math.max(Ft,0),be=Math.min(be,et.count)):jt!=null&&(Ft=Math.max(Ft,0),be=Math.min(be,jt.count));let qe=be-Ft;if(qe<0||qe===1/0)return;wt.setup(A,H,Y,$,et);let Ge,Le=st;if(et!==null&&(Ge=b.get(et),Le=At,Le.setIndex(Ge)),A.isMesh)H.wireframe===!0?(Mt.setLineWidth(H.wireframeLinewidth*Ce()),Le.setMode(W.LINES)):Le.setMode(W.TRIANGLES);else if(A.isLine){let Cn=H.linewidth;Cn===void 0&&(Cn=1),Mt.setLineWidth(Cn*Ce()),A.isLineSegments?Le.setMode(W.LINES):A.isLineLoop?Le.setMode(W.LINE_LOOP):Le.setMode(W.LINE_STRIP)}else A.isPoints?Le.setMode(W.POINTS):A.isSprite&&Le.setMode(W.TRIANGLES);if(A.isBatchedMesh)if(he.get("WEBGL_multi_draw"))Le.renderMultiDraw(A._multiDrawStarts,A._multiDrawCounts,A._multiDrawCount);else{let Cn=A._multiDrawStarts,qt=A._multiDrawCounts,zn=A._multiDrawCount,Be=et?b.get(et).bytesPerElement:1,Hs=Jt.get(H).currentProgram.getUniforms();for(let Pn=0;Pn<zn;Pn++)Hs.setValue(W,"_gl_DrawID",Pn),Le.render(Cn[Pn]/Be,qt[Pn])}else if(A.isInstancedMesh)Le.renderInstances(Ft,qe,A.count);else if($.isInstancedBufferGeometry){let Cn=$._maxInstanceCount!==void 0?$._maxInstanceCount:1/0,qt=Math.min($.instanceCount,Cn);Le.renderInstances(Ft,qe,qt)}else Le.render(Ft,qe)};function zs(M,N,$,H){F!==null&&M.isNodeMaterial&&F.setObject(H,M),Tt===!0&&at.setState(M,$,!1),M.transparent===!0&&M.side===Yn&&M.forceSinglePass===!1?(M.side=wn,M.needsUpdate=!0,dt(M,N,H),M.side=Es,M.needsUpdate=!0,dt(M,N,H),M.side=Yn):dt(M,N,H)}this.compile=function(M,N,$=null){$===null&&($=M),F!==null&&F.renderStart(M,N,$),R=rt.get($),R.init(N),y.push(R),$.traverseVisible(function(A){A.isLight&&A.layers.test(N.layers)&&(R.pushLight(A),A.castShadow&&R.pushShadow(A))}),M!==$&&M.traverseVisible(function(A){A.isLight&&A.layers.test(N.layers)&&(R.pushLight(A),A.castShadow&&R.pushShadow(A))}),R.setupLights(),F!==null&&F.updateLights(R.state.lightsArray),Ut=this.localClippingEnabled,Tt=at.init(this.clippingPlanes,Ut),Tt===!0&&at.setGlobalState(this.clippingPlanes,N),F!==null&&bt.render(R.state.shadowsArray,$,N);let H=new Set;return M.traverse(function(A){if(!(A.isMesh||A.isPoints||A.isLine||A.isSprite))return;let O=A.material;if(O)if(Array.isArray(O))for(let U=0;U<O.length;U++){let Y=O[U];zs(Y,$,N,A),H.add(Y)}else zs(O,$,N,A),H.add(O)}),R=y.pop(),F!==null&&F.renderEnd(),H},this.compileAsync=function(M,N,$=null){let H=this.compile(M,N,$);return new Promise(A=>{function O(){if(H.forEach(function(U){let et=Jt.get(U).currentProgram;(et===void 0||et.isReady())&&H.delete(U)}),H.size===0){A(M);return}setTimeout(O,10)}he.get("KHR_parallel_shader_compile")!==null?O():setTimeout(O,10)})};let ln=null;function Hi(M){ln&&ln(M)}function as(){ti.stop()}function Kt(){ti.start()}let ti=new Lp;ti.setAnimationLoop(Hi),typeof self<"u"&&ti.setContext(self),this.setAnimationLoop=function(M){ln=M,mt.setAnimationLoop(M),M===null?ti.stop():ti.start()},mt.addEventListener("sessionstart",as),mt.addEventListener("sessionend",Kt),this.render=function(M,N){if(N!==void 0&&N.isCamera!==!0){re("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;F!==null&&F.renderStart(M,N);let $=mt.enabled===!0&&mt.isPresenting===!0,H=T!==null&&(Q===null||$)&&T.begin(w,Q);if(M.matrixWorldAutoUpdate===!0&&M.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),mt.enabled===!0&&mt.isPresenting===!0&&(T===null||T.isCompositing()===!1)&&(mt.cameraAutoUpdate===!0&&mt.updateCamera(N),N=mt.getCamera()),M.isScene===!0&&M.onBeforeRender(w,M,N,Q),R=rt.get(M,y.length),R.init(N),R.state.textureUnits=te.getTextureUnits(),y.push(R),Ct.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),N.isArrayCamera?Et.setFromArrayCamera(N):ht.setFromProjectionMatrix(Ct,pi,N.reversedDepth),Ut=this.localClippingEnabled,Tt=at.init(this.clippingPlanes,Ut),P=St.get(M,p.length),P.init(),p.push(P),this.info.render.frame++,mt.enabled===!0&&mt.isPresenting===!0){let U=w.xr.getDepthSensingMesh();U!==null&&Gi(U,N,-1/0,w.sortObjects)}Gi(M,N,0,w.sortObjects),P.finish(),F!==null&&F.updateLights(R.state.lightsArray),w.sortObjects===!0&&P.sort(Yt,Fe),ye=mt.enabled===!1||mt.isPresenting===!1||mt.hasDepthSensing()===!1,ye&&k.addToRenderList(P,M),this.info.autoReset===!0&&this.info.reset(),Tt===!0&&at.beginShadows();let A=R.state.shadowsArray;if(bt.render(A,M,N),Tt===!0&&at.endShadows(),(H&&T.hasRenderPass())===!1){let U=P.opaque,Y=P.transmissive;if(R.setupLights(),N.isArrayCamera){let et=N.cameras;if(Y.length>0)for(let _t=0,Zt=et.length;_t<Zt;_t++){let jt=et[_t];G(U,Y,M,jt)}ye&&k.render(M);for(let _t=0,Zt=et.length;_t<Zt;_t++){let jt=et[_t];mr(P,M,jt,jt.viewport)}}else Y.length>0&&G(U,Y,M,N),ye&&k.render(M),mr(P,M,N)}Q!==null&&D===0&&(te.updateMultisampleRenderTarget(Q),te.updateRenderTargetMipmap(Q)),H&&T.end(w),M.isScene===!0&&M.onAfterRender(w,M,N),wt.resetDefaultState(),Z=-1,nt=null,y.pop(),y.length>0?(R=y[y.length-1],te.setTextureUnits(R.state.textureUnits),Tt===!0&&at.setGlobalState(w.clippingPlanes,R.state.camera)):R=null,p.pop(),p.length>0?P=p[p.length-1]:P=null,F!==null&&F.renderEnd()};function Gi(M,N,$,H){if(M.visible===!1)return;if(M.layers.test(N.layers)){if(M.isGroup)$=M.renderOrder;else if(M.isLOD)M.autoUpdate===!0&&M.update(N);else if(M.isLight)R.pushLight(M),M.castShadow&&R.pushShadow(M);else if(M.isSprite){let U=N.isArrayCamera?Et:ht;if(!M.frustumCulled||M.intersectsFrustum(U)){H&&kt.setFromMatrixPosition(M.matrixWorld).applyMatrix4(Ct);let Y=xt.update(M),et=M.material;et.visible&&P.push(M,Y,et,$,kt.z,null,N)}}else if(M.isMesh||M.isLine||M.isPoints){let U=N.isArrayCamera?Et:ht;if(!M.frustumCulled||M.intersectsFrustum(U)){let Y=xt.update(M),et=M.material;if(H&&(M.boundingSphere!==void 0?(M.boundingSphere===null&&M.computeBoundingSphere(),kt.copy(M.boundingSphere.center)):(Y.boundingSphere===null&&Y.computeBoundingSphere(),kt.copy(Y.boundingSphere.center)),kt.applyMatrix4(M.matrixWorld).applyMatrix4(Ct)),Array.isArray(et)){let _t=Y.groups;for(let Zt=0,jt=_t.length;Zt<jt;Zt++){let Ft=_t[Zt],be=et[Ft.materialIndex];be&&be.visible&&P.push(M,Y,be,$,kt.z,Ft,N)}}else et.visible&&P.push(M,Y,et,$,kt.z,null,N)}}}let O=M.children;for(let U=0,Y=O.length;U<Y;U++)Gi(O[U],N,$,H)}function mr(M,N,$,H){let{opaque:A,transmissive:O,transparent:U}=M;R.setupLightsView($),Tt===!0&&at.setGlobalState(w.clippingPlanes,$),H&&Mt.viewport(ut.copy(H)),A.length>0&&tt(A,N,$),O.length>0&&tt(O,N,$),U.length>0&&tt(U,N,$),Mt.buffers.depth.setTest(!0),Mt.buffers.depth.setMask(!0),Mt.buffers.color.setMask(!0),Mt.setPolygonOffset(!1)}function G(M,N,$,H){if(($.isScene===!0?$.overrideMaterial:null)!==null)return;if(R.state.transmissionRenderTarget[H.id]===void 0){let Ft=he.has("EXT_color_buffer_half_float")||he.has("EXT_color_buffer_float");R.state.transmissionRenderTarget[H.id]=new si(1,1,{generateMipmaps:!0,type:Ft?Ai:Kn,minFilter:ts,samples:Math.max(4,Pe.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Ie.workingColorSpace})}let O=R.state.transmissionRenderTarget[H.id],U=H.viewport||ut;O.setSize(U.z*w.transmissionResolutionScale,U.w*w.transmissionResolutionScale);let Y=w.getRenderTarget(),et=w.getActiveCubeFace(),_t=w.getActiveMipmapLevel();w.setRenderTarget(O),w.getClearColor(it),Rt=w.getClearAlpha(),Rt<1&&w.setClearColor(16777215,.5),w.clear(),ye&&k.render($);let Zt=w.toneMapping;w.toneMapping=Bi;let jt=H.viewport;if(H.viewport!==void 0&&(H.viewport=void 0),R.setupLightsView(H),Tt===!0&&at.setGlobalState(w.clippingPlanes,H),tt(M,$,H),te.updateMultisampleRenderTarget(O),te.updateRenderTargetMipmap(O),he.has("WEBGL_multisampled_render_to_texture")===!1){let Ft=!1;for(let be=0,qe=N.length;be<qe;be++){let Ge=N[be],{object:Le,geometry:Cn,material:qt,group:zn}=Ge;if(qt.side===Yn&&Le.layers.test(H.layers)){let Be=qt.side;qt.side=wn,qt.needsUpdate=!0,lt(Le,$,H,Cn,qt,zn),qt.side=Be,qt.needsUpdate=!0,Ft=!0}}Ft===!0&&(te.updateMultisampleRenderTarget(O),te.updateRenderTargetMipmap(O))}w.setRenderTarget(Y,et,_t),w.setClearColor(it,Rt),jt!==void 0&&(H.viewport=jt),w.toneMapping=Zt}function tt(M,N,$){let H=N.isScene===!0?N.overrideMaterial:null;for(let A=0,O=M.length;A<O;A++){let U=M[A],{object:Y,geometry:et,group:_t}=U,Zt=U.material;Zt.allowOverride===!0&&H!==null&&(Zt=H),Y.layers.test($.layers)&&lt(Y,N,$,et,Zt,_t)}}function lt(M,N,$,H,A,O){F!==null&&A.isNodeMaterial&&F.setObject(M,A),M.onBeforeRender(w,N,$,H,A,O),M.modelViewMatrix.multiplyMatrices($.matrixWorldInverse,M.matrixWorld),M.normalMatrix.getNormalMatrix(M.modelViewMatrix),A.onBeforeRender(w,N,$,H,M,O),A.transparent===!0&&A.side===Yn&&A.forceSinglePass===!1?(A.side=wn,A.needsUpdate=!0,w.renderBufferDirect($,N,H,A,M,O),A.side=Es,A.needsUpdate=!0,w.renderBufferDirect($,N,H,A,M,O),A.side=Yn):w.renderBufferDirect($,N,H,A,M,O),M.onAfterRender(w,N,$,H,A,O)}function pt(M){let N=0;for(let $ of M)$.texture!==null&&N++;return N}function dt(M,N,$){N.isScene!==!0&&(N=ie);let H=Jt.get(M),A=R.state.lights,O=R.state.shadowsArray,U=A.state.version,Y=ot.getParameters(M,A.state,O,N,$,R.state.lightProbeGridArray),et=ot.getProgramCacheKey(Y),_t=H.programs;H.environment=M.isMeshStandardMaterial||M.isMeshLambertMaterial||M.isMeshPhongMaterial?N.environment:null,H.fog=N.fog;let Zt=M.isMeshStandardMaterial||M.isMeshLambertMaterial&&!M.envMap||M.isMeshPhongMaterial&&!M.envMap;H.envMap=L.get(M.envMap||H.environment,Zt),H.envMapRotation=H.environment!==null&&M.envMap===null?N.environmentRotation:M.envMapRotation,_t===void 0&&(M.addEventListener("dispose",we),_t=new Map,H.programs=_t,H.programVariants=new Map);let jt=_t.get(et);if(jt!==void 0){if(H.currentProgram===jt&&H.lightsStateVersion===U)return Wt(M,Y),jt}else Y.uniforms=ot.getUniforms(M),F!==null&&M.isNodeMaterial&&F.build(M,$,Y),M.onBeforeCompile(Y,w),jt=ot.acquireProgram(Y,et),_t.set(et,jt),H.uniforms=Y.uniforms;let Ft=H.uniforms;return(!M.isShaderMaterial&&!M.isRawShaderMaterial||M.clipping===!0)&&(Ft.clippingPlanes=at.uniform),Wt(M,Y),H.needsLights=de(M),H.lightsStateVersion=U,H.needsLights&&(Ft.ambientLightColor.value=A.state.ambient,Ft.lightProbe.value=A.state.probe,Ft.sunLights.value=A.state.sun,Ft.sunLightShadows.value=A.state.sunShadow,Ft.directionalLights.value=A.state.directional,Ft.directionalLightShadows.value=A.state.directionalShadow,Ft.spotLights.value=A.state.spot,Ft.spotLightShadows.value=A.state.spotShadow,Ft.rectAreaLights.value=A.state.rectArea,Ft.ltc_1.value=A.state.rectAreaLTC1,Ft.ltc_2.value=A.state.rectAreaLTC2,Ft.pointLights.value=A.state.point,Ft.pointLightShadows.value=A.state.pointShadow,Ft.hemisphereLights.value=A.state.hemi,Ft.sunShadowMatrix.value=A.state.sunShadowMatrix,Ft.sunShadowCascade.value=A.state.sunShadowCascade,Ft.directionalShadowMatrix.value=A.state.directionalShadowMatrix,Ft.spotLightMatrix.value=A.state.spotLightMatrix,Ft.spotLightMap.value=A.state.spotLightMap,Ft.pointShadowMatrix.value=A.state.pointShadowMatrix),H.numLightProbeGrids=pt(R.state.lightProbeGridArray),H.currentProgram=jt,H.uniformsList=null,jt}function gt(M,N,$,H,A){let O=Jt.get(M),U=O.currentProgram.id+","+H+","+A,Y=O.programVariants.get(U);return Y===void 0?(Y=dt(M,N,$),O.programVariants.set(U,Y)):(O.currentProgram=Y,O.uniformsList=null,O.outputColorSpace=H,O.toneMapping=A),Y}function Vt(M){if(M.uniformsList===null){let N=M.currentProgram.getUniforms();M.uniformsList=$r.seqWithValue(N.seq,M.uniforms)}return M.uniformsList}function Wt(M,N){let $=Jt.get(M);$.outputColorSpace=N.outputColorSpace,$.batching=N.batching,$.batchingColor=N.batchingColor,$.instancing=N.instancing,$.instancingColor=N.instancingColor,$.instancingMorph=N.instancingMorph,$.skinning=N.skinning,$.morphTargets=N.morphTargets,$.morphNormals=N.morphNormals,$.morphColors=N.morphColors,$.morphTargetsCount=N.morphTargetsCount,$.numClippingPlanes=N.numClippingPlanes,$.numIntersection=N.numClipIntersection,$.vertexAlphas=N.vertexAlphas,$.vertexTangents=N.vertexTangents,$.toneMapping=N.toneMapping}function Ht(M,N,$,H,A){N.isScene!==!0&&(N=ie),te.resetTextureUnits();let O=N.fog,U=H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial?N.environment:null,Y=Q===null?w.outputColorSpace:Q.isXRRenderTarget===!0?Q.texture.colorSpace:Ie.workingColorSpace,et=H.isMeshStandardMaterial||H.isMeshLambertMaterial&&!H.envMap||H.isMeshPhongMaterial&&!H.envMap,_t=L.get(H.envMap||U,et),Zt=H.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,jt=!!$.attributes.tangent&&(!!H.normalMap||H.anisotropy>0),Ft=!!$.morphAttributes.position,be=!!$.morphAttributes.normal,qe=!!$.morphAttributes.color,Ge=Bi;H.toneMapped&&(Q===null||Q.isXRRenderTarget===!0)&&(Ge=w.toneMapping);let Le=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,Cn=Le!==void 0?Le.length:0,qt=Jt.get(H),zn=R.state.lights;if(Tt===!0&&(Ut===!0||M!==nt)){let Ze=M===nt&&H.id===Z;at.setState(H,M,Ze)}let Be=!1,Hs=!1;H.version===qt.__version?qt.needsLights&&qt.lightsStateVersion!==zn.state.version||A.isBatchedMesh&&qt.batching===!1||!A.isBatchedMesh&&qt.batching===!0||A.isBatchedMesh&&qt.batchingColor===!0&&A._colorsTexture===null||A.isBatchedMesh&&qt.batchingColor===!1&&A._colorsTexture!==null||A.isInstancedMesh&&qt.instancing===!1||!A.isInstancedMesh&&qt.instancing===!0||A.isSkinnedMesh&&qt.skinning===!1||!A.isSkinnedMesh&&qt.skinning===!0||A.isInstancedMesh&&qt.instancingColor===!0&&A.instanceColor===null||A.isInstancedMesh&&qt.instancingColor===!1&&A.instanceColor!==null||A.isInstancedMesh&&qt.instancingMorph===!0&&A.morphTexture===null||A.isInstancedMesh&&qt.instancingMorph===!1&&A.morphTexture!==null||qt.envMap!==_t||H.fog===!0&&qt.fog!==O||qt.numClippingPlanes!==void 0&&(qt.numClippingPlanes!==at.numPlanes||qt.numIntersection!==at.numIntersection)||qt.vertexAlphas!==Zt||qt.vertexTangents!==jt||qt.morphTargets!==Ft||qt.morphNormals!==be||qt.morphColors!==qe||qt.morphTargetsCount!==Cn||qt.numLightProbeGrids!==pt(R.state.lightProbeGridArray)?Be=!0:(qt.outputColorSpace!==Y||qt.toneMapping!==Ge)&&(Hs=!0):(Be=!0,qt.__version=H.version);let Pn=qt.currentProgram;(Be===!0||Hs===!0)&&(Pn=Hs===!0?gt(H,N,A,Y,Ge):dt(H,N,A),F&&H.isNodeMaterial&&F.onUpdateProgram(H,Pn,qt));let qa=!1,ls=!1,Gs=!1,De=Pn.getUniforms(),Mn=qt.uniforms;if(Mt.useProgram(Pn.program)&&(qa=!0,ls=!0,Gs=!0),H.id!==Z&&(Z=H.id,ls=!0),qa||nt!==M){Mt.buffers.depth.getReversed()&&M.reversedDepth!==!0&&(M._reversedDepth=!0,M.updateProjectionMatrix()),De.setValue(W,"projectionMatrix",M.projectionMatrix),De.setValue(W,"viewMatrix",M.matrixWorldInverse);let gn=De.map.cameraPosition;gn!==void 0&&gn.setValue(W,le.setFromMatrixPosition(M.matrixWorld)),Pe.logarithmicDepthBuffer&&De.setValue(W,"logDepthBufFC",2/(Math.log(M.far+1)/Math.LN2)),(H.isMeshPhongMaterial||H.isMeshToonMaterial||H.isMeshLambertMaterial||H.isMeshBasicMaterial||H.isMeshStandardMaterial||H.isShaderMaterial)&&De.setValue(W,"isOrthographic",M.isOrthographicCamera===!0),nt!==M&&(nt=M,ls=!0,Gs=!0)}if(qt.needsLights&&(zn.state.sunShadowMap.length>0&&De.setValue(W,"sunShadowMap",zn.state.sunShadowMap,te),zn.state.directionalShadowMap.length>0&&De.setValue(W,"directionalShadowMap",zn.state.directionalShadowMap,te),zn.state.spotShadowMap.length>0&&De.setValue(W,"spotShadowMap",zn.state.spotShadowMap,te),zn.state.pointShadowMap.length>0&&De.setValue(W,"pointShadowMap",zn.state.pointShadowMap,te)),A.isSkinnedMesh){De.setOptional(W,A,"bindMatrix"),De.setOptional(W,A,"bindMatrixInverse");let Ze=A.skeleton;Ze&&(Ze.boneTexture===null&&Ze.computeBoneTexture(),De.setValue(W,"boneTexture",Ze.boneTexture,te))}A.isBatchedMesh&&(De.setOptional(W,A,"batchingTexture"),De.setValue(W,"batchingTexture",A._matricesTexture,te),De.setOptional(W,A,"batchingIdTexture"),De.setValue(W,"batchingIdTexture",A._indirectTexture,te),De.setOptional(W,A,"batchingColorTexture"),A._colorsTexture!==null&&De.setValue(W,"batchingColorTexture",A._colorsTexture,te));let Mi=$.morphAttributes;if((Mi.position!==void 0||Mi.normal!==void 0||Mi.color!==void 0)&&ct.update(A,$,Pn),(ls||qt.receiveShadow!==A.receiveShadow)&&(qt.receiveShadow=A.receiveShadow,De.setValue(W,"receiveShadow",A.receiveShadow)),(H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial)&&H.envMap===null&&N.environment!==null&&(Mn.envMapIntensity.value=N.environmentIntensity),Mn.dfgLUT!==void 0&&(Mn.dfgLUT.value=o1()),ls){if(De.setValue(W,"toneMappingExposure",w.toneMappingExposure),qt.needsLights&&Qt(Mn,Gs),O&&H.fog===!0&&ft.refreshFogUniforms(Mn,O),ft.refreshMaterialUniforms(Mn,H,It,Xt,R.state.transmissionRenderTarget[M.id]),qt.needsLights&&qt.numLightProbeGrids>0){let Ze=S,gn=0;for(let Vi of R.state.lightProbeGridArray)Vi.texture!==null&&(Ze.textures[gn]=Vi.texture,Ze.min[gn]=Vi.boundingBox.min,Ze.max[gn]=Vi.boundingBox.max,Ze.resolution[gn]=Vi.resolution,gn++);for(let Vi in Ze)Ze[Vi].length=gn;Mn.probesSH.value=Ze.textures,Mn.probesMin.value=Ze.min,Mn.probesMax.value=Ze.max,Mn.probesResolution.value=Ze.resolution}$r.upload(W,Vt(qt),Mn,te)}if(H.isShaderMaterial&&H.uniformsNeedUpdate===!0&&($r.upload(W,Vt(qt),Mn,te),H.uniformsNeedUpdate=!1),H.isSpriteMaterial&&De.setValue(W,"center",A.center),De.setValue(W,"modelViewMatrix",A.modelViewMatrix),De.setValue(W,"normalMatrix",A.normalMatrix),De.setValue(W,"modelMatrix",A.matrixWorld),H.uniformsGroups!==void 0){let Ze=H.uniformsGroups;for(let gn=0,Vi=Ze.length;gn<Vi;gn++){let kf=Ze[gn];$t.update(kf,Pn),$t.bind(kf,Pn)}}return Pn}function Qt(M,N){M.ambientLightColor.needsUpdate=N,M.lightProbe.needsUpdate=N,M.sunLights.needsUpdate=N,M.sunLightShadows.needsUpdate=N,M.directionalLights.needsUpdate=N,M.directionalLightShadows.needsUpdate=N,M.pointLights.needsUpdate=N,M.pointLightShadows.needsUpdate=N,M.spotLights.needsUpdate=N,M.spotLightShadows.needsUpdate=N,M.rectAreaLights.needsUpdate=N,M.hemisphereLights.needsUpdate=N}function de(M){return M.isMeshLambertMaterial||M.isMeshToonMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isShadowMaterial||M.isShaderMaterial&&M.lights===!0}this.getActiveCubeFace=function(){return z},this.getActiveMipmapLevel=function(){return D},this.getRenderTarget=function(){return Q},this.setRenderTargetTextures=function(M,N,$){let H=Jt.get(M);H.__autoAllocateDepthBuffer=M.resolveDepthBuffer===!1,H.__autoAllocateDepthBuffer===!1&&(H.__useRenderToTexture=!1),Jt.get(M.texture).__webglTexture=N,Jt.get(M.depthTexture).__webglTexture=H.__autoAllocateDepthBuffer?void 0:$,H.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(M,N){let $=Jt.get(M);$.__webglFramebuffer=N,$.__useDefaultFramebuffer=N===void 0},this.setRenderTarget=function(M,N=0,$=0){Q=M,z=N,D=$;let H=null,A=!1,O=!1;if(M){let Y=Jt.get(M);if(Y.__useDefaultFramebuffer!==void 0){Mt.bindFramebuffer(W.FRAMEBUFFER,Y.__webglFramebuffer),ut.copy(M.viewport),Lt.copy(M.scissor),Ot=M.scissorTest,Mt.viewport(ut),Mt.scissor(Lt),Mt.setScissorTest(Ot),Z=-1;return}else if(Y.__webglFramebuffer===void 0)te.setupRenderTarget(M);else if(Y.__hasExternalTextures)te.rebindTextures(M,Jt.get(M.texture).__webglTexture,Jt.get(M.depthTexture).__webglTexture);else if(M.depthBuffer){let Zt=M.depthTexture;if(Y.__boundDepthTexture!==Zt){if(Zt!==null&&Jt.has(Zt)&&(M.width!==Zt.image.width||M.height!==Zt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");te.setupDepthRenderbuffer(M)}}let et=M.texture;(et.isData3DTexture||et.isDataArrayTexture||et.isCompressedArrayTexture)&&(O=!0);let _t=Jt.get(M).__webglFramebuffer;M.isWebGLCubeRenderTarget?(Array.isArray(_t[N])?H=_t[N][$]:H=_t[N],A=!0):M.samples>0&&te.useMultisampledRTT(M)===!1?H=Jt.get(M).__webglMultisampledFramebuffer:Array.isArray(_t)?H=_t[$]:H=_t,ut.copy(M.viewport),Lt.copy(M.scissor),Ot=M.scissorTest}else ut.copy(Dt).multiplyScalar(It).floor(),Lt.copy(_e).multiplyScalar(It).floor(),Ot=Se;if($!==0&&(H=q),Mt.bindFramebuffer(W.FRAMEBUFFER,H)&&Mt.drawBuffers(M,H),Mt.viewport(ut),Mt.scissor(Lt),Mt.setScissorTest(Ot),A){let Y=Jt.get(M.texture);W.framebufferTexture2D(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_CUBE_MAP_POSITIVE_X+N,Y.__webglTexture,$)}else if(O){let Y=N;for(let et=0;et<M.textures.length;et++){let _t=Jt.get(M.textures[et]);W.framebufferTextureLayer(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0+et,_t.__webglTexture,$,Y)}}else if(M!==null&&$!==0){let Y=Jt.get(M.texture);W.framebufferTexture2D(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,Y.__webglTexture,$)}Z=-1};function xe(M){let N=Jt.get(M);return(N.__readFormat!==M.format||N.__readType!==M.type)&&(N.__readFormat=M.format,N.__readType=M.type,N.__formatReadable=Pe.textureFormatReadable(M.format),N.__typeReadable=Pe.textureTypeReadable(M.type)),N}this.readRenderTargetPixels=function(M,N,$,H,A,O,U,Y=0){if(!(M&&M.isWebGLRenderTarget)){re("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let et=Jt.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&U!==void 0&&(et=et[U],Array.isArray(et)&&(et=et[0])),et){Mt.bindFramebuffer(W.FRAMEBUFFER,et);try{let _t=M.textures[Y],Zt=_t.format,jt=_t.type;M.textures.length>1&&W.readBuffer(W.COLOR_ATTACHMENT0+Y);let Ft=xe(_t);if(Ft.__formatReadable===!1){re("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ft.__typeReadable===!1){re("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=M.width-H&&$>=0&&$<=M.height-A&&W.readPixels(N,$,H,A,vt.convert(Zt),vt.convert(jt),O)}finally{let _t=Q!==null?Jt.get(Q).__webglFramebuffer:null;Mt.bindFramebuffer(W.FRAMEBUFFER,_t)}}},this.readRenderTargetPixelsAsync=async function(M,N,$,H,A,O,U,Y=0){if(!(M&&M.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let et=Jt.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&U!==void 0&&(et=et[U],Array.isArray(et)&&(et=et[0])),et)if(N>=0&&N<=M.width-H&&$>=0&&$<=M.height-A){Mt.bindFramebuffer(W.FRAMEBUFFER,et);let _t=M.textures[Y],Zt=_t.format,jt=_t.type;M.textures.length>1&&W.readBuffer(W.COLOR_ATTACHMENT0+Y);let Ft=xe(_t);if(Ft.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ft.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let be=W.createBuffer();W.bindBuffer(W.PIXEL_PACK_BUFFER,be),W.bufferData(W.PIXEL_PACK_BUFFER,O.byteLength,W.STREAM_READ),W.readPixels(N,$,H,A,vt.convert(Zt),vt.convert(jt),0),W.bindBuffer(W.PIXEL_PACK_BUFFER,null);let qe=Q!==null?Jt.get(Q).__webglFramebuffer:null;Mt.bindFramebuffer(W.FRAMEBUFFER,qe);let Ge=W.fenceSync(W.SYNC_GPU_COMMANDS_COMPLETE,0);return W.flush(),await tp(W,Ge,4),W.bindBuffer(W.PIXEL_PACK_BUFFER,be),W.getBufferSubData(W.PIXEL_PACK_BUFFER,0,O),W.bindBuffer(W.PIXEL_PACK_BUFFER,null),W.deleteBuffer(be),W.deleteSync(Ge),O}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(M,N=null,$=0){let H=Math.pow(2,-$),A=Math.floor(M.image.width*H),O=Math.floor(M.image.height*H),U=N!==null?N.x:0,Y=N!==null?N.y:0;te.setTexture2D(M,0),W.copyTexSubImage2D(W.TEXTURE_2D,$,0,0,U,Y,A,O),Mt.unbindTexture()},this.copyTextureToTexture=function(M,N,$=null,H=null,A=0,O=0){let U,Y,et,_t,Zt,jt,Ft,be,qe,Ge=M.isCompressedTexture?M.mipmaps[O]:M.image;if($!==null)U=$.max.x-$.min.x,Y=$.max.y-$.min.y,et=$.isBox3?$.max.z-$.min.z:1,_t=$.min.x,Zt=$.min.y,jt=$.isBox3?$.min.z:0;else{let De=Math.pow(2,-A);U=Math.floor(Ge.width*De),Y=Math.floor(Ge.height*De),M.isDataArrayTexture?et=Ge.depth:M.isData3DTexture?et=Math.floor(Ge.depth*De):et=1,_t=0,Zt=0,jt=0}H!==null?(Ft=H.x,be=H.y,qe=H.z):(Ft=0,be=0,qe=0);let Le=vt.convert(N.format),Cn=vt.convert(N.type),qt;N.isData3DTexture?(te.setTexture3D(N,0),qt=W.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(te.setTexture2DArray(N,0),qt=W.TEXTURE_2D_ARRAY):(te.setTexture2D(N,0),qt=W.TEXTURE_2D),Mt.activeTexture(W.TEXTURE0),Mt.pixelStorei(W.UNPACK_FLIP_Y_WEBGL,N.flipY),Mt.pixelStorei(W.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),Mt.pixelStorei(W.UNPACK_ALIGNMENT,N.unpackAlignment);let zn=Mt.getParameter(W.UNPACK_ROW_LENGTH),Be=Mt.getParameter(W.UNPACK_IMAGE_HEIGHT),Hs=Mt.getParameter(W.UNPACK_SKIP_PIXELS),Pn=Mt.getParameter(W.UNPACK_SKIP_ROWS),qa=Mt.getParameter(W.UNPACK_SKIP_IMAGES);Mt.pixelStorei(W.UNPACK_ROW_LENGTH,Ge.width),Mt.pixelStorei(W.UNPACK_IMAGE_HEIGHT,Ge.height),Mt.pixelStorei(W.UNPACK_SKIP_PIXELS,_t),Mt.pixelStorei(W.UNPACK_SKIP_ROWS,Zt),Mt.pixelStorei(W.UNPACK_SKIP_IMAGES,jt);let ls=M.isDataArrayTexture||M.isData3DTexture,Gs=N.isDataArrayTexture||N.isData3DTexture;if(M.isDepthTexture){let De=Jt.get(M),Mn=Jt.get(N),Mi=Jt.get(De.__renderTarget),Ze=Jt.get(Mn.__renderTarget);Mt.bindFramebuffer(W.READ_FRAMEBUFFER,Mi.__webglFramebuffer),Mt.bindFramebuffer(W.DRAW_FRAMEBUFFER,Ze.__webglFramebuffer);for(let gn=0;gn<et;gn++)ls&&(W.framebufferTextureLayer(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,Jt.get(M).__webglTexture,A,jt+gn),W.framebufferTextureLayer(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,Jt.get(N).__webglTexture,O,qe+gn)),W.blitFramebuffer(_t,Zt,_t+U,Zt+Y,Ft,be,Ft+U,be+Y,W.DEPTH_BUFFER_BIT,W.NEAREST);Mt.bindFramebuffer(W.READ_FRAMEBUFFER,null),Mt.bindFramebuffer(W.DRAW_FRAMEBUFFER,null)}else if(A!==0||M.isRenderTargetTexture||Jt.has(M)){let De=Jt.get(M),Mn=Jt.get(N);Mt.bindFramebuffer(W.READ_FRAMEBUFFER,I),Mt.bindFramebuffer(W.DRAW_FRAMEBUFFER,B);for(let Mi=0;Mi<et;Mi++)ls?W.framebufferTextureLayer(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,De.__webglTexture,A,jt+Mi):W.framebufferTexture2D(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,De.__webglTexture,A),Gs?W.framebufferTextureLayer(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,Mn.__webglTexture,O,qe+Mi):W.framebufferTexture2D(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,Mn.__webglTexture,O),A!==0?W.blitFramebuffer(_t,Zt,_t+U,Zt+Y,Ft,be,Ft+U,be+Y,W.COLOR_BUFFER_BIT,W.NEAREST):Gs?W.copyTexSubImage3D(qt,O,Ft,be,qe+Mi,_t,Zt,U,Y):W.copyTexSubImage2D(qt,O,Ft,be,_t,Zt,U,Y);Mt.bindFramebuffer(W.READ_FRAMEBUFFER,null),Mt.bindFramebuffer(W.DRAW_FRAMEBUFFER,null)}else Gs?M.isDataTexture||M.isData3DTexture?W.texSubImage3D(qt,O,Ft,be,qe,U,Y,et,Le,Cn,Ge.data):N.isCompressedArrayTexture?W.compressedTexSubImage3D(qt,O,Ft,be,qe,U,Y,et,Le,Ge.data):W.texSubImage3D(qt,O,Ft,be,qe,U,Y,et,Le,Cn,Ge):M.isDataTexture?W.texSubImage2D(W.TEXTURE_2D,O,Ft,be,U,Y,Le,Cn,Ge.data):M.isCompressedTexture?W.compressedTexSubImage2D(W.TEXTURE_2D,O,Ft,be,Ge.width,Ge.height,Le,Ge.data):W.texSubImage2D(W.TEXTURE_2D,O,Ft,be,U,Y,Le,Cn,Ge);Mt.pixelStorei(W.UNPACK_ROW_LENGTH,zn),Mt.pixelStorei(W.UNPACK_IMAGE_HEIGHT,Be),Mt.pixelStorei(W.UNPACK_SKIP_PIXELS,Hs),Mt.pixelStorei(W.UNPACK_SKIP_ROWS,Pn),Mt.pixelStorei(W.UNPACK_SKIP_IMAGES,qa),O===0&&N.generateMipmaps===!0&&N.mipmapsAutoUpdate===!0&&W.generateMipmap(qt),Mt.unbindTexture()},this.initRenderTarget=function(M){Jt.get(M).__webglFramebuffer===void 0&&te.setupRenderTarget(M)},this.initTexture=function(M){M.isCubeTexture?te.setTextureCube(M,0):M.isData3DTexture?te.setTexture3D(M,0):M.isDataArrayTexture||M.isCompressedArrayTexture?te.setTexture2DArray(M,0):te.setTexture2D(M,0),Mt.unbindTexture()},this.resetState=function(){z=0,D=0,Q=null,Mt.reset(),wt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return pi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Ie._getDrawingBufferColorSpace(t),e.unpackColorSpace=Ie._getUnpackColorSpace()}};var Vc=class extends Ji{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let t=new Fi;t.deleteAttribute("uv");let e=new Nn({side:wn}),n=new Nn,s=new ha(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new Ne(t,e);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let o=new $s(t,n,6),a=new hn;a.position.set(-10.906,2.009,1.846),a.rotation.set(0,-.195,0),a.scale.set(2.328,7.905,4.651),a.updateMatrix(),o.setMatrixAt(0,a.matrix),a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),a.updateMatrix(),o.setMatrixAt(1,a.matrix),a.position.set(6.167,.857,7.803),a.rotation.set(0,.561,0),a.scale.set(3.927,6.285,3.687),a.updateMatrix(),o.setMatrixAt(2,a.matrix),a.position.set(-2.017,.018,6.124),a.rotation.set(0,.333,0),a.scale.set(2.002,4.566,2.064),a.updateMatrix(),o.setMatrixAt(3,a.matrix),a.position.set(2.291,-.756,-2.621),a.rotation.set(0,-.286,0),a.scale.set(1.546,1.552,1.496),a.updateMatrix(),o.setMatrixAt(4,a.matrix),a.position.set(-2.193,-.369,-5.547),a.rotation.set(0,.516,0),a.scale.set(3.875,3.487,2.986),a.updateMatrix(),o.setMatrixAt(5,a.matrix),this.add(o);let l=new Ne(t,Zr(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);let c=new Ne(t,Zr(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);let f=new Ne(t,Zr(17));f.position.set(14.904,12.198,-1.832),f.scale.set(.15,4.265,6.331),this.add(f);let u=new Ne(t,Zr(43));u.position.set(-.462,8.89,14.52),u.scale.set(4.38,5.441,.088),this.add(u);let h=new Ne(t,Zr(20));h.position.set(3.235,11.486,-12.541),h.scale.set(2.5,2,.1),this.add(h);let d=new Ne(t,Zr(100));d.position.set(0,20,0),d.scale.set(1,.1,1),this.add(d)}dispose(){let t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(let e of t)e.dispose()}};function Zr(i){return new ra({color:0,emissive:16777215,emissiveIntensity:i})}var li=(i,t,e)=>new V(i,t,e),Wp=new ve,Jr=1,Wc=i=>{Jr=i},As=(i,t)=>Math.max(t,Math.round(i*Jr)),vi=class{constructor(){this.parts=[],this.stack=[new Ue]}group({p:t=[0,0,0],r:e=[0,0,0],s:n=1},s){let r=new Ue().compose(li(...t),new cn().setFromEuler(new ri(...e)),Array.isArray(n)?li(...n):li(n,n,n));this.stack.push(this.stack.at(-1).clone().multiply(r)),s(),this.stack.pop()}add(t,e,n={}){let{m:s=0,r=.82,p:o=[0,0,0],rot:a=[0,0,0],s:l=1}=n,c=t.index?t:a1(t),f=new Ue().compose(li(...o),new cn().setFromEuler(new ri(...a)),Array.isArray(l)?li(...l):li(l,l,l)),u=this.stack.at(-1).clone().multiply(f);return c.applyMatrix4(u),this.parts.push({g:c,color:e,m:s,r,flip:u.determinant()<0}),this}ell(t,e,n,s,r){let o=new na(1,As(r?.w??14,5),As(r?.h??9,4));return o.scale(t,e,n),this.add(o,s,r)}box(t,e,n,s,r){return this.add(new Fi(t,e,n),s,r)}cyl(t,e,n,s,r){return this.add(new vs(t,e,n,As(r?.w??16,6),1,r?.open??!1),s,r)}torus(t,e,n,s){let r=new sa(t,e,Jr<1?4:Math.min(s?.tw??6,6),As(s?.w??22,10));return r.rotateX(Math.PI/2),this.add(r,n,s)}lathe(t,e,n={}){let s=new ea(t.map(([r,o])=>new yt(r,o)),As(n.w??24,12),n.a0??0,n.a??Math.PI*2);return this.add(s,e,n)}rod(t,e,n,s,r={}){let o=li(...t),a=li(...e),l=a.clone().sub(o),c=new vs(r.rt??n,n,l.length(),As(r.w??8,5));return c.applyQuaternion(new cn().setFromUnitVectors(li(0,1,0),l.clone().normalize())),c.translate((o.x+a.x)/2,(o.y+a.y)/2,(o.z+a.z)/2),this.add(c,s,r)}limb(t,e,n,s={}){let{sx:r=1,sy:o=1}=s,a=As(s.seg??8,3),l=As(s.ring??8,5),c=new Ys(t.map(m=>li(...m)),!1,"centripetal"),f=[],u=[],h=li(...s.up??[0,0,1]),d=m=>{let _=m*(e.length-1),x=Math.min(Math.floor(_),e.length-2),E=_-x,S=E*E*(3-2*E);return e[x]*(1-S)+e[x+1]*S},g=[],v=Jr<1?1:2;for(let m=-v;m<=a+v;m++){let _=Math.min(1,Math.max(0,m/a)),x=c.getPoint(_),E=c.getTangent(_).normalize(),S=E.clone().cross(h);S.lengthSq()<1e-4&&(S=E.clone().cross(li(1,0,0))),S.normalize();let P=S.clone().cross(E).normalize(),R=d(_);if(m<0){let p=-m/v*Math.PI/2;x.addScaledVector(E,-Math.sin(p)*R),R*=Math.max(Math.cos(p),.001)}if(m>a){let p=(m-a)/v*Math.PI/2;x.addScaledVector(E,Math.sin(p)*R),R*=Math.max(Math.cos(p),.001)}g.push(f.length/3);for(let p=0;p<l;p++){let y=p/l*Math.PI*2,T=x.clone().addScaledVector(S,Math.cos(y)*R*r).addScaledVector(P,Math.sin(y)*R*o);f.push(T.x,T.y,T.z)}}for(let m=0;m<g.length-1;m++)for(let _=0;_<l;_++){let x=g[m]+_,E=g[m]+(_+1)%l,S=g[m+1]+_,P=g[m+1]+(_+1)%l;u.push(x,E,S,E,P,S)}return this.add(qp(f,u),n,s)}cloth(t,e,n={}){let{folds:s=9,sx:r=1,sz:o=1,from:a=0,to:l=Math.PI*2,phase:c=0,back:f=0}=n,u=Math.max(16,Math.round((n.n??44)*Jr)),h=Math.abs(l-a-Math.PI*2)<1e-6,d=new Ys(t.map(([x,E,S=0])=>li(x,E,S)),!1,"centripetal"),g=Math.max(1,Math.round((n.rows??9)*Jr)),v=h?u:u+1,m=[],_=[];for(let x=0;x<=g;x++){let E=d.getPoint(x/g);for(let S=0;S<v;S++){let P=a+(l-a)*S/u,R=Math.sin(P*s+c)*.6+Math.sin(P*s*.5+1.7+c)*.4,p=E.x+R*Math.max(E.z,0);m.push(Math.sin(P)*p*r,E.y,Math.cos(P)*p*o-f*(1-x/g))}}for(let x=0;x<g;x++)for(let E=0;E<u;E++){let S=h?(E+1)%u:E+1,P=x*v+E,R=x*v+S,p=(x+1)*v+E,y=(x+1)*v+S;_.push(P,R,p,R,y,p)}return this.add(qp(m,_),e,n)}build(){let t=0,e=0;for(let{g:u}of this.parts)t+=u.attributes.position.count,e+=u.index.count;let n=new Float32Array(t*3),s=new Float32Array(t*3),r=new Float32Array(t*3),o=new Uint8Array(t*2),a=t>65535?new Uint32Array(e):new Uint16Array(e),l=0,c=0;for(let{g:u,color:h,m:d,r:g,flip:v}of this.parts){let m=u.attributes.position,_=u.attributes.normal,x=m.count;n.set(m.array,l*3),s.set(_.array,l*3),Wp.set(h);let{r:E,g:S,b:P}=Wp;for(let p=0;p<x;p++)r[(l+p)*3]=E,r[(l+p)*3+1]=S,r[(l+p)*3+2]=P,o[(l+p)*2]=d*255,o[(l+p)*2+1]=g*255;let R=u.index.array;for(let p=0;p<R.length;p+=3)a[c++]=R[p]+l,a[c++]=R[p+(v?2:1)]+l,a[c++]=R[p+(v?1:2)]+l;l+=x,u.dispose()}let f=new je;return f.setAttribute("position",new bn(n,3)),f.setAttribute("normal",new bn(s,3)),f.setAttribute("color",new bn(r,3)),f.setAttribute("mr",new bn(o,2,!0)),f.setIndex(new bn(a,1)),f.computeBoundingSphere(),f.computeBoundingBox(),f}};function qp(i,t){let e=new je;return e.setAttribute("position",new ge(i,3)),e.setIndex(t),e.computeVertexNormals(),e}function a1(i){let t=i.attributes.position.count;return i.setIndex([...Array(t).keys()]),i}function Xp(){let i=new Nn({vertexColors:!0,metalness:1,roughness:1,side:Yn});return i.onBeforeCompile=t=>{t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
attribute vec2 mr; varying vec2 vMR;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vMR = mr;`),t.fragmentShader=t.fragmentShader.replace("#include <common>",`#include <common>
varying vec2 vMR;`).replace("#include <roughnessmap_fragment>","float roughnessFactor = roughness * vMR.y;").replace("#include <metalnessmap_fragment>","float metalnessFactor = metalness * vMR.x;")},i}var Wn=Math.PI,$u="#b97f55",l1="#a56d45",Ta="#1d1410";function Qr(i,t,e,n=1){return i.lathe([[0,0],[e,0],[e,.035],[e-.02,.055],[e-.03,.07],[0,.07]],t.stone,{r:.65,w:36}),i.torus(e-.012,.016,t.ring,{m:.95,r:.28,p:[0,.045,0],w:40}),n>1&&(i.lathe([[0,.07],[e-.07,.07],[e-.075,.115],[e-.09,.125],[0,.125]],t.stone,{r:.65,w:36}),i.torus(e-.078,.011,t.ring,{m:.95,r:.28,p:[0,.1,0],w:40})),n>1?.125:.07}function c1(i,t,e,{z:n=0,s=1,beard:r=1,hair:o=!1}={}){i.group({p:[0,t,n],s},()=>{i.ell(.078,.096,.084,$u,{r:.6}),i.ell(.014,.024,.018,l1,{p:[0,-.005,.083],w:8,h:6,r:.6});for(let a of[-1,1])i.ell(.013,.009,.007,"#f3ece0",{p:[a*.032,.016,.074],w:8,h:6,r:.4}),i.ell(.0075,.0085,.006,"#120c08",{p:[a*.031,.016,.079],w:8,h:6,r:.3}),i.ell(.023,.006,.009,Ta,{p:[a*.032,.036,.075],rot:[0,0,a*.14],w:8,h:6});if(i.ell(.066,.052,.058,Ta,{p:[0,-.06,.03],w:16,h:10,r:.95}),i.limb([[0,-.07,.055],[0,-.11-.025*r,.062],[0,-.13-.05*r,.05]],[.045,.034,.008],Ta,{seg:5,ring:8,r:.95}),i.limb([[-.038,-.044,.07],[0,-.032,.086],[.038,-.044,.07]],[.004,.0105,.004],Ta,{seg:6,ring:6,r:.95}),o)for(let a of[-1,1])i.limb([[a*.07,.02,-.01],[a*.088,-.06,-.005],[a*.082,-.135,.012]],[.026,.034,.026],Ta,{seg:5,ring:8,r:.95})})}function $p(i,t,e,n,s,{cloth:r=t.cloth,bracer:o=t.metal,k:a=1}={}){i.limb([e,Aa(e,n,.55),n],[.05*a,.055*a,.05*a],r,{seg:6,ring:10,r:.88}),i.limb([n,Aa(n,s,.5),Aa(n,s,.8)],[.05*a,.046*a,.036*a],r,{seg:5,ring:10,r:.88}),i.limb([Aa(n,s,.68),Aa(n,s,.9)],[.0335*a,.03*a],o,{seg:3,ring:10,m:.9,r:.3}),i.ell(.029*a,.031*a,.029*a,$u,{p:s,w:10,h:8,r:.6})}var Aa=(i,t,e)=>i.map((n,s)=>n+(t[s]-n)*e);function h1(i,t,e,{k:n=1,plate:s=t.cloth,pm:r=.75}={}){if(i.lathe([[.108*n,0],[.116*n,.05],[.142*n,.13],[.15*n,.19],[.122*n,.235],[.06*n,.262],[.05*n,.29],[0,.29]],s,{p:[0,e,0],s:[1.12,1,.86],m:r,r:.5,w:22}),r)for(let[o,a]of[[.07,.121],[.1,.131],[.13,.142],[.16,.148],[.19,.15]])i.torus(a*n,.0055,t.steel,{p:[0,e+o,0],s:[1.12,1,.86],m:.8,r:.4,w:20,tw:4})}function u1(i,t,e,n){i.torus(n,.017,t.leather,{p:[0,e,0],s:[1.1,1,.9],r:.6,w:28}),i.box(.042,.04,.02,t.metal,{p:[0,e,n*.93],m:.95,r:.25})}function f1(i){let t=new vi,e=Qr(t,i,.4,2);return t.group({p:[0,e-.01,.02],s:1.2},()=>{t.group({p:[0,0,-.2]},()=>{t.box(.4,.62,.07,i.royal,{p:[0,.31,0],r:.7}),t.cyl(.215,.215,.07,i.royal,{p:[0,.68,0],rot:[Wn/2,0,0],w:32,r:.7});for(let n=0;n<=22;n++){let s=-.32+n/22*(Wn+.64);t.ell(.03,.03,.05,i.metal,{p:[Math.cos(s)*.222,.68+Math.sin(s)*.222,0],m:.95,r:.25,w:9,h:7})}for(let n of[-1,1])t.box(.05,.62,.09,i.metal,{p:[n*.205,.31,0],m:.95,r:.28}),t.ell(.036,.05,.036,i.metal,{p:[n*.205,.64,0],m:.95,r:.22,w:10,h:8});for(let n of[-1,1])t.add(Yp(.135,.02),i.metal,{p:[0,.66,n*.036-.01],m:.95,r:.25}),t.ell(.04,.04,.02,i.accent,{p:[0,.66,n*.052],r:.15,w:14,h:8});t.add(Yp(.085,.04),i.metal,{p:[0,.975,-.02],m:.95,r:.22})}),t.box(.4,.2,.32,i.royal,{p:[0,.12,-.02],r:.7});for(let n of[.03,.215])t.box(.42,.026,.34,i.metal,{p:[0,n,-.02],m:.95,r:.28});for(let n of[-1,1])t.box(.06,.035,.3,i.metal,{p:[n*.195,.4,-.03],m:.95,r:.28}),t.box(.035,.18,.035,i.metal,{p:[n*.195,.31,.1],m:.95,r:.28}),t.ell(.04,.04,.04,i.metal,{p:[n*.195,.41,.13],m:.95,r:.22,w:12,h:8});for(let n of[-1,1])t.limb([[n*.06,.27,-.05],[n*.085,.29,.1],[n*.085,.25,.18]],[.07,.07,.06],i.cloth,{seg:8,ring:10,r:.9}),t.limb([[n*.085,.25,.185],[n*.085,.13,.2],[n*.085,.05,.2]],[.06,.06,.07],i.cloth,{seg:7,ring:10,r:.9}),t.ell(.04,.03,.065,i.metal,{p:[n*.085,.03,.25],w:12,h:8,m:.8,r:.4});t.limb([[0,.28,.06],[0,.26,.18],[0,.1,.215]],[.07,.065,.06],i.cloth,{seg:8,ring:10,sx:1.5,r:.9}),t.group({p:[0,-.13,-.07]},()=>{h1(t,i,.36,{plate:i.cloth,pm:0}),t.box(.05,.2,.012,i.metal,{p:[0,.48,.126],rot:[-.1,0,0],m:.9,r:.35}),u1(t,i,.39,.12);for(let n of[-1,1])t.ell(.05,.035,.05,i.metal,{p:[n*.13,.575,0],m:.95,r:.25,w:12,h:8});$p(t,i,[-.15,.56,0],[-.21,.47,.05],[-.2,.575,.18],{k:1.08,bracer:i.accent}),$p(t,i,[.15,.56,0],[.21,.47,.05],[.2,.575,.18],{k:1.08,bracer:i.accent}),t.cyl(.045,.05,.07,$u,{p:[0,.655,.005],w:12,r:.6}),c1(t,.76,i,{z:.015,s:1.16,beard:1.2,hair:!0}),t.ell(.112,.112,.116,i.cloth,{p:[0,.835,-.01],w:20,h:12,r:.9}),t.cloth([[.17,.57,.014],[.15,.65,.012],[.128,.75,.006],[.112,.845,0]],i.cloth,{from:Wn*.4,to:Wn*1.6,folds:9,n:30,rows:6,r:.92});for(let[n,s]of[[.838,.115],[.876,.107]])t.torus(s,.02,i.metal,{p:[0,n,-.006],rot:[-.1,0,0],m:.95,r:.22,w:28});t.ell(.03,.04,.016,i.metal,{p:[0,.882,.122],rot:[-.15,0,0],m:.95,r:.22,w:12,h:8}),t.ell(.018,.025,.013,i.accent,{p:[0,.883,.132],rot:[-.15,0,0],r:.12,w:10,h:8})})}),t.build()}function d1(i){let t=new vi,e=Qr(t,i,.355,2),n=1.36/1590,s=([f,u])=>[f*n,u*n],r=i.cloth,o=i.metal,a=i.dark,l=[[0,0],[300,0],[322,50],[332,120],[318,190],[282,240],[290,262],[262,285],[222,322],[188,380],[165,430],[152,520],[142,640],[142,700],[150,755],[172,778],[160,800],[192,832],[240,878],[246,915],[226,955],[196,975],[196,1072],[0,1072]],c=f=>{for(let u=1;u<l.length;u++)if(l[u][1]>=f){let[h,d]=l[u-1],[g,v]=l[u];return h+(g-h)*(f-d)/Math.max(1,v-d)}return 0};return t.group({p:[0,e-.005,0]},()=>{t.lathe(l.map(s),r,{r:.45,w:48});for(let[u,h]of[[292,425],[605,760]])for(let d=0;d<16;d++){let g=d/16*Wn*2,v=[0,.5,1].map(m=>{let _=u+(h-u)*m,x=c(_)+4;return[Math.sin(g)*x*n,_*n,Math.cos(g)*x*n]});t.limb(v,[.006,.007,.006],r,{seg:6,ring:6,r:.45})}let f=(u,h,d)=>{t.lathe([[d,u],[d+6,u+6],[d+6,h-6],[d,h]].map(s),o,{m:.9,r:.32,w:40});for(let v of[u+10,h-10])t.torus((d+7)*n,.006,a,{p:[0,v*n,0],r:.6,w:40});let g=14;for(let v=0;v<g;v++){let m=(v+.5)/g*Wn*2,_=(d+7)*n;t.box(.03,.03,.006,a,{p:[Math.sin(m)*_,(u+h)/2*n,Math.cos(m)*_],rot:[0,m,Wn/4],r:.6}),t.ell(.008,.008,.004,o,{p:[Math.sin(m)*(_+.003),(u+h)/2*n,Math.cos(m)*(_+.003)],rot:[0,m,0],m:.9,r:.3,w:6,h:5})}};f(430,600,166),f(975,1072,200),t.torus(212*n,.011,o,{p:[0,975*n,0],m:.9,r:.3,w:40}),t.torus(212*n,.011,o,{p:[0,1072*n,0],m:.9,r:.3,w:40}),t.lathe([[196,1070],[205,1130],[228,1220],[262,1300],[290,1350],[270,1356],[0,1300]].map(s),r,{r:.45,w:48});for(let u=0;u<8;u++){let h=u/8*Wn*2,d=Math.sin(h),g=Math.cos(h),v=(m,_)=>[d*m*n,_*n,g*m*n];t.limb([v(204,1090),v(232,1200),v(275,1300),v(315,1365),v(345,1385),v(352,1360)],[.05,.075,.078,.06,.03,.008],r,{sx:1,sy:.32,seg:14,ring:12,up:[d,0,g],r:.45}),t.limb([v(222,1120),v(250,1215),v(282,1295),v(305,1330)],[.012,.02,.016,.004],i.cloth2,{sx:1,sy:.5,seg:8,ring:8,up:[d,0,g],r:.5});for(let m of[-1,1]){let _=h+m*.14;t.ell(.014,.022,.008,i.cloth2,{p:[Math.sin(_)*262*n,1230*n,Math.cos(_)*262*n],rot:[0,_,m*.5],r:.5,w:8,h:6})}}t.ell(180*n,150*n,180*n,r,{p:[0,1300*n,0],r:.45,w:24,h:14});for(let u=0;u<8;u++){let h=u/8*Wn*2;t.limb([[0,1440*n,0],[Math.sin(h)*45*n,1455*n,Math.cos(h)*45*n],[Math.sin(h)*75*n,1440*n,Math.cos(h)*75*n]],[.012,.014,.003],o,{sx:1,sy:.4,seg:5,ring:7,up:[0,1,0],m:.9,r:.3})}t.lathe([[0,1430],[40,1440],[30,1475],[20,1500],[0,1505]].map(s),o,{m:.9,r:.3,w:20}),t.ell(36*n,36*n,36*n,"#f6f1e6",{p:[0,1540*n,0],m:.1,r:.15,w:18,h:14}),t.ell(9*n,14*n,9*n,o,{p:[0,1582*n,0],m:.95,r:.25,w:8,h:6})}),t.build()}function Yp(i,t){let e=new gi;for(let n=0;n<16;n++){let s=n/16*Wn*2+Wn/2,r=n%2?i*.62:i;n?e.lineTo(Math.cos(s)*r,Math.sin(s)*r):e.moveTo(Math.cos(s)*r,Math.sin(s)*r)}return e.closePath(),new ys(e,{depth:t,bevelEnabled:!1})}var p1={w:{cloth:"#efe5cf",cloth2:"#d9c6a0",metal:"#c9a04a",dark:"#5a4630",stone:"#efe5cf",ring:"#c9a04a",accent:"#c9a04a",steel:"#c9a04a",leather:"#5a4630",royal:"#efe5cf"},b:{cloth:"#2c241f",cloth2:"#463830",metal:"#b88c3e",dark:"#120d0a",stone:"#2c241f",ring:"#b88c3e",accent:"#b88c3e",steel:"#b88c3e",leather:"#120d0a",royal:"#2c241f"}};function Kp(i,t,e,n,s){i.lathe([[s,e],[s+.006,e+.006],[s+.006,n-.006],[s,n]],t.metal,{m:.9,r:.32,w:40});for(let a of[e+.009,n-.009])i.torus(s+.007,.005,t.dark,{p:[0,a,0],r:.6,w:40});let r=12,o=s+.007;for(let a=0;a<r;a++){let l=(a+.5)/r*Wn*2;i.box(.024,.024,.005,t.dark,{p:[Math.sin(l)*o,(e+n)/2,Math.cos(l)*o],rot:[0,l,Wn/4],r:.6})}}function m1(i){let t=new vi,e=Qr(t,i,.29,1);return t.group({p:[0,e-.005,0],s:1.08},()=>{t.lathe([[0,0],[.235,0],[.24,.035],[.225,.085],[.18,.13],[.135,.17],[.105,.24],[.088,.34],[.084,.41],[.13,.43],[.142,.45],[.125,.475],[.075,.49],[0,.49]],i.cloth,{r:.45,w:40}),t.torus(.143,.011,i.metal,{p:[0,.45,0],m:.9,r:.3,w:36}),t.ell(.118,.118,.118,i.cloth,{p:[0,.595,0],r:.45,w:26,h:18})}),t.build()}function g1(i){let t=new vi,e=Qr(t,i,.34,2);return t.group({p:[0,e-.005,0]},()=>{t.lathe([[0,0],[.29,0],[.295,.04],[.272,.1],[.225,.15],[.198,.21],[.186,.5],[.196,.56],[.236,.6],[.246,.65],[.246,.78],[.19,.78],[.19,.74],[0,.74]],i.cloth,{r:.45,w:44}),Kp(t,i,.28,.38,.192),t.torus(.25,.01,i.metal,{p:[0,.655,0],m:.9,r:.3,w:40});for(let n=0;n<6;n++){let s=n/6*Wn*2;t.box(.15,.13,.058,i.cloth,{p:[Math.sin(s)*.218,.835,Math.cos(s)*.218],rot:[0,s,0],r:.45})}}),t.build()}function _1(i){let t=new vi,e=Qr(t,i,.33,2);return t.group({p:[0,e-.005,0]},()=>{t.lathe([[0,0],[.28,0],[.285,.04],[.262,.1],[.205,.16],[.155,.22],[.115,.35],[.098,.5],[.092,.6],[.15,.63],[.16,.66],[.12,.69],[.095,.7],[0,.7]],i.cloth,{r:.45,w:44}),Kp(t,i,.36,.45,.108),t.torus(.161,.01,i.metal,{p:[0,.645,0],m:.9,r:.3,w:36}),t.lathe([[0,.69],[.1,.71],[.132,.79],[.13,.88],[.1,.97],[.05,1.03],[0,1.05]],i.cloth,{r:.45,w:36}),t.box(.018,.2,.05,i.dark,{p:[.012,.88,.108],rot:[-.15,0,.62],r:.6}),t.torus(.035,.008,i.metal,{p:[0,1.05,0],m:.9,r:.3,w:20}),t.ell(.042,.042,.042,i.cloth,{p:[0,1.09,0],r:.45,w:16,h:12})}),t.build()}function x1(i){let t=new vi,e=Qr(t,i,.34,2);return t.group({p:[0,e-.005,-.01]},()=>{let n=i.cloth,s=i.cloth2,r=i.metal,o=i.dark;t.lathe([[0,0],[.285,0],[.29,.04],[.262,.1],[.22,.145],[.205,.19],[0,.19]],n,{r:.45,w:44}),t.torus(.21,.01,r,{p:[0,.18,0],m:.9,r:.3,w:36}),t.limb([[0,.18,-.04],[0,.36,-.05],[0,.54,-.03],[0,.7,-.02],[0,.8,-.03]],[.165,.14,.118,.1,.09],n,{seg:14,ring:18,sx:.64,up:[0,0,1],r:.45}),t.limb([[0,.2,.05],[0,.33,.1],[0,.47,.085],[0,.58,.04]],[.13,.115,.085,.06],n,{seg:10,ring:16,sx:.7,up:[0,0,1],r:.45}),t.limb([[0,.84,-.05],[0,.83,.04],[0,.78,.12],[0,.71,.2],[0,.665,.255]],[.082,.088,.074,.06,.052],n,{seg:14,ring:16,sx:.78,up:[0,1,0],r:.45}),t.ell(.07,.085,.075,n,{p:[0,.735,.045],r:.45}),t.ell(.056,.05,.042,n,{p:[0,.66,.272],r:.45,w:16,h:12}),t.box(.075,.006,.05,o,{p:[0,.638,.262],rot:[-.35,0,0],r:.6});for(let a of[-1,1])t.ell(.011,.014,.009,o,{p:[a*.024,.68,.302],rot:[-.5,0,0],w:8,h:6,r:.4}),t.ell(.017,.015,.01,o,{p:[a*.062,.79,.085],w:10,h:8,r:.25}),t.ell(.006,.006,.004,"#f6f0e2",{p:[a*.071,.796,.089],w:6,h:5,r:.2}),t.limb([[a*.032,.88,-.05],[a*.04,.94,-.045],[a*.033,.995,-.03]],[.028,.021,.003],n,{seg:7,ring:10,sx:.55,up:[0,0,1],r:.45}),t.limb([[a*.052,.69,.225],[a*.062,.75,.13],[a*.066,.83,0]],[.007,.007,.007],r,{seg:8,ring:6,m:.9,r:.3});t.torus(.058,.008,r,{p:[0,.675,.232],rot:[1.25,0,0],s:[.85,1,1.05],m:.9,r:.3,w:24}),t.torus(.072,.007,r,{p:[0,.86,-.005],rot:[-.25,0,0],s:[.82,1,1],m:.9,r:.3,w:24}),t.limb([[0,.89,-.03],[0,.9,.03],[0,.86,.07]],[.03,.028,.006],s,{seg:6,ring:8,sx:.9,r:.5});for(let a=0;a<10;a++){let l=a/9,c=.86-l*.6,f=-.085-Math.sin(l*Wn)*.05-l*.03,u=a%2?1:-1;t.limb([[u*.012,c,f+.02],[u*.03,c-.03,f-.04],[u*.02,c-.085,f-.05]],[.038,.032,.006],s,{seg:6,ring:9,sx:.8,r:.5})}}),t.build()}var v1={p:m1,r:g1,n:x1,b:_1,q:d1,k:f1},Yu={p:0,r:.39,n:1.2,b:0,q:0,k:0},ci={p:"\u0627\u0644\u062C\u0646\u062F\u064A",r:"\u0627\u0644\u0642\u0644\u0639\u0629",n:"\u0627\u0644\u062D\u0635\u0627\u0646",b:"\u0627\u0644\u0641\u064A\u0644",q:"\u0627\u0644\u0648\u0632\u064A\u0631",k:"\u0627\u0644\u0645\u0644\u0643"};function Ra(i){let t={};for(let e of"prnbqk")t[e]=v1[e](p1[i]);return t}var y1="#3c6a5b",M1="#e9dcbe",S1="#d3a043";var Zp=4,vn=i=>new V(i.charCodeAt(0)-97-3.5,0,3.5-(+i[1]-1)),Jp=i=>{let t=Math.floor(i.x+Zp),e=Math.floor(Zp-i.z);return t<0||t>7||e<0||e>7?null:"abcdefgh"[t]+(e+1)},Zn=i=>i<.5?4*i*i*i:1-(-2*i+2)**3/2;function Qp(i){return()=>(i=i*16807%2147483647)/2147483647}function jr(i,t){let e=document.createElement("canvas");return e.width=i,e.height=t,[e,e.getContext("2d")]}function qc(i,t){let e=new Wo(i);return e.colorSpace=Hn,e.anisotropy=8,t&&(e.wrapS=e.wrapT=Lr,e.repeat.set(...t)),e}function b1(){let[e,n]=jr(1536,1536),s=Qp(77);for(let r=0;r<8;r++)for(let o=0;o<8;o++){let a=(r+o)%2===0,l=r*192,c=o*192;n.save(),n.beginPath(),n.rect(l,c,192,192),n.clip(),n.fillStyle=a?M1:y1,n.fillRect(l,c,192,192);for(let f=0;f<5;f++){let u=l+s()*192,h=c+s()*192,d=n.createRadialGradient(u,h,4,u,h,192*(.4+s()*.5)),g=.05+s()*.1;d.addColorStop(0,s()>.5?a?`rgba(255,250,236,${g*2})`:`rgba(120,168,146,${g})`:a?`rgba(190,160,110,${g})`:`rgba(14,44,38,${g*1.6})`),d.addColorStop(1,"rgba(0,0,0,0)"),n.fillStyle=d,n.fillRect(l,c,192,192)}for(let f=0;f<4;f++){let u=l+s()*192,h=c+(s()>.5?0:s()*192),d=s()*6.3;n.beginPath(),n.moveTo(u,h);for(let g=0;g<14;g++)d+=(s()-.5)*.9,u+=Math.cos(d)*192*.09,h+=Math.sin(d)*192*.09,n.lineTo(u,h);n.strokeStyle=a?`rgba(150,118,70,${.08+s()*.14})`:`rgba(205,226,210,${.07+s()*.17})`,n.lineWidth=.8+s()*2,n.stroke()}n.restore()}n.strokeStyle="rgba(196,146,58,.85)",n.lineWidth=3;for(let r=0;r<=8;r++)n.beginPath(),n.moveTo(r*192,0),n.lineTo(r*192,1536),n.moveTo(0,r*192),n.lineTo(1536,r*192),n.stroke();return qc(e)}function w1(){let[e,n]=jr(1024,128);n.fillStyle="#173b36",n.fillRect(0,0,1024,128);let s=(l,c)=>Math.sin(c*Math.PI*2*4+l)*25,r=(l,c,f,u)=>c.forEach((h,d)=>{n.strokeStyle=h,n.lineWidth=24-d*8,n.lineCap="butt",n.beginPath();for(let g=f;g<=u;g+=2){let v=64+s(l,g/1024);g===f?n.moveTo(g,v):n.lineTo(g,v)}n.stroke()}),o=["#0e2623","#d3a043","#f2e3bb"],a=["#0e2623","#a5322c","#e8b98a"];r(0,o,0,1024),r(Math.PI,a,0,1024);for(let l=0;l<8;l+=2){let c=(l+0)*1024/8;r(0,o,Math.max(0,c-30),c+30)}r(0,o,994,1024);for(let l=0;l<8;l++)n.fillStyle="#f2e3bb",n.beginPath(),n.arc((l+.5)*1024/8,128/2,6,0,7),n.fill();for(let l of[5,111])n.fillStyle="#d3a043",n.fillRect(0,l,1024,12);for(let l=0;l<1024;l+=24)n.fillStyle="#f2e3bb",n.fillRect(l,5,12,12),n.fillRect(l+12,111,12,12);n.strokeStyle="rgba(20,18,12,.22)",n.lineWidth=1,n.beginPath();for(let l=0;l<=1024;l+=6)n.moveTo(l,0),n.lineTo(l,128);for(let l=0;l<=128;l+=6)n.moveTo(0,l),n.lineTo(1024,l);return n.stroke(),e}function E1(){let[t,e]=jr(1024,1024),n=Qp(31);e.fillStyle="#b79c69",e.fillRect(0,0,1024,1024);let s=4,r=1024/s;for(let o=0;o<s;o++){let a=-(o%2)*110,l=[300,212,300,212,300];for(let c of l){let f=70+n()*7,u=34+n()*6;for(let h of[0,1024])e.fillStyle=`hsl(39 ${u}% ${f}%)`,e.fillRect(a+3+h,o*r+3,c-6,r-6);a+=c}}for(let o=0;o<5200;o++){e.fillStyle=n()>.5?`rgba(255,246,220,${n()*.12})`:`rgba(110,82,40,${n()*.1})`;let a=1+n()*5;e.fillRect(n()*1024,n()*1024,a,a)}return t}function T1(){let i=new vi,t="#d8c294",e="#c3a871",n="#a65a3e",s="#4b3a27",r=9,o=2.5,a=1.75,l=.86;i.box(r*o+2,.24,1.5,e,{p:[0,.12,.1]}),i.box(r*o+2,4,.1,s,{p:[0,2,-1.7],r:1});let c=new gi,f=r*o/2;c.moveTo(-f-1,a),c.lineTo(f+1,a),c.lineTo(f+1,4.1),c.lineTo(-f-1,4.1),c.closePath();for(let u=0;u<r;u++){let h=(u-(r-1)/2)*o,d=a+.42,g=.42,v=new Ks;v.moveTo(h-.8,a+.001),v.absarc(h,d,l,Math.PI+g,-g,!0),v.lineTo(h+.8,a+.001),v.closePath(),c.holes.push(v);for(let m=0;m<17;m++){let _=-g+m/16*(Math.PI+2*g);i.box(.36,.176,.08,m%2?n:"#e7d8b4",{p:[h+Math.cos(_)*(l+.17),d+Math.sin(_)*(l+.17),.33],rot:[0,0,_],r:.8})}}i.add(new ys(c,{depth:.6,bevelEnabled:!1,curveSegments:20}),t,{p:[0,0,-.28],r:.9});for(let u=0;u<=r;u++){let h=(u-r/2)*o;i.cyl(.155,.175,1.25,"#e9dfc8",{p:[h,.9,0],w:18,r:.45}),i.box(.46,.16,.5,e,{p:[h,.3,0]}),i.lathe([[.16,0],[.2,.05],[.17,.1],[.25,.24],[.3,.28],[0,.28]],"#e2c98c",{p:[h,1.47,0],r:.6,w:14}),i.ell(.14,.14,.05,S1,{p:[h,3.25,.33],m:.6,r:.4})}i.box(r*o+2.1,.14,.78,e,{p:[0,3.98,.02]});for(let u=0;u<34;u++){let h=(u-16.5)*.72;i.box(.56,.18,.3,t,{p:[h,4.14,.15]}),i.box(.37,.18,.3,t,{p:[h,4.31,.15]}),i.box(.18,.18,.3,t,{p:[h,4.48,.15]})}return i.build()}function Ku(i,t,e=8){let n=new gi;for(let s=0;s<e*2;s++){let r=s/(e*2)*Math.PI*2,o=s%2?t:i;s?n.lineTo(Math.cos(r)*o,Math.sin(r)*o):n.moveTo(Math.cos(r)*o,Math.sin(r)*o)}return n.closePath(),n}function jp(i,{onTap:t,onLand:e,onView:n,onGrab:s,onDrop:r,onLite:o,light:a=!1,auto:l=!0}={}){let c=new zc({canvas:i,antialias:!0,alpha:!0,powerPreference:"high-performance"});c.toneMapping=da,c.toneMappingExposure=.96,c.shadowMap.enabled=!0,c.shadowMap.autoUpdate=!1;let f=Math.min(window.devicePixelRatio||1,a?1.25:2),u=new Ji,h=new Yr(c);u.environment=h.fromScene(new Vc,.04).texture,u.environmentIntensity=.5,h.dispose();let d=new Sn(30,1,.5,80),g=new Ei;u.add(g);let v=new Qs("#ffedcb",2.35);v.position.set(-5.5,9,4.5),v.castShadow=!0,v.shadow.mapSize.setScalar(a?1024:2048),Object.assign(v.shadow.camera,{left:-7,right:7,top:7,bottom:-7,near:1,far:26}),v.shadow.bias=-4e-4,v.shadow.normalBias=.018,v.shadow.radius=3,g.add(v,v.target);let m=Xp(),_=new Ne(new _i(8,8).rotateX(-Math.PI/2),new Nn({map:b1(),roughness:.34,metalness:0}));_.receiveShadow=!0,u.add(_);let x=w1(),E=.62;for(let G=0;G<4;G++){let tt=8+E*2,lt=new je,pt=4,dt=4+E;lt.setAttribute("position",new ge([-pt,0,pt,pt,0,pt,-dt,0,dt,dt,0,dt],3)),lt.setAttribute("normal",new ge([0,1,0,0,1,0,0,1,0,0,1,0],3)),lt.setAttribute("uv",new ge([E/tt*2,1,(tt-E)/tt*2,1,0,0,2,0],2)),lt.setIndex([0,2,1,1,2,3]);let gt=new Ne(lt,new Nn({map:qc(x,[1,1]),roughness:.5}));gt.rotation.y=G*Math.PI/2,gt.receiveShadow=!0,u.add(gt)}let S=new vi,P=(4+E)*2;S.box(P+.02,.3,P+.02,"#cdb582",{p:[0,-.16,0]}).box(P+.1,.05,P+.1,"#d3a043",{p:[0,-.05,0],m:.7,r:.35}).box(P+.7,.16,P+.7,"#c0a56f",{p:[0,-.38,0]});let R=new Ne(S.build(),m);R.position.y=-.003,R.receiveShadow=R.castShadow=!0,u.add(R);let p=new Ne(new _i(60,60).rotateX(-Math.PI/2),new Nn({map:qc(E1(),[9,9]),roughness:.95}));p.position.y=-.46,p.receiveShadow=!0,g.add(p);let y=new Ne(T1(),m);y.position.set(0,-.46,-8.6),y.scale.setScalar(1.12),g.add(y),u.background=new ve("#a9c4c4"),u.fog=new Oo("#d9c9a2",22,60);let T=new Ei;u.add(T);function w(G,tt,lt,pt,dt,gt=0,Vt=.3){G.rotateX(-Math.PI/2);for(let Wt of Vt?[!1,!0]:[!1]){let Ht=new Ne(G,new _s({color:tt,transparent:!0,opacity:Wt?lt*Vt:lt,depthWrite:!1,toneMapped:!1,side:Yn,polygonOffset:!Wt,polygonOffsetFactor:-2,depthFunc:Wt?Ir:ms}));Ht.position.set(dt.x,pt,dt.z),Ht.rotation.y=gt,Ht.renderOrder=(Wt?5:1)+T.children.length*.001,T.add(Ht)}}let C=()=>new _i(.97,.97),F=(G=1)=>{let tt=new gi;return[[0,.27],[.27,-.03],[.27,-.2],[0,.09],[-.27,-.2],[-.27,-.03]].forEach(([lt,pt],dt)=>dt?tt.lineTo(lt*G,pt*G):tt.moveTo(lt*G,pt*G)),tt.closePath(),new Ms(tt)};function q({last:G=[],sel:tt=null,moves:lt=[],caps:pt=[],check:dt=null}){for(let gt of[...T.children])T.remove(gt),gt.geometry.dispose(),gt.material.dispose();for(let gt of G)gt&&w(C(),"#e0a93a",.42,.004,vn(gt),0,0);if(G[0]&&!tt){let gt=vn(G[0]),Vt=vn(G[1]),Wt=Vt.x-gt.x,Ht=Vt.z-gt.z,Qt=Math.hypot(Wt,Ht),de=Math.atan2(-Wt,-Ht);for(let[xe,M,N,$]of[[.2,"#2a1c06",.45,.0045],[.12,"#fff3cf",.95,.0055]]){let H=new gi,A=Qt-.36,O=A-.3-xe*.3,U=xe/2,Y=.2+xe*.45;[[-U,.12],[-U,O],[-Y,O],[0,A+xe*.25],[Y,O],[U,O],[U,.12]].forEach(([et,_t],Zt)=>Zt?H.lineTo(et,_t):H.moveTo(et,_t)),H.closePath(),w(new Ms(H),M,N,$,gt,de,M==="#fff3cf"?.3:0)}}if(dt&&w(C(),"#c4291f",.78,.005,vn(dt),0,0),tt){let gt=vn(tt);w(C(),"#ffcf5c",.85,.006,gt,0,0);let Vt=new Map;for(let Wt of[...lt,...pt]){let Ht=vn(Wt),Qt=Ht.x-gt.x,de=Ht.z-gt.z,xe=!Qt||!de||Math.abs(Qt)===Math.abs(de),M=Math.atan2(-Qt,-de),N=Math.hypot(Qt,de);if(xe){let $=M.toFixed(2),H=Vt.get($);(!H||H.len<N)&&Vt.set($,{yaw:M,len:N})}pt.includes(Wt)?(w(C(),"#c4291f",.42,.006,Ht,0,.25),w(new zr(.395,.485,40),"#e8402f",1,.01,Ht,0,.6)):xe?(w(F(1.2),"#2e2008",.6,.009,Ht,M,0),w(F(),"#ffd772",1,.011,Ht,M,.45)):(w(new Ms(Ku(.27,.18)),"#2e2008",.6,.009,Ht,0,0),w(new Ms(Ku(.23,.148)),"#ffd772",1,.011,Ht,0,.45))}for(let{yaw:Wt,len:Ht}of Vt.values()){let Qt=new _i(.075,Ht-.42);Qt.translate(0,(Ht+.42)/2,0);let de=new _i(.13,Ht-.42);de.translate(0,(Ht+.42)/2,0),w(de,"#2e2008",.5,.007,gt,Wt,0),w(Qt,"#ffd772",.95,.008,gt,Wt,.3)}}Z=tt,Ae()}let I={az:0,el:.95,zoom:1,side:0,top:!1,inset:{t:70,b:150,l:0,r:0}};a&&Wc(.55);let B={w:Ra("w"),b:Ra("b")},z=new Map,D=new Set,Q=[],Z=null,nt={},ut=new vs(.445,.46,.12,48).translate(0,.06,0),Lt=new $o(.44,48).rotateX(-Math.PI/2).translate(0,.1215,0),Ot={w:new Nn({color:"#c09a48",roughness:.35,metalness:.7}),b:new Nn({color:"#a8803a",roughness:.35,metalness:.7})},it=(G,tt)=>{let lt=new Ne(B[tt][G],m);lt.castShadow=lt.receiveShadow=!0,lt.userData={t:G,c:tt},lt.layers.set(1);let pt=new Ei,dt=new Ne(ut,Ot[tt]),gt=new Ne(Lt,nt[tt+G]);dt.castShadow=!0;for(let Vt of[dt,gt])Vt.layers.set(2),pt.add(Vt);return lt.add(pt),lt.userData.coin=pt,lt.rotation.y=(tt==="w"?Math.PI:0)+Yu[G]*(tt==="w"?-1:1),pt.rotation.y=-lt.rotation.y+I.side,u.add(lt),lt},Rt=G=>{u.remove(G),D.delete(G)},Pt=(G,tt,lt,pt)=>Q.push({t0:performance.now()+tt,dur:G,step:lt,done:pt}),Xt=G=>(G.userData.c==="w"?Math.PI:0)+Yu[G.userData.t]*(G.userData.c==="w"?-1:1),It=matchMedia("(prefers-reduced-motion: reduce)").matches;function Yt(G,tt,{arc:lt=.16,dur:pt=430,delay:dt=0,done:gt}={}){let Vt=G.position.clone(),Wt=vn(tt),Ht=G.rotation.x||G.rotation.z?[G.rotation.x,G.rotation.z]:null,Qt=pt+Math.min(Vt.distanceTo(Wt),7)*38;return Pt(Qt,dt,de=>{let xe=Zn(de);G.position.lerpVectors(Vt,Wt,xe),G.position.y=Vt.y*(1-xe)+Math.sin(Math.PI*xe)*lt,Ht&&G.rotation.set(Ht[0]*(1-xe),G.rotation.y,Ht[1]*(1-xe))},()=>{G.position.copy(Wt),G.rotation.set(0,Xt(G),0),gt?.()}),Qt+dt}let Fe=(G,tt,lt)=>G+(tt-G)*lt,Dt=(G,tt,lt)=>Math.min(1,Math.max(0,(G-tt)/(lt-tt))),_e={p:{dur:760,hit:.62,f(G,tt,lt){let pt=Zn(Dt(tt,0,.42)),dt=Dt(tt,.42,.5),gt=Dt(tt,.5,.62),Vt=Zn(Dt(tt,.74,1));lt.go(G,pt*.93-dt*.12+gt*.24*(1-Vt),Math.abs(Math.sin(pt*9))*.05),lt.tip(G,-.14*dt*(1-gt)+.42*gt*(1-Vt)),lt.end(G,Vt)}},r:{dur:820,hit:.6,f(G,tt,lt){let pt=Dt(tt,0,.22),dt=Dt(tt,.22,.6)**2,gt=Zn(Dt(tt,.66,1));lt.go(G,-.12*pt*(1-dt)+dt*1.06,0),lt.tip(G,-.16*pt*(1-dt)+.2*dt*(1-gt)),G.position.x+=Math.sin(tt*95)*.018*dt*(1-gt),lt.end(G,gt)}},n:{dur:800,hit:.6,f(G,tt,lt){let pt=Dt(tt,0,.16),dt=Dt(tt,.16,.7),gt=Dt(tt,.7,1);lt.go(G,Zn(dt)*lt.full,Math.sin(Math.PI*dt)*1.5+Math.sin(Math.PI*gt)*.12),lt.tip(G,-.3*pt*(1-dt)*1.2+Math.sin(dt*Math.PI*2-.4)*-.3*(dt>0&&dt<1)),lt.end(G,gt)}},b:{dur:950,hit:.64,f(G,tt,lt){let pt=Zn(Dt(tt,0,.6)),dt=Dt(tt,.5,.64),gt=Zn(Dt(tt,.72,1));lt.go(G,pt,Math.abs(Math.sin(pt*11))*.07),G.rotation.z=Math.sin(pt*11)*.09*(1-gt),lt.tip(G,(-.34*Math.sin(Math.PI*dt)+.2*dt)*(1-gt)),lt.end(G,gt)}},q:{dur:780,hit:.6,f(G,tt,lt){let pt=Zn(Dt(tt,0,.5)),dt=Zn(Dt(tt,.4,.78)),gt=Zn(Dt(tt,.7,1));lt.go(G,pt,Math.sin(Math.PI*pt)*.1),G.rotation.y=lt.y0-dt*Math.PI*2,lt.tip(G,.16*Math.sin(Math.PI*dt)),lt.end(G,gt)}},k:{dur:900,hit:.62,f(G,tt,lt){let pt=Zn(Dt(tt,0,.55)),dt=Zn(Dt(tt,.72,1));lt.go(G,pt,Math.sin(Math.PI*pt)*.34),lt.tip(G,.22*Dt(tt,.5,.62)*(1-dt)),lt.end(G,dt)}}};function Se(G,tt,lt){let pt=G.position.clone(),dt=vn(tt),gt=dt.clone().sub(pt).setY(0),Vt=gt.length()||1,Wt=gt.clone().divideScalar(Vt),Ht=Math.max(.02,Vt-.62),Qt=Xt(G),de=_e[G.userData.t],xe=new V(Wt.z,0,-Wt.x),M=new cn,N=new cn,$=new V(0,1,0),H=!1,A={y0:Qt,full:Vt/Ht,go(U,Y,et){U.position.set(pt.x+Wt.x*Ht*Y,Math.max(0,et),pt.z+Wt.z*Ht*Y),U.rotation.set(0,Qt,0)},tip(U,Y){M.setFromAxisAngle($,U.rotation.y),U.rotation.z&&(N.setFromAxisAngle(Wt,U.rotation.z),M.premultiply(N)),N.setFromAxisAngle(xe,Y),U.quaternion.copy(M.premultiply(N))},end(U,Y){Y>0&&(U.position.x=Fe(U.position.x,dt.x,Y),U.position.z=Fe(U.position.z,dt.z,Y))}},O=de.dur+Math.min(Vt,7)*45;return Pt(O,0,U=>{de.f(G,U,A),!H&&U>=de.hit&&(H=!0,lt(Wt))},()=>{G.position.copy(dt),G.rotation.set(0,Qt,0)}),O}let ht=new ia(.055),Et=["#e9d6a6","#d8a63f","#b79c69"].map(G=>new _s({color:G,transparent:!0}));function Tt(G,tt,lt=a?7:14){for(let pt=0;pt<lt;pt++){let dt=new Ne(ht,Et[pt%3]),gt=Math.random()*6.28,Vt=.5+Math.random()*.9,Wt=.5+Math.random()*.8,Ht=[G.x+tt.x*.5*Vt+Math.cos(gt)*.55*Vt,G.z+tt.z*.5*Vt+Math.sin(gt)*.55*Vt];u.add(dt),Pt(420+Math.random()*260,0,Qt=>{dt.position.set(Fe(G.x,Ht[0],Qt),.35+Math.sin(Math.PI*Math.min(1,Qt*1.1))*Wt*.6-Qt*.3,Fe(G.z,Ht[1],Qt)),dt.rotation.set(Qt*9,Qt*7,0),dt.scale.setScalar(1.3*(1-Qt*Qt))},()=>u.remove(dt))}}function Ut(G,tt,lt=0){let pt=G.position.clone(),dt=G.quaternion.clone(),gt=new cn,Vt=new V(tt.z,0,-tt.x);Pt(620,lt,Wt=>{let Ht=1-(1-Math.min(1,Wt*1.5))**2,Qt=Math.max(0,Wt-.55)/.45;G.position.set(pt.x+tt.x*.55*Ht,pt.y+Math.sin(Math.PI*Math.min(1,Wt*1.5))*.22-Qt*.5,pt.z+tt.z*.55*Ht),G.quaternion.copy(dt).premultiply(gt.setFromAxisAngle(Vt,1.5*Ht)),G.scale.setScalar(Math.max(.001,1-Qt*Qt))},()=>Rt(G))}function Ct(G,{animate:tt=!0}={}){let lt=new Map(Object.entries(G)),pt=[];for(let[M,N]of z){let $=lt.get(M);$&&$.t===N.userData.t&&$.c===N.userData.c?lt.delete(M):pt.push([M,N])}for(let[M]of pt)z.delete(M);le();let dt=lt.size>3,gt=new Set,Vt=0,Wt=0,Ht=!1,Qt=[];for(let[M,N]of lt){let $=vn(M),H=null,A=1e9;for(let[,U]of pt)if(!gt.has(U)&&U.userData.t===N.t&&U.userData.c===N.c){let Y=U.position.distanceTo($);Y<A&&(A=Y,H=U)}let O=!1;if(!H&&!dt)for(let[,U]of pt)!gt.has(U)&&U.userData.t==="p"&&U.userData.c===N.c&&(H=U,O=!0);H&&gt.add(H),Qt.push({sq:M,w:N,m:H,promo:O})}let de=pt.filter(([,M])=>!gt.has(M)).map(([,M])=>M),xe=!1;for(let{sq:M,w:N,m:$,promo:H}of Qt){if(!tt){$&&Rt($);let Y=it(N.t,N.c);Y.position.copy(vn(M)),z.set(M,Y);continue}if(!$){let Y=it(N.t,N.c);Y.position.copy(vn(M)),Y.scale.setScalar(.001),z.set(M,Y),Pt(380,dt?Wt++*18:0,et=>Y.scale.setScalar(Math.max(.001,Zn(et))));continue}let A=!dt&&!Mt&&!It&&de.length===1&&de[0].userData.c!==N.c&&!xe?de[0]:null,O=dt?{arc:.9,dur:600,delay:Wt++*18}:{arc:N.t==="n"?1.15:.16},U=null;if(H){let Y=it(N.t,N.c);Y.position.copy(vn(M)),Y.visible=!1,z.set(M,Y),D.add($),U=()=>{Rt($),Y.visible=!0,Y.scale.setScalar(.6),Pt(320,0,et=>Y.scale.setScalar(.6+.4*Zn(et)))}}else z.set(M,$);if(A&&vn(M).distanceTo(A.position)<.3&&$.position.distanceTo(A.position)>.9){xe=Ht=!0,D.add(A);let Y=Se($,M,et=>{Tt(A.position,et),Ut(A,et),e?.({captured:!0,hit:!0})});Vt=Math.max(Vt,Y),U&&Pt(1,Y,()=>{},U)}else Vt=Math.max(Vt,Yt($,M,{...O,done:U}))}for(let M of de){if(!tt){Rt(M);continue}xe||(Ht=!0,D.add(M),Ut(M,{x:0,z:M.userData.c==="w"?1:-1},Math.max(0,Vt-170)))}tt&&Qt.length&&!xe&&Pt(1,Math.max(0,Vt-40),()=>{},()=>e?.({captured:Ht&&!dt,many:dt})),tt&&xe&&Pt(1,Vt+20,()=>{},()=>e?.({after:!0})),Ae()}function le(){if(kt){kt=null;for(let[G,tt]of z)tt.position.copy(vn(G)),tt.rotation.set(0,Xt(tt),0),tt.scale.setScalar(1);ye(),c.shadowMap.needsUpdate=!0}}let kt=null,ie=null,ye=()=>{ie&&(u.remove(ie),ie.dispose(),ie=null)};function Ce(G){if(It)return 0;kt=G;let tt=G==="w"?"b":"w",lt=3400,pt=[...z].filter(([,de])=>de.userData.c===G),dt=[...z].find(([,de])=>de.userData.c===tt&&de.userData.t==="k")?.[1];if(dt){let de=dt.quaternion.clone(),xe=new cn,M=new V(tt==="w"?1:-1,0,.35).normalize();Pt(900,250,N=>{if(kt!==G)return;let $=N<.7?(N/.7)**2:1-Math.sin((N-.7)/.3*Math.PI)*.06;dt.quaternion.copy(de).premultiply(xe.setFromAxisAngle(M,1.42*$)),dt.position.y=Math.sin($*1.42)*.26})}pt.forEach(([de,xe])=>{let M=vn(de),N=(M.x+4)*70+Math.abs(M.z)*30;for(let $=0;$<3;$++)Pt(420,500+N+$*620,H=>{kt===G&&(xe.position.y=Math.sin(Math.PI*H)*(xe.userData.t==="k"?.5:.34))},()=>{kt===G&&(xe.position.y=0)})}),Pe=!1,pe={az:G===(I.side?"b":"w")?.3:-.3,el:I.top?1.5:.62,zoom:1.12},setTimeout(()=>kt===G&&vt(),lt+500),ye();let gt=a?60:150,Vt=new ys(Ku(.13,.075),{depth:.015,bevelEnabled:!1}),Wt=new hn,Ht=[...Array(gt)].map(()=>[Math.random()*10-5,Math.random()*10-5,Math.random()*.45,.5+Math.random()*.5,Math.random()*6]);ie=new $s(Vt,new Nn({color:"#ffc94d",metalness:.35,roughness:.4,emissive:"#c98a1c",emissiveIntensity:.55}),gt),ie.frustumCulled=!1,u.add(ie);let Qt=ie;return Pt(lt,300,de=>{ie===Qt&&(Ht.forEach(([xe,M,N,$,H],A)=>{let O=Math.max(0,de-N)/(1-N)/$*.9,U=6.5-O*6.8;Wt.position.set(xe+Math.sin(H+O*7)*.3,U,M),Wt.rotation.set(H+O*9,H*2+O*6,0),Wt.scale.setScalar(U>.02&&O>0?1:.001),Wt.updateMatrix(),Qt.setMatrixAt(A,Wt.matrix)}),Qt.instanceMatrix.needsUpdate=!0)},()=>{ie===Qt&&ye()}),Ae(),lt}function W(G){let tt=vn(G),lt=(gt,Vt,Wt)=>{let Ht=new Ne(gt.rotateX(-Math.PI/2),new _s({color:Vt,transparent:!0,opacity:Wt,depthTest:!1,depthWrite:!1,toneMapped:!1}));return Ht.position.set(tt.x,.03,tt.z),Ht.renderOrder=9,u.add(Ht),Ht},pt=lt(new zr(.36,.47,40),"#35c9ff",1),dt=lt(new _i(.97,.97),"#1aa7e8",.4);Pt(4200,0,gt=>{let Vt=1+Math.abs(Math.sin(gt*11))*.16,Wt=Math.min(1,(1-gt)*5);pt.scale.set(Vt,1,Vt),pt.material.opacity=Wt,dt.material.opacity=.4*Wt},()=>{for(let gt of[pt,dt])u.remove(gt),gt.geometry.dispose(),gt.material.dispose()}),Ae()}let pe=null,he={az:0,el:.9,zoom:1},Pe=!1,Mt=!1,We="",Jt=1.2,te=[];for(let G of[-4.5,4.5])for(let tt of[-4.5,4.5])te.push(new V(G,-.3,tt));for(let G of[-3.7,3.7])for(let tt of[-3.7,3.7])te.push(new V(G,1.5,tt));for(let G of[-3.5,3.5])te.push(new V(.5,1.95,G));let L=new V(0,.1,0),b=new V;function J(){let G=i.clientWidth||1,tt=i.clientHeight||1,lt=G/tt;d.fov=lt<1?Math.min(44,2*Math.atan(Math.tan(.185)/lt)*180/Math.PI):27,d.aspect=lt,d.clearViewOffset();let pt=I.el>Jt;pt!==Mt&&(Mt=pt,c.shadowMap.needsUpdate=!0),d.layers.set(0),d.layers.enable(Mt?2:1);let dt=Math.min(1,Math.max(0,(1.45-I.el)/.4)),gt=I.az+I.side,Vt=I.el,Wt=b.set(Math.sin(gt)*Math.cos(Vt),Math.sin(Vt),Math.cos(gt)*Math.cos(Vt)).clone(),Ht=I.inset,Qt=G-Ht.l-Ht.r,de=tt-Ht.t-Ht.b,xe=8,M=60,N,$=O=>{d.position.copy(L).addScaledVector(Wt,O),d.lookAt(L),d.updateProjectionMatrix(),d.updateMatrixWorld();let U=9,Y=-9,et=9,_t=-9;for(let Zt of te)b.copy(Zt),b.y>0&&(b.y*=dt),b.project(d),U=Math.min(U,b.x),Y=Math.max(Y,b.x),et=Math.min(et,b.y),_t=Math.max(_t,b.y);return{w:(Y-U)/2*G,h:(_t-et)/2*tt,cx:(U+Y)/4*G+G/2,cy:tt/2-(et+_t)/4*tt}};for(let O=0;O<16;O++){let U=(xe+M)/2;N=$(U),N.w>Qt||N.h>de?xe=U:M=U}N=$(M),I.zoom!==1&&$(M/I.zoom);let H=!Pe&&!pe&&(Math.abs(I.az)>.015||Math.abs(I.el-he.el)>.015||Math.abs(I.zoom-1)>.02),A=`${H}${I.top}`;A!==We&&(We=A,n?.({off:H,top:I.top})),d.setViewOffset(G,tt,N.cx-(Ht.l+Qt/2),N.cy-(Ht.t+de/2),G,tt)}function xt(G,tt){let lt=G==="b"?Math.PI:0;g.rotation.y=lt,u.environmentRotation.y=lt,tt||I.side===lt?(I.side=lt,J()):(I.side=lt,I.az=Math.PI*.5,pe={...he});for(let pt of z.values())pt.userData.coin.rotation.y=-pt.rotation.y+lt;c.shadowMap.needsUpdate=!0,Ae()}let ot=new Map,ft=null,St=0,rt=new ua,at=new ii(new V(0,1,0),0),bt=G=>{let tt=i.getBoundingClientRect();rt.setFromCamera(new yt((G.clientX-tt.left)/tt.width*2-1,1-(G.clientY-tt.top)/tt.height*2),d)},k=()=>rt.ray.intersectPlane(at,new V);function ct(G){bt(G),rt.layers.set(Mt?2:1);let tt=k(),lt=tt&&Jp(tt),pt=rt.intersectObjects([...z.values()],!0)[0];if(pt){for(let[dt,gt]of z)if(gt===pt.object||gt.userData.coin===pt.object.parent)return{sq:dt,piece:!0,under:lt}}return{sq:lt,piece:!1,under:lt}}i.addEventListener("pointerdown",G=>{if(i.setPointerCapture?.(G.pointerId),ot.set(G.pointerId,[G.clientX,G.clientY]),St=0,ot.size>1){ft?.mesh&&ft.mesh.position.copy(vn(ft.hit.sq)),ft=null;return}let tt=ct(G);ft={x:G.clientX,y:G.clientY,az:I.az,el:I.el,moved:!1,hit:tt,touch:G.pointerType==="touch"}}),i.addEventListener("pointermove",G=>{if(!ot.has(G.pointerId))return;if(ot.set(G.pointerId,[G.clientX,G.clientY]),ot.size===2){let[pt,dt]=[...ot.values()],gt=Math.hypot(pt[0]-dt[0],pt[1]-dt[1]);St&&At(I.zoom*gt/St),St=gt;return}if(!ft)return;let tt=G.clientX-ft.x,lt=G.clientY-ft.y;if(!ft.moved){if(Math.hypot(tt,lt)<(ft.touch?13:7))return;ft.moved=!0,pe=null,ft.mesh=ft.hit.piece&&s?.(ft.hit.sq)?z.get(ft.hit.sq):null,ft.hold=!ft.mesh&&ft.hit.piece}if(ft.mesh){bt(G);let pt=k();pt&&(ft.mesh.position.set(Math.max(-4.4,Math.min(4.4,pt.x)),.22,Math.max(-4.4,Math.min(4.4,pt.z))),me||(c.shadowMap.needsUpdate=!0),Ae());return}ft.hold||(I.az=ft.az-tt*.006,I.el=Math.min(1.5,Math.max(.36,ft.el+lt*.005)),J(),Ae())});let st=G=>{let tt=ft;if(ot.delete(G.pointerId),ft=null,St=0,!!tt){if(tt.mesh){bt(G);let lt=k(),pt=G.type==="pointerup"&&lt?Jp(lt):null;r?.(tt.hit.sq,pt)||Yt(tt.mesh,tt.hit.sq,{arc:.05,dur:160}),Ae();return}!tt.moved&&G.type==="pointerup"&&ot.size===0&&t?.(tt.hit)}};i.addEventListener("pointerup",st),i.addEventListener("pointercancel",st),i.addEventListener("wheel",G=>{G.preventDefault(),At(I.zoom*Math.exp(-G.deltaY*.0012))},{passive:!1});function At(G){I.zoom=Math.min(2.2,Math.max(.8,G)),J(),Ae()}function vt(G){Pe=!1,he={az:0,el:$t(),zoom:1},G?(Object.assign(I,he),pe=null,J()):pe={...he},Ae()}function wt(){Pe=!0,pe=null,Object.assign(I,i.clientWidth<i.clientHeight?{az:.42,el:.4,zoom:1.5}:{az:.5,el:.33,zoom:1.35}),J(),Ae()}let $t=()=>I.top?1.5:i.clientWidth<i.clientHeight?.93:.8;function K(G){I.top=G,vt()}let mt=!1,Bt=0,ne=0,j=!0,we=!1,me=a;function Ae(){!mt&&!j&&(mt=!0,requestAnimationFrame(zs))}function zs(G){mt=!1;let tt=!1,lt=performance.now();if(Q.length){let pt=Q;Q=[];for(let dt of pt){let gt=(lt-dt.t0)/dt.dur;if(gt<0){Q.push(dt);continue}gt>=1?(dt.step(1),dt.done?.()):(dt.step(gt),Q.push(dt))}tt=!0,me||(c.shadowMap.needsUpdate=!0)}for(let[pt,dt]of z){if(ft?.mesh===dt||kt)continue;let gt=pt===Z?.14:0;!Q.length&&Math.abs(dt.position.y-gt)>.002&&(dt.position.y+=(gt-dt.position.y)*(we?1-Math.exp(-Math.min(G-Bt,200)/45):.3),Math.abs(dt.position.y-gt)<.004&&(dt.position.y=gt),tt=!0,me||(c.shadowMap.needsUpdate=!0))}if(pe){pe.t0??(pe.t0=lt),pe.from??(pe.from={az:I.az,el:I.el,zoom:I.zoom});let pt=Math.min(1,(lt-pe.t0)/1100),dt=1-(1-pt)**3;for(let gt of["az","el","zoom"])I[gt]=pe.from[gt]+(pe[gt]-pe.from[gt])*dt;pt>=1&&(pe=null),J(),tt=!0}c.render(u,d),tt&&we&&(ne=ne*.85+Math.min(G-Bt,500)*.15,ne>42&&(f>1?(f=Math.max(1,f-.5),ne=16,Hi()):ne>55&&!me&&l&&(me=!0,ln()))),me&&we&&!tt&&(c.shadowMap.needsUpdate=!0,Ae()),Bt=G,we=tt,(tt||Q.length)&&Ae()}function ln(){a||(a=!0,o?.(),setTimeout(()=>{Wc(.55);let G=B;B={w:Ra("w"),b:Ra("b")},Wc(1);for(let tt of u.children)tt.userData.t&&(tt.geometry=B[tt.userData.c][tt.userData.t]);for(let tt of"wb")for(let lt in G[tt])G[tt][lt].dispose();v.shadow.mapSize.setScalar(1024),v.shadow.map?.dispose(),v.shadow.map=null,c.shadowMap.needsUpdate=!0,Ae()},60))}function Hi(){let G=i.clientWidth,tt=i.clientHeight;!G||!tt||(c.setPixelRatio(f),c.setSize(G,tt,!1),J(),c.shadowMap.needsUpdate=!0,Ae())}addEventListener("resize",()=>{Pe?wt():ft||(I.el=$t(),pe=null),Hi()}),i.addEventListener("webglcontextrestored",()=>{c.shadowMap.needsUpdate=!0,Ae()});function as(G=176){let tt={},lt=new Ji,pt=new Sn(20,.8,.1,30);lt.environment=u.environment,lt.environmentIntensity=.75;let dt=new Qs("#fff0d6",2.4);dt.position.set(-3,5,5),lt.add(dt),c.setPixelRatio(1),c.setSize(G,G/.8,!1);let gt=c.shadowMap.enabled;c.shadowMap.enabled=!1;for(let Vt of"wb")for(let Wt of"prnbqk"){let Ht=new Ne(B[Vt][Wt],m);Ht.rotation.y={n:1.25,r:.4}[Wt]??.25,lt.add(Ht);let Qt=B[Vt][Wt].boundingBox.max.y,de=Math.max(Qt,1.05)*3.35;pt.position.set(0,Qt*.5+de*.22,de),pt.lookAt(0,Qt*.5,0),c.render(lt,pt),lt.remove(Ht);let[xe,M]=jr(G,G/.8);M.drawImage(i,0,0),tt[Vt+Wt]=xe.toDataURL("image/png")}return c.shadowMap.enabled=gt,tt}function Kt(G=288){let tt={},lt=new Ji,pt=new Js;lt.environment=u.environment,lt.environmentIntensity=.7;let dt=new Qs("#fff",2.6);dt.position.set(-3,4,5),lt.add(dt),c.setPixelRatio(1),c.setSize(G,G,!1);let gt=c.shadowMap.enabled;c.shadowMap.enabled=!1;for(let Vt of"wb")for(let Wt of"prnbqk"){let Ht=new Ne(B.w[Wt],m);Ht.rotation.y=Wt==="n"?-1.45:0,lt.add(Ht),Ht.updateMatrixWorld();let Qt=new mi().setFromObject(Ht,!0),de=Qt.max.x-Qt.min.x,xe=Qt.max.y-Qt.min.y,M=Wt==="k"?.86:1,N=Math.max(de,xe*M)/2*{p:1.05,r:1.14,b:1.02,n:1.02,q:.95,k:1.04}[Wt],$=(Qt.max.x+Qt.min.x)/2+(Wt==="q"?.03:0),H=xe-xe*M/2;Object.assign(pt,{left:-N,right:N,top:N,bottom:-N,near:.1,far:20}),pt.position.set($,H+(Wt==="k"?.7:.5),6),pt.lookAt($,H,0),pt.updateProjectionMatrix(),c.render(lt,pt),lt.remove(Ht);let[A,O]=jr(G,G);O.drawImage(i,0,0);let U=O.getImageData(0,0,G,G),Y=U.data,[et,_t]=Vt==="w"?[[38,22,10],[120,80,44]]:[[128,104,74],[255,246,222]];for(let qe=0;qe<Y.length;qe+=4){let Ge=Math.min(1,Math.max(0,((Y[qe]*.3+Y[qe+1]*.59+Y[qe+2]*.11)/255-.2)*1.55));for(let Le=0;Le<3;Le++)Y[qe+Le]=et[Le]+(_t[Le]-et[Le])*Ge}O.putImageData(U,0,0);let[Zt,jt]=jr(G,G),Ft=G/2;jt.fillStyle=Vt==="w"?"#c9a04a":"#b88c3e",jt.beginPath(),jt.arc(Ft,Ft,Ft,0,7),jt.fill(),jt.fillStyle=Vt==="w"?"#f3e6c8":"#2c221c",jt.beginPath(),jt.arc(Ft,Ft,Ft*.91,0,7),jt.fill();let be=G*.84;jt.save(),jt.beginPath(),jt.arc(Ft,Ft,Ft*.91,0,7),jt.clip(),jt.drawImage(A,(G-be)/2,(G-be)/2+("qkp".includes(Wt)?.045:0)*G,be,be),jt.restore(),tt[Vt+Wt]=Zt}return c.shadowMap.enabled=gt,tt}let ti=Kt(),Gi={};for(let G in ti){let tt=qc(ti[G]);nt[G]=new Nn({map:tt,roughness:.7,metalness:0,emissive:"#fff",emissiveMap:tt,emissiveIntensity:.12}),Gi[G]=ti[G].toDataURL("image/png")}let mr=as();return{place:Ct,mark:q,victory:Ce,ping:W,goLight:ln,get light(){return a},setSide:xt,resetView:vt,scenicView:wt,renderThumbs:as,strip:x.toDataURL("image/png"),thumbs:mr,coins:Gi,setTop:K,view:I,get flat(){return Mt},resize:Hi,cam:d,gl:c,scene:u,start(){j=!1,Hi(),Ae()},setInset(G){Object.assign(I.inset,G),J(),Ae()},get idle(){return!Q.length&&!pe},tick(){zs(performance.now())},renderNow(){J(),c.shadowMap.needsUpdate=!0,c.render(u,d)},screenOf(G,tt=0){let lt=vn(G);return lt.y=tt,lt.project(d),[(lt.x+1)/2*i.clientWidth,(1-lt.y)/2*i.clientHeight]}}}var Zu=new TextEncoder,tm=new TextDecoder,em={brokers:["wss://broker.hivemq.com:8884/mqtt","wss://broker.emqx.io:8084/mqtt","wss://test.mosquitto.org:8081/mqtt"],eager:2,ice:[{urls:"stun:stun.l.google.com:19302"},{urls:"stun:stun.cloudflare.com:3478"}]},sr=(i=10)=>[...crypto.getRandomValues(new Uint8Array(i))].map(t=>"23456789abcdefghjkmnpqrstuvwxyz"[t%31]).join(""),Ju=class{constructor(t,e,{onMsg:n,onUp:s,onDown:r}){Object.assign(this,{url:t,topic:e,onMsg:n,onUp:s,onDown:r}),this.up=!1,this.tries=0,this.dead=!1,this.open()}open(){if(this.dead)return;clearTimeout(this.retry);let t;try{t=new WebSocket(this.url,"mqtt")}catch{return this.again()}this.ws=t,t.binaryType="arraybuffer",this.buf=new Uint8Array(0),this.guard=setTimeout(()=>this.up||t.close(),14e3),t.onopen=()=>this.raw(16,[...Xc("MQTT"),4,2,0,40,...Xc("shz"+sr(14))]),t.onmessage=e=>this.feed(new Uint8Array(e.data)),t.onclose=()=>{this.ws===t&&(clearInterval(this.ping),clearTimeout(this.guard),this.up&&(this.up=!1,this.onDown?.()),this.again())},t.onerror=()=>{}}again(){this.dead||(this.retry=setTimeout(()=>this.open(),Math.min(1e3*1.7**this.tries++,15e3)))}kick(){this.dead||(!this.ws||this.ws.readyState>1?(this.tries=0,this.open()):this.up&&this.probe())}probe(){this.pong=!1,this.raw(192,[]),setTimeout(()=>{if(!this.pong&&this.up){let t=this.ws;this.up=!1,this.ws=null;try{t.close()}catch{}this.onDown?.(),this.tries=0,this.open()}},3500)}close(){this.dead=!0,clearInterval(this.ping),clearTimeout(this.retry),clearTimeout(this.guard);try{this.ws?.close()}catch{}}raw(t,e){if(this.ws?.readyState!==1)return;let n=[],s=e.length;do{let o=s%128;s>>=7,s&&(o|=128),n.push(o)}while(s);let r=new Uint8Array(1+n.length+e.length);r[0]=t,r.set(n,1),r.set(e,1+n.length),this.ws.send(r)}pub(t,e,n){if(!this.up)return!1;let s=Xc(t),r=new Uint8Array(s.length+e.length);return r.set(s),r.set(e,s.length),this.raw(n?49:48,r),!0}feed(t){let e=new Uint8Array(this.buf.length+t.length);e.set(this.buf),e.set(t,this.buf.length);let n=0;for(;e.length-n>=2;){let s=0,r=1,o=n+1,a;do{if(o>=e.length){this.buf=e.slice(n);return}a=e[o++],s+=(a&127)*r,r*=128}while(a&128);if(o+s>e.length)break;this.packet(e[n],e.subarray(o,o+s)),n=o+s}this.buf=e.slice(n)}packet(t,e){let n=t>>4;if(n===2){if(e[1])return this.ws.close();this.raw(130,[0,1,...Xc(this.topic+"/#"),0]),this.ping=setInterval(()=>this.raw(192,[]),25e3)}else if(n===9)this.up=!0,this.tries=0,clearTimeout(this.guard),this.onUp?.();else if(n===13)this.pong=!0;else if(n===3){let s=e[0]<<8|e[1];this.pong=!0,this.onMsg(tm.decode(e.subarray(2,2+s)),e.slice(2+s))}}},Xc=i=>{let t=Zu.encode(i);return[t.length>>8,t.length&255,...t]};async function nm(i,t,{onJson:e,onAudio:n,onLink:s,cfg:r}){let o=async x=>new Uint8Array(await crypto.subtle.digest("SHA-256",Zu.encode("shatranj:"+x+":"+i))),a="shatranj3/"+[...(await o("topic")).slice(0,12)].map(x=>x.toString(16).padStart(2,"0")).join(""),l=await crypto.subtle.importKey("raw",await o("key"),"AES-GCM",!1,["encrypt","decrypt"]),c=async x=>{let E=crypto.getRandomValues(new Uint8Array(12)),S=new Uint8Array(await crypto.subtle.encrypt({name:"AES-GCM",iv:E},l,x)),P=new Uint8Array(12+S.length);return P.set(E),P.set(S,12),P},f=async x=>new Uint8Array(await crypto.subtle.decrypt({name:"AES-GCM",iv:x.slice(0,12)},l,x.slice(12))),u=new Set,h=[];async function d(x,E){try{let S=await f(E),P=x.slice(a.length+1);if(P[0]==="a")return n?.(S,P.slice(2));let R=JSON.parse(tm.decode(S));if(R.f===t||u.has(R.q))return;u.add(R.q),u.size>400&&u.delete(u.values().next().value),e(R.k,R.d,R.f,R.r)}catch{}}let g=()=>s?.(h.filter(x=>x.up).length),v=x=>h.push(new Ju(x,a,{onMsg:d,onUp:()=>{g(),m.onUp?.()},onDown:g})),m={get online(){return h.some(x=>x.up)},get brokers(){return h.map((x,E)=>x.up?r.brokers.indexOf(x.url):-1).filter(x=>x>=0)},async send(x,E,S,P){let R=await c(Zu.encode(JSON.stringify({f:t,q:sr(8),k:x,d:E,r:S}))),p=`${a}/${P?x+"/"+S:x}`;for(let y of h)y.pub(p,R,!!P)},async audio(x,E,S){let P=await c(x),R=h.filter(T=>T.up),p=T=>r.brokers.indexOf(T.url),y=E.filter(T=>T.length);for(;y.length;){let T=R.map(w=>[w,y.filter(C=>C.includes(p(w))).length]).sort((w,C)=>C[1]-w[1])[0];if(!T?.[1])break;T[0].pub(a+"/a/"+S,P),y=y.filter(w=>!w.includes(p(T[0])))}},kick(){h.forEach(x=>x.kick())},close(){h.forEach(x=>x.close()),clearTimeout(_)}};r.brokers.slice(0,r.eager).forEach(v);let _=setTimeout(()=>{m.online||r.brokers.slice(r.eager).forEach(v)},6e3);return m}var Qu=[];for(let i=0,t=7;i<89;i++)Qu.push(Math.min(32767,Math.round(t))),t=Math.max(t+1,t*1.1);var im=[-1,-1,-1,-1,2,4,6,8],$c=(i,t,e)=>i<t?t:i>e?e:i;function A1(i){let t=i[0],e=20,n=new Uint8Array(4+i.length/2);n[0]=t&255,n[1]=t>>8&255,n[2]=e;for(let s=0;s<i.length;s++){let r=i[s]-t,o=0,a=Qu[e],l=a>>3;r<0&&(o=8,r=-r),r>=a&&(o|=4,r-=a,l+=a),r>=a>>1&&(o|=2,r-=a>>1,l+=a>>1),r>=a>>2&&(o|=1,l+=a>>2),t=$c(o&8?t-l:t+l,-32768,32767),e=$c(e+im[o&7],0,88),n[4+(s>>1)]|=s&1?o<<4:o}return n}function R1(i){let t=(i[0]|i[1]<<8)<<16>>16,e=i[2],n=new Float32Array((i.length-4)*2);for(let s=0;s<n.length;s++){let r=i[4+(s>>1)]>>(s&1?4:0)&15,o=Qu[e],a=o>>3;r&4&&(a+=o),r&2&&(a+=o>>1),r&1&&(a+=o>>2),t=$c(r&8?t-a:t+a,-32768,32767),e=$c(e+im[r&7],0,88),n[s]=t/32768}return n}var C1=`registerProcessor('tap', class extends AudioWorkletProcessor{constructor(){super();this.o=new Int16Array(1600);this.n=0;this.s=0;this.c=0;this.t=0;this.k=sampleRate/16000}
process(i){const x=i[0][0];if(x)for(let j=0;j<x.length;j++){this.s+=x[j];this.c++;this.t++;if(this.t>=this.k){this.t-=this.k;const v=this.s/this.c;this.s=this.c=0;this.o[this.n++]=Math.max(-1,Math.min(1,v))*32767;if(this.n===1600){this.port.postMessage(this.o.slice());this.n=0}}}return true}})`;function sm({me:i,canTalk:t,ice:e,send:n,relay:s,onChange:r}){let o="all",a=null,l=null,c=null,f=!1,u=null,h=null,d=0,g=0,v=!1,m=new Map,_=new Map,x=document.createElement("div");x.hidden=!0,document.body.append(x);let E=()=>r?.(),S=B=>o==="all"||B.mate,P=()=>{for(let B of m.values())B.sender?.replaceTrack(c&&S(B)?c:null).catch(()=>{})};function R(){let B=!a;if(a??(a=new(window.AudioContext||window.webkitAudioContext)),a.state!=="running"&&a.resume().catch(()=>{}),B)for(let z of m.values())z.watch();return a}let p=B=>{let z=a.createAnalyser();return z.fftSize=512,B.connect(z),z},y=B=>{if(!B)return 0;let z=new Float32Array(B.fftSize);B.getFloatTimeDomainData(z);let D=0;for(let Q of z)D+=Q*Q;return Math.min(1,Math.sqrt(D/z.length)*7)},T=B=>new Promise(z=>{if(B.iceGatheringState==="complete")return z();let D=setTimeout(z,2200);B.addEventListener("icegatheringstatechange",()=>B.iceGatheringState==="complete"&&(clearTimeout(D),z()))});class w{constructor(z){Object.assign(this,z,{mode:"connecting",pc:null,pid:null,sender:null,answer:null,remote:null,an:null,fails:0,nextT:0,rxLevel:0,rxAt:0,seen:[],dead:!1}),this.start()}start(){if(this.relayOnly){this.mode="relay",I();return}this.offerer?this.connect():this.wait=setTimeout(()=>!this.dead&&this.mode==="connecting"&&this.giveUp(),15e3)}drop(){clearTimeout(this.timer),this.pc&&(this.pc.onconnectionstatechange=this.pc.ontrack=null,this.pc.close()),this.pc=this.sender=null}end(){this.dead=!0,clearTimeout(this.retry),clearTimeout(this.wait),this.drop(),this.el?.remove(),this.node?.disconnect()}set(z){this.mode!==z&&(this.mode=z,I(),E())}fresh(z){this.drop(),this.pid=z;let D=this.pc=new RTCPeerConnection({iceServers:e});return D.ontrack=Q=>{this.remote=Q.streams[0]??new MediaStream([Q.track]),this.el||(this.el=Object.assign(document.createElement("audio"),{autoplay:!0}),this.el.setAttribute("playsinline",""),x.append(this.el)),this.el.srcObject=this.remote,this.play(),this.watch()},D.onconnectionstatechange=()=>{if(this.pc!==D)return;let Q=D.connectionState;Q==="connected"?(clearTimeout(this.timer),this.fails=0,this.set("direct")):Q==="failed"?this.giveUp():Q==="disconnected"&&(clearTimeout(this.timer),this.timer=setTimeout(()=>this.pc===D&&D.connectionState!=="connected"&&this.giveUp(),4e3))},this.timer=setTimeout(()=>this.pc===D&&D.connectionState!=="connected"&&this.giveUp(),12e3),this.mode!=="relay"&&this.set("connecting"),D}giveUp(){this.drop(),!this.dead&&(this.fails++,this.set("relay"),this.offerer&&(clearTimeout(this.retry),this.retry=setTimeout(()=>!this.dead&&this.mode!=="direct"&&this.connect(),Math.min(15e3*this.fails,6e4))))}async connect(){let z=Math.random().toString(36).slice(2,9),D=this.fresh(z);try{let Q=D.addTransceiver("audio",{direction:this.talks?"sendrecv":"sendonly"});if(this.sender=Q.sender,c&&S(this)&&await this.sender.replaceTrack(c),await D.setLocalDescription(await D.createOffer()),await T(D),this.pc!==D)return;let Z={k:"offer",id:z,sdp:D.localDescription.sdp};n(this.id,Z);for(let nt of[3e3,6500])setTimeout(()=>this.pc===D&&D.signalingState==="have-local-offer"&&n(this.id,Z),nt)}catch{this.pc===D&&this.giveUp()}}async signal(z){try{if(z.k==="offer"&&!this.offerer){if(this.pc&&z.id===this.pid){this.answer?.id===this.pid&&n(this.id,this.answer);return}let D=this.fresh(z.id);await D.setRemoteDescription({type:"offer",sdp:z.sdp});let Q=D.getTransceivers()[0];if(t()?(Q.direction="sendrecv",this.sender=Q.sender,c&&S(this)&&await this.sender.replaceTrack(c)):Q.direction="recvonly",await D.setLocalDescription(await D.createAnswer()),await T(D),this.pc!==D)return;this.answer={k:"answer",id:z.id,sdp:D.localDescription.sdp},n(this.id,this.answer)}else z.k==="answer"&&this.offerer&&z.id===this.pid&&this.pc?.signalingState==="have-local-offer"&&await this.pc.setRemoteDescription({type:"answer",sdp:z.sdp})}catch{this.giveUp()}}play(){this.el?.play().then(()=>{v&&(v=!1,E())}).catch(z=>{z.name==="NotAllowedError"&&!v&&(v=!0,E())})}watch(){!a||!this.remote||(this.node?.disconnect(),this.node=a.createMediaStreamSource(this.remote),this.an=p(this.node))}hear(z){if(this.mode==="direct")return;let D=z[3];if(this.seen.includes(D))return;this.seen.push(D),this.seen.length>12&&this.seen.shift();let Q=R();if(Q.state!=="running"){v||(v=!0,E());return}let Z=R1(z),nt=Q.createBuffer(1,Z.length,16e3);nt.copyToChannel(Z,0);let ut=Q.createBufferSource();ut.buffer=nt,ut.connect(Q.destination);let Lt=Q.currentTime;if(this.nextT<Lt+.02&&(this.nextT=Lt+.22),this.nextT>Lt+1.2)return;ut.start(this.nextT),this.nextT+=nt.duration;let Ot=0;for(let it of Z)Ot+=it*it;this.rxLevel=Math.min(1,Math.sqrt(Ot/Z.length)*7),this.rxAt=performance.now()}get level(){return this.mode==="direct"?y(this.an):performance.now()-this.rxAt<260?this.rxLevel:0}}function C(B){let z=new Map(B.map(D=>[D.id,D]));for(let[D,Q]of m){let Z=z.get(D);!Z||Z.sn!==Q.sn||Z.offerer!==Q.offerer||Z.talks!==Q.talks?(Q.end(),m.delete(D),E()):Q.mate!==Z.mate&&(Q.mate=Z.mate,P())}for(let[D,Q]of z)if(!m.has(D)){let Z=new w(Q);m.set(D,Z);let nt=_.get(D);nt&&(_.delete(D),Z.signal(nt))}}async function F(B){if(B&&!c){if(!navigator.mediaDevices?.getUserMedia)throw Object.assign(new Error,{name:"Unsupported"});l=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:!0,noiseSuppression:!0,autoGainControl:!0}}),c=l.getAudioTracks()[0],c.onended=()=>{c=null,f=!1,h?.disconnect(),h=null;for(let z of m.values())z.sender?.replaceTrack(null).catch(()=>{});E()},R(),u=p(a.createMediaStreamSource(l)),P()}f=B,c&&(c.enabled=B),I(),E()}let q=()=>[...m.values()].filter(B=>B.mode==="relay"&&S(B)).map(B=>B.id);async function I(){if(!(!(f&&c&&q().length)||h))try{R();let B=URL.createObjectURL(new Blob([C1],{type:"text/javascript"}));if(await a.audioWorklet.addModule(B),URL.revokeObjectURL(B),h||!l)return;h=new AudioWorkletNode(a,"tap",{numberOfOutputs:0}),a.createMediaStreamSource(l).connect(h),h.port.onmessage=z=>{let D=f?q():[];if(!D.length)return;let Q=z.data,Z=0;for(let nt=0;nt<Q.length;nt+=4)Z+=Q[nt]*Q[nt];if(Math.sqrt(Z/(Q.length/4))>220&&(d=performance.now()),performance.now()-d<700){let nt=A1(Q);nt[3]=g=g+1&255,s(nt,D,o)}}}catch{h=null}}return{setPeers:C,setMic:F,links:m,get scope(){return o},setScope(B){o!==B&&(o=B,P(),I(),E())},onSignal(B,z){let D=m.get(B);D?D.signal(z):z.k==="offer"&&_.set(B,z)},onRelay(B,z){m.get(B)?.hear(z)},get micOn(){return f},get blocked(){return v},mode(B){return m.get(B)?.mode},unlock(){R();let B=!1;for(let z of m.values())z.el&&(z.play(),B=!0),z.remote&&!z.an&&z.watch();!B&&v&&(v=!1,E())},level(B){return B===i?f?y(u):0:m.get(B)?.level??0},stats:B=>m.get(B)?.pc?.getStats()}}function P1(i){return i!==null?{comment:i,variations:[]}:{variations:[]}}function I1(i,t,e,n,s){let r={move:i,variations:s};return t&&(r.suffix=t),e&&(r.nag=e),n!==null&&(r.comment=n),r}function L1(...i){let[t,...e]=i,n=t;for(let s of e)s!==null&&(n.variations=[s,...s.variations],s.variations=[],n=s);return t}function N1(i,t){if(t.marker&&t.marker.comment){let e=t.root;for(;;){let n=e.variations[0];if(!n){e.comment=t.marker.comment;break}e=n}}return{headers:i,root:t.root,result:(t.marker&&t.marker.result)??void 0}}function D1(i,t){function e(){this.constructor=i}e.prototype=t.prototype,i.prototype=new e}function eo(i,t,e,n){var s=Error.call(this,i);return Object.setPrototypeOf&&Object.setPrototypeOf(s,eo.prototype),s.expected=t,s.found=e,s.location=n,s.name="SyntaxError",s}D1(eo,Error);function ju(i,t,e){return e=e||" ",i.length>t?i:(t-=i.length,e+=e.repeat(t),i+e.slice(0,t))}eo.prototype.format=function(i){var t="Error: "+this.message;if(this.location){var e=null,n;for(n=0;n<i.length;n++)if(i[n].source===this.location.source){e=i[n].text.split(/\r\n|\n|\r/g);break}var s=this.location.start,r=this.location.source&&typeof this.location.source.offset=="function"?this.location.source.offset(s):s,o=this.location.source+":"+r.line+":"+r.column;if(e){var a=this.location.end,l=ju("",r.line.toString().length," "),c=e[s.line-1],f=s.line===a.line?a.column:c.length+1,u=f-s.column||1;t+=`
 --> `+o+`
`+l+` |
`+r.line+" | "+c+`
`+l+" | "+ju("",s.column-1," ")+ju("",u,"^")}else t+=`
 at `+o}return t};eo.buildMessage=function(i,t){var e={literal:function(c){return'"'+s(c.text)+'"'},class:function(c){var f=c.parts.map(function(u){return Array.isArray(u)?r(u[0])+"-"+r(u[1]):r(u)});return"["+(c.inverted?"^":"")+f.join("")+"]"},any:function(){return"any character"},end:function(){return"end of input"},other:function(c){return c.description}};function n(c){return c.charCodeAt(0).toString(16).toUpperCase()}function s(c){return c.replace(/\\/g,"\\\\").replace(/"/g,'\\"').replace(/\0/g,"\\0").replace(/\t/g,"\\t").replace(/\n/g,"\\n").replace(/\r/g,"\\r").replace(/[\x00-\x0F]/g,function(f){return"\\x0"+n(f)}).replace(/[\x10-\x1F\x7F-\x9F]/g,function(f){return"\\x"+n(f)})}function r(c){return c.replace(/\\/g,"\\\\").replace(/\]/g,"\\]").replace(/\^/g,"\\^").replace(/-/g,"\\-").replace(/\0/g,"\\0").replace(/\t/g,"\\t").replace(/\n/g,"\\n").replace(/\r/g,"\\r").replace(/[\x00-\x0F]/g,function(f){return"\\x0"+n(f)}).replace(/[\x10-\x1F\x7F-\x9F]/g,function(f){return"\\x"+n(f)})}function o(c){return e[c.type](c)}function a(c){var f=c.map(o),u,h;if(f.sort(),f.length>0){for(u=1,h=1;u<f.length;u++)f[u-1]!==f[u]&&(f[h]=f[u],h++);f.length=h}switch(f.length){case 1:return f[0];case 2:return f[0]+" or "+f[1];default:return f.slice(0,-1).join(", ")+", or "+f[f.length-1]}}function l(c){return c?'"'+s(c)+'"':"end of input"}return"Expected "+a(i)+" but "+l(t)+" found."};function U1(i,t){t=t!==void 0?t:{};var e={},n=t.grammarSource,s={pgn:Gi},r=Gi,o="[",a='"',l="]",c=".",f="O-O-O",u="O-O",h="0-0-0",d="0-0",g="$",v="{",m="}",_=";",x="(",E=")",S="1-0",P="0-1",R="1/2-1/2",p="*",y=/^[a-zA-Z]/,T=/^[^"]/,w=/^[0-9]/,C=/^[.]/,F=/^[a-zA-Z1-8\-=]/,q=/^[+#]/,I=/^[!?]/,B=/^[^}]/,z=/^[^\r\n]/,D=/^[ \t\r\n]/,Q=ln("tag pair"),Z=me("[",!1),nt=me('"',!1),ut=me("]",!1),Lt=ln("tag name"),Ot=Ae([["a","z"],["A","Z"]],!1,!1),it=ln("tag value"),Rt=Ae(['"'],!0,!1),Pt=ln("move number"),Xt=Ae([["0","9"]],!1,!1),It=me(".",!1),Yt=Ae(["."],!1,!1),Fe=ln("standard algebraic notation"),Dt=me("O-O-O",!1),_e=me("O-O",!1),Se=me("0-0-0",!1),ht=me("0-0",!1),Et=Ae([["a","z"],["A","Z"],["1","8"],"-","="],!1,!1),Tt=Ae(["+","#"],!1,!1),Ut=ln("suffix annotation"),Ct=Ae(["!","?"],!1,!1),le=ln("NAG"),kt=me("$",!1),ie=ln("brace comment"),ye=me("{",!1),Ce=Ae(["}"],!0,!1),W=me("}",!1),pe=ln("rest of line comment"),he=me(";",!1),Pe=Ae(["\r",`
`],!0,!1),Mt=ln("variation"),We=me("(",!1),Jt=me(")",!1),te=ln("game termination marker"),L=me("1-0",!1),b=me("0-1",!1),J=me("1/2-1/2",!1),xt=me("*",!1),ot=ln("whitespace"),ft=Ae([" ","	","\r",`
`],!1,!1),St=function(A,O){return N1(A,O)},rt=function(A){return Object.fromEntries(A)},at=function(A,O){return[A,O]},bt=function(A,O){return{root:A,marker:O}},k=function(A,O){return L1(P1(A),...O.flat())},ct=function(A,O,U,Y,et){return I1(A,O,U,Y,et)},st=function(A){return A},At=function(A){return A.replace(/[\r\n]+/g," ")},vt=function(A){return A.trim()},wt=function(A){return A},$t=function(A,O){return{result:A,comment:O}},K=t.peg$currPos|0,mt=[{line:1,column:1}],Bt=K,ne=t.peg$maxFailExpected||[],j=t.peg$silentFails|0,we;if(t.startRule){if(!(t.startRule in s))throw new Error(`Can't start parsing from rule "`+t.startRule+'".');r=s[t.startRule]}function me(A,O){return{type:"literal",text:A,ignoreCase:O}}function Ae(A,O,U){return{type:"class",parts:A,inverted:O,ignoreCase:U}}function zs(){return{type:"end"}}function ln(A){return{type:"other",description:A}}function Hi(A){var O=mt[A],U;if(O)return O;if(A>=mt.length)U=mt.length-1;else for(U=A;!mt[--U];);for(O=mt[U],O={line:O.line,column:O.column};U<A;)i.charCodeAt(U)===10?(O.line++,O.column=1):O.column++,U++;return mt[A]=O,O}function as(A,O,U){var Y=Hi(A),et=Hi(O),_t={source:n,start:{offset:A,line:Y.line,column:Y.column},end:{offset:O,line:et.line,column:et.column}};return _t}function Kt(A){K<Bt||(K>Bt&&(Bt=K,ne=[]),ne.push(A))}function ti(A,O,U){return new eo(eo.buildMessage(A,O),A,O,U)}function Gi(){var A,O,U;return A=K,O=mr(),U=pt(),A=St(O,U),A}function mr(){var A,O,U;for(A=K,O=[],U=G();U!==e;)O.push(U),U=G();return U=H(),A=rt(O),A}function G(){var A,O,U,Y,et,_t,Zt;return j++,A=K,H(),i.charCodeAt(K)===91?(O=o,K++):(O=e,j===0&&Kt(Z)),O!==e?(H(),U=tt(),U!==e?(H(),i.charCodeAt(K)===34?(Y=a,K++):(Y=e,j===0&&Kt(nt)),Y!==e?(et=lt(),i.charCodeAt(K)===34?(_t=a,K++):(_t=e,j===0&&Kt(nt)),_t!==e?(H(),i.charCodeAt(K)===93?(Zt=l,K++):(Zt=e,j===0&&Kt(ut)),Zt!==e?A=at(U,et):(K=A,A=e)):(K=A,A=e)):(K=A,A=e)):(K=A,A=e)):(K=A,A=e),j--,A===e&&j===0&&Kt(Q),A}function tt(){var A,O,U;if(j++,A=K,O=[],U=i.charAt(K),y.test(U)?K++:(U=e,j===0&&Kt(Ot)),U!==e)for(;U!==e;)O.push(U),U=i.charAt(K),y.test(U)?K++:(U=e,j===0&&Kt(Ot));else O=e;return O!==e?A=i.substring(A,K):A=O,j--,A===e&&(O=e,j===0&&Kt(Lt)),A}function lt(){var A,O,U;for(j++,A=K,O=[],U=i.charAt(K),T.test(U)?K++:(U=e,j===0&&Kt(Rt));U!==e;)O.push(U),U=i.charAt(K),T.test(U)?K++:(U=e,j===0&&Kt(Rt));return A=i.substring(A,K),j--,O=e,j===0&&Kt(it),A}function pt(){var A,O,U;return A=K,O=dt(),H(),U=$(),U===e&&(U=null),H(),A=bt(O,U),A}function dt(){var A,O,U,Y;for(A=K,O=de(),O===e&&(O=null),U=[],Y=gt();Y!==e;)U.push(Y),Y=gt();return A=k(O,U),A}function gt(){var A,O,U,Y,et,_t,Zt,jt;if(A=K,H(),Vt(),H(),O=Wt(),O!==e){for(U=Ht(),U===e&&(U=null),Y=[],et=Qt();et!==e;)Y.push(et),et=Qt();for(et=H(),_t=de(),_t===e&&(_t=null),Zt=[],jt=N();jt!==e;)Zt.push(jt),jt=N();A=ct(O,U,Y,_t,Zt)}else K=A,A=e;return A}function Vt(){var A,O,U,Y,et,_t;for(j++,A=K,O=[],U=i.charAt(K),w.test(U)?K++:(U=e,j===0&&Kt(Xt));U!==e;)O.push(U),U=i.charAt(K),w.test(U)?K++:(U=e,j===0&&Kt(Xt));if(i.charCodeAt(K)===46?(U=c,K++):(U=e,j===0&&Kt(It)),U!==e){for(Y=H(),et=[],_t=i.charAt(K),C.test(_t)?K++:(_t=e,j===0&&Kt(Yt));_t!==e;)et.push(_t),_t=i.charAt(K),C.test(_t)?K++:(_t=e,j===0&&Kt(Yt));O=[O,U,Y,et],A=O}else K=A,A=e;return j--,A===e&&(O=e,j===0&&Kt(Pt)),A}function Wt(){var A,O,U,Y,et,_t;if(j++,A=K,O=K,i.substr(K,5)===f?(U=f,K+=5):(U=e,j===0&&Kt(Dt)),U===e&&(i.substr(K,3)===u?(U=u,K+=3):(U=e,j===0&&Kt(_e)),U===e&&(i.substr(K,5)===h?(U=h,K+=5):(U=e,j===0&&Kt(Se)),U===e&&(i.substr(K,3)===d?(U=d,K+=3):(U=e,j===0&&Kt(ht)),U===e))))if(U=K,Y=i.charAt(K),y.test(Y)?K++:(Y=e,j===0&&Kt(Ot)),Y!==e){if(et=[],_t=i.charAt(K),F.test(_t)?K++:(_t=e,j===0&&Kt(Et)),_t!==e)for(;_t!==e;)et.push(_t),_t=i.charAt(K),F.test(_t)?K++:(_t=e,j===0&&Kt(Et));else et=e;et!==e?(Y=[Y,et],U=Y):(K=U,U=e)}else K=U,U=e;return U!==e?(Y=i.charAt(K),q.test(Y)?K++:(Y=e,j===0&&Kt(Tt)),Y===e&&(Y=null),U=[U,Y],O=U):(K=O,O=e),O!==e?A=i.substring(A,K):A=O,j--,A===e&&(O=e,j===0&&Kt(Fe)),A}function Ht(){var A,O,U;for(j++,A=K,O=[],U=i.charAt(K),I.test(U)?K++:(U=e,j===0&&Kt(Ct));U!==e;)O.push(U),O.length>=2?U=e:(U=i.charAt(K),I.test(U)?K++:(U=e,j===0&&Kt(Ct)));return O.length<1?(K=A,A=e):A=O,j--,A===e&&(O=e,j===0&&Kt(Ut)),A}function Qt(){var A,O,U,Y,et;if(j++,A=K,H(),i.charCodeAt(K)===36?(O=g,K++):(O=e,j===0&&Kt(kt)),O!==e){if(U=K,Y=[],et=i.charAt(K),w.test(et)?K++:(et=e,j===0&&Kt(Xt)),et!==e)for(;et!==e;)Y.push(et),et=i.charAt(K),w.test(et)?K++:(et=e,j===0&&Kt(Xt));else Y=e;Y!==e?U=i.substring(U,K):U=Y,U!==e?A=st(U):(K=A,A=e)}else K=A,A=e;return j--,A===e&&j===0&&Kt(le),A}function de(){var A;return A=xe(),A===e&&(A=M()),A}function xe(){var A,O,U,Y,et;if(j++,A=K,i.charCodeAt(K)===123?(O=v,K++):(O=e,j===0&&Kt(ye)),O!==e){for(U=K,Y=[],et=i.charAt(K),B.test(et)?K++:(et=e,j===0&&Kt(Ce));et!==e;)Y.push(et),et=i.charAt(K),B.test(et)?K++:(et=e,j===0&&Kt(Ce));U=i.substring(U,K),i.charCodeAt(K)===125?(Y=m,K++):(Y=e,j===0&&Kt(W)),Y!==e?A=At(U):(K=A,A=e)}else K=A,A=e;return j--,A===e&&(O=e,j===0&&Kt(ie)),A}function M(){var A,O,U,Y,et;if(j++,A=K,i.charCodeAt(K)===59?(O=_,K++):(O=e,j===0&&Kt(he)),O!==e){for(U=K,Y=[],et=i.charAt(K),z.test(et)?K++:(et=e,j===0&&Kt(Pe));et!==e;)Y.push(et),et=i.charAt(K),z.test(et)?K++:(et=e,j===0&&Kt(Pe));U=i.substring(U,K),A=vt(U)}else K=A,A=e;return j--,A===e&&(O=e,j===0&&Kt(pe)),A}function N(){var A,O,U,Y;return j++,A=K,H(),i.charCodeAt(K)===40?(O=x,K++):(O=e,j===0&&Kt(We)),O!==e?(U=dt(),U!==e?(H(),i.charCodeAt(K)===41?(Y=E,K++):(Y=e,j===0&&Kt(Jt)),Y!==e?A=wt(U):(K=A,A=e)):(K=A,A=e)):(K=A,A=e),j--,A===e&&j===0&&Kt(Mt),A}function $(){var A,O,U;return j++,A=K,i.substr(K,3)===S?(O=S,K+=3):(O=e,j===0&&Kt(L)),O===e&&(i.substr(K,3)===P?(O=P,K+=3):(O=e,j===0&&Kt(b)),O===e&&(i.substr(K,7)===R?(O=R,K+=7):(O=e,j===0&&Kt(J)),O===e&&(i.charCodeAt(K)===42?(O=p,K++):(O=e,j===0&&Kt(xt))))),O!==e?(H(),U=de(),U===e&&(U=null),A=$t(O,U)):(K=A,A=e),j--,A===e&&(O=e,j===0&&Kt(te)),A}function H(){var A,O;for(j++,A=[],O=i.charAt(K),D.test(O)?K++:(O=e,j===0&&Kt(ft));O!==e;)A.push(O),O=i.charAt(K),D.test(O)?K++:(O=e,j===0&&Kt(ft));return j--,O=e,j===0&&Kt(ot),A}if(we=r(),t.peg$library)return{peg$result:we,peg$currPos:K,peg$FAILED:e,peg$maxFailExpected:ne,peg$maxFailPos:Bt};if(we!==e&&K===i.length)return we;throw we!==e&&K<i.length&&Kt(zs()),ti(ne,Bt<i.length?i.charAt(Bt):null,Bt<i.length?as(Bt,Bt+1):as(Bt,Bt))}var Kc=0xffffffffffffffffn;function tf(i,t){return(i<<t|i>>64n-t)&0xffffffffffffffffn}function rm(i,t){return i*t&Kc}function F1(i){return function(){let t=BigInt(i&Kc),e=BigInt(i>>64n&Kc),n=rm(tf(rm(t,5n),7n),9n);return e^=t,t=(tf(t,24n)^e^e<<16n)&Kc,e=tf(e,37n),i=e<<64n|t,n}}var Jc=F1(0xa187eb39cdcaed8f31c4b365b102e01en),O1=Array.from({length:2},()=>Array.from({length:6},()=>Array.from({length:128},()=>Jc()))),B1=Array.from({length:8},()=>Jc()),k1=Array.from({length:16},()=>Jc()),ef=Jc(),Un="w",hi="b",sn="p",af="n",Zc="b",Pa="r",Ps="q",dn="k",nf="rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1",to=class{constructor(t,e){Ye(this,"color");Ye(this,"from");Ye(this,"to");Ye(this,"piece");Ye(this,"captured");Ye(this,"promotion");Ye(this,"flags");Ye(this,"san");Ye(this,"lan");Ye(this,"before");Ye(this,"after");let{color:n,piece:s,from:r,to:o,flags:a,captured:l,promotion:c}=e,f=yn(r),u=yn(o);this.color=n,this.piece=s,this.from=f,this.to=u,this.san=t._moveToSan(e,t._moves({legal:!0})),this.lan=f+u,this.before=t.fen(),t._makeMove(e),this.after=t.fen(),t._undoMove(),this.flags="";for(let h in fe)fe[h]&a&&(this.flags+=rr[h]);l&&(this.captured=l),c&&(this.promotion=c,this.lan+=c)}isCapture(){return this.flags.indexOf(rr.CAPTURE)>-1}isPromotion(){return this.flags.indexOf(rr.PROMOTION)>-1}isEnPassant(){return this.flags.indexOf(rr.EP_CAPTURE)>-1}isKingsideCastle(){return this.flags.indexOf(rr.KSIDE_CASTLE)>-1}isQueensideCastle(){return this.flags.indexOf(rr.QSIDE_CASTLE)>-1}isBigPawn(){return this.flags.indexOf(rr.BIG_PAWN)>-1}},En=-1,rr={NORMAL:"n",CAPTURE:"c",BIG_PAWN:"b",EP_CAPTURE:"e",PROMOTION:"p",KSIDE_CASTLE:"k",QSIDE_CASTLE:"q",NULL_MOVE:"-"};var fe={NORMAL:1,CAPTURE:2,BIG_PAWN:4,EP_CAPTURE:8,PROMOTION:16,KSIDE_CASTLE:32,QSIDE_CASTLE:64,NULL_MOVE:128},lf={Event:"?",Site:"?",Date:"????.??.??",Round:"?",White:"?",Black:"?",Result:"*"},z1={WhiteTitle:null,BlackTitle:null,WhiteElo:null,BlackElo:null,WhiteUSCF:null,BlackUSCF:null,WhiteNA:null,BlackNA:null,WhiteType:null,BlackType:null,EventDate:null,EventSponsor:null,Section:null,Stage:null,Board:null,Opening:null,Variation:null,SubVariation:null,ECO:null,NIC:null,Time:null,UTCTime:null,UTCDate:null,TimeControl:null,SetUp:null,FEN:null,Termination:null,Annotator:null,Mode:null,PlyCount:null},H1={...lf,...z1},ae={a8:0,b8:1,c8:2,d8:3,e8:4,f8:5,g8:6,h8:7,a7:16,b7:17,c7:18,d7:19,e7:20,f7:21,g7:22,h7:23,a6:32,b6:33,c6:34,d6:35,e6:36,f6:37,g6:38,h6:39,a5:48,b5:49,c5:50,d5:51,e5:52,f5:53,g5:54,h5:55,a4:64,b4:65,c4:66,d4:67,e4:68,f4:69,g4:70,h4:71,a3:80,b3:81,c3:82,d3:83,e3:84,f3:85,g3:86,h3:87,a2:96,b2:97,c2:98,d2:99,e2:100,f2:101,g2:102,h2:103,a1:112,b1:113,c1:114,d1:115,e1:116,f1:117,g1:118,h1:119},sf={b:[16,32,17,15],w:[-16,-32,-17,-15]},om={n:[-18,-33,-31,-14,18,33,31,14],b:[-17,-15,17,15],r:[-16,1,16,-1],q:[-17,-16,-15,1,17,16,15,-1],k:[-17,-16,-15,1,17,16,15,-1]},G1=[20,0,0,0,0,0,0,24,0,0,0,0,0,0,20,0,0,20,0,0,0,0,0,24,0,0,0,0,0,20,0,0,0,0,20,0,0,0,0,24,0,0,0,0,20,0,0,0,0,0,0,20,0,0,0,24,0,0,0,20,0,0,0,0,0,0,0,0,20,0,0,24,0,0,20,0,0,0,0,0,0,0,0,0,0,20,2,24,2,20,0,0,0,0,0,0,0,0,0,0,0,2,53,56,53,2,0,0,0,0,0,0,24,24,24,24,24,24,56,0,56,24,24,24,24,24,24,0,0,0,0,0,0,2,53,56,53,2,0,0,0,0,0,0,0,0,0,0,0,20,2,24,2,20,0,0,0,0,0,0,0,0,0,0,20,0,0,24,0,0,20,0,0,0,0,0,0,0,0,20,0,0,0,24,0,0,0,20,0,0,0,0,0,0,20,0,0,0,0,24,0,0,0,0,20,0,0,0,0,20,0,0,0,0,0,24,0,0,0,0,0,20,0,0,20,0,0,0,0,0,0,24,0,0,0,0,0,0,20],V1=[17,0,0,0,0,0,0,16,0,0,0,0,0,0,15,0,0,17,0,0,0,0,0,16,0,0,0,0,0,15,0,0,0,0,17,0,0,0,0,16,0,0,0,0,15,0,0,0,0,0,0,17,0,0,0,16,0,0,0,15,0,0,0,0,0,0,0,0,17,0,0,16,0,0,15,0,0,0,0,0,0,0,0,0,0,17,0,16,0,15,0,0,0,0,0,0,0,0,0,0,0,0,17,16,15,0,0,0,0,0,0,0,1,1,1,1,1,1,1,0,-1,-1,-1,-1,-1,-1,-1,0,0,0,0,0,0,0,-15,-16,-17,0,0,0,0,0,0,0,0,0,0,0,0,-15,0,-16,0,-17,0,0,0,0,0,0,0,0,0,0,-15,0,0,-16,0,0,-17,0,0,0,0,0,0,0,0,-15,0,0,0,-16,0,0,0,-17,0,0,0,0,0,0,-15,0,0,0,0,-16,0,0,0,0,-17,0,0,0,0,-15,0,0,0,0,0,-16,0,0,0,0,0,-17,0,0,-15,0,0,0,0,0,0,-16,0,0,0,0,0,0,-17],W1={p:1,n:2,b:4,r:8,q:16,k:32},q1="pnbrqkPNBRQK",am=[af,Zc,Pa,Ps],X1=7,$1=6,Y1=1,K1=0,Yc={[dn]:fe.KSIDE_CASTLE,[Ps]:fe.QSIDE_CASTLE},Rs={w:[{square:ae.a1,flag:fe.QSIDE_CASTLE},{square:ae.h1,flag:fe.KSIDE_CASTLE}],b:[{square:ae.a8,flag:fe.QSIDE_CASTLE},{square:ae.h8,flag:fe.KSIDE_CASTLE}]},Z1={b:Y1,w:$1},rf="--";function or(i){return i>>4}function Ia(i){return i&15}function cm(i){return"0123456789".indexOf(i)!==-1}function yn(i){let t=Ia(i),e=or(i);return"abcdefgh".substring(t,t+1)+"87654321".substring(e,e+1)}function Ca(i){return i===Un?hi:Un}function J1(i){let t=i.split(/\s+/);if(t.length!==6)return{ok:!1,error:"Invalid FEN: must contain six space-delimited fields"};let e=parseInt(t[5],10);if(isNaN(e)||e<=0)return{ok:!1,error:"Invalid FEN: move number must be a positive integer"};let n=parseInt(t[4],10);if(isNaN(n)||n<0)return{ok:!1,error:"Invalid FEN: half move counter number must be a non-negative integer"};if(!/^(-|[abcdefgh][36])$/.test(t[3]))return{ok:!1,error:"Invalid FEN: en-passant square is invalid"};if(/[^kKqQ-]/.test(t[2]))return{ok:!1,error:"Invalid FEN: castling availability is invalid"};if(!/^(w|b)$/.test(t[1]))return{ok:!1,error:"Invalid FEN: side-to-move is invalid"};let s=t[0].split("/");if(s.length!==8)return{ok:!1,error:"Invalid FEN: piece data does not contain 8 '/'-delimited rows"};for(let o=0;o<s.length;o++){let a=0,l=!1;for(let c=0;c<s[o].length;c++)if(cm(s[o][c])){if(l)return{ok:!1,error:"Invalid FEN: piece data is invalid (consecutive number)"};a+=parseInt(s[o][c],10),l=!0}else{if(!/^[prnbqkPRNBQK]$/.test(s[o][c]))return{ok:!1,error:"Invalid FEN: piece data is invalid (invalid piece)"};a+=1,l=!1}if(a!==8)return{ok:!1,error:"Invalid FEN: piece data is invalid (too many squares in rank)"}}if(t[3][1]=="3"&&t[1]=="w"||t[3][1]=="6"&&t[1]=="b")return{ok:!1,error:"Invalid FEN: illegal en-passant square"};let r=[{color:"white",regex:/K/g},{color:"black",regex:/k/g}];for(let{color:o,regex:a}of r){if(!a.test(t[0]))return{ok:!1,error:`Invalid FEN: missing ${o} king`};if((t[0].match(a)||[]).length>1)return{ok:!1,error:`Invalid FEN: too many ${o} kings`}}return Array.from(s[0]+s[7]).some(o=>o.toUpperCase()==="P")?{ok:!1,error:"Invalid FEN: some pawns are on the edge rows"}:{ok:!0}}function Q1(i,t){let e=i.from,n=i.to,s=i.piece,r=0,o=0,a=0;for(let l=0,c=t.length;l<c;l++){let f=t[l].from,u=t[l].to,h=t[l].piece;s===h&&e!==f&&n===u&&(r++,or(e)===or(f)&&o++,Ia(e)===Ia(f)&&a++)}return r>0?o>0&&a>0?yn(e):a>0?yn(e).charAt(1):yn(e).charAt(0):""}function Cs(i,t,e,n,s,r=void 0,o=fe.NORMAL){let a=or(n);if(s===sn&&(a===X1||a===K1))for(let l=0;l<am.length;l++){let c=am[l];i.push({color:t,from:e,to:n,piece:s,captured:r,promotion:c,flags:o|fe.PROMOTION})}else i.push({color:t,from:e,to:n,piece:s,captured:r,flags:o})}function lm(i){let t=i.charAt(0);return t>="a"&&t<="h"?i.match(/[a-h]\d.*[a-h]\d/)?void 0:sn:(t=t.toLowerCase(),t==="o"?dn:t)}function of(i){return i.replace(/=/,"").replace(/[+#]?[?!]*$/,"")}var Is=class{constructor(t=nf,{skipValidation:e=!1}={}){Ye(this,"_board",new Array(128));Ye(this,"_turn",Un);Ye(this,"_header",{});Ye(this,"_kings",{w:En,b:En});Ye(this,"_epSquare",-1);Ye(this,"_halfMoves",0);Ye(this,"_moveNumber",0);Ye(this,"_history",[]);Ye(this,"_comments",{});Ye(this,"_castling",{w:0,b:0});Ye(this,"_hash",0n);Ye(this,"_positionCount",new Map);this.load(t,{skipValidation:e})}clear({preserveHeaders:t=!1}={}){this._board=new Array(128),this._kings={w:En,b:En},this._turn=Un,this._castling={w:0,b:0},this._epSquare=En,this._halfMoves=0,this._moveNumber=1,this._history=[],this._comments={},this._header=t?this._header:{...H1},this._hash=this._computeHash(),this._positionCount=new Map,this._header.SetUp=null,this._header.FEN=null}load(t,{skipValidation:e=!1,preserveHeaders:n=!1}={}){let s=t.split(/\s+/);if(s.length>=2&&s.length<6){let a=["-","-","0","1"];t=s.concat(a.slice(-(6-s.length))).join(" ")}if(s=t.split(/\s+/),!e){let{ok:a,error:l}=J1(t);if(!a)throw new Error(l)}let r=s[0],o=0;this.clear({preserveHeaders:n});for(let a=0;a<r.length;a++){let l=r.charAt(a);if(l==="/")o+=8;else if(cm(l))o+=parseInt(l,10);else{let c=l<"a"?Un:hi;this._put({type:l.toLowerCase(),color:c},yn(o)),o++}}this._turn=s[1],s[2].indexOf("K")>-1&&(this._castling.w|=fe.KSIDE_CASTLE),s[2].indexOf("Q")>-1&&(this._castling.w|=fe.QSIDE_CASTLE),s[2].indexOf("k")>-1&&(this._castling.b|=fe.KSIDE_CASTLE),s[2].indexOf("q")>-1&&(this._castling.b|=fe.QSIDE_CASTLE),this._epSquare=s[3]==="-"?En:ae[s[3]],this._halfMoves=parseInt(s[4],10),this._moveNumber=parseInt(s[5],10),this._hash=this._computeHash(),this._updateSetup(t),this._incPositionCount()}fen({forceEnpassantSquare:t=!1}={}){let e=0,n="";for(let o=ae.a8;o<=ae.h1;o++){if(this._board[o]){e>0&&(n+=e,e=0);let{color:a,type:l}=this._board[o];n+=a===Un?l.toUpperCase():l.toLowerCase()}else e++;o+1&136&&(e>0&&(n+=e),o!==ae.h1&&(n+="/"),e=0,o+=8)}let s="";this._castling[Un]&fe.KSIDE_CASTLE&&(s+="K"),this._castling[Un]&fe.QSIDE_CASTLE&&(s+="Q"),this._castling[hi]&fe.KSIDE_CASTLE&&(s+="k"),this._castling[hi]&fe.QSIDE_CASTLE&&(s+="q"),s=s||"-";let r="-";if(this._epSquare!==En)if(t)r=yn(this._epSquare);else{let o=this._epSquare+(this._turn===Un?16:-16),a=[o+1,o-1];for(let l of a){if(l&136)continue;let c=this._turn;if(this._board[l]?.color===c&&this._board[l]?.type===sn){this._makeMove({color:c,from:l,to:this._epSquare,piece:sn,captured:sn,flags:fe.EP_CAPTURE});let f=!this._isKingAttacked(c);if(this._undoMove(),f){r=yn(this._epSquare);break}}}}return[n,this._turn,s,r,this._halfMoves,this._moveNumber].join(" ")}_pieceKey(t){if(!this._board[t])return 0n;let{color:e,type:n}=this._board[t],s={w:0,b:1}[e],r={p:0,n:1,b:2,r:3,q:4,k:5}[n];return O1[s][r][t]}_epKey(){return this._epSquare===En?0n:B1[this._epSquare&7]}_castlingKey(){let t=this._castling.w>>5|this._castling.b>>3;return k1[t]}_computeHash(){let t=0n;for(let e=ae.a8;e<=ae.h1;e++){if(e&136){e+=7;continue}this._board[e]&&(t^=this._pieceKey(e))}return t^=this._epKey(),t^=this._castlingKey(),this._turn==="b"&&(t^=ef),t}_updateSetup(t){this._history.length>0||(t!==nf?(this._header.SetUp="1",this._header.FEN=t):(this._header.SetUp=null,this._header.FEN=null))}reset(){this.load(nf)}get(t){return this._board[ae[t]]}findPiece(t){let e=[];for(let n=ae.a8;n<=ae.h1;n++){if(n&136){n+=7;continue}!this._board[n]||this._board[n]?.color!==t.color||this._board[n].color===t.color&&this._board[n].type===t.type&&e.push(yn(n))}return e}put({type:t,color:e},n){return this._put({type:t,color:e},n)?(this._updateCastlingRights(),this._updateEnPassantSquare(),this._updateSetup(this.fen()),!0):!1}_set(t,e){this._hash^=this._pieceKey(t),this._board[t]=e,this._hash^=this._pieceKey(t)}_put({type:t,color:e},n){if(q1.indexOf(t.toLowerCase())===-1||!(n in ae))return!1;let s=ae[n];if(t==dn&&!(this._kings[e]==En||this._kings[e]==s))return!1;let r=this._board[s];return r&&r.type===dn&&(this._kings[r.color]=En),this._set(s,{type:t,color:e}),t===dn&&(this._kings[e]=s),!0}_clear(t){this._hash^=this._pieceKey(t),delete this._board[t]}remove(t){let e=this.get(t);return this._clear(ae[t]),e&&e.type===dn&&(this._kings[e.color]=En),this._updateCastlingRights(),this._updateEnPassantSquare(),this._updateSetup(this.fen()),e}_updateCastlingRights(){this._hash^=this._castlingKey();let t=this._board[ae.e1]?.type===dn&&this._board[ae.e1]?.color===Un,e=this._board[ae.e8]?.type===dn&&this._board[ae.e8]?.color===hi;(!t||this._board[ae.a1]?.type!==Pa||this._board[ae.a1]?.color!==Un)&&(this._castling.w&=-65),(!t||this._board[ae.h1]?.type!==Pa||this._board[ae.h1]?.color!==Un)&&(this._castling.w&=-33),(!e||this._board[ae.a8]?.type!==Pa||this._board[ae.a8]?.color!==hi)&&(this._castling.b&=-65),(!e||this._board[ae.h8]?.type!==Pa||this._board[ae.h8]?.color!==hi)&&(this._castling.b&=-33),this._hash^=this._castlingKey()}_updateEnPassantSquare(){if(this._epSquare===En)return;let t=this._epSquare+(this._turn===Un?-16:16),e=this._epSquare+(this._turn===Un?16:-16),n=[e+1,e-1];if(this._board[t]!==null||this._board[this._epSquare]!==null||this._board[e]?.color!==Ca(this._turn)||this._board[e]?.type!==sn){this._hash^=this._epKey(),this._epSquare=En;return}let s=r=>!(r&136)&&this._board[r]?.color===this._turn&&this._board[r]?.type===sn;n.some(s)||(this._hash^=this._epKey(),this._epSquare=En)}_attacked(t,e,n){let s=[];for(let r=ae.a8;r<=ae.h1;r++){if(r&136){r+=7;continue}if(this._board[r]===void 0||this._board[r].color!==t)continue;let o=this._board[r],a=r-e;if(a===0)continue;let l=a+119;if(G1[l]&W1[o.type]){if(o.type===sn){if(a>0&&o.color===Un||a<=0&&o.color===hi)if(n)s.push(yn(r));else return!0;continue}if(o.type==="n"||o.type==="k")if(n){s.push(yn(r));continue}else return!0;let c=V1[l],f=r+c,u=!1;for(;f!==e;){if(this._board[f]!=null){u=!0;break}f+=c}if(!u)if(n){s.push(yn(r));continue}else return!0}}return n?s:!1}attackers(t,e){return e?this._attacked(e,ae[t],!0):this._attacked(this._turn,ae[t],!0)}_isKingAttacked(t){let e=this._kings[t];return e===-1?!1:this._attacked(Ca(t),e)}hash(){return this._hash.toString(16)}isAttacked(t,e){return this._attacked(e,ae[t])}isCheck(){return this._isKingAttacked(this._turn)}inCheck(){return this.isCheck()}isCheckmate(){return this.isCheck()&&this._moves().length===0}isStalemate(){return!this.isCheck()&&this._moves().length===0}isInsufficientMaterial(){let t={b:0,n:0,r:0,q:0,k:0,p:0},e=[],n=0,s=0;for(let r=ae.a8;r<=ae.h1;r++){if(s=(s+1)%2,r&136){r+=7;continue}let o=this._board[r];o&&(t[o.type]=o.type in t?t[o.type]+1:1,o.type===Zc&&e.push(s),n++)}if(n===2)return!0;if(n===3&&(t[Zc]===1||t[af]===1))return!0;if(n===t[Zc]+2){let r=0,o=e.length;for(let a=0;a<o;a++)r+=e[a];if(r===0||r===o)return!0}return!1}isThreefoldRepetition(){return this._getPositionCount(this._hash)>=3}isDrawByFiftyMoves(){return this._halfMoves>=100}isDraw(){return this.isDrawByFiftyMoves()||this.isStalemate()||this.isInsufficientMaterial()||this.isThreefoldRepetition()}isGameOver(){return this.isCheckmate()||this.isDraw()}moves({verbose:t=!1,square:e=void 0,piece:n=void 0}={}){let s=this._moves({square:e,piece:n});return t?s.map(r=>new to(this,r)):s.map(r=>this._moveToSan(r,s))}_moves({legal:t=!0,piece:e=void 0,square:n=void 0}={}){let s=n?n.toLowerCase():void 0,r=e?.toLowerCase(),o=[],a=this._turn,l=Ca(a),c=ae.a8,f=ae.h1,u=!1;if(s)if(s in ae)c=f=ae[s],u=!0;else return[];for(let d=c;d<=f;d++){if(d&136){d+=7;continue}if(!this._board[d]||this._board[d].color===l)continue;let{type:g}=this._board[d],v;if(g===sn){if(r&&r!==g)continue;v=d+sf[a][0],this._board[v]||(Cs(o,a,d,v,sn),v=d+sf[a][1],Z1[a]===or(d)&&!this._board[v]&&Cs(o,a,d,v,sn,void 0,fe.BIG_PAWN));for(let m=2;m<4;m++)v=d+sf[a][m],!(v&136)&&(this._board[v]?.color===l?Cs(o,a,d,v,sn,this._board[v].type,fe.CAPTURE):v===this._epSquare&&Cs(o,a,d,v,sn,sn,fe.EP_CAPTURE))}else{if(r&&r!==g)continue;for(let m=0,_=om[g].length;m<_;m++){let x=om[g][m];for(v=d;v+=x,!(v&136);){if(!this._board[v])Cs(o,a,d,v,g);else{if(this._board[v].color===a)break;Cs(o,a,d,v,g,this._board[v].type,fe.CAPTURE);break}if(g===af||g===dn)break}}}}if((r===void 0||r===dn)&&(!u||f===this._kings[a])){if(this._castling[a]&fe.KSIDE_CASTLE){let d=this._kings[a],g=d+2;!this._board[d+1]&&!this._board[g]&&!this._attacked(l,this._kings[a])&&!this._attacked(l,d+1)&&!this._attacked(l,g)&&Cs(o,a,this._kings[a],g,dn,void 0,fe.KSIDE_CASTLE)}if(this._castling[a]&fe.QSIDE_CASTLE){let d=this._kings[a],g=d-2;!this._board[d-1]&&!this._board[d-2]&&!this._board[d-3]&&!this._attacked(l,this._kings[a])&&!this._attacked(l,d-1)&&!this._attacked(l,g)&&Cs(o,a,this._kings[a],g,dn,void 0,fe.QSIDE_CASTLE)}}if(!t||this._kings[a]===-1)return o;let h=[];for(let d=0,g=o.length;d<g;d++)this._makeMove(o[d]),this._isKingAttacked(a)||h.push(o[d]),this._undoMove();return h}move(t,{strict:e=!1}={}){let n=null;if(typeof t=="string")n=this._moveFromSan(t,e);else if(t===null)n=this._moveFromSan(rf,e);else if(typeof t=="object"){let r=this._moves();for(let o=0,a=r.length;o<a;o++)if(t.from===yn(r[o].from)&&t.to===yn(r[o].to)&&(!("promotion"in r[o])||t.promotion===r[o].promotion)){n=r[o];break}}if(!n)throw typeof t=="string"?new Error(`Invalid move: ${t}`):new Error(`Invalid move: ${JSON.stringify(t)}`);if(this.isCheck()&&n.flags&fe.NULL_MOVE)throw new Error("Null move not allowed when in check");let s=new to(this,n);return this._makeMove(n),this._incPositionCount(),s}_push(t){this._history.push({move:t,kings:{b:this._kings.b,w:this._kings.w},turn:this._turn,castling:{b:this._castling.b,w:this._castling.w},epSquare:this._epSquare,halfMoves:this._halfMoves,moveNumber:this._moveNumber})}_movePiece(t,e){this._hash^=this._pieceKey(t),this._board[e]=this._board[t],delete this._board[t],this._hash^=this._pieceKey(e)}_makeMove(t){let e=this._turn,n=Ca(e);if(this._push(t),t.flags&fe.NULL_MOVE){e===hi&&this._moveNumber++,this._halfMoves++,this._turn=n,this._epSquare=En;return}if(this._hash^=this._epKey(),this._hash^=this._castlingKey(),t.captured&&(this._hash^=this._pieceKey(t.to)),this._movePiece(t.from,t.to),t.flags&fe.EP_CAPTURE&&(this._turn===hi?this._clear(t.to-16):this._clear(t.to+16)),t.promotion&&(this._clear(t.to),this._set(t.to,{type:t.promotion,color:e})),this._board[t.to].type===dn){if(this._kings[e]=t.to,t.flags&fe.KSIDE_CASTLE){let s=t.to-1,r=t.to+1;this._movePiece(r,s)}else if(t.flags&fe.QSIDE_CASTLE){let s=t.to+1,r=t.to-2;this._movePiece(r,s)}this._castling[e]=0}if(this._castling[e]){for(let s=0,r=Rs[e].length;s<r;s++)if(t.from===Rs[e][s].square&&this._castling[e]&Rs[e][s].flag){this._castling[e]^=Rs[e][s].flag;break}}if(this._castling[n]){for(let s=0,r=Rs[n].length;s<r;s++)if(t.to===Rs[n][s].square&&this._castling[n]&Rs[n][s].flag){this._castling[n]^=Rs[n][s].flag;break}}if(this._hash^=this._castlingKey(),t.flags&fe.BIG_PAWN){let s;e===hi?s=t.to-16:s=t.to+16,!(t.to-1&136)&&this._board[t.to-1]?.type===sn&&this._board[t.to-1]?.color===n||!(t.to+1&136)&&this._board[t.to+1]?.type===sn&&this._board[t.to+1]?.color===n?(this._epSquare=s,this._hash^=this._epKey()):this._epSquare=En}else this._epSquare=En;t.piece===sn?this._halfMoves=0:t.flags&(fe.CAPTURE|fe.EP_CAPTURE)?this._halfMoves=0:this._halfMoves++,e===hi&&this._moveNumber++,this._turn=n,this._hash^=ef}undo(){let t=this._hash,e=this._undoMove();if(e){let n=new to(this,e);return this._decPositionCount(t),n}return null}_undoMove(){let t=this._history.pop();if(t===void 0)return null;this._hash^=this._epKey(),this._hash^=this._castlingKey();let e=t.move;this._kings=t.kings,this._turn=t.turn,this._castling=t.castling,this._epSquare=t.epSquare,this._halfMoves=t.halfMoves,this._moveNumber=t.moveNumber,this._hash^=this._epKey(),this._hash^=this._castlingKey(),this._hash^=ef;let n=this._turn,s=Ca(n);if(e.flags&fe.NULL_MOVE)return e;if(this._movePiece(e.to,e.from),e.piece&&(this._clear(e.from),this._set(e.from,{type:e.piece,color:n})),e.captured)if(e.flags&fe.EP_CAPTURE){let r;n===hi?r=e.to-16:r=e.to+16,this._set(r,{type:sn,color:s})}else this._set(e.to,{type:e.captured,color:s});if(e.flags&(fe.KSIDE_CASTLE|fe.QSIDE_CASTLE)){let r,o;e.flags&fe.KSIDE_CASTLE?(r=e.to+1,o=e.to-1):(r=e.to-2,o=e.to+1),this._movePiece(o,r)}return e}pgn({newline:t=`
`,maxWidth:e=0}={}){let n=[],s=!1;for(let h in this._header)this._header[h]&&n.push(`[${h} "${this._header[h]}"]`+t),s=!0;s&&this._history.length&&n.push(t);let r=h=>{let d=this._comments[this.fen()];if(typeof d<"u"){let g=h.length>0?" ":"";h=`${h}${g}{${d}}`}return h},o=[];for(;this._history.length>0;)o.push(this._undoMove());let a=[],l="";for(o.length===0&&a.push(r(""));o.length>0;){l=r(l);let h=o.pop();if(!h)break;if(!this._history.length&&h.color==="b"){let d=`${this._moveNumber}. ...`;l=l?`${l} ${d}`:d}else h.color==="w"&&(l.length&&a.push(l),l=this._moveNumber+".");l=l+" "+this._moveToSan(h,this._moves({legal:!0})),this._makeMove(h)}if(l.length&&a.push(r(l)),a.push(this._header.Result||"*"),e===0)return n.join("")+a.join(" ");let c=function(){return n.length>0&&n[n.length-1]===" "?(n.pop(),!0):!1},f=function(h,d){for(let g of d.split(" "))if(g){if(h+g.length>e){for(;c();)h--;n.push(t),h=0}n.push(g),h+=g.length,n.push(" "),h++}return c()&&h--,h},u=0;for(let h=0;h<a.length;h++){if(u+a[h].length>e&&a[h].includes("{")){u=f(u,a[h]);continue}u+a[h].length>e&&h!==0?(n[n.length-1]===" "&&n.pop(),n.push(t),u=0):h!==0&&(n.push(" "),u++),n.push(a[h]),u+=a[h].length}return n.join("")}header(...t){for(let e=0;e<t.length;e+=2)typeof t[e]=="string"&&typeof t[e+1]=="string"&&(this._header[t[e]]=t[e+1]);return this._header}setHeader(t,e){return this._header[t]=e??lf[t]??null,this.getHeaders()}removeHeader(t){return t in this._header?(this._header[t]=lf[t]||null,!0):!1}getHeaders(){let t={};for(let[e,n]of Object.entries(this._header))n!==null&&(t[e]=n);return t}loadPgn(t,{strict:e=!1,newlineChar:n=`\r?
`}={}){n!==`\r?
`&&(t=t.replace(new RegExp(n,"g"),`
`));let s=U1(t);this.reset();let r=s.headers,o="";for(let c in r)c.toLowerCase()==="fen"&&(o=r[c]),this.header(c,r[c]);if(!e)o&&this.load(o,{preserveHeaders:!0});else if(r.SetUp==="1"){if(!("FEN"in r))throw new Error("Invalid PGN: FEN tag must be supplied with SetUp tag");this.load(r.FEN,{preserveHeaders:!0})}let a=s.root;for(;a;){if(a.move){let c=this._moveFromSan(a.move,e);if(c==null)throw new Error(`Invalid move in PGN: ${a.move}`);this._makeMove(c),this._incPositionCount()}a.comment!==void 0&&(this._comments[this.fen()]=a.comment),a=a.variations[0]}let l=s.result;l&&Object.keys(this._header).length&&this._header.Result!==l&&this.setHeader("Result",l)}_moveToSan(t,e){let n="";if(t.flags&fe.KSIDE_CASTLE)n="O-O";else if(t.flags&fe.QSIDE_CASTLE)n="O-O-O";else{if(t.flags&fe.NULL_MOVE)return rf;if(t.piece!==sn){let s=Q1(t,e);n+=t.piece.toUpperCase()+s}t.flags&(fe.CAPTURE|fe.EP_CAPTURE)&&(t.piece===sn&&(n+=yn(t.from)[0]),n+="x"),n+=yn(t.to),t.promotion&&(n+="="+t.promotion.toUpperCase())}return this._makeMove(t),this.isCheck()&&(this.isCheckmate()?n+="#":n+="+"),this._undoMove(),n}_moveFromSan(t,e=!1){let n=of(t);if(e||(n==="0-0"?n="O-O":n==="0-0-0"&&(n="O-O-O")),n==rf)return{color:this._turn,from:0,to:0,piece:"k",flags:fe.NULL_MOVE};let s=lm(n),r=this._moves({legal:!0,piece:s});for(let h=0,d=r.length;h<d;h++)if(n===of(this._moveToSan(r[h],r)))return r[h];if(e)return null;let o,a,l,c,f,u=!1;if(a=n.match(/([pnbrqkPNBRQK])?([a-h][1-8])x?-?([a-h][1-8])([qrbnQRBN])?/),a?(o=a[1],l=a[2],c=a[3],f=a[4],l.length==1&&(u=!0)):(a=n.match(/([pnbrqkPNBRQK])?([a-h]?[1-8]?)x?-?([a-h][1-8])([qrbnQRBN])?/),a&&(o=a[1],l=a[2],c=a[3],f=a[4],l.length==1&&(u=!0))),s=lm(n),r=this._moves({legal:!0,piece:o||s}),!c)return null;for(let h=0,d=r.length;h<d;h++)if(l){if((!o||o.toLowerCase()==r[h].piece)&&ae[l]==r[h].from&&ae[c]==r[h].to&&(!f||f.toLowerCase()==r[h].promotion))return r[h];if(u){let g=yn(r[h].from);if((!o||o.toLowerCase()==r[h].piece)&&ae[c]==r[h].to&&(l==g[0]||l==g[1])&&(!f||f.toLowerCase()==r[h].promotion))return r[h]}}else if(n===of(this._moveToSan(r[h],r)).replace("x",""))return r[h];return null}ascii(){let t=`   +------------------------+
`;for(let e=ae.a8;e<=ae.h1;e++){if(Ia(e)===0&&(t+=" "+"87654321"[or(e)]+" |"),this._board[e]){let n=this._board[e].type,r=this._board[e].color===Un?n.toUpperCase():n.toLowerCase();t+=" "+r+" "}else t+=" . ";e+1&136&&(t+=`|
`,e+=8)}return t+=`   +------------------------+
`,t+="     a  b  c  d  e  f  g  h",t}perft(t){let e=this._moves({legal:!1}),n=0,s=this._turn;for(let r=0,o=e.length;r<o;r++)this._makeMove(e[r]),this._isKingAttacked(s)||(t-1>0?n+=this.perft(t-1):n++),this._undoMove();return n}setTurn(t){return this._turn==t?!1:(this.move("--"),!0)}turn(){return this._turn}board(){let t=[],e=[];for(let n=ae.a8;n<=ae.h1;n++)this._board[n]==null?e.push(null):e.push({square:yn(n),type:this._board[n].type,color:this._board[n].color}),n+1&136&&(t.push(e),e=[],n+=8);return t}squareColor(t){if(t in ae){let e=ae[t];return(or(e)+Ia(e))%2===0?"light":"dark"}return null}history({verbose:t=!1}={}){let e=[],n=[];for(;this._history.length>0;)e.push(this._undoMove());for(;;){let s=e.pop();if(!s)break;t?n.push(new to(this,s)):n.push(this._moveToSan(s,this._moves())),this._makeMove(s)}return n}_getPositionCount(t){return this._positionCount.get(t)??0}_incPositionCount(){this._positionCount.set(this._hash,(this._positionCount.get(this._hash)??0)+1)}_decPositionCount(t){let e=this._positionCount.get(t)??0;e===1?this._positionCount.delete(t):this._positionCount.set(t,e-1)}_pruneComments(){let t=[],e={},n=s=>{s in this._comments&&(e[s]=this._comments[s])};for(;this._history.length>0;)t.push(this._undoMove());for(n(this.fen());;){let s=t.pop();if(!s)break;this._makeMove(s),n(this.fen())}this._comments=e}getComment(){return this._comments[this.fen()]}setComment(t){this._comments[this.fen()]=t.replace("{","[").replace("}","]")}deleteComment(){return this.removeComment()}removeComment(){let t=this._comments[this.fen()];return delete this._comments[this.fen()],t}getComments(){return this._pruneComments(),Object.keys(this._comments).map(t=>({fen:t,comment:this._comments[t]}))}deleteComments(){return this.removeComments()}removeComments(){return this._pruneComments(),Object.keys(this._comments).map(t=>{let e=this._comments[t];return delete this._comments[t],{fen:t,comment:e}})}setCastlingRights(t,e){for(let s of[dn,Ps])e[s]!==void 0&&(e[s]?this._castling[t]|=Yc[s]:this._castling[t]&=~Yc[s]);this._updateCastlingRights();let n=this.getCastlingRights(t);return(e[dn]===void 0||e[dn]===n[dn])&&(e[Ps]===void 0||e[Ps]===n[Ps])}getCastlingRights(t){return{[dn]:(this._castling[t]&Yc[dn])!==0,[Ps]:(this._castling[t]&Yc[Ps])!==0}}moveNumber(){return this._moveNumber}};var um={1:["a1","b1"],2:["a1","b1","a2","b2"]},La=(i={})=>({n:1,mode:1,rule:"free",clock:0,hw:!0,h:null,seats:{a1:null,b1:null,a2:null,b2:null},on:!1,sv:0,u:0,m:[],ms:[],e:null,d:{w:-1,b:-1},ub:{w:-1,b:-1},re:{a:0,b:0},sc:[0,0,0],...i}),Qc=i=>"abcdefgh"[i&15]+(8-(i>>4)),no=class{constructor(t,e){this.c=e?new Is(e):new Is,this.std=t,this.taken=[],this.dead=null,this.log=[]}get turn(){return this.c.turn()}get(t){return this.c.get(t)}board(){return this.c.board()}raw(t,e=!1){return this.dead?[]:this.c._moves({legal:e,...t?{square:t}:{}})}moves(t){return this.raw(t,this.std).map(e=>({from:Qc(e.from),to:Qc(e.to),captured:e.captured,promotion:e.promotion}))}push(t){let e=this.raw(t.slice(0,2),this.std).find(n=>Qc(n.from)===t.slice(0,2)&&Qc(n.to)===t.slice(2,4)&&(n.promotion??"")===(t[4]??""));return e?(this.c._makeMove(e),this.c._incPositionCount(),e.captured&&(this.taken.push({by:e.color,t:e.captured}),e.captured==="k"&&(this.dead=e.color)),this.log.push({c:e.color,t:e.piece,x:e.captured,p:e.promotion,castle:e.piece==="k"&&Math.abs((e.from&15)-(e.to&15))===2,check:!this.dead&&this.c.isCheck()}),!0):!1}inCheck(){return!this.dead&&this.c.isCheck()}canTakeKing(){return this.raw().some(t=>t.captured==="k")}};function ui(i,t){let e=new no(t==="std");for(let n of i)if(!e.push(n))return null;return e}var Jn=i=>i.u*1e4+i.m.length,Na=i=>[i.n,i.sv,i.u,i.m.length,i.e?1:0,i.d.w,i.d.b,i.ub.w,i.ub.b,i.re.a,i.re.b].join("."),j1=i=>i===null||typeof i?.id=="string"&&i.id.length<24&&typeof i.nm=="string"&&i.nm.length<24,ar=i=>Number.isInteger(i);function io(i){return!!i&&ar(i.n)&&i.n>0&&ar(i.u)&&i.u>=0&&(i.mode===1||i.mode===2)&&(i.rule==="free"||i.rule==="std")&&ar(i.clock)&&i.clock>=0&&i.clock<=180&&ar(i.sv)&&i.seats&&["a1","a2","b1","b2"].every(t=>j1(i.seats[t]))&&Array.isArray(i.m)&&i.m.length<1600&&i.m.every(t=>/^[a-h][1-8][a-h][1-8][qrbn]?$/.test(t))&&Array.isArray(i.ms)&&i.ms.length===i.m.length&&i.ms.every(t=>ar(t)&&t>=0)&&[i.d,i.ub].every(t=>t&&ar(t.w)&&ar(t.b))&&i.re&&Array.isArray(i.sc)&&i.sc.length===3}var cf=(i,t)=>JSON.stringify(t)<JSON.stringify(i)?t:i,hm=(i,t)=>({w:Math.max(i.w,t.w),b:Math.max(i.b,t.b)});function fm(i,t){if(!io(t))return i;let e=l=>({seats:l.seats,sv:l.sv,on:l.on,mode:l.mode,rule:l.rule,clock:l.clock,h:l.h}),n=t.sv>i.sv?e(t):t.sv<i.sv?e(i):cf(e(i),e(t)),s=t.n-i.n||t.u-i.u;if(s<0)return{...i,...n};if(s>0)return ui(t.m,t.rule)?{...t,...n}:{...i,...n};let r=i.m.join(),o=t.m.join(),a=i;return r!==o?(t.m.length>i.m.length||t.m.length===i.m.length&&o<r)&&ui(t.m,t.rule)&&(a=t):i.ms.join()!==t.ms.join()&&(a=cf(i.ms,t.ms)===t.ms?t:i),{...i,...n,m:a.m,ms:a.ms,e:i.e&&t.e?cf(i.e,t.e):i.e??t.e,d:hm(i.d,t.d),ub:hm(i.ub,t.ub),re:{a:i.re.a|t.re.a,b:i.re.b|t.re.b}}}var Ls=(i,t)=>t==="a"===i.hw?"w":"b",jc=(i,t)=>t==="w"===i.hw?"a":"b";function hf(i){let t=i.m.length;return jc(i,t%2?"b":"w")+(i.mode===2?(t>>1)%2+1:1)}var th=i=>i>=2;function uf(i,t,e=0){if(!i.clock)return null;let n=i.clock*6e4;return i.ms.forEach((s,r)=>{(r%2?"b":"w")===t&&(n-=s)}),(i.m.length%2?"b":"w")===t&&th(i.m.length)&&(n-=e),n}function Da(i,t){let e=i.m.length,n=(e-1)%2?"b":"w";return e<1?0:n===t?1:e>=2?2:0}function ff(i,t){let e=Da(i,t);return e?{...i,u:i.u+1,m:i.m.slice(0,-e),ms:i.ms.slice(0,-e),e:null,d:{w:-1,b:-1},ub:{w:-1,b:-1},re:{a:0,b:0}}:i}function Ua(i,t){return t.dead?{win:t.dead,why:"king"}:i.e?.r==="resign"||i.e?.r==="time"?{win:i.e.by==="w"?"b":"w",why:i.e.r}:i.d.w===Jn(i)&&i.d.b===Jn(i)?{win:null,why:"agreed"}:!i.m.length||!t.std&&t.canTakeKing()?null:t.c.isCheckmate()?{win:t.turn==="w"?"b":"w",why:"mate"}:t.c.isStalemate()?{win:null,why:"stalemate"}:t.c.isInsufficientMaterial()?{win:null,why:"material"}:t.c.isThreefoldRepetition()?{win:null,why:"repeat"}:t.c.isDrawByFiftyMoves()?{win:null,why:"fifty"}:null}function df(i,t=ui(i.m,i.rule)){let e=Ua(i,t),n=[...i.sc];return e&&n[e.win?jc(i,e.win)==="a"?0:1:2]++,n}var dm=i=>La({n:i.n+1,mode:i.mode,rule:i.rule,clock:i.clock,h:i.h,hw:!i.hw,seats:i.seats,sv:i.sv,on:i.on,sc:df(i)});var tM="stockfish-19-lite-single.js",so=null,lr=null,pm=Promise.resolve(),pf=null;function mm(){return lr||(lr=new Promise((i,t)=>{try{so=new Worker(tM)}catch(n){return lr=null,t(n)}let e=setTimeout(()=>{lr=null,t(new Error("engine timeout"))},2e4);so.onmessage=n=>{let s=String(n.data);s==="uciok"?so.postMessage("isready"):s==="readyok"&&e&&(clearTimeout(e),i()),pf?.(s)},so.onerror=n=>{clearTimeout(e),lr=null,t(n)},so.postMessage("uci")}),lr)}var eh=i=>so.postMessage(i);function eM(i){let t=pm.then(()=>mm()).then(i);return pm=t.catch(()=>{}),t}function gm(i,t,e={}){return eM(()=>new Promise(n=>{let s=null;pf=r=>{let o=r.match(/score (cp|mate) (-?\d+)/);if(o&&/ pv /.test(r)&&(s=o[1]==="cp"?{cp:+o[2]}:{mate:+o[2]}),r.startsWith("bestmove")){pf=null;let a=r.split(" ")[1];n({best:a&&a!=="(none)"?a:null,score:s})}},eh("setoption name Skill Level value "+(e.skill??20)),eh("ucinewgame"),eh("position fen "+i),eh("go "+t)}))}var ro=[{name:"\u0647\u0627\u0648\u064A",skill:0,go:"depth 1",random:.3},{name:"\u0645\u062A\u0648\u0633\u0637",skill:3,go:"depth 3",random:.1},{name:"\u0645\u062A\u0642\u062F\u0645",skill:8,go:"depth 6",random:0},{name:"\u062E\u0628\u064A\u0631",skill:14,go:"depth 10",random:0},{name:"\u0645\u062D\u062A\u0631\u0641",skill:20,go:"movetime 1200",random:0}];async function _m(i,t,e){let n=ro[t]??ro[0];return n.random&&e.length&&Math.random()<n.random?e[Math.floor(Math.random()*e.length)]:(await gm(i,n.go,{skill:n.skill})).best}async function xm(i,t="depth 11 movetime 450"){let e=await gm(i,t,{skill:20}),n=e.score,s=n?n.cp!==void 0?n.cp:n.mate>0?1e3:(n.mate<0,-1e3):0;return{v:Math.max(-1e3,Math.min(1e3,s)),best:e.best}}var vm=()=>mm().catch(()=>{});var mf=[["r3kbnr/1pp3pp/pqp2p2/4p3/4P1Q1/7P/PPP2PP1/RNBR2K1 b kq - 3 10","c6c5","g4d7",829,"m1"],["r1bq1rk1/pppp2pp/8/2b1P3/2P3Q1/2N1P3/PP3KPP/R4B1R w - - 1 12","f2g1","c5e3",840,"m1"],["3k4/1R1P3p/p3p1r1/2p1P1p1/8/P7/2P3P1/6K1 b - - 0 35","g6g7","b7b8 d8d7 b8b7 d7c6 b7g7",841,""],["7k/pp3r1p/3b4/1B6/P5QP/2P3P1/5P1K/3r4 w - - 11 37","b5c4","f7f2 h2h3 d1h1",852,"m2"],["1r6/8/8/2k5/8/3R4/2K5/8 b - - 81 92","b8c8","d3c3 c5d4 c3c8",857,""],["4r3/p1p1rk1p/3b1Np1/2p5/5q2/2Q4P/PPP1RPP1/4R1K1 w - - 3 27","f6e8","f4h2 g1f1 h2h1",874,"m2"],["Q7/pppkbpB1/8/8/1np5/2Nq1b2/PP3PPP/R3K2R w KQ - 1 17","g2f3","b4c2",878,"m1"],["rn3rk1/pb3ppp/1p3b2/3qp1B1/8/P2B2N1/1PP3PP/R2Q1RK1 w - - 0 18","g5f6","d5g2",889,"m1"],["r4rk1/pb2qppp/4p3/8/3Q2R1/5N2/PP3PPP/R5K1 b - - 0 18","f8d8","d4g7",896,"m1"],["8/2k5/8/pPp2p1p/2P2p1P/1K3P2/8/8 b - - 4 53","c7b6","b3a4 b6b7 a4a5 b7a7 b5b6",896,""],["1r2r1k1/5pbp/5np1/p1N1p3/q1B1P3/2Q2P1P/1P4P1/2KR3R b - - 0 23","a4a1","c1c2 a1b2 c3b2 b8b2 c2b2",994,""],["8/kp6/p7/8/5R2/1P1K2N1/5p2/1r6 w - - 2 51","f4f2","b1b3 d3c4 b3g3",1046,""],["2k1rb2/ppp4r/6q1/8/PnNNnR1p/1P2P3/1BPP2PP/R2Q3K w - - 0 20","d1g4","g6g4 f4g4 e4f2 h1g1 f2g4",1121,""],["k7/1R4R1/B1p1p3/p5P1/n3N3/KP6/1q6/8 w - - 2 42","a3a4","b2a1",1161,"m1"],["r2q1r1k/pppb2pp/3p1p2/4nP1Q/4PR2/1BP5/P1P3PP/R1B3K1 b - - 9 16","d7e8","h5h7 h8h7 f4h4 e8h5 h4h5",1165,"m3"],["3rr1k1/pp2qpR1/2n1b3/2p4n/2P1p3/PPQ1P3/1B3PPP/R3N1K1 b - - 0 19","g8f8","g7g8 f8g8 c3h8",1226,"m2"],["8/8/1p6/pP4kp/P7/5PK1/8/8 b - - 0 52","h5h4","g3h3 g5f5 h3h4 f5f4 h4h5",1231,""],["8/8/2p1K1k1/2Pp3p/5P1P/8/8/8 b - - 8 49","d5d4","f4f5 g6h7 f5f6 d4d3 f6f7 d3d2 f7f8q",1247,""],["r4rk1/3q1ppp/6b1/p1np1N2/1p1P2Q1/8/PP1B2PP/R4R1K b - - 0 23","c5e4","f5h6 g7h6 g4d7",1255,""],["5rk1/pp4p1/4br2/3p3p/3Qp3/4Pq1P/PPP5/2KN1RR1 b - - 7 23","f3h3","f1f6 f8f6 d4f6",1261,""],["8/8/ppk1p3/3pP1p1/PP1K4/2N4P/8/3b4 b - - 3 37","d1a4","c3a4 c6b5 a4c3",1266,""],["4Q3/pp4pk/2p1R2p/3p4/8/2q4P/6PK/5r2 b - - 2 36","c3d4","e8g6 h7g8 e6e8 f1f8 g6e6 g8h7 e8f8",1279,""],["6rk/1QP4p/5p2/p4p2/8/P2Pr1qP/1P2p1P1/4R1RK w - - 1 35","c7c8q","g3h3 g2h3 e3h3",1287,"m2"],["r1r2nk1/pp3ppp/1n2p3/3pP3/1b1P4/1P1B1QNP/PB1q1PP1/R1R2K2 w - - 9 19","a1b1","c8c1 b1c1 d2b2",1294,""],["r3k1nr/pp2npp1/2p4p/4q2P/6b1/2N1B3/PPPQB1P1/3R2KR b kq - 1 15","g4e2","d2d7 e8f8 d7d8 a8d8 d1d8",1301,"m3"],["3q3k/1p2pR1p/1p2B1pb/2p1P1P1/P7/2P2Q1P/1P6/3r2K1 w - - 1 32","g1g2","d8d2 f3f2 d2g5",1319,""],["r2r4/pp4Q1/2kp2p1/8/1P2q3/P3P2P/6P1/2R3K1 b - - 7 30","c6b6","g7c7 b6b5 c7a5",1322,"m2"],["8/1p4k1/BPp4p/p1P3p1/7r/6R1/r7/1R4K1 b - - 3 48","h4b4","b1b4 a5b4 a6b7",1338,""],["8/5rkp/6p1/P7/3bp3/2p4P/2R2PP1/R4K2 w - - 0 27","f1e2","f7f2 e2d1 f2f1",1339,""],["5r1k/1Q4bp/3R2p1/2N1p1B1/8/2P5/1P3rPP/5qNK w - - 1 31","c5e6","f1g1 h1g1 f2f1",1354,"m2"],["8/8/R7/1r6/6PP/6K1/pk6/8 w - - 2 53","g4g5","b5b3 g3f4 b3a3 a6a3 b2a3",1550,""],["r4rk1/pp4p1/3q4/3p1p2/1P1Bp1nK/N1P1PP2/P3Q1P1/R4R2 w - - 1 21","f3g4","d6h2 h4g5 h2h6",1553,"m2"],["r4rk1/p3bppp/2p1p3/3pP3/4qPQ1/P3B3/1PP3PP/1R3R1K w - - 0 18","g4e2","d5d4 e2c4 e4e3 b1e1 e3d2",1577,""],["8/1R1b3r/2p5/4N1kp/4P3/3PK3/8/8 b - - 3 40","h5h4","b7d7 h7d7 e5d7",1597,""],["8/3k3p/5p2/3Kp1p1/4P2P/5PP1/8/8 b - - 0 52","h7h5","h4g5 f6g5 d5e5 h5h4 g3h4 g5h4 e5f4",1608,""],["7r/pb3rk1/1p2p1p1/6p1/Q5N1/1P4P1/1bP2P2/3RnRK1 w - - 4 33","g4h2","e1f3 h2f3 b7f3",1615,""]];var oo=function(i,t){let s=i,r=Fa[t],o=null,a=0,l=null,c=[],f={},u=function(p,y){a=s*4+17,o=(function(T){let w=new Array(T);for(let C=0;C<T;C+=1){w[C]=new Array(T);for(let F=0;F<T;F+=1)w[C][F]=null}return w})(a),h(0,0),h(a-7,0),h(0,a-7),v(),g(),_(p,y),s>=7&&m(p),l==null&&(l=S(s,r,c)),x(l,y)},h=function(p,y){for(let T=-1;T<=7;T+=1)if(!(p+T<=-1||a<=p+T))for(let w=-1;w<=7;w+=1)y+w<=-1||a<=y+w||(0<=T&&T<=6&&(w==0||w==6)||0<=w&&w<=6&&(T==0||T==6)||2<=T&&T<=4&&2<=w&&w<=4?o[p+T][y+w]=!0:o[p+T][y+w]=!1)},d=function(){let p=0,y=0;for(let T=0;T<8;T+=1){u(!0,T);let w=Ds.getLostPoint(f);(T==0||p>w)&&(p=w,y=T)}return y},g=function(){for(let p=8;p<a-8;p+=1)o[p][6]==null&&(o[p][6]=p%2==0);for(let p=8;p<a-8;p+=1)o[6][p]==null&&(o[6][p]=p%2==0)},v=function(){let p=Ds.getPatternPosition(s);for(let y=0;y<p.length;y+=1)for(let T=0;T<p.length;T+=1){let w=p[y],C=p[T];if(o[w][C]==null)for(let F=-2;F<=2;F+=1)for(let q=-2;q<=2;q+=1)F==-2||F==2||q==-2||q==2||F==0&&q==0?o[w+F][C+q]=!0:o[w+F][C+q]=!1}},m=function(p){let y=Ds.getBCHTypeNumber(s);for(let T=0;T<18;T+=1){let w=!p&&(y>>T&1)==1;o[Math.floor(T/3)][T%3+a-8-3]=w}for(let T=0;T<18;T+=1){let w=!p&&(y>>T&1)==1;o[T%3+a-8-3][Math.floor(T/3)]=w}},_=function(p,y){let T=r<<3|y,w=Ds.getBCHTypeInfo(T);for(let C=0;C<15;C+=1){let F=!p&&(w>>C&1)==1;C<6?o[C][8]=F:C<8?o[C+1][8]=F:o[a-15+C][8]=F}for(let C=0;C<15;C+=1){let F=!p&&(w>>C&1)==1;C<8?o[8][a-C-1]=F:C<9?o[8][15-C-1+1]=F:o[8][15-C-1]=F}o[a-8][8]=!p},x=function(p,y){let T=-1,w=a-1,C=7,F=0,q=Ds.getMaskFunction(y);for(let I=a-1;I>0;I-=2)for(I==6&&(I-=1);;){for(let B=0;B<2;B+=1)if(o[w][I-B]==null){let z=!1;F<p.length&&(z=(p[F]>>>C&1)==1),q(w,I-B)&&(z=!z),o[w][I-B]=z,C-=1,C==-1&&(F+=1,C=7)}if(w+=T,w<0||a<=w){w-=T,T=-T;break}}},E=function(p,y){let T=0,w=0,C=0,F=new Array(y.length),q=new Array(y.length);for(let D=0;D<y.length;D+=1){let Q=y[D].dataCount,Z=y[D].totalCount-Q;w=Math.max(w,Q),C=Math.max(C,Z),F[D]=new Array(Q);for(let Ot=0;Ot<F[D].length;Ot+=1)F[D][Ot]=255&p.getBuffer()[Ot+T];T+=Q;let nt=Ds.getErrorCorrectPolynomial(Z),Lt=Oa(F[D],nt.getLength()-1).mod(nt);q[D]=new Array(nt.getLength()-1);for(let Ot=0;Ot<q[D].length;Ot+=1){let it=Ot+Lt.getLength()-q[D].length;q[D][Ot]=it>=0?Lt.getAt(it):0}}let I=0;for(let D=0;D<y.length;D+=1)I+=y[D].totalCount;let B=new Array(I),z=0;for(let D=0;D<w;D+=1)for(let Q=0;Q<y.length;Q+=1)D<F[Q].length&&(B[z]=F[Q][D],z+=1);for(let D=0;D<C;D+=1)for(let Q=0;Q<y.length;Q+=1)D<q[Q].length&&(B[z]=q[Q][D],z+=1);return B},S=function(p,y,T){let w=ym.getRSBlocks(p,y),C=Mm();for(let q=0;q<T.length;q+=1){let I=T[q];C.put(I.getMode(),4),C.put(I.getLength(),Ds.getLengthInBits(I.getMode(),p)),I.write(C)}let F=0;for(let q=0;q<w.length;q+=1)F+=w[q].dataCount;if(C.getLengthInBits()>F*8)throw"code length overflow. ("+C.getLengthInBits()+">"+F*8+")";for(C.getLengthInBits()+4<=F*8&&C.put(0,4);C.getLengthInBits()%8!=0;)C.putBit(!1);for(;!(C.getLengthInBits()>=F*8||(C.put(236,8),C.getLengthInBits()>=F*8));)C.put(17,8);return E(C,w)};f.addData=function(p,y){y=y||"Byte";let T=null;switch(y){case"Numeric":T=nM(p);break;case"Alphanumeric":T=iM(p);break;case"Byte":T=sM(p);break;case"Kanji":T=rM(p);break;default:throw"mode:"+y}c.push(T),l=null},f.isDark=function(p,y){if(p<0||a<=p||y<0||a<=y)throw p+","+y;return o[p][y]},f.getModuleCount=function(){return a},f.make=function(){if(s<1){let p=1;for(;p<40;p++){let y=ym.getRSBlocks(p,r),T=Mm();for(let C=0;C<c.length;C++){let F=c[C];T.put(F.getMode(),4),T.put(F.getLength(),Ds.getLengthInBits(F.getMode(),p)),F.write(T)}let w=0;for(let C=0;C<y.length;C++)w+=y[C].dataCount;if(T.getLengthInBits()<=w*8)break}s=p}u(!1,d())},f.createTableTag=function(p,y){p=p||2,y=typeof y>"u"?p*4:y;let T="";T+='<table style="',T+=" border-width: 0px; border-style: none;",T+=" border-collapse: collapse;",T+=" padding: 0px; margin: "+y+"px;",T+='">',T+="<tbody>";for(let w=0;w<f.getModuleCount();w+=1){T+="<tr>";for(let C=0;C<f.getModuleCount();C+=1)T+='<td style="',T+=" border-width: 0px; border-style: none;",T+=" border-collapse: collapse;",T+=" padding: 0px; margin: 0px;",T+=" width: "+p+"px;",T+=" height: "+p+"px;",T+=" background-color: ",T+=f.isDark(w,C)?"#000000":"#ffffff",T+=";",T+='"/>';T+="</tr>"}return T+="</tbody>",T+="</table>",T},f.createSvgTag=function(p,y,T,w){let C={};typeof arguments[0]=="object"&&(C=arguments[0],p=C.cellSize,y=C.margin,T=C.alt,w=C.title),p=p||2,y=typeof y>"u"?p*4:y,T=typeof T=="string"?{text:T}:T||{},T.text=T.text||null,T.id=T.text?T.id||"qrcode-description":null,w=typeof w=="string"?{text:w}:w||{},w.text=w.text||null,w.id=w.text?w.id||"qrcode-title":null;let F=f.getModuleCount()*p+y*2,q,I,B,z,D="",Q;for(Q="l"+p+",0 0,"+p+" -"+p+",0 0,-"+p+"z ",D+='<svg version="1.1" xmlns="http://www.w3.org/2000/svg"',D+=C.scalable?"":' width="'+F+'px" height="'+F+'px"',D+=' viewBox="0 0 '+F+" "+F+'" ',D+=' preserveAspectRatio="xMinYMin meet"',D+=w.text||T.text?' role="img" aria-labelledby="'+P([w.id,T.id].join(" ").trim())+'"':"",D+=">",D+=w.text?'<title id="'+P(w.id)+'">'+P(w.text)+"</title>":"",D+=T.text?'<description id="'+P(T.id)+'">'+P(T.text)+"</description>":"",D+='<rect width="100%" height="100%" fill="white" cx="0" cy="0"/>',D+='<path d="',B=0;B<f.getModuleCount();B+=1)for(z=B*p+y,q=0;q<f.getModuleCount();q+=1)f.isDark(B,q)&&(I=q*p+y,D+="M"+I+","+z+Q);return D+='" stroke="transparent" fill="black"/>',D+="</svg>",D},f.createDataURL=function(p,y){p=p||2,y=typeof y>"u"?p*4:y;let T=f.getModuleCount()*p+y*2,w=y,C=T-y;return cM(T,T,function(F,q){if(w<=F&&F<C&&w<=q&&q<C){let I=Math.floor((F-w)/p),B=Math.floor((q-w)/p);return f.isDark(B,I)?0:1}else return 1})},f.createImgTag=function(p,y,T){p=p||2,y=typeof y>"u"?p*4:y;let w=f.getModuleCount()*p+y*2,C="";return C+="<img",C+=' src="',C+=f.createDataURL(p,y),C+='"',C+=' width="',C+=w,C+='"',C+=' height="',C+=w,C+='"',T&&(C+=' alt="',C+=P(T),C+='"'),C+="/>",C};let P=function(p){let y="";for(let T=0;T<p.length;T+=1){let w=p.charAt(T);switch(w){case"<":y+="&lt;";break;case">":y+="&gt;";break;case"&":y+="&amp;";break;case'"':y+="&quot;";break;default:y+=w;break}}return y},R=function(p){p=typeof p>"u"?2:p;let T=f.getModuleCount()*1+p*2,w=p,C=T-p,F,q,I,B,z,D={"\u2588\u2588":"\u2588","\u2588 ":"\u2580"," \u2588":"\u2584","  ":" "},Q={"\u2588\u2588":"\u2580","\u2588 ":"\u2580"," \u2588":" ","  ":" "},Z="";for(F=0;F<T;F+=2){for(I=Math.floor((F-w)/1),B=Math.floor((F+1-w)/1),q=0;q<T;q+=1)z="\u2588",w<=q&&q<C&&w<=F&&F<C&&f.isDark(I,Math.floor((q-w)/1))&&(z=" "),w<=q&&q<C&&w<=F+1&&F+1<C&&f.isDark(B,Math.floor((q-w)/1))?z+=" ":z+="\u2588",Z+=p<1&&F+1>=C?Q[z]:D[z];Z+=`
`}return T%2&&p>0?Z.substring(0,Z.length-T-1)+Array(T+1).join("\u2580"):Z.substring(0,Z.length-1)};return f.createASCII=function(p,y){if(p=p||1,p<2)return R(y);p-=1,y=typeof y>"u"?p*2:y;let T=f.getModuleCount()*p+y*2,w=y,C=T-y,F,q,I,B,z=Array(p+1).join("\u2588\u2588"),D=Array(p+1).join("  "),Q="",Z="";for(F=0;F<T;F+=1){for(I=Math.floor((F-w)/p),Z="",q=0;q<T;q+=1)B=1,w<=q&&q<C&&w<=F&&F<C&&f.isDark(I,Math.floor((q-w)/p))&&(B=0),Z+=B?z:D;for(I=0;I<p;I+=1)Q+=Z+`
`}return Q.substring(0,Q.length-1)},f.renderTo2dContext=function(p,y){y=y||2;let T=f.getModuleCount();for(let w=0;w<T;w++)for(let C=0;C<T;C++)p.fillStyle=f.isDark(w,C)?"black":"white",p.fillRect(C*y,w*y,y,y)},f};oo.stringToBytes=function(i){let t=[];for(let e=0;e<i.length;e+=1){let n=i.charCodeAt(e);t.push(n&255)}return t};oo.createStringToBytes=function(i,t){let e=(function(){let s=aM(i),r=function(){let l=s.read();if(l==-1)throw"eof";return l},o=0,a={};for(;;){let l=s.read();if(l==-1)break;let c=r(),f=r(),u=r(),h=String.fromCharCode(l<<8|c),d=f<<8|u;a[h]=d,o+=1}if(o!=t)throw o+" != "+t;return a})(),n=63;return function(s){let r=[];for(let o=0;o<s.length;o+=1){let a=s.charCodeAt(o);if(a<128)r.push(a);else{let l=e[s.charAt(o)];typeof l=="number"?(l&255)==l?r.push(l):(r.push(l>>>8),r.push(l&255)):r.push(n)}}return r}};var Fn={MODE_NUMBER:1,MODE_ALPHA_NUM:2,MODE_8BIT_BYTE:4,MODE_KANJI:8},Fa={L:1,M:0,Q:3,H:2},Ns={PATTERN000:0,PATTERN001:1,PATTERN010:2,PATTERN011:3,PATTERN100:4,PATTERN101:5,PATTERN110:6,PATTERN111:7},Ds=(function(){let i=[[],[6,18],[6,22],[6,26],[6,30],[6,34],[6,22,38],[6,24,42],[6,26,46],[6,28,50],[6,30,54],[6,32,58],[6,34,62],[6,26,46,66],[6,26,48,70],[6,26,50,74],[6,30,54,78],[6,30,56,82],[6,30,58,86],[6,34,62,90],[6,28,50,72,94],[6,26,50,74,98],[6,30,54,78,102],[6,28,54,80,106],[6,32,58,84,110],[6,30,58,86,114],[6,34,62,90,118],[6,26,50,74,98,122],[6,30,54,78,102,126],[6,26,52,78,104,130],[6,30,56,82,108,134],[6,34,60,86,112,138],[6,30,58,86,114,142],[6,34,62,90,118,146],[6,30,54,78,102,126,150],[6,24,50,76,102,128,154],[6,28,54,80,106,132,158],[6,32,58,84,110,136,162],[6,26,54,82,110,138,166],[6,30,58,86,114,142,170]],t=1335,e=7973,n=21522,s={},r=function(o){let a=0;for(;o!=0;)a+=1,o>>>=1;return a};return s.getBCHTypeInfo=function(o){let a=o<<10;for(;r(a)-r(t)>=0;)a^=t<<r(a)-r(t);return(o<<10|a)^n},s.getBCHTypeNumber=function(o){let a=o<<12;for(;r(a)-r(e)>=0;)a^=e<<r(a)-r(e);return o<<12|a},s.getPatternPosition=function(o){return i[o-1]},s.getMaskFunction=function(o){switch(o){case Ns.PATTERN000:return function(a,l){return(a+l)%2==0};case Ns.PATTERN001:return function(a,l){return a%2==0};case Ns.PATTERN010:return function(a,l){return l%3==0};case Ns.PATTERN011:return function(a,l){return(a+l)%3==0};case Ns.PATTERN100:return function(a,l){return(Math.floor(a/2)+Math.floor(l/3))%2==0};case Ns.PATTERN101:return function(a,l){return a*l%2+a*l%3==0};case Ns.PATTERN110:return function(a,l){return(a*l%2+a*l%3)%2==0};case Ns.PATTERN111:return function(a,l){return(a*l%3+(a+l)%2)%2==0};default:throw"bad maskPattern:"+o}},s.getErrorCorrectPolynomial=function(o){let a=Oa([1],0);for(let l=0;l<o;l+=1)a=a.multiply(Oa([1,Us.gexp(l)],0));return a},s.getLengthInBits=function(o,a){if(1<=a&&a<10)switch(o){case Fn.MODE_NUMBER:return 10;case Fn.MODE_ALPHA_NUM:return 9;case Fn.MODE_8BIT_BYTE:return 8;case Fn.MODE_KANJI:return 8;default:throw"mode:"+o}else if(a<27)switch(o){case Fn.MODE_NUMBER:return 12;case Fn.MODE_ALPHA_NUM:return 11;case Fn.MODE_8BIT_BYTE:return 16;case Fn.MODE_KANJI:return 10;default:throw"mode:"+o}else if(a<41)switch(o){case Fn.MODE_NUMBER:return 14;case Fn.MODE_ALPHA_NUM:return 13;case Fn.MODE_8BIT_BYTE:return 16;case Fn.MODE_KANJI:return 12;default:throw"mode:"+o}else throw"type:"+a},s.getLostPoint=function(o){let a=o.getModuleCount(),l=0;for(let u=0;u<a;u+=1)for(let h=0;h<a;h+=1){let d=0,g=o.isDark(u,h);for(let v=-1;v<=1;v+=1)if(!(u+v<0||a<=u+v))for(let m=-1;m<=1;m+=1)h+m<0||a<=h+m||v==0&&m==0||g==o.isDark(u+v,h+m)&&(d+=1);d>5&&(l+=3+d-5)}for(let u=0;u<a-1;u+=1)for(let h=0;h<a-1;h+=1){let d=0;o.isDark(u,h)&&(d+=1),o.isDark(u+1,h)&&(d+=1),o.isDark(u,h+1)&&(d+=1),o.isDark(u+1,h+1)&&(d+=1),(d==0||d==4)&&(l+=3)}for(let u=0;u<a;u+=1)for(let h=0;h<a-6;h+=1)o.isDark(u,h)&&!o.isDark(u,h+1)&&o.isDark(u,h+2)&&o.isDark(u,h+3)&&o.isDark(u,h+4)&&!o.isDark(u,h+5)&&o.isDark(u,h+6)&&(l+=40);for(let u=0;u<a;u+=1)for(let h=0;h<a-6;h+=1)o.isDark(h,u)&&!o.isDark(h+1,u)&&o.isDark(h+2,u)&&o.isDark(h+3,u)&&o.isDark(h+4,u)&&!o.isDark(h+5,u)&&o.isDark(h+6,u)&&(l+=40);let c=0;for(let u=0;u<a;u+=1)for(let h=0;h<a;h+=1)o.isDark(h,u)&&(c+=1);let f=Math.abs(100*c/a/a-50)/5;return l+=f*10,l},s})(),Us=(function(){let i=new Array(256),t=new Array(256);for(let n=0;n<8;n+=1)i[n]=1<<n;for(let n=8;n<256;n+=1)i[n]=i[n-4]^i[n-5]^i[n-6]^i[n-8];for(let n=0;n<255;n+=1)t[i[n]]=n;let e={};return e.glog=function(n){if(n<1)throw"glog("+n+")";return t[n]},e.gexp=function(n){for(;n<0;)n+=255;for(;n>=256;)n-=255;return i[n]},e})(),Oa=function(i,t){if(typeof i.length>"u")throw i.length+"/"+t;let e=(function(){let s=0;for(;s<i.length&&i[s]==0;)s+=1;let r=new Array(i.length-s+t);for(let o=0;o<i.length-s;o+=1)r[o]=i[o+s];return r})(),n={};return n.getAt=function(s){return e[s]},n.getLength=function(){return e.length},n.multiply=function(s){let r=new Array(n.getLength()+s.getLength()-1);for(let o=0;o<n.getLength();o+=1)for(let a=0;a<s.getLength();a+=1)r[o+a]^=Us.gexp(Us.glog(n.getAt(o))+Us.glog(s.getAt(a)));return Oa(r,0)},n.mod=function(s){if(n.getLength()-s.getLength()<0)return n;let r=Us.glog(n.getAt(0))-Us.glog(s.getAt(0)),o=new Array(n.getLength());for(let a=0;a<n.getLength();a+=1)o[a]=n.getAt(a);for(let a=0;a<s.getLength();a+=1)o[a]^=Us.gexp(Us.glog(s.getAt(a))+r);return Oa(o,0).mod(s)},n},ym=(function(){let i=[[1,26,19],[1,26,16],[1,26,13],[1,26,9],[1,44,34],[1,44,28],[1,44,22],[1,44,16],[1,70,55],[1,70,44],[2,35,17],[2,35,13],[1,100,80],[2,50,32],[2,50,24],[4,25,9],[1,134,108],[2,67,43],[2,33,15,2,34,16],[2,33,11,2,34,12],[2,86,68],[4,43,27],[4,43,19],[4,43,15],[2,98,78],[4,49,31],[2,32,14,4,33,15],[4,39,13,1,40,14],[2,121,97],[2,60,38,2,61,39],[4,40,18,2,41,19],[4,40,14,2,41,15],[2,146,116],[3,58,36,2,59,37],[4,36,16,4,37,17],[4,36,12,4,37,13],[2,86,68,2,87,69],[4,69,43,1,70,44],[6,43,19,2,44,20],[6,43,15,2,44,16],[4,101,81],[1,80,50,4,81,51],[4,50,22,4,51,23],[3,36,12,8,37,13],[2,116,92,2,117,93],[6,58,36,2,59,37],[4,46,20,6,47,21],[7,42,14,4,43,15],[4,133,107],[8,59,37,1,60,38],[8,44,20,4,45,21],[12,33,11,4,34,12],[3,145,115,1,146,116],[4,64,40,5,65,41],[11,36,16,5,37,17],[11,36,12,5,37,13],[5,109,87,1,110,88],[5,65,41,5,66,42],[5,54,24,7,55,25],[11,36,12,7,37,13],[5,122,98,1,123,99],[7,73,45,3,74,46],[15,43,19,2,44,20],[3,45,15,13,46,16],[1,135,107,5,136,108],[10,74,46,1,75,47],[1,50,22,15,51,23],[2,42,14,17,43,15],[5,150,120,1,151,121],[9,69,43,4,70,44],[17,50,22,1,51,23],[2,42,14,19,43,15],[3,141,113,4,142,114],[3,70,44,11,71,45],[17,47,21,4,48,22],[9,39,13,16,40,14],[3,135,107,5,136,108],[3,67,41,13,68,42],[15,54,24,5,55,25],[15,43,15,10,44,16],[4,144,116,4,145,117],[17,68,42],[17,50,22,6,51,23],[19,46,16,6,47,17],[2,139,111,7,140,112],[17,74,46],[7,54,24,16,55,25],[34,37,13],[4,151,121,5,152,122],[4,75,47,14,76,48],[11,54,24,14,55,25],[16,45,15,14,46,16],[6,147,117,4,148,118],[6,73,45,14,74,46],[11,54,24,16,55,25],[30,46,16,2,47,17],[8,132,106,4,133,107],[8,75,47,13,76,48],[7,54,24,22,55,25],[22,45,15,13,46,16],[10,142,114,2,143,115],[19,74,46,4,75,47],[28,50,22,6,51,23],[33,46,16,4,47,17],[8,152,122,4,153,123],[22,73,45,3,74,46],[8,53,23,26,54,24],[12,45,15,28,46,16],[3,147,117,10,148,118],[3,73,45,23,74,46],[4,54,24,31,55,25],[11,45,15,31,46,16],[7,146,116,7,147,117],[21,73,45,7,74,46],[1,53,23,37,54,24],[19,45,15,26,46,16],[5,145,115,10,146,116],[19,75,47,10,76,48],[15,54,24,25,55,25],[23,45,15,25,46,16],[13,145,115,3,146,116],[2,74,46,29,75,47],[42,54,24,1,55,25],[23,45,15,28,46,16],[17,145,115],[10,74,46,23,75,47],[10,54,24,35,55,25],[19,45,15,35,46,16],[17,145,115,1,146,116],[14,74,46,21,75,47],[29,54,24,19,55,25],[11,45,15,46,46,16],[13,145,115,6,146,116],[14,74,46,23,75,47],[44,54,24,7,55,25],[59,46,16,1,47,17],[12,151,121,7,152,122],[12,75,47,26,76,48],[39,54,24,14,55,25],[22,45,15,41,46,16],[6,151,121,14,152,122],[6,75,47,34,76,48],[46,54,24,10,55,25],[2,45,15,64,46,16],[17,152,122,4,153,123],[29,74,46,14,75,47],[49,54,24,10,55,25],[24,45,15,46,46,16],[4,152,122,18,153,123],[13,74,46,32,75,47],[48,54,24,14,55,25],[42,45,15,32,46,16],[20,147,117,4,148,118],[40,75,47,7,76,48],[43,54,24,22,55,25],[10,45,15,67,46,16],[19,148,118,6,149,119],[18,75,47,31,76,48],[34,54,24,34,55,25],[20,45,15,61,46,16]],t=function(s,r){let o={};return o.totalCount=s,o.dataCount=r,o},e={},n=function(s,r){switch(r){case Fa.L:return i[(s-1)*4+0];case Fa.M:return i[(s-1)*4+1];case Fa.Q:return i[(s-1)*4+2];case Fa.H:return i[(s-1)*4+3];default:return}};return e.getRSBlocks=function(s,r){let o=n(s,r);if(typeof o>"u")throw"bad rs block @ typeNumber:"+s+"/errorCorrectionLevel:"+r;let a=o.length/3,l=[];for(let c=0;c<a;c+=1){let f=o[c*3+0],u=o[c*3+1],h=o[c*3+2];for(let d=0;d<f;d+=1)l.push(t(u,h))}return l},e})(),Mm=function(){let i=[],t=0,e={};return e.getBuffer=function(){return i},e.getAt=function(n){let s=Math.floor(n/8);return(i[s]>>>7-n%8&1)==1},e.put=function(n,s){for(let r=0;r<s;r+=1)e.putBit((n>>>s-r-1&1)==1)},e.getLengthInBits=function(){return t},e.putBit=function(n){let s=Math.floor(t/8);i.length<=s&&i.push(0),n&&(i[s]|=128>>>t%8),t+=1},e},nM=function(i){let t=Fn.MODE_NUMBER,e=i,n={};n.getMode=function(){return t},n.getLength=function(o){return e.length},n.write=function(o){let a=e,l=0;for(;l+2<a.length;)o.put(s(a.substring(l,l+3)),10),l+=3;l<a.length&&(a.length-l==1?o.put(s(a.substring(l,l+1)),4):a.length-l==2&&o.put(s(a.substring(l,l+2)),7))};let s=function(o){let a=0;for(let l=0;l<o.length;l+=1)a=a*10+r(o.charAt(l));return a},r=function(o){if("0"<=o&&o<="9")return o.charCodeAt(0)-48;throw"illegal char :"+o};return n},iM=function(i){let t=Fn.MODE_ALPHA_NUM,e=i,n={};n.getMode=function(){return t},n.getLength=function(r){return e.length},n.write=function(r){let o=e,a=0;for(;a+1<o.length;)r.put(s(o.charAt(a))*45+s(o.charAt(a+1)),11),a+=2;a<o.length&&r.put(s(o.charAt(a)),6)};let s=function(r){if("0"<=r&&r<="9")return r.charCodeAt(0)-48;if("A"<=r&&r<="Z")return r.charCodeAt(0)-65+10;switch(r){case" ":return 36;case"$":return 37;case"%":return 38;case"*":return 39;case"+":return 40;case"-":return 41;case".":return 42;case"/":return 43;case":":return 44;default:throw"illegal char :"+r}};return n},sM=function(i){let t=Fn.MODE_8BIT_BYTE,e=i,n=oo.stringToBytes(i),s={};return s.getMode=function(){return t},s.getLength=function(r){return n.length},s.write=function(r){for(let o=0;o<n.length;o+=1)r.put(n[o],8)},s},rM=function(i){let t=Fn.MODE_KANJI,e=i,n=oo.stringToBytes;(function(o,a){let l=n(o);if(l.length!=2||(l[0]<<8|l[1])!=a)throw"sjis not supported."})("\u53CB",38726);let s=n(i),r={};return r.getMode=function(){return t},r.getLength=function(o){return~~(s.length/2)},r.write=function(o){let a=s,l=0;for(;l+1<a.length;){let c=(255&a[l])<<8|255&a[l+1];if(33088<=c&&c<=40956)c-=33088;else if(57408<=c&&c<=60351)c-=49472;else throw"illegal char at "+(l+1)+"/"+c;c=(c>>>8&255)*192+(c&255),o.put(c,13),l+=2}if(l<a.length)throw"illegal char at "+(l+1)},r},Sm=function(){let i=[],t={};return t.writeByte=function(e){i.push(e&255)},t.writeShort=function(e){t.writeByte(e),t.writeByte(e>>>8)},t.writeBytes=function(e,n,s){n=n||0,s=s||e.length;for(let r=0;r<s;r+=1)t.writeByte(e[r+n])},t.writeString=function(e){for(let n=0;n<e.length;n+=1)t.writeByte(e.charCodeAt(n))},t.toByteArray=function(){return i},t.toString=function(){let e="";e+="[";for(let n=0;n<i.length;n+=1)n>0&&(e+=","),e+=i[n];return e+="]",e},t},oM=function(){let i=0,t=0,e=0,n="",s={},r=function(a){n+=String.fromCharCode(o(a&63))},o=function(a){if(a<0)throw"n:"+a;if(a<26)return 65+a;if(a<52)return 97+(a-26);if(a<62)return 48+(a-52);if(a==62)return 43;if(a==63)return 47;throw"n:"+a};return s.writeByte=function(a){for(i=i<<8|a&255,t+=8,e+=1;t>=6;)r(i>>>t-6),t-=6},s.flush=function(){if(t>0&&(r(i<<6-t),i=0,t=0),e%3!=0){let a=3-e%3;for(let l=0;l<a;l+=1)n+="="}},s.toString=function(){return n},s},aM=function(i){let t=i,e=0,n=0,s=0,r={};r.read=function(){for(;s<8;){if(e>=t.length){if(s==0)return-1;throw"unexpected end of file./"+s}let l=t.charAt(e);if(e+=1,l=="=")return s=0,-1;if(l.match(/^\s$/))continue;n=n<<6|o(l.charCodeAt(0)),s+=6}let a=n>>>s-8&255;return s-=8,a};let o=function(a){if(65<=a&&a<=90)return a-65;if(97<=a&&a<=122)return a-97+26;if(48<=a&&a<=57)return a-48+52;if(a==43)return 62;if(a==47)return 63;throw"c:"+a};return r},lM=function(i,t){let e=i,n=t,s=new Array(i*t),r={};r.setPixel=function(c,f,u){s[f*e+c]=u},r.write=function(c){c.writeString("GIF87a"),c.writeShort(e),c.writeShort(n),c.writeByte(128),c.writeByte(0),c.writeByte(0),c.writeByte(0),c.writeByte(0),c.writeByte(0),c.writeByte(255),c.writeByte(255),c.writeByte(255),c.writeString(","),c.writeShort(0),c.writeShort(0),c.writeShort(e),c.writeShort(n),c.writeByte(0);let f=2,u=a(f);c.writeByte(f);let h=0;for(;u.length-h>255;)c.writeByte(255),c.writeBytes(u,h,255),h+=255;c.writeByte(u.length-h),c.writeBytes(u,h,u.length-h),c.writeByte(0),c.writeString(";")};let o=function(c){let f=c,u=0,h=0,d={};return d.write=function(g,v){if(g>>>v)throw"length over";for(;u+v>=8;)f.writeByte(255&(g<<u|h)),v-=8-u,g>>>=8-u,h=0,u=0;h=g<<u|h,u=u+v},d.flush=function(){u>0&&f.writeByte(h)},d},a=function(c){let f=1<<c,u=(1<<c)+1,h=c+1,d=l();for(let x=0;x<f;x+=1)d.add(String.fromCharCode(x));d.add(String.fromCharCode(f)),d.add(String.fromCharCode(u));let g=Sm(),v=o(g);v.write(f,h);let m=0,_=String.fromCharCode(s[m]);for(m+=1;m<s.length;){let x=String.fromCharCode(s[m]);m+=1,d.contains(_+x)?_=_+x:(v.write(d.indexOf(_),h),d.size()<4095&&(d.size()==1<<h&&(h+=1),d.add(_+x)),_=x)}return v.write(d.indexOf(_),h),v.write(u,h),v.flush(),g.toByteArray()},l=function(){let c={},f=0,u={};return u.add=function(h){if(u.contains(h))throw"dup key:"+h;c[h]=f,f+=1},u.size=function(){return f},u.indexOf=function(h){return c[h]},u.contains=function(h){return typeof c[h]<"u"},u};return r},cM=function(i,t,e){let n=lM(i,t);for(let a=0;a<t;a+=1)for(let l=0;l<i;l+=1)n.setPixel(l,a,e(l,a));let s=Sm();n.write(s);let r=oM(),o=s.toByteArray();for(let a=0;a<o.length;a+=1)r.writeByte(o[a]);return r.flush(),"data:image/gif;base64,"+r},bm=oo,uE=oo.stringToBytes;var Qe,is=()=>{try{return Qe??(Qe=new(window.AudioContext||window.webkitAudioContext)),Qe.state==="suspended"&&Qe.resume(),Qe.state!=="closed"}catch{return!1}};function ss(i,t,e,n,s="sine",r=i){let o=Qe.createOscillator(),a=Qe.createGain();o.type=s,o.frequency.setValueAtTime(i,t),o.frequency.exponentialRampToValueAtTime(r,t+e),a.gain.setValueAtTime(n,t),a.gain.exponentialRampToValueAtTime(1e-4,t+e),o.connect(a).connect(Qe.destination),o.start(t),o.stop(t+e)}function ao(i,t,e,n,s=1){let r=Qe.sampleRate*t|0,o=Qe.createBuffer(1,r,Qe.sampleRate),a=o.getChannelData(0);for(let u=0;u<r;u++)a[u]=(Math.random()*2-1)*(1-u/r)**3;let l=Qe.createBufferSource(),c=Qe.createBiquadFilter(),f=Qe.createGain();l.buffer=o,c.type="bandpass",c.frequency.value=n,c.Q.value=s,f.gain.value=e,l.connect(c).connect(f).connect(Qe.destination),l.start(i)}var On={unlock:is,move(){if(!is())return;let i=Qe.currentTime;ao(i,.06,.5,1500,1.2),ss(210,i,.1,.22,"triangle",120)},capture(){if(!is())return;let i=Qe.currentTime;for(let t of[2310,3480,5120])ss(t,i,.34,.045,"triangle",t*.985);ao(i,.05,.5,4200,.8),ao(i+.12,.12,.5,500,1),ss(130,i+.12,.18,.26,"sine",70)},check(){if(!is())return;let i=Qe.currentTime;for(let t of[0,.17])ss(118,i+t,.26,.4,"sine",62),ao(i+t,.04,.25,900,1)},turn(){if(!is())return;let i=Qe.currentTime;ss(523,i,.16,.09,"triangle",523),ss(784,i+.12,.26,.09,"triangle",784)},ping(){if(!is())return;let i=Qe.currentTime;ss(980,i,.12,.08,"sine",1180)},tick(){is()&&ao(Qe.currentTime,.03,.22,2400,3)},join(){if(!is())return;let i=Qe.currentTime;[392,440,587].forEach((t,e)=>ss(t,i+e*.11,.42,.1,"triangle",t))},end(){if(!is())return;let i=Qe.currentTime;[0,.2,.4,.52,.64].forEach(t=>{ss(112,i+t,.3,.38,"sine",58),ao(i+t,.04,.22,800,1)})}};var ee=i=>document.querySelector(i),rh=i=>String(i).replace(/[&<>"']/g,t=>`&#${t.charCodeAt(0)};`),rn=i=>String(i).replace(/\d/g,t=>"\u0660\u0661\u0662\u0663\u0664\u0665\u0666\u0667\u0668\u0669"[t]),dh=i=>String(i??"").replace(/[\u0000-\u001f‪-‮⁦-⁩<>]/g,"").replace(/\s+/g," ").trim().slice(0,14),hM=(document.currentScript?.src.match(/v=(\w+)/)??[])[1];async function uM(){try{let i=((await(await fetch(location.pathname,{cache:"no-store"})).text()).match(/app\.js\?v=(\w+)/)??[])[1];if(!i||i===hM||sessionStorage.getItem("shz:upd")===i||!["home","setup","cpu","join","guest"].includes(Te))return;sessionStorage.setItem("shz:upd",i),location.reload()}catch{}}var oh={...em,...window.SHATRANJ_CFG||{}},Xe={get(i){try{return JSON.parse(localStorage.getItem("shz:"+i))}catch{return null}},set(i,t){try{localStorage.setItem("shz:"+i,JSON.stringify(t))}catch{}}},Hm={get(i){try{return sessionStorage.getItem("shz:"+i)}catch{return null}},set(i,t){try{sessionStorage.setItem("shz:"+i,t)}catch{}}},en=null,Oe=null,rs="p",dr=null,go=dh(Xe.get("nm")),Tn={mode:1,rule:"free",clock:0,...Xe.get("opt")},X=La(),oe=ui([]),Rn=null,He=null,_o=0,pn=!1,Ve=null,Te=null,qn=null,xf=new Set,Ga=null,co="",hr=!1,ah=!1,wm=!1,vf=1/0,Ci={k:"",at:0,guess:!1},ke=null,xo=null,on=null,Gt=null,ur=null,Pi=null,lh="cpu",jn=new Map,fM=sr(6),dM=6,Bn=()=>um[X.mode],yo=i=>Bn().find(t=>X.seats[t]?.id===i)??null,mn=()=>Oe&&yo(Oe),Fs=()=>mn()?.[0]??null,an=()=>Gt?Gt.c:Fs()&&Ls(X,Fs()),Mo=i=>{if(i===Oe||i===lh)return!0;let t=jn.get(i);return!!t&&performance.now()-t.at<17e3},Xn=i=>X.seats[i]&&Mo(X.seats[i].id),$n=()=>Ua(X,oe),Os=()=>X.on&&!$n(),tn=()=>X.mode===2,Gm=()=>X.h&&Mo(X.h)?X.h:X.seats[Bn().find(Xn)]?.id??null,Vm=()=>pn&&Gm()===Oe&&(X.h===Oe||performance.now()-vf>12e3),If=()=>{let i=mn();return tn()&&i?i[0]+(i[1]==="1"?"2":"1"):null},Ba=new Map,Wm=i=>Mo(i)?(Ba.delete(i),0):(Ba.has(i)||Ba.set(i,performance.now()),performance.now()-Ba.get(i)),ph=()=>Math.max(0,Date.now()-Ci.at),yf=i=>uf(X,i,Os()?ph():0),ka=()=>Bn().every(i=>X.seats[i]),Lf=()=>[...jn].filter(([i,t])=>t.in&&Mo(i)&&!yo(i)).map(([i])=>i).sort(),Mf=i=>X.seats[i]?.nm||(i===mn()?"\u0623\u0646\u062A":X.mode===1?mn()?"\u062E\u0635\u0645\u0643":i==="a1"?"\u0627\u0644\u0623\u0628\u064A\u0636":"\u0627\u0644\u0623\u0633\u0648\u062F":"\u0644\u0627\u0639\u0628 "+rn(Bn().indexOf(i)+1)),mh=()=>location.origin+location.pathname,Sf=()=>mh()+"#"+en,bf=()=>mh()+"#g-"+en;function Nf(){let i=hf(X),t=i[0]+(i[1]==="1"?"2":"1");return tn()&&!Xn(i)&&Xn(t)?t:i}function Ii(){if(Gt)return!!Gt.go&&!Gt.done&&oe.turn===Gt.c;let i=mn();return!i||!pn||!Os()||oe.turn!==an()?!1:Nf()===i}var Me=jp(ee("#board"),{onTap:pM,onGrab:mM,onDrop:gM,light:oh.light??(Date.now()-(Xe.get("lite")??0)<6048e5||(navigator.deviceMemory??8)<=2),auto:oh.light===void 0,onLite(){Xe.set("lite",Date.now())},onLand({captured:i,many:t,hit:e,after:n}){n||(i?On.capture():On.move()),!t&&!e&&!$n()&&oe.inCheck()&&setTimeout(On.check,160)},onView({off:i,top:t}){ee("#reset").classList.toggle("show",i&&!!en),ee("#flip").textContent=t?"\u0645\u062C\u0633\u0651\u0645":"\u0645\u0646 \u0641\u0648\u0642"}});document.documentElement.style.setProperty("--strip",`url(${Me.strip})`);var ks=i=>{let t={};for(let e of i.board())for(let n of e)n&&(t[n.square]={t:n.type,c:n.color});return t};function qm(i,t){let e=oe.moves(i).filter(n=>n.to===t);return e.length?e[0].promotion?(Ga={from:i,to:t},ce("promo"),!1):(gh(i+t),!0):!1}function pM({sq:i,under:t}){if(On.unlock(),He?.unlock(),Te==="promo")return Ga=null,ce(null),Ve=null,fi();if(ke!==null)return;if(!Ii())return Ve&&(Ve=null,fi()),_M(i??t);let e=an(),n=Ve?new Set(oe.moves(Ve).map(o=>o.to)):new Set,s=n.has(i)?i:n.has(t)&&oe.get(i)?.color!==e?t:null;if(s)return void qm(Ve,s);let r=i&&oe.get(i);Ve=r&&r.color===e&&i!==Ve?i:null,fi()}function mM(i){return ke!==null||!Ii()||oe.get(i)?.color!==an()||Te==="promo"?!1:(Ve=i,fi(),!0)}function gM(i,t){return!!t&&t!==i&&Ii()&&qm(i,t)}function gh(i){if(Gt)return IM(i);if(!ui([...X.m,i],X.rule))return;let t=X.clock&&th(X.m.length)?Math.round(Math.min(ph(),Math.max(0,uf(X,oe.turn)))):0;Ve=null,X={...X,m:[...X.m,i],ms:[...X.ms,t]},Qn(!0)}var Em=0;function _M(i){let t=If();!i||!t||!Xn(t)||!Os()||performance.now()-Em<140||(Em=performance.now(),Me.ping(i),On.ping(),Rn.send("x",{k:"ping",sq:i,to:X.seats[t].id},"x"))}function fi(){if(ke!==null)return yi();let i=Gt?Gt.last:X.m.at(-1),t=Ve?oe.moves(Ve):[],e=oe.inCheck()?oe.board().flat().find(n=>n?.type==="k"&&n.color===oe.turn)?.square:null;Me.mark({last:i?[i.slice(0,2),i.slice(2,4)]:[],sel:Ve,check:e,moves:[...new Set(t.filter(n=>!n.captured).map(n=>n.to))],caps:[...new Set(t.filter(n=>n.captured).map(n=>n.to))]}),yi()}var ho="",fo=null,Tm=0;function xM(){let i=Xe.get("room:"+en)??{},t=(i.ids??[]).filter(e=>e.id!==Oe);t.push({id:Oe,kind:rs,in:pn}),Xe.set("room:"+en,{ids:t.slice(-6),S:X,T:Ci,t:Date.now()})}var za=0;function Qn(i){oe=ui(X.m,X.rule);let t=`${X.n}:${Jn(X)}:${X.on}`;Ci.k!==t&&(Ci={k:t,at:Date.now(),guess:ho===""}),xM(),Ve&&!Ii()&&(Ve=null);let e=ho==="",n=an()??"w";n!==fo&&(Me.setSide(n,fo===null),fo=n);let s=X.n+":"+X.u+":"+X.m.join();if(s!==ho&&(ke===null?Me.place(ks(oe),{animate:!e}):Te==="review"&&mo(),ho=s),X.u>za&&!e&&pn&&kn("\u0631\u062C\u0639\u062A \u0627\u0644\u0646\u0642\u0644\u0629"),za=X.u,i&&Df(),mn()&&X.re.a&&X.re.b&&$n())return X=dm(X),co="",za=0,Qn(!0);let r=$n(),o=r&&`${X.n}:${X.u}:${r.why}`;if(r||(co=""),r&&X.on&&o!==co){co=o;let f=()=>$n()&&co===o,u=r.win&&pn&&!e&&ke===null;setTimeout(()=>{if(!f())return;pn&&On.end();let h=u&&ke===null?Me.victory(r.win):0;setTimeout(()=>f()&&ke===null&&ce("end"),h?2500:0)},e?0:1250)}!r&&Te==="end"&&ce(null),X.on&&!ah&&(ah=!0,Te==="invite"&&!qn&&ce(null),pn&&(kn(tn()?"\u0628\u062F\u0623\u062A \u0627\u0644\u0644\u0639\u0628\u0629":"\u062F\u062E\u0644 \u062E\u0635\u0645\u0643. \u0628\u062F\u0623\u062A \u0627\u0644\u0644\u0639\u0628\u0629"),On.join(),Me.resetView(),mn()&&!Xe.get("seen")&&!Te&&ce("tips")));let a=Ii();a&&!wm&&pn&&!e&&X.m.length&&setTimeout(()=>{if(Ii()){On.turn();try{navigator.vibrate?.([45,60,45])}catch{}}},700),wm=a;let l=Fs(),c=r&&l&&X.re[l==="a"?"b":"a"]&&!X.re[l];["end","join","invite"].includes(Te)?ce(Te,!0):c&&Te===null&&Tm!==X.n&&(Tm=X.n,ce("end")),$m(),fi(),on&&CM()}var Xm=0,Df=()=>{Rn&&mn()&&(Xm=performance.now(),Rn.send("s",X,mn(),!0))};function vM(i,t){if(!Vm()||t.k!=="p"||!t.in)return;let e=yo(i),n=dh(t.nm);if(e){X.seats[e].nm!==n&&wf({[e]:{id:i,nm:n}});return}let s=Bn().filter(a=>!X.seats[a]),r=Bn().filter(a=>X.seats[a]&&X.seats[a].id!==Oe&&Wm(X.seats[a].id)>25e3),o=s.includes(t.want)?t.want:s[0]??(r.includes(t.want)?t.want:r[0]);o&&wf({[o]:{id:i,nm:n}})}function wf(i,t){X={...X,seats:{...X.seats,...i},sv:X.sv+1},X.on=X.on||!!t||ka(),Qn(!0)}var Am=0;function os(i){let t=performance.now();!Rn||!i&&t-Am<900||(Am=t,Rn.send("p",{k:rs,in:pn,nm:go,want:dr,sn:fM,mic:!!He?.micOn,sc:He?.scope,v:Na(X),br:Rn.brokers,tk:Ci.k,el:ph()},"p"))}function yM(i,t,e){if(i==="s"){let o=Na(X)+X.m.join();X=fm(X,t),Na(X)+X.m.join()!==o&&Qn(!1);return}if(i==="x"){if(t.to!==Oe)return;if(t.k!=="ping")return Wa().onSignal(e,t);let o=If();o&&X.seats[o]?.id===e&&/^[a-h][1-8]$/.test(t.sq)&&ke===null&&(Me.ping(t.sq),On.ping());return}if(i==="n"){let o=an();o&&t.c===o&&t.key===Jn(X)&&kn(t.w==="undo"?"\u062E\u0635\u0645\u0643 \u0631\u0641\u0636 \u0627\u0644\u062A\u0631\u0627\u062C\u0639":"\u062E\u0635\u0645\u0643 \u0631\u0641\u0636 \u0627\u0644\u062A\u0639\u0627\u062F\u0644");return}if(i!=="p")return;if(t.bye)return jn.delete(e),Ef();let n=Mo(e),s={k:t.k==="v"?"v":"p",in:!!t.in,nm:dh(t.nm),want:t.want,mic:!!t.mic,sn:t.sn,br:Array.isArray(t.br)?t.br:[],sc:t.sc==="team"?"team":"all",at:performance.now()},r=pn&&s.in&&!jn.get(e)?.in&&s.k==="v";Ci.guess&&t.tk===Ci.k&&t.el>ph()&&(Ci.at=Date.now()-Math.min(t.el,108e5),Ci.guess=!1),jn.set(e,s),Ba.delete(e),vM(e,s),n||os(!0),r&&mn()&&kn((s.nm||"\u0636\u064A\u0641")+" \u062D\u0636\u0631 \u0627\u0644\u0645\u0628\u0627\u0631\u0627\u0629"),t.v!==Na(X)&&mn()&&performance.now()-Xm>700&&Df(),Ef()}function Ef(){if($m(),!["join","guest","invite"].includes(Te))return yi();yi(),ce(Te,!0)}var Uf=!1;function Wa(){return He??(He=sm({me:Oe,canTalk:()=>!!mn(),ice:oh.ice,send:(i,t)=>Rn.send("x",{...t,to:i},"x"),relay:(i,t,e)=>Rn.audio(i,t.map(n=>jn.get(n)?.br??[]),e==="team"?Oe+"/t":Oe),onChange:()=>{yi(),os(!0)}})),!Uf&&tn()&&mn()&&He.setScope("team"),window.__voice=He,He}function $m(){if(!pn||!Rn)return;let i=!!mn(),t=Lf(),e=[];for(let[n,s]of jn){if(!s.in||!Mo(n))continue;let r=yo(n),o=!!r;!i&&!o||e.push({id:n,sn:s.sn,offerer:i&&(!o||Oe<n),talks:o,mate:o&&i&&r[0]===Fs(),relayOnly:i&&!o&&t.indexOf(n)>=dM})}Wa(),Uf||He.setScope(tn()&&i?"team":"all"),He.setPeers(e),!i&&He.micOn&&He.setMic(!1)}var MM={NotAllowedError:"\u0627\u0644\u0645\u062A\u0635\u0641\u062D \u0645\u0627\u0646\u0639 \u0627\u0644\u0645\u0627\u064A\u0643. \u0627\u0633\u0645\u062D \u0644\u0647 \u0645\u0646 \u0625\u0639\u062F\u0627\u062F\u0627\u062A \u0627\u0644\u0645\u0648\u0642\u0639\u060C \u062B\u0645 \u0627\u0636\u063A\u0637 \u0627\u0644\u0632\u0631 \u0645\u0631\u0629 \u062B\u0627\u0646\u064A\u0629.",NotFoundError:"\u0645\u0627 \u0644\u0642\u064A\u0646\u0627 \u0645\u0627\u064A\u0643 \u0641\u064A \u062C\u0647\u0627\u0632\u0643. \u0648\u0635\u0651\u0644 \u0633\u0645\u0627\u0639\u0629 \u0641\u064A\u0647\u0627 \u0645\u0627\u064A\u0643 \u0648\u062C\u0631\u0651\u0628.",NotReadableError:"\u0627\u0644\u0645\u0627\u064A\u0643 \u0645\u0634\u063A\u0648\u0644 \u0628\u0628\u0631\u0646\u0627\u0645\u062C \u062B\u0627\u0646\u064A. \u0627\u0642\u0641\u0644\u0647 \u0648\u062C\u0631\u0651\u0628 \u0645\u0631\u0629 \u062B\u0627\u0646\u064A\u0629.",Unsupported:"\u0647\u0630\u0627 \u0627\u0644\u0645\u062A\u0635\u0641\u062D \u0645\u0627 \u064A\u062F\u0639\u0645 \u0627\u0644\u0645\u0627\u064A\u0643. \u0627\u0641\u062A\u062D \u0627\u0644\u0631\u0627\u0628\u0637 \u0641\u064A \u0633\u0641\u0627\u0631\u064A \u0623\u0648 \u0643\u0631\u0648\u0645."};async function Ym(i){On.unlock();try{await Wa().setMic(i)}catch(t){kn(MM[t.name]??"\u0645\u0627 \u0642\u062F\u0631\u0646\u0627 \u0646\u0634\u063A\u0651\u0644 \u0627\u0644\u0645\u0627\u064A\u0643. \u062C\u0631\u0651\u0628 \u0645\u0631\u0629 \u062B\u0627\u0646\u064A\u0629.",6e3)}yi(),os(!0)}var Km=i=>{let t=jn.get(i),e=yo(i);return!!t?.mic&&(t.sc!=="team"||e?.[0]===Fs())};setInterval(()=>{if(!(!He||document.hidden)){ee("#mic").style.setProperty("--lvl",He.level(Oe).toFixed(2));for(let i of document.querySelectorAll(".chip[data-id]")){let t=He.level(i.dataset.id);i.style.setProperty("--lvl",t.toFixed(2)),i.classList.toggle("talk",t>.06)}}},110);async function SM(i){let t=(Xe.get("room:"+en)?.ids??[]).filter(n=>n.kind===i),e=Hm.get("id:"+en);t.sort((n,s)=>(s.id===e)-(n.id===e));for(let n of t)if(await Tf(n.id,n.id===e?1500:450))return n;return null}async function Tf(i,t){if(!navigator.locks)return!0;let e=performance.now()+t;do{if(await new Promise(s=>navigator.locks.request(`shz:${en}:${i}`,{ifAvailable:!0},r=>(s(!!r),r?new Promise(()=>{}):null))))return!0;await new Promise(s=>setTimeout(s,120))}while(performance.now()<e);return!1}async function Zm(i,t){rs=i;let e=null;if(on=null,Gt=null,_o=0,t)en=sr(12),pn=!0,Oe=sr(),history.replaceState(null,"","#"+en),await Tf(Oe,0),X=La({...Tn,sv:1,h:Oe}),X.seats={...X.seats,a1:{id:Oe,nm:go}};else{e=await SM(i);let n=Xe.get("room:"+en);if(io(n?.S)&&ui(n.S.m,n.S.rule))X=n.S,n.T?.k&&(Ci=n.T);else if(e)return history.replaceState(null,"",location.pathname),location.reload();e?(Oe=e.id,rs=e.kind,pn=e.in):(Oe=sr(),await Tf(Oe,0)),ah=X.on,za=X.u}Hm.set("id:"+en,Oe),pn&&rs==="p"&&Xe.set("last",{room:en,t:Date.now()}),document.body.classList.add("in"),Qn(!1),pn?(ce(X.h===Oe&&!X.on?"invite":null),Me.resetView(!t)):(Me.scenicView(),ce(i==="v"?"guest":"join")),Rn=await nm(en,Oe,{cfg:oh,onJson:yM,onAudio(n,s){let[r,o]=s.split("/");r!==Oe&&(!o||yo(r)?.[0]===Fs())&&He?.onRelay(r,n)},onLink:n=>{_o=n,n&&vf===1/0&&(vf=performance.now()),yi(),n&&os()}}),Rn.onUp=()=>{os(!0),Df()},setInterval(()=>{os();for(let[n,s]of jn)performance.now()-s.at>9e4&&jn.delete(n);for(let n of Bn())X.seats[n]&&Wm(X.seats[n].id);Ef()},6e3),Jm()}function sh(){let i=ee("#nm");i&&(go=dh(i.value),Xe.set("nm",go))}function nh(i){sh(),pn=!0,rs==="p"&&Xe.set("last",{room:en,t:Date.now()}),On.unlock(),Wa().unlock(),ce(null),Me.resetView(),os(!0),Qn(!1),i&&Ym(!0)}addEventListener("pagehide",()=>Rn?.send("p",{bye:1},"p"));document.addEventListener("visibilitychange",()=>{document.visibilityState==="visible"&&(Rn?.kick(),setTimeout(()=>os(!0),300),Jm(),document.title=jm)});addEventListener("online",()=>Rn?.kick());addEventListener("pageshow",i=>i.persisted&&Rn?.kick());addEventListener("hashchange",()=>{let i=a0();i&&i.room!==en&&location.reload()});async function Jm(){try{await navigator.wakeLock?.request("screen")}catch{}}var bM=i=>{let t=Math.max(0,Math.ceil(i/1e3));return rn(String(Math.floor(t/60)).padStart(2,"0")+":"+String(t%60).padStart(2,"0"))},Rm=-1;function Qm(){if(!en)return;let i=an()??(X.hw?"w":"b"),t=i==="w"?"b":"w",e=Os()&&X.clock;for(let[r,o]of[["#meClock",i],["#foeClock",t]]){let a=ee(r);if(a.hidden=!X.clock,!X.clock)continue;let l=yf(o);An(r,bM(l)),a.classList.toggle("run",!!e&&oe.turn===o&&th(X.m.length)),a.classList.toggle("low",l<3e4)}if(!e||!_o)return;let n=yf(oe.turn),s=Math.ceil(n/1e3);Ii()&&n<10500&&n>0&&s!==Rm&&(Rm=s,On.tick()),mn()&&(n<=0&&oe.turn===an()||n<-3e3)&&(X={...X,e:{r:"time",by:oe.turn}},Qn(!0))}setInterval(Qm,250);var uo=null,wM=()=>matchMedia("(display-mode: standalone)").matches||navigator.standalone===!0,EM=()=>{let i=navigator.userAgent,t=/iPhone|iPad|iPod/.test(i)||/Macintosh/.test(i)&&navigator.maxTouchPoints>1,e=/Safari/.test(i)&&!/Chrome|Chromium|CriOS|Edg|OPR|Android/.test(i);return t?"\u0627\u0641\u062A\u062D \u0627\u0644\u0644\u0639\u0628\u0629 \u0641\u064A \u0633\u0641\u0627\u0631\u064A\u060C \u0627\u0636\u063A\u0637 \u0632\u0631 \u0627\u0644\u0645\u0634\u0627\u0631\u0643\u0629\u060C \u062B\u0645 \xAB\u0625\u0636\u0627\u0641\u0629 \u0625\u0644\u0649 \u0627\u0644\u0634\u0627\u0634\u0629 \u0627\u0644\u0631\u0626\u064A\u0633\u064A\u0629\xBB.":e?"\u0645\u0646 \u0642\u0627\u0626\u0645\u0629 \xAB\u0645\u0644\u0641\xBB \u0641\u064A \u0633\u0641\u0627\u0631\u064A \u0627\u062E\u062A\u0631 \xAB\u0625\u0636\u0627\u0641\u0629 \u0625\u0644\u0649 Dock\xBB.":/Firefox/.test(i)?"\u0641\u0627\u064A\u0631\u0641\u0648\u0643\u0633 \u0645\u0627 \u064A\u062F\u0639\u0645 \u0627\u0644\u062A\u062D\u0645\u064A\u0644. \u0627\u0641\u062A\u062D \u0627\u0644\u0631\u0627\u0628\u0637 \u0641\u064A \u0643\u0631\u0648\u0645 \u0648\u0627\u0636\u063A\u0637 \u0646\u0641\u0633 \u0627\u0644\u0632\u0631.":"\u0645\u0646 \u0642\u0627\u0626\u0645\u0629 \u0643\u0631\u0648\u0645 (\u0627\u0644\u0646\u0642\u0627\u0637 \u0627\u0644\u062B\u0644\u0627\u062B \u0641\u0648\u0642) \u0627\u062E\u062A\u0631 \u062A\u062B\u0628\u064A\u062A \u0627\u0644\u0635\u0641\u062D\u0629 \u0643\u062A\u0637\u0628\u064A\u0642. \u0625\u0630\u0627 \u0645\u0627 \u0644\u0642\u064A\u062A\u0647\u0627\u060C \u0641\u0627\u0644\u0644\u0639\u0628\u0629 \u0645\u062D\u0645\u0651\u0644\u0629 \u0639\u0646\u062F\u0643 \u0645\u0646 \u0642\u0628\u0644."};addEventListener("beforeinstallprompt",i=>{i.preventDefault(),uo=i});addEventListener("appinstalled",()=>{uo=null,kn("\u062A\u062D\u0645\u0651\u0644\u062A \u0627\u0644\u0644\u0639\u0628\u0629 \u0639\u0644\u0649 \u062C\u0647\u0627\u0632\u0643"),Te==="home"&&ce("home")});var jm=document.title,Ff={time:"\u0627\u0646\u062A\u0647\u0649 \u0627\u0644\u0648\u0642\u062A",king:"\u0627\u0646\u0623\u0643\u0644 \u0627\u0644\u0645\u0644\u0643",mate:"\u0643\u0634 \u0645\u0627\u062A",resign:"\u0627\u0646\u0633\u062D\u0627\u0628",agreed:"\u062A\u0639\u0627\u062F\u0644 \u0628\u0627\u0644\u0627\u062A\u0641\u0627\u0642",stalemate:"\u062A\u0639\u0627\u062F\u0644: \u0645\u0627 \u0628\u0642\u064A \u0646\u0642\u0644\u0629 \u0622\u0645\u0646\u0629",material:"\u062A\u0639\u0627\u062F\u0644: \u0627\u0644\u0642\u0637\u0639 \u0627\u0644\u0628\u0627\u0642\u064A\u0629 \u0645\u0627 \u062A\u0643\u0641\u064A \u0644\u0644\u0641\u0648\u0632",repeat:"\u062A\u0639\u0627\u062F\u0644: \u062A\u0643\u0631\u0631 \u0627\u0644\u0648\u0636\u0639 \u062B\u0644\u0627\u062B \u0645\u0631\u0627\u062A",fifty:"\u062A\u0639\u0627\u062F\u0644: \u062E\u0645\u0633\u064A\u0646 \u0646\u0642\u0644\u0629 \u0628\u062F\u0648\u0646 \u0623\u0633\u0631"},Of={k:"\u0645\u0631\u0628\u0639 \u0648\u0627\u062D\u062F \u0644\u0623\u064A \u062C\u0647\u0629",q:"\u0644\u0623\u064A \u062C\u0647\u0629\u060C \u0623\u064A \u0645\u0633\u0627\u0641\u0629",r:"\u0644\u0644\u0623\u0645\u0627\u0645 \u0648\u0627\u0644\u062E\u0644\u0641 \u0648\u0627\u0644\u062C\u0648\u0627\u0646\u0628\u060C \u0623\u064A \u0645\u0633\u0627\u0641\u0629",b:"\u0628\u0627\u0644\u0642\u0637\u0631\u060C \u0623\u064A \u0645\u0633\u0627\u0641\u0629",n:"\u0645\u0631\u0628\u0639\u064A\u0646 \u062B\u0645 \u0645\u0631\u0628\u0639 \u0639\u0644\u0649 \u0627\u0644\u062C\u0646\u0628\u060C \u0648\u064A\u0642\u0641\u0632 \u0641\u0648\u0642 \u0627\u0644\u0642\u0637\u0639",p:"\u0644\u0644\u0623\u0645\u0627\u0645\u060C \u0648\u064A\u0623\u0633\u0631 \u0628\u0627\u0644\u0642\u0637\u0631"},An=(i,t)=>{let e=ee(i);e.textContent!==t&&(e.textContent=t)},pr=(i,t)=>{let e=ee(i);e._h!==t&&(e._h=t,e.innerHTML=t)};function TM(i){let t=X.seats[i];if(!t)return'<span class="chip empty">\u0645\u0642\u0639\u062F \u0641\u0627\u0636\u064A</span>';let e=Xn(i),n=t.id===Oe?He?.micOn:Km(t.id);return`<span class="chip${e?"":" away"}${n?" mic":""}${Os()&&Nf()===i?" turn":""}" data-id="${rh(t.id)}"><i class="ear star"></i>${rh(Mf(i))}</span>`}function ch(i,t){let e={};for(let s of oe.taken)s.by===t&&(e[s.t]=(e[s.t]??0)+1);let n=t==="w"?"b":"w";pr(i,"kqrbnp".split("").filter(s=>e[s]).map(s=>`<span class="cap" title="${ci[s]}"><img src="${Me.coins[n+s]}" alt="${ci[s]}">${e[s]>1?`<b>${rn(e[s])}</b>`:""}</span>`).join(""))}var Cm=i=>`${i.rule==="std"?"\u0627\u0644\u0642\u0627\u0646\u0648\u0646 \u0627\u0644\u0631\u0633\u0645\u064A":"\u0627\u0644\u0644\u0639\u0628 \u062D\u0631"}\u060C ${i.clock?`${rn(i.clock)} ${i.clock>10?"\u062F\u0642\u064A\u0642\u0629":"\u062F\u0642\u0627\u064A\u0642"} \u0644\u0643\u0644 ${i.mode===2?"\u0641\u0631\u064A\u0642":"\u0644\u0627\u0639\u0628"}`:"\u0628\u062F\u0648\u0646 \u0648\u0642\u062A"}`;function Va(){let i=an();if(!i||!X.on)return null;let t=i==="w"?"b":"w",e=Jn(X),n=$n();return X.ub[t]===e&&!xf.has("undo"+e)&&Da(X,t)&&(!n||["king","mate"].includes(n.why))?{w:"undo",f:t,k:e,t:tn()?"\u0627\u0644\u0641\u0631\u064A\u0642 \u0627\u0644\u062B\u0627\u0646\u064A \u064A\u0637\u0644\u0628 \u0627\u0644\u062A\u0631\u0627\u062C\u0639":"\u062E\u0635\u0645\u0643 \u064A\u0637\u0644\u0628 \u064A\u0631\u062C\u0651\u0639 \u0646\u0642\u0644\u062A\u0647"}:X.d[t]===e&&X.d[i]!==e&&!xf.has("draw"+e)&&!n?{w:"draw",f:t,k:e,t:tn()?"\u0627\u0644\u0641\u0631\u064A\u0642 \u0627\u0644\u062B\u0627\u0646\u064A \u064A\u0639\u0631\u0636 \u0627\u0644\u062A\u0639\u0627\u062F\u0644":"\u062E\u0635\u0645\u0643 \u064A\u0639\u0631\u0636 \u0627\u0644\u062A\u0639\u0627\u062F\u0644"}:null}var po=()=>{let i=an(),t=$n();return!!i&&X.on&&Da(X,i)>0&&X.ub[i]!==Jn(X)&&(!t||["king","mate"].includes(t.why))&&!(X.re.a||X.re.b)};function yi(){if(Gt)return LM();if(!en)return;let i=mn(),t=an(),e=$n(),n=hf(X),s=Nf(),r=i&&oe.turn===t,o=Ii(),a=pn&&!i,l=tn(),c=ka()&&Bn().every(Xn),f=If(),u="",h="";if(_o?a&&rs==="p"&&!c&&!X.on?u="\u0646\u062C\u0647\u0651\u0632 \u0645\u0642\u0639\u062F\u0643\u2026":X.on?e?u=Ff[e.why]:o?(u=oe.inCheck()?"\u0643\u0634! \u0645\u0644\u0643\u0643 \u0645\u0647\u062F\u062F":Ve?ci[oe.get(Ve).type]:"\u062F\u0648\u0631\u0643",Ve?h=oe.moves(Ve).length?Of[oe.get(Ve).type]:X.rule==="std"&&oe.inCheck()?"\u0645\u0627 \u062A\u0642\u062F\u0631 \u062A\u062D\u0645\u064A \u0627\u0644\u0645\u0644\u0643 \u0628\u0647\u0630\u064A \u0627\u0644\u0642\u0637\u0639\u0629":X.rule==="std"&&oe.raw(Ve).length?"\u0644\u0648 \u062A\u062D\u0631\u0643\u062A \u064A\u0646\u0643\u0634\u0641 \u0645\u0644\u0643\u0643":"\u0645\u062D\u062C\u0648\u0628\u0629 \u0627\u0644\u062D\u064A\u0646\u060C \u0645\u0627 \u0642\u062F\u0627\u0645\u0647\u0627 \u0645\u0643\u0627\u0646":oe.inCheck()?h=X.rule==="std"?"\u0644\u0627\u0632\u0645 \u062A\u062D\u0645\u064A \u0645\u0644\u0643\u0643 \u0628\u0647\u0630\u064A \u0627\u0644\u0646\u0642\u0644\u0629":"\u0627\u0644\u0639\u0628 \u0627\u0644\u0644\u064A \u062A\u0628\u064A\u060C \u0628\u0633 \u0627\u0646\u062A\u0628\u0647: \u0645\u0644\u0643\u0643 \u0645\u0645\u0643\u0646 \u064A\u0646\u0623\u0643\u0644":n!==i&&(h=X.seats[n]?`\u062A\u0644\u0639\u0628 \u0639\u0646 ${Mf(n)} \u0644\u064A\u0646 \u064A\u0631\u062C\u0639`:"\u0645\u0642\u0639\u062F \u0634\u0631\u064A\u0643\u0643 \u0641\u0627\u0636\u064A\u060C \u062A\u0644\u0639\u0628 \u0627\u0644\u0646\u0642\u0644\u062A\u064A\u0646")):(u=r||l||a?`\u062F\u0648\u0631 ${Mf(s)}`:oe.inCheck()?"\u0643\u0634 \u0639\u0644\u0649 \u062E\u0635\u0645\u0643":"\u062F\u0648\u0631 \u062E\u0635\u0645\u0643",f&&Xn(f)&&(h="\u0627\u0636\u063A\u0637 \u0623\u064A \u0645\u0631\u0628\u0639 \u062A\u0623\u0634\u0651\u0631\u0647 \u0644\u0634\u0631\u064A\u0643\u0643")):u=l?`\u0628\u0627\u0646\u062A\u0638\u0627\u0631 \u0627\u0644\u0644\u0627\u0639\u0628\u064A\u0646\u060C ${rn(Bn().filter(w=>X.seats[w]).length)} \u0645\u0646 \u0664`:a?"\u0645\u0627 \u0628\u062F\u0623\u062A \u0627\u0644\u0644\u0639\u0628\u0629 \u0644\u0644\u062D\u064A\u0646":"\u0628\u0627\u0646\u062A\u0638\u0627\u0631 \u0635\u0627\u062D\u0628\u0643\u2026":u=Rn?"\u0646\u0648\u0635\u0651\u0644\u0643 \u0628\u0627\u0644\u062C\u0644\u0633\u0629\u2026":"",i&&X.on&&X.ub[t]===Jn(X)&&Da(X,t)&&(h="\u0646\u0646\u062A\u0638\u0631 \u0645\u0648\u0627\u0641\u0642\u062A\u0647\u0645 \u0639\u0644\u0649 \u0627\u0644\u062A\u0631\u0627\u062C\u0639".replace("\u0645\u0648\u0627\u0641\u0642\u062A\u0647\u0645",l?"\u0645\u0648\u0627\u0641\u0642\u062A\u0647\u0645":"\u0645\u0648\u0627\u0641\u0642\u0629 \u062E\u0635\u0645\u0643")),a&&X.on&&!e){let w=Bn().map(C=>X.seats[C]?.id).filter(C=>C&&jn.get(C)?.mic);h=w.length&&!w.some(Km)?"\u0627\u0644\u0644\u0627\u0639\u0628\u0648\u0646 \u064A\u062A\u0643\u0644\u0645\u0648\u0646 \u062F\u0627\u062E\u0644 \u0641\u0631\u0642\u0647\u0645 \u0627\u0644\u062D\u064A\u0646":"\u0623\u0646\u062A \u0636\u064A\u0641: \u062A\u0634\u0648\u0641 \u0648\u062A\u0633\u0645\u0639 \u0627\u0644\u0644\u0627\u0639\u0628\u064A\u0646"}on&&X.on&&!e&&oe.turn!==t&&(u="\u0627\u0644\u0643\u0645\u0628\u064A\u0648\u062A\u0631 \u064A\u0641\u0643\u0651\u0631\u2026",h=""),An("#status",u),An("#hint",h),document.body.classList.toggle("mine",o),document.hidden&&o&&(document.title="\u062F\u0648\u0631\u0643: "+jm);let d=i?i[0]:X.hw?"a":"b",g=d==="a"?"b":"a",v=w=>Bn().filter(C=>C[0]===w).map(TM).join("");ee("#foe img").src=Me.coins[Ls(X,g)+"k"],pr("#foeWho",v(g)),pr("#meWho",l||a?v(d):"");let m=g+"1",_=X.seats[m]&&!Xn(m);An("#foeState",on?"\u0627\u0644\u062F\u0631\u062C\u0629: "+ro[on.lvl].name:l||a?"":X.seats[m]?_?"\u0627\u0646\u0642\u0637\u0639\u060C \u0646\u0646\u062A\u0638\u0631 \u0631\u062C\u0648\u0639\u0647":jn.get(X.seats[m].id)?.mic?"\u0645\u062A\u0635\u0644\u060C \u0645\u0627\u064A\u0643\u0647 \u0634\u063A\u0651\u0627\u0644":"\u0645\u062A\u0635\u0644\u060C \u0645\u0627\u064A\u0643\u0647 \u0645\u0642\u0641\u0648\u0644":"\u0645\u0627 \u062F\u062E\u0644 \u0644\u0644\u062D\u064A\u0646"),ch("#foeCaps",Ls(X,g)),ch("#meCaps",Ls(X,d));let x=Lf().length+(a?1:0);ee("#crowd").hidden=!x,An("#crowd",`\u0627\u0644\u062D\u0636\u0648\u0631 ${rn(x)}`);let E=!!He?.micOn,S=ee("#mic");S.classList.toggle("on",E),S.setAttribute("aria-pressed",E),S.hidden=!!a||!!on,An("#micLabel",E?"\u0627\u0644\u0645\u0627\u064A\u0643 \u0634\u063A\u0651\u0627\u0644":"\u0634\u063A\u0651\u0644 \u0627\u0644\u0645\u0627\u064A\u0643");let P=He?He.scope==="team":l,R=ee("#scope");R.hidden=!(l&&i),R.classList.toggle("all",!P),An("#scope",P?"\u064A\u0633\u0645\u0639\u0643: \u0634\u0631\u064A\u0643\u0643":"\u064A\u0633\u0645\u0639\u0643: \u0627\u0644\u0643\u0644");let p=He?[...He.links].filter(([w])=>E||jn.get(w)?.mic).map(([,w])=>w.mode):[];An("#voice",He?.blocked?"":p.includes("relay")?"\u0627\u0644\u0635\u0648\u062A \u0639\u0628\u0631 \u062E\u0627\u062F\u0645 \u0648\u0633\u064A\u0637 (\u062A\u0623\u062E\u064A\u0631 \u0628\u0633\u064A\u0637)":""),ee("#hear").hidden=!He?.blocked;let y=Va(),T=ee("#ask");T.hidden=!y,y&&An("#askText",y.t),ee("#undo").hidden=!po()||!!e||ke!==null,Qm()}var Pm;function kn(i,t=3200){let e=ee("#toast");e.textContent=i,e.classList.add("show"),clearTimeout(Pm),Pm=setTimeout(()=>e.classList.remove("show"),t)}var zt=(i,t,e="")=>`<button id="${i}" class="${e}">${t}</button>`,ih=()=>`<label class="field"><span>\u0627\u0633\u0645\u0643 (\u0627\u062E\u062A\u064A\u0627\u0631\u064A)</span><input id="nm" maxlength="14" autocomplete="nickname" enterkeyhint="done" value="${rh(go)}"></label>`,lo=(i,t,e,n)=>`<fieldset class="pickone"><legend>${t}</legend><div class="seg" style="--n:${e.length}">${e.map(([s,r])=>`<button role="radio" aria-checked="${n===s}" data-set="${i}" data-v="${s}">${r}</button>`).join("")}</div></fieldset>`,Im=i=>`<div class="teams">${["a","b"].map(t=>`<div><h3><img src="${Me.coins[Ls(X,t)+"k"]}" alt="">${Ls(X,t)==="w"?"\u0627\u0644\u0641\u0631\u064A\u0642 \u0627\u0644\u0623\u0628\u064A\u0636":"\u0627\u0644\u0641\u0631\u064A\u0642 \u0627\u0644\u0623\u0633\u0648\u062F"}</h3>${Bn().filter(e=>e[0]===t).map(e=>{let n=X.seats[e],s=!n||i&&!Xn(e);return i&&s?`<button class="seat" data-seat="${e}" aria-pressed="${dr===e}">${dr===e?"\u0645\u0643\u0627\u0646\u0643":"\u0627\u062C\u0644\u0633 \u0647\u0646\u0627"}</button>`:`<div class="seat taken">${n?rh(n.nm||(n.id===Oe?"\u0623\u0646\u062A":"\u0644\u0627\u0639\u0628")):"\u0641\u0627\u0636\u064A"}</div>`}).join("")}</div>`).join("")}</div>`,AM={home(){let i=Xe.get("last"),t=i&&Date.now()-i.t<864e5&&Xe.get("room:"+i.room)?.S,e=!1;try{e=io(t)&&t.on&&!Ua(t,ui(t.m,t.rule))}catch{}let n=Xe.get("room:cpu")?.S,s=!1;try{s=io(n)&&!Ua(n,ui(n.m,n.rule))&&n.m.length>0}catch{}return`<h1 aria-label="\u0634\u0637\u0631\u0646\u062C Chess">\u0634\u0637\u0631\u0646\u0640\u062C <span lang="en" dir="ltr">Chess</span></h1><p>\u0644\u0627\u0639\u0628 \u0636\u062F \u0644\u0627\u0639\u0628 \u0623\u0648 \u0641\u0631\u064A\u0642\u064A\u0646 \u0628\u0631\u0627\u0628\u0637 \u0648\u0627\u062D\u062F \u0648\u062A\u062A\u0643\u0644\u0645\u0648\u0646 \u0628\u0627\u0644\u0635\u0648\u062A\u060C \u0623\u0648 \u0627\u0644\u0639\u0628 \u0636\u062F \u0627\u0644\u0643\u0645\u0628\u064A\u0648\u062A\u0631.</p><div class="row">${zt("setup","\u0627\u0628\u062F\u0623 \u062C\u0644\u0633\u0629","main")}${zt("cpu","\u0636\u062F \u0627\u0644\u0643\u0645\u0628\u064A\u0648\u062A\u0631")}</div><div class="row slim">${e?zt("resume","\u0627\u0631\u062C\u0639 \u0644\u062C\u0644\u0633\u062A\u0643"):""}${s?zt("cpuBack","\u0643\u0645\u0651\u0644 \u0645\u0628\u0627\u0631\u0627\u062A\u0643"):""}${zt("puzzle","\u0644\u063A\u0632 \u0627\u0644\u064A\u0648\u0645")}${e||s?"":zt("guide","\u062A\u0639\u0631\u0651\u0641 \u0639\u0644\u0649 \u0627\u0644\u0642\u0637\u0639")}</div>${wM()?"":`<div class="row slim">${zt("install","\u062D\u0645\u0651\u0644 \u0627\u0644\u0644\u0639\u0628\u0629 \u0639\u0644\u0649 \u062C\u0647\u0627\u0632\u0643")}</div>`}`},setup:()=>`<h2>\u062C\u0647\u0651\u0632 \u0627\u0644\u062C\u0644\u0633\u0629</h2>${lo("mode","\u0627\u0644\u0644\u0627\u0639\u0628\u0648\u0646",[[1,"\u0644\u0627\u0639\u0628 \u0644\u0643\u0644 \u0641\u0631\u064A\u0642"],[2,"\u0644\u0627\u0639\u0628\u0627\u0646 \u0644\u0643\u0644 \u0641\u0631\u064A\u0642"]],Tn.mode)}${lo("rule","\u0627\u0644\u0642\u0627\u0646\u0648\u0646",[["free","\u062D\u0631"],["std","\u0631\u0633\u0645\u064A"]],Tn.rule)}<p class="sub">${Tn.rule==="std"?"\u0645\u0627 \u062A\u0642\u062F\u0631 \u062A\u062A\u0631\u0643 \u0645\u0644\u0643\u0643 \u0645\u0647\u062F\u062F\u060C \u0645\u062B\u0644 \u0627\u0644\u0634\u0637\u0631\u0646\u062C \u0627\u0644\u0645\u0639\u0631\u0648\u0641.":"\u062D\u0631\u0651\u0643 \u0632\u064A \u0645\u0627 \u062A\u0628\u064A. \u0648\u0644\u0648 \u062A\u0631\u0643\u062A \u0645\u0644\u0643\u0643 \u0645\u0647\u062F\u062F \u0645\u0645\u0643\u0646 \u064A\u0646\u0623\u0643\u0644."}</p>${lo("clock","\u0627\u0644\u0648\u0642\u062A \u0644\u0643\u0644 \u0641\u0631\u064A\u0642",[[0,"\u0628\u062F\u0648\u0646"],[5,"\u0665 \u062F\u0642\u0627\u064A\u0642"],[10,"\u0661\u0660 \u062F\u0642\u0627\u064A\u0642"],[20,"\u0662\u0660 \u062F\u0642\u064A\u0642\u0629"]],Tn.clock)}${ih()}<div class="row">${zt("new","\u0627\u0641\u062A\u062D \u0627\u0644\u062C\u0644\u0633\u0629","main")}${zt("home","\u0631\u062C\u0648\u0639")}</div>`,cpu:()=>`<h2>\u0627\u0644\u0639\u0628 \u0636\u062F \u0627\u0644\u0643\u0645\u0628\u064A\u0648\u062A\u0631</h2>${lo("lvl","\u0627\u0644\u062F\u0631\u062C\u0629",ro.map((i,t)=>[t,i.name]),Tn.lvl??1)}<p class="sub">${["\u064A\u063A\u0644\u0637 \u0643\u062B\u064A\u0631\u060C \u0645\u0646\u0627\u0633\u0628 \u0644\u0623\u0648\u0644 \u0645\u0631\u0629.","\u064A\u0644\u0639\u0628 \u0645\u0639\u0642\u0648\u0644 \u0648\u064A\u063A\u0644\u0637 \u0623\u062D\u064A\u0627\u0646\u0627\u064B.","\u064A\u0639\u0631\u0641 \u0627\u0644\u062E\u0637\u0637 \u0648\u0646\u0627\u062F\u0631\u0627\u064B \u064A\u063A\u0644\u0637.","\u0642\u0648\u064A\u060C \u064A\u0639\u0627\u0642\u0628 \u0623\u064A \u063A\u0644\u0637\u0629.","\u0623\u0642\u0648\u0649 \u062F\u0631\u062C\u0629\u060C \u064A\u0644\u0639\u0628 \u0645\u062B\u0644 \u0627\u0644\u0645\u062D\u062A\u0631\u0641\u064A\u0646."][Tn.lvl??1]}</p>${lo("side","\u062A\u0644\u0639\u0628 \u0628\u0640",[["w","\u0627\u0644\u0623\u0628\u064A\u0636"],["b","\u0627\u0644\u0623\u0633\u0648\u062F"]],Tn.side??"w")}${lo("crule","\u0627\u0644\u0642\u0627\u0646\u0648\u0646",[["std","\u0631\u0633\u0645\u064A"],["free","\u062D\u0631"]],Tn.crule??"std")}<p class="sub">${(Tn.crule??"std")==="std"?"\u0645\u0627 \u062A\u0642\u062F\u0631 \u062A\u062A\u0631\u0643 \u0645\u0644\u0643\u0643 \u0645\u0647\u062F\u062F\u060C \u0645\u062B\u0644 \u0627\u0644\u0634\u0637\u0631\u0646\u062C \u0627\u0644\u0645\u0639\u0631\u0648\u0641.":"\u062D\u0631\u0651\u0643 \u0632\u064A \u0645\u0627 \u062A\u0628\u064A. \u0648\u0644\u0648 \u062A\u0631\u0643\u062A \u0645\u0644\u0643\u0643 \u0645\u0647\u062F\u062F \u0645\u0645\u0643\u0646 \u064A\u0646\u0623\u0643\u0644."}</p><div class="row">${zt("cpuGo","\u0627\u0628\u062F\u0623","main")}${zt(on?"close":"home","\u0631\u062C\u0648\u0639")}</div>`,pzDone:()=>`<h2>\u0623\u062D\u0633\u0646\u062A!</h2><p>${Gt?.tries?`\u062D\u0644\u064A\u062A\u0647 \u0628\u0639\u062F ${Gt.tries===1?"\u0645\u062D\u0627\u0648\u0644\u0629 \u0648\u062D\u062F\u0629 \u062E\u0627\u0637\u0626\u0629":Gt.tries===2?"\u0645\u062D\u0627\u0648\u0644\u062A\u064A\u0646 \u062E\u0627\u0637\u0626\u062A\u064A\u0646":rn(Gt.tries)+" \u0645\u062D\u0627\u0648\u0644\u0627\u062A \u062E\u0627\u0637\u0626\u0629"}.`:"\u062D\u0644\u064A\u062A\u0647 \u0645\u0646 \u0623\u0648\u0644 \u0645\u062D\u0627\u0648\u0644\u0629."}</p><p class="sub">\u0627\u0644\u0623\u0644\u063A\u0627\u0632 \u0645\u0646 \u0645\u0648\u0642\u0639 Lichess.</p><div class="row">${zt("pzNext","\u0644\u063A\u0632 \u062B\u0627\u0646\u064A","main")}${zt("mine","\u0627\u0644\u0635\u0641\u062D\u0629 \u0627\u0644\u0631\u0626\u064A\u0633\u064A\u0629")}</div><div class="row slim">${zt("close","\u0634\u0641 \u0627\u0644\u0631\u0642\u0639\u0629")}</div>`,save:()=>`<h2>\u0627\u062D\u0641\u0638 \u0627\u0644\u0645\u0628\u0627\u0631\u0627\u0629</h2><p class="sub">\u0635\u0648\u0631\u0629 \u0644\u0644\u0631\u0642\u0639\u0629 \u0645\u0639 \u0627\u0644\u0646\u062A\u064A\u062C\u0629\u060C \u0648\u0645\u0644\u0641 \u0627\u0644\u0646\u0642\u0644\u0627\u062A \u064A\u0641\u062A\u062D \u0641\u064A \u0623\u064A \u0628\u0631\u0646\u0627\u0645\u062C \u0634\u0637\u0631\u0646\u062C.</p><div class="row">${zt("saveImg","\u0634\u0627\u0631\u0643 \u0627\u0644\u0635\u0648\u0631\u0629","main")}${zt("savePgn","\u0627\u062D\u0641\u0638 \u0627\u0644\u0646\u0642\u0644\u0627\u062A")}</div><div class="row slim">${zt("close","\u0631\u062C\u0648\u0639")}</div>`,install:()=>`<h2>\u062D\u0645\u0651\u0644 \u0627\u0644\u0644\u0639\u0628\u0629 \u0639\u0644\u0649 \u062C\u0647\u0627\u0632\u0643</h2><p>${EM()}</p><div class="row">${zt("close","\u0631\u062C\u0648\u0639")}</div>`,invite(){let i=!ka(),t=Vm()&&!X.on&&tn()&&(Xn("b1")||Xn("b2")),e=(n,s)=>`<div class="row">${zt("share"+n,"\u0623\u0631\u0633\u0644",s)}${zt("copy"+n,"\u0627\u0646\u0633\u062E")}${zt("qr"+n,"QR","slimb")}</div>`;return`<h2>${i?tn()?"\u0623\u0631\u0633\u0644 \u0627\u0644\u0631\u0627\u0628\u0637 \u0644\u0644\u0627\u0639\u0628\u064A\u0646":"\u0623\u0631\u0633\u0644 \u0627\u0644\u0631\u0627\u0628\u0637 \u0644\u062E\u0635\u0645\u0643":"\u0627\u062F\u0639\u064F \u0636\u064A\u0648\u0641 \u064A\u062D\u0636\u0631\u0648\u0646"}</h2><p class="sub">${Cm(X)}</p>${tn()?Im(!1):""}
    ${i?`<div class="inv"><b>${tn()?"\u0631\u0627\u0628\u0637 \u0627\u0644\u0644\u0627\u0639\u0628\u064A\u0646":"\u0631\u0627\u0628\u0637 \u062E\u0635\u0645\u0643"}</b><span>${tn()?"\u0643\u0644 \u0648\u0627\u062D\u062F \u064A\u062E\u062A\u0627\u0631 \u0641\u0631\u064A\u0642\u0647":"\u0623\u0648\u0644 \u0648\u0627\u062D\u062F \u064A\u0641\u062A\u062D\u0647 \u064A\u0644\u0639\u0628 \u0636\u062F\u0643"}</span>${e("P","main")}</div>`:""}
    <div class="inv"><b>\u0631\u0627\u0628\u0637 \u0627\u0644\u0636\u064A\u0648\u0641</b><span>\u064A\u0634\u0648\u0641\u0648\u0646 \u0627\u0644\u0644\u0639\u0628 \u0648\u064A\u0633\u0645\u0639\u0648\u0646\u0643\u0645\u060C \u0648\u0645\u0627 \u064A\u062D\u0631\u0643\u0648\u0646 \u0627\u0644\u0642\u0637\u0639</span>${e("G",i?"":"main")}</div>
    ${t?`<div class="row slim">${zt("startNow","\u0627\u0628\u062F\u0623 \u0628\u0627\u0644\u0644\u0627\u0639\u0628\u064A\u0646 \u0627\u0644\u0645\u0648\u062C\u0648\u062F\u064A\u0646")}</div>`:""}${X.on||qn?`<div class="row slim">${zt("close","\u0631\u062C\u0648\u0639 \u0644\u0644\u0639\u0628\u0629")}</div>`:""}`},qr:()=>`<h2>${uh==="P"?"\u0631\u0627\u0628\u0637 \u0627\u0644\u0644\u0627\u0639\u0628\u064A\u0646":"\u0631\u0627\u0628\u0637 \u0627\u0644\u0636\u064A\u0648\u0641"}</h2><p class="sub">\u064A\u0648\u062C\u0651\u0647 \u0643\u0627\u0645\u064A\u0631\u0627 \u062C\u0648\u0627\u0644\u0647 \u0639\u0644\u0649 \u0627\u0644\u0631\u0645\u0632 \u0648\u062A\u0641\u062A\u062D \u0627\u0644\u0644\u0639\u0628\u0629 \u0639\u0646\u062F\u0647.</p><div class="qr">${RM(uh==="P"?Sf():bf())}</div><div class="row">${zt("close","\u0631\u062C\u0648\u0639","main")}</div>`,tips:()=>`<h2>\u0642\u0628\u0644 \u0645\u0627 \u062A\u0628\u062F\u0623</h2><ol class="tips"><li><b>\u062D\u0631\u0651\u0643:</b> \u0627\u0636\u063A\u0637 \u0627\u0644\u0642\u0637\u0639\u0629 \u0648\u062A\u0637\u0644\u0639 \u0644\u0643 \u0623\u0633\u0647\u0645 \u062D\u0631\u0643\u062A\u0647\u0627\u060C \u062B\u0645 \u0627\u0636\u063A\u0637 \u0627\u0644\u0645\u0631\u0628\u0639. \u0623\u0648 \u0627\u0633\u062D\u0628\u0647\u0627 \u0628\u0625\u0635\u0628\u0639\u0643.</li><li><b>\u0627\u0644\u0637\u0627\u0648\u0644\u0629:</b> \u0627\u0633\u062D\u0628 \u0645\u0646 \u062E\u0627\u0631\u062C \u0627\u0644\u0642\u0637\u0639 \u062A\u0644\u0641\u0651\u0647\u0627\u060C \u0648\u0625\u0630\u0627 \u062A\u062D\u0631\u0651\u0643\u062A \u064A\u0637\u0644\u0639 \u0632\u0631 <i class="rs"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12a8 8 0 1 0 2.6-5.9"/><path d="M4 4v4.6h4.6"/></svg></i> \u0641\u064A \u0632\u0627\u0648\u064A\u0629 \u0627\u0644\u0634\u0627\u0634\u0629 \u064A\u0631\u062C\u0651\u0639\u0647\u0627.</li><li><b>\u0645\u0646 \u0641\u0648\u0642:</b> \u0632\u0631 \u064A\u0642\u0644\u0628 \u0627\u0644\u0642\u0637\u0639 \u0644\u0623\u0642\u0631\u0627\u0635 \u0643\u0628\u064A\u0631\u0629 \u0648\u0627\u0636\u062D\u0629.</li><li><b>\u063A\u0644\u0637\u062A\u061F</b> \u0627\u0636\u063A\u0637 \xAB\u062A\u0631\u0627\u062C\u0639\xBB \u0648\u064A\u0646\u062A\u0638\u0631 \u0645\u0648\u0627\u0641\u0642\u0629 ${tn()?"\u0627\u0644\u0641\u0631\u064A\u0642 \u0627\u0644\u062B\u0627\u0646\u064A":"\u062E\u0635\u0645\u0643"}.</li>${tn()?"<li><b>\u0634\u0631\u064A\u0643\u0643:</b> \u0635\u0648\u062A\u0643 \u064A\u0648\u0635\u0644\u0647 \u0644\u062D\u0627\u0644\u0647\u060C \u0648\u0632\u0631 \xAB\u064A\u0633\u0645\u0639\u0643\xBB \u064A\u062E\u0644\u064A\u0647 \u0644\u0644\u0643\u0644. \u0648\u0644\u0645\u0627 \u064A\u0643\u0648\u0646 \u0627\u0644\u062F\u0648\u0631 \u0645\u0648 \u0644\u0643\u060C \u0627\u0636\u063A\u0637 \u0623\u064A \u0645\u0631\u0628\u0639 \u062A\u0623\u0634\u0651\u0631\u0647 \u0644\u0647.</li>":""}</ol><div class="row">${zt("tipsOk","\u0641\u0647\u0645\u062A\u060C \u0646\u0644\u0639\u0628","main")}</div>`,review:()=>`<div class="rvTop"><b id="rvLine"></b>${zt("rvClose","\u0631\u062C\u0648\u0639","slimb")}</div><div id="rvSum" class="rvSum"></div><div id="rvList" class="rvList"></div><div class="row slim rvCtl">${zt("rvPrev","\u0627\u0644\u0633\u0627\u0628\u0642")}${zt("rvGo",xo?"\u0648\u0642\u0651\u0641":"\u0634\u063A\u0651\u0644","main")}${zt("rvNext","\u0627\u0644\u062A\u0627\u0644\u064A")}</div><div class="row slim">${zt("rvAn",i0())}${zt("rvBest","\u0634\u0641 \u0627\u0644\u0646\u0642\u0644\u0629 \u0627\u0644\u0623\u062D\u0633\u0646")}</div>`,join(){let i=Bn().some(Xn);return ka()&&Bn().every(Xn)?`<h2>\u0627\u0644\u0645\u0642\u0627\u0639\u062F \u0645\u0643\u062A\u0645\u0644\u0629</h2><p>\u062A\u0642\u062F\u0631 \u062A\u062D\u0636\u0631 \u0643\u0636\u064A\u0641: \u062A\u0634\u0648\u0641 \u0627\u0644\u0644\u0639\u0628 \u0648\u062A\u0633\u0645\u0639 \u0627\u0644\u0644\u0627\u0639\u0628\u064A\u0646.</p>${ih()}<div class="row">${zt("asGuest","\u0627\u062F\u062E\u0644 \u0643\u0636\u064A\u0641","main")}${zt("mine","\u0627\u0628\u062F\u0623 \u062C\u0644\u0633\u0629 \u062C\u062F\u064A\u062F\u0629")}</div>`:(tn()&&(!dr||Xn(dr))&&(dr=Bn().find(e=>!Xn(e))??null),`<h2>\u0635\u0627\u062D\u0628\u0643 \u064A\u062F\u0639\u0648\u0643 \u0644\u0644\u0639\u0628</h2>${i?`<p class="sub">${Cm(X)}</p>`:""}${tn()?Im(!0):`<p>${i?"\u0647\u0648 \u064A\u0646\u062A\u0638\u0631\u0643 \u0639\u0644\u0649 \u0627\u0644\u0631\u0642\u0639\u0629.":"\u0627\u062F\u062E\u0644\u060C \u0648\u062A\u0628\u062F\u0623 \u0627\u0644\u0644\u0639\u0628\u0629 \u0623\u0648\u0644 \u0645\u0627 \u064A\u0643\u0648\u0646 \u0635\u0627\u062D\u0628\u0643 \u0641\u0627\u062A\u062D \u0627\u0644\u0635\u0641\u062D\u0629."}</p>`}${ih()}<div class="row">${zt("inMic",tn()?"\u0627\u062F\u062E\u0644 \u0648\u0643\u0644\u0651\u0645\u0647\u0645":"\u0627\u062F\u062E\u0644 \u0648\u0643\u0644\u0651\u0645\u0647","main")}${zt("inQuiet","\u0627\u062F\u062E\u0644 \u0628\u062F\u0648\u0646 \u0645\u0627\u064A\u0643")}</div>`)},guest:()=>`<h2>\u0623\u0646\u062A \u0645\u062F\u0639\u0648 \u0644\u062D\u0636\u0648\u0631 \u0627\u0644\u0645\u0628\u0627\u0631\u0627\u0629</h2><p>\u062A\u0634\u0648\u0641 \u0627\u0644\u0644\u0639\u0628 \u0648\u062A\u0633\u0645\u0639 \u0627\u0644\u0644\u0627\u0639\u0628\u064A\u0646. \u0645\u0627\u064A\u0643\u0643 \u064A\u0628\u0642\u0649 \u0645\u0642\u0641\u0648\u0644.</p>${ih()}<div class="row">${zt("inGuest","\u0627\u062F\u062E\u0644 \u0648\u0627\u062D\u0636\u0631","main")}</div>`,promo(){let i=an();return`<h2>\u0631\u0642\u0650\u0651 \u0627\u0644\u062C\u0646\u062F\u064A \u0625\u0644\u0649</h2><div class="pick">${["q","r","b","n"].map(t=>`<button data-promo="${t}"><img src="${Me.thumbs[i+t]}" alt=""><span>${ci[t]}</span></button>`).join("")}</div>`},guide(){let i=an()??"w";return`<h2>\u0627\u0644\u0642\u0637\u0639</h2><ul class="guide">${"kqrbnp".split("").map(t=>`<li><img src="${Me.thumbs[i+t]}" alt=""><img class="coin" src="${Me.coins[i+t]}" alt=""><div><b>${ci[t]}</b><span>${Of[t]}</span></div></li>`).join("")}</ul><div class="row">${zt("close","\u0631\u062C\u0648\u0639")}</div>`},menu(){if(Gt)return`<h2>\u0627\u0644\u0644\u063A\u0632</h2><div class="list">${Gt.done?"":zt("pzHint","\u0633\u0627\u0639\u062F\u0646\u064A \u0628\u0627\u0644\u0646\u0642\u0644\u0629")}${zt("pzRe","\u0627\u0628\u062F\u0623 \u0627\u0644\u0644\u063A\u0632 \u0645\u0646 \u062C\u062F\u064A\u062F")}${zt("pzNext","\u0644\u063A\u0632 \u062B\u0627\u0646\u064A")}${zt("guide","\u062F\u0644\u064A\u0644 \u0627\u0644\u0642\u0637\u0639")}${zt("mine","\u0627\u0644\u0635\u0641\u062D\u0629 \u0627\u0644\u0631\u0626\u064A\u0633\u064A\u0629")}${zt("close","\u0631\u062C\u0648\u0639 \u0644\u0644\u063A\u0632")}</div>`;let i=an(),t=Os()&&i;return on?`<h2>\u062E\u064A\u0627\u0631\u0627\u062A</h2><div class="list">${X.m.length?zt("review","\u0633\u062C\u0644 \u0627\u0644\u0646\u0642\u0644\u0627\u062A \u0648\u062A\u062D\u0644\u064A\u0644\u0647\u0627")+zt("save","\u0627\u062D\u0641\u0638 \u0627\u0644\u0645\u0628\u0627\u0631\u0627\u0629 \u0648\u0634\u0627\u0631\u0643\u0647\u0627"):""}${t&&po()?zt("askUndo","\u0631\u062C\u0651\u0639 \u0646\u0642\u0644\u062A\u0643"):""}${t?zt("quit",hr?"\u0645\u062A\u0623\u0643\u062F\u061F \u0627\u0636\u063A\u0637 \u0645\u0631\u0629 \u062B\u0627\u0646\u064A\u0629 \u0644\u0644\u0627\u0646\u0633\u062D\u0627\u0628":"\u0627\u0646\u0633\u062D\u0628","danger"):""}${zt("cpu","\u0645\u0628\u0627\u0631\u0627\u0629 \u062C\u062F\u064A\u062F\u0629")}${zt("guide","\u062F\u0644\u064A\u0644 \u0627\u0644\u0642\u0637\u0639")}${zt("mine","\u0627\u0644\u0635\u0641\u062D\u0629 \u0627\u0644\u0631\u0626\u064A\u0633\u064A\u0629")}${zt("close","\u0631\u062C\u0648\u0639 \u0644\u0644\u0639\u0628\u0629")}</div>`:`<h2>\u062E\u064A\u0627\u0631\u0627\u062A</h2><div class="list">${zt("invite","\u0627\u062F\u0639\u064F \u0636\u064A\u0648\u0641"+(ka()?"":" \u0623\u0648 \u0644\u0627\u0639\u0628\u064A\u0646"))}${zt("tips","\u0643\u064A\u0641 \u0623\u0644\u0639\u0628")}${zt("guide","\u062F\u0644\u064A\u0644 \u0627\u0644\u0642\u0637\u0639")}${X.m.length?zt("review","\u0633\u062C\u0644 \u0627\u0644\u0646\u0642\u0644\u0627\u062A \u0648\u062A\u062D\u0644\u064A\u0644\u0647\u0627")+zt("save","\u0627\u062D\u0641\u0638 \u0627\u0644\u0645\u0628\u0627\u0631\u0627\u0629 \u0648\u0634\u0627\u0631\u0643\u0647\u0627"):""}${t?(po()?zt("askUndo","\u0627\u0637\u0644\u0628 \u062A\u0631\u0627\u062C\u0639"):"")+zt("offer",X.d[i]===Jn(X)?"\u0623\u0631\u0633\u0644\u062A \u0639\u0631\u0636 \u0627\u0644\u062A\u0639\u0627\u062F\u0644":"\u0627\u0639\u0631\u0636 \u0627\u0644\u062A\u0639\u0627\u062F\u0644")+zt("quit",hr?"\u0645\u062A\u0623\u0643\u062F\u061F \u0627\u0636\u063A\u0637 \u0645\u0631\u0629 \u062B\u0627\u0646\u064A\u0629 \u0644\u0644\u0627\u0646\u0633\u062D\u0627\u0628":tn()?"\u0627\u0646\u0633\u062D\u0627\u0628 \u0627\u0644\u0641\u0631\u064A\u0642":"\u0627\u0646\u0633\u062D\u0628","danger"):""}${zt("close","\u0631\u062C\u0648\u0639 \u0644\u0644\u0639\u0628\u0629")}</div>`},end(){let i=$n();if(!i)return"";let t=Fs(),e=an(),n=tn(),s=df(X,oe),[r,o]=t==="b"?[s[1],s[0]]:s,a=X.n>1&&t?` \u0627\u0644\u0645\u062C\u0645\u0648\u0639 \u0628\u0639\u062F ${X.n===2?"\u0644\u0639\u0628\u062A\u064A\u0646":rn(X.n)+(X.n>10?" \u0644\u0639\u0628\u0629":" \u0623\u0644\u0639\u0627\u0628")}: ${n?"\u0641\u0631\u064A\u0642\u0643":"\u0623\u0646\u062A"} ${rn(r)}\u060C ${n?"\u0627\u0644\u062B\u0627\u0646\u064A":"\u062E\u0635\u0645\u0643"} ${rn(o)}${s[2]?`\u060C \u062A\u0639\u0627\u062F\u0644 ${rn(s[2])}`:""}.`:"",l=i.win?e?i.win===e?n?"\u0641\u0627\u0632 \u0641\u0631\u064A\u0642\u0643":"\u0641\u0632\u062A":n?"\u0641\u0627\u0632 \u0627\u0644\u0641\u0631\u064A\u0642 \u0627\u0644\u062B\u0627\u0646\u064A":on?"\u0641\u0627\u0632 \u0627\u0644\u0643\u0645\u0628\u064A\u0648\u062A\u0631":"\u0641\u0627\u0632 \u062E\u0635\u0645\u0643":i.win==="w"?"\u0641\u0627\u0632 \u0627\u0644\u0623\u0628\u064A\u0636":"\u0641\u0627\u0632 \u0627\u0644\u0623\u0633\u0648\u062F":"\u062A\u0639\u0627\u062F\u0644",c=i.why==="resign"&&e?i.win===e?n?"\u0627\u0644\u0641\u0631\u064A\u0642 \u0627\u0644\u062B\u0627\u0646\u064A \u0627\u0646\u0633\u062D\u0628.":"\u062E\u0635\u0645\u0643 \u0627\u0646\u0633\u062D\u0628.":"\u0627\u0646\u0633\u062D\u0628\u062A\u0645 \u0645\u0646 \u0627\u0644\u0644\u0639\u0628\u0629.".replace("\u0627\u0646\u0633\u062D\u0628\u062A\u0645",n?"\u0627\u0646\u0633\u062D\u0628\u062A\u0645":"\u0627\u0646\u0633\u062D\u0628\u062A"):Ff[i.why]+".",f=Va();return`<h2>${l}</h2><p>${c}${a}</p>${f?`<div class="inv"><b>${f.t}</b><div class="row">${zt("okAsk","\u0648\u0627\u0641\u0642","main")}${zt("noAsk","\u0627\u0631\u0641\u0636")}</div></div>`:""}${t?`<div class="row">${zt("again",X.re[t]?"\u0628\u0627\u0646\u062A\u0638\u0627\u0631 \u0645\u0648\u0627\u0641\u0642\u0629 \u0627\u0644\u0637\u0631\u0641 \u0627\u0644\u062B\u0627\u0646\u064A\u2026":X.re[t==="a"?"b":"a"]?"\u064A\u0628\u0648\u0646 \u0644\u0639\u0628\u0629 \u062B\u0627\u0646\u064A\u0629\u060C \u0627\u0628\u062F\u0623":"\u0644\u0639\u0628\u0629 \u062B\u0627\u0646\u064A\u0629","main")}${zt("review","\u0631\u0627\u062C\u0639 \u0627\u0644\u0645\u0628\u0627\u0631\u0627\u0629")}</div><div class="row slim">${po()?zt("askUndo",on?"\u0631\u062C\u0651\u0639 \u0646\u0642\u0644\u062A\u0643":"\u0627\u0637\u0644\u0628 \u062A\u0631\u0627\u062C\u0639"):""}${zt("save","\u0627\u062D\u0641\u0638 \u0648\u0634\u0627\u0631\u0643")}${zt("close","\u0634\u0641 \u0627\u0644\u0631\u0642\u0639\u0629")}</div>`:`<div class="row">${zt("review","\u0631\u0627\u062C\u0639 \u0627\u0644\u0645\u0628\u0627\u0631\u0627\u0629","main")}${zt("close","\u0634\u0641 \u0627\u0644\u0631\u0642\u0639\u0629")}</div>`}`}},hh=["home","setup","cpu","join","guest"],uh="P";function RM(i){let t=bm(0,"M");t.addData(i),t.make();let e=t.getModuleCount(),n="";for(let s=0;s<e;s++)for(let r=0;r<e;r++)t.isDark(s,r)&&(n+=`M${r} ${s}h1v1h-1z`);return`<svg viewBox="-3 -3 ${e+6} ${e+6}" role="img" aria-label="\u0631\u0645\u0632 QR \u0644\u0644\u0631\u0627\u0628\u0637" shape-rendering="crispEdges"><rect x="-3" y="-3" width="${e+6}" height="${e+6}" fill="#fff"/><path d="${n}" fill="#12302b"/></svg>`}var Lm=i=>i.castle?"\u062A\u0628\u064A\u064A\u062A":`${ci[i.t]}${i.x?` \u0623\u0643\u0644 ${ci[i.x]}`:""}${i.p?` \u0648\u0635\u0627\u0631 ${ci[i.p]}`:""}`;function mo(){let i=oe.log,t=_h();pr("#rvList",i.map((s,r)=>{let o=t?.r[r+1]?.tag;return`<button data-rv="${r+1}"><i>${rn(r+1)}</i><img src="${Me.coins[s.c+s.t]}" alt=""><span>${Lm(s)}${s.check?"\u060C \u0643\u0634":""}</span>${o?`<em class="tg ${o}" title="${Ha[o].t}">${Ha[o].s}</em>`:""}</button>`}).join("")),document.querySelectorAll("#rvList button").forEach((s,r)=>s.setAttribute("aria-current",r+1===ke)),ee("#rvList [aria-current=true]")?.scrollIntoView({block:"nearest"});let e=i[ke-1],n=t?.r[ke];An("#rvLine",ke?`\u0627\u0644\u0646\u0642\u0644\u0629 ${rn(ke)} \u0645\u0646 ${rn(i.length)}: ${Lm(e)}${n?.tag?". "+Ha[n.tag].t:""}`:"\u0628\u062F\u0627\u064A\u0629 \u0627\u0644\u0645\u0628\u0627\u0631\u0627\u0629"),An("#rvGo",xo?"\u0648\u0642\u0651\u0641":"\u0634\u063A\u0651\u0644"),ee("#rvBest")&&(ee("#rvBest").hidden=!n?.best),ee("#rvAn")&&(An("#rvAn",i0()),ee("#rvAn").disabled=!!Pi&&Pi.k===Bf()),pr("#rvSum",NM())}function cr(i,t=!0){ke=Math.max(0,Math.min(X.m.length,i));let e=ui(X.m.slice(0,ke),X.rule),n=X.m[ke-1];Me.place(ks(e),{animate:t}),Me.mark({last:n?[n.slice(0,2),n.slice(2,4)]:[]}),mo()}function fr(){clearInterval(xo),xo=null}function t0(){ke!==null&&(fr(),ke=null,Me.place(ks(oe)),fi())}function ce(i,t){Te==="review"&&i!=="review"&&(Te=null,t0());let e=ee("#sheet"),n=ee("#sheetIn"),s=i?AM[i]():"";if(t&&Te===i){let r=ee("#nm"),o=r?.value,a=document.activeElement===r&&r,l=a&&r.selectionStart;if(n._h===s)return;if(n._h=s,n.innerHTML=s,r&&ee("#nm")&&(ee("#nm").value=o,a)){ee("#nm").focus();try{ee("#nm").setSelectionRange(l,l)}catch{}}return vo()}Te=i,document.body.classList.toggle("home",hh.includes(i)),e.classList.toggle("open",!!i),e.dataset.k=i??"",i&&(n._h=s,n.innerHTML=s,n.scrollTop=0),ee("#hud").inert=hh.includes(i),vo()}var Nm="";function vo(){let i=innerWidth,t=innerHeight,e=i>t,n=document.body.classList.contains("home"),s=Te?ee("#sheet").offsetHeight:0,r;if(e){let a=ee("#hud").offsetWidth||300;r=n?{t:20,b:20,l:20,r:Math.min(i*.4,460)}:{t:16,b:16,l:16,r:(["end","invite","review"].includes(Te)?ee("#sheet").offsetWidth:a)+16}}else r={t:n?30:ee("#foe").offsetHeight+20,b:Math.max(ee("#dock").offsetHeight+16,[...hh,"invite","review"].includes(Te)?Math.min(s,t*.62)+10:0),l:2,r:2};let o=JSON.stringify(r);o!==Nm&&(Nm=o,Me.setInset(r)),document.documentElement.style.setProperty("--dock",(e?0:ee("#dock").offsetHeight)+"px"),document.documentElement.style.setProperty("--foe",ee("#foe").offsetHeight+"px")}addEventListener("resize",()=>setTimeout(vo,30));new ResizeObserver(()=>vo()).observe(ee("#dock"));new ResizeObserver(()=>vo()).observe(ee("#foe"));async function Af(i){try{await navigator.clipboard.writeText(i)}catch{let t=Object.assign(document.createElement("textarea"),{value:i});document.body.append(t),t.select(),document.execCommand("copy"),t.remove()}kn("\u0627\u0646\u062A\u0633\u062E \u0627\u0644\u0631\u0627\u0628\u0637")}async function Dm(i){if(navigator.share)try{await navigator.share({url:i})}catch(t){t.name!=="AbortError"&&Af(i)}else open("https://wa.me/?text="+encodeURIComponent(i),"_blank","noopener")}var e0=null,Um=()=>{e0=qn,qn="invite",ce("qr")},Bs={setup(){ce("setup")},home(){sh(),ce("home")},new(){sh(),Xe.set("opt",Tn),Zm("p",!0)},resume(){location.hash=Xe.get("last").room,location.reload()},mine(){history.replaceState(null,"",location.pathname),location.reload()},guide(){qn=Te,ce("guide")},invite(){qn="menu",ce("invite")},close(){let i=qn==="menu"&&Te==="invite"?null:qn;qn=Te==="qr"?e0:null,ce(i)},async install(){if(!uo)return sh(),qn=Te,ce("install");let i=uo;uo=null,i.prompt(),(await i.userChoice).outcome!=="accepted"&&(uo=i),Te==="home"&&ce("home")},shareP:()=>Dm(Sf()),copyP:()=>Af(Sf()),shareG:()=>Dm(bf()),copyG:()=>Af(bf()),qrP(){uh="P",Um()},qrG(){uh="G",Um()},tips(){qn=null,ce("tips")},tipsOk(){Xe.set("seen",1),ce(null),yi()},review(){qn=null,ke=X.m.length,ce("review"),$n()?(cr(0),Bs.rvGo()):cr(ke)},rvClose(){ce($n()&&mn()?"end":null)},rvPrev(){fr(),cr(ke-1)},rvNext(){fr(),cr(ke+1)},rvGo(){if(xo)return fr(),mo();ke>=X.m.length&&cr(0),xo=setInterval(()=>{if(ke>=X.m.length)return fr(),mo();cr(ke+1)},1500),mo()},askUndo(){if(!po())return;let i=an();if(on)return X=ff(X,i),ur=null,Te&&ce(null),Qn(!0);X={...X,ub:{...X.ub,[i]:Jn(X)}},Te&&ce(null),kn("\u0637\u0644\u0628\u0646\u0627 \u0627\u0644\u062A\u0631\u0627\u062C\u0639. \u0646\u0646\u062A\u0638\u0631 \u0627\u0644\u0645\u0648\u0627\u0641\u0642\u0629"),Qn(!0)},okAsk(){let i=Va();if(i){if(i.w==="draw")return Bs.offer();X=ff(X,i.f),Te==="end"&&ce(null),Qn(!0)}},noAsk(){let i=Va();i&&(xf.add(i.w+i.k),Rn.send("n",{c:i.f,key:i.k,w:i.w},"n"),Te==="end"&&ce("end",!0),yi())},startNow(){wf({},!0)},inMic:()=>nh(!0),inQuiet:()=>nh(!1),inGuest:()=>nh(!1),asGuest(){rs="v",nh(!1)},offer(){let i=an();X.d[i]!==Jn(X)&&(X={...X,d:{...X.d,[i]:Jn(X)}},ce(null),$n()||kn("\u0623\u0631\u0633\u0644\u0646\u0627 \u0639\u0631\u0636 \u0627\u0644\u062A\u0639\u0627\u062F\u0644"),Qn(!0))},quit(){if(!hr){hr=!0,ce("menu",!0),setTimeout(()=>{hr=!1,Te==="menu"&&ce("menu",!0)},4e3);return}hr=!1,X={...X,e:{r:"resign",by:an()}},ce(null),Qn(!0)},again(){X={...X,re:on?{a:1,b:1}:{...X.re,[Fs()]:1}},Qn(!0),Te==="end"&&ce(on?null:"end",!0)},cpu(){ce("cpu")},cpuGo(){Xe.set("opt",Tn),Fm(Tn.lvl??1,Tn.side??"w",Tn.crule??"std")},cpuBack(){let i=Xe.get("room:cpu");io(i?.S)&&Fm(Xe.get("cpu")?.lvl??1,null,null,i.S)},puzzle:()=>Bm(!0),pzNext:()=>Bm(!1),pzRe(){Gt&&n0(Gt.src)},pzHint(){if(!Gt||Gt.done||(ce(null),!Gt.go))return;let i=Gt.sol[Gt.i];Gt.tries++,Ve=i.slice(0,2),fi(),kn(`\u062D\u0631\u0651\u0643 ${ci[oe.get(Ve).type]} \u0625\u0644\u0649 ${i.slice(2,4)}`,5e3)},save(){qn=Te==="end"?"end":null,ce("save")},async saveImg(){try{let i=await o0();await zm(new File([i],`shatranj-${Cf()}.png`,{type:"image/png"}))}catch{kn("\u0645\u0627 \u0642\u062F\u0631\u0646\u0627 \u0646\u062C\u0647\u0651\u0632 \u0627\u0644\u0635\u0648\u0631\u0629")}},savePgn(){zm(new File([r0()],`shatranj-${Cf()}.pgn`,{type:"text/plain"}))},rvAn(){s0()},rvBest:DM};ee("#sheet").addEventListener("click",i=>{let t=i.target.closest("button");if(t){if(On.unlock(),He?.unlock(),t.dataset.promo){let e=Ga;Ga=null,ce(null),e&&Ii()&&gh(e.from+e.to+t.dataset.promo);return}if(t.dataset.set){let e=t.dataset.v,n=t.dataset.set;return Tn={...Tn,[n]:["rule","crule","side"].includes(n)?e:+e},ce(Te,!0)}if(t.dataset.rv)return fr(),cr(+t.dataset.rv);if(t.dataset.seat)return dr=t.dataset.seat,ce("join",!0);Bs[t.id]?.()}});ee("#sheet").addEventListener("keydown",i=>{i.key==="Enter"&&i.target.id==="nm"&&(i.preventDefault(),i.target.blur())});ee("#mic").onclick=()=>Ym(!He?.micOn);ee("#flip").onclick=()=>{Me.setTop(!Me.view.top),Xe.set("top",Me.view.top)};ee("#reset").onclick=()=>Me.resetView();ee("#crowd").onclick=()=>{qn="menu",ce("invite")};ee("#menu").onclick=()=>{qn=null,hr=!1,ce(Te==="menu"?null:$n()?"end":!X.on&&mn()?"invite":"menu")};ee("#undo").onclick=()=>Bs.askUndo();ee("#scope").onclick=()=>{Uf=!0,Wa().setScope(He.scope==="team"?"all":"team"),kn(He.scope==="team"?"\u0635\u0648\u062A\u0643 \u0627\u0644\u062D\u064A\u0646 \u064A\u0648\u0635\u0644 \u0644\u0634\u0631\u064A\u0643\u0643 \u0641\u0642\u0637":"\u0627\u0644\u062D\u064A\u0646 \u064A\u0633\u0645\u0639\u0643 \u0627\u0644\u0643\u0644\u060C \u0648\u0645\u0639\u0647\u0645 \u0627\u0644\u0636\u064A\u0648\u0641"),yi(),os(!0)};ee("#hear").onclick=()=>{He?.unlock(),yi()};ee("#yes").onclick=()=>Bs.okAsk();ee("#no").onclick=()=>Bs.noAsk();addEventListener("keydown",i=>{i.key==="Escape"&&["menu","guide","promo","install","qr","review","save","pzDone"].includes(Te)&&(Ga=null,Te==="review"?Bs.rvClose():Bs.close())});function Fm(i,t,e,n){on={lvl:i},Gt=null,en=lh,rs="p",pn=!0,Oe="me",_o=1,Pi=null,ur=null,Ve=null,X=n??La({mode:1,rule:e,clock:0,on:!0,sv:1,h:Oe,hw:t==="w",seats:{a1:{id:Oe,nm:go},b1:{id:lh,nm:"\u0627\u0644\u0643\u0645\u0628\u064A\u0648\u062A\u0631"},a2:null,b2:null}}),Xe.set("cpu",{lvl:i}),ah=!0,za=X.u,fo=null,ho="",co="",document.body.classList.add("in","solo"),document.body.classList.remove("pzm"),ce(null),Qn(!1),Me.resetView(),vm()}var Om=!1;function CM(){if(!on||!Os()||ke!==null||oe.turn!==Ls(X,"b"))return;let i=`${X.n}:${Jn(X)}`;if(ur===i)return;ur=i;let t=performance.now();yi(),(async()=>{let e=oe.moves(),n=e.find(r=>r.captured==="k"),s=n?n.from+n.to:null;if(!s&&e.length){let r=e.map(o=>o.from+o.to+(o.promotion??""));try{s=await _m(oe.c.fen(),on.lvl,r)}catch{s=r[Math.floor(Math.random()*r.length)],Om||(Om=!0,kn("\u0645\u0627 \u0627\u0634\u062A\u063A\u0644 \u0645\u062D\u0631\u0643 \u0627\u0644\u0643\u0645\u0628\u064A\u0648\u062A\u0631 \u0639\u0644\u0649 \u0647\u0630\u0627 \u0627\u0644\u062C\u0647\u0627\u0632\u060C \u064A\u0644\u0639\u0628 \u0646\u0642\u0644\u0627\u062A \u0639\u0634\u0648\u0627\u0626\u064A\u0629"))}}await new Promise(r=>setTimeout(r,Math.max(0,650-(performance.now()-t)))),!(ur!==i||`${X.n}:${Jn(X)}`!==i||!Os()||ke!==null)&&(ur=null,s&&gh(s))})()}var Rf=()=>Math.floor((Date.now()+3*36e5)/864e5),Cf=()=>new Date().toISOString().slice(0,10);async function PM(i){try{let t=await fetch("https://lichess.org/api/puzzle/"+(i?"daily":"next?difficulty=normal"),{headers:{Accept:"application/json"},signal:AbortSignal.timeout?.(7e3)});if(!t.ok)throw new Error(t.status);let e=await t.json(),n=new Is;n.loadPgn(e.game.pgn);let s=n.history({verbose:!0}).at(-1);n.undo();let r=e.puzzle.solution;if(!s||!Array.isArray(r)||!r.length)throw new Error("bad");return{id:e.puzzle.id,fen:n.fen(),last:s.from+s.to+(s.promotion??""),sol:r,r:e.puzzle.rating,mate:(e.puzzle.themes.find(o=>/^mateIn[1-3]$/.test(o))??"").replace("mateIn","m"),daily:i}}catch{let t=mf.length,e=i?Rf():(Xe.get("pzi")??Rf())+1;i||Xe.set("pzi",e);let[n,s,r,o,a]=mf[(e%t+t)%t];return{id:"l"+e,fen:n,last:s,sol:r.split(" "),r:o,mate:a,daily:i}}}var gf=!1;async function Bm(i){if(gf)return;gf=!0,(!Te||!hh.includes(Te))&&ce(null),kn("\u0646\u062C\u0647\u0651\u0632 \u0627\u0644\u0644\u063A\u0632\u2026",8e3);let t=await PM(i);gf=!1,ee("#toast").classList.remove("show"),n0(t)}function n0(i){on=null,ur=null,t0(),en="pz",pn=!0,Ve=null,Oe=null,Gt={...i,src:i,c:null,i:0,go:!1,done:!1,tries:0,last:null},oe=new no(!0,i.fen),Gt.c=oe.turn==="w"?"b":"w",document.body.classList.add("in","solo","pzm"),fo=Gt.c,Me.setSide(Gt.c,!0),Me.place(ks(oe),{animate:!1}),ce(null),Me.resetView(),fi();let t=i.id;setTimeout(()=>{Gt?.id!==t||Gt.i||(Pf(i.last),Gt.go=!0,fi())},1e3)}function Pf(i){oe.push(i),Gt.last=i,Me.place(ks(oe),{animate:!0})}function IM(i){let t=Gt.sol[Gt.i],e=new no(!0,oe.c.fen());e.push(i);let n=e.c.isCheckmate();if(Ve=null,i!==t&&!n)return Gt.tries++,On.check(),kn("\u0645\u0648 \u0647\u0630\u064A. \u062C\u0631\u0651\u0628 \u0646\u0642\u0644\u0629 \u062B\u0627\u0646\u064A\u0629"),Me.place(ks(oe)),fi();if(Pf(i),Gt.i++,n||Gt.i>=Gt.sol.length)return km();Gt.go=!1,fi();let s=Gt.id;setTimeout(()=>{if(!(Gt?.id!==s||Gt.done)){if(Pf(Gt.sol[Gt.i]),Gt.i++,Gt.go=!0,Gt.i>=Gt.sol.length)return km();fi()}},750)}function km(){Gt.done=!0,Gt.go=!1,fi(),Gt.daily&&Xe.set("pzDay",Rf()),setTimeout(()=>{Gt?.done&&(On.join(),ce("pzDone"))},900)}function LM(){let i=Gt.c==="w",t=Ve&&oe.get(Ve),e=Gt.done?"\u062D\u0644\u064A\u062A \u0627\u0644\u0644\u063A\u0632":Gt.go?t?ci[t.type]:`\u062F\u0648\u0631\u0643: ${i?"\u0627\u0644\u0623\u0628\u064A\u0636":"\u0627\u0644\u0623\u0633\u0648\u062F"} \u064A\u0644\u0639\u0628 \u0648\u064A\u0643\u0633\u0628`:Gt.i?"\u0631\u062F \u0627\u0644\u062E\u0635\u0645\u2026":"\u0634\u0641 \u0646\u0642\u0644\u0629 \u0627\u0644\u062E\u0635\u0645\u2026",n=Gt.done||!Gt.go?"":t?Of[t.type]:{m1:"\u0644\u0627\u0642\u0650 \u0643\u0634 \u0645\u0627\u062A \u0628\u0646\u0642\u0644\u0629 \u0648\u062D\u062F\u0629",m2:"\u0644\u0627\u0642\u0650 \u0643\u0634 \u0645\u0627\u062A \u0628\u0646\u0642\u0644\u062A\u064A\u0646",m3:"\u0644\u0627\u0642\u0650 \u0643\u0634 \u0645\u0627\u062A \u0628\u062B\u0644\u0627\u062B \u0646\u0642\u0644\u0627\u062A"}[Gt.mate]??"\u0644\u0627\u0642\u0650 \u0623\u0642\u0648\u0649 \u0646\u0642\u0644\u0629";An("#status",e),An("#hint",n),document.body.classList.toggle("mine",Ii()),ee("#foe img").src=Me.coins[(i?"b":"w")+"k"],pr("#foeWho",`<span class="chip">${Gt.daily?"\u0644\u063A\u0632 \u0627\u0644\u064A\u0648\u0645":"\u0644\u063A\u0632"}</span>`),pr("#meWho",""),An("#foeState","\u0627\u0644\u0635\u0639\u0648\u0628\u0629: "+(Gt.r<1200?"\u0633\u0647\u0644":Gt.r<1700?"\u0645\u062A\u0648\u0633\u0637":"\u0635\u0639\u0628")),ch("#foeCaps",i?"b":"w"),ch("#meCaps",Gt.c);for(let s of["#crowd","#mic","#scope","#ask","#undo","#hear","#meClock","#foeClock"])ee(s).hidden=!0;An("#voice","")}var Ha={b:{s:"\u061F\u061F",t:"\u062E\u0637\u0623 \u0641\u0627\u062F\u062D"},m:{s:"\u061F",t:"\u062E\u0637\u0623"},i:{s:"\u061F!",t:"\u0646\u0642\u0644\u0629 \u063A\u064A\u0631 \u062F\u0642\u064A\u0642\u0629"}},Bf=()=>`${X.n}:${X.u}:${X.m.join()}`,_h=()=>Pi&&Pi.k===Bf()?Pi:null,i0=()=>{let i=_h();return i?i.fail?"\u0645\u0627 \u0627\u0634\u062A\u063A\u0644 \u0627\u0644\u062A\u062D\u0644\u064A\u0644":i.done?"\u0627\u0646\u062A\u0647\u0649 \u0627\u0644\u062A\u062D\u0644\u064A\u0644":`\u0646\u062D\u0644\u0651\u0644\u2026 ${rn(i.at)} \u0645\u0646 ${rn(X.m.length)}`:"\u062D\u0644\u0651\u0644 \u0627\u0644\u0645\u0628\u0627\u0631\u0627\u0629"};function NM(){let i=_h();if(!i?.done)return i?"":"<span>\u0627\u0644\u0643\u0645\u0628\u064A\u0648\u062A\u0631 \u064A\u0631\u0627\u062C\u0639 \u0643\u0644 \u0646\u0642\u0644\u0629 \u0648\u064A\u0648\u0636\u062D \u0627\u0644\u0623\u062E\u0637\u0627\u0621 \u0648\u0627\u0644\u0646\u0642\u0644\u0629 \u0627\u0644\u0623\u062D\u0633\u0646.</span>";let t=an(),e=r=>{let o={b:0,m:0,i:0};return i.r.forEach((a,l)=>{a?.tag&&((l-1)%2?"b":"w")===r&&o[a.tag]++}),o},n=(r,o)=>`<span><b>${r}:</b> ${o.b+o.m+o.i?`${Ha.b.t} ${rn(o.b)}\u060C ${Ha.m.t} ${rn(o.m)}\u060C \u063A\u064A\u0631 \u062F\u0642\u064A\u0642\u0629 ${rn(o.i)}`:"\u0645\u0627 \u0641\u064A\u0647 \u0623\u062E\u0637\u0627\u0621 \u0648\u0627\u0636\u062D\u0629"}</span>`;return(t?[[tn()?"\u0641\u0631\u064A\u0642\u0643":"\u0623\u0646\u062A",t],[on?"\u0627\u0644\u0643\u0645\u0628\u064A\u0648\u062A\u0631":tn()?"\u0627\u0644\u0641\u0631\u064A\u0642 \u0627\u0644\u062B\u0627\u0646\u064A":"\u062E\u0635\u0645\u0643",t==="w"?"b":"w"]]:[["\u0627\u0644\u0623\u0628\u064A\u0636","w"],["\u0627\u0644\u0623\u0633\u0648\u062F","b"]]).map(([r,o])=>n(r,e(o))).join("")+(i.cut?"<span>\u0627\u0644\u062A\u062D\u0644\u064A\u0644 \u0648\u0642\u0641 \u0639\u0646\u062F \u0623\u0643\u0644 \u0627\u0644\u0645\u0644\u0643.</span>":"")}async function s0(){let i=Bf();if(Pi?.k===i)return;let t=X.m.slice(),e=X.rule,n=Pi={k:i,at:0,r:[],best:[],done:!1},s=[],r=()=>{Pi===n&&Te==="review"&&mo()};r();for(let o=0;o<=t.length;o++){if(Pi!==n)return;let a=ui(t.slice(0,o),e);if(!a||a.dead||a.canTakeKing()){n.cut=o<t.length;break}let l=0,c=null;if(a.c.isCheckmate())l=-1e3;else if(!(a.c.isStalemate()||a.c.isInsufficientMaterial()))try{let f=await xm(a.c.fen());l=f.v,c=f.best}catch{n.fail=!0;break}if(s[o]=a.turn==="w"?l:-l,n.best[o]=c,o){let f=(o-1)%2?-1:1,u=s[o-1]*f,h=s[o]*f,d=u-h,g=d>=300?"b":d>=150?"m":d>=70?"i":null;(u>600&&h>400||u<-600&&h<-600)&&(g=null),n.r[o]={tag:g,best:g&&n.best[o-1]&&n.best[o-1]!==t[o-1]?n.best[o-1]:null}}n.at=o,r()}n.done=!0,r()}function DM(){let i=_h()?.r[ke];if(!i?.best)return;fr();let t=ui(X.m.slice(0,ke-1),X.rule),e=t.get(i.best.slice(0,2)),n=t.get(i.best.slice(2,4));Me.place(ks(t)),Me.mark({last:[i.best.slice(0,2),i.best.slice(2,4)]}),An("#rvLine",`\u0627\u0644\u0623\u062D\u0633\u0646 \u0643\u0627\u0646: ${e?ci[e.type]:""} ${n?"\u064A\u0627\u0643\u0644 "+ci[n.type]:"\u0625\u0644\u0649 "+i.best.slice(2,4)}`),ee("#rvBest").hidden=!0}var UM=i=>{let t=X.seats[i];return t?t.id===lh?`\u0627\u0644\u0643\u0645\u0628\u064A\u0648\u062A\u0631 (${ro[on?.lvl??0].name})`:t.nm||"\u0644\u0627\u0639\u0628":"\u0644\u0627\u0639\u0628"},fh=i=>Bn().filter(t=>t[0]===jc(X,i)).map(UM).join(" \u0648 ");function FM(){let i=$n();return i?`${i.win?i.win==="w"?"\u0641\u0627\u0632 \u0627\u0644\u0623\u0628\u064A\u0636":"\u0641\u0627\u0632 \u0627\u0644\u0623\u0633\u0648\u062F":"\u062A\u0639\u0627\u062F\u0644"}\u060C ${Ff[i.why]}`:"\u0627\u0644\u0645\u0628\u0627\u0631\u0627\u0629 \u0645\u0627 \u062E\u0644\u0635\u062A"}function r0(){let i=new Is,t=[],e=!1;X.m.forEach((a,l)=>{if(!e)try{let c=i.move({from:a.slice(0,2),to:a.slice(2,4),promotion:a[4]});t.push((l%2?"":l/2+1+". ")+c.san)}catch{t.push("{\u0627\u0644\u0646\u0642\u0644\u0627\u062A \u0628\u0639\u062F \u0647\u0630\u064A \u0645\u0627 \u062A\u0646\u0643\u062A\u0628 \u0628\u0627\u0644\u0642\u0627\u0646\u0648\u0646 \u0627\u0644\u0631\u0633\u0645\u064A}"),e=!0}});let n=$n(),s=n?n.win?n.win==="w"?"1-0":"0-1":"1/2-1/2":"*",r=Cf().replaceAll("-",".");return[["Event","\u0634\u0637\u0631\u0646\u062C"],["Site",mh()],["Date",r],["Round",X.n],["White",fh("w")],["Black",fh("b")],["Result",s]].map(([a,l])=>`[${a} "${String(l).replace(/"/g,"'")}"]`).join(`
`)+`

${X.rule==="free"?"{\u0644\u0639\u0628 \u062D\u0631: \u0627\u0644\u0645\u0644\u0643 \u0645\u0645\u0643\u0646 \u064A\u0646\u0623\u0643\u0644} ":""}${t.join(" ")} ${s}
`}var OM=i=>new Promise((t,e)=>{let n=new Image;n.onload=()=>t(n),n.onerror=e,n.src=i});async function o0(){await document.fonts?.ready;let i=1080,t=1350,e=Object.assign(document.createElement("canvas"),{width:i,height:t}),n=e.getContext("2d");n.fillStyle="#efe4c8",n.fillRect(0,0,i,t),n.direction="rtl",n.textAlign="center",n.fillStyle="#12302b",n.font="600 74px Kufi, Plex, sans-serif",n.fillText("\u0634\u0637\u0631\u0646\u062C",i/2,112),n.font="600 40px Plex, sans-serif",n.fillText(FM(),i/2,182),n.font="400 31px Plex, sans-serif",n.fillStyle="#3d4a3f",n.fillText(`\u0627\u0644\u0623\u0628\u064A\u0636: ${fh("w")}   \xB7   \u0627\u0644\u0623\u0633\u0648\u062F: ${fh("b")}`,i/2,236);let s=900,r=s/8,o=(i-s)/2,a=290,l=an()==="b",c=h=>{let d=h.charCodeAt(0)-97,g=+h[1]-1;return[o+(l?7-d:d)*r,a+(l?g:7-g)*r]};n.fillStyle="#c9a04a",n.fillRect(o-14,a-14,s+28,s+28);for(let h=0;h<8;h++)for(let d=0;d<8;d++){let[g,v]=c("abcdefgh"[h]+(d+1));n.fillStyle=(h+d)%2?"#e9dcbe":"#3c6a5b",n.fillRect(g,v,r,r)}let f=X.m.at(-1);if(f)for(let h of[f.slice(0,2),f.slice(2,4)]){let[d,g]=c(h);n.fillStyle="rgba(224,169,58,.5)",n.fillRect(d,g,r,r)}let u={};for(let h of oe.board())for(let d of h)if(d){let g=d.color+d.type;u[g]??(u[g]=await OM(Me.coins[g]));let[v,m]=c(d.square);n.drawImage(u[g],v+r*.06,m+r*.06,r*.88,r*.88)}return n.fillStyle="#3d4a3f",n.font="400 28px Plex, sans-serif",n.fillText(`${rn(X.m.length)} \u0646\u0642\u0644\u0629   \xB7   ${mh().replace(/^https?:\/\//,"")}`,i/2,t-64),await new Promise(h=>e.toBlob(h,"image/png"))}async function zm(i){if(navigator.canShare?.({files:[i]}))try{await navigator.share({files:[i],title:"\u0634\u0637\u0631\u0646\u062C"});return}catch(e){if(e.name==="AbortError")return}let t=Object.assign(document.createElement("a"),{href:URL.createObjectURL(i),download:i.name});document.body.append(t),t.click(),t.remove(),setTimeout(()=>URL.revokeObjectURL(t.href),5e3),kn("\u0627\u0646\u062D\u0641\u0638 \u0627\u0644\u0645\u0644\u0641 \u0641\u064A \u0627\u0644\u062A\u0646\u0632\u064A\u0644\u0627\u062A")}var a0=()=>{let i=location.hash.match(/^#(g-)?([2-9a-hjkmnp-z]{8,16})$/);return i&&{room:i[2],k:i[1]?"v":"p"}},_f=a0();Me.view.top=!!Xe.get("top");Me.setSide("w",!0);Me.place(ks(oe),{animate:!1});ho="1:0:";_f?(en=_f.room,fo="w",Zm(_f.k)):(Me.scenicView(),ce("home"));Me.start();document.body.classList.add("ready");uM();document.fonts?.ready.then(vo);window.__game={get solo(){return on},get pz(){return Gt},get an(){return Pi},pgnText:r0,boardImage:o0,analyze:s0,boss:Gm,request:Va,canUndo:po,timeLeft:yf,get rv(){return ke},get T(){return Ci},get S(){return X},get G(){return oe},stage:Me,peers:jn,get links(){return _o},commit:gh,mySeat:mn,myColor:an,canMove:Ii,guests:Lf,get me(){return Oe}};})();
