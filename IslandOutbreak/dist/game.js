(()=>{var Vf=0,Mu=1,Wf=2;var rr=1,Xf=2,so=3,Ns=0,En=1,hn=2,or=0,ro=1,vu=2,bu=3,Su=4,qf=5;var ar=100,Yf=101,$f=102,Zf=103,Jf=104,Kf=200,jf=201,Qf=202,tp=203,Eu=204,wu=205,ep=206,np=207,ip=208,sp=209,rp=210,op=211,ap=212,lp=213,cp=214,vl=0,bl=1,Sl=2,Wr=3,El=4,wl=5,Tl=6,Al=7,fa=0,hp=1,up=2,ki=0,Tu=1,Au=2,Ru=3,pa=4,Cu=5,Iu=6,Pu=7;var Lu=300,lr=301,oo=302,tc=303,ec=304,tr=1e3,Ui=1001,Rl=1002,_n=1003,dp=1004;var ma=1005;var kn=1006,nc=1007;var as=1008;var Zn=1009,Du=1010,Nu=1011,ao=1012,ic=1013,wi=1014,hi=1015,Ti=1016,sc=1017,rc=1018,cr=1020,Uu=35902,Fu=35899,Bu=1021,Ou=1022,Ai=1023,is=1026,ls=1027,oc=1028,ac=1029,Us=1030,lc=1031;var cc=1033,ga=33776,xa=33777,_a=33778,ya=33779,hc=35840,uc=35841,dc=35842,fc=35843,pc=36196,mc=37492,gc=37496,xc=37488,_c=37489,Ma=37490,yc=37491,Mc=37808,vc=37809,bc=37810,Sc=37811,Ec=37812,wc=37813,Tc=37814,Ac=37815,Rc=37816,Cc=37817,Ic=37818,Pc=37819,Lc=37820,Dc=37821,Nc=36492,Uc=36494,Fc=36495,Bc=36283,Oc=36284,va=36285,zc=36286;var No=2300,Cl=2301,yl=2302,ou=2303,au=2400,lu=2401,cu=2402;var fp=3200;var ba=0,pp=1,cs="",ni="srgb",Uo="srgb-linear",Fo="linear",Ne="srgb";var Ml=7680;var mp=519,gp=512,xp=513,_p=514,zu=515,yp=516,Mp=517,Hu=518,ku=519,vp=35044,Gu=35048;var Vu="300 es",ci=2e3,Xr=2001;function Fm(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Bm(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Bo(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function bp(){let i=Bo("canvas");return i.style.display="block",i}var hf={},qr=null;function Wu(...i){let t="THREE."+i.shift();qr?qr("log",t,...i):console.log(t,...i)}function Sp(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function $t(...i){i=Sp(i);let t="THREE."+i.shift();if(qr)qr("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Jt(...i){i=Sp(i);let t="THREE."+i.shift();if(qr)qr("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Po(...i){let t=i.join(" ");t in hf||(hf[t]=!0,$t(...i))}function Ep(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var wp={[vl]:vl,[Sl]:Tl,[El]:El,[Wr]:wl,[bl]:bl,[Tl]:Sl,[Al]:Al,[wl]:Wr},Fi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},Cn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Uh=Math.PI/180,Oo=180/Math.PI;function lo(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Cn[i&255]+Cn[i>>8&255]+Cn[i>>16&255]+Cn[i>>24&255]+"-"+Cn[t&255]+Cn[t>>8&255]+"-"+Cn[t>>16&15|64]+Cn[t>>24&255]+"-"+Cn[e&63|128]+Cn[e>>8&255]+"-"+Cn[e>>16&255]+Cn[e>>24&255]+Cn[n&255]+Cn[n>>8&255]+Cn[n>>16&255]+Cn[n>>24&255]).toLowerCase()}function ge(i,t,e){return Math.max(t,Math.min(e,i))}function Om(i,t){return(i%t+t)%t}function Fh(i,t,e){return(1-e)*i+e*t}function Tp(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Xu(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function zm(i,t){if(t.constructor===Float32Array)return i;let e=Xu(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function Hm(i,t){if(t.constructor===Float32Array)return i;let e=Xu(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var Ku=class Ku{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ge(this.x,t.x,e.x),this.y=ge(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ge(this.x,t,e),this.y=ge(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ge(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ge(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Ku.prototype.isVector2=!0;var yt=Ku,bn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],d=n[s+3],u=r[o+0],m=r[o+1],p=r[o+2],x=r[o+3];if(d!==x||l!==u||c!==m||h!==p){let f=l*u+c*m+h*p+d*x;f<0&&(u=-u,m=-m,p=-p,x=-x,f=-f);let g=1-a;if(f<.9995){let y=Math.acos(f),v=Math.sin(y);g=Math.sin(g*y)/v,a=Math.sin(a*y)/v,l=l*g+u*a,c=c*g+m*a,h=h*g+p*a,d=d*g+x*a}else{l=l*g+u*a,c=c*g+m*a,h=h*g+p*a,d=d*g+x*a;let y=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=y,c*=y,h*=y,d*=y}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],d=r[o],u=r[o+1],m=r[o+2],p=r[o+3];return t[e]=a*p+h*d+l*m-c*u,t[e+1]=l*p+h*u+c*d-a*m,t[e+2]=c*p+h*m+a*u-l*d,t[e+3]=h*p-a*d-l*u-c*m,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),d=a(r/2),u=l(n/2),m=l(s/2),p=l(r/2);switch(o){case"XYZ":this._x=u*h*d+c*m*p,this._y=c*m*d-u*h*p,this._z=c*h*p+u*m*d,this._w=c*h*d-u*m*p;break;case"YXZ":this._x=u*h*d+c*m*p,this._y=c*m*d-u*h*p,this._z=c*h*p-u*m*d,this._w=c*h*d+u*m*p;break;case"ZXY":this._x=u*h*d-c*m*p,this._y=c*m*d+u*h*p,this._z=c*h*p+u*m*d,this._w=c*h*d-u*m*p;break;case"ZYX":this._x=u*h*d-c*m*p,this._y=c*m*d+u*h*p,this._z=c*h*p-u*m*d,this._w=c*h*d+u*m*p;break;case"YZX":this._x=u*h*d+c*m*p,this._y=c*m*d+u*h*p,this._z=c*h*p-u*m*d,this._w=c*h*d-u*m*p;break;case"XZY":this._x=u*h*d-c*m*p,this._y=c*m*d-u*h*p,this._z=c*h*p+u*m*d,this._w=c*h*d+u*m*p;break;default:$t("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],d=e[10],u=n+a+d;if(u>0){let m=.5/Math.sqrt(u+1);this._w=.25/m,this._x=(h-l)*m,this._y=(r-c)*m,this._z=(o-s)*m}else if(n>a&&n>d){let m=2*Math.sqrt(1+n-a-d);this._w=(h-l)/m,this._x=.25*m,this._y=(s+o)/m,this._z=(r+c)/m}else if(a>d){let m=2*Math.sqrt(1+a-n-d);this._w=(r-c)/m,this._x=(s+o)/m,this._y=.25*m,this._z=(l+h)/m}else{let m=2*Math.sqrt(1+d-n-a);this._w=(o-s)/m,this._x=(r+c)/m,this._y=(l+h)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ge(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l=1-e;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},ju=class ju{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(uf.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(uf.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),h=2*(a*e-r*s),d=2*(r*n-o*e);return this.x=e+l*c+o*d-a*h,this.y=n+l*h+a*c-r*d,this.z=s+l*d+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ge(this.x,t.x,e.x),this.y=ge(this.y,t.y,e.y),this.z=ge(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ge(this.x,t,e),this.y=ge(this.y,t,e),this.z=ge(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ge(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Bh.copy(this).projectOnVector(t),this.sub(Bh)}reflect(t){return this.sub(Bh.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ge(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};ju.prototype.isVector3=!0;var P=ju,Bh=new P,uf=new bn,Qu=class Qu{constructor(t,e,n,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],d=n[7],u=n[2],m=n[5],p=n[8],x=s[0],f=s[3],g=s[6],y=s[1],v=s[4],M=s[7],S=s[2],T=s[5],_=s[8];return r[0]=o*x+a*y+l*S,r[3]=o*f+a*v+l*T,r[6]=o*g+a*M+l*_,r[1]=c*x+h*y+d*S,r[4]=c*f+h*v+d*T,r[7]=c*g+h*M+d*_,r[2]=u*x+m*y+p*S,r[5]=u*f+m*v+p*T,r[8]=u*g+m*M+p*_,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],d=h*o-a*c,u=a*l-h*r,m=c*r-o*l,p=e*d+n*u+s*m;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/p;return t[0]=d*x,t[1]=(s*c-h*n)*x,t[2]=(a*n-s*o)*x,t[3]=u*x,t[4]=(h*e-s*l)*x,t[5]=(s*r-a*e)*x,t[6]=m*x,t[7]=(n*l-c*e)*x,t[8]=(o*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return Po("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Oh.makeScale(t,e)),this}rotate(t){return Po("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Oh.makeRotation(-t)),this}translate(t,e){return Po("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Oh.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Qu.prototype.isMatrix3=!0;var jt=Qu,Oh=new jt,df=new jt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ff=new jt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function km(){let i={enabled:!0,workingColorSpace:Uo,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Ne&&(s.r=ns(s.r),s.g=ns(s.g),s.b=ns(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Ne&&(s.r=Vr(s.r),s.g=Vr(s.g),s.b=Vr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===cs?Fo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Uo]:{primaries:t,whitePoint:n,transfer:Fo,toXYZ:df,fromXYZ:ff,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:ni},outputColorSpaceConfig:{drawingBufferColorSpace:ni}},[ni]:{primaries:t,whitePoint:n,transfer:Ne,toXYZ:df,fromXYZ:ff,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:ni}}}),i}var be=km();function ns(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Vr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Cr,Il=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement=="undefined")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Cr===void 0&&(Cr=Bo("canvas")),Cr.width=t.width,Cr.height=t.height;let s=Cr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Cr}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement!="undefined"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&t instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&t instanceof ImageBitmap){let e=Bo("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=ns(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(ns(e[n]/255)*255):e[n]=ns(e[n]);return{data:e,width:t.width,height:t.height}}else return $t("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Gm=0,Yr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Gm++}),this.uuid=lo(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement!="undefined"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame!="undefined"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(zh(s[o].image)):r.push(zh(s[o]))}else r=zh(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function zh(i){return typeof HTMLImageElement!="undefined"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&i instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&i instanceof ImageBitmap?Il.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:($t("Texture: Unable to serialize Texture."),{})}var Vm=0,Hh=new P,Gn=class i extends Fi{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Ui,s=Ui,r=kn,o=as,a=Ai,l=Zn,c=i.DEFAULT_ANISOTROPY,h=cs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Vm++}),this.uuid=lo(),this.name="",this.source=new Yr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new yt(0,0),this.repeat=new yt(1,1),this.center=new yt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new jt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Hh).x}get height(){return this.source.getSize(Hh).y}get depth(){return this.source.getSize(Hh).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){$t(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){$t(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Lu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case tr:t.x=t.x-Math.floor(t.x);break;case Ui:t.x=t.x<0?0:1;break;case Rl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case tr:t.y=t.y-Math.floor(t.y);break;case Ui:t.y=t.y<0?0:1;break;case Rl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Gn.DEFAULT_IMAGE=null;Gn.DEFAULT_MAPPING=Lu;Gn.DEFAULT_ANISOTROPY=1;var td=class td{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],d=l[8],u=l[1],m=l[5],p=l[9],x=l[2],f=l[6],g=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-x)<.01&&Math.abs(p-f)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+x)<.1&&Math.abs(p+f)<.1&&Math.abs(c+m+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let v=(c+1)/2,M=(m+1)/2,S=(g+1)/2,T=(h+u)/4,_=(d+x)/4,b=(p+f)/4;return v>M&&v>S?v<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(v),s=T/n,r=_/n):M>S?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=T/s,r=b/s):S<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(S),n=_/r,s=b/r),this.set(n,s,r,e),this}let y=Math.sqrt((f-p)*(f-p)+(d-x)*(d-x)+(u-h)*(u-h));return Math.abs(y)<.001&&(y=1),this.x=(f-p)/y,this.y=(d-x)/y,this.z=(u-h)/y,this.w=Math.acos((c+m+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ge(this.x,t.x,e.x),this.y=ge(this.y,t.y,e.y),this.z=ge(this.z,t.z,e.z),this.w=ge(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ge(this.x,t,e),this.y=ge(this.y,t,e),this.z=ge(this.z,t,e),this.w=ge(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ge(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};td.prototype.isVector4=!0;var Je=td,Pl=class extends Fi{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:kn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Je(0,0,t,e),this.scissorTest=!1,this.viewport=new Je(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Gn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:kn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Yr(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},ii=class extends Pl{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},zo=class extends Gn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=_n,this.minFilter=_n,this.wrapR=Ui,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ll=class extends Gn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=_n,this.minFilter=_n,this.wrapR=Ui,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Ql=class Ql{constructor(t,e,n,s,r,o,a,l,c,h,d,u,m,p,x,f){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,h,d,u,m,p,x,f)}set(t,e,n,s,r,o,a,l,c,h,d,u,m,p,x,f){let g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=s,g[1]=r,g[5]=o,g[9]=a,g[13]=l,g[2]=c,g[6]=h,g[10]=d,g[14]=u,g[3]=m,g[7]=p,g[11]=x,g[15]=f,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ql().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/Ir.setFromMatrixColumn(t,0).length(),r=1/Ir.setFromMatrixColumn(t,1).length(),o=1/Ir.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let u=o*h,m=o*d,p=a*h,x=a*d;e[0]=l*h,e[4]=-l*d,e[8]=c,e[1]=m+p*c,e[5]=u-x*c,e[9]=-a*l,e[2]=x-u*c,e[6]=p+m*c,e[10]=o*l}else if(t.order==="YXZ"){let u=l*h,m=l*d,p=c*h,x=c*d;e[0]=u+x*a,e[4]=p*a-m,e[8]=o*c,e[1]=o*d,e[5]=o*h,e[9]=-a,e[2]=m*a-p,e[6]=x+u*a,e[10]=o*l}else if(t.order==="ZXY"){let u=l*h,m=l*d,p=c*h,x=c*d;e[0]=u-x*a,e[4]=-o*d,e[8]=p+m*a,e[1]=m+p*a,e[5]=o*h,e[9]=x-u*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let u=o*h,m=o*d,p=a*h,x=a*d;e[0]=l*h,e[4]=p*c-m,e[8]=u*c+x,e[1]=l*d,e[5]=x*c+u,e[9]=m*c-p,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let u=o*l,m=o*c,p=a*l,x=a*c;e[0]=l*h,e[4]=x-u*d,e[8]=p*d+m,e[1]=d,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=m*d+p,e[10]=u-x*d}else if(t.order==="XZY"){let u=o*l,m=o*c,p=a*l,x=a*c;e[0]=l*h,e[4]=-d,e[8]=c*h,e[1]=u*d+x,e[5]=o*h,e[9]=m*d-p,e[2]=p*d-m,e[6]=a*h,e[10]=x*d+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Wm,t,Xm)}lookAt(t,e,n){let s=this.elements;return ti.subVectors(t,e),ti.lengthSq()===0&&(ti.z=1),ti.normalize(),vs.crossVectors(n,ti),vs.lengthSq()===0&&(Math.abs(n.z)===1?ti.x+=1e-4:ti.z+=1e-4,ti.normalize(),vs.crossVectors(n,ti)),vs.normalize(),$a.crossVectors(ti,vs),s[0]=vs.x,s[4]=$a.x,s[8]=ti.x,s[1]=vs.y,s[5]=$a.y,s[9]=ti.y,s[2]=vs.z,s[6]=$a.z,s[10]=ti.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],d=n[5],u=n[9],m=n[13],p=n[2],x=n[6],f=n[10],g=n[14],y=n[3],v=n[7],M=n[11],S=n[15],T=s[0],_=s[4],b=s[8],R=s[12],I=s[1],A=s[5],N=s[9],G=s[13],D=s[2],L=s[6],k=s[10],U=s[14],W=s[3],F=s[7],V=s[11],X=s[15];return r[0]=o*T+a*I+l*D+c*W,r[4]=o*_+a*A+l*L+c*F,r[8]=o*b+a*N+l*k+c*V,r[12]=o*R+a*G+l*U+c*X,r[1]=h*T+d*I+u*D+m*W,r[5]=h*_+d*A+u*L+m*F,r[9]=h*b+d*N+u*k+m*V,r[13]=h*R+d*G+u*U+m*X,r[2]=p*T+x*I+f*D+g*W,r[6]=p*_+x*A+f*L+g*F,r[10]=p*b+x*N+f*k+g*V,r[14]=p*R+x*G+f*U+g*X,r[3]=y*T+v*I+M*D+S*W,r[7]=y*_+v*A+M*L+S*F,r[11]=y*b+v*N+M*k+S*V,r[15]=y*R+v*G+M*U+S*X,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],d=t[6],u=t[10],m=t[14],p=t[3],x=t[7],f=t[11],g=t[15],y=l*m-c*u,v=a*m-c*d,M=a*u-l*d,S=o*m-c*h,T=o*u-l*h,_=o*d-a*h;return e*(x*y-f*v+g*M)-n*(p*y-f*S+g*T)+s*(p*v-x*S+g*_)-r*(p*M-x*T+f*_)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],o=t[5],a=t[9],l=t[2],c=t[6],h=t[10];return e*(o*h-a*c)-n*(r*h-a*l)+s*(r*c-o*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],d=t[9],u=t[10],m=t[11],p=t[12],x=t[13],f=t[14],g=t[15],y=e*a-n*o,v=e*l-s*o,M=e*c-r*o,S=n*l-s*a,T=n*c-r*a,_=s*c-r*l,b=h*x-d*p,R=h*f-u*p,I=h*g-m*p,A=d*f-u*x,N=d*g-m*x,G=u*g-m*f,D=y*G-v*N+M*A+S*I-T*R+_*b;if(D===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let L=1/D;return t[0]=(a*G-l*N+c*A)*L,t[1]=(s*N-n*G-r*A)*L,t[2]=(x*_-f*T+g*S)*L,t[3]=(u*T-d*_-m*S)*L,t[4]=(l*I-o*G-c*R)*L,t[5]=(e*G-s*I+r*R)*L,t[6]=(f*M-p*_-g*v)*L,t[7]=(h*_-u*M+m*v)*L,t[8]=(o*N-a*I+c*b)*L,t[9]=(n*I-e*N-r*b)*L,t[10]=(p*T-x*M+g*y)*L,t[11]=(d*M-h*T-m*y)*L,t[12]=(a*R-o*A-l*b)*L,t[13]=(e*A-n*R+s*b)*L,t[14]=(x*v-p*S-f*y)*L,t[15]=(h*S-d*v+u*y)*L,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,d=a+a,u=r*c,m=r*h,p=r*d,x=o*h,f=o*d,g=a*d,y=l*c,v=l*h,M=l*d,S=n.x,T=n.y,_=n.z;return s[0]=(1-(x+g))*S,s[1]=(m+M)*S,s[2]=(p-v)*S,s[3]=0,s[4]=(m-M)*T,s[5]=(1-(u+g))*T,s[6]=(f+y)*T,s[7]=0,s[8]=(p+v)*_,s[9]=(f-y)*_,s[10]=(1-(u+x))*_,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let o=Ir.set(s[0],s[1],s[2]).length(),a=Ir.set(s[4],s[5],s[6]).length(),l=Ir.set(s[8],s[9],s[10]).length();r<0&&(o=-o),Mi.copy(this);let c=1/o,h=1/a,d=1/l;return Mi.elements[0]*=c,Mi.elements[1]*=c,Mi.elements[2]*=c,Mi.elements[4]*=h,Mi.elements[5]*=h,Mi.elements[6]*=h,Mi.elements[8]*=d,Mi.elements[9]*=d,Mi.elements[10]*=d,e.setFromRotationMatrix(Mi),n.x=o,n.y=a,n.z=l,this}makePerspective(t,e,n,s,r,o,a=ci,l=!1){let c=this.elements,h=2*r/(e-t),d=2*r/(n-s),u=(e+t)/(e-t),m=(n+s)/(n-s),p,x;if(l)p=r/(o-r),x=o*r/(o-r);else if(a===ci)p=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===Xr)p=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=d,c[9]=m,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=ci,l=!1){let c=this.elements,h=2/(e-t),d=2/(n-s),u=-(e+t)/(e-t),m=-(n+s)/(n-s),p,x;if(l)p=1/(o-r),x=o/(o-r);else if(a===ci)p=-2/(o-r),x=-(o+r)/(o-r);else if(a===Xr)p=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=d,c[9]=0,c[13]=m,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};Ql.prototype.isMatrix4=!0;var Qt=Ql,Ir=new P,Mi=new Qt,Wm=new P(0,0,0),Xm=new P(1,1,1),vs=new P,$a=new P,ti=new P,pf=new Qt,mf=new bn,Yn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],d=s[2],u=s[6],m=s[10];switch(e){case"XYZ":this._y=Math.asin(ge(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,m),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ge(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,m),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(ge(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,m),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ge(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,m),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(ge(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(a,m));break;case"XZY":this._z=Math.asin(-ge(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,m),this._y=0);break;default:$t("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return pf.makeRotationFromQuaternion(t),this.setFromRotationMatrix(pf,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return mf.setFromEuler(this),this.setFromQuaternion(mf,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Yn.DEFAULT_ORDER="XYZ";var Ho=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},qm=0,gf=new P,Pr=new bn,Ki=new Qt,Za=new P,Eo=new P,Ym=new P,$m=new bn,xf=new P(1,0,0),_f=new P(0,1,0),yf=new P(0,0,1),Mf={type:"added"},Zm={type:"removed"},Lr={type:"childadded",child:null},kh={type:"childremoved",child:null},en=class i extends Fi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:qm++}),this.uuid=lo(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new P,e=new Yn,n=new bn,s=new P(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Qt},normalMatrix:{value:new jt}}),this.matrix=new Qt,this.matrixWorld=new Qt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ho,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Pr.setFromAxisAngle(t,e),this.quaternion.multiply(Pr),this}rotateOnWorldAxis(t,e){return Pr.setFromAxisAngle(t,e),this.quaternion.premultiply(Pr),this}rotateX(t){return this.rotateOnAxis(xf,t)}rotateY(t){return this.rotateOnAxis(_f,t)}rotateZ(t){return this.rotateOnAxis(yf,t)}translateOnAxis(t,e){return gf.copy(t).applyQuaternion(this.quaternion),this.position.add(gf.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(xf,t)}translateY(t){return this.translateOnAxis(_f,t)}translateZ(t){return this.translateOnAxis(yf,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ki.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Za.copy(t):Za.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Eo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ki.lookAt(Eo,Za,this.up):Ki.lookAt(Za,Eo,this.up),this.quaternion.setFromRotationMatrix(Ki),s&&(Ki.extractRotation(s.matrixWorld),Pr.setFromRotationMatrix(Ki),this.quaternion.premultiply(Pr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Jt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Mf),Lr.child=t,this.dispatchEvent(Lr),Lr.child=null):Jt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Zm),kh.child=t,this.dispatchEvent(kh),kh.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ki.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ki.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ki),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Mf),Lr.child=t,this.dispatchEvent(Lr),Lr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Eo,t,Ym),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Eo,$m,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];r(t.shapes,d)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),d=o(t.shapes),u=o(t.skeletons),m=o(t.animations),p=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),m.length>0&&(n.animations=m),p.length>0&&(n.nodes=p)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};en.DEFAULT_UP=new P(0,1,0);en.DEFAULT_MATRIX_AUTO_UPDATE=!0;en.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var fe=class extends en{constructor(){super(),this.isGroup=!0,this.type="Group"}},Jm={type:"move"},$r=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new fe,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new fe,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new P,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new P),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new fe,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new P,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new P,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let x of t.hand.values()){let f=e.getJointPose(x,n),g=this._getHandJoint(c,x);f!==null&&(g.matrix.fromArray(f.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=f.radius),g.visible=f!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),m=.02,p=.005;c.inputState.pinching&&u>m+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=m-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Jm)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new fe;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Ap={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},bs={h:0,s:0,l:0},Ja={h:0,s:0,l:0};function Gh(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var mt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=ni){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,be.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=be.workingColorSpace){return this.r=t,this.g=e,this.b=n,be.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=be.workingColorSpace){if(t=Om(t,1),e=ge(e,0,1),n=ge(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Gh(o,r,t+1/3),this.g=Gh(o,r,t),this.b=Gh(o,r,t-1/3)}return be.colorSpaceToWorking(this,s),this}setStyle(t,e=ni){function n(r){r!==void 0&&parseFloat(r)<1&&$t("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:$t("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);$t("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=ni){let n=Ap[t.toLowerCase()];return n!==void 0?this.setHex(n,e):$t("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ns(t.r),this.g=ns(t.g),this.b=ns(t.b),this}copyLinearToSRGB(t){return this.r=Vr(t.r),this.g=Vr(t.g),this.b=Vr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=ni){return be.workingToColorSpace(In.copy(this),t),Math.round(ge(In.r*255,0,255))*65536+Math.round(ge(In.g*255,0,255))*256+Math.round(ge(In.b*255,0,255))}getHexString(t=ni){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=be.workingColorSpace){be.workingToColorSpace(In.copy(this),e);let n=In.r,s=In.g,r=In.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let d=o-a;switch(c=h<=.5?d/(o+a):d/(2-o-a),o){case n:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-n)/d+2;break;case r:l=(n-s)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=be.workingColorSpace){return be.workingToColorSpace(In.copy(this),e),t.r=In.r,t.g=In.g,t.b=In.b,t}getStyle(t=ni){be.workingToColorSpace(In.copy(this),t);let e=In.r,n=In.g,s=In.b;return t!==ni?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(bs),this.setHSL(bs.h+t,bs.s+e,bs.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(bs),t.getHSL(Ja);let n=Fh(bs.h,Ja.h,e),s=Fh(bs.s,Ja.s,e),r=Fh(bs.l,Ja.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},In=new mt;mt.NAMES=Ap;var ko=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new mt(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Go=class extends en{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Yn,this.environmentIntensity=1,this.environmentRotation=new Yn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},vi=new P,ji=new P,Vh=new P,Qi=new P,Dr=new P,Nr=new P,vf=new P,Wh=new P,Xh=new P,qh=new P,Yh=new Je,$h=new Je,Zh=new Je,Ts=class i{constructor(t=new P,e=new P,n=new P){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),vi.subVectors(t,e),s.cross(vi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){vi.subVectors(s,e),ji.subVectors(n,e),Vh.subVectors(t,e);let o=vi.dot(vi),a=vi.dot(ji),l=vi.dot(Vh),c=ji.dot(ji),h=ji.dot(Vh),d=o*c-a*a;if(d===0)return r.set(0,0,0),null;let u=1/d,m=(c*l-a*h)*u,p=(o*h-a*l)*u;return r.set(1-m-p,p,m)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Qi)===null?!1:Qi.x>=0&&Qi.y>=0&&Qi.x+Qi.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,Qi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Qi.x),l.addScaledVector(o,Qi.y),l.addScaledVector(a,Qi.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return Yh.setScalar(0),$h.setScalar(0),Zh.setScalar(0),Yh.fromBufferAttribute(t,e),$h.fromBufferAttribute(t,n),Zh.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Yh,r.x),o.addScaledVector($h,r.y),o.addScaledVector(Zh,r.z),o}static isFrontFacing(t,e,n,s){return vi.subVectors(n,e),ji.subVectors(t,e),vi.cross(ji).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return vi.subVectors(this.c,this.b),ji.subVectors(this.a,this.b),vi.cross(ji).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;Dr.subVectors(s,n),Nr.subVectors(r,n),Wh.subVectors(t,n);let l=Dr.dot(Wh),c=Nr.dot(Wh);if(l<=0&&c<=0)return e.copy(n);Xh.subVectors(t,s);let h=Dr.dot(Xh),d=Nr.dot(Xh);if(h>=0&&d<=h)return e.copy(s);let u=l*d-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),e.copy(n).addScaledVector(Dr,o);qh.subVectors(t,r);let m=Dr.dot(qh),p=Nr.dot(qh);if(p>=0&&m<=p)return e.copy(r);let x=m*c-l*p;if(x<=0&&c>=0&&p<=0)return a=c/(c-p),e.copy(n).addScaledVector(Nr,a);let f=h*p-m*d;if(f<=0&&d-h>=0&&m-p>=0)return vf.subVectors(r,s),a=(d-h)/(d-h+(m-p)),e.copy(s).addScaledVector(vf,a);let g=1/(f+x+u);return o=x*g,a=u*g,e.copy(n).addScaledVector(Dr,o).addScaledVector(Nr,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Bi=class{constructor(t=new P(1/0,1/0,1/0),e=new P(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(bi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(bi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=bi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,bi):bi.fromBufferAttribute(r,o),bi.applyMatrix4(t.matrixWorld),this.expandByPoint(bi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ka.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ka.copy(n.boundingBox)),Ka.applyMatrix4(t.matrixWorld),this.union(Ka)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,bi),bi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(wo),ja.subVectors(this.max,wo),Ur.subVectors(t.a,wo),Fr.subVectors(t.b,wo),Br.subVectors(t.c,wo),Ss.subVectors(Fr,Ur),Es.subVectors(Br,Fr),Zs.subVectors(Ur,Br);let e=[0,-Ss.z,Ss.y,0,-Es.z,Es.y,0,-Zs.z,Zs.y,Ss.z,0,-Ss.x,Es.z,0,-Es.x,Zs.z,0,-Zs.x,-Ss.y,Ss.x,0,-Es.y,Es.x,0,-Zs.y,Zs.x,0];return!Jh(e,Ur,Fr,Br,ja)||(e=[1,0,0,0,1,0,0,0,1],!Jh(e,Ur,Fr,Br,ja))?!1:(Qa.crossVectors(Ss,Es),e=[Qa.x,Qa.y,Qa.z],Jh(e,Ur,Fr,Br,ja))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,bi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(bi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ts[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ts[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ts[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ts[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ts[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ts[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ts[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ts[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ts),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},ts=[new P,new P,new P,new P,new P,new P,new P,new P],bi=new P,Ka=new Bi,Ur=new P,Fr=new P,Br=new P,Ss=new P,Es=new P,Zs=new P,wo=new P,ja=new P,Qa=new P,Js=new P;function Jh(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Js.fromArray(i,r);let a=s.x*Math.abs(Js.x)+s.y*Math.abs(Js.y)+s.z*Math.abs(Js.z),l=t.dot(Js),c=e.dot(Js),h=n.dot(Js);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var cn=new P,tl=new yt,Km=0,$e=class extends Fi{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Km++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=vp,this.updateRanges=[],this.gpuType=hi,this.version=0,this._normalizationScale=t!==void 0?Xu(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)tl.fromBufferAttribute(this,e),tl.applyMatrix3(t),this.setXY(e,tl.x,tl.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)cn.fromBufferAttribute(this,e),cn.applyMatrix3(t),this.setXYZ(e,cn.x,cn.y,cn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)cn.fromBufferAttribute(this,e),cn.applyMatrix4(t),this.setXYZ(e,cn.x,cn.y,cn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)cn.fromBufferAttribute(this,e),cn.applyNormalMatrix(t),this.setXYZ(e,cn.x,cn.y,cn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)cn.fromBufferAttribute(this,e),cn.transformDirection(t),this.setXYZ(e,cn.x,cn.y,cn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):zm(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Hm(t,this.array)}};var Vo=class extends $e{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Wo=class extends $e{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var oe=class extends $e{constructor(t,e,n){super(new Float32Array(t),e,n)}},jm=new Bi,To=new P,Kh=new P,ss=class{constructor(t=new P,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):jm.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;To.subVectors(t,this.center);let e=To.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(To,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Kh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(To.copy(t.center).add(Kh)),this.expandByPoint(To.copy(t.center).sub(Kh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Qm=0,li=new Qt,jh=new en,Or=new P,ei=new Bi,Ao=new Bi,xn=new P,Oe=class i extends Fi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Qm++}),this.uuid=lo(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Fm(t)?Wo:Vo)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new jt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return li.makeRotationFromQuaternion(t),this.applyMatrix4(li),this}rotateX(t){return li.makeRotationX(t),this.applyMatrix4(li),this}rotateY(t){return li.makeRotationY(t),this.applyMatrix4(li),this}rotateZ(t){return li.makeRotationZ(t),this.applyMatrix4(li),this}translate(t,e,n){return li.makeTranslation(t,e,n),this.applyMatrix4(li),this}scale(t,e,n){return li.makeScale(t,e,n),this.applyMatrix4(li),this}lookAt(t){return jh.lookAt(t),jh.updateMatrix(),this.applyMatrix4(jh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Or).negate(),this.translate(Or.x,Or.y,Or.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new oe(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&$t("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Bi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Jt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new P(-1/0,-1/0,-1/0),new P(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];ei.setFromBufferAttribute(r),this.morphTargetsRelative?(xn.addVectors(this.boundingBox.min,ei.min),this.boundingBox.expandByPoint(xn),xn.addVectors(this.boundingBox.max,ei.max),this.boundingBox.expandByPoint(xn)):(this.boundingBox.expandByPoint(ei.min),this.boundingBox.expandByPoint(ei.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Jt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ss);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Jt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new P,1/0);return}if(t){let n=this.boundingSphere.center;if(ei.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Ao.setFromBufferAttribute(a),this.morphTargetsRelative?(xn.addVectors(ei.min,Ao.min),ei.expandByPoint(xn),xn.addVectors(ei.max,Ao.max),ei.expandByPoint(xn)):(ei.expandByPoint(Ao.min),ei.expandByPoint(Ao.max))}ei.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)xn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(xn));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)xn.fromBufferAttribute(a,c),l&&(Or.fromBufferAttribute(t,c),xn.add(Or)),s=Math.max(s,n.distanceToSquared(xn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Jt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Jt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new $e(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let R=0;R<n.count;R++)a[R]=new P,l[R]=new P;let h=new P,d=new P,u=new P,m=new yt,p=new yt,x=new yt,f=new P,g=new P;function y(R,I,A){c[R]=c[I]=c[A]=1,h.fromBufferAttribute(n,R),d.fromBufferAttribute(n,I),u.fromBufferAttribute(n,A),m.fromBufferAttribute(r,R),p.fromBufferAttribute(r,I),x.fromBufferAttribute(r,A),d.sub(h),u.sub(h),p.sub(m),x.sub(m);let N=1/(p.x*x.y-x.x*p.y);isFinite(N)&&(f.copy(d).multiplyScalar(x.y).addScaledVector(u,-p.y).multiplyScalar(N),g.copy(u).multiplyScalar(p.x).addScaledVector(d,-x.x).multiplyScalar(N),a[R].add(f),a[I].add(f),a[A].add(f),l[R].add(g),l[I].add(g),l[A].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:t.count}]);for(let R=0,I=v.length;R<I;++R){let A=v[R],N=A.start,G=A.count;for(let D=N,L=N+G;D<L;D+=3)y(t.getX(D+0),t.getX(D+1),t.getX(D+2))}let M=new P,S=new P,T=new P,_=new P;function b(R){T.fromBufferAttribute(s,R),_.copy(T);let I=a[R];M.copy(I),M.sub(T.multiplyScalar(T.dot(I))).normalize(),S.crossVectors(_,I);let N=S.dot(l[R])<0?-1:1;o.setXYZW(R,M.x,M.y,M.z,N)}for(let R=0,I=n.count;R<I;++R)c[R]&&b(R);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new $e(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,m=n.count;u<m;u++)n.setXYZ(u,0,0,0);let s=new P,r=new P,o=new P,a=new P,l=new P,c=new P,h=new P,d=new P;if(t)for(let u=0,m=t.count;u<m;u+=3){let p=t.getX(u+0),x=t.getX(u+1),f=t.getX(u+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,f),h.subVectors(o,r),d.subVectors(s,r),h.cross(d),a.fromBufferAttribute(n,p),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,f),a.add(h),l.add(h),c.add(h),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(f,c.x,c.y,c.z)}else for(let u=0,m=e.count;u<m;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),o.fromBufferAttribute(e,u+2),h.subVectors(o,r),d.subVectors(s,r),h.cross(d),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)xn.fromBufferAttribute(t,e),xn.normalize(),t.setXYZ(e,xn.x,xn.y,xn.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,d=a.normalized,u=new c.constructor(l.length*h),m=0,p=0;for(let x=0,f=l.length;x<f;x++){a.isInterleavedBufferAttribute?m=l[x]*a.data.stride+a.offset:m=l[x]*h;for(let g=0;g<h;g++)u[p++]=c[m++]}return new $e(u,h,d)}if(this.index===null)return $t("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,d=c.length;h<d;h++){let u=c[h],m=t(u,n);l.push(m)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){let m=c[d];h.push(m.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],d=r[c];for(let u=0,m=d.length;u<m;u++)h.push(d[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let d=o[c];this.addGroup(d.start,d.count,d.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Qh=new P,tg=new P,eg=new jt,Si=class{constructor(t=new P(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Qh.subVectors(n,e).cross(tg.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(Qh),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||eg.getNormalMatrix(t),s=this.coplanarPoint(Qh).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},ng=0,Oi=class extends Fi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ng++}),this.uuid=lo(),this.name="",this.type="Material",this.blending=ro,this.side=Ns,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Eu,this.blendDst=wu,this.blendEquation=ar,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new mt(0,0,0),this.blendAlpha=0,this.depthFunc=Wr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=mp,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ml,this.stencilZFail=Ml,this.stencilZPass=Ml,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){$t(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){$t(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new mt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Si().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new yt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new yt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var es=new P,tu=new P,el=new P,nl=new P,Xo=class{constructor(t=new P,e=new P(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,es)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=es.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(es.copy(this.origin).addScaledVector(this.direction,e),es.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){tu.copy(t).add(e).multiplyScalar(.5),el.copy(e).sub(t).normalize(),nl.copy(this.origin).sub(tu);let r=t.distanceTo(e)*.5,o=-this.direction.dot(el),a=nl.dot(this.direction),l=-nl.dot(el),c=nl.lengthSq(),h=Math.abs(1-o*o),d,u,m,p;if(h>0)if(d=o*l-a,u=o*a-l,p=r*h,d>=0)if(u>=-p)if(u<=p){let x=1/h;d*=x,u*=x,m=d*(d+o*u+2*a)+u*(o*d+u+2*l)+c}else u=r,d=Math.max(0,-(o*u+a)),m=-d*d+u*(u+2*l)+c;else u=-r,d=Math.max(0,-(o*u+a)),m=-d*d+u*(u+2*l)+c;else u<=-p?(d=Math.max(0,-(-o*r+a)),u=d>0?-r:Math.min(Math.max(-r,-l),r),m=-d*d+u*(u+2*l)+c):u<=p?(d=0,u=Math.min(Math.max(-r,-l),r),m=u*(u+2*l)+c):(d=Math.max(0,-(o*r+a)),u=d>0?r:Math.min(Math.max(-r,-l),r),m=-d*d+u*(u+2*l)+c);else u=o>0?-r:r,d=Math.max(0,-(o*u+a)),m=-d*d+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(tu).addScaledVector(el,u),m}intersectSphere(t,e){if(t.radius<0)return null;es.subVectors(t.center,this.origin);let n=es.dot(this.direction),s=es.dot(es)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(n=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(n=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,o=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,o=(t.min.y-u.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),d>=0?(a=(t.min.z-u.z)*d,l=(t.max.z-u.z)*d):(a=(t.max.z-u.z)*d,l=(t.min.z-u.z)*d),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,es)!==null}intersectTriangle(t,e,n,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,d=t.x-o.x,u=t.y-o.y,m=t.z-o.z,p=e.x-o.x,x=e.y-o.y,f=e.z-o.z,g=n.x-o.x,y=n.y-o.y,v=n.z-o.z,M=Math.abs(l),S=Math.abs(c),T=Math.abs(h),_,b,R,I,A,N,G,D,L,k,U,W;if(M>=S&&M>=T?(R=l,N=d,L=p,W=g,l>=0?(_=c,b=h,I=u,A=m,G=x,D=f,k=y,U=v):(_=h,b=c,I=m,A=u,G=f,D=x,k=v,U=y)):S>=T?(R=c,N=u,L=x,W=y,c>=0?(_=h,b=l,I=m,A=d,G=f,D=p,k=v,U=g):(_=l,b=h,I=d,A=m,G=p,D=f,k=g,U=v)):(R=h,N=m,L=f,W=v,h>=0?(_=l,b=c,I=d,A=u,G=p,D=x,k=g,U=y):(_=c,b=l,I=u,A=d,G=x,D=p,k=y,U=g)),R===0)return null;let F=_/R,V=b/R,X=1/R,K=I-F*N,Y=A-V*N,z=G-F*L,it=D-V*L,ht=k-F*W,It=U-V*W,ut=ht*it-It*z,Ut=K*It-Y*ht,Ae=z*Y-it*K;if(s){if(ut<0||Ut<0||Ae<0)return null}else if((ut<0||Ut<0||Ae<0)&&(ut>0||Ut>0||Ae>0))return null;let Vt=ut+Ut+Ae;if(Vt===0)return null;let ee=X*(ut*N+Ut*L+Ae*W);return(Vt>0?ee<0:ee>0)?null:this.at(ee/Vt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},le=class extends Oi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new mt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Yn,this.combine=fa,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},bf=new Qt,Ks=new Xo,il=new ss,Sf=new P,sl=new P,rl=new P,ol=new P,eu=new P,al=new P,Ef=new P,ll=new P,Gt=class extends en{constructor(t=new Oe,e=new le){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){al.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],d=r[l];h!==0&&(eu.fromBufferAttribute(d,t),o?al.addScaledVector(eu,h):al.addScaledVector(eu.sub(e),h))}e.add(al)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),il.copy(n.boundingSphere),il.applyMatrix4(r),Ks.copy(t.ray).recast(t.near),!(il.containsPoint(Ks.origin)===!1&&(Ks.intersectSphere(il,Sf)===null||Ks.origin.distanceToSquared(Sf)>(t.far-t.near)**2))&&(bf.copy(r).invert(),Ks.copy(t.ray).applyMatrix4(bf),!(n.boundingBox!==null&&Ks.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Ks)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,m=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,x=u.length;p<x;p++){let f=u[p],g=o[f.materialIndex],y=Math.max(f.start,m.start),v=Math.min(a.count,Math.min(f.start+f.count,m.start+m.count));for(let M=y,S=v;M<S;M+=3){let T=a.getX(M),_=a.getX(M+1),b=a.getX(M+2);s=cl(this,g,t,n,c,h,d,T,_,b),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=f.materialIndex,e.push(s))}}else{let p=Math.max(0,m.start),x=Math.min(a.count,m.start+m.count);for(let f=p,g=x;f<g;f+=3){let y=a.getX(f),v=a.getX(f+1),M=a.getX(f+2);s=cl(this,o,t,n,c,h,d,y,v,M),s&&(s.faceIndex=Math.floor(f/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,x=u.length;p<x;p++){let f=u[p],g=o[f.materialIndex],y=Math.max(f.start,m.start),v=Math.min(l.count,Math.min(f.start+f.count,m.start+m.count));for(let M=y,S=v;M<S;M+=3){let T=M,_=M+1,b=M+2;s=cl(this,g,t,n,c,h,d,T,_,b),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=f.materialIndex,e.push(s))}}else{let p=Math.max(0,m.start),x=Math.min(l.count,m.start+m.count);for(let f=p,g=x;f<g;f+=3){let y=f,v=f+1,M=f+2;s=cl(this,o,t,n,c,h,d,y,v,M),s&&(s.faceIndex=Math.floor(f/3),e.push(s))}}}};function ig(i,t,e,n,s,r,o,a){let l;if(t.side===En?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===Ns,a),l===null)return null;ll.copy(a),ll.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(ll);return c<e.near||c>e.far?null:{distance:c,point:ll.clone(),object:i}}function cl(i,t,e,n,s,r,o,a,l,c){i.getVertexPosition(a,sl),i.getVertexPosition(l,rl),i.getVertexPosition(c,ol);let h=ig(i,t,e,n,sl,rl,ol,Ef);if(h){let d=new P;Ts.getBarycoord(Ef,sl,rl,ol,d),s&&(h.uv=Ts.getInterpolatedAttribute(s,a,l,c,d,new yt)),r&&(h.uv1=Ts.getInterpolatedAttribute(r,a,l,c,d,new yt)),o&&(h.normal=Ts.getInterpolatedAttribute(o,a,l,c,d,new P),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a,b:l,c,normal:new P,materialIndex:0};Ts.getNormal(sl,rl,ol,u.normal),h.face=u,h.barycoord=d}return h}var qo=class extends Gn{constructor(t=null,e=1,n=1,s,r,o,a,l,c=_n,h=_n,d,u){super(null,o,a,l,c,h,s,r,d,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Zr=class extends $e{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},zr=new Qt,wf=new Qt,hl=[],Tf=new Bi,sg=new Qt,Ro=new Gt,Co=new ss,zi=class extends Gt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Zr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,sg)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Bi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,zr),Tf.copy(t.boundingBox).applyMatrix4(zr),this.boundingBox.union(Tf)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ss),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,zr),Co.copy(t.boundingSphere).applyMatrix4(zr),this.boundingSphere.union(Co)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Ro.geometry=this.geometry,Ro.material=this.material,Ro.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Co.copy(this.boundingSphere),Co.applyMatrix4(n),t.ray.intersectsSphere(Co)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,zr),wf.multiplyMatrices(n,zr),Ro.matrixWorld=wf,Ro.raycast(t,hl);for(let o=0,a=hl.length;o<a;o++){let l=hl[o];l.instanceId=r,l.object=this,e.push(l)}hl.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Zr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new qo(new Float32Array(s*this.count),s,this.count,oc,hi));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},js=new ss,rg=new yt(.5,.5),ul=new P,As=class{constructor(t=new Si,e=new Si,n=new Si,s=new Si,r=new Si,o=new Si){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=ci,n=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],d=r[5],u=r[6],m=r[7],p=r[8],x=r[9],f=r[10],g=r[11],y=r[12],v=r[13],M=r[14],S=r[15];if(s[0].setComponents(c-o,m-h,g-p,S-y).normalize(),s[1].setComponents(c+o,m+h,g+p,S+y).normalize(),s[2].setComponents(c+a,m+d,g+x,S+v).normalize(),s[3].setComponents(c-a,m-d,g-x,S-v).normalize(),n)s[4].setComponents(l,u,f,M).normalize(),s[5].setComponents(c-l,m-u,g-f,S-M).normalize();else if(s[4].setComponents(c-l,m-u,g-f,S-M).normalize(),e===ci)s[5].setComponents(c+l,m+u,g+f,S+M).normalize();else if(e===Xr)s[5].setComponents(l,u,f,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),js.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),js.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(js)}intersectsSprite(t){js.center.set(0,0,0);let e=rg.distanceTo(t.center);return js.radius=.7071067811865476+e,js.applyMatrix4(t.matrixWorld),this.intersectsSphere(js)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(ul.x=s.normal.x>0?t.max.x:t.min.x,ul.y=s.normal.y>0?t.max.y:t.min.y,ul.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(ul)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Af=new Qt,Dl=class i{constructor(){this.coordinateSystem=ci,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Af.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new As),n[s].setFromProjectionMatrix(Af,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new As),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var Jr=class extends Oi{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new mt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Rf=new Qt,hu=new Xo,dl=new ss,fl=new P,Yo=class extends en{constructor(t=new Oe,e=new Jr){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),dl.copy(n.boundingSphere),dl.applyMatrix4(s),dl.radius+=r,t.ray.intersectsSphere(dl)===!1)return;Rf.copy(s).invert(),hu.copy(t.ray).applyMatrix4(Rf);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,d=n.attributes.position;if(c!==null){let u=Math.max(0,o.start),m=Math.min(c.count,o.start+o.count);for(let p=u,x=m;p<x;p++){let f=c.getX(p);fl.fromBufferAttribute(d,f),Cf(fl,f,l,s,t,e,this)}}else{let u=Math.max(0,o.start),m=Math.min(d.count,o.start+o.count);for(let p=u,x=m;p<x;p++)fl.fromBufferAttribute(d,p),Cf(fl,p,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Cf(i,t,e,n,s,r,o){let a=hu.distanceSqToPoint(i);if(a<e){let l=new P;hu.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var $o=class extends Gn{constructor(t=[],e=lr,n,s,r,o,a,l,c,h){super(t,e,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},er=class extends Gn{constructor(t,e,n,s,r,o,a,l,c){super(t,e,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var rs=class extends Gn{constructor(t,e,n=wi,s,r,o,a=_n,l=_n,c,h=is,d=1){if(h!==is&&h!==ls)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:d};super(u,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Yr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Zo=class extends rs{constructor(t,e=wi,n=lr,s,r,o=_n,a=_n,l,c=is){let h={width:t,height:t,depth:1},d=[h,h,h,h,h,h];super(t,t,e,n,s,r,o,a,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Jo=class extends Gn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},ot=class i extends Oe{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],d=[],u=0,m=0;p("z","y","x",-1,-1,n,e,t,o,r,0),p("z","y","x",1,-1,n,e,-t,o,r,1),p("x","z","y",1,1,t,n,e,s,o,2),p("x","z","y",1,-1,t,n,-e,s,o,3),p("x","y","z",1,-1,t,e,n,s,r,4),p("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new oe(c,3)),this.setAttribute("normal",new oe(h,3)),this.setAttribute("uv",new oe(d,2));function p(x,f,g,y,v,M,S,T,_,b,R){let I=M/_,A=S/b,N=M/2,G=S/2,D=T/2,L=_+1,k=b+1,U=0,W=0,F=new P;for(let V=0;V<k;V++){let X=V*A-G;for(let K=0;K<L;K++){let Y=K*I-N;F[x]=Y*y,F[f]=X*v,F[g]=D,c.push(F.x,F.y,F.z),F[x]=0,F[f]=0,F[g]=T>0?1:-1,h.push(F.x,F.y,F.z),d.push(K/_),d.push(1-V/b),U+=1}}for(let V=0;V<b;V++)for(let X=0;X<_;X++){let K=u+X+L*V,Y=u+X+L*(V+1),z=u+(X+1)+L*(V+1),it=u+(X+1)+L*V;l.push(K,Y,it),l.push(Y,z,it),W+=6}a.addGroup(m,W,R),m+=W,u+=U}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Ei=class i extends Oe{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],l=[],c=new P,h=new yt;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let d=0,u=3;d<=e;d++,u+=3){let m=n+d/e*s;c.x=t*Math.cos(m),c.y=t*Math.sin(m),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[u]/t+1)/2,h.y=(o[u+1]/t+1)/2,l.push(h.x,h.y)}for(let d=1;d<=e;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new oe(o,3)),this.setAttribute("normal",new oe(a,3)),this.setAttribute("uv",new oe(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},se=class i extends Oe{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],d=[],u=[],m=[],p=0,x=[],f=n/2,g=0;y(),o===!1&&(t>0&&v(!0),e>0&&v(!1)),this.setIndex(h),this.setAttribute("position",new oe(d,3)),this.setAttribute("normal",new oe(u,3)),this.setAttribute("uv",new oe(m,2));function y(){let M=new P,S=new P,T=0,_=(e-t)/n;for(let b=0;b<=r;b++){let R=[],I=b/r,A=I*(e-t)+t;for(let N=0;N<=s;N++){let G=N/s,D=G*l+a,L=Math.sin(D),k=Math.cos(D);S.x=A*L,S.y=-I*n+f,S.z=A*k,d.push(S.x,S.y,S.z),M.set(L,_,k).normalize(),u.push(M.x,M.y,M.z),m.push(G,1-I),R.push(p++)}x.push(R)}for(let b=0;b<s;b++)for(let R=0;R<r;R++){let I=x[R][b],A=x[R+1][b],N=x[R+1][b+1],G=x[R][b+1];(t>0||R!==0)&&(h.push(I,A,G),T+=3),(e>0||R!==r-1)&&(h.push(A,N,G),T+=3)}c.addGroup(g,T,0),g+=T}function v(M){let S=p,T=new yt,_=new P,b=0,R=M===!0?t:e,I=M===!0?1:-1;for(let N=1;N<=s;N++)d.push(0,f*I,0),u.push(0,I,0),m.push(.5,.5),p++;let A=p;for(let N=0;N<=s;N++){let D=N/s*l+a,L=Math.cos(D),k=Math.sin(D);_.x=R*k,_.y=f*I,_.z=R*L,d.push(_.x,_.y,_.z),u.push(0,I,0),T.x=L*.5+.5,T.y=k*.5*I+.5,m.push(T.x,T.y),p++}for(let N=0;N<s;N++){let G=S+N,D=A+N;M===!0?h.push(D,D+1,G):h.push(D+1,D,G),b+=3}c.addGroup(g,b,M===!0?1:2),g+=b}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Sn=class i extends se{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Kr=class i extends Oe{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],o=[];a(s),c(n),h(),this.setAttribute("position",new oe(r,3)),this.setAttribute("normal",new oe(r.slice(),3)),this.setAttribute("uv",new oe(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(y){let v=new P,M=new P,S=new P;for(let T=0;T<e.length;T+=3)m(e[T+0],v),m(e[T+1],M),m(e[T+2],S),l(v,M,S,y)}function l(y,v,M,S){let T=S+1,_=[];for(let b=0;b<=T;b++){_[b]=[];let R=y.clone().lerp(M,b/T),I=v.clone().lerp(M,b/T),A=T-b;for(let N=0;N<=A;N++)N===0&&b===T?_[b][N]=R:_[b][N]=R.clone().lerp(I,N/A)}for(let b=0;b<T;b++)for(let R=0;R<2*(T-b)-1;R++){let I=Math.floor(R/2);R%2===0?(u(_[b][I+1]),u(_[b+1][I]),u(_[b][I])):(u(_[b][I+1]),u(_[b+1][I+1]),u(_[b+1][I]))}}function c(y){let v=new P;for(let M=0;M<r.length;M+=3)v.x=r[M+0],v.y=r[M+1],v.z=r[M+2],v.normalize().multiplyScalar(y),r[M+0]=v.x,r[M+1]=v.y,r[M+2]=v.z}function h(){let y=new P;for(let v=0;v<r.length;v+=3){y.x=r[v+0],y.y=r[v+1],y.z=r[v+2];let M=f(y)/2/Math.PI+.5,S=g(y)/Math.PI+.5;o.push(M,1-S)}p(),d()}function d(){for(let y=0;y<o.length;y+=6){let v=o[y+0],M=o[y+2],S=o[y+4],T=Math.max(v,M,S),_=Math.min(v,M,S);T>.9&&_<.1&&(v<.2&&(o[y+0]+=1),M<.2&&(o[y+2]+=1),S<.2&&(o[y+4]+=1))}}function u(y){r.push(y.x,y.y,y.z)}function m(y,v){let M=y*3;v.x=t[M+0],v.y=t[M+1],v.z=t[M+2]}function p(){let y=new P,v=new P,M=new P,S=new P,T=new yt,_=new yt,b=new yt;for(let R=0,I=0;R<r.length;R+=9,I+=6){y.set(r[R+0],r[R+1],r[R+2]),v.set(r[R+3],r[R+4],r[R+5]),M.set(r[R+6],r[R+7],r[R+8]),T.set(o[I+0],o[I+1]),_.set(o[I+2],o[I+3]),b.set(o[I+4],o[I+5]),S.copy(y).add(v).add(M).divideScalar(3);let A=f(S);x(T,I+0,y,A),x(_,I+2,v,A),x(b,I+4,M,A)}}function x(y,v,M,S){S<0&&y.x===1&&(o[v]=y.x-1),M.x===0&&M.z===0&&(o[v]=S/2/Math.PI+.5)}function f(y){return Math.atan2(y.z,-y.x)}function g(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}},Rs=class i extends Kr{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var si=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){$t("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let h=n[s],u=n[s+1]-h,m=(o-h)/u;return(s+m)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new yt:new P);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new P,s=[],r=[],o=[],a=new P,l=new Qt;for(let m=0;m<=t;m++){let p=m/t;s[m]=this.getTangentAt(p,new P)}r[0]=new P,o[0]=new P;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),d=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),u<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let m=1;m<=t;m++){if(r[m]=r[m-1].clone(),o[m]=o[m-1].clone(),a.crossVectors(s[m-1],s[m]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(ge(s[m-1].dot(s[m]),-1,1));r[m].applyMatrix4(l.makeRotationAxis(a,p))}o[m].crossVectors(s[m],r[m])}if(e===!0){let m=Math.acos(ge(r[0].dot(r[t]),-1,1));m/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(m=-m);for(let p=1;p<=t;p++)r[p].applyMatrix4(l.makeRotationAxis(s[p],m*p)),o[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},jr=class extends si{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new yt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=l-this.aX,m=c-this.aY;l=u*h-m*d+this.aX,c=u*d+m*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Nl=class extends jr{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function qu(){let i=0,t=0,e=0,n=0;function s(r,o,a,l){i=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,d){let u=(o-r)/c-(a-r)/(c+h)+(a-o)/h,m=(a-o)/h-(l-o)/(h+d)+(l-a)/d;u*=h,m*=h,s(o,a,u,m)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var If=new P,Pf=new P,nu=new qu,iu=new qu,su=new qu,Cs=class extends si{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new P){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(Pf.subVectors(s[0],s[1]).add(s[0]),c=Pf);let d=s[a%r],u=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(If.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=If),this.curveType==="centripetal"||this.curveType==="chordal"){let m=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(d),m),x=Math.pow(d.distanceToSquared(u),m),f=Math.pow(u.distanceToSquared(h),m);x<1e-4&&(x=1),p<1e-4&&(p=x),f<1e-4&&(f=x),nu.initNonuniformCatmullRom(c.x,d.x,u.x,h.x,p,x,f),iu.initNonuniformCatmullRom(c.y,d.y,u.y,h.y,p,x,f),su.initNonuniformCatmullRom(c.z,d.z,u.z,h.z,p,x,f)}else this.curveType==="catmullrom"&&(nu.initCatmullRom(c.x,d.x,u.x,h.x,this.tension),iu.initCatmullRom(c.y,d.y,u.y,h.y,this.tension),su.initCatmullRom(c.z,d.z,u.z,h.z,this.tension));return n.set(nu.calc(l),iu.calc(l),su.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new P().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Lf(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,l=i*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*i+e}function og(i,t){let e=1-i;return e*e*t}function ag(i,t){return 2*(1-i)*i*t}function lg(i,t){return i*i*t}function Lo(i,t,e,n){return og(i,t)+ag(i,e)+lg(i,n)}function cg(i,t){let e=1-i;return e*e*e*t}function hg(i,t){let e=1-i;return 3*e*e*i*t}function ug(i,t){return 3*(1-i)*i*i*t}function dg(i,t){return i*i*i*t}function Do(i,t,e,n,s){return cg(i,t)+hg(i,e)+ug(i,n)+dg(i,s)}var Ko=class extends si{constructor(t=new yt,e=new yt,n=new yt,s=new yt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new yt){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Do(t,s.x,r.x,o.x,a.x),Do(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Ul=class extends si{constructor(t=new P,e=new P,n=new P,s=new P){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new P){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Do(t,s.x,r.x,o.x,a.x),Do(t,s.y,r.y,o.y,a.y),Do(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},jo=class extends si{constructor(t=new yt,e=new yt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new yt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new yt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Fl=class extends si{constructor(t=new P,e=new P){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new P){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new P){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Qo=class extends si{constructor(t=new yt,e=new yt,n=new yt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new yt){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Lo(t,s.x,r.x,o.x),Lo(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Bl=class extends si{constructor(t=new P,e=new P,n=new P){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new P){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Lo(t,s.x,r.x,o.x),Lo(t,s.y,r.y,o.y),Lo(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ta=class extends si{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new yt){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],d=s[o>s.length-3?s.length-1:o+2];return n.set(Lf(a,l.x,c.x,h.x,d.x),Lf(a,l.y,c.y,h.y,d.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new yt().fromArray(s))}return this}},uu=Object.freeze({__proto__:null,ArcCurve:Nl,CatmullRomCurve3:Cs,CubicBezierCurve:Ko,CubicBezierCurve3:Ul,EllipseCurve:jr,LineCurve:jo,LineCurve3:Fl,QuadraticBezierCurve:Qo,QuadraticBezierCurve3:Bl,SplineCurve:ta}),Ol=class extends si{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new uu[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new uu[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},ea=class extends Ol{constructor(t){super(),this.type="Path",this.currentPoint=new yt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new jo(this.currentPoint.clone(),new yt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new Qo(this.currentPoint.clone(),new yt(t,e),new yt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){let a=new Ko(this.currentPoint.clone(),new yt(t,e),new yt(n,s),new yt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new ta(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,o,a,l),this}absellipse(t,e,n,s,r,o,a,l){let c=new jr(t,e,n,s,r,o,a,l);if(this.curves.length>0){let d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Qr=class extends ea{constructor(t){super(t),this.uuid=lo(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new ea().fromJSON(s))}return this}};function fg(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=Rp(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=_g(i,t,r,e)),i.length>80*e){a=i[0],l=i[1];let h=a,d=l;for(let u=e;u<s;u+=e){let m=i[u],p=i[u+1];m<a&&(a=m),p<l&&(l=p),m>h&&(h=m),p>d&&(d=p)}c=Math.max(h-a,d-l),c=c!==0?32767/c:0}return na(r,o,e,a,l,c,0),o}function Rp(i,t,e,n,s){let r;if(s===Cg(i,t,e,n)>0)for(let o=t;o<e;o+=n)r=Df(o/n|0,i[o],i[o+1],r);else for(let o=e-n;o>=t;o-=n)r=Df(o/n|0,i[o],i[o+1],r);return r&&to(r,r.next)&&(sa(r),r=r.next),r}function nr(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(to(e,e.next)||je(e.prev,e,e.next)===0)){if(sa(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function na(i,t,e,n,s,r,o){if(!i)return;!o&&r&&Sg(i,n,s,r);let a=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?mg(i,n,s,r):pg(i)){t.push(l.i,i.i,c.i),sa(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=gg(nr(i),t),na(i,t,e,n,s,r,2)):o===2&&xg(i,t,e,n,s,r):na(nr(i),t,e,n,s,r,1);break}}}function pg(i){let t=i.prev,e=i,n=i.next;if(je(t,e,n)>=0)return!1;let s=t.x,r=e.x,o=n.x,a=t.y,l=e.y,c=n.y,h=Math.min(s,r,o),d=Math.min(a,l,c),u=Math.max(s,r,o),m=Math.max(a,l,c),p=n.next;for(;p!==t;){if(p.x>=h&&p.x<=u&&p.y>=d&&p.y<=m&&Io(s,a,r,l,o,c,p.x,p.y)&&je(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function mg(i,t,e,n){let s=i.prev,r=i,o=i.next;if(je(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,d=r.y,u=o.y,m=Math.min(a,l,c),p=Math.min(h,d,u),x=Math.max(a,l,c),f=Math.max(h,d,u),g=du(m,p,t,e,n),y=du(x,f,t,e,n),v=i.prevZ,M=i.nextZ;for(;v&&v.z>=g&&M&&M.z<=y;){if(v.x>=m&&v.x<=x&&v.y>=p&&v.y<=f&&v!==s&&v!==o&&Io(a,h,l,d,c,u,v.x,v.y)&&je(v.prev,v,v.next)>=0||(v=v.prevZ,M.x>=m&&M.x<=x&&M.y>=p&&M.y<=f&&M!==s&&M!==o&&Io(a,h,l,d,c,u,M.x,M.y)&&je(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;v&&v.z>=g;){if(v.x>=m&&v.x<=x&&v.y>=p&&v.y<=f&&v!==s&&v!==o&&Io(a,h,l,d,c,u,v.x,v.y)&&je(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;M&&M.z<=y;){if(M.x>=m&&M.x<=x&&M.y>=p&&M.y<=f&&M!==s&&M!==o&&Io(a,h,l,d,c,u,M.x,M.y)&&je(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function gg(i,t){let e=i;do{let n=e.prev,s=e.next.next;!to(n,s)&&Ip(n,e,e.next,s)&&ia(n,s)&&ia(s,n)&&(t.push(n.i,e.i,s.i),sa(e),sa(e.next),e=i=s),e=e.next}while(e!==i);return nr(e)}function xg(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Tg(o,a)){let l=Pp(o,a);o=nr(o,o.next),l=nr(l,l.next),na(o,t,e,n,s,r,0),na(l,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function _g(i,t,e,n){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*n,l=r<o-1?t[r+1]*n:i.length,c=Rp(i,a,l,n,!1);c===c.next&&(c.steiner=!0),s.push(wg(c))}s.sort(yg);for(let r=0;r<s.length;r++)e=Mg(s[r],e);return e}function yg(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function Mg(i,t){let e=vg(i,t);if(!e)return t;let n=Pp(e,i);return nr(n,n.next),nr(e,e.next)}function vg(i,t){let e=t,n=i.x,s=i.y,r=-1/0,o;if(to(i,e))return e;do{if(to(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let d=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=n&&d>r&&(r=d,o=e.x<e.next.x?e:e.next,d===n))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;e=o;do{if(n>=e.x&&e.x>=l&&n!==e.x&&Cp(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){let d=Math.abs(s-e.y)/(n-e.x);ia(e,i)&&(d<h||d===h&&(e.x>o.x||e.x===o.x&&bg(o,e)))&&(o=e,h=d)}e=e.next}while(e!==a);return o}function bg(i,t){return je(i.prev,i,t.prev)<0&&je(t.next,i,i.next)<0}function Sg(i,t,e,n){let s=i;do s.z===0&&(s.z=du(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Eg(s)}function Eg(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let o=n,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,e*=2}while(t>1);return i}function du(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function wg(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Cp(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function Io(i,t,e,n,s,r,o,a){return!(i===o&&t===a)&&Cp(i,t,e,n,s,r,o,a)}function Tg(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Ag(i,t)&&(ia(i,t)&&ia(t,i)&&Rg(i,t)&&(je(i.prev,i,t.prev)||je(i,t.prev,t))||to(i,t)&&je(i.prev,i,i.next)>0&&je(t.prev,t,t.next)>0)}function je(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function to(i,t){return i.x===t.x&&i.y===t.y}function Ip(i,t,e,n){let s=ml(je(i,t,e)),r=ml(je(i,t,n)),o=ml(je(e,n,i)),a=ml(je(e,n,t));return!!(s!==r&&o!==a||s===0&&pl(i,e,t)||r===0&&pl(i,n,t)||o===0&&pl(e,i,n)||a===0&&pl(e,t,n))}function pl(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function ml(i){return i>0?1:i<0?-1:0}function Ag(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Ip(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function ia(i,t){return je(i.prev,i,i.next)<0?je(i,t,i.next)>=0&&je(i,i.prev,t)>=0:je(i,t,i.prev)<0||je(i,i.next,t)<0}function Rg(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Pp(i,t){let e=fu(i.i,i.x,i.y),n=fu(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Df(i,t,e,n){let s=fu(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function sa(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function fu(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Cg(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var pu=class{static triangulate(t,e,n=2){return fg(t,e,n)}},Qs=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];Nf(t),Uf(n,t);let o=t.length;e.forEach(Nf);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,Uf(n,e[l]);let a=pu.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function Nf(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Uf(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var ra=class i extends Oe{constructor(t=new Qr([new yt(.5,.5),new yt(-.5,.5),new yt(-.5,-.5),new yt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let a=0,l=t.length;a<l;a++){let c=t[a];o(c)}this.setAttribute("position",new oe(s,3)),this.setAttribute("uv",new oe(r,2)),this.computeVertexNormals();function o(a){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,d=e.depth!==void 0?e.depth:1,u=e.bevelEnabled!==void 0?e.bevelEnabled:!0,m=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:m-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,f=e.bevelSegments!==void 0?e.bevelSegments:3,g=e.extrudePath,y=e.UVGenerator!==void 0?e.UVGenerator:Ig,v,M=!1,S,T,_,b;if(g){v=g.getSpacedPoints(h),M=!0,u=!1;let rt=g.isCatmullRomCurve3?g.closed:!1;S=g.computeFrenetFrames(h,rt),T=new P,_=new P,b=new P}u||(f=0,m=0,p=0,x=0);let R=a.extractPoints(c),I=R.shape,A=R.holes;if(!Qs.isClockWise(I)){I=I.reverse();for(let rt=0,Mt=A.length;rt<Mt;rt++){let gt=A[rt];Qs.isClockWise(gt)&&(A[rt]=gt.reverse())}}function G(rt){let gt=10000000000000001e-36,Lt=rt[0];for(let At=1;At<=rt.length;At++){let ie=At%rt.length,Ht=rt[ie],me=Ht.x-Lt.x,ye=Ht.y-Lt.y,Re=me*me+ye*ye,H=Math.max(Math.abs(Ht.x),Math.abs(Ht.y),Math.abs(Lt.x),Math.abs(Lt.y)),an=gt*H*H;if(Re<=an){rt.splice(ie,1),At--;continue}Lt=Ht}}G(I),A.forEach(G);let D=A.length,L=I;for(let rt=0;rt<D;rt++){let Mt=A[rt];I=I.concat(Mt)}function k(rt,Mt,gt){return Mt||Jt("ExtrudeGeometry: vec does not exist"),rt.clone().addScaledVector(Mt,gt)}let U=I.length;function W(rt,Mt,gt){let Lt,At,ie,Ht=rt.x-Mt.x,me=rt.y-Mt.y,ye=gt.x-rt.x,Re=gt.y-rt.y,H=Ht*Ht+me*me,an=Ht*Re-me*ye;if(Math.abs(an)>Number.EPSILON){let pe=Math.sqrt(H),ke=Math.sqrt(ye*ye+Re*Re),Et=Mt.x-me/pe,tn=Mt.y+Ht/pe,qt=gt.x-Re/ke,Kt=gt.y+ye/ke,C=((qt-Et)*Re-(Kt-tn)*ye)/(Ht*Re-me*ye);Lt=Et+Ht*C-rt.x,At=tn+me*C-rt.y;let E=Lt*Lt+At*At;if(E<=2)return new yt(Lt,At);ie=Math.sqrt(E/2)}else{let pe=!1;Ht>Number.EPSILON?ye>Number.EPSILON&&(pe=!0):Ht<-Number.EPSILON?ye<-Number.EPSILON&&(pe=!0):Math.sign(me)===Math.sign(Re)&&(pe=!0),pe?(Lt=-me,At=Ht,ie=Math.sqrt(H)):(Lt=Ht,At=me,ie=Math.sqrt(H/2))}return new yt(Lt/ie,At/ie)}let F=[];for(let rt=0,Mt=L.length,gt=Mt-1,Lt=rt+1;rt<Mt;rt++,gt++,Lt++)gt===Mt&&(gt=0),Lt===Mt&&(Lt=0),F[rt]=W(L[rt],L[gt],L[Lt]);let V=[],X,K=F.concat();for(let rt=0,Mt=D;rt<Mt;rt++){let gt=A[rt];X=[];for(let Lt=0,At=gt.length,ie=At-1,Ht=Lt+1;Lt<At;Lt++,ie++,Ht++)ie===At&&(ie=0),Ht===At&&(Ht=0),X[Lt]=W(gt[Lt],gt[ie],gt[Ht]);V.push(X),K=K.concat(X)}let Y;if(f===0)Y=Qs.triangulateShape(L,A);else{let rt=[],Mt=[];for(let gt=0;gt<f;gt++){let Lt=gt/f,At=m*Math.cos(Lt*Math.PI/2),ie=p*Math.sin(Lt*Math.PI/2)+x;for(let Ht=0,me=L.length;Ht<me;Ht++){let ye=k(L[Ht],F[Ht],ie);Ut(ye.x,ye.y,-At),Lt===0&&rt.push(ye)}for(let Ht=0,me=D;Ht<me;Ht++){let ye=A[Ht];X=V[Ht];let Re=[];for(let H=0,an=ye.length;H<an;H++){let pe=k(ye[H],X[H],ie);Ut(pe.x,pe.y,-At),Lt===0&&Re.push(pe)}Lt===0&&Mt.push(Re)}}Y=Qs.triangulateShape(rt,Mt)}let z=Y.length,it=p+x;for(let rt=0;rt<U;rt++){let Mt=u?k(I[rt],K[rt],it):I[rt];M?(_.copy(S.normals[0]).multiplyScalar(Mt.x),T.copy(S.binormals[0]).multiplyScalar(Mt.y),b.copy(v[0]).add(_).add(T),Ut(b.x,b.y,b.z)):Ut(Mt.x,Mt.y,0)}for(let rt=1;rt<=h;rt++)for(let Mt=0;Mt<U;Mt++){let gt=u?k(I[Mt],K[Mt],it):I[Mt];M?(_.copy(S.normals[rt]).multiplyScalar(gt.x),T.copy(S.binormals[rt]).multiplyScalar(gt.y),b.copy(v[rt]).add(_).add(T),Ut(b.x,b.y,b.z)):Ut(gt.x,gt.y,d/h*rt)}for(let rt=f-1;rt>=0;rt--){let Mt=rt/f,gt=m*Math.cos(Mt*Math.PI/2),Lt=p*Math.sin(Mt*Math.PI/2)+x;for(let At=0,ie=L.length;At<ie;At++){let Ht=k(L[At],F[At],Lt);Ut(Ht.x,Ht.y,d+gt)}for(let At=0,ie=A.length;At<ie;At++){let Ht=A[At];X=V[At];for(let me=0,ye=Ht.length;me<ye;me++){let Re=k(Ht[me],X[me],Lt);M?Ut(Re.x,Re.y+v[h-1].y,v[h-1].x+gt):Ut(Re.x,Re.y,d+gt)}}}ht(),It();function ht(){let rt=s.length/3;if(u){let Mt=0,gt=U*Mt;for(let Lt=0;Lt<z;Lt++){let At=Y[Lt];Ae(At[2]+gt,At[1]+gt,At[0]+gt)}Mt=h+f*2,gt=U*Mt;for(let Lt=0;Lt<z;Lt++){let At=Y[Lt];Ae(At[0]+gt,At[1]+gt,At[2]+gt)}}else{for(let Mt=0;Mt<z;Mt++){let gt=Y[Mt];Ae(gt[2],gt[1],gt[0])}for(let Mt=0;Mt<z;Mt++){let gt=Y[Mt];Ae(gt[0]+U*h,gt[1]+U*h,gt[2]+U*h)}}n.addGroup(rt,s.length/3-rt,0)}function It(){let rt=s.length/3,Mt=0;ut(L,Mt),Mt+=L.length;for(let gt=0,Lt=A.length;gt<Lt;gt++){let At=A[gt];ut(At,Mt),Mt+=At.length}n.addGroup(rt,s.length/3-rt,1)}function ut(rt,Mt){let gt=rt.length;for(;--gt>=0;){let Lt=gt,At=gt-1;At<0&&(At=rt.length-1);for(let ie=0,Ht=h+f*2;ie<Ht;ie++){let me=U*ie,ye=U*(ie+1),Re=Mt+Lt+me,H=Mt+At+me,an=Mt+At+ye,pe=Mt+Lt+ye;Vt(Re,H,an,pe)}}}function Ut(rt,Mt,gt){l.push(rt),l.push(Mt),l.push(gt)}function Ae(rt,Mt,gt){ee(rt),ee(Mt),ee(gt);let Lt=s.length/3,At=y.generateTopUV(n,s,Lt-3,Lt-2,Lt-1);re(At[0]),re(At[1]),re(At[2])}function Vt(rt,Mt,gt,Lt){ee(rt),ee(Mt),ee(Lt),ee(Mt),ee(gt),ee(Lt);let At=s.length/3,ie=y.generateSideWallUV(n,s,At-6,At-3,At-2,At-1);re(ie[0]),re(ie[1]),re(ie[3]),re(ie[1]),re(ie[2]),re(ie[3])}function ee(rt){s.push(l[rt*3+0]),s.push(l[rt*3+1]),s.push(l[rt*3+2])}function re(rt){r.push(rt.x),r.push(rt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Pg(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];n.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new uu[s.type]().fromJSON(s)),new i(n,t.options)}},Ig={generateTopUV:function(i,t,e,n,s){let r=t[e*3],o=t[e*3+1],a=t[n*3],l=t[n*3+1],c=t[s*3],h=t[s*3+1];return[new yt(r,o),new yt(a,l),new yt(c,h)]},generateSideWallUV:function(i,t,e,n,s,r){let o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],d=t[n*3+2],u=t[s*3],m=t[s*3+1],p=t[s*3+2],x=t[r*3],f=t[r*3+1],g=t[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new yt(o,1-l),new yt(c,1-d),new yt(u,1-p),new yt(x,1-g)]:[new yt(a,1-l),new yt(h,1-d),new yt(m,1-p),new yt(f,1-g)]}};function Pg(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Ue=class i extends Kr{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var eo=class i extends Kr{constructor(t=1,e=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},os=class i extends Oe{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,d=t/a,u=e/l,m=[],p=[],x=[],f=[];for(let g=0;g<h;g++){let y=g*u-o;for(let v=0;v<c;v++){let M=v*d-r;p.push(M,-y,0),x.push(0,0,1),f.push(v/a),f.push(1-g/l)}}for(let g=0;g<l;g++)for(let y=0;y<a;y++){let v=y+c*g,M=y+c*(g+1),S=y+1+c*(g+1),T=y+1+c*g;m.push(v,M,T),m.push(M,S,T)}this.setIndex(m),this.setAttribute("position",new oe(p,3)),this.setAttribute("normal",new oe(x,3)),this.setAttribute("uv",new oe(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var $n=class i extends Oe{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],d=new P,u=new P,m=[],p=[],x=[],f=[];for(let g=0;g<=n;g++){let y=[],v=g/n,M=o+v*a,S=t*Math.cos(M),T=Math.sqrt(t*t-S*S),_=0;g===0&&o===0?_=.5/e:g===n&&l===Math.PI&&(_=-.5/e);for(let b=0;b<=e;b++){let R=b/e,I=s+R*r;d.x=-T*Math.cos(I),d.y=S,d.z=T*Math.sin(I),p.push(d.x,d.y,d.z),u.copy(d).normalize(),x.push(u.x,u.y,u.z),f.push(R+_,1-v),y.push(c++)}h.push(y)}for(let g=0;g<n;g++)for(let y=0;y<e;y++){let v=h[g][y+1],M=h[g][y],S=h[g+1][y],T=h[g+1][y+1];(g!==0||o>0)&&m.push(v,M,T),(g!==n-1||l<Math.PI)&&m.push(M,S,T)}this.setIndex(m),this.setAttribute("position",new oe(p,3)),this.setAttribute("normal",new oe(x,3)),this.setAttribute("uv",new oe(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Is=class i extends Oe{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],d=[],u=new P,m=new P,p=new P;for(let x=0;x<=n;x++){let f=o+x/n*a;for(let g=0;g<=s;g++){let y=g/s*r;m.x=(t+e*Math.cos(f))*Math.cos(y),m.y=(t+e*Math.cos(f))*Math.sin(y),m.z=e*Math.sin(f),c.push(m.x,m.y,m.z),u.x=t*Math.cos(y),u.y=t*Math.sin(y),p.subVectors(m,u).normalize(),h.push(p.x,p.y,p.z),d.push(g/s),d.push(x/n)}}for(let x=1;x<=n;x++)for(let f=1;f<=s;f++){let g=(s+1)*x+f-1,y=(s+1)*(x-1)+f-1,v=(s+1)*(x-1)+f,M=(s+1)*x+f;l.push(g,y,M),l.push(y,v,M)}this.setIndex(l),this.setAttribute("position",new oe(c,3)),this.setAttribute("normal",new oe(h,3)),this.setAttribute("uv",new oe(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function hr(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(Ff(s))s.isRenderTargetTexture?($t("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Ff(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function Pn(i){let t={};for(let e=0;e<i.length;e++){let n=hr(i[e]);for(let s in n)t[s]=n[s]}return t}function Ff(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Lg(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Yu(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:be.workingColorSpace}var Lp={clone:hr,merge:Pn},Dg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Ng=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Hi=class extends Oi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Dg,this.fragmentShader=Ng,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=hr(t.uniforms),this.uniformsGroups=Lg(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new mt().setHex(s.value);break;case"v2":this.uniforms[n].value=new yt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new P().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Je().fromArray(s.value);break;case"m3":this.uniforms[n].value=new jt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Qt().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},zl=class extends Hi{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var ir=class extends Oi{constructor(t){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new mt(16777215),this.specular=new mt(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new mt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ba,this.normalScale=new yt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Yn,this.combine=fa,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.specular.copy(t.specular),this.shininess=t.shininess,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var nn=class extends Oi{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new mt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new mt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ba,this.normalScale=new yt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Yn,this.combine=fa,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Hl=class extends Oi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=fp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},kl=class extends Oi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Hr(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function gl(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Ps=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Gl=class extends Ps{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:au,endingEnd:au}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case lu:r=t,a=2*e-n;break;case cu:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case lu:o=t,l=2*n-e;break;case cu:o=1,l=n+s[1]-s[0];break;default:o=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,m=this._weightNext,p=(n-e)/(s-e),x=p*p,f=x*p,g=-u*f+2*u*x-u*p,y=(1+u)*f+(-1.5-2*u)*x+(-.5+u)*p+1,v=(-1-m)*f+(1.5+m)*x+.5*p,M=m*f-m*x;for(let S=0;S!==a;++S)r[S]=g*o[h+S]+y*o[c+S]+v*o[l+S]+M*o[d+S];return r}},Vl=class extends Ps{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(n-e)/(s-e),d=1-h;for(let u=0;u!==a;++u)r[u]=o[c+u]*d+o[l+u]*h;return r}},Wl=class extends Ps{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Xl=class extends Ps{interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this.inTangents,d=this.outTangents;if(!h||!d){let p=(n-e)/(s-e),x=1-p;for(let f=0;f!==a;++f)r[f]=o[c+f]*x+o[l+f]*p;return r}let u=a*2,m=t-1;for(let p=0;p!==a;++p){let x=o[c+p],f=o[l+p],g=m*u+p*2,y=d[g],v=d[g+1],M=t*u+p*2,S=h[M],T=h[M+1],_=Fg(n,e,y,S,s);r[p]=Dp(_,x,v,T,f)}return r}};function Dp(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function Ug(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function Fg(i,t,e,n,s){let r=(i-t)/(s-t);for(let o=0;o<8;o++){let a=Dp(r,t,e,n,s)-i;if(Math.abs(a)<1e-10)break;let l=Ug(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var ri=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Hr(e,this.TimeBufferType),this.values=Hr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Hr(t.times,Array),values:Hr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),gl(t.settings)&&(n.settings={inTangents:Hr(t.settings.inTangents,Array),outTangents:Hr(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Wl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Vl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Gl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Xl(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case No:e=this.InterpolantFactoryMethodDiscrete;break;case Cl:e=this.InterpolantFactoryMethodLinear;break;case yl:e=this.InterpolantFactoryMethodSmooth;break;case ou:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return $t("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return No;case this.InterpolantFactoryMethodLinear:return Cl;case this.InterpolantFactoryMethodSmooth:return yl;case this.InterpolantFactoryMethodBezier:return ou}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;gl(this.settings)&&(Bf(this.settings.inTangents,t),Bf(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;gl(this.settings)&&(Of(this.settings.inTangents,t),Of(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Jt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Jt("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){Jt("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){Jt("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&Bm(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){Jt("KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===yl,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let d=a*n,u=d-n,m=d+n;for(let p=0;p!==n;++p){let x=e[d+p];if(x!==e[u+p]||x!==e[m+p]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let d=a*n,u=o*n;for(let m=0;m!==n;++m)e[u+m]=e[d+m]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,gl(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Bf(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function Of(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}ri.prototype.ValueTypeName="";ri.prototype.TimeBufferType=Float32Array;ri.prototype.ValueBufferType=Float32Array;ri.prototype.DefaultInterpolation=Cl;var Ls=class extends ri{constructor(t,e,n){super(t,e,n)}};Ls.prototype.ValueTypeName="bool";Ls.prototype.ValueBufferType=Array;Ls.prototype.DefaultInterpolation=No;Ls.prototype.InterpolantFactoryMethodLinear=void 0;Ls.prototype.InterpolantFactoryMethodSmooth=void 0;var ql=class extends ri{constructor(t,e,n,s){super(t,e,n,s)}};ql.prototype.ValueTypeName="color";var Yl=class extends ri{constructor(t,e,n,s){super(t,e,n,s)}};Yl.prototype.ValueTypeName="number";var $l=class extends Ps{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)bn.slerpFlat(r,0,o,c-a,o,c,l);return r}},oa=class extends ri{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new $l(this.times,this.values,this.getValueSize(),t)}};oa.prototype.ValueTypeName="quaternion";oa.prototype.InterpolantFactoryMethodSmooth=void 0;var Ds=class extends ri{constructor(t,e,n){super(t,e,n)}};Ds.prototype.ValueTypeName="string";Ds.prototype.ValueBufferType=Array;Ds.prototype.DefaultInterpolation=No;Ds.prototype.InterpolantFactoryMethodLinear=void 0;Ds.prototype.InterpolantFactoryMethodSmooth=void 0;var Zl=class extends ri{constructor(t,e,n,s){super(t,e,n,s)}};Zl.prototype.ValueTypeName="vector";var Jl=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=c.length;d<u;d+=2){let m=c[d],p=c[d+1];if(m.global&&(m.lastIndex=0),m.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Np=new Jl,Kl=class{constructor(t){this.manager=t!==void 0?t:Np,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Kl.DEFAULT_MATERIAL_NAME="__DEFAULT";var sr=class extends en{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new mt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},aa=class extends sr{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(en.DEFAULT_UP),this.updateMatrix(),this.groundColor=new mt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},ru=new Qt,zf=new P,Hf=new P,no=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new yt(512,512),this.mapType=Zn,this.map=null,this.mapPass=null,this.matrix=new Qt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new As,this._frameExtents=new yt(1,1),this._viewportCount=1,this._viewports=[new Je(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;zf.setFromMatrixPosition(t.matrixWorld),e.position.copy(zf),Hf.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Hf),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){ru.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(ru,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===Xr||t.reversedDepth?e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),e.multiply(ru)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},xl=new P,_l=new bn,Ni=new P,la=class extends en{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Qt,this.projectionMatrix=new Qt,this.projectionMatrixInverse=new Qt,this.coordinateSystem=ci,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(xl,_l,Ni),Ni.x===1&&Ni.y===1&&Ni.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(xl,_l,Ni.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(xl,_l,Ni),Ni.x===1&&Ni.y===1&&Ni.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(xl,_l,Ni.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},ws=new P,kf=new yt,Gf=new yt,vn=class extends la{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Oo*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Uh*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Oo*2*Math.atan(Math.tan(Uh*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){ws.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ws.x,ws.y).multiplyScalar(-t/ws.z),ws.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ws.x,ws.y).multiplyScalar(-t/ws.z)}getViewSize(t,e){return this.getViewBounds(t,kf,Gf),e.subVectors(Gf,kf)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Uh*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},mu=class extends no{constructor(){super(new vn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(t){let e=this.camera,n=Oo*2*t.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=t.distance||e.far;(n!==e.fov||s!==e.aspect||r!==e.far)&&(e.fov=n,e.aspect=s,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this.aspect=t.aspect,this}toJSON(){let t=super.toJSON();return t.focus=this.focus,t.aspect=this.aspect,t}},ca=class extends sr{constructor(t,e,n=0,s=Math.PI/3,r=0,o=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(en.DEFAULT_UP),this.updateMatrix(),this.target=new en,this.distance=n,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new mu}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.map=t.map,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.angle=this.angle,e.object.decay=this.decay,e.object.penumbra=this.penumbra,e.object.target=this.target.uuid,this.map&&this.map.isTexture&&(e.object.map=this.map.toJSON(t).uuid),e.object.shadow=this.shadow.toJSON(),e}},gu=class extends no{constructor(){super(new vn(90,1,.5,500)),this.isPointLightShadow=!0}},ha=class extends sr{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new gu}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},ua=class extends la{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},xu=class extends no{constructor(){super(new ua(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},da=class extends sr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(en.DEFAULT_UP),this.updateMatrix(),this.target=new en,this.shadow=new xu}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var kr=-90,Gr=1,io=class extends en{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new vn(kr,Gr,t,e);s.layers=this.layers,this.add(s);let r=new vn(kr,Gr,t,e);r.layers=this.layers,this.add(r);let o=new vn(kr,Gr,t,e);o.layers=this.layers,this.add(o);let a=new vn(kr,Gr,t,e);a.layers=this.layers,this.add(a);let l=new vn(kr,Gr,t,e);l.layers=this.layers,this.add(l);let c=new vn(kr,Gr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===ci)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Xr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,d=t.getRenderTarget(),u=t.getActiveCubeFace(),m=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let f=!1;t.isWebGLRenderer===!0?f=t.state.buffers.depth.getReversed():f=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,s),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,3,s),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=x,t.setRenderTarget(n,5,s),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(d,u,m),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},jl=class extends vn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var $u="\\[\\]\\.:\\/",Bg=new RegExp("["+$u+"]","g"),Zu="[^"+$u+"]",Og="[^"+$u.replace("\\.","")+"]",zg=/((?:WC+[\/:])*)/.source.replace("WC",Zu),Hg=/(WCOD+)?/.source.replace("WCOD",Og),kg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Zu),Gg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Zu),Vg=new RegExp("^"+zg+Hg+kg+Gg+"$"),Wg=["material","materials","bones","map"],_u=class{constructor(t,e,n){let s=n||Ye.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Ye=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Bg,"")}static parseTrackName(t){let e=Vg.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Wg.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){$t("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){Jt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Jt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Jt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Jt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Jt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Jt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){Jt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;Jt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Jt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Jt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ye.Composite=_u;Ye.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ye.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ye.prototype.GetterByBindingType=[Ye.prototype._getValue_direct,Ye.prototype._getValue_array,Ye.prototype._getValue_arrayElement,Ye.prototype._getValue_toArray];Ye.prototype.SetterByBindingTypeAndVersioning=[[Ye.prototype._setValue_direct,Ye.prototype._setValue_direct_setNeedsUpdate,Ye.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ye.prototype._setValue_array,Ye.prototype._setValue_array_setNeedsUpdate,Ye.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ye.prototype._setValue_arrayElement,Ye.prototype._setValue_arrayElement_setNeedsUpdate,Ye.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ye.prototype._setValue_fromArray,Ye.prototype._setValue_fromArray_setNeedsUpdate,Ye.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Ab=new Float32Array(1);var ed=class ed{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};ed.prototype.isMatrix2=!0;var yu=ed;function Ju(i,t,e,n){let s=Xg(n);switch(e){case Bu:return i*t;case oc:return i*t/s.components*s.byteLength;case ac:return i*t/s.components*s.byteLength;case Us:return i*t*2/s.components*s.byteLength;case lc:return i*t*2/s.components*s.byteLength;case Ou:return i*t*3/s.components*s.byteLength;case Ai:return i*t*4/s.components*s.byteLength;case cc:return i*t*4/s.components*s.byteLength;case ga:case xa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case _a:case ya:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case uc:case fc:return Math.max(i,16)*Math.max(t,8)/4;case hc:case dc:return Math.max(i,8)*Math.max(t,8)/2;case pc:case mc:case xc:case _c:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case gc:case Ma:case yc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Mc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case vc:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case bc:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Sc:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Ec:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case wc:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Tc:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Ac:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Rc:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Cc:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Ic:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Pc:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Lc:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Dc:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Nc:case Uc:case Fc:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Bc:case Oc:return Math.ceil(i/4)*Math.ceil(t/4)*8;case va:case zc:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Xg(i){switch(i){case Zn:case Du:return{byteLength:1,components:1};case ao:case Nu:case Ti:return{byteLength:2,components:1};case sc:case rc:return{byteLength:2,components:4};case wi:case ic:case hi:return{byteLength:4,components:1};case Uu:case Fu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window!="undefined"&&(window.__THREE__?$t("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function n0(){let i=null,t=!1,e=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Qg(i){let t=new WeakMap;function e(a,l){let c=a.array,h=a.usage,d=c.byteLength,u=i.createBuffer();i.bindBuffer(l,u),i.bufferData(l,c,h),a.onUploadCallback();let m;if(c instanceof Float32Array)m=i.FLOAT;else if(typeof Float16Array!="undefined"&&c instanceof Float16Array)m=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?m=i.HALF_FLOAT:m=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)m=i.SHORT;else if(c instanceof Uint32Array)m=i.UNSIGNED_INT;else if(c instanceof Int32Array)m=i.INT;else if(c instanceof Int8Array)m=i.BYTE;else if(c instanceof Uint8Array)m=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)m=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:m,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:d}}function n(a,l,c){let h=l.array,d=l.updateRanges;if(i.bindBuffer(c,a),d.length===0)i.bufferSubData(c,0,h);else{d.sort((m,p)=>m.start-p.start);let u=0;for(let m=1;m<d.length;m++){let p=d[u],x=d[m];x.start<=p.start+p.count+1?p.count=Math.max(p.count,x.start+x.count-p.start):(++u,d[u]=x)}d.length=u+1;for(let m=0,p=d.length;m<p;m++){let x=d[m];i.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(i.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var tx=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,ex=`#ifdef USE_ALPHAHASH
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
#endif`,nx=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,ix=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,sx=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,rx=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,ox=`#ifdef USE_AOMAP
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
#endif`,ax=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,lx=`#ifdef USE_BATCHING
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
#endif`,cx=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,hx=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,ux=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,dx=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,fx=`#ifdef USE_IRIDESCENCE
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
#endif`,px=`#ifdef USE_BUMPMAP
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
#endif`,mx=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,gx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,xx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,_x=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,yx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Mx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,vx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,bx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Sx=`#define PI 3.141592653589793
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
} // validated`,Ex=`vec3 transformedNormal = objectNormal;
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
#endif`,wx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Tx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Ax=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Rx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Cx="gl_FragColor = linearToOutputTexel( gl_FragColor );",Ix=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Px=`#ifdef USE_ENVMAP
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
#endif`,Lx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Dx=`#ifdef USE_ENVMAP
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
#endif`,Nx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Ux=`#ifdef USE_ENVMAP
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
#endif`,Fx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Bx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Ox=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,zx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Hx=`#ifdef USE_GRADIENTMAP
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
}`,kx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Gx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Vx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Wx=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Xx=`#ifdef USE_ENVMAP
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
#endif`,qx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Yx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,$x=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Zx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Jx=`PhysicalMaterial material;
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
#endif`,Kx=`uniform sampler2D dfgLUT;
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
}`,jx=`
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
#endif`,Qx=`#if defined( RE_IndirectDiffuse )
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
#endif`,t_=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,e_=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,n_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,i_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,s_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,r_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,o_=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,a_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,l_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,c_=`#if defined( USE_POINTS_UV )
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
#endif`,h_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,u_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,d_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,f_=`#if defined( USE_MORPHCOLORS )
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
#endif`,p_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,m_=`#ifdef USE_MORPHTARGETS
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
#endif`,g_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,x_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,__=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,y_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,M_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,v_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,b_=`#ifdef USE_NORMALMAP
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
#endif`,S_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,E_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,w_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,T_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,A_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,R_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,C_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,I_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,P_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,L_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,D_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,N_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,U_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,F_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,B_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,O_=`float getShadowMask() {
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
}`,z_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,H_=`#ifdef USE_SKINNING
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
#endif`,k_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,G_=`#ifdef USE_SKINNING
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
#endif`,V_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,W_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,X_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,q_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Y_=`#ifdef USE_TRANSMISSION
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
#endif`,$_=`#ifdef USE_TRANSMISSION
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
#endif`,Z_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,J_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,K_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,j_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Q_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,ty=`uniform sampler2D t2D;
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
}`,ey=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ny=`uniform float backgroundBlurriness;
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
}`,iy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,sy=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ry=`#include <common>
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
}`,oy=`#if DEPTH_PACKING == 3200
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
}`,ay=`#define DISTANCE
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
}`,ly=`#define DISTANCE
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
}`,cy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,hy=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,uy=`uniform float scale;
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
}`,dy=`uniform vec3 diffuse;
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
}`,fy=`#include <common>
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
}`,py=`uniform vec3 diffuse;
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
}`,my=`#define LAMBERT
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
}`,gy=`#define LAMBERT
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
}`,xy=`#define MATCAP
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
}`,_y=`#define MATCAP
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
}`,yy=`#define NORMAL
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
}`,My=`#define NORMAL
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
}`,vy=`#define PHONG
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
}`,by=`#define PHONG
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
}`,Sy=`#define STANDARD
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
}`,Ey=`#define STANDARD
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
}`,wy=`#define TOON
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
}`,Ty=`#define TOON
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
}`,Ay=`uniform float size;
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
}`,Ry=`uniform vec3 diffuse;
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
}`,Cy=`#include <common>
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
}`,Iy=`uniform vec3 color;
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
}`,Py=`uniform float rotation;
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
}`,Ly=`uniform vec3 diffuse;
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
}`,ue={alphahash_fragment:tx,alphahash_pars_fragment:ex,alphamap_fragment:nx,alphamap_pars_fragment:ix,alphatest_fragment:sx,alphatest_pars_fragment:rx,aomap_fragment:ox,aomap_pars_fragment:ax,batching_pars_vertex:lx,batching_vertex:cx,begin_vertex:hx,beginnormal_vertex:ux,bsdfs:dx,iridescence_fragment:fx,bumpmap_pars_fragment:px,clipping_planes_fragment:mx,clipping_planes_pars_fragment:gx,clipping_planes_pars_vertex:xx,clipping_planes_vertex:_x,color_fragment:yx,color_pars_fragment:Mx,color_pars_vertex:vx,color_vertex:bx,common:Sx,defaultnormal_vertex:Ex,displacementmap_pars_vertex:wx,displacementmap_vertex:Tx,emissivemap_fragment:Ax,emissivemap_pars_fragment:Rx,colorspace_fragment:Cx,colorspace_pars_fragment:Ix,envmap_fragment:Px,envmap_common_pars_fragment:Lx,envmap_pars_fragment:Dx,envmap_pars_vertex:Nx,envmap_physical_pars_fragment:Xx,envmap_vertex:Ux,fog_vertex:Fx,fog_pars_vertex:Bx,fog_fragment:Ox,fog_pars_fragment:zx,gradientmap_pars_fragment:Hx,lightmap_pars_fragment:kx,lights_lambert_fragment:Gx,lights_lambert_pars_fragment:Vx,lights_pars_begin:Wx,lights_toon_fragment:qx,lights_toon_pars_fragment:Yx,lights_phong_fragment:$x,lights_phong_pars_fragment:Zx,lights_physical_fragment:Jx,lights_physical_pars_fragment:Kx,lights_fragment_begin:jx,lights_fragment_maps:Qx,lights_fragment_end:t_,lightprobes_pars_fragment:e_,logdepthbuf_fragment:n_,logdepthbuf_pars_fragment:i_,logdepthbuf_pars_vertex:s_,logdepthbuf_vertex:r_,map_fragment:o_,map_pars_fragment:a_,map_particle_fragment:l_,map_particle_pars_fragment:c_,metalnessmap_fragment:h_,metalnessmap_pars_fragment:u_,morphinstance_vertex:d_,morphcolor_vertex:f_,morphnormal_vertex:p_,morphtarget_pars_vertex:m_,morphtarget_vertex:g_,normal_fragment_begin:x_,normal_fragment_maps:__,normal_pars_fragment:y_,normal_pars_vertex:M_,normal_vertex:v_,normalmap_pars_fragment:b_,clearcoat_normal_fragment_begin:S_,clearcoat_normal_fragment_maps:E_,clearcoat_pars_fragment:w_,iridescence_pars_fragment:T_,opaque_fragment:A_,packing:R_,premultiplied_alpha_fragment:C_,project_vertex:I_,dithering_fragment:P_,dithering_pars_fragment:L_,roughnessmap_fragment:D_,roughnessmap_pars_fragment:N_,shadowmap_pars_fragment:U_,shadowmap_pars_vertex:F_,shadowmap_vertex:B_,shadowmask_pars_fragment:O_,skinbase_vertex:z_,skinning_pars_vertex:H_,skinning_vertex:k_,skinnormal_vertex:G_,specularmap_fragment:V_,specularmap_pars_fragment:W_,tonemapping_fragment:X_,tonemapping_pars_fragment:q_,transmission_fragment:Y_,transmission_pars_fragment:$_,uv_pars_fragment:Z_,uv_pars_vertex:J_,uv_vertex:K_,worldpos_vertex:j_,background_vert:Q_,background_frag:ty,backgroundCube_vert:ey,backgroundCube_frag:ny,cube_vert:iy,cube_frag:sy,depth_vert:ry,depth_frag:oy,distance_vert:ay,distance_frag:ly,equirect_vert:cy,equirect_frag:hy,linedashed_vert:uy,linedashed_frag:dy,meshbasic_vert:fy,meshbasic_frag:py,meshlambert_vert:my,meshlambert_frag:gy,meshmatcap_vert:xy,meshmatcap_frag:_y,meshnormal_vert:yy,meshnormal_frag:My,meshphong_vert:vy,meshphong_frag:by,meshphysical_vert:Sy,meshphysical_frag:Ey,meshtoon_vert:wy,meshtoon_frag:Ty,points_vert:Ay,points_frag:Ry,shadow_vert:Cy,shadow_frag:Iy,sprite_vert:Py,sprite_frag:Ly},Ct={common:{diffuse:{value:new mt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new jt},alphaMap:{value:null},alphaMapTransform:{value:new jt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new jt}},envmap:{envMap:{value:null},envMapRotation:{value:new jt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new jt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new jt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new jt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new jt},normalScale:{value:new yt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new jt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new jt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new jt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new jt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new mt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new mt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new jt},alphaTest:{value:0},uvTransform:{value:new jt}},sprite:{diffuse:{value:new mt(16777215)},opacity:{value:1},center:{value:new yt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new jt},alphaMap:{value:null},alphaMapTransform:{value:new jt},alphaTest:{value:0}}},Vi={basic:{uniforms:Pn([Ct.common,Ct.specularmap,Ct.envmap,Ct.aomap,Ct.lightmap,Ct.fog]),vertexShader:ue.meshbasic_vert,fragmentShader:ue.meshbasic_frag},lambert:{uniforms:Pn([Ct.common,Ct.specularmap,Ct.envmap,Ct.aomap,Ct.lightmap,Ct.emissivemap,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.fog,Ct.lights,{emissive:{value:new mt(0)},envMapIntensity:{value:1}}]),vertexShader:ue.meshlambert_vert,fragmentShader:ue.meshlambert_frag},phong:{uniforms:Pn([Ct.common,Ct.specularmap,Ct.envmap,Ct.aomap,Ct.lightmap,Ct.emissivemap,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.fog,Ct.lights,{emissive:{value:new mt(0)},specular:{value:new mt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ue.meshphong_vert,fragmentShader:ue.meshphong_frag},standard:{uniforms:Pn([Ct.common,Ct.envmap,Ct.aomap,Ct.lightmap,Ct.emissivemap,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.roughnessmap,Ct.metalnessmap,Ct.fog,Ct.lights,{emissive:{value:new mt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ue.meshphysical_vert,fragmentShader:ue.meshphysical_frag},toon:{uniforms:Pn([Ct.common,Ct.aomap,Ct.lightmap,Ct.emissivemap,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.gradientmap,Ct.fog,Ct.lights,{emissive:{value:new mt(0)}}]),vertexShader:ue.meshtoon_vert,fragmentShader:ue.meshtoon_frag},matcap:{uniforms:Pn([Ct.common,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.fog,{matcap:{value:null}}]),vertexShader:ue.meshmatcap_vert,fragmentShader:ue.meshmatcap_frag},points:{uniforms:Pn([Ct.points,Ct.fog]),vertexShader:ue.points_vert,fragmentShader:ue.points_frag},dashed:{uniforms:Pn([Ct.common,Ct.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ue.linedashed_vert,fragmentShader:ue.linedashed_frag},depth:{uniforms:Pn([Ct.common,Ct.displacementmap]),vertexShader:ue.depth_vert,fragmentShader:ue.depth_frag},normal:{uniforms:Pn([Ct.common,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,{opacity:{value:1}}]),vertexShader:ue.meshnormal_vert,fragmentShader:ue.meshnormal_frag},sprite:{uniforms:Pn([Ct.sprite,Ct.fog]),vertexShader:ue.sprite_vert,fragmentShader:ue.sprite_frag},background:{uniforms:{uvTransform:{value:new jt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ue.background_vert,fragmentShader:ue.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new jt}},vertexShader:ue.backgroundCube_vert,fragmentShader:ue.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ue.cube_vert,fragmentShader:ue.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ue.equirect_vert,fragmentShader:ue.equirect_frag},distance:{uniforms:Pn([Ct.common,Ct.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ue.distance_vert,fragmentShader:ue.distance_frag},shadow:{uniforms:Pn([Ct.lights,Ct.fog,{color:{value:new mt(0)},opacity:{value:1}}]),vertexShader:ue.shadow_vert,fragmentShader:ue.shadow_frag}};Vi.physical={uniforms:Pn([Vi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new jt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new jt},clearcoatNormalScale:{value:new yt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new jt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new jt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new jt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new jt},sheen:{value:0},sheenColor:{value:new mt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new jt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new jt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new jt},transmissionSamplerSize:{value:new yt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new jt},attenuationDistance:{value:0},attenuationColor:{value:new mt(0)},specularColor:{value:new mt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new jt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new jt},anisotropyVector:{value:new yt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new jt}}]),vertexShader:ue.meshphysical_vert,fragmentShader:ue.meshphysical_frag};var Hc={r:0,b:0,g:0},Dy=new Qt,i0=new jt;i0.set(-1,0,0,0,1,0,0,0,1);function Ny(i,t,e,n,s,r){let o=new mt(0),a=s===!0?0:1,l,c,h=null,d=0,u=null;function m(y){let v=y.isScene===!0?y.background:null;if(v&&v.isTexture){let M=y.backgroundBlurriness>0;v=t.get(v,M)}return v}function p(y){let v=!1,M=m(y);M===null?f(o,a):M&&M.isColor&&(f(M,1),v=!0);let S=i.xr.getEnvironmentBlendMode();S==="additive"?e.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||v)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function x(y,v){let M=m(v);M&&M.isCubeTexture?(c===void 0&&(c=new Gt(new ot(1,1,1),new Hi({name:"BackgroundCubeMaterial",uniforms:hr(Vi.backgroundCube.uniforms),vertexShader:Vi.backgroundCube.vertexShader,fragmentShader:Vi.backgroundCube.fragmentShader,side:En,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(S,T,_){this.matrixWorld.copyPosition(_.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=M,c.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Dy.makeRotationFromEuler(v.backgroundRotation)).transpose(),M.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(i0),c.material.toneMapped=be.getTransfer(M.colorSpace)!==Ne,(h!==M||d!==M.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=M,d=M.version,u=i.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null)):M&&M.isTexture&&(l===void 0&&(l=new Gt(new os(2,2),new Hi({name:"BackgroundMaterial",uniforms:hr(Vi.background.uniforms),vertexShader:Vi.background.vertexShader,fragmentShader:Vi.background.fragmentShader,side:Ns,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=M,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.toneMapped=be.getTransfer(M.colorSpace)!==Ne,M.matrixAutoUpdate===!0&&M.updateMatrix(),l.material.uniforms.uvTransform.value.copy(M.matrix),(h!==M||d!==M.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,h=M,d=M.version,u=i.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function f(y,v){y.getRGB(Hc,Yu(i)),e.buffers.color.setClear(Hc.r,Hc.g,Hc.b,v,r)}function g(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(y,v=1){o.set(y),a=v,f(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(y){a=y,f(o,a)},render:p,addToRenderList:x,dispose:g}}function Uy(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,o=!1;function a(A,N,G,D,L){let k=!1,U=d(A,D,G,N);r!==U&&(r=U,c(r.object)),k=m(A,D,G,L),k&&p(A,D,G,L),L!==null&&t.update(L,i.ELEMENT_ARRAY_BUFFER),(k||o)&&(o=!1,M(A,N,G,D),L!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(L).buffer))}function l(){return i.createVertexArray()}function c(A){return i.bindVertexArray(A)}function h(A){return i.deleteVertexArray(A)}function d(A,N,G,D){let L=D.wireframe===!0,k=n[N.id];k===void 0&&(k={},n[N.id]=k);let U=A.isInstancedMesh===!0?A.id:0,W=k[U];W===void 0&&(W={},k[U]=W);let F=W[G.id];F===void 0&&(F={},W[G.id]=F);let V=F[L];return V===void 0&&(V=u(l()),F[L]=V),V}function u(A){let N=[],G=[],D=[];for(let L=0;L<e;L++)N[L]=0,G[L]=0,D[L]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:G,attributeDivisors:D,object:A,attributes:{},index:null}}function m(A,N,G,D){let L=r.attributes,k=N.attributes,U=0,W=G.getAttributes();for(let F in W)if(W[F].location>=0){let X=L[F],K=k[F];if(K===void 0&&(F==="instanceMatrix"&&A.instanceMatrix&&(K=A.instanceMatrix),F==="instanceColor"&&A.instanceColor&&(K=A.instanceColor)),X===void 0||X.attribute!==K||K&&X.data!==K.data)return!0;U++}return r.attributesNum!==U||r.index!==D}function p(A,N,G,D){let L={},k=N.attributes,U=0,W=G.getAttributes();for(let F in W)if(W[F].location>=0){let X=k[F];X===void 0&&(F==="instanceMatrix"&&A.instanceMatrix&&(X=A.instanceMatrix),F==="instanceColor"&&A.instanceColor&&(X=A.instanceColor));let K={};K.attribute=X,X&&X.data&&(K.data=X.data),L[F]=K,U++}r.attributes=L,r.attributesNum=U,r.index=D}function x(){let A=r.newAttributes;for(let N=0,G=A.length;N<G;N++)A[N]=0}function f(A){g(A,0)}function g(A,N){let G=r.newAttributes,D=r.enabledAttributes,L=r.attributeDivisors;G[A]=1,D[A]===0&&(i.enableVertexAttribArray(A),D[A]=1),L[A]!==N&&(i.vertexAttribDivisor(A,N),L[A]=N)}function y(){let A=r.newAttributes,N=r.enabledAttributes;for(let G=0,D=N.length;G<D;G++)N[G]!==A[G]&&(i.disableVertexAttribArray(G),N[G]=0)}function v(A,N,G,D,L,k,U){U===!0?i.vertexAttribIPointer(A,N,G,L,k):i.vertexAttribPointer(A,N,G,D,L,k)}function M(A,N,G,D){x();let L=D.attributes,k=G.getAttributes(),U=N.defaultAttributeValues;for(let W in k){let F=k[W];if(F.location>=0){let V=L[W];if(V===void 0&&(W==="instanceMatrix"&&A.instanceMatrix&&(V=A.instanceMatrix),W==="instanceColor"&&A.instanceColor&&(V=A.instanceColor)),V!==void 0){let X=V.normalized,K=V.itemSize,Y=t.get(V);if(Y===void 0)continue;let z=Y.buffer,it=Y.type,ht=Y.bytesPerElement,It=it===i.INT||it===i.UNSIGNED_INT||V.gpuType===ic;if(V.isInterleavedBufferAttribute){let ut=V.data,Ut=ut.isInterleavedBuffer===!0?ut.stride:ut.itemSize,Ae=V.offset;if(ut.isInstancedInterleavedBuffer||ut.isInstancedBufferAttribute){for(let Vt=0;Vt<F.locationSize;Vt++)g(F.location+Vt,ut.meshPerAttribute);A.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=ut.meshPerAttribute*ut.count)}else for(let Vt=0;Vt<F.locationSize;Vt++)f(F.location+Vt);i.bindBuffer(i.ARRAY_BUFFER,z);for(let Vt=0;Vt<F.locationSize;Vt++)v(F.location+Vt,K/F.locationSize,it,X,Ut*ht,(Ae+K/F.locationSize*Vt)*ht,It)}else{if(V.isInstancedBufferAttribute){for(let ut=0;ut<F.locationSize;ut++)g(F.location+ut,V.meshPerAttribute);A.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=V.meshPerAttribute*V.count)}else for(let ut=0;ut<F.locationSize;ut++)f(F.location+ut);i.bindBuffer(i.ARRAY_BUFFER,z);for(let ut=0;ut<F.locationSize;ut++)v(F.location+ut,K/F.locationSize,it,X,K*ht,K/F.locationSize*ut*ht,It)}}else if(U!==void 0){let X=U[W];if(X!==void 0)switch(X.length){case 2:i.vertexAttrib2fv(F.location,X);break;case 3:i.vertexAttrib3fv(F.location,X);break;case 4:i.vertexAttrib4fv(F.location,X);break;default:i.vertexAttrib1fv(F.location,X)}}}}y()}function S(){R();for(let A in n){let N=n[A];for(let G in N){let D=N[G];for(let L in D){let k=D[L];for(let U in k)h(k[U].object),delete k[U];delete D[L]}}delete n[A]}}function T(A){if(n[A.id]===void 0)return;let N=n[A.id];for(let G in N){let D=N[G];for(let L in D){let k=D[L];for(let U in k)h(k[U].object),delete k[U];delete D[L]}}delete n[A.id]}function _(A){for(let N in n){let G=n[N];for(let D in G){let L=G[D];if(L[A.id]===void 0)continue;let k=L[A.id];for(let U in k)h(k[U].object),delete k[U];delete L[A.id]}}}function b(A){for(let N in n){let G=n[N],D=A.isInstancedMesh===!0?A.id:0,L=G[D];if(L!==void 0){for(let k in L){let U=L[k];for(let W in U)h(U[W].object),delete U[W];delete L[k]}delete G[D],Object.keys(G).length===0&&delete n[N]}}}function R(){I(),o=!0,r!==s&&(r=s,c(r.object))}function I(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:R,resetDefaultState:I,dispose:S,releaseStatesOfGeometry:T,releaseStatesOfObject:b,releaseStatesOfProgram:_,initAttributes:x,enableAttribute:f,disableUnusedAttributes:y}}function Fy(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function o(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function a(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let u=0;for(let m=0;m<h;m++)u+=c[m];e.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function By(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let _=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(_){return!(_!==Ai&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(_){let b=_===Ti&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(_!==Zn&&_!==hi&&!b&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(_){if(_==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&($t("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&d===!1;e.reversedDepthBuffer===!0&&d===!1&&$t("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&d===!0&&$t("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let m=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),f=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),v=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),S=i.getParameter(i.MAX_SAMPLES),T=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:m,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:f,maxAttributes:g,maxVertexUniforms:y,maxVaryings:v,maxFragmentUniforms:M,maxSamples:S,samples:T}}function Oy(i){let t=this,e=null,n=0,s=!1,r=!1,o=new Si,a=new jt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let m=d.length!==0||u||n!==0||s;return s=u,n=d.length,m},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){e=h(d,u,0)},this.setState=function(d,u,m){let p=d.clippingPlanes,x=d.clipIntersection,f=d.clipShadows,g=i.get(d);if(!s||p===null||p.length===0||r&&!f)r?h(null):c();else{let y=r?0:n,v=y*4,M=g.clippingState||null;l.value=M,M=h(p,u,v,m);for(let S=0;S!==v;++S)M[S]=e[S];g.clippingState=M,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(d,u,m,p){let x=d!==null?d.length:0,f=null;if(x!==0){if(f=l.value,p!==!0||f===null){let g=m+x*4,y=u.matrixWorldInverse;a.getNormalMatrix(y),(f===null||f.length<g)&&(f=new Float32Array(g));for(let v=0,M=m;v!==x;++v,M+=4)o.copy(d[v]).applyMatrix4(y,a),o.normal.toArray(f,M),f[M+3]=o.constant}l.value=f,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,f}}var wa=class extends ii{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new $o(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ot(5,5,5),r=new Hi({name:"CubemapFromEquirect",uniforms:hr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:En,blending:or});r.uniforms.tEquirect.value=e;let o=new Gt(s,r),a=e.minFilter;return e.minFilter===as&&(e.minFilter=kn),new io(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},Up=256,zy=3,Hy=20,s0=256,r0=16,ky=3,Gy=new P,Vy=new mt,Gc=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new io(1,10,null),this._boxMesh=new Gt(new ot(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=Gy}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,u=l.autoClearColor,m=l.autoClearDepth,p=l.autoClearStencil,x=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(t.background=l.getClearColor(Vy));let f=new io(n,s,h);return f.position.copy(a),f.update(l,t),l.autoClear=d,l.autoClearColor=u,l.autoClearDepth=m,l.autoClearStencil=p,t.background=x,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Op(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Bp(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Up,Tp(t))}_fromTexture(t,e){t.mapping===lr||t.mapping===oo?this._setSize(t.image.length===0?Up:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Fp(t,!1,!1),n=Math.log2(t)-zy;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Fp(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===lr||t.mapping===oo?(this._cubemapMaterial===null&&(this._cubemapMaterial=Op()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Bp()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Wy(),this._integrationMaterial=Xy());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/r0);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-ky)r.roughness.value=a,this._renderCube(t,o,this._integrationMaterial);else{let l=a>0?Math.log2(e)+.5*Math.log2(6/(s0*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._renderCube(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=qy());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(t,0,n),s.envMap.value=t.texture,this._renderCube(r,0,n)}};function Fp(i,t,e){return new wa(i,{minFilter:as,generateMipmaps:t,type:Ti,colorSpace:Uo,depthBuffer:e})}function Ta(i,t,e){return new Hi({name:i,uniforms:t,vertexShader:ue.cube_vert,fragmentShader:e,side:En,blending:or,depthTest:!1,depthWrite:!1})}function Wy(){return Ta("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${s0}u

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
	`)}function Xy(){return Ta("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:r0}},`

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
	`)}function qy(){return Ta("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Hy}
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
	`)}function Bp(){return Ta("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Op(){return Ta("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Yy(i){let t=new WeakMap,e=new WeakMap,n=null;function s(u,m=!1){return u==null?null:m?o(u):r(u)}function r(u){if(u&&u.isTexture){let m=u.mapping;if(m===tc||m===ec)if(t.has(u)){let p=t.get(u).texture;return a(p,u.mapping)}else{let p=u.image;if(p&&p.height>0){let x=new wa(p.height);return x.fromEquirectangularTexture(i,u),t.set(u,x),u.addEventListener("dispose",c),a(x.texture,u.mapping)}else return null}}return u}function o(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let m=u.mapping,p=m===tc||m===ec,x=m===lr||m===oo;if(p||x){let f=e.get(u),g=f!==void 0?f.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==g)return n===null&&(n=new Gc(i)),f=p?n.fromEquirectangular(u,f):n.fromCubemap(u,f),f.texture.pmremVersion=u.pmremVersion,e.set(u,f),f.texture;if(f!==void 0)return f.texture;{let y=u.image;return p&&y&&y.height>0||x&&y&&l(y)?(n===null&&(n=new Gc(i)),f=p?n.fromEquirectangular(u):n.fromCubemap(u),f.texture.pmremVersion=u.pmremVersion,e.set(u,f),u.addEventListener("dispose",h),f.texture):null}}}return u}function a(u,m){return m===tc?u.mapping=lr:m===ec&&(u.mapping=oo),u}function l(u){let m=0,p=6;for(let x=0;x<p;x++)u[x]!==void 0&&m++;return m===p}function c(u){let m=u.target;m.removeEventListener("dispose",c);let p=t.get(m);p!==void 0&&(t.delete(m),p.dispose())}function h(u){let m=u.target;m.removeEventListener("dispose",h);let p=e.get(m);p!==void 0&&(e.delete(m),p.dispose())}function d(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:d}}function $y(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Po("WebGLRenderer: "+n+" extension not supported."),s}}}function Zy(i,t,e,n){let s={},r=new WeakMap,o=new FinalizationRegistry(p=>delete s[p]);function a(p){l(p.target)}function l(p){p.index!==null&&t.remove(p.index);for(let f in p.attributes)t.remove(p.attributes[f]);p.removeEventListener("dispose",a),delete s[p.id],o.unregister(p);let x=r.get(p);x&&(t.remove(x),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function c(p,x){return s[x.id]!==void 0||(x.addEventListener("dispose",a),s[x.id]=new WeakRef(x),o.register(x,x.id,x),e.memory.geometries++),x}function h(p){let x=p.attributes;for(let f in x)t.update(x[f],i.ARRAY_BUFFER)}function d(p){let x=p.index,f=p.attributes.position,g=0;if(f===void 0)return;let y=x!==null?x.array.length:f.array.length/3-1,v=f.count>=65535?Wo:Vo,M=new v(Math.ceil(y/3)*6,1),S=M.array;if(x!==null){let _=x.array;g=x.version;for(let b=0,R=0;b<y;b+=3){let I=_[b+0],A=_[b+1],N=_[b+2];S[R++]=I,S[R++]=A,S[R++]=A,S[R++]=N,S[R++]=N,S[R++]=I}}else{g=f.version;for(let _=0,b=0;_<y;_+=3){let R=_+0,I=_+1,A=_+2;S[b++]=R,S[b++]=I,S[b++]=I,S[b++]=A,S[b++]=A,S[b++]=R}}M.version=g;let T=r.get(p);T&&t.remove(T),r.set(p,M)}function u(p){let x=r.get(p);if(x){let f=p.index;f!==null&&x.version<f.version&&d(p)}else d(p);return r.get(p)}function m(){for(let p in s){let x=s[p].deref();x!==void 0&&l(x)}}return{get:c,update:h,getWireframeAttribute:u,dispose:m}}function Jy(i,t,e){let n;function s(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function l(d,u){i.drawElements(n,u,r,d*o),e.update(u,n,1)}function c(d,u,m){m!==0&&(i.drawElementsInstanced(n,u,r,d*o,m),e.update(u,n,m))}function h(d,u,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,d,0,m);let x=0;for(let f=0;f<m;f++)x+=u[f];e.update(x,n,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function Ky(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:Jt("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function jy(i,t,e){let n=new WeakMap,s=new Je;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=h!==void 0?h.length:0,u=n.get(a);if(u===void 0||u.count!==d){let R=function(){_.dispose(),n.delete(a),a.removeEventListener("dispose",R)};u!==void 0&&u.texture.dispose();let m=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,f=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],y=a.morphAttributes.color||[],v=0;m===!0&&(v=1),p===!0&&(v=2),x===!0&&(v=3);let M=a.attributes.position.count*v,S=1;M>t.maxTextureSize&&(S=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let T=new Float32Array(M*S*4*d),_=new zo(T,M,S,d);_.type=hi,_.needsUpdate=!0;let b=v*4;for(let I=0;I<d;I++){let A=f[I],N=g[I],G=y[I],D=M*S*4*I;for(let L=0;L<A.count;L++){let k=L*b;m===!0&&(s.fromBufferAttribute(A,L),T[D+k+0]=s.x,T[D+k+1]=s.y,T[D+k+2]=s.z,T[D+k+3]=0),p===!0&&(s.fromBufferAttribute(N,L),T[D+k+4]=s.x,T[D+k+5]=s.y,T[D+k+6]=s.z,T[D+k+7]=0),x===!0&&(s.fromBufferAttribute(G,L),T[D+k+8]=s.x,T[D+k+9]=s.y,T[D+k+10]=s.z,T[D+k+11]=G.itemSize===4?s.w:1)}}u={count:d,texture:_,size:new yt(M,S)},n.set(a,u),a.addEventListener("dispose",R)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let m=0;for(let x=0;x<c.length;x++)m+=c[x];let p=a.morphTargetsRelative?1:1-m;l.getUniforms().setValue(i,"morphTargetBaseInfluence",p),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function Qy(i,t,e,n,s){let r=new WeakMap;function o(c){let h=s.render.frame,d=c.geometry,u=t.get(c,d);if(r.get(u)!==h&&(t.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let m=c.skeleton;r.get(m)!==h&&(m.update(),r.set(m,h))}return u}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:o,dispose:a}}var tM={[Tu]:"LINEAR_TONE_MAPPING",[Au]:"REINHARD_TONE_MAPPING",[Ru]:"CINEON_TONE_MAPPING",[pa]:"ACES_FILMIC_TONE_MAPPING",[Iu]:"AGX_TONE_MAPPING",[Pu]:"NEUTRAL_TONE_MAPPING",[Cu]:"CUSTOM_TONE_MAPPING"};function eM(i,t,e,n,s,r){let o=new ii(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new Oe;h.setAttribute("position",new oe([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new oe([0,2,0,0,2,0],2));let d=new zl({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new Gt(h,d),m=new ua(-1,1,1,-1,0,1),p=null,x=null,f=!1,g,y=null,v=[],M=!1;this.setSize=function(S,T){o.setSize(S,T),a!==null&&a.setSize(S,T),l!==null&&l.setSize(S,T);for(let _=0;_<v.length;_++){let b=v[_];b.setSize&&b.setSize(S,T)}},this.setEffects=function(S){v=S,M=v.length>0&&v[0].isRenderPass===!0;let T=o.width,_=o.height;v.length>0&&a===null&&(a=new ii(T,_,{type:Ti,depthBuffer:!1,stencilBuffer:!1}),l=new ii(T,_,{type:Ti,depthBuffer:!1,stencilBuffer:!1}));let b=s===!0&&v.some(R=>R.needsDepthTexture===!0);b!==(o.depthTexture!==null)&&(b===!0&&c===null&&(c=new rs(T,_),r===!0&&(c.format=ls,c.type=cr)),o.dispose(),o.depthTexture=b?c:null,o.resolveDepthBuffer=b,o.storeMultisampledDepthBuffer=b);for(let R=0;R<v.length;R++){let I=v[R];I.setSize&&I.setSize(T,_),b&&I.needsDepthTexture===!0&&I.setDepthTexture&&I.setDepthTexture(c)}},this.begin=function(S,T){if(f||S.toneMapping===ki&&v.length===0)return!1;if(y=T,T!==null){let _=T.width,b=T.height;(o.width!==_||o.height!==b)&&this.setSize(_,b)}return M===!1&&S.setRenderTarget(o),g=S.toneMapping,S.toneMapping=ki,!0},this.hasRenderPass=function(){return M},this.end=function(S,T){S.toneMapping=g,f=!0;let _=o,b=a;for(let R=0;R<v.length;R++){let I=v[R];I.enabled!==!1&&(I.render(S,b,_,T),I.needsSwap!==!1&&(_=b,b=b===a?l:a))}if(p!==S.outputColorSpace||x!==S.toneMapping){p=S.outputColorSpace,x=S.toneMapping,d.defines={},be.getTransfer(p)===Ne&&(d.defines.SRGB_TRANSFER="");let R=tM[x];R&&(d.defines[R]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=_.texture,S.setRenderTarget(y),S.render(u,m),y=null,f=!1},this.isCompositing=function(){return f},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),h.dispose(),d.dispose()}}var o0=new Gn,a0=new rs(1,1),l0=new Zo(1),c0=new zo,h0=new Ll,u0=new $o,zp=[],Hp=[],kp=new Float32Array(16),Gp=new Float32Array(9),Vp=new Float32Array(4);function ho(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=zp[s];if(r===void 0&&(r=new Float32Array(s),zp[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function dn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function fn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Wc(i,t){let e=Hp[t];e===void 0&&(e=new Int32Array(t),Hp[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function nM(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function iM(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(dn(e,t))return;i.uniform2fv(this.addr,t),fn(e,t)}}function sM(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(dn(e,t))return;i.uniform3fv(this.addr,t),fn(e,t)}}function rM(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(dn(e,t))return;i.uniform4fv(this.addr,t),fn(e,t)}}function oM(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(dn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),fn(e,t)}else{if(dn(e,n))return;Vp.set(n),i.uniformMatrix2fv(this.addr,!1,Vp),fn(e,n)}}function aM(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(dn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),fn(e,t)}else{if(dn(e,n))return;Gp.set(n),i.uniformMatrix3fv(this.addr,!1,Gp),fn(e,n)}}function lM(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(dn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),fn(e,t)}else{if(dn(e,n))return;kp.set(n),i.uniformMatrix4fv(this.addr,!1,kp),fn(e,n)}}function cM(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function hM(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(dn(e,t))return;i.uniform2iv(this.addr,t),fn(e,t)}}function uM(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(dn(e,t))return;i.uniform3iv(this.addr,t),fn(e,t)}}function dM(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(dn(e,t))return;i.uniform4iv(this.addr,t),fn(e,t)}}function fM(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function pM(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(dn(e,t))return;i.uniform2uiv(this.addr,t),fn(e,t)}}function mM(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(dn(e,t))return;i.uniform3uiv(this.addr,t),fn(e,t)}}function gM(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(dn(e,t))return;i.uniform4uiv(this.addr,t),fn(e,t)}}function Xc(i){return i.version===0&&(i.compareFunction=ku,i.needsUpdate=!0),i}function xM(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Xc(a0):r=o0,e.setTexture2D(t||r,s)}function _M(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||h0,s)}function yM(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Xc(l0):r=u0,e.setTextureCube(t||r,s)}function MM(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||c0,s)}function vM(i){switch(i){case 5126:return nM;case 35664:return iM;case 35665:return sM;case 35666:return rM;case 35674:return oM;case 35675:return aM;case 35676:return lM;case 5124:case 35670:return cM;case 35667:case 35671:return hM;case 35668:case 35672:return uM;case 35669:case 35673:return dM;case 5125:return fM;case 36294:return pM;case 36295:return mM;case 36296:return gM;case 35678:case 36198:case 36298:case 36306:case 35682:return xM;case 35679:case 36299:case 36307:return _M;case 35680:case 36300:case 36308:case 36293:return yM;case 36289:case 36303:case 36311:case 36292:return MM}}function bM(i,t){i.uniform1fv(this.addr,t)}function SM(i,t){let e=ho(t,this.size,2);i.uniform2fv(this.addr,e)}function EM(i,t){let e=ho(t,this.size,3);i.uniform3fv(this.addr,e)}function wM(i,t){let e=ho(t,this.size,4);i.uniform4fv(this.addr,e)}function TM(i,t){let e=ho(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function AM(i,t){let e=ho(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function RM(i,t){let e=ho(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function CM(i,t){i.uniform1iv(this.addr,t)}function IM(i,t){i.uniform2iv(this.addr,t)}function PM(i,t){i.uniform3iv(this.addr,t)}function LM(i,t){i.uniform4iv(this.addr,t)}function DM(i,t){i.uniform1uiv(this.addr,t)}function NM(i,t){i.uniform2uiv(this.addr,t)}function UM(i,t){i.uniform3uiv(this.addr,t)}function FM(i,t){i.uniform4uiv(this.addr,t)}function BM(i,t,e){let n=this.cache,s=t.length,r=Wc(e,s);dn(n,r)||(i.uniform1iv(this.addr,r),fn(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=Xc(a0):o=o0;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function OM(i,t,e){let n=this.cache,s=t.length,r=Wc(e,s);dn(n,r)||(i.uniform1iv(this.addr,r),fn(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||h0,r[o])}function zM(i,t,e){let n=this.cache,s=t.length,r=Wc(e,s);dn(n,r)||(i.uniform1iv(this.addr,r),fn(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=Xc(l0):o=u0;for(let a=0;a!==s;++a)e.setTextureCube(t[a]||o,r[a])}function HM(i,t,e){let n=this.cache,s=t.length,r=Wc(e,s);dn(n,r)||(i.uniform1iv(this.addr,r),fn(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||c0,r[o])}function kM(i){switch(i){case 5126:return bM;case 35664:return SM;case 35665:return EM;case 35666:return wM;case 35674:return TM;case 35675:return AM;case 35676:return RM;case 5124:case 35670:return CM;case 35667:case 35671:return IM;case 35668:case 35672:return PM;case 35669:case 35673:return LM;case 5125:return DM;case 36294:return NM;case 36295:return UM;case 36296:return FM;case 35678:case 36198:case 36298:case 36306:case 35682:return BM;case 35679:case 36299:case 36307:return OM;case 35680:case 36300:case 36308:case 36293:return zM;case 36289:case 36303:case 36311:case 36292:return HM}}var sd=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=vM(e.type)}},rd=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=kM(e.type)}},od=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},nd=/(\w+)(\])?(\[|\.)?/g;function Wp(i,t){i.seq.push(t),i.map[t.id]=t}function GM(i,t,e){let n=i.name,s=n.length;for(nd.lastIndex=0;;){let r=nd.exec(n),o=nd.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Wp(e,c===void 0?new sd(a,i,t):new rd(a,i,t));break}else{let d=e.map[a];d===void 0&&(d=new od(a),Wp(e,d)),e=d}}}var co=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);GM(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function Xp(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var VM=37297,WM=0;function XM(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var qp=new jt;function qM(i){be._getMatrix(qp,be.workingColorSpace,i);let t=`mat3( ${qp.elements.map(e=>e.toFixed(4))} )`;switch(be.getTransfer(i)){case Fo:return[t,"LinearTransferOETF"];case Ne:return[t,"sRGBTransferOETF"];default:return $t("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Yp(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+XM(i.getShaderSource(t),a)}else return r}function YM(i,t){let e=qM(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var $M={[Tu]:"Linear",[Au]:"Reinhard",[Ru]:"Cineon",[pa]:"ACESFilmic",[Iu]:"AgX",[Pu]:"Neutral",[Cu]:"Custom"};function ZM(i,t){let e=$M[t];return e===void 0?($t("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var kc=new P;function JM(){be.getLuminanceCoefficients(kc);let i=kc.x.toFixed(4),t=kc.y.toFixed(4),e=kc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function KM(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ea).join(`
`)}function jM(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function QM(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function Ea(i){return i!==""}function $p(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Zp(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var tv=/^[ \t]*#include +<([\w\d./]+)>/gm;function ad(i){return i.replace(tv,ev)}function ev(i,t){let e=ue[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return ad(e)}var nv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Jp(i){return i.replace(nv,iv)}function iv(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Kp(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var sv={[rr]:"SHADOWMAP_TYPE_PCF",[so]:"SHADOWMAP_TYPE_VSM"};function rv(i){return sv[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var ov={[oo]:"ENVMAP_MODE_REFRACTION"};function av(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":ov[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var lv={[fa]:"ENVMAP_BLENDING_MULTIPLY",[hp]:"ENVMAP_BLENDING_MIX",[up]:"ENVMAP_BLENDING_ADD"};function cv(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":lv[i.combine]||"ENVMAP_BLENDING_NONE"}function hv(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=rv(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=av(e),d=cv(e),u=KM(e),m=jM(r),p=s.createProgram(),x,f,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(Ea).join(`
`),x.length>0&&(x+=`
`),f=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(Ea).join(`
`),f.length>0&&(f+=`
`)):(x=[Kp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ea).join(`
`),f=[Kp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ki?"#define TONE_MAPPING":"",e.toneMapping!==ki?ue.tonemapping_pars_fragment:"",e.toneMapping!==ki?ZM("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ue.colorspace_pars_fragment,YM("linearToOutputTexel",e.outputColorSpace),JM(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ea).join(`
`)),o=ad(o),o=$p(o,e),o=Zp(o,e),a=ad(a),a=$p(a,e),a=Zp(a,e),o=Jp(o),a=Jp(a),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,x=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,f=["#define varying in",e.glslVersion===Vu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Vu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let y=g+x+o,v=g+f+a,M=Xp(s,s.VERTEX_SHADER,y),S=Xp(s,s.FRAGMENT_SHADER,v);s.attachShader(p,M),s.attachShader(p,S),e.index0AttributeName!==void 0?s.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function T(I){if(i.debug.checkShaderErrors){let A=s.getProgramInfoLog(p)||"",N=s.getShaderInfoLog(M)||"",G=s.getShaderInfoLog(S)||"",D=A.trim(),L=N.trim(),k=G.trim(),U=!0,W=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(U=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,M,S);else{let F=Yp(s,M,"vertex"),V=Yp(s,S,"fragment");Jt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+D+`
`+F+`
`+V)}else D!==""?$t("WebGLProgram: Program Info Log:",D):(L===""||k==="")&&(W=!1);W&&(I.diagnostics={runnable:U,programLog:D,vertexShader:{log:L,prefix:x},fragmentShader:{log:k,prefix:f}})}s.deleteShader(M),s.deleteShader(S),_=new co(s,p),b=QM(s,p)}let _;this.getUniforms=function(){return _===void 0&&T(this),_};let b;this.getAttributes=function(){return b===void 0&&T(this),b};let R=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=s.getProgramParameter(p,VM)),R},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=WM++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=M,this.fragmentShader=S,this}var uv=0,ld=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new cd(t),e.set(t,n)),n}},cd=class{constructor(t){this.id=uv++,this.code=t,this.usedTimes=0}};function dv(i){return i===Us||i===Ma||i===va}function fv(i,t,e,n,s,r){let o=new Ho,a=new ld,l=new Set,c=[],h=new Map,d=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(_){return l.add(_),_===0?"uv":`uv${_}`}function p(_,b,R,I,A,N){let G=I.fog,D=A.geometry,L=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?I.environment:null,k=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,U=t.get(_.envMap||L,k),W=u[_.type],F=n.precision;_.precision!==null&&(F=n.getMaxPrecision(_.precision),F!==_.precision&&$t("WebGLProgram.getParameters:",_.precision,"not supported, using",F,"instead."));let V=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,X=V!==void 0?V.length:0,K=0;D.morphAttributes.position!==void 0&&(K=1),D.morphAttributes.normal!==void 0&&(K=2),D.morphAttributes.color!==void 0&&(K=3);let Y,z,it,ht;if(W){let Rt=Vi[W];Y=Rt.vertexShader,z=Rt.fragmentShader}else{Y=_.vertexShader,z=_.fragmentShader;let Rt=a.getVertexShaderStage(_),Be=a.getFragmentShaderStage(_);a.update(_,Rt,Be),it=Rt.id,ht=Be.id}let It=i.getRenderTarget(),ut=i.state.buffers.depth.getReversed(),Ut=A.isInstancedMesh===!0,Ae=A.isBatchedMesh===!0,Vt=!!_.map,ee=!!_.matcap,re=!!U,rt=re&&U.isPMREMTexture===!0,Mt=!!_.aoMap,gt=!!_.lightMap,Lt=!!_.bumpMap&&_.wireframe===!1,At=!!_.normalMap,ie=!!_.displacementMap,Ht=!!_.emissiveMap,me=!!_.metalnessMap,ye=!!_.roughnessMap,Re=_.anisotropy>0,H=_.clearcoat>0,an=_.diffuseRoughness>0,pe=_.dispersion>0,ke=_.retroreflectivity>0,Et=_.iridescence>0,tn=_.sheen>0,qt=_.transmission>0,Kt=Re&&!!_.anisotropyMap,C=H&&!!_.clearcoatMap,E=H&&!!_.clearcoatNormalMap,$=H&&!!_.clearcoatRoughnessMap,lt=an&&!!_.diffuseRoughnessMap,st=Et&&!!_.iridescenceMap,xt=Et&&!!_.iridescenceThicknessMap,wt=tn&&!!_.sheenColorMap,Q=tn&&!!_.sheenRoughnessMap,tt=!!_.specularMap,vt=!!_.specularColorMap,B=!!_.specularIntensityMap,nt=qt&&!!_.transmissionMap,j=qt&&!!_.thicknessMap,bt=!!_.gradientMap,dt=!!_.alphaMap,_t=_.alphaTest>0,kt=!!_.alphaHash,he=!!_.extensions,ct=ki;_.toneMapped&&(It===null||It.isXRRenderTarget===!0)&&(ct=i.toneMapping);let Wt=rt?U.isCompressedCubeTexture?U.image[0].mipmaps:U.mipmaps:null,ae={shaderID:W,shaderType:_.type,shaderName:_.name,vertexShader:Y,fragmentShader:z,defines:_.defines,customVertexShaderID:it,customFragmentShaderID:ht,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:F,batching:Ae,batchingColor:Ae&&A._colorsTexture!==null,instancing:Ut,instancingColor:Ut&&A.instanceColor!==null,instancingMorph:Ut&&A.morphTexture!==null,outputColorSpace:It===null?i.outputColorSpace:It.isXRRenderTarget===!0?It.texture.colorSpace:be.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:Vt,matcap:ee,envMap:re,envMapMode:re&&U.mapping,envMapPMREM:rt,envMapMaxLod:rt?Wt.length-1:null,envMapSize:rt?Wt[0].width:null,aoMap:Mt,lightMap:gt,bumpMap:Lt,normalMap:At,displacementMap:ie,emissiveMap:Ht,normalMapObjectSpace:At&&_.normalMapType===pp,normalMapTangentSpace:At&&_.normalMapType===ba,packedNormalMap:At&&_.normalMapType===ba&&dv(_.normalMap.format),metalnessMap:me,roughnessMap:ye,anisotropy:Re,anisotropyMap:Kt,clearcoat:H,clearcoatMap:C,clearcoatNormalMap:E,clearcoatRoughnessMap:$,diffuseRoughness:an,diffuseRoughnessMap:lt,dispersion:pe,retroreflection:ke,iridescence:Et,iridescenceMap:st,iridescenceThicknessMap:xt,sheen:tn,sheenColorMap:wt,sheenRoughnessMap:Q,specularMap:tt,specularColorMap:vt,specularIntensityMap:B,transmission:qt,transmissionMap:nt,thicknessMap:j,gradientMap:bt,opaque:_.transparent===!1&&_.blending===ro&&_.alphaToCoverage===!1,alphaMap:dt,alphaTest:_t,alphaHash:kt,combine:_.combine,mapUv:Vt&&m(_.map.channel),aoMapUv:Mt&&m(_.aoMap.channel),lightMapUv:gt&&m(_.lightMap.channel),bumpMapUv:Lt&&m(_.bumpMap.channel),normalMapUv:At&&m(_.normalMap.channel),displacementMapUv:ie&&m(_.displacementMap.channel),emissiveMapUv:Ht&&m(_.emissiveMap.channel),metalnessMapUv:me&&m(_.metalnessMap.channel),roughnessMapUv:ye&&m(_.roughnessMap.channel),anisotropyMapUv:Kt&&m(_.anisotropyMap.channel),clearcoatMapUv:C&&m(_.clearcoatMap.channel),clearcoatNormalMapUv:E&&m(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:$&&m(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:lt&&m(_.diffuseRoughnessMap.channel),iridescenceMapUv:st&&m(_.iridescenceMap.channel),iridescenceThicknessMapUv:xt&&m(_.iridescenceThicknessMap.channel),sheenColorMapUv:wt&&m(_.sheenColorMap.channel),sheenRoughnessMapUv:Q&&m(_.sheenRoughnessMap.channel),specularMapUv:tt&&m(_.specularMap.channel),specularColorMapUv:vt&&m(_.specularColorMap.channel),specularIntensityMapUv:B&&m(_.specularIntensityMap.channel),transmissionMapUv:nt&&m(_.transmissionMap.channel),thicknessMapUv:j&&m(_.thicknessMap.channel),alphaMapUv:dt&&m(_.alphaMap.channel),vertexTangents:!!D.attributes.tangent&&(At||Re),vertexNormals:!!D.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,pointsUvs:A.isPoints===!0&&!!D.attributes.uv&&(Vt||dt),fog:!!G,useFog:_.fog===!0,fogExp2:!!G&&G.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||D.attributes.normal===void 0&&At===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:ut,skinning:A.isSkinnedMesh===!0,hasPositionAttribute:D.attributes.position!==void 0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:X,morphTextureStride:K,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numLightProbeGrids:N.filter(Rt=>Rt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&R.length>0,shadowMapType:i.shadowMap.type,toneMapping:ct,decodeVideoTexture:Vt&&_.map.isVideoTexture===!0&&be.getTransfer(_.map.colorSpace)===Ne,decodeVideoTextureEmissive:Ht&&_.emissiveMap.isVideoTexture===!0&&be.getTransfer(_.emissiveMap.colorSpace)===Ne,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===hn,flipSided:_.side===En,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:he&&_.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(he&&_.extensions.multiDraw===!0||Ae)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return ae.vertexUv1s=l.has(1),ae.vertexUv2s=l.has(2),ae.vertexUv3s=l.has(3),l.clear(),ae}function x(_){let b=[];if(_.shaderID?b.push(_.shaderID):(b.push(_.customVertexShaderID),b.push(_.customFragmentShaderID)),_.defines!==void 0)for(let R in _.defines)b.push(R),b.push(_.defines[R]);return _.isRawShaderMaterial===!1&&(f(b,_),g(b,_),b.push(i.outputColorSpace)),b.push(_.customProgramCacheKey),b.join()}function f(_,b){_.push(b.precision),_.push(b.outputColorSpace),_.push(b.envMapMode),_.push(b.envMapPMREM),_.push(b.envMapMaxLod),_.push(b.envMapSize),_.push(b.mapUv),_.push(b.alphaMapUv),_.push(b.lightMapUv),_.push(b.aoMapUv),_.push(b.bumpMapUv),_.push(b.normalMapUv),_.push(b.displacementMapUv),_.push(b.emissiveMapUv),_.push(b.metalnessMapUv),_.push(b.roughnessMapUv),_.push(b.anisotropyMapUv),_.push(b.clearcoatMapUv),_.push(b.clearcoatNormalMapUv),_.push(b.clearcoatRoughnessMapUv),_.push(b.diffuseRoughnessMapUv),_.push(b.iridescenceMapUv),_.push(b.iridescenceThicknessMapUv),_.push(b.sheenColorMapUv),_.push(b.sheenRoughnessMapUv),_.push(b.specularMapUv),_.push(b.specularColorMapUv),_.push(b.specularIntensityMapUv),_.push(b.transmissionMapUv),_.push(b.thicknessMapUv),_.push(b.combine),_.push(b.fogExp2),_.push(b.sizeAttenuation),_.push(b.morphTargetsCount),_.push(b.numSunLights),_.push(b.numDirLights),_.push(b.numPointLights),_.push(b.numSpotLights),_.push(b.numSpotLightMaps),_.push(b.numHemiLights),_.push(b.numRectAreaLights),_.push(b.numSunLightShadows),_.push(b.numDirLightShadows),_.push(b.numPointLightShadows),_.push(b.numSpotLightShadows),_.push(b.numSpotLightShadowsWithMaps),_.push(b.numLightProbes),_.push(b.numLightProbeGrids),_.push(b.shadowMapType),_.push(b.toneMapping),_.push(b.numClippingPlanes),_.push(b.numClipIntersection),_.push(b.depthPacking)}function g(_,b){o.disableAll(),b.instancing&&o.enable(0),b.instancingColor&&o.enable(1),b.instancingMorph&&o.enable(2),b.matcap&&o.enable(3),b.envMap&&o.enable(4),b.normalMapObjectSpace&&o.enable(5),b.normalMapTangentSpace&&o.enable(6),b.clearcoat&&o.enable(7),b.iridescence&&o.enable(8),b.alphaTest&&o.enable(9),b.vertexColors&&o.enable(10),b.vertexAlphas&&o.enable(11),b.vertexUv1s&&o.enable(12),b.vertexUv2s&&o.enable(13),b.vertexUv3s&&o.enable(14),b.vertexTangents&&o.enable(15),b.anisotropy&&o.enable(16),b.alphaHash&&o.enable(17),b.batching&&o.enable(18),b.dispersion&&o.enable(19),b.retroreflection&&o.enable(24),b.diffuseRoughness&&o.enable(25),b.batchingColor&&o.enable(20),b.gradientMap&&o.enable(21),b.packedNormalMap&&o.enable(22),b.vertexNormals&&o.enable(23),_.push(o.mask),o.disableAll(),b.fog&&o.enable(0),b.useFog&&o.enable(1),b.flatShading&&o.enable(2),b.logarithmicDepthBuffer&&o.enable(3),b.reversedDepthBuffer&&o.enable(4),b.skinning&&o.enable(5),b.morphTargets&&o.enable(6),b.morphNormals&&o.enable(7),b.morphColors&&o.enable(8),b.premultipliedAlpha&&o.enable(9),b.shadowMapEnabled&&o.enable(10),b.doubleSided&&o.enable(11),b.flipSided&&o.enable(12),b.useDepthPacking&&o.enable(13),b.dithering&&o.enable(14),b.transmission&&o.enable(15),b.sheen&&o.enable(16),b.opaque&&o.enable(17),b.pointsUvs&&o.enable(18),b.decodeVideoTexture&&o.enable(19),b.decodeVideoTextureEmissive&&o.enable(20),b.alphaToCoverage&&o.enable(21),b.numLightProbeGrids>0&&o.enable(22),b.hasPositionAttribute&&o.enable(23),_.push(o.mask)}function y(_){let b=u[_.type],R;if(b){let I=Vi[b];R=Lp.clone(I.uniforms)}else R=_.uniforms;return R}function v(_,b){let R=h.get(b);return R!==void 0?++R.usedTimes:(R=new hv(i,b,_,s),c.push(R),h.set(b,R)),R}function M(_){if(--_.usedTimes===0){let b=c.indexOf(_);c[b]=c[c.length-1],c.pop(),h.delete(_.cacheKey),_.destroy()}}function S(_){a.remove(_)}function T(){a.dispose()}return{getParameters:p,getProgramCacheKey:x,getUniforms:y,acquireProgram:v,releaseProgram:M,releaseShaderCache:S,programs:c,dispose:T}}function pv(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function mv(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function jp(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Qp(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(u){let m=0;return u.isInstancedMesh&&(m+=2),u.isSkinnedMesh&&(m+=1),m}function a(u,m,p,x,f,g){let y=i[t];return y===void 0?(y={id:u.id,object:u,geometry:m,material:p,materialVariant:o(u),groupOrder:x,renderOrder:u.renderOrder,z:f,group:g},i[t]=y):(y.id=u.id,y.object=u,y.geometry=m,y.material=p,y.materialVariant=o(u),y.groupOrder=x,y.renderOrder=u.renderOrder,y.z=f,y.group=g),t++,y}function l(u,m,p,x,f,g,y){y.reversedDepth===!0&&(f=-f);let v=a(u,m,p,x,f,g);p.transmission>0?n.push(v):p.transparent===!0?s.push(v):e.push(v)}function c(u,m,p,x,f,g){let y=a(u,m,p,x,f,g);p.transmission>0?n.unshift(y):p.transparent===!0?s.unshift(y):e.unshift(y)}function h(u,m){e.length>1&&e.sort(u||mv),n.length>1&&n.sort(m||jp),s.length>1&&s.sort(m||jp)}function d(){for(let u=t,m=i.length;u<m;u++){let p=i[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:d,sort:h}}function gv(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new Qp,i.set(n,[o])):s>=r.length?(o=new Qp,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function xv(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new P,color:new mt};break;case"SpotLight":e={position:new P,direction:new P,color:new mt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new P,color:new mt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new P,skyColor:new mt,groundColor:new mt};break;case"RectAreaLight":e={color:new mt,position:new P,halfWidth:new P,halfHeight:new P};break}return i[t.id]=e,e}}}function _v(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new yt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new yt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new yt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var yv=0;function Mv(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function vv(i){let t=new xv,e=_v(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new P);let s=new P,r=new Qt,o=new Qt;function a(c){let h=0,d=0,u=0;for(let N=0;N<9;N++)n.probe[N].set(0,0,0);let m=0,p=0,x=0,f=0,g=0,y=0,v=0,M=0,S=0,T=0,_=0,b=0,R=0,I=0;c.sort(Mv);for(let N=0,G=c.length;N<G;N++){let D=c[N],L=D.color,k=D.intensity,U=D.distance,W=null;if(D.shadow&&D.shadow.map&&(D.shadow.map.texture.format===Us?W=D.shadow.map.texture:W=D.shadow.map.depthTexture||D.shadow.map.texture),D.isAmbientLight)h+=L.r*k,d+=L.g*k,u+=L.b*k;else if(D.isLightProbe){for(let F=0;F<9;F++)n.probe[F].addScaledVector(D.sh.coefficients[F],k);I++}else if(D.isSunLight){let F=t.get(D);if(F.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let V=D.shadow,X=e.get(D);X.shadowIntensity=V.intensity,X.shadowBias=V.bias,X.shadowNormalBias=V.normalBias,X.shadowRadius=V.radius,X.shadowMapSize.copy(V.mapSize).multiply(V.getFrameExtents()),n.sunShadow[p]=X,n.sunShadowMap[p]=W;let K=V.getViewportCount();for(let Y=0;Y<K;Y++)n.sunShadowMatrix[x+Y]=V.getMatrix(Y),n.sunShadowCascade[x+Y]=V._cascadeData[Y];x+=K,p++}n.sun[m]=F,m++}else if(D.isDirectionalLight){let F=t.get(D);if(F.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let V=D.shadow,X=e.get(D);X.shadowIntensity=V.intensity,X.shadowBias=V.bias,X.shadowNormalBias=V.normalBias,X.shadowRadius=V.radius,X.shadowMapSize=V.mapSize,n.directionalShadow[f]=X,n.directionalShadowMap[f]=W,n.directionalShadowMatrix[f]=D.shadow.matrix,S++}n.directional[f]=F,f++}else if(D.isSpotLight){let F=t.get(D);F.position.setFromMatrixPosition(D.matrixWorld),F.color.copy(L).multiplyScalar(k),F.distance=U,F.coneCos=Math.cos(D.angle),F.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),F.decay=D.decay,n.spot[y]=F;let V=D.shadow;if(D.map&&(n.spotLightMap[b]=D.map,b++,V.updateMatrices(D),D.castShadow&&R++),n.spotLightMatrix[y]=V.matrix,D.castShadow){let X=e.get(D);X.shadowIntensity=V.intensity,X.shadowBias=V.bias,X.shadowNormalBias=V.normalBias,X.shadowRadius=V.radius,X.shadowMapSize=V.mapSize,n.spotShadow[y]=X,n.spotShadowMap[y]=W,_++}y++}else if(D.isRectAreaLight){let F=t.get(D);F.color.copy(L).multiplyScalar(k),F.halfWidth.set(D.width*.5,0,0),F.halfHeight.set(0,D.height*.5,0),n.rectArea[v]=F,v++}else if(D.isPointLight){let F=t.get(D);if(F.color.copy(D.color).multiplyScalar(D.intensity),F.distance=D.distance,F.decay=D.decay,D.castShadow){let V=D.shadow,X=e.get(D);X.shadowIntensity=V.intensity,X.shadowBias=V.bias,X.shadowNormalBias=V.normalBias,X.shadowRadius=V.radius,X.shadowMapSize=V.mapSize,X.shadowCameraNear=V.camera.near,X.shadowCameraFar=V.camera.far,n.pointShadow[g]=X,n.pointShadowMap[g]=W,n.pointShadowMatrix[g]=D.shadow.matrix,T++}n.point[g]=F,g++}else if(D.isHemisphereLight){let F=t.get(D);F.skyColor.copy(D.color).multiplyScalar(k),F.groundColor.copy(D.groundColor).multiplyScalar(k),n.hemi[M]=F,M++}}v>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ct.LTC_FLOAT_1,n.rectAreaLTC2=Ct.LTC_FLOAT_2):(n.rectAreaLTC1=Ct.LTC_HALF_1,n.rectAreaLTC2=Ct.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=u;let A=n.hash;(A.sunLength!==m||A.directionalLength!==f||A.pointLength!==g||A.spotLength!==y||A.rectAreaLength!==v||A.hemiLength!==M||A.numSunShadows!==p||A.numDirectionalShadows!==S||A.numPointShadows!==T||A.numSpotShadows!==_||A.numSpotMaps!==b||A.numLightProbes!==I)&&(n.sun.length=m,n.directional.length=f,n.spot.length=y,n.rectArea.length=v,n.point.length=g,n.hemi.length=M,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=S,n.directionalShadowMap.length=S,n.directionalShadowMatrix.length=S,n.pointShadow.length=T,n.pointShadowMap.length=T,n.pointShadowMatrix.length=T,n.spotShadow.length=_,n.spotShadowMap.length=_,n.spotLightMatrix.length=_+b-R,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=R,n.numLightProbes=I,A.sunLength=m,A.directionalLength=f,A.pointLength=g,A.spotLength=y,A.rectAreaLength=v,A.hemiLength=M,A.numSunShadows=p,A.numDirectionalShadows=S,A.numPointShadows=T,A.numSpotShadows=_,A.numSpotMaps=b,A.numLightProbes=I,n.version=yv++)}function l(c,h){let d=0,u=0,m=0,p=0,x=0,f=0,g=h.matrixWorldInverse;for(let y=0,v=c.length;y<v;y++){let M=c[y];if(M.isSunLight){let S=n.sun[d];S.direction.setFromMatrixPosition(M.matrixWorld),S.direction.transformDirection(g),d++}else if(M.isDirectionalLight){let S=n.directional[u];S.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(g),u++}else if(M.isSpotLight){let S=n.spot[p];S.position.setFromMatrixPosition(M.matrixWorld),S.position.applyMatrix4(g),S.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(g),p++}else if(M.isRectAreaLight){let S=n.rectArea[x];S.position.setFromMatrixPosition(M.matrixWorld),S.position.applyMatrix4(g),o.identity(),r.copy(M.matrixWorld),r.premultiply(g),o.extractRotation(r),S.halfWidth.set(M.width*.5,0,0),S.halfHeight.set(0,M.height*.5,0),S.halfWidth.applyMatrix4(o),S.halfHeight.applyMatrix4(o),x++}else if(M.isPointLight){let S=n.point[m];S.position.setFromMatrixPosition(M.matrixWorld),S.position.applyMatrix4(g),m++}else if(M.isHemisphereLight){let S=n.hemi[f];S.direction.setFromMatrixPosition(M.matrixWorld),S.direction.transformDirection(g),f++}}}return{setup:a,setupView:l,state:n}}function t0(i){let t=new vv(i),e=[],n=[],s=[];function r(d){h.camera=d,e.length=0,n.length=0,s.length=0}function o(d){d.isLightProbeGrid?s.push(d):e.push(d)}function a(d){n.push(d)}function l(){t.setup(e),s.sort((d,u)=>d.priority-u.priority||d.id-u.id)}function c(d){t.setupView(e,d)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function bv(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new t0(i),t.set(s,[a])):r>=o.length?(a=new t0(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var Sv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Ev=`uniform sampler2D shadow_pass;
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
}`,wv=[new P(1,0,0),new P(-1,0,0),new P(0,1,0),new P(0,-1,0),new P(0,0,1),new P(0,0,-1)],Tv=[new P(0,-1,0),new P(0,-1,0),new P(0,0,1),new P(0,0,-1),new P(0,-1,0),new P(0,-1,0)],e0=new Qt,Sa=new P,id=new P;function Av(i,t,e){let n=new As,s=new yt,r=new yt,o=new Je,a=new Hl,l=new kl,c={},h=e.maxTextureSize,d={[Ns]:En,[En]:Ns,[hn]:hn},u=new Hi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new yt},radius:{value:4}},vertexShader:Sv,fragmentShader:Ev}),m=u.clone();m.defines.HORIZONTAL_PASS=1;let p=new Oe;p.setAttribute("position",new $e(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Gt(p,u),f=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=rr;let g=this.type;this.render=function(T,_,b){if(f.enabled===!1||f.autoUpdate===!1&&f.needsUpdate===!1||T.length===0)return;this.type===Xf&&($t("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=rr);let R=i.getRenderTarget(),I=i.getActiveCubeFace(),A=i.getActiveMipmapLevel(),N=i.state;N.setBlending(or),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);let G=g!==this.type;G&&_.traverse(function(D){D.material&&(Array.isArray(D.material)?D.material.forEach(L=>L.needsUpdate=!0):D.material.needsUpdate=!0)});for(let D=0,L=T.length;D<L;D++){let k=T[D],U=k.shadow;if(U===void 0){$t("WebGLShadowMap:",k,"has no shadow.");continue}if(U.autoUpdate===!1&&U.needsUpdate===!1)continue;s.copy(U.mapSize);let W=U.getFrameExtents();s.multiply(W),r.copy(U.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/W.x),s.x=r.x*W.x,U.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/W.y),s.y=r.y*W.y,U.mapSize.y=r.y));let F=i.state.buffers.depth.getReversed();if(U.camera._reversedDepth=F,U.map===null||G===!0){if(U.map!==null&&(U.map.depthTexture!==null&&(U.map.depthTexture.dispose(),U.map.depthTexture=null),U.map.dispose()),this.type===so){if(k.isPointLight){$t("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}U.map=new ii(s.x,s.y,{format:Us,type:Ti,minFilter:kn,magFilter:kn,generateMipmaps:!1}),U.map.texture.name=k.name+".shadowMap",U.map.depthTexture=new rs(s.x,s.y,hi),U.map.depthTexture.name=k.name+".shadowMapDepth",U.map.depthTexture.format=is,U.map.depthTexture.compareFunction=null,U.map.depthTexture.minFilter=_n,U.map.depthTexture.magFilter=_n}else k.isPointLight?(U.map=new wa(s.x),U.map.depthTexture=new Zo(s.x,wi)):(U.map=new ii(s.x,s.y),U.map.depthTexture=new rs(s.x,s.y,wi)),U.map.depthTexture.name=k.name+".shadowMap",U.map.depthTexture.format=is,this.type===rr?(U.map.depthTexture.compareFunction=F?Hu:zu,U.map.depthTexture.minFilter=kn,U.map.depthTexture.magFilter=kn):(U.map.depthTexture.compareFunction=null,U.map.depthTexture.minFilter=_n,U.map.depthTexture.magFilter=_n);U.camera.updateProjectionMatrix()}U.map.isWebGLCubeRenderTarget!==!0&&(U.map.width!==s.x||U.map.height!==s.y)&&U.map.setSize(s.x,s.y);let V=U.map.isWebGLCubeRenderTarget?6:U.getViewportCount();k.isPointLight!==!0&&U.updateMatrices(k,b);let X=(U.camera.layers.mask&4294967294)!==0?U.camera.layers:b.layers;for(let K=0;K<V;K++){let Y=U.getCamera(K);if(k.isPointLight){let z=U.camera,it=U.matrix,ht=k.distance||z.far;ht!==z.far&&(z.far=ht,z.updateProjectionMatrix()),Sa.setFromMatrixPosition(k.matrixWorld),z.position.copy(Sa),id.copy(z.position),id.add(wv[K]),z.up.copy(Tv[K]),z.lookAt(id),z.updateMatrixWorld(),it.makeTranslation(-Sa.x,-Sa.y,-Sa.z),e0.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),U._frustum.setFromProjectionMatrix(e0,z.coordinateSystem,z.reversedDepth)}if(U.map.isWebGLCubeRenderTarget)i.setRenderTarget(U.map,K),i.clear();else{K===0&&(i.setRenderTarget(U.map),i.clear());let z=U.getViewport(K);o.set(r.x*z.x,r.y*z.y,r.x*z.z,r.y*z.w),N.viewport(o)}n=U.getFrustum(K),M(_,b,Y,k,X,this.type)}U.isPointLightShadow!==!0&&this.type===so&&y(U,b),U.needsUpdate=!1}g=this.type,f.needsUpdate=!1,i.setRenderTarget(R,I,A)};function y(T,_){let b=t.update(x);u.defines.VSM_SAMPLES!==T.blurSamples&&(u.defines.VSM_SAMPLES=T.blurSamples,m.defines.VSM_SAMPLES=T.blurSamples,u.needsUpdate=!0,m.needsUpdate=!0),T.mapPass===null?T.mapPass=new ii(s.x,s.y,{format:Us,type:Ti}):(T.mapPass.width!==T.map.width||T.mapPass.height!==T.map.height)&&T.mapPass.setSize(T.map.width,T.map.height),u.uniforms.shadow_pass.value=T.map.depthTexture,u.uniforms.resolution.value.set(T.map.width,T.map.height),u.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(_,null,b,u,x,null),m.uniforms.shadow_pass.value=T.mapPass.texture,m.uniforms.resolution.value.set(T.map.width,T.map.height),m.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(_,null,b,m,x,null)}function v(T,_,b,R){let I=null,A=b.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(A!==void 0)I=A;else if(I=b.isPointLight===!0?l:a,i.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let N=I.uuid,G=_.uuid,D=c[N];D===void 0&&(D={},c[N]=D);let L=D[G];L===void 0&&(L=I.clone(),D[G]=L,_.addEventListener("dispose",S)),I=L}if(I.visible=_.visible,I.wireframe=_.wireframe,R===so?I.side=_.shadowSide!==null?_.shadowSide:_.side:I.side=_.shadowSide!==null?_.shadowSide:d[_.side],I.alphaMap=_.alphaMap,I.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,I.map=_.map,I.clipShadows=_.clipShadows,I.clippingPlanes=_.clippingPlanes,I.clipIntersection=_.clipIntersection,I.displacementMap=_.displacementMap,I.displacementScale=_.displacementScale,I.displacementBias=_.displacementBias,I.wireframeLinewidth=_.wireframeLinewidth,I.linewidth=_.linewidth,b.isPointLight===!0&&I.isMeshDistanceMaterial===!0){let N=i.properties.get(I);N.light=b}return I}function M(T,_,b,R,I,A){if(T.visible===!1)return;if(T.layers.test(I)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&A===so)&&(!T.frustumCulled||T.intersectsFrustum(n))){T.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,T.matrixWorld);let D=t.update(T),L=T.material;if(Array.isArray(L)){let k=D.groups;for(let U=0,W=k.length;U<W;U++){let F=k[U],V=L[F.materialIndex];if(V&&V.visible){let X=v(T,V,R,A);T.onBeforeShadow(i,T,_,b,D,X,F),i.renderBufferDirect(b,null,D,X,T,F),T.onAfterShadow(i,T,_,b,D,X,F)}}}else if(L.visible){let k=v(T,L,R,A);T.onBeforeShadow(i,T,_,b,D,k,null),i.renderBufferDirect(b,null,D,k,T,null),T.onAfterShadow(i,T,_,b,D,k,null)}}let G=T.children;for(let D=0,L=G.length;D<L;D++)M(G[D],_,b,R,I,A)}function S(T){T.target.removeEventListener("dispose",S);for(let b in c){let R=c[b],I=T.target.uuid;I in R&&(R[I].dispose(),delete R[I])}}}function Rv(i,t){function e(){let B=!1,nt=new Je,j=null,bt=new Je(0,0,0,0);return{setMask:function(dt){j!==dt&&!B&&(i.colorMask(dt,dt,dt,dt),j=dt)},setLocked:function(dt){B=dt},setClear:function(dt,_t,kt,he,ct){ct===!0&&(dt*=he,_t*=he,kt*=he),nt.set(dt,_t,kt,he),bt.equals(nt)===!1&&(i.clearColor(dt,_t,kt,he),bt.copy(nt))},reset:function(){B=!1,j=null,bt.set(-1,0,0,0)}}}function n(){let B=!1,nt=!1,j=null,bt=null,dt=null;return{setReversed:function(_t){if(nt!==_t){let kt=t.get("EXT_clip_control");_t?kt.clipControlEXT(kt.LOWER_LEFT_EXT,kt.ZERO_TO_ONE_EXT):kt.clipControlEXT(kt.LOWER_LEFT_EXT,kt.NEGATIVE_ONE_TO_ONE_EXT),nt=_t;let he=dt;dt=null,this.setClear(he)}},getReversed:function(){return nt},setTest:function(_t){_t?ut(i.DEPTH_TEST):Ut(i.DEPTH_TEST)},setMask:function(_t){j!==_t&&!B&&(i.depthMask(_t),j=_t)},setFunc:function(_t){if(nt&&(_t=wp[_t]),bt!==_t){switch(_t){case vl:i.depthFunc(i.NEVER);break;case bl:i.depthFunc(i.ALWAYS);break;case Sl:i.depthFunc(i.LESS);break;case Wr:i.depthFunc(i.LEQUAL);break;case El:i.depthFunc(i.EQUAL);break;case wl:i.depthFunc(i.GEQUAL);break;case Tl:i.depthFunc(i.GREATER);break;case Al:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}bt=_t}},setLocked:function(_t){B=_t},setClear:function(_t){dt!==_t&&(dt=_t,nt&&(_t=1-_t),i.clearDepth(_t))},reset:function(){B=!1,j=null,bt=null,dt=null,nt=!1}}}function s(){let B=!1,nt=null,j=null,bt=null,dt=null,_t=null,kt=null,he=null,ct=null;return{setTest:function(Wt){B||(Wt?ut(i.STENCIL_TEST):Ut(i.STENCIL_TEST))},setMask:function(Wt){nt!==Wt&&!B&&(i.stencilMask(Wt),nt=Wt)},setFunc:function(Wt,ae,Rt){(j!==Wt||bt!==ae||dt!==Rt)&&(i.stencilFunc(Wt,ae,Rt),j=Wt,bt=ae,dt=Rt)},setOp:function(Wt,ae,Rt){(_t!==Wt||kt!==ae||he!==Rt)&&(i.stencilOp(Wt,ae,Rt),_t=Wt,kt=ae,he=Rt)},setLocked:function(Wt){B=Wt},setClear:function(Wt){ct!==Wt&&(i.clearStencil(Wt),ct=Wt)},reset:function(){B=!1,nt=null,j=null,bt=null,dt=null,_t=null,kt=null,he=null,ct=null}}}let r=new e,o=new n,a=new s,l={},c=new WeakMap,h={},d={},u={},m=new WeakMap,p=[],x=null,f=!1,g=null,y=null,v=null,M=null,S=null,T=null,_=null,b=new mt(0,0,0),R=0,I=!1,A=null,N=null,G=null,D=null,L=null,k=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),U=!1,W=0,F=i.getParameter(i.VERSION);F.indexOf("WebGL")!==-1?(W=parseFloat(/^WebGL (\d)/.exec(F)[1]),U=W>=1):F.indexOf("OpenGL ES")!==-1&&(W=parseFloat(/^OpenGL ES (\d)/.exec(F)[1]),U=W>=2);let V=null,X={},K=i.getParameter(i.SCISSOR_BOX),Y=i.getParameter(i.VIEWPORT),z=new Je().fromArray(K),it=new Je().fromArray(Y);function ht(B,nt,j,bt){let dt=new Uint8Array(4),_t=i.createTexture();i.bindTexture(B,_t),i.texParameteri(B,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(B,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let kt=0;kt<j;kt++)B===i.TEXTURE_3D||B===i.TEXTURE_2D_ARRAY?i.texImage3D(nt,0,i.RGBA,1,1,bt,0,i.RGBA,i.UNSIGNED_BYTE,dt):i.texImage2D(nt+kt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,dt);return _t}let It={};It[i.TEXTURE_2D]=ht(i.TEXTURE_2D,i.TEXTURE_2D,1),It[i.TEXTURE_CUBE_MAP]=ht(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),It[i.TEXTURE_2D_ARRAY]=ht(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),It[i.TEXTURE_3D]=ht(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ut(i.DEPTH_TEST),o.setFunc(Wr),Lt(!1),At(Mu),ut(i.CULL_FACE),Mt(or);function ut(B){h[B]!==!0&&(i.enable(B),h[B]=!0)}function Ut(B){h[B]!==!1&&(i.disable(B),h[B]=!1)}function Ae(B,nt){return u[B]!==nt?(i.bindFramebuffer(B,nt),u[B]=nt,B===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=nt),B===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=nt),!0):!1}function Vt(B,nt){let j=p,bt=!1;if(B){j=m.get(nt),j===void 0&&(j=[],m.set(nt,j));let dt=B.textures;if(j.length!==dt.length||j[0]!==i.COLOR_ATTACHMENT0){for(let _t=0,kt=dt.length;_t<kt;_t++)j[_t]=i.COLOR_ATTACHMENT0+_t;j.length=dt.length,bt=!0}}else j[0]!==i.BACK&&(j[0]=i.BACK,bt=!0);bt&&i.drawBuffers(j)}function ee(B){return x!==B?(i.useProgram(B),x=B,!0):!1}let re={[ar]:i.FUNC_ADD,[Yf]:i.FUNC_SUBTRACT,[$f]:i.FUNC_REVERSE_SUBTRACT};re[Zf]=i.MIN,re[Jf]=i.MAX;let rt={[Kf]:i.ZERO,[jf]:i.ONE,[Qf]:i.SRC_COLOR,[Eu]:i.SRC_ALPHA,[rp]:i.SRC_ALPHA_SATURATE,[ip]:i.DST_COLOR,[ep]:i.DST_ALPHA,[tp]:i.ONE_MINUS_SRC_COLOR,[wu]:i.ONE_MINUS_SRC_ALPHA,[sp]:i.ONE_MINUS_DST_COLOR,[np]:i.ONE_MINUS_DST_ALPHA,[op]:i.CONSTANT_COLOR,[ap]:i.ONE_MINUS_CONSTANT_COLOR,[lp]:i.CONSTANT_ALPHA,[cp]:i.ONE_MINUS_CONSTANT_ALPHA};function Mt(B,nt,j,bt,dt,_t,kt,he,ct,Wt){if(B===or){f===!0&&(Ut(i.BLEND),f=!1);return}if(f===!1&&(ut(i.BLEND),f=!0),B!==qf){if(B!==g||Wt!==I){if((y!==ar||S!==ar)&&(i.blendEquation(i.FUNC_ADD),y=ar,S=ar),Wt)switch(B){case ro:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case vu:i.blendFunc(i.ONE,i.ONE);break;case bu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Su:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Jt("WebGLState: Invalid blending: ",B);break}else switch(B){case ro:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case vu:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case bu:Jt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Su:Jt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Jt("WebGLState: Invalid blending: ",B);break}v=null,M=null,T=null,_=null,b.set(0,0,0),R=0,g=B,I=Wt}return}dt=dt||nt,_t=_t||j,kt=kt||bt,(nt!==y||dt!==S)&&(i.blendEquationSeparate(re[nt],re[dt]),y=nt,S=dt),(j!==v||bt!==M||_t!==T||kt!==_)&&(i.blendFuncSeparate(rt[j],rt[bt],rt[_t],rt[kt]),v=j,M=bt,T=_t,_=kt),(he.equals(b)===!1||ct!==R)&&(i.blendColor(he.r,he.g,he.b,ct),b.copy(he),R=ct),g=B,I=!1}function gt(B,nt){B.side===hn?Ut(i.CULL_FACE):ut(i.CULL_FACE);let j=B.side===En;nt&&(j=!j),Lt(j),B.blending===ro&&B.transparent===!1?Mt(or):Mt(B.blending,B.blendEquation,B.blendSrc,B.blendDst,B.blendEquationAlpha,B.blendSrcAlpha,B.blendDstAlpha,B.blendColor,B.blendAlpha,B.premultipliedAlpha),o.setFunc(B.depthFunc),o.setTest(B.depthTest),o.setMask(B.depthWrite),r.setMask(B.colorWrite);let bt=B.stencilWrite;a.setTest(bt),bt&&(a.setMask(B.stencilWriteMask),a.setFunc(B.stencilFunc,B.stencilRef,B.stencilFuncMask),a.setOp(B.stencilFail,B.stencilZFail,B.stencilZPass)),Ht(B.polygonOffset,B.polygonOffsetFactor,B.polygonOffsetUnits),B.alphaToCoverage===!0?ut(i.SAMPLE_ALPHA_TO_COVERAGE):Ut(i.SAMPLE_ALPHA_TO_COVERAGE)}function Lt(B){A!==B&&(B?i.frontFace(i.CW):i.frontFace(i.CCW),A=B)}function At(B){B!==Vf?(ut(i.CULL_FACE),B!==N&&(B===Mu?i.cullFace(i.BACK):B===Wf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ut(i.CULL_FACE),N=B}function ie(B){B!==G&&(U&&i.lineWidth(B),G=B)}function Ht(B,nt,j){B?(ut(i.POLYGON_OFFSET_FILL),(D!==nt||L!==j)&&(D=nt,L=j,o.getReversed()&&(nt=-nt,j=-j),i.polygonOffset(nt,j))):Ut(i.POLYGON_OFFSET_FILL)}function me(B){B?ut(i.SCISSOR_TEST):Ut(i.SCISSOR_TEST)}function ye(B){B===void 0&&(B=i.TEXTURE0+k-1),V!==B&&(i.activeTexture(B),V=B)}function Re(B,nt,j){j===void 0&&(V===null?j=i.TEXTURE0+k-1:j=V);let bt=X[j];bt===void 0&&(bt={type:void 0,texture:void 0},X[j]=bt),(bt.type!==B||bt.texture!==nt)&&(V!==j&&(i.activeTexture(j),V=j),i.bindTexture(B,nt||It[B]),bt.type=B,bt.texture=nt)}function H(){let B=X[V];B!==void 0&&B.type!==void 0&&(i.bindTexture(B.type,null),B.type=void 0,B.texture=void 0)}function an(){try{i.compressedTexImage2D(...arguments)}catch(B){Jt("WebGLState:",B)}}function pe(){try{i.compressedTexImage3D(...arguments)}catch(B){Jt("WebGLState:",B)}}function ke(){try{i.texSubImage2D(...arguments)}catch(B){Jt("WebGLState:",B)}}function Et(){try{i.texSubImage3D(...arguments)}catch(B){Jt("WebGLState:",B)}}function tn(){try{i.compressedTexSubImage2D(...arguments)}catch(B){Jt("WebGLState:",B)}}function qt(){try{i.compressedTexSubImage3D(...arguments)}catch(B){Jt("WebGLState:",B)}}function Kt(){try{i.texStorage2D(...arguments)}catch(B){Jt("WebGLState:",B)}}function C(){try{i.texStorage3D(...arguments)}catch(B){Jt("WebGLState:",B)}}function E(){try{i.texImage2D(...arguments)}catch(B){Jt("WebGLState:",B)}}function $(){try{i.texImage3D(...arguments)}catch(B){Jt("WebGLState:",B)}}function lt(B){return d[B]!==void 0?d[B]:i.getParameter(B)}function st(B,nt){d[B]!==nt&&(i.pixelStorei(B,nt),d[B]=nt)}function xt(B){z.equals(B)===!1&&(i.scissor(B.x,B.y,B.z,B.w),z.copy(B))}function wt(B){it.equals(B)===!1&&(i.viewport(B.x,B.y,B.z,B.w),it.copy(B))}function Q(B,nt){let j=c.get(nt);j===void 0&&(j=new WeakMap,c.set(nt,j));let bt=j.get(B);bt===void 0&&(bt=i.getUniformBlockIndex(nt,B.name),i.uniformBlockBinding(nt,bt,bt),j.set(B,bt))}function tt(B,nt,j){let dt=c.get(nt).get(B);l[dt]!==j&&(i.bindBufferBase(i.UNIFORM_BUFFER,dt,j),l[dt]=j)}function vt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},d={},V=null,X={},u={},l={},m=new WeakMap,p=[],x=null,f=!1,g=null,y=null,v=null,M=null,S=null,T=null,_=null,b=new mt(0,0,0),R=0,I=!1,A=null,N=null,G=null,D=null,L=null,z.set(0,0,i.canvas.width,i.canvas.height),it.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ut,disable:Ut,bindFramebuffer:Ae,drawBuffers:Vt,useProgram:ee,setBlending:Mt,setMaterial:gt,setFlipSided:Lt,setCullFace:At,setLineWidth:ie,setPolygonOffset:Ht,setScissorTest:me,activeTexture:ye,bindTexture:Re,unbindTexture:H,compressedTexImage2D:an,compressedTexImage3D:pe,texImage2D:E,texImage3D:$,pixelStorei:st,getParameter:lt,updateUBOMapping:Q,uniformBlockBinding:tt,texStorage2D:Kt,texStorage3D:C,texSubImage2D:ke,texSubImage3D:Et,compressedTexSubImage2D:tn,compressedTexSubImage3D:qt,scissor:xt,viewport:wt,reset:vt}}function Cv(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator=="undefined"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new yt,h=new WeakMap,d=new Set,u,m=new WeakMap,p=new Set,x=new FinalizationRegistry(C=>p.delete(C)),f=!1;try{f=typeof OffscreenCanvas!="undefined"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(C,E){return f?new OffscreenCanvas(C,E):Bo("canvas")}function y(C,E,$){let lt=1,st=Kt(C);if((st.width>$||st.height>$)&&(lt=$/Math.max(st.width,st.height)),lt<1)if(typeof HTMLImageElement!="undefined"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&C instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&C instanceof ImageBitmap||typeof VideoFrame!="undefined"&&C instanceof VideoFrame){let xt=Math.floor(lt*st.width),wt=Math.floor(lt*st.height);u===void 0&&(u=g(xt,wt));let Q=E?g(xt,wt):u;return Q.width=xt,Q.height=wt,Q.getContext("2d").drawImage(C,0,0,xt,wt),$t("WebGLRenderer: Texture has been resized from ("+st.width+"x"+st.height+") to ("+xt+"x"+wt+")."),Q}else return"data"in C&&$t("WebGLRenderer: Image in DataTexture is too big ("+st.width+"x"+st.height+")."),C;return C}function v(C){return C.generateMipmaps}function M(C){i.generateMipmap(C)}function S(C){return C.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?i.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function T(C,E,$,lt,st,xt=!1){if(C!==null){if(i[C]!==void 0)return i[C];$t("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let wt;lt&&(wt=t.get("EXT_texture_norm16"),wt||$t("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Q=E;if(E===i.RED&&($===i.FLOAT&&(Q=i.R32F),$===i.HALF_FLOAT&&(Q=i.R16F),$===i.UNSIGNED_BYTE&&(Q=i.R8),$===i.UNSIGNED_SHORT&&wt&&(Q=wt.R16_EXT),$===i.SHORT&&wt&&(Q=wt.R16_SNORM_EXT)),E===i.RED_INTEGER&&($===i.UNSIGNED_BYTE&&(Q=i.R8UI),$===i.UNSIGNED_SHORT&&(Q=i.R16UI),$===i.UNSIGNED_INT&&(Q=i.R32UI),$===i.BYTE&&(Q=i.R8I),$===i.SHORT&&(Q=i.R16I),$===i.INT&&(Q=i.R32I)),E===i.RG&&($===i.FLOAT&&(Q=i.RG32F),$===i.HALF_FLOAT&&(Q=i.RG16F),$===i.UNSIGNED_BYTE&&(Q=i.RG8),$===i.UNSIGNED_SHORT&&wt&&(Q=wt.RG16_EXT),$===i.SHORT&&wt&&(Q=wt.RG16_SNORM_EXT)),E===i.RG_INTEGER&&($===i.UNSIGNED_BYTE&&(Q=i.RG8UI),$===i.UNSIGNED_SHORT&&(Q=i.RG16UI),$===i.UNSIGNED_INT&&(Q=i.RG32UI),$===i.BYTE&&(Q=i.RG8I),$===i.SHORT&&(Q=i.RG16I),$===i.INT&&(Q=i.RG32I)),E===i.RGB_INTEGER&&($===i.UNSIGNED_BYTE&&(Q=i.RGB8UI),$===i.UNSIGNED_SHORT&&(Q=i.RGB16UI),$===i.UNSIGNED_INT&&(Q=i.RGB32UI),$===i.BYTE&&(Q=i.RGB8I),$===i.SHORT&&(Q=i.RGB16I),$===i.INT&&(Q=i.RGB32I)),E===i.RGBA_INTEGER&&($===i.UNSIGNED_BYTE&&(Q=i.RGBA8UI),$===i.UNSIGNED_SHORT&&(Q=i.RGBA16UI),$===i.UNSIGNED_INT&&(Q=i.RGBA32UI),$===i.BYTE&&(Q=i.RGBA8I),$===i.SHORT&&(Q=i.RGBA16I),$===i.INT&&(Q=i.RGBA32I)),E===i.RGB&&($===i.UNSIGNED_SHORT&&wt&&(Q=wt.RGB16_EXT),$===i.SHORT&&wt&&(Q=wt.RGB16_SNORM_EXT),$===i.UNSIGNED_INT_5_9_9_9_REV&&(Q=i.RGB9_E5),$===i.UNSIGNED_INT_10F_11F_11F_REV&&(Q=i.R11F_G11F_B10F)),E===i.RGBA){let tt=xt?Fo:be.getTransfer(st);$===i.FLOAT&&(Q=i.RGBA32F),$===i.HALF_FLOAT&&(Q=i.RGBA16F),$===i.UNSIGNED_BYTE&&(Q=tt===Ne?i.SRGB8_ALPHA8:i.RGBA8),$===i.UNSIGNED_SHORT&&wt&&(Q=wt.RGBA16_EXT),$===i.SHORT&&wt&&(Q=wt.RGBA16_SNORM_EXT),$===i.UNSIGNED_SHORT_4_4_4_4&&(Q=i.RGBA4),$===i.UNSIGNED_SHORT_5_5_5_1&&(Q=i.RGB5_A1)}return(Q===i.R16F||Q===i.R32F||Q===i.RG16F||Q===i.RG32F||Q===i.RGBA16F||Q===i.RGBA32F)&&t.get("EXT_color_buffer_float"),Q}function _(C,E){let $;return C?E===null||E===wi||E===cr?$=i.DEPTH24_STENCIL8:E===hi?$=i.DEPTH32F_STENCIL8:E===ao&&($=i.DEPTH24_STENCIL8,$t("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===wi||E===cr?$=i.DEPTH_COMPONENT24:E===hi?$=i.DEPTH_COMPONENT32F:E===ao&&($=i.DEPTH_COMPONENT16),$}function b(C,E){return v(C)===!0||C.isFramebufferTexture&&C.minFilter!==_n&&C.minFilter!==kn?Math.log2(Math.max(E.width,E.height))+1:C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?E.mipmaps.length:1}function R(C){let E=new WeakRef(C);n.get(C).__ref=E,p.add(E),x.register(C,E,E)}function I(C){let E=n.get(C).__ref;E!==void 0&&(p.delete(E),x.unregister(E))}function A(C){G(C.target)}function N(C){D(C.target)}function G(C){C.removeEventListener("dispose",A),I(C),k(C),C.isVideoTexture&&h.delete(C),C.isHTMLTexture&&d.delete(C)}function D(C){C.removeEventListener("dispose",N),I(C),W(C)}function L(){for(let C of p){let E=C.deref();E!==void 0&&(E.isRenderTarget===!0?D(E):G(E))}p.clear(),d.clear()}function k(C){let E=n.get(C);if(E.__webglInit===void 0)return;let $=C.source,lt=m.get($);if(lt){let st=lt[E.__cacheKey];st.usedTimes--,st.usedTimes===0&&U(C),Object.keys(lt).length===0&&m.delete($)}n.remove(C)}function U(C){let E=n.get(C);i.deleteTexture(E.__webglTexture);let $=C.source,lt=m.get($);delete lt[E.__cacheKey],o.memory.textures--}function W(C){let E=n.get(C);E.__depthDisposeCallback&&E.__depthDisposeCallback();let $=C.depthTexture;if($&&$.renderTarget===C&&G($),C.isWebGLCubeRenderTarget)for(let st=0;st<6;st++){if(Array.isArray(E.__webglFramebuffer[st]))for(let xt=0;xt<E.__webglFramebuffer[st].length;xt++)i.deleteFramebuffer(E.__webglFramebuffer[st][xt]);else i.deleteFramebuffer(E.__webglFramebuffer[st]);E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer[st])}else{if(Array.isArray(E.__webglFramebuffer))for(let st=0;st<E.__webglFramebuffer.length;st++)i.deleteFramebuffer(E.__webglFramebuffer[st]);else i.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&i.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let st=0;st<E.__webglColorRenderbuffer.length;st++)E.__webglColorRenderbuffer[st]&&i.deleteRenderbuffer(E.__webglColorRenderbuffer[st]);E.__webglDepthRenderbuffer&&i.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let lt=C.textures;for(let st=0,xt=lt.length;st<xt;st++){let wt=n.get(lt[st]);wt.__webglTexture&&(i.deleteTexture(wt.__webglTexture),o.memory.textures--),n.remove(lt[st])}n.remove(C)}let F=0;function V(){F=0}function X(){return F}function K(C){F=C}function Y(){let C=F;return C>=s.maxTextures&&$t("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+s.maxTextures),F+=1,C}function z(C){let E=[];return E.push(C.wrapS),E.push(C.wrapT),E.push(C.wrapR||0),E.push(C.magFilter),E.push(C.minFilter),E.push(C.anisotropy),E.push(C.internalFormat),E.push(C.format),E.push(C.type),E.push(C.generateMipmaps),E.push(C.mipmapsAutoUpdate),E.push(C.premultiplyAlpha),E.push(C.flipY),E.push(C.unpackAlignment),E.push(C.colorSpace),E.join()}function it(C,E){let $=n.get(C);if(C.isVideoTexture&&tn(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&$.__version!==C.version){let lt=C.image;if(lt===null)$t("WebGLRenderer: Texture marked for update but no image data found.");else if(lt.complete===!1)$t("WebGLRenderer: Texture marked for update but image is incomplete");else{gt($,C,E);return}}else C.isExternalTexture&&($.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,$.__webglTexture,i.TEXTURE0+E)}function ht(C,E){let $=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&$.__version!==C.version){gt($,C,E);return}else C.isExternalTexture&&($.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,$.__webglTexture,i.TEXTURE0+E)}function It(C,E){let $=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&$.__version!==C.version){gt($,C,E);return}e.bindTexture(i.TEXTURE_3D,$.__webglTexture,i.TEXTURE0+E)}function ut(C,E){let $=n.get(C);if(C.version>0&&$.__version!==C.version){Lt($,C,E);return}e.bindTexture(i.TEXTURE_CUBE_MAP,$.__webglTexture,i.TEXTURE0+E)}let Ut={[tr]:i.REPEAT,[Ui]:i.CLAMP_TO_EDGE,[Rl]:i.MIRRORED_REPEAT},Ae={[_n]:i.NEAREST,[dp]:i.NEAREST_MIPMAP_NEAREST,[ma]:i.NEAREST_MIPMAP_LINEAR,[kn]:i.LINEAR,[nc]:i.LINEAR_MIPMAP_NEAREST,[as]:i.LINEAR_MIPMAP_LINEAR},Vt={[gp]:i.NEVER,[ku]:i.ALWAYS,[xp]:i.LESS,[zu]:i.LEQUAL,[_p]:i.EQUAL,[Hu]:i.GEQUAL,[yp]:i.GREATER,[Mp]:i.NOTEQUAL};function ee(C,E){if(E.type===hi&&t.has("OES_texture_float_linear")===!1&&(E.magFilter===kn||E.magFilter===nc||E.magFilter===ma||E.magFilter===as||E.minFilter===kn||E.minFilter===nc||E.minFilter===ma||E.minFilter===as)&&$t("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(C,i.TEXTURE_WRAP_S,Ut[E.wrapS]),i.texParameteri(C,i.TEXTURE_WRAP_T,Ut[E.wrapT]),(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)&&i.texParameteri(C,i.TEXTURE_WRAP_R,Ut[E.wrapR]),i.texParameteri(C,i.TEXTURE_MAG_FILTER,Ae[E.magFilter]),i.texParameteri(C,i.TEXTURE_MIN_FILTER,Ae[E.minFilter]),E.compareFunction&&(i.texParameteri(C,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(C,i.TEXTURE_COMPARE_FUNC,Vt[E.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===_n||E.minFilter!==ma&&E.minFilter!==as||E.type===hi&&t.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||n.get(E).__currentAnisotropy){let $=t.get("EXT_texture_filter_anisotropic");i.texParameterf(C,$.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,s.getMaxAnisotropy())),n.get(E).__currentAnisotropy=E.anisotropy}}}function re(C,E){let $=!1;C.__webglInit===void 0&&(C.__webglInit=!0,E.addEventListener("dispose",A),R(E));let lt=E.source,st=m.get(lt);st===void 0&&(st={},m.set(lt,st));let xt=z(E);if(xt!==C.__cacheKey){st[xt]===void 0&&(st[xt]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,$=!0),st[xt].usedTimes++;let wt=st[C.__cacheKey];wt!==void 0&&(st[C.__cacheKey].usedTimes--,wt.usedTimes===0&&U(E)),C.__cacheKey=xt,C.__webglTexture=st[xt].texture}return $}function rt(C,E,$){return Math.floor(Math.floor(C/$)/E)}function Mt(C,E,$,lt){let xt=C.updateRanges;if(xt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,E.width,E.height,$,lt,E.data);else{xt.sort((B,nt)=>B.start-nt.start);let wt=0;for(let B=1;B<xt.length;B++){let nt=xt[wt],j=xt[B],bt=nt.start+nt.count,dt=rt(j.start,E.width,4),_t=rt(nt.start,E.width,4);j.start<=bt+1&&dt===_t&&rt(j.start+j.count-1,E.width,4)===dt?nt.count=Math.max(nt.count,j.start+j.count-nt.start):(++wt,xt[wt]=j)}xt.length=wt+1;let Q=e.getParameter(i.UNPACK_ROW_LENGTH),tt=e.getParameter(i.UNPACK_SKIP_PIXELS),vt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,E.width);for(let B=0,nt=xt.length;B<nt;B++){let j=xt[B],bt=Math.floor(j.start/4),dt=Math.ceil(j.count/4),_t=bt%E.width,kt=Math.floor(bt/E.width),he=dt,ct=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,_t),e.pixelStorei(i.UNPACK_SKIP_ROWS,kt),e.texSubImage2D(i.TEXTURE_2D,0,_t,kt,he,ct,$,lt,E.data)}C.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,Q),e.pixelStorei(i.UNPACK_SKIP_PIXELS,tt),e.pixelStorei(i.UNPACK_SKIP_ROWS,vt)}}function gt(C,E,$){let lt=i.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(lt=i.TEXTURE_2D_ARRAY),E.isData3DTexture&&(lt=i.TEXTURE_3D);let st=re(C,E),xt=E.source;e.bindTexture(lt,C.__webglTexture,i.TEXTURE0+$);let wt=n.get(xt);if(xt.version!==wt.__version||st===!0){if(e.activeTexture(i.TEXTURE0+$),(typeof ImageBitmap!="undefined"&&E.image instanceof ImageBitmap)===!1){let ct=be.getPrimaries(be.workingColorSpace),Wt=E.colorSpace===cs?null:be.getPrimaries(E.colorSpace),ae=E.colorSpace===cs||ct===Wt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ae)}e.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment);let tt=y(E.image,!1,s.maxTextureSize);tt=qt(E,tt);let vt=r.convert(E.format,E.colorSpace),B=r.convert(E.type),nt=T(E.internalFormat,vt,B,E.normalized,E.colorSpace,E.isVideoTexture);ee(lt,E);let j,bt=E.mipmaps,dt=E.isVideoTexture!==!0,_t=wt.__version===void 0||st===!0,kt=xt.dataReady,he=b(E,tt);if(E.isDepthTexture)nt=_(E.format===ls,E.type),_t&&(dt?e.texStorage2D(i.TEXTURE_2D,1,nt,tt.width,tt.height):e.texImage2D(i.TEXTURE_2D,0,nt,tt.width,tt.height,0,vt,B,null));else if(E.isDataTexture)if(bt.length>0){dt&&_t&&e.texStorage2D(i.TEXTURE_2D,he,nt,bt[0].width,bt[0].height);for(let ct=0,Wt=bt.length;ct<Wt;ct++)j=bt[ct],dt?kt&&e.texSubImage2D(i.TEXTURE_2D,ct,0,0,j.width,j.height,vt,B,j.data):e.texImage2D(i.TEXTURE_2D,ct,nt,j.width,j.height,0,vt,B,j.data);E.generateMipmaps=!1}else dt?(_t&&e.texStorage2D(i.TEXTURE_2D,he,nt,tt.width,tt.height),kt&&Mt(E,tt,vt,B)):e.texImage2D(i.TEXTURE_2D,0,nt,tt.width,tt.height,0,vt,B,tt.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){dt&&_t&&e.texStorage3D(i.TEXTURE_2D_ARRAY,he,nt,bt[0].width,bt[0].height,tt.depth);for(let ct=0,Wt=bt.length;ct<Wt;ct++)if(j=bt[ct],E.format!==Ai)if(vt!==null)if(dt){if(kt)if(E.layerUpdates.size>0){let ae=Ju(j.width,j.height,E.format,E.type);for(let Rt of E.layerUpdates){let Be=j.data.subarray(Rt*ae/j.data.BYTES_PER_ELEMENT,(Rt+1)*ae/j.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ct,0,0,Rt,j.width,j.height,1,vt,Be)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ct,0,0,0,j.width,j.height,tt.depth,vt,j.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ct,nt,j.width,j.height,tt.depth,0,j.data,0,0);else $t("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else dt?kt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,ct,0,0,0,j.width,j.height,tt.depth,vt,B,j.data):e.texImage3D(i.TEXTURE_2D_ARRAY,ct,nt,j.width,j.height,tt.depth,0,vt,B,j.data);E.layerUpdates.size>0&&E.clearLayerUpdates()}else{dt&&_t&&e.texStorage2D(i.TEXTURE_2D,he,nt,bt[0].width,bt[0].height);for(let ct=0,Wt=bt.length;ct<Wt;ct++)j=bt[ct],E.format!==Ai?vt!==null?dt?kt&&e.compressedTexSubImage2D(i.TEXTURE_2D,ct,0,0,j.width,j.height,vt,j.data):e.compressedTexImage2D(i.TEXTURE_2D,ct,nt,j.width,j.height,0,j.data):$t("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):dt?kt&&e.texSubImage2D(i.TEXTURE_2D,ct,0,0,j.width,j.height,vt,B,j.data):e.texImage2D(i.TEXTURE_2D,ct,nt,j.width,j.height,0,vt,B,j.data)}else if(E.isDataArrayTexture)if(dt){if(_t&&e.texStorage3D(i.TEXTURE_2D_ARRAY,he,nt,tt.width,tt.height,tt.depth),kt)if(E.layerUpdates.size>0){let ct=Ju(tt.width,tt.height,E.format,E.type);for(let Wt of E.layerUpdates){let ae=tt.data.subarray(Wt*ct/tt.data.BYTES_PER_ELEMENT,(Wt+1)*ct/tt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Wt,tt.width,tt.height,1,vt,B,ae)}E.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,tt.width,tt.height,tt.depth,vt,B,tt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,nt,tt.width,tt.height,tt.depth,0,vt,B,tt.data);else if(E.isData3DTexture)dt?(_t&&e.texStorage3D(i.TEXTURE_3D,he,nt,tt.width,tt.height,tt.depth),kt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,tt.width,tt.height,tt.depth,vt,B,tt.data)):e.texImage3D(i.TEXTURE_3D,0,nt,tt.width,tt.height,tt.depth,0,vt,B,tt.data);else if(E.isFramebufferTexture){if(_t)if(dt)e.texStorage2D(i.TEXTURE_2D,he,nt,tt.width,tt.height);else{let ct=tt.width,Wt=tt.height;for(let ae=0;ae<he;ae++)e.texImage2D(i.TEXTURE_2D,ae,nt,ct,Wt,0,vt,B,null),ct>>=1,Wt>>=1}}else if(E.isHTMLTexture){if("texElementImage2D"in i){let ct=i.canvas;if(ct.hasAttribute("layoutsubtree")||ct.setAttribute("layoutsubtree","true"),tt.parentNode!==ct){ct.appendChild(tt),d.add(E),ct.onpaint=Wt=>{let ae=Wt.changedElements;for(let Rt of d)ae.includes(Rt.image)&&(Rt.needsUpdate=!0)},ct.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,tt);else{let ae=i.RGBA,Rt=i.RGBA,Be=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,ae,Rt,Be,tt)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(bt.length>0){if(dt&&_t){let ct=Kt(bt[0]);e.texStorage2D(i.TEXTURE_2D,he,nt,ct.width,ct.height)}for(let ct=0,Wt=bt.length;ct<Wt;ct++)j=bt[ct],dt?kt&&e.texSubImage2D(i.TEXTURE_2D,ct,0,0,vt,B,j):e.texImage2D(i.TEXTURE_2D,ct,nt,vt,B,j);E.generateMipmaps=!1}else if(dt){if(_t){let ct=Kt(tt);e.texStorage2D(i.TEXTURE_2D,he,nt,ct.width,ct.height)}kt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,vt,B,tt)}else e.texImage2D(i.TEXTURE_2D,0,nt,vt,B,tt);v(E)&&E.mipmapsAutoUpdate===!0&&M(lt),wt.__version=xt.version,E.onUpdate&&E.onUpdate(E)}C.__version=E.version}function Lt(C,E,$){if(E.image.length!==6)return;let lt=re(C,E),st=E.source;e.bindTexture(i.TEXTURE_CUBE_MAP,C.__webglTexture,i.TEXTURE0+$);let xt=n.get(st);if(st.version!==xt.__version||lt===!0){e.activeTexture(i.TEXTURE0+$);let wt=be.getPrimaries(be.workingColorSpace),Q=E.colorSpace===cs?null:be.getPrimaries(E.colorSpace),tt=E.colorSpace===cs||wt===Q?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,tt);let vt=E.isCompressedTexture||E.image[0].isCompressedTexture,B=E.image[0]&&E.image[0].isDataTexture,nt=[];for(let Rt=0;Rt<6;Rt++)!vt&&!B?nt[Rt]=y(E.image[Rt],!0,s.maxCubemapSize):nt[Rt]=B?E.image[Rt].image:E.image[Rt],nt[Rt]=qt(E,nt[Rt]);let j=nt[0],bt=r.convert(E.format,E.colorSpace),dt=r.convert(E.type),_t=T(E.internalFormat,bt,dt,E.normalized,E.colorSpace),kt=E.isVideoTexture!==!0,he=xt.__version===void 0||lt===!0,ct=st.dataReady,Wt=b(E,j);ee(i.TEXTURE_CUBE_MAP,E);let ae;if(E.isDepthTexture){if(_t=_(E.format===ls,E.type),he)if(kt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,_t,j.width,j.height);else for(let Rt=0;Rt<6;Rt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,0,_t,j.width,j.height,0,bt,dt,null)}else if(vt){kt&&he&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Wt,_t,j.width,j.height);for(let Rt=0;Rt<6;Rt++){ae=nt[Rt].mipmaps;for(let Be=0;Be<ae.length;Be++){let mn=ae[Be];E.format!==Ai?bt!==null?kt?ct&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,Be,0,0,mn.width,mn.height,bt,mn.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,Be,_t,mn.width,mn.height,0,mn.data):$t("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):kt?ct&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,Be,0,0,mn.width,mn.height,bt,dt,mn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,Be,_t,mn.width,mn.height,0,bt,dt,mn.data)}}}else{if(ae=E.mipmaps,kt&&he){ae.length>0&&Wt++;let Rt=Kt(nt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Wt,_t,Rt.width,Rt.height)}for(let Rt=0;Rt<6;Rt++)if(B){kt?ct&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,0,0,0,nt[Rt].width,nt[Rt].height,bt,dt,nt[Rt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,0,_t,nt[Rt].width,nt[Rt].height,0,bt,dt,nt[Rt].data);for(let Be=0;Be<ae.length;Be++){let ys=ae[Be].image[Rt].image;kt?ct&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,Be+1,0,0,ys.width,ys.height,bt,dt,ys.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,Be+1,_t,ys.width,ys.height,0,bt,dt,ys.data)}}else{kt?ct&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,0,0,0,bt,dt,nt[Rt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,0,_t,bt,dt,nt[Rt]);for(let Be=0;Be<ae.length;Be++){let mn=ae[Be];kt?ct&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,Be+1,0,0,bt,dt,mn.image[Rt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,Be+1,_t,bt,dt,mn.image[Rt])}}}v(E)&&E.mipmapsAutoUpdate===!0&&M(i.TEXTURE_CUBE_MAP),xt.__version=st.version,E.onUpdate&&E.onUpdate(E)}C.__version=E.version}function At(C,E,$,lt,st,xt){let wt=r.convert($.format,$.colorSpace),Q=r.convert($.type),tt=T($.internalFormat,wt,Q,$.normalized,$.colorSpace),vt=n.get(E),B=n.get($);if(B.__renderTarget=E,!vt.__hasExternalTextures){let nt=Math.max(1,E.width>>xt),j=Math.max(1,E.height>>xt);st===i.TEXTURE_3D||st===i.TEXTURE_2D_ARRAY?e.texImage3D(st,xt,tt,nt,j,E.depth,0,wt,Q,null):e.texImage2D(st,xt,tt,nt,j,0,wt,Q,null)}e.bindFramebuffer(i.FRAMEBUFFER,C),Et(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,lt,st,B.__webglTexture,0,ke(E)):(st===i.TEXTURE_2D||st>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&st<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,lt,st,B.__webglTexture,xt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function ie(C,E,$){if(i.bindRenderbuffer(i.RENDERBUFFER,C),E.depthBuffer){let lt=E.depthTexture,st=lt&&lt.isDepthTexture?lt.type:null,xt=_(E.stencilBuffer,st),wt=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Et(E)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ke(E),xt,E.width,E.height):$?i.renderbufferStorageMultisample(i.RENDERBUFFER,ke(E),xt,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,xt,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,wt,i.RENDERBUFFER,C)}else{let lt=E.textures;for(let st=0;st<lt.length;st++){let xt=lt[st],wt=r.convert(xt.format,xt.colorSpace),Q=r.convert(xt.type),tt=T(xt.internalFormat,wt,Q,xt.normalized,xt.colorSpace);Et(E)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ke(E),tt,E.width,E.height):$?i.renderbufferStorageMultisample(i.RENDERBUFFER,ke(E),tt,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,tt,E.width,E.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ht(C,E,$){let lt=E.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,C),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let st=n.get(E.depthTexture);st.__renderTarget=E;let xt=lt?E.depthTexture.image[0]:E.depthTexture.image;(!st.__webglTexture||xt.width!==E.width||xt.height!==E.height)&&(xt.width=E.width,xt.height=E.height,E.depthTexture.needsUpdate=!0),lt?ut(E.depthTexture,0):it(E.depthTexture,0);let wt=st.__webglTexture,Q=ke(E),tt=lt?i.TEXTURE_CUBE_MAP_POSITIVE_X+$:i.TEXTURE_2D,vt=E.depthTexture.format===ls?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(E.depthTexture.format===is)Et(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,vt,tt,wt,0,Q):i.framebufferTexture2D(i.FRAMEBUFFER,vt,tt,wt,0);else if(E.depthTexture.format===ls)Et(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,vt,tt,wt,0,Q):i.framebufferTexture2D(i.FRAMEBUFFER,vt,tt,wt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function me(C){let E=n.get(C),$=C.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==C.depthTexture){let lt=C.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),lt){let st=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,lt.removeEventListener("dispose",st)};lt.addEventListener("dispose",st),E.__depthDisposeCallback=st}E.__boundDepthTexture=lt}if(C.depthTexture&&!E.__autoAllocateDepthBuffer)if($)for(let lt=0;lt<6;lt++)Ht(E.__webglFramebuffer[lt],C,lt);else C.texture.mipmaps.length>0?Ht(E.__webglFramebuffer[0],C,0):Ht(E.__webglFramebuffer,C,0);else if($){E.__webglDepthbuffer=[];for(let lt=0;lt<6;lt++)if(e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[lt]),E.__webglDepthbuffer[lt]===void 0)E.__webglDepthbuffer[lt]=i.createRenderbuffer(),ie(E.__webglDepthbuffer[lt],C,!1);else{let st=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,xt=E.__webglDepthbuffer[lt];i.bindRenderbuffer(i.RENDERBUFFER,xt),i.framebufferRenderbuffer(i.FRAMEBUFFER,st,i.RENDERBUFFER,xt)}}else if(C.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=i.createRenderbuffer(),ie(E.__webglDepthbuffer,C,!1);else{let st=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,xt=E.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,xt),i.framebufferRenderbuffer(i.FRAMEBUFFER,st,i.RENDERBUFFER,xt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function ye(C,E,$){let lt=n.get(C);E!==void 0&&At(lt.__webglFramebuffer,C,C.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),$!==void 0&&me(C)}function Re(C){let E=C.texture,$=n.get(C),lt=n.get(E);C.addEventListener("dispose",N),R(C);let st=C.textures,xt=C.isWebGLCubeRenderTarget===!0,wt=st.length>1;if(wt||(lt.__webglTexture===void 0&&(lt.__webglTexture=i.createTexture()),lt.__version=E.version,o.memory.textures++),xt){$.__webglFramebuffer=[];for(let Q=0;Q<6;Q++)if(E.mipmaps.length>0){$.__webglFramebuffer[Q]=[];for(let tt=0;tt<E.mipmaps.length;tt++)$.__webglFramebuffer[Q][tt]=i.createFramebuffer()}else $.__webglFramebuffer[Q]=i.createFramebuffer()}else{if(E.mipmaps.length>0){$.__webglFramebuffer=[];for(let Q=0;Q<E.mipmaps.length;Q++)$.__webglFramebuffer[Q]=i.createFramebuffer()}else $.__webglFramebuffer=i.createFramebuffer();if(wt)for(let Q=0,tt=st.length;Q<tt;Q++){let vt=n.get(st[Q]);vt.__webglTexture===void 0&&(vt.__webglTexture=i.createTexture(),o.memory.textures++)}if(C.samples>0&&Et(C)===!1){$.__webglMultisampledFramebuffer=i.createFramebuffer(),$.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,$.__webglMultisampledFramebuffer);for(let Q=0;Q<st.length;Q++){let tt=st[Q];$.__webglColorRenderbuffer[Q]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,$.__webglColorRenderbuffer[Q]);let vt=r.convert(tt.format,tt.colorSpace),B=r.convert(tt.type),nt=T(tt.internalFormat,vt,B,tt.normalized,tt.colorSpace,C.isXRRenderTarget===!0),j=ke(C);i.renderbufferStorageMultisample(i.RENDERBUFFER,j,nt,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Q,i.RENDERBUFFER,$.__webglColorRenderbuffer[Q])}i.bindRenderbuffer(i.RENDERBUFFER,null),C.depthBuffer&&($.__webglDepthRenderbuffer=i.createRenderbuffer(),ie($.__webglDepthRenderbuffer,C,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(xt){e.bindTexture(i.TEXTURE_CUBE_MAP,lt.__webglTexture),ee(i.TEXTURE_CUBE_MAP,E);for(let Q=0;Q<6;Q++)if(E.mipmaps.length>0)for(let tt=0;tt<E.mipmaps.length;tt++)At($.__webglFramebuffer[Q][tt],C,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,tt);else At($.__webglFramebuffer[Q],C,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0);v(E)?M(i.TEXTURE_CUBE_MAP):E.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),e.unbindTexture()}else if(wt){for(let Q=0,tt=st.length;Q<tt;Q++){let vt=st[Q],B=n.get(vt),nt=i.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(nt=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(nt,B.__webglTexture),ee(nt,vt),At($.__webglFramebuffer,C,vt,i.COLOR_ATTACHMENT0+Q,nt,0),v(vt)&&M(nt)}e.unbindTexture()}else{let Q=i.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(Q=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Q,lt.__webglTexture),ee(Q,E),E.mipmaps.length>0)for(let tt=0;tt<E.mipmaps.length;tt++)At($.__webglFramebuffer[tt],C,E,i.COLOR_ATTACHMENT0,Q,tt);else At($.__webglFramebuffer,C,E,i.COLOR_ATTACHMENT0,Q,0);v(E)?M(Q):E.mipmaps.length>0&&i.texParameteri(Q,i.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),e.unbindTexture()}C.depthBuffer&&me(C)}function H(C){let E=C.textures;for(let $=0,lt=E.length;$<lt;$++){let st=E[$];if(v(st)&&st.mipmapsAutoUpdate===!0){let xt=S(C),wt=n.get(st).__webglTexture;e.bindTexture(xt,wt),M(xt),e.unbindTexture()}}}let an=[];function pe(C){if(C.samples>0){if(Et(C)===!1){let E=C.textures,$=C.width,lt=C.height,st=i.COLOR_BUFFER_BIT,xt=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,wt=n.get(C),Q=E.length>1;if(Q)for(let vt=0;vt<E.length;vt++)e.bindFramebuffer(i.FRAMEBUFFER,wt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+vt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,wt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+vt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,wt.__webglMultisampledFramebuffer),C.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,wt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,wt.__webglFramebuffer);for(let vt=0;vt<E.length;vt++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(st|=i.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(st|=i.STENCIL_BUFFER_BIT)),Q){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,wt.__webglColorRenderbuffer[vt]);let B=n.get(E[vt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,B,0)}i.blitFramebuffer(0,0,$,lt,0,0,$,lt,st,i.NEAREST),l===!0&&(an.length=0,an.push(i.COLOR_ATTACHMENT0+vt),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&an.push(xt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,an))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Q)for(let vt=0;vt<E.length;vt++){e.bindFramebuffer(i.FRAMEBUFFER,wt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+vt,i.RENDERBUFFER,wt.__webglColorRenderbuffer[vt]);let B=n.get(E[vt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,wt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+vt,i.TEXTURE_2D,B,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,wt.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&l){let E=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[E])}}}function ke(C){return Math.min(s.maxSamples,C.samples)}function Et(C){let E=n.get(C);return C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function tn(C){let E=o.render.frame;h.get(C)!==E&&(h.set(C,E),C.update())}function qt(C,E){let $=C.colorSpace,lt=C.format,st=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||$!==Uo&&$!==cs&&(be.getTransfer($)===Ne?(lt!==Ai||st!==Zn)&&$t("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Jt("WebGLTextures: Unsupported texture color space:",$)),E}function Kt(C){return typeof HTMLImageElement!="undefined"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame!="undefined"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=Y,this.resetTextureUnits=V,this.getTextureUnits=X,this.setTextureUnits=K,this.setTexture2D=it,this.setTexture2DArray=ht,this.setTexture3D=It,this.setTextureCube=ut,this.rebindTextures=ye,this.setupRenderTarget=Re,this.updateRenderTargetMipmap=H,this.updateMultisampleRenderTarget=pe,this.setupDepthRenderbuffer=me,this.setupFrameBufferTexture=At,this.useMultisampledRTT=Et,this.dispose=L}function Iv(i,t){function e(n,s=cs){let r,o=be.getTransfer(s);if(n===Zn)return i.UNSIGNED_BYTE;if(n===sc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===rc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Uu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Fu)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Du)return i.BYTE;if(n===Nu)return i.SHORT;if(n===ao)return i.UNSIGNED_SHORT;if(n===ic)return i.INT;if(n===wi)return i.UNSIGNED_INT;if(n===hi)return i.FLOAT;if(n===Ti)return i.HALF_FLOAT;if(n===Bu)return i.ALPHA;if(n===Ou)return i.RGB;if(n===Ai)return i.RGBA;if(n===is)return i.DEPTH_COMPONENT;if(n===ls)return i.DEPTH_STENCIL;if(n===oc)return i.RED;if(n===ac)return i.RED_INTEGER;if(n===Us)return i.RG;if(n===lc)return i.RG_INTEGER;if(n===cc)return i.RGBA_INTEGER;if(n===ga||n===xa||n===_a||n===ya)if(o===Ne)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ga)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===xa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===_a)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ya)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ga)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===xa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===_a)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ya)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===hc||n===uc||n===dc||n===fc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===hc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===uc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===dc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===fc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===pc||n===mc||n===gc||n===xc||n===_c||n===Ma||n===yc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===pc||n===mc)return o===Ne?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===gc)return o===Ne?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===xc)return r.COMPRESSED_R11_EAC;if(n===_c)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Ma)return r.COMPRESSED_RG11_EAC;if(n===yc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Mc||n===vc||n===bc||n===Sc||n===Ec||n===wc||n===Tc||n===Ac||n===Rc||n===Cc||n===Ic||n===Pc||n===Lc||n===Dc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Mc)return o===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===vc)return o===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===bc)return o===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Sc)return o===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ec)return o===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===wc)return o===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Tc)return o===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ac)return o===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Rc)return o===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Cc)return o===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ic)return o===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Pc)return o===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Lc)return o===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Dc)return o===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Nc||n===Uc||n===Fc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Nc)return o===Ne?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Uc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Fc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Bc||n===Oc||n===va||n===zc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Bc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Oc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===va)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===zc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===cr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Pv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Lv=`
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

}`,hd=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Jo(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Hi({vertexShader:Pv,fragmentShader:Lv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Gt(new os(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},ud=class extends Fi{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,d=null,u=null,m=null,p=null,x=typeof XRWebGLBinding!="undefined",f=new hd,g={},y=e.getContextAttributes(),v=null,M=null,S=[],T=[],_=new yt,b=null,R=null,I=new vn;I.viewport=new Je;let A=new vn;A.viewport=new Je;let N=[I,A],G=new jl,D=null,L=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(z){let it=S[z];return it===void 0&&(it=new $r,S[z]=it),it.getTargetRaySpace()},this.getControllerGrip=function(z){let it=S[z];return it===void 0&&(it=new $r,S[z]=it),it.getGripSpace()},this.getHand=function(z){let it=S[z];return it===void 0&&(it=new $r,S[z]=it),it.getHandSpace()};function k(z){let it=T.indexOf(z.inputSource);if(it===-1)return;let ht=S[it];ht!==void 0&&(ht.update(z.inputSource,z.frame,c||o),ht.dispatchEvent({type:z.type,data:z.inputSource}))}function U(){s.removeEventListener("select",k),s.removeEventListener("selectstart",k),s.removeEventListener("selectend",k),s.removeEventListener("squeeze",k),s.removeEventListener("squeezestart",k),s.removeEventListener("squeezeend",k),s.removeEventListener("end",U),s.removeEventListener("inputsourceschange",W);for(let z=0;z<S.length;z++){let it=T[z];it!==null&&(T[z]=null,S[z].disconnect(it))}D=null,L=null,f.reset();for(let z in g)delete g[z];if(t.setRenderTarget(v),m=null,u=null,d=null,s=null,M=null,Y.stop(),n.isPresenting=!1,t.setPixelRatio(b),t.setSize(_.width,_.height,!1),R!==null){let z=R.camera;z.fov=R.fov,z.zoom=R.zoom,z.updateProjectionMatrix(),R=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(z){r=z,n.isPresenting===!0&&$t("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(z){a=z,n.isPresenting===!0&&$t("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(z){c=z},this.getBaseLayer=function(){return u!==null?u:m},this.getBinding=function(){return d===null&&x&&(d=new XRWebGLBinding(s,e)),d},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(z){if(s=z,s!==null){if(v=t.getRenderTarget(),s.addEventListener("select",k),s.addEventListener("selectstart",k),s.addEventListener("selectend",k),s.addEventListener("squeeze",k),s.addEventListener("squeezestart",k),s.addEventListener("squeezeend",k),s.addEventListener("end",U),s.addEventListener("inputsourceschange",W),y.xrCompatible!==!0&&await e.makeXRCompatible(),b=t.getPixelRatio(),t.getSize(_),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let ht=null,It=null,ut=null;y.depth&&(ut=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ht=y.stencil?ls:is,It=y.stencil?cr:wi);let Ut={colorFormat:e.RGBA8,depthFormat:ut,scaleFactor:r};d=this.getBinding(),u=d.createProjectionLayer(Ut),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),M=new ii(u.textureWidth,u.textureHeight,{format:Ai,type:Zn,depthTexture:new rs(u.textureWidth,u.textureHeight,It,void 0,void 0,void 0,void 0,void 0,void 0,ht),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let ht={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(s,e,ht),s.updateRenderState({baseLayer:m}),t.setPixelRatio(1),t.setSize(m.framebufferWidth,m.framebufferHeight,!1),M=new ii(m.framebufferWidth,m.framebufferHeight,{format:Ai,type:Zn,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1,storeMultisampledDepthBuffer:m.ignoreDepthValues===!1,storeMultisampledStencilBuffer:m.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Y.setContext(s),Y.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return f.getDepthTexture()};function W(z){for(let it=0;it<z.removed.length;it++){let ht=z.removed[it],It=T.indexOf(ht);It>=0&&(T[It]=null,S[It].disconnect(ht))}for(let it=0;it<z.added.length;it++){let ht=z.added[it],It=T.indexOf(ht);if(It===-1){for(let Ut=0;Ut<S.length;Ut++)if(Ut>=T.length){T.push(ht),It=Ut;break}else if(T[Ut]===null){T[Ut]=ht,It=Ut;break}if(It===-1)break}let ut=S[It];ut&&ut.connect(ht)}}function F(z,it){it===null?z.matrixWorld.copy(z.matrix):z.matrixWorld.multiplyMatrices(it.matrixWorld,z.matrix),z.matrixWorldInverse.copy(z.matrixWorld).invert()}this.updateCamera=function(z){if(s===null)return;let it=z.near,ht=z.far;f.texture!==null&&(f.depthNear>0&&(it=f.depthNear),f.depthFar>0&&(ht=f.depthFar)),G.near=A.near=I.near=it,G.far=A.far=I.far=ht,(D!==G.near||L!==G.far)&&(s.updateRenderState({depthNear:G.near,depthFar:G.far}),D=G.near,L=G.far),G.layers.mask=z.layers.mask|6,I.layers.mask=G.layers.mask&-5,A.layers.mask=G.layers.mask&-3;let It=z.parent,ut=G.cameras;F(G,It);for(let Ut=0;Ut<ut.length;Ut++)F(ut[Ut],It);G.projectionMatrix.copy(I.projectionMatrix),G.projectionMatrixInverse.copy(I.projectionMatrixInverse),R===null&&z.isPerspectiveCamera&&(R={camera:z,fov:z.fov,zoom:z.zoom}),V(z,G,It)};function V(z,it,ht){ht===null?z.matrix.copy(it.matrixWorld):(z.matrix.copy(ht.matrixWorld),z.matrix.invert(),z.matrix.multiply(it.matrixWorld)),z.matrix.decompose(z.position,z.quaternion,z.scale),z.updateMatrixWorld(!0),z.projectionMatrix.copy(it.projectionMatrix),z.projectionMatrixInverse.copy(it.projectionMatrixInverse),z.isPerspectiveCamera&&(z.fov=Oo*2*Math.atan(1/z.projectionMatrix.elements[5]),z.zoom=1)}this.getCamera=function(){return G},this.getFoveation=function(){if(!(u===null&&m===null))return l},this.setFoveation=function(z){l=z,u!==null&&(u.fixedFoveation=z),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=z)},this.hasDepthSensing=function(){return f.texture!==null},this.getDepthSensingMesh=function(){return f.getMesh(G)},this.getCameraTexture=function(z){return g[z]};let X=null;function K(z,it){if(h=it.getViewerPose(c||o),p=it,h!==null){let ht=h.views;m!==null&&(t.setRenderTargetFramebuffer(M,m.framebuffer),t.setRenderTarget(M));let It=!1;ht.length!==G.cameras.length&&(G.cameras.length=0,It=!0);for(let Vt=0;Vt<ht.length;Vt++){let ee=ht[Vt],re=null;if(m!==null)re=m.getViewport(ee);else{let Mt=d.getViewSubImage(u,ee);re=Mt.viewport,Vt===0&&(t.setRenderTargetTextures(M,Mt.colorTexture,Mt.depthStencilTexture),t.setRenderTarget(M))}let rt=N[Vt];rt===void 0&&(rt=new vn,rt.layers.enable(Vt),rt.viewport=new Je,N[Vt]=rt),rt.matrix.fromArray(ee.transform.matrix),rt.matrix.decompose(rt.position,rt.quaternion,rt.scale),rt.projectionMatrix.fromArray(ee.projectionMatrix),rt.projectionMatrixInverse.copy(rt.projectionMatrix).invert(),rt.viewport.set(re.x,re.y,re.width,re.height),Vt===0&&(G.matrix.copy(rt.matrix),G.matrix.decompose(G.position,G.quaternion,G.scale)),It===!0&&G.cameras.push(rt)}let ut=s.enabledFeatures;if(ut&&ut.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){d=n.getBinding();let Vt=d.getDepthInformation(ht[0]);Vt&&Vt.isValid&&Vt.texture&&f.init(Vt,s.renderState)}if(ut&&ut.includes("camera-access")&&x){t.state.unbindTexture(),d=n.getBinding();for(let Vt=0;Vt<ht.length;Vt++){let ee=ht[Vt].camera;if(ee){let re=g[ee];re||(re=new Jo,g[ee]=re);let rt=d.getCameraImage(ee);re.sourceTexture=rt}}}}for(let ht=0;ht<S.length;ht++){let It=T[ht],ut=S[ht];It!==null&&ut!==void 0&&ut.update(It,it,c||o)}X&&X(z,it),it.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:it}),p=null}let Y=new n0;Y.setAnimationLoop(K),this.setAnimationLoop=function(z){X=z},this.dispose=function(){}}},Dv=new Qt,d0=new jt;d0.set(-1,0,0,0,1,0,0,0,1);function Nv(i,t){function e(f,g){f.matrixAutoUpdate===!0&&f.updateMatrix(),g.value.copy(f.matrix)}function n(f,g){g.color.getRGB(f.fogColor.value,Yu(i)),g.isFog?(f.fogNear.value=g.near,f.fogFar.value=g.far):g.isFogExp2&&(f.fogDensity.value=g.density)}function s(f,g,y,v,M){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(f,g):g.isMeshLambertMaterial?(r(f,g),g.envMap&&(f.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(f,g),d(f,g)):g.isMeshPhongMaterial?(r(f,g),h(f,g),g.envMap&&(f.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(f,g),u(f,g),g.isMeshPhysicalMaterial&&m(f,g,M)):g.isMeshMatcapMaterial?(r(f,g),p(f,g)):g.isMeshDepthMaterial?r(f,g):g.isMeshDistanceMaterial?(r(f,g),x(f,g)):g.isMeshNormalMaterial?r(f,g):g.isLineBasicMaterial?(o(f,g),g.isLineDashedMaterial&&a(f,g)):g.isPointsMaterial?l(f,g,y,v):g.isSpriteMaterial?c(f,g):g.isShadowMaterial?(f.color.value.copy(g.color),f.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(f,g){f.opacity.value=g.opacity,g.color&&f.diffuse.value.copy(g.color),g.emissive&&f.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(f.map.value=g.map,e(g.map,f.mapTransform)),g.alphaMap&&(f.alphaMap.value=g.alphaMap,e(g.alphaMap,f.alphaMapTransform)),g.bumpMap&&(f.bumpMap.value=g.bumpMap,e(g.bumpMap,f.bumpMapTransform),f.bumpScale.value=g.bumpScale,g.side===En&&(f.bumpScale.value*=-1)),g.normalMap&&(f.normalMap.value=g.normalMap,e(g.normalMap,f.normalMapTransform),f.normalScale.value.copy(g.normalScale),g.side===En&&f.normalScale.value.negate()),g.displacementMap&&(f.displacementMap.value=g.displacementMap,e(g.displacementMap,f.displacementMapTransform),f.displacementScale.value=g.displacementScale,f.displacementBias.value=g.displacementBias),g.emissiveMap&&(f.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,f.emissiveMapTransform)),g.specularMap&&(f.specularMap.value=g.specularMap,e(g.specularMap,f.specularMapTransform)),g.alphaTest>0&&(f.alphaTest.value=g.alphaTest);let y=t.get(g),v=y.envMap,M=y.envMapRotation;v&&(f.envMap.value=v,f.envMapRotation.value.setFromMatrix4(Dv.makeRotationFromEuler(M)).transpose(),v.isCubeTexture&&v.isRenderTargetTexture===!1&&f.envMapRotation.value.premultiply(d0),f.reflectivity.value=g.reflectivity,f.ior.value=g.ior,f.refractionRatio.value=g.refractionRatio),g.lightMap&&(f.lightMap.value=g.lightMap,f.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,f.lightMapTransform)),g.aoMap&&(f.aoMap.value=g.aoMap,f.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,f.aoMapTransform))}function o(f,g){f.diffuse.value.copy(g.color),f.opacity.value=g.opacity,g.map&&(f.map.value=g.map,e(g.map,f.mapTransform))}function a(f,g){f.dashSize.value=g.dashSize,f.totalSize.value=g.dashSize+g.gapSize,f.scale.value=g.scale}function l(f,g,y,v){f.diffuse.value.copy(g.color),f.opacity.value=g.opacity,f.size.value=g.size*y,f.scale.value=v*.5,g.map&&(f.map.value=g.map,e(g.map,f.uvTransform)),g.alphaMap&&(f.alphaMap.value=g.alphaMap,e(g.alphaMap,f.alphaMapTransform)),g.alphaTest>0&&(f.alphaTest.value=g.alphaTest)}function c(f,g){f.diffuse.value.copy(g.color),f.opacity.value=g.opacity,f.rotation.value=g.rotation,g.map&&(f.map.value=g.map,e(g.map,f.mapTransform)),g.alphaMap&&(f.alphaMap.value=g.alphaMap,e(g.alphaMap,f.alphaMapTransform)),g.alphaTest>0&&(f.alphaTest.value=g.alphaTest)}function h(f,g){f.specular.value.copy(g.specular),f.shininess.value=Math.max(g.shininess,1e-4)}function d(f,g){g.gradientMap&&(f.gradientMap.value=g.gradientMap)}function u(f,g){f.metalness.value=g.metalness,g.metalnessMap&&(f.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,f.metalnessMapTransform)),f.roughness.value=g.roughness,g.roughnessMap&&(f.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,f.roughnessMapTransform)),g.envMap&&(f.envMapIntensity.value=g.envMapIntensity)}function m(f,g,y){f.ior.value=g.ior,g.diffuseRoughness>0&&(f.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(f.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,f.diffuseRoughnessMapTransform))),g.sheen>0&&(f.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),f.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(f.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,f.sheenColorMapTransform)),g.sheenRoughnessMap&&(f.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,f.sheenRoughnessMapTransform))),g.clearcoat>0&&(f.clearcoat.value=g.clearcoat,f.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(f.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,f.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(f.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,f.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(f.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,f.clearcoatNormalMapTransform),f.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===En&&f.clearcoatNormalScale.value.negate())),g.dispersion>0&&(f.dispersion.value=g.dispersion),g.retroreflectivity>0&&(f.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(f.iridescence.value=g.iridescence,f.iridescenceIOR.value=g.iridescenceIOR,f.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,f.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(f.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,f.iridescenceMapTransform)),g.iridescenceThicknessMap&&(f.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,f.iridescenceThicknessMapTransform))),g.transmission>0&&(f.transmission.value=g.transmission,f.transmissionSamplerMap.value=y.texture,f.transmissionSamplerSize.value.set(y.width,y.height),g.transmissionMap&&(f.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,f.transmissionMapTransform)),f.thickness.value=g.thickness,g.thicknessMap&&(f.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,f.thicknessMapTransform)),f.attenuationDistance.value=g.attenuationDistance,f.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(f.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(f.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,f.anisotropyMapTransform))),f.specularIntensity.value=g.specularIntensity,f.specularColor.value.copy(g.specularColor),g.specularColorMap&&(f.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,f.specularColorMapTransform)),g.specularIntensityMap&&(f.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,f.specularIntensityMapTransform))}function p(f,g){g.matcap&&(f.matcap.value=g.matcap)}function x(f,g){let y=t.get(g).light;f.referencePosition.value.setFromMatrixPosition(y.matrixWorld),f.nearDistance.value=y.shadow.camera.near,f.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Uv(i,t,e,n){let s={},r={};function o(y,v){let M=v.program;n.uniformBlockBinding(y,M,s[y.id])}function a(y,v){let M=s[y.id];M===void 0&&(p(y),M=l(y),s[y.id]=M,y.addEventListener("dispose",f));let S=v.program;n.updateUBOMapping(y,S);let T=t.render.frame;r[y.id]!==T&&(c(y),r[y.id]=T)}function l(y){let v=i.createBuffer(),M=y.__size,S=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,v),i.bufferData(i.UNIFORM_BUFFER,M,S),i.bindBuffer(i.UNIFORM_BUFFER,null),v}function c(y){let v=s[y.id],M=y.uniforms,S=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,v);for(let T=0,_=M.length;T<_;T++){let b=M[T];if(Array.isArray(b))for(let R=0,I=b.length;R<I;R++)h(b[R],T,R,S);else h(b,T,0,S)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(y,v,M,S){if(u(y,v,M,S)===!0){let T=y.__offset,_=y.value;if(Array.isArray(_)){let b=0;for(let R=0;R<_.length;R++){let I=_[R],A=x(I,!0);d(I,y.__data,b),b+=A.storage/Float32Array.BYTES_PER_ELEMENT}}else d(_,y.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,T,y.__data)}}function d(y,v,M){typeof y=="number"||typeof y=="boolean"?v[M]=y:y.isMatrix3?(v[M]=y.elements[0],v[M+1]=y.elements[1],v[M+2]=y.elements[2],v[M+3]=0,v[M+4]=y.elements[3],v[M+5]=y.elements[4],v[M+6]=y.elements[5],v[M+7]=0,v[M+8]=y.elements[6],v[M+9]=y.elements[7],v[M+10]=y.elements[8],v[M+11]=0):ArrayBuffer.isView(y)?v.set(y.subarray(0,v.length-M),M):y.toArray(v,M)}function u(y,v,M,S){let T=y.value,_=v+"_"+M;if(Array.isArray(T)){S[_]===void 0&&(S[_]=[]);let b=S[_],R=!1;for(let I=0;I<T.length;I++)m(T[I],b,I)===!0&&(R=!0);return R}return m(T,S,_)}function m(y,v,M){if(v[M]===void 0)return typeof y=="number"||typeof y=="boolean"?v[M]=y:ArrayBuffer.isView(y)?v[M]=y.slice():v[M]=y.clone(),!0;{let S=v[M];if(typeof y=="number"||typeof y=="boolean"){if(S!==y)return v[M]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(S.equals(y)===!1)return S.copy(y),!0}}return!1}function p(y){let v=y.uniforms,M=0,S=16;for(let _=0,b=v.length;_<b;_++){let R=Array.isArray(v[_])?v[_]:[v[_]];for(let I=0,A=R.length;I<A;I++){let N=R[I],G=Array.isArray(N.value)?N.value:[N.value],D=Array.isArray(v[_])||Array.isArray(N.value),L=M;for(let U=0,W=G.length;U<W;U++){let F=G[U],V=x(F,D),X=M%S,K=X%V.boundary,Y=X+K;M+=K,Y!==0&&S-Y<V.storage&&(M+=S-Y),U===0&&(L=M),M+=V.storage}let k=N.type==="int"?Int32Array:N.type==="uint"?Uint32Array:Float32Array;N.__data=new k((M-L)/Float32Array.BYTES_PER_ELEMENT),N.__offset=L}}let T=M%S;return T>0&&(M+=S-T),y.__size=M,y.__cache={},this}function x(y,v){let M={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(M.boundary=4,M.storage=4):y.isVector2?(M.boundary=8,M.storage=8):y.isVector3||y.isColor?(M.boundary=16,M.storage=12):y.isVector4?(M.boundary=16,M.storage=16):y.isMatrix3?(M.boundary=16,M.storage=48):y.isMatrix4?(M.boundary=16,M.storage=64):y.isTexture?$t("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(M.boundary=16,M.storage=y.byteLength):$t("WebGLRenderer: Unsupported uniform value type.",y),v===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function f(y){let v=y.target;v.removeEventListener("dispose",f),i.deleteBuffer(s[v.id]),delete s[v.id],delete r[v.id]}function g(){for(let y in s)i.deleteBuffer(s[y]);s={},r={}}return{bind:o,update:a,dispose:g}}var Fv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Gi=null;function Bv(){return Gi===null&&(Gi=new qo(Fv,16,16,Us,Ti),Gi.name="DFG_LUT",Gi.minFilter=kn,Gi.magFilter=kn,Gi.wrapS=Ui,Gi.wrapT=Ui,Gi.generateMipmaps=!1,Gi.needsUpdate=!0),Gi}var Vc=class{constructor(t={}){let{canvas:e=bp(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1,outputBufferType:m=Zn}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext!="undefined"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;let x=m,f=new Set([cc,lc,ac]),g=new Set([Zn,wi,ao,cr,sc,rc]),y=new Uint32Array(4),v=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[]},S=null,T=null,_=[],b=[],R=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ki,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let I=this,A=!1,N=null,G=null,D=null,L=null;this._outputColorSpace=ni;let k=0,U=0,W=null,F=-1,V=null,X=new Je,K=new Je,Y=null,z=new mt(0),it=0,ht=e.width,It=e.height,ut=1,Ut=null,Ae=null,Vt=new Je(0,0,ht,It),ee=new Je(0,0,ht,It),re=!1,rt=new As,Mt=new Dl,gt=!1,Lt=!1,At=new Qt,ie=new P,Ht=new Je,me={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ye=!1;function Re(){return W===null?ut:1}let H=n;function an(w,O){return e.getContext(w,O)}let pe,ke,Et,tn,qt,Kt,C,E,$,lt,st,xt,wt,Q,tt,vt,B,nt,j,bt,dt,_t,kt;try{let w={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",Wt,!1),e.addEventListener("webglcontextrestored",ae,!1),e.addEventListener("webglcontextcreationerror",Rt,!1),H===null){let O="webgl2";if(H=an(O,w),H===null)throw an(O)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}he()}catch(w){throw e.removeEventListener("webglcontextlost",Wt,!1),e.removeEventListener("webglcontextrestored",ae,!1),e.removeEventListener("webglcontextcreationerror",Rt,!1),Jt("WebGLRenderer: "+w.message),w}function he(){pe=new $y(H),pe.init(),dt=new Iv(H,pe),ke=new By(H,pe,t,dt),Et=new Rv(H,pe),ke.reversedDepthBuffer&&u&&Et.buffers.depth.setReversed(!0),G=H.createFramebuffer(),D=H.createFramebuffer(),L=H.createFramebuffer(),tn=new Ky(H),qt=new pv,Kt=new Cv(H,pe,Et,qt,ke,dt,tn),C=new Yy(I),E=new Qg(H),_t=new Uy(H,E),$=new Zy(H,E,tn,_t),lt=new Qy(H,$,E,_t,tn),nt=new jy(H,ke,Kt),tt=new Oy(qt),st=new fv(I,C,pe,ke,_t,tt),xt=new Nv(I,qt),wt=new gv,Q=new bv(pe),B=new Ny(I,C,Et,lt,p,l),vt=new Av(I,lt,ke),kt=new Uv(H,tn,ke,Et),j=new Fy(H,pe,tn),bt=new Jy(H,pe,tn),tn.programs=st.programs,I.capabilities=ke,I.extensions=pe,I.properties=qt,I.renderLists=wt,I.shadowMap=vt,I.state=Et,I.info=tn}x!==Zn&&(R=new eM(x,e.width,e.height,a,s,r));let ct=new ud(I,H);this.xr=ct,this.getContext=function(){return H},this.getContextAttributes=function(){return H.getContextAttributes()},this.forceContextLoss=function(){let w=pe.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=pe.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return ut},this.setPixelRatio=function(w){w!==void 0&&(ut=w,this.setSize(ht,It,!1))},this.getSize=function(w){return w.set(ht,It)},this.setSize=function(w,O,J=!0){if(ct.isPresenting){$t("WebGLRenderer: Can't change size while VR device is presenting.");return}ht=w,It=O,e.width=Math.floor(w*ut),e.height=Math.floor(O*ut),J===!0&&(e.style.width=w+"px",e.style.height=O+"px"),R!==null&&R.setSize(e.width,e.height),this.setViewport(0,0,w,O)},this.getDrawingBufferSize=function(w){return w.set(ht*ut,It*ut).floor()},this.setDrawingBufferSize=function(w,O,J){ht=w,It=O,ut=J,e.width=Math.floor(w*J),e.height=Math.floor(O*J),this.setViewport(0,0,w,O)},this.setEffects=function(w){if(x===Zn){Jt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(w){for(let O=0;O<w.length;O++)if(w[O].isOutputPass===!0){$t("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}R.setEffects(w||[])},this.getCurrentViewport=function(w){return w.copy(X)},this.getViewport=function(w){return w.copy(Vt)},this.setViewport=function(w,O,J,q){w.isVector4?Vt.set(w.x,w.y,w.z,w.w):Vt.set(w,O,J,q),Et.viewport(X.copy(Vt).multiplyScalar(Re()).round())},this.getScissor=function(w){return w.copy(ee)},this.setScissor=function(w,O,J,q){w.isVector4?ee.set(w.x,w.y,w.z,w.w):ee.set(w,O,J,q),Et.scissor(K.copy(ee).multiplyScalar(Re()).round())},this.getScissorTest=function(){return re},this.setScissorTest=function(w){Et.setScissorTest(re=w)},this.setOpaqueSort=function(w){Ut=w},this.setTransparentSort=function(w){Ae=w},this.getClearColor=function(w){return w.copy(B.getClearColor())},this.setClearColor=function(){B.setClearColor(...arguments)},this.getClearAlpha=function(){return B.getClearAlpha()},this.setClearAlpha=function(){B.setClearAlpha(...arguments)},this.clear=function(w=!0,O=!0,J=!0){let q=0;if(w){let Z=!1;if(W!==null){let Tt=W.texture.format;Z=f.has(Tt)}if(Z){let Tt=W.texture.type,Nt=g.has(Tt),St=B.getClearColor(),Pt=B.getClearAlpha(),zt=St.r,ne=St.g,Me=St.b;Nt?(y[0]=zt,y[1]=ne,y[2]=Me,y[3]=Pt,H.clearBufferuiv(H.COLOR,0,y)):(v[0]=zt,v[1]=ne,v[2]=Me,v[3]=Pt,H.clearBufferiv(H.COLOR,0,v))}else q|=H.COLOR_BUFFER_BIT}O&&(q|=H.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),J&&(q|=H.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),q!==0&&H.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(w){w.setRenderer(this),N=w},this.dispose=function(){e.removeEventListener("webglcontextlost",Wt,!1),e.removeEventListener("webglcontextrestored",ae,!1),e.removeEventListener("webglcontextcreationerror",Rt,!1),B.dispose(),wt.dispose(),Q.dispose(),Kt.dispose(),qt.dispose(),C.dispose(),lt.dispose(),$.dispose(),_t.dispose(),kt.dispose(),st.dispose(),ct.dispose(),ct.removeEventListener("sessionstart",Qd),ct.removeEventListener("sessionend",tf),qs.stop()};function Wt(w){w.preventDefault(),Wu("WebGLRenderer: Context Lost."),A=!0}function ae(){Wu("WebGLRenderer: Context Restored."),A=!1;let w=tn.autoReset,O=vt.enabled,J=vt.autoUpdate,q=vt.needsUpdate,Z=vt.type;he(),tn.autoReset=w,vt.enabled=O,vt.autoUpdate=J,vt.needsUpdate=q,vt.type=Z}function Rt(w){Jt("WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function Be(w){let O=w.target;O.removeEventListener("dispose",Be),mn(O)}function mn(w){ys(w),qt.remove(w)}function ys(w){let O=qt.get(w).programs;O!==void 0&&(O.forEach(function(J){st.releaseProgram(J)}),w.isShaderMaterial&&st.releaseShaderCache(w))}this.renderBufferDirect=function(w,O,J,q,Z,Tt){O===null&&(O=me);let Nt=Z.isMesh&&Z.matrixWorld.determinantAffine()<0,St=Dm(w,O,J,q,Z);Et.setMaterial(q,Nt);let Pt=J.index,zt=1;if(q.wireframe===!0){if(Pt=$.getWireframeAttribute(J),Pt===void 0)return;zt=2}let ne=J.drawRange,Me=J.attributes.position,Ft=ne.start*zt,ve=(ne.start+ne.count)*zt;Tt!==null&&(Ft=Math.max(Ft,Tt.start*zt),ve=Math.min(ve,(Tt.start+Tt.count)*zt)),Pt!==null?(Ft=Math.max(Ft,0),ve=Math.min(ve,Pt.count)):Me!=null&&(Ft=Math.max(Ft,0),ve=Math.min(ve,Me.count));let ln=ve-Ft;if(ln<0||ln===1/0)return;_t.setup(Z,q,St,J,Pt);let Xe,Ge=j;if(Pt!==null&&(Xe=E.get(Pt),Ge=bt,Ge.setIndex(Xe)),Z.isMesh)q.wireframe===!0?(Et.setLineWidth(q.wireframeLinewidth*Re()),Ge.setMode(H.LINES)):Ge.setMode(H.TRIANGLES);else if(Z.isLine){let An=q.linewidth;An===void 0&&(An=1),Et.setLineWidth(An*Re()),Z.isLineSegments?Ge.setMode(H.LINES):Z.isLineLoop?Ge.setMode(H.LINE_LOOP):Ge.setMode(H.LINE_STRIP)}else Z.isPoints?Ge.setMode(H.POINTS):Z.isSprite&&Ge.setMode(H.TRIANGLES);if(Z.isBatchedMesh)if(pe.get("WEBGL_multi_draw"))Ge.renderMultiDraw(Z._multiDrawStarts,Z._multiDrawCounts,Z._multiDrawCount);else{let An=Z._multiDrawStarts,Bt=Z._multiDrawCounts,Hn=Z._multiDrawCount,Pe=Pt?E.get(Pt).bytesPerElement:1,Ys=qt.get(q).currentProgram.getUniforms();for(let Rn=0;Rn<Hn;Rn++)Ys.setValue(H,"_gl_DrawID",Rn),Ge.render(An[Rn]/Pe,Bt[Rn])}else if(Z.isInstancedMesh)Ge.renderInstances(Ft,ln,Z.count);else if(J.isInstancedBufferGeometry){let An=J._maxInstanceCount!==void 0?J._maxInstanceCount:1/0,Bt=Math.min(J.instanceCount,An);Ge.renderInstances(Ft,ln,Bt)}else Ge.render(Ft,ln)};function jd(w,O,J,q){N!==null&&w.isNodeMaterial&&N.setObject(q,w),gt===!0&&tt.setState(w,J,!1),w.transparent===!0&&w.side===hn&&w.forceSinglePass===!1?(w.side=En,w.needsUpdate=!0,So(w,O,q),w.side=Ns,w.needsUpdate=!0,So(w,O,q),w.side=hn):So(w,O,q)}this.compile=function(w,O,J=null){J===null&&(J=w),N!==null&&N.renderStart(w,O,J),T=Q.get(J),T.init(O),b.push(T),J.traverseVisible(function(Z){Z.isLight&&Z.layers.test(O.layers)&&(T.pushLight(Z),Z.castShadow&&T.pushShadow(Z))}),w!==J&&w.traverseVisible(function(Z){Z.isLight&&Z.layers.test(O.layers)&&(T.pushLight(Z),Z.castShadow&&T.pushShadow(Z))}),T.setupLights(),N!==null&&N.updateLights(T.state.lightsArray),Lt=this.localClippingEnabled,gt=tt.init(this.clippingPlanes,Lt),gt===!0&&tt.setGlobalState(this.clippingPlanes,O),N!==null&&vt.render(T.state.shadowsArray,J,O);let q=new Set;return w.traverse(function(Z){if(!(Z.isMesh||Z.isPoints||Z.isLine||Z.isSprite))return;let Tt=Z.material;if(Tt)if(Array.isArray(Tt))for(let Nt=0;Nt<Tt.length;Nt++){let St=Tt[Nt];jd(St,J,O,Z),q.add(St)}else jd(Tt,J,O,Z),q.add(Tt)}),T=b.pop(),N!==null&&N.renderEnd(),q},this.compileAsync=function(w,O,J=null){let q=this.compile(w,O,J);return new Promise(Z=>{function Tt(){if(q.forEach(function(Nt){let Pt=qt.get(Nt).currentProgram;(Pt===void 0||Pt.isReady())&&q.delete(Nt)}),q.size===0){Z(w);return}setTimeout(Tt,10)}pe.get("KHR_parallel_shader_compile")!==null?Tt():setTimeout(Tt,10)})};let Dh=null;function Pm(w){Dh&&Dh(w)}function Qd(){qs.stop()}function tf(){qs.start()}let qs=new n0;qs.setAnimationLoop(Pm),typeof self!="undefined"&&qs.setContext(self),this.setAnimationLoop=function(w){Dh=w,ct.setAnimationLoop(w),w===null?qs.stop():qs.start()},ct.addEventListener("sessionstart",Qd),ct.addEventListener("sessionend",tf),this.render=function(w,O){if(O!==void 0&&O.isCamera!==!0){Jt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;N!==null&&N.renderStart(w,O);let J=ct.enabled===!0&&ct.isPresenting===!0,q=R!==null&&(W===null||J)&&R.begin(I,W);if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),ct.enabled===!0&&ct.isPresenting===!0&&(R===null||R.isCompositing()===!1)&&(ct.cameraAutoUpdate===!0&&ct.updateCamera(O),O=ct.getCamera()),w.isScene===!0&&w.onBeforeRender(I,w,O,W),T=Q.get(w,b.length),T.init(O),T.state.textureUnits=Kt.getTextureUnits(),b.push(T),At.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),O.isArrayCamera?Mt.setFromArrayCamera(O):rt.setFromProjectionMatrix(At,ci,O.reversedDepth),Lt=this.localClippingEnabled,gt=tt.init(this.clippingPlanes,Lt),S=wt.get(w,_.length),S.init(),_.push(S),this.info.render.frame++,ct.enabled===!0&&ct.isPresenting===!0){let Nt=I.xr.getDepthSensingMesh();Nt!==null&&Nh(Nt,O,-1/0,I.sortObjects)}Nh(w,O,0,I.sortObjects),S.finish(),N!==null&&N.updateLights(T.state.lightsArray),I.sortObjects===!0&&S.sort(Ut,Ae),ye=ct.enabled===!1||ct.isPresenting===!1||ct.hasDepthSensing()===!1,ye&&B.addToRenderList(S,w),this.info.autoReset===!0&&this.info.reset(),gt===!0&&tt.beginShadows();let Z=T.state.shadowsArray;if(vt.render(Z,w,O),gt===!0&&tt.endShadows(),(q&&R.hasRenderPass())===!1){let Nt=S.opaque,St=S.transmissive;if(T.setupLights(),O.isArrayCamera){let Pt=O.cameras;if(St.length>0)for(let zt=0,ne=Pt.length;zt<ne;zt++){let Me=Pt[zt];nf(Nt,St,w,Me)}ye&&B.render(w);for(let zt=0,ne=Pt.length;zt<ne;zt++){let Me=Pt[zt];ef(S,w,Me,Me.viewport)}}else St.length>0&&nf(Nt,St,w,O),ye&&B.render(w),ef(S,w,O)}W!==null&&U===0&&(Kt.updateMultisampleRenderTarget(W),Kt.updateRenderTargetMipmap(W)),q&&R.end(I),w.isScene===!0&&w.onAfterRender(I,w,O),_t.resetDefaultState(),F=-1,V=null,b.pop(),b.length>0?(T=b[b.length-1],Kt.setTextureUnits(T.state.textureUnits),gt===!0&&tt.setGlobalState(I.clippingPlanes,T.state.camera)):T=null,_.pop(),_.length>0?S=_[_.length-1]:S=null,N!==null&&N.renderEnd()};function Nh(w,O,J,q){if(w.visible===!1)return;if(w.layers.test(O.layers)){if(w.isGroup)J=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(O);else if(w.isLight)T.pushLight(w),w.castShadow&&T.pushShadow(w);else if(w.isSprite){let Nt=O.isArrayCamera?Mt:rt;if(!w.frustumCulled||w.intersectsFrustum(Nt)){q&&Ht.setFromMatrixPosition(w.matrixWorld).applyMatrix4(At);let St=lt.update(w),Pt=w.material;Pt.visible&&S.push(w,St,Pt,J,Ht.z,null,O)}}else if(w.isMesh||w.isLine||w.isPoints){let Nt=O.isArrayCamera?Mt:rt;if(!w.frustumCulled||w.intersectsFrustum(Nt)){let St=lt.update(w),Pt=w.material;if(q&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),Ht.copy(w.boundingSphere.center)):(St.boundingSphere===null&&St.computeBoundingSphere(),Ht.copy(St.boundingSphere.center)),Ht.applyMatrix4(w.matrixWorld).applyMatrix4(At)),Array.isArray(Pt)){let zt=St.groups;for(let ne=0,Me=zt.length;ne<Me;ne++){let Ft=zt[ne],ve=Pt[Ft.materialIndex];ve&&ve.visible&&S.push(w,St,ve,J,Ht.z,Ft,O)}}else Pt.visible&&S.push(w,St,Pt,J,Ht.z,null,O)}}}let Tt=w.children;for(let Nt=0,St=Tt.length;Nt<St;Nt++)Nh(Tt[Nt],O,J,q)}function ef(w,O,J,q){let{opaque:Z,transmissive:Tt,transparent:Nt}=w;T.setupLightsView(J),gt===!0&&tt.setGlobalState(I.clippingPlanes,J),q&&Et.viewport(X.copy(q)),Z.length>0&&qa(Z,O,J),Tt.length>0&&qa(Tt,O,J),Nt.length>0&&qa(Nt,O,J),Et.buffers.depth.setTest(!0),Et.buffers.depth.setMask(!0),Et.buffers.color.setMask(!0),Et.setPolygonOffset(!1)}function nf(w,O,J,q){if((J.isScene===!0?J.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[q.id]===void 0){let Ft=pe.has("EXT_color_buffer_half_float")||pe.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[q.id]=new ii(1,1,{generateMipmaps:!0,type:Ft?Ti:Zn,minFilter:as,samples:Math.max(4,ke.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:be.workingColorSpace})}let Tt=T.state.transmissionRenderTarget[q.id],Nt=q.viewport||X;Tt.setSize(Nt.z*I.transmissionResolutionScale,Nt.w*I.transmissionResolutionScale);let St=I.getRenderTarget(),Pt=I.getActiveCubeFace(),zt=I.getActiveMipmapLevel();I.setRenderTarget(Tt),I.getClearColor(z),it=I.getClearAlpha(),it<1&&I.setClearColor(16777215,.5),I.clear(),ye&&B.render(J);let ne=I.toneMapping;I.toneMapping=ki;let Me=q.viewport;if(q.viewport!==void 0&&(q.viewport=void 0),T.setupLightsView(q),gt===!0&&tt.setGlobalState(I.clippingPlanes,q),qa(w,J,q),Kt.updateMultisampleRenderTarget(Tt),Kt.updateRenderTargetMipmap(Tt),pe.has("WEBGL_multisampled_render_to_texture")===!1){let Ft=!1;for(let ve=0,ln=O.length;ve<ln;ve++){let Xe=O[ve],{object:Ge,geometry:An,material:Bt,group:Hn}=Xe;if(Bt.side===hn&&Ge.layers.test(q.layers)){let Pe=Bt.side;Bt.side=En,Bt.needsUpdate=!0,sf(Ge,J,q,An,Bt,Hn),Bt.side=Pe,Bt.needsUpdate=!0,Ft=!0}}Ft===!0&&(Kt.updateMultisampleRenderTarget(Tt),Kt.updateRenderTargetMipmap(Tt))}I.setRenderTarget(St,Pt,zt),I.setClearColor(z,it),Me!==void 0&&(q.viewport=Me),I.toneMapping=ne}function qa(w,O,J){let q=O.isScene===!0?O.overrideMaterial:null;for(let Z=0,Tt=w.length;Z<Tt;Z++){let Nt=w[Z],{object:St,geometry:Pt,group:zt}=Nt,ne=Nt.material;ne.allowOverride===!0&&q!==null&&(ne=q),St.layers.test(J.layers)&&sf(St,O,J,Pt,ne,zt)}}function sf(w,O,J,q,Z,Tt){N!==null&&Z.isNodeMaterial&&N.setObject(w,Z),w.onBeforeRender(I,O,J,q,Z,Tt),w.modelViewMatrix.multiplyMatrices(J.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),Z.onBeforeRender(I,O,J,q,w,Tt),Z.transparent===!0&&Z.side===hn&&Z.forceSinglePass===!1?(Z.side=En,Z.needsUpdate=!0,I.renderBufferDirect(J,O,q,Z,w,Tt),Z.side=Ns,Z.needsUpdate=!0,I.renderBufferDirect(J,O,q,Z,w,Tt),Z.side=hn):I.renderBufferDirect(J,O,q,Z,w,Tt),w.onAfterRender(I,O,J,q,Z,Tt)}function rf(w){let O=0;for(let J of w)J.texture!==null&&O++;return O}function So(w,O,J){O.isScene!==!0&&(O=me);let q=qt.get(w),Z=T.state.lights,Tt=T.state.shadowsArray,Nt=Z.state.version,St=st.getParameters(w,Z.state,Tt,O,J,T.state.lightProbeGridArray),Pt=st.getProgramCacheKey(St),zt=q.programs;q.environment=w.isMeshStandardMaterial||w.isMeshLambertMaterial||w.isMeshPhongMaterial?O.environment:null,q.fog=O.fog;let ne=w.isMeshStandardMaterial||w.isMeshLambertMaterial&&!w.envMap||w.isMeshPhongMaterial&&!w.envMap;q.envMap=C.get(w.envMap||q.environment,ne),q.envMapRotation=q.environment!==null&&w.envMap===null?O.environmentRotation:w.envMapRotation,zt===void 0&&(w.addEventListener("dispose",Be),zt=new Map,q.programs=zt,q.programVariants=new Map);let Me=zt.get(Pt);if(Me!==void 0){if(q.currentProgram===Me&&q.lightsStateVersion===Nt)return af(w,St),Me}else St.uniforms=st.getUniforms(w),N!==null&&w.isNodeMaterial&&N.build(w,J,St),w.onBeforeCompile(St,I),Me=st.acquireProgram(St,Pt),zt.set(Pt,Me),q.uniforms=St.uniforms;let Ft=q.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Ft.clippingPlanes=tt.uniform),af(w,St),q.needsLights=Um(w),q.lightsStateVersion=Nt,q.needsLights&&(Ft.ambientLightColor.value=Z.state.ambient,Ft.lightProbe.value=Z.state.probe,Ft.sunLights.value=Z.state.sun,Ft.sunLightShadows.value=Z.state.sunShadow,Ft.directionalLights.value=Z.state.directional,Ft.directionalLightShadows.value=Z.state.directionalShadow,Ft.spotLights.value=Z.state.spot,Ft.spotLightShadows.value=Z.state.spotShadow,Ft.rectAreaLights.value=Z.state.rectArea,Ft.ltc_1.value=Z.state.rectAreaLTC1,Ft.ltc_2.value=Z.state.rectAreaLTC2,Ft.pointLights.value=Z.state.point,Ft.pointLightShadows.value=Z.state.pointShadow,Ft.hemisphereLights.value=Z.state.hemi,Ft.sunShadowMatrix.value=Z.state.sunShadowMatrix,Ft.sunShadowCascade.value=Z.state.sunShadowCascade,Ft.directionalShadowMatrix.value=Z.state.directionalShadowMatrix,Ft.spotLightMatrix.value=Z.state.spotLightMatrix,Ft.spotLightMap.value=Z.state.spotLightMap,Ft.pointShadowMatrix.value=Z.state.pointShadowMatrix),q.numLightProbeGrids=rf(T.state.lightProbeGridArray),q.currentProgram=Me,q.uniformsList=null,Me}function Lm(w,O,J,q,Z){let Tt=qt.get(w),Nt=Tt.currentProgram.id+","+q+","+Z,St=Tt.programVariants.get(Nt);return St===void 0?(St=So(w,O,J),Tt.programVariants.set(Nt,St)):(Tt.currentProgram=St,Tt.uniformsList=null,Tt.outputColorSpace=q,Tt.toneMapping=Z),St}function of(w){if(w.uniformsList===null){let O=w.currentProgram.getUniforms();w.uniformsList=co.seqWithValue(O.seq,w.uniforms)}return w.uniformsList}function af(w,O){let J=qt.get(w);J.outputColorSpace=O.outputColorSpace,J.batching=O.batching,J.batchingColor=O.batchingColor,J.instancing=O.instancing,J.instancingColor=O.instancingColor,J.instancingMorph=O.instancingMorph,J.skinning=O.skinning,J.morphTargets=O.morphTargets,J.morphNormals=O.morphNormals,J.morphColors=O.morphColors,J.morphTargetsCount=O.morphTargetsCount,J.numClippingPlanes=O.numClippingPlanes,J.numIntersection=O.numClipIntersection,J.vertexAlphas=O.vertexAlphas,J.vertexTangents=O.vertexTangents,J.toneMapping=O.toneMapping}function Dm(w,O,J,q,Z){O.isScene!==!0&&(O=me),Kt.resetTextureUnits();let Tt=O.fog,Nt=q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial?O.environment:null,St=W===null?I.outputColorSpace:W.isXRRenderTarget===!0?W.texture.colorSpace:be.workingColorSpace,Pt=q.isMeshStandardMaterial||q.isMeshLambertMaterial&&!q.envMap||q.isMeshPhongMaterial&&!q.envMap,zt=C.get(q.envMap||Nt,Pt),ne=q.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,Me=!!J.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),Ft=!!J.morphAttributes.position,ve=!!J.morphAttributes.normal,ln=!!J.morphAttributes.color,Xe=ki;q.toneMapped&&(W===null||W.isXRRenderTarget===!0)&&(Xe=I.toneMapping);let Ge=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,An=Ge!==void 0?Ge.length:0,Bt=qt.get(q),Hn=T.state.lights;if(gt===!0&&(Lt===!0||w!==V)){let Ke=w===V&&q.id===F;tt.setState(q,w,Ke)}let Pe=!1,Ys=!1;q.version===Bt.__version?Bt.needsLights&&Bt.lightsStateVersion!==Hn.state.version||Z.isBatchedMesh&&Bt.batching===!1||!Z.isBatchedMesh&&Bt.batching===!0||Z.isBatchedMesh&&Bt.batchingColor===!0&&Z._colorsTexture===null||Z.isBatchedMesh&&Bt.batchingColor===!1&&Z._colorsTexture!==null||Z.isInstancedMesh&&Bt.instancing===!1||!Z.isInstancedMesh&&Bt.instancing===!0||Z.isSkinnedMesh&&Bt.skinning===!1||!Z.isSkinnedMesh&&Bt.skinning===!0||Z.isInstancedMesh&&Bt.instancingColor===!0&&Z.instanceColor===null||Z.isInstancedMesh&&Bt.instancingColor===!1&&Z.instanceColor!==null||Z.isInstancedMesh&&Bt.instancingMorph===!0&&Z.morphTexture===null||Z.isInstancedMesh&&Bt.instancingMorph===!1&&Z.morphTexture!==null||Bt.envMap!==zt||q.fog===!0&&Bt.fog!==Tt||Bt.numClippingPlanes!==void 0&&(Bt.numClippingPlanes!==tt.numPlanes||Bt.numIntersection!==tt.numIntersection)||Bt.vertexAlphas!==ne||Bt.vertexTangents!==Me||Bt.morphTargets!==Ft||Bt.morphNormals!==ve||Bt.morphColors!==ln||Bt.morphTargetsCount!==An||Bt.numLightProbeGrids!==rf(T.state.lightProbeGridArray)?Pe=!0:(Bt.outputColorSpace!==St||Bt.toneMapping!==Xe)&&(Ys=!0):(Pe=!0,Bt.__version=q.version);let Rn=Bt.currentProgram;(Pe===!0||Ys===!0)&&(Rn=Ys===!0?Lm(q,O,Z,St,Xe):So(q,O,Z),N&&q.isNodeMaterial&&N.onUpdateProgram(q,Rn,Bt));let Ya=!1,Ms=!1,$s=!1,we=Rn.getUniforms(),Mn=Bt.uniforms;if(Et.useProgram(Rn.program)&&(Ya=!0,Ms=!0,$s=!0),q.id!==F&&(F=q.id,Ms=!0),Ya||V!==w){Et.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),we.setValue(H,"projectionMatrix",w.projectionMatrix),we.setValue(H,"viewMatrix",w.matrixWorldInverse);let gn=we.map.cameraPosition;gn!==void 0&&gn.setValue(H,ie.setFromMatrixPosition(w.matrixWorld)),ke.logarithmicDepthBuffer&&we.setValue(H,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&we.setValue(H,"isOrthographic",w.isOrthographicCamera===!0),V!==w&&(V=w,Ms=!0,$s=!0)}if(Bt.needsLights&&(Hn.state.sunShadowMap.length>0&&we.setValue(H,"sunShadowMap",Hn.state.sunShadowMap,Kt),Hn.state.directionalShadowMap.length>0&&we.setValue(H,"directionalShadowMap",Hn.state.directionalShadowMap,Kt),Hn.state.spotShadowMap.length>0&&we.setValue(H,"spotShadowMap",Hn.state.spotShadowMap,Kt),Hn.state.pointShadowMap.length>0&&we.setValue(H,"pointShadowMap",Hn.state.pointShadowMap,Kt)),Z.isSkinnedMesh){we.setOptional(H,Z,"bindMatrix"),we.setOptional(H,Z,"bindMatrixInverse");let Ke=Z.skeleton;Ke&&(Ke.boneTexture===null&&Ke.computeBoneTexture(),we.setValue(H,"boneTexture",Ke.boneTexture,Kt))}Z.isBatchedMesh&&(we.setOptional(H,Z,"batchingTexture"),we.setValue(H,"batchingTexture",Z._matricesTexture,Kt),we.setOptional(H,Z,"batchingIdTexture"),we.setValue(H,"batchingIdTexture",Z._indirectTexture,Kt),we.setOptional(H,Z,"batchingColorTexture"),Z._colorsTexture!==null&&we.setValue(H,"batchingColorTexture",Z._colorsTexture,Kt));let yi=J.morphAttributes;if((yi.position!==void 0||yi.normal!==void 0||yi.color!==void 0)&&nt.update(Z,J,Rn),(Ms||Bt.receiveShadow!==Z.receiveShadow)&&(Bt.receiveShadow=Z.receiveShadow,we.setValue(H,"receiveShadow",Z.receiveShadow)),(q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial)&&q.envMap===null&&O.environment!==null&&(Mn.envMapIntensity.value=O.environmentIntensity),Mn.dfgLUT!==void 0&&(Mn.dfgLUT.value=Bv()),Ms){if(we.setValue(H,"toneMappingExposure",I.toneMappingExposure),Bt.needsLights&&Nm(Mn,$s),Tt&&q.fog===!0&&xt.refreshFogUniforms(Mn,Tt),xt.refreshMaterialUniforms(Mn,q,ut,It,T.state.transmissionRenderTarget[w.id]),Bt.needsLights&&Bt.numLightProbeGrids>0){let Ke=M,gn=0;for(let Ji of T.state.lightProbeGridArray)Ji.texture!==null&&(Ke.textures[gn]=Ji.texture,Ke.min[gn]=Ji.boundingBox.min,Ke.max[gn]=Ji.boundingBox.max,Ke.resolution[gn]=Ji.resolution,gn++);for(let Ji in Ke)Ke[Ji].length=gn;Mn.probesSH.value=Ke.textures,Mn.probesMin.value=Ke.min,Mn.probesMax.value=Ke.max,Mn.probesResolution.value=Ke.resolution}co.upload(H,of(Bt),Mn,Kt)}if(q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&(co.upload(H,of(Bt),Mn,Kt),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&we.setValue(H,"center",Z.center),we.setValue(H,"modelViewMatrix",Z.modelViewMatrix),we.setValue(H,"normalMatrix",Z.normalMatrix),we.setValue(H,"modelMatrix",Z.matrixWorld),q.uniformsGroups!==void 0){let Ke=q.uniformsGroups;for(let gn=0,Ji=Ke.length;gn<Ji;gn++){let cf=Ke[gn];kt.update(cf,Rn),kt.bind(cf,Rn)}}return Rn}function Nm(w,O){w.ambientLightColor.needsUpdate=O,w.lightProbe.needsUpdate=O,w.sunLights.needsUpdate=O,w.sunLightShadows.needsUpdate=O,w.directionalLights.needsUpdate=O,w.directionalLightShadows.needsUpdate=O,w.pointLights.needsUpdate=O,w.pointLightShadows.needsUpdate=O,w.spotLights.needsUpdate=O,w.spotLightShadows.needsUpdate=O,w.rectAreaLights.needsUpdate=O,w.hemisphereLights.needsUpdate=O}function Um(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return k},this.getActiveMipmapLevel=function(){return U},this.getRenderTarget=function(){return W},this.setRenderTargetTextures=function(w,O,J){let q=qt.get(w);q.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,q.__autoAllocateDepthBuffer===!1&&(q.__useRenderToTexture=!1),qt.get(w.texture).__webglTexture=O,qt.get(w.depthTexture).__webglTexture=q.__autoAllocateDepthBuffer?void 0:J,q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,O){let J=qt.get(w);J.__webglFramebuffer=O,J.__useDefaultFramebuffer=O===void 0},this.setRenderTarget=function(w,O=0,J=0){W=w,k=O,U=J;let q=null,Z=!1,Tt=!1;if(w){let St=qt.get(w);if(St.__useDefaultFramebuffer!==void 0){Et.bindFramebuffer(H.FRAMEBUFFER,St.__webglFramebuffer),X.copy(w.viewport),K.copy(w.scissor),Y=w.scissorTest,Et.viewport(X),Et.scissor(K),Et.setScissorTest(Y),F=-1;return}else if(St.__webglFramebuffer===void 0)Kt.setupRenderTarget(w);else if(St.__hasExternalTextures)Kt.rebindTextures(w,qt.get(w.texture).__webglTexture,qt.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let ne=w.depthTexture;if(St.__boundDepthTexture!==ne){if(ne!==null&&qt.has(ne)&&(w.width!==ne.image.width||w.height!==ne.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Kt.setupDepthRenderbuffer(w)}}let Pt=w.texture;(Pt.isData3DTexture||Pt.isDataArrayTexture||Pt.isCompressedArrayTexture)&&(Tt=!0);let zt=qt.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(zt[O])?q=zt[O][J]:q=zt[O],Z=!0):w.samples>0&&Kt.useMultisampledRTT(w)===!1?q=qt.get(w).__webglMultisampledFramebuffer:Array.isArray(zt)?q=zt[J]:q=zt,X.copy(w.viewport),K.copy(w.scissor),Y=w.scissorTest}else X.copy(Vt).multiplyScalar(ut).floor(),K.copy(ee).multiplyScalar(ut).floor(),Y=re;if(J!==0&&(q=G),Et.bindFramebuffer(H.FRAMEBUFFER,q)&&Et.drawBuffers(w,q),Et.viewport(X),Et.scissor(K),Et.setScissorTest(Y),Z){let St=qt.get(w.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_CUBE_MAP_POSITIVE_X+O,St.__webglTexture,J)}else if(Tt){let St=O;for(let Pt=0;Pt<w.textures.length;Pt++){let zt=qt.get(w.textures[Pt]);H.framebufferTextureLayer(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0+Pt,zt.__webglTexture,J,St)}}else if(w!==null&&J!==0){let St=qt.get(w.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,St.__webglTexture,J)}F=-1};function lf(w){let O=qt.get(w);return(O.__readFormat!==w.format||O.__readType!==w.type)&&(O.__readFormat=w.format,O.__readType=w.type,O.__formatReadable=ke.textureFormatReadable(w.format),O.__typeReadable=ke.textureTypeReadable(w.type)),O}this.readRenderTargetPixels=function(w,O,J,q,Z,Tt,Nt,St=0){if(!(w&&w.isWebGLRenderTarget)){Jt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Pt=qt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Nt!==void 0&&(Pt=Pt[Nt],Array.isArray(Pt)&&(Pt=Pt[0])),Pt){Et.bindFramebuffer(H.FRAMEBUFFER,Pt);try{let zt=w.textures[St],ne=zt.format,Me=zt.type;w.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+St);let Ft=lf(zt);if(Ft.__formatReadable===!1){Jt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ft.__typeReadable===!1){Jt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=w.width-q&&J>=0&&J<=w.height-Z&&H.readPixels(O,J,q,Z,dt.convert(ne),dt.convert(Me),Tt)}finally{let zt=W!==null?qt.get(W).__webglFramebuffer:null;Et.bindFramebuffer(H.FRAMEBUFFER,zt)}}},this.readRenderTargetPixelsAsync=async function(w,O,J,q,Z,Tt,Nt,St=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Pt=qt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Nt!==void 0&&(Pt=Pt[Nt],Array.isArray(Pt)&&(Pt=Pt[0])),Pt)if(O>=0&&O<=w.width-q&&J>=0&&J<=w.height-Z){Et.bindFramebuffer(H.FRAMEBUFFER,Pt);let zt=w.textures[St],ne=zt.format,Me=zt.type;w.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+St);let Ft=lf(zt);if(Ft.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ft.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ve=H.createBuffer();H.bindBuffer(H.PIXEL_PACK_BUFFER,ve),H.bufferData(H.PIXEL_PACK_BUFFER,Tt.byteLength,H.STREAM_READ),H.readPixels(O,J,q,Z,dt.convert(ne),dt.convert(Me),0),H.bindBuffer(H.PIXEL_PACK_BUFFER,null);let ln=W!==null?qt.get(W).__webglFramebuffer:null;Et.bindFramebuffer(H.FRAMEBUFFER,ln);let Xe=H.fenceSync(H.SYNC_GPU_COMMANDS_COMPLETE,0);return H.flush(),await Ep(H,Xe,4),H.bindBuffer(H.PIXEL_PACK_BUFFER,ve),H.getBufferSubData(H.PIXEL_PACK_BUFFER,0,Tt),H.bindBuffer(H.PIXEL_PACK_BUFFER,null),H.deleteBuffer(ve),H.deleteSync(Xe),Tt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,O=null,J=0){let q=Math.pow(2,-J),Z=Math.floor(w.image.width*q),Tt=Math.floor(w.image.height*q),Nt=O!==null?O.x:0,St=O!==null?O.y:0;Kt.setTexture2D(w,0),H.copyTexSubImage2D(H.TEXTURE_2D,J,0,0,Nt,St,Z,Tt),Et.unbindTexture()},this.copyTextureToTexture=function(w,O,J=null,q=null,Z=0,Tt=0){let Nt,St,Pt,zt,ne,Me,Ft,ve,ln,Xe=w.isCompressedTexture?w.mipmaps[Tt]:w.image;if(J!==null)Nt=J.max.x-J.min.x,St=J.max.y-J.min.y,Pt=J.isBox3?J.max.z-J.min.z:1,zt=J.min.x,ne=J.min.y,Me=J.isBox3?J.min.z:0;else{let we=Math.pow(2,-Z);Nt=Math.floor(Xe.width*we),St=Math.floor(Xe.height*we),w.isDataArrayTexture?Pt=Xe.depth:w.isData3DTexture?Pt=Math.floor(Xe.depth*we):Pt=1,zt=0,ne=0,Me=0}q!==null?(Ft=q.x,ve=q.y,ln=q.z):(Ft=0,ve=0,ln=0);let Ge=dt.convert(O.format),An=dt.convert(O.type),Bt;O.isData3DTexture?(Kt.setTexture3D(O,0),Bt=H.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(Kt.setTexture2DArray(O,0),Bt=H.TEXTURE_2D_ARRAY):(Kt.setTexture2D(O,0),Bt=H.TEXTURE_2D),Et.activeTexture(H.TEXTURE0),Et.pixelStorei(H.UNPACK_FLIP_Y_WEBGL,O.flipY),Et.pixelStorei(H.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),Et.pixelStorei(H.UNPACK_ALIGNMENT,O.unpackAlignment);let Hn=Et.getParameter(H.UNPACK_ROW_LENGTH),Pe=Et.getParameter(H.UNPACK_IMAGE_HEIGHT),Ys=Et.getParameter(H.UNPACK_SKIP_PIXELS),Rn=Et.getParameter(H.UNPACK_SKIP_ROWS),Ya=Et.getParameter(H.UNPACK_SKIP_IMAGES);Et.pixelStorei(H.UNPACK_ROW_LENGTH,Xe.width),Et.pixelStorei(H.UNPACK_IMAGE_HEIGHT,Xe.height),Et.pixelStorei(H.UNPACK_SKIP_PIXELS,zt),Et.pixelStorei(H.UNPACK_SKIP_ROWS,ne),Et.pixelStorei(H.UNPACK_SKIP_IMAGES,Me);let Ms=w.isDataArrayTexture||w.isData3DTexture,$s=O.isDataArrayTexture||O.isData3DTexture;if(w.isDepthTexture){let we=qt.get(w),Mn=qt.get(O),yi=qt.get(we.__renderTarget),Ke=qt.get(Mn.__renderTarget);Et.bindFramebuffer(H.READ_FRAMEBUFFER,yi.__webglFramebuffer),Et.bindFramebuffer(H.DRAW_FRAMEBUFFER,Ke.__webglFramebuffer);for(let gn=0;gn<Pt;gn++)Ms&&(H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,qt.get(w).__webglTexture,Z,Me+gn),H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,qt.get(O).__webglTexture,Tt,ln+gn)),H.blitFramebuffer(zt,ne,zt+Nt,ne+St,Ft,ve,Ft+Nt,ve+St,H.DEPTH_BUFFER_BIT,H.NEAREST);Et.bindFramebuffer(H.READ_FRAMEBUFFER,null),Et.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else if(Z!==0||w.isRenderTargetTexture||qt.has(w)){let we=qt.get(w),Mn=qt.get(O);Et.bindFramebuffer(H.READ_FRAMEBUFFER,D),Et.bindFramebuffer(H.DRAW_FRAMEBUFFER,L);for(let yi=0;yi<Pt;yi++)Ms?H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,we.__webglTexture,Z,Me+yi):H.framebufferTexture2D(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,we.__webglTexture,Z),$s?H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Mn.__webglTexture,Tt,ln+yi):H.framebufferTexture2D(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,Mn.__webglTexture,Tt),Z!==0?H.blitFramebuffer(zt,ne,zt+Nt,ne+St,Ft,ve,Ft+Nt,ve+St,H.COLOR_BUFFER_BIT,H.NEAREST):$s?H.copyTexSubImage3D(Bt,Tt,Ft,ve,ln+yi,zt,ne,Nt,St):H.copyTexSubImage2D(Bt,Tt,Ft,ve,zt,ne,Nt,St);Et.bindFramebuffer(H.READ_FRAMEBUFFER,null),Et.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else $s?w.isDataTexture||w.isData3DTexture?H.texSubImage3D(Bt,Tt,Ft,ve,ln,Nt,St,Pt,Ge,An,Xe.data):O.isCompressedArrayTexture?H.compressedTexSubImage3D(Bt,Tt,Ft,ve,ln,Nt,St,Pt,Ge,Xe.data):H.texSubImage3D(Bt,Tt,Ft,ve,ln,Nt,St,Pt,Ge,An,Xe):w.isDataTexture?H.texSubImage2D(H.TEXTURE_2D,Tt,Ft,ve,Nt,St,Ge,An,Xe.data):w.isCompressedTexture?H.compressedTexSubImage2D(H.TEXTURE_2D,Tt,Ft,ve,Xe.width,Xe.height,Ge,Xe.data):H.texSubImage2D(H.TEXTURE_2D,Tt,Ft,ve,Nt,St,Ge,An,Xe);Et.pixelStorei(H.UNPACK_ROW_LENGTH,Hn),Et.pixelStorei(H.UNPACK_IMAGE_HEIGHT,Pe),Et.pixelStorei(H.UNPACK_SKIP_PIXELS,Ys),Et.pixelStorei(H.UNPACK_SKIP_ROWS,Rn),Et.pixelStorei(H.UNPACK_SKIP_IMAGES,Ya),Tt===0&&O.generateMipmaps===!0&&O.mipmapsAutoUpdate===!0&&H.generateMipmap(Bt),Et.unbindTexture()},this.initRenderTarget=function(w){qt.get(w).__webglFramebuffer===void 0&&Kt.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?Kt.setTextureCube(w,0):w.isData3DTexture?Kt.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?Kt.setTexture2DArray(w,0):Kt.setTexture2D(w,0),Et.unbindTexture()},this.resetState=function(){k=0,U=0,W=null,Et.reset(),_t.reset()},typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ci}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=be._getDrawingBufferColorSpace(t),e.unpackColorSpace=be._getUnpackColorSpace()}};function uo(i){let t=i>>>0;return function(){t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}var Jn=(i,t,e)=>i<t?t:i>e?e:i,Le=(i,t,e)=>i+(t-i)*e,sn=(i,t,e)=>{let n=Jn((e-i)/(t-i),0,1);return n*n*(3-2*n)};function qc(i,t){let e=i*374761393+t*668265263|0;return e=Math.imul(e^e>>>13,1274126177),((e^e>>>16)>>>0)/4294967295}function Ov(i,t){let e=Math.floor(i),n=Math.floor(t),s=i-e,r=t-n,o=s*s*(3-2*s),a=r*r*(3-2*r),l=qc(e,n),c=qc(e+1,n),h=qc(e,n+1),d=qc(e+1,n+1);return Le(Le(l,c,o),Le(h,d,o),a)*2-1}function hs(i,t,e=4){let n=0,s=1,r=1,o=0;for(let a=0;a<e;a++)n+=Ov(i*r,t*r)*s,o+=s,s*=.5,r*=2.03;return n/o}var Yc=new mt;function dd(i,t,e=0,n=Math.random){let s=i.index?i.toNonIndexed():i,r=s.attributes.position.count,o=new Float32Array(r*3);Yc.set(t);for(let a=0;a<r;a+=3){let l=e?1+(n()-.5)*e:1;for(let c=0;c<3&&a+c<r;c++)o[(a+c)*3]=Yc.r*l,o[(a+c)*3+1]=Yc.g*l,o[(a+c)*3+2]=Yc.b*l}return s.setAttribute("color",new $e(o,3)),s.attributes.uv&&s.deleteAttribute("uv"),s.attributes.normal||s.computeVertexNormals(),s}function us(i){let t=0;for(let a of i)t+=a.attributes.position.count;let e=new Float32Array(t*3),n=new Float32Array(t*3),s=new Float32Array(t*3),r=0;for(let a of i){let l=a.attributes.position.count;e.set(a.attributes.position.array.subarray(0,l*3),r*3),a.attributes.normal||a.computeVertexNormals(),n.set(a.attributes.normal.array.subarray(0,l*3),r*3),a.attributes.color?s.set(a.attributes.color.array.subarray(0,l*3),r*3):s.fill(1,r*3,(r+l)*3),r+=l}let o=new Oe;return o.setAttribute("position",new $e(e,3)),o.setAttribute("normal",new $e(n,3)),o.setAttribute("color",new $e(s,3)),o.computeBoundingSphere(),o}var f0=new Qt,p0=new bn,m0=new Yn,zv=new P,Hv=new P;function ft(i,t,e=[0,0,0],n=[0,0,0],s=[1,1,1],r=0){let o=dd(i,t,r);return m0.set(n[0],n[1],n[2]),p0.setFromEuler(m0),f0.compose(zv.set(e[0],e[1],e[2]),p0,Hv.set(s[0],s[1],s[2])),o.applyMatrix4(f0),o}var wn={};function g0(){return wn.v=new nn({vertexColors:!0,flatShading:!0}),wn.vBasic=new le({vertexColors:!0}),wn.tree=new nn({vertexColors:!0,flatShading:!0,side:hn}),wn.glow=new le({color:16765803}),wn.gold=new nn({color:16761370,emissive:9067008,flatShading:!0}),wn}var ur=0,Fs=1,Ri=2,Aa=3,fd=4;var fo=-.35,_0=[6.4,6.4,8.2,6,7],x0=7.5,kv=7,dr=[[-58,252,ur],[-98,246,ur],[-136,250,Fs],[-174,263,Fs],[-204,289,Fs],[-220,325,Fs],[-222,364,Fs],[-238,401,Ri],[-268,426,Ri],[-304,442,Ri],[-330,472,Ri],[-333,512,ur],[-316,548,Aa],[-279,566,fd],[-236,566,ur],[-196,552,Fs],[-163,530,Fs],[-141,500,Fs],[-126,465,Ri],[-110,430,Ri],[-93,398,Ri],[-78,362,ur],[-66,325,ur],[-57,290,ur]],pr=null;function pd(){if(pr)return pr;let i=dr.map(g=>new P(g[0],0,g[1])),t=new Cs(i,!0,"centripetal",.5);t.arcLengthDivisions=5e3;let e=t.getLength(),n=Math.ceil(e),s=e/n,r=new Float32Array(n),o=new Float32Array(n),a=new Float32Array(n),l=new Uint8Array(n),c=new P;for(let g=0;g<n;g++)t.getPointAt(g/n,c),r[g]=c.x,o[g]=c.z;let h=dr.map(g=>{let y=0,v=1e9;for(let M=0;M<n;M++){let S=(r[M]-g[0])**2+(o[M]-g[1])**2;S<v&&(v=S,y=M)}return y});for(let g=0;g<dr.length;g++){let y=h[g],v=g+1<dr.length?h[g+1]:n;for(let M=y;M<v;M++)l[M]=dr[g][2]}for(let g=0;g<h[0];g++)l[g]=dr[dr.length-1][2];let d=new Float32Array(n);for(let g=0;g<n;g++)d[g]=gd(r[g],o[g]);let u=(g,y)=>{let v=new Float32Array(n);for(let M=0;M<n;M++){let S=0;for(let T=-y;T<=y;T++)S+=g[(M+T+n)%n];v[M]=S/(2*y+1)}return v},m=u(u(d,18),18),p=new Float32Array(n).fill(1e9);for(let g=0;g<n;g++)l[g]===Ri&&(p[g]=0);for(let g=0;g<2;g++)for(let y=0;y<2*n;y++){let v=y%n,M=(y+1)%n;p[M]=Math.min(p[M],p[v]+s)}for(let g=0;g<2;g++)for(let y=2*n;y>0;y--){let v=y%n,M=(y-1+n)%n;p[M]=Math.min(p[M],p[v]+s)}for(let g=0;g<n;g++){if(l[g]===Ri){a[g]=fo;continue}let y=Math.max(m[g],fo+.8);a[g]=Le(fo-.25,y,sn(0,18,p[g]))}let x=u(a,3);for(let g=0;g<n;g++)l[g]!==Ri&&(a[g]=x[g]);let f=new Float32Array(n).fill(NaN);for(let g=0;g<n;g++){if(l[g]!==Aa||l[(g-1+n)%n]===Aa)continue;let y=g,v=g;for(;l[v%n]===Aa;)v++;let M=v;for(;l[M%n]===fd;)M++;let S=a[(y-1+n)%n],T=S+x0,_=a[M%n];for(let b=y;b<v;b++)a[b%n]=S+x0*(b-y+1)/(v-y);for(let b=v;b<M;b++){let R=(b-v)/Math.max(1,M-v);a[b%n]=Le(T,_,R*R*(3-2*R)),f[b%n]=Math.min(T,_)-kv}}return pr=y0({L:e,N:n,ds:s,x:r,z:o,y:a,type:l,bank:new Float32Array(n),floor:f}),pr}function y0(i){let{N:t,ds:e,x:n,z:s,type:r}=i,o=new Float32Array(t),a=new Float32Array(t),l=new Float32Array(t);for(let S=0;S<t;S++){let T=(S-1+t)%t,_=(S+1)%t,b=n[_]-n[T],R=s[_]-s[T],I=Math.hypot(b,R)||1;o[S]=b/I,a[S]=R/I}let c=new Float32Array(t);for(let S=0;S<t;S++){let T=(S-3+t)%t,_=(S+3)%t,b=o[T]*a[_]-a[T]*o[_],R=o[T]*o[_]+a[T]*a[_];c[S]=Math.atan2(b,R)/(6*e)}for(let S=0;S<t;S++){let T=0;for(let _=-5;_<=5;_++)T+=c[(S+_+t)%t];l[S]=T/11}let h=1e9,d=-1e9,u=1e9,m=-1e9;for(let S=0;S<t;S++)h=Math.min(h,n[S]),d=Math.max(d,n[S]),u=Math.min(u,s[S]),m=Math.max(m,s[S]);let p=34,x=2,f=i.y;h-=p,u-=p,d+=p,m+=p;let g=Math.ceil((d-h)/x)+1,y=Math.ceil((m-u)/x)+1,v=new Int32Array(g*y);for(let S=0;S<y;S++)for(let T=0;T<g;T++){let _=h+T*x,b=u+S*x,R=0,I=1e18;for(let A=0;A<t;A+=2){let N=(n[A]-_)**2+(s[A]-b)**2;N<I&&(I=N,R=A)}v[S*g+T]=R}let M=[];for(let S=0;S<t;S++)r[S]!==r[(S-1+t)%t]&&M.push({d:S*e,from:r[(S-1+t)%t],to:r[S]});return Object.assign(i,{tx:o,tz:a,k:l,boundaries:M,grid:{x0:h,z0:u,gw:g,gh:y,G:x,idx:v}})}function md(i,t,e){let n=e||pd(),s=n.grid,r=Math.round((i-s.x0)/s.G),o=Math.round((t-s.z0)/s.G);if(r<0||o<0||r>=s.gw||o>=s.gh)return null;let a=s.idx[o*s.gw+r],l=a,c=1e18;for(let h=-4;h<=4;h++){let d=(a+h+n.N)%n.N,u=(n.x[d]-i)**2+(n.z[d]-t)**2;u<c&&(c=u,l=d)}return{i:l,dist:Math.sqrt(c)}}function M0(i,t,e){let n=md(i,t);if(!n||n.dist>30)return e;let s=pr||pd(),r=s.type[n.i],o=s.y[n.i],a=_0[r];if(r===fd){let l=s.floor[n.i];return n.dist<a+3?l:Le(l,Math.max(e,o),sn(a+3,a+14,n.dist))}return r===Ri?n.dist<a+1.6?Le(fo-2.4,fo+.45,sn(a-4,a+1.6,n.dist)):Le(Math.max(e,fo+.45),e,sn(a+1.6,a+14,n.dist)):Le(e,o-(r===Aa?.5:.12),1-sn(a+.5,a+13,n.dist))}function $c(i,t){pr||pd();let e=md(i,t);return!!e&&e.dist<_0[pr.type[e.i]]+5}var fr=5.6,ze=null;function v0(i){if(ze)return ze;let t=Math.ceil(i.L),e=i.L/t,n=new Float32Array(t),s=new Float32Array(t),r=new Float32Array(t),o=new Uint8Array(t),a=new Float32Array(t),l=new Float32Array(t),c=new Float32Array(t);for(let x=0;x<t;x++){let f=i.idx(x*e);n[x]=i.pos[f*3],s[x]=i.pos[f*3+2],c[x]=i.pos[f*3+1],l[x]=i.cfg.baseHeight(n[x],s[x])}let h=x=>(x+t)%t,d=new Float32Array(t).fill(-1e9);for(let x=0;x<t;x+=2)for(let f=0;f<t;f+=2)if(!(Math.min(Math.abs(x-f),t-Math.abs(x-f))<80||Math.abs(n[x]-n[f])>16||Math.abs(s[x]-s[f])>16)&&Math.hypot(n[x]-n[f],s[x]-s[f])<16&&c[x]>c[f]+4)for(let y=-2;y<=2;y++)d[h(x+y)]=Math.max(d[h(x+y)],Math.max(l[f],1.2)+7.2);let u=new Float32Array(t);for(let x=0;x<t;x++)u[x]=Math.max(l[x]<-1?1.4:l[x],d[x]);let m=(x,f)=>{let g=new Float32Array(t);for(let y=0;y<t;y++){let v=0;for(let M=-f;M<=f;M++)v+=x[h(y+M)];g[y]=v/(2*f+1)}return g};u=m(m(u,18),18);let p=.085*e;for(let x=0;x<6;x++){for(let f=1;f<2*t;f++){let g=h(f-1),y=h(f);u[y]=Jn(u[y],u[g]-p,u[g]+p)}for(let f=2*t;f>0;f--){let g=h(f),y=h(f-1);u[y]=Jn(u[y],u[g]-p,u[g]+p)}}for(let x=0;x<t;x++)u[x]=Math.max(u[x],d[x],l[x]<-1?1.4:-1e9);for(let x=0;x<3;x++){for(let f=1;f<2*t;f++){let g=h(f-1),y=h(f);u[y]=Math.max(u[y],u[g]-p)}for(let f=2*t;f>0;f--){let g=h(f),y=h(f-1);u[y]=Math.max(u[y],u[g]-p)}}u=m(u,3);for(let x=0;x<t;x++)r[x]=u[x];ze=y0({L:i.L,N:t,ds:e,x:n,z:s,y:r,type:o,bank:a,ground:l});for(let x=0;x<t;x++)a[x]=-Jn(Math.atan2(225*ze.k[x],9.81),-.32,.32);ze.bridge=new Uint8Array(t);for(let x=0;x<t;x++)ze.bridge[x]=r[x]-l[x]>2.5?1:0;ze.hash=new Map;for(let x=0;x<t;x++){let f=Math.floor(n[x]/8)*4096+Math.floor(s[x]/8),g=ze.hash.get(f);g||ze.hash.set(f,g=[]),g.push(x)}return ze}function b0(i,t,e){if(!ze)return e;let n=md(i,t,ze);if(!n||n.dist>30)return e;let s=n.i,r=Jn((i-ze.x[s])*-ze.tz[s]+(t-ze.z[s])*ze.tx[s],-fr-1,fr+1),o=ze.y[s]+r*Math.sin(ze.bank[s])-.45,a=ze.bridge[s]&&e<o-2.5?e:Le(e,o,1-sn(fr+1.5,fr+13,n.dist)),l=Math.floor(i/8),c=Math.floor(t/8);for(let h=-1;h<=1;h++)for(let d=-1;d<=1;d++){let u=ze.hash.get((l+h)*4096+c+d);if(u)for(let m of u){let p=i-ze.x[m],x=t-ze.z[m];if(p*p+x*x>(fr+2)**2)continue;let f=Jn(p*-ze.tz[m]+x*ze.tx[m],-fr-1,fr+1),g=ze.y[m]+f*Math.sin(ze.bank[m])-.45;ze.bridge[m]&&a<g-2.5||Math.abs(p*ze.tx[m]+x*ze.tz[m])<1.2&&(a=Math.min(a,g))}}return a}function Gv(){let i=[[-30,160,1.6],[0,160,1.6],[30,160,1.6],[58,172,1.8],[80,198,2.4],[92,232,3.2],[96,272,3.4],[88,312,3],[96,352,3.2],[114,388,4.2],[128,420,7],[138,452,7.5],[150,484,7],[172,520,5],[196,560,3.2],[228,596,2],[270,620,1.6],[318,634,1.6],[332,678,2.6],[362,716,3],[410,732,3],[456,714,2.8],[474,672,2.4],[480,626,2.2],[498,576,2.4],[512,532,2.8],[508,490,3],[520,446,3.2],[516,402,4],[498,360,6],[470,324,9],[436,302,14],[400,294,19],[366,300,23],[340,312,24],[316,316,15],[296,306,5],[278,292,1.4],[258,282,1],[240,272,.9],[222,262,1],[204,252,1.2],[180,236,1.6],[152,214,2],[124,188,2],[104,160,1.9],[82,124,1.8],[78,98,2.2],[95,70,4],[130,52,9],[168,62,14],[205,45,15],[214,10,15],[198,-22,13],[170,-36,6],[148,-48,2],[120,-36,1.5],[100,-62,1.4],[72,-54,1.4],[48,-82,1.6]],t=10,e=-125,n=21;for(let s=0;s<=12;s++){let r=(-45-s*30)*Math.PI/180;i.push([t+n*Math.cos(r),e+n*Math.sin(r),2+s/12*8.5])}return i.push([-22,-152,11.5],[-58,-122,13],[-90,-96,14],[-120,-60,13],[-140,-30,7],[-150,0,.6],[-146,30,-1.2],[-126,52,-1.2],[-104,72,.8],[-86,92,.8],[-72,112,1],[-80,140,2.5],[-118,152,5],[-160,142,8.5],[-200,122,10],[-242,98,8],[-274,62,5],[-284,22,3],[-266,-14,2],[-230,-22,1.6],[-198,2,1.5],[-188,44,1.5],[-180,88,1.5],[-172,130,1.5],[-156,174,1.8],[-120,194,2],[-82,188,1.8],[-56,170,1.6]),i}var Bs={x:10,z:-125},po={x:-88,z:92,s:22,h:26},mr={x:240,z:272,s:21,h:27},xe={x:-95,z:-72,r:48,y:-1.7},yn={x:-142,z:-100,s:13,h:24},un={x:268,z:0,r:55},Qe={x:92,z:128},de={x:400,z:420,r:100,h:80,crater:13},Dn={x:470,z:530},Kn={x:150,z:250},ui=-1.5,Ce={x:-232,z:40,r:30,y:-1.6},gr=[[118,236],[112,276],[106,314],[113,352],[130,392],[140,430]],xr=[[20,470],[80,455],[140,445],[200,450],[270,440]],Ci=i=>652+14*Math.sin(i*.013)+6*Math.sin(i*.041),xd=(i,t,e,n,s)=>Math.exp(-((i-e)**2+(t-n)**2)/(2*s*s));function Wi(i,t,e){let n=1e9,s=0;for(let r=0;r<e.length-1;r++){let[o,a]=e[r],[l,c]=e[r+1],h=l-o,d=c-a,u=h*h+d*d,m=Jn(((i-o)*h+(t-a)*d)/u,0,1),p=Math.hypot(i-o-h*m,t-a-d*m);p<n&&(n=p,s=r+m)}return n}function Ra(i,t){return po.h*xd(i,t,po.x,po.z,po.s)+mr.h*xd(i,t,mr.x,mr.z,mr.s)}function _d(i,t){let e=Math.hypot(i-de.x,t-de.z);if(e>de.r)return 0;let n=de.h*Math.pow(1-e/de.r,1.8);return n+=hs(i*.06,t*.06,2)*2.5*(1-e/de.r),e<de.crater&&(n-=14*(1-sn(de.crater-6,de.crater,e))),n}function mo(i,t){return M0(i,t,gd(i,t))}function gd(i,t){let e=hs(i*.011,t*.011)*3.4+hs(i*.05+40,t*.05-17,3)*.8;e+=Ra(i,t),e+=yn.h*xd(i,t,yn.x,yn.z,yn.s),e+=_d(i,t);let n=Math.hypot(i-xe.x,t-xe.z);n<xe.r&&(e-=7.5*(1-sn(0,xe.r,n)));let s=Math.hypot(i-Ce.x,t-Ce.z);s<Ce.r+8&&(e=Le(e,-4.5,1-sn(Ce.r-12,Ce.r+8,s)));let r=Math.hypot(i-un.x,t-un.z);r<un.r+25&&(e=Le(e,-.8+hs(i*.03,t*.03)*.6,1-sn(un.r-10,un.r+25,r)));let o=Wi(i,t,gr);o<40&&(e+=3.5*sn(8,30,o)*(1-sn(30,40,o)),e=Le(e,-2.6,1-sn(3,8,o)));let a=Wi(i,t,xr);a<44&&(e+=4*sn(22,34,a)*(1-sn(34,44,a)),e=Le(e,-18+hs(i*.08,t*.08,2)*1.5,1-sn(12,24,a)));let l=Ci(i);if(t>l-40){let d=sn(l-40,l-6,t);e=Le(e,.35+hs(i*.04,t*.04,2)*.25,d*.9),e=Le(e,-6,sn(l-4,l+40,t))}let c=Math.max(0,i-600)+Math.max(0,-325-i),h=Math.max(0,-225-t);return e+=(c+h)*.35,e}var yd={points:()=>Gv(),baseHeight:(i,t)=>mo(i,t),hillPart:(i,t)=>Ra(i,t),road:!0},Zc=class{constructor(t=yd){this.cfg=t;let e=t.points().map(p=>new P(p[0],p[2],p[1]));this.curve=new Cs(e,!0,"centripetal",.5),this.curve.arcLengthDivisions=6e3,this.L=this.curve.getLength(),this.N=Math.ceil(this.L/.5),this.ds=this.L/this.N;let n=this.N;this.pos=new Float32Array(n*3),this.tan=new Float32Array(n*3),this.rgt=new Float32Array(n*3),this.up=new Float32Array(n*3),this.bank=new Float32Array(n),this.vcurv=new Float32Array(n),this.tunnel=new Uint8Array(n);let s=new P,r=new P;for(let p=0;p<n;p++){let x=p/n;this.curve.getPointAt(x,s),this.curve.getTangentAt(x,r),this.pos.set([s.x,s.y,s.z],p*3),this.tan.set([r.x,r.y,r.z],p*3)}let o=new Float32Array(n),a=new Float32Array(n);for(let p=0;p<n;p++){let x=(p-3+n)%n*3,f=(p+3)%n*3,g=this.tan[x],y=this.tan[x+2],v=this.tan[f],M=this.tan[f+2],S=Math.hypot(g,y)||1,T=Math.hypot(v,M)||1,_=y/S*(v/T)-g/S*(M/T),b=(g*v+y*M)/(S*T),R=Math.atan2(_,b),I=R/(6*this.ds);a[p]=Math.abs(I),o[p]=-Jn(Math.atan2((this.cfg.bankSpeed||81)*Math.abs(I),9.81),0,this.cfg.maxBank||.42)*Math.sign(R);let A=this.tan[x+1],N=this.tan[f+1];this.vcurv[p]=(N-A)/(6*this.ds)}let l=o;for(let p=0;p<3;p++){let x=new Float32Array(n),f=14;for(let g=0;g<n;g++){let y=0;for(let v=-f;v<=f;v++)y+=l[(g+v+n)%n];x[g]=y/(2*f+1)}l=x}this.bank=l,this.hk=new Float32Array(n);for(let p=0;p<n;p++){let x=0;for(let f=-6;f<=6;f++)x+=a[(p+f+n)%n];this.hk[p]=x/13}let c=new P(0,1,0),h=new P,d=new P;for(let p=0;p<n;p++){r.fromArray(this.tan,p*3),h.crossVectors(r,c).normalize(),d.crossVectors(h,r).normalize();let x=this.bank[p],f=Math.cos(x),g=Math.sin(x),y=h.x*f-d.x*g,v=h.y*f-d.y*g,M=h.z*f-d.z*g,S=d.x*f+h.x*g,T=d.y*f+h.y*g,_=d.z*f+h.z*g;this.rgt.set([y,v,M],p*3),this.up.set([S,T,_],p*3)}this.cell=12,this.grid=new Map;for(let p=0;p<n;p+=2){let x=this.key(Math.floor(this.pos[p*3]/this.cell),Math.floor(this.pos[p*3+2]/this.cell)),f=this.grid.get(x);f||this.grid.set(x,f=[]),f.push(p)}for(let p=0;p<n;p++){let x=this.pos[p*3],f=this.pos[p*3+1],g=this.pos[p*3+2];t.hillPart(x,g)>4&&t.baseHeight(x,g)>f+4.8&&(this.tunnel[p]=1)}let u=this.tunnel.slice();for(let p=0;p<n;p++)if(this.tunnel[p])for(let x=-6;x<=6;x++)u[(p+x+n)%n]=1;this.tunnel=u,this.ranges=[];let m=-1;for(let p=0;p<=n;p++){let x=p<n?this.tunnel[p]:0;x&&m<0&&(m=p),!x&&m>=0&&(this.ranges.push([m,p-1]),m=-1)}}key(t,e){return t*100003+e}idx(t){let e=t/this.ds;return(Math.floor(e)%this.N+this.N)%this.N}frame(t,e){let n=this.N,s=t/this.ds,r=(Math.floor(s)%n+n)%n,o=(r+1)%n,a=s-Math.floor(s),l=(c,h)=>h.set(Le(c[r*3],c[o*3],a),Le(c[r*3+1],c[o*3+1],a),Le(c[r*3+2],c[o*3+2],a));return l(this.pos,e.p),l(this.tan,e.t).normalize(),l(this.rgt,e.r).normalize(),l(this.up,e.u).normalize(),e}nearest(t,e){let n=Math.floor(t/this.cell),s=Math.floor(e/this.cell),r=-1,o=1e9;for(let a=-1;a<=1;a++)for(let l=-1;l<=1;l++){let c=this.grid.get(this.key(n+a,s+l));if(c)for(let h of c){let d=this.pos[h*3]-t,u=this.pos[h*3+2]-e,m=d*d+u*u;m<o&&(o=m,r=h)}}return r<0?null:{i:r,d:Math.sqrt(o),y:this.pos[r*3+1],tunnel:this.tunnel[r]}}groundAt(t,e){if(this.cfg.road)return v0(this),b0(t,e,this.cfg.baseHeight(t,e));let n=this.cfg.baseHeight(t,e),s=this.nearest(t,e);if(s){let r=s.y-.95;s.tunnel?s.d<9&&n>r&&(n=r):n>r&&(n=Le(n,r,1-sn(3.6,12,s.d)))}return n}surfaceAt(t,e){if(this.cfg.road)return this.groundAt(t,e);let n=this.nearest(t,e);return n&&n.tunnel&&n.d<10.5?this.cfg.baseHeight(t,e):this.groundAt(t,e)}sOf(t,e){let n=this.nearest(t,e);return n?n.i*this.ds:0}};var ds=!1,fs=new mt,ps=new mt,Md=new mt,pt=(i=0,t=0,e=0)=>new P(i,t,e);function S0(i,t,e){let n=Math.sin(i*12.9898+t*78.233+e*37.719)*43758.5453;return n-Math.floor(n)}var Vn=class{constructor(){this.pos=[],this.col=[]}tri(t,e,n,s,r,o){this.pos.push(t.x,t.y,t.z,e.x,e.y,e.z,n.x,n.y,n.z),this.col.push(s.r,s.g,s.b,r.r,r.g,r.b,o.r,o.g,o.b)}geo(t,e){let n=t.attributes.position;for(let s=0;s<n.count;s+=3){let r=pt().fromBufferAttribute(n,s),o=pt().fromBufferAttribute(n,s+1),a=pt().fromBufferAttribute(n,s+2);this.tri(r,o,a,e(r).clone(),e(o).clone(),e(a).clone())}}build(){let t=new Oe;return t.setAttribute("position",new oe(this.pos,3)),t.setAttribute("color",new oe(this.col,3)),t.computeVertexNormals(),t.computeBoundingSphere(),t}};function di(i,t,e,n,s,r,o,a=.28){let l=new Ue(e,ds||e<1.2?0:1);l.index&&(l=l.toNonIndexed());let c=l.attributes.position,h=o()*100;for(let m=0;m<c.count;m++){let p=c.getX(m),x=c.getY(m),f=c.getZ(m),g=1+(S0(p+h,x,f)-.5)*a*2;c.setXYZ(m,t.x+p*g*n[0],t.y+x*g*n[1],t.z+f*g*n[2])}let d=t.y-e*n[1],u=t.y+e*n[1];fs.set(s),ps.set(r),i.geo(l,m=>{let p=Jn((m.y-d)/(u-d),0,1);return Md.copy(ps).lerp(fs,Math.pow(p,.8)).multiplyScalar(.92+S0(m.x,m.z,m.y)*.16)})}function Nn(i,t,e,n,s,r,o){ds&&(s=Math.max(3,Math.ceil(s/2)),t.length>3&&(t=[t[0],t[Math.floor(t.length/2)],t[t.length-1]])),fs.set(r),ps.set(o);let a=[];for(let l=0;l<t.length;l++){let c=l/(t.length-1),h=(l<t.length-1?t[l+1].clone().sub(t[l]):t[l].clone().sub(t[l-1])).normalize(),d=Math.abs(h.y)>.95?pt(1,0,0):pt(0,1,0),u=pt().crossVectors(h,d).normalize(),m=pt().crossVectors(h,u).normalize(),p=Le(e,n,c),x=[];for(let f=0;f<s;f++){let g=f/s*Math.PI*2;x.push(t[l].clone().addScaledVector(u,Math.cos(g)*p).addScaledVector(m,Math.sin(g)*p))}a.push({ring:x,col:Md.copy(fs).lerp(ps,c).clone()})}for(let l=0;l<a.length-1;l++){let c=a[l],h=a[l+1];for(let d=0;d<s;d++){let u=(d+1)%s,m=.82+.18*Math.cos(d/s*Math.PI*2-.8),p=c.col.clone().multiplyScalar(m),x=h.col.clone().multiplyScalar(m);i.tri(c.ring[d],h.ring[d],c.ring[u],p,x,p),i.tri(c.ring[u],h.ring[d],h.ring[u],p,x,x)}}}function vd(i,t,e,n,s,r,o,a,l,c=7,h=.35){ds&&(c=3);let d=pt(Math.cos(e),0,Math.sin(e)),u=pt(-d.z,0,d.x);fs.set(a),ps.set(l);let m=null;for(let p=0;p<=c;p++){let x=p/c,f=t.clone().addScaledVector(d,n*x);f.y+=s*x-r*x*x;let g=o*Math.sin(Math.PI*Math.min(1,x*1.15+.08)),y=f.clone().addScaledVector(u,-g);y.y-=g*h;let v=f.clone().addScaledVector(u,g);v.y-=g*h;let M=Md.copy(fs).lerp(ps,x).clone();if(m){let S=M.clone().multiplyScalar(.86);i.tri(m.s,f,m.L,m.c,M,m.c.clone().multiplyScalar(.86)),i.tri(m.L,f,y,m.c.clone().multiplyScalar(.86),M,S),i.tri(m.s,m.R,f,m.c,m.c,M),i.tri(m.R,v,f,m.c,M,M)}m={s:f,L:y,R:v,c:M}}}function Vv(i,t,e,n,s,r,o,a){ds&&(s=5);let l=pt(0,t+n,0),c=[];for(let u=0;u<s*2;u++){let m=u/(s*2)*Math.PI*2+a()*.1,p=u%2?e*.72:e;c.push(pt(Math.cos(m)*p,t+(u%2?.25:-.12)*n*.4,Math.sin(m)*p))}fs.set(r),ps.set(o);let h=fs.clone(),d=ps.clone();for(let u=0;u<c.length;u++){let m=c[u],p=c[(u+1)%c.length],x=.85+.2*Math.cos(u/c.length*Math.PI*2-.8);i.tri(m,p,l,d.clone().multiplyScalar(x),d.clone().multiplyScalar(x),h),i.tri(p,m,pt(0,t+n*.15,0),d.clone().multiplyScalar(.55),d.clone().multiplyScalar(.55),d.clone().multiplyScalar(.45))}}var ms=7031346,go=9069638,_r=4862498;function E0(i){let t=new Vn,e=13.5,n=[pt(0,-.3,0),pt(.2,4,.1),pt(-.1,8,.2),pt(.1,e-1.5,0)];Nn(t,n,.6,.3,7,_r,go);for(let r=0;r<5;r++){let o=r*1.256+i()*.3,a=pt(Math.cos(o)*1.9,-.2,Math.sin(o)*1.9),l=pt(-Math.sin(o)*.12,0,Math.cos(o)*.12),c=fs.set(_r).clone(),h=ps.set(ms).clone(),d=pt(0,2.6,0);t.tri(pt().copy(a).add(l),d,pt(0,-.2,0).add(l),c,h,c),t.tri(pt().copy(a).sub(l),pt(0,-.2,0).sub(l),d,c,c,h)}let s=[];for(let r=0;r<4;r++){let o=r*1.57+i()*.5,a=3.2+i()*1.2,l=pt(Math.cos(o)*a,e-.8+i()*.8,Math.sin(o)*a);Nn(t,[pt(0,e-3.5-r*.4,0),pt(Math.cos(o)*a*.5,e-1.6,Math.sin(o)*a*.5),l],.22,.1,5,ms,go),s.push(l)}s.push(pt(0,e,0));for(let r of s)di(t,r.clone().add(pt(0,.7,0)),2.5+i()*.6,[1.25,.55,1.25],8176714,3107626,i);return di(t,pt(0,e+1.1,0),2.6,[1.5,.5,1.5],8834130,3832366,i),{g:t.build(),h:e+2.4,canopyR:5.8,low:e-1.4}}function w0(i){let t=new Vn,e=4.2;Nn(t,[pt(0,-.3,0),pt(.15,e*.6,0),pt(0,e,.1)],.34,.2,6,_r,ms);let n=[pt(0,e+2.3,0)];for(let s=0;s<3;s++){let r=s*2.1+i()*.6,o=pt(Math.cos(r)*1.6,e+1.4+i()*.6,Math.sin(r)*1.6);Nn(t,[pt(0,e-.4,0),o],.14,.07,4,ms,go),n.push(o)}for(let s of n)di(t,s,1.9+i()*.5,[1.1,.85,1.1],9425239,3109424,i);return di(t,pt(0,e+1.2,0),2.2,[1.2,.7,1.2],7321670,2776872,i),{g:t.build(),h:e+4.2,canopyR:3.6,low:e-.3}}function T0(i){let t=new Vn,e=8.5,n=.9+i()*1.2,s=[];for(let a=0;a<=9;a++){let l=a/9;s.push(pt(n*l*l,e*l,0))}if(ds)Nn(t,s,.32,.19,5,8808010,11044188);else for(let a=0;a<s.length-1;a++)Nn(t,[s[a],s[a+1]],Le(.32,.2,a/9),Le(.3,.19,(a+1)/9),6,a%2?10254933:8808010,a%2?11044188:9202766);let r=s[s.length-1],o=12;for(let a=0;a<o;a++){let l=a/o*Math.PI*2+i()*.3,c=a%3===0;vd(t,r,l,(c?3.2:4.2)+i()*1.1,c?1.6:.8,(c?2.2:3.4)+i()*.8,.85,3836460,9228108,8,.45)}for(let a=0;a<(ds?0:3);a++){let l=a*2.1;di(t,r.clone().add(pt(Math.cos(l)*.3,-.35,Math.sin(l)*.3)),.24,[1,1,1],9071154,5915168,i,.05)}return{g:t.build(),h:e+1.2,canopyR:4.4,low:e-2.6}}function Wv(i){let t=new Vn,e=11;Nn(t,[pt(0,-.3,0),pt(0,e*.75,0)],.3,.14,6,_r,ms);let n=6;for(let s=0;s<n;s++){let r=s/n;Vv(t,1.6+r*(e-3),Le(2.9,.9,r),Le(2.6,2.4,r),9,s%2?4164170:4888659,2051884,i)}return{g:t.build(),h:e+.6,canopyR:2.9,low:1.3}}function Xv(i){let t=new Vn;Nn(t,[pt(0,-.2,0),pt(0,1.6,0)],.22,.16,6,6127418,8035398);let e=7;for(let s=0;s<e;s++){let r=s/e*Math.PI*2+i()*.4;vd(t,pt(0,1.5,0),r,2.4+i()*.6,1.7,2.2,.55,5020212,10146650,6,.15)}let n=t.build();return n.scale(1.45,1.45,1.45),{g:n,h:4.9,canopyR:3.4,low:.8}}function qv(i){let t=new Vn,e=6.5;Nn(t,[pt(0,-.3,0),pt(.2,e*.5,0),pt(-.1,e,.1)],.32,.1,6,3813418,5918278);for(let n=0;n<4;n++){let s=n*1.6+i(),r=e*(.45+n*.12);Nn(t,[pt(0,r,0),pt(Math.cos(s)*1.2,r+.9,Math.sin(s)*1.2),pt(Math.cos(s)*2,r+1.8,Math.sin(s)*2)],.12,.04,4,3813418,5918278)}return{g:t.build(),h:e+1,canopyR:2.2,low:2.5}}function Yv(i){let t=new Vn,e=5.2;Nn(t,[pt(0,-.3,0),pt(.5,e*.5,.1),pt(.2,e,0)],.28,.16,6,_r,ms);for(let n=0;n<3;n++){let s=n*2.1+i()*.5;Nn(t,[pt(.2,e-.6,0),pt(Math.cos(s)*2.2,e+.6,Math.sin(s)*2.2)],.12,.06,4,ms,go)}return di(t,pt(0,e+.9,0),2.6,[1.7,.32,1.7],10276698,4028974,i,.22),di(t,pt(.8,e+1.3,.5),1.8,[1.4,.3,1.4],11196518,4885044,i,.22),{g:t.build(),h:e+1.8,canopyR:4.6,low:e}}function $v(i){let t=new Vn;for(let n=0;n<8;n++)vd(t,pt(0,.05,0),n/8*Math.PI*2+i()*.3,1.6,1,1.3,.3,3111468,7323466,5,.1);let e=t.build();return e.scale(1.3,1.3,1.3),e}function Zv(i){let t=new Vn;return di(t,pt(0,.55,0),.95,[1.2,.8,1.1],7650634,2909224,i),di(t,pt(.7,.5,.3),.7,[1,.85,1],8833365,3107371,i),di(t,pt(-.5,.45,-.4),.6,[1,.85,1],7189574,2776871,i),t.build()}function Jv(i){let t=new Vn,e=new mt(4161324),n=new mt(10276188);for(let s=0;s<9;s++){let r=i()*Math.PI*2,o=i()*.35,a=Math.cos(r)*o,l=Math.sin(r)*o,c=.06,h=.5+i()*.5,d=(i()-.5)*.4,u=pt(Math.cos(r+1.57)*c,0,Math.sin(r+1.57)*c);t.tri(pt(a,0,l).add(u),pt(a+d,h,l+d*.5),pt(a,0,l).sub(u),e,n,e)}return t.build()}function Kv(i){let t=new Vn,e=new mt(4165428),n=new mt(16777215),s=new mt(16769126);t.tri(pt(-.02,0,0),pt(0,.5,0),pt(.02,0,0),e,e,e);for(let r=0;r<5;r++){let o=r/5*Math.PI*2,a=pt(0,.52,0);t.tri(a,pt(Math.cos(o)*.2,.56,Math.sin(o)*.2),pt(Math.cos(o+.6)*.2,.56,Math.sin(o+.6)*.2),s,n,n)}return t.build()}function jv(i){let t=new Vn;return di(t,pt(0,.25,0),.8,[1.2,.7,1],10722704,6249042,i,.32),t.build()}function Xi(i,t){ds=!1;let e=i(uo(t));ds=!0;let n=i(uo(t));return ds=!1,e.gLo=n.g,e}function A0(){let i=uo(4242),t={kapok:Xi(E0,11),round:Xi(w0,12),palm:Xi(T0,13),pine:Xi(Wv,14),banana:Xi(Xv,15),dead:Xi(qv,16),acacia:Xi(Yv,17),round2:Xi(w0,22),palm2:Xi(T0,23),kapok2:Xi(E0,21)},e={fern:$v(i),bush:Zv(i),grass:Jv(i),flower:Kv(i),rock:jv(i)};return{trees:t,cover:e,giant:Qv(i)}}function Qv(i){let t=new Vn,e=34;Nn(t,[pt(0,-1,0),pt(.6,10,.3),pt(-.4,22,0),pt(0,e,.2)],3.8,1.6,10,_r,go);for(let s=0;s<7;s++){let r=s*.9,o=pt(Math.cos(r)*6.5,-.6,Math.sin(r)*6.5);Nn(t,[pt(Math.cos(r)*2,5,Math.sin(r)*2),pt(Math.cos(r)*4.2,1.5,Math.sin(r)*4.2),o],1,.4,6,_r,ms)}let n=[pt(0,e+2,0)];for(let s=0;s<6;s++){let r=s*1.05+i()*.4,o=9+i()*3,a=pt(Math.cos(r)*o,e-2+i()*4,Math.sin(r)*o);Nn(t,[pt(0,e-8-s,0),pt(Math.cos(r)*o*.5,e-2,Math.sin(r)*o*.5),a],.9,.35,6,ms,go),n.push(a)}for(let s of n)di(t,s.clone().add(pt(0,1.5,0)),6+i()*1.5,[1.2,.6,1.2],8703058,2910762,i);for(let s=0;s<14;s++){let r=i()*Math.PI*2,o=5+i()*8,a=Math.cos(r)*o,l=Math.sin(r)*o,c=e-2+i()*2,h=6+i()*9;Nn(t,[pt(a,c,l),pt(a+.3,c-h*.5,l),pt(a,c-h,l+.2)],.08,.05,3,4160044,6265404)}return t.build()}var He=uo(1234),Yt=(i,t)=>i+(t-i)*He(),fi=i=>i[Math.floor(He()*i.length)],Jc=new mt,Un=()=>new P,Kc={x0:-380,x1:650,z0:-262,z1:800};var t1=[5940796,5217078,6795846,6268991,4887092],Fn={trees:1,shadows:!0,far:420},R0=null,I0=()=>R0||(R0=A0());function e1(i,t,e,n,s,r){let o=t1,a=Math.hypot(i-xe.x,e-xe.z),l=Math.hypot(i-un.x,e-un.z),c=Math.hypot(i-Qe.x,e-Qe.z),h,d=Ci(i),u=_d(i,e),m=Wi(i,e,gr),p=Wi(i,e,xr),x=Math.hypot(i-Ce.x,e-Ce.z);return t<xe.y+.35&&a<xe.r+6?h=t<xe.y-.4?8227946:14206092:t<Ce.y+.4&&x<Ce.r+10?h=t<Ce.y-.4?7309930:14206092:e>d-42&&t<2.2?h=t<ui+.2?13217914:r>.2?15390628:14863766:u>2?h=u>58?5978928:u>30?r>0?5129536:5722186:n<.8?6248016:r>.15?7039562:6117958:p<26&&t<-2?h=t<-12?7236190:r>0?9076330:8155230:m<6&&t<-.8?h=9210480:n<.72?h=r>0?9143415:8025192:s&&s.d<3.4&&s.y-t<2.2&&!s.tunnel?h=10524035:s&&s.d<6.5&&s.y-t<2.5&&!s.tunnel?h=10189394:c<30?h=r>.1?10715738:10124117:Math.hypot(i-Dn.x,e-Dn.z)<34?h=r>.1?11049594:9411162:l<un.r||Math.hypot(i-Kn.x,e-Kn.z)<60?h=r>0?10930524:9813330:Ra(i,e)>9&&r>.25?h=9276022:h=o[Math.floor((r*.5+.5)*4.99)],h}function P0(i,t={}){let e=t.bounds||Kc,n=t.color||e1,s=4,r=Math.round((e.x1-e.x0)/s)+1,o=Math.round((e.z1-e.z0)/s)+1,a=new Float32Array(r*o);for(let p=0;p<o;p++)for(let x=0;x<r;x++){let f=e.x0+x*s,g=e.z0+p*s;a[p*r+x]=i.groundAt(f,g)}let l=32,c=new fe,h,d,u=0,m=(p,x,f,g,y,v,M,S,T)=>{h.set([p,x,f,g,y,v,M,S,T],u*9);let _=(p+g+M)/3,b=(x+y+S)/3,R=(f+v+T)/3,I=g-p,A=y-x,N=v-f,G=M-p,D=S-x,L=T-f,k=A*L-N*D,U=N*G-I*L,W=I*D-A*G,F=Math.abs(U)/Math.hypot(k,U,W),V=i.nearest(_,R),X=hs(_*.05,R*.05,2),K=n(_,b,R,F,V,X);Jc.set(K);let Y=.94+He()*.12;for(let z=0;z<3;z++)d.set([Jc.r*Y,Jc.g*Y,Jc.b*Y],u*9+z*3);u++};for(let p=0;p<o-1;p+=l)for(let x=0;x<r-1;x+=l){let f=Math.min(o-1,p+l),g=Math.min(r-1,x+l),y=(f-p)*(g-x)*2;h=new Float32Array(y*9),d=new Float32Array(y*9),u=0;for(let S=p;S<f;S++)for(let T=x;T<g;T++){let _=e.x0+T*s,b=e.z0+S*s,R=_+s,I=b+s,A=a[S*r+T],N=a[S*r+T+1],G=a[(S+1)*r+T],D=a[(S+1)*r+T+1];T+S&1?(m(_,A,b,_,G,I,R,N,b),m(R,N,b,_,G,I,R,D,I)):(m(_,A,b,_,G,I,R,D,I),m(_,A,b,R,D,I,R,N,b))}let v=new Oe;v.setAttribute("position",new $e(h,3)),v.setAttribute("color",new $e(d,3)),v.computeVertexNormals(),v.computeBoundingSphere();let M=new Gt(v,wn.v);M.matrixAutoUpdate=!1,M.receiveShadow=!0,c.add(M)}return c}function L0(i,t){let e=new ir({color:3122120,emissive:669008,specular:12577023,shininess:90,flatShading:!0}),n=(A,N,G,D,L=48)=>{let k=new Ei(G,L,0,Math.PI*2),U=new Gt(k,e);U.rotation.x=-Math.PI/2,U.position.set(A,D,N),t.add(U)};n(xe.x,xe.z,xe.r+4,xe.y),n(Ce.x,Ce.z,Ce.r+6,Ce.y,40);let s=(A,N,G,D)=>{let L=[];for(let F=0;F<A.length-1;F++){let[V,X]=A[F],[K,Y]=A[F+1],z=Math.ceil(Math.hypot(K-V,Y-X)/3);for(let it=0;it<z;it++)L.push([Le(V,K,it/z),Le(X,Y,it/z)])}L.push(A[A.length-1]);let k=[];for(let F=0;F<L.length-1;F++){let[V,X]=L[F],[K,Y]=L[F+1],z=K-V,it=Y-X,ht=Math.hypot(z,it),It=-it/ht*N,ut=z/ht*N,Ut=G(V,X,F/L.length),Ae=G(K,Y,(F+1)/L.length);k.push(V-It,Ut,X-ut,K-It,Ae,Y-ut,V+It,Ut,X+ut,V+It,Ut,X+ut,K-It,Ae,Y-ut,K+It,Ae,Y+ut)}let U=new Oe;U.setAttribute("position",new oe(k,3)),U.computeVertexNormals();let W=new Gt(U,D);return t.add(W),W},r=new ir({color:3911888,emissive:869728,specular:12577023,shininess:70,side:hn});s(gr,6.5,(A,N,G)=>-1.9-G*1.2,r),s(xr,15,()=>-15.8,r);let o=new os(1600,700,64,28),a=new Gt(o,new ir({color:2793424,emissive:603474,specular:14217983,shininess:120,flatShading:!0}));a.rotation.x=-Math.PI/2,a.position.set(130,ui,1e3),t.add(a);let l=[];for(let A=-380;A<650;A+=6){let N=Ci(A),G=Ci(A+6),D=N+1.5,L=G+1.5;l.push(A,ui+.06,D-1.4,A+6,ui+.06,L-1.4,A,ui+.06,D+1.4,A,ui+.06,D+1.4,A+6,ui+.06,L-1.4,A+6,ui+.06,L+1.4)}let c=new Oe;c.setAttribute("position",new oe(l,3));let h=new Gt(c,new le({color:16777215,transparent:!0,opacity:.7,side:hn}));t.add(h);let d=o.attributes.position.array.slice(),u=A=>{let N=o.attributes.position.array;for(let G=0;G<N.length;G+=3)N[G+2]=Math.sin(d[G]*.05+A*1.3)*.35+Math.cos(d[G+1]*.07+A)*.3;o.attributes.position.needsUpdate=!0,o.computeVertexNormals(),h.material.opacity=.55+Math.sin(A*1.6)*.2},m=[],p=[],x={p:Un(),t:Un(),r:Un(),u:Un()},f=null;for(let A=0;A<i.N;A+=4){let N=A*i.ds;if(i.frame(N,x),!(x.p.y<.2&&!i.tunnel[A])){f=null;continue}let D=x.p.clone().addScaledVector(x.r,2.3).setY(x.p.y-.78),L=x.p.clone().addScaledVector(x.r,4).setY(x.p.y-.78);f&&m.push(...f[0].toArray(),...D.toArray(),...f[1].toArray(),...f[1].toArray(),...D.toArray(),...L.toArray()),f=[D,L]}if(m.length){let A=new Oe;A.setAttribute("position",new oe(m,3)),A.computeVertexNormals();let N=new Gt(A,new nn({color:4634326,emissive:871011,side:hn}));t.add(N)}let g=new yt(xe.x-yn.x,xe.z-yn.z).normalize(),y=yn.x+g.x*11.5,v=yn.z+g.y*11.5,S=mo(yn.x+g.x*7,yn.z+g.y*7)-xe.y,T=document.createElement("canvas");T.width=32,T.height=128;let _=T.getContext("2d");_.fillStyle="#7fd4ef",_.fillRect(0,0,32,128);for(let A=0;A<40;A++)_.fillStyle=`rgba(255,255,255,${.35+Math.random()*.5})`,_.fillRect(Math.random()*32,Math.random()*128,2+Math.random()*3,10+Math.random()*30);let b=new er(T);b.wrapS=b.wrapT=tr,b.repeat.set(2,S/10);let R=new Gt(new os(6,S),new le({map:b,transparent:!0,opacity:.92,side:hn}));R.position.set(y,xe.y+S/2,v),R.rotation.y=Math.atan2(g.x,g.y),t.add(R);let I=new Gt(dd(new Ei(5,10),16777215),wn.vBasic);return I.rotation.x=-Math.PI/2,I.position.set(y+g.x*2,xe.y+.05,v+g.y*2),t.add(I),{tex:b,waves:u,fallPos:new P(y,xe.y+S/2,v)}}function n1(i,t,e,n){let s=[],r=[8016435,9134144,7162414,9660486];for(let a=0;a<e;a+=.42){let l=fi(r);s.push(ft(new ot(i,.38,.12),l,[0,a+.2,t/2])),s.push(ft(new ot(i,.38,.12),fi(r),[0,a+.2,-t/2])),s.push(ft(new ot(.12,.38,t),fi(r),[i/2,a+.2,0])),He()>.15&&s.push(ft(new ot(.12,.38,t),fi(r),[-i/2,a+.2,0]))}s.push(ft(new ot(.8,1.6,.14),3810582,[i*.15,.8,t/2+.03]));let o=fi([9080726,10251078,8225418]);return s.push(ft(new ot(i+.8,.12,t/2+.6),o,[0,e+.55,t/4+.1],[.5+n,0,0])),s.push(ft(new ot(i+.8,.12,t/2+.6),o,[0,e+.55,-t/4-.1],[-.5+n,0,0])),He()>.4&&s.push(ft(new ot(.9,.05,.7),10703914,[i*.2,e+.7,t/4],[.5,0,0])),s}function D0(i,t,e){let n={p:Un(),t:Un(),r:Un(),u:Un()},s=[],r=(p,x,f,g,y=0)=>{let v=i.surfaceAt(x,f)+y,M=new Qt().makeRotationY(g).setPosition(x,v,f);for(let S of p)S.applyMatrix4(M),s.push(S)},o=(p,x,f)=>{let g=i.nearest(p,x);return!g||g.d>f};for(let p=e-16;p<=e+16;p+=4){i.frame(p,n);let x=[ft(new ot(4,.9,2.4),11565637)],f=n.t.clone().setY(0).normalize(),g=new Qt().makeBasis(f,new P(0,1,0),f.clone().cross(new P(0,1,0))),y=n.p.clone().addScaledVector(n.r,2.15).setY(n.p.y-.75);g.setPosition(y),x[0].applyMatrix4(g),s.push(x[0]);let v=ft(new ot(4,.08,.25),15909403);v.applyMatrix4(new Qt().copy(g).multiply(new Qt().makeTranslation(0,.47,-1.08))),s.push(v)}for(let p=e-15;p<=e+15;p+=6){i.frame(p,n);for(let y of[-1,1]){let v=n.p.clone().addScaledVector(n.r,y*(y>0?3.4:1.6)),M=i.surfaceAt(v.x,v.z),S=ft(new se(.14,.16,n.p.y+3.7-M,6),7029795,[v.x,(M+n.p.y+3.7)/2,v.z]);s.push(S)}let x=n.p.clone().addScaledVector(n.r,.9).setY(n.p.y+3.8),f=new Qt().makeBasis(n.r,new P(0,1,0),n.t.clone().negate());f.multiply(new Qt().makeRotationZ(.12)),f.setPosition(x);let g=ft(new ot(6.4,.16,6.2),13780794);g.applyMatrix4(f),s.push(g)}let a=0,l=0;for(;a<7&&l<400;){l++;let p=Qe.x+Yt(-26,26),x=Qe.z+Yt(-26,26),f=i.nearest(p,x);if(!f||f.d<5.5||f.d>16)continue;let g=Yt(3,4.5),y=Yt(3,4),v=Yt(2,2.6);r(n1(g,y,v,Yt(-.12,.12)),p,x,Yt(0,Math.PI)),a++}for(let p=0;p<40;p++){let x=Qe.x+Yt(-34,34),f=Qe.z+Yt(-34,34);if(!o(x,f,3.2))continue;let g=He();g<.45?r([ft(new se(.35,.35,.9,7),fi([8014634,9067059]),[0,.45,0]),ft(new se(.37,.37,.08,7),4868682,[0,.7,0])],x,f,0):g<.8?r([ft(new ot(.8,.8,.8),fi([12159826,11041605]),[0,.4,0])],x,f,Yt(0,3)):r([ft(new ot(1.6,.7,1.1),7232074,[0,.75,0]),ft(new Rs(.5),16761370,[0,1.15,0],[0,0,0],[1.3,.6,.9]),ft(new se(.22,.22,.15,8),2763306,[.55,.25,.58],[Math.PI/2,0,0]),ft(new se(.22,.22,.15,8),2763306,[-.55,.25,.58],[Math.PI/2,0,0])],x,f,Yt(0,3))}{let p=Qe.x+18,x=Qe.z-14;for(let g=0;g<30&&!o(p,x,7);g++)p=Qe.x+Yt(-30,30),x=Qe.z+Yt(-30,30);let f=[];for(let[g,y]of[[-1,-1],[1,-1],[-1,1],[1,1]])f.push(ft(new ot(.25,6,.25),7029795,[g*1.2,3,y*1.2]));f.push(ft(new se(1.8,1.8,2.4,10),9067059,[0,7.2,0])),f.push(ft(new Sn(2.1,1.2,10),7172984,[0,9,0])),r(f,p,x,0)}{let p=I0().giant.clone();r([p],Bs.x,Bs.z,0,-.5)}for(let p=0;p<18;p++){let x=He()*Math.PI*2,f=Yt(6,16),g=yn.x+Math.cos(x)*f,y=yn.z+Math.sin(x)*f;r([ft(new Rs(Yt(1.5,3.5)),fi([9143415,8025192,9867391]),[0,.6,0],[Yt(0,3),Yt(0,3),0],[1,Yt(.6,1.2),1])],g,y,0)}let c=us(s),h=new Gt(c,wn.v);h.matrixAutoUpdate=!1,t.add(h),i.frame(e-15,n);let d=document.createElement("canvas");d.width=512,d.height=128;let u=d.getContext("2d");u.fillStyle="#5a3418",u.fillRect(0,0,512,128),u.fillStyle="#ffcc33",u.font="bold 52px Arial, sans-serif",u.textAlign="center",u.textBaseline="middle",u.fillText("ISLAND RUSH",256,66,490);let m=new Gt(new os(4,1),new le({map:new er(d)}));m.position.copy(n.p).addScaledVector(n.r,.9).setY(n.p.y+3.2),m.lookAt(m.position.clone().sub(n.t)),t.add(m)}function i1(i,t,e){if(t>Ci(i)-70)return[["palm",5],["palm2",4],["banana",2],["round",1]];let n=Math.hypot(i-de.x,t-de.z);return n<de.r+10?[["dead",5],["pine",2]]:n<de.r+45?[["pine",4],["dead",1],["round",2],["acacia",1]]:Math.hypot(i-Dn.x,t-Dn.z)<80?[["palm",3],["kapok",3],["banana",3],["round2",1]]:Math.hypot(i-Kn.x,t-Kn.z)<75||Math.hypot(i-un.x,t-un.z)<un.r+30?[["acacia",5],["round",2],["palm",1]]:Ra(i,t)>6?[["pine",5],["round",3]]:t<40||i<-160?[["kapok",3],["kapok2",2],["round",3],["round2",2],["palm",2],["banana",3]]:[["pine",4],["round",3],["round2",2],["kapok",2],["banana",1]]}function s1(i){let t=0;for(let[,n]of i)t+=n;let e=He()*t;for(let[n,s]of i)if((e-=s)<=0)return n;return i[0][0]}function r1(i,t,e,n){return n<xe.y+.6&&Math.hypot(t-xe.x,e-xe.z)<xe.r+6||n<Ce.y+.6&&Math.hypot(t-Ce.x,e-Ce.z)<Ce.r+8||e>Ci(t)-3||Wi(t,e,gr)<8||Wi(t,e,xr)<22}function o1(i,t){if($c(i,t)||Math.hypot(i-Bs.x,t-Bs.z)<27||Math.hypot(i-un.x,t-un.z)<un.r-4&&He()>.06||Math.hypot(i-Qe.x,t-Qe.z)<30&&He()>.12||Math.hypot(i-Dn.x+15,t-Dn.z)<22||Math.hypot(i-Kn.x,t-Kn.z)<60&&He()>.25||Math.hypot(i-yn.x,t-yn.z)<12)return!0;let s=Math.hypot(i-de.x,t-de.z);return s<55||s<de.r+70&&He()<.6||Math.hypot(i-Kn.x,t-Kn.z)<40}function N0(i,t,e={}){let n=e.bounds||Kc,s=e.zoneMix||i1,r=e.isWet||r1,o=e.exclude||o1,a=e.trees||12e3,l=I0(),c=l.trees,h=wn.tree,d=80,u=new Map,m=new Qt,p=new bn,x=new P,f=new P,g=new P(0,1,0),y=new mt,v={p:Un(),t:Un(),r:Un(),u:Un()},M=27,S=0,T=Math.round(a*Fn.trees);for(let A=0;A<T*2.2&&S<T;A++){let N,G;if(A%5===0)N=Yt(n.x0+4,n.x1-4),G=Yt(n.z0+4,n.z1-4);else{let Y=Math.floor(He()*i.N);i.frame(Y*i.ds,v);let z=He()<.5?-1:1,it=3+Math.pow(He(),1.6)*150;N=v.p.x+v.r.x*it*z+Yt(-6,6),G=v.p.z+v.r.z*it*z+Yt(-6,6)}if(N<n.x0||N>n.x1||G<n.z0||G>n.z1)continue;let D=i.nearest(N,G),L=D?D.d:999,k=i.surfaceAt(N,G);if(o(N,G,k)||e.block&&e.block(N,G)||r(i,N,G,k))continue;let U=s1(s(N,G,k)),W=c[U],F=Yt(.8,1.3),V=W.h*F;if(D){let Y=D.y-k;if(Y>V+1.3){if(L<1.6)continue}else if(Y<3.5){let it=W.low*F;if(L<2.6||L<W.canopyR*F+1.2&&it<Y+3)continue}else if(L<W.canopyR*F+1.6)continue}let X=Math.floor((N-n.x0)/d)+":"+Math.floor((G-n.z0)/d)+":"+U,K=u.get(X);K||u.set(X,K=[]),K.push([N,k-.15,G,F,He()*Math.PI*2]),S++}let _=[];for(let[A,N]of u){let G=A.split(":")[2],D=new zi(c[G].g,h,N.length),L=new zi(c[G].gLo,h,N.length);N.forEach(([k,U,W,F,V],X)=>{p.setFromAxisAngle(g,V),m.compose(f.set(k,U,W),p,x.set(F,F*Yt(.9,1.12),F)),D.setMatrixAt(X,m),L.setMatrixAt(X,m);let K=Yt(.85,1.12);y.setRGB(K*Yt(.9,1.06),K*Yt(.96,1.04),K*Yt(.85,1)),D.setColorAt(X,y),L.setColorAt(X,y)});for(let k of[D,L])k.instanceMatrix.needsUpdate=!0,k.computeBoundingSphere(),k.matrixAutoUpdate=!1,t.add(k);D.castShadow=Fn.shadows,D.userData.lod="hi",L.userData.lod="lo",_.push(D,L)}let b=l.cover,R=[[b.grass,5200,1.8,14],[b.fern,2200,2.4,12],[b.bush,1300,3,18],[b.flower,900,2,9],[b.rock,420,3,40]],I=[16735631,16765503,16777215,11894015,16747069];for(let[A,N,G,D]of R){let L=Math.round(N*Fn.trees),k=[];for(let W=0;W<L*3&&k.length<L;W++){let F=Math.floor(He()*i.N);if(i.tunnel[F])continue;i.frame(F*i.ds,v);let V=He()<.5?-1:1,X=Yt(G,D),K=v.p.x+v.r.x*X*V+Yt(-1,1),Y=v.p.z+v.r.z*X*V+Yt(-1,1),z=i.nearest(K,Y);if(z&&z.d<G-.3)continue;let it=i.surfaceAt(K,Y);r(i,K,Y,it)||e.exclude&&o(K,Y,it)||e.block&&e.block(K,Y)||e.coverSkip&&e.coverSkip(K,Y,it,A===b.rock)||!e.bounds&&Y>Ci(K)-42&&it<2.2&&A!==b.rock&&He()>.15||!e.bounds&&Math.hypot(K-de.x,Y-de.z)<de.r&&A!==b.rock&&He()>.3||k.push([K,it,Y])}let U=new Map;for(let W of k){let F=Math.floor((W[0]-n.x0)/d)+":"+Math.floor((W[2]-n.z0)/d),V=U.get(F);V||U.set(F,V=[]),V.push(W)}for(let W of U.values()){let F=new zi(A,h,W.length);W.forEach(([V,X,K],Y)=>{let z=Yt(.7,1.4);p.setFromAxisAngle(g,He()*6.28),m.compose(f.set(V,X-.05,K),p,x.set(z,z,z)),F.setMatrixAt(Y,m),A===b.flower?F.setColorAt(Y,y.set(fi(I))):F.setColorAt(Y,y.setRGB(Yt(.85,1.1),Yt(.9,1.1),Yt(.85,1.05)))}),F.computeBoundingSphere(),F.matrixAutoUpdate=!1,F.userData.lod=A===b.rock?void 0:"cover",t.add(F),_.push(F)}}return _}var C0=()=>({});function U0(i,t){let e=[],n=(U,W,F,V,X)=>{let K=new Qt().makeRotationY(V).setPosition(W,X!=null?X:i.surfaceAt(W,F),F);for(let Y of U)Y.applyMatrix4(K),e.push(Y)},s={p:Un(),t:Un(),r:Un(),u:Un()},r=mo(de.x,de.z),o=new le({color:16738842,toneMapped:!1}),a=new Gt(new Ei(de.crater-2,24),o);a.rotation.x=-Math.PI/2,a.position.set(de.x,r+1.2,de.z),t.add(a);let l=document.createElement("canvas");l.width=64,l.height=256;let c=l.getContext("2d"),h=c.createLinearGradient(0,0,64,0);h.addColorStop(0,"#9a1c00"),h.addColorStop(.3,"#ff6a10"),h.addColorStop(.5,"#ffb030"),h.addColorStop(.7,"#ff6a10"),h.addColorStop(1,"#9a1c00"),c.fillStyle=h,c.fillRect(0,0,64,256);for(let U=0;U<90;U++)c.fillStyle=Math.random()<.5?"rgba(255,230,120,0.55)":"rgba(120,20,0,0.45)",c.beginPath(),c.ellipse(8+Math.random()*48,Math.random()*256,2+Math.random()*6,4+Math.random()*14,0,0,Math.PI*2),c.fill();let d=new er(l);d.wrapS=d.wrapT=tr;let u=new le({map:d,side:hn,toneMapped:!1});for(let U of[.6,2.4,4.3,5.4]){let W=[],F=[],V=null,X=0,K=null;for(let z=de.crater-1;z<92;z+=2.5){let it=U+Math.sin(z*.08+U)*.18,ht=de.x+Math.cos(it)*z,It=de.z+Math.sin(it)*z,ut=1.4+z*.03,Ut=-Math.sin(it)*ut,Ae=Math.cos(it)*ut,Vt=mo(ht,It)+.3;K&&(X+=Math.hypot(ht-K[0],It-K[1],Vt-K[2])),K=[ht,It,Vt];let ee=[ht-Ut,Vt,It-Ae,ht+Ut,Vt,It+Ae],re=X/10;V&&(W.push(...V.p.slice(0,3),...ee.slice(0,3),...V.p.slice(3),...V.p.slice(3),...ee.slice(0,3),...ee.slice(3)),F.push(0,V.v,0,re,1,V.v,1,V.v,0,re,1,re)),V={p:ee,v:re}}let Y=new Oe;Y.setAttribute("position",new oe(W,3)),Y.setAttribute("uv",new oe(F,2)),t.add(new Gt(Y,u))}let m=220,p=new Ue(1,0),x=new zi(p,new le({color:16777215,toneMapped:!1}),m);x.frustumCulled=!1,t.add(x);for(let U=0;U<m;U++)x.setColorAt(U,new mt(16747040)),x.setMatrixAt(U,new Qt().makeScale(0,0,0));let f=Array.from({length:m},()=>({p:new P,v:new P,life:0,size:1,max:1})),g=0,y=0,v=/[?&]boom/.test(location.search)?.3:6,M=new P(de.x,r+2,de.z),S=(U,W,F)=>{let V=f[g];g=(g+1)%m,V.p.copy(M).add(new P((Math.random()-.5)*6,0,(Math.random()-.5)*6));let X=Math.random()*Math.PI*2,K=Math.random()*W;V.v.set(Math.cos(X)*K,U*(.75+Math.random()*.4),Math.sin(X)*K),V.size=F*(.6+Math.random()*.8),V.life=V.max=4+Math.random()*3},T=new mt,_=new mt(16766282),b=new mt(16734736),R=new mt(3809304),I=new Qt,A=new bn,N=new P,G=new nn({color:8025456,transparent:!0,opacity:.75,flatShading:!0,depthWrite:!1}),D=[];for(let U=0;U<22;U++){let W=new Gt(new Ue(5,0),G.clone());t.add(W),D.push({m:W,ph:U/22})}let L=0;C0=(U,W,F)=>{let V=!1;for(y+=W*(14+L*60);y>1;)y--,S(24+L*14,4+L*6,2.2);if(v-=W,v<0){v=14+Math.random()*10,L=1,V=!0;for(let Y=0;Y<45;Y++)S(38+Math.random()*16,10+Math.random()*12,4)}L=Math.max(0,L-W*.35);for(let Y=0;Y<m;Y++){let z=f[Y];z.life>0&&(z.life-=W,z.v.y-=9.8*W,z.p.addScaledVector(z.v,W),z.p.y<mo(z.p.x,z.p.z)+.5&&z.v.y<0&&(z.life=Math.min(z.life,.6),z.v.multiplyScalar(.1)));let it=Math.max(0,z.life/z.max),ht=z.life>0?z.size*(.5+it*.6):0;I.compose(z.p,A,N.set(ht,ht,ht)),x.setMatrixAt(Y,I),T.copy(R).lerp(b,Math.min(1,it*1.6)).lerp(_,Math.max(0,it-.6)*2.2),x.setColorAt(Y,T)}x.instanceMatrix.needsUpdate=!0,x.instanceColor.needsUpdate=!0,d.offset.y-=W*.22;let X=.85+Math.sin(U*2.3)*.1+Math.sin(U*5.1)*.05+L*.2;o.color.setRGB(1,.42*X,.1*X);for(let Y of D){let z=(U*.05+Y.ph)%1;Y.m.position.set(de.x+Math.sin(Y.ph*40)*4+z*30,r+4+z*80,de.z+Math.cos(Y.ph*30)*4+z*10),Y.m.scale.setScalar((.6+z*2.8)*(1+L*.6)),Y.m.material.opacity=.72*(1-z),Y.m.material.color.setRGB(.48-L*.2,.46-L*.2,.44-L*.2)}let K=F?Math.hypot(F.x-de.x,F.z-de.z):9999;return{boom:V&&K<420,near:K<190,dist:K}};{let U=Dn.x-18,W=Dn.z,F=i.surfaceAt(U,W)-.5,V=[],X=[10787716,10129787,11445903];for(let K=0;K<6;K++){let Y=26-K*3.8;V.push(ft(new ot(Y,2.6,Y),X[K%3],[0,1.3+K*2.6,0],[0,0,0],[1,1,1],.08)),V.push(ft(new ot(Y+.3,.35,Y+.3),7309898,[0,2.65+K*2.6,0]))}for(let K=0;K<16;K++)V.push(ft(new ot(4.2,.5,1),12103833,[0,.25+K*.98,13-K*.72]));V.push(ft(new ot(5,4,5),10129787,[0,17.6,0])),V.push(ft(new ot(1.6,2.4,.4),2761760,[0,17,2.5])),V.push(ft(new ot(6,.6,6),8748134,[0,19.9,0])),n(V,U,W,Math.PI/2,F)}for(let U=0;U<18;U++){let W=i.idx(i.sOf(Dn.x+30,Dn.z)+Yt(-60,60));i.frame(W*i.ds,s);let F=He()<.5?-1:1,V=Yt(5,22),X=s.p.x+s.r.x*V*F,K=s.p.z+s.r.z*V*F,Y=i.nearest(X,K);if(Y&&Y.d<4.5)continue;let z=He()<.55,it=z?Yt(1.5,4.5):Yt(5.5,7),ht=[ft(new ot(1.6,.5,1.6),10129787,[0,.25,0]),ft(new se(.55,.62,it,8),fi([11840403,10985094]),[0,.5+it/2,0],[0,0,0],[1,1,1],.06)];z?ht.push(ft(new se(.55,.55,1.2,8),10985094,[1.2,.5,.3],[0,0,Math.PI/2])):ht.push(ft(new ot(1.5,.5,1.5),10129787,[0,it+.75,0])),ht.push(ft(new Ue(.7,0),6261306,[.2,z?it*.6:it*.4,.4],[0,0,0],[1,1.6,.6])),n(ht,X,K,He()*3)}{let U=i.sOf(512,532);i.frame(U,s);let W=(K,Y)=>s.p.clone().addScaledVector(s.r,K).addScaledVector(s.u,Y),F=s.t.clone().setY(0).normalize(),V=Math.atan2(F.x,F.z);for(let K of[-1,1]){let Y=W(K*3.4,0),z=i.surfaceAt(Y.x,Y.z);n([ft(new ot(1.4,s.p.y+6.5-z,1.4),11445903,[0,(s.p.y+6.5-z)/2,0],[0,0,0],[1,1,1],.08)],Y.x,Y.z,V,z)}let X=W(0,6.9);n([ft(new ot(9.2,1.4,1.6),10787716,[0,0,0],[0,0,0],[1,1,1],.08),ft(new ot(2,1,1.7),13805622,[0,.2,0])],X.x,X.z,V+Math.PI/2,X.y)}{let F=i.surfaceAt(205,652),V=[ft(new se(3.4,3.8,2,10),9077880,[0,1,0])];for(let K=0;K<6;K++)V.push(ft(new se(2.6-K*.22,2.8-K*.22,3,10),K%2?14169132:16052714,[0,3.5+K*3,0]));V.push(ft(new se(1.9,1.9,.4,10),2763306,[0,20.2,0])),V.push(ft(new Sn(1.9,2.2,10),14169132,[0,23.4,0])),n(V,205,652,0,F);let X=new Gt(new se(1.3,1.3,2,10),new le({color:16773800}));X.position.set(205,F+21.4,652),t.add(X)}{let U=[ft(new ot(6,3,18),7031344,[0,0,0],[0,0,0],[1,1,1],.1),ft(new Sn(3.1,5,4),7031344,[0,0,11],[Math.PI/2,Math.PI/4,0],[1,1,.7]),ft(new se(.3,.35,14,6),5914152,[0,7,1]),ft(new ot(7,5,.15),15260864,[0,9,1],[.1,0,.2]),ft(new se(.25,.3,9,6),5914152,[0,4,-6],[.3,0,0])],W=new Qt().makeRotationFromEuler(new Yn(.12,.7,.32)).setPosition(395,ui-.6,800);for(let F of U)F.applyMatrix4(W),e.push(F)}for(let U=0;U<5;U++){let W=250+U*34+Yt(-6,6),F=Ci(W)-Yt(20,30),V=i.nearest(W,F);if(V&&V.d<9)continue;let X=[];for(let[K,Y]of[[-1,-1],[1,-1],[-1,1],[1,1]])X.push(ft(new se(.12,.14,2.6,5),8018490,[K*1.4,1.3,Y*1.4]));X.push(ft(new Sn(2.8,1.8,6),14268776,[0,3.3,0],[0,.5,0],[1,1,1],.1)),X.push(ft(new ot(1.2,.5,.6),fi([16740186,5944319,16765773]),[2.4,.25,.4])),n(X,W,F,He()*3)}let k=new Gt(us(e),wn.v);return k.matrixAutoUpdate=!1,k.castShadow=Fn.shadows,k.receiveShadow=Fn.shadows,t.add(k),{update:(U,W,F)=>C0(U,W,F)}}function F0(i,t={}){let e=t.skyCenter||{x:140,z:260},n=new $n(1900,24,14),s=[],r=n.attributes.position,o=new mt(4034528),a=new mt(13954294);for(let x=0;x<r.count;x++){let f=r.getY(x)/1900,g=Math.pow(Jn(f,0,1),.55),y=a.clone().lerp(o,g);s.push(y.r,y.g,y.b)}n.setAttribute("color",new oe(s,3));let l=new Gt(n,new le({vertexColors:!0,side:En,fog:!1,depthWrite:!1}));l.renderOrder=-10,i.add(l);let c=new le({vertexColors:!0,fog:!1}),h=[];for(let x=0;x<46;x++){let f=x/46*Math.PI*2+Yt(-.04,.04),g=Yt(950,1150),y=Yt(110,230),v=e.x+Math.cos(f)*g,M=e.z+Math.sin(f)*g;!t.skyCenter&&M>900&&He()>.25||t.skyCenter&&He()<.55||(h.push(ft(new Sn(Yt(110,190),y,7),fi([7314058,8037782,8957599]),[v,y/2-14,M],[0,He()*3,0],[1,1,Yt(.7,1.2)],.08)),y>170&&h.push(ft(new Sn(34,34,7),15922936,[v,y-30,M])))}let d=us(h);d.index&&(d=d.toNonIndexed()),d.computeVertexNormals();let u=new Gt(d,c);i.add(u);let m=new fe,p=new nn({color:16777215,emissive:10135472,flatShading:!0,fog:!1});for(let x=0;x<26;x++){let f=new fe;for(let v=0;v<4;v++){let M=new Gt(new Ue(Yt(10,18),0),p);M.position.set(v*Yt(10,16),Yt(-3,4),Yt(-6,6)),M.scale.y=.55,f.add(M)}let g=He()*Math.PI*2,y=Yt(150,750);f.position.set(e.x+Math.cos(g)*y,Yt(140,230),e.z+Math.sin(g)*y),m.add(f)}return i.add(m),{clouds:m,sky:l,mountains:u}}var jc="islandOutbreak.save",pn={ok:!1,env:"off",device:"desktop",user:null,adsOff:!1,adblock:!1,_playing:!1,async init(){try{let i=window.CrazyGames&&window.CrazyGames.SDK;if(i){await Promise.race([i.init(),new Promise(e=>setTimeout(e,4e3))]);let t=i.environment;if(this.env=t||"disabled",this.ok=t==="local"||t==="crazygames",this.ok){try{let e=i.user&&i.user.systemInfo;e&&e.device&&e.device.type&&(this.device=e.device.type)}catch{}try{let e=await Promise.race([i.user.getUser(),new Promise(n=>setTimeout(()=>n(null),1500))]);e&&e.username&&(this.user={name:e.username,pic:e.profilePictureUrl||""})}catch{}}}}catch{this.ok=!1}if(!this.ok)try{window.matchMedia("(pointer: coarse)").matches&&(this.device="mobile")}catch{}},call(i){if(this.ok)try{i(window.CrazyGames.SDK)}catch{}},loadingStart(){this.call(i=>i.game.loadingStart())},loadingStop(){this.call(i=>i.game.loadingStop())},gameplayStart(){this._playing||(this._playing=!0,this.call(i=>i.game.gameplayStart()))},gameplayStop(){this._playing&&(this._playing=!1,this.call(i=>i.game.gameplayStop()))},happytime(){this.call(i=>i.game.happytime())},ad(i,t,e){return new Promise(n=>{if(!this.ok||this.adsOff||i==="rewarded"&&this.adblock){n(!1);return}let s=!1,r=!1,o=0,a=(l,c)=>{r||(r=!0,clearTimeout(o),s&&e&&e(),c==="adsDisabled"&&(this.adsOff=!0),c==="adblock"&&(this.adblock=!0),n(l))};o=setTimeout(()=>a(!1,"timeout"),15e3);try{window.CrazyGames.SDK.ad.requestAd(i,{adStarted:()=>{r||(s=!0,clearTimeout(o),o=setTimeout(()=>a(!1,"timeout"),18e4),t&&t())},adFinished:()=>a(!0),adError:l=>a(!1,typeof l=="string"?l:l&&l.code)})}catch{a(!1,"other")}})},rewardedOk(){return this.ok&&!this.adsOff&&!this.adblock},muted(){if(!this.ok)return!1;try{return!!window.CrazyGames.SDK.game.settings.muteAudio}catch{return!1}},onSettings(i){this.call(t=>t.game.addSettingsChangeListener(i))},updateRoom(i,t,e){this.call(n=>n.game.updateRoom({roomId:i,isJoinable:t,inviteParams:e}))},leftRoom(){this.call(i=>i.game.leftRoom())},joinParam(i){let t=null;try{this.ok&&(t=window.CrazyGames.SDK.game.getInviteParam(i))}catch{t=null}return typeof t=="string"?t:null},load(){let i=null;if(this.ok)try{i=window.CrazyGames.SDK.data.getItem(jc)}catch{i=null}if(i==null)try{i=window.localStorage.getItem(jc)}catch{i=null}try{return i?JSON.parse(i):{}}catch{return{}}},save(i){let t=JSON.stringify(i);if(this.ok)try{window.CrazyGames.SDK.data.setItem(jc,t)}catch{}try{window.localStorage.setItem(jc,t)}catch{}}};var xo=4,a1=.25,l1=1.1;function c1(i,t){return Math.hypot(i-xe.x,t-xe.z)<xe.r+4?xe.y:Math.hypot(i-Ce.x,t-Ce.z)<Ce.r+6?Ce.y:Wi(i,t,xr)<15?-15.8:Wi(i,t,gr)<6.5?-2.2:t>650?ui:NaN}var Qc=class{constructor(t){let e=this.B=Kc;this.nx=Math.round((e.x1-e.x0)/xo)+1,this.nz=Math.round((e.z1-e.z0)/xo)+1,this.H=new Float32Array(this.nx*this.nz),this.D=new Float32Array(this.nx*this.nz);for(let n=0;n<this.nz;n++)for(let s=0;s<this.nx;s++){let r=e.x0+s*xo,o=e.z0+n*xo,a=n*this.nx+s,l=t.groundAt(r,o),c=c1(r,o);this.H[a]=l,this.D[a]=c===c&&c>l?c-l:0}}_lerp(t,e,n){let s=this.B,r=Math.min(Math.max((e-s.x0)/xo,0),this.nx-1.001),o=Math.min(Math.max((n-s.z0)/xo,0),this.nz-1.001),a=Math.floor(r),l=Math.floor(o),c=r-a,h=o-l,d=this.nx,u=t[l*d+a],m=t[l*d+a+1],p=t[(l+1)*d+a],x=t[(l+1)*d+a+1];return(u*(1-c)+m*c)*(1-h)+(p*(1-c)+x*c)*h}setHouses(t){this.houses=t}height(t,e){if(this.houses){let n=this.houses.floorAt(t,e);if(n===n)return n}return this._lerp(this.H,t,e)}terrain(t,e){return this._lerp(this.H,t,e)}depth(t,e){return this.houses&&this.houses.floorAt(t,e)===this.houses.floorAt(t,e)?0:this._lerp(this.D,t,e)}wading(t,e){return this.depth(t,e)>a1}inside(t,e,n=12){let s=this.B;return t>s.x0+n&&t<s.x1-n&&e>s.z0+n&&e<s.z1-n}walkable(t,e){return this.inside(t,e)&&this.depth(t,e)<l1}dry(t,e){if(!this.inside(t,e,20)||this.depth(t,e)>.01)return!1;let n=this.height(t,e);return Math.abs(this.height(t+2,e)-n)<1.6&&Math.abs(this.height(t,e+2)-n)<1.6}ray(t,e,n,s){let r=n;for(let o=n;o<=s;o+=1){let a=t.x+e.x*o,l=t.y+e.y*o,c=t.z+e.z*o;if(l<this.height(a,c)){let h=r,d=o;for(let u=0;u<8;u++){let m=(h+d)/2;t.y+e.y*m<this.height(t.x+e.x*m,t.z+e.z*m)?d=m:h=m}return d}r=o}return-1}};function B0(i,t,e){for(let n=0;n<4;n++){i.placeCamera(t);let s=e.x-t.position.x,r=e.y-t.position.y,o=e.z-t.position.z;t.updateMatrixWorld();let a=t.getWorldDirection(h1),l=Math.atan2(s,o),c=Math.atan2(a.x,a.z),h=Math.atan2(r,Math.hypot(s,o)),d=Math.asin(Math.max(-1,Math.min(1,a.y)));i.yaw+=Math.atan2(Math.sin(l-c),Math.cos(l-c)),i.pitch=Math.max(-1.1,Math.min(1.2,i.pitch+h-d))}}var h1=new P;function _o(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,l=new Oe;l.morphTargetsRelative=a;let c=0;for(let h=0;h<i.length;++h){let d=i[h],u=0,m=0;if(e!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in d.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(d.attributes[p]),u++}if(u!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in d.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(d.morphAttributes[p].length!==i[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;o[p]===void 0&&(o[p]=[]),o[p].push(d.morphAttributes[p]),m++}if(m!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let p;if(e)p=d.index.count;else if(d.attributes.position!==void 0)p=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,h),c+=p}}if(e){let h=0,d=[];for(let u=0;u<i.length;++u){let m=i[u].index;for(let p=0;p<m.count;++p)d.push(m.getX(p)+h);h+=i[u].attributes.position.count}l.setIndex(d)}for(let h in r){let d=O0(r[h]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,d)}for(let h in o){let d=o[h][0].length;if(d!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let u=0;u<d;++u){let m=[];for(let x=0;x<o[h].length;++x)m.push(o[h][x][u]);let p=O0(m);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(p)}}}return l}function O0(i){let t,e,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let o=new t(r),a=new $e(o,e,n),l=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let d=l/e;for(let u=0,m=h.count;u<m;u++)for(let p=0;p<e;p++){let x=h.getComponent(u,p);a.setComponent(u+d,p,x)}}else o.set(h.array,l);l+=h.count*e}return s!==void 0&&(a.gpuType=s),a}var qi={build:{label:"Body",options:[{id:"broad",name:"Broad"},{id:"slim",name:"Slim"}]},skin:{label:"Skin",colors:[15979187,15251855,13209442,11038794,8212274,5912098]},hair:{label:"Hair",options:[{id:"short",name:"Short"},{id:"buzz",name:"Buzz"},{id:"long",name:"Long"},{id:"ponytail",name:"Ponytail"},{id:"curly",name:"Curly"},{id:"bald",name:"Bald"}]},hairColor:{label:"Hair colour",colors:[1972759,4074012,6964264,13214298,10107934,10132122]},face:{label:"Face",options:[{id:"none",name:"Clean"},{id:"stubble",name:"Stubble"},{id:"beard",name:"Beard"},{id:"moustache",name:"Moustache"}]},top:{label:"Top",options:[{id:"tshirt",name:"T-shirt"},{id:"jacket",name:"Jacket"},{id:"hoodie",name:"Hoodie"},{id:"vest",name:"Tactical vest"}]},topColor:{label:"Top colour",colors:[15234094,3108784,4160058,12070954,3816e3,15262416,8015776,14200880]},pants:{label:"Trousers",options:[{id:"jeans",name:"Jeans"},{id:"cargo",name:"Cargo"},{id:"shorts",name:"Shorts"}]},pantsColor:{label:"Trouser colour",colors:[3100544,3816e3,6969918,5135930,9075296,8006186]},shoes:{label:"Shoes",colors:[2761762,6965806,15263976,12070954]},hat:{label:"Hat",options:[{id:"none",name:"None"},{id:"cap",name:"Cap"},{id:"beanie",name:"Beanie"},{id:"bandana",name:"Bandana"},{id:"helmet",name:"Army helmet"}]},extra:{label:"Extra",options:[{id:"none",name:"None"},{id:"backpack",name:"Backpack"},{id:"glasses",name:"Glasses"},{id:"scarf",name:"Scarf"}]}},z0={build:"broad",skin:1,hair:"short",hairColor:1,face:"stubble",top:"jacket",topColor:0,pants:"jeans",pantsColor:0,shoes:0,hat:"cap",extra:"backpack"};function yr(i){let t={...z0};for(let e of Object.keys(z0)){let n=qi[e],s=i&&i[e];n.options&&n.options.some(r=>r.id===s)&&(t[e]=s),n.colors&&Number.isInteger(s)&&s>=0&&s<n.colors.length&&(t[e]=s)}return t}function H0(i=Math.random){let t={};for(let[e,n]of Object.entries(qi))t[e]=n.options?n.options[Math.floor(i()*n.options.length)].id:Math.floor(i()*n.colors.length);return t}var u1=new nn({vertexColors:!0,flatShading:!0}),th=new mt;function Xt(i,t,e=.06){let n=i.index?i.toNonIndexed():i,s=n.attributes.position,r=new Float32Array(s.count*3);for(let o=0;o<s.count;o+=3){th.setHex(t).multiplyScalar(1-e+Math.random()*e*2);for(let a=0;a<3;a++)r[(o+a)*3]=th.r,r[(o+a)*3+1]=th.g,r[(o+a)*3+2]=th.b}return n.setAttribute("color",new $e(r,3)),n.deleteAttribute("uv"),n.computeVertexNormals(),n}var Zt=(i,t,e,n,s=0,r=0,o=0)=>(i.rotateX(s),i.rotateY(r),i.rotateZ(o),i.translate(t,e,n),i),Ve=(i,t,e)=>new ot(i,t,e),pi=(i,t,e,n=7)=>{let s=new se(i,t,e,n,1);return s.translate(0,-e/2,0),s},eh=i=>new Gt(_o(i,!1),u1);function k0(i,t={}){let e=yr(i),n=qi.skin.colors[e.skin],s=qi.hairColor.colors[e.hairColor],r=qi.topColor.colors[e.topColor],o=qi.pantsColor.colors[e.pantsColor],a=qi.shoes.colors[e.shoes],l=e.build==="slim",c=l?.2:.235,h=e.top!=="tshirt"&&e.top!=="vest",d=new mt(r).multiplyScalar(.7).getHex(),u=new fe,m=new fe;u.add(m);let p=[Xt(Zt(new se(.15,.155,.2,8).scale(1,1,.75),0,1,0),o),Xt(Zt(new se(l?.19:.215,l?.15:.165,.42,8).scale(1,1,.66),0,1.22,0),r),Xt(Zt(Ve(c*2,.1,.2),0,1.42,0),r),Xt(Zt(new se(.05,.058,.12,7),0,1.5,.01),n),Xt(Zt(Ve(.31,.05,.22),0,.92,0),3811866)];if(e.top==="jacket"&&(p.push(Xt(Zt(Ve(.02,.4,.02),0,1.22,.142),10132122)),p.push(Xt(Zt(Ve(.16,.06,.18),0,1.47,.02),d))),e.top==="hoodie"&&(p.push(Xt(Zt(new Is(.09,.04,5,8,Math.PI),0,1.47,-.07,0,0,Math.PI),r)),p.push(Xt(Zt(Ve(.18,.1,.03),0,1.12,.14),d))),e.top==="vest"){p.push(Xt(Zt(Ve(.36,.34,.25),0,1.22,0),5134906));for(let R of[-.09,.09])p.push(Xt(Zt(Ve(.1,.09,.04),R,1.18,.135),4082222))}e.extra==="backpack"&&(p.push(Xt(Zt(Ve(.3,.38,.16),0,1.2,-.2),5917234)),p.push(Xt(Zt(Ve(.26,.12,.05),0,1.1,-.3),4865064))),e.extra==="scarf"&&p.push(Xt(Zt(new Is(.075,.035,5,10),0,1.47,.01,Math.PI/2),12070954)),m.add(eh(p));let x=new fe;x.position.set(0,1.55,.02),m.add(x);let f=[Xt(Zt(new Ue(.135,1).scale(1,1.1,1.05),0,.14,0),n,.03)];f.push(Xt(Zt(Ve(.045,.05,.04),0,.12,.14),n,.03));for(let R of[-.05,.05])f.push(Xt(Zt(Ve(.04,.025,.01),R,.16,.135),16053488,0)),f.push(Xt(Zt(Ve(.018,.022,.01),R,.16,.141),2760214,0)),f.push(Xt(Zt(Ve(.05,.014,.012),R,.19,.137,0,0,R>0?-.08:.08),s,0));f.push(Xt(Zt(Ve(.06,.012,.01),0,.07,.138),9062970,0));for(let R of[-.14,.14])f.push(Xt(Zt(Ve(.025,.05,.035),R,.13,0),n,.03));e.face==="stubble"&&f.push(Xt(Zt(Ve(.2,.08,.06).translate(0,0,0),0,.05,.1),new mt(s).lerp(new mt(n),.55).getHex(),.05)),e.face==="beard"&&(f.push(Xt(Zt(Ve(.22,.12,.08),0,.04,.095),s)),f.push(Xt(Zt(Ve(.09,.05,.05),0,-.03,.12),s))),(e.face==="moustache"||e.face==="beard")&&f.push(Xt(Zt(Ve(.08,.02,.02),0,.09,.142),s));let g=e.hat!=="none"&&e.hat!=="bandana";if((e.hair==="short"||e.hair==="curly"||e.hair==="long"||e.hair==="ponytail")&&f.push(Xt(Zt(new Ue(.146,1).scale(1.02,1.04,1),0,.165,-.026),s,.02)),e.hair==="buzz"&&!g&&f.push(Xt(Zt(new $n(.143,8,5,0,Math.PI*2,0,Math.PI*.42),0,.165,0),new mt(s).lerp(new mt(n),.3).getHex())),e.hair==="curly")for(let R=0;R<7;R++){let I=R/7*Math.PI*2;f.push(Xt(Zt(new Ue(.045,0),Math.sin(I)*.12,.26,Math.cos(I)*.11-.02),s))}if(e.hair==="long"&&f.push(Xt(Zt(Ve(.27,.26,.08),0,.03,-.11),s)),e.hair==="ponytail"&&f.push(Xt(Zt(pi(.04,.025,.22),0,.2,-.15,-.5),s)),e.hat==="cap"&&(f.push(Xt(Zt(new $n(.152,8,5,0,Math.PI*2,0,Math.PI*.48),0,.18,0),r)),f.push(Xt(Zt(Ve(.2,.02,.13),0,.2,.17),d))),e.hat==="beanie"&&(f.push(Xt(Zt(new $n(.155,8,5,0,Math.PI*2,0,Math.PI*.55),0,.17,0),3820122)),f.push(Xt(Zt(new se(.157,.157,.05,8),0,.2,0),3030090))),e.hat==="bandana"&&f.push(Xt(Zt(new se(.146,.146,.05,8),0,.22,0),12070954)),e.hat==="helmet"&&(f.push(Xt(Zt(new $n(.17,8,5,0,Math.PI*2,0,Math.PI*.5),0,.17,0),5134906)),f.push(Xt(Zt(new se(.18,.18,.03,8),0,.17,0),4082222))),e.extra==="glasses"){for(let R of[-.05,.05])f.push(Xt(Zt(Ve(.055,.04,.012),R,.16,.146),1710618,0));f.push(Xt(Zt(Ve(.04,.01,.01),0,.17,.146),1710618,0))}x.add(eh(f));let y=()=>{let R=[Xt(h?pi(.058,.05,.3):pi(.062,.058,.13),r)];return h||R.push(Xt(Zt(pi(.048,.044,.18),0,-.12,0),n,.03)),R.push(h?Xt(Zt(pi(.048,.04,.27),0,-.3,0),r):Xt(Zt(pi(.044,.036,.27),0,-.3,0),n,.03)),h&&R.push(Xt(Zt(pi(.042,.042,.04),0,-.55,0),d)),R.push(Xt(Zt(Ve(.07,.085,.04),0,-.62,.005),n,.03)),eh(R)},v=new fe,M=new fe;v.position.set(c+.02,1.41,0),M.position.set(-c-.02,1.41,0),v.add(y()),M.add(y()),m.add(v,M);let S=new fe;S.position.set(0,-.6,.02),M.add(S);let T=()=>{let R=[];return e.pants==="shorts"?(R.push(Xt(pi(.1,.085,.3),o)),R.push(Xt(Zt(pi(.065,.055,.18),0,-.28,0),n,.03))):R.push(Xt(pi(.095,.075,.46),o)),R.push(e.pants==="shorts"?Xt(Zt(pi(.06,.05,.42),0,-.44,0),n,.03):Xt(Zt(pi(.074,.062,.42),0,-.44,0),o)),e.pants==="cargo"&&R.push(Xt(Zt(Ve(.05,.13,.12),.09,-.3,0),new mt(o).multiplyScalar(.8).getHex())),R.push(Xt(Zt(Ve(.11,.08,.26),0,-.885,.05),a)),R.push(Xt(Zt(Ve(.115,.025,.27),0,-.915,.05),1710618,0)),eh(R)},_=new fe,b=new fe;return _.position.set(.1,.93,0),b.position.set(-.1,.93,0),_.add(T()),b.add(T()),m.add(_,b),u.traverse(R=>{R.isMesh&&(R.castShadow=!!t.shadow)}),{root:u,body:m,head:x,armL:v,armR:M,legL:_,legR:b,hand:S,avatar:e}}function G0(i){i.root.traverse(t=>{t.isMesh&&t.geometry.dispose()})}var bd={},Ed=(i,t,e,n=!1)=>{let s=`${i},${t},${e},${n}`;if(!bd[s]){let r=new ot(i,t,e);n&&r.translate(0,-t/2,0),bd[s]=r}return bd[s]},Sd=new Map,wd=(i,t=0)=>{let e=`${i}|${t}`;return Sd.has(e)||Sd.set(e,new nn({color:i,emissive:t,flatShading:!0})),Sd.get(e)};function d1(){let i=new fe,t=new Gt(Ed(.08,.32,.1),wd(2830134));t.position.set(0,-.12,.05),i.add(t);let e=new Gt(Ed(.07,.1,.16),wd(5913378));e.position.set(0,.02,-.04),i.add(e);let n=new en;return n.position.set(0,-.3,.05),i.add(n),i.userData.muzzle=n,i}var Wn=(i,t,e,n,s,r,o,a)=>{let l=new Gt(Ed(t,e,n),wd(a));return l.position.set(s,r,o),l.castShadow=!0,i.add(l),l};function Td(i){if(i==="pistol"||!i)return d1();let t=new fe,e=2830134,n=1842980,s=6964264,r=-.4;i==="shotgun"?(Wn(t,.07,.62,.07,0,-.3,.07,e),Wn(t,.08,.32,.06,0,-.28,0,n),Wn(t,.09,.16,.1,0,-.2,.01,s),Wn(t,.1,.2,.12,0,.04,.04,e),Wn(t,.08,.32,.12,0,.26,-.02,s),r=-.62):i==="smg"?(Wn(t,.1,.34,.12,0,-.08,.05,n),Wn(t,.05,.18,.05,0,-.32,.07,e),Wn(t,.06,.06,.24,0,-.06,-.12,e),Wn(t,.06,.08,.14,0,.06,-.05,n),Wn(t,.04,.2,.04,0,.2,.06,e),r=-.42):i==="rifle"&&(Wn(t,.06,.82,.06,0,-.4,.07,e),Wn(t,.1,.5,.12,0,-.12,.03,s),Wn(t,.07,.24,.08,0,-.08,.16,n),Wn(t,.08,.04,.09,0,-.22,.16,n),Wn(t,.09,.3,.13,0,.28,-.01,s),r=-.82);let o=new en;return o.position.set(0,r,.07),t.add(o),t.userData.muzzle=o,t}var f1=5.2,p1=8.2,m1=22,g1=7.5,x1=.35,V0=4,_1=1.75,Ad=.85,nh=new P,ih=class{constructor(t,e,n=null,s=null){this.scene=t,this.ground=e,this.houses=n,this.gun=Td("pistol"),this.gunId="pistol",this.setAvatar(s),this.pos=new P,this.vel=new P,this.yaw=0,this.pitch=0,this.maxHp=100,this.hp=100,this.speedMul=1,this.onGround=!0,this.walkT=0,this.recoil=0,this.hurtT=0,this.idleT=0,this.dir=new P,this.camPos=new P,this.pivot=new P}setAvatar(t){let e=this.rig;this.rig=k0(t,{shadow:!0}),this.rig.hand.add(this.gun),e&&(this.rig.root.position.copy(e.root.position),this.rig.root.rotation.copy(e.root.rotation),this.rig.root.visible=e.root.visible,this.scene.remove(e.root),G0(e)),this.scene.add(this.rig.root)}setGun(t){t!==this.gunId&&(this.rig.hand.remove(this.gun),this.gun=Td(t),this.gunId=t,this.rig.hand.add(this.gun))}spawn(t,e,n){this.pos.set(t,this.ground.height(t,e),e),this.vel.set(0,0,0),this.yaw=n,this.pitch=-.08,this.hp=this.maxHp,this.onGround=!0,this.hurtT=0}forward(t){return t.set(Math.sin(this.yaw),0,Math.cos(this.yaw))}update(t,e){let n=this.ground,s=Math.sin(this.yaw),r=Math.cos(this.yaw),o=-r,a=s,l=e.mx,c=e.mz,h=Math.hypot(l,c);h>1&&(l/=h,c/=h);let d=n.wading(this.pos.x,this.pos.z),u=(e.sprint&&c>.2&&!d?p1:f1)*(d?.55:1)*this.speedMul,m=(s*c+o*l)*u,p=(r*c+a*l)*u,x=this.onGround?14:3;this.vel.x+=(m-this.vel.x)*Math.min(1,x*t),this.vel.z+=(p-this.vel.z)*Math.min(1,x*t);let f=this.pos.x+this.vel.x*t;n.walkable(f,this.pos.z)?this.pos.x=f:this.vel.x=0;let g=this.pos.z+this.vel.z*t;n.walkable(this.pos.x,g)?this.pos.z=g:this.vel.z=0,this.houses&&this.houses.collide(this.pos,x1,this.pos.y),e.jump&&this.onGround&&(this.vel.y=g1,this.onGround=!1),this.vel.y-=m1*t,this.pos.y+=this.vel.y*t;let y=n.height(this.pos.x,this.pos.z);this.pos.y<=y?(this.pos.y=y,this.vel.y=0,this.onGround=!0):this.onGround&&this.pos.y-y<.6&&this.vel.y<=0?this.pos.y=y:this.onGround=!1;let v=Math.hypot(this.vel.x,this.vel.z);this.walkT+=t*v*1.7;let M=Math.sin(this.walkT)*Math.min(1,v/4)*.8,S=this.rig;S.legL.rotation.x=this.onGround?M:-.6,S.legR.rotation.x=this.onGround?-M:.3,S.root.position.copy(this.pos),S.root.rotation.y=this.yaw,S.body.position.y=this.onGround?Math.abs(Math.cos(this.walkT))*Math.min(1,v/4)*.06:0,this.recoil=Math.max(0,this.recoil-t*8);let T=-Math.PI/2-this.pitch*.9;S.armR.rotation.set(T-this.recoil*.22,0,0),S.armL.rotation.set(T+.1,0,-.5),S.head.rotation.set(-this.pitch*.5,0,0),this.hurtT=Math.max(0,this.hurtT-t)}idle(t){this.idleT+=t;let e=this.rig,n=this.idleT;e.root.position.copy(this.pos),e.root.rotation.y=this.yaw,e.legL.rotation.x=0,e.legR.rotation.x=0,e.body.position.y=Math.sin(n*1.6)*.008,e.armR.rotation.set(-.25+Math.sin(n*1.6)*.03,0,.12),e.armL.rotation.set(Math.sin(n*1.6+1)*.03,0,-.1),e.head.rotation.set(Math.sin(n*.5)*.06,Math.sin(n*.37)*.35,0)}placeCamera(t){let e=Math.cos(this.pitch);this.dir.set(Math.sin(this.yaw)*e,Math.sin(this.pitch),Math.cos(this.yaw)*e);let n=-Math.cos(this.yaw),s=Math.sin(this.yaw);if(this.pivot.set(this.pos.x+n*Ad,this.pos.y+_1,this.pos.z+s*Ad),this.houses){nh.set(n,0,s);let a=this.houses.rayHit({x:this.pos.x,y:this.pivot.y,z:this.pos.z},nh,0,Ad+.25);a>=0&&this.pivot.set(this.pos.x+n*Math.max(0,a-.25),this.pivot.y,this.pos.z+s*Math.max(0,a-.25))}let r=V0;if(this.houses){nh.copy(this.dir).negate();let a=this.houses.rayHit(this.pivot,nh,0,V0+.3);a>=0&&(r=Math.max(.6,a-.3))}this.camPos.copy(this.pivot).addScaledVector(this.dir,-r);let o=this.ground.height(this.camPos.x,this.camPos.z)+.4;this.camPos.y<o&&(this.camPos.y=o),t.position.copy(this.camPos),t.lookAt(this.pivot.x+this.dir.x*20,this.pivot.y+this.dir.y*20,this.pivot.z+this.dir.z*20),this.camBack=r}muzzleWorld(t){return this.gun.userData.muzzle.getWorldPosition(t)}damage(t){this.hp<=0||(this.hp=Math.max(0,this.hp-t),this.hurtT=.35)}};var W0=[9214588,10263176,8161900,10722186,9080710],X0=[9074272,7240842,9325632,11051144,6188626,6971512],q0=[5660782,6969926,7368806,5003882],y1=new mt(6183016),M1=new mt(5134906),v1=new mt(4596255),yo=12365452,sh=2758421,b1=3814440,Y0=[2761760,4077100,5919816],Ca=8,Yi=.95,S1=new nn({vertexColors:!0,flatShading:!0}),E1=[new le({color:15134346}),new le({color:15922404}),new le({color:16742986})],$0={runner:new le({color:16726570}),spitter:new le({color:10288954}),bloater:new le({color:16769098}),brute:new le({color:16747050}),boss:new le({color:14174975})},oh=["walker","runner","brute","spitter","bloater","boss"];function w1(i){let t=i>>>0;return()=>{t=t+1831565813>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}var rh=(i,t,e,n)=>Math.sin(i*9.1+n)*Math.sin(t*7.3+n*1.7)*Math.sin(e*8.3+n*.6)+.5*Math.sin(i*23+t*19+e*17+n);function Mr(i,{jitter:t=0,rand:e,color:n}){let s=i.attributes.position;if(t){let c=new Map;for(let h=0;h<s.count;h++){let d=`${s.getX(h).toFixed(3)},${s.getY(h).toFixed(3)},${s.getZ(h).toFixed(3)}`,u=c.get(d);u||(u=[(e()-.5)*t,(e()-.5)*t,(e()-.5)*t],c.set(d,u)),s.setXYZ(h,s.getX(h)+u[0],s.getY(h)+u[1],s.getZ(h)+u[2])}}let r=i.index?i.toNonIndexed():i,o=r.attributes.position,a=new Float32Array(o.count*3),l=new mt;for(let c=0;c<o.count;c+=3){let h=(o.getX(c)+o.getX(c+1)+o.getX(c+2))/3,d=(o.getY(c)+o.getY(c+1)+o.getY(c+2))/3,u=(o.getZ(c)+o.getZ(c+1)+o.getZ(c+2))/3;n(l,h,d,u);for(let m=0;m<3;m++)a[(c+m)*3]=l.r,a[(c+m)*3+1]=l.g,a[(c+m)*3+2]=l.b}return r.setAttribute("color",new $e(a,3)),r.deleteAttribute("uv"),r.computeVertexNormals(),r}var te=(i,t,e,n,s=0,r=0,o=0)=>(i.rotateX(s),i.rotateY(r),i.rotateZ(o),i.translate(t,e,n),i),vr=(i,t,e,n=6)=>{let s=new se(i,t,e,n,2);return s.translate(0,-e/2,0),s};function T1(i,t){let e=new mt(W0[t%W0.length]).offsetHSL(0,0,(i()-.5)*.06),n=i()*100;return{skinFn:a=>(l,c,h,d)=>{let u=rh(c,h,d,n);l.copy(e),u>.45?l.lerp(y1,.55):u<-.55&&l.lerp(M1,.5),a&&rh(c*2,h*2,d*2,n+9)>.95&&l.lerp(v1,.8),l.multiplyScalar(.88+i()*.16)},clothFn:a=>{let l=new mt(a);return(c,h,d,u)=>{c.copy(l).multiplyScalar(.78+.25*(.5+.5*rh(h*1.5,d*1.5,u*1.5,n+3))),rh(h*3,d*3,u*3,n+5)>.95&&c.multiplyScalar(.6),c.multiplyScalar(.85+.2*Math.min(1,Math.max(0,d))+i()*.08)}},flat:a=>{let l=new mt(a);return c=>{c.copy(l).multiplyScalar(.9+i()*.2)}}}}function A1(i,t="walker"){let e=w1(1e3+i*7919+oh.indexOf(t)*104729),n=T1(e,i),s=X0[Math.floor(e()*X0.length)],r=q0[Math.floor(e()*q0.length)],o=t==="boss",a=t==="brute"||o,l=t==="bloater",c=t==="spitter",h=t==="runner",d=i%2===0&&!a&&!l,u=i%3===0?"L":i%3===1?"R":"",m=e()<.6?e()<.5?"L":"R":"",p=e()<.5?"L":"R",x={jitter:.012,rand:e},f=(L,k=!0)=>Mr(L,{...x,color:n.skinFn(k)}),g=(L,k)=>Mr(L,{...x,color:n.clothFn(k)}),y=(L,k)=>Mr(L,{rand:e,color:n.flat(k)}),v=a?null:s,M=L=>v?g(L,v):f(L),S=[g(te(new se(.15,.16,.2,7,1),0,1,0),r),M(te(new se(a?.27:h?.17:.2,.15,.44,7,2).scale(1,1,a?.8:.66),0,1.22,0)),M(te(new ot(a?.62:h?.42:.46,a?.16:.1,a?.26:.19),0,a?1.4:1.42,-.01)),f(te(new se(a?.09:.045,a?.11:.055,.14,6),0,1.5,.01))],T=[];if(a){S.push(f(te(new Ue(.2,1).scale(1.4,.8,.9),0,1.42,-.1))),S.push(y(te(new Is(.16,.025,4,10).rotateX(Math.PI/2),0,1.08,0),5917232));for(let L=0;L<3;L++)S.push(y(te(new ot(.16,.018,.02),(e()-.5)*.2,1.15+L*.08,.2,0,0,(e()-.5)*.8),sh))}if(o){for(let L=0;L<7;L++)S.push(Mr(te(new Sn(.035+e()*.02,.16+e()*.12,4),(e()-.5)*.36,1.2+L*.045,-.2-e()*.05,-.9-e()*.4,0,(e()-.5)*.5),{jitter:.005,rand:e,color:n.flat(yo)}));for(let L of[-.3,.3])for(let k=0;k<3;k++)S.push(Mr(te(new Sn(.03,.14,4),L+(e()-.5)*.08,1.5,(e()-.5)*.1,(e()-.5)*.6,0,-Math.sign(L)*(.4+e()*.5)),{rand:e,color:n.flat(yo)}));T.push(te(new Ue(.075,0),.04,1.28,.22));for(let L=0;L<6;L++)T.push(te(new Ue(.02+e()*.02,0),(e()-.5)*.4,1.05+e()*.35,.2));for(let L=0;L<5;L++)S.push(f(te(new Ue(.06+e()*.05,0),(e()-.5)*.45,1.1+e()*.35,-.1+(e()-.5)*.3)))}if(l){S.push(f(te(new Ue(.3,1).scale(1.05,1,1),0,1.12,.08)));for(let L=0;L<9;L++){let k=(e()-.5)*2.6,U=.95+e()*.35;T.push(te(new Ue(.028+e()*.025,0),Math.sin(k)*.31,U,.08+Math.cos(k)*.3))}}if(c){for(let L=0;L<5;L++)T.push(te(new Ue(.045+e()*.025,0),(L%2?1:-1)*(.035+e()*.03),1.46+(L>>1)*.035,.06));for(let L=0;L<6;L++){let k=e()*Math.PI*2;T.push(te(new Ue(.04+e()*.04,0),Math.cos(k)*.2,1.3+e()*.14,-.1+Math.sin(k)*.06))}S.push(f(te(new Ue(.09,1).scale(1.3,1,1),0,1.48,.03)))}if(v)for(let L=0;L<6;L++){let k=L/6*Math.PI*2+e();S.push(g(te(new Sn(.035,.08+e()*.07,3),Math.sin(k)*.15,.98,Math.cos(k)*.1,Math.PI),v))}if(d){let L=e()<.5?-1:1;S.push(y(te(new ot(.17,.23,.03),.065*L,1.25,.122),sh));for(let k=0;k<4;k++){let U=k===1?.07:.11+e()*.05;S.push(Mr(te(new ot(U,.016,.022),.065*L+(.14-U)*.3*L,1.16+k*.052+(e()-.5)*.01,.138,0,0,L*(.2+e()*.15)),{jitter:.006,rand:e,color:n.flat(yo)}))}}else l||S.push(y(te(new ot(.1,.07,.02),(e()-.5)*.2,1.12+e()*.2,a?.21:.135),3810336));let _=[f(te(new Ue(.145,1).scale(1,1.12,1.05),0,.14,0))];_.push(f(te(new ot(.17,.05,.08),0,.17,.09),!1));for(let L of[-.05,.05])_.push(y(te(new ot(.055,.04,.03),L,.135,.125),sh));_.push(y(te(new ot(.03,.035,.03),0,.09,.14),sh));for(let L=0;L<6;L++)e()>.3&&_.push(y(te(new ot(.018,.03,.015),-.045+L*.018,.045,.128),yo));let b=Y0[Math.floor(e()*Y0.length)];for(let L=0;L<3+Math.floor(e()*5);L++)_.push(y(te(new ot(.06+e()*.05,.025,.06+e()*.05),(e()-.5)*.18,.25+e()*.03,(e()-.6)*.18,0,e()*3,0),b));_.push(f(te(new ot(.025,.06,.04),e()<.5?-.135:.135,.12,0)));let R=[f(te(new ot(c?.15:.13,.045,c?.13:.11),0,-.03,.05))];c&&R.push(y(te(new ot(.1,.012,.08),0,-.005,.06),6989866));for(let L=0;L<5;L++)e()>.35&&R.push(y(te(new ot(.017,.025,.014),-.036+L*.018,-.002,.1),yo));let I=[],A=.016+e()*.006;for(let L of[-.05,.05])I.push(te(new ot(A,A,.01),L+(e()-.5)*.01,.135,.142));let N=(L,k=!1)=>{L=L||!v;let U=(a?1.7:h?.9:1)*(k?1.45:1),W=[L?f(vr(.05*U,.042*U,.3)):g(vr(.062*U,.052*U,.3),s)];if(a){if(W.push(f(te(vr(.042*U,.032*U*1.2,.28),0,-.3,0))),W.push(f(te(new ot(.13*U/1.7,.12*U/1.7,.06*U/1.7),0,-.63,0))),k)for(let F=0;F<3;F++)W.push(Mr(te(new Sn(.025,.12,4),-.04+F*.04,-.72,.03,Math.PI),{rand:e,color:n.flat(yo)}));return W}if(!L)for(let F=0;F<3;F++)W.push(g(te(new Sn(.025,.06,3),(e()-.5)*.08,-.31,(e()-.5)*.08,Math.PI),s));W.push(f(te(vr(.042,.032,.28),0,-.3,0))),W.push(f(te(new ot(.07,.08,.03),0,-.62,0)));for(let F=0;F<3;F++)W.push(f(te(new ot(.014,.07,.014),-.022+F*.022,-.69,.012,.35,0,0),!1)),W.push(y(te(new ot(.014,.018,.014),-.022+F*.022,-.728,.03,.6,0,0),b1));return W},G=(L,k)=>{let U=a?1.45:1,W=[g(vr(.092*U,.072*U,.44),r)];if(L){W.push(f(te(vr(.055,.04,.42),0,-.44,0)));for(let F=0;F<4;F++)W.push(g(te(new Sn(.03,.08,3),(e()-.5)*.1,-.47,(e()-.5)*.1,Math.PI),r))}else W.push(g(te(vr(.07,.058,.42),0,-.44,0),r));return W.push(k?f(te(new ot(.085,.06,.22),0,-.89,.05)):y(te(new ot(.1,.075,.25),0,-.885,.05),2761760)),W},D=L=>_o(L,!1);return{glow:T.length?_o(T,!1):null,glowMat:$0[t]||null,body:D(S),head:D(_),jaw:D(R),eyes:_o(I,!1),armL:D(N(u==="L")),armR:D(N(u==="R",o)),legL:D(G(m==="L",p==="L")),legR:D(G(m==="R",p==="R")),eye:$0[t]||E1[i%5===4?2:i%2],tilt:(e()-.5)*.7,limp:e()<.5?"L":"R",reach:e()<.5?"L":"R"}}var Z0={};function ah(i,t=1,e="walker"){let n=(i%Ca+Ca)%Ca,s=`${e}${n}`,r=Z0[s]||(Z0[s]=A1(n,e)),o=(g,y=S1)=>new Gt(g,y),a=new fe,l=new fe;a.add(l);let c=new fe;c.position.y=Yi,l.add(c);let h=o(r.body);h.position.y=-Yi,c.add(h),r.glow&&h.add(o(r.glow,r.glowMat));let d=new fe;d.position.set(0,1.56-Yi,.02),c.add(d),d.add(o(r.head)),d.add(o(r.eyes,r.eye));let u=new fe;u.position.set(0,.06,.01),d.add(u),u.add(o(r.jaw));let m=new fe,p=new fe;m.position.set(.25,1.41-Yi,0),p.position.set(-.25,1.41-Yi,0),m.add(o(r.armL)),p.add(o(r.armR)),c.add(m,p);let x=new fe,f=new fe;return x.position.set(.1,.93,0),f.position.set(-.1,.93,0),x.add(o(r.legL)),f.add(o(r.legR)),l.add(x,f),a.scale.setScalar(t),{root:a,body:l,spine:c,head:d,jaw:u,armL:m,armR:p,legL:x,legR:f,tilt:r.tilt,limp:r.limp,reach:r.reach}}var Rd=[[1.69,.24,!0],[1.2,.3,!1],[.55,.28,!1]],Er={walker:{name:"Walker",hp:100,speed:1.7,dmg:10,reach:1.35,rate:1.1,scale:1,radius:.45,coins:5,knock:1,color:"#ff2a2a",hits:Rd,tip:"Slow, but they come in crowds."},runner:{name:"Runner",hp:55,speed:4.4,dmg:7,reach:1.3,rate:.75,scale:.95,radius:.4,coins:6,knock:1.4,color:"#ff9a2a",hits:Rd,gait:"run",tip:"Fast and weak. Shoot them before they reach you."},brute:{name:"Brute",hp:450,speed:1.3,dmg:26,reach:1.75,rate:1.7,scale:1.32,radius:.75,coins:20,knock:.15,color:"#c01830",doorDmg:70,charge:{speed:3.2,time:1.5,cool:6,min:5,max:18},hits:[[1.69,.24,!0],[1.25,.4,!1],[.55,.34,!1]],tip:"Huge and tough. It charges, and it smashes doors."},spitter:{name:"Spitter",hp:85,speed:1.5,dmg:6,reach:1.3,rate:1.2,scale:1,radius:.45,coins:9,knock:1,color:"#8cff3a",hits:Rd,ranged:{min:7,max:17,rate:3.2,dmg:12},tip:"Keeps its distance and spits acid. Do not stand in the puddles."},bloater:{name:"Bloater",hp:140,speed:1.15,dmg:0,reach:0,rate:1,scale:1.06,radius:.55,coins:10,knock:.6,color:"#ffd84a",explode:{radius:4.5,dmg:38,zdmg:160,door:160,fuse:.9,trigger:2.4},hits:[[1.69,.24,!0],[1.15,.42,!1],[.55,.28,!1]],tip:"Explodes when it gets close. Shoot it near other zombies."},boss:{name:"The Abomination",hp:4e3,speed:1.45,dmg:35,reach:2.6,rate:1.8,scale:2.1,radius:1.3,coins:250,knock:0,color:"#d84aff",doorDmg:400,boss:!0,hits:[[1.69,.26,!0],[1.25,.42,!1],[.55,.36,!1]],charge:{speed:2.4,time:1.6,cool:7,min:6,max:22},slam:{radius:6.5,dmg:30,windup:.9,cool:4.5,range:5.5},rock:{rate:3.4,dmg:22,min:9,max:45},summon:{n:4,cool:15},tip:"Aim for the head. Keep moving when it raises its arms."}},Ia={speed:1},Cd=new P,Mo=new P,br=new P,J0=0,R1=0,Sr=class{constructor(t,e,n={}){this.id=++R1,this.type=t,this.T=Er[t],this.rig=ah(Math.floor(Math.random()*Ca),this.T.scale*(.95+Math.random()*.1),t),this.size=this.rig.root.scale.x,this.baseSize=this.size,e.add(this.rig.root),this.scene=e,this.pos=new P,this.vel=new P,this.knock=new P,this.maxHp=this.hp=this.T.hp*(n.hpMul||1),this.alive=!0,this.dead=!1,this.face=0,this.walkT=Math.random()*6,this.atkT=0,this.swing=0,this.rise=1,this.deathT=0,this.hitT=0,this.groanT=2+Math.random()*6,this.speedMul=.85+Math.random()*.3,this.twitchT=1+Math.random()*3,this.twitch=0,this.chargeT=0,this.chargeCool=2+Math.random()*3,this.spitT=1.5+Math.random()*2,this.spitAnim=0,this.fuse=-1,this.boomT=-1,this.exploded=!1,this.phase=1,this.slamT=0,this.slamCool=3,this.slamAnim=0,this.rockT=2,this.throwAnim=0,this.summonT=6}place(t,e,n){this.pos.set(t,n.height(t,e),e),this.rise=1,this.rig.root.position.copy(this.pos)}hitTest(t,e,n){if(!this.alive||this.rise>.5)return null;let s=null,r=this.size;for(let[o,a,l]of this.T.hits){this.part(o,br),Cd.set(br.x-t.x,br.y-t.y,br.z-t.z);let c=Cd.dot(e),h=Cd.lengthSq()-(a*r)**2;if(c<0&&h>0)continue;let d=c*c-h;if(d<0)continue;let u=c-Math.sqrt(d);u>0&&u<n&&(!s||u<s.t)&&(s={t:u,head:l,z:this})}return s}damage(t,e){return this.alive?(this.hp-=t,this.hitT=.12,e&&this.knock.addScaledVector(e,2.2*this.T.knock).setY(0),this.hp<=0?(this.alive=!1,this.deathT=0,e&&(this.face=Math.atan2(-e.x,-e.z)),this.T.explode&&!this.exploded&&(this.boomT=.12),!0):!1):!1}update(t,e,n,s,r,o=null,a=null,l=null){let c=this.rig,h=this.T;if(J0+=t/Math.max(1,n.length),!this.alive){if(this.deathT+=t,this.boomT>=0&&(this.boomT-=t,this.boomT<0)){this.exploded=!0,l&&l.explode&&l.explode(this),this.dead=!0;return}c.body.rotation.x=-Math.min(1,this.deathT/.45)*1.45,c.spine.rotation.x*=Math.max(0,1-6*t),c.jaw.rotation.x=.6,c.root.position.copy(this.pos),this.deathT>.55&&this.boomT<0&&(this.dead=!0);return}if(this.rise>0){this.rise=Math.max(0,this.rise-t*(h.gait==="run"?1.8:1.2)),c.root.position.set(this.pos.x,this.pos.y-this.rise*1.9*this.size,this.pos.z),c.armL.rotation.x=c.armR.rotation.x=-Math.PI*(.5+this.rise*.45),c.jaw.rotation.x=.5,c.root.rotation.y=this.face=Math.atan2(e.pos.x-this.pos.x,e.pos.z-this.pos.z);return}let d=e.pos.x-this.pos.x,u=e.pos.z-this.pos.z,m=Math.hypot(d,u),p=e.hp>0,x=o&&p?o.nav(this.pos,e.pos):null,f=x&&x.door,g=!x||x.x===e.pos.x&&x.z===e.pos.z,y=g&&!(o&&o.segBlocked(this.pos,e.pos)),v=x?x.x-this.pos.x:d,M=x?x.z-this.pos.z:u,S=!1;if(h.boss&&o&&p){let Y=o.houseOf(e.pos.x,e.pos.z);if(Y&&Y.passable()){let z=Y.doorPoint("out",1.6);v=z.x-this.pos.x,M=z.z-this.pos.z,S=Math.hypot(v,M)<.8}}let T=Math.hypot(v,M),_=0,b=0,R=0;if(p&&!f&&!S&&(g?m>h.reach*.8:T>.05)&&(_=h.speed*this.speedMul*Ia.speed,b=v/T,R=M/T,this.detourT>0)){let Y=Math.cos(1.3*this.detour),z=Math.sin(1.3*this.detour),it=b*Y-R*z;R=b*z+R*Y,b=it}if(h.boss&&this.bossAI(t,m,y,p,l,()=>{_=0},Y=>{_*=Y}),h.charge&&(!h.boss||this.phase===3)&&(this.chargeCool-=t,this.chargeT<=0&&this.chargeCool<=0&&y&&m>h.charge.min&&m<h.charge.max&&(this.chargeT=h.charge.time,this.chargeCool=h.charge.cool,l&&l.roar&&l.roar(this)),this.chargeT>0&&(this.chargeT-=t,_>0&&(_*=h.charge.speed))),h.ranged){let Y=h.ranged;this.spitT-=t,y&&m<Y.max&&(m>Y.min?_=0:m>2.2&&(_=h.speed*.7,b=-d/m,R=-u/m),this.spitT<=0&&m>2.2&&(this.spitT=Y.rate*(.85+Math.random()*.3),this.spitAnim=1,this.spitDone=!1)),this.spitAnim>0&&(this.spitAnim=Math.max(0,this.spitAnim-t*1.8),_*=.2,!this.spitDone&&this.spitAnim<.45&&(this.spitDone=!0,l&&l.spit&&l.spit(this,this.part(1.62,new P),e)))}if(h.explode){let Y=h.explode;if(this.fuse<0&&(y&&m<Y.trigger||f)&&(this.fuse=0),this.fuse>=0){this.fuse+=t,_*=.3;let z=this.fuse/Y.fuse;if(c.root.scale.setScalar(this.baseSize*(1+.12*z+Math.sin(this.fuse*(10+30*z))*.04*z)),this.fuse>=Y.fuse){this.alive=!1,this.hp=0,this.exploded=!0,this.dead=!0,l&&l.explode&&l.explode(this);return}}}for(let Y of n){if(Y===this||!Y.alive)continue;let z=this.pos.x-Y.pos.x,it=this.pos.z-Y.pos.z,ht=z*z+it*it,It=h.radius+Y.T.radius;if(ht<It*It&&ht>1e-6){let ut=Math.sqrt(ht),Ut=(It-ut)/It;b+=z/ut*Ut*1.5,R+=it/ut*Ut*1.5}}let I=Math.hypot(b,R);I>1e-4&&(b/=I,R/=I);let A=b*_,N=R*_;if(_>0&&!s.walkable(this.pos.x+b*1.5,this.pos.z+R*1.5))for(let Y of[.7,-.7,1.4,-1.4,2.1,-2.1]){let z=Math.cos(Y),it=Math.sin(Y),ht=b*z-R*it,It=b*it+R*z;if(s.walkable(this.pos.x+ht*1.5,this.pos.z+It*1.5)){A=ht*_,N=It*_;break}}let G=s.wading(this.pos.x,this.pos.z)?.6:1,D=h.gait==="run"||this.chargeT>0?4:6;this.vel.x+=(A*G-this.vel.x)*Math.min(1,D*t),this.vel.z+=(N*G-this.vel.z)*Math.min(1,D*t);let L=this.pos.x+(this.vel.x+this.knock.x)*t,k=this.pos.z+(this.vel.z+this.knock.z)*t,U=this.pos.x,W=this.pos.z;if(s.walkable(L,k)&&(this.pos.x=L,this.pos.z=k),o&&o.collide(this.pos,Math.min(.5,.33*this.size),this.pos.y)&&_>0){let Y=Math.hypot(this.pos.x-U,this.pos.z-W);this.stuckT=Y<_*t*.35?(this.stuckT||0)+t:0,this.stuckT>.3&&!(this.detourT>0)&&(this.detour=d*R-u*b>0?1:-1,this.detourT=1.2,this.stuckT=0,this.chargeT=0)}this.detourT>0&&(this.detourT-=t),this.knock.multiplyScalar(Math.max(0,1-8*t)),this.pos.y=s.height(this.pos.x,this.pos.z);let F=h.ranged&&_>0&&b*d+R*u<0,X=(f?Math.atan2(x.door.doorCenter().x-this.pos.x,x.door.doorCenter().z-this.pos.z):_>0&&!g&&!F?Math.atan2(b,R):Math.atan2(d,u))-this.face;X=Math.atan2(Math.sin(X),Math.cos(X)),this.face+=X*Math.min(1,(this.chargeT>0?2:5)*t),this.atkT=Math.max(0,this.atkT-t);let K=h.dmg>0&&p&&m<h.reach*(this.size/h.scale)&&!(o&&o.segBlocked(this.pos,e.pos));if(f&&!h.explode){let Y=x.door;Y.locked?this.atkT===0&&(this.atkT=h.rate,this.swing=1,this.hitDone=!1,this.doorSwing=Y):(this.pushT=(this.pushT||0)+t,this.pushT>(h.doorDmg?.5:1.2)&&(Y.open=!0,this.pushT=0,a&&a(Y,!1,"open")))}else this.pushT=0;if(!f&&K&&this.atkT===0&&(this.atkT=h.rate,this.swing=1,this.hitDone=!1,this.doorSwing=null,this.chargeT=0),this.swing>0&&(this.swing=Math.max(0,this.swing-t*2.6),!this.hitDone&&this.swing<.55))if(this.hitDone=!0,this.doorSwing){let Y=this.doorSwing.hitDoor(h.doorDmg||h.dmg);a&&a(this.doorSwing,Y,"hit")}else m<h.reach*(this.size/h.scale)+.35&&!(o&&o.segBlocked(this.pos,e.pos))&&r(this,h.dmg);this.animate(t,m,f,p),c.root.position.copy(this.pos),c.root.rotation.y=this.face}bossAI(t,e,n,s,r,o,a){let l=this.T,c=this.hp/this.maxHp,h=c>.6?1:c>.3?2:3;if(h!==this.phase&&(this.phase=h,r&&r.phase&&r.phase(this,h),this.summonT=Math.min(this.summonT,1)),h===3&&a(1.5),this.slamCool-=t,this.slamAnim=Math.max(0,this.slamAnim-t*3),this.slamT>0){o(),this.slamT-=t,this.slamT<=0&&(this.slamAnim=1,this.slamCool=l.slam.cool*(h===3?.6:1),r&&r.slam&&r.slam(this));return}if(s&&this.slamCool<=0&&e<l.slam.range&&this.throwAnim===0){this.slamT=l.slam.windup,this.chargeT=0,r&&r.windup&&r.windup(this);return}h<2||(this.rockT-=t,this.throwAnim=Math.max(0,this.throwAnim-t*1.6),this.throwAnim>0?(a(.2),!this.thrown&&this.throwAnim<.45&&(this.thrown=!0,r&&r.rock&&r.rock(this,this.part(1.9,new P),l.rock.dmg))):s&&n&&this.rockT<=0&&e>l.rock.min&&e<l.rock.max&&(this.rockT=l.rock.rate*(h===3?.7:1),this.throwAnim=1,this.thrown=!1),this.summonT-=t,s&&this.summonT<=0&&(this.summonT=l.summon.cool,r&&r.summon&&r.summon(this,l.summon.n+(h===3?2:0))))}animate(t,e,n,s){let r=this.rig,o=this.T,a=Math.hypot(this.vel.x,this.vel.z),l=o.gait==="run"||this.chargeT>0,c=Math.min(1,a/(l?2.5:1.2));this.walkT+=t*(l?3+a*1.5:1.2+a*1.6);let h=Math.sin(this.walkT),d=r.limp==="L",u=this.swing>0?Math.sin(this.swing*Math.PI)*1.1:0;if(l){r.legL.rotation.x=h*c*1,r.legR.rotation.x=-h*c*1,r.body.position.y=-Math.abs(Math.cos(this.walkT))*c*.08;let x=s&&e<4;r.armL.rotation.set(x?-1.4+u:-h*c*1.1-.2,0,-.15),r.armR.rotation.set(x?-1.5+u:h*c*1.1-.2,0,.15),r.body.rotation.z=Math.sin(this.walkT)*.05,r.spine.rotation.x=this.hitT>0?-.2:.55*c+.2}else{r.legL.rotation.x=h*c*(d?.25:.6),r.legR.rotation.x=-h*c*(d?.6:.25),r.body.position.y=-Math.max(0,d?h:-h)*c*.07;let x=-Math.PI/2+.15+Math.sin(this.walkT*.5)*.12,f=-.35+Math.sin(this.walkT)*.2*c,g=s&&e<6||n,y=o.doorDmg?.5:0,v=r.reach==="L"||g?x-y:f,M=r.reach==="R"||g?x-.08-y:f;r.armL.rotation.set(v+u*(1+y),0,o.explode?-.45:-.1),r.armR.rotation.set(M+u*(1+y),0,o.explode?.45:.1),r.body.rotation.z=Math.sin(this.walkT*.5)*.07+(d?.05:-.05),r.spine.rotation.x=this.hitT>0?-.25:o.explode?.12:.38}if(o.boss){if(this.slamT>0){let x=1-this.slamT/o.slam.windup;r.armL.rotation.set(-2.9*Math.min(1,x*3),0,-.3),r.armR.rotation.set(-2.9*Math.min(1,x*3),0,.3),r.spine.rotation.x=-.3}else this.slamAnim>0&&(r.armL.rotation.set(-.9*this.slamAnim,0,-.2),r.armR.rotation.set(-.9*this.slamAnim,0,.2),r.spine.rotation.x=.8*this.slamAnim);this.throwAnim>0&&r.armR.rotation.set(this.throwAnim>.45?-3+(1-this.throwAnim)*.5:-1.2-this.throwAnim*3,0,.2)}let m=this.spitAnim>0?this.spitAnim>.45?-(1-this.spitAnim)*1.4:this.spitAnim*1.6:0;m&&(r.spine.rotation.x=.2-m*.5),this.twitchT-=t,this.twitchT<=0&&(this.twitchT=1.5+Math.random()*4,this.twitch=(Math.random()-.5)*1.2),this.twitch*=Math.max(0,1-6*t),r.head.rotation.set(-.15+Math.sin(this.walkT*.31)*.08-m*.6,Math.sin(this.walkT*.23)*.2+this.twitch*.5,r.tilt+this.twitch);let p=s&&e<6;r.jaw.rotation.x=this.spitAnim>0?.7:this.chargeT>0?.75:.25+Math.abs(Math.sin(J0*(p?9:2.5)+this.id))*(p?.35:.15),this.hitT=Math.max(0,this.hitT-t)}part(t,e){let n=this.size,s=this.rig.spine.rotation.x,r=Math.sin(this.face),o=Math.cos(this.face),a=0,l=t;return t>Yi&&(a=Math.sin(s)*(t-Yi),l=Yi+Math.cos(s)*(t-Yi)),e.set(this.pos.x+r*a*n,this.pos.y+this.rig.body.position.y+l*n,this.pos.z+o*a*n)}center(t){return this.part(1.2,t)}headPoint(t){return this.part(1.69,t)}dispose(){this.scene.remove(this.rig.root)}};function j0(i,t,e,n=30,s=58,r=null){let o=null;for(let a=0;a<30;a++){let l=Math.random()*Math.PI*2,c=n+Math.random()*(s-n),h=t.pos.x+Math.sin(l)*c,d=t.pos.z+Math.cos(l)*c;if(!i.dry(h,d)||r&&r.near(h,d,4))continue;if(Mo.set(h-t.pos.x,0,d-t.pos.z).normalize(),!(Mo.x*e.x+Mo.z*e.z>.35))return{x:h,z:d};o=o||{x:h,z:d}}return o}var C1=new le({color:10288954}),I1=new le({color:8314922,transparent:!0,opacity:.7,depthWrite:!1}),P1=new Ue(.13,0),L1=new Ei(1.25,10).rotateX(-Math.PI/2),D1=new Rs(.38,0),N1=new nn({color:7235160,flatShading:!0}),K0=9,lh=class{constructor(t){this.scene=t,this.globs=[],this.puddles=[]}launch(t,e,n=12,s="acid"){let r=s==="rock",o=r?.7:.5,a=e.pos.x+e.vel.x*o+(Math.random()-.5)*1.2,l=e.pos.z+e.vel.z*o+(Math.random()-.5)*1.2,c=e.pos.y+1,h=a-t.x,d=l-t.z,u=Math.hypot(h,d),m=Math.min(r?2:1.5,Math.max(.45,u/(r?17:13))),p=new Gt(r?D1:P1,r?N1:C1);p.position.copy(t),p.castShadow=r,this.scene.add(p),this.globs.push({m:p,p:t.clone(),v:new P(h/m,(c-t.y+.5*K0*m*m)/m,d/m),dmg:n,life:3,rock:r})}update(t,e,n,s,r,o){for(let a=this.globs.length-1;a>=0;a--){let l=this.globs[a];l.life-=t,Mo.copy(l.p),l.v.y-=K0*t,l.p.addScaledVector(l.v,t),l.m.position.copy(l.p),l.m.rotation.x+=t*8;let c=l.life<=0,h=!1;if(!c&&e.hp>0&&Math.hypot(l.p.x-e.pos.x,l.p.z-e.pos.z)<(l.rock?.85:.55)&&l.p.y>e.pos.y&&l.p.y<e.pos.y+1.9&&(o(l.dmg,!1),c=!0),!c&&s){br.subVectors(l.p,Mo);let d=br.length();d>1e-6&&s.rayHit(Mo,br.divideScalar(d),0,d)>0&&(c=!0)}if(!c&&l.p.y<=n.height(l.p.x,l.p.z)&&(c=!0,h=!l.rock&&n.depth(l.p.x,l.p.z)<=0),c){if(r&&(l.rock?r.burst(l.p,16,8023642,{speed:4,life:.6,size:.16}):r.burst(l.p,10,10288954,{speed:2.5,life:.45,size:.09})),l.rock&&this.onRock&&this.onRock(l.p),h){let d=new Gt(L1,I1.clone());d.position.set(l.p.x,n.height(l.p.x,l.p.z)+.04,l.p.z),this.scene.add(d),this.puddles.push({m:d,life:4.5})}this.scene.remove(l.m),this.globs.splice(a,1)}}for(let a=this.puddles.length-1;a>=0;a--){let l=this.puddles[a];l.life-=t,l.m.material.opacity=Math.min(.7,l.life*.5),e.hp>0&&Math.hypot(l.m.position.x-e.pos.x,l.m.position.z-e.pos.z)<1.2&&Math.abs(e.pos.y-l.m.position.y)<.6&&o(9*t,!0),l.life<=0&&(this.scene.remove(l.m),l.m.material.dispose(),this.puddles.splice(a,1))}}clear(){for(let t of this.globs)this.scene.remove(t.m);for(let t of this.puddles)this.scene.remove(t.m),t.m.material.dispose();this.globs=[],this.puddles=[]}};var U1={2:"runner",4:"spitter",5:"brute",6:"bloater"},Pa=i=>i>0&&i%3===0,Q0=i=>i>0&&i%10===0,F1=i=>i>0&&i%5===0&&!Q0(i);function B1(i,t){let e=0;for(let s in i)e+=i[s];let n=t()*e;for(let s in i)if(n-=i[s],n<=0)return s;return"walker"}function Id(i,t=Math.random){let e=Pa(i),n=F1(i),s=Q0(i),r=Math.round((6+i*3.2)*(n?1.4:s?.55:1)),o={walker:1};i>=2&&(o.runner=Math.min(.4,.12+.03*(i-2))*(e?1.5:1)),i>=4&&(o.spitter=Math.min(.16,.07+.015*(i-4))),i>=6&&(o.bloater=Math.min(.14,.07+.01*(i-6)));let a=i<5?0:s?Math.floor((i-10)/10):Math.floor((i-3)/4)+(n?1:0),l=[];for(let h=0;h<r-a;h++)l.push(B1(o,t));for(let h=0;h<a;h++)l.splice(Math.floor(l.length*(.35+.55*h/Math.max(1,a))),0,"brute");let c=U1[i];return c&&c!=="brute"&&(l[1]=c,l[4]=c),s&&l.splice(2,0,"boss"),{n:i,night:e,horde:n,boss:s,intro:c,queue:l,hpMul:1+Math.max(0,i-6)*.06,maxAlive:Math.min(10+i*2,36),spawnGap:Math.max(.18,.7-i*.03)}}var oi=i=>new nn({color:i,flatShading:!0}),tm=new le({color:16769898,transparent:!0,opacity:.22,depthWrite:!1}),jn=(i,t,e,n,s,r)=>{let o=new Gt(t,e);return o.position.set(n,s,r),i.add(o),o};function O1(i){let t=new fe;if(i==="ammo"){jn(t,new ot(.46,.26,.3),oi(5925432),0,.13,0),jn(t,new ot(.47,.06,.31),oi(14202938),0,.18,0);for(let e of[-.12,0,.12])jn(t,new se(.025,.025,.1,6),oi(14198842),e,.31,0)}else if(i==="med")jn(t,new ot(.44,.3,.3),oi(15921902),0,.15,0),jn(t,new ot(.26,.08,.31),oi(13642282),0,.17,0),jn(t,new ot(.08,.24,.31),oi(13642282),0,.17,0);else if(i==="grenade")jn(t,new Ue(.14,1),oi(4086314),0,.15,0),jn(t,new se(.04,.05,.08,6),oi(9079424),0,.31,0);else if(i==="crate"){jn(t,new ot(1,.7,.7),oi(9067056),0,.35,0);for(let s of[.1,.6])jn(t,new ot(1.02,.08,.72),oi(5913120),0,s,0);jn(t,new ot(.4,.4,.02),oi(15786160),0,.35,.36);let e=new fe;e.name="chute",t.add(e),jn(e,new $n(1.6,8,4,0,Math.PI*2,0,Math.PI/2.4),new nn({color:15261896,side:hn,flatShading:!0}),0,3.2,0);for(let[s,r]of[[-1,-1],[1,-1],[-1,1],[1,1]])jn(e,new se(.01,.01,2.6,3),oi(3355443),s*.6,2,r*.6).rotation.set(r*.3,0,-s*.3);let n=jn(t,new se(.35,.35,40,8,1,!0),tm,0,20,0);n.name="beam"}return t.traverse(e=>{e.isMesh&&e.material!==tm&&(e.castShadow=!0)}),t}var hh=class{constructor(t){this.scene=t,this.list=[]}spawn(t,e,n,s,r={}){let o=O1(t),a=s.height(e,n),l={kind:t,m:o,x:e,z:n,y:a,life:t==="crate"?120:25,fall:t==="crate"?45:0,hop:t==="crate"?0:.5,t:Math.random()*6,...r};return o.position.set(e,a+l.fall,n),this.scene.add(o),this.list.push(l),l}update(t,e,n,s,r){for(let o=this.list.length-1;o>=0;o--){let a=this.list[o];if(a.t+=t,a.life-=t,a.fall>0){if(a.fall=Math.max(0,a.fall-t*7),a.m.position.set(a.x+Math.sin(a.t*.8)*.3*Math.min(1,a.fall/5),a.y+a.fall,a.z),a.m.rotation.y+=t*.3,a.fall===0){let c=a.m.getObjectByName("chute");c&&a.m.remove(c),a.m.position.set(a.x,a.y,a.z),r&&r(a)}continue}a.kind!=="crate"&&(a.hop=Math.max(0,a.hop-t),a.m.position.y=a.y+.1+Math.sin(a.t*3)*.06+Math.sin(Math.min(1,a.hop*2)*Math.PI)*.6,a.m.rotation.y+=t*1.5,a.m.visible=a.life>5||Math.sin(a.t*18)>0);let l=Math.hypot(e.pos.x-a.x,e.pos.z-a.z);if(e.hp>0&&l<(a.kind==="crate"?1.4:1.2)&&Math.abs(e.pos.y-a.y)<1.5&&s(a)!==!1){this.remove(o);continue}a.life<=0&&this.remove(o)}}remove(t){this.scene.remove(this.list[t].m),this.list.splice(t,1)}get crates(){return this.list.filter(t=>t.kind==="crate")}clear(){for(let t of this.list)this.scene.remove(t.m);this.list=[]}},z1=new Ue(.11,0),H1=oi(4086314),k1=14,ch=new P,Pd=new P,G1=2,uh=class{constructor(t){this.scene=t,this.list=[]}throw(t,e,n=20){let s=new Gt(z1,H1);s.position.copy(t),s.castShadow=!0,this.scene.add(s);let r=e.clone().normalize().multiplyScalar(n);r.y+=4.5,this.list.push({m:s,p:t.clone(),v:r,t:G1})}update(t,e,n,s,r){for(let o=this.list.length-1;o>=0;o--){let a=this.list[o];if(a.t-=t,ch.copy(a.p),a.v.y-=k1*t,a.p.addScaledVector(a.v,t),n){Pd.subVectors(a.p,ch);let c=Pd.length();c>1e-5&&n.rayHit(ch,Pd.divideScalar(c),0,c+.12)>=0&&(a.p.copy(ch),a.v.x*=-.45,a.v.z*=-.45,s&&s(Math.min(1,a.v.length()/10)))}let l=e.height(a.p.x,a.p.z)+.1;a.p.y<l&&(a.p.y=l,Math.abs(a.v.y)>1.5&&s&&s(Math.min(1,Math.abs(a.v.y)/10)),a.v.y=Math.abs(a.v.y)*.4,a.v.x*=.65,a.v.z*=.65,a.v.y<.6&&(a.v.y=0)),a.m.position.copy(a.p),a.m.rotation.x+=t*9,a.m.rotation.z+=t*6,a.t<=0&&(this.scene.remove(a.m),this.list.splice(o,1),r(a.p.clone()))}}clear(){for(let t of this.list)this.scene.remove(t.m);this.list=[]}};var dh={common:{w:60,name:"Common"},rare:{w:28,name:"Rare"},epic:{w:12,name:"Epic"}},Ld=[{id:"dmg",name:"Hollow Tips",icon:"\u2737",desc:"+20% bullet damage",rarity:"common",max:5,apply:i=>{i.dmgMul*=1.2}},{id:"rate",name:"Hair Trigger",icon:"\u21BB",desc:"Shoot 15% faster",rarity:"common",max:4,apply:i=>{i.rateMul*=.85}},{id:"mag",name:"Bigger Mag",icon:"\u2261",desc:"+4 rounds per magazine",rarity:"common",max:4,apply:i=>{i.magAdd+=4}},{id:"reload",name:"Sleight of Hand",icon:"\u270B",desc:"Reload 20% faster",rarity:"common",max:3,apply:i=>{i.reloadMul*=.8}},{id:"vit",name:"Vitality",icon:"\u2665",desc:"+25 max health and heal 25",rarity:"common",max:5,apply:(i,t)=>{i.hpAdd+=25,t.heal(25)}},{id:"heal",name:"First Aid",icon:"\u271A",desc:"Heal to full health",rarity:"common",max:99,when:(i,t)=>t.hurt>.25,apply:(i,t)=>{t.healFull()}},{id:"speed",name:"Light Feet",icon:"\u27A4",desc:"+8% move speed",rarity:"common",max:3,apply:i=>{i.speedMul*=1.08}},{id:"door",name:"Carpenter",icon:"\u2302",desc:"Doors +50% stronger, all repaired",rarity:"common",max:3,apply:(i,t)=>{i.doorMul*=1.5,t.doors(i.doorMul)}},{id:"head",name:"Deadeye",icon:"\u25CE",desc:"Headshots deal +50% more",rarity:"rare",max:3,apply:i=>{i.headAdd+=.5}},{id:"pierce",name:"Piercing Rounds",icon:"\u21E5",desc:"Bullets go through one more zombie",rarity:"rare",max:2,apply:i=>{i.pierce+=1}},{id:"steal",name:"Second Wind",icon:"\u2618",desc:"Heal 3 health for every kill",rarity:"rare",max:3,apply:i=>{i.lifesteal+=3}},{id:"luck",name:"Scavenger",icon:"\u25C9",desc:"+30% coins for the rest of the run",rarity:"rare",max:3,apply:i=>{i.coinMul+=.3}},{id:"adren",name:"Adrenaline",icon:"\u26A1",desc:"Below 35% health: +35% damage and speed",rarity:"epic",max:1,apply:i=>{i.adrenaline=!0}},{id:"shock",name:"Shock Rounds",icon:"\u2604",desc:"Headshot kills blast nearby zombies back",rarity:"epic",max:1,apply:i=>{i.shock=!0}},{id:"regen",name:"Tough as Nails",icon:"\u2726",desc:"Regenerate 1 health every second",rarity:"epic",max:2,apply:i=>{i.regen+=1}}];function Dd(){return{dmgMul:1,rateMul:1,magAdd:0,reloadMul:1,hpAdd:0,speedMul:1,headAdd:0,pierce:0,lifesteal:0,coinMul:1,doorMul:1,adrenaline:!1,shock:!1,regen:0,picks:{}}}function em(i,t,e=3,n=Math.random){let s=Ld.filter(o=>(i.picks[o.id]||0)<o.max&&(!o.when||o.when(i,t))),r=[];for(;r.length<e&&s.length;){let o=0;for(let c of s)o+=dh[c.rarity].w;let a=n()*o,l=s[s.length-1];for(let c of s)if(a-=dh[c.rarity].w,a<=0){l=c;break}r.push(l),s=s.filter(c=>c!==l)}return r}function nm(i,t,e){i.picks[t.id]=(i.picks[t.id]||0)+1,t.apply(i,e)}var mi=i=>new mt(i),Xn={sun:mi(16773334),sunI:2.9,hemi:mi(15135999),hemiG:mi(5205560),hemiI:1.75,fog:mi(13625074),sky:mi(16777215),cloud:mi(10135472),exp:1.08,near:45,far:300},Ii={sun:mi(8165096),sunI:.6,hemi:mi(5926046),hemiG:mi(1845790),hemiI:.72,fog:mi(726050),sky:mi(1450042),cloud:mi(1449002),exp:.95,near:12,far:95},im=new mt,aT=new P,fh=class{constructor({scene:t,sun:e,hemi:n,sky:s,renderer:r,camera:o,far:a}){Object.assign(this,{scene:t,sun:e,hemi:n,sky:s,renderer:r,camera:o}),this.dayFar=a,this.k=0,this.target=0,this.moon=new Gt(new Ei(38,20),new le({color:15265532,fog:!1,transparent:!0,opacity:0,depthWrite:!1})),this.moon.renderOrder=-9,t.add(this.moon);let l=[];for(let h=0;h<500;h++){let d=Math.random()*Math.PI*2,u=.15+Math.random()*.85,m=Math.sqrt(1-u*u);l.push(Math.cos(d)*m*1700,u*1700,Math.sin(d)*m*1700)}let c=new Oe;c.setAttribute("position",new oe(l,3)),this.stars=new Yo(c,new Jr({color:16777215,size:2.2,sizeAttenuation:!1,fog:!1,transparent:!0,opacity:0,depthWrite:!1})),this.stars.renderOrder=-9,t.add(this.stars),this.torch=new ca(16773584,0,55,.42,.55,1.2),o.add(this.torch),this.torch.position.set(.3,-.25,0),o.add(this.torch.target),this.torch.target.position.set(0,0,-10),o.parent||t.add(o),this.cloudMats=[],s.clouds&&s.clouds.traverse(h=>{h.material&&!this.cloudMats.includes(h.material)&&this.cloudMats.push(h.material)}),this.apply()}set(t,e=!1){this.target=t?1:0,e&&(this.k=this.target,this.apply())}get night(){return this.k>.5}update(t){if(this.k!==this.target){let n=Math.sign(this.target-this.k)*t*.3;this.k=Math.abs(this.target-this.k)<Math.abs(n)?this.target:this.k+n,this.apply()}let e=this.camera.position;this.moon.position.set(e.x-700,900,e.z+1200),this.moon.lookAt(e),this.stars.position.set(e.x,0,e.z)}apply(){let t=this.k,e=t*t*(3-2*t),n=(s,r)=>s+(r-s)*e;this.sun.color.copy(Xn.sun).lerp(Ii.sun,e),this.sun.intensity=n(Xn.sunI,Ii.sunI),this.hemi.color.copy(Xn.hemi).lerp(Ii.hemi,e),this.hemi.groundColor.copy(Xn.hemiG).lerp(Ii.hemiG,e),this.hemi.intensity=n(Xn.hemiI,Ii.hemiI),this.scene.fog.color.copy(Xn.fog).lerp(Ii.fog,e),this.renderer.setClearColor(this.scene.fog.color),this.sky.sky&&this.sky.sky.material.color.copy(Xn.sky).lerp(Ii.sky,e),this.sky.mountains&&this.sky.mountains.material.color.copy(Xn.sky).lerp(im.set(2305088),e);for(let s of this.cloudMats)s.emissive&&s.emissive.copy(Xn.cloud).lerp(Ii.cloud,e),s.color&&s.color.copy(Xn.sky).lerp(im.set(3818584),e);this.renderer.toneMappingExposure=n(Xn.exp,Ii.exp),this.moon.material.opacity=Math.max(0,e*1.4-.4),this.moon.visible=e>.3,this.stars.material.opacity=Math.max(0,e*1.3-.3),this.stars.visible=e>.25,this.torch.intensity=e>.35?55*Math.min(1,(e-.35)*3):0}fog(){let t=this.k*this.k*(3-2*this.k);return[Xn.near+(Ii.near-Xn.near)*t,Math.min(this.dayFar,Xn.far)+(Ii.far-Math.min(this.dayFar,Xn.far))*t]}};var Na={pistol:{name:"Pistol",dmg:34,head:2,rate:.2,mag:12,reserve:1/0,reload:1.1,pellets:1,spread:.0035,range:140,auto:!1,kick:.012,magScale:1,zoom:46,sound:"pistol"},shotgun:{name:"Shotgun",dmg:17,head:1.5,rate:.85,mag:6,reserve:30,reload:2.1,pellets:9,spread:.034,range:45,auto:!1,kick:.06,magScale:.5,zoom:50,falloff:[10,38],sound:"shotgun"},smg:{name:"SMG",dmg:17,head:1.8,rate:.075,mag:32,reserve:160,reload:1.7,pellets:1,spread:.014,range:90,auto:!0,kick:.007,magScale:2,zoom:44,sound:"smg"},rifle:{name:"Rifle",dmg:130,head:2.5,rate:1.05,mag:5,reserve:25,reload:2.3,pellets:1,spread:6e-4,range:260,auto:!1,kick:.05,magScale:.25,zoom:20,pierce:2,sound:"rifle"}},rm=["shotgun","smg","rifle"],sm=new P,Os=new P,Nd=new P,V1=new P,La=class{constructor(t,e=null){this.set(t,e)}set(t,e=null,n=!1){let s=Na[t],r=e||{},o=n&&this.G?{ammo:this.ammo,reserve:this.reserve}:null;this.id=t,this.G={...s,dmg:s.dmg*(r.dmgMul||1),mag:s.mag+Math.round((r.magAdd||0)*s.magScale),reload:s.reload*(r.reloadMul||1),rate:s.rate*(r.rateMul||1),head:s.head+(r.headAdd||0),pierce:(s.pierce||0)+(r.pierce||0)},this.ammo=o?Math.min(o.ammo,this.G.mag):this.G.mag,this.reserve=o?o.reserve:this.G.reserve,this.cool=0,this.reloadT=0}get reloading(){return this.reloadT>0}get maxReserve(){return this.G.reserve*2}addAmmo(t){if(this.reserve===1/0)return 0;let e=this.reserve;return this.reserve=Math.min(this.maxReserve,this.reserve+t),this.reserve-e}startReload(t){return this.reloading||this.ammo>=this.G.mag||this.reserve<=0?!1:(this.reloadT=this.G.reload,t&&t.reload(),!0)}update(t){if(this.cool=Math.max(0,this.cool-t),this.reloadT>0&&(this.reloadT-=t,this.reloadT<=0)){let e=Math.min(this.G.mag-this.ammo,this.reserve);this.ammo+=e,this.reserve!==1/0&&(this.reserve-=e),this.reloadT=0}}fire(t){if(this.cool>0||this.reloading)return null;if(this.ammo<=0)return t.sfx.empty(),this.cool=.25,this.startReload(t.sfx),null;this.ammo--,this.cool=this.G.rate,t.sfx.shot(this.G.sound),t.fx.muzzle(t.muzzle);let e=[];t.cam.getWorldDirection(sm),Os.copy(t.cam.position);for(let n=0;n<this.G.pellets;n++){let s=V1.copy(sm);s.x+=(Math.random()-.5)*this.G.spread*2,s.y+=(Math.random()-.5)*this.G.spread*2,s.z+=(Math.random()-.5)*this.G.spread*2,s.normalize();let r=3.2,o=[];for(let p of t.zombies){let x=p.hitTest(Os,s,this.G.range);x&&x.t>r&&o.push(x)}o.sort((p,x)=>p.t-x.t);let a=o.slice(0,1+this.G.pierce),l=a.length?a[a.length-1].t:this.G.range,c=t.ground.ray(Os,s,r,l),h=!1;if(t.houses){let p=t.houses.rayHit(Os,s,r,c>0?c:l);p>0&&(c=p,h=!0)}let d=c>0?a.filter(p=>p.t<c):a,u;c>0?(u=Nd.copy(Os).addScaledVector(s,c),(n<3||Math.random()<.3)&&t.fx.burst(u,6,h?9067062:13218954,{speed:2.5,life:.4,size:.1})):d.length?u=Nd.copy(Os).addScaledVector(s,d[d.length-1].t):u=Nd.copy(Os).addScaledVector(s,this.G.range),n<4&&t.fx.tracer(t.muzzle,u);let m=this.G.falloff;d.forEach((p,x)=>{let f=m?Math.max(.3,Math.min(1,1-.7*(p.t-r-m[0])/(m[1]-m[0]))):1;e.push({z:p.z,head:p.head,dmg:this.G.dmg*(p.head?this.G.head:1)*Math.pow(.75,x)*f,point:Os.clone().addScaledVector(s,p.t),dir:s.clone()})})}return this.ammo===0&&this.startReload(t.sfx),e}},Da=class{constructor(t=null,e=null){this.mods=t,this.slots=[new La("pistol",t),e?new La(e,t):null],this.cur=e?1:0}get w(){return this.slots[this.cur]}get primary(){return this.slots[1]}give(t){return t==="pistol"?"none":this.slots[1]&&this.slots[1].id===t?(this.slots[1].addAmmo(Na[t].reserve),this.slots[1].ammo=this.slots[1].G.mag,"ammo"):(this.slots[1]=new La(t,this.mods),this.select(1),"new")}select(t){return!this.slots[t]||t===this.cur?!1:(this.w.reloadT=0,this.cur=t,this.w.cool=Math.max(this.w.cool,.3),!0)}swap(){return this.select(this.cur?0:1)}apply(t){this.mods=t;for(let e of this.slots)e&&e.set(e.id,t,!0)}update(t){this.w.update(t)}};var Ud=400,om=new Qt,W1=new bn,X1=new P,hT=new P,uT=new mt,ph=class{constructor(t){this.scene=t;let e=new ot(1,1,1);this.pm=new zi(e,new le({color:16777215}),Ud),this.pm.instanceMatrix.setUsage(Gu),this.pm.frustumCulled=!1,this.pm.count=0,t.add(this.pm),this.parts=[];for(let s=0;s<Ud;s++)this.parts.push({on:!1,p:new P,v:new P,life:0,max:1,size:.1,grow:0,grav:0,col:new mt});this.next=0,this.tracers=[];let n=new ot(1,1,1);n.translate(0,0,.5);for(let s=0;s<16;s++){let r=new Gt(n,new le({color:16773536,transparent:!0,opacity:.9,depthWrite:!1}));r.visible=!1,r.userData.t=0,t.add(r),this.tracers.push(r)}this.ti=0,this.flash=new ha(16762976,0,9,2),t.add(this.flash),this.flashMesh=new Gt(new eo(.16,0),new le({color:16769658})),this.flashMesh.visible=!1,t.add(this.flashMesh),this.flashT=0}burst(t,e,n,s={}){var r,o,a,l,c,h;for(let d=0;d<e;d++){let u=this.parts[this.next];this.next=(this.next+1)%Ud,u.on=!0,u.p.copy(t);let m=(r=s.speed)!=null?r:3;u.v.set((Math.random()-.5)*2,Math.random()*((o=s.up)!=null?o:1.2),(Math.random()-.5)*2).normalize().multiplyScalar(m*(.4+Math.random()*.8)),s.dir&&u.v.addScaledVector(s.dir,m*.6),u.max=u.life=((a=s.life)!=null?a:.6)*(.6+Math.random()*.6),u.size=((l=s.size)!=null?l:.12)*(.6+Math.random()*.8),u.grow=(c=s.grow)!=null?c:0,u.grav=(h=s.grav)!=null?h:9,u.col.set(n),s.jitter&&u.col.offsetHSL(0,0,(Math.random()-.5)*s.jitter)}}smoke(t,e=8049498){this.burst(t,18,e,{speed:1.6,up:2,life:.9,size:.35,grow:1.4,grav:-1.5,jitter:.2})}tracer(t,e){let n=this.tracers[this.ti];this.ti=(this.ti+1)%this.tracers.length;let s=t.distanceTo(e);n.position.copy(t),n.lookAt(e),n.scale.set(.035,.035,s),n.visible=!0,n.userData.t=.07,n.material.opacity=.9}muzzle(t){this.flash.position.copy(t),this.flash.intensity=6,this.flashMesh.position.copy(t),this.flashMesh.rotation.set(Math.random()*3,Math.random()*3,0),this.flashMesh.visible=!0,this.flashT=.05}update(t){let e=0;for(let n of this.parts){if(!n.on)continue;if(n.life-=t,n.life<=0){n.on=!1;continue}n.v.y-=n.grav*t,n.p.addScaledVector(n.v,t),n.v.multiplyScalar(1-1.5*t);let s=n.life/n.max,r=n.size*(n.grow?1+(1-s)*n.grow:Math.min(1,s*2));om.compose(n.p,W1,X1.set(r,r,r)),this.pm.setMatrixAt(e,om),this.pm.setColorAt(e,n.col),e++}this.pm.count=e,this.pm.instanceMatrix.needsUpdate=!0,this.pm.instanceColor&&(this.pm.instanceColor.needsUpdate=!0);for(let n of this.tracers)n.visible&&(n.userData.t-=t,n.material.opacity=Math.max(0,n.userData.t/.07)*.9,n.userData.t<=0&&(n.visible=!1));this.flashT>0&&(this.flashT-=t,this.flashT<=0&&(this.flash.intensity=0,this.flashMesh.visible=!1))}setLight(t){this.pm.material.color.setScalar(t)}clear(){for(let t of this.parts)t.on=!1;for(let t of this.tracers)t.visible=!1;this.pm.count=0}};var Fd=[{name:"Camp",...Qe},{name:"Ruins",...Dn},{name:"Volcano",...de},{name:"Cave",...mr},{name:"Lagoon",...Ce},{name:"Plains",...Kn},{name:"Lake",...xe},{name:"Dino Valley",...un},{name:"Hill",...po}],gi=2,mh=class{constructor(t,e,n,s=null){this.G=t,this.mini=e,this.full=n,this.houses=s;let r=t.B;this.B=r;let o=Math.ceil((r.x1-r.x0)/gi),a=Math.ceil((r.z1-r.z0)/gi),l=document.createElement("canvas");l.width=o,l.height=a;let c=l.getContext("2d"),h=c.createImageData(o,a),d=h.data;for(let u=0;u<a;u++)for(let m=0;m<o;m++){let p=r.x0+m*gi,x=r.z0+u*gi,f=t.height(p,x),g=t.height(p+gi,x)-f,y=Math.max(-1,Math.min(1,-g*.6)),v,M,S,T=t.depth(p,x);if(T>1.1)v=38,M=120,S=170;else if(T>.05)v=70,M=165,S=200;else if(f<.9)v=222,M=205,S=150;else if(f<14){let R=f/14;v=80-R*20,M=150-R*30,S=60-R*10}else f<40?(v=120,M=110,S=95):(v=90,M=70,S=62);let _=(u*o+m)*4,b=1+y*.25;d[_]=v*b,d[_+1]=M*b,d[_+2]=S*b,d[_+3]=255}if(c.putImageData(h,0,0),s)for(let u of s.list){let m=u.outer,[p,x]=this.toPx(m.x0,m.z0),[f,g]=this.toPx(m.x1,m.z1);c.fillStyle="#6e3226",c.fillRect(p,x,f-p,g-x),c.strokeStyle="#f2e6c8",c.lineWidth=1,c.strokeRect(p,x,f-p,g-x);let y=u.doorCenter(),[v,M]=this.toPx(y.x,y.z);c.fillStyle="#ffd24a",c.fillRect(v-1.2,M-1.2,2.4,2.4)}this.img=l,this.open=!1}toPx(t,e){return[(t-this.B.x0)/gi,(e-this.B.z0)/gi]}drawMini(t,e,n=!1,s=[]){let r=this.mini,o=r.getContext("2d"),a=r.width,l=a/2,c=80,h=l/c*gi;o.clearRect(0,0,a,a),o.save(),o.beginPath(),o.arc(l,l,l-2,0,Math.PI*2),o.clip(),o.fillStyle="#26789f",o.fillRect(0,0,a,a),o.translate(l,l);let d=Math.sin(t.yaw),u=Math.cos(t.yaw),m=-Math.PI/2-Math.atan2(u,d);o.rotate(m);let[p,x]=this.toPx(t.pos.x,t.pos.z);o.drawImage(this.img,-p*h,-x*h,this.img.width*h,this.img.height*h);let f=n?40:c*1.5;for(let g of e){if(!g.alive)continue;let y=g.pos.x-t.pos.x,v=g.pos.z-t.pos.z;if(Math.hypot(y,v)>f)continue;let S=y/gi*h,T=v/gi*h,_=Math.hypot(S,T),b=l-7;_>b&&(S*=b/_,T*=b/_),o.fillStyle=g.T.color||"#ff2a2a",o.globalAlpha=g.rise>0?.5:1,o.beginPath(),o.arc(S,T,g.T.scale>1.2?5:3.4,0,Math.PI*2),o.fill(),o.globalAlpha=1}for(let g of s){let y=(g.x-t.pos.x)/gi*h,v=(g.z-t.pos.z)/gi*h,M=Math.hypot(y,v),S=l-8;M>S&&(y*=S/M,v*=S/M),o.save(),o.translate(y,v),o.rotate(-m),o.fillStyle=g.color,o.strokeStyle="#000",o.lineWidth=1.5,o.fillRect(-5,-5,10,10),o.strokeRect(-5,-5,10,10),o.restore()}o.restore(),o.fillStyle="#fff",o.strokeStyle="#000a",o.lineWidth=2,o.beginPath(),o.moveTo(l,l-8),o.lineTo(l+6,l+6),o.lineTo(l,l+3),o.lineTo(l-6,l+6),o.closePath(),o.fill(),o.stroke(),o.strokeStyle="#fff",o.lineWidth=3,o.beginPath(),o.arc(l,l,l-2,0,Math.PI*2),o.stroke()}drawFull(t,e,n=[]){let s=this.full,r=s.getContext("2d"),o=s.width=s.clientWidth*(window.devicePixelRatio>1?1.5:1),a=s.height=s.clientHeight*(window.devicePixelRatio>1?1.5:1),l=Math.min(o/this.img.width,a/this.img.height),c=(o-this.img.width*l)/2,h=(a-this.img.height*l)/2;r.clearRect(0,0,o,a),r.fillStyle="#1f6688",r.fillRect(0,0,o,a),r.drawImage(this.img,c,h,this.img.width*l,this.img.height*l);let d=(x,f)=>{let[g,y]=this.toPx(x,f);return[c+g*l,h+y*l]},u=new Map;for(let x of e)if(x.alive){let f=q1(x.pos.x,x.pos.z);u.set(f,(u.get(f)||0)+1)}r.textAlign="center",r.font=`bold ${Math.round(12*l+6)}px system-ui, sans-serif`;for(let x of Fd){let[f,g]=d(x.x,x.z),y=u.get(x.name)||0;r.fillStyle="#000a",r.fillText(x.name,f+1,g+1),r.fillStyle="#fff",r.fillText(x.name,f,g),y&&(r.fillStyle="#ff4040",r.fillText(`${y} zombie${y>1?"s":""}`,f,g+14*l+6))}if(this.houses)for(let x of this.houses.list){let[f,g]=d(x.cx,x.cz);r.font=`bold ${Math.round(9*l+6)}px system-ui, sans-serif`,r.fillStyle="#000a",r.fillText(`\u2302 House ${x.id+1}${x.locked?" \u{1F512}":""}`,f+1,g-7),r.fillStyle="#ffe9b0",r.fillText(`\u2302 House ${x.id+1}${x.locked?" \u{1F512}":""}`,f,g-8)}for(let x of e){if(!x.alive)continue;let[f,g]=d(x.pos.x,x.pos.z);r.fillStyle=x.T.color||"#ff2a2a",r.strokeStyle="#400",r.lineWidth=1,r.beginPath(),r.arc(f,g,Math.max(2.5,2*l)*(x.T.scale>1.2?1.6:1),0,Math.PI*2),r.fill(),r.stroke()}for(let x of n){let[f,g]=d(x.x,x.z);r.fillStyle=x.color,r.strokeStyle="#000",r.lineWidth=2,r.fillRect(f-6,g-6,12,12),r.strokeRect(f-6,g-6,12,12),x.label&&(r.font=`bold ${Math.round(9*l+6)}px system-ui, sans-serif`,r.fillStyle="#000a",r.fillText(x.label,f+1,g-9),r.fillStyle=x.color,r.fillText(x.label,f,g-10))}let[m,p]=d(t.pos.x,t.pos.z);r.save(),r.translate(m,p),r.rotate(Math.PI-t.yaw),r.fillStyle="#fff",r.strokeStyle="#000",r.lineWidth=2,r.beginPath(),r.moveTo(0,-10),r.lineTo(7,7),r.lineTo(0,3),r.lineTo(-7,7),r.closePath(),r.fill(),r.stroke(),r.restore()}};function q1(i,t){let e=Fd[0],n=1e18;for(let s of Fd){let r=(s.x-i)**2+(s.z-t)**2;r<n&&(n=r,e=s)}return e.name}var gh=class{constructor(){this.ctx=null,this.master=null,this.muted=!1,this.platformMuted=!1,this.noiseBuf=null}init(){if(this.ctx){this.ctx.state==="suspended"&&this.ctx.resume();return}try{this.ctx=new(window.AudioContext||window.webkitAudioContext),this.master=this.ctx.createGain(),this.master.connect(this.ctx.destination);let t=this.ctx.sampleRate*.5,e=this.ctx.createBuffer(1,t,this.ctx.sampleRate),n=e.getChannelData(0);for(let s=0;s<t;s++)n[s]=Math.random()*2-1;this.noiseBuf=e,this.apply()}catch{this.ctx=null}}setMuted(t){this.muted=t,this.apply()}setPlatformMuted(t){this.platformMuted=t,this.apply()}apply(){this.master&&(this.master.gain.value=this.muted||this.platformMuted?0:.6)}suspend(t){this.ctx&&(t?this.ctx.suspend():this.ctx.resume())}noise(t,e,n,s,r="lowpass",o=0){if(!this.ctx)return;let a=this.ctx,l=a.currentTime+o,c=a.createBufferSource(),h=a.createBiquadFilter(),d=a.createGain();c.buffer=this.noiseBuf,h.type=r,h.frequency.value=e,h.Q.value=n,d.gain.setValueAtTime(s,l),d.gain.exponentialRampToValueAtTime(.001,l+t),c.connect(h),h.connect(d),d.connect(this.master),c.start(l),c.stop(l+t+.02)}tone(t,e,n,s,r,o=0){if(!this.ctx)return;let a=this.ctx,l=a.currentTime+o,c=a.createOscillator(),h=a.createGain();c.type=t,c.frequency.setValueAtTime(e,l),c.frequency.exponentialRampToValueAtTime(Math.max(20,n),l+s),h.gain.setValueAtTime(r,l),h.gain.exponentialRampToValueAtTime(.001,l+s),c.connect(h),h.connect(this.master),c.start(l),c.stop(l+s+.02)}shot(t="pistol"){t==="shotgun"?(this.noise(.35,1200,.6,1),this.tone("square",110,40,.2,.45),this.tone("square",700,500,.04,.1,.45),this.noise(.05,3e3,2,.25,"bandpass",.5)):t==="smg"?(this.noise(.08,3200,.8,.55),this.tone("square",220,90,.06,.2)):t==="rifle"?(this.noise(.5,1800,.5,1),this.tone("sawtooth",140,35,.3,.45),this.noise(.08,2500,2,.2,"bandpass",.6)):(this.noise(.18,2600,.7,.9),this.tone("square",160,50,.12,.35))}swap(){this.noise(.06,2500,2,.25,"bandpass"),this.tone("square",400,600,.04,.1,.05)}pin(){this.tone("square",1500,1300,.04,.15),this.noise(.12,1500,1,.2,"bandpass",.05)}bounce(t=.3){this.tone("triangle",500,300,.05,t*.4)}pickup(){this.tone("triangle",700,1100,.09,.2),this.tone("triangle",1100,1400,.08,.15,.07)}heal(){[0,.06,.12].forEach((t,e)=>this.tone("sine",500+e*160,520+e*160,.12,.2,t))}crate(){this.noise(.3,400,1,.5),this.tone("sine",100,50,.2,.4)}flare(){this.noise(1.2,4e3,.6,.12,"highpass")}slam(t=1){this.tone("sine",70,25,.8,t),this.noise(.7,250,.8,t*.9)}windup(t=.4){this.tone("sawtooth",60,140,.8,t*.4)}rock(t=.5){this.noise(.4,300,1,t),this.tone("sine",90,40,.3,t*.5)}bossDown(){this.explode(1),[0,.25,.5,.75].forEach((t,e)=>this.tone("triangle",330+e*110,330+e*110,.3,.2,.6+t))}empty(){this.tone("square",900,700,.04,.15)}reload(){this.tone("square",500,300,.05,.15),this.tone("square",700,900,.05,.15,.35),this.noise(.06,3e3,2,.3,"bandpass",.7)}hit(t){this.tone("triangle",t?1400:900,t?1800:700,.07,.3)}splat(){this.noise(.25,600,1,.6),this.tone("sine",220,60,.25,.3)}hurt(){this.tone("sawtooth",200,90,.25,.3)}groan(t=.12){if(!this.ctx)return;let e=this.ctx,n=e.currentTime,s=e.createOscillator(),r=e.createBiquadFilter(),o=e.createGain(),a=e.createOscillator(),l=e.createGain(),c=70+Math.random()*40;s.type="sawtooth",s.frequency.value=c,r.type="lowpass",r.frequency.value=500,a.frequency.value=5+Math.random()*3,l.gain.value=12,a.connect(l),l.connect(s.frequency),o.gain.setValueAtTime(.001,n),o.gain.exponentialRampToValueAtTime(t,n+.2),o.gain.exponentialRampToValueAtTime(.001,n+1.1),s.connect(r),r.connect(o),o.connect(this.master),s.start(n),a.start(n),s.stop(n+1.2),a.stop(n+1.2)}door(t){this.noise(.35,t?700:500,3,.25,"bandpass"),this.tone("sawtooth",t?180:140,t?260:90,.3,.06),t||this.tone("sine",120,50,.15,.4,.25)}lock(t){this.tone("square",t?1200:900,t?800:1300,.05,.2),this.tone("square",t?600:1500,t?400:1700,.05,.18,.07)}thud(t=.5){this.tone("sine",110,45,.22,t),this.noise(.12,400,1,t*.6)}breakDoor(){this.noise(.6,900,.8,.9),this.tone("sawtooth",160,40,.5,.35)}repair(){this.tone("square",700,650,.04,.12)}coin(){this.tone("square",990,990,.06,.12),this.tone("square",1320,1320,.1,.12,.06)}buy(){[0,.08,.16].forEach((t,e)=>this.tone("triangle",660+e*220,660+e*220,.12,.2,t))}deny(){this.tone("square",220,160,.18,.18)}spit(t=.3){this.noise(.25,1400,2,t,"bandpass"),this.tone("sine",300,120,.2,t*.5)}splash(t=.2){this.noise(.3,900,1,t)}sizzle(){this.noise(.15,5e3,1,.08,"highpass")}explode(t=1){this.noise(.9,380,.7,t),this.tone("sine",90,30,.7,t*.8),this.noise(.4,2400,.5,t*.4)}roar(t=.4){if(!this.ctx)return;let e=this.ctx,n=e.currentTime,s=e.createOscillator(),r=e.createBiquadFilter(),o=e.createGain();s.type="sawtooth",s.frequency.setValueAtTime(70,n),s.frequency.linearRampToValueAtTime(110,n+.3),s.frequency.linearRampToValueAtTime(50,n+1.1),r.type="lowpass",r.frequency.value=700,o.gain.setValueAtTime(.001,n),o.gain.exponentialRampToValueAtTime(t,n+.15),o.gain.exponentialRampToValueAtTime(.001,n+1.2),s.connect(r),r.connect(o),o.connect(this.master),s.start(n),s.stop(n+1.25),this.noise(1,300,1,t*.5)}scream(t=.2){this.tone("sawtooth",600,300,.4,t),this.tone("square",900,450,.35,t*.4)}fuse(){this.tone("square",1800,1800,.05,.12)}night(){[0,.3,.6].forEach((t,e)=>this.tone("triangle",220-e*30,200-e*30,.5,.18,t))}dawn(){[0,.15,.3].forEach((t,e)=>this.tone("triangle",440+e*110,440+e*110,.25,.15,t))}card(t=0){[0,.07,.14,.21].slice(0,2+t).forEach((e,n)=>this.tone("triangle",520+n*180,520+n*180,.12,.2,e))}wave(){[0,.18,.36].forEach((t,e)=>this.tone("square",330+e*110,330+e*110,.16,.18,t))}};var Ie=7.2,Bn=5.6,ai=2.8,ce=.22,On=1.3,gs=2.15,xi=1.4,Bd=400,Y1=1.65,$1=2.5,Z1=new le({color:16726830}),am=new le({color:4970074}),J1=new le({color:16767370}),xh=class{constructor(t,e,n,s,r,o,a){this.id=t,this.cx=e,this.cz=n,this.rot=s,this.floorY=r,this.minG=o,this.outsideY=a,this.c=Math.round(Math.cos(s)),this.s=Math.round(Math.sin(s)),this.open=!1,this.locked=!1,this.broken=!1,this.hp=Bd,this.maxHp=Bd,this.angle=0,this.repairT=0,this.pushT=0,this.bashT=0;let l=Bn/2,c=xi-On/2,h=xi+On/2;this.localWalls=[[-Ie/2,Ie/2,-l,-l+ce,-1,ai],[-Ie/2,-Ie/2+ce,-l,l,-1,ai],[Ie/2-ce,Ie/2,-l,l,-1,ai],[-Ie/2,c,l-ce,l,-1,ai],[h,Ie/2,l-ce,l,-1,ai],[c,h,l-ce,l,gs,ai]],this.localDoor=[c,h,l-ce,l,-1,gs],this.localFurniture=[[-Ie/2+ce,-Ie/2+ce+1.05,-l+ce,-l+ce+2.05,0,.6],[.4,1.6,-1.65,-.75,0,.8],[Ie/2-ce-.35,Ie/2-ce,-1.3,.3,0,1.7]],this.walls=this.localWalls.map(u=>this.worldBox(u)),this.door=this.worldBox(this.localDoor),this.furniture=this.localFurniture.map(u=>this.worldBox(u));let d=this.worldBox([-Ie/2,Ie/2,-Bn/2,Bn/2,-1,ai+2]);this.outer=d}toWorld(t,e){return[this.cx+t*this.c+e*this.s,this.cz-t*this.s+e*this.c]}toLocal(t,e){let n=t-this.cx,s=e-this.cz;return[n*this.c-s*this.s,n*this.s+s*this.c]}worldBox([t,e,n,s,r,o]){let[a,l]=this.toWorld(t,n),[c,h]=this.toWorld(e,s);return{x0:Math.min(a,c),x1:Math.max(a,c),z0:Math.min(l,h),z1:Math.max(l,h),y0:this.floorY+r,y1:this.floorY+o}}inside(t,e){let[n,s]=this.toLocal(t,e);return n>-Ie/2+ce&&n<Ie/2-ce&&s>-Bn/2+ce&&s<Bn/2-ce*.5}onFloor(t,e){let[n,s]=this.toLocal(t,e);return Math.abs(n)<Ie/2&&Math.abs(s)<Bn/2}doorPoint(t,e=1){let[n,s]=this.toWorld(xi,t==="out"?Bn/2+e:Bn/2-ce-e);return{x:n,z:s}}doorCenter(){let[t,e]=this.toWorld(xi,Bn/2-ce/2);return{x:t,z:e}}passable(){return this.open||this.broken}closedBox(){return this.passable()?null:this.door}hitDoor(t){return this.passable()?!1:(this.hp-=t,this.bashT=.25,this.hp<=0?(this.hp=0,this.broken=!0,this.locked=!1,this.open=!1,!0):!1)}repairStep(t){return this.repairT+=t,this.repairT>=$1?(this.repairT=0,this.broken=!1,this.hp=this.maxHp,this.open=!1,!0):!1}build(t,e){let n=new fe;n.position.set(this.cx,this.floorY,this.cz),n.rotation.y=this.rot;let s=[],r=9067062,o=8015406,a=Bn/2,l=(A,N,G,D,L,k)=>{for(let U=L,W=0;U<k-.01;U+=.4,W++){let F=Math.min(.4,k-U);s.push(ft(new ot(N-A,F*.96,D-G),W%2?r:o,[(A+N)/2,U+F/2,(G+D)/2],[0,0,0],[1,1,1],.08))}};for(let[A,N,G,D,L,k]of this.localWalls)l(A,N,G,D,Math.max(0,L),k);for(let A of[-Ie/2,Ie/2])for(let N of[-a,a])s.push(ft(new se(.16,.16,ai+.1,6),6175266,[A,(ai+.1)/2,N]));let c=(A,N,G)=>{s.push(ft(new ot(1,.8,ce+.06),1911347,[A,1.5,N],[0,G,0])),s.push(ft(new ot(1.16,.1,ce+.1),6175266,[A,1.95,N],[0,G,0])),s.push(ft(new ot(1.16,.1,ce+.1),6175266,[A,1.05,N],[0,G,0]));for(let D of[.55,-.45])s.push(ft(new ot(1.15,.12,ce+.12),11569754,[A,1.5,N],[0,G,D],[1,1,1],.1))};c(-1.8,-a+ce/2,0),c(1.4,-a+ce/2,0),c(-Ie/2+ce/2,0,Math.PI/2),c(Ie/2-ce/2,1.2,Math.PI/2),s.push(ft(new ot(.1,gs,ce+.08),5123608,[xi-On/2-.05,gs/2,a-ce/2])),s.push(ft(new ot(.1,gs,ce+.08),5123608,[xi+On/2+.05,gs/2,a-ce/2])),s.push(ft(new ot(On+.2,.12,ce+.08),5123608,[xi,gs+.06,a-ce/2])),s.push(ft(new ot(Ie-.05,.1,Bn-.05),10121288,[0,-.05,0],[0,0,0],[1,1,1],.05));for(let A=-Ie/2+.6;A<Ie/2;A+=.6)s.push(ft(new ot(.02,.012,Bn-2*ce),7227948,[A,.002,0]));let h=this.floorY-this.minG+.7;s.push(ft(new ot(Ie+.3,h,Bn+.3),8026738,[0,-.1-h/2,0],[0,0,0],[1,1,1],.1));let d=this.floorY-this.outsideY,u=Math.max(0,Math.ceil(d/.28));for(let A=0;A<u;A++)s.push(ft(new ot(On+.6,.28*(u-A),.42),8026738,[xi,-d+.14*(u-A),a+.2+.4*A],[0,0,0],[1,1,1],.08));let m=-Ie/2+ce+.52,p=-a+ce+1.02;s.push(ft(new ot(1,.32,2),7227948,[m,.16,p])),s.push(ft(new ot(.92,.14,1.92),14209208,[m,.39,p])),s.push(ft(new ot(.94,.1,1.2),5926538,[m,.48,p+.35],[0,0,0],[1,1,1],.1)),s.push(ft(new ot(.6,.12,.35),15789280,[m,.52,p-.72])),s.push(ft(new ot(1.2,.06,.9),9068608,[1,.77,-1.2]));for(let A of[.48,1.52])for(let N of[-1.58,-.82])s.push(ft(new ot(.06,.74,.06),6175266,[A,.37,N]));for(let A of[.55,1.45])s.push(ft(new se(.18,.16,.45,6),8016434,[A,.225,-.35]));let x=Ie/2-ce-.17;s.push(ft(new ot(.32,1.7,1.55),7227948,[x,.85,-.5]));for(let A=0;A<3;A++){s.push(ft(new ot(.34,.04,1.5),9068608,[x-.02,.35+A*.5,-.5]));for(let N=0;N<4;N++)s.push(ft(new se(.06,.06,.14,6),[12070954,3108784,14200880,4160058][(N+A)%4],[x-.04,.44+A*.5,-1+N*.32]))}s.push(ft(new ot(.7,.7,.7),11041605,[-Ie/2+ce+.45,.35,a-ce-.55],[0,.3,0],[1,1,1],.08)),s.push(ft(new ot(2,.015,1.4),9058858,[-.3,.008,.4],[0,0,0],[1,1,1],.05));let f=new Gt(us(s),wn.v);f.castShadow=!0,f.receiveShadow=!0,n.add(f);let g=new Gt(new ot(.12,.18,.12),J1);g.position.set(1.2,.89,-1.3),n.add(g);let y=[],v=.5,M=Bn/2+.45,S=M/Math.cos(v),T=ai+M*Math.tan(v);for(let A of[-1,1])y.push(ft(new ot(Ie+.7,.14,S),7221798,[0,ai+M*Math.tan(v)/2+.07,A*M/2],[A*v,0,0],[1,1,1],.08));let _=new Qr;_.moveTo(-Bn/2,0),_.lineTo(Bn/2,0),_.lineTo(0,T-ai),_.closePath();for(let A of[-Ie/2,Ie/2-.2]){let N=new ra(_,{depth:.2,bevelEnabled:!1});N.rotateY(Math.PI/2),N.translate(A,ai,0),y.push(ft(N,8015406))}y.push(ft(new se(.1,.1,.25,6),5921370,[-Ie/4,T+.05,-.6])),this.roof=new Gt(us(y),wn.v),this.roof.castShadow=!0,n.add(this.roof);let b=new fe;b.position.set(xi-On/2,0,a-ce/2),n.add(b);let R=[ft(new ot(On-.04,gs-.03,.08),6962978,[On/2,gs/2,0],[0,0,0],[1,1,1],.06)];for(let A of[.4,1.75])R.push(ft(new ot(On-.12,.12,.12),5911576,[On/2,A,0]));R.push(ft(new ot(.12,1.5,.12),5911576,[On/2,1.07,0],[0,0,.62]));for(let A of[-.08,.08])R.push(ft(new $n(.045,6,4),13214282,[On-.16,1.02,A]));this.leaf=new Gt(us(R),wn.v),this.leaf.castShadow=!0,b.add(this.leaf),this.lockLights=[];for(let A of[-.075,.075]){let N=new Gt(new ot(.07,.07,.02),am);N.position.set(On-.16,1.18,A),b.add(N),this.lockLights.push(N)}this.hinge=b;let I=[];for(let A=0;A<4;A++)I.push(ft(new ot(.3,.06,1.1+A*.15),6962978,[xi-.5+A*.33,.04,a-ce-.9-A*.1],[0,A*.4-.6,0]));this.debris=new Gt(us(I),wn.v),this.debris.visible=!1,n.add(this.debris),t.add(n),this.group=n}update(t,e){let n=this.broken?0:this.open?Y1:0;this.angle+=(n-this.angle)*Math.min(1,t*9),this.hinge.rotation.y=this.angle,this.leaf.visible=!this.broken,this.debris.visible=this.broken;for(let s of this.lockLights)s.visible=!this.broken,s.material=this.locked?Z1:am;this.bashT>0?(this.bashT-=t,this.hinge.position.x=xi-On/2+(Math.random()-.5)*.04):this.hinge.position.x=xi-On/2,this.roof.visible=!e}},K1=[{x:Qe.x+55,z:Qe.z+10},{x:Kn.x+20,z:Kn.z+70},{x:Ce.x+55,z:Ce.z-20},{x:un.x-20,z:un.z+85},{x:xe.x+60,z:xe.z+40}],j1=[[Qe.x,Qe.z,42],[de.x,de.z,de.r+15],[Dn.x,Dn.z,45],[Bs.x,Bs.z,38],[yn.x,yn.z,25],[xe.x,xe.z,xe.r+10],[Ce.x,Ce.z,Ce.r+12]],_h=class{constructor(){this.list=[],this.player=null}plan(t,e){let n=(s,r,o)=>{let a=new xh(0,s,r,o,0,0,0),l=a.outer;for(let m of this.list)if(Math.hypot(m.cx-s,m.cz-r)<45)return null;for(let[m,p,x]of j1)if(Math.hypot(s-m,r-p)<x)return null;let c=1e9,h=-1e9;for(let m=l.x0-2.5;m<=l.x1+2.5;m+=1.2)for(let p=l.z0-2.5;p<=l.z1+2.5;p+=1.2){if(!t.inside(m,p,25)||t.depth(m,p)>0||p>Ci(m)-50||$c(m,p))return null;let x=e.nearest(m,p);if(x&&x.d<15)return null;let f=t.height(m,p);c=Math.min(c,f),h=Math.max(h,f)}if(h-c>1.3)return null;let d=a.doorPoint("out",1.2),u=t.height(d.x,d.z);return{floorY:h+.2,minG:c,outY:u}};for(let s of K1){let r=!1;for(let o=0;o<=64&&!r;o+=4){let a=Math.max(1,Math.round(2*Math.PI*o/4));for(let l=0;l<a&&!r;l++){let c=l/a*Math.PI*2,h=s.x+Math.cos(c)*o,d=s.z+Math.sin(c)*o,u=null;for(let m=0;m<4;m++){let p=m*Math.PI/2,x=n(h,d,p);x&&(!u||x.floorY-x.outY<u.f.floorY-u.f.outY)&&(u={rot:p,f:x})}u&&(this.list.push(new xh(this.list.length,h,d,u.rot,u.f.floorY,u.f.minG,u.f.outY)),r=!0)}}}return this.list}build(t,e){for(let n of this.list)n.build(t,e)}floorAt(t,e){for(let n of this.list)if(t>n.outer.x0&&t<n.outer.x1&&e>n.outer.z0&&e<n.outer.z1&&n.onFloor(t,e))return n.floorY;return NaN}blocks(t,e,n=3){for(let s of this.list)if(t>s.outer.x0-n&&t<s.outer.x1+n&&e>s.outer.z0-n&&e<s.outer.z1+n+2)return!0;return!1}houseOf(t,e){for(let n of this.list)if(n.inside(t,e))return n;return null}near(t,e,n){return this.blocks(t,e,n)}*boxes(t=!0,e=null,n=null,s=20){for(let r of this.list){if(e!==null&&(e<r.outer.x0-s||e>r.outer.x1+s||n<r.outer.z0-s||n>r.outer.z1+s))continue;for(let a of r.walls)yield a;let o=r.closedBox();if(o&&(yield o),t)for(let a of r.furniture)yield a}}collide(t,e,n){let s=!1;for(let r=0;r<2;r++)for(let o of this.boxes(!0,t.x,t.z,4)){if(n>o.y1-.05||n+1.7<o.y0||t.x<o.x0-e||t.x>o.x1+e||t.z<o.z0-e||t.z>o.z1+e)continue;let a=t.x-(o.x0-e),l=o.x1+e-t.x,c=t.z-(o.z0-e),h=o.z1+e-t.z,d=Math.min(a,l,c,h);d===a?t.x=o.x0-e:d===l?t.x=o.x1+e:d===c?t.z=o.z0-e:t.z=o.z1+e,s=!0}return s}rayHit(t,e,n,s){let r=-1;for(let o of this.boxes(!0)){let a=n,l=r>0?r:s,c=[[t.x,e.x,o.x0,o.x1],[t.y,e.y,o.y0,o.y1],[t.z,e.z,o.z0,o.z1]],h=!0;for(let[d,u,m,p]of c){if(Math.abs(u)<1e-9){if(d<m||d>p){h=!1;break}continue}let x=(m-d)/u,f=(p-d)/u;if(x>f&&([x,f]=[f,x]),a=Math.max(a,x),l=Math.min(l,f),a>l){h=!1;break}}h&&(r=a)}return r}segBlocked(t,e){let n={x:e.x-t.x,y:0,z:e.z-t.z},s=Math.hypot(n.x,n.z);if(s<1e-6)return!1;n.x/=s,n.z/=s;for(let r of this.boxes(!1,t.x,t.z,s+2)){let o=0,a=s,l=!0;for(let[c,h,d,u]of[[t.x,n.x,r.x0,r.x1],[t.z,n.z,r.z0,r.z1]]){if(Math.abs(h)<1e-9){if(c<d||c>u){l=!1;break}continue}let m=(d-c)/h,p=(u-c)/h;if(m>p&&([m,p]=[p,m]),o=Math.max(o,m),a=Math.min(a,p),o>a){l=!1;break}}if(l)return!0}return!1}doorNear(t,e=2){let n=null,s=e;for(let r of this.list){let o=r.doorCenter(),a=Math.hypot(o.x-t.x,o.z-t.z);a<s&&Math.abs(t.y-r.floorY)<2&&(s=a,n=r)}return n}doorwayClear(t,e){let n=t.door,s=.3;for(let r of e)if(r.x>n.x0-s&&r.x<n.x1+s&&r.z>n.z0-s&&r.z<n.z1+s)return!1;return!0}update(t,e){let n=e?this.houseOf(e.x,e.z):null;for(let s of this.list)s.update(t,s===n)}nav(t,e){let n=this.houseOf(e.x,e.z),s=this.houseOf(t.x,t.z);if(n===s)return{x:e.x,z:e.z,door:null};let r=s||n,o=s?"in":"out",a=r.doorPoint(o,.9),l=r.doorPoint(o==="out"?"in":"out",1.2),c=Math.hypot(a.x-t.x,a.z-t.z);return r.passable()?c<1?{x:l.x,z:l.z,door:null}:{x:a.x,z:a.z,door:null}:{x:a.x,z:a.z,door:c<1?r:null}}setDoorStrength(t){for(let e of this.list){let n=e.maxHp;e.maxHp=Math.round(Bd*t),e.broken||(e.hp=Math.min(e.maxHp,e.hp+(e.maxHp-n)))}}reset(){for(let t of this.list)t.open=!1,t.locked=!1,t.broken=!1,t.hp=t.maxHp,t.repairT=0,t.angle=0}};var yh=[{id:"dmg",name:"Hollow Points",desc:"+10% bullet damage",max:5,base:120},{id:"mag",name:"Extended Mag",desc:"+2 rounds per magazine",max:4,base:100},{id:"reload",name:"Quick Hands",desc:"10% faster reload",max:4,base:110},{id:"hp",name:"Tough Skin",desc:"+15 max health",max:5,base:130},{id:"speed",name:"Running Shoes",desc:"+5% move speed",max:3,base:150},{id:"door",name:"Steel Hinges",desc:"+50% door strength",max:3,base:140}],Od=(i,t)=>Math.round(i.base*Math.pow(1.6,t)/10)*10,zs=[{id:"hoodie",slot:"top",value:"hoodie",name:"Hoodie",price:150},{id:"vest",slot:"top",value:"vest",name:"Tactical vest",price:400},{id:"cargo",slot:"pants",value:"cargo",name:"Cargo trousers",price:120},{id:"beanie",slot:"hat",value:"beanie",name:"Beanie",price:100},{id:"bandana",slot:"hat",value:"bandana",name:"Bandana",price:120},{id:"helmet",slot:"hat",value:"helmet",name:"Army helmet",price:500},{id:"glasses",slot:"extra",value:"glasses",name:"Glasses",price:80},{id:"scarf",slot:"extra",value:"scarf",name:"Red scarf",price:150}],Mh=[{id:"shotgun",name:"Shotgun",desc:"9 pellets. Brutal up close, weak far away.",price:300},{id:"smg",name:"SMG",desc:"Hold to fire. 32 rounds, fast.",price:600},{id:"rifle",name:"Rifle",desc:"Huge damage, goes through 2 zombies. Right-click to scope.",price:900}],zd=(i,t)=>zs.find(e=>e.slot===i&&e.value===t)||null;function lm(i){i.coins=Number.isFinite(i.coins)?Math.max(0,Math.floor(i.coins)):0,i.upg=i.upg&&typeof i.upg=="object"?i.upg:{};for(let t of yh)i.upg[t.id]=Math.min(t.max,Math.max(0,Math.floor(i.upg[t.id]||0)));return i.owned=Array.isArray(i.owned)?i.owned.filter(t=>zs.some(e=>e.id===t)):[],i.guns=Array.isArray(i.guns)?i.guns.filter(t=>Mh.some(e=>e.id===t)):[],i.guns.includes(i.primary)||(i.primary=null),i}var vh=(i,t,e)=>{let n=zd(t,e);return!n||i.owned.includes(n.id)};function cm(i,t){let e=yh.find(r=>r.id===t);if(!e)return{ok:!1,reason:"unknown"};let n=i.upg[t]||0;if(n>=e.max)return{ok:!1,reason:"max"};let s=Od(e,n);return i.coins<s?{ok:!1,reason:"coins"}:(i.coins-=s,i.upg[t]=n+1,{ok:!0})}function Hd(i,t){let e=zs.find(n=>n.id===t);return e?i.owned.includes(t)?{ok:!1,reason:"owned"}:i.coins<e.price?{ok:!1,reason:"coins"}:(i.coins-=e.price,i.owned.push(t),{ok:!0}):{ok:!1,reason:"unknown"}}function hm(i,t){let e=Mh.find(n=>n.id===t);return e?i.guns.includes(t)?{ok:!1,reason:"owned"}:i.coins<e.price?{ok:!1,reason:"coins"}:(i.coins-=e.price,i.guns.push(t),i.primary=t,{ok:!0}):{ok:!1,reason:"unknown"}}function um(i,t){return t!==null&&!i.guns.includes(t)?!1:(i.primary=t,!0)}function kd(i){let t=e=>i.upg&&i.upg[e]||0;return{dmgMul:1+.1*t("dmg"),magAdd:2*t("mag"),reloadMul:Math.pow(.9,t("reload")),hpAdd:15*t("hp"),speedMul:1+.05*t("speed"),doorMul:1+.5*t("door")}}var dm=(i,t)=>(i.coins||5)+(t?2:0),fm=i=>10*i;var wr=i=>String(i).replace(/[&<>"]/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[t]),Q1=i=>`#${i.toString(16).padStart(6,"0")}`,pm=[{id:"body",name:"Body",keys:["build","skin"]},{id:"hair",name:"Hair & face",keys:["hair","hairColor","face"]},{id:"clothes",name:"Clothes",keys:["top","topColor","pants","pantsColor","shoes"]},{id:"gear",name:"Gear",keys:["hat","extra"]}],bh=class{constructor(t,e){this.root=t,this.ctx=e,this.tab="body",this.draft=null,t.addEventListener("click",n=>this.click(n))}open(){this.draft={...this.ctx.save.avatar},this.render()}unowned(){return zs.filter(t=>this.draft[t.slot]===t.value&&!this.ctx.save.owned.includes(t.id))}render(){let t=this.ctx.save,e=pm.find(o=>o.id===this.tab),n=`<div class="tabs">${pm.map(o=>`<button data-tab="${o.id}" class="${o.id===this.tab?"on":""}">${o.name}</button>`).join("")}</div><div class="opts">`;for(let o of e.keys){let a=qi[o];n+=`<div class="optRow"><div class="optLbl">${a.label}</div><div class="chips">`,a.colors?n+=a.colors.map((l,c)=>`<button class="sw${this.draft[o]===c?" on":""}" data-k="${o}" data-v="${c}" style="background:${Q1(l)}" aria-label="${a.label} ${c+1}"></button>`).join(""):n+=a.options.map(l=>{let c=!vh(t,o,l.id),h=zd(o,l.id);return`<button class="chip${this.draft[o]===l.id?" on":""}${c?" lock":""}" data-k="${o}" data-v="${l.id}">${wr(l.name)}${c?` <i>&#128274; ${h.price}</i>`:""}</button>`}).join(""),n+="</div></div>"}n+="</div>";let s=this.unowned(),r=s.reduce((o,a)=>o+a.price,0);n+=s.length?`<div class="buyBar">Trying on: ${s.map(o=>wr(o.name)).join(", ")}<button class="btn small" data-act="buyAll" ${t.coins<r?"disabled":""}>Buy &middot; <span class="coin"></span>${r}</button></div>`:"",n+='<div class="row"><button class="btn grey small" data-act="random">Random</button><button class="btn small" data-act="done">Done</button></div>',this.root.innerHTML=n}click(t){let e=t.target.closest("button");if(!e||!this.draft)return;let n=this.ctx.save,s=this.ctx.sfx;if(e.dataset.tab){this.tab=e.dataset.tab,s.repair(),this.render();return}if(e.dataset.k){let o=e.dataset.k,a=qi[o].colors?+e.dataset.v:e.dataset.v;this.draft[o]=a,s.repair(),this.ctx.onPreview(this.draft),this.render();return}let r=e.dataset.act;if(r==="random"&&(this.draft=yr(H0()),s.repair(),this.ctx.onPreview(this.draft),this.render()),r==="buyAll"){for(let o of this.unowned())if(!Hd(n,o.id).ok){s.deny(),this.ctx.toast("Not enough coins"),this.render();return}s.buy(),this.ctx.toast("Bought! Looking sharp."),this.ctx.onSave(),this.render()}if(r==="done"){for(let o of this.unowned())this.draft[o.slot]=n.avatar[o.slot];n.avatar=yr(this.draft),this.ctx.onPreview(n.avatar),this.ctx.onSave(),this.ctx.onClose()}}cancel(){this.draft&&this.ctx.onPreview(this.ctx.save.avatar),this.draft=null}},Sh=class{constructor(t,e){this.root=t,this.ctx=e,this.tab="upgrades",t.addEventListener("click",n=>this.click(n))}open(){this.render()}render(){let t=this.ctx.save,e=(s,r)=>`<button data-tab="${s}" class="${this.tab===s?"on":""}">${r}</button>`,n=`<div class="tabs">${e("upgrades","Upgrades")}${e("guns","Guns")}${e("outfits","Outfits")}</div><div class="shopList">`;if(this.tab==="guns"){n+=`<div class="item"><div class="iTxt"><b>Pistol</b><span>Always carried. Endless ammo.</span></div><button class="btn small ${t.primary?"":"grey"}" data-equip="" ${t.primary?"":"disabled"}>${t.primary?"Pistol only":"Equipped"}</button></div>`;for(let s of Mh){let r=t.guns.includes(s.id),o=t.primary===s.id;n+=`<div class="item"><div class="iTxt"><b>${wr(s.name)}</b><span>${wr(s.desc)}</span></div>
          ${r?`<button class="btn small ${o?"grey":""}" data-equip="${s.id}" ${o?"disabled":""}>${o?"Equipped":"Equip"}</button>`:`<button class="btn small" data-gun="${s.id}" ${t.coins<s.price?"disabled":""}><span class="coin"></span>${s.price}</button>`}</div>`}n+='<div class="iTxt" style="padding:0 1vh"><span>Supply drops can also hand you any gun for one run.</span></div>'}else if(this.tab==="upgrades")for(let s of yh){let r=t.upg[s.id]||0,o=r>=s.max,a=Od(s,r);n+=`<div class="item"><div class="iTxt"><b>${wr(s.name)}</b><span>${wr(s.desc)}</span><div class="pips">${Array.from({length:s.max},(l,c)=>`<i class="${c<r?"on":""}"></i>`).join("")}</div></div>
          <button class="btn small" data-up="${s.id}" ${o||t.coins<a?"disabled":""}>${o?"Max":`<span class="coin"></span>${a}`}</button></div>`}else for(let s of zs){let r=t.owned.includes(s.id),o=t.avatar[s.slot]===s.value;n+=`<div class="item"><div class="iTxt"><b>${wr(s.name)}</b><span>${{top:"Top",pants:"Trousers",hat:"Hat",extra:"Extra"}[s.slot]}</span></div>
          ${r?`<button class="btn small ${o?"grey":""}" data-wear="${s.id}" ${o?"disabled":""}>${o?"Wearing":"Wear"}</button>`:`<button class="btn small" data-buy="${s.id}" ${t.coins<s.price?"disabled":""}><span class="coin"></span>${s.price}</button>`}</div>`}n+='</div><div class="row"><button class="btn grey small" data-act="back">Back</button></div>',this.root.innerHTML=n}click(t){let e=t.target.closest("button");if(!e)return;let n=this.ctx.save,s=this.ctx.sfx;if(e.dataset.tab){this.tab=e.dataset.tab,s.repair(),this.render();return}if(e.dataset.up){cm(n,e.dataset.up).ok?(s.buy(),this.ctx.onSave()):s.deny(),this.render();return}if(e.dataset.buy){if(Hd(n,e.dataset.buy).ok){s.buy();let o=zs.find(a=>a.id===e.dataset.buy);this.ctx.onWear(o.slot,o.value),this.ctx.toast(`${o.name} bought and worn`),this.ctx.onSave()}else s.deny();this.render();return}if(e.dataset.gun){hm(n,e.dataset.gun).ok?(s.buy(),this.ctx.toast("Unlocked and equipped"),this.ctx.onSave()):s.deny(),this.render();return}if(e.dataset.equip!==void 0){um(n,e.dataset.equip||null),s.repair(),this.ctx.onSave(),this.render();return}if(e.dataset.wear){let r=zs.find(o=>o.id===e.dataset.wear);this.ctx.onWear(r.slot,r.value),s.repair(),this.ctx.onSave(),this.render();return}e.dataset.act==="back"&&this.ctx.onClose()}};var Dt=i=>document.getElementById(i),qe=new URLSearchParams(location.search),Hs=qe.has("debug"),Xs=Hs&&qe.has("demo"),tb=()=>new Promise(i=>requestAnimationFrame(()=>i())),Qn,Fe,Te,_i,qd,za,Ua,Yd,xs,Ze,Se,Mm=[],vm=[],Gd=0,et,De,on,Vs,Ot,$d,Fa,Rr,Di,Ws,Wa,qn=Dd(),bo=[],Ee="loading",ka="home",Ba=0,Ga=0,We=[],at={wave:0,W:null,queue:[],phase:"break",toSpawn:0,maxAlive:0,spawnT:0,breakT:0,cardT:0,kills:0,shots:0,hits:0,coins:0,speedBase:1,burnT:0,grenades:1},_e={},rn=0,Vd=0,wh=0,vo=!1,Tr=!1,Ah=!1,Th=0,zn={},Ih=62,mm=5,Li={x:Qe.x,z:Qe.z,yaw:0},$i={spin:0,drag:null};async function eb(){let i=Dt("loadFill"),t=o=>{i.style.width=`${Math.round(o*100)}%`};t(.02),await pn.init(),pn.loadingStart(),_e=pn.load(),_e.best=_e.best||0,_e.kills=_e.kills||0,lm(_e),_e.avatar=yr(_e.avatar);for(let o of Object.keys(_e.avatar))vh(_e,o,_e.avatar[o])||(_e.avatar[o]=yr({})[o]);let e=pn.device!=="desktop"||qe.has("lowq");e?(Fn.trees=.5,Fn.shadows=!1,Fn.far=300):Fn.trees=.8,document.body.classList.toggle("touch",pn.device!=="desktop"),Qn=new Vc({antialias:!e,powerPreference:"high-performance"}),Qn.setPixelRatio(Math.min(window.devicePixelRatio||1,e?1.25:1.5)),Qn.setSize(window.innerWidth,window.innerHeight),Qn.toneMapping=pa,Qn.toneMappingExposure=1.08,Qn.shadowMap.enabled=Fn.shadows,Qn.shadowMap.type=rr,Dt("game").appendChild(Qn.domElement),Te=new vn(Ih,window.innerWidth/window.innerHeight,.1,2600),nb(),g0();let n=[()=>{xs=new Zc(yd)},()=>{za=F0(Fe,{})},()=>{let o=P0(xs,{});vm=o.children,Fe.add(o)},()=>{Ze=new Qc(xs),Se=new _h,Se.plan(Ze,xs),Ze.setHouses(Se),Se.build(Fe,Ze)},()=>{Ua=L0(xs,Fe),D0(xs,Fe,xs.sOf(0,160)),Yd=U0(xs,Fe)},()=>{Mm=N0(xs,Fe,{block:(o,a)=>Se.blocks(o,a)})},()=>{Vs=new mh(Ze,Dt("mini"),Dt("mapFull"),Se)}];for(let o=0;o<n.length;o++)await n[o](),t(.05+.95*(o+1)/n.length),await tb();let s=Se.list[0];if(s){let o=s.doorPoint("out",2.4),a=s.doorCenter();Li.x=o.x,Li.z=o.z,Li.yaw=Math.atan2(o.x-a.x,o.z-a.z)}on=new ph(Fe),Rr=new lh(Fe),Di=new fh({scene:Fe,sun:_i,hemi:qd,sky:za,renderer:Qn,camera:Te,far:Fn.far}),et=new ih(Fe,Ze,Se,_e.avatar),De=new Da(kd(_e)),Ws=new hh(Fe),Wa=new uh(Fe),Rr.onRock=o=>{on.burst(o,10,9075296,{speed:3,life:.6,size:.2,grow:1});let a=o.distanceTo(et.pos);a<40&&(Ot.rock(.4*(1-a/40)),rn=Math.max(rn,.4*(1-a/15)))},Ot=new gh,Ot.setPlatformMuted(pn.muted()),pn.onSettings(o=>{o&&"muteAudio"in o&&Ot.setPlatformMuted(!!o.muteAudio)});let r=()=>pn.save(_e);if($d=new bh(Dt("panelAvatar"),{save:_e,sfx:Ot,onPreview:o=>et.setAvatar(o),onSave:()=>{r(),Rh()},onClose:()=>Zi("home"),toast:Tn}),Fa=new Sh(Dt("panelShop"),{save:_e,sfx:Ot,onSave:()=>{r(),Rh()},onWear:(o,a)=>{_e.avatar[o]=a,et.setAvatar(_e.avatar)},onClose:()=>Zi("home"),toast:Tn}),Tb(),window.addEventListener("resize",ym),ym(),Dt("loading").classList.add("hidden"),pn.loadingStop(),bm(),Hs&&qe.has("panel")&&Zi(qe.get("panel")),Hs&&qe.has("tab")&&Fa&&(Fa.tab=qe.get("tab"),Fa.render()),Hs&&qe.has("lineup")&&Mb(),Hs&&qe.has("inside")&&vb(),Hs&&qe.has("cards")&&(Ar(),at.wave=4,at.W=Id(4),et.hp=40,wm()),Xs){Ar();let o=+qe.get("prewarm")||0;for(let a=0;a<o*30&&(Ee==="play"||Ee==="cards");a++)Ee==="cards"&&Ch(Math.floor(Math.random()*bo.length)),Gs(1/30);console.log(`[demo] prewarmed ${o}s: wave ${at.wave} kills ${at.kills} alive ${We.filter(a=>a.alive).length} hp ${Math.ceil(et.hp)} shots ${at.shots} hits ${at.hits}`)}console.log(`[houses] ${Se.list.length} built: ${Se.list.map(o=>`#${o.id+1} (${o.cx.toFixed(0)}, ${o.cz.toFixed(0)}) floor ${o.floorY.toFixed(1)}`).join(", ")}`),Ga=performance.now(),requestAnimationFrame(Pi)}function nb(){if(Fe=new Go,Fe.fog=new ko(13625074,45,Math.min(Fn.far,300)),qd=new aa(15135999,5205560,1.75),Fe.add(qd),_i=new da(16773334,2.9),_i.position.set(55,100,35),Fn.shadows){_i.castShadow=!0,_i.shadow.mapSize.set(2048,2048);let i=_i.shadow.camera;i.left=-45,i.right=45,i.top=45,i.bottom=-45,i.near=1,i.far=320,_i.shadow.bias=-6e-4,_i.shadow.normalBias=.06}Fe.add(_i),Fe.add(_i.target)}function Xa(i){for(let t of["title","pause","dead","cards"])Dt(t).classList.toggle("hidden",t!==i);document.body.classList.toggle("playing",i===null)}function Rh(){for(let i of document.querySelectorAll(".coinVal"))i.textContent=_e.coins}function bm(){Ee="title";for(let i of We)i.dispose();We=[],on&&on.clear(),Rr.clear(),Se.reset(),Di.set(!1,!0),Ia.speed=1,Ws.clear(),Wa.clear(),Dt("bossBar").classList.add("hidden"),et.setGun(_e.primary||"pistol"),et.pos.set(Li.x,Ze.height(Li.x,Li.z),Li.z),et.yaw=Li.yaw,et.rig.root.visible=!0,Dt("bestT").textContent=_e.best?`Best: wave ${_e.best} \xB7 ${_e.kills} zombies defeated`:"Fight off waves of the dead. Lock yourself in a safehouse when it gets bad.",Rh(),Va(),Zi("home"),Xa("title")}function Zi(i){ka==="avatar"&&i!=="avatar"&&$d.cancel(),ka=i;for(let t of["home","avatar","shop","how"])Dt(`panel${t[0].toUpperCase()}${t.slice(1)}`).classList.toggle("hidden",t!==i);Dt("title").classList.toggle("editing",i==="avatar"),i==="avatar"&&$d.open(),i==="shop"&&Fa.open(),Rh()}function Ar(){Ot.init();for(let t of We)t.dispose();We=[],on.clear(),Rr.clear(),Ws.clear(),Wa.clear(),qn=Dd(),De=new Da(null,_e.primary),Sm();for(let t of De.slots)t&&(t.ammo=t.G.mag);et.setGun(De.w.id),Se.reset(),et.spawn(Li.x,Li.z,Li.yaw),et.rig.root.visible=!0,Object.assign(at,{wave:0,W:null,queue:[],phase:"break",toSpawn:0,maxAlive:0,spawnT:0,breakT:2.5,cardT:0,kills:0,shots:0,hits:0,coins:0,burnT:0,grenades:1});let i=Hs?Math.max(1,+qe.get("wave")||1):1;at.wave=i-1,Di.set(Pa(i),!0),Ia.speed=1,Am(),Te.fov=Ih,Te.updateProjectionMatrix(),Ee="play",Xa(null),Lh(),_s("Survive the outbreak!","The cabin behind you is a safehouse: E door \xB7 L lock",3),pn.gameplayStart()}function Sm(){let i=kd(_e),t=qn;De.apply({dmgMul:i.dmgMul*t.dmgMul,magAdd:i.magAdd+t.magAdd,reloadMul:i.reloadMul*t.reloadMul,rateMul:t.rateMul,headAdd:t.headAdd,pierce:t.pierce}),et.maxHp=100+i.hpAdd+t.hpAdd,et.hp=Math.min(et.hp,et.maxHp),at.speedBase=i.speedMul*t.speedMul,Se.setDoorStrength(i.doorMul*t.doorMul)}var Zd=()=>qn.adrenaline&&et.hp>0&&et.hp<et.maxHp*.35;function Wd(){Ee==="play"&&(Ee="pause",Tr=!1,Va(),Xa("pause"),Ot.suspend(!0),pn.gameplayStop())}function gm(){Ee==="pause"&&(Ee="play",Xa(null),Ot.suspend(!1),Lh(),Ga=performance.now(),pn.gameplayStart())}function Em(){Ee="dead",Tr=!1,Va(),pn.gameplayStop();let i=Math.max(1,at.wave),t=i>_e.best;_e.best=Math.max(_e.best,i),_e.kills+=at.kills,pn.save(_e),Dt("deadWave").textContent=`Wave ${i}`,Dt("deadStats").textContent=`${at.kills} zombies defeated \xB7 accuracy ${at.shots?Math.round(100*at.hits/at.shots):0}%`,Dt("deadCoins").innerHTML=`<span class="coin"></span> +${at.coins} coins \xB7 spend them in the Shop`,Dt("deadBest").textContent=t?"New best!":`Best: wave ${_e.best}`;let e=Object.values(qn.picks).reduce((n,s)=>n+s,0);Dt("deadStats").textContent+=` \xB7 ${e} upgrade card${e===1?"":"s"}`,document.pointerLockElement&&document.exitPointerLock(),setTimeout(()=>{Ee==="dead"&&Xa("dead")},900)}function Xd(){pn.gameplayStop(),bm()}var Ha=0;function _s(i,t="",e=2){Dt("bannerT").textContent=i,Dt("bannerS").textContent=t,Dt("banner").classList.add("show"),Ha=e}function Tn(i,t=1.8){let e=Dt("toast");e.textContent=i,e.classList.add("show"),Th=t}function ib(i){let t=Id(i);at.wave=i,at.W=t,at.queue=t.queue.slice(),at.toSpawn=at.queue.length,at.phase="fight",at.maxAlive=Math.min(t.maxAlive,pn.device==="desktop"?40:20),at.spawnT=.5,Ia.speed=t.night?1.15:1,Di.set(t.night),Ot.wave();let e=t.intro&&Er[t.intro],n=`Wave ${i}${t.horde?" \xB7 Horde!":t.boss?" \xB7 BOSS":""}`;t.boss?(_s(n,`${Er.boss.name} rises. ${Er.boss.tip}`,4),Ot.roar(.5)):e?_s(n,`New zombie: ${e.name}. ${e.tip}`,3.6):_s(n,i===1?"WASD move \xB7 mouse aim \xB7 click shoot \xB7 R reload \xB7 M map":`${at.toSpawn} zombies incoming${t.night?" \xB7 night: they are faster":""}`,2.4)}function sb(i){if(at.phase==="break"){at.breakT-=i,at.breakT<=0&&ib(at.wave+1);return}if(at.phase==="cleared"){at.cardT-=i,at.cardT<=0&&wm();return}let t=We.filter(e=>e.alive).length;if(at.queue.length){if(at.spawnT-=i,at.spawnT<=0&&t<at.maxAlive){let e=at.queue[0],n=Te.getWorldDirection(new P),s=j0(Ze,et,n,e==="runner"?40:e==="boss"?24:30,e==="runner"?66:e==="boss"?40:58,Se);if(s){let r=new Sr(e,Fe,{hpMul:at.W.hpMul});r.place(s.x,s.z,Ze),We.push(r),at.queue.shift()}at.spawnT=at.W.spawnGap*(.6+Math.random()*.8)}at.toSpawn=at.queue.length}else if(t===0&&!We.length){at.phase="cleared",at.cardT=1.5;let e=Math.round(fm(at.wave)*(at.W.night?1.5:1)*qn.coinMul);_e.coins+=e,at.coins+=e,pn.save(_e),Ot.coin(),_s(`Wave ${at.wave} cleared!`,`+${e} coins${at.W.night?" (night bonus)":""}`,2)}}function wm(){if(bo=em(qn,{hurt:1-et.hp/et.maxHp}),!bo.length){Tm();return}Ee="cards",Tr=!1,vo=!1,document.pointerLockElement&&document.exitPointerLock(),Dt("cardsT").textContent=`Wave ${at.wave} cleared!`,Dt("cardRow").innerHTML=bo.map((i,t)=>{let e=qn.picks[i.id]||0;return`<button class="ucard ${i.rarity}" data-i="${t}"><span class="rar">${dh[i.rarity].name}</span><span class="ico">${i.icon}</span><b>${i.name}</b><span class="desc">${i.desc}</span><span class="lvl">${i.max<99?`${e} / ${i.max}`:""}</span><kbd>${t+1}</kbd></button>`}).join(""),Dt("cards").classList.remove("hidden"),Dt("banner").classList.remove("show"),Ha=0,Ot.card(0)}function Ch(i){let t=bo[i];if(Ee!=="cards"||!t)return;let e=0,n=!1;if(nm(qn,t,{heal:s=>{e+=s},healFull:()=>{e=1e9},doors:()=>{n=!0}}),Sm(),et.hp=Math.min(et.maxHp,et.hp+e),n)for(let s of Se.list)s.broken=!1,s.hp=s.maxHp;Ot.card(["common","rare","epic"].indexOf(t.rarity)+1),Tn(`${t.icon} ${t.name}`,1.6),Dt("cards").classList.add("hidden"),Am(),Ee="play",Ga=performance.now(),Lh(),Tm()}function Tm(){at.phase="break",at.breakT=6,ab();let i=Pa(at.wave+1),t=at.W&&at.W.night;i&&!t?(Di.set(!0),Ot.night(),_s("Night is falling","Zombies are faster in the dark, but pay 50% more. Find a safehouse?",3)):!i&&t&&(Di.set(!1),Ot.dawn(),_s("Dawn","You survived the night",2.2))}function Am(){Dt("picks").innerHTML=Object.entries(qn.picks).map(([i,t])=>{let e=rb(i);return`<span title="${e.name}">${e.icon}${t>1?`<small>${t}</small>`:""}</span>`}).join("")}var rb=i=>Ld.find(t=>t.id===i),xm=new P,Jd=new P,Oa=new P;function ob(){et.muzzleWorld(xm);let i=De.w,t=i.fire({cam:Te,ground:Ze,zombies:We,muzzle:xm,fx:on,sfx:Ot,houses:Se});if(!t)return;at.shots++,et.recoil=1,et.pitch=Math.min(1.2,et.pitch+i.G.kick),rn=Math.max(rn,i.G.pellets>1||i.id==="rifle"?.35:.15);let e=Zd()?1.35:1,n=new Map;for(let s of t){let r=n.get(s.z);r?(r.dmg+=s.dmg,r.head=r.head||s.head):n.set(s.z,{...s})}for(let s of n.values()){at.hits++,s.dmg*=e;let r=s.z.damage(s.dmg,s.dir);on.burst(s.point,s.head?12:7,4865328,{speed:3.5,life:.5,size:.1,dir:s.dir,jitter:.3}),gb(s.point,Math.round(s.dmg),s.head,r),r?(Kd(s.z,s.head),Ot.splat(),_m("kill"),qn.shock&&s.head&&ub(s.z)):(Ot.hit(s.head),_m(s.head?"head":"body"))}}function Kd(i,t){at.kills++;let e=Math.round(dm(i.T,t)*qn.coinMul*(at.W&&at.W.night?1.5:1));_e.coins+=e,at.coins+=e,qn.lifesteal&&et.hp>0&&(et.hp=Math.min(et.maxHp,et.hp+qn.lifesteal));let n=Math.random(),s=i.pos.x,r=i.pos.z,o=a=>Ws.spawn(a,s+(Math.random()-.5)*2.5,r+(Math.random()-.5)*2.5,Ze);if(i.T.boss){for(let a of["med","med","ammo","ammo","grenade","grenade","grenade"])o(a);Ot.bossDown(),rn=1.4,on.burst(i.center(new P),50,14174975,{speed:8,life:.9,size:.25,up:2}),_s(`${i.T.name} is down!`,`+${e} coins`,3.5)}else i.T.doorDmg||n<.06?o("med"):n<.14&&De.primary?o("ammo"):n<.18&&o("grenade")}function ab(){for(let i=0;i<40;i++){let t=Math.random()*Math.PI*2,e=20+Math.random()*18,n=et.pos.x+Math.sin(t)*e,s=et.pos.z+Math.cos(t)*e;if(!Ze.dry(n,s)||Se.near(n,s,3))continue;let r=rm.filter(o=>!De.primary||De.primary.id!==o);return Ws.spawn("crate",n,s,Ze,{gun:r[Math.floor(Math.random()*r.length)],grenades:2}),Ot.flare(),Tn("Supply drop incoming! Follow the beam",2.5),!0}return!1}function lb(i){if(Ee!=="play")return!1;if(i.kind==="med")return et.hp>=et.maxHp?!1:(et.hp=Math.min(et.maxHp,et.hp+35),Ot.heal(),Tn("+35 health",1),!0);if(i.kind==="ammo"){let t=De.primary;return!t||!t.addAmmo(Math.ceil(t.G.reserve*.4))?!1:(Ot.pickup(),Tn(`${t.G.name} ammo`,1),!0)}if(i.kind==="grenade")return at.grenades>=mm?!1:(at.grenades++,Ot.pickup(),Tn("+1 grenade (G to throw)",1.2),!0);if(i.kind==="crate"){let t=De.give(i.gun);return et.setGun(De.w.id),at.grenades=Math.min(mm,at.grenades+i.grenades),Ot.buy(),on.burst(new P(i.x,i.y+.6,i.z),16,16769898,{speed:4,life:.5,size:.1}),Tn(t==="new"?`${Na[i.gun].name}! (1/2 or Q to switch) +${i.grenades} grenades`:`${Na[i.gun].name} ammo refilled +${i.grenades} grenades`,2.6),!0}return!1}function cb(i){Math.hypot(i.x-et.pos.x,i.z-et.pos.z)<60&&Ot.crate(),on.burst(new P(i.x,i.y+.2,i.z),14,12098154,{speed:3,life:.6,size:.18})}function hb(){if(at.grenades<=0){Ot.deny(),Tn("No grenades",.9);return}at.grenades--;let i=Te.getWorldDirection(new P),t=new P(et.pos.x+i.x*.6,et.pos.y+1.6,et.pos.z+i.z*.6);Wa.throw(t,i),Ot.pin()}function Eh(i){(i==="swap"?De.swap():De.select(i))&&(et.setGun(De.w.id),Ot.swap())}function ub(i){let t=i.center(new P);on.burst(t,24,10148095,{speed:7,life:.4,size:.12,up:.4});for(let e of We){if(e===i||!e.alive||e.rise>0)continue;let n=e.pos.x-i.pos.x,s=e.pos.z-i.pos.z,r=Math.hypot(n,s);if(r<3.5&&r>.001){let o=new P(n/r,0,s/r);e.knock.addScaledVector(o,7*e.T.knock),e.damage(30,null)&&Kd(e,!1)}}}function db(i){Rm(i.center(new P),i.T.explode,i)}var fb={radius:5,dmg:30,zdmg:260,door:120};function Rm(i,t,e=null){let n={pos:new P(i.x,i.y,i.z)};on.burst(i,40,16756800,{speed:9,life:.55,size:.24,up:2}),on.burst(i,24,13164608,{speed:4,life:1,size:.35,grow:1.6,grav:-1}),on.smoke(i,6974010);let s=Math.hypot(n.pos.x-et.pos.x,n.pos.z-et.pos.z);Ot.explode(Math.max(.15,1-s/60)),rn=Math.max(rn,1.2*Math.max(0,1-s/25)),Ee==="play"&&s<t.radius&&!Se.segBlocked(n.pos,et.pos)&&Ph(e,t.dmg*(1-.6*s/t.radius));for(let r of We){if(r===e||!r.alive||r.rise>.5)continue;let o=r.pos.x-n.pos.x,a=r.pos.z-n.pos.z,l=Math.hypot(o,a);if(l>=t.radius||Se.segBlocked(n.pos,r.pos))continue;let c=new P(o/(l||1),0,a/(l||1));r.knock.addScaledVector(c,6*(1-l/t.radius)*r.T.knock),r.damage(t.zdmg*(1-.5*l/t.radius),null)&&Kd(r,!1)}for(let r of Se.list){let o=r.doorCenter();!r.open&&!r.broken&&Math.hypot(o.x-n.pos.x,o.z-n.pos.z)<t.radius&&Cm(r,r.hitDoor(t.door),"hit")}}var pb={spit:(i,t,e)=>{Rr.launch(t,e,i.T.ranged.dmg);let n=i.pos.distanceTo(et.pos);n<35&&Ot.spit(.3*(1-n/35))},explode:i=>db(i),roar:i=>{let t=i.pos.distanceTo(et.pos);t<45&&(Ot.roar(.45*(1-t/45)),rn=Math.max(rn,.25*(1-t/45)))},phase:(i,t)=>{Ot.roar(.6),rn=Math.max(rn,.6),_s(t===2?"It is throwing rocks!":"It is enraged!",t===2?"And it calls more dead out of the ground":"Faster, and it charges",2.4)},windup:i=>{let t=i.pos.distanceTo(et.pos);Ot.windup(Math.max(.1,.5*(1-t/40)))},slam:i=>{let t=i.T.slam,e=Math.hypot(i.pos.x-et.pos.x,i.pos.z-et.pos.z);Ot.slam(Math.max(.2,1-e/60)),rn=Math.max(rn,1.4*Math.max(0,1-e/22));for(let n=0;n<24;n++){let s=n/24*Math.PI*2;on.burst(new P(i.pos.x+Math.sin(s)*2.2,i.pos.y+.2,i.pos.z+Math.cos(s)*2.2),2,9075290,{speed:7,life:.5,size:.2,up:.5,dir:new P(Math.sin(s),.2,Math.cos(s))})}Ee==="play"&&e<t.radius&&et.onGround&&Ph(i,t.dmg*(1-.5*e/t.radius))},rock:(i,t,e)=>{Rr.launch(t,et,e,"rock");let n=i.pos.distanceTo(et.pos);Ot.rock(Math.max(.15,.5*(1-n/50)))},summon:(i,t)=>{for(let e=0;e<t;e++){let n=Math.random()*Math.PI*2,s=5+Math.random()*7,r=i.pos.x+Math.sin(n)*s,o=i.pos.z+Math.cos(n)*s;if(!Ze.dry(r,o)||Se.near(r,o,2))continue;let a=new Sr(Math.random()<.25?"runner":"walker",Fe,{hpMul:at.W?at.W.hpMul:1});a.place(r,o,Ze),We.push(a)}Ot.roar(.5)}};function mb(i,t){Ee==="play"&&(t?(et.damage(i),at.burnT-=1/60,at.burnT<=0&&(at.burnT=.35,Ot.sizzle(),Dt("hurt").classList.remove("on"),Dt("hurt").offsetWidth,Dt("hurt").classList.add("on")),et.hp<=0&&Em()):(Ot.splash(.35),Ph(null,i)))}function _m(i){let t=Dt("hitmark");t.className=`show ${i}`,wh=.15}function gb(i,t,e,n){if(Oa.copy(i).project(Te),Oa.z>1)return;let s=document.createElement("div");s.className=`dmg${e?" head":""}${n?" kill":""}`,s.textContent=t,s.style.left=`${(Oa.x*.5+.5)*100}%`,s.style.top=`${(-Oa.y*.5+.5)*100}%`,Dt("dmgLayer").appendChild(s),setTimeout(()=>s.remove(),700)}function Ph(i,t){Ee==="play"&&(et.damage(t),Ot.hurt(),rn=.5,Dt("hurt").classList.remove("on"),Dt("hurt").offsetWidth,Dt("hurt").classList.add("on"),et.hp<=0&&Em())}function Cm(i,t,e){let n=i.doorCenter(),s=Math.hypot(n.x-et.pos.x,n.z-et.pos.z),r=s<30;e==="open"&&r&&(Ot.door(!0),Se.houseOf(et.pos.x,et.pos.z)===i&&Tn("They opened the door! Lock it with L")),e==="hit"&&r&&(Ot.thud(.6*(1-s/30)),t||(rn=Math.max(rn,.12))),t&&r&&(Ot.breakDoor(),Tn("The door broke! Hold E at the door to repair it",2.6))}function Im(){let i=[et.pos];for(let t of We)t.alive&&i.push(t.pos);return i}function xb(){let i=Se.doorNear(et.pos);if(!(!i||i.broken)){if(i.locked){Ot.deny(),Tn("Locked. Press L to unlock");return}if(i.open&&!Se.doorwayClear(i,Im())){Ot.deny(),Tn("Something is in the doorway");return}i.open=!i.open,Ot.door(i.open)}}function _b(){let i=Se.doorNear(et.pos);if(i){if(i.broken){Ot.deny(),Tn("The door is broken. Hold E to repair it");return}if(i.open){if(!Se.doorwayClear(i,Im())){Ot.deny(),Tn("Something is in the doorway");return}i.open=!1,Ot.door(!1)}i.locked=!i.locked,Ot.lock(i.locked),Tn(i.locked?"Door locked":"Door unlocked",1.2)}}function yb(i){let t=Se.doorNear(et.pos),e=Dt("prompt");if(!t){e.classList.remove("show");return}let n;t.broken?(zn.KeyE?(Math.floor(t.repairT*6)!==Math.floor((t.repairT+i)*6)&&Ot.repair(),t.repairStep(i)&&(Ot.door(!1),Tn("Door repaired"))):t.repairT=Math.max(0,t.repairT-i*2),n=`<b>Door broken</b> \xB7 hold <kbd>E</kbd> to repair <span class="bar"><i style="width:${t.repairT/2.5*100}%"></i></span>`):t.locked?n="<b>&#128274; Locked</b> \xB7 <kbd>L</kbd> unlock":n=`<kbd>E</kbd> ${t.open?"close":"open"} door \xB7 <kbd>L</kbd> lock`,!t.broken&&t.hp<t.maxHp&&(n+=` <span class="bar door"><i style="width:${t.hp/t.maxHp*100}%"></i></span>`),e.innerHTML=n,e.classList.add("show")}function Mb(){Ar(),at.breakT=1e9,et.maxHp=et.hp=1e9;let i=+qe.get("lineup")>1?+qe.get("lineup"):8,t=Math.sin(et.yaw),e=Math.cos(et.yaw),n=-e,s=t;for(let l=0;l<i;l++){let c=(l-(i-1)/2)*1.25,h=6+Math.abs(c)*.15,d=qe.get("kind")==="all"?oh[l%oh.length]:qe.get("kind")||"walker",u=new Sr(d,Fe);Fe.remove(u.rig.root),u.rig=ah(l,Er[d].scale,d),u.size=u.baseSize=Er[d].scale,Fe.add(u.rig.root),u.place(et.pos.x+t*h+n*c,et.pos.z+e*h+s*c,Ze),u.rise=0,u.T={...u.T,speed:1e-4,reach:0,dmg:0,charge:null,ranged:null,explode:null},We.push(u)}let r=new P(et.pos.x+t*6,0,et.pos.z+e*6),o=+qe.get("near")||3.2,a=+qe.get("off")||0;ks={pos:new P(r.x-t*o+n*a,0,r.z-e*o+s*a),at:new P(r.x+n*a,0,r.z+s*a)},ks.pos.y=Ze.height(ks.pos.x,ks.pos.z)+1.5,ks.at.y=Ze.height(r.x,r.z)+1.2,et.rig.root.visible=!1,Dt("hud").style.display="none";for(let l=0;l<20;l++)Gs(1/30)}function vb(){Ar(),at.breakT=1e9,et.maxHp=et.hp=1e9;let i=Se.list[0];if(!i)return;let t=i.doorPoint("in",+qe.get("inside")||2.2),e=i.doorCenter();et.spawn(t.x,t.z,Math.atan2(e.x-t.x,e.z-t.z)),qe.has("locked")&&(i.locked=!0),qe.has("open")&&(i.open=!0);let n=+qe.get("z")||0,s=i.doorPoint("out",4);for(let r=0;r<n;r++){let o=new Sr("walker",Fe);o.place(s.x+(r%3-1)*1.2,s.z+Math.floor(r/3)*1.2,Ze),o.rise=0,We.push(o)}if(qe.has("outside")){let r=i.doorPoint("out",+qe.get("outside")||6);et.spawn(r.x,r.z,Math.atan2(e.x-r.x,e.z-r.z))}for(let r=0;r<(+qe.get("t")||1)*30;r++)Gs(1/30);console.log(`[inside] door open ${i.open} locked ${i.locked} broken ${i.broken} hp ${i.hp} zombies inside ${We.filter(r=>i.inside(r.pos.x,r.pos.z)).length}`)}var ks=null;function bb(i){let t=null,e=1e9;for(let r of We){if(!r.alive||r.rise>.5)continue;let o=r.pos.distanceTo(et.pos);o<e&&(e=o,t=r)}if(i.mx=0,i.mz=0,!t){et.yaw+=.01;return}B0(et,Te,t.center(Jd)),Te.updateMatrixWorld();let n=Te.getWorldDirection(Oa),s=t.hitTest(Te.position,n,200);e<6&&(i.mz=-1),s&&Ze.ray(Te.position,n,3.2,s.t)<0&&Se.rayHit(Te.position,n,3.2,s.t)<0&&e<60&&(Ah=!0)}function Pi(i){requestAnimationFrame(Pi);let t=Math.min(.05,(i-Ga)/1e3);if(Ga=i,Ba+=t,Ee==="play"||Ee==="dead"){let e=Xs?Math.max(1,+qe.get("sim")||1):1;for(let n=0;n<e;n++)Gs(t)}else Ee==="title"&&Sb(t);Xs&&Ee==="cards"&&Ch(Math.floor(Math.random()*bo.length)),Di&&Di.update(t),za&&(za.sky.position.set(Te.position.x,0,Te.position.z),za.clouds.position.x=Math.sin(Ba*.01)*40),Yd&&Yd.update(Ba,t,Te.position),Ua&&(Ua.waves(Ba),Ua.tex&&(Ua.tex.offset.y-=t*1.4)),on&&on.update(t),Eb(t,Te.position),Qn.render(Fe,Te),Ha>0&&(Ha-=t,Ha<=0&&Dt("banner").classList.remove("show")),Th>0&&(Th-=t,Th<=0&&Dt("toast").classList.remove("show")),Hs&&(Pi.n=(Pi.n||0)+1,Pi.t=(Pi.t||0)+t,Pi.t>1&&(Dt("fps").textContent=`${Math.round(Pi.n/Pi.t)} fps \xB7 ${We.length} z \xB7 ${Qn.info.render.calls} calls`,Pi.n=0,Pi.t=0))}function Sb(i){et.idle(i),Se.update(i,null),Fe.fog.near=40,Fe.fog.far=320;let t=ka==="avatar",e=Te.aspect>1.15;$i.drag||($i.spin*=Math.max(0,1-i*.6));let n=t?2.7:3.9,s=et.yaw+Math.sin(Ba*.18)*.3+$i.spin,r=et.pos,o=r.x+Math.sin(s)*n,a=r.z+Math.cos(s)*n;Te.position.set(o,Math.max(r.y+(t?1.35:1.55),Ze.height(o,a)+.5),a);let l=(r.x-o)/n,c=(r.z-a)/n,h=-c,d=l,u=e?n*(t?.42:.36):0;Te.lookAt(r.x-h*u,r.y+(t?1.15:1.05),r.z-d*u)}function Gs(i){[Fe.fog.near,Fe.fog.far]=Di.fog();let t={mx:(zn.KeyD||zn.ArrowRight?1:0)-(zn.KeyA||zn.ArrowLeft?1:0),mz:(zn.KeyW||zn.ArrowUp?1:0)-(zn.KeyS||zn.ArrowDown?1:0),sprint:!!(zn.ShiftLeft||zn.ShiftRight),jump:!!zn.Space};Ee==="play"?(Xs&&bb(t),et.speedMul=at.speedBase*(Zd()?1.35:1),qn.regen&&et.hp>0&&(et.hp=Math.min(et.maxHp,et.hp+qn.regen*i)),et.update(i,t),De.w.update(i),(Ah||Tr&&De.w.G.auto)&&!De.w.reloading&&ob(),Ah=!1,sb(i),yb(i)):(et.update(i,{mx:0,mz:0}),Dt("prompt").classList.remove("show"));for(let h of We){if(h.update(i,et,We,Ze,Ph,Se,Cm,pb),h.alive&&h.rise===0){if(h.groanT-=i,h.groanT<=0){h.groanT=4+Math.random()*6;let d=h.pos.distanceTo(et.pos);d<28&&Vd<=0&&(h.T.gait==="run"?Ot.scream(.12*(1-d/28)):Ot.groan(.14*(1-d/28)),Vd=.7)}h.fuse>=0&&(h.beepT=(h.beepT||0)-i,h.beepT<=0&&(h.beepT=.16,Ot.fuse()))}h.rise>.9&&Math.random()<.3&&on.burst(Jd.set(h.pos.x,h.pos.y+.1,h.pos.z),1,7035454,{speed:2,life:.5,size:.14})}Vd-=i,Rr.update(i,et,Ze,Se,on,mb),Ws.update(i,et,Ze,lb,cb),Wa.update(i,Ze,Se,h=>Ot.bounce(h),h=>Rm(h,fb));for(let h=We.length-1;h>=0;h--){let d=We[h];d.dead&&(on.smoke(d.center(Jd),6182988),d.dispose(),We.splice(h,1))}Se.update(i,et.pos);let e=vo?De.w.G.zoom:Ih;Math.abs(Te.fov-e)>.1&&(Te.fov+=(e-Te.fov)*Math.min(1,i*14),Te.updateProjectionMatrix()),et.placeCamera(Te),ks&&(Te.position.copy(ks.pos),Te.lookAt(ks.at)),rn>0&&(Te.position.x+=(Math.random()-.5)*rn*.25,Te.position.y+=(Math.random()-.5)*rn*.25,rn=Math.max(0,rn-i*2.5)),Fn.shadows&&(_i.target.position.copy(et.pos),_i.position.set(et.pos.x+55,et.pos.y+100,et.pos.z+35));let n=We.filter(h=>h.alive).length;Dt("hpFill").style.width=`${et.hp/et.maxHp*100}%`,Dt("hpText").textContent=Math.ceil(et.hp),Dt("ammo").innerHTML=De.w.reloading?"<small>Reloading...</small>":`${De.w.ammo}<small> / ${De.w.reserve===1/0?"\u221E":De.w.reserve}</small>`,Dt("reload").style.width=De.w.reloading?`${(1-De.w.reloadT/De.w.G.reload)*100}%`:"0";let s=at.W?at.W.night&&at.phase==="fight":!1;Dt("waveT").textContent=at.phase==="fight"?`Wave ${at.wave}${s?" \u263E":""}`:at.wave?`Wave ${at.wave+(at.phase==="break"?1:0)}`:"Get ready",Dt("leftT").textContent=at.phase==="fight"?`${n+at.toSpawn} zombies left`:at.phase==="break"?`starts in ${Math.ceil(at.breakT)}${Pa(at.wave+1)?" \xB7 night \u263E":""}`:"",Dt("hpFill").classList.toggle("adr",Zd()),Dt("gunName").textContent=De.w.G.name,Dt("slots").innerHTML=De.slots.map((h,d)=>h?`<span class="${d===De.cur?"on":""}">${d+1} ${h.G.name}</span>`:"").join(""),Dt("nades").textContent=`\u25CF ${at.grenades} grenade${at.grenades===1?"":"s"} (G)`;let r=null,o=1e9;for(let h of Ws.crates){let d=Math.hypot(h.x-et.pos.x,h.z-et.pos.z);d<o&&(o=d,r=h)}if(Dt("dropT").classList.toggle("hidden",!r),r){let h=Math.atan2(r.x-et.pos.x,r.z-et.pos.z)-et.yaw;Dt("dropArrow").style.transform=`rotate(${-h}rad)`,Dt("dropD").textContent=`Supply drop ${Math.round(o)} m`}let a=We.find(h=>h.T.boss&&h.alive);Dt("bossBar").classList.toggle("hidden",!a),a&&(Dt("bossFill").style.width=`${100*a.hp/a.maxHp}%`,Dt("bossName").textContent=`${a.T.name} \xB7 phase ${a.phase}`),Dt("killsT").textContent=`${at.kills}`,Dt("runCoins").textContent=_e.coins;let l=Se.houseOf(et.pos.x,et.pos.z);Dt("safeT").textContent=l?l.broken?"Safehouse: door broken!":l.locked?"Safehouse: locked \u2714":"Safehouse: door unlocked":"",wh>0&&(wh-=i,wh<=0&&(Dt("hitmark").className=""));let c=Ws.crates.map(h=>({x:h.x,z:h.z,color:"#ffe36a",label:"Supply drop"}));Vs.drawMini(et,We,Di.night,c),on.setLight(1-.6*Di.k),Vs.open&&Vs.drawFull(et,We,c),Xs&&(Gs.logT=(Gs.logT||0)+i,Gs.logT>3&&(Gs.logT=0,console.log(`[demo] wave ${at.wave} kills ${at.kills} alive ${n} hp ${Math.ceil(et.hp)} shots ${at.shots} hits ${at.hits}`)))}function Eb(i,t){if(Gd-=i,Gd>0)return;Gd=.3;let e=Math.min(Fn.far,300);for(let s of Mm){let r=s.boundingSphere;if(!r)continue;let o=r.center.distanceTo(t)-r.radius;s.userData.lod==="hi"?s.visible=o<60:s.userData.lod==="lo"?s.visible=o>=60&&o<e:s.userData.lod==="cover"?s.visible=o<120:s.visible=o<Math.min(260,e)}let n=Fe.fog.far+20;for(let s of vm){let r=s.geometry.boundingSphere;s.visible=r.center.distanceTo(t)-r.radius<n}}function Lh(){if(Xs||pn.device!=="desktop")return;let i=Qn.domElement;try{let t=i.requestPointerLock();t&&t.catch&&t.catch(()=>{})}catch{}}function wb(){Vs.open=!0,Dt("mapWrap").classList.remove("hidden")}function Va(){Vs&&(Vs.open=!1,Dt("mapWrap").classList.add("hidden"))}function Tb(){let i=Qn.domElement;window.addEventListener("keydown",e=>{zn[e.code]=!0,Ee==="play"?(e.code==="KeyR"&&De.w.startReload(Ot),e.code==="KeyM"&&(Vs.open?Va():wb()),e.code==="KeyP"&&Wd(),e.code==="KeyE"&&!e.repeat&&xb(),e.code==="KeyL"&&!e.repeat&&_b(),e.code==="KeyG"&&!e.repeat&&hb(),e.code==="KeyQ"&&!e.repeat&&Eh("swap"),e.code==="Digit1"&&Eh(0),e.code==="Digit2"&&Eh(1),(e.code==="Space"||e.code.startsWith("Arrow"))&&e.preventDefault()):Ee==="pause"&&(e.code==="KeyP"||e.code==="Enter")?gm():Ee==="cards"&&/^Digit[1-3]$/.test(e.code)?Ch(+e.code.slice(5)-1):Ee==="title"&&(e.code==="Enter"&&ka==="home"&&Ar(),e.code==="Escape"&&ka!=="home"&&Zi("home"))}),window.addEventListener("keyup",e=>{zn[e.code]=!1}),window.addEventListener("blur",()=>{for(let e in zn)zn[e]=!1;Tr=!1,vo=!1,Ee==="play"&&!Xs&&Wd()}),document.addEventListener("pointerlockchange",()=>{!document.pointerLockElement&&Ee==="play"&&!Xs&&Wd()}),document.addEventListener("mousemove",e=>{if(Ee!=="play"||document.pointerLockElement!==i)return;let n=(vo?.0022*(De.w.G.zoom/Ih):.0022)*(_e.sens||1);et.yaw-=e.movementX*n,et.pitch=Math.max(-1.1,Math.min(1.2,et.pitch-e.movementY*n))}),i.addEventListener("mousedown",e=>{if(Ee==="play"){if(document.pointerLockElement!==i){Lh();return}e.button===0&&(Tr=!0,Ah=!0),e.button===2&&(vo=!0)}}),window.addEventListener("mouseup",e=>{e.button===0&&(Tr=!1),e.button===2&&(vo=!1)}),i.addEventListener("contextmenu",e=>e.preventDefault()),i.addEventListener("wheel",e=>{Ee==="play"&&Eh("swap")},{passive:!0}),i.addEventListener("pointerdown",e=>{Ee==="title"&&($i.drag={x:e.clientX,s:$i.spin})}),window.addEventListener("pointermove",e=>{$i.drag&&($i.spin=$i.drag.s+(e.clientX-$i.drag.x)*.008)}),window.addEventListener("pointerup",()=>{$i.drag=null});let t=(e,n)=>Dt(e).addEventListener("click",s=>{s.preventDefault(),Ot.init(),n()});t("btnPlay",Ar),t("btnAvatar",()=>Zi("avatar")),t("btnShop",()=>Zi("shop")),t("btnHow",()=>Zi("how")),t("howBack",()=>Zi("home")),t("btnResume",gm),t("btnQuit",Xd),t("btnRetry",Ar),t("btnHome",Xd),t("btnDeadShop",()=>{Xd(),Zi("shop")}),t("btnMute",()=>{Ot.setMuted(!Ot.muted),Dt("btnMute").classList.toggle("off",Ot.muted)}),Dt("mapWrap").addEventListener("click",Va),Dt("cardRow").addEventListener("click",e=>{let n=e.target.closest(".ucard");n&&Ch(+n.dataset.i)})}function ym(){Te.aspect=window.innerWidth/window.innerHeight,Te.updateProjectionMatrix(),Qn.setSize(window.innerWidth,window.innerHeight)}eb();})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
