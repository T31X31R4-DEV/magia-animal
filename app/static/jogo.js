var Wu=0,ql=1,Xu=2;var Yl=1,Ro=2,Qn=3,li=0,en=1,gn=2,pi=0,Gi=1,$l=2,Zl=3,Jl=4,qu=5,Ai=100,Yu=101,$u=102,Zu=103,Ju=104,Ku=200,ju=201,Qu=202,ef=203,ja=204,Qa=205,tf=206,nf=207,sf=208,rf=209,af=210,of=211,cf=212,lf=213,hf=214,Co=0,Io=1,Po=2,Wi=3,Lo=4,Do=5,Uo=6,No=7,Fo=0,uf=1,ff=2,mi=0,df=1,pf=2,mf=3,gf=4,_f=5,xf=6,Oo=7,Ul="attached",vf="detached",Kl=300,Ki=301,ji=302,Bo=303,zo=304,na=306,eo=1e3,Ti=1001,to=1002,pn=1003,yf=1004;var ia=1005;var zn=1006,ko=1007;var Pi=1008;var Gn=1009,jl=1010,Ql=1011,Hs=1012,Ho=1013,Li=1014,Ln=1015,Vs=1016,Vo=1017,Go=1018,Gs=1020,eh=35902,th=35899,nh=1021,ih=1022,An=1023,Cs=1026,Ws=1027,Wo=1028,Xo=1029,sh=1030,qo=1031;var Yo=1033,sa=33776,ra=33777,aa=33778,oa=33779,$o=35840,Zo=35841,Jo=35842,Ko=35843,jo=36196,Qo=37492,ec=37496,tc=37808,nc=37809,ic=37810,sc=37811,rc=37812,ac=37813,oc=37814,cc=37815,lc=37816,hc=37817,uc=37818,fc=37819,dc=37820,pc=37821,mc=36492,gc=36494,_c=36495,xc=36283,vc=36284,yc=36285,bc=36286;var _r=2300,no=2301,Ja=2302,Nl=2400,Fl=2401,Ol=2402;var bf=3200,Mf=3201;var Mc=0,Sf=1,gi="",Ht="srgb",Xi="srgb-linear",xr="linear",xt="srgb";var Hi=7680;var Bl=519,Ef=512,wf=513,Tf=514,rh=515,Af=516,Rf=517,Cf=518,If=519,zl=35044;var ah="300 es",Bn=2e3,vr=2001;var hi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},sn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var sl=Math.PI/180,io=180/Math.PI;function Qi(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(sn[n&255]+sn[n>>8&255]+sn[n>>16&255]+sn[n>>24&255]+"-"+sn[e&255]+sn[e>>8&255]+"-"+sn[e>>16&15|64]+sn[e>>24&255]+"-"+sn[t&63|128]+sn[t>>8&255]+"-"+sn[t>>16&255]+sn[t>>24&255]+sn[i&255]+sn[i>>8&255]+sn[i>>16&255]+sn[i>>24&255]).toLowerCase()}function tt(n,e,t){return Math.max(e,Math.min(t,n))}function jd(n,e){return(n%e+e)%e}function rl(n,e,t){return(1-t)*n+t*e}function ar(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function dn(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var le=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=tt(this.x,e.x,t.x),this.y=tt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=tt(this.x,e,t),this.y=tt(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(tt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(tt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*i-a*s+e.x,this.y=r*s+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Sn=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,a,o){let l=i[s+0],c=i[s+1],u=i[s+2],d=i[s+3],h=r[a+0],f=r[a+1],m=r[a+2],_=r[a+3];if(o===0){e[t+0]=l,e[t+1]=c,e[t+2]=u,e[t+3]=d;return}if(o===1){e[t+0]=h,e[t+1]=f,e[t+2]=m,e[t+3]=_;return}if(d!==_||l!==h||c!==f||u!==m){let g=1-o,p=l*h+c*f+u*m+d*_,v=p>=0?1:-1,y=1-p*p;if(y>Number.EPSILON){let T=Math.sqrt(y),w=Math.atan2(T,p*v);g=Math.sin(g*w)/T,o=Math.sin(o*w)/T}let x=o*v;if(l=l*g+h*x,c=c*g+f*x,u=u*g+m*x,d=d*g+_*x,g===1-o){let T=1/Math.sqrt(l*l+c*c+u*u+d*d);l*=T,c*=T,u*=T,d*=T}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=d}static multiplyQuaternionsFlat(e,t,i,s,r,a){let o=i[s],l=i[s+1],c=i[s+2],u=i[s+3],d=r[a],h=r[a+1],f=r[a+2],m=r[a+3];return e[t]=o*m+u*d+l*f-c*h,e[t+1]=l*m+u*h+c*d-o*f,e[t+2]=c*m+u*f+o*h-l*d,e[t+3]=u*m-o*d-l*h-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(i/2),u=o(s/2),d=o(r/2),h=l(i/2),f=l(s/2),m=l(r/2);switch(a){case"XYZ":this._x=h*u*d+c*f*m,this._y=c*f*d-h*u*m,this._z=c*u*m+h*f*d,this._w=c*u*d-h*f*m;break;case"YXZ":this._x=h*u*d+c*f*m,this._y=c*f*d-h*u*m,this._z=c*u*m-h*f*d,this._w=c*u*d+h*f*m;break;case"ZXY":this._x=h*u*d-c*f*m,this._y=c*f*d+h*u*m,this._z=c*u*m+h*f*d,this._w=c*u*d-h*f*m;break;case"ZYX":this._x=h*u*d-c*f*m,this._y=c*f*d+h*u*m,this._z=c*u*m-h*f*d,this._w=c*u*d+h*f*m;break;case"YZX":this._x=h*u*d+c*f*m,this._y=c*f*d+h*u*m,this._z=c*u*m-h*f*d,this._w=c*u*d-h*f*m;break;case"XZY":this._x=h*u*d-c*f*m,this._y=c*f*d-h*u*m,this._z=c*u*m+h*f*d,this._w=c*u*d+h*f*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],u=t[6],d=t[10],h=i+o+d;if(h>0){let f=.5/Math.sqrt(h+1);this._w=.25/f,this._x=(u-l)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(i>o&&i>d){let f=2*Math.sqrt(1+i-o-d);this._w=(u-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(o>d){let f=2*Math.sqrt(1+o-i-d);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+u)/f}else{let f=2*Math.sqrt(1+d-i-o);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(l+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(tt(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,u=t._w;return this._x=i*u+a*o+s*c-r*l,this._y=s*u+a*l+r*o-i*c,this._z=r*u+a*c+i*l-s*o,this._w=a*u-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,s=this._y,r=this._z,a=this._w,o=a*e._w+i*e._x+s*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=i,this._y=s,this._z=r,this;let l=1-o*o;if(l<=Number.EPSILON){let f=1-t;return this._w=f*a+t*this._w,this._x=f*i+t*this._x,this._y=f*s+t*this._y,this._z=f*r+t*this._z,this.normalize(),this}let c=Math.sqrt(l),u=Math.atan2(c,o),d=Math.sin((1-t)*u)/c,h=Math.sin(t*u)/c;return this._w=a*d+this._w*h,this._x=i*d+this._x*h,this._y=s*d+this._y*h,this._z=r*d+this._z*h,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},I=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(fu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(fu.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*i),u=2*(o*t-r*s),d=2*(r*i-a*t);return this.x=t+l*c+a*d-o*u,this.y=i+l*u+o*c-r*d,this.z=s+l*d+r*u-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=tt(this.x,e.x,t.x),this.y=tt(this.y,e.y,t.y),this.z=tt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=tt(this.x,e,t),this.y=tt(this.y,e,t),this.z=tt(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(tt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return al.copy(this).projectOnVector(e),this.sub(al)}reflect(e){return this.sub(al.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(tt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},al=new I,fu=new Sn,Ze=class n{constructor(e,t,i,s,r,a,o,l,c){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,c)}set(e,t,i,s,r,a,o,l,c){let u=this.elements;return u[0]=e,u[1]=s,u[2]=o,u[3]=t,u[4]=r,u[5]=l,u[6]=i,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],u=i[4],d=i[7],h=i[2],f=i[5],m=i[8],_=s[0],g=s[3],p=s[6],v=s[1],y=s[4],x=s[7],T=s[2],w=s[5],C=s[8];return r[0]=a*_+o*v+l*T,r[3]=a*g+o*y+l*w,r[6]=a*p+o*x+l*C,r[1]=c*_+u*v+d*T,r[4]=c*g+u*y+d*w,r[7]=c*p+u*x+d*C,r[2]=h*_+f*v+m*T,r[5]=h*g+f*y+m*w,r[8]=h*p+f*x+m*C,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8];return t*a*u-t*o*c-i*r*u+i*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],d=u*a-o*c,h=o*l-u*r,f=c*r-a*l,m=t*d+i*h+s*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/m;return e[0]=d*_,e[1]=(s*c-u*i)*_,e[2]=(o*i-s*a)*_,e[3]=h*_,e[4]=(u*t-s*l)*_,e[5]=(s*r-o*t)*_,e[6]=f*_,e[7]=(i*l-c*t)*_,e[8]=(a*t-i*r)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(ol.makeScale(e,t)),this}rotate(e){return this.premultiply(ol.makeRotation(-e)),this}translate(e,t){return this.premultiply(ol.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},ol=new Ze;function oh(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Is(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Pf(){let n=Is("canvas");return n.style.display="block",n}var du={};function Ps(n){n in du||(du[n]=!0,console.warn(n))}function Lf(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}var pu=new Ze().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),mu=new Ze().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Qd(){let n={enabled:!0,workingColorSpace:Xi,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===xt&&(s.r=ci(s.r),s.g=ci(s.g),s.b=ci(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===xt&&(s.r=Rs(s.r),s.g=Rs(s.g),s.b=Rs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===gi?xr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Ps("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Ps("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Xi]:{primaries:e,whitePoint:i,transfer:xr,toXYZ:pu,fromXYZ:mu,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Ht},outputColorSpaceConfig:{drawingBufferColorSpace:Ht}},[Ht]:{primaries:e,whitePoint:i,transfer:xt,toXYZ:pu,fromXYZ:mu,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Ht}}}),n}var ct=Qd();function ci(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Rs(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var ps,so=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{ps===void 0&&(ps=Is("canvas")),ps.width=e.width,ps.height=e.height;let s=ps.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=ps}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Is("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=ci(r[a]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(ci(t[i]/255)*255):t[i]=ci(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},ep=0,Ls=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:ep++}),this.uuid=Qi(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(cl(s[a].image)):r.push(cl(s[a]))}else r=cl(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function cl(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?so.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var tp=0,ll=new I,an=class n extends hi{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=Ti,s=Ti,r=zn,a=Pi,o=An,l=Gn,c=n.DEFAULT_ANISOTROPY,u=gi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:tp++}),this.uuid=Qi(),this.name="",this.source=new Ls(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new le(0,0),this.repeat=new le(1,1),this.center=new le(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ze,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(ll).x}get height(){return this.source.getSize(ll).y}get depth(){return this.source.getSize(ll).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Kl)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case eo:e.x=e.x-Math.floor(e.x);break;case Ti:e.x=e.x<0?0:1;break;case to:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case eo:e.y=e.y-Math.floor(e.y);break;case Ti:e.y=e.y<0?0:1;break;case to:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};an.DEFAULT_IMAGE=null;an.DEFAULT_MAPPING=Kl;an.DEFAULT_ANISOTROPY=1;var dt=class n{constructor(e=0,t=0,i=0,s=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*i+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,l=e.elements,c=l[0],u=l[4],d=l[8],h=l[1],f=l[5],m=l[9],_=l[2],g=l[6],p=l[10];if(Math.abs(u-h)<.01&&Math.abs(d-_)<.01&&Math.abs(m-g)<.01){if(Math.abs(u+h)<.1&&Math.abs(d+_)<.1&&Math.abs(m+g)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let y=(c+1)/2,x=(f+1)/2,T=(p+1)/2,w=(u+h)/4,C=(d+_)/4,R=(m+g)/4;return y>x&&y>T?y<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(y),s=w/i,r=C/i):x>T?x<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(x),i=w/s,r=R/s):T<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),i=C/r,s=R/r),this.set(i,s,r,t),this}let v=Math.sqrt((g-m)*(g-m)+(d-_)*(d-_)+(h-u)*(h-u));return Math.abs(v)<.001&&(v=1),this.x=(g-m)/v,this.y=(d-_)/v,this.z=(h-u)/v,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=tt(this.x,e.x,t.x),this.y=tt(this.y,e.y,t.y),this.z=tt(this.z,e.z,t.z),this.w=tt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=tt(this.x,e,t),this.y=tt(this.y,e,t),this.z=tt(this.z,e,t),this.w=tt(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(tt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ro=class extends hi{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:zn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new dt(0,0,e,t),this.scissorTest=!1,this.viewport=new dt(0,0,e,t);let s={width:e,height:t,depth:i.depth},r=new an(s);this.textures=[];let a=i.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(e={}){let t={minFilter:zn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Ls(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Jn=class extends ro{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},yr=class extends an{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=pn,this.minFilter=pn,this.wrapR=Ti,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var ao=class extends an{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=pn,this.minFilter=pn,this.wrapR=Ti,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var En=class{constructor(e=new I(1/0,1/0,1/0),t=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Nn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Nn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Nn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Nn):Nn.fromBufferAttribute(r,a),Nn.applyMatrix4(e.matrixWorld),this.expandByPoint(Nn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Aa.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Aa.copy(i.boundingBox)),Aa.applyMatrix4(e.matrixWorld),this.union(Aa)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Nn),Nn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(or),Ra.subVectors(this.max,or),ms.subVectors(e.a,or),gs.subVectors(e.b,or),_s.subVectors(e.c,or),vi.subVectors(gs,ms),yi.subVectors(_s,gs),Oi.subVectors(ms,_s);let t=[0,-vi.z,vi.y,0,-yi.z,yi.y,0,-Oi.z,Oi.y,vi.z,0,-vi.x,yi.z,0,-yi.x,Oi.z,0,-Oi.x,-vi.y,vi.x,0,-yi.y,yi.x,0,-Oi.y,Oi.x,0];return!hl(t,ms,gs,_s,Ra)||(t=[1,0,0,0,1,0,0,0,1],!hl(t,ms,gs,_s,Ra))?!1:(Ca.crossVectors(vi,yi),t=[Ca.x,Ca.y,Ca.z],hl(t,ms,gs,_s,Ra))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Nn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Nn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ii[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ii[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ii[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ii[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ii[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ii[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ii[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ii[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ii),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ii=[new I,new I,new I,new I,new I,new I,new I,new I],Nn=new I,Aa=new En,ms=new I,gs=new I,_s=new I,vi=new I,yi=new I,Oi=new I,or=new I,Ra=new I,Ca=new I,Bi=new I;function hl(n,e,t,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){Bi.fromArray(n,r);let o=s.x*Math.abs(Bi.x)+s.y*Math.abs(Bi.y)+s.z*Math.abs(Bi.z),l=e.dot(Bi),c=t.dot(Bi),u=i.dot(Bi);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}var np=new En,cr=new I,ul=new I,Kn=class{constructor(e=new I,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):np.setFromPoints(e).getCenter(i);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;cr.subVectors(e,this.center);let t=cr.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(cr,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ul.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(cr.copy(e.center).add(ul)),this.expandByPoint(cr.copy(e.center).sub(ul))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},si=new I,fl=new I,Ia=new I,bi=new I,dl=new I,Pa=new I,pl=new I,br=class{constructor(e=new I,t=new I(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,si)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=si.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(si.copy(this.origin).addScaledVector(this.direction,t),si.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){fl.copy(e).add(t).multiplyScalar(.5),Ia.copy(t).sub(e).normalize(),bi.copy(this.origin).sub(fl);let r=e.distanceTo(t)*.5,a=-this.direction.dot(Ia),o=bi.dot(this.direction),l=-bi.dot(Ia),c=bi.lengthSq(),u=Math.abs(1-a*a),d,h,f,m;if(u>0)if(d=a*l-o,h=a*o-l,m=r*u,d>=0)if(h>=-m)if(h<=m){let _=1/u;d*=_,h*=_,f=d*(d+a*h+2*o)+h*(a*d+h+2*l)+c}else h=r,d=Math.max(0,-(a*h+o)),f=-d*d+h*(h+2*l)+c;else h=-r,d=Math.max(0,-(a*h+o)),f=-d*d+h*(h+2*l)+c;else h<=-m?(d=Math.max(0,-(-a*r+o)),h=d>0?-r:Math.min(Math.max(-r,-l),r),f=-d*d+h*(h+2*l)+c):h<=m?(d=0,h=Math.min(Math.max(-r,-l),r),f=h*(h+2*l)+c):(d=Math.max(0,-(a*r+o)),h=d>0?r:Math.min(Math.max(-r,-l),r),f=-d*d+h*(h+2*l)+c);else h=a>0?-r:r,d=Math.max(0,-(a*h+o)),f=-d*d+h*(h+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(fl).addScaledVector(Ia,h),f}intersectSphere(e,t){si.subVectors(e.center,this.origin);let i=si.dot(this.direction),s=si.dot(si)-i*i,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,a,o,l,c=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,h=this.origin;return c>=0?(i=(e.min.x-h.x)*c,s=(e.max.x-h.x)*c):(i=(e.max.x-h.x)*c,s=(e.min.x-h.x)*c),u>=0?(r=(e.min.y-h.y)*u,a=(e.max.y-h.y)*u):(r=(e.max.y-h.y)*u,a=(e.min.y-h.y)*u),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(e.min.z-h.z)*d,l=(e.max.z-h.z)*d):(o=(e.max.z-h.z)*d,l=(e.min.z-h.z)*d),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,si)!==null}intersectTriangle(e,t,i,s,r){dl.subVectors(t,e),Pa.subVectors(i,e),pl.crossVectors(dl,Pa);let a=this.direction.dot(pl),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;bi.subVectors(this.origin,e);let l=o*this.direction.dot(Pa.crossVectors(bi,Pa));if(l<0)return null;let c=o*this.direction.dot(dl.cross(bi));if(c<0||l+c>a)return null;let u=-o*bi.dot(pl);return u<0?null:this.at(u/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Qe=class n{constructor(e,t,i,s,r,a,o,l,c,u,d,h,f,m,_,g){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,c,u,d,h,f,m,_,g)}set(e,t,i,s,r,a,o,l,c,u,d,h,f,m,_,g){let p=this.elements;return p[0]=e,p[4]=t,p[8]=i,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=u,p[10]=d,p[14]=h,p[3]=f,p[7]=m,p[11]=_,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,s=1/xs.setFromMatrixColumn(e,0).length(),r=1/xs.setFromMatrixColumn(e,1).length(),a=1/xs.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){let h=a*u,f=a*d,m=o*u,_=o*d;t[0]=l*u,t[4]=-l*d,t[8]=c,t[1]=f+m*c,t[5]=h-_*c,t[9]=-o*l,t[2]=_-h*c,t[6]=m+f*c,t[10]=a*l}else if(e.order==="YXZ"){let h=l*u,f=l*d,m=c*u,_=c*d;t[0]=h+_*o,t[4]=m*o-f,t[8]=a*c,t[1]=a*d,t[5]=a*u,t[9]=-o,t[2]=f*o-m,t[6]=_+h*o,t[10]=a*l}else if(e.order==="ZXY"){let h=l*u,f=l*d,m=c*u,_=c*d;t[0]=h-_*o,t[4]=-a*d,t[8]=m+f*o,t[1]=f+m*o,t[5]=a*u,t[9]=_-h*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let h=a*u,f=a*d,m=o*u,_=o*d;t[0]=l*u,t[4]=m*c-f,t[8]=h*c+_,t[1]=l*d,t[5]=_*c+h,t[9]=f*c-m,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let h=a*l,f=a*c,m=o*l,_=o*c;t[0]=l*u,t[4]=_-h*d,t[8]=m*d+f,t[1]=d,t[5]=a*u,t[9]=-o*u,t[2]=-c*u,t[6]=f*d+m,t[10]=h-_*d}else if(e.order==="XZY"){let h=a*l,f=a*c,m=o*l,_=o*c;t[0]=l*u,t[4]=-d,t[8]=c*u,t[1]=h*d+_,t[5]=a*u,t[9]=f*d-m,t[2]=m*d-f,t[6]=o*u,t[10]=_*d+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(ip,e,sp)}lookAt(e,t,i){let s=this.elements;return bn.subVectors(e,t),bn.lengthSq()===0&&(bn.z=1),bn.normalize(),Mi.crossVectors(i,bn),Mi.lengthSq()===0&&(Math.abs(i.z)===1?bn.x+=1e-4:bn.z+=1e-4,bn.normalize(),Mi.crossVectors(i,bn)),Mi.normalize(),La.crossVectors(bn,Mi),s[0]=Mi.x,s[4]=La.x,s[8]=bn.x,s[1]=Mi.y,s[5]=La.y,s[9]=bn.y,s[2]=Mi.z,s[6]=La.z,s[10]=bn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],u=i[1],d=i[5],h=i[9],f=i[13],m=i[2],_=i[6],g=i[10],p=i[14],v=i[3],y=i[7],x=i[11],T=i[15],w=s[0],C=s[4],R=s[8],S=s[12],M=s[1],L=s[5],N=s[9],B=s[13],G=s[2],q=s[6],W=s[10],ne=s[14],V=s[3],de=s[7],be=s[11],Ee=s[15];return r[0]=a*w+o*M+l*G+c*V,r[4]=a*C+o*L+l*q+c*de,r[8]=a*R+o*N+l*W+c*be,r[12]=a*S+o*B+l*ne+c*Ee,r[1]=u*w+d*M+h*G+f*V,r[5]=u*C+d*L+h*q+f*de,r[9]=u*R+d*N+h*W+f*be,r[13]=u*S+d*B+h*ne+f*Ee,r[2]=m*w+_*M+g*G+p*V,r[6]=m*C+_*L+g*q+p*de,r[10]=m*R+_*N+g*W+p*be,r[14]=m*S+_*B+g*ne+p*Ee,r[3]=v*w+y*M+x*G+T*V,r[7]=v*C+y*L+x*q+T*de,r[11]=v*R+y*N+x*W+T*be,r[15]=v*S+y*B+x*ne+T*Ee,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],u=e[2],d=e[6],h=e[10],f=e[14],m=e[3],_=e[7],g=e[11],p=e[15];return m*(+r*l*d-s*c*d-r*o*h+i*c*h+s*o*f-i*l*f)+_*(+t*l*f-t*c*h+r*a*h-s*a*f+s*c*u-r*l*u)+g*(+t*c*d-t*o*f-r*a*d+i*a*f+r*o*u-i*c*u)+p*(-s*o*u-t*l*d+t*o*h+s*a*d-i*a*h+i*l*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],d=e[9],h=e[10],f=e[11],m=e[12],_=e[13],g=e[14],p=e[15],v=d*g*c-_*h*c+_*l*f-o*g*f-d*l*p+o*h*p,y=m*h*c-u*g*c-m*l*f+a*g*f+u*l*p-a*h*p,x=u*_*c-m*d*c+m*o*f-a*_*f-u*o*p+a*d*p,T=m*d*l-u*_*l-m*o*h+a*_*h+u*o*g-a*d*g,w=t*v+i*y+s*x+r*T;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let C=1/w;return e[0]=v*C,e[1]=(_*h*r-d*g*r-_*s*f+i*g*f+d*s*p-i*h*p)*C,e[2]=(o*g*r-_*l*r+_*s*c-i*g*c-o*s*p+i*l*p)*C,e[3]=(d*l*r-o*h*r-d*s*c+i*h*c+o*s*f-i*l*f)*C,e[4]=y*C,e[5]=(u*g*r-m*h*r+m*s*f-t*g*f-u*s*p+t*h*p)*C,e[6]=(m*l*r-a*g*r-m*s*c+t*g*c+a*s*p-t*l*p)*C,e[7]=(a*h*r-u*l*r+u*s*c-t*h*c-a*s*f+t*l*f)*C,e[8]=x*C,e[9]=(m*d*r-u*_*r-m*i*f+t*_*f+u*i*p-t*d*p)*C,e[10]=(a*_*r-m*o*r+m*i*c-t*_*c-a*i*p+t*o*p)*C,e[11]=(u*o*r-a*d*r-u*i*c+t*d*c+a*i*f-t*o*f)*C,e[12]=T*C,e[13]=(u*_*s-m*d*s+m*i*h-t*_*h-u*i*g+t*d*g)*C,e[14]=(m*o*s-a*_*s-m*i*l+t*_*l+a*i*g-t*o*g)*C,e[15]=(a*d*s-u*o*s+u*i*l-t*d*l-a*i*h+t*o*h)*C,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,a=e.x,o=e.y,l=e.z,c=r*a,u=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,u*o+i,u*l-s*a,0,c*l-s*o,u*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,a){return this.set(1,i,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,u=a+a,d=o+o,h=r*c,f=r*u,m=r*d,_=a*u,g=a*d,p=o*d,v=l*c,y=l*u,x=l*d,T=i.x,w=i.y,C=i.z;return s[0]=(1-(_+p))*T,s[1]=(f+x)*T,s[2]=(m-y)*T,s[3]=0,s[4]=(f-x)*w,s[5]=(1-(h+p))*w,s[6]=(g+v)*w,s[7]=0,s[8]=(m+y)*C,s[9]=(g-v)*C,s[10]=(1-(h+_))*C,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements,r=xs.set(s[0],s[1],s[2]).length(),a=xs.set(s[4],s[5],s[6]).length(),o=xs.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],Fn.copy(this);let c=1/r,u=1/a,d=1/o;return Fn.elements[0]*=c,Fn.elements[1]*=c,Fn.elements[2]*=c,Fn.elements[4]*=u,Fn.elements[5]*=u,Fn.elements[6]*=u,Fn.elements[8]*=d,Fn.elements[9]*=d,Fn.elements[10]*=d,t.setFromRotationMatrix(Fn),i.x=r,i.y=a,i.z=o,this}makePerspective(e,t,i,s,r,a,o=Bn,l=!1){let c=this.elements,u=2*r/(t-e),d=2*r/(i-s),h=(t+e)/(t-e),f=(i+s)/(i-s),m,_;if(l)m=r/(a-r),_=a*r/(a-r);else if(o===Bn)m=-(a+r)/(a-r),_=-2*a*r/(a-r);else if(o===vr)m=-a/(a-r),_=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=d,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,s,r,a,o=Bn,l=!1){let c=this.elements,u=2/(t-e),d=2/(i-s),h=-(t+e)/(t-e),f=-(i+s)/(i-s),m,_;if(l)m=1/(a-r),_=a/(a-r);else if(o===Bn)m=-2/(a-r),_=-(a+r)/(a-r);else if(o===vr)m=-1/(a-r),_=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=d,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=m,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},xs=new I,Fn=new Qe,ip=new I(0,0,0),sp=new I(1,1,1),Mi=new I,La=new I,bn=new I,gu=new Qe,_u=new Sn,mn=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],u=s[9],d=s[2],h=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(tt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-tt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(tt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-tt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(h,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(tt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-tt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return gu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(gu,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return _u.setFromEuler(this),this.setFromQuaternion(_u,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};mn.DEFAULT_ORDER="XYZ";var Mr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},rp=0,xu=new I,vs=new Sn,ri=new Qe,Da=new I,lr=new I,ap=new I,op=new Sn,vu=new I(1,0,0),yu=new I(0,1,0),bu=new I(0,0,1),Mu={type:"added"},cp={type:"removed"},ys={type:"childadded",child:null},ml={type:"childremoved",child:null},Gt=class n extends hi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:rp++}),this.uuid=Qi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new I,t=new mn,i=new Sn,s=new I(1,1,1);function r(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Qe},normalMatrix:{value:new Ze}}),this.matrix=new Qe,this.matrixWorld=new Qe,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Mr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return vs.setFromAxisAngle(e,t),this.quaternion.multiply(vs),this}rotateOnWorldAxis(e,t){return vs.setFromAxisAngle(e,t),this.quaternion.premultiply(vs),this}rotateX(e){return this.rotateOnAxis(vu,e)}rotateY(e){return this.rotateOnAxis(yu,e)}rotateZ(e){return this.rotateOnAxis(bu,e)}translateOnAxis(e,t){return xu.copy(e).applyQuaternion(this.quaternion),this.position.add(xu.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(vu,e)}translateY(e){return this.translateOnAxis(yu,e)}translateZ(e){return this.translateOnAxis(bu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ri.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Da.copy(e):Da.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),lr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ri.lookAt(lr,Da,this.up):ri.lookAt(Da,lr,this.up),this.quaternion.setFromRotationMatrix(ri),s&&(ri.extractRotation(s.matrixWorld),vs.setFromRotationMatrix(ri),this.quaternion.premultiply(vs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Mu),ys.child=e,this.dispatchEvent(ys),ys.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(cp),ml.child=e,this.dispatchEvent(ml),ml.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ri.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ri.multiply(e.parent.matrixWorld)),e.applyMatrix4(ri),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Mu),ys.child=e,this.dispatchEvent(ys),ys.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(lr,e,ap),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(lr,op,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let d=l[c];r(e.shapes,d)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),u=a(e.images),d=a(e.shapes),h=a(e.skeletons),f=a(e.animations),m=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),d.length>0&&(i.shapes=d),h.length>0&&(i.skeletons=h),f.length>0&&(i.animations=f),m.length>0&&(i.nodes=m)}return i.object=s,i;function a(o){let l=[];for(let c in o){let u=o[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}};Gt.DEFAULT_UP=new I(0,1,0);Gt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Gt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var On=new I,ai=new I,gl=new I,oi=new I,bs=new I,Ms=new I,Su=new I,_l=new I,xl=new I,vl=new I,yl=new dt,bl=new dt,Ml=new dt,wi=class n{constructor(e=new I,t=new I,i=new I){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),On.subVectors(e,t),s.cross(On);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){On.subVectors(s,t),ai.subVectors(i,t),gl.subVectors(e,t);let a=On.dot(On),o=On.dot(ai),l=On.dot(gl),c=ai.dot(ai),u=ai.dot(gl),d=a*c-o*o;if(d===0)return r.set(0,0,0),null;let h=1/d,f=(c*l-o*u)*h,m=(a*u-o*l)*h;return r.set(1-f-m,m,f)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,oi)===null?!1:oi.x>=0&&oi.y>=0&&oi.x+oi.y<=1}static getInterpolation(e,t,i,s,r,a,o,l){return this.getBarycoord(e,t,i,s,oi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,oi.x),l.addScaledVector(a,oi.y),l.addScaledVector(o,oi.z),l)}static getInterpolatedAttribute(e,t,i,s,r,a){return yl.setScalar(0),bl.setScalar(0),Ml.setScalar(0),yl.fromBufferAttribute(e,t),bl.fromBufferAttribute(e,i),Ml.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(yl,r.x),a.addScaledVector(bl,r.y),a.addScaledVector(Ml,r.z),a}static isFrontFacing(e,t,i,s){return On.subVectors(i,t),ai.subVectors(e,t),On.cross(ai).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return On.subVectors(this.c,this.b),ai.subVectors(this.a,this.b),On.cross(ai).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,a,o;bs.subVectors(s,i),Ms.subVectors(r,i),_l.subVectors(e,i);let l=bs.dot(_l),c=Ms.dot(_l);if(l<=0&&c<=0)return t.copy(i);xl.subVectors(e,s);let u=bs.dot(xl),d=Ms.dot(xl);if(u>=0&&d<=u)return t.copy(s);let h=l*d-u*c;if(h<=0&&l>=0&&u<=0)return a=l/(l-u),t.copy(i).addScaledVector(bs,a);vl.subVectors(e,r);let f=bs.dot(vl),m=Ms.dot(vl);if(m>=0&&f<=m)return t.copy(r);let _=f*c-l*m;if(_<=0&&c>=0&&m<=0)return o=c/(c-m),t.copy(i).addScaledVector(Ms,o);let g=u*m-f*d;if(g<=0&&d-u>=0&&f-m>=0)return Su.subVectors(r,s),o=(d-u)/(d-u+(f-m)),t.copy(s).addScaledVector(Su,o);let p=1/(g+_+h);return a=_*p,o=h*p,t.copy(i).addScaledVector(bs,a).addScaledVector(Ms,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Df={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Si={h:0,s:0,l:0},Ua={h:0,s:0,l:0};function Sl(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var Ye=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ht){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ct.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=ct.workingColorSpace){return this.r=e,this.g=t,this.b=i,ct.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=ct.workingColorSpace){if(e=jd(e,1),t=tt(t,0,1),i=tt(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,a=2*i-r;this.r=Sl(a,r,e+1/3),this.g=Sl(a,r,e),this.b=Sl(a,r,e-1/3)}return ct.colorSpaceToWorking(this,s),this}setStyle(e,t=Ht){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ht){let i=Df[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ci(e.r),this.g=ci(e.g),this.b=ci(e.b),this}copyLinearToSRGB(e){return this.r=Rs(e.r),this.g=Rs(e.g),this.b=Rs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ht){return ct.workingToColorSpace(rn.copy(this),e),Math.round(tt(rn.r*255,0,255))*65536+Math.round(tt(rn.g*255,0,255))*256+Math.round(tt(rn.b*255,0,255))}getHexString(e=Ht){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ct.workingColorSpace){ct.workingToColorSpace(rn.copy(this),t);let i=rn.r,s=rn.g,r=rn.b,a=Math.max(i,s,r),o=Math.min(i,s,r),l,c,u=(o+a)/2;if(o===a)l=0,c=0;else{let d=a-o;switch(c=u<=.5?d/(a+o):d/(2-a-o),a){case i:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-i)/d+2;break;case r:l=(i-s)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=ct.workingColorSpace){return ct.workingToColorSpace(rn.copy(this),t),e.r=rn.r,e.g=rn.g,e.b=rn.b,e}getStyle(e=Ht){ct.workingToColorSpace(rn.copy(this),e);let t=rn.r,i=rn.g,s=rn.b;return e!==Ht?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(Si),this.setHSL(Si.h+e,Si.s+t,Si.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Si),e.getHSL(Ua);let i=rl(Si.h,Ua.h,t),s=rl(Si.s,Ua.s,t),r=rl(Si.l,Ua.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},rn=new Ye;Ye.NAMES=Df;var lp=0,ui=class extends hi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:lp++}),this.uuid=Qi(),this.name="",this.type="Material",this.blending=Gi,this.side=li,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ja,this.blendDst=Qa,this.blendEquation=Ai,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ye(0,0,0),this.blendAlpha=0,this.depthFunc=Wi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Bl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Hi,this.stencilZFail=Hi,this.stencilZPass=Hi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Gi&&(i.blending=this.blending),this.side!==li&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==ja&&(i.blendSrc=this.blendSrc),this.blendDst!==Qa&&(i.blendDst=this.blendDst),this.blendEquation!==Ai&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Wi&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Bl&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Hi&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Hi&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Hi&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},qi=class extends ui{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ye(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new mn,this.combine=Fo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var kt=new I,Na=new le,hp=0,Vt=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:hp++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=zl,this.updateRanges=[],this.gpuType=Ln,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Na.fromBufferAttribute(this,t),Na.applyMatrix3(e),this.setXY(t,Na.x,Na.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)kt.fromBufferAttribute(this,t),kt.applyMatrix3(e),this.setXYZ(t,kt.x,kt.y,kt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)kt.fromBufferAttribute(this,t),kt.applyMatrix4(e),this.setXYZ(t,kt.x,kt.y,kt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)kt.fromBufferAttribute(this,t),kt.applyNormalMatrix(e),this.setXYZ(t,kt.x,kt.y,kt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)kt.fromBufferAttribute(this,t),kt.transformDirection(e),this.setXYZ(t,kt.x,kt.y,kt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=ar(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=dn(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=ar(t,this.array)),t}setX(e,t){return this.normalized&&(t=dn(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=ar(t,this.array)),t}setY(e,t){return this.normalized&&(t=dn(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=ar(t,this.array)),t}setZ(e,t){return this.normalized&&(t=dn(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=ar(t,this.array)),t}setW(e,t){return this.normalized&&(t=dn(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=dn(t,this.array),i=dn(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=dn(t,this.array),i=dn(i,this.array),s=dn(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=dn(t,this.array),i=dn(i,this.array),s=dn(s,this.array),r=dn(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==zl&&(e.usage=this.usage),e}};var Sr=class extends Vt{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var Er=class extends Vt{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var lt=class extends Vt{constructor(e,t,i){super(new Float32Array(e),t,i)}},up=0,Pn=new Qe,El=new Gt,Ss=new I,Mn=new En,hr=new En,$t=new I,Zt=class n extends hi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:up++}),this.uuid=Qi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(oh(e)?Er:Sr)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Ze().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Pn.makeRotationFromQuaternion(e),this.applyMatrix4(Pn),this}rotateX(e){return Pn.makeRotationX(e),this.applyMatrix4(Pn),this}rotateY(e){return Pn.makeRotationY(e),this.applyMatrix4(Pn),this}rotateZ(e){return Pn.makeRotationZ(e),this.applyMatrix4(Pn),this}translate(e,t,i){return Pn.makeTranslation(e,t,i),this.applyMatrix4(Pn),this}scale(e,t,i){return Pn.makeScale(e,t,i),this.applyMatrix4(Pn),this}lookAt(e){return El.lookAt(e),El.updateMatrix(),this.applyMatrix4(El.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ss).negate(),this.translate(Ss.x,Ss.y,Ss.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new lt(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new En);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];Mn.setFromBufferAttribute(r),this.morphTargetsRelative?($t.addVectors(this.boundingBox.min,Mn.min),this.boundingBox.expandByPoint($t),$t.addVectors(this.boundingBox.max,Mn.max),this.boundingBox.expandByPoint($t)):(this.boundingBox.expandByPoint(Mn.min),this.boundingBox.expandByPoint(Mn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Kn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new I,1/0);return}if(e){let i=this.boundingSphere.center;if(Mn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];hr.setFromBufferAttribute(o),this.morphTargetsRelative?($t.addVectors(Mn.min,hr.min),Mn.expandByPoint($t),$t.addVectors(Mn.max,hr.max),Mn.expandByPoint($t)):(Mn.expandByPoint(hr.min),Mn.expandByPoint(hr.max))}Mn.getCenter(i);let s=0;for(let r=0,a=e.count;r<a;r++)$t.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared($t));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)$t.fromBufferAttribute(o,c),l&&(Ss.fromBufferAttribute(e,c),$t.add(Ss)),s=Math.max(s,i.distanceToSquared($t))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Vt(new Float32Array(4*i.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let R=0;R<i.count;R++)o[R]=new I,l[R]=new I;let c=new I,u=new I,d=new I,h=new le,f=new le,m=new le,_=new I,g=new I;function p(R,S,M){c.fromBufferAttribute(i,R),u.fromBufferAttribute(i,S),d.fromBufferAttribute(i,M),h.fromBufferAttribute(r,R),f.fromBufferAttribute(r,S),m.fromBufferAttribute(r,M),u.sub(c),d.sub(c),f.sub(h),m.sub(h);let L=1/(f.x*m.y-m.x*f.y);isFinite(L)&&(_.copy(u).multiplyScalar(m.y).addScaledVector(d,-f.y).multiplyScalar(L),g.copy(d).multiplyScalar(f.x).addScaledVector(u,-m.x).multiplyScalar(L),o[R].add(_),o[S].add(_),o[M].add(_),l[R].add(g),l[S].add(g),l[M].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let R=0,S=v.length;R<S;++R){let M=v[R],L=M.start,N=M.count;for(let B=L,G=L+N;B<G;B+=3)p(e.getX(B+0),e.getX(B+1),e.getX(B+2))}let y=new I,x=new I,T=new I,w=new I;function C(R){T.fromBufferAttribute(s,R),w.copy(T);let S=o[R];y.copy(S),y.sub(T.multiplyScalar(T.dot(S))).normalize(),x.crossVectors(w,S);let L=x.dot(l[R])<0?-1:1;a.setXYZW(R,y.x,y.y,y.z,L)}for(let R=0,S=v.length;R<S;++R){let M=v[R],L=M.start,N=M.count;for(let B=L,G=L+N;B<G;B+=3)C(e.getX(B+0)),C(e.getX(B+1)),C(e.getX(B+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Vt(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let h=0,f=i.count;h<f;h++)i.setXYZ(h,0,0,0);let s=new I,r=new I,a=new I,o=new I,l=new I,c=new I,u=new I,d=new I;if(e)for(let h=0,f=e.count;h<f;h+=3){let m=e.getX(h+0),_=e.getX(h+1),g=e.getX(h+2);s.fromBufferAttribute(t,m),r.fromBufferAttribute(t,_),a.fromBufferAttribute(t,g),u.subVectors(a,r),d.subVectors(s,r),u.cross(d),o.fromBufferAttribute(i,m),l.fromBufferAttribute(i,_),c.fromBufferAttribute(i,g),o.add(u),l.add(u),c.add(u),i.setXYZ(m,o.x,o.y,o.z),i.setXYZ(_,l.x,l.y,l.z),i.setXYZ(g,c.x,c.y,c.z)}else for(let h=0,f=t.count;h<f;h+=3)s.fromBufferAttribute(t,h+0),r.fromBufferAttribute(t,h+1),a.fromBufferAttribute(t,h+2),u.subVectors(a,r),d.subVectors(s,r),u.cross(d),i.setXYZ(h+0,u.x,u.y,u.z),i.setXYZ(h+1,u.x,u.y,u.z),i.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)$t.fromBufferAttribute(e,t),$t.normalize(),e.setXYZ(t,$t.x,$t.y,$t.z)}toNonIndexed(){function e(o,l){let c=o.array,u=o.itemSize,d=o.normalized,h=new c.constructor(l.length*u),f=0,m=0;for(let _=0,g=l.length;_<g;_++){o.isInterleavedBufferAttribute?f=l[_]*o.data.stride+o.offset:f=l[_]*u;for(let p=0;p<u;p++)h[m++]=c[f++]}return new Vt(h,u,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,i);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let u=0,d=c.length;u<d;u++){let h=c[u],f=e(h,i);l.push(f)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let d=0,h=c.length;d<h;d++){let f=c[d];u.push(f.toJSON(e.data))}u.length>0&&(s[l]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(t))}let r=e.morphAttributes;for(let c in r){let u=[],d=r[c];for(let h=0,f=d.length;h<f;h++)u.push(d[h].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,u=a.length;c<u;c++){let d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Eu=new Qe,zi=new br,Fa=new Kn,wu=new I,Oa=new I,Ba=new I,za=new I,wl=new I,ka=new I,Tu=new I,Ha=new I,et=class extends Gt{constructor(e=new Zt,t=new qi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){ka.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let u=o[l],d=r[l];u!==0&&(wl.fromBufferAttribute(d,e),a?ka.addScaledVector(wl,u):ka.addScaledVector(wl.sub(t),u))}t.add(ka)}return t}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Fa.copy(i.boundingSphere),Fa.applyMatrix4(r),zi.copy(e.ray).recast(e.near),!(Fa.containsPoint(zi.origin)===!1&&(zi.intersectSphere(Fa,wu)===null||zi.origin.distanceToSquared(wu)>(e.far-e.near)**2))&&(Eu.copy(r).invert(),zi.copy(e.ray).applyMatrix4(Eu),!(i.boundingBox!==null&&zi.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,zi)))}_computeIntersections(e,t,i){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,d=r.attributes.normal,h=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,_=h.length;m<_;m++){let g=h[m],p=a[g.materialIndex],v=Math.max(g.start,f.start),y=Math.min(o.count,Math.min(g.start+g.count,f.start+f.count));for(let x=v,T=y;x<T;x+=3){let w=o.getX(x),C=o.getX(x+1),R=o.getX(x+2);s=Va(this,p,e,i,c,u,d,w,C,R),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let m=Math.max(0,f.start),_=Math.min(o.count,f.start+f.count);for(let g=m,p=_;g<p;g+=3){let v=o.getX(g),y=o.getX(g+1),x=o.getX(g+2);s=Va(this,a,e,i,c,u,d,v,y,x),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let m=0,_=h.length;m<_;m++){let g=h[m],p=a[g.materialIndex],v=Math.max(g.start,f.start),y=Math.min(l.count,Math.min(g.start+g.count,f.start+f.count));for(let x=v,T=y;x<T;x+=3){let w=x,C=x+1,R=x+2;s=Va(this,p,e,i,c,u,d,w,C,R),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let m=Math.max(0,f.start),_=Math.min(l.count,f.start+f.count);for(let g=m,p=_;g<p;g+=3){let v=g,y=g+1,x=g+2;s=Va(this,a,e,i,c,u,d,v,y,x),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}};function fp(n,e,t,i,s,r,a,o){let l;if(e.side===en?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,e.side===li,o),l===null)return null;Ha.copy(o),Ha.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(Ha);return c<t.near||c>t.far?null:{distance:c,point:Ha.clone(),object:n}}function Va(n,e,t,i,s,r,a,o,l,c){n.getVertexPosition(o,Oa),n.getVertexPosition(l,Ba),n.getVertexPosition(c,za);let u=fp(n,e,t,i,Oa,Ba,za,Tu);if(u){let d=new I;wi.getBarycoord(Tu,Oa,Ba,za,d),s&&(u.uv=wi.getInterpolatedAttribute(s,o,l,c,d,new le)),r&&(u.uv1=wi.getInterpolatedAttribute(r,o,l,c,d,new le)),a&&(u.normal=wi.getInterpolatedAttribute(a,o,l,c,d,new I),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let h={a:o,b:l,c,normal:new I,materialIndex:0};wi.getNormal(Oa,Ba,za,h.normal),u.face=h,u.barycoord=d}return u}var Jt=class n extends Zt{constructor(e=1,t=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],u=[],d=[],h=0,f=0;m("z","y","x",-1,-1,i,t,e,a,r,0),m("z","y","x",1,-1,i,t,-e,a,r,1),m("x","z","y",1,1,e,i,t,s,a,2),m("x","z","y",1,-1,e,i,-t,s,a,3),m("x","y","z",1,-1,e,t,i,s,r,4),m("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new lt(c,3)),this.setAttribute("normal",new lt(u,3)),this.setAttribute("uv",new lt(d,2));function m(_,g,p,v,y,x,T,w,C,R,S){let M=x/C,L=T/R,N=x/2,B=T/2,G=w/2,q=C+1,W=R+1,ne=0,V=0,de=new I;for(let be=0;be<W;be++){let Ee=be*L-B;for(let $e=0;$e<q;$e++){let at=$e*M-N;de[_]=at*v,de[g]=Ee*y,de[p]=G,c.push(de.x,de.y,de.z),de[_]=0,de[g]=0,de[p]=w>0?1:-1,u.push(de.x,de.y,de.z),d.push($e/C),d.push(1-be/R),ne+=1}}for(let be=0;be<R;be++)for(let Ee=0;Ee<C;Ee++){let $e=h+Ee+q*be,at=h+Ee+q*(be+1),_t=h+(Ee+1)+q*(be+1),ot=h+(Ee+1)+q*be;l.push($e,at,ot),l.push(at,_t,ot),V+=6}o.addGroup(f,V,S),f+=V,h+=ne}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function es(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone():Array.isArray(s)?e[t][i]=s.slice():e[t][i]=s}}return e}function on(n){let e={};for(let t=0;t<n.length;t++){let i=es(n[t]);for(let s in i)e[s]=i[s]}return e}function dp(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function ch(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ct.workingColorSpace}var Uf={clone:es,merge:on},pp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,mp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,kn=class extends ui{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=pp,this.fragmentShader=mp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=es(e.uniforms),this.uniformsGroups=dp(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},wr=class extends Gt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Qe,this.projectionMatrix=new Qe,this.projectionMatrixInverse=new Qe,this.coordinateSystem=Bn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Ei=new I,Au=new le,Ru=new le,Qt=class extends wr{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=io*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(sl*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return io*2*Math.atan(Math.tan(sl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Ei.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ei.x,Ei.y).multiplyScalar(-e/Ei.z),Ei.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Ei.x,Ei.y).multiplyScalar(-e/Ei.z)}getViewSize(e,t){return this.getViewBounds(e,Au,Ru),t.subVectors(Ru,Au)}setViewOffset(e,t,i,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(sl*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Es=-90,ws=1,oo=class extends Gt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Qt(Es,ws,e,t);s.layers=this.layers,this.add(s);let r=new Qt(Es,ws,e,t);r.layers=this.layers,this.add(r);let a=new Qt(Es,ws,e,t);a.layers=this.layers,this.add(a);let o=new Qt(Es,ws,e,t);o.layers=this.layers,this.add(o);let l=new Qt(Es,ws,e,t);l.layers=this.layers,this.add(l);let c=new Qt(Es,ws,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===Bn)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===vr)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,u]=this.children,d=e.getRenderTarget(),h=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let _=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,s),e.render(t,r),e.setRenderTarget(i,1,s),e.render(t,a),e.setRenderTarget(i,2,s),e.render(t,o),e.setRenderTarget(i,3,s),e.render(t,l),e.setRenderTarget(i,4,s),e.render(t,c),i.texture.generateMipmaps=_,e.setRenderTarget(i,5,s),e.render(t,u),e.setRenderTarget(d,h,f),e.xr.enabled=m,i.texture.needsPMREMUpdate=!0}},Tr=class extends an{constructor(e=[],t=Ki,i,s,r,a,o,l,c,u){super(e,t,i,s,r,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},co=class extends Jn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new Tr(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Jt(5,5,5),r=new kn({name:"CubemapFromEquirect",uniforms:es(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:en,blending:pi});r.uniforms.tEquirect.value=t;let a=new et(s,r),o=t.minFilter;return t.minFilter===Pi&&(t.minFilter=zn),new oo(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,s);e.setRenderTarget(r)}},Dt=class extends Gt{constructor(){super(),this.isGroup=!0,this.type="Group"}},gp={type:"move"},Ds=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Dt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Dt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Dt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let _ of e.hand.values()){let g=t.getJointPose(_,i),p=this._getHandJoint(c,_);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let u=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],h=u.position.distanceTo(d.position),f=.02,m=.005;c.inputState.pinching&&h>f+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&h<=f-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(gp)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Dt;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}};var Yi=class extends Gt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new mn,this.environmentIntensity=1,this.environmentRotation=new mn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var Cu=new I,Iu=new dt,Pu=new dt,_p=new I,Lu=new Qe,Ga=new I,Tl=new Kn,Du=new Qe,Al=new br,Ar=class extends et{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Ul,this.bindMatrix=new Qe,this.bindMatrixInverse=new Qe,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new En),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,Ga),this.boundingBox.expandByPoint(Ga)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Kn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,Ga),this.boundingSphere.expandByPoint(Ga)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let i=this.material,s=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Tl.copy(this.boundingSphere),Tl.applyMatrix4(s),e.ray.intersectsSphere(Tl)!==!1&&(Du.copy(s).invert(),Al.copy(e.ray).applyMatrix4(Du),!(this.boundingBox!==null&&Al.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Al)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new dt,t=this.geometry.attributes.skinWeight;for(let i=0,s=t.count;i<s;i++){e.fromBufferAttribute(t,i);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(i,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Ul?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===vf?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let i=this.skeleton,s=this.geometry;Iu.fromBufferAttribute(s.attributes.skinIndex,e),Pu.fromBufferAttribute(s.attributes.skinWeight,e),Cu.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){let a=Pu.getComponent(r);if(a!==0){let o=Iu.getComponent(r);Lu.multiplyMatrices(i.bones[o].matrixWorld,i.boneInverses[o]),t.addScaledVector(_p.copy(Cu).applyMatrix4(Lu),a)}}return t.applyMatrix4(this.bindMatrixInverse)}},Us=class extends Gt{constructor(){super(),this.isBone=!0,this.type="Bone"}},Rr=class extends an{constructor(e=null,t=1,i=1,s,r,a,o,l,c=pn,u=pn,d,h){super(null,a,o,l,c,u,s,r,d,h),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Uu=new Qe,xp=new Qe,Cr=class n{constructor(e=[],t=[]){this.uuid=Qi(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,s=this.bones.length;i<s;i++)this.boneInverses.push(new Qe)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let i=new Qe;this.bones[e]&&i.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&i.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){let e=this.bones,t=this.boneInverses,i=this.boneMatrices,s=this.boneTexture;for(let r=0,a=e.length;r<a;r++){let o=e[r]?e[r].matrixWorld:xp;Uu.multiplyMatrices(o,t[r]),Uu.toArray(i,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new n(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let i=new Rr(t,e,e,An,Ln);return i.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=i,this}getBoneByName(e){for(let t=0,i=this.bones.length;t<i;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let i=0,s=e.bones.length;i<s;i++){let r=e.bones[i],a=t[r];a===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),a=new Us),this.bones.push(a),this.boneInverses.push(new Qe().fromArray(e.boneInverses[i]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,i=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let a=t[s];e.bones.push(a.uuid);let o=i[s];e.boneInverses.push(o.toArray())}return e}},Ir=class extends Vt{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Ts=new Qe,Nu=new Qe,Wa=[],Fu=new En,vp=new Qe,ur=new et,fr=new Kn,Hn=class extends et{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Ir(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,vp)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new En),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Ts),Fu.copy(e.boundingBox).applyMatrix4(Ts),this.boundingBox.union(Fu)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Kn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Ts),fr.copy(e.boundingSphere).applyMatrix4(Ts),this.boundingSphere.union(fr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=e*r+1;for(let o=0;o<i.length;o++)i[o]=s[a+o]}raycast(e,t){let i=this.matrixWorld,s=this.count;if(ur.geometry=this.geometry,ur.material=this.material,ur.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),fr.copy(this.boundingSphere),fr.applyMatrix4(i),e.ray.intersectsSphere(fr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ts),Nu.multiplyMatrices(i,Ts),ur.matrixWorld=Nu,ur.raycast(e,Wa);for(let a=0,o=Wa.length;a<o;a++){let l=Wa[a];l.instanceId=r,l.object=this,t.push(l)}Wa.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Ir(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Rr(new Float32Array(s*this.count),s,this.count,Wo,Ln));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<i.length;c++)a+=i[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;r[l]=o,r.set(i,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Rl=new I,yp=new I,bp=new Ze,Zn=class{constructor(e=new I(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=Rl.subVectors(i,t).cross(yp.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(Rl),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||bp.getNormalMatrix(e),s=this.coplanarPoint(Rl).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},ki=new Kn,Mp=new le(.5,.5),Xa=new I,Ns=class{constructor(e=new Zn,t=new Zn,i=new Zn,s=new Zn,r=new Zn,a=new Zn){this.planes=[e,t,i,s,r,a]}set(e,t,i,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Bn,i=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],u=r[4],d=r[5],h=r[6],f=r[7],m=r[8],_=r[9],g=r[10],p=r[11],v=r[12],y=r[13],x=r[14],T=r[15];if(s[0].setComponents(c-a,f-u,p-m,T-v).normalize(),s[1].setComponents(c+a,f+u,p+m,T+v).normalize(),s[2].setComponents(c+o,f+d,p+_,T+y).normalize(),s[3].setComponents(c-o,f-d,p-_,T-y).normalize(),i)s[4].setComponents(l,h,g,x).normalize(),s[5].setComponents(c-l,f-h,p-g,T-x).normalize();else if(s[4].setComponents(c-l,f-h,p-g,T-x).normalize(),t===Bn)s[5].setComponents(c+l,f+h,p+g,T+x).normalize();else if(t===vr)s[5].setComponents(l,h,g,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ki.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ki.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ki)}intersectsSprite(e){ki.center.set(0,0,0);let t=Mp.distanceTo(e.center);return ki.radius=.7071067811865476+t,ki.applyMatrix4(e.matrixWorld),this.intersectsSphere(ki)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(Xa.x=s.normal.x>0?e.max.x:e.min.x,Xa.y=s.normal.y>0?e.max.y:e.min.y,Xa.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Xa)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Pr=class extends an{constructor(e,t,i,s,r,a,o,l,c){super(e,t,i,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Lr=class extends an{constructor(e,t,i=Li,s,r,a,o=pn,l=pn,c,u=Cs,d=1){if(u!==Cs&&u!==Ws)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:e,height:t,depth:d};super(h,s,r,a,o,l,u,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Ls(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Dr=class extends an{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Vn=class n extends Zt{constructor(e=1,t=1,i=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:i,radialSegments:s,heightSegments:r},t=Math.max(0,t),i=Math.max(1,Math.floor(i)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let a=[],o=[],l=[],c=[],u=t/2,d=Math.PI/2*e,h=t,f=2*d+h,m=i*2+r,_=s+1,g=new I,p=new I;for(let v=0;v<=m;v++){let y=0,x=0,T=0,w=0;if(v<=i){let S=v/i,M=S*Math.PI/2;x=-u-e*Math.cos(M),T=e*Math.sin(M),w=-e*Math.cos(M),y=S*d}else if(v<=i+r){let S=(v-i)/r;x=-u+S*t,T=e,w=0,y=d+S*h}else{let S=(v-i-r)/i,M=S*Math.PI/2;x=u+e*Math.sin(M),T=e*Math.cos(M),w=e*Math.sin(M),y=d+h+S*d}let C=Math.max(0,Math.min(1,y/f)),R=0;v===0?R=.5/s:v===m&&(R=-.5/s);for(let S=0;S<=s;S++){let M=S/s,L=M*Math.PI*2,N=Math.sin(L),B=Math.cos(L);p.x=-T*B,p.y=x,p.z=T*N,o.push(p.x,p.y,p.z),g.set(-T*B,w,T*N),g.normalize(),l.push(g.x,g.y,g.z),c.push(M+R,C)}if(v>0){let S=(v-1)*_;for(let M=0;M<s;M++){let L=S+M,N=S+M+1,B=v*_+M,G=v*_+M+1;a.push(L,N,B),a.push(N,G,B)}}}this.setIndex(a),this.setAttribute("position",new lt(o,3)),this.setAttribute("normal",new lt(l,3)),this.setAttribute("uv",new lt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}};var Wt=class n extends Zt{constructor(e=1,t=1,i=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let u=[],d=[],h=[],f=[],m=0,_=[],g=i/2,p=0;v(),a===!1&&(e>0&&y(!0),t>0&&y(!1)),this.setIndex(u),this.setAttribute("position",new lt(d,3)),this.setAttribute("normal",new lt(h,3)),this.setAttribute("uv",new lt(f,2));function v(){let x=new I,T=new I,w=0,C=(t-e)/i;for(let R=0;R<=r;R++){let S=[],M=R/r,L=M*(t-e)+e;for(let N=0;N<=s;N++){let B=N/s,G=B*l+o,q=Math.sin(G),W=Math.cos(G);T.x=L*q,T.y=-M*i+g,T.z=L*W,d.push(T.x,T.y,T.z),x.set(q,C,W).normalize(),h.push(x.x,x.y,x.z),f.push(B,1-M),S.push(m++)}_.push(S)}for(let R=0;R<s;R++)for(let S=0;S<r;S++){let M=_[S][R],L=_[S+1][R],N=_[S+1][R+1],B=_[S][R+1];(e>0||S!==0)&&(u.push(M,L,B),w+=3),(t>0||S!==r-1)&&(u.push(L,N,B),w+=3)}c.addGroup(p,w,0),p+=w}function y(x){let T=m,w=new le,C=new I,R=0,S=x===!0?e:t,M=x===!0?1:-1;for(let N=1;N<=s;N++)d.push(0,g*M,0),h.push(0,M,0),f.push(.5,.5),m++;let L=m;for(let N=0;N<=s;N++){let G=N/s*l+o,q=Math.cos(G),W=Math.sin(G);C.x=S*W,C.y=g*M,C.z=S*q,d.push(C.x,C.y,C.z),h.push(0,M,0),w.x=q*.5+.5,w.y=W*.5*M+.5,f.push(w.x,w.y),m++}for(let N=0;N<s;N++){let B=T+N,G=L+N;x===!0?u.push(G,G+1,B):u.push(G+1,G,B),R+=3}c.addGroup(p,R,x===!0?1:2),p+=R}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Ur=class n extends Wt{constructor(e=1,t=1,i=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,i,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new n(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Nr=class n extends Zt{constructor(e=[],t=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:s};let r=[],a=[];o(s),c(i),u(),this.setAttribute("position",new lt(r,3)),this.setAttribute("normal",new lt(r.slice(),3)),this.setAttribute("uv",new lt(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(v){let y=new I,x=new I,T=new I;for(let w=0;w<t.length;w+=3)f(t[w+0],y),f(t[w+1],x),f(t[w+2],T),l(y,x,T,v)}function l(v,y,x,T){let w=T+1,C=[];for(let R=0;R<=w;R++){C[R]=[];let S=v.clone().lerp(x,R/w),M=y.clone().lerp(x,R/w),L=w-R;for(let N=0;N<=L;N++)N===0&&R===w?C[R][N]=S:C[R][N]=S.clone().lerp(M,N/L)}for(let R=0;R<w;R++)for(let S=0;S<2*(w-R)-1;S++){let M=Math.floor(S/2);S%2===0?(h(C[R][M+1]),h(C[R+1][M]),h(C[R][M])):(h(C[R][M+1]),h(C[R+1][M+1]),h(C[R+1][M]))}}function c(v){let y=new I;for(let x=0;x<r.length;x+=3)y.x=r[x+0],y.y=r[x+1],y.z=r[x+2],y.normalize().multiplyScalar(v),r[x+0]=y.x,r[x+1]=y.y,r[x+2]=y.z}function u(){let v=new I;for(let y=0;y<r.length;y+=3){v.x=r[y+0],v.y=r[y+1],v.z=r[y+2];let x=g(v)/2/Math.PI+.5,T=p(v)/Math.PI+.5;a.push(x,1-T)}m(),d()}function d(){for(let v=0;v<a.length;v+=6){let y=a[v+0],x=a[v+2],T=a[v+4],w=Math.max(y,x,T),C=Math.min(y,x,T);w>.9&&C<.1&&(y<.2&&(a[v+0]+=1),x<.2&&(a[v+2]+=1),T<.2&&(a[v+4]+=1))}}function h(v){r.push(v.x,v.y,v.z)}function f(v,y){let x=v*3;y.x=e[x+0],y.y=e[x+1],y.z=e[x+2]}function m(){let v=new I,y=new I,x=new I,T=new I,w=new le,C=new le,R=new le;for(let S=0,M=0;S<r.length;S+=9,M+=6){v.set(r[S+0],r[S+1],r[S+2]),y.set(r[S+3],r[S+4],r[S+5]),x.set(r[S+6],r[S+7],r[S+8]),w.set(a[M+0],a[M+1]),C.set(a[M+2],a[M+3]),R.set(a[M+4],a[M+5]),T.copy(v).add(y).add(x).divideScalar(3);let L=g(T);_(w,M+0,v,L),_(C,M+2,y,L),_(R,M+4,x,L)}}function _(v,y,x,T){T<0&&v.x===1&&(a[y]=v.x-1),x.x===0&&x.z===0&&(a[y]=T/2/Math.PI+.5)}function g(v){return Math.atan2(v.z,-v.x)}function p(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.details)}};var wn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)i=this.getPoint(a/e),r+=i.distanceTo(s),t.push(r),s=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let i=this.getLengths(),s=0,r=i.length,a;t?a=t:a=e*i[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=i[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===a)return s/(r-1);let u=i[s],h=i[s+1]-u,f=(a-u)/h;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new le:new I);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){let i=new I,s=[],r=[],a=[],o=new I,l=new Qe;for(let f=0;f<=e;f++){let m=f/e;s[f]=this.getTangentAt(m,new I)}r[0]=new I,a[0]=new I;let c=Number.MAX_VALUE,u=Math.abs(s[0].x),d=Math.abs(s[0].y),h=Math.abs(s[0].z);u<=c&&(c=u,i.set(1,0,0)),d<=c&&(c=d,i.set(0,1,0)),h<=c&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();let m=Math.acos(tt(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,m))}a[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos(tt(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(f=-f);for(let m=1;m<=e;m++)r[m].applyMatrix4(l.makeRotationAxis(s[m],f*m)),a[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Fs=class extends wn{constructor(e=0,t=0,i=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new le){let i=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let u=Math.cos(this.aRotation),d=Math.sin(this.aRotation),h=l-this.aX,f=c-this.aY;l=h*u-f*d+this.aX,c=h*d+f*u+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},lo=class extends Fs{constructor(e,t,i,s,r,a){super(e,t,i,i,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function lh(){let n=0,e=0,t=0,i=0;function s(r,a,o,l){n=r,e=o,t=-3*r+3*a-2*o-l,i=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,u,d){let h=(a-r)/c-(o-r)/(c+u)+(o-a)/u,f=(o-a)/u-(l-a)/(u+d)+(l-o)/d;h*=u,f*=u,s(a,o,h,f)},calc:function(r){let a=r*r,o=a*r;return n+e*r+t*a+i*o}}}var qa=new I,Cl=new lh,Il=new lh,Pl=new lh,Os=class extends wn{constructor(e=[],t=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=s}getPoint(e,t=new I){let i=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,u;this.closed||o>0?c=s[(o-1)%r]:(qa.subVectors(s[0],s[1]).add(s[0]),c=qa);let d=s[o%r],h=s[(o+1)%r];if(this.closed||o+2<r?u=s[(o+2)%r]:(qa.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=qa),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(d),f),_=Math.pow(d.distanceToSquared(h),f),g=Math.pow(h.distanceToSquared(u),f);_<1e-4&&(_=1),m<1e-4&&(m=_),g<1e-4&&(g=_),Cl.initNonuniformCatmullRom(c.x,d.x,h.x,u.x,m,_,g),Il.initNonuniformCatmullRom(c.y,d.y,h.y,u.y,m,_,g),Pl.initNonuniformCatmullRom(c.z,d.z,h.z,u.z,m,_,g)}else this.curveType==="catmullrom"&&(Cl.initCatmullRom(c.x,d.x,h.x,u.x,this.tension),Il.initCatmullRom(c.y,d.y,h.y,u.y,this.tension),Pl.initCatmullRom(c.z,d.z,h.z,u.z,this.tension));return i.set(Cl.calc(l),Il.calc(l),Pl.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new I().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Ou(n,e,t,i,s){let r=(i-e)*.5,a=(s-t)*.5,o=n*n,l=n*o;return(2*t-2*i+r+a)*l+(-3*t+3*i-2*r-a)*o+r*n+t}function Sp(n,e){let t=1-n;return t*t*e}function Ep(n,e){return 2*(1-n)*n*e}function wp(n,e){return n*n*e}function mr(n,e,t,i){return Sp(n,e)+Ep(n,t)+wp(n,i)}function Tp(n,e){let t=1-n;return t*t*t*e}function Ap(n,e){let t=1-n;return 3*t*t*n*e}function Rp(n,e){return 3*(1-n)*n*n*e}function Cp(n,e){return n*n*n*e}function gr(n,e,t,i,s){return Tp(n,e)+Ap(n,t)+Rp(n,i)+Cp(n,s)}var Fr=class extends wn{constructor(e=new le,t=new le,i=new le,s=new le){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new le){let i=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(gr(e,s.x,r.x,a.x,o.x),gr(e,s.y,r.y,a.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ho=class extends wn{constructor(e=new I,t=new I,i=new I,s=new I){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new I){let i=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(gr(e,s.x,r.x,a.x,o.x),gr(e,s.y,r.y,a.y,o.y),gr(e,s.z,r.z,a.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Or=class extends wn{constructor(e=new le,t=new le){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new le){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new le){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},uo=class extends wn{constructor(e=new I,t=new I){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new I){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new I){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Br=class extends wn{constructor(e=new le,t=new le,i=new le){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new le){let i=t,s=this.v0,r=this.v1,a=this.v2;return i.set(mr(e,s.x,r.x,a.x),mr(e,s.y,r.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},zr=class extends wn{constructor(e=new I,t=new I,i=new I){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new I){let i=t,s=this.v0,r=this.v1,a=this.v2;return i.set(mr(e,s.x,r.x,a.x),mr(e,s.y,r.y,a.y),mr(e,s.z,r.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},kr=class extends wn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new le){let i=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],u=s[a>s.length-2?s.length-1:a+1],d=s[a>s.length-3?s.length-1:a+2];return i.set(Ou(o,l.x,c.x,u.x,d.x),Ou(o,l.y,c.y,u.y,d.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new le().fromArray(s))}return this}},fo=Object.freeze({__proto__:null,ArcCurve:lo,CatmullRomCurve3:Os,CubicBezierCurve:Fr,CubicBezierCurve3:ho,EllipseCurve:Fs,LineCurve:Or,LineCurve3:uo,QuadraticBezierCurve:Br,QuadraticBezierCurve3:zr,SplineCurve:kr}),po=class extends wn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new fo[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let a=s[r]-i,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,s=this.curves.length;i<s;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let u=l[c];i&&i.equals(u)||(t.push(u),i=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(new fo[s.type]().fromJSON(s))}return this}},Hr=class extends po{constructor(e){super(),this.type="Path",this.currentPoint=new le,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new Or(this.currentPoint.clone(),new le(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,s){let r=new Br(this.currentPoint.clone(),new le(e,t),new le(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(e,t,i,s,r,a){let o=new Fr(this.currentPoint.clone(),new le(e,t),new le(i,s),new le(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new kr(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,i,s,r,a),this}absarc(e,t,i,s,r,a){return this.absellipse(e,t,i,i,s,r,a),this}ellipse(e,t,i,s,r,a,o,l){let c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+c,t+u,i,s,r,a,o,l),this}absellipse(e,t,i,s,r,a,o,l){let c=new Fs(e,t,i,s,r,a,o,l);if(this.curves.length>0){let d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);let u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Ri=class extends Hr{constructor(e){super(e),this.uuid=Qi(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,s=this.holes.length;i<s;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(new Hr().fromJSON(s))}return this}};function Ip(n,e,t=2){let i=e&&e.length,s=i?e[0]*t:n.length,r=Nf(n,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(i&&(r=Np(n,e,r,t)),n.length>80*t){o=1/0,l=1/0;let u=-1/0,d=-1/0;for(let h=t;h<s;h+=t){let f=n[h],m=n[h+1];f<o&&(o=f),m<l&&(l=m),f>u&&(u=f),m>d&&(d=m)}c=Math.max(u-o,d-l),c=c!==0?32767/c:0}return Vr(r,a,t,o,l,c,0),a}function Nf(n,e,t,i,s){let r;if(s===qp(n,e,t,i)>0)for(let a=e;a<t;a+=i)r=Bu(a/i|0,n[a],n[a+1],r);else for(let a=t-i;a>=e;a-=i)r=Bu(a/i|0,n[a],n[a+1],r);return r&&Bs(r,r.next)&&(Wr(r),r=r.next),r}function $i(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(Bs(t,t.next)||Lt(t.prev,t,t.next)===0)){if(Wr(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function Vr(n,e,t,i,s,r,a){if(!n)return;!a&&r&&kp(n,i,s,r);let o=n;for(;n.prev!==n.next;){let l=n.prev,c=n.next;if(r?Lp(n,i,s,r):Pp(n)){e.push(l.i,n.i,c.i),Wr(n),n=c.next,o=c.next;continue}if(n=c,n===o){a?a===1?(n=Dp($i(n),e),Vr(n,e,t,i,s,r,2)):a===2&&Up(n,e,t,i,s,r):Vr($i(n),e,t,i,s,r,1);break}}}function Pp(n){let e=n.prev,t=n,i=n.next;if(Lt(e,t,i)>=0)return!1;let s=e.x,r=t.x,a=i.x,o=e.y,l=t.y,c=i.y,u=Math.min(s,r,a),d=Math.min(o,l,c),h=Math.max(s,r,a),f=Math.max(o,l,c),m=i.next;for(;m!==e;){if(m.x>=u&&m.x<=h&&m.y>=d&&m.y<=f&&pr(s,o,r,l,a,c,m.x,m.y)&&Lt(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function Lp(n,e,t,i){let s=n.prev,r=n,a=n.next;if(Lt(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,u=s.y,d=r.y,h=a.y,f=Math.min(o,l,c),m=Math.min(u,d,h),_=Math.max(o,l,c),g=Math.max(u,d,h),p=kl(f,m,e,t,i),v=kl(_,g,e,t,i),y=n.prevZ,x=n.nextZ;for(;y&&y.z>=p&&x&&x.z<=v;){if(y.x>=f&&y.x<=_&&y.y>=m&&y.y<=g&&y!==s&&y!==a&&pr(o,u,l,d,c,h,y.x,y.y)&&Lt(y.prev,y,y.next)>=0||(y=y.prevZ,x.x>=f&&x.x<=_&&x.y>=m&&x.y<=g&&x!==s&&x!==a&&pr(o,u,l,d,c,h,x.x,x.y)&&Lt(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;y&&y.z>=p;){if(y.x>=f&&y.x<=_&&y.y>=m&&y.y<=g&&y!==s&&y!==a&&pr(o,u,l,d,c,h,y.x,y.y)&&Lt(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;x&&x.z<=v;){if(x.x>=f&&x.x<=_&&x.y>=m&&x.y<=g&&x!==s&&x!==a&&pr(o,u,l,d,c,h,x.x,x.y)&&Lt(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function Dp(n,e){let t=n;do{let i=t.prev,s=t.next.next;!Bs(i,s)&&Of(i,t,t.next,s)&&Gr(i,s)&&Gr(s,i)&&(e.push(i.i,t.i,s.i),Wr(t),Wr(t.next),t=n=s),t=t.next}while(t!==n);return $i(t)}function Up(n,e,t,i,s,r){let a=n;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Gp(a,o)){let l=Bf(a,o);a=$i(a,a.next),l=$i(l,l.next),Vr(a,e,t,i,s,r,0),Vr(l,e,t,i,s,r,0);return}o=o.next}a=a.next}while(a!==n)}function Np(n,e,t,i){let s=[];for(let r=0,a=e.length;r<a;r++){let o=e[r]*i,l=r<a-1?e[r+1]*i:n.length,c=Nf(n,o,l,i,!1);c===c.next&&(c.steiner=!0),s.push(Vp(c))}s.sort(Fp);for(let r=0;r<s.length;r++)t=Op(s[r],t);return t}function Fp(n,e){let t=n.x-e.x;if(t===0&&(t=n.y-e.y,t===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=i-s}return t}function Op(n,e){let t=Bp(n,e);if(!t)return e;let i=Bf(t,n);return $i(i,i.next),$i(t,t.next)}function Bp(n,e){let t=e,i=n.x,s=n.y,r=-1/0,a;if(Bs(n,t))return t;do{if(Bs(n,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let d=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(d<=i&&d>r&&(r=d,a=t.x<t.next.x?t:t.next,d===i))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,l=a.x,c=a.y,u=1/0;t=a;do{if(i>=t.x&&t.x>=l&&i!==t.x&&Ff(s<c?i:r,s,l,c,s<c?r:i,s,t.x,t.y)){let d=Math.abs(s-t.y)/(i-t.x);Gr(t,n)&&(d<u||d===u&&(t.x>a.x||t.x===a.x&&zp(a,t)))&&(a=t,u=d)}t=t.next}while(t!==o);return a}function zp(n,e){return Lt(n.prev,n,e.prev)<0&&Lt(e.next,n,n.next)<0}function kp(n,e,t,i){let s=n;do s.z===0&&(s.z=kl(s.x,s.y,e,t,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,Hp(s)}function Hp(n){let e,t=1;do{let i=n,s;n=null;let r=null;for(e=0;i;){e++;let a=i,o=0;for(let c=0;c<t&&(o++,a=a.nextZ,!!a);c++);let l=t;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||i.z<=a.z)?(s=i,i=i.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=a}r.nextZ=null,t*=2}while(e>1);return n}function kl(n,e,t,i,s){return n=(n-t)*s|0,e=(e-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function Vp(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function Ff(n,e,t,i,s,r,a,o){return(s-a)*(e-o)>=(n-a)*(r-o)&&(n-a)*(i-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(i-o)}function pr(n,e,t,i,s,r,a,o){return!(n===a&&e===o)&&Ff(n,e,t,i,s,r,a,o)}function Gp(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!Wp(n,e)&&(Gr(n,e)&&Gr(e,n)&&Xp(n,e)&&(Lt(n.prev,n,e.prev)||Lt(n,e.prev,e))||Bs(n,e)&&Lt(n.prev,n,n.next)>0&&Lt(e.prev,e,e.next)>0)}function Lt(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function Bs(n,e){return n.x===e.x&&n.y===e.y}function Of(n,e,t,i){let s=$a(Lt(n,e,t)),r=$a(Lt(n,e,i)),a=$a(Lt(t,i,n)),o=$a(Lt(t,i,e));return!!(s!==r&&a!==o||s===0&&Ya(n,t,e)||r===0&&Ya(n,i,e)||a===0&&Ya(t,n,i)||o===0&&Ya(t,e,i))}function Ya(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function $a(n){return n>0?1:n<0?-1:0}function Wp(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&Of(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function Gr(n,e){return Lt(n.prev,n,n.next)<0?Lt(n,e,n.next)>=0&&Lt(n,n.prev,e)>=0:Lt(n,e,n.prev)<0||Lt(n,n.next,e)<0}function Xp(n,e){let t=n,i=!1,s=(n.x+e.x)/2,r=(n.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function Bf(n,e){let t=Hl(n.i,n.x,n.y),i=Hl(e.i,e.x,e.y),s=n.next,r=e.prev;return n.next=e,e.prev=n,t.next=s,s.prev=t,i.next=t,t.prev=i,r.next=i,i.prev=r,i}function Bu(n,e,t,i){let s=Hl(n,e,t);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function Wr(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Hl(n,e,t){return{i:n,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function qp(n,e,t,i){let s=0;for(let r=e,a=t-i;r<t;r+=i)s+=(n[a]-n[r])*(n[r+1]+n[a+1]),a=r;return s}var Vl=class{static triangulate(e,t,i=2){return Ip(e,t,i)}},Vi=class n{static area(e){let t=e.length,i=0;for(let s=t-1,r=0;r<t;s=r++)i+=e[s].x*e[r].y-e[r].x*e[s].y;return i*.5}static isClockWise(e){return n.area(e)<0}static triangulateShape(e,t){let i=[],s=[],r=[];zu(e),ku(i,e);let a=e.length;t.forEach(zu);for(let l=0;l<t.length;l++)s.push(a),a+=t[l].length,ku(i,t[l]);let o=Vl.triangulate(i,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function zu(n){let e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function ku(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}var Zi=class n extends Zt{constructor(e=new Ri([new le(.5,.5),new le(-.5,.5),new le(-.5,-.5),new le(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let i=this,s=[],r=[];for(let o=0,l=e.length;o<l;o++){let c=e[o];a(c)}this.setAttribute("position",new lt(s,3)),this.setAttribute("uv",new lt(r,2)),this.computeVertexNormals();function a(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,d=t.depth!==void 0?t.depth:1,h=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,m=t.bevelSize!==void 0?t.bevelSize:f-.1,_=t.bevelOffset!==void 0?t.bevelOffset:0,g=t.bevelSegments!==void 0?t.bevelSegments:3,p=t.extrudePath,v=t.UVGenerator!==void 0?t.UVGenerator:Yp,y,x=!1,T,w,C,R;p&&(y=p.getSpacedPoints(u),x=!0,h=!1,T=p.computeFrenetFrames(u,!1),w=new I,C=new I,R=new I),h||(g=0,f=0,m=0,_=0);let S=o.extractPoints(c),M=S.shape,L=S.holes;if(!Vi.isClockWise(M)){M=M.reverse();for(let ee=0,J=L.length;ee<J;ee++){let Z=L[ee];Vi.isClockWise(Z)&&(L[ee]=Z.reverse())}}function B(ee){let Z=10000000000000001e-36,$=ee[0];for(let ue=1;ue<=ee.length;ue++){let se=ue%ee.length,fe=ee[se],Xe=fe.x-$.x,We=fe.y-$.y,A=Xe*Xe+We*We,b=Math.max(Math.abs(fe.x),Math.abs(fe.y),Math.abs($.x),Math.abs($.y)),O=Z*b*b;if(A<=O){ee.splice(se,1),ue--;continue}$=fe}}B(M),L.forEach(B);let G=L.length,q=M;for(let ee=0;ee<G;ee++){let J=L[ee];M=M.concat(J)}function W(ee,J,Z){return J||console.error("THREE.ExtrudeGeometry: vec does not exist"),ee.clone().addScaledVector(J,Z)}let ne=M.length;function V(ee,J,Z){let $,ue,se,fe=ee.x-J.x,Xe=ee.y-J.y,We=Z.x-ee.x,A=Z.y-ee.y,b=fe*fe+Xe*Xe,O=fe*A-Xe*We;if(Math.abs(O)>Number.EPSILON){let H=Math.sqrt(b),Q=Math.sqrt(We*We+A*A),X=J.x-Xe/H,Pe=J.y+fe/H,he=Z.x-A/Q,Re=Z.y+We/Q,Ce=((he-X)*A-(Re-Pe)*We)/(fe*A-Xe*We);$=X+fe*Ce-ee.x,ue=Pe+Xe*Ce-ee.y;let re=$*$+ue*ue;if(re<=2)return new le($,ue);se=Math.sqrt(re/2)}else{let H=!1;fe>Number.EPSILON?We>Number.EPSILON&&(H=!0):fe<-Number.EPSILON?We<-Number.EPSILON&&(H=!0):Math.sign(Xe)===Math.sign(A)&&(H=!0),H?($=-Xe,ue=fe,se=Math.sqrt(b)):($=fe,ue=Xe,se=Math.sqrt(b/2))}return new le($/se,ue/se)}let de=[];for(let ee=0,J=q.length,Z=J-1,$=ee+1;ee<J;ee++,Z++,$++)Z===J&&(Z=0),$===J&&($=0),de[ee]=V(q[ee],q[Z],q[$]);let be=[],Ee,$e=de.concat();for(let ee=0,J=G;ee<J;ee++){let Z=L[ee];Ee=[];for(let $=0,ue=Z.length,se=ue-1,fe=$+1;$<ue;$++,se++,fe++)se===ue&&(se=0),fe===ue&&(fe=0),Ee[$]=V(Z[$],Z[se],Z[fe]);be.push(Ee),$e=$e.concat(Ee)}let at;if(g===0)at=Vi.triangulateShape(q,L);else{let ee=[],J=[];for(let Z=0;Z<g;Z++){let $=Z/g,ue=f*Math.cos($*Math.PI/2),se=m*Math.sin($*Math.PI/2)+_;for(let fe=0,Xe=q.length;fe<Xe;fe++){let We=W(q[fe],de[fe],se);Fe(We.x,We.y,-ue),$===0&&ee.push(We)}for(let fe=0,Xe=G;fe<Xe;fe++){let We=L[fe];Ee=be[fe];let A=[];for(let b=0,O=We.length;b<O;b++){let H=W(We[b],Ee[b],se);Fe(H.x,H.y,-ue),$===0&&A.push(H)}$===0&&J.push(A)}}at=Vi.triangulateShape(ee,J)}let _t=at.length,ot=m+_;for(let ee=0;ee<ne;ee++){let J=h?W(M[ee],$e[ee],ot):M[ee];x?(C.copy(T.normals[0]).multiplyScalar(J.x),w.copy(T.binormals[0]).multiplyScalar(J.y),R.copy(y[0]).add(C).add(w),Fe(R.x,R.y,R.z)):Fe(J.x,J.y,0)}for(let ee=1;ee<=u;ee++)for(let J=0;J<ne;J++){let Z=h?W(M[J],$e[J],ot):M[J];x?(C.copy(T.normals[ee]).multiplyScalar(Z.x),w.copy(T.binormals[ee]).multiplyScalar(Z.y),R.copy(y[ee]).add(C).add(w),Fe(R.x,R.y,R.z)):Fe(Z.x,Z.y,d/u*ee)}for(let ee=g-1;ee>=0;ee--){let J=ee/g,Z=f*Math.cos(J*Math.PI/2),$=m*Math.sin(J*Math.PI/2)+_;for(let ue=0,se=q.length;ue<se;ue++){let fe=W(q[ue],de[ue],$);Fe(fe.x,fe.y,d+Z)}for(let ue=0,se=L.length;ue<se;ue++){let fe=L[ue];Ee=be[ue];for(let Xe=0,We=fe.length;Xe<We;Xe++){let A=W(fe[Xe],Ee[Xe],$);x?Fe(A.x,A.y+y[u-1].y,y[u-1].x+Z):Fe(A.x,A.y,d+Z)}}}Y(),te();function Y(){let ee=s.length/3;if(h){let J=0,Z=ne*J;for(let $=0;$<_t;$++){let ue=at[$];Ae(ue[2]+Z,ue[1]+Z,ue[0]+Z)}J=u+g*2,Z=ne*J;for(let $=0;$<_t;$++){let ue=at[$];Ae(ue[0]+Z,ue[1]+Z,ue[2]+Z)}}else{for(let J=0;J<_t;J++){let Z=at[J];Ae(Z[2],Z[1],Z[0])}for(let J=0;J<_t;J++){let Z=at[J];Ae(Z[0]+ne*u,Z[1]+ne*u,Z[2]+ne*u)}}i.addGroup(ee,s.length/3-ee,0)}function te(){let ee=s.length/3,J=0;Se(q,J),J+=q.length;for(let Z=0,$=L.length;Z<$;Z++){let ue=L[Z];Se(ue,J),J+=ue.length}i.addGroup(ee,s.length/3-ee,1)}function Se(ee,J){let Z=ee.length;for(;--Z>=0;){let $=Z,ue=Z-1;ue<0&&(ue=ee.length-1);for(let se=0,fe=u+g*2;se<fe;se++){let Xe=ne*se,We=ne*(se+1),A=J+$+Xe,b=J+ue+Xe,O=J+ue+We,H=J+$+We;st(A,b,O,H)}}}function Fe(ee,J,Z){l.push(ee),l.push(J),l.push(Z)}function Ae(ee,J,Z){wt(ee),wt(J),wt(Z);let $=s.length/3,ue=v.generateTopUV(i,s,$-3,$-2,$-1);P(ue[0]),P(ue[1]),P(ue[2])}function st(ee,J,Z,$){wt(ee),wt(J),wt($),wt(J),wt(Z),wt($);let ue=s.length/3,se=v.generateSideWallUV(i,s,ue-6,ue-3,ue-2,ue-1);P(se[0]),P(se[1]),P(se[3]),P(se[1]),P(se[2]),P(se[3])}function wt(ee){s.push(l[ee*3+0]),s.push(l[ee*3+1]),s.push(l[ee*3+2])}function P(ee){r.push(ee.x),r.push(ee.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return $p(t,i,e)}static fromJSON(e,t){let i=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];i.push(o)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new fo[s.type]().fromJSON(s)),new n(i,e.options)}},Yp={generateTopUV:function(n,e,t,i,s){let r=e[t*3],a=e[t*3+1],o=e[i*3],l=e[i*3+1],c=e[s*3],u=e[s*3+1];return[new le(r,a),new le(o,l),new le(c,u)]},generateSideWallUV:function(n,e,t,i,s,r){let a=e[t*3],o=e[t*3+1],l=e[t*3+2],c=e[i*3],u=e[i*3+1],d=e[i*3+2],h=e[s*3],f=e[s*3+1],m=e[s*3+2],_=e[r*3],g=e[r*3+1],p=e[r*3+2];return Math.abs(o-u)<Math.abs(a-c)?[new le(a,1-l),new le(c,1-d),new le(h,1-m),new le(_,1-p)]:[new le(o,1-l),new le(u,1-d),new le(f,1-m),new le(g,1-p)]}};function $p(n,e,t){if(t.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];t.shapes.push(r.uuid)}else t.shapes.push(n.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Xr=class n extends Nr{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},qr=class n extends Zt{constructor(e=[new le(0,-.5),new le(.5,0),new le(0,.5)],t=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:s},t=Math.floor(t),s=tt(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],u=1/t,d=new I,h=new le,f=new I,m=new I,_=new I,g=0,p=0;for(let v=0;v<=e.length-1;v++)switch(v){case 0:g=e[v+1].x-e[v].x,p=e[v+1].y-e[v].y,f.x=p*1,f.y=-g,f.z=p*0,_.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case e.length-1:l.push(_.x,_.y,_.z);break;default:g=e[v+1].x-e[v].x,p=e[v+1].y-e[v].y,f.x=p*1,f.y=-g,f.z=p*0,m.copy(f),f.x+=_.x,f.y+=_.y,f.z+=_.z,f.normalize(),l.push(f.x,f.y,f.z),_.copy(m)}for(let v=0;v<=t;v++){let y=i+v*u*s,x=Math.sin(y),T=Math.cos(y);for(let w=0;w<=e.length-1;w++){d.x=e[w].x*x,d.y=e[w].y,d.z=e[w].x*T,a.push(d.x,d.y,d.z),h.x=v/t,h.y=w/(e.length-1),o.push(h.x,h.y);let C=l[3*w+0]*x,R=l[3*w+1],S=l[3*w+0]*T;c.push(C,R,S)}}for(let v=0;v<t;v++)for(let y=0;y<e.length-1;y++){let x=y+v*e.length,T=x,w=x+e.length,C=x+e.length+1,R=x+1;r.push(T,w,R),r.push(C,R,w)}this.setIndex(r),this.setAttribute("position",new lt(a,3)),this.setAttribute("uv",new lt(o,2)),this.setAttribute("normal",new lt(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.points,e.segments,e.phiStart,e.phiLength)}},Yr=class n extends Nr{constructor(e=1,t=0){let i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},fi=class n extends Zt{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(i),l=Math.floor(s),c=o+1,u=l+1,d=e/o,h=t/l,f=[],m=[],_=[],g=[];for(let p=0;p<u;p++){let v=p*h-a;for(let y=0;y<c;y++){let x=y*d-r;m.push(x,-v,0),_.push(0,0,1),g.push(y/o),g.push(1-p/l)}}for(let p=0;p<l;p++)for(let v=0;v<o;v++){let y=v+c*p,x=v+c*(p+1),T=v+1+c*(p+1),w=v+1+c*p;f.push(y,x,w),f.push(x,T,w)}this.setIndex(f),this.setAttribute("position",new lt(m,3)),this.setAttribute("normal",new lt(_,3)),this.setAttribute("uv",new lt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}};var jn=class n extends Zt{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),c=0,u=[],d=new I,h=new I,f=[],m=[],_=[],g=[];for(let p=0;p<=i;p++){let v=[],y=p/i,x=0;p===0&&a===0?x=.5/t:p===i&&l===Math.PI&&(x=-.5/t);for(let T=0;T<=t;T++){let w=T/t;d.x=-e*Math.cos(s+w*r)*Math.sin(a+y*o),d.y=e*Math.cos(a+y*o),d.z=e*Math.sin(s+w*r)*Math.sin(a+y*o),m.push(d.x,d.y,d.z),h.copy(d).normalize(),_.push(h.x,h.y,h.z),g.push(w+x,1-y),v.push(c++)}u.push(v)}for(let p=0;p<i;p++)for(let v=0;v<t;v++){let y=u[p][v+1],x=u[p][v],T=u[p+1][v],w=u[p+1][v+1];(p!==0||a>0)&&f.push(y,x,w),(p!==i-1||l<Math.PI)&&f.push(x,T,w)}this.setIndex(f),this.setAttribute("position",new lt(m,3)),this.setAttribute("normal",new lt(_,3)),this.setAttribute("uv",new lt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var di=class n extends Zt{constructor(e=1,t=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);let a=[],o=[],l=[],c=[],u=new I,d=new I,h=new I;for(let f=0;f<=i;f++)for(let m=0;m<=s;m++){let _=m/s*r,g=f/i*Math.PI*2;d.x=(e+t*Math.cos(g))*Math.cos(_),d.y=(e+t*Math.cos(g))*Math.sin(_),d.z=t*Math.sin(g),o.push(d.x,d.y,d.z),u.x=e*Math.cos(_),u.y=e*Math.sin(_),h.subVectors(d,u).normalize(),l.push(h.x,h.y,h.z),c.push(m/s),c.push(f/i)}for(let f=1;f<=i;f++)for(let m=1;m<=s;m++){let _=(s+1)*f+m-1,g=(s+1)*(f-1)+m-1,p=(s+1)*(f-1)+m,v=(s+1)*f+m;a.push(_,g,v),a.push(g,p,v)}this.setIndex(a),this.setAttribute("position",new lt(o,3)),this.setAttribute("normal",new lt(l,3)),this.setAttribute("uv",new lt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var $r=class n extends Zt{constructor(e=new zr(new I(-1,-1,0),new I(-1,1,0),new I(1,1,0)),t=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:s,closed:r};let a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new I,l=new I,c=new le,u=new I,d=[],h=[],f=[],m=[];_(),this.setIndex(m),this.setAttribute("position",new lt(d,3)),this.setAttribute("normal",new lt(h,3)),this.setAttribute("uv",new lt(f,2));function _(){for(let y=0;y<t;y++)g(y);g(r===!1?t:0),v(),p()}function g(y){u=e.getPointAt(y/t,u);let x=a.normals[y],T=a.binormals[y];for(let w=0;w<=s;w++){let C=w/s*Math.PI*2,R=Math.sin(C),S=-Math.cos(C);l.x=S*x.x+R*T.x,l.y=S*x.y+R*T.y,l.z=S*x.z+R*T.z,l.normalize(),h.push(l.x,l.y,l.z),o.x=u.x+i*l.x,o.y=u.y+i*l.y,o.z=u.z+i*l.z,d.push(o.x,o.y,o.z)}}function p(){for(let y=1;y<=t;y++)for(let x=1;x<=s;x++){let T=(s+1)*(y-1)+(x-1),w=(s+1)*y+(x-1),C=(s+1)*y+x,R=(s+1)*(y-1)+x;m.push(T,w,R),m.push(w,C,R)}}function v(){for(let y=0;y<=t;y++)for(let x=0;x<=s;x++)c.x=y/t,c.y=x/s,f.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new n(new fo[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var bt=class extends ui{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ye(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ye(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Mc,this.normalScale=new le(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new mn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var Zr=class extends ui{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ye(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ye(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Mc,this.normalScale=new le(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new mn,this.combine=Fo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},mo=class extends ui{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=bf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},go=class extends ui{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Za(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function Zp(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var Ji=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=t[++i],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=t[--i-1],e>=r)break e}a=i,i=0;break t}break n}for(;i<a;){let o=i+a>>>1;e<t[o]?a=o:i=o+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=i[r+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},_o=class extends Ji{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Nl,endingEnd:Nl}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Fl:r=e,o=2*t-i;break;case Ol:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Fl:a=e,l=2*i-t;break;case Ol:a=1,l=i+s[1]-s[0];break;default:a=e-1,l=t}let c=(i-t)*.5,u=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-i),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this._offsetPrev,d=this._offsetNext,h=this._weightPrev,f=this._weightNext,m=(i-t)/(s-t),_=m*m,g=_*m,p=-h*g+2*h*_-h*m,v=(1+h)*g+(-1.5-2*h)*_+(-.5+h)*m+1,y=(-1-f)*g+(1.5+f)*_+.5*m,x=f*g-f*_;for(let T=0;T!==o;++T)r[T]=p*a[u+T]+v*a[c+T]+y*a[l+T]+x*a[d+T];return r}},xo=class extends Ji{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=(i-t)/(s-t),d=1-u;for(let h=0;h!==o;++h)r[h]=a[c+h]*d+a[l+h]*u;return r}},vo=class extends Ji{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Tn=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Za(t,this.TimeBufferType),this.values=Za(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Za(e.times,Array),values:Za(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new vo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new xo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new _o(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case _r:t=this.InterpolantFactoryMethodDiscrete;break;case no:t=this.InterpolantFactoryMethodLinear;break;case Ja:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return _r;case this.InterpolantFactoryMethodLinear:return no;case this.InterpolantFactoryMethodSmooth:return Ja}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e}return this}trim(e,t){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<e;)++r;for(;a!==-1&&i[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&Zp(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Ja,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],u=e[o+1];if(c!==u&&(o!==1||c!==e[0]))if(s)l=!0;else{let d=o*i,h=d-i,f=d+i;for(let m=0;m!==i;++m){let _=t[d+m];if(_!==t[h+m]||_!==t[f+m]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let d=o*i,h=a*i;for(let f=0;f!==i;++f)t[h+f]=t[d+f]}++a}}if(r>0){e[a]=e[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};Tn.prototype.ValueTypeName="";Tn.prototype.TimeBufferType=Float32Array;Tn.prototype.ValueBufferType=Float32Array;Tn.prototype.DefaultInterpolation=no;var Ci=class extends Tn{constructor(e,t,i){super(e,t,i)}};Ci.prototype.ValueTypeName="bool";Ci.prototype.ValueBufferType=Array;Ci.prototype.DefaultInterpolation=_r;Ci.prototype.InterpolantFactoryMethodLinear=void 0;Ci.prototype.InterpolantFactoryMethodSmooth=void 0;var yo=class extends Tn{constructor(e,t,i,s){super(e,t,i,s)}};yo.prototype.ValueTypeName="color";var bo=class extends Tn{constructor(e,t,i,s){super(e,t,i,s)}};bo.prototype.ValueTypeName="number";var Mo=class extends Ji{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-t)/(s-t),c=e*o;for(let u=c+o;c!==u;c+=4)Sn.slerpFlat(r,0,a,c-o,a,c,l);return r}},Jr=class extends Tn{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new Mo(this.times,this.values,this.getValueSize(),e)}};Jr.prototype.ValueTypeName="quaternion";Jr.prototype.InterpolantFactoryMethodSmooth=void 0;var Ii=class extends Tn{constructor(e,t,i){super(e,t,i)}};Ii.prototype.ValueTypeName="string";Ii.prototype.ValueBufferType=Array;Ii.prototype.DefaultInterpolation=_r;Ii.prototype.InterpolantFactoryMethodLinear=void 0;Ii.prototype.InterpolantFactoryMethodSmooth=void 0;var So=class extends Tn{constructor(e,t,i,s){super(e,t,i,s)}};So.prototype.ValueTypeName="vector";var Ka={enabled:!1,files:{},add:function(n,e){this.enabled!==!1&&(this.files[n]=e)},get:function(n){if(this.enabled!==!1)return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}},Eo=class{constructor(e,t,i){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.abortController=new AbortController,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,d){return c.push(u,d),this},this.removeHandler=function(u){let d=c.indexOf(u);return d!==-1&&c.splice(d,2),this},this.getHandler=function(u){for(let d=0,h=c.length;d<h;d+=2){let f=c[d],m=c[d+1];if(f.global&&(f.lastIndex=0),f.test(u))return m}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},zf=new Eo,zs=class{constructor(e){this.manager=e!==void 0?e:zf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};zs.DEFAULT_MATERIAL_NAME="__DEFAULT";var As=new WeakMap,wo=class extends zs{constructor(e){super(e)}load(e,t,i,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=Ka.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let d=As.get(a);d===void 0&&(d=[],As.set(a,d)),d.push({onLoad:t,onError:s})}return a}let o=Is("img");function l(){u(),t&&t(this);let d=As.get(this)||[];for(let h=0;h<d.length;h++){let f=d[h];f.onLoad&&f.onLoad(this)}As.delete(this),r.manager.itemEnd(e)}function c(d){u(),s&&s(d),Ka.remove(`image:${e}`);let h=As.get(this)||[];for(let f=0;f<h.length;f++){let m=h[f];m.onError&&m.onError(d)}As.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Ka.add(`image:${e}`,o),r.manager.itemStart(e),o.src=e,o}};var Kr=class extends zs{constructor(e){super(e)}load(e,t,i,s){let r=new an,a=new wo(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},i,s),r}},ks=class extends Gt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ye(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},jr=class extends ks{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Gt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ye(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Ll=new Qe,Hu=new I,Vu=new I,To=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new le(512,512),this.mapType=Gn,this.map=null,this.mapPass=null,this.matrix=new Qe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ns,this._frameExtents=new le(1,1),this._viewportCount=1,this._viewports=[new dt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;Hu.setFromMatrixPosition(e.matrixWorld),t.position.copy(Hu),Vu.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Vu),t.updateMatrixWorld(),Ll.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ll,t.coordinateSystem,t.reversedDepth),t.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Ll)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var Gu=new Qe,dr=new I,Dl=new I,Gl=class extends To{constructor(){super(new Qt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new le(4,2),this._viewportCount=6,this._viewports=[new dt(2,1,1,1),new dt(0,1,1,1),new dt(3,1,1,1),new dt(1,1,1,1),new dt(3,0,1,1),new dt(1,0,1,1)],this._cubeDirections=[new I(1,0,0),new I(-1,0,0),new I(0,0,1),new I(0,0,-1),new I(0,1,0),new I(0,-1,0)],this._cubeUps=[new I(0,1,0),new I(0,1,0),new I(0,1,0),new I(0,1,0),new I(0,0,1),new I(0,0,-1)]}updateMatrices(e,t=0){let i=this.camera,s=this.matrix,r=e.distance||i.far;r!==i.far&&(i.far=r,i.updateProjectionMatrix()),dr.setFromMatrixPosition(e.matrixWorld),i.position.copy(dr),Dl.copy(i.position),Dl.add(this._cubeDirections[t]),i.up.copy(this._cubeUps[t]),i.lookAt(Dl),i.updateMatrixWorld(),s.makeTranslation(-dr.x,-dr.y,-dr.z),Gu.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Gu,i.coordinateSystem,i.reversedDepth)}},Qr=class extends ks{constructor(e,t,i=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new Gl}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},ea=class extends wr{constructor(e=-1,t=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,a=i+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Wl=class extends To{constructor(){super(new ea(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ta=class extends ks{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Gt.DEFAULT_UP),this.updateMatrix(),this.target=new Gt,this.shadow=new Wl}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Ao=class extends Qt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var hh="\\[\\]\\.:\\/",Jp=new RegExp("["+hh+"]","g"),uh="[^"+hh+"]",Kp="[^"+hh.replace("\\.","")+"]",jp=/((?:WC+[\/:])*)/.source.replace("WC",uh),Qp=/(WCOD+)?/.source.replace("WCOD",Kp),em=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",uh),tm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",uh),nm=new RegExp("^"+jp+Qp+em+tm+"$"),im=["material","materials","bones","map"],Xl=class{constructor(e,t,i){let s=i||Rt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Rt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Jp,"")}static parseTrackName(e){let t=nm.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);im.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=i(o.children);if(l)return l}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Rt.Composite=Xl;Rt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Rt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Rt.prototype.GetterByBindingType=[Rt.prototype._getValue_direct,Rt.prototype._getValue_array,Rt.prototype._getValue_arrayElement,Rt.prototype._getValue_toArray];Rt.prototype.SetterByBindingTypeAndVersioning=[[Rt.prototype._setValue_direct,Rt.prototype._setValue_direct_setNeedsUpdate,Rt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Rt.prototype._setValue_array,Rt.prototype._setValue_array_setNeedsUpdate,Rt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Rt.prototype._setValue_arrayElement,Rt.prototype._setValue_arrayElement_setNeedsUpdate,Rt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Rt.prototype._setValue_fromArray,Rt.prototype._setValue_fromArray_setNeedsUpdate,Rt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var cv=new Float32Array(1);function fh(n,e,t,i){let s=sm(i);switch(t){case nh:return n*e;case Wo:return n*e/s.components*s.byteLength;case Xo:return n*e/s.components*s.byteLength;case sh:return n*e*2/s.components*s.byteLength;case qo:return n*e*2/s.components*s.byteLength;case ih:return n*e*3/s.components*s.byteLength;case An:return n*e*4/s.components*s.byteLength;case Yo:return n*e*4/s.components*s.byteLength;case sa:case ra:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case aa:case oa:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Zo:case Ko:return Math.max(n,16)*Math.max(e,8)/4;case $o:case Jo:return Math.max(n,8)*Math.max(e,8)/2;case jo:case Qo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case ec:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case tc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case nc:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case ic:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case sc:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case rc:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case ac:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case oc:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case cc:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case lc:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case hc:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case uc:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case fc:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case dc:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case pc:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case mc:case gc:case _c:return Math.ceil(n/4)*Math.ceil(e/4)*16;case xc:case vc:return Math.ceil(n/4)*Math.ceil(e/4)*8;case yc:case bc:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function sm(n){switch(n){case Gn:case jl:return{byteLength:1,components:1};case Hs:case Ql:case Vs:return{byteLength:2,components:1};case Vo:case Go:return{byteLength:2,components:4};case Li:case Ho:case Ln:return{byteLength:4,components:1};case eh:case th:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function ld(){let n=null,e=!1,t=null,i=null;function s(r,a){t(r,a),i=n.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function am(n){let e=new WeakMap;function t(o,l){let c=o.array,u=o.usage,d=c.byteLength,h=n.createBuffer();n.bindBuffer(l,h),n.bufferData(l,c,u),o.onUploadCallback();let f;if(c instanceof Float32Array)f=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=n.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=n.HALF_FLOAT:f=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=n.SHORT;else if(c instanceof Uint32Array)f=n.UNSIGNED_INT;else if(c instanceof Int32Array)f=n.INT;else if(c instanceof Int8Array)f=n.BYTE;else if(c instanceof Uint8Array)f=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:h,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:d}}function i(o,l,c){let u=l.array,d=l.updateRanges;if(n.bindBuffer(c,o),d.length===0)n.bufferSubData(c,0,u);else{d.sort((f,m)=>f.start-m.start);let h=0;for(let f=1;f<d.length;f++){let m=d[h],_=d[f];_.start<=m.start+m.count+1?m.count=Math.max(m.count,_.start+_.count-m.start):(++h,d[h]=_)}d.length=h+1;for(let f=0,m=d.length;f<m;f++){let _=d[f];n.bufferSubData(c,_.start*u.BYTES_PER_ELEMENT,u,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(n.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let u=e.get(o);(!u||u.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var om=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,cm=`#ifdef USE_ALPHAHASH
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
#endif`,lm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,hm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,um=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,fm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,dm=`#ifdef USE_AOMAP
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
#endif`,pm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,mm=`#ifdef USE_BATCHING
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
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,gm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,_m=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,xm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,vm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,ym=`#ifdef USE_IRIDESCENCE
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
#endif`,bm=`#ifdef USE_BUMPMAP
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
#endif`,Mm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Sm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Em=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,wm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Tm=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Am=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Rm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Cm=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,Im=`#define PI 3.141592653589793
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
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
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
} // validated`,Pm=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Lm=`vec3 transformedNormal = objectNormal;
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
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,Dm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Um=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Nm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Fm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Om="gl_FragColor = linearToOutputTexel( gl_FragColor );",Bm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,zm=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,km=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Hm=`#ifdef USE_ENVMAP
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
#endif`,Vm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Gm=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Wm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Xm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,qm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Ym=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,$m=`#ifdef USE_GRADIENTMAP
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
}`,Zm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Jm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Km=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,jm=`uniform bool receiveShadow;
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
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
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
#endif`,Qm=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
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
#endif`,e0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,t0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,n0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,i0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,s0=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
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
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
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
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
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
#endif`,r0=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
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
		float v = 0.5 / ( gv + gl );
		return saturate(v);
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
	vec3 f0 = material.specularColor;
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
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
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
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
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
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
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
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,a0=`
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
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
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
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,o0=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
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
#endif`,c0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,l0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,h0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,u0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,f0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,d0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,p0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,m0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,g0=`#if defined( USE_POINTS_UV )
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
#endif`,_0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,x0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,v0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,y0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,b0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,M0=`#ifdef USE_MORPHTARGETS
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
#endif`,S0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,E0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,w0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,T0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,A0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,R0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,C0=`#ifdef USE_NORMALMAP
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
#endif`,I0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,P0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,L0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,D0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,U0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,N0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,F0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,O0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,B0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,z0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,k0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,H0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,V0=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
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
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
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
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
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
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,G0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,W0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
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
#endif`,X0=`float getShadowMask() {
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
	#if NUM_POINT_LIGHT_SHADOWS > 0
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
}`,q0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Y0=`#ifdef USE_SKINNING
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
#endif`,$0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Z0=`#ifdef USE_SKINNING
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
#endif`,J0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,K0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,j0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Q0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,eg=`#ifdef USE_TRANSMISSION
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
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,tg=`#ifdef USE_TRANSMISSION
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
#endif`,ng=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ig=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,sg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,rg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,ag=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,og=`uniform sampler2D t2D;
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
}`,cg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,lg=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,hg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ug=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,fg=`#include <common>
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
}`,dg=`#if DEPTH_PACKING == 3200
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
}`,pg=`#define DISTANCE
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
}`,mg=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,gg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,_g=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,xg=`uniform float scale;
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
}`,vg=`uniform vec3 diffuse;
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
}`,yg=`#include <common>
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
}`,bg=`uniform vec3 diffuse;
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
}`,Mg=`#define LAMBERT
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
}`,Sg=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,Eg=`#define MATCAP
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
}`,wg=`#define MATCAP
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
}`,Tg=`#define NORMAL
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
}`,Ag=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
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
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Rg=`#define PHONG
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
}`,Cg=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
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
}`,Ig=`#define STANDARD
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
}`,Pg=`#define STANDARD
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
#include <packing>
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
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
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
}`,Lg=`#define TOON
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
}`,Dg=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,Ug=`uniform float size;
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
}`,Ng=`uniform vec3 diffuse;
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
}`,Fg=`#include <common>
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
}`,Og=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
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
}`,Bg=`uniform float rotation;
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
}`,zg=`uniform vec3 diffuse;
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
}`,Ke={alphahash_fragment:om,alphahash_pars_fragment:cm,alphamap_fragment:lm,alphamap_pars_fragment:hm,alphatest_fragment:um,alphatest_pars_fragment:fm,aomap_fragment:dm,aomap_pars_fragment:pm,batching_pars_vertex:mm,batching_vertex:gm,begin_vertex:_m,beginnormal_vertex:xm,bsdfs:vm,iridescence_fragment:ym,bumpmap_pars_fragment:bm,clipping_planes_fragment:Mm,clipping_planes_pars_fragment:Sm,clipping_planes_pars_vertex:Em,clipping_planes_vertex:wm,color_fragment:Tm,color_pars_fragment:Am,color_pars_vertex:Rm,color_vertex:Cm,common:Im,cube_uv_reflection_fragment:Pm,defaultnormal_vertex:Lm,displacementmap_pars_vertex:Dm,displacementmap_vertex:Um,emissivemap_fragment:Nm,emissivemap_pars_fragment:Fm,colorspace_fragment:Om,colorspace_pars_fragment:Bm,envmap_fragment:zm,envmap_common_pars_fragment:km,envmap_pars_fragment:Hm,envmap_pars_vertex:Vm,envmap_physical_pars_fragment:Qm,envmap_vertex:Gm,fog_vertex:Wm,fog_pars_vertex:Xm,fog_fragment:qm,fog_pars_fragment:Ym,gradientmap_pars_fragment:$m,lightmap_pars_fragment:Zm,lights_lambert_fragment:Jm,lights_lambert_pars_fragment:Km,lights_pars_begin:jm,lights_toon_fragment:e0,lights_toon_pars_fragment:t0,lights_phong_fragment:n0,lights_phong_pars_fragment:i0,lights_physical_fragment:s0,lights_physical_pars_fragment:r0,lights_fragment_begin:a0,lights_fragment_maps:o0,lights_fragment_end:c0,logdepthbuf_fragment:l0,logdepthbuf_pars_fragment:h0,logdepthbuf_pars_vertex:u0,logdepthbuf_vertex:f0,map_fragment:d0,map_pars_fragment:p0,map_particle_fragment:m0,map_particle_pars_fragment:g0,metalnessmap_fragment:_0,metalnessmap_pars_fragment:x0,morphinstance_vertex:v0,morphcolor_vertex:y0,morphnormal_vertex:b0,morphtarget_pars_vertex:M0,morphtarget_vertex:S0,normal_fragment_begin:E0,normal_fragment_maps:w0,normal_pars_fragment:T0,normal_pars_vertex:A0,normal_vertex:R0,normalmap_pars_fragment:C0,clearcoat_normal_fragment_begin:I0,clearcoat_normal_fragment_maps:P0,clearcoat_pars_fragment:L0,iridescence_pars_fragment:D0,opaque_fragment:U0,packing:N0,premultiplied_alpha_fragment:F0,project_vertex:O0,dithering_fragment:B0,dithering_pars_fragment:z0,roughnessmap_fragment:k0,roughnessmap_pars_fragment:H0,shadowmap_pars_fragment:V0,shadowmap_pars_vertex:G0,shadowmap_vertex:W0,shadowmask_pars_fragment:X0,skinbase_vertex:q0,skinning_pars_vertex:Y0,skinning_vertex:$0,skinnormal_vertex:Z0,specularmap_fragment:J0,specularmap_pars_fragment:K0,tonemapping_fragment:j0,tonemapping_pars_fragment:Q0,transmission_fragment:eg,transmission_pars_fragment:tg,uv_pars_fragment:ng,uv_pars_vertex:ig,uv_vertex:sg,worldpos_vertex:rg,background_vert:ag,background_frag:og,backgroundCube_vert:cg,backgroundCube_frag:lg,cube_vert:hg,cube_frag:ug,depth_vert:fg,depth_frag:dg,distanceRGBA_vert:pg,distanceRGBA_frag:mg,equirect_vert:gg,equirect_frag:_g,linedashed_vert:xg,linedashed_frag:vg,meshbasic_vert:yg,meshbasic_frag:bg,meshlambert_vert:Mg,meshlambert_frag:Sg,meshmatcap_vert:Eg,meshmatcap_frag:wg,meshnormal_vert:Tg,meshnormal_frag:Ag,meshphong_vert:Rg,meshphong_frag:Cg,meshphysical_vert:Ig,meshphysical_frag:Pg,meshtoon_vert:Lg,meshtoon_frag:Dg,points_vert:Ug,points_frag:Ng,shadow_vert:Fg,shadow_frag:Og,sprite_vert:Bg,sprite_frag:zg},ge={common:{diffuse:{value:new Ye(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ze},alphaMap:{value:null},alphaMapTransform:{value:new Ze},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ze}},envmap:{envMap:{value:null},envMapRotation:{value:new Ze},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ze}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ze}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ze},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ze},normalScale:{value:new le(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ze},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ze}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ze}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ze}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ye(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ye(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ze},alphaTest:{value:0},uvTransform:{value:new Ze}},sprite:{diffuse:{value:new Ye(16777215)},opacity:{value:1},center:{value:new le(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ze},alphaMap:{value:null},alphaMapTransform:{value:new Ze},alphaTest:{value:0}}},ei={basic:{uniforms:on([ge.common,ge.specularmap,ge.envmap,ge.aomap,ge.lightmap,ge.fog]),vertexShader:Ke.meshbasic_vert,fragmentShader:Ke.meshbasic_frag},lambert:{uniforms:on([ge.common,ge.specularmap,ge.envmap,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.fog,ge.lights,{emissive:{value:new Ye(0)}}]),vertexShader:Ke.meshlambert_vert,fragmentShader:Ke.meshlambert_frag},phong:{uniforms:on([ge.common,ge.specularmap,ge.envmap,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.fog,ge.lights,{emissive:{value:new Ye(0)},specular:{value:new Ye(1118481)},shininess:{value:30}}]),vertexShader:Ke.meshphong_vert,fragmentShader:Ke.meshphong_frag},standard:{uniforms:on([ge.common,ge.envmap,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.roughnessmap,ge.metalnessmap,ge.fog,ge.lights,{emissive:{value:new Ye(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ke.meshphysical_vert,fragmentShader:Ke.meshphysical_frag},toon:{uniforms:on([ge.common,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.gradientmap,ge.fog,ge.lights,{emissive:{value:new Ye(0)}}]),vertexShader:Ke.meshtoon_vert,fragmentShader:Ke.meshtoon_frag},matcap:{uniforms:on([ge.common,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.fog,{matcap:{value:null}}]),vertexShader:Ke.meshmatcap_vert,fragmentShader:Ke.meshmatcap_frag},points:{uniforms:on([ge.points,ge.fog]),vertexShader:Ke.points_vert,fragmentShader:Ke.points_frag},dashed:{uniforms:on([ge.common,ge.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ke.linedashed_vert,fragmentShader:Ke.linedashed_frag},depth:{uniforms:on([ge.common,ge.displacementmap]),vertexShader:Ke.depth_vert,fragmentShader:Ke.depth_frag},normal:{uniforms:on([ge.common,ge.bumpmap,ge.normalmap,ge.displacementmap,{opacity:{value:1}}]),vertexShader:Ke.meshnormal_vert,fragmentShader:Ke.meshnormal_frag},sprite:{uniforms:on([ge.sprite,ge.fog]),vertexShader:Ke.sprite_vert,fragmentShader:Ke.sprite_frag},background:{uniforms:{uvTransform:{value:new Ze},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ke.background_vert,fragmentShader:Ke.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ze}},vertexShader:Ke.backgroundCube_vert,fragmentShader:Ke.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ke.cube_vert,fragmentShader:Ke.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ke.equirect_vert,fragmentShader:Ke.equirect_frag},distanceRGBA:{uniforms:on([ge.common,ge.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ke.distanceRGBA_vert,fragmentShader:Ke.distanceRGBA_frag},shadow:{uniforms:on([ge.lights,ge.fog,{color:{value:new Ye(0)},opacity:{value:1}}]),vertexShader:Ke.shadow_vert,fragmentShader:Ke.shadow_frag}};ei.physical={uniforms:on([ei.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ze},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ze},clearcoatNormalScale:{value:new le(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ze},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ze},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ze},sheen:{value:0},sheenColor:{value:new Ye(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ze},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ze},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ze},transmissionSamplerSize:{value:new le},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ze},attenuationDistance:{value:0},attenuationColor:{value:new Ye(0)},specularColor:{value:new Ye(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ze},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ze},anisotropyVector:{value:new le},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ze}}]),vertexShader:Ke.meshphysical_vert,fragmentShader:Ke.meshphysical_frag};var Sc={r:0,b:0,g:0},ts=new mn,kg=new Qe;function Hg(n,e,t,i,s,r,a){let o=new Ye(0),l=r===!0?0:1,c,u,d=null,h=0,f=null;function m(y){let x=y.isScene===!0?y.background:null;return x&&x.isTexture&&(x=(y.backgroundBlurriness>0?t:e).get(x)),x}function _(y){let x=!1,T=m(y);T===null?p(o,l):T&&T.isColor&&(p(T,1),x=!0);let w=n.xr.getEnvironmentBlendMode();w==="additive"?i.buffers.color.setClear(0,0,0,1,a):w==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(n.autoClear||x)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function g(y,x){let T=m(x);T&&(T.isCubeTexture||T.mapping===na)?(u===void 0&&(u=new et(new Jt(1,1,1),new kn({name:"BackgroundCubeMaterial",uniforms:es(ei.backgroundCube.uniforms),vertexShader:ei.backgroundCube.vertexShader,fragmentShader:ei.backgroundCube.fragmentShader,side:en,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(w,C,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),ts.copy(x.backgroundRotation),ts.x*=-1,ts.y*=-1,ts.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(ts.y*=-1,ts.z*=-1),u.material.uniforms.envMap.value=T,u.material.uniforms.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(kg.makeRotationFromEuler(ts)),u.material.toneMapped=ct.getTransfer(T.colorSpace)!==xt,(d!==T||h!==T.version||f!==n.toneMapping)&&(u.material.needsUpdate=!0,d=T,h=T.version,f=n.toneMapping),u.layers.enableAll(),y.unshift(u,u.geometry,u.material,0,0,null)):T&&T.isTexture&&(c===void 0&&(c=new et(new fi(2,2),new kn({name:"BackgroundMaterial",uniforms:es(ei.background.uniforms),vertexShader:ei.background.vertexShader,fragmentShader:ei.background.fragmentShader,side:li,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=T,c.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,c.material.toneMapped=ct.getTransfer(T.colorSpace)!==xt,T.matrixAutoUpdate===!0&&T.updateMatrix(),c.material.uniforms.uvTransform.value.copy(T.matrix),(d!==T||h!==T.version||f!==n.toneMapping)&&(c.material.needsUpdate=!0,d=T,h=T.version,f=n.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null))}function p(y,x){y.getRGB(Sc,ch(n)),i.buffers.color.setClear(Sc.r,Sc.g,Sc.b,x,a)}function v(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(y,x=1){o.set(y),l=x,p(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(y){l=y,p(o,l)},render:_,addToRenderList:g,dispose:v}}function Vg(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=h(null),r=s,a=!1;function o(M,L,N,B,G){let q=!1,W=d(B,N,L);r!==W&&(r=W,c(r.object)),q=f(M,B,N,G),q&&m(M,B,N,G),G!==null&&e.update(G,n.ELEMENT_ARRAY_BUFFER),(q||a)&&(a=!1,x(M,L,N,B),G!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(G).buffer))}function l(){return n.createVertexArray()}function c(M){return n.bindVertexArray(M)}function u(M){return n.deleteVertexArray(M)}function d(M,L,N){let B=N.wireframe===!0,G=i[M.id];G===void 0&&(G={},i[M.id]=G);let q=G[L.id];q===void 0&&(q={},G[L.id]=q);let W=q[B];return W===void 0&&(W=h(l()),q[B]=W),W}function h(M){let L=[],N=[],B=[];for(let G=0;G<t;G++)L[G]=0,N[G]=0,B[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:N,attributeDivisors:B,object:M,attributes:{},index:null}}function f(M,L,N,B){let G=r.attributes,q=L.attributes,W=0,ne=N.getAttributes();for(let V in ne)if(ne[V].location>=0){let be=G[V],Ee=q[V];if(Ee===void 0&&(V==="instanceMatrix"&&M.instanceMatrix&&(Ee=M.instanceMatrix),V==="instanceColor"&&M.instanceColor&&(Ee=M.instanceColor)),be===void 0||be.attribute!==Ee||Ee&&be.data!==Ee.data)return!0;W++}return r.attributesNum!==W||r.index!==B}function m(M,L,N,B){let G={},q=L.attributes,W=0,ne=N.getAttributes();for(let V in ne)if(ne[V].location>=0){let be=q[V];be===void 0&&(V==="instanceMatrix"&&M.instanceMatrix&&(be=M.instanceMatrix),V==="instanceColor"&&M.instanceColor&&(be=M.instanceColor));let Ee={};Ee.attribute=be,be&&be.data&&(Ee.data=be.data),G[V]=Ee,W++}r.attributes=G,r.attributesNum=W,r.index=B}function _(){let M=r.newAttributes;for(let L=0,N=M.length;L<N;L++)M[L]=0}function g(M){p(M,0)}function p(M,L){let N=r.newAttributes,B=r.enabledAttributes,G=r.attributeDivisors;N[M]=1,B[M]===0&&(n.enableVertexAttribArray(M),B[M]=1),G[M]!==L&&(n.vertexAttribDivisor(M,L),G[M]=L)}function v(){let M=r.newAttributes,L=r.enabledAttributes;for(let N=0,B=L.length;N<B;N++)L[N]!==M[N]&&(n.disableVertexAttribArray(N),L[N]=0)}function y(M,L,N,B,G,q,W){W===!0?n.vertexAttribIPointer(M,L,N,G,q):n.vertexAttribPointer(M,L,N,B,G,q)}function x(M,L,N,B){_();let G=B.attributes,q=N.getAttributes(),W=L.defaultAttributeValues;for(let ne in q){let V=q[ne];if(V.location>=0){let de=G[ne];if(de===void 0&&(ne==="instanceMatrix"&&M.instanceMatrix&&(de=M.instanceMatrix),ne==="instanceColor"&&M.instanceColor&&(de=M.instanceColor)),de!==void 0){let be=de.normalized,Ee=de.itemSize,$e=e.get(de);if($e===void 0)continue;let at=$e.buffer,_t=$e.type,ot=$e.bytesPerElement,Y=_t===n.INT||_t===n.UNSIGNED_INT||de.gpuType===Ho;if(de.isInterleavedBufferAttribute){let te=de.data,Se=te.stride,Fe=de.offset;if(te.isInstancedInterleavedBuffer){for(let Ae=0;Ae<V.locationSize;Ae++)p(V.location+Ae,te.meshPerAttribute);M.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=te.meshPerAttribute*te.count)}else for(let Ae=0;Ae<V.locationSize;Ae++)g(V.location+Ae);n.bindBuffer(n.ARRAY_BUFFER,at);for(let Ae=0;Ae<V.locationSize;Ae++)y(V.location+Ae,Ee/V.locationSize,_t,be,Se*ot,(Fe+Ee/V.locationSize*Ae)*ot,Y)}else{if(de.isInstancedBufferAttribute){for(let te=0;te<V.locationSize;te++)p(V.location+te,de.meshPerAttribute);M.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=de.meshPerAttribute*de.count)}else for(let te=0;te<V.locationSize;te++)g(V.location+te);n.bindBuffer(n.ARRAY_BUFFER,at);for(let te=0;te<V.locationSize;te++)y(V.location+te,Ee/V.locationSize,_t,be,Ee*ot,Ee/V.locationSize*te*ot,Y)}}else if(W!==void 0){let be=W[ne];if(be!==void 0)switch(be.length){case 2:n.vertexAttrib2fv(V.location,be);break;case 3:n.vertexAttrib3fv(V.location,be);break;case 4:n.vertexAttrib4fv(V.location,be);break;default:n.vertexAttrib1fv(V.location,be)}}}}v()}function T(){R();for(let M in i){let L=i[M];for(let N in L){let B=L[N];for(let G in B)u(B[G].object),delete B[G];delete L[N]}delete i[M]}}function w(M){if(i[M.id]===void 0)return;let L=i[M.id];for(let N in L){let B=L[N];for(let G in B)u(B[G].object),delete B[G];delete L[N]}delete i[M.id]}function C(M){for(let L in i){let N=i[L];if(N[M.id]===void 0)continue;let B=N[M.id];for(let G in B)u(B[G].object),delete B[G];delete N[M.id]}}function R(){S(),a=!0,r!==s&&(r=s,c(r.object))}function S(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:R,resetDefaultState:S,dispose:T,releaseStatesOfGeometry:w,releaseStatesOfProgram:C,initAttributes:_,enableAttribute:g,disableUnusedAttributes:v}}function Gg(n,e,t){let i;function s(c){i=c}function r(c,u){n.drawArrays(i,c,u),t.update(u,i,1)}function a(c,u,d){d!==0&&(n.drawArraysInstanced(i,c,u,d),t.update(u,i,d))}function o(c,u,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,u,0,d);let f=0;for(let m=0;m<d;m++)f+=u[m];t.update(f,i,1)}function l(c,u,d,h){if(d===0)return;let f=e.get("WEBGL_multi_draw");if(f===null)for(let m=0;m<c.length;m++)a(c[m],u[m],h[m]);else{f.multiDrawArraysInstancedWEBGL(i,c,0,u,0,h,0,d);let m=0;for(let _=0;_<d;_++)m+=u[_]*h[_];t.update(m,i,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function Wg(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let C=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(C){return!(C!==An&&i.convert(C)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(C){let R=C===Vs&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(C!==Gn&&i.convert(C)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==Ln&&!R)}function l(C){if(C==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let d=t.logarithmicDepthBuffer===!0,h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),v=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),y=n.getParameter(n.MAX_VARYING_VECTORS),x=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),T=m>0,w=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:h,maxTextures:f,maxVertexTextures:m,maxTextureSize:_,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:x,vertexTextures:T,maxSamples:w}}function Xg(n){let e=this,t=null,i=0,s=!1,r=!1,a=new Zn,o=new Ze,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,h){let f=d.length!==0||h||i!==0||s;return s=h,i=d.length,f},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,h){t=u(d,h,0)},this.setState=function(d,h,f){let m=d.clippingPlanes,_=d.clipIntersection,g=d.clipShadows,p=n.get(d);if(!s||m===null||m.length===0||r&&!g)r?u(null):c();else{let v=r?0:i,y=v*4,x=p.clippingState||null;l.value=x,x=u(m,h,y,f);for(let T=0;T!==y;++T)x[T]=t[T];p.clippingState=x,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(d,h,f,m){let _=d!==null?d.length:0,g=null;if(_!==0){if(g=l.value,m!==!0||g===null){let p=f+_*4,v=h.matrixWorldInverse;o.getNormalMatrix(v),(g===null||g.length<p)&&(g=new Float32Array(p));for(let y=0,x=f;y!==_;++y,x+=4)a.copy(d[y]).applyMatrix4(v,o),a.normal.toArray(g,x),g[x+3]=a.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,g}}function qg(n){let e=new WeakMap;function t(a,o){return o===Bo?a.mapping=Ki:o===zo&&(a.mapping=ji),a}function i(a){if(a&&a.isTexture){let o=a.mapping;if(o===Bo||o===zo)if(e.has(a)){let l=e.get(a).texture;return t(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let c=new co(l.height);return c.fromEquirectangularTexture(n,a),e.set(a,c),a.addEventListener("dispose",s),t(c.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function r(){e=new WeakMap}return{get:i,dispose:r}}var qs=4,kf=[.125,.215,.35,.446,.526,.582],ss=20,dh=new ea,Hf=new Ye,ph=null,mh=0,gh=0,_h=!1,is=(1+Math.sqrt(5))/2,Xs=1/is,Vf=[new I(-is,Xs,0),new I(is,Xs,0),new I(-Xs,0,is),new I(Xs,0,is),new I(0,is,-Xs),new I(0,is,Xs),new I(-1,1,-1),new I(1,1,-1),new I(-1,1,1),new I(1,1,1)],Yg=new I,$s=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,s=100,r={}){let{size:a=256,position:o=Yg}=r;ph=this._renderer.getRenderTarget(),mh=this._renderer.getActiveCubeFace(),gh=this._renderer.getActiveMipmapLevel(),_h=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,i,s,l,o),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Xf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Wf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(ph,mh,gh),this._renderer.xr.enabled=_h,e.scissorTest=!1,Ec(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Ki||e.mapping===ji?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),ph=this._renderer.getRenderTarget(),mh=this._renderer.getActiveCubeFace(),gh=this._renderer.getActiveMipmapLevel(),_h=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:zn,minFilter:zn,generateMipmaps:!1,type:Vs,format:An,colorSpace:Xi,depthBuffer:!1},s=Gf(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Gf(e,t,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=$g(r)),this._blurMaterial=Zg(r,e,t)}return s}_compileMaterial(e){let t=new et(this._lodPlanes[0],e);this._renderer.compile(t,dh)}_sceneToCubeUV(e,t,i,s,r){let l=new Qt(90,1,t,i),c=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],d=this._renderer,h=d.autoClear,f=d.toneMapping;d.getClearColor(Hf),d.toneMapping=mi,d.autoClear=!1,d.state.buffers.depth.getReversed()&&(d.setRenderTarget(s),d.clearDepth(),d.setRenderTarget(null));let _=new qi({name:"PMREM.Background",side:en,depthWrite:!1,depthTest:!1}),g=new et(new Jt,_),p=!1,v=e.background;v?v.isColor&&(_.color.copy(v),e.background=null,p=!0):(_.color.copy(Hf),p=!0);for(let y=0;y<6;y++){let x=y%3;x===0?(l.up.set(0,c[y],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+u[y],r.y,r.z)):x===1?(l.up.set(0,0,c[y]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+u[y],r.z)):(l.up.set(0,c[y],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+u[y]));let T=this._cubeSize;Ec(s,x*T,y>2?T:0,T,T),d.setRenderTarget(s),p&&d.render(g,l),d.render(e,l)}g.geometry.dispose(),g.material.dispose(),d.toneMapping=f,d.autoClear=h,e.background=v}_textureToCubeUV(e,t){let i=this._renderer,s=e.mapping===Ki||e.mapping===ji;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Xf()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Wf());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new et(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=e;let l=this._cubeSize;Ec(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(a,dh)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=Vf[(s-r-1)%Vf.length];this._blur(e,r-1,r,a,o)}t.autoClear=i}_blur(e,t,i,s,r){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,i,s,"latitudinal",r),this._halfBlur(a,e,i,i,s,"longitudinal",r)}_halfBlur(e,t,i,s,r,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,d=new et(this._lodPlanes[s],c),h=c.uniforms,f=this._sizeLods[i]-1,m=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*ss-1),_=r/m,g=isFinite(r)?1+Math.floor(u*_):ss;g>ss&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${ss}`);let p=[],v=0;for(let C=0;C<ss;++C){let R=C/_,S=Math.exp(-R*R/2);p.push(S),C===0?v+=S:C<g&&(v+=2*S)}for(let C=0;C<p.length;C++)p[C]=p[C]/v;h.envMap.value=e.texture,h.samples.value=g,h.weights.value=p,h.latitudinal.value=a==="latitudinal",o&&(h.poleAxis.value=o);let{_lodMax:y}=this;h.dTheta.value=m,h.mipInt.value=y-i;let x=this._sizeLods[s],T=3*x*(s>y-qs?s-y+qs:0),w=4*(this._cubeSize-x);Ec(t,T,w,3*x,2*x),l.setRenderTarget(t),l.render(d,dh)}};function $g(n){let e=[],t=[],i=[],s=n,r=n-qs+1+kf.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);t.push(o);let l=1/o;a>n-qs?l=kf[a-n+qs-1]:a===0&&(l=0),i.push(l);let c=1/(o-2),u=-c,d=1+c,h=[u,u,d,u,d,d,u,u,d,d,u,d],f=6,m=6,_=3,g=2,p=1,v=new Float32Array(_*m*f),y=new Float32Array(g*m*f),x=new Float32Array(p*m*f);for(let w=0;w<f;w++){let C=w%3*2/3-1,R=w>2?0:-1,S=[C,R,0,C+2/3,R,0,C+2/3,R+1,0,C,R,0,C+2/3,R+1,0,C,R+1,0];v.set(S,_*m*w),y.set(h,g*m*w);let M=[w,w,w,w,w,w];x.set(M,p*m*w)}let T=new Zt;T.setAttribute("position",new Vt(v,_)),T.setAttribute("uv",new Vt(y,g)),T.setAttribute("faceIndex",new Vt(x,p)),e.push(T),s>qs&&s--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function Gf(n,e,t){let i=new Jn(n,e,t);return i.texture.mapping=na,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Ec(n,e,t,i,s){n.viewport.set(e,t,i,s),n.scissor.set(e,t,i,s)}function Zg(n,e,t){let i=new Float32Array(ss),s=new I(0,1,0);return new kn({name:"SphericalGaussianBlur",defines:{n:ss,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Ah(),fragmentShader:`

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
		`,blending:pi,depthTest:!1,depthWrite:!1})}function Wf(){return new kn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ah(),fragmentShader:`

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
		`,blending:pi,depthTest:!1,depthWrite:!1})}function Xf(){return new kn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ah(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:pi,depthTest:!1,depthWrite:!1})}function Ah(){return`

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
	`}function Jg(n){let e=new WeakMap,t=null;function i(o){if(o&&o.isTexture){let l=o.mapping,c=l===Bo||l===zo,u=l===Ki||l===ji;if(c||u){let d=e.get(o),h=d!==void 0?d.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==h)return t===null&&(t=new $s(n)),d=c?t.fromEquirectangular(o,d):t.fromCubemap(o,d),d.texture.pmremVersion=o.pmremVersion,e.set(o,d),d.texture;if(d!==void 0)return d.texture;{let f=o.image;return c&&f&&f.height>0||u&&f&&s(f)?(t===null&&(t=new $s(n)),d=c?t.fromEquirectangular(o):t.fromCubemap(o),d.texture.pmremVersion=o.pmremVersion,e.set(o,d),o.addEventListener("dispose",r),d.texture):null}}}return o}function s(o){let l=0,c=6;for(let u=0;u<c;u++)o[u]!==void 0&&l++;return l===c}function r(o){let l=o.target;l.removeEventListener("dispose",r);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:a}}function Kg(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&Ps("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function jg(n,e,t,i){let s={},r=new WeakMap;function a(d){let h=d.target;h.index!==null&&e.remove(h.index);for(let m in h.attributes)e.remove(h.attributes[m]);h.removeEventListener("dispose",a),delete s[h.id];let f=r.get(h);f&&(e.remove(f),r.delete(h)),i.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,t.memory.geometries--}function o(d,h){return s[h.id]===!0||(h.addEventListener("dispose",a),s[h.id]=!0,t.memory.geometries++),h}function l(d){let h=d.attributes;for(let f in h)e.update(h[f],n.ARRAY_BUFFER)}function c(d){let h=[],f=d.index,m=d.attributes.position,_=0;if(f!==null){let v=f.array;_=f.version;for(let y=0,x=v.length;y<x;y+=3){let T=v[y+0],w=v[y+1],C=v[y+2];h.push(T,w,w,C,C,T)}}else if(m!==void 0){let v=m.array;_=m.version;for(let y=0,x=v.length/3-1;y<x;y+=3){let T=y+0,w=y+1,C=y+2;h.push(T,w,w,C,C,T)}}else return;let g=new(oh(h)?Er:Sr)(h,1);g.version=_;let p=r.get(d);p&&e.remove(p),r.set(d,g)}function u(d){let h=r.get(d);if(h){let f=d.index;f!==null&&h.version<f.version&&c(d)}else c(d);return r.get(d)}return{get:o,update:l,getWireframeAttribute:u}}function Qg(n,e,t){let i;function s(h){i=h}let r,a;function o(h){r=h.type,a=h.bytesPerElement}function l(h,f){n.drawElements(i,f,r,h*a),t.update(f,i,1)}function c(h,f,m){m!==0&&(n.drawElementsInstanced(i,f,r,h*a,m),t.update(f,i,m))}function u(h,f,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,r,h,0,m);let g=0;for(let p=0;p<m;p++)g+=f[p];t.update(g,i,1)}function d(h,f,m,_){if(m===0)return;let g=e.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<h.length;p++)c(h[p]/a,f[p],_[p]);else{g.multiDrawElementsInstancedWEBGL(i,f,0,r,h,0,_,0,m);let p=0;for(let v=0;v<m;v++)p+=f[v]*_[v];t.update(p,i,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=d}function e_(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(r/3);break;case n.LINES:t.lines+=o*(r/2);break;case n.LINE_STRIP:t.lines+=o*(r-1);break;case n.LINE_LOOP:t.lines+=o*r;break;case n.POINTS:t.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function t_(n,e,t){let i=new WeakMap,s=new dt;function r(a,o,l){let c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=u!==void 0?u.length:0,h=i.get(o);if(h===void 0||h.count!==d){let S=function(){C.dispose(),i.delete(o),o.removeEventListener("dispose",S)};h!==void 0&&h.texture.dispose();let f=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],v=o.morphAttributes.color||[],y=0;f===!0&&(y=1),m===!0&&(y=2),_===!0&&(y=3);let x=o.attributes.position.count*y,T=1;x>e.maxTextureSize&&(T=Math.ceil(x/e.maxTextureSize),x=e.maxTextureSize);let w=new Float32Array(x*T*4*d),C=new yr(w,x,T,d);C.type=Ln,C.needsUpdate=!0;let R=y*4;for(let M=0;M<d;M++){let L=g[M],N=p[M],B=v[M],G=x*T*4*M;for(let q=0;q<L.count;q++){let W=q*R;f===!0&&(s.fromBufferAttribute(L,q),w[G+W+0]=s.x,w[G+W+1]=s.y,w[G+W+2]=s.z,w[G+W+3]=0),m===!0&&(s.fromBufferAttribute(N,q),w[G+W+4]=s.x,w[G+W+5]=s.y,w[G+W+6]=s.z,w[G+W+7]=0),_===!0&&(s.fromBufferAttribute(B,q),w[G+W+8]=s.x,w[G+W+9]=s.y,w[G+W+10]=s.z,w[G+W+11]=B.itemSize===4?s.w:1)}}h={count:d,texture:C,size:new le(x,T)},i.set(o,h),o.addEventListener("dispose",S)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let f=0;for(let _=0;_<c.length;_++)f+=c[_];let m=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(n,"morphTargetBaseInfluence",m),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",h.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",h.size)}return{update:r}}function n_(n,e,t,i){let s=new WeakMap;function r(l){let c=i.render.frame,u=l.geometry,d=e.get(l,u);if(s.get(d)!==c&&(e.update(d),s.set(d,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let h=l.skeleton;s.get(h)!==c&&(h.update(),s.set(h,c))}return d}function a(){s=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:a}}var hd=new an,qf=new Lr(1,1),ud=new yr,fd=new ao,dd=new Tr,Yf=[],$f=[],Zf=new Float32Array(16),Jf=new Float32Array(9),Kf=new Float32Array(4);function Zs(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=Yf[s];if(r===void 0&&(r=new Float32Array(s),Yf[s]=r),e!==0){i.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(r,o)}return r}function Xt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function qt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Ac(n,e){let t=$f[e];t===void 0&&(t=new Int32Array(e),$f[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function i_(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function s_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Xt(t,e))return;n.uniform2fv(this.addr,e),qt(t,e)}}function r_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Xt(t,e))return;n.uniform3fv(this.addr,e),qt(t,e)}}function a_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Xt(t,e))return;n.uniform4fv(this.addr,e),qt(t,e)}}function o_(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Xt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),qt(t,e)}else{if(Xt(t,i))return;Kf.set(i),n.uniformMatrix2fv(this.addr,!1,Kf),qt(t,i)}}function c_(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Xt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),qt(t,e)}else{if(Xt(t,i))return;Jf.set(i),n.uniformMatrix3fv(this.addr,!1,Jf),qt(t,i)}}function l_(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Xt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),qt(t,e)}else{if(Xt(t,i))return;Zf.set(i),n.uniformMatrix4fv(this.addr,!1,Zf),qt(t,i)}}function h_(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function u_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Xt(t,e))return;n.uniform2iv(this.addr,e),qt(t,e)}}function f_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Xt(t,e))return;n.uniform3iv(this.addr,e),qt(t,e)}}function d_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Xt(t,e))return;n.uniform4iv(this.addr,e),qt(t,e)}}function p_(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function m_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Xt(t,e))return;n.uniform2uiv(this.addr,e),qt(t,e)}}function g_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Xt(t,e))return;n.uniform3uiv(this.addr,e),qt(t,e)}}function __(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Xt(t,e))return;n.uniform4uiv(this.addr,e),qt(t,e)}}function x_(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(qf.compareFunction=rh,r=qf):r=hd,t.setTexture2D(e||r,s)}function v_(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||fd,s)}function y_(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTextureCube(e||dd,s)}function b_(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||ud,s)}function M_(n){switch(n){case 5126:return i_;case 35664:return s_;case 35665:return r_;case 35666:return a_;case 35674:return o_;case 35675:return c_;case 35676:return l_;case 5124:case 35670:return h_;case 35667:case 35671:return u_;case 35668:case 35672:return f_;case 35669:case 35673:return d_;case 5125:return p_;case 36294:return m_;case 36295:return g_;case 36296:return __;case 35678:case 36198:case 36298:case 36306:case 35682:return x_;case 35679:case 36299:case 36307:return v_;case 35680:case 36300:case 36308:case 36293:return y_;case 36289:case 36303:case 36311:case 36292:return b_}}function S_(n,e){n.uniform1fv(this.addr,e)}function E_(n,e){let t=Zs(e,this.size,2);n.uniform2fv(this.addr,t)}function w_(n,e){let t=Zs(e,this.size,3);n.uniform3fv(this.addr,t)}function T_(n,e){let t=Zs(e,this.size,4);n.uniform4fv(this.addr,t)}function A_(n,e){let t=Zs(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function R_(n,e){let t=Zs(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function C_(n,e){let t=Zs(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function I_(n,e){n.uniform1iv(this.addr,e)}function P_(n,e){n.uniform2iv(this.addr,e)}function L_(n,e){n.uniform3iv(this.addr,e)}function D_(n,e){n.uniform4iv(this.addr,e)}function U_(n,e){n.uniform1uiv(this.addr,e)}function N_(n,e){n.uniform2uiv(this.addr,e)}function F_(n,e){n.uniform3uiv(this.addr,e)}function O_(n,e){n.uniform4uiv(this.addr,e)}function B_(n,e,t){let i=this.cache,s=e.length,r=Ac(t,s);Xt(i,r)||(n.uniform1iv(this.addr,r),qt(i,r));for(let a=0;a!==s;++a)t.setTexture2D(e[a]||hd,r[a])}function z_(n,e,t){let i=this.cache,s=e.length,r=Ac(t,s);Xt(i,r)||(n.uniform1iv(this.addr,r),qt(i,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||fd,r[a])}function k_(n,e,t){let i=this.cache,s=e.length,r=Ac(t,s);Xt(i,r)||(n.uniform1iv(this.addr,r),qt(i,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||dd,r[a])}function H_(n,e,t){let i=this.cache,s=e.length,r=Ac(t,s);Xt(i,r)||(n.uniform1iv(this.addr,r),qt(i,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||ud,r[a])}function V_(n){switch(n){case 5126:return S_;case 35664:return E_;case 35665:return w_;case 35666:return T_;case 35674:return A_;case 35675:return R_;case 35676:return C_;case 5124:case 35670:return I_;case 35667:case 35671:return P_;case 35668:case 35672:return L_;case 35669:case 35673:return D_;case 5125:return U_;case 36294:return N_;case 36295:return F_;case 36296:return O_;case 35678:case 36198:case 36298:case 36306:case 35682:return B_;case 35679:case 36299:case 36307:return z_;case 35680:case 36300:case 36308:case 36293:return k_;case 36289:case 36303:case 36311:case 36292:return H_}}var vh=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=M_(t.type)}},yh=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=V_(t.type)}},bh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],i)}}},xh=/(\w+)(\])?(\[|\.)?/g;function jf(n,e){n.seq.push(e),n.map[e.id]=e}function G_(n,e,t){let i=n.name,s=i.length;for(xh.lastIndex=0;;){let r=xh.exec(i),a=xh.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){jf(t,c===void 0?new vh(o,n,e):new yh(o,n,e));break}else{let d=t.map[o];d===void 0&&(d=new bh(o),jf(t,d)),t=d}}}var Ys=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=e.getActiveUniform(t,s),a=e.getUniformLocation(t,r.name);G_(r,a,this)}}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&i.push(a)}return i}};function Qf(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var W_=37297,X_=0;function q_(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}var ed=new Ze;function Y_(n){ct._getMatrix(ed,ct.workingColorSpace,n);let e=`mat3( ${ed.elements.map(t=>t.toFixed(4))} )`;switch(ct.getTransfer(n)){case xr:return[e,"LinearTransferOETF"];case xt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function td(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+q_(n.getShaderSource(e),o)}else return r}function $_(n,e){let t=Y_(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Z_(n,e){let t;switch(e){case df:t="Linear";break;case pf:t="Reinhard";break;case mf:t="Cineon";break;case gf:t="ACESFilmic";break;case xf:t="AgX";break;case Oo:t="Neutral";break;case _f:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var wc=new I;function J_(){ct.getLuminanceCoefficients(wc);let n=wc.x.toFixed(4),e=wc.y.toFixed(4),t=wc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function K_(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ca).join(`
`)}function j_(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function Q_(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function ca(n){return n!==""}function nd(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function id(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var ex=/^[ \t]*#include +<([\w\d./]+)>/gm;function Mh(n){return n.replace(ex,nx)}var tx=new Map;function nx(n,e){let t=Ke[e];if(t===void 0){let i=tx.get(e);if(i!==void 0)t=Ke[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return Mh(t)}var ix=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function sd(n){return n.replace(ix,sx)}function sx(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function rd(n){let e=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function rx(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Yl?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===Ro?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Qn&&(e="SHADOWMAP_TYPE_VSM"),e}function ax(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Ki:case ji:e="ENVMAP_TYPE_CUBE";break;case na:e="ENVMAP_TYPE_CUBE_UV";break}return e}function ox(n){let e="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case ji:e="ENVMAP_MODE_REFRACTION";break}return e}function cx(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Fo:e="ENVMAP_BLENDING_MULTIPLY";break;case uf:e="ENVMAP_BLENDING_MIX";break;case ff:e="ENVMAP_BLENDING_ADD";break}return e}function lx(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function hx(n,e,t,i){let s=n.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=rx(t),c=ax(t),u=ox(t),d=cx(t),h=lx(t),f=K_(t),m=j_(r),_=s.createProgram(),g,p,v=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(ca).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(ca).join(`
`),p.length>0&&(p+=`
`)):(g=[rd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ca).join(`
`),p=[rd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+d:"",h?"#define CUBEUV_TEXEL_WIDTH "+h.texelWidth:"",h?"#define CUBEUV_TEXEL_HEIGHT "+h.texelHeight:"",h?"#define CUBEUV_MAX_MIP "+h.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==mi?"#define TONE_MAPPING":"",t.toneMapping!==mi?Ke.tonemapping_pars_fragment:"",t.toneMapping!==mi?Z_("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ke.colorspace_pars_fragment,$_("linearToOutputTexel",t.outputColorSpace),J_(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ca).join(`
`)),a=Mh(a),a=nd(a,t),a=id(a,t),o=Mh(o),o=nd(o,t),o=id(o,t),a=sd(a),o=sd(o),t.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,g=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",t.glslVersion===ah?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===ah?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let y=v+g+a,x=v+p+o,T=Qf(s,s.VERTEX_SHADER,y),w=Qf(s,s.FRAGMENT_SHADER,x);s.attachShader(_,T),s.attachShader(_,w),t.index0AttributeName!==void 0?s.bindAttribLocation(_,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function C(L){if(n.debug.checkShaderErrors){let N=s.getProgramInfoLog(_)||"",B=s.getShaderInfoLog(T)||"",G=s.getShaderInfoLog(w)||"",q=N.trim(),W=B.trim(),ne=G.trim(),V=!0,de=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(V=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,_,T,w);else{let be=td(s,T,"vertex"),Ee=td(s,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+q+`
`+be+`
`+Ee)}else q!==""?console.warn("THREE.WebGLProgram: Program Info Log:",q):(W===""||ne==="")&&(de=!1);de&&(L.diagnostics={runnable:V,programLog:q,vertexShader:{log:W,prefix:g},fragmentShader:{log:ne,prefix:p}})}s.deleteShader(T),s.deleteShader(w),R=new Ys(s,_),S=Q_(s,_)}let R;this.getUniforms=function(){return R===void 0&&C(this),R};let S;this.getAttributes=function(){return S===void 0&&C(this),S};let M=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=s.getProgramParameter(_,W_)),M},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=X_++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=T,this.fragmentShader=w,this}var ux=0,Sh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(i),a=this._getShaderCacheForMaterial(e);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Eh(e),t.set(e,i)),i}},Eh=class{constructor(e){this.id=ux++,this.code=e,this.usedTimes=0}};function fx(n,e,t,i,s,r,a){let o=new Mr,l=new Sh,c=new Set,u=[],d=s.logarithmicDepthBuffer,h=s.vertexTextures,f=s.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(S){return c.add(S),S===0?"uv":`uv${S}`}function g(S,M,L,N,B){let G=N.fog,q=B.geometry,W=S.isMeshStandardMaterial?N.environment:null,ne=(S.isMeshStandardMaterial?t:e).get(S.envMap||W),V=ne&&ne.mapping===na?ne.image.height:null,de=m[S.type];S.precision!==null&&(f=s.getMaxPrecision(S.precision),f!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",f,"instead."));let be=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,Ee=be!==void 0?be.length:0,$e=0;q.morphAttributes.position!==void 0&&($e=1),q.morphAttributes.normal!==void 0&&($e=2),q.morphAttributes.color!==void 0&&($e=3);let at,_t,ot,Y;if(de){let mt=ei[de];at=mt.vertexShader,_t=mt.fragmentShader}else at=S.vertexShader,_t=S.fragmentShader,l.update(S),ot=l.getVertexShaderID(S),Y=l.getFragmentShaderID(S);let te=n.getRenderTarget(),Se=n.state.buffers.depth.getReversed(),Fe=B.isInstancedMesh===!0,Ae=B.isBatchedMesh===!0,st=!!S.map,wt=!!S.matcap,P=!!ne,ee=!!S.aoMap,J=!!S.lightMap,Z=!!S.bumpMap,$=!!S.normalMap,ue=!!S.displacementMap,se=!!S.emissiveMap,fe=!!S.metalnessMap,Xe=!!S.roughnessMap,We=S.anisotropy>0,A=S.clearcoat>0,b=S.dispersion>0,O=S.iridescence>0,H=S.sheen>0,Q=S.transmission>0,X=We&&!!S.anisotropyMap,Pe=A&&!!S.clearcoatMap,he=A&&!!S.clearcoatNormalMap,Re=A&&!!S.clearcoatRoughnessMap,Ce=O&&!!S.iridescenceMap,re=O&&!!S.iridescenceThicknessMap,ve=H&&!!S.sheenColorMap,ke=H&&!!S.sheenRoughnessMap,Le=!!S.specularMap,_e=!!S.specularColorMap,Je=!!S.specularIntensityMap,D=Q&&!!S.transmissionMap,ce=Q&&!!S.thicknessMap,pe=!!S.gradientMap,we=!!S.alphaMap,ae=S.alphaTest>0,K=!!S.alphaHash,Ie=!!S.extensions,qe=mi;S.toneMapped&&(te===null||te.isXRRenderTarget===!0)&&(qe=n.toneMapping);let Tt={shaderID:de,shaderType:S.type,shaderName:S.name,vertexShader:at,fragmentShader:_t,defines:S.defines,customVertexShaderID:ot,customFragmentShaderID:Y,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:f,batching:Ae,batchingColor:Ae&&B._colorsTexture!==null,instancing:Fe,instancingColor:Fe&&B.instanceColor!==null,instancingMorph:Fe&&B.morphTexture!==null,supportsVertexTextures:h,outputColorSpace:te===null?n.outputColorSpace:te.isXRRenderTarget===!0?te.texture.colorSpace:Xi,alphaToCoverage:!!S.alphaToCoverage,map:st,matcap:wt,envMap:P,envMapMode:P&&ne.mapping,envMapCubeUVHeight:V,aoMap:ee,lightMap:J,bumpMap:Z,normalMap:$,displacementMap:h&&ue,emissiveMap:se,normalMapObjectSpace:$&&S.normalMapType===Sf,normalMapTangentSpace:$&&S.normalMapType===Mc,metalnessMap:fe,roughnessMap:Xe,anisotropy:We,anisotropyMap:X,clearcoat:A,clearcoatMap:Pe,clearcoatNormalMap:he,clearcoatRoughnessMap:Re,dispersion:b,iridescence:O,iridescenceMap:Ce,iridescenceThicknessMap:re,sheen:H,sheenColorMap:ve,sheenRoughnessMap:ke,specularMap:Le,specularColorMap:_e,specularIntensityMap:Je,transmission:Q,transmissionMap:D,thicknessMap:ce,gradientMap:pe,opaque:S.transparent===!1&&S.blending===Gi&&S.alphaToCoverage===!1,alphaMap:we,alphaTest:ae,alphaHash:K,combine:S.combine,mapUv:st&&_(S.map.channel),aoMapUv:ee&&_(S.aoMap.channel),lightMapUv:J&&_(S.lightMap.channel),bumpMapUv:Z&&_(S.bumpMap.channel),normalMapUv:$&&_(S.normalMap.channel),displacementMapUv:ue&&_(S.displacementMap.channel),emissiveMapUv:se&&_(S.emissiveMap.channel),metalnessMapUv:fe&&_(S.metalnessMap.channel),roughnessMapUv:Xe&&_(S.roughnessMap.channel),anisotropyMapUv:X&&_(S.anisotropyMap.channel),clearcoatMapUv:Pe&&_(S.clearcoatMap.channel),clearcoatNormalMapUv:he&&_(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Re&&_(S.clearcoatRoughnessMap.channel),iridescenceMapUv:Ce&&_(S.iridescenceMap.channel),iridescenceThicknessMapUv:re&&_(S.iridescenceThicknessMap.channel),sheenColorMapUv:ve&&_(S.sheenColorMap.channel),sheenRoughnessMapUv:ke&&_(S.sheenRoughnessMap.channel),specularMapUv:Le&&_(S.specularMap.channel),specularColorMapUv:_e&&_(S.specularColorMap.channel),specularIntensityMapUv:Je&&_(S.specularIntensityMap.channel),transmissionMapUv:D&&_(S.transmissionMap.channel),thicknessMapUv:ce&&_(S.thicknessMap.channel),alphaMapUv:we&&_(S.alphaMap.channel),vertexTangents:!!q.attributes.tangent&&($||We),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,pointsUvs:B.isPoints===!0&&!!q.attributes.uv&&(st||we),fog:!!G,useFog:S.fog===!0,fogExp2:!!G&&G.isFogExp2,flatShading:S.flatShading===!0&&S.wireframe===!1,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:Se,skinning:B.isSkinnedMesh===!0,morphTargets:q.morphAttributes.position!==void 0,morphNormals:q.morphAttributes.normal!==void 0,morphColors:q.morphAttributes.color!==void 0,morphTargetsCount:Ee,morphTextureStride:$e,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:S.dithering,shadowMapEnabled:n.shadowMap.enabled&&L.length>0,shadowMapType:n.shadowMap.type,toneMapping:qe,decodeVideoTexture:st&&S.map.isVideoTexture===!0&&ct.getTransfer(S.map.colorSpace)===xt,decodeVideoTextureEmissive:se&&S.emissiveMap.isVideoTexture===!0&&ct.getTransfer(S.emissiveMap.colorSpace)===xt,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===gn,flipSided:S.side===en,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:Ie&&S.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ie&&S.extensions.multiDraw===!0||Ae)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return Tt.vertexUv1s=c.has(1),Tt.vertexUv2s=c.has(2),Tt.vertexUv3s=c.has(3),c.clear(),Tt}function p(S){let M=[];if(S.shaderID?M.push(S.shaderID):(M.push(S.customVertexShaderID),M.push(S.customFragmentShaderID)),S.defines!==void 0)for(let L in S.defines)M.push(L),M.push(S.defines[L]);return S.isRawShaderMaterial===!1&&(v(M,S),y(M,S),M.push(n.outputColorSpace)),M.push(S.customProgramCacheKey),M.join()}function v(S,M){S.push(M.precision),S.push(M.outputColorSpace),S.push(M.envMapMode),S.push(M.envMapCubeUVHeight),S.push(M.mapUv),S.push(M.alphaMapUv),S.push(M.lightMapUv),S.push(M.aoMapUv),S.push(M.bumpMapUv),S.push(M.normalMapUv),S.push(M.displacementMapUv),S.push(M.emissiveMapUv),S.push(M.metalnessMapUv),S.push(M.roughnessMapUv),S.push(M.anisotropyMapUv),S.push(M.clearcoatMapUv),S.push(M.clearcoatNormalMapUv),S.push(M.clearcoatRoughnessMapUv),S.push(M.iridescenceMapUv),S.push(M.iridescenceThicknessMapUv),S.push(M.sheenColorMapUv),S.push(M.sheenRoughnessMapUv),S.push(M.specularMapUv),S.push(M.specularColorMapUv),S.push(M.specularIntensityMapUv),S.push(M.transmissionMapUv),S.push(M.thicknessMapUv),S.push(M.combine),S.push(M.fogExp2),S.push(M.sizeAttenuation),S.push(M.morphTargetsCount),S.push(M.morphAttributeCount),S.push(M.numDirLights),S.push(M.numPointLights),S.push(M.numSpotLights),S.push(M.numSpotLightMaps),S.push(M.numHemiLights),S.push(M.numRectAreaLights),S.push(M.numDirLightShadows),S.push(M.numPointLightShadows),S.push(M.numSpotLightShadows),S.push(M.numSpotLightShadowsWithMaps),S.push(M.numLightProbes),S.push(M.shadowMapType),S.push(M.toneMapping),S.push(M.numClippingPlanes),S.push(M.numClipIntersection),S.push(M.depthPacking)}function y(S,M){o.disableAll(),M.supportsVertexTextures&&o.enable(0),M.instancing&&o.enable(1),M.instancingColor&&o.enable(2),M.instancingMorph&&o.enable(3),M.matcap&&o.enable(4),M.envMap&&o.enable(5),M.normalMapObjectSpace&&o.enable(6),M.normalMapTangentSpace&&o.enable(7),M.clearcoat&&o.enable(8),M.iridescence&&o.enable(9),M.alphaTest&&o.enable(10),M.vertexColors&&o.enable(11),M.vertexAlphas&&o.enable(12),M.vertexUv1s&&o.enable(13),M.vertexUv2s&&o.enable(14),M.vertexUv3s&&o.enable(15),M.vertexTangents&&o.enable(16),M.anisotropy&&o.enable(17),M.alphaHash&&o.enable(18),M.batching&&o.enable(19),M.dispersion&&o.enable(20),M.batchingColor&&o.enable(21),M.gradientMap&&o.enable(22),S.push(o.mask),o.disableAll(),M.fog&&o.enable(0),M.useFog&&o.enable(1),M.flatShading&&o.enable(2),M.logarithmicDepthBuffer&&o.enable(3),M.reversedDepthBuffer&&o.enable(4),M.skinning&&o.enable(5),M.morphTargets&&o.enable(6),M.morphNormals&&o.enable(7),M.morphColors&&o.enable(8),M.premultipliedAlpha&&o.enable(9),M.shadowMapEnabled&&o.enable(10),M.doubleSided&&o.enable(11),M.flipSided&&o.enable(12),M.useDepthPacking&&o.enable(13),M.dithering&&o.enable(14),M.transmission&&o.enable(15),M.sheen&&o.enable(16),M.opaque&&o.enable(17),M.pointsUvs&&o.enable(18),M.decodeVideoTexture&&o.enable(19),M.decodeVideoTextureEmissive&&o.enable(20),M.alphaToCoverage&&o.enable(21),S.push(o.mask)}function x(S){let M=m[S.type],L;if(M){let N=ei[M];L=Uf.clone(N.uniforms)}else L=S.uniforms;return L}function T(S,M){let L;for(let N=0,B=u.length;N<B;N++){let G=u[N];if(G.cacheKey===M){L=G,++L.usedTimes;break}}return L===void 0&&(L=new hx(n,M,S,r),u.push(L)),L}function w(S){if(--S.usedTimes===0){let M=u.indexOf(S);u[M]=u[u.length-1],u.pop(),S.destroy()}}function C(S){l.remove(S)}function R(){l.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:x,acquireProgram:T,releaseProgram:w,releaseShaderCache:C,programs:u,dispose:R}}function dx(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,l){n.get(a)[o]=l}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function px(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function ad(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function od(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function a(d,h,f,m,_,g){let p=n[e];return p===void 0?(p={id:d.id,object:d,geometry:h,material:f,groupOrder:m,renderOrder:d.renderOrder,z:_,group:g},n[e]=p):(p.id=d.id,p.object=d,p.geometry=h,p.material=f,p.groupOrder=m,p.renderOrder=d.renderOrder,p.z=_,p.group=g),e++,p}function o(d,h,f,m,_,g){let p=a(d,h,f,m,_,g);f.transmission>0?i.push(p):f.transparent===!0?s.push(p):t.push(p)}function l(d,h,f,m,_,g){let p=a(d,h,f,m,_,g);f.transmission>0?i.unshift(p):f.transparent===!0?s.unshift(p):t.unshift(p)}function c(d,h){t.length>1&&t.sort(d||px),i.length>1&&i.sort(h||ad),s.length>1&&s.sort(h||ad)}function u(){for(let d=e,h=n.length;d<h;d++){let f=n[d];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:o,unshift:l,finish:u,sort:c}}function mx(){let n=new WeakMap;function e(i,s){let r=n.get(i),a;return r===void 0?(a=new od,n.set(i,[a])):s>=r.length?(a=new od,r.push(a)):a=r[s],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function gx(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new I,color:new Ye};break;case"SpotLight":t={position:new I,direction:new I,color:new Ye,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new I,color:new Ye,distance:0,decay:0};break;case"HemisphereLight":t={direction:new I,skyColor:new Ye,groundColor:new Ye};break;case"RectAreaLight":t={color:new Ye,position:new I,halfWidth:new I,halfHeight:new I};break}return n[e.id]=t,t}}}function _x(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new le};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new le};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new le,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var xx=0;function vx(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function yx(n){let e=new gx,t=_x(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new I);let s=new I,r=new Qe,a=new Qe;function o(c){let u=0,d=0,h=0;for(let S=0;S<9;S++)i.probe[S].set(0,0,0);let f=0,m=0,_=0,g=0,p=0,v=0,y=0,x=0,T=0,w=0,C=0;c.sort(vx);for(let S=0,M=c.length;S<M;S++){let L=c[S],N=L.color,B=L.intensity,G=L.distance,q=L.shadow&&L.shadow.map?L.shadow.map.texture:null;if(L.isAmbientLight)u+=N.r*B,d+=N.g*B,h+=N.b*B;else if(L.isLightProbe){for(let W=0;W<9;W++)i.probe[W].addScaledVector(L.sh.coefficients[W],B);C++}else if(L.isDirectionalLight){let W=e.get(L);if(W.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let ne=L.shadow,V=t.get(L);V.shadowIntensity=ne.intensity,V.shadowBias=ne.bias,V.shadowNormalBias=ne.normalBias,V.shadowRadius=ne.radius,V.shadowMapSize=ne.mapSize,i.directionalShadow[f]=V,i.directionalShadowMap[f]=q,i.directionalShadowMatrix[f]=L.shadow.matrix,v++}i.directional[f]=W,f++}else if(L.isSpotLight){let W=e.get(L);W.position.setFromMatrixPosition(L.matrixWorld),W.color.copy(N).multiplyScalar(B),W.distance=G,W.coneCos=Math.cos(L.angle),W.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),W.decay=L.decay,i.spot[_]=W;let ne=L.shadow;if(L.map&&(i.spotLightMap[T]=L.map,T++,ne.updateMatrices(L),L.castShadow&&w++),i.spotLightMatrix[_]=ne.matrix,L.castShadow){let V=t.get(L);V.shadowIntensity=ne.intensity,V.shadowBias=ne.bias,V.shadowNormalBias=ne.normalBias,V.shadowRadius=ne.radius,V.shadowMapSize=ne.mapSize,i.spotShadow[_]=V,i.spotShadowMap[_]=q,x++}_++}else if(L.isRectAreaLight){let W=e.get(L);W.color.copy(N).multiplyScalar(B),W.halfWidth.set(L.width*.5,0,0),W.halfHeight.set(0,L.height*.5,0),i.rectArea[g]=W,g++}else if(L.isPointLight){let W=e.get(L);if(W.color.copy(L.color).multiplyScalar(L.intensity),W.distance=L.distance,W.decay=L.decay,L.castShadow){let ne=L.shadow,V=t.get(L);V.shadowIntensity=ne.intensity,V.shadowBias=ne.bias,V.shadowNormalBias=ne.normalBias,V.shadowRadius=ne.radius,V.shadowMapSize=ne.mapSize,V.shadowCameraNear=ne.camera.near,V.shadowCameraFar=ne.camera.far,i.pointShadow[m]=V,i.pointShadowMap[m]=q,i.pointShadowMatrix[m]=L.shadow.matrix,y++}i.point[m]=W,m++}else if(L.isHemisphereLight){let W=e.get(L);W.skyColor.copy(L.color).multiplyScalar(B),W.groundColor.copy(L.groundColor).multiplyScalar(B),i.hemi[p]=W,p++}}g>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ge.LTC_FLOAT_1,i.rectAreaLTC2=ge.LTC_FLOAT_2):(i.rectAreaLTC1=ge.LTC_HALF_1,i.rectAreaLTC2=ge.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=d,i.ambient[2]=h;let R=i.hash;(R.directionalLength!==f||R.pointLength!==m||R.spotLength!==_||R.rectAreaLength!==g||R.hemiLength!==p||R.numDirectionalShadows!==v||R.numPointShadows!==y||R.numSpotShadows!==x||R.numSpotMaps!==T||R.numLightProbes!==C)&&(i.directional.length=f,i.spot.length=_,i.rectArea.length=g,i.point.length=m,i.hemi.length=p,i.directionalShadow.length=v,i.directionalShadowMap.length=v,i.pointShadow.length=y,i.pointShadowMap.length=y,i.spotShadow.length=x,i.spotShadowMap.length=x,i.directionalShadowMatrix.length=v,i.pointShadowMatrix.length=y,i.spotLightMatrix.length=x+T-w,i.spotLightMap.length=T,i.numSpotLightShadowsWithMaps=w,i.numLightProbes=C,R.directionalLength=f,R.pointLength=m,R.spotLength=_,R.rectAreaLength=g,R.hemiLength=p,R.numDirectionalShadows=v,R.numPointShadows=y,R.numSpotShadows=x,R.numSpotMaps=T,R.numLightProbes=C,i.version=xx++)}function l(c,u){let d=0,h=0,f=0,m=0,_=0,g=u.matrixWorldInverse;for(let p=0,v=c.length;p<v;p++){let y=c[p];if(y.isDirectionalLight){let x=i.directional[d];x.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(g),d++}else if(y.isSpotLight){let x=i.spot[f];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(g),x.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(g),f++}else if(y.isRectAreaLight){let x=i.rectArea[m];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(g),a.identity(),r.copy(y.matrixWorld),r.premultiply(g),a.extractRotation(r),x.halfWidth.set(y.width*.5,0,0),x.halfHeight.set(0,y.height*.5,0),x.halfWidth.applyMatrix4(a),x.halfHeight.applyMatrix4(a),m++}else if(y.isPointLight){let x=i.point[h];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(g),h++}else if(y.isHemisphereLight){let x=i.hemi[_];x.direction.setFromMatrixPosition(y.matrixWorld),x.direction.transformDirection(g),_++}}}return{setup:o,setupView:l,state:i}}function cd(n){let e=new yx(n),t=[],i=[];function s(u){c.camera=u,t.length=0,i.length=0}function r(u){t.push(u)}function a(u){i.push(u)}function o(){e.setup(t)}function l(u){e.setupView(t,u)}let c={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function bx(n){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new cd(n),e.set(s,[o])):r>=a.length?(o=new cd(n),a.push(o)):o=a[r],o}function i(){e=new WeakMap}return{get:t,dispose:i}}var Mx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Sx=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function Ex(n,e,t){let i=new Ns,s=new le,r=new le,a=new dt,o=new mo({depthPacking:Mf}),l=new go,c={},u=t.maxTextureSize,d={[li]:en,[en]:li,[gn]:gn},h=new kn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new le},radius:{value:4}},vertexShader:Mx,fragmentShader:Sx}),f=h.clone();f.defines.HORIZONTAL_PASS=1;let m=new Zt;m.setAttribute("position",new Vt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new et(m,h),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Yl;let p=this.type;this.render=function(w,C,R){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||w.length===0)return;let S=n.getRenderTarget(),M=n.getActiveCubeFace(),L=n.getActiveMipmapLevel(),N=n.state;N.setBlending(pi),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);let B=p!==Qn&&this.type===Qn,G=p===Qn&&this.type!==Qn;for(let q=0,W=w.length;q<W;q++){let ne=w[q],V=ne.shadow;if(V===void 0){console.warn("THREE.WebGLShadowMap:",ne,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;s.copy(V.mapSize);let de=V.getFrameExtents();if(s.multiply(de),r.copy(V.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/de.x),s.x=r.x*de.x,V.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/de.y),s.y=r.y*de.y,V.mapSize.y=r.y)),V.map===null||B===!0||G===!0){let Ee=this.type!==Qn?{minFilter:pn,magFilter:pn}:{};V.map!==null&&V.map.dispose(),V.map=new Jn(s.x,s.y,Ee),V.map.texture.name=ne.name+".shadowMap",V.camera.updateProjectionMatrix()}n.setRenderTarget(V.map),n.clear();let be=V.getViewportCount();for(let Ee=0;Ee<be;Ee++){let $e=V.getViewport(Ee);a.set(r.x*$e.x,r.y*$e.y,r.x*$e.z,r.y*$e.w),N.viewport(a),V.updateMatrices(ne,Ee),i=V.getFrustum(),x(C,R,V.camera,ne,this.type)}V.isPointLightShadow!==!0&&this.type===Qn&&v(V,R),V.needsUpdate=!1}p=this.type,g.needsUpdate=!1,n.setRenderTarget(S,M,L)};function v(w,C){let R=e.update(_);h.defines.VSM_SAMPLES!==w.blurSamples&&(h.defines.VSM_SAMPLES=w.blurSamples,f.defines.VSM_SAMPLES=w.blurSamples,h.needsUpdate=!0,f.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new Jn(s.x,s.y)),h.uniforms.shadow_pass.value=w.map.texture,h.uniforms.resolution.value=w.mapSize,h.uniforms.radius.value=w.radius,n.setRenderTarget(w.mapPass),n.clear(),n.renderBufferDirect(C,null,R,h,_,null),f.uniforms.shadow_pass.value=w.mapPass.texture,f.uniforms.resolution.value=w.mapSize,f.uniforms.radius.value=w.radius,n.setRenderTarget(w.map),n.clear(),n.renderBufferDirect(C,null,R,f,_,null)}function y(w,C,R,S){let M=null,L=R.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(L!==void 0)M=L;else if(M=R.isPointLight===!0?l:o,n.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0||C.alphaToCoverage===!0){let N=M.uuid,B=C.uuid,G=c[N];G===void 0&&(G={},c[N]=G);let q=G[B];q===void 0&&(q=M.clone(),G[B]=q,C.addEventListener("dispose",T)),M=q}if(M.visible=C.visible,M.wireframe=C.wireframe,S===Qn?M.side=C.shadowSide!==null?C.shadowSide:C.side:M.side=C.shadowSide!==null?C.shadowSide:d[C.side],M.alphaMap=C.alphaMap,M.alphaTest=C.alphaToCoverage===!0?.5:C.alphaTest,M.map=C.map,M.clipShadows=C.clipShadows,M.clippingPlanes=C.clippingPlanes,M.clipIntersection=C.clipIntersection,M.displacementMap=C.displacementMap,M.displacementScale=C.displacementScale,M.displacementBias=C.displacementBias,M.wireframeLinewidth=C.wireframeLinewidth,M.linewidth=C.linewidth,R.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let N=n.properties.get(M);N.light=R}return M}function x(w,C,R,S,M){if(w.visible===!1)return;if(w.layers.test(C.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&M===Qn)&&(!w.frustumCulled||i.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,w.matrixWorld);let B=e.update(w),G=w.material;if(Array.isArray(G)){let q=B.groups;for(let W=0,ne=q.length;W<ne;W++){let V=q[W],de=G[V.materialIndex];if(de&&de.visible){let be=y(w,de,S,M);w.onBeforeShadow(n,w,C,R,B,be,V),n.renderBufferDirect(R,null,B,be,w,V),w.onAfterShadow(n,w,C,R,B,be,V)}}}else if(G.visible){let q=y(w,G,S,M);w.onBeforeShadow(n,w,C,R,B,q,null),n.renderBufferDirect(R,null,B,q,w,null),w.onAfterShadow(n,w,C,R,B,q,null)}}let N=w.children;for(let B=0,G=N.length;B<G;B++)x(N[B],C,R,S,M)}function T(w){w.target.removeEventListener("dispose",T);for(let R in c){let S=c[R],M=w.target.uuid;M in S&&(S[M].dispose(),delete S[M])}}}var wx={[Co]:Io,[Po]:Uo,[Lo]:No,[Wi]:Do,[Io]:Co,[Uo]:Po,[No]:Lo,[Do]:Wi};function Tx(n,e){function t(){let D=!1,ce=new dt,pe=null,we=new dt(0,0,0,0);return{setMask:function(ae){pe!==ae&&!D&&(n.colorMask(ae,ae,ae,ae),pe=ae)},setLocked:function(ae){D=ae},setClear:function(ae,K,Ie,qe,Tt){Tt===!0&&(ae*=qe,K*=qe,Ie*=qe),ce.set(ae,K,Ie,qe),we.equals(ce)===!1&&(n.clearColor(ae,K,Ie,qe),we.copy(ce))},reset:function(){D=!1,pe=null,we.set(-1,0,0,0)}}}function i(){let D=!1,ce=!1,pe=null,we=null,ae=null;return{setReversed:function(K){if(ce!==K){let Ie=e.get("EXT_clip_control");K?Ie.clipControlEXT(Ie.LOWER_LEFT_EXT,Ie.ZERO_TO_ONE_EXT):Ie.clipControlEXT(Ie.LOWER_LEFT_EXT,Ie.NEGATIVE_ONE_TO_ONE_EXT),ce=K;let qe=ae;ae=null,this.setClear(qe)}},getReversed:function(){return ce},setTest:function(K){K?te(n.DEPTH_TEST):Se(n.DEPTH_TEST)},setMask:function(K){pe!==K&&!D&&(n.depthMask(K),pe=K)},setFunc:function(K){if(ce&&(K=wx[K]),we!==K){switch(K){case Co:n.depthFunc(n.NEVER);break;case Io:n.depthFunc(n.ALWAYS);break;case Po:n.depthFunc(n.LESS);break;case Wi:n.depthFunc(n.LEQUAL);break;case Lo:n.depthFunc(n.EQUAL);break;case Do:n.depthFunc(n.GEQUAL);break;case Uo:n.depthFunc(n.GREATER);break;case No:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}we=K}},setLocked:function(K){D=K},setClear:function(K){ae!==K&&(ce&&(K=1-K),n.clearDepth(K),ae=K)},reset:function(){D=!1,pe=null,we=null,ae=null,ce=!1}}}function s(){let D=!1,ce=null,pe=null,we=null,ae=null,K=null,Ie=null,qe=null,Tt=null;return{setTest:function(mt){D||(mt?te(n.STENCIL_TEST):Se(n.STENCIL_TEST))},setMask:function(mt){ce!==mt&&!D&&(n.stencilMask(mt),ce=mt)},setFunc:function(mt,ni,$n){(pe!==mt||we!==ni||ae!==$n)&&(n.stencilFunc(mt,ni,$n),pe=mt,we=ni,ae=$n)},setOp:function(mt,ni,$n){(K!==mt||Ie!==ni||qe!==$n)&&(n.stencilOp(mt,ni,$n),K=mt,Ie=ni,qe=$n)},setLocked:function(mt){D=mt},setClear:function(mt){Tt!==mt&&(n.clearStencil(mt),Tt=mt)},reset:function(){D=!1,ce=null,pe=null,we=null,ae=null,K=null,Ie=null,qe=null,Tt=null}}}let r=new t,a=new i,o=new s,l=new WeakMap,c=new WeakMap,u={},d={},h=new WeakMap,f=[],m=null,_=!1,g=null,p=null,v=null,y=null,x=null,T=null,w=null,C=new Ye(0,0,0),R=0,S=!1,M=null,L=null,N=null,B=null,G=null,q=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),W=!1,ne=0,V=n.getParameter(n.VERSION);V.indexOf("WebGL")!==-1?(ne=parseFloat(/^WebGL (\d)/.exec(V)[1]),W=ne>=1):V.indexOf("OpenGL ES")!==-1&&(ne=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),W=ne>=2);let de=null,be={},Ee=n.getParameter(n.SCISSOR_BOX),$e=n.getParameter(n.VIEWPORT),at=new dt().fromArray(Ee),_t=new dt().fromArray($e);function ot(D,ce,pe,we){let ae=new Uint8Array(4),K=n.createTexture();n.bindTexture(D,K),n.texParameteri(D,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(D,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Ie=0;Ie<pe;Ie++)D===n.TEXTURE_3D||D===n.TEXTURE_2D_ARRAY?n.texImage3D(ce,0,n.RGBA,1,1,we,0,n.RGBA,n.UNSIGNED_BYTE,ae):n.texImage2D(ce+Ie,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,ae);return K}let Y={};Y[n.TEXTURE_2D]=ot(n.TEXTURE_2D,n.TEXTURE_2D,1),Y[n.TEXTURE_CUBE_MAP]=ot(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Y[n.TEXTURE_2D_ARRAY]=ot(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Y[n.TEXTURE_3D]=ot(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),te(n.DEPTH_TEST),a.setFunc(Wi),Z(!1),$(ql),te(n.CULL_FACE),ee(pi);function te(D){u[D]!==!0&&(n.enable(D),u[D]=!0)}function Se(D){u[D]!==!1&&(n.disable(D),u[D]=!1)}function Fe(D,ce){return d[D]!==ce?(n.bindFramebuffer(D,ce),d[D]=ce,D===n.DRAW_FRAMEBUFFER&&(d[n.FRAMEBUFFER]=ce),D===n.FRAMEBUFFER&&(d[n.DRAW_FRAMEBUFFER]=ce),!0):!1}function Ae(D,ce){let pe=f,we=!1;if(D){pe=h.get(ce),pe===void 0&&(pe=[],h.set(ce,pe));let ae=D.textures;if(pe.length!==ae.length||pe[0]!==n.COLOR_ATTACHMENT0){for(let K=0,Ie=ae.length;K<Ie;K++)pe[K]=n.COLOR_ATTACHMENT0+K;pe.length=ae.length,we=!0}}else pe[0]!==n.BACK&&(pe[0]=n.BACK,we=!0);we&&n.drawBuffers(pe)}function st(D){return m!==D?(n.useProgram(D),m=D,!0):!1}let wt={[Ai]:n.FUNC_ADD,[Yu]:n.FUNC_SUBTRACT,[$u]:n.FUNC_REVERSE_SUBTRACT};wt[Zu]=n.MIN,wt[Ju]=n.MAX;let P={[Ku]:n.ZERO,[ju]:n.ONE,[Qu]:n.SRC_COLOR,[ja]:n.SRC_ALPHA,[af]:n.SRC_ALPHA_SATURATE,[sf]:n.DST_COLOR,[tf]:n.DST_ALPHA,[ef]:n.ONE_MINUS_SRC_COLOR,[Qa]:n.ONE_MINUS_SRC_ALPHA,[rf]:n.ONE_MINUS_DST_COLOR,[nf]:n.ONE_MINUS_DST_ALPHA,[of]:n.CONSTANT_COLOR,[cf]:n.ONE_MINUS_CONSTANT_COLOR,[lf]:n.CONSTANT_ALPHA,[hf]:n.ONE_MINUS_CONSTANT_ALPHA};function ee(D,ce,pe,we,ae,K,Ie,qe,Tt,mt){if(D===pi){_===!0&&(Se(n.BLEND),_=!1);return}if(_===!1&&(te(n.BLEND),_=!0),D!==qu){if(D!==g||mt!==S){if((p!==Ai||x!==Ai)&&(n.blendEquation(n.FUNC_ADD),p=Ai,x=Ai),mt)switch(D){case Gi:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case $l:n.blendFunc(n.ONE,n.ONE);break;case Zl:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Jl:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}else switch(D){case Gi:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case $l:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Zl:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Jl:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}v=null,y=null,T=null,w=null,C.set(0,0,0),R=0,g=D,S=mt}return}ae=ae||ce,K=K||pe,Ie=Ie||we,(ce!==p||ae!==x)&&(n.blendEquationSeparate(wt[ce],wt[ae]),p=ce,x=ae),(pe!==v||we!==y||K!==T||Ie!==w)&&(n.blendFuncSeparate(P[pe],P[we],P[K],P[Ie]),v=pe,y=we,T=K,w=Ie),(qe.equals(C)===!1||Tt!==R)&&(n.blendColor(qe.r,qe.g,qe.b,Tt),C.copy(qe),R=Tt),g=D,S=!1}function J(D,ce){D.side===gn?Se(n.CULL_FACE):te(n.CULL_FACE);let pe=D.side===en;ce&&(pe=!pe),Z(pe),D.blending===Gi&&D.transparent===!1?ee(pi):ee(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),a.setFunc(D.depthFunc),a.setTest(D.depthTest),a.setMask(D.depthWrite),r.setMask(D.colorWrite);let we=D.stencilWrite;o.setTest(we),we&&(o.setMask(D.stencilWriteMask),o.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),o.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),se(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?te(n.SAMPLE_ALPHA_TO_COVERAGE):Se(n.SAMPLE_ALPHA_TO_COVERAGE)}function Z(D){M!==D&&(D?n.frontFace(n.CW):n.frontFace(n.CCW),M=D)}function $(D){D!==Wu?(te(n.CULL_FACE),D!==L&&(D===ql?n.cullFace(n.BACK):D===Xu?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Se(n.CULL_FACE),L=D}function ue(D){D!==N&&(W&&n.lineWidth(D),N=D)}function se(D,ce,pe){D?(te(n.POLYGON_OFFSET_FILL),(B!==ce||G!==pe)&&(n.polygonOffset(ce,pe),B=ce,G=pe)):Se(n.POLYGON_OFFSET_FILL)}function fe(D){D?te(n.SCISSOR_TEST):Se(n.SCISSOR_TEST)}function Xe(D){D===void 0&&(D=n.TEXTURE0+q-1),de!==D&&(n.activeTexture(D),de=D)}function We(D,ce,pe){pe===void 0&&(de===null?pe=n.TEXTURE0+q-1:pe=de);let we=be[pe];we===void 0&&(we={type:void 0,texture:void 0},be[pe]=we),(we.type!==D||we.texture!==ce)&&(de!==pe&&(n.activeTexture(pe),de=pe),n.bindTexture(D,ce||Y[D]),we.type=D,we.texture=ce)}function A(){let D=be[de];D!==void 0&&D.type!==void 0&&(n.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function b(){try{n.compressedTexImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function O(){try{n.compressedTexImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function H(){try{n.texSubImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Q(){try{n.texSubImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function X(){try{n.compressedTexSubImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Pe(){try{n.compressedTexSubImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function he(){try{n.texStorage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Re(){try{n.texStorage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Ce(){try{n.texImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function re(){try{n.texImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function ve(D){at.equals(D)===!1&&(n.scissor(D.x,D.y,D.z,D.w),at.copy(D))}function ke(D){_t.equals(D)===!1&&(n.viewport(D.x,D.y,D.z,D.w),_t.copy(D))}function Le(D,ce){let pe=c.get(ce);pe===void 0&&(pe=new WeakMap,c.set(ce,pe));let we=pe.get(D);we===void 0&&(we=n.getUniformBlockIndex(ce,D.name),pe.set(D,we))}function _e(D,ce){let we=c.get(ce).get(D);l.get(ce)!==we&&(n.uniformBlockBinding(ce,we,D.__bindingPointIndex),l.set(ce,we))}function Je(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),u={},de=null,be={},d={},h=new WeakMap,f=[],m=null,_=!1,g=null,p=null,v=null,y=null,x=null,T=null,w=null,C=new Ye(0,0,0),R=0,S=!1,M=null,L=null,N=null,B=null,G=null,at.set(0,0,n.canvas.width,n.canvas.height),_t.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:te,disable:Se,bindFramebuffer:Fe,drawBuffers:Ae,useProgram:st,setBlending:ee,setMaterial:J,setFlipSided:Z,setCullFace:$,setLineWidth:ue,setPolygonOffset:se,setScissorTest:fe,activeTexture:Xe,bindTexture:We,unbindTexture:A,compressedTexImage2D:b,compressedTexImage3D:O,texImage2D:Ce,texImage3D:re,updateUBOMapping:Le,uniformBlockBinding:_e,texStorage2D:he,texStorage3D:Re,texSubImage2D:H,texSubImage3D:Q,compressedTexSubImage2D:X,compressedTexSubImage3D:Pe,scissor:ve,viewport:ke,reset:Je}}function Ax(n,e,t,i,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new le,u=new WeakMap,d,h=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(A,b){return f?new OffscreenCanvas(A,b):Is("canvas")}function _(A,b,O){let H=1,Q=We(A);if((Q.width>O||Q.height>O)&&(H=O/Math.max(Q.width,Q.height)),H<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){let X=Math.floor(H*Q.width),Pe=Math.floor(H*Q.height);d===void 0&&(d=m(X,Pe));let he=b?m(X,Pe):d;return he.width=X,he.height=Pe,he.getContext("2d").drawImage(A,0,0,X,Pe),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+X+"x"+Pe+")."),he}else return"data"in A&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),A;return A}function g(A){return A.generateMipmaps}function p(A){n.generateMipmap(A)}function v(A){return A.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?n.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function y(A,b,O,H,Q=!1){if(A!==null){if(n[A]!==void 0)return n[A];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let X=b;if(b===n.RED&&(O===n.FLOAT&&(X=n.R32F),O===n.HALF_FLOAT&&(X=n.R16F),O===n.UNSIGNED_BYTE&&(X=n.R8)),b===n.RED_INTEGER&&(O===n.UNSIGNED_BYTE&&(X=n.R8UI),O===n.UNSIGNED_SHORT&&(X=n.R16UI),O===n.UNSIGNED_INT&&(X=n.R32UI),O===n.BYTE&&(X=n.R8I),O===n.SHORT&&(X=n.R16I),O===n.INT&&(X=n.R32I)),b===n.RG&&(O===n.FLOAT&&(X=n.RG32F),O===n.HALF_FLOAT&&(X=n.RG16F),O===n.UNSIGNED_BYTE&&(X=n.RG8)),b===n.RG_INTEGER&&(O===n.UNSIGNED_BYTE&&(X=n.RG8UI),O===n.UNSIGNED_SHORT&&(X=n.RG16UI),O===n.UNSIGNED_INT&&(X=n.RG32UI),O===n.BYTE&&(X=n.RG8I),O===n.SHORT&&(X=n.RG16I),O===n.INT&&(X=n.RG32I)),b===n.RGB_INTEGER&&(O===n.UNSIGNED_BYTE&&(X=n.RGB8UI),O===n.UNSIGNED_SHORT&&(X=n.RGB16UI),O===n.UNSIGNED_INT&&(X=n.RGB32UI),O===n.BYTE&&(X=n.RGB8I),O===n.SHORT&&(X=n.RGB16I),O===n.INT&&(X=n.RGB32I)),b===n.RGBA_INTEGER&&(O===n.UNSIGNED_BYTE&&(X=n.RGBA8UI),O===n.UNSIGNED_SHORT&&(X=n.RGBA16UI),O===n.UNSIGNED_INT&&(X=n.RGBA32UI),O===n.BYTE&&(X=n.RGBA8I),O===n.SHORT&&(X=n.RGBA16I),O===n.INT&&(X=n.RGBA32I)),b===n.RGB&&(O===n.UNSIGNED_INT_5_9_9_9_REV&&(X=n.RGB9_E5),O===n.UNSIGNED_INT_10F_11F_11F_REV&&(X=n.R11F_G11F_B10F)),b===n.RGBA){let Pe=Q?xr:ct.getTransfer(H);O===n.FLOAT&&(X=n.RGBA32F),O===n.HALF_FLOAT&&(X=n.RGBA16F),O===n.UNSIGNED_BYTE&&(X=Pe===xt?n.SRGB8_ALPHA8:n.RGBA8),O===n.UNSIGNED_SHORT_4_4_4_4&&(X=n.RGBA4),O===n.UNSIGNED_SHORT_5_5_5_1&&(X=n.RGB5_A1)}return(X===n.R16F||X===n.R32F||X===n.RG16F||X===n.RG32F||X===n.RGBA16F||X===n.RGBA32F)&&e.get("EXT_color_buffer_float"),X}function x(A,b){let O;return A?b===null||b===Li||b===Gs?O=n.DEPTH24_STENCIL8:b===Ln?O=n.DEPTH32F_STENCIL8:b===Hs&&(O=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===Li||b===Gs?O=n.DEPTH_COMPONENT24:b===Ln?O=n.DEPTH_COMPONENT32F:b===Hs&&(O=n.DEPTH_COMPONENT16),O}function T(A,b){return g(A)===!0||A.isFramebufferTexture&&A.minFilter!==pn&&A.minFilter!==zn?Math.log2(Math.max(b.width,b.height))+1:A.mipmaps!==void 0&&A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?b.mipmaps.length:1}function w(A){let b=A.target;b.removeEventListener("dispose",w),R(b),b.isVideoTexture&&u.delete(b)}function C(A){let b=A.target;b.removeEventListener("dispose",C),M(b)}function R(A){let b=i.get(A);if(b.__webglInit===void 0)return;let O=A.source,H=h.get(O);if(H){let Q=H[b.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&S(A),Object.keys(H).length===0&&h.delete(O)}i.remove(A)}function S(A){let b=i.get(A);n.deleteTexture(b.__webglTexture);let O=A.source,H=h.get(O);delete H[b.__cacheKey],a.memory.textures--}function M(A){let b=i.get(A);if(A.depthTexture&&(A.depthTexture.dispose(),i.remove(A.depthTexture)),A.isWebGLCubeRenderTarget)for(let H=0;H<6;H++){if(Array.isArray(b.__webglFramebuffer[H]))for(let Q=0;Q<b.__webglFramebuffer[H].length;Q++)n.deleteFramebuffer(b.__webglFramebuffer[H][Q]);else n.deleteFramebuffer(b.__webglFramebuffer[H]);b.__webglDepthbuffer&&n.deleteRenderbuffer(b.__webglDepthbuffer[H])}else{if(Array.isArray(b.__webglFramebuffer))for(let H=0;H<b.__webglFramebuffer.length;H++)n.deleteFramebuffer(b.__webglFramebuffer[H]);else n.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&n.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&n.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let H=0;H<b.__webglColorRenderbuffer.length;H++)b.__webglColorRenderbuffer[H]&&n.deleteRenderbuffer(b.__webglColorRenderbuffer[H]);b.__webglDepthRenderbuffer&&n.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let O=A.textures;for(let H=0,Q=O.length;H<Q;H++){let X=i.get(O[H]);X.__webglTexture&&(n.deleteTexture(X.__webglTexture),a.memory.textures--),i.remove(O[H])}i.remove(A)}let L=0;function N(){L=0}function B(){let A=L;return A>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+A+" texture units while this GPU supports only "+s.maxTextures),L+=1,A}function G(A){let b=[];return b.push(A.wrapS),b.push(A.wrapT),b.push(A.wrapR||0),b.push(A.magFilter),b.push(A.minFilter),b.push(A.anisotropy),b.push(A.internalFormat),b.push(A.format),b.push(A.type),b.push(A.generateMipmaps),b.push(A.premultiplyAlpha),b.push(A.flipY),b.push(A.unpackAlignment),b.push(A.colorSpace),b.join()}function q(A,b){let O=i.get(A);if(A.isVideoTexture&&fe(A),A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&O.__version!==A.version){let H=A.image;if(H===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(H.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Y(O,A,b);return}}else A.isExternalTexture&&(O.__webglTexture=A.sourceTexture?A.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,O.__webglTexture,n.TEXTURE0+b)}function W(A,b){let O=i.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&O.__version!==A.version){Y(O,A,b);return}t.bindTexture(n.TEXTURE_2D_ARRAY,O.__webglTexture,n.TEXTURE0+b)}function ne(A,b){let O=i.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&O.__version!==A.version){Y(O,A,b);return}t.bindTexture(n.TEXTURE_3D,O.__webglTexture,n.TEXTURE0+b)}function V(A,b){let O=i.get(A);if(A.version>0&&O.__version!==A.version){te(O,A,b);return}t.bindTexture(n.TEXTURE_CUBE_MAP,O.__webglTexture,n.TEXTURE0+b)}let de={[eo]:n.REPEAT,[Ti]:n.CLAMP_TO_EDGE,[to]:n.MIRRORED_REPEAT},be={[pn]:n.NEAREST,[yf]:n.NEAREST_MIPMAP_NEAREST,[ia]:n.NEAREST_MIPMAP_LINEAR,[zn]:n.LINEAR,[ko]:n.LINEAR_MIPMAP_NEAREST,[Pi]:n.LINEAR_MIPMAP_LINEAR},Ee={[Ef]:n.NEVER,[If]:n.ALWAYS,[wf]:n.LESS,[rh]:n.LEQUAL,[Tf]:n.EQUAL,[Cf]:n.GEQUAL,[Af]:n.GREATER,[Rf]:n.NOTEQUAL};function $e(A,b){if(b.type===Ln&&e.has("OES_texture_float_linear")===!1&&(b.magFilter===zn||b.magFilter===ko||b.magFilter===ia||b.magFilter===Pi||b.minFilter===zn||b.minFilter===ko||b.minFilter===ia||b.minFilter===Pi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(A,n.TEXTURE_WRAP_S,de[b.wrapS]),n.texParameteri(A,n.TEXTURE_WRAP_T,de[b.wrapT]),(A===n.TEXTURE_3D||A===n.TEXTURE_2D_ARRAY)&&n.texParameteri(A,n.TEXTURE_WRAP_R,de[b.wrapR]),n.texParameteri(A,n.TEXTURE_MAG_FILTER,be[b.magFilter]),n.texParameteri(A,n.TEXTURE_MIN_FILTER,be[b.minFilter]),b.compareFunction&&(n.texParameteri(A,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(A,n.TEXTURE_COMPARE_FUNC,Ee[b.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===pn||b.minFilter!==ia&&b.minFilter!==Pi||b.type===Ln&&e.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||i.get(b).__currentAnisotropy){let O=e.get("EXT_texture_filter_anisotropic");n.texParameterf(A,O.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),i.get(b).__currentAnisotropy=b.anisotropy}}}function at(A,b){let O=!1;A.__webglInit===void 0&&(A.__webglInit=!0,b.addEventListener("dispose",w));let H=b.source,Q=h.get(H);Q===void 0&&(Q={},h.set(H,Q));let X=G(b);if(X!==A.__cacheKey){Q[X]===void 0&&(Q[X]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,O=!0),Q[X].usedTimes++;let Pe=Q[A.__cacheKey];Pe!==void 0&&(Q[A.__cacheKey].usedTimes--,Pe.usedTimes===0&&S(b)),A.__cacheKey=X,A.__webglTexture=Q[X].texture}return O}function _t(A,b,O){return Math.floor(Math.floor(A/O)/b)}function ot(A,b,O,H){let X=A.updateRanges;if(X.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,b.width,b.height,O,H,b.data);else{X.sort((re,ve)=>re.start-ve.start);let Pe=0;for(let re=1;re<X.length;re++){let ve=X[Pe],ke=X[re],Le=ve.start+ve.count,_e=_t(ke.start,b.width,4),Je=_t(ve.start,b.width,4);ke.start<=Le+1&&_e===Je&&_t(ke.start+ke.count-1,b.width,4)===_e?ve.count=Math.max(ve.count,ke.start+ke.count-ve.start):(++Pe,X[Pe]=ke)}X.length=Pe+1;let he=n.getParameter(n.UNPACK_ROW_LENGTH),Re=n.getParameter(n.UNPACK_SKIP_PIXELS),Ce=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,b.width);for(let re=0,ve=X.length;re<ve;re++){let ke=X[re],Le=Math.floor(ke.start/4),_e=Math.ceil(ke.count/4),Je=Le%b.width,D=Math.floor(Le/b.width),ce=_e,pe=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,Je),n.pixelStorei(n.UNPACK_SKIP_ROWS,D),t.texSubImage2D(n.TEXTURE_2D,0,Je,D,ce,pe,O,H,b.data)}A.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,he),n.pixelStorei(n.UNPACK_SKIP_PIXELS,Re),n.pixelStorei(n.UNPACK_SKIP_ROWS,Ce)}}function Y(A,b,O){let H=n.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(H=n.TEXTURE_2D_ARRAY),b.isData3DTexture&&(H=n.TEXTURE_3D);let Q=at(A,b),X=b.source;t.bindTexture(H,A.__webglTexture,n.TEXTURE0+O);let Pe=i.get(X);if(X.version!==Pe.__version||Q===!0){t.activeTexture(n.TEXTURE0+O);let he=ct.getPrimaries(ct.workingColorSpace),Re=b.colorSpace===gi?null:ct.getPrimaries(b.colorSpace),Ce=b.colorSpace===gi||he===Re?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,b.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,b.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ce);let re=_(b.image,!1,s.maxTextureSize);re=Xe(b,re);let ve=r.convert(b.format,b.colorSpace),ke=r.convert(b.type),Le=y(b.internalFormat,ve,ke,b.colorSpace,b.isVideoTexture);$e(H,b);let _e,Je=b.mipmaps,D=b.isVideoTexture!==!0,ce=Pe.__version===void 0||Q===!0,pe=X.dataReady,we=T(b,re);if(b.isDepthTexture)Le=x(b.format===Ws,b.type),ce&&(D?t.texStorage2D(n.TEXTURE_2D,1,Le,re.width,re.height):t.texImage2D(n.TEXTURE_2D,0,Le,re.width,re.height,0,ve,ke,null));else if(b.isDataTexture)if(Je.length>0){D&&ce&&t.texStorage2D(n.TEXTURE_2D,we,Le,Je[0].width,Je[0].height);for(let ae=0,K=Je.length;ae<K;ae++)_e=Je[ae],D?pe&&t.texSubImage2D(n.TEXTURE_2D,ae,0,0,_e.width,_e.height,ve,ke,_e.data):t.texImage2D(n.TEXTURE_2D,ae,Le,_e.width,_e.height,0,ve,ke,_e.data);b.generateMipmaps=!1}else D?(ce&&t.texStorage2D(n.TEXTURE_2D,we,Le,re.width,re.height),pe&&ot(b,re,ve,ke)):t.texImage2D(n.TEXTURE_2D,0,Le,re.width,re.height,0,ve,ke,re.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){D&&ce&&t.texStorage3D(n.TEXTURE_2D_ARRAY,we,Le,Je[0].width,Je[0].height,re.depth);for(let ae=0,K=Je.length;ae<K;ae++)if(_e=Je[ae],b.format!==An)if(ve!==null)if(D){if(pe)if(b.layerUpdates.size>0){let Ie=fh(_e.width,_e.height,b.format,b.type);for(let qe of b.layerUpdates){let Tt=_e.data.subarray(qe*Ie/_e.data.BYTES_PER_ELEMENT,(qe+1)*Ie/_e.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ae,0,0,qe,_e.width,_e.height,1,ve,Tt)}b.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ae,0,0,0,_e.width,_e.height,re.depth,ve,_e.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ae,Le,_e.width,_e.height,re.depth,0,_e.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else D?pe&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,ae,0,0,0,_e.width,_e.height,re.depth,ve,ke,_e.data):t.texImage3D(n.TEXTURE_2D_ARRAY,ae,Le,_e.width,_e.height,re.depth,0,ve,ke,_e.data)}else{D&&ce&&t.texStorage2D(n.TEXTURE_2D,we,Le,Je[0].width,Je[0].height);for(let ae=0,K=Je.length;ae<K;ae++)_e=Je[ae],b.format!==An?ve!==null?D?pe&&t.compressedTexSubImage2D(n.TEXTURE_2D,ae,0,0,_e.width,_e.height,ve,_e.data):t.compressedTexImage2D(n.TEXTURE_2D,ae,Le,_e.width,_e.height,0,_e.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):D?pe&&t.texSubImage2D(n.TEXTURE_2D,ae,0,0,_e.width,_e.height,ve,ke,_e.data):t.texImage2D(n.TEXTURE_2D,ae,Le,_e.width,_e.height,0,ve,ke,_e.data)}else if(b.isDataArrayTexture)if(D){if(ce&&t.texStorage3D(n.TEXTURE_2D_ARRAY,we,Le,re.width,re.height,re.depth),pe)if(b.layerUpdates.size>0){let ae=fh(re.width,re.height,b.format,b.type);for(let K of b.layerUpdates){let Ie=re.data.subarray(K*ae/re.data.BYTES_PER_ELEMENT,(K+1)*ae/re.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,K,re.width,re.height,1,ve,ke,Ie)}b.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,re.width,re.height,re.depth,ve,ke,re.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,Le,re.width,re.height,re.depth,0,ve,ke,re.data);else if(b.isData3DTexture)D?(ce&&t.texStorage3D(n.TEXTURE_3D,we,Le,re.width,re.height,re.depth),pe&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,re.width,re.height,re.depth,ve,ke,re.data)):t.texImage3D(n.TEXTURE_3D,0,Le,re.width,re.height,re.depth,0,ve,ke,re.data);else if(b.isFramebufferTexture){if(ce)if(D)t.texStorage2D(n.TEXTURE_2D,we,Le,re.width,re.height);else{let ae=re.width,K=re.height;for(let Ie=0;Ie<we;Ie++)t.texImage2D(n.TEXTURE_2D,Ie,Le,ae,K,0,ve,ke,null),ae>>=1,K>>=1}}else if(Je.length>0){if(D&&ce){let ae=We(Je[0]);t.texStorage2D(n.TEXTURE_2D,we,Le,ae.width,ae.height)}for(let ae=0,K=Je.length;ae<K;ae++)_e=Je[ae],D?pe&&t.texSubImage2D(n.TEXTURE_2D,ae,0,0,ve,ke,_e):t.texImage2D(n.TEXTURE_2D,ae,Le,ve,ke,_e);b.generateMipmaps=!1}else if(D){if(ce){let ae=We(re);t.texStorage2D(n.TEXTURE_2D,we,Le,ae.width,ae.height)}pe&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,ve,ke,re)}else t.texImage2D(n.TEXTURE_2D,0,Le,ve,ke,re);g(b)&&p(H),Pe.__version=X.version,b.onUpdate&&b.onUpdate(b)}A.__version=b.version}function te(A,b,O){if(b.image.length!==6)return;let H=at(A,b),Q=b.source;t.bindTexture(n.TEXTURE_CUBE_MAP,A.__webglTexture,n.TEXTURE0+O);let X=i.get(Q);if(Q.version!==X.__version||H===!0){t.activeTexture(n.TEXTURE0+O);let Pe=ct.getPrimaries(ct.workingColorSpace),he=b.colorSpace===gi?null:ct.getPrimaries(b.colorSpace),Re=b.colorSpace===gi||Pe===he?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,b.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,b.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Re);let Ce=b.isCompressedTexture||b.image[0].isCompressedTexture,re=b.image[0]&&b.image[0].isDataTexture,ve=[];for(let K=0;K<6;K++)!Ce&&!re?ve[K]=_(b.image[K],!0,s.maxCubemapSize):ve[K]=re?b.image[K].image:b.image[K],ve[K]=Xe(b,ve[K]);let ke=ve[0],Le=r.convert(b.format,b.colorSpace),_e=r.convert(b.type),Je=y(b.internalFormat,Le,_e,b.colorSpace),D=b.isVideoTexture!==!0,ce=X.__version===void 0||H===!0,pe=Q.dataReady,we=T(b,ke);$e(n.TEXTURE_CUBE_MAP,b);let ae;if(Ce){D&&ce&&t.texStorage2D(n.TEXTURE_CUBE_MAP,we,Je,ke.width,ke.height);for(let K=0;K<6;K++){ae=ve[K].mipmaps;for(let Ie=0;Ie<ae.length;Ie++){let qe=ae[Ie];b.format!==An?Le!==null?D?pe&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,Ie,0,0,qe.width,qe.height,Le,qe.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,Ie,Je,qe.width,qe.height,0,qe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):D?pe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,Ie,0,0,qe.width,qe.height,Le,_e,qe.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,Ie,Je,qe.width,qe.height,0,Le,_e,qe.data)}}}else{if(ae=b.mipmaps,D&&ce){ae.length>0&&we++;let K=We(ve[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,we,Je,K.width,K.height)}for(let K=0;K<6;K++)if(re){D?pe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,0,0,ve[K].width,ve[K].height,Le,_e,ve[K].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,Je,ve[K].width,ve[K].height,0,Le,_e,ve[K].data);for(let Ie=0;Ie<ae.length;Ie++){let Tt=ae[Ie].image[K].image;D?pe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,Ie+1,0,0,Tt.width,Tt.height,Le,_e,Tt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,Ie+1,Je,Tt.width,Tt.height,0,Le,_e,Tt.data)}}else{D?pe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,0,0,Le,_e,ve[K]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,Je,Le,_e,ve[K]);for(let Ie=0;Ie<ae.length;Ie++){let qe=ae[Ie];D?pe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,Ie+1,0,0,Le,_e,qe.image[K]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,Ie+1,Je,Le,_e,qe.image[K])}}}g(b)&&p(n.TEXTURE_CUBE_MAP),X.__version=Q.version,b.onUpdate&&b.onUpdate(b)}A.__version=b.version}function Se(A,b,O,H,Q,X){let Pe=r.convert(O.format,O.colorSpace),he=r.convert(O.type),Re=y(O.internalFormat,Pe,he,O.colorSpace),Ce=i.get(b),re=i.get(O);if(re.__renderTarget=b,!Ce.__hasExternalTextures){let ve=Math.max(1,b.width>>X),ke=Math.max(1,b.height>>X);Q===n.TEXTURE_3D||Q===n.TEXTURE_2D_ARRAY?t.texImage3D(Q,X,Re,ve,ke,b.depth,0,Pe,he,null):t.texImage2D(Q,X,Re,ve,ke,0,Pe,he,null)}t.bindFramebuffer(n.FRAMEBUFFER,A),se(b)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,H,Q,re.__webglTexture,0,ue(b)):(Q===n.TEXTURE_2D||Q>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,H,Q,re.__webglTexture,X),t.bindFramebuffer(n.FRAMEBUFFER,null)}function Fe(A,b,O){if(n.bindRenderbuffer(n.RENDERBUFFER,A),b.depthBuffer){let H=b.depthTexture,Q=H&&H.isDepthTexture?H.type:null,X=x(b.stencilBuffer,Q),Pe=b.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,he=ue(b);se(b)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,he,X,b.width,b.height):O?n.renderbufferStorageMultisample(n.RENDERBUFFER,he,X,b.width,b.height):n.renderbufferStorage(n.RENDERBUFFER,X,b.width,b.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Pe,n.RENDERBUFFER,A)}else{let H=b.textures;for(let Q=0;Q<H.length;Q++){let X=H[Q],Pe=r.convert(X.format,X.colorSpace),he=r.convert(X.type),Re=y(X.internalFormat,Pe,he,X.colorSpace),Ce=ue(b);O&&se(b)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ce,Re,b.width,b.height):se(b)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ce,Re,b.width,b.height):n.renderbufferStorage(n.RENDERBUFFER,Re,b.width,b.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Ae(A,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,A),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let H=i.get(b.depthTexture);H.__renderTarget=b,(!H.__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),q(b.depthTexture,0);let Q=H.__webglTexture,X=ue(b);if(b.depthTexture.format===Cs)se(b)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,Q,0,X):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,Q,0);else if(b.depthTexture.format===Ws)se(b)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,Q,0,X):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,Q,0);else throw new Error("Unknown depthTexture format")}function st(A){let b=i.get(A),O=A.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==A.depthTexture){let H=A.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),H){let Q=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,H.removeEventListener("dispose",Q)};H.addEventListener("dispose",Q),b.__depthDisposeCallback=Q}b.__boundDepthTexture=H}if(A.depthTexture&&!b.__autoAllocateDepthBuffer){if(O)throw new Error("target.depthTexture not supported in Cube render targets");let H=A.texture.mipmaps;H&&H.length>0?Ae(b.__webglFramebuffer[0],A):Ae(b.__webglFramebuffer,A)}else if(O){b.__webglDepthbuffer=[];for(let H=0;H<6;H++)if(t.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer[H]),b.__webglDepthbuffer[H]===void 0)b.__webglDepthbuffer[H]=n.createRenderbuffer(),Fe(b.__webglDepthbuffer[H],A,!1);else{let Q=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,X=b.__webglDepthbuffer[H];n.bindRenderbuffer(n.RENDERBUFFER,X),n.framebufferRenderbuffer(n.FRAMEBUFFER,Q,n.RENDERBUFFER,X)}}else{let H=A.texture.mipmaps;if(H&&H.length>0?t.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=n.createRenderbuffer(),Fe(b.__webglDepthbuffer,A,!1);else{let Q=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,X=b.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,X),n.framebufferRenderbuffer(n.FRAMEBUFFER,Q,n.RENDERBUFFER,X)}}t.bindFramebuffer(n.FRAMEBUFFER,null)}function wt(A,b,O){let H=i.get(A);b!==void 0&&Se(H.__webglFramebuffer,A,A.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),O!==void 0&&st(A)}function P(A){let b=A.texture,O=i.get(A),H=i.get(b);A.addEventListener("dispose",C);let Q=A.textures,X=A.isWebGLCubeRenderTarget===!0,Pe=Q.length>1;if(Pe||(H.__webglTexture===void 0&&(H.__webglTexture=n.createTexture()),H.__version=b.version,a.memory.textures++),X){O.__webglFramebuffer=[];for(let he=0;he<6;he++)if(b.mipmaps&&b.mipmaps.length>0){O.__webglFramebuffer[he]=[];for(let Re=0;Re<b.mipmaps.length;Re++)O.__webglFramebuffer[he][Re]=n.createFramebuffer()}else O.__webglFramebuffer[he]=n.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){O.__webglFramebuffer=[];for(let he=0;he<b.mipmaps.length;he++)O.__webglFramebuffer[he]=n.createFramebuffer()}else O.__webglFramebuffer=n.createFramebuffer();if(Pe)for(let he=0,Re=Q.length;he<Re;he++){let Ce=i.get(Q[he]);Ce.__webglTexture===void 0&&(Ce.__webglTexture=n.createTexture(),a.memory.textures++)}if(A.samples>0&&se(A)===!1){O.__webglMultisampledFramebuffer=n.createFramebuffer(),O.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,O.__webglMultisampledFramebuffer);for(let he=0;he<Q.length;he++){let Re=Q[he];O.__webglColorRenderbuffer[he]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,O.__webglColorRenderbuffer[he]);let Ce=r.convert(Re.format,Re.colorSpace),re=r.convert(Re.type),ve=y(Re.internalFormat,Ce,re,Re.colorSpace,A.isXRRenderTarget===!0),ke=ue(A);n.renderbufferStorageMultisample(n.RENDERBUFFER,ke,ve,A.width,A.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+he,n.RENDERBUFFER,O.__webglColorRenderbuffer[he])}n.bindRenderbuffer(n.RENDERBUFFER,null),A.depthBuffer&&(O.__webglDepthRenderbuffer=n.createRenderbuffer(),Fe(O.__webglDepthRenderbuffer,A,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(X){t.bindTexture(n.TEXTURE_CUBE_MAP,H.__webglTexture),$e(n.TEXTURE_CUBE_MAP,b);for(let he=0;he<6;he++)if(b.mipmaps&&b.mipmaps.length>0)for(let Re=0;Re<b.mipmaps.length;Re++)Se(O.__webglFramebuffer[he][Re],A,b,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+he,Re);else Se(O.__webglFramebuffer[he],A,b,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+he,0);g(b)&&p(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Pe){for(let he=0,Re=Q.length;he<Re;he++){let Ce=Q[he],re=i.get(Ce),ve=n.TEXTURE_2D;(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(ve=A.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ve,re.__webglTexture),$e(ve,Ce),Se(O.__webglFramebuffer,A,Ce,n.COLOR_ATTACHMENT0+he,ve,0),g(Ce)&&p(ve)}t.unbindTexture()}else{let he=n.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(he=A.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(he,H.__webglTexture),$e(he,b),b.mipmaps&&b.mipmaps.length>0)for(let Re=0;Re<b.mipmaps.length;Re++)Se(O.__webglFramebuffer[Re],A,b,n.COLOR_ATTACHMENT0,he,Re);else Se(O.__webglFramebuffer,A,b,n.COLOR_ATTACHMENT0,he,0);g(b)&&p(he),t.unbindTexture()}A.depthBuffer&&st(A)}function ee(A){let b=A.textures;for(let O=0,H=b.length;O<H;O++){let Q=b[O];if(g(Q)){let X=v(A),Pe=i.get(Q).__webglTexture;t.bindTexture(X,Pe),p(X),t.unbindTexture()}}}let J=[],Z=[];function $(A){if(A.samples>0){if(se(A)===!1){let b=A.textures,O=A.width,H=A.height,Q=n.COLOR_BUFFER_BIT,X=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Pe=i.get(A),he=b.length>1;if(he)for(let Ce=0;Ce<b.length;Ce++)t.bindFramebuffer(n.FRAMEBUFFER,Pe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ce,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Pe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ce,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Pe.__webglMultisampledFramebuffer);let Re=A.texture.mipmaps;Re&&Re.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Pe.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Pe.__webglFramebuffer);for(let Ce=0;Ce<b.length;Ce++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(Q|=n.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(Q|=n.STENCIL_BUFFER_BIT)),he){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Pe.__webglColorRenderbuffer[Ce]);let re=i.get(b[Ce]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,re,0)}n.blitFramebuffer(0,0,O,H,0,0,O,H,Q,n.NEAREST),l===!0&&(J.length=0,Z.length=0,J.push(n.COLOR_ATTACHMENT0+Ce),A.depthBuffer&&A.resolveDepthBuffer===!1&&(J.push(X),Z.push(X),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,Z)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,J))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),he)for(let Ce=0;Ce<b.length;Ce++){t.bindFramebuffer(n.FRAMEBUFFER,Pe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ce,n.RENDERBUFFER,Pe.__webglColorRenderbuffer[Ce]);let re=i.get(b[Ce]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Pe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ce,n.TEXTURE_2D,re,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Pe.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.resolveDepthBuffer===!1&&l){let b=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[b])}}}function ue(A){return Math.min(s.maxSamples,A.samples)}function se(A){let b=i.get(A);return A.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function fe(A){let b=a.render.frame;u.get(A)!==b&&(u.set(A,b),A.update())}function Xe(A,b){let O=A.colorSpace,H=A.format,Q=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||O!==Xi&&O!==gi&&(ct.getTransfer(O)===xt?(H!==An||Q!==Gn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",O)),b}function We(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(c.width=A.naturalWidth||A.width,c.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(c.width=A.displayWidth,c.height=A.displayHeight):(c.width=A.width,c.height=A.height),c}this.allocateTextureUnit=B,this.resetTextureUnits=N,this.setTexture2D=q,this.setTexture2DArray=W,this.setTexture3D=ne,this.setTextureCube=V,this.rebindTextures=wt,this.setupRenderTarget=P,this.updateRenderTargetMipmap=ee,this.updateMultisampleRenderTarget=$,this.setupDepthRenderbuffer=st,this.setupFrameBufferTexture=Se,this.useMultisampledRTT=se}function Rx(n,e){function t(i,s=gi){let r,a=ct.getTransfer(s);if(i===Gn)return n.UNSIGNED_BYTE;if(i===Vo)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Go)return n.UNSIGNED_SHORT_5_5_5_1;if(i===eh)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===th)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===jl)return n.BYTE;if(i===Ql)return n.SHORT;if(i===Hs)return n.UNSIGNED_SHORT;if(i===Ho)return n.INT;if(i===Li)return n.UNSIGNED_INT;if(i===Ln)return n.FLOAT;if(i===Vs)return n.HALF_FLOAT;if(i===nh)return n.ALPHA;if(i===ih)return n.RGB;if(i===An)return n.RGBA;if(i===Cs)return n.DEPTH_COMPONENT;if(i===Ws)return n.DEPTH_STENCIL;if(i===Wo)return n.RED;if(i===Xo)return n.RED_INTEGER;if(i===sh)return n.RG;if(i===qo)return n.RG_INTEGER;if(i===Yo)return n.RGBA_INTEGER;if(i===sa||i===ra||i===aa||i===oa)if(a===xt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===sa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===ra)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===aa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===oa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===sa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===ra)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===aa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===oa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===$o||i===Zo||i===Jo||i===Ko)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===$o)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Zo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Jo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Ko)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===jo||i===Qo||i===ec)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===jo||i===Qo)return a===xt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===ec)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===tc||i===nc||i===ic||i===sc||i===rc||i===ac||i===oc||i===cc||i===lc||i===hc||i===uc||i===fc||i===dc||i===pc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===tc)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===nc)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===ic)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===sc)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===rc)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===ac)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===oc)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===cc)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===lc)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===hc)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===uc)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===fc)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===dc)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===pc)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===mc||i===gc||i===_c)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===mc)return a===xt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===gc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===_c)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===xc||i===vc||i===yc||i===bc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===xc)return r.COMPRESSED_RED_RGTC1_EXT;if(i===vc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===yc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===bc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Gs?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var Cx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Ix=`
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

}`,wh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new Dr(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new kn({vertexShader:Cx,fragmentShader:Ix,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new et(new fi(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Th=class extends hi{constructor(e,t){super();let i=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,u=null,d=null,h=null,f=null,m=null,_=typeof XRWebGLBinding<"u",g=new wh,p={},v=t.getContextAttributes(),y=null,x=null,T=[],w=[],C=new le,R=null,S=new Qt;S.viewport=new dt;let M=new Qt;M.viewport=new dt;let L=[S,M],N=new Ao,B=null,G=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let te=T[Y];return te===void 0&&(te=new Ds,T[Y]=te),te.getTargetRaySpace()},this.getControllerGrip=function(Y){let te=T[Y];return te===void 0&&(te=new Ds,T[Y]=te),te.getGripSpace()},this.getHand=function(Y){let te=T[Y];return te===void 0&&(te=new Ds,T[Y]=te),te.getHandSpace()};function q(Y){let te=w.indexOf(Y.inputSource);if(te===-1)return;let Se=T[te];Se!==void 0&&(Se.update(Y.inputSource,Y.frame,c||a),Se.dispatchEvent({type:Y.type,data:Y.inputSource}))}function W(){s.removeEventListener("select",q),s.removeEventListener("selectstart",q),s.removeEventListener("selectend",q),s.removeEventListener("squeeze",q),s.removeEventListener("squeezestart",q),s.removeEventListener("squeezeend",q),s.removeEventListener("end",W),s.removeEventListener("inputsourceschange",ne);for(let Y=0;Y<T.length;Y++){let te=w[Y];te!==null&&(w[Y]=null,T[Y].disconnect(te))}B=null,G=null,g.reset();for(let Y in p)delete p[Y];e.setRenderTarget(y),f=null,h=null,d=null,s=null,x=null,ot.stop(),i.isPresenting=!1,e.setPixelRatio(R),e.setSize(C.width,C.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){r=Y,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){o=Y,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Y){c=Y},this.getBaseLayer=function(){return h!==null?h:f},this.getBinding=function(){return d===null&&_&&(d=new XRWebGLBinding(s,t)),d},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(Y){if(s=Y,s!==null){if(y=e.getRenderTarget(),s.addEventListener("select",q),s.addEventListener("selectstart",q),s.addEventListener("selectend",q),s.addEventListener("squeeze",q),s.addEventListener("squeezestart",q),s.addEventListener("squeezeend",q),s.addEventListener("end",W),s.addEventListener("inputsourceschange",ne),v.xrCompatible!==!0&&await t.makeXRCompatible(),R=e.getPixelRatio(),e.getSize(C),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let Se=null,Fe=null,Ae=null;v.depth&&(Ae=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Se=v.stencil?Ws:Cs,Fe=v.stencil?Gs:Li);let st={colorFormat:t.RGBA8,depthFormat:Ae,scaleFactor:r};d=this.getBinding(),h=d.createProjectionLayer(st),s.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),x=new Jn(h.textureWidth,h.textureHeight,{format:An,type:Gn,depthTexture:new Lr(h.textureWidth,h.textureHeight,Fe,void 0,void 0,void 0,void 0,void 0,void 0,Se),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1})}else{let Se={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,Se),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),x=new Jn(f.framebufferWidth,f.framebufferHeight,{format:An,type:Gn,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),ot.setContext(s),ot.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function ne(Y){for(let te=0;te<Y.removed.length;te++){let Se=Y.removed[te],Fe=w.indexOf(Se);Fe>=0&&(w[Fe]=null,T[Fe].disconnect(Se))}for(let te=0;te<Y.added.length;te++){let Se=Y.added[te],Fe=w.indexOf(Se);if(Fe===-1){for(let st=0;st<T.length;st++)if(st>=w.length){w.push(Se),Fe=st;break}else if(w[st]===null){w[st]=Se,Fe=st;break}if(Fe===-1)break}let Ae=T[Fe];Ae&&Ae.connect(Se)}}let V=new I,de=new I;function be(Y,te,Se){V.setFromMatrixPosition(te.matrixWorld),de.setFromMatrixPosition(Se.matrixWorld);let Fe=V.distanceTo(de),Ae=te.projectionMatrix.elements,st=Se.projectionMatrix.elements,wt=Ae[14]/(Ae[10]-1),P=Ae[14]/(Ae[10]+1),ee=(Ae[9]+1)/Ae[5],J=(Ae[9]-1)/Ae[5],Z=(Ae[8]-1)/Ae[0],$=(st[8]+1)/st[0],ue=wt*Z,se=wt*$,fe=Fe/(-Z+$),Xe=fe*-Z;if(te.matrixWorld.decompose(Y.position,Y.quaternion,Y.scale),Y.translateX(Xe),Y.translateZ(fe),Y.matrixWorld.compose(Y.position,Y.quaternion,Y.scale),Y.matrixWorldInverse.copy(Y.matrixWorld).invert(),Ae[10]===-1)Y.projectionMatrix.copy(te.projectionMatrix),Y.projectionMatrixInverse.copy(te.projectionMatrixInverse);else{let We=wt+fe,A=P+fe,b=ue-Xe,O=se+(Fe-Xe),H=ee*P/A*We,Q=J*P/A*We;Y.projectionMatrix.makePerspective(b,O,H,Q,We,A),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert()}}function Ee(Y,te){te===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(te.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(s===null)return;let te=Y.near,Se=Y.far;g.texture!==null&&(g.depthNear>0&&(te=g.depthNear),g.depthFar>0&&(Se=g.depthFar)),N.near=M.near=S.near=te,N.far=M.far=S.far=Se,(B!==N.near||G!==N.far)&&(s.updateRenderState({depthNear:N.near,depthFar:N.far}),B=N.near,G=N.far),N.layers.mask=Y.layers.mask|6,S.layers.mask=N.layers.mask&3,M.layers.mask=N.layers.mask&5;let Fe=Y.parent,Ae=N.cameras;Ee(N,Fe);for(let st=0;st<Ae.length;st++)Ee(Ae[st],Fe);Ae.length===2?be(N,S,M):N.projectionMatrix.copy(S.projectionMatrix),$e(Y,N,Fe)};function $e(Y,te,Se){Se===null?Y.matrix.copy(te.matrixWorld):(Y.matrix.copy(Se.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(te.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(te.projectionMatrix),Y.projectionMatrixInverse.copy(te.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=io*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(!(h===null&&f===null))return l},this.setFoveation=function(Y){l=Y,h!==null&&(h.fixedFoveation=Y),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Y)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(N)},this.getCameraTexture=function(Y){return p[Y]};let at=null;function _t(Y,te){if(u=te.getViewerPose(c||a),m=te,u!==null){let Se=u.views;f!==null&&(e.setRenderTargetFramebuffer(x,f.framebuffer),e.setRenderTarget(x));let Fe=!1;Se.length!==N.cameras.length&&(N.cameras.length=0,Fe=!0);for(let P=0;P<Se.length;P++){let ee=Se[P],J=null;if(f!==null)J=f.getViewport(ee);else{let $=d.getViewSubImage(h,ee);J=$.viewport,P===0&&(e.setRenderTargetTextures(x,$.colorTexture,$.depthStencilTexture),e.setRenderTarget(x))}let Z=L[P];Z===void 0&&(Z=new Qt,Z.layers.enable(P),Z.viewport=new dt,L[P]=Z),Z.matrix.fromArray(ee.transform.matrix),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.projectionMatrix.fromArray(ee.projectionMatrix),Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert(),Z.viewport.set(J.x,J.y,J.width,J.height),P===0&&(N.matrix.copy(Z.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),Fe===!0&&N.cameras.push(Z)}let Ae=s.enabledFeatures;if(Ae&&Ae.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){d=i.getBinding();let P=d.getDepthInformation(Se[0]);P&&P.isValid&&P.texture&&g.init(P,s.renderState)}if(Ae&&Ae.includes("camera-access")&&_){e.state.unbindTexture(),d=i.getBinding();for(let P=0;P<Se.length;P++){let ee=Se[P].camera;if(ee){let J=p[ee];J||(J=new Dr,p[ee]=J);let Z=d.getCameraImage(ee);J.sourceTexture=Z}}}}for(let Se=0;Se<T.length;Se++){let Fe=w[Se],Ae=T[Se];Fe!==null&&Ae!==void 0&&Ae.update(Fe,te,c||a)}at&&at(Y,te),te.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:te}),m=null}let ot=new ld;ot.setAnimationLoop(_t),this.setAnimationLoop=function(Y){at=Y},this.dispose=function(){}}},ns=new mn,Px=new Qe;function Lx(n,e){function t(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function i(g,p){p.color.getRGB(g.fogColor.value,ch(n)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function s(g,p,v,y,x){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(g,p):p.isMeshToonMaterial?(r(g,p),d(g,p)):p.isMeshPhongMaterial?(r(g,p),u(g,p)):p.isMeshStandardMaterial?(r(g,p),h(g,p),p.isMeshPhysicalMaterial&&f(g,p,x)):p.isMeshMatcapMaterial?(r(g,p),m(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),_(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(a(g,p),p.isLineDashedMaterial&&o(g,p)):p.isPointsMaterial?l(g,p,v,y):p.isSpriteMaterial?c(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,t(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===en&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,t(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===en&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,t(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,t(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let v=e.get(p),y=v.envMap,x=v.envMapRotation;y&&(g.envMap.value=y,ns.copy(x),ns.x*=-1,ns.y*=-1,ns.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(ns.y*=-1,ns.z*=-1),g.envMapRotation.value.setFromMatrix4(Px.makeRotationFromEuler(ns)),g.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,g.aoMapTransform))}function a(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform))}function o(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function l(g,p,v,y){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*v,g.scale.value=y*.5,p.map&&(g.map.value=p.map,t(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function c(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function u(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function d(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function h(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function f(g,p,v){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===en&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=v.texture,g.transmissionSamplerSize.value.set(v.width,v.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function _(g,p){let v=e.get(p).light;g.referencePosition.value.setFromMatrixPosition(v.matrixWorld),g.nearDistance.value=v.shadow.camera.near,g.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Dx(n,e,t,i){let s={},r={},a=[],o=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(v,y){let x=y.program;i.uniformBlockBinding(v,x)}function c(v,y){let x=s[v.id];x===void 0&&(m(v),x=u(v),s[v.id]=x,v.addEventListener("dispose",g));let T=y.program;i.updateUBOMapping(v,T);let w=e.render.frame;r[v.id]!==w&&(h(v),r[v.id]=w)}function u(v){let y=d();v.__bindingPointIndex=y;let x=n.createBuffer(),T=v.__size,w=v.usage;return n.bindBuffer(n.UNIFORM_BUFFER,x),n.bufferData(n.UNIFORM_BUFFER,T,w),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,y,x),x}function d(){for(let v=0;v<o;v++)if(a.indexOf(v)===-1)return a.push(v),v;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function h(v){let y=s[v.id],x=v.uniforms,T=v.__cache;n.bindBuffer(n.UNIFORM_BUFFER,y);for(let w=0,C=x.length;w<C;w++){let R=Array.isArray(x[w])?x[w]:[x[w]];for(let S=0,M=R.length;S<M;S++){let L=R[S];if(f(L,w,S,T)===!0){let N=L.__offset,B=Array.isArray(L.value)?L.value:[L.value],G=0;for(let q=0;q<B.length;q++){let W=B[q],ne=_(W);typeof W=="number"||typeof W=="boolean"?(L.__data[0]=W,n.bufferSubData(n.UNIFORM_BUFFER,N+G,L.__data)):W.isMatrix3?(L.__data[0]=W.elements[0],L.__data[1]=W.elements[1],L.__data[2]=W.elements[2],L.__data[3]=0,L.__data[4]=W.elements[3],L.__data[5]=W.elements[4],L.__data[6]=W.elements[5],L.__data[7]=0,L.__data[8]=W.elements[6],L.__data[9]=W.elements[7],L.__data[10]=W.elements[8],L.__data[11]=0):(W.toArray(L.__data,G),G+=ne.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,N,L.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function f(v,y,x,T){let w=v.value,C=y+"_"+x;if(T[C]===void 0)return typeof w=="number"||typeof w=="boolean"?T[C]=w:T[C]=w.clone(),!0;{let R=T[C];if(typeof w=="number"||typeof w=="boolean"){if(R!==w)return T[C]=w,!0}else if(R.equals(w)===!1)return R.copy(w),!0}return!1}function m(v){let y=v.uniforms,x=0,T=16;for(let C=0,R=y.length;C<R;C++){let S=Array.isArray(y[C])?y[C]:[y[C]];for(let M=0,L=S.length;M<L;M++){let N=S[M],B=Array.isArray(N.value)?N.value:[N.value];for(let G=0,q=B.length;G<q;G++){let W=B[G],ne=_(W),V=x%T,de=V%ne.boundary,be=V+de;x+=de,be!==0&&T-be<ne.storage&&(x+=T-be),N.__data=new Float32Array(ne.storage/Float32Array.BYTES_PER_ELEMENT),N.__offset=x,x+=ne.storage}}}let w=x%T;return w>0&&(x+=T-w),v.__size=x,v.__cache={},this}function _(v){let y={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(y.boundary=4,y.storage=4):v.isVector2?(y.boundary=8,y.storage=8):v.isVector3||v.isColor?(y.boundary=16,y.storage=12):v.isVector4?(y.boundary=16,y.storage=16):v.isMatrix3?(y.boundary=48,y.storage=48):v.isMatrix4?(y.boundary=64,y.storage=64):v.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",v),y}function g(v){let y=v.target;y.removeEventListener("dispose",g);let x=a.indexOf(y.__bindingPointIndex);a.splice(x,1),n.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function p(){for(let v in s)n.deleteBuffer(s[v]);a=[],s={},r={}}return{bind:l,update:c,dispose:p}}var Tc=class{constructor(e={}){let{canvas:t=Pf(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:h=!1}=e;this.isWebGLRenderer=!0;let f;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=i.getContextAttributes().alpha}else f=a;let m=new Uint32Array(4),_=new Int32Array(4),g=null,p=null,v=[],y=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=mi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let x=this,T=!1;this._outputColorSpace=Ht;let w=0,C=0,R=null,S=-1,M=null,L=new dt,N=new dt,B=null,G=new Ye(0),q=0,W=t.width,ne=t.height,V=1,de=null,be=null,Ee=new dt(0,0,W,ne),$e=new dt(0,0,W,ne),at=!1,_t=new Ns,ot=!1,Y=!1,te=new Qe,Se=new I,Fe=new dt,Ae={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},st=!1;function wt(){return R===null?V:1}let P=i;function ee(E,U){return t.getContext(E,U)}try{let E={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",pe,!1),t.addEventListener("webglcontextrestored",we,!1),t.addEventListener("webglcontextcreationerror",ae,!1),P===null){let U="webgl2";if(P=ee(U,E),P===null)throw ee(U)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(E){throw console.error("THREE.WebGLRenderer: "+E.message),E}let J,Z,$,ue,se,fe,Xe,We,A,b,O,H,Q,X,Pe,he,Re,Ce,re,ve,ke,Le,_e,Je;function D(){J=new Kg(P),J.init(),Le=new Rx(P,J),Z=new Wg(P,J,e,Le),$=new Tx(P,J),Z.reversedDepthBuffer&&h&&$.buffers.depth.setReversed(!0),ue=new e_(P),se=new dx,fe=new Ax(P,J,$,se,Z,Le,ue),Xe=new qg(x),We=new Jg(x),A=new am(P),_e=new Vg(P,A),b=new jg(P,A,ue,_e),O=new n_(P,b,A,ue),re=new t_(P,Z,fe),he=new Xg(se),H=new fx(x,Xe,We,J,Z,_e,he),Q=new Lx(x,se),X=new mx,Pe=new bx(J),Ce=new Hg(x,Xe,We,$,O,f,l),Re=new Ex(x,O,Z),Je=new Dx(P,ue,Z,$),ve=new Gg(P,J,ue),ke=new Qg(P,J,ue),ue.programs=H.programs,x.capabilities=Z,x.extensions=J,x.properties=se,x.renderLists=X,x.shadowMap=Re,x.state=$,x.info=ue}D();let ce=new Th(x,P);this.xr=ce,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){let E=J.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=J.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return V},this.setPixelRatio=function(E){E!==void 0&&(V=E,this.setSize(W,ne,!1))},this.getSize=function(E){return E.set(W,ne)},this.setSize=function(E,U,z=!0){if(ce.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}W=E,ne=U,t.width=Math.floor(E*V),t.height=Math.floor(U*V),z===!0&&(t.style.width=E+"px",t.style.height=U+"px"),this.setViewport(0,0,E,U)},this.getDrawingBufferSize=function(E){return E.set(W*V,ne*V).floor()},this.setDrawingBufferSize=function(E,U,z){W=E,ne=U,V=z,t.width=Math.floor(E*z),t.height=Math.floor(U*z),this.setViewport(0,0,E,U)},this.getCurrentViewport=function(E){return E.copy(L)},this.getViewport=function(E){return E.copy(Ee)},this.setViewport=function(E,U,z,k){E.isVector4?Ee.set(E.x,E.y,E.z,E.w):Ee.set(E,U,z,k),$.viewport(L.copy(Ee).multiplyScalar(V).round())},this.getScissor=function(E){return E.copy($e)},this.setScissor=function(E,U,z,k){E.isVector4?$e.set(E.x,E.y,E.z,E.w):$e.set(E,U,z,k),$.scissor(N.copy($e).multiplyScalar(V).round())},this.getScissorTest=function(){return at},this.setScissorTest=function(E){$.setScissorTest(at=E)},this.setOpaqueSort=function(E){de=E},this.setTransparentSort=function(E){be=E},this.getClearColor=function(E){return E.copy(Ce.getClearColor())},this.setClearColor=function(){Ce.setClearColor(...arguments)},this.getClearAlpha=function(){return Ce.getClearAlpha()},this.setClearAlpha=function(){Ce.setClearAlpha(...arguments)},this.clear=function(E=!0,U=!0,z=!0){let k=0;if(E){let F=!1;if(R!==null){let oe=R.texture.format;F=oe===Yo||oe===qo||oe===Xo}if(F){let oe=R.texture.type,xe=oe===Gn||oe===Li||oe===Hs||oe===Gs||oe===Vo||oe===Go,Te=Ce.getClearColor(),Me=Ce.getClearAlpha(),ze=Te.r,Ve=Te.g,Oe=Te.b;xe?(m[0]=ze,m[1]=Ve,m[2]=Oe,m[3]=Me,P.clearBufferuiv(P.COLOR,0,m)):(_[0]=ze,_[1]=Ve,_[2]=Oe,_[3]=Me,P.clearBufferiv(P.COLOR,0,_))}else k|=P.COLOR_BUFFER_BIT}U&&(k|=P.DEPTH_BUFFER_BIT),z&&(k|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),P.clear(k)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",pe,!1),t.removeEventListener("webglcontextrestored",we,!1),t.removeEventListener("webglcontextcreationerror",ae,!1),Ce.dispose(),X.dispose(),Pe.dispose(),se.dispose(),Xe.dispose(),We.dispose(),O.dispose(),_e.dispose(),Je.dispose(),H.dispose(),ce.dispose(),ce.removeEventListener("sessionstart",$n),ce.removeEventListener("sessionend",au),Ni.stop()};function pe(E){E.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),T=!0}function we(){console.log("THREE.WebGLRenderer: Context Restored."),T=!1;let E=ue.autoReset,U=Re.enabled,z=Re.autoUpdate,k=Re.needsUpdate,F=Re.type;D(),ue.autoReset=E,Re.enabled=U,Re.autoUpdate=z,Re.needsUpdate=k,Re.type=F}function ae(E){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function K(E){let U=E.target;U.removeEventListener("dispose",K),Ie(U)}function Ie(E){qe(E),se.remove(E)}function qe(E){let U=se.get(E).programs;U!==void 0&&(U.forEach(function(z){H.releaseProgram(z)}),E.isShaderMaterial&&H.releaseShaderCache(E))}this.renderBufferDirect=function(E,U,z,k,F,oe){U===null&&(U=Ae);let xe=F.isMesh&&F.matrixWorld.determinant()<0,Te=qd(E,U,z,k,F);$.setMaterial(k,xe);let Me=z.index,ze=1;if(k.wireframe===!0){if(Me=b.getWireframeAttribute(z),Me===void 0)return;ze=2}let Ve=z.drawRange,Oe=z.attributes.position,rt=Ve.start*ze,yt=(Ve.start+Ve.count)*ze;oe!==null&&(rt=Math.max(rt,oe.start*ze),yt=Math.min(yt,(oe.start+oe.count)*ze)),Me!==null?(rt=Math.max(rt,0),yt=Math.min(yt,Me.count)):Oe!=null&&(rt=Math.max(rt,0),yt=Math.min(yt,Oe.count));let Ft=yt-rt;if(Ft<0||Ft===1/0)return;_e.setup(F,k,Te,z,Me);let At,St=ve;if(Me!==null&&(At=A.get(Me),St=ke,St.setIndex(At)),F.isMesh)k.wireframe===!0?($.setLineWidth(k.wireframeLinewidth*wt()),St.setMode(P.LINES)):St.setMode(P.TRIANGLES);else if(F.isLine){let Be=k.linewidth;Be===void 0&&(Be=1),$.setLineWidth(Be*wt()),F.isLineSegments?St.setMode(P.LINES):F.isLineLoop?St.setMode(P.LINE_LOOP):St.setMode(P.LINE_STRIP)}else F.isPoints?St.setMode(P.POINTS):F.isSprite&&St.setMode(P.TRIANGLES);if(F.isBatchedMesh)if(F._multiDrawInstances!==null)Ps("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),St.renderMultiDrawInstances(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount,F._multiDrawInstances);else if(J.get("WEBGL_multi_draw"))St.renderMultiDraw(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount);else{let Be=F._multiDrawStarts,It=F._multiDrawCounts,ft=F._multiDrawCount,vn=Me?A.get(Me).bytesPerElement:1,ds=se.get(k).currentProgram.getUniforms();for(let yn=0;yn<ft;yn++)ds.setValue(P,"_gl_DrawID",yn),St.render(Be[yn]/vn,It[yn])}else if(F.isInstancedMesh)St.renderInstances(rt,Ft,F.count);else if(z.isInstancedBufferGeometry){let Be=z._maxInstanceCount!==void 0?z._maxInstanceCount:1/0,It=Math.min(z.instanceCount,Be);St.renderInstances(rt,Ft,It)}else St.render(rt,Ft)};function Tt(E,U,z){E.transparent===!0&&E.side===gn&&E.forceSinglePass===!1?(E.side=en,E.needsUpdate=!0,Ta(E,U,z),E.side=li,E.needsUpdate=!0,Ta(E,U,z),E.side=gn):Ta(E,U,z)}this.compile=function(E,U,z=null){z===null&&(z=E),p=Pe.get(z),p.init(U),y.push(p),z.traverseVisible(function(F){F.isLight&&F.layers.test(U.layers)&&(p.pushLight(F),F.castShadow&&p.pushShadow(F))}),E!==z&&E.traverseVisible(function(F){F.isLight&&F.layers.test(U.layers)&&(p.pushLight(F),F.castShadow&&p.pushShadow(F))}),p.setupLights();let k=new Set;return E.traverse(function(F){if(!(F.isMesh||F.isPoints||F.isLine||F.isSprite))return;let oe=F.material;if(oe)if(Array.isArray(oe))for(let xe=0;xe<oe.length;xe++){let Te=oe[xe];Tt(Te,z,F),k.add(Te)}else Tt(oe,z,F),k.add(oe)}),p=y.pop(),k},this.compileAsync=function(E,U,z=null){let k=this.compile(E,U,z);return new Promise(F=>{function oe(){if(k.forEach(function(xe){se.get(xe).currentProgram.isReady()&&k.delete(xe)}),k.size===0){F(E);return}setTimeout(oe,10)}J.get("KHR_parallel_shader_compile")!==null?oe():setTimeout(oe,10)})};let mt=null;function ni(E){mt&&mt(E)}function $n(){Ni.stop()}function au(){Ni.start()}let Ni=new ld;Ni.setAnimationLoop(ni),typeof self<"u"&&Ni.setContext(self),this.setAnimationLoop=function(E){mt=E,ce.setAnimationLoop(E),E===null?Ni.stop():Ni.start()},ce.addEventListener("sessionstart",$n),ce.addEventListener("sessionend",au),this.render=function(E,U){if(U!==void 0&&U.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),ce.enabled===!0&&ce.isPresenting===!0&&(ce.cameraAutoUpdate===!0&&ce.updateCamera(U),U=ce.getCamera()),E.isScene===!0&&E.onBeforeRender(x,E,U,R),p=Pe.get(E,y.length),p.init(U),y.push(p),te.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),_t.setFromProjectionMatrix(te,Bn,U.reversedDepth),Y=this.localClippingEnabled,ot=he.init(this.clippingPlanes,Y),g=X.get(E,v.length),g.init(),v.push(g),ce.enabled===!0&&ce.isPresenting===!0){let oe=x.xr.getDepthSensingMesh();oe!==null&&nl(oe,U,-1/0,x.sortObjects)}nl(E,U,0,x.sortObjects),g.finish(),x.sortObjects===!0&&g.sort(de,be),st=ce.enabled===!1||ce.isPresenting===!1||ce.hasDepthSensing()===!1,st&&Ce.addToRenderList(g,E),this.info.render.frame++,ot===!0&&he.beginShadows();let z=p.state.shadowsArray;Re.render(z,E,U),ot===!0&&he.endShadows(),this.info.autoReset===!0&&this.info.reset();let k=g.opaque,F=g.transmissive;if(p.setupLights(),U.isArrayCamera){let oe=U.cameras;if(F.length>0)for(let xe=0,Te=oe.length;xe<Te;xe++){let Me=oe[xe];cu(k,F,E,Me)}st&&Ce.render(E);for(let xe=0,Te=oe.length;xe<Te;xe++){let Me=oe[xe];ou(g,E,Me,Me.viewport)}}else F.length>0&&cu(k,F,E,U),st&&Ce.render(E),ou(g,E,U);R!==null&&C===0&&(fe.updateMultisampleRenderTarget(R),fe.updateRenderTargetMipmap(R)),E.isScene===!0&&E.onAfterRender(x,E,U),_e.resetDefaultState(),S=-1,M=null,y.pop(),y.length>0?(p=y[y.length-1],ot===!0&&he.setGlobalState(x.clippingPlanes,p.state.camera)):p=null,v.pop(),v.length>0?g=v[v.length-1]:g=null};function nl(E,U,z,k){if(E.visible===!1)return;if(E.layers.test(U.layers)){if(E.isGroup)z=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(U);else if(E.isLight)p.pushLight(E),E.castShadow&&p.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||_t.intersectsSprite(E)){k&&Fe.setFromMatrixPosition(E.matrixWorld).applyMatrix4(te);let xe=O.update(E),Te=E.material;Te.visible&&g.push(E,xe,Te,z,Fe.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||_t.intersectsObject(E))){let xe=O.update(E),Te=E.material;if(k&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),Fe.copy(E.boundingSphere.center)):(xe.boundingSphere===null&&xe.computeBoundingSphere(),Fe.copy(xe.boundingSphere.center)),Fe.applyMatrix4(E.matrixWorld).applyMatrix4(te)),Array.isArray(Te)){let Me=xe.groups;for(let ze=0,Ve=Me.length;ze<Ve;ze++){let Oe=Me[ze],rt=Te[Oe.materialIndex];rt&&rt.visible&&g.push(E,xe,rt,z,Fe.z,Oe)}}else Te.visible&&g.push(E,xe,Te,z,Fe.z,null)}}let oe=E.children;for(let xe=0,Te=oe.length;xe<Te;xe++)nl(oe[xe],U,z,k)}function ou(E,U,z,k){let F=E.opaque,oe=E.transmissive,xe=E.transparent;p.setupLightsView(z),ot===!0&&he.setGlobalState(x.clippingPlanes,z),k&&$.viewport(L.copy(k)),F.length>0&&wa(F,U,z),oe.length>0&&wa(oe,U,z),xe.length>0&&wa(xe,U,z),$.buffers.depth.setTest(!0),$.buffers.depth.setMask(!0),$.buffers.color.setMask(!0),$.setPolygonOffset(!1)}function cu(E,U,z,k){if((z.isScene===!0?z.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[k.id]===void 0&&(p.state.transmissionRenderTarget[k.id]=new Jn(1,1,{generateMipmaps:!0,type:J.has("EXT_color_buffer_half_float")||J.has("EXT_color_buffer_float")?Vs:Gn,minFilter:Pi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ct.workingColorSpace}));let oe=p.state.transmissionRenderTarget[k.id],xe=k.viewport||L;oe.setSize(xe.z*x.transmissionResolutionScale,xe.w*x.transmissionResolutionScale);let Te=x.getRenderTarget(),Me=x.getActiveCubeFace(),ze=x.getActiveMipmapLevel();x.setRenderTarget(oe),x.getClearColor(G),q=x.getClearAlpha(),q<1&&x.setClearColor(16777215,.5),x.clear(),st&&Ce.render(z);let Ve=x.toneMapping;x.toneMapping=mi;let Oe=k.viewport;if(k.viewport!==void 0&&(k.viewport=void 0),p.setupLightsView(k),ot===!0&&he.setGlobalState(x.clippingPlanes,k),wa(E,z,k),fe.updateMultisampleRenderTarget(oe),fe.updateRenderTargetMipmap(oe),J.has("WEBGL_multisampled_render_to_texture")===!1){let rt=!1;for(let yt=0,Ft=U.length;yt<Ft;yt++){let At=U[yt],St=At.object,Be=At.geometry,It=At.material,ft=At.group;if(It.side===gn&&St.layers.test(k.layers)){let vn=It.side;It.side=en,It.needsUpdate=!0,lu(St,z,k,Be,It,ft),It.side=vn,It.needsUpdate=!0,rt=!0}}rt===!0&&(fe.updateMultisampleRenderTarget(oe),fe.updateRenderTargetMipmap(oe))}x.setRenderTarget(Te,Me,ze),x.setClearColor(G,q),Oe!==void 0&&(k.viewport=Oe),x.toneMapping=Ve}function wa(E,U,z){let k=U.isScene===!0?U.overrideMaterial:null;for(let F=0,oe=E.length;F<oe;F++){let xe=E[F],Te=xe.object,Me=xe.geometry,ze=xe.group,Ve=xe.material;Ve.allowOverride===!0&&k!==null&&(Ve=k),Te.layers.test(z.layers)&&lu(Te,U,z,Me,Ve,ze)}}function lu(E,U,z,k,F,oe){E.onBeforeRender(x,U,z,k,F,oe),E.modelViewMatrix.multiplyMatrices(z.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),F.onBeforeRender(x,U,z,k,E,oe),F.transparent===!0&&F.side===gn&&F.forceSinglePass===!1?(F.side=en,F.needsUpdate=!0,x.renderBufferDirect(z,U,k,F,E,oe),F.side=li,F.needsUpdate=!0,x.renderBufferDirect(z,U,k,F,E,oe),F.side=gn):x.renderBufferDirect(z,U,k,F,E,oe),E.onAfterRender(x,U,z,k,F,oe)}function Ta(E,U,z){U.isScene!==!0&&(U=Ae);let k=se.get(E),F=p.state.lights,oe=p.state.shadowsArray,xe=F.state.version,Te=H.getParameters(E,F.state,oe,U,z),Me=H.getProgramCacheKey(Te),ze=k.programs;k.environment=E.isMeshStandardMaterial?U.environment:null,k.fog=U.fog,k.envMap=(E.isMeshStandardMaterial?We:Xe).get(E.envMap||k.environment),k.envMapRotation=k.environment!==null&&E.envMap===null?U.environmentRotation:E.envMapRotation,ze===void 0&&(E.addEventListener("dispose",K),ze=new Map,k.programs=ze);let Ve=ze.get(Me);if(Ve!==void 0){if(k.currentProgram===Ve&&k.lightsStateVersion===xe)return uu(E,Te),Ve}else Te.uniforms=H.getUniforms(E),E.onBeforeCompile(Te,x),Ve=H.acquireProgram(Te,Me),ze.set(Me,Ve),k.uniforms=Te.uniforms;let Oe=k.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Oe.clippingPlanes=he.uniform),uu(E,Te),k.needsLights=$d(E),k.lightsStateVersion=xe,k.needsLights&&(Oe.ambientLightColor.value=F.state.ambient,Oe.lightProbe.value=F.state.probe,Oe.directionalLights.value=F.state.directional,Oe.directionalLightShadows.value=F.state.directionalShadow,Oe.spotLights.value=F.state.spot,Oe.spotLightShadows.value=F.state.spotShadow,Oe.rectAreaLights.value=F.state.rectArea,Oe.ltc_1.value=F.state.rectAreaLTC1,Oe.ltc_2.value=F.state.rectAreaLTC2,Oe.pointLights.value=F.state.point,Oe.pointLightShadows.value=F.state.pointShadow,Oe.hemisphereLights.value=F.state.hemi,Oe.directionalShadowMap.value=F.state.directionalShadowMap,Oe.directionalShadowMatrix.value=F.state.directionalShadowMatrix,Oe.spotShadowMap.value=F.state.spotShadowMap,Oe.spotLightMatrix.value=F.state.spotLightMatrix,Oe.spotLightMap.value=F.state.spotLightMap,Oe.pointShadowMap.value=F.state.pointShadowMap,Oe.pointShadowMatrix.value=F.state.pointShadowMatrix),k.currentProgram=Ve,k.uniformsList=null,Ve}function hu(E){if(E.uniformsList===null){let U=E.currentProgram.getUniforms();E.uniformsList=Ys.seqWithValue(U.seq,E.uniforms)}return E.uniformsList}function uu(E,U){let z=se.get(E);z.outputColorSpace=U.outputColorSpace,z.batching=U.batching,z.batchingColor=U.batchingColor,z.instancing=U.instancing,z.instancingColor=U.instancingColor,z.instancingMorph=U.instancingMorph,z.skinning=U.skinning,z.morphTargets=U.morphTargets,z.morphNormals=U.morphNormals,z.morphColors=U.morphColors,z.morphTargetsCount=U.morphTargetsCount,z.numClippingPlanes=U.numClippingPlanes,z.numIntersection=U.numClipIntersection,z.vertexAlphas=U.vertexAlphas,z.vertexTangents=U.vertexTangents,z.toneMapping=U.toneMapping}function qd(E,U,z,k,F){U.isScene!==!0&&(U=Ae),fe.resetTextureUnits();let oe=U.fog,xe=k.isMeshStandardMaterial?U.environment:null,Te=R===null?x.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:Xi,Me=(k.isMeshStandardMaterial?We:Xe).get(k.envMap||xe),ze=k.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,Ve=!!z.attributes.tangent&&(!!k.normalMap||k.anisotropy>0),Oe=!!z.morphAttributes.position,rt=!!z.morphAttributes.normal,yt=!!z.morphAttributes.color,Ft=mi;k.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(Ft=x.toneMapping);let At=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,St=At!==void 0?At.length:0,Be=se.get(k),It=p.state.lights;if(ot===!0&&(Y===!0||E!==M)){let cn=E===M&&k.id===S;he.setState(k,E,cn)}let ft=!1;k.version===Be.__version?(Be.needsLights&&Be.lightsStateVersion!==It.state.version||Be.outputColorSpace!==Te||F.isBatchedMesh&&Be.batching===!1||!F.isBatchedMesh&&Be.batching===!0||F.isBatchedMesh&&Be.batchingColor===!0&&F.colorTexture===null||F.isBatchedMesh&&Be.batchingColor===!1&&F.colorTexture!==null||F.isInstancedMesh&&Be.instancing===!1||!F.isInstancedMesh&&Be.instancing===!0||F.isSkinnedMesh&&Be.skinning===!1||!F.isSkinnedMesh&&Be.skinning===!0||F.isInstancedMesh&&Be.instancingColor===!0&&F.instanceColor===null||F.isInstancedMesh&&Be.instancingColor===!1&&F.instanceColor!==null||F.isInstancedMesh&&Be.instancingMorph===!0&&F.morphTexture===null||F.isInstancedMesh&&Be.instancingMorph===!1&&F.morphTexture!==null||Be.envMap!==Me||k.fog===!0&&Be.fog!==oe||Be.numClippingPlanes!==void 0&&(Be.numClippingPlanes!==he.numPlanes||Be.numIntersection!==he.numIntersection)||Be.vertexAlphas!==ze||Be.vertexTangents!==Ve||Be.morphTargets!==Oe||Be.morphNormals!==rt||Be.morphColors!==yt||Be.toneMapping!==Ft||Be.morphTargetsCount!==St)&&(ft=!0):(ft=!0,Be.__version=k.version);let vn=Be.currentProgram;ft===!0&&(vn=Ta(k,U,F));let ds=!1,yn=!1,rr=!1,Pt=vn.getUniforms(),Cn=Be.uniforms;if($.useProgram(vn.program)&&(ds=!0,yn=!0,rr=!0),k.id!==S&&(S=k.id,yn=!0),ds||M!==E){$.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),Pt.setValue(P,"projectionMatrix",E.projectionMatrix),Pt.setValue(P,"viewMatrix",E.matrixWorldInverse);let fn=Pt.map.cameraPosition;fn!==void 0&&fn.setValue(P,Se.setFromMatrixPosition(E.matrixWorld)),Z.logarithmicDepthBuffer&&Pt.setValue(P,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(k.isMeshPhongMaterial||k.isMeshToonMaterial||k.isMeshLambertMaterial||k.isMeshBasicMaterial||k.isMeshStandardMaterial||k.isShaderMaterial)&&Pt.setValue(P,"isOrthographic",E.isOrthographicCamera===!0),M!==E&&(M=E,yn=!0,rr=!0)}if(F.isSkinnedMesh){Pt.setOptional(P,F,"bindMatrix"),Pt.setOptional(P,F,"bindMatrixInverse");let cn=F.skeleton;cn&&(cn.boneTexture===null&&cn.computeBoneTexture(),Pt.setValue(P,"boneTexture",cn.boneTexture,fe))}F.isBatchedMesh&&(Pt.setOptional(P,F,"batchingTexture"),Pt.setValue(P,"batchingTexture",F._matricesTexture,fe),Pt.setOptional(P,F,"batchingIdTexture"),Pt.setValue(P,"batchingIdTexture",F._indirectTexture,fe),Pt.setOptional(P,F,"batchingColorTexture"),F._colorsTexture!==null&&Pt.setValue(P,"batchingColorTexture",F._colorsTexture,fe));let In=z.morphAttributes;if((In.position!==void 0||In.normal!==void 0||In.color!==void 0)&&re.update(F,z,vn),(yn||Be.receiveShadow!==F.receiveShadow)&&(Be.receiveShadow=F.receiveShadow,Pt.setValue(P,"receiveShadow",F.receiveShadow)),k.isMeshGouraudMaterial&&k.envMap!==null&&(Cn.envMap.value=Me,Cn.flipEnvMap.value=Me.isCubeTexture&&Me.isRenderTargetTexture===!1?-1:1),k.isMeshStandardMaterial&&k.envMap===null&&U.environment!==null&&(Cn.envMapIntensity.value=U.environmentIntensity),yn&&(Pt.setValue(P,"toneMappingExposure",x.toneMappingExposure),Be.needsLights&&Yd(Cn,rr),oe&&k.fog===!0&&Q.refreshFogUniforms(Cn,oe),Q.refreshMaterialUniforms(Cn,k,V,ne,p.state.transmissionRenderTarget[E.id]),Ys.upload(P,hu(Be),Cn,fe)),k.isShaderMaterial&&k.uniformsNeedUpdate===!0&&(Ys.upload(P,hu(Be),Cn,fe),k.uniformsNeedUpdate=!1),k.isSpriteMaterial&&Pt.setValue(P,"center",F.center),Pt.setValue(P,"modelViewMatrix",F.modelViewMatrix),Pt.setValue(P,"normalMatrix",F.normalMatrix),Pt.setValue(P,"modelMatrix",F.matrixWorld),k.isShaderMaterial||k.isRawShaderMaterial){let cn=k.uniformsGroups;for(let fn=0,il=cn.length;fn<il;fn++){let Fi=cn[fn];Je.update(Fi,vn),Je.bind(Fi,vn)}}return vn}function Yd(E,U){E.ambientLightColor.needsUpdate=U,E.lightProbe.needsUpdate=U,E.directionalLights.needsUpdate=U,E.directionalLightShadows.needsUpdate=U,E.pointLights.needsUpdate=U,E.pointLightShadows.needsUpdate=U,E.spotLights.needsUpdate=U,E.spotLightShadows.needsUpdate=U,E.rectAreaLights.needsUpdate=U,E.hemisphereLights.needsUpdate=U}function $d(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(E,U,z){let k=se.get(E);k.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,k.__autoAllocateDepthBuffer===!1&&(k.__useRenderToTexture=!1),se.get(E.texture).__webglTexture=U,se.get(E.depthTexture).__webglTexture=k.__autoAllocateDepthBuffer?void 0:z,k.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,U){let z=se.get(E);z.__webglFramebuffer=U,z.__useDefaultFramebuffer=U===void 0};let Zd=P.createFramebuffer();this.setRenderTarget=function(E,U=0,z=0){R=E,w=U,C=z;let k=!0,F=null,oe=!1,xe=!1;if(E){let Me=se.get(E);if(Me.__useDefaultFramebuffer!==void 0)$.bindFramebuffer(P.FRAMEBUFFER,null),k=!1;else if(Me.__webglFramebuffer===void 0)fe.setupRenderTarget(E);else if(Me.__hasExternalTextures)fe.rebindTextures(E,se.get(E.texture).__webglTexture,se.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let Oe=E.depthTexture;if(Me.__boundDepthTexture!==Oe){if(Oe!==null&&se.has(Oe)&&(E.width!==Oe.image.width||E.height!==Oe.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");fe.setupDepthRenderbuffer(E)}}let ze=E.texture;(ze.isData3DTexture||ze.isDataArrayTexture||ze.isCompressedArrayTexture)&&(xe=!0);let Ve=se.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Ve[U])?F=Ve[U][z]:F=Ve[U],oe=!0):E.samples>0&&fe.useMultisampledRTT(E)===!1?F=se.get(E).__webglMultisampledFramebuffer:Array.isArray(Ve)?F=Ve[z]:F=Ve,L.copy(E.viewport),N.copy(E.scissor),B=E.scissorTest}else L.copy(Ee).multiplyScalar(V).floor(),N.copy($e).multiplyScalar(V).floor(),B=at;if(z!==0&&(F=Zd),$.bindFramebuffer(P.FRAMEBUFFER,F)&&k&&$.drawBuffers(E,F),$.viewport(L),$.scissor(N),$.setScissorTest(B),oe){let Me=se.get(E.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+U,Me.__webglTexture,z)}else if(xe){let Me=U;for(let ze=0;ze<E.textures.length;ze++){let Ve=se.get(E.textures[ze]);P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0+ze,Ve.__webglTexture,z,Me)}}else if(E!==null&&z!==0){let Me=se.get(E.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,Me.__webglTexture,z)}S=-1},this.readRenderTargetPixels=function(E,U,z,k,F,oe,xe,Te=0){if(!(E&&E.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Me=se.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&xe!==void 0&&(Me=Me[xe]),Me){$.bindFramebuffer(P.FRAMEBUFFER,Me);try{let ze=E.textures[Te],Ve=ze.format,Oe=ze.type;if(!Z.textureFormatReadable(Ve)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Z.textureTypeReadable(Oe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=E.width-k&&z>=0&&z<=E.height-F&&(E.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+Te),P.readPixels(U,z,k,F,Le.convert(Ve),Le.convert(Oe),oe))}finally{let ze=R!==null?se.get(R).__webglFramebuffer:null;$.bindFramebuffer(P.FRAMEBUFFER,ze)}}},this.readRenderTargetPixelsAsync=async function(E,U,z,k,F,oe,xe,Te=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Me=se.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&xe!==void 0&&(Me=Me[xe]),Me)if(U>=0&&U<=E.width-k&&z>=0&&z<=E.height-F){$.bindFramebuffer(P.FRAMEBUFFER,Me);let ze=E.textures[Te],Ve=ze.format,Oe=ze.type;if(!Z.textureFormatReadable(Ve))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Z.textureTypeReadable(Oe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let rt=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,rt),P.bufferData(P.PIXEL_PACK_BUFFER,oe.byteLength,P.STREAM_READ),E.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+Te),P.readPixels(U,z,k,F,Le.convert(Ve),Le.convert(Oe),0);let yt=R!==null?se.get(R).__webglFramebuffer:null;$.bindFramebuffer(P.FRAMEBUFFER,yt);let Ft=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await Lf(P,Ft,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,rt),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,oe),P.deleteBuffer(rt),P.deleteSync(Ft),oe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,U=null,z=0){let k=Math.pow(2,-z),F=Math.floor(E.image.width*k),oe=Math.floor(E.image.height*k),xe=U!==null?U.x:0,Te=U!==null?U.y:0;fe.setTexture2D(E,0),P.copyTexSubImage2D(P.TEXTURE_2D,z,0,0,xe,Te,F,oe),$.unbindTexture()};let Jd=P.createFramebuffer(),Kd=P.createFramebuffer();this.copyTextureToTexture=function(E,U,z=null,k=null,F=0,oe=null){oe===null&&(F!==0?(Ps("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),oe=F,F=0):oe=0);let xe,Te,Me,ze,Ve,Oe,rt,yt,Ft,At=E.isCompressedTexture?E.mipmaps[oe]:E.image;if(z!==null)xe=z.max.x-z.min.x,Te=z.max.y-z.min.y,Me=z.isBox3?z.max.z-z.min.z:1,ze=z.min.x,Ve=z.min.y,Oe=z.isBox3?z.min.z:0;else{let In=Math.pow(2,-F);xe=Math.floor(At.width*In),Te=Math.floor(At.height*In),E.isDataArrayTexture?Me=At.depth:E.isData3DTexture?Me=Math.floor(At.depth*In):Me=1,ze=0,Ve=0,Oe=0}k!==null?(rt=k.x,yt=k.y,Ft=k.z):(rt=0,yt=0,Ft=0);let St=Le.convert(U.format),Be=Le.convert(U.type),It;U.isData3DTexture?(fe.setTexture3D(U,0),It=P.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(fe.setTexture2DArray(U,0),It=P.TEXTURE_2D_ARRAY):(fe.setTexture2D(U,0),It=P.TEXTURE_2D),P.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,U.flipY),P.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),P.pixelStorei(P.UNPACK_ALIGNMENT,U.unpackAlignment);let ft=P.getParameter(P.UNPACK_ROW_LENGTH),vn=P.getParameter(P.UNPACK_IMAGE_HEIGHT),ds=P.getParameter(P.UNPACK_SKIP_PIXELS),yn=P.getParameter(P.UNPACK_SKIP_ROWS),rr=P.getParameter(P.UNPACK_SKIP_IMAGES);P.pixelStorei(P.UNPACK_ROW_LENGTH,At.width),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,At.height),P.pixelStorei(P.UNPACK_SKIP_PIXELS,ze),P.pixelStorei(P.UNPACK_SKIP_ROWS,Ve),P.pixelStorei(P.UNPACK_SKIP_IMAGES,Oe);let Pt=E.isDataArrayTexture||E.isData3DTexture,Cn=U.isDataArrayTexture||U.isData3DTexture;if(E.isDepthTexture){let In=se.get(E),cn=se.get(U),fn=se.get(In.__renderTarget),il=se.get(cn.__renderTarget);$.bindFramebuffer(P.READ_FRAMEBUFFER,fn.__webglFramebuffer),$.bindFramebuffer(P.DRAW_FRAMEBUFFER,il.__webglFramebuffer);for(let Fi=0;Fi<Me;Fi++)Pt&&(P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,se.get(E).__webglTexture,F,Oe+Fi),P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,se.get(U).__webglTexture,oe,Ft+Fi)),P.blitFramebuffer(ze,Ve,xe,Te,rt,yt,xe,Te,P.DEPTH_BUFFER_BIT,P.NEAREST);$.bindFramebuffer(P.READ_FRAMEBUFFER,null),$.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else if(F!==0||E.isRenderTargetTexture||se.has(E)){let In=se.get(E),cn=se.get(U);$.bindFramebuffer(P.READ_FRAMEBUFFER,Jd),$.bindFramebuffer(P.DRAW_FRAMEBUFFER,Kd);for(let fn=0;fn<Me;fn++)Pt?P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,In.__webglTexture,F,Oe+fn):P.framebufferTexture2D(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,In.__webglTexture,F),Cn?P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,cn.__webglTexture,oe,Ft+fn):P.framebufferTexture2D(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,cn.__webglTexture,oe),F!==0?P.blitFramebuffer(ze,Ve,xe,Te,rt,yt,xe,Te,P.COLOR_BUFFER_BIT,P.NEAREST):Cn?P.copyTexSubImage3D(It,oe,rt,yt,Ft+fn,ze,Ve,xe,Te):P.copyTexSubImage2D(It,oe,rt,yt,ze,Ve,xe,Te);$.bindFramebuffer(P.READ_FRAMEBUFFER,null),$.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else Cn?E.isDataTexture||E.isData3DTexture?P.texSubImage3D(It,oe,rt,yt,Ft,xe,Te,Me,St,Be,At.data):U.isCompressedArrayTexture?P.compressedTexSubImage3D(It,oe,rt,yt,Ft,xe,Te,Me,St,At.data):P.texSubImage3D(It,oe,rt,yt,Ft,xe,Te,Me,St,Be,At):E.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,oe,rt,yt,xe,Te,St,Be,At.data):E.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,oe,rt,yt,At.width,At.height,St,At.data):P.texSubImage2D(P.TEXTURE_2D,oe,rt,yt,xe,Te,St,Be,At);P.pixelStorei(P.UNPACK_ROW_LENGTH,ft),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,vn),P.pixelStorei(P.UNPACK_SKIP_PIXELS,ds),P.pixelStorei(P.UNPACK_SKIP_ROWS,yn),P.pixelStorei(P.UNPACK_SKIP_IMAGES,rr),oe===0&&U.generateMipmaps&&P.generateMipmap(It),$.unbindTexture()},this.initRenderTarget=function(E){se.get(E).__webglFramebuffer===void 0&&fe.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?fe.setTextureCube(E,0):E.isData3DTexture?fe.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?fe.setTexture2DArray(E,0):fe.setTexture2D(E,0),$.unbindTexture()},this.resetState=function(){w=0,C=0,R=null,$.reset(),_e.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Bn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ct._getDrawingBufferColorSpace(e),t.unpackColorSpace=ct._getUnpackColorSpace()}};var Ux=(n,e,t)=>{let i=Math.max(t-Math.abs(n-e),0)/t;return Math.min(n,e)-i*i*t*.25};function Nx(n){let e=[];for(let t of n){let i={...t,k:t.k??.12};if(t.gira){let[s,r,a]=t.gira.map(f=>f*Math.PI/180),[o,l,c,u,d,h]=[Math.cos(s),Math.sin(s),Math.cos(r),Math.sin(r),Math.cos(a),Math.sin(a)];i.m=[c*d,l*u*d+o*h,-o*u*d+l*h,-c*h,-l*u*h+o*d,o*u*h+l*d,u,-l*c,o*c]}if(t.a){let s=t.b.map((r,a)=>r-t.a[a]);i.d=s,i.l2=s[0]**2+s[1]**2+s[2]**2,i.dr=t.ra-t.rb,i.a2=i.l2-i.dr*i.dr,i.il2=1/i.l2}e.push(i)}return e}function Fx(n){let e=[];for(let t of n){let{par:i,...s}=t;if(!i){e.push(s);continue}let r=o=>[o[0],o[1],-o[2]],a=o=>t.osso&&t.osso.replace("*",o);e.push({...s,osso:a("E")}),e.push({...s,osso:a("D"),...t.c?{c:r(t.c)}:{a:r(t.a),b:r(t.b)},...t.gira?{gira:[-t.gira[0],-t.gira[1],t.gira[2]]}:{}})}return e}function Ox(n,e,t,i){if(n.a){let h=e-n.a[0],f=t-n.a[1],m=i-n.a[2],_=h*n.d[0]+f*n.d[1]+m*n.d[2],g=_-n.l2,p=h*n.l2-n.d[0]*_,v=f*n.l2-n.d[1]*_,y=m*n.l2-n.d[2]*_,x=p*p+v*v+y*y,T=_*_*n.l2,w=g*g*n.l2,C=Math.sign(n.dr)*n.dr*n.dr*x;return Math.sign(g)*n.a2*w>C?Math.sqrt(x+w)*n.il2-n.rb:Math.sign(_)*n.a2*T<C?Math.sqrt(x+T)*n.il2-n.ra:(Math.sqrt(x*n.a2*n.il2)+_*n.dr)*n.il2-n.ra}let s=e-n.c[0],r=t-n.c[1],a=i-n.c[2];if(n.m){let h=n.m;[s,r,a]=[h[0]*s+h[1]*r+h[2]*a,h[3]*s+h[4]*r+h[5]*a,h[6]*s+h[7]*r+h[8]*a]}let[o,l,c]=n.r,u=Math.hypot(s/o,r/l,a/c),d=Math.hypot(s/(o*o),r/(l*l),a/(c*c));return d<1e-9?-Math.min(o,l,c):u*(u-1)/d}function pd(n){let e=Nx(Fx(n)),t=(i,s,r)=>{let a=1e3;for(let o of e)a=Ux(a,Ox(o,i,s,r),o.k);return a};return t.ps=e,t}function Ct(n,e,t,i=3){let s=Math.hypot(...t),r=t.map(l=>l/s),a=i;for(let l=0;l<90;l++){let c=n(e[0]+r[0]*a,e[1]+r[1]*a,e[2]+r[2]*a);if(c<.002||(a-=Math.max(c*.7,.002),a<0))break}let o=e.map((l,c)=>l+r[c]*Math.max(0,a));return{p:o,n:Bx(n,o)}}function Bx(n,[e,t,i],s=.012){let r=[n(e+s,t,i)-n(e-s,t,i),n(e,t+s,i)-n(e,t-s,i),n(e,t,i+s)-n(e,t,i-s)],a=Math.hypot(...r)||1;return r.map(o=>o/a)}var ie=(n,e,t,i="corpo",s={})=>({c:n,r:typeof e=="number"?[e,e,e]:e,cor:t,osso:i,...s}),me=(n,e,t,i,s,r="corpo",a={})=>({a:n,b:e,ra:t,rb:i,cor:s,osso:r,...a}),De={par:!0},j=(n,e,t)=>({nome:n,pai:e,pos:t});function Yt(n){n={perna:.42,gr:.15,lx:.72,ly:.46,lz:.44,pesc:[.12,.22],hr:.46,foc:[.24,.2,.24],fd:.3,fy:-.12,corpo:"#c98",barriga:null,focinho:null,pata:null,orelha:"redonda",rabo:"fino",olho:.075,ol:.5,oy:.16,...n};let e=n.perna+n.ly*.82,t=n.lz*.56,i=n.lx*.6,s=[n.lx*.72+n.pesc[0]+n.hr*.35,e+n.ly*.35+n.pesc[1]+n.hr*.35,0],r=n.hr,a=n.focinho||n.barriga||n.corpo,o=n.pata||n.corpo,l=[ie([0,e,0],[n.lx,n.ly,n.lz],n.corpo,"corpo",{k:.2}),ie(s,[r*.96,r*.92,r],n.corpo,"cabeca",{k:.14}),ie([s[0]+r*.62+n.foc[0]*n.fd,s[1]+n.fy*r*2,0],n.foc,a,"cabeca",{k:.1,pad:0})];l.push(me([n.lx*.55,e+n.ly*.25,0],[s[0]-r*.15,s[1]-r*.35,0],Math.min(n.lz,r)*.72,r*(n.pescR||.62),n.corpo,"pescoco",{k:.16})),n.barriga&&l.push(ie([.02,e-n.ly*.3,0],[n.lx*.8,n.ly*.76,n.lz*.8],n.barriga,"corpo",{k:.06,pad:0,peso:1.6}));for(let[_,g]of[[i,"F"],[-i,"T"]])l.push(me([_,e-n.ly*.3,t],[_+.02,n.gr*.8,t],n.gr*1.18,n.gr,n.corpo,"perna"+g+"*",{...De,k:.1}),ie([_+.05,n.gr*.62,t],[n.gr*1.2,n.gr*.66,n.gr*1.05],o,"perna"+g+"*",{...De,k:.05,pad:0,peso:1.4}));let c=(_,g,p)=>[s[0]+_*r,s[1]+g*r,p*r],u=n.orelhaDentro||"#f2a7a0";n.orelha==="redonda"&&l.push(ie(c(-.12,.82,.62),[r*.13,r*.3,r*.3],n.orelhaCor||n.corpo,"orelha*",{...De,k:.05,pad:0}),ie(c(-.02,.82,.64),[r*.1,r*.19,r*.19],u,"orelha*",{...De,k:.03,pad:0,peso:2})),n.orelha==="ponta"&&l.push(me(c(-.1,.62,.5),c(-.14,1.18,.66),r*.25,r*.05,n.orelhaCor||n.corpo,"orelha*",{...De,k:.05}),me(c(.05,.7,.53),c(-.02,1.02,.63),r*.14,r*.03,u,"orelha*",{...De,k:.02,pad:0,peso:2})),n.orelha==="caida"&&l.push(ie(c(-.1,.34,1.02),[r*.26,r*.5,r*.13],n.orelhaCor||n.corpo,"orelha*",{...De,k:.06,pad:0,gira:[-16,0,6]})),n.orelha==="lado"&&l.push(me(c(-.2,.45,.8),c(-.3,.42,1.35),r*.16,r*.1,n.orelhaCor||n.corpo,"orelha*",{...De,k:.06,pad:0}));let d=[-n.lx*.92,e+n.ly*.3,0],h=[j("raiz",null,[0,0,0]),j("corpo","raiz",[0,e,0]),j("pescoco","corpo",[n.lx*.6,e+n.ly*.3,0]),j("cabeca","pescoco",[s[0]-r*.3,s[1]-r*.3,0]),...["F","T"].flatMap(_=>[1,-1].map(g=>j("perna"+_+(g>0?"E":"D"),"raiz",[_==="F"?i:-i,e-n.ly*.2,g*t]))),...[1,-1].map(_=>j("orelha"+(_>0?"E":"D"),"cabeca",c(-.1,.55,_*.55))),j("rabo","corpo",d),j("rabo2","rabo",[d[0]-.3,d[1]+.12,0])],f=n.raboCor||n.corpo;n.rabo==="fino"&&l.push(me(d,[d[0]-.3,d[1]+.12,0],.07,.06,n.corpo,"rabo"),me([d[0]-.3,d[1]+.12,0],[d[0]-.42,d[1]+.42,0],.06,.05,n.corpo,"rabo2"),ie([d[0]-.43,d[1]+.5,0],[.11,.15,.11],f,"rabo2",{k:.05,pad:0})),n.rabo==="gato"&&l.push(me(d,[d[0]-.32,d[1]+.1,0],.085,.08,n.corpo,"rabo"),me([d[0]-.32,d[1]+.1,0],[d[0]-.4,d[1]+.6,0],.08,.075,f,"rabo2")),n.rabo==="cotoco"&&l.push(ie([d[0]-.02,d[1]+.06,0],.14,f,"rabo",{pad:0})),n.rabo==="curto"&&l.push(me(d,[d[0]-.26,d[1]+.26,0],.1,.06,f,"rabo")),n.rabo==="crina"&&l.push(me(d,[d[0]-.24,d[1]-.02,0],.12,.15,f,"rabo",{pad:0}),me([d[0]-.24,d[1]-.02,0],[d[0]-.34,d[1]-.5,0],.15,.06,f,"rabo2",{pad:0}));let m=[s[0]+r*.62+n.foc[0]*n.fd,s[1]+n.fy*r*2,0];return{ossos:h,massa:l,cab:s,H:r,foc:m,focR:n.foc,hy:e,o:n,det:[{t:"olhos",c:s,dir:[n.ox||.8,n.oy,n.ol],r:n.olho,iris:n.iris},...n.nariz===null?[]:[{t:"nariz",c:m,dir:[1,n.ny??.5,0],r:n.narizR||[.05,.055,.085],cor:n.nariz||"#33272a"}],{t:"boca",c:m,r:n.foc,y:n.by??-.25},...n.bochecha===null?[]:[{t:"bochecha",c:s,dir:[.62,-.12,.86],r:r*.14,cor:n.bochecha||"#f08a7a"}]]}}var gt=(n,e=[],t=[],i={})=>({...n,massa:[...n.massa,...e],det:[...n.det,...t],...i,ossos:[...n.ossos,...i.ossos||[]]});function Js(n){n={r:[.52,.56,.48],y:.72,hr:.36,h:[.26,.62],barriga:null,perna:.3,bico:"#ffb12e",asa:null,pe:"#f59a23",olho:.075,olhos:[.72,.2,.62],...n};let e=[n.h[0],n.y+n.h[1],0],t=n.hr,i=n.asa||n.corpo,s=[ie([0,n.y,0],n.r,n.corpo,"corpo",{k:.16,gira:[0,0,n.inc||12]}),ie(e,[t,t,t],n.cabeca||n.corpo,"cabeca",{k:.14}),me([n.r[0]*.3,n.y+.2,0],[e[0],e[1]-t*.4,0],.3,t*.6,n.pescCor||n.cabeca||n.corpo,"pescoco",{k:.12}),ie([-.04,n.y+.06,n.r[2]*.96],[.34,.3,.1],i,"asa*",{...De,k:.05,gira:[-12,0,-18]}),me([-.2,n.y,n.r[2]*.95],[-.5,n.y+.04,n.r[2]*.8],.13,.05,n.asaPonta||i,"asa*",{...De,k:.06}),me([-n.r[0]*.75,n.y+.1,0],[-n.r[0]-.3,n.y+.34,0],.2,.1,n.raboCor||i,"rabo",{k:.12})];return n.barriga&&s.push(ie([.1,n.y-.06,0],[n.r[0]*.92,n.r[1]*.88,n.r[2]*.82],n.barriga,"corpo",{k:.05,peso:1.8})),{ossos:[j("raiz",null,[0,0,0]),j("corpo","raiz",[0,n.y,0]),j("pescoco","corpo",[n.r[0]*.3,n.y+.25,0]),j("cabeca","pescoco",[e[0]-.1,e[1]-t*.5,0]),j("asaE","corpo",[.08,n.y+.24,n.r[2]*.85]),j("asaD","corpo",[.08,n.y+.24,-n.r[2]*.85]),j("rabo","corpo",[-n.r[0]*.7,n.y+.1,0]),j("pernaE","raiz",[0,n.perna+.1,.18]),j("pernaD","raiz",[0,n.perna+.1,-.18])],massa:s,cab:e,H:t,o:n,hy:n.y,det:[{t:"olhos",c:e,dir:n.olhos,r:n.olho,iris:n.iris},{t:"bico",c:e,cor:n.bico,r:n.bicoR||[.2,.1,.13],tipo:n.bicoTipo},...n.perna?[{t:"pes",y:n.perna,z:.18,cor:n.pe,x:n.pex||.02}]:[],...n.bochecha===null?[]:[{t:"bochecha",c:e,dir:[.6,-.2,.85],r:t*.15,cor:"#f58a78"}]]}}function la(n){n={y:.95,l:.95,r:[.52,.5],cor:"#4aa3df",barriga:"#eaf6ff",cauda:"deitada",...n};let[e,t]=n.r,i=n.y,s=n.l,r=[ie([.18,i,0],[s*.82,e,t],n.cor,"corpo",{k:.2}),me([-.2,i,0],[-s*.95,i+.1,0],e*.8,e*.34,n.cor,"rabo",{k:.2}),me([-s*.95,i+.1,0],[-s*1.42,i+.26,0],e*.34,.1,n.cor,"rabo2",{k:.12}),ie([.26,i-e*.3,0],[s*.72,e*.76,t*.9],n.barriga,"corpo",{k:.06,peso:1.7,pad:0})];n.cauda==="deitada"?r.push(ie([-s*1.58,i+.3,.24],[.22,.08,.4],n.cor,"rabo2",{...De,k:.1,gira:[0,32,0]})):r.push(ie([-s*1.58,i+.52,0],[.17,.34,.07],n.barbCor||n.cor,"rabo2",{k:.1,gira:[0,0,28]}),ie([-s*1.54,i+.1,0],[.14,.26,.06],n.barbCor||n.cor,"rabo2",{k:.1,gira:[0,0,-30]})),r.push(ie([.3,i-e*.45,t+.12],[.2,.07,.3],n.barbCor||n.cor,"asa*",{...De,k:.1,gira:[22,26,0]}));let a=[j("raiz",null,[0,0,0]),j("corpo","raiz",[0,i,0]),j("cabeca","corpo",[.4,i,0]),j("rabo","corpo",[-.3,i,0]),j("rabo2","rabo",[-s,i+.1,0]),j("asaE","corpo",[.3,i-e*.4,t*.8]),j("asaD","corpo",[.3,i-e*.4,-t*.8])],o=[.18+s*.42,i+.02,0];return{ossos:a,massa:r,cab:o,H:e,hy:i,nada:!0,det:[{t:"olhos",c:o,dir:[.5,.22,.86],r:n.olho||.08},{t:"boca",c:[.18+s*.2,i-e*.18,0],r:[s*.62,e*.7,t*.9],y:-.12,larga:!0,dentinhos:n.dentes},{t:"bochecha",c:o,dir:[.62,-.16,.84],r:.075,cor:"#ff9d95"}]}}function Rh(n){n={y:.72,r:[.4,.5,.42],hr:.46,h:[.1,.92],corpo:"#a87",...n};let e=[n.h[0],n.y+n.h[1],0],t=n.hr,i=n.y,s=[ie([0,i,0],n.r,n.corpo,"corpo",{k:.16}),ie(e,[t*.95,t*.92,t],n.corpo,"cabeca",{k:.12}),ie([.14,i-.03,0],[n.r[0]*.82,n.r[1]*.8,n.r[2]*.76],n.barriga||n.corpo,"corpo",{k:.05,peso:1.7,pad:0}),me([0,i+.25,0],[e[0]-.02,e[1]-t*.5,0],n.r[2]*.72,t*.6,n.corpo,"pescoco",{k:.12}),me([.02,.34,.22],[.06,.14,.26],.2,.15,n.corpo,"pernaT*",{...De,k:.1}),ie([.16,.1,.27],[.25,.1,.14],n.pata||n.corpo,"pernaT*",{...De,k:.06,pad:0}),me([.06,i+.24,n.r[2]*.85],[.24,i-.06,n.r[2]+.16],.12,.1,n.corpo,"braco*",{...De,k:.08}),ie([.28,i-.12,n.r[2]+.17],.115,n.pata||n.corpo,"braco*",{...De,k:.05,pad:0})];return{ossos:[j("raiz",null,[0,0,0]),j("corpo","raiz",[0,.3,0]),j("pescoco","corpo",[0,i+.4,0]),j("cabeca","pescoco",[e[0],e[1]-t*.7,0]),j("pernaTE","raiz",[.02,.4,.22]),j("pernaTD","raiz",[.02,.4,-.22]),j("bracoE","corpo",[.06,i+.26,n.r[2]*.8]),j("bracoD","corpo",[.06,i+.26,-n.r[2]*.8]),j("orelhaE","cabeca",[e[0],e[1],t*.8]),j("orelhaD","cabeca",[e[0],e[1],-t*.8]),j("rabo","corpo",[-.3,.4,0]),j("rabo2","rabo",[-.75,.4,0])],massa:s,cab:e,H:t,hy:i,o:n,det:[{t:"olhos",c:e,dir:n.olhos||[.82,.16,.46],r:n.olho||.08,iris:n.iris},{t:"bochecha",c:e,dir:[.62,-.16,.84],r:t*.14,cor:"#f08a7a"}]}}var rs={leao(){let n=Yt({corpo:"#f2b04c",barriga:"#ffe0a3",focinho:"#fff0cf",raboCor:"#9c4f1f",hr:.43,pesc:[.12,.3],orelhaCor:"#f2b04c",iris:"#8a4b16"}),[e,t]=n.cab,i=n.H,s=[];for(let r=0;r<15;r++){let a=r/15*6.283,o=i*1.06;s.push(ie([e-.16,t+Math.sin(a)*o*.98-.02,Math.cos(a)*o],[.2,.19,.19],r%2?"#a8531f":"#bf6526","cabeca",{k:.05}))}return s.push(ie([e-.24,t-.02,0],[.24,i*1.12,i*1.14],"#b05a22","cabeca",{k:.08}),ie([e-.34,t-.5,0],[.28,.32,.3],"#a8531f","pescoco",{k:.1})),gt(n,s,[],{gesto:"ruge",chao:"savana"})},zebra(){let n=Yt({corpo:"#fdfcf8",focinho:"#3a3a42",pata:"#2f2f36",perna:.56,lx:.68,ly:.4,lz:.38,pesc:[.18,.42],hr:.37,foc:[.28,.2,.22],fd:.5,fy:-.18,orelha:"ponta",rabo:"crina",raboCor:"#2f2f36",pescR:.74,nariz:null,ny:.4}),[e,t]=n.cab;return gt(n,Ch(n,"#26262c",.11),[{t:"narinas",c:n.foc,r:n.focR}],{padrao:"listras",padCor:"#26262c",gesto:"galopa",chao:"savana"})},castor(){let n=Yt({corpo:"#8f5a37",barriga:"#c99a6d",focinho:"#d8ae83",pata:"#5d3a26",perna:.2,gr:.14,lx:.62,ly:.48,lz:.48,hr:.44,pesc:[.05,.16],rabo:"nada",foc:[.24,.2,.28],orelhaCor:"#7a4b2d"});return gt(n,[ie([-1.02,.26,0],[.5,.075,.3],"#4b3226","rabo",{k:.08,gira:[0,0,-8]})],[{t:"dentoes",c:n.foc,r:n.focR,p:1.25}],{gesto:"roi",chao:"rio"})},porcoespinho(){let n=Yt({corpo:"#e3bd92",barriga:"#f6dfc0",focinho:"#f6dfc0",perna:.16,gr:.12,lx:.62,ly:.46,lz:.5,hr:.36,pesc:[.16,.02],foc:[.24,.15,.16],fd:.62,orelhaCor:"#c99a6d",rabo:"nada"});return gt(n,[ie([-.14,.62,0],[.62,.46,.52],"#6b4a38","corpo",{k:.06})],[{t:"espinhos",n:170,cor:["#4c342a","#f3e3c6"]}],{gesto:"arrepia",chao:"mata"})},camelo(){let n=Yt({corpo:"#d9a05b",barriga:"#e8bd83",focinho:"#efcf9f",perna:.66,gr:.13,lx:.7,ly:.38,lz:.36,pesc:[.42,.46],hr:.31,foc:[.24,.17,.19],fd:.6,fy:-.12,pescR:.6,olho:.065,raboCor:"#8a5a2b"});return gt(n,[me([-.05,n.hy+.2,0],[-.05,n.hy+.72,0],.36,.2,"#c98d48","corpo",{k:.16}),ie([-.05,n.hy+.86,0],[.16,.1,.16],"#9c6630","corpo",{k:.08}),ie([n.cab[0]-.06,n.cab[1]+.28,0],[.16,.1,.16],"#9c6630","cabeca",{k:.06})],[],{gesto:"mastiga",chao:"deserto"})},cachorro(){let n=Yt({corpo:"#d98f4e",barriga:"#fff1dc",focinho:"#fff1dc",pata:"#fff1dc",orelha:"caida",orelhaCor:"#8a4f27",rabo:"curto",raboCor:"#fff1dc",iris:"#5a3214",perna:.34});return gt(n,[ie([n.cab[0]+.2,n.cab[1]+.2,0],[.26,.24,.1],"#fff1dc","cabeca",{k:.04,peso:1.3})],[{t:"lingua",c:n.foc,r:n.focR},{t:"coleira",cor:"#e2403b"}],{gesto:"abana",chao:"jardim"})},gato(){let n=Yt({corpo:"#f39a44",barriga:"#fff3e2",focinho:"#fff3e2",pata:"#fff3e2",orelha:"ponta",rabo:"gato",raboCor:"#d8772a",perna:.32,gr:.125,lx:.6,ly:.39,lz:.37,foc:[.15,.14,.22],fd:.5,nariz:"#ee7f8b",narizR:[.03,.035,.05],olho:.085,iris:"#4aa35a"});return gt(n,[],[{t:"bigodes",c:n.foc,r:n.focR}],{padrao:"tigrado",padCor:"#cf6d22",gesto:"abana",chao:"jardim"})},vaca(){let n=Yt({corpo:"#fffaf2",focinho:"#f7b7b0",pata:"#4a3a36",perna:.44,lx:.78,ly:.48,lz:.46,pesc:[.14,.2],hr:.4,foc:[.24,.21,.29],fd:.5,orelha:"lado",raboCor:"#3b3234",nariz:null});return gt(n,[ie([-.1,n.hy-.46,0],[.24,.16,.2],"#f7b7b0","corpo",{k:.06,pad:0})],[{t:"narinas",c:n.foc,r:n.focR},{t:"chifres",c:n.cab,dir:[-.1,1,.55],cor:"#f0dcb4",l:.2},{t:"sino"}],{padrao:"manchas",padCor:"#3b3234",gesto:"mastiga",chao:"fazenda"})},cavalo(){let n=Yt({corpo:"#a9683a",focinho:"#6e4128",pata:"#4a2c1d",perna:.58,lx:.7,ly:.42,lz:.39,pesc:[.24,.44],hr:.36,foc:[.3,.2,.21],fd:.52,fy:-.2,orelha:"ponta",rabo:"crina",raboCor:"#4a2c1d",pescR:.74,nariz:null});return gt(n,[...Ch(n,"#4a2c1d",.13),ie([n.cab[0]+.2,n.cab[1]+.08,0],[.22,.28,.07],"#fff3e2","cabeca",{k:.03,peso:1.4})],[{t:"narinas",c:n.foc,r:n.focR}],{gesto:"galopa",chao:"fazenda"})},porco(){let n=Yt({corpo:"#f8a9b4",barriga:"#fdc6cc",focinho:"#f07f92",pata:"#c96a7a",perna:.28,gr:.15,lx:.7,ly:.52,lz:.52,hr:.44,pesc:[.12,.06],foc:[.14,.17,.2],fd:1.35,orelha:"ponta",orelhaDentro:"#f07f92",rabo:"nada",nariz:null});return gt(n,[],[{t:"narinas",c:n.foc,r:n.focR,grande:!0},{t:"molinha",p:[-.7,n.hy+.16,0],cor:"#f07f92"}],{gesto:"abana",chao:"fazenda"})},ovelha(){let n=Yt({corpo:"#f8f4ea",focinho:"#54474a",pata:"#54474a",perna:.3,gr:.11,lx:.6,ly:.44,lz:.42,hr:.33,pesc:[.24,.12],foc:[.24,.2,.22],fd:.3,orelha:"lado",orelhaCor:"#54474a",rabo:"cotoco",nariz:"#2f2629"}),e=[],t=2.39996;for(let i=0;i<46;i++){let s=1-i/45*1.72,r=Math.sqrt(1-Math.min(1,s*s)),a=i*t;e.push(ie([Math.cos(a)*r*.66-.06,n.hy+.06+s*.46,Math.sin(a)*r*.5],.19,i%3?"#fffdf7":"#f1ebdd","corpo",{k:.035}))}for(let i=0;i<7;i++)e.push(ie([n.cab[0]-.1+i%2*.1,n.cab[1]+.28,(i-3)*.09],.13,"#fffdf7","cabeca",{k:.04}));return e.push(ie([n.cab[0]+.08,n.cab[1]-.03,0],[.29,.3,.28],"#54474a","cabeca",{k:.05,peso:3})),gt(n,e,[{t:"brancoOlho",c:n.cab,dir:[.8,.16,.5],r:.1}],{gesto:"pula",chao:"fazenda",olhoFundo:!0})},coelho(){let n=Yt({corpo:"#f4efe9",barriga:"#ffffff",focinho:"#ffffff",perna:.2,gr:.13,lx:.52,ly:.44,lz:.42,hr:.41,pesc:[.06,.16],foc:[.14,.13,.2],fd:.7,orelha:"nada",rabo:"cotoco",raboCor:"#ffffff",nariz:"#f08a98",narizR:[.035,.035,.055],olho:.085,iris:"#7a3c2c"}),[e,t]=n.cab;return gt(n,[me([e-.08,t+.3,.15],[e-.2,t+1.02,.25],.12,.1,"#f4efe9","orelha*",{...De,k:.05}),me([e+.015,t+.4,.165],[e-.1,t+.98,.255],.065,.055,"#f7b3b8","orelha*",{...De,k:.02,peso:2.4}),ie([-.3,.3,.3],[.3,.28,.17],"#f4efe9","pernaT*",{...De,k:.1})],[{t:"dentoes",c:n.foc,r:n.focR,p:.7}],{gesto:"pula",chao:"jardim"})},elefante(){let n=Yt({corpo:"#8fa6bd",focinho:"#8fa6bd",pata:"#7b91a8",perna:.4,gr:.22,lx:.76,ly:.58,lz:.54,hr:.5,pesc:[.12,.16],foc:[.16,.18,.2],fd:.2,fy:-.12,orelha:"nada",rabo:"fino",raboCor:"#566b80",nariz:null,olho:.07}),[e,t]=n.cab,i=[[e+.42,t-.1],[e+.74,t-.36],[e+.84,t-.72],[e+1.02,t-.96]],s=[ie([e-.12,t+.02,.66],[.12,.5,.46],"#8fa6bd","orelha*",{...De,k:.06,gira:[0,24,0]}),ie([e-.055,t+.02,.68],[.09,.37,.34],"#e9b3b8","orelha*",{...De,k:.02,peso:2.2,gira:[0,24,0]})];for(let r=0;r<3;r++)s.push(me([...i[r],0],[...i[r+1],0],.19-r*.035,.155-r*.035,"#8fa6bd","tromba"+(r+1),{k:.06}));return gt(n,s,[{t:"presas",c:[e+.36,t-.3,.2]}],{ossos:[j("tromba1","cabeca",[...i[0],0]),j("tromba2","tromba1",[...i[1],0]),j("tromba3","tromba2",[...i[2],0])],gesto:"tromba",chao:"savana",semBoca:!0})},girafa(){let n=Yt({corpo:"#f7c65d",focinho:"#ffe7ae",pata:"#8a5326",perna:.62,gr:.12,lx:.52,ly:.36,lz:.33,pesc:[.2,1.12],hr:.3,foc:[.24,.16,.18],fd:.6,fy:-.14,orelha:"lado",rabo:"fino",raboCor:"#8a5326",pescR:.62,olho:.065}),[e,t]=n.cab;return gt(n,Ch(n,"#a8622c",.07),[{t:"chifrinhos",c:n.cab}],{padrao:"girafa",padCor:"#b8692c",gesto:"mastiga",chao:"savana"})},macaco(){let n=Rh({corpo:"#8a5534",barriga:"#e9bd8e",pata:"#e9bd8e",y:.7,iris:"#4a2814"}),[e,t]=n.cab;return gt(n,[ie([e+.2,t+.06,.16],[.24,.25,.2],"#f1cda2","cabeca",{...De,k:.06,peso:1.8}),ie([e+.3,t-.2,0],[.26,.2,.3],"#f1cda2","cabeca",{k:.08,peso:1.8}),ie([e-.04,t+.04,.5],[.1,.2,.17],"#8a5534","orelha*",{...De,k:.05}),ie([e+.02,t+.04,.52],[.07,.12,.11],"#f1cda2","orelha*",{...De,k:.02,peso:2.4}),me([-.3,.4,0],[-.72,.3,0],.075,.07,"#8a5534","rabo"),me([-.72,.3,0],[-.98,.72,0],.07,.065,"#8a5534","rabo2"),me([-.98,.72,0],[-.78,.98,0],.065,.06,"#8a5534","rabo2")],[{t:"narinas",c:[e+.3,t-.14,0],r:[.26,.2,.3],mini:!0},{t:"boca",c:[e+.3,t-.2,0],r:[.26,.2,.3],y:-.2},{t:"banana"}],{gesto:"acena",chao:"mata",giro:-.95})},tigre(){let n=Yt({corpo:"#f58a32",barriga:"#fff5e6",focinho:"#fff5e6",pata:"#fff5e6",orelhaCor:"#f58a32",rabo:"gato",raboCor:"#f58a32",iris:"#b98a1a",nariz:"#e8707c"});return gt(n,[ie([n.cab[0]+.1,n.cab[1]-.12,.3],[.2,.18,.16],"#fff5e6","cabeca",{...De,k:.04,pad:0})],[{t:"bigodes",c:n.foc,r:n.focR}],{padrao:"tigre",padCor:"#2b2224",gesto:"ruge",chao:"mata"})},urso(){let n=Yt({corpo:"#7a4a2e",barriga:"#8f5a3a",focinho:"#d9ab7c",perna:.32,gr:.2,lx:.74,ly:.58,lz:.55,hr:.48,foc:[.24,.19,.24],rabo:"cotoco",orelhaDentro:"#c98f63"});return gt(n,[],[],{gesto:"danca",chao:"mata"})},jacare(){let n="#57b35a",e="#3c8f49",t=[.72,.56,0],i=[ie([-.1,.42,0],[.72,.3,.4],n,"corpo",{k:.16}),ie([-.05,.32,0],[.66,.22,.33],"#e8efb0","corpo",{k:.05,peso:1.6}),ie(t,[.34,.28,.34],n,"cabeca",{k:.14}),me([.8,.52,0],[1.5,.47,0],.25,.2,n,"cabeca",{k:.1}),me([.8,.33,0],[1.42,.3,0],.2,.16,"#e8efb0","queixo",{k:.03}),ie([.76,.84,.17],.15,n,"cabeca",{...De,k:.06}),me([-.6,.42,0],[-1.15,.3,0],.28,.17,n,"rabo",{k:.14}),me([-1.15,.3,0],[-1.75,.3,0],.17,.04,n,"rabo2",{k:.1})];for(let[s,r]of[[.32,"F"],[-.48,"T"]])i.push(me([s,.34,.34],[s+.08,.12,.48],.14,.11,n,"perna"+r+"*",{...De,k:.08}),ie([s+.15,.07,.5],[.17,.07,.13],e,"perna"+r+"*",{...De,k:.05}));return{ossos:[j("raiz",null,[0,0,0]),j("corpo","raiz",[0,.4,0]),j("cabeca","corpo",[.55,.5,0]),j("queixo","cabeca",[.72,.36,0]),j("rabo","corpo",[-.6,.42,0]),j("rabo2","rabo",[-1.15,.3,0]),...["F","T"].flatMap(s=>[1,-1].map(r=>j("perna"+s+(r>0?"E":"D"),"raiz",[s==="F"?.32:-.48,.36,r*.34])))],massa:i,cab:t,H:.34,hy:.42,det:[{t:"olhos",c:[.76,.84,0],z:.17,dir:[.86,.12,.34],r:.085,iris:"#c9a21a",base:!0},{t:"narinas",c:[1.5,.47,0],r:[.2,.2,.2],cima:!0},{t:"dentes",n:7},{t:"cristas",cor:e},{t:"bochecha",c:t,dir:[.4,-.05,.95],r:.07,cor:"#f59a86"}],gesto:"bocao",chao:"rio",tomba:-10}},tartaruga(){let n="#8ccf6a",e=[.86,.72,0],t=[ie([0,.52,0],[.66,.42,.58],"#a8713f","corpo",{k:.03}),ie([0,.36,0],[.74,.15,.66],"#e2bd78","corpo",{k:.06}),ie(e,[.3,.29,.29],n,"cabeca",{k:.1}),me([.5,.42,0],[.8,.62,0],.19,.2,n,"pescoco",{k:.08}),me([-.66,.3,0],[-.86,.26,0],.09,.03,n,"rabo",{k:.05})];for(let[i,s]of[[.42,"F"],[-.42,"T"]])t.push(me([i,.28,.42],[i+.06,.12,.5],.17,.15,n,"perna"+s+"*",{...De,k:.05}));return{ossos:[j("raiz",null,[0,0,0]),j("corpo","raiz",[0,.3,0]),j("pescoco","corpo",[.5,.42,0]),j("cabeca","pescoco",[.78,.6,0]),j("rabo","corpo",[-.66,.3,0]),...["F","T"].flatMap(i=>[1,-1].map(s=>j("perna"+i+(s>0?"E":"D"),"raiz",[i==="F"?.42:-.42,.34,s*.42])))],massa:t,cab:e,H:.3,hy:.5,det:[{t:"olhos",c:e,dir:[.76,.3,.58],r:.07},{t:"boca",c:e,r:[.3,.29,.29],y:-.28},{t:"bochecha",c:e,dir:[.6,-.12,.8],r:.05,cor:"#f59a86"}],padrao:"casco",padCor:"#6f4522",gesto:"casco",chao:"jardim"}},cobra(){let n="#5cc36a",e=[],t=[];for(let r=0;r<=26;r++){let a=r/26*10.2,o=.72-r*.017;t.push([Math.cos(a)*o-.1,.17+r*.019,Math.sin(a)*o])}for(let r=0;r<26;r++)e.push(me(t[r],t[r+1],.1+Math.min(1,r/7)*.08,.1+Math.min(1,(r+1)/7)*.08,n,"corpo",{k:.02}));let i=t[26];e.push(me(i,[.18,.92,.1],.18,.16,n,"pescoco",{k:.05}),me([.18,.92,.1],[.26,1.26,0],.16,.16,n,"cabeca",{k:.05}),ie([.38,1.42,0],[.33,.25,.28],n,"cabeca",{k:.08}),ie([.34,1.27,0],[.24,.12,.2],"#f3f0b0","cabeca",{k:.05,peso:1.4,pad:0}));let s=[.38,1.42,0];return{ossos:[j("raiz",null,[0,0,0]),j("corpo","raiz",[0,.1,0]),j("pescoco","corpo",i),j("cabeca","pescoco",[.2,.95,.05])],massa:e,cab:s,H:.28,hy:.5,det:[{t:"olhos",c:s,dir:[.62,.42,.66],r:.075,iris:"#b98a1a"},{t:"boca",c:s,r:[.33,.25,.28],y:-.2,larga:!0},{t:"linguinha",p:[.7,1.36,0]},{t:"bochecha",c:s,dir:[.6,-.1,.8],r:.045,cor:"#f59a86"}],padrao:"aneis",padCor:"#2f8f56",gesto:"ondula",chao:"mata"}},sapo(){let n="#6cc94f",e=[.24,.72,0];return{ossos:[j("raiz",null,[0,0,0]),j("corpo","raiz",[0,.2,0]),j("cabeca","corpo",[.05,.55,0]),j("pernaTE","corpo",[-.3,.3,.4]),j("pernaTD","corpo",[-.3,.3,-.4]),j("pernaFE","corpo",[.3,.35,.34]),j("pernaFD","corpo",[.3,.35,-.34])],massa:[ie([-.05,.46,0],[.6,.42,.52],n,"corpo",{k:.16,gira:[0,0,16]}),ie([.18,.42,0],[.42,.34,.42],"#f3f6c4","corpo",{k:.05,peso:1.5,pad:0}),ie(e,[.42,.3,.5],n,"cabeca",{k:.14}),ie([.32,1,.27],.18,n,"cabeca",{...De,k:.06}),ie([-.36,.3,.5],[.36,.24,.18],n,"pernaT*",{...De,k:.08,gira:[0,0,24]}),me([-.55,.14,.54],[-.1,.08,.68],.1,.09,n,"pernaT*",{...De,k:.06}),ie([.02,.055,.7],[.2,.055,.13],"#4fae3a","pernaT*",{...De,k:.04}),me([.32,.4,.36],[.46,.1,.42],.1,.085,n,"pernaF*",{...De,k:.06}),ie([.55,.055,.44],[.16,.055,.12],"#4fae3a","pernaF*",{...De,k:.04})],cab:e,H:.4,hy:.46,det:[{t:"olhos",c:[.32,1,0],z:.27,dir:[.9,.12,.3],r:.11,iris:"#d8a01c",base:!0},{t:"boca",c:e,r:[.42,.3,.5],y:-.12,larga:!0},{t:"bochecha",c:e,dir:[.55,-.2,.9],r:.075,cor:"#f7a08c"}],padrao:"pintas",padCor:"#47a838",gesto:"pula",chao:"lagoa"}},peixe(){let n=la({y:.9,l:.72,r:[.5,.36],cor:"#ff8a3c",barriga:"#ffb36b",barbCor:"#ffc93f",cauda:"pe",olho:.1});return gt(n,[ie([.05,1.4,0],[.32,.2,.06],"#ffc93f","corpo",{k:.08,gira:[0,0,-14]})],[],{padrao:"faixas",padCor:"#fffaf0",gesto:"nada",chao:"mar"})},baleia(){let n=la({y:.82,l:1.08,r:[.66,.66],cor:"#4a8fd4",barriga:"#e6f3fd",olho:.08});return gt(n,[],[{t:"pregas"}],{gesto:"esguicha",chao:"mar"})},tubarao(){let n=la({y:.92,l:1.08,r:[.48,.46],cor:"#7d93a8",barriga:"#f4f8fb",cauda:"pe",dentes:"muitos"});return gt(n,[me([.1,1.3,0],[-.18,1.82,0],.2,.04,"#7d93a8","corpo",{k:.1}),me([1,.96,0],[1.24,.98,0],.28,.12,"#7d93a8","corpo",{k:.14})],[{t:"guelras"}],{gesto:"nada",chao:"mar"})},golfinho(){let n=la({y:.95,l:.98,r:[.42,.4],cor:"#6fa9d8",barriga:"#f2f9ff"});return gt(n,[me([.92,.9,0],[1.34,.84,0],.16,.1,"#6fa9d8","corpo",{k:.08}),me([.02,1.28,0],[-.22,1.62,0],.16,.04,"#6fa9d8","corpo",{k:.1})],[],{gesto:"salta",chao:"mar"})},polvo(){let n="#e0578c",e=[ie([0,1.16,0],[.52,.58,.52],n,"cabeca",{k:.14}),ie([0,.72,0],[.42,.3,.42],n,"corpo",{k:.12})],t=[j("raiz",null,[0,0,0]),j("corpo","raiz",[0,.6,0]),j("cabeca","corpo",[0,.8,0])];for(let i=0;i<8;i++){let s=(i+.5)/8*6.283,r=[Math.cos(s),Math.sin(s)],a=(o,l)=>[r[0]*o,l,r[1]*o];t.push(j("tent"+i,"corpo",a(.3,.55)),j("tentb"+i,"tent"+i,a(.62,.22))),e.push(me(a(.28,.6),a(.62,.22),.15,.125,n,"tent"+i,{k:.05}),me(a(.62,.22),a(.98,.13),.125,.09,n,"tentb"+i,{k:.05}),me(a(.98,.13),[r[0]*1.14-r[1]*.06,.32,r[1]*1.14+r[0]*.06],.09,.05,"#f07fab","tentb"+i,{k:.05}))}return{ossos:t,massa:e,cab:[0,1.08,0],H:.52,hy:.9,det:[{t:"olhos",c:[0,1.08,0],dir:[.86,.05,.42],r:.105},{t:"boca",c:[0,1,0],r:[.5,.5,.5],y:-.32},{t:"bochecha",c:[0,1.05,0],dir:[.66,-.22,.74],r:.075,cor:"#ffb3a6"}],padrao:"pintas",padCor:"#c43f78",gesto:"tentaculos",chao:"mar",giro:-1.05}},pinguim(){let n=Js({corpo:"#2f3a4c",barriga:"#ffffff",r:[.44,.6,.46],y:.74,h:[.06,.74],hr:.38,inc:0,perna:.16,bicoR:[.16,.07,.1],pex:.1}),[e,t]=n.cab;return gt(n,[ie([e+.15,t-.02,.16],[.24,.26,.19],"#ffffff","cabeca",{...De,k:.04,peso:1.8})],[],{gesto:"bamboleia",chao:"gelo",giro:-.95})},galinha(){let n=Js({corpo:"#fffaf0",asa:"#f3e4cc",r:[.56,.54,.5],y:.76,bicoR:[.17,.09,.1]});return gt(n,[],[{t:"crista",cor:"#e23b34"}],{gesto:"cisca",chao:"fazenda"})},pato(){let n=Js({corpo:"#ffd84a",asa:"#f7c12e",r:[.58,.48,.46],y:.62,h:[.36,.58],hr:.36,perna:.2,bicoTipo:"chato",bicoR:[.22,.085,.19],bico:"#ff9527"});return gt(n,[],[],{gesto:"abana",chao:"lagoa"})},coruja(){let n=Js({corpo:"#9a6a43",barriga:"#ecd2a6",asa:"#7b5030",r:[.5,.6,.48],y:.72,h:[.08,.72],hr:.46,inc:0,perna:.14,bicoR:[.12,.09,.07],olho:.13,olhos:[.86,.08,.44],iris:"#f2a81d",pex:.12,bochecha:null}),[e,t]=n.cab;return gt(n,[ie([e+.2,t+.03,.2],[.2,.25,.22],"#f4e2c0","cabeca",{...De,k:.03,peso:1.8,pad:0}),me([e-.05,t+.34,.26],[e-.1,t+.66,.38],.13,.04,"#7b5030","cabeca",{...De,k:.06})],[],{padrao:"penas",padCor:"#c08f5c",gesto:"gira",chao:"noite",giro:-1})},papagaio(){let n=Js({corpo:"#3fb54a",cabeca:"#4fc65a",barriga:"#8fdc5e",asa:"#2c8fd0",asaPonta:"#e23b34",raboCor:"#e23b34",r:[.42,.52,.42],y:.78,h:[.14,.68],hr:.37,perna:.24,bicoTipo:"gancho",bicoR:[.2,.17,.13],bico:"#4a4650",pe:"#6d6a72"}),[e,t]=n.cab;return gt(n,[ie([e+.16,t+.02,.16],[.21,.2,.18],"#fffdf3","cabeca",{...De,k:.03,peso:1.7}),me([-.5,.8,0],[-.92,.34,0],.16,.07,"#e23b34","rabo",{k:.08}),ie([e-.02,t+.3,0],[.2,.14,.16],"#ffd23c","cabeca",{k:.05})],[],{gesto:"voa",chao:"mata",giro:-.8})},flamingo(){let n="#ff8fa8",e={ossos:[j("raiz",null,[0,0,0]),j("corpo","raiz",[0,.95,0]),j("pescoco","corpo",[.36,1.16,0]),j("cabeca","pescoco",[.52,1.9,0]),j("asaE","corpo",[.05,1.3,.3]),j("asaD","corpo",[.05,1.3,-.3]),j("rabo","corpo",[-.45,1.2,0]),j("pernaE","raiz",[0,.9,.12]),j("pernaD","raiz",[0,.9,-.12])]},t=[.66,2.06,0];return{...e,massa:[ie([-.04,1.16,0],[.52,.36,.34],n,"corpo",{k:.14}),ie([-.1,1.2,.3],[.36,.24,.1],"#ff6f91","asa*",{...De,k:.05}),me([-.45,1.2,0],[-.72,1.32,0],.16,.06,"#ff6f91","rabo"),me([.34,1.2,0],[.62,1.36,0],.17,.12,n,"pescoco"),me([.62,1.36,0],[.4,1.76,0],.12,.11,n,"pescoco"),me([.4,1.76,0],[.6,2.04,0],.11,.12,n,"cabeca"),ie(t,[.23,.21,.21],n,"cabeca",{k:.08})],cab:t,H:.21,hy:1.1,det:[{t:"olhos",c:t,dir:[.62,.3,.7],r:.055},{t:"bico",c:t,cor:"#fff1e6",tipo:"flamingo",r:[.17,.09,.09]},{t:"pes",y:.92,z:.12,cor:"#f4617f",x:0,fina:!0,dobra:!0},{t:"bochecha",c:t,dir:[.5,-.2,.9],r:.035,cor:"#ff5d7e"}],gesto:"voa",chao:"lagoa"}},borboleta(){return Ih({corpo:"#5b4a8c",cabeca:"#6f5ca6",l:.5,r:.16,y:.95,asas:"borboleta",chao:"jardim",gesto:"voa"})},abelha(){return Ih({corpo:"#ffcb2e",cabeca:"#ffcb2e",l:.52,r:.36,y:.95,asas:"vidro",padrao:"listrasX",padCor:"#3a2c24",chao:"jardim",gesto:"voa",ferrao:!0})},joaninha(){let n=[.62,.4,0],e=[ie([-.02,.44,0],[.6,.42,.54],"#e5352f","corpo",{k:.03}),ie(n,[.27,.27,.3],"#2c2830","cabeca",{k:.06,pad:0}),ie([0,.24,0],[.54,.16,.48],"#2c2830","corpo",{k:.03,pad:0})],t=[j("raiz",null,[0,0,0]),j("corpo","raiz",[0,.3,0]),j("cabeca","corpo",[.45,.4,0])];return md(e,t,3,"#2c2830",{x:.32,dx:-.3,z:.42,y:.26,l:.3,r:.055}),{ossos:t,massa:e,cab:n,H:.28,hy:.44,det:[{t:"olhos",c:n,dir:[.8,.25,.52],r:.085,branco:!0},{t:"boca",c:n,r:[.27,.27,.3],y:-.3,cor:"#ff8d86"},{t:"antenas",c:n,cor:"#2c2830"}],padrao:"joaninha",padCor:"#2c2830",gesto:"danca",chao:"jardim"}},aranha(){let n="#6b4c9a",e=[.42,.68,0],t=[ie([-.36,.74,0],[.5,.46,.46],n,"corpo",{k:.08}),ie(e,[.36,.33,.36],"#7d5cb0","cabeca",{k:.08})],i=[j("raiz",null,[0,0,0]),j("corpo","raiz",[0,.6,0]),j("cabeca","corpo",[.2,.65,0])];for(let s=0;s<4;s++){let r=.4-s*.22,a=.5-s*.34;for(let o of[1,-1])i.push(j("pata"+s+(o>0?"E":"D"),"corpo",[r,.62,o*.25]));t.push(me([r,.62,.22],[r+a*.6,1.02,.66],.075,.07,"#543a7d","pata"+s+"*",{...De,k:.04}),me([r+a*.6,1.02,.66],[r+a*1.15,.06,1.02],.07,.05,"#543a7d","pata"+s+"*",{...De,k:.04}))}return{ossos:i,massa:t,cab:e,H:.34,hy:.7,det:[{t:"olhos",c:e,dir:[.86,.1,.36],r:.1},{t:"olhos",c:e,dir:[.62,.66,.42],r:.05},{t:"boca",c:e,r:[.36,.33,.36],y:-.34},{t:"bochecha",c:e,dir:[.6,-.2,.78],r:.055,cor:"#f59ab0"}],padrao:"pintas",padCor:"#9f7fd0",gesto:"danca",chao:"teia",giro:-.95}},caranguejo(){let n="#e8512f",e=[ie([0,.52,0],[.42,.32,.62],n,"corpo",{k:.1}),ie([.08,.42,0],[.36,.2,.52],"#ffb08a","corpo",{k:.04,peso:1.4,pad:0}),me([.18,.74,.2],[.24,1.02,.22],.06,.055,n,"olho*",{...De,k:.04}),me([.12,.5,.56],[.24,.6,1],.1,.1,n,"braco*",{...De,k:.05}),me([.24,.6,1],[.28,.92,1.12],.1,.19,n,"garra*",{...De,k:.05}),me([.28,.98,1.12],[.3,1.34,.98],.19,.05,n,"garra*",{...De,k:.04}),me([.28,1,1.2],[.3,1.34,1.3],.14,.045,"#c93f22","garra*",{...De,k:.03})],t=[j("raiz",null,[0,0,0]),j("corpo","raiz",[0,.4,0]),j("cabeca","corpo",[0,.5,0]),j("olhoE","corpo",[.18,.74,.2]),j("olhoD","corpo",[.18,.74,-.2]),j("bracoE","corpo",[.12,.5,.56]),j("bracoD","corpo",[.12,.5,-.56]),j("garraE","bracoE",[.24,.6,1]),j("garraD","bracoD",[.24,.6,-1])];return md(e,t,3,"#c93f22",{x:.08,dx:-.2,z:.5,y:.4,l:.5,r:.06}),{ossos:t,massa:e,cab:[.1,.52,0],H:.4,hy:.5,det:[{t:"olhos",c:[.24,1.06,0],z:.22,solto:["olhoE","olhoD"],dir:[1,.1,.1],r:.1,base:!0,bola:!0},{t:"boca",c:[.05,.5,0],r:[.42,.32,.5],y:-.05},{t:"bochecha",c:[.05,.5,0],dir:[.8,-.02,.72],r:.065,cor:"#ff9f8a"}],gesto:"garras",chao:"praia",giro:-1.32}},rinoceronte(){let n=Yt({corpo:"#9a9aa8",barriga:"#adadba",focinho:"#a8a8b6",pata:"#7d7d8c",perna:.32,gr:.19,lx:.78,ly:.54,lz:.52,hr:.42,pesc:[.2,-.02],foc:[.34,.26,.26],fd:.6,fy:-.1,orelha:"ponta",orelhaDentro:"#e2b3b8",rabo:"fino",raboCor:"#6b6b78",nariz:null});return gt(n,[],[{t:"narinas",c:n.foc,r:n.focR},{t:"chifreNariz",c:n.foc}],{gesto:"galopa",chao:"savana"})},onca(){let n=Yt({corpo:"#f4b545",barriga:"#fff3dc",focinho:"#fff3dc",pata:"#fbdc9a",rabo:"gato",raboCor:"#f4b545",iris:"#5d8f3a",nariz:"#d9707a"});return gt(n,[],[{t:"bigodes",c:n.foc,r:n.focR}],{padrao:"rosetas",padCor:"#3a2a22",gesto:"ruge",chao:"mata"})},canguru(){let n=Rh({corpo:"#c98550",barriga:"#f3d3a6",pata:"#8f5a33",y:.82,r:[.42,.56,.4],hr:.36,h:[.24,.92],olho:.07,olhos:[.7,.22,.62]}),[e,t]=n.cab;return gt(n,[ie([e+.32,t-.1,0],[.27,.18,.19],"#e9b983","cabeca",{k:.08}),me([e-.1,t+.24,.16],[e-.2,t+.82,.28],.12,.07,"#c98550","orelha*",{...De,k:.05}),me([e-.02,t+.34,.175],[e-.12,t+.76,.275],.06,.04,"#f7bcae","orelha*",{...De,k:.02,peso:2.4}),me([-.26,.46,0],[-.76,.2,0],.22,.15,"#c98550","rabo",{k:.12}),me([-.76,.2,0],[-1.3,.16,0],.15,.08,"#c98550","rabo2",{k:.08}),ie([-.06,.34,.3],[.32,.28,.18],"#c98550","pernaT*",{...De,k:.08}),me([-.05,.1,.32],[.46,.08,.32],.1,.09,"#8f5a33","pernaT*",{...De,k:.06}),ie([.36,.62,0],[.13,.24,.27],"#dba878","corpo",{k:.05,peso:1.6}),ie([.44,.96,0],[.17,.17,.17],"#c98550","corpo",{k:.03,peso:3}),ie([.58,.92,0],[.09,.07,.08],"#e9b983","corpo",{k:.03,peso:3}),me([.4,1.08,.08],[.38,1.27,.13],.045,.025,"#c98550","corpo",{...De,k:.02})],[{t:"nariz",c:[e+.32,t-.1,0],dir:[1,.5,0],r:[.05,.05,.075],cor:"#33272a"},{t:"boca",c:[e+.32,t-.1,0],r:[.27,.18,.19],y:-.3},{t:"olhos",c:[.44,.96,0],osso:"corpo",dir:[.78,.25,.56],r:.035},{t:"nariz",c:[.58,.92,0],osso:"corpo",dir:[1,.3,0],r:[.02,.02,.03],cor:"#33272a"}],{gesto:"pula",chao:"deserto"})},dinossauro(){let n="#5fb884",e=Rh({corpo:n,barriga:"#f6f0b8",pata:"#4a9c6c",y:.82,r:[.5,.56,.44],hr:.48,h:[.3,.92],olho:.09,olhos:[.6,.36,.7],iris:"#c9861a"}),[t,i]=e.cab;return gt(e,[ie([t+.34,i-.1,0],[.4,.27,.34],n,"cabeca",{k:.12}),me([-.3,.6,0],[-.92,.3,0],.34,.2,n,"rabo",{k:.16}),me([-.92,.3,0],[-1.55,.28,0],.2,.05,n,"rabo2",{k:.1}),ie([-.02,.4,.3],[.3,.34,.2],n,"pernaT*",{...De,k:.08})],[{t:"narinas",c:[t+.4,i-.06,0],r:[.36,.26,.3],cima:!0},{t:"boca",c:[t+.3,i-.14,0],r:[.44,.25,.34],y:-.18,larga:!0,dentinhos:!0},{t:"placas",cor:"#f29a3a"}],{gesto:"ruge",chao:"vulcao",padrao:"pintas",padCor:"#4a9c6c"})},serpente(){let n="#2fae8f",e=[],t=[.86,1.62,0],i=(s,r,a)=>{let o=null;for(let l=0;l<=8;l++){let c=Math.PI*l/8,u=[s+Math.cos(c)*r,Math.sin(c)*r*1.3-.06,0];o&&e.push(me(o,u,.2,.2,n,a,{k:.02})),o=u}};return i(-.12,.34,"corpo"),i(-.98,.28,"rabo"),e.push(me([.5,-.05,0],[.52,.8,0],.26,.2,n,"pescoco",{k:.06}),me([.52,.8,0],[.7,1.46,0],.2,.19,n,"pescoco2",{k:.06}),ie(t,[.34,.28,.28],n,"cabeca",{k:.08}),ie([1.16,1.54,0],[.22,.17,.2],"#8be0bf","cabeca",{k:.08}),me([.62,.1,0],[.64,.8,0],.16,.12,"#d9f5b8","pescoco",{k:.04,peso:1.3,pad:0}),me([-1.5,-.05,0],[-1.72,.5,0],.16,.08,n,"rabo2",{k:.06}),ie([-1.76,.66,.13],[.07,.19,.14],"#f29a3a","rabo2",{...De,k:.05,gira:[34,0,0]})),{ossos:[j("raiz",null,[0,0,0]),j("corpo","raiz",[0,0,0]),j("pescoco","raiz",[.5,0,0]),j("pescoco2","pescoco",[.52,.8,0]),j("cabeca","pescoco2",[.72,1.46,0]),j("rabo","raiz",[-.98,0,0]),j("rabo2","raiz",[-1.5,0,0])],massa:e,cab:t,H:.28,hy:.8,det:[{t:"olhos",c:t,dir:[.66,.36,.6],r:.08,iris:"#e0a21c"},{t:"narinas",c:[1.2,1.56,0],r:[.2,.16,.18]},{t:"boca",c:[1.12,1.52,0],r:[.26,.17,.2],y:-.25},{t:"chifrinhos",c:t},{t:"nadadeiras",cor:"#f29a3a"},{t:"bochecha",c:t,dir:[.55,-.1,.85],r:.045,cor:"#f59a86"}],padrao:"escamas",padCor:"#1f8f78",gesto:"ondula",chao:"marAlto"}}};function Ch(n,e,t){let i=[],[s,r]=n.cab,a=[n.o.lx*.42,n.hy+n.o.ly*.85],o=[s-n.H*.75,r+n.H*.62],l=Math.max(5,Math.round(Math.hypot(o[0]-a[0],o[1]-a[1])/(t*1.05)));for(let c=0;c<=l;c++){let u=c/l;i.push(ie([a[0]+(o[0]-a[0])*u-.03,a[1]+(o[1]-a[1])*u+Math.sin(u*3.14)*.03,0],[t*1.05,t*1.25,t*.72],e,u>.8?"cabeca":"pescoco",{k:.03,pad:0,peso:2.2}))}return i.push(ie([s+n.H*.1,r+n.H*.92,0],[t*1.5,t,t*.9],e,"cabeca",{k:.04,pad:0,peso:2.2})),i}function md(n,e,t,i,s){for(let r=0;r<t;r++){let a=s.x+s.dx*r;for(let o of[1,-1])e.push(j("pata"+r+(o>0?"E":"D"),"corpo",[a,s.y,o*s.z]));n.push(me([a,s.y,s.z*.9],[a+(1-r)*.1,s.y+.04,s.z+s.l*.55],s.r*1.15,s.r,i,"pata"+r+"*",{...De,k:.03,pad:0}),me([a+(1-r)*.1,s.y+.04,s.z+s.l*.55],[a+(1-r)*.2,.05,s.z+s.l*.85],s.r,s.r*.8,i,"pata"+r+"*",{...De,k:.03,pad:0}))}}function Ih(n){let e=n.y,t=[n.l*.75+.16,e+.16,0],i=n.asas==="borboleta"?.27:.34,s=[ie([-.08,e,0],[n.l,n.r,n.r],n.corpo,"corpo",{k:.06,gira:[0,0,14]}),ie(t,[i,i*.96,i],n.cabeca,"cabeca",{k:.08,pad:0})],r=[j("raiz",null,[0,0,0]),j("corpo","raiz",[0,e,0]),j("cabeca","corpo",[t[0]-.2,t[1],0]),j("asaE","corpo",[.05,e+n.r*.8,.06]),j("asaD","corpo",[.05,e+n.r*.8,-.06])];for(let a=0;a<3;a++){let o=.22-a*.2;for(let l of[1,-1])r.push(j("pata"+a+(l>0?"E":"D"),"corpo",[o,e-n.r*.6,l*.1]));s.push(me([o,e-n.r*.7,.1],[o+.04,e-n.r-.22,.2],.045,.035,"#3a2c3a","pata"+a+"*",{...De,k:.02,pad:0}))}return{ossos:r,massa:s,cab:t,H:i,hy:e,voa:!0,det:[{t:"olhos",c:t,dir:[.78,.14,.56],r:i*.3,branco:!1},{t:"boca",c:t,r:[i,i,i],y:-.34},{t:"bochecha",c:t,dir:[.6,-.22,.8],r:i*.17,cor:"#f58a78"},{t:"antenas",c:t,cor:"#3a2c3a"},{t:n.asas==="borboleta"?"asasBorboleta":"asasVidro",y:e+n.r*.75},...n.ferrao?[{t:"ferrao",p:[-n.l-.02,e-.13,0]}]:[]],padrao:n.padrao,padCor:n.padCor,gesto:n.gesto,chao:n.chao}}function gd(n,e=1){let t=u=>(n[u]||0)>0,i=e,s=()=>(i=(i*16807+11)%2147483647,i/2147483647),r=t("verde")?"#6cc05a":t("preto")?"#f8f6f0":["#5aa9e6","#f29a5a","#b07fd6","#e8798f","#58bfa8","#d9a05b"][Math.floor(s()*6)],a="#fff3dd",o=t("listras")?"tigre":t("pintas")?"pintas":t("preto")?"manchas":null,l=t("preto")?"#2f2f36":"#5a3d36",c;return t("rasteja")&&!t("quatro")?c={...rs.cobra(),padrao:o||"aneis"}:t("penas")||t("bico")?c={...Js({corpo:r,barriga:a,perna:t("pescoco")?.5:.28}),gesto:t("voa")?"voa":"danca"}:t("muitas")?c=t("voa")?Ih({corpo:r,cabeca:r,l:.5,r:.3,y:.95,asas:"vidro",gesto:"voa"}):{...rs.joaninha()}:t("agua")&&!t("quatro")?c={...la({cor:r,barriga:a,cauda:t("grande")?"deitada":"pe"}),gesto:"nada",chao:"mar"}:c={...Yt({corpo:r,barriga:o?null:a,focinho:a,perna:t("grande")?.5:.3,pesc:t("pescoco")?[.2,.9]:[.12,.22],orelha:t("orelhao")?"caida":s()>.5?"ponta":"redonda",rabo:s()>.5?"gato":"curto"}),gesto:t("pula")?"pula":"danca"},c={...c,massa:c.massa.map(u=>({...u})),det:[...c.det]},o&&!c.padrao&&Object.assign(c,{padrao:o,padCor:l}),t("chifre")&&c.det.push({t:"chifres",c:c.cab,dir:[-.1,1,.55],cor:"#f0dcb4",l:.24}),t("espinhos")&&c.det.push({t:"espinhos",n:90,cor:["#4c342a","#f3e3c6"]}),c.chao||=t("gelo")?"gelo":t("agua")?"lagoa":t("fazenda")?"fazenda":"jardim",c}function _d(n){let e=new Float32Array(n,0,6),t=e[0],i=e[1],s=24,r=(g,p)=>{let v=new g(n,s,p);return s+=v.byteLength,v},a=r(Uint16Array,t*3),o=r(Uint16Array,i),l=r(Int8Array,t*3),c=r(Uint8Array,t*3),u=r(Uint8Array,t),d=r(Uint8Array,t*4),h=r(Uint8Array,t*4),f=new Float32Array(t*3),m=new Float32Array(t*3),_=new Float32Array(t*4);for(let g=0;g<t*3;g++)f[g]=a[g]/65535*e[5]+e[2+g%3],m[g]=(c[g]/255)**2;for(let g=0;g<t;g++){let p=h[g*4]+h[g*4+1]+h[g*4+2]+h[g*4+3]||1;for(let v=0;v<4;v++)_[g*4+v]=h[g*4+v]/p}return{pos:f,nor:Float32Array.from(l,g=>g/127),cor:m,pad:Float32Array.from(u,g=>g/255),si:Uint16Array.from(d),sw:_,tri:o}}var _i=n=>new I(...n),zx=n=>new Ye(n),Cc=new jn(1,24,18),kx=new jn(1,14,10),tn=(n,e=.45,t={})=>new bt({color:n,roughness:e,metalness:0,...t}),Hx={listras:"float a = p.x*10.5 + sin(p.y*3.2+1.)*1.3 + sin(p.z*5.)*.5; float r = p.y < .5 ? p.y*15. : a; m = smoothstep(-.02,.16, sin(r) - .1);",tigre:"float a = p.x*12. + sin(p.y*5.)*.9; float l = .35 + .5*abs(p.z)*1.2; m = smoothstep(.0,.12, sin(a) - .62 - (1.-smoothstep(.35,1.2,p.y))*.25 + .12*sin(p.y*17.+p.x*3.)); if (p.y < .32) m = smoothstep(.0,.12, sin(p.y*30.)-.55);",tigrado:"float a = p.x*13. + sin(p.y*5.)*.6; m = .75*smoothstep(.0,.2, sin(a) - .55)*smoothstep(.45,.75,p.y);",faixas:"m = max(max(smoothstep(.02,.0,abs(p.x-.42+p.y*.08-.04)-.075), smoothstep(.02,.0,abs(p.x+.12)-.085)), smoothstep(.02,.0,abs(p.x+.68)-.05));",listrasX:"m = smoothstep(-.05,.1, sin((p.x + p.y*.25)*15. + 1.2) - .05) * step(p.x, .34);",aneis:"float a = atan(p.z, p.x+.1); m = smoothstep(.0,.15, sin(a*9. + p.y*9.) - .35) * step(p.y, 1.2) * .85; if (p.y > .75) m = smoothstep(.0,.15, sin(p.y*24.) - .3) * step(p.y, 1.2);",manchas:"float n = nz(p*2.1 + 3.7); m = smoothstep(.02,.07, n - .52);",pintas:"vec3 c = cel(p*4.6); m = .8*smoothstep(.34,.28,c.x)*step(.35,c.z)*smoothstep(.3,.6,nr.y+.45);",joaninha:"vec3 q = vec3(abs(p.z), p.x, p.y); float d = min(min(length(q.xy-vec2(.26,.24))-.1, length(q.xy-vec2(.3,-.18))-.115), min(length(q.xy-vec2(.13,.02))-.0, length(q.xy-vec2(.16,-.44))-.08)); m = max(smoothstep(.02,.0,d), smoothstep(.02,.008,abs(p.z)))*step(.28,p.y);",girafa:"vec3 c = cel(p*4.4); m = smoothstep(.06,.13, c.y - c.x)*smoothstep(.35,.5,p.y);",rosetas:"vec3 c = cel(p*5.4); float an = smoothstep(.13,.19,c.x)*smoothstep(.37,.31,c.x); m = max(an*step(.18, fract(c.z*7.+atan(p.z,p.x)*1.3)), smoothstep(.09,.05,c.x)*step(.6,c.z)); m *= smoothstep(.2,.4,p.y);",casco:"vec3 c = cel(vec3(p.x, p.y*.8, p.z)*3.1 + .3); m = smoothstep(.12,.04, c.y - c.x)*step(.45,p.y+.02)*step(length(p.xz),.7);",escamas:"vec2 u = vec2(atan(p.z,p.y-.5)*3., p.x*7.+p.y*7.); vec2 f = fract(vec2(u.x + .5*floor(u.y), u.y)) - .5; m = .6*smoothstep(.36,.5,length(f));",penas:"vec2 u = vec2(atan(p.z,p.x)*5.5, p.y*8.); float l = floor(u.y); vec2 f = vec2(fract(u.x+.5*mod(l,2.))-.5, fract(u.y)); m = .65*smoothstep(.05,.0,abs(length(vec2(f.x,f.y-.9))-.45)-.03);"},Vx=`
vec3 h3(vec3 p){p=vec3(dot(p,vec3(127.1,311.7,74.7)),dot(p,vec3(269.5,183.3,246.1)),dot(p,vec3(113.5,271.9,124.6)));return fract(sin(p)*43758.5453);}
float nz(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(mix(h3(i).x,h3(i+vec3(1,0,0)).x,f.x),mix(h3(i+vec3(0,1,0)).x,h3(i+vec3(1,1,0)).x,f.x),f.y),mix(mix(h3(i+vec3(0,0,1)).x,h3(i+vec3(1,0,1)).x,f.x),mix(h3(i+vec3(0,1,1)).x,h3(i+vec3(1,1,1)).x,f.x),f.y),f.z);}
vec3 cel(vec3 p){vec3 i=floor(p),f=fract(p);float a=9.,b=9.,id=0.;for(int x=-1;x<2;x++)for(int y=-1;y<2;y++)for(int z=-1;z<2;z++){vec3 g=vec3(x,y,z),o=h3(i+g);float d=length(g+.15+o*.7-f);if(d<a){b=a;a=d;id=o.x;}else b=min(b,d);}return vec3(a,b,id);}`;function Gx(n){let e=new bt({vertexColors:!0,roughness:.62,metalness:0});return e.onBeforeCompile=t=>{t.uniforms.uPad={value:zx(n.padCor||"#000")},t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
attribute float aPad; varying float vPad; varying vec3 vRep; varying vec3 vNr;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vPad = aPad; vRep = position; vNr = normal;`),t.fragmentShader=t.fragmentShader.replace("#include <common>",`#include <common>
uniform vec3 uPad; varying float vPad; varying vec3 vRep; varying vec3 vNr;`+Vx).replace("#include <color_fragment>",`#include <color_fragment>
`+(n.padrao?`{ vec3 p = vRep, nr = vNr; float m = 0.; ${Hx[n.padrao]} diffuseColor.rgb = mix(diffuseColor.rgb, uPad, clamp(m,0.,1.) * smoothstep(.45,.75,vPad)); }`:"")).replace("#include <opaque_fragment>",`{ float fr = pow(1. - max(dot(normalize(vViewPosition), normal), 0.), 3.); outgoingLight += diffuseColor.rgb * fr * .3 + fr * .02; }
#include <opaque_fragment>`)},e.customProgramCacheKey=()=>"pele-"+(n.padrao||"lisa"),e}function Wx(n,e,t){let i=[],s=(c,u)=>{let d=t[u]||t.corpo;return d.obj.attach&&d.obj.add(c),c.position.sub(d.abs),c},r=(c,u,d,h,f,m=.3,_=Cc)=>{let g=new et(_,u.isMaterial?u:tn(u,m));return Array.isArray(c)?g.scale.set(...c):g.scale.setScalar(c),g.position.set(...d),h&&g.quaternion.setFromUnitVectors(new I(1,0,0),_i(h)),g.castShadow=!1,s(g,f)},a=(c,u,d,h,f={})=>{let m=new et(new $r(new Os(c.map(_i)),24,u,7),d.isMaterial?d:tn(d,.5,f));return s(m,h)},o=(c,u,d,h,f,m=0,_=.012)=>{let g=_i(c),p=_i(u),v=p.clone().sub(g),y=v.length(),x=new Wt(_,d,y,14,8);if(x.translate(0,y/2,0),m){let w=x.attributes.position;for(let C=0;C<w.count;C++)w.setX(C,w.getX(C)+m*(w.getY(C)/y)**2);x.computeVertexNormals()}let T=new et(x,h.isMaterial?h:tn(h,.4));return T.position.copy(g),T.quaternion.setFromUnitVectors(new I(0,1,0),v.normalize()),T.castShadow=!0,s(T,f)},l=new bt({side:gn});for(let c of n.det){let u=c.osso||"cabeca",d=h=>[1,-1].forEach(f=>h(f));if(c.t==="olhos"&&d(h=>{let f=[c.dir[0],c.dir[1],c.dir[2]*h],m=c.base?[c.c[0],c.c[1],(c.z||0)*h]:c.c,_=c.solto?c.solto[h>0?0:1]:u,g=c.bola?{p:m,n:[1,0,0]}:Ct(e,m,f),p=new Dt,v=c.r,y=_i(g.n).lerp(new I(.8,.1,.35*h).normalize(),.35).normalize();p.position.set(...g.p).addScaledVector(y,-v*.22),p.quaternion.setFromUnitVectors(new I(1,0,0),y);let x=(T,w,C,R,S,M,L=.12)=>{let N=new et(Cc,tn(w,L));N.scale.set(...M.map(B=>B*T)),N.position.set(C*v,R*v,S*v),p.add(N)};c.iris||c.branco||c.bola?(x(v*1.18,"#ffffff",0,0,0,[.72,1.04,1]),x(v*.82,c.iris||"#241c22",.42,0,0,[.62,1,1]),x(v*.56,"#150f14",.66,0,0,[.62,1,1])):x(v,"#1b1419",0,0,0,[.8,1.12,1]),x(v*.3,"#ffffff",.84,.38,.22*h,[.6,1,1],.05),x(v*.15,"#ffffff",.88,-.2,-.28*h,[.6,1,1],.05),s(p,_),i.push(p)}),c.t==="brancoOlho"&&d(h=>{let f=Ct(e,c.c,[c.dir[0],c.dir[1],c.dir[2]*h]);r([c.r*.3,c.r*1.25,c.r*1.15],"#ffffff",f.p.map((m,_)=>m-f.n[_]*.012),f.n,u)}),c.t==="nariz"){let h=Ct(e,c.c,c.dir);r(c.r,c.cor,h.p,null,u,.2)}if(c.t==="narinas"&&d(h=>{let f=c.grande?1.25:c.mini?.55:.85,m=Ct(e,c.c,c.cima?[.8,.8,.4*h]:[1,.28,.5*h]);r([.014,.036*f,.024*f],"#4a2f33",m.p,m.n,u,.7)}),c.t==="bochecha"&&d(h=>{let f=Ct(e,c.c,[c.dir[0],c.dir[1],c.dir[2]*h]);r([c.r*.16,c.r*.8,c.r],new bt({color:c.cor,roughness:.8,transparent:!0,opacity:.62}),f.p,f.n,u)}),c.t==="boca"&&!n.semBoca){let h=[],f=c.larga?1.15:.72;for(let m=0;m<=12;m++){let _=(m/12-.5)*2,g=Ct(e,c.c,[Math.cos(_*f),c.y-.2+_*_*.26,Math.sin(_*f)]);h.push(g.p.map((p,v)=>p+g.n[v]*.003))}if(a(h,c.larga?.016:.0135,c.cor||"#5b2f33",u),c.dentinhos==="muitos")for(let m=1;m<12;m++)o(h[m],[h[m][0],h[m][1]-.075,h[m][2]],.032,"#ffffff",u);else c.dentinhos&&[2,4,8,10].forEach(m=>o(h[m],[h[m][0],h[m][1]-.07,h[m][2]],.025,"#fffef5",u))}if(c.t==="bigodes"&&d(h=>[-.12,.02,.16].forEach((f,m)=>{let _=Ct(e,c.c,[.62,-.1+f,.85*h]),g=_.p;a([g,[g[0]+.02,g[1]+f*.6,g[2]+.15*h],[g[0]-.03,g[1]+f*1.3-.02,g[2]+.3*h]],.0065,"#fffaf0",u)})),c.t==="dentoes"){let h=c.p||1;d(f=>{let m=Ct(e,c.c,[1,-.62,.16*f]),_=new et(new Jt(.035*h,.13*h,.07*h,1,1,1),tn("#fffdf2",.25));_.position.set(m.p[0]+.005,m.p[1]-.035*h,.037*f*h),s(_,u)})}if(c.t==="lingua"){let h=Ct(e,c.c,[1,-.75,0]);r([.05,.1,.075],"#f2707f",[h.p[0]-.01,h.p[1]-.07,0],null,u,.3)}if(c.t==="linguinha"){let[h,f]=c.p;a([[h,f,0],[h+.12,f-.01,0],[h+.2,f+.03,.05]],.011,"#e23b4c",u),a([[h+.12,f-.01,0],[h+.2,f+.03,-.05]],.011,"#e23b4c",u)}if(c.t==="coleira"||c.t==="sino"){let h=n.cab,f=n.H,m=new et(new di(f*.72,.045,10,30),tn(c.cor||"#d23f3a",.4));m.position.set(h[0]-f*.42,h[1]-f*.72,0),m.rotation.set(0,Math.PI/2,0),m.rotateX(-.75),s(m,"pescoco");let _=Ct(e,[h[0]-f*.4,h[1]-f,0],[1,-.25,0]);r(c.t==="sino"?.1:.065,new bt({color:"#ffc93c",metalness:.5,roughness:.25}),[_.p[0]+.05,_.p[1],0],null,"pescoco")}if(c.t==="chifres"&&d(h=>{let f=Ct(e,c.c,[c.dir[0],c.dir[1],c.dir[2]*h]),m=f.p.map((_,g)=>_-f.n[g]*.03);o(m,[m[0]+.02,m[1]+c.l,m[2]+c.l*.55*h],.06,c.cor,u,0,.018)}),c.t==="chifrinhos"&&d(h=>{let f=Ct(e,c.c,[-.12,1,.4*h]),m=f.p;o([m[0],m[1]-.03,m[2]],[m[0]-.02,m[1]+.15,m[2]+.02*h],.035,"#d99b45",u,0,.028),r(.055,"#7a4a24",[m[0]-.02,m[1]+.17,m[2]+.02*h],null,u,.5)}),c.t==="chifreNariz"){let h=Ct(e,c.c,[.62,1,0]),f=h.p;o([f[0],f[1]-.06,0],[f[0]+.2,f[1]+.42,0],.12,"#f3ead6",u,-.1,.02);let m=Ct(e,[c.c[0]-.26,c.c[1],0],[0,1,0]).p;o([m[0],m[1]-.04,0],[m[0]+.04,m[1]+.17,0],.075,"#f3ead6",u,0,.018)}if(c.t==="presas"&&d(h=>{let[f,m,_]=c.c;o([f,m,_*h],[f+.32,m-.12,_*1.35*h],.06,"#fffdf0",u,.07,.02)}),c.t==="antenas"&&d(h=>{let f=Ct(e,c.c,[.35,1,.42*h]),m=f.p;a([m,[m[0]+.03,m[1]+.16,m[2]+.05*h],[m[0]+.13,m[1]+.27,m[2]+.1*h]],.017,c.cor,u),r(.045,c.cor,[m[0]+.14,m[1]+.28,m[2]+.1*h],null,u)}),c.t==="bico"){let h=Ct(e,c.c,[1,-.12,0]),[f,m,_]=c.r,g=tn(c.cor,.35),p=h.p;c.tipo==="chato"?(r([f,m,_],g,[p[0]+f*.45,p[1]+.02,0],null,u),r([f*.8,m*.7,_*.85],tn("#e67f14",.4),[p[0]+f*.3,p[1]-m*1.1,0],null,u)):c.tipo==="gancho"?(r([f*.8,m,_],g,[p[0]+f*.12,p[1]+.03,0],null,u),o([p[0]+f*.5,p[1]+.05,0],[p[0]+f*.75,p[1]-m*1.15,0],_*.72,g,u,.05,.02),r([f*.45,m*.45,_*.6],g,[p[0],p[1]-m*.95,0],null,u)):c.tipo==="flamingo"?(a([[p[0]-.03,p[1],0],[p[0]+.1,p[1]-.02,0],[p[0]+.15,p[1]-.12,0]],.062,g,u),r([.06,.085,.062],"#33272d",[p[0]+.155,p[1]-.155,0],null,u)):(o([p[0]-.04,p[1]+.02,0],[p[0]+f,p[1]-.02,0],m*1.05,g,u,0,.02).scale.z=_/m,o([p[0]-.04,p[1]-m*.55,0],[p[0]+f*.62,p[1]-m*.55,0],m*.7,tn(c.cor,.5),u,0,.015))}if(c.t==="crista"){let h=n.cab,f=n.H;[[.14,.93,.1],[-.02,1.08,.13],[-.2,.98,.1]].forEach(([_,g,p])=>r([p,p*1.15,.06],c.cor,[h[0]+_,h[1]+g*f,0],null,u,.5));let m=Ct(e,h,[1,-.62,0]);r([.05,.1,.05],c.cor,[m.p[0]+.02,m.p[1]-.06,0],null,u,.5)}if(c.t==="pes"&&d(h=>{let f=h>0?"pernaE":"pernaD",m=c.z*h,_=tn(c.cor,.5),g=c.fina?.032:.045;if(c.dobra&&h<0){a([[c.x,c.y,m],[c.x+.22,c.y-.3,m],[c.x-.12,c.y-.42,m]],g,_,f);return}a([[c.x,c.y+.12,m],[c.x,c.y*.5,m],[c.x,.04,m]],g,_,f),[-.5,0,.5].forEach(p=>r([.13,.028,.045],_,[c.x+.1*Math.cos(p),.03,m+.1*Math.sin(p)],null,f).rotateY(-p))}),c.t==="espinhos"){let f=c.cor.map(T=>tn(T,.5)),m=new Wt(.008,.026,.3,6);m.translate(0,.13,0);let _=new Hn(m,f[0],c.n),g=new Hn(new Wt(.002,.0125,.12,6).translate(0,.25,0),f[1],c.n),p=new Qe,v=new Sn,y=0,x=t.corpo;for(let T=0;T<c.n*1.9&&y<c.n;T++){let w=1-T/(c.n*1.9)*2,C=Math.sqrt(1-w*w),R=T*2.39996,S=[Math.cos(R)*C,w,Math.sin(R)*C];if(S[1]<-.2||S[0]>.62&&S[1]<.6)continue;let M=Ct(e,[-.12,n.hy,0],S),L=_i(M.n).add(new I(-.55,.1,0)).normalize();v.setFromUnitVectors(new I(0,1,0),L),p.compose(_i(M.p).sub(x.abs),v,new I(1,.85+T*7%10*.04,1)),_.setMatrixAt(y,p),g.setMatrixAt(y++,p)}_.count=g.count=y,_.castShadow=!0,x.obj.add(_,g)}if(c.t==="molinha"){let h=[];for(let f=0;f<=26;f++){let m=f/26*12.5;h.push([c.p[0]-.02-f*.0075,c.p[1]+Math.sin(m)*.075,Math.cos(m)*.075])}a(h,.026,c.cor,"rabo")}if(c.t==="asasBorboleta"&&d(h=>{let f=h>0?"asaE":"asaD",m=(_,g,p,v)=>{let y=new Ri;_.forEach((T,w)=>w?y.bezierCurveTo(...T):y.moveTo(...T));let x=(T,w,C)=>{let R=new et(new Zi(y,{depth:.03,bevelEnabled:!0,bevelSize:.035,bevelThickness:.02,bevelSegments:4,curveSegments:18}),tn(w,.5));return R.scale.set(T,T,1),R.position.set(-.14,c.y,.05*h),R.rotation.set(h>0?.62:-.62,0,0),R.translateZ(C*h-.015),R.castShadow=!0,s(R,f)};x(1,g,v),x(.68,p,v+.032),x(.68,p,v-.032)};m([[0,0],[.1,.5,.5,1.05,.82,.86],[1.05,.7,.75,.2,0,0]],"#ff8a2a","#ffd257",.01),m([[0,0],[-.3,.3,-.75,.62,-.82,.3],[-.86,0,-.4,-.12,0,0]],"#ec4f8b","#ffb0cf",0)}),c.t==="asasVidro"&&d(h=>{let f=h>0?"asaE":"asaD",m=new bt({color:"#dff4ff",roughness:.15,transparent:!0,opacity:.62,side:gn});[[-.12,.36,.58,.32,.3],[-.36,.24,.42,.22,.75]].forEach(([_,g,p,v,y])=>{let x=new et(Cc,m);x.scale.set(v,p,.025),x.position.set(_,c.y+g*.9,(.12+p*.55)*h),x.rotation.set(1*h,0,y*.6),s(x,f)})}),c.t==="ferrao"&&o(c.p,[c.p[0]-.16,c.p[1]-.05,0],.05,"#3a2c24","corpo"),c.t==="dentes")if(c.mar)for(let h=0;h<0;h++){let f=(h/8-.5)*2,m=Ct(e,[.38,.74,0],[Math.cos(f*.95),-.14+f*f*.24,Math.sin(f*.95)]);o([m.p[0],m.p[1]+.015,m.p[2]],[m.p[0]+m.n[0]*.03,m.p[1]-.07,m.p[2]+m.n[2]*.03],.028,"#ffffff",u)}else d(h=>{for(let f=0;f<c.n;f++){let m=.98+f*.085,_=(.215-f*.008)*h;o([m,.42,_],[m,.32,_],.03,"#fffef2","cabeca")}});if(c.t==="cristas")for(let h=0;h<11;h++){let f=.35-h*.19,m=f>-.6?"corpo":f>-1.15?"rabo":"rabo2";d(_=>{let g=Ct(e,[f,.35,0],[0,1,.3*_*(f>-1.1?1:.3)]),p=g.p;o([p[0],p[1]-.02,p[2]],[p[0]-.04,p[1]+.09,p[2]],.05,c.cor,m)})}if(c.t==="placas")for(let h=0;h<9;h++){let f=h/8,m=.02-f*1.35,_=1.9-f*1.6,g=h<2?"cabeca":h<5?"corpo":h<7?"rabo":"rabo2",p=h<2?[n.cab[0],n.cab[1],0]:h<5?[0,.82,0]:[m,.3,0],v=Ct(e,p,h<2?[-.55-h*.5,1-h*.5,0]:h<5?[-1,1.15-(h-2)*.55,0]:[-.15,1,0]),y=.15*(1-Math.abs(f-.45)*.8);o(v.p.map((x,T)=>x-v.n[T]*.03),v.p.map((x,T)=>x+v.n[T]*y*1.5),y*.85,c.cor,g,0,.02).scale.z=.5}if(c.t==="nadadeiras"&&[[.42,1.1,"pescoco2"],[.32,.7,"pescoco"],[-.12,.38,"corpo"],[-.98,.3,"rabo"],[.56,1.55,"cabeca"]].forEach(([h,f,m])=>{let _=Ct(e,[m==="corpo"||m==="rabo"?h:h+.16,f,0],m==="corpo"||m==="rabo"?[0,1,0]:[-1,.3,0]);o(_.p.map((g,p)=>g-_.n[p]*.03),_.p.map((g,p)=>g+_.n[p]*.2),.13,c.cor,m,0,.02).scale.z=.4}),c.t==="guelras"&&d(h=>[0,.1,.2].forEach(f=>{let m=[.14,0,-.12].map(_=>Ct(e,[.42-f,.95+_,0],[0,0,h]).p);a(m,.01,"#54687b","corpo")})),c.t==="pregas"&&[-.3,-.15,0,.15,.3].forEach(h=>{let f=[.98,.7,.4,.1].map(m=>Ct(e,[m*.9,.74,h*.5],[.12,-.8,h*1.5]).p);a(f,.009,"#a9cbe6","corpo")}),c.t==="banana"){let h=new et(new di(.17,.05,10,16,2.1),tn("#ffd83d",.4));h.position.set(.34,.74,.6),h.rotation.set(.3,.2,.4),s(h,"bracoE")}}return i}var Di=new Map,xd,vd=0,Ph=new Map;function Xx(n){return xd||=Object.assign(new Worker("/escultor.js",{type:"module"}),{onmessage:e=>{Ph.get(e.data.id)?.(e.data.g),Ph.delete(e.data.id)}}),new Promise(e=>{Ph.set(++vd,e),xd.postMessage({id:vd,massa:n.massa,ossos:n.ossos})})}function Ic(n,e){for(Di.has(n)||Di.set(n,(async()=>{if(rs[n]){let s=await fetch(`/bichos/${n}.bin?v=${window.VERSAO||1}`);if(!s.ok)throw new Error("bicho n\xE3o veio");return{r:rs[n](),g:_d(await s.arrayBuffer())}}let t=7;for(let s of n)t=(t*31+s.charCodeAt(0))%99991;let i=gd(e||{},t);return{r:i,g:await Xx(i)}})().catch(t=>{throw Di.delete(n),t}));Di.size>14;)Di.delete(Di.keys().next().value);return Di.get(n)}var Dh=n=>Di.delete(n);async function Uh(n,e){let{r:t,g:i}=await Ic(n,e),s=new Zt,r=(d,h,f)=>s.setAttribute(d,new Vt(h,f));r("position",i.pos,3),r("normal",i.nor,3),r("color",i.cor,3),r("aPad",i.pad,1),r("skinIndex",i.si,4),r("skinWeight",i.sw,4),s.setIndex(new Vt(i.tri,1));let a={},o=t.ossos.map(d=>{let h=new Us;h.name=d.nome,a[d.nome]={obj:h,abs:_i(d.pos)};let f=d.pai&&a[d.pai];return h.position.copy(_i(d.pos)),f&&(h.position.sub(f.abs),f.obj.add(h)),h});for(let d in a)a[d].zero=a[d].obj.position.clone();let l=new Ar(s,Gx(t)),c=new Dt;l.castShadow=!0,l.frustumCulled=!1,l.add(o[0]),l.bind(new Cr(o)),c.add(l),a.cabeca||(a.cabeca=a.corpo);let u=Wx(t,pd(t.massa),a);return s.computeBoundingBox(),new Lh(c,t,a,u,s.boundingBox.clone(),n)}async function yd(n,e,t){let i=await new Kr().loadAsync(e);i.colorSpace=Ht,i.anisotropy=4;let s=new fi(2.2,2.2),r=new Dt,a=new Dt,o=[],l=m=>{let _=new qi({map:i,alphaTest:.5,side:gn,toneMapped:!1,...m});return o.push(_),_},c=l();c.onBeforeCompile=m=>{m.fragmentShader=m.fragmentShader.replace("#include <alphatest_fragment>",`#include <alphatest_fragment>
 diffuseColor.rgb = vec3(.93);`)};for(let m=0;m<9;m++){let _=new et(s,m===8?l():c);_.position.set(0,1,m*.012),_.castShadow=m===4,a.add(_)}r.add(a);let u=Math.random()*9,d=0,h=0,f="calmo";return{grupo:r,nome:n,r:{chao:t,giro:-.16,placa:!0},osso:{},forca:0,caixa:new En(new I(-1.1,0,-.1),new I(1.1,2.1,.1)),faz(m){f=m,h=m==="calmo"?0:1},anima(m){u+=m,d+=(h-d)*Math.min(1,m*5);let _=f==="festa"?d:0,g=f==="gesto"?d:0,p=Math.abs(Math.sin(u*6));a.position.y=p*.3*_,a.rotation.z=Math.sin(u*6)*.08*_+Math.sin(u*3.4)*.1*g,a.rotation.y=Math.sin(u*1.1)*.16+Math.sin(u*3)*.3*_,a.scale.set(1-Math.sin(u*2.1)*.008,1+Math.sin(u*2.1)*.016,1)},solta(){r.removeFromParent(),s.dispose(),o.forEach(m=>m.dispose()),i.dispose()}}}var ht=(n,e,t)=>{n&&(n.obj.rotation[e]=t)},Lh=class{constructor(e,t,i,s,r,a){Object.assign(this,{grupo:e,r:t,osso:i,olhos:s,caixa:r,nome:a,t:Math.random()*9,pisca:2,modo:"calmo",forca:0,alvo:0}),this.pernas=["pernaFE","pernaFD","pernaTE","pernaTD"]}faz(e){this.modo=e,this.alvo=e==="calmo"?0:1}anima(e){this.t+=e,this.forca+=(this.alvo-this.forca)*Math.min(1,e*5);let t=this.t,i=this.osso,s=this.forca,r=this.modo==="festa"?s:0,a=s,o=Math.sin,l=this.r.gesto,c=i.raiz.obj,u=i.corpo.obj,d=0,h=0,f=0,m=0,_=0;u.scale.set(1-o(t*2.1)*.008,1+o(t*2.1)*.016,1-o(t*2.1)*.008);let g=o(t*1.1)*.05,p=o(t*.7)*.13,v=o(t*.9)*.05,y=o(t*1.6)*.04,x=o(t*2.4)*.16,T=o(t*1.9)*.05,w=0;if(r){let R=Math.abs(o(t*6));d+=R*.24*r,f+=o(t*6)*.07*r,v+=o(t*6)*.16*r,x+=o(t*14)*.35*r,m+=o(t*3)*.22*r,y+=(.5+o(t*16)*.55)*r}if(this.r.voa||l==="voa"){let R=this.r.voa?1:a;d+=R*(.12+o(t*2.2)*.07),y+=R*o(t*(this.nome==="abelha"?46:this.nome==="borboleta"?9:13))*(this.nome==="abelha"?.3:.55),this.nome!=="abelha"&&(y+=.22*R)}if(this.r.nada&&(m+=o(t*1.6)*.06,d+=o(t*1.4)*.05,ht(i.rabo,"y",o(t*2.6)*(.16+.14*a)),ht(i.rabo2,"y",o(t*2.6-.9)*(.26+.16*a)),["baleia","golfinho"].includes(this.nome)&&(ht(i.rabo,"y",0),ht(i.rabo2,"y",0),ht(i.rabo,"z",o(t*2.6)*.13),ht(i.rabo2,"z",o(t*2.6-.9)*.24)),ht(i.asaE,"x",o(t*2)*.22),ht(i.asaD,"x",-o(t*2)*.22)),!r&&a>.01){if(l==="ruge"){let R=Math.max(0,o(t*2));g+=R*.34*a,_+=R*.05*a,f+=R*.05*a}if(l==="galopa"&&(w=a*.55,d+=Math.abs(o(t*7))*.09*a,f+=o(t*7+1)*.05*a),l==="pula"||l==="salta"){let R=Math.max(0,o(t*4.4));d+=R*(l==="salta"?.6:.42)*a,f+=(l==="salta"?-Math.cos(t*4.4)*-.5*(R>0?1:0):Math.cos(t*4.4)*(R>0?.16:0))*a,u.scale.y*=1+(R>0?.05:o(t*4.4)*.07)*a}if((l==="danca"||l==="bamboleia")&&(h+=o(t*4.5)*.13*a,d+=Math.abs(o(t*4.5))*.06*a,y+=.35*a),l==="abana"&&(x+=o(t*15)*.5*a,v+=o(t*3)*.16*a),l==="mastiga"&&(g+=o(t*7)*.06*a,v+=o(t*1.5)*.1*a),l==="gira"&&(p+=o(t*1.5)*1.25*a),(l==="roi"||l==="cisca")&&(g-=(.25+Math.abs(o(t*9))*.16)*a),l==="arrepia"&&(h+=o(t*38)*.02*a,u.scale.multiplyScalar(1+.04*a)),l==="acena"&&(ht(i.bracoE,"x",-(1.5+o(t*9)*.4)*a),v+=o(t*4.5)*.12*a),l==="tromba"&&(g+=.1*a),l==="casco"){let R=Math.max(0,o(t*1.7))*a;i.pescoco.obj.position.copy(i.pescoco.zero).x-=R*.42,i.pescoco.obj.position.y-=R*.1}}if((l!=="acena"||r)&&ht(i.bracoE,"x",-(o(t*1.8)*.08+1.9*r+o(t*12)*.3*r)),ht(i.bracoD,"x",o(t*1.8+1)*.08+1.9*r-o(t*12)*.3*r),l==="tromba"){let R=Math.max(a,r),S=o(t*1.4)*.1;ht(i.tromba1,"z",S+R*.62),ht(i.tromba2,"z",S+R*.72),ht(i.tromba3,"z",S+R*.8+o(t*5)*.14*R),ht(i.orelhaE,"y",-.16-o(t*2.2)*.2),ht(i.orelhaD,"y",.16+o(t*2.2)*.2)}else ht(i.orelhaE,"x",T+o(t*6)*.14*r),ht(i.orelhaD,"x",-T-o(t*6)*.14*r);if(l==="bocao"&&(ht(i.queixo,"z",-(Math.max(0,o(t*3))*.42*Math.max(a,0)+.03)),g+=Math.max(0,o(t*3))*.2*a),l==="ondula"&&(ht(i.pescoco,"x",o(t*1.7)*.13),ht(i.pescoco,"z",o(t*1.3)*.06),ht(i.pescoco2,"z",-o(t*1.7)*.09),x=o(t*1.7)*.1,i.rabo&&this.nome==="serpente"&&(i.corpo.obj.position.y=i.corpo.zero.y+o(t*2.2)*.07,i.rabo.obj.position.y=i.rabo.zero.y+o(t*2.2-1.2)*.07,x=0)),l==="tentaculos")for(let R=0;R<8;R++){let S=(R+.5)/8*6.283,M=o(t*2.4+R*1.7)*(.13+.1*a),L=i["tent"+R].obj,N=i["tentb"+R].obj;L.rotation.set(-Math.sin(S)*M,0,Math.cos(S)*M),N.rotation.set(-Math.sin(S)*M*1.6,0,Math.cos(S)*M*1.6)}if(l==="garras"||this.nome==="caranguejo"){let R=o(t*5)*(.1+.25*a);ht(i.garraE,"x",R),ht(i.garraD,"x",-R),ht(i.bracoE,"x",-.1-.3*a),ht(i.bracoD,"x",.1+.3*a),this.grupo.userData.z=o(t*1.9)*.22*a}for(let R=0;R<4;R++)ht(i["pata"+R+"E"],"x",o(t*9+R*2)*(.04+.12*a)),ht(i["pata"+R+"D"],"x",o(t*9+R*2+3)*(.04+.12*a));if(this.pernas.forEach((R,S)=>ht(i[R],"z",w*o(t*7+[0,3.1,3.1,0][S])+r*o(t*6+S*1.6)*.2)),!this.r.nada&&l!=="ondula"&&(ht(i.rabo,"y",x),ht(i.rabo2,"y",x*.9)),!this.r.nada){let R=(this.nome==="borboleta",1);ht(i.asaE,"x",-y*R),ht(i.asaD,"x",y*R)}i.cabeca!==i.corpo&&i.cabeca.obj.rotation.set(v,p,g),c.position.set(_,d,0),c.rotation.set(h,m,f),this.grupo.position.z=(this.grupo.userData.z0||0)+(this.grupo.userData.z||0),this.pisca-=e;let C=this.pisca<0?Math.max(.06,Math.abs(this.pisca+.08)/.08):1;this.pisca<-.16&&(this.pisca=1.6+Math.random()*3.4);for(let R of this.olhos)R.scale.y=Math.min(1,C)}solta(){this.grupo.traverse(e=>{e.isMesh&&(e.geometry!==Cc&&e.geometry!==kx&&e.geometry.dispose(),[].concat(e.material).forEach(t=>t.dispose())),e.skeleton?.dispose()}),this.grupo.removeFromParent()}};var Pc=class extends Yi{constructor(){super();let e=new Jt;e.deleteAttribute("uv");let t=new bt({side:en}),i=new bt,s=new Qr(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new et(e,t);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let a=new Hn(e,i,6),o=new Gt;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),a.setMatrixAt(0,o.matrix),o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),a.setMatrixAt(1,o.matrix),o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),a.setMatrixAt(2,o.matrix),o.position.set(-2.017,.018,6.124),o.rotation.set(0,.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),a.setMatrixAt(3,o.matrix),o.position.set(2.291,-.756,-2.621),o.rotation.set(0,-.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),a.setMatrixAt(4,o.matrix),o.position.set(-2.193,-.369,-5.547),o.rotation.set(0,.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),a.setMatrixAt(5,o.matrix),this.add(a);let l=new et(e,Ks(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);let c=new et(e,Ks(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);let u=new et(e,Ks(17));u.position.set(14.904,12.198,-1.832),u.scale.set(.15,4.265,6.331),this.add(u);let d=new et(e,Ks(43));d.position.set(-.462,8.89,14.52),d.scale.set(4.38,5.441,.088),this.add(d);let h=new et(e,Ks(20));h.position.set(3.235,11.486,-12.541),h.scale.set(2.5,2,.1),this.add(h);let f=new et(e,Ks(100));f.position.set(0,20,0),f.scale.set(1,.1,1),this.add(f)}dispose(){let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function Ks(n){return new Zr({color:0,emissive:16777215,emissiveIntensity:n})}function bd(n,e,t=1024){let i=new $s(e);n.environment=i.fromScene(new Pc,.04).texture,n.environmentIntensity=.34,i.dispose();let s=new ta("#fff0d2",2.5);return s.position.set(3.2,6,4.2),s.castShadow=!0,s.shadow.mapSize.set(t,t),s.shadow.radius=5,s.shadow.bias=-6e-4,s.shadow.normalBias=.03,Object.assign(s.shadow.camera,{left:-4.5,right:4.5,top:4.5,bottom:-4.5,near:.5,far:16}),n.add(s,new jr("#cfeaff","#f2d9b8",1.35)),s}function Md(n,e){let t=new Tc({canvas:n,antialias:!0,alpha:!!e,powerPreference:"high-performance",preserveDrawingBuffer:e===!0});return t.outputColorSpace=Ht,t.toneMapping=Oo,t.toneMappingExposure=.92,t.shadowMap.enabled=!0,t.shadowMap.type=Ro,t}var ha=new I;function Dn(n,e,t,i,s,r){let a=2*Math.PI*s/4,o=Math.max(r-2*s,0),l=Math.PI/4;ha.copy(e),ha[i]=0,ha.normalize();let c=.5*a/(a+o),u=1-ha.angleTo(n)/l;return Math.sign(ha[t])===1?u*c:o/(a+o)+c+c*(1-u)}var Lc=class n extends Jt{constructor(e=1,t=1,i=1,s=2,r=.1){let a=s*2+1;if(r=Math.min(e/2,t/2,i/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:i,segments:s,radius:r},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let l=new I,c=new I,u=new I(e,t,i).divideScalar(2).subScalar(r),d=this.attributes.position.array,h=this.attributes.normal.array,f=this.attributes.uv.array,m=d.length/6,_=new I,g=.5/a;for(let p=0,v=0;p<d.length;p+=3,v+=2)switch(l.fromArray(d,p),c.copy(l),c.x-=Math.sign(c.x)*g,c.y-=Math.sign(c.y)*g,c.z-=Math.sign(c.z)*g,c.normalize(),d[p+0]=u.x*Math.sign(l.x)+c.x*r,d[p+1]=u.y*Math.sign(l.y)+c.y*r,d[p+2]=u.z*Math.sign(l.z)+c.z*r,h[p+0]=c.x,h[p+1]=c.y,h[p+2]=c.z,Math.floor(p/m)){case 0:_.set(1,0,0),f[v+0]=Dn(_,c,"z","y",r,i),f[v+1]=1-Dn(_,c,"y","z",r,t);break;case 1:_.set(-1,0,0),f[v+0]=1-Dn(_,c,"z","y",r,i),f[v+1]=1-Dn(_,c,"y","z",r,t);break;case 2:_.set(0,1,0),f[v+0]=1-Dn(_,c,"x","z",r,e),f[v+1]=Dn(_,c,"z","x",r,i);break;case 3:_.set(0,-1,0),f[v+0]=1-Dn(_,c,"x","z",r,e),f[v+1]=1-Dn(_,c,"z","x",r,i);break;case 4:_.set(0,0,1),f[v+0]=1-Dn(_,c,"x","y",r,e),f[v+1]=1-Dn(_,c,"y","x",r,t);break;case 5:_.set(0,0,-1),f[v+0]=Dn(_,c,"x","y",r,e),f[v+1]=1-Dn(_,c,"y","x",r,t);break}}static fromJSON(e){return new n(e.width,e.height,e.depth,e.segments,e.radius)}};var Dc=class{constructor(){let e=this.grupo=new Dt,t="#f3e6c9",i="#23356e",s=(g,p,v,y,x,T=e)=>{let w=new et(g,p.isMaterial?p:tn(p,.5));return w.position.set(v,y,x),w.castShadow=!0,T.add(w),w},r=(g,p,v,y)=>new Lc(g,p,v,5,y),a=new jn(1,22,16);this.corpo=new Dt,e.add(this.corpo),s(r(1.02,.5,.74,.16),t,0,.5,0,this.corpo),["#e94f3d","#ffb52e","#3fae6b","#2f8fd8"].forEach((g,p)=>s(new Jt(.06,.035,.02),g,-.36+p*.07,.64,.372,this.corpo));for(let g=0;g<3;g++)for(let p=0;p<8;p++)s(r(.078,.06,.05,.018),g===2&&p>1&&p<6?"#d9c7a0":"#5a4a42",-.33+p*.094,.53-g*.078,.375,this.corpo);this.cabeca=new Dt,this.cabeca.position.set(0,.78,0),this.corpo.add(this.cabeca),s(r(1.36,1.08,.92,.22),t,0,.56,0,this.cabeca),s(r(1.16,.86,.12,.14),"#cdb98f",0,.57,.43,this.cabeca),this.tela=document.createElement("canvas"),this.tela.width=320,this.tela.height=240,this.tex=new Pr(this.tela),this.tex.colorSpace=Ht;let o=new fi(1,.72,20,16),l=o.attributes.position;for(let g=0;g<l.count;g++)l.setZ(g,.05*(1-(l.getX(g)/.5)**2)*(1-(l.getY(g)/.36)**2));o.computeVertexNormals();let c=new bt({color:"#000",emissive:"#fff",emissiveMap:this.tex,roughness:.15}),u=s(o,c,0,.57,.492,this.cabeca);u.castShadow=!1,s(new Wt(.03,.03,.03,12),new bt({color:"#ff5a4a",emissive:"#ff3a2a",emissiveIntensity:.8}),.5,.085,.46,this.cabeca).rotation.x=Math.PI/2;let d=this.chapeu=new Dt;d.position.set(.06,1.08,0),d.rotation.z=-.12,this.cabeca.add(d),s(new Wt(.62,.62,.055,40),i,0,.02,0,d),s(new Wt(.43,.37,.58,36),i,0,.32,0,d),s(new Wt(.385,.378,.12,36),"#ffc63a",0,.1,0,d);let h=new Ri;for(let g=0;g<10;g++){let p=g/10*6.283+Math.PI/2,v=g%2?.055:.125;h[g?"lineTo":"moveTo"](Math.cos(p)*v,Math.sin(p)*v)}this.estrela=new Zi(h,{depth:.03,bevelEnabled:!0,bevelSize:.012,bevelThickness:.012,bevelSegments:2}),s(this.estrela,"#ffe07a",0,.36,.4,d);for(let g of[-1,1]){let p=new Dt;p.position.set(.52*g,.6,.05),this.corpo.add(p);let v=new Vn(.075,.34,6,12);s(v,"#8b7b66",.06*g,-.2,.03,p).rotation.z=.3*g,s(a,"#ffffff",.13*g,-.42,.06,p).scale.set(.135,.125,.135),s(a,"#ffffff",.06*g,-.38,.15,p).scale.setScalar(.055),this[g<0?"bD":"bE"]=p,s(a,"#e94f3d",.27*g,.12,.1).scale.set(.2,.13,.28),s(new Wt(.085,.085,.2,14),"#8b7b66",.27*g,.26,0)}let f=this.varinha=new Dt;f.position.set(-.13,-.42,.16),this.bD.add(f);let m=s(new Wt(.022,.022,.62,10),"#2b2430",0,.22,0,f);m.castShadow=!1,s(new Wt(.027,.027,.1,10),"#fff",0,.5,0,f),s(this.estrela,new bt({color:"#ffd84a",emissive:"#ffb800",emissiveIntensity:.35}),0,.62,-.02,f).scale.setScalar(1.15),f.rotation.x=.5,this.t=0,this.humor="feliz",this.boca=0,this.pisca=2,this.olhar=[0,0],this.ultimo="",this.tampa=0,this.pulo=0,this.rosto()}sente(e){this.humor=e}rosto(){let e=this.pisca<0||this.humor==="tampado",t=Math.round(this.boca*7)/7,i=[this.humor,e,t,this.olhar.map(u=>Math.round(u*6)),Math.floor(this.t*2)%(this.humor==="pensa"?4:1)].join();if(i===this.ultimo)return;this.ultimo=i;let s=this.tela.getContext("2d"),r=this.humor,a="#8ff5d2";s.fillStyle="#103a44",s.fillRect(0,0,320,240);let o=s.createRadialGradient(160,110,20,160,120,210);o.addColorStop(0,"#1d6068"),o.addColorStop(1,"#0b2a33"),s.fillStyle=o,s.fillRect(0,0,320,240),s.strokeStyle=s.fillStyle=a,s.lineWidth=13,s.lineCap="round",s.lineJoin="round";let[l,c]=[this.olhar[0]*12,this.olhar[1]*9];for(let u of[-1,1]){let d=160+66*u+l,h=92+c;if(s.beginPath(),e)s.moveTo(d-23,h),s.quadraticCurveTo(d,h+13,d+23,h),s.stroke();else if(r==="festa"||r==="ganhou")s.moveTo(d-25,h+13),s.quadraticCurveTo(d,h-27,d+25,h+13),s.stroke();else{let f=r==="surpreso"?29:23;s.ellipse(d,h,f,f*1.22,0,0,7),s.fill(),s.fillStyle="#0d3038",s.beginPath(),s.ellipse(d+l*.7+3,h+c*.7-7,8,9,0,0,7),s.fill(),s.fillStyle=a}r==="pensa"&&(s.beginPath(),s.moveTo(d-24,h-44+(u>0?-9:5)),s.lineTo(d+24,h-44+(u>0?-9:5)),s.stroke())}if(s.beginPath(),t>.06)s.ellipse(160+l*.5,172,30+10*(1-t),6+27*t,0,0,7),s.fill(),s.fillStyle="#ff7d79",s.beginPath(),s.ellipse(160+l*.5,172+17*t,18,10*t,0,0,7),s.fill();else if(r==="pensa"){let u=Math.floor(this.t*2)%4;for(let d=0;d<3;d++)s.globalAlpha=d<u?1:.3,s.beginPath(),s.arc(128+d*32,174,9,0,7),s.fill();s.globalAlpha=1}else r==="surpreso"?(s.ellipse(160,174,17,21,0,0,7),s.stroke()):r==="poxa"?(s.moveTo(130,178),s.quadraticCurveTo(160,164,190,178),s.stroke()):r==="festa"||r==="ganhou"?(s.moveTo(116,156),s.quadraticCurveTo(160,226,204,156),s.closePath(),s.fill()):(s.moveTo(118,162),s.quadraticCurveTo(160,200,202,162),s.stroke());s.fillStyle="#ff8f7d",s.globalAlpha=.5;for(let u of[-1,1])s.beginPath(),s.ellipse(160+118*u,140,20,12,0,0,7),s.fill();s.globalAlpha=.1,s.fillStyle="#000";for(let u=0;u<240;u+=5)s.fillRect(0,u,320,2);s.globalAlpha=1,this.tex.needsUpdate=!0}anima(e){let t=this.t+=e,i=Math.sin,s=this.humor,r=s==="festa"||s==="ganhou";this.pisca-=e,this.pisca<-.13&&(this.pisca=1.8+Math.random()*3),this.pulo=Math.max(0,this.pulo-e);let a=r?Math.abs(i(t*5.5))*.26:0;this.corpo.position.y=a+i(t*2)*.012+this.boca*.02,this.corpo.rotation.set(0,r?i(t*2.7)*.25:0,r?i(t*5.5)*.06:i(t*1.3)*.015);let o=(c,u,d,h=9)=>{c.rotation[u]+=(d-c.rotation[u])*Math.min(1,e*h)};o(this.cabeca,"z",s==="pensa"?.13:s==="poxa"?-.08:i(t*1.1)*.035),o(this.cabeca,"x",s==="poxa"?.16:-this.olhar[1]*.1),o(this.cabeca,"y",this.olhar[0]*.3+(s==="pensa"?i(t*.9)*.14:0));let l=s==="tampado";o(this.bE,"x",l?-2.55:r?-2.7+i(t*11)*.3:-.12+i(t*1.7)*.06-this.boca*.35),o(this.bE,"z",l?-.62:r?.35:.12),o(this.bD,"x",l?-2.55:r?-2.7-i(t*11)*.3:s==="aponta"?-1.5+i(t*6)*.1:s==="pensa"?-1.95:-.2+i(t*1.7+1)*.06),o(this.bD,"z",l?.62:r?-.35:s==="pensa"?.3:-.12),this.varinha.visible=!l,this.tampa+=((l?1:0)-this.tampa)*Math.min(1,e*7),this.chapeu.position.y=1.08-this.tampa*.56+(r?Math.max(0,i(t*5.5-.8))*.22:0),this.chapeu.scale.setScalar(1+this.tampa*.95),this.chapeu.rotation.z=-.12*(1-this.tampa),this.rosto()}};var Sd=matchMedia("(prefers-reduced-motion: reduce)").matches,Nh=()=>null,Ed=n=>{Nh=n},wd=n=>Nh(n),Fh=(n={})=>n.gelo>.3?"gelo":n.agua>.3?"lagoa":n.fazenda>.3?"fazenda":n.noite>.3?"noite":"jardim",ua={jardim:["#86cf5b","#a9713d","#7fd0f5","#e2f6ff","flor flor flor capim arbusto"],fazenda:["#9bd35f","#a9713d","#8bd3f7","#fff1cf","cerca capim flor feno"],savana:["#e6c766","#b57a3c","#ffc56b","#fff0c9","acacia capimseco pedra capimseco"],mata:["#5fb55a","#7d5a35","#7fd3b8","#e6f9d8","arvore arbusto cogumelo capim"],deserto:["#f1cf84","#c98f4a","#ffb978","#fff0d0","cacto pedra cacto"],rio:["#7fcb62","#8a623a","#82d3ea","#e6f8ef","poca toco capim pedra"],lagoa:["#7fcb62","#8a623a","#8ad8f0","#eaf9ff","poca junco flor junco"],praia:["#f6dc9b","#d9a963","#74cdf0","#fff6dc","palmeira concha pedra"],gelo:["#f3fbff","#a9d9f0","#9fd4f5","#f0faff","bloco bloco pinheiro"],mar:["#3aa7d8","#1f78b4","#2f9fd6","#aee6f7","coral alga coral alga bolhas"],marAlto:["#2f8fc9","#1b629f","#6fb8e6","#dff2ff","onda onda"],noite:["#5d8f5a","#4a3a4a","#2c3f7d","#8f8fd0","arvore lua cogumelo"],teia:["#8fbf6a","#7d5a35","#8fb6ee","#f0eaff","teia capim cogumelo"],vulcao:["#a3b86a","#7a5140","#ffab7a","#ffe9c9","vulcao samambaia pedra samambaia"],magia:["#7a6be0","#4b3ea8","#4a55c9","#c9d4ff","estrelas"]},Ne=(n,e,t=0,i=0,s=0,r=[1,1,1],a=[0,0,0])=>{let o=new et(n,e.isMaterial?e:tn(e,.7));return o.position.set(t,i,s),o.scale.set(...r),o.rotation.set(...a),o.castShadow=o.receiveShadow=!0,o},Et=new Xr(1,3),Kt=new Wt(1,1,1,18),Uc=new Ur(1,1,16),qx=new di(1,.12,8,28),Mt=(...n)=>{let e=new Dt;return e.add(...n),e},Yx={flor:n=>{let e=["#ff6f91","#ffd23f","#ffffff"][n%3],t=Mt(Ne(Kt,"#4b9b3f",0,.16,0,[.02,.32,.02]),Ne(Et,n%3===1?"#e8792e":"#ffc93c",0,.34,0,[.06,.05,.06]));for(let i=0;i<5;i++){let s=i/5*6.283;t.add(Ne(Et,e,Math.cos(s)*.085,.335,Math.sin(s)*.085,[.065,.035,.065]))}return t},capim:()=>Mt(...[-.09,0,.09].map((n,e)=>Ne(Uc,"#57a83f",n,.15,e*.03,[.045,.32,.045],[0,0,-n*3]))),capimseco:()=>Mt(...[-.12,-.04,.05,.13].map((n,e)=>Ne(Uc,"#cfa043",n,.18,e%2*.06,[.035,.4,.035],[0,0,-n*3]))),arbusto:()=>Mt(Ne(Et,"#4fa548",0,.2,0,[.34,.28,.3]),Ne(Et,"#5cb653",.24,.15,.1,[.22,.2,.22]),Ne(Et,"#459a40",-.24,.14,.05,[.22,.19,.22])),pedra:()=>Mt(Ne(Et,"#a9a5a0",0,.1,0,[.24,.17,.2]),Ne(Et,"#bcb8b2",.2,.06,.1,[.12,.09,.12])),cerca:()=>Mt(...[-.4,0,.4].map(n=>Ne(Kt,"#fff7e6",n,.28,0,[.05,.56,.05])),Ne(Kt,"#fff7e6",0,.4,0,[.035,1.1,.035],[0,0,1.571]),Ne(Kt,"#fff7e6",0,.2,0,[.035,1.1,.035],[0,0,1.571])),feno:()=>Mt(Ne(Kt,"#ecc255",0,.27,0,[.27,.46,.27],[1.571,0,.4])),acacia:()=>Mt(Ne(Kt,"#8a5a34",0,.6,0,[.07,1.2,.07],[0,0,.1]),Ne(Et,"#7fa83f",-.08,1.28,0,[.68,.19,.55]),Ne(Et,"#8fb84a",.2,1.42,.05,[.42,.15,.38])),arvore:()=>Mt(Ne(Kt,"#8a5a34",0,.4,0,[.11,.8,.11]),Ne(Et,"#3f9446",0,1.1,0,[.5,.52,.5]),Ne(Et,"#4ea852",.26,.92,.15,[.32,.3,.32])),pinheiro:()=>Mt(Ne(Kt,"#7a5232",0,.15,0,[.07,.3,.07]),...[0,1,2].map(n=>Ne(Uc,"#e4f4f8",0,.5+n*.28,0,[.4-n*.1,.46,.4-n*.1]))),cogumelo:()=>Mt(Ne(Kt,"#fff3e0",0,.11,0,[.055,.22,.055]),Ne(Et,"#e6483f",0,.23,0,[.16,.1,.16]),Ne(Et,"#fff",.06,.31,.06,[.03,.02,.03]),Ne(Et,"#fff",-.07,.3,.04,[.025,.02,.025])),cacto:()=>Mt(Ne(new Vn(.13,.62,6,14),"#4f9f57",0,.42,0),Ne(new Vn(.07,.2,6,12),"#4f9f57",.23,.5,0),Ne(Kt,"#4f9f57",.14,.4,0,[.065,.2,.065],[0,0,1.571]),Ne(Et,"#ff7fa3",0,.9,0,[.07,.06,.07])),palmeira:()=>{let n=Mt(Ne(Kt,"#a8743f",.05,.6,0,[.07,1.25,.07],[0,0,-.12]),Ne(Et,"#7a4b26",.16,1.16,.08,[.08,.08,.08]));for(let e=0;e<6;e++){let t=e/6*6.283;n.add(Ne(Et,"#4fae55",.13+Math.cos(t)*.3,1.2,Math.sin(t)*.3,[.34,.035,.11],[0,-t,-.34]))}return n},poca:()=>Mt(Ne(Kt,new bt({color:"#4fbbe6",roughness:.1}),0,.012,0,[.62,.02,.44])),toco:()=>Mt(Ne(Kt,"#9c6a3c",0,.14,0,[.17,.28,.17]),Ne(Kt,"#e9c691",0,.285,0,[.15,.02,.15])),junco:()=>Mt(...[-.08,.02,.12].map((n,e)=>Mt(Ne(Kt,"#5a9a45",n,.3,e*.05,[.015,.6,.015]),Ne(new Vn(.035,.1,4,8),"#8a5530",n,.6,e*.05)))),concha:()=>Mt(Ne(Et,"#ffc1b0",0,.06,0,[.13,.07,.11]),Ne(Et,"#fff0e4",.3,.04,.1,[.07,.04,.07])),bloco:n=>Mt(Ne(new Jt(1,1,1),new bt({color:"#c4ecff",roughness:.12}),0,.2,0,[.4,.42,.36],[0,n*.7,0]),Ne(new Jt(1,1,1),"#e4f8ff",.24,.12,.16,[.24,.24,.24],[0,.5,0])),coral:n=>{let e=n%2?"#ff7a8c":"#ff9d4d";return Mt(...[[0,.28,0,.56],[-.17,.22,.5,.36],[.17,.24,-.5,.4],[.05,.4,-.7,.24]].map(([t,i,s,r])=>Ne(new Vn(.055,r,6,10),e,t,i,0,[1,1,1],[0,0,s])))},alga:()=>Mt(...[-.1,.02,.14].map((n,e)=>{let t=Ne(new Vn(.04,.6+e*.15,5,8),"#3fb06a",n,.35,e*.06,[1,1,.4]);return t.userData.dan=e,t})),bolhas:()=>Mt(...[...Array(9)].map((n,e)=>{let t=Ne(Et,new bt({color:"#e8fbff",transparent:!0,opacity:.55,roughness:.05}),(e%3-1)*.3,.4+e*.25,e%2*.4,Array(3).fill(.035+e%3*.02));return t.castShadow=!1,t.userData.sobe=.35+e%4*.1,t})),onda:n=>Mt(Ne(Et,"#4aa9dd",0,.02,0,[.5,.16,.24]),Ne(Et,"#eafaff",.05,.13,.06,[.3,.06,.13])),lua:()=>{let n=Ne(Et,new bt({color:"#fff3c4",emissive:"#ffe08a",emissiveIntensity:.7}),0,2.7,-.6,[.36,.36,.36]);return n.castShadow=!1,Mt(n)},teia:()=>{let n=new bt({color:"#ffffff"}),e=Mt(...[.3,.55,.8,1.05].map(t=>{let i=Ne(new di(t,.011,5,8),n);return i.castShadow=!1,i}),...[0,1,2,3].map(t=>{let i=Ne(Kt,n,0,0,0,[.01,2.2,.01],[0,0,t*.785]);return i.castShadow=!1,i}));return e.children.forEach(t=>{t.position.y+=1.15,t.position.z-=.3}),e},vulcao:()=>Mt(Ne(new Wt(.24,.8,1.15,20),"#8a5a48",0,.55,0),Ne(Kt,new bt({color:"#ff6a2a",emissive:"#ff4a00",emissiveIntensity:.9}),0,1.13,0,[.2,.04,.2]),Ne(Et,"#fff3ea",.05,1.5,0,[.2,.15,.18]),Ne(Et,"#fffaf5",.22,1.75,0,[.26,.19,.22])),samambaia:()=>Mt(...[0,1,2,3,4].map(n=>{let e=n/5*6.283;return Ne(Et,"#4f9e4a",Math.cos(e)*.2,.2,Math.sin(e)*.2,[.26,.03,.08],[0,-e,.5])})),estrelas:()=>Mt(...[...Array(10)].map((n,e)=>{let t=Ne(new Yr(1),new bt({color:"#ffe28a",emissive:"#ffc93c",emissiveIntensity:.6}),Math.cos(e*2.4)*(1.2+e*.12),.5+e*37%20*.12,-.8+Math.sin(e*2.4)*.8,Array(3).fill(.045+e%3*.02));return t.castShadow=!1,t.userData.gira=1+e%3,t}))},Nc=class{constructor(e){this.r=Md(e,"palco"),this.r.setClearColor(0,0),this.cena=new Yi,this.cam=new Qt(30,1,.1,60),bd(this.cena,this.r),this.micro=new Dc,this.cena.add(this.micro.grupo),this.lugar=new Dt,this.cena.add(this.lugar),this.bicho=null,this.pos={m:[0,0],b:[0,0],em:1,eb:1},this.gBicho=new Dt,this.cena.add(this.gBicho),this.modo="sozinho",this.t=0,this.quadros=[];let t=220,i=new Jt(.075,.012,.05);this.conf=new Hn(i,new bt({roughness:.5}),t),this.conf.frustumCulled=!1,this.conf.count=0,this.cena.add(this.conf),this.pc=[],this.agua=new Hn(new jn(.045,8,6),new bt({color:"#d3f3ff",roughness:.1,transparent:!0,opacity:.85}),70),this.agua.count=0,this.agua.frustumCulled=!1,this.cena.add(this.agua),this.pa=[],this.res=Math.min(devicePixelRatio||1,2),addEventListener("resize",()=>this.mede()),this.mede(),this.muda("magia"),this.ult=performance.now(),this.r.setAnimationLoop(()=>this.quadro())}mede(){let e=innerWidth,t=innerHeight;this.emPe=t>e*1.02,this.r.setPixelRatio(this.res),this.r.setSize(e,t,!1),this.cam.aspect=e/t,this.ajusta(!0)}ajusta(e){let t=this.modo!=="sozinho",i=Math.tan(15*Math.PI/180),s=this.cam.aspect,r=this.emPe?.755:.73,a=t?this.emPe?3.75:6.5:this.emPe?2.7:5.9,o=Math.max(this.emPe?t?6.4:6.6:4.55,a/s),l=o/(2*i);this.pos=t?this.emPe?{m:[-1,-1.3],b:[.32,.35],em:.8,eb:1.02}:{m:[-2.1,-.15],b:[1.05,.1],em:.92,eb:1.1}:{m:this.emPe?[0,0]:[-1.6,0],b:[this.emPe?0:1.4,0],em:this.emPe?1.05:1.06,eb:1},this.alvo={d:l,y:(r-.5)*o},(e||!this.camd)&&(this.camd=l,this.camy=this.alvo.y,this.micro.grupo.position.set(this.pos.m[0],0,this.pos.m[1])),this.cam.updateProjectionMatrix()}muda(e){if(this.nomeLugar===e)return;this.nomeLugar=e;let t=ua[e]||ua.jardim,i=this.lugar;i.traverse(h=>{h.isMesh&&([Et,Kt,Uc,qx].includes(h.geometry)||h.geometry.dispose(),h.material.dispose())}),i.clear();let s=[[0,0],[3.25,0],[3.42,-.05],[3.46,-.16],[3.36,-.3],[3,-.62],[2.1,-.92],[0,-1.06]].map(h=>new le(...h)).reverse(),r=new et(new qr(s,56),new bt({roughness:.85,vertexColors:!0})),a=r.geometry.attributes.position,o=new Float32Array(a.count*3),l=new Ye(t[0]),c=new Ye(t[1]);for(let h=0;h<a.count;h++)(a.getY(h)>-.2?l:c).toArray(o,h*3);r.geometry.setAttribute("color",new Vt(o,3)),r.receiveShadow=!0,r.scale.set(.93,1,.7),i.add(r);let u=t[4].split(" "),d=[[-2.75,-.5],[2.75,-.65],[-.6,-1.75],[1.5,-1.8],[-2.95,.35],[2.6,.8]];u.forEach((h,f)=>{let m=Yx[h](f),[_,g]=h==="teia"||h==="vulcao"?[1,-1.75]:h==="poca"?[2.2,.95]:h==="bolhas"?[2.3,-.9]:h==="lua"?[-2,-2.2]:h==="estrelas"?[0,0]:d[f%6];m.position.set(_,0,g),i.add(m)}),document.documentElement.style.setProperty("--ceu1",t[2]),document.documentElement.style.setProperty("--ceu2",t[3]),document.body.dataset.noite=e==="noite"||e==="magia"?"1":""}async mostra(e,t,{lugar:i=!0,figura:s=Nh(e)}={}){let r=this.vez=(this.vez||0)+1,a=await(s?yd(e,s,Fh(t)).catch(()=>Uh(e,t)):Uh(e,t));if(r!==this.vez)return a.solta(),null;this.some(),this.vez=r,this.bicho=a,this.modo="dois",this.ajusta(),i&&this.muda(a.r.chao||"jardim");let o=a.caixa.getSize(new I),l=Math.min(2.12/o.y,2.55/Math.max(o.x,o.z));return a.esc=Math.min(1.55,l)*(e==="elefante"||e==="baleia"?1:.96),a.nasce=0,a.cx=-(a.caixa.min.x+a.caixa.max.x)/2,a.chao=a.r.nada||a.r.voa?0:-Math.max(0,a.caixa.min.y),this.gBicho.rotation.y=a.r.giro??-.62,this.giro=0,a.grupo.position.x=a.cx,this.gBicho.add(a.grupo),this.estoura(34),a}some(){this.vez=(this.vez||0)+1,this.bicho&&(this.bicho.solta(),this.bicho=null)}sozinho(e="magia"){this.some(),this.modo="sozinho",this.ajusta(),this.muda(e)}estoura(e=40,t=["#ffd84a","#fff2a8","#ffffff"]){let[i,s]=this.pos.b;for(let r=0;r<(Sd?e/4:e);r++)this.solto([i,1,s],[(Math.random()-.5)*5,1+Math.random()*4,(Math.random()-.5)*4],t,.9)}confete(){if(Sd)return this.estoura(30,["#ff5a5f","#ffd23f","#3fae6b","#2f8fd8","#ff8fc0"]);for(let e=0;e<150;e++)this.solto([(Math.random()-.5)*7,2.4+Math.random()*3.6,(Math.random()-.5)*3],[(Math.random()-.5)*1.2,.6+Math.random(),(Math.random()-.5)*.8],["#ff5a5f","#ffd23f","#3fae6b","#2f8fd8","#ff8fc0","#ffffff"],5,1.1)}solto(e,t,i,s,r=6){this.pc.length>215&&this.pc.shift(),this.pc.push({p:e,v:t,r:[Math.random()*6,Math.random()*6,0],c:new Ye(i[Math.floor(Math.random()*i.length)]),vida:s,g:r,t:0})}quadro(){let e=performance.now(),t=(e-this.ult)/1e3,i=Math.min(.05,t);this.ult=e,this.t+=i;let s=Math.min(1,i*5),r=this.micro.grupo;if(t<1&&this.quadros.push(t),this.quadros.length>90){let h=this.quadros.reduce((f,m)=>f+m)/this.quadros.length;if(this.quadros=[],h>.11&&this.res<=.8&&(this.arrasta=(this.arrasta||0)+1)>=3)return this.lento?.();h>.03&&this.res>.8&&(this.res=Math.max(.75,this.res*.8),this.mede())}this.camd+=(this.alvo.d-this.camd)*s,this.camy+=(this.alvo.y-this.camy)*s,this.cam.position.set(Math.sin(this.t*.22)*.22,this.camy+.95,this.camd),this.cam.lookAt(0,this.camy,0),r.position.x+=(this.pos.m[0]-r.position.x)*s,r.position.z+=(this.pos.m[1]-r.position.z)*s,r.scale.setScalar(r.scale.x+(this.pos.em-r.scale.x)*s);let a=this.bicho?this.emPe?.28:.42:this.emPe?0:.3;r.rotation.y+=(a-r.rotation.y)*s,this.micro.anima(i);let o=this.bicho;if(o){o.nasce=Math.min(1,o.nasce+i*1.9);let h=o.nasce,f=h<1?1+2.7*(h-1)**3+1.7*(h-1)**2:1;if(this.gBicho.scale.setScalar(Math.max(.001,f)*o.esc*this.pos.eb),this.gBicho.position.set(this.pos.b[0],o.chao*o.esc*this.pos.eb,this.pos.b[1]),this.gBicho.rotation.y=(o.r.giro??-.62)+(this.giro||0),o.anima(i),(o.r.gesto==="esguicha"||o.nome==="elefante")&&o.forca>.5&&Math.sin(this.t*1.5)>.1&&this.pa.length<66){let m=o.nome==="elefante"?o.osso.tromba3.obj:o.osso.corpo.obj,_=m.localToWorld(o.nome==="elefante"?new I(.2,-.26,0):new I(.35,.66,0));for(let g=0;g<2;g++)this.pa.push({p:_.toArray(),v:o.nome==="elefante"?[.8+Math.random()*.7,2+Math.random(),(Math.random()-.5)*.9]:[(Math.random()-.5)*1.3,2.6+Math.random()*.8,(Math.random()-.5)*1.3],t:0})}}let l=new Qe,c=new Sn,u=new mn,d=new I(1,1,1);this.pc=this.pc.filter(h=>(h.t+=i)<h.vida&&h.p[1]>-1.4),this.pc.forEach((h,f)=>{h.v[1]-=h.g*i,h.g<2&&(h.v[1]=Math.max(-1.5,h.v[1]),h.p[0]+=Math.sin(h.t*4+f)*i*.5),h.p=h.p.map((m,_)=>m+h.v[_]*i),u.set(h.r[0]+h.t*6,h.r[1]+h.t*4,0),l.compose(new I(...h.p),c.setFromEuler(u),d.setScalar(Math.min(1,(h.vida-h.t)*3)*1.25)),this.conf.setMatrixAt(f,l),this.conf.setColorAt(f,h.c)}),this.conf.count=this.pc.length,this.conf.instanceMatrix.needsUpdate=!0,this.conf.instanceColor&&(this.conf.instanceColor.needsUpdate=!0),this.pa=this.pa.filter(h=>(h.t+=i)<1.3&&h.p[1]>0),this.pa.forEach((h,f)=>{h.v[1]-=6*i,h.p=h.p.map((m,_)=>m+h.v[_]*i),l.compose(new I(...h.p),c.identity(),d.setScalar(1)),this.agua.setMatrixAt(f,l)}),this.agua.count=this.pa.length,this.agua.instanceMatrix.needsUpdate=!0,this.lugar.traverse(h=>{let f=h.userData;f.sobe&&(h.position.y+=f.sobe*i,h.position.y>3&&(h.position.y=.2)),f.gira&&(h.rotation.y+=f.gira*i),f.dan!==void 0&&(h.rotation.z=Math.sin(this.t*1.6+f.dan)*.14)}),this.r.render(this.cena,this.cam)}};var Ue,os,er,zc,Rd=()=>window.VERSAO||1,Fc=new Map,_n={nivel:0,falando:!1,mudo:!1};async function cs(){if(!Ue){Ue=new(window.AudioContext||window.webkitAudioContext),os=Ue.createDynamicsCompressor(),os.connect(Ue.destination),er=Ue.createAnalyser(),er.fftSize=512,er.connect(os),zc=new Float32Array(512);try{navigator.audioSession&&(navigator.audioSession.type="playback")}catch{}}return Ue.state!=="running"&&await Promise.race([Ue.resume(),new Promise(n=>setTimeout(n,400))]),Ue}var Cd=()=>Ue?.state==="running";document.addEventListener("visibilitychange",()=>{Ue&&(document.hidden?Ue.suspend():Ue.resume())});function Id(){if(!_n.falando||!er)return _n.falando==="nav"?.35+Math.abs(Math.sin(performance.now()/90))*.5:0;er.getFloatTimeDomainData(zc);let n=0;for(let e of zc)n+=e*e;return Math.min(1,Math.sqrt(n/zc.length)*5.5)}async function Pd(n){Fc.has(n)||Fc.set(n,(async()=>{let e=await fetch(/^[npq]-x/.test(n)?`/api/fala/${n}`:`/falas/${n}.mp3?v=${Rd()}`);if(!e.ok)throw new Error("sem grava\xE7\xE3o");return Ue.decodeAudioData(await e.arrayBuffer())})());try{return await Fc.get(n)}catch(e){throw Fc.delete(n),e}}var zh=(...n)=>{Ue&&n.forEach(e=>Pd(e).catch(()=>{}))},Bh=null,fa=0;function xn(){fa++;try{Bh?.stop()}catch{}Bh=null,_n.falando=!1;try{speechSynthesis.cancel()}catch{}}async function Ot(...n){xn();let e=fa;if(!Ue)return!1;for(let t of n.flat()){let i=t.id||t,s=null;try{s=await Pd(i)}catch{}if(e!==fa||(s?await new Promise(r=>{let a=Bh=Ue.createBufferSource();a.buffer=s,a.connect(er),_n.falando=!0,a.onended=r,a.start(),setTimeout(r,s.duration*1e3+900)}):t.texto&&"speechSynthesis"in window&&await new Promise(r=>{let a=new SpeechSynthesisUtterance(t.texto);a.lang="pt-BR",a.pitch=1.2,a.rate=.95;let o=speechSynthesis.getVoices().find(l=>/^pt[-_]BR/i.test(l.lang));o&&(a.voice=o),_n.falando="nav",a.onend=a.onerror=r,speechSynthesis.speak(a),setTimeout(r,6e3)}),_n.falando=!1,e!==fa)||(await new Promise(r=>setTimeout(r,90)),e!==fa))return!1}return!0}var Ld=n=>440*2**((n-69)/12);function Wn(n,e,t,{tipo:i="triangle",v:s=.2,sobe:r=.008,cai:a=.12,brilho:o=0}={}){let l=Ue.createOscillator(),c=Ue.createGain();l.type=i,l.frequency.value=Ld(n),c.gain.setValueAtTime(0,e),c.gain.linearRampToValueAtTime(s,e+r),c.gain.setValueAtTime(s*.75,e+Math.max(r,t-a)),c.gain.exponentialRampToValueAtTime(8e-4,e+t+a),l.connect(c).connect(os),l.start(e),l.stop(e+t+a+.05),o&&Wn(n+12,e,t*.6,{tipo:"sine",v:s*o})}function js(n,e,t=.14){for(let[i,s]of[[1,1],[2.76,.35],[5.4,.12]]){let r=Ue.createOscillator(),a=Ue.createGain();r.frequency.value=Ld(n)*i,a.gain.setValueAtTime(t*s,e),a.gain.exponentialRampToValueAtTime(5e-4,e+.9/i),r.connect(a).connect(os),r.start(e),r.stop(e+1)}}var Oc;function Qs(n,e,t,i,s=1,r="bandpass"){if(!Oc){Oc=Ue.createBuffer(1,Ue.sampleRate,Ue.sampleRate);let c=Oc.getChannelData(0);for(let u=0;u<c.length;u++)c[u]=Math.random()*2-1}let a=Ue.createBufferSource(),o=Ue.createBiquadFilter(),l=Ue.createGain();a.buffer=Oc,a.loop=!0,o.type=r,o.frequency.value=t,o.Q.value=s,l.gain.setValueAtTime(i,n),l.gain.exponentialRampToValueAtTime(5e-4,n+e),a.connect(o).connect(l).connect(os),a.start(n,Math.random()*.5),a.stop(n+e+.02)}var Bc=(n,e=.5)=>{let t=Ue.createOscillator(),i=Ue.createGain();t.frequency.setValueAtTime(150,n),t.frequency.exponentialRampToValueAtTime(45,n+.14),i.gain.setValueAtTime(e,n),i.gain.exponentialRampToValueAtTime(.001,n+.2),t.connect(i).connect(os),t.start(n),t.stop(n+.22)},Oh=(n,e=.3)=>[0,.011,.024].forEach(t=>Qs(n+t,.09,1500,e,.9)),nt={pop:()=>Ue&&(Wn(76,Ue.currentTime,.04,{tipo:"sine",v:.16}),Wn(83,Ue.currentTime+.05,.05,{tipo:"sine",v:.13})),sim:()=>Ue&&[72,76,79].forEach((n,e)=>js(n,Ue.currentTime+e*.06,.11)),nao:()=>Ue&&[67,62].forEach((n,e)=>Wn(n,Ue.currentTime+e*.1,.1,{v:.16})),ouvindo:()=>Ue&&(js(84,Ue.currentTime,.07),js(88,Ue.currentTime+.09,.07)),magica:()=>{if(Ue)for(let n=0;n<12;n++)js([72,74,76,79,81,84][n%6]+12*Math.floor(n/6),Ue.currentTime+n*.045,.06)},tambor:(n=1.5)=>{if(!Ue)return;let e=Ue.currentTime;for(let t=0;t<n*22;t++)Qs(e+t/22,.06,260+t*6,.1+.22*t/(n*22),.8);Bc(e+n,.6),Qs(e+n,.7,6500,.16,.4,"highpass")},micro:()=>{if(!Ue)return;let n=Ue.currentTime+.03;[[67,0],[67,.14],[72,.28],[76,.42],[74,.63],[79,.84]].forEach(([e,t],i)=>{Wn(e,n+t,i>4?.34:.12,{tipo:"square",v:.055}),Wn(e-12,n+t,.1,{v:.13})}),[0,.28,.56,.84].forEach(e=>Bc(n+e,.3)),Oh(n+1.05,.16)},vitoria:()=>{if(!Ue)return 0;let n=Ue.currentTime+.04,e=60/138,t=s=>n+s*e,i=[[67,0,.5],[67,.5,.25],[67,.75,.25],[72,1,1],[76,2,.75],[74,2.75,.25],[72,3,1],[69,4,.5],[72,4.5,.5],[77,5,1],[76,6,.5],[74,6.5,.5],[79,7,1],[79,8,.5],[76,8.5,.5],[79,9,.5],[84,9.5,1],[81,10.5,.5],[79,11,.5],[77,11.5,.5],[76,12,.5],[74,12.5,.5],[79,13,.5],[84,13.5,2.3]];for(let[s,r,a]of i)Wn(s,t(r),a*e*.86,{tipo:"sawtooth",v:.062,cai:.07}),Wn(s,t(r),a*e*.86,{tipo:"square",v:.035,cai:.07}),Wn(s-12,t(r),a*e*.8,{v:.09}),js(s+12,t(r),.05);[[48,[60,64,67],1],[45,[60,64,69],3],[41,[60,65,69],5],[43,[59,62,67],7],[48,[60,64,67],8.5],[41,[60,65,69],10.5],[43,[59,65,67],12.5],[48,[64,67,72],13.5]].forEach(([s,r,a],o,l)=>{let c=l[o+1]?.[2]??16;for(let u=a;u<c-.1;u+=1)Wn(s,t(u),e*.4,{v:.24}),r.forEach(d=>Wn(d,t(u+.5),e*.22,{tipo:"square",v:.022}))});for(let s=1;s<15;s++)Bc(t(s),s%2?.5:.3),s%2===0&&Oh(t(s),.26),Qs(t(s+.5),.04,8e3,.05,.6,"highpass");[0,.5,.75].forEach(s=>Qs(t(s),.1,1900,.16,.7)),Qs(t(13.5),1.5,5500,.2,.4,"highpass"),Bc(t(13.5),.6);for(let s=0;s<14;s++)js([84,88,91,96][s%4]+12*Math.floor(s/8),t(13.6)+s*.07,.06);for(let s=0;s<46;s++)Oh(t(14)+Math.random()*2.2,.035+Math.random()*.05);return 16.5*e}},Hc=null,ln=null,Vc=null,as=null,kc=0,Dd=0,Td=-1e9,je={ok:!1,negado:!1,nivel:0,erro:"",pedindo:!1},Ad=null;function ls(){return je.pedindo=!0,Ad||=$x().finally(()=>{Ad=null,je.pedindo=!1})}async function $x(){if(je.ok)return!0;if(da(),je.negado=!1,je.erro="",!window.isSecureContext||!navigator.mediaDevices?.getUserMedia)return je.negado="https",!1;for(let n of[{echoCancellation:!0,noiseSuppression:!0,autoGainControl:!0,channelCount:1},!0])try{try{navigator.audioSession&&(navigator.audioSession.type="play-and-record")}catch{}let e=Hc=await navigator.mediaDevices.getUserMedia({audio:n});await cs();let t,i=new Promise(r=>{t=r}),s=r=>{Dd=performance.now(),t(!0),as?.(r)};Vc=Ue.createMediaStreamSource(e);try{await Ue.audioWorklet.addModule(`/captura.js?v=${Rd()}`);let r=ln=new AudioWorkletNode(Ue,"captura",{numberOfOutputs:0});ln.port.onmessage=a=>{r===ln&&s(a.data)}}catch(r){je.erro="worklet: "+r.message;let a=ln=Ue.createScriptProcessor(1024,1,1);ln.port={postMessage(){}},ln.onaudioprocess=o=>{a===ln&&s(o.inputBuffer.getChannelData(0).slice())},ln.connect(Ue.destination)}if(Vc.connect(ln),e.getAudioTracks()[0].onended=()=>{e===Hc&&(je.ok=!1,da())},await Promise.race([i,new Promise(r=>setTimeout(r,7e3,!1))]))return pa=.004,je.ok=!0;je.negado="mudo",je.erro=`som n\xE3o chegou (${Ue.state}, ${Ue.sampleRate} Hz)`,da()}catch(e){if(da(),je.erro=`${e.name}: ${e.message}`,je.negado=e.name==="NotAllowedError"?/system/i.test(e.message)?"sistema":/dismiss/i.test(e.message)?"fechou":"negado":e.name==="NotFoundError"?"falta":"ocupado",e.name==="NotAllowedError"||e.name==="NotFoundError")return!1}return!1}function da(){let n=Hc;if(Hc=null,ln){ln.port.onmessage=null,ln.onaudioprocess=null;try{ln.port.postMessage("fim"),ln.disconnect()}catch{}ln=null}try{Vc?.disconnect()}catch{}Vc=null,n?.getTracks().forEach(e=>e.stop())}function Gc(){hn(),je.ok=!1,da()}async function kh(){return Gc(),ls()}function hn(){kc++,as=null,je.nivel=0}var pa=.004;function ma({espera:n=9,maximo:e=3.6,comecou:t,calado:i}={}){if(hn(),!je.ok)return Promise.resolve(null);let s=kc;return new Promise(r=>{let a=[],o=[],l=performance.now(),c=0,u=0,d=0,h=0,f=0,m=p=>{as===g&&(as=null),je.nivel=0,r(p)},_=setInterval(()=>{let p=performance.now();if(s!==kc)clearInterval(_),m(null);else if(p-Math.max(l,Dd)>3500||c>6&&p-Td>6e4||p-l>(n+e+3)*1e3){if(clearInterval(_),as=null,c>6&&(Td=p),document.hidden)return m(null);console.info("microfone parado: religando"),kh().finally(()=>m(null))}},80),g=async p=>{if(s!==kc)return;if(i&&_n.falando){a.length=o.length=0,u=f=d=h=0;return}let v=p.length/Ue.sampleRate,y=0;for(let w of p)y+=w*w;let x=Math.sqrt(y/p.length);je.nivel=Math.min(1,x*9),h+=v,c=x===0?c+v:0;let T=x>Math.max(.011,Math.min(.045,pa*3.2));if(!u){for(pa+=(Math.min(x,.03)-pa)*(x<pa?.12:.012),a.push(p);a.length*v>.4;)a.shift();f=T?f+v:Math.max(0,f-v),f>.07?(u=v,o.push(...a),t?.()):h>n&&(clearInterval(_),m(null));return}o.push(p),u+=v,d=T?0:d+v,(d>.62||u>e)&&(clearInterval(_),as=null,m(await Zx(o).catch(()=>null)))};as=g})}async function Zx(n){let e=n.reduce((u,d)=>u+d.length,0),t=Ue.createBuffer(1,e,Ue.sampleRate),i=t.getChannelData(0),s=0;for(let u of n)i.set(u,s),s+=u.length;let r=new OfflineAudioContext(1,Math.ceil(e*16e3/Ue.sampleRate),16e3),a=r.createBufferSource();a.buffer=t,a.connect(r.destination),a.start();let o=(await r.startRendering()).getChannelData(0),l=new DataView(new ArrayBuffer(44+o.length*2)),c=(u,d)=>[...d].forEach((h,f)=>l.setUint8(u+f,h.charCodeAt(0)));c(0,"RIFF"),l.setUint32(4,36+o.length*2,!0),c(8,"WAVEfmt "),l.setUint32(16,16,!0),l.setUint16(20,1,!0),l.setUint16(22,1,!0),l.setUint32(24,16e3,!0),l.setUint32(28,32e3,!0),l.setUint16(32,2,!0),l.setUint16(34,16,!0),c(36,"data"),l.setUint32(40,o.length*2,!0);for(let u=0;u<o.length;u++)l.setInt16(44+u*2,Math.max(-1,Math.min(1,o[u]))*32767,!0);return l.buffer}var Ut,hs="",Bt=null,ut=n=>document.querySelector(n),Xc=(n,e)=>Ut.api("adulto/"+n,e,hs?{"X-Sessao":hs}:{}),Ud=0;function _a(n,e){let t=ut("#aviso");t.textContent=n,t.className="on"+(e?" ruim":""),clearTimeout(Ud),Ud=setTimeout(()=>t.className="",4200)}function Hh(){return new Promise(n=>{let e=6+Math.floor(Math.random()*4),t=6+Math.floor(Math.random()*4),i=ut("#porta");Ut.api("adulto/pin").then(({tem_pin:s})=>{let r=s&&!hs;i.innerHTML=`<form method="dialog"><h2>S\xF3 para adultos</h2><label>${r?"Digite o PIN":`Quanto \xE9 ${e} \xD7 ${t}?`}<input inputmode="numeric" autocomplete="off" maxlength="8" ${r?'type="password"':""}></label><p class="erro"></p><div><button type="button" class="b2" value="x">Voltar</button><button class="b1">Entrar</button></div></form>`;let a=i.querySelector("form"),o=i.querySelector("input"),l=c=>{i.close(),n(c)};i.querySelector(".b2").onclick=()=>l(!1),i.oncancel=()=>n(!1),a.onsubmit=async c=>{if(c.preventDefault(),r)try{hs=(await Ut.api("adulto/entra",{pin:o.value})).sessao,l(!0)}catch(u){a.querySelector(".erro").textContent=u.message,o.value=""}else+o.value===e*t?l(!0):(a.querySelector(".erro").textContent="N\xE3o \xE9 esse n\xFAmero.",o.value="")},i.showModal(),o.focus()}).catch(()=>n(!1))})}async function qc(n){try{return await n()}catch(e){if(e.status===401){if(hs="",await Hh())return qc(n)}else _a(e.message,!0)}}var Vh=async()=>Bt=await qc(()=>Xc("caderno")),tr=n=>Ut.estado().bichos[n]?.nome||n,Gh=n=>Ut.estado().perguntas[n]||n,ga=(n,e)=>n.map(([t,i])=>`<option value="${t}"${t===e?" selected":""}>${Ut.esc(i)}</option>`).join("");function Wh(n){return n.pergunta?`<li><b>${Ut.esc(Gh(n.pergunta))}</b><ul><li class="s"><i>sim</i><ul>${Wh(n.sim)}</ul></li><li class="n"><i>n\xE3o</i><ul>${Wh(n.nao)}</ul></li></ul></li>`:`<li class="folha">${n.bichos.map(e=>`<span>${Ut.foto(e)}${Ut.esc(tr(e))}</span>`).join("")}</li>`}var Wc=0;function Xh(){let n=Ut.estado(),e=Bt.cfg,t=Bt.placar,i=Bt.bichos.slice().sort((h,f)=>tr(h).localeCompare(tr(f))),s=i.map(h=>[h,tr(h)]),r=t.ultimas.map(h=>`<b class="${h}" title="${h==="micro"?"O Micro acertou":"A crian\xE7a venceu"}"></b>`).join("");ut("#painel").innerHTML=`
<section class="cartoes"><div><b>${t.partidas}</b>partidas</div><div><b>${t.crianca}</b>vit\xF3rias da crian\xE7a</div><div><b>${t.micro}</b>acertos do Micro</div><div><b>${Bt.bichos.length}</b>bichos que ele conhece</div></section>${r?`<p class="ult">\xDAltimas partidas ${r}</p>`:""}
<section><h3>Como jogar</h3><div class="linha"><label>Dificuldade para a crian\xE7a vencer<select id="nivel">${ga([["auto","Autom\xE1tica (equilibra as vit\xF3rias)"],["facil","F\xE1cil: 6 perguntas, 2 palpites"],["normal","Normal: 8 perguntas, 3 palpites"],["dificil","Dif\xEDcil: 12 perguntas, 4 palpites"]],e.nivel)}</select></label><label class="ch"><input type="checkbox" id="ouvir" ${e.ouvir?"checked":""}> Responder falando</label></div>
<p class="dica">${Bt.ouvido?window.isSecureContext?"O som \xE9 analisado aqui no servidor e descartado na hora. Nada \xE9 gravado nem enviado para fora.":"Neste endere\xE7o o navegador n\xE3o libera o microfone. Abra o jogo pelo link com https.":"O reconhecimento de voz n\xE3o est\xE1 instalado neste servidor: o jogo usa s\xF3 os bot\xF5es."}</p></section>
<section><h3>O c\xE9rebro do Micro</h3><p>Rede neural com ${Bt.perguntas.length} entradas (as perguntas), camadas de 128 e 64 neur\xF4nios e ${Bt.bichos.length} sa\xEDdas (os bichos). ${Bt.treinando?"Est\xE1 treinando agora.":`J\xE1 treinou ${Bt.versao} vezes; o \xFAltimo treino levou ${String(Bt.segundos).replace(".",",")} s.`}</p><canvas id="rede" width="900" height="330"></canvas><p class="dica">Toque nas perguntas para responder e ver a rede pensar.</p><div id="teste" class="fichas"></div></section>
<section><h3>O caderno: o que ele aprendeu</h3><p>Se a crian\xE7a se confundiu e ensinou algo errado, corrija aqui.</p><label>Bicho<select id="cb">${ga(s,i[0])}</select></label><div id="fatos" class="fichas"></div><div class="linha"><button class="b2" id="esquece">Esquecer este bicho</button></div></section>
<section><h3>Bicho novo</h3><p>Entra no \xE1lbum. O jogo procura uma foto livre na Wikip\xE9dia e faz uma figurinha dela. S\xF3 o nome do bicho sai deste servidor.</p><form id="fb" class="linha"><label>Nome<input name="nome" maxlength="30" required placeholder="lhama"></label><label>Artigo<select name="artigo"><option value="o">o</option><option value="a">a</option></select></label><label>Outros jeitos de falar<input name="outros" maxlength="90" placeholder="lhaminha, alpaca"></label><button class="b1">Guardar bicho</button></form></section>
${Object.keys(Bt.extras).length?`<section><h3>Figuras dos bichos novos</h3><p>Escolha a que ficou melhor. Vale conferir antes de a crian\xE7a ver: as fotos v\xEAm de um acervo p\xFAblico.</p><div id="figs">${Object.entries(Bt.extras).map(([h,f])=>`<div class="figb" data-b="${h}"><b>${Ut.esc(f.nome)}</b><div class="opcoes">${f.figuras.map((m,_)=>`<button type="button" data-k="${_}" class="${_===f.usa?"usa":""}" aria-label="Usar esta figura"><img src="${m.img}" alt=""></button>`).join("")}<button type="button" data-k="-1" class="${f.usa===-1?"usa":""}">Sem figura</button></div><p class="dica">${f.procurando?"Procurando\u2026":f.porque?Ut.esc(f.porque[0].toUpperCase()+f.porque.slice(1))+".":f.figuras[f.usa]?`Foto: ${Ut.esc(f.figuras[f.usa].autor)}${f.figuras[f.usa].licenca?`, ${Ut.esc(f.figuras[f.usa].licenca)}`:""}${/^https:\/\/commons\.wikimedia\.org\//.test(f.figuras[f.usa].pagina)?`, <a href="${Ut.esc(f.figuras[f.usa].pagina)}" target="_blank" rel="noopener">Wikimedia Commons</a>. Recortada e pintada pelo jogo`:""}.`:""}</p><div class="linha"><button type="button" class="b2 busca">Procurar de novo</button><label class="b2 envia">Usar uma foto minha<input type="file" accept="image/*" hidden></label></div></div>`).join("")}</div></section>`:""}
<section><h3>Pergunta nova</h3><p>Como na revista: uma pergunta que separa dois bichos.</p><form id="fp" class="linha"><label class="largo">Pergunta<input name="texto" maxlength="90" required placeholder="Ele cospe quando fica bravo?"></label><label>\xC9 sim para<select name="sim">${ga(s,i[0])}</select></label><label>\xC9 n\xE3o para<select name="nao">${ga(s,i[1])}</select></label><button class="b1">Guardar pergunta</button></form></section>
<section><h3>A \xE1rvore do conhecimento</h3><p>O mesmo desenho da p\xE1gina da revista, feito com o que o Micro sabe hoje.</p><ul class="arvore">${Wh(Bt.arvore)}</ul></section>
<section><h3>Recome\xE7ar</h3><p>Apaga o que ele aprendeu e escolhe com quantos bichos ele nasce.</p><div class="linha"><select id="como">${ga([["revista","Como na revista: 2 bichos e 1 pergunta"],["filhote","Filhote: 12 bichos"],["sabida","Sabido: os 42 bichos"]],e.comeco)}</select><button class="b2" id="recomeca">Recome\xE7ar</button><button class="b2" id="tudo">Ensinar os 42 sem apagar</button><button class="b2" id="zera">Zerar o placar</button></div></section>
<section><h3>PIN</h3><form id="fpin" class="linha"><label>${Bt.tem_pin?"Trocar o PIN (vazio = tirar)":"Criar um PIN de 4 a 8 n\xFAmeros"}<input name="pin" inputmode="numeric" maxlength="8" pattern="[0-9]*" autocomplete="off"></label><button class="b1">Guardar PIN</button></form><p class="dica">Recomendado se o jogo estiver aberto na internet: sem PIN, quem tiver o link pode mudar o que ele aprendeu.</p></section>
<section><h3>Sobre</h3><p>Recria\xE7\xE3o de \u201CMagia Animal\u201D, programa em BASIC para micros de 8 bits publicado em fasc\xEDculos brasileiros de computa\xE7\xE3o (listagem para a linha Apple, com adapta\xE7\xE3o para a linha Sinclair). O programa original come\xE7ava com dois bichos e uma pergunta, e crescia a cada erro. Aqui a \xE1rvore virou uma rede neural.</p><p class="dica">Vers\xE3o ${window.VERSAO}. Roda inteiro neste servidor, sem depender de nenhuma IA de fora; a internet s\xF3 \xE9 usada para achar a figura dos bichos novos. Recorte: silueta, U\xB2-Net (Apache 2.0). Voz: Kokoro-82M (Apache 2.0). Ouvido: NVIDIA FastConformer em portugu\xEAs (CC BY 4.0). Desenhos das perguntas: Fluent Emoji, Microsoft (MIT). Letra: Baloo 2 (OFL). 3D: three.js (MIT).</p></section>`;let a=async(h,f,m)=>{let _=await qc(()=>Xc(h,f));return _&&(_a(m),await Ut.recarrega()),_},o=async()=>{let h=ut("#painel").scrollTop;await Vh()&&(Xh(),ut("#painel").scrollTop=h)};ut("#nivel").onchange=h=>a("config",{nivel:h.target.value},"Dificuldade guardada"),ut("#ouvir").onchange=h=>a("config",{ouvir:h.target.checked},h.target.checked?"Microfone ligado":"Microfone desligado");let l=()=>{let h=ut("#cb").value,f=Bt.crencas[h]||{};ut("#fatos").innerHTML=Bt.perguntas.map(m=>{let _=f[m]||0,g=_>.15?"s":_<-.15?"n":"t";return`<button type="button" class="${g}" data-q="${m}">${Ut.esc(Gh(m))} <b>${{s:"sim",n:"n\xE3o",t:"n\xE3o sabe"}[g]}</b></button>`}).join(""),ut("#fatos").querySelectorAll("button").forEach(m=>m.onclick=async()=>{let _=m.className==="s"?-1:m.className==="n"?0:1;await a("corrige",{bicho:h,pergunta:m.dataset.q,valor:_},"Corrigido")&&((Bt.crencas[h]||={})[m.dataset.q]=_,l())})};if(ut("#cb").onchange=l,l(),ut("#esquece").onclick=async()=>{let h=ut("#cb").value;confirm(`O Micro vai esquecer ${tr(h)}. Continuar?`)&&await a("esquece",{bicho:h,apagar:!0},"Esquecido")&&o()},ut("#fb").onsubmit=async h=>{h.preventDefault();let f=new FormData(h.target);await a("bicho",Object.fromEntries(f),"Guardado no \xE1lbum")&&(h.target.reset(),o())},ut("#figs")?.querySelectorAll(".figb").forEach(h=>{let f=h.dataset.b,m=Bt.extras[f];h.querySelectorAll("[data-k]").forEach(_=>_.onclick=async()=>{await a("figura",{bicho:f,k:+_.dataset.k},"Figura trocada")&&o()}),h.querySelector(".busca").onclick=async()=>{let _=prompt("Procurar por qual nome? Um nome mais exato, ou o cient\xEDfico, ajuda.",m.nome);_&&await a("figura",{bicho:f,acao:"procura",nome:_},"Procurando\u2026")&&o()},h.querySelector("input").onchange=async _=>{let g=_.target.files[0];if(g)try{_a("Recortando\u2026");let p=await createImageBitmap(g,{imageOrientation:"from-image"}),v=Math.min(1,900/Math.max(p.width,p.height)),y=document.createElement("canvas");y.width=p.width*v,y.height=p.height*v,y.getContext("2d").drawImage(p,0,0,y.width,y.height),await a("figura",{bicho:f,acao:"foto",dados:y.toDataURL("image/jpeg",.8)},"Figura pronta")&&o()}catch{_a("N\xE3o consegui abrir essa foto")}}}),clearInterval(Wc),Object.values(Bt.extras).some(h=>h.procurando)){let h=0;Wc=setInterval(async()=>{if(++h>40||!ut("#area").classList.contains("aberto"))return clearInterval(Wc);if(!await Vh()||Object.values(Bt.extras).some(m=>m.procurando))return;clearInterval(Wc),await Ut.recarrega();let f=ut("#painel").scrollTop;Xh(),ut("#painel").scrollTop=f},2500)}ut("#fp").onsubmit=async h=>{h.preventDefault(),await a("pergunta",Object.fromEntries(new FormData(h.target)),"Pergunta guardada")&&o()},ut("#recomeca").onclick=async()=>{confirm("Isto apaga tudo o que o Micro aprendeu. Continuar?")&&(_a("Treinando\u2026"),await a("recomeca",{como:ut("#como").value},"Pronto, come\xE7ou de novo")&&o())},ut("#tudo").onclick=async()=>{await a("ensina_tudo",{},"Ensinado")&&o()},ut("#zera").onclick=async()=>{confirm("Zerar o placar?")&&await a("zera_placar",{},"Placar zerado")&&o()},ut("#fpin").onsubmit=async h=>{h.preventDefault();let f=h.target.pin.value;await a("config",{novo_pin:f},f?"PIN criado":"PIN retirado")&&(hs="",f&&(hs=(await Ut.api("adulto/entra",{pin:f})).sessao),o())};let c={},u=ut("#teste");u.innerHTML=Bt.perguntas.map(h=>`<button type="button" class="t" data-q="${h}">${Ut.esc(Gh(h))}</button>`).join("");let d=async()=>{let h=await qc(()=>Xc("neuronios",{respostas:c}));h?.camadas&&Jx(h)};u.querySelectorAll("button").forEach(h=>h.onclick=()=>{let f=h.dataset.q,m={0:1,1:-1,[-1]:0}[c[f]||0];m?c[f]=m:delete c[f],h.className=m>0?"s":m<0?"n":"t",d()}),d()}function Jx(n){let e=ut("#rede"),t=e.getContext("2d"),i=900,s=330;t.clearRect(0,0,i,s);let r=n.chances.map((o,l)=>[o,l]).sort((o,l)=>l[0]-o[0]).slice(0,8),a=[n.camadas[0],n.camadas[1],n.camadas[2]].map((o,l)=>o.slice(0,24).map((c,u,d)=>({x:40+l*215,y:16+(s-32)*(u+.5)/d.length,v:Math.max(-1,Math.min(1,c))})));a.push(r.map(([o],l)=>({x:690,y:24+l*40,v:o})));for(let o=0;o<3;o++)for(let l of a[o])for(let[c,u]of a[o+1].entries()){let d=Math.abs(l.v)*Math.abs(o===2?Math.min(1,u.v*2):u.v);d<.05||(c+o)%2&&d<.3||(t.strokeStyle=l.v>0?`rgba(38,140,90,${d*.5})`:`rgba(214,80,60,${d*.4})`,t.lineWidth=d*2,t.beginPath(),t.moveTo(l.x,l.y),t.bezierCurveTo(l.x+90,l.y,u.x-90,u.y,u.x,u.y),t.stroke())}a.forEach((o,l)=>o.forEach(c=>{t.beginPath(),t.arc(c.x,c.y,l===3?9:5.2,0,7),t.fillStyle=l===3?`rgba(35,92,170,${.18+c.v*.82})`:c.v>.05?`rgba(38,140,90,${.25+c.v*.75})`:c.v<-.05?`rgba(214,80,60,${.25-c.v*.75})`:"#cfd8e2",t.fill()})),t.fillStyle="#1d2f4a",t.font='700 19px "Baloo 2"',t.textBaseline="middle",r.forEach(([o,l],c)=>t.fillText(`${tr(n.saidas[l])} ${Math.round(o*100)}%`,710,25+c*40))}var Yc={monta(n){Ut=n,ut("#fechaPainel").onclick=()=>{ut("#area").classList.remove("aberto"),ut("#area").inert=!0,Ut.recarrega().catch(()=>{}),Ut.inicio()}},async abre(){!await Hh()||!await Vh()||(ut("#area").classList.add("aberto"),ut("#area").inert=!1,Xh(),ut("#painel").scrollTop=0)},async novoBicho(){return await Hh()?new Promise(n=>{let e=ut("#porta");e.innerHTML='<form method="dialog"><h2>Bicho novo</h2><label>Nome do bicho<input name="nome" maxlength="30" autocomplete="off" required></label><label>Artigo<select name="artigo"><option value="o">o</option><option value="a">a</option></select></label><p class="erro"></p><div><button type="button" class="b2">Voltar</button><button class="b1">Guardar</button></div></form>';let t=e.querySelector("form");e.querySelector(".b2").onclick=()=>{e.close(),n(null)},e.oncancel=()=>n(null),t.onsubmit=async i=>{i.preventDefault();try{let s=await Xc("bicho",{nome:t.nome.value,artigo:t.artigo.value});e.close(),n(s.bicho)}catch(s){t.querySelector(".erro").textContent=s.message}},e.showModal(),t.nome.focus()}):null}};var qh=()=>window.VERSAO||1,Nd=matchMedia("(prefers-reduced-motion: reduce)").matches,Kx='<svg viewBox="0 0 48 48"><path d="M24 6c9 0 15 14 15 22a15 15 0 0 1-30 0C9 20 15 6 24 6z" fill="#fff6dc"/><path d="M20 24c0-7 9-6 9 0 0 4-5 4-5 8"/><circle class="cheio" cx="24" cy="37" r="1"/></svg>',Fd={feliz:"feliz",pensa:"pensa",aponta:"aponta",ganhou:"festa",festa:"festa",poxa:"poxa",surpreso:"surpreso",tampado:"tampado"},nr=class{constructor(e){e.hidden=!0;let t=this.d=document.createElement("div");t.id="plano",t.setAttribute("aria-hidden","true"),e.after(t);let i=a=>{let o=document.createElement("div");return o.className=a,t.append(o),o};this.eIlha=i("ilha"),this.eMicro=i("micro"),this.eBicho=i("bicho"),this.eConf=i("conf"),this.fotos={};for(let a of new Set(Object.values(Fd)))for(let o of["","-fala"]){let l=new Image;l.src=`/plano/micro-${a}${o}.webp?v=${qh()}`,l.alt="",l.draggable=!1,l.hidden=!0,this.eMicro.append(l),this.fotos[a+o]=l}let s=this;this.micro={humor:"feliz",boca:0,olhar:[0,0],pulo:0,sente(a){this.humor=a,s.rosto()}},this.modo="sozinho",this.bicho=null,this.vez=0,this.giro=0,addEventListener("resize",()=>this.ajusta()),this.muda("magia"),this.ajusta(),this.rosto(),setInterval(()=>this.rosto(),90);let r=null;t.addEventListener("pointerdown",a=>{r=a.clientX}),t.addEventListener("pointerup",()=>{r!==null&&this.bicho&&(this.bicho.faz("festa"),setTimeout(()=>this.bicho?.faz("gesto"),1400),this.toque?.()),r=null})}rosto(){let e=Fd[this.micro.humor]||"feliz",t=e+(this.micro.boca>.22?"-fala":"");if(t!==this.rostoAgora){this.rostoAgora=t;for(let i in this.fotos)this.fotos[i].hidden=i!==t;this.eMicro.dataset.h=e}}ajusta(){let e=innerWidth,t=innerHeight,i=t>e*1.02,s=this.modo!=="sozinho",r=(i?.755:.73)*t,a=Math.max(i?s?6.4:6.6:4.55,(s?i?3.75:6.5:i?2.7:5.9)/(e/t)),o=t/a,l=s?i?{m:[-1,-1.3,.8],b:[.32,.35,1.02]}:{m:[-2.1,-.15,.92],b:[1.05,.1,1.1]}:{m:i?[0,0,1.05]:[-1.6,0,1.06],b:[0,0,1]},c=(u,[d,h,f],m,_,g)=>{let p=m*o*f,v=_*o*f;u.style.width=p+"px",u.style.height=v+"px",u.style.left=e/2+d*o-p/2+"px",u.style.top=r+h*o*.2-v*g+"px"};c(this.eIlha,[0,0,1],8,6,.6),c(this.eMicro,l.m,3.4,3.4,.92),c(this.eBicho,l.b,2.7,2.7,.93)}muda(e){if(this.nomeLugar===e)return;this.nomeLugar=e;let t=ua[e]?e:"jardim",i=ua[t],s=document.documentElement.style;this.eIlha.innerHTML=`<img src="/plano/lugar-${t}.webp?v=${qh()}" alt="" draggable="false">`,s.setProperty("--ceu1",i[2]),s.setProperty("--ceu2",i[3]),document.body.dataset.noite=e==="noite"||e==="magia"?"1":""}async mostra(e,t,{lugar:i=!0}={}){let s=++this.vez,r=rs[e]?.(),a=wd(e),o;if(r||a?(o=new Image,o.src=a||`/album/${e}.webp?v=${qh()}`,o.alt="",o.draggable=!1,await o.decode().catch(()=>{})):(o=document.createElement("span"),o.innerHTML=Kx),s!==this.vez)return null;let l=this.eBicho;return l.replaceChildren(o),l.className="bicho nasce",l.offsetWidth,this.bicho={nome:e,faz:c=>{l.className="bicho",l.offsetWidth,l.classList.add(c==="festa"?"festa":c==="gesto"?"gesto":"calmo")}},this.modo="dois",this.ajusta(),i&&this.muda(r?.chao||Fh(t)),this.estoura(24),this.bicho}some(){this.vez++,this.bicho=null,this.eBicho.replaceChildren()}sozinho(e="magia"){this.some(),this.modo="sozinho",this.ajusta(),this.muda(e)}estoura(e=40,t=["#ffd84a","#fff2a8","#ffffff"]){let i=this.eBicho.getBoundingClientRect(),s=i.left+i.width/2,r=i.top+i.height/2;for(let a=0;a<Math.min(e,Nd?8:40);a++){let o=Math.random()*6.283,l=i.width*(.35+Math.random()*.5);this.papel(t,s,r,Math.cos(o)*l,Math.sin(o)*l,900)}}confete(){let e=innerWidth,t=innerHeight;for(let i=0;i<(Nd?20:110);i++)this.papel(["#ff5a5f","#ffd23f","#3fae6b","#2f8fd8","#ff8fc0","#ffffff"],Math.random()*e,-20-Math.random()*t*.5,(Math.random()-.5)*160,t*1.6,3200+Math.random()*1800)}papel(e,t,i,s,r,a){let o=document.createElement("i");o.style.background=e[Math.floor(Math.random()*e.length)],o.style.left=t+"px",o.style.top=i+"px",this.eConf.append(o);let l=Math.random()*900;o.animate([{transform:"translate(0,0)",opacity:1},{opacity:1,offset:.7},{transform:`translate(${s}px,${r}px) rotate(${l}deg)`,opacity:0}],{duration:a,easing:a>2e3?"linear":"ease-out"}).onfinish=()=>o.remove()}};var Od=window.__prazoTela||6e5,Ui=null,zt=null,Bd=0,Yh=!1,xa={modo:"",erro:""},$c=()=>performance.now()-Bd<Od;async function $h(){if(!(Yh||document.hidden||!$c()||Ui||zt&&!zt.paused)){Yh=!0;try{Ui=await navigator.wakeLock.request("screen"),xa.modo="trava";let n=Ui;n.addEventListener("release",()=>{Ui===n&&(Ui=null,xa.modo="")}),zt&&(zt.remove(),zt=null)}catch(n){xa.erro=`${n.name}: ${n.message}`,zt||(zt=document.createElement("video"),zt.src=`/acesa.mp4?v=${window.VERSAO||1}`,zt.loop=zt.playsInline=!0,zt.id="acesa",zt.setAttribute("aria-hidden","true"),zt.tabIndex=-1,document.body.append(zt));try{await zt.play(),xa.modo="video"}catch{zt.remove(),zt=null}}Yh=!1,$c()||zd()}}function zd(){let n=Ui;Ui=null,n?.release().catch(()=>{}),zt?.pause(),xa.modo=""}function va(){Bd=performance.now(),$h()}addEventListener("pointerdown",va,{capture:!0,passive:!0});addEventListener("click",va,!0);addEventListener("keydown",va,!0);document.addEventListener("visibilitychange",()=>{document.hidden?zt?.pause():$c()&&$h()});setInterval(()=>{$c()?$h():(Ui||zt&&!zt.paused)&&zd()},Math.min(15e3,Od/4));var Ge=n=>document.querySelector(n),Jh=(n,e,t)=>{let i=document.createElement(n);return e&&(i.className=e),t!==void 0&&(i.innerHTML=t),i},jt=n=>String(n).replace(/[&<>"]/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[e]),un=n=>new Promise(e=>setTimeout(e,n)),Zc=n=>n[Math.floor(Math.random()*n.length)],vt={lapis:'<svg viewBox="0 0 48 48"><path d="M9 39l3-11L32 8l8 8-20 20zM27 13l8 8"/></svg>',sim:'<svg viewBox="0 0 48 48"><path d="M10 26l10 10 19-23"/></svg>',nao:'<svg viewBox="0 0 48 48"><path d="M13 13l22 22M35 13L13 35"/></svg>',som:'<svg viewBox="0 0 48 48"><path d="M8 19v10h7l10 8V11l-10 8zM32 17c4 4 4 10 0 14M37 11c8 8 8 18 0 26"/></svg>',mic:'<svg viewBox="0 0 48 48"><rect x="18" y="6" width="12" height="22" rx="6"/><path d="M11 23c0 17 26 17 26 0M24 36v7"/></svg>',casa:'<svg viewBox="0 0 48 48"><path d="M7 24L24 9l17 15M12 21v18h24V21M20 39V28h8v11"/></svg>',album:'<svg viewBox="0 0 48 48"><rect x="7" y="7" width="15" height="15" rx="4"/><rect x="26" y="7" width="15" height="15" rx="4"/><rect x="7" y="26" width="15" height="15" rx="4"/><rect x="26" y="26" width="15" height="15" rx="4"/></svg>',adulto:'<svg viewBox="0 0 48 48"><circle cx="24" cy="24" r="7"/><path d="M24 6v6M24 36v6M6 24h6M36 24h6M11 11l5 5M32 32l5 5M37 11l-5 5M16 32l-5 5"/></svg>',toca:'<svg viewBox="0 0 48 48"><path class="cheio" d="M16 9l24 15-24 15z"/></svg>',olho:'<svg viewBox="0 0 48 48"><path d="M5 24c9-15 29-15 38 0-9 15-29 15-38 0z"/><circle class="cheio" cx="24" cy="24" r="6"/></svg>',volta:'<svg viewBox="0 0 48 48"><path d="M29 11L15 24l14 13"/></svg>',duvida:'<svg viewBox="0 0 48 48"><path d="M16 18c0-12 17-11 17-1 0 7-9 7-9 14"/><circle class="cheio" cx="24" cy="39" r="2.4"/></svg>',ovo:'<svg viewBox="0 0 48 48"><path d="M24 6c9 0 15 13 15 21a15 15 0 01-30 0C9 19 15 6 24 6z"/><path d="M10 25l6 5 6-6 6 6 6-6 5 4"/></svg>'},it=null,ye,sr=null,ir=null,He=0,ya=!1,jx=(()=>{let n;try{n=sessionStorage.getItem("magia-sessao")}catch{}if(!n){n=Array.from(crypto.getRandomValues(new Uint8Array(12)),e=>e.toString(16).padStart(2,"0")).join("");try{sessionStorage.setItem("magia-sessao",n)}catch{}}return n})(),jc=(n,e)=>{try{if(e===void 0)return localStorage.getItem(n);localStorage.setItem(n,e)}catch{}return null};Ed(n=>Xn(n)?.figura);async function Yn(n,e,t={}){t={...t,"X-Jogador":jx},/^jogo/.test(n)&&va();let i=await fetch("/api/"+n,e===void 0?{headers:t,signal:AbortSignal.timeout(25e3)}:{signal:AbortSignal.timeout(25e3),method:"POST",headers:{...e instanceof ArrayBuffer?{"Content-Type":"audio/wav"}:{"Content-Type":"application/json"},...t},body:e instanceof ArrayBuffer?e:JSON.stringify(e)}),s=await i.json().catch(()=>({}));if(!i.ok)throw Object.assign(new Error(s.erro||"falhou"),{status:i.status});return s}async function us(){return it=await Yn("estado"),tu(it.placar),it}var Xn=n=>it.bichos[n],ti=n=>Xn(n).nome,kd=n=>Xn(n).o,Qc=n=>Xn(n)?.extra?Xn(n).figura?`<img src="${Xn(n).figura}" alt="" draggable="false">`:`<span class="ovo ${Xn(n).procurando?"choca":""}">${vt.ovo}</span>`:`<img src="/album/${n}.webp?v=${window.VERSAO}" alt="" draggable="false">`,Vd=n=>{let e=it.desenhos[n];return e?`<img src="/perguntas/${e}.webp?v=${window.VERSAO}" alt="" draggable="false">`:`<span class="ovo">${vt.duvida}</span>`},xi={nome:n=>({id:"n-"+n,texto:`${kd(n)} ${ti(n)}!`}),pergunta:n=>({id:"q-"+n,texto:it.perguntas[n]}),palpite:n=>({id:"p-"+n,texto:`\xC9 ${kd(n)} ${ti(n)}?`}),conta:n=>Xn(n).conta&&!Xn(n).extra?["c-"+n]:[]};function tu(n){let e=(t,i)=>{let s=Ge(t);s.textContent!==String(i)&&(s.textContent=i,s.parentElement.classList.remove("pulsa"),s.offsetWidth,He&&s.parentElement.classList.add("pulsa"))};e("#pc",n.crianca),e("#pm",n.micro)}var Rn=null;function nn(n){let e=Ge("#botoes");e.replaceChildren(...n.map(t=>{let i=Jh("button","bt "+t.c,`<i>${t.i}</i>${t.t?`<span>${jt(t.t)}</span>`:""}`);return i.type="button",i.setAttribute("aria-label",t.l||t.t),i.onclick=()=>{i.disabled||t.f()},i})),e.dataset.n=n.length}function Nt(n,e={}){let t=Ge("#cartao");if(!n){t.className="";return}t.innerHTML=n,t.className="mostra "+(e.c||"")}function ba(n,e){Ge("#passos").innerHTML=e?[...Array(e)].map((t,i)=>`<b class="${i<n?"on":""}"></b>`).join(""):""}var qn=(n,e)=>{Ge(n).hidden=!e};async function Kh({falas:n,naosei:e=!0,minha:t}){let i=null,s=new Promise(c=>{Rn=i=u=>{c(u),Rn=null}}),r=c=>{!i||!Rn||(hn(),xn(),(c==="sim"?nt.sim:c==="nao"?nt.nao:nt.pop)(),i(c))};nn([{c:"sim",i:vt.sim,t:"Sim",f:()=>r("sim")},...e?[{c:"talvez",i:vt.duvida,t:"N\xE3o sei",f:()=>r("naosei")}]:[],{c:"nao",i:vt.nao,t:"N\xE3o",f:()=>r("nao")}]),Ge("#repete").onclick=()=>{hn(),nt.pop(),o(!0)},qn("#repete",!0);let a=0,o=async c=>{let u=++a;if(!await Ot(c?n.slice(-1):n)||u!==a||t!==He)return;let d=0;for(let h=0;h<40&&u===a&&Rn===i;h++){let f=null;if(je.ok&&it.ouvido?f=await nu(()=>u===a&&Rn===i):(pt(it.ouvido?"toque":""),await un(13e3)),u!==a||Rn!==i||t!==He)return;if(f==="sim"||f==="nao"||f==="naosei"&&e)return r(f);if(je.ok&&++d%3===0&&(await kh(),u!==a||Rn!==i))return;if(!(h>=4)&&!await Ot(f==="nada"?"naoentendi":h<2?n.slice(-1):"simnao"))return}};o(!1);let l=await s;return a++,t!==He?null:(qn("#repete",!1),nn([]),pt(""),l)}function pt(n){let e=Ge("#orelha");e.className=n==="toque"&&(je.negado||!el())?"toque cortado":n}function Qx(){let n=Ge("#porta"),e=/Android/.test(navigator.userAgent)?"a":/iPad|iPhone|Macintosh.*Mobile/.test(navigator.userAgent)||navigator.maxTouchPoints>1&&/Mac/.test(navigator.platform)?"i":"c",t={https:["O endere\xE7o precisa ser https",[`Este \xE9 <b>${jt(location.origin)}</b>. Por seguran\xE7a, o navegador s\xF3 libera o microfone em endere\xE7os que come\xE7am com <b>https://</b>.`,"Abra o jogo pelo endere\xE7o https e tente de novo."]],negado:["O navegador bloqueou o microfone",e==="a"?["Toque no \xEDcone \xE0 esquerda do endere\xE7o, l\xE1 em cima.","Entre em <b>Permiss\xF5es</b> e ligue o <b>Microfone</b>. Se n\xE3o aparecer, use <b>Redefinir permiss\xF5es</b>.","Volte ao jogo e toque em Tentar de novo.","Se o Chrome avisar que o site n\xE3o pode pedir permiss\xE3o, feche bolhas de conversa e apps que ficam por cima da tela."]:e==="i"?["Toque em <b>aA</b> ao lado do endere\xE7o, depois em <b>Ajustes do site</b>.","Em Microfone, escolha <b>Permitir</b> e tente de novo."]:["Clique no \xEDcone \xE0 esquerda do endere\xE7o, l\xE1 em cima.","Ligue o <b>Microfone</b> e tente de novo."]],fechou:["Faltou permitir o microfone",["Toque em <b>Tentar de novo</b> e escolha <b>Permitir</b> quando o navegador perguntar."]],sistema:["O aparelho bloqueou o microfone do navegador",e==="a"?["Abra as <b>Configura\xE7\xF5es</b> do tablet, <b>Apps</b>, <b>Chrome</b>, <b>Permiss\xF5es</b>, <b>Microfone</b>.","Escolha <b>Permitir durante o uso do app</b>.","Veja tamb\xE9m se o <b>Acesso ao microfone</b> n\xE3o est\xE1 desligado nos atalhos que descem do alto da tela.","Volte ao jogo e toque em Tentar de novo."]:["Libere o microfone para o navegador nos ajustes de privacidade do aparelho e tente de novo."]],falta:["N\xE3o encontrei um microfone",["Este aparelho n\xE3o mostrou nenhum microfone ao navegador. Se ele for externo, conecte e tente de novo."]],ocupado:["Outro programa est\xE1 usando o microfone",["Feche chamadas, gravadores e assistentes de voz e tente de novo."]],mudo:["O microfone ligou, mas n\xE3o chegou som",["Feche outros programas que usam o microfone e desligue fones Bluetooth.","Se continuar, feche o navegador por completo e abra de novo."]]},[i,s]=t[je.negado||(el()?"ocupado":"https")];xn(),n.innerHTML=`<form method="dialog"><h2>${i}</h2><ol class="passos">${s.map(r=>`<li>${r}</li>`).join("")}</ol><p class="miudo">${jt([je.erro,"v"+window.VERSAO,(navigator.userAgent.match(/(?:Chrome|Firefox|Version)\/\d+/)||[""])[0]].filter(Boolean).join(" \xB7 "))}</p><div><button class="b2" value="x">Fechar</button><button class="b1" type="button">Tentar de novo</button></div></form>`,n.onclose=null,n.querySelector(".b1").onclick=()=>{n.close(),Ge("#orelha").onclick()},n.open||n.showModal()}async function nu(n){if(pt("ouvindo"),nt.ouvindo(),await un(160),!n())return null;let e=await ma({comecou:()=>pt("ouvindo fala")});if(pt(e?"pensa":""),!e||!n())return null;try{let t=await Yn("ouve",e,{"X-Modo":"simnao"});return pt(""),t.resposta||"nada"}catch{return pt(""),null}}function Un(){let n=++He;sr=ir=null,ya=!1,xn(),hn(),Rn?.(null),fs(null),document.body.dataset.tela="inicio",qn("#segredo",!1),qn("#casa",!1),qn("#repete",!1),pt(""),ba(0,0),Ea(),ye.sozinho("magia"),ye.micro.sente("feliz"),Nt("<h1>Magia<br>Animal</h1>",{c:"titulo"}),nn([{c:"jogar",i:vt.toca,t:"Jogar",f:Sa},{c:"verde2",i:vt.album,t:"Bichos",f:()=>eu()}]),tl(!0),ye.micro.pulo=0,iu("inicio",{jogar:Sa,bichos:eu,nome:Gd},()=>n===He&&!Ge("#area").classList.contains("aberto"),_n.acordado?[...ev(),...je.ok?["falajogar"]:[]]:[])}var el=()=>it?.ouvido&&window.isSecureContext&&!!navigator.mediaDevices?.getUserMedia;async function iu(n,e,t,i=[]){if(i.length&&await Ot(...i),!t()||!it?.ouvido)return;if(!el())return pt("toque");if(!je.ok){let r=_n.acordado&&!je.negado;if(!r)try{r=(await navigator.permissions.query({name:"microphone"})).state==="granted"}catch{}if(!t()||(r&&(await cs(),Cd()&&await ls()),!t()))return;if(!je.ok)return pt("toque")}let s=performance.now();for(;t()&&performance.now()-s<9e5;){pt("ouvindo");let r=await ma({espera:25,maximo:2.6,calado:!0,comecou:()=>pt("ouvindo fala")});if(!t())return;if(!r){if(!je.ok){if(document.hidden)return;if(await un(1200),!t()||!await ls())break}await un(30);continue}pt("pensa");let a=null;try{a=await Yn("ouve",r,{"X-Modo":n})}catch{await un(1500)}if(!t())return;let o=e[a?.resposta];if(o)return pt(""),o()}t()&&pt("toque")}document.addEventListener("visibilitychange",()=>{document.body.dataset.tela==="inicio"&&(je.pedindo||(document.hidden?Gc():it&&!Ge("#area").classList.contains("aberto")&&Un()))});var Hd=[["frio","T\xE1 frio"],["morno","T\xE1 morno"],["quente","T\xE1 quente"],["pelando","T\xE1 pelando!"]],Zh=null;function fs(n){let e=Ge("#termo");if(n===null)return e.classList.remove("on"),Zh=null,null;let t=n<.25?0:n<.5?1:n<.82?2:3,i=Zh;return Zh=t,e.classList.add("on"),e.dataset.g=t,e.style.setProperty("--t",Math.max(.06,n).toFixed(2)),e.querySelector("b").textContent=Hd[t][1],i===null||i===t?null:t>i?Hd[t][0]:"esfriou"}var Ma=n=>n.normalize("NFD").replace(/[^a-zA-Z ]/g,"").toLowerCase().trim(),Jc=()=>jc("magia-nome")||"",jh=n=>{let e=Ma(n).replace(/ /g,"");return it.nomes[e]?"r-"+e:{id:"r-x",texto:n+"!"}},ev=()=>Jc()?["oieu",jh(Jc()),"vamos"]:["oi","semnome"];function tl(n){let e=Ge("#placa");e.hidden=!n,n&&(e.innerHTML=`<span>${jt(Jc()||"Meu nome?")}</span><i>${vt.lapis}</i>`)}async function Gd(){let n=++He;if(nt.pop(),xn(),hn(),await cs(),_n.acordado=!0,n!==He)return;document.body.dataset.tela="nome",qn("#casa",!0),tl(!1),nn([]),pt(""),ye.micro.sente("surpreso");let e=()=>n===He&&!Ge("#porta").open,t=async l=>{if(l=String(l).replace(/[^\p{L} -]/gu,"").replace(/\s+/g," ").trim().slice(0,14),l.length<2||n!==He)return;l=l[0].toUpperCase()+l.slice(1);let c=++He;jc("magia-nome",l),hn(),pt(""),nt.magica(),ye.estoura(50),ye.micro.sente("festa"),Nt(`<p class="nome">${jt(l)}</p>`,{c:"faixa"}),nn([]),await Ot("chamo",jh(l),"gosteinome"),c===He&&Un()},i=()=>{xn(),hn();let l=Ge("#porta");l.innerHTML='<form method="dialog"><h2>Nome do rob\xF4</h2><label>Nome<input name="nome" maxlength="14" autocomplete="off" required></label><div class="linha"><button class="b1" value="ok">Guardar</button><button class="b2" type="button">Voltar</button></div></form>',l.querySelector(".b2").onclick=()=>l.close(),l.querySelector("form").onsubmit=c=>{c.preventDefault();let u=l.querySelector("input").value;l.close(),t(u)},l.onclose=()=>{n===He&&o()},l.showModal(),l.querySelector("input").focus()},s=(l,c)=>{Nt(`<div class="nomes ${c}">${l.map(u=>`<button type="button">${jt(u)}</button>`).join("")}</div>`,{c:"batismo"}),Ge("#cartao").querySelectorAll("button").forEach(u=>{u.onclick=()=>t(u.textContent)})},r=()=>nn([{c:"azul",i:vt.lapis,t:"Escrever",f:()=>{nt.pop(),i()}}]);s(Object.values(it.nomes).slice(0,12),""),r();let a=0,o=async()=>{for(it.ouvido&&await ls();e()&&je.ok&&a++<12;){pt("ouvindo");let l=await ma({espera:20,maximo:2.6,calado:!0,comecou:()=>pt("ouvindo fala")});if(!e())return;if(!l){if(!je.ok)break;await un(30);continue}pt("pensa");let c;try{c=await Yn("ouve",l,{"X-Modo":"nome"})}catch{continue}if(!e())return;let u=c.candidatos.filter(h=>h.chance>.12).map(h=>h.nome),d=c.texto.replace(/[^\p{L} -]/gu,"").trim();if(d.length>2&&!u.some(h=>Ma(h)===Ma(d))&&u.push(d[0].toUpperCase()+d.slice(1)),!u.length){await Ot("naoentendi");continue}if(s(u.slice(0,4),"poucos"),await Ot("assim",jh(u[0])),!e())return;for(let h=0;h<2&&e();h++){let f=await nu(e);if(!e())return;if(f==="sim")return t(u[0]);if(f==="nao")break}e()&&s(Object.values(it.nomes).slice(0,12),"")}e()&&pt("")};(await Ot("batiza")||e())&&o()}async function Sa(){if(ya)return;ya=!0;let n=++He;if(xn(),hn(),pt(""),tl(!1),fs(null),nt.pop(),await cs(),_n.acordado=!0,nt.pop(),document.body.dataset.tela="jogo",qn("#casa",!0),nn([]),Nt(""),ye.sozinho("magia"),ye.micro.sente("feliz"),it.ouvido&&await ls(),n!==He){document.body.dataset.tela==="inicio"&&Gc();return}ya=!1,zh("comeca","olhando","escolha","sei","acho",...Object.keys(it.perguntas).filter(i=>!i.startsWith("x")).slice(0,12).map(i=>"q-"+i)),ir=null,Nt(`<div class="balao">${vt.duvida}</div>`,{c:"pensa"});let e=await new Promise(i=>{Rn=i,nn([{c:"sim",i:vt.sim,t:"J\xE1 pensei!",f:()=>{nt.sim(),i("pensei")}},{c:"azul",i:vt.album,t:"Escolher",f:()=>{nt.pop(),i("album")}}]),iu("pronto",{pensei:()=>{nt.sim(),i("pensei")},album:()=>{nt.pop(),i("album")}},()=>Rn===i&&n===He,je.ok?["pense","falapensei"]:["pense","pronto"])});if(Rn=null,hn(),pt(""),n!==He||!e)return;if(Nt(""),nn([]),xn(),e==="album"){if(ye.micro.sente("tampado"),Ot("escolha"),ir=await ru({tampado:!0}),n!==He)return;if(!ir)return Sa();ye.micro.sente("feliz"),qn("#segredo",!0),Ge("#segredo .oculto").innerHTML=Qc(ir)}let t;try{[t]=await Promise.all([Yn("jogo",{}),us(),Ot(e==="album"?"olhando":"comeca")])}catch{return su()}n===He&&(sr=t.id,tv(t,n))}function su(n=Un){Nt(`<div class="aviso">${vt.volta}<p>Perdi a conex\xE3o. Tente de novo.</p></div>`),nn([{c:"jogar",i:vt.toca,t:"De novo",f:n}]),ya=!1}async function tv(n,e){try{for(;e===He;)if((n.pergunta&&!it.perguntas[n.pergunta]||n.bicho&&!it.bichos[n.bicho])&&await us(),n.tipo==="pergunta"){ye.some(),ye.modo="sozinho",ye.ajusta(),ye.muda("magia"),ye.micro.sente("feliz"),ba(n.n,n.de);let t=fs(n.calor??0);Nt(`<div class="fig">${Vd(n.pergunta)}</div><p>${jt(it.perguntas[n.pergunta])}</p>`,{c:"pergunta"});let i=await Kh({falas:[...t?[t]:n.n>1?[Zc(["hmm2","hmm3","hmm4","hmm5"])]:[],xi.pergunta(n.pergunta)],minha:e});if(!i)return;ye.micro.sente("pensa"),Nt(""),[n]=await Promise.all([Yn(`jogo/${sr}/responde`,{r:i}),un(650)])}else if(n.tipo==="palpite"){if(ba(0,0),fs(1),Nt(""),ye.micro.sente("aponta"),Ic(n.bicho,it.crencas[n.bicho]).catch(()=>{}),zh("p-"+n.bicho),!await Ot("sei")&&e!==He||(nt.tambor(1.3),await un(1350),e!==He))return;await ye.mostra(n.bicho,it.crencas[n.bicho]).catch(()=>{}),nt.magica(),ye.bicho?.faz("gesto"),Nt(`<p class="nome">${jt(ti(n.bicho))}?</p>`,{c:"faixa"});let t=await Kh({falas:[xi.palpite(n.bicho)],naosei:!1,minha:e});if(!t)return;let i=n.bicho;[n]=await Promise.all([Yn(`jogo/${sr}/palpite`,{certo:t==="sim"}),t==="sim"?0:(ye.micro.sente("poxa"),un(500))]),(n.tipo==="pergunta"||n.tipo==="palpite")&&(ye.micro.sente("pensa"),await Ot(Zc(["errei1","errei2","errei3"]))),n.era=i}else return n.tipo==="micro_venceu"?nv(n,e):n.tipo==="crianca_venceu"?iv(n,e):void 0}catch(t){console.error(t),e===He&&(t.status===400?Un():su())}}function Qh(){let n=He;return fs(null),qn("#segredo",!1),ba(0,0),nn([{c:"jogar",i:vt.toca,t:"De novo",f:Sa},{c:"verde2",i:vt.casa,t:"In\xEDcio",f:()=>{nt.pop(),Un()}}]),()=>iu("denovo",{jogar:Sa,inicio:Un},()=>n===He,je.ok?["falanovo"]:[])}async function nv(n,e){if(fs(null),tu(n.placar),ye.micro.sente("ganhou"),ye.bicho?.faz("festa"),ye.estoura(50),nt.micro(),it.sabe=[...new Set([...it.sabe,n.bicho])],Nt(`<p class="nome">${jt(ti(n.bicho))}!</p>`,{c:"faixa"}),await un(1500),e!==He)return;let t=Qh();await Ot(Zc(["ganhei1","ganhei2","ganhei3"]),...xi.conta(n.bicho))&&e===He&&ye.bicho?.faz("gesto"),e===He&&t()}async function iv(n,e){fs(null),tu(n.placar),ba(0,0),ye.some(),ye.modo="sozinho",ye.ajusta(),ye.muda("jardim"),ye.micro.sente("surpreso"),nn([]),Nt(`<div class="trofeu"><img src="/perguntas/1f3c6.webp?v=${window.VERSAO}" alt=""><p>Voc\xEA venceu!</p></div>`,{c:"vitoria"});let t=nt.vitoria();ye.confete(),await un(700),ye.micro.sente("festa");let i=setInterval(()=>e===He&&ye.confete(),2300);if(await un(t*1e3-700),clearInterval(i),e!==He||(await Ot(Zc(["venceu1","venceu2","venceu3"])),e!==He))return;ye.micro.sente("feliz"),Nt("");let s=ir,r=null;if(qn("#segredo",!1),!s&&([s,r]=await rv(e),e!==He))return;if(!s)return Qh()();if(await ye.mostra(s,it.crencas[s]).catch(()=>{}),e!==He)return;nt.magica(),ye.bicho?.faz("festa"),Nt(`<p class="nome">${jt(ti(s))}!</p>`,{c:"faixa"});let a=await Yn(`jogo/${sr}/revela`,{bicho:s});if(r&&sv(r,s),await Ot(xi.nome(s)),e!==He)return;if(a.tipo==="licoes"){ye.bicho?.faz("gesto"),await Ot(a.novo?"ensina":"ensina2");let l={};for(let c of a.licoes){if(e!==He)return;Nt(`<div class="fig">${Vd(c)}</div><p>${jt(it.perguntas[c])}</p>`,{c:"pergunta lado"});let u=await Kh({falas:[xi.pergunta(c)],minha:e});if(!u)return;l[c]=u}a=await Yn(`jogo/${sr}/licao`,{respostas:l})}if(e!==He)return;it.sabe=[...new Set([...it.sabe,s])],ye.micro.sente("festa"),ye.bicho?.faz("festa"),ye.estoura(50),nt.magica(),Nt(a.novo?`<div class="aprendi"><b>${a.sabe}</b><p>bichos que ${jt(Jc()||"o Micro")} j\xE1 conhece</p></div>`:`<p class="nome">${jt(ti(s))}!</p>`,{c:a.novo?"conta":"faixa"});let o=Qh();Xn(s).extra&&(Dh(s),us().catch(()=>{})),await Ot(a.novo?"aprendi":"lembrar",...xi.conta(s))&&e===He&&ye.bicho?.faz("gesto"),e===He&&o()}var Wd=()=>{try{return JSON.parse(jc("magia-apelidos"))||{}}catch{return{}}};function sv(n,e){if(n=Ma(n),n.length>2&&n!=="sim"&&n!=="nao"){let t=Wd();t[n]=e,jc("magia-apelidos",JSON.stringify(Object.fromEntries(Object.entries(t).slice(-200))))}}async function rv(n){if(je.ok&&it.ouvido)for(let e=0;e<2;e++){let t=!1;if(nn([{c:"azul",i:vt.album,t:"Figuras",f:()=>{t=!0,nt.pop(),xn(),hn()}}]),Nt(`<div class="balao grande">${vt.mic}</div>`,{c:"pensa"}),await Ot(e?"naoentendi":"qual"),n!==He)return[];if(t)break;pt("ouvindo"),nt.ouvindo(),await un(160);let i=t?null:await ma({comecou:()=>pt("ouvindo fala")});if(pt(i?"pensa":""),n!==He)return[];if(t)break;if(!i)continue;let s;try{s=await Yn("ouve",i,{"X-Modo":"bicho"})}catch{break}if(pt(""),n!==He)return[];let r=Wd()[Ma(s.texto)];if(!s.candidatos.length&&!r)continue;let a=[...new Set([...it.bichos[r]?[r]:[],...s.candidatos.map(l=>l.bicho)])].slice(0,3);Nt(`<div class="escolhas">${a.map((l,c)=>`<button type="button" data-b="${l}" class="${c?"":"maior"}" aria-label="${jt(ti(l))}">${Qc(l)}<span>${jt(ti(l))}</span></button>`).join("")}</div>`,{c:"candidatos"});let o=await new Promise(l=>{let c=!0,u=d=>{c&&(c=!1,Rn=null,hn(),xn(),l(d))};Rn=()=>u(null),Ge("#cartao").querySelectorAll("button").forEach(d=>d.onclick=()=>{nt.sim(),u(d.dataset.b)}),nn([{c:"nao",i:vt.nao,t:"Outro",f:()=>{nt.nao(),u("outro")}}]),(async()=>{if(!(!await Ot("ouvi",xi.nome(a[0]))||!c))for(let d=0;d<2&&c;d++){let h=await nu(()=>c);if(!c)return;if(h==="sim")return u(a[0]);if(h==="nao")return u("outro")}})()});if(pt(""),n!==He||!o)return[];if(Nt(""),o!=="outro")return[o,s.texto]}return Nt(""),nn([]),Ot("aperte"),[await ru({outro:!0}),null]}async function av(n){for(let e=0;e<50;e++){await un(2500);try{await us()}catch{continue}let t=Xn(n);if(!t)return;if(t.figura){ye.bicho?.nome===n&&(await ye.mostra(n,it.crencas[n],{lugar:!1}).catch(()=>{}),nt.magica(),ye.bicho?.faz("festa"));return}if(!t.procurando)return}}var Kc=null;function Ea(n=null){Ge("#album").classList.remove("aberto"),Ge("#album").inert=!0;let e=Kc;Kc=null,e?.(n)}function ru({tampado:n,outro:e,passeio:t}={}){let i=Ge("#album"),s=Ge("#grade");s.innerHTML="";for(let r of Object.keys(it.bichos)){let a=Jh("button",it.sabe.includes(r)?"sabe":"",`${Qc(r)}<span>${jt(ti(r))}</span>`);a.type="button",a.onclick=()=>{nt.pop(),t?t(r):Ea(r)},s.append(a)}if(e){let r=Jh("button","outro",`<span class="ovo">${vt.ovo}</span><span>Outro bicho</span>`);r.type="button",r.onclick=async()=>{let a=await Yc.novoBicho();a&&(await us(),av(a),Ea(a))},s.append(r)}return i.classList.add("aberto"),i.inert=!1,s.scrollTop=0,i.dataset.tampado=n?1:"",new Promise(r=>{Kc?.(null),Kc=r})}async function eu(){let n=++He;xn(),hn(),pt(""),tl(!1),nt.pop(),await cs(),_n.acordado=!0,nt.pop(),Nt(""),nn([]),document.body.dataset.tela="album",qn("#casa",!0),Ot("album"),await ru({passeio:async e=>{Ea("viu");let t=He;nn([{c:"azul",i:vt.album,t:"Bichos",f:()=>{xn(),eu()}},{c:"verde2",i:vt.casa,t:"In\xEDcio",f:()=>{nt.pop(),Un()}}]),await ye.mostra(e,it.crencas[e]).catch(()=>{}),t===He&&(nt.magica(),ye.micro.sente("feliz"),ye.bicho?.faz("gesto"),Nt(`<p class="nome">${jt(ti(e))}</p>`,{c:"faixa"}),Ot(xi.nome(e),...xi.conta(e)))}}).then(e=>{!e&&n===He&&Un()})}async function ov(){window.VERSAO=document.body.dataset.v,Ge("#casa").innerHTML=vt.casa,Ge("#adultos").innerHTML=vt.adulto,Ge("#repete").innerHTML=vt.som,Ge("#orelha").innerHTML=vt.mic,Ge("#fechaAlbum").innerHTML=vt.volta,Ge("#segredo").insertAdjacentHTML("afterbegin",vt.olho);let n=l=>{if(ye instanceof nr)return;console.info("Magia Animal sem 3D:",l);let c=ye,u=c?.bicho?.nome,d=c?.nomeLugar;c?.r.setAnimationLoop(null),ye=new nr(Ge("#palco")),window.palco=ye,ye.toque=()=>nt.pop(),c&&(ye.micro.sente(c.micro.humor),c.modo==="dois"&&!u&&(ye.modo="dois",ye.ajusta()),d&&ye.muda(d),u&&ye.mostra(u,it?.crencas[u],{lugar:!1}).then(()=>ye.muda(d)))};if(/[?&]2d/.test(location.search))n("pedido no endere\xE7o");else try{ye=new Nc(Ge("#palco")),ye.lento=()=>n("aparelho lento"),Ge("#palco").addEventListener("webglcontextlost",l=>{l.preventDefault(),n("a placa de v\xEDdeo parou")})}catch(l){ye=void 0,n(l.message)}window.palco=ye;let e=(l,c)=>{ye.micro.olhar=[Math.max(-1,Math.min(1,(l/innerWidth-.5)*2)),Math.max(-1,Math.min(1,(c/innerHeight-.35)*1.6))]};addEventListener("pointermove",l=>e(l.clientX,l.clientY)),addEventListener("pointerdown",l=>e(l.clientX,l.clientY));let t=null,i=Ge("#palco");i.addEventListener("pointerdown",l=>{t=l.clientX,i.setPointerCapture(l.pointerId)}),i.addEventListener("pointermove",l=>{t!==null&&(ye.giro=(ye.giro||0)+(l.clientX-t)*.011,t=l.clientX)}),i.addEventListener("pointerup",()=>{t=null,ye.bicho&&(ye.bicho.faz("festa"),setTimeout(()=>ye.bicho?.faz("gesto"),1400),nt.pop())});let s=()=>{ye.micro.boca=Id(),Ge("#orelha").style.setProperty("--n",je.nivel.toFixed(2)),requestAnimationFrame(s)};s(),Ge("#casa").onclick=()=>{nt.pop(),Un()},Ge("#adultos").onclick=()=>{xn(),hn(),Yc.abre()},Ge("#fechaAlbum").onclick=()=>{nt.pop(),Ea(null)};let r=async l=>{if(je.ok||je.pedindo||!it?.ouvido)return;let c=He,u=document.body.dataset.tela;pt("pensa"),await cs(),_n.acordado=!0,nt.pop();let d=await ls();if(c===He){if(!d){pt("toque"),l&&Qx();return}u==="inicio"?Un():(pt(""),Ge("#repete").hidden||Ge("#repete").onclick())}};Ge("#orelha").onclick=()=>r(!0),document.addEventListener("click",l=>{document.body.dataset.tela==="inicio"&&!je.negado&&el()&&!l.target.closest("button,dialog,#area,#album")&&r(!1)});try{let l=await navigator.permissions.query({name:"microphone"});l.onchange=()=>{l.state==="granted"&&!je.ok&&(Ge("#porta").open&&Ge("#porta").close(),r(!1))}}catch{}Ge("#placa").onclick=Gd;let a=Ge("#segredo"),o=l=>c=>{c.preventDefault(),a.classList.toggle("ve",l),ye.micro.sente(l?"tampado":"feliz")};a.onpointerdown=o(!0),a.onpointerup=a.onpointerleave=a.onpointercancel=o(!1),a.onkeydown=l=>{(l.key===" "||l.key==="Enter")&&o(!0)(l)},a.onkeyup=o(!1),document.addEventListener("contextmenu",l=>l.preventDefault()),addEventListener("keydown",l=>{if(l.target.matches("input,select,textarea"))return;let c={s:".bt.sim",n:".bt.nao"}[l.key.toLowerCase()];c&&document.querySelector(c)?.click()}),await Xd()}async function Xd(){for(let n=0;;n++)try{await us();break}catch{if(n>5)return Ge("#carrega")?.remove(),su(Xd);await un(1500)}Ge("#carrega")?.remove(),Yc.monta({api:Yn,estado:()=>it,recarrega:us,inicio:Un,foto:Qc,esc:jt,esquece3d:Dh,I:vt}),Un(),Ge("#versao").textContent="v"+window.VERSAO+(ye instanceof nr?" 2D":"")}ov();export{it as E,vt as I,Yn as api,Qc as foto,Un as inicio,us as recarrega};
