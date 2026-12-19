(()=>{var dp=0,Bu=1,fp=2;var cr=1,pp=2,ao=3,zs=0,Tn=1,hn=2,hr=0,lo=1,Ou=2,zu=3,ku=4,mp=5;var ur=100,gp=101,xp=102,yp=103,_p=104,Mp=200,vp=201,bp=202,Sp=203,Hu=204,Gu=205,Ep=206,wp=207,Tp=208,Ap=209,Rp=210,Cp=211,Ip=212,Pp=213,Lp=214,Il=0,Pl=1,Ll=2,Yr=3,Dl=4,Nl=5,Ul=6,Fl=7,_a=0,Dp=1,Np=2,qi=0,Vu=1,Wu=2,Xu=3,Ma=4,qu=5,Yu=6,$u=7;var Zu=300,dr=301,co=302,cc=303,hc=304,sr=1e3,ki=1001,Bl=1002,vn=1003,Up=1004;var va=1005;var Gn=1006,uc=1007;var hs=1008;var Jn=1009,Ju=1010,Ku=1011,ho=1012,dc=1013,Ci=1014,fi=1015,Ii=1016,fc=1017,pc=1018,fr=1020,ju=35902,Qu=35899,td=1021,ed=1022,Pi=1023,os=1026,us=1027,mc=1028,gc=1029,ks=1030,xc=1031;var yc=1033,ba=33776,Sa=33777,Ea=33778,wa=33779,_c=35840,Mc=35841,vc=35842,bc=35843,Sc=36196,Ec=37492,wc=37496,Tc=37488,Ac=37489,Ta=37490,Rc=37491,Cc=37808,Ic=37809,Pc=37810,Lc=37811,Dc=37812,Nc=37813,Uc=37814,Fc=37815,Bc=37816,Oc=37817,zc=37818,kc=37819,Hc=37820,Gc=37821,Vc=36492,Wc=36494,Xc=36495,qc=36283,Yc=36284,Aa=36285,$c=36286;var ko=2300,Ol=2301,Rl=2302,Su=2303,Eu=2400,wu=2401,Tu=2402;var Fp=3200;var Ra=0,Bp=1,ds="",si="srgb",Ho="srgb-linear",Go="linear",Be="srgb";var Cl=7680;var Op=519,zp=512,kp=513,Hp=514,nd=515,Gp=516,Vp=517,id=518,sd=519,Wp=35044,rd=35048;var od="300 es",di=2e3,$r=2001;function yg(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function _g(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Vo(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Xp(){let i=Vo("canvas");return i.style.display="block",i}var Df={},Zr=null;function ad(...i){let t="THREE."+i.shift();Zr?Zr("log",t,...i):console.log(t,...i)}function qp(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Zt(...i){i=qp(i);let t="THREE."+i.shift();if(Zr)Zr("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Kt(...i){i=qp(i);let t="THREE."+i.shift();if(Zr)Zr("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Bo(...i){let t=i.join(" ");t in Df||(Df[t]=!0,Zt(...i))}function Yp(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var $p={[Il]:Il,[Ll]:Ul,[Dl]:Dl,[Yr]:Nl,[Pl]:Pl,[Ul]:Ll,[Fl]:Fl,[Nl]:Yr},Hi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},Pn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var jh=Math.PI/180,Wo=180/Math.PI;function uo(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Pn[i&255]+Pn[i>>8&255]+Pn[i>>16&255]+Pn[i>>24&255]+"-"+Pn[t&255]+Pn[t>>8&255]+"-"+Pn[t>>16&15|64]+Pn[t>>24&255]+"-"+Pn[e&63|128]+Pn[e>>8&255]+"-"+Pn[e>>16&255]+Pn[e>>24&255]+Pn[n&255]+Pn[n>>8&255]+Pn[n>>16&255]+Pn[n>>24&255]).toLowerCase()}function ye(i,t,e){return Math.max(t,Math.min(e,i))}function Mg(i,t){return(i%t+t)%t}function Qh(i,t,e){return(1-e)*i+e*t}function Zp(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function ld(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function vg(i,t){if(t.constructor===Float32Array)return i;let e=ld(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function bg(i,t){if(t.constructor===Float32Array)return i;let e=ld(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var pd=class pd{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ye(this.x,t.x,e.x),this.y=ye(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ye(this.x,t,e),this.y=ye(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ye(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ye(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};pd.prototype.isVector2=!0;var _t=pd,wn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],d=r[o+0],p=r[o+1],f=r[o+2],x=r[o+3];if(u!==x||l!==d||c!==p||h!==f){let m=l*d+c*p+h*f+u*x;m<0&&(d=-d,p=-p,f=-f,x=-x,m=-m);let g=1-a;if(m<.9995){let _=Math.acos(m),v=Math.sin(_);g=Math.sin(g*_)/v,a=Math.sin(a*_)/v,l=l*g+d*a,c=c*g+p*a,h=h*g+f*a,u=u*g+x*a}else{l=l*g+d*a,c=c*g+p*a,h=h*g+f*a,u=u*g+x*a;let _=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=_,c*=_,h*=_,u*=_}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[o],d=r[o+1],p=r[o+2],f=r[o+3];return t[e]=a*f+h*u+l*p-c*d,t[e+1]=l*f+h*d+c*u-a*p,t[e+2]=c*f+h*p+a*d-l*u,t[e+3]=h*f-a*u-l*d-c*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),u=a(r/2),d=l(n/2),p=l(s/2),f=l(r/2);switch(o){case"XYZ":this._x=d*h*u+c*p*f,this._y=c*p*u-d*h*f,this._z=c*h*f+d*p*u,this._w=c*h*u-d*p*f;break;case"YXZ":this._x=d*h*u+c*p*f,this._y=c*p*u-d*h*f,this._z=c*h*f-d*p*u,this._w=c*h*u+d*p*f;break;case"ZXY":this._x=d*h*u-c*p*f,this._y=c*p*u+d*h*f,this._z=c*h*f+d*p*u,this._w=c*h*u-d*p*f;break;case"ZYX":this._x=d*h*u-c*p*f,this._y=c*p*u+d*h*f,this._z=c*h*f-d*p*u,this._w=c*h*u+d*p*f;break;case"YZX":this._x=d*h*u+c*p*f,this._y=c*p*u+d*h*f,this._z=c*h*f-d*p*u,this._w=c*h*u-d*p*f;break;case"XZY":this._x=d*h*u-c*p*f,this._y=c*p*u-d*h*f,this._z=c*h*f+d*p*u,this._w=c*h*u+d*p*f;break;default:Zt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=n+a+u;if(d>0){let p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(h-l)*p,this._y=(r-c)*p,this._z=(o-s)*p}else if(n>a&&n>u){let p=2*Math.sqrt(1+n-a-u);this._w=(h-l)/p,this._x=.25*p,this._y=(s+o)/p,this._z=(r+c)/p}else if(a>u){let p=2*Math.sqrt(1+a-n-u);this._w=(r-c)/p,this._x=(s+o)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+u-n-a);this._w=(o-s)/p,this._x=(r+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ye(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l=1-e;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},md=class md{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Nf.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Nf.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),h=2*(a*e-r*s),u=2*(r*n-o*e);return this.x=e+l*c+o*u-a*h,this.y=n+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ye(this.x,t.x,e.x),this.y=ye(this.y,t.y,e.y),this.z=ye(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ye(this.x,t,e),this.y=ye(this.y,t,e),this.z=ye(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ye(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return tu.copy(this).projectOnVector(t),this.sub(tu)}reflect(t){return this.sub(tu.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ye(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};md.prototype.isVector3=!0;var I=md,tu=new I,Nf=new wn,gd=class gd{constructor(t,e,n,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],p=n[5],f=n[8],x=s[0],m=s[3],g=s[6],_=s[1],v=s[4],M=s[7],S=s[2],T=s[5],y=s[8];return r[0]=o*x+a*_+l*S,r[3]=o*m+a*v+l*T,r[6]=o*g+a*M+l*y,r[1]=c*x+h*_+u*S,r[4]=c*m+h*v+u*T,r[7]=c*g+h*M+u*y,r[2]=d*x+p*_+f*S,r[5]=d*m+p*v+f*T,r[8]=d*g+p*M+f*y,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*o-a*c,d=a*l-h*r,p=c*r-o*l,f=e*u+n*d+s*p;if(f===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/f;return t[0]=u*x,t[1]=(s*c-h*n)*x,t[2]=(a*n-s*o)*x,t[3]=d*x,t[4]=(h*e-s*l)*x,t[5]=(s*r-a*e)*x,t[6]=p*x,t[7]=(n*l-c*e)*x,t[8]=(o*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return Bo("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(eu.makeScale(t,e)),this}rotate(t){return Bo("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(eu.makeRotation(-t)),this}translate(t,e){return Bo("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(eu.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};gd.prototype.isMatrix3=!0;var te=gd,eu=new te,Uf=new te().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ff=new te().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Sg(){let i={enabled:!0,workingColorSpace:Ho,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Be&&(s.r=rs(s.r),s.g=rs(s.g),s.b=rs(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Be&&(s.r=qr(s.r),s.g=qr(s.g),s.b=qr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ds?Go:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Ho]:{primaries:t,whitePoint:n,transfer:Go,toXYZ:Uf,fromXYZ:Ff,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:si},outputColorSpaceConfig:{drawingBufferColorSpace:si}},[si]:{primaries:t,whitePoint:n,transfer:Be,toXYZ:Uf,fromXYZ:Ff,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:si}}}),i}var Se=Sg();function rs(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function qr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Lr,zl=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement=="undefined")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Lr===void 0&&(Lr=Vo("canvas")),Lr.width=t.width,Lr.height=t.height;let s=Lr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Lr}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement!="undefined"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&t instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&t instanceof ImageBitmap){let e=Vo("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=rs(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(rs(e[n]/255)*255):e[n]=rs(e[n]);return{data:e,width:t.width,height:t.height}}else return Zt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Eg=0,Jr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Eg++}),this.uuid=uo(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement!="undefined"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame!="undefined"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(nu(s[o].image)):r.push(nu(s[o]))}else r=nu(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function nu(i){return typeof HTMLImageElement!="undefined"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&i instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&i instanceof ImageBitmap?zl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Zt("Texture: Unable to serialize Texture."),{})}var wg=0,iu=new I,Vn=class i extends Hi{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=ki,s=ki,r=Gn,o=hs,a=Pi,l=Jn,c=i.DEFAULT_ANISOTROPY,h=ds){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:wg++}),this.uuid=uo(),this.name="",this.source=new Jr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new _t(0,0),this.repeat=new _t(1,1),this.center=new _t(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new te,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(iu).x}get height(){return this.source.getSize(iu).y}get depth(){return this.source.getSize(iu).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Zt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Zt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Zu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case sr:t.x=t.x-Math.floor(t.x);break;case ki:t.x=t.x<0?0:1;break;case Bl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case sr:t.y=t.y-Math.floor(t.y);break;case ki:t.y=t.y<0?0:1;break;case Bl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Vn.DEFAULT_IMAGE=null;Vn.DEFAULT_MAPPING=Zu;Vn.DEFAULT_ANISOTROPY=1;var xd=class xd{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],p=l[5],f=l[9],x=l[2],m=l[6],g=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-x)<.01&&Math.abs(f-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+x)<.1&&Math.abs(f+m)<.1&&Math.abs(c+p+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let v=(c+1)/2,M=(p+1)/2,S=(g+1)/2,T=(h+d)/4,y=(u+x)/4,b=(f+m)/4;return v>M&&v>S?v<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(v),s=T/n,r=y/n):M>S?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=T/s,r=b/s):S<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(S),n=y/r,s=b/r),this.set(n,s,r,e),this}let _=Math.sqrt((m-f)*(m-f)+(u-x)*(u-x)+(d-h)*(d-h));return Math.abs(_)<.001&&(_=1),this.x=(m-f)/_,this.y=(u-x)/_,this.z=(d-h)/_,this.w=Math.acos((c+p+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ye(this.x,t.x,e.x),this.y=ye(this.y,t.y,e.y),this.z=ye(this.z,t.z,e.z),this.w=ye(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ye(this.x,t,e),this.y=ye(this.y,t,e),this.z=ye(this.z,t,e),this.w=ye(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ye(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};xd.prototype.isVector4=!0;var Je=xd,kl=class extends Hi{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Gn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Je(0,0,t,e),this.scissorTest=!1,this.viewport=new Je(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Vn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Gn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Jr(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},ri=class extends kl{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Xo=class extends Vn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=vn,this.minFilter=vn,this.wrapR=ki,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Hl=class extends Vn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=vn,this.minFilter=vn,this.wrapR=ki,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var lc=class lc{constructor(t,e,n,s,r,o,a,l,c,h,u,d,p,f,x,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,h,u,d,p,f,x,m)}set(t,e,n,s,r,o,a,l,c,h,u,d,p,f,x,m){let g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=s,g[1]=r,g[5]=o,g[9]=a,g[13]=l,g[2]=c,g[6]=h,g[10]=u,g[14]=d,g[3]=p,g[7]=f,g[11]=x,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new lc().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/Dr.setFromMatrixColumn(t,0).length(),r=1/Dr.setFromMatrixColumn(t,1).length(),o=1/Dr.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=o*h,p=o*u,f=a*h,x=a*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=p+f*c,e[5]=d-x*c,e[9]=-a*l,e[2]=x-d*c,e[6]=f+p*c,e[10]=o*l}else if(t.order==="YXZ"){let d=l*h,p=l*u,f=c*h,x=c*u;e[0]=d+x*a,e[4]=f*a-p,e[8]=o*c,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=p*a-f,e[6]=x+d*a,e[10]=o*l}else if(t.order==="ZXY"){let d=l*h,p=l*u,f=c*h,x=c*u;e[0]=d-x*a,e[4]=-o*u,e[8]=f+p*a,e[1]=p+f*a,e[5]=o*h,e[9]=x-d*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let d=o*h,p=o*u,f=a*h,x=a*u;e[0]=l*h,e[4]=f*c-p,e[8]=d*c+x,e[1]=l*u,e[5]=x*c+d,e[9]=p*c-f,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let d=o*l,p=o*c,f=a*l,x=a*c;e[0]=l*h,e[4]=x-d*u,e[8]=f*u+p,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=p*u+f,e[10]=d-x*u}else if(t.order==="XZY"){let d=o*l,p=o*c,f=a*l,x=a*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+x,e[5]=o*h,e[9]=p*u-f,e[2]=f*u-p,e[6]=a*h,e[10]=x*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Tg,t,Ag)}lookAt(t,e,n){let s=this.elements;return ni.subVectors(t,e),ni.lengthSq()===0&&(ni.z=1),ni.normalize(),Ts.crossVectors(n,ni),Ts.lengthSq()===0&&(Math.abs(n.z)===1?ni.x+=1e-4:ni.z+=1e-4,ni.normalize(),Ts.crossVectors(n,ni)),Ts.normalize(),il.crossVectors(ni,Ts),s[0]=Ts.x,s[4]=il.x,s[8]=ni.x,s[1]=Ts.y,s[5]=il.y,s[9]=ni.y,s[2]=Ts.z,s[6]=il.z,s[10]=ni.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],p=n[13],f=n[2],x=n[6],m=n[10],g=n[14],_=n[3],v=n[7],M=n[11],S=n[15],T=s[0],y=s[4],b=s[8],R=s[12],P=s[1],A=s[5],N=s[9],G=s[13],D=s[2],L=s[6],H=s[10],U=s[14],W=s[3],F=s[7],V=s[11],X=s[15];return r[0]=o*T+a*P+l*D+c*W,r[4]=o*y+a*A+l*L+c*F,r[8]=o*b+a*N+l*H+c*V,r[12]=o*R+a*G+l*U+c*X,r[1]=h*T+u*P+d*D+p*W,r[5]=h*y+u*A+d*L+p*F,r[9]=h*b+u*N+d*H+p*V,r[13]=h*R+u*G+d*U+p*X,r[2]=f*T+x*P+m*D+g*W,r[6]=f*y+x*A+m*L+g*F,r[10]=f*b+x*N+m*H+g*V,r[14]=f*R+x*G+m*U+g*X,r[3]=_*T+v*P+M*D+S*W,r[7]=_*y+v*A+M*L+S*F,r[11]=_*b+v*N+M*H+S*V,r[15]=_*R+v*G+M*U+S*X,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],p=t[14],f=t[3],x=t[7],m=t[11],g=t[15],_=l*p-c*d,v=a*p-c*u,M=a*d-l*u,S=o*p-c*h,T=o*d-l*h,y=o*u-a*h;return e*(x*_-m*v+g*M)-n*(f*_-m*S+g*T)+s*(f*v-x*S+g*y)-r*(f*M-x*T+m*y)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],o=t[5],a=t[9],l=t[2],c=t[6],h=t[10];return e*(o*h-a*c)-n*(r*h-a*l)+s*(r*c-o*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],p=t[11],f=t[12],x=t[13],m=t[14],g=t[15],_=e*a-n*o,v=e*l-s*o,M=e*c-r*o,S=n*l-s*a,T=n*c-r*a,y=s*c-r*l,b=h*x-u*f,R=h*m-d*f,P=h*g-p*f,A=u*m-d*x,N=u*g-p*x,G=d*g-p*m,D=_*G-v*N+M*A+S*P-T*R+y*b;if(D===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let L=1/D;return t[0]=(a*G-l*N+c*A)*L,t[1]=(s*N-n*G-r*A)*L,t[2]=(x*y-m*T+g*S)*L,t[3]=(d*T-u*y-p*S)*L,t[4]=(l*P-o*G-c*R)*L,t[5]=(e*G-s*P+r*R)*L,t[6]=(m*M-f*y-g*v)*L,t[7]=(h*y-d*M+p*v)*L,t[8]=(o*N-a*P+c*b)*L,t[9]=(n*P-e*N-r*b)*L,t[10]=(f*T-x*M+g*_)*L,t[11]=(u*M-h*T-p*_)*L,t[12]=(a*R-o*A-l*b)*L,t[13]=(e*A-n*R+s*b)*L,t[14]=(x*v-f*S-m*_)*L,t[15]=(h*S-u*v+d*_)*L,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,u=a+a,d=r*c,p=r*h,f=r*u,x=o*h,m=o*u,g=a*u,_=l*c,v=l*h,M=l*u,S=n.x,T=n.y,y=n.z;return s[0]=(1-(x+g))*S,s[1]=(p+M)*S,s[2]=(f-v)*S,s[3]=0,s[4]=(p-M)*T,s[5]=(1-(d+g))*T,s[6]=(m+_)*T,s[7]=0,s[8]=(f+v)*y,s[9]=(m-_)*y,s[10]=(1-(d+x))*y,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let o=Dr.set(s[0],s[1],s[2]).length(),a=Dr.set(s[4],s[5],s[6]).length(),l=Dr.set(s[8],s[9],s[10]).length();r<0&&(o=-o),Ei.copy(this);let c=1/o,h=1/a,u=1/l;return Ei.elements[0]*=c,Ei.elements[1]*=c,Ei.elements[2]*=c,Ei.elements[4]*=h,Ei.elements[5]*=h,Ei.elements[6]*=h,Ei.elements[8]*=u,Ei.elements[9]*=u,Ei.elements[10]*=u,e.setFromRotationMatrix(Ei),n.x=o,n.y=a,n.z=l,this}makePerspective(t,e,n,s,r,o,a=di,l=!1){let c=this.elements,h=2*r/(e-t),u=2*r/(n-s),d=(e+t)/(e-t),p=(n+s)/(n-s),f,x;if(l)f=r/(o-r),x=o*r/(o-r);else if(a===di)f=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===$r)f=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=f,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=di,l=!1){let c=this.elements,h=2/(e-t),u=2/(n-s),d=-(e+t)/(e-t),p=-(n+s)/(n-s),f,x;if(l)f=1/(o-r),x=o/(o-r);else if(a===di)f=-2/(o-r),x=-(o+r)/(o-r);else if(a===$r)f=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=f,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};lc.prototype.isMatrix4=!0;var ee=lc,Dr=new I,Ei=new ee,Tg=new I(0,0,0),Ag=new I(1,1,1),Ts=new I,il=new I,ni=new I,Bf=new ee,Of=new wn,$n=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(ye(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ye(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(ye(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ye(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(ye(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-ye(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:Zt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Bf.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Bf,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Of.setFromEuler(this),this.setFromQuaternion(Of,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};$n.DEFAULT_ORDER="XYZ";var qo=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Rg=0,zf=new I,Nr=new wn,ts=new ee,sl=new I,Io=new I,Cg=new I,Ig=new wn,kf=new I(1,0,0),Hf=new I(0,1,0),Gf=new I(0,0,1),Vf={type:"added"},Pg={type:"removed"},Ur={type:"childadded",child:null},su={type:"childremoved",child:null},Ke=class i extends Hi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Rg++}),this.uuid=uo(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new I,e=new $n,n=new wn,s=new I(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ee},normalMatrix:{value:new te}}),this.matrix=new ee,this.matrixWorld=new ee,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new qo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Nr.setFromAxisAngle(t,e),this.quaternion.multiply(Nr),this}rotateOnWorldAxis(t,e){return Nr.setFromAxisAngle(t,e),this.quaternion.premultiply(Nr),this}rotateX(t){return this.rotateOnAxis(kf,t)}rotateY(t){return this.rotateOnAxis(Hf,t)}rotateZ(t){return this.rotateOnAxis(Gf,t)}translateOnAxis(t,e){return zf.copy(t).applyQuaternion(this.quaternion),this.position.add(zf.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(kf,t)}translateY(t){return this.translateOnAxis(Hf,t)}translateZ(t){return this.translateOnAxis(Gf,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ts.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?sl.copy(t):sl.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Io.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ts.lookAt(Io,sl,this.up):ts.lookAt(sl,Io,this.up),this.quaternion.setFromRotationMatrix(ts),s&&(ts.extractRotation(s.matrixWorld),Nr.setFromRotationMatrix(ts),this.quaternion.premultiply(Nr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Kt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Vf),Ur.child=t,this.dispatchEvent(Ur),Ur.child=null):Kt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Pg),su.child=t,this.dispatchEvent(su),su.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ts.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ts.multiply(t.parent.matrixWorld)),t.applyMatrix4(ts),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Vf),Ur.child=t,this.dispatchEvent(Ur),Ur.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Io,t,Cg),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Io,Ig,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),d=o(t.skeletons),p=o(t.animations),f=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),p.length>0&&(n.animations=p),f.length>0&&(n.nodes=f)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Ke.DEFAULT_UP=new I(0,1,0);Ke.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ke.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Qt=class extends Ke{constructor(){super(),this.isGroup=!0,this.type="Group"}},Lg={type:"move"},Kr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Qt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Qt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Qt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let x of t.hand.values()){let m=e.getJointPose(x,n),g=this._getHandJoint(c,x);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),p=.02,f=.005;c.inputState.pinching&&d>p+f?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=p-f&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Lg)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Qt;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Jp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},As={h:0,s:0,l:0},rl={h:0,s:0,l:0};function ru(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var mt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=si){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Se.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=Se.workingColorSpace){return this.r=t,this.g=e,this.b=n,Se.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=Se.workingColorSpace){if(t=Mg(t,1),e=ye(e,0,1),n=ye(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=ru(o,r,t+1/3),this.g=ru(o,r,t),this.b=ru(o,r,t-1/3)}return Se.colorSpaceToWorking(this,s),this}setStyle(t,e=si){function n(r){r!==void 0&&parseFloat(r)<1&&Zt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Zt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);Zt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=si){let n=Jp[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Zt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=rs(t.r),this.g=rs(t.g),this.b=rs(t.b),this}copyLinearToSRGB(t){return this.r=qr(t.r),this.g=qr(t.g),this.b=qr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=si){return Se.workingToColorSpace(Ln.copy(this),t),Math.round(ye(Ln.r*255,0,255))*65536+Math.round(ye(Ln.g*255,0,255))*256+Math.round(ye(Ln.b*255,0,255))}getHexString(t=si){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Se.workingColorSpace){Se.workingToColorSpace(Ln.copy(this),e);let n=Ln.r,s=Ln.g,r=Ln.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Se.workingColorSpace){return Se.workingToColorSpace(Ln.copy(this),e),t.r=Ln.r,t.g=Ln.g,t.b=Ln.b,t}getStyle(t=si){Se.workingToColorSpace(Ln.copy(this),t);let e=Ln.r,n=Ln.g,s=Ln.b;return t!==si?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(As),this.setHSL(As.h+t,As.s+e,As.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(As),t.getHSL(rl);let n=Qh(As.h,rl.h,e),s=Qh(As.s,rl.s,e),r=Qh(As.l,rl.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ln=new mt;mt.NAMES=Jp;var Yo=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new mt(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},$o=class extends Ke{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new $n,this.environmentIntensity=1,this.environmentRotation=new $n,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},wi=new I,es=new I,ou=new I,ns=new I,Fr=new I,Br=new I,Wf=new I,au=new I,lu=new I,cu=new I,hu=new Je,uu=new Je,du=new Je,Ps=class i{constructor(t=new I,e=new I,n=new I){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),wi.subVectors(t,e),s.cross(wi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){wi.subVectors(s,e),es.subVectors(n,e),ou.subVectors(t,e);let o=wi.dot(wi),a=wi.dot(es),l=wi.dot(ou),c=es.dot(es),h=es.dot(ou),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let d=1/u,p=(c*l-a*h)*d,f=(o*h-a*l)*d;return r.set(1-p-f,f,p)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,ns)===null?!1:ns.x>=0&&ns.y>=0&&ns.x+ns.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,ns)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ns.x),l.addScaledVector(o,ns.y),l.addScaledVector(a,ns.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return hu.setScalar(0),uu.setScalar(0),du.setScalar(0),hu.fromBufferAttribute(t,e),uu.fromBufferAttribute(t,n),du.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(hu,r.x),o.addScaledVector(uu,r.y),o.addScaledVector(du,r.z),o}static isFrontFacing(t,e,n,s){return wi.subVectors(n,e),es.subVectors(t,e),wi.cross(es).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return wi.subVectors(this.c,this.b),es.subVectors(this.a,this.b),wi.cross(es).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;Fr.subVectors(s,n),Br.subVectors(r,n),au.subVectors(t,n);let l=Fr.dot(au),c=Br.dot(au);if(l<=0&&c<=0)return e.copy(n);lu.subVectors(t,s);let h=Fr.dot(lu),u=Br.dot(lu);if(h>=0&&u<=h)return e.copy(s);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),e.copy(n).addScaledVector(Fr,o);cu.subVectors(t,r);let p=Fr.dot(cu),f=Br.dot(cu);if(f>=0&&p<=f)return e.copy(r);let x=p*c-l*f;if(x<=0&&c>=0&&f<=0)return a=c/(c-f),e.copy(n).addScaledVector(Br,a);let m=h*f-p*u;if(m<=0&&u-h>=0&&p-f>=0)return Wf.subVectors(r,s),a=(u-h)/(u-h+(p-f)),e.copy(s).addScaledVector(Wf,a);let g=1/(m+x+d);return o=x*g,a=d*g,e.copy(n).addScaledVector(Fr,o).addScaledVector(Br,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Gi=class{constructor(t=new I(1/0,1/0,1/0),e=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Ti.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Ti.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Ti.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Ti):Ti.fromBufferAttribute(r,o),Ti.applyMatrix4(t.matrixWorld),this.expandByPoint(Ti);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ol.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ol.copy(n.boundingBox)),ol.applyMatrix4(t.matrixWorld),this.union(ol)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Ti),Ti.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Po),al.subVectors(this.max,Po),Or.subVectors(t.a,Po),zr.subVectors(t.b,Po),kr.subVectors(t.c,Po),Rs.subVectors(zr,Or),Cs.subVectors(kr,zr),Qs.subVectors(Or,kr);let e=[0,-Rs.z,Rs.y,0,-Cs.z,Cs.y,0,-Qs.z,Qs.y,Rs.z,0,-Rs.x,Cs.z,0,-Cs.x,Qs.z,0,-Qs.x,-Rs.y,Rs.x,0,-Cs.y,Cs.x,0,-Qs.y,Qs.x,0];return!fu(e,Or,zr,kr,al)||(e=[1,0,0,0,1,0,0,0,1],!fu(e,Or,zr,kr,al))?!1:(ll.crossVectors(Rs,Cs),e=[ll.x,ll.y,ll.z],fu(e,Or,zr,kr,al))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Ti).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Ti).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(is[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),is[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),is[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),is[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),is[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),is[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),is[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),is[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(is),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},is=[new I,new I,new I,new I,new I,new I,new I,new I],Ti=new I,ol=new Gi,Or=new I,zr=new I,kr=new I,Rs=new I,Cs=new I,Qs=new I,Po=new I,al=new I,ll=new I,tr=new I;function fu(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){tr.fromArray(i,r);let a=s.x*Math.abs(tr.x)+s.y*Math.abs(tr.y)+s.z*Math.abs(tr.z),l=t.dot(tr),c=e.dot(tr),h=n.dot(tr);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var cn=new I,cl=new _t,Dg=0,Ze=class extends Hi{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Dg++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Wp,this.updateRanges=[],this.gpuType=fi,this.version=0,this._normalizationScale=t!==void 0?ld(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)cl.fromBufferAttribute(this,e),cl.applyMatrix3(t),this.setXY(e,cl.x,cl.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)cn.fromBufferAttribute(this,e),cn.applyMatrix3(t),this.setXYZ(e,cn.x,cn.y,cn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)cn.fromBufferAttribute(this,e),cn.applyMatrix4(t),this.setXYZ(e,cn.x,cn.y,cn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)cn.fromBufferAttribute(this,e),cn.applyNormalMatrix(t),this.setXYZ(e,cn.x,cn.y,cn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)cn.fromBufferAttribute(this,e),cn.transformDirection(t),this.setXYZ(e,cn.x,cn.y,cn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):vg(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):bg(t,this.array)}};var Zo=class extends Ze{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Jo=class extends Ze{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var le=class extends Ze{constructor(t,e,n){super(new Float32Array(t),e,n)}},Ng=new Gi,Lo=new I,pu=new I,as=class{constructor(t=new I,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Ng.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Lo.subVectors(t,this.center);let e=Lo.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Lo,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(pu.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Lo.copy(t.center).add(pu)),this.expandByPoint(Lo.copy(t.center).sub(pu))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Ug=0,ui=new ee,mu=new Ke,Hr=new I,ii=new Gi,Do=new Gi,Mn=new I,ze=class i extends Hi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ug++}),this.uuid=uo(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(yg(t)?Jo:Zo)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new te().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return ui.makeRotationFromQuaternion(t),this.applyMatrix4(ui),this}rotateX(t){return ui.makeRotationX(t),this.applyMatrix4(ui),this}rotateY(t){return ui.makeRotationY(t),this.applyMatrix4(ui),this}rotateZ(t){return ui.makeRotationZ(t),this.applyMatrix4(ui),this}translate(t,e,n){return ui.makeTranslation(t,e,n),this.applyMatrix4(ui),this}scale(t,e,n){return ui.makeScale(t,e,n),this.applyMatrix4(ui),this}lookAt(t){return mu.lookAt(t),mu.updateMatrix(),this.applyMatrix4(mu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Hr).negate(),this.translate(Hr.x,Hr.y,Hr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new le(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Zt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Gi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Kt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];ii.setFromBufferAttribute(r),this.morphTargetsRelative?(Mn.addVectors(this.boundingBox.min,ii.min),this.boundingBox.expandByPoint(Mn),Mn.addVectors(this.boundingBox.max,ii.max),this.boundingBox.expandByPoint(Mn)):(this.boundingBox.expandByPoint(ii.min),this.boundingBox.expandByPoint(ii.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Kt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new as);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Kt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new I,1/0);return}if(t){let n=this.boundingSphere.center;if(ii.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Do.setFromBufferAttribute(a),this.morphTargetsRelative?(Mn.addVectors(ii.min,Do.min),ii.expandByPoint(Mn),Mn.addVectors(ii.max,Do.max),ii.expandByPoint(Mn)):(ii.expandByPoint(Do.min),ii.expandByPoint(Do.max))}ii.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)Mn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Mn));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Mn.fromBufferAttribute(a,c),l&&(Hr.fromBufferAttribute(t,c),Mn.add(Hr)),s=Math.max(s,n.distanceToSquared(Mn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Kt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Kt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new Ze(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let R=0;R<n.count;R++)a[R]=new I,l[R]=new I;let h=new I,u=new I,d=new I,p=new _t,f=new _t,x=new _t,m=new I,g=new I;function _(R,P,A){c[R]=c[P]=c[A]=1,h.fromBufferAttribute(n,R),u.fromBufferAttribute(n,P),d.fromBufferAttribute(n,A),p.fromBufferAttribute(r,R),f.fromBufferAttribute(r,P),x.fromBufferAttribute(r,A),u.sub(h),d.sub(h),f.sub(p),x.sub(p);let N=1/(f.x*x.y-x.x*f.y);isFinite(N)&&(m.copy(u).multiplyScalar(x.y).addScaledVector(d,-f.y).multiplyScalar(N),g.copy(d).multiplyScalar(f.x).addScaledVector(u,-x.x).multiplyScalar(N),a[R].add(m),a[P].add(m),a[A].add(m),l[R].add(g),l[P].add(g),l[A].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:t.count}]);for(let R=0,P=v.length;R<P;++R){let A=v[R],N=A.start,G=A.count;for(let D=N,L=N+G;D<L;D+=3)_(t.getX(D+0),t.getX(D+1),t.getX(D+2))}let M=new I,S=new I,T=new I,y=new I;function b(R){T.fromBufferAttribute(s,R),y.copy(T);let P=a[R];M.copy(P),M.sub(T.multiplyScalar(T.dot(P))).normalize(),S.crossVectors(y,P);let N=S.dot(l[R])<0?-1:1;o.setXYZW(R,M.x,M.y,M.z,N)}for(let R=0,P=n.count;R<P;++R)c[R]&&b(R);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Ze(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,p=n.count;d<p;d++)n.setXYZ(d,0,0,0);let s=new I,r=new I,o=new I,a=new I,l=new I,c=new I,h=new I,u=new I;if(t)for(let d=0,p=t.count;d<p;d+=3){let f=t.getX(d+0),x=t.getX(d+1),m=t.getX(d+2);s.fromBufferAttribute(e,f),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,m),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,f),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,m),a.add(h),l.add(h),c.add(h),n.setXYZ(f,a.x,a.y,a.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,p=e.count;d<p;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Mn.fromBufferAttribute(t,e),Mn.normalize(),t.setXYZ(e,Mn.x,Mn.y,Mn.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,u=a.normalized,d=new c.constructor(l.length*h),p=0,f=0;for(let x=0,m=l.length;x<m;x++){a.isInterleavedBufferAttribute?p=l[x]*a.data.stride+a.offset:p=l[x]*h;for(let g=0;g<h;g++)d[f++]=c[p++]}return new Ze(d,h,u)}if(this.index===null)return Zt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let d=c[h],p=t(d,n);l.push(p)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let p=c[u];h.push(p.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,p=u.length;d<p;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var gu=new I,Fg=new I,Bg=new te,Ai=class{constructor(t=new I(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=gu.subVectors(n,e).cross(Fg.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(gu),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Bg.getNormalMatrix(t),s=this.coplanarPoint(gu).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Og=0,Vi=class extends Hi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Og++}),this.uuid=uo(),this.name="",this.type="Material",this.blending=lo,this.side=zs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Hu,this.blendDst=Gu,this.blendEquation=ur,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new mt(0,0,0),this.blendAlpha=0,this.depthFunc=Yr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Op,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Cl,this.stencilZFail=Cl,this.stencilZPass=Cl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Zt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Zt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new mt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Ai().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new _t().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new _t().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var ss=new I,xu=new I,hl=new I,ul=new I,Ko=class{constructor(t=new I,e=new I(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ss)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=ss.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ss.copy(this.origin).addScaledVector(this.direction,e),ss.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){xu.copy(t).add(e).multiplyScalar(.5),hl.copy(e).sub(t).normalize(),ul.copy(this.origin).sub(xu);let r=t.distanceTo(e)*.5,o=-this.direction.dot(hl),a=ul.dot(this.direction),l=-ul.dot(hl),c=ul.lengthSq(),h=Math.abs(1-o*o),u,d,p,f;if(h>0)if(u=o*l-a,d=o*a-l,f=r*h,u>=0)if(d>=-f)if(d<=f){let x=1/h;u*=x,d*=x,p=u*(u+o*d+2*a)+d*(o*u+d+2*l)+c}else d=r,u=Math.max(0,-(o*d+a)),p=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(o*d+a)),p=-u*u+d*(d+2*l)+c;else d<=-f?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-l),r),p=-u*u+d*(d+2*l)+c):d<=f?(u=0,d=Math.min(Math.max(-r,-l),r),p=d*(d+2*l)+c):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-l),r),p=-u*u+d*(d+2*l)+c);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),p=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(xu).addScaledVector(hl,d),p}intersectSphere(t,e){if(t.radius<0)return null;ss.subVectors(t.center,this.origin);let n=ss.dot(this.direction),s=ss.dot(ss)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,o=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,o=(t.min.y-d.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(a=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,ss)!==null}intersectTriangle(t,e,n,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,u=t.x-o.x,d=t.y-o.y,p=t.z-o.z,f=e.x-o.x,x=e.y-o.y,m=e.z-o.z,g=n.x-o.x,_=n.y-o.y,v=n.z-o.z,M=Math.abs(l),S=Math.abs(c),T=Math.abs(h),y,b,R,P,A,N,G,D,L,H,U,W;if(M>=S&&M>=T?(R=l,N=u,L=f,W=g,l>=0?(y=c,b=h,P=d,A=p,G=x,D=m,H=_,U=v):(y=h,b=c,P=p,A=d,G=m,D=x,H=v,U=_)):S>=T?(R=c,N=d,L=x,W=_,c>=0?(y=h,b=l,P=p,A=u,G=m,D=f,H=v,U=g):(y=l,b=h,P=u,A=p,G=f,D=m,H=g,U=v)):(R=h,N=p,L=m,W=v,h>=0?(y=l,b=c,P=u,A=d,G=f,D=x,H=g,U=_):(y=c,b=l,P=d,A=u,G=x,D=f,H=_,U=g)),R===0)return null;let F=y/R,V=b/R,X=1/R,K=P-F*N,Y=A-V*N,z=G-F*L,st=D-V*L,ht=H-F*W,Pt=U-V*W,ut=ht*st-Pt*z,Bt=K*Pt-Y*ht,Re=z*Y-st*K;if(s){if(ut<0||Bt<0||Re<0)return null}else if((ut<0||Bt<0||Re<0)&&(ut>0||Bt>0||Re>0))return null;let Wt=ut+Bt+Re;if(Wt===0)return null;let ie=X*(ut*N+Bt*L+Re*W);return(Wt>0?ie<0:ie>0)?null:this.at(ie/Wt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},he=class extends Vi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new mt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new $n,this.combine=_a,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Xf=new ee,er=new Ko,dl=new as,qf=new I,fl=new I,pl=new I,ml=new I,yu=new I,gl=new I,Yf=new I,xl=new I,kt=class extends Ke{constructor(t=new ze,e=new he){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){gl.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],u=r[l];h!==0&&(yu.fromBufferAttribute(u,t),o?gl.addScaledVector(yu,h):gl.addScaledVector(yu.sub(e),h))}e.add(gl)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),dl.copy(n.boundingSphere),dl.applyMatrix4(r),er.copy(t.ray).recast(t.near),!(dl.containsPoint(er.origin)===!1&&(er.intersectSphere(dl,qf)===null||er.origin.distanceToSquared(qf)>(t.far-t.near)**2))&&(Xf.copy(r).invert(),er.copy(t.ray).applyMatrix4(Xf),!(n.boundingBox!==null&&er.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,er)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,p=r.drawRange;if(a!==null)if(Array.isArray(o))for(let f=0,x=d.length;f<x;f++){let m=d[f],g=o[m.materialIndex],_=Math.max(m.start,p.start),v=Math.min(a.count,Math.min(m.start+m.count,p.start+p.count));for(let M=_,S=v;M<S;M+=3){let T=a.getX(M),y=a.getX(M+1),b=a.getX(M+2);s=yl(this,g,t,n,c,h,u,T,y,b),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let f=Math.max(0,p.start),x=Math.min(a.count,p.start+p.count);for(let m=f,g=x;m<g;m+=3){let _=a.getX(m),v=a.getX(m+1),M=a.getX(m+2);s=yl(this,o,t,n,c,h,u,_,v,M),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let f=0,x=d.length;f<x;f++){let m=d[f],g=o[m.materialIndex],_=Math.max(m.start,p.start),v=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let M=_,S=v;M<S;M+=3){let T=M,y=M+1,b=M+2;s=yl(this,g,t,n,c,h,u,T,y,b),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let f=Math.max(0,p.start),x=Math.min(l.count,p.start+p.count);for(let m=f,g=x;m<g;m+=3){let _=m,v=m+1,M=m+2;s=yl(this,o,t,n,c,h,u,_,v,M),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function zg(i,t,e,n,s,r,o,a){let l;if(t.side===Tn?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===zs,a),l===null)return null;xl.copy(a),xl.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(xl);return c<e.near||c>e.far?null:{distance:c,point:xl.clone(),object:i}}function yl(i,t,e,n,s,r,o,a,l,c){i.getVertexPosition(a,fl),i.getVertexPosition(l,pl),i.getVertexPosition(c,ml);let h=zg(i,t,e,n,fl,pl,ml,Yf);if(h){let u=new I;Ps.getBarycoord(Yf,fl,pl,ml,u),s&&(h.uv=Ps.getInterpolatedAttribute(s,a,l,c,u,new _t)),r&&(h.uv1=Ps.getInterpolatedAttribute(r,a,l,c,u,new _t)),o&&(h.normal=Ps.getInterpolatedAttribute(o,a,l,c,u,new I),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new I,materialIndex:0};Ps.getNormal(fl,pl,ml,d.normal),h.face=d,h.barycoord=u}return h}var jo=class extends Vn{constructor(t=null,e=1,n=1,s,r,o,a,l,c=vn,h=vn,u,d){super(null,o,a,l,c,h,s,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var jr=class extends Ze{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Gr=new ee,$f=new ee,_l=[],Zf=new Gi,kg=new ee,No=new kt,Uo=new as,Wi=class extends kt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new jr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,kg)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Gi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Gr),Zf.copy(t.boundingBox).applyMatrix4(Gr),this.boundingBox.union(Zf)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new as),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Gr),Uo.copy(t.boundingSphere).applyMatrix4(Gr),this.boundingSphere.union(Uo)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(No.geometry=this.geometry,No.material=this.material,No.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Uo.copy(this.boundingSphere),Uo.applyMatrix4(n),t.ray.intersectsSphere(Uo)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Gr),$f.multiplyMatrices(n,Gr),No.matrixWorld=$f,No.raycast(t,_l);for(let o=0,a=_l.length;o<a;o++){let l=_l[o];l.instanceId=r,l.object=this,e.push(l)}_l.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new jr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new jo(new Float32Array(s*this.count),s,this.count,mc,fi));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},nr=new as,Hg=new _t(.5,.5),Ml=new I,Ls=class{constructor(t=new Ai,e=new Ai,n=new Ai,s=new Ai,r=new Ai,o=new Ai){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=di,n=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],u=r[5],d=r[6],p=r[7],f=r[8],x=r[9],m=r[10],g=r[11],_=r[12],v=r[13],M=r[14],S=r[15];if(s[0].setComponents(c-o,p-h,g-f,S-_).normalize(),s[1].setComponents(c+o,p+h,g+f,S+_).normalize(),s[2].setComponents(c+a,p+u,g+x,S+v).normalize(),s[3].setComponents(c-a,p-u,g-x,S-v).normalize(),n)s[4].setComponents(l,d,m,M).normalize(),s[5].setComponents(c-l,p-d,g-m,S-M).normalize();else if(s[4].setComponents(c-l,p-d,g-m,S-M).normalize(),e===di)s[5].setComponents(c+l,p+d,g+m,S+M).normalize();else if(e===$r)s[5].setComponents(l,d,m,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),nr.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),nr.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(nr)}intersectsSprite(t){nr.center.set(0,0,0);let e=Hg.distanceTo(t.center);return nr.radius=.7071067811865476+e,nr.applyMatrix4(t.matrixWorld),this.intersectsSphere(nr)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Ml.x=s.normal.x>0?t.max.x:t.min.x,Ml.y=s.normal.y>0?t.max.y:t.min.y,Ml.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Ml)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Jf=new ee,Gl=class i{constructor(){this.coordinateSystem=di,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Jf.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Ls),n[s].setFromProjectionMatrix(Jf,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Ls),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var Qr=class extends Vi{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new mt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Kf=new ee,Au=new Ko,vl=new as,bl=new I,Qo=class extends Ke{constructor(t=new ze,e=new Qr){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),vl.copy(n.boundingSphere),vl.applyMatrix4(s),vl.radius+=r,t.ray.intersectsSphere(vl)===!1)return;Kf.copy(s).invert(),Au.copy(t.ray).applyMatrix4(Kf);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,u=n.attributes.position;if(c!==null){let d=Math.max(0,o.start),p=Math.min(c.count,o.start+o.count);for(let f=d,x=p;f<x;f++){let m=c.getX(f);bl.fromBufferAttribute(u,m),jf(bl,m,l,s,t,e,this)}}else{let d=Math.max(0,o.start),p=Math.min(u.count,o.start+o.count);for(let f=d,x=p;f<x;f++)bl.fromBufferAttribute(u,f),jf(bl,f,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function jf(i,t,e,n,s,r,o){let a=Au.distanceSqToPoint(i);if(a<e){let l=new I;Au.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var ta=class extends Vn{constructor(t=[],e=dr,n,s,r,o,a,l,c,h){super(t,e,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},rr=class extends Vn{constructor(t,e,n,s,r,o,a,l,c){super(t,e,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var ls=class extends Vn{constructor(t,e,n=Ci,s,r,o,a=vn,l=vn,c,h=os,u=1){if(h!==os&&h!==us)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:u};super(d,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Jr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},ea=class extends ls{constructor(t,e=Ci,n=dr,s,r,o=vn,a=vn,l,c=os){let h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,n,s,r,o,a,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},na=class extends Vn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},at=class i extends ze{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],d=0,p=0;f("z","y","x",-1,-1,n,e,t,o,r,0),f("z","y","x",1,-1,n,e,-t,o,r,1),f("x","z","y",1,1,t,n,e,s,o,2),f("x","z","y",1,-1,t,n,-e,s,o,3),f("x","y","z",1,-1,t,e,n,s,r,4),f("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new le(c,3)),this.setAttribute("normal",new le(h,3)),this.setAttribute("uv",new le(u,2));function f(x,m,g,_,v,M,S,T,y,b,R){let P=M/y,A=S/b,N=M/2,G=S/2,D=T/2,L=y+1,H=b+1,U=0,W=0,F=new I;for(let V=0;V<H;V++){let X=V*A-G;for(let K=0;K<L;K++){let Y=K*P-N;F[x]=Y*_,F[m]=X*v,F[g]=D,c.push(F.x,F.y,F.z),F[x]=0,F[m]=0,F[g]=T>0?1:-1,h.push(F.x,F.y,F.z),u.push(K/y),u.push(1-V/b),U+=1}}for(let V=0;V<b;V++)for(let X=0;X<y;X++){let K=d+X+L*V,Y=d+X+L*(V+1),z=d+(X+1)+L*(V+1),st=d+(X+1)+L*V;l.push(K,Y,st),l.push(Y,z,st),W+=6}a.addGroup(p,W,R),p+=W,d+=U}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Ri=class i extends ze{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],l=[],c=new I,h=new _t;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){let p=n+u/e*s;c.x=t*Math.cos(p),c.y=t*Math.sin(p),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[d]/t+1)/2,h.y=(o[d+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new le(o,3)),this.setAttribute("normal",new le(a,3)),this.setAttribute("uv",new le(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},oe=class i extends ze{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],p=[],f=0,x=[],m=n/2,g=0;_(),o===!1&&(t>0&&v(!0),e>0&&v(!1)),this.setIndex(h),this.setAttribute("position",new le(u,3)),this.setAttribute("normal",new le(d,3)),this.setAttribute("uv",new le(p,2));function _(){let M=new I,S=new I,T=0,y=(e-t)/n;for(let b=0;b<=r;b++){let R=[],P=b/r,A=P*(e-t)+t;for(let N=0;N<=s;N++){let G=N/s,D=G*l+a,L=Math.sin(D),H=Math.cos(D);S.x=A*L,S.y=-P*n+m,S.z=A*H,u.push(S.x,S.y,S.z),M.set(L,y,H).normalize(),d.push(M.x,M.y,M.z),p.push(G,1-P),R.push(f++)}x.push(R)}for(let b=0;b<s;b++)for(let R=0;R<r;R++){let P=x[R][b],A=x[R+1][b],N=x[R+1][b+1],G=x[R][b+1];(t>0||R!==0)&&(h.push(P,A,G),T+=3),(e>0||R!==r-1)&&(h.push(A,N,G),T+=3)}c.addGroup(g,T,0),g+=T}function v(M){let S=f,T=new _t,y=new I,b=0,R=M===!0?t:e,P=M===!0?1:-1;for(let N=1;N<=s;N++)u.push(0,m*P,0),d.push(0,P,0),p.push(.5,.5),f++;let A=f;for(let N=0;N<=s;N++){let D=N/s*l+a,L=Math.cos(D),H=Math.sin(D);y.x=R*H,y.y=m*P,y.z=R*L,u.push(y.x,y.y,y.z),d.push(0,P,0),T.x=L*.5+.5,T.y=H*.5*P+.5,p.push(T.x,T.y),f++}for(let N=0;N<s;N++){let G=S+N,D=A+N;M===!0?h.push(D,D+1,G):h.push(D+1,D,G),b+=3}c.addGroup(g,b,M===!0?1:2),g+=b}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},fn=class i extends oe{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},to=class i extends ze{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],o=[];a(s),c(n),h(),this.setAttribute("position",new le(r,3)),this.setAttribute("normal",new le(r.slice(),3)),this.setAttribute("uv",new le(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(_){let v=new I,M=new I,S=new I;for(let T=0;T<e.length;T+=3)p(e[T+0],v),p(e[T+1],M),p(e[T+2],S),l(v,M,S,_)}function l(_,v,M,S){let T=S+1,y=[];for(let b=0;b<=T;b++){y[b]=[];let R=_.clone().lerp(M,b/T),P=v.clone().lerp(M,b/T),A=T-b;for(let N=0;N<=A;N++)N===0&&b===T?y[b][N]=R:y[b][N]=R.clone().lerp(P,N/A)}for(let b=0;b<T;b++)for(let R=0;R<2*(T-b)-1;R++){let P=Math.floor(R/2);R%2===0?(d(y[b][P+1]),d(y[b+1][P]),d(y[b][P])):(d(y[b][P+1]),d(y[b+1][P+1]),d(y[b+1][P]))}}function c(_){let v=new I;for(let M=0;M<r.length;M+=3)v.x=r[M+0],v.y=r[M+1],v.z=r[M+2],v.normalize().multiplyScalar(_),r[M+0]=v.x,r[M+1]=v.y,r[M+2]=v.z}function h(){let _=new I;for(let v=0;v<r.length;v+=3){_.x=r[v+0],_.y=r[v+1],_.z=r[v+2];let M=m(_)/2/Math.PI+.5,S=g(_)/Math.PI+.5;o.push(M,1-S)}f(),u()}function u(){for(let _=0;_<o.length;_+=6){let v=o[_+0],M=o[_+2],S=o[_+4],T=Math.max(v,M,S),y=Math.min(v,M,S);T>.9&&y<.1&&(v<.2&&(o[_+0]+=1),M<.2&&(o[_+2]+=1),S<.2&&(o[_+4]+=1))}}function d(_){r.push(_.x,_.y,_.z)}function p(_,v){let M=_*3;v.x=t[M+0],v.y=t[M+1],v.z=t[M+2]}function f(){let _=new I,v=new I,M=new I,S=new I,T=new _t,y=new _t,b=new _t;for(let R=0,P=0;R<r.length;R+=9,P+=6){_.set(r[R+0],r[R+1],r[R+2]),v.set(r[R+3],r[R+4],r[R+5]),M.set(r[R+6],r[R+7],r[R+8]),T.set(o[P+0],o[P+1]),y.set(o[P+2],o[P+3]),b.set(o[P+4],o[P+5]),S.copy(_).add(v).add(M).divideScalar(3);let A=m(S);x(T,P+0,_,A),x(y,P+2,v,A),x(b,P+4,M,A)}}function x(_,v,M,S){S<0&&_.x===1&&(o[v]=_.x-1),M.x===0&&M.z===0&&(o[v]=S/2/Math.PI+.5)}function m(_){return Math.atan2(_.z,-_.x)}function g(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}},Ds=class i extends to{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var oi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Zt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let h=n[s],d=n[s+1]-h,p=(o-h)/d;return(s+p)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new _t:new I);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new I,s=[],r=[],o=[],a=new I,l=new ee;for(let p=0;p<=t;p++){let f=p/t;s[p]=this.getTangentAt(f,new I)}r[0]=new I,o[0]=new I;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let p=1;p<=t;p++){if(r[p]=r[p-1].clone(),o[p]=o[p-1].clone(),a.crossVectors(s[p-1],s[p]),a.length()>Number.EPSILON){a.normalize();let f=Math.acos(ye(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(l.makeRotationAxis(a,f))}o[p].crossVectors(s[p],r[p])}if(e===!0){let p=Math.acos(ye(r[0].dot(r[t]),-1,1));p/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(p=-p);for(let f=1;f<=t;f++)r[f].applyMatrix4(l.makeRotationAxis(s[f],p*f)),o[f].crossVectors(s[f],r[f])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},eo=class extends oi{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new _t){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,p=c-this.aY;l=d*h-p*u+this.aX,c=d*u+p*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Vl=class extends eo{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function cd(){let i=0,t=0,e=0,n=0;function s(r,o,a,l){i=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let d=(o-r)/c-(a-r)/(c+h)+(a-o)/h,p=(a-o)/h-(l-o)/(h+u)+(l-a)/u;d*=h,p*=h,s(o,a,d,p)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var Qf=new I,tp=new I,_u=new cd,Mu=new cd,vu=new cd,Ns=class extends oi{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new I){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(tp.subVectors(s[0],s[1]).add(s[0]),c=tp);let u=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Qf.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Qf),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,f=Math.pow(c.distanceToSquared(u),p),x=Math.pow(u.distanceToSquared(d),p),m=Math.pow(d.distanceToSquared(h),p);x<1e-4&&(x=1),f<1e-4&&(f=x),m<1e-4&&(m=x),_u.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,f,x,m),Mu.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,f,x,m),vu.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,f,x,m)}else this.curveType==="catmullrom"&&(_u.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),Mu.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),vu.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return n.set(_u.calc(l),Mu.calc(l),vu.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new I().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function ep(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,l=i*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*i+e}function Gg(i,t){let e=1-i;return e*e*t}function Vg(i,t){return 2*(1-i)*i*t}function Wg(i,t){return i*i*t}function Oo(i,t,e,n){return Gg(i,t)+Vg(i,e)+Wg(i,n)}function Xg(i,t){let e=1-i;return e*e*e*t}function qg(i,t){let e=1-i;return 3*e*e*i*t}function Yg(i,t){return 3*(1-i)*i*i*t}function $g(i,t){return i*i*i*t}function zo(i,t,e,n,s){return Xg(i,t)+qg(i,e)+Yg(i,n)+$g(i,s)}var ia=class extends oi{constructor(t=new _t,e=new _t,n=new _t,s=new _t){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new _t){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(zo(t,s.x,r.x,o.x,a.x),zo(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Wl=class extends oi{constructor(t=new I,e=new I,n=new I,s=new I){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new I){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(zo(t,s.x,r.x,o.x,a.x),zo(t,s.y,r.y,o.y,a.y),zo(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},sa=class extends oi{constructor(t=new _t,e=new _t){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new _t){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new _t){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Xl=class extends oi{constructor(t=new I,e=new I){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new I){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new I){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ra=class extends oi{constructor(t=new _t,e=new _t,n=new _t){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new _t){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Oo(t,s.x,r.x,o.x),Oo(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ql=class extends oi{constructor(t=new I,e=new I,n=new I){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new I){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Oo(t,s.x,r.x,o.x),Oo(t,s.y,r.y,o.y),Oo(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},oa=class extends oi{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new _t){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(ep(a,l.x,c.x,h.x,u.x),ep(a,l.y,c.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new _t().fromArray(s))}return this}},Ru=Object.freeze({__proto__:null,ArcCurve:Vl,CatmullRomCurve3:Ns,CubicBezierCurve:ia,CubicBezierCurve3:Wl,EllipseCurve:eo,LineCurve:sa,LineCurve3:Xl,QuadraticBezierCurve:ra,QuadraticBezierCurve3:ql,SplineCurve:oa}),Yl=class extends oi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ru[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new Ru[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},aa=class extends Yl{constructor(t){super(),this.type="Path",this.currentPoint=new _t,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new sa(this.currentPoint.clone(),new _t(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new ra(this.currentPoint.clone(),new _t(t,e),new _t(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){let a=new ia(this.currentPoint.clone(),new _t(t,e),new _t(n,s),new _t(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new oa(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,o,a,l),this}absellipse(t,e,n,s,r,o,a,l){let c=new eo(t,e,n,s,r,o,a,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},no=class extends aa{constructor(t){super(t),this.uuid=uo(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new aa().fromJSON(s))}return this}};function Zg(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=Kp(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=tx(i,t,r,e)),i.length>80*e){a=i[0],l=i[1];let h=a,u=l;for(let d=e;d<s;d+=e){let p=i[d],f=i[d+1];p<a&&(a=p),f<l&&(l=f),p>h&&(h=p),f>u&&(u=f)}c=Math.max(h-a,u-l),c=c!==0?32767/c:0}return la(r,o,e,a,l,c,0),o}function Kp(i,t,e,n,s){let r;if(s===ux(i,t,e,n)>0)for(let o=t;o<e;o+=n)r=np(o/n|0,i[o],i[o+1],r);else for(let o=e-n;o>=t;o-=n)r=np(o/n|0,i[o],i[o+1],r);return r&&io(r,r.next)&&(ha(r),r=r.next),r}function or(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(io(e,e.next)||tn(e.prev,e,e.next)===0)){if(ha(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function la(i,t,e,n,s,r,o){if(!i)return;!o&&r&&rx(i,n,s,r);let a=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?Kg(i,n,s,r):Jg(i)){t.push(l.i,i.i,c.i),ha(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=jg(or(i),t),la(i,t,e,n,s,r,2)):o===2&&Qg(i,t,e,n,s,r):la(or(i),t,e,n,s,r,1);break}}}function Jg(i){let t=i.prev,e=i,n=i.next;if(tn(t,e,n)>=0)return!1;let s=t.x,r=e.x,o=n.x,a=t.y,l=e.y,c=n.y,h=Math.min(s,r,o),u=Math.min(a,l,c),d=Math.max(s,r,o),p=Math.max(a,l,c),f=n.next;for(;f!==t;){if(f.x>=h&&f.x<=d&&f.y>=u&&f.y<=p&&Fo(s,a,r,l,o,c,f.x,f.y)&&tn(f.prev,f,f.next)>=0)return!1;f=f.next}return!0}function Kg(i,t,e,n){let s=i.prev,r=i,o=i.next;if(tn(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,u=r.y,d=o.y,p=Math.min(a,l,c),f=Math.min(h,u,d),x=Math.max(a,l,c),m=Math.max(h,u,d),g=Cu(p,f,t,e,n),_=Cu(x,m,t,e,n),v=i.prevZ,M=i.nextZ;for(;v&&v.z>=g&&M&&M.z<=_;){if(v.x>=p&&v.x<=x&&v.y>=f&&v.y<=m&&v!==s&&v!==o&&Fo(a,h,l,u,c,d,v.x,v.y)&&tn(v.prev,v,v.next)>=0||(v=v.prevZ,M.x>=p&&M.x<=x&&M.y>=f&&M.y<=m&&M!==s&&M!==o&&Fo(a,h,l,u,c,d,M.x,M.y)&&tn(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;v&&v.z>=g;){if(v.x>=p&&v.x<=x&&v.y>=f&&v.y<=m&&v!==s&&v!==o&&Fo(a,h,l,u,c,d,v.x,v.y)&&tn(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;M&&M.z<=_;){if(M.x>=p&&M.x<=x&&M.y>=f&&M.y<=m&&M!==s&&M!==o&&Fo(a,h,l,u,c,d,M.x,M.y)&&tn(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function jg(i,t){let e=i;do{let n=e.prev,s=e.next.next;!io(n,s)&&Qp(n,e,e.next,s)&&ca(n,s)&&ca(s,n)&&(t.push(n.i,e.i,s.i),ha(e),ha(e.next),e=i=s),e=e.next}while(e!==i);return or(e)}function Qg(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&lx(o,a)){let l=t0(o,a);o=or(o,o.next),l=or(l,l.next),la(o,t,e,n,s,r,0),la(l,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function tx(i,t,e,n){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*n,l=r<o-1?t[r+1]*n:i.length,c=Kp(i,a,l,n,!1);c===c.next&&(c.steiner=!0),s.push(ax(c))}s.sort(ex);for(let r=0;r<s.length;r++)e=nx(s[r],e);return e}function ex(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function nx(i,t){let e=ix(i,t);if(!e)return t;let n=t0(e,i);return or(n,n.next),or(e,e.next)}function ix(i,t){let e=t,n=i.x,s=i.y,r=-1/0,o;if(io(i,e))return e;do{if(io(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let u=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=n&&u>r&&(r=u,o=e.x<e.next.x?e:e.next,u===n))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;e=o;do{if(n>=e.x&&e.x>=l&&n!==e.x&&jp(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){let u=Math.abs(s-e.y)/(n-e.x);ca(e,i)&&(u<h||u===h&&(e.x>o.x||e.x===o.x&&sx(o,e)))&&(o=e,h=u)}e=e.next}while(e!==a);return o}function sx(i,t){return tn(i.prev,i,t.prev)<0&&tn(t.next,i,i.next)<0}function rx(i,t,e,n){let s=i;do s.z===0&&(s.z=Cu(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,ox(s)}function ox(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let o=n,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,e*=2}while(t>1);return i}function Cu(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function ax(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function jp(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function Fo(i,t,e,n,s,r,o,a){return!(i===o&&t===a)&&jp(i,t,e,n,s,r,o,a)}function lx(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!cx(i,t)&&(ca(i,t)&&ca(t,i)&&hx(i,t)&&(tn(i.prev,i,t.prev)||tn(i,t.prev,t))||io(i,t)&&tn(i.prev,i,i.next)>0&&tn(t.prev,t,t.next)>0)}function tn(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function io(i,t){return i.x===t.x&&i.y===t.y}function Qp(i,t,e,n){let s=El(tn(i,t,e)),r=El(tn(i,t,n)),o=El(tn(e,n,i)),a=El(tn(e,n,t));return!!(s!==r&&o!==a||s===0&&Sl(i,e,t)||r===0&&Sl(i,n,t)||o===0&&Sl(e,i,n)||a===0&&Sl(e,t,n))}function Sl(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function El(i){return i>0?1:i<0?-1:0}function cx(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Qp(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function ca(i,t){return tn(i.prev,i,i.next)<0?tn(i,t,i.next)>=0&&tn(i,i.prev,t)>=0:tn(i,t,i.prev)<0||tn(i,i.next,t)<0}function hx(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function t0(i,t){let e=Iu(i.i,i.x,i.y),n=Iu(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function np(i,t,e,n){let s=Iu(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function ha(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Iu(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function ux(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var Pu=class{static triangulate(t,e,n=2){return Zg(t,e,n)}},ir=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];ip(t),sp(n,t);let o=t.length;e.forEach(ip);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,sp(n,e[l]);let a=Pu.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function ip(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function sp(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var ua=class i extends ze{constructor(t=new no([new _t(.5,.5),new _t(-.5,.5),new _t(-.5,-.5),new _t(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let a=0,l=t.length;a<l;a++){let c=t[a];o(c)}this.setAttribute("position",new le(s,3)),this.setAttribute("uv",new le(r,2)),this.computeVertexNormals();function o(a){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,p=e.bevelThickness!==void 0?e.bevelThickness:.2,f=e.bevelSize!==void 0?e.bevelSize:p-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,g=e.extrudePath,_=e.UVGenerator!==void 0?e.UVGenerator:dx,v,M=!1,S,T,y,b;if(g){v=g.getSpacedPoints(h),M=!0,d=!1;let ot=g.isCatmullRomCurve3?g.closed:!1;S=g.computeFrenetFrames(h,ot),T=new I,y=new I,b=new I}d||(m=0,p=0,f=0,x=0);let R=a.extractPoints(c),P=R.shape,A=R.holes;if(!ir.isClockWise(P)){P=P.reverse();for(let ot=0,Mt=A.length;ot<Mt;ot++){let gt=A[ot];ir.isClockWise(gt)&&(A[ot]=gt.reverse())}}function G(ot){let gt=10000000000000001e-36,Nt=ot[0];for(let At=1;At<=ot.length;At++){let re=At%ot.length,Gt=ot[re],xe=Gt.x-Nt.x,Me=Gt.y-Nt.y,Ce=xe*xe+Me*Me,k=Math.max(Math.abs(Gt.x),Math.abs(Gt.y),Math.abs(Nt.x),Math.abs(Nt.y)),an=gt*k*k;if(Ce<=an){ot.splice(re,1),At--;continue}Nt=Gt}}G(P),A.forEach(G);let D=A.length,L=P;for(let ot=0;ot<D;ot++){let Mt=A[ot];P=P.concat(Mt)}function H(ot,Mt,gt){return Mt||Kt("ExtrudeGeometry: vec does not exist"),ot.clone().addScaledVector(Mt,gt)}let U=P.length;function W(ot,Mt,gt){let Nt,At,re,Gt=ot.x-Mt.x,xe=ot.y-Mt.y,Me=gt.x-ot.x,Ce=gt.y-ot.y,k=Gt*Gt+xe*xe,an=Gt*Ce-xe*Me;if(Math.abs(an)>Number.EPSILON){let ge=Math.sqrt(k),Ve=Math.sqrt(Me*Me+Ce*Ce),Et=Mt.x-xe/ge,nn=Mt.y+Gt/ge,Yt=gt.x-Ce/Ve,jt=gt.y+Me/Ve,C=((Yt-Et)*Ce-(jt-nn)*Me)/(Gt*Ce-xe*Me);Nt=Et+Gt*C-ot.x,At=nn+xe*C-ot.y;let E=Nt*Nt+At*At;if(E<=2)return new _t(Nt,At);re=Math.sqrt(E/2)}else{let ge=!1;Gt>Number.EPSILON?Me>Number.EPSILON&&(ge=!0):Gt<-Number.EPSILON?Me<-Number.EPSILON&&(ge=!0):Math.sign(xe)===Math.sign(Ce)&&(ge=!0),ge?(Nt=-xe,At=Gt,re=Math.sqrt(k)):(Nt=Gt,At=xe,re=Math.sqrt(k/2))}return new _t(Nt/re,At/re)}let F=[];for(let ot=0,Mt=L.length,gt=Mt-1,Nt=ot+1;ot<Mt;ot++,gt++,Nt++)gt===Mt&&(gt=0),Nt===Mt&&(Nt=0),F[ot]=W(L[ot],L[gt],L[Nt]);let V=[],X,K=F.concat();for(let ot=0,Mt=D;ot<Mt;ot++){let gt=A[ot];X=[];for(let Nt=0,At=gt.length,re=At-1,Gt=Nt+1;Nt<At;Nt++,re++,Gt++)re===At&&(re=0),Gt===At&&(Gt=0),X[Nt]=W(gt[Nt],gt[re],gt[Gt]);V.push(X),K=K.concat(X)}let Y;if(m===0)Y=ir.triangulateShape(L,A);else{let ot=[],Mt=[];for(let gt=0;gt<m;gt++){let Nt=gt/m,At=p*Math.cos(Nt*Math.PI/2),re=f*Math.sin(Nt*Math.PI/2)+x;for(let Gt=0,xe=L.length;Gt<xe;Gt++){let Me=H(L[Gt],F[Gt],re);Bt(Me.x,Me.y,-At),Nt===0&&ot.push(Me)}for(let Gt=0,xe=D;Gt<xe;Gt++){let Me=A[Gt];X=V[Gt];let Ce=[];for(let k=0,an=Me.length;k<an;k++){let ge=H(Me[k],X[k],re);Bt(ge.x,ge.y,-At),Nt===0&&Ce.push(ge)}Nt===0&&Mt.push(Ce)}}Y=ir.triangulateShape(ot,Mt)}let z=Y.length,st=f+x;for(let ot=0;ot<U;ot++){let Mt=d?H(P[ot],K[ot],st):P[ot];M?(y.copy(S.normals[0]).multiplyScalar(Mt.x),T.copy(S.binormals[0]).multiplyScalar(Mt.y),b.copy(v[0]).add(y).add(T),Bt(b.x,b.y,b.z)):Bt(Mt.x,Mt.y,0)}for(let ot=1;ot<=h;ot++)for(let Mt=0;Mt<U;Mt++){let gt=d?H(P[Mt],K[Mt],st):P[Mt];M?(y.copy(S.normals[ot]).multiplyScalar(gt.x),T.copy(S.binormals[ot]).multiplyScalar(gt.y),b.copy(v[ot]).add(y).add(T),Bt(b.x,b.y,b.z)):Bt(gt.x,gt.y,u/h*ot)}for(let ot=m-1;ot>=0;ot--){let Mt=ot/m,gt=p*Math.cos(Mt*Math.PI/2),Nt=f*Math.sin(Mt*Math.PI/2)+x;for(let At=0,re=L.length;At<re;At++){let Gt=H(L[At],F[At],Nt);Bt(Gt.x,Gt.y,u+gt)}for(let At=0,re=A.length;At<re;At++){let Gt=A[At];X=V[At];for(let xe=0,Me=Gt.length;xe<Me;xe++){let Ce=H(Gt[xe],X[xe],Nt);M?Bt(Ce.x,Ce.y+v[h-1].y,v[h-1].x+gt):Bt(Ce.x,Ce.y,u+gt)}}}ht(),Pt();function ht(){let ot=s.length/3;if(d){let Mt=0,gt=U*Mt;for(let Nt=0;Nt<z;Nt++){let At=Y[Nt];Re(At[2]+gt,At[1]+gt,At[0]+gt)}Mt=h+m*2,gt=U*Mt;for(let Nt=0;Nt<z;Nt++){let At=Y[Nt];Re(At[0]+gt,At[1]+gt,At[2]+gt)}}else{for(let Mt=0;Mt<z;Mt++){let gt=Y[Mt];Re(gt[2],gt[1],gt[0])}for(let Mt=0;Mt<z;Mt++){let gt=Y[Mt];Re(gt[0]+U*h,gt[1]+U*h,gt[2]+U*h)}}n.addGroup(ot,s.length/3-ot,0)}function Pt(){let ot=s.length/3,Mt=0;ut(L,Mt),Mt+=L.length;for(let gt=0,Nt=A.length;gt<Nt;gt++){let At=A[gt];ut(At,Mt),Mt+=At.length}n.addGroup(ot,s.length/3-ot,1)}function ut(ot,Mt){let gt=ot.length;for(;--gt>=0;){let Nt=gt,At=gt-1;At<0&&(At=ot.length-1);for(let re=0,Gt=h+m*2;re<Gt;re++){let xe=U*re,Me=U*(re+1),Ce=Mt+Nt+xe,k=Mt+At+xe,an=Mt+At+Me,ge=Mt+Nt+Me;Wt(Ce,k,an,ge)}}}function Bt(ot,Mt,gt){l.push(ot),l.push(Mt),l.push(gt)}function Re(ot,Mt,gt){ie(ot),ie(Mt),ie(gt);let Nt=s.length/3,At=_.generateTopUV(n,s,Nt-3,Nt-2,Nt-1);ae(At[0]),ae(At[1]),ae(At[2])}function Wt(ot,Mt,gt,Nt){ie(ot),ie(Mt),ie(Nt),ie(Mt),ie(gt),ie(Nt);let At=s.length/3,re=_.generateSideWallUV(n,s,At-6,At-3,At-2,At-1);ae(re[0]),ae(re[1]),ae(re[3]),ae(re[1]),ae(re[2]),ae(re[3])}function ie(ot){s.push(l[ot*3+0]),s.push(l[ot*3+1]),s.push(l[ot*3+2])}function ae(ot){r.push(ot.x),r.push(ot.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return fx(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];n.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Ru[s.type]().fromJSON(s)),new i(n,t.options)}},dx={generateTopUV:function(i,t,e,n,s){let r=t[e*3],o=t[e*3+1],a=t[n*3],l=t[n*3+1],c=t[s*3],h=t[s*3+1];return[new _t(r,o),new _t(a,l),new _t(c,h)]},generateSideWallUV:function(i,t,e,n,s,r){let o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],u=t[n*3+2],d=t[s*3],p=t[s*3+1],f=t[s*3+2],x=t[r*3],m=t[r*3+1],g=t[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new _t(o,1-l),new _t(c,1-u),new _t(d,1-f),new _t(x,1-g)]:[new _t(a,1-l),new _t(h,1-u),new _t(p,1-f),new _t(m,1-g)]}};function fx(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Ie=class i extends to{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var so=class i extends to{constructor(t=1,e=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},cs=class i extends ze{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,u=t/a,d=e/l,p=[],f=[],x=[],m=[];for(let g=0;g<h;g++){let _=g*d-o;for(let v=0;v<c;v++){let M=v*u-r;f.push(M,-_,0),x.push(0,0,1),m.push(v/a),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let _=0;_<a;_++){let v=_+c*g,M=_+c*(g+1),S=_+1+c*(g+1),T=_+1+c*g;p.push(v,M,T),p.push(M,S,T)}this.setIndex(p),this.setAttribute("position",new le(f,3)),this.setAttribute("normal",new le(x,3)),this.setAttribute("uv",new le(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var Zn=class i extends ze{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new I,d=new I,p=[],f=[],x=[],m=[];for(let g=0;g<=n;g++){let _=[],v=g/n,M=o+v*a,S=t*Math.cos(M),T=Math.sqrt(t*t-S*S),y=0;g===0&&o===0?y=.5/e:g===n&&l===Math.PI&&(y=-.5/e);for(let b=0;b<=e;b++){let R=b/e,P=s+R*r;u.x=-T*Math.cos(P),u.y=S,u.z=T*Math.sin(P),f.push(u.x,u.y,u.z),d.copy(u).normalize(),x.push(d.x,d.y,d.z),m.push(R+y,1-v),_.push(c++)}h.push(_)}for(let g=0;g<n;g++)for(let _=0;_<e;_++){let v=h[g][_+1],M=h[g][_],S=h[g+1][_],T=h[g+1][_+1];(g!==0||o>0)&&p.push(v,M,T),(g!==n-1||l<Math.PI)&&p.push(M,S,T)}this.setIndex(p),this.setAttribute("position",new le(f,3)),this.setAttribute("normal",new le(x,3)),this.setAttribute("uv",new le(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Us=class i extends ze{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],u=[],d=new I,p=new I,f=new I;for(let x=0;x<=n;x++){let m=o+x/n*a;for(let g=0;g<=s;g++){let _=g/s*r;p.x=(t+e*Math.cos(m))*Math.cos(_),p.y=(t+e*Math.cos(m))*Math.sin(_),p.z=e*Math.sin(m),c.push(p.x,p.y,p.z),d.x=t*Math.cos(_),d.y=t*Math.sin(_),f.subVectors(p,d).normalize(),h.push(f.x,f.y,f.z),u.push(g/s),u.push(x/n)}}for(let x=1;x<=n;x++)for(let m=1;m<=s;m++){let g=(s+1)*x+m-1,_=(s+1)*(x-1)+m-1,v=(s+1)*(x-1)+m,M=(s+1)*x+m;l.push(g,_,M),l.push(_,v,M)}this.setIndex(l),this.setAttribute("position",new le(c,3)),this.setAttribute("normal",new le(h,3)),this.setAttribute("uv",new le(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function pr(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(rp(s))s.isRenderTargetTexture?(Zt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(rp(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function Dn(i){let t={};for(let e=0;e<i.length;e++){let n=pr(i[e]);for(let s in n)t[s]=n[s]}return t}function rp(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function px(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function hd(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Se.workingColorSpace}var e0={clone:pr,merge:Dn},mx=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,gx=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Xi=class extends Vi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=mx,this.fragmentShader=gx,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=pr(t.uniforms),this.uniformsGroups=px(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new mt().setHex(s.value);break;case"v2":this.uniforms[n].value=new _t().fromArray(s.value);break;case"v3":this.uniforms[n].value=new I().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Je().fromArray(s.value);break;case"m3":this.uniforms[n].value=new te().fromArray(s.value);break;case"m4":this.uniforms[n].value=new ee().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},$l=class extends Xi{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var ar=class extends Vi{constructor(t){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new mt(16777215),this.specular=new mt(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new mt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ra,this.normalScale=new _t(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new $n,this.combine=_a,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.specular.copy(t.specular),this.shininess=t.shininess,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var je=class extends Vi{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new mt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new mt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ra,this.normalScale=new _t(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new $n,this.combine=_a,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Zl=class extends Vi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Fp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Jl=class extends Vi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Vr(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function wl(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Fs=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Kl=class extends Fs{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Eu,endingEnd:Eu}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case wu:r=t,a=2*e-n;break;case Tu:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case wu:o=t,l=2*n-e;break;case Tu:o=1,l=n+s[1]-s[0];break;default:o=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,p=this._weightNext,f=(n-e)/(s-e),x=f*f,m=x*f,g=-d*m+2*d*x-d*f,_=(1+d)*m+(-1.5-2*d)*x+(-.5+d)*f+1,v=(-1-p)*m+(1.5+p)*x+.5*f,M=p*m-p*x;for(let S=0;S!==a;++S)r[S]=g*o[h+S]+_*o[c+S]+v*o[l+S]+M*o[u+S];return r}},jl=class extends Fs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(n-e)/(s-e),u=1-h;for(let d=0;d!==a;++d)r[d]=o[c+d]*u+o[l+d]*h;return r}},Ql=class extends Fs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},tc=class extends Fs{interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this.inTangents,u=this.outTangents;if(!h||!u){let f=(n-e)/(s-e),x=1-f;for(let m=0;m!==a;++m)r[m]=o[c+m]*x+o[l+m]*f;return r}let d=a*2,p=t-1;for(let f=0;f!==a;++f){let x=o[c+f],m=o[l+f],g=p*d+f*2,_=u[g],v=u[g+1],M=t*d+f*2,S=h[M],T=h[M+1],y=yx(n,e,_,S,s);r[f]=n0(y,x,v,T,m)}return r}};function n0(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function xx(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function yx(i,t,e,n,s){let r=(i-t)/(s-t);for(let o=0;o<8;o++){let a=n0(r,t,e,n,s)-i;if(Math.abs(a)<1e-10)break;let l=xx(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var ai=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Vr(e,this.TimeBufferType),this.values=Vr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Vr(t.times,Array),values:Vr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),wl(t.settings)&&(n.settings={inTangents:Vr(t.settings.inTangents,Array),outTangents:Vr(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Ql(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new jl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Kl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new tc(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case ko:e=this.InterpolantFactoryMethodDiscrete;break;case Ol:e=this.InterpolantFactoryMethodLinear;break;case Rl:e=this.InterpolantFactoryMethodSmooth;break;case Su:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Zt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ko;case this.InterpolantFactoryMethodLinear:return Ol;case this.InterpolantFactoryMethodSmooth:return Rl;case this.InterpolantFactoryMethodBezier:return Su}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;wl(this.settings)&&(op(this.settings.inTangents,t),op(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;wl(this.settings)&&(ap(this.settings.inTangents,t),ap(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Kt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Kt("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){Kt("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){Kt("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&_g(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){Kt("KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Rl,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let u=a*n,d=u-n,p=u+n;for(let f=0;f!==n;++f){let x=e[u+f];if(x!==e[d+f]||x!==e[p+f]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let u=a*n,d=o*n;for(let p=0;p!==n;++p)e[d+p]=e[u+p]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,wl(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function op(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function ap(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}ai.prototype.ValueTypeName="";ai.prototype.TimeBufferType=Float32Array;ai.prototype.ValueBufferType=Float32Array;ai.prototype.DefaultInterpolation=Ol;var Bs=class extends ai{constructor(t,e,n){super(t,e,n)}};Bs.prototype.ValueTypeName="bool";Bs.prototype.ValueBufferType=Array;Bs.prototype.DefaultInterpolation=ko;Bs.prototype.InterpolantFactoryMethodLinear=void 0;Bs.prototype.InterpolantFactoryMethodSmooth=void 0;var ec=class extends ai{constructor(t,e,n,s){super(t,e,n,s)}};ec.prototype.ValueTypeName="color";var nc=class extends ai{constructor(t,e,n,s){super(t,e,n,s)}};nc.prototype.ValueTypeName="number";var ic=class extends Fs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)wn.slerpFlat(r,0,o,c-a,o,c,l);return r}},da=class extends ai{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new ic(this.times,this.values,this.getValueSize(),t)}};da.prototype.ValueTypeName="quaternion";da.prototype.InterpolantFactoryMethodSmooth=void 0;var Os=class extends ai{constructor(t,e,n){super(t,e,n)}};Os.prototype.ValueTypeName="string";Os.prototype.ValueBufferType=Array;Os.prototype.DefaultInterpolation=ko;Os.prototype.InterpolantFactoryMethodLinear=void 0;Os.prototype.InterpolantFactoryMethodSmooth=void 0;var sc=class extends ai{constructor(t,e,n,s){super(t,e,n,s)}};sc.prototype.ValueTypeName="vector";var rc=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let p=c[u],f=c[u+1];if(p.global&&(p.lastIndex=0),p.test(h))return f}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},i0=new rc,oc=class{constructor(t){this.manager=t!==void 0?t:i0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};oc.DEFAULT_MATERIAL_NAME="__DEFAULT";var lr=class extends Ke{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new mt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},fa=class extends lr{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ke.DEFAULT_UP),this.updateMatrix(),this.groundColor=new mt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},bu=new ee,lp=new I,cp=new I,ro=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new _t(512,512),this.mapType=Jn,this.map=null,this.mapPass=null,this.matrix=new ee,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ls,this._frameExtents=new _t(1,1),this._viewportCount=1,this._viewports=[new Je(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;lp.setFromMatrixPosition(t.matrixWorld),e.position.copy(lp),cp.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(cp),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){bu.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(bu,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===$r||t.reversedDepth?e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),e.multiply(bu)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Tl=new I,Al=new wn,zi=new I,pa=class extends Ke{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ee,this.projectionMatrix=new ee,this.projectionMatrixInverse=new ee,this.coordinateSystem=di,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Tl,Al,zi),zi.x===1&&zi.y===1&&zi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Tl,Al,zi.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(Tl,Al,zi),zi.x===1&&zi.y===1&&zi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Tl,Al,zi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Is=new I,hp=new _t,up=new _t,En=class extends pa{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Wo*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(jh*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Wo*2*Math.atan(Math.tan(jh*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Is.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Is.x,Is.y).multiplyScalar(-t/Is.z),Is.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Is.x,Is.y).multiplyScalar(-t/Is.z)}getViewSize(t,e){return this.getViewBounds(t,hp,up),e.subVectors(up,hp)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(jh*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Lu=class extends ro{constructor(){super(new En(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(t){let e=this.camera,n=Wo*2*t.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=t.distance||e.far;(n!==e.fov||s!==e.aspect||r!==e.far)&&(e.fov=n,e.aspect=s,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this.aspect=t.aspect,this}toJSON(){let t=super.toJSON();return t.focus=this.focus,t.aspect=this.aspect,t}},ma=class extends lr{constructor(t,e,n=0,s=Math.PI/3,r=0,o=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Ke.DEFAULT_UP),this.updateMatrix(),this.target=new Ke,this.distance=n,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new Lu}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.map=t.map,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.angle=this.angle,e.object.decay=this.decay,e.object.penumbra=this.penumbra,e.object.target=this.target.uuid,this.map&&this.map.isTexture&&(e.object.map=this.map.toJSON(t).uuid),e.object.shadow=this.shadow.toJSON(),e}},Du=class extends ro{constructor(){super(new En(90,1,.5,500)),this.isPointLightShadow=!0}},ga=class extends lr{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Du}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},xa=class extends pa{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Nu=class extends ro{constructor(){super(new xa(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ya=class extends lr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ke.DEFAULT_UP),this.updateMatrix(),this.target=new Ke,this.shadow=new Nu}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Wr=-90,Xr=1,oo=class extends Ke{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new En(Wr,Xr,t,e);s.layers=this.layers,this.add(s);let r=new En(Wr,Xr,t,e);r.layers=this.layers,this.add(r);let o=new En(Wr,Xr,t,e);o.layers=this.layers,this.add(o);let a=new En(Wr,Xr,t,e);a.layers=this.layers,this.add(a);let l=new En(Wr,Xr,t,e);l.layers=this.layers,this.add(l);let c=new En(Wr,Xr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===di)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===$r)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),f=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=x,t.setRenderTarget(n,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,d,p),t.xr.enabled=f,n.texture.needsPMREMUpdate=!0}},ac=class extends En{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var ud="\\[\\]\\.:\\/",_x=new RegExp("["+ud+"]","g"),dd="[^"+ud+"]",Mx="[^"+ud.replace("\\.","")+"]",vx=/((?:WC+[\/:])*)/.source.replace("WC",dd),bx=/(WCOD+)?/.source.replace("WCOD",Mx),Sx=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",dd),Ex=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",dd),wx=new RegExp("^"+vx+bx+Sx+Ex+"$"),Tx=["material","materials","bones","map"],Uu=class{constructor(t,e,n){let s=n||$e.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},$e=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(_x,"")}static parseTrackName(t){let e=wx.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Tx.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Zt("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){Kt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Kt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Kt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Kt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Kt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Kt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){Kt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;Kt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Kt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Kt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};$e.Composite=Uu;$e.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};$e.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};$e.prototype.GetterByBindingType=[$e.prototype._getValue_direct,$e.prototype._getValue_array,$e.prototype._getValue_arrayElement,$e.prototype._getValue_toArray];$e.prototype.SetterByBindingTypeAndVersioning=[[$e.prototype._setValue_direct,$e.prototype._setValue_direct_setNeedsUpdate,$e.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[$e.prototype._setValue_array,$e.prototype._setValue_array_setNeedsUpdate,$e.prototype._setValue_array_setMatrixWorldNeedsUpdate],[$e.prototype._setValue_arrayElement,$e.prototype._setValue_arrayElement_setNeedsUpdate,$e.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[$e.prototype._setValue_fromArray,$e.prototype._setValue_fromArray_setNeedsUpdate,$e.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var pS=new Float32Array(1);var yd=class yd{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};yd.prototype.isMatrix2=!0;var Fu=yd;function fd(i,t,e,n){let s=Ax(n);switch(e){case td:return i*t;case mc:return i*t/s.components*s.byteLength;case gc:return i*t/s.components*s.byteLength;case ks:return i*t*2/s.components*s.byteLength;case xc:return i*t*2/s.components*s.byteLength;case ed:return i*t*3/s.components*s.byteLength;case Pi:return i*t*4/s.components*s.byteLength;case yc:return i*t*4/s.components*s.byteLength;case ba:case Sa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ea:case wa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Mc:case bc:return Math.max(i,16)*Math.max(t,8)/4;case _c:case vc:return Math.max(i,8)*Math.max(t,8)/2;case Sc:case Ec:case Tc:case Ac:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case wc:case Ta:case Rc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Cc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ic:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Pc:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Lc:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Dc:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Nc:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Uc:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Fc:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Bc:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Oc:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case zc:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case kc:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Hc:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Gc:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Vc:case Wc:case Xc:return Math.ceil(i/4)*Math.ceil(t/4)*16;case qc:case Yc:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Aa:case $c:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Ax(i){switch(i){case Jn:case Ju:return{byteLength:1,components:1};case ho:case Ku:case Ii:return{byteLength:2,components:1};case fc:case pc:return{byteLength:2,components:4};case Ci:case dc:case fi:return{byteLength:4,components:1};case ju:case Qu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window!="undefined"&&(window.__THREE__?Zt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function w0(){let i=null,t=!1,e=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Ux(i){let t=new WeakMap;function e(a,l){let c=a.array,h=a.usage,u=c.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,c,h),a.onUploadCallback();let p;if(c instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array!="undefined"&&c instanceof Float16Array)p=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=i.SHORT;else if(c instanceof Uint32Array)p=i.UNSIGNED_INT;else if(c instanceof Int32Array)p=i.INT;else if(c instanceof Int8Array)p=i.BYTE;else if(c instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,l,c){let h=l.array,u=l.updateRanges;if(i.bindBuffer(c,a),u.length===0)i.bufferSubData(c,0,h);else{u.sort((p,f)=>p.start-f.start);let d=0;for(let p=1;p<u.length;p++){let f=u[d],x=u[p];x.start<=f.start+f.count+1?f.count=Math.max(f.count,x.start+x.count-f.start):(++d,u[d]=x)}u.length=d+1;for(let p=0,f=u.length;p<f;p++){let x=u[p];i.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(i.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var Fx=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Bx=`#ifdef USE_ALPHAHASH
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
#endif`,Ox=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,zx=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,kx=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Hx=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Gx=`#ifdef USE_AOMAP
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
#endif`,Vx=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Wx=`#ifdef USE_BATCHING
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
#endif`,Xx=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,qx=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Yx=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,$x=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Zx=`#ifdef USE_IRIDESCENCE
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
#endif`,Jx=`#ifdef USE_BUMPMAP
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
#endif`,Kx=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,jx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Qx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,ty=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,ey=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,ny=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,iy=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,sy=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,ry=`#define PI 3.141592653589793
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
} // validated`,oy=`vec3 transformedNormal = objectNormal;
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
#endif`,ay=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,ly=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,cy=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,hy=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,uy="gl_FragColor = linearToOutputTexel( gl_FragColor );",dy=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,fy=`#ifdef USE_ENVMAP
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
#endif`,py=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,my=`#ifdef USE_ENVMAP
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
#endif`,gy=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,xy=`#ifdef USE_ENVMAP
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
#endif`,yy=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,_y=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,My=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,vy=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,by=`#ifdef USE_GRADIENTMAP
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
}`,Sy=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Ey=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,wy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Ty=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Ay=`#ifdef USE_ENVMAP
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
#endif`,Ry=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Cy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Iy=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Py=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Ly=`PhysicalMaterial material;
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
#endif`,Dy=`uniform sampler2D dfgLUT;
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
}`,Ny=`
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
#endif`,Uy=`#if defined( RE_IndirectDiffuse )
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
#endif`,Fy=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,By=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Oy=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,zy=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ky=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Hy=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Gy=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Vy=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Wy=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Xy=`#if defined( USE_POINTS_UV )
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
#endif`,qy=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Yy=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,$y=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Zy=`#if defined( USE_MORPHCOLORS )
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
#endif`,Jy=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ky=`#ifdef USE_MORPHTARGETS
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
#endif`,jy=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Qy=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,t_=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,e_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,n_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,i_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,s_=`#ifdef USE_NORMALMAP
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
#endif`,r_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,o_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,a_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,l_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,c_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,h_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,u_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,d_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,f_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,p_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,m_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,g_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,x_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,y_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,__=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,M_=`float getShadowMask() {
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
}`,v_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,b_=`#ifdef USE_SKINNING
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
#endif`,S_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,E_=`#ifdef USE_SKINNING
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
#endif`,w_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,T_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,A_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,R_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,C_=`#ifdef USE_TRANSMISSION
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
#endif`,I_=`#ifdef USE_TRANSMISSION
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
#endif`,P_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,L_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,D_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,N_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,U_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,F_=`uniform sampler2D t2D;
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
}`,B_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,O_=`uniform float backgroundBlurriness;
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
}`,z_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,k_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,H_=`#include <common>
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
}`,G_=`#if DEPTH_PACKING == 3200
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
}`,V_=`#define DISTANCE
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
}`,W_=`#define DISTANCE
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
}`,X_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,q_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Y_=`uniform float scale;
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
}`,$_=`uniform vec3 diffuse;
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
}`,Z_=`#include <common>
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
}`,J_=`uniform vec3 diffuse;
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
}`,K_=`#define LAMBERT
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
}`,j_=`#define LAMBERT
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
}`,Q_=`#define MATCAP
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
}`,tM=`#define MATCAP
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
}`,eM=`#define NORMAL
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
}`,nM=`#define NORMAL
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
}`,iM=`#define PHONG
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
}`,sM=`#define PHONG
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
}`,rM=`#define STANDARD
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
}`,oM=`#define STANDARD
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
}`,aM=`#define TOON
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
}`,lM=`#define TOON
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
}`,cM=`uniform float size;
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
}`,hM=`uniform vec3 diffuse;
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
}`,uM=`#include <common>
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
}`,dM=`uniform vec3 color;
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
}`,fM=`uniform float rotation;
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
}`,pM=`uniform vec3 diffuse;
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
}`,fe={alphahash_fragment:Fx,alphahash_pars_fragment:Bx,alphamap_fragment:Ox,alphamap_pars_fragment:zx,alphatest_fragment:kx,alphatest_pars_fragment:Hx,aomap_fragment:Gx,aomap_pars_fragment:Vx,batching_pars_vertex:Wx,batching_vertex:Xx,begin_vertex:qx,beginnormal_vertex:Yx,bsdfs:$x,iridescence_fragment:Zx,bumpmap_pars_fragment:Jx,clipping_planes_fragment:Kx,clipping_planes_pars_fragment:jx,clipping_planes_pars_vertex:Qx,clipping_planes_vertex:ty,color_fragment:ey,color_pars_fragment:ny,color_pars_vertex:iy,color_vertex:sy,common:ry,defaultnormal_vertex:oy,displacementmap_pars_vertex:ay,displacementmap_vertex:ly,emissivemap_fragment:cy,emissivemap_pars_fragment:hy,colorspace_fragment:uy,colorspace_pars_fragment:dy,envmap_fragment:fy,envmap_common_pars_fragment:py,envmap_pars_fragment:my,envmap_pars_vertex:gy,envmap_physical_pars_fragment:Ay,envmap_vertex:xy,fog_vertex:yy,fog_pars_vertex:_y,fog_fragment:My,fog_pars_fragment:vy,gradientmap_pars_fragment:by,lightmap_pars_fragment:Sy,lights_lambert_fragment:Ey,lights_lambert_pars_fragment:wy,lights_pars_begin:Ty,lights_toon_fragment:Ry,lights_toon_pars_fragment:Cy,lights_phong_fragment:Iy,lights_phong_pars_fragment:Py,lights_physical_fragment:Ly,lights_physical_pars_fragment:Dy,lights_fragment_begin:Ny,lights_fragment_maps:Uy,lights_fragment_end:Fy,lightprobes_pars_fragment:By,logdepthbuf_fragment:Oy,logdepthbuf_pars_fragment:zy,logdepthbuf_pars_vertex:ky,logdepthbuf_vertex:Hy,map_fragment:Gy,map_pars_fragment:Vy,map_particle_fragment:Wy,map_particle_pars_fragment:Xy,metalnessmap_fragment:qy,metalnessmap_pars_fragment:Yy,morphinstance_vertex:$y,morphcolor_vertex:Zy,morphnormal_vertex:Jy,morphtarget_pars_vertex:Ky,morphtarget_vertex:jy,normal_fragment_begin:Qy,normal_fragment_maps:t_,normal_pars_fragment:e_,normal_pars_vertex:n_,normal_vertex:i_,normalmap_pars_fragment:s_,clearcoat_normal_fragment_begin:r_,clearcoat_normal_fragment_maps:o_,clearcoat_pars_fragment:a_,iridescence_pars_fragment:l_,opaque_fragment:c_,packing:h_,premultiplied_alpha_fragment:u_,project_vertex:d_,dithering_fragment:f_,dithering_pars_fragment:p_,roughnessmap_fragment:m_,roughnessmap_pars_fragment:g_,shadowmap_pars_fragment:x_,shadowmap_pars_vertex:y_,shadowmap_vertex:__,shadowmask_pars_fragment:M_,skinbase_vertex:v_,skinning_pars_vertex:b_,skinning_vertex:S_,skinnormal_vertex:E_,specularmap_fragment:w_,specularmap_pars_fragment:T_,tonemapping_fragment:A_,tonemapping_pars_fragment:R_,transmission_fragment:C_,transmission_pars_fragment:I_,uv_pars_fragment:P_,uv_pars_vertex:L_,uv_vertex:D_,worldpos_vertex:N_,background_vert:U_,background_frag:F_,backgroundCube_vert:B_,backgroundCube_frag:O_,cube_vert:z_,cube_frag:k_,depth_vert:H_,depth_frag:G_,distance_vert:V_,distance_frag:W_,equirect_vert:X_,equirect_frag:q_,linedashed_vert:Y_,linedashed_frag:$_,meshbasic_vert:Z_,meshbasic_frag:J_,meshlambert_vert:K_,meshlambert_frag:j_,meshmatcap_vert:Q_,meshmatcap_frag:tM,meshnormal_vert:eM,meshnormal_frag:nM,meshphong_vert:iM,meshphong_frag:sM,meshphysical_vert:rM,meshphysical_frag:oM,meshtoon_vert:aM,meshtoon_frag:lM,points_vert:cM,points_frag:hM,shadow_vert:uM,shadow_frag:dM,sprite_vert:fM,sprite_frag:pM},It={common:{diffuse:{value:new mt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new te},alphaMap:{value:null},alphaMapTransform:{value:new te},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new te}},envmap:{envMap:{value:null},envMapRotation:{value:new te},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new te}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new te}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new te},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new te},normalScale:{value:new _t(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new te},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new te}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new te}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new te}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new mt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new mt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new te},alphaTest:{value:0},uvTransform:{value:new te}},sprite:{diffuse:{value:new mt(16777215)},opacity:{value:1},center:{value:new _t(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new te},alphaMap:{value:null},alphaMapTransform:{value:new te},alphaTest:{value:0}}},$i={basic:{uniforms:Dn([It.common,It.specularmap,It.envmap,It.aomap,It.lightmap,It.fog]),vertexShader:fe.meshbasic_vert,fragmentShader:fe.meshbasic_frag},lambert:{uniforms:Dn([It.common,It.specularmap,It.envmap,It.aomap,It.lightmap,It.emissivemap,It.bumpmap,It.normalmap,It.displacementmap,It.fog,It.lights,{emissive:{value:new mt(0)},envMapIntensity:{value:1}}]),vertexShader:fe.meshlambert_vert,fragmentShader:fe.meshlambert_frag},phong:{uniforms:Dn([It.common,It.specularmap,It.envmap,It.aomap,It.lightmap,It.emissivemap,It.bumpmap,It.normalmap,It.displacementmap,It.fog,It.lights,{emissive:{value:new mt(0)},specular:{value:new mt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:fe.meshphong_vert,fragmentShader:fe.meshphong_frag},standard:{uniforms:Dn([It.common,It.envmap,It.aomap,It.lightmap,It.emissivemap,It.bumpmap,It.normalmap,It.displacementmap,It.roughnessmap,It.metalnessmap,It.fog,It.lights,{emissive:{value:new mt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:fe.meshphysical_vert,fragmentShader:fe.meshphysical_frag},toon:{uniforms:Dn([It.common,It.aomap,It.lightmap,It.emissivemap,It.bumpmap,It.normalmap,It.displacementmap,It.gradientmap,It.fog,It.lights,{emissive:{value:new mt(0)}}]),vertexShader:fe.meshtoon_vert,fragmentShader:fe.meshtoon_frag},matcap:{uniforms:Dn([It.common,It.bumpmap,It.normalmap,It.displacementmap,It.fog,{matcap:{value:null}}]),vertexShader:fe.meshmatcap_vert,fragmentShader:fe.meshmatcap_frag},points:{uniforms:Dn([It.points,It.fog]),vertexShader:fe.points_vert,fragmentShader:fe.points_frag},dashed:{uniforms:Dn([It.common,It.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:fe.linedashed_vert,fragmentShader:fe.linedashed_frag},depth:{uniforms:Dn([It.common,It.displacementmap]),vertexShader:fe.depth_vert,fragmentShader:fe.depth_frag},normal:{uniforms:Dn([It.common,It.bumpmap,It.normalmap,It.displacementmap,{opacity:{value:1}}]),vertexShader:fe.meshnormal_vert,fragmentShader:fe.meshnormal_frag},sprite:{uniforms:Dn([It.sprite,It.fog]),vertexShader:fe.sprite_vert,fragmentShader:fe.sprite_frag},background:{uniforms:{uvTransform:{value:new te},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:fe.background_vert,fragmentShader:fe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new te}},vertexShader:fe.backgroundCube_vert,fragmentShader:fe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:fe.cube_vert,fragmentShader:fe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:fe.equirect_vert,fragmentShader:fe.equirect_frag},distance:{uniforms:Dn([It.common,It.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:fe.distance_vert,fragmentShader:fe.distance_frag},shadow:{uniforms:Dn([It.lights,It.fog,{color:{value:new mt(0)},opacity:{value:1}}]),vertexShader:fe.shadow_vert,fragmentShader:fe.shadow_frag}};$i.physical={uniforms:Dn([$i.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new te},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new te},clearcoatNormalScale:{value:new _t(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new te},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new te},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new te},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new te},sheen:{value:0},sheenColor:{value:new mt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new te},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new te},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new te},transmissionSamplerSize:{value:new _t},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new te},attenuationDistance:{value:0},attenuationColor:{value:new mt(0)},specularColor:{value:new mt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new te},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new te},anisotropyVector:{value:new _t},anisotropyMap:{value:null},anisotropyMapTransform:{value:new te}}]),vertexShader:fe.meshphysical_vert,fragmentShader:fe.meshphysical_frag};var Zc={r:0,b:0,g:0},mM=new ee,T0=new te;T0.set(-1,0,0,0,1,0,0,0,1);function gM(i,t,e,n,s,r){let o=new mt(0),a=s===!0?0:1,l,c,h=null,u=0,d=null;function p(_){let v=_.isScene===!0?_.background:null;if(v&&v.isTexture){let M=_.backgroundBlurriness>0;v=t.get(v,M)}return v}function f(_){let v=!1,M=p(_);M===null?m(o,a):M&&M.isColor&&(m(M,1),v=!0);let S=i.xr.getEnvironmentBlendMode();S==="additive"?e.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||v)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function x(_,v){let M=p(v);M&&M.isCubeTexture?(c===void 0&&(c=new kt(new at(1,1,1),new Xi({name:"BackgroundCubeMaterial",uniforms:pr($i.backgroundCube.uniforms),vertexShader:$i.backgroundCube.vertexShader,fragmentShader:$i.backgroundCube.fragmentShader,side:Tn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(S,T,y){this.matrixWorld.copyPosition(y.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=M,c.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(mM.makeRotationFromEuler(v.backgroundRotation)).transpose(),M.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(T0),c.material.toneMapped=Se.getTransfer(M.colorSpace)!==Be,(h!==M||u!==M.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,h=M,u=M.version,d=i.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null)):M&&M.isTexture&&(l===void 0&&(l=new kt(new cs(2,2),new Xi({name:"BackgroundMaterial",uniforms:pr($i.background.uniforms),vertexShader:$i.background.vertexShader,fragmentShader:$i.background.fragmentShader,side:zs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=M,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.toneMapped=Se.getTransfer(M.colorSpace)!==Be,M.matrixAutoUpdate===!0&&M.updateMatrix(),l.material.uniforms.uvTransform.value.copy(M.matrix),(h!==M||u!==M.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,h=M,u=M.version,d=i.toneMapping),l.layers.enableAll(),_.unshift(l,l.geometry,l.material,0,0,null))}function m(_,v){_.getRGB(Zc,hd(i)),e.buffers.color.setClear(Zc.r,Zc.g,Zc.b,v,r)}function g(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(_,v=1){o.set(_),a=v,m(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(_){a=_,m(o,a)},render:f,addToRenderList:x,dispose:g}}function xM(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,o=!1;function a(A,N,G,D,L){let H=!1,U=u(A,D,G,N);r!==U&&(r=U,c(r.object)),H=p(A,D,G,L),H&&f(A,D,G,L),L!==null&&t.update(L,i.ELEMENT_ARRAY_BUFFER),(H||o)&&(o=!1,M(A,N,G,D),L!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(L).buffer))}function l(){return i.createVertexArray()}function c(A){return i.bindVertexArray(A)}function h(A){return i.deleteVertexArray(A)}function u(A,N,G,D){let L=D.wireframe===!0,H=n[N.id];H===void 0&&(H={},n[N.id]=H);let U=A.isInstancedMesh===!0?A.id:0,W=H[U];W===void 0&&(W={},H[U]=W);let F=W[G.id];F===void 0&&(F={},W[G.id]=F);let V=F[L];return V===void 0&&(V=d(l()),F[L]=V),V}function d(A){let N=[],G=[],D=[];for(let L=0;L<e;L++)N[L]=0,G[L]=0,D[L]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:G,attributeDivisors:D,object:A,attributes:{},index:null}}function p(A,N,G,D){let L=r.attributes,H=N.attributes,U=0,W=G.getAttributes();for(let F in W)if(W[F].location>=0){let X=L[F],K=H[F];if(K===void 0&&(F==="instanceMatrix"&&A.instanceMatrix&&(K=A.instanceMatrix),F==="instanceColor"&&A.instanceColor&&(K=A.instanceColor)),X===void 0||X.attribute!==K||K&&X.data!==K.data)return!0;U++}return r.attributesNum!==U||r.index!==D}function f(A,N,G,D){let L={},H=N.attributes,U=0,W=G.getAttributes();for(let F in W)if(W[F].location>=0){let X=H[F];X===void 0&&(F==="instanceMatrix"&&A.instanceMatrix&&(X=A.instanceMatrix),F==="instanceColor"&&A.instanceColor&&(X=A.instanceColor));let K={};K.attribute=X,X&&X.data&&(K.data=X.data),L[F]=K,U++}r.attributes=L,r.attributesNum=U,r.index=D}function x(){let A=r.newAttributes;for(let N=0,G=A.length;N<G;N++)A[N]=0}function m(A){g(A,0)}function g(A,N){let G=r.newAttributes,D=r.enabledAttributes,L=r.attributeDivisors;G[A]=1,D[A]===0&&(i.enableVertexAttribArray(A),D[A]=1),L[A]!==N&&(i.vertexAttribDivisor(A,N),L[A]=N)}function _(){let A=r.newAttributes,N=r.enabledAttributes;for(let G=0,D=N.length;G<D;G++)N[G]!==A[G]&&(i.disableVertexAttribArray(G),N[G]=0)}function v(A,N,G,D,L,H,U){U===!0?i.vertexAttribIPointer(A,N,G,L,H):i.vertexAttribPointer(A,N,G,D,L,H)}function M(A,N,G,D){x();let L=D.attributes,H=G.getAttributes(),U=N.defaultAttributeValues;for(let W in H){let F=H[W];if(F.location>=0){let V=L[W];if(V===void 0&&(W==="instanceMatrix"&&A.instanceMatrix&&(V=A.instanceMatrix),W==="instanceColor"&&A.instanceColor&&(V=A.instanceColor)),V!==void 0){let X=V.normalized,K=V.itemSize,Y=t.get(V);if(Y===void 0)continue;let z=Y.buffer,st=Y.type,ht=Y.bytesPerElement,Pt=st===i.INT||st===i.UNSIGNED_INT||V.gpuType===dc;if(V.isInterleavedBufferAttribute){let ut=V.data,Bt=ut.isInterleavedBuffer===!0?ut.stride:ut.itemSize,Re=V.offset;if(ut.isInstancedInterleavedBuffer||ut.isInstancedBufferAttribute){for(let Wt=0;Wt<F.locationSize;Wt++)g(F.location+Wt,ut.meshPerAttribute);A.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=ut.meshPerAttribute*ut.count)}else for(let Wt=0;Wt<F.locationSize;Wt++)m(F.location+Wt);i.bindBuffer(i.ARRAY_BUFFER,z);for(let Wt=0;Wt<F.locationSize;Wt++)v(F.location+Wt,K/F.locationSize,st,X,Bt*ht,(Re+K/F.locationSize*Wt)*ht,Pt)}else{if(V.isInstancedBufferAttribute){for(let ut=0;ut<F.locationSize;ut++)g(F.location+ut,V.meshPerAttribute);A.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=V.meshPerAttribute*V.count)}else for(let ut=0;ut<F.locationSize;ut++)m(F.location+ut);i.bindBuffer(i.ARRAY_BUFFER,z);for(let ut=0;ut<F.locationSize;ut++)v(F.location+ut,K/F.locationSize,st,X,K*ht,K/F.locationSize*ut*ht,Pt)}}else if(U!==void 0){let X=U[W];if(X!==void 0)switch(X.length){case 2:i.vertexAttrib2fv(F.location,X);break;case 3:i.vertexAttrib3fv(F.location,X);break;case 4:i.vertexAttrib4fv(F.location,X);break;default:i.vertexAttrib1fv(F.location,X)}}}}_()}function S(){R();for(let A in n){let N=n[A];for(let G in N){let D=N[G];for(let L in D){let H=D[L];for(let U in H)h(H[U].object),delete H[U];delete D[L]}}delete n[A]}}function T(A){if(n[A.id]===void 0)return;let N=n[A.id];for(let G in N){let D=N[G];for(let L in D){let H=D[L];for(let U in H)h(H[U].object),delete H[U];delete D[L]}}delete n[A.id]}function y(A){for(let N in n){let G=n[N];for(let D in G){let L=G[D];if(L[A.id]===void 0)continue;let H=L[A.id];for(let U in H)h(H[U].object),delete H[U];delete L[A.id]}}}function b(A){for(let N in n){let G=n[N],D=A.isInstancedMesh===!0?A.id:0,L=G[D];if(L!==void 0){for(let H in L){let U=L[H];for(let W in U)h(U[W].object),delete U[W];delete L[H]}delete G[D],Object.keys(G).length===0&&delete n[N]}}}function R(){P(),o=!0,r!==s&&(r=s,c(r.object))}function P(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:R,resetDefaultState:P,dispose:S,releaseStatesOfGeometry:T,releaseStatesOfObject:b,releaseStatesOfProgram:y,initAttributes:x,enableAttribute:m,disableUnusedAttributes:_}}function yM(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function o(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function a(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let d=0;for(let p=0;p<h;p++)d+=c[p];e.update(d,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function _M(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let y=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(y.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(y){return!(y!==Pi&&n.convert(y)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(y){let b=y===Ii&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(y!==Jn&&y!==fi&&!b&&n.convert(y)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(y){if(y==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";y="mediump"}return y==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(Zt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&Zt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&Zt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),f=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),_=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),v=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),S=i.getParameter(i.MAX_SAMPLES),T=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:p,maxVertexTextures:f,maxTextureSize:x,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:_,maxVaryings:v,maxFragmentUniforms:M,maxSamples:S,samples:T}}function MM(i){let t=this,e=null,n=0,s=!1,r=!1,o=new Ai,a=new te,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let p=u.length!==0||d||n!==0||s;return s=d,n=u.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,p){let f=u.clippingPlanes,x=u.clipIntersection,m=u.clipShadows,g=i.get(u);if(!s||f===null||f.length===0||r&&!m)r?h(null):c();else{let _=r?0:n,v=_*4,M=g.clippingState||null;l.value=M,M=h(f,d,v,p);for(let S=0;S!==v;++S)M[S]=e[S];g.clippingState=M,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,d,p,f){let x=u!==null?u.length:0,m=null;if(x!==0){if(m=l.value,f!==!0||m===null){let g=p+x*4,_=d.matrixWorldInverse;a.getNormalMatrix(_),(m===null||m.length<g)&&(m=new Float32Array(g));for(let v=0,M=p;v!==x;++v,M+=4)o.copy(u[v]).applyMatrix4(_,a),o.normal.toArray(m,M),m[M+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}var Pa=class extends ri{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new ta(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new at(5,5,5),r=new Xi({name:"CubemapFromEquirect",uniforms:pr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Tn,blending:hr});r.uniforms.tEquirect.value=e;let o=new kt(s,r),a=e.minFilter;return e.minFilter===hs&&(e.minFilter=Gn),new oo(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},s0=256,vM=3,bM=20,A0=256,R0=16,SM=3,EM=new I,wM=new mt,Kc=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new oo(1,10,null),this._boxMesh=new kt(new at(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=EM}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,d=l.autoClearColor,p=l.autoClearDepth,f=l.autoClearStencil,x=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(t.background=l.getClearColor(wM));let m=new oo(n,s,h);return m.position.copy(a),m.update(l,t),l.autoClear=u,l.autoClearColor=d,l.autoClearDepth=p,l.autoClearStencil=f,t.background=x,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=a0(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=o0(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(s0,Zp(t))}_fromTexture(t,e){t.mapping===dr||t.mapping===co?this._setSize(t.image.length===0?s0:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=r0(t,!1,!1),n=Math.log2(t)-vM;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=r0(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===dr||t.mapping===co?(this._cubemapMaterial===null&&(this._cubemapMaterial=a0()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=o0()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=TM(),this._integrationMaterial=AM());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/R0);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-SM)r.roughness.value=a,this._renderCube(t,o,this._integrationMaterial);else{let l=a>0?Math.log2(e)+.5*Math.log2(6/(A0*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._renderCube(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=RM());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(t,0,n),s.envMap.value=t.texture,this._renderCube(r,0,n)}};function r0(i,t,e){return new Pa(i,{minFilter:hs,generateMipmaps:t,type:Ii,colorSpace:Ho,depthBuffer:e})}function La(i,t,e){return new Xi({name:i,uniforms:t,vertexShader:fe.cube_vert,fragmentShader:e,side:Tn,blending:hr,depthTest:!1,depthWrite:!1})}function TM(){return La("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${A0}u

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
	`)}function AM(){return La("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:R0}},`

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
	`)}function RM(){return La("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${bM}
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
	`)}function o0(){return La("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function a0(){return La("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function CM(i){let t=new WeakMap,e=new WeakMap,n=null;function s(d,p=!1){return d==null?null:p?o(d):r(d)}function r(d){if(d&&d.isTexture){let p=d.mapping;if(p===cc||p===hc)if(t.has(d)){let f=t.get(d).texture;return a(f,d.mapping)}else{let f=d.image;if(f&&f.height>0){let x=new Pa(f.height);return x.fromEquirectangularTexture(i,d),t.set(d,x),d.addEventListener("dispose",c),a(x.texture,d.mapping)}else return null}}return d}function o(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let p=d.mapping,f=p===cc||p===hc,x=p===dr||p===co;if(f||x){let m=e.get(d),g=m!==void 0?m.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==g)return n===null&&(n=new Kc(i)),m=f?n.fromEquirectangular(d,m):n.fromCubemap(d,m),m.texture.pmremVersion=d.pmremVersion,e.set(d,m),m.texture;if(m!==void 0)return m.texture;{let _=d.image;return f&&_&&_.height>0||x&&_&&l(_)?(n===null&&(n=new Kc(i)),m=f?n.fromEquirectangular(d):n.fromCubemap(d),m.texture.pmremVersion=d.pmremVersion,e.set(d,m),d.addEventListener("dispose",h),m.texture):null}}}return d}function a(d,p){return p===cc?d.mapping=dr:p===hc&&(d.mapping=co),d}function l(d){let p=0,f=6;for(let x=0;x<f;x++)d[x]!==void 0&&p++;return p===f}function c(d){let p=d.target;p.removeEventListener("dispose",c);let f=t.get(p);f!==void 0&&(t.delete(p),f.dispose())}function h(d){let p=d.target;p.removeEventListener("dispose",h);let f=e.get(p);f!==void 0&&(e.delete(p),f.dispose())}function u(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function IM(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Bo("WebGLRenderer: "+n+" extension not supported."),s}}}function PM(i,t,e,n){let s={},r=new WeakMap,o=new FinalizationRegistry(f=>delete s[f]);function a(f){l(f.target)}function l(f){f.index!==null&&t.remove(f.index);for(let m in f.attributes)t.remove(f.attributes[m]);f.removeEventListener("dispose",a),delete s[f.id],o.unregister(f);let x=r.get(f);x&&(t.remove(x),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function c(f,x){return s[x.id]!==void 0||(x.addEventListener("dispose",a),s[x.id]=new WeakRef(x),o.register(x,x.id,x),e.memory.geometries++),x}function h(f){let x=f.attributes;for(let m in x)t.update(x[m],i.ARRAY_BUFFER)}function u(f){let x=f.index,m=f.attributes.position,g=0;if(m===void 0)return;let _=x!==null?x.array.length:m.array.length/3-1,v=m.count>=65535?Jo:Zo,M=new v(Math.ceil(_/3)*6,1),S=M.array;if(x!==null){let y=x.array;g=x.version;for(let b=0,R=0;b<_;b+=3){let P=y[b+0],A=y[b+1],N=y[b+2];S[R++]=P,S[R++]=A,S[R++]=A,S[R++]=N,S[R++]=N,S[R++]=P}}else{g=m.version;for(let y=0,b=0;y<_;y+=3){let R=y+0,P=y+1,A=y+2;S[b++]=R,S[b++]=P,S[b++]=P,S[b++]=A,S[b++]=A,S[b++]=R}}M.version=g;let T=r.get(f);T&&t.remove(T),r.set(f,M)}function d(f){let x=r.get(f);if(x){let m=f.index;m!==null&&x.version<m.version&&u(f)}else u(f);return r.get(f)}function p(){for(let f in s){let x=s[f].deref();x!==void 0&&l(x)}}return{get:c,update:h,getWireframeAttribute:d,dispose:p}}function LM(i,t,e){let n;function s(u){n=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function l(u,d){i.drawElements(n,d,r,u*o),e.update(d,n,1)}function c(u,d,p){p!==0&&(i.drawElementsInstanced(n,d,r,u*o,p),e.update(d,n,p))}function h(u,d,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,u,0,p);let x=0;for(let m=0;m<p;m++)x+=d[m];e.update(x,n,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function DM(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:Kt("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function NM(i,t,e){let n=new WeakMap,s=new Je;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(a);if(d===void 0||d.count!==u){let R=function(){y.dispose(),n.delete(a),a.removeEventListener("dispose",R)};d!==void 0&&d.texture.dispose();let p=a.morphAttributes.position!==void 0,f=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],_=a.morphAttributes.color||[],v=0;p===!0&&(v=1),f===!0&&(v=2),x===!0&&(v=3);let M=a.attributes.position.count*v,S=1;M>t.maxTextureSize&&(S=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let T=new Float32Array(M*S*4*u),y=new Xo(T,M,S,u);y.type=fi,y.needsUpdate=!0;let b=v*4;for(let P=0;P<u;P++){let A=m[P],N=g[P],G=_[P],D=M*S*4*P;for(let L=0;L<A.count;L++){let H=L*b;p===!0&&(s.fromBufferAttribute(A,L),T[D+H+0]=s.x,T[D+H+1]=s.y,T[D+H+2]=s.z,T[D+H+3]=0),f===!0&&(s.fromBufferAttribute(N,L),T[D+H+4]=s.x,T[D+H+5]=s.y,T[D+H+6]=s.z,T[D+H+7]=0),x===!0&&(s.fromBufferAttribute(G,L),T[D+H+8]=s.x,T[D+H+9]=s.y,T[D+H+10]=s.z,T[D+H+11]=G.itemSize===4?s.w:1)}}d={count:u,texture:y,size:new _t(M,S)},n.set(a,d),a.addEventListener("dispose",R)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let p=0;for(let x=0;x<c.length;x++)p+=c[x];let f=a.morphTargetsRelative?1:1-p;l.getUniforms().setValue(i,"morphTargetBaseInfluence",f),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function UM(i,t,e,n,s){let r=new WeakMap;function o(c){let h=s.render.frame,u=c.geometry,d=t.get(c,u);if(r.get(d)!==h&&(t.update(d),r.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let p=c.skeleton;r.get(p)!==h&&(p.update(),r.set(p,h))}return d}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:o,dispose:a}}var FM={[Vu]:"LINEAR_TONE_MAPPING",[Wu]:"REINHARD_TONE_MAPPING",[Xu]:"CINEON_TONE_MAPPING",[Ma]:"ACES_FILMIC_TONE_MAPPING",[Yu]:"AGX_TONE_MAPPING",[$u]:"NEUTRAL_TONE_MAPPING",[qu]:"CUSTOM_TONE_MAPPING"};function BM(i,t,e,n,s,r){let o=new ri(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new ze;h.setAttribute("position",new le([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new le([0,2,0,0,2,0],2));let u=new $l({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new kt(h,u),p=new xa(-1,1,1,-1,0,1),f=null,x=null,m=!1,g,_=null,v=[],M=!1;this.setSize=function(S,T){o.setSize(S,T),a!==null&&a.setSize(S,T),l!==null&&l.setSize(S,T);for(let y=0;y<v.length;y++){let b=v[y];b.setSize&&b.setSize(S,T)}},this.setEffects=function(S){v=S,M=v.length>0&&v[0].isRenderPass===!0;let T=o.width,y=o.height;v.length>0&&a===null&&(a=new ri(T,y,{type:Ii,depthBuffer:!1,stencilBuffer:!1}),l=new ri(T,y,{type:Ii,depthBuffer:!1,stencilBuffer:!1}));let b=s===!0&&v.some(R=>R.needsDepthTexture===!0);b!==(o.depthTexture!==null)&&(b===!0&&c===null&&(c=new ls(T,y),r===!0&&(c.format=us,c.type=fr)),o.dispose(),o.depthTexture=b?c:null,o.resolveDepthBuffer=b,o.storeMultisampledDepthBuffer=b);for(let R=0;R<v.length;R++){let P=v[R];P.setSize&&P.setSize(T,y),b&&P.needsDepthTexture===!0&&P.setDepthTexture&&P.setDepthTexture(c)}},this.begin=function(S,T){if(m||S.toneMapping===qi&&v.length===0)return!1;if(_=T,T!==null){let y=T.width,b=T.height;(o.width!==y||o.height!==b)&&this.setSize(y,b)}return M===!1&&S.setRenderTarget(o),g=S.toneMapping,S.toneMapping=qi,!0},this.hasRenderPass=function(){return M},this.end=function(S,T){S.toneMapping=g,m=!0;let y=o,b=a;for(let R=0;R<v.length;R++){let P=v[R];P.enabled!==!1&&(P.render(S,b,y,T),P.needsSwap!==!1&&(y=b,b=b===a?l:a))}if(f!==S.outputColorSpace||x!==S.toneMapping){f=S.outputColorSpace,x=S.toneMapping,u.defines={},Se.getTransfer(f)===Be&&(u.defines.SRGB_TRANSFER="");let R=FM[x];R&&(u.defines[R]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=y.texture,S.setRenderTarget(_),S.render(d,p),_=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),h.dispose(),u.dispose()}}var C0=new Vn,I0=new ls(1,1),P0=new ea(1),L0=new Xo,D0=new Hl,N0=new ta,l0=[],c0=[],h0=new Float32Array(16),u0=new Float32Array(9),d0=new Float32Array(4);function po(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=l0[s];if(r===void 0&&(r=new Float32Array(s),l0[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function pn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function mn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Qc(i,t){let e=c0[t];e===void 0&&(e=new Int32Array(t),c0[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function OM(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function zM(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(pn(e,t))return;i.uniform2fv(this.addr,t),mn(e,t)}}function kM(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(pn(e,t))return;i.uniform3fv(this.addr,t),mn(e,t)}}function HM(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(pn(e,t))return;i.uniform4fv(this.addr,t),mn(e,t)}}function GM(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(pn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),mn(e,t)}else{if(pn(e,n))return;d0.set(n),i.uniformMatrix2fv(this.addr,!1,d0),mn(e,n)}}function VM(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(pn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),mn(e,t)}else{if(pn(e,n))return;u0.set(n),i.uniformMatrix3fv(this.addr,!1,u0),mn(e,n)}}function WM(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(pn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),mn(e,t)}else{if(pn(e,n))return;h0.set(n),i.uniformMatrix4fv(this.addr,!1,h0),mn(e,n)}}function XM(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function qM(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(pn(e,t))return;i.uniform2iv(this.addr,t),mn(e,t)}}function YM(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(pn(e,t))return;i.uniform3iv(this.addr,t),mn(e,t)}}function $M(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(pn(e,t))return;i.uniform4iv(this.addr,t),mn(e,t)}}function ZM(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function JM(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(pn(e,t))return;i.uniform2uiv(this.addr,t),mn(e,t)}}function KM(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(pn(e,t))return;i.uniform3uiv(this.addr,t),mn(e,t)}}function jM(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(pn(e,t))return;i.uniform4uiv(this.addr,t),mn(e,t)}}function th(i){return i.version===0&&(i.compareFunction=sd,i.needsUpdate=!0),i}function QM(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=th(I0):r=C0,e.setTexture2D(t||r,s)}function tv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||D0,s)}function ev(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=th(P0):r=N0,e.setTextureCube(t||r,s)}function nv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||L0,s)}function iv(i){switch(i){case 5126:return OM;case 35664:return zM;case 35665:return kM;case 35666:return HM;case 35674:return GM;case 35675:return VM;case 35676:return WM;case 5124:case 35670:return XM;case 35667:case 35671:return qM;case 35668:case 35672:return YM;case 35669:case 35673:return $M;case 5125:return ZM;case 36294:return JM;case 36295:return KM;case 36296:return jM;case 35678:case 36198:case 36298:case 36306:case 35682:return QM;case 35679:case 36299:case 36307:return tv;case 35680:case 36300:case 36308:case 36293:return ev;case 36289:case 36303:case 36311:case 36292:return nv}}function sv(i,t){i.uniform1fv(this.addr,t)}function rv(i,t){let e=po(t,this.size,2);i.uniform2fv(this.addr,e)}function ov(i,t){let e=po(t,this.size,3);i.uniform3fv(this.addr,e)}function av(i,t){let e=po(t,this.size,4);i.uniform4fv(this.addr,e)}function lv(i,t){let e=po(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function cv(i,t){let e=po(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function hv(i,t){let e=po(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function uv(i,t){i.uniform1iv(this.addr,t)}function dv(i,t){i.uniform2iv(this.addr,t)}function fv(i,t){i.uniform3iv(this.addr,t)}function pv(i,t){i.uniform4iv(this.addr,t)}function mv(i,t){i.uniform1uiv(this.addr,t)}function gv(i,t){i.uniform2uiv(this.addr,t)}function xv(i,t){i.uniform3uiv(this.addr,t)}function yv(i,t){i.uniform4uiv(this.addr,t)}function _v(i,t,e){let n=this.cache,s=t.length,r=Qc(e,s);pn(n,r)||(i.uniform1iv(this.addr,r),mn(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=th(I0):o=C0;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function Mv(i,t,e){let n=this.cache,s=t.length,r=Qc(e,s);pn(n,r)||(i.uniform1iv(this.addr,r),mn(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||D0,r[o])}function vv(i,t,e){let n=this.cache,s=t.length,r=Qc(e,s);pn(n,r)||(i.uniform1iv(this.addr,r),mn(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=th(P0):o=N0;for(let a=0;a!==s;++a)e.setTextureCube(t[a]||o,r[a])}function bv(i,t,e){let n=this.cache,s=t.length,r=Qc(e,s);pn(n,r)||(i.uniform1iv(this.addr,r),mn(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||L0,r[o])}function Sv(i){switch(i){case 5126:return sv;case 35664:return rv;case 35665:return ov;case 35666:return av;case 35674:return lv;case 35675:return cv;case 35676:return hv;case 5124:case 35670:return uv;case 35667:case 35671:return dv;case 35668:case 35672:return fv;case 35669:case 35673:return pv;case 5125:return mv;case 36294:return gv;case 36295:return xv;case 36296:return yv;case 35678:case 36198:case 36298:case 36306:case 35682:return _v;case 35679:case 36299:case 36307:return Mv;case 35680:case 36300:case 36308:case 36293:return vv;case 36289:case 36303:case 36311:case 36292:return bv}}var vd=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=iv(e.type)}},bd=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Sv(e.type)}},Sd=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},_d=/(\w+)(\])?(\[|\.)?/g;function f0(i,t){i.seq.push(t),i.map[t.id]=t}function Ev(i,t,e){let n=i.name,s=n.length;for(_d.lastIndex=0;;){let r=_d.exec(n),o=_d.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){f0(e,c===void 0?new vd(a,i,t):new bd(a,i,t));break}else{let u=e.map[a];u===void 0&&(u=new Sd(a),f0(e,u)),e=u}}}var fo=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);Ev(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function p0(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var wv=37297,Tv=0;function Av(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var m0=new te;function Rv(i){Se._getMatrix(m0,Se.workingColorSpace,i);let t=`mat3( ${m0.elements.map(e=>e.toFixed(4))} )`;switch(Se.getTransfer(i)){case Go:return[t,"LinearTransferOETF"];case Be:return[t,"sRGBTransferOETF"];default:return Zt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function g0(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+Av(i.getShaderSource(t),a)}else return r}function Cv(i,t){let e=Rv(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Iv={[Vu]:"Linear",[Wu]:"Reinhard",[Xu]:"Cineon",[Ma]:"ACESFilmic",[Yu]:"AgX",[$u]:"Neutral",[qu]:"Custom"};function Pv(i,t){let e=Iv[t];return e===void 0?(Zt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Jc=new I;function Lv(){Se.getLuminanceCoefficients(Jc);let i=Jc.x.toFixed(4),t=Jc.y.toFixed(4),e=Jc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Dv(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ia).join(`
`)}function Nv(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Uv(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function Ia(i){return i!==""}function x0(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function y0(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Fv=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ed(i){return i.replace(Fv,Bv)}function Bv(i,t){let e=fe[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Ed(e)}var Ov=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function _0(i){return i.replace(Ov,zv)}function zv(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function M0(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var kv={[cr]:"SHADOWMAP_TYPE_PCF",[ao]:"SHADOWMAP_TYPE_VSM"};function Hv(i){return kv[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Gv={[co]:"ENVMAP_MODE_REFRACTION"};function Vv(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Gv[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Wv={[_a]:"ENVMAP_BLENDING_MULTIPLY",[Dp]:"ENVMAP_BLENDING_MIX",[Np]:"ENVMAP_BLENDING_ADD"};function Xv(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Wv[i.combine]||"ENVMAP_BLENDING_NONE"}function qv(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=Hv(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Vv(e),u=Xv(e),d=Dv(e),p=Nv(r),f=s.createProgram(),x,m,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(Ia).join(`
`),x.length>0&&(x+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(Ia).join(`
`),m.length>0&&(m+=`
`)):(x=[M0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ia).join(`
`),m=[M0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==qi?"#define TONE_MAPPING":"",e.toneMapping!==qi?fe.tonemapping_pars_fragment:"",e.toneMapping!==qi?Pv("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",fe.colorspace_pars_fragment,Cv("linearToOutputTexel",e.outputColorSpace),Lv(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ia).join(`
`)),o=Ed(o),o=x0(o,e),o=y0(o,e),a=Ed(a),a=x0(a,e),a=y0(a,e),o=_0(o),a=_0(a),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,x=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,m=["#define varying in",e.glslVersion===od?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===od?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let _=g+x+o,v=g+m+a,M=p0(s,s.VERTEX_SHADER,_),S=p0(s,s.FRAGMENT_SHADER,v);s.attachShader(f,M),s.attachShader(f,S),e.index0AttributeName!==void 0?s.bindAttribLocation(f,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(f,0,"position"),s.linkProgram(f);function T(P){if(i.debug.checkShaderErrors){let A=s.getProgramInfoLog(f)||"",N=s.getShaderInfoLog(M)||"",G=s.getShaderInfoLog(S)||"",D=A.trim(),L=N.trim(),H=G.trim(),U=!0,W=!0;if(s.getProgramParameter(f,s.LINK_STATUS)===!1)if(U=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,f,M,S);else{let F=g0(s,M,"vertex"),V=g0(s,S,"fragment");Kt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(f,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+D+`
`+F+`
`+V)}else D!==""?Zt("WebGLProgram: Program Info Log:",D):(L===""||H==="")&&(W=!1);W&&(P.diagnostics={runnable:U,programLog:D,vertexShader:{log:L,prefix:x},fragmentShader:{log:H,prefix:m}})}s.deleteShader(M),s.deleteShader(S),y=new fo(s,f),b=Uv(s,f)}let y;this.getUniforms=function(){return y===void 0&&T(this),y};let b;this.getAttributes=function(){return b===void 0&&T(this),b};let R=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=s.getProgramParameter(f,wv)),R},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(f),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Tv++,this.cacheKey=t,this.usedTimes=1,this.program=f,this.vertexShader=M,this.fragmentShader=S,this}var Yv=0,wd=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Td(t),e.set(t,n)),n}},Td=class{constructor(t){this.id=Yv++,this.code=t,this.usedTimes=0}};function $v(i){return i===ks||i===Ta||i===Aa}function Zv(i,t,e,n,s,r){let o=new qo,a=new wd,l=new Set,c=[],h=new Map,u=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(y){return l.add(y),y===0?"uv":`uv${y}`}function f(y,b,R,P,A,N){let G=P.fog,D=A.geometry,L=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?P.environment:null,H=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap,U=t.get(y.envMap||L,H),W=d[y.type],F=n.precision;y.precision!==null&&(F=n.getMaxPrecision(y.precision),F!==y.precision&&Zt("WebGLProgram.getParameters:",y.precision,"not supported, using",F,"instead."));let V=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,X=V!==void 0?V.length:0,K=0;D.morphAttributes.position!==void 0&&(K=1),D.morphAttributes.normal!==void 0&&(K=2),D.morphAttributes.color!==void 0&&(K=3);let Y,z,st,ht;if(W){let Ct=$i[W];Y=Ct.vertexShader,z=Ct.fragmentShader}else{Y=y.vertexShader,z=y.fragmentShader;let Ct=a.getVertexShaderStage(y),Oe=a.getFragmentShaderStage(y);a.update(y,Ct,Oe),st=Ct.id,ht=Oe.id}let Pt=i.getRenderTarget(),ut=i.state.buffers.depth.getReversed(),Bt=A.isInstancedMesh===!0,Re=A.isBatchedMesh===!0,Wt=!!y.map,ie=!!y.matcap,ae=!!U,ot=ae&&U.isPMREMTexture===!0,Mt=!!y.aoMap,gt=!!y.lightMap,Nt=!!y.bumpMap&&y.wireframe===!1,At=!!y.normalMap,re=!!y.displacementMap,Gt=!!y.emissiveMap,xe=!!y.metalnessMap,Me=!!y.roughnessMap,Ce=y.anisotropy>0,k=y.clearcoat>0,an=y.diffuseRoughness>0,ge=y.dispersion>0,Ve=y.retroreflectivity>0,Et=y.iridescence>0,nn=y.sheen>0,Yt=y.transmission>0,jt=Ce&&!!y.anisotropyMap,C=k&&!!y.clearcoatMap,E=k&&!!y.clearcoatNormalMap,$=k&&!!y.clearcoatRoughnessMap,lt=an&&!!y.diffuseRoughnessMap,rt=Et&&!!y.iridescenceMap,xt=Et&&!!y.iridescenceThicknessMap,wt=nn&&!!y.sheenColorMap,tt=nn&&!!y.sheenRoughnessMap,et=!!y.specularMap,vt=!!y.specularColorMap,B=!!y.specularIntensityMap,it=Yt&&!!y.transmissionMap,j=Yt&&!!y.thicknessMap,bt=!!y.gradientMap,dt=!!y.alphaMap,yt=y.alphaTest>0,Vt=!!y.alphaHash,de=!!y.extensions,ct=qi;y.toneMapped&&(Pt===null||Pt.isXRRenderTarget===!0)&&(ct=i.toneMapping);let Xt=ot?U.isCompressedCubeTexture?U.image[0].mipmaps:U.mipmaps:null,ce={shaderID:W,shaderType:y.type,shaderName:y.name,vertexShader:Y,fragmentShader:z,defines:y.defines,customVertexShaderID:st,customFragmentShaderID:ht,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:F,batching:Re,batchingColor:Re&&A._colorsTexture!==null,instancing:Bt,instancingColor:Bt&&A.instanceColor!==null,instancingMorph:Bt&&A.morphTexture!==null,outputColorSpace:Pt===null?i.outputColorSpace:Pt.isXRRenderTarget===!0?Pt.texture.colorSpace:Se.workingColorSpace,alphaToCoverage:!!y.alphaToCoverage,map:Wt,matcap:ie,envMap:ae,envMapMode:ae&&U.mapping,envMapPMREM:ot,envMapMaxLod:ot?Xt.length-1:null,envMapSize:ot?Xt[0].width:null,aoMap:Mt,lightMap:gt,bumpMap:Nt,normalMap:At,displacementMap:re,emissiveMap:Gt,normalMapObjectSpace:At&&y.normalMapType===Bp,normalMapTangentSpace:At&&y.normalMapType===Ra,packedNormalMap:At&&y.normalMapType===Ra&&$v(y.normalMap.format),metalnessMap:xe,roughnessMap:Me,anisotropy:Ce,anisotropyMap:jt,clearcoat:k,clearcoatMap:C,clearcoatNormalMap:E,clearcoatRoughnessMap:$,diffuseRoughness:an,diffuseRoughnessMap:lt,dispersion:ge,retroreflection:Ve,iridescence:Et,iridescenceMap:rt,iridescenceThicknessMap:xt,sheen:nn,sheenColorMap:wt,sheenRoughnessMap:tt,specularMap:et,specularColorMap:vt,specularIntensityMap:B,transmission:Yt,transmissionMap:it,thicknessMap:j,gradientMap:bt,opaque:y.transparent===!1&&y.blending===lo&&y.alphaToCoverage===!1,alphaMap:dt,alphaTest:yt,alphaHash:Vt,combine:y.combine,mapUv:Wt&&p(y.map.channel),aoMapUv:Mt&&p(y.aoMap.channel),lightMapUv:gt&&p(y.lightMap.channel),bumpMapUv:Nt&&p(y.bumpMap.channel),normalMapUv:At&&p(y.normalMap.channel),displacementMapUv:re&&p(y.displacementMap.channel),emissiveMapUv:Gt&&p(y.emissiveMap.channel),metalnessMapUv:xe&&p(y.metalnessMap.channel),roughnessMapUv:Me&&p(y.roughnessMap.channel),anisotropyMapUv:jt&&p(y.anisotropyMap.channel),clearcoatMapUv:C&&p(y.clearcoatMap.channel),clearcoatNormalMapUv:E&&p(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:$&&p(y.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:lt&&p(y.diffuseRoughnessMap.channel),iridescenceMapUv:rt&&p(y.iridescenceMap.channel),iridescenceThicknessMapUv:xt&&p(y.iridescenceThicknessMap.channel),sheenColorMapUv:wt&&p(y.sheenColorMap.channel),sheenRoughnessMapUv:tt&&p(y.sheenRoughnessMap.channel),specularMapUv:et&&p(y.specularMap.channel),specularColorMapUv:vt&&p(y.specularColorMap.channel),specularIntensityMapUv:B&&p(y.specularIntensityMap.channel),transmissionMapUv:it&&p(y.transmissionMap.channel),thicknessMapUv:j&&p(y.thicknessMap.channel),alphaMapUv:dt&&p(y.alphaMap.channel),vertexTangents:!!D.attributes.tangent&&(At||Ce),vertexNormals:!!D.attributes.normal,vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,pointsUvs:A.isPoints===!0&&!!D.attributes.uv&&(Wt||dt),fog:!!G,useFog:y.fog===!0,fogExp2:!!G&&G.isFogExp2,flatShading:y.wireframe===!1&&(y.flatShading===!0||D.attributes.normal===void 0&&At===!1&&(y.isMeshLambertMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isMeshPhysicalMaterial)),sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:ut,skinning:A.isSkinnedMesh===!0,hasPositionAttribute:D.attributes.position!==void 0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:X,morphTextureStride:K,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numLightProbeGrids:N.filter(Ct=>Ct.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:y.dithering,shadowMapEnabled:i.shadowMap.enabled&&R.length>0,shadowMapType:i.shadowMap.type,toneMapping:ct,decodeVideoTexture:Wt&&y.map.isVideoTexture===!0&&Se.getTransfer(y.map.colorSpace)===Be,decodeVideoTextureEmissive:Gt&&y.emissiveMap.isVideoTexture===!0&&Se.getTransfer(y.emissiveMap.colorSpace)===Be,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===hn,flipSided:y.side===Tn,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:de&&y.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(de&&y.extensions.multiDraw===!0||Re)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return ce.vertexUv1s=l.has(1),ce.vertexUv2s=l.has(2),ce.vertexUv3s=l.has(3),l.clear(),ce}function x(y){let b=[];if(y.shaderID?b.push(y.shaderID):(b.push(y.customVertexShaderID),b.push(y.customFragmentShaderID)),y.defines!==void 0)for(let R in y.defines)b.push(R),b.push(y.defines[R]);return y.isRawShaderMaterial===!1&&(m(b,y),g(b,y),b.push(i.outputColorSpace)),b.push(y.customProgramCacheKey),b.join()}function m(y,b){y.push(b.precision),y.push(b.outputColorSpace),y.push(b.envMapMode),y.push(b.envMapPMREM),y.push(b.envMapMaxLod),y.push(b.envMapSize),y.push(b.mapUv),y.push(b.alphaMapUv),y.push(b.lightMapUv),y.push(b.aoMapUv),y.push(b.bumpMapUv),y.push(b.normalMapUv),y.push(b.displacementMapUv),y.push(b.emissiveMapUv),y.push(b.metalnessMapUv),y.push(b.roughnessMapUv),y.push(b.anisotropyMapUv),y.push(b.clearcoatMapUv),y.push(b.clearcoatNormalMapUv),y.push(b.clearcoatRoughnessMapUv),y.push(b.diffuseRoughnessMapUv),y.push(b.iridescenceMapUv),y.push(b.iridescenceThicknessMapUv),y.push(b.sheenColorMapUv),y.push(b.sheenRoughnessMapUv),y.push(b.specularMapUv),y.push(b.specularColorMapUv),y.push(b.specularIntensityMapUv),y.push(b.transmissionMapUv),y.push(b.thicknessMapUv),y.push(b.combine),y.push(b.fogExp2),y.push(b.sizeAttenuation),y.push(b.morphTargetsCount),y.push(b.numSunLights),y.push(b.numDirLights),y.push(b.numPointLights),y.push(b.numSpotLights),y.push(b.numSpotLightMaps),y.push(b.numHemiLights),y.push(b.numRectAreaLights),y.push(b.numSunLightShadows),y.push(b.numDirLightShadows),y.push(b.numPointLightShadows),y.push(b.numSpotLightShadows),y.push(b.numSpotLightShadowsWithMaps),y.push(b.numLightProbes),y.push(b.numLightProbeGrids),y.push(b.shadowMapType),y.push(b.toneMapping),y.push(b.numClippingPlanes),y.push(b.numClipIntersection),y.push(b.depthPacking)}function g(y,b){o.disableAll(),b.instancing&&o.enable(0),b.instancingColor&&o.enable(1),b.instancingMorph&&o.enable(2),b.matcap&&o.enable(3),b.envMap&&o.enable(4),b.normalMapObjectSpace&&o.enable(5),b.normalMapTangentSpace&&o.enable(6),b.clearcoat&&o.enable(7),b.iridescence&&o.enable(8),b.alphaTest&&o.enable(9),b.vertexColors&&o.enable(10),b.vertexAlphas&&o.enable(11),b.vertexUv1s&&o.enable(12),b.vertexUv2s&&o.enable(13),b.vertexUv3s&&o.enable(14),b.vertexTangents&&o.enable(15),b.anisotropy&&o.enable(16),b.alphaHash&&o.enable(17),b.batching&&o.enable(18),b.dispersion&&o.enable(19),b.retroreflection&&o.enable(24),b.diffuseRoughness&&o.enable(25),b.batchingColor&&o.enable(20),b.gradientMap&&o.enable(21),b.packedNormalMap&&o.enable(22),b.vertexNormals&&o.enable(23),y.push(o.mask),o.disableAll(),b.fog&&o.enable(0),b.useFog&&o.enable(1),b.flatShading&&o.enable(2),b.logarithmicDepthBuffer&&o.enable(3),b.reversedDepthBuffer&&o.enable(4),b.skinning&&o.enable(5),b.morphTargets&&o.enable(6),b.morphNormals&&o.enable(7),b.morphColors&&o.enable(8),b.premultipliedAlpha&&o.enable(9),b.shadowMapEnabled&&o.enable(10),b.doubleSided&&o.enable(11),b.flipSided&&o.enable(12),b.useDepthPacking&&o.enable(13),b.dithering&&o.enable(14),b.transmission&&o.enable(15),b.sheen&&o.enable(16),b.opaque&&o.enable(17),b.pointsUvs&&o.enable(18),b.decodeVideoTexture&&o.enable(19),b.decodeVideoTextureEmissive&&o.enable(20),b.alphaToCoverage&&o.enable(21),b.numLightProbeGrids>0&&o.enable(22),b.hasPositionAttribute&&o.enable(23),y.push(o.mask)}function _(y){let b=d[y.type],R;if(b){let P=$i[b];R=e0.clone(P.uniforms)}else R=y.uniforms;return R}function v(y,b){let R=h.get(b);return R!==void 0?++R.usedTimes:(R=new qv(i,b,y,s),c.push(R),h.set(b,R)),R}function M(y){if(--y.usedTimes===0){let b=c.indexOf(y);c[b]=c[c.length-1],c.pop(),h.delete(y.cacheKey),y.destroy()}}function S(y){a.remove(y)}function T(){a.dispose()}return{getParameters:f,getProgramCacheKey:x,getUniforms:_,acquireProgram:v,releaseProgram:M,releaseShaderCache:S,programs:c,dispose:T}}function Jv(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Kv(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function v0(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function b0(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(d){let p=0;return d.isInstancedMesh&&(p+=2),d.isSkinnedMesh&&(p+=1),p}function a(d,p,f,x,m,g){let _=i[t];return _===void 0?(_={id:d.id,object:d,geometry:p,material:f,materialVariant:o(d),groupOrder:x,renderOrder:d.renderOrder,z:m,group:g},i[t]=_):(_.id=d.id,_.object=d,_.geometry=p,_.material=f,_.materialVariant=o(d),_.groupOrder=x,_.renderOrder=d.renderOrder,_.z=m,_.group=g),t++,_}function l(d,p,f,x,m,g,_){_.reversedDepth===!0&&(m=-m);let v=a(d,p,f,x,m,g);f.transmission>0?n.push(v):f.transparent===!0?s.push(v):e.push(v)}function c(d,p,f,x,m,g){let _=a(d,p,f,x,m,g);f.transmission>0?n.unshift(_):f.transparent===!0?s.unshift(_):e.unshift(_)}function h(d,p){e.length>1&&e.sort(d||Kv),n.length>1&&n.sort(p||v0),s.length>1&&s.sort(p||v0)}function u(){for(let d=t,p=i.length;d<p;d++){let f=i[d];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:u,sort:h}}function jv(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new b0,i.set(n,[o])):s>=r.length?(o=new b0,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function Qv(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new I,color:new mt};break;case"SpotLight":e={position:new I,direction:new I,color:new mt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new I,color:new mt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new I,skyColor:new mt,groundColor:new mt};break;case"RectAreaLight":e={color:new mt,position:new I,halfWidth:new I,halfHeight:new I};break}return i[t.id]=e,e}}}function t1(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _t};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _t};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _t,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var e1=0;function n1(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function i1(i){let t=new Qv,e=t1(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new I);let s=new I,r=new ee,o=new ee;function a(c){let h=0,u=0,d=0;for(let N=0;N<9;N++)n.probe[N].set(0,0,0);let p=0,f=0,x=0,m=0,g=0,_=0,v=0,M=0,S=0,T=0,y=0,b=0,R=0,P=0;c.sort(n1);for(let N=0,G=c.length;N<G;N++){let D=c[N],L=D.color,H=D.intensity,U=D.distance,W=null;if(D.shadow&&D.shadow.map&&(D.shadow.map.texture.format===ks?W=D.shadow.map.texture:W=D.shadow.map.depthTexture||D.shadow.map.texture),D.isAmbientLight)h+=L.r*H,u+=L.g*H,d+=L.b*H;else if(D.isLightProbe){for(let F=0;F<9;F++)n.probe[F].addScaledVector(D.sh.coefficients[F],H);P++}else if(D.isSunLight){let F=t.get(D);if(F.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let V=D.shadow,X=e.get(D);X.shadowIntensity=V.intensity,X.shadowBias=V.bias,X.shadowNormalBias=V.normalBias,X.shadowRadius=V.radius,X.shadowMapSize.copy(V.mapSize).multiply(V.getFrameExtents()),n.sunShadow[f]=X,n.sunShadowMap[f]=W;let K=V.getViewportCount();for(let Y=0;Y<K;Y++)n.sunShadowMatrix[x+Y]=V.getMatrix(Y),n.sunShadowCascade[x+Y]=V._cascadeData[Y];x+=K,f++}n.sun[p]=F,p++}else if(D.isDirectionalLight){let F=t.get(D);if(F.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let V=D.shadow,X=e.get(D);X.shadowIntensity=V.intensity,X.shadowBias=V.bias,X.shadowNormalBias=V.normalBias,X.shadowRadius=V.radius,X.shadowMapSize=V.mapSize,n.directionalShadow[m]=X,n.directionalShadowMap[m]=W,n.directionalShadowMatrix[m]=D.shadow.matrix,S++}n.directional[m]=F,m++}else if(D.isSpotLight){let F=t.get(D);F.position.setFromMatrixPosition(D.matrixWorld),F.color.copy(L).multiplyScalar(H),F.distance=U,F.coneCos=Math.cos(D.angle),F.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),F.decay=D.decay,n.spot[_]=F;let V=D.shadow;if(D.map&&(n.spotLightMap[b]=D.map,b++,V.updateMatrices(D),D.castShadow&&R++),n.spotLightMatrix[_]=V.matrix,D.castShadow){let X=e.get(D);X.shadowIntensity=V.intensity,X.shadowBias=V.bias,X.shadowNormalBias=V.normalBias,X.shadowRadius=V.radius,X.shadowMapSize=V.mapSize,n.spotShadow[_]=X,n.spotShadowMap[_]=W,y++}_++}else if(D.isRectAreaLight){let F=t.get(D);F.color.copy(L).multiplyScalar(H),F.halfWidth.set(D.width*.5,0,0),F.halfHeight.set(0,D.height*.5,0),n.rectArea[v]=F,v++}else if(D.isPointLight){let F=t.get(D);if(F.color.copy(D.color).multiplyScalar(D.intensity),F.distance=D.distance,F.decay=D.decay,D.castShadow){let V=D.shadow,X=e.get(D);X.shadowIntensity=V.intensity,X.shadowBias=V.bias,X.shadowNormalBias=V.normalBias,X.shadowRadius=V.radius,X.shadowMapSize=V.mapSize,X.shadowCameraNear=V.camera.near,X.shadowCameraFar=V.camera.far,n.pointShadow[g]=X,n.pointShadowMap[g]=W,n.pointShadowMatrix[g]=D.shadow.matrix,T++}n.point[g]=F,g++}else if(D.isHemisphereLight){let F=t.get(D);F.skyColor.copy(D.color).multiplyScalar(H),F.groundColor.copy(D.groundColor).multiplyScalar(H),n.hemi[M]=F,M++}}v>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=It.LTC_FLOAT_1,n.rectAreaLTC2=It.LTC_FLOAT_2):(n.rectAreaLTC1=It.LTC_HALF_1,n.rectAreaLTC2=It.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let A=n.hash;(A.sunLength!==p||A.directionalLength!==m||A.pointLength!==g||A.spotLength!==_||A.rectAreaLength!==v||A.hemiLength!==M||A.numSunShadows!==f||A.numDirectionalShadows!==S||A.numPointShadows!==T||A.numSpotShadows!==y||A.numSpotMaps!==b||A.numLightProbes!==P)&&(n.sun.length=p,n.directional.length=m,n.spot.length=_,n.rectArea.length=v,n.point.length=g,n.hemi.length=M,n.sunShadow.length=f,n.sunShadowMap.length=f,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=S,n.directionalShadowMap.length=S,n.directionalShadowMatrix.length=S,n.pointShadow.length=T,n.pointShadowMap.length=T,n.pointShadowMatrix.length=T,n.spotShadow.length=y,n.spotShadowMap.length=y,n.spotLightMatrix.length=y+b-R,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=R,n.numLightProbes=P,A.sunLength=p,A.directionalLength=m,A.pointLength=g,A.spotLength=_,A.rectAreaLength=v,A.hemiLength=M,A.numSunShadows=f,A.numDirectionalShadows=S,A.numPointShadows=T,A.numSpotShadows=y,A.numSpotMaps=b,A.numLightProbes=P,n.version=e1++)}function l(c,h){let u=0,d=0,p=0,f=0,x=0,m=0,g=h.matrixWorldInverse;for(let _=0,v=c.length;_<v;_++){let M=c[_];if(M.isSunLight){let S=n.sun[u];S.direction.setFromMatrixPosition(M.matrixWorld),S.direction.transformDirection(g),u++}else if(M.isDirectionalLight){let S=n.directional[d];S.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(g),d++}else if(M.isSpotLight){let S=n.spot[f];S.position.setFromMatrixPosition(M.matrixWorld),S.position.applyMatrix4(g),S.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(g),f++}else if(M.isRectAreaLight){let S=n.rectArea[x];S.position.setFromMatrixPosition(M.matrixWorld),S.position.applyMatrix4(g),o.identity(),r.copy(M.matrixWorld),r.premultiply(g),o.extractRotation(r),S.halfWidth.set(M.width*.5,0,0),S.halfHeight.set(0,M.height*.5,0),S.halfWidth.applyMatrix4(o),S.halfHeight.applyMatrix4(o),x++}else if(M.isPointLight){let S=n.point[p];S.position.setFromMatrixPosition(M.matrixWorld),S.position.applyMatrix4(g),p++}else if(M.isHemisphereLight){let S=n.hemi[m];S.direction.setFromMatrixPosition(M.matrixWorld),S.direction.transformDirection(g),m++}}}return{setup:a,setupView:l,state:n}}function S0(i){let t=new i1(i),e=[],n=[],s=[];function r(u){h.camera=u,e.length=0,n.length=0,s.length=0}function o(u){u.isLightProbeGrid?s.push(u):e.push(u)}function a(u){n.push(u)}function l(){t.setup(e),s.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function c(u){t.setupView(e,u)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function s1(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new S0(i),t.set(s,[a])):r>=o.length?(a=new S0(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var r1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,o1=`uniform sampler2D shadow_pass;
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
}`,a1=[new I(1,0,0),new I(-1,0,0),new I(0,1,0),new I(0,-1,0),new I(0,0,1),new I(0,0,-1)],l1=[new I(0,-1,0),new I(0,-1,0),new I(0,0,1),new I(0,0,-1),new I(0,-1,0),new I(0,-1,0)],E0=new ee,Ca=new I,Md=new I;function c1(i,t,e){let n=new Ls,s=new _t,r=new _t,o=new Je,a=new Zl,l=new Jl,c={},h=e.maxTextureSize,u={[zs]:Tn,[Tn]:zs,[hn]:hn},d=new Xi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new _t},radius:{value:4}},vertexShader:r1,fragmentShader:o1}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let f=new ze;f.setAttribute("position",new Ze(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new kt(f,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=cr;let g=this.type;this.render=function(T,y,b){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||T.length===0)return;this.type===pp&&(Zt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=cr);let R=i.getRenderTarget(),P=i.getActiveCubeFace(),A=i.getActiveMipmapLevel(),N=i.state;N.setBlending(hr),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);let G=g!==this.type;G&&y.traverse(function(D){D.material&&(Array.isArray(D.material)?D.material.forEach(L=>L.needsUpdate=!0):D.material.needsUpdate=!0)});for(let D=0,L=T.length;D<L;D++){let H=T[D],U=H.shadow;if(U===void 0){Zt("WebGLShadowMap:",H,"has no shadow.");continue}if(U.autoUpdate===!1&&U.needsUpdate===!1)continue;s.copy(U.mapSize);let W=U.getFrameExtents();s.multiply(W),r.copy(U.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/W.x),s.x=r.x*W.x,U.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/W.y),s.y=r.y*W.y,U.mapSize.y=r.y));let F=i.state.buffers.depth.getReversed();if(U.camera._reversedDepth=F,U.map===null||G===!0){if(U.map!==null&&(U.map.depthTexture!==null&&(U.map.depthTexture.dispose(),U.map.depthTexture=null),U.map.dispose()),this.type===ao){if(H.isPointLight){Zt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}U.map=new ri(s.x,s.y,{format:ks,type:Ii,minFilter:Gn,magFilter:Gn,generateMipmaps:!1}),U.map.texture.name=H.name+".shadowMap",U.map.depthTexture=new ls(s.x,s.y,fi),U.map.depthTexture.name=H.name+".shadowMapDepth",U.map.depthTexture.format=os,U.map.depthTexture.compareFunction=null,U.map.depthTexture.minFilter=vn,U.map.depthTexture.magFilter=vn}else H.isPointLight?(U.map=new Pa(s.x),U.map.depthTexture=new ea(s.x,Ci)):(U.map=new ri(s.x,s.y),U.map.depthTexture=new ls(s.x,s.y,Ci)),U.map.depthTexture.name=H.name+".shadowMap",U.map.depthTexture.format=os,this.type===cr?(U.map.depthTexture.compareFunction=F?id:nd,U.map.depthTexture.minFilter=Gn,U.map.depthTexture.magFilter=Gn):(U.map.depthTexture.compareFunction=null,U.map.depthTexture.minFilter=vn,U.map.depthTexture.magFilter=vn);U.camera.updateProjectionMatrix()}U.map.isWebGLCubeRenderTarget!==!0&&(U.map.width!==s.x||U.map.height!==s.y)&&U.map.setSize(s.x,s.y);let V=U.map.isWebGLCubeRenderTarget?6:U.getViewportCount();H.isPointLight!==!0&&U.updateMatrices(H,b);let X=(U.camera.layers.mask&4294967294)!==0?U.camera.layers:b.layers;for(let K=0;K<V;K++){let Y=U.getCamera(K);if(H.isPointLight){let z=U.camera,st=U.matrix,ht=H.distance||z.far;ht!==z.far&&(z.far=ht,z.updateProjectionMatrix()),Ca.setFromMatrixPosition(H.matrixWorld),z.position.copy(Ca),Md.copy(z.position),Md.add(a1[K]),z.up.copy(l1[K]),z.lookAt(Md),z.updateMatrixWorld(),st.makeTranslation(-Ca.x,-Ca.y,-Ca.z),E0.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),U._frustum.setFromProjectionMatrix(E0,z.coordinateSystem,z.reversedDepth)}if(U.map.isWebGLCubeRenderTarget)i.setRenderTarget(U.map,K),i.clear();else{K===0&&(i.setRenderTarget(U.map),i.clear());let z=U.getViewport(K);o.set(r.x*z.x,r.y*z.y,r.x*z.z,r.y*z.w),N.viewport(o)}n=U.getFrustum(K),M(y,b,Y,H,X,this.type)}U.isPointLightShadow!==!0&&this.type===ao&&_(U,b),U.needsUpdate=!1}g=this.type,m.needsUpdate=!1,i.setRenderTarget(R,P,A)};function _(T,y){let b=t.update(x);d.defines.VSM_SAMPLES!==T.blurSamples&&(d.defines.VSM_SAMPLES=T.blurSamples,p.defines.VSM_SAMPLES=T.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),T.mapPass===null?T.mapPass=new ri(s.x,s.y,{format:ks,type:Ii}):(T.mapPass.width!==T.map.width||T.mapPass.height!==T.map.height)&&T.mapPass.setSize(T.map.width,T.map.height),d.uniforms.shadow_pass.value=T.map.depthTexture,d.uniforms.resolution.value.set(T.map.width,T.map.height),d.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(y,null,b,d,x,null),p.uniforms.shadow_pass.value=T.mapPass.texture,p.uniforms.resolution.value.set(T.map.width,T.map.height),p.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(y,null,b,p,x,null)}function v(T,y,b,R){let P=null,A=b.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(A!==void 0)P=A;else if(P=b.isPointLight===!0?l:a,i.localClippingEnabled&&y.clipShadows===!0&&Array.isArray(y.clippingPlanes)&&y.clippingPlanes.length!==0||y.displacementMap&&y.displacementScale!==0||y.alphaMap&&y.alphaTest>0||y.map&&y.alphaTest>0||y.alphaToCoverage===!0){let N=P.uuid,G=y.uuid,D=c[N];D===void 0&&(D={},c[N]=D);let L=D[G];L===void 0&&(L=P.clone(),D[G]=L,y.addEventListener("dispose",S)),P=L}if(P.visible=y.visible,P.wireframe=y.wireframe,R===ao?P.side=y.shadowSide!==null?y.shadowSide:y.side:P.side=y.shadowSide!==null?y.shadowSide:u[y.side],P.alphaMap=y.alphaMap,P.alphaTest=y.alphaToCoverage===!0?.5:y.alphaTest,P.map=y.map,P.clipShadows=y.clipShadows,P.clippingPlanes=y.clippingPlanes,P.clipIntersection=y.clipIntersection,P.displacementMap=y.displacementMap,P.displacementScale=y.displacementScale,P.displacementBias=y.displacementBias,P.wireframeLinewidth=y.wireframeLinewidth,P.linewidth=y.linewidth,b.isPointLight===!0&&P.isMeshDistanceMaterial===!0){let N=i.properties.get(P);N.light=b}return P}function M(T,y,b,R,P,A){if(T.visible===!1)return;if(T.layers.test(P)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&A===ao)&&(!T.frustumCulled||T.intersectsFrustum(n))){T.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,T.matrixWorld);let D=t.update(T),L=T.material;if(Array.isArray(L)){let H=D.groups;for(let U=0,W=H.length;U<W;U++){let F=H[U],V=L[F.materialIndex];if(V&&V.visible){let X=v(T,V,R,A);T.onBeforeShadow(i,T,y,b,D,X,F),i.renderBufferDirect(b,null,D,X,T,F),T.onAfterShadow(i,T,y,b,D,X,F)}}}else if(L.visible){let H=v(T,L,R,A);T.onBeforeShadow(i,T,y,b,D,H,null),i.renderBufferDirect(b,null,D,H,T,null),T.onAfterShadow(i,T,y,b,D,H,null)}}let G=T.children;for(let D=0,L=G.length;D<L;D++)M(G[D],y,b,R,P,A)}function S(T){T.target.removeEventListener("dispose",S);for(let b in c){let R=c[b],P=T.target.uuid;P in R&&(R[P].dispose(),delete R[P])}}}function h1(i,t){function e(){let B=!1,it=new Je,j=null,bt=new Je(0,0,0,0);return{setMask:function(dt){j!==dt&&!B&&(i.colorMask(dt,dt,dt,dt),j=dt)},setLocked:function(dt){B=dt},setClear:function(dt,yt,Vt,de,ct){ct===!0&&(dt*=de,yt*=de,Vt*=de),it.set(dt,yt,Vt,de),bt.equals(it)===!1&&(i.clearColor(dt,yt,Vt,de),bt.copy(it))},reset:function(){B=!1,j=null,bt.set(-1,0,0,0)}}}function n(){let B=!1,it=!1,j=null,bt=null,dt=null;return{setReversed:function(yt){if(it!==yt){let Vt=t.get("EXT_clip_control");yt?Vt.clipControlEXT(Vt.LOWER_LEFT_EXT,Vt.ZERO_TO_ONE_EXT):Vt.clipControlEXT(Vt.LOWER_LEFT_EXT,Vt.NEGATIVE_ONE_TO_ONE_EXT),it=yt;let de=dt;dt=null,this.setClear(de)}},getReversed:function(){return it},setTest:function(yt){yt?ut(i.DEPTH_TEST):Bt(i.DEPTH_TEST)},setMask:function(yt){j!==yt&&!B&&(i.depthMask(yt),j=yt)},setFunc:function(yt){if(it&&(yt=$p[yt]),bt!==yt){switch(yt){case Il:i.depthFunc(i.NEVER);break;case Pl:i.depthFunc(i.ALWAYS);break;case Ll:i.depthFunc(i.LESS);break;case Yr:i.depthFunc(i.LEQUAL);break;case Dl:i.depthFunc(i.EQUAL);break;case Nl:i.depthFunc(i.GEQUAL);break;case Ul:i.depthFunc(i.GREATER);break;case Fl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}bt=yt}},setLocked:function(yt){B=yt},setClear:function(yt){dt!==yt&&(dt=yt,it&&(yt=1-yt),i.clearDepth(yt))},reset:function(){B=!1,j=null,bt=null,dt=null,it=!1}}}function s(){let B=!1,it=null,j=null,bt=null,dt=null,yt=null,Vt=null,de=null,ct=null;return{setTest:function(Xt){B||(Xt?ut(i.STENCIL_TEST):Bt(i.STENCIL_TEST))},setMask:function(Xt){it!==Xt&&!B&&(i.stencilMask(Xt),it=Xt)},setFunc:function(Xt,ce,Ct){(j!==Xt||bt!==ce||dt!==Ct)&&(i.stencilFunc(Xt,ce,Ct),j=Xt,bt=ce,dt=Ct)},setOp:function(Xt,ce,Ct){(yt!==Xt||Vt!==ce||de!==Ct)&&(i.stencilOp(Xt,ce,Ct),yt=Xt,Vt=ce,de=Ct)},setLocked:function(Xt){B=Xt},setClear:function(Xt){ct!==Xt&&(i.clearStencil(Xt),ct=Xt)},reset:function(){B=!1,it=null,j=null,bt=null,dt=null,yt=null,Vt=null,de=null,ct=null}}}let r=new e,o=new n,a=new s,l={},c=new WeakMap,h={},u={},d={},p=new WeakMap,f=[],x=null,m=!1,g=null,_=null,v=null,M=null,S=null,T=null,y=null,b=new mt(0,0,0),R=0,P=!1,A=null,N=null,G=null,D=null,L=null,H=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),U=!1,W=0,F=i.getParameter(i.VERSION);F.indexOf("WebGL")!==-1?(W=parseFloat(/^WebGL (\d)/.exec(F)[1]),U=W>=1):F.indexOf("OpenGL ES")!==-1&&(W=parseFloat(/^OpenGL ES (\d)/.exec(F)[1]),U=W>=2);let V=null,X={},K=i.getParameter(i.SCISSOR_BOX),Y=i.getParameter(i.VIEWPORT),z=new Je().fromArray(K),st=new Je().fromArray(Y);function ht(B,it,j,bt){let dt=new Uint8Array(4),yt=i.createTexture();i.bindTexture(B,yt),i.texParameteri(B,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(B,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Vt=0;Vt<j;Vt++)B===i.TEXTURE_3D||B===i.TEXTURE_2D_ARRAY?i.texImage3D(it,0,i.RGBA,1,1,bt,0,i.RGBA,i.UNSIGNED_BYTE,dt):i.texImage2D(it+Vt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,dt);return yt}let Pt={};Pt[i.TEXTURE_2D]=ht(i.TEXTURE_2D,i.TEXTURE_2D,1),Pt[i.TEXTURE_CUBE_MAP]=ht(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Pt[i.TEXTURE_2D_ARRAY]=ht(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Pt[i.TEXTURE_3D]=ht(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ut(i.DEPTH_TEST),o.setFunc(Yr),Nt(!1),At(Bu),ut(i.CULL_FACE),Mt(hr);function ut(B){h[B]!==!0&&(i.enable(B),h[B]=!0)}function Bt(B){h[B]!==!1&&(i.disable(B),h[B]=!1)}function Re(B,it){return d[B]!==it?(i.bindFramebuffer(B,it),d[B]=it,B===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=it),B===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=it),!0):!1}function Wt(B,it){let j=f,bt=!1;if(B){j=p.get(it),j===void 0&&(j=[],p.set(it,j));let dt=B.textures;if(j.length!==dt.length||j[0]!==i.COLOR_ATTACHMENT0){for(let yt=0,Vt=dt.length;yt<Vt;yt++)j[yt]=i.COLOR_ATTACHMENT0+yt;j.length=dt.length,bt=!0}}else j[0]!==i.BACK&&(j[0]=i.BACK,bt=!0);bt&&i.drawBuffers(j)}function ie(B){return x!==B?(i.useProgram(B),x=B,!0):!1}let ae={[ur]:i.FUNC_ADD,[gp]:i.FUNC_SUBTRACT,[xp]:i.FUNC_REVERSE_SUBTRACT};ae[yp]=i.MIN,ae[_p]=i.MAX;let ot={[Mp]:i.ZERO,[vp]:i.ONE,[bp]:i.SRC_COLOR,[Hu]:i.SRC_ALPHA,[Rp]:i.SRC_ALPHA_SATURATE,[Tp]:i.DST_COLOR,[Ep]:i.DST_ALPHA,[Sp]:i.ONE_MINUS_SRC_COLOR,[Gu]:i.ONE_MINUS_SRC_ALPHA,[Ap]:i.ONE_MINUS_DST_COLOR,[wp]:i.ONE_MINUS_DST_ALPHA,[Cp]:i.CONSTANT_COLOR,[Ip]:i.ONE_MINUS_CONSTANT_COLOR,[Pp]:i.CONSTANT_ALPHA,[Lp]:i.ONE_MINUS_CONSTANT_ALPHA};function Mt(B,it,j,bt,dt,yt,Vt,de,ct,Xt){if(B===hr){m===!0&&(Bt(i.BLEND),m=!1);return}if(m===!1&&(ut(i.BLEND),m=!0),B!==mp){if(B!==g||Xt!==P){if((_!==ur||S!==ur)&&(i.blendEquation(i.FUNC_ADD),_=ur,S=ur),Xt)switch(B){case lo:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ou:i.blendFunc(i.ONE,i.ONE);break;case zu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case ku:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Kt("WebGLState: Invalid blending: ",B);break}else switch(B){case lo:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ou:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case zu:Kt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case ku:Kt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Kt("WebGLState: Invalid blending: ",B);break}v=null,M=null,T=null,y=null,b.set(0,0,0),R=0,g=B,P=Xt}return}dt=dt||it,yt=yt||j,Vt=Vt||bt,(it!==_||dt!==S)&&(i.blendEquationSeparate(ae[it],ae[dt]),_=it,S=dt),(j!==v||bt!==M||yt!==T||Vt!==y)&&(i.blendFuncSeparate(ot[j],ot[bt],ot[yt],ot[Vt]),v=j,M=bt,T=yt,y=Vt),(de.equals(b)===!1||ct!==R)&&(i.blendColor(de.r,de.g,de.b,ct),b.copy(de),R=ct),g=B,P=!1}function gt(B,it){B.side===hn?Bt(i.CULL_FACE):ut(i.CULL_FACE);let j=B.side===Tn;it&&(j=!j),Nt(j),B.blending===lo&&B.transparent===!1?Mt(hr):Mt(B.blending,B.blendEquation,B.blendSrc,B.blendDst,B.blendEquationAlpha,B.blendSrcAlpha,B.blendDstAlpha,B.blendColor,B.blendAlpha,B.premultipliedAlpha),o.setFunc(B.depthFunc),o.setTest(B.depthTest),o.setMask(B.depthWrite),r.setMask(B.colorWrite);let bt=B.stencilWrite;a.setTest(bt),bt&&(a.setMask(B.stencilWriteMask),a.setFunc(B.stencilFunc,B.stencilRef,B.stencilFuncMask),a.setOp(B.stencilFail,B.stencilZFail,B.stencilZPass)),Gt(B.polygonOffset,B.polygonOffsetFactor,B.polygonOffsetUnits),B.alphaToCoverage===!0?ut(i.SAMPLE_ALPHA_TO_COVERAGE):Bt(i.SAMPLE_ALPHA_TO_COVERAGE)}function Nt(B){A!==B&&(B?i.frontFace(i.CW):i.frontFace(i.CCW),A=B)}function At(B){B!==dp?(ut(i.CULL_FACE),B!==N&&(B===Bu?i.cullFace(i.BACK):B===fp?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Bt(i.CULL_FACE),N=B}function re(B){B!==G&&(U&&i.lineWidth(B),G=B)}function Gt(B,it,j){B?(ut(i.POLYGON_OFFSET_FILL),(D!==it||L!==j)&&(D=it,L=j,o.getReversed()&&(it=-it,j=-j),i.polygonOffset(it,j))):Bt(i.POLYGON_OFFSET_FILL)}function xe(B){B?ut(i.SCISSOR_TEST):Bt(i.SCISSOR_TEST)}function Me(B){B===void 0&&(B=i.TEXTURE0+H-1),V!==B&&(i.activeTexture(B),V=B)}function Ce(B,it,j){j===void 0&&(V===null?j=i.TEXTURE0+H-1:j=V);let bt=X[j];bt===void 0&&(bt={type:void 0,texture:void 0},X[j]=bt),(bt.type!==B||bt.texture!==it)&&(V!==j&&(i.activeTexture(j),V=j),i.bindTexture(B,it||Pt[B]),bt.type=B,bt.texture=it)}function k(){let B=X[V];B!==void 0&&B.type!==void 0&&(i.bindTexture(B.type,null),B.type=void 0,B.texture=void 0)}function an(){try{i.compressedTexImage2D(...arguments)}catch(B){Kt("WebGLState:",B)}}function ge(){try{i.compressedTexImage3D(...arguments)}catch(B){Kt("WebGLState:",B)}}function Ve(){try{i.texSubImage2D(...arguments)}catch(B){Kt("WebGLState:",B)}}function Et(){try{i.texSubImage3D(...arguments)}catch(B){Kt("WebGLState:",B)}}function nn(){try{i.compressedTexSubImage2D(...arguments)}catch(B){Kt("WebGLState:",B)}}function Yt(){try{i.compressedTexSubImage3D(...arguments)}catch(B){Kt("WebGLState:",B)}}function jt(){try{i.texStorage2D(...arguments)}catch(B){Kt("WebGLState:",B)}}function C(){try{i.texStorage3D(...arguments)}catch(B){Kt("WebGLState:",B)}}function E(){try{i.texImage2D(...arguments)}catch(B){Kt("WebGLState:",B)}}function $(){try{i.texImage3D(...arguments)}catch(B){Kt("WebGLState:",B)}}function lt(B){return u[B]!==void 0?u[B]:i.getParameter(B)}function rt(B,it){u[B]!==it&&(i.pixelStorei(B,it),u[B]=it)}function xt(B){z.equals(B)===!1&&(i.scissor(B.x,B.y,B.z,B.w),z.copy(B))}function wt(B){st.equals(B)===!1&&(i.viewport(B.x,B.y,B.z,B.w),st.copy(B))}function tt(B,it){let j=c.get(it);j===void 0&&(j=new WeakMap,c.set(it,j));let bt=j.get(B);bt===void 0&&(bt=i.getUniformBlockIndex(it,B.name),i.uniformBlockBinding(it,bt,bt),j.set(B,bt))}function et(B,it,j){let dt=c.get(it).get(B);l[dt]!==j&&(i.bindBufferBase(i.UNIFORM_BUFFER,dt,j),l[dt]=j)}function vt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},u={},V=null,X={},d={},l={},p=new WeakMap,f=[],x=null,m=!1,g=null,_=null,v=null,M=null,S=null,T=null,y=null,b=new mt(0,0,0),R=0,P=!1,A=null,N=null,G=null,D=null,L=null,z.set(0,0,i.canvas.width,i.canvas.height),st.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ut,disable:Bt,bindFramebuffer:Re,drawBuffers:Wt,useProgram:ie,setBlending:Mt,setMaterial:gt,setFlipSided:Nt,setCullFace:At,setLineWidth:re,setPolygonOffset:Gt,setScissorTest:xe,activeTexture:Me,bindTexture:Ce,unbindTexture:k,compressedTexImage2D:an,compressedTexImage3D:ge,texImage2D:E,texImage3D:$,pixelStorei:rt,getParameter:lt,updateUBOMapping:tt,uniformBlockBinding:et,texStorage2D:jt,texStorage3D:C,texSubImage2D:Ve,texSubImage3D:Et,compressedTexSubImage2D:nn,compressedTexSubImage3D:Yt,scissor:xt,viewport:wt,reset:vt}}function u1(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator=="undefined"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new _t,h=new WeakMap,u=new Set,d,p=new WeakMap,f=new Set,x=new FinalizationRegistry(C=>f.delete(C)),m=!1;try{m=typeof OffscreenCanvas!="undefined"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(C,E){return m?new OffscreenCanvas(C,E):Vo("canvas")}function _(C,E,$){let lt=1,rt=jt(C);if((rt.width>$||rt.height>$)&&(lt=$/Math.max(rt.width,rt.height)),lt<1)if(typeof HTMLImageElement!="undefined"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&C instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&C instanceof ImageBitmap||typeof VideoFrame!="undefined"&&C instanceof VideoFrame){let xt=Math.floor(lt*rt.width),wt=Math.floor(lt*rt.height);d===void 0&&(d=g(xt,wt));let tt=E?g(xt,wt):d;return tt.width=xt,tt.height=wt,tt.getContext("2d").drawImage(C,0,0,xt,wt),Zt("WebGLRenderer: Texture has been resized from ("+rt.width+"x"+rt.height+") to ("+xt+"x"+wt+")."),tt}else return"data"in C&&Zt("WebGLRenderer: Image in DataTexture is too big ("+rt.width+"x"+rt.height+")."),C;return C}function v(C){return C.generateMipmaps}function M(C){i.generateMipmap(C)}function S(C){return C.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?i.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function T(C,E,$,lt,rt,xt=!1){if(C!==null){if(i[C]!==void 0)return i[C];Zt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let wt;lt&&(wt=t.get("EXT_texture_norm16"),wt||Zt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let tt=E;if(E===i.RED&&($===i.FLOAT&&(tt=i.R32F),$===i.HALF_FLOAT&&(tt=i.R16F),$===i.UNSIGNED_BYTE&&(tt=i.R8),$===i.UNSIGNED_SHORT&&wt&&(tt=wt.R16_EXT),$===i.SHORT&&wt&&(tt=wt.R16_SNORM_EXT)),E===i.RED_INTEGER&&($===i.UNSIGNED_BYTE&&(tt=i.R8UI),$===i.UNSIGNED_SHORT&&(tt=i.R16UI),$===i.UNSIGNED_INT&&(tt=i.R32UI),$===i.BYTE&&(tt=i.R8I),$===i.SHORT&&(tt=i.R16I),$===i.INT&&(tt=i.R32I)),E===i.RG&&($===i.FLOAT&&(tt=i.RG32F),$===i.HALF_FLOAT&&(tt=i.RG16F),$===i.UNSIGNED_BYTE&&(tt=i.RG8),$===i.UNSIGNED_SHORT&&wt&&(tt=wt.RG16_EXT),$===i.SHORT&&wt&&(tt=wt.RG16_SNORM_EXT)),E===i.RG_INTEGER&&($===i.UNSIGNED_BYTE&&(tt=i.RG8UI),$===i.UNSIGNED_SHORT&&(tt=i.RG16UI),$===i.UNSIGNED_INT&&(tt=i.RG32UI),$===i.BYTE&&(tt=i.RG8I),$===i.SHORT&&(tt=i.RG16I),$===i.INT&&(tt=i.RG32I)),E===i.RGB_INTEGER&&($===i.UNSIGNED_BYTE&&(tt=i.RGB8UI),$===i.UNSIGNED_SHORT&&(tt=i.RGB16UI),$===i.UNSIGNED_INT&&(tt=i.RGB32UI),$===i.BYTE&&(tt=i.RGB8I),$===i.SHORT&&(tt=i.RGB16I),$===i.INT&&(tt=i.RGB32I)),E===i.RGBA_INTEGER&&($===i.UNSIGNED_BYTE&&(tt=i.RGBA8UI),$===i.UNSIGNED_SHORT&&(tt=i.RGBA16UI),$===i.UNSIGNED_INT&&(tt=i.RGBA32UI),$===i.BYTE&&(tt=i.RGBA8I),$===i.SHORT&&(tt=i.RGBA16I),$===i.INT&&(tt=i.RGBA32I)),E===i.RGB&&($===i.UNSIGNED_SHORT&&wt&&(tt=wt.RGB16_EXT),$===i.SHORT&&wt&&(tt=wt.RGB16_SNORM_EXT),$===i.UNSIGNED_INT_5_9_9_9_REV&&(tt=i.RGB9_E5),$===i.UNSIGNED_INT_10F_11F_11F_REV&&(tt=i.R11F_G11F_B10F)),E===i.RGBA){let et=xt?Go:Se.getTransfer(rt);$===i.FLOAT&&(tt=i.RGBA32F),$===i.HALF_FLOAT&&(tt=i.RGBA16F),$===i.UNSIGNED_BYTE&&(tt=et===Be?i.SRGB8_ALPHA8:i.RGBA8),$===i.UNSIGNED_SHORT&&wt&&(tt=wt.RGBA16_EXT),$===i.SHORT&&wt&&(tt=wt.RGBA16_SNORM_EXT),$===i.UNSIGNED_SHORT_4_4_4_4&&(tt=i.RGBA4),$===i.UNSIGNED_SHORT_5_5_5_1&&(tt=i.RGB5_A1)}return(tt===i.R16F||tt===i.R32F||tt===i.RG16F||tt===i.RG32F||tt===i.RGBA16F||tt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),tt}function y(C,E){let $;return C?E===null||E===Ci||E===fr?$=i.DEPTH24_STENCIL8:E===fi?$=i.DEPTH32F_STENCIL8:E===ho&&($=i.DEPTH24_STENCIL8,Zt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===Ci||E===fr?$=i.DEPTH_COMPONENT24:E===fi?$=i.DEPTH_COMPONENT32F:E===ho&&($=i.DEPTH_COMPONENT16),$}function b(C,E){return v(C)===!0||C.isFramebufferTexture&&C.minFilter!==vn&&C.minFilter!==Gn?Math.log2(Math.max(E.width,E.height))+1:C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?E.mipmaps.length:1}function R(C){let E=new WeakRef(C);n.get(C).__ref=E,f.add(E),x.register(C,E,E)}function P(C){let E=n.get(C).__ref;E!==void 0&&(f.delete(E),x.unregister(E))}function A(C){G(C.target)}function N(C){D(C.target)}function G(C){C.removeEventListener("dispose",A),P(C),H(C),C.isVideoTexture&&h.delete(C),C.isHTMLTexture&&u.delete(C)}function D(C){C.removeEventListener("dispose",N),P(C),W(C)}function L(){for(let C of f){let E=C.deref();E!==void 0&&(E.isRenderTarget===!0?D(E):G(E))}f.clear(),u.clear()}function H(C){let E=n.get(C);if(E.__webglInit===void 0)return;let $=C.source,lt=p.get($);if(lt){let rt=lt[E.__cacheKey];rt.usedTimes--,rt.usedTimes===0&&U(C),Object.keys(lt).length===0&&p.delete($)}n.remove(C)}function U(C){let E=n.get(C);i.deleteTexture(E.__webglTexture);let $=C.source,lt=p.get($);delete lt[E.__cacheKey],o.memory.textures--}function W(C){let E=n.get(C);E.__depthDisposeCallback&&E.__depthDisposeCallback();let $=C.depthTexture;if($&&$.renderTarget===C&&G($),C.isWebGLCubeRenderTarget)for(let rt=0;rt<6;rt++){if(Array.isArray(E.__webglFramebuffer[rt]))for(let xt=0;xt<E.__webglFramebuffer[rt].length;xt++)i.deleteFramebuffer(E.__webglFramebuffer[rt][xt]);else i.deleteFramebuffer(E.__webglFramebuffer[rt]);E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer[rt])}else{if(Array.isArray(E.__webglFramebuffer))for(let rt=0;rt<E.__webglFramebuffer.length;rt++)i.deleteFramebuffer(E.__webglFramebuffer[rt]);else i.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&i.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let rt=0;rt<E.__webglColorRenderbuffer.length;rt++)E.__webglColorRenderbuffer[rt]&&i.deleteRenderbuffer(E.__webglColorRenderbuffer[rt]);E.__webglDepthRenderbuffer&&i.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let lt=C.textures;for(let rt=0,xt=lt.length;rt<xt;rt++){let wt=n.get(lt[rt]);wt.__webglTexture&&(i.deleteTexture(wt.__webglTexture),o.memory.textures--),n.remove(lt[rt])}n.remove(C)}let F=0;function V(){F=0}function X(){return F}function K(C){F=C}function Y(){let C=F;return C>=s.maxTextures&&Zt("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+s.maxTextures),F+=1,C}function z(C){let E=[];return E.push(C.wrapS),E.push(C.wrapT),E.push(C.wrapR||0),E.push(C.magFilter),E.push(C.minFilter),E.push(C.anisotropy),E.push(C.internalFormat),E.push(C.format),E.push(C.type),E.push(C.generateMipmaps),E.push(C.mipmapsAutoUpdate),E.push(C.premultiplyAlpha),E.push(C.flipY),E.push(C.unpackAlignment),E.push(C.colorSpace),E.join()}function st(C,E){let $=n.get(C);if(C.isVideoTexture&&nn(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&$.__version!==C.version){let lt=C.image;if(lt===null)Zt("WebGLRenderer: Texture marked for update but no image data found.");else if(lt.complete===!1)Zt("WebGLRenderer: Texture marked for update but image is incomplete");else{gt($,C,E);return}}else C.isExternalTexture&&($.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,$.__webglTexture,i.TEXTURE0+E)}function ht(C,E){let $=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&$.__version!==C.version){gt($,C,E);return}else C.isExternalTexture&&($.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,$.__webglTexture,i.TEXTURE0+E)}function Pt(C,E){let $=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&$.__version!==C.version){gt($,C,E);return}e.bindTexture(i.TEXTURE_3D,$.__webglTexture,i.TEXTURE0+E)}function ut(C,E){let $=n.get(C);if(C.version>0&&$.__version!==C.version){Nt($,C,E);return}e.bindTexture(i.TEXTURE_CUBE_MAP,$.__webglTexture,i.TEXTURE0+E)}let Bt={[sr]:i.REPEAT,[ki]:i.CLAMP_TO_EDGE,[Bl]:i.MIRRORED_REPEAT},Re={[vn]:i.NEAREST,[Up]:i.NEAREST_MIPMAP_NEAREST,[va]:i.NEAREST_MIPMAP_LINEAR,[Gn]:i.LINEAR,[uc]:i.LINEAR_MIPMAP_NEAREST,[hs]:i.LINEAR_MIPMAP_LINEAR},Wt={[zp]:i.NEVER,[sd]:i.ALWAYS,[kp]:i.LESS,[nd]:i.LEQUAL,[Hp]:i.EQUAL,[id]:i.GEQUAL,[Gp]:i.GREATER,[Vp]:i.NOTEQUAL};function ie(C,E){if(E.type===fi&&t.has("OES_texture_float_linear")===!1&&(E.magFilter===Gn||E.magFilter===uc||E.magFilter===va||E.magFilter===hs||E.minFilter===Gn||E.minFilter===uc||E.minFilter===va||E.minFilter===hs)&&Zt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(C,i.TEXTURE_WRAP_S,Bt[E.wrapS]),i.texParameteri(C,i.TEXTURE_WRAP_T,Bt[E.wrapT]),(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)&&i.texParameteri(C,i.TEXTURE_WRAP_R,Bt[E.wrapR]),i.texParameteri(C,i.TEXTURE_MAG_FILTER,Re[E.magFilter]),i.texParameteri(C,i.TEXTURE_MIN_FILTER,Re[E.minFilter]),E.compareFunction&&(i.texParameteri(C,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(C,i.TEXTURE_COMPARE_FUNC,Wt[E.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===vn||E.minFilter!==va&&E.minFilter!==hs||E.type===fi&&t.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||n.get(E).__currentAnisotropy){let $=t.get("EXT_texture_filter_anisotropic");i.texParameterf(C,$.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,s.getMaxAnisotropy())),n.get(E).__currentAnisotropy=E.anisotropy}}}function ae(C,E){let $=!1;C.__webglInit===void 0&&(C.__webglInit=!0,E.addEventListener("dispose",A),R(E));let lt=E.source,rt=p.get(lt);rt===void 0&&(rt={},p.set(lt,rt));let xt=z(E);if(xt!==C.__cacheKey){rt[xt]===void 0&&(rt[xt]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,$=!0),rt[xt].usedTimes++;let wt=rt[C.__cacheKey];wt!==void 0&&(rt[C.__cacheKey].usedTimes--,wt.usedTimes===0&&U(E)),C.__cacheKey=xt,C.__webglTexture=rt[xt].texture}return $}function ot(C,E,$){return Math.floor(Math.floor(C/$)/E)}function Mt(C,E,$,lt){let xt=C.updateRanges;if(xt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,E.width,E.height,$,lt,E.data);else{xt.sort((B,it)=>B.start-it.start);let wt=0;for(let B=1;B<xt.length;B++){let it=xt[wt],j=xt[B],bt=it.start+it.count,dt=ot(j.start,E.width,4),yt=ot(it.start,E.width,4);j.start<=bt+1&&dt===yt&&ot(j.start+j.count-1,E.width,4)===dt?it.count=Math.max(it.count,j.start+j.count-it.start):(++wt,xt[wt]=j)}xt.length=wt+1;let tt=e.getParameter(i.UNPACK_ROW_LENGTH),et=e.getParameter(i.UNPACK_SKIP_PIXELS),vt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,E.width);for(let B=0,it=xt.length;B<it;B++){let j=xt[B],bt=Math.floor(j.start/4),dt=Math.ceil(j.count/4),yt=bt%E.width,Vt=Math.floor(bt/E.width),de=dt,ct=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,yt),e.pixelStorei(i.UNPACK_SKIP_ROWS,Vt),e.texSubImage2D(i.TEXTURE_2D,0,yt,Vt,de,ct,$,lt,E.data)}C.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,tt),e.pixelStorei(i.UNPACK_SKIP_PIXELS,et),e.pixelStorei(i.UNPACK_SKIP_ROWS,vt)}}function gt(C,E,$){let lt=i.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(lt=i.TEXTURE_2D_ARRAY),E.isData3DTexture&&(lt=i.TEXTURE_3D);let rt=ae(C,E),xt=E.source;e.bindTexture(lt,C.__webglTexture,i.TEXTURE0+$);let wt=n.get(xt);if(xt.version!==wt.__version||rt===!0){if(e.activeTexture(i.TEXTURE0+$),(typeof ImageBitmap!="undefined"&&E.image instanceof ImageBitmap)===!1){let ct=Se.getPrimaries(Se.workingColorSpace),Xt=E.colorSpace===ds?null:Se.getPrimaries(E.colorSpace),ce=E.colorSpace===ds||ct===Xt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ce)}e.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment);let et=_(E.image,!1,s.maxTextureSize);et=Yt(E,et);let vt=r.convert(E.format,E.colorSpace),B=r.convert(E.type),it=T(E.internalFormat,vt,B,E.normalized,E.colorSpace,E.isVideoTexture);ie(lt,E);let j,bt=E.mipmaps,dt=E.isVideoTexture!==!0,yt=wt.__version===void 0||rt===!0,Vt=xt.dataReady,de=b(E,et);if(E.isDepthTexture)it=y(E.format===us,E.type),yt&&(dt?e.texStorage2D(i.TEXTURE_2D,1,it,et.width,et.height):e.texImage2D(i.TEXTURE_2D,0,it,et.width,et.height,0,vt,B,null));else if(E.isDataTexture)if(bt.length>0){dt&&yt&&e.texStorage2D(i.TEXTURE_2D,de,it,bt[0].width,bt[0].height);for(let ct=0,Xt=bt.length;ct<Xt;ct++)j=bt[ct],dt?Vt&&e.texSubImage2D(i.TEXTURE_2D,ct,0,0,j.width,j.height,vt,B,j.data):e.texImage2D(i.TEXTURE_2D,ct,it,j.width,j.height,0,vt,B,j.data);E.generateMipmaps=!1}else dt?(yt&&e.texStorage2D(i.TEXTURE_2D,de,it,et.width,et.height),Vt&&Mt(E,et,vt,B)):e.texImage2D(i.TEXTURE_2D,0,it,et.width,et.height,0,vt,B,et.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){dt&&yt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,de,it,bt[0].width,bt[0].height,et.depth);for(let ct=0,Xt=bt.length;ct<Xt;ct++)if(j=bt[ct],E.format!==Pi)if(vt!==null)if(dt){if(Vt)if(E.layerUpdates.size>0){let ce=fd(j.width,j.height,E.format,E.type);for(let Ct of E.layerUpdates){let Oe=j.data.subarray(Ct*ce/j.data.BYTES_PER_ELEMENT,(Ct+1)*ce/j.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ct,0,0,Ct,j.width,j.height,1,vt,Oe)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ct,0,0,0,j.width,j.height,et.depth,vt,j.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ct,it,j.width,j.height,et.depth,0,j.data,0,0);else Zt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else dt?Vt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,ct,0,0,0,j.width,j.height,et.depth,vt,B,j.data):e.texImage3D(i.TEXTURE_2D_ARRAY,ct,it,j.width,j.height,et.depth,0,vt,B,j.data);E.layerUpdates.size>0&&E.clearLayerUpdates()}else{dt&&yt&&e.texStorage2D(i.TEXTURE_2D,de,it,bt[0].width,bt[0].height);for(let ct=0,Xt=bt.length;ct<Xt;ct++)j=bt[ct],E.format!==Pi?vt!==null?dt?Vt&&e.compressedTexSubImage2D(i.TEXTURE_2D,ct,0,0,j.width,j.height,vt,j.data):e.compressedTexImage2D(i.TEXTURE_2D,ct,it,j.width,j.height,0,j.data):Zt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):dt?Vt&&e.texSubImage2D(i.TEXTURE_2D,ct,0,0,j.width,j.height,vt,B,j.data):e.texImage2D(i.TEXTURE_2D,ct,it,j.width,j.height,0,vt,B,j.data)}else if(E.isDataArrayTexture)if(dt){if(yt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,de,it,et.width,et.height,et.depth),Vt)if(E.layerUpdates.size>0){let ct=fd(et.width,et.height,E.format,E.type);for(let Xt of E.layerUpdates){let ce=et.data.subarray(Xt*ct/et.data.BYTES_PER_ELEMENT,(Xt+1)*ct/et.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Xt,et.width,et.height,1,vt,B,ce)}E.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,et.width,et.height,et.depth,vt,B,et.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,it,et.width,et.height,et.depth,0,vt,B,et.data);else if(E.isData3DTexture)dt?(yt&&e.texStorage3D(i.TEXTURE_3D,de,it,et.width,et.height,et.depth),Vt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,et.width,et.height,et.depth,vt,B,et.data)):e.texImage3D(i.TEXTURE_3D,0,it,et.width,et.height,et.depth,0,vt,B,et.data);else if(E.isFramebufferTexture){if(yt)if(dt)e.texStorage2D(i.TEXTURE_2D,de,it,et.width,et.height);else{let ct=et.width,Xt=et.height;for(let ce=0;ce<de;ce++)e.texImage2D(i.TEXTURE_2D,ce,it,ct,Xt,0,vt,B,null),ct>>=1,Xt>>=1}}else if(E.isHTMLTexture){if("texElementImage2D"in i){let ct=i.canvas;if(ct.hasAttribute("layoutsubtree")||ct.setAttribute("layoutsubtree","true"),et.parentNode!==ct){ct.appendChild(et),u.add(E),ct.onpaint=Xt=>{let ce=Xt.changedElements;for(let Ct of u)ce.includes(Ct.image)&&(Ct.needsUpdate=!0)},ct.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,et);else{let ce=i.RGBA,Ct=i.RGBA,Oe=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,ce,Ct,Oe,et)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(bt.length>0){if(dt&&yt){let ct=jt(bt[0]);e.texStorage2D(i.TEXTURE_2D,de,it,ct.width,ct.height)}for(let ct=0,Xt=bt.length;ct<Xt;ct++)j=bt[ct],dt?Vt&&e.texSubImage2D(i.TEXTURE_2D,ct,0,0,vt,B,j):e.texImage2D(i.TEXTURE_2D,ct,it,vt,B,j);E.generateMipmaps=!1}else if(dt){if(yt){let ct=jt(et);e.texStorage2D(i.TEXTURE_2D,de,it,ct.width,ct.height)}Vt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,vt,B,et)}else e.texImage2D(i.TEXTURE_2D,0,it,vt,B,et);v(E)&&E.mipmapsAutoUpdate===!0&&M(lt),wt.__version=xt.version,E.onUpdate&&E.onUpdate(E)}C.__version=E.version}function Nt(C,E,$){if(E.image.length!==6)return;let lt=ae(C,E),rt=E.source;e.bindTexture(i.TEXTURE_CUBE_MAP,C.__webglTexture,i.TEXTURE0+$);let xt=n.get(rt);if(rt.version!==xt.__version||lt===!0){e.activeTexture(i.TEXTURE0+$);let wt=Se.getPrimaries(Se.workingColorSpace),tt=E.colorSpace===ds?null:Se.getPrimaries(E.colorSpace),et=E.colorSpace===ds||wt===tt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,et);let vt=E.isCompressedTexture||E.image[0].isCompressedTexture,B=E.image[0]&&E.image[0].isDataTexture,it=[];for(let Ct=0;Ct<6;Ct++)!vt&&!B?it[Ct]=_(E.image[Ct],!0,s.maxCubemapSize):it[Ct]=B?E.image[Ct].image:E.image[Ct],it[Ct]=Yt(E,it[Ct]);let j=it[0],bt=r.convert(E.format,E.colorSpace),dt=r.convert(E.type),yt=T(E.internalFormat,bt,dt,E.normalized,E.colorSpace),Vt=E.isVideoTexture!==!0,de=xt.__version===void 0||lt===!0,ct=rt.dataReady,Xt=b(E,j);ie(i.TEXTURE_CUBE_MAP,E);let ce;if(E.isDepthTexture){if(yt=y(E.format===us,E.type),de)if(Vt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,yt,j.width,j.height);else for(let Ct=0;Ct<6;Ct++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,0,yt,j.width,j.height,0,bt,dt,null)}else if(vt){Vt&&de&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Xt,yt,j.width,j.height);for(let Ct=0;Ct<6;Ct++){ce=it[Ct].mipmaps;for(let Oe=0;Oe<ce.length;Oe++){let yn=ce[Oe];E.format!==Pi?bt!==null?Vt?ct&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,Oe,0,0,yn.width,yn.height,bt,yn.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,Oe,yt,yn.width,yn.height,0,yn.data):Zt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Vt?ct&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,Oe,0,0,yn.width,yn.height,bt,dt,yn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,Oe,yt,yn.width,yn.height,0,bt,dt,yn.data)}}}else{if(ce=E.mipmaps,Vt&&de){ce.length>0&&Xt++;let Ct=jt(it[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Xt,yt,Ct.width,Ct.height)}for(let Ct=0;Ct<6;Ct++)if(B){Vt?ct&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,0,0,0,it[Ct].width,it[Ct].height,bt,dt,it[Ct].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,0,yt,it[Ct].width,it[Ct].height,0,bt,dt,it[Ct].data);for(let Oe=0;Oe<ce.length;Oe++){let Es=ce[Oe].image[Ct].image;Vt?ct&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,Oe+1,0,0,Es.width,Es.height,bt,dt,Es.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,Oe+1,yt,Es.width,Es.height,0,bt,dt,Es.data)}}else{Vt?ct&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,0,0,0,bt,dt,it[Ct]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,0,yt,bt,dt,it[Ct]);for(let Oe=0;Oe<ce.length;Oe++){let yn=ce[Oe];Vt?ct&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,Oe+1,0,0,bt,dt,yn.image[Ct]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,Oe+1,yt,bt,dt,yn.image[Ct])}}}v(E)&&E.mipmapsAutoUpdate===!0&&M(i.TEXTURE_CUBE_MAP),xt.__version=rt.version,E.onUpdate&&E.onUpdate(E)}C.__version=E.version}function At(C,E,$,lt,rt,xt){let wt=r.convert($.format,$.colorSpace),tt=r.convert($.type),et=T($.internalFormat,wt,tt,$.normalized,$.colorSpace),vt=n.get(E),B=n.get($);if(B.__renderTarget=E,!vt.__hasExternalTextures){let it=Math.max(1,E.width>>xt),j=Math.max(1,E.height>>xt);rt===i.TEXTURE_3D||rt===i.TEXTURE_2D_ARRAY?e.texImage3D(rt,xt,et,it,j,E.depth,0,wt,tt,null):e.texImage2D(rt,xt,et,it,j,0,wt,tt,null)}e.bindFramebuffer(i.FRAMEBUFFER,C),Et(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,lt,rt,B.__webglTexture,0,Ve(E)):(rt===i.TEXTURE_2D||rt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&rt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,lt,rt,B.__webglTexture,xt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function re(C,E,$){if(i.bindRenderbuffer(i.RENDERBUFFER,C),E.depthBuffer){let lt=E.depthTexture,rt=lt&&lt.isDepthTexture?lt.type:null,xt=y(E.stencilBuffer,rt),wt=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Et(E)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ve(E),xt,E.width,E.height):$?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ve(E),xt,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,xt,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,wt,i.RENDERBUFFER,C)}else{let lt=E.textures;for(let rt=0;rt<lt.length;rt++){let xt=lt[rt],wt=r.convert(xt.format,xt.colorSpace),tt=r.convert(xt.type),et=T(xt.internalFormat,wt,tt,xt.normalized,xt.colorSpace);Et(E)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ve(E),et,E.width,E.height):$?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ve(E),et,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,et,E.width,E.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Gt(C,E,$){let lt=E.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,C),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let rt=n.get(E.depthTexture);rt.__renderTarget=E;let xt=lt?E.depthTexture.image[0]:E.depthTexture.image;(!rt.__webglTexture||xt.width!==E.width||xt.height!==E.height)&&(xt.width=E.width,xt.height=E.height,E.depthTexture.needsUpdate=!0),lt?ut(E.depthTexture,0):st(E.depthTexture,0);let wt=rt.__webglTexture,tt=Ve(E),et=lt?i.TEXTURE_CUBE_MAP_POSITIVE_X+$:i.TEXTURE_2D,vt=E.depthTexture.format===us?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(E.depthTexture.format===os)Et(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,vt,et,wt,0,tt):i.framebufferTexture2D(i.FRAMEBUFFER,vt,et,wt,0);else if(E.depthTexture.format===us)Et(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,vt,et,wt,0,tt):i.framebufferTexture2D(i.FRAMEBUFFER,vt,et,wt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function xe(C){let E=n.get(C),$=C.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==C.depthTexture){let lt=C.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),lt){let rt=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,lt.removeEventListener("dispose",rt)};lt.addEventListener("dispose",rt),E.__depthDisposeCallback=rt}E.__boundDepthTexture=lt}if(C.depthTexture&&!E.__autoAllocateDepthBuffer)if($)for(let lt=0;lt<6;lt++)Gt(E.__webglFramebuffer[lt],C,lt);else C.texture.mipmaps.length>0?Gt(E.__webglFramebuffer[0],C,0):Gt(E.__webglFramebuffer,C,0);else if($){E.__webglDepthbuffer=[];for(let lt=0;lt<6;lt++)if(e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[lt]),E.__webglDepthbuffer[lt]===void 0)E.__webglDepthbuffer[lt]=i.createRenderbuffer(),re(E.__webglDepthbuffer[lt],C,!1);else{let rt=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,xt=E.__webglDepthbuffer[lt];i.bindRenderbuffer(i.RENDERBUFFER,xt),i.framebufferRenderbuffer(i.FRAMEBUFFER,rt,i.RENDERBUFFER,xt)}}else if(C.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=i.createRenderbuffer(),re(E.__webglDepthbuffer,C,!1);else{let rt=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,xt=E.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,xt),i.framebufferRenderbuffer(i.FRAMEBUFFER,rt,i.RENDERBUFFER,xt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Me(C,E,$){let lt=n.get(C);E!==void 0&&At(lt.__webglFramebuffer,C,C.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),$!==void 0&&xe(C)}function Ce(C){let E=C.texture,$=n.get(C),lt=n.get(E);C.addEventListener("dispose",N),R(C);let rt=C.textures,xt=C.isWebGLCubeRenderTarget===!0,wt=rt.length>1;if(wt||(lt.__webglTexture===void 0&&(lt.__webglTexture=i.createTexture()),lt.__version=E.version,o.memory.textures++),xt){$.__webglFramebuffer=[];for(let tt=0;tt<6;tt++)if(E.mipmaps.length>0){$.__webglFramebuffer[tt]=[];for(let et=0;et<E.mipmaps.length;et++)$.__webglFramebuffer[tt][et]=i.createFramebuffer()}else $.__webglFramebuffer[tt]=i.createFramebuffer()}else{if(E.mipmaps.length>0){$.__webglFramebuffer=[];for(let tt=0;tt<E.mipmaps.length;tt++)$.__webglFramebuffer[tt]=i.createFramebuffer()}else $.__webglFramebuffer=i.createFramebuffer();if(wt)for(let tt=0,et=rt.length;tt<et;tt++){let vt=n.get(rt[tt]);vt.__webglTexture===void 0&&(vt.__webglTexture=i.createTexture(),o.memory.textures++)}if(C.samples>0&&Et(C)===!1){$.__webglMultisampledFramebuffer=i.createFramebuffer(),$.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,$.__webglMultisampledFramebuffer);for(let tt=0;tt<rt.length;tt++){let et=rt[tt];$.__webglColorRenderbuffer[tt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,$.__webglColorRenderbuffer[tt]);let vt=r.convert(et.format,et.colorSpace),B=r.convert(et.type),it=T(et.internalFormat,vt,B,et.normalized,et.colorSpace,C.isXRRenderTarget===!0),j=Ve(C);i.renderbufferStorageMultisample(i.RENDERBUFFER,j,it,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+tt,i.RENDERBUFFER,$.__webglColorRenderbuffer[tt])}i.bindRenderbuffer(i.RENDERBUFFER,null),C.depthBuffer&&($.__webglDepthRenderbuffer=i.createRenderbuffer(),re($.__webglDepthRenderbuffer,C,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(xt){e.bindTexture(i.TEXTURE_CUBE_MAP,lt.__webglTexture),ie(i.TEXTURE_CUBE_MAP,E);for(let tt=0;tt<6;tt++)if(E.mipmaps.length>0)for(let et=0;et<E.mipmaps.length;et++)At($.__webglFramebuffer[tt][et],C,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,et);else At($.__webglFramebuffer[tt],C,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0);v(E)?M(i.TEXTURE_CUBE_MAP):E.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),e.unbindTexture()}else if(wt){for(let tt=0,et=rt.length;tt<et;tt++){let vt=rt[tt],B=n.get(vt),it=i.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(it=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(it,B.__webglTexture),ie(it,vt),At($.__webglFramebuffer,C,vt,i.COLOR_ATTACHMENT0+tt,it,0),v(vt)&&M(it)}e.unbindTexture()}else{let tt=i.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(tt=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(tt,lt.__webglTexture),ie(tt,E),E.mipmaps.length>0)for(let et=0;et<E.mipmaps.length;et++)At($.__webglFramebuffer[et],C,E,i.COLOR_ATTACHMENT0,tt,et);else At($.__webglFramebuffer,C,E,i.COLOR_ATTACHMENT0,tt,0);v(E)?M(tt):E.mipmaps.length>0&&i.texParameteri(tt,i.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),e.unbindTexture()}C.depthBuffer&&xe(C)}function k(C){let E=C.textures;for(let $=0,lt=E.length;$<lt;$++){let rt=E[$];if(v(rt)&&rt.mipmapsAutoUpdate===!0){let xt=S(C),wt=n.get(rt).__webglTexture;e.bindTexture(xt,wt),M(xt),e.unbindTexture()}}}let an=[];function ge(C){if(C.samples>0){if(Et(C)===!1){let E=C.textures,$=C.width,lt=C.height,rt=i.COLOR_BUFFER_BIT,xt=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,wt=n.get(C),tt=E.length>1;if(tt)for(let vt=0;vt<E.length;vt++)e.bindFramebuffer(i.FRAMEBUFFER,wt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+vt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,wt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+vt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,wt.__webglMultisampledFramebuffer),C.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,wt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,wt.__webglFramebuffer);for(let vt=0;vt<E.length;vt++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(rt|=i.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(rt|=i.STENCIL_BUFFER_BIT)),tt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,wt.__webglColorRenderbuffer[vt]);let B=n.get(E[vt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,B,0)}i.blitFramebuffer(0,0,$,lt,0,0,$,lt,rt,i.NEAREST),l===!0&&(an.length=0,an.push(i.COLOR_ATTACHMENT0+vt),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&an.push(xt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,an))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),tt)for(let vt=0;vt<E.length;vt++){e.bindFramebuffer(i.FRAMEBUFFER,wt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+vt,i.RENDERBUFFER,wt.__webglColorRenderbuffer[vt]);let B=n.get(E[vt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,wt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+vt,i.TEXTURE_2D,B,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,wt.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&l){let E=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[E])}}}function Ve(C){return Math.min(s.maxSamples,C.samples)}function Et(C){let E=n.get(C);return C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function nn(C){let E=o.render.frame;h.get(C)!==E&&(h.set(C,E),C.update())}function Yt(C,E){let $=C.colorSpace,lt=C.format,rt=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||$!==Ho&&$!==ds&&(Se.getTransfer($)===Be?(lt!==Pi||rt!==Jn)&&Zt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Kt("WebGLTextures: Unsupported texture color space:",$)),E}function jt(C){return typeof HTMLImageElement!="undefined"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame!="undefined"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=Y,this.resetTextureUnits=V,this.getTextureUnits=X,this.setTextureUnits=K,this.setTexture2D=st,this.setTexture2DArray=ht,this.setTexture3D=Pt,this.setTextureCube=ut,this.rebindTextures=Me,this.setupRenderTarget=Ce,this.updateRenderTargetMipmap=k,this.updateMultisampleRenderTarget=ge,this.setupDepthRenderbuffer=xe,this.setupFrameBufferTexture=At,this.useMultisampledRTT=Et,this.dispose=L}function d1(i,t){function e(n,s=ds){let r,o=Se.getTransfer(s);if(n===Jn)return i.UNSIGNED_BYTE;if(n===fc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===pc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===ju)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Qu)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Ju)return i.BYTE;if(n===Ku)return i.SHORT;if(n===ho)return i.UNSIGNED_SHORT;if(n===dc)return i.INT;if(n===Ci)return i.UNSIGNED_INT;if(n===fi)return i.FLOAT;if(n===Ii)return i.HALF_FLOAT;if(n===td)return i.ALPHA;if(n===ed)return i.RGB;if(n===Pi)return i.RGBA;if(n===os)return i.DEPTH_COMPONENT;if(n===us)return i.DEPTH_STENCIL;if(n===mc)return i.RED;if(n===gc)return i.RED_INTEGER;if(n===ks)return i.RG;if(n===xc)return i.RG_INTEGER;if(n===yc)return i.RGBA_INTEGER;if(n===ba||n===Sa||n===Ea||n===wa)if(o===Be)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ba)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Sa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ea)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===wa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ba)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Sa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ea)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===wa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===_c||n===Mc||n===vc||n===bc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===_c)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Mc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===vc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===bc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Sc||n===Ec||n===wc||n===Tc||n===Ac||n===Ta||n===Rc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Sc||n===Ec)return o===Be?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===wc)return o===Be?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Tc)return r.COMPRESSED_R11_EAC;if(n===Ac)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Ta)return r.COMPRESSED_RG11_EAC;if(n===Rc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Cc||n===Ic||n===Pc||n===Lc||n===Dc||n===Nc||n===Uc||n===Fc||n===Bc||n===Oc||n===zc||n===kc||n===Hc||n===Gc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Cc)return o===Be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ic)return o===Be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Pc)return o===Be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Lc)return o===Be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Dc)return o===Be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Nc)return o===Be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Uc)return o===Be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Fc)return o===Be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Bc)return o===Be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Oc)return o===Be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===zc)return o===Be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===kc)return o===Be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Hc)return o===Be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Gc)return o===Be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Vc||n===Wc||n===Xc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Vc)return o===Be?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Wc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Xc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===qc||n===Yc||n===Aa||n===$c)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===qc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Yc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Aa)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===$c)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===fr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var f1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,p1=`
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

}`,Ad=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new na(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Xi({vertexShader:f1,fragmentShader:p1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new kt(new cs(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Rd=class extends Hi{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,d=null,p=null,f=null,x=typeof XRWebGLBinding!="undefined",m=new Ad,g={},_=e.getContextAttributes(),v=null,M=null,S=[],T=[],y=new _t,b=null,R=null,P=new En;P.viewport=new Je;let A=new En;A.viewport=new Je;let N=[P,A],G=new ac,D=null,L=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(z){let st=S[z];return st===void 0&&(st=new Kr,S[z]=st),st.getTargetRaySpace()},this.getControllerGrip=function(z){let st=S[z];return st===void 0&&(st=new Kr,S[z]=st),st.getGripSpace()},this.getHand=function(z){let st=S[z];return st===void 0&&(st=new Kr,S[z]=st),st.getHandSpace()};function H(z){let st=T.indexOf(z.inputSource);if(st===-1)return;let ht=S[st];ht!==void 0&&(ht.update(z.inputSource,z.frame,c||o),ht.dispatchEvent({type:z.type,data:z.inputSource}))}function U(){s.removeEventListener("select",H),s.removeEventListener("selectstart",H),s.removeEventListener("selectend",H),s.removeEventListener("squeeze",H),s.removeEventListener("squeezestart",H),s.removeEventListener("squeezeend",H),s.removeEventListener("end",U),s.removeEventListener("inputsourceschange",W);for(let z=0;z<S.length;z++){let st=T[z];st!==null&&(T[z]=null,S[z].disconnect(st))}D=null,L=null,m.reset();for(let z in g)delete g[z];if(t.setRenderTarget(v),p=null,d=null,u=null,s=null,M=null,Y.stop(),n.isPresenting=!1,t.setPixelRatio(b),t.setSize(y.width,y.height,!1),R!==null){let z=R.camera;z.fov=R.fov,z.zoom=R.zoom,z.updateProjectionMatrix(),R=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(z){r=z,n.isPresenting===!0&&Zt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(z){a=z,n.isPresenting===!0&&Zt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(z){c=z},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return f},this.getSession=function(){return s},this.setSession=async function(z){if(s=z,s!==null){if(v=t.getRenderTarget(),s.addEventListener("select",H),s.addEventListener("selectstart",H),s.addEventListener("selectend",H),s.addEventListener("squeeze",H),s.addEventListener("squeezestart",H),s.addEventListener("squeezeend",H),s.addEventListener("end",U),s.addEventListener("inputsourceschange",W),_.xrCompatible!==!0&&await e.makeXRCompatible(),b=t.getPixelRatio(),t.getSize(y),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let ht=null,Pt=null,ut=null;_.depth&&(ut=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ht=_.stencil?us:os,Pt=_.stencil?fr:Ci);let Bt={colorFormat:e.RGBA8,depthFormat:ut,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(Bt),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),M=new ri(d.textureWidth,d.textureHeight,{format:Pi,type:Jn,depthTexture:new ls(d.textureWidth,d.textureHeight,Pt,void 0,void 0,void 0,void 0,void 0,void 0,ht),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let ht={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,e,ht),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),M=new ri(p.framebufferWidth,p.framebufferHeight,{format:Pi,type:Jn,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Y.setContext(s),Y.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function W(z){for(let st=0;st<z.removed.length;st++){let ht=z.removed[st],Pt=T.indexOf(ht);Pt>=0&&(T[Pt]=null,S[Pt].disconnect(ht))}for(let st=0;st<z.added.length;st++){let ht=z.added[st],Pt=T.indexOf(ht);if(Pt===-1){for(let Bt=0;Bt<S.length;Bt++)if(Bt>=T.length){T.push(ht),Pt=Bt;break}else if(T[Bt]===null){T[Bt]=ht,Pt=Bt;break}if(Pt===-1)break}let ut=S[Pt];ut&&ut.connect(ht)}}function F(z,st){st===null?z.matrixWorld.copy(z.matrix):z.matrixWorld.multiplyMatrices(st.matrixWorld,z.matrix),z.matrixWorldInverse.copy(z.matrixWorld).invert()}this.updateCamera=function(z){if(s===null)return;let st=z.near,ht=z.far;m.texture!==null&&(m.depthNear>0&&(st=m.depthNear),m.depthFar>0&&(ht=m.depthFar)),G.near=A.near=P.near=st,G.far=A.far=P.far=ht,(D!==G.near||L!==G.far)&&(s.updateRenderState({depthNear:G.near,depthFar:G.far}),D=G.near,L=G.far),G.layers.mask=z.layers.mask|6,P.layers.mask=G.layers.mask&-5,A.layers.mask=G.layers.mask&-3;let Pt=z.parent,ut=G.cameras;F(G,Pt);for(let Bt=0;Bt<ut.length;Bt++)F(ut[Bt],Pt);G.projectionMatrix.copy(P.projectionMatrix),G.projectionMatrixInverse.copy(P.projectionMatrixInverse),R===null&&z.isPerspectiveCamera&&(R={camera:z,fov:z.fov,zoom:z.zoom}),V(z,G,Pt)};function V(z,st,ht){ht===null?z.matrix.copy(st.matrixWorld):(z.matrix.copy(ht.matrixWorld),z.matrix.invert(),z.matrix.multiply(st.matrixWorld)),z.matrix.decompose(z.position,z.quaternion,z.scale),z.updateMatrixWorld(!0),z.projectionMatrix.copy(st.projectionMatrix),z.projectionMatrixInverse.copy(st.projectionMatrixInverse),z.isPerspectiveCamera&&(z.fov=Wo*2*Math.atan(1/z.projectionMatrix.elements[5]),z.zoom=1)}this.getCamera=function(){return G},this.getFoveation=function(){if(!(d===null&&p===null))return l},this.setFoveation=function(z){l=z,d!==null&&(d.fixedFoveation=z),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=z)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(G)},this.getCameraTexture=function(z){return g[z]};let X=null;function K(z,st){if(h=st.getViewerPose(c||o),f=st,h!==null){let ht=h.views;p!==null&&(t.setRenderTargetFramebuffer(M,p.framebuffer),t.setRenderTarget(M));let Pt=!1;ht.length!==G.cameras.length&&(G.cameras.length=0,Pt=!0);for(let Wt=0;Wt<ht.length;Wt++){let ie=ht[Wt],ae=null;if(p!==null)ae=p.getViewport(ie);else{let Mt=u.getViewSubImage(d,ie);ae=Mt.viewport,Wt===0&&(t.setRenderTargetTextures(M,Mt.colorTexture,Mt.depthStencilTexture),t.setRenderTarget(M))}let ot=N[Wt];ot===void 0&&(ot=new En,ot.layers.enable(Wt),ot.viewport=new Je,N[Wt]=ot),ot.matrix.fromArray(ie.transform.matrix),ot.matrix.decompose(ot.position,ot.quaternion,ot.scale),ot.projectionMatrix.fromArray(ie.projectionMatrix),ot.projectionMatrixInverse.copy(ot.projectionMatrix).invert(),ot.viewport.set(ae.x,ae.y,ae.width,ae.height),Wt===0&&(G.matrix.copy(ot.matrix),G.matrix.decompose(G.position,G.quaternion,G.scale)),Pt===!0&&G.cameras.push(ot)}let ut=s.enabledFeatures;if(ut&&ut.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){u=n.getBinding();let Wt=u.getDepthInformation(ht[0]);Wt&&Wt.isValid&&Wt.texture&&m.init(Wt,s.renderState)}if(ut&&ut.includes("camera-access")&&x){t.state.unbindTexture(),u=n.getBinding();for(let Wt=0;Wt<ht.length;Wt++){let ie=ht[Wt].camera;if(ie){let ae=g[ie];ae||(ae=new na,g[ie]=ae);let ot=u.getCameraImage(ie);ae.sourceTexture=ot}}}}for(let ht=0;ht<S.length;ht++){let Pt=T[ht],ut=S[ht];Pt!==null&&ut!==void 0&&ut.update(Pt,st,c||o)}X&&X(z,st),st.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:st}),f=null}let Y=new w0;Y.setAnimationLoop(K),this.setAnimationLoop=function(z){X=z},this.dispose=function(){}}},m1=new ee,U0=new te;U0.set(-1,0,0,0,1,0,0,0,1);function g1(i,t){function e(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,hd(i)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,_,v,M){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),u(m,g)):g.isMeshPhongMaterial?(r(m,g),h(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),d(m,g),g.isMeshPhysicalMaterial&&p(m,g,M)):g.isMeshMatcapMaterial?(r(m,g),f(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),x(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(o(m,g),g.isLineDashedMaterial&&a(m,g)):g.isPointsMaterial?l(m,g,_,v):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,e(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===Tn&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,e(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===Tn&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,e(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,e(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let _=t.get(g),v=_.envMap,M=_.envMapRotation;v&&(m.envMap.value=v,m.envMapRotation.value.setFromMatrix4(m1.makeRotationFromEuler(M)).transpose(),v.isCubeTexture&&v.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(U0),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,m.aoMapTransform))}function o(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform))}function a(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,_,v){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*_,m.scale.value=v*.5,g.map&&(m.map.value=g.map,e(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function u(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function d(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function p(m,g,_){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Tn&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=_.texture,m.transmissionSamplerSize.value.set(_.width,_.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,m.specularIntensityMapTransform))}function f(m,g){g.matcap&&(m.matcap.value=g.matcap)}function x(m,g){let _=t.get(g).light;m.referencePosition.value.setFromMatrixPosition(_.matrixWorld),m.nearDistance.value=_.shadow.camera.near,m.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function x1(i,t,e,n){let s={},r={};function o(_,v){let M=v.program;n.uniformBlockBinding(_,M,s[_.id])}function a(_,v){let M=s[_.id];M===void 0&&(f(_),M=l(_),s[_.id]=M,_.addEventListener("dispose",m));let S=v.program;n.updateUBOMapping(_,S);let T=t.render.frame;r[_.id]!==T&&(c(_),r[_.id]=T)}function l(_){let v=i.createBuffer(),M=_.__size,S=_.usage;return i.bindBuffer(i.UNIFORM_BUFFER,v),i.bufferData(i.UNIFORM_BUFFER,M,S),i.bindBuffer(i.UNIFORM_BUFFER,null),v}function c(_){let v=s[_.id],M=_.uniforms,S=_.__cache;i.bindBuffer(i.UNIFORM_BUFFER,v);for(let T=0,y=M.length;T<y;T++){let b=M[T];if(Array.isArray(b))for(let R=0,P=b.length;R<P;R++)h(b[R],T,R,S);else h(b,T,0,S)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(_,v,M,S){if(d(_,v,M,S)===!0){let T=_.__offset,y=_.value;if(Array.isArray(y)){let b=0;for(let R=0;R<y.length;R++){let P=y[R],A=x(P,!0);u(P,_.__data,b),b+=A.storage/Float32Array.BYTES_PER_ELEMENT}}else u(y,_.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,T,_.__data)}}function u(_,v,M){typeof _=="number"||typeof _=="boolean"?v[M]=_:_.isMatrix3?(v[M]=_.elements[0],v[M+1]=_.elements[1],v[M+2]=_.elements[2],v[M+3]=0,v[M+4]=_.elements[3],v[M+5]=_.elements[4],v[M+6]=_.elements[5],v[M+7]=0,v[M+8]=_.elements[6],v[M+9]=_.elements[7],v[M+10]=_.elements[8],v[M+11]=0):ArrayBuffer.isView(_)?v.set(_.subarray(0,v.length-M),M):_.toArray(v,M)}function d(_,v,M,S){let T=_.value,y=v+"_"+M;if(Array.isArray(T)){S[y]===void 0&&(S[y]=[]);let b=S[y],R=!1;for(let P=0;P<T.length;P++)p(T[P],b,P)===!0&&(R=!0);return R}return p(T,S,y)}function p(_,v,M){if(v[M]===void 0)return typeof _=="number"||typeof _=="boolean"?v[M]=_:ArrayBuffer.isView(_)?v[M]=_.slice():v[M]=_.clone(),!0;{let S=v[M];if(typeof _=="number"||typeof _=="boolean"){if(S!==_)return v[M]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(S.equals(_)===!1)return S.copy(_),!0}}return!1}function f(_){let v=_.uniforms,M=0,S=16;for(let y=0,b=v.length;y<b;y++){let R=Array.isArray(v[y])?v[y]:[v[y]];for(let P=0,A=R.length;P<A;P++){let N=R[P],G=Array.isArray(N.value)?N.value:[N.value],D=Array.isArray(v[y])||Array.isArray(N.value),L=M;for(let U=0,W=G.length;U<W;U++){let F=G[U],V=x(F,D),X=M%S,K=X%V.boundary,Y=X+K;M+=K,Y!==0&&S-Y<V.storage&&(M+=S-Y),U===0&&(L=M),M+=V.storage}let H=N.type==="int"?Int32Array:N.type==="uint"?Uint32Array:Float32Array;N.__data=new H((M-L)/Float32Array.BYTES_PER_ELEMENT),N.__offset=L}}let T=M%S;return T>0&&(M+=S-T),_.__size=M,_.__cache={},this}function x(_,v){let M={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(M.boundary=4,M.storage=4):_.isVector2?(M.boundary=8,M.storage=8):_.isVector3||_.isColor?(M.boundary=16,M.storage=12):_.isVector4?(M.boundary=16,M.storage=16):_.isMatrix3?(M.boundary=16,M.storage=48):_.isMatrix4?(M.boundary=16,M.storage=64):_.isTexture?Zt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(M.boundary=16,M.storage=_.byteLength):Zt("WebGLRenderer: Unsupported uniform value type.",_),v===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function m(_){let v=_.target;v.removeEventListener("dispose",m),i.deleteBuffer(s[v.id]),delete s[v.id],delete r[v.id]}function g(){for(let _ in s)i.deleteBuffer(s[_]);s={},r={}}return{bind:o,update:a,dispose:g}}var y1=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Yi=null;function _1(){return Yi===null&&(Yi=new jo(y1,16,16,ks,Ii),Yi.name="DFG_LUT",Yi.minFilter=Gn,Yi.magFilter=Gn,Yi.wrapS=ki,Yi.wrapT=ki,Yi.generateMipmaps=!1,Yi.needsUpdate=!0),Yi}var jc=class{constructor(t={}){let{canvas:e=Xp(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:p=Jn}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext!="undefined"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;let x=p,m=new Set([yc,xc,gc]),g=new Set([Jn,Ci,ho,fr,fc,pc]),_=new Uint32Array(4),v=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[]},S=null,T=null,y=[],b=[],R=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=qi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let P=this,A=!1,N=null,G=null,D=null,L=null;this._outputColorSpace=si;let H=0,U=0,W=null,F=-1,V=null,X=new Je,K=new Je,Y=null,z=new mt(0),st=0,ht=e.width,Pt=e.height,ut=1,Bt=null,Re=null,Wt=new Je(0,0,ht,Pt),ie=new Je(0,0,ht,Pt),ae=!1,ot=new Ls,Mt=new Gl,gt=!1,Nt=!1,At=new ee,re=new I,Gt=new Je,xe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Me=!1;function Ce(){return W===null?ut:1}let k=n;function an(w,O){return e.getContext(w,O)}let ge,Ve,Et,nn,Yt,jt,C,E,$,lt,rt,xt,wt,tt,et,vt,B,it,j,bt,dt,yt,Vt;try{let w={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",Xt,!1),e.addEventListener("webglcontextrestored",ce,!1),e.addEventListener("webglcontextcreationerror",Ct,!1),k===null){let O="webgl2";if(k=an(O,w),k===null)throw an(O)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}de()}catch(w){throw e.removeEventListener("webglcontextlost",Xt,!1),e.removeEventListener("webglcontextrestored",ce,!1),e.removeEventListener("webglcontextcreationerror",Ct,!1),Kt("WebGLRenderer: "+w.message),w}function de(){ge=new IM(k),ge.init(),dt=new d1(k,ge),Ve=new _M(k,ge,t,dt),Et=new h1(k,ge),Ve.reversedDepthBuffer&&d&&Et.buffers.depth.setReversed(!0),G=k.createFramebuffer(),D=k.createFramebuffer(),L=k.createFramebuffer(),nn=new DM(k),Yt=new Jv,jt=new u1(k,ge,Et,Yt,Ve,dt,nn),C=new CM(P),E=new Ux(k),yt=new xM(k,E),$=new PM(k,E,nn,yt),lt=new UM(k,$,E,yt,nn),it=new NM(k,Ve,jt),et=new MM(Yt),rt=new Zv(P,C,ge,Ve,yt,et),xt=new g1(P,Yt),wt=new jv,tt=new s1(ge),B=new gM(P,C,Et,lt,f,l),vt=new c1(P,lt,Ve),Vt=new x1(k,nn,Ve,Et),j=new yM(k,ge,nn),bt=new LM(k,ge,nn),nn.programs=rt.programs,P.capabilities=Ve,P.extensions=ge,P.properties=Yt,P.renderLists=wt,P.shadowMap=vt,P.state=Et,P.info=nn}x!==Jn&&(R=new BM(x,e.width,e.height,a,s,r));let ct=new Rd(P,k);this.xr=ct,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){let w=ge.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=ge.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return ut},this.setPixelRatio=function(w){w!==void 0&&(ut=w,this.setSize(ht,Pt,!1))},this.getSize=function(w){return w.set(ht,Pt)},this.setSize=function(w,O,J=!0){if(ct.isPresenting){Zt("WebGLRenderer: Can't change size while VR device is presenting.");return}ht=w,Pt=O,e.width=Math.floor(w*ut),e.height=Math.floor(O*ut),J===!0&&(e.style.width=w+"px",e.style.height=O+"px"),R!==null&&R.setSize(e.width,e.height),this.setViewport(0,0,w,O)},this.getDrawingBufferSize=function(w){return w.set(ht*ut,Pt*ut).floor()},this.setDrawingBufferSize=function(w,O,J){ht=w,Pt=O,ut=J,e.width=Math.floor(w*J),e.height=Math.floor(O*J),this.setViewport(0,0,w,O)},this.setEffects=function(w){if(x===Jn){Kt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(w){for(let O=0;O<w.length;O++)if(w[O].isOutputPass===!0){Zt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}R.setEffects(w||[])},this.getCurrentViewport=function(w){return w.copy(X)},this.getViewport=function(w){return w.copy(Wt)},this.setViewport=function(w,O,J,q){w.isVector4?Wt.set(w.x,w.y,w.z,w.w):Wt.set(w,O,J,q),Et.viewport(X.copy(Wt).multiplyScalar(Ce()).round())},this.getScissor=function(w){return w.copy(ie)},this.setScissor=function(w,O,J,q){w.isVector4?ie.set(w.x,w.y,w.z,w.w):ie.set(w,O,J,q),Et.scissor(K.copy(ie).multiplyScalar(Ce()).round())},this.getScissorTest=function(){return ae},this.setScissorTest=function(w){Et.setScissorTest(ae=w)},this.setOpaqueSort=function(w){Bt=w},this.setTransparentSort=function(w){Re=w},this.getClearColor=function(w){return w.copy(B.getClearColor())},this.setClearColor=function(){B.setClearColor(...arguments)},this.getClearAlpha=function(){return B.getClearAlpha()},this.setClearAlpha=function(){B.setClearAlpha(...arguments)},this.clear=function(w=!0,O=!0,J=!0){let q=0;if(w){let Z=!1;if(W!==null){let Tt=W.texture.format;Z=m.has(Tt)}if(Z){let Tt=W.texture.type,Ut=g.has(Tt),St=B.getClearColor(),Lt=B.getClearAlpha(),Ht=St.r,se=St.g,ve=St.b;Ut?(_[0]=Ht,_[1]=se,_[2]=ve,_[3]=Lt,k.clearBufferuiv(k.COLOR,0,_)):(v[0]=Ht,v[1]=se,v[2]=ve,v[3]=Lt,k.clearBufferiv(k.COLOR,0,v))}else q|=k.COLOR_BUFFER_BIT}O&&(q|=k.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),J&&(q|=k.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),q!==0&&k.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(w){w.setRenderer(this),N=w},this.dispose=function(){e.removeEventListener("webglcontextlost",Xt,!1),e.removeEventListener("webglcontextrestored",ce,!1),e.removeEventListener("webglcontextcreationerror",Ct,!1),B.dispose(),wt.dispose(),tt.dispose(),jt.dispose(),Yt.dispose(),C.dispose(),lt.dispose(),$.dispose(),yt.dispose(),Vt.dispose(),rt.dispose(),ct.dispose(),ct.removeEventListener("sessionstart",Sf),ct.removeEventListener("sessionend",Ef),Js.stop()};function Xt(w){w.preventDefault(),ad("WebGLRenderer: Context Lost."),A=!0}function ce(){ad("WebGLRenderer: Context Restored."),A=!1;let w=nn.autoReset,O=vt.enabled,J=vt.autoUpdate,q=vt.needsUpdate,Z=vt.type;de(),nn.autoReset=w,vt.enabled=O,vt.autoUpdate=J,vt.needsUpdate=q,vt.type=Z}function Ct(w){Kt("WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function Oe(w){let O=w.target;O.removeEventListener("dispose",Oe),yn(O)}function yn(w){Es(w),Yt.remove(w)}function Es(w){let O=Yt.get(w).programs;O!==void 0&&(O.forEach(function(J){rt.releaseProgram(J)}),w.isShaderMaterial&&rt.releaseShaderCache(w))}this.renderBufferDirect=function(w,O,J,q,Z,Tt){O===null&&(O=xe);let Ut=Z.isMesh&&Z.matrixWorld.determinantAffine()<0,St=mg(w,O,J,q,Z);Et.setMaterial(q,Ut);let Lt=J.index,Ht=1;if(q.wireframe===!0){if(Lt=$.getWireframeAttribute(J),Lt===void 0)return;Ht=2}let se=J.drawRange,ve=J.attributes.position,Ot=se.start*Ht,be=(se.start+se.count)*Ht;Tt!==null&&(Ot=Math.max(Ot,Tt.start*Ht),be=Math.min(be,(Tt.start+Tt.count)*Ht)),Lt!==null?(Ot=Math.max(Ot,0),be=Math.min(be,Lt.count)):ve!=null&&(Ot=Math.max(Ot,0),be=Math.min(be,ve.count));let ln=be-Ot;if(ln<0||ln===1/0)return;yt.setup(Z,q,St,J,Lt);let qe,We=j;if(Lt!==null&&(qe=E.get(Lt),We=bt,We.setIndex(qe)),Z.isMesh)q.wireframe===!0?(Et.setLineWidth(q.wireframeLinewidth*Ce()),We.setMode(k.LINES)):We.setMode(k.TRIANGLES);else if(Z.isLine){let Cn=q.linewidth;Cn===void 0&&(Cn=1),Et.setLineWidth(Cn*Ce()),Z.isLineSegments?We.setMode(k.LINES):Z.isLineLoop?We.setMode(k.LINE_LOOP):We.setMode(k.LINE_STRIP)}else Z.isPoints?We.setMode(k.POINTS):Z.isSprite&&We.setMode(k.TRIANGLES);if(Z.isBatchedMesh)if(ge.get("WEBGL_multi_draw"))We.renderMultiDraw(Z._multiDrawStarts,Z._multiDrawCounts,Z._multiDrawCount);else{let Cn=Z._multiDrawStarts,zt=Z._multiDrawCounts,Hn=Z._multiDrawCount,De=Lt?E.get(Lt).bytesPerElement:1,Ks=Yt.get(q).currentProgram.getUniforms();for(let In=0;In<Hn;In++)Ks.setValue(k,"_gl_DrawID",In),We.render(Cn[In]/De,zt[In])}else if(Z.isInstancedMesh)We.renderInstances(Ot,ln,Z.count);else if(J.isInstancedBufferGeometry){let Cn=J._maxInstanceCount!==void 0?J._maxInstanceCount:1/0,zt=Math.min(J.instanceCount,Cn);We.renderInstances(Ot,ln,zt)}else We.render(Ot,ln)};function bf(w,O,J,q){N!==null&&w.isNodeMaterial&&N.setObject(q,w),gt===!0&&et.setState(w,J,!1),w.transparent===!0&&w.side===hn&&w.forceSinglePass===!1?(w.side=Tn,w.needsUpdate=!0,Co(w,O,q),w.side=zs,w.needsUpdate=!0,Co(w,O,q),w.side=hn):Co(w,O,q)}this.compile=function(w,O,J=null){J===null&&(J=w),N!==null&&N.renderStart(w,O,J),T=tt.get(J),T.init(O),b.push(T),J.traverseVisible(function(Z){Z.isLight&&Z.layers.test(O.layers)&&(T.pushLight(Z),Z.castShadow&&T.pushShadow(Z))}),w!==J&&w.traverseVisible(function(Z){Z.isLight&&Z.layers.test(O.layers)&&(T.pushLight(Z),Z.castShadow&&T.pushShadow(Z))}),T.setupLights(),N!==null&&N.updateLights(T.state.lightsArray),Nt=this.localClippingEnabled,gt=et.init(this.clippingPlanes,Nt),gt===!0&&et.setGlobalState(this.clippingPlanes,O),N!==null&&vt.render(T.state.shadowsArray,J,O);let q=new Set;return w.traverse(function(Z){if(!(Z.isMesh||Z.isPoints||Z.isLine||Z.isSprite))return;let Tt=Z.material;if(Tt)if(Array.isArray(Tt))for(let Ut=0;Ut<Tt.length;Ut++){let St=Tt[Ut];bf(St,J,O,Z),q.add(St)}else bf(Tt,J,O,Z),q.add(Tt)}),T=b.pop(),N!==null&&N.renderEnd(),q},this.compileAsync=function(w,O,J=null){let q=this.compile(w,O,J);return new Promise(Z=>{function Tt(){if(q.forEach(function(Ut){let Lt=Yt.get(Ut).currentProgram;(Lt===void 0||Lt.isReady())&&q.delete(Ut)}),q.size===0){Z(w);return}setTimeout(Tt,10)}ge.get("KHR_parallel_shader_compile")!==null?Tt():setTimeout(Tt,10)})};let Jh=null;function fg(w){Jh&&Jh(w)}function Sf(){Js.stop()}function Ef(){Js.start()}let Js=new w0;Js.setAnimationLoop(fg),typeof self!="undefined"&&Js.setContext(self),this.setAnimationLoop=function(w){Jh=w,ct.setAnimationLoop(w),w===null?Js.stop():Js.start()},ct.addEventListener("sessionstart",Sf),ct.addEventListener("sessionend",Ef),this.render=function(w,O){if(O!==void 0&&O.isCamera!==!0){Kt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;N!==null&&N.renderStart(w,O);let J=ct.enabled===!0&&ct.isPresenting===!0,q=R!==null&&(W===null||J)&&R.begin(P,W);if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),ct.enabled===!0&&ct.isPresenting===!0&&(R===null||R.isCompositing()===!1)&&(ct.cameraAutoUpdate===!0&&ct.updateCamera(O),O=ct.getCamera()),w.isScene===!0&&w.onBeforeRender(P,w,O,W),T=tt.get(w,b.length),T.init(O),T.state.textureUnits=jt.getTextureUnits(),b.push(T),At.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),O.isArrayCamera?Mt.setFromArrayCamera(O):ot.setFromProjectionMatrix(At,di,O.reversedDepth),Nt=this.localClippingEnabled,gt=et.init(this.clippingPlanes,Nt),S=wt.get(w,y.length),S.init(),y.push(S),this.info.render.frame++,ct.enabled===!0&&ct.isPresenting===!0){let Ut=P.xr.getDepthSensingMesh();Ut!==null&&Kh(Ut,O,-1/0,P.sortObjects)}Kh(w,O,0,P.sortObjects),S.finish(),N!==null&&N.updateLights(T.state.lightsArray),P.sortObjects===!0&&S.sort(Bt,Re),Me=ct.enabled===!1||ct.isPresenting===!1||ct.hasDepthSensing()===!1,Me&&B.addToRenderList(S,w),this.info.autoReset===!0&&this.info.reset(),gt===!0&&et.beginShadows();let Z=T.state.shadowsArray;if(vt.render(Z,w,O),gt===!0&&et.endShadows(),(q&&R.hasRenderPass())===!1){let Ut=S.opaque,St=S.transmissive;if(T.setupLights(),O.isArrayCamera){let Lt=O.cameras;if(St.length>0)for(let Ht=0,se=Lt.length;Ht<se;Ht++){let ve=Lt[Ht];Tf(Ut,St,w,ve)}Me&&B.render(w);for(let Ht=0,se=Lt.length;Ht<se;Ht++){let ve=Lt[Ht];wf(S,w,ve,ve.viewport)}}else St.length>0&&Tf(Ut,St,w,O),Me&&B.render(w),wf(S,w,O)}W!==null&&U===0&&(jt.updateMultisampleRenderTarget(W),jt.updateRenderTargetMipmap(W)),q&&R.end(P),w.isScene===!0&&w.onAfterRender(P,w,O),yt.resetDefaultState(),F=-1,V=null,b.pop(),b.length>0?(T=b[b.length-1],jt.setTextureUnits(T.state.textureUnits),gt===!0&&et.setGlobalState(P.clippingPlanes,T.state.camera)):T=null,y.pop(),y.length>0?S=y[y.length-1]:S=null,N!==null&&N.renderEnd()};function Kh(w,O,J,q){if(w.visible===!1)return;if(w.layers.test(O.layers)){if(w.isGroup)J=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(O);else if(w.isLight)T.pushLight(w),w.castShadow&&T.pushShadow(w);else if(w.isSprite){let Ut=O.isArrayCamera?Mt:ot;if(!w.frustumCulled||w.intersectsFrustum(Ut)){q&&Gt.setFromMatrixPosition(w.matrixWorld).applyMatrix4(At);let St=lt.update(w),Lt=w.material;Lt.visible&&S.push(w,St,Lt,J,Gt.z,null,O)}}else if(w.isMesh||w.isLine||w.isPoints){let Ut=O.isArrayCamera?Mt:ot;if(!w.frustumCulled||w.intersectsFrustum(Ut)){let St=lt.update(w),Lt=w.material;if(q&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),Gt.copy(w.boundingSphere.center)):(St.boundingSphere===null&&St.computeBoundingSphere(),Gt.copy(St.boundingSphere.center)),Gt.applyMatrix4(w.matrixWorld).applyMatrix4(At)),Array.isArray(Lt)){let Ht=St.groups;for(let se=0,ve=Ht.length;se<ve;se++){let Ot=Ht[se],be=Lt[Ot.materialIndex];be&&be.visible&&S.push(w,St,be,J,Gt.z,Ot,O)}}else Lt.visible&&S.push(w,St,Lt,J,Gt.z,null,O)}}}let Tt=w.children;for(let Ut=0,St=Tt.length;Ut<St;Ut++)Kh(Tt[Ut],O,J,q)}function wf(w,O,J,q){let{opaque:Z,transmissive:Tt,transparent:Ut}=w;T.setupLightsView(J),gt===!0&&et.setGlobalState(P.clippingPlanes,J),q&&Et.viewport(X.copy(q)),Z.length>0&&el(Z,O,J),Tt.length>0&&el(Tt,O,J),Ut.length>0&&el(Ut,O,J),Et.buffers.depth.setTest(!0),Et.buffers.depth.setMask(!0),Et.buffers.color.setMask(!0),Et.setPolygonOffset(!1)}function Tf(w,O,J,q){if((J.isScene===!0?J.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[q.id]===void 0){let Ot=ge.has("EXT_color_buffer_half_float")||ge.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[q.id]=new ri(1,1,{generateMipmaps:!0,type:Ot?Ii:Jn,minFilter:hs,samples:Math.max(4,Ve.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Se.workingColorSpace})}let Tt=T.state.transmissionRenderTarget[q.id],Ut=q.viewport||X;Tt.setSize(Ut.z*P.transmissionResolutionScale,Ut.w*P.transmissionResolutionScale);let St=P.getRenderTarget(),Lt=P.getActiveCubeFace(),Ht=P.getActiveMipmapLevel();P.setRenderTarget(Tt),P.getClearColor(z),st=P.getClearAlpha(),st<1&&P.setClearColor(16777215,.5),P.clear(),Me&&B.render(J);let se=P.toneMapping;P.toneMapping=qi;let ve=q.viewport;if(q.viewport!==void 0&&(q.viewport=void 0),T.setupLightsView(q),gt===!0&&et.setGlobalState(P.clippingPlanes,q),el(w,J,q),jt.updateMultisampleRenderTarget(Tt),jt.updateRenderTargetMipmap(Tt),ge.has("WEBGL_multisampled_render_to_texture")===!1){let Ot=!1;for(let be=0,ln=O.length;be<ln;be++){let qe=O[be],{object:We,geometry:Cn,material:zt,group:Hn}=qe;if(zt.side===hn&&We.layers.test(q.layers)){let De=zt.side;zt.side=Tn,zt.needsUpdate=!0,Af(We,J,q,Cn,zt,Hn),zt.side=De,zt.needsUpdate=!0,Ot=!0}}Ot===!0&&(jt.updateMultisampleRenderTarget(Tt),jt.updateRenderTargetMipmap(Tt))}P.setRenderTarget(St,Lt,Ht),P.setClearColor(z,st),ve!==void 0&&(q.viewport=ve),P.toneMapping=se}function el(w,O,J){let q=O.isScene===!0?O.overrideMaterial:null;for(let Z=0,Tt=w.length;Z<Tt;Z++){let Ut=w[Z],{object:St,geometry:Lt,group:Ht}=Ut,se=Ut.material;se.allowOverride===!0&&q!==null&&(se=q),St.layers.test(J.layers)&&Af(St,O,J,Lt,se,Ht)}}function Af(w,O,J,q,Z,Tt){N!==null&&Z.isNodeMaterial&&N.setObject(w,Z),w.onBeforeRender(P,O,J,q,Z,Tt),w.modelViewMatrix.multiplyMatrices(J.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),Z.onBeforeRender(P,O,J,q,w,Tt),Z.transparent===!0&&Z.side===hn&&Z.forceSinglePass===!1?(Z.side=Tn,Z.needsUpdate=!0,P.renderBufferDirect(J,O,q,Z,w,Tt),Z.side=zs,Z.needsUpdate=!0,P.renderBufferDirect(J,O,q,Z,w,Tt),Z.side=hn):P.renderBufferDirect(J,O,q,Z,w,Tt),w.onAfterRender(P,O,J,q,Z,Tt)}function Rf(w){let O=0;for(let J of w)J.texture!==null&&O++;return O}function Co(w,O,J){O.isScene!==!0&&(O=xe);let q=Yt.get(w),Z=T.state.lights,Tt=T.state.shadowsArray,Ut=Z.state.version,St=rt.getParameters(w,Z.state,Tt,O,J,T.state.lightProbeGridArray),Lt=rt.getProgramCacheKey(St),Ht=q.programs;q.environment=w.isMeshStandardMaterial||w.isMeshLambertMaterial||w.isMeshPhongMaterial?O.environment:null,q.fog=O.fog;let se=w.isMeshStandardMaterial||w.isMeshLambertMaterial&&!w.envMap||w.isMeshPhongMaterial&&!w.envMap;q.envMap=C.get(w.envMap||q.environment,se),q.envMapRotation=q.environment!==null&&w.envMap===null?O.environmentRotation:w.envMapRotation,Ht===void 0&&(w.addEventListener("dispose",Oe),Ht=new Map,q.programs=Ht,q.programVariants=new Map);let ve=Ht.get(Lt);if(ve!==void 0){if(q.currentProgram===ve&&q.lightsStateVersion===Ut)return If(w,St),ve}else St.uniforms=rt.getUniforms(w),N!==null&&w.isNodeMaterial&&N.build(w,J,St),w.onBeforeCompile(St,P),ve=rt.acquireProgram(St,Lt),Ht.set(Lt,ve),q.uniforms=St.uniforms;let Ot=q.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Ot.clippingPlanes=et.uniform),If(w,St),q.needsLights=xg(w),q.lightsStateVersion=Ut,q.needsLights&&(Ot.ambientLightColor.value=Z.state.ambient,Ot.lightProbe.value=Z.state.probe,Ot.sunLights.value=Z.state.sun,Ot.sunLightShadows.value=Z.state.sunShadow,Ot.directionalLights.value=Z.state.directional,Ot.directionalLightShadows.value=Z.state.directionalShadow,Ot.spotLights.value=Z.state.spot,Ot.spotLightShadows.value=Z.state.spotShadow,Ot.rectAreaLights.value=Z.state.rectArea,Ot.ltc_1.value=Z.state.rectAreaLTC1,Ot.ltc_2.value=Z.state.rectAreaLTC2,Ot.pointLights.value=Z.state.point,Ot.pointLightShadows.value=Z.state.pointShadow,Ot.hemisphereLights.value=Z.state.hemi,Ot.sunShadowMatrix.value=Z.state.sunShadowMatrix,Ot.sunShadowCascade.value=Z.state.sunShadowCascade,Ot.directionalShadowMatrix.value=Z.state.directionalShadowMatrix,Ot.spotLightMatrix.value=Z.state.spotLightMatrix,Ot.spotLightMap.value=Z.state.spotLightMap,Ot.pointShadowMatrix.value=Z.state.pointShadowMatrix),q.numLightProbeGrids=Rf(T.state.lightProbeGridArray),q.currentProgram=ve,q.uniformsList=null,ve}function pg(w,O,J,q,Z){let Tt=Yt.get(w),Ut=Tt.currentProgram.id+","+q+","+Z,St=Tt.programVariants.get(Ut);return St===void 0?(St=Co(w,O,J),Tt.programVariants.set(Ut,St)):(Tt.currentProgram=St,Tt.uniformsList=null,Tt.outputColorSpace=q,Tt.toneMapping=Z),St}function Cf(w){if(w.uniformsList===null){let O=w.currentProgram.getUniforms();w.uniformsList=fo.seqWithValue(O.seq,w.uniforms)}return w.uniformsList}function If(w,O){let J=Yt.get(w);J.outputColorSpace=O.outputColorSpace,J.batching=O.batching,J.batchingColor=O.batchingColor,J.instancing=O.instancing,J.instancingColor=O.instancingColor,J.instancingMorph=O.instancingMorph,J.skinning=O.skinning,J.morphTargets=O.morphTargets,J.morphNormals=O.morphNormals,J.morphColors=O.morphColors,J.morphTargetsCount=O.morphTargetsCount,J.numClippingPlanes=O.numClippingPlanes,J.numIntersection=O.numClipIntersection,J.vertexAlphas=O.vertexAlphas,J.vertexTangents=O.vertexTangents,J.toneMapping=O.toneMapping}function mg(w,O,J,q,Z){O.isScene!==!0&&(O=xe),jt.resetTextureUnits();let Tt=O.fog,Ut=q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial?O.environment:null,St=W===null?P.outputColorSpace:W.isXRRenderTarget===!0?W.texture.colorSpace:Se.workingColorSpace,Lt=q.isMeshStandardMaterial||q.isMeshLambertMaterial&&!q.envMap||q.isMeshPhongMaterial&&!q.envMap,Ht=C.get(q.envMap||Ut,Lt),se=q.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,ve=!!J.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),Ot=!!J.morphAttributes.position,be=!!J.morphAttributes.normal,ln=!!J.morphAttributes.color,qe=qi;q.toneMapped&&(W===null||W.isXRRenderTarget===!0)&&(qe=P.toneMapping);let We=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,Cn=We!==void 0?We.length:0,zt=Yt.get(q),Hn=T.state.lights;if(gt===!0&&(Nt===!0||w!==V)){let Qe=w===V&&q.id===F;et.setState(q,w,Qe)}let De=!1,Ks=!1;q.version===zt.__version?zt.needsLights&&zt.lightsStateVersion!==Hn.state.version||Z.isBatchedMesh&&zt.batching===!1||!Z.isBatchedMesh&&zt.batching===!0||Z.isBatchedMesh&&zt.batchingColor===!0&&Z._colorsTexture===null||Z.isBatchedMesh&&zt.batchingColor===!1&&Z._colorsTexture!==null||Z.isInstancedMesh&&zt.instancing===!1||!Z.isInstancedMesh&&zt.instancing===!0||Z.isSkinnedMesh&&zt.skinning===!1||!Z.isSkinnedMesh&&zt.skinning===!0||Z.isInstancedMesh&&zt.instancingColor===!0&&Z.instanceColor===null||Z.isInstancedMesh&&zt.instancingColor===!1&&Z.instanceColor!==null||Z.isInstancedMesh&&zt.instancingMorph===!0&&Z.morphTexture===null||Z.isInstancedMesh&&zt.instancingMorph===!1&&Z.morphTexture!==null||zt.envMap!==Ht||q.fog===!0&&zt.fog!==Tt||zt.numClippingPlanes!==void 0&&(zt.numClippingPlanes!==et.numPlanes||zt.numIntersection!==et.numIntersection)||zt.vertexAlphas!==se||zt.vertexTangents!==ve||zt.morphTargets!==Ot||zt.morphNormals!==be||zt.morphColors!==ln||zt.morphTargetsCount!==Cn||zt.numLightProbeGrids!==Rf(T.state.lightProbeGridArray)?De=!0:(zt.outputColorSpace!==St||zt.toneMapping!==qe)&&(Ks=!0):(De=!0,zt.__version=q.version);let In=zt.currentProgram;(De===!0||Ks===!0)&&(In=Ks===!0?pg(q,O,Z,St,qe):Co(q,O,Z),N&&q.isNodeMaterial&&N.onUpdateProgram(q,In,zt));let nl=!1,ws=!1,js=!1,Te=In.getUniforms(),Sn=zt.uniforms;if(Et.useProgram(In.program)&&(nl=!0,ws=!0,js=!0),q.id!==F&&(F=q.id,ws=!0),nl||V!==w){Et.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),Te.setValue(k,"projectionMatrix",w.projectionMatrix),Te.setValue(k,"viewMatrix",w.matrixWorldInverse);let _n=Te.map.cameraPosition;_n!==void 0&&_n.setValue(k,re.setFromMatrixPosition(w.matrixWorld)),Ve.logarithmicDepthBuffer&&Te.setValue(k,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&Te.setValue(k,"isOrthographic",w.isOrthographicCamera===!0),V!==w&&(V=w,ws=!0,js=!0)}if(zt.needsLights&&(Hn.state.sunShadowMap.length>0&&Te.setValue(k,"sunShadowMap",Hn.state.sunShadowMap,jt),Hn.state.directionalShadowMap.length>0&&Te.setValue(k,"directionalShadowMap",Hn.state.directionalShadowMap,jt),Hn.state.spotShadowMap.length>0&&Te.setValue(k,"spotShadowMap",Hn.state.spotShadowMap,jt),Hn.state.pointShadowMap.length>0&&Te.setValue(k,"pointShadowMap",Hn.state.pointShadowMap,jt)),Z.isSkinnedMesh){Te.setOptional(k,Z,"bindMatrix"),Te.setOptional(k,Z,"bindMatrixInverse");let Qe=Z.skeleton;Qe&&(Qe.boneTexture===null&&Qe.computeBoneTexture(),Te.setValue(k,"boneTexture",Qe.boneTexture,jt))}Z.isBatchedMesh&&(Te.setOptional(k,Z,"batchingTexture"),Te.setValue(k,"batchingTexture",Z._matricesTexture,jt),Te.setOptional(k,Z,"batchingIdTexture"),Te.setValue(k,"batchingIdTexture",Z._indirectTexture,jt),Te.setOptional(k,Z,"batchingColorTexture"),Z._colorsTexture!==null&&Te.setValue(k,"batchingColorTexture",Z._colorsTexture,jt));let Si=J.morphAttributes;if((Si.position!==void 0||Si.normal!==void 0||Si.color!==void 0)&&it.update(Z,J,In),(ws||zt.receiveShadow!==Z.receiveShadow)&&(zt.receiveShadow=Z.receiveShadow,Te.setValue(k,"receiveShadow",Z.receiveShadow)),(q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial)&&q.envMap===null&&O.environment!==null&&(Sn.envMapIntensity.value=O.environmentIntensity),Sn.dfgLUT!==void 0&&(Sn.dfgLUT.value=_1()),ws){if(Te.setValue(k,"toneMappingExposure",P.toneMappingExposure),zt.needsLights&&gg(Sn,js),Tt&&q.fog===!0&&xt.refreshFogUniforms(Sn,Tt),xt.refreshMaterialUniforms(Sn,q,ut,Pt,T.state.transmissionRenderTarget[w.id]),zt.needsLights&&zt.numLightProbeGrids>0){let Qe=M,_n=0;for(let Qi of T.state.lightProbeGridArray)Qi.texture!==null&&(Qe.textures[_n]=Qi.texture,Qe.min[_n]=Qi.boundingBox.min,Qe.max[_n]=Qi.boundingBox.max,Qe.resolution[_n]=Qi.resolution,_n++);for(let Qi in Qe)Qe[Qi].length=_n;Sn.probesSH.value=Qe.textures,Sn.probesMin.value=Qe.min,Sn.probesMax.value=Qe.max,Sn.probesResolution.value=Qe.resolution}fo.upload(k,Cf(zt),Sn,jt)}if(q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&(fo.upload(k,Cf(zt),Sn,jt),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&Te.setValue(k,"center",Z.center),Te.setValue(k,"modelViewMatrix",Z.modelViewMatrix),Te.setValue(k,"normalMatrix",Z.normalMatrix),Te.setValue(k,"modelMatrix",Z.matrixWorld),q.uniformsGroups!==void 0){let Qe=q.uniformsGroups;for(let _n=0,Qi=Qe.length;_n<Qi;_n++){let Lf=Qe[_n];Vt.update(Lf,In),Vt.bind(Lf,In)}}return In}function gg(w,O){w.ambientLightColor.needsUpdate=O,w.lightProbe.needsUpdate=O,w.sunLights.needsUpdate=O,w.sunLightShadows.needsUpdate=O,w.directionalLights.needsUpdate=O,w.directionalLightShadows.needsUpdate=O,w.pointLights.needsUpdate=O,w.pointLightShadows.needsUpdate=O,w.spotLights.needsUpdate=O,w.spotLightShadows.needsUpdate=O,w.rectAreaLights.needsUpdate=O,w.hemisphereLights.needsUpdate=O}function xg(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return H},this.getActiveMipmapLevel=function(){return U},this.getRenderTarget=function(){return W},this.setRenderTargetTextures=function(w,O,J){let q=Yt.get(w);q.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,q.__autoAllocateDepthBuffer===!1&&(q.__useRenderToTexture=!1),Yt.get(w.texture).__webglTexture=O,Yt.get(w.depthTexture).__webglTexture=q.__autoAllocateDepthBuffer?void 0:J,q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,O){let J=Yt.get(w);J.__webglFramebuffer=O,J.__useDefaultFramebuffer=O===void 0},this.setRenderTarget=function(w,O=0,J=0){W=w,H=O,U=J;let q=null,Z=!1,Tt=!1;if(w){let St=Yt.get(w);if(St.__useDefaultFramebuffer!==void 0){Et.bindFramebuffer(k.FRAMEBUFFER,St.__webglFramebuffer),X.copy(w.viewport),K.copy(w.scissor),Y=w.scissorTest,Et.viewport(X),Et.scissor(K),Et.setScissorTest(Y),F=-1;return}else if(St.__webglFramebuffer===void 0)jt.setupRenderTarget(w);else if(St.__hasExternalTextures)jt.rebindTextures(w,Yt.get(w.texture).__webglTexture,Yt.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let se=w.depthTexture;if(St.__boundDepthTexture!==se){if(se!==null&&Yt.has(se)&&(w.width!==se.image.width||w.height!==se.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");jt.setupDepthRenderbuffer(w)}}let Lt=w.texture;(Lt.isData3DTexture||Lt.isDataArrayTexture||Lt.isCompressedArrayTexture)&&(Tt=!0);let Ht=Yt.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(Ht[O])?q=Ht[O][J]:q=Ht[O],Z=!0):w.samples>0&&jt.useMultisampledRTT(w)===!1?q=Yt.get(w).__webglMultisampledFramebuffer:Array.isArray(Ht)?q=Ht[J]:q=Ht,X.copy(w.viewport),K.copy(w.scissor),Y=w.scissorTest}else X.copy(Wt).multiplyScalar(ut).floor(),K.copy(ie).multiplyScalar(ut).floor(),Y=ae;if(J!==0&&(q=G),Et.bindFramebuffer(k.FRAMEBUFFER,q)&&Et.drawBuffers(w,q),Et.viewport(X),Et.scissor(K),Et.setScissorTest(Y),Z){let St=Yt.get(w.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+O,St.__webglTexture,J)}else if(Tt){let St=O;for(let Lt=0;Lt<w.textures.length;Lt++){let Ht=Yt.get(w.textures[Lt]);k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0+Lt,Ht.__webglTexture,J,St)}}else if(w!==null&&J!==0){let St=Yt.get(w.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,St.__webglTexture,J)}F=-1};function Pf(w){let O=Yt.get(w);return(O.__readFormat!==w.format||O.__readType!==w.type)&&(O.__readFormat=w.format,O.__readType=w.type,O.__formatReadable=Ve.textureFormatReadable(w.format),O.__typeReadable=Ve.textureTypeReadable(w.type)),O}this.readRenderTargetPixels=function(w,O,J,q,Z,Tt,Ut,St=0){if(!(w&&w.isWebGLRenderTarget)){Kt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Lt=Yt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Ut!==void 0&&(Lt=Lt[Ut],Array.isArray(Lt)&&(Lt=Lt[0])),Lt){Et.bindFramebuffer(k.FRAMEBUFFER,Lt);try{let Ht=w.textures[St],se=Ht.format,ve=Ht.type;w.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+St);let Ot=Pf(Ht);if(Ot.__formatReadable===!1){Kt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ot.__typeReadable===!1){Kt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=w.width-q&&J>=0&&J<=w.height-Z&&k.readPixels(O,J,q,Z,dt.convert(se),dt.convert(ve),Tt)}finally{let Ht=W!==null?Yt.get(W).__webglFramebuffer:null;Et.bindFramebuffer(k.FRAMEBUFFER,Ht)}}},this.readRenderTargetPixelsAsync=async function(w,O,J,q,Z,Tt,Ut,St=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Lt=Yt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Ut!==void 0&&(Lt=Lt[Ut],Array.isArray(Lt)&&(Lt=Lt[0])),Lt)if(O>=0&&O<=w.width-q&&J>=0&&J<=w.height-Z){Et.bindFramebuffer(k.FRAMEBUFFER,Lt);let Ht=w.textures[St],se=Ht.format,ve=Ht.type;w.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+St);let Ot=Pf(Ht);if(Ot.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ot.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let be=k.createBuffer();k.bindBuffer(k.PIXEL_PACK_BUFFER,be),k.bufferData(k.PIXEL_PACK_BUFFER,Tt.byteLength,k.STREAM_READ),k.readPixels(O,J,q,Z,dt.convert(se),dt.convert(ve),0),k.bindBuffer(k.PIXEL_PACK_BUFFER,null);let ln=W!==null?Yt.get(W).__webglFramebuffer:null;Et.bindFramebuffer(k.FRAMEBUFFER,ln);let qe=k.fenceSync(k.SYNC_GPU_COMMANDS_COMPLETE,0);return k.flush(),await Yp(k,qe,4),k.bindBuffer(k.PIXEL_PACK_BUFFER,be),k.getBufferSubData(k.PIXEL_PACK_BUFFER,0,Tt),k.bindBuffer(k.PIXEL_PACK_BUFFER,null),k.deleteBuffer(be),k.deleteSync(qe),Tt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,O=null,J=0){let q=Math.pow(2,-J),Z=Math.floor(w.image.width*q),Tt=Math.floor(w.image.height*q),Ut=O!==null?O.x:0,St=O!==null?O.y:0;jt.setTexture2D(w,0),k.copyTexSubImage2D(k.TEXTURE_2D,J,0,0,Ut,St,Z,Tt),Et.unbindTexture()},this.copyTextureToTexture=function(w,O,J=null,q=null,Z=0,Tt=0){let Ut,St,Lt,Ht,se,ve,Ot,be,ln,qe=w.isCompressedTexture?w.mipmaps[Tt]:w.image;if(J!==null)Ut=J.max.x-J.min.x,St=J.max.y-J.min.y,Lt=J.isBox3?J.max.z-J.min.z:1,Ht=J.min.x,se=J.min.y,ve=J.isBox3?J.min.z:0;else{let Te=Math.pow(2,-Z);Ut=Math.floor(qe.width*Te),St=Math.floor(qe.height*Te),w.isDataArrayTexture?Lt=qe.depth:w.isData3DTexture?Lt=Math.floor(qe.depth*Te):Lt=1,Ht=0,se=0,ve=0}q!==null?(Ot=q.x,be=q.y,ln=q.z):(Ot=0,be=0,ln=0);let We=dt.convert(O.format),Cn=dt.convert(O.type),zt;O.isData3DTexture?(jt.setTexture3D(O,0),zt=k.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(jt.setTexture2DArray(O,0),zt=k.TEXTURE_2D_ARRAY):(jt.setTexture2D(O,0),zt=k.TEXTURE_2D),Et.activeTexture(k.TEXTURE0),Et.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,O.flipY),Et.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),Et.pixelStorei(k.UNPACK_ALIGNMENT,O.unpackAlignment);let Hn=Et.getParameter(k.UNPACK_ROW_LENGTH),De=Et.getParameter(k.UNPACK_IMAGE_HEIGHT),Ks=Et.getParameter(k.UNPACK_SKIP_PIXELS),In=Et.getParameter(k.UNPACK_SKIP_ROWS),nl=Et.getParameter(k.UNPACK_SKIP_IMAGES);Et.pixelStorei(k.UNPACK_ROW_LENGTH,qe.width),Et.pixelStorei(k.UNPACK_IMAGE_HEIGHT,qe.height),Et.pixelStorei(k.UNPACK_SKIP_PIXELS,Ht),Et.pixelStorei(k.UNPACK_SKIP_ROWS,se),Et.pixelStorei(k.UNPACK_SKIP_IMAGES,ve);let ws=w.isDataArrayTexture||w.isData3DTexture,js=O.isDataArrayTexture||O.isData3DTexture;if(w.isDepthTexture){let Te=Yt.get(w),Sn=Yt.get(O),Si=Yt.get(Te.__renderTarget),Qe=Yt.get(Sn.__renderTarget);Et.bindFramebuffer(k.READ_FRAMEBUFFER,Si.__webglFramebuffer),Et.bindFramebuffer(k.DRAW_FRAMEBUFFER,Qe.__webglFramebuffer);for(let _n=0;_n<Lt;_n++)ws&&(k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Yt.get(w).__webglTexture,Z,ve+_n),k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Yt.get(O).__webglTexture,Tt,ln+_n)),k.blitFramebuffer(Ht,se,Ht+Ut,se+St,Ot,be,Ot+Ut,be+St,k.DEPTH_BUFFER_BIT,k.NEAREST);Et.bindFramebuffer(k.READ_FRAMEBUFFER,null),Et.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else if(Z!==0||w.isRenderTargetTexture||Yt.has(w)){let Te=Yt.get(w),Sn=Yt.get(O);Et.bindFramebuffer(k.READ_FRAMEBUFFER,D),Et.bindFramebuffer(k.DRAW_FRAMEBUFFER,L);for(let Si=0;Si<Lt;Si++)ws?k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Te.__webglTexture,Z,ve+Si):k.framebufferTexture2D(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,Te.__webglTexture,Z),js?k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Sn.__webglTexture,Tt,ln+Si):k.framebufferTexture2D(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,Sn.__webglTexture,Tt),Z!==0?k.blitFramebuffer(Ht,se,Ht+Ut,se+St,Ot,be,Ot+Ut,be+St,k.COLOR_BUFFER_BIT,k.NEAREST):js?k.copyTexSubImage3D(zt,Tt,Ot,be,ln+Si,Ht,se,Ut,St):k.copyTexSubImage2D(zt,Tt,Ot,be,Ht,se,Ut,St);Et.bindFramebuffer(k.READ_FRAMEBUFFER,null),Et.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else js?w.isDataTexture||w.isData3DTexture?k.texSubImage3D(zt,Tt,Ot,be,ln,Ut,St,Lt,We,Cn,qe.data):O.isCompressedArrayTexture?k.compressedTexSubImage3D(zt,Tt,Ot,be,ln,Ut,St,Lt,We,qe.data):k.texSubImage3D(zt,Tt,Ot,be,ln,Ut,St,Lt,We,Cn,qe):w.isDataTexture?k.texSubImage2D(k.TEXTURE_2D,Tt,Ot,be,Ut,St,We,Cn,qe.data):w.isCompressedTexture?k.compressedTexSubImage2D(k.TEXTURE_2D,Tt,Ot,be,qe.width,qe.height,We,qe.data):k.texSubImage2D(k.TEXTURE_2D,Tt,Ot,be,Ut,St,We,Cn,qe);Et.pixelStorei(k.UNPACK_ROW_LENGTH,Hn),Et.pixelStorei(k.UNPACK_IMAGE_HEIGHT,De),Et.pixelStorei(k.UNPACK_SKIP_PIXELS,Ks),Et.pixelStorei(k.UNPACK_SKIP_ROWS,In),Et.pixelStorei(k.UNPACK_SKIP_IMAGES,nl),Tt===0&&O.generateMipmaps===!0&&O.mipmapsAutoUpdate===!0&&k.generateMipmap(zt),Et.unbindTexture()},this.initRenderTarget=function(w){Yt.get(w).__webglFramebuffer===void 0&&jt.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?jt.setTextureCube(w,0):w.isData3DTexture?jt.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?jt.setTexture2DArray(w,0):jt.setTexture2D(w,0),Et.unbindTexture()},this.resetState=function(){H=0,U=0,W=null,Et.reset(),yt.reset()},typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return di}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Se._getDrawingBufferColorSpace(t),e.unpackColorSpace=Se._getUnpackColorSpace()}};function mo(i){let t=i>>>0;return function(){t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}var Kn=(i,t,e)=>i<t?t:i>e?e:i,Ne=(i,t,e)=>i+(t-i)*e,rn=(i,t,e)=>{let n=Kn((e-i)/(t-i),0,1);return n*n*(3-2*n)};function eh(i,t){let e=i*374761393+t*668265263|0;return e=Math.imul(e^e>>>13,1274126177),((e^e>>>16)>>>0)/4294967295}function M1(i,t){let e=Math.floor(i),n=Math.floor(t),s=i-e,r=t-n,o=s*s*(3-2*s),a=r*r*(3-2*r),l=eh(e,n),c=eh(e+1,n),h=eh(e,n+1),u=eh(e+1,n+1);return Ne(Ne(l,c,o),Ne(h,u,o),a)*2-1}function fs(i,t,e=4){let n=0,s=1,r=1,o=0;for(let a=0;a<e;a++)n+=M1(i*r,t*r)*s,o+=s,s*=.5,r*=2.03;return n/o}var nh=new mt;function Cd(i,t,e=0,n=Math.random){let s=i.index?i.toNonIndexed():i,r=s.attributes.position.count,o=new Float32Array(r*3);nh.set(t);for(let a=0;a<r;a+=3){let l=e?1+(n()-.5)*e:1;for(let c=0;c<3&&a+c<r;c++)o[(a+c)*3]=nh.r*l,o[(a+c)*3+1]=nh.g*l,o[(a+c)*3+2]=nh.b*l}return s.setAttribute("color",new Ze(o,3)),s.attributes.uv&&s.deleteAttribute("uv"),s.attributes.normal||s.computeVertexNormals(),s}function ps(i){let t=0;for(let a of i)t+=a.attributes.position.count;let e=new Float32Array(t*3),n=new Float32Array(t*3),s=new Float32Array(t*3),r=0;for(let a of i){let l=a.attributes.position.count;e.set(a.attributes.position.array.subarray(0,l*3),r*3),a.attributes.normal||a.computeVertexNormals(),n.set(a.attributes.normal.array.subarray(0,l*3),r*3),a.attributes.color?s.set(a.attributes.color.array.subarray(0,l*3),r*3):s.fill(1,r*3,(r+l)*3),r+=l}let o=new ze;return o.setAttribute("position",new Ze(e,3)),o.setAttribute("normal",new Ze(n,3)),o.setAttribute("color",new Ze(s,3)),o.computeBoundingSphere(),o}var F0=new ee,B0=new wn,O0=new $n,v1=new I,b1=new I;function ft(i,t,e=[0,0,0],n=[0,0,0],s=[1,1,1],r=0){let o=Cd(i,t,r);return O0.set(n[0],n[1],n[2]),B0.setFromEuler(O0),F0.compose(v1.set(e[0],e[1],e[2]),B0,b1.set(s[0],s[1],s[2])),o.applyMatrix4(F0),o}var Rn={};function z0(){return Rn.v=new je({vertexColors:!0,flatShading:!0}),Rn.vBasic=new he({vertexColors:!0}),Rn.tree=new je({vertexColors:!0,flatShading:!0,side:hn}),Rn.glow=new he({color:16765803}),Rn.gold=new je({color:16761370,emissive:9067008,flatShading:!0}),Rn}var mr=0,Hs=1,Li=2,Da=3,Id=4;var go=-.35,H0=[6.4,6.4,8.2,6,7],k0=7.5,S1=7,gr=[[-58,252,mr],[-98,246,mr],[-136,250,Hs],[-174,263,Hs],[-204,289,Hs],[-220,325,Hs],[-222,364,Hs],[-238,401,Li],[-268,426,Li],[-304,442,Li],[-330,472,Li],[-333,512,mr],[-316,548,Da],[-279,566,Id],[-236,566,mr],[-196,552,Hs],[-163,530,Hs],[-141,500,Hs],[-126,465,Li],[-110,430,Li],[-93,398,Li],[-78,362,mr],[-66,325,mr],[-57,290,mr]],yr=null;function Pd(){if(yr)return yr;let i=gr.map(g=>new I(g[0],0,g[1])),t=new Ns(i,!0,"centripetal",.5);t.arcLengthDivisions=5e3;let e=t.getLength(),n=Math.ceil(e),s=e/n,r=new Float32Array(n),o=new Float32Array(n),a=new Float32Array(n),l=new Uint8Array(n),c=new I;for(let g=0;g<n;g++)t.getPointAt(g/n,c),r[g]=c.x,o[g]=c.z;let h=gr.map(g=>{let _=0,v=1e9;for(let M=0;M<n;M++){let S=(r[M]-g[0])**2+(o[M]-g[1])**2;S<v&&(v=S,_=M)}return _});for(let g=0;g<gr.length;g++){let _=h[g],v=g+1<gr.length?h[g+1]:n;for(let M=_;M<v;M++)l[M]=gr[g][2]}for(let g=0;g<h[0];g++)l[g]=gr[gr.length-1][2];let u=new Float32Array(n);for(let g=0;g<n;g++)u[g]=Dd(r[g],o[g]);let d=(g,_)=>{let v=new Float32Array(n);for(let M=0;M<n;M++){let S=0;for(let T=-_;T<=_;T++)S+=g[(M+T+n)%n];v[M]=S/(2*_+1)}return v},p=d(d(u,18),18),f=new Float32Array(n).fill(1e9);for(let g=0;g<n;g++)l[g]===Li&&(f[g]=0);for(let g=0;g<2;g++)for(let _=0;_<2*n;_++){let v=_%n,M=(_+1)%n;f[M]=Math.min(f[M],f[v]+s)}for(let g=0;g<2;g++)for(let _=2*n;_>0;_--){let v=_%n,M=(_-1+n)%n;f[M]=Math.min(f[M],f[v]+s)}for(let g=0;g<n;g++){if(l[g]===Li){a[g]=go;continue}let _=Math.max(p[g],go+.8);a[g]=Ne(go-.25,_,rn(0,18,f[g]))}let x=d(a,3);for(let g=0;g<n;g++)l[g]!==Li&&(a[g]=x[g]);let m=new Float32Array(n).fill(NaN);for(let g=0;g<n;g++){if(l[g]!==Da||l[(g-1+n)%n]===Da)continue;let _=g,v=g;for(;l[v%n]===Da;)v++;let M=v;for(;l[M%n]===Id;)M++;let S=a[(_-1+n)%n],T=S+k0,y=a[M%n];for(let b=_;b<v;b++)a[b%n]=S+k0*(b-_+1)/(v-_);for(let b=v;b<M;b++){let R=(b-v)/Math.max(1,M-v);a[b%n]=Ne(T,y,R*R*(3-2*R)),m[b%n]=Math.min(T,y)-S1}}return yr=G0({L:e,N:n,ds:s,x:r,z:o,y:a,type:l,bank:new Float32Array(n),floor:m}),yr}function G0(i){let{N:t,ds:e,x:n,z:s,type:r}=i,o=new Float32Array(t),a=new Float32Array(t),l=new Float32Array(t);for(let S=0;S<t;S++){let T=(S-1+t)%t,y=(S+1)%t,b=n[y]-n[T],R=s[y]-s[T],P=Math.hypot(b,R)||1;o[S]=b/P,a[S]=R/P}let c=new Float32Array(t);for(let S=0;S<t;S++){let T=(S-3+t)%t,y=(S+3)%t,b=o[T]*a[y]-a[T]*o[y],R=o[T]*o[y]+a[T]*a[y];c[S]=Math.atan2(b,R)/(6*e)}for(let S=0;S<t;S++){let T=0;for(let y=-5;y<=5;y++)T+=c[(S+y+t)%t];l[S]=T/11}let h=1e9,u=-1e9,d=1e9,p=-1e9;for(let S=0;S<t;S++)h=Math.min(h,n[S]),u=Math.max(u,n[S]),d=Math.min(d,s[S]),p=Math.max(p,s[S]);let f=34,x=2,m=i.y;h-=f,d-=f,u+=f,p+=f;let g=Math.ceil((u-h)/x)+1,_=Math.ceil((p-d)/x)+1,v=new Int32Array(g*_);for(let S=0;S<_;S++)for(let T=0;T<g;T++){let y=h+T*x,b=d+S*x,R=0,P=1e18;for(let A=0;A<t;A+=2){let N=(n[A]-y)**2+(s[A]-b)**2;N<P&&(P=N,R=A)}v[S*g+T]=R}let M=[];for(let S=0;S<t;S++)r[S]!==r[(S-1+t)%t]&&M.push({d:S*e,from:r[(S-1+t)%t],to:r[S]});return Object.assign(i,{tx:o,tz:a,k:l,boundaries:M,grid:{x0:h,z0:d,gw:g,gh:_,G:x,idx:v}})}function Ld(i,t,e){let n=e||Pd(),s=n.grid,r=Math.round((i-s.x0)/s.G),o=Math.round((t-s.z0)/s.G);if(r<0||o<0||r>=s.gw||o>=s.gh)return null;let a=s.idx[o*s.gw+r],l=a,c=1e18;for(let h=-4;h<=4;h++){let u=(a+h+n.N)%n.N,d=(n.x[u]-i)**2+(n.z[u]-t)**2;d<c&&(c=d,l=u)}return{i:l,dist:Math.sqrt(c)}}function V0(i,t,e){let n=Ld(i,t);if(!n||n.dist>30)return e;let s=yr||Pd(),r=s.type[n.i],o=s.y[n.i],a=H0[r];if(r===Id){let l=s.floor[n.i];return n.dist<a+3?l:Ne(l,Math.max(e,o),rn(a+3,a+14,n.dist))}return r===Li?n.dist<a+1.6?Ne(go-2.4,go+.45,rn(a-4,a+1.6,n.dist)):Ne(Math.max(e,go+.45),e,rn(a+1.6,a+14,n.dist)):Ne(e,o-(r===Da?.5:.12),1-rn(a+.5,a+13,n.dist))}function ih(i,t){yr||Pd();let e=Ld(i,t);return!!e&&e.dist<H0[yr.type[e.i]]+5}var xr=5.6,ke=null;function W0(i){if(ke)return ke;let t=Math.ceil(i.L),e=i.L/t,n=new Float32Array(t),s=new Float32Array(t),r=new Float32Array(t),o=new Uint8Array(t),a=new Float32Array(t),l=new Float32Array(t),c=new Float32Array(t);for(let x=0;x<t;x++){let m=i.idx(x*e);n[x]=i.pos[m*3],s[x]=i.pos[m*3+2],c[x]=i.pos[m*3+1],l[x]=i.cfg.baseHeight(n[x],s[x])}let h=x=>(x+t)%t,u=new Float32Array(t).fill(-1e9);for(let x=0;x<t;x+=2)for(let m=0;m<t;m+=2)if(!(Math.min(Math.abs(x-m),t-Math.abs(x-m))<80||Math.abs(n[x]-n[m])>16||Math.abs(s[x]-s[m])>16)&&Math.hypot(n[x]-n[m],s[x]-s[m])<16&&c[x]>c[m]+4)for(let _=-2;_<=2;_++)u[h(x+_)]=Math.max(u[h(x+_)],Math.max(l[m],1.2)+7.2);let d=new Float32Array(t);for(let x=0;x<t;x++)d[x]=Math.max(l[x]<-1?1.4:l[x],u[x]);let p=(x,m)=>{let g=new Float32Array(t);for(let _=0;_<t;_++){let v=0;for(let M=-m;M<=m;M++)v+=x[h(_+M)];g[_]=v/(2*m+1)}return g};d=p(p(d,18),18);let f=.085*e;for(let x=0;x<6;x++){for(let m=1;m<2*t;m++){let g=h(m-1),_=h(m);d[_]=Kn(d[_],d[g]-f,d[g]+f)}for(let m=2*t;m>0;m--){let g=h(m),_=h(m-1);d[_]=Kn(d[_],d[g]-f,d[g]+f)}}for(let x=0;x<t;x++)d[x]=Math.max(d[x],u[x],l[x]<-1?1.4:-1e9);for(let x=0;x<3;x++){for(let m=1;m<2*t;m++){let g=h(m-1),_=h(m);d[_]=Math.max(d[_],d[g]-f)}for(let m=2*t;m>0;m--){let g=h(m),_=h(m-1);d[_]=Math.max(d[_],d[g]-f)}}d=p(d,3);for(let x=0;x<t;x++)r[x]=d[x];ke=G0({L:i.L,N:t,ds:e,x:n,z:s,y:r,type:o,bank:a,ground:l});for(let x=0;x<t;x++)a[x]=-Kn(Math.atan2(225*ke.k[x],9.81),-.32,.32);ke.bridge=new Uint8Array(t);for(let x=0;x<t;x++)ke.bridge[x]=r[x]-l[x]>2.5?1:0;ke.hash=new Map;for(let x=0;x<t;x++){let m=Math.floor(n[x]/8)*4096+Math.floor(s[x]/8),g=ke.hash.get(m);g||ke.hash.set(m,g=[]),g.push(x)}return ke}function X0(i,t,e){if(!ke)return e;let n=Ld(i,t,ke);if(!n||n.dist>30)return e;let s=n.i,r=Kn((i-ke.x[s])*-ke.tz[s]+(t-ke.z[s])*ke.tx[s],-xr-1,xr+1),o=ke.y[s]+r*Math.sin(ke.bank[s])-.45,a=ke.bridge[s]&&e<o-2.5?e:Ne(e,o,1-rn(xr+1.5,xr+13,n.dist)),l=Math.floor(i/8),c=Math.floor(t/8);for(let h=-1;h<=1;h++)for(let u=-1;u<=1;u++){let d=ke.hash.get((l+h)*4096+c+u);if(d)for(let p of d){let f=i-ke.x[p],x=t-ke.z[p];if(f*f+x*x>(xr+2)**2)continue;let m=Kn(f*-ke.tz[p]+x*ke.tx[p],-xr-1,xr+1),g=ke.y[p]+m*Math.sin(ke.bank[p])-.45;ke.bridge[p]&&a<g-2.5||Math.abs(f*ke.tx[p]+x*ke.tz[p])<1.2&&(a=Math.min(a,g))}}return a}function E1(){let i=[[-30,160,1.6],[0,160,1.6],[30,160,1.6],[58,172,1.8],[80,198,2.4],[92,232,3.2],[96,272,3.4],[88,312,3],[96,352,3.2],[114,388,4.2],[128,420,7],[138,452,7.5],[150,484,7],[172,520,5],[196,560,3.2],[228,596,2],[270,620,1.6],[318,634,1.6],[332,678,2.6],[362,716,3],[410,732,3],[456,714,2.8],[474,672,2.4],[480,626,2.2],[498,576,2.4],[512,532,2.8],[508,490,3],[520,446,3.2],[516,402,4],[498,360,6],[470,324,9],[436,302,14],[400,294,19],[366,300,23],[340,312,24],[316,316,15],[296,306,5],[278,292,1.4],[258,282,1],[240,272,.9],[222,262,1],[204,252,1.2],[180,236,1.6],[152,214,2],[124,188,2],[104,160,1.9],[82,124,1.8],[78,98,2.2],[95,70,4],[130,52,9],[168,62,14],[205,45,15],[214,10,15],[198,-22,13],[170,-36,6],[148,-48,2],[120,-36,1.5],[100,-62,1.4],[72,-54,1.4],[48,-82,1.6]],t=10,e=-125,n=21;for(let s=0;s<=12;s++){let r=(-45-s*30)*Math.PI/180;i.push([t+n*Math.cos(r),e+n*Math.sin(r),2+s/12*8.5])}return i.push([-22,-152,11.5],[-58,-122,13],[-90,-96,14],[-120,-60,13],[-140,-30,7],[-150,0,.6],[-146,30,-1.2],[-126,52,-1.2],[-104,72,.8],[-86,92,.8],[-72,112,1],[-80,140,2.5],[-118,152,5],[-160,142,8.5],[-200,122,10],[-242,98,8],[-274,62,5],[-284,22,3],[-266,-14,2],[-230,-22,1.6],[-198,2,1.5],[-188,44,1.5],[-180,88,1.5],[-172,130,1.5],[-156,174,1.8],[-120,194,2],[-82,188,1.8],[-56,170,1.6]),i}var Gs={x:10,z:-125},xo={x:-88,z:92,s:22,h:26},_r={x:240,z:272,s:21,h:27},_e={x:-95,z:-72,r:48,y:-1.7},bn={x:-142,z:-100,s:13,h:24},un={x:268,z:0,r:55},en={x:92,z:128},pe={x:400,z:420,r:100,h:80,crater:13},Nn={x:470,z:530},jn={x:150,z:250},pi=-1.5,Pe={x:-232,z:40,r:30,y:-1.6},Mr=[[118,236],[112,276],[106,314],[113,352],[130,392],[140,430]],vr=[[20,470],[80,455],[140,445],[200,450],[270,440]],Di=i=>652+14*Math.sin(i*.013)+6*Math.sin(i*.041),Nd=(i,t,e,n,s)=>Math.exp(-((i-e)**2+(t-n)**2)/(2*s*s));function Zi(i,t,e){let n=1e9,s=0;for(let r=0;r<e.length-1;r++){let[o,a]=e[r],[l,c]=e[r+1],h=l-o,u=c-a,d=h*h+u*u,p=Kn(((i-o)*h+(t-a)*u)/d,0,1),f=Math.hypot(i-o-h*p,t-a-u*p);f<n&&(n=f,s=r+p)}return n}function Na(i,t){return xo.h*Nd(i,t,xo.x,xo.z,xo.s)+_r.h*Nd(i,t,_r.x,_r.z,_r.s)}function Ud(i,t){let e=Math.hypot(i-pe.x,t-pe.z);if(e>pe.r)return 0;let n=pe.h*Math.pow(1-e/pe.r,1.8);return n+=fs(i*.06,t*.06,2)*2.5*(1-e/pe.r),e<pe.crater&&(n-=14*(1-rn(pe.crater-6,pe.crater,e))),n}function yo(i,t){return V0(i,t,Dd(i,t))}function Dd(i,t){let e=fs(i*.011,t*.011)*3.4+fs(i*.05+40,t*.05-17,3)*.8;e+=Na(i,t),e+=bn.h*Nd(i,t,bn.x,bn.z,bn.s),e+=Ud(i,t);let n=Math.hypot(i-_e.x,t-_e.z);n<_e.r&&(e-=7.5*(1-rn(0,_e.r,n)));let s=Math.hypot(i-Pe.x,t-Pe.z);s<Pe.r+8&&(e=Ne(e,-4.5,1-rn(Pe.r-12,Pe.r+8,s)));let r=Math.hypot(i-un.x,t-un.z);r<un.r+25&&(e=Ne(e,-.8+fs(i*.03,t*.03)*.6,1-rn(un.r-10,un.r+25,r)));let o=Zi(i,t,Mr);o<40&&(e+=3.5*rn(8,30,o)*(1-rn(30,40,o)),e=Ne(e,-2.6,1-rn(3,8,o)));let a=Zi(i,t,vr);a<44&&(e+=4*rn(22,34,a)*(1-rn(34,44,a)),e=Ne(e,-18+fs(i*.08,t*.08,2)*1.5,1-rn(12,24,a)));let l=Di(i);if(t>l-40){let u=rn(l-40,l-6,t);e=Ne(e,.35+fs(i*.04,t*.04,2)*.25,u*.9),e=Ne(e,-6,rn(l-4,l+40,t))}let c=Math.max(0,i-600)+Math.max(0,-325-i),h=Math.max(0,-225-t);return e+=(c+h)*.35,e}var Fd={points:()=>E1(),baseHeight:(i,t)=>yo(i,t),hillPart:(i,t)=>Na(i,t),road:!0},sh=class{constructor(t=Fd){this.cfg=t;let e=t.points().map(f=>new I(f[0],f[2],f[1]));this.curve=new Ns(e,!0,"centripetal",.5),this.curve.arcLengthDivisions=6e3,this.L=this.curve.getLength(),this.N=Math.ceil(this.L/.5),this.ds=this.L/this.N;let n=this.N;this.pos=new Float32Array(n*3),this.tan=new Float32Array(n*3),this.rgt=new Float32Array(n*3),this.up=new Float32Array(n*3),this.bank=new Float32Array(n),this.vcurv=new Float32Array(n),this.tunnel=new Uint8Array(n);let s=new I,r=new I;for(let f=0;f<n;f++){let x=f/n;this.curve.getPointAt(x,s),this.curve.getTangentAt(x,r),this.pos.set([s.x,s.y,s.z],f*3),this.tan.set([r.x,r.y,r.z],f*3)}let o=new Float32Array(n),a=new Float32Array(n);for(let f=0;f<n;f++){let x=(f-3+n)%n*3,m=(f+3)%n*3,g=this.tan[x],_=this.tan[x+2],v=this.tan[m],M=this.tan[m+2],S=Math.hypot(g,_)||1,T=Math.hypot(v,M)||1,y=_/S*(v/T)-g/S*(M/T),b=(g*v+_*M)/(S*T),R=Math.atan2(y,b),P=R/(6*this.ds);a[f]=Math.abs(P),o[f]=-Kn(Math.atan2((this.cfg.bankSpeed||81)*Math.abs(P),9.81),0,this.cfg.maxBank||.42)*Math.sign(R);let A=this.tan[x+1],N=this.tan[m+1];this.vcurv[f]=(N-A)/(6*this.ds)}let l=o;for(let f=0;f<3;f++){let x=new Float32Array(n),m=14;for(let g=0;g<n;g++){let _=0;for(let v=-m;v<=m;v++)_+=l[(g+v+n)%n];x[g]=_/(2*m+1)}l=x}this.bank=l,this.hk=new Float32Array(n);for(let f=0;f<n;f++){let x=0;for(let m=-6;m<=6;m++)x+=a[(f+m+n)%n];this.hk[f]=x/13}let c=new I(0,1,0),h=new I,u=new I;for(let f=0;f<n;f++){r.fromArray(this.tan,f*3),h.crossVectors(r,c).normalize(),u.crossVectors(h,r).normalize();let x=this.bank[f],m=Math.cos(x),g=Math.sin(x),_=h.x*m-u.x*g,v=h.y*m-u.y*g,M=h.z*m-u.z*g,S=u.x*m+h.x*g,T=u.y*m+h.y*g,y=u.z*m+h.z*g;this.rgt.set([_,v,M],f*3),this.up.set([S,T,y],f*3)}this.cell=12,this.grid=new Map;for(let f=0;f<n;f+=2){let x=this.key(Math.floor(this.pos[f*3]/this.cell),Math.floor(this.pos[f*3+2]/this.cell)),m=this.grid.get(x);m||this.grid.set(x,m=[]),m.push(f)}for(let f=0;f<n;f++){let x=this.pos[f*3],m=this.pos[f*3+1],g=this.pos[f*3+2];t.hillPart(x,g)>4&&t.baseHeight(x,g)>m+4.8&&(this.tunnel[f]=1)}let d=this.tunnel.slice();for(let f=0;f<n;f++)if(this.tunnel[f])for(let x=-6;x<=6;x++)d[(f+x+n)%n]=1;this.tunnel=d,this.ranges=[];let p=-1;for(let f=0;f<=n;f++){let x=f<n?this.tunnel[f]:0;x&&p<0&&(p=f),!x&&p>=0&&(this.ranges.push([p,f-1]),p=-1)}}key(t,e){return t*100003+e}idx(t){let e=t/this.ds;return(Math.floor(e)%this.N+this.N)%this.N}frame(t,e){let n=this.N,s=t/this.ds,r=(Math.floor(s)%n+n)%n,o=(r+1)%n,a=s-Math.floor(s),l=(c,h)=>h.set(Ne(c[r*3],c[o*3],a),Ne(c[r*3+1],c[o*3+1],a),Ne(c[r*3+2],c[o*3+2],a));return l(this.pos,e.p),l(this.tan,e.t).normalize(),l(this.rgt,e.r).normalize(),l(this.up,e.u).normalize(),e}nearest(t,e){let n=Math.floor(t/this.cell),s=Math.floor(e/this.cell),r=-1,o=1e9;for(let a=-1;a<=1;a++)for(let l=-1;l<=1;l++){let c=this.grid.get(this.key(n+a,s+l));if(c)for(let h of c){let u=this.pos[h*3]-t,d=this.pos[h*3+2]-e,p=u*u+d*d;p<o&&(o=p,r=h)}}return r<0?null:{i:r,d:Math.sqrt(o),y:this.pos[r*3+1],tunnel:this.tunnel[r]}}groundAt(t,e){if(this.cfg.road)return W0(this),X0(t,e,this.cfg.baseHeight(t,e));let n=this.cfg.baseHeight(t,e),s=this.nearest(t,e);if(s){let r=s.y-.95;s.tunnel?s.d<9&&n>r&&(n=r):n>r&&(n=Ne(n,r,1-rn(3.6,12,s.d)))}return n}surfaceAt(t,e){if(this.cfg.road)return this.groundAt(t,e);let n=this.nearest(t,e);return n&&n.tunnel&&n.d<10.5?this.cfg.baseHeight(t,e):this.groundAt(t,e)}sOf(t,e){let n=this.nearest(t,e);return n?n.i*this.ds:0}};var ms=!1,gs=new mt,xs=new mt,Bd=new mt,pt=(i=0,t=0,e=0)=>new I(i,t,e);function q0(i,t,e){let n=Math.sin(i*12.9898+t*78.233+e*37.719)*43758.5453;return n-Math.floor(n)}var Wn=class{constructor(){this.pos=[],this.col=[]}tri(t,e,n,s,r,o){this.pos.push(t.x,t.y,t.z,e.x,e.y,e.z,n.x,n.y,n.z),this.col.push(s.r,s.g,s.b,r.r,r.g,r.b,o.r,o.g,o.b)}geo(t,e){let n=t.attributes.position;for(let s=0;s<n.count;s+=3){let r=pt().fromBufferAttribute(n,s),o=pt().fromBufferAttribute(n,s+1),a=pt().fromBufferAttribute(n,s+2);this.tri(r,o,a,e(r).clone(),e(o).clone(),e(a).clone())}}build(){let t=new ze;return t.setAttribute("position",new le(this.pos,3)),t.setAttribute("color",new le(this.col,3)),t.computeVertexNormals(),t.computeBoundingSphere(),t}};function mi(i,t,e,n,s,r,o,a=.28){let l=new Ie(e,ms||e<1.2?0:1);l.index&&(l=l.toNonIndexed());let c=l.attributes.position,h=o()*100;for(let p=0;p<c.count;p++){let f=c.getX(p),x=c.getY(p),m=c.getZ(p),g=1+(q0(f+h,x,m)-.5)*a*2;c.setXYZ(p,t.x+f*g*n[0],t.y+x*g*n[1],t.z+m*g*n[2])}let u=t.y-e*n[1],d=t.y+e*n[1];gs.set(s),xs.set(r),i.geo(l,p=>{let f=Kn((p.y-u)/(d-u),0,1);return Bd.copy(xs).lerp(gs,Math.pow(f,.8)).multiplyScalar(.92+q0(p.x,p.z,p.y)*.16)})}function Un(i,t,e,n,s,r,o){ms&&(s=Math.max(3,Math.ceil(s/2)),t.length>3&&(t=[t[0],t[Math.floor(t.length/2)],t[t.length-1]])),gs.set(r),xs.set(o);let a=[];for(let l=0;l<t.length;l++){let c=l/(t.length-1),h=(l<t.length-1?t[l+1].clone().sub(t[l]):t[l].clone().sub(t[l-1])).normalize(),u=Math.abs(h.y)>.95?pt(1,0,0):pt(0,1,0),d=pt().crossVectors(h,u).normalize(),p=pt().crossVectors(h,d).normalize(),f=Ne(e,n,c),x=[];for(let m=0;m<s;m++){let g=m/s*Math.PI*2;x.push(t[l].clone().addScaledVector(d,Math.cos(g)*f).addScaledVector(p,Math.sin(g)*f))}a.push({ring:x,col:Bd.copy(gs).lerp(xs,c).clone()})}for(let l=0;l<a.length-1;l++){let c=a[l],h=a[l+1];for(let u=0;u<s;u++){let d=(u+1)%s,p=.82+.18*Math.cos(u/s*Math.PI*2-.8),f=c.col.clone().multiplyScalar(p),x=h.col.clone().multiplyScalar(p);i.tri(c.ring[u],h.ring[u],c.ring[d],f,x,f),i.tri(c.ring[d],h.ring[u],h.ring[d],f,x,x)}}}function Od(i,t,e,n,s,r,o,a,l,c=7,h=.35){ms&&(c=3);let u=pt(Math.cos(e),0,Math.sin(e)),d=pt(-u.z,0,u.x);gs.set(a),xs.set(l);let p=null;for(let f=0;f<=c;f++){let x=f/c,m=t.clone().addScaledVector(u,n*x);m.y+=s*x-r*x*x;let g=o*Math.sin(Math.PI*Math.min(1,x*1.15+.08)),_=m.clone().addScaledVector(d,-g);_.y-=g*h;let v=m.clone().addScaledVector(d,g);v.y-=g*h;let M=Bd.copy(gs).lerp(xs,x).clone();if(p){let S=M.clone().multiplyScalar(.86);i.tri(p.s,m,p.L,p.c,M,p.c.clone().multiplyScalar(.86)),i.tri(p.L,m,_,p.c.clone().multiplyScalar(.86),M,S),i.tri(p.s,p.R,m,p.c,p.c,M),i.tri(p.R,v,m,p.c,M,M)}p={s:m,L:_,R:v,c:M}}}function w1(i,t,e,n,s,r,o,a){ms&&(s=5);let l=pt(0,t+n,0),c=[];for(let d=0;d<s*2;d++){let p=d/(s*2)*Math.PI*2+a()*.1,f=d%2?e*.72:e;c.push(pt(Math.cos(p)*f,t+(d%2?.25:-.12)*n*.4,Math.sin(p)*f))}gs.set(r),xs.set(o);let h=gs.clone(),u=xs.clone();for(let d=0;d<c.length;d++){let p=c[d],f=c[(d+1)%c.length],x=.85+.2*Math.cos(d/c.length*Math.PI*2-.8);i.tri(p,f,l,u.clone().multiplyScalar(x),u.clone().multiplyScalar(x),h),i.tri(f,p,pt(0,t+n*.15,0),u.clone().multiplyScalar(.55),u.clone().multiplyScalar(.55),u.clone().multiplyScalar(.45))}}var ys=7031346,_o=9069638,br=4862498;function Y0(i){let t=new Wn,e=13.5,n=[pt(0,-.3,0),pt(.2,4,.1),pt(-.1,8,.2),pt(.1,e-1.5,0)];Un(t,n,.6,.3,7,br,_o);for(let r=0;r<5;r++){let o=r*1.256+i()*.3,a=pt(Math.cos(o)*1.9,-.2,Math.sin(o)*1.9),l=pt(-Math.sin(o)*.12,0,Math.cos(o)*.12),c=gs.set(br).clone(),h=xs.set(ys).clone(),u=pt(0,2.6,0);t.tri(pt().copy(a).add(l),u,pt(0,-.2,0).add(l),c,h,c),t.tri(pt().copy(a).sub(l),pt(0,-.2,0).sub(l),u,c,c,h)}let s=[];for(let r=0;r<4;r++){let o=r*1.57+i()*.5,a=3.2+i()*1.2,l=pt(Math.cos(o)*a,e-.8+i()*.8,Math.sin(o)*a);Un(t,[pt(0,e-3.5-r*.4,0),pt(Math.cos(o)*a*.5,e-1.6,Math.sin(o)*a*.5),l],.22,.1,5,ys,_o),s.push(l)}s.push(pt(0,e,0));for(let r of s)mi(t,r.clone().add(pt(0,.7,0)),2.5+i()*.6,[1.25,.55,1.25],8176714,3107626,i);return mi(t,pt(0,e+1.1,0),2.6,[1.5,.5,1.5],8834130,3832366,i),{g:t.build(),h:e+2.4,canopyR:5.8,low:e-1.4}}function $0(i){let t=new Wn,e=4.2;Un(t,[pt(0,-.3,0),pt(.15,e*.6,0),pt(0,e,.1)],.34,.2,6,br,ys);let n=[pt(0,e+2.3,0)];for(let s=0;s<3;s++){let r=s*2.1+i()*.6,o=pt(Math.cos(r)*1.6,e+1.4+i()*.6,Math.sin(r)*1.6);Un(t,[pt(0,e-.4,0),o],.14,.07,4,ys,_o),n.push(o)}for(let s of n)mi(t,s,1.9+i()*.5,[1.1,.85,1.1],9425239,3109424,i);return mi(t,pt(0,e+1.2,0),2.2,[1.2,.7,1.2],7321670,2776872,i),{g:t.build(),h:e+4.2,canopyR:3.6,low:e-.3}}function Z0(i){let t=new Wn,e=8.5,n=.9+i()*1.2,s=[];for(let a=0;a<=9;a++){let l=a/9;s.push(pt(n*l*l,e*l,0))}if(ms)Un(t,s,.32,.19,5,8808010,11044188);else for(let a=0;a<s.length-1;a++)Un(t,[s[a],s[a+1]],Ne(.32,.2,a/9),Ne(.3,.19,(a+1)/9),6,a%2?10254933:8808010,a%2?11044188:9202766);let r=s[s.length-1],o=12;for(let a=0;a<o;a++){let l=a/o*Math.PI*2+i()*.3,c=a%3===0;Od(t,r,l,(c?3.2:4.2)+i()*1.1,c?1.6:.8,(c?2.2:3.4)+i()*.8,.85,3836460,9228108,8,.45)}for(let a=0;a<(ms?0:3);a++){let l=a*2.1;mi(t,r.clone().add(pt(Math.cos(l)*.3,-.35,Math.sin(l)*.3)),.24,[1,1,1],9071154,5915168,i,.05)}return{g:t.build(),h:e+1.2,canopyR:4.4,low:e-2.6}}function T1(i){let t=new Wn,e=11;Un(t,[pt(0,-.3,0),pt(0,e*.75,0)],.3,.14,6,br,ys);let n=6;for(let s=0;s<n;s++){let r=s/n;w1(t,1.6+r*(e-3),Ne(2.9,.9,r),Ne(2.6,2.4,r),9,s%2?4164170:4888659,2051884,i)}return{g:t.build(),h:e+.6,canopyR:2.9,low:1.3}}function A1(i){let t=new Wn;Un(t,[pt(0,-.2,0),pt(0,1.6,0)],.22,.16,6,6127418,8035398);let e=7;for(let s=0;s<e;s++){let r=s/e*Math.PI*2+i()*.4;Od(t,pt(0,1.5,0),r,2.4+i()*.6,1.7,2.2,.55,5020212,10146650,6,.15)}let n=t.build();return n.scale(1.45,1.45,1.45),{g:n,h:4.9,canopyR:3.4,low:.8}}function R1(i){let t=new Wn,e=6.5;Un(t,[pt(0,-.3,0),pt(.2,e*.5,0),pt(-.1,e,.1)],.32,.1,6,3813418,5918278);for(let n=0;n<4;n++){let s=n*1.6+i(),r=e*(.45+n*.12);Un(t,[pt(0,r,0),pt(Math.cos(s)*1.2,r+.9,Math.sin(s)*1.2),pt(Math.cos(s)*2,r+1.8,Math.sin(s)*2)],.12,.04,4,3813418,5918278)}return{g:t.build(),h:e+1,canopyR:2.2,low:2.5}}function C1(i){let t=new Wn,e=5.2;Un(t,[pt(0,-.3,0),pt(.5,e*.5,.1),pt(.2,e,0)],.28,.16,6,br,ys);for(let n=0;n<3;n++){let s=n*2.1+i()*.5;Un(t,[pt(.2,e-.6,0),pt(Math.cos(s)*2.2,e+.6,Math.sin(s)*2.2)],.12,.06,4,ys,_o)}return mi(t,pt(0,e+.9,0),2.6,[1.7,.32,1.7],10276698,4028974,i,.22),mi(t,pt(.8,e+1.3,.5),1.8,[1.4,.3,1.4],11196518,4885044,i,.22),{g:t.build(),h:e+1.8,canopyR:4.6,low:e}}function I1(i){let t=new Wn;for(let n=0;n<8;n++)Od(t,pt(0,.05,0),n/8*Math.PI*2+i()*.3,1.6,1,1.3,.3,3111468,7323466,5,.1);let e=t.build();return e.scale(1.3,1.3,1.3),e}function P1(i){let t=new Wn;return mi(t,pt(0,.55,0),.95,[1.2,.8,1.1],7650634,2909224,i),mi(t,pt(.7,.5,.3),.7,[1,.85,1],8833365,3107371,i),mi(t,pt(-.5,.45,-.4),.6,[1,.85,1],7189574,2776871,i),t.build()}function L1(i){let t=new Wn,e=new mt(4161324),n=new mt(10276188);for(let s=0;s<9;s++){let r=i()*Math.PI*2,o=i()*.35,a=Math.cos(r)*o,l=Math.sin(r)*o,c=.06,h=.5+i()*.5,u=(i()-.5)*.4,d=pt(Math.cos(r+1.57)*c,0,Math.sin(r+1.57)*c);t.tri(pt(a,0,l).add(d),pt(a+u,h,l+u*.5),pt(a,0,l).sub(d),e,n,e)}return t.build()}function D1(i){let t=new Wn,e=new mt(4165428),n=new mt(16777215),s=new mt(16769126);t.tri(pt(-.02,0,0),pt(0,.5,0),pt(.02,0,0),e,e,e);for(let r=0;r<5;r++){let o=r/5*Math.PI*2,a=pt(0,.52,0);t.tri(a,pt(Math.cos(o)*.2,.56,Math.sin(o)*.2),pt(Math.cos(o+.6)*.2,.56,Math.sin(o+.6)*.2),s,n,n)}return t.build()}function N1(i){let t=new Wn;return mi(t,pt(0,.25,0),.8,[1.2,.7,1],10722704,6249042,i,.32),t.build()}function Ji(i,t){ms=!1;let e=i(mo(t));ms=!0;let n=i(mo(t));return ms=!1,e.gLo=n.g,e}function J0(){let i=mo(4242),t={kapok:Ji(Y0,11),round:Ji($0,12),palm:Ji(Z0,13),pine:Ji(T1,14),banana:Ji(A1,15),dead:Ji(R1,16),acacia:Ji(C1,17),round2:Ji($0,22),palm2:Ji(Z0,23),kapok2:Ji(Y0,21)},e={fern:I1(i),bush:P1(i),grass:L1(i),flower:D1(i),rock:N1(i)};return{trees:t,cover:e,giant:U1(i)}}function U1(i){let t=new Wn,e=34;Un(t,[pt(0,-1,0),pt(.6,10,.3),pt(-.4,22,0),pt(0,e,.2)],3.8,1.6,10,br,_o);for(let s=0;s<7;s++){let r=s*.9,o=pt(Math.cos(r)*6.5,-.6,Math.sin(r)*6.5);Un(t,[pt(Math.cos(r)*2,5,Math.sin(r)*2),pt(Math.cos(r)*4.2,1.5,Math.sin(r)*4.2),o],1,.4,6,br,ys)}let n=[pt(0,e+2,0)];for(let s=0;s<6;s++){let r=s*1.05+i()*.4,o=9+i()*3,a=pt(Math.cos(r)*o,e-2+i()*4,Math.sin(r)*o);Un(t,[pt(0,e-8-s,0),pt(Math.cos(r)*o*.5,e-2,Math.sin(r)*o*.5),a],.9,.35,6,ys,_o),n.push(a)}for(let s of n)mi(t,s.clone().add(pt(0,1.5,0)),6+i()*1.5,[1.2,.6,1.2],8703058,2910762,i);for(let s=0;s<14;s++){let r=i()*Math.PI*2,o=5+i()*8,a=Math.cos(r)*o,l=Math.sin(r)*o,c=e-2+i()*2,h=6+i()*9;Un(t,[pt(a,c,l),pt(a+.3,c-h*.5,l),pt(a,c-h,l+.2)],.08,.05,3,4160044,6265404)}return t.build()}var He=mo(1234),$t=(i,t)=>i+(t-i)*He(),gi=i=>i[Math.floor(He()*i.length)],rh=new mt,Fn=()=>new I,oh={x0:-380,x1:650,z0:-262,z1:800};var F1=[5940796,5217078,6795846,6268991,4887092],Bn={trees:1,shadows:!0,far:420},K0=null,Q0=()=>K0||(K0=J0());function B1(i,t,e,n,s,r){let o=F1,a=Math.hypot(i-_e.x,e-_e.z),l=Math.hypot(i-un.x,e-un.z),c=Math.hypot(i-en.x,e-en.z),h,u=Di(i),d=Ud(i,e),p=Zi(i,e,Mr),f=Zi(i,e,vr),x=Math.hypot(i-Pe.x,e-Pe.z);return t<_e.y+.35&&a<_e.r+6?h=t<_e.y-.4?8227946:14206092:t<Pe.y+.4&&x<Pe.r+10?h=t<Pe.y-.4?7309930:14206092:e>u-42&&t<2.2?h=t<pi+.2?13217914:r>.2?15390628:14863766:d>2?h=d>58?5978928:d>30?r>0?5129536:5722186:n<.8?6248016:r>.15?7039562:6117958:f<26&&t<-2?h=t<-12?7236190:r>0?9076330:8155230:p<6&&t<-.8?h=9210480:n<.72?h=r>0?9143415:8025192:s&&s.d<3.4&&s.y-t<2.2&&!s.tunnel?h=10524035:s&&s.d<6.5&&s.y-t<2.5&&!s.tunnel?h=10189394:c<30?h=r>.1?10715738:10124117:Math.hypot(i-Nn.x,e-Nn.z)<34?h=r>.1?11049594:9411162:l<un.r||Math.hypot(i-jn.x,e-jn.z)<60?h=r>0?10930524:9813330:Na(i,e)>9&&r>.25?h=9276022:h=o[Math.floor((r*.5+.5)*4.99)],h}function tm(i,t={}){let e=t.bounds||oh,n=t.color||B1,s=4,r=Math.round((e.x1-e.x0)/s)+1,o=Math.round((e.z1-e.z0)/s)+1,a=new Float32Array(r*o);for(let f=0;f<o;f++)for(let x=0;x<r;x++){let m=e.x0+x*s,g=e.z0+f*s;a[f*r+x]=i.groundAt(m,g)}let l=32,c=new Qt,h,u,d=0,p=(f,x,m,g,_,v,M,S,T)=>{h.set([f,x,m,g,_,v,M,S,T],d*9);let y=(f+g+M)/3,b=(x+_+S)/3,R=(m+v+T)/3,P=g-f,A=_-x,N=v-m,G=M-f,D=S-x,L=T-m,H=A*L-N*D,U=N*G-P*L,W=P*D-A*G,F=Math.abs(U)/Math.hypot(H,U,W),V=i.nearest(y,R),X=fs(y*.05,R*.05,2),K=n(y,b,R,F,V,X);rh.set(K);let Y=.94+He()*.12;for(let z=0;z<3;z++)u.set([rh.r*Y,rh.g*Y,rh.b*Y],d*9+z*3);d++};for(let f=0;f<o-1;f+=l)for(let x=0;x<r-1;x+=l){let m=Math.min(o-1,f+l),g=Math.min(r-1,x+l),_=(m-f)*(g-x)*2;h=new Float32Array(_*9),u=new Float32Array(_*9),d=0;for(let S=f;S<m;S++)for(let T=x;T<g;T++){let y=e.x0+T*s,b=e.z0+S*s,R=y+s,P=b+s,A=a[S*r+T],N=a[S*r+T+1],G=a[(S+1)*r+T],D=a[(S+1)*r+T+1];T+S&1?(p(y,A,b,y,G,P,R,N,b),p(R,N,b,y,G,P,R,D,P)):(p(y,A,b,y,G,P,R,D,P),p(y,A,b,R,D,P,R,N,b))}let v=new ze;v.setAttribute("position",new Ze(h,3)),v.setAttribute("color",new Ze(u,3)),v.computeVertexNormals(),v.computeBoundingSphere();let M=new kt(v,Rn.v);M.matrixAutoUpdate=!1,M.receiveShadow=!0,c.add(M)}return c}function em(i,t){let e=new ar({color:3122120,emissive:669008,specular:12577023,shininess:90,flatShading:!0}),n=(A,N,G,D,L=48)=>{let H=new Ri(G,L,0,Math.PI*2),U=new kt(H,e);U.rotation.x=-Math.PI/2,U.position.set(A,D,N),t.add(U)};n(_e.x,_e.z,_e.r+4,_e.y),n(Pe.x,Pe.z,Pe.r+6,Pe.y,40);let s=(A,N,G,D)=>{let L=[];for(let F=0;F<A.length-1;F++){let[V,X]=A[F],[K,Y]=A[F+1],z=Math.ceil(Math.hypot(K-V,Y-X)/3);for(let st=0;st<z;st++)L.push([Ne(V,K,st/z),Ne(X,Y,st/z)])}L.push(A[A.length-1]);let H=[];for(let F=0;F<L.length-1;F++){let[V,X]=L[F],[K,Y]=L[F+1],z=K-V,st=Y-X,ht=Math.hypot(z,st),Pt=-st/ht*N,ut=z/ht*N,Bt=G(V,X,F/L.length),Re=G(K,Y,(F+1)/L.length);H.push(V-Pt,Bt,X-ut,K-Pt,Re,Y-ut,V+Pt,Bt,X+ut,V+Pt,Bt,X+ut,K-Pt,Re,Y-ut,K+Pt,Re,Y+ut)}let U=new ze;U.setAttribute("position",new le(H,3)),U.computeVertexNormals();let W=new kt(U,D);return t.add(W),W},r=new ar({color:3911888,emissive:869728,specular:12577023,shininess:70,side:hn});s(Mr,6.5,(A,N,G)=>-1.9-G*1.2,r),s(vr,15,()=>-15.8,r);let o=new cs(1600,700,64,28),a=new kt(o,new ar({color:2793424,emissive:603474,specular:14217983,shininess:120,flatShading:!0}));a.rotation.x=-Math.PI/2,a.position.set(130,pi,1e3),t.add(a);let l=[];for(let A=-380;A<650;A+=6){let N=Di(A),G=Di(A+6),D=N+1.5,L=G+1.5;l.push(A,pi+.06,D-1.4,A+6,pi+.06,L-1.4,A,pi+.06,D+1.4,A,pi+.06,D+1.4,A+6,pi+.06,L-1.4,A+6,pi+.06,L+1.4)}let c=new ze;c.setAttribute("position",new le(l,3));let h=new kt(c,new he({color:16777215,transparent:!0,opacity:.7,side:hn}));t.add(h);let u=o.attributes.position.array.slice(),d=A=>{let N=o.attributes.position.array;for(let G=0;G<N.length;G+=3)N[G+2]=Math.sin(u[G]*.05+A*1.3)*.35+Math.cos(u[G+1]*.07+A)*.3;o.attributes.position.needsUpdate=!0,o.computeVertexNormals(),h.material.opacity=.55+Math.sin(A*1.6)*.2},p=[],f=[],x={p:Fn(),t:Fn(),r:Fn(),u:Fn()},m=null;for(let A=0;A<i.N;A+=4){let N=A*i.ds;if(i.frame(N,x),!(x.p.y<.2&&!i.tunnel[A])){m=null;continue}let D=x.p.clone().addScaledVector(x.r,2.3).setY(x.p.y-.78),L=x.p.clone().addScaledVector(x.r,4).setY(x.p.y-.78);m&&p.push(...m[0].toArray(),...D.toArray(),...m[1].toArray(),...m[1].toArray(),...D.toArray(),...L.toArray()),m=[D,L]}if(p.length){let A=new ze;A.setAttribute("position",new le(p,3)),A.computeVertexNormals();let N=new kt(A,new je({color:4634326,emissive:871011,side:hn}));t.add(N)}let g=new _t(_e.x-bn.x,_e.z-bn.z).normalize(),_=bn.x+g.x*11.5,v=bn.z+g.y*11.5,S=yo(bn.x+g.x*7,bn.z+g.y*7)-_e.y,T=document.createElement("canvas");T.width=32,T.height=128;let y=T.getContext("2d");y.fillStyle="#7fd4ef",y.fillRect(0,0,32,128);for(let A=0;A<40;A++)y.fillStyle=`rgba(255,255,255,${.35+Math.random()*.5})`,y.fillRect(Math.random()*32,Math.random()*128,2+Math.random()*3,10+Math.random()*30);let b=new rr(T);b.wrapS=b.wrapT=sr,b.repeat.set(2,S/10);let R=new kt(new cs(6,S),new he({map:b,transparent:!0,opacity:.92,side:hn}));R.position.set(_,_e.y+S/2,v),R.rotation.y=Math.atan2(g.x,g.y),t.add(R);let P=new kt(Cd(new Ri(5,10),16777215),Rn.vBasic);return P.rotation.x=-Math.PI/2,P.position.set(_+g.x*2,_e.y+.05,v+g.y*2),t.add(P),{tex:b,waves:d,fallPos:new I(_,_e.y+S/2,v)}}function O1(i,t,e,n){let s=[],r=[8016435,9134144,7162414,9660486];for(let a=0;a<e;a+=.42){let l=gi(r);s.push(ft(new at(i,.38,.12),l,[0,a+.2,t/2])),s.push(ft(new at(i,.38,.12),gi(r),[0,a+.2,-t/2])),s.push(ft(new at(.12,.38,t),gi(r),[i/2,a+.2,0])),He()>.15&&s.push(ft(new at(.12,.38,t),gi(r),[-i/2,a+.2,0]))}s.push(ft(new at(.8,1.6,.14),3810582,[i*.15,.8,t/2+.03]));let o=gi([9080726,10251078,8225418]);return s.push(ft(new at(i+.8,.12,t/2+.6),o,[0,e+.55,t/4+.1],[.5+n,0,0])),s.push(ft(new at(i+.8,.12,t/2+.6),o,[0,e+.55,-t/4-.1],[-.5+n,0,0])),He()>.4&&s.push(ft(new at(.9,.05,.7),10703914,[i*.2,e+.7,t/4],[.5,0,0])),s}function nm(i,t,e){let n={p:Fn(),t:Fn(),r:Fn(),u:Fn()},s=[],r=(f,x,m,g,_=0)=>{let v=i.surfaceAt(x,m)+_,M=new ee().makeRotationY(g).setPosition(x,v,m);for(let S of f)S.applyMatrix4(M),s.push(S)},o=(f,x,m)=>{let g=i.nearest(f,x);return!g||g.d>m};for(let f=e-16;f<=e+16;f+=4){i.frame(f,n);let x=[ft(new at(4,.9,2.4),11565637)],m=n.t.clone().setY(0).normalize(),g=new ee().makeBasis(m,new I(0,1,0),m.clone().cross(new I(0,1,0))),_=n.p.clone().addScaledVector(n.r,2.15).setY(n.p.y-.75);g.setPosition(_),x[0].applyMatrix4(g),s.push(x[0]);let v=ft(new at(4,.08,.25),15909403);v.applyMatrix4(new ee().copy(g).multiply(new ee().makeTranslation(0,.47,-1.08))),s.push(v)}for(let f=e-15;f<=e+15;f+=6){i.frame(f,n);for(let _ of[-1,1]){let v=n.p.clone().addScaledVector(n.r,_*(_>0?3.4:1.6)),M=i.surfaceAt(v.x,v.z),S=ft(new oe(.14,.16,n.p.y+3.7-M,6),7029795,[v.x,(M+n.p.y+3.7)/2,v.z]);s.push(S)}let x=n.p.clone().addScaledVector(n.r,.9).setY(n.p.y+3.8),m=new ee().makeBasis(n.r,new I(0,1,0),n.t.clone().negate());m.multiply(new ee().makeRotationZ(.12)),m.setPosition(x);let g=ft(new at(6.4,.16,6.2),13780794);g.applyMatrix4(m),s.push(g)}let a=0,l=0;for(;a<7&&l<400;){l++;let f=en.x+$t(-26,26),x=en.z+$t(-26,26),m=i.nearest(f,x);if(!m||m.d<5.5||m.d>16)continue;let g=$t(3,4.5),_=$t(3,4),v=$t(2,2.6);r(O1(g,_,v,$t(-.12,.12)),f,x,$t(0,Math.PI)),a++}for(let f=0;f<40;f++){let x=en.x+$t(-34,34),m=en.z+$t(-34,34);if(!o(x,m,3.2))continue;let g=He();g<.45?r([ft(new oe(.35,.35,.9,7),gi([8014634,9067059]),[0,.45,0]),ft(new oe(.37,.37,.08,7),4868682,[0,.7,0])],x,m,0):g<.8?r([ft(new at(.8,.8,.8),gi([12159826,11041605]),[0,.4,0])],x,m,$t(0,3)):r([ft(new at(1.6,.7,1.1),7232074,[0,.75,0]),ft(new Ds(.5),16761370,[0,1.15,0],[0,0,0],[1.3,.6,.9]),ft(new oe(.22,.22,.15,8),2763306,[.55,.25,.58],[Math.PI/2,0,0]),ft(new oe(.22,.22,.15,8),2763306,[-.55,.25,.58],[Math.PI/2,0,0])],x,m,$t(0,3))}{let f=en.x+18,x=en.z-14;for(let g=0;g<30&&!o(f,x,7);g++)f=en.x+$t(-30,30),x=en.z+$t(-30,30);let m=[];for(let[g,_]of[[-1,-1],[1,-1],[-1,1],[1,1]])m.push(ft(new at(.25,6,.25),7029795,[g*1.2,3,_*1.2]));m.push(ft(new oe(1.8,1.8,2.4,10),9067059,[0,7.2,0])),m.push(ft(new fn(2.1,1.2,10),7172984,[0,9,0])),r(m,f,x,0)}{let f=Q0().giant.clone();r([f],Gs.x,Gs.z,0,-.5)}for(let f=0;f<18;f++){let x=He()*Math.PI*2,m=$t(6,16),g=bn.x+Math.cos(x)*m,_=bn.z+Math.sin(x)*m;r([ft(new Ds($t(1.5,3.5)),gi([9143415,8025192,9867391]),[0,.6,0],[$t(0,3),$t(0,3),0],[1,$t(.6,1.2),1])],g,_,0)}let c=ps(s),h=new kt(c,Rn.v);h.matrixAutoUpdate=!1,t.add(h),i.frame(e-15,n);let u=document.createElement("canvas");u.width=512,u.height=128;let d=u.getContext("2d");d.fillStyle="#5a3418",d.fillRect(0,0,512,128),d.fillStyle="#ffcc33",d.font="bold 52px Arial, sans-serif",d.textAlign="center",d.textBaseline="middle",d.fillText("ISLAND RUSH",256,66,490);let p=new kt(new cs(4,1),new he({map:new rr(u)}));p.position.copy(n.p).addScaledVector(n.r,.9).setY(n.p.y+3.2),p.lookAt(p.position.clone().sub(n.t)),t.add(p)}function z1(i,t,e){if(t>Di(i)-70)return[["palm",5],["palm2",4],["banana",2],["round",1]];let n=Math.hypot(i-pe.x,t-pe.z);return n<pe.r+10?[["dead",5],["pine",2]]:n<pe.r+45?[["pine",4],["dead",1],["round",2],["acacia",1]]:Math.hypot(i-Nn.x,t-Nn.z)<80?[["palm",3],["kapok",3],["banana",3],["round2",1]]:Math.hypot(i-jn.x,t-jn.z)<75||Math.hypot(i-un.x,t-un.z)<un.r+30?[["acacia",5],["round",2],["palm",1]]:Na(i,t)>6?[["pine",5],["round",3]]:t<40||i<-160?[["kapok",3],["kapok2",2],["round",3],["round2",2],["palm",2],["banana",3]]:[["pine",4],["round",3],["round2",2],["kapok",2],["banana",1]]}function k1(i){let t=0;for(let[,n]of i)t+=n;let e=He()*t;for(let[n,s]of i)if((e-=s)<=0)return n;return i[0][0]}function H1(i,t,e,n){return n<_e.y+.6&&Math.hypot(t-_e.x,e-_e.z)<_e.r+6||n<Pe.y+.6&&Math.hypot(t-Pe.x,e-Pe.z)<Pe.r+8||e>Di(t)-3||Zi(t,e,Mr)<8||Zi(t,e,vr)<22}function G1(i,t){if(ih(i,t)||Math.hypot(i-Gs.x,t-Gs.z)<27||Math.hypot(i-un.x,t-un.z)<un.r-4&&He()>.06||Math.hypot(i-en.x,t-en.z)<30&&He()>.12||Math.hypot(i-Nn.x+15,t-Nn.z)<22||Math.hypot(i-jn.x,t-jn.z)<60&&He()>.25||Math.hypot(i-bn.x,t-bn.z)<12)return!0;let s=Math.hypot(i-pe.x,t-pe.z);return s<55||s<pe.r+70&&He()<.6||Math.hypot(i-jn.x,t-jn.z)<40}function im(i,t,e={}){let n=e.bounds||oh,s=e.zoneMix||z1,r=e.isWet||H1,o=e.exclude||G1,a=e.trees||12e3,l=Q0(),c=l.trees,h=Rn.tree,u=80,d=new Map,p=new ee,f=new wn,x=new I,m=new I,g=new I(0,1,0),_=new mt,v={p:Fn(),t:Fn(),r:Fn(),u:Fn()},M=27,S=0,T=Math.round(a*Bn.trees);for(let A=0;A<T*2.2&&S<T;A++){let N,G;if(A%5===0)N=$t(n.x0+4,n.x1-4),G=$t(n.z0+4,n.z1-4);else{let Y=Math.floor(He()*i.N);i.frame(Y*i.ds,v);let z=He()<.5?-1:1,st=3+Math.pow(He(),1.6)*150;N=v.p.x+v.r.x*st*z+$t(-6,6),G=v.p.z+v.r.z*st*z+$t(-6,6)}if(N<n.x0||N>n.x1||G<n.z0||G>n.z1)continue;let D=i.nearest(N,G),L=D?D.d:999,H=i.surfaceAt(N,G);if(o(N,G,H)||e.block&&e.block(N,G)||r(i,N,G,H))continue;let U=k1(s(N,G,H)),W=c[U],F=$t(.8,1.3),V=W.h*F;if(D){let Y=D.y-H;if(Y>V+1.3){if(L<1.6)continue}else if(Y<3.5){let st=W.low*F;if(L<2.6||L<W.canopyR*F+1.2&&st<Y+3)continue}else if(L<W.canopyR*F+1.6)continue}let X=Math.floor((N-n.x0)/u)+":"+Math.floor((G-n.z0)/u)+":"+U,K=d.get(X);K||d.set(X,K=[]),K.push([N,H-.15,G,F,He()*Math.PI*2]),S++}let y=[];for(let[A,N]of d){let G=A.split(":")[2],D=new Wi(c[G].g,h,N.length),L=new Wi(c[G].gLo,h,N.length);N.forEach(([H,U,W,F,V],X)=>{f.setFromAxisAngle(g,V),p.compose(m.set(H,U,W),f,x.set(F,F*$t(.9,1.12),F)),D.setMatrixAt(X,p),L.setMatrixAt(X,p);let K=$t(.85,1.12);_.setRGB(K*$t(.9,1.06),K*$t(.96,1.04),K*$t(.85,1)),D.setColorAt(X,_),L.setColorAt(X,_)});for(let H of[D,L])H.instanceMatrix.needsUpdate=!0,H.computeBoundingSphere(),H.matrixAutoUpdate=!1,t.add(H);D.castShadow=Bn.shadows,D.userData.lod="hi",L.userData.lod="lo",y.push(D,L)}let b=l.cover,R=[[b.grass,5200,1.8,14],[b.fern,2200,2.4,12],[b.bush,1300,3,18],[b.flower,900,2,9],[b.rock,420,3,40]],P=[16735631,16765503,16777215,11894015,16747069];for(let[A,N,G,D]of R){let L=Math.round(N*Bn.trees),H=[];for(let W=0;W<L*3&&H.length<L;W++){let F=Math.floor(He()*i.N);if(i.tunnel[F])continue;i.frame(F*i.ds,v);let V=He()<.5?-1:1,X=$t(G,D),K=v.p.x+v.r.x*X*V+$t(-1,1),Y=v.p.z+v.r.z*X*V+$t(-1,1),z=i.nearest(K,Y);if(z&&z.d<G-.3)continue;let st=i.surfaceAt(K,Y);r(i,K,Y,st)||e.exclude&&o(K,Y,st)||e.block&&e.block(K,Y)||e.coverSkip&&e.coverSkip(K,Y,st,A===b.rock)||!e.bounds&&Y>Di(K)-42&&st<2.2&&A!==b.rock&&He()>.15||!e.bounds&&Math.hypot(K-pe.x,Y-pe.z)<pe.r&&A!==b.rock&&He()>.3||H.push([K,st,Y])}let U=new Map;for(let W of H){let F=Math.floor((W[0]-n.x0)/u)+":"+Math.floor((W[2]-n.z0)/u),V=U.get(F);V||U.set(F,V=[]),V.push(W)}for(let W of U.values()){let F=new Wi(A,h,W.length);W.forEach(([V,X,K],Y)=>{let z=$t(.7,1.4);f.setFromAxisAngle(g,He()*6.28),p.compose(m.set(V,X-.05,K),f,x.set(z,z,z)),F.setMatrixAt(Y,p),A===b.flower?F.setColorAt(Y,_.set(gi(P))):F.setColorAt(Y,_.setRGB($t(.85,1.1),$t(.9,1.1),$t(.85,1.05)))}),F.computeBoundingSphere(),F.matrixAutoUpdate=!1,F.userData.lod=A===b.rock?void 0:"cover",t.add(F),y.push(F)}}return y}var j0=()=>({});function sm(i,t){let e=[],n=(U,W,F,V,X)=>{let K=new ee().makeRotationY(V).setPosition(W,X!=null?X:i.surfaceAt(W,F),F);for(let Y of U)Y.applyMatrix4(K),e.push(Y)},s={p:Fn(),t:Fn(),r:Fn(),u:Fn()},r=yo(pe.x,pe.z),o=new he({color:16738842,toneMapped:!1}),a=new kt(new Ri(pe.crater-2,24),o);a.rotation.x=-Math.PI/2,a.position.set(pe.x,r+1.2,pe.z),t.add(a);let l=document.createElement("canvas");l.width=64,l.height=256;let c=l.getContext("2d"),h=c.createLinearGradient(0,0,64,0);h.addColorStop(0,"#9a1c00"),h.addColorStop(.3,"#ff6a10"),h.addColorStop(.5,"#ffb030"),h.addColorStop(.7,"#ff6a10"),h.addColorStop(1,"#9a1c00"),c.fillStyle=h,c.fillRect(0,0,64,256);for(let U=0;U<90;U++)c.fillStyle=Math.random()<.5?"rgba(255,230,120,0.55)":"rgba(120,20,0,0.45)",c.beginPath(),c.ellipse(8+Math.random()*48,Math.random()*256,2+Math.random()*6,4+Math.random()*14,0,0,Math.PI*2),c.fill();let u=new rr(l);u.wrapS=u.wrapT=sr;let d=new he({map:u,side:hn,toneMapped:!1});for(let U of[.6,2.4,4.3,5.4]){let W=[],F=[],V=null,X=0,K=null;for(let z=pe.crater-1;z<92;z+=2.5){let st=U+Math.sin(z*.08+U)*.18,ht=pe.x+Math.cos(st)*z,Pt=pe.z+Math.sin(st)*z,ut=1.4+z*.03,Bt=-Math.sin(st)*ut,Re=Math.cos(st)*ut,Wt=yo(ht,Pt)+.3;K&&(X+=Math.hypot(ht-K[0],Pt-K[1],Wt-K[2])),K=[ht,Pt,Wt];let ie=[ht-Bt,Wt,Pt-Re,ht+Bt,Wt,Pt+Re],ae=X/10;V&&(W.push(...V.p.slice(0,3),...ie.slice(0,3),...V.p.slice(3),...V.p.slice(3),...ie.slice(0,3),...ie.slice(3)),F.push(0,V.v,0,ae,1,V.v,1,V.v,0,ae,1,ae)),V={p:ie,v:ae}}let Y=new ze;Y.setAttribute("position",new le(W,3)),Y.setAttribute("uv",new le(F,2)),t.add(new kt(Y,d))}let p=220,f=new Ie(1,0),x=new Wi(f,new he({color:16777215,toneMapped:!1}),p);x.frustumCulled=!1,t.add(x);for(let U=0;U<p;U++)x.setColorAt(U,new mt(16747040)),x.setMatrixAt(U,new ee().makeScale(0,0,0));let m=Array.from({length:p},()=>({p:new I,v:new I,life:0,size:1,max:1})),g=0,_=0,v=/[?&]boom/.test(location.search)?.3:6,M=new I(pe.x,r+2,pe.z),S=(U,W,F)=>{let V=m[g];g=(g+1)%p,V.p.copy(M).add(new I((Math.random()-.5)*6,0,(Math.random()-.5)*6));let X=Math.random()*Math.PI*2,K=Math.random()*W;V.v.set(Math.cos(X)*K,U*(.75+Math.random()*.4),Math.sin(X)*K),V.size=F*(.6+Math.random()*.8),V.life=V.max=4+Math.random()*3},T=new mt,y=new mt(16766282),b=new mt(16734736),R=new mt(3809304),P=new ee,A=new wn,N=new I,G=new je({color:8025456,transparent:!0,opacity:.75,flatShading:!0,depthWrite:!1}),D=[];for(let U=0;U<22;U++){let W=new kt(new Ie(5,0),G.clone());t.add(W),D.push({m:W,ph:U/22})}let L=0;j0=(U,W,F)=>{let V=!1;for(_+=W*(14+L*60);_>1;)_--,S(24+L*14,4+L*6,2.2);if(v-=W,v<0){v=14+Math.random()*10,L=1,V=!0;for(let Y=0;Y<45;Y++)S(38+Math.random()*16,10+Math.random()*12,4)}L=Math.max(0,L-W*.35);for(let Y=0;Y<p;Y++){let z=m[Y];z.life>0&&(z.life-=W,z.v.y-=9.8*W,z.p.addScaledVector(z.v,W),z.p.y<yo(z.p.x,z.p.z)+.5&&z.v.y<0&&(z.life=Math.min(z.life,.6),z.v.multiplyScalar(.1)));let st=Math.max(0,z.life/z.max),ht=z.life>0?z.size*(.5+st*.6):0;P.compose(z.p,A,N.set(ht,ht,ht)),x.setMatrixAt(Y,P),T.copy(R).lerp(b,Math.min(1,st*1.6)).lerp(y,Math.max(0,st-.6)*2.2),x.setColorAt(Y,T)}x.instanceMatrix.needsUpdate=!0,x.instanceColor.needsUpdate=!0,u.offset.y-=W*.22;let X=.85+Math.sin(U*2.3)*.1+Math.sin(U*5.1)*.05+L*.2;o.color.setRGB(1,.42*X,.1*X);for(let Y of D){let z=(U*.05+Y.ph)%1;Y.m.position.set(pe.x+Math.sin(Y.ph*40)*4+z*30,r+4+z*80,pe.z+Math.cos(Y.ph*30)*4+z*10),Y.m.scale.setScalar((.6+z*2.8)*(1+L*.6)),Y.m.material.opacity=.72*(1-z),Y.m.material.color.setRGB(.48-L*.2,.46-L*.2,.44-L*.2)}let K=F?Math.hypot(F.x-pe.x,F.z-pe.z):9999;return{boom:V&&K<420,near:K<190,dist:K}};{let U=Nn.x-18,W=Nn.z,F=i.surfaceAt(U,W)-.5,V=[],X=[10787716,10129787,11445903];for(let K=0;K<6;K++){let Y=26-K*3.8;V.push(ft(new at(Y,2.6,Y),X[K%3],[0,1.3+K*2.6,0],[0,0,0],[1,1,1],.08)),V.push(ft(new at(Y+.3,.35,Y+.3),7309898,[0,2.65+K*2.6,0]))}for(let K=0;K<16;K++)V.push(ft(new at(4.2,.5,1),12103833,[0,.25+K*.98,13-K*.72]));V.push(ft(new at(5,4,5),10129787,[0,17.6,0])),V.push(ft(new at(1.6,2.4,.4),2761760,[0,17,2.5])),V.push(ft(new at(6,.6,6),8748134,[0,19.9,0])),n(V,U,W,Math.PI/2,F)}for(let U=0;U<18;U++){let W=i.idx(i.sOf(Nn.x+30,Nn.z)+$t(-60,60));i.frame(W*i.ds,s);let F=He()<.5?-1:1,V=$t(5,22),X=s.p.x+s.r.x*V*F,K=s.p.z+s.r.z*V*F,Y=i.nearest(X,K);if(Y&&Y.d<4.5)continue;let z=He()<.55,st=z?$t(1.5,4.5):$t(5.5,7),ht=[ft(new at(1.6,.5,1.6),10129787,[0,.25,0]),ft(new oe(.55,.62,st,8),gi([11840403,10985094]),[0,.5+st/2,0],[0,0,0],[1,1,1],.06)];z?ht.push(ft(new oe(.55,.55,1.2,8),10985094,[1.2,.5,.3],[0,0,Math.PI/2])):ht.push(ft(new at(1.5,.5,1.5),10129787,[0,st+.75,0])),ht.push(ft(new Ie(.7,0),6261306,[.2,z?st*.6:st*.4,.4],[0,0,0],[1,1.6,.6])),n(ht,X,K,He()*3)}{let U=i.sOf(512,532);i.frame(U,s);let W=(K,Y)=>s.p.clone().addScaledVector(s.r,K).addScaledVector(s.u,Y),F=s.t.clone().setY(0).normalize(),V=Math.atan2(F.x,F.z);for(let K of[-1,1]){let Y=W(K*3.4,0),z=i.surfaceAt(Y.x,Y.z);n([ft(new at(1.4,s.p.y+6.5-z,1.4),11445903,[0,(s.p.y+6.5-z)/2,0],[0,0,0],[1,1,1],.08)],Y.x,Y.z,V,z)}let X=W(0,6.9);n([ft(new at(9.2,1.4,1.6),10787716,[0,0,0],[0,0,0],[1,1,1],.08),ft(new at(2,1,1.7),13805622,[0,.2,0])],X.x,X.z,V+Math.PI/2,X.y)}{let F=i.surfaceAt(205,652),V=[ft(new oe(3.4,3.8,2,10),9077880,[0,1,0])];for(let K=0;K<6;K++)V.push(ft(new oe(2.6-K*.22,2.8-K*.22,3,10),K%2?14169132:16052714,[0,3.5+K*3,0]));V.push(ft(new oe(1.9,1.9,.4,10),2763306,[0,20.2,0])),V.push(ft(new fn(1.9,2.2,10),14169132,[0,23.4,0])),n(V,205,652,0,F);let X=new kt(new oe(1.3,1.3,2,10),new he({color:16773800}));X.position.set(205,F+21.4,652),t.add(X)}{let U=[ft(new at(6,3,18),7031344,[0,0,0],[0,0,0],[1,1,1],.1),ft(new fn(3.1,5,4),7031344,[0,0,11],[Math.PI/2,Math.PI/4,0],[1,1,.7]),ft(new oe(.3,.35,14,6),5914152,[0,7,1]),ft(new at(7,5,.15),15260864,[0,9,1],[.1,0,.2]),ft(new oe(.25,.3,9,6),5914152,[0,4,-6],[.3,0,0])],W=new ee().makeRotationFromEuler(new $n(.12,.7,.32)).setPosition(395,pi-.6,800);for(let F of U)F.applyMatrix4(W),e.push(F)}for(let U=0;U<5;U++){let W=250+U*34+$t(-6,6),F=Di(W)-$t(20,30),V=i.nearest(W,F);if(V&&V.d<9)continue;let X=[];for(let[K,Y]of[[-1,-1],[1,-1],[-1,1],[1,1]])X.push(ft(new oe(.12,.14,2.6,5),8018490,[K*1.4,1.3,Y*1.4]));X.push(ft(new fn(2.8,1.8,6),14268776,[0,3.3,0],[0,.5,0],[1,1,1],.1)),X.push(ft(new at(1.2,.5,.6),gi([16740186,5944319,16765773]),[2.4,.25,.4])),n(X,W,F,He()*3)}let H=new kt(ps(e),Rn.v);return H.matrixAutoUpdate=!1,H.castShadow=Bn.shadows,H.receiveShadow=Bn.shadows,t.add(H),{update:(U,W,F)=>j0(U,W,F)}}function rm(i,t={}){let e=t.skyCenter||{x:140,z:260},n=new Zn(1900,24,14),s=[],r=n.attributes.position,o=new mt(4034528),a=new mt(13954294);for(let x=0;x<r.count;x++){let m=r.getY(x)/1900,g=Math.pow(Kn(m,0,1),.55),_=a.clone().lerp(o,g);s.push(_.r,_.g,_.b)}n.setAttribute("color",new le(s,3));let l=new kt(n,new he({vertexColors:!0,side:Tn,fog:!1,depthWrite:!1}));l.renderOrder=-10,i.add(l);let c=new he({vertexColors:!0,fog:!1}),h=[];for(let x=0;x<46;x++){let m=x/46*Math.PI*2+$t(-.04,.04),g=$t(950,1150),_=$t(110,230),v=e.x+Math.cos(m)*g,M=e.z+Math.sin(m)*g;!t.skyCenter&&M>900&&He()>.25||t.skyCenter&&He()<.55||(h.push(ft(new fn($t(110,190),_,7),gi([7314058,8037782,8957599]),[v,_/2-14,M],[0,He()*3,0],[1,1,$t(.7,1.2)],.08)),_>170&&h.push(ft(new fn(34,34,7),15922936,[v,_-30,M])))}let u=ps(h);u.index&&(u=u.toNonIndexed()),u.computeVertexNormals();let d=new kt(u,c);i.add(d);let p=new Qt,f=new je({color:16777215,emissive:10135472,flatShading:!0,fog:!1});for(let x=0;x<26;x++){let m=new Qt;for(let v=0;v<4;v++){let M=new kt(new Ie($t(10,18),0),f);M.position.set(v*$t(10,16),$t(-3,4),$t(-6,6)),M.scale.y=.55,m.add(M)}let g=He()*Math.PI*2,_=$t(150,750);m.position.set(e.x+Math.cos(g)*_,$t(140,230),e.z+Math.sin(g)*_),p.add(m)}return i.add(p),{clouds:p,sky:l,mountains:d}}var ah="islandOutbreak.save",dn={ok:!1,env:"off",device:"desktop",user:null,adsOff:!1,adblock:!1,_playing:!1,async init(){try{let i=window.CrazyGames&&window.CrazyGames.SDK;if(i){await Promise.race([i.init(),new Promise(e=>setTimeout(e,4e3))]);let t=i.environment;if(this.env=t||"disabled",this.ok=t==="local"||t==="crazygames",this.ok){try{let e=i.user&&i.user.systemInfo;e&&e.device&&e.device.type&&(this.device=e.device.type)}catch{}try{let e=await Promise.race([i.user.getUser(),new Promise(n=>setTimeout(()=>n(null),1500))]);e&&e.username&&(this.user={name:e.username,pic:e.profilePictureUrl||""})}catch{}}}}catch{this.ok=!1}if(!this.ok)try{window.matchMedia("(pointer: coarse)").matches&&(this.device="mobile")}catch{}},call(i){if(this.ok)try{i(window.CrazyGames.SDK)}catch{}},loadingStart(){this.call(i=>i.game.loadingStart())},loadingStop(){this.call(i=>i.game.loadingStop())},gameplayStart(){this._playing||(this._playing=!0,this.call(i=>i.game.gameplayStart()))},gameplayStop(){this._playing&&(this._playing=!1,this.call(i=>i.game.gameplayStop()))},happytime(){this.call(i=>i.game.happytime())},ad(i,t,e){return new Promise(n=>{if(!this.ok||this.adsOff||i==="rewarded"&&this.adblock){n(!1);return}let s=!1,r=!1,o=0,a=(l,c)=>{r||(r=!0,clearTimeout(o),s&&e&&e(),c==="adsDisabled"&&(this.adsOff=!0),c==="adblock"&&(this.adblock=!0),n(l))};o=setTimeout(()=>a(!1,"timeout"),15e3);try{window.CrazyGames.SDK.ad.requestAd(i,{adStarted:()=>{r||(s=!0,clearTimeout(o),o=setTimeout(()=>a(!1,"timeout"),18e4),t&&t())},adFinished:()=>a(!0),adError:l=>a(!1,typeof l=="string"?l:l&&l.code)})}catch{a(!1,"other")}})},rewardedOk(){return this.ok&&!this.adsOff&&!this.adblock},muted(){if(!this.ok)return!1;try{return!!window.CrazyGames.SDK.game.settings.muteAudio}catch{return!1}},onSettings(i){this.call(t=>t.game.addSettingsChangeListener(i))},updateRoom(i,t,e){this.call(n=>n.game.updateRoom({roomId:i,isJoinable:t,inviteParams:e}))},leftRoom(){this.call(i=>i.game.leftRoom())},joinParam(i){let t=null;try{this.ok&&(t=window.CrazyGames.SDK.game.getInviteParam(i))}catch{t=null}return typeof t=="string"?t:null},load(){let i=null;if(this.ok)try{i=window.CrazyGames.SDK.data.getItem(ah)}catch{i=null}if(i==null)try{i=window.localStorage.getItem(ah)}catch{i=null}try{return i?JSON.parse(i):{}}catch{return{}}},save(i){let t=JSON.stringify(i);if(this.ok)try{window.CrazyGames.SDK.data.setItem(ah,t)}catch{}try{window.localStorage.setItem(ah,t)}catch{}}};var Mo=4,V1=.25,W1=1.1;function X1(i,t){return Math.hypot(i-_e.x,t-_e.z)<_e.r+4?_e.y:Math.hypot(i-Pe.x,t-Pe.z)<Pe.r+6?Pe.y:Zi(i,t,vr)<15?-15.8:Zi(i,t,Mr)<6.5?-2.2:t>650?pi:NaN}var lh=class{constructor(t){let e=this.B=oh;this.nx=Math.round((e.x1-e.x0)/Mo)+1,this.nz=Math.round((e.z1-e.z0)/Mo)+1,this.H=new Float32Array(this.nx*this.nz),this.D=new Float32Array(this.nx*this.nz);for(let n=0;n<this.nz;n++)for(let s=0;s<this.nx;s++){let r=e.x0+s*Mo,o=e.z0+n*Mo,a=n*this.nx+s,l=t.groundAt(r,o),c=X1(r,o);this.H[a]=l,this.D[a]=c===c&&c>l?c-l:0}}_lerp(t,e,n){let s=this.B,r=Math.min(Math.max((e-s.x0)/Mo,0),this.nx-1.001),o=Math.min(Math.max((n-s.z0)/Mo,0),this.nz-1.001),a=Math.floor(r),l=Math.floor(o),c=r-a,h=o-l,u=this.nx,d=t[l*u+a],p=t[l*u+a+1],f=t[(l+1)*u+a],x=t[(l+1)*u+a+1];return(d*(1-c)+p*c)*(1-h)+(f*(1-c)+x*c)*h}setHouses(t){this.houses=t}height(t,e){if(this.houses){let n=this.houses.floorAt(t,e);if(n===n)return n}return this._lerp(this.H,t,e)}terrain(t,e){return this._lerp(this.H,t,e)}depth(t,e){return this.houses&&this.houses.floorAt(t,e)===this.houses.floorAt(t,e)?0:this._lerp(this.D,t,e)}wading(t,e){return this.depth(t,e)>V1}inside(t,e,n=12){let s=this.B;return t>s.x0+n&&t<s.x1-n&&e>s.z0+n&&e<s.z1-n}walkable(t,e){return this.inside(t,e)&&this.depth(t,e)<W1}dry(t,e){if(!this.inside(t,e,20)||this.depth(t,e)>.01)return!1;let n=this.height(t,e);return Math.abs(this.height(t+2,e)-n)<1.6&&Math.abs(this.height(t,e+2)-n)<1.6}ray(t,e,n,s){let r=n;for(let o=n;o<=s;o+=1){let a=t.x+e.x*o,l=t.y+e.y*o,c=t.z+e.z*o;if(l<this.height(a,c)){let h=r,u=o;for(let d=0;d<8;d++){let p=(h+u)/2;t.y+e.y*p<this.height(t.x+e.x*p,t.z+e.z*p)?u=p:h=p}return u}r=o}return-1}};function om(i,t,e){for(let n=0;n<4;n++){i.placeCamera(t);let s=e.x-t.position.x,r=e.y-t.position.y,o=e.z-t.position.z;t.updateMatrixWorld();let a=t.getWorldDirection(q1),l=Math.atan2(s,o),c=Math.atan2(a.x,a.z),h=Math.atan2(r,Math.hypot(s,o)),u=Math.asin(Math.max(-1,Math.min(1,a.y)));i.yaw+=Math.atan2(Math.sin(l-c),Math.cos(l-c)),i.pitch=Math.max(-1.1,Math.min(1.2,i.pitch+h-u))}}var q1=new I;function vo(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,l=new ze;l.morphTargetsRelative=a;let c=0;for(let h=0;h<i.length;++h){let u=i[h],d=0,p=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let f in u.attributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;r[f]===void 0&&(r[f]=[]),r[f].push(u.attributes[f]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let f in u.morphAttributes){if(!s.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[f].length!==i[0].morphAttributes[f].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+f+'" morph attribute.'),null;o[f]===void 0&&(o[f]=[]),o[f].push(u.morphAttributes[f]),p++}if(p!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let f;if(e)f=u.index.count;else if(u.attributes.position!==void 0)f=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,f,h),c+=f}}if(e){let h=0,u=[];for(let d=0;d<i.length;++d){let p=i[d].index;for(let f=0;f<p.count;++f)u.push(p.getX(f)+h);h+=i[d].attributes.position.count}l.setIndex(u)}for(let h in r){let u=am(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let d=0;d<u;++d){let p=[];for(let x=0;x<o[h].length;++x)p.push(o[h][x][d]);let f=am(p);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(f)}}}return l}function am(i){let t,e,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let o=new t(r),a=new Ze(o,e,n),l=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let u=l/e;for(let d=0,p=h.count;d<p;d++)for(let f=0;f<e;f++){let x=h.getComponent(d,f);a.setComponent(d+u,f,x)}}else o.set(h.array,l);l+=h.count*e}return s!==void 0&&(a.gpuType=s),a}var Ki={build:{label:"Body",options:[{id:"broad",name:"Broad"},{id:"slim",name:"Slim"}]},skin:{label:"Skin",colors:[15979187,15251855,13209442,11038794,8212274,5912098]},hair:{label:"Hair",options:[{id:"short",name:"Short"},{id:"buzz",name:"Buzz"},{id:"long",name:"Long"},{id:"ponytail",name:"Ponytail"},{id:"curly",name:"Curly"},{id:"bald",name:"Bald"}]},hairColor:{label:"Hair colour",colors:[1972759,4074012,6964264,13214298,10107934,10132122]},face:{label:"Face",options:[{id:"none",name:"Clean"},{id:"stubble",name:"Stubble"},{id:"beard",name:"Beard"},{id:"moustache",name:"Moustache"}]},top:{label:"Top",options:[{id:"tshirt",name:"T-shirt"},{id:"jacket",name:"Jacket"},{id:"hoodie",name:"Hoodie"},{id:"vest",name:"Tactical vest"}]},topColor:{label:"Top colour",colors:[15234094,3108784,4160058,12070954,3816e3,15262416,8015776,14200880]},pants:{label:"Trousers",options:[{id:"jeans",name:"Jeans"},{id:"cargo",name:"Cargo"},{id:"shorts",name:"Shorts"}]},pantsColor:{label:"Trouser colour",colors:[3100544,3816e3,6969918,5135930,9075296,8006186]},shoes:{label:"Shoes",colors:[2761762,6965806,15263976,12070954]},hat:{label:"Hat",options:[{id:"none",name:"None"},{id:"cap",name:"Cap"},{id:"beanie",name:"Beanie"},{id:"bandana",name:"Bandana"},{id:"helmet",name:"Army helmet"}]},extra:{label:"Extra",options:[{id:"none",name:"None"},{id:"backpack",name:"Backpack"},{id:"glasses",name:"Glasses"},{id:"scarf",name:"Scarf"}]}},lm={build:"broad",skin:1,hair:"short",hairColor:1,face:"stubble",top:"jacket",topColor:0,pants:"jeans",pantsColor:0,shoes:0,hat:"cap",extra:"backpack"};function Sr(i){let t={...lm};for(let e of Object.keys(lm)){let n=Ki[e],s=i&&i[e];n.options&&n.options.some(r=>r.id===s)&&(t[e]=s),n.colors&&Number.isInteger(s)&&s>=0&&s<n.colors.length&&(t[e]=s)}return t}function cm(i=Math.random){let t={};for(let[e,n]of Object.entries(Ki))t[e]=n.options?n.options[Math.floor(i()*n.options.length)].id:Math.floor(i()*n.colors.length);return t}var Y1=new je({vertexColors:!0,flatShading:!0}),ch=new mt;function qt(i,t,e=.06){let n=i.index?i.toNonIndexed():i,s=n.attributes.position,r=new Float32Array(s.count*3);for(let o=0;o<s.count;o+=3){ch.setHex(t).multiplyScalar(1-e+Math.random()*e*2);for(let a=0;a<3;a++)r[(o+a)*3]=ch.r,r[(o+a)*3+1]=ch.g,r[(o+a)*3+2]=ch.b}return n.setAttribute("color",new Ze(r,3)),n.deleteAttribute("uv"),n.computeVertexNormals(),n}var Jt=(i,t,e,n,s=0,r=0,o=0)=>(i.rotateX(s),i.rotateY(r),i.rotateZ(o),i.translate(t,e,n),i),Xe=(i,t,e)=>new at(i,t,e),xi=(i,t,e,n=7)=>{let s=new oe(i,t,e,n,1);return s.translate(0,-e/2,0),s},hh=i=>new kt(vo(i,!1),Y1);function hm(i,t={}){let e=Sr(i),n=Ki.skin.colors[e.skin],s=Ki.hairColor.colors[e.hairColor],r=Ki.topColor.colors[e.topColor],o=Ki.pantsColor.colors[e.pantsColor],a=Ki.shoes.colors[e.shoes],l=e.build==="slim",c=l?.2:.235,h=e.top!=="tshirt"&&e.top!=="vest",u=new mt(r).multiplyScalar(.7).getHex(),d=new Qt,p=new Qt;d.add(p);let f=[qt(Jt(new oe(.15,.155,.2,8).scale(1,1,.75),0,1,0),o),qt(Jt(new oe(l?.19:.215,l?.15:.165,.42,8).scale(1,1,.66),0,1.22,0),r),qt(Jt(Xe(c*2,.1,.2),0,1.42,0),r),qt(Jt(new oe(.05,.058,.12,7),0,1.5,.01),n),qt(Jt(Xe(.31,.05,.22),0,.92,0),3811866)];if(e.top==="jacket"&&(f.push(qt(Jt(Xe(.02,.4,.02),0,1.22,.142),10132122)),f.push(qt(Jt(Xe(.16,.06,.18),0,1.47,.02),u))),e.top==="hoodie"&&(f.push(qt(Jt(new Us(.09,.04,5,8,Math.PI),0,1.47,-.07,0,0,Math.PI),r)),f.push(qt(Jt(Xe(.18,.1,.03),0,1.12,.14),u))),e.top==="vest"){f.push(qt(Jt(Xe(.36,.34,.25),0,1.22,0),5134906));for(let R of[-.09,.09])f.push(qt(Jt(Xe(.1,.09,.04),R,1.18,.135),4082222))}e.extra==="backpack"&&(f.push(qt(Jt(Xe(.3,.38,.16),0,1.2,-.2),5917234)),f.push(qt(Jt(Xe(.26,.12,.05),0,1.1,-.3),4865064))),e.extra==="scarf"&&f.push(qt(Jt(new Us(.075,.035,5,10),0,1.47,.01,Math.PI/2),12070954)),p.add(hh(f));let x=new Qt;x.position.set(0,1.55,.02),p.add(x);let m=[qt(Jt(new Ie(.135,1).scale(1,1.1,1.05),0,.14,0),n,.03)];m.push(qt(Jt(Xe(.045,.05,.04),0,.12,.14),n,.03));for(let R of[-.05,.05])m.push(qt(Jt(Xe(.04,.025,.01),R,.16,.135),16053488,0)),m.push(qt(Jt(Xe(.018,.022,.01),R,.16,.141),2760214,0)),m.push(qt(Jt(Xe(.05,.014,.012),R,.19,.137,0,0,R>0?-.08:.08),s,0));m.push(qt(Jt(Xe(.06,.012,.01),0,.07,.138),9062970,0));for(let R of[-.14,.14])m.push(qt(Jt(Xe(.025,.05,.035),R,.13,0),n,.03));e.face==="stubble"&&m.push(qt(Jt(Xe(.2,.08,.06).translate(0,0,0),0,.05,.1),new mt(s).lerp(new mt(n),.55).getHex(),.05)),e.face==="beard"&&(m.push(qt(Jt(Xe(.22,.12,.08),0,.04,.095),s)),m.push(qt(Jt(Xe(.09,.05,.05),0,-.03,.12),s))),(e.face==="moustache"||e.face==="beard")&&m.push(qt(Jt(Xe(.08,.02,.02),0,.09,.142),s));let g=e.hat!=="none"&&e.hat!=="bandana";if((e.hair==="short"||e.hair==="curly"||e.hair==="long"||e.hair==="ponytail")&&m.push(qt(Jt(new Ie(.146,1).scale(1.02,1.04,1),0,.165,-.026),s,.02)),e.hair==="buzz"&&!g&&m.push(qt(Jt(new Zn(.143,8,5,0,Math.PI*2,0,Math.PI*.42),0,.165,0),new mt(s).lerp(new mt(n),.3).getHex())),e.hair==="curly")for(let R=0;R<7;R++){let P=R/7*Math.PI*2;m.push(qt(Jt(new Ie(.045,0),Math.sin(P)*.12,.26,Math.cos(P)*.11-.02),s))}if(e.hair==="long"&&m.push(qt(Jt(Xe(.27,.26,.08),0,.03,-.11),s)),e.hair==="ponytail"&&m.push(qt(Jt(xi(.04,.025,.22),0,.2,-.15,-.5),s)),e.hat==="cap"&&(m.push(qt(Jt(new Zn(.152,8,5,0,Math.PI*2,0,Math.PI*.48),0,.18,0),r)),m.push(qt(Jt(Xe(.2,.02,.13),0,.2,.17),u))),e.hat==="beanie"&&(m.push(qt(Jt(new Zn(.155,8,5,0,Math.PI*2,0,Math.PI*.55),0,.17,0),3820122)),m.push(qt(Jt(new oe(.157,.157,.05,8),0,.2,0),3030090))),e.hat==="bandana"&&m.push(qt(Jt(new oe(.146,.146,.05,8),0,.22,0),12070954)),e.hat==="helmet"&&(m.push(qt(Jt(new Zn(.17,8,5,0,Math.PI*2,0,Math.PI*.5),0,.17,0),5134906)),m.push(qt(Jt(new oe(.18,.18,.03,8),0,.17,0),4082222))),e.extra==="glasses"){for(let R of[-.05,.05])m.push(qt(Jt(Xe(.055,.04,.012),R,.16,.146),1710618,0));m.push(qt(Jt(Xe(.04,.01,.01),0,.17,.146),1710618,0))}x.add(hh(m));let _=()=>{let R=[qt(h?xi(.058,.05,.3):xi(.062,.058,.13),r)];return h||R.push(qt(Jt(xi(.048,.044,.18),0,-.12,0),n,.03)),R.push(h?qt(Jt(xi(.048,.04,.27),0,-.3,0),r):qt(Jt(xi(.044,.036,.27),0,-.3,0),n,.03)),h&&R.push(qt(Jt(xi(.042,.042,.04),0,-.55,0),u)),R.push(qt(Jt(Xe(.07,.085,.04),0,-.62,.005),n,.03)),hh(R)},v=new Qt,M=new Qt;v.position.set(c+.02,1.41,0),M.position.set(-c-.02,1.41,0),v.add(_()),M.add(_()),p.add(v,M);let S=new Qt;S.position.set(0,-.6,.02),M.add(S);let T=()=>{let R=[];return e.pants==="shorts"?(R.push(qt(xi(.1,.085,.3),o)),R.push(qt(Jt(xi(.065,.055,.18),0,-.28,0),n,.03))):R.push(qt(xi(.095,.075,.46),o)),R.push(e.pants==="shorts"?qt(Jt(xi(.06,.05,.42),0,-.44,0),n,.03):qt(Jt(xi(.074,.062,.42),0,-.44,0),o)),e.pants==="cargo"&&R.push(qt(Jt(Xe(.05,.13,.12),.09,-.3,0),new mt(o).multiplyScalar(.8).getHex())),R.push(qt(Jt(Xe(.11,.08,.26),0,-.885,.05),a)),R.push(qt(Jt(Xe(.115,.025,.27),0,-.915,.05),1710618,0)),hh(R)},y=new Qt,b=new Qt;return y.position.set(.1,.93,0),b.position.set(-.1,.93,0),y.add(T()),b.add(T()),p.add(y,b),d.traverse(R=>{R.isMesh&&(R.castShadow=!!t.shadow)}),{root:d,body:p,head:x,armL:v,armR:M,legL:y,legR:b,hand:S,avatar:e}}function um(i){i.root.traverse(t=>{t.isMesh&&t.geometry.dispose()})}var zd={},Hd=(i,t,e,n=!1)=>{let s=`${i},${t},${e},${n}`;if(!zd[s]){let r=new at(i,t,e);n&&r.translate(0,-t/2,0),zd[s]=r}return zd[s]},kd=new Map,Gd=(i,t=0)=>{let e=`${i}|${t}`;return kd.has(e)||kd.set(e,new je({color:i,emissive:t,flatShading:!0})),kd.get(e)};function $1(){let i=new Qt,t=new kt(Hd(.08,.32,.1),Gd(2830134));t.position.set(0,-.12,.05),i.add(t);let e=new kt(Hd(.07,.1,.16),Gd(5913378));e.position.set(0,.02,-.04),i.add(e);let n=new Ke;return n.position.set(0,-.3,.05),i.add(n),i.userData.muzzle=n,i}var Xn=(i,t,e,n,s,r,o,a)=>{let l=new kt(Hd(t,e,n),Gd(a));return l.position.set(s,r,o),l.castShadow=!0,i.add(l),l};function Vd(i){if(i==="pistol"||!i)return $1();let t=new Qt,e=2830134,n=1842980,s=6964264,r=-.4;i==="shotgun"?(Xn(t,.07,.62,.07,0,-.3,.07,e),Xn(t,.08,.32,.06,0,-.28,0,n),Xn(t,.09,.16,.1,0,-.2,.01,s),Xn(t,.1,.2,.12,0,.04,.04,e),Xn(t,.08,.32,.12,0,.26,-.02,s),r=-.62):i==="smg"?(Xn(t,.1,.34,.12,0,-.08,.05,n),Xn(t,.05,.18,.05,0,-.32,.07,e),Xn(t,.06,.06,.24,0,-.06,-.12,e),Xn(t,.06,.08,.14,0,.06,-.05,n),Xn(t,.04,.2,.04,0,.2,.06,e),r=-.42):i==="rifle"&&(Xn(t,.06,.82,.06,0,-.4,.07,e),Xn(t,.1,.5,.12,0,-.12,.03,s),Xn(t,.07,.24,.08,0,-.08,.16,n),Xn(t,.08,.04,.09,0,-.22,.16,n),Xn(t,.09,.3,.13,0,.28,-.01,s),r=-.82);let o=new Ke;return o.position.set(0,r,.07),t.add(o),t.userData.muzzle=o,t}var Z1=5.2,J1=8.2,K1=22,j1=7.5,Q1=.35,dm=4,tb=1.75,Wd=.85,uh=new I,dh=class{constructor(t,e,n=null,s=null){this.scene=t,this.ground=e,this.houses=n,this.gun=Vd("pistol"),this.gunId="pistol",this.setAvatar(s),this.pos=new I,this.vel=new I,this.yaw=0,this.pitch=0,this.maxHp=100,this.hp=100,this.speedMul=1,this.onGround=!0,this.walkT=0,this.recoil=0,this.hurtT=0,this.idleT=0,this.dir=new I,this.camPos=new I,this.pivot=new I}setAvatar(t){let e=this.rig;this.rig=hm(t,{shadow:!0}),this.rig.hand.add(this.gun),e&&(this.rig.root.position.copy(e.root.position),this.rig.root.rotation.copy(e.root.rotation),this.rig.root.visible=e.root.visible,this.scene.remove(e.root),um(e)),this.scene.add(this.rig.root)}setGun(t){t!==this.gunId&&(this.rig.hand.remove(this.gun),this.gun=Vd(t),this.gunId=t,this.rig.hand.add(this.gun))}spawn(t,e,n){this.pos.set(t,this.ground.height(t,e),e),this.vel.set(0,0,0),this.yaw=n,this.pitch=-.08,this.hp=this.maxHp,this.onGround=!0,this.hurtT=0}forward(t){return t.set(Math.sin(this.yaw),0,Math.cos(this.yaw))}update(t,e){let n=this.ground,s=Math.sin(this.yaw),r=Math.cos(this.yaw),o=-r,a=s,l=e.mx,c=e.mz,h=Math.hypot(l,c);h>1&&(l/=h,c/=h);let u=n.wading(this.pos.x,this.pos.z),d=(e.sprint&&c>.2&&!u?J1:Z1)*(u?.55:1)*this.speedMul,p=(s*c+o*l)*d,f=(r*c+a*l)*d,x=this.onGround?14:3;this.vel.x+=(p-this.vel.x)*Math.min(1,x*t),this.vel.z+=(f-this.vel.z)*Math.min(1,x*t);let m=this.pos.x+this.vel.x*t;n.walkable(m,this.pos.z)?this.pos.x=m:this.vel.x=0;let g=this.pos.z+this.vel.z*t;n.walkable(this.pos.x,g)?this.pos.z=g:this.vel.z=0,this.houses&&this.houses.collide(this.pos,Q1,this.pos.y),e.jump&&this.onGround&&(this.vel.y=j1,this.onGround=!1),this.vel.y-=K1*t,this.pos.y+=this.vel.y*t;let _=n.height(this.pos.x,this.pos.z);this.pos.y<=_?(this.pos.y=_,this.vel.y=0,this.onGround=!0):this.onGround&&this.pos.y-_<.6&&this.vel.y<=0?this.pos.y=_:this.onGround=!1;let v=Math.hypot(this.vel.x,this.vel.z);this.walkT+=t*v*1.7;let M=Math.sin(this.walkT)*Math.min(1,v/4)*.8,S=this.rig;S.legL.rotation.x=this.onGround?M:-.6,S.legR.rotation.x=this.onGround?-M:.3,S.root.position.copy(this.pos),S.root.rotation.y=this.yaw,S.body.position.y=this.onGround?Math.abs(Math.cos(this.walkT))*Math.min(1,v/4)*.06:0,this.recoil=Math.max(0,this.recoil-t*8);let T=-Math.PI/2-this.pitch*.9;S.armR.rotation.set(T-this.recoil*.22,0,0),S.armL.rotation.set(T+.1,0,-.5),S.head.rotation.set(-this.pitch*.5,0,0),this.hurtT=Math.max(0,this.hurtT-t)}idle(t){this.idleT+=t;let e=this.rig,n=this.idleT;e.root.position.copy(this.pos),e.root.rotation.y=this.yaw,e.legL.rotation.x=0,e.legR.rotation.x=0,e.body.position.y=Math.sin(n*1.6)*.008,e.armR.rotation.set(-.25+Math.sin(n*1.6)*.03,0,.12),e.armL.rotation.set(Math.sin(n*1.6+1)*.03,0,-.1),e.head.rotation.set(Math.sin(n*.5)*.06,Math.sin(n*.37)*.35,0)}placeCamera(t){let e=Math.cos(this.pitch);this.dir.set(Math.sin(this.yaw)*e,Math.sin(this.pitch),Math.cos(this.yaw)*e);let n=-Math.cos(this.yaw),s=Math.sin(this.yaw);if(this.pivot.set(this.pos.x+n*Wd,this.pos.y+tb,this.pos.z+s*Wd),this.houses){uh.set(n,0,s);let a=this.houses.rayHit({x:this.pos.x,y:this.pivot.y,z:this.pos.z},uh,0,Wd+.25);a>=0&&this.pivot.set(this.pos.x+n*Math.max(0,a-.25),this.pivot.y,this.pos.z+s*Math.max(0,a-.25))}let r=dm;if(this.houses){uh.copy(this.dir).negate();let a=this.houses.rayHit(this.pivot,uh,0,dm+.3);a>=0&&(r=Math.max(.6,a-.3))}this.camPos.copy(this.pivot).addScaledVector(this.dir,-r);let o=this.ground.height(this.camPos.x,this.camPos.z)+.4;this.camPos.y<o&&(this.camPos.y=o),t.position.copy(this.camPos),t.lookAt(this.pivot.x+this.dir.x*20,this.pivot.y+this.dir.y*20,this.pivot.z+this.dir.z*20),this.camBack=r}muzzleWorld(t){return this.gun.userData.muzzle.getWorldPosition(t)}damage(t){this.hp<=0||(this.hp=Math.max(0,this.hp-t),this.hurtT=.35)}};var fm=[9214588,10263176,8161900,10722186,9080710],pm=[9074272,7240842,9325632,11051144,6188626,6971512],mm=[5660782,6969926,7368806,5003882],eb=new mt(6183016),nb=new mt(5134906),ib=new mt(4596255),bo=12365452,fh=2758421,sb=3814440,gm=[2761760,4077100,5919816],Ua=8,ji=.95,rb=new je({vertexColors:!0,flatShading:!0}),ob=[new he({color:15134346}),new he({color:15922404}),new he({color:16742986})],xm={runner:new he({color:16726570}),spitter:new he({color:10288954}),bloater:new he({color:16769098}),brute:new he({color:16747050}),boss:new he({color:14174975})},mh=["walker","runner","brute","spitter","bloater","boss"];function ab(i){let t=i>>>0;return()=>{t=t+1831565813>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}var ph=(i,t,e,n)=>Math.sin(i*9.1+n)*Math.sin(t*7.3+n*1.7)*Math.sin(e*8.3+n*.6)+.5*Math.sin(i*23+t*19+e*17+n);function Er(i,{jitter:t=0,rand:e,color:n}){let s=i.attributes.position;if(t){let c=new Map;for(let h=0;h<s.count;h++){let u=`${s.getX(h).toFixed(3)},${s.getY(h).toFixed(3)},${s.getZ(h).toFixed(3)}`,d=c.get(u);d||(d=[(e()-.5)*t,(e()-.5)*t,(e()-.5)*t],c.set(u,d)),s.setXYZ(h,s.getX(h)+d[0],s.getY(h)+d[1],s.getZ(h)+d[2])}}let r=i.index?i.toNonIndexed():i,o=r.attributes.position,a=new Float32Array(o.count*3),l=new mt;for(let c=0;c<o.count;c+=3){let h=(o.getX(c)+o.getX(c+1)+o.getX(c+2))/3,u=(o.getY(c)+o.getY(c+1)+o.getY(c+2))/3,d=(o.getZ(c)+o.getZ(c+1)+o.getZ(c+2))/3;n(l,h,u,d);for(let p=0;p<3;p++)a[(c+p)*3]=l.r,a[(c+p)*3+1]=l.g,a[(c+p)*3+2]=l.b}return r.setAttribute("color",new Ze(a,3)),r.deleteAttribute("uv"),r.computeVertexNormals(),r}var ne=(i,t,e,n,s=0,r=0,o=0)=>(i.rotateX(s),i.rotateY(r),i.rotateZ(o),i.translate(t,e,n),i),wr=(i,t,e,n=6)=>{let s=new oe(i,t,e,n,2);return s.translate(0,-e/2,0),s};function lb(i,t){let e=new mt(fm[t%fm.length]).offsetHSL(0,0,(i()-.5)*.06),n=i()*100;return{skinFn:a=>(l,c,h,u)=>{let d=ph(c,h,u,n);l.copy(e),d>.45?l.lerp(eb,.55):d<-.55&&l.lerp(nb,.5),a&&ph(c*2,h*2,u*2,n+9)>.95&&l.lerp(ib,.8),l.multiplyScalar(.88+i()*.16)},clothFn:a=>{let l=new mt(a);return(c,h,u,d)=>{c.copy(l).multiplyScalar(.78+.25*(.5+.5*ph(h*1.5,u*1.5,d*1.5,n+3))),ph(h*3,u*3,d*3,n+5)>.95&&c.multiplyScalar(.6),c.multiplyScalar(.85+.2*Math.min(1,Math.max(0,u))+i()*.08)}},flat:a=>{let l=new mt(a);return c=>{c.copy(l).multiplyScalar(.9+i()*.2)}}}}function cb(i,t="walker"){let e=ab(1e3+i*7919+mh.indexOf(t)*104729),n=lb(e,i),s=pm[Math.floor(e()*pm.length)],r=mm[Math.floor(e()*mm.length)],o=t==="boss",a=t==="brute"||o,l=t==="bloater",c=t==="spitter",h=t==="runner",u=i%2===0&&!a&&!l,d=i%3===0?"L":i%3===1?"R":"",p=e()<.6?e()<.5?"L":"R":"",f=e()<.5?"L":"R",x={jitter:.012,rand:e},m=(L,H=!0)=>Er(L,{...x,color:n.skinFn(H)}),g=(L,H)=>Er(L,{...x,color:n.clothFn(H)}),_=(L,H)=>Er(L,{rand:e,color:n.flat(H)}),v=a?null:s,M=L=>v?g(L,v):m(L),S=[g(ne(new oe(.15,.16,.2,7,1),0,1,0),r),M(ne(new oe(a?.27:h?.17:.2,.15,.44,7,2).scale(1,1,a?.8:.66),0,1.22,0)),M(ne(new at(a?.62:h?.42:.46,a?.16:.1,a?.26:.19),0,a?1.4:1.42,-.01)),m(ne(new oe(a?.09:.045,a?.11:.055,.14,6),0,1.5,.01))],T=[];if(a){S.push(m(ne(new Ie(.2,1).scale(1.4,.8,.9),0,1.42,-.1))),S.push(_(ne(new Us(.16,.025,4,10).rotateX(Math.PI/2),0,1.08,0),5917232));for(let L=0;L<3;L++)S.push(_(ne(new at(.16,.018,.02),(e()-.5)*.2,1.15+L*.08,.2,0,0,(e()-.5)*.8),fh))}if(o){for(let L=0;L<7;L++)S.push(Er(ne(new fn(.035+e()*.02,.16+e()*.12,4),(e()-.5)*.36,1.2+L*.045,-.2-e()*.05,-.9-e()*.4,0,(e()-.5)*.5),{jitter:.005,rand:e,color:n.flat(bo)}));for(let L of[-.3,.3])for(let H=0;H<3;H++)S.push(Er(ne(new fn(.03,.14,4),L+(e()-.5)*.08,1.5,(e()-.5)*.1,(e()-.5)*.6,0,-Math.sign(L)*(.4+e()*.5)),{rand:e,color:n.flat(bo)}));T.push(ne(new Ie(.075,0),.04,1.28,.22));for(let L=0;L<6;L++)T.push(ne(new Ie(.02+e()*.02,0),(e()-.5)*.4,1.05+e()*.35,.2));for(let L=0;L<5;L++)S.push(m(ne(new Ie(.06+e()*.05,0),(e()-.5)*.45,1.1+e()*.35,-.1+(e()-.5)*.3)))}if(l){S.push(m(ne(new Ie(.3,1).scale(1.05,1,1),0,1.12,.08)));for(let L=0;L<9;L++){let H=(e()-.5)*2.6,U=.95+e()*.35;T.push(ne(new Ie(.028+e()*.025,0),Math.sin(H)*.31,U,.08+Math.cos(H)*.3))}}if(c){for(let L=0;L<5;L++)T.push(ne(new Ie(.045+e()*.025,0),(L%2?1:-1)*(.035+e()*.03),1.46+(L>>1)*.035,.06));for(let L=0;L<6;L++){let H=e()*Math.PI*2;T.push(ne(new Ie(.04+e()*.04,0),Math.cos(H)*.2,1.3+e()*.14,-.1+Math.sin(H)*.06))}S.push(m(ne(new Ie(.09,1).scale(1.3,1,1),0,1.48,.03)))}if(v)for(let L=0;L<6;L++){let H=L/6*Math.PI*2+e();S.push(g(ne(new fn(.035,.08+e()*.07,3),Math.sin(H)*.15,.98,Math.cos(H)*.1,Math.PI),v))}if(u){let L=e()<.5?-1:1;S.push(_(ne(new at(.17,.23,.03),.065*L,1.25,.122),fh));for(let H=0;H<4;H++){let U=H===1?.07:.11+e()*.05;S.push(Er(ne(new at(U,.016,.022),.065*L+(.14-U)*.3*L,1.16+H*.052+(e()-.5)*.01,.138,0,0,L*(.2+e()*.15)),{jitter:.006,rand:e,color:n.flat(bo)}))}}else l||S.push(_(ne(new at(.1,.07,.02),(e()-.5)*.2,1.12+e()*.2,a?.21:.135),3810336));let y=[m(ne(new Ie(.145,1).scale(1,1.12,1.05),0,.14,0))];y.push(m(ne(new at(.17,.05,.08),0,.17,.09),!1));for(let L of[-.05,.05])y.push(_(ne(new at(.055,.04,.03),L,.135,.125),fh));y.push(_(ne(new at(.03,.035,.03),0,.09,.14),fh));for(let L=0;L<6;L++)e()>.3&&y.push(_(ne(new at(.018,.03,.015),-.045+L*.018,.045,.128),bo));let b=gm[Math.floor(e()*gm.length)];for(let L=0;L<3+Math.floor(e()*5);L++)y.push(_(ne(new at(.06+e()*.05,.025,.06+e()*.05),(e()-.5)*.18,.25+e()*.03,(e()-.6)*.18,0,e()*3,0),b));y.push(m(ne(new at(.025,.06,.04),e()<.5?-.135:.135,.12,0)));let R=[m(ne(new at(c?.15:.13,.045,c?.13:.11),0,-.03,.05))];c&&R.push(_(ne(new at(.1,.012,.08),0,-.005,.06),6989866));for(let L=0;L<5;L++)e()>.35&&R.push(_(ne(new at(.017,.025,.014),-.036+L*.018,-.002,.1),bo));let P=[],A=.016+e()*.006;for(let L of[-.05,.05])P.push(ne(new at(A,A,.01),L+(e()-.5)*.01,.135,.142));let N=(L,H=!1)=>{L=L||!v;let U=(a?1.7:h?.9:1)*(H?1.45:1),W=[L?m(wr(.05*U,.042*U,.3)):g(wr(.062*U,.052*U,.3),s)];if(a){if(W.push(m(ne(wr(.042*U,.032*U*1.2,.28),0,-.3,0))),W.push(m(ne(new at(.13*U/1.7,.12*U/1.7,.06*U/1.7),0,-.63,0))),H)for(let F=0;F<3;F++)W.push(Er(ne(new fn(.025,.12,4),-.04+F*.04,-.72,.03,Math.PI),{rand:e,color:n.flat(bo)}));return W}if(!L)for(let F=0;F<3;F++)W.push(g(ne(new fn(.025,.06,3),(e()-.5)*.08,-.31,(e()-.5)*.08,Math.PI),s));W.push(m(ne(wr(.042,.032,.28),0,-.3,0))),W.push(m(ne(new at(.07,.08,.03),0,-.62,0)));for(let F=0;F<3;F++)W.push(m(ne(new at(.014,.07,.014),-.022+F*.022,-.69,.012,.35,0,0),!1)),W.push(_(ne(new at(.014,.018,.014),-.022+F*.022,-.728,.03,.6,0,0),sb));return W},G=(L,H)=>{let U=a?1.45:1,W=[g(wr(.092*U,.072*U,.44),r)];if(L){W.push(m(ne(wr(.055,.04,.42),0,-.44,0)));for(let F=0;F<4;F++)W.push(g(ne(new fn(.03,.08,3),(e()-.5)*.1,-.47,(e()-.5)*.1,Math.PI),r))}else W.push(g(ne(wr(.07,.058,.42),0,-.44,0),r));return W.push(H?m(ne(new at(.085,.06,.22),0,-.89,.05)):_(ne(new at(.1,.075,.25),0,-.885,.05),2761760)),W},D=L=>vo(L,!1);return{glow:T.length?vo(T,!1):null,glowMat:xm[t]||null,body:D(S),head:D(y),jaw:D(R),eyes:vo(P,!1),armL:D(N(d==="L")),armR:D(N(d==="R",o)),legL:D(G(p==="L",f==="L")),legR:D(G(p==="R",f==="R")),eye:xm[t]||ob[i%5===4?2:i%2],tilt:(e()-.5)*.7,limp:e()<.5?"L":"R",reach:e()<.5?"L":"R"}}var ym={};function gh(i,t=1,e="walker"){let n=(i%Ua+Ua)%Ua,s=`${e}${n}`,r=ym[s]||(ym[s]=cb(n,e)),o=(g,_=rb)=>new kt(g,_),a=new Qt,l=new Qt;a.add(l);let c=new Qt;c.position.y=ji,l.add(c);let h=o(r.body);h.position.y=-ji,c.add(h),r.glow&&h.add(o(r.glow,r.glowMat));let u=new Qt;u.position.set(0,1.56-ji,.02),c.add(u),u.add(o(r.head)),u.add(o(r.eyes,r.eye));let d=new Qt;d.position.set(0,.06,.01),u.add(d),d.add(o(r.jaw));let p=new Qt,f=new Qt;p.position.set(.25,1.41-ji,0),f.position.set(-.25,1.41-ji,0),p.add(o(r.armL)),f.add(o(r.armR)),c.add(p,f);let x=new Qt,m=new Qt;return x.position.set(.1,.93,0),m.position.set(-.1,.93,0),x.add(o(r.legL)),m.add(o(r.legR)),l.add(x,m),a.scale.setScalar(t),{root:a,body:l,spine:c,head:u,jaw:d,armL:p,armR:f,legL:x,legR:m,tilt:r.tilt,limp:r.limp,reach:r.reach}}var Xd=[[1.69,.24,!0],[1.2,.3,!1],[.55,.28,!1]],Rr={walker:{name:"Walker",hp:100,speed:1.7,dmg:10,reach:1.35,rate:1.1,scale:1,radius:.45,coins:5,knock:1,color:"#ff2a2a",hits:Xd,tip:"Slow, but they come in crowds."},runner:{name:"Runner",hp:55,speed:4.4,dmg:7,reach:1.3,rate:.75,scale:.95,radius:.4,coins:6,knock:1.4,color:"#ff9a2a",hits:Xd,gait:"run",tip:"Fast and weak. Shoot them before they reach you."},brute:{name:"Brute",hp:450,speed:1.3,dmg:26,reach:1.75,rate:1.7,scale:1.32,radius:.75,coins:20,knock:.15,color:"#c01830",doorDmg:70,charge:{speed:3.2,time:1.5,cool:6,min:5,max:18},hits:[[1.69,.24,!0],[1.25,.4,!1],[.55,.34,!1]],tip:"Huge and tough. It charges, and it smashes doors."},spitter:{name:"Spitter",hp:85,speed:1.5,dmg:6,reach:1.3,rate:1.2,scale:1,radius:.45,coins:9,knock:1,color:"#8cff3a",hits:Xd,ranged:{min:7,max:17,rate:3.2,dmg:12},tip:"Keeps its distance and spits acid. Do not stand in the puddles."},bloater:{name:"Bloater",hp:140,speed:1.15,dmg:0,reach:0,rate:1,scale:1.06,radius:.55,coins:10,knock:.6,color:"#ffd84a",explode:{radius:4.5,dmg:38,zdmg:160,door:160,fuse:.9,trigger:2.4},hits:[[1.69,.24,!0],[1.15,.42,!1],[.55,.28,!1]],tip:"Explodes when it gets close. Shoot it near other zombies."},boss:{name:"The Abomination",hp:4e3,speed:1.45,dmg:35,reach:2.6,rate:1.8,scale:2.1,radius:1.3,coins:250,knock:0,color:"#d84aff",doorDmg:400,boss:!0,hits:[[1.69,.26,!0],[1.25,.42,!1],[.55,.36,!1]],charge:{speed:2.4,time:1.6,cool:7,min:6,max:22},slam:{radius:6.5,dmg:30,windup:.9,cool:4.5,range:5.5},rock:{rate:3.4,dmg:22,min:9,max:45},summon:{n:4,cool:15},tip:"Aim for the head. Keep moving when it raises its arms."}},Fa={speed:1},qd=new I,So=new I,Tr=new I,_m=0,hb=0,Ar=class{constructor(t,e,n={}){this.id=++hb,this.type=t,this.T=Rr[t],this.rig=gh(Math.floor(Math.random()*Ua),this.T.scale*(.95+Math.random()*.1),t),this.size=this.rig.root.scale.x,this.baseSize=this.size,e.add(this.rig.root),this.scene=e,this.pos=new I,this.vel=new I,this.knock=new I,this.maxHp=this.hp=this.T.hp*(n.hpMul||1),this.alive=!0,this.dead=!1,this.face=0,this.walkT=Math.random()*6,this.atkT=0,this.swing=0,this.rise=1,this.deathT=0,this.hitT=0,this.groanT=2+Math.random()*6,this.speedMul=.85+Math.random()*.3,this.twitchT=1+Math.random()*3,this.twitch=0,this.chargeT=0,this.chargeCool=2+Math.random()*3,this.spitT=1.5+Math.random()*2,this.spitAnim=0,this.fuse=-1,this.boomT=-1,this.exploded=!1,this.phase=1,this.slamT=0,this.slamCool=3,this.slamAnim=0,this.rockT=2,this.throwAnim=0,this.summonT=6}place(t,e,n){this.pos.set(t,n.height(t,e),e),this.rise=1,this.rig.root.position.copy(this.pos)}hitTest(t,e,n){if(!this.alive||this.rise>.5)return null;let s=null,r=this.size;for(let[o,a,l]of this.T.hits){this.part(o,Tr),qd.set(Tr.x-t.x,Tr.y-t.y,Tr.z-t.z);let c=qd.dot(e),h=qd.lengthSq()-(a*r)**2;if(c<0&&h>0)continue;let u=c*c-h;if(u<0)continue;let d=c-Math.sqrt(u);d>0&&d<n&&(!s||d<s.t)&&(s={t:d,head:l,z:this})}return s}damage(t,e){return this.alive?(this.hp-=t,this.hitT=.12,e&&this.knock.addScaledVector(e,2.2*this.T.knock).setY(0),this.hp<=0?(this.alive=!1,this.deathT=0,e&&(this.face=Math.atan2(-e.x,-e.z)),this.T.explode&&!this.exploded&&(this.boomT=.12),!0):!1):!1}update(t,e,n,s,r,o=null,a=null,l=null){let c=this.rig,h=this.T;if(_m+=t/Math.max(1,n.length),!this.alive){if(this.deathT+=t,this.boomT>=0&&(this.boomT-=t,this.boomT<0)){this.exploded=!0,l&&l.explode&&l.explode(this),this.dead=!0;return}c.body.rotation.x=-Math.min(1,this.deathT/.45)*1.45,c.spine.rotation.x*=Math.max(0,1-6*t),c.jaw.rotation.x=.6,c.root.position.copy(this.pos),this.deathT>.55&&this.boomT<0&&(this.dead=!0);return}if(this.rise>0){this.rise=Math.max(0,this.rise-t*(h.gait==="run"?1.8:1.2)),c.root.position.set(this.pos.x,this.pos.y-this.rise*1.9*this.size,this.pos.z),c.armL.rotation.x=c.armR.rotation.x=-Math.PI*(.5+this.rise*.45),c.jaw.rotation.x=.5,c.root.rotation.y=this.face=Math.atan2(e.pos.x-this.pos.x,e.pos.z-this.pos.z);return}let u=e.pos.x-this.pos.x,d=e.pos.z-this.pos.z,p=Math.hypot(u,d),f=e.hp>0,x=o&&f?o.nav(this.pos,e.pos):null,m=x&&x.door,g=!x||x.x===e.pos.x&&x.z===e.pos.z,_=g&&!(o&&o.segBlocked(this.pos,e.pos)),v=x?x.x-this.pos.x:u,M=x?x.z-this.pos.z:d,S=!1;if(h.boss&&o&&f){let Y=o.houseOf(e.pos.x,e.pos.z);if(Y&&Y.passable()){let z=Y.doorPoint("out",1.6);v=z.x-this.pos.x,M=z.z-this.pos.z,S=Math.hypot(v,M)<.8}}let T=Math.hypot(v,M),y=0,b=0,R=0;if(f&&!m&&!S&&(g?p>h.reach*.8:T>.05)&&(y=h.speed*this.speedMul*Fa.speed,b=v/T,R=M/T,this.detourT>0)){let Y=Math.cos(1.3*this.detour),z=Math.sin(1.3*this.detour),st=b*Y-R*z;R=b*z+R*Y,b=st}if(h.boss&&this.bossAI(t,p,_,f,l,()=>{y=0},Y=>{y*=Y}),h.charge&&(!h.boss||this.phase===3)&&(this.chargeCool-=t,this.chargeT<=0&&this.chargeCool<=0&&_&&p>h.charge.min&&p<h.charge.max&&(this.chargeT=h.charge.time,this.chargeCool=h.charge.cool,l&&l.roar&&l.roar(this)),this.chargeT>0&&(this.chargeT-=t,y>0&&(y*=h.charge.speed))),h.ranged){let Y=h.ranged;this.spitT-=t,_&&p<Y.max&&(p>Y.min?y=0:p>2.2&&(y=h.speed*.7,b=-u/p,R=-d/p),this.spitT<=0&&p>2.2&&(this.spitT=Y.rate*(.85+Math.random()*.3),this.spitAnim=1,this.spitDone=!1)),this.spitAnim>0&&(this.spitAnim=Math.max(0,this.spitAnim-t*1.8),y*=.2,!this.spitDone&&this.spitAnim<.45&&(this.spitDone=!0,l&&l.spit&&l.spit(this,this.part(1.62,new I),e)))}if(h.explode){let Y=h.explode;if(this.fuse<0&&(_&&p<Y.trigger||m)&&(this.fuse=0),this.fuse>=0){this.fuse+=t,y*=.3;let z=this.fuse/Y.fuse;if(c.root.scale.setScalar(this.baseSize*(1+.12*z+Math.sin(this.fuse*(10+30*z))*.04*z)),this.fuse>=Y.fuse){this.alive=!1,this.hp=0,this.exploded=!0,this.dead=!0,l&&l.explode&&l.explode(this);return}}}for(let Y of n){if(Y===this||!Y.alive)continue;let z=this.pos.x-Y.pos.x,st=this.pos.z-Y.pos.z,ht=z*z+st*st,Pt=h.radius+Y.T.radius;if(ht<Pt*Pt&&ht>1e-6){let ut=Math.sqrt(ht),Bt=(Pt-ut)/Pt;b+=z/ut*Bt*1.5,R+=st/ut*Bt*1.5}}let P=Math.hypot(b,R);P>1e-4&&(b/=P,R/=P);let A=b*y,N=R*y;if(y>0&&!s.walkable(this.pos.x+b*1.5,this.pos.z+R*1.5))for(let Y of[.7,-.7,1.4,-1.4,2.1,-2.1]){let z=Math.cos(Y),st=Math.sin(Y),ht=b*z-R*st,Pt=b*st+R*z;if(s.walkable(this.pos.x+ht*1.5,this.pos.z+Pt*1.5)){A=ht*y,N=Pt*y;break}}let G=s.wading(this.pos.x,this.pos.z)?.6:1,D=h.gait==="run"||this.chargeT>0?4:6;this.vel.x+=(A*G-this.vel.x)*Math.min(1,D*t),this.vel.z+=(N*G-this.vel.z)*Math.min(1,D*t);let L=this.pos.x+(this.vel.x+this.knock.x)*t,H=this.pos.z+(this.vel.z+this.knock.z)*t,U=this.pos.x,W=this.pos.z;if(s.walkable(L,H)&&(this.pos.x=L,this.pos.z=H),o&&o.collide(this.pos,Math.min(.5,.33*this.size),this.pos.y)&&y>0){let Y=Math.hypot(this.pos.x-U,this.pos.z-W);this.stuckT=Y<y*t*.35?(this.stuckT||0)+t:0,this.stuckT>.3&&!(this.detourT>0)&&(this.detour=u*R-d*b>0?1:-1,this.detourT=1.2,this.stuckT=0,this.chargeT=0)}this.detourT>0&&(this.detourT-=t),this.knock.multiplyScalar(Math.max(0,1-8*t)),this.pos.y=s.height(this.pos.x,this.pos.z);let F=h.ranged&&y>0&&b*u+R*d<0,X=(m?Math.atan2(x.door.doorCenter().x-this.pos.x,x.door.doorCenter().z-this.pos.z):y>0&&!g&&!F?Math.atan2(b,R):Math.atan2(u,d))-this.face;X=Math.atan2(Math.sin(X),Math.cos(X)),this.face+=X*Math.min(1,(this.chargeT>0?2:5)*t),this.atkT=Math.max(0,this.atkT-t);let K=h.dmg>0&&f&&p<h.reach*(this.size/h.scale)&&!(o&&o.segBlocked(this.pos,e.pos));if(m&&!h.explode){let Y=x.door;Y.locked?this.atkT===0&&(this.atkT=h.rate,this.swing=1,this.hitDone=!1,this.doorSwing=Y):(this.pushT=(this.pushT||0)+t,this.pushT>(h.doorDmg?.5:1.2)&&(Y.open=!0,this.pushT=0,a&&a(Y,!1,"open")))}else this.pushT=0;if(!m&&K&&this.atkT===0&&(this.atkT=h.rate,this.swing=1,this.hitDone=!1,this.doorSwing=null,this.chargeT=0),this.swing>0&&(this.swing=Math.max(0,this.swing-t*2.6),!this.hitDone&&this.swing<.55))if(this.hitDone=!0,this.doorSwing){let Y=this.doorSwing.hitDoor(h.doorDmg||h.dmg);a&&a(this.doorSwing,Y,"hit")}else p<h.reach*(this.size/h.scale)+.35&&!(o&&o.segBlocked(this.pos,e.pos))&&r(this,h.dmg);this.animate(t,p,m,f),c.root.position.copy(this.pos),c.root.rotation.y=this.face}bossAI(t,e,n,s,r,o,a){let l=this.T,c=this.hp/this.maxHp,h=c>.6?1:c>.3?2:3;if(h!==this.phase&&(this.phase=h,r&&r.phase&&r.phase(this,h),this.summonT=Math.min(this.summonT,1)),h===3&&a(1.5),this.slamCool-=t,this.slamAnim=Math.max(0,this.slamAnim-t*3),this.slamT>0){o(),this.slamT-=t,this.slamT<=0&&(this.slamAnim=1,this.slamCool=l.slam.cool*(h===3?.6:1),r&&r.slam&&r.slam(this));return}if(s&&this.slamCool<=0&&e<l.slam.range&&this.throwAnim===0){this.slamT=l.slam.windup,this.chargeT=0,r&&r.windup&&r.windup(this);return}h<2||(this.rockT-=t,this.throwAnim=Math.max(0,this.throwAnim-t*1.6),this.throwAnim>0?(a(.2),!this.thrown&&this.throwAnim<.45&&(this.thrown=!0,r&&r.rock&&r.rock(this,this.part(1.9,new I),l.rock.dmg))):s&&n&&this.rockT<=0&&e>l.rock.min&&e<l.rock.max&&(this.rockT=l.rock.rate*(h===3?.7:1),this.throwAnim=1,this.thrown=!1),this.summonT-=t,s&&this.summonT<=0&&(this.summonT=l.summon.cool,r&&r.summon&&r.summon(this,l.summon.n+(h===3?2:0))))}animate(t,e,n,s){let r=this.rig,o=this.T,a=Math.hypot(this.vel.x,this.vel.z),l=o.gait==="run"||this.chargeT>0,c=Math.min(1,a/(l?2.5:1.2));this.walkT+=t*(l?3+a*1.5:1.2+a*1.6);let h=Math.sin(this.walkT),u=r.limp==="L",d=this.swing>0?Math.sin(this.swing*Math.PI)*1.1:0;if(l){r.legL.rotation.x=h*c*1,r.legR.rotation.x=-h*c*1,r.body.position.y=-Math.abs(Math.cos(this.walkT))*c*.08;let x=s&&e<4;r.armL.rotation.set(x?-1.4+d:-h*c*1.1-.2,0,-.15),r.armR.rotation.set(x?-1.5+d:h*c*1.1-.2,0,.15),r.body.rotation.z=Math.sin(this.walkT)*.05,r.spine.rotation.x=this.hitT>0?-.2:.55*c+.2}else{r.legL.rotation.x=h*c*(u?.25:.6),r.legR.rotation.x=-h*c*(u?.6:.25),r.body.position.y=-Math.max(0,u?h:-h)*c*.07;let x=-Math.PI/2+.15+Math.sin(this.walkT*.5)*.12,m=-.35+Math.sin(this.walkT)*.2*c,g=s&&e<6||n,_=o.doorDmg?.5:0,v=r.reach==="L"||g?x-_:m,M=r.reach==="R"||g?x-.08-_:m;r.armL.rotation.set(v+d*(1+_),0,o.explode?-.45:-.1),r.armR.rotation.set(M+d*(1+_),0,o.explode?.45:.1),r.body.rotation.z=Math.sin(this.walkT*.5)*.07+(u?.05:-.05),r.spine.rotation.x=this.hitT>0?-.25:o.explode?.12:.38}if(o.boss){if(this.slamT>0){let x=1-this.slamT/o.slam.windup;r.armL.rotation.set(-2.9*Math.min(1,x*3),0,-.3),r.armR.rotation.set(-2.9*Math.min(1,x*3),0,.3),r.spine.rotation.x=-.3}else this.slamAnim>0&&(r.armL.rotation.set(-.9*this.slamAnim,0,-.2),r.armR.rotation.set(-.9*this.slamAnim,0,.2),r.spine.rotation.x=.8*this.slamAnim);this.throwAnim>0&&r.armR.rotation.set(this.throwAnim>.45?-3+(1-this.throwAnim)*.5:-1.2-this.throwAnim*3,0,.2)}let p=this.spitAnim>0?this.spitAnim>.45?-(1-this.spitAnim)*1.4:this.spitAnim*1.6:0;p&&(r.spine.rotation.x=.2-p*.5),this.twitchT-=t,this.twitchT<=0&&(this.twitchT=1.5+Math.random()*4,this.twitch=(Math.random()-.5)*1.2),this.twitch*=Math.max(0,1-6*t),r.head.rotation.set(-.15+Math.sin(this.walkT*.31)*.08-p*.6,Math.sin(this.walkT*.23)*.2+this.twitch*.5,r.tilt+this.twitch);let f=s&&e<6;r.jaw.rotation.x=this.spitAnim>0?.7:this.chargeT>0?.75:.25+Math.abs(Math.sin(_m*(f?9:2.5)+this.id))*(f?.35:.15),this.hitT=Math.max(0,this.hitT-t)}part(t,e){let n=this.size,s=this.rig.spine.rotation.x,r=Math.sin(this.face),o=Math.cos(this.face),a=0,l=t;return t>ji&&(a=Math.sin(s)*(t-ji),l=ji+Math.cos(s)*(t-ji)),e.set(this.pos.x+r*a*n,this.pos.y+this.rig.body.position.y+l*n,this.pos.z+o*a*n)}center(t){return this.part(1.2,t)}headPoint(t){return this.part(1.69,t)}dispose(){this.scene.remove(this.rig.root)}};function vm(i,t,e,n=30,s=58,r=null){let o=null;for(let a=0;a<30;a++){let l=Math.random()*Math.PI*2,c=n+Math.random()*(s-n),h=t.pos.x+Math.sin(l)*c,u=t.pos.z+Math.cos(l)*c;if(!i.dry(h,u)||r&&r.near(h,u,4))continue;if(So.set(h-t.pos.x,0,u-t.pos.z).normalize(),!(So.x*e.x+So.z*e.z>.35))return{x:h,z:u};o=o||{x:h,z:u}}return o}var ub=new he({color:10288954}),db=new he({color:8314922,transparent:!0,opacity:.7,depthWrite:!1}),fb=new Ie(.13,0),pb=new Ri(1.25,10).rotateX(-Math.PI/2),mb=new Ds(.38,0),gb=new je({color:7235160,flatShading:!0}),Mm=9,xh=class{constructor(t){this.scene=t,this.globs=[],this.puddles=[]}launch(t,e,n=12,s="acid"){let r=s==="rock",o=r?.7:.5,a=e.pos.x+e.vel.x*o+(Math.random()-.5)*1.2,l=e.pos.z+e.vel.z*o+(Math.random()-.5)*1.2,c=e.pos.y+1,h=a-t.x,u=l-t.z,d=Math.hypot(h,u),p=Math.min(r?2:1.5,Math.max(.45,d/(r?17:13))),f=new kt(r?mb:fb,r?gb:ub);f.position.copy(t),f.castShadow=r,this.scene.add(f),this.globs.push({m:f,p:t.clone(),v:new I(h/p,(c-t.y+.5*Mm*p*p)/p,u/p),dmg:n,life:3,rock:r})}update(t,e,n,s,r,o){for(let a=this.globs.length-1;a>=0;a--){let l=this.globs[a];l.life-=t,So.copy(l.p),l.v.y-=Mm*t,l.p.addScaledVector(l.v,t),l.m.position.copy(l.p),l.m.rotation.x+=t*8;let c=l.life<=0,h=!1;if(!c&&e.hp>0&&Math.hypot(l.p.x-e.pos.x,l.p.z-e.pos.z)<(l.rock?.85:.55)&&l.p.y>e.pos.y&&l.p.y<e.pos.y+1.9&&(o(l.dmg,!1),c=!0),!c&&s){Tr.subVectors(l.p,So);let u=Tr.length();u>1e-6&&s.rayHit(So,Tr.divideScalar(u),0,u)>0&&(c=!0)}if(!c&&l.p.y<=n.height(l.p.x,l.p.z)&&(c=!0,h=!l.rock&&n.depth(l.p.x,l.p.z)<=0),c){if(r&&(l.rock?r.burst(l.p,16,8023642,{speed:4,life:.6,size:.16}):r.burst(l.p,10,10288954,{speed:2.5,life:.45,size:.09})),l.rock&&this.onRock&&this.onRock(l.p),h){let u=new kt(pb,db.clone());u.position.set(l.p.x,n.height(l.p.x,l.p.z)+.04,l.p.z),this.scene.add(u),this.puddles.push({m:u,life:4.5})}this.scene.remove(l.m),this.globs.splice(a,1)}}for(let a=this.puddles.length-1;a>=0;a--){let l=this.puddles[a];l.life-=t,l.m.material.opacity=Math.min(.7,l.life*.5),e.hp>0&&Math.hypot(l.m.position.x-e.pos.x,l.m.position.z-e.pos.z)<1.2&&Math.abs(e.pos.y-l.m.position.y)<.6&&o(9*t,!0),l.life<=0&&(this.scene.remove(l.m),l.m.material.dispose(),this.puddles.splice(a,1))}}clear(){for(let t of this.globs)this.scene.remove(t.m);for(let t of this.puddles)this.scene.remove(t.m),t.m.material.dispose();this.globs=[],this.puddles=[]}};var xb={2:"runner",4:"spitter",5:"brute",6:"bloater"},yb=i=>i>0&&i%3===0,bm=i=>i>0&&i%10===0,_b=i=>i>0&&i%5===0&&!bm(i);function Mb(i,t){let e=0;for(let s in i)e+=i[s];let n=t()*e;for(let s in i)if(n-=i[s],n<=0)return s;return"walker"}function Yd(i,t=Math.random,e=null){let n=e?e.waveOffset:0,s=i+n,r=e&&e.night==="always"?!0:yb(i),o=_b(i),a=bm(i),l=Math.round((6+s*3.2)*(o?1.4:a?.55:1)*(e?e.countMul:1)),c=e&&e.allTypes,h=e&&e.bias||{},u={walker:1};(s>=2||c)&&(u.runner=Math.min(.4,.12+.03*Math.max(0,s-2))*(r?1.5:1)),(s>=4||c)&&(u.spitter=Math.min(.16,.07+.015*Math.max(0,s-4))),(s>=6||c)&&(u.bloater=Math.min(.14,.07+.01*Math.max(0,s-6)));for(let x in h)u[x]&&(u[x]*=h[x]);let d=s<5?0:a?Math.floor((i-10)/10):Math.floor((s-3)/4)+(o?1:0),p=[];for(let x=0;x<l-d;x++)p.push(Mb(u,t));for(let x=0;x<d;x++)p.splice(Math.floor(p.length*(.35+.55*x/Math.max(1,d))),0,"brute");let f=n||c?null:xb[i];return f&&f!=="brute"&&(p[1]=f,p[4]=f),a&&p.splice(2,0,"boss"),{n:i,night:r,horde:o,boss:a,intro:f,queue:p,hpMul:(1+Math.max(0,s-6)*.06)*(e?e.zombieHp:1),maxAlive:Math.min(10+s*2,36),spawnGap:Math.max(.18,.7-s*.03)}}function vb(){return{mode:"classic",night:"cycle",coinMul:1,zombieHp:1,zombieSpeed:1,countMul:1,bias:{},allTypes:!1,playerHp:1,dmgMul:1,playerSpeed:1,startGun:null,grenades:null,waveOffset:0,mods:[]}}var Eo=6,bb=[{id:"night",name:"Eternal Night",desc:"Every wave is a night",apply:i=>{i.night="always"}},{id:"runners",name:"Marathon",desc:"Twice as many Runners",apply:i=>{i.bias.runner=2,i.allTypes=!0}},{id:"bloat",name:"Gas Leak",desc:"Bloaters from wave 1, three times as many",apply:i=>{i.bias.bloater=3,i.allTypes=!0}},{id:"glass",name:"Glass Cannon",desc:"Half health, double damage",apply:i=>{i.playerHp*=.5,i.dmgMul*=2}},{id:"shotgun",name:"Boomstick",desc:"Start with a shotgun",gun:!0,apply:i=>{i.startGun="shotgun"}},{id:"rifle",name:"Marksman",desc:"Start with a rifle",gun:!0,apply:i=>{i.startGun="rifle"}},{id:"smg",name:"Spray and Pray",desc:"Start with an SMG",gun:!0,apply:i=>{i.startGun="smg"}},{id:"tank",name:"Thick Skulls",desc:"Zombies have 50% more health, coins +50%",apply:i=>{i.zombieHp*=1.5,i.coinMul*=1.5}},{id:"nades",name:"Demolition",desc:"Start with 5 grenades",apply:i=>{i.grenades=5}},{id:"swarm",name:"Swarm",desc:"50% more zombies, but weaker",apply:i=>{i.countMul*=1.5,i.zombieHp*=.7}},{id:"fast",name:"Rush Hour",desc:"Everyone moves 20% faster",apply:i=>{i.zombieSpeed*=1.2,i.playerSpeed*=1.2}}],Ba=(i=new Date)=>`${i.getFullYear()}-${String(i.getMonth()+1).padStart(2,"0")}-${String(i.getDate()).padStart(2,"0")}`;function Sb(i){let t=2166136261;for(let e of i)t^=e.charCodeAt(0),t=Math.imul(t,16777619);return()=>(t=Math.imul(t^t>>>15,2246822507),t=Math.imul(t^t>>>13,3266489909),t^=t>>>16,(t>>>0)/4294967296)}function Oa(i=Ba()){let t=Sb(`outbreak-${i}`),e=bb.slice(),n=[];for(;n.length<2;){let s=e.splice(Math.floor(t()*e.length),1)[0];s.gun&&n.some(r=>r.gun)||n.push(s)}return n}var $d=5,Zd=200;function Jd(i,t=Ba()){let e=vb();if(e.mode=i,i==="nights"&&(e.night="always",e.coinMul=2,e.waveOffset=2),i==="daily")for(let n of Oa(t))n.apply(e),e.mods.push(n.id);return e}var yh=(i,t)=>i.night==="always"||t>0&&t%3===0;function _h(i,t=Ba()){let e=i.daily&&typeof i.daily=="object"?i.daily:{};if(e.date!==t){let[n,s,r]=t.split("-").map(Number),o=new Date(n,s-1,r-1),a=e.lastPlayed===Ba(o)&&e.streak||0;i.daily={date:t,best:0,claimed:!1,streak:a,lastPlayed:e.lastPlayed||null}}else i.daily={best:0,claimed:!1,streak:0,lastPlayed:null,...e};return i.daily}function Sm(i,t,e=Ba()){let n=_h(i,e);if(n.lastPlayed!==e&&(n.streak=(n.streak||0)+1,n.lastPlayed=e),n.best=Math.max(n.best,t),!n.claimed&&t>=$d){n.claimed=!0;let s=Zd+25*Math.min(10,n.streak-1);return i.coins+=s,s}return 0}var Kd=[{id:"kill",ev:"kill",goals:[60,150,400,900],text:i=>`Defeat ${i} zombies`},{id:"head",ev:"kill",goals:[25,60,150,300],test:i=>i.head,text:i=>`Get ${i} headshot kills`},{id:"runner",ev:"kill",goals:[15,40,100],test:i=>i.type==="runner",text:i=>`Defeat ${i} Runners`},{id:"spitter",ev:"kill",goals:[8,20,50],test:i=>i.type==="spitter",text:i=>`Defeat ${i} Spitters`},{id:"bloater",ev:"kill",goals:[6,15,40],test:i=>i.type==="bloater",text:i=>`Pop ${i} Bloaters`},{id:"brute",ev:"kill",goals:[3,8,20],test:i=>i.type==="brute",text:i=>`Bring down ${i} Brutes`},{id:"boom",ev:"kill",goals:[10,30,80],test:i=>i.cause==="grenade"||i.cause==="bloater",text:i=>`Defeat ${i} zombies with explosions`},{id:"shotgun",ev:"kill",goals:[30,80,200],test:i=>i.cause==="shotgun",text:i=>`Defeat ${i} zombies with the shotgun`},{id:"smg",ev:"kill",goals:[40,100,250],test:i=>i.cause==="smg",text:i=>`Defeat ${i} zombies with the SMG`},{id:"rifle",ev:"kill",goals:[20,50,120],test:i=>i.cause==="rifle",text:i=>`Defeat ${i} zombies with the rifle`},{id:"turret",ev:"kill",goals:[20,60,150],test:i=>i.cause==="turret",when:i=>i.camp&&i.camp.turret>0,text:i=>`Your turret defeats ${i} zombies`},{id:"wave",ev:"wave",max:!0,goals:[5,8,12,16,20],text:i=>`Reach wave ${i} in one run`},{id:"night",ev:"night",goals:[2,5,10,20],text:i=>`Survive ${i} nights`},{id:"boss",ev:"boss",goals:[1,3,6],text:i=>i===1?"Defeat The Abomination":`Defeat The Abomination ${i} times`},{id:"crate",ev:"crate",goals:[3,8,20],text:i=>`Open ${i} supply drops`}],Em=[120,220,400,650,900];function wm(i){for(i.mLevel=i.mLevel&&typeof i.mLevel=="object"?i.mLevel:{},i.missions=Array.isArray(i.missions)?i.missions.filter(t=>t&&Kd.some(e=>e.id===t.id)):[];i.missions.length<3;)Tm(i);return i.missions}function Tm(i,t=Math.random){let e=Kd.filter(r=>!i.missions.some(o=>o.id===r.id)&&(!r.when||r.when(i))),n=e[Math.floor(t()*e.length)],s=Math.min(n.goals.length-1,i.mLevel[n.id]||0);i.missions.push({id:n.id,goal:n.goals[s],n:0,reward:Em[Math.min(Em.length-1,s)]})}var Am=i=>Kd.find(t=>t.id===i),jd=i=>Am(i.id).text(i.goal);function Cr(i,t,e={},n=1){let s=[];for(let r of i.missions){let o=Am(r.id);o.ev!==t||o.test&&!o.test(e)||(r.n=o.max?Math.max(r.n,e.value||0):r.n+n,r.n>=r.goal&&s.push(r))}for(let r of s)i.coins+=r.reward,i.mLevel[r.id]=(i.mLevel[r.id]||0)+1,i.missions.splice(i.missions.indexOf(r),1),Tm(i);return s}var Sh=[{id:"turret",name:"Sentry Turret",costs:[250,500,900],desc:i=>`Shoots zombies near the camp (${[0,20,30,45][i]} damage, ${[0,16,20,24][i]} m)`},{id:"med",name:"Med Station",costs:[200,400,700],desc:i=>`Heals ${[0,2,4,6][i]} health a second inside the camp cabin`},{id:"tower",name:"Watchtower",costs:[300,600],desc:i=>`Minimap shows zombies ${[40,70,120][i]} m away at night`},{id:"bench",name:"Workbench",costs:[150,300,500],desc:i=>`Start every run with ${1+i} grenade${i?"s":""}`},{id:"radio",name:"Radio",costs:[200,450],desc:i=>i?`Supply drops land ${i>1?"much closer":"closer"} and bring +${i} grenade${i>1?"s":""}`:"Supply drops land closer and bring more grenades"}],Qd={dmg:[0,20,30,45],rate:[0,.5,.4,.3],range:[0,16,20,24]},Rm=[0,2,4,6],Cm=[40,70,120];function Im(i){let t=i.camp&&typeof i.camp=="object"?i.camp:{};i.camp={};for(let e of Sh)i.camp[e.id]=Math.min(e.costs.length,Math.max(0,Math.floor(t[e.id]||0)));return i.camp}var tf=(i,t)=>{let e=Sh.find(s=>s.id===t),n=i.camp[t]||0;return n>=e.costs.length?null:e.costs[n]};function Pm(i,t){let e=tf(i,t);return e===null?{ok:!1,reason:"max"}:i.coins<e?{ok:!1,reason:"coins"}:(i.coins-=e,i.camp[t]++,{ok:!0})}var li=(i,t=0)=>new je({color:i,emissive:t,flatShading:!0}),gn=(i,t,e,n,s,r,o,a)=>{let l=new kt(new at(i,t,e),n);return l.position.set(s,r,o),l.castShadow=!0,a.add(l),l},wo=li(8016434),Eb=li(2830134),za=li(5595242),Mh=new I,vh=new I,bh=class{constructor(t,e,n){this.scene=t,this.ground=e,this.H=n,this.group=new Qt,t.add(this.group),this.levels={},this.cool=0,this.target=null,this.turret=null}spot(t,e){let[n,s]=this.H.toWorld(t,e);return{x:n,z:s,y:this.ground.terrain?this.ground.terrain(n,s):this.ground.height(n,s)}}refresh(t){this.levels={...t};for(let s of[...this.group.children])this.group.remove(s);if(this.turret=null,!this.H)return;let e=this.H.rot;if(t.turret>0){let s=this.spot(-1.6,5.2),r=new Qt;r.position.set(s.x,s.y,s.z);for(let l=0;l<3;l++){let c=l/3*Math.PI*2;gn(.06,.9,.06,za,Math.sin(c)*.3,.42,Math.cos(c)*.3,r).rotation.set(Math.cos(c)*.35,0,-Math.sin(c)*.35)}let o=new Qt;o.position.y=.95,r.add(o),gn(.4,.3,.5,t.turret>2?li(3820074):Eb,0,0,0,o),gn(.08,.08,.6+.1*t.turret,za,.08,.02,.45,o),t.turret>1&&gn(.08,.08,.7,za,-.08,.02,.45,o),gn(.12,.06,.04,li(16728112,16719888),0,.12,.26,o);let a=new Ke;a.position.set(0,.02,.85),o.add(a),this.group.add(r),this.turret={g:r,head:o,muzzle:a,pos:new I(s.x,s.y+.95,s.z)}}if(t.tower>0){let s=this.spot(-5.4,-1),r=new Qt;r.position.set(s.x,s.y,s.z),r.rotation.y=e;let o=3.4+t.tower*1.2;for(let[l,c]of[[-.7,-.7],[.7,-.7],[-.7,.7],[.7,.7]])gn(.14,o,.14,wo,l,o/2,c,r);gn(1.9,.12,1.9,wo,0,o,0,r);for(let[l,c,h,u]of[[0,-.9,1.9,.08],[0,.9,1.9,.08],[-.9,0,.08,1.9],[.9,0,.08,1.9]])gn(h,.5,u,wo,l,o+.3,c,r);let a=new kt(new fn(1.5,.8,4),li(7221798));a.position.y=o+1.6,a.rotation.y=Math.PI/4,r.add(a);for(let l=.4;l<o;l+=.45)gn(.5,.05,.05,wo,0,l,.78,r);this.group.add(r)}let n=(s,r)=>{let[o,a]=this.H.toWorld(s,r);return{x:o,z:a,y:this.H.floorY}};if(t.med>0){let s=n(-1.2,-2.4),r=new Qt;r.position.set(s.x,s.y,s.z),r.rotation.y=e,gn(.7,.9,.3,li(15790314),0,.95,0,r),gn(.4,.1,.32,li(13642282,4194304),0,1,0,r),gn(.1,.4,.32,li(13642282,4194304),0,1,0,r);for(let o=0;o<t.med;o++)gn(.1,.18,.1,li(15261888),-.2+o*.2,.3,.05,r);this.group.add(r)}if(t.bench>0){let s=n(2.75,1.7),r=new Qt;r.position.set(s.x,s.y,s.z),r.rotation.y=e+Math.PI/2,gn(1.2,.08,.6,wo,0,.85,0,r);for(let[o,a]of[[-.5,-.24],[.5,-.24],[-.5,.24],[.5,.24]])gn(.07,.85,.07,wo,o,.42,a,r);for(let o=0;o<t.bench;o++){let a=new kt(new Ie(.08,0),li(4086314));a.position.set(-.35+o*.2,.97,0),r.add(a)}gn(.3,.12,.15,za,.35,.95,0,r),this.group.add(r)}if(t.radio>0){let s=n(1.3,-1.45),r=new Qt;r.position.set(s.x,s.y,s.z),r.rotation.y=e,gn(.4,.25,.2,li(4872762),0,.93,0,r),gn(.02,.5+.2*t.radio,.02,za,.12,1.3,0,r),gn(.06,.04,.02,li(6356832,2129952),-.08,.98,.11,r),this.group.add(r)}}update(t,e,n,s,r,o,a=!0){let l=this.turret;if(!l)return;let c=this.levels.turret,h=Qd.range[c];this.cool-=t;let u=null,d=h;if(a)for(let x of e){if(!x.alive||x.rise>.3)continue;let m=Math.hypot(x.pos.x-l.pos.x,x.pos.z-l.pos.z);m<d&&!(n&&n.segBlocked(l.pos,x.pos))&&(d=m,u=x)}if(!u){l.head.rotation.y+=t*.5;return}let f=Math.atan2(u.pos.x-l.pos.x,u.pos.z-l.pos.z)-l.head.rotation.y;f=Math.atan2(Math.sin(f),Math.cos(f)),l.head.rotation.y+=f*Math.min(1,t*10),this.cool<=0&&Math.abs(f)<.25&&(this.cool=Qd.rate[c],l.muzzle.getWorldPosition(Mh),u.center(vh),s.tracer(Mh,vh),s.muzzle(Mh),s.burst(vh,5,4865328,{speed:3,life:.4,size:.08}),r&&r.turret&&r.turret(Math.max(.05,.3-d*.01)),o(u,Qd.dmg[c],vh.clone().sub(Mh).normalize()))}};var ci=i=>new je({color:i,flatShading:!0}),Lm=new he({color:16769898,transparent:!0,opacity:.22,depthWrite:!1}),Qn=(i,t,e,n,s,r)=>{let o=new kt(t,e);return o.position.set(n,s,r),i.add(o),o};function wb(i){let t=new Qt;if(i==="ammo"){Qn(t,new at(.46,.26,.3),ci(5925432),0,.13,0),Qn(t,new at(.47,.06,.31),ci(14202938),0,.18,0);for(let e of[-.12,0,.12])Qn(t,new oe(.025,.025,.1,6),ci(14198842),e,.31,0)}else if(i==="med")Qn(t,new at(.44,.3,.3),ci(15921902),0,.15,0),Qn(t,new at(.26,.08,.31),ci(13642282),0,.17,0),Qn(t,new at(.08,.24,.31),ci(13642282),0,.17,0);else if(i==="grenade")Qn(t,new Ie(.14,1),ci(4086314),0,.15,0),Qn(t,new oe(.04,.05,.08,6),ci(9079424),0,.31,0);else if(i==="crate"){Qn(t,new at(1,.7,.7),ci(9067056),0,.35,0);for(let s of[.1,.6])Qn(t,new at(1.02,.08,.72),ci(5913120),0,s,0);Qn(t,new at(.4,.4,.02),ci(15786160),0,.35,.36);let e=new Qt;e.name="chute",t.add(e),Qn(e,new Zn(1.6,8,4,0,Math.PI*2,0,Math.PI/2.4),new je({color:15261896,side:hn,flatShading:!0}),0,3.2,0);for(let[s,r]of[[-1,-1],[1,-1],[-1,1],[1,1]])Qn(e,new oe(.01,.01,2.6,3),ci(3355443),s*.6,2,r*.6).rotation.set(r*.3,0,-s*.3);let n=Qn(t,new oe(.35,.35,40,8,1,!0),Lm,0,20,0);n.name="beam"}return t.traverse(e=>{e.isMesh&&e.material!==Lm&&(e.castShadow=!0)}),t}var wh=class{constructor(t){this.scene=t,this.list=[]}spawn(t,e,n,s,r={}){let o=wb(t),a=s.height(e,n),l={kind:t,m:o,x:e,z:n,y:a,life:t==="crate"?120:25,fall:t==="crate"?45:0,hop:t==="crate"?0:.5,t:Math.random()*6,...r};return o.position.set(e,a+l.fall,n),this.scene.add(o),this.list.push(l),l}update(t,e,n,s,r){for(let o=this.list.length-1;o>=0;o--){let a=this.list[o];if(a.t+=t,a.life-=t,a.fall>0){if(a.fall=Math.max(0,a.fall-t*7),a.m.position.set(a.x+Math.sin(a.t*.8)*.3*Math.min(1,a.fall/5),a.y+a.fall,a.z),a.m.rotation.y+=t*.3,a.fall===0){let c=a.m.getObjectByName("chute");c&&a.m.remove(c),a.m.position.set(a.x,a.y,a.z),r&&r(a)}continue}a.kind!=="crate"&&(a.hop=Math.max(0,a.hop-t),a.m.position.y=a.y+.1+Math.sin(a.t*3)*.06+Math.sin(Math.min(1,a.hop*2)*Math.PI)*.6,a.m.rotation.y+=t*1.5,a.m.visible=a.life>5||Math.sin(a.t*18)>0);let l=Math.hypot(e.pos.x-a.x,e.pos.z-a.z);if(e.hp>0&&l<(a.kind==="crate"?1.4:1.2)&&Math.abs(e.pos.y-a.y)<1.5&&s(a)!==!1){this.remove(o);continue}a.life<=0&&this.remove(o)}}remove(t){this.scene.remove(this.list[t].m),this.list.splice(t,1)}get crates(){return this.list.filter(t=>t.kind==="crate")}clear(){for(let t of this.list)this.scene.remove(t.m);this.list=[]}},Tb=new Ie(.11,0),Ab=ci(4086314),Rb=14,Eh=new I,ef=new I,Cb=2,Th=class{constructor(t){this.scene=t,this.list=[]}throw(t,e,n=20){let s=new kt(Tb,Ab);s.position.copy(t),s.castShadow=!0,this.scene.add(s);let r=e.clone().normalize().multiplyScalar(n);r.y+=4.5,this.list.push({m:s,p:t.clone(),v:r,t:Cb})}update(t,e,n,s,r){for(let o=this.list.length-1;o>=0;o--){let a=this.list[o];if(a.t-=t,Eh.copy(a.p),a.v.y-=Rb*t,a.p.addScaledVector(a.v,t),n){ef.subVectors(a.p,Eh);let c=ef.length();c>1e-5&&n.rayHit(Eh,ef.divideScalar(c),0,c+.12)>=0&&(a.p.copy(Eh),a.v.x*=-.45,a.v.z*=-.45,s&&s(Math.min(1,a.v.length()/10)))}let l=e.height(a.p.x,a.p.z)+.1;a.p.y<l&&(a.p.y=l,Math.abs(a.v.y)>1.5&&s&&s(Math.min(1,Math.abs(a.v.y)/10)),a.v.y=Math.abs(a.v.y)*.4,a.v.x*=.65,a.v.z*=.65,a.v.y<.6&&(a.v.y=0)),a.m.position.copy(a.p),a.m.rotation.x+=t*9,a.m.rotation.z+=t*6,a.t<=0&&(this.scene.remove(a.m),this.list.splice(o,1),r(a.p.clone()))}}clear(){for(let t of this.list)this.scene.remove(t.m);this.list=[]}};var Ah={common:{w:60,name:"Common"},rare:{w:28,name:"Rare"},epic:{w:12,name:"Epic"}},nf=[{id:"dmg",name:"Hollow Tips",icon:"\u2737",desc:"+20% bullet damage",rarity:"common",max:5,apply:i=>{i.dmgMul*=1.2}},{id:"rate",name:"Hair Trigger",icon:"\u21BB",desc:"Shoot 15% faster",rarity:"common",max:4,apply:i=>{i.rateMul*=.85}},{id:"mag",name:"Bigger Mag",icon:"\u2261",desc:"+4 rounds per magazine",rarity:"common",max:4,apply:i=>{i.magAdd+=4}},{id:"reload",name:"Sleight of Hand",icon:"\u270B",desc:"Reload 20% faster",rarity:"common",max:3,apply:i=>{i.reloadMul*=.8}},{id:"vit",name:"Vitality",icon:"\u2665",desc:"+25 max health and heal 25",rarity:"common",max:5,apply:(i,t)=>{i.hpAdd+=25,t.heal(25)}},{id:"heal",name:"First Aid",icon:"\u271A",desc:"Heal to full health",rarity:"common",max:99,when:(i,t)=>t.hurt>.25,apply:(i,t)=>{t.healFull()}},{id:"speed",name:"Light Feet",icon:"\u27A4",desc:"+8% move speed",rarity:"common",max:3,apply:i=>{i.speedMul*=1.08}},{id:"door",name:"Carpenter",icon:"\u2302",desc:"Doors +50% stronger, all repaired",rarity:"common",max:3,apply:(i,t)=>{i.doorMul*=1.5,t.doors(i.doorMul)}},{id:"head",name:"Deadeye",icon:"\u25CE",desc:"Headshots deal +50% more",rarity:"rare",max:3,apply:i=>{i.headAdd+=.5}},{id:"pierce",name:"Piercing Rounds",icon:"\u21E5",desc:"Bullets go through one more zombie",rarity:"rare",max:2,apply:i=>{i.pierce+=1}},{id:"steal",name:"Second Wind",icon:"\u2618",desc:"Heal 3 health for every kill",rarity:"rare",max:3,apply:i=>{i.lifesteal+=3}},{id:"luck",name:"Scavenger",icon:"\u25C9",desc:"+30% coins for the rest of the run",rarity:"rare",max:3,apply:i=>{i.coinMul+=.3}},{id:"adren",name:"Adrenaline",icon:"\u26A1",desc:"Below 35% health: +35% damage and speed",rarity:"epic",max:1,apply:i=>{i.adrenaline=!0}},{id:"shock",name:"Shock Rounds",icon:"\u2604",desc:"Headshot kills blast nearby zombies back",rarity:"epic",max:1,apply:i=>{i.shock=!0}},{id:"regen",name:"Tough as Nails",icon:"\u2726",desc:"Regenerate 1 health every second",rarity:"epic",max:2,apply:i=>{i.regen+=1}}];function sf(){return{dmgMul:1,rateMul:1,magAdd:0,reloadMul:1,hpAdd:0,speedMul:1,headAdd:0,pierce:0,lifesteal:0,coinMul:1,doorMul:1,adrenaline:!1,shock:!1,regen:0,picks:{}}}function Dm(i,t,e=3,n=Math.random){let s=nf.filter(o=>(i.picks[o.id]||0)<o.max&&(!o.when||o.when(i,t))),r=[];for(;r.length<e&&s.length;){let o=0;for(let c of s)o+=Ah[c.rarity].w;let a=n()*o,l=s[s.length-1];for(let c of s)if(a-=Ah[c.rarity].w,a<=0){l=c;break}r.push(l),s=s.filter(c=>c!==l)}return r}function Nm(i,t,e){i.picks[t.id]=(i.picks[t.id]||0)+1,t.apply(i,e)}var yi=i=>new mt(i),qn={sun:yi(16773334),sunI:2.9,hemi:yi(15135999),hemiG:yi(5205560),hemiI:1.75,fog:yi(13625074),sky:yi(16777215),cloud:yi(10135472),exp:1.08,near:45,far:300},Ni={sun:yi(8165096),sunI:.6,hemi:yi(5926046),hemiG:yi(1845790),hemiI:.72,fog:yi(726050),sky:yi(1450042),cloud:yi(1449002),exp:.95,near:12,far:95},Um=new mt,KT=new I,Rh=class{constructor({scene:t,sun:e,hemi:n,sky:s,renderer:r,camera:o,far:a}){Object.assign(this,{scene:t,sun:e,hemi:n,sky:s,renderer:r,camera:o}),this.dayFar=a,this.k=0,this.target=0,this.moon=new kt(new Ri(38,20),new he({color:15265532,fog:!1,transparent:!0,opacity:0,depthWrite:!1})),this.moon.renderOrder=-9,t.add(this.moon);let l=[];for(let h=0;h<500;h++){let u=Math.random()*Math.PI*2,d=.15+Math.random()*.85,p=Math.sqrt(1-d*d);l.push(Math.cos(u)*p*1700,d*1700,Math.sin(u)*p*1700)}let c=new ze;c.setAttribute("position",new le(l,3)),this.stars=new Qo(c,new Qr({color:16777215,size:2.2,sizeAttenuation:!1,fog:!1,transparent:!0,opacity:0,depthWrite:!1})),this.stars.renderOrder=-9,t.add(this.stars),this.torch=new ma(16773584,0,55,.42,.55,1.2),o.add(this.torch),this.torch.position.set(.3,-.25,0),o.add(this.torch.target),this.torch.target.position.set(0,0,-10),o.parent||t.add(o),this.cloudMats=[],s.clouds&&s.clouds.traverse(h=>{h.material&&!this.cloudMats.includes(h.material)&&this.cloudMats.push(h.material)}),this.apply()}set(t,e=!1){this.target=t?1:0,e&&(this.k=this.target,this.apply())}get night(){return this.k>.5}update(t){if(this.k!==this.target){let n=Math.sign(this.target-this.k)*t*.3;this.k=Math.abs(this.target-this.k)<Math.abs(n)?this.target:this.k+n,this.apply()}let e=this.camera.position;this.moon.position.set(e.x-700,900,e.z+1200),this.moon.lookAt(e),this.stars.position.set(e.x,0,e.z)}apply(){let t=this.k,e=t*t*(3-2*t),n=(s,r)=>s+(r-s)*e;this.sun.color.copy(qn.sun).lerp(Ni.sun,e),this.sun.intensity=n(qn.sunI,Ni.sunI),this.hemi.color.copy(qn.hemi).lerp(Ni.hemi,e),this.hemi.groundColor.copy(qn.hemiG).lerp(Ni.hemiG,e),this.hemi.intensity=n(qn.hemiI,Ni.hemiI),this.scene.fog.color.copy(qn.fog).lerp(Ni.fog,e),this.renderer.setClearColor(this.scene.fog.color),this.sky.sky&&this.sky.sky.material.color.copy(qn.sky).lerp(Ni.sky,e),this.sky.mountains&&this.sky.mountains.material.color.copy(qn.sky).lerp(Um.set(2305088),e);for(let s of this.cloudMats)s.emissive&&s.emissive.copy(qn.cloud).lerp(Ni.cloud,e),s.color&&s.color.copy(qn.sky).lerp(Um.set(3818584),e);this.renderer.toneMappingExposure=n(qn.exp,Ni.exp),this.moon.material.opacity=Math.max(0,e*1.4-.4),this.moon.visible=e>.3,this.stars.material.opacity=Math.max(0,e*1.3-.3),this.stars.visible=e>.25,this.torch.intensity=e>.35?55*Math.min(1,(e-.35)*3):0}fog(){let t=this.k*this.k*(3-2*this.k);return[qn.near+(Ni.near-qn.near)*t,Math.min(this.dayFar,qn.far)+(Ni.far-Math.min(this.dayFar,qn.far))*t]}};var Ga={pistol:{name:"Pistol",dmg:34,head:2,rate:.2,mag:12,reserve:1/0,reload:1.1,pellets:1,spread:.0035,range:140,auto:!1,kick:.012,magScale:1,zoom:46,sound:"pistol"},shotgun:{name:"Shotgun",dmg:17,head:1.5,rate:.85,mag:6,reserve:30,reload:2.1,pellets:9,spread:.034,range:45,auto:!1,kick:.06,magScale:.5,zoom:50,falloff:[10,38],sound:"shotgun"},smg:{name:"SMG",dmg:17,head:1.8,rate:.075,mag:32,reserve:160,reload:1.7,pellets:1,spread:.014,range:90,auto:!0,kick:.007,magScale:2,zoom:44,sound:"smg"},rifle:{name:"Rifle",dmg:130,head:2.5,rate:1.05,mag:5,reserve:25,reload:2.3,pellets:1,spread:6e-4,range:260,auto:!1,kick:.05,magScale:.25,zoom:20,pierce:2,sound:"rifle"}},Bm=["shotgun","smg","rifle"],Fm=new I,Vs=new I,rf=new I,Ib=new I,ka=class{constructor(t,e=null){this.set(t,e)}set(t,e=null,n=!1){let s=Ga[t],r=e||{},o=n&&this.G?{ammo:this.ammo,reserve:this.reserve}:null;this.id=t,this.G={...s,dmg:s.dmg*(r.dmgMul||1),mag:s.mag+Math.round((r.magAdd||0)*s.magScale),reload:s.reload*(r.reloadMul||1),rate:s.rate*(r.rateMul||1),head:s.head+(r.headAdd||0),pierce:(s.pierce||0)+(r.pierce||0)},this.ammo=o?Math.min(o.ammo,this.G.mag):this.G.mag,this.reserve=o?o.reserve:this.G.reserve,this.cool=0,this.reloadT=0}get reloading(){return this.reloadT>0}get maxReserve(){return this.G.reserve*2}addAmmo(t){if(this.reserve===1/0)return 0;let e=this.reserve;return this.reserve=Math.min(this.maxReserve,this.reserve+t),this.reserve-e}startReload(t){return this.reloading||this.ammo>=this.G.mag||this.reserve<=0?!1:(this.reloadT=this.G.reload,t&&t.reload(),!0)}update(t){if(this.cool=Math.max(0,this.cool-t),this.reloadT>0&&(this.reloadT-=t,this.reloadT<=0)){let e=Math.min(this.G.mag-this.ammo,this.reserve);this.ammo+=e,this.reserve!==1/0&&(this.reserve-=e),this.reloadT=0}}fire(t){if(this.cool>0||this.reloading)return null;if(this.ammo<=0)return t.sfx.empty(),this.cool=.25,this.startReload(t.sfx),null;this.ammo--,this.cool=this.G.rate,t.sfx.shot(this.G.sound),t.fx.muzzle(t.muzzle);let e=[];t.cam.getWorldDirection(Fm),Vs.copy(t.cam.position);for(let n=0;n<this.G.pellets;n++){let s=Ib.copy(Fm);s.x+=(Math.random()-.5)*this.G.spread*2,s.y+=(Math.random()-.5)*this.G.spread*2,s.z+=(Math.random()-.5)*this.G.spread*2,s.normalize();let r=3.2,o=[];for(let f of t.zombies){let x=f.hitTest(Vs,s,this.G.range);x&&x.t>r&&o.push(x)}o.sort((f,x)=>f.t-x.t);let a=o.slice(0,1+this.G.pierce),l=a.length?a[a.length-1].t:this.G.range,c=t.ground.ray(Vs,s,r,l),h=!1;if(t.houses){let f=t.houses.rayHit(Vs,s,r,c>0?c:l);f>0&&(c=f,h=!0)}let u=c>0?a.filter(f=>f.t<c):a,d;c>0?(d=rf.copy(Vs).addScaledVector(s,c),(n<3||Math.random()<.3)&&t.fx.burst(d,6,h?9067062:13218954,{speed:2.5,life:.4,size:.1})):u.length?d=rf.copy(Vs).addScaledVector(s,u[u.length-1].t):d=rf.copy(Vs).addScaledVector(s,this.G.range),n<4&&t.fx.tracer(t.muzzle,d);let p=this.G.falloff;u.forEach((f,x)=>{let m=p?Math.max(.3,Math.min(1,1-.7*(f.t-r-p[0])/(p[1]-p[0]))):1;e.push({z:f.z,head:f.head,dmg:this.G.dmg*(f.head?this.G.head:1)*Math.pow(.75,x)*m,point:Vs.clone().addScaledVector(s,f.t),dir:s.clone()})})}return this.ammo===0&&this.startReload(t.sfx),e}},Ha=class{constructor(t=null,e=null){this.mods=t,this.slots=[new ka("pistol",t),e?new ka(e,t):null],this.cur=e?1:0}get w(){return this.slots[this.cur]}get primary(){return this.slots[1]}give(t){return t==="pistol"?"none":this.slots[1]&&this.slots[1].id===t?(this.slots[1].addAmmo(Ga[t].reserve),this.slots[1].ammo=this.slots[1].G.mag,"ammo"):(this.slots[1]=new ka(t,this.mods),this.select(1),"new")}select(t){return!this.slots[t]||t===this.cur?!1:(this.w.reloadT=0,this.cur=t,this.w.cool=Math.max(this.w.cool,.3),!0)}swap(){return this.select(this.cur?0:1)}apply(t){this.mods=t;for(let e of this.slots)e&&e.set(e.id,t,!0)}update(t){this.w.update(t)}};var of=400,Om=new ee,Pb=new wn,Lb=new I,t2=new I,e2=new mt,Ch=class{constructor(t){this.scene=t;let e=new at(1,1,1);this.pm=new Wi(e,new he({color:16777215}),of),this.pm.instanceMatrix.setUsage(rd),this.pm.frustumCulled=!1,this.pm.count=0,t.add(this.pm),this.parts=[];for(let s=0;s<of;s++)this.parts.push({on:!1,p:new I,v:new I,life:0,max:1,size:.1,grow:0,grav:0,col:new mt});this.next=0,this.tracers=[];let n=new at(1,1,1);n.translate(0,0,.5);for(let s=0;s<16;s++){let r=new kt(n,new he({color:16773536,transparent:!0,opacity:.9,depthWrite:!1}));r.visible=!1,r.userData.t=0,t.add(r),this.tracers.push(r)}this.ti=0,this.flash=new ga(16762976,0,9,2),t.add(this.flash),this.flashMesh=new kt(new so(.16,0),new he({color:16769658})),this.flashMesh.visible=!1,t.add(this.flashMesh),this.flashT=0}burst(t,e,n,s={}){var r,o,a,l,c,h;for(let u=0;u<e;u++){let d=this.parts[this.next];this.next=(this.next+1)%of,d.on=!0,d.p.copy(t);let p=(r=s.speed)!=null?r:3;d.v.set((Math.random()-.5)*2,Math.random()*((o=s.up)!=null?o:1.2),(Math.random()-.5)*2).normalize().multiplyScalar(p*(.4+Math.random()*.8)),s.dir&&d.v.addScaledVector(s.dir,p*.6),d.max=d.life=((a=s.life)!=null?a:.6)*(.6+Math.random()*.6),d.size=((l=s.size)!=null?l:.12)*(.6+Math.random()*.8),d.grow=(c=s.grow)!=null?c:0,d.grav=(h=s.grav)!=null?h:9,d.col.set(n),s.jitter&&d.col.offsetHSL(0,0,(Math.random()-.5)*s.jitter)}}smoke(t,e=8049498){this.burst(t,18,e,{speed:1.6,up:2,life:.9,size:.35,grow:1.4,grav:-1.5,jitter:.2})}tracer(t,e){let n=this.tracers[this.ti];this.ti=(this.ti+1)%this.tracers.length;let s=t.distanceTo(e);n.position.copy(t),n.lookAt(e),n.scale.set(.035,.035,s),n.visible=!0,n.userData.t=.07,n.material.opacity=.9}muzzle(t){this.flash.position.copy(t),this.flash.intensity=6,this.flashMesh.position.copy(t),this.flashMesh.rotation.set(Math.random()*3,Math.random()*3,0),this.flashMesh.visible=!0,this.flashT=.05}update(t){let e=0;for(let n of this.parts){if(!n.on)continue;if(n.life-=t,n.life<=0){n.on=!1;continue}n.v.y-=n.grav*t,n.p.addScaledVector(n.v,t),n.v.multiplyScalar(1-1.5*t);let s=n.life/n.max,r=n.size*(n.grow?1+(1-s)*n.grow:Math.min(1,s*2));Om.compose(n.p,Pb,Lb.set(r,r,r)),this.pm.setMatrixAt(e,Om),this.pm.setColorAt(e,n.col),e++}this.pm.count=e,this.pm.instanceMatrix.needsUpdate=!0,this.pm.instanceColor&&(this.pm.instanceColor.needsUpdate=!0);for(let n of this.tracers)n.visible&&(n.userData.t-=t,n.material.opacity=Math.max(0,n.userData.t/.07)*.9,n.userData.t<=0&&(n.visible=!1));this.flashT>0&&(this.flashT-=t,this.flashT<=0&&(this.flash.intensity=0,this.flashMesh.visible=!1))}setLight(t){this.pm.material.color.setScalar(t)}clear(){for(let t of this.parts)t.on=!1;for(let t of this.tracers)t.visible=!1;this.pm.count=0}};var af=[{name:"Camp",...en},{name:"Ruins",...Nn},{name:"Volcano",...pe},{name:"Cave",..._r},{name:"Lagoon",...Pe},{name:"Plains",...jn},{name:"Lake",..._e},{name:"Dino Valley",...un},{name:"Hill",...xo}],_i=2,Ih=class{constructor(t,e,n,s=null){this.G=t,this.mini=e,this.full=n,this.houses=s;let r=t.B;this.B=r;let o=Math.ceil((r.x1-r.x0)/_i),a=Math.ceil((r.z1-r.z0)/_i),l=document.createElement("canvas");l.width=o,l.height=a;let c=l.getContext("2d"),h=c.createImageData(o,a),u=h.data;for(let d=0;d<a;d++)for(let p=0;p<o;p++){let f=r.x0+p*_i,x=r.z0+d*_i,m=t.height(f,x),g=t.height(f+_i,x)-m,_=Math.max(-1,Math.min(1,-g*.6)),v,M,S,T=t.depth(f,x);if(T>1.1)v=38,M=120,S=170;else if(T>.05)v=70,M=165,S=200;else if(m<.9)v=222,M=205,S=150;else if(m<14){let R=m/14;v=80-R*20,M=150-R*30,S=60-R*10}else m<40?(v=120,M=110,S=95):(v=90,M=70,S=62);let y=(d*o+p)*4,b=1+_*.25;u[y]=v*b,u[y+1]=M*b,u[y+2]=S*b,u[y+3]=255}if(c.putImageData(h,0,0),s)for(let d of s.list){let p=d.outer,[f,x]=this.toPx(p.x0,p.z0),[m,g]=this.toPx(p.x1,p.z1);c.fillStyle="#6e3226",c.fillRect(f,x,m-f,g-x),c.strokeStyle="#f2e6c8",c.lineWidth=1,c.strokeRect(f,x,m-f,g-x);let _=d.doorCenter(),[v,M]=this.toPx(_.x,_.z);c.fillStyle="#ffd24a",c.fillRect(v-1.2,M-1.2,2.4,2.4)}this.img=l,this.open=!1}toPx(t,e){return[(t-this.B.x0)/_i,(e-this.B.z0)/_i]}drawMini(t,e,n=!1,s=[]){let r=this.mini,o=r.getContext("2d"),a=r.width,l=a/2,c=80,h=l/c*_i;o.clearRect(0,0,a,a),o.save(),o.beginPath(),o.arc(l,l,l-2,0,Math.PI*2),o.clip(),o.fillStyle="#26789f",o.fillRect(0,0,a,a),o.translate(l,l);let u=Math.sin(t.yaw),d=Math.cos(t.yaw),p=-Math.PI/2-Math.atan2(d,u);o.rotate(p);let[f,x]=this.toPx(t.pos.x,t.pos.z);o.drawImage(this.img,-f*h,-x*h,this.img.width*h,this.img.height*h);let m=n?n===!0?40:n:c*1.5;for(let g of e){if(!g.alive)continue;let _=g.pos.x-t.pos.x,v=g.pos.z-t.pos.z;if(Math.hypot(_,v)>m)continue;let S=_/_i*h,T=v/_i*h,y=Math.hypot(S,T),b=l-7;y>b&&(S*=b/y,T*=b/y),o.fillStyle=g.T.color||"#ff2a2a",o.globalAlpha=g.rise>0?.5:1,o.beginPath(),o.arc(S,T,g.T.scale>1.2?5:3.4,0,Math.PI*2),o.fill(),o.globalAlpha=1}for(let g of s){let _=(g.x-t.pos.x)/_i*h,v=(g.z-t.pos.z)/_i*h,M=Math.hypot(_,v),S=l-8;M>S&&(_*=S/M,v*=S/M),o.save(),o.translate(_,v),o.rotate(-p),o.fillStyle=g.color,o.strokeStyle="#000",o.lineWidth=1.5,o.fillRect(-5,-5,10,10),o.strokeRect(-5,-5,10,10),o.restore()}o.restore(),o.fillStyle="#fff",o.strokeStyle="#000a",o.lineWidth=2,o.beginPath(),o.moveTo(l,l-8),o.lineTo(l+6,l+6),o.lineTo(l,l+3),o.lineTo(l-6,l+6),o.closePath(),o.fill(),o.stroke(),o.strokeStyle="#fff",o.lineWidth=3,o.beginPath(),o.arc(l,l,l-2,0,Math.PI*2),o.stroke()}drawFull(t,e,n=[]){let s=this.full,r=s.getContext("2d"),o=s.width=s.clientWidth*(window.devicePixelRatio>1?1.5:1),a=s.height=s.clientHeight*(window.devicePixelRatio>1?1.5:1),l=Math.min(o/this.img.width,a/this.img.height),c=(o-this.img.width*l)/2,h=(a-this.img.height*l)/2;r.clearRect(0,0,o,a),r.fillStyle="#1f6688",r.fillRect(0,0,o,a),r.drawImage(this.img,c,h,this.img.width*l,this.img.height*l);let u=(x,m)=>{let[g,_]=this.toPx(x,m);return[c+g*l,h+_*l]},d=new Map;for(let x of e)if(x.alive){let m=Db(x.pos.x,x.pos.z);d.set(m,(d.get(m)||0)+1)}r.textAlign="center",r.font=`bold ${Math.round(12*l+6)}px system-ui, sans-serif`;for(let x of af){let[m,g]=u(x.x,x.z),_=d.get(x.name)||0;r.fillStyle="#000a",r.fillText(x.name,m+1,g+1),r.fillStyle="#fff",r.fillText(x.name,m,g),_&&(r.fillStyle="#ff4040",r.fillText(`${_} zombie${_>1?"s":""}`,m,g+14*l+6))}if(this.houses)for(let x of this.houses.list){let[m,g]=u(x.cx,x.cz);r.font=`bold ${Math.round(9*l+6)}px system-ui, sans-serif`,r.fillStyle="#000a",r.fillText(`\u2302 House ${x.id+1}${x.locked?" \u{1F512}":""}`,m+1,g-7),r.fillStyle="#ffe9b0",r.fillText(`\u2302 House ${x.id+1}${x.locked?" \u{1F512}":""}`,m,g-8)}for(let x of e){if(!x.alive)continue;let[m,g]=u(x.pos.x,x.pos.z);r.fillStyle=x.T.color||"#ff2a2a",r.strokeStyle="#400",r.lineWidth=1,r.beginPath(),r.arc(m,g,Math.max(2.5,2*l)*(x.T.scale>1.2?1.6:1),0,Math.PI*2),r.fill(),r.stroke()}for(let x of n){let[m,g]=u(x.x,x.z);r.fillStyle=x.color,r.strokeStyle="#000",r.lineWidth=2,r.fillRect(m-6,g-6,12,12),r.strokeRect(m-6,g-6,12,12),x.label&&(r.font=`bold ${Math.round(9*l+6)}px system-ui, sans-serif`,r.fillStyle="#000a",r.fillText(x.label,m+1,g-9),r.fillStyle=x.color,r.fillText(x.label,m,g-10))}let[p,f]=u(t.pos.x,t.pos.z);r.save(),r.translate(p,f),r.rotate(Math.PI-t.yaw),r.fillStyle="#fff",r.strokeStyle="#000",r.lineWidth=2,r.beginPath(),r.moveTo(0,-10),r.lineTo(7,7),r.lineTo(0,3),r.lineTo(-7,7),r.closePath(),r.fill(),r.stroke(),r.restore()}};function Db(i,t){let e=af[0],n=1e18;for(let s of af){let r=(s.x-i)**2+(s.z-t)**2;r<n&&(n=r,e=s)}return e.name}var Ph=class{constructor(){this.ctx=null,this.master=null,this.muted=!1,this.platformMuted=!1,this.noiseBuf=null}init(){if(this.ctx){this.ctx.state==="suspended"&&this.ctx.resume();return}try{this.ctx=new(window.AudioContext||window.webkitAudioContext),this.master=this.ctx.createGain(),this.master.connect(this.ctx.destination);let t=this.ctx.sampleRate*.5,e=this.ctx.createBuffer(1,t,this.ctx.sampleRate),n=e.getChannelData(0);for(let s=0;s<t;s++)n[s]=Math.random()*2-1;this.noiseBuf=e,this.apply()}catch{this.ctx=null}}setMuted(t){this.muted=t,this.apply()}setPlatformMuted(t){this.platformMuted=t,this.apply()}apply(){this.master&&(this.master.gain.value=this.muted||this.platformMuted?0:.6)}suspend(t){this.ctx&&(t?this.ctx.suspend():this.ctx.resume())}noise(t,e,n,s,r="lowpass",o=0){if(!this.ctx)return;let a=this.ctx,l=a.currentTime+o,c=a.createBufferSource(),h=a.createBiquadFilter(),u=a.createGain();c.buffer=this.noiseBuf,h.type=r,h.frequency.value=e,h.Q.value=n,u.gain.setValueAtTime(s,l),u.gain.exponentialRampToValueAtTime(.001,l+t),c.connect(h),h.connect(u),u.connect(this.master),c.start(l),c.stop(l+t+.02)}tone(t,e,n,s,r,o=0){if(!this.ctx)return;let a=this.ctx,l=a.currentTime+o,c=a.createOscillator(),h=a.createGain();c.type=t,c.frequency.setValueAtTime(e,l),c.frequency.exponentialRampToValueAtTime(Math.max(20,n),l+s),h.gain.setValueAtTime(r,l),h.gain.exponentialRampToValueAtTime(.001,l+s),c.connect(h),h.connect(this.master),c.start(l),c.stop(l+s+.02)}shot(t="pistol"){t==="shotgun"?(this.noise(.35,1200,.6,1),this.tone("square",110,40,.2,.45),this.tone("square",700,500,.04,.1,.45),this.noise(.05,3e3,2,.25,"bandpass",.5)):t==="smg"?(this.noise(.08,3200,.8,.55),this.tone("square",220,90,.06,.2)):t==="rifle"?(this.noise(.5,1800,.5,1),this.tone("sawtooth",140,35,.3,.45),this.noise(.08,2500,2,.2,"bandpass",.6)):(this.noise(.18,2600,.7,.9),this.tone("square",160,50,.12,.35))}swap(){this.noise(.06,2500,2,.25,"bandpass"),this.tone("square",400,600,.04,.1,.05)}pin(){this.tone("square",1500,1300,.04,.15),this.noise(.12,1500,1,.2,"bandpass",.05)}bounce(t=.3){this.tone("triangle",500,300,.05,t*.4)}pickup(){this.tone("triangle",700,1100,.09,.2),this.tone("triangle",1100,1400,.08,.15,.07)}heal(){[0,.06,.12].forEach((t,e)=>this.tone("sine",500+e*160,520+e*160,.12,.2,t))}crate(){this.noise(.3,400,1,.5),this.tone("sine",100,50,.2,.4)}flare(){this.noise(1.2,4e3,.6,.12,"highpass")}slam(t=1){this.tone("sine",70,25,.8,t),this.noise(.7,250,.8,t*.9)}windup(t=.4){this.tone("sawtooth",60,140,.8,t*.4)}rock(t=.5){this.noise(.4,300,1,t),this.tone("sine",90,40,.3,t*.5)}bossDown(){this.explode(1),[0,.25,.5,.75].forEach((t,e)=>this.tone("triangle",330+e*110,330+e*110,.3,.2,.6+t))}empty(){this.tone("square",900,700,.04,.15)}reload(){this.tone("square",500,300,.05,.15),this.tone("square",700,900,.05,.15,.35),this.noise(.06,3e3,2,.3,"bandpass",.7)}hit(t){this.tone("triangle",t?1400:900,t?1800:700,.07,.3)}splat(){this.noise(.25,600,1,.6),this.tone("sine",220,60,.25,.3)}hurt(){this.tone("sawtooth",200,90,.25,.3)}groan(t=.12){if(!this.ctx)return;let e=this.ctx,n=e.currentTime,s=e.createOscillator(),r=e.createBiquadFilter(),o=e.createGain(),a=e.createOscillator(),l=e.createGain(),c=70+Math.random()*40;s.type="sawtooth",s.frequency.value=c,r.type="lowpass",r.frequency.value=500,a.frequency.value=5+Math.random()*3,l.gain.value=12,a.connect(l),l.connect(s.frequency),o.gain.setValueAtTime(.001,n),o.gain.exponentialRampToValueAtTime(t,n+.2),o.gain.exponentialRampToValueAtTime(.001,n+1.1),s.connect(r),r.connect(o),o.connect(this.master),s.start(n),a.start(n),s.stop(n+1.2),a.stop(n+1.2)}door(t){this.noise(.35,t?700:500,3,.25,"bandpass"),this.tone("sawtooth",t?180:140,t?260:90,.3,.06),t||this.tone("sine",120,50,.15,.4,.25)}lock(t){this.tone("square",t?1200:900,t?800:1300,.05,.2),this.tone("square",t?600:1500,t?400:1700,.05,.18,.07)}thud(t=.5){this.tone("sine",110,45,.22,t),this.noise(.12,400,1,t*.6)}breakDoor(){this.noise(.6,900,.8,.9),this.tone("sawtooth",160,40,.5,.35)}repair(){this.tone("square",700,650,.04,.12)}coin(){this.tone("square",990,990,.06,.12),this.tone("square",1320,1320,.1,.12,.06)}buy(){[0,.08,.16].forEach((t,e)=>this.tone("triangle",660+e*220,660+e*220,.12,.2,t))}deny(){this.tone("square",220,160,.18,.18)}spit(t=.3){this.noise(.25,1400,2,t,"bandpass"),this.tone("sine",300,120,.2,t*.5)}splash(t=.2){this.noise(.3,900,1,t)}sizzle(){this.noise(.15,5e3,1,.08,"highpass")}explode(t=1){this.noise(.9,380,.7,t),this.tone("sine",90,30,.7,t*.8),this.noise(.4,2400,.5,t*.4)}roar(t=.4){if(!this.ctx)return;let e=this.ctx,n=e.currentTime,s=e.createOscillator(),r=e.createBiquadFilter(),o=e.createGain();s.type="sawtooth",s.frequency.setValueAtTime(70,n),s.frequency.linearRampToValueAtTime(110,n+.3),s.frequency.linearRampToValueAtTime(50,n+1.1),r.type="lowpass",r.frequency.value=700,o.gain.setValueAtTime(.001,n),o.gain.exponentialRampToValueAtTime(t,n+.15),o.gain.exponentialRampToValueAtTime(.001,n+1.2),s.connect(r),r.connect(o),o.connect(this.master),s.start(n),s.stop(n+1.25),this.noise(1,300,1,t*.5)}scream(t=.2){this.tone("sawtooth",600,300,.4,t),this.tone("square",900,450,.35,t*.4)}fuse(){this.tone("square",1800,1800,.05,.12)}night(){[0,.3,.6].forEach((t,e)=>this.tone("triangle",220-e*30,200-e*30,.5,.18,t))}dawn(){[0,.15,.3].forEach((t,e)=>this.tone("triangle",440+e*110,440+e*110,.25,.15,t))}card(t=0){[0,.07,.14,.21].slice(0,2+t).forEach((e,n)=>this.tone("triangle",520+n*180,520+n*180,.12,.2,e))}turret(t=.2){this.noise(.07,3600,1,t),this.tone("square",300,120,.05,t*.5)}mission(){[0,.1,.2,.32].forEach((t,e)=>this.tone("triangle",[523,659,784,1047][e],[523,659,784,1047][e],.18,.2,t))}wave(){[0,.18,.36].forEach((t,e)=>this.tone("square",330+e*110,330+e*110,.16,.18,t))}};var Le=7.2,On=5.6,hi=2.8,ue=.22,zn=1.3,_s=2.15,Mi=1.4,lf=400,Nb=1.65,Ub=2.5,Fb=new he({color:16726830}),zm=new he({color:4970074}),Bb=new he({color:16767370}),Lh=class{constructor(t,e,n,s,r,o,a){this.id=t,this.cx=e,this.cz=n,this.rot=s,this.floorY=r,this.minG=o,this.outsideY=a,this.c=Math.round(Math.cos(s)),this.s=Math.round(Math.sin(s)),this.open=!1,this.locked=!1,this.broken=!1,this.hp=lf,this.maxHp=lf,this.angle=0,this.repairT=0,this.pushT=0,this.bashT=0;let l=On/2,c=Mi-zn/2,h=Mi+zn/2;this.localWalls=[[-Le/2,Le/2,-l,-l+ue,-1,hi],[-Le/2,-Le/2+ue,-l,l,-1,hi],[Le/2-ue,Le/2,-l,l,-1,hi],[-Le/2,c,l-ue,l,-1,hi],[h,Le/2,l-ue,l,-1,hi],[c,h,l-ue,l,_s,hi]],this.localDoor=[c,h,l-ue,l,-1,_s],this.localFurniture=[[-Le/2+ue,-Le/2+ue+1.05,-l+ue,-l+ue+2.05,0,.6],[.4,1.6,-1.65,-.75,0,.8],[Le/2-ue-.35,Le/2-ue,-1.3,.3,0,1.7]],this.walls=this.localWalls.map(d=>this.worldBox(d)),this.door=this.worldBox(this.localDoor),this.furniture=this.localFurniture.map(d=>this.worldBox(d));let u=this.worldBox([-Le/2,Le/2,-On/2,On/2,-1,hi+2]);this.outer=u}toWorld(t,e){return[this.cx+t*this.c+e*this.s,this.cz-t*this.s+e*this.c]}toLocal(t,e){let n=t-this.cx,s=e-this.cz;return[n*this.c-s*this.s,n*this.s+s*this.c]}worldBox([t,e,n,s,r,o]){let[a,l]=this.toWorld(t,n),[c,h]=this.toWorld(e,s);return{x0:Math.min(a,c),x1:Math.max(a,c),z0:Math.min(l,h),z1:Math.max(l,h),y0:this.floorY+r,y1:this.floorY+o}}inside(t,e){let[n,s]=this.toLocal(t,e);return n>-Le/2+ue&&n<Le/2-ue&&s>-On/2+ue&&s<On/2-ue*.5}onFloor(t,e){let[n,s]=this.toLocal(t,e);return Math.abs(n)<Le/2&&Math.abs(s)<On/2}doorPoint(t,e=1){let[n,s]=this.toWorld(Mi,t==="out"?On/2+e:On/2-ue-e);return{x:n,z:s}}doorCenter(){let[t,e]=this.toWorld(Mi,On/2-ue/2);return{x:t,z:e}}passable(){return this.open||this.broken}closedBox(){return this.passable()?null:this.door}hitDoor(t){return this.passable()?!1:(this.hp-=t,this.bashT=.25,this.hp<=0?(this.hp=0,this.broken=!0,this.locked=!1,this.open=!1,!0):!1)}repairStep(t){return this.repairT+=t,this.repairT>=Ub?(this.repairT=0,this.broken=!1,this.hp=this.maxHp,this.open=!1,!0):!1}build(t,e){let n=new Qt;n.position.set(this.cx,this.floorY,this.cz),n.rotation.y=this.rot;let s=[],r=9067062,o=8015406,a=On/2,l=(A,N,G,D,L,H)=>{for(let U=L,W=0;U<H-.01;U+=.4,W++){let F=Math.min(.4,H-U);s.push(ft(new at(N-A,F*.96,D-G),W%2?r:o,[(A+N)/2,U+F/2,(G+D)/2],[0,0,0],[1,1,1],.08))}};for(let[A,N,G,D,L,H]of this.localWalls)l(A,N,G,D,Math.max(0,L),H);for(let A of[-Le/2,Le/2])for(let N of[-a,a])s.push(ft(new oe(.16,.16,hi+.1,6),6175266,[A,(hi+.1)/2,N]));let c=(A,N,G)=>{s.push(ft(new at(1,.8,ue+.06),1911347,[A,1.5,N],[0,G,0])),s.push(ft(new at(1.16,.1,ue+.1),6175266,[A,1.95,N],[0,G,0])),s.push(ft(new at(1.16,.1,ue+.1),6175266,[A,1.05,N],[0,G,0]));for(let D of[.55,-.45])s.push(ft(new at(1.15,.12,ue+.12),11569754,[A,1.5,N],[0,G,D],[1,1,1],.1))};c(-1.8,-a+ue/2,0),c(1.4,-a+ue/2,0),c(-Le/2+ue/2,0,Math.PI/2),c(Le/2-ue/2,1.2,Math.PI/2),s.push(ft(new at(.1,_s,ue+.08),5123608,[Mi-zn/2-.05,_s/2,a-ue/2])),s.push(ft(new at(.1,_s,ue+.08),5123608,[Mi+zn/2+.05,_s/2,a-ue/2])),s.push(ft(new at(zn+.2,.12,ue+.08),5123608,[Mi,_s+.06,a-ue/2])),s.push(ft(new at(Le-.05,.1,On-.05),10121288,[0,-.05,0],[0,0,0],[1,1,1],.05));for(let A=-Le/2+.6;A<Le/2;A+=.6)s.push(ft(new at(.02,.012,On-2*ue),7227948,[A,.002,0]));let h=this.floorY-this.minG+.7;s.push(ft(new at(Le+.3,h,On+.3),8026738,[0,-.1-h/2,0],[0,0,0],[1,1,1],.1));let u=this.floorY-this.outsideY,d=Math.max(0,Math.ceil(u/.28));for(let A=0;A<d;A++)s.push(ft(new at(zn+.6,.28*(d-A),.42),8026738,[Mi,-u+.14*(d-A),a+.2+.4*A],[0,0,0],[1,1,1],.08));let p=-Le/2+ue+.52,f=-a+ue+1.02;s.push(ft(new at(1,.32,2),7227948,[p,.16,f])),s.push(ft(new at(.92,.14,1.92),14209208,[p,.39,f])),s.push(ft(new at(.94,.1,1.2),5926538,[p,.48,f+.35],[0,0,0],[1,1,1],.1)),s.push(ft(new at(.6,.12,.35),15789280,[p,.52,f-.72])),s.push(ft(new at(1.2,.06,.9),9068608,[1,.77,-1.2]));for(let A of[.48,1.52])for(let N of[-1.58,-.82])s.push(ft(new at(.06,.74,.06),6175266,[A,.37,N]));for(let A of[.55,1.45])s.push(ft(new oe(.18,.16,.45,6),8016434,[A,.225,-.35]));let x=Le/2-ue-.17;s.push(ft(new at(.32,1.7,1.55),7227948,[x,.85,-.5]));for(let A=0;A<3;A++){s.push(ft(new at(.34,.04,1.5),9068608,[x-.02,.35+A*.5,-.5]));for(let N=0;N<4;N++)s.push(ft(new oe(.06,.06,.14,6),[12070954,3108784,14200880,4160058][(N+A)%4],[x-.04,.44+A*.5,-1+N*.32]))}s.push(ft(new at(.7,.7,.7),11041605,[-Le/2+ue+.45,.35,a-ue-.55],[0,.3,0],[1,1,1],.08)),s.push(ft(new at(2,.015,1.4),9058858,[-.3,.008,.4],[0,0,0],[1,1,1],.05));let m=new kt(ps(s),Rn.v);m.castShadow=!0,m.receiveShadow=!0,n.add(m);let g=new kt(new at(.12,.18,.12),Bb);g.position.set(1.2,.89,-1.3),n.add(g);let _=[],v=.5,M=On/2+.45,S=M/Math.cos(v),T=hi+M*Math.tan(v);for(let A of[-1,1])_.push(ft(new at(Le+.7,.14,S),7221798,[0,hi+M*Math.tan(v)/2+.07,A*M/2],[A*v,0,0],[1,1,1],.08));let y=new no;y.moveTo(-On/2,0),y.lineTo(On/2,0),y.lineTo(0,T-hi),y.closePath();for(let A of[-Le/2,Le/2-.2]){let N=new ua(y,{depth:.2,bevelEnabled:!1});N.rotateY(Math.PI/2),N.translate(A,hi,0),_.push(ft(N,8015406))}_.push(ft(new oe(.1,.1,.25,6),5921370,[-Le/4,T+.05,-.6])),this.roof=new kt(ps(_),Rn.v),this.roof.castShadow=!0,n.add(this.roof);let b=new Qt;b.position.set(Mi-zn/2,0,a-ue/2),n.add(b);let R=[ft(new at(zn-.04,_s-.03,.08),6962978,[zn/2,_s/2,0],[0,0,0],[1,1,1],.06)];for(let A of[.4,1.75])R.push(ft(new at(zn-.12,.12,.12),5911576,[zn/2,A,0]));R.push(ft(new at(.12,1.5,.12),5911576,[zn/2,1.07,0],[0,0,.62]));for(let A of[-.08,.08])R.push(ft(new Zn(.045,6,4),13214282,[zn-.16,1.02,A]));this.leaf=new kt(ps(R),Rn.v),this.leaf.castShadow=!0,b.add(this.leaf),this.lockLights=[];for(let A of[-.075,.075]){let N=new kt(new at(.07,.07,.02),zm);N.position.set(zn-.16,1.18,A),b.add(N),this.lockLights.push(N)}this.hinge=b;let P=[];for(let A=0;A<4;A++)P.push(ft(new at(.3,.06,1.1+A*.15),6962978,[Mi-.5+A*.33,.04,a-ue-.9-A*.1],[0,A*.4-.6,0]));this.debris=new kt(ps(P),Rn.v),this.debris.visible=!1,n.add(this.debris),t.add(n),this.group=n}update(t,e){let n=this.broken?0:this.open?Nb:0;this.angle+=(n-this.angle)*Math.min(1,t*9),this.hinge.rotation.y=this.angle,this.leaf.visible=!this.broken,this.debris.visible=this.broken;for(let s of this.lockLights)s.visible=!this.broken,s.material=this.locked?Fb:zm;this.bashT>0?(this.bashT-=t,this.hinge.position.x=Mi-zn/2+(Math.random()-.5)*.04):this.hinge.position.x=Mi-zn/2,this.roof.visible=!e}},Ob=[{x:en.x+55,z:en.z+10},{x:jn.x+20,z:jn.z+70},{x:Pe.x+55,z:Pe.z-20},{x:un.x-20,z:un.z+85},{x:_e.x+60,z:_e.z+40}],zb=[[en.x,en.z,42],[pe.x,pe.z,pe.r+15],[Nn.x,Nn.z,45],[Gs.x,Gs.z,38],[bn.x,bn.z,25],[_e.x,_e.z,_e.r+10],[Pe.x,Pe.z,Pe.r+12]],Dh=class{constructor(){this.list=[],this.player=null}plan(t,e){let n=(s,r,o)=>{let a=new Lh(0,s,r,o,0,0,0),l=a.outer;for(let p of this.list)if(Math.hypot(p.cx-s,p.cz-r)<45)return null;for(let[p,f,x]of zb)if(Math.hypot(s-p,r-f)<x)return null;let c=1e9,h=-1e9;for(let p=l.x0-2.5;p<=l.x1+2.5;p+=1.2)for(let f=l.z0-2.5;f<=l.z1+2.5;f+=1.2){if(!t.inside(p,f,25)||t.depth(p,f)>0||f>Di(p)-50||ih(p,f))return null;let x=e.nearest(p,f);if(x&&x.d<15)return null;let m=t.height(p,f);c=Math.min(c,m),h=Math.max(h,m)}if(h-c>1.3)return null;let u=a.doorPoint("out",1.2),d=t.height(u.x,u.z);return{floorY:h+.2,minG:c,outY:d}};for(let s of Ob){let r=!1;for(let o=0;o<=64&&!r;o+=4){let a=Math.max(1,Math.round(2*Math.PI*o/4));for(let l=0;l<a&&!r;l++){let c=l/a*Math.PI*2,h=s.x+Math.cos(c)*o,u=s.z+Math.sin(c)*o,d=null;for(let p=0;p<4;p++){let f=p*Math.PI/2,x=n(h,u,f);x&&(!d||x.floorY-x.outY<d.f.floorY-d.f.outY)&&(d={rot:f,f:x})}d&&(this.list.push(new Lh(this.list.length,h,u,d.rot,d.f.floorY,d.f.minG,d.f.outY)),r=!0)}}}return this.list}build(t,e){for(let n of this.list)n.build(t,e)}floorAt(t,e){for(let n of this.list)if(t>n.outer.x0&&t<n.outer.x1&&e>n.outer.z0&&e<n.outer.z1&&n.onFloor(t,e))return n.floorY;return NaN}blocks(t,e,n=3){for(let s of this.list)if(t>s.outer.x0-n&&t<s.outer.x1+n&&e>s.outer.z0-n&&e<s.outer.z1+n+2)return!0;return!1}houseOf(t,e){for(let n of this.list)if(n.inside(t,e))return n;return null}near(t,e,n){return this.blocks(t,e,n)}*boxes(t=!0,e=null,n=null,s=20){for(let r of this.list){if(e!==null&&(e<r.outer.x0-s||e>r.outer.x1+s||n<r.outer.z0-s||n>r.outer.z1+s))continue;for(let a of r.walls)yield a;let o=r.closedBox();if(o&&(yield o),t)for(let a of r.furniture)yield a}}collide(t,e,n){let s=!1;for(let r=0;r<2;r++)for(let o of this.boxes(!0,t.x,t.z,4)){if(n>o.y1-.05||n+1.7<o.y0||t.x<o.x0-e||t.x>o.x1+e||t.z<o.z0-e||t.z>o.z1+e)continue;let a=t.x-(o.x0-e),l=o.x1+e-t.x,c=t.z-(o.z0-e),h=o.z1+e-t.z,u=Math.min(a,l,c,h);u===a?t.x=o.x0-e:u===l?t.x=o.x1+e:u===c?t.z=o.z0-e:t.z=o.z1+e,s=!0}return s}rayHit(t,e,n,s){let r=-1;for(let o of this.boxes(!0)){let a=n,l=r>0?r:s,c=[[t.x,e.x,o.x0,o.x1],[t.y,e.y,o.y0,o.y1],[t.z,e.z,o.z0,o.z1]],h=!0;for(let[u,d,p,f]of c){if(Math.abs(d)<1e-9){if(u<p||u>f){h=!1;break}continue}let x=(p-u)/d,m=(f-u)/d;if(x>m&&([x,m]=[m,x]),a=Math.max(a,x),l=Math.min(l,m),a>l){h=!1;break}}h&&(r=a)}return r}segBlocked(t,e){let n={x:e.x-t.x,y:0,z:e.z-t.z},s=Math.hypot(n.x,n.z);if(s<1e-6)return!1;n.x/=s,n.z/=s;for(let r of this.boxes(!1,t.x,t.z,s+2)){let o=0,a=s,l=!0;for(let[c,h,u,d]of[[t.x,n.x,r.x0,r.x1],[t.z,n.z,r.z0,r.z1]]){if(Math.abs(h)<1e-9){if(c<u||c>d){l=!1;break}continue}let p=(u-c)/h,f=(d-c)/h;if(p>f&&([p,f]=[f,p]),o=Math.max(o,p),a=Math.min(a,f),o>a){l=!1;break}}if(l)return!0}return!1}doorNear(t,e=2){let n=null,s=e;for(let r of this.list){let o=r.doorCenter(),a=Math.hypot(o.x-t.x,o.z-t.z);a<s&&Math.abs(t.y-r.floorY)<2&&(s=a,n=r)}return n}doorwayClear(t,e){let n=t.door,s=.3;for(let r of e)if(r.x>n.x0-s&&r.x<n.x1+s&&r.z>n.z0-s&&r.z<n.z1+s)return!1;return!0}update(t,e){let n=e?this.houseOf(e.x,e.z):null;for(let s of this.list)s.update(t,s===n)}nav(t,e){let n=this.houseOf(e.x,e.z),s=this.houseOf(t.x,t.z);if(n===s)return{x:e.x,z:e.z,door:null};let r=s||n,o=s?"in":"out",a=r.doorPoint(o,.9),l=r.doorPoint(o==="out"?"in":"out",1.2),c=Math.hypot(a.x-t.x,a.z-t.z);return r.passable()?c<1?{x:l.x,z:l.z,door:null}:{x:a.x,z:a.z,door:null}:{x:a.x,z:a.z,door:c<1?r:null}}setDoorStrength(t){for(let e of this.list){let n=e.maxHp;e.maxHp=Math.round(lf*t),e.broken||(e.hp=Math.min(e.maxHp,e.hp+(e.maxHp-n)))}}reset(){for(let t of this.list)t.open=!1,t.locked=!1,t.broken=!1,t.hp=t.maxHp,t.repairT=0,t.angle=0}};var Nh=[{id:"dmg",name:"Hollow Points",desc:"+10% bullet damage",max:5,base:120},{id:"mag",name:"Extended Mag",desc:"+2 rounds per magazine",max:4,base:100},{id:"reload",name:"Quick Hands",desc:"10% faster reload",max:4,base:110},{id:"hp",name:"Tough Skin",desc:"+15 max health",max:5,base:130},{id:"speed",name:"Running Shoes",desc:"+5% move speed",max:3,base:150},{id:"door",name:"Steel Hinges",desc:"+50% door strength",max:3,base:140}],cf=(i,t)=>Math.round(i.base*Math.pow(1.6,t)/10)*10,Ws=[{id:"hoodie",slot:"top",value:"hoodie",name:"Hoodie",price:150},{id:"vest",slot:"top",value:"vest",name:"Tactical vest",price:400},{id:"cargo",slot:"pants",value:"cargo",name:"Cargo trousers",price:120},{id:"beanie",slot:"hat",value:"beanie",name:"Beanie",price:100},{id:"bandana",slot:"hat",value:"bandana",name:"Bandana",price:120},{id:"helmet",slot:"hat",value:"helmet",name:"Army helmet",price:500},{id:"glasses",slot:"extra",value:"glasses",name:"Glasses",price:80},{id:"scarf",slot:"extra",value:"scarf",name:"Red scarf",price:150}],Uh=[{id:"shotgun",name:"Shotgun",desc:"9 pellets. Brutal up close, weak far away.",price:300},{id:"smg",name:"SMG",desc:"Hold to fire. 32 rounds, fast.",price:600},{id:"rifle",name:"Rifle",desc:"Huge damage, goes through 2 zombies. Right-click to scope.",price:900}],hf=(i,t)=>Ws.find(e=>e.slot===i&&e.value===t)||null;function km(i){i.coins=Number.isFinite(i.coins)?Math.max(0,Math.floor(i.coins)):0,i.upg=i.upg&&typeof i.upg=="object"?i.upg:{};for(let t of Nh)i.upg[t.id]=Math.min(t.max,Math.max(0,Math.floor(i.upg[t.id]||0)));return i.owned=Array.isArray(i.owned)?i.owned.filter(t=>Ws.some(e=>e.id===t)):[],i.guns=Array.isArray(i.guns)?i.guns.filter(t=>Uh.some(e=>e.id===t)):[],i.guns.includes(i.primary)||(i.primary=null),i}var Fh=(i,t,e)=>{let n=hf(t,e);return!n||i.owned.includes(n.id)};function Hm(i,t){let e=Nh.find(r=>r.id===t);if(!e)return{ok:!1,reason:"unknown"};let n=i.upg[t]||0;if(n>=e.max)return{ok:!1,reason:"max"};let s=cf(e,n);return i.coins<s?{ok:!1,reason:"coins"}:(i.coins-=s,i.upg[t]=n+1,{ok:!0})}function uf(i,t){let e=Ws.find(n=>n.id===t);return e?i.owned.includes(t)?{ok:!1,reason:"owned"}:i.coins<e.price?{ok:!1,reason:"coins"}:(i.coins-=e.price,i.owned.push(t),{ok:!0}):{ok:!1,reason:"unknown"}}function Gm(i,t){let e=Uh.find(n=>n.id===t);return e?i.guns.includes(t)?{ok:!1,reason:"owned"}:i.coins<e.price?{ok:!1,reason:"coins"}:(i.coins-=e.price,i.guns.push(t),i.primary=t,{ok:!0}):{ok:!1,reason:"unknown"}}function Vm(i,t){return t!==null&&!i.guns.includes(t)?!1:(i.primary=t,!0)}function df(i){let t=e=>i.upg&&i.upg[e]||0;return{dmgMul:1+.1*t("dmg"),magAdd:2*t("mag"),reloadMul:Math.pow(.9,t("reload")),hpAdd:15*t("hp"),speedMul:1+.05*t("speed"),doorMul:1+.5*t("door")}}var Wm=(i,t)=>(i.coins||5)+(t?2:0),Xm=i=>10*i;var Ms=i=>String(i).replace(/[&<>"]/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[t]),kb=i=>`#${i.toString(16).padStart(6,"0")}`,qm=[{id:"body",name:"Body",keys:["build","skin"]},{id:"hair",name:"Hair & face",keys:["hair","hairColor","face"]},{id:"clothes",name:"Clothes",keys:["top","topColor","pants","pantsColor","shoes"]},{id:"gear",name:"Gear",keys:["hat","extra"]}],Bh=class{constructor(t,e){this.root=t,this.ctx=e,this.tab="body",this.draft=null,t.addEventListener("click",n=>this.click(n))}open(){this.draft={...this.ctx.save.avatar},this.render()}unowned(){return Ws.filter(t=>this.draft[t.slot]===t.value&&!this.ctx.save.owned.includes(t.id))}render(){let t=this.ctx.save,e=qm.find(o=>o.id===this.tab),n=`<div class="tabs">${qm.map(o=>`<button data-tab="${o.id}" class="${o.id===this.tab?"on":""}">${o.name}</button>`).join("")}</div><div class="opts">`;for(let o of e.keys){let a=Ki[o];n+=`<div class="optRow"><div class="optLbl">${a.label}</div><div class="chips">`,a.colors?n+=a.colors.map((l,c)=>`<button class="sw${this.draft[o]===c?" on":""}" data-k="${o}" data-v="${c}" style="background:${kb(l)}" aria-label="${a.label} ${c+1}"></button>`).join(""):n+=a.options.map(l=>{let c=!Fh(t,o,l.id),h=hf(o,l.id);return`<button class="chip${this.draft[o]===l.id?" on":""}${c?" lock":""}" data-k="${o}" data-v="${l.id}">${Ms(l.name)}${c?` <i>&#128274; ${h.price}</i>`:""}</button>`}).join(""),n+="</div></div>"}n+="</div>";let s=this.unowned(),r=s.reduce((o,a)=>o+a.price,0);n+=s.length?`<div class="buyBar">Trying on: ${s.map(o=>Ms(o.name)).join(", ")}<button class="btn small" data-act="buyAll" ${t.coins<r?"disabled":""}>Buy &middot; <span class="coin"></span>${r}</button></div>`:"",n+='<div class="row"><button class="btn grey small" data-act="random">Random</button><button class="btn small" data-act="done">Done</button></div>',this.root.innerHTML=n}click(t){let e=t.target.closest("button");if(!e||!this.draft)return;let n=this.ctx.save,s=this.ctx.sfx;if(e.dataset.tab){this.tab=e.dataset.tab,s.repair(),this.render();return}if(e.dataset.k){let o=e.dataset.k,a=Ki[o].colors?+e.dataset.v:e.dataset.v;this.draft[o]=a,s.repair(),this.ctx.onPreview(this.draft),this.render();return}let r=e.dataset.act;if(r==="random"&&(this.draft=Sr(cm()),s.repair(),this.ctx.onPreview(this.draft),this.render()),r==="buyAll"){for(let o of this.unowned())if(!uf(n,o.id).ok){s.deny(),this.ctx.toast("Not enough coins"),this.render();return}s.buy(),this.ctx.toast("Bought! Looking sharp."),this.ctx.onSave(),this.render()}if(r==="done"){for(let o of this.unowned())this.draft[o.slot]=n.avatar[o.slot];n.avatar=Sr(this.draft),this.ctx.onPreview(n.avatar),this.ctx.onSave(),this.ctx.onClose()}}cancel(){this.draft&&this.ctx.onPreview(this.ctx.save.avatar),this.draft=null}},Oh=class{constructor(t,e){this.root=t,this.ctx=e,this.tab="upgrades",t.addEventListener("click",n=>this.click(n))}open(){this.render()}render(){let t=this.ctx.save,e=(s,r)=>`<button data-tab="${s}" class="${this.tab===s?"on":""}">${r}</button>`,n=`<div class="tabs">${e("upgrades","Upgrades")}${e("guns","Guns")}${e("outfits","Outfits")}</div><div class="shopList">`;if(this.tab==="guns"){n+=`<div class="item"><div class="iTxt"><b>Pistol</b><span>Always carried. Endless ammo.</span></div><button class="btn small ${t.primary?"":"grey"}" data-equip="" ${t.primary?"":"disabled"}>${t.primary?"Pistol only":"Equipped"}</button></div>`;for(let s of Uh){let r=t.guns.includes(s.id),o=t.primary===s.id;n+=`<div class="item"><div class="iTxt"><b>${Ms(s.name)}</b><span>${Ms(s.desc)}</span></div>
          ${r?`<button class="btn small ${o?"grey":""}" data-equip="${s.id}" ${o?"disabled":""}>${o?"Equipped":"Equip"}</button>`:`<button class="btn small" data-gun="${s.id}" ${t.coins<s.price?"disabled":""}><span class="coin"></span>${s.price}</button>`}</div>`}n+='<div class="iTxt" style="padding:0 1vh"><span>Supply drops can also hand you any gun for one run.</span></div>'}else if(this.tab==="upgrades")for(let s of Nh){let r=t.upg[s.id]||0,o=r>=s.max,a=cf(s,r);n+=`<div class="item"><div class="iTxt"><b>${Ms(s.name)}</b><span>${Ms(s.desc)}</span><div class="pips">${Array.from({length:s.max},(l,c)=>`<i class="${c<r?"on":""}"></i>`).join("")}</div></div>
          <button class="btn small" data-up="${s.id}" ${o||t.coins<a?"disabled":""}>${o?"Max":`<span class="coin"></span>${a}`}</button></div>`}else for(let s of Ws){let r=t.owned.includes(s.id),o=t.avatar[s.slot]===s.value;n+=`<div class="item"><div class="iTxt"><b>${Ms(s.name)}</b><span>${{top:"Top",pants:"Trousers",hat:"Hat",extra:"Extra"}[s.slot]}</span></div>
          ${r?`<button class="btn small ${o?"grey":""}" data-wear="${s.id}" ${o?"disabled":""}>${o?"Wearing":"Wear"}</button>`:`<button class="btn small" data-buy="${s.id}" ${t.coins<s.price?"disabled":""}><span class="coin"></span>${s.price}</button>`}</div>`}n+='</div><div class="row"><button class="btn grey small" data-act="back">Back</button></div>',this.root.innerHTML=n}click(t){let e=t.target.closest("button");if(!e)return;let n=this.ctx.save,s=this.ctx.sfx;if(e.dataset.tab){this.tab=e.dataset.tab,s.repair(),this.render();return}if(e.dataset.up){Hm(n,e.dataset.up).ok?(s.buy(),this.ctx.onSave()):s.deny(),this.render();return}if(e.dataset.buy){if(uf(n,e.dataset.buy).ok){s.buy();let o=Ws.find(a=>a.id===e.dataset.buy);this.ctx.onWear(o.slot,o.value),this.ctx.toast(`${o.name} bought and worn`),this.ctx.onSave()}else s.deny();this.render();return}if(e.dataset.gun){Gm(n,e.dataset.gun).ok?(s.buy(),this.ctx.toast("Unlocked and equipped"),this.ctx.onSave()):s.deny(),this.render();return}if(e.dataset.equip!==void 0){Vm(n,e.dataset.equip||null),s.repair(),this.ctx.onSave(),this.render();return}if(e.dataset.wear){let r=Ws.find(o=>o.id===e.dataset.wear);this.ctx.onWear(r.slot,r.value),s.repair(),this.ctx.onSave(),this.render();return}e.dataset.act==="back"&&this.ctx.onClose()}},zh=class{constructor(t,e){this.root=t,this.ctx=e,t.addEventListener("click",n=>this.click(n))}open(){this.render()}render(){let t=this.ctx.save,e='<h2>Camp</h2><div class="intro"><span>Your first cabin is your base. Upgrades here stay for good, and you can see them on the island.</span></div><div class="shopList">';for(let n of Sh){let s=t.camp[n.id]||0,r=tf(t,n.id);e+=`<div class="item"><div class="iTxt"><b>${Ms(n.name)}</b><span>${Ms(n.desc(Math.max(1,r===null?s:s+1)))}</span><div class="pips">${n.costs.map((o,a)=>`<i class="${a<s?"on":""}"></i>`).join("")}</div></div>
        <button class="btn small" data-camp="${n.id}" ${r===null||t.coins<r?"disabled":""}>${r===null?"Max":`${s?"Upgrade":"Build"} <span class="coin"></span>${r}`}</button></div>`}e+='</div><div class="row"><button class="btn grey small" data-act="back">Back</button></div>',this.root.innerHTML=e}click(t){let e=t.target.closest("button");if(e){if(e.dataset.camp){Pm(this.ctx.save,e.dataset.camp).ok?(this.ctx.sfx.buy(),this.ctx.toast("Built!"),this.ctx.onBuy()):this.ctx.sfx.deny(),this.render();return}e.dataset.act==="back"&&this.ctx.onClose()}}};var Rt=i=>document.getElementById(i),Ee=new URLSearchParams(location.search),ti=Ee.has("debug"),Zs=ti&&Ee.has("demo"),Hb=()=>new Promise(i=>requestAnimationFrame(()=>i())),ei,Ue,Ae,vi,xf,Ya,Va,yf,vs,Ye,me,jm=[],Qm=[],ff=0,Q,Fe,sn,Ys,Ft,_f,Wa,tg,Pr,Oi,$s,Qa,Hh,Yn=sf(),Ao=[],we="loading",Ja="home",Xa=0,Ka=0,Ge=[],nt={wave:0,W:null,queue:[],phase:"break",toSpawn:0,maxAlive:0,spawnT:0,breakT:0,cardT:0,kills:0,shots:0,hits:0,coins:0,speedBase:1,burnT:0,grenades:1,rules:Jd("classic"),done:[]},Dt={},on=0,pf=0,Gh=0,To=!1,Ir=!1,Wh=!1,Vh=0,kn={},qh=62,Ym=5,Bi={x:en.x,z:en.z,yaw:0},Fi={spin:0,drag:null};async function Gb(){let i=Rt("loadFill"),t=o=>{i.style.width=`${Math.round(o*100)}%`};if(t(.02),await dn.init(),dn.loadingStart(),Dt=dn.load(),Dt.best=Dt.best||0,Dt.kills=Dt.kills||0,km(Dt),Im(Dt),wm(Dt),_h(Dt),Dt.bestNights=Dt.bestNights||0,ti&&Ee.has("coins")&&(Dt.coins=+Ee.get("coins")),ti&&Ee.has("campall"))for(let o in Dt.camp)Dt.camp[o]=+Ee.get("campall")||3;ti&&Ee.has("best")&&(Dt.best=+Ee.get("best")),Dt.avatar=Sr(Dt.avatar);for(let o of Object.keys(Dt.avatar))Fh(Dt,o,Dt.avatar[o])||(Dt.avatar[o]=Sr({})[o]);let e=dn.device!=="desktop"||Ee.has("lowq");e?(Bn.trees=.5,Bn.shadows=!1,Bn.far=300):Bn.trees=.8,document.body.classList.toggle("touch",dn.device!=="desktop"),ei=new jc({antialias:!e,powerPreference:"high-performance"}),ei.setPixelRatio(Math.min(window.devicePixelRatio||1,e?1.25:1.5)),ei.setSize(window.innerWidth,window.innerHeight),ei.toneMapping=Ma,ei.toneMappingExposure=1.08,ei.shadowMap.enabled=Bn.shadows,ei.shadowMap.type=cr,Rt("game").appendChild(ei.domElement),Ae=new En(qh,window.innerWidth/window.innerHeight,.1,2600),Vb(),z0();let n=[()=>{vs=new sh(Fd)},()=>{Ya=rm(Ue,{})},()=>{let o=tm(vs,{});Qm=o.children,Ue.add(o)},()=>{Ye=new lh(vs),me=new Dh,me.plan(Ye,vs),Ye.setHouses(me),me.build(Ue,Ye)},()=>{Va=em(vs,Ue),nm(vs,Ue,vs.sOf(0,160)),yf=sm(vs,Ue)},()=>{jm=im(vs,Ue,{block:(o,a)=>me.blocks(o,a)})},()=>{Ys=new Ih(Ye,Rt("mini"),Rt("mapFull"),me)}];for(let o=0;o<n.length;o++)await n[o](),t(.05+.95*(o+1)/n.length),await Hb();let s=me.list[0];if(s){let o=s.doorPoint("out",2.4),a=s.doorCenter();Bi.x=o.x,Bi.z=o.z,Bi.yaw=Math.atan2(o.x-a.x,o.z-a.z)}sn=new Ch(Ue),Pr=new xh(Ue),Oi=new Rh({scene:Ue,sun:vi,hemi:xf,sky:Ya,renderer:ei,camera:Ae,far:Bn.far}),Q=new dh(Ue,Ye,me,Dt.avatar),Fe=new Ha(df(Dt)),$s=new wh(Ue),Qa=new Th(Ue),Hh=new bh(Ue,Ye,me.list[0]),Hh.refresh(Dt.camp),Pr.onRock=o=>{sn.burst(o,10,9075296,{speed:3,life:.6,size:.2,grow:1});let a=o.distanceTo(Q.pos);a<40&&(Ft.rock(.4*(1-a/40)),on=Math.max(on,.4*(1-a/15)))},Ft=new Ph,Ft.setPlatformMuted(dn.muted()),dn.onSettings(o=>{o&&"muteAudio"in o&&Ft.setPlatformMuted(!!o.muteAudio)});let r=()=>dn.save(Dt);if(_f=new Bh(Rt("panelAvatar"),{save:Dt,sfx:Ft,onPreview:o=>Q.setAvatar(o),onSave:()=>{r(),$a()},onClose:()=>bi("home"),toast:xn}),Wa=new Oh(Rt("panelShop"),{save:Dt,sfx:Ft,onSave:()=>{r(),$a()},onWear:(o,a)=>{Dt.avatar[o]=a,Q.setAvatar(Dt.avatar)},onClose:()=>bi("home"),toast:xn}),tg=new zh(Rt("panelCamp"),{save:Dt,sfx:Ft,onBuy:()=>{Hh.refresh(Dt.camp),r(),$a()},onClose:()=>bi("home"),toast:xn}),fS(),window.addEventListener("resize",Km),Km(),Rt("loading").classList.add("hidden"),dn.loadingStop(),eg(),ti&&Ee.has("panel")&&bi(Ee.get("panel")),ti&&Ee.has("spin")&&(Fi.spin=+Ee.get("spin")),ti&&Ee.has("tab")&&Wa&&(Wa.tab=Ee.get("tab"),Wa.render()),ti&&Ee.has("lineup")&&aS(),ti&&Ee.has("inside")&&lS(),ti&&Ee.has("cards")&&(bs(),nt.wave=4,nt.W=Yd(4,Math.random,nt.rules),Q.hp=40,ag()),Zs){bs(Ee.get("mode")||"classic");let o=+Ee.get("prewarm")||0;for(let a=0;a<o*30&&(we==="play"||we==="cards");a++)we==="cards"&&Xh(Math.floor(Math.random()*Ao.length)),qs(1/30);console.log(`[demo] prewarmed ${o}s: wave ${nt.wave} kills ${nt.kills} alive ${Ge.filter(a=>a.alive).length} hp ${Math.ceil(Q.hp)} shots ${nt.shots} hits ${nt.hits}`)}console.log(`[houses] ${me.list.length} built: ${me.list.map(o=>`#${o.id+1} (${o.cx.toFixed(0)}, ${o.cz.toFixed(0)}) floor ${o.floorY.toFixed(1)}`).join(", ")}`),Ka=performance.now(),requestAnimationFrame(Ui)}function Vb(){if(Ue=new $o,Ue.fog=new Yo(13625074,45,Math.min(Bn.far,300)),xf=new fa(15135999,5205560,1.75),Ue.add(xf),vi=new ya(16773334,2.9),vi.position.set(55,100,35),Bn.shadows){vi.castShadow=!0,vi.shadow.mapSize.set(2048,2048);let i=vi.shadow.camera;i.left=-45,i.right=45,i.top=45,i.bottom=-45,i.near=1,i.far=320,vi.shadow.bias=-6e-4,vi.shadow.normalBias=.06}Ue.add(vi),Ue.add(vi.target)}function tl(i){for(let t of["title","pause","dead","cards"])Rt(t).classList.toggle("hidden",t!==i);document.body.classList.toggle("playing",i===null)}function $a(){for(let i of document.querySelectorAll(".coinVal"))i.textContent=Dt.coins}function eg(){we="title";for(let i of Ge)i.dispose();Ge=[],sn&&sn.clear(),Pr.clear(),me.reset(),Oi.set(!1,!0),Fa.speed=1,$s.clear(),Qa.clear(),Rt("bossBar").classList.add("hidden"),Q.setGun(Dt.primary||"pistol"),Q.pos.set(Bi.x,Ye.height(Bi.x,Bi.z),Bi.z),Q.yaw=Bi.yaw,Q.rig.root.visible=!0,Rt("bestT").textContent=Dt.best?`Best: wave ${Dt.best} \xB7 ${Dt.kills} zombies defeated`:"Fight off waves of the dead. Lock yourself in a safehouse when it gets bad.",ng(),$a(),ja(),bi("home"),tl("title")}function bi(i){Ja==="avatar"&&i!=="avatar"&&_f.cancel(),Ja=i;for(let t of["home","avatar","shop","how","camp"])Rt(`panel${t[0].toUpperCase()}${t.slice(1)}`).classList.toggle("hidden",t!==i);Rt("title").classList.toggle("editing",i==="avatar"),i==="avatar"&&_f.open(),i==="shop"&&Wa.open(),i==="camp"&&tg.open(),i==="home"&&ng(),$a()}function ng(){_h(Dt);let i=Dt.daily,t=Dt.best>=Eo;Rt("btnNights").disabled=!t,Rt("nightsSub").textContent=t?Dt.bestNights?`best wave ${Dt.bestNights} \xB7 coins x2`:"every wave a night \xB7 coins x2":`reach wave ${Eo} to unlock`,Rt("dailyMods").textContent=Oa().map(e=>e.name).join(" + "),Rt("dailySub").textContent=`${Oa().map(e=>e.desc).join(" \xB7 ")}`,Rt("dailyGoal").innerHTML=i.claimed?`Done today \u2714 best wave ${i.best}`:`Reach wave ${$d}: <span class="coin"></span>${Zd+25*Math.min(10,i.streak)}`,Rt("dailyStreak").textContent=i.streak?`\u{1F525} ${i.streak} day streak`:"",ig(Rt("missionList"))}function ig(i){i.innerHTML=Dt.missions.map(t=>`<div class="mis"><div class="misT">${jd(t)}<span><span class="coin"></span>${t.reward}</span></div><div class="misBar"><i style="width:${Math.min(100,100*t.n/t.goal)}%"></i></div><small>${Math.min(t.n,t.goal)} / ${t.goal}</small></div>`).join("")}function Ro(i){for(let t of i)nt.done.push(t),Ft.mission(),xn(`Mission complete: ${jd(t)} +${t.reward} coins`,3);i.length&&dn.save(Dt)}var sg=i=>i.mode==="nights"?"Endless Nights":i.mode==="daily"?"Daily Challenge":"Classic";function bs(i="classic"){var n;i==="nights"&&Dt.best<Eo&&!ti&&(i="classic"),nt.rules=Jd(i),Ft.init();for(let s of Ge)s.dispose();Ge=[],sn.clear(),Pr.clear(),$s.clear(),Qa.clear(),Yn=sf(),Fe=new Ha(null,nt.rules.startGun||Dt.primary),rg();for(let s of Fe.slots)s&&(s.ammo=s.G.mag);Q.setGun(Fe.w.id),me.reset(),Q.spawn(Bi.x,Bi.z,Bi.yaw),Q.rig.root.visible=!0,Object.assign(nt,{wave:0,W:null,queue:[],phase:"break",toSpawn:0,maxAlive:0,spawnT:0,breakT:2.5,cardT:0,kills:0,shots:0,hits:0,coins:0,burnT:0,done:[]}),nt.grenades=(n=nt.rules.grenades)!=null?n:1+Dt.camp.bench;let t=ti?Math.max(1,+Ee.get("wave")||1):1;nt.wave=t-1,Oi.set(yh(nt.rules,t),!0),Fa.speed=nt.rules.zombieSpeed,cg(),Ae.fov=qh,Ae.updateProjectionMatrix(),we="play",tl(null),Zh();let e=nt.rules;Ss(e.mode==="classic"?"Survive the outbreak!":sg(e),e.mode==="daily"?Oa().map(s=>s.name).join(" + "):e.mode==="nights"?"Every wave is a night. Coins x2.":"The cabin behind you is your camp: E door \xB7 L lock",3),dn.gameplayStart()}function rg(){let i=df(Dt),t=Yn,e=nt.rules;Fe.apply({dmgMul:i.dmgMul*t.dmgMul*e.dmgMul,magAdd:i.magAdd+t.magAdd,reloadMul:i.reloadMul*t.reloadMul,rateMul:t.rateMul,headAdd:t.headAdd,pierce:t.pierce}),Q.maxHp=Math.round((100+i.hpAdd+t.hpAdd)*e.playerHp),Q.hp=Math.min(Q.hp,Q.maxHp),nt.speedBase=i.speedMul*t.speedMul*e.playerSpeed,me.setDoorStrength(i.doorMul*t.doorMul)}var Mf=()=>Yn.adrenaline&&Q.hp>0&&Q.hp<Q.maxHp*.35;function mf(){we==="play"&&(we="pause",Ir=!1,ja(),tl("pause"),Ft.suspend(!0),dn.gameplayStop())}function $m(){we==="pause"&&(we="play",tl(null),Ft.suspend(!1),Zh(),Ka=performance.now(),dn.gameplayStart())}function og(){we="dead",Ir=!1,ja(),dn.gameplayStop();let i=Math.max(1,nt.wave),t=nt.rules,e=t.mode==="nights"?"bestNights":"best",n=!1,s=0,r=Dt.best;if(t.mode==="daily"){let l=Dt.daily.best;s=Sm(Dt,i),n=i>l,nt.coins+=s}else n=i>Dt[e],Dt[e]=Math.max(Dt[e],i);Dt.kills+=nt.kills,Ro(Cr(Dt,"wave",{value:i})),dn.save(Dt),Rt("deadWave").textContent=`Wave ${i}`,Rt("deadStats").textContent=`${nt.kills} zombies defeated \xB7 accuracy ${nt.shots?Math.round(100*nt.hits/nt.shots):0}%`,Rt("deadCoins").innerHTML=`<span class="coin"></span> +${nt.coins} coins \xB7 spend them in the Shop`;let o=t.mode==="daily"?Dt.daily.best:Dt[e];Rt("deadBest").textContent=`${sg(t)} \xB7 ${n?"new best!":`best: wave ${o}`}${s?` \xB7 daily goal reached +${s} coins`:""}${t.mode==="classic"&&r<Eo&&i>=Eo?" \xB7 Endless Nights unlocked!":""}`,Rt("deadMissionsT").textContent=nt.done.length?`${nt.done.length} mission${nt.done.length>1?"s":""} completed this run`:"Missions",ig(Rt("deadMissions"));let a=Object.values(Yn.picks).reduce((l,c)=>l+c,0);Rt("deadStats").textContent+=` \xB7 ${a} upgrade card${a===1?"":"s"}`,document.pointerLockElement&&document.exitPointerLock(),setTimeout(()=>{we==="dead"&&tl("dead")},900)}function gf(){dn.gameplayStop(),eg()}var Za=0;function Ss(i,t="",e=2){Rt("bannerT").textContent=i,Rt("bannerS").textContent=t,Rt("banner").classList.add("show"),Za=e}function xn(i,t=1.8){let e=Rt("toast");e.textContent=i,e.classList.add("show"),Vh=t}function Wb(i){let t=Yd(i,Math.random,nt.rules);nt.wave=i,nt.W=t,nt.queue=t.queue.slice(),nt.toSpawn=nt.queue.length,nt.phase="fight",nt.maxAlive=Math.min(t.maxAlive,dn.device==="desktop"?40:20),nt.spawnT=.5,Fa.speed=(t.night?1.15:1)*nt.rules.zombieSpeed,Oi.set(t.night),Ft.wave();let e=t.intro&&Rr[t.intro],n=`Wave ${i}${t.horde?" \xB7 Horde!":t.boss?" \xB7 BOSS":""}`;t.boss?(Ss(n,`${Rr.boss.name} rises. ${Rr.boss.tip}`,4),Ft.roar(.5)):e?Ss(n,`New zombie: ${e.name}. ${e.tip}`,3.6):Ss(n,i===1?"WASD move \xB7 mouse aim \xB7 click shoot \xB7 R reload \xB7 M map":`${nt.toSpawn} zombies incoming${t.night?" \xB7 night: they are faster":""}`,2.4)}function Xb(i){if(nt.phase==="break"){nt.breakT-=i,nt.breakT<=0&&Wb(nt.wave+1);return}if(nt.phase==="cleared"){nt.cardT-=i,nt.cardT<=0&&ag();return}let t=Ge.filter(e=>e.alive).length;if(nt.queue.length){if(nt.spawnT-=i,nt.spawnT<=0&&t<nt.maxAlive){let e=nt.queue[0],n=Ae.getWorldDirection(new I),s=vm(Ye,Q,n,e==="runner"?40:e==="boss"?24:30,e==="runner"?66:e==="boss"?40:58,me);if(s){let r=new Ar(e,Ue,{hpMul:nt.W.hpMul});r.place(s.x,s.z,Ye),Ge.push(r),nt.queue.shift()}nt.spawnT=nt.W.spawnGap*(.6+Math.random()*.8)}nt.toSpawn=nt.queue.length}else if(t===0&&!Ge.length){nt.phase="cleared",nt.cardT=1.5;let e=Math.round(Xm(nt.wave)*(nt.W.night?1.5:1)*Yn.coinMul*nt.rules.coinMul);Dt.coins+=e,nt.coins+=e,Ft.coin(),Ro(Cr(Dt,"wave",{value:nt.wave})),nt.W.night&&Ro(Cr(Dt,"night")),dn.save(Dt),Ss(`Wave ${nt.wave} cleared!`,`+${e} coins${nt.W.night?" (night bonus)":""}`,2)}}function ag(){if(Ao=Dm(Yn,{hurt:1-Q.hp/Q.maxHp}),!Ao.length){lg();return}we="cards",Ir=!1,To=!1,document.pointerLockElement&&document.exitPointerLock(),Rt("cardsT").textContent=`Wave ${nt.wave} cleared!`,Rt("cardRow").innerHTML=Ao.map((i,t)=>{let e=Yn.picks[i.id]||0;return`<button class="ucard ${i.rarity}" data-i="${t}"><span class="rar">${Ah[i.rarity].name}</span><span class="ico">${i.icon}</span><b>${i.name}</b><span class="desc">${i.desc}</span><span class="lvl">${i.max<99?`${e} / ${i.max}`:""}</span><kbd>${t+1}</kbd></button>`}).join(""),Rt("cards").classList.remove("hidden"),Rt("banner").classList.remove("show"),Za=0,Ft.card(0)}function Xh(i){let t=Ao[i];if(we!=="cards"||!t)return;let e=0,n=!1;if(Nm(Yn,t,{heal:s=>{e+=s},healFull:()=>{e=1e9},doors:()=>{n=!0}}),rg(),Q.hp=Math.min(Q.maxHp,Q.hp+e),n)for(let s of me.list)s.broken=!1,s.hp=s.maxHp;Ft.card(["common","rare","epic"].indexOf(t.rarity)+1),xn(`${t.icon} ${t.name}`,1.6),Rt("cards").classList.add("hidden"),cg(),we="play",Ka=performance.now(),Zh(),lg()}function lg(){nt.phase="break",nt.breakT=6,$b();let i=yh(nt.rules,nt.wave+1),t=nt.W&&nt.W.night;i&&!t&&nt.rules.night!=="always"?(Oi.set(!0),Ft.night(),Ss("Night is falling","Zombies are faster in the dark, but pay 50% more. Find a safehouse?",3)):!i&&t&&nt.rules.night!=="always"&&(Oi.set(!1),Ft.dawn(),Ss("Dawn","You survived the night",2.2))}function cg(){Rt("picks").innerHTML=Object.entries(Yn.picks).map(([i,t])=>{let e=qb(i);return`<span title="${e.name}">${e.icon}${t>1?`<small>${t}</small>`:""}</span>`}).join("")}var qb=i=>nf.find(t=>t.id===i),Zm=new I,vf=new I,qa=new I;function Yb(){Q.muzzleWorld(Zm);let i=Fe.w,t=i.fire({cam:Ae,ground:Ye,zombies:Ge,muzzle:Zm,fx:sn,sfx:Ft,houses:me});if(!t)return;nt.shots++,Q.recoil=1,Q.pitch=Math.min(1.2,Q.pitch+i.G.kick),on=Math.max(on,i.G.pellets>1||i.id==="rifle"?.35:.15);let e=Mf()?1.35:1,n=new Map;for(let s of t){let r=n.get(s.z);r?(r.dmg+=s.dmg,r.head=r.head||s.head):n.set(s.z,{...s})}for(let s of n.values()){nt.hits++,s.dmg*=e;let r=s.z.damage(s.dmg,s.dir);sn.burst(s.point,s.head?12:7,4865328,{speed:3.5,life:.5,size:.1,dir:s.dir,jitter:.3}),iS(s.point,Math.round(s.dmg),s.head,r),r?(Yh(s.z,s.head,i.id),Ft.splat(),Jm("kill"),Yn.shock&&s.head&&jb(s.z)):(Ft.hit(s.head),Jm(s.head?"head":"body"))}}function Yh(i,t,e=""){nt.kills++;let n=Math.round(Wm(i.T,t)*Yn.coinMul*nt.rules.coinMul*(nt.W&&nt.W.night?1.5:1)*(i.T.boss&&nt.W?Math.max(1,nt.W.n/10):1));Ro(Cr(Dt,"kill",{type:i.type,head:t,cause:e})),i.T.boss&&Ro(Cr(Dt,"boss")),Dt.coins+=n,nt.coins+=n,Yn.lifesteal&&Q.hp>0&&(Q.hp=Math.min(Q.maxHp,Q.hp+Yn.lifesteal));let s=Math.random(),r=i.pos.x,o=i.pos.z,a=l=>$s.spawn(l,r+(Math.random()-.5)*2.5,o+(Math.random()-.5)*2.5,Ye);if(i.T.boss){for(let l of["med","med","ammo","ammo","grenade","grenade","grenade"])a(l);Ft.bossDown(),on=1.4,sn.burst(i.center(new I),50,14174975,{speed:8,life:.9,size:.25,up:2}),Ss(`${i.T.name} is down!`,`+${n} coins`,3.5)}else i.T.doorDmg||s<.06?a("med"):s<.14&&Fe.primary?a("ammo"):s<.18&&a("grenade")}function $b(){for(let i=0;i<40;i++){let t=Dt.camp.radio,e=Math.random()*Math.PI*2,n=t>1?8+Math.random()*6:t?12+Math.random()*10:20+Math.random()*18,s=Q.pos.x+Math.sin(e)*n,r=Q.pos.z+Math.cos(e)*n;if(!Ye.dry(s,r)||me.near(s,r,3))continue;let o=Bm.filter(a=>!Fe.primary||Fe.primary.id!==a);return $s.spawn("crate",s,r,Ye,{gun:o[Math.floor(Math.random()*o.length)],grenades:2+t}),Ft.flare(),xn("Supply drop incoming! Follow the beam",2.5),!0}return!1}function Zb(i){if(we!=="play")return!1;if(i.kind==="med")return Q.hp>=Q.maxHp?!1:(Q.hp=Math.min(Q.maxHp,Q.hp+35),Ft.heal(),xn("+35 health",1),!0);if(i.kind==="ammo"){let t=Fe.primary;return!t||!t.addAmmo(Math.ceil(t.G.reserve*.4))?!1:(Ft.pickup(),xn(`${t.G.name} ammo`,1),!0)}if(i.kind==="grenade")return nt.grenades>=Ym?!1:(nt.grenades++,Ft.pickup(),xn("+1 grenade (G to throw)",1.2),!0);if(i.kind==="crate"){let t=Fe.give(i.gun);return Q.setGun(Fe.w.id),nt.grenades=Math.min(Ym,nt.grenades+i.grenades),Ro(Cr(Dt,"crate")),Ft.buy(),sn.burst(new I(i.x,i.y+.6,i.z),16,16769898,{speed:4,life:.5,size:.1}),xn(t==="new"?`${Ga[i.gun].name}! (1/2 or Q to switch) +${i.grenades} grenades`:`${Ga[i.gun].name} ammo refilled +${i.grenades} grenades`,2.6),!0}return!1}function Jb(i){Math.hypot(i.x-Q.pos.x,i.z-Q.pos.z)<60&&Ft.crate(),sn.burst(new I(i.x,i.y+.2,i.z),14,12098154,{speed:3,life:.6,size:.18})}function Kb(){if(nt.grenades<=0){Ft.deny(),xn("No grenades",.9);return}nt.grenades--;let i=Ae.getWorldDirection(new I),t=new I(Q.pos.x+i.x*.6,Q.pos.y+1.6,Q.pos.z+i.z*.6);Qa.throw(t,i),Ft.pin()}function kh(i){(i==="swap"?Fe.swap():Fe.select(i))&&(Q.setGun(Fe.w.id),Ft.swap())}function jb(i){let t=i.center(new I);sn.burst(t,24,10148095,{speed:7,life:.4,size:.12,up:.4});for(let e of Ge){if(e===i||!e.alive||e.rise>0)continue;let n=e.pos.x-i.pos.x,s=e.pos.z-i.pos.z,r=Math.hypot(n,s);if(r<3.5&&r>.001){let o=new I(n/r,0,s/r);e.knock.addScaledVector(o,7*e.T.knock),e.damage(30,null)&&Yh(e,!1,"shock")}}}function Qb(i){hg(i.center(new I),i.T.explode,i)}var tS={radius:5,dmg:30,zdmg:260,door:120};function hg(i,t,e=null){let n={pos:new I(i.x,i.y,i.z)};sn.burst(i,40,16756800,{speed:9,life:.55,size:.24,up:2}),sn.burst(i,24,13164608,{speed:4,life:1,size:.35,grow:1.6,grav:-1}),sn.smoke(i,6974010);let s=Math.hypot(n.pos.x-Q.pos.x,n.pos.z-Q.pos.z);Ft.explode(Math.max(.15,1-s/60)),on=Math.max(on,1.2*Math.max(0,1-s/25)),we==="play"&&s<t.radius&&!me.segBlocked(n.pos,Q.pos)&&$h(e,t.dmg*(1-.6*s/t.radius));for(let r of Ge){if(r===e||!r.alive||r.rise>.5)continue;let o=r.pos.x-n.pos.x,a=r.pos.z-n.pos.z,l=Math.hypot(o,a);if(l>=t.radius||me.segBlocked(n.pos,r.pos))continue;let c=new I(o/(l||1),0,a/(l||1));r.knock.addScaledVector(c,6*(1-l/t.radius)*r.T.knock),r.damage(t.zdmg*(1-.5*l/t.radius),null)&&Yh(r,!1,e?"bloater":"grenade")}for(let r of me.list){let o=r.doorCenter();!r.open&&!r.broken&&Math.hypot(o.x-n.pos.x,o.z-n.pos.z)<t.radius&&ug(r,r.hitDoor(t.door),"hit")}}var eS={spit:(i,t,e)=>{Pr.launch(t,e,i.T.ranged.dmg);let n=i.pos.distanceTo(Q.pos);n<35&&Ft.spit(.3*(1-n/35))},explode:i=>Qb(i),roar:i=>{let t=i.pos.distanceTo(Q.pos);t<45&&(Ft.roar(.45*(1-t/45)),on=Math.max(on,.25*(1-t/45)))},phase:(i,t)=>{Ft.roar(.6),on=Math.max(on,.6),Ss(t===2?"It is throwing rocks!":"It is enraged!",t===2?"And it calls more dead out of the ground":"Faster, and it charges",2.4)},windup:i=>{let t=i.pos.distanceTo(Q.pos);Ft.windup(Math.max(.1,.5*(1-t/40)))},slam:i=>{let t=i.T.slam,e=Math.hypot(i.pos.x-Q.pos.x,i.pos.z-Q.pos.z);Ft.slam(Math.max(.2,1-e/60)),on=Math.max(on,1.4*Math.max(0,1-e/22));for(let n=0;n<24;n++){let s=n/24*Math.PI*2;sn.burst(new I(i.pos.x+Math.sin(s)*2.2,i.pos.y+.2,i.pos.z+Math.cos(s)*2.2),2,9075290,{speed:7,life:.5,size:.2,up:.5,dir:new I(Math.sin(s),.2,Math.cos(s))})}we==="play"&&e<t.radius&&Q.onGround&&$h(i,t.dmg*(1-.5*e/t.radius))},rock:(i,t,e)=>{Pr.launch(t,Q,e,"rock");let n=i.pos.distanceTo(Q.pos);Ft.rock(Math.max(.15,.5*(1-n/50)))},summon:(i,t)=>{for(let e=0;e<t;e++){let n=Math.random()*Math.PI*2,s=5+Math.random()*7,r=i.pos.x+Math.sin(n)*s,o=i.pos.z+Math.cos(n)*s;if(!Ye.dry(r,o)||me.near(r,o,2))continue;let a=new Ar(Math.random()<.25?"runner":"walker",Ue,{hpMul:nt.W?nt.W.hpMul:1});a.place(r,o,Ye),Ge.push(a)}Ft.roar(.5)}};function nS(i,t){we==="play"&&(t?(Q.damage(i),nt.burnT-=1/60,nt.burnT<=0&&(nt.burnT=.35,Ft.sizzle(),Rt("hurt").classList.remove("on"),Rt("hurt").offsetWidth,Rt("hurt").classList.add("on")),Q.hp<=0&&og()):(Ft.splash(.35),$h(null,i)))}function Jm(i){let t=Rt("hitmark");t.className=`show ${i}`,Gh=.15}function iS(i,t,e,n){if(qa.copy(i).project(Ae),qa.z>1)return;let s=document.createElement("div");s.className=`dmg${e?" head":""}${n?" kill":""}`,s.textContent=t,s.style.left=`${(qa.x*.5+.5)*100}%`,s.style.top=`${(-qa.y*.5+.5)*100}%`,Rt("dmgLayer").appendChild(s),setTimeout(()=>s.remove(),700)}function $h(i,t){we==="play"&&(Q.damage(t),Ft.hurt(),on=.5,Rt("hurt").classList.remove("on"),Rt("hurt").offsetWidth,Rt("hurt").classList.add("on"),Q.hp<=0&&og())}function ug(i,t,e){let n=i.doorCenter(),s=Math.hypot(n.x-Q.pos.x,n.z-Q.pos.z),r=s<30;e==="open"&&r&&(Ft.door(!0),me.houseOf(Q.pos.x,Q.pos.z)===i&&xn("They opened the door! Lock it with L")),e==="hit"&&r&&(Ft.thud(.6*(1-s/30)),t||(on=Math.max(on,.12))),t&&r&&(Ft.breakDoor(),xn("The door broke! Hold E at the door to repair it",2.6))}function dg(){let i=[Q.pos];for(let t of Ge)t.alive&&i.push(t.pos);return i}function sS(){let i=me.doorNear(Q.pos);if(!(!i||i.broken)){if(i.locked){Ft.deny(),xn("Locked. Press L to unlock");return}if(i.open&&!me.doorwayClear(i,dg())){Ft.deny(),xn("Something is in the doorway");return}i.open=!i.open,Ft.door(i.open)}}function rS(){let i=me.doorNear(Q.pos);if(i){if(i.broken){Ft.deny(),xn("The door is broken. Hold E to repair it");return}if(i.open){if(!me.doorwayClear(i,dg())){Ft.deny(),xn("Something is in the doorway");return}i.open=!1,Ft.door(!1)}i.locked=!i.locked,Ft.lock(i.locked),xn(i.locked?"Door locked":"Door unlocked",1.2)}}function oS(i){let t=me.doorNear(Q.pos),e=Rt("prompt");if(!t){e.classList.remove("show");return}let n;t.broken?(kn.KeyE?(Math.floor(t.repairT*6)!==Math.floor((t.repairT+i)*6)&&Ft.repair(),t.repairStep(i)&&(Ft.door(!1),xn("Door repaired"))):t.repairT=Math.max(0,t.repairT-i*2),n=`<b>Door broken</b> \xB7 hold <kbd>E</kbd> to repair <span class="bar"><i style="width:${t.repairT/2.5*100}%"></i></span>`):t.locked?n="<b>&#128274; Locked</b> \xB7 <kbd>L</kbd> unlock":n=`<kbd>E</kbd> ${t.open?"close":"open"} door \xB7 <kbd>L</kbd> lock`,!t.broken&&t.hp<t.maxHp&&(n+=` <span class="bar door"><i style="width:${t.hp/t.maxHp*100}%"></i></span>`),e.innerHTML=n,e.classList.add("show")}function aS(){bs(),nt.breakT=1e9,Q.maxHp=Q.hp=1e9;let i=+Ee.get("lineup")>1?+Ee.get("lineup"):8,t=Math.sin(Q.yaw),e=Math.cos(Q.yaw),n=-e,s=t;for(let l=0;l<i;l++){let c=(l-(i-1)/2)*1.25,h=6+Math.abs(c)*.15,u=Ee.get("kind")==="all"?mh[l%mh.length]:Ee.get("kind")||"walker",d=new Ar(u,Ue);Ue.remove(d.rig.root),d.rig=gh(l,Rr[u].scale,u),d.size=d.baseSize=Rr[u].scale,Ue.add(d.rig.root),d.place(Q.pos.x+t*h+n*c,Q.pos.z+e*h+s*c,Ye),d.rise=0,d.T={...d.T,speed:1e-4,reach:0,dmg:0,charge:null,ranged:null,explode:null},Ge.push(d)}let r=new I(Q.pos.x+t*6,0,Q.pos.z+e*6),o=+Ee.get("near")||3.2,a=+Ee.get("off")||0;Xs={pos:new I(r.x-t*o+n*a,0,r.z-e*o+s*a),at:new I(r.x+n*a,0,r.z+s*a)},Xs.pos.y=Ye.height(Xs.pos.x,Xs.pos.z)+1.5,Xs.at.y=Ye.height(r.x,r.z)+1.2,Q.rig.root.visible=!1,Rt("hud").style.display="none";for(let l=0;l<20;l++)qs(1/30)}function lS(){bs(),nt.breakT=1e9,Q.maxHp=Q.hp=1e9;let i=me.list[0];if(!i)return;let t=i.doorPoint("in",+Ee.get("inside")||2.2),e=i.doorCenter();Q.spawn(t.x,t.z,Math.atan2(e.x-t.x,e.z-t.z)),Ee.has("locked")&&(i.locked=!0),Ee.has("open")&&(i.open=!0);let n=+Ee.get("z")||0,s=i.doorPoint("out",4);for(let r=0;r<n;r++){let o=new Ar("walker",Ue);o.place(s.x+(r%3-1)*1.2,s.z+Math.floor(r/3)*1.2,Ye),o.rise=0,Ge.push(o)}if(Ee.has("outside")){let r=i.doorPoint("out",+Ee.get("outside")||6);Q.spawn(r.x,r.z,Math.atan2(e.x-r.x,e.z-r.z))}for(let r=0;r<(+Ee.get("t")||1)*30;r++)qs(1/30);console.log(`[inside] door open ${i.open} locked ${i.locked} broken ${i.broken} hp ${i.hp} zombies inside ${Ge.filter(r=>i.inside(r.pos.x,r.pos.z)).length}`)}var Xs=null;function cS(i){let t=null,e=1e9;for(let r of Ge){if(!r.alive||r.rise>.5)continue;let o=r.pos.distanceTo(Q.pos);o<e&&(e=o,t=r)}if(i.mx=0,i.mz=0,!t){Q.yaw+=.01;return}om(Q,Ae,t.center(vf)),Ae.updateMatrixWorld();let n=Ae.getWorldDirection(qa),s=t.hitTest(Ae.position,n,200);e<6&&(i.mz=-1),s&&Ye.ray(Ae.position,n,3.2,s.t)<0&&me.rayHit(Ae.position,n,3.2,s.t)<0&&e<60&&(Wh=!0)}function Ui(i){requestAnimationFrame(Ui);let t=Math.min(.05,(i-Ka)/1e3);if(Ka=i,Xa+=t,we==="play"||we==="dead"){let e=Zs?Math.max(1,+Ee.get("sim")||1):1;for(let n=0;n<e;n++)qs(t)}else we==="title"&&hS(t);Zs&&we==="cards"&&Xh(Math.floor(Math.random()*Ao.length)),Oi&&Oi.update(t),Ya&&(Ya.sky.position.set(Ae.position.x,0,Ae.position.z),Ya.clouds.position.x=Math.sin(Xa*.01)*40),yf&&yf.update(Xa,t,Ae.position),Va&&(Va.waves(Xa),Va.tex&&(Va.tex.offset.y-=t*1.4)),sn&&sn.update(t),uS(t,Ae.position),ei.render(Ue,Ae),Za>0&&(Za-=t,Za<=0&&Rt("banner").classList.remove("show")),Vh>0&&(Vh-=t,Vh<=0&&Rt("toast").classList.remove("show")),ti&&(Ui.n=(Ui.n||0)+1,Ui.t=(Ui.t||0)+t,Ui.t>1&&(Rt("fps").textContent=`${Math.round(Ui.n/Ui.t)} fps \xB7 ${Ge.length} z \xB7 ${ei.info.render.calls} calls`,Ui.n=0,Ui.t=0))}function hS(i){Q.idle(i),me.update(i,null),Ue.fog.near=40,Ue.fog.far=320;let t=Ja==="avatar",e=Ae.aspect>1.15;!Fi.drag&&!(ti&&Ee.has("spin"))&&(Fi.spin*=Math.max(0,1-i*.6));let n=t?2.7:3.9,s=Q.yaw+Math.sin(Xa*.18)*.3+Fi.spin,r=Q.pos,o=r.x+Math.sin(s)*n,a=r.z+Math.cos(s)*n;Ae.position.set(o,Math.max(r.y+(t?1.35:1.55),Ye.height(o,a)+.5),a);let l=(r.x-o)/n,c=(r.z-a)/n,h=-c,u=l,d=e?n*(t?.42:.36):0;Ae.lookAt(r.x-h*d,r.y+(t?1.15:1.05),r.z-u*d)}function qs(i){[Ue.fog.near,Ue.fog.far]=Oi.fog();let t={mx:(kn.KeyD||kn.ArrowRight?1:0)-(kn.KeyA||kn.ArrowLeft?1:0),mz:(kn.KeyW||kn.ArrowUp?1:0)-(kn.KeyS||kn.ArrowDown?1:0),sprint:!!(kn.ShiftLeft||kn.ShiftRight),jump:!!kn.Space};we==="play"?(Zs&&cS(t),Q.speedMul=nt.speedBase*(Mf()?1.35:1),Yn.regen&&Q.hp>0&&(Q.hp=Math.min(Q.maxHp,Q.hp+Yn.regen*i)),Q.update(i,t),Fe.w.update(i),(Wh||Ir&&Fe.w.G.auto)&&!Fe.w.reloading&&Yb(),Wh=!1,Xb(i),oS(i)):(Q.update(i,{mx:0,mz:0}),Rt("prompt").classList.remove("show"));for(let h of Ge){if(h.update(i,Q,Ge,Ye,$h,me,ug,eS),h.alive&&h.rise===0){if(h.groanT-=i,h.groanT<=0){h.groanT=4+Math.random()*6;let u=h.pos.distanceTo(Q.pos);u<28&&pf<=0&&(h.T.gait==="run"?Ft.scream(.12*(1-u/28)):Ft.groan(.14*(1-u/28)),pf=.7)}h.fuse>=0&&(h.beepT=(h.beepT||0)-i,h.beepT<=0&&(h.beepT=.16,Ft.fuse()))}h.rise>.9&&Math.random()<.3&&sn.burst(vf.set(h.pos.x,h.pos.y+.1,h.pos.z),1,7035454,{speed:2,life:.5,size:.14})}pf-=i,Pr.update(i,Q,Ye,me,sn,nS),$s.update(i,Q,Ye,Zb,Jb),Hh.update(i,Ge,me,sn,Ft,(h,u,d)=>{h.damage(u,d)&&Yh(h,!1,"turret")},we==="play"),we==="play"&&Dt.camp.med&&Q.hp>0&&Q.hp<Q.maxHp&&me.houseOf(Q.pos.x,Q.pos.z)===me.list[0]&&(Q.hp=Math.min(Q.maxHp,Q.hp+Rm[Dt.camp.med]*i)),Qa.update(i,Ye,me,h=>Ft.bounce(h),h=>hg(h,tS));for(let h=Ge.length-1;h>=0;h--){let u=Ge[h];u.dead&&(sn.smoke(u.center(vf),6182988),u.dispose(),Ge.splice(h,1))}me.update(i,Q.pos);let e=To?Fe.w.G.zoom:qh;Math.abs(Ae.fov-e)>.1&&(Ae.fov+=(e-Ae.fov)*Math.min(1,i*14),Ae.updateProjectionMatrix()),Q.placeCamera(Ae),Xs&&(Ae.position.copy(Xs.pos),Ae.lookAt(Xs.at)),on>0&&(Ae.position.x+=(Math.random()-.5)*on*.25,Ae.position.y+=(Math.random()-.5)*on*.25,on=Math.max(0,on-i*2.5)),Bn.shadows&&(vi.target.position.copy(Q.pos),vi.position.set(Q.pos.x+55,Q.pos.y+100,Q.pos.z+35));let n=Ge.filter(h=>h.alive).length;Rt("hpFill").style.width=`${Q.hp/Q.maxHp*100}%`,Rt("hpText").textContent=Math.ceil(Q.hp),Rt("ammo").innerHTML=Fe.w.reloading?"<small>Reloading...</small>":`${Fe.w.ammo}<small> / ${Fe.w.reserve===1/0?"\u221E":Fe.w.reserve}</small>`,Rt("reload").style.width=Fe.w.reloading?`${(1-Fe.w.reloadT/Fe.w.G.reload)*100}%`:"0";let s=nt.W?nt.W.night&&nt.phase==="fight":!1;Rt("waveT").textContent=nt.phase==="fight"?`Wave ${nt.wave}${s?" \u263E":""}`:nt.wave?`Wave ${nt.wave+(nt.phase==="break"?1:0)}`:"Get ready",Rt("leftT").textContent=nt.phase==="fight"?`${n+nt.toSpawn} zombies left`:nt.phase==="break"?`starts in ${Math.ceil(nt.breakT)}${yh(nt.rules,nt.wave+1)?" \xB7 night \u263E":""}`:"",Rt("hpFill").classList.toggle("adr",Mf()),Rt("gunName").textContent=Fe.w.G.name,Rt("slots").innerHTML=Fe.slots.map((h,u)=>h?`<span class="${u===Fe.cur?"on":""}">${u+1} ${h.G.name}</span>`:"").join(""),Rt("nades").textContent=`\u25CF ${nt.grenades} grenade${nt.grenades===1?"":"s"} (G)`;let r=null,o=1e9;for(let h of $s.crates){let u=Math.hypot(h.x-Q.pos.x,h.z-Q.pos.z);u<o&&(o=u,r=h)}if(Rt("dropT").classList.toggle("hidden",!r),r){let h=Math.atan2(r.x-Q.pos.x,r.z-Q.pos.z)-Q.yaw;Rt("dropArrow").style.transform=`rotate(${-h}rad)`,Rt("dropD").textContent=`Supply drop ${Math.round(o)} m`}let a=Ge.find(h=>h.T.boss&&h.alive);Rt("bossBar").classList.toggle("hidden",!a),a&&(Rt("bossFill").style.width=`${100*a.hp/a.maxHp}%`,Rt("bossName").textContent=`${a.T.name} \xB7 phase ${a.phase}`),Rt("killsT").textContent=`${nt.kills}`,Rt("runCoins").textContent=Dt.coins;let l=me.houseOf(Q.pos.x,Q.pos.z);Rt("safeT").textContent=l?l.broken?"Safehouse: door broken!":l.locked?"Safehouse: locked \u2714":"Safehouse: door unlocked":"",Gh>0&&(Gh-=i,Gh<=0&&(Rt("hitmark").className=""));let c=$s.crates.map(h=>({x:h.x,z:h.z,color:"#ffe36a",label:"Supply drop"}));Ys.drawMini(Q,Ge,Oi.night?Cm[Dt.camp.tower]:0,c),sn.setLight(1-.6*Oi.k),Ys.open&&Ys.drawFull(Q,Ge,c),Zs&&(qs.logT=(qs.logT||0)+i,qs.logT>3&&(qs.logT=0,console.log(`[demo] wave ${nt.wave} kills ${nt.kills} alive ${n} hp ${Math.ceil(Q.hp)} shots ${nt.shots} hits ${nt.hits}`)))}function uS(i,t){if(ff-=i,ff>0)return;ff=.3;let e=Math.min(Bn.far,300);for(let s of jm){let r=s.boundingSphere;if(!r)continue;let o=r.center.distanceTo(t)-r.radius;s.userData.lod==="hi"?s.visible=o<60:s.userData.lod==="lo"?s.visible=o>=60&&o<e:s.userData.lod==="cover"?s.visible=o<120:s.visible=o<Math.min(260,e)}let n=Ue.fog.far+20;for(let s of Qm){let r=s.geometry.boundingSphere;s.visible=r.center.distanceTo(t)-r.radius<n}}function Zh(){if(Zs||dn.device!=="desktop")return;let i=ei.domElement;try{let t=i.requestPointerLock();t&&t.catch&&t.catch(()=>{})}catch{}}function dS(){Ys.open=!0,Rt("mapWrap").classList.remove("hidden")}function ja(){Ys&&(Ys.open=!1,Rt("mapWrap").classList.add("hidden"))}function fS(){let i=ei.domElement;window.addEventListener("keydown",e=>{kn[e.code]=!0,we==="play"?(e.code==="KeyR"&&Fe.w.startReload(Ft),e.code==="KeyM"&&(Ys.open?ja():dS()),e.code==="KeyP"&&mf(),e.code==="KeyE"&&!e.repeat&&sS(),e.code==="KeyL"&&!e.repeat&&rS(),e.code==="KeyG"&&!e.repeat&&Kb(),e.code==="KeyQ"&&!e.repeat&&kh("swap"),e.code==="Digit1"&&kh(0),e.code==="Digit2"&&kh(1),(e.code==="Space"||e.code.startsWith("Arrow"))&&e.preventDefault()):we==="pause"&&(e.code==="KeyP"||e.code==="Enter")?$m():we==="cards"&&/^Digit[1-3]$/.test(e.code)?Xh(+e.code.slice(5)-1):we==="title"&&(e.code==="Enter"&&Ja==="home"&&bs("classic"),e.code==="Escape"&&Ja!=="home"&&bi("home"))}),window.addEventListener("keyup",e=>{kn[e.code]=!1}),window.addEventListener("blur",()=>{for(let e in kn)kn[e]=!1;Ir=!1,To=!1,we==="play"&&!Zs&&mf()}),document.addEventListener("pointerlockchange",()=>{!document.pointerLockElement&&we==="play"&&!Zs&&mf()}),document.addEventListener("mousemove",e=>{if(we!=="play"||document.pointerLockElement!==i)return;let n=(To?.0022*(Fe.w.G.zoom/qh):.0022)*(Dt.sens||1);Q.yaw-=e.movementX*n,Q.pitch=Math.max(-1.1,Math.min(1.2,Q.pitch-e.movementY*n))}),i.addEventListener("mousedown",e=>{if(we==="play"){if(document.pointerLockElement!==i){Zh();return}e.button===0&&(Ir=!0,Wh=!0),e.button===2&&(To=!0)}}),window.addEventListener("mouseup",e=>{e.button===0&&(Ir=!1),e.button===2&&(To=!1)}),i.addEventListener("contextmenu",e=>e.preventDefault()),i.addEventListener("wheel",e=>{we==="play"&&kh("swap")},{passive:!0}),i.addEventListener("pointerdown",e=>{we==="title"&&(Fi.drag={x:e.clientX,s:Fi.spin})}),window.addEventListener("pointermove",e=>{Fi.drag&&(Fi.spin=Fi.drag.s+(e.clientX-Fi.drag.x)*.008)}),window.addEventListener("pointerup",()=>{Fi.drag=null});let t=(e,n)=>Rt(e).addEventListener("click",s=>{s.preventDefault(),Ft.init(),n()});t("btnPlay",()=>bs("classic")),t("btnNights",()=>bs("nights")),t("btnDaily",()=>bs("daily")),t("btnCamp",()=>bi("camp")),t("btnAvatar",()=>bi("avatar")),t("btnShop",()=>bi("shop")),t("btnHow",()=>bi("how")),t("howBack",()=>bi("home")),t("btnResume",$m),t("btnQuit",gf),t("btnRetry",()=>bs(nt.rules.mode)),t("btnHome",gf),t("btnDeadShop",()=>{gf(),bi("shop")}),t("btnMute",()=>{Ft.setMuted(!Ft.muted),Rt("btnMute").classList.toggle("off",Ft.muted)}),Rt("mapWrap").addEventListener("click",ja),Rt("cardRow").addEventListener("click",e=>{let n=e.target.closest(".ucard");n&&Xh(+n.dataset.i)})}function Km(){Ae.aspect=window.innerWidth/window.innerHeight,Ae.updateProjectionMatrix(),ei.setSize(window.innerWidth,window.innerHeight)}Gb();})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
