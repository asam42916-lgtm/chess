(()=>{var Dm=Object.defineProperty;var Nm=(i,t,e)=>t in i?Dm(i,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):i[t]=e;var qe=(i,t,e)=>Nm(i,typeof t!="symbol"?t+"":t,e);var jf=0,zh=1,td=2;var Yo=1,ed=2,Lr=3,vs=0,Mn=1,kn=2,$s=0,Dr=1,Hh=2,Gh=3,Vh=4,nd=5;var Ys=100,id=101,sd=102,rd=103,od=104,ad=200,ld=201,cd=202,hd=203,Wh=204,Xh=205,ud=206,fd=207,dd=208,pd=209,md=210,gd=211,_d=212,xd=213,vd=214,tl=0,el=1,nl=2,cs=3,il=4,sl=5,Mr=6,rl=7,Nl=0,yd=1,Md=2,Ci=0,qh=1,$h=2,Yh=3,Kh=4,Zh=5,Jh=6,Ko=7;var Qh=300,Ks=301,Nr=302,Ul=303,Fl=304,Sr=1e3,wi=1001,ol=1002,pn=1003,Sd=1004;var Zo=1005;var Un=1006,Ol=1007;var Yi=1008;var zn=1009,jh=1010,tu=1011,Ur=1012,Bl=1013,_i=1014,li=1015,xi=1016,kl=1017,zl=1018,Zs=1020,eu=35902,nu=35899,iu=1021,su=1022,vi=1023,Wi=1026,Ki=1027,Hl=1028,Gl=1029,ys=1030,Vl=1031;var Wl=1033,Jo=33776,Qo=33777,jo=33778,ta=33779,Xl=35840,ql=35841,$l=35842,Yl=35843,Kl=36196,Zl=37492,Jl=37496,Ql=37488,jl=37489,ea=37490,tc=37491,ec=37808,nc=37809,ic=37810,sc=37811,rc=37812,oc=37813,ac=37814,lc=37815,cc=37816,hc=37817,uc=37818,fc=37819,dc=37820,pc=37821,mc=36492,gc=36494,_c=36495,xc=36283,vc=36284,na=36285,yc=36286;var mo=2300,al=2301,Qa=2302,Ah=2303,Rh=2400,Ch=2401,Ph=2402;var bd=3200;var ia=0,wd=1,Zi="",Nn="srgb",go="srgb-linear",_o="linear",Be="srgb";var ja=7680;var Ed=519,Td=512,Ad=513,Rd=514,ru=515,Cd=516,Pd=517,ou=518,au=519,Id=35044;var lu="300 es",si=2e3,br=2001;function Um(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Fm(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function xo(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Ld(){let i=xo("canvas");return i.style.display="block",i}var yf={},wr=null;function cu(...i){let t="THREE."+i.shift();wr?wr("log",t,...i):console.log(t,...i)}function Dd(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function ee(...i){i=Dd(i);let t="THREE."+i.shift();if(wr)wr("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function ne(...i){i=Dd(i);let t="THREE."+i.shift();if(wr)wr("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function uo(...i){let t=i.join(" ");t in yf||(yf[t]=!0,ee(...i))}function Nd(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Ud={[tl]:tl,[nl]:Mr,[il]:il,[cs]:sl,[el]:el,[Mr]:nl,[rl]:rl,[sl]:cs},Ti=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},An=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var nh=Math.PI/180,ll=180/Math.PI;function Fr(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(An[i&255]+An[i>>8&255]+An[i>>16&255]+An[i>>24&255]+"-"+An[t&255]+An[t>>8&255]+"-"+An[t>>16&15|64]+An[t>>24&255]+"-"+An[e&63|128]+An[e>>8&255]+"-"+An[e>>16&255]+An[e>>24&255]+An[n&255]+An[n>>8&255]+An[n>>16&255]+An[n>>24&255]).toLowerCase()}function we(i,t,e){return Math.max(t,Math.min(e,i))}function Om(i,t){return(i%t+t)%t}function ih(i,t,e){return(1-e)*i+e*t}function Fd(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function hu(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Bm(i,t){if(t.constructor===Float32Array)return i;let e=hu(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function km(i,t){if(t.constructor===Float32Array)return i;let e=hu(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var gu=class gu{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=we(this.x,t.x,e.x),this.y=we(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=we(this.x,t,e),this.y=we(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(we(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(we(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};gu.prototype.isVector2=!0;var yt=gu,sn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],u=n[s+2],f=n[s+3],h=r[o+0],d=r[o+1],_=r[o+2],y=r[o+3];if(f!==y||l!==h||c!==d||u!==_){let m=l*h+c*d+u*_+f*y;m<0&&(h=-h,d=-d,_=-_,y=-y,m=-m);let g=1-a;if(m<.9995){let x=Math.acos(m),E=Math.sin(x);g=Math.sin(g*x)/E,a=Math.sin(a*x)/E,l=l*g+h*a,c=c*g+d*a,u=u*g+_*a,f=f*g+y*a}else{l=l*g+h*a,c=c*g+d*a,u=u*g+_*a,f=f*g+y*a;let x=1/Math.sqrt(l*l+c*c+u*u+f*f);l*=x,c*=x,u*=x,f*=x}}t[e]=l,t[e+1]=c,t[e+2]=u,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],u=n[s+3],f=r[o],h=r[o+1],d=r[o+2],_=r[o+3];return t[e]=a*_+u*f+l*d-c*h,t[e+1]=l*_+u*h+c*f-a*d,t[e+2]=c*_+u*d+a*h-l*f,t[e+3]=u*_-a*f-l*h-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),u=a(s/2),f=a(r/2),h=l(n/2),d=l(s/2),_=l(r/2);switch(o){case"XYZ":this._x=h*u*f+c*d*_,this._y=c*d*f-h*u*_,this._z=c*u*_+h*d*f,this._w=c*u*f-h*d*_;break;case"YXZ":this._x=h*u*f+c*d*_,this._y=c*d*f-h*u*_,this._z=c*u*_-h*d*f,this._w=c*u*f+h*d*_;break;case"ZXY":this._x=h*u*f-c*d*_,this._y=c*d*f+h*u*_,this._z=c*u*_+h*d*f,this._w=c*u*f-h*d*_;break;case"ZYX":this._x=h*u*f-c*d*_,this._y=c*d*f+h*u*_,this._z=c*u*_-h*d*f,this._w=c*u*f+h*d*_;break;case"YZX":this._x=h*u*f+c*d*_,this._y=c*d*f+h*u*_,this._z=c*u*_-h*d*f,this._w=c*u*f-h*d*_;break;case"XZY":this._x=h*u*f-c*d*_,this._y=c*d*f-h*u*_,this._z=c*u*_+h*d*f,this._w=c*u*f+h*d*_;break;default:ee("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],u=e[6],f=e[10],h=n+a+f;if(h>0){let d=.5/Math.sqrt(h+1);this._w=.25/d,this._x=(u-l)*d,this._y=(r-c)*d,this._z=(o-s)*d}else if(n>a&&n>f){let d=2*Math.sqrt(1+n-a-f);this._w=(u-l)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+c)/d}else if(a>f){let d=2*Math.sqrt(1+a-n-f);this._w=(r-c)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(l+u)/d}else{let d=2*Math.sqrt(1+f-n-a);this._w=(o-s)/d,this._x=(r+c)/d,this._y=(l+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(we(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,u=e._w;return this._x=n*u+o*a+s*c-r*l,this._y=s*u+o*l+r*a-n*c,this._z=r*u+o*c+n*l-s*a,this._w=o*u-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l=1-e;if(a<.9995){let c=Math.acos(a),u=Math.sin(c);l=Math.sin(l*c)/u,e=Math.sin(e*c)/u,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},_u=class _u{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Mf.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Mf.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),u=2*(a*e-r*s),f=2*(r*n-o*e);return this.x=e+l*c+o*f-a*u,this.y=n+l*u+a*c-r*f,this.z=s+l*f+r*u-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=we(this.x,t.x,e.x),this.y=we(this.y,t.y,e.y),this.z=we(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=we(this.x,t,e),this.y=we(this.y,t,e),this.z=we(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(we(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return sh.copy(this).projectOnVector(t),this.sub(sh)}reflect(t){return this.sub(sh.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(we(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};_u.prototype.isVector3=!0;var V=_u,sh=new V,Mf=new sn,xu=class xu{constructor(t,e,n,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){let u=this.elements;return u[0]=t,u[1]=s,u[2]=a,u[3]=e,u[4]=r,u[5]=l,u[6]=n,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],u=n[4],f=n[7],h=n[2],d=n[5],_=n[8],y=s[0],m=s[3],g=s[6],x=s[1],E=s[4],S=s[7],P=s[2],R=s[5],p=s[8];return r[0]=o*y+a*x+l*P,r[3]=o*m+a*E+l*R,r[6]=o*g+a*S+l*p,r[1]=c*y+u*x+f*P,r[4]=c*m+u*E+f*R,r[7]=c*g+u*S+f*p,r[2]=h*y+d*x+_*P,r[5]=h*m+d*E+_*R,r[8]=h*g+d*S+_*p,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8];return e*o*u-e*a*c-n*r*u+n*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8],f=u*o-a*c,h=a*l-u*r,d=c*r-o*l,_=e*f+n*h+s*d;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/_;return t[0]=f*y,t[1]=(s*c-u*n)*y,t[2]=(a*n-s*o)*y,t[3]=h*y,t[4]=(u*e-s*l)*y,t[5]=(s*r-a*e)*y,t[6]=d*y,t[7]=(n*l-c*e)*y,t[8]=(o*e-n*r)*y,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return uo("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(rh.makeScale(t,e)),this}rotate(t){return uo("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(rh.makeRotation(-t)),this}translate(t,e){return uo("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(rh.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};xu.prototype.isMatrix3=!0;var oe=xu,rh=new oe,Sf=new oe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),bf=new oe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function zm(){let i={enabled:!0,workingColorSpace:go,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Be&&(s.r=Vi(s.r),s.g=Vi(s.g),s.b=Vi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Be&&(s.r=yr(s.r),s.g=yr(s.g),s.b=yr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Zi?_o:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[go]:{primaries:t,whitePoint:n,transfer:_o,toXYZ:Sf,fromXYZ:bf,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Nn},outputColorSpaceConfig:{drawingBufferColorSpace:Nn}},[Nn]:{primaries:t,whitePoint:n,transfer:Be,toXYZ:Sf,fromXYZ:bf,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Nn}}}),i}var Ae=zm();function Vi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function yr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var or,cl=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{or===void 0&&(or=xo("canvas")),or.width=t.width,or.height=t.height;let s=or.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=or}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=xo("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Vi(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Vi(e[n]/255)*255):e[n]=Vi(e[n]);return{data:e,width:t.width,height:t.height}}else return ee("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Hm=0,Er=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Hm++}),this.uuid=Fr(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(oh(s[o].image)):r.push(oh(s[o]))}else r=oh(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function oh(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?cl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(ee("Texture: Unable to serialize Texture."),{})}var Gm=0,ah=new V,Fn=class i extends Ti{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=wi,s=wi,r=Un,o=Yi,a=vi,l=zn,c=i.DEFAULT_ANISOTROPY,u=Zi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Gm++}),this.uuid=Fr(),this.name="",this.source=new Er(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new yt(0,0),this.repeat=new yt(1,1),this.center=new yt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new oe,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(ah).x}get height(){return this.source.getSize(ah).y}get depth(){return this.source.getSize(ah).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){ee(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){ee(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Qh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Sr:t.x=t.x-Math.floor(t.x);break;case wi:t.x=t.x<0?0:1;break;case ol:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Sr:t.y=t.y-Math.floor(t.y);break;case wi:t.y=t.y<0?0:1;break;case ol:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Fn.DEFAULT_IMAGE=null;Fn.DEFAULT_MAPPING=Qh;Fn.DEFAULT_ANISOTROPY=1;var vu=class vu{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],u=l[4],f=l[8],h=l[1],d=l[5],_=l[9],y=l[2],m=l[6],g=l[10];if(Math.abs(u-h)<.01&&Math.abs(f-y)<.01&&Math.abs(_-m)<.01){if(Math.abs(u+h)<.1&&Math.abs(f+y)<.1&&Math.abs(_+m)<.1&&Math.abs(c+d+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let E=(c+1)/2,S=(d+1)/2,P=(g+1)/2,R=(u+h)/4,p=(f+y)/4,v=(_+m)/4;return E>S&&E>P?E<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(E),s=R/n,r=p/n):S>P?S<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(S),n=R/s,r=v/s):P<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(P),n=p/r,s=v/r),this.set(n,s,r,e),this}let x=Math.sqrt((m-_)*(m-_)+(f-y)*(f-y)+(h-u)*(h-u));return Math.abs(x)<.001&&(x=1),this.x=(m-_)/x,this.y=(f-y)/x,this.z=(h-u)/x,this.w=Math.acos((c+d+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=we(this.x,t.x,e.x),this.y=we(this.y,t.y,e.y),this.z=we(this.z,t.z,e.z),this.w=we(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=we(this.x,t,e),this.y=we(this.y,t,e),this.z=we(this.z,t,e),this.w=we(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(we(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};vu.prototype.isVector4=!0;var $e=vu,hl=class extends Ti{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Un,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new $e(0,0,t,e),this.scissorTest=!1,this.viewport=new $e(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Fn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Un,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Er(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Kn=class extends hl{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},vo=class extends Fn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=pn,this.minFilter=pn,this.wrapR=wi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var ul=class extends Fn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=pn,this.minFilter=pn,this.wrapR=wi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Dl=class Dl{constructor(t,e,n,s,r,o,a,l,c,u,f,h,d,_,y,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,u,f,h,d,_,y,m)}set(t,e,n,s,r,o,a,l,c,u,f,h,d,_,y,m){let g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=s,g[1]=r,g[5]=o,g[9]=a,g[13]=l,g[2]=c,g[6]=u,g[10]=f,g[14]=h,g[3]=d,g[7]=_,g[11]=y,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Dl().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/ar.setFromMatrixColumn(t,0).length(),r=1/ar.setFromMatrixColumn(t,1).length(),o=1/ar.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let h=o*u,d=o*f,_=a*u,y=a*f;e[0]=l*u,e[4]=-l*f,e[8]=c,e[1]=d+_*c,e[5]=h-y*c,e[9]=-a*l,e[2]=y-h*c,e[6]=_+d*c,e[10]=o*l}else if(t.order==="YXZ"){let h=l*u,d=l*f,_=c*u,y=c*f;e[0]=h+y*a,e[4]=_*a-d,e[8]=o*c,e[1]=o*f,e[5]=o*u,e[9]=-a,e[2]=d*a-_,e[6]=y+h*a,e[10]=o*l}else if(t.order==="ZXY"){let h=l*u,d=l*f,_=c*u,y=c*f;e[0]=h-y*a,e[4]=-o*f,e[8]=_+d*a,e[1]=d+_*a,e[5]=o*u,e[9]=y-h*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let h=o*u,d=o*f,_=a*u,y=a*f;e[0]=l*u,e[4]=_*c-d,e[8]=h*c+y,e[1]=l*f,e[5]=y*c+h,e[9]=d*c-_,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let h=o*l,d=o*c,_=a*l,y=a*c;e[0]=l*u,e[4]=y-h*f,e[8]=_*f+d,e[1]=f,e[5]=o*u,e[9]=-a*u,e[2]=-c*u,e[6]=d*f+_,e[10]=h-y*f}else if(t.order==="XZY"){let h=o*l,d=o*c,_=a*l,y=a*c;e[0]=l*u,e[4]=-f,e[8]=c*u,e[1]=h*f+y,e[5]=o*u,e[9]=d*f-_,e[2]=_*f-d,e[6]=a*u,e[10]=y*f+h}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Vm,t,Wm)}lookAt(t,e,n){let s=this.elements;return qn.subVectors(t,e),qn.lengthSq()===0&&(qn.z=1),qn.normalize(),is.crossVectors(n,qn),is.lengthSq()===0&&(Math.abs(n.z)===1?qn.x+=1e-4:qn.z+=1e-4,qn.normalize(),is.crossVectors(n,qn)),is.normalize(),Ca.crossVectors(qn,is),s[0]=is.x,s[4]=Ca.x,s[8]=qn.x,s[1]=is.y,s[5]=Ca.y,s[9]=qn.y,s[2]=is.z,s[6]=Ca.z,s[10]=qn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],u=n[1],f=n[5],h=n[9],d=n[13],_=n[2],y=n[6],m=n[10],g=n[14],x=n[3],E=n[7],S=n[11],P=n[15],R=s[0],p=s[4],v=s[8],T=s[12],w=s[1],C=s[5],F=s[9],X=s[13],I=s[2],B=s[6],z=s[10],N=s[14],J=s[3],K=s[7],nt=s[11],ut=s[15];return r[0]=o*R+a*w+l*I+c*J,r[4]=o*p+a*C+l*B+c*K,r[8]=o*v+a*F+l*z+c*nt,r[12]=o*T+a*X+l*N+c*ut,r[1]=u*R+f*w+h*I+d*J,r[5]=u*p+f*C+h*B+d*K,r[9]=u*v+f*F+h*z+d*nt,r[13]=u*T+f*X+h*N+d*ut,r[2]=_*R+y*w+m*I+g*J,r[6]=_*p+y*C+m*B+g*K,r[10]=_*v+y*F+m*z+g*nt,r[14]=_*T+y*X+m*N+g*ut,r[3]=x*R+E*w+S*I+P*J,r[7]=x*p+E*C+S*B+P*K,r[11]=x*v+E*F+S*z+P*nt,r[15]=x*T+E*X+S*N+P*ut,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],u=t[2],f=t[6],h=t[10],d=t[14],_=t[3],y=t[7],m=t[11],g=t[15],x=l*d-c*h,E=a*d-c*f,S=a*h-l*f,P=o*d-c*u,R=o*h-l*u,p=o*f-a*u;return e*(y*x-m*E+g*S)-n*(_*x-m*P+g*R)+s*(_*E-y*P+g*p)-r*(_*S-y*R+m*p)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],o=t[5],a=t[9],l=t[2],c=t[6],u=t[10];return e*(o*u-a*c)-n*(r*u-a*l)+s*(r*c-o*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8],f=t[9],h=t[10],d=t[11],_=t[12],y=t[13],m=t[14],g=t[15],x=e*a-n*o,E=e*l-s*o,S=e*c-r*o,P=n*l-s*a,R=n*c-r*a,p=s*c-r*l,v=u*y-f*_,T=u*m-h*_,w=u*g-d*_,C=f*m-h*y,F=f*g-d*y,X=h*g-d*m,I=x*X-E*F+S*C+P*w-R*T+p*v;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let B=1/I;return t[0]=(a*X-l*F+c*C)*B,t[1]=(s*F-n*X-r*C)*B,t[2]=(y*p-m*R+g*P)*B,t[3]=(h*R-f*p-d*P)*B,t[4]=(l*w-o*X-c*T)*B,t[5]=(e*X-s*w+r*T)*B,t[6]=(m*S-_*p-g*E)*B,t[7]=(u*p-h*S+d*E)*B,t[8]=(o*F-a*w+c*v)*B,t[9]=(n*w-e*F-r*v)*B,t[10]=(_*R-y*S+g*x)*B,t[11]=(f*S-u*R-d*x)*B,t[12]=(a*T-o*C-l*v)*B,t[13]=(e*C-n*T+s*v)*B,t[14]=(y*E-_*P-m*x)*B,t[15]=(u*P-f*E+h*x)*B,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,u=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,u*a+n,u*l-s*o,0,c*l-s*a,u*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,u=o+o,f=a+a,h=r*c,d=r*u,_=r*f,y=o*u,m=o*f,g=a*f,x=l*c,E=l*u,S=l*f,P=n.x,R=n.y,p=n.z;return s[0]=(1-(y+g))*P,s[1]=(d+S)*P,s[2]=(_-E)*P,s[3]=0,s[4]=(d-S)*R,s[5]=(1-(h+g))*R,s[6]=(m+x)*R,s[7]=0,s[8]=(_+E)*p,s[9]=(m-x)*p,s[10]=(1-(h+y))*p,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let o=ar.set(s[0],s[1],s[2]).length(),a=ar.set(s[4],s[5],s[6]).length(),l=ar.set(s[8],s[9],s[10]).length();r<0&&(o=-o),di.copy(this);let c=1/o,u=1/a,f=1/l;return di.elements[0]*=c,di.elements[1]*=c,di.elements[2]*=c,di.elements[4]*=u,di.elements[5]*=u,di.elements[6]*=u,di.elements[8]*=f,di.elements[9]*=f,di.elements[10]*=f,e.setFromRotationMatrix(di),n.x=o,n.y=a,n.z=l,this}makePerspective(t,e,n,s,r,o,a=si,l=!1){let c=this.elements,u=2*r/(e-t),f=2*r/(n-s),h=(e+t)/(e-t),d=(n+s)/(n-s),_,y;if(l)_=r/(o-r),y=o*r/(o-r);else if(a===si)_=-(o+r)/(o-r),y=-2*o*r/(o-r);else if(a===br)_=-o/(o-r),y=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=f,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=_,c[14]=y,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=si,l=!1){let c=this.elements,u=2/(e-t),f=2/(n-s),h=-(e+t)/(e-t),d=-(n+s)/(n-s),_,y;if(l)_=1/(o-r),y=o/(o-r);else if(a===si)_=-2/(o-r),y=-(o+r)/(o-r);else if(a===br)_=-1/(o-r),y=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=f,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=_,c[14]=y,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};Dl.prototype.isMatrix4=!0;var De=Dl,ar=new V,di=new De,Vm=new V(0,0,0),Wm=new V(1,1,1),is=new V,Ca=new V,qn=new V,wf=new De,Ef=new sn,Zn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],u=s[9],f=s[2],h=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(we(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-we(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(we(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-we(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(h,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(we(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-we(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,d),this._y=0);break;default:ee("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return wf.makeRotationFromQuaternion(t),this.setFromRotationMatrix(wf,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Ef.setFromEuler(this),this.setFromQuaternion(Ef,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Zn.DEFAULT_ORDER="XYZ";var Tr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Xm=0,Tf=new V,lr=new sn,Bi=new De,Pa=new V,so=new V,qm=new V,$m=new sn,Af=new V(1,0,0),Rf=new V(0,1,0),Cf=new V(0,0,1),Pf={type:"added"},Ym={type:"removed"},cr={type:"childadded",child:null},lh={type:"childremoved",child:null},rn=class i extends Ti{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Xm++}),this.uuid=Fr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new V,e=new Zn,n=new sn,s=new V(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new De},normalMatrix:{value:new oe}}),this.matrix=new De,this.matrixWorld=new De,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Tr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return lr.setFromAxisAngle(t,e),this.quaternion.multiply(lr),this}rotateOnWorldAxis(t,e){return lr.setFromAxisAngle(t,e),this.quaternion.premultiply(lr),this}rotateX(t){return this.rotateOnAxis(Af,t)}rotateY(t){return this.rotateOnAxis(Rf,t)}rotateZ(t){return this.rotateOnAxis(Cf,t)}translateOnAxis(t,e){return Tf.copy(t).applyQuaternion(this.quaternion),this.position.add(Tf.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Af,t)}translateY(t){return this.translateOnAxis(Rf,t)}translateZ(t){return this.translateOnAxis(Cf,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Bi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Pa.copy(t):Pa.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),so.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Bi.lookAt(so,Pa,this.up):Bi.lookAt(Pa,so,this.up),this.quaternion.setFromRotationMatrix(Bi),s&&(Bi.extractRotation(s.matrixWorld),lr.setFromRotationMatrix(Bi),this.quaternion.premultiply(lr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(ne("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Pf),cr.child=t,this.dispatchEvent(cr),cr.child=null):ne("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Ym),lh.child=t,this.dispatchEvent(lh),lh.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Bi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Bi.multiply(t.parent.matrixWorld)),t.applyMatrix4(Bi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Pf),cr.child=t,this.dispatchEvent(cr),cr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(so,t,qm),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(so,$m,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let f=l[c];r(t.shapes,f)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),u=o(t.images),f=o(t.shapes),h=o(t.skeletons),d=o(t.animations),_=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),f.length>0&&(n.shapes=f),h.length>0&&(n.skeletons=h),d.length>0&&(n.animations=d),_.length>0&&(n.nodes=_)}return n.object=s,n;function o(a){let l=[];for(let c in a){let u=a[c];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};rn.DEFAULT_UP=new V(0,1,0);rn.DEFAULT_MATRIX_AUTO_UPDATE=!0;rn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var gi=class extends rn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Km={type:"move"},Ar=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new gi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new gi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new V,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new V),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new gi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new V,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new V,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let y of t.hand.values()){let m=e.getJointPose(y,n),g=this._getHandJoint(c,y);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let u=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],h=u.position.distanceTo(f.position),d=.02,_=.005;c.inputState.pinching&&h>d+_?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&h<=d-_&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Km)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new gi;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Od={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ss={h:0,s:0,l:0},Ia={h:0,s:0,l:0};function ch(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var me=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Nn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Ae.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=Ae.workingColorSpace){return this.r=t,this.g=e,this.b=n,Ae.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=Ae.workingColorSpace){if(t=Om(t,1),e=we(e,0,1),n=we(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=ch(o,r,t+1/3),this.g=ch(o,r,t),this.b=ch(o,r,t-1/3)}return Ae.colorSpaceToWorking(this,s),this}setStyle(t,e=Nn){function n(r){r!==void 0&&parseFloat(r)<1&&ee("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:ee("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);ee("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Nn){let n=Od[t.toLowerCase()];return n!==void 0?this.setHex(n,e):ee("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Vi(t.r),this.g=Vi(t.g),this.b=Vi(t.b),this}copyLinearToSRGB(t){return this.r=yr(t.r),this.g=yr(t.g),this.b=yr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Nn){return Ae.workingToColorSpace(Rn.copy(this),t),Math.round(we(Rn.r*255,0,255))*65536+Math.round(we(Rn.g*255,0,255))*256+Math.round(we(Rn.b*255,0,255))}getHexString(t=Nn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Ae.workingColorSpace){Ae.workingToColorSpace(Rn.copy(this),e);let n=Rn.r,s=Rn.g,r=Rn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,u=(a+o)/2;if(a===o)l=0,c=0;else{let f=o-a;switch(c=u<=.5?f/(o+a):f/(2-o-a),o){case n:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-n)/f+2;break;case r:l=(n-s)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=u,t}getRGB(t,e=Ae.workingColorSpace){return Ae.workingToColorSpace(Rn.copy(this),e),t.r=Rn.r,t.g=Rn.g,t.b=Rn.b,t}getStyle(t=Nn){Ae.workingToColorSpace(Rn.copy(this),t);let e=Rn.r,n=Rn.g,s=Rn.b;return t!==Nn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(ss),this.setHSL(ss.h+t,ss.s+e,ss.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(ss),t.getHSL(Ia);let n=ih(ss.h,Ia.h,e),s=ih(ss.s,Ia.s,e),r=ih(ss.l,Ia.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Rn=new me;me.NAMES=Od;var yo=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new me(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Xi=class extends rn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Zn,this.environmentIntensity=1,this.environmentRotation=new Zn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},pi=new V,ki=new V,hh=new V,zi=new V,hr=new V,ur=new V,If=new V,uh=new V,fh=new V,dh=new V,ph=new $e,mh=new $e,gh=new $e,ls=class i{constructor(t=new V,e=new V,n=new V){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),pi.subVectors(t,e),s.cross(pi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){pi.subVectors(s,e),ki.subVectors(n,e),hh.subVectors(t,e);let o=pi.dot(pi),a=pi.dot(ki),l=pi.dot(hh),c=ki.dot(ki),u=ki.dot(hh),f=o*c-a*a;if(f===0)return r.set(0,0,0),null;let h=1/f,d=(c*l-a*u)*h,_=(o*u-a*l)*h;return r.set(1-d-_,_,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,zi)===null?!1:zi.x>=0&&zi.y>=0&&zi.x+zi.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,zi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,zi.x),l.addScaledVector(o,zi.y),l.addScaledVector(a,zi.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return ph.setScalar(0),mh.setScalar(0),gh.setScalar(0),ph.fromBufferAttribute(t,e),mh.fromBufferAttribute(t,n),gh.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(ph,r.x),o.addScaledVector(mh,r.y),o.addScaledVector(gh,r.z),o}static isFrontFacing(t,e,n,s){return pi.subVectors(n,e),ki.subVectors(t,e),pi.cross(ki).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return pi.subVectors(this.c,this.b),ki.subVectors(this.a,this.b),pi.cross(ki).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;hr.subVectors(s,n),ur.subVectors(r,n),uh.subVectors(t,n);let l=hr.dot(uh),c=ur.dot(uh);if(l<=0&&c<=0)return e.copy(n);fh.subVectors(t,s);let u=hr.dot(fh),f=ur.dot(fh);if(u>=0&&f<=u)return e.copy(s);let h=l*f-u*c;if(h<=0&&l>=0&&u<=0&&l-u>0)return o=l/(l-u),e.copy(n).addScaledVector(hr,o);dh.subVectors(t,r);let d=hr.dot(dh),_=ur.dot(dh);if(_>=0&&d<=_)return e.copy(r);let y=d*c-l*_;if(y<=0&&c>=0&&_<=0)return a=c/(c-_),e.copy(n).addScaledVector(ur,a);let m=u*_-d*f;if(m<=0&&f-u>=0&&d-_>=0)return If.subVectors(r,s),a=(f-u)/(f-u+(d-_)),e.copy(s).addScaledVector(If,a);let g=1/(m+y+h);return o=y*g,a=h*g,e.copy(n).addScaledVector(hr,o).addScaledVector(ur,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},ri=class{constructor(t=new V(1/0,1/0,1/0),e=new V(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(mi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(mi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=mi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,mi):mi.fromBufferAttribute(r,o),mi.applyMatrix4(t.matrixWorld),this.expandByPoint(mi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),La.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),La.copy(n.boundingBox)),La.applyMatrix4(t.matrixWorld),this.union(La)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,mi),mi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(ro),Da.subVectors(this.max,ro),fr.subVectors(t.a,ro),dr.subVectors(t.b,ro),pr.subVectors(t.c,ro),rs.subVectors(dr,fr),os.subVectors(pr,dr),Fs.subVectors(fr,pr);let e=[0,-rs.z,rs.y,0,-os.z,os.y,0,-Fs.z,Fs.y,rs.z,0,-rs.x,os.z,0,-os.x,Fs.z,0,-Fs.x,-rs.y,rs.x,0,-os.y,os.x,0,-Fs.y,Fs.x,0];return!_h(e,fr,dr,pr,Da)||(e=[1,0,0,0,1,0,0,0,1],!_h(e,fr,dr,pr,Da))?!1:(Na.crossVectors(rs,os),e=[Na.x,Na.y,Na.z],_h(e,fr,dr,pr,Da))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,mi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(mi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Hi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Hi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Hi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Hi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Hi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Hi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Hi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Hi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Hi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Hi=[new V,new V,new V,new V,new V,new V,new V,new V],mi=new V,La=new ri,fr=new V,dr=new V,pr=new V,rs=new V,os=new V,Fs=new V,ro=new V,Da=new V,Na=new V,Os=new V;function _h(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Os.fromArray(i,r);let a=s.x*Math.abs(Os.x)+s.y*Math.abs(Os.y)+s.z*Math.abs(Os.z),l=t.dot(Os),c=e.dot(Os),u=n.dot(Os);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}var je=new V,Ua=new yt,Zm=0,yn=class extends Ti{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Zm++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Id,this.updateRanges=[],this.gpuType=li,this.version=0,this._normalizationScale=t!==void 0?hu(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Ua.fromBufferAttribute(this,e),Ua.applyMatrix3(t),this.setXY(e,Ua.x,Ua.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)je.fromBufferAttribute(this,e),je.applyMatrix3(t),this.setXYZ(e,je.x,je.y,je.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)je.fromBufferAttribute(this,e),je.applyMatrix4(t),this.setXYZ(e,je.x,je.y,je.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)je.fromBufferAttribute(this,e),je.applyNormalMatrix(t),this.setXYZ(e,je.x,je.y,je.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)je.fromBufferAttribute(this,e),je.transformDirection(t),this.setXYZ(e,je.x,je.y,je.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Bm(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):km(t,this.array)}};var Mo=class extends yn{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var So=class extends yn{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var fe=class extends yn{constructor(t,e,n){super(new Float32Array(t),e,n)}},Jm=new ri,oo=new V,xh=new V,hs=class{constructor(t=new V,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Jm.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;oo.subVectors(t,this.center);let e=oo.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(oo,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(xh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(oo.copy(t.center).add(xh)),this.expandByPoint(oo.copy(t.center).sub(xh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Qm=0,ii=new De,vh=new rn,mr=new V,$n=new ri,ao=new ri,dn=new V,Je=class i extends Ti{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Qm++}),this.uuid=Fr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Um(t)?So:Mo)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new oe().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return ii.makeRotationFromQuaternion(t),this.applyMatrix4(ii),this}rotateX(t){return ii.makeRotationX(t),this.applyMatrix4(ii),this}rotateY(t){return ii.makeRotationY(t),this.applyMatrix4(ii),this}rotateZ(t){return ii.makeRotationZ(t),this.applyMatrix4(ii),this}translate(t,e,n){return ii.makeTranslation(t,e,n),this.applyMatrix4(ii),this}scale(t,e,n){return ii.makeScale(t,e,n),this.applyMatrix4(ii),this}lookAt(t){return vh.lookAt(t),vh.updateMatrix(),this.applyMatrix4(vh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(mr).negate(),this.translate(mr.x,mr.y,mr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new fe(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&ee("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ri);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ne("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new V(-1/0,-1/0,-1/0),new V(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];$n.setFromBufferAttribute(r),this.morphTargetsRelative?(dn.addVectors(this.boundingBox.min,$n.min),this.boundingBox.expandByPoint(dn),dn.addVectors(this.boundingBox.max,$n.max),this.boundingBox.expandByPoint(dn)):(this.boundingBox.expandByPoint($n.min),this.boundingBox.expandByPoint($n.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ne('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new hs);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ne("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new V,1/0);return}if(t){let n=this.boundingSphere.center;if($n.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];ao.setFromBufferAttribute(a),this.morphTargetsRelative?(dn.addVectors($n.min,ao.min),$n.expandByPoint(dn),dn.addVectors($n.max,ao.max),$n.expandByPoint(dn)):($n.expandByPoint(ao.min),$n.expandByPoint(ao.max))}$n.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)dn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(dn));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)dn.fromBufferAttribute(a,c),l&&(mr.fromBufferAttribute(t,c),dn.add(mr)),s=Math.max(s,n.distanceToSquared(dn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&ne('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){ne("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new yn(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let T=0;T<n.count;T++)a[T]=new V,l[T]=new V;let u=new V,f=new V,h=new V,d=new yt,_=new yt,y=new yt,m=new V,g=new V;function x(T,w,C){c[T]=c[w]=c[C]=1,u.fromBufferAttribute(n,T),f.fromBufferAttribute(n,w),h.fromBufferAttribute(n,C),d.fromBufferAttribute(r,T),_.fromBufferAttribute(r,w),y.fromBufferAttribute(r,C),f.sub(u),h.sub(u),_.sub(d),y.sub(d);let F=1/(_.x*y.y-y.x*_.y);isFinite(F)&&(m.copy(f).multiplyScalar(y.y).addScaledVector(h,-_.y).multiplyScalar(F),g.copy(h).multiplyScalar(_.x).addScaledVector(f,-y.x).multiplyScalar(F),a[T].add(m),a[w].add(m),a[C].add(m),l[T].add(g),l[w].add(g),l[C].add(g))}let E=this.groups;E.length===0&&(E=[{start:0,count:t.count}]);for(let T=0,w=E.length;T<w;++T){let C=E[T],F=C.start,X=C.count;for(let I=F,B=F+X;I<B;I+=3)x(t.getX(I+0),t.getX(I+1),t.getX(I+2))}let S=new V,P=new V,R=new V,p=new V;function v(T){R.fromBufferAttribute(s,T),p.copy(R);let w=a[T];S.copy(w),S.sub(R.multiplyScalar(R.dot(w))).normalize(),P.crossVectors(p,w);let F=P.dot(l[T])<0?-1:1;o.setXYZW(T,S.x,S.y,S.z,F)}for(let T=0,w=n.count;T<w;++T)c[T]&&v(T);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new yn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let h=0,d=n.count;h<d;h++)n.setXYZ(h,0,0,0);let s=new V,r=new V,o=new V,a=new V,l=new V,c=new V,u=new V,f=new V;if(t)for(let h=0,d=t.count;h<d;h+=3){let _=t.getX(h+0),y=t.getX(h+1),m=t.getX(h+2);s.fromBufferAttribute(e,_),r.fromBufferAttribute(e,y),o.fromBufferAttribute(e,m),u.subVectors(o,r),f.subVectors(s,r),u.cross(f),a.fromBufferAttribute(n,_),l.fromBufferAttribute(n,y),c.fromBufferAttribute(n,m),a.add(u),l.add(u),c.add(u),n.setXYZ(_,a.x,a.y,a.z),n.setXYZ(y,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let h=0,d=e.count;h<d;h+=3)s.fromBufferAttribute(e,h+0),r.fromBufferAttribute(e,h+1),o.fromBufferAttribute(e,h+2),u.subVectors(o,r),f.subVectors(s,r),u.cross(f),n.setXYZ(h+0,u.x,u.y,u.z),n.setXYZ(h+1,u.x,u.y,u.z),n.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)dn.fromBufferAttribute(t,e),dn.normalize(),t.setXYZ(e,dn.x,dn.y,dn.z)}toNonIndexed(){function t(a,l){let c=a.array,u=a.itemSize,f=a.normalized,h=new c.constructor(l.length*u),d=0,_=0;for(let y=0,m=l.length;y<m;y++){a.isInterleavedBufferAttribute?d=l[y]*a.data.stride+a.offset:d=l[y]*u;for(let g=0;g<u;g++)h[_++]=c[d++]}return new yn(h,u,f)}if(this.index===null)return ee("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let u=0,f=c.length;u<f;u++){let h=c[u],d=t(h,n);l.push(d)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let f=0,h=c.length;f<h;f++){let d=c[f];u.push(d.toJSON(t.data))}u.length>0&&(s[l]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(e))}let r=t.morphAttributes;for(let c in r){let u=[],f=r[c];for(let h=0,d=f.length;h<d;h++)u.push(f[h].clone(e));this.morphAttributes[c]=u}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,u=o.length;c<u;c++){let f=o[c];this.addGroup(f.start,f.count,f.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var yh=new V,jm=new V,t0=new oe,Yn=class{constructor(t=new V(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=yh.subVectors(n,e).cross(jm.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(yh),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||t0.getNormalMatrix(t),s=this.coplanarPoint(yh).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},e0=0,qi=class extends Ti{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:e0++}),this.uuid=Fr(),this.name="",this.type="Material",this.blending=Dr,this.side=vs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Wh,this.blendDst=Xh,this.blendEquation=Ys,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new me(0,0,0),this.blendAlpha=0,this.depthFunc=cs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ed,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ja,this.stencilZFail=ja,this.stencilZPass=ja,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){ee(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){ee(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new me().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Yn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new yt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new yt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Gi=new V,Mh=new V,Fa=new V,Oa=new V,bo=class{constructor(t=new V,e=new V(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Gi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Gi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Gi.copy(this.origin).addScaledVector(this.direction,e),Gi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Mh.copy(t).add(e).multiplyScalar(.5),Fa.copy(e).sub(t).normalize(),Oa.copy(this.origin).sub(Mh);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Fa),a=Oa.dot(this.direction),l=-Oa.dot(Fa),c=Oa.lengthSq(),u=Math.abs(1-o*o),f,h,d,_;if(u>0)if(f=o*l-a,h=o*a-l,_=r*u,f>=0)if(h>=-_)if(h<=_){let y=1/u;f*=y,h*=y,d=f*(f+o*h+2*a)+h*(o*f+h+2*l)+c}else h=r,f=Math.max(0,-(o*h+a)),d=-f*f+h*(h+2*l)+c;else h=-r,f=Math.max(0,-(o*h+a)),d=-f*f+h*(h+2*l)+c;else h<=-_?(f=Math.max(0,-(-o*r+a)),h=f>0?-r:Math.min(Math.max(-r,-l),r),d=-f*f+h*(h+2*l)+c):h<=_?(f=0,h=Math.min(Math.max(-r,-l),r),d=h*(h+2*l)+c):(f=Math.max(0,-(o*r+a)),h=f>0?r:Math.min(Math.max(-r,-l),r),d=-f*f+h*(h+2*l)+c);else h=o>0?-r:r,f=Math.max(0,-(o*h+a)),d=-f*f+h*(h+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Mh).addScaledVector(Fa,h),d}intersectSphere(t,e){if(t.radius<0)return null;Gi.subVectors(t.center,this.origin);let n=Gi.dot(this.direction),s=Gi.dot(Gi)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l,c=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,h=this.origin;return c>=0?(n=(t.min.x-h.x)*c,s=(t.max.x-h.x)*c):(n=(t.max.x-h.x)*c,s=(t.min.x-h.x)*c),u>=0?(r=(t.min.y-h.y)*u,o=(t.max.y-h.y)*u):(r=(t.max.y-h.y)*u,o=(t.min.y-h.y)*u),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(t.min.z-h.z)*f,l=(t.max.z-h.z)*f):(a=(t.max.z-h.z)*f,l=(t.min.z-h.z)*f),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Gi)!==null}intersectTriangle(t,e,n,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,u=a.z,f=t.x-o.x,h=t.y-o.y,d=t.z-o.z,_=e.x-o.x,y=e.y-o.y,m=e.z-o.z,g=n.x-o.x,x=n.y-o.y,E=n.z-o.z,S=Math.abs(l),P=Math.abs(c),R=Math.abs(u),p,v,T,w,C,F,X,I,B,z,N,J;if(S>=P&&S>=R?(T=l,F=f,B=_,J=g,l>=0?(p=c,v=u,w=h,C=d,X=y,I=m,z=x,N=E):(p=u,v=c,w=d,C=h,X=m,I=y,z=E,N=x)):P>=R?(T=c,F=h,B=y,J=x,c>=0?(p=u,v=l,w=d,C=f,X=m,I=_,z=E,N=g):(p=l,v=u,w=f,C=d,X=_,I=m,z=g,N=E)):(T=u,F=d,B=m,J=E,u>=0?(p=l,v=c,w=f,C=h,X=_,I=y,z=g,N=x):(p=c,v=l,w=h,C=f,X=y,I=_,z=x,N=g)),T===0)return null;let K=p/T,nt=v/T,ut=1/T,Lt=w-K*F,Ot=C-nt*F,it=X-K*B,Rt=I-nt*B,Pt=z-K*J,Wt=N-nt*J,It=Pt*Rt-Wt*it,qt=Lt*Wt-Ot*Pt,Ue=it*Ot-Rt*Lt;if(s){if(It<0||qt<0||Ue<0)return null}else if((It<0||qt<0||Ue<0)&&(It>0||qt>0||Ue>0))return null;let Nt=It+qt+Ue;if(Nt===0)return null;let de=ut*(It*F+qt*B+Ue*J);return(Nt>0?de<0:de>0)?null:this.at(de/Nt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},us=class extends qi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new me(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Zn,this.combine=Nl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Lf=new De,Bs=new bo,Ba=new hs,Df=new V,ka=new V,za=new V,Ha=new V,Sh=new V,Ga=new V,Nf=new V,Va=new V,Pe=class extends rn{constructor(t=new Je,e=new us){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){Ga.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let u=a[l],f=r[l];u!==0&&(Sh.fromBufferAttribute(f,t),o?Ga.addScaledVector(Sh,u):Ga.addScaledVector(Sh.sub(e),u))}e.add(Ga)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ba.copy(n.boundingSphere),Ba.applyMatrix4(r),Bs.copy(t.ray).recast(t.near),!(Ba.containsPoint(Bs.origin)===!1&&(Bs.intersectSphere(Ba,Df)===null||Bs.origin.distanceToSquared(Df)>(t.far-t.near)**2))&&(Lf.copy(r).invert(),Bs.copy(t.ray).applyMatrix4(Lf),!(n.boundingBox!==null&&Bs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Bs)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,f=r.attributes.normal,h=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let _=0,y=h.length;_<y;_++){let m=h[_],g=o[m.materialIndex],x=Math.max(m.start,d.start),E=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let S=x,P=E;S<P;S+=3){let R=a.getX(S),p=a.getX(S+1),v=a.getX(S+2);s=Wa(this,g,t,n,c,u,f,R,p,v),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let _=Math.max(0,d.start),y=Math.min(a.count,d.start+d.count);for(let m=_,g=y;m<g;m+=3){let x=a.getX(m),E=a.getX(m+1),S=a.getX(m+2);s=Wa(this,o,t,n,c,u,f,x,E,S),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let _=0,y=h.length;_<y;_++){let m=h[_],g=o[m.materialIndex],x=Math.max(m.start,d.start),E=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let S=x,P=E;S<P;S+=3){let R=S,p=S+1,v=S+2;s=Wa(this,g,t,n,c,u,f,R,p,v),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let _=Math.max(0,d.start),y=Math.min(l.count,d.start+d.count);for(let m=_,g=y;m<g;m+=3){let x=m,E=m+1,S=m+2;s=Wa(this,o,t,n,c,u,f,x,E,S),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function n0(i,t,e,n,s,r,o,a){let l;if(t.side===Mn?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===vs,a),l===null)return null;Va.copy(a),Va.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Va);return c<e.near||c>e.far?null:{distance:c,point:Va.clone(),object:i}}function Wa(i,t,e,n,s,r,o,a,l,c){i.getVertexPosition(a,ka),i.getVertexPosition(l,za),i.getVertexPosition(c,Ha);let u=n0(i,t,e,n,ka,za,Ha,Nf);if(u){let f=new V;ls.getBarycoord(Nf,ka,za,Ha,f),s&&(u.uv=ls.getInterpolatedAttribute(s,a,l,c,f,new yt)),r&&(u.uv1=ls.getInterpolatedAttribute(r,a,l,c,f,new yt)),o&&(u.normal=ls.getInterpolatedAttribute(o,a,l,c,f,new V),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let h={a,b:l,c,normal:new V,materialIndex:0};ls.getNormal(ka,za,Ha,h.normal),u.face=h,u.barycoord=f}return u}var wo=class extends Fn{constructor(t=null,e=1,n=1,s,r,o,a,l,c=pn,u=pn,f,h){super(null,o,a,l,c,u,s,r,f,h),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Eo=class extends yn{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},gr=new De,Uf=new De,Xa=[],Ff=new ri,i0=new De,lo=new Pe,co=new hs,zs=class extends Pe{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Eo(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,i0)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new ri),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,gr),Ff.copy(t.boundingBox).applyMatrix4(gr),this.boundingBox.union(Ff)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new hs),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,gr),co.copy(t.boundingSphere).applyMatrix4(gr),this.boundingSphere.union(co)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(lo.geometry=this.geometry,lo.material=this.material,lo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),co.copy(this.boundingSphere),co.applyMatrix4(n),t.ray.intersectsSphere(co)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,gr),Uf.multiplyMatrices(n,gr),lo.matrixWorld=Uf,lo.raycast(t,Xa);for(let o=0,a=Xa.length;o<a;o++){let l=Xa[o];l.instanceId=r,l.object=this,e.push(l)}Xa.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Eo(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new wo(new Float32Array(s*this.count),s,this.count,Hl,li));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},ks=new hs,s0=new yt(.5,.5),qa=new V,fs=class{constructor(t=new Yn,e=new Yn,n=new Yn,s=new Yn,r=new Yn,o=new Yn){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=si,n=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],u=r[4],f=r[5],h=r[6],d=r[7],_=r[8],y=r[9],m=r[10],g=r[11],x=r[12],E=r[13],S=r[14],P=r[15];if(s[0].setComponents(c-o,d-u,g-_,P-x).normalize(),s[1].setComponents(c+o,d+u,g+_,P+x).normalize(),s[2].setComponents(c+a,d+f,g+y,P+E).normalize(),s[3].setComponents(c-a,d-f,g-y,P-E).normalize(),n)s[4].setComponents(l,h,m,S).normalize(),s[5].setComponents(c-l,d-h,g-m,P-S).normalize();else if(s[4].setComponents(c-l,d-h,g-m,P-S).normalize(),e===si)s[5].setComponents(c+l,d+h,g+m,P+S).normalize();else if(e===br)s[5].setComponents(l,h,m,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ks.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ks.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ks)}intersectsSprite(t){ks.center.set(0,0,0);let e=s0.distanceTo(t.center);return ks.radius=.7071067811865476+e,ks.applyMatrix4(t.matrixWorld),this.intersectsSphere(ks)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(qa.x=s.normal.x>0?t.max.x:t.min.x,qa.y=s.normal.y>0?t.max.y:t.min.y,qa.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(qa)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Of=new De,fl=class i{constructor(){this.coordinateSystem=si,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Of.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new fs),n[s].setFromProjectionMatrix(Of,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new fs),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var To=class extends Fn{constructor(t=[],e=Ks,n,s,r,o,a,l,c,u){super(t,e,n,s,r,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Ao=class extends Fn{constructor(t,e,n,s,r,o,a,l,c){super(t,e,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var $i=class extends Fn{constructor(t,e,n=_i,s,r,o,a=pn,l=pn,c,u=Wi,f=1){if(u!==Wi&&u!==Ki)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:t,height:e,depth:f};super(h,s,r,o,a,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Er(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Ro=class extends $i{constructor(t,e=_i,n=Ks,s,r,o=pn,a=pn,l,c=Wi){let u={width:t,height:t,depth:1},f=[u,u,u,u,u,u];super(t,t,e,n,s,r,o,a,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Co=class extends Fn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Ai=class i extends Je{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],u=[],f=[],h=0,d=0;_("z","y","x",-1,-1,n,e,t,o,r,0),_("z","y","x",1,-1,n,e,-t,o,r,1),_("x","z","y",1,1,t,n,e,s,o,2),_("x","z","y",1,-1,t,n,-e,s,o,3),_("x","y","z",1,-1,t,e,n,s,r,4),_("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new fe(c,3)),this.setAttribute("normal",new fe(u,3)),this.setAttribute("uv",new fe(f,2));function _(y,m,g,x,E,S,P,R,p,v,T){let w=S/p,C=P/v,F=S/2,X=P/2,I=R/2,B=p+1,z=v+1,N=0,J=0,K=new V;for(let nt=0;nt<z;nt++){let ut=nt*C-X;for(let Lt=0;Lt<B;Lt++){let Ot=Lt*w-F;K[y]=Ot*x,K[m]=ut*E,K[g]=I,c.push(K.x,K.y,K.z),K[y]=0,K[m]=0,K[g]=R>0?1:-1,u.push(K.x,K.y,K.z),f.push(Lt/p),f.push(1-nt/v),N+=1}}for(let nt=0;nt<v;nt++)for(let ut=0;ut<p;ut++){let Lt=h+ut+B*nt,Ot=h+ut+B*(nt+1),it=h+(ut+1)+B*(nt+1),Rt=h+(ut+1)+B*nt;l.push(Lt,Ot,Rt),l.push(Ot,it,Rt),J+=6}a.addGroup(d,J,T),d+=J,h+=N}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Po=class i extends Je{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],l=[],c=new V,u=new yt;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let f=0,h=3;f<=e;f++,h+=3){let d=n+f/e*s;c.x=t*Math.cos(d),c.y=t*Math.sin(d),o.push(c.x,c.y,c.z),a.push(0,0,1),u.x=(o[h]/t+1)/2,u.y=(o[h+1]/t+1)/2,l.push(u.x,u.y)}for(let f=1;f<=e;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new fe(o,3)),this.setAttribute("normal",new fe(a,3)),this.setAttribute("uv",new fe(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},ds=class i extends Je{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let u=[],f=[],h=[],d=[],_=0,y=[],m=n/2,g=0;x(),o===!1&&(t>0&&E(!0),e>0&&E(!1)),this.setIndex(u),this.setAttribute("position",new fe(f,3)),this.setAttribute("normal",new fe(h,3)),this.setAttribute("uv",new fe(d,2));function x(){let S=new V,P=new V,R=0,p=(e-t)/n;for(let v=0;v<=r;v++){let T=[],w=v/r,C=w*(e-t)+t;for(let F=0;F<=s;F++){let X=F/s,I=X*l+a,B=Math.sin(I),z=Math.cos(I);P.x=C*B,P.y=-w*n+m,P.z=C*z,f.push(P.x,P.y,P.z),S.set(B,p,z).normalize(),h.push(S.x,S.y,S.z),d.push(X,1-w),T.push(_++)}y.push(T)}for(let v=0;v<s;v++)for(let T=0;T<r;T++){let w=y[T][v],C=y[T+1][v],F=y[T+1][v+1],X=y[T][v+1];(t>0||T!==0)&&(u.push(w,C,X),R+=3),(e>0||T!==r-1)&&(u.push(C,F,X),R+=3)}c.addGroup(g,R,0),g+=R}function E(S){let P=_,R=new yt,p=new V,v=0,T=S===!0?t:e,w=S===!0?1:-1;for(let F=1;F<=s;F++)f.push(0,m*w,0),h.push(0,w,0),d.push(.5,.5),_++;let C=_;for(let F=0;F<=s;F++){let I=F/s*l+a,B=Math.cos(I),z=Math.sin(I);p.x=T*z,p.y=m*w,p.z=T*B,f.push(p.x,p.y,p.z),h.push(0,w,0),R.x=B*.5+.5,R.y=z*.5*w+.5,d.push(R.x,R.y),_++}for(let F=0;F<s;F++){let X=P+F,I=C+F;S===!0?u.push(I,I+1,X):u.push(I+1,I,X),v+=3}c.addGroup(g,v,S===!0?1:2),g+=v}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var dl=class i extends Je{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],o=[];a(s),c(n),u(),this.setAttribute("position",new fe(r,3)),this.setAttribute("normal",new fe(r.slice(),3)),this.setAttribute("uv",new fe(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(x){let E=new V,S=new V,P=new V;for(let R=0;R<e.length;R+=3)d(e[R+0],E),d(e[R+1],S),d(e[R+2],P),l(E,S,P,x)}function l(x,E,S,P){let R=P+1,p=[];for(let v=0;v<=R;v++){p[v]=[];let T=x.clone().lerp(S,v/R),w=E.clone().lerp(S,v/R),C=R-v;for(let F=0;F<=C;F++)F===0&&v===R?p[v][F]=T:p[v][F]=T.clone().lerp(w,F/C)}for(let v=0;v<R;v++)for(let T=0;T<2*(R-v)-1;T++){let w=Math.floor(T/2);T%2===0?(h(p[v][w+1]),h(p[v+1][w]),h(p[v][w])):(h(p[v][w+1]),h(p[v+1][w+1]),h(p[v+1][w]))}}function c(x){let E=new V;for(let S=0;S<r.length;S+=3)E.x=r[S+0],E.y=r[S+1],E.z=r[S+2],E.normalize().multiplyScalar(x),r[S+0]=E.x,r[S+1]=E.y,r[S+2]=E.z}function u(){let x=new V;for(let E=0;E<r.length;E+=3){x.x=r[E+0],x.y=r[E+1],x.z=r[E+2];let S=m(x)/2/Math.PI+.5,P=g(x)/Math.PI+.5;o.push(S,1-P)}_(),f()}function f(){for(let x=0;x<o.length;x+=6){let E=o[x+0],S=o[x+2],P=o[x+4],R=Math.max(E,S,P),p=Math.min(E,S,P);R>.9&&p<.1&&(E<.2&&(o[x+0]+=1),S<.2&&(o[x+2]+=1),P<.2&&(o[x+4]+=1))}}function h(x){r.push(x.x,x.y,x.z)}function d(x,E){let S=x*3;E.x=t[S+0],E.y=t[S+1],E.z=t[S+2]}function _(){let x=new V,E=new V,S=new V,P=new V,R=new yt,p=new yt,v=new yt;for(let T=0,w=0;T<r.length;T+=9,w+=6){x.set(r[T+0],r[T+1],r[T+2]),E.set(r[T+3],r[T+4],r[T+5]),S.set(r[T+6],r[T+7],r[T+8]),R.set(o[w+0],o[w+1]),p.set(o[w+2],o[w+3]),v.set(o[w+4],o[w+5]),P.copy(x).add(E).add(S).divideScalar(3);let C=m(P);y(R,w+0,x,C),y(p,w+2,E,C),y(v,w+4,S,C)}}function y(x,E,S,P){P<0&&x.x===1&&(o[E]=x.x-1),S.x===0&&S.z===0&&(o[E]=P/2/Math.PI+.5)}function m(x){return Math.atan2(x.z,-x.x)}function g(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}};var Jn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){ee("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let u=n[s],h=n[s+1]-u,d=(o-u)/h;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new yt:new V);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new V,s=[],r=[],o=[],a=new V,l=new De;for(let d=0;d<=t;d++){let _=d/t;s[d]=this.getTangentAt(_,new V)}r[0]=new V,o[0]=new V;let c=Number.MAX_VALUE,u=Math.abs(s[0].x),f=Math.abs(s[0].y),h=Math.abs(s[0].z);u<=c&&(c=u,n.set(1,0,0)),f<=c&&(c=f,n.set(0,1,0)),h<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let _=Math.acos(we(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(a,_))}o[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(we(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(d=-d);for(let _=1;_<=t;_++)r[_].applyMatrix4(l.makeRotationAxis(s[_],d*_)),o[_].crossVectors(s[_],r[_])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},Rr=class extends Jn{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new yt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),f=Math.sin(this.aRotation),h=l-this.aX,d=c-this.aY;l=h*u-d*f+this.aX,c=h*f+d*u+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},pl=class extends Rr{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function uu(){let i=0,t=0,e=0,n=0;function s(r,o,a,l){i=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,u,f){let h=(o-r)/c-(a-r)/(c+u)+(a-o)/u,d=(a-o)/u-(l-o)/(u+f)+(l-a)/f;h*=u,d*=u,s(o,a,h,d)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var Bf=new V,kf=new V,bh=new uu,wh=new uu,Eh=new uu,Hs=class extends Jn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new V){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,u;this.closed||a>0?c=s[(a-1)%r]:(kf.subVectors(s[0],s[1]).add(s[0]),c=kf);let f=s[a%r],h=s[(a+1)%r];if(this.closed||a+2<r?u=s[(a+2)%r]:(Bf.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=Bf),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,_=Math.pow(c.distanceToSquared(f),d),y=Math.pow(f.distanceToSquared(h),d),m=Math.pow(h.distanceToSquared(u),d);y<1e-4&&(y=1),_<1e-4&&(_=y),m<1e-4&&(m=y),bh.initNonuniformCatmullRom(c.x,f.x,h.x,u.x,_,y,m),wh.initNonuniformCatmullRom(c.y,f.y,h.y,u.y,_,y,m),Eh.initNonuniformCatmullRom(c.z,f.z,h.z,u.z,_,y,m)}else this.curveType==="catmullrom"&&(bh.initCatmullRom(c.x,f.x,h.x,u.x,this.tension),wh.initCatmullRom(c.y,f.y,h.y,u.y,this.tension),Eh.initCatmullRom(c.z,f.z,h.z,u.z,this.tension));return n.set(bh.calc(l),wh.calc(l),Eh.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new V().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function zf(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,l=i*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*i+e}function r0(i,t){let e=1-i;return e*e*t}function o0(i,t){return 2*(1-i)*i*t}function a0(i,t){return i*i*t}function fo(i,t,e,n){return r0(i,t)+o0(i,e)+a0(i,n)}function l0(i,t){let e=1-i;return e*e*e*t}function c0(i,t){let e=1-i;return 3*e*e*i*t}function h0(i,t){return 3*(1-i)*i*i*t}function u0(i,t){return i*i*i*t}function po(i,t,e,n,s){return l0(i,t)+c0(i,e)+h0(i,n)+u0(i,s)}var Io=class extends Jn{constructor(t=new yt,e=new yt,n=new yt,s=new yt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new yt){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(po(t,s.x,r.x,o.x,a.x),po(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ml=class extends Jn{constructor(t=new V,e=new V,n=new V,s=new V){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new V){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(po(t,s.x,r.x,o.x,a.x),po(t,s.y,r.y,o.y,a.y),po(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Lo=class extends Jn{constructor(t=new yt,e=new yt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new yt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new yt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},gl=class extends Jn{constructor(t=new V,e=new V){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new V){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new V){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Do=class extends Jn{constructor(t=new yt,e=new yt,n=new yt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new yt){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(fo(t,s.x,r.x,o.x),fo(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},_l=class extends Jn{constructor(t=new V,e=new V,n=new V){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new V){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(fo(t,s.x,r.x,o.x),fo(t,s.y,r.y,o.y),fo(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},No=class extends Jn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new yt){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],u=s[o>s.length-2?s.length-1:o+1],f=s[o>s.length-3?s.length-1:o+2];return n.set(zf(a,l.x,c.x,u.x,f.x),zf(a,l.y,c.y,u.y,f.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new yt().fromArray(s))}return this}},Ih=Object.freeze({__proto__:null,ArcCurve:pl,CatmullRomCurve3:Hs,CubicBezierCurve:Io,CubicBezierCurve3:ml,EllipseCurve:Rr,LineCurve:Lo,LineCurve3:gl,QuadraticBezierCurve:Do,QuadraticBezierCurve3:_l,SplineCurve:No}),xl=class extends Jn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ih[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let u=l[c];n&&n.equals(u)||(e.push(u),n=u)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new Ih[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Gs=class extends xl{constructor(t){super(),this.type="Path",this.currentPoint=new yt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Lo(this.currentPoint.clone(),new yt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new Do(this.currentPoint.clone(),new yt(t,e),new yt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){let a=new Io(this.currentPoint.clone(),new yt(t,e),new yt(n,s),new yt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new No(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,l){let c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(t+c,e+u,n,s,r,o,a,l),this}absellipse(t,e,n,s,r,o,a,l){let c=new Rr(t,e,n,s,r,o,a,l);if(this.curves.length>0){let f=c.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(c);let u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},oi=class extends Gs{constructor(t){super(t),this.uuid=Fr(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new Gs().fromJSON(s))}return this}};function f0(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=Bd(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=_0(i,t,r,e)),i.length>80*e){a=i[0],l=i[1];let u=a,f=l;for(let h=e;h<s;h+=e){let d=i[h],_=i[h+1];d<a&&(a=d),_<l&&(l=_),d>u&&(u=d),_>f&&(f=_)}c=Math.max(u-a,f-l),c=c!==0?32767/c:0}return Uo(r,o,e,a,l,c,0),o}function Bd(i,t,e,n,s){let r;if(s===R0(i,t,e,n)>0)for(let o=t;o<e;o+=n)r=Hf(o/n|0,i[o],i[o+1],r);else for(let o=e-n;o>=t;o-=n)r=Hf(o/n|0,i[o],i[o+1],r);return r&&Cr(r,r.next)&&(Oo(r),r=r.next),r}function Vs(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Cr(e,e.next)||Ke(e.prev,e,e.next)===0)){if(Oo(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Uo(i,t,e,n,s,r,o){if(!i)return;!o&&r&&S0(i,n,s,r);let a=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?p0(i,n,s,r):d0(i)){t.push(l.i,i.i,c.i),Oo(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=m0(Vs(i),t),Uo(i,t,e,n,s,r,2)):o===2&&g0(i,t,e,n,s,r):Uo(Vs(i),t,e,n,s,r,1);break}}}function d0(i){let t=i.prev,e=i,n=i.next;if(Ke(t,e,n)>=0)return!1;let s=t.x,r=e.x,o=n.x,a=t.y,l=e.y,c=n.y,u=Math.min(s,r,o),f=Math.min(a,l,c),h=Math.max(s,r,o),d=Math.max(a,l,c),_=n.next;for(;_!==t;){if(_.x>=u&&_.x<=h&&_.y>=f&&_.y<=d&&ho(s,a,r,l,o,c,_.x,_.y)&&Ke(_.prev,_,_.next)>=0)return!1;_=_.next}return!0}function p0(i,t,e,n){let s=i.prev,r=i,o=i.next;if(Ke(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,u=s.y,f=r.y,h=o.y,d=Math.min(a,l,c),_=Math.min(u,f,h),y=Math.max(a,l,c),m=Math.max(u,f,h),g=Lh(d,_,t,e,n),x=Lh(y,m,t,e,n),E=i.prevZ,S=i.nextZ;for(;E&&E.z>=g&&S&&S.z<=x;){if(E.x>=d&&E.x<=y&&E.y>=_&&E.y<=m&&E!==s&&E!==o&&ho(a,u,l,f,c,h,E.x,E.y)&&Ke(E.prev,E,E.next)>=0||(E=E.prevZ,S.x>=d&&S.x<=y&&S.y>=_&&S.y<=m&&S!==s&&S!==o&&ho(a,u,l,f,c,h,S.x,S.y)&&Ke(S.prev,S,S.next)>=0))return!1;S=S.nextZ}for(;E&&E.z>=g;){if(E.x>=d&&E.x<=y&&E.y>=_&&E.y<=m&&E!==s&&E!==o&&ho(a,u,l,f,c,h,E.x,E.y)&&Ke(E.prev,E,E.next)>=0)return!1;E=E.prevZ}for(;S&&S.z<=x;){if(S.x>=d&&S.x<=y&&S.y>=_&&S.y<=m&&S!==s&&S!==o&&ho(a,u,l,f,c,h,S.x,S.y)&&Ke(S.prev,S,S.next)>=0)return!1;S=S.nextZ}return!0}function m0(i,t){let e=i;do{let n=e.prev,s=e.next.next;!Cr(n,s)&&zd(n,e,e.next,s)&&Fo(n,s)&&Fo(s,n)&&(t.push(n.i,e.i,s.i),Oo(e),Oo(e.next),e=i=s),e=e.next}while(e!==i);return Vs(e)}function g0(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&E0(o,a)){let l=Hd(o,a);o=Vs(o,o.next),l=Vs(l,l.next),Uo(o,t,e,n,s,r,0),Uo(l,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function _0(i,t,e,n){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*n,l=r<o-1?t[r+1]*n:i.length,c=Bd(i,a,l,n,!1);c===c.next&&(c.steiner=!0),s.push(w0(c))}s.sort(x0);for(let r=0;r<s.length;r++)e=v0(s[r],e);return e}function x0(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function v0(i,t){let e=y0(i,t);if(!e)return t;let n=Hd(e,i);return Vs(n,n.next),Vs(e,e.next)}function y0(i,t){let e=t,n=i.x,s=i.y,r=-1/0,o;if(Cr(i,e))return e;do{if(Cr(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let f=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=n&&f>r&&(r=f,o=e.x<e.next.x?e:e.next,f===n))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,l=o.x,c=o.y,u=1/0;e=o;do{if(n>=e.x&&e.x>=l&&n!==e.x&&kd(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){let f=Math.abs(s-e.y)/(n-e.x);Fo(e,i)&&(f<u||f===u&&(e.x>o.x||e.x===o.x&&M0(o,e)))&&(o=e,u=f)}e=e.next}while(e!==a);return o}function M0(i,t){return Ke(i.prev,i,t.prev)<0&&Ke(t.next,i,i.next)<0}function S0(i,t,e,n){let s=i;do s.z===0&&(s.z=Lh(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,b0(s)}function b0(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let o=n,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,e*=2}while(t>1);return i}function Lh(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function w0(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function kd(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function ho(i,t,e,n,s,r,o,a){return!(i===o&&t===a)&&kd(i,t,e,n,s,r,o,a)}function E0(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!T0(i,t)&&(Fo(i,t)&&Fo(t,i)&&A0(i,t)&&(Ke(i.prev,i,t.prev)||Ke(i,t.prev,t))||Cr(i,t)&&Ke(i.prev,i,i.next)>0&&Ke(t.prev,t,t.next)>0)}function Ke(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Cr(i,t){return i.x===t.x&&i.y===t.y}function zd(i,t,e,n){let s=Ya(Ke(i,t,e)),r=Ya(Ke(i,t,n)),o=Ya(Ke(e,n,i)),a=Ya(Ke(e,n,t));return!!(s!==r&&o!==a||s===0&&$a(i,e,t)||r===0&&$a(i,n,t)||o===0&&$a(e,i,n)||a===0&&$a(e,t,n))}function $a(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Ya(i){return i>0?1:i<0?-1:0}function T0(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&zd(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Fo(i,t){return Ke(i.prev,i,i.next)<0?Ke(i,t,i.next)>=0&&Ke(i,i.prev,t)>=0:Ke(i,t,i.prev)<0||Ke(i,i.next,t)<0}function A0(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Hd(i,t){let e=Dh(i.i,i.x,i.y),n=Dh(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Hf(i,t,e,n){let s=Dh(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Oo(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Dh(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function R0(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var Nh=class{static triangulate(t,e,n=2){return f0(t,e,n)}},Ei=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];Gf(t),Vf(n,t);let o=t.length;e.forEach(Gf);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,Vf(n,e[l]);let a=Nh.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function Gf(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Vf(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var ps=class i extends Je{constructor(t=new oi([new yt(.5,.5),new yt(-.5,.5),new yt(-.5,-.5),new yt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let a=0,l=t.length;a<l;a++){let c=t[a];o(c)}this.setAttribute("position",new fe(s,3)),this.setAttribute("uv",new fe(r,2)),this.computeVertexNormals();function o(a){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,u=e.steps!==void 0?e.steps:1,f=e.depth!==void 0?e.depth:1,h=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,_=e.bevelSize!==void 0?e.bevelSize:d-.1,y=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,g=e.extrudePath,x=e.UVGenerator!==void 0?e.UVGenerator:C0,E,S=!1,P,R,p,v;if(g){E=g.getSpacedPoints(u),S=!0,h=!1;let ht=g.isCatmullRomCurve3?g.closed:!1;P=g.computeFrenetFrames(u,ht),R=new V,p=new V,v=new V}h||(m=0,d=0,_=0,y=0);let T=a.extractPoints(c),w=T.shape,C=T.holes;if(!Ei.isClockWise(w)){w=w.reverse();for(let ht=0,Et=C.length;ht<Et;ht++){let Tt=C[ht];Ei.isClockWise(Tt)&&(C[ht]=Tt.reverse())}}function X(ht){let Tt=10000000000000001e-36,Ut=ht[0];for(let Ct=1;Ct<=ht.length;Ct++){let se=Ct%ht.length,kt=ht[se],te=kt.x-Ut.x,ge=kt.y-Ut.y,Ee=te*te+ge*ge,W=Math.max(Math.abs(kt.x),Math.abs(kt.y),Math.abs(Ut.x),Math.abs(Ut.y)),he=Tt*W*W;if(Ee<=he){ht.splice(se,1),Ct--;continue}Ut=kt}}X(w),C.forEach(X);let I=C.length,B=w;for(let ht=0;ht<I;ht++){let Et=C[ht];w=w.concat(Et)}function z(ht,Et,Tt){return Et||ne("ExtrudeGeometry: vec does not exist"),ht.clone().addScaledVector(Et,Tt)}let N=w.length;function J(ht,Et,Tt){let Ut,Ct,se,kt=ht.x-Et.x,te=ht.y-Et.y,ge=Tt.x-ht.x,Ee=Tt.y-ht.y,W=kt*kt+te*te,he=kt*Ee-te*ge;if(Math.abs(he)>Number.EPSILON){let re=Math.sqrt(W),Te=Math.sqrt(ge*ge+Ee*Ee),Mt=Et.x-te/re,Ge=Et.y+kt/re,Kt=Tt.x-Ee/Te,Qt=Tt.y+ge/Te,L=((Kt-Mt)*Ee-(Qt-Ge)*ge)/(kt*Ee-te*ge);Ut=Mt+kt*L-ht.x,Ct=Ge+te*L-ht.y;let b=Ut*Ut+Ct*Ct;if(b<=2)return new yt(Ut,Ct);se=Math.sqrt(b/2)}else{let re=!1;kt>Number.EPSILON?ge>Number.EPSILON&&(re=!0):kt<-Number.EPSILON?ge<-Number.EPSILON&&(re=!0):Math.sign(te)===Math.sign(Ee)&&(re=!0),re?(Ut=-te,Ct=kt,se=Math.sqrt(W)):(Ut=kt,Ct=te,se=Math.sqrt(W/2))}return new yt(Ut/se,Ct/se)}let K=[];for(let ht=0,Et=B.length,Tt=Et-1,Ut=ht+1;ht<Et;ht++,Tt++,Ut++)Tt===Et&&(Tt=0),Ut===Et&&(Ut=0),K[ht]=J(B[ht],B[Tt],B[Ut]);let nt=[],ut,Lt=K.concat();for(let ht=0,Et=I;ht<Et;ht++){let Tt=C[ht];ut=[];for(let Ut=0,Ct=Tt.length,se=Ct-1,kt=Ut+1;Ut<Ct;Ut++,se++,kt++)se===Ct&&(se=0),kt===Ct&&(kt=0),ut[Ut]=J(Tt[Ut],Tt[se],Tt[kt]);nt.push(ut),Lt=Lt.concat(ut)}let Ot;if(m===0)Ot=Ei.triangulateShape(B,C);else{let ht=[],Et=[];for(let Tt=0;Tt<m;Tt++){let Ut=Tt/m,Ct=d*Math.cos(Ut*Math.PI/2),se=_*Math.sin(Ut*Math.PI/2)+y;for(let kt=0,te=B.length;kt<te;kt++){let ge=z(B[kt],K[kt],se);qt(ge.x,ge.y,-Ct),Ut===0&&ht.push(ge)}for(let kt=0,te=I;kt<te;kt++){let ge=C[kt];ut=nt[kt];let Ee=[];for(let W=0,he=ge.length;W<he;W++){let re=z(ge[W],ut[W],se);qt(re.x,re.y,-Ct),Ut===0&&Ee.push(re)}Ut===0&&Et.push(Ee)}}Ot=Ei.triangulateShape(ht,Et)}let it=Ot.length,Rt=_+y;for(let ht=0;ht<N;ht++){let Et=h?z(w[ht],Lt[ht],Rt):w[ht];S?(p.copy(P.normals[0]).multiplyScalar(Et.x),R.copy(P.binormals[0]).multiplyScalar(Et.y),v.copy(E[0]).add(p).add(R),qt(v.x,v.y,v.z)):qt(Et.x,Et.y,0)}for(let ht=1;ht<=u;ht++)for(let Et=0;Et<N;Et++){let Tt=h?z(w[Et],Lt[Et],Rt):w[Et];S?(p.copy(P.normals[ht]).multiplyScalar(Tt.x),R.copy(P.binormals[ht]).multiplyScalar(Tt.y),v.copy(E[ht]).add(p).add(R),qt(v.x,v.y,v.z)):qt(Tt.x,Tt.y,f/u*ht)}for(let ht=m-1;ht>=0;ht--){let Et=ht/m,Tt=d*Math.cos(Et*Math.PI/2),Ut=_*Math.sin(Et*Math.PI/2)+y;for(let Ct=0,se=B.length;Ct<se;Ct++){let kt=z(B[Ct],K[Ct],Ut);qt(kt.x,kt.y,f+Tt)}for(let Ct=0,se=C.length;Ct<se;Ct++){let kt=C[Ct];ut=nt[Ct];for(let te=0,ge=kt.length;te<ge;te++){let Ee=z(kt[te],ut[te],Ut);S?qt(Ee.x,Ee.y+E[u-1].y,E[u-1].x+Tt):qt(Ee.x,Ee.y,f+Tt)}}}Pt(),Wt();function Pt(){let ht=s.length/3;if(h){let Et=0,Tt=N*Et;for(let Ut=0;Ut<it;Ut++){let Ct=Ot[Ut];Ue(Ct[2]+Tt,Ct[1]+Tt,Ct[0]+Tt)}Et=u+m*2,Tt=N*Et;for(let Ut=0;Ut<it;Ut++){let Ct=Ot[Ut];Ue(Ct[0]+Tt,Ct[1]+Tt,Ct[2]+Tt)}}else{for(let Et=0;Et<it;Et++){let Tt=Ot[Et];Ue(Tt[2],Tt[1],Tt[0])}for(let Et=0;Et<it;Et++){let Tt=Ot[Et];Ue(Tt[0]+N*u,Tt[1]+N*u,Tt[2]+N*u)}}n.addGroup(ht,s.length/3-ht,0)}function Wt(){let ht=s.length/3,Et=0;It(B,Et),Et+=B.length;for(let Tt=0,Ut=C.length;Tt<Ut;Tt++){let Ct=C[Tt];It(Ct,Et),Et+=Ct.length}n.addGroup(ht,s.length/3-ht,1)}function It(ht,Et){let Tt=ht.length;for(;--Tt>=0;){let Ut=Tt,Ct=Tt-1;Ct<0&&(Ct=ht.length-1);for(let se=0,kt=u+m*2;se<kt;se++){let te=N*se,ge=N*(se+1),Ee=Et+Ut+te,W=Et+Ct+te,he=Et+Ct+ge,re=Et+Ut+ge;Nt(Ee,W,he,re)}}}function qt(ht,Et,Tt){l.push(ht),l.push(Et),l.push(Tt)}function Ue(ht,Et,Tt){de(ht),de(Et),de(Tt);let Ut=s.length/3,Ct=x.generateTopUV(n,s,Ut-3,Ut-2,Ut-1);_e(Ct[0]),_e(Ct[1]),_e(Ct[2])}function Nt(ht,Et,Tt,Ut){de(ht),de(Et),de(Ut),de(Et),de(Tt),de(Ut);let Ct=s.length/3,se=x.generateSideWallUV(n,s,Ct-6,Ct-3,Ct-2,Ct-1);_e(se[0]),_e(se[1]),_e(se[3]),_e(se[1]),_e(se[2]),_e(se[3])}function de(ht){s.push(l[ht*3+0]),s.push(l[ht*3+1]),s.push(l[ht*3+2])}function _e(ht){r.push(ht.x),r.push(ht.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return P0(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];n.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Ih[s.type]().fromJSON(s)),new i(n,t.options)}},C0={generateTopUV:function(i,t,e,n,s){let r=t[e*3],o=t[e*3+1],a=t[n*3],l=t[n*3+1],c=t[s*3],u=t[s*3+1];return[new yt(r,o),new yt(a,l),new yt(c,u)]},generateSideWallUV:function(i,t,e,n,s,r){let o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[n*3],u=t[n*3+1],f=t[n*3+2],h=t[s*3],d=t[s*3+1],_=t[s*3+2],y=t[r*3],m=t[r*3+1],g=t[r*3+2];return Math.abs(a-u)<Math.abs(o-c)?[new yt(o,1-l),new yt(c,1-f),new yt(h,1-_),new yt(y,1-g)]:[new yt(a,1-l),new yt(u,1-f),new yt(d,1-_),new yt(m,1-g)]}};function P0(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Bo=class i extends Je{constructor(t=[new yt(0,-.5),new yt(.5,0),new yt(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=we(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],u=1/e,f=new V,h=new yt,d=new V,_=new V,y=new V,m=0,g=0;for(let x=0;x<=t.length-1;x++)switch(x){case 0:m=t[x+1].x-t[x].x,g=t[x+1].y-t[x].y,d.x=g*1,d.y=-m,d.z=g*0,y.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case t.length-1:y.normalize(),l.push(y.x,y.y,y.z);break;default:m=t[x+1].x-t[x].x,g=t[x+1].y-t[x].y,d.x=g*1,d.y=-m,d.z=g*0,_.copy(d),d.x+=y.x,d.y+=y.y,d.z+=y.z,d.normalize(),l.push(d.x,d.y,d.z),y.copy(_)}for(let x=0;x<=e;x++){let E=n+x*u*s,S=Math.sin(E),P=Math.cos(E);for(let R=0;R<=t.length-1;R++){f.x=t[R].x*S,f.y=t[R].y,f.z=t[R].x*P,o.push(f.x,f.y,f.z),h.x=x/e,h.y=R/(t.length-1),a.push(h.x,h.y);let p=l[3*R+0]*S,v=l[3*R+1],T=l[3*R+0]*P;c.push(p,v,T)}}for(let x=0;x<e;x++)for(let E=0;E<t.length-1;E++){let S=E+x*t.length,P=S,R=S+t.length,p=S+t.length+1,v=S+1;r.push(P,R,v),r.push(p,v,R)}this.setIndex(r),this.setAttribute("position",new fe(o,3)),this.setAttribute("uv",new fe(a,2)),this.setAttribute("normal",new fe(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}};var ai=class i extends Je{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,u=l+1,f=t/a,h=e/l,d=[],_=[],y=[],m=[];for(let g=0;g<u;g++){let x=g*h-o;for(let E=0;E<c;E++){let S=E*f-r;_.push(S,-x,0),y.push(0,0,1),m.push(E/a),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let x=0;x<a;x++){let E=x+c*g,S=x+c*(g+1),P=x+1+c*(g+1),R=x+1+c*g;d.push(E,S,R),d.push(S,P,R)}this.setIndex(d),this.setAttribute("position",new fe(_,3)),this.setAttribute("normal",new fe(y,3)),this.setAttribute("uv",new fe(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},Pr=class i extends Je{constructor(t=.5,e=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],l=[],c=[],u=[],f=t,h=(e-t)/s,d=new V,_=new yt;for(let y=0;y<=s;y++){for(let m=0;m<=n;m++){let g=r+m/n*o;d.x=f*Math.cos(g),d.y=f*Math.sin(g),l.push(d.x,d.y,d.z),c.push(0,0,1),_.x=(d.x/e+1)/2,_.y=(d.y/e+1)/2,u.push(_.x,_.y)}f+=h}for(let y=0;y<s;y++){let m=y*(n+1);for(let g=0;g<n;g++){let x=g+m,E=x,S=x+n+1,P=x+n+2,R=x+1;a.push(E,S,R),a.push(S,P,R)}}this.setIndex(a),this.setAttribute("position",new fe(l,3)),this.setAttribute("normal",new fe(c,3)),this.setAttribute("uv",new fe(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},ms=class i extends Je{constructor(t=new oi([new yt(0,.5),new yt(-.5,-.5),new yt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],s=[],r=[],o=[],a=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let u=0;u<t.length;u++)c(t[u]),this.addGroup(a,l,u),a+=l,l=0;this.setIndex(n),this.setAttribute("position",new fe(s,3)),this.setAttribute("normal",new fe(r,3)),this.setAttribute("uv",new fe(o,2));function c(u){let f=s.length/3,h=u.extractPoints(e),d=h.shape,_=h.holes;Ei.isClockWise(d)===!1&&(d=d.reverse());for(let m=0,g=_.length;m<g;m++){let x=_[m];Ei.isClockWise(x)===!0&&(_[m]=x.reverse())}let y=Ei.triangulateShape(d,_);for(let m=0,g=_.length;m<g;m++){let x=_[m];d=d.concat(x)}for(let m=0,g=d.length;m<g;m++){let x=d[m];s.push(x.x,x.y,0),r.push(0,0,1),o.push(x.x,x.y)}for(let m=0,g=y.length;m<g;m++){let x=y[m],E=x[0]+f,S=x[1]+f,P=x[2]+f;n.push(E,S,P),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return I0(e,t)}static fromJSON(t,e){let n=[];for(let s=0,r=t.shapes.length;s<r;s++){let o=e[t.shapes[s]];n.push(o)}return new i(n,t.curveSegments)}};function I0(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){let s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}var ko=class i extends Je{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,u=[],f=new V,h=new V,d=[],_=[],y=[],m=[];for(let g=0;g<=n;g++){let x=[],E=g/n,S=o+E*a,P=t*Math.cos(S),R=Math.sqrt(t*t-P*P),p=0;g===0&&o===0?p=.5/e:g===n&&l===Math.PI&&(p=-.5/e);for(let v=0;v<=e;v++){let T=v/e,w=s+T*r;f.x=-R*Math.cos(w),f.y=P,f.z=R*Math.sin(w),_.push(f.x,f.y,f.z),h.copy(f).normalize(),y.push(h.x,h.y,h.z),m.push(T+p,1-E),x.push(c++)}u.push(x)}for(let g=0;g<n;g++)for(let x=0;x<e;x++){let E=u[g][x+1],S=u[g][x],P=u[g+1][x],R=u[g+1][x+1];(g!==0||o>0)&&d.push(E,S,R),(g!==n-1||l<Math.PI)&&d.push(S,P,R)}this.setIndex(d),this.setAttribute("position",new fe(_,3)),this.setAttribute("normal",new fe(y,3)),this.setAttribute("uv",new fe(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},zo=class i extends dl{constructor(t=1,e=0){let n=[1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],s=[2,1,0,0,3,2,1,3,0,2,3,1];super(n,s,t,e),this.type="TetrahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},Ws=class i extends Je{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],u=[],f=[],h=new V,d=new V,_=new V;for(let y=0;y<=n;y++){let m=o+y/n*a;for(let g=0;g<=s;g++){let x=g/s*r;d.x=(t+e*Math.cos(m))*Math.cos(x),d.y=(t+e*Math.cos(m))*Math.sin(x),d.z=e*Math.sin(m),c.push(d.x,d.y,d.z),h.x=t*Math.cos(x),h.y=t*Math.sin(x),_.subVectors(d,h).normalize(),u.push(_.x,_.y,_.z),f.push(g/s),f.push(y/n)}}for(let y=1;y<=n;y++)for(let m=1;m<=s;m++){let g=(s+1)*y+m-1,x=(s+1)*(y-1)+m-1,E=(s+1)*(y-1)+m,S=(s+1)*y+m;l.push(g,x,S),l.push(x,E,S)}this.setIndex(l),this.setAttribute("position",new fe(c,3)),this.setAttribute("normal",new fe(u,3)),this.setAttribute("uv",new fe(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function Js(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(Wf(s))s.isRenderTargetTexture?(ee("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Wf(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function Pn(i){let t={};for(let e=0;e<i.length;e++){let n=Js(i[e]);for(let s in n)t[s]=n[s]}return t}function Wf(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function L0(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function fu(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Ae.workingColorSpace}var Gd={clone:Js,merge:Pn},D0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,N0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ri=class extends qi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=D0,this.fragmentShader=N0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Js(t.uniforms),this.uniformsGroups=L0(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new me().setHex(s.value);break;case"v2":this.uniforms[n].value=new yt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new V().fromArray(s.value);break;case"v4":this.uniforms[n].value=new $e().fromArray(s.value);break;case"m3":this.uniforms[n].value=new oe().fromArray(s.value);break;case"m4":this.uniforms[n].value=new De().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},vl=class extends Ri{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Cn=class extends qi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new me(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new me(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ia,this.normalScale=new yt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Zn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Ho=class extends qi{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new me(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new me(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ia,this.normalScale=new yt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Zn,this.combine=Nl,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},yl=class extends qi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=bd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Ml=class extends qi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function _r(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Ka(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var gs=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Sl=class extends gs{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Rh,endingEnd:Rh}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Ch:r=t,a=2*e-n;break;case Ph:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Ch:o=t,l=2*n-e;break;case Ph:o=1,l=n+s[1]-s[0];break;default:o=t-1,l=e}let c=(n-e)*.5,u=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,u=this._offsetPrev,f=this._offsetNext,h=this._weightPrev,d=this._weightNext,_=(n-e)/(s-e),y=_*_,m=y*_,g=-h*m+2*h*y-h*_,x=(1+h)*m+(-1.5-2*h)*y+(-.5+h)*_+1,E=(-1-d)*m+(1.5+d)*y+.5*_,S=d*m-d*y;for(let P=0;P!==a;++P)r[P]=g*o[u+P]+x*o[c+P]+E*o[l+P]+S*o[f+P];return r}},bl=class extends gs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,u=(n-e)/(s-e),f=1-u;for(let h=0;h!==a;++h)r[h]=o[c+h]*f+o[l+h]*u;return r}},wl=class extends gs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},El=class extends gs{interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,u=this.inTangents,f=this.outTangents;if(!u||!f){let _=(n-e)/(s-e),y=1-_;for(let m=0;m!==a;++m)r[m]=o[c+m]*y+o[l+m]*_;return r}let h=a*2,d=t-1;for(let _=0;_!==a;++_){let y=o[c+_],m=o[l+_],g=d*h+_*2,x=f[g],E=f[g+1],S=t*h+_*2,P=u[S],R=u[S+1],p=F0(n,e,x,P,s);r[_]=Vd(p,y,E,R,m)}return r}};function Vd(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function U0(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function F0(i,t,e,n,s){let r=(i-t)/(s-t);for(let o=0;o<8;o++){let a=Vd(r,t,e,n,s)-i;if(Math.abs(a)<1e-10)break;let l=U0(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var Qn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=_r(e,this.TimeBufferType),this.values=_r(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:_r(t.times,Array),values:_r(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),Ka(t.settings)&&(n.settings={inTangents:_r(t.settings.inTangents,Array),outTangents:_r(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new wl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new bl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Sl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new El(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case mo:e=this.InterpolantFactoryMethodDiscrete;break;case al:e=this.InterpolantFactoryMethodLinear;break;case Qa:e=this.InterpolantFactoryMethodSmooth;break;case Ah:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return ee("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return mo;case this.InterpolantFactoryMethodLinear:return al;case this.InterpolantFactoryMethodSmooth:return Qa;case this.InterpolantFactoryMethodBezier:return Ah}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;Ka(this.settings)&&(Xf(this.settings.inTangents,t),Xf(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;Ka(this.settings)&&(qf(this.settings.inTangents,t),qf(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(ne("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(ne("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){ne("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){ne("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&Fm(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){ne("KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Qa,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],u=t[a+1];if(c!==u&&(a!==1||c!==t[0]))if(s)l=!0;else{let f=a*n,h=f-n,d=f+n;for(let _=0;_!==n;++_){let y=e[f+_];if(y!==e[h+_]||y!==e[d+_]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let f=a*n,h=o*n;for(let d=0;d!==n;++d)e[h+d]=e[f+d]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,Ka(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Xf(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function qf(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}Qn.prototype.ValueTypeName="";Qn.prototype.TimeBufferType=Float32Array;Qn.prototype.ValueBufferType=Float32Array;Qn.prototype.DefaultInterpolation=al;var _s=class extends Qn{constructor(t,e,n){super(t,e,n)}};_s.prototype.ValueTypeName="bool";_s.prototype.ValueBufferType=Array;_s.prototype.DefaultInterpolation=mo;_s.prototype.InterpolantFactoryMethodLinear=void 0;_s.prototype.InterpolantFactoryMethodSmooth=void 0;var Tl=class extends Qn{constructor(t,e,n,s){super(t,e,n,s)}};Tl.prototype.ValueTypeName="color";var Al=class extends Qn{constructor(t,e,n,s){super(t,e,n,s)}};Al.prototype.ValueTypeName="number";var Rl=class extends gs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(s-e),c=t*a;for(let u=c+a;c!==u;c+=4)sn.slerpFlat(r,0,o,c-a,o,c,l);return r}},Go=class extends Qn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Rl(this.times,this.values,this.getValueSize(),t)}};Go.prototype.ValueTypeName="quaternion";Go.prototype.InterpolantFactoryMethodSmooth=void 0;var xs=class extends Qn{constructor(t,e,n){super(t,e,n)}};xs.prototype.ValueTypeName="string";xs.prototype.ValueBufferType=Array;xs.prototype.DefaultInterpolation=mo;xs.prototype.InterpolantFactoryMethodLinear=void 0;xs.prototype.InterpolantFactoryMethodSmooth=void 0;var Cl=class extends Qn{constructor(t,e,n,s){super(t,e,n,s)}};Cl.prototype.ValueTypeName="vector";var Pl=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,f){return c.push(u,f),this},this.removeHandler=function(u){let f=c.indexOf(u);return f!==-1&&c.splice(f,2),this},this.getHandler=function(u){for(let f=0,h=c.length;f<h;f+=2){let d=c[f],_=c[f+1];if(d.global&&(d.lastIndex=0),d.test(u))return _}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Wd=new Pl,Il=class{constructor(t){this.manager=t!==void 0?t:Wd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Il.DEFAULT_MATERIAL_NAME="__DEFAULT";var Vo=class extends rn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new me(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}};var Th=new De,$f=new V,Yf=new V,Wo=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new yt(512,512),this.mapType=zn,this.map=null,this.mapPass=null,this.matrix=new De,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new fs,this._frameExtents=new yt(1,1),this._viewportCount=1,this._viewports=[new $e(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;$f.setFromMatrixPosition(t.matrixWorld),e.position.copy($f),Yf.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Yf),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){Th.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Th,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===br||t.reversedDepth?e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),e.multiply(Th)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Za=new V,Ja=new sn,bi=new V,Xo=class extends rn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new De,this.projectionMatrix=new De,this.projectionMatrixInverse=new De,this.coordinateSystem=si,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Za,Ja,bi),bi.x===1&&bi.y===1&&bi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Za,Ja,bi.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(Za,Ja,bi),bi.x===1&&bi.y===1&&bi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Za,Ja,bi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},as=new V,Kf=new yt,Zf=new yt,vn=class extends Xo{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=ll*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(nh*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ll*2*Math.atan(Math.tan(nh*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){as.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(as.x,as.y).multiplyScalar(-t/as.z),as.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(as.x,as.y).multiplyScalar(-t/as.z)}getViewSize(t,e){return this.getViewBounds(t,Kf,Zf),e.subVectors(Zf,Kf)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(nh*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Uh=class extends Wo{constructor(){super(new vn(90,1,.5,500)),this.isPointLightShadow=!0}},qo=class extends Vo{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Uh}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},Xs=class extends Xo{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Fh=class extends Wo{constructor(){super(new Xs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},qs=class extends Vo{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(rn.DEFAULT_UP),this.updateMatrix(),this.target=new rn,this.shadow=new Fh}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var xr=-90,vr=1,Ir=class extends rn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new vn(xr,vr,t,e);s.layers=this.layers,this.add(s);let r=new vn(xr,vr,t,e);r.layers=this.layers,this.add(r);let o=new vn(xr,vr,t,e);o.layers=this.layers,this.add(o);let a=new vn(xr,vr,t,e);a.layers=this.layers,this.add(a);let l=new vn(xr,vr,t,e);l.layers=this.layers,this.add(l);let c=new vn(xr,vr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===si)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===br)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,u]=this.children,f=t.getRenderTarget(),h=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),_=t.xr.enabled;t.xr.enabled=!1;let y=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=y,t.setRenderTarget(n,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,u),t.setRenderTarget(f,h,d),t.xr.enabled=_,n.texture.needsPMREMUpdate=!0}},Ll=class extends vn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var du="\\[\\]\\.:\\/",O0=new RegExp("["+du+"]","g"),pu="[^"+du+"]",B0="[^"+du.replace("\\.","")+"]",k0=/((?:WC+[\/:])*)/.source.replace("WC",pu),z0=/(WCOD+)?/.source.replace("WCOD",B0),H0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",pu),G0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",pu),V0=new RegExp("^"+k0+z0+H0+G0+"$"),W0=["material","materials","bones","map"],Oh=class{constructor(t,e,n){let s=n||Xe.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Xe=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(O0,"")}static parseTrackName(t){let e=V0.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);W0.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){ee("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){ne("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){ne("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){ne("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===c){c=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){ne("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){ne("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){ne("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){ne("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;ne("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){ne("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){ne("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Xe.Composite=Oh;Xe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Xe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Xe.prototype.GetterByBindingType=[Xe.prototype._getValue_direct,Xe.prototype._getValue_array,Xe.prototype._getValue_arrayElement,Xe.prototype._getValue_toArray];Xe.prototype.SetterByBindingTypeAndVersioning=[[Xe.prototype._setValue_direct,Xe.prototype._setValue_direct_setNeedsUpdate,Xe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Xe.prototype._setValue_array,Xe.prototype._setValue_array_setNeedsUpdate,Xe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Xe.prototype._setValue_arrayElement,Xe.prototype._setValue_arrayElement_setNeedsUpdate,Xe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Xe.prototype._setValue_fromArray,Xe.prototype._setValue_fromArray_setNeedsUpdate,Xe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var nM=new Float32Array(1);var Jf=new De,$o=class{constructor(t,e,n=0,s=1/0){this.ray=new bo(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new Tr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):ne("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Jf.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Jf),this}intersectObject(t,e=!0,n=[]){return Bh(t,this,n,e),n.sort(Qf),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)Bh(t[s],this,n,e);return n.sort(Qf),n}};function Qf(i,t){return i.distance-t.distance}function Bh(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)Bh(r[o],t,e,!0)}}var yu=class yu{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};yu.prototype.isMatrix2=!0;var kh=yu;function mu(i,t,e,n){let s=X0(n);switch(e){case iu:return i*t;case Hl:return i*t/s.components*s.byteLength;case Gl:return i*t/s.components*s.byteLength;case ys:return i*t*2/s.components*s.byteLength;case Vl:return i*t*2/s.components*s.byteLength;case su:return i*t*3/s.components*s.byteLength;case vi:return i*t*4/s.components*s.byteLength;case Wl:return i*t*4/s.components*s.byteLength;case Jo:case Qo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case jo:case ta:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ql:case Yl:return Math.max(i,16)*Math.max(t,8)/4;case Xl:case $l:return Math.max(i,8)*Math.max(t,8)/2;case Kl:case Zl:case Ql:case jl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Jl:case ea:case tc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ec:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case nc:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case ic:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case sc:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case rc:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case oc:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case ac:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case lc:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case cc:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case hc:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case uc:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case fc:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case dc:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case pc:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case mc:case gc:case _c:return Math.ceil(i/4)*Math.ceil(t/4)*16;case xc:case vc:return Math.ceil(i/4)*Math.ceil(t/4)*8;case na:case yc:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function X0(i){switch(i){case zn:case jh:return{byteLength:1,components:1};case Ur:case tu:case xi:return{byteLength:2,components:1};case kl:case zl:return{byteLength:2,components:4};case _i:case Bl:case li:return{byteLength:4,components:1};case eu:case nu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?ee("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function fp(){let i=null,t=!1,e=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function $0(i){let t=new WeakMap;function e(a,l){let c=a.array,u=a.usage,f=c.byteLength,h=i.createBuffer();i.bindBuffer(l,h),i.bufferData(l,c,u),a.onUploadCallback();let d;if(c instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=i.SHORT;else if(c instanceof Uint32Array)d=i.UNSIGNED_INT;else if(c instanceof Int32Array)d=i.INT;else if(c instanceof Int8Array)d=i.BYTE;else if(c instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:h,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:f}}function n(a,l,c){let u=l.array,f=l.updateRanges;if(i.bindBuffer(c,a),f.length===0)i.bufferSubData(c,0,u);else{f.sort((d,_)=>d.start-_.start);let h=0;for(let d=1;d<f.length;d++){let _=f[h],y=f[d];y.start<=_.start+_.count+1?_.count=Math.max(_.count,y.start+y.count-_.start):(++h,f[h]=y)}f.length=h+1;for(let d=0,_=f.length;d<_;d++){let y=f[d];i.bufferSubData(c,y.start*u.BYTES_PER_ELEMENT,u,y.start,y.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(i.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=t.get(a);(!u||u.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var Y0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,K0=`#ifdef USE_ALPHAHASH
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
#endif`,Z0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,J0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Q0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,j0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,tg=`#ifdef USE_AOMAP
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
#endif`,eg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,ng=`#ifdef USE_BATCHING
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
#endif`,ig=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,sg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,rg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,og=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,ag=`#ifdef USE_IRIDESCENCE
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
#endif`,lg=`#ifdef USE_BUMPMAP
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
#endif`,cg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,hg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,ug=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,fg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,dg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,pg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,mg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,gg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,_g=`#define PI 3.141592653589793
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
} // validated`,xg=`vec3 transformedNormal = objectNormal;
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
#endif`,vg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,yg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Mg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Sg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,bg="gl_FragColor = linearToOutputTexel( gl_FragColor );",wg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Eg=`#ifdef USE_ENVMAP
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
#endif`,Tg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Ag=`#ifdef USE_ENVMAP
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
#endif`,Rg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Cg=`#ifdef USE_ENVMAP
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
#endif`,Pg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Ig=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Lg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Dg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Ng=`#ifdef USE_GRADIENTMAP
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
}`,Ug=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Fg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Og=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Bg=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,kg=`#ifdef USE_ENVMAP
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
#endif`,zg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Hg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Gg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Vg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Wg=`PhysicalMaterial material;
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
#endif`,Xg=`uniform sampler2D dfgLUT;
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
}`,qg=`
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
#endif`,$g=`#if defined( RE_IndirectDiffuse )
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
#endif`,Yg=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Kg=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Zg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Jg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Qg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,jg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,t_=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,e_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,n_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,i_=`#if defined( USE_POINTS_UV )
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
#endif`,s_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,r_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,o_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,a_=`#if defined( USE_MORPHCOLORS )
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
#endif`,l_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,c_=`#ifdef USE_MORPHTARGETS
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
#endif`,h_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,u_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,f_=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,d_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,p_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,m_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,g_=`#ifdef USE_NORMALMAP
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
#endif`,__=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,x_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,v_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,y_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,M_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,S_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,b_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,w_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,E_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,T_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,A_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,R_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,C_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,P_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,I_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,L_=`float getShadowMask() {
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
}`,D_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,N_=`#ifdef USE_SKINNING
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
#endif`,U_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,F_=`#ifdef USE_SKINNING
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
#endif`,O_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,B_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,k_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,z_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,H_=`#ifdef USE_TRANSMISSION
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
#endif`,G_=`#ifdef USE_TRANSMISSION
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
#endif`,V_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,W_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,X_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,q_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,$_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Y_=`uniform sampler2D t2D;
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
}`,K_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Z_=`uniform float backgroundBlurriness;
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
}`,J_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Q_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,j_=`#include <common>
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
}`,tx=`#if DEPTH_PACKING == 3200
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
}`,ex=`#define DISTANCE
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
}`,nx=`#define DISTANCE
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
}`,ix=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,sx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,rx=`uniform float scale;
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
}`,ox=`uniform vec3 diffuse;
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
}`,ax=`#include <common>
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
}`,lx=`uniform vec3 diffuse;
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
}`,cx=`#define LAMBERT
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
}`,hx=`#define LAMBERT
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
}`,ux=`#define MATCAP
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
}`,fx=`#define MATCAP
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
}`,dx=`#define NORMAL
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
}`,px=`#define NORMAL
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
}`,mx=`#define PHONG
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
}`,gx=`#define PHONG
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
}`,_x=`#define STANDARD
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
}`,xx=`#define STANDARD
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
}`,vx=`#define TOON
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
}`,yx=`#define TOON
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
}`,Mx=`uniform float size;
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
}`,Sx=`uniform vec3 diffuse;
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
}`,bx=`#include <common>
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
}`,wx=`uniform vec3 color;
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
}`,Ex=`uniform float rotation;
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
}`,Tx=`uniform vec3 diffuse;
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
}`,ye={alphahash_fragment:Y0,alphahash_pars_fragment:K0,alphamap_fragment:Z0,alphamap_pars_fragment:J0,alphatest_fragment:Q0,alphatest_pars_fragment:j0,aomap_fragment:tg,aomap_pars_fragment:eg,batching_pars_vertex:ng,batching_vertex:ig,begin_vertex:sg,beginnormal_vertex:rg,bsdfs:og,iridescence_fragment:ag,bumpmap_pars_fragment:lg,clipping_planes_fragment:cg,clipping_planes_pars_fragment:hg,clipping_planes_pars_vertex:ug,clipping_planes_vertex:fg,color_fragment:dg,color_pars_fragment:pg,color_pars_vertex:mg,color_vertex:gg,common:_g,defaultnormal_vertex:xg,displacementmap_pars_vertex:vg,displacementmap_vertex:yg,emissivemap_fragment:Mg,emissivemap_pars_fragment:Sg,colorspace_fragment:bg,colorspace_pars_fragment:wg,envmap_fragment:Eg,envmap_common_pars_fragment:Tg,envmap_pars_fragment:Ag,envmap_pars_vertex:Rg,envmap_physical_pars_fragment:kg,envmap_vertex:Cg,fog_vertex:Pg,fog_pars_vertex:Ig,fog_fragment:Lg,fog_pars_fragment:Dg,gradientmap_pars_fragment:Ng,lightmap_pars_fragment:Ug,lights_lambert_fragment:Fg,lights_lambert_pars_fragment:Og,lights_pars_begin:Bg,lights_toon_fragment:zg,lights_toon_pars_fragment:Hg,lights_phong_fragment:Gg,lights_phong_pars_fragment:Vg,lights_physical_fragment:Wg,lights_physical_pars_fragment:Xg,lights_fragment_begin:qg,lights_fragment_maps:$g,lights_fragment_end:Yg,lightprobes_pars_fragment:Kg,logdepthbuf_fragment:Zg,logdepthbuf_pars_fragment:Jg,logdepthbuf_pars_vertex:Qg,logdepthbuf_vertex:jg,map_fragment:t_,map_pars_fragment:e_,map_particle_fragment:n_,map_particle_pars_fragment:i_,metalnessmap_fragment:s_,metalnessmap_pars_fragment:r_,morphinstance_vertex:o_,morphcolor_vertex:a_,morphnormal_vertex:l_,morphtarget_pars_vertex:c_,morphtarget_vertex:h_,normal_fragment_begin:u_,normal_fragment_maps:f_,normal_pars_fragment:d_,normal_pars_vertex:p_,normal_vertex:m_,normalmap_pars_fragment:g_,clearcoat_normal_fragment_begin:__,clearcoat_normal_fragment_maps:x_,clearcoat_pars_fragment:v_,iridescence_pars_fragment:y_,opaque_fragment:M_,packing:S_,premultiplied_alpha_fragment:b_,project_vertex:w_,dithering_fragment:E_,dithering_pars_fragment:T_,roughnessmap_fragment:A_,roughnessmap_pars_fragment:R_,shadowmap_pars_fragment:C_,shadowmap_pars_vertex:P_,shadowmap_vertex:I_,shadowmask_pars_fragment:L_,skinbase_vertex:D_,skinning_pars_vertex:N_,skinning_vertex:U_,skinnormal_vertex:F_,specularmap_fragment:O_,specularmap_pars_fragment:B_,tonemapping_fragment:k_,tonemapping_pars_fragment:z_,transmission_fragment:H_,transmission_pars_fragment:G_,uv_pars_fragment:V_,uv_pars_vertex:W_,uv_vertex:X_,worldpos_vertex:q_,background_vert:$_,background_frag:Y_,backgroundCube_vert:K_,backgroundCube_frag:Z_,cube_vert:J_,cube_frag:Q_,depth_vert:j_,depth_frag:tx,distance_vert:ex,distance_frag:nx,equirect_vert:ix,equirect_frag:sx,linedashed_vert:rx,linedashed_frag:ox,meshbasic_vert:ax,meshbasic_frag:lx,meshlambert_vert:cx,meshlambert_frag:hx,meshmatcap_vert:ux,meshmatcap_frag:fx,meshnormal_vert:dx,meshnormal_frag:px,meshphong_vert:mx,meshphong_frag:gx,meshphysical_vert:_x,meshphysical_frag:xx,meshtoon_vert:vx,meshtoon_frag:yx,points_vert:Mx,points_frag:Sx,shadow_vert:bx,shadow_frag:wx,sprite_vert:Ex,sprite_frag:Tx},Dt={common:{diffuse:{value:new me(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new oe},alphaMap:{value:null},alphaMapTransform:{value:new oe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new oe}},envmap:{envMap:{value:null},envMapRotation:{value:new oe},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new oe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new oe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new oe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new oe},normalScale:{value:new yt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new oe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new oe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new oe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new oe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new me(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new me(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new oe},alphaTest:{value:0},uvTransform:{value:new oe}},sprite:{diffuse:{value:new me(16777215)},opacity:{value:1},center:{value:new yt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new oe},alphaMap:{value:null},alphaMapTransform:{value:new oe},alphaTest:{value:0}}},Ii={basic:{uniforms:Pn([Dt.common,Dt.specularmap,Dt.envmap,Dt.aomap,Dt.lightmap,Dt.fog]),vertexShader:ye.meshbasic_vert,fragmentShader:ye.meshbasic_frag},lambert:{uniforms:Pn([Dt.common,Dt.specularmap,Dt.envmap,Dt.aomap,Dt.lightmap,Dt.emissivemap,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.fog,Dt.lights,{emissive:{value:new me(0)},envMapIntensity:{value:1}}]),vertexShader:ye.meshlambert_vert,fragmentShader:ye.meshlambert_frag},phong:{uniforms:Pn([Dt.common,Dt.specularmap,Dt.envmap,Dt.aomap,Dt.lightmap,Dt.emissivemap,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.fog,Dt.lights,{emissive:{value:new me(0)},specular:{value:new me(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ye.meshphong_vert,fragmentShader:ye.meshphong_frag},standard:{uniforms:Pn([Dt.common,Dt.envmap,Dt.aomap,Dt.lightmap,Dt.emissivemap,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.roughnessmap,Dt.metalnessmap,Dt.fog,Dt.lights,{emissive:{value:new me(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ye.meshphysical_vert,fragmentShader:ye.meshphysical_frag},toon:{uniforms:Pn([Dt.common,Dt.aomap,Dt.lightmap,Dt.emissivemap,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.gradientmap,Dt.fog,Dt.lights,{emissive:{value:new me(0)}}]),vertexShader:ye.meshtoon_vert,fragmentShader:ye.meshtoon_frag},matcap:{uniforms:Pn([Dt.common,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.fog,{matcap:{value:null}}]),vertexShader:ye.meshmatcap_vert,fragmentShader:ye.meshmatcap_frag},points:{uniforms:Pn([Dt.points,Dt.fog]),vertexShader:ye.points_vert,fragmentShader:ye.points_frag},dashed:{uniforms:Pn([Dt.common,Dt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ye.linedashed_vert,fragmentShader:ye.linedashed_frag},depth:{uniforms:Pn([Dt.common,Dt.displacementmap]),vertexShader:ye.depth_vert,fragmentShader:ye.depth_frag},normal:{uniforms:Pn([Dt.common,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,{opacity:{value:1}}]),vertexShader:ye.meshnormal_vert,fragmentShader:ye.meshnormal_frag},sprite:{uniforms:Pn([Dt.sprite,Dt.fog]),vertexShader:ye.sprite_vert,fragmentShader:ye.sprite_frag},background:{uniforms:{uvTransform:{value:new oe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ye.background_vert,fragmentShader:ye.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new oe}},vertexShader:ye.backgroundCube_vert,fragmentShader:ye.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ye.cube_vert,fragmentShader:ye.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ye.equirect_vert,fragmentShader:ye.equirect_frag},distance:{uniforms:Pn([Dt.common,Dt.displacementmap,{referencePosition:{value:new V},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ye.distance_vert,fragmentShader:ye.distance_frag},shadow:{uniforms:Pn([Dt.lights,Dt.fog,{color:{value:new me(0)},opacity:{value:1}}]),vertexShader:ye.shadow_vert,fragmentShader:ye.shadow_frag}};Ii.physical={uniforms:Pn([Ii.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new oe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new oe},clearcoatNormalScale:{value:new yt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new oe},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new oe},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new oe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new oe},sheen:{value:0},sheenColor:{value:new me(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new oe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new oe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new oe},transmissionSamplerSize:{value:new yt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new oe},attenuationDistance:{value:0},attenuationColor:{value:new me(0)},specularColor:{value:new me(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new oe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new oe},anisotropyVector:{value:new yt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new oe}}]),vertexShader:ye.meshphysical_vert,fragmentShader:ye.meshphysical_frag};var Mc={r:0,b:0,g:0},Ax=new De,dp=new oe;dp.set(-1,0,0,0,1,0,0,0,1);function Rx(i,t,e,n,s,r){let o=new me(0),a=s===!0?0:1,l,c,u=null,f=0,h=null;function d(x){let E=x.isScene===!0?x.background:null;if(E&&E.isTexture){let S=x.backgroundBlurriness>0;E=t.get(E,S)}return E}function _(x){let E=!1,S=d(x);S===null?m(o,a):S&&S.isColor&&(m(S,1),E=!0);let P=i.xr.getEnvironmentBlendMode();P==="additive"?e.buffers.color.setClear(0,0,0,1,r):P==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||E)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function y(x,E){let S=d(E);S&&S.isCubeTexture?(c===void 0&&(c=new Pe(new Ai(1,1,1),new Ri({name:"BackgroundCubeMaterial",uniforms:Js(Ii.backgroundCube.uniforms),vertexShader:Ii.backgroundCube.vertexShader,fragmentShader:Ii.backgroundCube.fragmentShader,side:Mn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(P,R,p){this.matrixWorld.copyPosition(p.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=S,c.material.uniforms.backgroundBlurriness.value=E.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Ax.makeRotationFromEuler(E.backgroundRotation)).transpose(),S.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(dp),c.material.toneMapped=Ae.getTransfer(S.colorSpace)!==Be,(u!==S||f!==S.version||h!==i.toneMapping)&&(c.material.needsUpdate=!0,u=S,f=S.version,h=i.toneMapping),c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null)):S&&S.isTexture&&(l===void 0&&(l=new Pe(new ai(2,2),new Ri({name:"BackgroundMaterial",uniforms:Js(Ii.background.uniforms),vertexShader:Ii.background.vertexShader,fragmentShader:Ii.background.fragmentShader,side:vs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=S,l.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,l.material.toneMapped=Ae.getTransfer(S.colorSpace)!==Be,S.matrixAutoUpdate===!0&&S.updateMatrix(),l.material.uniforms.uvTransform.value.copy(S.matrix),(u!==S||f!==S.version||h!==i.toneMapping)&&(l.material.needsUpdate=!0,u=S,f=S.version,h=i.toneMapping),l.layers.enableAll(),x.unshift(l,l.geometry,l.material,0,0,null))}function m(x,E){x.getRGB(Mc,fu(i)),e.buffers.color.setClear(Mc.r,Mc.g,Mc.b,E,r)}function g(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(x,E=1){o.set(x),a=E,m(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(x){a=x,m(o,a)},render:_,addToRenderList:y,dispose:g}}function Cx(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=h(null),r=s,o=!1;function a(C,F,X,I,B){let z=!1,N=f(C,I,X,F);r!==N&&(r=N,c(r.object)),z=d(C,I,X,B),z&&_(C,I,X,B),B!==null&&t.update(B,i.ELEMENT_ARRAY_BUFFER),(z||o)&&(o=!1,S(C,F,X,I),B!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(B).buffer))}function l(){return i.createVertexArray()}function c(C){return i.bindVertexArray(C)}function u(C){return i.deleteVertexArray(C)}function f(C,F,X,I){let B=I.wireframe===!0,z=n[F.id];z===void 0&&(z={},n[F.id]=z);let N=C.isInstancedMesh===!0?C.id:0,J=z[N];J===void 0&&(J={},z[N]=J);let K=J[X.id];K===void 0&&(K={},J[X.id]=K);let nt=K[B];return nt===void 0&&(nt=h(l()),K[B]=nt),nt}function h(C){let F=[],X=[],I=[];for(let B=0;B<e;B++)F[B]=0,X[B]=0,I[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:X,attributeDivisors:I,object:C,attributes:{},index:null}}function d(C,F,X,I){let B=r.attributes,z=F.attributes,N=0,J=X.getAttributes();for(let K in J)if(J[K].location>=0){let ut=B[K],Lt=z[K];if(Lt===void 0&&(K==="instanceMatrix"&&C.instanceMatrix&&(Lt=C.instanceMatrix),K==="instanceColor"&&C.instanceColor&&(Lt=C.instanceColor)),ut===void 0||ut.attribute!==Lt||Lt&&ut.data!==Lt.data)return!0;N++}return r.attributesNum!==N||r.index!==I}function _(C,F,X,I){let B={},z=F.attributes,N=0,J=X.getAttributes();for(let K in J)if(J[K].location>=0){let ut=z[K];ut===void 0&&(K==="instanceMatrix"&&C.instanceMatrix&&(ut=C.instanceMatrix),K==="instanceColor"&&C.instanceColor&&(ut=C.instanceColor));let Lt={};Lt.attribute=ut,ut&&ut.data&&(Lt.data=ut.data),B[K]=Lt,N++}r.attributes=B,r.attributesNum=N,r.index=I}function y(){let C=r.newAttributes;for(let F=0,X=C.length;F<X;F++)C[F]=0}function m(C){g(C,0)}function g(C,F){let X=r.newAttributes,I=r.enabledAttributes,B=r.attributeDivisors;X[C]=1,I[C]===0&&(i.enableVertexAttribArray(C),I[C]=1),B[C]!==F&&(i.vertexAttribDivisor(C,F),B[C]=F)}function x(){let C=r.newAttributes,F=r.enabledAttributes;for(let X=0,I=F.length;X<I;X++)F[X]!==C[X]&&(i.disableVertexAttribArray(X),F[X]=0)}function E(C,F,X,I,B,z,N){N===!0?i.vertexAttribIPointer(C,F,X,B,z):i.vertexAttribPointer(C,F,X,I,B,z)}function S(C,F,X,I){y();let B=I.attributes,z=X.getAttributes(),N=F.defaultAttributeValues;for(let J in z){let K=z[J];if(K.location>=0){let nt=B[J];if(nt===void 0&&(J==="instanceMatrix"&&C.instanceMatrix&&(nt=C.instanceMatrix),J==="instanceColor"&&C.instanceColor&&(nt=C.instanceColor)),nt!==void 0){let ut=nt.normalized,Lt=nt.itemSize,Ot=t.get(nt);if(Ot===void 0)continue;let it=Ot.buffer,Rt=Ot.type,Pt=Ot.bytesPerElement,Wt=Rt===i.INT||Rt===i.UNSIGNED_INT||nt.gpuType===Bl;if(nt.isInterleavedBufferAttribute){let It=nt.data,qt=It.isInterleavedBuffer===!0?It.stride:It.itemSize,Ue=nt.offset;if(It.isInstancedInterleavedBuffer||It.isInstancedBufferAttribute){for(let Nt=0;Nt<K.locationSize;Nt++)g(K.location+Nt,It.meshPerAttribute);C.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=It.meshPerAttribute*It.count)}else for(let Nt=0;Nt<K.locationSize;Nt++)m(K.location+Nt);i.bindBuffer(i.ARRAY_BUFFER,it);for(let Nt=0;Nt<K.locationSize;Nt++)E(K.location+Nt,Lt/K.locationSize,Rt,ut,qt*Pt,(Ue+Lt/K.locationSize*Nt)*Pt,Wt)}else{if(nt.isInstancedBufferAttribute){for(let It=0;It<K.locationSize;It++)g(K.location+It,nt.meshPerAttribute);C.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=nt.meshPerAttribute*nt.count)}else for(let It=0;It<K.locationSize;It++)m(K.location+It);i.bindBuffer(i.ARRAY_BUFFER,it);for(let It=0;It<K.locationSize;It++)E(K.location+It,Lt/K.locationSize,Rt,ut,Lt*Pt,Lt/K.locationSize*It*Pt,Wt)}}else if(N!==void 0){let ut=N[J];if(ut!==void 0)switch(ut.length){case 2:i.vertexAttrib2fv(K.location,ut);break;case 3:i.vertexAttrib3fv(K.location,ut);break;case 4:i.vertexAttrib4fv(K.location,ut);break;default:i.vertexAttrib1fv(K.location,ut)}}}}x()}function P(){T();for(let C in n){let F=n[C];for(let X in F){let I=F[X];for(let B in I){let z=I[B];for(let N in z)u(z[N].object),delete z[N];delete I[B]}}delete n[C]}}function R(C){if(n[C.id]===void 0)return;let F=n[C.id];for(let X in F){let I=F[X];for(let B in I){let z=I[B];for(let N in z)u(z[N].object),delete z[N];delete I[B]}}delete n[C.id]}function p(C){for(let F in n){let X=n[F];for(let I in X){let B=X[I];if(B[C.id]===void 0)continue;let z=B[C.id];for(let N in z)u(z[N].object),delete z[N];delete B[C.id]}}}function v(C){for(let F in n){let X=n[F],I=C.isInstancedMesh===!0?C.id:0,B=X[I];if(B!==void 0){for(let z in B){let N=B[z];for(let J in N)u(N[J].object),delete N[J];delete B[z]}delete X[I],Object.keys(X).length===0&&delete n[F]}}}function T(){w(),o=!0,r!==s&&(r=s,c(r.object))}function w(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:T,resetDefaultState:w,dispose:P,releaseStatesOfGeometry:R,releaseStatesOfObject:v,releaseStatesOfProgram:p,initAttributes:y,enableAttribute:m,disableUnusedAttributes:x}}function Px(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function o(l,c,u){u!==0&&(i.drawArraysInstanced(n,l,c,u),e.update(c,n,u))}function a(l,c,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,u);let h=0;for(let d=0;d<u;d++)h+=c[d];e.update(h,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function Ix(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let p=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(p.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(p){return!(p!==vi&&n.convert(p)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(p){let v=p===xi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(p!==zn&&p!==li&&!v&&n.convert(p)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(p){if(p==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";p="mediump"}return p==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",u=l(c);u!==c&&(ee("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),h=e.logarithmicDepthBuffer===!0&&f===!1;e.reversedDepthBuffer===!0&&f===!1&&ee("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&f===!0&&ee("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),x=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),E=i.getParameter(i.MAX_VARYING_VECTORS),S=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),P=i.getParameter(i.MAX_SAMPLES),R=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:_,maxTextureSize:y,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:x,maxVaryings:E,maxFragmentUniforms:S,maxSamples:P,samples:R}}function Lx(i){let t=this,e=null,n=0,s=!1,r=!1,o=new Yn,a=new oe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,h){let d=f.length!==0||h||n!==0||s;return s=h,n=f.length,d},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,h){e=u(f,h,0)},this.setState=function(f,h,d){let _=f.clippingPlanes,y=f.clipIntersection,m=f.clipShadows,g=i.get(f);if(!s||_===null||_.length===0||r&&!m)r?u(null):c();else{let x=r?0:n,E=x*4,S=g.clippingState||null;l.value=S,S=u(_,h,E,d);for(let P=0;P!==E;++P)S[P]=e[P];g.clippingState=S,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=x}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(f,h,d,_){let y=f!==null?f.length:0,m=null;if(y!==0){if(m=l.value,_!==!0||m===null){let g=d+y*4,x=h.matrixWorldInverse;a.getNormalMatrix(x),(m===null||m.length<g)&&(m=new Float32Array(g));for(let E=0,S=d;E!==y;++E,S+=4)o.copy(f[E]).applyMatrix4(x,a),o.normal.toArray(m,S),m[S+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=y,t.numIntersection=0,m}}var oa=class extends Kn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new To(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ai(5,5,5),r=new Ri({name:"CubemapFromEquirect",uniforms:Js(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Mn,blending:$s});r.uniforms.tEquirect.value=e;let o=new Pe(s,r),a=e.minFilter;return e.minFilter===Yi&&(e.minFilter=Un),new Ir(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},Xd=256,Dx=3,Nx=20,pp=256,mp=16,Ux=3,Fx=new V,Ox=new me,Br=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Ir(1,10,null),this._boxMesh=new Pe(new Ai(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=Fx}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),u=this._getSourceTarget(!0);e>0&&(u.texture.mipmapsAutoUpdate=!1);let f=l.autoClear,h=l.autoClearColor,d=l.autoClearDepth,_=l.autoClearStencil,y=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,y===null&&(t.background=l.getClearColor(Ox));let m=new Ir(n,s,u);return m.position.copy(a),m.update(l,t),l.autoClear=f,l.autoClearColor=h,l.autoClearDepth=d,l.autoClearStencil=_,t.background=y,e>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Yd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=$d(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Xd,Fd(t))}_fromTexture(t,e){t.mapping===Ks||t.mapping===Nr?this._setSize(t.image.length===0?Xd:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=qd(t,!1,!1),n=Math.log2(t)-Dx;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=qd(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===Ks||t.mapping===Nr?(this._cubemapMaterial===null&&(this._cubemapMaterial=Yd()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=$d()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Bx(),this._integrationMaterial=kx());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/mp);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-Ux)r.roughness.value=a,this._renderCube(t,o,this._integrationMaterial);else{let l=a>0?Math.log2(e)+.5*Math.log2(6/(pp*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._renderCube(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=zx());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(t,0,n),s.envMap.value=t.texture,this._renderCube(r,0,n)}};function qd(i,t,e){return new oa(i,{minFilter:Yi,generateMipmaps:t,type:xi,colorSpace:go,depthBuffer:e})}function aa(i,t,e){return new Ri({name:i,uniforms:t,vertexShader:ye.cube_vert,fragmentShader:e,side:Mn,blending:$s,depthTest:!1,depthWrite:!1})}function Bx(){return aa("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${pp}u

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
	`)}function kx(){return aa("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:mp}},`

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
	`)}function zx(){return aa("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Nx}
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
	`)}function $d(){return aa("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Yd(){return aa("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Hx(i){let t=new WeakMap,e=new WeakMap,n=null;function s(h,d=!1){return h==null?null:d?o(h):r(h)}function r(h){if(h&&h.isTexture){let d=h.mapping;if(d===Ul||d===Fl)if(t.has(h)){let _=t.get(h).texture;return a(_,h.mapping)}else{let _=h.image;if(_&&_.height>0){let y=new oa(_.height);return y.fromEquirectangularTexture(i,h),t.set(h,y),h.addEventListener("dispose",c),a(y.texture,h.mapping)}else return null}}return h}function o(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){let d=h.mapping,_=d===Ul||d===Fl,y=d===Ks||d===Nr;if(_||y){let m=e.get(h),g=m!==void 0?m.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==g)return n===null&&(n=new Br(i)),m=_?n.fromEquirectangular(h,m):n.fromCubemap(h,m),m.texture.pmremVersion=h.pmremVersion,e.set(h,m),m.texture;if(m!==void 0)return m.texture;{let x=h.image;return _&&x&&x.height>0||y&&x&&l(x)?(n===null&&(n=new Br(i)),m=_?n.fromEquirectangular(h):n.fromCubemap(h),m.texture.pmremVersion=h.pmremVersion,e.set(h,m),h.addEventListener("dispose",u),m.texture):null}}}return h}function a(h,d){return d===Ul?h.mapping=Ks:d===Fl&&(h.mapping=Nr),h}function l(h){let d=0,_=6;for(let y=0;y<_;y++)h[y]!==void 0&&d++;return d===_}function c(h){let d=h.target;d.removeEventListener("dispose",c);let _=t.get(d);_!==void 0&&(t.delete(d),_.dispose())}function u(h){let d=h.target;d.removeEventListener("dispose",u);let _=e.get(d);_!==void 0&&(e.delete(d),_.dispose())}function f(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:f}}function Gx(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&uo("WebGLRenderer: "+n+" extension not supported."),s}}}function Vx(i,t,e,n){let s={},r=new WeakMap,o=new FinalizationRegistry(_=>delete s[_]);function a(_){l(_.target)}function l(_){_.index!==null&&t.remove(_.index);for(let m in _.attributes)t.remove(_.attributes[m]);_.removeEventListener("dispose",a),delete s[_.id],o.unregister(_);let y=r.get(_);y&&(t.remove(y),r.delete(_)),n.releaseStatesOfGeometry(_),_.isInstancedBufferGeometry===!0&&delete _._maxInstanceCount,e.memory.geometries--}function c(_,y){return s[y.id]!==void 0||(y.addEventListener("dispose",a),s[y.id]=new WeakRef(y),o.register(y,y.id,y),e.memory.geometries++),y}function u(_){let y=_.attributes;for(let m in y)t.update(y[m],i.ARRAY_BUFFER)}function f(_){let y=_.index,m=_.attributes.position,g=0;if(m===void 0)return;let x=y!==null?y.array.length:m.array.length/3-1,E=m.count>=65535?So:Mo,S=new E(Math.ceil(x/3)*6,1),P=S.array;if(y!==null){let p=y.array;g=y.version;for(let v=0,T=0;v<x;v+=3){let w=p[v+0],C=p[v+1],F=p[v+2];P[T++]=w,P[T++]=C,P[T++]=C,P[T++]=F,P[T++]=F,P[T++]=w}}else{g=m.version;for(let p=0,v=0;p<x;p+=3){let T=p+0,w=p+1,C=p+2;P[v++]=T,P[v++]=w,P[v++]=w,P[v++]=C,P[v++]=C,P[v++]=T}}S.version=g;let R=r.get(_);R&&t.remove(R),r.set(_,S)}function h(_){let y=r.get(_);if(y){let m=_.index;m!==null&&y.version<m.version&&f(_)}else f(_);return r.get(_)}function d(){for(let _ in s){let y=s[_].deref();y!==void 0&&l(y)}}return{get:c,update:u,getWireframeAttribute:h,dispose:d}}function Wx(i,t,e){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,h){i.drawElements(n,h,r,f*o),e.update(h,n,1)}function c(f,h,d){d!==0&&(i.drawElementsInstanced(n,h,r,f*o,d),e.update(h,n,d))}function u(f,h,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,h,0,r,f,0,d);let y=0;for(let m=0;m<d;m++)y+=h[m];e.update(y,n,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function Xx(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:ne("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function qx(i,t,e){let n=new WeakMap,s=new $e;function r(o,a,l){let c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=u!==void 0?u.length:0,h=n.get(a);if(h===void 0||h.count!==f){let T=function(){p.dispose(),n.delete(a),a.removeEventListener("dispose",T)};h!==void 0&&h.texture.dispose();let d=a.morphAttributes.position!==void 0,_=a.morphAttributes.normal!==void 0,y=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],x=a.morphAttributes.color||[],E=0;d===!0&&(E=1),_===!0&&(E=2),y===!0&&(E=3);let S=a.attributes.position.count*E,P=1;S>t.maxTextureSize&&(P=Math.ceil(S/t.maxTextureSize),S=t.maxTextureSize);let R=new Float32Array(S*P*4*f),p=new vo(R,S,P,f);p.type=li,p.needsUpdate=!0;let v=E*4;for(let w=0;w<f;w++){let C=m[w],F=g[w],X=x[w],I=S*P*4*w;for(let B=0;B<C.count;B++){let z=B*v;d===!0&&(s.fromBufferAttribute(C,B),R[I+z+0]=s.x,R[I+z+1]=s.y,R[I+z+2]=s.z,R[I+z+3]=0),_===!0&&(s.fromBufferAttribute(F,B),R[I+z+4]=s.x,R[I+z+5]=s.y,R[I+z+6]=s.z,R[I+z+7]=0),y===!0&&(s.fromBufferAttribute(X,B),R[I+z+8]=s.x,R[I+z+9]=s.y,R[I+z+10]=s.z,R[I+z+11]=X.itemSize===4?s.w:1)}}h={count:f,texture:p,size:new yt(S,P)},n.set(a,h),a.addEventListener("dispose",T)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let d=0;for(let y=0;y<c.length;y++)d+=c[y];let _=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",_),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",h.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",h.size)}return{update:r}}function $x(i,t,e,n,s){let r=new WeakMap;function o(c){let u=s.render.frame,f=c.geometry,h=t.get(c,f);if(r.get(h)!==u&&(t.update(h),r.set(h,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==u&&(d.update(),r.set(d,u))}return h}function a(){r=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),n.releaseStatesOfObject(u),e.remove(u.instanceMatrix),u.instanceColor!==null&&e.remove(u.instanceColor)}return{update:o,dispose:a}}var Yx={[qh]:"LINEAR_TONE_MAPPING",[$h]:"REINHARD_TONE_MAPPING",[Yh]:"CINEON_TONE_MAPPING",[Kh]:"ACES_FILMIC_TONE_MAPPING",[Jh]:"AGX_TONE_MAPPING",[Ko]:"NEUTRAL_TONE_MAPPING",[Zh]:"CUSTOM_TONE_MAPPING"};function Kx(i,t,e,n,s,r){let o=new Kn(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,u=new Je;u.setAttribute("position",new fe([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new fe([0,2,0,0,2,0],2));let f=new vl({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new Pe(u,f),d=new Xs(-1,1,1,-1,0,1),_=null,y=null,m=!1,g,x=null,E=[],S=!1;this.setSize=function(P,R){o.setSize(P,R),a!==null&&a.setSize(P,R),l!==null&&l.setSize(P,R);for(let p=0;p<E.length;p++){let v=E[p];v.setSize&&v.setSize(P,R)}},this.setEffects=function(P){E=P,S=E.length>0&&E[0].isRenderPass===!0;let R=o.width,p=o.height;E.length>0&&a===null&&(a=new Kn(R,p,{type:xi,depthBuffer:!1,stencilBuffer:!1}),l=new Kn(R,p,{type:xi,depthBuffer:!1,stencilBuffer:!1}));let v=s===!0&&E.some(T=>T.needsDepthTexture===!0);v!==(o.depthTexture!==null)&&(v===!0&&c===null&&(c=new $i(R,p),r===!0&&(c.format=Ki,c.type=Zs)),o.dispose(),o.depthTexture=v?c:null,o.resolveDepthBuffer=v,o.storeMultisampledDepthBuffer=v);for(let T=0;T<E.length;T++){let w=E[T];w.setSize&&w.setSize(R,p),v&&w.needsDepthTexture===!0&&w.setDepthTexture&&w.setDepthTexture(c)}},this.begin=function(P,R){if(m||P.toneMapping===Ci&&E.length===0)return!1;if(x=R,R!==null){let p=R.width,v=R.height;(o.width!==p||o.height!==v)&&this.setSize(p,v)}return S===!1&&P.setRenderTarget(o),g=P.toneMapping,P.toneMapping=Ci,!0},this.hasRenderPass=function(){return S},this.end=function(P,R){P.toneMapping=g,m=!0;let p=o,v=a;for(let T=0;T<E.length;T++){let w=E[T];w.enabled!==!1&&(w.render(P,v,p,R),w.needsSwap!==!1&&(p=v,v=v===a?l:a))}if(_!==P.outputColorSpace||y!==P.toneMapping){_=P.outputColorSpace,y=P.toneMapping,f.defines={},Ae.getTransfer(_)===Be&&(f.defines.SRGB_TRANSFER="");let T=Yx[y];T&&(f.defines[T]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=p.texture,P.setRenderTarget(x),P.render(h,d),x=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),u.dispose(),f.dispose()}}var gp=new Fn,_p=new $i(1,1),xp=new Ro(1),vp=new vo,yp=new ul,Mp=new To,Kd=[],Zd=[],Jd=new Float32Array(16),Qd=new Float32Array(9),jd=new Float32Array(4);function kr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Kd[s];if(r===void 0&&(r=new Float32Array(s),Kd[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function on(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function an(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function wc(i,t){let e=Zd[t];e===void 0&&(e=new Int32Array(t),Zd[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Zx(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Jx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(on(e,t))return;i.uniform2fv(this.addr,t),an(e,t)}}function Qx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(on(e,t))return;i.uniform3fv(this.addr,t),an(e,t)}}function jx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(on(e,t))return;i.uniform4fv(this.addr,t),an(e,t)}}function tv(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(on(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),an(e,t)}else{if(on(e,n))return;jd.set(n),i.uniformMatrix2fv(this.addr,!1,jd),an(e,n)}}function ev(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(on(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),an(e,t)}else{if(on(e,n))return;Qd.set(n),i.uniformMatrix3fv(this.addr,!1,Qd),an(e,n)}}function nv(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(on(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),an(e,t)}else{if(on(e,n))return;Jd.set(n),i.uniformMatrix4fv(this.addr,!1,Jd),an(e,n)}}function iv(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function sv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(on(e,t))return;i.uniform2iv(this.addr,t),an(e,t)}}function rv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(on(e,t))return;i.uniform3iv(this.addr,t),an(e,t)}}function ov(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(on(e,t))return;i.uniform4iv(this.addr,t),an(e,t)}}function av(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function lv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(on(e,t))return;i.uniform2uiv(this.addr,t),an(e,t)}}function cv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(on(e,t))return;i.uniform3uiv(this.addr,t),an(e,t)}}function hv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(on(e,t))return;i.uniform4uiv(this.addr,t),an(e,t)}}function Ec(i){return i.version===0&&(i.compareFunction=au,i.needsUpdate=!0),i}function uv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Ec(_p):r=gp,e.setTexture2D(t||r,s)}function fv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||yp,s)}function dv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Ec(xp):r=Mp,e.setTextureCube(t||r,s)}function pv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||vp,s)}function mv(i){switch(i){case 5126:return Zx;case 35664:return Jx;case 35665:return Qx;case 35666:return jx;case 35674:return tv;case 35675:return ev;case 35676:return nv;case 5124:case 35670:return iv;case 35667:case 35671:return sv;case 35668:case 35672:return rv;case 35669:case 35673:return ov;case 5125:return av;case 36294:return lv;case 36295:return cv;case 36296:return hv;case 35678:case 36198:case 36298:case 36306:case 35682:return uv;case 35679:case 36299:case 36307:return fv;case 35680:case 36300:case 36308:case 36293:return dv;case 36289:case 36303:case 36311:case 36292:return pv}}function gv(i,t){i.uniform1fv(this.addr,t)}function _v(i,t){let e=kr(t,this.size,2);i.uniform2fv(this.addr,e)}function xv(i,t){let e=kr(t,this.size,3);i.uniform3fv(this.addr,e)}function vv(i,t){let e=kr(t,this.size,4);i.uniform4fv(this.addr,e)}function yv(i,t){let e=kr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Mv(i,t){let e=kr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Sv(i,t){let e=kr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function bv(i,t){i.uniform1iv(this.addr,t)}function wv(i,t){i.uniform2iv(this.addr,t)}function Ev(i,t){i.uniform3iv(this.addr,t)}function Tv(i,t){i.uniform4iv(this.addr,t)}function Av(i,t){i.uniform1uiv(this.addr,t)}function Rv(i,t){i.uniform2uiv(this.addr,t)}function Cv(i,t){i.uniform3uiv(this.addr,t)}function Pv(i,t){i.uniform4uiv(this.addr,t)}function Iv(i,t,e){let n=this.cache,s=t.length,r=wc(e,s);on(n,r)||(i.uniform1iv(this.addr,r),an(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=Ec(_p):o=gp;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function Lv(i,t,e){let n=this.cache,s=t.length,r=wc(e,s);on(n,r)||(i.uniform1iv(this.addr,r),an(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||yp,r[o])}function Dv(i,t,e){let n=this.cache,s=t.length,r=wc(e,s);on(n,r)||(i.uniform1iv(this.addr,r),an(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=Ec(xp):o=Mp;for(let a=0;a!==s;++a)e.setTextureCube(t[a]||o,r[a])}function Nv(i,t,e){let n=this.cache,s=t.length,r=wc(e,s);on(n,r)||(i.uniform1iv(this.addr,r),an(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||vp,r[o])}function Uv(i){switch(i){case 5126:return gv;case 35664:return _v;case 35665:return xv;case 35666:return vv;case 35674:return yv;case 35675:return Mv;case 35676:return Sv;case 5124:case 35670:return bv;case 35667:case 35671:return wv;case 35668:case 35672:return Ev;case 35669:case 35673:return Tv;case 5125:return Av;case 36294:return Rv;case 36295:return Cv;case 36296:return Pv;case 35678:case 36198:case 36298:case 36306:case 35682:return Iv;case 35679:case 36299:case 36307:return Lv;case 35680:case 36300:case 36308:case 36293:return Dv;case 36289:case 36303:case 36311:case 36292:return Nv}}var bu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=mv(e.type)}},wu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Uv(e.type)}},Eu=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},Mu=/(\w+)(\])?(\[|\.)?/g;function tp(i,t){i.seq.push(t),i.map[t.id]=t}function Fv(i,t,e){let n=i.name,s=n.length;for(Mu.lastIndex=0;;){let r=Mu.exec(n),o=Mu.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){tp(e,c===void 0?new bu(a,i,t):new wu(a,i,t));break}else{let f=e.map[a];f===void 0&&(f=new Eu(a),tp(e,f)),e=f}}}var Or=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);Fv(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function ep(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var Ov=37297,Bv=0;function kv(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var np=new oe;function zv(i){Ae._getMatrix(np,Ae.workingColorSpace,i);let t=`mat3( ${np.elements.map(e=>e.toFixed(4))} )`;switch(Ae.getTransfer(i)){case _o:return[t,"LinearTransferOETF"];case Be:return[t,"sRGBTransferOETF"];default:return ee("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function ip(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+kv(i.getShaderSource(t),a)}else return r}function Hv(i,t){let e=zv(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Gv={[qh]:"Linear",[$h]:"Reinhard",[Yh]:"Cineon",[Kh]:"ACESFilmic",[Jh]:"AgX",[Ko]:"Neutral",[Zh]:"Custom"};function Vv(i,t){let e=Gv[t];return e===void 0?(ee("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Sc=new V;function Wv(){Ae.getLuminanceCoefficients(Sc);let i=Sc.x.toFixed(4),t=Sc.y.toFixed(4),e=Sc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Xv(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ra).join(`
`)}function qv(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function $v(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function ra(i){return i!==""}function sp(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function rp(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Yv=/^[ \t]*#include +<([\w\d./]+)>/gm;function Tu(i){return i.replace(Yv,Kv)}function Kv(i,t){let e=ye[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Tu(e)}var Zv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function op(i){return i.replace(Zv,Jv)}function Jv(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function ap(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var Qv={[Yo]:"SHADOWMAP_TYPE_PCF",[Lr]:"SHADOWMAP_TYPE_VSM"};function jv(i){return Qv[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var ty={[Nr]:"ENVMAP_MODE_REFRACTION"};function ey(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":ty[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var ny={[Nl]:"ENVMAP_BLENDING_MULTIPLY",[yd]:"ENVMAP_BLENDING_MIX",[Md]:"ENVMAP_BLENDING_ADD"};function iy(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":ny[i.combine]||"ENVMAP_BLENDING_NONE"}function sy(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=jv(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=ey(e),f=iy(e),h=Xv(e),d=qv(r),_=s.createProgram(),y,m,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(y=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(ra).join(`
`),y.length>0&&(y+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(ra).join(`
`),m.length>0&&(m+=`
`)):(y=[ap(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ra).join(`
`),m=[ap(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",e.envMap?"#define "+f:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ci?"#define TONE_MAPPING":"",e.toneMapping!==Ci?ye.tonemapping_pars_fragment:"",e.toneMapping!==Ci?Vv("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ye.colorspace_pars_fragment,Hv("linearToOutputTexel",e.outputColorSpace),Wv(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ra).join(`
`)),o=Tu(o),o=sp(o,e),o=rp(o,e),a=Tu(a),a=sp(a,e),a=rp(a,e),o=op(o),a=op(a),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,y=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,m=["#define varying in",e.glslVersion===lu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===lu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let x=g+y+o,E=g+m+a,S=ep(s,s.VERTEX_SHADER,x),P=ep(s,s.FRAGMENT_SHADER,E);s.attachShader(_,S),s.attachShader(_,P),e.index0AttributeName!==void 0?s.bindAttribLocation(_,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function R(w){if(i.debug.checkShaderErrors){let C=s.getProgramInfoLog(_)||"",F=s.getShaderInfoLog(S)||"",X=s.getShaderInfoLog(P)||"",I=C.trim(),B=F.trim(),z=X.trim(),N=!0,J=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(N=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,S,P);else{let K=ip(s,S,"vertex"),nt=ip(s,P,"fragment");ne("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+w.name+`
Material Type: `+w.type+`

Program Info Log: `+I+`
`+K+`
`+nt)}else I!==""?ee("WebGLProgram: Program Info Log:",I):(B===""||z==="")&&(J=!1);J&&(w.diagnostics={runnable:N,programLog:I,vertexShader:{log:B,prefix:y},fragmentShader:{log:z,prefix:m}})}s.deleteShader(S),s.deleteShader(P),p=new Or(s,_),v=$v(s,_)}let p;this.getUniforms=function(){return p===void 0&&R(this),p};let v;this.getAttributes=function(){return v===void 0&&R(this),v};let T=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=s.getProgramParameter(_,Ov)),T},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Bv++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=S,this.fragmentShader=P,this}var ry=0,Au=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Ru(t),e.set(t,n)),n}},Ru=class{constructor(t){this.id=ry++,this.code=t,this.usedTimes=0}};function oy(i){return i===ys||i===ea||i===na}function ay(i,t,e,n,s,r){let o=new Tr,a=new Au,l=new Set,c=[],u=new Map,f=n.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(p){return l.add(p),p===0?"uv":`uv${p}`}function _(p,v,T,w,C,F){let X=w.fog,I=C.geometry,B=p.isMeshStandardMaterial||p.isMeshLambertMaterial||p.isMeshPhongMaterial?w.environment:null,z=p.isMeshStandardMaterial||p.isMeshLambertMaterial&&!p.envMap||p.isMeshPhongMaterial&&!p.envMap,N=t.get(p.envMap||B,z),J=h[p.type],K=n.precision;p.precision!==null&&(K=n.getMaxPrecision(p.precision),K!==p.precision&&ee("WebGLProgram.getParameters:",p.precision,"not supported, using",K,"instead."));let nt=I.morphAttributes.position||I.morphAttributes.normal||I.morphAttributes.color,ut=nt!==void 0?nt.length:0,Lt=0;I.morphAttributes.position!==void 0&&(Lt=1),I.morphAttributes.normal!==void 0&&(Lt=2),I.morphAttributes.color!==void 0&&(Lt=3);let Ot,it,Rt,Pt;if(J){let j=Ii[J];Ot=j.vertexShader,it=j.fragmentShader}else{Ot=p.vertexShader,it=p.fragmentShader;let j=a.getVertexShaderStage(p),ve=a.getFragmentShaderStage(p);a.update(p,j,ve),Rt=j.id,Pt=ve.id}let Wt=i.getRenderTarget(),It=i.state.buffers.depth.getReversed(),qt=C.isInstancedMesh===!0,Ue=C.isBatchedMesh===!0,Nt=!!p.map,de=!!p.matcap,_e=!!N,ht=_e&&N.isPMREMTexture===!0,Et=!!p.aoMap,Tt=!!p.lightMap,Ut=!!p.bumpMap&&p.wireframe===!1,Ct=!!p.normalMap,se=!!p.displacementMap,kt=!!p.emissiveMap,te=!!p.metalnessMap,ge=!!p.roughnessMap,Ee=p.anisotropy>0,W=p.clearcoat>0,he=p.diffuseRoughness>0,re=p.dispersion>0,Te=p.retroreflectivity>0,Mt=p.iridescence>0,Ge=p.sheen>0,Kt=p.transmission>0,Qt=Ee&&!!p.anisotropyMap,L=W&&!!p.clearcoatMap,b=W&&!!p.clearcoatNormalMap,Z=W&&!!p.clearcoatRoughnessMap,xt=he&&!!p.diffuseRoughnessMap,ot=Mt&&!!p.iridescenceMap,ft=Mt&&!!p.iridescenceThicknessMap,St=Ge&&!!p.sheenColorMap,rt=Ge&&!!p.sheenRoughnessMap,at=!!p.specularMap,bt=!!p.specularColorMap,k=!!p.specularIntensityMap,ct=Kt&&!!p.transmissionMap,st=Kt&&!!p.thicknessMap,At=!!p.gradientMap,vt=!!p.alphaMap,wt=p.alphaTest>0,Xt=!!p.alphaHash,Y=!!p.extensions,mt=Ci;p.toneMapped&&(Wt===null||Wt.isXRRenderTarget===!0)&&(mt=i.toneMapping);let Bt=ht?N.isCompressedCubeTexture?N.image[0].mipmaps:N.mipmaps:null,jt={shaderID:J,shaderType:p.type,shaderName:p.name,vertexShader:Ot,fragmentShader:it,defines:p.defines,customVertexShaderID:Rt,customFragmentShaderID:Pt,isRawShaderMaterial:p.isRawShaderMaterial===!0,glslVersion:p.glslVersion,precision:K,batching:Ue,batchingColor:Ue&&C._colorsTexture!==null,instancing:qt,instancingColor:qt&&C.instanceColor!==null,instancingMorph:qt&&C.morphTexture!==null,outputColorSpace:Wt===null?i.outputColorSpace:Wt.isXRRenderTarget===!0?Wt.texture.colorSpace:Ae.workingColorSpace,alphaToCoverage:!!p.alphaToCoverage,map:Nt,matcap:de,envMap:_e,envMapMode:_e&&N.mapping,envMapPMREM:ht,envMapMaxLod:ht?Bt.length-1:null,envMapSize:ht?Bt[0].width:null,aoMap:Et,lightMap:Tt,bumpMap:Ut,normalMap:Ct,displacementMap:se,emissiveMap:kt,normalMapObjectSpace:Ct&&p.normalMapType===wd,normalMapTangentSpace:Ct&&p.normalMapType===ia,packedNormalMap:Ct&&p.normalMapType===ia&&oy(p.normalMap.format),metalnessMap:te,roughnessMap:ge,anisotropy:Ee,anisotropyMap:Qt,clearcoat:W,clearcoatMap:L,clearcoatNormalMap:b,clearcoatRoughnessMap:Z,diffuseRoughness:he,diffuseRoughnessMap:xt,dispersion:re,retroreflection:Te,iridescence:Mt,iridescenceMap:ot,iridescenceThicknessMap:ft,sheen:Ge,sheenColorMap:St,sheenRoughnessMap:rt,specularMap:at,specularColorMap:bt,specularIntensityMap:k,transmission:Kt,transmissionMap:ct,thicknessMap:st,gradientMap:At,opaque:p.transparent===!1&&p.blending===Dr&&p.alphaToCoverage===!1,alphaMap:vt,alphaTest:wt,alphaHash:Xt,combine:p.combine,mapUv:Nt&&d(p.map.channel),aoMapUv:Et&&d(p.aoMap.channel),lightMapUv:Tt&&d(p.lightMap.channel),bumpMapUv:Ut&&d(p.bumpMap.channel),normalMapUv:Ct&&d(p.normalMap.channel),displacementMapUv:se&&d(p.displacementMap.channel),emissiveMapUv:kt&&d(p.emissiveMap.channel),metalnessMapUv:te&&d(p.metalnessMap.channel),roughnessMapUv:ge&&d(p.roughnessMap.channel),anisotropyMapUv:Qt&&d(p.anisotropyMap.channel),clearcoatMapUv:L&&d(p.clearcoatMap.channel),clearcoatNormalMapUv:b&&d(p.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Z&&d(p.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:xt&&d(p.diffuseRoughnessMap.channel),iridescenceMapUv:ot&&d(p.iridescenceMap.channel),iridescenceThicknessMapUv:ft&&d(p.iridescenceThicknessMap.channel),sheenColorMapUv:St&&d(p.sheenColorMap.channel),sheenRoughnessMapUv:rt&&d(p.sheenRoughnessMap.channel),specularMapUv:at&&d(p.specularMap.channel),specularColorMapUv:bt&&d(p.specularColorMap.channel),specularIntensityMapUv:k&&d(p.specularIntensityMap.channel),transmissionMapUv:ct&&d(p.transmissionMap.channel),thicknessMapUv:st&&d(p.thicknessMap.channel),alphaMapUv:vt&&d(p.alphaMap.channel),vertexTangents:!!I.attributes.tangent&&(Ct||Ee),vertexNormals:!!I.attributes.normal,vertexColors:p.vertexColors,vertexAlphas:p.vertexColors===!0&&!!I.attributes.color&&I.attributes.color.itemSize===4,pointsUvs:C.isPoints===!0&&!!I.attributes.uv&&(Nt||vt),fog:!!X,useFog:p.fog===!0,fogExp2:!!X&&X.isFogExp2,flatShading:p.wireframe===!1&&(p.flatShading===!0||I.attributes.normal===void 0&&Ct===!1&&(p.isMeshLambertMaterial||p.isMeshPhongMaterial||p.isMeshStandardMaterial||p.isMeshPhysicalMaterial)),sizeAttenuation:p.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:It,skinning:C.isSkinnedMesh===!0,hasPositionAttribute:I.attributes.position!==void 0,morphTargets:I.morphAttributes.position!==void 0,morphNormals:I.morphAttributes.normal!==void 0,morphColors:I.morphAttributes.color!==void 0,morphTargetsCount:ut,morphTextureStride:Lt,numSunLights:v.sun.length,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numSunLightShadows:v.sunShadowMap.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbes:v.numLightProbes,numLightProbeGrids:F.filter(j=>j.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:p.dithering,shadowMapEnabled:i.shadowMap.enabled&&T.length>0,shadowMapType:i.shadowMap.type,toneMapping:mt,decodeVideoTexture:Nt&&p.map.isVideoTexture===!0&&Ae.getTransfer(p.map.colorSpace)===Be,decodeVideoTextureEmissive:kt&&p.emissiveMap.isVideoTexture===!0&&Ae.getTransfer(p.emissiveMap.colorSpace)===Be,premultipliedAlpha:p.premultipliedAlpha,doubleSided:p.side===kn,flipSided:p.side===Mn,useDepthPacking:p.depthPacking>=0,depthPacking:p.depthPacking||0,index0AttributeName:p.index0AttributeName,extensionClipCullDistance:Y&&p.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Y&&p.extensions.multiDraw===!0||Ue)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:p.customProgramCacheKey()};return jt.vertexUv1s=l.has(1),jt.vertexUv2s=l.has(2),jt.vertexUv3s=l.has(3),l.clear(),jt}function y(p){let v=[];if(p.shaderID?v.push(p.shaderID):(v.push(p.customVertexShaderID),v.push(p.customFragmentShaderID)),p.defines!==void 0)for(let T in p.defines)v.push(T),v.push(p.defines[T]);return p.isRawShaderMaterial===!1&&(m(v,p),g(v,p),v.push(i.outputColorSpace)),v.push(p.customProgramCacheKey),v.join()}function m(p,v){p.push(v.precision),p.push(v.outputColorSpace),p.push(v.envMapMode),p.push(v.envMapPMREM),p.push(v.envMapMaxLod),p.push(v.envMapSize),p.push(v.mapUv),p.push(v.alphaMapUv),p.push(v.lightMapUv),p.push(v.aoMapUv),p.push(v.bumpMapUv),p.push(v.normalMapUv),p.push(v.displacementMapUv),p.push(v.emissiveMapUv),p.push(v.metalnessMapUv),p.push(v.roughnessMapUv),p.push(v.anisotropyMapUv),p.push(v.clearcoatMapUv),p.push(v.clearcoatNormalMapUv),p.push(v.clearcoatRoughnessMapUv),p.push(v.diffuseRoughnessMapUv),p.push(v.iridescenceMapUv),p.push(v.iridescenceThicknessMapUv),p.push(v.sheenColorMapUv),p.push(v.sheenRoughnessMapUv),p.push(v.specularMapUv),p.push(v.specularColorMapUv),p.push(v.specularIntensityMapUv),p.push(v.transmissionMapUv),p.push(v.thicknessMapUv),p.push(v.combine),p.push(v.fogExp2),p.push(v.sizeAttenuation),p.push(v.morphTargetsCount),p.push(v.numSunLights),p.push(v.numDirLights),p.push(v.numPointLights),p.push(v.numSpotLights),p.push(v.numSpotLightMaps),p.push(v.numHemiLights),p.push(v.numRectAreaLights),p.push(v.numSunLightShadows),p.push(v.numDirLightShadows),p.push(v.numPointLightShadows),p.push(v.numSpotLightShadows),p.push(v.numSpotLightShadowsWithMaps),p.push(v.numLightProbes),p.push(v.numLightProbeGrids),p.push(v.shadowMapType),p.push(v.toneMapping),p.push(v.numClippingPlanes),p.push(v.numClipIntersection),p.push(v.depthPacking)}function g(p,v){o.disableAll(),v.instancing&&o.enable(0),v.instancingColor&&o.enable(1),v.instancingMorph&&o.enable(2),v.matcap&&o.enable(3),v.envMap&&o.enable(4),v.normalMapObjectSpace&&o.enable(5),v.normalMapTangentSpace&&o.enable(6),v.clearcoat&&o.enable(7),v.iridescence&&o.enable(8),v.alphaTest&&o.enable(9),v.vertexColors&&o.enable(10),v.vertexAlphas&&o.enable(11),v.vertexUv1s&&o.enable(12),v.vertexUv2s&&o.enable(13),v.vertexUv3s&&o.enable(14),v.vertexTangents&&o.enable(15),v.anisotropy&&o.enable(16),v.alphaHash&&o.enable(17),v.batching&&o.enable(18),v.dispersion&&o.enable(19),v.retroreflection&&o.enable(24),v.diffuseRoughness&&o.enable(25),v.batchingColor&&o.enable(20),v.gradientMap&&o.enable(21),v.packedNormalMap&&o.enable(22),v.vertexNormals&&o.enable(23),p.push(o.mask),o.disableAll(),v.fog&&o.enable(0),v.useFog&&o.enable(1),v.flatShading&&o.enable(2),v.logarithmicDepthBuffer&&o.enable(3),v.reversedDepthBuffer&&o.enable(4),v.skinning&&o.enable(5),v.morphTargets&&o.enable(6),v.morphNormals&&o.enable(7),v.morphColors&&o.enable(8),v.premultipliedAlpha&&o.enable(9),v.shadowMapEnabled&&o.enable(10),v.doubleSided&&o.enable(11),v.flipSided&&o.enable(12),v.useDepthPacking&&o.enable(13),v.dithering&&o.enable(14),v.transmission&&o.enable(15),v.sheen&&o.enable(16),v.opaque&&o.enable(17),v.pointsUvs&&o.enable(18),v.decodeVideoTexture&&o.enable(19),v.decodeVideoTextureEmissive&&o.enable(20),v.alphaToCoverage&&o.enable(21),v.numLightProbeGrids>0&&o.enable(22),v.hasPositionAttribute&&o.enable(23),p.push(o.mask)}function x(p){let v=h[p.type],T;if(v){let w=Ii[v];T=Gd.clone(w.uniforms)}else T=p.uniforms;return T}function E(p,v){let T=u.get(v);return T!==void 0?++T.usedTimes:(T=new sy(i,v,p,s),c.push(T),u.set(v,T)),T}function S(p){if(--p.usedTimes===0){let v=c.indexOf(p);c[v]=c[c.length-1],c.pop(),u.delete(p.cacheKey),p.destroy()}}function P(p){a.remove(p)}function R(){a.dispose()}return{getParameters:_,getProgramCacheKey:y,getUniforms:x,acquireProgram:E,releaseProgram:S,releaseShaderCache:P,programs:c,dispose:R}}function ly(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function cy(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function lp(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function cp(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(h){let d=0;return h.isInstancedMesh&&(d+=2),h.isSkinnedMesh&&(d+=1),d}function a(h,d,_,y,m,g){let x=i[t];return x===void 0?(x={id:h.id,object:h,geometry:d,material:_,materialVariant:o(h),groupOrder:y,renderOrder:h.renderOrder,z:m,group:g},i[t]=x):(x.id=h.id,x.object=h,x.geometry=d,x.material=_,x.materialVariant=o(h),x.groupOrder=y,x.renderOrder=h.renderOrder,x.z=m,x.group=g),t++,x}function l(h,d,_,y,m,g,x){x.reversedDepth===!0&&(m=-m);let E=a(h,d,_,y,m,g);_.transmission>0?n.push(E):_.transparent===!0?s.push(E):e.push(E)}function c(h,d,_,y,m,g){let x=a(h,d,_,y,m,g);_.transmission>0?n.unshift(x):_.transparent===!0?s.unshift(x):e.unshift(x)}function u(h,d){e.length>1&&e.sort(h||cy),n.length>1&&n.sort(d||lp),s.length>1&&s.sort(d||lp)}function f(){for(let h=t,d=i.length;h<d;h++){let _=i[h];if(_.id===null)break;_.id=null,_.object=null,_.geometry=null,_.material=null,_.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:f,sort:u}}function hy(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new cp,i.set(n,[o])):s>=r.length?(o=new cp,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function uy(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new V,color:new me};break;case"SpotLight":e={position:new V,direction:new V,color:new me,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new V,color:new me,distance:0,decay:0};break;case"HemisphereLight":e={direction:new V,skyColor:new me,groundColor:new me};break;case"RectAreaLight":e={color:new me,position:new V,halfWidth:new V,halfHeight:new V};break}return i[t.id]=e,e}}}function fy(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new yt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new yt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new yt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var dy=0;function py(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function my(i){let t=new uy,e=fy(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new V);let s=new V,r=new De,o=new De;function a(c){let u=0,f=0,h=0;for(let F=0;F<9;F++)n.probe[F].set(0,0,0);let d=0,_=0,y=0,m=0,g=0,x=0,E=0,S=0,P=0,R=0,p=0,v=0,T=0,w=0;c.sort(py);for(let F=0,X=c.length;F<X;F++){let I=c[F],B=I.color,z=I.intensity,N=I.distance,J=null;if(I.shadow&&I.shadow.map&&(I.shadow.map.texture.format===ys?J=I.shadow.map.texture:J=I.shadow.map.depthTexture||I.shadow.map.texture),I.isAmbientLight)u+=B.r*z,f+=B.g*z,h+=B.b*z;else if(I.isLightProbe){for(let K=0;K<9;K++)n.probe[K].addScaledVector(I.sh.coefficients[K],z);w++}else if(I.isSunLight){let K=t.get(I);if(K.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let nt=I.shadow,ut=e.get(I);ut.shadowIntensity=nt.intensity,ut.shadowBias=nt.bias,ut.shadowNormalBias=nt.normalBias,ut.shadowRadius=nt.radius,ut.shadowMapSize.copy(nt.mapSize).multiply(nt.getFrameExtents()),n.sunShadow[_]=ut,n.sunShadowMap[_]=J;let Lt=nt.getViewportCount();for(let Ot=0;Ot<Lt;Ot++)n.sunShadowMatrix[y+Ot]=nt.getMatrix(Ot),n.sunShadowCascade[y+Ot]=nt._cascadeData[Ot];y+=Lt,_++}n.sun[d]=K,d++}else if(I.isDirectionalLight){let K=t.get(I);if(K.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let nt=I.shadow,ut=e.get(I);ut.shadowIntensity=nt.intensity,ut.shadowBias=nt.bias,ut.shadowNormalBias=nt.normalBias,ut.shadowRadius=nt.radius,ut.shadowMapSize=nt.mapSize,n.directionalShadow[m]=ut,n.directionalShadowMap[m]=J,n.directionalShadowMatrix[m]=I.shadow.matrix,P++}n.directional[m]=K,m++}else if(I.isSpotLight){let K=t.get(I);K.position.setFromMatrixPosition(I.matrixWorld),K.color.copy(B).multiplyScalar(z),K.distance=N,K.coneCos=Math.cos(I.angle),K.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),K.decay=I.decay,n.spot[x]=K;let nt=I.shadow;if(I.map&&(n.spotLightMap[v]=I.map,v++,nt.updateMatrices(I),I.castShadow&&T++),n.spotLightMatrix[x]=nt.matrix,I.castShadow){let ut=e.get(I);ut.shadowIntensity=nt.intensity,ut.shadowBias=nt.bias,ut.shadowNormalBias=nt.normalBias,ut.shadowRadius=nt.radius,ut.shadowMapSize=nt.mapSize,n.spotShadow[x]=ut,n.spotShadowMap[x]=J,p++}x++}else if(I.isRectAreaLight){let K=t.get(I);K.color.copy(B).multiplyScalar(z),K.halfWidth.set(I.width*.5,0,0),K.halfHeight.set(0,I.height*.5,0),n.rectArea[E]=K,E++}else if(I.isPointLight){let K=t.get(I);if(K.color.copy(I.color).multiplyScalar(I.intensity),K.distance=I.distance,K.decay=I.decay,I.castShadow){let nt=I.shadow,ut=e.get(I);ut.shadowIntensity=nt.intensity,ut.shadowBias=nt.bias,ut.shadowNormalBias=nt.normalBias,ut.shadowRadius=nt.radius,ut.shadowMapSize=nt.mapSize,ut.shadowCameraNear=nt.camera.near,ut.shadowCameraFar=nt.camera.far,n.pointShadow[g]=ut,n.pointShadowMap[g]=J,n.pointShadowMatrix[g]=I.shadow.matrix,R++}n.point[g]=K,g++}else if(I.isHemisphereLight){let K=t.get(I);K.skyColor.copy(I.color).multiplyScalar(z),K.groundColor.copy(I.groundColor).multiplyScalar(z),n.hemi[S]=K,S++}}E>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Dt.LTC_FLOAT_1,n.rectAreaLTC2=Dt.LTC_FLOAT_2):(n.rectAreaLTC1=Dt.LTC_HALF_1,n.rectAreaLTC2=Dt.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=f,n.ambient[2]=h;let C=n.hash;(C.sunLength!==d||C.directionalLength!==m||C.pointLength!==g||C.spotLength!==x||C.rectAreaLength!==E||C.hemiLength!==S||C.numSunShadows!==_||C.numDirectionalShadows!==P||C.numPointShadows!==R||C.numSpotShadows!==p||C.numSpotMaps!==v||C.numLightProbes!==w)&&(n.sun.length=d,n.directional.length=m,n.spot.length=x,n.rectArea.length=E,n.point.length=g,n.hemi.length=S,n.sunShadow.length=_,n.sunShadowMap.length=_,n.sunShadowMatrix.length=y,n.sunShadowCascade.length=y,n.directionalShadow.length=P,n.directionalShadowMap.length=P,n.directionalShadowMatrix.length=P,n.pointShadow.length=R,n.pointShadowMap.length=R,n.pointShadowMatrix.length=R,n.spotShadow.length=p,n.spotShadowMap.length=p,n.spotLightMatrix.length=p+v-T,n.spotLightMap.length=v,n.numSpotLightShadowsWithMaps=T,n.numLightProbes=w,C.sunLength=d,C.directionalLength=m,C.pointLength=g,C.spotLength=x,C.rectAreaLength=E,C.hemiLength=S,C.numSunShadows=_,C.numDirectionalShadows=P,C.numPointShadows=R,C.numSpotShadows=p,C.numSpotMaps=v,C.numLightProbes=w,n.version=dy++)}function l(c,u){let f=0,h=0,d=0,_=0,y=0,m=0,g=u.matrixWorldInverse;for(let x=0,E=c.length;x<E;x++){let S=c[x];if(S.isSunLight){let P=n.sun[f];P.direction.setFromMatrixPosition(S.matrixWorld),P.direction.transformDirection(g),f++}else if(S.isDirectionalLight){let P=n.directional[h];P.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),P.direction.sub(s),P.direction.transformDirection(g),h++}else if(S.isSpotLight){let P=n.spot[_];P.position.setFromMatrixPosition(S.matrixWorld),P.position.applyMatrix4(g),P.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),P.direction.sub(s),P.direction.transformDirection(g),_++}else if(S.isRectAreaLight){let P=n.rectArea[y];P.position.setFromMatrixPosition(S.matrixWorld),P.position.applyMatrix4(g),o.identity(),r.copy(S.matrixWorld),r.premultiply(g),o.extractRotation(r),P.halfWidth.set(S.width*.5,0,0),P.halfHeight.set(0,S.height*.5,0),P.halfWidth.applyMatrix4(o),P.halfHeight.applyMatrix4(o),y++}else if(S.isPointLight){let P=n.point[d];P.position.setFromMatrixPosition(S.matrixWorld),P.position.applyMatrix4(g),d++}else if(S.isHemisphereLight){let P=n.hemi[m];P.direction.setFromMatrixPosition(S.matrixWorld),P.direction.transformDirection(g),m++}}}return{setup:a,setupView:l,state:n}}function hp(i){let t=new my(i),e=[],n=[],s=[];function r(f){u.camera=f,e.length=0,n.length=0,s.length=0}function o(f){f.isLightProbeGrid?s.push(f):e.push(f)}function a(f){n.push(f)}function l(){t.setup(e),s.sort((f,h)=>f.priority-h.priority||f.id-h.id)}function c(f){t.setupView(e,f)}let u={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function gy(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new hp(i),t.set(s,[a])):r>=o.length?(a=new hp(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var _y=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,xy=`uniform sampler2D shadow_pass;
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
}`,vy=[new V(1,0,0),new V(-1,0,0),new V(0,1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1)],yy=[new V(0,-1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1),new V(0,-1,0),new V(0,-1,0)],up=new De,sa=new V,Su=new V;function My(i,t,e){let n=new fs,s=new yt,r=new yt,o=new $e,a=new yl,l=new Ml,c={},u=e.maxTextureSize,f={[vs]:Mn,[Mn]:vs,[kn]:kn},h=new Ri({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new yt},radius:{value:4}},vertexShader:_y,fragmentShader:xy}),d=h.clone();d.defines.HORIZONTAL_PASS=1;let _=new Je;_.setAttribute("position",new yn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new Pe(_,h),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Yo;let g=this.type;this.render=function(R,p,v){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||R.length===0)return;this.type===ed&&(ee("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Yo);let T=i.getRenderTarget(),w=i.getActiveCubeFace(),C=i.getActiveMipmapLevel(),F=i.state;F.setBlending($s),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);let X=g!==this.type;X&&p.traverse(function(I){I.material&&(Array.isArray(I.material)?I.material.forEach(B=>B.needsUpdate=!0):I.material.needsUpdate=!0)});for(let I=0,B=R.length;I<B;I++){let z=R[I],N=z.shadow;if(N===void 0){ee("WebGLShadowMap:",z,"has no shadow.");continue}if(N.autoUpdate===!1&&N.needsUpdate===!1)continue;s.copy(N.mapSize);let J=N.getFrameExtents();s.multiply(J),r.copy(N.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/J.x),s.x=r.x*J.x,N.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/J.y),s.y=r.y*J.y,N.mapSize.y=r.y));let K=i.state.buffers.depth.getReversed();if(N.camera._reversedDepth=K,N.map===null||X===!0){if(N.map!==null&&(N.map.depthTexture!==null&&(N.map.depthTexture.dispose(),N.map.depthTexture=null),N.map.dispose()),this.type===Lr){if(z.isPointLight){ee("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}N.map=new Kn(s.x,s.y,{format:ys,type:xi,minFilter:Un,magFilter:Un,generateMipmaps:!1}),N.map.texture.name=z.name+".shadowMap",N.map.depthTexture=new $i(s.x,s.y,li),N.map.depthTexture.name=z.name+".shadowMapDepth",N.map.depthTexture.format=Wi,N.map.depthTexture.compareFunction=null,N.map.depthTexture.minFilter=pn,N.map.depthTexture.magFilter=pn}else z.isPointLight?(N.map=new oa(s.x),N.map.depthTexture=new Ro(s.x,_i)):(N.map=new Kn(s.x,s.y),N.map.depthTexture=new $i(s.x,s.y,_i)),N.map.depthTexture.name=z.name+".shadowMap",N.map.depthTexture.format=Wi,this.type===Yo?(N.map.depthTexture.compareFunction=K?ou:ru,N.map.depthTexture.minFilter=Un,N.map.depthTexture.magFilter=Un):(N.map.depthTexture.compareFunction=null,N.map.depthTexture.minFilter=pn,N.map.depthTexture.magFilter=pn);N.camera.updateProjectionMatrix()}N.map.isWebGLCubeRenderTarget!==!0&&(N.map.width!==s.x||N.map.height!==s.y)&&N.map.setSize(s.x,s.y);let nt=N.map.isWebGLCubeRenderTarget?6:N.getViewportCount();z.isPointLight!==!0&&N.updateMatrices(z,v);let ut=(N.camera.layers.mask&4294967294)!==0?N.camera.layers:v.layers;for(let Lt=0;Lt<nt;Lt++){let Ot=N.getCamera(Lt);if(z.isPointLight){let it=N.camera,Rt=N.matrix,Pt=z.distance||it.far;Pt!==it.far&&(it.far=Pt,it.updateProjectionMatrix()),sa.setFromMatrixPosition(z.matrixWorld),it.position.copy(sa),Su.copy(it.position),Su.add(vy[Lt]),it.up.copy(yy[Lt]),it.lookAt(Su),it.updateMatrixWorld(),Rt.makeTranslation(-sa.x,-sa.y,-sa.z),up.multiplyMatrices(it.projectionMatrix,it.matrixWorldInverse),N._frustum.setFromProjectionMatrix(up,it.coordinateSystem,it.reversedDepth)}if(N.map.isWebGLCubeRenderTarget)i.setRenderTarget(N.map,Lt),i.clear();else{Lt===0&&(i.setRenderTarget(N.map),i.clear());let it=N.getViewport(Lt);o.set(r.x*it.x,r.y*it.y,r.x*it.z,r.y*it.w),F.viewport(o)}n=N.getFrustum(Lt),S(p,v,Ot,z,ut,this.type)}N.isPointLightShadow!==!0&&this.type===Lr&&x(N,v),N.needsUpdate=!1}g=this.type,m.needsUpdate=!1,i.setRenderTarget(T,w,C)};function x(R,p){let v=t.update(y);h.defines.VSM_SAMPLES!==R.blurSamples&&(h.defines.VSM_SAMPLES=R.blurSamples,d.defines.VSM_SAMPLES=R.blurSamples,h.needsUpdate=!0,d.needsUpdate=!0),R.mapPass===null?R.mapPass=new Kn(s.x,s.y,{format:ys,type:xi}):(R.mapPass.width!==R.map.width||R.mapPass.height!==R.map.height)&&R.mapPass.setSize(R.map.width,R.map.height),h.uniforms.shadow_pass.value=R.map.depthTexture,h.uniforms.resolution.value.set(R.map.width,R.map.height),h.uniforms.radius.value=R.radius,i.setRenderTarget(R.mapPass),i.clear(),i.renderBufferDirect(p,null,v,h,y,null),d.uniforms.shadow_pass.value=R.mapPass.texture,d.uniforms.resolution.value.set(R.map.width,R.map.height),d.uniforms.radius.value=R.radius,i.setRenderTarget(R.map),i.clear(),i.renderBufferDirect(p,null,v,d,y,null)}function E(R,p,v,T){let w=null,C=v.isPointLight===!0?R.customDistanceMaterial:R.customDepthMaterial;if(C!==void 0)w=C;else if(w=v.isPointLight===!0?l:a,i.localClippingEnabled&&p.clipShadows===!0&&Array.isArray(p.clippingPlanes)&&p.clippingPlanes.length!==0||p.displacementMap&&p.displacementScale!==0||p.alphaMap&&p.alphaTest>0||p.map&&p.alphaTest>0||p.alphaToCoverage===!0){let F=w.uuid,X=p.uuid,I=c[F];I===void 0&&(I={},c[F]=I);let B=I[X];B===void 0&&(B=w.clone(),I[X]=B,p.addEventListener("dispose",P)),w=B}if(w.visible=p.visible,w.wireframe=p.wireframe,T===Lr?w.side=p.shadowSide!==null?p.shadowSide:p.side:w.side=p.shadowSide!==null?p.shadowSide:f[p.side],w.alphaMap=p.alphaMap,w.alphaTest=p.alphaToCoverage===!0?.5:p.alphaTest,w.map=p.map,w.clipShadows=p.clipShadows,w.clippingPlanes=p.clippingPlanes,w.clipIntersection=p.clipIntersection,w.displacementMap=p.displacementMap,w.displacementScale=p.displacementScale,w.displacementBias=p.displacementBias,w.wireframeLinewidth=p.wireframeLinewidth,w.linewidth=p.linewidth,v.isPointLight===!0&&w.isMeshDistanceMaterial===!0){let F=i.properties.get(w);F.light=v}return w}function S(R,p,v,T,w,C){if(R.visible===!1)return;if(R.layers.test(w)&&(R.isMesh||R.isLine||R.isPoints)&&(R.castShadow||R.receiveShadow&&C===Lr)&&(!R.frustumCulled||R.intersectsFrustum(n))){R.modelViewMatrix.multiplyMatrices(v.matrixWorldInverse,R.matrixWorld);let I=t.update(R),B=R.material;if(Array.isArray(B)){let z=I.groups;for(let N=0,J=z.length;N<J;N++){let K=z[N],nt=B[K.materialIndex];if(nt&&nt.visible){let ut=E(R,nt,T,C);R.onBeforeShadow(i,R,p,v,I,ut,K),i.renderBufferDirect(v,null,I,ut,R,K),R.onAfterShadow(i,R,p,v,I,ut,K)}}}else if(B.visible){let z=E(R,B,T,C);R.onBeforeShadow(i,R,p,v,I,z,null),i.renderBufferDirect(v,null,I,z,R,null),R.onAfterShadow(i,R,p,v,I,z,null)}}let X=R.children;for(let I=0,B=X.length;I<B;I++)S(X[I],p,v,T,w,C)}function P(R){R.target.removeEventListener("dispose",P);for(let v in c){let T=c[v],w=R.target.uuid;w in T&&(T[w].dispose(),delete T[w])}}}function Sy(i,t){function e(){let k=!1,ct=new $e,st=null,At=new $e(0,0,0,0);return{setMask:function(vt){st!==vt&&!k&&(i.colorMask(vt,vt,vt,vt),st=vt)},setLocked:function(vt){k=vt},setClear:function(vt,wt,Xt,Y,mt){mt===!0&&(vt*=Y,wt*=Y,Xt*=Y),ct.set(vt,wt,Xt,Y),At.equals(ct)===!1&&(i.clearColor(vt,wt,Xt,Y),At.copy(ct))},reset:function(){k=!1,st=null,At.set(-1,0,0,0)}}}function n(){let k=!1,ct=!1,st=null,At=null,vt=null;return{setReversed:function(wt){if(ct!==wt){let Xt=t.get("EXT_clip_control");wt?Xt.clipControlEXT(Xt.LOWER_LEFT_EXT,Xt.ZERO_TO_ONE_EXT):Xt.clipControlEXT(Xt.LOWER_LEFT_EXT,Xt.NEGATIVE_ONE_TO_ONE_EXT),ct=wt;let Y=vt;vt=null,this.setClear(Y)}},getReversed:function(){return ct},setTest:function(wt){wt?It(i.DEPTH_TEST):qt(i.DEPTH_TEST)},setMask:function(wt){st!==wt&&!k&&(i.depthMask(wt),st=wt)},setFunc:function(wt){if(ct&&(wt=Ud[wt]),At!==wt){switch(wt){case tl:i.depthFunc(i.NEVER);break;case el:i.depthFunc(i.ALWAYS);break;case nl:i.depthFunc(i.LESS);break;case cs:i.depthFunc(i.LEQUAL);break;case il:i.depthFunc(i.EQUAL);break;case sl:i.depthFunc(i.GEQUAL);break;case Mr:i.depthFunc(i.GREATER);break;case rl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}At=wt}},setLocked:function(wt){k=wt},setClear:function(wt){vt!==wt&&(vt=wt,ct&&(wt=1-wt),i.clearDepth(wt))},reset:function(){k=!1,st=null,At=null,vt=null,ct=!1}}}function s(){let k=!1,ct=null,st=null,At=null,vt=null,wt=null,Xt=null,Y=null,mt=null;return{setTest:function(Bt){k||(Bt?It(i.STENCIL_TEST):qt(i.STENCIL_TEST))},setMask:function(Bt){ct!==Bt&&!k&&(i.stencilMask(Bt),ct=Bt)},setFunc:function(Bt,jt,j){(st!==Bt||At!==jt||vt!==j)&&(i.stencilFunc(Bt,jt,j),st=Bt,At=jt,vt=j)},setOp:function(Bt,jt,j){(wt!==Bt||Xt!==jt||Y!==j)&&(i.stencilOp(Bt,jt,j),wt=Bt,Xt=jt,Y=j)},setLocked:function(Bt){k=Bt},setClear:function(Bt){mt!==Bt&&(i.clearStencil(Bt),mt=Bt)},reset:function(){k=!1,ct=null,st=null,At=null,vt=null,wt=null,Xt=null,Y=null,mt=null}}}let r=new e,o=new n,a=new s,l={},c=new WeakMap,u={},f={},h={},d=new WeakMap,_=[],y=null,m=!1,g=null,x=null,E=null,S=null,P=null,R=null,p=null,v=new me(0,0,0),T=0,w=!1,C=null,F=null,X=null,I=null,B=null,z=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),N=!1,J=0,K=i.getParameter(i.VERSION);K.indexOf("WebGL")!==-1?(J=parseFloat(/^WebGL (\d)/.exec(K)[1]),N=J>=1):K.indexOf("OpenGL ES")!==-1&&(J=parseFloat(/^OpenGL ES (\d)/.exec(K)[1]),N=J>=2);let nt=null,ut={},Lt=i.getParameter(i.SCISSOR_BOX),Ot=i.getParameter(i.VIEWPORT),it=new $e().fromArray(Lt),Rt=new $e().fromArray(Ot);function Pt(k,ct,st,At){let vt=new Uint8Array(4),wt=i.createTexture();i.bindTexture(k,wt),i.texParameteri(k,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(k,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Xt=0;Xt<st;Xt++)k===i.TEXTURE_3D||k===i.TEXTURE_2D_ARRAY?i.texImage3D(ct,0,i.RGBA,1,1,At,0,i.RGBA,i.UNSIGNED_BYTE,vt):i.texImage2D(ct+Xt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,vt);return wt}let Wt={};Wt[i.TEXTURE_2D]=Pt(i.TEXTURE_2D,i.TEXTURE_2D,1),Wt[i.TEXTURE_CUBE_MAP]=Pt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Wt[i.TEXTURE_2D_ARRAY]=Pt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Wt[i.TEXTURE_3D]=Pt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),It(i.DEPTH_TEST),o.setFunc(cs),Ut(!1),Ct(zh),It(i.CULL_FACE),Et($s);function It(k){u[k]!==!0&&(i.enable(k),u[k]=!0)}function qt(k){u[k]!==!1&&(i.disable(k),u[k]=!1)}function Ue(k,ct){return h[k]!==ct?(i.bindFramebuffer(k,ct),h[k]=ct,k===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=ct),k===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=ct),!0):!1}function Nt(k,ct){let st=_,At=!1;if(k){st=d.get(ct),st===void 0&&(st=[],d.set(ct,st));let vt=k.textures;if(st.length!==vt.length||st[0]!==i.COLOR_ATTACHMENT0){for(let wt=0,Xt=vt.length;wt<Xt;wt++)st[wt]=i.COLOR_ATTACHMENT0+wt;st.length=vt.length,At=!0}}else st[0]!==i.BACK&&(st[0]=i.BACK,At=!0);At&&i.drawBuffers(st)}function de(k){return y!==k?(i.useProgram(k),y=k,!0):!1}let _e={[Ys]:i.FUNC_ADD,[id]:i.FUNC_SUBTRACT,[sd]:i.FUNC_REVERSE_SUBTRACT};_e[rd]=i.MIN,_e[od]=i.MAX;let ht={[ad]:i.ZERO,[ld]:i.ONE,[cd]:i.SRC_COLOR,[Wh]:i.SRC_ALPHA,[md]:i.SRC_ALPHA_SATURATE,[dd]:i.DST_COLOR,[ud]:i.DST_ALPHA,[hd]:i.ONE_MINUS_SRC_COLOR,[Xh]:i.ONE_MINUS_SRC_ALPHA,[pd]:i.ONE_MINUS_DST_COLOR,[fd]:i.ONE_MINUS_DST_ALPHA,[gd]:i.CONSTANT_COLOR,[_d]:i.ONE_MINUS_CONSTANT_COLOR,[xd]:i.CONSTANT_ALPHA,[vd]:i.ONE_MINUS_CONSTANT_ALPHA};function Et(k,ct,st,At,vt,wt,Xt,Y,mt,Bt){if(k===$s){m===!0&&(qt(i.BLEND),m=!1);return}if(m===!1&&(It(i.BLEND),m=!0),k!==nd){if(k!==g||Bt!==w){if((x!==Ys||P!==Ys)&&(i.blendEquation(i.FUNC_ADD),x=Ys,P=Ys),Bt)switch(k){case Dr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Hh:i.blendFunc(i.ONE,i.ONE);break;case Gh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Vh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:ne("WebGLState: Invalid blending: ",k);break}else switch(k){case Dr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Hh:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Gh:ne("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Vh:ne("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ne("WebGLState: Invalid blending: ",k);break}E=null,S=null,R=null,p=null,v.set(0,0,0),T=0,g=k,w=Bt}return}vt=vt||ct,wt=wt||st,Xt=Xt||At,(ct!==x||vt!==P)&&(i.blendEquationSeparate(_e[ct],_e[vt]),x=ct,P=vt),(st!==E||At!==S||wt!==R||Xt!==p)&&(i.blendFuncSeparate(ht[st],ht[At],ht[wt],ht[Xt]),E=st,S=At,R=wt,p=Xt),(Y.equals(v)===!1||mt!==T)&&(i.blendColor(Y.r,Y.g,Y.b,mt),v.copy(Y),T=mt),g=k,w=!1}function Tt(k,ct){k.side===kn?qt(i.CULL_FACE):It(i.CULL_FACE);let st=k.side===Mn;ct&&(st=!st),Ut(st),k.blending===Dr&&k.transparent===!1?Et($s):Et(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),o.setFunc(k.depthFunc),o.setTest(k.depthTest),o.setMask(k.depthWrite),r.setMask(k.colorWrite);let At=k.stencilWrite;a.setTest(At),At&&(a.setMask(k.stencilWriteMask),a.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),a.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),kt(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?It(i.SAMPLE_ALPHA_TO_COVERAGE):qt(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ut(k){C!==k&&(k?i.frontFace(i.CW):i.frontFace(i.CCW),C=k)}function Ct(k){k!==jf?(It(i.CULL_FACE),k!==F&&(k===zh?i.cullFace(i.BACK):k===td?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):qt(i.CULL_FACE),F=k}function se(k){k!==X&&(N&&i.lineWidth(k),X=k)}function kt(k,ct,st){k?(It(i.POLYGON_OFFSET_FILL),(I!==ct||B!==st)&&(I=ct,B=st,o.getReversed()&&(ct=-ct,st=-st),i.polygonOffset(ct,st))):qt(i.POLYGON_OFFSET_FILL)}function te(k){k?It(i.SCISSOR_TEST):qt(i.SCISSOR_TEST)}function ge(k){k===void 0&&(k=i.TEXTURE0+z-1),nt!==k&&(i.activeTexture(k),nt=k)}function Ee(k,ct,st){st===void 0&&(nt===null?st=i.TEXTURE0+z-1:st=nt);let At=ut[st];At===void 0&&(At={type:void 0,texture:void 0},ut[st]=At),(At.type!==k||At.texture!==ct)&&(nt!==st&&(i.activeTexture(st),nt=st),i.bindTexture(k,ct||Wt[k]),At.type=k,At.texture=ct)}function W(){let k=ut[nt];k!==void 0&&k.type!==void 0&&(i.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function he(){try{i.compressedTexImage2D(...arguments)}catch(k){ne("WebGLState:",k)}}function re(){try{i.compressedTexImage3D(...arguments)}catch(k){ne("WebGLState:",k)}}function Te(){try{i.texSubImage2D(...arguments)}catch(k){ne("WebGLState:",k)}}function Mt(){try{i.texSubImage3D(...arguments)}catch(k){ne("WebGLState:",k)}}function Ge(){try{i.compressedTexSubImage2D(...arguments)}catch(k){ne("WebGLState:",k)}}function Kt(){try{i.compressedTexSubImage3D(...arguments)}catch(k){ne("WebGLState:",k)}}function Qt(){try{i.texStorage2D(...arguments)}catch(k){ne("WebGLState:",k)}}function L(){try{i.texStorage3D(...arguments)}catch(k){ne("WebGLState:",k)}}function b(){try{i.texImage2D(...arguments)}catch(k){ne("WebGLState:",k)}}function Z(){try{i.texImage3D(...arguments)}catch(k){ne("WebGLState:",k)}}function xt(k){return f[k]!==void 0?f[k]:i.getParameter(k)}function ot(k,ct){f[k]!==ct&&(i.pixelStorei(k,ct),f[k]=ct)}function ft(k){it.equals(k)===!1&&(i.scissor(k.x,k.y,k.z,k.w),it.copy(k))}function St(k){Rt.equals(k)===!1&&(i.viewport(k.x,k.y,k.z,k.w),Rt.copy(k))}function rt(k,ct){let st=c.get(ct);st===void 0&&(st=new WeakMap,c.set(ct,st));let At=st.get(k);At===void 0&&(At=i.getUniformBlockIndex(ct,k.name),i.uniformBlockBinding(ct,At,At),st.set(k,At))}function at(k,ct,st){let vt=c.get(ct).get(k);l[vt]!==st&&(i.bindBufferBase(i.UNIFORM_BUFFER,vt,st),l[vt]=st)}function bt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},f={},nt=null,ut={},h={},l={},d=new WeakMap,_=[],y=null,m=!1,g=null,x=null,E=null,S=null,P=null,R=null,p=null,v=new me(0,0,0),T=0,w=!1,C=null,F=null,X=null,I=null,B=null,it.set(0,0,i.canvas.width,i.canvas.height),Rt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:It,disable:qt,bindFramebuffer:Ue,drawBuffers:Nt,useProgram:de,setBlending:Et,setMaterial:Tt,setFlipSided:Ut,setCullFace:Ct,setLineWidth:se,setPolygonOffset:kt,setScissorTest:te,activeTexture:ge,bindTexture:Ee,unbindTexture:W,compressedTexImage2D:he,compressedTexImage3D:re,texImage2D:b,texImage3D:Z,pixelStorei:ot,getParameter:xt,updateUBOMapping:rt,uniformBlockBinding:at,texStorage2D:Qt,texStorage3D:L,texSubImage2D:Te,texSubImage3D:Mt,compressedTexSubImage2D:Ge,compressedTexSubImage3D:Kt,scissor:ft,viewport:St,reset:bt}}function by(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new yt,u=new WeakMap,f=new Set,h,d=new WeakMap,_=new Set,y=new FinalizationRegistry(L=>_.delete(L)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(L,b){return m?new OffscreenCanvas(L,b):xo("canvas")}function x(L,b,Z){let xt=1,ot=Qt(L);if((ot.width>Z||ot.height>Z)&&(xt=Z/Math.max(ot.width,ot.height)),xt<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){let ft=Math.floor(xt*ot.width),St=Math.floor(xt*ot.height);h===void 0&&(h=g(ft,St));let rt=b?g(ft,St):h;return rt.width=ft,rt.height=St,rt.getContext("2d").drawImage(L,0,0,ft,St),ee("WebGLRenderer: Texture has been resized from ("+ot.width+"x"+ot.height+") to ("+ft+"x"+St+")."),rt}else return"data"in L&&ee("WebGLRenderer: Image in DataTexture is too big ("+ot.width+"x"+ot.height+")."),L;return L}function E(L){return L.generateMipmaps}function S(L){i.generateMipmap(L)}function P(L){return L.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?i.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function R(L,b,Z,xt,ot,ft=!1){if(L!==null){if(i[L]!==void 0)return i[L];ee("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let St;xt&&(St=t.get("EXT_texture_norm16"),St||ee("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let rt=b;if(b===i.RED&&(Z===i.FLOAT&&(rt=i.R32F),Z===i.HALF_FLOAT&&(rt=i.R16F),Z===i.UNSIGNED_BYTE&&(rt=i.R8),Z===i.UNSIGNED_SHORT&&St&&(rt=St.R16_EXT),Z===i.SHORT&&St&&(rt=St.R16_SNORM_EXT)),b===i.RED_INTEGER&&(Z===i.UNSIGNED_BYTE&&(rt=i.R8UI),Z===i.UNSIGNED_SHORT&&(rt=i.R16UI),Z===i.UNSIGNED_INT&&(rt=i.R32UI),Z===i.BYTE&&(rt=i.R8I),Z===i.SHORT&&(rt=i.R16I),Z===i.INT&&(rt=i.R32I)),b===i.RG&&(Z===i.FLOAT&&(rt=i.RG32F),Z===i.HALF_FLOAT&&(rt=i.RG16F),Z===i.UNSIGNED_BYTE&&(rt=i.RG8),Z===i.UNSIGNED_SHORT&&St&&(rt=St.RG16_EXT),Z===i.SHORT&&St&&(rt=St.RG16_SNORM_EXT)),b===i.RG_INTEGER&&(Z===i.UNSIGNED_BYTE&&(rt=i.RG8UI),Z===i.UNSIGNED_SHORT&&(rt=i.RG16UI),Z===i.UNSIGNED_INT&&(rt=i.RG32UI),Z===i.BYTE&&(rt=i.RG8I),Z===i.SHORT&&(rt=i.RG16I),Z===i.INT&&(rt=i.RG32I)),b===i.RGB_INTEGER&&(Z===i.UNSIGNED_BYTE&&(rt=i.RGB8UI),Z===i.UNSIGNED_SHORT&&(rt=i.RGB16UI),Z===i.UNSIGNED_INT&&(rt=i.RGB32UI),Z===i.BYTE&&(rt=i.RGB8I),Z===i.SHORT&&(rt=i.RGB16I),Z===i.INT&&(rt=i.RGB32I)),b===i.RGBA_INTEGER&&(Z===i.UNSIGNED_BYTE&&(rt=i.RGBA8UI),Z===i.UNSIGNED_SHORT&&(rt=i.RGBA16UI),Z===i.UNSIGNED_INT&&(rt=i.RGBA32UI),Z===i.BYTE&&(rt=i.RGBA8I),Z===i.SHORT&&(rt=i.RGBA16I),Z===i.INT&&(rt=i.RGBA32I)),b===i.RGB&&(Z===i.UNSIGNED_SHORT&&St&&(rt=St.RGB16_EXT),Z===i.SHORT&&St&&(rt=St.RGB16_SNORM_EXT),Z===i.UNSIGNED_INT_5_9_9_9_REV&&(rt=i.RGB9_E5),Z===i.UNSIGNED_INT_10F_11F_11F_REV&&(rt=i.R11F_G11F_B10F)),b===i.RGBA){let at=ft?_o:Ae.getTransfer(ot);Z===i.FLOAT&&(rt=i.RGBA32F),Z===i.HALF_FLOAT&&(rt=i.RGBA16F),Z===i.UNSIGNED_BYTE&&(rt=at===Be?i.SRGB8_ALPHA8:i.RGBA8),Z===i.UNSIGNED_SHORT&&St&&(rt=St.RGBA16_EXT),Z===i.SHORT&&St&&(rt=St.RGBA16_SNORM_EXT),Z===i.UNSIGNED_SHORT_4_4_4_4&&(rt=i.RGBA4),Z===i.UNSIGNED_SHORT_5_5_5_1&&(rt=i.RGB5_A1)}return(rt===i.R16F||rt===i.R32F||rt===i.RG16F||rt===i.RG32F||rt===i.RGBA16F||rt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),rt}function p(L,b){let Z;return L?b===null||b===_i||b===Zs?Z=i.DEPTH24_STENCIL8:b===li?Z=i.DEPTH32F_STENCIL8:b===Ur&&(Z=i.DEPTH24_STENCIL8,ee("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===_i||b===Zs?Z=i.DEPTH_COMPONENT24:b===li?Z=i.DEPTH_COMPONENT32F:b===Ur&&(Z=i.DEPTH_COMPONENT16),Z}function v(L,b){return E(L)===!0||L.isFramebufferTexture&&L.minFilter!==pn&&L.minFilter!==Un?Math.log2(Math.max(b.width,b.height))+1:L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?b.mipmaps.length:1}function T(L){let b=new WeakRef(L);n.get(L).__ref=b,_.add(b),y.register(L,b,b)}function w(L){let b=n.get(L).__ref;b!==void 0&&(_.delete(b),y.unregister(b))}function C(L){X(L.target)}function F(L){I(L.target)}function X(L){L.removeEventListener("dispose",C),w(L),z(L),L.isVideoTexture&&u.delete(L),L.isHTMLTexture&&f.delete(L)}function I(L){L.removeEventListener("dispose",F),w(L),J(L)}function B(){for(let L of _){let b=L.deref();b!==void 0&&(b.isRenderTarget===!0?I(b):X(b))}_.clear(),f.clear()}function z(L){let b=n.get(L);if(b.__webglInit===void 0)return;let Z=L.source,xt=d.get(Z);if(xt){let ot=xt[b.__cacheKey];ot.usedTimes--,ot.usedTimes===0&&N(L),Object.keys(xt).length===0&&d.delete(Z)}n.remove(L)}function N(L){let b=n.get(L);i.deleteTexture(b.__webglTexture);let Z=L.source,xt=d.get(Z);delete xt[b.__cacheKey],o.memory.textures--}function J(L){let b=n.get(L);b.__depthDisposeCallback&&b.__depthDisposeCallback();let Z=L.depthTexture;if(Z&&Z.renderTarget===L&&X(Z),L.isWebGLCubeRenderTarget)for(let ot=0;ot<6;ot++){if(Array.isArray(b.__webglFramebuffer[ot]))for(let ft=0;ft<b.__webglFramebuffer[ot].length;ft++)i.deleteFramebuffer(b.__webglFramebuffer[ot][ft]);else i.deleteFramebuffer(b.__webglFramebuffer[ot]);b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer[ot])}else{if(Array.isArray(b.__webglFramebuffer))for(let ot=0;ot<b.__webglFramebuffer.length;ot++)i.deleteFramebuffer(b.__webglFramebuffer[ot]);else i.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&i.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let ot=0;ot<b.__webglColorRenderbuffer.length;ot++)b.__webglColorRenderbuffer[ot]&&i.deleteRenderbuffer(b.__webglColorRenderbuffer[ot]);b.__webglDepthRenderbuffer&&i.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let xt=L.textures;for(let ot=0,ft=xt.length;ot<ft;ot++){let St=n.get(xt[ot]);St.__webglTexture&&(i.deleteTexture(St.__webglTexture),o.memory.textures--),n.remove(xt[ot])}n.remove(L)}let K=0;function nt(){K=0}function ut(){return K}function Lt(L){K=L}function Ot(){let L=K;return L>=s.maxTextures&&ee("WebGLTextures: Trying to use "+(L+1)+" texture units while this GPU supports only "+s.maxTextures),K+=1,L}function it(L){let b=[];return b.push(L.wrapS),b.push(L.wrapT),b.push(L.wrapR||0),b.push(L.magFilter),b.push(L.minFilter),b.push(L.anisotropy),b.push(L.internalFormat),b.push(L.format),b.push(L.type),b.push(L.generateMipmaps),b.push(L.mipmapsAutoUpdate),b.push(L.premultiplyAlpha),b.push(L.flipY),b.push(L.unpackAlignment),b.push(L.colorSpace),b.join()}function Rt(L,b){let Z=n.get(L);if(L.isVideoTexture&&Ge(L),L.isRenderTargetTexture===!1&&L.isExternalTexture!==!0&&L.version>0&&Z.__version!==L.version){let xt=L.image;if(xt===null)ee("WebGLRenderer: Texture marked for update but no image data found.");else if(xt.complete===!1)ee("WebGLRenderer: Texture marked for update but image is incomplete");else{Tt(Z,L,b);return}}else L.isExternalTexture&&(Z.__webglTexture=L.sourceTexture?L.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,Z.__webglTexture,i.TEXTURE0+b)}function Pt(L,b){let Z=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&Z.__version!==L.version){Tt(Z,L,b);return}else L.isExternalTexture&&(Z.__webglTexture=L.sourceTexture?L.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,Z.__webglTexture,i.TEXTURE0+b)}function Wt(L,b){let Z=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&Z.__version!==L.version){Tt(Z,L,b);return}e.bindTexture(i.TEXTURE_3D,Z.__webglTexture,i.TEXTURE0+b)}function It(L,b){let Z=n.get(L);if(L.version>0&&Z.__version!==L.version){Ut(Z,L,b);return}e.bindTexture(i.TEXTURE_CUBE_MAP,Z.__webglTexture,i.TEXTURE0+b)}let qt={[Sr]:i.REPEAT,[wi]:i.CLAMP_TO_EDGE,[ol]:i.MIRRORED_REPEAT},Ue={[pn]:i.NEAREST,[Sd]:i.NEAREST_MIPMAP_NEAREST,[Zo]:i.NEAREST_MIPMAP_LINEAR,[Un]:i.LINEAR,[Ol]:i.LINEAR_MIPMAP_NEAREST,[Yi]:i.LINEAR_MIPMAP_LINEAR},Nt={[Td]:i.NEVER,[au]:i.ALWAYS,[Ad]:i.LESS,[ru]:i.LEQUAL,[Rd]:i.EQUAL,[ou]:i.GEQUAL,[Cd]:i.GREATER,[Pd]:i.NOTEQUAL};function de(L,b){if(b.type===li&&t.has("OES_texture_float_linear")===!1&&(b.magFilter===Un||b.magFilter===Ol||b.magFilter===Zo||b.magFilter===Yi||b.minFilter===Un||b.minFilter===Ol||b.minFilter===Zo||b.minFilter===Yi)&&ee("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(L,i.TEXTURE_WRAP_S,qt[b.wrapS]),i.texParameteri(L,i.TEXTURE_WRAP_T,qt[b.wrapT]),(L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY)&&i.texParameteri(L,i.TEXTURE_WRAP_R,qt[b.wrapR]),i.texParameteri(L,i.TEXTURE_MAG_FILTER,Ue[b.magFilter]),i.texParameteri(L,i.TEXTURE_MIN_FILTER,Ue[b.minFilter]),b.compareFunction&&(i.texParameteri(L,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(L,i.TEXTURE_COMPARE_FUNC,Nt[b.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===pn||b.minFilter!==Zo&&b.minFilter!==Yi||b.type===li&&t.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){let Z=t.get("EXT_texture_filter_anisotropic");i.texParameterf(L,Z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function _e(L,b){let Z=!1;L.__webglInit===void 0&&(L.__webglInit=!0,b.addEventListener("dispose",C),T(b));let xt=b.source,ot=d.get(xt);ot===void 0&&(ot={},d.set(xt,ot));let ft=it(b);if(ft!==L.__cacheKey){ot[ft]===void 0&&(ot[ft]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,Z=!0),ot[ft].usedTimes++;let St=ot[L.__cacheKey];St!==void 0&&(ot[L.__cacheKey].usedTimes--,St.usedTimes===0&&N(b)),L.__cacheKey=ft,L.__webglTexture=ot[ft].texture}return Z}function ht(L,b,Z){return Math.floor(Math.floor(L/Z)/b)}function Et(L,b,Z,xt){let ft=L.updateRanges;if(ft.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,b.width,b.height,Z,xt,b.data);else{ft.sort((k,ct)=>k.start-ct.start);let St=0;for(let k=1;k<ft.length;k++){let ct=ft[St],st=ft[k],At=ct.start+ct.count,vt=ht(st.start,b.width,4),wt=ht(ct.start,b.width,4);st.start<=At+1&&vt===wt&&ht(st.start+st.count-1,b.width,4)===vt?ct.count=Math.max(ct.count,st.start+st.count-ct.start):(++St,ft[St]=st)}ft.length=St+1;let rt=e.getParameter(i.UNPACK_ROW_LENGTH),at=e.getParameter(i.UNPACK_SKIP_PIXELS),bt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,b.width);for(let k=0,ct=ft.length;k<ct;k++){let st=ft[k],At=Math.floor(st.start/4),vt=Math.ceil(st.count/4),wt=At%b.width,Xt=Math.floor(At/b.width),Y=vt,mt=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,wt),e.pixelStorei(i.UNPACK_SKIP_ROWS,Xt),e.texSubImage2D(i.TEXTURE_2D,0,wt,Xt,Y,mt,Z,xt,b.data)}L.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,rt),e.pixelStorei(i.UNPACK_SKIP_PIXELS,at),e.pixelStorei(i.UNPACK_SKIP_ROWS,bt)}}function Tt(L,b,Z){let xt=i.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(xt=i.TEXTURE_2D_ARRAY),b.isData3DTexture&&(xt=i.TEXTURE_3D);let ot=_e(L,b),ft=b.source;e.bindTexture(xt,L.__webglTexture,i.TEXTURE0+Z);let St=n.get(ft);if(ft.version!==St.__version||ot===!0){if(e.activeTexture(i.TEXTURE0+Z),(typeof ImageBitmap<"u"&&b.image instanceof ImageBitmap)===!1){let mt=Ae.getPrimaries(Ae.workingColorSpace),Bt=b.colorSpace===Zi?null:Ae.getPrimaries(b.colorSpace),jt=b.colorSpace===Zi||mt===Bt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,jt)}e.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment);let at=x(b.image,!1,s.maxTextureSize);at=Kt(b,at);let bt=r.convert(b.format,b.colorSpace),k=r.convert(b.type),ct=R(b.internalFormat,bt,k,b.normalized,b.colorSpace,b.isVideoTexture);de(xt,b);let st,At=b.mipmaps,vt=b.isVideoTexture!==!0,wt=St.__version===void 0||ot===!0,Xt=ft.dataReady,Y=v(b,at);if(b.isDepthTexture)ct=p(b.format===Ki,b.type),wt&&(vt?e.texStorage2D(i.TEXTURE_2D,1,ct,at.width,at.height):e.texImage2D(i.TEXTURE_2D,0,ct,at.width,at.height,0,bt,k,null));else if(b.isDataTexture)if(At.length>0){vt&&wt&&e.texStorage2D(i.TEXTURE_2D,Y,ct,At[0].width,At[0].height);for(let mt=0,Bt=At.length;mt<Bt;mt++)st=At[mt],vt?Xt&&e.texSubImage2D(i.TEXTURE_2D,mt,0,0,st.width,st.height,bt,k,st.data):e.texImage2D(i.TEXTURE_2D,mt,ct,st.width,st.height,0,bt,k,st.data);b.generateMipmaps=!1}else vt?(wt&&e.texStorage2D(i.TEXTURE_2D,Y,ct,at.width,at.height),Xt&&Et(b,at,bt,k)):e.texImage2D(i.TEXTURE_2D,0,ct,at.width,at.height,0,bt,k,at.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){vt&&wt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Y,ct,At[0].width,At[0].height,at.depth);for(let mt=0,Bt=At.length;mt<Bt;mt++)if(st=At[mt],b.format!==vi)if(bt!==null)if(vt){if(Xt)if(b.layerUpdates.size>0){let jt=mu(st.width,st.height,b.format,b.type);for(let j of b.layerUpdates){let ve=st.data.subarray(j*jt/st.data.BYTES_PER_ELEMENT,(j+1)*jt/st.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,mt,0,0,j,st.width,st.height,1,bt,ve)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,mt,0,0,0,st.width,st.height,at.depth,bt,st.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,mt,ct,st.width,st.height,at.depth,0,st.data,0,0);else ee("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else vt?Xt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,mt,0,0,0,st.width,st.height,at.depth,bt,k,st.data):e.texImage3D(i.TEXTURE_2D_ARRAY,mt,ct,st.width,st.height,at.depth,0,bt,k,st.data);b.layerUpdates.size>0&&b.clearLayerUpdates()}else{vt&&wt&&e.texStorage2D(i.TEXTURE_2D,Y,ct,At[0].width,At[0].height);for(let mt=0,Bt=At.length;mt<Bt;mt++)st=At[mt],b.format!==vi?bt!==null?vt?Xt&&e.compressedTexSubImage2D(i.TEXTURE_2D,mt,0,0,st.width,st.height,bt,st.data):e.compressedTexImage2D(i.TEXTURE_2D,mt,ct,st.width,st.height,0,st.data):ee("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):vt?Xt&&e.texSubImage2D(i.TEXTURE_2D,mt,0,0,st.width,st.height,bt,k,st.data):e.texImage2D(i.TEXTURE_2D,mt,ct,st.width,st.height,0,bt,k,st.data)}else if(b.isDataArrayTexture)if(vt){if(wt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Y,ct,at.width,at.height,at.depth),Xt)if(b.layerUpdates.size>0){let mt=mu(at.width,at.height,b.format,b.type);for(let Bt of b.layerUpdates){let jt=at.data.subarray(Bt*mt/at.data.BYTES_PER_ELEMENT,(Bt+1)*mt/at.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Bt,at.width,at.height,1,bt,k,jt)}b.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,at.width,at.height,at.depth,bt,k,at.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,ct,at.width,at.height,at.depth,0,bt,k,at.data);else if(b.isData3DTexture)vt?(wt&&e.texStorage3D(i.TEXTURE_3D,Y,ct,at.width,at.height,at.depth),Xt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,at.width,at.height,at.depth,bt,k,at.data)):e.texImage3D(i.TEXTURE_3D,0,ct,at.width,at.height,at.depth,0,bt,k,at.data);else if(b.isFramebufferTexture){if(wt)if(vt)e.texStorage2D(i.TEXTURE_2D,Y,ct,at.width,at.height);else{let mt=at.width,Bt=at.height;for(let jt=0;jt<Y;jt++)e.texImage2D(i.TEXTURE_2D,jt,ct,mt,Bt,0,bt,k,null),mt>>=1,Bt>>=1}}else if(b.isHTMLTexture){if("texElementImage2D"in i){let mt=i.canvas;if(mt.hasAttribute("layoutsubtree")||mt.setAttribute("layoutsubtree","true"),at.parentNode!==mt){mt.appendChild(at),f.add(b),mt.onpaint=Bt=>{let jt=Bt.changedElements;for(let j of f)jt.includes(j.image)&&(j.needsUpdate=!0)},mt.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,at);else{let jt=i.RGBA,j=i.RGBA,ve=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,jt,j,ve,at)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(At.length>0){if(vt&&wt){let mt=Qt(At[0]);e.texStorage2D(i.TEXTURE_2D,Y,ct,mt.width,mt.height)}for(let mt=0,Bt=At.length;mt<Bt;mt++)st=At[mt],vt?Xt&&e.texSubImage2D(i.TEXTURE_2D,mt,0,0,bt,k,st):e.texImage2D(i.TEXTURE_2D,mt,ct,bt,k,st);b.generateMipmaps=!1}else if(vt){if(wt){let mt=Qt(at);e.texStorage2D(i.TEXTURE_2D,Y,ct,mt.width,mt.height)}Xt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,bt,k,at)}else e.texImage2D(i.TEXTURE_2D,0,ct,bt,k,at);E(b)&&b.mipmapsAutoUpdate===!0&&S(xt),St.__version=ft.version,b.onUpdate&&b.onUpdate(b)}L.__version=b.version}function Ut(L,b,Z){if(b.image.length!==6)return;let xt=_e(L,b),ot=b.source;e.bindTexture(i.TEXTURE_CUBE_MAP,L.__webglTexture,i.TEXTURE0+Z);let ft=n.get(ot);if(ot.version!==ft.__version||xt===!0){e.activeTexture(i.TEXTURE0+Z);let St=Ae.getPrimaries(Ae.workingColorSpace),rt=b.colorSpace===Zi?null:Ae.getPrimaries(b.colorSpace),at=b.colorSpace===Zi||St===rt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,at);let bt=b.isCompressedTexture||b.image[0].isCompressedTexture,k=b.image[0]&&b.image[0].isDataTexture,ct=[];for(let j=0;j<6;j++)!bt&&!k?ct[j]=x(b.image[j],!0,s.maxCubemapSize):ct[j]=k?b.image[j].image:b.image[j],ct[j]=Kt(b,ct[j]);let st=ct[0],At=r.convert(b.format,b.colorSpace),vt=r.convert(b.type),wt=R(b.internalFormat,At,vt,b.normalized,b.colorSpace),Xt=b.isVideoTexture!==!0,Y=ft.__version===void 0||xt===!0,mt=ot.dataReady,Bt=v(b,st);de(i.TEXTURE_CUBE_MAP,b);let jt;if(b.isDepthTexture){if(wt=p(b.format===Ki,b.type),Y)if(Xt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,wt,st.width,st.height);else for(let j=0;j<6;j++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,wt,st.width,st.height,0,At,vt,null)}else if(bt){Xt&&Y&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Bt,wt,st.width,st.height);for(let j=0;j<6;j++){jt=ct[j].mipmaps;for(let ve=0;ve<jt.length;ve++){let ue=jt[ve];b.format!==vi?At!==null?Xt?mt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,ve,0,0,ue.width,ue.height,At,ue.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,ve,wt,ue.width,ue.height,0,ue.data):ee("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Xt?mt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,ve,0,0,ue.width,ue.height,At,vt,ue.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,ve,wt,ue.width,ue.height,0,At,vt,ue.data)}}}else{if(jt=b.mipmaps,Xt&&Y){jt.length>0&&Bt++;let j=Qt(ct[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Bt,wt,j.width,j.height)}for(let j=0;j<6;j++)if(k){Xt?mt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,0,0,ct[j].width,ct[j].height,At,vt,ct[j].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,wt,ct[j].width,ct[j].height,0,At,vt,ct[j].data);for(let ve=0;ve<jt.length;ve++){let be=jt[ve].image[j].image;Xt?mt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,ve+1,0,0,be.width,be.height,At,vt,be.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,ve+1,wt,be.width,be.height,0,At,vt,be.data)}}else{Xt?mt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,0,0,At,vt,ct[j]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,wt,At,vt,ct[j]);for(let ve=0;ve<jt.length;ve++){let ue=jt[ve];Xt?mt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,ve+1,0,0,At,vt,ue.image[j]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,ve+1,wt,At,vt,ue.image[j])}}}E(b)&&b.mipmapsAutoUpdate===!0&&S(i.TEXTURE_CUBE_MAP),ft.__version=ot.version,b.onUpdate&&b.onUpdate(b)}L.__version=b.version}function Ct(L,b,Z,xt,ot,ft){let St=r.convert(Z.format,Z.colorSpace),rt=r.convert(Z.type),at=R(Z.internalFormat,St,rt,Z.normalized,Z.colorSpace),bt=n.get(b),k=n.get(Z);if(k.__renderTarget=b,!bt.__hasExternalTextures){let ct=Math.max(1,b.width>>ft),st=Math.max(1,b.height>>ft);ot===i.TEXTURE_3D||ot===i.TEXTURE_2D_ARRAY?e.texImage3D(ot,ft,at,ct,st,b.depth,0,St,rt,null):e.texImage2D(ot,ft,at,ct,st,0,St,rt,null)}e.bindFramebuffer(i.FRAMEBUFFER,L),Mt(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,xt,ot,k.__webglTexture,0,Te(b)):(ot===i.TEXTURE_2D||ot>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ot<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,xt,ot,k.__webglTexture,ft),e.bindFramebuffer(i.FRAMEBUFFER,null)}function se(L,b,Z){if(i.bindRenderbuffer(i.RENDERBUFFER,L),b.depthBuffer){let xt=b.depthTexture,ot=xt&&xt.isDepthTexture?xt.type:null,ft=p(b.stencilBuffer,ot),St=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Mt(b)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Te(b),ft,b.width,b.height):Z?i.renderbufferStorageMultisample(i.RENDERBUFFER,Te(b),ft,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,ft,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,St,i.RENDERBUFFER,L)}else{let xt=b.textures;for(let ot=0;ot<xt.length;ot++){let ft=xt[ot],St=r.convert(ft.format,ft.colorSpace),rt=r.convert(ft.type),at=R(ft.internalFormat,St,rt,ft.normalized,ft.colorSpace);Mt(b)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Te(b),at,b.width,b.height):Z?i.renderbufferStorageMultisample(i.RENDERBUFFER,Te(b),at,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,at,b.width,b.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function kt(L,b,Z){let xt=b.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,L),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ot=n.get(b.depthTexture);ot.__renderTarget=b;let ft=xt?b.depthTexture.image[0]:b.depthTexture.image;(!ot.__webglTexture||ft.width!==b.width||ft.height!==b.height)&&(ft.width=b.width,ft.height=b.height,b.depthTexture.needsUpdate=!0),xt?It(b.depthTexture,0):Rt(b.depthTexture,0);let St=ot.__webglTexture,rt=Te(b),at=xt?i.TEXTURE_CUBE_MAP_POSITIVE_X+Z:i.TEXTURE_2D,bt=b.depthTexture.format===Ki?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(b.depthTexture.format===Wi)Mt(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,bt,at,St,0,rt):i.framebufferTexture2D(i.FRAMEBUFFER,bt,at,St,0);else if(b.depthTexture.format===Ki)Mt(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,bt,at,St,0,rt):i.framebufferTexture2D(i.FRAMEBUFFER,bt,at,St,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function te(L){let b=n.get(L),Z=L.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==L.depthTexture){let xt=L.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),xt){let ot=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,xt.removeEventListener("dispose",ot)};xt.addEventListener("dispose",ot),b.__depthDisposeCallback=ot}b.__boundDepthTexture=xt}if(L.depthTexture&&!b.__autoAllocateDepthBuffer)if(Z)for(let xt=0;xt<6;xt++)kt(b.__webglFramebuffer[xt],L,xt);else L.texture.mipmaps.length>0?kt(b.__webglFramebuffer[0],L,0):kt(b.__webglFramebuffer,L,0);else if(Z){b.__webglDepthbuffer=[];for(let xt=0;xt<6;xt++)if(e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[xt]),b.__webglDepthbuffer[xt]===void 0)b.__webglDepthbuffer[xt]=i.createRenderbuffer(),se(b.__webglDepthbuffer[xt],L,!1);else{let ot=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ft=b.__webglDepthbuffer[xt];i.bindRenderbuffer(i.RENDERBUFFER,ft),i.framebufferRenderbuffer(i.FRAMEBUFFER,ot,i.RENDERBUFFER,ft)}}else if(L.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=i.createRenderbuffer(),se(b.__webglDepthbuffer,L,!1);else{let ot=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ft=b.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ft),i.framebufferRenderbuffer(i.FRAMEBUFFER,ot,i.RENDERBUFFER,ft)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function ge(L,b,Z){let xt=n.get(L);b!==void 0&&Ct(xt.__webglFramebuffer,L,L.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),Z!==void 0&&te(L)}function Ee(L){let b=L.texture,Z=n.get(L),xt=n.get(b);L.addEventListener("dispose",F),T(L);let ot=L.textures,ft=L.isWebGLCubeRenderTarget===!0,St=ot.length>1;if(St||(xt.__webglTexture===void 0&&(xt.__webglTexture=i.createTexture()),xt.__version=b.version,o.memory.textures++),ft){Z.__webglFramebuffer=[];for(let rt=0;rt<6;rt++)if(b.mipmaps.length>0){Z.__webglFramebuffer[rt]=[];for(let at=0;at<b.mipmaps.length;at++)Z.__webglFramebuffer[rt][at]=i.createFramebuffer()}else Z.__webglFramebuffer[rt]=i.createFramebuffer()}else{if(b.mipmaps.length>0){Z.__webglFramebuffer=[];for(let rt=0;rt<b.mipmaps.length;rt++)Z.__webglFramebuffer[rt]=i.createFramebuffer()}else Z.__webglFramebuffer=i.createFramebuffer();if(St)for(let rt=0,at=ot.length;rt<at;rt++){let bt=n.get(ot[rt]);bt.__webglTexture===void 0&&(bt.__webglTexture=i.createTexture(),o.memory.textures++)}if(L.samples>0&&Mt(L)===!1){Z.__webglMultisampledFramebuffer=i.createFramebuffer(),Z.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,Z.__webglMultisampledFramebuffer);for(let rt=0;rt<ot.length;rt++){let at=ot[rt];Z.__webglColorRenderbuffer[rt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,Z.__webglColorRenderbuffer[rt]);let bt=r.convert(at.format,at.colorSpace),k=r.convert(at.type),ct=R(at.internalFormat,bt,k,at.normalized,at.colorSpace,L.isXRRenderTarget===!0),st=Te(L);i.renderbufferStorageMultisample(i.RENDERBUFFER,st,ct,L.width,L.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+rt,i.RENDERBUFFER,Z.__webglColorRenderbuffer[rt])}i.bindRenderbuffer(i.RENDERBUFFER,null),L.depthBuffer&&(Z.__webglDepthRenderbuffer=i.createRenderbuffer(),se(Z.__webglDepthRenderbuffer,L,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ft){e.bindTexture(i.TEXTURE_CUBE_MAP,xt.__webglTexture),de(i.TEXTURE_CUBE_MAP,b);for(let rt=0;rt<6;rt++)if(b.mipmaps.length>0)for(let at=0;at<b.mipmaps.length;at++)Ct(Z.__webglFramebuffer[rt][at],L,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,at);else Ct(Z.__webglFramebuffer[rt],L,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0);E(b)?S(i.TEXTURE_CUBE_MAP):b.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),e.unbindTexture()}else if(St){for(let rt=0,at=ot.length;rt<at;rt++){let bt=ot[rt],k=n.get(bt),ct=i.TEXTURE_2D;(L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(ct=L.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(ct,k.__webglTexture),de(ct,bt),Ct(Z.__webglFramebuffer,L,bt,i.COLOR_ATTACHMENT0+rt,ct,0),E(bt)&&S(ct)}e.unbindTexture()}else{let rt=i.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(rt=L.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(rt,xt.__webglTexture),de(rt,b),b.mipmaps.length>0)for(let at=0;at<b.mipmaps.length;at++)Ct(Z.__webglFramebuffer[at],L,b,i.COLOR_ATTACHMENT0,rt,at);else Ct(Z.__webglFramebuffer,L,b,i.COLOR_ATTACHMENT0,rt,0);E(b)?S(rt):b.mipmaps.length>0&&i.texParameteri(rt,i.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),e.unbindTexture()}L.depthBuffer&&te(L)}function W(L){let b=L.textures;for(let Z=0,xt=b.length;Z<xt;Z++){let ot=b[Z];if(E(ot)&&ot.mipmapsAutoUpdate===!0){let ft=P(L),St=n.get(ot).__webglTexture;e.bindTexture(ft,St),S(ft),e.unbindTexture()}}}let he=[];function re(L){if(L.samples>0){if(Mt(L)===!1){let b=L.textures,Z=L.width,xt=L.height,ot=i.COLOR_BUFFER_BIT,ft=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,St=n.get(L),rt=b.length>1;if(rt)for(let bt=0;bt<b.length;bt++)e.bindFramebuffer(i.FRAMEBUFFER,St.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+bt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,St.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+bt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,St.__webglMultisampledFramebuffer),L.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,St.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,St.__webglFramebuffer);for(let bt=0;bt<b.length;bt++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(ot|=i.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(ot|=i.STENCIL_BUFFER_BIT)),rt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,St.__webglColorRenderbuffer[bt]);let k=n.get(b[bt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,k,0)}i.blitFramebuffer(0,0,Z,xt,0,0,Z,xt,ot,i.NEAREST),l===!0&&(he.length=0,he.push(i.COLOR_ATTACHMENT0+bt),L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&he.push(ft),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,he))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),rt)for(let bt=0;bt<b.length;bt++){e.bindFramebuffer(i.FRAMEBUFFER,St.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+bt,i.RENDERBUFFER,St.__webglColorRenderbuffer[bt]);let k=n.get(b[bt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,St.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+bt,i.TEXTURE_2D,k,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,St.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&l){let b=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[b])}}}function Te(L){return Math.min(s.maxSamples,L.samples)}function Mt(L){let b=n.get(L);return L.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function Ge(L){let b=o.render.frame;u.get(L)!==b&&(u.set(L,b),L.update())}function Kt(L,b){let Z=L.colorSpace,xt=L.format,ot=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||Z!==go&&Z!==Zi&&(Ae.getTransfer(Z)===Be?(xt!==vi||ot!==zn)&&ee("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ne("WebGLTextures: Unsupported texture color space:",Z)),b}function Qt(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(c.width=L.naturalWidth||L.width,c.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(c.width=L.displayWidth,c.height=L.displayHeight):(c.width=L.width,c.height=L.height),c}this.allocateTextureUnit=Ot,this.resetTextureUnits=nt,this.getTextureUnits=ut,this.setTextureUnits=Lt,this.setTexture2D=Rt,this.setTexture2DArray=Pt,this.setTexture3D=Wt,this.setTextureCube=It,this.rebindTextures=ge,this.setupRenderTarget=Ee,this.updateRenderTargetMipmap=W,this.updateMultisampleRenderTarget=re,this.setupDepthRenderbuffer=te,this.setupFrameBufferTexture=Ct,this.useMultisampledRTT=Mt,this.dispose=B}function wy(i,t){function e(n,s=Zi){let r,o=Ae.getTransfer(s);if(n===zn)return i.UNSIGNED_BYTE;if(n===kl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===zl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===eu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===nu)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===jh)return i.BYTE;if(n===tu)return i.SHORT;if(n===Ur)return i.UNSIGNED_SHORT;if(n===Bl)return i.INT;if(n===_i)return i.UNSIGNED_INT;if(n===li)return i.FLOAT;if(n===xi)return i.HALF_FLOAT;if(n===iu)return i.ALPHA;if(n===su)return i.RGB;if(n===vi)return i.RGBA;if(n===Wi)return i.DEPTH_COMPONENT;if(n===Ki)return i.DEPTH_STENCIL;if(n===Hl)return i.RED;if(n===Gl)return i.RED_INTEGER;if(n===ys)return i.RG;if(n===Vl)return i.RG_INTEGER;if(n===Wl)return i.RGBA_INTEGER;if(n===Jo||n===Qo||n===jo||n===ta)if(o===Be)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Jo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Qo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===jo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ta)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Jo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Qo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===jo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ta)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Xl||n===ql||n===$l||n===Yl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Xl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ql)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===$l)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Yl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Kl||n===Zl||n===Jl||n===Ql||n===jl||n===ea||n===tc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Kl||n===Zl)return o===Be?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Jl)return o===Be?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Ql)return r.COMPRESSED_R11_EAC;if(n===jl)return r.COMPRESSED_SIGNED_R11_EAC;if(n===ea)return r.COMPRESSED_RG11_EAC;if(n===tc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===ec||n===nc||n===ic||n===sc||n===rc||n===oc||n===ac||n===lc||n===cc||n===hc||n===uc||n===fc||n===dc||n===pc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===ec)return o===Be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===nc)return o===Be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ic)return o===Be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===sc)return o===Be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===rc)return o===Be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===oc)return o===Be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ac)return o===Be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===lc)return o===Be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===cc)return o===Be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===hc)return o===Be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===uc)return o===Be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===fc)return o===Be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===dc)return o===Be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===pc)return o===Be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===mc||n===gc||n===_c)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===mc)return o===Be?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===gc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===_c)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===xc||n===vc||n===na||n===yc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===xc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===vc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===na)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===yc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Zs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Ey=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Ty=`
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

}`,Cu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Co(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Ri({vertexShader:Ey,fragmentShader:Ty,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Pe(new ai(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Pu=class extends Ti{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,u=null,f=null,h=null,d=null,_=null,y=typeof XRWebGLBinding<"u",m=new Cu,g={},x=e.getContextAttributes(),E=null,S=null,P=[],R=[],p=new yt,v=null,T=null,w=new vn;w.viewport=new $e;let C=new vn;C.viewport=new $e;let F=[w,C],X=new Ll,I=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(it){let Rt=P[it];return Rt===void 0&&(Rt=new Ar,P[it]=Rt),Rt.getTargetRaySpace()},this.getControllerGrip=function(it){let Rt=P[it];return Rt===void 0&&(Rt=new Ar,P[it]=Rt),Rt.getGripSpace()},this.getHand=function(it){let Rt=P[it];return Rt===void 0&&(Rt=new Ar,P[it]=Rt),Rt.getHandSpace()};function z(it){let Rt=R.indexOf(it.inputSource);if(Rt===-1)return;let Pt=P[Rt];Pt!==void 0&&(Pt.update(it.inputSource,it.frame,c||o),Pt.dispatchEvent({type:it.type,data:it.inputSource}))}function N(){s.removeEventListener("select",z),s.removeEventListener("selectstart",z),s.removeEventListener("selectend",z),s.removeEventListener("squeeze",z),s.removeEventListener("squeezestart",z),s.removeEventListener("squeezeend",z),s.removeEventListener("end",N),s.removeEventListener("inputsourceschange",J);for(let it=0;it<P.length;it++){let Rt=R[it];Rt!==null&&(R[it]=null,P[it].disconnect(Rt))}I=null,B=null,m.reset();for(let it in g)delete g[it];if(t.setRenderTarget(E),d=null,h=null,f=null,s=null,S=null,Ot.stop(),n.isPresenting=!1,t.setPixelRatio(v),t.setSize(p.width,p.height,!1),T!==null){let it=T.camera;it.fov=T.fov,it.zoom=T.zoom,it.updateProjectionMatrix(),T=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(it){r=it,n.isPresenting===!0&&ee("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(it){a=it,n.isPresenting===!0&&ee("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(it){c=it},this.getBaseLayer=function(){return h!==null?h:d},this.getBinding=function(){return f===null&&y&&(f=new XRWebGLBinding(s,e)),f},this.getFrame=function(){return _},this.getSession=function(){return s},this.setSession=async function(it){if(s=it,s!==null){if(E=t.getRenderTarget(),s.addEventListener("select",z),s.addEventListener("selectstart",z),s.addEventListener("selectend",z),s.addEventListener("squeeze",z),s.addEventListener("squeezestart",z),s.addEventListener("squeezeend",z),s.addEventListener("end",N),s.addEventListener("inputsourceschange",J),x.xrCompatible!==!0&&await e.makeXRCompatible(),v=t.getPixelRatio(),t.getSize(p),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let Pt=null,Wt=null,It=null;x.depth&&(It=x.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Pt=x.stencil?Ki:Wi,Wt=x.stencil?Zs:_i);let qt={colorFormat:e.RGBA8,depthFormat:It,scaleFactor:r};f=this.getBinding(),h=f.createProjectionLayer(qt),s.updateRenderState({layers:[h]}),t.setPixelRatio(1),t.setSize(h.textureWidth,h.textureHeight,!1),S=new Kn(h.textureWidth,h.textureHeight,{format:vi,type:zn,depthTexture:new $i(h.textureWidth,h.textureHeight,Wt,void 0,void 0,void 0,void 0,void 0,void 0,Pt),stencilBuffer:x.stencil,colorSpace:t.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{let Pt={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,Pt),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),S=new Kn(d.framebufferWidth,d.framebufferHeight,{format:vi,type:zn,colorSpace:t.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Ot.setContext(s),Ot.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function J(it){for(let Rt=0;Rt<it.removed.length;Rt++){let Pt=it.removed[Rt],Wt=R.indexOf(Pt);Wt>=0&&(R[Wt]=null,P[Wt].disconnect(Pt))}for(let Rt=0;Rt<it.added.length;Rt++){let Pt=it.added[Rt],Wt=R.indexOf(Pt);if(Wt===-1){for(let qt=0;qt<P.length;qt++)if(qt>=R.length){R.push(Pt),Wt=qt;break}else if(R[qt]===null){R[qt]=Pt,Wt=qt;break}if(Wt===-1)break}let It=P[Wt];It&&It.connect(Pt)}}function K(it,Rt){Rt===null?it.matrixWorld.copy(it.matrix):it.matrixWorld.multiplyMatrices(Rt.matrixWorld,it.matrix),it.matrixWorldInverse.copy(it.matrixWorld).invert()}this.updateCamera=function(it){if(s===null)return;let Rt=it.near,Pt=it.far;m.texture!==null&&(m.depthNear>0&&(Rt=m.depthNear),m.depthFar>0&&(Pt=m.depthFar)),X.near=C.near=w.near=Rt,X.far=C.far=w.far=Pt,(I!==X.near||B!==X.far)&&(s.updateRenderState({depthNear:X.near,depthFar:X.far}),I=X.near,B=X.far),X.layers.mask=it.layers.mask|6,w.layers.mask=X.layers.mask&-5,C.layers.mask=X.layers.mask&-3;let Wt=it.parent,It=X.cameras;K(X,Wt);for(let qt=0;qt<It.length;qt++)K(It[qt],Wt);X.projectionMatrix.copy(w.projectionMatrix),X.projectionMatrixInverse.copy(w.projectionMatrixInverse),T===null&&it.isPerspectiveCamera&&(T={camera:it,fov:it.fov,zoom:it.zoom}),nt(it,X,Wt)};function nt(it,Rt,Pt){Pt===null?it.matrix.copy(Rt.matrixWorld):(it.matrix.copy(Pt.matrixWorld),it.matrix.invert(),it.matrix.multiply(Rt.matrixWorld)),it.matrix.decompose(it.position,it.quaternion,it.scale),it.updateMatrixWorld(!0),it.projectionMatrix.copy(Rt.projectionMatrix),it.projectionMatrixInverse.copy(Rt.projectionMatrixInverse),it.isPerspectiveCamera&&(it.fov=ll*2*Math.atan(1/it.projectionMatrix.elements[5]),it.zoom=1)}this.getCamera=function(){return X},this.getFoveation=function(){if(!(h===null&&d===null))return l},this.setFoveation=function(it){l=it,h!==null&&(h.fixedFoveation=it),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=it)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(X)},this.getCameraTexture=function(it){return g[it]};let ut=null;function Lt(it,Rt){if(u=Rt.getViewerPose(c||o),_=Rt,u!==null){let Pt=u.views;d!==null&&(t.setRenderTargetFramebuffer(S,d.framebuffer),t.setRenderTarget(S));let Wt=!1;Pt.length!==X.cameras.length&&(X.cameras.length=0,Wt=!0);for(let Nt=0;Nt<Pt.length;Nt++){let de=Pt[Nt],_e=null;if(d!==null)_e=d.getViewport(de);else{let Et=f.getViewSubImage(h,de);_e=Et.viewport,Nt===0&&(t.setRenderTargetTextures(S,Et.colorTexture,Et.depthStencilTexture),t.setRenderTarget(S))}let ht=F[Nt];ht===void 0&&(ht=new vn,ht.layers.enable(Nt),ht.viewport=new $e,F[Nt]=ht),ht.matrix.fromArray(de.transform.matrix),ht.matrix.decompose(ht.position,ht.quaternion,ht.scale),ht.projectionMatrix.fromArray(de.projectionMatrix),ht.projectionMatrixInverse.copy(ht.projectionMatrix).invert(),ht.viewport.set(_e.x,_e.y,_e.width,_e.height),Nt===0&&(X.matrix.copy(ht.matrix),X.matrix.decompose(X.position,X.quaternion,X.scale)),Wt===!0&&X.cameras.push(ht)}let It=s.enabledFeatures;if(It&&It.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&y){f=n.getBinding();let Nt=f.getDepthInformation(Pt[0]);Nt&&Nt.isValid&&Nt.texture&&m.init(Nt,s.renderState)}if(It&&It.includes("camera-access")&&y){t.state.unbindTexture(),f=n.getBinding();for(let Nt=0;Nt<Pt.length;Nt++){let de=Pt[Nt].camera;if(de){let _e=g[de];_e||(_e=new Co,g[de]=_e);let ht=f.getCameraImage(de);_e.sourceTexture=ht}}}}for(let Pt=0;Pt<P.length;Pt++){let Wt=R[Pt],It=P[Pt];Wt!==null&&It!==void 0&&It.update(Wt,Rt,c||o)}ut&&ut(it,Rt),Rt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Rt}),_=null}let Ot=new fp;Ot.setAnimationLoop(Lt),this.setAnimationLoop=function(it){ut=it},this.dispose=function(){}}},Ay=new De,Sp=new oe;Sp.set(-1,0,0,0,1,0,0,0,1);function Ry(i,t){function e(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,fu(i)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,x,E,S){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),f(m,g)):g.isMeshPhongMaterial?(r(m,g),u(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),h(m,g),g.isMeshPhysicalMaterial&&d(m,g,S)):g.isMeshMatcapMaterial?(r(m,g),_(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),y(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(o(m,g),g.isLineDashedMaterial&&a(m,g)):g.isPointsMaterial?l(m,g,x,E):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,e(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===Mn&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,e(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===Mn&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,e(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,e(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let x=t.get(g),E=x.envMap,S=x.envMapRotation;E&&(m.envMap.value=E,m.envMapRotation.value.setFromMatrix4(Ay.makeRotationFromEuler(S)).transpose(),E.isCubeTexture&&E.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Sp),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,m.aoMapTransform))}function o(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform))}function a(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,x,E){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*x,m.scale.value=E*.5,g.map&&(m.map.value=g.map,e(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function u(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function f(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function h(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function d(m,g,x){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Mn&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=x.texture,m.transmissionSamplerSize.value.set(x.width,x.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,m.specularIntensityMapTransform))}function _(m,g){g.matcap&&(m.matcap.value=g.matcap)}function y(m,g){let x=t.get(g).light;m.referencePosition.value.setFromMatrixPosition(x.matrixWorld),m.nearDistance.value=x.shadow.camera.near,m.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Cy(i,t,e,n){let s={},r={};function o(x,E){let S=E.program;n.uniformBlockBinding(x,S,s[x.id])}function a(x,E){let S=s[x.id];S===void 0&&(_(x),S=l(x),s[x.id]=S,x.addEventListener("dispose",m));let P=E.program;n.updateUBOMapping(x,P);let R=t.render.frame;r[x.id]!==R&&(c(x),r[x.id]=R)}function l(x){let E=i.createBuffer(),S=x.__size,P=x.usage;return i.bindBuffer(i.UNIFORM_BUFFER,E),i.bufferData(i.UNIFORM_BUFFER,S,P),i.bindBuffer(i.UNIFORM_BUFFER,null),E}function c(x){let E=s[x.id],S=x.uniforms,P=x.__cache;i.bindBuffer(i.UNIFORM_BUFFER,E);for(let R=0,p=S.length;R<p;R++){let v=S[R];if(Array.isArray(v))for(let T=0,w=v.length;T<w;T++)u(v[T],R,T,P);else u(v,R,0,P)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(x,E,S,P){if(h(x,E,S,P)===!0){let R=x.__offset,p=x.value;if(Array.isArray(p)){let v=0;for(let T=0;T<p.length;T++){let w=p[T],C=y(w,!0);f(w,x.__data,v),v+=C.storage/Float32Array.BYTES_PER_ELEMENT}}else f(p,x.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,R,x.__data)}}function f(x,E,S){typeof x=="number"||typeof x=="boolean"?E[S]=x:x.isMatrix3?(E[S]=x.elements[0],E[S+1]=x.elements[1],E[S+2]=x.elements[2],E[S+3]=0,E[S+4]=x.elements[3],E[S+5]=x.elements[4],E[S+6]=x.elements[5],E[S+7]=0,E[S+8]=x.elements[6],E[S+9]=x.elements[7],E[S+10]=x.elements[8],E[S+11]=0):ArrayBuffer.isView(x)?E.set(x.subarray(0,E.length-S),S):x.toArray(E,S)}function h(x,E,S,P){let R=x.value,p=E+"_"+S;if(Array.isArray(R)){P[p]===void 0&&(P[p]=[]);let v=P[p],T=!1;for(let w=0;w<R.length;w++)d(R[w],v,w)===!0&&(T=!0);return T}return d(R,P,p)}function d(x,E,S){if(E[S]===void 0)return typeof x=="number"||typeof x=="boolean"?E[S]=x:ArrayBuffer.isView(x)?E[S]=x.slice():E[S]=x.clone(),!0;{let P=E[S];if(typeof x=="number"||typeof x=="boolean"){if(P!==x)return E[S]=x,!0}else{if(ArrayBuffer.isView(x))return!0;if(P.equals(x)===!1)return P.copy(x),!0}}return!1}function _(x){let E=x.uniforms,S=0,P=16;for(let p=0,v=E.length;p<v;p++){let T=Array.isArray(E[p])?E[p]:[E[p]];for(let w=0,C=T.length;w<C;w++){let F=T[w],X=Array.isArray(F.value)?F.value:[F.value],I=Array.isArray(E[p])||Array.isArray(F.value),B=S;for(let N=0,J=X.length;N<J;N++){let K=X[N],nt=y(K,I),ut=S%P,Lt=ut%nt.boundary,Ot=ut+Lt;S+=Lt,Ot!==0&&P-Ot<nt.storage&&(S+=P-Ot),N===0&&(B=S),S+=nt.storage}let z=F.type==="int"?Int32Array:F.type==="uint"?Uint32Array:Float32Array;F.__data=new z((S-B)/Float32Array.BYTES_PER_ELEMENT),F.__offset=B}}let R=S%P;return R>0&&(S+=P-R),x.__size=S,x.__cache={},this}function y(x,E){let S={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(S.boundary=4,S.storage=4):x.isVector2?(S.boundary=8,S.storage=8):x.isVector3||x.isColor?(S.boundary=16,S.storage=12):x.isVector4?(S.boundary=16,S.storage=16):x.isMatrix3?(S.boundary=16,S.storage=48):x.isMatrix4?(S.boundary=16,S.storage=64):x.isTexture?ee("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(x)?(S.boundary=16,S.storage=x.byteLength):ee("WebGLRenderer: Unsupported uniform value type.",x),E===!0&&(S.boundary=16,S.storage=Math.ceil(S.storage/16)*16),S}function m(x){let E=x.target;E.removeEventListener("dispose",m),i.deleteBuffer(s[E.id]),delete s[E.id],delete r[E.id]}function g(){for(let x in s)i.deleteBuffer(s[x]);s={},r={}}return{bind:o,update:a,dispose:g}}var Py=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Pi=null;function Iy(){return Pi===null&&(Pi=new wo(Py,16,16,ys,xi),Pi.name="DFG_LUT",Pi.minFilter=Un,Pi.magFilter=Un,Pi.wrapS=wi,Pi.wrapT=wi,Pi.generateMipmaps=!1,Pi.needsUpdate=!0),Pi}var bc=class{constructor(t={}){let{canvas:e=Ld(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:h=!1,outputBufferType:d=zn}=t;this.isWebGLRenderer=!0;let _;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");_=n.getContextAttributes().alpha}else _=o;let y=d,m=new Set([Wl,Vl,Gl]),g=new Set([zn,_i,Ur,Zs,kl,zl]),x=new Uint32Array(4),E=new Int32Array(4),S={textures:[],min:[],max:[],resolution:[]},P=null,R=null,p=[],v=[],T=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ci,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let w=this,C=!1,F=null,X=null,I=null,B=null;this._outputColorSpace=Nn;let z=0,N=0,J=null,K=-1,nt=null,ut=new $e,Lt=new $e,Ot=null,it=new me(0),Rt=0,Pt=e.width,Wt=e.height,It=1,qt=null,Ue=null,Nt=new $e(0,0,Pt,Wt),de=new $e(0,0,Pt,Wt),_e=!1,ht=new fs,Et=new fl,Tt=!1,Ut=!1,Ct=new De,se=new V,kt=new $e,te={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ge=!1;function Ee(){return J===null?It:1}let W=n;function he(M,D){return e.getContext(M,D)}let re,Te,Mt,Ge,Kt,Qt,L,b,Z,xt,ot,ft,St,rt,at,bt,k,ct,st,At,vt,wt,Xt;try{let M={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",Bt,!1),e.addEventListener("webglcontextrestored",jt,!1),e.addEventListener("webglcontextcreationerror",j,!1),W===null){let D="webgl2";if(W=he(D,M),W===null)throw he(D)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Y()}catch(M){throw e.removeEventListener("webglcontextlost",Bt,!1),e.removeEventListener("webglcontextrestored",jt,!1),e.removeEventListener("webglcontextcreationerror",j,!1),ne("WebGLRenderer: "+M.message),M}function Y(){re=new Gx(W),re.init(),vt=new wy(W,re),Te=new Ix(W,re,t,vt),Mt=new Sy(W,re),Te.reversedDepthBuffer&&h&&Mt.buffers.depth.setReversed(!0),X=W.createFramebuffer(),I=W.createFramebuffer(),B=W.createFramebuffer(),Ge=new Xx(W),Kt=new ly,Qt=new by(W,re,Mt,Kt,Te,vt,Ge),L=new Hx(w),b=new $0(W),wt=new Cx(W,b),Z=new Vx(W,b,Ge,wt),xt=new $x(W,Z,b,wt,Ge),ct=new qx(W,Te,Qt),at=new Lx(Kt),ot=new ay(w,L,re,Te,wt,at),ft=new Ry(w,Kt),St=new hy,rt=new gy(re),k=new Rx(w,L,Mt,xt,_,l),bt=new My(w,xt,Te),Xt=new Cy(W,Ge,Te,Mt),st=new Px(W,re,Ge),At=new Wx(W,re,Ge),Ge.programs=ot.programs,w.capabilities=Te,w.extensions=re,w.properties=Kt,w.renderLists=St,w.shadowMap=bt,w.state=Mt,w.info=Ge}y!==zn&&(T=new Kx(y,e.width,e.height,a,s,r));let mt=new Pu(w,W);this.xr=mt,this.getContext=function(){return W},this.getContextAttributes=function(){return W.getContextAttributes()},this.forceContextLoss=function(){let M=re.get("WEBGL_lose_context");M&&M.loseContext()},this.forceContextRestore=function(){let M=re.get("WEBGL_lose_context");M&&M.restoreContext()},this.getPixelRatio=function(){return It},this.setPixelRatio=function(M){M!==void 0&&(It=M,this.setSize(Pt,Wt,!1))},this.getSize=function(M){return M.set(Pt,Wt)},this.setSize=function(M,D,q=!0){if(mt.isPresenting){ee("WebGLRenderer: Can't change size while VR device is presenting.");return}Pt=M,Wt=D,e.width=Math.floor(M*It),e.height=Math.floor(D*It),q===!0&&(e.style.width=M+"px",e.style.height=D+"px"),T!==null&&T.setSize(e.width,e.height),this.setViewport(0,0,M,D)},this.getDrawingBufferSize=function(M){return M.set(Pt*It,Wt*It).floor()},this.setDrawingBufferSize=function(M,D,q){Pt=M,Wt=D,It=q,e.width=Math.floor(M*q),e.height=Math.floor(D*q),this.setViewport(0,0,M,D)},this.setEffects=function(M){if(y===zn){ne("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(M){for(let D=0;D<M.length;D++)if(M[D].isOutputPass===!0){ee("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}T.setEffects(M||[])},this.getCurrentViewport=function(M){return M.copy(ut)},this.getViewport=function(M){return M.copy(Nt)},this.setViewport=function(M,D,q,H){M.isVector4?Nt.set(M.x,M.y,M.z,M.w):Nt.set(M,D,q,H),Mt.viewport(ut.copy(Nt).multiplyScalar(Ee()).round())},this.getScissor=function(M){return M.copy(de)},this.setScissor=function(M,D,q,H){M.isVector4?de.set(M.x,M.y,M.z,M.w):de.set(M,D,q,H),Mt.scissor(Lt.copy(de).multiplyScalar(Ee()).round())},this.getScissorTest=function(){return _e},this.setScissorTest=function(M){Mt.setScissorTest(_e=M)},this.setOpaqueSort=function(M){qt=M},this.setTransparentSort=function(M){Ue=M},this.getClearColor=function(M){return M.copy(k.getClearColor())},this.setClearColor=function(){k.setClearColor(...arguments)},this.getClearAlpha=function(){return k.getClearAlpha()},this.setClearAlpha=function(){k.setClearAlpha(...arguments)},this.clear=function(M=!0,D=!0,q=!0){let H=0;if(M){let A=!1;if(J!==null){let O=J.texture.format;A=m.has(O)}if(A){let O=J.texture.type,U=g.has(O),$=k.getClearColor(),et=k.getClearAlpha(),_t=$.r,Yt=$.g,Jt=$.b;U?(x[0]=_t,x[1]=Yt,x[2]=Jt,x[3]=et,W.clearBufferuiv(W.COLOR,0,x)):(E[0]=_t,E[1]=Yt,E[2]=Jt,E[3]=et,W.clearBufferiv(W.COLOR,0,E))}else H|=W.COLOR_BUFFER_BIT}D&&(H|=W.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),q&&(H|=W.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),H!==0&&W.clear(H)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(M){M.setRenderer(this),F=M},this.dispose=function(){e.removeEventListener("webglcontextlost",Bt,!1),e.removeEventListener("webglcontextrestored",jt,!1),e.removeEventListener("webglcontextcreationerror",j,!1),k.dispose(),St.dispose(),rt.dispose(),Qt.dispose(),Kt.dispose(),L.dispose(),xt.dispose(),Z.dispose(),wt.dispose(),Xt.dispose(),ot.dispose(),mt.dispose(),mt.removeEventListener("sessionstart",es),mt.removeEventListener("sessionend",$t),Xn.stop()};function Bt(M){M.preventDefault(),cu("WebGLRenderer: Context Lost."),C=!0}function jt(){cu("WebGLRenderer: Context Restored."),C=!1;let M=Ge.autoReset,D=bt.enabled,q=bt.autoUpdate,H=bt.needsUpdate,A=bt.type;Y(),Ge.autoReset=M,bt.enabled=D,bt.autoUpdate=q,bt.needsUpdate=H,bt.type=A}function j(M){ne("WebGLRenderer: A WebGL context could not be created. Reason: ",M.statusMessage)}function ve(M){let D=M.target;D.removeEventListener("dispose",ve),ue(D)}function ue(M){be(M),Kt.remove(M)}function be(M){let D=Kt.get(M).programs;D!==void 0&&(D.forEach(function(q){ot.releaseProgram(q)}),M.isShaderMaterial&&ot.releaseShaderCache(M))}this.renderBufferDirect=function(M,D,q,H,A,O){D===null&&(D=te);let U=A.isMesh&&A.matrixWorld.determinantAffine()<0,$=zt(M,D,q,H,A);Mt.setMaterial(H,U);let et=q.index,_t=1;if(H.wireframe===!0){if(et=Z.getWireframeAttribute(q),et===void 0)return;_t=2}let Yt=q.drawRange,Jt=q.attributes.position,Ft=Yt.start*_t,xe=(Yt.start+Yt.count)*_t;O!==null&&(Ft=Math.max(Ft,O.start*_t),xe=Math.min(xe,(O.start+O.count)*_t)),et!==null?(Ft=Math.max(Ft,0),xe=Math.min(xe,et.count)):Jt!=null&&(Ft=Math.max(Ft,0),xe=Math.min(xe,Jt.count));let Ve=xe-Ft;if(Ve<0||Ve===1/0)return;wt.setup(A,H,$,q,et);let ze,Ce=st;if(et!==null&&(ze=b.get(et),Ce=At,Ce.setIndex(ze)),A.isMesh)H.wireframe===!0?(Mt.setLineWidth(H.wireframeLinewidth*Ee()),Ce.setMode(W.LINES)):Ce.setMode(W.TRIANGLES);else if(A.isLine){let En=H.linewidth;En===void 0&&(En=1),Mt.setLineWidth(En*Ee()),A.isLineSegments?Ce.setMode(W.LINES):A.isLineLoop?Ce.setMode(W.LINE_LOOP):Ce.setMode(W.LINE_STRIP)}else A.isPoints?Ce.setMode(W.POINTS):A.isSprite&&Ce.setMode(W.TRIANGLES);if(A.isBatchedMesh)if(re.get("WEBGL_multi_draw"))Ce.renderMultiDraw(A._multiDrawStarts,A._multiDrawCounts,A._multiDrawCount);else{let En=A._multiDrawStarts,Vt=A._multiDrawCounts,Dn=A._multiDrawCount,Oe=et?b.get(et).bytesPerElement:1,Ns=Kt.get(H).currentProgram.getUniforms();for(let Tn=0;Tn<Dn;Tn++)Ns.setValue(W,"_gl_DrawID",Tn),Ce.render(En[Tn]/Oe,Vt[Tn])}else if(A.isInstancedMesh)Ce.renderInstances(Ft,Ve,A.count);else if(q.isInstancedBufferGeometry){let En=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,Vt=Math.min(q.instanceCount,En);Ce.renderInstances(Ft,Ve,Vt)}else Ce.render(Ft,Ve)};function Ds(M,D,q,H){F!==null&&M.isNodeMaterial&&F.setObject(H,M),Tt===!0&&at.setState(M,q,!1),M.transparent===!0&&M.side===kn&&M.forceSinglePass===!1?(M.side=Mn,M.needsUpdate=!0,dt(M,D,H),M.side=vs,M.needsUpdate=!0,dt(M,D,H),M.side=kn):dt(M,D,H)}this.compile=function(M,D,q=null){q===null&&(q=M),F!==null&&F.renderStart(M,D,q),R=rt.get(q),R.init(D),v.push(R),q.traverseVisible(function(A){A.isLight&&A.layers.test(D.layers)&&(R.pushLight(A),A.castShadow&&R.pushShadow(A))}),M!==q&&M.traverseVisible(function(A){A.isLight&&A.layers.test(D.layers)&&(R.pushLight(A),A.castShadow&&R.pushShadow(A))}),R.setupLights(),F!==null&&F.updateLights(R.state.lightsArray),Ut=this.localClippingEnabled,Tt=at.init(this.clippingPlanes,Ut),Tt===!0&&at.setGlobalState(this.clippingPlanes,D),F!==null&&bt.render(R.state.shadowsArray,q,D);let H=new Set;return M.traverse(function(A){if(!(A.isMesh||A.isPoints||A.isLine||A.isSprite))return;let O=A.material;if(O)if(Array.isArray(O))for(let U=0;U<O.length;U++){let $=O[U];Ds($,q,D,A),H.add($)}else Ds(O,q,D,A),H.add(O)}),R=v.pop(),F!==null&&F.renderEnd(),H},this.compileAsync=function(M,D,q=null){let H=this.compile(M,D,q);return new Promise(A=>{function O(){if(H.forEach(function(U){let et=Kt.get(U).currentProgram;(et===void 0||et.isReady())&&H.delete(U)}),H.size===0){A(M);return}setTimeout(O,10)}re.get("KHR_parallel_shader_compile")!==null?O():setTimeout(O,10)})};let nn=null;function Ui(M){nn&&nn(M)}function es(){Xn.stop()}function $t(){Xn.start()}let Xn=new fp;Xn.setAnimationLoop(Ui),typeof self<"u"&&Xn.setContext(self),this.setAnimationLoop=function(M){nn=M,mt.setAnimationLoop(M),M===null?Xn.stop():Xn.start()},mt.addEventListener("sessionstart",es),mt.addEventListener("sessionend",$t),this.render=function(M,D){if(D!==void 0&&D.isCamera!==!0){ne("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;F!==null&&F.renderStart(M,D);let q=mt.enabled===!0&&mt.isPresenting===!0,H=T!==null&&(J===null||q)&&T.begin(w,J);if(M.matrixWorldAutoUpdate===!0&&M.updateMatrixWorld(),D.parent===null&&D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),mt.enabled===!0&&mt.isPresenting===!0&&(T===null||T.isCompositing()===!1)&&(mt.cameraAutoUpdate===!0&&mt.updateCamera(D),D=mt.getCamera()),M.isScene===!0&&M.onBeforeRender(w,M,D,J),R=rt.get(M,v.length),R.init(D),R.state.textureUnits=Qt.getTextureUnits(),v.push(R),Ct.multiplyMatrices(D.projectionMatrix,D.matrixWorldInverse),D.isArrayCamera?Et.setFromArrayCamera(D):ht.setFromProjectionMatrix(Ct,si,D.reversedDepth),Ut=this.localClippingEnabled,Tt=at.init(this.clippingPlanes,Ut),P=St.get(M,p.length),P.init(),p.push(P),this.info.render.frame++,mt.enabled===!0&&mt.isPresenting===!0){let U=w.xr.getDepthSensingMesh();U!==null&&Fi(U,D,-1/0,w.sortObjects)}Fi(M,D,0,w.sortObjects),P.finish(),F!==null&&F.updateLights(R.state.lightsArray),w.sortObjects===!0&&P.sort(qt,Ue),ge=mt.enabled===!1||mt.isPresenting===!1||mt.hasDepthSensing()===!1,ge&&k.addToRenderList(P,M),this.info.autoReset===!0&&this.info.reset(),Tt===!0&&at.beginShadows();let A=R.state.shadowsArray;if(bt.render(A,M,D),Tt===!0&&at.endShadows(),(H&&T.hasRenderPass())===!1){let U=P.opaque,$=P.transmissive;if(R.setupLights(),D.isArrayCamera){let et=D.cameras;if($.length>0)for(let _t=0,Yt=et.length;_t<Yt;_t++){let Jt=et[_t];G(U,$,M,Jt)}ge&&k.render(M);for(let _t=0,Yt=et.length;_t<Yt;_t++){let Jt=et[_t];rr(P,M,Jt,Jt.viewport)}}else $.length>0&&G(U,$,M,D),ge&&k.render(M),rr(P,M,D)}J!==null&&N===0&&(Qt.updateMultisampleRenderTarget(J),Qt.updateRenderTargetMipmap(J)),H&&T.end(w),M.isScene===!0&&M.onAfterRender(w,M,D),wt.resetDefaultState(),K=-1,nt=null,v.pop(),v.length>0?(R=v[v.length-1],Qt.setTextureUnits(R.state.textureUnits),Tt===!0&&at.setGlobalState(w.clippingPlanes,R.state.camera)):R=null,p.pop(),p.length>0?P=p[p.length-1]:P=null,F!==null&&F.renderEnd()};function Fi(M,D,q,H){if(M.visible===!1)return;if(M.layers.test(D.layers)){if(M.isGroup)q=M.renderOrder;else if(M.isLOD)M.autoUpdate===!0&&M.update(D);else if(M.isLight)R.pushLight(M),M.castShadow&&R.pushShadow(M);else if(M.isSprite){let U=D.isArrayCamera?Et:ht;if(!M.frustumCulled||M.intersectsFrustum(U)){H&&kt.setFromMatrixPosition(M.matrixWorld).applyMatrix4(Ct);let $=xt.update(M),et=M.material;et.visible&&P.push(M,$,et,q,kt.z,null,D)}}else if(M.isMesh||M.isLine||M.isPoints){let U=D.isArrayCamera?Et:ht;if(!M.frustumCulled||M.intersectsFrustum(U)){let $=xt.update(M),et=M.material;if(H&&(M.boundingSphere!==void 0?(M.boundingSphere===null&&M.computeBoundingSphere(),kt.copy(M.boundingSphere.center)):($.boundingSphere===null&&$.computeBoundingSphere(),kt.copy($.boundingSphere.center)),kt.applyMatrix4(M.matrixWorld).applyMatrix4(Ct)),Array.isArray(et)){let _t=$.groups;for(let Yt=0,Jt=_t.length;Yt<Jt;Yt++){let Ft=_t[Yt],xe=et[Ft.materialIndex];xe&&xe.visible&&P.push(M,$,xe,q,kt.z,Ft,D)}}else et.visible&&P.push(M,$,et,q,kt.z,null,D)}}}let O=M.children;for(let U=0,$=O.length;U<$;U++)Fi(O[U],D,q,H)}function rr(M,D,q,H){let{opaque:A,transmissive:O,transparent:U}=M;R.setupLightsView(q),Tt===!0&&at.setGlobalState(w.clippingPlanes,q),H&&Mt.viewport(ut.copy(H)),A.length>0&&tt(A,D,q),O.length>0&&tt(O,D,q),U.length>0&&tt(U,D,q),Mt.buffers.depth.setTest(!0),Mt.buffers.depth.setMask(!0),Mt.buffers.color.setMask(!0),Mt.setPolygonOffset(!1)}function G(M,D,q,H){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;if(R.state.transmissionRenderTarget[H.id]===void 0){let Ft=re.has("EXT_color_buffer_half_float")||re.has("EXT_color_buffer_float");R.state.transmissionRenderTarget[H.id]=new Kn(1,1,{generateMipmaps:!0,type:Ft?xi:zn,minFilter:Yi,samples:Math.max(4,Te.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Ae.workingColorSpace})}let O=R.state.transmissionRenderTarget[H.id],U=H.viewport||ut;O.setSize(U.z*w.transmissionResolutionScale,U.w*w.transmissionResolutionScale);let $=w.getRenderTarget(),et=w.getActiveCubeFace(),_t=w.getActiveMipmapLevel();w.setRenderTarget(O),w.getClearColor(it),Rt=w.getClearAlpha(),Rt<1&&w.setClearColor(16777215,.5),w.clear(),ge&&k.render(q);let Yt=w.toneMapping;w.toneMapping=Ci;let Jt=H.viewport;if(H.viewport!==void 0&&(H.viewport=void 0),R.setupLightsView(H),Tt===!0&&at.setGlobalState(w.clippingPlanes,H),tt(M,q,H),Qt.updateMultisampleRenderTarget(O),Qt.updateRenderTargetMipmap(O),re.has("WEBGL_multisampled_render_to_texture")===!1){let Ft=!1;for(let xe=0,Ve=D.length;xe<Ve;xe++){let ze=D[xe],{object:Ce,geometry:En,material:Vt,group:Dn}=ze;if(Vt.side===kn&&Ce.layers.test(H.layers)){let Oe=Vt.side;Vt.side=Mn,Vt.needsUpdate=!0,lt(Ce,q,H,En,Vt,Dn),Vt.side=Oe,Vt.needsUpdate=!0,Ft=!0}}Ft===!0&&(Qt.updateMultisampleRenderTarget(O),Qt.updateRenderTargetMipmap(O))}w.setRenderTarget($,et,_t),w.setClearColor(it,Rt),Jt!==void 0&&(H.viewport=Jt),w.toneMapping=Yt}function tt(M,D,q){let H=D.isScene===!0?D.overrideMaterial:null;for(let A=0,O=M.length;A<O;A++){let U=M[A],{object:$,geometry:et,group:_t}=U,Yt=U.material;Yt.allowOverride===!0&&H!==null&&(Yt=H),$.layers.test(q.layers)&&lt($,D,q,et,Yt,_t)}}function lt(M,D,q,H,A,O){F!==null&&A.isNodeMaterial&&F.setObject(M,A),M.onBeforeRender(w,D,q,H,A,O),M.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,M.matrixWorld),M.normalMatrix.getNormalMatrix(M.modelViewMatrix),A.onBeforeRender(w,D,q,H,M,O),A.transparent===!0&&A.side===kn&&A.forceSinglePass===!1?(A.side=Mn,A.needsUpdate=!0,w.renderBufferDirect(q,D,H,A,M,O),A.side=vs,A.needsUpdate=!0,w.renderBufferDirect(q,D,H,A,M,O),A.side=kn):w.renderBufferDirect(q,D,H,A,M,O),M.onAfterRender(w,D,q,H,A,O)}function pt(M){let D=0;for(let q of M)q.texture!==null&&D++;return D}function dt(M,D,q){D.isScene!==!0&&(D=te);let H=Kt.get(M),A=R.state.lights,O=R.state.shadowsArray,U=A.state.version,$=ot.getParameters(M,A.state,O,D,q,R.state.lightProbeGridArray),et=ot.getProgramCacheKey($),_t=H.programs;H.environment=M.isMeshStandardMaterial||M.isMeshLambertMaterial||M.isMeshPhongMaterial?D.environment:null,H.fog=D.fog;let Yt=M.isMeshStandardMaterial||M.isMeshLambertMaterial&&!M.envMap||M.isMeshPhongMaterial&&!M.envMap;H.envMap=L.get(M.envMap||H.environment,Yt),H.envMapRotation=H.environment!==null&&M.envMap===null?D.environmentRotation:M.envMapRotation,_t===void 0&&(M.addEventListener("dispose",ve),_t=new Map,H.programs=_t,H.programVariants=new Map);let Jt=_t.get(et);if(Jt!==void 0){if(H.currentProgram===Jt&&H.lightsStateVersion===U)return Gt(M,$),Jt}else $.uniforms=ot.getUniforms(M),F!==null&&M.isNodeMaterial&&F.build(M,q,$),M.onBeforeCompile($,w),Jt=ot.acquireProgram($,et),_t.set(et,Jt),H.uniforms=$.uniforms;let Ft=H.uniforms;return(!M.isShaderMaterial&&!M.isRawShaderMaterial||M.clipping===!0)&&(Ft.clippingPlanes=at.uniform),Gt(M,$),H.needsLights=ce(M),H.lightsStateVersion=U,H.needsLights&&(Ft.ambientLightColor.value=A.state.ambient,Ft.lightProbe.value=A.state.probe,Ft.sunLights.value=A.state.sun,Ft.sunLightShadows.value=A.state.sunShadow,Ft.directionalLights.value=A.state.directional,Ft.directionalLightShadows.value=A.state.directionalShadow,Ft.spotLights.value=A.state.spot,Ft.spotLightShadows.value=A.state.spotShadow,Ft.rectAreaLights.value=A.state.rectArea,Ft.ltc_1.value=A.state.rectAreaLTC1,Ft.ltc_2.value=A.state.rectAreaLTC2,Ft.pointLights.value=A.state.point,Ft.pointLightShadows.value=A.state.pointShadow,Ft.hemisphereLights.value=A.state.hemi,Ft.sunShadowMatrix.value=A.state.sunShadowMatrix,Ft.sunShadowCascade.value=A.state.sunShadowCascade,Ft.directionalShadowMatrix.value=A.state.directionalShadowMatrix,Ft.spotLightMatrix.value=A.state.spotLightMatrix,Ft.spotLightMap.value=A.state.spotLightMap,Ft.pointShadowMatrix.value=A.state.pointShadowMatrix),H.numLightProbeGrids=pt(R.state.lightProbeGridArray),H.currentProgram=Jt,H.uniformsList=null,Jt}function gt(M,D,q,H,A){let O=Kt.get(M),U=O.currentProgram.id+","+H+","+A,$=O.programVariants.get(U);return $===void 0?($=dt(M,D,q),O.programVariants.set(U,$)):(O.currentProgram=$,O.uniformsList=null,O.outputColorSpace=H,O.toneMapping=A),$}function Ht(M){if(M.uniformsList===null){let D=M.currentProgram.getUniforms();M.uniformsList=Or.seqWithValue(D.seq,M.uniforms)}return M.uniformsList}function Gt(M,D){let q=Kt.get(M);q.outputColorSpace=D.outputColorSpace,q.batching=D.batching,q.batchingColor=D.batchingColor,q.instancing=D.instancing,q.instancingColor=D.instancingColor,q.instancingMorph=D.instancingMorph,q.skinning=D.skinning,q.morphTargets=D.morphTargets,q.morphNormals=D.morphNormals,q.morphColors=D.morphColors,q.morphTargetsCount=D.morphTargetsCount,q.numClippingPlanes=D.numClippingPlanes,q.numIntersection=D.numClipIntersection,q.vertexAlphas=D.vertexAlphas,q.vertexTangents=D.vertexTangents,q.toneMapping=D.toneMapping}function zt(M,D,q,H,A){D.isScene!==!0&&(D=te),Qt.resetTextureUnits();let O=D.fog,U=H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial?D.environment:null,$=J===null?w.outputColorSpace:J.isXRRenderTarget===!0?J.texture.colorSpace:Ae.workingColorSpace,et=H.isMeshStandardMaterial||H.isMeshLambertMaterial&&!H.envMap||H.isMeshPhongMaterial&&!H.envMap,_t=L.get(H.envMap||U,et),Yt=H.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,Jt=!!q.attributes.tangent&&(!!H.normalMap||H.anisotropy>0),Ft=!!q.morphAttributes.position,xe=!!q.morphAttributes.normal,Ve=!!q.morphAttributes.color,ze=Ci;H.toneMapped&&(J===null||J.isXRRenderTarget===!0)&&(ze=w.toneMapping);let Ce=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,En=Ce!==void 0?Ce.length:0,Vt=Kt.get(H),Dn=R.state.lights;if(Tt===!0&&(Ut===!0||M!==nt)){let Ye=M===nt&&H.id===K;at.setState(H,M,Ye)}let Oe=!1,Ns=!1;H.version===Vt.__version?Vt.needsLights&&Vt.lightsStateVersion!==Dn.state.version||A.isBatchedMesh&&Vt.batching===!1||!A.isBatchedMesh&&Vt.batching===!0||A.isBatchedMesh&&Vt.batchingColor===!0&&A._colorsTexture===null||A.isBatchedMesh&&Vt.batchingColor===!1&&A._colorsTexture!==null||A.isInstancedMesh&&Vt.instancing===!1||!A.isInstancedMesh&&Vt.instancing===!0||A.isSkinnedMesh&&Vt.skinning===!1||!A.isSkinnedMesh&&Vt.skinning===!0||A.isInstancedMesh&&Vt.instancingColor===!0&&A.instanceColor===null||A.isInstancedMesh&&Vt.instancingColor===!1&&A.instanceColor!==null||A.isInstancedMesh&&Vt.instancingMorph===!0&&A.morphTexture===null||A.isInstancedMesh&&Vt.instancingMorph===!1&&A.morphTexture!==null||Vt.envMap!==_t||H.fog===!0&&Vt.fog!==O||Vt.numClippingPlanes!==void 0&&(Vt.numClippingPlanes!==at.numPlanes||Vt.numIntersection!==at.numIntersection)||Vt.vertexAlphas!==Yt||Vt.vertexTangents!==Jt||Vt.morphTargets!==Ft||Vt.morphNormals!==xe||Vt.morphColors!==Ve||Vt.morphTargetsCount!==En||Vt.numLightProbeGrids!==pt(R.state.lightProbeGridArray)?Oe=!0:(Vt.outputColorSpace!==$||Vt.toneMapping!==ze)&&(Ns=!0):(Oe=!0,Vt.__version=H.version);let Tn=Vt.currentProgram;(Oe===!0||Ns===!0)&&(Tn=Ns===!0?gt(H,D,A,$,ze):dt(H,D,A),F&&H.isNodeMaterial&&F.onUpdateProgram(H,Tn,Vt));let Ra=!1,ns=!1,Us=!1,Le=Tn.getUniforms(),xn=Vt.uniforms;if(Mt.useProgram(Tn.program)&&(Ra=!0,ns=!0,Us=!0),H.id!==K&&(K=H.id,ns=!0),Ra||nt!==M){Mt.buffers.depth.getReversed()&&M.reversedDepth!==!0&&(M._reversedDepth=!0,M.updateProjectionMatrix()),Le.setValue(W,"projectionMatrix",M.projectionMatrix),Le.setValue(W,"viewMatrix",M.matrixWorldInverse);let fn=Le.map.cameraPosition;fn!==void 0&&fn.setValue(W,se.setFromMatrixPosition(M.matrixWorld)),Te.logarithmicDepthBuffer&&Le.setValue(W,"logDepthBufFC",2/(Math.log(M.far+1)/Math.LN2)),(H.isMeshPhongMaterial||H.isMeshToonMaterial||H.isMeshLambertMaterial||H.isMeshBasicMaterial||H.isMeshStandardMaterial||H.isShaderMaterial)&&Le.setValue(W,"isOrthographic",M.isOrthographicCamera===!0),nt!==M&&(nt=M,ns=!0,Us=!0)}if(Vt.needsLights&&(Dn.state.sunShadowMap.length>0&&Le.setValue(W,"sunShadowMap",Dn.state.sunShadowMap,Qt),Dn.state.directionalShadowMap.length>0&&Le.setValue(W,"directionalShadowMap",Dn.state.directionalShadowMap,Qt),Dn.state.spotShadowMap.length>0&&Le.setValue(W,"spotShadowMap",Dn.state.spotShadowMap,Qt),Dn.state.pointShadowMap.length>0&&Le.setValue(W,"pointShadowMap",Dn.state.pointShadowMap,Qt)),A.isSkinnedMesh){Le.setOptional(W,A,"bindMatrix"),Le.setOptional(W,A,"bindMatrixInverse");let Ye=A.skeleton;Ye&&(Ye.boneTexture===null&&Ye.computeBoneTexture(),Le.setValue(W,"boneTexture",Ye.boneTexture,Qt))}A.isBatchedMesh&&(Le.setOptional(W,A,"batchingTexture"),Le.setValue(W,"batchingTexture",A._matricesTexture,Qt),Le.setOptional(W,A,"batchingIdTexture"),Le.setValue(W,"batchingIdTexture",A._indirectTexture,Qt),Le.setOptional(W,A,"batchingColorTexture"),A._colorsTexture!==null&&Le.setValue(W,"batchingColorTexture",A._colorsTexture,Qt));let fi=q.morphAttributes;if((fi.position!==void 0||fi.normal!==void 0||fi.color!==void 0)&&ct.update(A,q,Tn),(ns||Vt.receiveShadow!==A.receiveShadow)&&(Vt.receiveShadow=A.receiveShadow,Le.setValue(W,"receiveShadow",A.receiveShadow)),(H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial)&&H.envMap===null&&D.environment!==null&&(xn.envMapIntensity.value=D.environmentIntensity),xn.dfgLUT!==void 0&&(xn.dfgLUT.value=Iy()),ns){if(Le.setValue(W,"toneMappingExposure",w.toneMappingExposure),Vt.needsLights&&Zt(xn,Us),O&&H.fog===!0&&ft.refreshFogUniforms(xn,O),ft.refreshMaterialUniforms(xn,H,It,Wt,R.state.transmissionRenderTarget[M.id]),Vt.needsLights&&Vt.numLightProbeGrids>0){let Ye=S,fn=0;for(let Oi of R.state.lightProbeGridArray)Oi.texture!==null&&(Ye.textures[fn]=Oi.texture,Ye.min[fn]=Oi.boundingBox.min,Ye.max[fn]=Oi.boundingBox.max,Ye.resolution[fn]=Oi.resolution,fn++);for(let Oi in Ye)Ye[Oi].length=fn;xn.probesSH.value=Ye.textures,xn.probesMin.value=Ye.min,xn.probesMax.value=Ye.max,xn.probesResolution.value=Ye.resolution}Or.upload(W,Ht(Vt),xn,Qt)}if(H.isShaderMaterial&&H.uniformsNeedUpdate===!0&&(Or.upload(W,Ht(Vt),xn,Qt),H.uniformsNeedUpdate=!1),H.isSpriteMaterial&&Le.setValue(W,"center",A.center),Le.setValue(W,"modelViewMatrix",A.modelViewMatrix),Le.setValue(W,"normalMatrix",A.normalMatrix),Le.setValue(W,"modelMatrix",A.matrixWorld),H.uniformsGroups!==void 0){let Ye=H.uniformsGroups;for(let fn=0,Oi=Ye.length;fn<Oi;fn++){let vf=Ye[fn];Xt.update(vf,Tn),Xt.bind(vf,Tn)}}return Tn}function Zt(M,D){M.ambientLightColor.needsUpdate=D,M.lightProbe.needsUpdate=D,M.sunLights.needsUpdate=D,M.sunLightShadows.needsUpdate=D,M.directionalLights.needsUpdate=D,M.directionalLightShadows.needsUpdate=D,M.pointLights.needsUpdate=D,M.pointLightShadows.needsUpdate=D,M.spotLights.needsUpdate=D,M.spotLightShadows.needsUpdate=D,M.rectAreaLights.needsUpdate=D,M.hemisphereLights.needsUpdate=D}function ce(M){return M.isMeshLambertMaterial||M.isMeshToonMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isShadowMaterial||M.isShaderMaterial&&M.lights===!0}this.getActiveCubeFace=function(){return z},this.getActiveMipmapLevel=function(){return N},this.getRenderTarget=function(){return J},this.setRenderTargetTextures=function(M,D,q){let H=Kt.get(M);H.__autoAllocateDepthBuffer=M.resolveDepthBuffer===!1,H.__autoAllocateDepthBuffer===!1&&(H.__useRenderToTexture=!1),Kt.get(M.texture).__webglTexture=D,Kt.get(M.depthTexture).__webglTexture=H.__autoAllocateDepthBuffer?void 0:q,H.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(M,D){let q=Kt.get(M);q.__webglFramebuffer=D,q.__useDefaultFramebuffer=D===void 0},this.setRenderTarget=function(M,D=0,q=0){J=M,z=D,N=q;let H=null,A=!1,O=!1;if(M){let $=Kt.get(M);if($.__useDefaultFramebuffer!==void 0){Mt.bindFramebuffer(W.FRAMEBUFFER,$.__webglFramebuffer),ut.copy(M.viewport),Lt.copy(M.scissor),Ot=M.scissorTest,Mt.viewport(ut),Mt.scissor(Lt),Mt.setScissorTest(Ot),K=-1;return}else if($.__webglFramebuffer===void 0)Qt.setupRenderTarget(M);else if($.__hasExternalTextures)Qt.rebindTextures(M,Kt.get(M.texture).__webglTexture,Kt.get(M.depthTexture).__webglTexture);else if(M.depthBuffer){let Yt=M.depthTexture;if($.__boundDepthTexture!==Yt){if(Yt!==null&&Kt.has(Yt)&&(M.width!==Yt.image.width||M.height!==Yt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Qt.setupDepthRenderbuffer(M)}}let et=M.texture;(et.isData3DTexture||et.isDataArrayTexture||et.isCompressedArrayTexture)&&(O=!0);let _t=Kt.get(M).__webglFramebuffer;M.isWebGLCubeRenderTarget?(Array.isArray(_t[D])?H=_t[D][q]:H=_t[D],A=!0):M.samples>0&&Qt.useMultisampledRTT(M)===!1?H=Kt.get(M).__webglMultisampledFramebuffer:Array.isArray(_t)?H=_t[q]:H=_t,ut.copy(M.viewport),Lt.copy(M.scissor),Ot=M.scissorTest}else ut.copy(Nt).multiplyScalar(It).floor(),Lt.copy(de).multiplyScalar(It).floor(),Ot=_e;if(q!==0&&(H=X),Mt.bindFramebuffer(W.FRAMEBUFFER,H)&&Mt.drawBuffers(M,H),Mt.viewport(ut),Mt.scissor(Lt),Mt.setScissorTest(Ot),A){let $=Kt.get(M.texture);W.framebufferTexture2D(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_CUBE_MAP_POSITIVE_X+D,$.__webglTexture,q)}else if(O){let $=D;for(let et=0;et<M.textures.length;et++){let _t=Kt.get(M.textures[et]);W.framebufferTextureLayer(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0+et,_t.__webglTexture,q,$)}}else if(M!==null&&q!==0){let $=Kt.get(M.texture);W.framebufferTexture2D(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,$.__webglTexture,q)}K=-1};function pe(M){let D=Kt.get(M);return(D.__readFormat!==M.format||D.__readType!==M.type)&&(D.__readFormat=M.format,D.__readType=M.type,D.__formatReadable=Te.textureFormatReadable(M.format),D.__typeReadable=Te.textureTypeReadable(M.type)),D}this.readRenderTargetPixels=function(M,D,q,H,A,O,U,$=0){if(!(M&&M.isWebGLRenderTarget)){ne("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let et=Kt.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&U!==void 0&&(et=et[U],Array.isArray(et)&&(et=et[0])),et){Mt.bindFramebuffer(W.FRAMEBUFFER,et);try{let _t=M.textures[$],Yt=_t.format,Jt=_t.type;M.textures.length>1&&W.readBuffer(W.COLOR_ATTACHMENT0+$);let Ft=pe(_t);if(Ft.__formatReadable===!1){ne("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ft.__typeReadable===!1){ne("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}D>=0&&D<=M.width-H&&q>=0&&q<=M.height-A&&W.readPixels(D,q,H,A,vt.convert(Yt),vt.convert(Jt),O)}finally{let _t=J!==null?Kt.get(J).__webglFramebuffer:null;Mt.bindFramebuffer(W.FRAMEBUFFER,_t)}}},this.readRenderTargetPixelsAsync=async function(M,D,q,H,A,O,U,$=0){if(!(M&&M.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let et=Kt.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&U!==void 0&&(et=et[U],Array.isArray(et)&&(et=et[0])),et)if(D>=0&&D<=M.width-H&&q>=0&&q<=M.height-A){Mt.bindFramebuffer(W.FRAMEBUFFER,et);let _t=M.textures[$],Yt=_t.format,Jt=_t.type;M.textures.length>1&&W.readBuffer(W.COLOR_ATTACHMENT0+$);let Ft=pe(_t);if(Ft.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ft.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let xe=W.createBuffer();W.bindBuffer(W.PIXEL_PACK_BUFFER,xe),W.bufferData(W.PIXEL_PACK_BUFFER,O.byteLength,W.STREAM_READ),W.readPixels(D,q,H,A,vt.convert(Yt),vt.convert(Jt),0),W.bindBuffer(W.PIXEL_PACK_BUFFER,null);let Ve=J!==null?Kt.get(J).__webglFramebuffer:null;Mt.bindFramebuffer(W.FRAMEBUFFER,Ve);let ze=W.fenceSync(W.SYNC_GPU_COMMANDS_COMPLETE,0);return W.flush(),await Nd(W,ze,4),W.bindBuffer(W.PIXEL_PACK_BUFFER,xe),W.getBufferSubData(W.PIXEL_PACK_BUFFER,0,O),W.bindBuffer(W.PIXEL_PACK_BUFFER,null),W.deleteBuffer(xe),W.deleteSync(ze),O}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(M,D=null,q=0){let H=Math.pow(2,-q),A=Math.floor(M.image.width*H),O=Math.floor(M.image.height*H),U=D!==null?D.x:0,$=D!==null?D.y:0;Qt.setTexture2D(M,0),W.copyTexSubImage2D(W.TEXTURE_2D,q,0,0,U,$,A,O),Mt.unbindTexture()},this.copyTextureToTexture=function(M,D,q=null,H=null,A=0,O=0){let U,$,et,_t,Yt,Jt,Ft,xe,Ve,ze=M.isCompressedTexture?M.mipmaps[O]:M.image;if(q!==null)U=q.max.x-q.min.x,$=q.max.y-q.min.y,et=q.isBox3?q.max.z-q.min.z:1,_t=q.min.x,Yt=q.min.y,Jt=q.isBox3?q.min.z:0;else{let Le=Math.pow(2,-A);U=Math.floor(ze.width*Le),$=Math.floor(ze.height*Le),M.isDataArrayTexture?et=ze.depth:M.isData3DTexture?et=Math.floor(ze.depth*Le):et=1,_t=0,Yt=0,Jt=0}H!==null?(Ft=H.x,xe=H.y,Ve=H.z):(Ft=0,xe=0,Ve=0);let Ce=vt.convert(D.format),En=vt.convert(D.type),Vt;D.isData3DTexture?(Qt.setTexture3D(D,0),Vt=W.TEXTURE_3D):D.isDataArrayTexture||D.isCompressedArrayTexture?(Qt.setTexture2DArray(D,0),Vt=W.TEXTURE_2D_ARRAY):(Qt.setTexture2D(D,0),Vt=W.TEXTURE_2D),Mt.activeTexture(W.TEXTURE0),Mt.pixelStorei(W.UNPACK_FLIP_Y_WEBGL,D.flipY),Mt.pixelStorei(W.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),Mt.pixelStorei(W.UNPACK_ALIGNMENT,D.unpackAlignment);let Dn=Mt.getParameter(W.UNPACK_ROW_LENGTH),Oe=Mt.getParameter(W.UNPACK_IMAGE_HEIGHT),Ns=Mt.getParameter(W.UNPACK_SKIP_PIXELS),Tn=Mt.getParameter(W.UNPACK_SKIP_ROWS),Ra=Mt.getParameter(W.UNPACK_SKIP_IMAGES);Mt.pixelStorei(W.UNPACK_ROW_LENGTH,ze.width),Mt.pixelStorei(W.UNPACK_IMAGE_HEIGHT,ze.height),Mt.pixelStorei(W.UNPACK_SKIP_PIXELS,_t),Mt.pixelStorei(W.UNPACK_SKIP_ROWS,Yt),Mt.pixelStorei(W.UNPACK_SKIP_IMAGES,Jt);let ns=M.isDataArrayTexture||M.isData3DTexture,Us=D.isDataArrayTexture||D.isData3DTexture;if(M.isDepthTexture){let Le=Kt.get(M),xn=Kt.get(D),fi=Kt.get(Le.__renderTarget),Ye=Kt.get(xn.__renderTarget);Mt.bindFramebuffer(W.READ_FRAMEBUFFER,fi.__webglFramebuffer),Mt.bindFramebuffer(W.DRAW_FRAMEBUFFER,Ye.__webglFramebuffer);for(let fn=0;fn<et;fn++)ns&&(W.framebufferTextureLayer(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,Kt.get(M).__webglTexture,A,Jt+fn),W.framebufferTextureLayer(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,Kt.get(D).__webglTexture,O,Ve+fn)),W.blitFramebuffer(_t,Yt,_t+U,Yt+$,Ft,xe,Ft+U,xe+$,W.DEPTH_BUFFER_BIT,W.NEAREST);Mt.bindFramebuffer(W.READ_FRAMEBUFFER,null),Mt.bindFramebuffer(W.DRAW_FRAMEBUFFER,null)}else if(A!==0||M.isRenderTargetTexture||Kt.has(M)){let Le=Kt.get(M),xn=Kt.get(D);Mt.bindFramebuffer(W.READ_FRAMEBUFFER,I),Mt.bindFramebuffer(W.DRAW_FRAMEBUFFER,B);for(let fi=0;fi<et;fi++)ns?W.framebufferTextureLayer(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,Le.__webglTexture,A,Jt+fi):W.framebufferTexture2D(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,Le.__webglTexture,A),Us?W.framebufferTextureLayer(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,xn.__webglTexture,O,Ve+fi):W.framebufferTexture2D(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,xn.__webglTexture,O),A!==0?W.blitFramebuffer(_t,Yt,_t+U,Yt+$,Ft,xe,Ft+U,xe+$,W.COLOR_BUFFER_BIT,W.NEAREST):Us?W.copyTexSubImage3D(Vt,O,Ft,xe,Ve+fi,_t,Yt,U,$):W.copyTexSubImage2D(Vt,O,Ft,xe,_t,Yt,U,$);Mt.bindFramebuffer(W.READ_FRAMEBUFFER,null),Mt.bindFramebuffer(W.DRAW_FRAMEBUFFER,null)}else Us?M.isDataTexture||M.isData3DTexture?W.texSubImage3D(Vt,O,Ft,xe,Ve,U,$,et,Ce,En,ze.data):D.isCompressedArrayTexture?W.compressedTexSubImage3D(Vt,O,Ft,xe,Ve,U,$,et,Ce,ze.data):W.texSubImage3D(Vt,O,Ft,xe,Ve,U,$,et,Ce,En,ze):M.isDataTexture?W.texSubImage2D(W.TEXTURE_2D,O,Ft,xe,U,$,Ce,En,ze.data):M.isCompressedTexture?W.compressedTexSubImage2D(W.TEXTURE_2D,O,Ft,xe,ze.width,ze.height,Ce,ze.data):W.texSubImage2D(W.TEXTURE_2D,O,Ft,xe,U,$,Ce,En,ze);Mt.pixelStorei(W.UNPACK_ROW_LENGTH,Dn),Mt.pixelStorei(W.UNPACK_IMAGE_HEIGHT,Oe),Mt.pixelStorei(W.UNPACK_SKIP_PIXELS,Ns),Mt.pixelStorei(W.UNPACK_SKIP_ROWS,Tn),Mt.pixelStorei(W.UNPACK_SKIP_IMAGES,Ra),O===0&&D.generateMipmaps===!0&&D.mipmapsAutoUpdate===!0&&W.generateMipmap(Vt),Mt.unbindTexture()},this.initRenderTarget=function(M){Kt.get(M).__webglFramebuffer===void 0&&Qt.setupRenderTarget(M)},this.initTexture=function(M){M.isCubeTexture?Qt.setTextureCube(M,0):M.isData3DTexture?Qt.setTexture3D(M,0):M.isDataArrayTexture||M.isCompressedArrayTexture?Qt.setTexture2DArray(M,0):Qt.setTexture2D(M,0),Mt.unbindTexture()},this.resetState=function(){z=0,N=0,J=null,Mt.reset(),wt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return si}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Ae._getDrawingBufferColorSpace(t),e.unpackColorSpace=Ae._getUnpackColorSpace()}};var Tc=class extends Xi{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let t=new Ai;t.deleteAttribute("uv");let e=new Cn({side:Mn}),n=new Cn,s=new qo(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new Pe(t,e);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let o=new zs(t,n,6),a=new rn;a.position.set(-10.906,2.009,1.846),a.rotation.set(0,-.195,0),a.scale.set(2.328,7.905,4.651),a.updateMatrix(),o.setMatrixAt(0,a.matrix),a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),a.updateMatrix(),o.setMatrixAt(1,a.matrix),a.position.set(6.167,.857,7.803),a.rotation.set(0,.561,0),a.scale.set(3.927,6.285,3.687),a.updateMatrix(),o.setMatrixAt(2,a.matrix),a.position.set(-2.017,.018,6.124),a.rotation.set(0,.333,0),a.scale.set(2.002,4.566,2.064),a.updateMatrix(),o.setMatrixAt(3,a.matrix),a.position.set(2.291,-.756,-2.621),a.rotation.set(0,-.286,0),a.scale.set(1.546,1.552,1.496),a.updateMatrix(),o.setMatrixAt(4,a.matrix),a.position.set(-2.193,-.369,-5.547),a.rotation.set(0,.516,0),a.scale.set(3.875,3.487,2.986),a.updateMatrix(),o.setMatrixAt(5,a.matrix),this.add(o);let l=new Pe(t,zr(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);let c=new Pe(t,zr(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);let u=new Pe(t,zr(17));u.position.set(14.904,12.198,-1.832),u.scale.set(.15,4.265,6.331),this.add(u);let f=new Pe(t,zr(43));f.position.set(-.462,8.89,14.52),f.scale.set(4.38,5.441,.088),this.add(f);let h=new Pe(t,zr(20));h.position.set(3.235,11.486,-12.541),h.scale.set(2.5,2,.1),this.add(h);let d=new Pe(t,zr(100));d.position.set(0,20,0),d.scale.set(1,.1,1),this.add(d)}dispose(){let t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(let e of t)e.dispose()}};function zr(i){return new Ho({color:0,emissive:16777215,emissiveIntensity:i})}var jn=(i,t,e)=>new V(i,t,e),wp=new me,Hr=1,Ac=i=>{Hr=i},Ms=(i,t)=>Math.max(t,Math.round(i*Hr)),ci=class{constructor(){this.parts=[],this.stack=[new De]}group({p:t=[0,0,0],r:e=[0,0,0],s:n=1},s){let r=new De().compose(jn(...t),new sn().setFromEuler(new Zn(...e)),Array.isArray(n)?jn(...n):jn(n,n,n));this.stack.push(this.stack.at(-1).clone().multiply(r)),s(),this.stack.pop()}add(t,e,n={}){let{m:s=0,r=.82,p:o=[0,0,0],rot:a=[0,0,0],s:l=1}=n,c=t.index?t:Ly(t),u=new De().compose(jn(...o),new sn().setFromEuler(new Zn(...a)),Array.isArray(l)?jn(...l):jn(l,l,l)),f=this.stack.at(-1).clone().multiply(u);return c.applyMatrix4(f),this.parts.push({g:c,color:e,m:s,r,flip:f.determinant()<0}),this}ell(t,e,n,s,r){let o=new ko(1,Ms(r?.w??14,5),Ms(r?.h??9,4));return o.scale(t,e,n),this.add(o,s,r)}box(t,e,n,s,r){return this.add(new Ai(t,e,n),s,r)}cyl(t,e,n,s,r){return this.add(new ds(t,e,n,Ms(r?.w??16,6),1,r?.open??!1),s,r)}torus(t,e,n,s){let r=new Ws(t,e,Hr<1?4:Math.min(s?.tw??6,6),Ms(s?.w??22,10));return r.rotateX(Math.PI/2),this.add(r,n,s)}lathe(t,e,n={}){let s=new Bo(t.map(([r,o])=>new yt(r,o)),Ms(n.w??24,12),n.a0??0,n.a??Math.PI*2);return this.add(s,e,n)}rod(t,e,n,s,r={}){let o=jn(...t),a=jn(...e),l=a.clone().sub(o),c=new ds(r.rt??n,n,l.length(),Ms(r.w??8,5));return c.applyQuaternion(new sn().setFromUnitVectors(jn(0,1,0),l.clone().normalize())),c.translate((o.x+a.x)/2,(o.y+a.y)/2,(o.z+a.z)/2),this.add(c,s,r)}limb(t,e,n,s={}){let{sx:r=1,sy:o=1}=s,a=Ms(s.seg??8,3),l=Ms(s.ring??8,5),c=new Hs(t.map(m=>jn(...m)),!1,"centripetal"),u=[],f=[],h=jn(...s.up??[0,0,1]),d=m=>{let g=m*(e.length-1),x=Math.min(Math.floor(g),e.length-2),E=g-x,S=E*E*(3-2*E);return e[x]*(1-S)+e[x+1]*S},_=[],y=Hr<1?1:2;for(let m=-y;m<=a+y;m++){let g=Math.min(1,Math.max(0,m/a)),x=c.getPoint(g),E=c.getTangent(g).normalize(),S=E.clone().cross(h);S.lengthSq()<1e-4&&(S=E.clone().cross(jn(1,0,0))),S.normalize();let P=S.clone().cross(E).normalize(),R=d(g);if(m<0){let p=-m/y*Math.PI/2;x.addScaledVector(E,-Math.sin(p)*R),R*=Math.max(Math.cos(p),.001)}if(m>a){let p=(m-a)/y*Math.PI/2;x.addScaledVector(E,Math.sin(p)*R),R*=Math.max(Math.cos(p),.001)}_.push(u.length/3);for(let p=0;p<l;p++){let v=p/l*Math.PI*2,T=x.clone().addScaledVector(S,Math.cos(v)*R*r).addScaledVector(P,Math.sin(v)*R*o);u.push(T.x,T.y,T.z)}}for(let m=0;m<_.length-1;m++)for(let g=0;g<l;g++){let x=_[m]+g,E=_[m]+(g+1)%l,S=_[m+1]+g,P=_[m+1]+(g+1)%l;f.push(x,E,S,E,P,S)}return this.add(Ep(u,f),n,s)}cloth(t,e,n={}){let{folds:s=9,sx:r=1,sz:o=1,from:a=0,to:l=Math.PI*2,phase:c=0,back:u=0}=n,f=Math.max(16,Math.round((n.n??44)*Hr)),h=Math.abs(l-a-Math.PI*2)<1e-6,d=new Hs(t.map(([x,E,S=0])=>jn(x,E,S)),!1,"centripetal"),_=Math.max(1,Math.round((n.rows??9)*Hr)),y=h?f:f+1,m=[],g=[];for(let x=0;x<=_;x++){let E=d.getPoint(x/_);for(let S=0;S<y;S++){let P=a+(l-a)*S/f,R=Math.sin(P*s+c)*.6+Math.sin(P*s*.5+1.7+c)*.4,p=E.x+R*Math.max(E.z,0);m.push(Math.sin(P)*p*r,E.y,Math.cos(P)*p*o-u*(1-x/_))}}for(let x=0;x<_;x++)for(let E=0;E<f;E++){let S=h?(E+1)%f:E+1,P=x*y+E,R=x*y+S,p=(x+1)*y+E,v=(x+1)*y+S;g.push(P,R,p,R,v,p)}return this.add(Ep(m,g),e,n)}build(){let t=0,e=0;for(let{g:f}of this.parts)t+=f.attributes.position.count,e+=f.index.count;let n=new Float32Array(t*3),s=new Float32Array(t*3),r=new Float32Array(t*3),o=new Uint8Array(t*2),a=t>65535?new Uint32Array(e):new Uint16Array(e),l=0,c=0;for(let{g:f,color:h,m:d,r:_,flip:y}of this.parts){let m=f.attributes.position,g=f.attributes.normal,x=m.count;n.set(m.array,l*3),s.set(g.array,l*3),wp.set(h);let{r:E,g:S,b:P}=wp;for(let p=0;p<x;p++)r[(l+p)*3]=E,r[(l+p)*3+1]=S,r[(l+p)*3+2]=P,o[(l+p)*2]=d*255,o[(l+p)*2+1]=_*255;let R=f.index.array;for(let p=0;p<R.length;p+=3)a[c++]=R[p]+l,a[c++]=R[p+(y?2:1)]+l,a[c++]=R[p+(y?1:2)]+l;l+=x,f.dispose()}let u=new Je;return u.setAttribute("position",new yn(n,3)),u.setAttribute("normal",new yn(s,3)),u.setAttribute("color",new yn(r,3)),u.setAttribute("mr",new yn(o,2,!0)),u.setIndex(new yn(a,1)),u.computeBoundingSphere(),u.computeBoundingBox(),u}};function Ep(i,t){let e=new Je;return e.setAttribute("position",new fe(i,3)),e.setIndex(t),e.computeVertexNormals(),e}function Ly(i){let t=i.attributes.position.count;return i.setIndex([...Array(t).keys()]),i}function Tp(){let i=new Cn({vertexColors:!0,metalness:1,roughness:1,side:kn});return i.onBeforeCompile=t=>{t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
attribute vec2 mr; varying vec2 vMR;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vMR = mr;`),t.fragmentShader=t.fragmentShader.replace("#include <common>",`#include <common>
varying vec2 vMR;`).replace("#include <roughnessmap_fragment>","float roughnessFactor = roughness * vMR.y;").replace("#include <metalnessmap_fragment>","float metalnessFactor = metalness * vMR.x;")},i}var Re=Math.PI,Dy={w:{cloth:"#ece1c8",cloth2:"#d9c596",accent:"#1f7d6b",accent2:"#c08a2d",metal:"#e3b04b",steel:"#dcdcd6",mail:"#b9b7ae",leather:"#8a5a33",stone:"#dcc79d",stone2:"#b89d6b",dark:"#5b4a33",horse:"#ebe4d6",mane:"#a08f78",eleph:"#b3aca3",eleph2:"#9a938b",shield:"#1f7d6b",banner:"#f3ecd9",royal:"#bd8d35",ring:"#d9a441",wood:"#7a4f2c"},b:{cloth:"#2b3258",cloth2:"#3f4873",accent:"#a5322c",accent2:"#cf7f45",metal:"#c98350",steel:"#aeb4bd",mail:"#6a6f7a",leather:"#4a2d20",stone:"#4a4a52",stone2:"#34343c",dark:"#15151c",horse:"#33231c",mane:"#120d0b",eleph:"#5f5d63",eleph2:"#4c4a50",shield:"#a5322c",banner:"#a5322c",royal:"#1b1d31",ring:"#c67a44",wood:"#3b2619"}},Gr="#b97f55",Ny="#a56d45",la="#1d1410",Iu="#f3ead6";function Vr(i,t,e,n=1){return i.lathe([[0,0],[e,0],[e,.035],[e-.02,.055],[e-.03,.07],[0,.07]],t.stone,{r:.65,w:36}),i.torus(e-.012,.016,t.ring,{m:.95,r:.28,p:[0,.045,0],w:40}),n>1&&(i.lathe([[0,.07],[e-.07,.07],[e-.075,.115],[e-.09,.125],[0,.125]],t.stone,{r:.65,w:36}),i.torus(e-.078,.011,t.ring,{m:.95,r:.28,p:[0,.1,0],w:40})),n>1?.125:.07}function Rp(i,t,e,n,{z:s=0,big:r=1,c1:o=n.cloth,c2:a=n.cloth2,tail:l=!0}={}){let c=.034*r;i.torus(e,c,o,{p:[0,t,s],rot:[.1,0,.1],r:.9,w:22}),i.torus(e*1.03,c*.95,a,{p:[0,t+.03*r,s],rot:[-.14,.5,-.12],r:.9,w:22}),i.torus(e*.97,c,o,{p:[0,t+.062*r,s],rot:[.1,.2,-.16],r:.9,w:22}),r>1.15&&i.torus(e*.84,c,a,{p:[0,t+.098*r,s],rot:[-.1,.2,.12],r:.9,w:22}),l&&i.limb([[.02,t+.01,s-e],[.035,t-.07,s-e-.045],[.02,t-.17*r,s-e-.04]],[.03,.034,.02],o,{sx:1,sy:.35,seg:6,ring:8,r:.9,up:[1,0,0]})}function Rc(i,t,e,{z:n=0,s=1,beard:r=1,hair:o=!1}={}){i.group({p:[0,t,n],s},()=>{i.ell(.078,.096,.084,Gr,{r:.6}),i.ell(.014,.024,.018,Ny,{p:[0,-.005,.083],w:8,h:6,r:.6});for(let a of[-1,1])i.ell(.013,.009,.007,"#f3ece0",{p:[a*.032,.016,.074],w:8,h:6,r:.4}),i.ell(.0075,.0085,.006,"#120c08",{p:[a*.031,.016,.079],w:8,h:6,r:.3}),i.ell(.023,.006,.009,la,{p:[a*.032,.036,.075],rot:[0,0,a*.14],w:8,h:6});if(i.ell(.066,.052,.058,la,{p:[0,-.06,.03],w:16,h:10,r:.95}),i.limb([[0,-.07,.055],[0,-.11-.025*r,.062],[0,-.13-.05*r,.05]],[.045,.034,.008],la,{seg:5,ring:8,r:.95}),i.limb([[-.038,-.044,.07],[0,-.032,.086],[.038,-.044,.07]],[.004,.0105,.004],la,{seg:6,ring:6,r:.95}),o)for(let a of[-1,1])i.limb([[a*.07,.02,-.01],[a*.088,-.06,-.005],[a*.082,-.135,.012]],[.026,.034,.026],la,{seg:5,ring:8,r:.95})})}function Cp(i,t,e,{z:n=0,s=1,wrap:r=!0}={}){i.group({p:[0,t,n],s},()=>{i.lathe([[.101,0],[.1,.035],[.084,.085],[.052,.135],[.018,.172],[.008,.2],[0,.23]],e.steel,{m:.9,r:.3,p:[0,.02,0],w:22});for(let o=0;o<6;o++){let a=o/6*Re*2+Re/6;i.limb([[Math.sin(a)*.101,.05,Math.cos(a)*.101],[Math.sin(a)*.077,.118,Math.cos(a)*.077],[Math.sin(a)*.02,.192,Math.cos(a)*.02]],[.006,.0055,.004],e.metal,{m:.95,r:.3,seg:5,ring:5})}i.ell(.014,.017,.014,e.metal,{p:[0,.245,0],m:.95,r:.25,w:10,h:8}),i.box(.013,.05,.01,e.metal,{p:[0,-.004,.1],m:.95,r:.3}),i.cloth([[.145,-.17,.004],[.12,-.1,.003],[.1,.03,0]],e.mail,{from:Re*.27,to:Re*1.73,folds:12,n:34,rows:5,m:.75,r:.5}),r?Rp(i,.028,.094,e,{big:.8,c1:e.accent,c2:e.accent2,tail:!0}):i.torus(.102,.011,e.metal,{p:[0,.025,0],m:.95,r:.3,w:24})})}function Uy(i,t,e=.5,{o:n={}}={}){i.group(n,()=>{i.limb([[0,.03,0],[0,e*.75,0],[0,e,0]],[.023,.019,.002],t.steel,{sx:1,sy:.28,seg:8,ring:8,m:.95,r:.18,up:[0,0,1]}),i.box(.105,.019,.028,t.metal,{p:[0,.022,0],m:.95,r:.25});for(let s of[-1,1])i.ell(.016,.016,.016,t.metal,{p:[s*.055,.024,0],m:.95,r:.25,w:10,h:8});i.cyl(.0125,.0125,.085,t.leather,{p:[0,-.03,0],w:8}),i.ell(.02,.018,.018,t.metal,{p:[0,-.082,0],m:.95,r:.25,w:10,h:8})})}function Fy(i,t,e,n){i.group(n,()=>{i.lathe([[0,.052],[e*.35,.046],[e*.75,.024],[e,0],[e*.96,-.008],[0,.02]],t.shield,{rot:[Re/2,0,0],r:.55,w:30}),i.add(Oy(i,e),t.metal,{m:.95,r:.28}),i.ell(e*.24,e*.24,.035,t.metal,{p:[0,0,.045],m:.95,r:.25,w:14,h:10});for(let s=0;s<8;s++){let r=s/8*Re*2;i.ell(e*.1,e*.19,.012,s%2?t.cloth:t.metal,{p:[Math.cos(r)*e*.56,Math.sin(r)*e*.56,.033],rot:[0,0,r-Re/2],m:s%2?0:.9,r:.4,w:8,h:6})}})}var Oy=(i,t)=>new Ws(t,.013,8,34);function Pp(i,t,e,n,s,r,o=!0){i.rod([e,s,n],[e,r,n],.0115,t.wood,{w:8}),i.limb([[e,r-.005,n],[e,r+.05,n],[e,r+.14,n]],[.011,.03,.002],t.steel,{sx:1,sy:.35,m:.95,r:.2,seg:8,ring:8,up:[0,0,1]}),i.torus(.015,.006,t.metal,{p:[e,r-.015,n],m:.95,r:.3,w:12,tw:6})}function Ss(i,t,e,n,s,{cloth:r=t.cloth,bracer:o=t.metal,k:a=1}={}){i.limb([e,ca(e,n,.55),n],[.05*a,.055*a,.05*a],r,{seg:6,ring:10,r:.88}),i.limb([n,ca(n,s,.5),ca(n,s,.8)],[.05*a,.046*a,.036*a],r,{seg:5,ring:10,r:.88}),i.limb([ca(n,s,.68),ca(n,s,.9)],[.0335*a,.03*a],o,{seg:3,ring:10,m:.9,r:.3}),i.ell(.029*a,.031*a,.029*a,Gr,{p:s,w:10,h:8,r:.6})}var ca=(i,t,e)=>i.map((n,s)=>n+(t[s]-n)*e);function Cc(i,t,e,{k:n=1,plate:s=t.mail,pm:r=.75}={}){if(i.lathe([[.108*n,0],[.116*n,.05],[.142*n,.13],[.15*n,.19],[.122*n,.235],[.06*n,.262],[.05*n,.29],[0,.29]],s,{p:[0,e,0],s:[1.12,1,.86],m:r,r:.5,w:22}),r)for(let[o,a]of[[.07,.121],[.1,.131],[.13,.142],[.16,.148],[.19,.15]])i.torus(a*n,.0055,t.steel,{p:[0,e+o,0],s:[1.12,1,.86],m:.8,r:.4,w:20,tw:4})}function Ip(i,t,e,n=1){for(let s=0;s<4;s++){let r=e+.035+s*.048,o=(.121+s*.0105)*n,a=18;for(let l=0;l<a;l++){let c=(l+s%2/2)/a*Re*2;i.box((.036+s*.0035)*n,.054,.01,s===3?t.metal:t.steel,{p:[Math.sin(c)*o*1.12,r,Math.cos(c)*o*.88],rot:[-.14,c,0],m:.9,r:.34})}}}function By(i,t,e,n=1){i.torus(.146*n,.0125,t.leather,{p:[0,e,0],rot:[0,0,.78],s:[1.06,1,.92],r:.6,w:26})}function Lu(i,t,e,n){i.torus(n,.017,t.leather,{p:[0,e,0],s:[1.1,1,.9],r:.6,w:28}),i.box(.042,.04,.02,t.metal,{p:[0,e,n*.93],m:.95,r:.25})}function ky(i){let t=new ci,e=Vr(t,i,.27);return t.group({p:[0,e-.01,0],s:.8},()=>{for(let n of[-1,1])t.ell(.045,.03,.075,i.leather,{p:[n*.062,.025,.095],w:12,h:8,r:.6});t.cloth([[.185,.02,.022],[.165,.12,.018],[.135,.24,.012],[.112,.34,.004]],i.cloth,{folds:8,sx:1.05,sz:.95,r:.92}),t.cloth([[.19,.02,.022],[.183,.052,.021]],i.accent,{folds:8,sx:1.05,sz:.95,rows:2,r:.85}),t.cloth([[.152,.22,.01],[.134,.3,.006],[.114,.36,0]],i.mail,{folds:12,sx:1.08,sz:.94,rows:5,m:.75,r:.5}),Cc(t,i,.33),Lu(t,i,.35,.117),By(t,i,.465),Ss(t,i,[-.145,.53,0],[-.225,.42,.035],[-.215,.455,.15]),Pp(t,i,-.215,.15,0,.92),Ss(t,i,[.145,.53,0],[.215,.42,.05],[.13,.41,.16]),Fy(t,i,.175,{p:[.13,.38,.21],r:[-.12,.2,0]}),t.cyl(.045,.05,.07,Gr,{p:[0,.625,.005],w:12,r:.6}),Rc(t,.715,i,{z:.012,beard:.3}),Cp(t,.768,i,{z:-.004})}),t.build()}function zy(i){let t=new ci,e=Vr(t,i,.38),n=i.dark;return t.group({p:[0,e-.07,0],s:[1.12,1.06,1.12]},()=>{t.lathe([[.3,.07],[.295,.12],[.275,.16],[.25,.4],[.245,.6],[.275,.65],[.315,.7],[.315,.76],[.215,.76],[.215,.68],[0,.68]],i.stone,{r:.85,w:40}),t.cyl(.214,.214,.01,n,{p:[0,.69,0],w:32,r:1});for(let[s,r]of[[.16,.277],[.43,.252],[.625,.26]])t.torus(r,.011,i.stone2,{p:[0,s,0],r:.8,w:36});t.torus(.315,.014,i.ring,{p:[0,.735,0],m:.95,r:.3,w:40});for(let s=0;s<4;s++){let r=s*Re/2;t.group({r:[0,r,0]},()=>{t.box(.12,.2,.06,n,{p:[0,.24,.252],r:1}),t.cyl(.066,.066,.06,n,{p:[0,.34,.247],rot:[Re/2,0,0],w:22,r:1});for(let o of[-1,1])t.cyl(.0145,.0145,.17,i.ring,{p:[o*.068,.235,.282],w:10,r:.6}),t.box(.04,.018,.038,i.stone2,{p:[o*.068,.322,.276],r:.6});for(let o=0;o<9;o++){let a=-.35+o/8*(Re+.7);t.box(.034,.03,.036,o%2?i.accent:i.cloth,{p:[Math.cos(a)*.082,.345+Math.sin(a)*.082,.266],rot:[0,0,a],r:.6})}})}for(let s=0;s<24;s++)t.group({r:[0,s/24*Re*2,0]},()=>t.box(.014,.115,.014,i.accent2,{p:[0,.53,.252],rot:[0,0,s%2?.58:-.58],m:.5,r:.5}));for(let s=0;s<8;s++){let r=(s+.5)/8*Re*2;t.group({p:[Math.sin(r)*.268,.755,Math.cos(r)*.268],r:[0,r,0]},()=>{t.box(.15,.07,.09,i.stone,{p:[0,.035,0],r:.8}),t.box(.09,.06,.09,i.stone,{p:[0,.1,0],r:.8}),t.box(.1,.012,.096,i.ring,{p:[0,.135,0],m:.9,r:.35})})}}),t.build()}function Hy(i){let t=new ci,e=Vr(t,i,.37);return t.group({p:[0,e-.005,-.01],s:[1.12,1.06,1]},()=>{let n=i.horse,s=i.mane,r={r:.6,seg:10,ring:12};t.limb([[0,.42,-.235],[0,.435,-.12],[0,.41,.02],[0,.445,.16]],[.105,.128,.118,.112],n,{...r,seg:14,ring:16,sx:.92,up:[0,1,0]}),t.ell(.105,.12,.1,n,{p:[0,.44,-.2],r:.6}),t.ell(.098,.118,.09,n,{p:[0,.455,.165],r:.6});let o=1.26;t.group({p:[0,.47*(1-o),.13*(1-o)],s:o},()=>{t.limb([[0,.47,.15],[0,.62,.235],[0,.76,.255],[0,.835,.275]],[.1,.078,.058,.05],n,{...r,sx:.72,sy:1.12,up:[0,0,1]}),t.limb([[0,.835,.25],[0,.81,.33],[0,.735,.395],[0,.7,.415]],[.055,.056,.038,.034],n,{...r,sx:.8,sy:1.05,up:[0,1,0]}),t.ell(.012,.012,.008,"#1b1210",{p:[.018,.708,.448],w:8,h:6}),t.ell(.012,.012,.008,"#1b1210",{p:[-.018,.708,.448],w:8,h:6});for(let l of[-1,1])t.ell(.01,.013,.013,"#0c0706",{p:[l*.042,.818,.325],w:8,h:6,r:.2}),t.limb([[l*.028,.87,.262],[l*.036,.915,.268],[l*.03,.95,.282]],[.019,.017,.002],n,{seg:5,ring:7,sy:.6,r:.6});for(let l=0;l<9;l++){let c=l/8,u=.52+c*.36,f=.115+Math.sin(c*Re*.6)*.105+c*.03;for(let h of[-1,1])t.limb([[0,u,f],[h*.045,u-.02,f-.03],[h*.06,u-.085,f-.015]],[.024,.026,.004],s,{seg:4,ring:6,r:.85})}t.limb([[0,.89,.28],[.005,.88,.33],[0,.82,.365]],[.016,.018,.003],s,{seg:5,ring:6,r:.85}),t.torus(.047,.0075,i.leather,{p:[0,.755,.375],rot:[1,0,0],s:[.85,1,1.05],w:18,tw:6}),t.torus(.056,.0075,i.leather,{p:[0,.825,.3],rot:[.35,0,0],s:[.85,1,1.05],w:18,tw:6})}),t.limb([[0,.5,-.28],[0,.52,-.36],[.01,.4,-.415],[.02,.2,-.39]],[.02,.042,.052,.006],s,{seg:12,ring:9,r:.85});let a=(l,c)=>{t.limb(l,[.058,.04,.025,.023,.026],n,{...r,seg:12,ring:10}),t.cyl(.026,.034,.04,i.dark,{p:c,w:12,r:.5})};a([[.06,.38,-.215],[.066,.27,-.2],[.066,.17,-.265],[.066,.09,-.25],[.066,.035,-.24]],[.066,.02,-.238]),a([[-.06,.38,-.215],[-.066,.27,-.18],[-.066,.17,-.225],[-.066,.09,-.2],[-.066,.035,-.185]],[-.066,.02,-.183]),a([[.055,.38,.17],[.06,.28,.175],[.06,.18,.17],[.06,.09,.17],[.06,.035,.175]],[.06,.02,.178]),t.limb([[-.055,.39,.18],[-.062,.34,.27],[-.062,.3,.315],[-.062,.215,.285],[-.062,.18,.262]],[.058,.042,.03,.023,.026],n,{...r,seg:12,ring:10}),t.cyl(.026,.034,.04,i.dark,{p:[-.062,.163,.252],rot:[.5,0,0],w:12,r:.5}),t.torus(.112,.009,i.accent,{p:[0,.47,.165],rot:[1.15,0,0],s:[.9,1,1.1],w:22,tw:6});for(let l of[-.06,-.02,.02,.06])t.ell(.012,.017,.008,i.metal,{p:[l,.4+Math.abs(l)*.3,.262-Math.abs(l)*.35],m:.95,r:.25,w:8,h:6});t.group({p:[0,.425,-.045],r:[Re/2,0,0]},()=>{t.cloth([[.137,-.12,.002],[.134,0,.002],[.134,.12,.002]],i.accent,{from:Re*.36,to:Re*1.64,folds:6,n:30,rows:4,sx:.96});for(let l of[-.12,.12])t.cloth([[.14,l-.012,.002],[.14,l+.012,.002]],i.metal,{from:Re*.36,to:Re*1.64,folds:6,n:30,rows:1,sx:.96,m:.9,r:.3})}),t.limb([[0,.575,-.13],[0,.555,-.04],[0,.58,.06]],[.05,.05,.038],i.leather,{seg:8,ring:10,sy:.5,up:[0,1,0]});for(let l of[-1,1])t.limb([[l*.05,.6,-.04],[l*.145,.545,.035],[l*.155,.42,.02],[l*.155,.36,.03]],[.062,.06,.044,.036],i.cloth,{seg:10,ring:10,r:.9}),t.limb([[l*.155,.4,.022],[l*.155,.31,.02],[l*.155,.295,.07]],[.034,.03,.022],i.leather,{seg:7,ring:9,r:.55}),t.torus(.034,.006,i.metal,{p:[l*.155,.3,.03],rot:[Re/2,0,0],m:.95,r:.3,w:14,tw:5});t.group({p:[0,.57,-.085],s:.7},()=>{t.cloth([[.14,0,.008],[.112,.08,.002]],i.cloth,{folds:8,rows:3}),Cc(t,i,.06),Ip(t,i,.07,.98),Lu(t,i,.075,.117),Ss(t,i,[-.145,.26,0],[-.235,.18,-.02],[-.205,.215,.1]),Ss(t,i,[.145,.26,0],[.21,.16,.05],[.1,.1,.16]),t.cyl(.045,.05,.07,Gr,{p:[0,.355,.005],w:12,r:.6}),Rc(t,.44,i,{z:.012,beard:.4}),Cp(t,.493,i,{z:-.004}),t.group({p:[-.205,.215,.1],r:[.5,0,.05]},()=>Pp(t,i,0,0,-.4,.5))})}),t.build()}function Gy(i){let t=new ci,e=Vr(t,i,.39);return t.group({p:[0,e-.005,-.075],s:[1.28,1.3,1.02]},()=>{let n=i.eleph,s=i.eleph2,r={r:.88};t.limb([[0,.33,-.2],[0,.37,-.08],[0,.37,.06],[0,.39,.16]],[.15,.178,.172,.13],n,{...r,seg:14,ring:18,up:[0,1,0]});for(let[o,a]of[[.1,-.18],[-.1,-.18],[.095,.12],[-.095,.12]]){t.limb([[o,.31,a],[o*1.04,.17,a],[o*1.04,.06,a],[o*1.04,.02,a]],[.082,.066,.062,.068],s,{...r,seg:8,ring:14});for(let l of[-.5,0,.5])t.ell(.014,.016,.01,Iu,{p:[o*1.04+Math.sin(l)*.062,.02,a+Math.cos(l)*.062],w:7,h:5})}t.limb([[0,.36,-.35],[0,.26,-.385],[.01,.15,-.37]],[.016,.011,.014],s,{seg:6,ring:6}),t.ell(.122,.135,.12,n,{p:[0,.5,.26],...r}),t.ell(.075,.06,.065,n,{p:[0,.6,.265],...r}),t.limb([[0,.5,.34],[0,.4,.425],[0,.26,.44],[0,.16,.46],[0,.15,.53],[0,.205,.555]],[.07,.057,.043,.035,.03,.024],n,{...r,seg:20,ring:12});for(let o=0;o<6;o++)t.torus(.053-o*.0035,.005,s,{p:[0,.41-o*.035,.42+o*.004],rot:[.25-o*.05,0,0],w:14,tw:5});for(let o of[-1,1])t.ell(.135,.165,.018,s,{p:[o*.195,.5,.19],rot:[0,o*-.62,o*.12],w:16,h:10,...r}),t.ell(.1,.128,.01,"#c79a86",{p:[o*.2,.495,.205],rot:[0,o*-.62,o*.12],w:14,h:8,r:.9}),t.limb([[o*.062,.43,.33],[o*.085,.35,.42],[o*.075,.35,.52],[o*.06,.39,.57]],[.027,.024,.017,.003],Iu,{seg:10,ring:8,r:.35}),t.torus(.0205,.006,i.metal,{p:[o*.078,.372,.395],rot:[.9,0,0],m:.95,r:.3,w:12,tw:6}),t.ell(.011,.013,.011,"#0c0806",{p:[o*.085,.535,.345],w:8,h:6,r:.2});t.ell(.07,.085,.03,i.accent,{p:[0,.575,.348],rot:[-.35,0,0],w:14,h:10}),t.ell(.022,.03,.015,i.metal,{p:[0,.57,.378],rot:[-.35,0,0],m:.95,r:.25,w:10,h:8}),t.group({p:[0,.365,-.05],r:[Re/2,0,0]},()=>{t.cloth([[.192,-.17,.003],[.19,0,.003],[.183,.15,.003]],i.cloth,{from:Re*.37,to:Re*1.63,folds:7,n:36,rows:5});for(let o of[-.17,.15])t.cloth([[.196,o-.014,.003],[.196,o+.014,.003]],i.metal,{from:Re*.37,to:Re*1.63,folds:7,n:36,rows:1,m:.9,r:.3});t.cloth([[.196,-.07,.003],[.196,.05,.003]],i.accent,{from:Re*.37,to:Re*1.63,folds:7,n:36,rows:2})});for(let o of[-1,1])for(let a=0;a<7;a++)t.ell(.011,.02,.011,i.metal,{p:[o*.178,.275,-.2+a*.049],m:.9,r:.3,w:7,h:5});t.ell(.1,.035,.1,i.accent,{p:[0,.56,-.05],w:18,h:8,r:.85}),t.torus(.1,.013,i.metal,{p:[0,.55,-.05],m:.95,r:.3,w:24}),t.ell(.026,.026,.026,i.metal,{p:[0,.6,-.05],m:.95,r:.25,w:12,h:8})}),t.build()}function Vy(i,t,e,n,{trim:s=t.metal,from:r=.3,n:o=48,folds:a=9}={}){let l={from:Re*r,to:Re*(2-r),folds:a,n:o,sx:1.08,sz:.98};i.cloth(n,e,{...l,rows:12,r:.9});let[c,u,f=0]=n[0],[h,d,_=0]=n[1],y=.13,m=(g,x)=>g+(x-g)*y;i.cloth([[c+.005,u-.002,f],[m(c,h)+.005,m(u,d),m(f,_)]],s,{...l,rows:2,m:.85,r:.35})}function Wy(i){let t=new ci,e=Vr(t,i,.355,2);return t.group({p:[0,e-.01,0],s:1.2},()=>{for(let n of[-1,1])t.ell(.045,.03,.075,i.leather,{p:[n*.066,.025,.12],w:12,h:8,r:.6});t.cloth([[.2,.01,.022],[.178,.12,.018],[.142,.26,.012],[.113,.36,.003]],i.cloth,{folds:8,sx:1.04,sz:.96,r:.92}),t.cloth([[.206,.01,.022],[.199,.05,.021]],i.metal,{folds:8,sx:1.04,sz:.96,rows:2,m:.85,r:.35}),Cc(t,i,.34,{plate:i.accent,pm:0}),Ip(t,i,.355,1),t.torus(.122,.03,i.accent,{p:[0,.365,0],s:[1.08,.8,.9],w:26}),t.ell(.028,.028,.016,i.metal,{p:[0,.366,.133],m:.95,r:.25,w:12,h:8}),Vy(t,i,i.accent,[[.262,.015,.03],[.238,.18,.026],[.2,.38,.016],[.172,.53,.008],[.1,.615,0]],{from:.36});for(let n of[-1,1])t.ell(.03,.03,.018,i.metal,{p:[n*.092,.57,.095],m:.95,r:.25,w:12,h:8});Ss(t,i,[-.15,.545,0],[-.245,.6,.05],[-.235,.745,.07],{k:1.05}),Uy(t,i,.5,{o:{p:[-.235,.775,.07],r:[.06,.35,.1]}}),Ss(t,i,[.15,.545,0],[.222,.42,.05],[.12,.425,.16],{k:1.05}),t.cyl(.02,.02,.17,Iu,{p:[.115,.43,.18],rot:[.25,0,1],w:12,r:.9});for(let n of[-1,1])t.ell(.024,.012,.024,i.metal,{p:[.115+n*-.076,.43+n*.047,.18],rot:[.25,0,1],m:.9,r:.3,w:10,h:6});t.cyl(.045,.05,.07,Gr,{p:[0,.64,.005],w:12,r:.6}),Rc(t,.735,i,{z:.015,s:1.04,beard:1}),t.ell(.108,.14,.108,i.accent2,{p:[0,.865,-.008],w:18,h:10,r:.9}),Rp(t,.832,.108,i,{z:-.008,big:1.55}),t.ell(.022,.03,.014,i.accent,{p:[0,.878,.13],r:.2,w:10,h:8}),t.torus(.026,.006,i.metal,{p:[0,.878,.13],rot:[Re/2,0,0],m:.95,r:.25,w:14,tw:6})}),t.build()}function Xy(i){let t=new ci,e=Vr(t,i,.4,2);return t.group({p:[0,e-.01,.02],s:1.2},()=>{t.group({p:[0,0,-.2]},()=>{t.box(.4,.62,.07,i.royal,{p:[0,.31,0],r:.7}),t.cyl(.215,.215,.07,i.royal,{p:[0,.68,0],rot:[Re/2,0,0],w:32,r:.7});for(let n=0;n<=22;n++){let s=-.32+n/22*(Re+.64);t.ell(.03,.03,.05,i.metal,{p:[Math.cos(s)*.222,.68+Math.sin(s)*.222,0],m:.95,r:.25,w:9,h:7})}for(let n of[-1,1])t.box(.05,.62,.09,i.metal,{p:[n*.205,.31,0],m:.95,r:.28}),t.ell(.036,.05,.036,i.metal,{p:[n*.205,.64,0],m:.95,r:.22,w:10,h:8});for(let n of[-1,1])t.add(Ap(.135,.02),i.metal,{p:[0,.66,n*.036-.01],m:.95,r:.25}),t.ell(.04,.04,.02,i.accent,{p:[0,.66,n*.052],r:.15,w:14,h:8});t.add(Ap(.085,.04),i.metal,{p:[0,.975,-.02],m:.95,r:.22})}),t.box(.4,.2,.32,i.royal,{p:[0,.12,-.02],r:.7});for(let n of[.03,.215])t.box(.42,.026,.34,i.metal,{p:[0,n,-.02],m:.95,r:.28});for(let n of[-1,1])t.box(.06,.035,.3,i.metal,{p:[n*.195,.4,-.03],m:.95,r:.28}),t.box(.035,.18,.035,i.metal,{p:[n*.195,.31,.1],m:.95,r:.28}),t.ell(.04,.04,.04,i.metal,{p:[n*.195,.41,.13],m:.95,r:.22,w:12,h:8});for(let n of[-1,1])t.limb([[n*.06,.27,-.05],[n*.085,.29,.1],[n*.085,.25,.18]],[.07,.07,.06],i.cloth,{seg:8,ring:10,r:.9}),t.limb([[n*.085,.25,.185],[n*.085,.13,.2],[n*.085,.05,.2]],[.06,.06,.07],i.cloth,{seg:7,ring:10,r:.9}),t.ell(.04,.03,.065,i.metal,{p:[n*.085,.03,.25],w:12,h:8,m:.8,r:.4});t.limb([[0,.28,.06],[0,.26,.18],[0,.1,.215]],[.07,.065,.06],i.cloth,{seg:8,ring:10,sx:1.5,r:.9}),t.group({p:[0,-.13,-.07]},()=>{Cc(t,i,.36,{plate:i.cloth,pm:0}),t.box(.05,.2,.012,i.metal,{p:[0,.48,.126],rot:[-.1,0,0],m:.9,r:.35}),Lu(t,i,.39,.12);for(let n of[-1,1])t.ell(.05,.035,.05,i.metal,{p:[n*.13,.575,0],m:.95,r:.25,w:12,h:8});Ss(t,i,[-.15,.56,0],[-.21,.47,.05],[-.2,.575,.18],{k:1.08,bracer:i.accent}),Ss(t,i,[.15,.56,0],[.21,.47,.05],[.2,.575,.18],{k:1.08,bracer:i.accent}),t.cyl(.045,.05,.07,Gr,{p:[0,.655,.005],w:12,r:.6}),Rc(t,.76,i,{z:.015,s:1.16,beard:1.2,hair:!0}),t.ell(.112,.112,.116,i.cloth,{p:[0,.835,-.01],w:20,h:12,r:.9}),t.cloth([[.17,.57,.014],[.15,.65,.012],[.128,.75,.006],[.112,.845,0]],i.cloth,{from:Re*.4,to:Re*1.6,folds:9,n:30,rows:6,r:.92});for(let[n,s]of[[.838,.115],[.876,.107]])t.torus(s,.02,i.metal,{p:[0,n,-.006],rot:[-.1,0,0],m:.95,r:.22,w:28});t.ell(.03,.04,.016,i.metal,{p:[0,.882,.122],rot:[-.15,0,0],m:.95,r:.22,w:12,h:8}),t.ell(.018,.025,.013,i.accent,{p:[0,.883,.132],rot:[-.15,0,0],r:.12,w:10,h:8})})}),t.build()}function Ap(i,t){let e=new oi;for(let n=0;n<16;n++){let s=n/16*Re*2+Re/2,r=n%2?i*.62:i;n?e.lineTo(Math.cos(s)*r,Math.sin(s)*r):e.moveTo(Math.cos(s)*r,Math.sin(s)*r)}return e.closePath(),new ps(e,{depth:t,bevelEnabled:!1})}var qy={p:ky,r:zy,n:Hy,b:Gy,q:Wy,k:Xy},Du={p:-.12,r:.39,n:1.2,b:1.2,q:.1,k:0},Ji={p:"\u0627\u0644\u062C\u0646\u062F\u064A",r:"\u0627\u0644\u0642\u0644\u0639\u0629",n:"\u0627\u0644\u062D\u0635\u0627\u0646",b:"\u0627\u0644\u0641\u064A\u0644",q:"\u0627\u0644\u0648\u0632\u064A\u0631",k:"\u0627\u0644\u0645\u0644\u0643"};function ha(i){let t={};for(let e of"prnbqk")t[e]=qy[e](Dy[i]);return t}var $y="#3c6a5b",Yy="#e9dcbe",Ky="#d3a043";var Lp=4,mn=i=>new V(i.charCodeAt(0)-97-3.5,0,3.5-(+i[1]-1)),Dp=i=>{let t=Math.floor(i.x+Lp),e=Math.floor(Lp-i.z);return t<0||t>7||e<0||e>7?null:"abcdefgh"[t]+(e+1)},Hn=i=>i<.5?4*i*i*i:1-(-2*i+2)**3/2;function Np(i){return()=>(i=i*16807%2147483647)/2147483647}function Wr(i,t){let e=document.createElement("canvas");return e.width=i,e.height=t,[e,e.getContext("2d")]}function Pc(i,t){let e=new Ao(i);return e.colorSpace=Nn,e.anisotropy=8,t&&(e.wrapS=e.wrapT=Sr,e.repeat.set(...t)),e}function Zy(){let[e,n]=Wr(1536,1536),s=Np(77);for(let r=0;r<8;r++)for(let o=0;o<8;o++){let a=(r+o)%2===0,l=r*192,c=o*192;n.save(),n.beginPath(),n.rect(l,c,192,192),n.clip(),n.fillStyle=a?Yy:$y,n.fillRect(l,c,192,192);for(let u=0;u<5;u++){let f=l+s()*192,h=c+s()*192,d=n.createRadialGradient(f,h,4,f,h,192*(.4+s()*.5)),_=.05+s()*.1;d.addColorStop(0,s()>.5?a?`rgba(255,250,236,${_*2})`:`rgba(120,168,146,${_})`:a?`rgba(190,160,110,${_})`:`rgba(14,44,38,${_*1.6})`),d.addColorStop(1,"rgba(0,0,0,0)"),n.fillStyle=d,n.fillRect(l,c,192,192)}for(let u=0;u<4;u++){let f=l+s()*192,h=c+(s()>.5?0:s()*192),d=s()*6.3;n.beginPath(),n.moveTo(f,h);for(let _=0;_<14;_++)d+=(s()-.5)*.9,f+=Math.cos(d)*192*.09,h+=Math.sin(d)*192*.09,n.lineTo(f,h);n.strokeStyle=a?`rgba(150,118,70,${.08+s()*.14})`:`rgba(205,226,210,${.07+s()*.17})`,n.lineWidth=.8+s()*2,n.stroke()}n.restore()}n.strokeStyle="rgba(196,146,58,.85)",n.lineWidth=3;for(let r=0;r<=8;r++)n.beginPath(),n.moveTo(r*192,0),n.lineTo(r*192,1536),n.moveTo(0,r*192),n.lineTo(1536,r*192),n.stroke();return Pc(e)}function Jy(){let[e,n]=Wr(1024,128);n.fillStyle="#173b36",n.fillRect(0,0,1024,128);let s=(l,c)=>Math.sin(c*Math.PI*2*4+l)*25,r=(l,c,u,f)=>c.forEach((h,d)=>{n.strokeStyle=h,n.lineWidth=24-d*8,n.lineCap="butt",n.beginPath();for(let _=u;_<=f;_+=2){let y=64+s(l,_/1024);_===u?n.moveTo(_,y):n.lineTo(_,y)}n.stroke()}),o=["#0e2623","#d3a043","#f2e3bb"],a=["#0e2623","#a5322c","#e8b98a"];r(0,o,0,1024),r(Math.PI,a,0,1024);for(let l=0;l<8;l+=2){let c=(l+0)*1024/8;r(0,o,Math.max(0,c-30),c+30)}r(0,o,994,1024);for(let l=0;l<8;l++)n.fillStyle="#f2e3bb",n.beginPath(),n.arc((l+.5)*1024/8,128/2,6,0,7),n.fill();for(let l of[5,111])n.fillStyle="#d3a043",n.fillRect(0,l,1024,12);for(let l=0;l<1024;l+=24)n.fillStyle="#f2e3bb",n.fillRect(l,5,12,12),n.fillRect(l+12,111,12,12);n.strokeStyle="rgba(20,18,12,.22)",n.lineWidth=1,n.beginPath();for(let l=0;l<=1024;l+=6)n.moveTo(l,0),n.lineTo(l,128);for(let l=0;l<=128;l+=6)n.moveTo(0,l),n.lineTo(1024,l);return n.stroke(),e}function Qy(){let[t,e]=Wr(1024,1024),n=Np(31);e.fillStyle="#b79c69",e.fillRect(0,0,1024,1024);let s=4,r=1024/s;for(let o=0;o<s;o++){let a=-(o%2)*110,l=[300,212,300,212,300];for(let c of l){let u=70+n()*7,f=34+n()*6;for(let h of[0,1024])e.fillStyle=`hsl(39 ${f}% ${u}%)`,e.fillRect(a+3+h,o*r+3,c-6,r-6);a+=c}}for(let o=0;o<5200;o++){e.fillStyle=n()>.5?`rgba(255,246,220,${n()*.12})`:`rgba(110,82,40,${n()*.1})`;let a=1+n()*5;e.fillRect(n()*1024,n()*1024,a,a)}return t}function jy(){let i=new ci,t="#d8c294",e="#c3a871",n="#a65a3e",s="#4b3a27",r=9,o=2.5,a=1.75,l=.86;i.box(r*o+2,.24,1.5,e,{p:[0,.12,.1]}),i.box(r*o+2,4,.1,s,{p:[0,2,-1.7],r:1});let c=new oi,u=r*o/2;c.moveTo(-u-1,a),c.lineTo(u+1,a),c.lineTo(u+1,4.1),c.lineTo(-u-1,4.1),c.closePath();for(let f=0;f<r;f++){let h=(f-(r-1)/2)*o,d=a+.42,_=.42,y=new Gs;y.moveTo(h-.8,a+.001),y.absarc(h,d,l,Math.PI+_,-_,!0),y.lineTo(h+.8,a+.001),y.closePath(),c.holes.push(y);for(let m=0;m<17;m++){let g=-_+m/16*(Math.PI+2*_);i.box(.36,.176,.08,m%2?n:"#e7d8b4",{p:[h+Math.cos(g)*(l+.17),d+Math.sin(g)*(l+.17),.33],rot:[0,0,g],r:.8})}}i.add(new ps(c,{depth:.6,bevelEnabled:!1,curveSegments:20}),t,{p:[0,0,-.28],r:.9});for(let f=0;f<=r;f++){let h=(f-r/2)*o;i.cyl(.155,.175,1.25,"#e9dfc8",{p:[h,.9,0],w:18,r:.45}),i.box(.46,.16,.5,e,{p:[h,.3,0]}),i.lathe([[.16,0],[.2,.05],[.17,.1],[.25,.24],[.3,.28],[0,.28]],"#e2c98c",{p:[h,1.47,0],r:.6,w:14}),i.ell(.14,.14,.05,Ky,{p:[h,3.25,.33],m:.6,r:.4})}i.box(r*o+2.1,.14,.78,e,{p:[0,3.98,.02]});for(let f=0;f<34;f++){let h=(f-16.5)*.72;i.box(.56,.18,.3,t,{p:[h,4.14,.15]}),i.box(.37,.18,.3,t,{p:[h,4.31,.15]}),i.box(.18,.18,.3,t,{p:[h,4.48,.15]})}return i.build()}function Nu(i,t,e=8){let n=new oi;for(let s=0;s<e*2;s++){let r=s/(e*2)*Math.PI*2,o=s%2?t:i;s?n.lineTo(Math.cos(r)*o,Math.sin(r)*o):n.moveTo(Math.cos(r)*o,Math.sin(r)*o)}return n.closePath(),n}function Up(i,{onTap:t,onLand:e,onView:n,onGrab:s,onDrop:r,onLite:o,light:a=!1,auto:l=!0}={}){let c=new bc({canvas:i,antialias:!0,alpha:!0,powerPreference:"high-performance"});c.toneMapping=Ko,c.toneMappingExposure=.96,c.shadowMap.enabled=!0,c.shadowMap.autoUpdate=!1;let u=Math.min(window.devicePixelRatio||1,a?1.25:2),f=new Xi,h=new Br(c);f.environment=h.fromScene(new Tc,.04).texture,f.environmentIntensity=.5,h.dispose();let d=new vn(30,1,.5,80),_=new gi;f.add(_);let y=new qs("#ffedcb",2.35);y.position.set(-5.5,9,4.5),y.castShadow=!0,y.shadow.mapSize.setScalar(a?1024:2048),Object.assign(y.shadow.camera,{left:-7,right:7,top:7,bottom:-7,near:1,far:26}),y.shadow.bias=-4e-4,y.shadow.normalBias=.018,y.shadow.radius=3,_.add(y,y.target);let m=Tp(),g=new Pe(new ai(8,8).rotateX(-Math.PI/2),new Cn({map:Zy(),roughness:.34,metalness:0}));g.receiveShadow=!0,f.add(g);let x=Jy(),E=.62;for(let G=0;G<4;G++){let tt=8+E*2,lt=new Je,pt=4,dt=4+E;lt.setAttribute("position",new fe([-pt,0,pt,pt,0,pt,-dt,0,dt,dt,0,dt],3)),lt.setAttribute("normal",new fe([0,1,0,0,1,0,0,1,0,0,1,0],3)),lt.setAttribute("uv",new fe([E/tt*2,1,(tt-E)/tt*2,1,0,0,2,0],2)),lt.setIndex([0,2,1,1,2,3]);let gt=new Pe(lt,new Cn({map:Pc(x,[1,1]),roughness:.5}));gt.rotation.y=G*Math.PI/2,gt.receiveShadow=!0,f.add(gt)}let S=new ci,P=(4+E)*2;S.box(P+.02,.3,P+.02,"#cdb582",{p:[0,-.16,0]}).box(P+.1,.05,P+.1,"#d3a043",{p:[0,-.05,0],m:.7,r:.35}).box(P+.7,.16,P+.7,"#c0a56f",{p:[0,-.38,0]});let R=new Pe(S.build(),m);R.position.y=-.003,R.receiveShadow=R.castShadow=!0,f.add(R);let p=new Pe(new ai(60,60).rotateX(-Math.PI/2),new Cn({map:Pc(Qy(),[9,9]),roughness:.95}));p.position.y=-.46,p.receiveShadow=!0,_.add(p);let v=new Pe(jy(),m);v.position.set(0,-.46,-8.6),v.scale.setScalar(1.12),_.add(v),f.background=new me("#a9c4c4"),f.fog=new yo("#d9c9a2",22,60);let T=new gi;f.add(T);function w(G,tt,lt,pt,dt,gt=0,Ht=.3){G.rotateX(-Math.PI/2);for(let Gt of Ht?[!1,!0]:[!1]){let zt=new Pe(G,new us({color:tt,transparent:!0,opacity:Gt?lt*Ht:lt,depthWrite:!1,toneMapped:!1,side:kn,polygonOffset:!Gt,polygonOffsetFactor:-2,depthFunc:Gt?Mr:cs}));zt.position.set(dt.x,pt,dt.z),zt.rotation.y=gt,zt.renderOrder=(Gt?5:1)+T.children.length*.001,T.add(zt)}}let C=()=>new ai(.97,.97),F=(G=1)=>{let tt=new oi;return[[0,.27],[.27,-.03],[.27,-.2],[0,.09],[-.27,-.2],[-.27,-.03]].forEach(([lt,pt],dt)=>dt?tt.lineTo(lt*G,pt*G):tt.moveTo(lt*G,pt*G)),tt.closePath(),new ms(tt)};function X({last:G=[],sel:tt=null,moves:lt=[],caps:pt=[],check:dt=null}){for(let gt of[...T.children])T.remove(gt),gt.geometry.dispose(),gt.material.dispose();for(let gt of G)gt&&w(C(),"#e0a93a",.42,.004,mn(gt),0,0);if(G[0]&&!tt){let gt=mn(G[0]),Ht=mn(G[1]),Gt=Ht.x-gt.x,zt=Ht.z-gt.z,Zt=Math.hypot(Gt,zt),ce=Math.atan2(-Gt,-zt);for(let[pe,M,D,q]of[[.2,"#2a1c06",.45,.0045],[.12,"#fff3cf",.95,.0055]]){let H=new oi,A=Zt-.36,O=A-.3-pe*.3,U=pe/2,$=.2+pe*.45;[[-U,.12],[-U,O],[-$,O],[0,A+pe*.25],[$,O],[U,O],[U,.12]].forEach(([et,_t],Yt)=>Yt?H.lineTo(et,_t):H.moveTo(et,_t)),H.closePath(),w(new ms(H),M,D,q,gt,ce,M==="#fff3cf"?.3:0)}}if(dt&&w(C(),"#c4291f",.78,.005,mn(dt),0,0),tt){let gt=mn(tt);w(C(),"#ffcf5c",.85,.006,gt,0,0);let Ht=new Map;for(let Gt of[...lt,...pt]){let zt=mn(Gt),Zt=zt.x-gt.x,ce=zt.z-gt.z,pe=!Zt||!ce||Math.abs(Zt)===Math.abs(ce),M=Math.atan2(-Zt,-ce),D=Math.hypot(Zt,ce);if(pe){let q=M.toFixed(2),H=Ht.get(q);(!H||H.len<D)&&Ht.set(q,{yaw:M,len:D})}pt.includes(Gt)?(w(C(),"#c4291f",.42,.006,zt,0,.25),w(new Pr(.395,.485,40),"#e8402f",1,.01,zt,0,.6)):pe?(w(F(1.2),"#2e2008",.6,.009,zt,M,0),w(F(),"#ffd772",1,.011,zt,M,.45)):(w(new ms(Nu(.27,.18)),"#2e2008",.6,.009,zt,0,0),w(new ms(Nu(.23,.148)),"#ffd772",1,.011,zt,0,.45))}for(let{yaw:Gt,len:zt}of Ht.values()){let Zt=new ai(.075,zt-.42);Zt.translate(0,(zt+.42)/2,0);let ce=new ai(.13,zt-.42);ce.translate(0,(zt+.42)/2,0),w(ce,"#2e2008",.5,.007,gt,Gt,0),w(Zt,"#ffd772",.95,.008,gt,Gt,.3)}}K=tt,be()}let I={az:0,el:.95,zoom:1,side:0,top:!1,inset:{t:70,b:150,l:0,r:0}};a&&Ac(.55);let B={w:ha("w"),b:ha("b")},z=new Map,N=new Set,J=[],K=null,nt={},ut=new ds(.445,.46,.12,48).translate(0,.06,0),Lt=new Po(.44,48).rotateX(-Math.PI/2).translate(0,.1215,0),Ot={w:new Cn({color:"#c8912f",roughness:.35,metalness:.7}),b:new Cn({color:"#b0602f",roughness:.35,metalness:.7})},it=(G,tt)=>{let lt=new Pe(B[tt][G],m);lt.castShadow=lt.receiveShadow=!0,lt.userData={t:G,c:tt},lt.layers.set(1);let pt=new gi,dt=new Pe(ut,Ot[tt]),gt=new Pe(Lt,nt[tt+G]);dt.castShadow=!0;for(let Ht of[dt,gt])Ht.layers.set(2),pt.add(Ht);return lt.add(pt),lt.userData.coin=pt,lt.rotation.y=(tt==="w"?Math.PI:0)+Du[G]*(tt==="w"?-1:1),pt.rotation.y=-lt.rotation.y+I.side,f.add(lt),lt},Rt=G=>{f.remove(G),N.delete(G)},Pt=(G,tt,lt,pt)=>J.push({t0:performance.now()+tt,dur:G,step:lt,done:pt}),Wt=G=>(G.userData.c==="w"?Math.PI:0)+Du[G.userData.t]*(G.userData.c==="w"?-1:1),It=matchMedia("(prefers-reduced-motion: reduce)").matches;function qt(G,tt,{arc:lt=.16,dur:pt=430,delay:dt=0,done:gt}={}){let Ht=G.position.clone(),Gt=mn(tt),zt=G.rotation.x||G.rotation.z?[G.rotation.x,G.rotation.z]:null,Zt=pt+Math.min(Ht.distanceTo(Gt),7)*38;return Pt(Zt,dt,ce=>{let pe=Hn(ce);G.position.lerpVectors(Ht,Gt,pe),G.position.y=Ht.y*(1-pe)+Math.sin(Math.PI*pe)*lt,zt&&G.rotation.set(zt[0]*(1-pe),G.rotation.y,zt[1]*(1-pe))},()=>{G.position.copy(Gt),G.rotation.set(0,Wt(G),0),gt?.()}),Zt+dt}let Ue=(G,tt,lt)=>G+(tt-G)*lt,Nt=(G,tt,lt)=>Math.min(1,Math.max(0,(G-tt)/(lt-tt))),de={p:{dur:760,hit:.62,f(G,tt,lt){let pt=Hn(Nt(tt,0,.42)),dt=Nt(tt,.42,.5),gt=Nt(tt,.5,.62),Ht=Hn(Nt(tt,.74,1));lt.go(G,pt*.93-dt*.12+gt*.24*(1-Ht),Math.abs(Math.sin(pt*9))*.05),lt.tip(G,-.14*dt*(1-gt)+.42*gt*(1-Ht)),lt.end(G,Ht)}},r:{dur:820,hit:.6,f(G,tt,lt){let pt=Nt(tt,0,.22),dt=Nt(tt,.22,.6)**2,gt=Hn(Nt(tt,.66,1));lt.go(G,-.12*pt*(1-dt)+dt*1.06,0),lt.tip(G,-.16*pt*(1-dt)+.2*dt*(1-gt)),G.position.x+=Math.sin(tt*95)*.018*dt*(1-gt),lt.end(G,gt)}},n:{dur:800,hit:.6,f(G,tt,lt){let pt=Nt(tt,0,.16),dt=Nt(tt,.16,.7),gt=Nt(tt,.7,1);lt.go(G,Hn(dt)*lt.full,Math.sin(Math.PI*dt)*1.5+Math.sin(Math.PI*gt)*.12),lt.tip(G,-.3*pt*(1-dt)*1.2+Math.sin(dt*Math.PI*2-.4)*-.3*(dt>0&&dt<1)),lt.end(G,gt)}},b:{dur:950,hit:.64,f(G,tt,lt){let pt=Hn(Nt(tt,0,.6)),dt=Nt(tt,.5,.64),gt=Hn(Nt(tt,.72,1));lt.go(G,pt,Math.abs(Math.sin(pt*11))*.07),G.rotation.z=Math.sin(pt*11)*.09*(1-gt),lt.tip(G,(-.34*Math.sin(Math.PI*dt)+.2*dt)*(1-gt)),lt.end(G,gt)}},q:{dur:780,hit:.6,f(G,tt,lt){let pt=Hn(Nt(tt,0,.5)),dt=Hn(Nt(tt,.4,.78)),gt=Hn(Nt(tt,.7,1));lt.go(G,pt,Math.sin(Math.PI*pt)*.1),G.rotation.y=lt.y0-dt*Math.PI*2,lt.tip(G,.16*Math.sin(Math.PI*dt)),lt.end(G,gt)}},k:{dur:900,hit:.62,f(G,tt,lt){let pt=Hn(Nt(tt,0,.55)),dt=Hn(Nt(tt,.72,1));lt.go(G,pt,Math.sin(Math.PI*pt)*.34),lt.tip(G,.22*Nt(tt,.5,.62)*(1-dt)),lt.end(G,dt)}}};function _e(G,tt,lt){let pt=G.position.clone(),dt=mn(tt),gt=dt.clone().sub(pt).setY(0),Ht=gt.length()||1,Gt=gt.clone().divideScalar(Ht),zt=Math.max(.02,Ht-.62),Zt=Wt(G),ce=de[G.userData.t],pe=new V(Gt.z,0,-Gt.x),M=new sn,D=new sn,q=new V(0,1,0),H=!1,A={y0:Zt,full:Ht/zt,go(U,$,et){U.position.set(pt.x+Gt.x*zt*$,Math.max(0,et),pt.z+Gt.z*zt*$),U.rotation.set(0,Zt,0)},tip(U,$){M.setFromAxisAngle(q,U.rotation.y),U.rotation.z&&(D.setFromAxisAngle(Gt,U.rotation.z),M.premultiply(D)),D.setFromAxisAngle(pe,$),U.quaternion.copy(M.premultiply(D))},end(U,$){$>0&&(U.position.x=Ue(U.position.x,dt.x,$),U.position.z=Ue(U.position.z,dt.z,$))}},O=ce.dur+Math.min(Ht,7)*45;return Pt(O,0,U=>{ce.f(G,U,A),!H&&U>=ce.hit&&(H=!0,lt(Gt))},()=>{G.position.copy(dt),G.rotation.set(0,Zt,0)}),O}let ht=new zo(.055),Et=["#e9d6a6","#d8a63f","#b79c69"].map(G=>new us({color:G,transparent:!0}));function Tt(G,tt,lt=a?7:14){for(let pt=0;pt<lt;pt++){let dt=new Pe(ht,Et[pt%3]),gt=Math.random()*6.28,Ht=.5+Math.random()*.9,Gt=.5+Math.random()*.8,zt=[G.x+tt.x*.5*Ht+Math.cos(gt)*.55*Ht,G.z+tt.z*.5*Ht+Math.sin(gt)*.55*Ht];f.add(dt),Pt(420+Math.random()*260,0,Zt=>{dt.position.set(Ue(G.x,zt[0],Zt),.35+Math.sin(Math.PI*Math.min(1,Zt*1.1))*Gt*.6-Zt*.3,Ue(G.z,zt[1],Zt)),dt.rotation.set(Zt*9,Zt*7,0),dt.scale.setScalar(1.3*(1-Zt*Zt))},()=>f.remove(dt))}}function Ut(G,tt,lt=0){let pt=G.position.clone(),dt=G.quaternion.clone(),gt=new sn,Ht=new V(tt.z,0,-tt.x);Pt(620,lt,Gt=>{let zt=1-(1-Math.min(1,Gt*1.5))**2,Zt=Math.max(0,Gt-.55)/.45;G.position.set(pt.x+tt.x*.55*zt,pt.y+Math.sin(Math.PI*Math.min(1,Gt*1.5))*.22-Zt*.5,pt.z+tt.z*.55*zt),G.quaternion.copy(dt).premultiply(gt.setFromAxisAngle(Ht,1.5*zt)),G.scale.setScalar(Math.max(.001,1-Zt*Zt))},()=>Rt(G))}function Ct(G,{animate:tt=!0}={}){let lt=new Map(Object.entries(G)),pt=[];for(let[M,D]of z){let q=lt.get(M);q&&q.t===D.userData.t&&q.c===D.userData.c?lt.delete(M):pt.push([M,D])}for(let[M]of pt)z.delete(M);se();let dt=lt.size>3,gt=new Set,Ht=0,Gt=0,zt=!1,Zt=[];for(let[M,D]of lt){let q=mn(M),H=null,A=1e9;for(let[,U]of pt)if(!gt.has(U)&&U.userData.t===D.t&&U.userData.c===D.c){let $=U.position.distanceTo(q);$<A&&(A=$,H=U)}let O=!1;if(!H&&!dt)for(let[,U]of pt)!gt.has(U)&&U.userData.t==="p"&&U.userData.c===D.c&&(H=U,O=!0);H&&gt.add(H),Zt.push({sq:M,w:D,m:H,promo:O})}let ce=pt.filter(([,M])=>!gt.has(M)).map(([,M])=>M),pe=!1;for(let{sq:M,w:D,m:q,promo:H}of Zt){if(!tt){q&&Rt(q);let $=it(D.t,D.c);$.position.copy(mn(M)),z.set(M,$);continue}if(!q){let $=it(D.t,D.c);$.position.copy(mn(M)),$.scale.setScalar(.001),z.set(M,$),Pt(380,dt?Gt++*18:0,et=>$.scale.setScalar(Math.max(.001,Hn(et))));continue}let A=!dt&&!Mt&&!It&&ce.length===1&&ce[0].userData.c!==D.c&&!pe?ce[0]:null,O=dt?{arc:.9,dur:600,delay:Gt++*18}:{arc:D.t==="n"?1.15:.16},U=null;if(H){let $=it(D.t,D.c);$.position.copy(mn(M)),$.visible=!1,z.set(M,$),N.add(q),U=()=>{Rt(q),$.visible=!0,$.scale.setScalar(.6),Pt(320,0,et=>$.scale.setScalar(.6+.4*Hn(et)))}}else z.set(M,q);if(A&&mn(M).distanceTo(A.position)<.3&&q.position.distanceTo(A.position)>.9){pe=zt=!0,N.add(A);let $=_e(q,M,et=>{Tt(A.position,et),Ut(A,et),e?.({captured:!0,hit:!0})});Ht=Math.max(Ht,$),U&&Pt(1,$,()=>{},U)}else Ht=Math.max(Ht,qt(q,M,{...O,done:U}))}for(let M of ce){if(!tt){Rt(M);continue}pe||(zt=!0,N.add(M),Ut(M,{x:0,z:M.userData.c==="w"?1:-1},Math.max(0,Ht-170)))}tt&&Zt.length&&!pe&&Pt(1,Math.max(0,Ht-40),()=>{},()=>e?.({captured:zt&&!dt,many:dt})),tt&&pe&&Pt(1,Ht+20,()=>{},()=>e?.({after:!0})),be()}function se(){if(kt){kt=null;for(let[G,tt]of z)tt.position.copy(mn(G)),tt.rotation.set(0,Wt(tt),0),tt.scale.setScalar(1);ge(),c.shadowMap.needsUpdate=!0}}let kt=null,te=null,ge=()=>{te&&(f.remove(te),te.dispose(),te=null)};function Ee(G){if(It)return 0;kt=G;let tt=G==="w"?"b":"w",lt=3400,pt=[...z].filter(([,ce])=>ce.userData.c===G),dt=[...z].find(([,ce])=>ce.userData.c===tt&&ce.userData.t==="k")?.[1];if(dt){let ce=dt.quaternion.clone(),pe=new sn,M=new V(tt==="w"?1:-1,0,.35).normalize();Pt(900,250,D=>{if(kt!==G)return;let q=D<.7?(D/.7)**2:1-Math.sin((D-.7)/.3*Math.PI)*.06;dt.quaternion.copy(ce).premultiply(pe.setFromAxisAngle(M,1.42*q)),dt.position.y=Math.sin(q*1.42)*.26})}pt.forEach(([ce,pe])=>{let M=mn(ce),D=(M.x+4)*70+Math.abs(M.z)*30;for(let q=0;q<3;q++)Pt(420,500+D+q*620,H=>{kt===G&&(pe.position.y=Math.sin(Math.PI*H)*(pe.userData.t==="k"?.5:.34))},()=>{kt===G&&(pe.position.y=0)})}),Te=!1,he={az:G===(I.side?"b":"w")?.3:-.3,el:I.top?1.5:.62,zoom:1.12},setTimeout(()=>kt===G&&vt(),lt+500),ge();let gt=a?60:150,Ht=new ps(Nu(.13,.075),{depth:.015,bevelEnabled:!1}),Gt=new rn,zt=[...Array(gt)].map(()=>[Math.random()*10-5,Math.random()*10-5,Math.random()*.45,.5+Math.random()*.5,Math.random()*6]);te=new zs(Ht,new Cn({color:"#ffc94d",metalness:.35,roughness:.4,emissive:"#c98a1c",emissiveIntensity:.55}),gt),te.frustumCulled=!1,f.add(te);let Zt=te;return Pt(lt,300,ce=>{te===Zt&&(zt.forEach(([pe,M,D,q,H],A)=>{let O=Math.max(0,ce-D)/(1-D)/q*.9,U=6.5-O*6.8;Gt.position.set(pe+Math.sin(H+O*7)*.3,U,M),Gt.rotation.set(H+O*9,H*2+O*6,0),Gt.scale.setScalar(U>.02&&O>0?1:.001),Gt.updateMatrix(),Zt.setMatrixAt(A,Gt.matrix)}),Zt.instanceMatrix.needsUpdate=!0)},()=>{te===Zt&&ge()}),be(),lt}function W(G){let tt=mn(G),lt=(gt,Ht,Gt)=>{let zt=new Pe(gt.rotateX(-Math.PI/2),new us({color:Ht,transparent:!0,opacity:Gt,depthTest:!1,depthWrite:!1,toneMapped:!1}));return zt.position.set(tt.x,.03,tt.z),zt.renderOrder=9,f.add(zt),zt},pt=lt(new Pr(.36,.47,40),"#35c9ff",1),dt=lt(new ai(.97,.97),"#1aa7e8",.4);Pt(4200,0,gt=>{let Ht=1+Math.abs(Math.sin(gt*11))*.16,Gt=Math.min(1,(1-gt)*5);pt.scale.set(Ht,1,Ht),pt.material.opacity=Gt,dt.material.opacity=.4*Gt},()=>{for(let gt of[pt,dt])f.remove(gt),gt.geometry.dispose(),gt.material.dispose()}),be()}let he=null,re={az:0,el:.9,zoom:1},Te=!1,Mt=!1,Ge="",Kt=1.2,Qt=[];for(let G of[-4.5,4.5])for(let tt of[-4.5,4.5])Qt.push(new V(G,-.3,tt));for(let G of[-3.7,3.7])for(let tt of[-3.7,3.7])Qt.push(new V(G,1.5,tt));for(let G of[-3.5,3.5])Qt.push(new V(.5,1.95,G));let L=new V(0,.1,0),b=new V;function Z(){let G=i.clientWidth||1,tt=i.clientHeight||1,lt=G/tt;d.fov=lt<1?Math.min(44,2*Math.atan(Math.tan(.185)/lt)*180/Math.PI):27,d.aspect=lt,d.clearViewOffset();let pt=I.el>Kt;pt!==Mt&&(Mt=pt,c.shadowMap.needsUpdate=!0),d.layers.set(0),d.layers.enable(Mt?2:1);let dt=Math.min(1,Math.max(0,(1.45-I.el)/.4)),gt=I.az+I.side,Ht=I.el,Gt=b.set(Math.sin(gt)*Math.cos(Ht),Math.sin(Ht),Math.cos(gt)*Math.cos(Ht)).clone(),zt=I.inset,Zt=G-zt.l-zt.r,ce=tt-zt.t-zt.b,pe=8,M=60,D,q=O=>{d.position.copy(L).addScaledVector(Gt,O),d.lookAt(L),d.updateProjectionMatrix(),d.updateMatrixWorld();let U=9,$=-9,et=9,_t=-9;for(let Yt of Qt)b.copy(Yt),b.y>0&&(b.y*=dt),b.project(d),U=Math.min(U,b.x),$=Math.max($,b.x),et=Math.min(et,b.y),_t=Math.max(_t,b.y);return{w:($-U)/2*G,h:(_t-et)/2*tt,cx:(U+$)/4*G+G/2,cy:tt/2-(et+_t)/4*tt}};for(let O=0;O<16;O++){let U=(pe+M)/2;D=q(U),D.w>Zt||D.h>ce?pe=U:M=U}D=q(M),I.zoom!==1&&q(M/I.zoom);let H=!Te&&!he&&(Math.abs(I.az)>.015||Math.abs(I.el-re.el)>.015||Math.abs(I.zoom-1)>.02),A=`${H}${I.top}`;A!==Ge&&(Ge=A,n?.({off:H,top:I.top})),d.setViewOffset(G,tt,D.cx-(zt.l+Zt/2),D.cy-(zt.t+ce/2),G,tt)}function xt(G,tt){let lt=G==="b"?Math.PI:0;_.rotation.y=lt,f.environmentRotation.y=lt,tt||I.side===lt?(I.side=lt,Z()):(I.side=lt,I.az=Math.PI*.5,he={...re});for(let pt of z.values())pt.userData.coin.rotation.y=-pt.rotation.y+lt;c.shadowMap.needsUpdate=!0,be()}let ot=new Map,ft=null,St=0,rt=new $o,at=new Yn(new V(0,1,0),0),bt=G=>{let tt=i.getBoundingClientRect();rt.setFromCamera(new yt((G.clientX-tt.left)/tt.width*2-1,1-(G.clientY-tt.top)/tt.height*2),d)},k=()=>rt.ray.intersectPlane(at,new V);function ct(G){bt(G),rt.layers.set(Mt?2:1);let tt=k(),lt=tt&&Dp(tt),pt=rt.intersectObjects([...z.values()],!0)[0];if(pt){for(let[dt,gt]of z)if(gt===pt.object||gt.userData.coin===pt.object.parent)return{sq:dt,piece:!0,under:lt}}return{sq:lt,piece:!1,under:lt}}i.addEventListener("pointerdown",G=>{if(i.setPointerCapture?.(G.pointerId),ot.set(G.pointerId,[G.clientX,G.clientY]),St=0,ot.size>1){ft?.mesh&&ft.mesh.position.copy(mn(ft.hit.sq)),ft=null;return}let tt=ct(G);ft={x:G.clientX,y:G.clientY,az:I.az,el:I.el,moved:!1,hit:tt,touch:G.pointerType==="touch"}}),i.addEventListener("pointermove",G=>{if(!ot.has(G.pointerId))return;if(ot.set(G.pointerId,[G.clientX,G.clientY]),ot.size===2){let[pt,dt]=[...ot.values()],gt=Math.hypot(pt[0]-dt[0],pt[1]-dt[1]);St&&At(I.zoom*gt/St),St=gt;return}if(!ft)return;let tt=G.clientX-ft.x,lt=G.clientY-ft.y;if(!ft.moved){if(Math.hypot(tt,lt)<(ft.touch?13:7))return;ft.moved=!0,he=null,ft.mesh=ft.hit.piece&&s?.(ft.hit.sq)?z.get(ft.hit.sq):null,ft.hold=!ft.mesh&&ft.hit.piece}if(ft.mesh){bt(G);let pt=k();pt&&(ft.mesh.position.set(Math.max(-4.4,Math.min(4.4,pt.x)),.22,Math.max(-4.4,Math.min(4.4,pt.z))),ue||(c.shadowMap.needsUpdate=!0),be());return}ft.hold||(I.az=ft.az-tt*.006,I.el=Math.min(1.5,Math.max(.36,ft.el+lt*.005)),Z(),be())});let st=G=>{let tt=ft;if(ot.delete(G.pointerId),ft=null,St=0,!!tt){if(tt.mesh){bt(G);let lt=k(),pt=G.type==="pointerup"&&lt?Dp(lt):null;r?.(tt.hit.sq,pt)||qt(tt.mesh,tt.hit.sq,{arc:.05,dur:160}),be();return}!tt.moved&&G.type==="pointerup"&&ot.size===0&&t?.(tt.hit)}};i.addEventListener("pointerup",st),i.addEventListener("pointercancel",st),i.addEventListener("wheel",G=>{G.preventDefault(),At(I.zoom*Math.exp(-G.deltaY*.0012))},{passive:!1});function At(G){I.zoom=Math.min(2.2,Math.max(.8,G)),Z(),be()}function vt(G){Te=!1,re={az:0,el:Xt(),zoom:1},G?(Object.assign(I,re),he=null,Z()):he={...re},be()}function wt(){Te=!0,he=null,Object.assign(I,i.clientWidth<i.clientHeight?{az:.42,el:.4,zoom:1.5}:{az:.5,el:.33,zoom:1.35}),Z(),be()}let Xt=()=>I.top?1.5:i.clientWidth<i.clientHeight?.93:.8;function Y(G){I.top=G,vt()}let mt=!1,Bt=0,jt=0,j=!0,ve=!1,ue=a;function be(){!mt&&!j&&(mt=!0,requestAnimationFrame(Ds))}function Ds(G){mt=!1;let tt=!1,lt=performance.now();if(J.length){let pt=J;J=[];for(let dt of pt){let gt=(lt-dt.t0)/dt.dur;if(gt<0){J.push(dt);continue}gt>=1?(dt.step(1),dt.done?.()):(dt.step(gt),J.push(dt))}tt=!0,ue||(c.shadowMap.needsUpdate=!0)}for(let[pt,dt]of z){if(ft?.mesh===dt||kt)continue;let gt=pt===K?.14:0;!J.length&&Math.abs(dt.position.y-gt)>.002&&(dt.position.y+=(gt-dt.position.y)*(ve?1-Math.exp(-Math.min(G-Bt,200)/45):.3),Math.abs(dt.position.y-gt)<.004&&(dt.position.y=gt),tt=!0,ue||(c.shadowMap.needsUpdate=!0))}if(he){he.t0??(he.t0=lt),he.from??(he.from={az:I.az,el:I.el,zoom:I.zoom});let pt=Math.min(1,(lt-he.t0)/1100),dt=1-(1-pt)**3;for(let gt of["az","el","zoom"])I[gt]=he.from[gt]+(he[gt]-he.from[gt])*dt;pt>=1&&(he=null),Z(),tt=!0}c.render(f,d),tt&&ve&&(jt=jt*.85+Math.min(G-Bt,500)*.15,jt>42&&(u>1?(u=Math.max(1,u-.5),jt=16,Ui()):jt>55&&!ue&&l&&(ue=!0,nn()))),ue&&ve&&!tt&&(c.shadowMap.needsUpdate=!0,be()),Bt=G,ve=tt,(tt||J.length)&&be()}function nn(){a||(a=!0,o?.(),setTimeout(()=>{Ac(.55);let G=B;B={w:ha("w"),b:ha("b")},Ac(1);for(let tt of f.children)tt.userData.t&&(tt.geometry=B[tt.userData.c][tt.userData.t]);for(let tt of"wb")for(let lt in G[tt])G[tt][lt].dispose();y.shadow.mapSize.setScalar(1024),y.shadow.map?.dispose(),y.shadow.map=null,c.shadowMap.needsUpdate=!0,be()},60))}function Ui(){let G=i.clientWidth,tt=i.clientHeight;!G||!tt||(c.setPixelRatio(u),c.setSize(G,tt,!1),Z(),c.shadowMap.needsUpdate=!0,be())}addEventListener("resize",()=>{Te?wt():ft||(I.el=Xt(),he=null),Ui()}),i.addEventListener("webglcontextrestored",()=>{c.shadowMap.needsUpdate=!0,be()});function es(G=176){let tt={},lt=new Xi,pt=new vn(20,.8,.1,30);lt.environment=f.environment,lt.environmentIntensity=.75;let dt=new qs("#fff0d6",2.4);dt.position.set(-3,5,5),lt.add(dt),c.setPixelRatio(1),c.setSize(G,G/.8,!1);let gt=c.shadowMap.enabled;c.shadowMap.enabled=!1;for(let Ht of"wb")for(let Gt of"prnbqk"){let zt=new Pe(B[Ht][Gt],m);zt.rotation.y={n:1.25,b:1.1,r:.4}[Gt]??.25,lt.add(zt);let Zt=B[Ht][Gt].boundingBox.max.y,ce=Math.max(Zt,1.05)*3.35;pt.position.set(0,Zt*.5+ce*.22,ce),pt.lookAt(0,Zt*.5,0),c.render(lt,pt),lt.remove(zt);let[pe,M]=Wr(G,G/.8);M.drawImage(i,0,0),tt[Ht+Gt]=pe.toDataURL("image/png")}return c.shadowMap.enabled=gt,tt}function $t(G=288){let tt={},lt=new Xi,pt=new Xs;lt.environment=f.environment,lt.environmentIntensity=.7;let dt=new qs("#fff",2.6);dt.position.set(-3,4,5),lt.add(dt),c.setPixelRatio(1),c.setSize(G,G,!1);let gt=c.shadowMap.enabled;c.shadowMap.enabled=!1;for(let Ht of"wb")for(let Gt of"prnbqk"){let zt=new Pe(B.w[Gt],m);zt.rotation.y={n:-1.45,b:-1.35,r:0,q:.3,k:0,p:.1}[Gt],lt.add(zt),zt.updateMatrixWorld();let Zt=new ri().setFromObject(zt,!0),ce=Zt.max.x-Zt.min.x,pe=Zt.max.y-Zt.min.y,M={q:.58,k:.86,p:.8}[Gt]??1,D=Math.max(ce,pe*M)/2*{p:1.22,r:1.14,b:1.02,n:1.02,q:.9,k:1.04}[Gt],q=(Zt.max.x+Zt.min.x)/2+(Gt==="q"?.03:0),H=pe-pe*M/2;Object.assign(pt,{left:-D,right:D,top:D,bottom:-D,near:.1,far:20}),pt.position.set(q+(Gt==="q"?.05:0),H+.7,6),pt.lookAt(q,H,0),pt.updateProjectionMatrix(),c.render(lt,pt),lt.remove(zt);let[A,O]=Wr(G,G);O.drawImage(i,0,0);let U=O.getImageData(0,0,G,G),$=U.data,[et,_t]=Ht==="w"?[[8,32,28],[58,128,106]]:[[128,104,74],[255,246,222]];for(let Ve=0;Ve<$.length;Ve+=4){let ze=Math.min(1,Math.max(0,(($[Ve]*.3+$[Ve+1]*.59+$[Ve+2]*.11)/255-.2)*1.55));for(let Ce=0;Ce<3;Ce++)$[Ve+Ce]=et[Ce]+(_t[Ce]-et[Ce])*ze}O.putImageData(U,0,0);let[Yt,Jt]=Wr(G,G),Ft=G/2;Jt.fillStyle=Ht==="w"?"#d8a63f":"#cf7f45",Jt.beginPath(),Jt.arc(Ft,Ft,Ft,0,7),Jt.fill(),Jt.fillStyle=Ht==="w"?"#f6ecd2":"#1f2650",Jt.beginPath(),Jt.arc(Ft,Ft,Ft*.91,0,7),Jt.fill();let xe=G*.84;Jt.save(),Jt.beginPath(),Jt.arc(Ft,Ft,Ft*.91,0,7),Jt.clip(),Jt.drawImage(A,(G-xe)/2,(G-xe)/2+("qkp".includes(Gt)?G*.045:0),xe,xe),Jt.restore(),tt[Ht+Gt]=Yt}return c.shadowMap.enabled=gt,tt}let Xn=$t(),Fi={};for(let G in Xn){let tt=Pc(Xn[G]);nt[G]=new Cn({map:tt,roughness:.7,metalness:0,emissive:"#fff",emissiveMap:tt,emissiveIntensity:.12}),Fi[G]=Xn[G].toDataURL("image/png")}let rr=es();return{place:Ct,mark:X,victory:Ee,ping:W,goLight:nn,get light(){return a},setSide:xt,resetView:vt,scenicView:wt,renderThumbs:es,strip:x.toDataURL("image/png"),thumbs:rr,coins:Fi,setTop:Y,view:I,get flat(){return Mt},resize:Ui,cam:d,gl:c,scene:f,start(){j=!1,Ui(),be()},setInset(G){Object.assign(I.inset,G),Z(),be()},get idle(){return!J.length&&!he},tick(){Ds(performance.now())},renderNow(){Z(),c.shadowMap.needsUpdate=!0,c.render(f,d)},screenOf(G,tt=0){let lt=mn(G);return lt.y=tt,lt.project(d),[(lt.x+1)/2*i.clientWidth,(1-lt.y)/2*i.clientHeight]}}}var Uu=new TextEncoder,Fp=new TextDecoder,Op={brokers:["wss://broker.hivemq.com:8884/mqtt","wss://broker.emqx.io:8084/mqtt","wss://test.mosquitto.org:8081/mqtt"],eager:2,ice:[{urls:"stun:stun.l.google.com:19302"},{urls:"stun:stun.cloudflare.com:3478"}]},Qs=(i=10)=>[...crypto.getRandomValues(new Uint8Array(i))].map(t=>"23456789abcdefghjkmnpqrstuvwxyz"[t%31]).join(""),Fu=class{constructor(t,e,{onMsg:n,onUp:s,onDown:r}){Object.assign(this,{url:t,topic:e,onMsg:n,onUp:s,onDown:r}),this.up=!1,this.tries=0,this.dead=!1,this.open()}open(){if(this.dead)return;clearTimeout(this.retry);let t;try{t=new WebSocket(this.url,"mqtt")}catch{return this.again()}this.ws=t,t.binaryType="arraybuffer",this.buf=new Uint8Array(0),this.guard=setTimeout(()=>this.up||t.close(),14e3),t.onopen=()=>this.raw(16,[...Ic("MQTT"),4,2,0,40,...Ic("shz"+Qs(14))]),t.onmessage=e=>this.feed(new Uint8Array(e.data)),t.onclose=()=>{this.ws===t&&(clearInterval(this.ping),clearTimeout(this.guard),this.up&&(this.up=!1,this.onDown?.()),this.again())},t.onerror=()=>{}}again(){this.dead||(this.retry=setTimeout(()=>this.open(),Math.min(1e3*1.7**this.tries++,15e3)))}kick(){this.dead||(!this.ws||this.ws.readyState>1?(this.tries=0,this.open()):this.up&&this.probe())}probe(){this.pong=!1,this.raw(192,[]),setTimeout(()=>{if(!this.pong&&this.up){let t=this.ws;this.up=!1,this.ws=null;try{t.close()}catch{}this.onDown?.(),this.tries=0,this.open()}},3500)}close(){this.dead=!0,clearInterval(this.ping),clearTimeout(this.retry),clearTimeout(this.guard);try{this.ws?.close()}catch{}}raw(t,e){if(this.ws?.readyState!==1)return;let n=[],s=e.length;do{let o=s%128;s>>=7,s&&(o|=128),n.push(o)}while(s);let r=new Uint8Array(1+n.length+e.length);r[0]=t,r.set(n,1),r.set(e,1+n.length),this.ws.send(r)}pub(t,e,n){if(!this.up)return!1;let s=Ic(t),r=new Uint8Array(s.length+e.length);return r.set(s),r.set(e,s.length),this.raw(n?49:48,r),!0}feed(t){let e=new Uint8Array(this.buf.length+t.length);e.set(this.buf),e.set(t,this.buf.length);let n=0;for(;e.length-n>=2;){let s=0,r=1,o=n+1,a;do{if(o>=e.length){this.buf=e.slice(n);return}a=e[o++],s+=(a&127)*r,r*=128}while(a&128);if(o+s>e.length)break;this.packet(e[n],e.subarray(o,o+s)),n=o+s}this.buf=e.slice(n)}packet(t,e){let n=t>>4;if(n===2){if(e[1])return this.ws.close();this.raw(130,[0,1,...Ic(this.topic+"/#"),0]),this.ping=setInterval(()=>this.raw(192,[]),25e3)}else if(n===9)this.up=!0,this.tries=0,clearTimeout(this.guard),this.onUp?.();else if(n===13)this.pong=!0;else if(n===3){let s=e[0]<<8|e[1];this.pong=!0,this.onMsg(Fp.decode(e.subarray(2,2+s)),e.slice(2+s))}}},Ic=i=>{let t=Uu.encode(i);return[t.length>>8,t.length&255,...t]};async function Bp(i,t,{onJson:e,onAudio:n,onLink:s,cfg:r}){let o=async x=>new Uint8Array(await crypto.subtle.digest("SHA-256",Uu.encode("shatranj:"+x+":"+i))),a="shatranj3/"+[...(await o("topic")).slice(0,12)].map(x=>x.toString(16).padStart(2,"0")).join(""),l=await crypto.subtle.importKey("raw",await o("key"),"AES-GCM",!1,["encrypt","decrypt"]),c=async x=>{let E=crypto.getRandomValues(new Uint8Array(12)),S=new Uint8Array(await crypto.subtle.encrypt({name:"AES-GCM",iv:E},l,x)),P=new Uint8Array(12+S.length);return P.set(E),P.set(S,12),P},u=async x=>new Uint8Array(await crypto.subtle.decrypt({name:"AES-GCM",iv:x.slice(0,12)},l,x.slice(12))),f=new Set,h=[];async function d(x,E){try{let S=await u(E),P=x.slice(a.length+1);if(P[0]==="a")return n?.(S,P.slice(2));let R=JSON.parse(Fp.decode(S));if(R.f===t||f.has(R.q))return;f.add(R.q),f.size>400&&f.delete(f.values().next().value),e(R.k,R.d,R.f,R.r)}catch{}}let _=()=>s?.(h.filter(x=>x.up).length),y=x=>h.push(new Fu(x,a,{onMsg:d,onUp:()=>{_(),m.onUp?.()},onDown:_})),m={get online(){return h.some(x=>x.up)},get brokers(){return h.map((x,E)=>x.up?r.brokers.indexOf(x.url):-1).filter(x=>x>=0)},async send(x,E,S,P){let R=await c(Uu.encode(JSON.stringify({f:t,q:Qs(8),k:x,d:E,r:S}))),p=`${a}/${P?x+"/"+S:x}`;for(let v of h)v.pub(p,R,!!P)},async audio(x,E,S){let P=await c(x),R=h.filter(T=>T.up),p=T=>r.brokers.indexOf(T.url),v=E.filter(T=>T.length);for(;v.length;){let T=R.map(w=>[w,v.filter(C=>C.includes(p(w))).length]).sort((w,C)=>C[1]-w[1])[0];if(!T?.[1])break;T[0].pub(a+"/a/"+S,P),v=v.filter(w=>!w.includes(p(T[0])))}},kick(){h.forEach(x=>x.kick())},close(){h.forEach(x=>x.close()),clearTimeout(g)}};r.brokers.slice(0,r.eager).forEach(y);let g=setTimeout(()=>{m.online||r.brokers.slice(r.eager).forEach(y)},6e3);return m}var Ou=[];for(let i=0,t=7;i<89;i++)Ou.push(Math.min(32767,Math.round(t))),t=Math.max(t+1,t*1.1);var kp=[-1,-1,-1,-1,2,4,6,8],Lc=(i,t,e)=>i<t?t:i>e?e:i;function t1(i){let t=i[0],e=20,n=new Uint8Array(4+i.length/2);n[0]=t&255,n[1]=t>>8&255,n[2]=e;for(let s=0;s<i.length;s++){let r=i[s]-t,o=0,a=Ou[e],l=a>>3;r<0&&(o=8,r=-r),r>=a&&(o|=4,r-=a,l+=a),r>=a>>1&&(o|=2,r-=a>>1,l+=a>>1),r>=a>>2&&(o|=1,l+=a>>2),t=Lc(o&8?t-l:t+l,-32768,32767),e=Lc(e+kp[o&7],0,88),n[4+(s>>1)]|=s&1?o<<4:o}return n}function e1(i){let t=(i[0]|i[1]<<8)<<16>>16,e=i[2],n=new Float32Array((i.length-4)*2);for(let s=0;s<n.length;s++){let r=i[4+(s>>1)]>>(s&1?4:0)&15,o=Ou[e],a=o>>3;r&4&&(a+=o),r&2&&(a+=o>>1),r&1&&(a+=o>>2),t=Lc(r&8?t-a:t+a,-32768,32767),e=Lc(e+kp[r&7],0,88),n[s]=t/32768}return n}var n1=`registerProcessor('tap', class extends AudioWorkletProcessor{constructor(){super();this.o=new Int16Array(1600);this.n=0;this.s=0;this.c=0;this.t=0;this.k=sampleRate/16000}
process(i){const x=i[0][0];if(x)for(let j=0;j<x.length;j++){this.s+=x[j];this.c++;this.t++;if(this.t>=this.k){this.t-=this.k;const v=this.s/this.c;this.s=this.c=0;this.o[this.n++]=Math.max(-1,Math.min(1,v))*32767;if(this.n===1600){this.port.postMessage(this.o.slice());this.n=0}}}return true}})`;function zp({me:i,canTalk:t,ice:e,send:n,relay:s,onChange:r}){let o="all",a=null,l=null,c=null,u=!1,f=null,h=null,d=0,_=0,y=!1,m=new Map,g=new Map,x=document.createElement("div");x.hidden=!0,document.body.append(x);let E=()=>r?.(),S=B=>o==="all"||B.mate,P=()=>{for(let B of m.values())B.sender?.replaceTrack(c&&S(B)?c:null).catch(()=>{})};function R(){let B=!a;if(a??(a=new(window.AudioContext||window.webkitAudioContext)),a.state!=="running"&&a.resume().catch(()=>{}),B)for(let z of m.values())z.watch();return a}let p=B=>{let z=a.createAnalyser();return z.fftSize=512,B.connect(z),z},v=B=>{if(!B)return 0;let z=new Float32Array(B.fftSize);B.getFloatTimeDomainData(z);let N=0;for(let J of z)N+=J*J;return Math.min(1,Math.sqrt(N/z.length)*7)},T=B=>new Promise(z=>{if(B.iceGatheringState==="complete")return z();let N=setTimeout(z,2200);B.addEventListener("icegatheringstatechange",()=>B.iceGatheringState==="complete"&&(clearTimeout(N),z()))});class w{constructor(z){Object.assign(this,z,{mode:"connecting",pc:null,pid:null,sender:null,answer:null,remote:null,an:null,fails:0,nextT:0,rxLevel:0,rxAt:0,seen:[],dead:!1}),this.start()}start(){if(this.relayOnly){this.mode="relay",I();return}this.offerer?this.connect():this.wait=setTimeout(()=>!this.dead&&this.mode==="connecting"&&this.giveUp(),15e3)}drop(){clearTimeout(this.timer),this.pc&&(this.pc.onconnectionstatechange=this.pc.ontrack=null,this.pc.close()),this.pc=this.sender=null}end(){this.dead=!0,clearTimeout(this.retry),clearTimeout(this.wait),this.drop(),this.el?.remove(),this.node?.disconnect()}set(z){this.mode!==z&&(this.mode=z,I(),E())}fresh(z){this.drop(),this.pid=z;let N=this.pc=new RTCPeerConnection({iceServers:e});return N.ontrack=J=>{this.remote=J.streams[0]??new MediaStream([J.track]),this.el||(this.el=Object.assign(document.createElement("audio"),{autoplay:!0}),this.el.setAttribute("playsinline",""),x.append(this.el)),this.el.srcObject=this.remote,this.play(),this.watch()},N.onconnectionstatechange=()=>{if(this.pc!==N)return;let J=N.connectionState;J==="connected"?(clearTimeout(this.timer),this.fails=0,this.set("direct")):J==="failed"?this.giveUp():J==="disconnected"&&(clearTimeout(this.timer),this.timer=setTimeout(()=>this.pc===N&&N.connectionState!=="connected"&&this.giveUp(),4e3))},this.timer=setTimeout(()=>this.pc===N&&N.connectionState!=="connected"&&this.giveUp(),12e3),this.mode!=="relay"&&this.set("connecting"),N}giveUp(){this.drop(),!this.dead&&(this.fails++,this.set("relay"),this.offerer&&(clearTimeout(this.retry),this.retry=setTimeout(()=>!this.dead&&this.mode!=="direct"&&this.connect(),Math.min(15e3*this.fails,6e4))))}async connect(){let z=Math.random().toString(36).slice(2,9),N=this.fresh(z);try{let J=N.addTransceiver("audio",{direction:this.talks?"sendrecv":"sendonly"});if(this.sender=J.sender,c&&S(this)&&await this.sender.replaceTrack(c),await N.setLocalDescription(await N.createOffer()),await T(N),this.pc!==N)return;let K={k:"offer",id:z,sdp:N.localDescription.sdp};n(this.id,K);for(let nt of[3e3,6500])setTimeout(()=>this.pc===N&&N.signalingState==="have-local-offer"&&n(this.id,K),nt)}catch{this.pc===N&&this.giveUp()}}async signal(z){try{if(z.k==="offer"&&!this.offerer){if(this.pc&&z.id===this.pid){this.answer?.id===this.pid&&n(this.id,this.answer);return}let N=this.fresh(z.id);await N.setRemoteDescription({type:"offer",sdp:z.sdp});let J=N.getTransceivers()[0];if(t()?(J.direction="sendrecv",this.sender=J.sender,c&&S(this)&&await this.sender.replaceTrack(c)):J.direction="recvonly",await N.setLocalDescription(await N.createAnswer()),await T(N),this.pc!==N)return;this.answer={k:"answer",id:z.id,sdp:N.localDescription.sdp},n(this.id,this.answer)}else z.k==="answer"&&this.offerer&&z.id===this.pid&&this.pc?.signalingState==="have-local-offer"&&await this.pc.setRemoteDescription({type:"answer",sdp:z.sdp})}catch{this.giveUp()}}play(){this.el?.play().then(()=>{y&&(y=!1,E())}).catch(z=>{z.name==="NotAllowedError"&&!y&&(y=!0,E())})}watch(){!a||!this.remote||(this.node?.disconnect(),this.node=a.createMediaStreamSource(this.remote),this.an=p(this.node))}hear(z){if(this.mode==="direct")return;let N=z[3];if(this.seen.includes(N))return;this.seen.push(N),this.seen.length>12&&this.seen.shift();let J=R();if(J.state!=="running"){y||(y=!0,E());return}let K=e1(z),nt=J.createBuffer(1,K.length,16e3);nt.copyToChannel(K,0);let ut=J.createBufferSource();ut.buffer=nt,ut.connect(J.destination);let Lt=J.currentTime;if(this.nextT<Lt+.02&&(this.nextT=Lt+.22),this.nextT>Lt+1.2)return;ut.start(this.nextT),this.nextT+=nt.duration;let Ot=0;for(let it of K)Ot+=it*it;this.rxLevel=Math.min(1,Math.sqrt(Ot/K.length)*7),this.rxAt=performance.now()}get level(){return this.mode==="direct"?v(this.an):performance.now()-this.rxAt<260?this.rxLevel:0}}function C(B){let z=new Map(B.map(N=>[N.id,N]));for(let[N,J]of m){let K=z.get(N);!K||K.sn!==J.sn||K.offerer!==J.offerer||K.talks!==J.talks?(J.end(),m.delete(N),E()):J.mate!==K.mate&&(J.mate=K.mate,P())}for(let[N,J]of z)if(!m.has(N)){let K=new w(J);m.set(N,K);let nt=g.get(N);nt&&(g.delete(N),K.signal(nt))}}async function F(B){if(B&&!c){if(!navigator.mediaDevices?.getUserMedia)throw Object.assign(new Error,{name:"Unsupported"});l=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:!0,noiseSuppression:!0,autoGainControl:!0}}),c=l.getAudioTracks()[0],c.onended=()=>{c=null,u=!1,h?.disconnect(),h=null;for(let z of m.values())z.sender?.replaceTrack(null).catch(()=>{});E()},R(),f=p(a.createMediaStreamSource(l)),P()}u=B,c&&(c.enabled=B),I(),E()}let X=()=>[...m.values()].filter(B=>B.mode==="relay"&&S(B)).map(B=>B.id);async function I(){if(!(!(u&&c&&X().length)||h))try{R();let B=URL.createObjectURL(new Blob([n1],{type:"text/javascript"}));if(await a.audioWorklet.addModule(B),URL.revokeObjectURL(B),h||!l)return;h=new AudioWorkletNode(a,"tap",{numberOfOutputs:0}),a.createMediaStreamSource(l).connect(h),h.port.onmessage=z=>{let N=u?X():[];if(!N.length)return;let J=z.data,K=0;for(let nt=0;nt<J.length;nt+=4)K+=J[nt]*J[nt];if(Math.sqrt(K/(J.length/4))>220&&(d=performance.now()),performance.now()-d<700){let nt=t1(J);nt[3]=_=_+1&255,s(nt,N,o)}}}catch{h=null}}return{setPeers:C,setMic:F,links:m,get scope(){return o},setScope(B){o!==B&&(o=B,P(),I(),E())},onSignal(B,z){let N=m.get(B);N?N.signal(z):z.k==="offer"&&g.set(B,z)},onRelay(B,z){m.get(B)?.hear(z)},get micOn(){return u},get blocked(){return y},mode(B){return m.get(B)?.mode},unlock(){R();let B=!1;for(let z of m.values())z.el&&(z.play(),B=!0),z.remote&&!z.an&&z.watch();!B&&y&&(y=!1,E())},level(B){return B===i?u?v(f):0:m.get(B)?.level??0},stats:B=>m.get(B)?.pc?.getStats()}}function i1(i){return i!==null?{comment:i,variations:[]}:{variations:[]}}function s1(i,t,e,n,s){let r={move:i,variations:s};return t&&(r.suffix=t),e&&(r.nag=e),n!==null&&(r.comment=n),r}function r1(...i){let[t,...e]=i,n=t;for(let s of e)s!==null&&(n.variations=[s,...s.variations],s.variations=[],n=s);return t}function o1(i,t){if(t.marker&&t.marker.comment){let e=t.root;for(;;){let n=e.variations[0];if(!n){e.comment=t.marker.comment;break}e=n}}return{headers:i,root:t.root,result:(t.marker&&t.marker.result)??void 0}}function a1(i,t){function e(){this.constructor=i}e.prototype=t.prototype,i.prototype=new e}function qr(i,t,e,n){var s=Error.call(this,i);return Object.setPrototypeOf&&Object.setPrototypeOf(s,qr.prototype),s.expected=t,s.found=e,s.location=n,s.name="SyntaxError",s}a1(qr,Error);function Bu(i,t,e){return e=e||" ",i.length>t?i:(t-=i.length,e+=e.repeat(t),i+e.slice(0,t))}qr.prototype.format=function(i){var t="Error: "+this.message;if(this.location){var e=null,n;for(n=0;n<i.length;n++)if(i[n].source===this.location.source){e=i[n].text.split(/\r\n|\n|\r/g);break}var s=this.location.start,r=this.location.source&&typeof this.location.source.offset=="function"?this.location.source.offset(s):s,o=this.location.source+":"+r.line+":"+r.column;if(e){var a=this.location.end,l=Bu("",r.line.toString().length," "),c=e[s.line-1],u=s.line===a.line?a.column:c.length+1,f=u-s.column||1;t+=`
 --> `+o+`
`+l+` |
`+r.line+" | "+c+`
`+l+" | "+Bu("",s.column-1," ")+Bu("",f,"^")}else t+=`
 at `+o}return t};qr.buildMessage=function(i,t){var e={literal:function(c){return'"'+s(c.text)+'"'},class:function(c){var u=c.parts.map(function(f){return Array.isArray(f)?r(f[0])+"-"+r(f[1]):r(f)});return"["+(c.inverted?"^":"")+u.join("")+"]"},any:function(){return"any character"},end:function(){return"end of input"},other:function(c){return c.description}};function n(c){return c.charCodeAt(0).toString(16).toUpperCase()}function s(c){return c.replace(/\\/g,"\\\\").replace(/"/g,'\\"').replace(/\0/g,"\\0").replace(/\t/g,"\\t").replace(/\n/g,"\\n").replace(/\r/g,"\\r").replace(/[\x00-\x0F]/g,function(u){return"\\x0"+n(u)}).replace(/[\x10-\x1F\x7F-\x9F]/g,function(u){return"\\x"+n(u)})}function r(c){return c.replace(/\\/g,"\\\\").replace(/\]/g,"\\]").replace(/\^/g,"\\^").replace(/-/g,"\\-").replace(/\0/g,"\\0").replace(/\t/g,"\\t").replace(/\n/g,"\\n").replace(/\r/g,"\\r").replace(/[\x00-\x0F]/g,function(u){return"\\x0"+n(u)}).replace(/[\x10-\x1F\x7F-\x9F]/g,function(u){return"\\x"+n(u)})}function o(c){return e[c.type](c)}function a(c){var u=c.map(o),f,h;if(u.sort(),u.length>0){for(f=1,h=1;f<u.length;f++)u[f-1]!==u[f]&&(u[h]=u[f],h++);u.length=h}switch(u.length){case 1:return u[0];case 2:return u[0]+" or "+u[1];default:return u.slice(0,-1).join(", ")+", or "+u[u.length-1]}}function l(c){return c?'"'+s(c)+'"':"end of input"}return"Expected "+a(i)+" but "+l(t)+" found."};function l1(i,t){t=t!==void 0?t:{};var e={},n=t.grammarSource,s={pgn:Fi},r=Fi,o="[",a='"',l="]",c=".",u="O-O-O",f="O-O",h="0-0-0",d="0-0",_="$",y="{",m="}",g=";",x="(",E=")",S="1-0",P="0-1",R="1/2-1/2",p="*",v=/^[a-zA-Z]/,T=/^[^"]/,w=/^[0-9]/,C=/^[.]/,F=/^[a-zA-Z1-8\-=]/,X=/^[+#]/,I=/^[!?]/,B=/^[^}]/,z=/^[^\r\n]/,N=/^[ \t\r\n]/,J=nn("tag pair"),K=ue("[",!1),nt=ue('"',!1),ut=ue("]",!1),Lt=nn("tag name"),Ot=be([["a","z"],["A","Z"]],!1,!1),it=nn("tag value"),Rt=be(['"'],!0,!1),Pt=nn("move number"),Wt=be([["0","9"]],!1,!1),It=ue(".",!1),qt=be(["."],!1,!1),Ue=nn("standard algebraic notation"),Nt=ue("O-O-O",!1),de=ue("O-O",!1),_e=ue("0-0-0",!1),ht=ue("0-0",!1),Et=be([["a","z"],["A","Z"],["1","8"],"-","="],!1,!1),Tt=be(["+","#"],!1,!1),Ut=nn("suffix annotation"),Ct=be(["!","?"],!1,!1),se=nn("NAG"),kt=ue("$",!1),te=nn("brace comment"),ge=ue("{",!1),Ee=be(["}"],!0,!1),W=ue("}",!1),he=nn("rest of line comment"),re=ue(";",!1),Te=be(["\r",`
`],!0,!1),Mt=nn("variation"),Ge=ue("(",!1),Kt=ue(")",!1),Qt=nn("game termination marker"),L=ue("1-0",!1),b=ue("0-1",!1),Z=ue("1/2-1/2",!1),xt=ue("*",!1),ot=nn("whitespace"),ft=be([" ","	","\r",`
`],!1,!1),St=function(A,O){return o1(A,O)},rt=function(A){return Object.fromEntries(A)},at=function(A,O){return[A,O]},bt=function(A,O){return{root:A,marker:O}},k=function(A,O){return r1(i1(A),...O.flat())},ct=function(A,O,U,$,et){return s1(A,O,U,$,et)},st=function(A){return A},At=function(A){return A.replace(/[\r\n]+/g," ")},vt=function(A){return A.trim()},wt=function(A){return A},Xt=function(A,O){return{result:A,comment:O}},Y=t.peg$currPos|0,mt=[{line:1,column:1}],Bt=Y,jt=t.peg$maxFailExpected||[],j=t.peg$silentFails|0,ve;if(t.startRule){if(!(t.startRule in s))throw new Error(`Can't start parsing from rule "`+t.startRule+'".');r=s[t.startRule]}function ue(A,O){return{type:"literal",text:A,ignoreCase:O}}function be(A,O,U){return{type:"class",parts:A,inverted:O,ignoreCase:U}}function Ds(){return{type:"end"}}function nn(A){return{type:"other",description:A}}function Ui(A){var O=mt[A],U;if(O)return O;if(A>=mt.length)U=mt.length-1;else for(U=A;!mt[--U];);for(O=mt[U],O={line:O.line,column:O.column};U<A;)i.charCodeAt(U)===10?(O.line++,O.column=1):O.column++,U++;return mt[A]=O,O}function es(A,O,U){var $=Ui(A),et=Ui(O),_t={source:n,start:{offset:A,line:$.line,column:$.column},end:{offset:O,line:et.line,column:et.column}};return _t}function $t(A){Y<Bt||(Y>Bt&&(Bt=Y,jt=[]),jt.push(A))}function Xn(A,O,U){return new qr(qr.buildMessage(A,O),A,O,U)}function Fi(){var A,O,U;return A=Y,O=rr(),U=pt(),A=St(O,U),A}function rr(){var A,O,U;for(A=Y,O=[],U=G();U!==e;)O.push(U),U=G();return U=H(),A=rt(O),A}function G(){var A,O,U,$,et,_t,Yt;return j++,A=Y,H(),i.charCodeAt(Y)===91?(O=o,Y++):(O=e,j===0&&$t(K)),O!==e?(H(),U=tt(),U!==e?(H(),i.charCodeAt(Y)===34?($=a,Y++):($=e,j===0&&$t(nt)),$!==e?(et=lt(),i.charCodeAt(Y)===34?(_t=a,Y++):(_t=e,j===0&&$t(nt)),_t!==e?(H(),i.charCodeAt(Y)===93?(Yt=l,Y++):(Yt=e,j===0&&$t(ut)),Yt!==e?A=at(U,et):(Y=A,A=e)):(Y=A,A=e)):(Y=A,A=e)):(Y=A,A=e)):(Y=A,A=e),j--,A===e&&j===0&&$t(J),A}function tt(){var A,O,U;if(j++,A=Y,O=[],U=i.charAt(Y),v.test(U)?Y++:(U=e,j===0&&$t(Ot)),U!==e)for(;U!==e;)O.push(U),U=i.charAt(Y),v.test(U)?Y++:(U=e,j===0&&$t(Ot));else O=e;return O!==e?A=i.substring(A,Y):A=O,j--,A===e&&(O=e,j===0&&$t(Lt)),A}function lt(){var A,O,U;for(j++,A=Y,O=[],U=i.charAt(Y),T.test(U)?Y++:(U=e,j===0&&$t(Rt));U!==e;)O.push(U),U=i.charAt(Y),T.test(U)?Y++:(U=e,j===0&&$t(Rt));return A=i.substring(A,Y),j--,O=e,j===0&&$t(it),A}function pt(){var A,O,U;return A=Y,O=dt(),H(),U=q(),U===e&&(U=null),H(),A=bt(O,U),A}function dt(){var A,O,U,$;for(A=Y,O=ce(),O===e&&(O=null),U=[],$=gt();$!==e;)U.push($),$=gt();return A=k(O,U),A}function gt(){var A,O,U,$,et,_t,Yt,Jt;if(A=Y,H(),Ht(),H(),O=Gt(),O!==e){for(U=zt(),U===e&&(U=null),$=[],et=Zt();et!==e;)$.push(et),et=Zt();for(et=H(),_t=ce(),_t===e&&(_t=null),Yt=[],Jt=D();Jt!==e;)Yt.push(Jt),Jt=D();A=ct(O,U,$,_t,Yt)}else Y=A,A=e;return A}function Ht(){var A,O,U,$,et,_t;for(j++,A=Y,O=[],U=i.charAt(Y),w.test(U)?Y++:(U=e,j===0&&$t(Wt));U!==e;)O.push(U),U=i.charAt(Y),w.test(U)?Y++:(U=e,j===0&&$t(Wt));if(i.charCodeAt(Y)===46?(U=c,Y++):(U=e,j===0&&$t(It)),U!==e){for($=H(),et=[],_t=i.charAt(Y),C.test(_t)?Y++:(_t=e,j===0&&$t(qt));_t!==e;)et.push(_t),_t=i.charAt(Y),C.test(_t)?Y++:(_t=e,j===0&&$t(qt));O=[O,U,$,et],A=O}else Y=A,A=e;return j--,A===e&&(O=e,j===0&&$t(Pt)),A}function Gt(){var A,O,U,$,et,_t;if(j++,A=Y,O=Y,i.substr(Y,5)===u?(U=u,Y+=5):(U=e,j===0&&$t(Nt)),U===e&&(i.substr(Y,3)===f?(U=f,Y+=3):(U=e,j===0&&$t(de)),U===e&&(i.substr(Y,5)===h?(U=h,Y+=5):(U=e,j===0&&$t(_e)),U===e&&(i.substr(Y,3)===d?(U=d,Y+=3):(U=e,j===0&&$t(ht)),U===e))))if(U=Y,$=i.charAt(Y),v.test($)?Y++:($=e,j===0&&$t(Ot)),$!==e){if(et=[],_t=i.charAt(Y),F.test(_t)?Y++:(_t=e,j===0&&$t(Et)),_t!==e)for(;_t!==e;)et.push(_t),_t=i.charAt(Y),F.test(_t)?Y++:(_t=e,j===0&&$t(Et));else et=e;et!==e?($=[$,et],U=$):(Y=U,U=e)}else Y=U,U=e;return U!==e?($=i.charAt(Y),X.test($)?Y++:($=e,j===0&&$t(Tt)),$===e&&($=null),U=[U,$],O=U):(Y=O,O=e),O!==e?A=i.substring(A,Y):A=O,j--,A===e&&(O=e,j===0&&$t(Ue)),A}function zt(){var A,O,U;for(j++,A=Y,O=[],U=i.charAt(Y),I.test(U)?Y++:(U=e,j===0&&$t(Ct));U!==e;)O.push(U),O.length>=2?U=e:(U=i.charAt(Y),I.test(U)?Y++:(U=e,j===0&&$t(Ct)));return O.length<1?(Y=A,A=e):A=O,j--,A===e&&(O=e,j===0&&$t(Ut)),A}function Zt(){var A,O,U,$,et;if(j++,A=Y,H(),i.charCodeAt(Y)===36?(O=_,Y++):(O=e,j===0&&$t(kt)),O!==e){if(U=Y,$=[],et=i.charAt(Y),w.test(et)?Y++:(et=e,j===0&&$t(Wt)),et!==e)for(;et!==e;)$.push(et),et=i.charAt(Y),w.test(et)?Y++:(et=e,j===0&&$t(Wt));else $=e;$!==e?U=i.substring(U,Y):U=$,U!==e?A=st(U):(Y=A,A=e)}else Y=A,A=e;return j--,A===e&&j===0&&$t(se),A}function ce(){var A;return A=pe(),A===e&&(A=M()),A}function pe(){var A,O,U,$,et;if(j++,A=Y,i.charCodeAt(Y)===123?(O=y,Y++):(O=e,j===0&&$t(ge)),O!==e){for(U=Y,$=[],et=i.charAt(Y),B.test(et)?Y++:(et=e,j===0&&$t(Ee));et!==e;)$.push(et),et=i.charAt(Y),B.test(et)?Y++:(et=e,j===0&&$t(Ee));U=i.substring(U,Y),i.charCodeAt(Y)===125?($=m,Y++):($=e,j===0&&$t(W)),$!==e?A=At(U):(Y=A,A=e)}else Y=A,A=e;return j--,A===e&&(O=e,j===0&&$t(te)),A}function M(){var A,O,U,$,et;if(j++,A=Y,i.charCodeAt(Y)===59?(O=g,Y++):(O=e,j===0&&$t(re)),O!==e){for(U=Y,$=[],et=i.charAt(Y),z.test(et)?Y++:(et=e,j===0&&$t(Te));et!==e;)$.push(et),et=i.charAt(Y),z.test(et)?Y++:(et=e,j===0&&$t(Te));U=i.substring(U,Y),A=vt(U)}else Y=A,A=e;return j--,A===e&&(O=e,j===0&&$t(he)),A}function D(){var A,O,U,$;return j++,A=Y,H(),i.charCodeAt(Y)===40?(O=x,Y++):(O=e,j===0&&$t(Ge)),O!==e?(U=dt(),U!==e?(H(),i.charCodeAt(Y)===41?($=E,Y++):($=e,j===0&&$t(Kt)),$!==e?A=wt(U):(Y=A,A=e)):(Y=A,A=e)):(Y=A,A=e),j--,A===e&&j===0&&$t(Mt),A}function q(){var A,O,U;return j++,A=Y,i.substr(Y,3)===S?(O=S,Y+=3):(O=e,j===0&&$t(L)),O===e&&(i.substr(Y,3)===P?(O=P,Y+=3):(O=e,j===0&&$t(b)),O===e&&(i.substr(Y,7)===R?(O=R,Y+=7):(O=e,j===0&&$t(Z)),O===e&&(i.charCodeAt(Y)===42?(O=p,Y++):(O=e,j===0&&$t(xt))))),O!==e?(H(),U=ce(),U===e&&(U=null),A=Xt(O,U)):(Y=A,A=e),j--,A===e&&(O=e,j===0&&$t(Qt)),A}function H(){var A,O;for(j++,A=[],O=i.charAt(Y),N.test(O)?Y++:(O=e,j===0&&$t(ft));O!==e;)A.push(O),O=i.charAt(Y),N.test(O)?Y++:(O=e,j===0&&$t(ft));return j--,O=e,j===0&&$t(ot),A}if(ve=r(),t.peg$library)return{peg$result:ve,peg$currPos:Y,peg$FAILED:e,peg$maxFailExpected:jt,peg$maxFailPos:Bt};if(ve!==e&&Y===i.length)return ve;throw ve!==e&&Y<i.length&&$t(Ds()),Xn(jt,Bt<i.length?i.charAt(Bt):null,Bt<i.length?es(Bt,Bt+1):es(Bt,Bt))}var Nc=0xffffffffffffffffn;function ku(i,t){return(i<<t|i>>64n-t)&0xffffffffffffffffn}function Hp(i,t){return i*t&Nc}function c1(i){return function(){let t=BigInt(i&Nc),e=BigInt(i>>64n&Nc),n=Hp(ku(Hp(t,5n),7n),9n);return e^=t,t=(ku(t,24n)^e^e<<16n)&Nc,e=ku(e,37n),i=e<<64n|t,n}}var Oc=c1(0xa187eb39cdcaed8f31c4b365b102e01en),h1=Array.from({length:2},()=>Array.from({length:6},()=>Array.from({length:128},()=>Oc()))),u1=Array.from({length:8},()=>Oc()),f1=Array.from({length:16},()=>Oc()),zu=Oc(),In="w",ti="b",tn="p",Xu="n",Uc="b",fa="r",Es="q",ln="k",Hu="rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1",Xr=class{constructor(t,e){qe(this,"color");qe(this,"from");qe(this,"to");qe(this,"piece");qe(this,"captured");qe(this,"promotion");qe(this,"flags");qe(this,"san");qe(this,"lan");qe(this,"before");qe(this,"after");let{color:n,piece:s,from:r,to:o,flags:a,captured:l,promotion:c}=e,u=gn(r),f=gn(o);this.color=n,this.piece=s,this.from=u,this.to=f,this.san=t._moveToSan(e,t._moves({legal:!0})),this.lan=u+f,this.before=t.fen(),t._makeMove(e),this.after=t.fen(),t._undoMove(),this.flags="";for(let h in ae)ae[h]&a&&(this.flags+=js[h]);l&&(this.captured=l),c&&(this.promotion=c,this.lan+=c)}isCapture(){return this.flags.indexOf(js.CAPTURE)>-1}isPromotion(){return this.flags.indexOf(js.PROMOTION)>-1}isEnPassant(){return this.flags.indexOf(js.EP_CAPTURE)>-1}isKingsideCastle(){return this.flags.indexOf(js.KSIDE_CASTLE)>-1}isQueensideCastle(){return this.flags.indexOf(js.QSIDE_CASTLE)>-1}isBigPawn(){return this.flags.indexOf(js.BIG_PAWN)>-1}},Sn=-1,js={NORMAL:"n",CAPTURE:"c",BIG_PAWN:"b",EP_CAPTURE:"e",PROMOTION:"p",KSIDE_CASTLE:"k",QSIDE_CASTLE:"q",NULL_MOVE:"-"};var ae={NORMAL:1,CAPTURE:2,BIG_PAWN:4,EP_CAPTURE:8,PROMOTION:16,KSIDE_CASTLE:32,QSIDE_CASTLE:64,NULL_MOVE:128},qu={Event:"?",Site:"?",Date:"????.??.??",Round:"?",White:"?",Black:"?",Result:"*"},d1={WhiteTitle:null,BlackTitle:null,WhiteElo:null,BlackElo:null,WhiteUSCF:null,BlackUSCF:null,WhiteNA:null,BlackNA:null,WhiteType:null,BlackType:null,EventDate:null,EventSponsor:null,Section:null,Stage:null,Board:null,Opening:null,Variation:null,SubVariation:null,ECO:null,NIC:null,Time:null,UTCTime:null,UTCDate:null,TimeControl:null,SetUp:null,FEN:null,Termination:null,Annotator:null,Mode:null,PlyCount:null},p1={...qu,...d1},ie={a8:0,b8:1,c8:2,d8:3,e8:4,f8:5,g8:6,h8:7,a7:16,b7:17,c7:18,d7:19,e7:20,f7:21,g7:22,h7:23,a6:32,b6:33,c6:34,d6:35,e6:36,f6:37,g6:38,h6:39,a5:48,b5:49,c5:50,d5:51,e5:52,f5:53,g5:54,h5:55,a4:64,b4:65,c4:66,d4:67,e4:68,f4:69,g4:70,h4:71,a3:80,b3:81,c3:82,d3:83,e3:84,f3:85,g3:86,h3:87,a2:96,b2:97,c2:98,d2:99,e2:100,f2:101,g2:102,h2:103,a1:112,b1:113,c1:114,d1:115,e1:116,f1:117,g1:118,h1:119},Gu={b:[16,32,17,15],w:[-16,-32,-17,-15]},Gp={n:[-18,-33,-31,-14,18,33,31,14],b:[-17,-15,17,15],r:[-16,1,16,-1],q:[-17,-16,-15,1,17,16,15,-1],k:[-17,-16,-15,1,17,16,15,-1]},m1=[20,0,0,0,0,0,0,24,0,0,0,0,0,0,20,0,0,20,0,0,0,0,0,24,0,0,0,0,0,20,0,0,0,0,20,0,0,0,0,24,0,0,0,0,20,0,0,0,0,0,0,20,0,0,0,24,0,0,0,20,0,0,0,0,0,0,0,0,20,0,0,24,0,0,20,0,0,0,0,0,0,0,0,0,0,20,2,24,2,20,0,0,0,0,0,0,0,0,0,0,0,2,53,56,53,2,0,0,0,0,0,0,24,24,24,24,24,24,56,0,56,24,24,24,24,24,24,0,0,0,0,0,0,2,53,56,53,2,0,0,0,0,0,0,0,0,0,0,0,20,2,24,2,20,0,0,0,0,0,0,0,0,0,0,20,0,0,24,0,0,20,0,0,0,0,0,0,0,0,20,0,0,0,24,0,0,0,20,0,0,0,0,0,0,20,0,0,0,0,24,0,0,0,0,20,0,0,0,0,20,0,0,0,0,0,24,0,0,0,0,0,20,0,0,20,0,0,0,0,0,0,24,0,0,0,0,0,0,20],g1=[17,0,0,0,0,0,0,16,0,0,0,0,0,0,15,0,0,17,0,0,0,0,0,16,0,0,0,0,0,15,0,0,0,0,17,0,0,0,0,16,0,0,0,0,15,0,0,0,0,0,0,17,0,0,0,16,0,0,0,15,0,0,0,0,0,0,0,0,17,0,0,16,0,0,15,0,0,0,0,0,0,0,0,0,0,17,0,16,0,15,0,0,0,0,0,0,0,0,0,0,0,0,17,16,15,0,0,0,0,0,0,0,1,1,1,1,1,1,1,0,-1,-1,-1,-1,-1,-1,-1,0,0,0,0,0,0,0,-15,-16,-17,0,0,0,0,0,0,0,0,0,0,0,0,-15,0,-16,0,-17,0,0,0,0,0,0,0,0,0,0,-15,0,0,-16,0,0,-17,0,0,0,0,0,0,0,0,-15,0,0,0,-16,0,0,0,-17,0,0,0,0,0,0,-15,0,0,0,0,-16,0,0,0,0,-17,0,0,0,0,-15,0,0,0,0,0,-16,0,0,0,0,0,-17,0,0,-15,0,0,0,0,0,0,-16,0,0,0,0,0,0,-17],_1={p:1,n:2,b:4,r:8,q:16,k:32},x1="pnbrqkPNBRQK",Vp=[Xu,Uc,fa,Es],v1=7,y1=6,M1=1,S1=0,Dc={[ln]:ae.KSIDE_CASTLE,[Es]:ae.QSIDE_CASTLE},bs={w:[{square:ie.a1,flag:ae.QSIDE_CASTLE},{square:ie.h1,flag:ae.KSIDE_CASTLE}],b:[{square:ie.a8,flag:ae.QSIDE_CASTLE},{square:ie.h8,flag:ae.KSIDE_CASTLE}]},b1={b:M1,w:y1},Vu="--";function tr(i){return i>>4}function da(i){return i&15}function Xp(i){return"0123456789".indexOf(i)!==-1}function gn(i){let t=da(i),e=tr(i);return"abcdefgh".substring(t,t+1)+"87654321".substring(e,e+1)}function ua(i){return i===In?ti:In}function w1(i){let t=i.split(/\s+/);if(t.length!==6)return{ok:!1,error:"Invalid FEN: must contain six space-delimited fields"};let e=parseInt(t[5],10);if(isNaN(e)||e<=0)return{ok:!1,error:"Invalid FEN: move number must be a positive integer"};let n=parseInt(t[4],10);if(isNaN(n)||n<0)return{ok:!1,error:"Invalid FEN: half move counter number must be a non-negative integer"};if(!/^(-|[abcdefgh][36])$/.test(t[3]))return{ok:!1,error:"Invalid FEN: en-passant square is invalid"};if(/[^kKqQ-]/.test(t[2]))return{ok:!1,error:"Invalid FEN: castling availability is invalid"};if(!/^(w|b)$/.test(t[1]))return{ok:!1,error:"Invalid FEN: side-to-move is invalid"};let s=t[0].split("/");if(s.length!==8)return{ok:!1,error:"Invalid FEN: piece data does not contain 8 '/'-delimited rows"};for(let o=0;o<s.length;o++){let a=0,l=!1;for(let c=0;c<s[o].length;c++)if(Xp(s[o][c])){if(l)return{ok:!1,error:"Invalid FEN: piece data is invalid (consecutive number)"};a+=parseInt(s[o][c],10),l=!0}else{if(!/^[prnbqkPRNBQK]$/.test(s[o][c]))return{ok:!1,error:"Invalid FEN: piece data is invalid (invalid piece)"};a+=1,l=!1}if(a!==8)return{ok:!1,error:"Invalid FEN: piece data is invalid (too many squares in rank)"}}if(t[3][1]=="3"&&t[1]=="w"||t[3][1]=="6"&&t[1]=="b")return{ok:!1,error:"Invalid FEN: illegal en-passant square"};let r=[{color:"white",regex:/K/g},{color:"black",regex:/k/g}];for(let{color:o,regex:a}of r){if(!a.test(t[0]))return{ok:!1,error:`Invalid FEN: missing ${o} king`};if((t[0].match(a)||[]).length>1)return{ok:!1,error:`Invalid FEN: too many ${o} kings`}}return Array.from(s[0]+s[7]).some(o=>o.toUpperCase()==="P")?{ok:!1,error:"Invalid FEN: some pawns are on the edge rows"}:{ok:!0}}function E1(i,t){let e=i.from,n=i.to,s=i.piece,r=0,o=0,a=0;for(let l=0,c=t.length;l<c;l++){let u=t[l].from,f=t[l].to,h=t[l].piece;s===h&&e!==u&&n===f&&(r++,tr(e)===tr(u)&&o++,da(e)===da(u)&&a++)}return r>0?o>0&&a>0?gn(e):a>0?gn(e).charAt(1):gn(e).charAt(0):""}function ws(i,t,e,n,s,r=void 0,o=ae.NORMAL){let a=tr(n);if(s===tn&&(a===v1||a===S1))for(let l=0;l<Vp.length;l++){let c=Vp[l];i.push({color:t,from:e,to:n,piece:s,captured:r,promotion:c,flags:o|ae.PROMOTION})}else i.push({color:t,from:e,to:n,piece:s,captured:r,flags:o})}function Wp(i){let t=i.charAt(0);return t>="a"&&t<="h"?i.match(/[a-h]\d.*[a-h]\d/)?void 0:tn:(t=t.toLowerCase(),t==="o"?ln:t)}function Wu(i){return i.replace(/=/,"").replace(/[+#]?[?!]*$/,"")}var Fc=class{constructor(t=Hu,{skipValidation:e=!1}={}){qe(this,"_board",new Array(128));qe(this,"_turn",In);qe(this,"_header",{});qe(this,"_kings",{w:Sn,b:Sn});qe(this,"_epSquare",-1);qe(this,"_halfMoves",0);qe(this,"_moveNumber",0);qe(this,"_history",[]);qe(this,"_comments",{});qe(this,"_castling",{w:0,b:0});qe(this,"_hash",0n);qe(this,"_positionCount",new Map);this.load(t,{skipValidation:e})}clear({preserveHeaders:t=!1}={}){this._board=new Array(128),this._kings={w:Sn,b:Sn},this._turn=In,this._castling={w:0,b:0},this._epSquare=Sn,this._halfMoves=0,this._moveNumber=1,this._history=[],this._comments={},this._header=t?this._header:{...p1},this._hash=this._computeHash(),this._positionCount=new Map,this._header.SetUp=null,this._header.FEN=null}load(t,{skipValidation:e=!1,preserveHeaders:n=!1}={}){let s=t.split(/\s+/);if(s.length>=2&&s.length<6){let a=["-","-","0","1"];t=s.concat(a.slice(-(6-s.length))).join(" ")}if(s=t.split(/\s+/),!e){let{ok:a,error:l}=w1(t);if(!a)throw new Error(l)}let r=s[0],o=0;this.clear({preserveHeaders:n});for(let a=0;a<r.length;a++){let l=r.charAt(a);if(l==="/")o+=8;else if(Xp(l))o+=parseInt(l,10);else{let c=l<"a"?In:ti;this._put({type:l.toLowerCase(),color:c},gn(o)),o++}}this._turn=s[1],s[2].indexOf("K")>-1&&(this._castling.w|=ae.KSIDE_CASTLE),s[2].indexOf("Q")>-1&&(this._castling.w|=ae.QSIDE_CASTLE),s[2].indexOf("k")>-1&&(this._castling.b|=ae.KSIDE_CASTLE),s[2].indexOf("q")>-1&&(this._castling.b|=ae.QSIDE_CASTLE),this._epSquare=s[3]==="-"?Sn:ie[s[3]],this._halfMoves=parseInt(s[4],10),this._moveNumber=parseInt(s[5],10),this._hash=this._computeHash(),this._updateSetup(t),this._incPositionCount()}fen({forceEnpassantSquare:t=!1}={}){let e=0,n="";for(let o=ie.a8;o<=ie.h1;o++){if(this._board[o]){e>0&&(n+=e,e=0);let{color:a,type:l}=this._board[o];n+=a===In?l.toUpperCase():l.toLowerCase()}else e++;o+1&136&&(e>0&&(n+=e),o!==ie.h1&&(n+="/"),e=0,o+=8)}let s="";this._castling[In]&ae.KSIDE_CASTLE&&(s+="K"),this._castling[In]&ae.QSIDE_CASTLE&&(s+="Q"),this._castling[ti]&ae.KSIDE_CASTLE&&(s+="k"),this._castling[ti]&ae.QSIDE_CASTLE&&(s+="q"),s=s||"-";let r="-";if(this._epSquare!==Sn)if(t)r=gn(this._epSquare);else{let o=this._epSquare+(this._turn===In?16:-16),a=[o+1,o-1];for(let l of a){if(l&136)continue;let c=this._turn;if(this._board[l]?.color===c&&this._board[l]?.type===tn){this._makeMove({color:c,from:l,to:this._epSquare,piece:tn,captured:tn,flags:ae.EP_CAPTURE});let u=!this._isKingAttacked(c);if(this._undoMove(),u){r=gn(this._epSquare);break}}}}return[n,this._turn,s,r,this._halfMoves,this._moveNumber].join(" ")}_pieceKey(t){if(!this._board[t])return 0n;let{color:e,type:n}=this._board[t],s={w:0,b:1}[e],r={p:0,n:1,b:2,r:3,q:4,k:5}[n];return h1[s][r][t]}_epKey(){return this._epSquare===Sn?0n:u1[this._epSquare&7]}_castlingKey(){let t=this._castling.w>>5|this._castling.b>>3;return f1[t]}_computeHash(){let t=0n;for(let e=ie.a8;e<=ie.h1;e++){if(e&136){e+=7;continue}this._board[e]&&(t^=this._pieceKey(e))}return t^=this._epKey(),t^=this._castlingKey(),this._turn==="b"&&(t^=zu),t}_updateSetup(t){this._history.length>0||(t!==Hu?(this._header.SetUp="1",this._header.FEN=t):(this._header.SetUp=null,this._header.FEN=null))}reset(){this.load(Hu)}get(t){return this._board[ie[t]]}findPiece(t){let e=[];for(let n=ie.a8;n<=ie.h1;n++){if(n&136){n+=7;continue}!this._board[n]||this._board[n]?.color!==t.color||this._board[n].color===t.color&&this._board[n].type===t.type&&e.push(gn(n))}return e}put({type:t,color:e},n){return this._put({type:t,color:e},n)?(this._updateCastlingRights(),this._updateEnPassantSquare(),this._updateSetup(this.fen()),!0):!1}_set(t,e){this._hash^=this._pieceKey(t),this._board[t]=e,this._hash^=this._pieceKey(t)}_put({type:t,color:e},n){if(x1.indexOf(t.toLowerCase())===-1||!(n in ie))return!1;let s=ie[n];if(t==ln&&!(this._kings[e]==Sn||this._kings[e]==s))return!1;let r=this._board[s];return r&&r.type===ln&&(this._kings[r.color]=Sn),this._set(s,{type:t,color:e}),t===ln&&(this._kings[e]=s),!0}_clear(t){this._hash^=this._pieceKey(t),delete this._board[t]}remove(t){let e=this.get(t);return this._clear(ie[t]),e&&e.type===ln&&(this._kings[e.color]=Sn),this._updateCastlingRights(),this._updateEnPassantSquare(),this._updateSetup(this.fen()),e}_updateCastlingRights(){this._hash^=this._castlingKey();let t=this._board[ie.e1]?.type===ln&&this._board[ie.e1]?.color===In,e=this._board[ie.e8]?.type===ln&&this._board[ie.e8]?.color===ti;(!t||this._board[ie.a1]?.type!==fa||this._board[ie.a1]?.color!==In)&&(this._castling.w&=-65),(!t||this._board[ie.h1]?.type!==fa||this._board[ie.h1]?.color!==In)&&(this._castling.w&=-33),(!e||this._board[ie.a8]?.type!==fa||this._board[ie.a8]?.color!==ti)&&(this._castling.b&=-65),(!e||this._board[ie.h8]?.type!==fa||this._board[ie.h8]?.color!==ti)&&(this._castling.b&=-33),this._hash^=this._castlingKey()}_updateEnPassantSquare(){if(this._epSquare===Sn)return;let t=this._epSquare+(this._turn===In?-16:16),e=this._epSquare+(this._turn===In?16:-16),n=[e+1,e-1];if(this._board[t]!==null||this._board[this._epSquare]!==null||this._board[e]?.color!==ua(this._turn)||this._board[e]?.type!==tn){this._hash^=this._epKey(),this._epSquare=Sn;return}let s=r=>!(r&136)&&this._board[r]?.color===this._turn&&this._board[r]?.type===tn;n.some(s)||(this._hash^=this._epKey(),this._epSquare=Sn)}_attacked(t,e,n){let s=[];for(let r=ie.a8;r<=ie.h1;r++){if(r&136){r+=7;continue}if(this._board[r]===void 0||this._board[r].color!==t)continue;let o=this._board[r],a=r-e;if(a===0)continue;let l=a+119;if(m1[l]&_1[o.type]){if(o.type===tn){if(a>0&&o.color===In||a<=0&&o.color===ti)if(n)s.push(gn(r));else return!0;continue}if(o.type==="n"||o.type==="k")if(n){s.push(gn(r));continue}else return!0;let c=g1[l],u=r+c,f=!1;for(;u!==e;){if(this._board[u]!=null){f=!0;break}u+=c}if(!f)if(n){s.push(gn(r));continue}else return!0}}return n?s:!1}attackers(t,e){return e?this._attacked(e,ie[t],!0):this._attacked(this._turn,ie[t],!0)}_isKingAttacked(t){let e=this._kings[t];return e===-1?!1:this._attacked(ua(t),e)}hash(){return this._hash.toString(16)}isAttacked(t,e){return this._attacked(e,ie[t])}isCheck(){return this._isKingAttacked(this._turn)}inCheck(){return this.isCheck()}isCheckmate(){return this.isCheck()&&this._moves().length===0}isStalemate(){return!this.isCheck()&&this._moves().length===0}isInsufficientMaterial(){let t={b:0,n:0,r:0,q:0,k:0,p:0},e=[],n=0,s=0;for(let r=ie.a8;r<=ie.h1;r++){if(s=(s+1)%2,r&136){r+=7;continue}let o=this._board[r];o&&(t[o.type]=o.type in t?t[o.type]+1:1,o.type===Uc&&e.push(s),n++)}if(n===2)return!0;if(n===3&&(t[Uc]===1||t[Xu]===1))return!0;if(n===t[Uc]+2){let r=0,o=e.length;for(let a=0;a<o;a++)r+=e[a];if(r===0||r===o)return!0}return!1}isThreefoldRepetition(){return this._getPositionCount(this._hash)>=3}isDrawByFiftyMoves(){return this._halfMoves>=100}isDraw(){return this.isDrawByFiftyMoves()||this.isStalemate()||this.isInsufficientMaterial()||this.isThreefoldRepetition()}isGameOver(){return this.isCheckmate()||this.isDraw()}moves({verbose:t=!1,square:e=void 0,piece:n=void 0}={}){let s=this._moves({square:e,piece:n});return t?s.map(r=>new Xr(this,r)):s.map(r=>this._moveToSan(r,s))}_moves({legal:t=!0,piece:e=void 0,square:n=void 0}={}){let s=n?n.toLowerCase():void 0,r=e?.toLowerCase(),o=[],a=this._turn,l=ua(a),c=ie.a8,u=ie.h1,f=!1;if(s)if(s in ie)c=u=ie[s],f=!0;else return[];for(let d=c;d<=u;d++){if(d&136){d+=7;continue}if(!this._board[d]||this._board[d].color===l)continue;let{type:_}=this._board[d],y;if(_===tn){if(r&&r!==_)continue;y=d+Gu[a][0],this._board[y]||(ws(o,a,d,y,tn),y=d+Gu[a][1],b1[a]===tr(d)&&!this._board[y]&&ws(o,a,d,y,tn,void 0,ae.BIG_PAWN));for(let m=2;m<4;m++)y=d+Gu[a][m],!(y&136)&&(this._board[y]?.color===l?ws(o,a,d,y,tn,this._board[y].type,ae.CAPTURE):y===this._epSquare&&ws(o,a,d,y,tn,tn,ae.EP_CAPTURE))}else{if(r&&r!==_)continue;for(let m=0,g=Gp[_].length;m<g;m++){let x=Gp[_][m];for(y=d;y+=x,!(y&136);){if(!this._board[y])ws(o,a,d,y,_);else{if(this._board[y].color===a)break;ws(o,a,d,y,_,this._board[y].type,ae.CAPTURE);break}if(_===Xu||_===ln)break}}}}if((r===void 0||r===ln)&&(!f||u===this._kings[a])){if(this._castling[a]&ae.KSIDE_CASTLE){let d=this._kings[a],_=d+2;!this._board[d+1]&&!this._board[_]&&!this._attacked(l,this._kings[a])&&!this._attacked(l,d+1)&&!this._attacked(l,_)&&ws(o,a,this._kings[a],_,ln,void 0,ae.KSIDE_CASTLE)}if(this._castling[a]&ae.QSIDE_CASTLE){let d=this._kings[a],_=d-2;!this._board[d-1]&&!this._board[d-2]&&!this._board[d-3]&&!this._attacked(l,this._kings[a])&&!this._attacked(l,d-1)&&!this._attacked(l,_)&&ws(o,a,this._kings[a],_,ln,void 0,ae.QSIDE_CASTLE)}}if(!t||this._kings[a]===-1)return o;let h=[];for(let d=0,_=o.length;d<_;d++)this._makeMove(o[d]),this._isKingAttacked(a)||h.push(o[d]),this._undoMove();return h}move(t,{strict:e=!1}={}){let n=null;if(typeof t=="string")n=this._moveFromSan(t,e);else if(t===null)n=this._moveFromSan(Vu,e);else if(typeof t=="object"){let r=this._moves();for(let o=0,a=r.length;o<a;o++)if(t.from===gn(r[o].from)&&t.to===gn(r[o].to)&&(!("promotion"in r[o])||t.promotion===r[o].promotion)){n=r[o];break}}if(!n)throw typeof t=="string"?new Error(`Invalid move: ${t}`):new Error(`Invalid move: ${JSON.stringify(t)}`);if(this.isCheck()&&n.flags&ae.NULL_MOVE)throw new Error("Null move not allowed when in check");let s=new Xr(this,n);return this._makeMove(n),this._incPositionCount(),s}_push(t){this._history.push({move:t,kings:{b:this._kings.b,w:this._kings.w},turn:this._turn,castling:{b:this._castling.b,w:this._castling.w},epSquare:this._epSquare,halfMoves:this._halfMoves,moveNumber:this._moveNumber})}_movePiece(t,e){this._hash^=this._pieceKey(t),this._board[e]=this._board[t],delete this._board[t],this._hash^=this._pieceKey(e)}_makeMove(t){let e=this._turn,n=ua(e);if(this._push(t),t.flags&ae.NULL_MOVE){e===ti&&this._moveNumber++,this._halfMoves++,this._turn=n,this._epSquare=Sn;return}if(this._hash^=this._epKey(),this._hash^=this._castlingKey(),t.captured&&(this._hash^=this._pieceKey(t.to)),this._movePiece(t.from,t.to),t.flags&ae.EP_CAPTURE&&(this._turn===ti?this._clear(t.to-16):this._clear(t.to+16)),t.promotion&&(this._clear(t.to),this._set(t.to,{type:t.promotion,color:e})),this._board[t.to].type===ln){if(this._kings[e]=t.to,t.flags&ae.KSIDE_CASTLE){let s=t.to-1,r=t.to+1;this._movePiece(r,s)}else if(t.flags&ae.QSIDE_CASTLE){let s=t.to+1,r=t.to-2;this._movePiece(r,s)}this._castling[e]=0}if(this._castling[e]){for(let s=0,r=bs[e].length;s<r;s++)if(t.from===bs[e][s].square&&this._castling[e]&bs[e][s].flag){this._castling[e]^=bs[e][s].flag;break}}if(this._castling[n]){for(let s=0,r=bs[n].length;s<r;s++)if(t.to===bs[n][s].square&&this._castling[n]&bs[n][s].flag){this._castling[n]^=bs[n][s].flag;break}}if(this._hash^=this._castlingKey(),t.flags&ae.BIG_PAWN){let s;e===ti?s=t.to-16:s=t.to+16,!(t.to-1&136)&&this._board[t.to-1]?.type===tn&&this._board[t.to-1]?.color===n||!(t.to+1&136)&&this._board[t.to+1]?.type===tn&&this._board[t.to+1]?.color===n?(this._epSquare=s,this._hash^=this._epKey()):this._epSquare=Sn}else this._epSquare=Sn;t.piece===tn?this._halfMoves=0:t.flags&(ae.CAPTURE|ae.EP_CAPTURE)?this._halfMoves=0:this._halfMoves++,e===ti&&this._moveNumber++,this._turn=n,this._hash^=zu}undo(){let t=this._hash,e=this._undoMove();if(e){let n=new Xr(this,e);return this._decPositionCount(t),n}return null}_undoMove(){let t=this._history.pop();if(t===void 0)return null;this._hash^=this._epKey(),this._hash^=this._castlingKey();let e=t.move;this._kings=t.kings,this._turn=t.turn,this._castling=t.castling,this._epSquare=t.epSquare,this._halfMoves=t.halfMoves,this._moveNumber=t.moveNumber,this._hash^=this._epKey(),this._hash^=this._castlingKey(),this._hash^=zu;let n=this._turn,s=ua(n);if(e.flags&ae.NULL_MOVE)return e;if(this._movePiece(e.to,e.from),e.piece&&(this._clear(e.from),this._set(e.from,{type:e.piece,color:n})),e.captured)if(e.flags&ae.EP_CAPTURE){let r;n===ti?r=e.to-16:r=e.to+16,this._set(r,{type:tn,color:s})}else this._set(e.to,{type:e.captured,color:s});if(e.flags&(ae.KSIDE_CASTLE|ae.QSIDE_CASTLE)){let r,o;e.flags&ae.KSIDE_CASTLE?(r=e.to+1,o=e.to-1):(r=e.to-2,o=e.to+1),this._movePiece(o,r)}return e}pgn({newline:t=`
`,maxWidth:e=0}={}){let n=[],s=!1;for(let h in this._header)this._header[h]&&n.push(`[${h} "${this._header[h]}"]`+t),s=!0;s&&this._history.length&&n.push(t);let r=h=>{let d=this._comments[this.fen()];if(typeof d<"u"){let _=h.length>0?" ":"";h=`${h}${_}{${d}}`}return h},o=[];for(;this._history.length>0;)o.push(this._undoMove());let a=[],l="";for(o.length===0&&a.push(r(""));o.length>0;){l=r(l);let h=o.pop();if(!h)break;if(!this._history.length&&h.color==="b"){let d=`${this._moveNumber}. ...`;l=l?`${l} ${d}`:d}else h.color==="w"&&(l.length&&a.push(l),l=this._moveNumber+".");l=l+" "+this._moveToSan(h,this._moves({legal:!0})),this._makeMove(h)}if(l.length&&a.push(r(l)),a.push(this._header.Result||"*"),e===0)return n.join("")+a.join(" ");let c=function(){return n.length>0&&n[n.length-1]===" "?(n.pop(),!0):!1},u=function(h,d){for(let _ of d.split(" "))if(_){if(h+_.length>e){for(;c();)h--;n.push(t),h=0}n.push(_),h+=_.length,n.push(" "),h++}return c()&&h--,h},f=0;for(let h=0;h<a.length;h++){if(f+a[h].length>e&&a[h].includes("{")){f=u(f,a[h]);continue}f+a[h].length>e&&h!==0?(n[n.length-1]===" "&&n.pop(),n.push(t),f=0):h!==0&&(n.push(" "),f++),n.push(a[h]),f+=a[h].length}return n.join("")}header(...t){for(let e=0;e<t.length;e+=2)typeof t[e]=="string"&&typeof t[e+1]=="string"&&(this._header[t[e]]=t[e+1]);return this._header}setHeader(t,e){return this._header[t]=e??qu[t]??null,this.getHeaders()}removeHeader(t){return t in this._header?(this._header[t]=qu[t]||null,!0):!1}getHeaders(){let t={};for(let[e,n]of Object.entries(this._header))n!==null&&(t[e]=n);return t}loadPgn(t,{strict:e=!1,newlineChar:n=`\r?
`}={}){n!==`\r?
`&&(t=t.replace(new RegExp(n,"g"),`
`));let s=l1(t);this.reset();let r=s.headers,o="";for(let c in r)c.toLowerCase()==="fen"&&(o=r[c]),this.header(c,r[c]);if(!e)o&&this.load(o,{preserveHeaders:!0});else if(r.SetUp==="1"){if(!("FEN"in r))throw new Error("Invalid PGN: FEN tag must be supplied with SetUp tag");this.load(r.FEN,{preserveHeaders:!0})}let a=s.root;for(;a;){if(a.move){let c=this._moveFromSan(a.move,e);if(c==null)throw new Error(`Invalid move in PGN: ${a.move}`);this._makeMove(c),this._incPositionCount()}a.comment!==void 0&&(this._comments[this.fen()]=a.comment),a=a.variations[0]}let l=s.result;l&&Object.keys(this._header).length&&this._header.Result!==l&&this.setHeader("Result",l)}_moveToSan(t,e){let n="";if(t.flags&ae.KSIDE_CASTLE)n="O-O";else if(t.flags&ae.QSIDE_CASTLE)n="O-O-O";else{if(t.flags&ae.NULL_MOVE)return Vu;if(t.piece!==tn){let s=E1(t,e);n+=t.piece.toUpperCase()+s}t.flags&(ae.CAPTURE|ae.EP_CAPTURE)&&(t.piece===tn&&(n+=gn(t.from)[0]),n+="x"),n+=gn(t.to),t.promotion&&(n+="="+t.promotion.toUpperCase())}return this._makeMove(t),this.isCheck()&&(this.isCheckmate()?n+="#":n+="+"),this._undoMove(),n}_moveFromSan(t,e=!1){let n=Wu(t);if(e||(n==="0-0"?n="O-O":n==="0-0-0"&&(n="O-O-O")),n==Vu)return{color:this._turn,from:0,to:0,piece:"k",flags:ae.NULL_MOVE};let s=Wp(n),r=this._moves({legal:!0,piece:s});for(let h=0,d=r.length;h<d;h++)if(n===Wu(this._moveToSan(r[h],r)))return r[h];if(e)return null;let o,a,l,c,u,f=!1;if(a=n.match(/([pnbrqkPNBRQK])?([a-h][1-8])x?-?([a-h][1-8])([qrbnQRBN])?/),a?(o=a[1],l=a[2],c=a[3],u=a[4],l.length==1&&(f=!0)):(a=n.match(/([pnbrqkPNBRQK])?([a-h]?[1-8]?)x?-?([a-h][1-8])([qrbnQRBN])?/),a&&(o=a[1],l=a[2],c=a[3],u=a[4],l.length==1&&(f=!0))),s=Wp(n),r=this._moves({legal:!0,piece:o||s}),!c)return null;for(let h=0,d=r.length;h<d;h++)if(l){if((!o||o.toLowerCase()==r[h].piece)&&ie[l]==r[h].from&&ie[c]==r[h].to&&(!u||u.toLowerCase()==r[h].promotion))return r[h];if(f){let _=gn(r[h].from);if((!o||o.toLowerCase()==r[h].piece)&&ie[c]==r[h].to&&(l==_[0]||l==_[1])&&(!u||u.toLowerCase()==r[h].promotion))return r[h]}}else if(n===Wu(this._moveToSan(r[h],r)).replace("x",""))return r[h];return null}ascii(){let t=`   +------------------------+
`;for(let e=ie.a8;e<=ie.h1;e++){if(da(e)===0&&(t+=" "+"87654321"[tr(e)]+" |"),this._board[e]){let n=this._board[e].type,r=this._board[e].color===In?n.toUpperCase():n.toLowerCase();t+=" "+r+" "}else t+=" . ";e+1&136&&(t+=`|
`,e+=8)}return t+=`   +------------------------+
`,t+="     a  b  c  d  e  f  g  h",t}perft(t){let e=this._moves({legal:!1}),n=0,s=this._turn;for(let r=0,o=e.length;r<o;r++)this._makeMove(e[r]),this._isKingAttacked(s)||(t-1>0?n+=this.perft(t-1):n++),this._undoMove();return n}setTurn(t){return this._turn==t?!1:(this.move("--"),!0)}turn(){return this._turn}board(){let t=[],e=[];for(let n=ie.a8;n<=ie.h1;n++)this._board[n]==null?e.push(null):e.push({square:gn(n),type:this._board[n].type,color:this._board[n].color}),n+1&136&&(t.push(e),e=[],n+=8);return t}squareColor(t){if(t in ie){let e=ie[t];return(tr(e)+da(e))%2===0?"light":"dark"}return null}history({verbose:t=!1}={}){let e=[],n=[];for(;this._history.length>0;)e.push(this._undoMove());for(;;){let s=e.pop();if(!s)break;t?n.push(new Xr(this,s)):n.push(this._moveToSan(s,this._moves())),this._makeMove(s)}return n}_getPositionCount(t){return this._positionCount.get(t)??0}_incPositionCount(){this._positionCount.set(this._hash,(this._positionCount.get(this._hash)??0)+1)}_decPositionCount(t){let e=this._positionCount.get(t)??0;e===1?this._positionCount.delete(t):this._positionCount.set(t,e-1)}_pruneComments(){let t=[],e={},n=s=>{s in this._comments&&(e[s]=this._comments[s])};for(;this._history.length>0;)t.push(this._undoMove());for(n(this.fen());;){let s=t.pop();if(!s)break;this._makeMove(s),n(this.fen())}this._comments=e}getComment(){return this._comments[this.fen()]}setComment(t){this._comments[this.fen()]=t.replace("{","[").replace("}","]")}deleteComment(){return this.removeComment()}removeComment(){let t=this._comments[this.fen()];return delete this._comments[this.fen()],t}getComments(){return this._pruneComments(),Object.keys(this._comments).map(t=>({fen:t,comment:this._comments[t]}))}deleteComments(){return this.removeComments()}removeComments(){return this._pruneComments(),Object.keys(this._comments).map(t=>{let e=this._comments[t];return delete this._comments[t],{fen:t,comment:e}})}setCastlingRights(t,e){for(let s of[ln,Es])e[s]!==void 0&&(e[s]?this._castling[t]|=Dc[s]:this._castling[t]&=~Dc[s]);this._updateCastlingRights();let n=this.getCastlingRights(t);return(e[ln]===void 0||e[ln]===n[ln])&&(e[Es]===void 0||e[Es]===n[Es])}getCastlingRights(t){return{[ln]:(this._castling[t]&Dc[ln])!==0,[Es]:(this._castling[t]&Dc[Es])!==0}}moveNumber(){return this._moveNumber}};var $p={1:["a1","b1"],2:["a1","b1","a2","b2"]},kc=(i={})=>({n:1,mode:1,rule:"free",clock:0,hw:!0,h:null,seats:{a1:null,b1:null,a2:null,b2:null},on:!1,sv:0,u:0,m:[],ms:[],e:null,d:{w:-1,b:-1},ub:{w:-1,b:-1},re:{a:0,b:0},sc:[0,0,0],...i}),Bc=i=>"abcdefgh"[i&15]+(8-(i>>4)),Yu=class{constructor(t){this.c=new Fc,this.std=t,this.taken=[],this.dead=null,this.log=[]}get turn(){return this.c.turn()}get(t){return this.c.get(t)}board(){return this.c.board()}raw(t,e=!1){return this.dead?[]:this.c._moves({legal:e,...t?{square:t}:{}})}moves(t){return this.raw(t,this.std).map(e=>({from:Bc(e.from),to:Bc(e.to),captured:e.captured,promotion:e.promotion}))}push(t){let e=this.raw(t.slice(0,2),this.std).find(n=>Bc(n.from)===t.slice(0,2)&&Bc(n.to)===t.slice(2,4)&&(n.promotion??"")===(t[4]??""));return e?(this.c._makeMove(e),this.c._incPositionCount(),e.captured&&(this.taken.push({by:e.color,t:e.captured}),e.captured==="k"&&(this.dead=e.color)),this.log.push({c:e.color,t:e.piece,x:e.captured,p:e.promotion,castle:e.piece==="k"&&Math.abs((e.from&15)-(e.to&15))===2,check:!this.dead&&this.c.isCheck()}),!0):!1}inCheck(){return!this.dead&&this.c.isCheck()}canTakeKing(){return this.raw().some(t=>t.captured==="k")}};function Li(i,t){let e=new Yu(t==="std");for(let n of i)if(!e.push(n))return null;return e}var hi=i=>i.u*1e4+i.m.length,pa=i=>[i.n,i.sv,i.u,i.m.length,i.e?1:0,i.d.w,i.d.b,i.ub.w,i.ub.b,i.re.a,i.re.b].join("."),T1=i=>i===null||typeof i?.id=="string"&&i.id.length<24&&typeof i.nm=="string"&&i.nm.length<24,er=i=>Number.isInteger(i);function zc(i){return!!i&&er(i.n)&&i.n>0&&er(i.u)&&i.u>=0&&(i.mode===1||i.mode===2)&&(i.rule==="free"||i.rule==="std")&&er(i.clock)&&i.clock>=0&&i.clock<=180&&er(i.sv)&&i.seats&&["a1","a2","b1","b2"].every(t=>T1(i.seats[t]))&&Array.isArray(i.m)&&i.m.length<1600&&i.m.every(t=>/^[a-h][1-8][a-h][1-8][qrbn]?$/.test(t))&&Array.isArray(i.ms)&&i.ms.length===i.m.length&&i.ms.every(t=>er(t)&&t>=0)&&[i.d,i.ub].every(t=>t&&er(t.w)&&er(t.b))&&i.re&&Array.isArray(i.sc)&&i.sc.length===3}var $u=(i,t)=>JSON.stringify(t)<JSON.stringify(i)?t:i,qp=(i,t)=>({w:Math.max(i.w,t.w),b:Math.max(i.b,t.b)});function Yp(i,t){if(!zc(t))return i;let e=l=>({seats:l.seats,sv:l.sv,on:l.on,mode:l.mode,rule:l.rule,clock:l.clock,h:l.h}),n=t.sv>i.sv?e(t):t.sv<i.sv?e(i):$u(e(i),e(t)),s=t.n-i.n||t.u-i.u;if(s<0)return{...i,...n};if(s>0)return Li(t.m,t.rule)?{...t,...n}:{...i,...n};let r=i.m.join(),o=t.m.join(),a=i;return r!==o?(t.m.length>i.m.length||t.m.length===i.m.length&&o<r)&&Li(t.m,t.rule)&&(a=t):i.ms.join()!==t.ms.join()&&(a=$u(i.ms,t.ms)===t.ms?t:i),{...i,...n,m:a.m,ms:a.ms,e:i.e&&t.e?$u(i.e,t.e):i.e??t.e,d:qp(i.d,t.d),ub:qp(i.ub,t.ub),re:{a:i.re.a|t.re.a,b:i.re.b|t.re.b}}}var nr=(i,t)=>t==="a"===i.hw?"w":"b",Kp=(i,t)=>t==="w"===i.hw?"a":"b";function Ku(i){let t=i.m.length;return Kp(i,t%2?"b":"w")+(i.mode===2?(t>>1)%2+1:1)}var Hc=i=>i>=2;function Zu(i,t,e=0){if(!i.clock)return null;let n=i.clock*6e4;return i.ms.forEach((s,r)=>{(r%2?"b":"w")===t&&(n-=s)}),(i.m.length%2?"b":"w")===t&&Hc(i.m.length)&&(n-=e),n}function ma(i,t){let e=i.m.length,n=(e-1)%2?"b":"w";return e<1?0:n===t?1:e>=2?2:0}function Zp(i,t){let e=ma(i,t);return e?{...i,u:i.u+1,m:i.m.slice(0,-e),ms:i.ms.slice(0,-e),e:null,d:{w:-1,b:-1},ub:{w:-1,b:-1},re:{a:0,b:0}}:i}function Gc(i,t){return t.dead?{win:t.dead,why:"king"}:i.e?.r==="resign"||i.e?.r==="time"?{win:i.e.by==="w"?"b":"w",why:i.e.r}:i.d.w===hi(i)&&i.d.b===hi(i)?{win:null,why:"agreed"}:!i.m.length||!t.std&&t.canTakeKing()?null:t.c.isCheckmate()?{win:t.turn==="w"?"b":"w",why:"mate"}:t.c.isStalemate()?{win:null,why:"stalemate"}:t.c.isInsufficientMaterial()?{win:null,why:"material"}:t.c.isThreefoldRepetition()?{win:null,why:"repeat"}:t.c.isDrawByFiftyMoves()?{win:null,why:"fifty"}:null}function Ju(i,t=Li(i.m,i.rule)){let e=Gc(i,t),n=[...i.sc];return e&&n[e.win?Kp(i,e.win)==="a"?0:1:2]++,n}var Jp=i=>kc({n:i.n+1,mode:i.mode,rule:i.rule,clock:i.clock,h:i.h,hw:!i.hw,seats:i.seats,sv:i.sv,on:i.on,sc:Ju(i)});var $r=function(i,t){let s=i,r=ga[t],o=null,a=0,l=null,c=[],u={},f=function(p,v){a=s*4+17,o=(function(T){let w=new Array(T);for(let C=0;C<T;C+=1){w[C]=new Array(T);for(let F=0;F<T;F+=1)w[C][F]=null}return w})(a),h(0,0),h(a-7,0),h(0,a-7),y(),_(),g(p,v),s>=7&&m(p),l==null&&(l=S(s,r,c)),x(l,v)},h=function(p,v){for(let T=-1;T<=7;T+=1)if(!(p+T<=-1||a<=p+T))for(let w=-1;w<=7;w+=1)v+w<=-1||a<=v+w||(0<=T&&T<=6&&(w==0||w==6)||0<=w&&w<=6&&(T==0||T==6)||2<=T&&T<=4&&2<=w&&w<=4?o[p+T][v+w]=!0:o[p+T][v+w]=!1)},d=function(){let p=0,v=0;for(let T=0;T<8;T+=1){f(!0,T);let w=As.getLostPoint(u);(T==0||p>w)&&(p=w,v=T)}return v},_=function(){for(let p=8;p<a-8;p+=1)o[p][6]==null&&(o[p][6]=p%2==0);for(let p=8;p<a-8;p+=1)o[6][p]==null&&(o[6][p]=p%2==0)},y=function(){let p=As.getPatternPosition(s);for(let v=0;v<p.length;v+=1)for(let T=0;T<p.length;T+=1){let w=p[v],C=p[T];if(o[w][C]==null)for(let F=-2;F<=2;F+=1)for(let X=-2;X<=2;X+=1)F==-2||F==2||X==-2||X==2||F==0&&X==0?o[w+F][C+X]=!0:o[w+F][C+X]=!1}},m=function(p){let v=As.getBCHTypeNumber(s);for(let T=0;T<18;T+=1){let w=!p&&(v>>T&1)==1;o[Math.floor(T/3)][T%3+a-8-3]=w}for(let T=0;T<18;T+=1){let w=!p&&(v>>T&1)==1;o[T%3+a-8-3][Math.floor(T/3)]=w}},g=function(p,v){let T=r<<3|v,w=As.getBCHTypeInfo(T);for(let C=0;C<15;C+=1){let F=!p&&(w>>C&1)==1;C<6?o[C][8]=F:C<8?o[C+1][8]=F:o[a-15+C][8]=F}for(let C=0;C<15;C+=1){let F=!p&&(w>>C&1)==1;C<8?o[8][a-C-1]=F:C<9?o[8][15-C-1+1]=F:o[8][15-C-1]=F}o[a-8][8]=!p},x=function(p,v){let T=-1,w=a-1,C=7,F=0,X=As.getMaskFunction(v);for(let I=a-1;I>0;I-=2)for(I==6&&(I-=1);;){for(let B=0;B<2;B+=1)if(o[w][I-B]==null){let z=!1;F<p.length&&(z=(p[F]>>>C&1)==1),X(w,I-B)&&(z=!z),o[w][I-B]=z,C-=1,C==-1&&(F+=1,C=7)}if(w+=T,w<0||a<=w){w-=T,T=-T;break}}},E=function(p,v){let T=0,w=0,C=0,F=new Array(v.length),X=new Array(v.length);for(let N=0;N<v.length;N+=1){let J=v[N].dataCount,K=v[N].totalCount-J;w=Math.max(w,J),C=Math.max(C,K),F[N]=new Array(J);for(let Ot=0;Ot<F[N].length;Ot+=1)F[N][Ot]=255&p.getBuffer()[Ot+T];T+=J;let nt=As.getErrorCorrectPolynomial(K),Lt=_a(F[N],nt.getLength()-1).mod(nt);X[N]=new Array(nt.getLength()-1);for(let Ot=0;Ot<X[N].length;Ot+=1){let it=Ot+Lt.getLength()-X[N].length;X[N][Ot]=it>=0?Lt.getAt(it):0}}let I=0;for(let N=0;N<v.length;N+=1)I+=v[N].totalCount;let B=new Array(I),z=0;for(let N=0;N<w;N+=1)for(let J=0;J<v.length;J+=1)N<F[J].length&&(B[z]=F[J][N],z+=1);for(let N=0;N<C;N+=1)for(let J=0;J<v.length;J+=1)N<X[J].length&&(B[z]=X[J][N],z+=1);return B},S=function(p,v,T){let w=Qp.getRSBlocks(p,v),C=jp();for(let X=0;X<T.length;X+=1){let I=T[X];C.put(I.getMode(),4),C.put(I.getLength(),As.getLengthInBits(I.getMode(),p)),I.write(C)}let F=0;for(let X=0;X<w.length;X+=1)F+=w[X].dataCount;if(C.getLengthInBits()>F*8)throw"code length overflow. ("+C.getLengthInBits()+">"+F*8+")";for(C.getLengthInBits()+4<=F*8&&C.put(0,4);C.getLengthInBits()%8!=0;)C.putBit(!1);for(;!(C.getLengthInBits()>=F*8||(C.put(236,8),C.getLengthInBits()>=F*8));)C.put(17,8);return E(C,w)};u.addData=function(p,v){v=v||"Byte";let T=null;switch(v){case"Numeric":T=A1(p);break;case"Alphanumeric":T=R1(p);break;case"Byte":T=C1(p);break;case"Kanji":T=P1(p);break;default:throw"mode:"+v}c.push(T),l=null},u.isDark=function(p,v){if(p<0||a<=p||v<0||a<=v)throw p+","+v;return o[p][v]},u.getModuleCount=function(){return a},u.make=function(){if(s<1){let p=1;for(;p<40;p++){let v=Qp.getRSBlocks(p,r),T=jp();for(let C=0;C<c.length;C++){let F=c[C];T.put(F.getMode(),4),T.put(F.getLength(),As.getLengthInBits(F.getMode(),p)),F.write(T)}let w=0;for(let C=0;C<v.length;C++)w+=v[C].dataCount;if(T.getLengthInBits()<=w*8)break}s=p}f(!1,d())},u.createTableTag=function(p,v){p=p||2,v=typeof v>"u"?p*4:v;let T="";T+='<table style="',T+=" border-width: 0px; border-style: none;",T+=" border-collapse: collapse;",T+=" padding: 0px; margin: "+v+"px;",T+='">',T+="<tbody>";for(let w=0;w<u.getModuleCount();w+=1){T+="<tr>";for(let C=0;C<u.getModuleCount();C+=1)T+='<td style="',T+=" border-width: 0px; border-style: none;",T+=" border-collapse: collapse;",T+=" padding: 0px; margin: 0px;",T+=" width: "+p+"px;",T+=" height: "+p+"px;",T+=" background-color: ",T+=u.isDark(w,C)?"#000000":"#ffffff",T+=";",T+='"/>';T+="</tr>"}return T+="</tbody>",T+="</table>",T},u.createSvgTag=function(p,v,T,w){let C={};typeof arguments[0]=="object"&&(C=arguments[0],p=C.cellSize,v=C.margin,T=C.alt,w=C.title),p=p||2,v=typeof v>"u"?p*4:v,T=typeof T=="string"?{text:T}:T||{},T.text=T.text||null,T.id=T.text?T.id||"qrcode-description":null,w=typeof w=="string"?{text:w}:w||{},w.text=w.text||null,w.id=w.text?w.id||"qrcode-title":null;let F=u.getModuleCount()*p+v*2,X,I,B,z,N="",J;for(J="l"+p+",0 0,"+p+" -"+p+",0 0,-"+p+"z ",N+='<svg version="1.1" xmlns="http://www.w3.org/2000/svg"',N+=C.scalable?"":' width="'+F+'px" height="'+F+'px"',N+=' viewBox="0 0 '+F+" "+F+'" ',N+=' preserveAspectRatio="xMinYMin meet"',N+=w.text||T.text?' role="img" aria-labelledby="'+P([w.id,T.id].join(" ").trim())+'"':"",N+=">",N+=w.text?'<title id="'+P(w.id)+'">'+P(w.text)+"</title>":"",N+=T.text?'<description id="'+P(T.id)+'">'+P(T.text)+"</description>":"",N+='<rect width="100%" height="100%" fill="white" cx="0" cy="0"/>',N+='<path d="',B=0;B<u.getModuleCount();B+=1)for(z=B*p+v,X=0;X<u.getModuleCount();X+=1)u.isDark(B,X)&&(I=X*p+v,N+="M"+I+","+z+J);return N+='" stroke="transparent" fill="black"/>',N+="</svg>",N},u.createDataURL=function(p,v){p=p||2,v=typeof v>"u"?p*4:v;let T=u.getModuleCount()*p+v*2,w=v,C=T-v;return N1(T,T,function(F,X){if(w<=F&&F<C&&w<=X&&X<C){let I=Math.floor((F-w)/p),B=Math.floor((X-w)/p);return u.isDark(B,I)?0:1}else return 1})},u.createImgTag=function(p,v,T){p=p||2,v=typeof v>"u"?p*4:v;let w=u.getModuleCount()*p+v*2,C="";return C+="<img",C+=' src="',C+=u.createDataURL(p,v),C+='"',C+=' width="',C+=w,C+='"',C+=' height="',C+=w,C+='"',T&&(C+=' alt="',C+=P(T),C+='"'),C+="/>",C};let P=function(p){let v="";for(let T=0;T<p.length;T+=1){let w=p.charAt(T);switch(w){case"<":v+="&lt;";break;case">":v+="&gt;";break;case"&":v+="&amp;";break;case'"':v+="&quot;";break;default:v+=w;break}}return v},R=function(p){p=typeof p>"u"?2:p;let T=u.getModuleCount()*1+p*2,w=p,C=T-p,F,X,I,B,z,N={"\u2588\u2588":"\u2588","\u2588 ":"\u2580"," \u2588":"\u2584","  ":" "},J={"\u2588\u2588":"\u2580","\u2588 ":"\u2580"," \u2588":" ","  ":" "},K="";for(F=0;F<T;F+=2){for(I=Math.floor((F-w)/1),B=Math.floor((F+1-w)/1),X=0;X<T;X+=1)z="\u2588",w<=X&&X<C&&w<=F&&F<C&&u.isDark(I,Math.floor((X-w)/1))&&(z=" "),w<=X&&X<C&&w<=F+1&&F+1<C&&u.isDark(B,Math.floor((X-w)/1))?z+=" ":z+="\u2588",K+=p<1&&F+1>=C?J[z]:N[z];K+=`
`}return T%2&&p>0?K.substring(0,K.length-T-1)+Array(T+1).join("\u2580"):K.substring(0,K.length-1)};return u.createASCII=function(p,v){if(p=p||1,p<2)return R(v);p-=1,v=typeof v>"u"?p*2:v;let T=u.getModuleCount()*p+v*2,w=v,C=T-v,F,X,I,B,z=Array(p+1).join("\u2588\u2588"),N=Array(p+1).join("  "),J="",K="";for(F=0;F<T;F+=1){for(I=Math.floor((F-w)/p),K="",X=0;X<T;X+=1)B=1,w<=X&&X<C&&w<=F&&F<C&&u.isDark(I,Math.floor((X-w)/p))&&(B=0),K+=B?z:N;for(I=0;I<p;I+=1)J+=K+`
`}return J.substring(0,J.length-1)},u.renderTo2dContext=function(p,v){v=v||2;let T=u.getModuleCount();for(let w=0;w<T;w++)for(let C=0;C<T;C++)p.fillStyle=u.isDark(w,C)?"black":"white",p.fillRect(C*v,w*v,v,v)},u};$r.stringToBytes=function(i){let t=[];for(let e=0;e<i.length;e+=1){let n=i.charCodeAt(e);t.push(n&255)}return t};$r.createStringToBytes=function(i,t){let e=(function(){let s=L1(i),r=function(){let l=s.read();if(l==-1)throw"eof";return l},o=0,a={};for(;;){let l=s.read();if(l==-1)break;let c=r(),u=r(),f=r(),h=String.fromCharCode(l<<8|c),d=u<<8|f;a[h]=d,o+=1}if(o!=t)throw o+" != "+t;return a})(),n=63;return function(s){let r=[];for(let o=0;o<s.length;o+=1){let a=s.charCodeAt(o);if(a<128)r.push(a);else{let l=e[s.charAt(o)];typeof l=="number"?(l&255)==l?r.push(l):(r.push(l>>>8),r.push(l&255)):r.push(n)}}return r}};var Ln={MODE_NUMBER:1,MODE_ALPHA_NUM:2,MODE_8BIT_BYTE:4,MODE_KANJI:8},ga={L:1,M:0,Q:3,H:2},Ts={PATTERN000:0,PATTERN001:1,PATTERN010:2,PATTERN011:3,PATTERN100:4,PATTERN101:5,PATTERN110:6,PATTERN111:7},As=(function(){let i=[[],[6,18],[6,22],[6,26],[6,30],[6,34],[6,22,38],[6,24,42],[6,26,46],[6,28,50],[6,30,54],[6,32,58],[6,34,62],[6,26,46,66],[6,26,48,70],[6,26,50,74],[6,30,54,78],[6,30,56,82],[6,30,58,86],[6,34,62,90],[6,28,50,72,94],[6,26,50,74,98],[6,30,54,78,102],[6,28,54,80,106],[6,32,58,84,110],[6,30,58,86,114],[6,34,62,90,118],[6,26,50,74,98,122],[6,30,54,78,102,126],[6,26,52,78,104,130],[6,30,56,82,108,134],[6,34,60,86,112,138],[6,30,58,86,114,142],[6,34,62,90,118,146],[6,30,54,78,102,126,150],[6,24,50,76,102,128,154],[6,28,54,80,106,132,158],[6,32,58,84,110,136,162],[6,26,54,82,110,138,166],[6,30,58,86,114,142,170]],t=1335,e=7973,n=21522,s={},r=function(o){let a=0;for(;o!=0;)a+=1,o>>>=1;return a};return s.getBCHTypeInfo=function(o){let a=o<<10;for(;r(a)-r(t)>=0;)a^=t<<r(a)-r(t);return(o<<10|a)^n},s.getBCHTypeNumber=function(o){let a=o<<12;for(;r(a)-r(e)>=0;)a^=e<<r(a)-r(e);return o<<12|a},s.getPatternPosition=function(o){return i[o-1]},s.getMaskFunction=function(o){switch(o){case Ts.PATTERN000:return function(a,l){return(a+l)%2==0};case Ts.PATTERN001:return function(a,l){return a%2==0};case Ts.PATTERN010:return function(a,l){return l%3==0};case Ts.PATTERN011:return function(a,l){return(a+l)%3==0};case Ts.PATTERN100:return function(a,l){return(Math.floor(a/2)+Math.floor(l/3))%2==0};case Ts.PATTERN101:return function(a,l){return a*l%2+a*l%3==0};case Ts.PATTERN110:return function(a,l){return(a*l%2+a*l%3)%2==0};case Ts.PATTERN111:return function(a,l){return(a*l%3+(a+l)%2)%2==0};default:throw"bad maskPattern:"+o}},s.getErrorCorrectPolynomial=function(o){let a=_a([1],0);for(let l=0;l<o;l+=1)a=a.multiply(_a([1,Rs.gexp(l)],0));return a},s.getLengthInBits=function(o,a){if(1<=a&&a<10)switch(o){case Ln.MODE_NUMBER:return 10;case Ln.MODE_ALPHA_NUM:return 9;case Ln.MODE_8BIT_BYTE:return 8;case Ln.MODE_KANJI:return 8;default:throw"mode:"+o}else if(a<27)switch(o){case Ln.MODE_NUMBER:return 12;case Ln.MODE_ALPHA_NUM:return 11;case Ln.MODE_8BIT_BYTE:return 16;case Ln.MODE_KANJI:return 10;default:throw"mode:"+o}else if(a<41)switch(o){case Ln.MODE_NUMBER:return 14;case Ln.MODE_ALPHA_NUM:return 13;case Ln.MODE_8BIT_BYTE:return 16;case Ln.MODE_KANJI:return 12;default:throw"mode:"+o}else throw"type:"+a},s.getLostPoint=function(o){let a=o.getModuleCount(),l=0;for(let f=0;f<a;f+=1)for(let h=0;h<a;h+=1){let d=0,_=o.isDark(f,h);for(let y=-1;y<=1;y+=1)if(!(f+y<0||a<=f+y))for(let m=-1;m<=1;m+=1)h+m<0||a<=h+m||y==0&&m==0||_==o.isDark(f+y,h+m)&&(d+=1);d>5&&(l+=3+d-5)}for(let f=0;f<a-1;f+=1)for(let h=0;h<a-1;h+=1){let d=0;o.isDark(f,h)&&(d+=1),o.isDark(f+1,h)&&(d+=1),o.isDark(f,h+1)&&(d+=1),o.isDark(f+1,h+1)&&(d+=1),(d==0||d==4)&&(l+=3)}for(let f=0;f<a;f+=1)for(let h=0;h<a-6;h+=1)o.isDark(f,h)&&!o.isDark(f,h+1)&&o.isDark(f,h+2)&&o.isDark(f,h+3)&&o.isDark(f,h+4)&&!o.isDark(f,h+5)&&o.isDark(f,h+6)&&(l+=40);for(let f=0;f<a;f+=1)for(let h=0;h<a-6;h+=1)o.isDark(h,f)&&!o.isDark(h+1,f)&&o.isDark(h+2,f)&&o.isDark(h+3,f)&&o.isDark(h+4,f)&&!o.isDark(h+5,f)&&o.isDark(h+6,f)&&(l+=40);let c=0;for(let f=0;f<a;f+=1)for(let h=0;h<a;h+=1)o.isDark(h,f)&&(c+=1);let u=Math.abs(100*c/a/a-50)/5;return l+=u*10,l},s})(),Rs=(function(){let i=new Array(256),t=new Array(256);for(let n=0;n<8;n+=1)i[n]=1<<n;for(let n=8;n<256;n+=1)i[n]=i[n-4]^i[n-5]^i[n-6]^i[n-8];for(let n=0;n<255;n+=1)t[i[n]]=n;let e={};return e.glog=function(n){if(n<1)throw"glog("+n+")";return t[n]},e.gexp=function(n){for(;n<0;)n+=255;for(;n>=256;)n-=255;return i[n]},e})(),_a=function(i,t){if(typeof i.length>"u")throw i.length+"/"+t;let e=(function(){let s=0;for(;s<i.length&&i[s]==0;)s+=1;let r=new Array(i.length-s+t);for(let o=0;o<i.length-s;o+=1)r[o]=i[o+s];return r})(),n={};return n.getAt=function(s){return e[s]},n.getLength=function(){return e.length},n.multiply=function(s){let r=new Array(n.getLength()+s.getLength()-1);for(let o=0;o<n.getLength();o+=1)for(let a=0;a<s.getLength();a+=1)r[o+a]^=Rs.gexp(Rs.glog(n.getAt(o))+Rs.glog(s.getAt(a)));return _a(r,0)},n.mod=function(s){if(n.getLength()-s.getLength()<0)return n;let r=Rs.glog(n.getAt(0))-Rs.glog(s.getAt(0)),o=new Array(n.getLength());for(let a=0;a<n.getLength();a+=1)o[a]=n.getAt(a);for(let a=0;a<s.getLength();a+=1)o[a]^=Rs.gexp(Rs.glog(s.getAt(a))+r);return _a(o,0).mod(s)},n},Qp=(function(){let i=[[1,26,19],[1,26,16],[1,26,13],[1,26,9],[1,44,34],[1,44,28],[1,44,22],[1,44,16],[1,70,55],[1,70,44],[2,35,17],[2,35,13],[1,100,80],[2,50,32],[2,50,24],[4,25,9],[1,134,108],[2,67,43],[2,33,15,2,34,16],[2,33,11,2,34,12],[2,86,68],[4,43,27],[4,43,19],[4,43,15],[2,98,78],[4,49,31],[2,32,14,4,33,15],[4,39,13,1,40,14],[2,121,97],[2,60,38,2,61,39],[4,40,18,2,41,19],[4,40,14,2,41,15],[2,146,116],[3,58,36,2,59,37],[4,36,16,4,37,17],[4,36,12,4,37,13],[2,86,68,2,87,69],[4,69,43,1,70,44],[6,43,19,2,44,20],[6,43,15,2,44,16],[4,101,81],[1,80,50,4,81,51],[4,50,22,4,51,23],[3,36,12,8,37,13],[2,116,92,2,117,93],[6,58,36,2,59,37],[4,46,20,6,47,21],[7,42,14,4,43,15],[4,133,107],[8,59,37,1,60,38],[8,44,20,4,45,21],[12,33,11,4,34,12],[3,145,115,1,146,116],[4,64,40,5,65,41],[11,36,16,5,37,17],[11,36,12,5,37,13],[5,109,87,1,110,88],[5,65,41,5,66,42],[5,54,24,7,55,25],[11,36,12,7,37,13],[5,122,98,1,123,99],[7,73,45,3,74,46],[15,43,19,2,44,20],[3,45,15,13,46,16],[1,135,107,5,136,108],[10,74,46,1,75,47],[1,50,22,15,51,23],[2,42,14,17,43,15],[5,150,120,1,151,121],[9,69,43,4,70,44],[17,50,22,1,51,23],[2,42,14,19,43,15],[3,141,113,4,142,114],[3,70,44,11,71,45],[17,47,21,4,48,22],[9,39,13,16,40,14],[3,135,107,5,136,108],[3,67,41,13,68,42],[15,54,24,5,55,25],[15,43,15,10,44,16],[4,144,116,4,145,117],[17,68,42],[17,50,22,6,51,23],[19,46,16,6,47,17],[2,139,111,7,140,112],[17,74,46],[7,54,24,16,55,25],[34,37,13],[4,151,121,5,152,122],[4,75,47,14,76,48],[11,54,24,14,55,25],[16,45,15,14,46,16],[6,147,117,4,148,118],[6,73,45,14,74,46],[11,54,24,16,55,25],[30,46,16,2,47,17],[8,132,106,4,133,107],[8,75,47,13,76,48],[7,54,24,22,55,25],[22,45,15,13,46,16],[10,142,114,2,143,115],[19,74,46,4,75,47],[28,50,22,6,51,23],[33,46,16,4,47,17],[8,152,122,4,153,123],[22,73,45,3,74,46],[8,53,23,26,54,24],[12,45,15,28,46,16],[3,147,117,10,148,118],[3,73,45,23,74,46],[4,54,24,31,55,25],[11,45,15,31,46,16],[7,146,116,7,147,117],[21,73,45,7,74,46],[1,53,23,37,54,24],[19,45,15,26,46,16],[5,145,115,10,146,116],[19,75,47,10,76,48],[15,54,24,25,55,25],[23,45,15,25,46,16],[13,145,115,3,146,116],[2,74,46,29,75,47],[42,54,24,1,55,25],[23,45,15,28,46,16],[17,145,115],[10,74,46,23,75,47],[10,54,24,35,55,25],[19,45,15,35,46,16],[17,145,115,1,146,116],[14,74,46,21,75,47],[29,54,24,19,55,25],[11,45,15,46,46,16],[13,145,115,6,146,116],[14,74,46,23,75,47],[44,54,24,7,55,25],[59,46,16,1,47,17],[12,151,121,7,152,122],[12,75,47,26,76,48],[39,54,24,14,55,25],[22,45,15,41,46,16],[6,151,121,14,152,122],[6,75,47,34,76,48],[46,54,24,10,55,25],[2,45,15,64,46,16],[17,152,122,4,153,123],[29,74,46,14,75,47],[49,54,24,10,55,25],[24,45,15,46,46,16],[4,152,122,18,153,123],[13,74,46,32,75,47],[48,54,24,14,55,25],[42,45,15,32,46,16],[20,147,117,4,148,118],[40,75,47,7,76,48],[43,54,24,22,55,25],[10,45,15,67,46,16],[19,148,118,6,149,119],[18,75,47,31,76,48],[34,54,24,34,55,25],[20,45,15,61,46,16]],t=function(s,r){let o={};return o.totalCount=s,o.dataCount=r,o},e={},n=function(s,r){switch(r){case ga.L:return i[(s-1)*4+0];case ga.M:return i[(s-1)*4+1];case ga.Q:return i[(s-1)*4+2];case ga.H:return i[(s-1)*4+3];default:return}};return e.getRSBlocks=function(s,r){let o=n(s,r);if(typeof o>"u")throw"bad rs block @ typeNumber:"+s+"/errorCorrectionLevel:"+r;let a=o.length/3,l=[];for(let c=0;c<a;c+=1){let u=o[c*3+0],f=o[c*3+1],h=o[c*3+2];for(let d=0;d<u;d+=1)l.push(t(f,h))}return l},e})(),jp=function(){let i=[],t=0,e={};return e.getBuffer=function(){return i},e.getAt=function(n){let s=Math.floor(n/8);return(i[s]>>>7-n%8&1)==1},e.put=function(n,s){for(let r=0;r<s;r+=1)e.putBit((n>>>s-r-1&1)==1)},e.getLengthInBits=function(){return t},e.putBit=function(n){let s=Math.floor(t/8);i.length<=s&&i.push(0),n&&(i[s]|=128>>>t%8),t+=1},e},A1=function(i){let t=Ln.MODE_NUMBER,e=i,n={};n.getMode=function(){return t},n.getLength=function(o){return e.length},n.write=function(o){let a=e,l=0;for(;l+2<a.length;)o.put(s(a.substring(l,l+3)),10),l+=3;l<a.length&&(a.length-l==1?o.put(s(a.substring(l,l+1)),4):a.length-l==2&&o.put(s(a.substring(l,l+2)),7))};let s=function(o){let a=0;for(let l=0;l<o.length;l+=1)a=a*10+r(o.charAt(l));return a},r=function(o){if("0"<=o&&o<="9")return o.charCodeAt(0)-48;throw"illegal char :"+o};return n},R1=function(i){let t=Ln.MODE_ALPHA_NUM,e=i,n={};n.getMode=function(){return t},n.getLength=function(r){return e.length},n.write=function(r){let o=e,a=0;for(;a+1<o.length;)r.put(s(o.charAt(a))*45+s(o.charAt(a+1)),11),a+=2;a<o.length&&r.put(s(o.charAt(a)),6)};let s=function(r){if("0"<=r&&r<="9")return r.charCodeAt(0)-48;if("A"<=r&&r<="Z")return r.charCodeAt(0)-65+10;switch(r){case" ":return 36;case"$":return 37;case"%":return 38;case"*":return 39;case"+":return 40;case"-":return 41;case".":return 42;case"/":return 43;case":":return 44;default:throw"illegal char :"+r}};return n},C1=function(i){let t=Ln.MODE_8BIT_BYTE,e=i,n=$r.stringToBytes(i),s={};return s.getMode=function(){return t},s.getLength=function(r){return n.length},s.write=function(r){for(let o=0;o<n.length;o+=1)r.put(n[o],8)},s},P1=function(i){let t=Ln.MODE_KANJI,e=i,n=$r.stringToBytes;(function(o,a){let l=n(o);if(l.length!=2||(l[0]<<8|l[1])!=a)throw"sjis not supported."})("\u53CB",38726);let s=n(i),r={};return r.getMode=function(){return t},r.getLength=function(o){return~~(s.length/2)},r.write=function(o){let a=s,l=0;for(;l+1<a.length;){let c=(255&a[l])<<8|255&a[l+1];if(33088<=c&&c<=40956)c-=33088;else if(57408<=c&&c<=60351)c-=49472;else throw"illegal char at "+(l+1)+"/"+c;c=(c>>>8&255)*192+(c&255),o.put(c,13),l+=2}if(l<a.length)throw"illegal char at "+(l+1)},r},tm=function(){let i=[],t={};return t.writeByte=function(e){i.push(e&255)},t.writeShort=function(e){t.writeByte(e),t.writeByte(e>>>8)},t.writeBytes=function(e,n,s){n=n||0,s=s||e.length;for(let r=0;r<s;r+=1)t.writeByte(e[r+n])},t.writeString=function(e){for(let n=0;n<e.length;n+=1)t.writeByte(e.charCodeAt(n))},t.toByteArray=function(){return i},t.toString=function(){let e="";e+="[";for(let n=0;n<i.length;n+=1)n>0&&(e+=","),e+=i[n];return e+="]",e},t},I1=function(){let i=0,t=0,e=0,n="",s={},r=function(a){n+=String.fromCharCode(o(a&63))},o=function(a){if(a<0)throw"n:"+a;if(a<26)return 65+a;if(a<52)return 97+(a-26);if(a<62)return 48+(a-52);if(a==62)return 43;if(a==63)return 47;throw"n:"+a};return s.writeByte=function(a){for(i=i<<8|a&255,t+=8,e+=1;t>=6;)r(i>>>t-6),t-=6},s.flush=function(){if(t>0&&(r(i<<6-t),i=0,t=0),e%3!=0){let a=3-e%3;for(let l=0;l<a;l+=1)n+="="}},s.toString=function(){return n},s},L1=function(i){let t=i,e=0,n=0,s=0,r={};r.read=function(){for(;s<8;){if(e>=t.length){if(s==0)return-1;throw"unexpected end of file./"+s}let l=t.charAt(e);if(e+=1,l=="=")return s=0,-1;if(l.match(/^\s$/))continue;n=n<<6|o(l.charCodeAt(0)),s+=6}let a=n>>>s-8&255;return s-=8,a};let o=function(a){if(65<=a&&a<=90)return a-65;if(97<=a&&a<=122)return a-97+26;if(48<=a&&a<=57)return a-48+52;if(a==43)return 62;if(a==47)return 63;throw"c:"+a};return r},D1=function(i,t){let e=i,n=t,s=new Array(i*t),r={};r.setPixel=function(c,u,f){s[u*e+c]=f},r.write=function(c){c.writeString("GIF87a"),c.writeShort(e),c.writeShort(n),c.writeByte(128),c.writeByte(0),c.writeByte(0),c.writeByte(0),c.writeByte(0),c.writeByte(0),c.writeByte(255),c.writeByte(255),c.writeByte(255),c.writeString(","),c.writeShort(0),c.writeShort(0),c.writeShort(e),c.writeShort(n),c.writeByte(0);let u=2,f=a(u);c.writeByte(u);let h=0;for(;f.length-h>255;)c.writeByte(255),c.writeBytes(f,h,255),h+=255;c.writeByte(f.length-h),c.writeBytes(f,h,f.length-h),c.writeByte(0),c.writeString(";")};let o=function(c){let u=c,f=0,h=0,d={};return d.write=function(_,y){if(_>>>y)throw"length over";for(;f+y>=8;)u.writeByte(255&(_<<f|h)),y-=8-f,_>>>=8-f,h=0,f=0;h=_<<f|h,f=f+y},d.flush=function(){f>0&&u.writeByte(h)},d},a=function(c){let u=1<<c,f=(1<<c)+1,h=c+1,d=l();for(let x=0;x<u;x+=1)d.add(String.fromCharCode(x));d.add(String.fromCharCode(u)),d.add(String.fromCharCode(f));let _=tm(),y=o(_);y.write(u,h);let m=0,g=String.fromCharCode(s[m]);for(m+=1;m<s.length;){let x=String.fromCharCode(s[m]);m+=1,d.contains(g+x)?g=g+x:(y.write(d.indexOf(g),h),d.size()<4095&&(d.size()==1<<h&&(h+=1),d.add(g+x)),g=x)}return y.write(d.indexOf(g),h),y.write(f,h),y.flush(),_.toByteArray()},l=function(){let c={},u=0,f={};return f.add=function(h){if(f.contains(h))throw"dup key:"+h;c[h]=u,u+=1},f.size=function(){return u},f.indexOf=function(h){return c[h]},f.contains=function(h){return typeof c[h]<"u"},f};return r},N1=function(i,t,e){let n=D1(i,t);for(let a=0;a<t;a+=1)for(let l=0;l<i;l+=1)n.setPixel(l,a,e(l,a));let s=tm();n.write(s);let r=I1(),o=s.toByteArray();for(let a=0;a<o.length;a+=1)r.writeByte(o[a]);return r.flush(),"data:image/gif;base64,"+r},em=$r,Rw=$r.stringToBytes;var Ze,Qi=()=>{try{return Ze??(Ze=new(window.AudioContext||window.webkitAudioContext)),Ze.state==="suspended"&&Ze.resume(),Ze.state!=="closed"}catch{return!1}};function ji(i,t,e,n,s="sine",r=i){let o=Ze.createOscillator(),a=Ze.createGain();o.type=s,o.frequency.setValueAtTime(i,t),o.frequency.exponentialRampToValueAtTime(r,t+e),a.gain.setValueAtTime(n,t),a.gain.exponentialRampToValueAtTime(1e-4,t+e),o.connect(a).connect(Ze.destination),o.start(t),o.stop(t+e)}function Yr(i,t,e,n,s=1){let r=Ze.sampleRate*t|0,o=Ze.createBuffer(1,r,Ze.sampleRate),a=o.getChannelData(0);for(let f=0;f<r;f++)a[f]=(Math.random()*2-1)*(1-f/r)**3;let l=Ze.createBufferSource(),c=Ze.createBiquadFilter(),u=Ze.createGain();l.buffer=o,c.type="bandpass",c.frequency.value=n,c.Q.value=s,u.gain.value=e,l.connect(c).connect(u).connect(Ze.destination),l.start(i)}var Gn={unlock:Qi,move(){if(!Qi())return;let i=Ze.currentTime;Yr(i,.06,.5,1500,1.2),ji(210,i,.1,.22,"triangle",120)},capture(){if(!Qi())return;let i=Ze.currentTime;for(let t of[2310,3480,5120])ji(t,i,.34,.045,"triangle",t*.985);Yr(i,.05,.5,4200,.8),Yr(i+.12,.12,.5,500,1),ji(130,i+.12,.18,.26,"sine",70)},check(){if(!Qi())return;let i=Ze.currentTime;for(let t of[0,.17])ji(118,i+t,.26,.4,"sine",62),Yr(i+t,.04,.25,900,1)},turn(){if(!Qi())return;let i=Ze.currentTime;ji(523,i,.16,.09,"triangle",523),ji(784,i+.12,.26,.09,"triangle",784)},ping(){if(!Qi())return;let i=Ze.currentTime;ji(980,i,.12,.08,"sine",1180)},tick(){Qi()&&Yr(Ze.currentTime,.03,.22,2400,3)},join(){if(!Qi())return;let i=Ze.currentTime;[392,440,587].forEach((t,e)=>ji(t,i+e*.11,.42,.1,"triangle",t))},end(){if(!Qi())return;let i=Ze.currentTime;[0,.2,.4,.52,.64].forEach(t=>{ji(112,i+t,.3,.38,"sine",58),Yr(i+t,.04,.22,800,1)})}};var le=i=>document.querySelector(i),Yc=i=>String(i).replace(/[&<>"']/g,t=>`&#${t.charCodeAt(0)};`),ei=i=>String(i).replace(/\d/g,t=>"\u0660\u0661\u0662\u0663\u0664\u0665\u0666\u0667\u0668\u0669"[t]),Qc=i=>String(i??"").replace(/[\u0000-\u001f‪-‮⁦-⁩<>]/g,"").replace(/\s+/g," ").trim().slice(0,14),U1=(document.currentScript?.src.match(/v=(\w+)/)??[])[1];async function F1(){try{let i=((await(await fetch(location.pathname,{cache:"no-store"})).text()).match(/app\.js\?v=(\w+)/)??[])[1];if(!i||i===U1||sessionStorage.getItem("shz:upd")===i||!["home","setup","join","guest"].includes(Ne))return;sessionStorage.setItem("shz:upd",i),location.reload()}catch{}}var Kc={...Op,...window.SHATRANJ_CFG||{}},hn={get(i){try{return JSON.parse(localStorage.getItem("shz:"+i))}catch{return null}},set(i,t){try{localStorage.setItem("shz:"+i,JSON.stringify(t))}catch{}}},mm={get(i){try{return sessionStorage.getItem("shz:"+i)}catch{return null}},set(i,t){try{sessionStorage.setItem("shz:"+i,t)}catch{}}},cn=null,He=null,Ps="p",sr=null,ba=Qc(hn.get("nm")),Cs={mode:1,rule:"free",clock:0,...hn.get("opt")},Q=kc(),Ie=Li([]),wn=null,ke=null,jc=0,bn=!1,Qe=null,Ne=null,Vn=null,tf=new Set,wa=null,xa="",Kr=!1,ef=!1,nm=!1,nf=1/0,Mi={k:"",at:0,guess:!1},We=null,jr=null,Wn=new Map,O1=Qs(6),B1=6,Bn=()=>$p[Q.mode],eo=i=>Bn().find(t=>Q.seats[t]?.id===i)??null,un=()=>He&&eo(He),Is=()=>un()?.[0]??null,_n=()=>Is()&&nr(Q,Is()),no=i=>{if(i===He)return!0;let t=Wn.get(i);return!!t&&performance.now()-t.at<17e3},On=i=>Q.seats[i]&&no(Q.seats[i].id),ni=()=>Gc(Q,Ie),io=()=>Q.on&&!ni(),en=()=>Q.mode===2,gm=()=>Q.h&&no(Q.h)?Q.h:Q.seats[Bn().find(On)]?.id??null,_m=()=>bn&&gm()===He&&(Q.h===He||performance.now()-nf>12e3),df=()=>{let i=un();return en()&&i?i[0]+(i[1]==="1"?"2":"1"):null},va=new Map,xm=i=>no(i)?(va.delete(i),0):(va.has(i)||va.set(i,performance.now()),performance.now()-va.get(i)),th=()=>Math.max(0,Date.now()-Mi.at),sf=i=>Zu(Q,i,io()?th():0),Ma=()=>Bn().every(i=>Q.seats[i]),pf=()=>[...Wn].filter(([i,t])=>t.in&&no(i)&&!eo(i)).map(([i])=>i).sort(),rf=i=>Q.seats[i]?.nm||(i===un()?"\u0623\u0646\u062A":Q.mode===1?un()?"\u062E\u0635\u0645\u0643":i==="a1"?"\u0627\u0644\u0623\u0628\u064A\u0636":"\u0627\u0644\u0643\u062D\u0644\u064A":"\u0644\u0627\u0639\u0628 "+ei(Bn().indexOf(i)+1)),vm=()=>location.origin+location.pathname,of=()=>vm()+"#"+cn,af=()=>vm()+"#g-"+cn;function mf(){let i=Ku(Q),t=i[0]+(i[1]==="1"?"2":"1");return en()&&!On(i)&&On(t)?t:i}function Di(){let i=un();return!i||!bn||!io()||Ie.turn!==_n()?!1:mf()===i}var Fe=Up(le("#board"),{onTap:k1,onGrab:z1,onDrop:H1,light:Kc.light??(Date.now()-(hn.get("lite")??0)<6048e5||(navigator.deviceMemory??8)<=2),auto:Kc.light===void 0,onLite(){hn.set("lite",Date.now())},onLand({captured:i,many:t,hit:e,after:n}){n||(i?Gn.capture():Gn.move()),!t&&!e&&!ni()&&Ie.inCheck()&&setTimeout(Gn.check,160)},onView({off:i,top:t}){le("#reset").classList.toggle("show",i&&!!cn),le("#flip").textContent=t?"\u0645\u062C\u0633\u0651\u0645":"\u0645\u0646 \u0641\u0648\u0642"}});document.documentElement.style.setProperty("--strip",`url(${Fe.strip})`);var eh=i=>{let t={};for(let e of i.board())for(let n of e)n&&(t[n.square]={t:n.type,c:n.color});return t};function ym(i,t){let e=Ie.moves(i).filter(n=>n.to===t);return e.length?e[0].promotion?(wa={from:i,to:t},Se("promo"),!1):(gf(i+t),!0):!1}function k1({sq:i,under:t}){if(Gn.unlock(),ke?.unlock(),Ne==="promo")return wa=null,Se(null),Qe=null,Qr();if(We!==null)return;if(!Di())return Qe&&(Qe=null,Qr()),G1(i??t);let e=_n(),n=Qe?new Set(Ie.moves(Qe).map(o=>o.to)):new Set,s=n.has(i)?i:n.has(t)&&Ie.get(i)?.color!==e?t:null;if(s)return void ym(Qe,s);let r=i&&Ie.get(i);Qe=r&&r.color===e&&i!==Qe?i:null,Qr()}function z1(i){return We!==null||!Di()||Ie.get(i)?.color!==_n()||Ne==="promo"?!1:(Qe=i,Qr(),!0)}function H1(i,t){return!!t&&t!==i&&Di()&&ym(i,t)}function gf(i){if(!Li([...Q.m,i],Q.rule))return;let t=Q.clock&&Hc(Q.m.length)?Math.round(Math.min(th(),Math.max(0,Zu(Q,Ie.turn)))):0;Qe=null,Q={...Q,m:[...Q.m,i],ms:[...Q.ms,t]},ui(!0)}var im=0;function G1(i){let t=df();!i||!t||!On(t)||!io()||performance.now()-im<140||(im=performance.now(),Fe.ping(i),Gn.ping(),wn.send("x",{k:"ping",sq:i,to:Q.seats[t].id},"x"))}function Qr(){if(We!==null)return Si();let i=Q.m.at(-1),t=Qe?Ie.moves(Qe):[],e=Ie.inCheck()?Ie.board().flat().find(n=>n?.type==="k"&&n.color===Ie.turn)?.square:null;Fe.mark({last:i?[i.slice(0,2),i.slice(2,4)]:[],sel:Qe,check:e,moves:[...new Set(t.filter(n=>!n.captured).map(n=>n.to))],caps:[...new Set(t.filter(n=>n.captured).map(n=>n.to))]}),Si()}var ya="",Xc=null,sm=0;function V1(){let i=hn.get("room:"+cn)??{},t=(i.ids??[]).filter(e=>e.id!==He);t.push({id:He,kind:Ps,in:bn}),hn.set("room:"+cn,{ids:t.slice(-6),S:Q,T:Mi,t:Date.now()})}var qc=0;function ui(i){Ie=Li(Q.m,Q.rule);let t=`${Q.n}:${hi(Q)}:${Q.on}`;Mi.k!==t&&(Mi={k:t,at:Date.now(),guess:ya===""}),V1(),Qe&&!Di()&&(Qe=null);let e=ya==="",n=_n()??"w";n!==Xc&&(Fe.setSide(n,Xc===null),Xc=n);let s=Q.n+":"+Q.u+":"+Q.m.join();if(s!==ya&&(We===null?Fe.place(eh(Ie),{animate:!e}):Ne==="review"&&Sa(),ya=s),Q.u>qc&&!e&&bn&&Ni("\u0631\u062C\u0639\u062A \u0627\u0644\u0646\u0642\u0644\u0629"),qc=Q.u,i&&_f(),un()&&Q.re.a&&Q.re.b&&ni())return Q=Jp(Q),xa="",qc=0,ui(!0);let r=ni(),o=r&&`${Q.n}:${Q.u}:${r.why}`;if(r||(xa=""),r&&Q.on&&o!==xa){xa=o;let u=()=>ni()&&xa===o,f=r.win&&bn&&!e&&We===null;setTimeout(()=>{if(!u())return;bn&&Gn.end();let h=f&&We===null?Fe.victory(r.win):0;setTimeout(()=>u()&&We===null&&Se("end"),h?2500:0)},e?0:1250)}!r&&Ne==="end"&&Se(null),Q.on&&!ef&&(ef=!0,Ne==="invite"&&!Vn&&Se(null),bn&&(Ni(en()?"\u0628\u062F\u0623\u062A \u0627\u0644\u0644\u0639\u0628\u0629":"\u062F\u062E\u0644 \u062E\u0635\u0645\u0643. \u0628\u062F\u0623\u062A \u0627\u0644\u0644\u0639\u0628\u0629"),Gn.join(),Fe.resetView(),un()&&!hn.get("seen")&&!Ne&&Se("tips")));let a=Di();a&&!nm&&bn&&!e&&Q.m.length&&setTimeout(()=>{if(Di()){Gn.turn();try{navigator.vibrate?.([45,60,45])}catch{}}},700),nm=a;let l=Is(),c=r&&l&&Q.re[l==="a"?"b":"a"]&&!Q.re[l];["end","join","invite"].includes(Ne)?Se(Ne,!0):c&&Ne===null&&sm!==Q.n&&(sm=Q.n,Se("end")),Sm(),Qr()}var Mm=0,_f=()=>{wn&&un()&&(Mm=performance.now(),wn.send("s",Q,un(),!0))};function W1(i,t){if(!_m()||t.k!=="p"||!t.in)return;let e=eo(i),n=Qc(t.nm);if(e){Q.seats[e].nm!==n&&lf({[e]:{id:i,nm:n}});return}let s=Bn().filter(a=>!Q.seats[a]),r=Bn().filter(a=>Q.seats[a]&&Q.seats[a].id!==He&&xm(Q.seats[a].id)>25e3),o=s.includes(t.want)?t.want:s[0]??(r.includes(t.want)?t.want:r[0]);o&&lf({[o]:{id:i,nm:n}})}function lf(i,t){Q={...Q,seats:{...Q.seats,...i},sv:Q.sv+1},Q.on=Q.on||!!t||Ma(),ui(!0)}var rm=0;function ts(i){let t=performance.now();!wn||!i&&t-rm<900||(rm=t,wn.send("p",{k:Ps,in:bn,nm:ba,want:sr,sn:O1,mic:!!ke?.micOn,sc:ke?.scope,v:pa(Q),br:wn.brokers,tk:Mi.k,el:th()},"p"))}function X1(i,t,e){if(i==="s"){let o=pa(Q)+Q.m.join();Q=Yp(Q,t),pa(Q)+Q.m.join()!==o&&ui(!1);return}if(i==="x"){if(t.to!==He)return;if(t.k!=="ping")return Aa().onSignal(e,t);let o=df();o&&Q.seats[o]?.id===e&&/^[a-h][1-8]$/.test(t.sq)&&We===null&&(Fe.ping(t.sq),Gn.ping());return}if(i==="n"){let o=_n();o&&t.c===o&&t.key===hi(Q)&&Ni(t.w==="undo"?"\u062E\u0635\u0645\u0643 \u0631\u0641\u0636 \u0627\u0644\u062A\u0631\u0627\u062C\u0639":"\u062E\u0635\u0645\u0643 \u0631\u0641\u0636 \u0627\u0644\u062A\u0639\u0627\u062F\u0644");return}if(i!=="p")return;if(t.bye)return Wn.delete(e),cf();let n=no(e),s={k:t.k==="v"?"v":"p",in:!!t.in,nm:Qc(t.nm),want:t.want,mic:!!t.mic,sn:t.sn,br:Array.isArray(t.br)?t.br:[],sc:t.sc==="team"?"team":"all",at:performance.now()},r=bn&&s.in&&!Wn.get(e)?.in&&s.k==="v";Mi.guess&&t.tk===Mi.k&&t.el>th()&&(Mi.at=Date.now()-Math.min(t.el,108e5),Mi.guess=!1),Wn.set(e,s),va.delete(e),W1(e,s),n||ts(!0),r&&un()&&Ni((s.nm||"\u0636\u064A\u0641")+" \u062D\u0636\u0631 \u0627\u0644\u0645\u0628\u0627\u0631\u0627\u0629"),t.v!==pa(Q)&&un()&&performance.now()-Mm>700&&_f(),cf()}function cf(){if(Sm(),!["join","guest","invite"].includes(Ne))return Si();Si(),Se(Ne,!0)}var xf=!1;function Aa(){return ke??(ke=zp({me:He,canTalk:()=>!!un(),ice:Kc.ice,send:(i,t)=>wn.send("x",{...t,to:i},"x"),relay:(i,t,e)=>wn.audio(i,t.map(n=>Wn.get(n)?.br??[]),e==="team"?He+"/t":He),onChange:()=>{Si(),ts(!0)}})),!xf&&en()&&un()&&ke.setScope("team"),window.__voice=ke,ke}function Sm(){if(!bn||!wn)return;let i=!!un(),t=pf(),e=[];for(let[n,s]of Wn){if(!s.in||!no(n))continue;let r=eo(n),o=!!r;!i&&!o||e.push({id:n,sn:s.sn,offerer:i&&(!o||He<n),talks:o,mate:o&&i&&r[0]===Is(),relayOnly:i&&!o&&t.indexOf(n)>=B1})}Aa(),xf||ke.setScope(en()&&i?"team":"all"),ke.setPeers(e),!i&&ke.micOn&&ke.setMic(!1)}var q1={NotAllowedError:"\u0627\u0644\u0645\u062A\u0635\u0641\u062D \u0645\u0627\u0646\u0639 \u0627\u0644\u0645\u0627\u064A\u0643. \u0627\u0633\u0645\u062D \u0644\u0647 \u0645\u0646 \u0625\u0639\u062F\u0627\u062F\u0627\u062A \u0627\u0644\u0645\u0648\u0642\u0639\u060C \u062B\u0645 \u0627\u0636\u063A\u0637 \u0627\u0644\u0632\u0631 \u0645\u0631\u0629 \u062B\u0627\u0646\u064A\u0629.",NotFoundError:"\u0645\u0627 \u0644\u0642\u064A\u0646\u0627 \u0645\u0627\u064A\u0643 \u0641\u064A \u062C\u0647\u0627\u0632\u0643. \u0648\u0635\u0651\u0644 \u0633\u0645\u0627\u0639\u0629 \u0641\u064A\u0647\u0627 \u0645\u0627\u064A\u0643 \u0648\u062C\u0631\u0651\u0628.",NotReadableError:"\u0627\u0644\u0645\u0627\u064A\u0643 \u0645\u0634\u063A\u0648\u0644 \u0628\u0628\u0631\u0646\u0627\u0645\u062C \u062B\u0627\u0646\u064A. \u0627\u0642\u0641\u0644\u0647 \u0648\u062C\u0631\u0651\u0628 \u0645\u0631\u0629 \u062B\u0627\u0646\u064A\u0629.",Unsupported:"\u0647\u0630\u0627 \u0627\u0644\u0645\u062A\u0635\u0641\u062D \u0645\u0627 \u064A\u062F\u0639\u0645 \u0627\u0644\u0645\u0627\u064A\u0643. \u0627\u0641\u062A\u062D \u0627\u0644\u0631\u0627\u0628\u0637 \u0641\u064A \u0633\u0641\u0627\u0631\u064A \u0623\u0648 \u0643\u0631\u0648\u0645."};async function bm(i){Gn.unlock();try{await Aa().setMic(i)}catch(t){Ni(q1[t.name]??"\u0645\u0627 \u0642\u062F\u0631\u0646\u0627 \u0646\u0634\u063A\u0651\u0644 \u0627\u0644\u0645\u0627\u064A\u0643. \u062C\u0631\u0651\u0628 \u0645\u0631\u0629 \u062B\u0627\u0646\u064A\u0629.",6e3)}Si(),ts(!0)}var wm=i=>{let t=Wn.get(i),e=eo(i);return!!t?.mic&&(t.sc!=="team"||e?.[0]===Is())};setInterval(()=>{if(!(!ke||document.hidden)){le("#mic").style.setProperty("--lvl",ke.level(He).toFixed(2));for(let i of document.querySelectorAll(".chip[data-id]")){let t=ke.level(i.dataset.id);i.style.setProperty("--lvl",t.toFixed(2)),i.classList.toggle("talk",t>.06)}}},110);async function $1(i){let t=(hn.get("room:"+cn)?.ids??[]).filter(n=>n.kind===i),e=mm.get("id:"+cn);t.sort((n,s)=>(s.id===e)-(n.id===e));for(let n of t)if(await hf(n.id,n.id===e?1500:450))return n;return null}async function hf(i,t){if(!navigator.locks)return!0;let e=performance.now()+t;do{if(await new Promise(s=>navigator.locks.request(`shz:${cn}:${i}`,{ifAvailable:!0},r=>(s(!!r),r?new Promise(()=>{}):null))))return!0;await new Promise(s=>setTimeout(s,120))}while(performance.now()<e);return!1}async function Em(i,t){Ps=i;let e=null;if(t)cn=Qs(12),bn=!0,He=Qs(),history.replaceState(null,"","#"+cn),await hf(He,0),Q=kc({...Cs,sv:1,h:He}),Q.seats={...Q.seats,a1:{id:He,nm:ba}};else{e=await $1(i);let n=hn.get("room:"+cn);if(zc(n?.S)&&Li(n.S.m,n.S.rule))Q=n.S,n.T?.k&&(Mi=n.T);else if(e)return history.replaceState(null,"",location.pathname),location.reload();e?(He=e.id,Ps=e.kind,bn=e.in):(He=Qs(),await hf(He,0)),ef=Q.on,qc=Q.u}mm.set("id:"+cn,He),bn&&Ps==="p"&&hn.set("last",{room:cn,t:Date.now()}),document.body.classList.add("in"),ui(!1),bn?(Se(Q.h===He&&!Q.on?"invite":null),Fe.resetView(!t)):(Fe.scenicView(),Se(i==="v"?"guest":"join")),wn=await Bp(cn,He,{cfg:Kc,onJson:X1,onAudio(n,s){let[r,o]=s.split("/");r!==He&&(!o||eo(r)?.[0]===Is())&&ke?.onRelay(r,n)},onLink:n=>{jc=n,n&&nf===1/0&&(nf=performance.now()),Si(),n&&ts()}}),wn.onUp=()=>{ts(!0),_f()},setInterval(()=>{ts();for(let[n,s]of Wn)performance.now()-s.at>9e4&&Wn.delete(n);for(let n of Bn())Q.seats[n]&&xm(Q.seats[n].id);cf()},6e3),Tm()}function $c(){let i=le("#nm");i&&(ba=Qc(i.value),hn.set("nm",ba))}function Vc(i){$c(),bn=!0,Ps==="p"&&hn.set("last",{room:cn,t:Date.now()}),Gn.unlock(),Aa().unlock(),Se(null),Fe.resetView(),ts(!0),ui(!1),i&&bm(!0)}addEventListener("pagehide",()=>wn?.send("p",{bye:1},"p"));document.addEventListener("visibilitychange",()=>{document.visibilityState==="visible"&&(wn?.kick(),setTimeout(()=>ts(!0),300),Tm(),document.title=Rm)});addEventListener("online",()=>wn?.kick());addEventListener("pageshow",i=>i.persisted&&wn?.kick());addEventListener("hashchange",()=>{let i=Lm();i&&i.room!==cn&&location.reload()});async function Tm(){try{await navigator.wakeLock?.request("screen")}catch{}}var Y1=i=>{let t=Math.max(0,Math.ceil(i/1e3));return ei(String(Math.floor(t/60)).padStart(2,"0")+":"+String(t%60).padStart(2,"0"))},om=-1;function Am(){if(!cn)return;let i=_n()??(Q.hw?"w":"b"),t=i==="w"?"b":"w",e=io()&&Q.clock;for(let[r,o]of[["#meClock",i],["#foeClock",t]]){let a=le(r);if(a.hidden=!Q.clock,!Q.clock)continue;let l=sf(o);yi(r,Y1(l)),a.classList.toggle("run",!!e&&Ie.turn===o&&Hc(Q.m.length)),a.classList.toggle("low",l<3e4)}if(!e||!jc)return;let n=sf(Ie.turn),s=Math.ceil(n/1e3);Di()&&n<10500&&n>0&&s!==om&&(om=s,Gn.tick()),un()&&(n<=0&&Ie.turn===_n()||n<-3e3)&&(Q={...Q,e:{r:"time",by:Ie.turn}},ui(!0))}setInterval(Am,250);var Zr=null,K1=()=>matchMedia("(display-mode: standalone)").matches||navigator.standalone===!0,Z1=()=>{let i=navigator.userAgent,t=/iPhone|iPad|iPod/.test(i)||/Macintosh/.test(i)&&navigator.maxTouchPoints>1,e=/Safari/.test(i)&&!/Chrome|Chromium|CriOS|Edg|OPR|Android/.test(i);return t?"\u0627\u0641\u062A\u062D \u0627\u0644\u0644\u0639\u0628\u0629 \u0641\u064A \u0633\u0641\u0627\u0631\u064A\u060C \u0627\u0636\u063A\u0637 \u0632\u0631 \u0627\u0644\u0645\u0634\u0627\u0631\u0643\u0629\u060C \u062B\u0645 \xAB\u0625\u0636\u0627\u0641\u0629 \u0625\u0644\u0649 \u0627\u0644\u0634\u0627\u0634\u0629 \u0627\u0644\u0631\u0626\u064A\u0633\u064A\u0629\xBB.":e?"\u0645\u0646 \u0642\u0627\u0626\u0645\u0629 \xAB\u0645\u0644\u0641\xBB \u0641\u064A \u0633\u0641\u0627\u0631\u064A \u0627\u062E\u062A\u0631 \xAB\u0625\u0636\u0627\u0641\u0629 \u0625\u0644\u0649 Dock\xBB.":/Firefox/.test(i)?"\u0641\u0627\u064A\u0631\u0641\u0648\u0643\u0633 \u0645\u0627 \u064A\u062F\u0639\u0645 \u0627\u0644\u062A\u062D\u0645\u064A\u0644. \u0627\u0641\u062A\u062D \u0627\u0644\u0631\u0627\u0628\u0637 \u0641\u064A \u0643\u0631\u0648\u0645 \u0648\u0627\u0636\u063A\u0637 \u0646\u0641\u0633 \u0627\u0644\u0632\u0631.":"\u0645\u0646 \u0642\u0627\u0626\u0645\u0629 \u0643\u0631\u0648\u0645 (\u0627\u0644\u0646\u0642\u0627\u0637 \u0627\u0644\u062B\u0644\u0627\u062B \u0641\u0648\u0642) \u0627\u062E\u062A\u0631 \u062A\u062B\u0628\u064A\u062A \u0627\u0644\u0635\u0641\u062D\u0629 \u0643\u062A\u0637\u0628\u064A\u0642. \u0625\u0630\u0627 \u0645\u0627 \u0644\u0642\u064A\u062A\u0647\u0627\u060C \u0641\u0627\u0644\u0644\u0639\u0628\u0629 \u0645\u062D\u0645\u0651\u0644\u0629 \u0639\u0646\u062F\u0643 \u0645\u0646 \u0642\u0628\u0644."};addEventListener("beforeinstallprompt",i=>{i.preventDefault(),Zr=i});addEventListener("appinstalled",()=>{Zr=null,Ni("\u062A\u062D\u0645\u0651\u0644\u062A \u0627\u0644\u0644\u0639\u0628\u0629 \u0639\u0644\u0649 \u062C\u0647\u0627\u0632\u0643"),Ne==="home"&&Se("home")});var Rm=document.title,Cm={time:"\u0627\u0646\u062A\u0647\u0649 \u0627\u0644\u0648\u0642\u062A",king:"\u0627\u0646\u0623\u0643\u0644 \u0627\u0644\u0645\u0644\u0643",mate:"\u0643\u0634 \u0645\u0627\u062A",resign:"\u0627\u0646\u0633\u062D\u0627\u0628",agreed:"\u062A\u0639\u0627\u062F\u0644 \u0628\u0627\u0644\u0627\u062A\u0641\u0627\u0642",stalemate:"\u062A\u0639\u0627\u062F\u0644: \u0645\u0627 \u0628\u0642\u064A \u0646\u0642\u0644\u0629 \u0622\u0645\u0646\u0629",material:"\u062A\u0639\u0627\u062F\u0644: \u0627\u0644\u0642\u0637\u0639 \u0627\u0644\u0628\u0627\u0642\u064A\u0629 \u0645\u0627 \u062A\u0643\u0641\u064A \u0644\u0644\u0641\u0648\u0632",repeat:"\u062A\u0639\u0627\u062F\u0644: \u062A\u0643\u0631\u0631 \u0627\u0644\u0648\u0636\u0639 \u062B\u0644\u0627\u062B \u0645\u0631\u0627\u062A",fifty:"\u062A\u0639\u0627\u062F\u0644: \u062E\u0645\u0633\u064A\u0646 \u0646\u0642\u0644\u0629 \u0628\u062F\u0648\u0646 \u0623\u0633\u0631"},Pm={k:"\u0645\u0631\u0628\u0639 \u0648\u0627\u062D\u062F \u0644\u0623\u064A \u062C\u0647\u0629",q:"\u0644\u0623\u064A \u062C\u0647\u0629\u060C \u0623\u064A \u0645\u0633\u0627\u0641\u0629",r:"\u0644\u0644\u0623\u0645\u0627\u0645 \u0648\u0627\u0644\u062E\u0644\u0641 \u0648\u0627\u0644\u062C\u0648\u0627\u0646\u0628\u060C \u0623\u064A \u0645\u0633\u0627\u0641\u0629",b:"\u0628\u0627\u0644\u0642\u0637\u0631\u060C \u0623\u064A \u0645\u0633\u0627\u0641\u0629",n:"\u0645\u0631\u0628\u0639\u064A\u0646 \u062B\u0645 \u0645\u0631\u0628\u0639 \u0639\u0644\u0649 \u0627\u0644\u062C\u0646\u0628\u060C \u0648\u064A\u0642\u0641\u0632 \u0641\u0648\u0642 \u0627\u0644\u0642\u0637\u0639",p:"\u0644\u0644\u0623\u0645\u0627\u0645\u060C \u0648\u064A\u0623\u0633\u0631 \u0628\u0627\u0644\u0642\u0637\u0631"},yi=(i,t)=>{let e=le(i);e.textContent!==t&&(e.textContent=t)},Zc=(i,t)=>{let e=le(i);e._h!==t&&(e._h=t,e.innerHTML=t)};function J1(i){let t=Q.seats[i];if(!t)return'<span class="chip empty">\u0645\u0642\u0639\u062F \u0641\u0627\u0636\u064A</span>';let e=On(i),n=t.id===He?ke?.micOn:wm(t.id);return`<span class="chip${e?"":" away"}${n?" mic":""}${io()&&mf()===i?" turn":""}" data-id="${Yc(t.id)}"><i class="ear star"></i>${Yc(rf(i))}</span>`}function am(i,t){let e={};for(let s of Ie.taken)s.by===t&&(e[s.t]=(e[s.t]??0)+1);let n=t==="w"?"b":"w";Zc(i,"kqrbnp".split("").filter(s=>e[s]).map(s=>`<span class="cap" title="${Ji[s]}"><img src="${Fe.coins[n+s]}" alt="${Ji[s]}">${e[s]>1?`<b>${ei(e[s])}</b>`:""}</span>`).join(""))}var lm=i=>`${i.rule==="std"?"\u0627\u0644\u0642\u0627\u0646\u0648\u0646 \u0627\u0644\u0631\u0633\u0645\u064A":"\u0627\u0644\u0644\u0639\u0628 \u062D\u0631"}\u060C ${i.clock?`${ei(i.clock)} ${i.clock>10?"\u062F\u0642\u064A\u0642\u0629":"\u062F\u0642\u0627\u064A\u0642"} \u0644\u0643\u0644 ${i.mode===2?"\u0641\u0631\u064A\u0642":"\u0644\u0627\u0639\u0628"}`:"\u0628\u062F\u0648\u0646 \u0648\u0642\u062A"}`;function Ea(){let i=_n();if(!i||!Q.on)return null;let t=i==="w"?"b":"w",e=hi(Q),n=ni();return Q.ub[t]===e&&!tf.has("undo"+e)&&ma(Q,t)&&(!n||["king","mate"].includes(n.why))?{w:"undo",f:t,k:e,t:en()?"\u0627\u0644\u0641\u0631\u064A\u0642 \u0627\u0644\u062B\u0627\u0646\u064A \u064A\u0637\u0644\u0628 \u0627\u0644\u062A\u0631\u0627\u062C\u0639":"\u062E\u0635\u0645\u0643 \u064A\u0637\u0644\u0628 \u064A\u0631\u062C\u0651\u0639 \u0646\u0642\u0644\u062A\u0647"}:Q.d[t]===e&&Q.d[i]!==e&&!tf.has("draw"+e)&&!n?{w:"draw",f:t,k:e,t:en()?"\u0627\u0644\u0641\u0631\u064A\u0642 \u0627\u0644\u062B\u0627\u0646\u064A \u064A\u0639\u0631\u0636 \u0627\u0644\u062A\u0639\u0627\u062F\u0644":"\u062E\u0635\u0645\u0643 \u064A\u0639\u0631\u0636 \u0627\u0644\u062A\u0639\u0627\u062F\u0644"}:null}var Ta=()=>{let i=_n(),t=ni();return!!i&&Q.on&&ma(Q,i)>0&&Q.ub[i]!==hi(Q)&&(!t||["king","mate"].includes(t.why))&&!(Q.re.a||Q.re.b)};function Si(){if(!cn)return;let i=un(),t=_n(),e=ni(),n=Ku(Q),s=mf(),r=i&&Ie.turn===t,o=Di(),a=bn&&!i,l=en(),c=Ma()&&Bn().every(On),u=df(),f="",h="";if(jc?a&&Ps==="p"&&!c&&!Q.on?f="\u0646\u062C\u0647\u0651\u0632 \u0645\u0642\u0639\u062F\u0643\u2026":Q.on?e?f=Cm[e.why]:o?(f=Ie.inCheck()?"\u0643\u0634! \u0645\u0644\u0643\u0643 \u0645\u0647\u062F\u062F":Qe?Ji[Ie.get(Qe).type]:"\u062F\u0648\u0631\u0643",Qe?h=Ie.moves(Qe).length?Pm[Ie.get(Qe).type]:Q.rule==="std"&&Ie.inCheck()?"\u0645\u0627 \u062A\u0642\u062F\u0631 \u062A\u062D\u0645\u064A \u0627\u0644\u0645\u0644\u0643 \u0628\u0647\u0630\u064A \u0627\u0644\u0642\u0637\u0639\u0629":Q.rule==="std"&&Ie.raw(Qe).length?"\u0644\u0648 \u062A\u062D\u0631\u0643\u062A \u064A\u0646\u0643\u0634\u0641 \u0645\u0644\u0643\u0643":"\u0645\u062D\u062C\u0648\u0628\u0629 \u0627\u0644\u062D\u064A\u0646\u060C \u0645\u0627 \u0642\u062F\u0627\u0645\u0647\u0627 \u0645\u0643\u0627\u0646":Ie.inCheck()?h=Q.rule==="std"?"\u0644\u0627\u0632\u0645 \u062A\u062D\u0645\u064A \u0645\u0644\u0643\u0643 \u0628\u0647\u0630\u064A \u0627\u0644\u0646\u0642\u0644\u0629":"\u0627\u0644\u0639\u0628 \u0627\u0644\u0644\u064A \u062A\u0628\u064A\u060C \u0628\u0633 \u0627\u0646\u062A\u0628\u0647: \u0645\u0644\u0643\u0643 \u0645\u0645\u0643\u0646 \u064A\u0646\u0623\u0643\u0644":n!==i&&(h=Q.seats[n]?`\u062A\u0644\u0639\u0628 \u0639\u0646 ${rf(n)} \u0644\u064A\u0646 \u064A\u0631\u062C\u0639`:"\u0645\u0642\u0639\u062F \u0634\u0631\u064A\u0643\u0643 \u0641\u0627\u0636\u064A\u060C \u062A\u0644\u0639\u0628 \u0627\u0644\u0646\u0642\u0644\u062A\u064A\u0646")):(f=r||l||a?`\u062F\u0648\u0631 ${rf(s)}`:Ie.inCheck()?"\u0643\u0634 \u0639\u0644\u0649 \u062E\u0635\u0645\u0643":"\u062F\u0648\u0631 \u062E\u0635\u0645\u0643",u&&On(u)&&(h="\u0627\u0636\u063A\u0637 \u0623\u064A \u0645\u0631\u0628\u0639 \u062A\u0623\u0634\u0651\u0631\u0647 \u0644\u0634\u0631\u064A\u0643\u0643")):f=l?`\u0628\u0627\u0646\u062A\u0638\u0627\u0631 \u0627\u0644\u0644\u0627\u0639\u0628\u064A\u0646\u060C ${ei(Bn().filter(w=>Q.seats[w]).length)} \u0645\u0646 \u0664`:a?"\u0645\u0627 \u0628\u062F\u0623\u062A \u0627\u0644\u0644\u0639\u0628\u0629 \u0644\u0644\u062D\u064A\u0646":"\u0628\u0627\u0646\u062A\u0638\u0627\u0631 \u0635\u0627\u062D\u0628\u0643\u2026":f=wn?"\u0646\u0648\u0635\u0651\u0644\u0643 \u0628\u0627\u0644\u062C\u0644\u0633\u0629\u2026":"",i&&Q.on&&Q.ub[t]===hi(Q)&&ma(Q,t)&&(h="\u0646\u0646\u062A\u0638\u0631 \u0645\u0648\u0627\u0641\u0642\u062A\u0647\u0645 \u0639\u0644\u0649 \u0627\u0644\u062A\u0631\u0627\u062C\u0639".replace("\u0645\u0648\u0627\u0641\u0642\u062A\u0647\u0645",l?"\u0645\u0648\u0627\u0641\u0642\u062A\u0647\u0645":"\u0645\u0648\u0627\u0641\u0642\u0629 \u062E\u0635\u0645\u0643")),a&&Q.on&&!e){let w=Bn().map(C=>Q.seats[C]?.id).filter(C=>C&&Wn.get(C)?.mic);h=w.length&&!w.some(wm)?"\u0627\u0644\u0644\u0627\u0639\u0628\u0648\u0646 \u064A\u062A\u0643\u0644\u0645\u0648\u0646 \u062F\u0627\u062E\u0644 \u0641\u0631\u0642\u0647\u0645 \u0627\u0644\u062D\u064A\u0646":"\u0623\u0646\u062A \u0636\u064A\u0641: \u062A\u0634\u0648\u0641 \u0648\u062A\u0633\u0645\u0639 \u0627\u0644\u0644\u0627\u0639\u0628\u064A\u0646"}yi("#status",f),yi("#hint",h),document.body.classList.toggle("mine",o),document.hidden&&o&&(document.title="\u062F\u0648\u0631\u0643: "+Rm);let d=i?i[0]:Q.hw?"a":"b",_=d==="a"?"b":"a",y=w=>Bn().filter(C=>C[0]===w).map(J1).join("");le("#foe img").src=Fe.coins[nr(Q,_)+"k"],Zc("#foeWho",y(_)),Zc("#meWho",l||a?y(d):"");let m=_+"1",g=Q.seats[m]&&!On(m);yi("#foeState",l||a?"":Q.seats[m]?g?"\u0627\u0646\u0642\u0637\u0639\u060C \u0646\u0646\u062A\u0638\u0631 \u0631\u062C\u0648\u0639\u0647":Wn.get(Q.seats[m].id)?.mic?"\u0645\u062A\u0635\u0644\u060C \u0645\u0627\u064A\u0643\u0647 \u0634\u063A\u0651\u0627\u0644":"\u0645\u062A\u0635\u0644\u060C \u0645\u0627\u064A\u0643\u0647 \u0645\u0642\u0641\u0648\u0644":"\u0645\u0627 \u062F\u062E\u0644 \u0644\u0644\u062D\u064A\u0646"),am("#foeCaps",nr(Q,_)),am("#meCaps",nr(Q,d));let x=pf().length+(a?1:0);le("#crowd").hidden=!x,yi("#crowd",`\u0627\u0644\u062D\u0636\u0648\u0631 ${ei(x)}`);let E=!!ke?.micOn,S=le("#mic");S.classList.toggle("on",E),S.setAttribute("aria-pressed",E),S.hidden=!!a,yi("#micLabel",E?"\u0627\u0644\u0645\u0627\u064A\u0643 \u0634\u063A\u0651\u0627\u0644":"\u0634\u063A\u0651\u0644 \u0627\u0644\u0645\u0627\u064A\u0643");let P=ke?ke.scope==="team":l,R=le("#scope");R.hidden=!(l&&i),R.classList.toggle("all",!P),yi("#scope",P?"\u064A\u0633\u0645\u0639\u0643: \u0634\u0631\u064A\u0643\u0643":"\u064A\u0633\u0645\u0639\u0643: \u0627\u0644\u0643\u0644");let p=ke?[...ke.links].filter(([w])=>E||Wn.get(w)?.mic).map(([,w])=>w.mode):[];yi("#voice",ke?.blocked?"":p.includes("relay")?"\u0627\u0644\u0635\u0648\u062A \u0639\u0628\u0631 \u062E\u0627\u062F\u0645 \u0648\u0633\u064A\u0637 (\u062A\u0623\u062E\u064A\u0631 \u0628\u0633\u064A\u0637)":""),le("#hear").hidden=!ke?.blocked;let v=Ea(),T=le("#ask");T.hidden=!v,v&&yi("#askText",v.t),le("#undo").hidden=!Ta()||!!e||We!==null,Am()}var cm;function Ni(i,t=3200){let e=le("#toast");e.textContent=i,e.classList.add("show"),clearTimeout(cm),cm=setTimeout(()=>e.classList.remove("show"),t)}var Me=(i,t,e="")=>`<button id="${i}" class="${e}">${t}</button>`,Wc=()=>`<label class="field"><span>\u0627\u0633\u0645\u0643 (\u0627\u062E\u062A\u064A\u0627\u0631\u064A)</span><input id="nm" maxlength="14" autocomplete="nickname" enterkeyhint="done" value="${Yc(ba)}"></label>`,Qu=(i,t,e,n)=>`<fieldset class="pickone"><legend>${t}</legend><div class="seg" style="--n:${e.length}">${e.map(([s,r])=>`<button role="radio" aria-checked="${n===s}" data-set="${i}" data-v="${s}">${r}</button>`).join("")}</div></fieldset>`,hm=i=>`<div class="teams">${["a","b"].map(t=>`<div><h3><img src="${Fe.coins[nr(Q,t)+"k"]}" alt="">${nr(Q,t)==="w"?"\u0627\u0644\u0641\u0631\u064A\u0642 \u0627\u0644\u0623\u0628\u064A\u0636":"\u0627\u0644\u0641\u0631\u064A\u0642 \u0627\u0644\u0643\u062D\u0644\u064A"}</h3>${Bn().filter(e=>e[0]===t).map(e=>{let n=Q.seats[e],s=!n||i&&!On(e);return i&&s?`<button class="seat" data-seat="${e}" aria-pressed="${sr===e}">${sr===e?"\u0645\u0643\u0627\u0646\u0643":"\u0627\u062C\u0644\u0633 \u0647\u0646\u0627"}</button>`:`<div class="seat taken">${n?Yc(n.nm||(n.id===He?"\u0623\u0646\u062A":"\u0644\u0627\u0639\u0628")):"\u0641\u0627\u0636\u064A"}</div>`}).join("")}</div>`).join("")}</div>`,Q1={home(){let i=hn.get("last"),t=i&&Date.now()-i.t<864e5&&hn.get("room:"+i.room)?.S,e=!1;try{e=zc(t)&&t.on&&!Gc(t,Li(t.m,t.rule))}catch{}return`<h1 aria-label="\u0634\u0637\u0631\u0646\u062C Chess">\u0634\u0637\u0631\u0646\u0640\u062C <span lang="en" dir="ltr">Chess</span></h1><p>\u0644\u0627\u0639\u0628 \u0636\u062F \u0644\u0627\u0639\u0628 \u0623\u0648 \u0641\u0631\u064A\u0642\u064A\u0646\u060C \u0628\u0631\u0627\u0628\u0637 \u0648\u0627\u062D\u062F\u060C \u0648\u062A\u062A\u0643\u0644\u0645\u0648\u0646 \u0648\u0623\u0646\u062A\u0645 \u062A\u0644\u0639\u0628\u0648\u0646.</p><div class="row">${Me("setup","\u0627\u0628\u062F\u0623 \u062C\u0644\u0633\u0629","main")}${e?Me("resume","\u0627\u0631\u062C\u0639 \u0644\u062C\u0644\u0633\u062A\u0643"):Me("guide","\u062A\u0639\u0631\u0651\u0641 \u0639\u0644\u0649 \u0627\u0644\u0642\u0637\u0639")}</div>${K1()?"":`<div class="row slim">${Me("install","\u062D\u0645\u0651\u0644 \u0627\u0644\u0644\u0639\u0628\u0629 \u0639\u0644\u0649 \u062C\u0647\u0627\u0632\u0643")}</div>`}`},setup:()=>`<h2>\u062C\u0647\u0651\u0632 \u0627\u0644\u062C\u0644\u0633\u0629</h2>${Qu("mode","\u0627\u0644\u0644\u0627\u0639\u0628\u0648\u0646",[[1,"\u0644\u0627\u0639\u0628 \u0644\u0643\u0644 \u0641\u0631\u064A\u0642"],[2,"\u0644\u0627\u0639\u0628\u0627\u0646 \u0644\u0643\u0644 \u0641\u0631\u064A\u0642"]],Cs.mode)}${Qu("rule","\u0627\u0644\u0642\u0627\u0646\u0648\u0646",[["free","\u062D\u0631"],["std","\u0631\u0633\u0645\u064A"]],Cs.rule)}<p class="sub">${Cs.rule==="std"?"\u0645\u0627 \u062A\u0642\u062F\u0631 \u062A\u062A\u0631\u0643 \u0645\u0644\u0643\u0643 \u0645\u0647\u062F\u062F\u060C \u0645\u062B\u0644 \u0627\u0644\u0634\u0637\u0631\u0646\u062C \u0627\u0644\u0645\u0639\u0631\u0648\u0641.":"\u062D\u0631\u0651\u0643 \u0632\u064A \u0645\u0627 \u062A\u0628\u064A. \u0648\u0644\u0648 \u062A\u0631\u0643\u062A \u0645\u0644\u0643\u0643 \u0645\u0647\u062F\u062F \u0645\u0645\u0643\u0646 \u064A\u0646\u0623\u0643\u0644."}</p>${Qu("clock","\u0627\u0644\u0648\u0642\u062A \u0644\u0643\u0644 \u0641\u0631\u064A\u0642",[[0,"\u0628\u062F\u0648\u0646"],[5,"\u0665 \u062F\u0642\u0627\u064A\u0642"],[10,"\u0661\u0660 \u062F\u0642\u0627\u064A\u0642"],[20,"\u0662\u0660 \u062F\u0642\u064A\u0642\u0629"]],Cs.clock)}${Wc()}<div class="row">${Me("new","\u0627\u0641\u062A\u062D \u0627\u0644\u062C\u0644\u0633\u0629","main")}${Me("home","\u0631\u062C\u0648\u0639")}</div>`,install:()=>`<h2>\u062D\u0645\u0651\u0644 \u0627\u0644\u0644\u0639\u0628\u0629 \u0639\u0644\u0649 \u062C\u0647\u0627\u0632\u0643</h2><p>${Z1()}</p><div class="row">${Me("close","\u0631\u062C\u0648\u0639")}</div>`,invite(){let i=!Ma(),t=_m()&&!Q.on&&en()&&(On("b1")||On("b2")),e=(n,s)=>`<div class="row">${Me("share"+n,"\u0623\u0631\u0633\u0644",s)}${Me("copy"+n,"\u0627\u0646\u0633\u062E")}${Me("qr"+n,"QR","slimb")}</div>`;return`<h2>${i?en()?"\u0623\u0631\u0633\u0644 \u0627\u0644\u0631\u0627\u0628\u0637 \u0644\u0644\u0627\u0639\u0628\u064A\u0646":"\u0623\u0631\u0633\u0644 \u0627\u0644\u0631\u0627\u0628\u0637 \u0644\u062E\u0635\u0645\u0643":"\u0627\u062F\u0639\u064F \u0636\u064A\u0648\u0641 \u064A\u062D\u0636\u0631\u0648\u0646"}</h2><p class="sub">${lm(Q)}</p>${en()?hm(!1):""}
    ${i?`<div class="inv"><b>${en()?"\u0631\u0627\u0628\u0637 \u0627\u0644\u0644\u0627\u0639\u0628\u064A\u0646":"\u0631\u0627\u0628\u0637 \u062E\u0635\u0645\u0643"}</b><span>${en()?"\u0643\u0644 \u0648\u0627\u062D\u062F \u064A\u062E\u062A\u0627\u0631 \u0641\u0631\u064A\u0642\u0647":"\u0623\u0648\u0644 \u0648\u0627\u062D\u062F \u064A\u0641\u062A\u062D\u0647 \u064A\u0644\u0639\u0628 \u0636\u062F\u0643"}</span>${e("P","main")}</div>`:""}
    <div class="inv"><b>\u0631\u0627\u0628\u0637 \u0627\u0644\u0636\u064A\u0648\u0641</b><span>\u064A\u0634\u0648\u0641\u0648\u0646 \u0627\u0644\u0644\u0639\u0628 \u0648\u064A\u0633\u0645\u0639\u0648\u0646\u0643\u0645\u060C \u0648\u0645\u0627 \u064A\u062D\u0631\u0643\u0648\u0646 \u0627\u0644\u0642\u0637\u0639</span>${e("G",i?"":"main")}</div>
    ${t?`<div class="row slim">${Me("startNow","\u0627\u0628\u062F\u0623 \u0628\u0627\u0644\u0644\u0627\u0639\u0628\u064A\u0646 \u0627\u0644\u0645\u0648\u062C\u0648\u062F\u064A\u0646")}</div>`:""}${Q.on||Vn?`<div class="row slim">${Me("close","\u0631\u062C\u0648\u0639 \u0644\u0644\u0639\u0628\u0629")}</div>`:""}`},qr:()=>`<h2>${Jc==="P"?"\u0631\u0627\u0628\u0637 \u0627\u0644\u0644\u0627\u0639\u0628\u064A\u0646":"\u0631\u0627\u0628\u0637 \u0627\u0644\u0636\u064A\u0648\u0641"}</h2><p class="sub">\u064A\u0648\u062C\u0651\u0647 \u0643\u0627\u0645\u064A\u0631\u0627 \u062C\u0648\u0627\u0644\u0647 \u0639\u0644\u0649 \u0627\u0644\u0631\u0645\u0632 \u0648\u062A\u0641\u062A\u062D \u0627\u0644\u0644\u0639\u0628\u0629 \u0639\u0646\u062F\u0647.</p><div class="qr">${j1(Jc==="P"?of():af())}</div><div class="row">${Me("close","\u0631\u062C\u0648\u0639","main")}</div>`,tips:()=>`<h2>\u0642\u0628\u0644 \u0645\u0627 \u062A\u0628\u062F\u0623</h2><ol class="tips"><li><b>\u062D\u0631\u0651\u0643:</b> \u0627\u0636\u063A\u0637 \u0627\u0644\u0642\u0637\u0639\u0629 \u0648\u062A\u0637\u0644\u0639 \u0644\u0643 \u0623\u0633\u0647\u0645 \u062D\u0631\u0643\u062A\u0647\u0627\u060C \u062B\u0645 \u0627\u0636\u063A\u0637 \u0627\u0644\u0645\u0631\u0628\u0639. \u0623\u0648 \u0627\u0633\u062D\u0628\u0647\u0627 \u0628\u0625\u0635\u0628\u0639\u0643.</li><li><b>\u0627\u0644\u0637\u0627\u0648\u0644\u0629:</b> \u0627\u0633\u062D\u0628 \u0645\u0646 \u062E\u0627\u0631\u062C \u0627\u0644\u0642\u0637\u0639 \u062A\u0644\u0641\u0651\u0647\u0627\u060C \u0648\u0625\u0630\u0627 \u062A\u062D\u0631\u0651\u0643\u062A \u064A\u0637\u0644\u0639 \u0632\u0631 <i class="rs"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12a8 8 0 1 0 2.6-5.9"/><path d="M4 4v4.6h4.6"/></svg></i> \u0641\u064A \u0632\u0627\u0648\u064A\u0629 \u0627\u0644\u0634\u0627\u0634\u0629 \u064A\u0631\u062C\u0651\u0639\u0647\u0627.</li><li><b>\u0645\u0646 \u0641\u0648\u0642:</b> \u0632\u0631 \u064A\u0642\u0644\u0628 \u0627\u0644\u0642\u0637\u0639 \u0644\u0623\u0642\u0631\u0627\u0635 \u0643\u0628\u064A\u0631\u0629 \u0648\u0627\u0636\u062D\u0629.</li><li><b>\u063A\u0644\u0637\u062A\u061F</b> \u0627\u0636\u063A\u0637 \xAB\u062A\u0631\u0627\u062C\u0639\xBB \u0648\u064A\u0646\u062A\u0638\u0631 \u0645\u0648\u0627\u0641\u0642\u0629 ${en()?"\u0627\u0644\u0641\u0631\u064A\u0642 \u0627\u0644\u062B\u0627\u0646\u064A":"\u062E\u0635\u0645\u0643"}.</li>${en()?"<li><b>\u0634\u0631\u064A\u0643\u0643:</b> \u0635\u0648\u062A\u0643 \u064A\u0648\u0635\u0644\u0647 \u0644\u062D\u0627\u0644\u0647\u060C \u0648\u0632\u0631 \xAB\u064A\u0633\u0645\u0639\u0643\xBB \u064A\u062E\u0644\u064A\u0647 \u0644\u0644\u0643\u0644. \u0648\u0644\u0645\u0627 \u064A\u0643\u0648\u0646 \u0627\u0644\u062F\u0648\u0631 \u0645\u0648 \u0644\u0643\u060C \u0627\u0636\u063A\u0637 \u0623\u064A \u0645\u0631\u0628\u0639 \u062A\u0623\u0634\u0651\u0631\u0647 \u0644\u0647.</li>":""}</ol><div class="row">${Me("tipsOk","\u0641\u0647\u0645\u062A\u060C \u0646\u0644\u0639\u0628","main")}</div>`,review:()=>`<div class="rvTop"><b id="rvLine"></b>${Me("rvClose","\u0631\u062C\u0648\u0639","slimb")}</div><div id="rvList" class="rvList"></div><div class="row slim rvCtl">${Me("rvPrev","\u0627\u0644\u0633\u0627\u0628\u0642")}${Me("rvGo",jr?"\u0648\u0642\u0651\u0641":"\u0634\u063A\u0651\u0644","main")}${Me("rvNext","\u0627\u0644\u062A\u0627\u0644\u064A")}</div>`,join(){let i=Bn().some(On);return Ma()&&Bn().every(On)?`<h2>\u0627\u0644\u0645\u0642\u0627\u0639\u062F \u0645\u0643\u062A\u0645\u0644\u0629</h2><p>\u062A\u0642\u062F\u0631 \u062A\u062D\u0636\u0631 \u0643\u0636\u064A\u0641: \u062A\u0634\u0648\u0641 \u0627\u0644\u0644\u0639\u0628 \u0648\u062A\u0633\u0645\u0639 \u0627\u0644\u0644\u0627\u0639\u0628\u064A\u0646.</p>${Wc()}<div class="row">${Me("asGuest","\u0627\u062F\u062E\u0644 \u0643\u0636\u064A\u0641","main")}${Me("mine","\u0627\u0628\u062F\u0623 \u062C\u0644\u0633\u0629 \u062C\u062F\u064A\u062F\u0629")}</div>`:(en()&&(!sr||On(sr))&&(sr=Bn().find(e=>!On(e))??null),`<h2>\u0635\u0627\u062D\u0628\u0643 \u064A\u062F\u0639\u0648\u0643 \u0644\u0644\u0639\u0628</h2>${i?`<p class="sub">${lm(Q)}</p>`:""}${en()?hm(!0):`<p>${i?"\u0647\u0648 \u064A\u0646\u062A\u0638\u0631\u0643 \u0639\u0644\u0649 \u0627\u0644\u0631\u0642\u0639\u0629.":"\u0627\u062F\u062E\u0644\u060C \u0648\u062A\u0628\u062F\u0623 \u0627\u0644\u0644\u0639\u0628\u0629 \u0623\u0648\u0644 \u0645\u0627 \u064A\u0643\u0648\u0646 \u0635\u0627\u062D\u0628\u0643 \u0641\u0627\u062A\u062D \u0627\u0644\u0635\u0641\u062D\u0629."}</p>`}${Wc()}<div class="row">${Me("inMic",en()?"\u0627\u062F\u062E\u0644 \u0648\u0643\u0644\u0651\u0645\u0647\u0645":"\u0627\u062F\u062E\u0644 \u0648\u0643\u0644\u0651\u0645\u0647","main")}${Me("inQuiet","\u0627\u062F\u062E\u0644 \u0628\u062F\u0648\u0646 \u0645\u0627\u064A\u0643")}</div>`)},guest:()=>`<h2>\u0623\u0646\u062A \u0645\u062F\u0639\u0648 \u0644\u062D\u0636\u0648\u0631 \u0627\u0644\u0645\u0628\u0627\u0631\u0627\u0629</h2><p>\u062A\u0634\u0648\u0641 \u0627\u0644\u0644\u0639\u0628 \u0648\u062A\u0633\u0645\u0639 \u0627\u0644\u0644\u0627\u0639\u0628\u064A\u0646. \u0645\u0627\u064A\u0643\u0643 \u064A\u0628\u0642\u0649 \u0645\u0642\u0641\u0648\u0644.</p>${Wc()}<div class="row">${Me("inGuest","\u0627\u062F\u062E\u0644 \u0648\u0627\u062D\u0636\u0631","main")}</div>`,promo(){let i=_n();return`<h2>\u0631\u0642\u0650\u0651 \u0627\u0644\u062C\u0646\u062F\u064A \u0625\u0644\u0649</h2><div class="pick">${["q","r","b","n"].map(t=>`<button data-promo="${t}"><img src="${Fe.thumbs[i+t]}" alt=""><span>${Ji[t]}</span></button>`).join("")}</div>`},guide(){let i=_n()??"w";return`<h2>\u0627\u0644\u0642\u0637\u0639</h2><ul class="guide">${"kqrbnp".split("").map(t=>`<li><img src="${Fe.thumbs[i+t]}" alt=""><img class="coin" src="${Fe.coins[i+t]}" alt=""><div><b>${Ji[t]}</b><span>${Pm[t]}</span></div></li>`).join("")}</ul><div class="row">${Me("close","\u0631\u062C\u0648\u0639")}</div>`},menu(){let i=_n(),t=io()&&i;return`<h2>\u062E\u064A\u0627\u0631\u0627\u062A</h2><div class="list">${Me("invite","\u0627\u062F\u0639\u064F \u0636\u064A\u0648\u0641"+(Ma()?"":" \u0623\u0648 \u0644\u0627\u0639\u0628\u064A\u0646"))}${Me("tips","\u0643\u064A\u0641 \u0623\u0644\u0639\u0628")}${Me("guide","\u062F\u0644\u064A\u0644 \u0627\u0644\u0642\u0637\u0639")}${Q.m.length?Me("review","\u0633\u062C\u0644 \u0627\u0644\u0646\u0642\u0644\u0627\u062A \u0648\u0625\u0639\u0627\u062F\u062A\u0647\u0627"):""}${t?(Ta()?Me("askUndo","\u0627\u0637\u0644\u0628 \u062A\u0631\u0627\u062C\u0639"):"")+Me("offer",Q.d[i]===hi(Q)?"\u0623\u0631\u0633\u0644\u062A \u0639\u0631\u0636 \u0627\u0644\u062A\u0639\u0627\u062F\u0644":"\u0627\u0639\u0631\u0636 \u0627\u0644\u062A\u0639\u0627\u062F\u0644")+Me("quit",Kr?"\u0645\u062A\u0623\u0643\u062F\u061F \u0627\u0636\u063A\u0637 \u0645\u0631\u0629 \u062B\u0627\u0646\u064A\u0629 \u0644\u0644\u0627\u0646\u0633\u062D\u0627\u0628":en()?"\u0627\u0646\u0633\u062D\u0627\u0628 \u0627\u0644\u0641\u0631\u064A\u0642":"\u0627\u0646\u0633\u062D\u0628","danger"):""}${Me("close","\u0631\u062C\u0648\u0639 \u0644\u0644\u0639\u0628\u0629")}</div>`},end(){let i=ni();if(!i)return"";let t=Is(),e=_n(),n=en(),s=Ju(Q,Ie),[r,o]=t==="b"?[s[1],s[0]]:s,a=Q.n>1&&t?` \u0627\u0644\u0645\u062C\u0645\u0648\u0639 \u0628\u0639\u062F ${Q.n===2?"\u0644\u0639\u0628\u062A\u064A\u0646":ei(Q.n)+(Q.n>10?" \u0644\u0639\u0628\u0629":" \u0623\u0644\u0639\u0627\u0628")}: ${n?"\u0641\u0631\u064A\u0642\u0643":"\u0623\u0646\u062A"} ${ei(r)}\u060C ${n?"\u0627\u0644\u062B\u0627\u0646\u064A":"\u062E\u0635\u0645\u0643"} ${ei(o)}${s[2]?`\u060C \u062A\u0639\u0627\u062F\u0644 ${ei(s[2])}`:""}.`:"",l=i.win?e?i.win===e?n?"\u0641\u0627\u0632 \u0641\u0631\u064A\u0642\u0643":"\u0641\u0632\u062A":n?"\u0641\u0627\u0632 \u0627\u0644\u0641\u0631\u064A\u0642 \u0627\u0644\u062B\u0627\u0646\u064A":"\u0641\u0627\u0632 \u062E\u0635\u0645\u0643":i.win==="w"?"\u0641\u0627\u0632 \u0627\u0644\u0623\u0628\u064A\u0636":"\u0641\u0627\u0632 \u0627\u0644\u0643\u062D\u0644\u064A":"\u062A\u0639\u0627\u062F\u0644",c=i.why==="resign"&&e?i.win===e?n?"\u0627\u0644\u0641\u0631\u064A\u0642 \u0627\u0644\u062B\u0627\u0646\u064A \u0627\u0646\u0633\u062D\u0628.":"\u062E\u0635\u0645\u0643 \u0627\u0646\u0633\u062D\u0628.":"\u0627\u0646\u0633\u062D\u0628\u062A\u0645 \u0645\u0646 \u0627\u0644\u0644\u0639\u0628\u0629.".replace("\u0627\u0646\u0633\u062D\u0628\u062A\u0645",n?"\u0627\u0646\u0633\u062D\u0628\u062A\u0645":"\u0627\u0646\u0633\u062D\u0628\u062A"):Cm[i.why]+".",u=Ea();return`<h2>${l}</h2><p>${c}${a}</p>${u?`<div class="inv"><b>${u.t}</b><div class="row">${Me("okAsk","\u0648\u0627\u0641\u0642","main")}${Me("noAsk","\u0627\u0631\u0641\u0636")}</div></div>`:""}${t?`<div class="row">${Me("again",Q.re[t]?"\u0628\u0627\u0646\u062A\u0638\u0627\u0631 \u0645\u0648\u0627\u0641\u0642\u0629 \u0627\u0644\u0637\u0631\u0641 \u0627\u0644\u062B\u0627\u0646\u064A\u2026":Q.re[t==="a"?"b":"a"]?"\u064A\u0628\u0648\u0646 \u0644\u0639\u0628\u0629 \u062B\u0627\u0646\u064A\u0629\u060C \u0627\u0628\u062F\u0623":"\u0644\u0639\u0628\u0629 \u062B\u0627\u0646\u064A\u0629","main")}${Me("review","\u0623\u0639\u062F \u0627\u0644\u0645\u0628\u0627\u0631\u0627\u0629")}</div><div class="row slim">${Ta()?Me("askUndo","\u0627\u0637\u0644\u0628 \u062A\u0631\u0627\u062C\u0639"):""}${Me("close","\u0634\u0641 \u0627\u0644\u0631\u0642\u0639\u0629")}</div>`:`<div class="row">${Me("review","\u0623\u0639\u062F \u0627\u0644\u0645\u0628\u0627\u0631\u0627\u0629","main")}${Me("close","\u0634\u0641 \u0627\u0644\u0631\u0642\u0639\u0629")}</div>`}`}},uf=["home","setup","join","guest"],Jc="P";function j1(i){let t=em(0,"M");t.addData(i),t.make();let e=t.getModuleCount(),n="";for(let s=0;s<e;s++)for(let r=0;r<e;r++)t.isDark(s,r)&&(n+=`M${r} ${s}h1v1h-1z`);return`<svg viewBox="-3 -3 ${e+6} ${e+6}" role="img" aria-label="\u0631\u0645\u0632 QR \u0644\u0644\u0631\u0627\u0628\u0637" shape-rendering="crispEdges"><rect x="-3" y="-3" width="${e+6}" height="${e+6}" fill="#fff"/><path d="${n}" fill="#12302b"/></svg>`}var um=i=>i.castle?"\u062A\u0628\u064A\u064A\u062A":`${Ji[i.t]}${i.x?` \u0623\u0643\u0644 ${Ji[i.x]}`:""}${i.p?` \u0648\u0635\u0627\u0631 ${Ji[i.p]}`:""}`;function Sa(){let i=Ie.log;Zc("#rvList",i.map((e,n)=>`<button data-rv="${n+1}"><i>${ei(n+1)}</i><img src="${Fe.coins[e.c+e.t]}" alt=""><span>${um(e)}${e.check?"\u060C \u0643\u0634":""}</span></button>`).join("")),document.querySelectorAll("#rvList button").forEach((e,n)=>e.setAttribute("aria-current",n+1===We)),le("#rvList [aria-current=true]")?.scrollIntoView({block:"nearest"});let t=i[We-1];yi("#rvLine",We?`\u0627\u0644\u0646\u0642\u0644\u0629 ${ei(We)} \u0645\u0646 ${ei(i.length)}: ${um(t)}`:"\u0628\u062F\u0627\u064A\u0629 \u0627\u0644\u0645\u0628\u0627\u0631\u0627\u0629"),yi("#rvGo",jr?"\u0648\u0642\u0651\u0641":"\u0634\u063A\u0651\u0644")}function ir(i,t=!0){We=Math.max(0,Math.min(Q.m.length,i));let e=Li(Q.m.slice(0,We),Q.rule),n=Q.m[We-1];Fe.place(eh(e),{animate:t}),Fe.mark({last:n?[n.slice(0,2),n.slice(2,4)]:[]}),Sa()}function Jr(){clearInterval(jr),jr=null}function tM(){We!==null&&(Jr(),We=null,Fe.place(eh(Ie)),Qr())}function Se(i,t){Ne==="review"&&i!=="review"&&(Ne=null,tM());let e=le("#sheet"),n=le("#sheetIn"),s=i?Q1[i]():"";if(t&&Ne===i){let r=le("#nm"),o=r?.value,a=document.activeElement===r&&r,l=a&&r.selectionStart;if(n._h===s)return;if(n._h=s,n.innerHTML=s,r&&le("#nm")&&(le("#nm").value=o,a)){le("#nm").focus();try{le("#nm").setSelectionRange(l,l)}catch{}}return to()}Ne=i,document.body.classList.toggle("home",uf.includes(i)),e.classList.toggle("open",!!i),e.dataset.k=i??"",i&&(n._h=s,n.innerHTML=s,n.scrollTop=0),le("#hud").inert=uf.includes(i),to()}var fm="";function to(){let i=innerWidth,t=innerHeight,e=i>t,n=document.body.classList.contains("home"),s=Ne?le("#sheet").offsetHeight:0,r;if(e){let a=le("#hud").offsetWidth||300;r=n?{t:20,b:20,l:20,r:Math.min(i*.4,460)}:{t:16,b:16,l:16,r:(["end","invite","review"].includes(Ne)?le("#sheet").offsetWidth:a)+16}}else r={t:n?30:le("#foe").offsetHeight+20,b:Math.max(le("#dock").offsetHeight+16,[...uf,"invite","review"].includes(Ne)?Math.min(s,t*.62)+10:0),l:2,r:2};let o=JSON.stringify(r);o!==fm&&(fm=o,Fe.setInset(r)),document.documentElement.style.setProperty("--dock",(e?0:le("#dock").offsetHeight)+"px"),document.documentElement.style.setProperty("--foe",le("#foe").offsetHeight+"px")}addEventListener("resize",()=>setTimeout(to,30));new ResizeObserver(()=>to()).observe(le("#dock"));new ResizeObserver(()=>to()).observe(le("#foe"));async function ff(i){try{await navigator.clipboard.writeText(i)}catch{let t=Object.assign(document.createElement("textarea"),{value:i});document.body.append(t),t.select(),document.execCommand("copy"),t.remove()}Ni("\u0627\u0646\u062A\u0633\u062E \u0627\u0644\u0631\u0627\u0628\u0637")}async function dm(i){if(navigator.share)try{await navigator.share({url:i})}catch(t){t.name!=="AbortError"&&ff(i)}else open("https://wa.me/?text="+encodeURIComponent(i),"_blank","noopener")}var Im=null,pm=()=>{Im=Vn,Vn="invite",Se("qr")},Ls={setup(){Se("setup")},home(){$c(),Se("home")},new(){$c(),hn.set("opt",Cs),Em("p",!0)},resume(){location.hash=hn.get("last").room,location.reload()},mine(){history.replaceState(null,"",location.pathname),location.reload()},guide(){Vn=Ne,Se("guide")},invite(){Vn="menu",Se("invite")},close(){let i=Vn==="menu"&&Ne==="invite"?null:Vn;Vn=Ne==="qr"?Im:null,Se(i)},async install(){if(!Zr)return $c(),Vn=Ne,Se("install");let i=Zr;Zr=null,i.prompt(),(await i.userChoice).outcome!=="accepted"&&(Zr=i),Ne==="home"&&Se("home")},shareP:()=>dm(of()),copyP:()=>ff(of()),shareG:()=>dm(af()),copyG:()=>ff(af()),qrP(){Jc="P",pm()},qrG(){Jc="G",pm()},tips(){Vn=null,Se("tips")},tipsOk(){hn.set("seen",1),Se(null),Si()},review(){Vn=null,We=Q.m.length,Se("review"),ni()?(ir(0),Ls.rvGo()):ir(We)},rvClose(){Se(ni()&&un()?"end":null)},rvPrev(){Jr(),ir(We-1)},rvNext(){Jr(),ir(We+1)},rvGo(){if(jr)return Jr(),Sa();We>=Q.m.length&&ir(0),jr=setInterval(()=>{if(We>=Q.m.length)return Jr(),Sa();ir(We+1)},1500),Sa()},askUndo(){if(!Ta())return;let i=_n();Q={...Q,ub:{...Q.ub,[i]:hi(Q)}},Ne&&Se(null),Ni("\u0637\u0644\u0628\u0646\u0627 \u0627\u0644\u062A\u0631\u0627\u062C\u0639. \u0646\u0646\u062A\u0638\u0631 \u0627\u0644\u0645\u0648\u0627\u0641\u0642\u0629"),ui(!0)},okAsk(){let i=Ea();if(i){if(i.w==="draw")return Ls.offer();Q=Zp(Q,i.f),Ne==="end"&&Se(null),ui(!0)}},noAsk(){let i=Ea();i&&(tf.add(i.w+i.k),wn.send("n",{c:i.f,key:i.k,w:i.w},"n"),Ne==="end"&&Se("end",!0),Si())},startNow(){lf({},!0)},inMic:()=>Vc(!0),inQuiet:()=>Vc(!1),inGuest:()=>Vc(!1),asGuest(){Ps="v",Vc(!1)},offer(){let i=_n();Q.d[i]!==hi(Q)&&(Q={...Q,d:{...Q.d,[i]:hi(Q)}},Se(null),ni()||Ni("\u0623\u0631\u0633\u0644\u0646\u0627 \u0639\u0631\u0636 \u0627\u0644\u062A\u0639\u0627\u062F\u0644"),ui(!0))},quit(){if(!Kr){Kr=!0,Se("menu",!0),setTimeout(()=>{Kr=!1,Ne==="menu"&&Se("menu",!0)},4e3);return}Kr=!1,Q={...Q,e:{r:"resign",by:_n()}},Se(null),ui(!0)},again(){Q={...Q,re:{...Q.re,[Is()]:1}},ui(!0),Ne==="end"&&Se("end",!0)}};le("#sheet").addEventListener("click",i=>{let t=i.target.closest("button");if(t){if(Gn.unlock(),ke?.unlock(),t.dataset.promo){let e=wa;wa=null,Se(null),e&&Di()&&gf(e.from+e.to+t.dataset.promo);return}if(t.dataset.set){let e=t.dataset.v;return Cs={...Cs,[t.dataset.set]:t.dataset.set==="rule"?e:+e},Se("setup",!0)}if(t.dataset.rv)return Jr(),ir(+t.dataset.rv);if(t.dataset.seat)return sr=t.dataset.seat,Se("join",!0);Ls[t.id]?.()}});le("#sheet").addEventListener("keydown",i=>{i.key==="Enter"&&i.target.id==="nm"&&(i.preventDefault(),i.target.blur())});le("#mic").onclick=()=>bm(!ke?.micOn);le("#flip").onclick=()=>{Fe.setTop(!Fe.view.top),hn.set("top",Fe.view.top)};le("#reset").onclick=()=>Fe.resetView();le("#crowd").onclick=()=>{Vn="menu",Se("invite")};le("#menu").onclick=()=>{Vn=null,Kr=!1,Se(Ne==="menu"?null:ni()?"end":!Q.on&&un()?"invite":"menu")};le("#undo").onclick=()=>Ls.askUndo();le("#scope").onclick=()=>{xf=!0,Aa().setScope(ke.scope==="team"?"all":"team"),Ni(ke.scope==="team"?"\u0635\u0648\u062A\u0643 \u0627\u0644\u062D\u064A\u0646 \u064A\u0648\u0635\u0644 \u0644\u0634\u0631\u064A\u0643\u0643 \u0641\u0642\u0637":"\u0627\u0644\u062D\u064A\u0646 \u064A\u0633\u0645\u0639\u0643 \u0627\u0644\u0643\u0644\u060C \u0648\u0645\u0639\u0647\u0645 \u0627\u0644\u0636\u064A\u0648\u0641"),Si(),ts(!0)};le("#hear").onclick=()=>{ke?.unlock(),Si()};le("#yes").onclick=()=>Ls.okAsk();le("#no").onclick=()=>Ls.noAsk();addEventListener("keydown",i=>{i.key==="Escape"&&["menu","guide","promo","install","qr","review"].includes(Ne)&&(wa=null,Ne==="review"?Ls.rvClose():Ls.close())});var Lm=()=>{let i=location.hash.match(/^#(g-)?([2-9a-hjkmnp-z]{8,16})$/);return i&&{room:i[2],k:i[1]?"v":"p"}},ju=Lm();Fe.view.top=!!hn.get("top");Fe.setSide("w",!0);Fe.place(eh(Ie),{animate:!1});ya="1:0:";ju?(cn=ju.room,Xc="w",Em(ju.k)):(Fe.scenicView(),Se("home"));Fe.start();document.body.classList.add("ready");F1();document.fonts?.ready.then(to);window.__game={boss:gm,request:Ea,canUndo:Ta,timeLeft:sf,get rv(){return We},get T(){return Mi},get S(){return Q},get G(){return Ie},stage:Fe,peers:Wn,get links(){return jc},commit:gf,mySeat:un,myColor:_n,canMove:Di,guests:pf,get me(){return He}};})();
