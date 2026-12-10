var Lh="170";var Jf=2;var ed=0,td=1,Kt=2,Zf=0;var ta=2;var jr=100,Kg=101,Jg=102;var Zg=200,Qg=201,$g=202,e0=203,Dh=204,Uh=205,t0=206,n0=207,i0=208,r0=209,s0=210,a0=211,o0=212,l0=213,c0=214,h0=0,u0=1,d0=2,p0=3,f0=4,m0=5,g0=6,b0=7;var Qf=1,$f=2,em=3,Xl=4;var tm=6,nm=7,Ap="attached",x0="detached",im=300,Fs=301,zs=302,Nh=303,kh=304,ql=306,gi=1e3,Xr=1001,Ba=1002,zn=1003,nd=1004;var Is=1005;var Yn=1006,Na=1007;var qi=1008;var wr=1009,rm=1010,sm=1011,Ha=1012,id=1013,qr=1014,Kn=1015,bi=1016,rd=1017,sd=1018,Bs=1020,am=35902,om=1021,lm=1022,Jn=1023,cm=1024,hm=1025,Ga=1026,Hs=1027,ad=1028,od=1029,um=1030,ld=1031;var cd=1033,sl=33776,al=33777,ol=33778,ll=33779,Oh=35840,Fh=35841,zh=35842,Bh=35843,Hh=36196,Gh=37492,Vh=37496,Wh=37808,jh=37809,Xh=37810,qh=37811,Yh=37812,Kh=37813,Jh=37814,Zh=37815,Qh=37816,$h=37817,eu=37818,tu=37819,nu=37820,iu=37821,cl=36492,ru=36494,su=36495,dm=36283,au=36284,ou=36285,lu=36286,pm=2200;var Gs=2300,Vs=2301,Yc=2302,Ls=2400,Ds=2401,hl=2402,v0=2500,y0=2501,fm=0,Yl=1,so=2;var Ps="",Bt="srgb",Pn="srgb-linear",Kl="linear",xt="srgb";var ds=7680;var _0=512,M0=513,S0=514,w0=515,T0=516,E0=517,A0=518,R0=519,cu=35044,Jl=35048;var Rp="300 es",Ws=2e3,ul=2001,Ki=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let n=this._listeners[e];if(n!==void 0){let i=n.indexOf(t);i!==-1&&n.splice(i,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let t=this._listeners[e.type];if(t!==void 0){e.target=this;let n=t.slice(0);for(let i=0,s=n.length;i<s;i++)n[i].call(this,e);e.target=null}}},Rn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Cp=1234567,Ns=Math.PI/180,js=180/Math.PI;function ti(){let r=4294967295*Math.random()|0,e=4294967295*Math.random()|0,t=4294967295*Math.random()|0,n=4294967295*Math.random()|0;return(Rn[255&r]+Rn[r>>8&255]+Rn[r>>16&255]+Rn[r>>24&255]+"-"+Rn[255&e]+Rn[e>>8&255]+"-"+Rn[e>>16&15|64]+Rn[e>>24&255]+"-"+Rn[63&t|128]+Rn[t>>8&255]+"-"+Rn[t>>16&255]+Rn[t>>24&255]+Rn[255&n]+Rn[n>>8&255]+Rn[n>>16&255]+Rn[n>>24&255]).toLowerCase()}function sn(r,e,t){return Math.max(e,Math.min(t,r))}function hu(r,e){return(r%e+e)%e}function ka(r,e,t){return(1-t)*r+t*e}function mi(r,e){switch(e.constructor){case Float32Array:return r;case Uint32Array:return r/4294967295;case Uint16Array:return r/65535;case Uint8Array:return r/255;case Int32Array:return Math.max(r/2147483647,-1);case Int16Array:return Math.max(r/32767,-1);case Int8Array:return Math.max(r/127,-1);default:throw new Error("Invalid component type.")}}function St(r,e){switch(e.constructor){case Float32Array:return r;case Uint32Array:return Math.round(4294967295*r);case Uint16Array:return Math.round(65535*r);case Uint8Array:return Math.round(255*r);case Int32Array:return Math.round(2147483647*r);case Int16Array:return Math.round(32767*r);case Int8Array:return Math.round(127*r);default:throw new Error("Invalid component type.")}}var Zl={DEG2RAD:Ns,RAD2DEG:js,generateUUID:ti,clamp:sn,euclideanModulo:hu,mapLinear:function(r,e,t,n,i){return n+(r-e)*(i-n)/(t-e)},inverseLerp:function(r,e,t){return r!==e?(t-r)/(e-r):0},lerp:ka,damp:function(r,e,t,n){return ka(r,e,1-Math.exp(-t*n))},pingpong:function(r,e=1){return e-Math.abs(hu(r,2*e)-e)},smoothstep:function(r,e,t){return r<=e?0:r>=t?1:(r=(r-e)/(t-e))*r*(3-2*r)},smootherstep:function(r,e,t){return r<=e?0:r>=t?1:(r=(r-e)/(t-e))*r*r*(r*(6*r-15)+10)},randInt:function(r,e){return r+Math.floor(Math.random()*(e-r+1))},randFloat:function(r,e){return r+Math.random()*(e-r)},randFloatSpread:function(r){return r*(.5-Math.random())},seededRandom:function(r){r!==void 0&&(Cp=r);let e=Cp+=1831565813;return e=Math.imul(e^e>>>15,1|e),e^=e+Math.imul(e^e>>>7,61|e),((e^e>>>14)>>>0)/4294967296},degToRad:function(r){return r*Ns},radToDeg:function(r){return r*js},isPowerOfTwo:function(r){return!(r&r-1)&&r!==0},ceilPowerOfTwo:function(r){return Math.pow(2,Math.ceil(Math.log(r)/Math.LN2))},floorPowerOfTwo:function(r){return Math.pow(2,Math.floor(Math.log(r)/Math.LN2))},setQuaternionFromProperEuler:function(r,e,t,n,i){let s=Math.cos,a=Math.sin,o=s(t/2),l=a(t/2),c=s((e+n)/2),h=a((e+n)/2),u=s((e-n)/2),d=a((e-n)/2),p=s((n-e)/2),f=a((n-e)/2);switch(i){case"XYX":r.set(o*h,l*u,l*d,o*c);break;case"YZY":r.set(l*d,o*h,l*u,o*c);break;case"ZXZ":r.set(l*u,l*d,o*h,o*c);break;case"XZX":r.set(o*h,l*f,l*p,o*c);break;case"YXY":r.set(l*p,o*h,l*f,o*c);break;case"ZYZ":r.set(l*f,l*p,o*h,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}},normalize:St,denormalize:mi},se=class r{constructor(e=0,t=0){r.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(sn(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*n-a*i+e.x,this.y=s*i+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},et=class r{constructor(e,t,n,i,s,a,o,l,c){r.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,s,a,o,l,c)}set(e,t,n,i,s,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=i,h[2]=o,h[3]=t,h[4]=s,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],p=n[5],f=n[8],g=i[0],m=i[3],b=i[6],x=i[1],v=i[4],y=i[7],A=i[2],M=i[5],C=i[8];return s[0]=a*g+o*x+l*A,s[3]=a*m+o*v+l*M,s[6]=a*b+o*y+l*C,s[1]=c*g+h*x+u*A,s[4]=c*m+h*v+u*M,s[7]=c*b+h*y+u*C,s[2]=d*g+p*x+f*A,s[5]=d*m+p*v+f*M,s[8]=d*b+p*y+f*C,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-n*s*h+n*o*l+i*s*c-i*a*l}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=h*a-o*c,d=o*l-h*s,p=c*s-a*l,f=t*u+n*d+i*p;if(f===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/f;return e[0]=u*g,e[1]=(i*c-h*n)*g,e[2]=(o*n-i*a)*g,e[3]=d*g,e[4]=(h*t-i*l)*g,e[5]=(i*s-o*t)*g,e[6]=p*g,e[7]=(n*l-c*t)*g,e[8]=(a*t-n*s)*g,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,s,a,o){let l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-i*c,i*l,-i*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(Kc.makeScale(e,t)),this}rotate(e){return this.premultiply(Kc.makeRotation(-e)),this}translate(e,t){return this.premultiply(Kc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Kc=new et;function mm(r){for(let e=r.length-1;e>=0;--e)if(r[e]>=65535)return!0;return!1}function Va(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function C0(){let r=Va("canvas");return r.style.display="block",r}var Pp={};function Ua(r){r in Pp||(Pp[r]=!0,console.warn(r))}var lt={enabled:!0,workingColorSpace:Pn,spaces:{},convert:function(r,e,t){return this.enabled!==!1&&e!==t&&e&&t&&(this.spaces[e].transfer===xt&&(r.r=Yi(r.r),r.g=Yi(r.g),r.b=Yi(r.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(r.applyMatrix3(this.spaces[e].toXYZ),r.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===xt&&(r.r=ks(r.r),r.g=ks(r.g),r.b=ks(r.b))),r},fromWorkingColorSpace:function(r,e){return this.convert(r,this.workingColorSpace,e)},toWorkingColorSpace:function(r,e){return this.convert(r,e,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Ps?Kl:this.spaces[r].transfer},getLuminanceCoefficients:function(r,e=this.workingColorSpace){return r.fromArray(this.spaces[e].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,e,t){return r.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}};function Yi(r){return r<.04045?.0773993808*r:Math.pow(.9478672986*r+.0521327014,2.4)}function ks(r){return r<.0031308?12.92*r:1.055*Math.pow(r,.41666)-.055}var Ip=[.64,.33,.3,.6,.15,.06],Lp=[.2126,.7152,.0722],Dp=[.3127,.329],Up=new et().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Np=new et().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),ps;lt.define({[Pn]:{primaries:Ip,whitePoint:Dp,transfer:Kl,toXYZ:Up,fromXYZ:Np,luminanceCoefficients:Lp,workingColorSpaceConfig:{unpackColorSpace:Bt},outputColorSpaceConfig:{drawingBufferColorSpace:Bt}},[Bt]:{primaries:Ip,whitePoint:Dp,transfer:xt,toXYZ:Up,fromXYZ:Np,luminanceCoefficients:Lp,outputColorSpaceConfig:{drawingBufferColorSpace:Bt}}});var uu=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{ps===void 0&&(ps=Va("canvas")),ps.width=e.width,ps.height=e.height;let n=ps.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=ps}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Va("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),s=i.data;for(let a=0;a<s.length;a++)s[a]=255*Yi(s[a]/255);return n.putImageData(i,0,0),t}if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(255*Yi(t[n]/255)):t[n]=Yi(t[n]);return{data:t,width:e.width,height:e.height}}return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},P0=0,dl=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:P0++}),this.uuid=ti(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?s.push(Jc(i[a].image)):s.push(Jc(i[a]))}else s=Jc(i);n.url=s}return t||(e.images[this.uuid]=n),n}};function Jc(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?uu.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var I0=0,mn=class r extends Ki{constructor(e=r.DEFAULT_IMAGE,t=r.DEFAULT_MAPPING,n=1001,i=1001,s=1006,a=1008,o=1023,l=1009,c=r.DEFAULT_ANISOTROPY,h=""){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:I0++}),this.uuid=ti(),this.name="",this.source=new dl(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new se(0,0),this.repeat=new se(1,1),this.center=new se(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new et,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==im)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case gi:e.x=e.x-Math.floor(e.x);break;case Xr:e.x=e.x<0?0:1;break;case Ba:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case gi:e.y=e.y-Math.floor(e.y);break;case Xr:e.y=e.y<0?0:1;break;case Ba:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};mn.DEFAULT_IMAGE=null,mn.DEFAULT_MAPPING=im,mn.DEFAULT_ANISOTROPY=1;var mt=class r{constructor(e=0,t=0,n=0,i=1){r.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*i+a[12]*s,this.y=a[1]*t+a[5]*n+a[9]*i+a[13]*s,this.z=a[2]*t+a[6]*n+a[10]*i+a[14]*s,this.w=a[3]*t+a[7]*n+a[11]*i+a[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,s,l=e.elements,c=l[0],h=l[4],u=l[8],d=l[1],p=l[5],f=l[9],g=l[2],m=l[6],b=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-g)<.01&&Math.abs(f-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+g)<.1&&Math.abs(f+m)<.1&&Math.abs(c+p+b-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let v=(c+1)/2,y=(p+1)/2,A=(b+1)/2,M=(h+d)/4,C=(u+g)/4,D=(f+m)/4;return v>y&&v>A?v<.01?(n=0,i=.707106781,s=.707106781):(n=Math.sqrt(v),i=M/n,s=C/n):y>A?y<.01?(n=.707106781,i=0,s=.707106781):(i=Math.sqrt(y),n=M/i,s=D/i):A<.01?(n=.707106781,i=.707106781,s=0):(s=Math.sqrt(A),n=C/s,i=D/s),this.set(n,i,s,t),this}let x=Math.sqrt((m-f)*(m-f)+(u-g)*(u-g)+(d-h)*(d-h));return Math.abs(x)<.001&&(x=1),this.x=(m-f)/x,this.y=(u-g)/x,this.z=(d-h)/x,this.w=Math.acos((c+p+b-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},du=class extends Ki{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new mt(0,0,e,t),this.scissorTest=!1,this.viewport=new mt(0,0,e,t);let i={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Yn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let s=new mn(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);s.flipY=!1,s.generateMipmaps=n.generateMipmaps,s.internalFormat=n.internalFormat,this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,s=this.textures.length;i<s;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,i=e.textures.length;n<i;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new dl(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Sn=class extends du{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},pl=class extends mn{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=zn,this.minFilter=zn,this.wrapR=Xr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var pu=class extends mn{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=zn,this.minFilter=zn,this.wrapR=Xr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var on=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,s,a,o){let l=n[i+0],c=n[i+1],h=n[i+2],u=n[i+3],d=s[a+0],p=s[a+1],f=s[a+2],g=s[a+3];if(o===0)return e[t+0]=l,e[t+1]=c,e[t+2]=h,void(e[t+3]=u);if(o===1)return e[t+0]=d,e[t+1]=p,e[t+2]=f,void(e[t+3]=g);if(u!==g||l!==d||c!==p||h!==f){let m=1-o,b=l*d+c*p+h*f+u*g,x=b>=0?1:-1,v=1-b*b;if(v>Number.EPSILON){let A=Math.sqrt(v),M=Math.atan2(A,b*x);m=Math.sin(m*M)/A,o=Math.sin(o*M)/A}let y=o*x;if(l=l*m+d*y,c=c*m+p*y,h=h*m+f*y,u=u*m+g*y,m===1-o){let A=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=A,c*=A,h*=A,u*=A}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,i,s,a){let o=n[i],l=n[i+1],c=n[i+2],h=n[i+3],u=s[a],d=s[a+1],p=s[a+2],f=s[a+3];return e[t]=o*f+h*u+l*p-c*d,e[t+1]=l*f+h*d+c*u-o*p,e[t+2]=c*f+h*p+o*d-l*u,e[t+3]=h*f-o*u-l*d-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,i=e._y,s=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(i/2),u=o(s/2),d=l(n/2),p=l(i/2),f=l(s/2);switch(a){case"XYZ":this._x=d*h*u+c*p*f,this._y=c*p*u-d*h*f,this._z=c*h*f+d*p*u,this._w=c*h*u-d*p*f;break;case"YXZ":this._x=d*h*u+c*p*f,this._y=c*p*u-d*h*f,this._z=c*h*f-d*p*u,this._w=c*h*u+d*p*f;break;case"ZXY":this._x=d*h*u-c*p*f,this._y=c*p*u+d*h*f,this._z=c*h*f+d*p*u,this._w=c*h*u-d*p*f;break;case"ZYX":this._x=d*h*u-c*p*f,this._y=c*p*u+d*h*f,this._z=c*h*f-d*p*u,this._w=c*h*u+d*p*f;break;case"YZX":this._x=d*h*u+c*p*f,this._y=c*p*u+d*h*f,this._z=c*h*f-d*p*u,this._w=c*h*u-d*p*f;break;case"XZY":this._x=d*h*u-c*p*f,this._y=c*p*u-d*h*f,this._z=c*h*f+d*p*u,this._w=c*h*u+d*p*f;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],s=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],u=t[10],d=n+o+u;if(d>0){let p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(h-l)*p,this._y=(s-c)*p,this._z=(a-i)*p}else if(n>o&&n>u){let p=2*Math.sqrt(1+n-o-u);this._w=(h-l)/p,this._x=.25*p,this._y=(i+a)/p,this._z=(s+c)/p}else if(o>u){let p=2*Math.sqrt(1+o-n-u);this._w=(s-c)/p,this._x=(i+a)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+u-n-o);this._w=(a-i)/p,this._x=(s+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(sn(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,s=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+a*o+i*c-s*l,this._y=i*h+a*l+s*o-n*c,this._z=s*h+a*c+n*l-i*o,this._w=a*h-n*o-i*l-s*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,i=this._y,s=this._z,a=this._w,o=a*e._w+n*e._x+i*e._y+s*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=i,this._z=s,this;let l=1-o*o;if(l<=Number.EPSILON){let p=1-t;return this._w=p*a+t*this._w,this._x=p*n+t*this._x,this._y=p*i+t*this._y,this._z=p*s+t*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,o),u=Math.sin((1-t)*h)/c,d=Math.sin(t*h)/c;return this._w=a*u+this._w*d,this._x=n*u+this._x*d,this._y=i*u+this._y*d,this._z=s*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},w=class r{constructor(e=0,t=0,n=0){r.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(kp.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(kp.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*i,this.y=s[1]*t+s[4]*n+s[7]*i,this.z=s[2]*t+s[5]*n+s[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=e.elements,a=1/(s[3]*t+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*i+s[12])*a,this.y=(s[1]*t+s[5]*n+s[9]*i+s[13])*a,this.z=(s[2]*t+s[6]*n+s[10]*i+s[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,s=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*i-o*n),h=2*(o*t-s*i),u=2*(s*n-a*t);return this.x=t+l*c+a*u-o*h,this.y=n+l*h+o*c-s*u,this.z=i+l*u+s*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*i,this.y=s[1]*t+s[5]*n+s[9]*i,this.z=s[2]*t+s[6]*n+s[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,s=e.z,a=t.x,o=t.y,l=t.z;return this.x=i*l-s*o,this.y=s*a-n*l,this.z=n*o-i*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Zc.copy(this).projectOnVector(e),this.sub(Zc)}reflect(e){return this.sub(Zc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(sn(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,4*t)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,3*t)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=2*Math.random()-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Zc=new w,kp=new on,gn=class{constructor(e=new w(1/0,1/0,1/0),t=new w(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(di.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(di.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=di.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,di):di.fromBufferAttribute(s,a),di.applyMatrix4(e.matrixWorld),this.expandByPoint(di);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),So.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),So.copy(n.boundingBox)),So.applyMatrix4(e.matrixWorld),this.union(So)}let i=e.children;for(let s=0,a=i.length;s<a;s++)this.expandByObject(i[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,di),di.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(_a),wo.subVectors(this.max,_a),fs.subVectors(e.a,_a),ms.subVectors(e.b,_a),gs.subVectors(e.c,_a),fr.subVectors(ms,fs),mr.subVectors(gs,ms),Fr.subVectors(fs,gs);let t=[0,-fr.z,fr.y,0,-mr.z,mr.y,0,-Fr.z,Fr.y,fr.z,0,-fr.x,mr.z,0,-mr.x,Fr.z,0,-Fr.x,-fr.y,fr.x,0,-mr.y,mr.x,0,-Fr.y,Fr.x,0];return!!Qc(t,fs,ms,gs,wo)&&(t=[1,0,0,0,1,0,0,0,1],!!Qc(t,fs,ms,gs,wo)&&(To.crossVectors(fr,mr),t=[To.x,To.y,To.z],Qc(t,fs,ms,gs,wo)))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,di).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=.5*this.getSize(di).length()),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(zi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),zi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),zi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),zi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),zi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),zi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),zi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),zi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(zi)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},zi=[new w,new w,new w,new w,new w,new w,new w,new w],di=new w,So=new gn,fs=new w,ms=new w,gs=new w,fr=new w,mr=new w,Fr=new w,_a=new w,wo=new w,To=new w,zr=new w;function Qc(r,e,t,n,i){for(let s=0,a=r.length-3;s<=a;s+=3){zr.fromArray(r,s);let o=i.x*Math.abs(zr.x)+i.y*Math.abs(zr.y)+i.z*Math.abs(zr.z),l=e.dot(zr),c=t.dot(zr),h=n.dot(zr);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var L0=new gn,Ma=new w,$c=new w,Bn=class{constructor(e=new w,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):L0.setFromPoints(e).getCenter(n);let i=0;for(let s=0,a=e.length;s<a;s++)i=Math.max(i,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ma.subVectors(e,this.center);let t=Ma.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=.5*(n-this.radius);this.center.addScaledVector(Ma,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):($c.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ma.copy(e.center).add($c)),this.expandByPoint(Ma.copy(e.center).sub($c))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},Bi=new w,eh=new w,Eo=new w,gr=new w,th=new w,Ao=new w,nh=new w,Yr=class{constructor(e=new w,t=new w(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Bi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Bi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Bi.copy(this.origin).addScaledVector(this.direction,t),Bi.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){eh.copy(e).add(t).multiplyScalar(.5),Eo.copy(t).sub(e).normalize(),gr.copy(this.origin).sub(eh);let s=.5*e.distanceTo(t),a=-this.direction.dot(Eo),o=gr.dot(this.direction),l=-gr.dot(Eo),c=gr.lengthSq(),h=Math.abs(1-a*a),u,d,p,f;if(h>0)if(u=a*l-o,d=a*o-l,f=s*h,u>=0)if(d>=-f)if(d<=f){let g=1/h;u*=g,d*=g,p=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=s,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*l)+c;else d=-s,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*l)+c;else d<=-f?(u=Math.max(0,-(-a*s+o)),d=u>0?-s:Math.min(Math.max(-s,-l),s),p=-u*u+d*(d+2*l)+c):d<=f?(u=0,d=Math.min(Math.max(-s,-l),s),p=d*(d+2*l)+c):(u=Math.max(0,-(a*s+o)),d=u>0?s:Math.min(Math.max(-s,-l),s),p=-u*u+d*(d+2*l)+c);else d=a>0?-s:s,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(eh).addScaledVector(Eo,d),p}intersectSphere(e,t){Bi.subVectors(e.center,this.origin);let n=Bi.dot(this.direction),i=Bi.dot(Bi)-n*n,s=e.radius*e.radius;if(i>s)return null;let a=Math.sqrt(s-i),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0?!0:e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,s,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,i=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,i=(e.min.x-d.x)*c),h>=0?(s=(e.min.y-d.y)*h,a=(e.max.y-d.y)*h):(s=(e.max.y-d.y)*h,a=(e.min.y-d.y)*h),n>a||s>i?null:((s>n||isNaN(n))&&(n=s),(a<i||isNaN(i))&&(i=a),u>=0?(o=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),n>l||o>i?null:((o>n||n!=n)&&(n=o),(l<i||i!=i)&&(i=l),i<0?null:this.at(n>=0?n:i,t)))}intersectsBox(e){return this.intersectBox(e,Bi)!==null}intersectTriangle(e,t,n,i,s){th.subVectors(t,e),Ao.subVectors(n,e),nh.crossVectors(th,Ao);let a,o=this.direction.dot(nh);if(o>0){if(i)return null;a=1}else{if(!(o<0))return null;a=-1,o=-o}gr.subVectors(this.origin,e);let l=a*this.direction.dot(Ao.crossVectors(gr,Ao));if(l<0)return null;let c=a*this.direction.dot(th.cross(gr));if(c<0||l+c>o)return null;let h=-a*gr.dot(nh);return h<0?null:this.at(h/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Fe=class r{constructor(e,t,n,i,s,a,o,l,c,h,u,d,p,f,g,m){r.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,s,a,o,l,c,h,u,d,p,f,g,m)}set(e,t,n,i,s,a,o,l,c,h,u,d,p,f,g,m){let b=this.elements;return b[0]=e,b[4]=t,b[8]=n,b[12]=i,b[1]=s,b[5]=a,b[9]=o,b[13]=l,b[2]=c,b[6]=h,b[10]=u,b[14]=d,b[3]=p,b[7]=f,b[11]=g,b[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new r().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,i=1/bs.setFromMatrixColumn(e,0).length(),s=1/bs.setFromMatrixColumn(e,1).length(),a=1/bs.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,s=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(s),u=Math.sin(s);if(e.order==="XYZ"){let d=a*h,p=a*u,f=o*h,g=o*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=p+f*c,t[5]=d-g*c,t[9]=-o*l,t[2]=g-d*c,t[6]=f+p*c,t[10]=a*l}else if(e.order==="YXZ"){let d=l*h,p=l*u,f=c*h,g=c*u;t[0]=d+g*o,t[4]=f*o-p,t[8]=a*c,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=p*o-f,t[6]=g+d*o,t[10]=a*l}else if(e.order==="ZXY"){let d=l*h,p=l*u,f=c*h,g=c*u;t[0]=d-g*o,t[4]=-a*u,t[8]=f+p*o,t[1]=p+f*o,t[5]=a*h,t[9]=g-d*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let d=a*h,p=a*u,f=o*h,g=o*u;t[0]=l*h,t[4]=f*c-p,t[8]=d*c+g,t[1]=l*u,t[5]=g*c+d,t[9]=p*c-f,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let d=a*l,p=a*c,f=o*l,g=o*c;t[0]=l*h,t[4]=g-d*u,t[8]=f*u+p,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=p*u+f,t[10]=d-g*u}else if(e.order==="XZY"){let d=a*l,p=a*c,f=o*l,g=o*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=d*u+g,t[5]=a*h,t[9]=p*u-f,t[2]=f*u-p,t[6]=o*h,t[10]=g*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(D0,e,U0)}lookAt(e,t,n){let i=this.elements;return Xn.subVectors(e,t),Xn.lengthSq()===0&&(Xn.z=1),Xn.normalize(),br.crossVectors(n,Xn),br.lengthSq()===0&&(Math.abs(n.z)===1?Xn.x+=1e-4:Xn.z+=1e-4,Xn.normalize(),br.crossVectors(n,Xn)),br.normalize(),Ro.crossVectors(Xn,br),i[0]=br.x,i[4]=Ro.x,i[8]=Xn.x,i[1]=br.y,i[5]=Ro.y,i[9]=Xn.y,i[2]=br.z,i[6]=Ro.z,i[10]=Xn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],p=n[13],f=n[2],g=n[6],m=n[10],b=n[14],x=n[3],v=n[7],y=n[11],A=n[15],M=i[0],C=i[4],D=i[8],k=i[12],H=i[1],j=i[5],B=i[9],K=i[13],q=i[2],ne=i[6],V=i[10],Q=i[14],Z=i[3],ge=i[7],Ee=i[11],ae=i[15];return s[0]=a*M+o*H+l*q+c*Z,s[4]=a*C+o*j+l*ne+c*ge,s[8]=a*D+o*B+l*V+c*Ee,s[12]=a*k+o*K+l*Q+c*ae,s[1]=h*M+u*H+d*q+p*Z,s[5]=h*C+u*j+d*ne+p*ge,s[9]=h*D+u*B+d*V+p*Ee,s[13]=h*k+u*K+d*Q+p*ae,s[2]=f*M+g*H+m*q+b*Z,s[6]=f*C+g*j+m*ne+b*ge,s[10]=f*D+g*B+m*V+b*Ee,s[14]=f*k+g*K+m*Q+b*ae,s[3]=x*M+v*H+y*q+A*Z,s[7]=x*C+v*j+y*ne+A*ge,s[11]=x*D+v*B+y*V+A*Ee,s[15]=x*k+v*K+y*Q+A*ae,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],s=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],u=e[6],d=e[10],p=e[14];return e[3]*(+s*l*u-i*c*u-s*o*d+n*c*d+i*o*p-n*l*p)+e[7]*(+t*l*p-t*c*d+s*a*d-i*a*p+i*c*h-s*l*h)+e[11]*(+t*c*u-t*o*p-s*a*u+n*a*p+s*o*h-n*c*h)+e[15]*(-i*o*h-t*l*u+t*o*d+i*a*u-n*a*d+n*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=e[9],d=e[10],p=e[11],f=e[12],g=e[13],m=e[14],b=e[15],x=u*m*c-g*d*c+g*l*p-o*m*p-u*l*b+o*d*b,v=f*d*c-h*m*c-f*l*p+a*m*p+h*l*b-a*d*b,y=h*g*c-f*u*c+f*o*p-a*g*p-h*o*b+a*u*b,A=f*u*l-h*g*l-f*o*d+a*g*d+h*o*m-a*u*m,M=t*x+n*v+i*y+s*A;if(M===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let C=1/M;return e[0]=x*C,e[1]=(g*d*s-u*m*s-g*i*p+n*m*p+u*i*b-n*d*b)*C,e[2]=(o*m*s-g*l*s+g*i*c-n*m*c-o*i*b+n*l*b)*C,e[3]=(u*l*s-o*d*s-u*i*c+n*d*c+o*i*p-n*l*p)*C,e[4]=v*C,e[5]=(h*m*s-f*d*s+f*i*p-t*m*p-h*i*b+t*d*b)*C,e[6]=(f*l*s-a*m*s-f*i*c+t*m*c+a*i*b-t*l*b)*C,e[7]=(a*d*s-h*l*s+h*i*c-t*d*c-a*i*p+t*l*p)*C,e[8]=y*C,e[9]=(f*u*s-h*g*s-f*n*p+t*g*p+h*n*b-t*u*b)*C,e[10]=(a*g*s-f*o*s+f*n*c-t*g*c-a*n*b+t*o*b)*C,e[11]=(h*o*s-a*u*s-h*n*c+t*u*c+a*n*p-t*o*p)*C,e[12]=A*C,e[13]=(h*g*i-f*u*i+f*n*d-t*g*d-h*n*m+t*u*m)*C,e[14]=(f*o*i-a*g*i-f*n*l+t*g*l+a*n*m-t*o*m)*C,e[15]=(a*u*i-h*o*i+h*n*l-t*u*l-a*n*d+t*o*d)*C,this}scale(e){let t=this.elements,n=e.x,i=e.y,s=e.z;return t[0]*=n,t[4]*=i,t[8]*=s,t[1]*=n,t[5]*=i,t[9]*=s,t[2]*=n,t[6]*=i,t[10]*=s,t[3]*=n,t[7]*=i,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),s=1-n,a=e.x,o=e.y,l=e.z,c=s*a,h=s*o;return this.set(c*a+n,c*o-i*l,c*l+i*o,0,c*o+i*l,h*o+n,h*l-i*a,0,c*l-i*o,h*l+i*a,s*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,s,a){return this.set(1,n,s,0,e,1,a,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,s=t._x,a=t._y,o=t._z,l=t._w,c=s+s,h=a+a,u=o+o,d=s*c,p=s*h,f=s*u,g=a*h,m=a*u,b=o*u,x=l*c,v=l*h,y=l*u,A=n.x,M=n.y,C=n.z;return i[0]=(1-(g+b))*A,i[1]=(p+y)*A,i[2]=(f-v)*A,i[3]=0,i[4]=(p-y)*M,i[5]=(1-(d+b))*M,i[6]=(m+x)*M,i[7]=0,i[8]=(f+v)*C,i[9]=(m-x)*C,i[10]=(1-(d+g))*C,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements,s=bs.set(i[0],i[1],i[2]).length(),a=bs.set(i[4],i[5],i[6]).length(),o=bs.set(i[8],i[9],i[10]).length();this.determinant()<0&&(s=-s),e.x=i[12],e.y=i[13],e.z=i[14],pi.copy(this);let l=1/s,c=1/a,h=1/o;return pi.elements[0]*=l,pi.elements[1]*=l,pi.elements[2]*=l,pi.elements[4]*=c,pi.elements[5]*=c,pi.elements[6]*=c,pi.elements[8]*=h,pi.elements[9]*=h,pi.elements[10]*=h,t.setFromRotationMatrix(pi),n.x=s,n.y=a,n.z=o,this}makePerspective(e,t,n,i,s,a,o=2e3){let l=this.elements,c=2*s/(t-e),h=2*s/(n-i),u=(t+e)/(t-e),d=(n+i)/(n-i),p,f;if(o===Ws)p=-(a+s)/(a-s),f=-2*a*s/(a-s);else{if(o!==ul)throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);p=-a/(a-s),f=-a*s/(a-s)}return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=f,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,i,s,a,o=2e3){let l=this.elements,c=1/(t-e),h=1/(n-i),u=1/(a-s),d=(t+e)*c,p=(n+i)*h,f,g;if(o===Ws)f=(a+s)*u,g=-2*u;else{if(o!==ul)throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);f=s*u,g=-1*u}return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-p,l[2]=0,l[6]=0,l[10]=g,l[14]=-f,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},bs=new w,pi=new Fe,D0=new w(0,0,0),U0=new w(1,1,1),br=new w,Ro=new w,Xn=new w,Op=new Fe,Fp=new on,ii=class r{constructor(e=0,t=0,n=0,i=r.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,s=i[0],a=i[4],o=i[8],l=i[1],c=i[5],h=i[9],u=i[2],d=i[6],p=i[10];switch(t){case"XYZ":this._y=Math.asin(sn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-sn(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(sn(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-sn(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(sn(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-sn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Op.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Op,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Fp.setFromEuler(this),this.setFromQuaternion(Fp,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ii.DEFAULT_ORDER="XYZ";var Wa=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return!!(this.mask&e.mask)}isEnabled(e){return!!(this.mask&1<<e)}},N0=0,zp=new w,xs=new on,Hi=new Fe,Co=new w,Sa=new w,k0=new w,O0=new on,Bp=new w(1,0,0),Hp=new w(0,1,0),Gp=new w(0,0,1),Vp={type:"added"},F0={type:"removed"},vs={type:"childadded",child:null},ih={type:"childremoved",child:null},Ft=class r extends Ki{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:N0++}),this.uuid=ti(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=r.DEFAULT_UP.clone();let e=new w,t=new ii,n=new on,i=new w(1,1,1);t._onChange(function(){n.setFromEuler(t,!1)}),n._onChange(function(){t.setFromQuaternion(n,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Fe},normalMatrix:{value:new et}}),this.matrix=new Fe,this.matrixWorld=new Fe,this.matrixAutoUpdate=r.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=r.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Wa,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return xs.setFromAxisAngle(e,t),this.quaternion.multiply(xs),this}rotateOnWorldAxis(e,t){return xs.setFromAxisAngle(e,t),this.quaternion.premultiply(xs),this}rotateX(e){return this.rotateOnAxis(Bp,e)}rotateY(e){return this.rotateOnAxis(Hp,e)}rotateZ(e){return this.rotateOnAxis(Gp,e)}translateOnAxis(e,t){return zp.copy(e).applyQuaternion(this.quaternion),this.position.add(zp.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Bp,e)}translateY(e){return this.translateOnAxis(Hp,e)}translateZ(e){return this.translateOnAxis(Gp,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Hi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Co.copy(e):Co.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),Sa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Hi.lookAt(Sa,Co,this.up):Hi.lookAt(Co,Sa,this.up),this.quaternion.setFromRotationMatrix(Hi),i&&(Hi.extractRotation(i.matrixWorld),xs.setFromRotationMatrix(Hi),this.quaternion.premultiply(xs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Vp),vs.child=e,this.dispatchEvent(vs),vs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(F0),ih.child=e,this.dispatchEvent(ih),ih.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Hi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Hi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Hi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Vp),vs.child=e,this.dispatchEvent(vs),vs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let s=this.children[n].getObjectByProperty(e,t);if(s!==void 0)return s}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let i=this.children;for(let s=0,a=i.length;s<a;s++)i[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Sa,e,k0),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Sa,O0,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let i=this.children;for(let s=0,a=i.length;s<a;s++)i[s].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let i={};function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()})),this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];s(e.shapes,u)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(s(e.materials,this.material[l]));i.material=o}else i.material=s(e.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];i.animations.push(s(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),u=a(e.shapes),d=a(e.skeletons),p=a(e.animations),f=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),p.length>0&&(n.animations=p),f.length>0&&(n.nodes=f)}return n.object=i,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}};Ft.DEFAULT_UP=new w(0,1,0),Ft.DEFAULT_MATRIX_AUTO_UPDATE=!0,Ft.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var fi=new w,Gi=new w,rh=new w,Vi=new w,ys=new w,_s=new w,Wp=new w,sh=new w,ah=new w,oh=new w,lh=new mt,ch=new mt,hh=new mt,Xi=class r{constructor(e=new w,t=new w,n=new w){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),fi.subVectors(e,t),i.cross(fi);let s=i.lengthSq();return s>0?i.multiplyScalar(1/Math.sqrt(s)):i.set(0,0,0)}static getBarycoord(e,t,n,i,s){fi.subVectors(i,t),Gi.subVectors(n,t),rh.subVectors(e,t);let a=fi.dot(fi),o=fi.dot(Gi),l=fi.dot(rh),c=Gi.dot(Gi),h=Gi.dot(rh),u=a*c-o*o;if(u===0)return s.set(0,0,0),null;let d=1/u,p=(c*l-o*h)*d,f=(a*h-o*l)*d;return s.set(1-p-f,f,p)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,Vi)!==null&&Vi.x>=0&&Vi.y>=0&&Vi.x+Vi.y<=1}static getInterpolation(e,t,n,i,s,a,o,l){return this.getBarycoord(e,t,n,i,Vi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Vi.x),l.addScaledVector(a,Vi.y),l.addScaledVector(o,Vi.z),l)}static getInterpolatedAttribute(e,t,n,i,s,a){return lh.setScalar(0),ch.setScalar(0),hh.setScalar(0),lh.fromBufferAttribute(e,t),ch.fromBufferAttribute(e,n),hh.fromBufferAttribute(e,i),a.setScalar(0),a.addScaledVector(lh,s.x),a.addScaledVector(ch,s.y),a.addScaledVector(hh,s.z),a}static isFrontFacing(e,t,n,i){return fi.subVectors(n,t),Gi.subVectors(e,t),fi.cross(Gi).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return fi.subVectors(this.c,this.b),Gi.subVectors(this.a,this.b),.5*fi.cross(Gi).length()}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return r.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return r.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,s){return r.getInterpolation(e,this.a,this.b,this.c,t,n,i,s)}containsPoint(e){return r.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return r.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,s=this.c,a,o;ys.subVectors(i,n),_s.subVectors(s,n),sh.subVectors(e,n);let l=ys.dot(sh),c=_s.dot(sh);if(l<=0&&c<=0)return t.copy(n);ah.subVectors(e,i);let h=ys.dot(ah),u=_s.dot(ah);if(h>=0&&u<=h)return t.copy(i);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return a=l/(l-h),t.copy(n).addScaledVector(ys,a);oh.subVectors(e,s);let p=ys.dot(oh),f=_s.dot(oh);if(f>=0&&p<=f)return t.copy(s);let g=p*c-l*f;if(g<=0&&c>=0&&f<=0)return o=c/(c-f),t.copy(n).addScaledVector(_s,o);let m=h*f-p*u;if(m<=0&&u-h>=0&&p-f>=0)return Wp.subVectors(s,i),o=(u-h)/(u-h+(p-f)),t.copy(i).addScaledVector(Wp,o);let b=1/(m+g+d);return a=g*b,o=d*b,t.copy(n).addScaledVector(ys,a).addScaledVector(_s,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},gm={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},xr={h:0,s:0,l:0},Po={h:0,s:0,l:0};function uh(r,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?r+6*(e-r)*t:t<.5?e:t<2/3?r+6*(e-r)*(2/3-t):r}var Re=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Bt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(255&e)/255,lt.toWorkingColorSpace(this,t),this}setRGB(e,t,n,i=lt.workingColorSpace){return this.r=e,this.g=t,this.b=n,lt.toWorkingColorSpace(this,i),this}setHSL(e,t,n,i=lt.workingColorSpace){if(e=hu(e,1),t=sn(t,0,1),n=sn(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+t):n+t-n*t,a=2*n-s;this.r=uh(a,s,e+1/3),this.g=uh(a,s,e),this.b=uh(a,s,e-1/3)}return lt.toWorkingColorSpace(this,i),this}setStyle(e,t=Bt){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=i[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Bt){let n=gm[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Yi(e.r),this.g=Yi(e.g),this.b=Yi(e.b),this}copyLinearToSRGB(e){return this.r=ks(e.r),this.g=ks(e.g),this.b=ks(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Bt){return lt.fromWorkingColorSpace(Cn.copy(this),e),65536*Math.round(sn(255*Cn.r,0,255))+256*Math.round(sn(255*Cn.g,0,255))+Math.round(sn(255*Cn.b,0,255))}getHexString(e=Bt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=lt.workingColorSpace){lt.fromWorkingColorSpace(Cn.copy(this),t);let n=Cn.r,i=Cn.g,s=Cn.b,a=Math.max(n,i,s),o=Math.min(n,i,s),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(i-s)/u+(i<s?6:0);break;case i:l=(s-n)/u+2;break;case s:l=(n-i)/u+4}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=lt.workingColorSpace){return lt.fromWorkingColorSpace(Cn.copy(this),t),e.r=Cn.r,e.g=Cn.g,e.b=Cn.b,e}getStyle(e=Bt){lt.fromWorkingColorSpace(Cn.copy(this),e);let t=Cn.r,n=Cn.g,i=Cn.b;return e!==Bt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(255*t)},${Math.round(255*n)},${Math.round(255*i)})`}offsetHSL(e,t,n){return this.getHSL(xr),this.setHSL(xr.h+e,xr.s+t,xr.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(xr),e.getHSL(Po);let n=ka(xr.h,Po.h,t),i=ka(xr.s,Po.s,t),s=ka(xr.l,Po.l,t);return this.setHSL(n,i,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*i,this.g=s[1]*t+s[4]*n+s[7]*i,this.b=s[2]*t+s[5]*n+s[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Cn=new Re;Re.NAMES=gm;var z0=0,Hn=class extends Ki{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:z0++}),this.uuid=ti(),this.name="",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Dh,this.blendDst=Uh,this.blendEquation=jr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Re(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ds,this.stencilZFail=ds,this.stencilZPass=ds,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];i!==void 0?i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n:console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`)}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};function i(s){let a=[];for(let o in s){let l=s[o];delete l.metadata,a.push(l)}return a}if(n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==1&&(n.blending=this.blending),this.side!==0&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Dh&&(n.blendSrc=this.blendSrc),this.blendDst!==Uh&&(n.blendDst=this.blendDst),this.blendEquation!==jr&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==3&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==519&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ds&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ds&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ds&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData),t){let s=i(e.textures),a=i(e.images);s.length>0&&(n.textures=s),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=new Array(i);for(let s=0;s!==i;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},ln=class extends Hn{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new Re(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ii,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Fv=B0();function B0(){let r=new ArrayBuffer(4),e=new Float32Array(r),t=new Uint32Array(r),n=new Uint32Array(512),i=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(n[l]=0,n[256|l]=32768,i[l]=24,i[256|l]=24):c<-14?(n[l]=1024>>-c-14,n[256|l]=1024>>-c-14|32768,i[l]=-c-1,i[256|l]=-c-1):c<=15?(n[l]=c+15<<10,n[256|l]=c+15<<10|32768,i[l]=13,i[256|l]=13):c<128?(n[l]=31744,n[256|l]=64512,i[l]=24,i[256|l]=24):(n[l]=31744,n[256|l]=64512,i[l]=13,i[256|l]=13)}let s=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;!(8388608&c);)c<<=1,h-=8388608;c&=-8388609,h+=947912704,s[l]=c|h}for(let l=1024;l<2048;++l)s[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)a[l]=l<<23;a[31]=1199570944,a[32]=2147483648;for(let l=33;l<63;++l)a[l]=2147483648+(l-32<<23);a[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(o[l]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:i,mantissaTable:s,exponentTable:a,offsetTable:o}}var en=new w,Io=new se,gt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=cu,this.updateRanges=[],this.gpuType=Kn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Io.fromBufferAttribute(this,t),Io.applyMatrix3(e),this.setXY(t,Io.x,Io.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)en.fromBufferAttribute(this,t),en.applyMatrix3(e),this.setXYZ(t,en.x,en.y,en.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)en.fromBufferAttribute(this,t),en.applyMatrix4(e),this.setXYZ(t,en.x,en.y,en.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)en.fromBufferAttribute(this,t),en.applyNormalMatrix(e),this.setXYZ(t,en.x,en.y,en.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)en.fromBufferAttribute(this,t),en.transformDirection(e),this.setXYZ(t,en.x,en.y,en.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=mi(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=St(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=mi(t,this.array)),t}setX(e,t){return this.normalized&&(t=St(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=mi(t,this.array)),t}setY(e,t){return this.normalized&&(t=St(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=mi(t,this.array)),t}setZ(e,t){return this.normalized&&(t=St(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=mi(t,this.array)),t}setW(e,t){return this.normalized&&(t=St(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=St(t,this.array),n=St(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=St(t,this.array),n=St(n,this.array),i=St(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,s){return e*=this.itemSize,this.normalized&&(t=St(t,this.array),n=St(n,this.array),i=St(i,this.array),s=St(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==cu&&(e.usage=this.usage),e}};var fl=class extends gt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var ml=class extends gt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var He=class extends gt{constructor(e,t,n){super(new Float32Array(e),t,n)}},H0=0,ei=new Fe,dh=new Ft,Ms=new w,qn=new gn,wa=new gn,fn=new w,it=class r extends Ki{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:H0++}),this.uuid=ti(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(mm(e)?ml:fl)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new et().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return ei.makeRotationFromQuaternion(e),this.applyMatrix4(ei),this}rotateX(e){return ei.makeRotationX(e),this.applyMatrix4(ei),this}rotateY(e){return ei.makeRotationY(e),this.applyMatrix4(ei),this}rotateZ(e){return ei.makeRotationZ(e),this.applyMatrix4(ei),this}translate(e,t,n){return ei.makeTranslation(e,t,n),this.applyMatrix4(ei),this}scale(e,t,n){return ei.makeScale(e,t,n),this.applyMatrix4(ei),this}lookAt(e){return dh.lookAt(e),dh.updateMatrix(),this.applyMatrix4(dh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ms).negate(),this.translate(Ms.x,Ms.y,Ms.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,s=e.length;i<s;i++){let a=e[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new He(n,3))}else{for(let n=0,i=t.count;n<i;n++){let s=e[n];t.setXYZ(n,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new gn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)return console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),void this.boundingBox.set(new w(-1/0,-1/0,-1/0),new w(1/0,1/0,1/0));if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let s=t[n];qn.setFromBufferAttribute(s),this.morphTargetsRelative?(fn.addVectors(this.boundingBox.min,qn.min),this.boundingBox.expandByPoint(fn),fn.addVectors(this.boundingBox.max,qn.max),this.boundingBox.expandByPoint(fn)):(this.boundingBox.expandByPoint(qn.min),this.boundingBox.expandByPoint(qn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Bn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)return console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),void this.boundingSphere.set(new w,1/0);if(e){let n=this.boundingSphere.center;if(qn.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){let o=t[s];wa.setFromBufferAttribute(o),this.morphTargetsRelative?(fn.addVectors(qn.min,wa.min),qn.expandByPoint(fn),fn.addVectors(qn.max,wa.max),qn.expandByPoint(fn)):(qn.expandByPoint(wa.min),qn.expandByPoint(wa.max))}qn.getCenter(n);let i=0;for(let s=0,a=e.count;s<a;s++)fn.fromBufferAttribute(e,s),i=Math.max(i,n.distanceToSquared(fn));if(t)for(let s=0,a=t.length;s<a;s++){let o=t[s],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)fn.fromBufferAttribute(o,c),l&&(Ms.fromBufferAttribute(e,c),fn.add(Ms)),i=Math.max(i,n.distanceToSquared(fn))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0)return void console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");let n=t.position,i=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new gt(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let D=0;D<n.count;D++)o[D]=new w,l[D]=new w;let c=new w,h=new w,u=new w,d=new se,p=new se,f=new se,g=new w,m=new w;function b(D,k,H){c.fromBufferAttribute(n,D),h.fromBufferAttribute(n,k),u.fromBufferAttribute(n,H),d.fromBufferAttribute(s,D),p.fromBufferAttribute(s,k),f.fromBufferAttribute(s,H),h.sub(c),u.sub(c),p.sub(d),f.sub(d);let j=1/(p.x*f.y-f.x*p.y);isFinite(j)&&(g.copy(h).multiplyScalar(f.y).addScaledVector(u,-p.y).multiplyScalar(j),m.copy(u).multiplyScalar(p.x).addScaledVector(h,-f.x).multiplyScalar(j),o[D].add(g),o[k].add(g),o[H].add(g),l[D].add(m),l[k].add(m),l[H].add(m))}let x=this.groups;x.length===0&&(x=[{start:0,count:e.count}]);for(let D=0,k=x.length;D<k;++D){let H=x[D],j=H.start;for(let B=j,K=j+H.count;B<K;B+=3)b(e.getX(B+0),e.getX(B+1),e.getX(B+2))}let v=new w,y=new w,A=new w,M=new w;function C(D){A.fromBufferAttribute(i,D),M.copy(A);let k=o[D];v.copy(k),v.sub(A.multiplyScalar(A.dot(k))).normalize(),y.crossVectors(M,k);let H=y.dot(l[D])<0?-1:1;a.setXYZW(D,v.x,v.y,v.z,H)}for(let D=0,k=x.length;D<k;++D){let H=x[D],j=H.start;for(let B=j,K=j+H.count;B<K;B+=3)C(e.getX(B+0)),C(e.getX(B+1)),C(e.getX(B+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new gt(new Float32Array(3*t.count),3),this.setAttribute("normal",n);else for(let d=0,p=n.count;d<p;d++)n.setXYZ(d,0,0,0);let i=new w,s=new w,a=new w,o=new w,l=new w,c=new w,h=new w,u=new w;if(e)for(let d=0,p=e.count;d<p;d+=3){let f=e.getX(d+0),g=e.getX(d+1),m=e.getX(d+2);i.fromBufferAttribute(t,f),s.fromBufferAttribute(t,g),a.fromBufferAttribute(t,m),h.subVectors(a,s),u.subVectors(i,s),h.cross(u),o.fromBufferAttribute(n,f),l.fromBufferAttribute(n,g),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(g,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,p=t.count;d<p;d+=3)i.fromBufferAttribute(t,d+0),s.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),h.subVectors(a,s),u.subVectors(i,s),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)fn.fromBufferAttribute(e,t),fn.normalize(),e.setXYZ(t,fn.x,fn.y,fn.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h),p=0,f=0;for(let g=0,m=l.length;g<m;g++){p=o.isInterleavedBufferAttribute?l[g]*o.data.stride+o.offset:l[g]*h;for(let b=0;b<h;b++)d[f++]=c[p++]}return new gt(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new r,n=this.index.array,i=this.attributes;for(let o in i){let l=e(i[o],n);t.setAttribute(o,l)}let s=this.morphAttributes;for(let o in s){let l=[],c=s[o];for(let h=0,u=c.length;h<u;h++){let d=e(c[h],n);l.push(d)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let i={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let p=c[u];h.push(p.toJSON(e.data))}h.length>0&&(i[l]=h,s=!0)}s&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let i=e.attributes;for(let c in i){let h=i[c];this.setAttribute(c,h.clone(t))}let s=e.morphAttributes;for(let c in s){let h=[],u=s[c];for(let d=0,p=u.length;d<p;d++)h.push(u[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},jp=new Fe,Br=new Yr,Lo=new Bn,Xp=new w,Do=new w,Uo=new w,No=new w,ph=new w,ko=new w,qp=new w,Oo=new w,De=class extends Ft{constructor(e=new it,t=new ln){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let i=0,s=n.length;i<s;i++){let a=n[i].name||String(i);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=i}}}}getVertexPosition(e,t){let n=this.geometry,i=n.attributes.position,s=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(i,e);let o=this.morphTargetInfluences;if(s&&o){ko.set(0,0,0);for(let l=0,c=s.length;l<c;l++){let h=o[l],u=s[l];h!==0&&(ph.fromBufferAttribute(u,e),a?ko.addScaledVector(ph,h):ko.addScaledVector(ph.sub(t),h))}t.add(ko)}return t}raycast(e,t){let n=this.geometry,i=this.material,s=this.matrixWorld;if(i!==void 0){if(n.boundingSphere===null&&n.computeBoundingSphere(),Lo.copy(n.boundingSphere),Lo.applyMatrix4(s),Br.copy(e.ray).recast(e.near),Lo.containsPoint(Br.origin)===!1&&(Br.intersectSphere(Lo,Xp)===null||Br.origin.distanceToSquared(Xp)>(e.far-e.near)**2))return;jp.copy(s).invert(),Br.copy(e.ray).applyMatrix4(jp),n.boundingBox!==null&&Br.intersectsBox(n.boundingBox)===!1||this._computeIntersections(e,t,Br)}}_computeIntersections(e,t,n){let i,s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,u=s.attributes.normal,d=s.groups,p=s.drawRange;if(o!==null)if(Array.isArray(a))for(let f=0,g=d.length;f<g;f++){let m=d[f],b=a[m.materialIndex];for(let x=Math.max(m.start,p.start),v=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));x<v;x+=3)i=Fo(this,b,e,n,c,h,u,o.getX(x),o.getX(x+1),o.getX(x+2)),i&&(i.faceIndex=Math.floor(x/3),i.face.materialIndex=m.materialIndex,t.push(i))}else for(let f=Math.max(0,p.start),g=Math.min(o.count,p.start+p.count);f<g;f+=3)i=Fo(this,a,e,n,c,h,u,o.getX(f),o.getX(f+1),o.getX(f+2)),i&&(i.faceIndex=Math.floor(f/3),t.push(i));else if(l!==void 0)if(Array.isArray(a))for(let f=0,g=d.length;f<g;f++){let m=d[f],b=a[m.materialIndex];for(let x=Math.max(m.start,p.start),v=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));x<v;x+=3)i=Fo(this,b,e,n,c,h,u,x,x+1,x+2),i&&(i.faceIndex=Math.floor(x/3),i.face.materialIndex=m.materialIndex,t.push(i))}else for(let f=Math.max(0,p.start),g=Math.min(l.count,p.start+p.count);f<g;f+=3)i=Fo(this,a,e,n,c,h,u,f,f+1,f+2),i&&(i.faceIndex=Math.floor(f/3),t.push(i))}};function Fo(r,e,t,n,i,s,a,o,l,c){r.getVertexPosition(o,Do),r.getVertexPosition(l,Uo),r.getVertexPosition(c,No);let h=function(u,d,p,f,g,m,b,x){let v;if(v=d.side===1?f.intersectTriangle(b,m,g,!0,x):f.intersectTriangle(g,m,b,d.side===0,x),v===null)return null;Oo.copy(x),Oo.applyMatrix4(u.matrixWorld);let y=p.ray.origin.distanceTo(Oo);return y<p.near||y>p.far?null:{distance:y,point:Oo.clone(),object:u}}(r,e,t,n,Do,Uo,No,qp);if(h){let u=new w;Xi.getBarycoord(qp,Do,Uo,No,u),i&&(h.uv=Xi.getInterpolatedAttribute(i,o,l,c,u,new se)),s&&(h.uv1=Xi.getInterpolatedAttribute(s,o,l,c,u,new se)),a&&(h.normal=Xi.getInterpolatedAttribute(a,o,l,c,u,new w),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new w,materialIndex:0};Xi.getNormal(Do,Uo,No,d.normal),h.face=d,h.barycoord=u}return h}var bn=class r extends it{constructor(e=1,t=1,n=1,i=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:s,depthSegments:a};let o=this;i=Math.floor(i),s=Math.floor(s),a=Math.floor(a);let l=[],c=[],h=[],u=[],d=0,p=0;function f(g,m,b,x,v,y,A,M,C,D,k){let H=y/C,j=A/D,B=y/2,K=A/2,q=M/2,ne=C+1,V=D+1,Q=0,Z=0,ge=new w;for(let Ee=0;Ee<V;Ee++){let ae=Ee*j-K;for(let ue=0;ue<ne;ue++){let be=ue*H-B;ge[g]=be*x,ge[m]=ae*v,ge[b]=q,c.push(ge.x,ge.y,ge.z),ge[g]=0,ge[m]=0,ge[b]=M>0?1:-1,h.push(ge.x,ge.y,ge.z),u.push(ue/C),u.push(1-Ee/D),Q+=1}}for(let Ee=0;Ee<D;Ee++)for(let ae=0;ae<C;ae++){let ue=d+ae+ne*Ee,be=d+ae+ne*(Ee+1),Te=d+(ae+1)+ne*(Ee+1),_e=d+(ae+1)+ne*Ee;l.push(ue,be,_e),l.push(be,Te,_e),Z+=6}o.addGroup(p,Z,k),p+=Z,d+=Q}f("z","y","x",-1,-1,n,t,e,a,s,0),f("z","y","x",1,-1,n,t,-e,a,s,1),f("x","z","y",1,1,e,n,t,i,a,2),f("x","z","y",1,-1,e,n,-t,i,a,3),f("x","y","z",1,-1,e,t,n,i,s,4),f("x","y","z",-1,-1,e,t,-n,i,s,5),this.setIndex(l),this.setAttribute("position",new He(c,3)),this.setAttribute("normal",new He(h,3)),this.setAttribute("uv",new He(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Xs(r){let e={};for(let t in r){e[t]={};for(let n in r[t]){let i=r[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function Nn(r){let e={};for(let t=0;t<r.length;t++){let n=Xs(r[t]);for(let i in n)e[i]=n[i]}return e}function bm(r){let e=r.getRenderTarget();return e===null?r.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:lt.workingColorSpace}var Rr={clone:Xs,merge:Nn},Yt=class extends Hn{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,this.fragmentShader=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Xs(e.uniforms),this.uniformsGroups=function(t){let n=[];for(let i=0;i<t.length;i++)n.push(t[i].clone());return n}(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let s=this.uniforms[i].value;s&&s.isTexture?t.uniforms[i]={type:"t",value:s.toJSON(e).uuid}:s&&s.isColor?t.uniforms[i]={type:"c",value:s.getHex()}:s&&s.isVector2?t.uniforms[i]={type:"v2",value:s.toArray()}:s&&s.isVector3?t.uniforms[i]={type:"v3",value:s.toArray()}:s&&s.isVector4?t.uniforms[i]={type:"v4",value:s.toArray()}:s&&s.isMatrix3?t.uniforms[i]={type:"m3",value:s.toArray()}:s&&s.isMatrix4?t.uniforms[i]={type:"m4",value:s.toArray()}:t.uniforms[i]={value:s}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},ja=class extends Ft{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Fe,this.projectionMatrix=new Fe,this.projectionMatrixInverse=new Fe,this.coordinateSystem=Ws}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},vr=new w,Yp=new se,Kp=new se,an=class extends ja{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=2*js*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(.5*Ns*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return 2*js*Math.atan(Math.tan(.5*Ns*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){vr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(vr.x,vr.y).multiplyScalar(-e/vr.z),vr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(vr.x,vr.y).multiplyScalar(-e/vr.z)}getViewSize(e,t){return this.getViewBounds(e,Yp,Kp),t.subVectors(Kp,Yp)}setViewOffset(e,t,n,i,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(.5*Ns*this.fov)/this.zoom,n=2*t,i=this.aspect*n,s=-.5*i,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;s+=a.offsetX*i/l,t-=a.offsetY*n/c,i*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+i,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Ss=-90,fu=class extends Ft{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new an(Ss,1,e,t);i.layers=this.layers,this.add(i);let s=new an(Ss,1,e,t);s.layers=this.layers,this.add(s);let a=new an(Ss,1,e,t);a.layers=this.layers,this.add(a);let o=new an(Ss,1,e,t);o.layers=this.layers,this.add(o);let l=new an(Ss,1,e,t);l.layers=this.layers,this.add(l);let c=new an(Ss,1,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,s,a,o,l]=t;for(let c of t)this.remove(c);if(e===Ws)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else{if(e!==ul)throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1)}for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,a,o,l,c,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),f=e.xr.enabled;e.xr.enabled=!1;let g=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,i),e.render(t,s),e.setRenderTarget(n,1,i),e.render(t,a),e.setRenderTarget(n,2,i),e.render(t,o),e.setRenderTarget(n,3,i),e.render(t,l),e.setRenderTarget(n,4,i),e.render(t,c),n.texture.generateMipmaps=g,e.setRenderTarget(n,5,i),e.render(t,h),e.setRenderTarget(u,d,p),e.xr.enabled=f,n.texture.needsPMREMUpdate=!0}},gl=class extends mn{constructor(e,t,n,i,s,a,o,l,c,h){super(e=e!==void 0?e:[],t=t!==void 0?t:Fs,n,i,s,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},mu=class extends Sn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new gl(i,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0&&t.generateMipmaps,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Yn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new bn(5,5,5),s=new Yt({name:"CubemapFromEquirect",uniforms:Xs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});s.uniforms.tEquirect.value=t;let a=new De(i,s),o=t.minFilter;return t.minFilter===qi&&(t.minFilter=Yn),new fu(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,n,i){let s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,i);e.setRenderTarget(s)}},fh=new w,G0=new w,V0=new et,ji=class{constructor(e=new w(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=fh.subVectors(n,t).cross(G0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(fh),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/i;return s<0||s>1?null:t.copy(e.start).addScaledVector(n,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||V0.getNormalMatrix(e),i=this.coplanarPoint(fh).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Hr=new Bn,zo=new w,qs=class{constructor(e=new ji,t=new ji,n=new ji,i=new ji,s=new ji,a=new ji){this.planes=[e,t,n,i,s,a]}set(e,t,n,i,s,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(i),o[4].copy(s),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=2e3){let n=this.planes,i=e.elements,s=i[0],a=i[1],o=i[2],l=i[3],c=i[4],h=i[5],u=i[6],d=i[7],p=i[8],f=i[9],g=i[10],m=i[11],b=i[12],x=i[13],v=i[14],y=i[15];if(n[0].setComponents(l-s,d-c,m-p,y-b).normalize(),n[1].setComponents(l+s,d+c,m+p,y+b).normalize(),n[2].setComponents(l+a,d+h,m+f,y+x).normalize(),n[3].setComponents(l-a,d-h,m-f,y-x).normalize(),n[4].setComponents(l-o,d-u,m-g,y-v).normalize(),t===Ws)n[5].setComponents(l+o,d+u,m+g,y+v).normalize();else{if(t!==ul)throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);n[5].setComponents(o,u,g,v).normalize()}return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Hr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Hr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Hr)}intersectsSprite(e){return Hr.center.set(0,0,0),Hr.radius=.7071067811865476,Hr.applyMatrix4(e.matrixWorld),this.intersectsSphere(Hr)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(zo.x=i.normal.x>0?e.max.x:e.min.x,zo.y=i.normal.y>0?e.max.y:e.min.y,zo.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(zo)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function xm(){let r=null,e=!1,t=null,n=null;function i(s,a){t(s,a),n=r.requestAnimationFrame(i)}return{start:function(){e!==!0&&t!==null&&(n=r.requestAnimationFrame(i),e=!0)},stop:function(){r.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){r=s}}}function W0(r){let e=new WeakMap;return{get:function(t){return t.isInterleavedBufferAttribute&&(t=t.data),e.get(t)},remove:function(t){t.isInterleavedBufferAttribute&&(t=t.data);let n=e.get(t);n&&(r.deleteBuffer(n.buffer),e.delete(t))},update:function(t,n){if(t.isInterleavedBufferAttribute&&(t=t.data),t.isGLBufferAttribute){let s=e.get(t);return void((!s||s.version<t.version)&&e.set(t,{buffer:t.buffer,type:t.type,bytesPerElement:t.elementSize,version:t.version}))}let i=e.get(t);if(i===void 0)e.set(t,function(s,a){let o=s.array,l=s.usage,c=o.byteLength,h=r.createBuffer(),u;if(r.bindBuffer(a,h),r.bufferData(a,o,l),s.onUploadCallback(),o instanceof Float32Array)u=r.FLOAT;else if(o instanceof Uint16Array)u=s.isFloat16BufferAttribute?r.HALF_FLOAT:r.UNSIGNED_SHORT;else if(o instanceof Int16Array)u=r.SHORT;else if(o instanceof Uint32Array)u=r.UNSIGNED_INT;else if(o instanceof Int32Array)u=r.INT;else if(o instanceof Int8Array)u=r.BYTE;else if(o instanceof Uint8Array)u=r.UNSIGNED_BYTE;else{if(!(o instanceof Uint8ClampedArray))throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+o);u=r.UNSIGNED_BYTE}return{buffer:h,type:u,bytesPerElement:o.BYTES_PER_ELEMENT,version:s.version,size:c}}(t,n));else if(i.version<t.version){if(i.size!==t.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");(function(s,a,o){let l=a.array,c=a.updateRanges;if(r.bindBuffer(o,s),c.length===0)r.bufferSubData(o,0,l);else{c.sort((u,d)=>u.start-d.start);let h=0;for(let u=1;u<c.length;u++){let d=c[h],p=c[u];p.start<=d.start+d.count+1?d.count=Math.max(d.count,p.start+p.count-d.start):(++h,c[h]=p)}c.length=h+1;for(let u=0,d=c.length;u<d;u++){let p=c[u];r.bufferSubData(o,p.start*l.BYTES_PER_ELEMENT,l,p.start,p.count)}a.clearUpdateRanges()}a.onUploadCallback()})(i.buffer,t,n),i.version=t.version}}}}var Ai=class r extends it{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let s=e/2,a=t/2,o=Math.floor(n),l=Math.floor(i),c=o+1,h=l+1,u=e/o,d=t/l,p=[],f=[],g=[],m=[];for(let b=0;b<h;b++){let x=b*d-a;for(let v=0;v<c;v++){let y=v*u-s;f.push(y,-x,0),g.push(0,0,1),m.push(v/o),m.push(1-b/l)}}for(let b=0;b<l;b++)for(let x=0;x<o;x++){let v=x+c*b,y=x+c*(b+1),A=x+1+c*(b+1),M=x+1+c*b;p.push(v,y,M),p.push(y,A,M)}this.setIndex(p),this.setAttribute("position",new He(f,3)),this.setAttribute("normal",new He(g,3)),this.setAttribute("uv",new He(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.width,e.height,e.widthSegments,e.heightSegments)}},nt={alphahash_fragment:`#ifdef USE_ALPHAHASH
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
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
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
#endif`,color_fragment:`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR_ALPHA )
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
} // validated`,cube_uv_reflection_fragment:`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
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
#endif`,colorspace_fragment:"gl_FragColor = linearToOutputTexel( gl_FragColor );",colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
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
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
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
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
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
#endif`,lights_toon_fragment:`ToonMaterial material;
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
#endif`,lights_physical_pars_fragment:`struct PhysicalMaterial {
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
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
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
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGDEPTHBUF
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
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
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
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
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
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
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
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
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
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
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
}`,backgroundCube_frag:`#ifdef ENVMAP_TYPE_CUBE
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
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,distanceRGBA_vert:`#define DISTANCE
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
}`,distanceRGBA_frag:`#define DISTANCE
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
}`},Se={common:{diffuse:{value:new Re(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new et},alphaMap:{value:null},alphaMapTransform:{value:new et},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new et}},envmap:{envMap:{value:null},envMapRotation:{value:new et},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new et}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new et}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new et},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new et},normalScale:{value:new se(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new et},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new et}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new et}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new et}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Re(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Re(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new et},alphaTest:{value:0},uvTransform:{value:new et}},sprite:{diffuse:{value:new Re(16777215)},opacity:{value:1},center:{value:new se(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new et},alphaMap:{value:null},alphaMapTransform:{value:new et},alphaTest:{value:0}}},Ei={basic:{uniforms:Nn([Se.common,Se.specularmap,Se.envmap,Se.aomap,Se.lightmap,Se.fog]),vertexShader:nt.meshbasic_vert,fragmentShader:nt.meshbasic_frag},lambert:{uniforms:Nn([Se.common,Se.specularmap,Se.envmap,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.fog,Se.lights,{emissive:{value:new Re(0)}}]),vertexShader:nt.meshlambert_vert,fragmentShader:nt.meshlambert_frag},phong:{uniforms:Nn([Se.common,Se.specularmap,Se.envmap,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.fog,Se.lights,{emissive:{value:new Re(0)},specular:{value:new Re(1118481)},shininess:{value:30}}]),vertexShader:nt.meshphong_vert,fragmentShader:nt.meshphong_frag},standard:{uniforms:Nn([Se.common,Se.envmap,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.roughnessmap,Se.metalnessmap,Se.fog,Se.lights,{emissive:{value:new Re(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:nt.meshphysical_vert,fragmentShader:nt.meshphysical_frag},toon:{uniforms:Nn([Se.common,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.gradientmap,Se.fog,Se.lights,{emissive:{value:new Re(0)}}]),vertexShader:nt.meshtoon_vert,fragmentShader:nt.meshtoon_frag},matcap:{uniforms:Nn([Se.common,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.fog,{matcap:{value:null}}]),vertexShader:nt.meshmatcap_vert,fragmentShader:nt.meshmatcap_frag},points:{uniforms:Nn([Se.points,Se.fog]),vertexShader:nt.points_vert,fragmentShader:nt.points_frag},dashed:{uniforms:Nn([Se.common,Se.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:nt.linedashed_vert,fragmentShader:nt.linedashed_frag},depth:{uniforms:Nn([Se.common,Se.displacementmap]),vertexShader:nt.depth_vert,fragmentShader:nt.depth_frag},normal:{uniforms:Nn([Se.common,Se.bumpmap,Se.normalmap,Se.displacementmap,{opacity:{value:1}}]),vertexShader:nt.meshnormal_vert,fragmentShader:nt.meshnormal_frag},sprite:{uniforms:Nn([Se.sprite,Se.fog]),vertexShader:nt.sprite_vert,fragmentShader:nt.sprite_frag},background:{uniforms:{uvTransform:{value:new et},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:nt.background_vert,fragmentShader:nt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new et}},vertexShader:nt.backgroundCube_vert,fragmentShader:nt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:nt.cube_vert,fragmentShader:nt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:nt.equirect_vert,fragmentShader:nt.equirect_frag},distanceRGBA:{uniforms:Nn([Se.common,Se.displacementmap,{referencePosition:{value:new w},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:nt.distanceRGBA_vert,fragmentShader:nt.distanceRGBA_frag},shadow:{uniforms:Nn([Se.lights,Se.fog,{color:{value:new Re(0)},opacity:{value:1}}]),vertexShader:nt.shadow_vert,fragmentShader:nt.shadow_frag}};Ei.physical={uniforms:Nn([Ei.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new et},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new et},clearcoatNormalScale:{value:new se(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new et},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new et},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new et},sheen:{value:0},sheenColor:{value:new Re(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new et},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new et},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new et},transmissionSamplerSize:{value:new se},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new et},attenuationDistance:{value:0},attenuationColor:{value:new Re(0)},specularColor:{value:new Re(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new et},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new et},anisotropyVector:{value:new se},anisotropyMap:{value:null},anisotropyMapTransform:{value:new et}}]),vertexShader:nt.meshphysical_vert,fragmentShader:nt.meshphysical_frag};var Bo={r:0,b:0,g:0},Gr=new ii,j0=new Fe;function X0(r,e,t,n,i,s,a){let o=new Re(0),l,c,h=s===!0?0:1,u=null,d=0,p=null;function f(m){let b=m.isScene===!0?m.background:null;return b&&b.isTexture&&(b=(m.backgroundBlurriness>0?t:e).get(b)),b}function g(m,b){m.getRGB(Bo,bm(r)),n.buffers.color.setClear(Bo.r,Bo.g,Bo.b,b,a)}return{getClearColor:function(){return o},setClearColor:function(m,b=1){o.set(m),h=b,g(o,h)},getClearAlpha:function(){return h},setClearAlpha:function(m){h=m,g(o,h)},render:function(m){let b=!1,x=f(m);x===null?g(o,h):x&&x.isColor&&(g(x,1),b=!0);let v=r.xr.getEnvironmentBlendMode();v==="additive"?n.buffers.color.setClear(0,0,0,1,a):v==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(r.autoClear||b)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))},addToRenderList:function(m,b){let x=f(b);x&&(x.isCubeTexture||x.mapping===ql)?(c===void 0&&(c=new De(new bn(1,1,1),new Yt({name:"BackgroundCubeMaterial",uniforms:Xs(Ei.backgroundCube.uniforms),vertexShader:Ei.backgroundCube.vertexShader,fragmentShader:Ei.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(v,y,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),Gr.copy(b.backgroundRotation),Gr.x*=-1,Gr.y*=-1,Gr.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(Gr.y*=-1,Gr.z*=-1),c.material.uniforms.envMap.value=x,c.material.uniforms.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,c.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(j0.makeRotationFromEuler(Gr)),c.material.toneMapped=lt.getTransfer(x.colorSpace)!==xt,u===x&&d===x.version&&p===r.toneMapping||(c.material.needsUpdate=!0,u=x,d=x.version,p=r.toneMapping),c.layers.enableAll(),m.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new De(new Ai(2,2),new Yt({name:"BackgroundMaterial",uniforms:Xs(Ei.background.uniforms),vertexShader:Ei.background.vertexShader,fragmentShader:Ei.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.toneMapped=lt.getTransfer(x.colorSpace)!==xt,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),u===x&&d===x.version&&p===r.toneMapping||(l.material.needsUpdate=!0,u=x,d=x.version,p=r.toneMapping),l.layers.enableAll(),m.unshift(l,l.geometry,l.material,0,0,null))}}}function q0(r,e){let t=r.getParameter(r.MAX_VERTEX_ATTRIBS),n={},i=c(null),s=i,a=!1;function o(b){return r.bindVertexArray(b)}function l(b){return r.deleteVertexArray(b)}function c(b){let x=[],v=[],y=[];for(let A=0;A<t;A++)x[A]=0,v[A]=0,y[A]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:x,enabledAttributes:v,attributeDivisors:y,object:b,attributes:{},index:null}}function h(){let b=s.newAttributes;for(let x=0,v=b.length;x<v;x++)b[x]=0}function u(b){d(b,0)}function d(b,x){let v=s.newAttributes,y=s.enabledAttributes,A=s.attributeDivisors;v[b]=1,y[b]===0&&(r.enableVertexAttribArray(b),y[b]=1),A[b]!==x&&(r.vertexAttribDivisor(b,x),A[b]=x)}function p(){let b=s.newAttributes,x=s.enabledAttributes;for(let v=0,y=x.length;v<y;v++)x[v]!==b[v]&&(r.disableVertexAttribArray(v),x[v]=0)}function f(b,x,v,y,A,M,C){C===!0?r.vertexAttribIPointer(b,x,v,A,M):r.vertexAttribPointer(b,x,v,y,A,M)}function g(){m(),a=!0,s!==i&&(s=i,o(s.object))}function m(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(b,x,v,y,A){let M=!1,C=function(D,k,H){let j=H.wireframe===!0,B=n[D.id];B===void 0&&(B={},n[D.id]=B);let K=B[k.id];K===void 0&&(K={},B[k.id]=K);let q=K[j];return q===void 0&&(q=c(r.createVertexArray()),K[j]=q),q}(y,v,x);s!==C&&(s=C,o(s.object)),M=function(D,k,H,j){let B=s.attributes,K=k.attributes,q=0,ne=H.getAttributes();for(let V in ne)if(ne[V].location>=0){let Q=B[V],Z=K[V];if(Z===void 0&&(V==="instanceMatrix"&&D.instanceMatrix&&(Z=D.instanceMatrix),V==="instanceColor"&&D.instanceColor&&(Z=D.instanceColor)),Q===void 0||Q.attribute!==Z||Z&&Q.data!==Z.data)return!0;q++}return s.attributesNum!==q||s.index!==j}(b,y,v,A),M&&function(D,k,H,j){let B={},K=k.attributes,q=0,ne=H.getAttributes();for(let V in ne)if(ne[V].location>=0){let Q=K[V];Q===void 0&&(V==="instanceMatrix"&&D.instanceMatrix&&(Q=D.instanceMatrix),V==="instanceColor"&&D.instanceColor&&(Q=D.instanceColor));let Z={};Z.attribute=Q,Q&&Q.data&&(Z.data=Q.data),B[V]=Z,q++}s.attributes=B,s.attributesNum=q,s.index=j}(b,y,v,A),A!==null&&e.update(A,r.ELEMENT_ARRAY_BUFFER),(M||a)&&(a=!1,function(D,k,H,j){h();let B=j.attributes,K=H.getAttributes(),q=k.defaultAttributeValues;for(let ne in K){let V=K[ne];if(V.location>=0){let Q=B[ne];if(Q===void 0&&(ne==="instanceMatrix"&&D.instanceMatrix&&(Q=D.instanceMatrix),ne==="instanceColor"&&D.instanceColor&&(Q=D.instanceColor)),Q!==void 0){let Z=Q.normalized,ge=Q.itemSize,Ee=e.get(Q);if(Ee===void 0)continue;let ae=Ee.buffer,ue=Ee.type,be=Ee.bytesPerElement,Te=ue===r.INT||ue===r.UNSIGNED_INT||Q.gpuType===id;if(Q.isInterleavedBufferAttribute){let _e=Q.data,R=_e.stride,E=Q.offset;if(_e.isInstancedInterleavedBuffer){for(let O=0;O<V.locationSize;O++)d(V.location+O,_e.meshPerAttribute);D.isInstancedMesh!==!0&&j._maxInstanceCount===void 0&&(j._maxInstanceCount=_e.meshPerAttribute*_e.count)}else for(let O=0;O<V.locationSize;O++)u(V.location+O);r.bindBuffer(r.ARRAY_BUFFER,ae);for(let O=0;O<V.locationSize;O++)f(V.location+O,ge/V.locationSize,ue,Z,R*be,(E+ge/V.locationSize*O)*be,Te)}else{if(Q.isInstancedBufferAttribute){for(let _e=0;_e<V.locationSize;_e++)d(V.location+_e,Q.meshPerAttribute);D.isInstancedMesh!==!0&&j._maxInstanceCount===void 0&&(j._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let _e=0;_e<V.locationSize;_e++)u(V.location+_e);r.bindBuffer(r.ARRAY_BUFFER,ae);for(let _e=0;_e<V.locationSize;_e++)f(V.location+_e,ge/V.locationSize,ue,Z,ge*be,ge/V.locationSize*_e*be,Te)}}else if(q!==void 0){let Z=q[ne];if(Z!==void 0)switch(Z.length){case 2:r.vertexAttrib2fv(V.location,Z);break;case 3:r.vertexAttrib3fv(V.location,Z);break;case 4:r.vertexAttrib4fv(V.location,Z);break;default:r.vertexAttrib1fv(V.location,Z)}}}}p()}(b,x,v,y),A!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,e.get(A).buffer))},reset:g,resetDefaultState:m,dispose:function(){g();for(let b in n){let x=n[b];for(let v in x){let y=x[v];for(let A in y)l(y[A].object),delete y[A];delete x[v]}delete n[b]}},releaseStatesOfGeometry:function(b){if(n[b.id]===void 0)return;let x=n[b.id];for(let v in x){let y=x[v];for(let A in y)l(y[A].object),delete y[A];delete x[v]}delete n[b.id]},releaseStatesOfProgram:function(b){for(let x in n){let v=n[x];if(v[b.id]===void 0)continue;let y=v[b.id];for(let A in y)l(y[A].object),delete y[A];delete v[b.id]}},initAttributes:h,enableAttribute:u,disableUnusedAttributes:p}}function Y0(r,e,t){let n;function i(s,a,o){o!==0&&(r.drawArraysInstanced(n,s,a,o),t.update(a,n,o))}this.setMode=function(s){n=s},this.render=function(s,a){r.drawArrays(n,s,a),t.update(a,n,1)},this.renderInstances=i,this.renderMultiDraw=function(s,a,o){if(o===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,s,0,a,0,o);let l=0;for(let c=0;c<o;c++)l+=a[c];t.update(l,n,1)},this.renderMultiDrawInstances=function(s,a,o,l){if(o===0)return;let c=e.get("WEBGL_multi_draw");if(c===null)for(let h=0;h<s.length;h++)i(s[h],a[h],l[h]);else{c.multiDrawArraysInstancedWEBGL(n,s,0,a,0,l,0,o);let h=0;for(let u=0;u<o;u++)h+=a[u]*l[u];t.update(h,n,1)}}}function K0(r,e,t,n){let i;function s(d){if(d==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";d="mediump"}return d==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let a=t.precision!==void 0?t.precision:"highp",o=s(a);o!==a&&(console.warn("THREE.WebGLRenderer:",a,"not supported, using",o,"instead."),a=o);let l=t.logarithmicDepthBuffer===!0,c=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),h=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),u=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let d=e.get("EXT_texture_filter_anisotropic");i=r.getParameter(d.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:s,textureFormatReadable:function(d){return d===Jn||n.convert(d)===r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(d){let p=d===bi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(d!==wr&&n.convert(d)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE)&&d!==Kn&&!p)},precision:a,logarithmicDepthBuffer:l,reverseDepthBuffer:c,maxTextures:h,maxVertexTextures:u,maxTextureSize:r.getParameter(r.MAX_TEXTURE_SIZE),maxCubemapSize:r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),maxAttributes:r.getParameter(r.MAX_VERTEX_ATTRIBS),maxVertexUniforms:r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),maxVaryings:r.getParameter(r.MAX_VARYING_VECTORS),maxFragmentUniforms:r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),vertexTextures:u>0,maxSamples:r.getParameter(r.MAX_SAMPLES)}}function J0(r){let e=this,t=null,n=0,i=!1,s=!1,a=new ji,o=new et,l={value:null,needsUpdate:!1};function c(h,u,d,p){let f=h!==null?h.length:0,g=null;if(f!==0){if(g=l.value,p!==!0||g===null){let m=d+4*f,b=u.matrixWorldInverse;o.getNormalMatrix(b),(g===null||g.length<m)&&(g=new Float32Array(m));for(let x=0,v=d;x!==f;++x,v+=4)a.copy(h[x]).applyMatrix4(b,o),a.normal.toArray(g,v),g[v+3]=a.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=f,e.numIntersection=0,g}this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,u){let d=h.length!==0||u||n!==0||i;return i=u,n=h.length,d},this.beginShadows=function(){s=!0,c(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,u){t=c(h,u,0)},this.setState=function(h,u,d){let p=h.clippingPlanes,f=h.clipIntersection,g=h.clipShadows,m=r.get(h);if(!i||p===null||p.length===0||s&&!g)s?c(null):function(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}();else{let b=s?0:n,x=4*b,v=m.clippingState||null;l.value=v,v=c(p,u,x,d);for(let y=0;y!==x;++y)v[y]=t[y];m.clippingState=v,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=b}}}function Z0(r){let e=new WeakMap;function t(i,s){return s===Nh?i.mapping=Fs:s===kh&&(i.mapping=zs),i}function n(i){let s=i.target;s.removeEventListener("dispose",n);let a=e.get(s);a!==void 0&&(e.delete(s),a.dispose())}return{get:function(i){if(i&&i.isTexture){let s=i.mapping;if(s===Nh||s===kh){if(e.has(i))return t(e.get(i).texture,i.mapping);{let a=i.image;if(a&&a.height>0){let o=new mu(a.height);return o.fromEquirectangularTexture(r,i),e.set(i,o),i.addEventListener("dispose",n),t(o.texture,i.mapping)}return null}}}return i},dispose:function(){e=new WeakMap}}}var Ri=class extends ja{constructor(e=-1,t=1,n=1,i=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,s=n-e,a=n+e,o=i+t,l=i-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,a=s+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Jp=[.125,.215,.35,.446,.526,.582],Ta=20,mh=new Ri,Zp=new Re,gh=null,bh=0,xh=0,vh=!1,Wr=(1+Math.sqrt(5))/2,ws=1/Wr,Qp=[new w(-Wr,ws,0),new w(Wr,ws,0),new w(-ws,0,Wr),new w(ws,0,Wr),new w(0,Wr,-ws),new w(0,Wr,ws),new w(-1,1,-1),new w(1,1,-1),new w(-1,1,1),new w(1,1,1)],Ys=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,i=100){gh=this._renderer.getRenderTarget(),bh=this._renderer.getActiveCubeFace(),xh=this._renderer.getActiveMipmapLevel(),vh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(e,n,i,s),t>0&&this._blur(s,0,0,t),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=tf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ef(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(gh,bh,xh),this._renderer.xr.enabled=vh,e.scissorTest=!1,Ho(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Fs||e.mapping===zs?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),gh=this._renderer.getRenderTarget(),bh=this._renderer.getActiveCubeFace(),xh=this._renderer.getActiveMipmapLevel(),vh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Yn,minFilter:Yn,generateMipmaps:!1,type:bi,format:Jn,colorSpace:Pn,depthBuffer:!1},i=$p(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=$p(e,t,n);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=function(a){let o=[],l=[],c=[],h=a,u=a-4+1+Jp.length;for(let d=0;d<u;d++){let p=Math.pow(2,h);l.push(p);let f=1/p;d>a-4?f=Jp[d-a+4-1]:d===0&&(f=0),c.push(f);let g=1/(p-2),m=-g,b=1+g,x=[m,m,b,m,b,b,m,m,b,b,m,b],v=6,y=6,A=3,M=2,C=1,D=new Float32Array(A*y*v),k=new Float32Array(M*y*v),H=new Float32Array(C*y*v);for(let B=0;B<v;B++){let K=B%3*2/3-1,q=B>2?0:-1,ne=[K,q,0,K+2/3,q,0,K+2/3,q+1,0,K,q,0,K+2/3,q+1,0,K,q+1,0];D.set(ne,A*y*B),k.set(x,M*y*B);let V=[B,B,B,B,B,B];H.set(V,C*y*B)}let j=new it;j.setAttribute("position",new gt(D,A)),j.setAttribute("uv",new gt(k,M)),j.setAttribute("faceIndex",new gt(H,C)),o.push(j),h>4&&h--}return{lodPlanes:o,sizeLods:l,sigmas:c}}(s)),this._blurMaterial=function(a,o,l){let c=new Float32Array(Ta),h=new w(0,1,0);return new Yt({name:"SphericalGaussianBlur",defines:{n:Ta,CUBEUV_TEXEL_WIDTH:1/o,CUBEUV_TEXEL_HEIGHT:1/l,CUBEUV_MAX_MIP:`${a}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:c},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:h}},vertexShader:hd(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})}(s,e,t)}return i}_compileMaterial(e){let t=new De(this._lodPlanes[0],e);this._renderer.compile(t,mh)}_sceneToCubeUV(e,t,n,i){let s=new an(90,1,t,n),a=[1,-1,1,1,1,1],o=[1,1,1,-1,-1,-1],l=this._renderer,c=l.autoClear,h=l.toneMapping;l.getClearColor(Zp),l.toneMapping=0,l.autoClear=!1;let u=new ln({name:"PMREM.Background",side:1,depthWrite:!1,depthTest:!1}),d=new De(new bn,u),p=!1,f=e.background;f?f.isColor&&(u.color.copy(f),e.background=null,p=!0):(u.color.copy(Zp),p=!0);for(let g=0;g<6;g++){let m=g%3;m===0?(s.up.set(0,a[g],0),s.lookAt(o[g],0,0)):m===1?(s.up.set(0,0,a[g]),s.lookAt(0,o[g],0)):(s.up.set(0,a[g],0),s.lookAt(0,0,o[g]));let b=this._cubeSize;Ho(i,m*b,g>2?b:0,b,b),l.setRenderTarget(i),p&&l.render(d,s),l.render(e,s)}d.geometry.dispose(),d.material.dispose(),l.toneMapping=h,l.autoClear=c,e.background=f}_textureToCubeUV(e,t){let n=this._renderer,i=e.mapping===Fs||e.mapping===zs;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=tf()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=ef());let s=i?this._cubemapMaterial:this._equirectMaterial,a=new De(this._lodPlanes[0],s);s.uniforms.envMap.value=e;let o=this._cubeSize;Ho(t,0,0,3*o,2*o),n.setRenderTarget(t),n.render(a,mh)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let i=this._lodPlanes.length;for(let s=1;s<i;s++){let a=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=Qp[(i-s-1)%Qp.length];this._blur(e,s-1,s,a,o)}t.autoClear=n}_blur(e,t,n,i,s){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,i,"latitudinal",s),this._halfBlur(a,e,n,n,i,"longitudinal",s)}_halfBlur(e,t,n,i,s,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=new De(this._lodPlanes[i],c),u=c.uniforms,d=this._sizeLods[n]-1,p=isFinite(s)?Math.PI/(2*d):2*Math.PI/39,f=s/p,g=isFinite(s)?1+Math.floor(3*f):Ta;g>Ta&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${g} samples when the maximum is set to 20`);let m=[],b=0;for(let y=0;y<Ta;++y){let A=y/f,M=Math.exp(-A*A/2);m.push(M),y===0?b+=M:y<g&&(b+=2*M)}for(let y=0;y<m.length;y++)m[y]=m[y]/b;u.envMap.value=e.texture,u.samples.value=g,u.weights.value=m,u.latitudinal.value=a==="latitudinal",o&&(u.poleAxis.value=o);let{_lodMax:x}=this;u.dTheta.value=p,u.mipInt.value=x-n;let v=this._sizeLods[i];Ho(t,3*v*(i>x-4?i-x+4:0),4*(this._cubeSize-v),3*v,2*v),l.setRenderTarget(t),l.render(h,mh)}};function $p(r,e,t){let n=new Sn(r,e,t);return n.texture.mapping=ql,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Ho(r,e,t,n,i){r.viewport.set(e,t,n,i),r.scissor.set(e,t,n,i)}function ef(){return new Yt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:hd(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})}function tf(){return new Yt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:hd(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function hd(){return`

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
	`}function Q0(r){let e=new WeakMap,t=null;function n(i){let s=i.target;s.removeEventListener("dispose",n);let a=e.get(s);a!==void 0&&(e.delete(s),a.dispose())}return{get:function(i){if(i&&i.isTexture){let s=i.mapping,a=s===Nh||s===kh,o=s===Fs||s===zs;if(a||o){let l=e.get(i),c=l!==void 0?l.texture.pmremVersion:0;if(i.isRenderTargetTexture&&i.pmremVersion!==c)return t===null&&(t=new Ys(r)),l=a?t.fromEquirectangular(i,l):t.fromCubemap(i,l),l.texture.pmremVersion=i.pmremVersion,e.set(i,l),l.texture;if(l!==void 0)return l.texture;{let h=i.image;return a&&h&&h.height>0||o&&h&&function(u){let d=0,p=6;for(let f=0;f<p;f++)u[f]!==void 0&&d++;return d===p}(h)?(t===null&&(t=new Ys(r)),l=a?t.fromEquirectangular(i):t.fromCubemap(i),l.texture.pmremVersion=i.pmremVersion,e.set(i,l),i.addEventListener("dispose",n),l.texture):null}}}return i},dispose:function(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}}}function $0(r){let e={};function t(n){if(e[n]!==void 0)return e[n];let i;switch(n){case"WEBGL_depth_texture":i=r.getExtension("WEBGL_depth_texture")||r.getExtension("MOZ_WEBGL_depth_texture")||r.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=r.getExtension("EXT_texture_filter_anisotropic")||r.getExtension("MOZ_EXT_texture_filter_anisotropic")||r.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=r.getExtension("WEBGL_compressed_texture_s3tc")||r.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=r.getExtension("WEBGL_compressed_texture_pvrtc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=r.getExtension(n)}return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let i=t(n);return i===null&&Ua("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function eb(r,e,t,n){let i={},s=new WeakMap;function a(l){let c=l.target;c.index!==null&&e.remove(c.index);for(let u in c.attributes)e.remove(c.attributes[u]);for(let u in c.morphAttributes){let d=c.morphAttributes[u];for(let p=0,f=d.length;p<f;p++)e.remove(d[p])}c.removeEventListener("dispose",a),delete i[c.id];let h=s.get(c);h&&(e.remove(h),s.delete(c)),n.releaseStatesOfGeometry(c),c.isInstancedBufferGeometry===!0&&delete c._maxInstanceCount,t.memory.geometries--}function o(l){let c=[],h=l.index,u=l.attributes.position,d=0;if(h!==null){let g=h.array;d=h.version;for(let m=0,b=g.length;m<b;m+=3){let x=g[m+0],v=g[m+1],y=g[m+2];c.push(x,v,v,y,y,x)}}else{if(u===void 0)return;{let g=u.array;d=u.version;for(let m=0,b=g.length/3-1;m<b;m+=3){let x=m+0,v=m+1,y=m+2;c.push(x,v,v,y,y,x)}}}let p=new(mm(c)?ml:fl)(c,1);p.version=d;let f=s.get(l);f&&e.remove(f),s.set(l,p)}return{get:function(l,c){return i[c.id]===!0||(c.addEventListener("dispose",a),i[c.id]=!0,t.memory.geometries++),c},update:function(l){let c=l.attributes;for(let u in c)e.update(c[u],r.ARRAY_BUFFER);let h=l.morphAttributes;for(let u in h){let d=h[u];for(let p=0,f=d.length;p<f;p++)e.update(d[p],r.ARRAY_BUFFER)}},getWireframeAttribute:function(l){let c=s.get(l);if(c){let h=l.index;h!==null&&c.version<h.version&&o(l)}else o(l);return s.get(l)}}}function tb(r,e,t){let n,i,s;function a(o,l,c){c!==0&&(r.drawElementsInstanced(n,l,i,o*s,c),t.update(l,n,c))}this.setMode=function(o){n=o},this.setIndex=function(o){i=o.type,s=o.bytesPerElement},this.render=function(o,l){r.drawElements(n,l,i,o*s),t.update(l,n,1)},this.renderInstances=a,this.renderMultiDraw=function(o,l,c){if(c===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,l,0,i,o,0,c);let h=0;for(let u=0;u<c;u++)h+=l[u];t.update(h,n,1)},this.renderMultiDrawInstances=function(o,l,c,h){if(c===0)return;let u=e.get("WEBGL_multi_draw");if(u===null)for(let d=0;d<o.length;d++)a(o[d]/s,l[d],h[d]);else{u.multiDrawElementsInstancedWEBGL(n,l,0,i,o,0,h,0,c);let d=0;for(let p=0;p<c;p++)d+=l[p]*h[p];t.update(d,n,1)}}}function nb(r){let e={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:{geometries:0,textures:0},render:e,programs:null,autoReset:!0,reset:function(){e.calls=0,e.triangles=0,e.points=0,e.lines=0},update:function(t,n,i){switch(e.calls++,n){case r.TRIANGLES:e.triangles+=i*(t/3);break;case r.LINES:e.lines+=i*(t/2);break;case r.LINE_STRIP:e.lines+=i*(t-1);break;case r.LINE_LOOP:e.lines+=i*t;break;case r.POINTS:e.points+=i*t;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",n)}}}}function ib(r,e,t){let n=new WeakMap,i=new mt;return{update:function(s,a,o){let l=s.morphTargetInfluences,c=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=c!==void 0?c.length:0,u=n.get(a);if(u===void 0||u.count!==h){let D=function(){M.dispose(),n.delete(a),a.removeEventListener("dispose",D)};u!==void 0&&u.texture.dispose();let d=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,f=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],b=a.morphAttributes.color||[],x=0;d===!0&&(x=1),p===!0&&(x=2),f===!0&&(x=3);let v=a.attributes.position.count*x,y=1;v>e.maxTextureSize&&(y=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);let A=new Float32Array(v*y*4*h),M=new pl(A,v,y,h);M.type=Kn,M.needsUpdate=!0;let C=4*x;for(let k=0;k<h;k++){let H=g[k],j=m[k],B=b[k],K=v*y*4*k;for(let q=0;q<H.count;q++){let ne=q*C;d===!0&&(i.fromBufferAttribute(H,q),A[K+ne+0]=i.x,A[K+ne+1]=i.y,A[K+ne+2]=i.z,A[K+ne+3]=0),p===!0&&(i.fromBufferAttribute(j,q),A[K+ne+4]=i.x,A[K+ne+5]=i.y,A[K+ne+6]=i.z,A[K+ne+7]=0),f===!0&&(i.fromBufferAttribute(B,q),A[K+ne+8]=i.x,A[K+ne+9]=i.y,A[K+ne+10]=i.z,A[K+ne+11]=B.itemSize===4?i.w:1)}}u={count:h,texture:M,size:new se(v,y)},n.set(a,u),a.addEventListener("dispose",D)}if(s.isInstancedMesh===!0&&s.morphTexture!==null)o.getUniforms().setValue(r,"morphTexture",s.morphTexture,t);else{let d=0;for(let f=0;f<l.length;f++)d+=l[f];let p=a.morphTargetsRelative?1:1-d;o.getUniforms().setValue(r,"morphTargetBaseInfluence",p),o.getUniforms().setValue(r,"morphTargetInfluences",l)}o.getUniforms().setValue(r,"morphTargetsTexture",u.texture,t),o.getUniforms().setValue(r,"morphTargetsTextureSize",u.size)}}}function rb(r,e,t,n){let i=new WeakMap;function s(a){let o=a.target;o.removeEventListener("dispose",s),t.remove(o.instanceMatrix),o.instanceColor!==null&&t.remove(o.instanceColor)}return{update:function(a){let o=n.render.frame,l=a.geometry,c=e.get(a,l);if(i.get(c)!==o&&(e.update(c),i.set(c,o)),a.isInstancedMesh&&(a.hasEventListener("dispose",s)===!1&&a.addEventListener("dispose",s),i.get(a)!==o&&(t.update(a.instanceMatrix,r.ARRAY_BUFFER),a.instanceColor!==null&&t.update(a.instanceColor,r.ARRAY_BUFFER),i.set(a,o))),a.isSkinnedMesh){let h=a.skeleton;i.get(h)!==o&&(h.update(),i.set(h,o))}return c},dispose:function(){i=new WeakMap}}}var bl=class extends mn{constructor(e,t,n,i,s,a,o,l,c,h=1026){if(h!==Ga&&h!==Hs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Ga&&(n=qr),n===void 0&&h===Hs&&(n=Bs),super(null,i,s,a,o,l,h,n,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:zn,this.minFilter=l!==void 0?l:zn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},vm=new mn,nf=new bl(1,1),ym=new pl,_m=new pu,Mm=new gl,rf=[],sf=[],af=new Float32Array(16),of=new Float32Array(9),lf=new Float32Array(4);function na(r,e,t){let n=r[0];if(n<=0||n>0)return r;let i=e*t,s=rf[i];if(s===void 0&&(s=new Float32Array(i),rf[i]=s),e!==0){n.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=t,r[a].toArray(s,o)}return s}function cn(r,e){if(r.length!==e.length)return!1;for(let t=0,n=r.length;t<n;t++)if(r[t]!==e[t])return!1;return!0}function hn(r,e){for(let t=0,n=e.length;t<n;t++)r[t]=e[t]}function Ql(r,e){let t=sf[e];t===void 0&&(t=new Int32Array(e),sf[e]=t);for(let n=0;n!==e;++n)t[n]=r.allocateTextureUnit();return t}function sb(r,e){let t=this.cache;t[0]!==e&&(r.uniform1f(this.addr,e),t[0]=e)}function ab(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(r.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(cn(t,e))return;r.uniform2fv(this.addr,e),hn(t,e)}}function ob(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(r.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)t[0]===e.r&&t[1]===e.g&&t[2]===e.b||(r.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(cn(t,e))return;r.uniform3fv(this.addr,e),hn(t,e)}}function lb(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(r.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(cn(t,e))return;r.uniform4fv(this.addr,e),hn(t,e)}}function cb(r,e){let t=this.cache,n=e.elements;if(n===void 0){if(cn(t,e))return;r.uniformMatrix2fv(this.addr,!1,e),hn(t,e)}else{if(cn(t,n))return;lf.set(n),r.uniformMatrix2fv(this.addr,!1,lf),hn(t,n)}}function hb(r,e){let t=this.cache,n=e.elements;if(n===void 0){if(cn(t,e))return;r.uniformMatrix3fv(this.addr,!1,e),hn(t,e)}else{if(cn(t,n))return;of.set(n),r.uniformMatrix3fv(this.addr,!1,of),hn(t,n)}}function ub(r,e){let t=this.cache,n=e.elements;if(n===void 0){if(cn(t,e))return;r.uniformMatrix4fv(this.addr,!1,e),hn(t,e)}else{if(cn(t,n))return;af.set(n),r.uniformMatrix4fv(this.addr,!1,af),hn(t,n)}}function db(r,e){let t=this.cache;t[0]!==e&&(r.uniform1i(this.addr,e),t[0]=e)}function pb(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(r.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(cn(t,e))return;r.uniform2iv(this.addr,e),hn(t,e)}}function fb(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(r.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(cn(t,e))return;r.uniform3iv(this.addr,e),hn(t,e)}}function mb(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(r.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(cn(t,e))return;r.uniform4iv(this.addr,e),hn(t,e)}}function gb(r,e){let t=this.cache;t[0]!==e&&(r.uniform1ui(this.addr,e),t[0]=e)}function bb(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(r.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(cn(t,e))return;r.uniform2uiv(this.addr,e),hn(t,e)}}function xb(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(r.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(cn(t,e))return;r.uniform3uiv(this.addr,e),hn(t,e)}}function vb(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(r.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(cn(t,e))return;r.uniform4uiv(this.addr,e),hn(t,e)}}function yb(r,e,t){let n=this.cache,i=t.allocateTextureUnit(),s;n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),this.type===r.SAMPLER_2D_SHADOW?(nf.compareFunction=515,s=nf):s=vm,t.setTexture2D(e||s,i)}function _b(r,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||_m,i)}function Mb(r,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTextureCube(e||Mm,i)}function Sb(r,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||ym,i)}function wb(r,e){r.uniform1fv(this.addr,e)}function Tb(r,e){let t=na(e,this.size,2);r.uniform2fv(this.addr,t)}function Eb(r,e){let t=na(e,this.size,3);r.uniform3fv(this.addr,t)}function Ab(r,e){let t=na(e,this.size,4);r.uniform4fv(this.addr,t)}function Rb(r,e){let t=na(e,this.size,4);r.uniformMatrix2fv(this.addr,!1,t)}function Cb(r,e){let t=na(e,this.size,9);r.uniformMatrix3fv(this.addr,!1,t)}function Pb(r,e){let t=na(e,this.size,16);r.uniformMatrix4fv(this.addr,!1,t)}function Ib(r,e){r.uniform1iv(this.addr,e)}function Lb(r,e){r.uniform2iv(this.addr,e)}function Db(r,e){r.uniform3iv(this.addr,e)}function Ub(r,e){r.uniform4iv(this.addr,e)}function Nb(r,e){r.uniform1uiv(this.addr,e)}function kb(r,e){r.uniform2uiv(this.addr,e)}function Ob(r,e){r.uniform3uiv(this.addr,e)}function Fb(r,e){r.uniform4uiv(this.addr,e)}function zb(r,e,t){let n=this.cache,i=e.length,s=Ql(t,i);cn(n,s)||(r.uniform1iv(this.addr,s),hn(n,s));for(let a=0;a!==i;++a)t.setTexture2D(e[a]||vm,s[a])}function Bb(r,e,t){let n=this.cache,i=e.length,s=Ql(t,i);cn(n,s)||(r.uniform1iv(this.addr,s),hn(n,s));for(let a=0;a!==i;++a)t.setTexture3D(e[a]||_m,s[a])}function Hb(r,e,t){let n=this.cache,i=e.length,s=Ql(t,i);cn(n,s)||(r.uniform1iv(this.addr,s),hn(n,s));for(let a=0;a!==i;++a)t.setTextureCube(e[a]||Mm,s[a])}function Gb(r,e,t){let n=this.cache,i=e.length,s=Ql(t,i);cn(n,s)||(r.uniform1iv(this.addr,s),hn(n,s));for(let a=0;a!==i;++a)t.setTexture2DArray(e[a]||ym,s[a])}var gu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=function(i){switch(i){case 5126:return sb;case 35664:return ab;case 35665:return ob;case 35666:return lb;case 35674:return cb;case 35675:return hb;case 35676:return ub;case 5124:case 35670:return db;case 35667:case 35671:return pb;case 35668:case 35672:return fb;case 35669:case 35673:return mb;case 5125:return gb;case 36294:return bb;case 36295:return xb;case 36296:return vb;case 35678:case 36198:case 36298:case 36306:case 35682:return yb;case 35679:case 36299:case 36307:return _b;case 35680:case 36300:case 36308:case 36293:return Mb;case 36289:case 36303:case 36311:case 36292:return Sb}}(t.type)}},bu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=function(i){switch(i){case 5126:return wb;case 35664:return Tb;case 35665:return Eb;case 35666:return Ab;case 35674:return Rb;case 35675:return Cb;case 35676:return Pb;case 5124:case 35670:return Ib;case 35667:case 35671:return Lb;case 35668:case 35672:return Db;case 35669:case 35673:return Ub;case 5125:return Nb;case 36294:return kb;case 36295:return Ob;case 36296:return Fb;case 35678:case 36198:case 36298:case 36306:case 35682:return zb;case 35679:case 36299:case 36307:return Bb;case 35680:case 36300:case 36308:case 36293:return Hb;case 36289:case 36303:case 36311:case 36292:return Gb}}(t.type)}},xu=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let s=0,a=i.length;s!==a;++s){let o=i[s];o.setValue(e,t[o.id],n)}}},yh=/(\w+)(\])?(\[|\.)?/g;function cf(r,e){r.seq.push(e),r.map[e.id]=e}function Vb(r,e,t){let n=r.name,i=n.length;for(yh.lastIndex=0;;){let s=yh.exec(n),a=yh.lastIndex,o=s[1],l=s[2]==="]",c=s[3];if(l&&(o|=0),c===void 0||c==="["&&a+2===i){cf(t,c===void 0?new gu(o,r,e):new bu(o,r,e));break}{let h=t.map[o];h===void 0&&(h=new xu(o),cf(t,h)),t=h}}}var Os=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){let s=e.getActiveUniform(t,i);Vb(s,e.getUniformLocation(t,s.name),this)}}setValue(e,t,n,i){let s=this.map[t];s!==void 0&&s.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let s=0,a=t.length;s!==a;++s){let o=t[s],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,s=e.length;i!==s;++i){let a=e[i];a.id in t&&n.push(a)}return n}};function hf(r,e,t){let n=r.createShader(e);return r.shaderSource(n,t),r.compileShader(n),n}var Wb=0,uf=new et;function df(r,e,t){let n=r.getShaderParameter(e,r.COMPILE_STATUS),i=r.getShaderInfoLog(e).trim();if(n&&i==="")return"";let s=/ERROR: 0:(\d+)/.exec(i);if(s){let a=parseInt(s[1]);return t.toUpperCase()+`

`+i+`

`+function(o,l){let c=o.split(`
`),h=[],u=Math.max(l-6,0),d=Math.min(l+6,c.length);for(let p=u;p<d;p++){let f=p+1;h.push(`${f===l?">":" "} ${f}: ${c[p]}`)}return h.join(`
`)}(r.getShaderSource(e),a)}return i}function jb(r,e){let t=function(n){lt._getMatrix(uf,lt.workingColorSpace,n);let i=`mat3( ${uf.elements.map(s=>s.toFixed(4))} )`;switch(lt.getTransfer(n)){case Kl:return[i,"LinearTransferOETF"];case xt:return[i,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[i,"LinearTransferOETF"]}}(e);return[`vec4 ${r}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Xb(r,e){let t;switch(e){case 1:t="Linear";break;case 2:t="Reinhard";break;case 3:t="Cineon";break;case 4:t="ACESFilmic";break;case 6:t="AgX";break;case 7:t="Neutral";break;case 5:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+r+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Go=new w;function qb(){return lt.getLuminanceCoefficients(Go),["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${Go.x.toFixed(4)}, ${Go.y.toFixed(4)}, ${Go.z.toFixed(4)} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Ea(r){return r!==""}function pf(r,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return r.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function ff(r,e){return r.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Yb=/^[ \t]*#include +<([\w\d./]+)>/gm;function vu(r){return r.replace(Yb,Jb)}var Kb=new Map;function Jb(r,e){let t=nt[e];if(t===void 0){let n=Kb.get(e);if(n===void 0)throw new Error("Can not resolve #include <"+e+">");t=nt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n)}return vu(t)}var Zb=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function mf(r){return r.replace(Zb,Qb)}function Qb(r,e,t,n){let i="";for(let s=parseInt(e);s<parseInt(t);s++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return i}function gf(r){let e=`precision ${r.precision} float;
	precision ${r.precision} int;
	precision ${r.precision} sampler2D;
	precision ${r.precision} samplerCube;
	precision ${r.precision} sampler3D;
	precision ${r.precision} sampler2DArray;
	precision ${r.precision} sampler2DShadow;
	precision ${r.precision} samplerCubeShadow;
	precision ${r.precision} sampler2DArrayShadow;
	precision ${r.precision} isampler2D;
	precision ${r.precision} isampler3D;
	precision ${r.precision} isamplerCube;
	precision ${r.precision} isampler2DArray;
	precision ${r.precision} usampler2D;
	precision ${r.precision} usampler3D;
	precision ${r.precision} usamplerCube;
	precision ${r.precision} usampler2DArray;
	`;return r.precision==="highp"?e+=`
#define HIGH_PRECISION`:r.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:r.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function $b(r,e,t,n){let i=r.getContext(),s=t.defines,a=t.vertexShader,o=t.fragmentShader,l=function(j){let B="SHADOWMAP_TYPE_BASIC";return j.shadowMapType===1?B="SHADOWMAP_TYPE_PCF":j.shadowMapType===2?B="SHADOWMAP_TYPE_PCF_SOFT":j.shadowMapType===3&&(B="SHADOWMAP_TYPE_VSM"),B}(t),c=function(j){let B="ENVMAP_TYPE_CUBE";if(j.envMap)switch(j.envMapMode){case Fs:case zs:B="ENVMAP_TYPE_CUBE";break;case ql:B="ENVMAP_TYPE_CUBE_UV"}return B}(t),h=function(j){let B="ENVMAP_MODE_REFLECTION";return j.envMap&&j.envMapMode===zs&&(B="ENVMAP_MODE_REFRACTION"),B}(t),u=function(j){let B="ENVMAP_BLENDING_NONE";if(j.envMap)switch(j.combine){case 0:B="ENVMAP_BLENDING_MULTIPLY";break;case 1:B="ENVMAP_BLENDING_MIX";break;case 2:B="ENVMAP_BLENDING_ADD"}return B}(t),d=function(j){let B=j.envMapCubeUVHeight;if(B===null)return null;let K=Math.log2(B)-2,q=1/B;return{texelWidth:1/(3*Math.max(Math.pow(2,K),112)),texelHeight:q,maxMip:K}}(t),p=function(j){return[j.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",j.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ea).join(`
`)}(t),f=function(j){let B=[];for(let K in j){let q=j[K];q!==!1&&B.push("#define "+K+" "+q)}return B.join(`
`)}(s),g=i.createProgram(),m,b,x=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Ea).join(`
`),m.length>0&&(m+=`
`),b=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Ea).join(`
`),b.length>0&&(b+=`
`)):(m=[gf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ea).join(`
`),b=[gf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==0?"#define TONE_MAPPING":"",t.toneMapping!==0?nt.tonemapping_pars_fragment:"",t.toneMapping!==0?Xb("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",nt.colorspace_pars_fragment,jb("linearToOutputTexel",t.outputColorSpace),qb(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ea).join(`
`)),a=vu(a),a=pf(a,t),a=ff(a,t),o=vu(o),o=pf(o,t),o=ff(o,t),a=mf(a),o=mf(o),t.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,b=["#define varying in",t.glslVersion===Rp?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Rp?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+b);let v=x+m+a,y=x+b+o,A=hf(i,i.VERTEX_SHADER,v),M=hf(i,i.FRAGMENT_SHADER,y);function C(j){if(r.debug.checkShaderErrors){let B=i.getProgramInfoLog(g).trim(),K=i.getShaderInfoLog(A).trim(),q=i.getShaderInfoLog(M).trim(),ne=!0,V=!0;if(i.getProgramParameter(g,i.LINK_STATUS)===!1)if(ne=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(i,g,A,M);else{let Q=df(i,A,"vertex"),Z=df(i,M,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(g,i.VALIDATE_STATUS)+`

Material Name: `+j.name+`
Material Type: `+j.type+`

Program Info Log: `+B+`
`+Q+`
`+Z)}else B!==""?console.warn("THREE.WebGLProgram: Program Info Log:",B):K!==""&&q!==""||(V=!1);V&&(j.diagnostics={runnable:ne,programLog:B,vertexShader:{log:K,prefix:m},fragmentShader:{log:q,prefix:b}})}i.deleteShader(A),i.deleteShader(M),D=new Os(i,g),k=function(B,K){let q={},ne=B.getProgramParameter(K,B.ACTIVE_ATTRIBUTES);for(let V=0;V<ne;V++){let Q=B.getActiveAttrib(K,V),Z=Q.name,ge=1;Q.type===B.FLOAT_MAT2&&(ge=2),Q.type===B.FLOAT_MAT3&&(ge=3),Q.type===B.FLOAT_MAT4&&(ge=4),q[Z]={type:Q.type,location:B.getAttribLocation(K,Z),locationSize:ge}}return q}(i,g)}let D,k;i.attachShader(g,A),i.attachShader(g,M),t.index0AttributeName!==void 0?i.bindAttribLocation(g,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(g,0,"position"),i.linkProgram(g),this.getUniforms=function(){return D===void 0&&C(this),D},this.getAttributes=function(){return k===void 0&&C(this),k};let H=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return H===!1&&(H=i.getProgramParameter(g,37297)),H},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Wb++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=A,this.fragmentShader=M,this}var ex=0,yu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,i=this._getShaderStage(t),s=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(i)===!1&&(a.add(i),i.usedTimes++),a.has(s)===!1&&(a.add(s),s.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new _u(e),t.set(e,n)),n}},_u=class{constructor(e){this.id=ex++,this.code=e,this.usedTimes=0}};function tx(r,e,t,n,i,s,a){let o=new Wa,l=new yu,c=new Set,h=[],u=i.logarithmicDepthBuffer,d=i.vertexTextures,p=i.precision,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(m){return c.add(m),m===0?"uv":`uv${m}`}return{getParameters:function(m,b,x,v,y){let A=v.fog,M=y.geometry,C=m.isMeshStandardMaterial?v.environment:null,D=(m.isMeshStandardMaterial?t:e).get(m.envMap||C),k=D&&D.mapping===ql?D.image.height:null,H=f[m.type];m.precision!==null&&(p=i.getMaxPrecision(m.precision),p!==m.precision&&console.warn("THREE.WebGLProgram.getParameters:",m.precision,"not supported, using",p,"instead."));let j=M.morphAttributes.position||M.morphAttributes.normal||M.morphAttributes.color,B=j!==void 0?j.length:0,K,q,ne,V,Q=0;if(M.morphAttributes.position!==void 0&&(Q=1),M.morphAttributes.normal!==void 0&&(Q=2),M.morphAttributes.color!==void 0&&(Q=3),H){let fe=Ei[H];K=fe.vertexShader,q=fe.fragmentShader}else K=m.vertexShader,q=m.fragmentShader,l.update(m),ne=l.getVertexShaderID(m),V=l.getFragmentShaderID(m);let Z=r.getRenderTarget(),ge=r.state.buffers.depth.getReversed(),Ee=y.isInstancedMesh===!0,ae=y.isBatchedMesh===!0,ue=!!m.map,be=!!m.matcap,Te=!!D,_e=!!m.aoMap,R=!!m.lightMap,E=!!m.bumpMap,O=!!m.normalMap,N=!!m.displacementMap,I=!!m.emissiveMap,U=!!m.metalnessMap,S=!!m.roughnessMap,L=m.anisotropy>0,z=m.clearcoat>0,$=m.dispersion>0,F=m.iridescence>0,ee=m.sheen>0,re=m.transmission>0,le=L&&!!m.anisotropyMap,Ae=z&&!!m.clearcoatMap,xe=z&&!!m.clearcoatNormalMap,Be=z&&!!m.clearcoatRoughnessMap,qe=F&&!!m.iridescenceMap,$e=F&&!!m.iridescenceThicknessMap,tt=ee&&!!m.sheenColorMap,Ne=ee&&!!m.sheenRoughnessMap,pt=!!m.specularMap,yt=!!m.specularColorMap,Et=!!m.specularIntensityMap,we=re&&!!m.transmissionMap,at=re&&!!m.thicknessMap,_t=!!m.gradientMap,wi=!!m.alphaMap,Oi=m.alphaTest>0,Ln=!!m.alphaHash,jn=!!m.extensions,Fi=0;m.toneMapped&&(Z!==null&&Z.isXRRenderTarget!==!0||(Fi=r.toneMapping));let X={shaderID:H,shaderType:m.type,shaderName:m.name,vertexShader:K,fragmentShader:q,defines:m.defines,customVertexShaderID:ne,customFragmentShaderID:V,isRawShaderMaterial:m.isRawShaderMaterial===!0,glslVersion:m.glslVersion,precision:p,batching:ae,batchingColor:ae&&y._colorsTexture!==null,instancing:Ee,instancingColor:Ee&&y.instanceColor!==null,instancingMorph:Ee&&y.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:Z===null?r.outputColorSpace:Z.isXRRenderTarget===!0?Z.texture.colorSpace:Pn,alphaToCoverage:!!m.alphaToCoverage,map:ue,matcap:be,envMap:Te,envMapMode:Te&&D.mapping,envMapCubeUVHeight:k,aoMap:_e,lightMap:R,bumpMap:E,normalMap:O,displacementMap:d&&N,emissiveMap:I,normalMapObjectSpace:O&&m.normalMapType===1,normalMapTangentSpace:O&&m.normalMapType===0,metalnessMap:U,roughnessMap:S,anisotropy:L,anisotropyMap:le,clearcoat:z,clearcoatMap:Ae,clearcoatNormalMap:xe,clearcoatRoughnessMap:Be,dispersion:$,iridescence:F,iridescenceMap:qe,iridescenceThicknessMap:$e,sheen:ee,sheenColorMap:tt,sheenRoughnessMap:Ne,specularMap:pt,specularColorMap:yt,specularIntensityMap:Et,transmission:re,transmissionMap:we,thicknessMap:at,gradientMap:_t,opaque:m.transparent===!1&&m.blending===1&&m.alphaToCoverage===!1,alphaMap:wi,alphaTest:Oi,alphaHash:Ln,combine:m.combine,mapUv:ue&&g(m.map.channel),aoMapUv:_e&&g(m.aoMap.channel),lightMapUv:R&&g(m.lightMap.channel),bumpMapUv:E&&g(m.bumpMap.channel),normalMapUv:O&&g(m.normalMap.channel),displacementMapUv:N&&g(m.displacementMap.channel),emissiveMapUv:I&&g(m.emissiveMap.channel),metalnessMapUv:U&&g(m.metalnessMap.channel),roughnessMapUv:S&&g(m.roughnessMap.channel),anisotropyMapUv:le&&g(m.anisotropyMap.channel),clearcoatMapUv:Ae&&g(m.clearcoatMap.channel),clearcoatNormalMapUv:xe&&g(m.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Be&&g(m.clearcoatRoughnessMap.channel),iridescenceMapUv:qe&&g(m.iridescenceMap.channel),iridescenceThicknessMapUv:$e&&g(m.iridescenceThicknessMap.channel),sheenColorMapUv:tt&&g(m.sheenColorMap.channel),sheenRoughnessMapUv:Ne&&g(m.sheenRoughnessMap.channel),specularMapUv:pt&&g(m.specularMap.channel),specularColorMapUv:yt&&g(m.specularColorMap.channel),specularIntensityMapUv:Et&&g(m.specularIntensityMap.channel),transmissionMapUv:we&&g(m.transmissionMap.channel),thicknessMapUv:at&&g(m.thicknessMap.channel),alphaMapUv:wi&&g(m.alphaMap.channel),vertexTangents:!!M.attributes.tangent&&(O||L),vertexColors:m.vertexColors,vertexAlphas:m.vertexColors===!0&&!!M.attributes.color&&M.attributes.color.itemSize===4,pointsUvs:y.isPoints===!0&&!!M.attributes.uv&&(ue||wi),fog:!!A,useFog:m.fog===!0,fogExp2:!!A&&A.isFogExp2,flatShading:m.flatShading===!0,sizeAttenuation:m.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:ge,skinning:y.isSkinnedMesh===!0,morphTargets:M.morphAttributes.position!==void 0,morphNormals:M.morphAttributes.normal!==void 0,morphColors:M.morphAttributes.color!==void 0,morphTargetsCount:B,morphTextureStride:Q,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:m.dithering,shadowMapEnabled:r.shadowMap.enabled&&x.length>0,shadowMapType:r.shadowMap.type,toneMapping:Fi,decodeVideoTexture:ue&&m.map.isVideoTexture===!0&&lt.getTransfer(m.map.colorSpace)===xt,decodeVideoTextureEmissive:I&&m.emissiveMap.isVideoTexture===!0&&lt.getTransfer(m.emissiveMap.colorSpace)===xt,premultipliedAlpha:m.premultipliedAlpha,doubleSided:m.side===2,flipSided:m.side===1,useDepthPacking:m.depthPacking>=0,depthPacking:m.depthPacking||0,index0AttributeName:m.index0AttributeName,extensionClipCullDistance:jn&&m.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(jn&&m.extensions.multiDraw===!0||ae)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:m.customProgramCacheKey()};return X.vertexUv1s=c.has(1),X.vertexUv2s=c.has(2),X.vertexUv3s=c.has(3),c.clear(),X},getProgramCacheKey:function(m){let b=[];if(m.shaderID?b.push(m.shaderID):(b.push(m.customVertexShaderID),b.push(m.customFragmentShaderID)),m.defines!==void 0)for(let x in m.defines)b.push(x),b.push(m.defines[x]);return m.isRawShaderMaterial===!1&&(function(x,v){x.push(v.precision),x.push(v.outputColorSpace),x.push(v.envMapMode),x.push(v.envMapCubeUVHeight),x.push(v.mapUv),x.push(v.alphaMapUv),x.push(v.lightMapUv),x.push(v.aoMapUv),x.push(v.bumpMapUv),x.push(v.normalMapUv),x.push(v.displacementMapUv),x.push(v.emissiveMapUv),x.push(v.metalnessMapUv),x.push(v.roughnessMapUv),x.push(v.anisotropyMapUv),x.push(v.clearcoatMapUv),x.push(v.clearcoatNormalMapUv),x.push(v.clearcoatRoughnessMapUv),x.push(v.iridescenceMapUv),x.push(v.iridescenceThicknessMapUv),x.push(v.sheenColorMapUv),x.push(v.sheenRoughnessMapUv),x.push(v.specularMapUv),x.push(v.specularColorMapUv),x.push(v.specularIntensityMapUv),x.push(v.transmissionMapUv),x.push(v.thicknessMapUv),x.push(v.combine),x.push(v.fogExp2),x.push(v.sizeAttenuation),x.push(v.morphTargetsCount),x.push(v.morphAttributeCount),x.push(v.numDirLights),x.push(v.numPointLights),x.push(v.numSpotLights),x.push(v.numSpotLightMaps),x.push(v.numHemiLights),x.push(v.numRectAreaLights),x.push(v.numDirLightShadows),x.push(v.numPointLightShadows),x.push(v.numSpotLightShadows),x.push(v.numSpotLightShadowsWithMaps),x.push(v.numLightProbes),x.push(v.shadowMapType),x.push(v.toneMapping),x.push(v.numClippingPlanes),x.push(v.numClipIntersection),x.push(v.depthPacking)}(b,m),function(x,v){o.disableAll(),v.supportsVertexTextures&&o.enable(0),v.instancing&&o.enable(1),v.instancingColor&&o.enable(2),v.instancingMorph&&o.enable(3),v.matcap&&o.enable(4),v.envMap&&o.enable(5),v.normalMapObjectSpace&&o.enable(6),v.normalMapTangentSpace&&o.enable(7),v.clearcoat&&o.enable(8),v.iridescence&&o.enable(9),v.alphaTest&&o.enable(10),v.vertexColors&&o.enable(11),v.vertexAlphas&&o.enable(12),v.vertexUv1s&&o.enable(13),v.vertexUv2s&&o.enable(14),v.vertexUv3s&&o.enable(15),v.vertexTangents&&o.enable(16),v.anisotropy&&o.enable(17),v.alphaHash&&o.enable(18),v.batching&&o.enable(19),v.dispersion&&o.enable(20),v.batchingColor&&o.enable(21),x.push(o.mask),o.disableAll(),v.fog&&o.enable(0),v.useFog&&o.enable(1),v.flatShading&&o.enable(2),v.logarithmicDepthBuffer&&o.enable(3),v.reverseDepthBuffer&&o.enable(4),v.skinning&&o.enable(5),v.morphTargets&&o.enable(6),v.morphNormals&&o.enable(7),v.morphColors&&o.enable(8),v.premultipliedAlpha&&o.enable(9),v.shadowMapEnabled&&o.enable(10),v.doubleSided&&o.enable(11),v.flipSided&&o.enable(12),v.useDepthPacking&&o.enable(13),v.dithering&&o.enable(14),v.transmission&&o.enable(15),v.sheen&&o.enable(16),v.opaque&&o.enable(17),v.pointsUvs&&o.enable(18),v.decodeVideoTexture&&o.enable(19),v.decodeVideoTextureEmissive&&o.enable(20),v.alphaToCoverage&&o.enable(21),x.push(o.mask)}(b,m),b.push(r.outputColorSpace)),b.push(m.customProgramCacheKey),b.join()},getUniforms:function(m){let b=f[m.type],x;if(b){let v=Ei[b];x=Rr.clone(v.uniforms)}else x=m.uniforms;return x},acquireProgram:function(m,b){let x;for(let v=0,y=h.length;v<y;v++){let A=h[v];if(A.cacheKey===b){x=A,++x.usedTimes;break}}return x===void 0&&(x=new $b(r,b,m,s),h.push(x)),x},releaseProgram:function(m){if(--m.usedTimes==0){let b=h.indexOf(m);h[b]=h[h.length-1],h.pop(),m.destroy()}},releaseShaderCache:function(m){l.remove(m)},programs:h,dispose:function(){l.dispose()}}}function nx(){let r=new WeakMap;return{has:function(e){return r.has(e)},get:function(e){let t=r.get(e);return t===void 0&&(t={},r.set(e,t)),t},remove:function(e){r.delete(e)},update:function(e,t,n){r.get(e)[t]=n},dispose:function(){r=new WeakMap}}}function ix(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.material.id!==e.material.id?r.material.id-e.material.id:r.z!==e.z?r.z-e.z:r.id-e.id}function bf(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.z!==e.z?e.z-r.z:r.id-e.id}function xf(){let r=[],e=0,t=[],n=[],i=[];function s(a,o,l,c,h,u){let d=r[e];return d===void 0?(d={id:a.id,object:a,geometry:o,material:l,groupOrder:c,renderOrder:a.renderOrder,z:h,group:u},r[e]=d):(d.id=a.id,d.object=a,d.geometry=o,d.material=l,d.groupOrder=c,d.renderOrder=a.renderOrder,d.z=h,d.group=u),e++,d}return{opaque:t,transmissive:n,transparent:i,init:function(){e=0,t.length=0,n.length=0,i.length=0},push:function(a,o,l,c,h,u){let d=s(a,o,l,c,h,u);l.transmission>0?n.push(d):l.transparent===!0?i.push(d):t.push(d)},unshift:function(a,o,l,c,h,u){let d=s(a,o,l,c,h,u);l.transmission>0?n.unshift(d):l.transparent===!0?i.unshift(d):t.unshift(d)},finish:function(){for(let a=e,o=r.length;a<o;a++){let l=r[a];if(l.id===null)break;l.id=null,l.object=null,l.geometry=null,l.material=null,l.group=null}},sort:function(a,o){t.length>1&&t.sort(a||ix),n.length>1&&n.sort(o||bf),i.length>1&&i.sort(o||bf)}}}function rx(){let r=new WeakMap;return{get:function(e,t){let n=r.get(e),i;return n===void 0?(i=new xf,r.set(e,[i])):t>=n.length?(i=new xf,n.push(i)):i=n[t],i},dispose:function(){r=new WeakMap}}}function sx(){let r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new w,color:new Re};break;case"SpotLight":t={position:new w,direction:new w,color:new Re,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new w,color:new Re,distance:0,decay:0};break;case"HemisphereLight":t={direction:new w,skyColor:new Re,groundColor:new Re};break;case"RectAreaLight":t={color:new Re,position:new w,halfWidth:new w,halfHeight:new w}}return r[e.id]=t,t}}}var ax=0;function ox(r,e){return(e.castShadow?2:0)-(r.castShadow?2:0)+(e.map?1:0)-(r.map?1:0)}function lx(r){let e=new sx,t=function(){let o={};return{get:function(l){if(o[l.id]!==void 0)return o[l.id];let c;switch(l.type){case"DirectionalLight":case"SpotLight":c={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new se};break;case"PointLight":c={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new se,shadowCameraNear:1,shadowCameraFar:1e3}}return o[l.id]=c,c}}}(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let o=0;o<9;o++)n.probe.push(new w);let i=new w,s=new Fe,a=new Fe;return{setup:function(o){let l=0,c=0,h=0;for(let C=0;C<9;C++)n.probe[C].set(0,0,0);let u=0,d=0,p=0,f=0,g=0,m=0,b=0,x=0,v=0,y=0,A=0;o.sort(ox);for(let C=0,D=o.length;C<D;C++){let k=o[C],H=k.color,j=k.intensity,B=k.distance,K=k.shadow&&k.shadow.map?k.shadow.map.texture:null;if(k.isAmbientLight)l+=H.r*j,c+=H.g*j,h+=H.b*j;else if(k.isLightProbe){for(let q=0;q<9;q++)n.probe[q].addScaledVector(k.sh.coefficients[q],j);A++}else if(k.isDirectionalLight){let q=e.get(k);if(q.color.copy(k.color).multiplyScalar(k.intensity),k.castShadow){let ne=k.shadow,V=t.get(k);V.shadowIntensity=ne.intensity,V.shadowBias=ne.bias,V.shadowNormalBias=ne.normalBias,V.shadowRadius=ne.radius,V.shadowMapSize=ne.mapSize,n.directionalShadow[u]=V,n.directionalShadowMap[u]=K,n.directionalShadowMatrix[u]=k.shadow.matrix,m++}n.directional[u]=q,u++}else if(k.isSpotLight){let q=e.get(k);q.position.setFromMatrixPosition(k.matrixWorld),q.color.copy(H).multiplyScalar(j),q.distance=B,q.coneCos=Math.cos(k.angle),q.penumbraCos=Math.cos(k.angle*(1-k.penumbra)),q.decay=k.decay,n.spot[p]=q;let ne=k.shadow;if(k.map&&(n.spotLightMap[v]=k.map,v++,ne.updateMatrices(k),k.castShadow&&y++),n.spotLightMatrix[p]=ne.matrix,k.castShadow){let V=t.get(k);V.shadowIntensity=ne.intensity,V.shadowBias=ne.bias,V.shadowNormalBias=ne.normalBias,V.shadowRadius=ne.radius,V.shadowMapSize=ne.mapSize,n.spotShadow[p]=V,n.spotShadowMap[p]=K,x++}p++}else if(k.isRectAreaLight){let q=e.get(k);q.color.copy(H).multiplyScalar(j),q.halfWidth.set(.5*k.width,0,0),q.halfHeight.set(0,.5*k.height,0),n.rectArea[f]=q,f++}else if(k.isPointLight){let q=e.get(k);if(q.color.copy(k.color).multiplyScalar(k.intensity),q.distance=k.distance,q.decay=k.decay,k.castShadow){let ne=k.shadow,V=t.get(k);V.shadowIntensity=ne.intensity,V.shadowBias=ne.bias,V.shadowNormalBias=ne.normalBias,V.shadowRadius=ne.radius,V.shadowMapSize=ne.mapSize,V.shadowCameraNear=ne.camera.near,V.shadowCameraFar=ne.camera.far,n.pointShadow[d]=V,n.pointShadowMap[d]=K,n.pointShadowMatrix[d]=k.shadow.matrix,b++}n.point[d]=q,d++}else if(k.isHemisphereLight){let q=e.get(k);q.skyColor.copy(k.color).multiplyScalar(j),q.groundColor.copy(k.groundColor).multiplyScalar(j),n.hemi[g]=q,g++}}f>0&&(r.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Se.LTC_FLOAT_1,n.rectAreaLTC2=Se.LTC_FLOAT_2):(n.rectAreaLTC1=Se.LTC_HALF_1,n.rectAreaLTC2=Se.LTC_HALF_2)),n.ambient[0]=l,n.ambient[1]=c,n.ambient[2]=h;let M=n.hash;M.directionalLength===u&&M.pointLength===d&&M.spotLength===p&&M.rectAreaLength===f&&M.hemiLength===g&&M.numDirectionalShadows===m&&M.numPointShadows===b&&M.numSpotShadows===x&&M.numSpotMaps===v&&M.numLightProbes===A||(n.directional.length=u,n.spot.length=p,n.rectArea.length=f,n.point.length=d,n.hemi.length=g,n.directionalShadow.length=m,n.directionalShadowMap.length=m,n.pointShadow.length=b,n.pointShadowMap.length=b,n.spotShadow.length=x,n.spotShadowMap.length=x,n.directionalShadowMatrix.length=m,n.pointShadowMatrix.length=b,n.spotLightMatrix.length=x+v-y,n.spotLightMap.length=v,n.numSpotLightShadowsWithMaps=y,n.numLightProbes=A,M.directionalLength=u,M.pointLength=d,M.spotLength=p,M.rectAreaLength=f,M.hemiLength=g,M.numDirectionalShadows=m,M.numPointShadows=b,M.numSpotShadows=x,M.numSpotMaps=v,M.numLightProbes=A,n.version=ax++)},setupView:function(o,l){let c=0,h=0,u=0,d=0,p=0,f=l.matrixWorldInverse;for(let g=0,m=o.length;g<m;g++){let b=o[g];if(b.isDirectionalLight){let x=n.directional[c];x.direction.setFromMatrixPosition(b.matrixWorld),i.setFromMatrixPosition(b.target.matrixWorld),x.direction.sub(i),x.direction.transformDirection(f),c++}else if(b.isSpotLight){let x=n.spot[u];x.position.setFromMatrixPosition(b.matrixWorld),x.position.applyMatrix4(f),x.direction.setFromMatrixPosition(b.matrixWorld),i.setFromMatrixPosition(b.target.matrixWorld),x.direction.sub(i),x.direction.transformDirection(f),u++}else if(b.isRectAreaLight){let x=n.rectArea[d];x.position.setFromMatrixPosition(b.matrixWorld),x.position.applyMatrix4(f),a.identity(),s.copy(b.matrixWorld),s.premultiply(f),a.extractRotation(s),x.halfWidth.set(.5*b.width,0,0),x.halfHeight.set(0,.5*b.height,0),x.halfWidth.applyMatrix4(a),x.halfHeight.applyMatrix4(a),d++}else if(b.isPointLight){let x=n.point[h];x.position.setFromMatrixPosition(b.matrixWorld),x.position.applyMatrix4(f),h++}else if(b.isHemisphereLight){let x=n.hemi[p];x.direction.setFromMatrixPosition(b.matrixWorld),x.direction.transformDirection(f),p++}}},state:n}}function vf(r){let e=new lx(r),t=[],n=[],i={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:function(s){i.camera=s,t.length=0,n.length=0},state:i,setupLights:function(){e.setup(t)},setupLightsView:function(s){e.setupView(t,s)},pushLight:function(s){t.push(s)},pushShadow:function(s){n.push(s)}}}function cx(r){let e=new WeakMap;return{get:function(t,n=0){let i=e.get(t),s;return i===void 0?(s=new vf(r),e.set(t,[s])):n>=i.length?(s=new vf(r),i.push(s)):s=i[n],s},dispose:function(){e=new WeakMap}}}var Mu=class extends Hn{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Su=class extends Hn{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function hx(r,e,t){let n=new qs,i=new se,s=new se,a=new mt,o=new Mu({depthPacking:3201}),l=new Su,c={},h=t.maxTextureSize,u={[ed]:1,[td]:0,[Kt]:2},d=new Yt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new se},radius:{value:4}},vertexShader:`void main() {
	gl_Position = vec4( position, 1.0 );
}`,fragmentShader:`uniform sampler2D shadow_pass;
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
}`}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let f=new it;f.setAttribute("position",new gt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new De(f,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let b=this.type;function x(M,C){let D=e.update(g);d.defines.VSM_SAMPLES!==M.blurSamples&&(d.defines.VSM_SAMPLES=M.blurSamples,p.defines.VSM_SAMPLES=M.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),M.mapPass===null&&(M.mapPass=new Sn(i.x,i.y)),d.uniforms.shadow_pass.value=M.map.texture,d.uniforms.resolution.value=M.mapSize,d.uniforms.radius.value=M.radius,r.setRenderTarget(M.mapPass),r.clear(),r.renderBufferDirect(C,null,D,d,g,null),p.uniforms.shadow_pass.value=M.mapPass.texture,p.uniforms.resolution.value=M.mapSize,p.uniforms.radius.value=M.radius,r.setRenderTarget(M.map),r.clear(),r.renderBufferDirect(C,null,D,p,g,null)}function v(M,C,D,k){let H=null,j=D.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(j!==void 0)H=j;else if(H=D.isPointLight===!0?l:o,r.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0){let B=H.uuid,K=C.uuid,q=c[B];q===void 0&&(q={},c[B]=q);let ne=q[K];ne===void 0&&(ne=H.clone(),q[K]=ne,C.addEventListener("dispose",A)),H=ne}return H.visible=C.visible,H.wireframe=C.wireframe,H.side=k===3?C.shadowSide!==null?C.shadowSide:C.side:C.shadowSide!==null?C.shadowSide:u[C.side],H.alphaMap=C.alphaMap,H.alphaTest=C.alphaTest,H.map=C.map,H.clipShadows=C.clipShadows,H.clippingPlanes=C.clippingPlanes,H.clipIntersection=C.clipIntersection,H.displacementMap=C.displacementMap,H.displacementScale=C.displacementScale,H.displacementBias=C.displacementBias,H.wireframeLinewidth=C.wireframeLinewidth,H.linewidth=C.linewidth,D.isPointLight===!0&&H.isMeshDistanceMaterial===!0&&(r.properties.get(H).light=D),H}function y(M,C,D,k,H){if(M.visible===!1)return;if(M.layers.test(C.layers)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&H===3)&&(!M.frustumCulled||n.intersectsObject(M))){M.modelViewMatrix.multiplyMatrices(D.matrixWorldInverse,M.matrixWorld);let B=e.update(M),K=M.material;if(Array.isArray(K)){let q=B.groups;for(let ne=0,V=q.length;ne<V;ne++){let Q=q[ne],Z=K[Q.materialIndex];if(Z&&Z.visible){let ge=v(M,Z,k,H);M.onBeforeShadow(r,M,C,D,B,ge,Q),r.renderBufferDirect(D,null,B,ge,M,Q),M.onAfterShadow(r,M,C,D,B,ge,Q)}}}else if(K.visible){let q=v(M,K,k,H);M.onBeforeShadow(r,M,C,D,B,q,null),r.renderBufferDirect(D,null,B,q,M,null),M.onAfterShadow(r,M,C,D,B,q,null)}}let j=M.children;for(let B=0,K=j.length;B<K;B++)y(j[B],C,D,k,H)}function A(M){M.target.removeEventListener("dispose",A);for(let C in c){let D=c[C],k=M.target.uuid;k in D&&(D[k].dispose(),delete D[k])}}this.render=function(M,C,D){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||M.length===0)return;let k=r.getRenderTarget(),H=r.getActiveCubeFace(),j=r.getActiveMipmapLevel(),B=r.state;B.setBlending(0),B.buffers.color.setClear(1,1,1,1),B.buffers.depth.setTest(!0),B.setScissorTest(!1);let K=b!==3&&this.type===3,q=b===3&&this.type!==3;for(let ne=0,V=M.length;ne<V;ne++){let Q=M[ne],Z=Q.shadow;if(Z===void 0){console.warn("THREE.WebGLShadowMap:",Q,"has no shadow.");continue}if(Z.autoUpdate===!1&&Z.needsUpdate===!1)continue;i.copy(Z.mapSize);let ge=Z.getFrameExtents();if(i.multiply(ge),s.copy(Z.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(s.x=Math.floor(h/ge.x),i.x=s.x*ge.x,Z.mapSize.x=s.x),i.y>h&&(s.y=Math.floor(h/ge.y),i.y=s.y*ge.y,Z.mapSize.y=s.y)),Z.map===null||K===!0||q===!0){let ae=this.type!==3?{minFilter:zn,magFilter:zn}:{};Z.map!==null&&Z.map.dispose(),Z.map=new Sn(i.x,i.y,ae),Z.map.texture.name=Q.name+".shadowMap",Z.camera.updateProjectionMatrix()}r.setRenderTarget(Z.map),r.clear();let Ee=Z.getViewportCount();for(let ae=0;ae<Ee;ae++){let ue=Z.getViewport(ae);a.set(s.x*ue.x,s.y*ue.y,s.x*ue.z,s.y*ue.w),B.viewport(a),Z.updateMatrices(Q,ae),n=Z.getFrustum(),y(C,D,Z.camera,Q,this.type)}Z.isPointLightShadow!==!0&&this.type===3&&x(Z,D),Z.needsUpdate=!1}b=this.type,m.needsUpdate=!1,r.setRenderTarget(k,H,j)}}var ux={[h0]:1,[d0]:6,[f0]:7,[p0]:5,[u0]:0,[g0]:2,[b0]:4,[m0]:3};function dx(r,e){let t=new function(){let S=!1,L=new mt,z=null,$=new mt(0,0,0,0);return{setMask:function(F){z===F||S||(r.colorMask(F,F,F,F),z=F)},setLocked:function(F){S=F},setClear:function(F,ee,re,le,Ae){Ae===!0&&(F*=le,ee*=le,re*=le),L.set(F,ee,re,le),$.equals(L)===!1&&(r.clearColor(F,ee,re,le),$.copy(L))},reset:function(){S=!1,z=null,$.set(-1,0,0,0)}}},n=new function(){let S=!1,L=!1,z=null,$=null,F=null;return{setReversed:function(ee){if(L!==ee){let re=e.get("EXT_clip_control");L?re.clipControlEXT(re.LOWER_LEFT_EXT,re.ZERO_TO_ONE_EXT):re.clipControlEXT(re.LOWER_LEFT_EXT,re.NEGATIVE_ONE_TO_ONE_EXT);let le=F;F=null,this.setClear(le)}L=ee},getReversed:function(){return L},setTest:function(ee){ee?Te(r.DEPTH_TEST):_e(r.DEPTH_TEST)},setMask:function(ee){z===ee||S||(r.depthMask(ee),z=ee)},setFunc:function(ee){if(L&&(ee=ux[ee]),$!==ee){switch(ee){case 0:r.depthFunc(r.NEVER);break;case 1:r.depthFunc(r.ALWAYS);break;case 2:r.depthFunc(r.LESS);break;case 3:default:r.depthFunc(r.LEQUAL);break;case 4:r.depthFunc(r.EQUAL);break;case 5:r.depthFunc(r.GEQUAL);break;case 6:r.depthFunc(r.GREATER);break;case 7:r.depthFunc(r.NOTEQUAL)}$=ee}},setLocked:function(ee){S=ee},setClear:function(ee){F!==ee&&(L&&(ee=1-ee),r.clearDepth(ee),F=ee)},reset:function(){S=!1,z=null,$=null,F=null,L=!1}}},i=new function(){let S=!1,L=null,z=null,$=null,F=null,ee=null,re=null,le=null,Ae=null;return{setTest:function(xe){S||(xe?Te(r.STENCIL_TEST):_e(r.STENCIL_TEST))},setMask:function(xe){L===xe||S||(r.stencilMask(xe),L=xe)},setFunc:function(xe,Be,qe){z===xe&&$===Be&&F===qe||(r.stencilFunc(xe,Be,qe),z=xe,$=Be,F=qe)},setOp:function(xe,Be,qe){ee===xe&&re===Be&&le===qe||(r.stencilOp(xe,Be,qe),ee=xe,re=Be,le=qe)},setLocked:function(xe){S=xe},setClear:function(xe){Ae!==xe&&(r.clearStencil(xe),Ae=xe)},reset:function(){S=!1,L=null,z=null,$=null,F=null,ee=null,re=null,le=null,Ae=null}}},s=new WeakMap,a=new WeakMap,o={},l={},c=new WeakMap,h=[],u=null,d=!1,p=null,f=null,g=null,m=null,b=null,x=null,v=null,y=new Re(0,0,0),A=0,M=!1,C=null,D=null,k=null,H=null,j=null,B=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS),K=!1,q=0,ne=r.getParameter(r.VERSION);ne.indexOf("WebGL")!==-1?(q=parseFloat(/^WebGL (\d)/.exec(ne)[1]),K=q>=1):ne.indexOf("OpenGL ES")!==-1&&(q=parseFloat(/^OpenGL ES (\d)/.exec(ne)[1]),K=q>=2);let V=null,Q={},Z=r.getParameter(r.SCISSOR_BOX),ge=r.getParameter(r.VIEWPORT),Ee=new mt().fromArray(Z),ae=new mt().fromArray(ge);function ue(S,L,z,$){let F=new Uint8Array(4),ee=r.createTexture();r.bindTexture(S,ee),r.texParameteri(S,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(S,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let re=0;re<z;re++)S===r.TEXTURE_3D||S===r.TEXTURE_2D_ARRAY?r.texImage3D(L,0,r.RGBA,1,1,$,0,r.RGBA,r.UNSIGNED_BYTE,F):r.texImage2D(L+re,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,F);return ee}let be={};function Te(S){o[S]!==!0&&(r.enable(S),o[S]=!0)}function _e(S){o[S]!==!1&&(r.disable(S),o[S]=!1)}be[r.TEXTURE_2D]=ue(r.TEXTURE_2D,r.TEXTURE_2D,1),be[r.TEXTURE_CUBE_MAP]=ue(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),be[r.TEXTURE_2D_ARRAY]=ue(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),be[r.TEXTURE_3D]=ue(r.TEXTURE_3D,r.TEXTURE_3D,1,1),t.setClear(0,0,0,1),n.setClear(1),i.setClear(0),Te(r.DEPTH_TEST),n.setFunc(3),N(!1),I(1),Te(r.CULL_FACE),O(0);let R={[jr]:r.FUNC_ADD,[Kg]:r.FUNC_SUBTRACT,[Jg]:r.FUNC_REVERSE_SUBTRACT};R[103]=r.MIN,R[104]=r.MAX;let E={[Zg]:r.ZERO,[Qg]:r.ONE,[$g]:r.SRC_COLOR,[Dh]:r.SRC_ALPHA,[s0]:r.SRC_ALPHA_SATURATE,[i0]:r.DST_COLOR,[t0]:r.DST_ALPHA,[e0]:r.ONE_MINUS_SRC_COLOR,[Uh]:r.ONE_MINUS_SRC_ALPHA,[r0]:r.ONE_MINUS_DST_COLOR,[n0]:r.ONE_MINUS_DST_ALPHA,[a0]:r.CONSTANT_COLOR,[o0]:r.ONE_MINUS_CONSTANT_COLOR,[l0]:r.CONSTANT_ALPHA,[c0]:r.ONE_MINUS_CONSTANT_ALPHA};function O(S,L,z,$,F,ee,re,le,Ae,xe){if(S!==0){if(d===!1&&(Te(r.BLEND),d=!0),S===5)F=F||L,ee=ee||z,re=re||$,L===f&&F===b||(r.blendEquationSeparate(R[L],R[F]),f=L,b=F),z===g&&$===m&&ee===x&&re===v||(r.blendFuncSeparate(E[z],E[$],E[ee],E[re]),g=z,m=$,x=ee,v=re),le.equals(y)!==!1&&Ae===A||(r.blendColor(le.r,le.g,le.b,Ae),y.copy(le),A=Ae),p=S,M=!1;else if(S!==p||xe!==M){if(f===jr&&b===jr||(r.blendEquation(r.FUNC_ADD),f=jr,b=jr),xe)switch(S){case 1:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case 2:r.blendFunc(r.ONE,r.ONE);break;case 3:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case 4:r.blendFuncSeparate(r.ZERO,r.SRC_COLOR,r.ZERO,r.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",S)}else switch(S){case 1:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case 2:r.blendFunc(r.SRC_ALPHA,r.ONE);break;case 3:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case 4:r.blendFunc(r.ZERO,r.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",S)}g=null,m=null,x=null,v=null,y.set(0,0,0),A=0,p=S,M=xe}}else d===!0&&(_e(r.BLEND),d=!1)}function N(S){C!==S&&(S?r.frontFace(r.CW):r.frontFace(r.CCW),C=S)}function I(S){S!==0?(Te(r.CULL_FACE),S!==D&&(S===1?r.cullFace(r.BACK):S===2?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):_e(r.CULL_FACE),D=S}function U(S,L,z){S?(Te(r.POLYGON_OFFSET_FILL),H===L&&j===z||(r.polygonOffset(L,z),H=L,j=z)):_e(r.POLYGON_OFFSET_FILL)}return{buffers:{color:t,depth:n,stencil:i},enable:Te,disable:_e,bindFramebuffer:function(S,L){return l[S]!==L&&(r.bindFramebuffer(S,L),l[S]=L,S===r.DRAW_FRAMEBUFFER&&(l[r.FRAMEBUFFER]=L),S===r.FRAMEBUFFER&&(l[r.DRAW_FRAMEBUFFER]=L),!0)},drawBuffers:function(S,L){let z=h,$=!1;if(S){z=c.get(L),z===void 0&&(z=[],c.set(L,z));let F=S.textures;if(z.length!==F.length||z[0]!==r.COLOR_ATTACHMENT0){for(let ee=0,re=F.length;ee<re;ee++)z[ee]=r.COLOR_ATTACHMENT0+ee;z.length=F.length,$=!0}}else z[0]!==r.BACK&&(z[0]=r.BACK,$=!0);$&&r.drawBuffers(z)},useProgram:function(S){return u!==S&&(r.useProgram(S),u=S,!0)},setBlending:O,setMaterial:function(S,L){S.side===2?_e(r.CULL_FACE):Te(r.CULL_FACE);let z=S.side===1;L&&(z=!z),N(z),S.blending===1&&S.transparent===!1?O(0):O(S.blending,S.blendEquation,S.blendSrc,S.blendDst,S.blendEquationAlpha,S.blendSrcAlpha,S.blendDstAlpha,S.blendColor,S.blendAlpha,S.premultipliedAlpha),n.setFunc(S.depthFunc),n.setTest(S.depthTest),n.setMask(S.depthWrite),t.setMask(S.colorWrite);let $=S.stencilWrite;i.setTest($),$&&(i.setMask(S.stencilWriteMask),i.setFunc(S.stencilFunc,S.stencilRef,S.stencilFuncMask),i.setOp(S.stencilFail,S.stencilZFail,S.stencilZPass)),U(S.polygonOffset,S.polygonOffsetFactor,S.polygonOffsetUnits),S.alphaToCoverage===!0?Te(r.SAMPLE_ALPHA_TO_COVERAGE):_e(r.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:N,setCullFace:I,setLineWidth:function(S){S!==k&&(K&&r.lineWidth(S),k=S)},setPolygonOffset:U,setScissorTest:function(S){S?Te(r.SCISSOR_TEST):_e(r.SCISSOR_TEST)},activeTexture:function(S){S===void 0&&(S=r.TEXTURE0+B-1),V!==S&&(r.activeTexture(S),V=S)},bindTexture:function(S,L,z){z===void 0&&(z=V===null?r.TEXTURE0+B-1:V);let $=Q[z];$===void 0&&($={type:void 0,texture:void 0},Q[z]=$),$.type===S&&$.texture===L||(V!==z&&(r.activeTexture(z),V=z),r.bindTexture(S,L||be[S]),$.type=S,$.texture=L)},unbindTexture:function(){let S=Q[V];S!==void 0&&S.type!==void 0&&(r.bindTexture(S.type,null),S.type=void 0,S.texture=void 0)},compressedTexImage2D:function(){try{r.compressedTexImage2D.apply(r,arguments)}catch(S){console.error("THREE.WebGLState:",S)}},compressedTexImage3D:function(){try{r.compressedTexImage3D.apply(r,arguments)}catch(S){console.error("THREE.WebGLState:",S)}},texImage2D:function(){try{r.texImage2D.apply(r,arguments)}catch(S){console.error("THREE.WebGLState:",S)}},texImage3D:function(){try{r.texImage3D.apply(r,arguments)}catch(S){console.error("THREE.WebGLState:",S)}},updateUBOMapping:function(S,L){let z=a.get(L);z===void 0&&(z=new WeakMap,a.set(L,z));let $=z.get(S);$===void 0&&($=r.getUniformBlockIndex(L,S.name),z.set(S,$))},uniformBlockBinding:function(S,L){let z=a.get(L).get(S);s.get(L)!==z&&(r.uniformBlockBinding(L,z,S.__bindingPointIndex),s.set(L,z))},texStorage2D:function(){try{r.texStorage2D.apply(r,arguments)}catch(S){console.error("THREE.WebGLState:",S)}},texStorage3D:function(){try{r.texStorage3D.apply(r,arguments)}catch(S){console.error("THREE.WebGLState:",S)}},texSubImage2D:function(){try{r.texSubImage2D.apply(r,arguments)}catch(S){console.error("THREE.WebGLState:",S)}},texSubImage3D:function(){try{r.texSubImage3D.apply(r,arguments)}catch(S){console.error("THREE.WebGLState:",S)}},compressedTexSubImage2D:function(){try{r.compressedTexSubImage2D.apply(r,arguments)}catch(S){console.error("THREE.WebGLState:",S)}},compressedTexSubImage3D:function(){try{r.compressedTexSubImage3D.apply(r,arguments)}catch(S){console.error("THREE.WebGLState:",S)}},scissor:function(S){Ee.equals(S)===!1&&(r.scissor(S.x,S.y,S.z,S.w),Ee.copy(S))},viewport:function(S){ae.equals(S)===!1&&(r.viewport(S.x,S.y,S.z,S.w),ae.copy(S))},reset:function(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),n.setReversed(!1),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),o={},V=null,Q={},l={},c=new WeakMap,h=[],u=null,d=!1,p=null,f=null,g=null,m=null,b=null,x=null,v=null,y=new Re(0,0,0),A=0,M=!1,C=null,D=null,k=null,H=null,j=null,Ee.set(0,0,r.canvas.width,r.canvas.height),ae.set(0,0,r.canvas.width,r.canvas.height),t.reset(),n.reset(),i.reset()}}}function yf(r,e,t,n){let i=function(s){switch(s){case wr:case rm:return{byteLength:1,components:1};case Ha:case sm:case bi:return{byteLength:2,components:1};case rd:case sd:return{byteLength:2,components:4};case qr:case id:case Kn:return{byteLength:4,components:1};case am:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}(n);switch(t){case om:case cm:return r*e;case hm:return r*e*2;case ad:case od:return r*e/i.components*i.byteLength;case um:case ld:return r*e*2/i.components*i.byteLength;case lm:return r*e*3/i.components*i.byteLength;case Jn:case cd:return r*e*4/i.components*i.byteLength;case sl:case al:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case ol:case ll:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case Fh:case Bh:return Math.max(r,16)*Math.max(e,8)/4;case Oh:case zh:return Math.max(r,8)*Math.max(e,8)/2;case Hh:case Gh:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case Vh:case Wh:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case jh:return Math.floor((r+4)/5)*Math.floor((e+3)/4)*16;case Xh:return Math.floor((r+4)/5)*Math.floor((e+4)/5)*16;case qh:return Math.floor((r+5)/6)*Math.floor((e+4)/5)*16;case Yh:return Math.floor((r+5)/6)*Math.floor((e+5)/6)*16;case Kh:return Math.floor((r+7)/8)*Math.floor((e+4)/5)*16;case Jh:return Math.floor((r+7)/8)*Math.floor((e+5)/6)*16;case Zh:return Math.floor((r+7)/8)*Math.floor((e+7)/8)*16;case Qh:return Math.floor((r+9)/10)*Math.floor((e+4)/5)*16;case $h:return Math.floor((r+9)/10)*Math.floor((e+5)/6)*16;case eu:return Math.floor((r+9)/10)*Math.floor((e+7)/8)*16;case tu:return Math.floor((r+9)/10)*Math.floor((e+9)/10)*16;case nu:return Math.floor((r+11)/12)*Math.floor((e+9)/10)*16;case iu:return Math.floor((r+11)/12)*Math.floor((e+11)/12)*16;case cl:case ru:case su:return Math.ceil(r/4)*Math.ceil(e/4)*16;case dm:case au:return Math.ceil(r/4)*Math.ceil(e/4)*8;case ou:case lu:return Math.ceil(r/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function px(r,e,t,n,i,s,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator<"u"&&/OculusBrowser/g.test(navigator.userAgent),c=new se,h=new WeakMap,u,d=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function f(R,E){return p?new OffscreenCanvas(R,E):Va("canvas")}function g(R,E,O){let N=1,I=_e(R);if((I.width>O||I.height>O)&&(N=O/Math.max(I.width,I.height)),N<1){if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let U=Math.floor(N*I.width),S=Math.floor(N*I.height);u===void 0&&(u=f(U,S));let L=E?f(U,S):u;return L.width=U,L.height=S,L.getContext("2d").drawImage(R,0,0,U,S),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+I.width+"x"+I.height+") to ("+U+"x"+S+")."),L}return"data"in R&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+I.width+"x"+I.height+")."),R}return R}function m(R){return R.generateMipmaps}function b(R){r.generateMipmap(R)}function x(R){return R.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?r.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?r.TEXTURE_2D_ARRAY:r.TEXTURE_2D}function v(R,E,O,N,I=!1){if(R!==null){if(r[R]!==void 0)return r[R];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let U=E;if(E===r.RED&&(O===r.FLOAT&&(U=r.R32F),O===r.HALF_FLOAT&&(U=r.R16F),O===r.UNSIGNED_BYTE&&(U=r.R8)),E===r.RED_INTEGER&&(O===r.UNSIGNED_BYTE&&(U=r.R8UI),O===r.UNSIGNED_SHORT&&(U=r.R16UI),O===r.UNSIGNED_INT&&(U=r.R32UI),O===r.BYTE&&(U=r.R8I),O===r.SHORT&&(U=r.R16I),O===r.INT&&(U=r.R32I)),E===r.RG&&(O===r.FLOAT&&(U=r.RG32F),O===r.HALF_FLOAT&&(U=r.RG16F),O===r.UNSIGNED_BYTE&&(U=r.RG8)),E===r.RG_INTEGER&&(O===r.UNSIGNED_BYTE&&(U=r.RG8UI),O===r.UNSIGNED_SHORT&&(U=r.RG16UI),O===r.UNSIGNED_INT&&(U=r.RG32UI),O===r.BYTE&&(U=r.RG8I),O===r.SHORT&&(U=r.RG16I),O===r.INT&&(U=r.RG32I)),E===r.RGB_INTEGER&&(O===r.UNSIGNED_BYTE&&(U=r.RGB8UI),O===r.UNSIGNED_SHORT&&(U=r.RGB16UI),O===r.UNSIGNED_INT&&(U=r.RGB32UI),O===r.BYTE&&(U=r.RGB8I),O===r.SHORT&&(U=r.RGB16I),O===r.INT&&(U=r.RGB32I)),E===r.RGBA_INTEGER&&(O===r.UNSIGNED_BYTE&&(U=r.RGBA8UI),O===r.UNSIGNED_SHORT&&(U=r.RGBA16UI),O===r.UNSIGNED_INT&&(U=r.RGBA32UI),O===r.BYTE&&(U=r.RGBA8I),O===r.SHORT&&(U=r.RGBA16I),O===r.INT&&(U=r.RGBA32I)),E===r.RGB&&O===r.UNSIGNED_INT_5_9_9_9_REV&&(U=r.RGB9_E5),E===r.RGBA){let S=I?Kl:lt.getTransfer(N);O===r.FLOAT&&(U=r.RGBA32F),O===r.HALF_FLOAT&&(U=r.RGBA16F),O===r.UNSIGNED_BYTE&&(U=S===xt?r.SRGB8_ALPHA8:r.RGBA8),O===r.UNSIGNED_SHORT_4_4_4_4&&(U=r.RGBA4),O===r.UNSIGNED_SHORT_5_5_5_1&&(U=r.RGB5_A1)}return U!==r.R16F&&U!==r.R32F&&U!==r.RG16F&&U!==r.RG32F&&U!==r.RGBA16F&&U!==r.RGBA32F||e.get("EXT_color_buffer_float"),U}function y(R,E){let O;return R?E===null||E===qr||E===Bs?O=r.DEPTH24_STENCIL8:E===Kn?O=r.DEPTH32F_STENCIL8:E===Ha&&(O=r.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===qr||E===Bs?O=r.DEPTH_COMPONENT24:E===Kn?O=r.DEPTH_COMPONENT32F:E===Ha&&(O=r.DEPTH_COMPONENT16),O}function A(R,E){return m(R)===!0||R.isFramebufferTexture&&R.minFilter!==zn&&R.minFilter!==Yn?Math.log2(Math.max(E.width,E.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?E.mipmaps.length:1}function M(R){let E=R.target;E.removeEventListener("dispose",M),function(O){let N=n.get(O);if(N.__webglInit===void 0)return;let I=O.source,U=d.get(I);if(U){let S=U[N.__cacheKey];S.usedTimes--,S.usedTimes===0&&D(O),Object.keys(U).length===0&&d.delete(I)}n.remove(O)}(E),E.isVideoTexture&&h.delete(E)}function C(R){let E=R.target;E.removeEventListener("dispose",C),function(O){let N=n.get(O);if(O.depthTexture&&(O.depthTexture.dispose(),n.remove(O.depthTexture)),O.isWebGLCubeRenderTarget)for(let U=0;U<6;U++){if(Array.isArray(N.__webglFramebuffer[U]))for(let S=0;S<N.__webglFramebuffer[U].length;S++)r.deleteFramebuffer(N.__webglFramebuffer[U][S]);else r.deleteFramebuffer(N.__webglFramebuffer[U]);N.__webglDepthbuffer&&r.deleteRenderbuffer(N.__webglDepthbuffer[U])}else{if(Array.isArray(N.__webglFramebuffer))for(let U=0;U<N.__webglFramebuffer.length;U++)r.deleteFramebuffer(N.__webglFramebuffer[U]);else r.deleteFramebuffer(N.__webglFramebuffer);if(N.__webglDepthbuffer&&r.deleteRenderbuffer(N.__webglDepthbuffer),N.__webglMultisampledFramebuffer&&r.deleteFramebuffer(N.__webglMultisampledFramebuffer),N.__webglColorRenderbuffer)for(let U=0;U<N.__webglColorRenderbuffer.length;U++)N.__webglColorRenderbuffer[U]&&r.deleteRenderbuffer(N.__webglColorRenderbuffer[U]);N.__webglDepthRenderbuffer&&r.deleteRenderbuffer(N.__webglDepthRenderbuffer)}let I=O.textures;for(let U=0,S=I.length;U<S;U++){let L=n.get(I[U]);L.__webglTexture&&(r.deleteTexture(L.__webglTexture),a.memory.textures--),n.remove(I[U])}n.remove(O)}(E)}function D(R){let E=n.get(R);r.deleteTexture(E.__webglTexture);let O=R.source;delete d.get(O)[E.__cacheKey],a.memory.textures--}let k=0;function H(R,E){let O=n.get(R);if(R.isVideoTexture&&function(N){let I=a.render.frame;h.get(N)!==I&&(h.set(N,I),N.update())}(R),R.isRenderTargetTexture===!1&&R.version>0&&O.__version!==R.version){let N=R.image;if(N===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else{if(N.complete!==!1)return void V(O,R,E);console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete")}}t.bindTexture(r.TEXTURE_2D,O.__webglTexture,r.TEXTURE0+E)}let j={[gi]:r.REPEAT,[Xr]:r.CLAMP_TO_EDGE,[Ba]:r.MIRRORED_REPEAT},B={[zn]:r.NEAREST,[nd]:r.NEAREST_MIPMAP_NEAREST,[Is]:r.NEAREST_MIPMAP_LINEAR,[Yn]:r.LINEAR,[Na]:r.LINEAR_MIPMAP_NEAREST,[qi]:r.LINEAR_MIPMAP_LINEAR},K={[_0]:r.NEVER,[R0]:r.ALWAYS,[M0]:r.LESS,[w0]:r.LEQUAL,[S0]:r.EQUAL,[A0]:r.GEQUAL,[T0]:r.GREATER,[E0]:r.NOTEQUAL};function q(R,E){if(E.type!==Kn||e.has("OES_texture_float_linear")!==!1||E.magFilter!==Yn&&E.magFilter!==Na&&E.magFilter!==Is&&E.magFilter!==qi&&E.minFilter!==Yn&&E.minFilter!==Na&&E.minFilter!==Is&&E.minFilter!==qi||console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),r.texParameteri(R,r.TEXTURE_WRAP_S,j[E.wrapS]),r.texParameteri(R,r.TEXTURE_WRAP_T,j[E.wrapT]),R!==r.TEXTURE_3D&&R!==r.TEXTURE_2D_ARRAY||r.texParameteri(R,r.TEXTURE_WRAP_R,j[E.wrapR]),r.texParameteri(R,r.TEXTURE_MAG_FILTER,B[E.magFilter]),r.texParameteri(R,r.TEXTURE_MIN_FILTER,B[E.minFilter]),E.compareFunction&&(r.texParameteri(R,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(R,r.TEXTURE_COMPARE_FUNC,K[E.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===zn||E.minFilter!==Is&&E.minFilter!==qi||E.type===Kn&&e.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||n.get(E).__currentAnisotropy){let O=e.get("EXT_texture_filter_anisotropic");r.texParameterf(R,O.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,i.getMaxAnisotropy())),n.get(E).__currentAnisotropy=E.anisotropy}}}function ne(R,E){let O=!1;R.__webglInit===void 0&&(R.__webglInit=!0,E.addEventListener("dispose",M));let N=E.source,I=d.get(N);I===void 0&&(I={},d.set(N,I));let U=function(S){let L=[];return L.push(S.wrapS),L.push(S.wrapT),L.push(S.wrapR||0),L.push(S.magFilter),L.push(S.minFilter),L.push(S.anisotropy),L.push(S.internalFormat),L.push(S.format),L.push(S.type),L.push(S.generateMipmaps),L.push(S.premultiplyAlpha),L.push(S.flipY),L.push(S.unpackAlignment),L.push(S.colorSpace),L.join()}(E);if(U!==R.__cacheKey){I[U]===void 0&&(I[U]={texture:r.createTexture(),usedTimes:0},a.memory.textures++,O=!0),I[U].usedTimes++;let S=I[R.__cacheKey];S!==void 0&&(I[R.__cacheKey].usedTimes--,S.usedTimes===0&&D(E)),R.__cacheKey=U,R.__webglTexture=I[U].texture}return O}function V(R,E,O){let N=r.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(N=r.TEXTURE_2D_ARRAY),E.isData3DTexture&&(N=r.TEXTURE_3D);let I=ne(R,E),U=E.source;t.bindTexture(N,R.__webglTexture,r.TEXTURE0+O);let S=n.get(U);if(U.version!==S.__version||I===!0){t.activeTexture(r.TEXTURE0+O);let L=lt.getPrimaries(lt.workingColorSpace),z=E.colorSpace===Ps?null:lt.getPrimaries(E.colorSpace),$=E.colorSpace===Ps||L===z?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,E.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,E.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,$);let F=g(E.image,!1,i.maxTextureSize);F=Te(E,F);let ee=s.convert(E.format,E.colorSpace),re=s.convert(E.type),le,Ae=v(E.internalFormat,ee,re,E.colorSpace,E.isVideoTexture);q(N,E);let xe=E.mipmaps,Be=E.isVideoTexture!==!0,qe=S.__version===void 0||I===!0,$e=U.dataReady,tt=A(E,F);if(E.isDepthTexture)Ae=y(E.format===Hs,E.type),qe&&(Be?t.texStorage2D(r.TEXTURE_2D,1,Ae,F.width,F.height):t.texImage2D(r.TEXTURE_2D,0,Ae,F.width,F.height,0,ee,re,null));else if(E.isDataTexture)if(xe.length>0){Be&&qe&&t.texStorage2D(r.TEXTURE_2D,tt,Ae,xe[0].width,xe[0].height);for(let Ne=0,pt=xe.length;Ne<pt;Ne++)le=xe[Ne],Be?$e&&t.texSubImage2D(r.TEXTURE_2D,Ne,0,0,le.width,le.height,ee,re,le.data):t.texImage2D(r.TEXTURE_2D,Ne,Ae,le.width,le.height,0,ee,re,le.data);E.generateMipmaps=!1}else Be?(qe&&t.texStorage2D(r.TEXTURE_2D,tt,Ae,F.width,F.height),$e&&t.texSubImage2D(r.TEXTURE_2D,0,0,0,F.width,F.height,ee,re,F.data)):t.texImage2D(r.TEXTURE_2D,0,Ae,F.width,F.height,0,ee,re,F.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){Be&&qe&&t.texStorage3D(r.TEXTURE_2D_ARRAY,tt,Ae,xe[0].width,xe[0].height,F.depth);for(let Ne=0,pt=xe.length;Ne<pt;Ne++)if(le=xe[Ne],E.format!==Jn)if(ee!==null)if(Be){if($e)if(E.layerUpdates.size>0){let yt=yf(le.width,le.height,E.format,E.type);for(let Et of E.layerUpdates){let we=le.data.subarray(Et*yt/le.data.BYTES_PER_ELEMENT,(Et+1)*yt/le.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,Ne,0,0,Et,le.width,le.height,1,ee,we)}E.clearLayerUpdates()}else t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,Ne,0,0,0,le.width,le.height,F.depth,ee,le.data)}else t.compressedTexImage3D(r.TEXTURE_2D_ARRAY,Ne,Ae,le.width,le.height,F.depth,0,le.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Be?$e&&t.texSubImage3D(r.TEXTURE_2D_ARRAY,Ne,0,0,0,le.width,le.height,F.depth,ee,re,le.data):t.texImage3D(r.TEXTURE_2D_ARRAY,Ne,Ae,le.width,le.height,F.depth,0,ee,re,le.data)}else{Be&&qe&&t.texStorage2D(r.TEXTURE_2D,tt,Ae,xe[0].width,xe[0].height);for(let Ne=0,pt=xe.length;Ne<pt;Ne++)le=xe[Ne],E.format!==Jn?ee!==null?Be?$e&&t.compressedTexSubImage2D(r.TEXTURE_2D,Ne,0,0,le.width,le.height,ee,le.data):t.compressedTexImage2D(r.TEXTURE_2D,Ne,Ae,le.width,le.height,0,le.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Be?$e&&t.texSubImage2D(r.TEXTURE_2D,Ne,0,0,le.width,le.height,ee,re,le.data):t.texImage2D(r.TEXTURE_2D,Ne,Ae,le.width,le.height,0,ee,re,le.data)}else if(E.isDataArrayTexture)if(Be){if(qe&&t.texStorage3D(r.TEXTURE_2D_ARRAY,tt,Ae,F.width,F.height,F.depth),$e)if(E.layerUpdates.size>0){let Ne=yf(F.width,F.height,E.format,E.type);for(let pt of E.layerUpdates){let yt=F.data.subarray(pt*Ne/F.data.BYTES_PER_ELEMENT,(pt+1)*Ne/F.data.BYTES_PER_ELEMENT);t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,pt,F.width,F.height,1,ee,re,yt)}E.clearLayerUpdates()}else t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,F.width,F.height,F.depth,ee,re,F.data)}else t.texImage3D(r.TEXTURE_2D_ARRAY,0,Ae,F.width,F.height,F.depth,0,ee,re,F.data);else if(E.isData3DTexture)Be?(qe&&t.texStorage3D(r.TEXTURE_3D,tt,Ae,F.width,F.height,F.depth),$e&&t.texSubImage3D(r.TEXTURE_3D,0,0,0,0,F.width,F.height,F.depth,ee,re,F.data)):t.texImage3D(r.TEXTURE_3D,0,Ae,F.width,F.height,F.depth,0,ee,re,F.data);else if(E.isFramebufferTexture){if(qe)if(Be)t.texStorage2D(r.TEXTURE_2D,tt,Ae,F.width,F.height);else{let Ne=F.width,pt=F.height;for(let yt=0;yt<tt;yt++)t.texImage2D(r.TEXTURE_2D,yt,Ae,Ne,pt,0,ee,re,null),Ne>>=1,pt>>=1}}else if(xe.length>0){if(Be&&qe){let Ne=_e(xe[0]);t.texStorage2D(r.TEXTURE_2D,tt,Ae,Ne.width,Ne.height)}for(let Ne=0,pt=xe.length;Ne<pt;Ne++)le=xe[Ne],Be?$e&&t.texSubImage2D(r.TEXTURE_2D,Ne,0,0,ee,re,le):t.texImage2D(r.TEXTURE_2D,Ne,Ae,ee,re,le);E.generateMipmaps=!1}else if(Be){if(qe){let Ne=_e(F);t.texStorage2D(r.TEXTURE_2D,tt,Ae,Ne.width,Ne.height)}$e&&t.texSubImage2D(r.TEXTURE_2D,0,0,0,ee,re,F)}else t.texImage2D(r.TEXTURE_2D,0,Ae,ee,re,F);m(E)&&b(N),S.__version=U.version,E.onUpdate&&E.onUpdate(E)}R.__version=E.version}function Q(R,E,O,N,I,U){let S=s.convert(O.format,O.colorSpace),L=s.convert(O.type),z=v(O.internalFormat,S,L,O.colorSpace),$=n.get(E),F=n.get(O);if(F.__renderTarget=E,!$.__hasExternalTextures){let ee=Math.max(1,E.width>>U),re=Math.max(1,E.height>>U);I===r.TEXTURE_3D||I===r.TEXTURE_2D_ARRAY?t.texImage3D(I,U,z,ee,re,E.depth,0,S,L,null):t.texImage2D(I,U,z,ee,re,0,S,L,null)}t.bindFramebuffer(r.FRAMEBUFFER,R),be(E)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,N,I,F.__webglTexture,0,ue(E)):(I===r.TEXTURE_2D||I>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&I<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,N,I,F.__webglTexture,U),t.bindFramebuffer(r.FRAMEBUFFER,null)}function Z(R,E,O){if(r.bindRenderbuffer(r.RENDERBUFFER,R),E.depthBuffer){let N=E.depthTexture,I=N&&N.isDepthTexture?N.type:null,U=y(E.stencilBuffer,I),S=E.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,L=ue(E);be(E)?o.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,L,U,E.width,E.height):O?r.renderbufferStorageMultisample(r.RENDERBUFFER,L,U,E.width,E.height):r.renderbufferStorage(r.RENDERBUFFER,U,E.width,E.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,S,r.RENDERBUFFER,R)}else{let N=E.textures;for(let I=0;I<N.length;I++){let U=N[I],S=s.convert(U.format,U.colorSpace),L=s.convert(U.type),z=v(U.internalFormat,S,L,U.colorSpace),$=ue(E);O&&be(E)===!1?r.renderbufferStorageMultisample(r.RENDERBUFFER,$,z,E.width,E.height):be(E)?o.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,$,z,E.width,E.height):r.renderbufferStorage(r.RENDERBUFFER,z,E.width,E.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function ge(R){let E=n.get(R),O=R.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==R.depthTexture){let N=R.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),N){let I=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,N.removeEventListener("dispose",I)};N.addEventListener("dispose",I),E.__depthDisposeCallback=I}E.__boundDepthTexture=N}if(R.depthTexture&&!E.__autoAllocateDepthBuffer){if(O)throw new Error("target.depthTexture not supported in Cube render targets");(function(N,I){if(I&&I.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(r.FRAMEBUFFER,N),!I.depthTexture||!I.depthTexture.isDepthTexture)throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let U=n.get(I.depthTexture);U.__renderTarget=I,U.__webglTexture&&I.depthTexture.image.width===I.width&&I.depthTexture.image.height===I.height||(I.depthTexture.image.width=I.width,I.depthTexture.image.height=I.height,I.depthTexture.needsUpdate=!0),H(I.depthTexture,0);let S=U.__webglTexture,L=ue(I);if(I.depthTexture.format===Ga)be(I)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,S,0,L):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,S,0);else{if(I.depthTexture.format!==Hs)throw new Error("Unknown depthTexture format");be(I)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,S,0,L):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,S,0)}})(E.__webglFramebuffer,R)}else if(O){E.__webglDepthbuffer=[];for(let N=0;N<6;N++)if(t.bindFramebuffer(r.FRAMEBUFFER,E.__webglFramebuffer[N]),E.__webglDepthbuffer[N]===void 0)E.__webglDepthbuffer[N]=r.createRenderbuffer(),Z(E.__webglDepthbuffer[N],R,!1);else{let I=R.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,U=E.__webglDepthbuffer[N];r.bindRenderbuffer(r.RENDERBUFFER,U),r.framebufferRenderbuffer(r.FRAMEBUFFER,I,r.RENDERBUFFER,U)}}else if(t.bindFramebuffer(r.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=r.createRenderbuffer(),Z(E.__webglDepthbuffer,R,!1);else{let N=R.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,I=E.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,I),r.framebufferRenderbuffer(r.FRAMEBUFFER,N,r.RENDERBUFFER,I)}t.bindFramebuffer(r.FRAMEBUFFER,null)}let Ee=[],ae=[];function ue(R){return Math.min(i.maxSamples,R.samples)}function be(R){let E=n.get(R);return R.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function Te(R,E){let O=R.colorSpace,N=R.format,I=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||O!==Pn&&O!==Ps&&(lt.getTransfer(O)===xt?N===Jn&&I===wr||console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",O)),E}function _e(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=function(){let R=k;return R>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+i.maxTextures),k+=1,R},this.resetTextureUnits=function(){k=0},this.setTexture2D=H,this.setTexture2DArray=function(R,E){let O=n.get(R);R.version>0&&O.__version!==R.version?V(O,R,E):t.bindTexture(r.TEXTURE_2D_ARRAY,O.__webglTexture,r.TEXTURE0+E)},this.setTexture3D=function(R,E){let O=n.get(R);R.version>0&&O.__version!==R.version?V(O,R,E):t.bindTexture(r.TEXTURE_3D,O.__webglTexture,r.TEXTURE0+E)},this.setTextureCube=function(R,E){let O=n.get(R);R.version>0&&O.__version!==R.version?function(N,I,U){if(I.image.length!==6)return;let S=ne(N,I),L=I.source;t.bindTexture(r.TEXTURE_CUBE_MAP,N.__webglTexture,r.TEXTURE0+U);let z=n.get(L);if(L.version!==z.__version||S===!0){t.activeTexture(r.TEXTURE0+U);let $=lt.getPrimaries(lt.workingColorSpace),F=I.colorSpace===Ps?null:lt.getPrimaries(I.colorSpace),ee=I.colorSpace===Ps||$===F?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,I.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,I.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,ee);let re=I.isCompressedTexture||I.image[0].isCompressedTexture,le=I.image[0]&&I.image[0].isDataTexture,Ae=[];for(let we=0;we<6;we++)Ae[we]=re||le?le?I.image[we].image:I.image[we]:g(I.image[we],!0,i.maxCubemapSize),Ae[we]=Te(I,Ae[we]);let xe=Ae[0],Be=s.convert(I.format,I.colorSpace),qe=s.convert(I.type),$e=v(I.internalFormat,Be,qe,I.colorSpace),tt=I.isVideoTexture!==!0,Ne=z.__version===void 0||S===!0,pt=L.dataReady,yt,Et=A(I,xe);if(q(r.TEXTURE_CUBE_MAP,I),re){tt&&Ne&&t.texStorage2D(r.TEXTURE_CUBE_MAP,Et,$e,xe.width,xe.height);for(let we=0;we<6;we++){yt=Ae[we].mipmaps;for(let at=0;at<yt.length;at++){let _t=yt[at];I.format!==Jn?Be!==null?tt?pt&&t.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+we,at,0,0,_t.width,_t.height,Be,_t.data):t.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+we,at,$e,_t.width,_t.height,0,_t.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):tt?pt&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+we,at,0,0,_t.width,_t.height,Be,qe,_t.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+we,at,$e,_t.width,_t.height,0,Be,qe,_t.data)}}}else{if(yt=I.mipmaps,tt&&Ne){yt.length>0&&Et++;let we=_e(Ae[0]);t.texStorage2D(r.TEXTURE_CUBE_MAP,Et,$e,we.width,we.height)}for(let we=0;we<6;we++)if(le){tt?pt&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,0,0,Ae[we].width,Ae[we].height,Be,qe,Ae[we].data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,$e,Ae[we].width,Ae[we].height,0,Be,qe,Ae[we].data);for(let at=0;at<yt.length;at++){let _t=yt[at].image[we].image;tt?pt&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+we,at+1,0,0,_t.width,_t.height,Be,qe,_t.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+we,at+1,$e,_t.width,_t.height,0,Be,qe,_t.data)}}else{tt?pt&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,0,0,Be,qe,Ae[we]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,$e,Be,qe,Ae[we]);for(let at=0;at<yt.length;at++){let _t=yt[at];tt?pt&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+we,at+1,0,0,Be,qe,_t.image[we]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+we,at+1,$e,Be,qe,_t.image[we])}}}m(I)&&b(r.TEXTURE_CUBE_MAP),z.__version=L.version,I.onUpdate&&I.onUpdate(I)}N.__version=I.version}(O,R,E):t.bindTexture(r.TEXTURE_CUBE_MAP,O.__webglTexture,r.TEXTURE0+E)},this.rebindTextures=function(R,E,O){let N=n.get(R);E!==void 0&&Q(N.__webglFramebuffer,R,R.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),O!==void 0&&ge(R)},this.setupRenderTarget=function(R){let E=R.texture,O=n.get(R),N=n.get(E);R.addEventListener("dispose",C);let I=R.textures,U=R.isWebGLCubeRenderTarget===!0,S=I.length>1;if(S||(N.__webglTexture===void 0&&(N.__webglTexture=r.createTexture()),N.__version=E.version,a.memory.textures++),U){O.__webglFramebuffer=[];for(let L=0;L<6;L++)if(E.mipmaps&&E.mipmaps.length>0){O.__webglFramebuffer[L]=[];for(let z=0;z<E.mipmaps.length;z++)O.__webglFramebuffer[L][z]=r.createFramebuffer()}else O.__webglFramebuffer[L]=r.createFramebuffer()}else{if(E.mipmaps&&E.mipmaps.length>0){O.__webglFramebuffer=[];for(let L=0;L<E.mipmaps.length;L++)O.__webglFramebuffer[L]=r.createFramebuffer()}else O.__webglFramebuffer=r.createFramebuffer();if(S)for(let L=0,z=I.length;L<z;L++){let $=n.get(I[L]);$.__webglTexture===void 0&&($.__webglTexture=r.createTexture(),a.memory.textures++)}if(R.samples>0&&be(R)===!1){O.__webglMultisampledFramebuffer=r.createFramebuffer(),O.__webglColorRenderbuffer=[],t.bindFramebuffer(r.FRAMEBUFFER,O.__webglMultisampledFramebuffer);for(let L=0;L<I.length;L++){let z=I[L];O.__webglColorRenderbuffer[L]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,O.__webglColorRenderbuffer[L]);let $=s.convert(z.format,z.colorSpace),F=s.convert(z.type),ee=v(z.internalFormat,$,F,z.colorSpace,R.isXRRenderTarget===!0),re=ue(R);r.renderbufferStorageMultisample(r.RENDERBUFFER,re,ee,R.width,R.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+L,r.RENDERBUFFER,O.__webglColorRenderbuffer[L])}r.bindRenderbuffer(r.RENDERBUFFER,null),R.depthBuffer&&(O.__webglDepthRenderbuffer=r.createRenderbuffer(),Z(O.__webglDepthRenderbuffer,R,!0)),t.bindFramebuffer(r.FRAMEBUFFER,null)}}if(U){t.bindTexture(r.TEXTURE_CUBE_MAP,N.__webglTexture),q(r.TEXTURE_CUBE_MAP,E);for(let L=0;L<6;L++)if(E.mipmaps&&E.mipmaps.length>0)for(let z=0;z<E.mipmaps.length;z++)Q(O.__webglFramebuffer[L][z],R,E,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+L,z);else Q(O.__webglFramebuffer[L],R,E,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+L,0);m(E)&&b(r.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(S){for(let L=0,z=I.length;L<z;L++){let $=I[L],F=n.get($);t.bindTexture(r.TEXTURE_2D,F.__webglTexture),q(r.TEXTURE_2D,$),Q(O.__webglFramebuffer,R,$,r.COLOR_ATTACHMENT0+L,r.TEXTURE_2D,0),m($)&&b(r.TEXTURE_2D)}t.unbindTexture()}else{let L=r.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(L=R.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),t.bindTexture(L,N.__webglTexture),q(L,E),E.mipmaps&&E.mipmaps.length>0)for(let z=0;z<E.mipmaps.length;z++)Q(O.__webglFramebuffer[z],R,E,r.COLOR_ATTACHMENT0,L,z);else Q(O.__webglFramebuffer,R,E,r.COLOR_ATTACHMENT0,L,0);m(E)&&b(L),t.unbindTexture()}R.depthBuffer&&ge(R)},this.updateRenderTargetMipmap=function(R){let E=R.textures;for(let O=0,N=E.length;O<N;O++){let I=E[O];if(m(I)){let U=x(R),S=n.get(I).__webglTexture;t.bindTexture(U,S),b(U),t.unbindTexture()}}},this.updateMultisampleRenderTarget=function(R){if(R.samples>0){if(be(R)===!1){let E=R.textures,O=R.width,N=R.height,I=r.COLOR_BUFFER_BIT,U=R.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,S=n.get(R),L=E.length>1;if(L)for(let z=0;z<E.length;z++)t.bindFramebuffer(r.FRAMEBUFFER,S.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+z,r.RENDERBUFFER,null),t.bindFramebuffer(r.FRAMEBUFFER,S.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+z,r.TEXTURE_2D,null,0);t.bindFramebuffer(r.READ_FRAMEBUFFER,S.__webglMultisampledFramebuffer),t.bindFramebuffer(r.DRAW_FRAMEBUFFER,S.__webglFramebuffer);for(let z=0;z<E.length;z++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(I|=r.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(I|=r.STENCIL_BUFFER_BIT)),L){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,S.__webglColorRenderbuffer[z]);let $=n.get(E[z]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,$,0)}r.blitFramebuffer(0,0,O,N,0,0,O,N,I,r.NEAREST),l===!0&&(Ee.length=0,ae.length=0,Ee.push(r.COLOR_ATTACHMENT0+z),R.depthBuffer&&R.resolveDepthBuffer===!1&&(Ee.push(U),ae.push(U),r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,ae)),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,Ee))}if(t.bindFramebuffer(r.READ_FRAMEBUFFER,null),t.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),L)for(let z=0;z<E.length;z++){t.bindFramebuffer(r.FRAMEBUFFER,S.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+z,r.RENDERBUFFER,S.__webglColorRenderbuffer[z]);let $=n.get(E[z]).__webglTexture;t.bindFramebuffer(r.FRAMEBUFFER,S.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+z,r.TEXTURE_2D,$,0)}t.bindFramebuffer(r.DRAW_FRAMEBUFFER,S.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.resolveDepthBuffer===!1&&l){let E=R.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[E])}}},this.setupDepthRenderbuffer=ge,this.setupFrameBufferTexture=Q,this.useMultisampledRTT=be}function fx(r,e){return{convert:function(t,n=""){let i,s=lt.getTransfer(n);if(t===wr)return r.UNSIGNED_BYTE;if(t===rd)return r.UNSIGNED_SHORT_4_4_4_4;if(t===sd)return r.UNSIGNED_SHORT_5_5_5_1;if(t===am)return r.UNSIGNED_INT_5_9_9_9_REV;if(t===rm)return r.BYTE;if(t===sm)return r.SHORT;if(t===Ha)return r.UNSIGNED_SHORT;if(t===id)return r.INT;if(t===qr)return r.UNSIGNED_INT;if(t===Kn)return r.FLOAT;if(t===bi)return r.HALF_FLOAT;if(t===om)return r.ALPHA;if(t===lm)return r.RGB;if(t===Jn)return r.RGBA;if(t===cm)return r.LUMINANCE;if(t===hm)return r.LUMINANCE_ALPHA;if(t===Ga)return r.DEPTH_COMPONENT;if(t===Hs)return r.DEPTH_STENCIL;if(t===ad)return r.RED;if(t===od)return r.RED_INTEGER;if(t===um)return r.RG;if(t===ld)return r.RG_INTEGER;if(t===cd)return r.RGBA_INTEGER;if(t===sl||t===al||t===ol||t===ll)if(s===xt){if(i=e.get("WEBGL_compressed_texture_s3tc_srgb"),i===null)return null;if(t===sl)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(t===al)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(t===ol)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(t===ll)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else{if(i=e.get("WEBGL_compressed_texture_s3tc"),i===null)return null;if(t===sl)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(t===al)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(t===ol)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(t===ll)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}if(t===Oh||t===Fh||t===zh||t===Bh){if(i=e.get("WEBGL_compressed_texture_pvrtc"),i===null)return null;if(t===Oh)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(t===Fh)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(t===zh)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(t===Bh)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}if(t===Hh||t===Gh||t===Vh){if(i=e.get("WEBGL_compressed_texture_etc"),i===null)return null;if(t===Hh||t===Gh)return s===xt?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(t===Vh)return s===xt?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC}if(t===Wh||t===jh||t===Xh||t===qh||t===Yh||t===Kh||t===Jh||t===Zh||t===Qh||t===$h||t===eu||t===tu||t===nu||t===iu){if(i=e.get("WEBGL_compressed_texture_astc"),i===null)return null;if(t===Wh)return s===xt?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(t===jh)return s===xt?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(t===Xh)return s===xt?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(t===qh)return s===xt?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(t===Yh)return s===xt?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(t===Kh)return s===xt?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(t===Jh)return s===xt?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(t===Zh)return s===xt?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(t===Qh)return s===xt?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(t===$h)return s===xt?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(t===eu)return s===xt?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(t===tu)return s===xt?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(t===nu)return s===xt?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(t===iu)return s===xt?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}if(t===cl||t===ru||t===su){if(i=e.get("EXT_texture_compression_bptc"),i===null)return null;if(t===cl)return s===xt?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(t===ru)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(t===su)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}if(t===dm||t===au||t===ou||t===lu){if(i=e.get("EXT_texture_compression_rgtc"),i===null)return null;if(t===cl)return i.COMPRESSED_RED_RGTC1_EXT;if(t===au)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(t===ou)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(t===lu)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}return t===Bs?r.UNSIGNED_INT_24_8:r[t]!==void 0?r[t]:null}}}var wu=class extends an{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},ft=class extends Ft{constructor(){super(),this.isGroup=!0,this.type="Group"}},mx={type:"move"},Oa=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ft,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ft,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new w,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new w),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ft,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new w,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new w),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,s=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let g of e.hand.values()){let m=t.getJointPose(g,n),b=this._getHandJoint(c,g);m!==null&&(b.matrix.fromArray(m.transform.matrix),b.matrix.decompose(b.position,b.rotation,b.scale),b.matrixWorldNeedsUpdate=!0,b.jointRadius=m.radius),b.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),p=.02,f=.005;c.inputState.pinching&&d>p+f?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=p-f&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&s!==null&&(i=s),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(mx)))}return o!==null&&(o.visible=i!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new ft;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Tu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){let i=new mn;e.properties.get(i).__webglTexture=t.texture,t.depthNear==n.depthNear&&t.depthFar==n.depthFar||(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Yt({vertexShader:`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,fragmentShader:`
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

}`,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new De(new Ai(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Eu=class extends Ki{constructor(e,t){super();let n=this,i=null,s=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,p=null,f=null,g=new Tu,m=t.getContextAttributes(),b=null,x=null,v=[],y=[],A=new se,M=null,C=new an;C.viewport=new mt;let D=new an;D.viewport=new mt;let k=[C,D],H=new wu,j=null,B=null;function K(ae){let ue=y.indexOf(ae.inputSource);if(ue===-1)return;let be=v[ue];be!==void 0&&(be.update(ae.inputSource,ae.frame,c||a),be.dispatchEvent({type:ae.type,data:ae.inputSource}))}function q(){i.removeEventListener("select",K),i.removeEventListener("selectstart",K),i.removeEventListener("selectend",K),i.removeEventListener("squeeze",K),i.removeEventListener("squeezestart",K),i.removeEventListener("squeezeend",K),i.removeEventListener("end",q),i.removeEventListener("inputsourceschange",ne);for(let ae=0;ae<v.length;ae++){let ue=y[ae];ue!==null&&(y[ae]=null,v[ae].disconnect(ue))}j=null,B=null,g.reset(),e.setRenderTarget(b),p=null,d=null,u=null,i=null,x=null,Ee.stop(),n.isPresenting=!1,e.setPixelRatio(M),e.setSize(A.width,A.height,!1),n.dispatchEvent({type:"sessionend"})}function ne(ae){for(let ue=0;ue<ae.removed.length;ue++){let be=ae.removed[ue],Te=y.indexOf(be);Te>=0&&(y[Te]=null,v[Te].disconnect(be))}for(let ue=0;ue<ae.added.length;ue++){let be=ae.added[ue],Te=y.indexOf(be);if(Te===-1){for(let R=0;R<v.length;R++){if(R>=y.length){y.push(be),Te=R;break}if(y[R]===null){y[R]=be,Te=R;break}}if(Te===-1)break}let _e=v[Te];_e&&_e.connect(be)}}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ae){let ue=v[ae];return ue===void 0&&(ue=new Oa,v[ae]=ue),ue.getTargetRaySpace()},this.getControllerGrip=function(ae){let ue=v[ae];return ue===void 0&&(ue=new Oa,v[ae]=ue),ue.getGripSpace()},this.getHand=function(ae){let ue=v[ae];return ue===void 0&&(ue=new Oa,v[ae]=ue),ue.getHandSpace()},this.setFramebufferScaleFactor=function(ae){s=ae,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ae){o=ae,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(ae){c=ae},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return u},this.getFrame=function(){return f},this.getSession=function(){return i},this.setSession=async function(ae){if(i=ae,i!==null){if(b=e.getRenderTarget(),i.addEventListener("select",K),i.addEventListener("selectstart",K),i.addEventListener("selectend",K),i.addEventListener("squeeze",K),i.addEventListener("squeezestart",K),i.addEventListener("squeezeend",K),i.addEventListener("end",q),i.addEventListener("inputsourceschange",ne),m.xrCompatible!==!0&&await t.makeXRCompatible(),M=e.getPixelRatio(),e.getSize(A),i.renderState.layers===void 0){let ue={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:s};p=new XRWebGLLayer(i,t,ue),i.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),x=new Sn(p.framebufferWidth,p.framebufferHeight,{format:Jn,type:wr,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil})}else{let ue=null,be=null,Te=null;m.depth&&(Te=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ue=m.stencil?Hs:Ga,be=m.stencil?Bs:qr);let _e={colorFormat:t.RGBA8,depthFormat:Te,scaleFactor:s};u=new XRWebGLBinding(i,t),d=u.createProjectionLayer(_e),i.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),x=new Sn(d.textureWidth,d.textureHeight,{format:Jn,type:wr,depthTexture:new bl(d.textureWidth,d.textureHeight,be,void 0,void 0,void 0,void 0,void 0,void 0,ue),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await i.requestReferenceSpace(o),Ee.setContext(i),Ee.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};let V=new w,Q=new w;function Z(ae,ue){ue===null?ae.matrixWorld.copy(ae.matrix):ae.matrixWorld.multiplyMatrices(ue.matrixWorld,ae.matrix),ae.matrixWorldInverse.copy(ae.matrixWorld).invert()}this.updateCamera=function(ae){if(i===null)return;let ue=ae.near,be=ae.far;g.texture!==null&&(g.depthNear>0&&(ue=g.depthNear),g.depthFar>0&&(be=g.depthFar)),H.near=D.near=C.near=ue,H.far=D.far=C.far=be,j===H.near&&B===H.far||(i.updateRenderState({depthNear:H.near,depthFar:H.far}),j=H.near,B=H.far),C.layers.mask=2|ae.layers.mask,D.layers.mask=4|ae.layers.mask,H.layers.mask=C.layers.mask|D.layers.mask;let Te=ae.parent,_e=H.cameras;Z(H,Te);for(let R=0;R<_e.length;R++)Z(_e[R],Te);_e.length===2?function(R,E,O){V.setFromMatrixPosition(E.matrixWorld),Q.setFromMatrixPosition(O.matrixWorld);let N=V.distanceTo(Q),I=E.projectionMatrix.elements,U=O.projectionMatrix.elements,S=I[14]/(I[10]-1),L=I[14]/(I[10]+1),z=(I[9]+1)/I[5],$=(I[9]-1)/I[5],F=(I[8]-1)/I[0],ee=(U[8]+1)/U[0],re=S*F,le=S*ee,Ae=N/(-F+ee),xe=Ae*-F;if(E.matrixWorld.decompose(R.position,R.quaternion,R.scale),R.translateX(xe),R.translateZ(Ae),R.matrixWorld.compose(R.position,R.quaternion,R.scale),R.matrixWorldInverse.copy(R.matrixWorld).invert(),I[10]===-1)R.projectionMatrix.copy(E.projectionMatrix),R.projectionMatrixInverse.copy(E.projectionMatrixInverse);else{let Be=S+Ae,qe=L+Ae,$e=re-xe,tt=le+(N-xe),Ne=z*L/qe*Be,pt=$*L/qe*Be;R.projectionMatrix.makePerspective($e,tt,Ne,pt,Be,qe),R.projectionMatrixInverse.copy(R.projectionMatrix).invert()}}(H,C,D):H.projectionMatrix.copy(C.projectionMatrix),function(R,E,O){O===null?R.matrix.copy(E.matrixWorld):(R.matrix.copy(O.matrixWorld),R.matrix.invert(),R.matrix.multiply(E.matrixWorld)),R.matrix.decompose(R.position,R.quaternion,R.scale),R.updateMatrixWorld(!0),R.projectionMatrix.copy(E.projectionMatrix),R.projectionMatrixInverse.copy(E.projectionMatrixInverse),R.isPerspectiveCamera&&(R.fov=2*js*Math.atan(1/R.projectionMatrix.elements[5]),R.zoom=1)}(ae,H,Te)},this.getCamera=function(){return H},this.getFoveation=function(){if(d!==null||p!==null)return l},this.setFoveation=function(ae){l=ae,d!==null&&(d.fixedFoveation=ae),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=ae)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(H)};let ge=null,Ee=new xm;Ee.setAnimationLoop(function(ae,ue){if(h=ue.getViewerPose(c||a),f=ue,h!==null){let be=h.views;p!==null&&(e.setRenderTargetFramebuffer(x,p.framebuffer),e.setRenderTarget(x));let Te=!1;be.length!==H.cameras.length&&(H.cameras.length=0,Te=!0);for(let R=0;R<be.length;R++){let E=be[R],O=null;if(p!==null)O=p.getViewport(E);else{let I=u.getViewSubImage(d,E);O=I.viewport,R===0&&(e.setRenderTargetTextures(x,I.colorTexture,d.ignoreDepthValues?void 0:I.depthStencilTexture),e.setRenderTarget(x))}let N=k[R];N===void 0&&(N=new an,N.layers.enable(R),N.viewport=new mt,k[R]=N),N.matrix.fromArray(E.transform.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale),N.projectionMatrix.fromArray(E.projectionMatrix),N.projectionMatrixInverse.copy(N.projectionMatrix).invert(),N.viewport.set(O.x,O.y,O.width,O.height),R===0&&(H.matrix.copy(N.matrix),H.matrix.decompose(H.position,H.quaternion,H.scale)),Te===!0&&H.cameras.push(N)}let _e=i.enabledFeatures;if(_e&&_e.includes("depth-sensing")){let R=u.getDepthInformation(be[0]);R&&R.isValid&&R.texture&&g.init(e,R,i.renderState)}}for(let be=0;be<v.length;be++){let Te=y[be],_e=v[be];Te!==null&&_e!==void 0&&_e.update(Te,ue,c||a)}ge&&ge(ae,ue),ue.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ue}),f=null}),this.setAnimationLoop=function(ae){ge=ae},this.dispose=function(){}}},Vr=new ii,gx=new Fe;function bx(r,e){function t(i,s){i.matrixAutoUpdate===!0&&i.updateMatrix(),s.value.copy(i.matrix)}function n(i,s){i.opacity.value=s.opacity,s.color&&i.diffuse.value.copy(s.color),s.emissive&&i.emissive.value.copy(s.emissive).multiplyScalar(s.emissiveIntensity),s.map&&(i.map.value=s.map,t(s.map,i.mapTransform)),s.alphaMap&&(i.alphaMap.value=s.alphaMap,t(s.alphaMap,i.alphaMapTransform)),s.bumpMap&&(i.bumpMap.value=s.bumpMap,t(s.bumpMap,i.bumpMapTransform),i.bumpScale.value=s.bumpScale,s.side===1&&(i.bumpScale.value*=-1)),s.normalMap&&(i.normalMap.value=s.normalMap,t(s.normalMap,i.normalMapTransform),i.normalScale.value.copy(s.normalScale),s.side===1&&i.normalScale.value.negate()),s.displacementMap&&(i.displacementMap.value=s.displacementMap,t(s.displacementMap,i.displacementMapTransform),i.displacementScale.value=s.displacementScale,i.displacementBias.value=s.displacementBias),s.emissiveMap&&(i.emissiveMap.value=s.emissiveMap,t(s.emissiveMap,i.emissiveMapTransform)),s.specularMap&&(i.specularMap.value=s.specularMap,t(s.specularMap,i.specularMapTransform)),s.alphaTest>0&&(i.alphaTest.value=s.alphaTest);let a=e.get(s),o=a.envMap,l=a.envMapRotation;o&&(i.envMap.value=o,Vr.copy(l),Vr.x*=-1,Vr.y*=-1,Vr.z*=-1,o.isCubeTexture&&o.isRenderTargetTexture===!1&&(Vr.y*=-1,Vr.z*=-1),i.envMapRotation.value.setFromMatrix4(gx.makeRotationFromEuler(Vr)),i.flipEnvMap.value=o.isCubeTexture&&o.isRenderTargetTexture===!1?-1:1,i.reflectivity.value=s.reflectivity,i.ior.value=s.ior,i.refractionRatio.value=s.refractionRatio),s.lightMap&&(i.lightMap.value=s.lightMap,i.lightMapIntensity.value=s.lightMapIntensity,t(s.lightMap,i.lightMapTransform)),s.aoMap&&(i.aoMap.value=s.aoMap,i.aoMapIntensity.value=s.aoMapIntensity,t(s.aoMap,i.aoMapTransform))}return{refreshFogUniforms:function(i,s){s.color.getRGB(i.fogColor.value,bm(r)),s.isFog?(i.fogNear.value=s.near,i.fogFar.value=s.far):s.isFogExp2&&(i.fogDensity.value=s.density)},refreshMaterialUniforms:function(i,s,a,o,l){s.isMeshBasicMaterial||s.isMeshLambertMaterial?n(i,s):s.isMeshToonMaterial?(n(i,s),function(c,h){h.gradientMap&&(c.gradientMap.value=h.gradientMap)}(i,s)):s.isMeshPhongMaterial?(n(i,s),function(c,h){c.specular.value.copy(h.specular),c.shininess.value=Math.max(h.shininess,1e-4)}(i,s)):s.isMeshStandardMaterial?(n(i,s),function(c,h){c.metalness.value=h.metalness,h.metalnessMap&&(c.metalnessMap.value=h.metalnessMap,t(h.metalnessMap,c.metalnessMapTransform)),c.roughness.value=h.roughness,h.roughnessMap&&(c.roughnessMap.value=h.roughnessMap,t(h.roughnessMap,c.roughnessMapTransform)),h.envMap&&(c.envMapIntensity.value=h.envMapIntensity)}(i,s),s.isMeshPhysicalMaterial&&function(c,h,u){c.ior.value=h.ior,h.sheen>0&&(c.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),c.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(c.sheenColorMap.value=h.sheenColorMap,t(h.sheenColorMap,c.sheenColorMapTransform)),h.sheenRoughnessMap&&(c.sheenRoughnessMap.value=h.sheenRoughnessMap,t(h.sheenRoughnessMap,c.sheenRoughnessMapTransform))),h.clearcoat>0&&(c.clearcoat.value=h.clearcoat,c.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(c.clearcoatMap.value=h.clearcoatMap,t(h.clearcoatMap,c.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(c.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,t(h.clearcoatRoughnessMap,c.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(c.clearcoatNormalMap.value=h.clearcoatNormalMap,t(h.clearcoatNormalMap,c.clearcoatNormalMapTransform),c.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===1&&c.clearcoatNormalScale.value.negate())),h.dispersion>0&&(c.dispersion.value=h.dispersion),h.iridescence>0&&(c.iridescence.value=h.iridescence,c.iridescenceIOR.value=h.iridescenceIOR,c.iridescenceThicknessMinimum.value=h.iridescenceThicknessRange[0],c.iridescenceThicknessMaximum.value=h.iridescenceThicknessRange[1],h.iridescenceMap&&(c.iridescenceMap.value=h.iridescenceMap,t(h.iridescenceMap,c.iridescenceMapTransform)),h.iridescenceThicknessMap&&(c.iridescenceThicknessMap.value=h.iridescenceThicknessMap,t(h.iridescenceThicknessMap,c.iridescenceThicknessMapTransform))),h.transmission>0&&(c.transmission.value=h.transmission,c.transmissionSamplerMap.value=u.texture,c.transmissionSamplerSize.value.set(u.width,u.height),h.transmissionMap&&(c.transmissionMap.value=h.transmissionMap,t(h.transmissionMap,c.transmissionMapTransform)),c.thickness.value=h.thickness,h.thicknessMap&&(c.thicknessMap.value=h.thicknessMap,t(h.thicknessMap,c.thicknessMapTransform)),c.attenuationDistance.value=h.attenuationDistance,c.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(c.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(c.anisotropyMap.value=h.anisotropyMap,t(h.anisotropyMap,c.anisotropyMapTransform))),c.specularIntensity.value=h.specularIntensity,c.specularColor.value.copy(h.specularColor),h.specularColorMap&&(c.specularColorMap.value=h.specularColorMap,t(h.specularColorMap,c.specularColorMapTransform)),h.specularIntensityMap&&(c.specularIntensityMap.value=h.specularIntensityMap,t(h.specularIntensityMap,c.specularIntensityMapTransform))}(i,s,l)):s.isMeshMatcapMaterial?(n(i,s),function(c,h){h.matcap&&(c.matcap.value=h.matcap)}(i,s)):s.isMeshDepthMaterial?n(i,s):s.isMeshDistanceMaterial?(n(i,s),function(c,h){let u=e.get(h).light;c.referencePosition.value.setFromMatrixPosition(u.matrixWorld),c.nearDistance.value=u.shadow.camera.near,c.farDistance.value=u.shadow.camera.far}(i,s)):s.isMeshNormalMaterial?n(i,s):s.isLineBasicMaterial?(function(c,h){c.diffuse.value.copy(h.color),c.opacity.value=h.opacity,h.map&&(c.map.value=h.map,t(h.map,c.mapTransform))}(i,s),s.isLineDashedMaterial&&function(c,h){c.dashSize.value=h.dashSize,c.totalSize.value=h.dashSize+h.gapSize,c.scale.value=h.scale}(i,s)):s.isPointsMaterial?function(c,h,u,d){c.diffuse.value.copy(h.color),c.opacity.value=h.opacity,c.size.value=h.size*u,c.scale.value=.5*d,h.map&&(c.map.value=h.map,t(h.map,c.uvTransform)),h.alphaMap&&(c.alphaMap.value=h.alphaMap,t(h.alphaMap,c.alphaMapTransform)),h.alphaTest>0&&(c.alphaTest.value=h.alphaTest)}(i,s,a,o):s.isSpriteMaterial?function(c,h){c.diffuse.value.copy(h.color),c.opacity.value=h.opacity,c.rotation.value=h.rotation,h.map&&(c.map.value=h.map,t(h.map,c.mapTransform)),h.alphaMap&&(c.alphaMap.value=h.alphaMap,t(h.alphaMap,c.alphaMapTransform)),h.alphaTest>0&&(c.alphaTest.value=h.alphaTest)}(i,s):s.isShadowMaterial?(i.color.value.copy(s.color),i.opacity.value=s.opacity):s.isShaderMaterial&&(s.uniformsNeedUpdate=!1)}}}function xx(r,e,t,n){let i={},s={},a=[],o=r.getParameter(r.MAX_UNIFORM_BUFFER_BINDINGS);function l(u,d,p,f){let g=u.value,m=d+"_"+p;if(f[m]===void 0)return f[m]=typeof g=="number"||typeof g=="boolean"?g:g.clone(),!0;{let b=f[m];if(typeof g=="number"||typeof g=="boolean"){if(b!==g)return f[m]=g,!0}else if(b.equals(g)===!1)return b.copy(g),!0}return!1}function c(u){let d={boundary:0,storage:0};return typeof u=="number"||typeof u=="boolean"?(d.boundary=4,d.storage=4):u.isVector2?(d.boundary=8,d.storage=8):u.isVector3||u.isColor?(d.boundary=16,d.storage=12):u.isVector4?(d.boundary=16,d.storage=16):u.isMatrix3?(d.boundary=48,d.storage=48):u.isMatrix4?(d.boundary=64,d.storage=64):u.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",u),d}function h(u){let d=u.target;d.removeEventListener("dispose",h);let p=a.indexOf(d.__bindingPointIndex);a.splice(p,1),r.deleteBuffer(i[d.id]),delete i[d.id],delete s[d.id]}return{bind:function(u,d){let p=d.program;n.uniformBlockBinding(u,p)},update:function(u,d){let p=i[u.id];p===void 0&&(function(m){let b=m.uniforms,x=0,v=16;for(let A=0,M=b.length;A<M;A++){let C=Array.isArray(b[A])?b[A]:[b[A]];for(let D=0,k=C.length;D<k;D++){let H=C[D],j=Array.isArray(H.value)?H.value:[H.value];for(let B=0,K=j.length;B<K;B++){let q=c(j[B]),ne=x%v,V=ne%q.boundary,Q=ne+V;x+=V,Q!==0&&v-Q<q.storage&&(x+=v-Q),H.__data=new Float32Array(q.storage/Float32Array.BYTES_PER_ELEMENT),H.__offset=x,x+=q.storage}}}let y=x%v;y>0&&(x+=v-y),m.__size=x,m.__cache={}}(u),p=function(m){let b=function(){for(let A=0;A<o;A++)if(a.indexOf(A)===-1)return a.push(A),A;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}();m.__bindingPointIndex=b;let x=r.createBuffer(),v=m.__size,y=m.usage;return r.bindBuffer(r.UNIFORM_BUFFER,x),r.bufferData(r.UNIFORM_BUFFER,v,y),r.bindBuffer(r.UNIFORM_BUFFER,null),r.bindBufferBase(r.UNIFORM_BUFFER,b,x),x}(u),i[u.id]=p,u.addEventListener("dispose",h));let f=d.program;n.updateUBOMapping(u,f);let g=e.render.frame;s[u.id]!==g&&(function(m){let b=i[m.id],x=m.uniforms,v=m.__cache;r.bindBuffer(r.UNIFORM_BUFFER,b);for(let y=0,A=x.length;y<A;y++){let M=Array.isArray(x[y])?x[y]:[x[y]];for(let C=0,D=M.length;C<D;C++){let k=M[C];if(l(k,y,C,v)===!0){let H=k.__offset,j=Array.isArray(k.value)?k.value:[k.value],B=0;for(let K=0;K<j.length;K++){let q=j[K],ne=c(q);typeof q=="number"||typeof q=="boolean"?(k.__data[0]=q,r.bufferSubData(r.UNIFORM_BUFFER,H+B,k.__data)):q.isMatrix3?(k.__data[0]=q.elements[0],k.__data[1]=q.elements[1],k.__data[2]=q.elements[2],k.__data[3]=0,k.__data[4]=q.elements[3],k.__data[5]=q.elements[4],k.__data[6]=q.elements[5],k.__data[7]=0,k.__data[8]=q.elements[6],k.__data[9]=q.elements[7],k.__data[10]=q.elements[8],k.__data[11]=0):(q.toArray(k.__data,B),B+=ne.storage/Float32Array.BYTES_PER_ELEMENT)}r.bufferSubData(r.UNIFORM_BUFFER,H,k.__data)}}}r.bindBuffer(r.UNIFORM_BUFFER,null)}(u),s[u.id]=g)},dispose:function(){for(let u in i)r.deleteBuffer(i[u]);a=[],i={},s={}}}}var xl=class{constructor(e={}){let{canvas:t=C0(),context:n=null,depth:i=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=e,p;if(this.isWebGLRenderer=!0,n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let f=new Uint32Array(4),g=new Int32Array(4),m=null,b=null,x=[],v=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Bt,this.toneMapping=0,this.toneMappingExposure=1;let y=this,A=!1,M=0,C=0,D=null,k=-1,H=null,j=new mt,B=new mt,K=null,q=new Re(0),ne=0,V=t.width,Q=t.height,Z=1,ge=null,Ee=null,ae=new mt(0,0,V,Q),ue=new mt(0,0,V,Q),be=!1,Te=new qs,_e=!1,R=!1,E=new Fe,O=new Fe,N=new w,I=new mt,U={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},S=!1;function L(){return D===null?Z:1}let z,$,F,ee,re,le,Ae,xe,Be,qe,$e,tt,Ne,pt,yt,Et,we,at,_t,wi,Oi,Ln,jn,Fi,X=n;function fe(T,W){return t.getContext(T,W)}try{let T={alpha:!0,depth:i,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Lh}`),t.addEventListener("webglcontextlost",pe,!1),t.addEventListener("webglcontextrestored",Ce,!1),t.addEventListener("webglcontextcreationerror",ke,!1),X===null){let W="webgl2";if(X=fe(W,T),X===null)throw fe(W)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(T){throw console.error("THREE.WebGLRenderer: "+T.message),T}function Me(){z=new $0(X),z.init(),Ln=new fx(X,z),$=new K0(X,z,e,Ln),F=new dx(X,z),$.reverseDepthBuffer&&d&&F.buffers.depth.setReversed(!0),ee=new nb(X),re=new nx,le=new px(X,z,F,re,$,Ln,ee),Ae=new Z0(y),xe=new Q0(y),Be=new W0(X),jn=new q0(X,Be),qe=new eb(X,Be,ee,jn),$e=new rb(X,qe,Be,ee),_t=new ib(X,$,le),Et=new J0(re),tt=new tx(y,Ae,xe,z,$,jn,Et),Ne=new bx(y,re),pt=new rx,yt=new cx(z),at=new X0(y,Ae,xe,F,$e,p,l),we=new hx(y,$e,$),Fi=new xx(X,ee,$,F),wi=new Y0(X,z,ee),Oi=new tb(X,z,ee),ee.programs=tt.programs,y.capabilities=$,y.extensions=z,y.properties=re,y.renderLists=pt,y.shadowMap=we,y.state=F,y.info=ee}Me();let oe=new Eu(y,X);function pe(T){T.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),A=!0}function Ce(){console.log("THREE.WebGLRenderer: Context Restored."),A=!1;let T=ee.autoReset,W=we.enabled,Y=we.autoUpdate,te=we.needsUpdate,G=we.type;Me(),ee.autoReset=T,we.enabled=W,we.autoUpdate=Y,we.needsUpdate=te,we.type=G}function ke(T){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function Pe(T){let W=T.target;W.removeEventListener("dispose",Pe),function(Y){(function(te){let G=re.get(te).programs;G!==void 0&&(G.forEach(function(ce){tt.releaseProgram(ce)}),te.isShaderMaterial&&tt.releaseShaderCache(te))})(Y),re.remove(Y)}(W)}function je(T,W,Y){T.transparent===!0&&T.side===2&&T.forceSinglePass===!1?(T.side=1,T.needsUpdate=!0,zt(T,W,Y),T.side=0,T.needsUpdate=!0,zt(T,W,Y),T.side=2):zt(T,W,Y)}this.xr=oe,this.getContext=function(){return X},this.getContextAttributes=function(){return X.getContextAttributes()},this.forceContextLoss=function(){let T=z.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=z.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return Z},this.setPixelRatio=function(T){T!==void 0&&(Z=T,this.setSize(V,Q,!1))},this.getSize=function(T){return T.set(V,Q)},this.setSize=function(T,W,Y=!0){oe.isPresenting?console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting."):(V=T,Q=W,t.width=Math.floor(T*Z),t.height=Math.floor(W*Z),Y===!0&&(t.style.width=T+"px",t.style.height=W+"px"),this.setViewport(0,0,T,W))},this.getDrawingBufferSize=function(T){return T.set(V*Z,Q*Z).floor()},this.setDrawingBufferSize=function(T,W,Y){V=T,Q=W,Z=Y,t.width=Math.floor(T*Y),t.height=Math.floor(W*Y),this.setViewport(0,0,T,W)},this.getCurrentViewport=function(T){return T.copy(j)},this.getViewport=function(T){return T.copy(ae)},this.setViewport=function(T,W,Y,te){T.isVector4?ae.set(T.x,T.y,T.z,T.w):ae.set(T,W,Y,te),F.viewport(j.copy(ae).multiplyScalar(Z).round())},this.getScissor=function(T){return T.copy(ue)},this.setScissor=function(T,W,Y,te){T.isVector4?ue.set(T.x,T.y,T.z,T.w):ue.set(T,W,Y,te),F.scissor(B.copy(ue).multiplyScalar(Z).round())},this.getScissorTest=function(){return be},this.setScissorTest=function(T){F.setScissorTest(be=T)},this.setOpaqueSort=function(T){ge=T},this.setTransparentSort=function(T){Ee=T},this.getClearColor=function(T){return T.copy(at.getClearColor())},this.setClearColor=function(){at.setClearColor.apply(at,arguments)},this.getClearAlpha=function(){return at.getClearAlpha()},this.setClearAlpha=function(){at.setClearAlpha.apply(at,arguments)},this.clear=function(T=!0,W=!0,Y=!0){let te=0;if(T){let G=!1;if(D!==null){let ce=D.texture.format;G=ce===cd||ce===ld||ce===od}if(G){let ce=D.texture.type,me=ce===wr||ce===qr||ce===Ha||ce===Bs||ce===rd||ce===sd,ve=at.getClearColor(),Le=at.getClearAlpha(),Je=ve.r,Ye=ve.g,Ve=ve.b;me?(f[0]=Je,f[1]=Ye,f[2]=Ve,f[3]=Le,X.clearBufferuiv(X.COLOR,0,f)):(g[0]=Je,g[1]=Ye,g[2]=Ve,g[3]=Le,X.clearBufferiv(X.COLOR,0,g))}else te|=X.COLOR_BUFFER_BIT}W&&(te|=X.DEPTH_BUFFER_BIT),Y&&(te|=X.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),X.clear(te)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",pe,!1),t.removeEventListener("webglcontextrestored",Ce,!1),t.removeEventListener("webglcontextcreationerror",ke,!1),pt.dispose(),yt.dispose(),re.dispose(),Ae.dispose(),xe.dispose(),$e.dispose(),jn.dispose(),Fi.dispose(),tt.dispose(),oe.dispose(),oe.removeEventListener("sessionstart",ot),oe.removeEventListener("sessionend",Ue),Ge.stop()},this.renderBufferDirect=function(T,W,Y,te,G,ce){W===null&&(W=U);let me=G.isMesh&&G.matrixWorld.determinant()<0,ve=function(dt,Dn,Mn,st,Ze){Dn.isScene!==!0&&(Dn=U),le.resetTextureUnits();let ci=Dn.fog,Gc=st.isMeshStandardMaterial?Dn.environment:null,va=D===null?y.outputColorSpace:D.isXRRenderTarget===!0?D.texture.colorSpace:Pn,us=(st.isMeshStandardMaterial?xe:Ae).get(st.envMap||Gc),Vc=st.vertexColors===!0&&!!Mn.attributes.color&&Mn.attributes.color.itemSize===4,Wc=!!Mn.attributes.tangent&&(!!st.normalMap||st.anisotropy>0),jc=!!Mn.morphAttributes.position,dr=!!Mn.morphAttributes.normal,Xg=!!Mn.morphAttributes.color,Sp=0;st.toneMapped&&(D!==null&&D.isXRRenderTarget!==!0||(Sp=y.toneMapping));let wp=Mn.morphAttributes.position||Mn.morphAttributes.normal||Mn.morphAttributes.color,qg=wp!==void 0?wp.length:0,ut=re.get(st),Yg=b.state.lights;if(_e===!0&&(R===!0||dt!==H)){let $n=dt===H&&st.id===k;Et.setState(st,dt,$n)}let hi=!1;st.version===ut.__version?ut.needsLights&&ut.lightsStateVersion!==Yg.state.version||ut.outputColorSpace!==va||Ze.isBatchedMesh&&ut.batching===!1?hi=!0:Ze.isBatchedMesh||ut.batching!==!0?Ze.isBatchedMesh&&ut.batchingColor===!0&&Ze.colorTexture===null||Ze.isBatchedMesh&&ut.batchingColor===!1&&Ze.colorTexture!==null||Ze.isInstancedMesh&&ut.instancing===!1?hi=!0:Ze.isInstancedMesh||ut.instancing!==!0?Ze.isSkinnedMesh&&ut.skinning===!1?hi=!0:Ze.isSkinnedMesh||ut.skinning!==!0?Ze.isInstancedMesh&&ut.instancingColor===!0&&Ze.instanceColor===null||Ze.isInstancedMesh&&ut.instancingColor===!1&&Ze.instanceColor!==null||Ze.isInstancedMesh&&ut.instancingMorph===!0&&Ze.morphTexture===null||Ze.isInstancedMesh&&ut.instancingMorph===!1&&Ze.morphTexture!==null||ut.envMap!==us||st.fog===!0&&ut.fog!==ci?hi=!0:ut.numClippingPlanes===void 0||ut.numClippingPlanes===Et.numPlanes&&ut.numIntersection===Et.numIntersection?(ut.vertexAlphas!==Vc||ut.vertexTangents!==Wc||ut.morphTargets!==jc||ut.morphNormals!==dr||ut.morphColors!==Xg||ut.toneMapping!==Sp||ut.morphTargetsCount!==qg)&&(hi=!0):hi=!0:hi=!0:hi=!0:hi=!0:(hi=!0,ut.__version=st.version);let kr=ut.currentProgram;hi===!0&&(kr=zt(st,Dn,Ze));let Tp=!1,ya=!1,Xc=!1,qt=kr.getUniforms(),pr=ut.uniforms;if(F.useProgram(kr.program)&&(Tp=!0,ya=!0,Xc=!0),st.id!==k&&(k=st.id,ya=!0),Tp||H!==dt){F.buffers.depth.getReversed()?(E.copy(dt.projectionMatrix),function(Or){let Ot=Or.elements;Ot[2]=.5*Ot[2]+.5*Ot[3],Ot[6]=.5*Ot[6]+.5*Ot[7],Ot[10]=.5*Ot[10]+.5*Ot[11],Ot[14]=.5*Ot[14]+.5*Ot[15]}(E),function(Or){let Ot=Or.elements;Ot[11]===-1?(Ot[10]=-Ot[10]-1,Ot[14]=-Ot[14]):(Ot[10]=-Ot[10],Ot[14]=1-Ot[14])}(E),qt.setValue(X,"projectionMatrix",E)):qt.setValue(X,"projectionMatrix",dt.projectionMatrix),qt.setValue(X,"viewMatrix",dt.matrixWorldInverse);let $n=qt.map.cameraPosition;$n!==void 0&&$n.setValue(X,N.setFromMatrixPosition(dt.matrixWorld)),$.logarithmicDepthBuffer&&qt.setValue(X,"logDepthBufFC",2/(Math.log(dt.far+1)/Math.LN2)),(st.isMeshPhongMaterial||st.isMeshToonMaterial||st.isMeshLambertMaterial||st.isMeshBasicMaterial||st.isMeshStandardMaterial||st.isShaderMaterial)&&qt.setValue(X,"isOrthographic",dt.isOrthographicCamera===!0),H!==dt&&(H=dt,ya=!0,Xc=!0)}if(Ze.isSkinnedMesh){qt.setOptional(X,Ze,"bindMatrix"),qt.setOptional(X,Ze,"bindMatrixInverse");let $n=Ze.skeleton;$n&&($n.boneTexture===null&&$n.computeBoneTexture(),qt.setValue(X,"boneTexture",$n.boneTexture,le))}Ze.isBatchedMesh&&(qt.setOptional(X,Ze,"batchingTexture"),qt.setValue(X,"batchingTexture",Ze._matricesTexture,le),qt.setOptional(X,Ze,"batchingIdTexture"),qt.setValue(X,"batchingIdTexture",Ze._indirectTexture,le),qt.setOptional(X,Ze,"batchingColorTexture"),Ze._colorsTexture!==null&&qt.setValue(X,"batchingColorTexture",Ze._colorsTexture,le));let qc=Mn.morphAttributes;qc.position===void 0&&qc.normal===void 0&&qc.color===void 0||_t.update(Ze,Mn,kr),(ya||ut.receiveShadow!==Ze.receiveShadow)&&(ut.receiveShadow=Ze.receiveShadow,qt.setValue(X,"receiveShadow",Ze.receiveShadow)),st.isMeshGouraudMaterial&&st.envMap!==null&&(pr.envMap.value=us,pr.flipEnvMap.value=us.isCubeTexture&&us.isRenderTargetTexture===!1?-1:1),st.isMeshStandardMaterial&&st.envMap===null&&Dn.environment!==null&&(pr.envMapIntensity.value=Dn.environmentIntensity),ya&&(qt.setValue(X,"toneMappingExposure",y.toneMappingExposure),ut.needsLights&&(ui=Xc,(Ti=pr).ambientLightColor.needsUpdate=ui,Ti.lightProbe.needsUpdate=ui,Ti.directionalLights.needsUpdate=ui,Ti.directionalLightShadows.needsUpdate=ui,Ti.pointLights.needsUpdate=ui,Ti.pointLightShadows.needsUpdate=ui,Ti.spotLights.needsUpdate=ui,Ti.spotLightShadows.needsUpdate=ui,Ti.rectAreaLights.needsUpdate=ui,Ti.hemisphereLights.needsUpdate=ui),ci&&st.fog===!0&&Ne.refreshFogUniforms(pr,ci),Ne.refreshMaterialUniforms(pr,st,Z,Q,b.state.transmissionRenderTarget[dt.id]),Os.upload(X,nn(ut),pr,le));var Ti,ui;if(st.isShaderMaterial&&st.uniformsNeedUpdate===!0&&(Os.upload(X,nn(ut),pr,le),st.uniformsNeedUpdate=!1),st.isSpriteMaterial&&qt.setValue(X,"center",Ze.center),qt.setValue(X,"modelViewMatrix",Ze.modelViewMatrix),qt.setValue(X,"normalMatrix",Ze.normalMatrix),qt.setValue(X,"modelMatrix",Ze.matrixWorld),st.isShaderMaterial||st.isRawShaderMaterial){let $n=st.uniformsGroups;for(let Or=0,Ot=$n.length;Or<Ot;Or++){let Ep=$n[Or];Fi.update(Ep,kr),Fi.bind(Ep,kr)}}return kr}(T,W,Y,te,G);F.setMaterial(te,me);let Le=Y.index,Je=1;if(te.wireframe===!0){if(Le=qe.getWireframeAttribute(Y),Le===void 0)return;Je=2}let Ye=Y.drawRange,Ve=Y.attributes.position,rt=Ye.start*Je,kt=(Ye.start+Ye.count)*Je;ce!==null&&(rt=Math.max(rt,ce.start*Je),kt=Math.min(kt,(ce.start+ce.count)*Je)),Le!==null?(rt=Math.max(rt,0),kt=Math.min(kt,Le.count)):Ve!=null&&(rt=Math.max(rt,0),kt=Math.min(kt,Ve.count));let Mt=kt-rt;if(Mt<0||Mt===1/0)return;let Wt;jn.setup(G,te,ve,Y,Le);let Lt=wi;if(Le!==null&&(Wt=Be.get(Le),Lt=Oi,Lt.setIndex(Wt)),G.isMesh)te.wireframe===!0?(F.setLineWidth(te.wireframeLinewidth*L()),Lt.setMode(X.LINES)):Lt.setMode(X.TRIANGLES);else if(G.isLine){let dt=te.linewidth;dt===void 0&&(dt=1),F.setLineWidth(dt*L()),G.isLineSegments?Lt.setMode(X.LINES):G.isLineLoop?Lt.setMode(X.LINE_LOOP):Lt.setMode(X.LINE_STRIP)}else G.isPoints?Lt.setMode(X.POINTS):G.isSprite&&Lt.setMode(X.TRIANGLES);if(G.isBatchedMesh)if(G._multiDrawInstances!==null)Lt.renderMultiDrawInstances(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount,G._multiDrawInstances);else if(z.get("WEBGL_multi_draw"))Lt.renderMultiDraw(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount);else{let dt=G._multiDrawStarts,Dn=G._multiDrawCounts,Mn=G._multiDrawCount,st=Le?Be.get(Le).bytesPerElement:1,Ze=re.get(te).currentProgram.getUniforms();for(let ci=0;ci<Mn;ci++)Ze.setValue(X,"_gl_DrawID",ci),Lt.render(dt[ci]/st,Dn[ci])}else if(G.isInstancedMesh)Lt.renderInstances(rt,Mt,G.count);else if(Y.isInstancedBufferGeometry){let dt=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,Dn=Math.min(Y.instanceCount,dt);Lt.renderInstances(rt,Mt,Dn)}else Lt.render(rt,Mt)},this.compile=function(T,W,Y=null){Y===null&&(Y=T),b=yt.get(Y),b.init(W),v.push(b),Y.traverseVisible(function(G){G.isLight&&G.layers.test(W.layers)&&(b.pushLight(G),G.castShadow&&b.pushShadow(G))}),T!==Y&&T.traverseVisible(function(G){G.isLight&&G.layers.test(W.layers)&&(b.pushLight(G),G.castShadow&&b.pushShadow(G))}),b.setupLights();let te=new Set;return T.traverse(function(G){if(!(G.isMesh||G.isPoints||G.isLine||G.isSprite))return;let ce=G.material;if(ce)if(Array.isArray(ce))for(let me=0;me<ce.length;me++){let ve=ce[me];je(ve,Y,G),te.add(ve)}else je(ce,Y,G),te.add(ce)}),v.pop(),b=null,te},this.compileAsync=function(T,W,Y=null){let te=this.compile(T,W,Y);return new Promise(G=>{function ce(){te.forEach(function(me){re.get(me).currentProgram.isReady()&&te.delete(me)}),te.size!==0?setTimeout(ce,10):G(T)}z.get("KHR_parallel_shader_compile")!==null?ce():setTimeout(ce,10)})};let Oe=null;function ot(){Ge.stop()}function Ue(){Ge.start()}let Ge=new xm;function ct(T,W,Y,te){if(T.visible===!1)return;if(T.layers.test(W.layers)){if(T.isGroup)Y=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(W);else if(T.isLight)b.pushLight(T),T.castShadow&&b.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||Te.intersectsSprite(T)){te&&I.setFromMatrixPosition(T.matrixWorld).applyMatrix4(O);let ce=$e.update(T),me=T.material;me.visible&&m.push(T,ce,me,Y,I.z,null)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||Te.intersectsObject(T))){let ce=$e.update(T),me=T.material;if(te&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),I.copy(T.boundingSphere.center)):(ce.boundingSphere===null&&ce.computeBoundingSphere(),I.copy(ce.boundingSphere.center)),I.applyMatrix4(T.matrixWorld).applyMatrix4(O)),Array.isArray(me)){let ve=ce.groups;for(let Le=0,Je=ve.length;Le<Je;Le++){let Ye=ve[Le],Ve=me[Ye.materialIndex];Ve&&Ve.visible&&m.push(T,ce,Ve,Y,I.z,Ye)}}else me.visible&&m.push(T,ce,me,Y,I.z,null)}}let G=T.children;for(let ce=0,me=G.length;ce<me;ce++)ct(G[ce],W,Y,te)}function At(T,W,Y,te){let G=T.opaque,ce=T.transmissive,me=T.transparent;b.setupLightsView(Y),_e===!0&&Et.setGlobalState(y.clippingPlanes,Y),te&&F.viewport(j.copy(te)),G.length>0&&Tt(G,W,Y),ce.length>0&&Tt(ce,W,Y),me.length>0&&Tt(me,W,Y),F.buffers.depth.setTest(!0),F.buffers.depth.setMask(!0),F.buffers.color.setMask(!0),F.setPolygonOffset(!1)}function $t(T,W,Y,te){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;b.state.transmissionRenderTarget[te.id]===void 0&&(b.state.transmissionRenderTarget[te.id]=new Sn(1,1,{generateMipmaps:!0,type:z.has("EXT_color_buffer_half_float")||z.has("EXT_color_buffer_float")?bi:wr,minFilter:qi,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:lt.workingColorSpace}));let G=b.state.transmissionRenderTarget[te.id],ce=te.viewport||j;G.setSize(ce.z,ce.w);let me=y.getRenderTarget();y.setRenderTarget(G),y.getClearColor(q),ne=y.getClearAlpha(),ne<1&&y.setClearColor(16777215,.5),y.clear(),S&&at.render(Y);let ve=y.toneMapping;y.toneMapping=0;let Le=te.viewport;if(te.viewport!==void 0&&(te.viewport=void 0),b.setupLightsView(te),_e===!0&&Et.setGlobalState(y.clippingPlanes,te),Tt(T,Y,te),le.updateMultisampleRenderTarget(G),le.updateRenderTargetMipmap(G),z.has("WEBGL_multisampled_render_to_texture")===!1){let Je=!1;for(let Ye=0,Ve=W.length;Ye<Ve;Ye++){let rt=W[Ye],kt=rt.object,Mt=rt.geometry,Wt=rt.material,Lt=rt.group;if(Wt.side===2&&kt.layers.test(te.layers)){let dt=Wt.side;Wt.side=1,Wt.needsUpdate=!0,_n(kt,Y,te,Mt,Wt,Lt),Wt.side=dt,Wt.needsUpdate=!0,Je=!0}}Je===!0&&(le.updateMultisampleRenderTarget(G),le.updateRenderTargetMipmap(G))}y.setRenderTarget(me),y.setClearColor(q,ne),Le!==void 0&&(te.viewport=Le),y.toneMapping=ve}function Tt(T,W,Y){let te=W.isScene===!0?W.overrideMaterial:null;for(let G=0,ce=T.length;G<ce;G++){let me=T[G],ve=me.object,Le=me.geometry,Je=te===null?me.material:te,Ye=me.group;ve.layers.test(Y.layers)&&_n(ve,W,Y,Le,Je,Ye)}}function _n(T,W,Y,te,G,ce){T.onBeforeRender(y,W,Y,te,G,ce),T.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),G.onBeforeRender(y,W,Y,te,T,ce),G.transparent===!0&&G.side===2&&G.forceSinglePass===!1?(G.side=1,G.needsUpdate=!0,y.renderBufferDirect(Y,W,te,G,T,ce),G.side=0,G.needsUpdate=!0,y.renderBufferDirect(Y,W,te,G,T,ce),G.side=2):y.renderBufferDirect(Y,W,te,G,T,ce),T.onAfterRender(y,W,Y,te,G,ce)}function zt(T,W,Y){W.isScene!==!0&&(W=U);let te=re.get(T),G=b.state.lights,ce=b.state.shadowsArray,me=G.state.version,ve=tt.getParameters(T,G.state,ce,W,Y),Le=tt.getProgramCacheKey(ve),Je=te.programs;te.environment=T.isMeshStandardMaterial?W.environment:null,te.fog=W.fog,te.envMap=(T.isMeshStandardMaterial?xe:Ae).get(T.envMap||te.environment),te.envMapRotation=te.environment!==null&&T.envMap===null?W.environmentRotation:T.envMapRotation,Je===void 0&&(T.addEventListener("dispose",Pe),Je=new Map,te.programs=Je);let Ye=Je.get(Le);if(Ye!==void 0){if(te.currentProgram===Ye&&te.lightsStateVersion===me)return rn(T,ve),Ye}else ve.uniforms=tt.getUniforms(T),T.onBeforeCompile(ve,y),Ye=tt.acquireProgram(ve,Le),Je.set(Le,Ye),te.uniforms=ve.uniforms;let Ve=te.uniforms;return(T.isShaderMaterial||T.isRawShaderMaterial)&&T.clipping!==!0||(Ve.clippingPlanes=Et.uniform),rn(T,ve),te.needsLights=function(rt){return rt.isMeshLambertMaterial||rt.isMeshToonMaterial||rt.isMeshPhongMaterial||rt.isMeshStandardMaterial||rt.isShadowMaterial||rt.isShaderMaterial&&rt.lights===!0}(T),te.lightsStateVersion=me,te.needsLights&&(Ve.ambientLightColor.value=G.state.ambient,Ve.lightProbe.value=G.state.probe,Ve.directionalLights.value=G.state.directional,Ve.directionalLightShadows.value=G.state.directionalShadow,Ve.spotLights.value=G.state.spot,Ve.spotLightShadows.value=G.state.spotShadow,Ve.rectAreaLights.value=G.state.rectArea,Ve.ltc_1.value=G.state.rectAreaLTC1,Ve.ltc_2.value=G.state.rectAreaLTC2,Ve.pointLights.value=G.state.point,Ve.pointLightShadows.value=G.state.pointShadow,Ve.hemisphereLights.value=G.state.hemi,Ve.directionalShadowMap.value=G.state.directionalShadowMap,Ve.directionalShadowMatrix.value=G.state.directionalShadowMatrix,Ve.spotShadowMap.value=G.state.spotShadowMap,Ve.spotLightMatrix.value=G.state.spotLightMatrix,Ve.spotLightMap.value=G.state.spotLightMap,Ve.pointShadowMap.value=G.state.pointShadowMap,Ve.pointShadowMatrix.value=G.state.pointShadowMatrix),te.currentProgram=Ye,te.uniformsList=null,Ye}function nn(T){if(T.uniformsList===null){let W=T.currentProgram.getUniforms();T.uniformsList=Os.seqWithValue(W.seq,T.uniforms)}return T.uniformsList}function rn(T,W){let Y=re.get(T);Y.outputColorSpace=W.outputColorSpace,Y.batching=W.batching,Y.batchingColor=W.batchingColor,Y.instancing=W.instancing,Y.instancingColor=W.instancingColor,Y.instancingMorph=W.instancingMorph,Y.skinning=W.skinning,Y.morphTargets=W.morphTargets,Y.morphNormals=W.morphNormals,Y.morphColors=W.morphColors,Y.morphTargetsCount=W.morphTargetsCount,Y.numClippingPlanes=W.numClippingPlanes,Y.numIntersection=W.numClipIntersection,Y.vertexAlphas=W.vertexAlphas,Y.vertexTangents=W.vertexTangents,Y.toneMapping=W.toneMapping}Ge.setAnimationLoop(function(T){Oe&&Oe(T)}),typeof self<"u"&&Ge.setContext(self),this.setAnimationLoop=function(T){Oe=T,oe.setAnimationLoop(T),T===null?Ge.stop():Ge.start()},oe.addEventListener("sessionstart",ot),oe.addEventListener("sessionend",Ue),this.render=function(T,W){if(W!==void 0&&W.isCamera!==!0)return void console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");if(A===!0)return;if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),W.parent===null&&W.matrixWorldAutoUpdate===!0&&W.updateMatrixWorld(),oe.enabled===!0&&oe.isPresenting===!0&&(oe.cameraAutoUpdate===!0&&oe.updateCamera(W),W=oe.getCamera()),T.isScene===!0&&T.onBeforeRender(y,T,W,D),b=yt.get(T,v.length),b.init(W),v.push(b),O.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),Te.setFromProjectionMatrix(O),R=this.localClippingEnabled,_e=Et.init(this.clippingPlanes,R),m=pt.get(T,x.length),m.init(),x.push(m),oe.enabled===!0&&oe.isPresenting===!0){let ce=y.xr.getDepthSensingMesh();ce!==null&&ct(ce,W,-1/0,y.sortObjects)}ct(T,W,0,y.sortObjects),m.finish(),y.sortObjects===!0&&m.sort(ge,Ee),S=oe.enabled===!1||oe.isPresenting===!1||oe.hasDepthSensing()===!1,S&&at.addToRenderList(m,T),this.info.render.frame++,_e===!0&&Et.beginShadows();let Y=b.state.shadowsArray;we.render(Y,T,W),_e===!0&&Et.endShadows(),this.info.autoReset===!0&&this.info.reset();let te=m.opaque,G=m.transmissive;if(b.setupLights(),W.isArrayCamera){let ce=W.cameras;if(G.length>0)for(let me=0,ve=ce.length;me<ve;me++)$t(te,G,T,ce[me]);S&&at.render(T);for(let me=0,ve=ce.length;me<ve;me++){let Le=ce[me];At(m,T,Le,Le.viewport)}}else G.length>0&&$t(te,G,T,W),S&&at.render(T),At(m,T,W);D!==null&&(le.updateMultisampleRenderTarget(D),le.updateRenderTargetMipmap(D)),T.isScene===!0&&T.onAfterRender(y,T,W),jn.resetDefaultState(),k=-1,H=null,v.pop(),v.length>0?(b=v[v.length-1],_e===!0&&Et.setGlobalState(y.clippingPlanes,b.state.camera)):b=null,x.pop(),m=x.length>0?x[x.length-1]:null},this.getActiveCubeFace=function(){return M},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return D},this.setRenderTargetTextures=function(T,W,Y){re.get(T.texture).__webglTexture=W,re.get(T.depthTexture).__webglTexture=Y;let te=re.get(T);te.__hasExternalTextures=!0,te.__autoAllocateDepthBuffer=Y===void 0,te.__autoAllocateDepthBuffer||z.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),te.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(T,W){let Y=re.get(T);Y.__webglFramebuffer=W,Y.__useDefaultFramebuffer=W===void 0},this.setRenderTarget=function(T,W=0,Y=0){D=T,M=W,C=Y;let te=!0,G=null,ce=!1,me=!1;if(T){let ve=re.get(T);if(ve.__useDefaultFramebuffer!==void 0)F.bindFramebuffer(X.FRAMEBUFFER,null),te=!1;else if(ve.__webglFramebuffer===void 0)le.setupRenderTarget(T);else if(ve.__hasExternalTextures)le.rebindTextures(T,re.get(T.texture).__webglTexture,re.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let Ye=T.depthTexture;if(ve.__boundDepthTexture!==Ye){if(Ye!==null&&re.has(Ye)&&(T.width!==Ye.image.width||T.height!==Ye.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");le.setupDepthRenderbuffer(T)}}let Le=T.texture;(Le.isData3DTexture||Le.isDataArrayTexture||Le.isCompressedArrayTexture)&&(me=!0);let Je=re.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(G=Array.isArray(Je[W])?Je[W][Y]:Je[W],ce=!0):G=T.samples>0&&le.useMultisampledRTT(T)===!1?re.get(T).__webglMultisampledFramebuffer:Array.isArray(Je)?Je[Y]:Je,j.copy(T.viewport),B.copy(T.scissor),K=T.scissorTest}else j.copy(ae).multiplyScalar(Z).floor(),B.copy(ue).multiplyScalar(Z).floor(),K=be;if(F.bindFramebuffer(X.FRAMEBUFFER,G)&&te&&F.drawBuffers(T,G),F.viewport(j),F.scissor(B),F.setScissorTest(K),ce){let ve=re.get(T.texture);X.framebufferTexture2D(X.FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_CUBE_MAP_POSITIVE_X+W,ve.__webglTexture,Y)}else if(me){let ve=re.get(T.texture),Le=W||0;X.framebufferTextureLayer(X.FRAMEBUFFER,X.COLOR_ATTACHMENT0,ve.__webglTexture,Y||0,Le)}k=-1},this.readRenderTargetPixels=function(T,W,Y,te,G,ce,me){if(!T||!T.isWebGLRenderTarget)return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ve=re.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&me!==void 0&&(ve=ve[me]),ve){F.bindFramebuffer(X.FRAMEBUFFER,ve);try{let Le=T.texture,Je=Le.format,Ye=Le.type;if(!$.textureFormatReadable(Je))return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");if(!$.textureTypeReadable(Ye))return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");W>=0&&W<=T.width-te&&Y>=0&&Y<=T.height-G&&X.readPixels(W,Y,te,G,Ln.convert(Je),Ln.convert(Ye),ce)}finally{let Le=D!==null?re.get(D).__webglFramebuffer:null;F.bindFramebuffer(X.FRAMEBUFFER,Le)}}},this.readRenderTargetPixelsAsync=async function(T,W,Y,te,G,ce,me){if(!T||!T.isWebGLRenderTarget)throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ve=re.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&me!==void 0&&(ve=ve[me]),ve){let Le=T.texture,Je=Le.format,Ye=Le.type;if(!$.textureFormatReadable(Je))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!$.textureTypeReadable(Ye))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(W>=0&&W<=T.width-te&&Y>=0&&Y<=T.height-G){F.bindFramebuffer(X.FRAMEBUFFER,ve);let Ve=X.createBuffer();X.bindBuffer(X.PIXEL_PACK_BUFFER,Ve),X.bufferData(X.PIXEL_PACK_BUFFER,ce.byteLength,X.STREAM_READ),X.readPixels(W,Y,te,G,Ln.convert(Je),Ln.convert(Ye),0);let rt=D!==null?re.get(D).__webglFramebuffer:null;F.bindFramebuffer(X.FRAMEBUFFER,rt);let kt=X.fenceSync(X.SYNC_GPU_COMMANDS_COMPLETE,0);return X.flush(),await function(Mt,Wt,Lt){return new Promise(function(dt,Dn){setTimeout(function Mn(){switch(Mt.clientWaitSync(Wt,Mt.SYNC_FLUSH_COMMANDS_BIT,0)){case Mt.WAIT_FAILED:Dn();break;case Mt.TIMEOUT_EXPIRED:setTimeout(Mn,Lt);break;default:dt()}},Lt)})}(X,kt,4),X.bindBuffer(X.PIXEL_PACK_BUFFER,Ve),X.getBufferSubData(X.PIXEL_PACK_BUFFER,0,ce),X.deleteBuffer(Ve),X.deleteSync(kt),ce}throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(T,W=null,Y=0){T.isTexture!==!0&&(Ua("WebGLRenderer: copyFramebufferToTexture function signature has changed."),W=arguments[0]||null,T=arguments[1]);let te=Math.pow(2,-Y),G=Math.floor(T.image.width*te),ce=Math.floor(T.image.height*te),me=W!==null?W.x:0,ve=W!==null?W.y:0;le.setTexture2D(T,0),X.copyTexSubImage2D(X.TEXTURE_2D,Y,0,0,me,ve,G,ce),F.unbindTexture()},this.copyTextureToTexture=function(T,W,Y=null,te=null,G=0){let ce,me,ve,Le,Je,Ye,Ve,rt,kt;T.isTexture!==!0&&(Ua("WebGLRenderer: copyTextureToTexture function signature has changed."),te=arguments[0]||null,T=arguments[1],W=arguments[2],G=arguments[3]||0,Y=null);let Mt=T.isCompressedTexture?T.mipmaps[G]:T.image;Y!==null?(ce=Y.max.x-Y.min.x,me=Y.max.y-Y.min.y,ve=Y.isBox3?Y.max.z-Y.min.z:1,Le=Y.min.x,Je=Y.min.y,Ye=Y.isBox3?Y.min.z:0):(ce=Mt.width,me=Mt.height,ve=Mt.depth||1,Le=0,Je=0,Ye=0),te!==null?(Ve=te.x,rt=te.y,kt=te.z):(Ve=0,rt=0,kt=0);let Wt=Ln.convert(W.format),Lt=Ln.convert(W.type),dt;W.isData3DTexture?(le.setTexture3D(W,0),dt=X.TEXTURE_3D):W.isDataArrayTexture||W.isCompressedArrayTexture?(le.setTexture2DArray(W,0),dt=X.TEXTURE_2D_ARRAY):(le.setTexture2D(W,0),dt=X.TEXTURE_2D),X.pixelStorei(X.UNPACK_FLIP_Y_WEBGL,W.flipY),X.pixelStorei(X.UNPACK_PREMULTIPLY_ALPHA_WEBGL,W.premultiplyAlpha),X.pixelStorei(X.UNPACK_ALIGNMENT,W.unpackAlignment);let Dn=X.getParameter(X.UNPACK_ROW_LENGTH),Mn=X.getParameter(X.UNPACK_IMAGE_HEIGHT),st=X.getParameter(X.UNPACK_SKIP_PIXELS),Ze=X.getParameter(X.UNPACK_SKIP_ROWS),ci=X.getParameter(X.UNPACK_SKIP_IMAGES);X.pixelStorei(X.UNPACK_ROW_LENGTH,Mt.width),X.pixelStorei(X.UNPACK_IMAGE_HEIGHT,Mt.height),X.pixelStorei(X.UNPACK_SKIP_PIXELS,Le),X.pixelStorei(X.UNPACK_SKIP_ROWS,Je),X.pixelStorei(X.UNPACK_SKIP_IMAGES,Ye);let Gc=T.isDataArrayTexture||T.isData3DTexture,va=W.isDataArrayTexture||W.isData3DTexture;if(T.isRenderTargetTexture||T.isDepthTexture){let us=re.get(T),Vc=re.get(W),Wc=re.get(us.__renderTarget),jc=re.get(Vc.__renderTarget);F.bindFramebuffer(X.READ_FRAMEBUFFER,Wc.__webglFramebuffer),F.bindFramebuffer(X.DRAW_FRAMEBUFFER,jc.__webglFramebuffer);for(let dr=0;dr<ve;dr++)Gc&&X.framebufferTextureLayer(X.READ_FRAMEBUFFER,X.COLOR_ATTACHMENT0,re.get(T).__webglTexture,G,Ye+dr),T.isDepthTexture?(va&&X.framebufferTextureLayer(X.DRAW_FRAMEBUFFER,X.COLOR_ATTACHMENT0,re.get(W).__webglTexture,G,kt+dr),X.blitFramebuffer(Le,Je,ce,me,Ve,rt,ce,me,X.DEPTH_BUFFER_BIT,X.NEAREST)):va?X.copyTexSubImage3D(dt,G,Ve,rt,kt+dr,Le,Je,ce,me):X.copyTexSubImage2D(dt,G,Ve,rt,kt+dr,Le,Je,ce,me);F.bindFramebuffer(X.READ_FRAMEBUFFER,null),F.bindFramebuffer(X.DRAW_FRAMEBUFFER,null)}else va?T.isDataTexture||T.isData3DTexture?X.texSubImage3D(dt,G,Ve,rt,kt,ce,me,ve,Wt,Lt,Mt.data):W.isCompressedArrayTexture?X.compressedTexSubImage3D(dt,G,Ve,rt,kt,ce,me,ve,Wt,Mt.data):X.texSubImage3D(dt,G,Ve,rt,kt,ce,me,ve,Wt,Lt,Mt):T.isDataTexture?X.texSubImage2D(X.TEXTURE_2D,G,Ve,rt,ce,me,Wt,Lt,Mt.data):T.isCompressedTexture?X.compressedTexSubImage2D(X.TEXTURE_2D,G,Ve,rt,Mt.width,Mt.height,Wt,Mt.data):X.texSubImage2D(X.TEXTURE_2D,G,Ve,rt,ce,me,Wt,Lt,Mt);X.pixelStorei(X.UNPACK_ROW_LENGTH,Dn),X.pixelStorei(X.UNPACK_IMAGE_HEIGHT,Mn),X.pixelStorei(X.UNPACK_SKIP_PIXELS,st),X.pixelStorei(X.UNPACK_SKIP_ROWS,Ze),X.pixelStorei(X.UNPACK_SKIP_IMAGES,ci),G===0&&W.generateMipmaps&&X.generateMipmap(dt),F.unbindTexture()},this.copyTextureToTexture3D=function(T,W,Y=null,te=null,G=0){return T.isTexture!==!0&&(Ua("WebGLRenderer: copyTextureToTexture3D function signature has changed."),Y=arguments[0]||null,te=arguments[1]||null,T=arguments[2],W=arguments[3],G=arguments[4]||0),Ua('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(T,W,Y,te,G)},this.initRenderTarget=function(T){re.get(T).__webglFramebuffer===void 0&&le.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?le.setTextureCube(T,0):T.isData3DTexture?le.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?le.setTexture2DArray(T,0):le.setTexture2D(T,0),F.unbindTexture()},this.resetState=function(){M=0,C=0,D=null,F.reset(),jn.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ws}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=lt._getDrawingBufferColorSpace(e),t.unpackColorSpace=lt._getUnpackColorSpace()}},vl=class r{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Re(e),this.density=t}clone(){return new r(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Kr=class extends Ft{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ii,this.environmentIntensity=1,this.environmentRotation=new ii,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},Ks=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=cu,this.updateRanges=[],this.version=0,this.uuid=ti()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,s=this.stride;i<s;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ti()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ti()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Un=new w,Jr=class r{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Un.fromBufferAttribute(this,t),Un.applyMatrix4(e),this.setXYZ(t,Un.x,Un.y,Un.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Un.fromBufferAttribute(this,t),Un.applyNormalMatrix(e),this.setXYZ(t,Un.x,Un.y,Un.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Un.fromBufferAttribute(this,t),Un.transformDirection(e),this.setXYZ(t,Un.x,Un.y,Un.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=mi(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=St(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=St(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=St(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=St(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=St(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=mi(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=mi(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=mi(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=mi(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=St(t,this.array),n=St(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=St(t,this.array),n=St(n,this.array),i=St(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=St(t,this.array),n=St(n,this.array),i=St(i,this.array),s=St(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=s,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[i+s])}return new gt(new this.array.constructor(t),this.itemSize,this.normalized)}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new r(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[i+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Xa=class extends Hn{static get type(){return"SpriteMaterial"}constructor(e){super(),this.isSpriteMaterial=!0,this.color=new Re(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Ts,Aa=new w,Es=new w,As=new w,Rs=new se,Ra=new se,Sm=new Fe,Vo=new w,Ca=new w,Wo=new w,_f=new se,_h=new se,Mf=new se,yl=class extends Ft{constructor(e=new Xa){if(super(),this.isSprite=!0,this.type="Sprite",Ts===void 0){Ts=new it;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Ks(t,5);Ts.setIndex([0,1,2,0,2,3]),Ts.setAttribute("position",new Jr(n,3,0,!1)),Ts.setAttribute("uv",new Jr(n,2,3,!1))}this.geometry=Ts,this.material=e,this.center=new se(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Es.setFromMatrixScale(this.matrixWorld),Sm.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),As.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Es.multiplyScalar(-As.z);let n=this.material.rotation,i,s;n!==0&&(s=Math.cos(n),i=Math.sin(n));let a=this.center;jo(Vo.set(-.5,-.5,0),As,a,Es,i,s),jo(Ca.set(.5,-.5,0),As,a,Es,i,s),jo(Wo.set(.5,.5,0),As,a,Es,i,s),_f.set(0,0),_h.set(1,0),Mf.set(1,1);let o=e.ray.intersectTriangle(Vo,Ca,Wo,!1,Aa);if(o===null&&(jo(Ca.set(-.5,.5,0),As,a,Es,i,s),_h.set(0,1),o=e.ray.intersectTriangle(Vo,Wo,Ca,!1,Aa),o===null))return;let l=e.ray.origin.distanceTo(Aa);l<e.near||l>e.far||t.push({distance:l,point:Aa.clone(),uv:Xi.getInterpolation(Aa,Vo,Ca,Wo,_f,_h,Mf,new se),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function jo(r,e,t,n,i,s){Rs.subVectors(r,t).addScalar(.5).multiply(n),i!==void 0?(Ra.x=s*Rs.x-i*Rs.y,Ra.y=i*Rs.x+s*Rs.y):Ra.copy(Rs),r.copy(e),r.x+=Ra.x,r.y+=Ra.y,r.applyMatrix4(Sm)}var zv=new w,Bv=new w;var Sf=new w,wf=new mt,Tf=new mt,vx=new w,Ef=new Fe,Xo=new w,Mh=new Bn,Af=new Fe,Sh=new Yr,_l=class extends De{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Ap,this.bindMatrix=new Fe,this.bindMatrixInverse=new Fe,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new gn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Xo),this.boundingBox.expandByPoint(Xo)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Bn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Xo),this.boundingSphere.expandByPoint(Xo)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Mh.copy(this.boundingSphere),Mh.applyMatrix4(i),e.ray.intersectsSphere(Mh)!==!1&&(Af.copy(i).invert(),Sh.copy(e.ray).applyMatrix4(Af),this.boundingBox!==null&&Sh.intersectsBox(this.boundingBox)===!1||this._computeIntersections(e,t,Sh)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new mt,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);let s=1/e.manhattanLength();s!==1/0?e.multiplyScalar(s):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Ap?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===x0?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,i=this.geometry;wf.fromBufferAttribute(i.attributes.skinIndex,e),Tf.fromBufferAttribute(i.attributes.skinWeight,e),Sf.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let s=0;s<4;s++){let a=Tf.getComponent(s);if(a!==0){let o=wf.getComponent(s);Ef.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),t.addScaledVector(vx.copy(Sf).applyMatrix4(Ef),a)}}return t.applyMatrix4(this.bindMatrixInverse)}},qa=class extends Ft{constructor(){super(),this.isBone=!0,this.type="Bone"}},Js=class extends mn{constructor(e=null,t=1,n=1,i,s,a,o,l,c=1003,h=1003,u,d){super(null,a,o,l,c,h,i,s,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Rf=new Fe,yx=new Fe,Ml=class r{constructor(e=[],t=[]){this.uuid=ti(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(16*e.length),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new Fe)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new Fe;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let s=0,a=e.length;s<a;s++){let o=e[s]?e[s].matrixWorld:yx;Rf.multiplyMatrices(o,t[s]),Rf.toArray(n,16*s)}i!==null&&(i.needsUpdate=!0)}clone(){return new r(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(4*this.bones.length);e=4*Math.ceil(e/4),e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Js(t,e,e,Jn,Kn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let i=this.bones[t];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){let s=e.bones[n],a=t[s];a===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",s),a=new qa),this.bones.push(a),this.boneInverses.push(new Fe().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let i=0,s=t.length;i<s;i++){let a=t[i];e.bones.push(a.uuid);let o=n[i];e.boneInverses.push(o.toArray())}return e}},Ji=class extends gt{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Cs=new Fe,Cf=new Fe,qo=[],Pf=new gn,_x=new Fe,Pa=new De,Ia=new Bn,Zn=class extends De{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Ji(new Float32Array(16*n),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,_x)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new gn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Cs),Pf.copy(e.boundingBox).applyMatrix4(Cs),this.boundingBox.union(Pf)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Bn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Cs),Ia.copy(e.boundingSphere).applyMatrix4(Cs),this.boundingSphere.union(Ia)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,3*e)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,16*e)}getMorphAt(e,t){let n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,s=e*(n.length+1)+1;for(let a=0;a<n.length;a++)n[a]=i[s+a]}raycast(e,t){let n=this.matrixWorld,i=this.count;if(Pa.geometry=this.geometry,Pa.material=this.material,Pa.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ia.copy(this.boundingSphere),Ia.applyMatrix4(n),e.ray.intersectsSphere(Ia)!==!1))for(let s=0;s<i;s++){this.getMatrixAt(s,Cs),Cf.multiplyMatrices(n,Cs),Pa.matrixWorld=Cf,Pa.raycast(e,qo);for(let a=0,o=qo.length;a<o;a++){let l=qo[a];l.instanceId=s,l.object=this,t.push(l)}qo.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Ji(new Float32Array(3*this.instanceMatrix.count).fill(1),3)),t.toArray(this.instanceColor.array,3*e)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,16*e)}setMorphAt(e,t){let n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new Js(new Float32Array(i*this.count),i,this.count,ad,Kn));let s=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=i*e;s[l]=o,s.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var Au=class{constructor(){this.index=0,this.pool=[],this.list=[]}push(e,t,n,i){let s=this.pool,a=this.list;this.index>=s.length&&s.push({start:-1,count:-1,z:-1,index:-1});let o=s[this.index];a.push(o),this.index++,o.start=e,o.count=t,o.z=n,o.index=i}reset(){this.list.length=0,this.index=0}},Hv=new Fe,Gv=new Re(1,1,1),Vv=new qs,Wv=new gn,jv=new Bn,Xv=new w,qv=new w,Yv=new w,Kv=new Au,Jv=new De;var Zi=class extends Hn{static get type(){return"LineBasicMaterial"}constructor(e){super(),this.isLineBasicMaterial=!0,this.color=new Re(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Sl=new w,wl=new w,If=new Fe,La=new Yr,Yo=new Bn,wh=new w,Lf=new w,Zs=class extends Ft{constructor(e=new it,t=new Zi){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let i=1,s=t.count;i<s;i++)Sl.fromBufferAttribute(t,i-1),wl.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=Sl.distanceTo(wl);e.setAttribute("lineDistance",new He(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,s=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Yo.copy(n.boundingSphere),Yo.applyMatrix4(i),Yo.radius+=s,e.ray.intersectsSphere(Yo)===!1)return;If.copy(i).invert(),La.copy(e.ray).applyMatrix4(If);let o=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=n.index,u=n.attributes.position;if(h!==null){let d=Math.max(0,a.start),p=Math.min(h.count,a.start+a.count);for(let f=d,g=p-1;f<g;f+=c){let m=h.getX(f),b=h.getX(f+1),x=Ko(this,e,La,l,m,b);x&&t.push(x)}if(this.isLineLoop){let f=h.getX(p-1),g=h.getX(d),m=Ko(this,e,La,l,f,g);m&&t.push(m)}}else{let d=Math.max(0,a.start),p=Math.min(u.count,a.start+a.count);for(let f=d,g=p-1;f<g;f+=c){let m=Ko(this,e,La,l,f,f+1);m&&t.push(m)}if(this.isLineLoop){let f=Ko(this,e,La,l,p-1,d);f&&t.push(f)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let i=0,s=n.length;i<s;i++){let a=n[i].name||String(i);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=i}}}}};function Ko(r,e,t,n,i,s){let a=r.geometry.attributes.position;if(Sl.fromBufferAttribute(a,i),wl.fromBufferAttribute(a,s),t.distanceSqToSegment(Sl,wl,wh,Lf)>n)return;wh.applyMatrix4(r.matrixWorld);let o=e.ray.origin.distanceTo(wh);return o<e.near||o>e.far?void 0:{distance:o,point:Lf.clone().applyMatrix4(r.matrixWorld),index:i,face:null,faceIndex:null,barycoord:null,object:r}}var Df=new w,Uf=new w,Tr=class extends Zs{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let i=0,s=t.count;i<s;i+=2)Df.fromBufferAttribute(t,i),Uf.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+Df.distanceTo(Uf);e.setAttribute("lineDistance",new He(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Tl=class extends Zs{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Ya=class extends Hn{static get type(){return"PointsMaterial"}constructor(e){super(),this.isPointsMaterial=!0,this.color=new Re(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Nf=new Fe,Ru=new Yr,Jo=new Bn,Zo=new w,El=class extends Ft{constructor(e=new it,t=new Ya){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,s=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Jo.copy(n.boundingSphere),Jo.applyMatrix4(i),Jo.radius+=s,e.ray.intersectsSphere(Jo)===!1)return;Nf.copy(i).invert(),Ru.copy(e.ray).applyMatrix4(Nf);let o=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,h=n.attributes.position;if(c!==null)for(let u=Math.max(0,a.start),d=Math.min(c.count,a.start+a.count);u<d;u++){let p=c.getX(u);Zo.fromBufferAttribute(h,p),kf(Zo,p,l,i,e,t,this)}else for(let u=Math.max(0,a.start),d=Math.min(h.count,a.start+a.count);u<d;u++)Zo.fromBufferAttribute(h,u),kf(Zo,u,l,i,e,t,this)}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let i=0,s=n.length;i<s;i++){let a=n[i].name||String(i);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=i}}}}};function kf(r,e,t,n,i,s,a){let o=Ru.distanceSqToPoint(r);if(o<t){let l=new w;Ru.closestPointToPoint(r,l),l.applyMatrix4(n);let c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;s.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var Qi=class extends mn{constructor(e,t,n,i,s,a,o,l,c){super(e,t,n,i,s,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},ri=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,i=this.getPoint(0),s=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),s+=n.distanceTo(i),t.push(s),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let n=this.getLengths(),i=0,s=n.length,a;a=t||e*n[s-1];let o,l=0,c=s-1;for(;l<=c;)if(i=Math.floor(l+(c-l)/2),o=n[i]-a,o<0)l=i+1;else{if(!(o>0)){c=i;break}c=i-1}if(i=c,n[i]===a)return i/(s-1);let h=n[i];return(i+(a-h)/(n[i+1]-h))/(s-1)}getTangent(e,t){let i=e-1e-4,s=e+1e-4;i<0&&(i=0),s>1&&(s=1);let a=this.getPoint(i),o=this.getPoint(s),l=t||(a.isVector2?new se:new w);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){let n=new w,i=[],s=[],a=[],o=new w,l=new Fe;for(let p=0;p<=e;p++){let f=p/e;i[p]=this.getTangentAt(f,new w)}s[0]=new w,a[0]=new w;let c=Number.MAX_VALUE,h=Math.abs(i[0].x),u=Math.abs(i[0].y),d=Math.abs(i[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(i[0],n).normalize(),s[0].crossVectors(i[0],o),a[0].crossVectors(i[0],s[0]);for(let p=1;p<=e;p++){if(s[p]=s[p-1].clone(),a[p]=a[p-1].clone(),o.crossVectors(i[p-1],i[p]),o.length()>Number.EPSILON){o.normalize();let f=Math.acos(sn(i[p-1].dot(i[p]),-1,1));s[p].applyMatrix4(l.makeRotationAxis(o,f))}a[p].crossVectors(i[p],s[p])}if(t===!0){let p=Math.acos(sn(s[0].dot(s[e]),-1,1));p/=e,i[0].dot(o.crossVectors(s[0],s[e]))>0&&(p=-p);for(let f=1;f<=e;f++)s[f].applyMatrix4(l.makeRotationAxis(i[f],p*f)),a[f].crossVectors(i[f],s[f])}return{tangents:i,normals:s,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Ka=class extends ri{constructor(e=0,t=0,n=1,i=1,s=0,a=2*Math.PI,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=s,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new se){let n=t,i=2*Math.PI,s=this.aEndAngle-this.aStartAngle,a=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=i;for(;s>i;)s-=i;s<Number.EPSILON&&(s=a?0:i),this.aClockwise!==!0||a||(s===i?s=-i:s-=i);let o=this.aStartAngle+e*s,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,p=c-this.aY;l=d*h-p*u+this.aX,c=d*u+p*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Cu=class extends Ka{constructor(e,t,n,i,s,a){super(e,t,n,n,i,s,a),this.isArcCurve=!0,this.type="ArcCurve"}};function ud(){let r=0,e=0,t=0,n=0;function i(s,a,o,l){r=s,e=o,t=-3*s+3*a-2*o-l,n=2*s-2*a+o+l}return{initCatmullRom:function(s,a,o,l,c){i(a,o,c*(o-s),c*(l-a))},initNonuniformCatmullRom:function(s,a,o,l,c,h,u){let d=(a-s)/c-(o-s)/(c+h)+(o-a)/h,p=(o-a)/h-(l-a)/(h+u)+(l-o)/u;d*=h,p*=h,i(a,o,d,p)},calc:function(s){let a=s*s;return r+e*s+t*a+n*(a*s)}}}var Qo=new w,Th=new ud,Eh=new ud,Ah=new ud,Qs=class extends ri{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new w){let n=t,i=this.points,s=i.length,a=(s-(this.closed?0:1))*e,o,l,c=Math.floor(a),h=a-c;this.closed?c+=c>0?0:(Math.floor(Math.abs(c)/s)+1)*s:h===0&&c===s-1&&(c=s-2,h=1),this.closed||c>0?o=i[(c-1)%s]:(Qo.subVectors(i[0],i[1]).add(i[0]),o=Qo);let u=i[c%s],d=i[(c+1)%s];if(this.closed||c+2<s?l=i[(c+2)%s]:(Qo.subVectors(i[s-1],i[s-2]).add(i[s-1]),l=Qo),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,f=Math.pow(o.distanceToSquared(u),p),g=Math.pow(u.distanceToSquared(d),p),m=Math.pow(d.distanceToSquared(l),p);g<1e-4&&(g=1),f<1e-4&&(f=g),m<1e-4&&(m=g),Th.initNonuniformCatmullRom(o.x,u.x,d.x,l.x,f,g,m),Eh.initNonuniformCatmullRom(o.y,u.y,d.y,l.y,f,g,m),Ah.initNonuniformCatmullRom(o.z,u.z,d.z,l.z,f,g,m)}else this.curveType==="catmullrom"&&(Th.initCatmullRom(o.x,u.x,d.x,l.x,this.tension),Eh.initCatmullRom(o.y,u.y,d.y,l.y,this.tension),Ah.initCatmullRom(o.z,u.z,d.z,l.z,this.tension));return n.set(Th.calc(h),Eh.calc(h),Ah.calc(h)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new w().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Of(r,e,t,n,i){let s=.5*(n-e),a=.5*(i-t),o=r*r;return(2*t-2*n+s+a)*(r*o)+(-3*t+3*n-2*s-a)*o+s*r+t}function Fa(r,e,t,n){return function(i,s){let a=1-i;return a*a*s}(r,e)+function(i,s){return 2*(1-i)*i*s}(r,t)+function(i,s){return i*i*s}(r,n)}function za(r,e,t,n,i){return function(s,a){let o=1-s;return o*o*o*a}(r,e)+function(s,a){let o=1-s;return 3*o*o*s*a}(r,t)+function(s,a){return 3*(1-s)*s*s*a}(r,n)+function(s,a){return s*s*s*a}(r,i)}var Al=class extends ri{constructor(e=new se,t=new se,n=new se,i=new se){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new se){let n=t,i=this.v0,s=this.v1,a=this.v2,o=this.v3;return n.set(za(e,i.x,s.x,a.x,o.x),za(e,i.y,s.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Pu=class extends ri{constructor(e=new w,t=new w,n=new w,i=new w){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new w){let n=t,i=this.v0,s=this.v1,a=this.v2,o=this.v3;return n.set(za(e,i.x,s.x,a.x,o.x),za(e,i.y,s.y,a.y,o.y),za(e,i.z,s.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Rl=class extends ri{constructor(e=new se,t=new se){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new se){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new se){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Iu=class extends ri{constructor(e=new w,t=new w){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new w){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new w){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Cl=class extends ri{constructor(e=new se,t=new se,n=new se){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new se){let n=t,i=this.v0,s=this.v1,a=this.v2;return n.set(Fa(e,i.x,s.x,a.x),Fa(e,i.y,s.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Pl=class extends ri{constructor(e=new w,t=new w,n=new w){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new w){let n=t,i=this.v0,s=this.v1,a=this.v2;return n.set(Fa(e,i.x,s.x,a.x),Fa(e,i.y,s.y,a.y),Fa(e,i.z,s.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Il=class extends ri{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new se){let n=t,i=this.points,s=(i.length-1)*e,a=Math.floor(s),o=s-a,l=i[a===0?a:a-1],c=i[a],h=i[a>i.length-2?i.length-1:a+1],u=i[a>i.length-3?i.length-1:a+2];return n.set(Of(o,l.x,c.x,h.x,u.x),Of(o,l.y,c.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new se().fromArray(i))}return this}},Ll=Object.freeze({__proto__:null,ArcCurve:Cu,CatmullRomCurve3:Qs,CubicBezierCurve:Al,CubicBezierCurve3:Pu,EllipseCurve:Ka,LineCurve:Rl,LineCurve3:Iu,QuadraticBezierCurve:Cl,QuadraticBezierCurve3:Pl,SplineCurve:Il}),Lu=class extends ri{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ll[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),i=this.getCurveLengths(),s=0;for(;s<i.length;){if(i[s]>=n){let a=i[s]-n,o=this.curves[s],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}s++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,i=this.curves.length;n<i;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let i=0,s=this.curves;i<s.length;i++){let a=s[i],o=a.isEllipseCurve?2*e:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(new Ll[i.type]().fromJSON(i))}return this}},Ja=class extends Lu{constructor(e){super(),this.type="Path",this.currentPoint=new se,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Rl(this.currentPoint.clone(),new se(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,i){let s=new Cl(this.currentPoint.clone(),new se(e,t),new se(n,i));return this.curves.push(s),this.currentPoint.set(n,i),this}bezierCurveTo(e,t,n,i,s,a){let o=new Al(this.currentPoint.clone(),new se(e,t),new se(n,i),new se(s,a));return this.curves.push(o),this.currentPoint.set(s,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Il(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,i,s,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,i,s,a),this}absarc(e,t,n,i,s,a){return this.absellipse(e,t,n,n,i,s,a),this}ellipse(e,t,n,i,s,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,i,s,a,o,l),this}absellipse(e,t,n,i,s,a,o,l){let c=new Ka(e,t,n,i,s,a,o,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Dl=class r extends it{constructor(e=[new se(0,-.5),new se(.5,0),new se(0,.5)],t=12,n=0,i=2*Math.PI){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:i},t=Math.floor(t),i=sn(i,0,2*Math.PI);let s=[],a=[],o=[],l=[],c=[],h=1/t,u=new w,d=new se,p=new w,f=new w,g=new w,m=0,b=0;for(let x=0;x<=e.length-1;x++)switch(x){case 0:m=e[x+1].x-e[x].x,b=e[x+1].y-e[x].y,p.x=1*b,p.y=-m,p.z=0*b,g.copy(p),p.normalize(),l.push(p.x,p.y,p.z);break;case e.length-1:l.push(g.x,g.y,g.z);break;default:m=e[x+1].x-e[x].x,b=e[x+1].y-e[x].y,p.x=1*b,p.y=-m,p.z=0*b,f.copy(p),p.x+=g.x,p.y+=g.y,p.z+=g.z,p.normalize(),l.push(p.x,p.y,p.z),g.copy(f)}for(let x=0;x<=t;x++){let v=n+x*h*i,y=Math.sin(v),A=Math.cos(v);for(let M=0;M<=e.length-1;M++){u.x=e[M].x*y,u.y=e[M].y,u.z=e[M].x*A,a.push(u.x,u.y,u.z),d.x=x/t,d.y=M/(e.length-1),o.push(d.x,d.y);let C=l[3*M+0]*y,D=l[3*M+1],k=l[3*M+0]*A;c.push(C,D,k)}}for(let x=0;x<t;x++)for(let v=0;v<e.length-1;v++){let y=v+x*e.length,A=y,M=y+e.length,C=y+e.length+1,D=y+1;s.push(A,M,D),s.push(C,D,M)}this.setIndex(s),this.setAttribute("position",new He(a,3)),this.setAttribute("uv",new He(o,2)),this.setAttribute("normal",new He(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.points,e.segments,e.phiStart,e.phiLength)}},Ci=class r extends Dl{constructor(e=1,t=1,n=4,i=8){let s=new Ja;s.absarc(0,-t/2,e,1.5*Math.PI,0),s.absarc(0,t/2,e,0,.5*Math.PI),super(s.getPoints(n),i),this.type="CapsuleGeometry",this.parameters={radius:e,length:t,capSegments:n,radialSegments:i}}static fromJSON(e){return new r(e.radius,e.length,e.capSegments,e.radialSegments)}},Pi=class r extends it{constructor(e=1,t=32,n=0,i=2*Math.PI){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:i},t=Math.max(3,t);let s=[],a=[],o=[],l=[],c=new w,h=new se;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=t;u++,d+=3){let p=n+u/t*i;c.x=e*Math.cos(p),c.y=e*Math.sin(p),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[d]/e+1)/2,h.y=(a[d+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)s.push(u,u+1,0);this.setIndex(s),this.setAttribute("position",new He(a,3)),this.setAttribute("normal",new He(o,3)),this.setAttribute("uv",new He(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.segments,e.thetaStart,e.thetaLength)}},tn=class r extends it{constructor(e=1,t=1,n=1,i=32,s=1,a=!1,o=0,l=2*Math.PI){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:l};let c=this;i=Math.floor(i),s=Math.floor(s);let h=[],u=[],d=[],p=[],f=0,g=[],m=n/2,b=0;function x(v){let y=f,A=new se,M=new w,C=0,D=v===!0?e:t,k=v===!0?1:-1;for(let j=1;j<=i;j++)u.push(0,m*k,0),d.push(0,k,0),p.push(.5,.5),f++;let H=f;for(let j=0;j<=i;j++){let B=j/i*l+o,K=Math.cos(B),q=Math.sin(B);M.x=D*q,M.y=m*k,M.z=D*K,u.push(M.x,M.y,M.z),d.push(0,k,0),A.x=.5*K+.5,A.y=.5*q*k+.5,p.push(A.x,A.y),f++}for(let j=0;j<i;j++){let B=y+j,K=H+j;v===!0?h.push(K,K+1,B):h.push(K+1,K,B),C+=3}c.addGroup(b,C,v===!0?1:2),b+=C}(function(){let v=new w,y=new w,A=0,M=(t-e)/n;for(let C=0;C<=s;C++){let D=[],k=C/s,H=k*(t-e)+e;for(let j=0;j<=i;j++){let B=j/i,K=B*l+o,q=Math.sin(K),ne=Math.cos(K);y.x=H*q,y.y=-k*n+m,y.z=H*ne,u.push(y.x,y.y,y.z),v.set(q,M,ne).normalize(),d.push(v.x,v.y,v.z),p.push(B,1-k),D.push(f++)}g.push(D)}for(let C=0;C<i;C++)for(let D=0;D<s;D++){let k=g[D][C],H=g[D+1][C],j=g[D+1][C+1],B=g[D][C+1];(e>0||D!==0)&&(h.push(k,H,B),A+=3),(t>0||D!==s-1)&&(h.push(H,j,B),A+=3)}c.addGroup(b,A,0),b+=A})(),a===!1&&(e>0&&x(!0),t>0&&x(!1)),this.setIndex(h),this.setAttribute("position",new He(u,3)),this.setAttribute("normal",new He(d,3)),this.setAttribute("uv",new He(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},wn=class r extends tn{constructor(e=1,t=1,n=32,i=1,s=!1,a=0,o=2*Math.PI){super(0,e,t,n,i,s,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:i,openEnded:s,thetaStart:a,thetaLength:o}}static fromJSON(e){return new r(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Zr=class r extends it{constructor(e=[],t=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:i};let s=[],a=[];function o(d,p,f,g){let m=g+1,b=[];for(let x=0;x<=m;x++){b[x]=[];let v=d.clone().lerp(f,x/m),y=p.clone().lerp(f,x/m),A=m-x;for(let M=0;M<=A;M++)b[x][M]=M===0&&x===m?v:v.clone().lerp(y,M/A)}for(let x=0;x<m;x++)for(let v=0;v<2*(m-x)-1;v++){let y=Math.floor(v/2);v%2==0?(l(b[x][y+1]),l(b[x+1][y]),l(b[x][y])):(l(b[x][y+1]),l(b[x+1][y+1]),l(b[x+1][y]))}}function l(d){s.push(d.x,d.y,d.z)}function c(d,p){let f=3*d;p.x=e[f+0],p.y=e[f+1],p.z=e[f+2]}function h(d,p,f,g){g<0&&d.x===1&&(a[p]=d.x-1),f.x===0&&f.z===0&&(a[p]=g/2/Math.PI+.5)}function u(d){return Math.atan2(d.z,-d.x)}(function(d){let p=new w,f=new w,g=new w;for(let m=0;m<t.length;m+=3)c(t[m+0],p),c(t[m+1],f),c(t[m+2],g),o(p,f,g,d)})(i),function(d){let p=new w;for(let f=0;f<s.length;f+=3)p.x=s[f+0],p.y=s[f+1],p.z=s[f+2],p.normalize().multiplyScalar(d),s[f+0]=p.x,s[f+1]=p.y,s[f+2]=p.z}(n),function(){let d=new w;for(let f=0;f<s.length;f+=3){d.x=s[f+0],d.y=s[f+1],d.z=s[f+2];let g=u(d)/2/Math.PI+.5,m=(p=d,Math.atan2(-p.y,Math.sqrt(p.x*p.x+p.z*p.z))/Math.PI+.5);a.push(g,1-m)}var p;(function(){let f=new w,g=new w,m=new w,b=new w,x=new se,v=new se,y=new se;for(let A=0,M=0;A<s.length;A+=9,M+=6){f.set(s[A+0],s[A+1],s[A+2]),g.set(s[A+3],s[A+4],s[A+5]),m.set(s[A+6],s[A+7],s[A+8]),x.set(a[M+0],a[M+1]),v.set(a[M+2],a[M+3]),y.set(a[M+4],a[M+5]),b.copy(f).add(g).add(m).divideScalar(3);let C=u(b);h(x,M+0,f,C),h(v,M+2,g,C),h(y,M+4,m,C)}})(),function(){for(let f=0;f<a.length;f+=6){let g=a[f+0],m=a[f+2],b=a[f+4],x=Math.max(g,m,b),v=Math.min(g,m,b);x>.9&&v<.1&&(g<.2&&(a[f+0]+=1),m<.2&&(a[f+2]+=1),b<.2&&(a[f+4]+=1))}}()}(),this.setAttribute("position",new He(s,3)),this.setAttribute("normal",new He(s.slice(),3)),this.setAttribute("uv",new He(a,2)),i===0?this.computeVertexNormals():this.normalizeNormals()}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.vertices,e.indices,e.radius,e.details)}},Du=class r extends Zr{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,i=1/n;super([-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-i,-n,0,-i,n,0,i,-n,0,i,n,-i,-n,0,-i,n,0,i,-n,0,i,n,0,-n,0,-i,n,0,-i,-n,0,i,n,0,i],[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9],e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new r(e.radius,e.detail)}},$o=new w,el=new w,Rh=new w,tl=new Xi,Uu=class extends it{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let i=Math.pow(10,4),s=Math.cos(Ns*t),a=e.getIndex(),o=e.getAttribute("position"),l=a?a.count:o.count,c=[0,0,0],h=["a","b","c"],u=new Array(3),d={},p=[];for(let f=0;f<l;f+=3){a?(c[0]=a.getX(f),c[1]=a.getX(f+1),c[2]=a.getX(f+2)):(c[0]=f,c[1]=f+1,c[2]=f+2);let{a:g,b:m,c:b}=tl;if(g.fromBufferAttribute(o,c[0]),m.fromBufferAttribute(o,c[1]),b.fromBufferAttribute(o,c[2]),tl.getNormal(Rh),u[0]=`${Math.round(g.x*i)},${Math.round(g.y*i)},${Math.round(g.z*i)}`,u[1]=`${Math.round(m.x*i)},${Math.round(m.y*i)},${Math.round(m.z*i)}`,u[2]=`${Math.round(b.x*i)},${Math.round(b.y*i)},${Math.round(b.z*i)}`,u[0]!==u[1]&&u[1]!==u[2]&&u[2]!==u[0])for(let x=0;x<3;x++){let v=(x+1)%3,y=u[x],A=u[v],M=tl[h[x]],C=tl[h[v]],D=`${y}_${A}`,k=`${A}_${y}`;k in d&&d[k]?(Rh.dot(d[k].normal)<=s&&(p.push(M.x,M.y,M.z),p.push(C.x,C.y,C.z)),d[k]=null):D in d||(d[D]={index0:c[x],index1:c[v],normal:Rh.clone()})}}for(let f in d)if(d[f]){let{index0:g,index1:m}=d[f];$o.fromBufferAttribute(o,g),el.fromBufferAttribute(o,m),p.push($o.x,$o.y,$o.z),p.push(el.x,el.y,el.z)}this.setAttribute("position",new He(p,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},Ul=class extends Ja{constructor(e){super(e),this.uuid=ti(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,i=this.holes.length;n<i;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let i=this.holes[t];e.holes.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(new Ja().fromJSON(i))}return this}},Mx=function(r,e,t=2){let n=e&&e.length,i=n?e[0]*t:r.length,s=Ff(r,0,i,t,!0),a=[];if(!s||s.next===s.prev)return a;let o,l,c,h,u,d,p;if(n&&(s=function(f,g,m,b){let x=[],v,y,A,M,C;for(v=0,y=g.length;v<y;v++)A=g[v]*b,M=v<y-1?g[v+1]*b:f.length,C=Ff(f,A,M,b,!1),C===C.next&&(C.steiner=!0),x.push(Px(C));for(x.sort(Ax),v=0;v<x.length;v++)m=Rx(x[v],m);return m}(r,e,s,t)),r.length>80*t){o=c=r[0],l=h=r[1];for(let f=t;f<i;f+=t)u=r[f],d=r[f+1],u<o&&(o=u),d<l&&(l=d),u>c&&(c=u),d>h&&(h=d);p=Math.max(c-o,h-l),p=p!==0?32767/p:0}return Za(s,a,t,o,l,p,0),a};function Ff(r,e,t,n,i){let s,a;if(i===function(o,l,c,h){let u=0;for(let d=l,p=c-h;d<c;d+=h)u+=(o[p]-o[d])*(o[d+1]+o[p+1]),p=d;return u}(r,e,t,n)>0)for(s=e;s<t;s+=n)a=zf(s,r[s],r[s+1],a);else for(s=t-n;s>=e;s-=n)a=zf(s,r[s],r[s+1],a);return a&&$l(a,a.next)&&($a(a),a=a.next),a}function Qr(r,e){if(!r)return r;e||(e=r);let t,n=r;do if(t=!1,n.steiner||!$l(n,n.next)&&Ht(n.prev,n,n.next)!==0)n=n.next;else{if($a(n),n=e=n.prev,n===n.next)break;t=!0}while(t||n!==e);return e}function Za(r,e,t,n,i,s,a){if(!r)return;!a&&s&&function(h,u,d,p){let f=h;do f.z===0&&(f.z=Nu(f.x,f.y,u,d,p)),f.prevZ=f.prev,f.nextZ=f.next,f=f.next;while(f!==h);f.prevZ.nextZ=null,f.prevZ=null,function(g){let m,b,x,v,y,A,M,C,D=1;do{for(b=g,g=null,y=null,A=0;b;){for(A++,x=b,M=0,m=0;m<D&&(M++,x=x.nextZ,x);m++);for(C=D;M>0||C>0&&x;)M!==0&&(C===0||!x||b.z<=x.z)?(v=b,b=b.nextZ,M--):(v=x,x=x.nextZ,C--),y?y.nextZ=v:g=v,v.prevZ=y,y=v;b=x}y.nextZ=null,D*=2}while(A>1)}(f)}(r,n,i,s);let o,l,c=r;for(;r.prev!==r.next;)if(o=r.prev,l=r.next,s?wx(r,n,i,s):Sx(r))e.push(o.i/t|0),e.push(r.i/t|0),e.push(l.i/t|0),$a(r),r=l.next,c=l.next;else if((r=l)===c){a?a===1?Za(r=Tx(Qr(r),e,t),e,t,n,i,s,2):a===2&&Ex(r,e,t,n,i,s):Za(Qr(r),e,t,n,i,s,1);break}}function Sx(r){let e=r.prev,t=r,n=r.next;if(Ht(e,t,n)>=0)return!1;let i=e.x,s=t.x,a=n.x,o=e.y,l=t.y,c=n.y,h=i<s?i<a?i:a:s<a?s:a,u=o<l?o<c?o:c:l<c?l:c,d=i>s?i>a?i:a:s>a?s:a,p=o>l?o>c?o:c:l>c?l:c,f=n.next;for(;f!==e;){if(f.x>=h&&f.x<=d&&f.y>=u&&f.y<=p&&Us(i,o,s,l,a,c,f.x,f.y)&&Ht(f.prev,f,f.next)>=0)return!1;f=f.next}return!0}function wx(r,e,t,n){let i=r.prev,s=r,a=r.next;if(Ht(i,s,a)>=0)return!1;let o=i.x,l=s.x,c=a.x,h=i.y,u=s.y,d=a.y,p=o<l?o<c?o:c:l<c?l:c,f=h<u?h<d?h:d:u<d?u:d,g=o>l?o>c?o:c:l>c?l:c,m=h>u?h>d?h:d:u>d?u:d,b=Nu(p,f,e,t,n),x=Nu(g,m,e,t,n),v=r.prevZ,y=r.nextZ;for(;v&&v.z>=b&&y&&y.z<=x;){if(v.x>=p&&v.x<=g&&v.y>=f&&v.y<=m&&v!==i&&v!==a&&Us(o,h,l,u,c,d,v.x,v.y)&&Ht(v.prev,v,v.next)>=0||(v=v.prevZ,y.x>=p&&y.x<=g&&y.y>=f&&y.y<=m&&y!==i&&y!==a&&Us(o,h,l,u,c,d,y.x,y.y)&&Ht(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;v&&v.z>=b;){if(v.x>=p&&v.x<=g&&v.y>=f&&v.y<=m&&v!==i&&v!==a&&Us(o,h,l,u,c,d,v.x,v.y)&&Ht(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;y&&y.z<=x;){if(y.x>=p&&y.x<=g&&y.y>=f&&y.y<=m&&y!==i&&y!==a&&Us(o,h,l,u,c,d,y.x,y.y)&&Ht(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function Tx(r,e,t){let n=r;do{let i=n.prev,s=n.next.next;!$l(i,s)&&wm(i,n,n.next,s)&&Qa(i,s)&&Qa(s,i)&&(e.push(i.i/t|0),e.push(n.i/t|0),e.push(s.i/t|0),$a(n),$a(n.next),n=r=s),n=n.next}while(n!==r);return Qr(n)}function Ex(r,e,t,n,i,s){let a=r;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Ix(a,o)){let l=Tm(a,o);return a=Qr(a,a.next),l=Qr(l,l.next),Za(a,e,t,n,i,s,0),void Za(l,e,t,n,i,s,0)}o=o.next}a=a.next}while(a!==r)}function Ax(r,e){return r.x-e.x}function Rx(r,e){let t=function(i,s){let a,o=s,l=-1/0,c=i.x,h=i.y;do{if(h<=o.y&&h>=o.next.y&&o.next.y!==o.y){let m=o.x+(h-o.y)*(o.next.x-o.x)/(o.next.y-o.y);if(m<=c&&m>l&&(l=m,a=o.x<o.next.x?o:o.next,m===c))return a}o=o.next}while(o!==s);if(!a)return null;let u=a,d=a.x,p=a.y,f,g=1/0;o=a;do c>=o.x&&o.x>=d&&c!==o.x&&Us(h<p?c:l,h,d,p,h<p?l:c,h,o.x,o.y)&&(f=Math.abs(h-o.y)/(c-o.x),Qa(o,i)&&(f<g||f===g&&(o.x>a.x||o.x===a.x&&Cx(a,o)))&&(a=o,g=f)),o=o.next;while(o!==u);return a}(r,e);if(!t)return e;let n=Tm(t,r);return Qr(n,n.next),Qr(t,t.next)}function Cx(r,e){return Ht(r.prev,r,e.prev)<0&&Ht(e.next,r,r.next)<0}function Nu(r,e,t,n,i){return(r=1431655765&((r=858993459&((r=252645135&((r=16711935&((r=(r-t)*i|0)|r<<8))|r<<4))|r<<2))|r<<1))|(e=1431655765&((e=858993459&((e=252645135&((e=16711935&((e=(e-n)*i|0)|e<<8))|e<<4))|e<<2))|e<<1))<<1}function Px(r){let e=r,t=r;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==r);return t}function Us(r,e,t,n,i,s,a,o){return(i-a)*(e-o)>=(r-a)*(s-o)&&(r-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(s-o)>=(i-a)*(n-o)}function Ix(r,e){return r.next.i!==e.i&&r.prev.i!==e.i&&!function(t,n){let i=t;do{if(i.i!==t.i&&i.next.i!==t.i&&i.i!==n.i&&i.next.i!==n.i&&wm(i,i.next,t,n))return!0;i=i.next}while(i!==t);return!1}(r,e)&&(Qa(r,e)&&Qa(e,r)&&function(t,n){let i=t,s=!1,a=(t.x+n.x)/2,o=(t.y+n.y)/2;do i.y>o!=i.next.y>o&&i.next.y!==i.y&&a<(i.next.x-i.x)*(o-i.y)/(i.next.y-i.y)+i.x&&(s=!s),i=i.next;while(i!==t);return s}(r,e)&&(Ht(r.prev,r,e.prev)||Ht(r,e.prev,e))||$l(r,e)&&Ht(r.prev,r,r.next)>0&&Ht(e.prev,e,e.next)>0)}function Ht(r,e,t){return(e.y-r.y)*(t.x-e.x)-(e.x-r.x)*(t.y-e.y)}function $l(r,e){return r.x===e.x&&r.y===e.y}function wm(r,e,t,n){let i=il(Ht(r,e,t)),s=il(Ht(r,e,n)),a=il(Ht(t,n,r)),o=il(Ht(t,n,e));return i!==s&&a!==o||!(i!==0||!nl(r,t,e))||!(s!==0||!nl(r,n,e))||!(a!==0||!nl(t,r,n))||!(o!==0||!nl(t,e,n))}function nl(r,e,t){return e.x<=Math.max(r.x,t.x)&&e.x>=Math.min(r.x,t.x)&&e.y<=Math.max(r.y,t.y)&&e.y>=Math.min(r.y,t.y)}function il(r){return r>0?1:r<0?-1:0}function Qa(r,e){return Ht(r.prev,r,r.next)<0?Ht(r,e,r.next)>=0&&Ht(r,r.prev,e)>=0:Ht(r,e,r.prev)<0||Ht(r,r.next,e)<0}function Tm(r,e){let t=new ku(r.i,r.x,r.y),n=new ku(e.i,e.x,e.y),i=r.next,s=e.prev;return r.next=e,e.prev=r,t.next=i,i.prev=t,n.next=t,t.prev=n,s.next=n,n.prev=s,n}function zf(r,e,t,n){let i=new ku(r,e,t);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function $a(r){r.next.prev=r.prev,r.prev.next=r.next,r.prevZ&&(r.prevZ.nextZ=r.nextZ),r.nextZ&&(r.nextZ.prevZ=r.prevZ)}function ku(r,e,t){this.i=r,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}var Sr=class r{static area(e){let t=e.length,n=0;for(let i=t-1,s=0;s<t;i=s++)n+=e[i].x*e[s].y-e[s].x*e[i].y;return .5*n}static isClockWise(e){return r.area(e)<0}static triangulateShape(e,t){let n=[],i=[],s=[];Bf(e),Hf(n,e);let a=e.length;t.forEach(Bf);for(let l=0;l<t.length;l++)i.push(a),a+=t[l].length,Hf(n,t[l]);let o=Mx(n,i);for(let l=0;l<o.length;l+=3)s.push(o.slice(l,l+3));return s}};function Bf(r){let e=r.length;e>2&&r[e-1].equals(r[0])&&r.pop()}function Hf(r,e){for(let t=0;t<e.length;t++)r.push(e[t].x),r.push(e[t].y)}var Ou=class r extends it{constructor(e=new Ul([new se(.5,.5),new se(-.5,.5),new se(-.5,-.5),new se(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,i=[],s=[];for(let o=0,l=e.length;o<l;o++)a(e[o]);function a(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,d=t.bevelEnabled===void 0||t.bevelEnabled,p=t.bevelThickness!==void 0?t.bevelThickness:.2,f=t.bevelSize!==void 0?t.bevelSize:p-.1,g=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,b=t.extrudePath,x=t.UVGenerator!==void 0?t.UVGenerator:Lx,v,y,A,M,C,D=!1;b&&(v=b.getSpacedPoints(h),D=!0,d=!1,y=b.computeFrenetFrames(h,!1),A=new w,M=new w,C=new w),d||(m=0,p=0,f=0,g=0);let k=o.extractPoints(c),H=k.shape,j=k.holes;if(!Sr.isClockWise(H)){H=H.reverse();for(let N=0,I=j.length;N<I;N++){let U=j[N];Sr.isClockWise(U)&&(j[N]=U.reverse())}}let B=Sr.triangulateShape(H,j),K=H;for(let N=0,I=j.length;N<I;N++){let U=j[N];H=H.concat(U)}function q(N,I,U){return I||console.error("THREE.ExtrudeGeometry: vec does not exist"),N.clone().addScaledVector(I,U)}let ne=H.length,V=B.length;function Q(N,I,U){let S,L,z,$=N.x-I.x,F=N.y-I.y,ee=U.x-N.x,re=U.y-N.y,le=$*$+F*F,Ae=$*re-F*ee;if(Math.abs(Ae)>Number.EPSILON){let xe=Math.sqrt(le),Be=Math.sqrt(ee*ee+re*re),qe=I.x-F/xe,$e=I.y+$/xe,tt=((U.x-re/Be-qe)*re-(U.y+ee/Be-$e)*ee)/($*re-F*ee);S=qe+$*tt-N.x,L=$e+F*tt-N.y;let Ne=S*S+L*L;if(Ne<=2)return new se(S,L);z=Math.sqrt(Ne/2)}else{let xe=!1;$>Number.EPSILON?ee>Number.EPSILON&&(xe=!0):$<-Number.EPSILON?ee<-Number.EPSILON&&(xe=!0):Math.sign(F)===Math.sign(re)&&(xe=!0),xe?(S=-F,L=$,z=Math.sqrt(le)):(S=$,L=F,z=Math.sqrt(le/2))}return new se(S/z,L/z)}let Z=[];for(let N=0,I=K.length,U=I-1,S=N+1;N<I;N++,U++,S++)U===I&&(U=0),S===I&&(S=0),Z[N]=Q(K[N],K[U],K[S]);let ge=[],Ee,ae=Z.concat();for(let N=0,I=j.length;N<I;N++){let U=j[N];Ee=[];for(let S=0,L=U.length,z=L-1,$=S+1;S<L;S++,z++,$++)z===L&&(z=0),$===L&&($=0),Ee[S]=Q(U[S],U[z],U[$]);ge.push(Ee),ae=ae.concat(Ee)}for(let N=0;N<m;N++){let I=N/m,U=p*Math.cos(I*Math.PI/2),S=f*Math.sin(I*Math.PI/2)+g;for(let L=0,z=K.length;L<z;L++){let $=q(K[L],Z[L],S);Te($.x,$.y,-U)}for(let L=0,z=j.length;L<z;L++){let $=j[L];Ee=ge[L];for(let F=0,ee=$.length;F<ee;F++){let re=q($[F],Ee[F],S);Te(re.x,re.y,-U)}}}let ue=f+g;for(let N=0;N<ne;N++){let I=d?q(H[N],ae[N],ue):H[N];D?(M.copy(y.normals[0]).multiplyScalar(I.x),A.copy(y.binormals[0]).multiplyScalar(I.y),C.copy(v[0]).add(M).add(A),Te(C.x,C.y,C.z)):Te(I.x,I.y,0)}for(let N=1;N<=h;N++)for(let I=0;I<ne;I++){let U=d?q(H[I],ae[I],ue):H[I];D?(M.copy(y.normals[N]).multiplyScalar(U.x),A.copy(y.binormals[N]).multiplyScalar(U.y),C.copy(v[N]).add(M).add(A),Te(C.x,C.y,C.z)):Te(U.x,U.y,u/h*N)}for(let N=m-1;N>=0;N--){let I=N/m,U=p*Math.cos(I*Math.PI/2),S=f*Math.sin(I*Math.PI/2)+g;for(let L=0,z=K.length;L<z;L++){let $=q(K[L],Z[L],S);Te($.x,$.y,u+U)}for(let L=0,z=j.length;L<z;L++){let $=j[L];Ee=ge[L];for(let F=0,ee=$.length;F<ee;F++){let re=q($[F],Ee[F],S);D?Te(re.x,re.y+v[h-1].y,v[h-1].x+U):Te(re.x,re.y,u+U)}}}function be(N,I){let U=N.length;for(;--U>=0;){let S=U,L=U-1;L<0&&(L=N.length-1);for(let z=0,$=h+2*m;z<$;z++){let F=ne*z,ee=ne*(z+1);R(I+S+F,I+L+F,I+L+ee,I+S+ee)}}}function Te(N,I,U){l.push(N),l.push(I),l.push(U)}function _e(N,I,U){E(N),E(I),E(U);let S=i.length/3,L=x.generateTopUV(n,i,S-3,S-2,S-1);O(L[0]),O(L[1]),O(L[2])}function R(N,I,U,S){E(N),E(I),E(S),E(I),E(U),E(S);let L=i.length/3,z=x.generateSideWallUV(n,i,L-6,L-3,L-2,L-1);O(z[0]),O(z[1]),O(z[3]),O(z[1]),O(z[2]),O(z[3])}function E(N){i.push(l[3*N+0]),i.push(l[3*N+1]),i.push(l[3*N+2])}function O(N){s.push(N.x),s.push(N.y)}(function(){let N=i.length/3;if(d){let I=0,U=ne*I;for(let S=0;S<V;S++){let L=B[S];_e(L[2]+U,L[1]+U,L[0]+U)}I=h+2*m,U=ne*I;for(let S=0;S<V;S++){let L=B[S];_e(L[0]+U,L[1]+U,L[2]+U)}}else{for(let I=0;I<V;I++){let U=B[I];_e(U[2],U[1],U[0])}for(let I=0;I<V;I++){let U=B[I];_e(U[0]+ne*h,U[1]+ne*h,U[2]+ne*h)}}n.addGroup(N,i.length/3-N,0)})(),function(){let N=i.length/3,I=0;be(K,I),I+=K.length;for(let U=0,S=j.length;U<S;U++){let L=j[U];be(L,I),I+=L.length}n.addGroup(N,i.length/3-N,1)}()}this.setAttribute("position",new He(i,3)),this.setAttribute("uv",new He(s,2)),this.computeVertexNormals()}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return function(t,n,i){if(i.shapes=[],Array.isArray(t))for(let s=0,a=t.length;s<a;s++){let o=t[s];i.shapes.push(o.uuid)}else i.shapes.push(t.uuid);return i.options=Object.assign({},n),n.extrudePath!==void 0&&(i.options.extrudePath=n.extrudePath.toJSON()),i}(this.parameters.shapes,this.parameters.options,e)}static fromJSON(e,t){let n=[];for(let s=0,a=e.shapes.length;s<a;s++){let o=t[e.shapes[s]];n.push(o)}let i=e.options.extrudePath;return i!==void 0&&(e.options.extrudePath=new Ll[i.type]().fromJSON(i)),new r(n,e.options)}},Lx={generateTopUV:function(r,e,t,n,i){let s=e[3*t],a=e[3*t+1],o=e[3*n],l=e[3*n+1],c=e[3*i],h=e[3*i+1];return[new se(s,a),new se(o,l),new se(c,h)]},generateSideWallUV:function(r,e,t,n,i,s){let a=e[3*t],o=e[3*t+1],l=e[3*t+2],c=e[3*n],h=e[3*n+1],u=e[3*n+2],d=e[3*i],p=e[3*i+1],f=e[3*i+2],g=e[3*s],m=e[3*s+1],b=e[3*s+2];return Math.abs(o-h)<Math.abs(a-c)?[new se(a,1-l),new se(c,1-u),new se(d,1-f),new se(g,1-b)]:[new se(o,1-l),new se(h,1-u),new se(p,1-f),new se(m,1-b)]}},eo=class r extends Zr{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2;super([-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new r(e.radius,e.detail)}},Fu=class r extends Zr{constructor(e=1,t=0){super([1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2],e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new r(e.radius,e.detail)}},$r=class r extends it{constructor(e=.5,t=1,n=32,i=1,s=0,a=2*Math.PI){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:i,thetaStart:s,thetaLength:a},n=Math.max(3,n);let o=[],l=[],c=[],h=[],u=e,d=(t-e)/(i=Math.max(1,i)),p=new w,f=new se;for(let g=0;g<=i;g++){for(let m=0;m<=n;m++){let b=s+m/n*a;p.x=u*Math.cos(b),p.y=u*Math.sin(b),l.push(p.x,p.y,p.z),c.push(0,0,1),f.x=(p.x/t+1)/2,f.y=(p.y/t+1)/2,h.push(f.x,f.y)}u+=d}for(let g=0;g<i;g++){let m=g*(n+1);for(let b=0;b<n;b++){let x=b+m,v=x,y=x+n+1,A=x+n+2,M=x+1;o.push(v,y,M),o.push(y,A,M)}}this.setIndex(o),this.setAttribute("position",new He(l,3)),this.setAttribute("normal",new He(c,3)),this.setAttribute("uv",new He(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},zu=class r extends it{constructor(e=new Ul([new se(0,.5),new se(-.5,-.5),new se(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],i=[],s=[],a=[],o=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let h=0;h<e.length;h++)c(e[h]),this.addGroup(o,l,h),o+=l,l=0;function c(h){let u=i.length/3,d=h.extractPoints(t),p=d.shape,f=d.holes;Sr.isClockWise(p)===!1&&(p=p.reverse());for(let m=0,b=f.length;m<b;m++){let x=f[m];Sr.isClockWise(x)===!0&&(f[m]=x.reverse())}let g=Sr.triangulateShape(p,f);for(let m=0,b=f.length;m<b;m++){let x=f[m];p=p.concat(x)}for(let m=0,b=p.length;m<b;m++){let x=p[m];i.push(x.x,x.y,0),s.push(0,0,1),a.push(x.x,x.y)}for(let m=0,b=g.length;m<b;m++){let x=g[m],v=x[0]+u,y=x[1]+u,A=x[2]+u;n.push(v,y,A),l+=3}}this.setIndex(n),this.setAttribute("position",new He(i,3)),this.setAttribute("normal",new He(s,3)),this.setAttribute("uv",new He(a,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return function(t,n){if(n.shapes=[],Array.isArray(t))for(let i=0,s=t.length;i<s;i++){let a=t[i];n.shapes.push(a.uuid)}else n.shapes.push(t.uuid);return n}(this.parameters.shapes,e)}static fromJSON(e,t){let n=[];for(let i=0,s=e.shapes.length;i<s;i++){let a=t[e.shapes[i]];n.push(a)}return new r(n,e.curveSegments)}},Xe=class r extends it{constructor(e=1,t=32,n=16,i=0,s=2*Math.PI,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:s,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new w,d=new w,p=[],f=[],g=[],m=[];for(let b=0;b<=n;b++){let x=[],v=b/n,y=0;b===0&&a===0?y=.5/t:b===n&&l===Math.PI&&(y=-.5/t);for(let A=0;A<=t;A++){let M=A/t;u.x=-e*Math.cos(i+M*s)*Math.sin(a+v*o),u.y=e*Math.cos(a+v*o),u.z=e*Math.sin(i+M*s)*Math.sin(a+v*o),f.push(u.x,u.y,u.z),d.copy(u).normalize(),g.push(d.x,d.y,d.z),m.push(M+y,1-v),x.push(c++)}h.push(x)}for(let b=0;b<n;b++)for(let x=0;x<t;x++){let v=h[b][x+1],y=h[b][x],A=h[b+1][x],M=h[b+1][x+1];(b!==0||a>0)&&p.push(v,y,M),(b!==n-1||l<Math.PI)&&p.push(y,A,M)}this.setIndex(p),this.setAttribute("position",new He(f,3)),this.setAttribute("normal",new He(g,3)),this.setAttribute("uv",new He(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},to=class r extends Zr{constructor(e=1,t=0){super([1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],[2,1,0,0,3,2,1,3,0,2,3,1],e,t),this.type="TetrahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new r(e.radius,e.detail)}},$i=class r extends it{constructor(e=1,t=.4,n=12,i=48,s=2*Math.PI){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:s},n=Math.floor(n),i=Math.floor(i);let a=[],o=[],l=[],c=[],h=new w,u=new w,d=new w;for(let p=0;p<=n;p++)for(let f=0;f<=i;f++){let g=f/i*s,m=p/n*Math.PI*2;u.x=(e+t*Math.cos(m))*Math.cos(g),u.y=(e+t*Math.cos(m))*Math.sin(g),u.z=t*Math.sin(m),o.push(u.x,u.y,u.z),h.x=e*Math.cos(g),h.y=e*Math.sin(g),d.subVectors(u,h).normalize(),l.push(d.x,d.y,d.z),c.push(f/i),c.push(p/n)}for(let p=1;p<=n;p++)for(let f=1;f<=i;f++){let g=(i+1)*p+f-1,m=(i+1)*(p-1)+f-1,b=(i+1)*(p-1)+f,x=(i+1)*p+f;a.push(g,m,x),a.push(m,b,x)}this.setIndex(a),this.setAttribute("position",new He(o,3)),this.setAttribute("normal",new He(l,3)),this.setAttribute("uv",new He(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}},Bu=class r extends it{constructor(e=1,t=.4,n=64,i=8,s=2,a=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:e,tube:t,tubularSegments:n,radialSegments:i,p:s,q:a},n=Math.floor(n),i=Math.floor(i);let o=[],l=[],c=[],h=[],u=new w,d=new w,p=new w,f=new w,g=new w,m=new w,b=new w;for(let v=0;v<=n;++v){let y=v/n*s*Math.PI*2;x(y,s,a,e,p),x(y+.01,s,a,e,f),m.subVectors(f,p),b.addVectors(f,p),g.crossVectors(m,b),b.crossVectors(g,m),g.normalize(),b.normalize();for(let A=0;A<=i;++A){let M=A/i*Math.PI*2,C=-t*Math.cos(M),D=t*Math.sin(M);u.x=p.x+(C*b.x+D*g.x),u.y=p.y+(C*b.y+D*g.y),u.z=p.z+(C*b.z+D*g.z),l.push(u.x,u.y,u.z),d.subVectors(u,p).normalize(),c.push(d.x,d.y,d.z),h.push(v/n),h.push(A/i)}}for(let v=1;v<=n;v++)for(let y=1;y<=i;y++){let A=(i+1)*(v-1)+(y-1),M=(i+1)*v+(y-1),C=(i+1)*v+y,D=(i+1)*(v-1)+y;o.push(A,M,D),o.push(M,C,D)}function x(v,y,A,M,C){let D=Math.cos(v),k=Math.sin(v),H=A/y*v,j=Math.cos(H);C.x=M*(2+j)*.5*D,C.y=M*(2+j)*k*.5,C.z=M*Math.sin(H)*.5}this.setIndex(o),this.setAttribute("position",new He(l,3)),this.setAttribute("normal",new He(c,3)),this.setAttribute("uv",new He(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.tube,e.tubularSegments,e.radialSegments,e.p,e.q)}},$s=class r extends it{constructor(e=new Pl(new w(-1,-1,0),new w(-1,1,0),new w(1,1,0)),t=64,n=1,i=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:i,closed:s};let a=e.computeFrenetFrames(t,s);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new w,l=new w,c=new se,h=new w,u=[],d=[],p=[],f=[];function g(m){h=e.getPointAt(m/t,h);let b=a.normals[m],x=a.binormals[m];for(let v=0;v<=i;v++){let y=v/i*Math.PI*2,A=Math.sin(y),M=-Math.cos(y);l.x=M*b.x+A*x.x,l.y=M*b.y+A*x.y,l.z=M*b.z+A*x.z,l.normalize(),d.push(l.x,l.y,l.z),o.x=h.x+n*l.x,o.y=h.y+n*l.y,o.z=h.z+n*l.z,u.push(o.x,o.y,o.z)}}(function(){for(let m=0;m<t;m++)g(m);g(s===!1?t:0),function(){for(let m=0;m<=t;m++)for(let b=0;b<=i;b++)c.x=m/t,c.y=b/i,p.push(c.x,c.y)}(),function(){for(let m=1;m<=t;m++)for(let b=1;b<=i;b++){let x=(i+1)*(m-1)+(b-1),v=(i+1)*m+(b-1),y=(i+1)*m+b,A=(i+1)*(m-1)+b;f.push(x,v,A),f.push(v,y,A)}}()})(),this.setIndex(f),this.setAttribute("position",new He(u,3)),this.setAttribute("normal",new He(d,3)),this.setAttribute("uv",new He(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new r(new Ll[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}},Hu=class extends it{constructor(e=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:e},e!==null){let t=[],n=new Set,i=new w,s=new w;if(e.index!==null){let a=e.attributes.position,o=e.index,l=e.groups;l.length===0&&(l=[{start:0,count:o.count,materialIndex:0}]);for(let c=0,h=l.length;c<h;++c){let u=l[c],d=u.start;for(let p=d,f=d+u.count;p<f;p+=3)for(let g=0;g<3;g++){let m=o.getX(p+g),b=o.getX(p+(g+1)%3);i.fromBufferAttribute(a,m),s.fromBufferAttribute(a,b),Gf(i,s,n)===!0&&(t.push(i.x,i.y,i.z),t.push(s.x,s.y,s.z))}}}else{let a=e.attributes.position;for(let o=0,l=a.count/3;o<l;o++)for(let c=0;c<3;c++){let h=3*o+c,u=3*o+(c+1)%3;i.fromBufferAttribute(a,h),s.fromBufferAttribute(a,u),Gf(i,s,n)===!0&&(t.push(i.x,i.y,i.z),t.push(s.x,s.y,s.z))}}this.setAttribute("position",new He(t,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}};function Gf(r,e,t){let n=`${r.x},${r.y},${r.z}-${e.x},${e.y},${e.z}`,i=`${e.x},${e.y},${e.z}-${r.x},${r.y},${r.z}`;return t.has(n)!==!0&&t.has(i)!==!0&&(t.add(n),t.add(i),!0)}var Zv=Object.freeze({__proto__:null,BoxGeometry:bn,CapsuleGeometry:Ci,CircleGeometry:Pi,ConeGeometry:wn,CylinderGeometry:tn,DodecahedronGeometry:Du,EdgesGeometry:Uu,ExtrudeGeometry:Ou,IcosahedronGeometry:eo,LatheGeometry:Dl,OctahedronGeometry:Fu,PlaneGeometry:Ai,PolyhedronGeometry:Zr,RingGeometry:$r,ShapeGeometry:zu,SphereGeometry:Xe,TetrahedronGeometry:to,TorusGeometry:$i,TorusKnotGeometry:Bu,TubeGeometry:$s,WireframeGeometry:Hu});var Nl=class extends Yt{static get type(){return"RawShaderMaterial"}constructor(e){super(e),this.isRawShaderMaterial=!0}},Qe=class extends Hn{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Re(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Re(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new se(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ii,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},jt=class extends Qe{static get type(){return"MeshPhysicalMaterial"}constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new se(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return sn(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Re(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Re(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Re(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};function rl(r,e,t){return!r||!t&&r.constructor===e?r:typeof e.BYTES_PER_ELEMENT=="number"?new e(r):Array.prototype.slice.call(r)}function Dx(r){return ArrayBuffer.isView(r)&&!(r instanceof DataView)}function Ux(r){let e=r.length,t=new Array(e);for(let n=0;n!==e;++n)t[n]=n;return t.sort(function(n,i){return r[n]-r[i]}),t}function Vf(r,e,t){let n=r.length,i=new r.constructor(n);for(let s=0,a=0;a!==n;++s){let o=t[s]*e;for(let l=0;l!==e;++l)i[a++]=r[o+l]}return i}function Em(r,e,t,n){let i=1,s=r[0];for(;s!==void 0&&s[n]===void 0;)s=r[i++];if(s===void 0)return;let a=s[n];if(a!==void 0)if(Array.isArray(a))do a=s[n],a!==void 0&&(e.push(s.time),t.push.apply(t,a)),s=r[i++];while(s!==void 0);else if(a.toArray!==void 0)do a=s[n],a!==void 0&&(e.push(s.time),a.toArray(t,t.length)),s=r[i++];while(s!==void 0);else do a=s[n],a!==void 0&&(e.push(s.time),t.push(a)),s=r[i++];while(s!==void 0)}var Er=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],s=t[n-1];e:{t:{let a;n:{i:if(!(e<i)){for(let o=n+2;;){if(i===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(s=i,i=t[++n],e<i)break t}a=t.length;break n}if(e>=s)break e;{let o=t[1];e<o&&(n=2,s=o);for(let l=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=s,s=t[--n-1],e>=s)break t}a=n,n=0}}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(i=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=e*i;for(let a=0;a!==i;++a)t[a]=n[s+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Gu=class extends Er{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ls,endingEnd:Ls}}intervalChanged_(e,t,n){let i=this.parameterPositions,s=e-2,a=e+1,o=i[s],l=i[a];if(o===void 0)switch(this.getSettings_().endingStart){case Ds:s=e,o=2*t-n;break;case hl:s=i.length-2,o=t+i[s]-i[s+1];break;default:s=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Ds:a=e,l=2*n-t;break;case hl:a=1,l=n+i[1]-i[0];break;default:a=e-1,l=t}let c=.5*(n-t),h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=s*h,this._offsetNext=a*h}interpolate_(e,t,n,i){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,p=this._weightNext,f=(n-t)/(i-t),g=f*f,m=g*f,b=-d*m+2*d*g-d*f,x=(1+d)*m+(-1.5-2*d)*g+(-.5+d)*f+1,v=(-1-p)*m+(1.5+p)*g+.5*f,y=p*m-p*g;for(let A=0;A!==o;++A)s[A]=b*a[h+A]+x*a[c+A]+v*a[l+A]+y*a[u+A];return s}},kl=class extends Er{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(n-t)/(i-t),u=1-h;for(let d=0;d!==o;++d)s[d]=a[c+d]*u+a[l+d]*h;return s}},Vu=class extends Er{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},ni=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=rl(t,this.TimeBufferType),this.values=rl(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:rl(e.times,Array),values:rl(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Vu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new kl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Gu(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Gs:t=this.InterpolantFactoryMethodDiscrete;break;case Vs:t=this.InterpolantFactoryMethodLinear;break;case Yc:t=this.InterpolantFactoryMethodSmooth}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0){if(e===this.DefaultInterpolation)throw new Error(n);this.setInterpolation(this.DefaultInterpolation)}return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Gs;case this.InterpolantFactoryMethodLinear:return Vs;case this.InterpolantFactoryMethodSmooth:return Yc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){let n=this.times,i=n.length,s=0,a=i-1;for(;s!==i&&n[s]<e;)++s;for(;a!==-1&&n[a]>t;)--a;if(++a,s!==0||a!==i){s>=a&&(a=Math.max(a,1),s=a-1);let o=this.getValueSize();this.times=n.slice(s,a),this.values=this.values.slice(s*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!=0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==s;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(i!==void 0&&Dx(i))for(let o=0,l=i.length;o!==l;++o){let c=i[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Yc,s=e.length-1,a=1;for(let o=1;o<s;++o){let l=!1,c=e[o];if(c!==e[o+1]&&(o!==1||c!==e[0]))if(i)l=!0;else{let h=o*n,u=h-n,d=h+n;for(let p=0;p!==n;++p){let f=t[h+p];if(f!==t[u+p]||f!==t[d+p]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let h=o*n,u=a*n;for(let d=0;d!==n;++d)t[u+d]=t[h+d]}++a}}if(s>0){e[a]=e[s];for(let o=s*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,n}};ni.prototype.TimeBufferType=Float32Array,ni.prototype.ValueBufferType=Float32Array,ni.prototype.DefaultInterpolation=Vs;var yr=class extends ni{constructor(e,t,n){super(e,t,n)}};yr.prototype.ValueTypeName="bool",yr.prototype.ValueBufferType=Array,yr.prototype.DefaultInterpolation=Gs,yr.prototype.InterpolantFactoryMethodLinear=void 0,yr.prototype.InterpolantFactoryMethodSmooth=void 0;var Ol=class extends ni{};Ol.prototype.ValueTypeName="color";var er=class extends ni{};er.prototype.ValueTypeName="number";var Wu=class extends Er{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(i-t),c=e*o;for(let h=c+o;c!==h;c+=4)on.slerpFlat(s,0,a,c-o,a,c,l);return s}},Ii=class extends ni{InterpolantFactoryMethodLinear(e){return new Wu(this.times,this.values,this.getValueSize(),e)}};Ii.prototype.ValueTypeName="quaternion",Ii.prototype.InterpolantFactoryMethodSmooth=void 0;var _r=class extends ni{constructor(e,t,n){super(e,t,n)}};_r.prototype.ValueTypeName="string",_r.prototype.ValueBufferType=Array,_r.prototype.DefaultInterpolation=Gs,_r.prototype.InterpolantFactoryMethodLinear=void 0,_r.prototype.InterpolantFactoryMethodSmooth=void 0;var Li=class extends ni{};Li.prototype.ValueTypeName="vector";var es=class{constructor(e="",t=-1,n=[],i=2500){this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=ti(),this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,i=1/(e.fps||1);for(let a=0,o=n.length;a!==o;++a)t.push(Nx(n[a]).scale(i));let s=new this(e.name,e.duration,t,e.blendMode);return s.uuid=e.uuid,s}static toJSON(e){let t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode};for(let s=0,a=n.length;s!==a;++s)t.push(ni.toJSON(n[s]));return i}static CreateFromMorphTargetSequence(e,t,n,i){let s=t.length,a=[];for(let o=0;o<s;o++){let l=[],c=[];l.push((o+s-1)%s,o,(o+1)%s),c.push(0,1,0);let h=Ux(l);l=Vf(l,1,h),c=Vf(c,1,h),i||l[0]!==0||(l.push(s),c.push(c[0])),a.push(new er(".morphTargetInfluences["+t[o].name+"]",l,c).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let i={},s=/^([\w-]*?)([\d]+)$/;for(let o=0,l=e.length;o<l;o++){let c=e[o],h=c.name.match(s);if(h&&h.length>1){let u=h[1],d=i[u];d||(i[u]=d=[]),d.push(c)}}let a=[];for(let o in i)a.push(this.CreateFromMorphTargetSequence(o,i[o],t,n));return a}static parseAnimation(e,t){if(!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(h,u,d,p,f){if(d.length!==0){let g=[],m=[];Em(d,g,m,p),g.length!==0&&f.push(new h(u,g,m))}},i=[],s=e.name||"default",a=e.fps||30,o=e.blendMode,l=e.length||-1,c=e.hierarchy||[];for(let h=0;h<c.length;h++){let u=c[h].keys;if(u&&u.length!==0)if(u[0].morphTargets){let d={},p;for(p=0;p<u.length;p++)if(u[p].morphTargets)for(let f=0;f<u[p].morphTargets.length;f++)d[u[p].morphTargets[f]]=-1;for(let f in d){let g=[],m=[];for(let b=0;b!==u[p].morphTargets.length;++b){let x=u[p];g.push(x.time),m.push(x.morphTarget===f?1:0)}i.push(new er(".morphTargetInfluence["+f+"]",g,m))}l=d.length*a}else{let d=".bones["+t[h].name+"]";n(Li,d+".position",u,"pos",i),n(Ii,d+".quaternion",u,"rot",i),n(Li,d+".scale",u,"scl",i)}}return i.length===0?null:new this(s,l,i,o)}resetDuration(){let e=0;for(let t=0,n=this.tracks.length;t!==n;++t){let i=this.tracks[t];e=Math.max(e,i.times[i.times.length-1])}return this.duration=e,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());return new this.constructor(this.name,this.duration,e,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}};function Nx(r){if(r.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=function(t){switch(t.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return er;case"vector":case"vector2":case"vector3":case"vector4":return Li;case"color":return Ol;case"quaternion":return Ii;case"bool":case"boolean":return yr;case"string":return _r}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+t)}(r.type);if(r.times===void 0){let t=[],n=[];Em(r.keys,t,n,"value"),r.times=t,r.values=n}return e.parse!==void 0?e.parse(r):new e(r.name,r.times,r.values,r.interpolation)}var Mr={enabled:!1,files:{},add:function(r,e){this.enabled!==!1&&(this.files[r]=e)},get:function(r){if(this.enabled!==!1)return this.files[r]},remove:function(r){delete this.files[r]},clear:function(){this.files={}}},ju=class{constructor(e,t,n){let i=this,s,a=!1,o=0,l=0,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(h){l++,a===!1&&i.onStart!==void 0&&i.onStart(h,o,l),a=!0},this.itemEnd=function(h){o++,i.onProgress!==void 0&&i.onProgress(h,o,l),o===l&&(a=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return s?s(h):h},this.setURLModifier=function(h){return s=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let p=c[u],f=c[u+1];if(p.global&&(p.lastIndex=0),p.test(h))return f}return null}}},kx=new ju,tr=class{constructor(e){this.manager=e!==void 0?e:kx,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,s){n.load(e,i,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};tr.DEFAULT_MATERIAL_NAME="__DEFAULT";var Wi={},Xu=class extends Error{constructor(e,t){super(e),this.response=t}},no=class extends tr{constructor(e){super(e)}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=Mr.get(e);if(s!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(s),this.manager.itemEnd(e)},0),s;if(Wi[e]!==void 0)return void Wi[e].push({onLoad:t,onProgress:n,onError:i});Wi[e]=[],Wi[e].push({onLoad:t,onProgress:n,onError:i});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),o=this.mimeType,l=this.responseType;fetch(a).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let h=Wi[e],u=c.body.getReader(),d=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),p=d?parseInt(d):0,f=p!==0,g=0,m=new ReadableStream({start(b){(function x(){u.read().then(({done:v,value:y})=>{if(v)b.close();else{g+=y.byteLength;let A=new ProgressEvent("progress",{lengthComputable:f,loaded:g,total:p});for(let M=0,C=h.length;M<C;M++){let D=h[M];D.onProgress&&D.onProgress(A)}b.enqueue(y),x()}},v=>{b.error(v)})})()}});return new Response(m)}throw new Xu(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,o));case"json":return c.json();default:if(o===void 0)return c.text();{let h=/charset="?([^;"\s]*)"?/i.exec(o),u=h&&h[1]?h[1].toLowerCase():void 0,d=new TextDecoder(u);return c.arrayBuffer().then(p=>d.decode(p))}}}).then(c=>{Mr.add(e,c);let h=Wi[e];delete Wi[e];for(let u=0,d=h.length;u<d;u++){let p=h[u];p.onLoad&&p.onLoad(c)}}).catch(c=>{let h=Wi[e];if(h===void 0)throw this.manager.itemError(e),c;delete Wi[e];for(let u=0,d=h.length;u<d;u++){let p=h[u];p.onError&&p.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}};var qu=class extends tr{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,a=Mr.get(e);if(a!==void 0)return s.manager.itemStart(e),setTimeout(function(){t&&t(a),s.manager.itemEnd(e)},0),a;let o=Va("img");function l(){h(),Mr.add(e,this),t&&t(this),s.manager.itemEnd(e)}function c(u){h(),i&&i(u),s.manager.itemError(e),s.manager.itemEnd(e)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),s.manager.itemStart(e),o.src=e,o}};var Fl=class extends tr{constructor(e){super(e)}load(e,t,n,i){let s=new mn,a=new qu(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){s.image=o,s.needsUpdate=!0,t!==void 0&&t(s)},n,i),s}},ts=class extends Ft{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Re(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},zl=class extends ts{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ft.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Re(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Ch=new Fe,Wf=new w,jf=new w,io=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new se(512,512),this.map=null,this.mapPass=null,this.matrix=new Fe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new qs,this._frameExtents=new se(1,1),this._viewportCount=1,this._viewports=[new mt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;Wf.setFromMatrixPosition(e.matrixWorld),t.position.copy(Wf),jf.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(jf),t.updateMatrixWorld(),Ch.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ch),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Ch)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),this.mapSize.x===512&&this.mapSize.y===512||(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Yu=class extends io{constructor(){super(new an(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){let t=this.camera,n=2*js*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height,s=e.distance||t.far;n===t.fov&&i===t.aspect&&s===t.far||(t.fov=n,t.aspect=i,t.far=s,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},Bl=class extends ts{constructor(e,t,n=0,i=Math.PI/3,s=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Ft.DEFAULT_UP),this.updateMatrix(),this.target=new Ft,this.distance=n,this.angle=i,this.penumbra=s,this.decay=a,this.map=null,this.shadow=new Yu}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},Xf=new Fe,Da=new w,Ph=new w,Ku=class extends io{constructor(){super(new an(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new se(4,2),this._viewportCount=6,this._viewports=[new mt(2,1,1,1),new mt(0,1,1,1),new mt(3,1,1,1),new mt(1,1,1,1),new mt(3,0,1,1),new mt(1,0,1,1)],this._cubeDirections=[new w(1,0,0),new w(-1,0,0),new w(0,0,1),new w(0,0,-1),new w(0,1,0),new w(0,-1,0)],this._cubeUps=[new w(0,1,0),new w(0,1,0),new w(0,1,0),new w(0,1,0),new w(0,0,1),new w(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,i=this.matrix,s=e.distance||n.far;s!==n.far&&(n.far=s,n.updateProjectionMatrix()),Da.setFromMatrixPosition(e.matrixWorld),n.position.copy(Da),Ph.copy(n.position),Ph.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Ph),n.updateMatrixWorld(),i.makeTranslation(-Da.x,-Da.y,-Da.z),Xf.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Xf)}},Hl=class extends ts{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new Ku}get power(){return 4*this.intensity*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},Ju=class extends io{constructor(){super(new Ri(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ns=class extends ts{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ft.DEFAULT_UP),this.updateMatrix(),this.target=new Ft,this.shadow=new Ju}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},Gl=class extends ts{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}};var Ar=class{static decodeText(e){if(console.warn("THREE.LoaderUtils: decodeText() has been deprecated with r165 and will be removed with r175. Use TextDecoder instead."),typeof TextDecoder<"u")return new TextDecoder().decode(e);let t="";for(let n=0,i=e.length;n<i;n++)t+=String.fromCharCode(e[n]);try{return decodeURIComponent(escape(t))}catch{return t}}static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},Vl=class extends it{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var Wl=class extends tr{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(e){return this.options=e,this}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,a=Mr.get(e);if(a!==void 0)return s.manager.itemStart(e),a.then?void a.then(c=>{t&&t(c),s.manager.itemEnd(e)}).catch(c=>{i&&i(c)}):(setTimeout(function(){t&&t(a),s.manager.itemEnd(e)},0),a);let o={};o.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",o.headers=this.requestHeader;let l=fetch(e,o).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign(s.options,{colorSpaceConversion:"none"}))}).then(function(c){return Mr.add(e,c),t&&t(c),s.manager.itemEnd(e),c}).catch(function(c){i&&i(c),Mr.remove(e),s.manager.itemError(e),s.manager.itemEnd(e)});Mr.add(e,l),s.manager.itemStart(e)}};var Qv=new Fe,$v=new Fe,ey=new Fe;var ea=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=qf(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=qf();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}};function qf(){return performance.now()}var ty=new w,ny=new on,iy=new w,ry=new w;var sy=new w,ay=new on,oy=new w,ly=new w;var Zu=class{constructor(e,t,n){let i,s,a;switch(this.binding=e,this.valueSize=n,t){case"quaternion":i=this._slerp,s=this._slerpAdditive,a=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(6*n),this._workIndex=5;break;case"string":case"bool":i=this._select,s=this._select,a=this._setAdditiveIdentityOther,this.buffer=new Array(5*n);break;default:i=this._lerp,s=this._lerpAdditive,a=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(5*n)}this._mixBufferRegion=i,this._mixBufferRegionAdditive=s,this._setIdentity=a,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){let n=this.buffer,i=this.valueSize,s=e*i+i,a=this.cumulativeWeight;if(a===0){for(let o=0;o!==i;++o)n[s+o]=n[o];a=t}else{a+=t;let o=t/a;this._mixBufferRegion(n,s,0,o,i)}this.cumulativeWeight=a}accumulateAdditive(e){let t=this.buffer,n=this.valueSize,i=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(t,i,0,e,n),this.cumulativeWeightAdditive+=e}apply(e){let t=this.valueSize,n=this.buffer,i=e*t+t,s=this.cumulativeWeight,a=this.cumulativeWeightAdditive,o=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,s<1){let l=t*this._origIndex;this._mixBufferRegion(n,i,l,1-s,t)}a>0&&this._mixBufferRegionAdditive(n,i,this._addIndex*t,1,t);for(let l=t,c=t+t;l!==c;++l)if(n[l]!==n[l+t]){o.setValue(n,i);break}}saveOriginalState(){let e=this.binding,t=this.buffer,n=this.valueSize,i=n*this._origIndex;e.getValue(t,i);for(let s=n,a=i;s!==a;++s)t[s]=t[i+s%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){let e=3*this.valueSize;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){let e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let n=e;n<t;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){let e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[t+n]=this.buffer[e+n]}_select(e,t,n,i,s){if(i>=.5)for(let a=0;a!==s;++a)e[t+a]=e[n+a]}_slerp(e,t,n,i){on.slerpFlat(e,t,e,t,e,n,i)}_slerpAdditive(e,t,n,i,s){let a=this._workIndex*s;on.multiplyQuaternionsFlat(e,a,e,t,e,n),on.slerpFlat(e,t,e,t,e,a,i)}_lerp(e,t,n,i,s){let a=1-i;for(let o=0;o!==s;++o){let l=t+o;e[l]=e[l]*a+e[n+o]*i}}_lerpAdditive(e,t,n,i,s){for(let a=0;a!==s;++a){let o=t+a;e[o]=e[o]+e[n+a]*i}}},dd="\\[\\]\\.:\\/",Ox=new RegExp("["+dd+"]","g"),Ih="[^"+dd+"]",Fx="[^"+dd.replace("\\.","")+"]",zx=new RegExp("^"+/((?:WC+[\/:])*)/.source.replace("WC",Ih)+/(WCOD+)?/.source.replace("WCOD",Fx)+/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ih)+/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ih)+"$"),Bx=["material","materials","bones","map"],Rt=class r{constructor(e,t,n){this.path=t,this.parsedPath=n||r.parseTrackName(t),this.node=r.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new r.Composite(e,t,n):new r(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Ox,"")}static parseTrackName(e){let t=zx.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let s=n.nodeName.substring(i+1);Bx.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let a=0;a<s.length;a++){let o=s[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,s=t.propertyIndex;if(e||(e=r.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e)return void console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material)return void console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);if(!e.material.materials)return void console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);e=e.material.materials;break;case"bones":if(!e.skeleton)return void console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material)return void console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);if(!e.material.map)return void console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);e=e.material.map;break;default:if(e[n]===void 0)return void console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);e=e[n]}if(c!==void 0){if(e[c]===void 0)return void console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);e=e[c]}}let a=e[i];if(a===void 0){let c=t.nodeName;return void console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",e)}let o=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry)return void console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);if(!e.geometry.morphAttributes)return void console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Rt.Composite=class{constructor(r,e,t){let n=t||Rt.parseTrackName(e);this._targetGroup=r,this._bindings=r.subscribe_(e,n)}getValue(r,e){this.bind();let t=this._targetGroup.nCachedObjects_,n=this._bindings[t];n!==void 0&&n.getValue(r,e)}setValue(r,e){let t=this._bindings;for(let n=this._targetGroup.nCachedObjects_,i=t.length;n!==i;++n)t[n].setValue(r,e)}bind(){let r=this._bindings;for(let e=this._targetGroup.nCachedObjects_,t=r.length;e!==t;++e)r[e].bind()}unbind(){let r=this._bindings;for(let e=this._targetGroup.nCachedObjects_,t=r.length;e!==t;++e)r[e].unbind()}},Rt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},Rt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},Rt.prototype.GetterByBindingType=[Rt.prototype._getValue_direct,Rt.prototype._getValue_array,Rt.prototype._getValue_arrayElement,Rt.prototype._getValue_toArray],Rt.prototype.SetterByBindingTypeAndVersioning=[[Rt.prototype._setValue_direct,Rt.prototype._setValue_direct_setNeedsUpdate,Rt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Rt.prototype._setValue_array,Rt.prototype._setValue_array_setNeedsUpdate,Rt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Rt.prototype._setValue_arrayElement,Rt.prototype._setValue_arrayElement_setNeedsUpdate,Rt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Rt.prototype._setValue_fromArray,Rt.prototype._setValue_fromArray_setNeedsUpdate,Rt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Qu=class{constructor(e,t,n=null,i=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=n,this.blendMode=i;let s=t.tracks,a=s.length,o=new Array(a),l={endingStart:Ls,endingEnd:Ls};for(let c=0;c!==a;++c){let h=s[c].createInterpolant(null);o[c]=h,h.settings=l}this._interpolantSettings=l,this._interpolants=o,this._propertyBindings=new Array(a),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._weightInterpolant=null,this.loop=2201,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,n){if(e.fadeOut(t),this.fadeIn(t),n){let i=this._clip.duration,s=e._clip.duration,a=s/i,o=i/s;e.warp(1,a,t),this.warp(o,1,t)}return this}crossFadeTo(e,t,n){return e.crossFadeFrom(this,t,n)}stopFading(){let e=this._weightInterpolant;return e!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,n){let i=this._mixer,s=i.time,a=this.timeScale,o=this._timeScaleInterpolant;o===null&&(o=i._lendControlInterpolant(),this._timeScaleInterpolant=o);let l=o.parameterPositions,c=o.sampleValues;return l[0]=s,l[1]=s+n,c[0]=e/a,c[1]=t/a,this}stopWarping(){let e=this._timeScaleInterpolant;return e!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,n,i){if(!this.enabled)return void this._updateWeight(e);let s=this._startTime;if(s!==null){let l=(e-s)*n;l<0||n===0?t=0:(this._startTime=null,t=n*l)}t*=this._updateTimeScale(e);let a=this._updateTime(t),o=this._updateWeight(e);if(o>0){let l=this._interpolants,c=this._propertyBindings;if(this.blendMode===y0)for(let h=0,u=l.length;h!==u;++h)l[h].evaluate(a),c[h].accumulateAdditive(o);else for(let h=0,u=l.length;h!==u;++h)l[h].evaluate(a),c[h].accumulate(i,o)}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;let n=this._weightInterpolant;if(n!==null){let i=n.evaluate(e)[0];t*=i,e>n.parameterPositions[1]&&(this.stopFading(),i===0&&(this.enabled=!1))}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;let n=this._timeScaleInterpolant;n!==null&&(t*=n.evaluate(e)[0],e>n.parameterPositions[1]&&(this.stopWarping(),t===0?this.paused=!0:this.timeScale=t))}return this._effectiveTimeScale=t,t}_updateTime(e){let t=this._clip.duration,n=this.loop,i=this.time+e,s=this._loopCount,a=n===2202;if(e===0)return s===-1||!a||1&~s?i:t-i;if(n===2200){s===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));e:{if(i>=t)i=t;else{if(!(i<0)){this.time=i;break e}i=0}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:e<0?-1:1})}}else{if(s===-1&&(e>=0?(s=0,this._setEndings(!0,this.repetitions===0,a)):this._setEndings(this.repetitions===0,!0,a)),i>=t||i<0){let o=Math.floor(i/t);i-=t*o,s+=Math.abs(o);let l=this.repetitions-s;if(l<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,i=e>0?t:0,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:e>0?1:-1});else{if(l===1){let c=e<0;this._setEndings(c,!c,a)}else this._setEndings(!1,!1,a);this._loopCount=s,this.time=i,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:o})}}else this.time=i;if(a&&!(1&~s))return t-i}return i}_setEndings(e,t,n){let i=this._interpolantSettings;n?(i.endingStart=Ds,i.endingEnd=Ds):(i.endingStart=e?this.zeroSlopeAtStart?Ds:Ls:hl,i.endingEnd=t?this.zeroSlopeAtEnd?Ds:Ls:hl)}_scheduleFading(e,t,n){let i=this._mixer,s=i.time,a=this._weightInterpolant;a===null&&(a=i._lendControlInterpolant(),this._weightInterpolant=a);let o=a.parameterPositions,l=a.sampleValues;return o[0]=s,l[0]=t,o[1]=s+e,l[1]=n,this}},Hx=new Float32Array(1),ro=class extends Ki{constructor(e){super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1}_bindAction(e,t){let n=e._localRoot||this._root,i=e._clip.tracks,s=i.length,a=e._propertyBindings,o=e._interpolants,l=n.uuid,c=this._bindingsByRootAndName,h=c[l];h===void 0&&(h={},c[l]=h);for(let u=0;u!==s;++u){let d=i[u],p=d.name,f=h[p];if(f!==void 0)++f.referenceCount,a[u]=f;else{if(f=a[u],f!==void 0){f._cacheIndex===null&&(++f.referenceCount,this._addInactiveBinding(f,l,p));continue}let g=t&&t._propertyBindings[u].binding.parsedPath;f=new Zu(Rt.create(n,p,g),d.ValueTypeName,d.getValueSize()),++f.referenceCount,this._addInactiveBinding(f,l,p),a[u]=f}o[u].resultBuffer=f.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){let n=(e._localRoot||this._root).uuid,i=e._clip.uuid,s=this._actionsByClip[i];this._bindAction(e,s&&s.knownActions[0]),this._addInactiveAction(e,i,n)}let t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){let s=t[n];s.useCount++==0&&(this._lendBinding(s),s.saveOriginalState())}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){let t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){let s=t[n];--s.useCount==0&&(s.restoreOriginalState(),this._takeBackBinding(s))}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;let e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){let t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,n){let i=this._actions,s=this._actionsByClip,a=s[t];if(a===void 0)a={knownActions:[e],actionByRoot:{}},e._byClipCacheIndex=0,s[t]=a;else{let o=a.knownActions;e._byClipCacheIndex=o.length,o.push(e)}e._cacheIndex=i.length,i.push(e),a.actionByRoot[n]=e}_removeInactiveAction(e){let t=this._actions,n=t[t.length-1],i=e._cacheIndex;n._cacheIndex=i,t[i]=n,t.pop(),e._cacheIndex=null;let s=e._clip.uuid,a=this._actionsByClip,o=a[s],l=o.knownActions,c=l[l.length-1],h=e._byClipCacheIndex;c._byClipCacheIndex=h,l[h]=c,l.pop(),e._byClipCacheIndex=null,delete o.actionByRoot[(e._localRoot||this._root).uuid],l.length===0&&delete a[s],this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){let t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){let s=t[n];--s.referenceCount==0&&this._removeInactiveBinding(s)}}_lendAction(e){let t=this._actions,n=e._cacheIndex,i=this._nActiveActions++,s=t[i];e._cacheIndex=i,t[i]=e,s._cacheIndex=n,t[n]=s}_takeBackAction(e){let t=this._actions,n=e._cacheIndex,i=--this._nActiveActions,s=t[i];e._cacheIndex=i,t[i]=e,s._cacheIndex=n,t[n]=s}_addInactiveBinding(e,t,n){let i=this._bindingsByRootAndName,s=this._bindings,a=i[t];a===void 0&&(a={},i[t]=a),a[n]=e,e._cacheIndex=s.length,s.push(e)}_removeInactiveBinding(e){let t=this._bindings,n=e.binding,i=n.rootNode.uuid,s=n.path,a=this._bindingsByRootAndName,o=a[i],l=t[t.length-1],c=e._cacheIndex;l._cacheIndex=c,t[c]=l,t.pop(),delete o[s],Object.keys(o).length===0&&delete a[i]}_lendBinding(e){let t=this._bindings,n=e._cacheIndex,i=this._nActiveBindings++,s=t[i];e._cacheIndex=i,t[i]=e,s._cacheIndex=n,t[n]=s}_takeBackBinding(e){let t=this._bindings,n=e._cacheIndex,i=--this._nActiveBindings,s=t[i];e._cacheIndex=i,t[i]=e,s._cacheIndex=n,t[n]=s}_lendControlInterpolant(){let e=this._controlInterpolants,t=this._nActiveControlInterpolants++,n=e[t];return n===void 0&&(n=new kl(new Float32Array(2),new Float32Array(2),1,Hx),n.__cacheIndex=t,e[t]=n),n}_takeBackControlInterpolant(e){let t=this._controlInterpolants,n=e.__cacheIndex,i=--this._nActiveControlInterpolants,s=t[i];e.__cacheIndex=i,t[i]=e,s.__cacheIndex=n,t[n]=s}clipAction(e,t,n){let i=t||this._root,s=i.uuid,a=typeof e=="string"?es.findByName(i,e):e,o=a!==null?a.uuid:e,l=this._actionsByClip[o],c=null;if(n===void 0&&(n=a!==null?a.blendMode:v0),l!==void 0){let u=l.actionByRoot[s];if(u!==void 0&&u.blendMode===n)return u;c=l.knownActions[0],a===null&&(a=c._clip)}if(a===null)return null;let h=new Qu(this,a,t,n);return this._bindAction(h,c),this._addInactiveAction(h,o,s),h}existingAction(e,t){let n=t||this._root,i=n.uuid,s=typeof e=="string"?es.findByName(n,e):e,a=s?s.uuid:e,o=this._actionsByClip[a];return o!==void 0&&o.actionByRoot[i]||null}stopAllAction(){let e=this._actions;for(let t=this._nActiveActions-1;t>=0;--t)e[t].stop();return this}update(e){e*=this.timeScale;let t=this._actions,n=this._nActiveActions,i=this.time+=e,s=Math.sign(e),a=this._accuIndex^=1;for(let c=0;c!==n;++c)t[c]._update(i,e,s,a);let o=this._bindings,l=this._nActiveBindings;for(let c=0;c!==l;++c)o[c].apply(a);return this}setTime(e){this.time=0;for(let t=0;t<this._actions.length;t++)this._actions[t].time=0;return this.update(e)}getRoot(){return this._root}uncacheClip(e){let t=this._actions,n=e.uuid,i=this._actionsByClip,s=i[n];if(s!==void 0){let a=s.knownActions;for(let o=0,l=a.length;o!==l;++o){let c=a[o];this._deactivateAction(c);let h=c._cacheIndex,u=t[t.length-1];c._cacheIndex=null,c._byClipCacheIndex=null,u._cacheIndex=h,t[h]=u,t.pop(),this._removeInactiveBindingsForAction(c)}delete i[n]}}uncacheRoot(e){let t=e.uuid,n=this._actionsByClip;for(let s in n){let a=n[s].actionByRoot[t];a!==void 0&&(this._deactivateAction(a),this._removeInactiveAction(a))}let i=this._bindingsByRootAndName[t];if(i!==void 0)for(let s in i){let a=i[s];a.restoreOriginalState(),this._removeInactiveBinding(a)}}uncacheAction(e,t){let n=this.existingAction(e,t);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}};var Yf=new Fe,jl=class{constructor(e,t,n=0,i=1/0){this.ray=new Yr(e,t),this.near=n,this.far=i,this.camera=null,this.layers=new Wa,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Yf.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Yf),this}intersectObject(e,t=!0,n=[]){return $u(e,this,n,t),n.sort(Kf),n}intersectObjects(e,t=!0,n=[]){for(let i=0,s=e.length;i<s;i++)$u(e[i],this,n,t);return n.sort(Kf),n}};function Kf(r,e){return r.distance-e.distance}function $u(r,e,t,n){let i=!0;if(r.layers.test(e.layers)&&r.raycast(e,t)===!1&&(i=!1),i===!0&&n===!0){let s=r.children;for(let a=0,o=s.length;a<o;a++)$u(s[a],e,t,!0)}}var cy=new se;var hy=new w,uy=new w;var dy=new w;var py=new w,fy=new Fe,my=new Fe;var gy=new w,by=new Re,xy=new Re;var vy=new w,yy=new w,_y=new w;var My=new w,Sy=new ja;var wy=new gn;var Ty=new w;typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Lh}})),typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Lh);var ra=(r,e)=>{let t=Math.sin(r*127.1+e*311.7)*43758.5453;return t-Math.floor(t)};function aa(r,e,t,n=t){let i=Math.floor(r),s=Math.floor(e),a=r-i,o=e-s,l=a*a*(3-2*a),c=o*o*(3-2*o),h=m=>(m%t+t)%t,u=m=>(m%n+n)%n,d=ra(h(i),u(s)),p=ra(h(i+1),u(s)),f=ra(h(i),u(s+1)),g=ra(h(i+1),u(s+1));return d+(p-d)*l+(f-d)*c+(d-p-f+g)*l*c}function is(r,e,t,n=t,i=4){let s=0,a=.5,o=t,l=n,c=0;for(let h=0;h<i;h++)s+=a*aa(r*o,e*l,o,l),c+=a,o*=2,l*=2,a*=.5;return s/c}function rs(r,e,t,{srgb:n=!0}={}){let i=document.createElement("canvas");i.width=r,i.height=e;let s=i.getContext("2d"),a=s.createImageData(r,e);for(let l=0;l<e;l++)for(let c=0;c<r;c++){let h=(l*r+c)*4,u=t(c/r,l/e,c,l);a.data[h]=u[0],a.data[h+1]=u[1],a.data[h+2]=u[2],a.data[h+3]=u[3]??255}s.putImageData(a,0,0);let o=new Qi(i);return o.wrapS=o.wrapT=gi,o.anisotropy=8,n&&(o.colorSpace=Bt),o}function ec(r,e,t,n){let i=new Float32Array(r*e);for(let s=0;s<e;s++)for(let a=0;a<r;a++)i[s*r+a]=t(a/r,s/e);return rs(r,e,(s,a,o,l)=>{let c=i[l*r+(o-1+r)%r],h=i[l*r+(o+1)%r],u=i[(l-1+e)%e*r+o],d=i[(l+1)%e*r+o],p=(c-h)*n,f=(d-u)*n,g=Math.hypot(p,f,1);return[(p/g*.5+.5)*255,(f/g*.5+.5)*255,(1/g*.5+.5)*255]},{srgb:!1})}var sa=(r,e,t)=>r.map((n,i)=>n+(e[i]-n)*t);function Am(){let r=(t,n)=>is(t,n,6,6,5)*.65+is(t,n,24,24,3)*.35;return{map:rs(256,256,(t,n)=>{let i=r(t,n),s=ra(Math.floor(t*256)*1.7,Math.floor(n*256)*2.3)>.992?.7:1,a=(.7+i*.5)*s*255;return[a,a*.97,a*.92]}),nor:ec(256,256,r,5)}}function Rm(){let r=(t,n)=>aa(t*16,n*2,16,2)*.55+aa(t*40,n*5,40,5)*.3+aa(t*90,n*12,90,12)*.15;return{map:rs(128,256,(t,n)=>{let i=r(t,n);return sa([52,38,26],[128,104,80],i*i*1.3)}),nor:ec(128,256,r,7)}}function Cm(){return rs(128,128,(r,e)=>{let t=aa(r*32,e*6,32,6)*.6+aa(r*64,e*24,64,24)*.4;return sa([14,40,22],[52,92,44],t)})}function pd(r=95){let e=document.createElement("canvas");e.width=e.height=256;let t=e.getContext("2d");for(let i=0;i<230;i++){let s=Math.random()*6.283,a=Math.sqrt(Math.random())*105,o=128+Math.cos(s)*a,l=128+Math.sin(s)*a,c=34+Math.random()*26;t.save(),t.translate(o,l),t.rotate(Math.random()*6.283),t.fillStyle=`hsl(${r-12+Math.random()*30},${40+Math.random()*25}%,${18+Math.random()*24}%)`,t.beginPath(),t.ellipse(0,0,c*.24,c*.5,0,0,7),t.fill(),t.strokeStyle="rgba(0,0,0,.22)",t.lineWidth=1.3,t.beginPath(),t.moveTo(0,-c*.48),t.lineTo(0,c*.48),t.stroke(),t.restore()}let n=new Qi(e);return n.colorSpace=Bt,n.anisotropy=4,n}function tc(){return rs(128,128,(r,e)=>{let t=(.8+.2*is(r,e,32,6,3))*255;return[t,t,t]})}function Pm(){return ec(256,256,(r,e)=>is(r,e,4,4,5),4)}function Im(){return rs(128,128,(r,e,t,n)=>{let i=ra(t*1.3,n*2.1)>.985?.75:1,s=.92+.08*is(r,e,8,8,3);return[240*s*i,232*s*i,214*s*i]})}function Lm(r){let n=(s,a)=>{let o=a*160,l=Math.floor(o),c=s*40+l%2*.5,h=c-Math.floor(c),u=o-l,d=Math.abs(h-.5)+Math.abs(u-.5);return 1-Math.min(1,Math.max(0,(d-.32)/.2))};return{map:rs(128,512,(s,a)=>{let o=Math.abs(s-.5)*2,l=Math.abs(s-.5),c;if(o>.8){let u=a*128%1<.12?.82:1;c=r.belly.map(d=>d*u)}else{let u=is(l*2%1,a,3,12,4),d=is((l*2+.37)%1,(a+.21)%1,4,16,3);if(c=r.base.slice(),r.bands){let p=a*r.bands+o*.35,f=p-Math.floor(p);f<.14&&(c=sa(r.mid,r.base,f/.14*.5)),c=sa(c,r.dark,u*.3)}else o<.72&&(u>.6&&(c=sa(r.mid,r.base,Math.min(1,(u-.6)*6))),u>.54&&u<=.6?c=r.edge.slice():u>.48&&u<=.54&&(c=r.dark.slice()));o>.42&&o<.8&&d>.6&&(c=sa(r.dark,r.edge,Math.min(1,(d-.6)*5))),o<.1&&(c=c.map(p=>p*.9))}let h=.74+.26*n(s,a);return c.map(u=>Math.min(255,u*h))}),nor:ec(128,512,n,3.5)}}var kn=400,Dt=kn/2,xn=0,ao=(r,e)=>{let t=Math.sin(r*127.1+e*311.7)*43758.5453;return t-Math.floor(t)};function Vx(r,e){let t=Math.floor(r),n=Math.floor(e),i=r-t,s=e-n,a=i*i*(3-2*i),o=s*s*(3-2*s),l=ao(t,n),c=ao(t+1,n),h=ao(t,n+1),u=ao(t+1,n+1);return l+(c-l)*a+(h-l)*o+(l-c-h+u)*a*o}function xi(r,e,t=4){let n=0,i=.5,s=1;for(let a=0;a<t;a++)n+=i*Vx(r*s,e*s),s*=2.03,i*=.5;return n}var md=[{id:"forest",name:"Western Ghats Forest",sub:"Monsoon forest of southern India",temp:0},{id:"desert",name:"Sonoran Dunes",sub:"Desert of Arizona and Mexico",temp:22},{id:"savanna",name:"Serengeti Plains",sub:"Grassland of Tanzania",temp:10},{id:"wetland",name:"Amazon Wetlands",sub:"Flooded forest of Brazil",temp:6}],fd=(r,e,t)=>{let n=Math.min(1,Math.max(0,(t-r)/(e-r)));return n*n*(3-2*n)};function ic(r,e){let t=r+(xi(r*.008+50,e*.008)-.5)*70,n=e+(xi(r*.008,e*.008+80)-.5)*70,i=fd(45,80,t),s=fd(-40,-75,t)*(1-i),a=fd(45,80,n)*(1-i)*(1-s);return{d:i,w:s,s:a,f:Math.max(0,1-i-s-a)}}function oa(r,e){let t=ic(r,e),n=Math.max(t.f,t.d,t.s,t.w);return n===t.d?1:n===t.s?2:n===t.w?3:0}function We(r,e){let t=(xi(r*.0095+3.1,e*.0095+7.3)-.38)*30+(xi(r*.045,e*.045,2)-.37)*3.2,n=ic(r,e);n.d>0&&(t+=(2.5+Math.sin(r*.07+Math.sin(e*.045)*2.2)*1.8+xi(r*.03,e*.03,2)*5-t)*n.d),n.s>0&&(t+=(t*.35+2.2-t)*n.s),n.w>0&&(t+=((xi(r*.035+9,e*.035,3)-.5)*7+.3-t)*n.w);let i=xi(r*.017+40,e*.017+11,3);i>.55&&(t+=(i-.55)*95);let s=Math.max(Math.abs(r),Math.abs(e))/Dt;return s>.8&&(t+=((s-.8)/.2)**2*50),t}var vi=(r,e)=>Math.hypot(We(r+.6,e)-We(r-.6,e),We(r,e+.6)-We(r,e-.6))/1.2,si=(r,e)=>xi(r*.014+21,e*.014-9,3),de=(r,e)=>r+Math.random()*(e-r);function Jt(r,e,t=.9,n=null,i=0,s=0){for(let a=0;a<90;a++){let o,l;if(n){let h=Math.random()*6.283,u=s+Math.random()*(i-s);o=n.x+Math.cos(h)*u,l=n.z+Math.sin(h)*u}else o=de(-Dt*.82,Dt*.82),l=de(-Dt*.82,Dt*.82);if(Math.abs(o)>Dt*.85||Math.abs(l)>Dt*.85)continue;let c=We(o,l);if(c>r&&c<e&&vi(o,l)<t)return[o,l,c]}return null}function Wx(r){let e=[],t=[],n=[],i=[],s=0;for(let o of r){let l=o.attributes.position,c=o.attributes.normal,h=o.attributes.uv;for(let u=0;u<l.count;u++)e.push(l.getX(u),l.getY(u),l.getZ(u)),t.push(c.getX(u),c.getY(u),c.getZ(u)),n.push(h.getX(u),h.getY(u));for(let u=0;u<o.index.count;u++)i.push(o.index.getX(u)+s);s+=l.count}let a=new it;return a.setAttribute("position",new He(e,3)),a.setAttribute("normal",new He(t,3)),a.setAttribute("uv",new He(n,2)),a.setIndex(i),a}function nc(){let r=[];for(let s=0;s<7;s++){let a=new Ai(2,2);a.rotateX(de(0,3.14)),a.rotateY(de(0,3.14)),a.translate(de(-.35,.35),de(-.25,.25),de(-.35,.35)),r.push(a)}let e=Wx(r),t=e.attributes.position,n=e.attributes.normal,i=new w;for(let s=0;s<t.count;s++)i.set(t.getX(s),t.getY(s)+.4,t.getZ(s)).normalize(),n.setXYZ(s,i.x,i.y,i.z);return e}function rc(r=3){let e=new eo(1,r),t=e.attributes.position,n=new w,i=Math.random()*50;for(let s=0;s<t.count;s++){n.fromBufferAttribute(t,s);let a=xi(n.x*1.6+i,n.y*1.6+n.z*1.3,3);n.multiplyScalar(.75+a*.5),n.y<-.3&&(n.y=-.3-(n.y+.3)*.2),t.setXYZ(s,n.x,n.y,n.z)}return e.computeVertexNormals(),e}function jx(){let r=[],e=[],t=[],n=[],i=[.04,.1,.02],s=[.32,.46,.1];for(let o=0;o<3;o++){let l=o*2.1+de(-.3,.3),c=Math.cos(l),h=Math.sin(l),u=de(-.06,.06),d=de(-.06,.06),p=de(.45,.75),f=.035,g=de(.05,.18),m=r.length/3,b=[[-f,0,0],[f,0,0],[-f*.55,p*.5,g*.4],[f*.55,p*.5,g*.4],[0,p,g]];for(let[x,v,y]of b){r.push(x*c-y*h+u,v,x*h+y*c+d),t.push(0,1,0);let A=v/p;e.push(...i.map((M,C)=>M+(s[C]-M)*A))}n.push(m,m+1,m+2,m+1,m+3,m+2,m+2,m+3,m+4)}let a=new it;return a.setAttribute("position",new He(r,3)),a.setAttribute("normal",new He(t,3)),a.setAttribute("color",new He(e,3)),a.setIndex(n),a}function Dm(r,e,t){let n={obstacles:[],canopy:[],procVeg:[]},i=new Fe,s=new on,a=new w,o=new w,l=new ii,c=new Re,h=Am(),u=Rm(),d=pd(),p=pd(80),f=Cm(),g=Pm(),m=t==="h"?256:t==="m"?200:140,b=new Ai(kn,kn,m,m);b.rotateX(-Math.PI/2);{let fe=b.attributes.position,Me=new Float32Array(fe.count*3),oe=new Re,pe=zt=>new Re(zt),Ce=pe(15127456),ke=pe(8220760),Pe=pe(5013290),je=pe(8037436),Oe=pe(5921324),ot=pe(10129488),Ue=pe(9078140),Ge=pe(16054008),ct=pe(14926472),At=pe(13608040),$t=pe(12757340),Tt=pe(10390086),_n=pe(4868646);for(let zt=0;zt<fe.count;zt++){let nn=fe.getX(zt),rn=fe.getZ(zt),T=We(nn,rn);fe.setY(zt,T);let W=vi(nn,rn),Y=xi(nn*.07,rn*.07,2),te=si(nn,rn),G=ic(nn,rn);T<-.3?oe.copy(ke):T<1.1?oe.copy(Ce).lerp(je,Math.max(0,(T-.6)/.5)):(oe.copy(Pe).lerp(je,Y),te>.52&&oe.lerp(Oe,Math.min(1,(te-.52)*6)),T>10&&oe.lerp(ot,Math.min(1,(T-10)/6))),G.d>0&&oe.lerp(ct.clone().lerp(At,Y),G.d*(T>-.3?1:.5)),G.s>0&&T>.6&&oe.lerp($t.clone().lerp(Tt,Y),G.s),G.w>0&&T>-.3&&oe.lerp(_n.clone().lerp(Pe,Y),G.w*.8),(W>.85||T>18)&&oe.lerp(Ue,Math.min(1,Math.max((W-.85)*1.6,(T-18)/4))),T>28&&oe.lerp(Ge,Math.min(1,(T-28)/4));let ce=1.22*(.94+ao(nn*3.1,rn*2.7)*.1);Me.set([oe.r*ce,oe.g*ce,oe.b*ce],zt*3)}b.setAttribute("color",new gt(Me,3)),b.computeVertexNormals()}for(let fe of[h.map,h.nor])fe.repeat.set(kn/5,kn/5);let x=new De(b,new Qe({vertexColors:!0,map:h.map,normalMap:h.nor,normalScale:new se(1,1),roughness:.96,envMapIntensity:.35}));x.material.onBeforeCompile=fe=>{fe.fragmentShader=fe.fragmentShader.replace("#include <map_fragment>",`#ifdef USE_MAP
  vec4 sampledDiffuseColor = texture2D(map, vMapUv); vec4 macro = texture2D(map, vMapUv * .13 + .37); vec4 macro2 = texture2D(map, vMapUv * .041 + .71);
  sampledDiffuseColor.rgb *= mix(.8, 1.2, macro.g) * mix(.88, 1.12, macro2.r); diffuseColor *= sampledDiffuseColor;
#endif`)},x.receiveShadow=!0,r.add(x),g.repeat.set(70,70);let v=new De(new Ai(kn*2.6,kn*2.6),new Qe({color:1196111,roughness:.04,metalness:.15,normalMap:g,normalScale:new se(.35,.35),transparent:!0,opacity:.86,envMapIntensity:1.5}));v.rotation.x=-Math.PI/2,v.position.y=xn,v.receiveShadow=!0,r.add(v),v.material.onBeforeCompile=fe=>{Object.assign(fe.uniforms,{uH:$e.uH,uW:$e.uW,uTime:$e.uTime}),fe.vertexShader=`varying vec3 vWP;
`+fe.vertexShader.replace("#include <worldpos_vertex>",`#include <worldpos_vertex>
vWP = (modelMatrix * vec4(transformed, 1.)).xyz;`),fe.fragmentShader=`varying vec3 vWP;uniform sampler2D uH;uniform float uW,uTime;
`+fe.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
  float gh = texture2D(uH, vWP.xz / uW + .5).x, dep = max(0., vWP.y - gh);
  diffuseColor.rgb = mix(vec3(.22, .46, .42), diffuseColor.rgb, smoothstep(.0, 3.5, dep));
  diffuseColor.a *= mix(.35, 1., smoothstep(.0, 2.5, dep));
  float foam = (1. - smoothstep(.0, .35, dep)) * (.6 + .4 * sin(uTime * 2. + vWP.x * 1.7 + vWP.z * 1.3));
  diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.92, .95, .95), foam * .7);`)};let y={top:{value:new Re},bot:{value:new Re},sun:{value:new w(0,1,0)},sunC:{value:new Re}},A=new Yt({side:td,depthWrite:!1,fog:!1,uniforms:y,vertexShader:"varying vec3 vP;void main(){vP=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"uniform vec3 top,bot,sun,sunC;varying vec3 vP;void main(){float t=clamp(vP.y*1.5+.12,0.,1.);vec3 c=mix(bot,top,pow(t,.8));float d=max(dot(vP,normalize(sun)),0.);c+=sunC*(pow(d,900.)*5.+pow(d,10.)*.3+pow(d,3.)*.08);gl_FragColor=vec4(c,1.);}"}),M=new De(new Xe(900,32,16),A);M.renderOrder=-1,r.add(M);let C=new Kr;C.add(new De(new Xe(50,24,12),A));let D=new Ys(e),k=null,H=99;r.environmentIntensity=.7,r.fog=new vl(13624302,.0052);let j=new zl(14676479,4864546,1);r.add(j);let B=new ns(16773334,2.6);B.castShadow=t!=="l";let K=t==="h"?2048:1024;B.shadow.mapSize.set(K,K),Object.assign(B.shadow.camera,{left:-40,right:40,top:40,bottom:-40,near:1,far:240}),B.shadow.bias=-4e-4,B.shadow.normalBias=.05,r.add(B,B.target);let q=[[0,660784,1581884,8425664,.12,.28],[.2,2768760,15764048,16751194,1.2,.6],[.3,3835608,13493488,16773334,2.7,1],[.7,3835608,13493488,16773334,2.7,1],[.8,3162748,15891013,16747082,1.2,.6],[.9,660784,1581884,8425664,.12,.28],[1,660784,1581884,8425664,.12,.28]],ne=new Re,V=new Re,Q=(fe,Me)=>{let oe=0;for(;oe<q.length-2&&fe>q[oe+1][0];)oe++;let pe=q[oe],Ce=q[oe+1],ke=(fe-pe[0])/(Ce[0]-pe[0]);return Me>3?pe[Me]+(Ce[Me]-pe[Me])*ke:ne.setHex(pe[Me]).lerp(V.setHex(Ce[Me]),ke)};function Z(fe,Me,oe,pe=!0){let Ce=new Zn(fe,Me,oe);return Ce.castShadow=pe,Ce.receiveShadow=!0,r.add(Ce),n.procVeg.push(Ce),Ce}let ge={h:760,m:520,l:300}[t];u.map.repeat.set(1,2),u.nor.repeat.set(1,2);let Ee=new Qe({map:u.map,normalMap:u.nor,roughness:1}),ae=Z(new tn(.16,.3,1,9).translate(0,.5,0),Ee,ge+80),ue=new Qe({map:d,alphaTest:.5,side:Kt,roughness:.8}),be=Z(nc(),ue,ge*6),Te=new Qe({map:f,roughness:.9}),_e=Z(new wn(1,1,11,3).translate(0,.5,0),Te,ge*4),R=0,E=0,O=0,N=0;for(;R<ge&&N++<ge*25;){let fe=Jt(1.3,17,.75);if(!fe)continue;let[Me,oe,pe]=fe,Ce=si(Me,oe);if(Math.random()>(Ce>.52?.95:.07))continue;if(pe<9?Math.random()<.65:Math.random()<.2){let Pe=de(.9,1.5),je=de(3,4.6)*Pe;i.compose(a.set(Me,pe-.3,oe),s.setFromEuler(l.set(de(-.05,.05),de(0,6),de(-.05,.05))),o.set(Pe*1.1,je,Pe*1.1)),ae.setMatrixAt(R++,i);let Oe=de(-.03,.04),ot=de(-.06,.06);for(let Ue=0;Ue<6;Ue++){let Ge=de(1.3,1.9)*Pe;i.compose(a.set(Me+de(-1.7,1.7)*Pe,pe+je+de(-.3,1.6)*Pe,oe+de(-1.7,1.7)*Pe),s.setFromEuler(l.set(de(0,3),de(0,3),de(0,3))),o.set(Ge,Ge,Ge)),be.setMatrixAt(E,i),c.setHSL(.27+Oe,.35,.55+ot),be.setColorAt(E++,c)}n.obstacles.push({x:Me,z:oe,r:.35*Pe,veg:1}),n.canopy.push({x:Me,z:oe,r:2.8*Pe,y0:pe+je-1,y1:pe+je+3.5*Pe})}else{let Pe=de(.9,1.6),je=de(1.4,2.4)*Pe;i.compose(a.set(Me,pe-.3,oe),s.identity(),o.set(Pe,je+6*Pe,Pe)),ae.setMatrixAt(R++,i);for(let Oe=0;Oe<4;Oe++){let ot=(2.5-Oe*.52)*Pe,Ue=(3.3-Oe*.45)*Pe;i.compose(a.set(Me,pe+je+Oe*1.75*Pe,oe),s.setFromEuler(l.set(0,de(0,6),0)),o.set(ot,Ue,ot)),_e.setMatrixAt(O,i),c.setHSL(.33,.3,.75+de(-.1,.1)),_e.setColorAt(O++,c)}n.obstacles.push({x:Me,z:oe,r:.35*Pe,veg:1}),n.canopy.push({x:Me,z:oe,r:2.6*Pe,y0:pe+je-.5,y1:pe+je+8*Pe})}}for(let fe=0;fe<60;fe++){let Me=Jt(1.3,12,.5);if(!Me)continue;let[oe,pe,Ce]=Me,ke=de(.7,1.2),Pe=de(3,6);i.compose(a.set(oe,Ce+.2*ke,pe),s.setFromEuler(l.set(Math.PI/2,de(0,6),0,"YXZ")),o.set(ke*1.1,Pe,ke*1.1)),i.multiply(new Fe().makeTranslation(0,-.5,0)),ae.setMatrixAt(R++,i)}ae.count=R,be.count=E,_e.count=O;let I=Z(nc(),new Qe({map:p,alphaTest:.5,side:Kt,roughness:.85}),520),U=0;for(let fe=0;fe<520;fe++){let Me=Jt(.9,12,.9);if(!Me)continue;let[oe,pe,Ce]=Me;if(Math.random()>(si(oe,pe)>.5?.9:.35))continue;let ke=de(.55,1.05);i.compose(a.set(oe,Ce+.45*ke,pe),s.setFromEuler(l.set(de(0,3),de(0,3),de(0,3))),o.set(ke,ke*.8,ke)),I.setMatrixAt(U,i),c.setHSL(.25+de(-.03,.04),.3,.5+de(-.08,.08)),I.setColorAt(U++,c)}I.count=U;let S=h.map.clone();S.repeat.set(2,2),S.needsUpdate=!0;let L=h.nor.clone();L.repeat.set(2,2),L.needsUpdate=!0,n.rockMat=new Qe({color:9209726,map:S,normalMap:L,roughness:.92});let z=260,$=Z(rc(),n.rockMat,z),F=0;for(let fe=0;fe<z;fe++){let Me=Jt(-1,26,1.6);if(!Me)continue;let[oe,pe,Ce]=Me,ke=Math.random()<.15?de(2,4):de(.4,1.6);i.compose(a.set(oe,Ce+ke*.15,pe),s.setFromEuler(l.set(de(-.3,.3),de(0,6),de(-.3,.3))),o.set(ke*de(1,1.5),ke*de(.6,1),ke*de(1,1.4))),$.setMatrixAt(F,i),c.setHSL(.08,.06,.75+de(-.12,.1)),$.setColorAt(F++,c),ke>.8&&n.obstacles.push({x:oe,z:pe,r:ke*1.05,veg:1})}$.count=F;let ee=Z(new Xe(.07,6,4),new Qe({roughness:.6}),900,!1),re=0;for(let fe=0;fe<900;fe++){let Me=Jt(1,9,.6);if(!Me)continue;let[oe,pe,Ce]=Me;si(oe,pe)>.5||(i.compose(a.set(oe,Ce+de(.25,.45),pe),s.identity(),o.set(1,1,1)),ee.setMatrixAt(re,i),c.setHSL([0,.13,.75,.58,.9][fe%5],.75,.62),ee.setColorAt(re++,c))}ee.count=re;{let fe=document.createElement("canvas");fe.width=16,fe.height=128;let Me=fe.getContext("2d"),oe=Me.createLinearGradient(0,0,16,0);oe.addColorStop(0,"#5f7f2a"),oe.addColorStop(.5,"#a6bd52"),oe.addColorStop(1,"#5a7426"),Me.fillStyle=oe,Me.fillRect(0,0,16,128),Me.fillStyle="#3e5418",Me.fillRect(0,0,16,5),Me.fillStyle="#c9d48a",Me.fillRect(0,5,16,2);let pe=new Qi(fe);pe.wrapS=pe.wrapT=gi,pe.colorSpace=Bt;let Ce=new tn(.055,.07,1,7,1,!0).translate(0,.5,0);{let Ue=Ce.attributes.uv;for(let Ge=0;Ge<Ue.count;Ge++)Ue.setY(Ge,Ue.getY(Ge)*9)}let ke={h:70,m:45,l:25}[t],Pe=Z(Ce,new Qe({map:pe,roughness:.6}),ke*14),je=Z(nc(),new Qe({map:p,alphaTest:.5,side:Kt,roughness:.8,color:14083744}),ke*5);n.procVeg.splice(n.procVeg.indexOf(Pe),1),n.procVeg.splice(n.procVeg.indexOf(je),1);let Oe=0,ot=0;for(let Ue=0,Ge=0;Ue<ke&&Ge<ke*40;Ge++){let ct=Jt(.8,12,.6);if(!ct)continue;let[At,$t,Tt]=ct,_n=oa(At,$t);if(!(_n===0&&si(At,$t)>.45||_n===3))continue;Ue++;let zt=8+(Math.random()*7|0);for(let nn=0;nn<zt;nn++){let rn=Math.random()*6.28,T=Math.random()*.9,W=At+Math.cos(rn)*T,Y=$t+Math.sin(rn)*T,te=de(6,10),G=de(.05,.2);i.compose(a.set(W,Tt-.1,Y),s.setFromEuler(l.set(Math.cos(rn)*G,0,Math.sin(rn)*G)),o.set(1,te,1)),Pe.setMatrixAt(Oe++,i),nn%3===0&&(i.compose(a.set(W+Math.cos(rn)*G*te*.8,Tt+te*.9,Y+Math.sin(rn)*G*te*.8),s.setFromEuler(l.set(de(0,3),de(0,3),de(0,3))),o.set(2.2,1.6,2.2)),je.setMatrixAt(ot++,i))}n.obstacles.push({x:At,z:$t,r:1.1}),n.canopy.push({x:At,z:$t,r:2.5,y0:Tt+3,y1:Tt+10})}Pe.count=Oe,je.count=ot}{let fe=new Qe({color:6127418,roughness:.7,map:h.map}),Me={h:140,m:100,l:60}[t],oe=new Zn(new Ci(.35,1,6,12).translate(0,.85,0),fe,Me*3);oe.castShadow=!0,oe.receiveShadow=!0,r.add(oe);let pe=0;for(let ot=0,Ue=0;ot<Me&&Ue<Me*40;Ue++){let Ge=Jt(1,14,.6);if(!Ge||oa(Ge[0],Ge[1])!==1)continue;let[ct,At,$t]=Ge,Tt=de(2.5,5.5);ot++,i.compose(a.set(ct,$t-.2,At),s.identity(),o.set(1,Tt/1.7,1)),oe.setMatrixAt(pe++,i);for(let _n of[-1,1])if(Math.random()<.7){let zt=de(.35,.6)*Tt;i.compose(a.set(ct+_n*.55,$t+zt,At),s.identity(),o.set(.75,de(.5,.9)*Tt/3.4,.75)),oe.setMatrixAt(pe++,i)}n.obstacles.push({x:ct,z:At,r:.5})}oe.count=pe;let Ce={h:90,m:70,l:40}[t],ke=new Zn(new tn(.14,.26,1,7).translate(0,.5,0),Ee,Ce*3),Pe=new Zn(nc(),new Qe({map:d,alphaTest:.5,side:Kt,roughness:.85,color:13162640}),Ce*3);ke.castShadow=Pe.castShadow=!0,ke.receiveShadow=Pe.receiveShadow=!0,r.add(ke,Pe);let je=0,Oe=0;for(let ot=0,Ue=0;ot<Ce&&Ue<Ce*40;Ue++){let Ge=Jt(1,12,.5);if(!Ge||oa(Ge[0],Ge[1])!==2)continue;let[ct,At,$t]=Ge,Tt=de(4,6.5),_n=de(2.4,3.6);ot++,i.compose(a.set(ct,$t-.2,At),s.setFromEuler(l.set(de(-.12,.12),0,de(-.12,.12))),o.set(1,Tt,1)),ke.setMatrixAt(je++,i);for(let zt=0;zt<3;zt++)i.compose(a.set(ct+de(-1.4,1.4),$t+Tt+de(-.1,.3),At+de(-1.4,1.4)),s.setFromEuler(l.set(0,de(0,6),0)),o.set(_n,.38,_n)),Pe.setMatrixAt(Oe++,i);n.obstacles.push({x:ct,z:At,r:.3}),n.acacia=n.acacia||[],n.acacia.push({x:ct,z:At,r:_n*1.1})}ke.count=je,Pe.count=Oe}let le={h:18e3,m:11e3,l:4500}[t],Ae={h:64,m:52,l:38}[t],xe=256,Be=new Float32Array(xe*xe*4);for(let fe=0;fe<xe;fe++)for(let Me=0;Me<xe;Me++){let oe=(Me/(xe-1)-.5)*kn,pe=(fe/(xe-1)-.5)*kn,Ce=We(oe,pe),ke=vi(oe,pe),Pe=si(oe,pe),je=ic(oe,pe),Oe=(Ce>.9&&Ce<15&&ke<.95?(Pe>.55?.45:1)*(.55+.45*xi(oe*.05,pe*.05,2)):0)*(1-je.d)*(1+je.w*.4);Be.set([Ce,Oe,je.s,1],(fe*xe+Me)*4)}let qe=new Js(Be,xe,xe,Jn,Kn);qe.needsUpdate=!0;let $e={uC:{value:new se},uT:{value:Ae},uH:{value:qe},uW:{value:kn},uTime:{value:0}},tt=jx(),Ne=new Vl;Ne.index=tt.index;for(let fe of["position","normal","color"])Ne.setAttribute(fe,tt.attributes[fe]);let pt=new Float32Array(le*3);for(let fe=0;fe<le;fe++)pt.set([Math.random()*Ae,Math.random()*Ae,Math.random()],fe*3);Ne.setAttribute("ofs",new Ji(pt,3)),Ne.instanceCount=le;let yt=new Qe({vertexColors:!0,roughness:.8,side:Kt});yt.onBeforeCompile=fe=>{Object.assign(fe.uniforms,$e),fe.vertexShader=fe.vertexShader.replace("#include <common>",`#include <common>
attribute vec3 ofs;uniform vec2 uC;uniform float uT,uW,uTime;uniform sampler2D uH;
vec3 sH(vec2 p){vec2 g=(p/uW+.5)*${xe-1}.;ivec2 i=ivec2(floor(g));vec2 f=fract(g);ivec2 lo=ivec2(0),hi=ivec2(${xe-1});
 vec3 a=texelFetch(uH,clamp(i,lo,hi),0).xyz,b=texelFetch(uH,clamp(i+ivec2(1,0),lo,hi),0).xyz,c=texelFetch(uH,clamp(i+ivec2(0,1),lo,hi),0).xyz,d=texelFetch(uH,clamp(i+ivec2(1,1),lo,hi),0).xyz;
 return mix(mix(a,b,f.x),mix(c,d,f.x),f.y);}`).replace("#include <beginnormal_vertex>","vec3 objectNormal=vec3(0.,1.,0.);").replace("#include <color_vertex>",`#include <color_vertex>
vec2 wp=uC+mod(ofs.xy-uC+uT*.5,uT)-uT*.5;vec3 hm=sH(wp);vColor.rgb*=.72+.56*fract(ofs.z*7.31);vColor.rgb=mix(vColor.rgb,vColor.rgb*vec3(2.1,1.5,.5),hm.z);`).replace("#include <begin_vertex>",`
float an=ofs.z*6.2831,ca=cos(an),sa=sin(an);vec3 transformed=position;transformed.xz=mat2(ca,-sa,sa,ca)*transformed.xz;
float k=hm.y*smoothstep(uT*.5,uT*.3,length(wp-uC))*(.7+fract(ofs.z*13.7)*.7);transformed*=k;
float bend=position.y*position.y,w=sin(uTime*1.6+wp.x*.12+wp.y*.08)*.6+sin(uTime*2.9+wp.x*.37-wp.y*.21)*.25;
transformed.x+=w*bend*.5*k;transformed.z+=w*bend*.25*k;transformed+=vec3(wp.x,hm.x-.03,wp.y);`)};let Et=new De(Ne,yt);Et.frustumCulled=!1,Et.receiveShadow=!0,r.add(Et);let we=null;for(let fe=10;fe<160&&!we;fe+=4)for(let Me=0;Me<6.28;Me+=.3){let oe=Math.cos(Me)*fe,pe=Math.sin(Me)*fe,Ce=We(oe,pe);if(Ce>2&&Ce<7&&vi(oe,pe)<.3&&si(oe,pe)<.5){we={x:oe,z:pe,y:Ce};break}}we=we||{x:0,z:0,y:We(0,0)},n.den=we;{let fe=new ft;fe.position.set(we.x,we.y,we.z);let Me=rc(2);for(let Ce=0;Ce<6;Ce++){let ke=-1.1+Ce*.55+Math.PI,Pe=de(.7,1.15),je=Math.cos(ke)*3.2,Oe=Math.sin(ke)*3.2,ot=new De(Me,n.rockMat);ot.position.set(je,Pe*.3+We(we.x+je,we.z+Oe)-we.y,Oe),ot.scale.set(Pe*1.3,Pe*.9,Pe*1.2),ot.rotation.y=de(0,6),ot.castShadow=ot.receiveShadow=!0,fe.add(ot),n.obstacles.push({x:we.x+je,z:we.z+Oe,r:Pe*1.1})}let oe=new De(new Xe(1.1,20,10,0,Math.PI*2,0,Math.PI/2),new Qe({color:722949,roughness:1}));oe.scale.set(.6,.35,.5),oe.position.set(-2.4,.05,0),oe.rotation.z=.25,fe.add(oe);let pe=new De(new $i(1,.32,8,22),new Qe({map:u.map,color:12098160,roughness:1}));pe.rotation.x=-Math.PI/2,pe.position.y=.15,pe.receiveShadow=!0,fe.add(pe),r.add(fe)}n.update=(fe,Me,oe,pe,Ce,ke)=>{$e.uC.value.set(oe,Ce),$e.uTime.value=Me,g.offset.x=Me*.012,g.offset.y=Me*.007,v.position.y=xn+Math.sin(Me*.7)*.03;let Pe=ke*Math.PI*2-Math.PI/2,je=a.set(Math.cos(Pe)*.6,Math.sin(Pe),.45).normalize();y.top.value.copy(Q(ke,1)),y.bot.value.copy(Q(ke,2)),y.sun.value.copy(je),y.sunC.value.copy(Q(ke,3)).multiplyScalar(Math.max(0,je.y+.15)),r.fog.color.copy(y.bot.value),B.color.copy(Q(ke,3)),B.intensity=Q(ke,4),j.intensity=Q(ke,5),r.environmentIntensity=.25+Q(ke,5)*.5;{let Oe=n.rain||0;Oe>0&&(B.intensity*=1-.65*Oe,j.intensity*=1-.3*Oe,r.fog.color.lerp(ne.setHex(9082012),Oe*.6),y.top.value.lerp(V.setHex(6976636),Oe*.7),y.bot.value.lerp(V,Oe*.5))}if(je.y<0&&je.negate(),B.position.set(oe+je.x*100,pe+Math.max(je.y,.3)*100,Ce+je.z*100),B.target.position.set(oe,pe,Ce),H+=fe,H>6){H=0;let Oe=D.fromScene(C,0,.1,100);r.environment=Oe.texture,k&&k.dispose(),k=Oe}},n.sky=M,n.skyMat=A;let at=t==="h"?130:t==="m"?95:58,_t=t==="h"?50:t==="m"?40:28;n.view={x:0,z:0,fx:0,fz:1,c:-1};let wi=[],Oi=99;n.loadNature=fe=>{for(let Ue of n.procVeg)r.remove(Ue);n.obstacles=n.obstacles.filter(Ue=>!Ue.veg),n.canopy.length=0;let Me=fe.scene;Me.updateMatrixWorld(!0);let oe={tree:(Ue,Ge,ct)=>Ue>1.3&&Ue<15&&Ge<.75&&Math.random()<(ct>.52?.9:.06),pine:(Ue,Ge,ct)=>Ue>3&&Ue<20&&Ge<.85&&Math.random()<(ct>.5||Ue>10?.9:.04),any:(Ue,Ge)=>Ue>1.2&&Ue<16&&Ge<.8,under:(Ue,Ge,ct)=>Ue>.9&&Ue<13&&Ge<.9&&Math.random()<(ct>.5?.9:.3),forest:(Ue,Ge,ct)=>Ue>1&&Ue<13&&Ge<.8&&ct>.5,rock:(Ue,Ge)=>Ue>-1&&Ue<27&&Ge<1.6,meadow:(Ue,Ge,ct)=>Ue>1&&Ue<9&&Ge<.6&&ct<.48},pe=[["CommonTree_",[1,2,3,4,5],[7,11],{h:300,m:220,l:130},"tree",1],["Pine_",[1,2,3,4,5],[9,15],{h:260,m:190,l:110},"pine",1],["DeadTree_",[1,3],[5,8],{h:40,m:30,l:18},"any",1],["Rock_Medium_",[1,2,3],[.6,3.2],{h:260,m:200,l:140},"rock",2],["Bush_Common",["_Flowers"],[1,1.8],{h:520,m:360,l:200},"under",0],["Fern_",[1],[.7,1.1],{h:420,m:300,l:150},"forest",0],["Plant_",[1],[.5,.9],{h:300,m:200,l:100},"any",0],["Mushroom_Common",[""],[.25,.4],{h:160,m:100,l:50},"forest",0],["Flower_",["3_Group","4_Group"],[.35,.55],{h:600,m:400,l:200},"meadow",0]],Ce=new Fe,ke=new Fe,Pe=new Fe,je=new gn,Oe=new w,ot=new w;for(let[Ue,Ge,ct,At,$t,Tt]of pe){let _n=Ge.map(nn=>Me.getObjectByName(Ue+nn)).filter(Boolean);if(!_n.length)continue;let zt=Math.ceil(At[t]/_n.length);for(let nn of _n){je.setFromObject(nn),je.getSize(Oe),je.getCenter(ot);let rn=[];nn.traverse(G=>{G.isMesh&&rn.push(G)});let T=new Fe().makeTranslation(-ot.x,-je.min.y,-ot.z),W=[];for(let G=0,ce=0;ce<zt&&G<zt*30;G++){let me=de(-Dt*.82,Dt*.82),ve=de(-Dt*.82,Dt*.82),Le=We(me,ve),Je=vi(me,ve);if(!oe[$t](Le,Je,si(me,ve)))continue;{let Wt=oa(me,ve);if(Wt===1&&Ue!=="DeadTree_"&&Tt!==2||Wt===2&&Tt===1&&Math.random()>.12)continue}let Ye=de(ct[0],ct[1]),Ve=Ye/Oe.y,rt=de(0,6.283),kt=new Fe().multiplyMatrices(Ce.makeTranslation(me,Le-(Tt===1?.25:.05),ve),ke.makeRotationY(rt)).multiply(Pe.makeScale(Ve,Ve,Ve)).multiply(T);W.push({x:me,z:ve,M:kt,y:Le-(Tt===1?.25:.05),H:Ye}),ce++;let Mt=Math.max(Oe.x,Oe.z)*Ve/2;Tt===1&&(n.obstacles.push({x:me,z:ve,r:Math.max(.3,Ye*.035)}),Ue.startsWith("Dead")||n.canopy.push({x:me,z:ve,r:Mt*.8,y0:Le+Ye*.35,y1:Le+Ye})),Tt===2&&Ye>1&&n.obstacles.push({x:me,z:ve,r:Mt*.8})}let Y=rn.map(G=>{let ce=[].concat(G.material);for(let ve of ce)ve.envMapIntensity=.5,ve.vertexColors=!1,ve.needsUpdate=!0,/lea|pine|bush|fern|plant|flower|grass/i.test(ve.name+G.name)&&!ve.userData.wind&&(ve.userData.wind=1,ve.side=Kt,ve.onBeforeCompile=Le=>{Le.uniforms.uTime=$e.uTime,Le.vertexShader=`uniform float uTime;
`+Le.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
#ifdef USE_INSTANCING
vec3 ip=vec3(instanceMatrix[3]);float wv=sin(uTime*1.4+ip.x*.3+ip.z*.2)+.4*sin(uTime*3.1+ip.x);transformed.x+=wv*.012*max(position.y,0.);transformed.z+=wv*.006*max(position.y,0.);
#endif`)});let me=new Zn(G.geometry,G.material,W.length);return me.castShadow=Tt>0,me.receiveShadow=!0,me.count=0,me.frustumCulled=!1,r.add(me),{im:me,pm:G.matrixWorld.clone()}}),te=null;if(Tt===1){let G=Fi(nn,je),ce=new Qe({map:G,alphaTest:.45,transparent:!1,roughness:1,side:Kt});ce.onBeforeCompile=Le=>{Le.uniforms.uCam=jn,Le.vertexShader=`uniform vec3 uCam;
`+Le.vertexShader.replace("#include <beginnormal_vertex>","vec3 objectNormal = vec3(0., 1., 0.);").replace("#include <begin_vertex>","vec3 ip = vec3(instanceMatrix[3]); vec3 toC = normalize(vec3(uCam.x - ip.x, 0., uCam.z - ip.z) + 1e-5); vec3 transformed = vec3(toC.z, 0., -toC.x) * position.x + vec3(0., position.y, 0.);")};let me=Math.max(Oe.x,Oe.z)/Oe.y,ve=new Ai(me,1).translate(0,.5,0);te=new Zn(ve,ce,W.length),te.count=0,te.frustumCulled=!1,r.add(te)}wi.push({place:W,ims:Y,R:Tt?at:_t,bb:te})}}Oi=99};let Ln=new Fe,jn={value:new w};function Fi(fe,Me){let oe=new Sn(256,256),pe=new Kr,Ce=Me.getSize(new w),ke=Me.getCenter(new w),Pe=Math.max(Ce.x,Ce.z,Ce.y)/2,je=Math.max(Ce.x,Ce.z)/Ce.y,Oe=new Ri(-Ce.y*je/2,Ce.y*je/2,Ce.y/2,-Ce.y/2,.1,Pe*6);Oe.position.set(ke.x,ke.y,ke.z+Pe*3),Oe.lookAt(ke),pe.add(new Gl(16777215,1.6),new ns(16777215,1.2));let ot=fe.clone(!0);ot.traverse(At=>{At.isMesh&&(At.frustumCulled=!1)}),pe.add(ot);let Ue=e.getRenderTarget(),Ge=e.getClearColor(new Re),ct=e.getClearAlpha();return e.setRenderTarget(oe),e.setClearColor(0,0),e.clear(),e.render(pe,Oe),e.setRenderTarget(Ue),e.setClearColor(Ge,ct),oe.texture}n.cull=(fe,Me)=>{let oe=n.view;for(let pe of wi){let Ce=0,ke=pe.R*pe.R;for(let Pe of pe.place){let je=Pe.x-fe,Oe=Pe.z-Me,ot=je*je+Oe*Oe;if(!(ot>ke)){if(ot>144){let Ue=Pe.x-oe.x,Ge=Pe.z-oe.z,ct=Math.hypot(Ue,Ge)||1;if((Ue*oe.fx+Ge*oe.fz)/ct<oe.c)continue}for(let{im:Ue,pm:Ge}of pe.ims)Ue.setMatrixAt(Ce,Ln.multiplyMatrices(Pe.M,Ge));Ce++}}for(let{im:Pe}of pe.ims)Pe.count=Ce,Pe.instanceMatrix.needsUpdate=!0;if(pe.bb){let Pe=0,je=(pe.R*2.3)**2;for(let Oe of pe.place){let ot=Oe.x-fe,Ue=Oe.z-Me,Ge=ot*ot+Ue*Ue;if(Ge<=ke||Ge>je)continue;let ct=Oe.x-oe.x,At=Oe.z-oe.z,$t=Math.hypot(ct,At)||1;(ct*oe.fx+At*oe.fz)/$t<oe.c||(Ln.makeScale(Oe.H,Oe.H,Oe.H).setPosition(Oe.x,Oe.y,Oe.z),pe.bb.setMatrixAt(Pe++,Ln))}pe.bb.count=Pe,pe.bb.instanceMatrix.needsUpdate=!0}}};let X=n.update;return n.update=(fe,Me,oe,pe,Ce,ke)=>{X(fe,Me,oe,pe,Ce,ke),n.view&&jn.value.set(n.view.x,0,n.view.z),Oi+=fe,Oi>.25&&wi.length&&(Oi=0,n.cull(oe,Ce))},n}var nr=14,gd=220,vd={python:{base:[168,132,74],mid:[130,100,56],dark:[70,48,24],edge:[26,18,10],belly:[226,212,172]},mate:{base:[120,128,72],mid:[92,104,56],dark:[44,56,28],edge:[18,22,12],belly:[218,216,172]},baby:{base:[196,160,96],mid:[160,124,70],dark:[96,66,34],edge:[44,30,16],belly:[234,224,190]},emerald:{base:[40,150,70],mid:[60,176,90],dark:[236,240,220],edge:[20,80,40],belly:[214,226,120]},coral:{base:[200,40,32],mid:[236,200,60],dark:[20,16,14],edge:[240,214,80],belly:[230,200,150]},albino:{base:[246,236,214],mid:[250,244,230],dark:[236,190,70],edge:[214,160,50],belly:[252,248,238]},mamba:{base:[52,54,50],mid:[70,72,66],dark:[28,28,26],edge:[14,14,12],belly:[150,150,130]},rattler:{base:[176,148,104],mid:[206,182,136],dark:[104,78,50],edge:[52,38,24],belly:[232,220,190]},cobra:{base:[78,72,42],mid:[200,188,128],dark:[40,36,22],edge:[24,22,14],belly:[222,208,150],bands:9},blackmamba:{base:[104,106,96],mid:[120,122,110],dark:[80,82,74],edge:[64,66,60],belly:[196,196,170]},anaconda:{base:[92,104,52],mid:[112,120,62],dark:[26,26,16],edge:[14,14,10],belly:[204,196,120]},ratsnake:{base:[138,118,66],mid:[168,148,88],dark:[58,48,28],edge:[34,28,18],belly:[232,216,160]},golden:{base:[222,170,50],mid:[250,210,90],dark:[150,96,20],edge:[90,56,10],belly:[250,236,170]}},Um={},Xx=r=>Um[r]||(Um[r]=Lm(vd[r])),km={python:{w:1,taper:.45,len:1.5,h:.58,hb:.44,brow:.5,eye:[.62,.3,.5],er:.2,pupil:"slit",eyeC:13208092,pits:"labial",neck:.74,tongue:2757656},rattler:{w:1.3,taper:.66,len:1.3,h:.52,hb:.42,brow:1,eye:[.66,.32,.45],er:.17,pupil:"slit",eyeC:11891770,pits:"viper",neck:.5,tongue:1314832,fangs:1.4},cobra:{w:.86,taper:.32,len:1.6,h:.56,hb:.44,brow:.3,eye:[.6,.32,.55],er:.21,pupil:"round",eyeC:2825488,neck:.94,tongue:1314832,fangs:.7},mamba:{w:.78,taper:.28,len:1.85,h:.5,hb:.4,brow:.7,eye:[.6,.33,.58],er:.2,pupil:"round",eyeC:1906963,neck:.88,tongue:1708564,fangs:.8},anaconda:{w:1.12,taper:.4,len:1.6,h:.42,hb:.36,brow:.2,eye:[.5,.62,.5],er:.16,pupil:"slit",eyeC:11110970,neck:.84,tongue:2233882,nosTop:!0}};function Om(r,e,t,n,i=!1){let s=(n+1)/2,a=r.w*(1-r.taper*s*s);return r.taper>.5&&(a*=1+.16*Math.max(0,.45-s)),e*=a,i?t=Math.min(0,t)*r.hb*(1-.38*s):t>0?(t*=r.h*(1-.3*s)*(1-.22*Math.min(1,(e/a)**2)),t+=r.brow*.07*Math.exp(-(((s-.55)/.12)**2))*Math.min(1,Math.abs(e/a)*1.6)):t*=.06,[e,t,n*r.len]}var bd={};function qx(r){if(bd[r])return bd[r];let e=km[r],t=new Xe(1,34,24),n=new Xe(1,30,12,0,Math.PI*2,Math.PI/2,Math.PI/2);for(let[i,s]of[[t,!1],[n,!0]]){let a=i.attributes.position;for(let o=0;o<a.count;o++)a.setXYZ(o,...Om(e,a.getX(o),a.getY(o),a.getZ(o),s));i.computeVertexNormals()}return n.translate(0,0,e.len*.95),bd[r]={up:t,lo:n,H:e}}var oo=(r,e,t,n)=>{let i=Math.hypot(e,t,n);return Om(r,e/i,t/i,n/i)},Yx=new jt({color:14262811,roughness:.05,clearcoat:1,emissive:3810304,emissiveIntensity:.35}),Kx=new Qe({color:328965,roughness:.1}),xd=new Qe({color:1182726,roughness:.6}),Nm=new Qe({color:12083306,roughness:.5,side:Kt}),Jx=new Qe({color:16052454,roughness:.3}),Cr=class{constructor(e,{pal:t="python",len:n=3,girth:i=1,hood:s=!1,rattle:a=!1,head:o="python"}={}){this.scene=e,this.len=n,this.girth=i,this.x=0,this.z=0,this.yaw=0,this.spd=0,this.phase=Math.random()*9,this.path=[],this.alive=!0,this.lunge=0;let l=Xx(t);this.mat=new jt({map:l.map,normalMap:l.nor,normalScale:new se(.9,.9),roughness:.42,clearcoat:.6,clearcoatRoughness:.3,envMapIntensity:1,iridescence:o==="python"||o==="anaconda"?.35:.12,iridescenceIOR:1.6});let c=gd*(nr+1);this.P=new Float32Array(c*3),this.N=new Float32Array(c*3),this.U=new Float32Array(c*2);let h=[];for(let M=0;M<gd-1;M++)for(let C=0;C<nr;C++){let D=M*(nr+1)+C,k=D+nr+1;h.push(D,k,D+1,D+1,k,k+1)}let u=new it;u.setIndex(h),u.setAttribute("position",new gt(this.P,3).setUsage(Jl)),u.setAttribute("normal",new gt(this.N,3).setUsage(Jl)),u.setAttribute("uv",new gt(this.U,2).setUsage(Jl)),this.geo=u,this.mesh=new De(u,this.mat),this.mesh.frustumCulled=!1,this.mesh.castShadow=this.mesh.receiveShadow=!0;let d=this.head=new ft,p=qx(km[o]?o:"python"),f=this.H=p.H,g=new De(p.up,this.mat);g.castShadow=!0,d.add(g),this.jaw=new ft,this.jaw.position.z=-f.len*.95,d.add(this.jaw);let m=new De(p.lo,this.mat);m.castShadow=!0,this.jaw.add(m);let b=new De(new Pi(1,24),Nm);b.rotation.x=-Math.PI/2,b.scale.set(f.w*.5,f.len*.72,1),b.position.set(0,-.015,f.len*.92),this.jaw.add(b);let x=new De(new Pi(1,24),Nm);x.rotation.x=Math.PI/2,x.scale.set(f.w*.5,f.len*.72,1),x.position.y=-.07,d.add(x),this.eyeMat=Yx.clone(),this.eyeMat.color.setHex(f.eyeC),this.eyeC=f.eyeC;let v=new Qe({color:f.tongue,roughness:.35});for(let M of[-1,1]){let[C,D,k]=oo(f,M*f.eye[0],f.eye[1],f.eye[2]),H=new De(new Xe(f.er*.78,18,12),this.eyeMat);H.position.set(C*.9,D*.9,k),H.scale.set(.75,.95,1),d.add(H);let j=new De(new Xe(f.er,12,8),Kx);f.pupil==="slit"?j.scale.set(.12,.8,.2):j.scale.set(.38,.45,.2),j.scale.multiplyScalar(.78),j.position.set(C*.9+M*f.er*.5,D*.9,k+f.er*.15),j.rotation.y=M*.9,d.add(j);let[B,K,q]=oo(f,M*.2,f.nosTop?.6:.35,.95),ne=new De(new Xe(.05,8,6),xd);if(ne.position.set(B,K*.95,q),d.add(ne),f.pits==="viper"){let[V,Q,Z]=oo(f,M*.66,.12,.78),ge=new De(new Xe(.055,8,6),xd);ge.position.set(V*.98,Q,Z),d.add(ge)}if(f.pits==="labial")for(let V=0;V<4;V++){let[Q,Z,ge]=oo(f,M*.9,.03,.25+V*.16),Ee=new De(new Xe(.038,6,5),xd);Ee.scale.set(.5,1,1.4),Ee.position.set(Q*.99,Z+.01,ge),d.add(Ee)}if(f.fangs){let V=new De(new wn(.045,.22*f.fangs,8),Jx);V.rotation.x=Math.PI;let[Q,,Z]=oo(f,M*.22,-.1,.88);V.position.set(Q,-.11*f.fangs,Z),d.add(V),(this.fangs=this.fangs||[]).push(V)}}let y=this.tongue=new ft,A=new De(new bn(.06,.03,.9),v);A.position.z=.45,y.add(A);for(let M of[-1,1]){let C=new De(new bn(.04,.03,.35),v);C.position.set(M*.07,0,1.02),C.rotation.y=M*.4,y.add(C)}if(y.position.set(0,-.05,f.len*.85),d.add(y),this.gape=0,this.bulges=[],this.lastNow=0,this.coil=0,this.coilT=0,this.mode="slither",s){this.hoodG=new ft;for(let M of[-1,1]){let C=new De(new Xe(1,16,10),this.mat);C.scale.set(.75,.18,1.05),C.position.set(M*.62,-.05,-.95),C.rotation.z=M*-.35,this.hoodG.add(C)}this.hoodG.scale.setScalar(.01),d.add(this.hoodG)}if(a){this.rattle=new ft;let M=new Qe({color:13482122,roughness:.5});for(let C=0;C<4;C++){let D=new De(new Xe(1,10,8),M);D.scale.set(.9-C*.14,.6-C*.08,.7),D.position.z=-C*.95,this.rattle.add(D)}e.add(this.rattle)}this.hood=0,this.rise=0,this.cloud=0,e.add(this.mesh,d)}shedCopy(){let e=new it;e.setIndex(this.geo.index.clone());for(let n of["position","normal","uv"])e.setAttribute(n,this.geo.attributes[n].clone());e.setDrawRange(0,this.geo.drawRange.count);let t=new De(e,new Qe({map:this.mat.map,color:16051416,transparent:!0,opacity:.55,roughness:.8,side:Kt,depthWrite:!1}));return t.frustumCulled=!1,this.scene.add(t),t}swallow(e){this.bulges.push({d:this.radius()*1.2,s:Math.max(.15,Math.min(1,e)),life:1}),this.gape=1}radius(){return(.13+Math.sqrt(this.len)*.075)*this.girth}place(e,t,n=0){this.x=e,this.z=t,this.yaw=n,this.path=[];for(let i=0;i<80;i++)this.path.push({x:e-Math.sin(n)*i*.12,z:t-Math.cos(n)*i*.12})}move(e,t,n){this.spd+=(t-this.spd)*Math.min(1,e*4);let i=this.radius(),s=this.x,a=this.z;this.x+=Math.sin(this.yaw)*this.spd*e,this.z+=Math.cos(this.yaw)*this.spd*e;for(let c of n){let h=this.x-c.x,u=this.z-c.z,d=c.r+i*.8;if(Math.abs(h)<d&&Math.abs(u)<d&&h*h+u*u<d*d){let p=Math.hypot(h,u)||1;this.x=c.x+h/p*d,this.z=c.z+u/p*d}}let o=Dt*.9;this.x=Math.max(-o,Math.min(o,this.x)),this.z=Math.max(-o,Math.min(o,this.z)),vi(this.x,this.z)>2.2&&We(this.x,this.z)>We(s,a)&&(this.x=s,this.z=a,this.spd*=.5);let l=this.path[0];if(Math.hypot(this.x-l.x,this.z-l.z)>.1){this.path.unshift({x:this.x,z:this.z});let c=(this.len+2)/.1+20|0;this.path.length>c&&(this.path.length=c)}this.phase+=e*(1.5+this.spd*1.4)*(this.mode==="swim"?1.35:this.mode==="creep"?.5:1)}steer(e,t,n,i,s){let a=Math.atan2(t-this.x,n-this.z)-this.yaw;a=Math.atan2(Math.sin(a),Math.cos(a)),this.yaw+=Math.max(-1,Math.min(1,a*2))*2.6*e,this.move(e,i*Math.max(.3,Math.cos(a)),s)}render(e,t=null){let n=this.radius(),i=this.path,s=Math.max(.05,n*.45),a=Math.max(4,Math.min(gd,Math.floor(this.len/s))),o=Math.min(.1,Math.max(0,e-this.lastNow));this.lastNow=e;for(let V=this.bulges.length-1;V>=0;V--){let Q=this.bulges[V];Q.d<this.len*.45?Q.d+=o*(.5+n):Q.life-=o/30,Q.life<=0&&this.bulges.splice(V,1)}this.gape=Math.max(0,this.gape-o*1.6);let l=n*1.1*Math.min(1,this.spd/4+.12),c=this.mode,h={slither:1,creep:.12,swim:1.45,sidewind:1.7,climb:.55}[c]??1,u={slither:1,creep:1.6,swim:1.15,sidewind:.85,climb:.6}[c]??1;this.coil+=(this.coilT-this.coil)*Math.min(1,o*2.2);let d=this.coil,p=n*1.5,f=2*n*1.1/(2*Math.PI),g=new Float32Array(a),m=new Float32Array(a),b=new Float32Array(a),x=new Float32Array(a),v=new Float32Array(a),y=0,A=0;for(let V=0;V<a;V++){let Q=V*s+n*.9;for(;A<i.length-2;){let $=Math.hypot(i[A+1].x-i[A].x,i[A+1].z-i[A].z);if(y+$>=Q)break;y+=$,A++}let Z=i[A],ge=i[Math.min(A+1,i.length-1)],Ee=Math.hypot(ge.x-Z.x,ge.z-Z.z)||1,ae=Math.min(1,(Q-y)/Ee),ue=Z.x+(ge.x-Z.x)*ae,be=Z.z+(ge.z-Z.z)*ae,Te=(Z.x-ge.x)/Ee,_e=(Z.z-ge.z)/Ee,R=V/(a-1),E=this.phase-Q*2.2/((n*4+.6)*u),O=Math.sin(E)*l*h*Math.min(1,Q/(n*5));ue+=-_e*O,be+=Te*O;let N=c==="sidewind"?Math.max(0,Math.sin(E+1.57))*n*1.1*Math.min(1,this.spd/3):0;if(d>.01){let $=(-p+Math.sqrt(p*p+2*f*Q))/f,F=p+f*$,ee=this.yaw+Math.PI+$;ue+=(this.x+Math.sin(ee)*F-ue)*d,be+=(this.z+Math.cos(ee)*F-be)*d}let I=this.H.neck,U=R<.07?I+(1-I)*(R/.07):1-Math.pow(Math.max(0,(R-.45)/.55),1.5)*.94,S=1;for(let $ of this.bulges)S+=$.s*$.life*.9*Math.exp(-(((Q-$.d)/(n*2.4))**2));let L=n*U*S;g[V]=ue,b[V]=be,x[V]=L,v[V]=Q;let z=We(ue,be);m[V]=(z<xn-L*.6?xn-L*.2+Math.sin(this.phase*.7+V*.3)*L*.08:z+L*.56)+N}let M=this.P,C=this.N,D=this.U,k=n*7.5;for(let V=0;V<a;V++){let Q=Math.max(0,V-1),Z=Math.min(a-1,V+1),ge=g[Z]-g[Q],Ee=m[Z]-m[Q],ae=b[Z]-b[Q],ue=Math.hypot(ge,Ee,ae)||1;ge/=ue,Ee/=ue,ae/=ue;let be=-ae,Te=ge,_e=Math.hypot(be,Te)||1;be/=_e,Te/=_e;let R=-Te*Ee,E=Te*ge-be*ae,O=be*Ee;for(let N=0;N<=nr;N++){let I=N/nr*Math.PI*2,U=Math.cos(I),S=Math.sin(I),L=V*(nr+1)+N,z=be*U+R*S,$=E*S,F=Te*U+O*S,ee=S>0?.85:.55,re=1+(S<0?.06:0);M[L*3]=g[V]+be*U*x[V]*re+R*S*x[V]*ee,M[L*3+1]=m[V]+E*S*x[V]*ee,M[L*3+2]=b[V]+Te*U*x[V]*re+O*S*x[V]*ee,C[L*3]=z,C[L*3+1]=$,C[L*3+2]=F,D[L*2]=N/nr+.25,D[L*2+1]=v[V]/k}}let H=this.geo;H.setDrawRange(0,(a-1)*nr*6),H.attributes.position.needsUpdate=H.attributes.normal.needsUpdate=H.attributes.uv.needsUpdate=!0;let j=We(this.x,this.z),B=j<xn-n*.6?xn-n*.3:Math.max(j,xn-.3),K=We(this.x+Math.sin(this.yaw)*n*2,this.z+Math.cos(this.yaw)*n*2),q=this.lunge*n*1.2;if(this.head.position.set(this.x+Math.sin(this.yaw)*(q-n*.2),B+n*.55+this.lunge*n*.3,this.z+Math.cos(this.yaw)*(q-n*.2)),this.head.position.y+=this.rise*n*2.2+this.coil*n*.9,this.head.rotation.set(-Math.atan2(K-B,n*2)*.8-this.lunge*.25-this.rise*.35,this.yaw,0,"YXZ"),this.head.scale.setScalar(n*1.12),this.hoodG&&this.hoodG.scale.setScalar(Math.max(.01,this.hood)),this.rattle){let V=a-1,Q=Math.max(0,V-2),Z=g[V]-g[Q],ge=b[V]-b[Q];this.rattle.position.set(g[V],m[V]+Math.sin(e*60)*this.hood*.03,b[V]),this.rattle.rotation.set(0,Math.atan2(Z,ge)+Math.PI,0),this.rattle.scale.setScalar(Math.max(.05,x[Math.max(0,V-3)])*.9),this.rattle.translateZ(0)}if(this.eyeMat.color.setHex(this.cloud>.5?10466504:this.eyeC),this.jaw.rotation.x=Math.max(this.lunge*.7,this.gape*.8),this.fangs)for(let V of this.fangs)V.visible=this.jaw.rotation.x>.12;let ne=(e*1.2+this.phase*.05)%2.2;this.tongue.visible=ne<.3,this.tongue.scale.z=Math.sin(Math.min(1,ne/.3)*Math.PI),t?this.mat.color.copy(t):this.mat.color.setRGB(1,1,1)}dispose(){this.scene.remove(this.mesh,this.head),this.rattle&&this.scene.remove(this.rattle),this.geo.dispose(),this.mat.dispose()}};function Fm(r){let e=new Map,t=new Map,n=r.clone();return zm(r,n,function(i,s){e.set(s,i),t.set(i,s)}),n.traverse(function(i){if(!i.isSkinnedMesh)return;let s=i,a=e.get(i),o=a.skeleton.bones;s.skeleton=a.skeleton.clone(),s.bindMatrix.copy(a.bindMatrix),s.skeleton.bones=o.map(function(l){return t.get(l)}),s.bind(s.skeleton,s.bindMatrix)}),n}function zm(r,e,t){t(r,e);for(let n=0;n<r.children.length;n++)zm(r.children[n],e.children[n],t)}function Hm(r,e=!1){let t=r[0].index!==null,n=new Set(Object.keys(r[0].attributes)),i=new Set(Object.keys(r[0].morphAttributes)),s={},a={},o=r[0].morphTargetsRelative,l=new it,c=0;for(let h=0;h<r.length;++h){let u=r[h],d=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in u.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;s[p]===void 0&&(s[p]=[]),s[p].push(u.attributes[p]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in u.morphAttributes){if(!i.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;a[p]===void 0&&(a[p]=[]),a[p].push(u.morphAttributes[p])}if(e){let p;if(t)p=u.index.count;else if(u.attributes.position!==void 0)p=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,h),c+=p}}if(t){let h=0,u=[];for(let d=0;d<r.length;++d){let p=r[d].index;for(let f=0;f<p.count;++f)u.push(p.getX(f)+h);h+=r[d].attributes.position.count}l.setIndex(u)}for(let h in s){let u=Bm(s[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in a){let u=a[h][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let d=0;d<u;++d){let p=[];for(let g=0;g<a[h].length;++g)p.push(a[h][g][d]);let f=Bm(p);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(f)}}return l}function Bm(r){let e,t,n,i=-1,s=0;for(let c=0;c<r.length;++c){let h=r[c];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=h.gpuType),i!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=h.count*t}let a=new e(s),o=new gt(a,t,n),l=0;for(let c=0;c<r.length;++c){let h=r[c];if(h.isInterleavedBufferAttribute){let u=l/t;for(let d=0,p=h.count;d<p;d++)for(let f=0;f<t;f++){let g=h.getComponent(d,f);o.setComponent(d+u,f,g)}}else a.set(h.array,l);l+=h.count*t}return i!==void 0&&(o.gpuType=i),o}function yd(r,e){if(e===fm)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),r;if(e===so||e===Yl){let t=r.getIndex();if(t===null){let a=[],o=r.getAttribute("position");if(o!==void 0){for(let l=0;l<o.count;l++)a.push(l);r.setIndex(a),t=r.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),r}let n=t.count-2,i=[];if(e===so)for(let a=1;a<=n;a++)i.push(t.getX(0)),i.push(t.getX(a)),i.push(t.getX(a+1));else for(let a=0;a<n;a++)a%2===0?(i.push(t.getX(a)),i.push(t.getX(a+1)),i.push(t.getX(a+2))):(i.push(t.getX(a+2)),i.push(t.getX(a+1)),i.push(t.getX(a)));i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let s=r.clone();return s.setIndex(i),s.clearGroups(),s}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),r}var Zx=new Qe({vertexColors:!0,roughness:.65,side:Kt});function ss(r){let e=[];r.traverse(t=>{t.children.some(n=>n.isMesh)&&e.push(t)});for(let t of e){let n=t.children.filter(a=>a.isMesh);if(n.length<2)continue;let i=n.map(a=>{a.updateMatrix();let o=a.geometry.clone().applyMatrix4(a.matrix);o.index&&(o=o.toNonIndexed());let l=o.attributes.position.count,c=a.material;if(!o.attributes.color||!c.vertexColors){let h=c.color,u=new Float32Array(l*3);for(let d=0;d<l;d++)u.set([h.r,h.g,h.b],d*3);o.setAttribute("color",new gt(u,3))}for(let h of Object.keys(o.attributes))["position","normal","color"].includes(h)||o.deleteAttribute(h);return o}),s=new De(Hm(i),Zx);s.castShadow=!0,n.forEach(a=>t.remove(a)),t.add(s)}return r}var sc=tc(),la=()=>new Qe({vertexColors:!0,roughness:.8}),Ct=(r,e={})=>new Qe({color:r,roughness:.6,...e}),_d=new jt({color:722950,roughness:.05,clearcoat:1}),lo=Ct(14918560,{side:Kt}),Qx=(r,e,t)=>r.map((n,i)=>n+(e[i]-n)*t);function Zt(r,e,t,n,{sy:i=1,sx:s=1,seg:a=24}={}){let o=new Xe(1,a,Math.round(a*.7));o.rotateX(Math.PI/2);let l=o.attributes.position,c=new Float32Array(l.count*3);for(let h=0;h<l.count;h++){let u=l.getX(h),d=l.getY(h),p=l.getZ(h),f=(p+1)/2,g=e(f);l.setXYZ(h,u*g*s,d*g*i,p*r/2);let m=Math.min(1,Math.max(0,(d+.35)/.8));c.set(Qx(n,t,m*m*(3-2*m)),h*3)}return o.setAttribute("color",new gt(c,3)),o.computeVertexNormals(),o}var Ie=(r,e,t,n=0,i=0,s=0)=>{let a=new De(e,t);return a.position.set(n,i,s),r.add(a),a},Pt=(r,e,t,n)=>{let i=new ft;return i.position.set(e,t,n),r.add(i),i};function Gm(r,e,t,n,i){let s=[];for(let o of[-1,1])for(let l=0;l<3;l++)s.push(e*o,t,n,e*o+o*i,t+(l-1)*i*.25,n-i*.3);let a=new it;a.setAttribute("position",new He(s,3)),r.add(new Tr(a,new Zi({color:16777215,transparent:!0,opacity:.55})))}var Md=(r,e,t,n,i)=>{for(let s of[-1,1])Ie(r,new Xe(i,12,10),_d,e*s,t,n)};function Sd(r={}){let e=new ft,t=la(),n=r.top||[.42,.35,.28],i=r.bot||[.88,.82,.72],s=Ie(e,Zt(.19,l=>.056*Math.pow(Math.sin(Math.PI*(l*.88+.06)),.7)*(1.12-.3*l),n,i,{sy:.85}),t,0,.055,0),a=e.head=Pt(e,0,.07,.095);Ie(a,Zt(.1,l=>.042*(1-.82*Math.pow(l,1.5)),n,i),t,0,0,.03),Ie(a,new Xe(.009,8,6),lo,0,-.002,.08),Md(a,.022,.015,.045,.009);for(let l of[-1,1]){let c=Ie(a,new Pi(.027,16),new Qe({vertexColors:!1,color:7232846,side:Kt,map:sc}),l*.026,.035,.012);c.rotation.y=l*.5;let h=Ie(a,new Pi(.019,14),lo,l*.0262,.035,.014);h.rotation.y=l*.5}Gm(a,.012,0,.07,.05);let o=e.tail=Pt(e,0,.05,-.09);Ie(o,new $s(new Qs([new w(0,0,0),new w(0,-.025,-.09),new w(.02,-.035,-.18),new w(-.01,-.03,-.26)]),16,.006,5),lo);for(let[l,c]of[[-.03,.06],[.03,.06],[-.035,-.05],[.035,-.05]])Ie(e,new Xe(.012,8,6),lo,l,.008,c).scale.set(.8,.5,1.4);return e.anim=(l,c,h,u)=>{let d=c>.5;s.position.y=.055+(d?Math.abs(Math.sin(l.ph*4))*.012:Math.sin(u*6)*.002),o.rotation.y=Math.sin(u*(d?9:2)+l.ph)*(d?.45:.2),a.rotation.x=d?0:Math.sin(u*3+l.ph)*.08,a.position.z=.095+Math.sin(u*25)*.002},ss(e)}function Vm(){let r=new ft,e=la(),t=[.5,.4,.3],n=[.92,.88,.82],i=r.bodyG=Pt(r,0,.14,0);Ie(i,Zt(.32,a=>.125*(1-.4*a)+.025*Math.sin(Math.PI*a),t,n,{sy:.92}),e,0,0,-.01).rotation.x=-.2;for(let a of[-1,1])Ie(i,Zt(.15,o=>.07*Math.sin(Math.PI*o),t,n),e,a*.07,-.04,-.08);let s=r.head=Pt(i,0,.11,.14);Ie(s,Zt(.14,a=>.06*(1-.5*Math.pow(a,1.4)),t,n),e,0,0,.03),Ie(s,new Xe(.011,8,6),lo,0,-.008,.1);for(let a of[-1,1])Ie(s,new Xe(.018,12,10),new jt({color:2364426,roughness:.05,clearcoat:1}),a*.045,.018,.05);Gm(s,.015,-.01,.09,.06),r.ears=[];for(let a of[-1,1]){let o=Pt(s,a*.028,.045,0);o.rotation.z=a*-.15;let l=Ie(o,Zt(.17,h=>.028*Math.pow(Math.sin(Math.PI*h),.6),t,t,{sx:.42}),e,0,.08,0);l.rotation.x=-Math.PI/2;let c=Ie(o,Zt(.14,h=>.02*Math.pow(Math.sin(Math.PI*h),.6),[.9,.62,.6],[.9,.62,.6],{sx:.3}),Ct(15247520),0,.08,.009);c.rotation.x=-Math.PI/2,r.ears.push(o)}Ie(i,new Xe(.04,12,10),Ct(16184042,{map:sc}),0,.04,-.17),r.hind=[];for(let a of[-1,1]){let o=Pt(i,a*.07,-.08,-.06);Ie(o,Zt(.13,l=>.022,t,n),e,0,-.05,.04),r.hind.push(o)}r.front=[];for(let a of[-1,1]){let o=Pt(i,a*.04,-.05,.09);Ie(o,Zt(.08,l=>.014,n,n),e,0,-.04,0).rotation.x=Math.PI/2,r.front.push(o)}return r.anim=(a,o,l,c)=>{let h=o>.5,u=h?Math.sin(a.ph*1.5*2):0;i.rotation.x=h?-u*.25:Math.sin(c*1.5)*.02,r.hind.forEach(d=>d.rotation.x=h?Math.max(0,u)*.9:0),r.front.forEach(d=>d.rotation.x=h?-u*.6:0),r.ears.forEach((d,p)=>d.rotation.x=h?-.7-u*.2:Math.sin(c*(1.3+p*.4)+a.ph)*.25-.1),s.position.z=.14+(h?0:Math.sin(c*22)*.003)},ss(r)}function Wm(){let r=new ft,e=new Qe({vertexColors:!0,roughness:.35}),t=[.28,.45,.16],n=[.88,.86,.62],i=r.bodyG=Pt(r,0,.035,0);Ie(i,Zt(.13,c=>.05*(.62+.5*Math.sin(Math.PI*c*.86)),t,n,{sy:.55}),e,0,0,0);let s=Ct(2112018,{roughness:.4});for(let[c,h]of[[-.02,-.02],[.022,-.01],[0,.02],[-.025,.025],[.018,-.04]])Ie(i,new Xe(.009,8,6),s,c,.024,h).scale.set(1,.25,1.2);let a=r.throat=Ie(i,new Xe(.022,12,8),Ct(15262384),0,-.01,.045);a.scale.set(1,.5,.8);let o=new jt({color:13148208,roughness:.05,clearcoat:1});for(let c of[-1,1])Ie(i,new Xe(.017,12,10),e,c*.026,.022,.035),Ie(i,new Xe(.013,12,10),o,c*.029,.028,.04),Ie(i,new bn(.012,.004,.004),_d,c*.033,.029,.052);let l=[];for(let c of[-1,1]){let h=Pt(i,c*.038,0,-.035);Ie(h,Zt(.06,p=>.014,t,n),e,c*.015,0,.01).rotation.y=c*.5;let u=Pt(h,c*.035,-.005,.03);Ie(u,Zt(.06,p=>.01,t,n),e,0,0,-.025).rotation.y=-c*.3,Ie(u,new Xe(.015,8,6),Ct(5140010),0,-.012,-.055).scale.set(1.3,.25,1.6),l.push(h);let d=Pt(i,c*.03,-.01,.035);Ie(d,Zt(.04,p=>.007,t,n),e,0,-.012,.01).rotation.x=.9}return r.anim=(c,h,u,d)=>{let p=h>.5,f=p?Math.max(0,Math.sin(c.ph*3)):0;l.forEach(g=>{g.rotation.x=-f*1.1}),i.rotation.x=-f*.35,a.scale.y=.5+Math.max(0,Math.sin(d*4+c.ph))*.35},ss(r)}function jm(){let r=new ft,e=la(),t=[.42,.39,.35],n=[.74,.6,.44],i=r.bodyG=Pt(r,0,.11,0);Ie(i,Zt(.17,l=>.072*(.72+.38*Math.sin(Math.PI*l)),t,n,{sy:.92}),e);let s=Ct(16052196);for(let l of[-1,1])for(let c=0;c<4;c++)Ie(i,new Ci(.004,.03,3,6),s,l*.066,-.012-c*.008,-.03+c*.01).rotation.set(Math.PI/2,0,l*.3);let a=r.head=Pt(i,0,.07,.065);Ie(a,new Xe(.037,14,10),Ct(6975092,{map:sc}),0,0,.01),Ie(a,new Xe(.03,12,8),Ct(1315344),0,-.016,.022).scale.set(.9,.7,.8);for(let l of[-1,1])Ie(a,new $i(.03,.003,4,16,1.6),s,l*.002,-.004,.018).rotation.set(0,l*Math.PI/2,-.9);Ie(a,new wn(.009,.022,8).rotateX(Math.PI/2),Ct(1709586),0,-.004,.05),Md(a,.025,.008,.028,.006);let o=Ie(a,new Ci(.008,.03,4,8),Ct(1183760),0,.055,.02);o.rotation.x=.6,o.scale.set(1,1,.6),Ie(i,new bn(.06,.01,.05),Ct(4867136,{map:sc}),0,.02,-.09).rotation.x=.4,r.wings=[];for(let l of[-1,1]){let c=Pt(i,l*.055,.02,0);Ie(c,Zt(.11,h=>.035*Math.sin(Math.PI*h),t,t,{sx:.3}),e,l*.01,0,-.01),r.wings.push(c)}for(let l of[-.02,.02])Ie(r,new tn(.004,.003,.07,5),Ct(10123866),l,.035,0);return r.anim=(l,c,h,u)=>{let d=c>.5,p=l.air>0;a.position.z=.065+(d&&!p?Math.sin(l.ph*4)*.012:0),a.rotation.x=d?0:Math.sin(u*2+l.ph)*.15;let f=p?Math.sin(u*32)*.9:0;r.wings.forEach((g,m)=>g.rotation.z=(m?-1:1)*f),i.rotation.x=p?-.25:0},ss(r)}function Xm(){let r=new ft,e=la(),t=[.28,.25,.2],n=[.44,.4,.33],i=Ct(2301208),s=Ct(5524030),a=r.bodyG=Pt(r,0,.17,0);Ie(a,Zt(.56,h=>.085*Math.pow(Math.sin(Math.PI*(h*.9+.05)),.55)*(1-.15*h),t,n,{sy:.9}),e,0,0,0);let o=r.head=Pt(a,0,.03,.23);Ie(o,Zt(.2,h=>.062*(1-.85*Math.pow(h,1.3)),t,n),e,0,0,.06),Ie(o,new Xe(.014,8,6),i,0,-.004,.16);for(let h of[-1,1])Ie(o,new Xe(.028,10,8),s,h*.042,.042,0).scale.set(1,.8,.45);Md(o,.036,.022,.075,.011);let l=r.tail=Pt(a,0,.02,-.27);Ie(l,new $s(new Qs([new w(0,0,0),new w(0,-.04,-.16),new w(0,-.05,-.32),new w(0,-.03,-.46)]),14,.035,7),s),Ie(l,new Xe(.03,8,6),i,0,-.03,-.47);let c=[];for(let[h,u]of[[-.05,.17],[.05,.17],[-.055,-.16],[.055,-.16]]){let d=Pt(a,h,-.04,u);Ie(d,Zt(.13,()=>.018,n,n),i,0,-.07,0).rotation.x=Math.PI/2,c.push(d)}return r.anim=(h,u,d,p)=>{let f=u>.5,g=h.ph*2.2;c.forEach((m,b)=>m.rotation.x=f?Math.sin(g+(b%2?0:Math.PI)+(b>1?Math.PI/2:0))*.8:0),a.position.y=.17+(f?Math.abs(Math.sin(g))*.02:0),a.rotation.x=f?Math.sin(g)*.05:0,l.rotation.x=f?-.15+Math.sin(g)*.1:h.wind>0?-.6:-.3+Math.sin(p*1.5)*.08,o.rotation.y=f?0:Math.sin(p*.9+h.ph)*.5},ss(r)}function qm(){let r=Sd({top:[.11,.085,.065],bot:[.32,.27,.21]}),e=new ft;return r.scale.setScalar(1.55),e.add(r),e.anim=r.anim,e}function Ym(){let r=new ft,e=la(),t=[.42,.38,.3],n=[.6,.55,.45],i=Pt(r,0,.1,0);Ie(i,Zt(.13,o=>.05*(.7+.4*Math.sin(Math.PI*o)),t,n),e);let s=Pt(i,0,.045,.07);Ie(s,new Xe(.03,12,9),Ct(6971730),0,0,.005),Ie(s,new wn(.008,.028,8).rotateX(Math.PI/2),Ct(14208936),0,-.004,.04);for(let o of[-1,1])Ie(s,new Xe(.009,8,6),Ct(15920336,{roughness:.2}),o*.02,.008,.018),Ie(s,new Xe(.004,6,5),_d,o*.026,.008,.022);let a=Ie(i,new bn(.04,.008,.13),Ct(6182214),0,.01,-.12);a.rotation.x=.25,r.wings=[];for(let o of[-1,1]){let l=Pt(i,o*.04,.01,0);Ie(l,Zt(.09,c=>.03*Math.sin(Math.PI*c),t,t,{sx:.3}),e,o*.008,0,-.01),r.wings.push(l)}for(let o of[-.014,.014])Ie(r,new tn(.003,.002,.06,5),Ct(12101768),o,.03,0);return r.anim=(o,l,c,h)=>{let u=o.air>0,d=l>.5;i.position.y=.1+(d&&!u?Math.abs(Math.sin(o.ph*5))*.025:0),s.rotation.x=d?0:Math.sin(h*3+o.ph)*.2,a.rotation.x=.25+Math.sin(h*4+o.ph)*(d?.15:.05);let p=u?Math.sin(h*34)*.9:0;r.wings.forEach((f,g)=>f.rotation.z=(g?-1:1)*p)},ss(r)}function Km(){let r=new ft,e=Ct(3877919),t=Ct(15260864),n=Ct(15119660,{roughness:.4}),i=Ct(1446156),s=Pt(r,0,0,0);Ie(s,Zt(.62,c=>.13*Math.pow(Math.sin(Math.PI*(c*.9+.05)),.6),[.1,.07,.045],[.2,.15,.1]),la(),0,0,0);let a=Pt(s,0,.06,.32);Ie(a,new Xe(.09,14,10),e,0,0,0),Ie(a,new Xe(.05,10,8),n,0,-.005,.07).scale.set(1,.7,.8),Ie(a,new wn(.028,.07,8).rotateX(Math.PI/2),n,0,-.01,.13),Ie(a,new wn(.014,.03,6).rotateX(Math.PI*.65),i,0,-.03,.165);for(let c of[-1,1])Ie(a,new Xe(.014,8,6),Ct(15909424,{roughness:.1}),c*.05,.02,.06);Ie(a,new wn(.06,.12,8).rotateX(-Math.PI*.6),i,0,.05,-.08).scale.set(1.3,1,.6);let l=Pt(s,0,0,-.3);Ie(l,new bn(.24,.02,.26),i,0,0,-.13),Ie(l,new bn(.245,.022,.05),t,0,0,-.12),r.wings=[];for(let c of[-1,1]){let h=Pt(s,c*.1,.03,.02);Ie(h,new bn(.75,.03,.42),e,c*.38,0,0);let u=Pt(h,c*.74,0,0);Ie(u,new bn(.55,.025,.34),Ct(2760469),c*.27,0,-.03);for(let d=0;d<4;d++)Ie(h,new Xe(.022,6,5),t,c*(.2+d*.14),-.018,-.08+d%2*.1).scale.set(1,.3,1);h.tip=u,r.wings.push(h)}for(let c of[-.05,.05])Ie(s,new tn(.02,.015,.14,6),n,c,-.13,.05);return r.anim=(c,h,u,d)=>{let p=c.st==="dive",f=c.st==="climb",g=p?.95:f?Math.sin(d*9)*.7:Math.sin(d*1.6+c.ph)*.1;r.wings.forEach((m,b)=>{let x=b?-1:1;m.rotation.z=x*(p?-.9:g),m.tip.rotation.z=x*(p?-.4:g*.5)}),l.rotation.x=p?-.2:Math.sin(d*.7)*.08},ss(r)}var ev=tc(),as=(r,e={})=>new Qe({color:r,map:ev,roughness:.88,...e}),tv=new jt({color:526344,roughness:.05,clearcoat:1}),co=(r,e)=>new Ci(r,e,6,14).rotateX(Math.PI/2),ir=r=>new Xe(r,18,12),Jm=(r,e)=>new wn(r,e,10).rotateX(Math.PI/2);function Xt(r,e,t,n,i,s,a=0,o=0,l=0,c=1,h=1,u=1){let d=new De(e,t);return d.position.set(n,i,s),d.rotation.set(a,o,l),d.scale.set(c,h,u),r.add(d),d}function $m(r,e,t,n,i,s,a){let o=new ft;return o.position.set(t,n,i),o.add(new De(new tn(a,a*.65,s,7).translate(0,-s/2,0),e)),r.add(o),(r.legs||(r.legs=[])).push(o),o}var eg=(r,e,t,n,i)=>{for(let s of[-1,1])Xt(r,ir(i),tv,s*e,t,n)};function nv(r){let e=new ft,t=as(9132587),n=as(14468770),i=as(1708554),s=as(14208176);Xt(e,co(.27,.72),t,0,1.05,0),Xt(e,ir(.25),n,0,.93,.05,0,0,0,.85,.55,1.6),Xt(e,co(.1,.42),t,0,1.4,.55,-.95),Xt(e,co(.09,.2),t,0,1.68,.76,.45),Xt(e,ir(.045),i,0,1.6,.93),eg(e,.075,1.73,.78,.022);for(let a of[-1,1])Xt(e,ir(.07),t,a*.1,1.84,.7,0,0,a*.5,.45,1,.25);if(r%2===0)for(let a of[-1,1])Xt(e,new tn(.018,.025,.45,6),s,a*.08,2,.7,-.2,0,a*.45),Xt(e,new tn(.012,.018,.22,6),s,a*.17,2.1,.78,.6,0,a*.2),Xt(e,new tn(.012,.018,.2,6),s,a*.2,2.22,.62,-.5,0,a*.1);Xt(e,ir(.07),n,0,1.2,-.6,0,0,0,1,1.3,.7);for(let[a,o]of[[-.16,.4],[.16,.4],[-.16,-.42],[.16,-.42]]){let l=$m(e,t,a,.98,o,.95,.045);Xt(l,new tn(.04,.04,.06,6),i,0,-.95,0)}return e}function Zm(){let r=new ft,e=as(12607530),t=as(15722202),n=as(2365198);Xt(r,co(.14,.44),e,0,.42,0),Xt(r,ir(.13),t,0,.4,.26,0,0,0,.9,1,1),Xt(r,ir(.11),e,0,.55,.42,0,0,0,1,.9,1.1),Xt(r,Jm(.065,.17),e,0,.52,.57),Xt(r,Jm(.04,.1),t,0,.49,.58),Xt(r,ir(.022),n,0,.53,.655),eg(r,.05,.58,.5,.016);for(let i of[-1,1])Xt(r,new wn(.05,.13,8),e,i*.065,.68,.4),Xt(r,new wn(.03,.08,8),n,i*.065,.71,.405);Xt(r,co(.085,.38),e,0,.38,-.5,.55),Xt(r,ir(.075),t,0,.24,-.74);for(let[i,s]of[[-.08,.2],[.08,.2],[-.08,-.2],[.08,-.2]])$m(r,n,i,.33,s,.33,.03);return r}var Qm={mouse:{n:24,size:.3,spd:4.8,flee:8,grow:.3,food:10,min:0,kind:"prey",build:Sd,label:"mouse"},frog:{n:14,size:.3,spd:3.6,flee:6,grow:.3,food:10,min:0,kind:"prey",shore:!0,hop:.5,build:Wm,label:"frog"},rabbit:{n:16,size:.5,spd:8,flee:12,grow:.6,food:20,min:0,kind:"prey",hop:.6,build:Vm,label:"rabbit"},rat:{n:14,size:.45,spd:5.6,flee:9,grow:.4,food:15,min:0,kind:"prey",build:qm,label:"field rat"},babbler:{n:14,size:.3,spd:5,flee:7,grow:.3,food:9,min:0,kind:"prey",fly:!0,build:Ym,label:"jungle babbler"},quail:{n:14,size:.35,spd:6,flee:9,grow:.4,food:14,min:0,kind:"prey",fly:!0,build:jm,label:"quail"},deer:{n:9,size:1.2,spd:9.5,flee:22,grow:2,food:55,min:2,kind:"prey",build:nv,label:"deer"},fox:{n:5,size:.8,spd:7.8,hp:3,kind:"pred",build:Zm,label:"fox",dmg:14,huntRank:1,fearRank:4},mongoose:{n:4,size:.7,spd:8.6,hp:3,kind:"pred",build:Xm,label:"mongoose",dmg:12,huntRank:3,fearRank:9},wolf:{n:3,size:1,spd:9,hp:4,kind:"pred",build:Zm,label:"wolf",dmg:22,huntRank:2,fearRank:5},eagle:{n:2,size:1,spd:15,hp:2,kind:"pred",air:!0,build:Km,label:"serpent eagle",dmg:18,huntRank:1}},ac=class{constructor(e){this.scene=e,this.list=[];for(let t in Qm){let n=Qm[t];for(let i=0;i<n.n;i++){let s=n.build(i);s.traverse(a=>{a.isMesh&&(a.castShadow=t==="deer"||t==="fox"||t==="eagle"||t==="rabbit")}),e.add(s),this.list.push({i,k:t,S:n,g:s,x:0,z:0,y:0,dir:de(0,6.28),v:0,ph:de(0,9),idle:0,st:"roam",t:de(2,6),hp:n.hp||1,air:0})}}}spawn(e,t,n,i=40){for(let s=0;s<60;s++){let a=e.S.shore?Jt(.05,2.2,.8):Jt(1.1,16,.9);if(a&&!(Math.hypot(a[0]-t,a[1]-n)<i)){e.x=a[0],e.z=a[1],e.y=0,e.hp=e.S.hp||1,e.st="roam",e.dead=!1,e.held=0,e.aw=0,e.wind=0,e.air=0,e.t=de(3,8),e.S.air&&(e.cx=e.x,e.cz=e.z,e.ang=de(0,6.28),e.y=26);return}}}spawnAll(e,t){for(let n of this.list)this.spawn(n,e,t,30)}hit(e){e.hp--,e.t=9,e.st=e.S.air?"climb":"flee",e.hp<=0&&(e.dead=!0,e.respawn=45,e.model&&e.act.death?(e.dying=2.5,this.play(e,"death",!0)):e.g.visible=!1)}useModels(e){e.eagle&&e.eagle.scene.traverse(s=>{if(s.isMesh)for(let a of[].concat(s.material)){let o={Wings:3811094,Head:15921126,Beak:15249440,Claws:15249440}[a.name];o!==void 0&&a.color.setHex(o)}});let t={deer:{f:["deer","stag"],h:1.55},fox:{f:["fox"],h:.62},wolf:{f:["wolf"],h:.95}},n=new gn,i=new w;for(let s of this.list){let a=t[s.k];if(!a)continue;let o=e[a.f[s.i%a.f.length]];if(!o)continue;let l=Fm(o.scene);l.updateMatrixWorld(!0),n.setFromObject(l),n.getSize(i);let c=a.span?a.span/Math.max(i.x,i.z):a.h*(s.i%2&&s.k==="deer"?1:1.12)/i.y;l.scale.setScalar(c),l.position.set(-(n.min.x+n.max.x)/2*c,-n.min.y*c-(a.span?i.y*c/2:0),-(n.min.z+n.max.z)/2*c),l.traverse(p=>{p.isMesh&&(p.castShadow=!0,p.frustumCulled=!1)});let h=new ft;h.add(l),h.visible=s.g.visible,this.scene.remove(s.g),this.scene.add(h),s.g=h,s.model=!0,s.mixer=new ro(l);let u=o.animations,d=(...p)=>{for(let f of p){let g=u.find(m=>m.name.split("|").pop().toLowerCase()===f.toLowerCase());if(g)return s.mixer.clipAction(g)}return null};s.act={idle:d("Idle","Idle_2"),walk:d("Walk"),run:d("Gallop","Run"),eat:d("Eating"),death:d("Death"),attack:d("Attack","Attack_Headbutt"),fly:d("Flying")},s.cur=null,s.mixer.setTime(Math.random()*3),this.play(s,s.S.air?"fly":"idle")}}play(e,t,n=!1){if(e.cur===t)return;let i=e.act[t]||e.act.idle||e.act.fly;i&&(i.reset(),n&&(i.setLoop(pm,1),i.clampWhenFinished=!0),i.fadeIn(.25).play(),e.curAct&&e.curAct!==i&&e.curAct.fadeOut(.25),e.curAct=i,e.cur=t)}update(e,t,n){this.px=n.px,this.pz=n.pz;for(let i of this.list){if(i.dead){i.dying>0&&(i.dying-=e,i.mixer.update(e),i.dying<=0&&(i.g.visible=!1)),i.respawn-=e,i.respawn<0&&(this.spawn(i,n.px,n.pz,70),i.g.visible=!0,i.model&&(i.cur=null,this.play(i,i.S.air?"fly":"idle")));continue}if(i.held>0){this.pose(i,0,e,t);continue}let s=i.S,a=i.x-n.px,o=i.z-n.pz,l=Math.hypot(a,o);if(l>170&&!s.air){l>230&&this.spawn(i,n.px,n.pz,60),i.g.visible=!1;continue}i.g.visible=l<(s.kind==="pred"?140:i.k==="deer"?110:45);let c=0;if(s.kind==="prey"){let h=(-a*Math.sin(i.dir)-o*Math.cos(i.dir))/(l||1),u=s.flee*1.7*n.noise*(h>-.35?1:.5);l<u?i.aw=Math.min(1.3,(i.aw||0)+e*(1.8-l/u)*1.4):i.aw=Math.max(0,(i.aw||0)-e*.35),l<s.flee*.3*Math.max(.35,n.noise)&&(i.aw=1.3);let d=i.aw>=1&&(n.rank>=s.min||i.k!=="deer"||l<8);if(d&&!i.fled){n.onCall&&n.onCall(i.k,i);for(let p of this.list)p!==i&&p.k===i.k&&!p.dead&&Math.abs(p.x-i.x)<14&&Math.hypot(p.x-i.x,p.z-i.z)<14&&(p.aw=Math.max(p.aw||0,.85))}if(i.fled=d,i.alert=!d&&i.aw>.45,d)i.dir=Math.atan2(a,o)+Math.sin(t*3+i.ph)*.5,c=s.spd,s.fly&&l<5&&i.air<=0&&(i.air=2.6);else if(i.alert){let p=Math.atan2(-a,-o)-i.dir;p=Math.atan2(Math.sin(p),Math.cos(p)),i.dir+=p*Math.min(1,e*3),c=0,i.eating=!1}else i.idle-=e,i.idle<0&&(i.idle=de(1,4),i.dir+=de(-1.5,1.5),i.v=Math.random()<.45?0:s.spd*.22,i.eating=Math.random()<.5),c=i.v;i.air>0&&(i.air-=e,c=10),this.walk(i,c,e,s.shore),i.y=i.air>0?Math.min(4,i.y+e*6):Math.max(0,i.y-e*5)}else if(s.air){let h=We(i.x,i.z);if(i.st==="roam"){i.cx+=(n.px-i.cx)*e*.02,i.cz+=(n.pz-i.cz)*e*.02,i.ang+=e*.35;let u=i.cx+Math.cos(i.ang)*28,d=i.cz+Math.sin(i.ang)*28;if(i.dir=Math.atan2(u-i.x,d-i.z),i.x+=(u-i.x)*Math.min(1,e*1.5),i.z+=(d-i.z)*Math.min(1,e*1.5),i.y+=(Math.max(h,0)+26-i.y)*e,i.t-=e,i.t<0){i.t=4;let p=this.pick(i,n,60,60,!0);p&&Math.random()<.5&&(i.tg=p,i.st="dive",n.onCall&&n.onCall("eagle",i))}}else if(i.st==="dive"){let u=i.tg;if(!u||!u.alive)i.st="climb",i.t=4;else{let d=Math.max(We(u.x,u.z),0)+.4,p=u.x-i.x,f=u.z-i.z,g=d-i.y,m=Math.hypot(p,g,f)||1;i.x+=p/m*s.spd*e,i.z+=f/m*s.spd*e,i.y+=g/m*s.spd*e,i.dir=Math.atan2(p,f),m<1.3&&(u.kind==="player"?n.hurt(s.dmg,i):n.take(u,i),i.st="climb",i.t=6)}}else i.y+=e*6,i.x+=Math.sin(i.dir)*10*e,i.z+=Math.cos(i.dir)*10*e,i.t-=e,(i.t<0||i.y>Math.max(h,0)+30)&&(i.st="roam",i.cx=i.x,i.cz=i.z,i.t=de(6,12));i.g.visible=!0}else{let h=n.rank>=s.fearRank&&l<12;if(i.st==="roam")i.idle-=e,i.idle<0&&(i.idle=de(1,3),i.dir+=de(-1.2,1.2),i.v=de(0,2.2)),c=i.v,i.t-=e,i.t<0&&(i.t=2,i.tg=this.pick(i,n,50,26),i.tg&&(i.st="hunt"));else if(i.st==="hunt"){let u=i.tg;if(!u||!u.alive)i.st="roam";else{let d=Math.hypot(u.x-i.x,u.z-i.z),p=u.kind==="player"?n.player.radius():0;i.dir=Math.atan2(u.x-i.x,u.z-i.z),i.wind>0?(i.wind-=e,c=0,i.wind<=0&&(d<2.2+p&&(u.kind==="player"?n.hurt(s.dmg,i):n.take(u,i),i.atk=.8),i.st="flee",i.t=d<2.2+p?6:2.5)):d<2.6+p?(i.wind=.55,n.onTelegraph&&n.onTelegraph(i)):c=s.spd}}else i.dir=Math.atan2(a,o),c=s.spd,i.t-=e,i.t<0&&(i.st="roam");h&&(i.st="flee",i.t=5),this.walk(i,c,e)}this.pose(i,c,e,t)}}pick(e,t,n,i,s=!1){let a=null,o=1e9;for(let h of t.targets){if(!h.alive)continue;let u=Math.hypot(h.x-e.x,h.z-e.z);u<n&&u<o&&(a=h,o=u)}let l=t.player,c=Math.hypot(l.x-e.x,l.z-e.z);return!t.hidden&&(t.rank-(t.shedding?1:0)<=e.S.huntRank||s&&t.exposed&&t.rank<=3)&&c<i&&c<o&&(a={get x(){return l.x},get z(){return l.z},alive:!0,kind:"player"}),a}walk(e,t,n,i=!1){let s=e.x+Math.sin(e.dir)*t*n,a=e.z+Math.cos(e.dir)*t*n,o=We(s,a);!i&&o<.6&&e.air<=0||o>22||Math.abs(s)>Dt*.86||Math.abs(a)>Dt*.86?e.dir+=Math.PI*de(.6,1.4):(e.x=s,e.z=a),e.mov=t}pose(e,t,n,i){let s=e.g,a=e.S;if(s.scale.y=e.wind>0?.8:e.held>0?1+Math.sin(i*40)*.08:1,e.ph+=n*(t*2.2+1),a.air)s.position.set(e.x,e.y,e.z),s.rotation.set(e.st==="dive"?.5:0,e.dir,Math.sin(i*.8)*.15);else{let o=We(e.x,e.z),l=a.hop&&t>.5?Math.abs(Math.sin(e.ph*1.5))*a.hop*a.size:0;s.position.set(e.x,Math.max(o,-.1)+l+e.y,e.z),s.rotation.set(0,e.dir,0)}if(s.anim){s.anim(e,t,n,i);return}if(e.model){e.atk>0?(e.atk-=n,this.play(e,"attack")):a.air?this.play(e,"fly"):this.play(e,t>5?"run":t>.4?"walk":e.eating&&e.act.eat?"eat":"idle"),e.act.run&&(e.act.run.timeScale=Math.max(.8,t/8)),e.act.walk&&(e.act.walk.timeScale=Math.max(.6,t/2)),a.air&&e.act.fly&&(e.act.fly.timeScale=e.st==="dive"?.4:e.st==="climb"?1.6:.8),s.visible&&Math.hypot(e.x-this.px,e.z-this.pz)<90&&e.mixer.update(n);return}if(s.legs&&s.legs.forEach((o,l)=>o.rotation.x=t>.5?Math.sin(e.ph*2+(l%2?0:Math.PI)+(l>1?Math.PI/2:0))*.7:0),s.wings){let o=e.k==="eagle"?e.st==="dive"?.9:e.st==="climb"?Math.sin(i*9)*.7:Math.sin(i*2)*.12:e.air>0?Math.sin(i*30)*.9:0;s.wings.forEach((l,c)=>l.rotation.z=(c?-1:1)*o*(e.k==="eagle"&&e.st==="dive"?-1:1))}}};var oc=class extends tr{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Pd(t)}),this.register(function(t){return new Id(t)}),this.register(function(t){return new Bd(t)}),this.register(function(t){return new Hd(t)}),this.register(function(t){return new Gd(t)}),this.register(function(t){return new Dd(t)}),this.register(function(t){return new Ud(t)}),this.register(function(t){return new Nd(t)}),this.register(function(t){return new kd(t)}),this.register(function(t){return new Cd(t)}),this.register(function(t){return new Od(t)}),this.register(function(t){return new Ld(t)}),this.register(function(t){return new zd(t)}),this.register(function(t){return new Fd(t)}),this.register(function(t){return new Ad(t)}),this.register(function(t){return new Vd(t)}),this.register(function(t){return new Wd(t)})}load(e,t,n,i){let s=this,a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){let c=Ar.extractUrlBase(e);a=Ar.resolveURL(c,this.path)}else a=Ar.extractUrlBase(e);this.manager.itemStart(e);let o=function(c){i?i(c):console.error(c),s.manager.itemError(e),s.manager.itemEnd(e)},l=new no(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{s.parse(c,a,function(h){t(h),s.manager.itemEnd(e)},o)}catch(h){o(h)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,i){let s,a={},o={},l=new TextDecoder;if(typeof e=="string")s=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===sg){try{a[ht.KHR_BINARY_GLTF]=new jd(e)}catch(u){i&&i(u);return}s=JSON.parse(a[ht.KHR_BINARY_GLTF].content)}else s=JSON.parse(l.decode(e));else s=e;if(s.asset===void 0||s.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new Qd(s,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let u=this.pluginCallbacks[h](c);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[u.name]=u,a[u.name]=!0}if(s.extensionsUsed)for(let h=0;h<s.extensionsUsed.length;++h){let u=s.extensionsUsed[h],d=s.extensionsRequired||[];switch(u){case ht.KHR_MATERIALS_UNLIT:a[u]=new Rd;break;case ht.KHR_DRACO_MESH_COMPRESSION:a[u]=new Xd(s,this.dracoLoader);break;case ht.KHR_TEXTURE_TRANSFORM:a[u]=new qd;break;case ht.KHR_MESH_QUANTIZATION:a[u]=new Yd;break;default:d.indexOf(u)>=0&&o[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}c.setExtensions(a),c.setPlugins(o),c.parse(n,i)}parseAsync(e,t){let n=this;return new Promise(function(i,s){n.parse(e,t,i,s)})}};function iv(){let r={};return{get:function(e){return r[e]},add:function(e,t){r[e]=t},remove:function(e){delete r[e]},removeAll:function(){r={}}}}var ht={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},Ad=class{constructor(e){this.parser=e,this.name=ht.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,i=t.length;n<i;n++){let s=t[n];s.extensions&&s.extensions[this.name]&&s.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,s.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,i=t.cache.get(n);if(i)return i;let s=t.json,l=((s.extensions&&s.extensions[this.name]||{}).lights||[])[e],c,h=new Re(16777215);l.color!==void 0&&h.setRGB(l.color[0],l.color[1],l.color[2],Pn);let u=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new ns(h),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new Hl(h),c.distance=u;break;case"spot":c=new Bl(h),c.distance=u,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),c.decay=2,rr(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),i=Promise.resolve(c),t.cache.add(n,i),i}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,s=n.json.nodes[e],o=(s.extensions&&s.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(l){return n._getNodeRef(t.cache,o,l)})}},Rd=class{constructor(){this.name=ht.KHR_MATERIALS_UNLIT}getMaterialType(){return ln}extendParams(e,t,n){let i=[];e.color=new Re(1,1,1),e.opacity=1;let s=t.pbrMetallicRoughness;if(s){if(Array.isArray(s.baseColorFactor)){let a=s.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],Pn),e.opacity=a[3]}s.baseColorTexture!==void 0&&i.push(n.assignTexture(e,"map",s.baseColorTexture,Bt))}return Promise.all(i)}},Cd=class{constructor(e){this.parser=e,this.name=ht.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=i.extensions[this.name].emissiveStrength;return s!==void 0&&(t.emissiveIntensity=s),Promise.resolve()}},Pd=class{constructor(e){this.parser=e,this.name=ht.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:jt}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[],a=i.extensions[this.name];if(a.clearcoatFactor!==void 0&&(t.clearcoat=a.clearcoatFactor),a.clearcoatTexture!==void 0&&s.push(n.assignTexture(t,"clearcoatMap",a.clearcoatTexture)),a.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=a.clearcoatRoughnessFactor),a.clearcoatRoughnessTexture!==void 0&&s.push(n.assignTexture(t,"clearcoatRoughnessMap",a.clearcoatRoughnessTexture)),a.clearcoatNormalTexture!==void 0&&(s.push(n.assignTexture(t,"clearcoatNormalMap",a.clearcoatNormalTexture)),a.clearcoatNormalTexture.scale!==void 0)){let o=a.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new se(o,o)}return Promise.all(s)}},Id=class{constructor(e){this.parser=e,this.name=ht.KHR_MATERIALS_DISPERSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:jt}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=i.extensions[this.name];return t.dispersion=s.dispersion!==void 0?s.dispersion:0,Promise.resolve()}},Ld=class{constructor(e){this.parser=e,this.name=ht.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:jt}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[],a=i.extensions[this.name];return a.iridescenceFactor!==void 0&&(t.iridescence=a.iridescenceFactor),a.iridescenceTexture!==void 0&&s.push(n.assignTexture(t,"iridescenceMap",a.iridescenceTexture)),a.iridescenceIor!==void 0&&(t.iridescenceIOR=a.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),a.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=a.iridescenceThicknessMinimum),a.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=a.iridescenceThicknessMaximum),a.iridescenceThicknessTexture!==void 0&&s.push(n.assignTexture(t,"iridescenceThicknessMap",a.iridescenceThicknessTexture)),Promise.all(s)}},Dd=class{constructor(e){this.parser=e,this.name=ht.KHR_MATERIALS_SHEEN}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:jt}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[];t.sheenColor=new Re(0,0,0),t.sheenRoughness=0,t.sheen=1;let a=i.extensions[this.name];if(a.sheenColorFactor!==void 0){let o=a.sheenColorFactor;t.sheenColor.setRGB(o[0],o[1],o[2],Pn)}return a.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=a.sheenRoughnessFactor),a.sheenColorTexture!==void 0&&s.push(n.assignTexture(t,"sheenColorMap",a.sheenColorTexture,Bt)),a.sheenRoughnessTexture!==void 0&&s.push(n.assignTexture(t,"sheenRoughnessMap",a.sheenRoughnessTexture)),Promise.all(s)}},Ud=class{constructor(e){this.parser=e,this.name=ht.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:jt}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[],a=i.extensions[this.name];return a.transmissionFactor!==void 0&&(t.transmission=a.transmissionFactor),a.transmissionTexture!==void 0&&s.push(n.assignTexture(t,"transmissionMap",a.transmissionTexture)),Promise.all(s)}},Nd=class{constructor(e){this.parser=e,this.name=ht.KHR_MATERIALS_VOLUME}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:jt}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[],a=i.extensions[this.name];t.thickness=a.thicknessFactor!==void 0?a.thicknessFactor:0,a.thicknessTexture!==void 0&&s.push(n.assignTexture(t,"thicknessMap",a.thicknessTexture)),t.attenuationDistance=a.attenuationDistance||1/0;let o=a.attenuationColor||[1,1,1];return t.attenuationColor=new Re().setRGB(o[0],o[1],o[2],Pn),Promise.all(s)}},kd=class{constructor(e){this.parser=e,this.name=ht.KHR_MATERIALS_IOR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:jt}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=i.extensions[this.name];return t.ior=s.ior!==void 0?s.ior:1.5,Promise.resolve()}},Od=class{constructor(e){this.parser=e,this.name=ht.KHR_MATERIALS_SPECULAR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:jt}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[],a=i.extensions[this.name];t.specularIntensity=a.specularFactor!==void 0?a.specularFactor:1,a.specularTexture!==void 0&&s.push(n.assignTexture(t,"specularIntensityMap",a.specularTexture));let o=a.specularColorFactor||[1,1,1];return t.specularColor=new Re().setRGB(o[0],o[1],o[2],Pn),a.specularColorTexture!==void 0&&s.push(n.assignTexture(t,"specularColorMap",a.specularColorTexture,Bt)),Promise.all(s)}},Fd=class{constructor(e){this.parser=e,this.name=ht.EXT_MATERIALS_BUMP}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:jt}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[],a=i.extensions[this.name];return t.bumpScale=a.bumpFactor!==void 0?a.bumpFactor:1,a.bumpTexture!==void 0&&s.push(n.assignTexture(t,"bumpMap",a.bumpTexture)),Promise.all(s)}},zd=class{constructor(e){this.parser=e,this.name=ht.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:jt}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[],a=i.extensions[this.name];return a.anisotropyStrength!==void 0&&(t.anisotropy=a.anisotropyStrength),a.anisotropyRotation!==void 0&&(t.anisotropyRotation=a.anisotropyRotation),a.anisotropyTexture!==void 0&&s.push(n.assignTexture(t,"anisotropyMap",a.anisotropyTexture)),Promise.all(s)}},Bd=class{constructor(e){this.parser=e,this.name=ht.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,i=n.textures[e];if(!i.extensions||!i.extensions[this.name])return null;let s=i.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,s.source,a)}},Hd=class{constructor(e){this.parser=e,this.name=ht.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(e){let t=this.name,n=this.parser,i=n.json,s=i.textures[e];if(!s.extensions||!s.extensions[t])return null;let a=s.extensions[t],o=i.images[a.source],l=n.textureLoader;if(o.uri){let c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return n.loadTextureImage(e,a.source,l);if(i.extensionsRequired&&i.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},Gd=class{constructor(e){this.parser=e,this.name=ht.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(e){let t=this.name,n=this.parser,i=n.json,s=i.textures[e];if(!s.extensions||!s.extensions[t])return null;let a=s.extensions[t],o=i.images[a.source],l=n.textureLoader;if(o.uri){let c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return n.loadTextureImage(e,a.source,l);if(i.extensionsRequired&&i.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},Vd=class{constructor(e){this.name=ht.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let i=n.extensions[this.name],s=this.parser.getDependency("buffer",i.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return s.then(function(o){let l=i.byteOffset||0,c=i.byteLength||0,h=i.count,u=i.byteStride,d=new Uint8Array(o,l,c);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(h,u,d,i.mode,i.filter).then(function(p){return p.buffer}):a.ready.then(function(){let p=new ArrayBuffer(h*u);return a.decodeGltfBuffer(new Uint8Array(p),h,u,d,i.mode,i.filter),p})})}else return null}},Wd=class{constructor(e){this.name=ht.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let i=t.meshes[n.mesh];for(let c of i.primitives)if(c.mode!==ai.TRIANGLES&&c.mode!==ai.TRIANGLE_STRIP&&c.mode!==ai.TRIANGLE_FAN&&c.mode!==void 0)return null;let a=n.extensions[this.name].attributes,o=[],l={};for(let c in a)o.push(this.parser.getDependency("accessor",a[c]).then(h=>(l[c]=h,l[c])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(c=>{let h=c.pop(),u=h.isGroup?h.children:[h],d=c[0].count,p=[];for(let f of u){let g=new Fe,m=new w,b=new on,x=new w(1,1,1),v=new Zn(f.geometry,f.material,d);for(let y=0;y<d;y++)l.TRANSLATION&&m.fromBufferAttribute(l.TRANSLATION,y),l.ROTATION&&b.fromBufferAttribute(l.ROTATION,y),l.SCALE&&x.fromBufferAttribute(l.SCALE,y),v.setMatrixAt(y,g.compose(m,b,x));for(let y in l)if(y==="_COLOR_0"){let A=l[y];v.instanceColor=new Ji(A.array,A.itemSize,A.normalized)}else y!=="TRANSLATION"&&y!=="ROTATION"&&y!=="SCALE"&&f.geometry.setAttribute(y,l[y]);Ft.prototype.copy.call(v,f),this.parser.assignFinalMaterial(v),p.push(v)}return h.isGroup?(h.clear(),h.add(...p),h):p[0]}))}},sg="glTF",ho=12,tg={JSON:1313821514,BIN:5130562},jd=class{constructor(e){this.name=ht.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,ho),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==sg)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let i=this.header.length-ho,s=new DataView(e,ho),a=0;for(;a<i;){let o=s.getUint32(a,!0);a+=4;let l=s.getUint32(a,!0);if(a+=4,l===tg.JSON){let c=new Uint8Array(e,ho+a,o);this.content=n.decode(c)}else if(l===tg.BIN){let c=ho+a;this.body=e.slice(c,c+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Xd=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=ht.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,i=this.dracoLoader,s=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},l={},c={};for(let h in a){let u=Jd[h]||h.toLowerCase();o[u]=a[h]}for(let h in e.attributes){let u=Jd[h]||h.toLowerCase();if(a[h]!==void 0){let d=n.accessors[e.attributes[h]],p=ca[d.componentType];c[u]=p.name,l[u]=d.normalized===!0}}return t.getDependency("bufferView",s).then(function(h){return new Promise(function(u,d){i.decodeDracoFile(h,function(p){for(let f in p.attributes){let g=p.attributes[f],m=l[f];m!==void 0&&(g.normalized=m)}u(p)},o,c,Pn,d)})})}},qd=class{constructor(){this.name=ht.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},Yd=class{constructor(){this.name=ht.KHR_MESH_QUANTIZATION}},lc=class extends Er{constructor(e,t,n,i){super(e,t,n,i)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=e*i*3+i;for(let a=0;a!==i;a++)t[a]=n[s+a];return t}interpolate_(e,t,n,i){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=o*2,c=o*3,h=i-t,u=(n-t)/h,d=u*u,p=d*u,f=e*c,g=f-c,m=-2*p+3*d,b=p-d,x=1-m,v=b-d+u;for(let y=0;y!==o;y++){let A=a[g+y+o],M=a[g+y+l]*h,C=a[f+y+o],D=a[f+y]*h;s[y]=x*A+v*M+m*C+b*D}return s}},rv=new on,Kd=class extends lc{interpolate_(e,t,n,i){let s=super.interpolate_(e,t,n,i);return rv.fromArray(s).normalize().toArray(s),s}},ai={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},ca={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},ng={9728:zn,9729:Yn,9984:nd,9985:Na,9986:Is,9987:qi},ig={33071:Xr,33648:Ba,10497:gi},wd={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Jd={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Pr={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},sv={CUBICSPLINE:void 0,LINEAR:Vs,STEP:Gs},Td={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function av(r){return r.DefaultMaterial===void 0&&(r.DefaultMaterial=new Qe({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:ed})),r.DefaultMaterial}function os(r,e,t){for(let n in t.extensions)r[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function rr(r,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(r.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function ov(r,e,t){let n=!1,i=!1,s=!1;for(let c=0,h=e.length;c<h;c++){let u=e[c];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(i=!0),u.COLOR_0!==void 0&&(s=!0),n&&i&&s)break}if(!n&&!i&&!s)return Promise.resolve(r);let a=[],o=[],l=[];for(let c=0,h=e.length;c<h;c++){let u=e[c];if(n){let d=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):r.attributes.position;a.push(d)}if(i){let d=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):r.attributes.normal;o.push(d)}if(s){let d=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):r.attributes.color;l.push(d)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l)]).then(function(c){let h=c[0],u=c[1],d=c[2];return n&&(r.morphAttributes.position=h),i&&(r.morphAttributes.normal=u),s&&(r.morphAttributes.color=d),r.morphTargetsRelative=!0,r})}function lv(r,e){if(r.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)r.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(r.morphTargetInfluences.length===t.length){r.morphTargetDictionary={};for(let n=0,i=t.length;n<i;n++)r.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function cv(r){let e,t=r.extensions&&r.extensions[ht.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Ed(t.attributes):e=r.indices+":"+Ed(r.attributes)+":"+r.mode,r.targets!==void 0)for(let n=0,i=r.targets.length;n<i;n++)e+=":"+Ed(r.targets[n]);return e}function Ed(r){let e="",t=Object.keys(r).sort();for(let n=0,i=t.length;n<i;n++)e+=t[n]+":"+r[t[n]]+";";return e}function Zd(r){switch(r){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function hv(r){return r.search(/\.jpe?g($|\?)/i)>0||r.search(/^data\:image\/jpeg/)===0?"image/jpeg":r.search(/\.webp($|\?)/i)>0||r.search(/^data\:image\/webp/)===0?"image/webp":r.search(/\.ktx2($|\?)/i)>0||r.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var uv=new Fe,Qd=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new iv,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=-1,s=!1,a=-1;if(typeof navigator<"u"){let o=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(o)===!0;let l=o.match(/Version\/(\d+)/);i=n&&l?parseInt(l[1],10):-1,s=o.indexOf("Firefox")>-1,a=s?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&i<17||s&&a<98?this.textureLoader=new Fl(this.options.manager):this.textureLoader=new Wl(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new no(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,i=this.json,s=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(a){let o={scene:a[0][i.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:i.asset,parser:n,userData:{}};return os(s,o,i),rr(o,i),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(o)})).then(function(){for(let l of o.scenes)l.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let i=0,s=t.length;i<s;i++){let a=t[i].joints;for(let o=0,l=a.length;o<l;o++)e[a[o]].isBone=!0}for(let i=0,s=e.length;i<s;i++){let a=e[i];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(n[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let i=n.clone(),s=(a,o)=>{let l=this.associations.get(a);l!=null&&this.associations.set(o,l);for(let[c,h]of a.children.entries())s(h,o.children[c])};return s(n,i),i.name+="_instance_"+e.uses[t]++,i}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let i=e(t[n]);if(i)return i}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let i=0;i<t.length;i++){let s=e(t[i]);s&&n.push(s)}return n}getDependency(e,t){let n=e+":"+t,i=this.cache.get(n);if(!i){switch(e){case"scene":i=this.loadScene(t);break;case"node":i=this._invokeOne(function(s){return s.loadNode&&s.loadNode(t)});break;case"mesh":i=this._invokeOne(function(s){return s.loadMesh&&s.loadMesh(t)});break;case"accessor":i=this.loadAccessor(t);break;case"bufferView":i=this._invokeOne(function(s){return s.loadBufferView&&s.loadBufferView(t)});break;case"buffer":i=this.loadBuffer(t);break;case"material":i=this._invokeOne(function(s){return s.loadMaterial&&s.loadMaterial(t)});break;case"texture":i=this._invokeOne(function(s){return s.loadTexture&&s.loadTexture(t)});break;case"skin":i=this.loadSkin(t);break;case"animation":i=this._invokeOne(function(s){return s.loadAnimation&&s.loadAnimation(t)});break;case"camera":i=this.loadCamera(t);break;default:if(i=this._invokeOne(function(s){return s!=this&&s.getDependency&&s.getDependency(e,t)}),!i)throw new Error("Unknown type: "+e);break}this.cache.add(n,i)}return i}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,i=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(i.map(function(s,a){return n.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[ht.KHR_BINARY_GLTF].body);let i=this.options;return new Promise(function(s,a){n.load(Ar.resolveURL(t.uri,i.path),s,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let i=t.byteLength||0,s=t.byteOffset||0;return n.slice(s,s+i)})}loadAccessor(e){let t=this,n=this.json,i=this.json.accessors[e];if(i.bufferView===void 0&&i.sparse===void 0){let a=wd[i.type],o=ca[i.componentType],l=i.normalized===!0,c=new o(i.count*a);return Promise.resolve(new gt(c,a,l))}let s=[];return i.bufferView!==void 0?s.push(this.getDependency("bufferView",i.bufferView)):s.push(null),i.sparse!==void 0&&(s.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),s.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(s).then(function(a){let o=a[0],l=wd[i.type],c=ca[i.componentType],h=c.BYTES_PER_ELEMENT,u=h*l,d=i.byteOffset||0,p=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,f=i.normalized===!0,g,m;if(p&&p!==u){let b=Math.floor(d/p),x="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+b+":"+i.count,v=t.cache.get(x);v||(g=new c(o,b*p,i.count*p/h),v=new Ks(g,p/h),t.cache.add(x,v)),m=new Jr(v,l,d%p/h,f)}else o===null?g=new c(i.count*l):g=new c(o,d,i.count*l),m=new gt(g,l,f);if(i.sparse!==void 0){let b=wd.SCALAR,x=ca[i.sparse.indices.componentType],v=i.sparse.indices.byteOffset||0,y=i.sparse.values.byteOffset||0,A=new x(a[1],v,i.sparse.count*b),M=new c(a[2],y,i.sparse.count*l);o!==null&&(m=new gt(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let C=0,D=A.length;C<D;C++){let k=A[C];if(m.setX(k,M[C*l]),l>=2&&m.setY(k,M[C*l+1]),l>=3&&m.setZ(k,M[C*l+2]),l>=4&&m.setW(k,M[C*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=f}return m})}loadTexture(e){let t=this.json,n=this.options,s=t.textures[e].source,a=t.images[s],o=this.textureLoader;if(a.uri){let l=n.manager.getHandler(a.uri);l!==null&&(o=l)}return this.loadTextureImage(e,s,o)}loadTextureImage(e,t,n){let i=this,s=this.json,a=s.textures[e],o=s.images[t],l=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=a.name||o.name||"",h.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(h.name=o.uri);let d=(s.samplers||{})[a.sampler]||{};return h.magFilter=ng[d.magFilter]||Yn,h.minFilter=ng[d.minFilter]||qi,h.wrapS=ig[d.wrapS]||gi,h.wrapT=ig[d.wrapT]||gi,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==zn&&h.minFilter!==Yn,i.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){let n=this,i=this.json,s=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(u=>u.clone());let a=i.images[e],o=self.URL||self.webkitURL,l=a.uri||"",c=!1;if(a.bufferView!==void 0)l=n.getDependency("bufferView",a.bufferView).then(function(u){c=!0;let d=new Blob([u],{type:a.mimeType});return l=o.createObjectURL(d),l});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let h=Promise.resolve(l).then(function(u){return new Promise(function(d,p){let f=d;t.isImageBitmapLoader===!0&&(f=function(g){let m=new mn(g);m.needsUpdate=!0,d(m)}),t.load(Ar.resolveURL(u,s.path),f,void 0,p)})}).then(function(u){return c===!0&&o.revokeObjectURL(l),rr(u,a),u.userData.mimeType=a.mimeType||hv(a.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),u});return this.sourceCache[e]=h,h}assignTexture(e,t,n,i){let s=this;return this.getDependency("texture",n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),s.extensions[ht.KHR_TEXTURE_TRANSFORM]){let o=n.extensions!==void 0?n.extensions[ht.KHR_TEXTURE_TRANSFORM]:void 0;if(o){let l=s.associations.get(a);a=s.extensions[ht.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),s.associations.set(a,l)}}return i!==void 0&&(a.colorSpace=i),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,n=e.material,i=t.attributes.tangent===void 0,s=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let o="PointsMaterial:"+n.uuid,l=this.cache.get(o);l||(l=new Ya,Hn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(o,l)),n=l}else if(e.isLine){let o="LineBasicMaterial:"+n.uuid,l=this.cache.get(o);l||(l=new Zi,Hn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(o,l)),n=l}if(i||s||a){let o="ClonedMaterial:"+n.uuid+":";i&&(o+="derivative-tangents:"),s&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let l=this.cache.get(o);l||(l=n.clone(),s&&(l.vertexColors=!0),a&&(l.flatShading=!0),i&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(o,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return Qe}loadMaterial(e){let t=this,n=this.json,i=this.extensions,s=n.materials[e],a,o={},l=s.extensions||{},c=[];if(l[ht.KHR_MATERIALS_UNLIT]){let u=i[ht.KHR_MATERIALS_UNLIT];a=u.getMaterialType(),c.push(u.extendParams(o,s,t))}else{let u=s.pbrMetallicRoughness||{};if(o.color=new Re(1,1,1),o.opacity=1,Array.isArray(u.baseColorFactor)){let d=u.baseColorFactor;o.color.setRGB(d[0],d[1],d[2],Pn),o.opacity=d[3]}u.baseColorTexture!==void 0&&c.push(t.assignTexture(o,"map",u.baseColorTexture,Bt)),o.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,o.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(o,"metalnessMap",u.metallicRoughnessTexture)),c.push(t.assignTexture(o,"roughnessMap",u.metallicRoughnessTexture))),a=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(e,o)})))}s.doubleSided===!0&&(o.side=Kt);let h=s.alphaMode||Td.OPAQUE;if(h===Td.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,h===Td.MASK&&(o.alphaTest=s.alphaCutoff!==void 0?s.alphaCutoff:.5)),s.normalTexture!==void 0&&a!==ln&&(c.push(t.assignTexture(o,"normalMap",s.normalTexture)),o.normalScale=new se(1,1),s.normalTexture.scale!==void 0)){let u=s.normalTexture.scale;o.normalScale.set(u,u)}if(s.occlusionTexture!==void 0&&a!==ln&&(c.push(t.assignTexture(o,"aoMap",s.occlusionTexture)),s.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=s.occlusionTexture.strength)),s.emissiveFactor!==void 0&&a!==ln){let u=s.emissiveFactor;o.emissive=new Re().setRGB(u[0],u[1],u[2],Pn)}return s.emissiveTexture!==void 0&&a!==ln&&c.push(t.assignTexture(o,"emissiveMap",s.emissiveTexture,Bt)),Promise.all(c).then(function(){let u=new a(o);return s.name&&(u.name=s.name),rr(u,s),t.associations.set(u,{materials:e}),s.extensions&&os(i,u,s),u})}createUniqueName(e){let t=Rt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,i=this.primitiveCache;function s(o){return n[ht.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(l){return rg(l,o,t)})}let a=[];for(let o=0,l=e.length;o<l;o++){let c=e[o],h=cv(c),u=i[h];if(u)a.push(u.promise);else{let d;c.extensions&&c.extensions[ht.KHR_DRACO_MESH_COMPRESSION]?d=s(c):d=rg(new it,c,t),i[h]={primitive:c,promise:d},a.push(d)}}return Promise.all(a)}loadMesh(e){let t=this,n=this.json,i=this.extensions,s=n.meshes[e],a=s.primitives,o=[];for(let l=0,c=a.length;l<c;l++){let h=a[l].material===void 0?av(this.cache):this.getDependency("material",a[l].material);o.push(h)}return o.push(t.loadGeometries(a)),Promise.all(o).then(function(l){let c=l.slice(0,l.length-1),h=l[l.length-1],u=[];for(let p=0,f=h.length;p<f;p++){let g=h[p],m=a[p],b,x=c[p];if(m.mode===ai.TRIANGLES||m.mode===ai.TRIANGLE_STRIP||m.mode===ai.TRIANGLE_FAN||m.mode===void 0)b=s.isSkinnedMesh===!0?new _l(g,x):new De(g,x),b.isSkinnedMesh===!0&&b.normalizeSkinWeights(),m.mode===ai.TRIANGLE_STRIP?b.geometry=yd(b.geometry,Yl):m.mode===ai.TRIANGLE_FAN&&(b.geometry=yd(b.geometry,so));else if(m.mode===ai.LINES)b=new Tr(g,x);else if(m.mode===ai.LINE_STRIP)b=new Zs(g,x);else if(m.mode===ai.LINE_LOOP)b=new Tl(g,x);else if(m.mode===ai.POINTS)b=new El(g,x);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(b.geometry.morphAttributes).length>0&&lv(b,s),b.name=t.createUniqueName(s.name||"mesh_"+e),rr(b,s),m.extensions&&os(i,b,m),t.assignFinalMaterial(b),u.push(b)}for(let p=0,f=u.length;p<f;p++)t.associations.set(u[p],{meshes:e,primitives:p});if(u.length===1)return s.extensions&&os(i,u[0],s),u[0];let d=new ft;s.extensions&&os(i,d,s),t.associations.set(d,{meshes:e});for(let p=0,f=u.length;p<f;p++)d.add(u[p]);return d})}loadCamera(e){let t,n=this.json.cameras[e],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new an(Zl.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(t=new Ri(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),rr(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let i=0,s=t.joints.length;i<s;i++)n.push(this._loadNodeShallow(t.joints[i]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){let s=i.pop(),a=i,o=[],l=[];for(let c=0,h=a.length;c<h;c++){let u=a[c];if(u){o.push(u);let d=new Fe;s!==null&&d.fromArray(s.array,c*16),l.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new Ml(o,l)})}loadAnimation(e){let t=this.json,n=this,i=t.animations[e],s=i.name?i.name:"animation_"+e,a=[],o=[],l=[],c=[],h=[];for(let u=0,d=i.channels.length;u<d;u++){let p=i.channels[u],f=i.samplers[p.sampler],g=p.target,m=g.node,b=i.parameters!==void 0?i.parameters[f.input]:f.input,x=i.parameters!==void 0?i.parameters[f.output]:f.output;g.node!==void 0&&(a.push(this.getDependency("node",m)),o.push(this.getDependency("accessor",b)),l.push(this.getDependency("accessor",x)),c.push(f),h.push(g))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l),Promise.all(c),Promise.all(h)]).then(function(u){let d=u[0],p=u[1],f=u[2],g=u[3],m=u[4],b=[];for(let x=0,v=d.length;x<v;x++){let y=d[x],A=p[x],M=f[x],C=g[x],D=m[x];if(y===void 0)continue;y.updateMatrix&&y.updateMatrix();let k=n._createAnimationTracks(y,A,M,C,D);if(k)for(let H=0;H<k.length;H++)b.push(k[H])}return new es(s,void 0,b)})}createNodeMesh(e){let t=this.json,n=this,i=t.nodes[e];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(s){let a=n._getNodeRef(n.meshCache,i.mesh,s);return i.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let l=0,c=i.weights.length;l<c;l++)o.morphTargetInfluences[l]=i.weights[l]}),a})}loadNode(e){let t=this.json,n=this,i=t.nodes[e],s=n._loadNodeShallow(e),a=[],o=i.children||[];for(let c=0,h=o.length;c<h;c++)a.push(n.getDependency("node",o[c]));let l=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([s,Promise.all(a),l]).then(function(c){let h=c[0],u=c[1],d=c[2];d!==null&&h.traverse(function(p){p.isSkinnedMesh&&p.bind(d,uv)});for(let p=0,f=u.length;p<f;p++)h.add(u[p]);return h})}_loadNodeShallow(e){let t=this.json,n=this.extensions,i=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let s=t.nodes[e],a=s.name?i.createUniqueName(s.name):"",o=[],l=i._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&o.push(l),s.camera!==void 0&&o.push(i.getDependency("camera",s.camera).then(function(c){return i._getNodeRef(i.cameraCache,s.camera,c)})),i._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){o.push(c)}),this.nodeCache[e]=Promise.all(o).then(function(c){let h;if(s.isBone===!0?h=new qa:c.length>1?h=new ft:c.length===1?h=c[0]:h=new Ft,h!==c[0])for(let u=0,d=c.length;u<d;u++)h.add(c[u]);if(s.name&&(h.userData.name=s.name,h.name=a),rr(h,s),s.extensions&&os(n,h,s),s.matrix!==void 0){let u=new Fe;u.fromArray(s.matrix),h.applyMatrix4(u)}else s.translation!==void 0&&h.position.fromArray(s.translation),s.rotation!==void 0&&h.quaternion.fromArray(s.rotation),s.scale!==void 0&&h.scale.fromArray(s.scale);return i.associations.has(h)||i.associations.set(h,{}),i.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],i=this,s=new ft;n.name&&(s.name=i.createUniqueName(n.name)),rr(s,n),n.extensions&&os(t,s,n);let a=n.nodes||[],o=[];for(let l=0,c=a.length;l<c;l++)o.push(i.getDependency("node",a[l]));return Promise.all(o).then(function(l){for(let h=0,u=l.length;h<u;h++)s.add(l[h]);let c=h=>{let u=new Map;for(let[d,p]of i.associations)(d instanceof Hn||d instanceof mn)&&u.set(d,p);return h.traverse(d=>{let p=i.associations.get(d);p!=null&&u.set(d,p)}),u};return i.associations=c(s),s})}_createAnimationTracks(e,t,n,i,s){let a=[],o=e.name?e.name:e.uuid,l=[];Pr[s.path]===Pr.weights?e.traverse(function(d){d.morphTargetInfluences&&l.push(d.name?d.name:d.uuid)}):l.push(o);let c;switch(Pr[s.path]){case Pr.weights:c=er;break;case Pr.rotation:c=Ii;break;case Pr.position:case Pr.scale:c=Li;break;default:switch(n.itemSize){case 1:c=er;break;case 2:case 3:default:c=Li;break}break}let h=i.interpolation!==void 0?sv[i.interpolation]:Vs,u=this._getArrayFromAccessor(n);for(let d=0,p=l.length;d<p;d++){let f=new c(l[d]+"."+Pr[s.path],t.array,u,h);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(f),a.push(f)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=Zd(t.constructor),i=new Float32Array(t.length);for(let s=0,a=t.length;s<a;s++)i[s]=t[s]*n;t=i}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let i=this instanceof Ii?Kd:lc;return new i(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function dv(r,e,t){let n=e.attributes,i=new gn;if(n.POSITION!==void 0){let o=t.json.accessors[n.POSITION],l=o.min,c=o.max;if(l!==void 0&&c!==void 0){if(i.set(new w(l[0],l[1],l[2]),new w(c[0],c[1],c[2])),o.normalized){let h=Zd(ca[o.componentType]);i.min.multiplyScalar(h),i.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let s=e.targets;if(s!==void 0){let o=new w,l=new w;for(let c=0,h=s.length;c<h;c++){let u=s[c];if(u.POSITION!==void 0){let d=t.json.accessors[u.POSITION],p=d.min,f=d.max;if(p!==void 0&&f!==void 0){if(l.setX(Math.max(Math.abs(p[0]),Math.abs(f[0]))),l.setY(Math.max(Math.abs(p[1]),Math.abs(f[1]))),l.setZ(Math.max(Math.abs(p[2]),Math.abs(f[2]))),d.normalized){let g=Zd(ca[d.componentType]);l.multiplyScalar(g)}o.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(o)}r.boundingBox=i;let a=new Bn;i.getCenter(a.center),a.radius=i.min.distanceTo(i.max)/2,r.boundingSphere=a}function rg(r,e,t){let n=e.attributes,i=[];function s(a,o){return t.getDependency("accessor",a).then(function(l){r.setAttribute(o,l)})}for(let a in n){let o=Jd[a]||a.toLowerCase();o in r.attributes||i.push(s(n[a],o))}if(e.indices!==void 0&&!r.index){let a=t.getDependency("accessor",e.indices).then(function(o){r.setIndex(o)});i.push(a)}return lt.workingColorSpace!==Pn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${lt.workingColorSpace}" not supported.`),rr(r,e),dv(r,e,t),Promise.all(i).then(function(){return e.targets!==void 0?ov(r,e.targets,t):r})}var cc=class{constructor(e){this.ac=e;let t=e.sampleRate*2,n=e.createBuffer(1,t,e.sampleRate),i=n.getChannelData(0),s=0;for(let a=0;a<t;a++){let o=Math.random()*2-1;s=(s+.02*o)/1.02,i[a]=o*.5+s*3}this.noise=n,this.out=e.createGain(),this.out.gain.value=.9,this.out.connect(e.destination),this.loops={},this.t=0,this.nextBird=1,this.nextFrog=1,this.nextCricket=.5,this.bed("wind","lowpass",500,.6,0),this.bed("cicada","bandpass",4600,12,0,90),this.bed("stream","bandpass",1400,.7,0),this.bed("rain","highpass",1800,.5,0),this.bed("slide","bandpass",2500,1.4,0)}bed(e,t,n,i,s,a=0){let o=this.ac,l=o.createBufferSource();l.buffer=this.noise,l.loop=!0,l.playbackRate.value=.9+Math.random()*.2;let c=o.createBiquadFilter();c.type=t,c.frequency.value=n,c.Q.value=i;let h=o.createGain();if(h.gain.value=s,l.connect(c),c.connect(h),a){let u=o.createGain(),d=o.createOscillator(),p=o.createGain();d.frequency.value=a,p.gain.value=.5,u.gain.value=.5,d.connect(p).connect(u.gain),d.start(),h.connect(u).connect(this.out)}else h.connect(this.out);l.start(),this.loops[e]={g:h,f:c}}set(e,t,n){let i=this.loops[e],s=this.ac.currentTime;i.g.gain.setTargetAtTime(t,s,.4),n&&i.f.frequency.setTargetAtTime(n,s,.2)}tone(e,t,n,{type:i="sine",vol:s=.1,pan:a=0,at:o=0,vib:l=0}={}){let c=this.ac,h=c.currentTime+o,u=c.createOscillator(),d=c.createGain(),p=c.createStereoPanner?c.createStereoPanner():null;if(u.type=i,u.frequency.setValueAtTime(e,h),u.frequency.exponentialRampToValueAtTime(Math.max(20,t),h+n),l){let f=c.createOscillator(),g=c.createGain();f.frequency.value=l,g.gain.value=e*.04,f.connect(g).connect(u.frequency),f.start(h),f.stop(h+n+.02)}d.gain.setValueAtTime(0,h),d.gain.linearRampToValueAtTime(s,h+Math.min(.02,n/4)),d.gain.exponentialRampToValueAtTime(8e-4,h+n),u.connect(d),p?(p.pan.value=Math.max(-1,Math.min(1,a)),d.connect(p).connect(this.out)):d.connect(this.out),u.start(h),u.stop(h+n+.03)}call(e,t=10,n=0){let i=Math.max(0,1-t/60),s={pan:n};if(!(i<=0)){if(e==="mouse"||e==="rat")for(let a=0;a<3;a++)this.tone(4200+Math.random()*900,5200,.06,{...s,vol:.05*i,at:a*.09,type:"triangle"});if(e==="rabbit"&&this.tone(1800,900,.12,{...s,vol:.05*i,type:"triangle"}),e==="babbler")for(let a=0;a<6;a++)this.tone(2200+Math.random()*900,1500+Math.random()*600,.07,{...s,vol:.06*i,at:a*.08+Math.random()*.03,type:"sawtooth"});if(e==="rat")for(let a=0;a<2;a++)this.tone(3200,4100,.09,{...s,vol:.06*i,at:a*.12,type:"triangle"});if((e==="quail"||e==="bird")&&(this.tone(2400,3600,.1,{...s,vol:.07*i}),this.tone(3600,2200,.14,{...s,vol:.07*i,at:.12}),this.tone(2600,3900,.18,{...s,vol:.06*i,at:.3})),e==="frog")for(let a=0;a<2;a++)this.tone(320,260,.09,{...s,vol:.09*i,at:a*.13,type:"square",vib:40});if(e==="deer"&&this.tone(700,380,.3,{...s,vol:.1*i,type:"sawtooth"}),e==="fox"||e==="mongoose")for(let a=0;a<4;a++)this.tone(1400,1900,.05,{...s,vol:.07*i,at:a*.07,type:"square"});e==="wolf"&&this.tone(380,520,1.6,{...s,vol:.1*i,vib:5}),e==="eagle"&&(this.tone(2900,1700,.5,{...s,vol:.12*i,vib:12}),this.tone(2700,1500,.4,{...s,vol:.1*i,at:.55,vib:12}))}}update(e,t){this.t+=e;let n=Math.sin(t.tod*Math.PI*2-Math.PI/2),i=Math.max(0,Math.min(1,n*3+.3)),s=1-i;this.set("wind",.05+Math.min(.12,Math.max(0,t.height)*.006)+t.rain*.05+(t.biome===1?.04:0),380+t.rain*300),this.set("cicada",(t.biome===1?.015:.05)*(s*.9+(i>.5&&t.biome!==1?.3:0))*(1-t.rain*.8)),this.set("stream",.1*t.water),this.set("rain",.14*t.rain);let a=Math.min(1,t.speed/9),o={grass:[2600,1],sand:[5200,1.2],water:[900,1.3],rock:[3400,.7]}[t.surface]||[2600,1];this.set("slide",a*.075*o[1],o[0]*(.8+a*.4)),this.nextBird-=e,this.nextBird<0&&(this.nextBird=1.5+Math.random()*4/Math.max(.2,i),i>.3&&t.rain<.5&&t.biome!==1&&this.call("bird",15+Math.random()*35,Math.random()*2-1)),this.nextFrog-=e,this.nextFrog<0&&(this.nextFrog=.6+Math.random()*2.5,(s>.4||t.rain>.3)&&(t.biome===3||t.water>.2)&&this.call("frog",8+Math.random()*30,Math.random()*2-1)),this.nextCricket-=e,this.nextCricket<0&&(this.nextCricket=.25+Math.random()*.4,s>.5&&t.rain<.3&&this.tone(4800,4700,.05,{vol:.012,pan:Math.random()*2-1,type:"triangle"}))}};var ag=function(){"use strict";var r="b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuikqbeeedddillviebeoweuec:q;iekr;leDo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949Wbol79IV9Rbrq:P8Yqdbk;3sezu8Jjjjjbcj;eb9Rgv8Kjjjjbc9:hodnadcefal0mbcuhoaiRbbc:Ge9hmbavaialfgrad9Radz1jjjbhwcj;abad9UhoaicefhldnadTmbaoc;WFbGgocjdaocjd6EhDcbhqinaqae9pmeaDaeaq9RaqaDfae6Egkcsfgocl4cifcd4hxdndndndnaoc9WGgmTmbcbhPcehsawcjdfhzalhHinaraH9Rax6midnaraHaxfgl9RcK6mbczhoinawcj;cbfaogifgoc9WfhOdndndndndnaHaic9WfgAco4fRbbaAci4coG4ciGPlbedibkaO9cb83ibaOcwf9cb83ibxikaOalRblalRbbgAco4gCaCciSgCE86bbaocGfalclfaCfgORbbaAcl4ciGgCaCciSgCE86bbaocVfaOaCfgORbbaAcd4ciGgCaCciSgCE86bbaoc7faOaCfgORbbaAciGgAaAciSgAE86bbaoctfaOaAfgARbbalRbegOco4gCaCciSgCE86bbaoc91faAaCfgARbbaOcl4ciGgCaCciSgCE86bbaoc4faAaCfgARbbaOcd4ciGgCaCciSgCE86bbaoc93faAaCfgARbbaOciGgOaOciSgOE86bbaoc94faAaOfgARbbalRbdgOco4gCaCciSgCE86bbaoc95faAaCfgARbbaOcl4ciGgCaCciSgCE86bbaoc96faAaCfgARbbaOcd4ciGgCaCciSgCE86bbaoc97faAaCfgARbbaOciGgOaOciSgOE86bbaoc98faAaOfgORbbalRbiglco4gAaAciSgAE86bbaoc99faOaAfgORbbalcl4ciGgAaAciSgAE86bbaoc9:faOaAfgORbbalcd4ciGgAaAciSgAE86bbaocufaOaAfgoRbbalciGglalciSglE86bbaoalfhlxdkaOalRbwalRbbgAcl4gCaCcsSgCE86bbaocGfalcwfaCfgORbbaAcsGgAaAcsSgAE86bbaocVfaOaAfgORbbalRbegAcl4gCaCcsSgCE86bbaoc7faOaCfgORbbaAcsGgAaAcsSgAE86bbaoctfaOaAfgORbbalRbdgAcl4gCaCcsSgCE86bbaoc91faOaCfgORbbaAcsGgAaAcsSgAE86bbaoc4faOaAfgORbbalRbigAcl4gCaCcsSgCE86bbaoc93faOaCfgORbbaAcsGgAaAcsSgAE86bbaoc94faOaAfgORbbalRblgAcl4gCaCcsSgCE86bbaoc95faOaCfgORbbaAcsGgAaAcsSgAE86bbaoc96faOaAfgORbbalRbvgAcl4gCaCcsSgCE86bbaoc97faOaCfgORbbaAcsGgAaAcsSgAE86bbaoc98faOaAfgORbbalRbogAcl4gCaCcsSgCE86bbaoc99faOaCfgORbbaAcsGgAaAcsSgAE86bbaoc9:faOaAfgORbbalRbrglcl4gAaAcsSgAE86bbaocufaOaAfgoRbbalcsGglalcsSglE86bbaoalfhlxekaOal8Pbb83bbaOcwfalcwf8Pbb83bbalczfhlkdnaiam9pmbaiczfhoaral9RcL0mekkaiam6mialTmidnakTmbawaPfRbbhOcbhoazhiinaiawcj;cbfaofRbbgAce4cbaAceG9R7aOfgO86bbaiadfhiaocefgoak9hmbkkazcefhzaPcefgPad6hsalhHaPad9hmexvkkcbhlasceGmdxikalaxad2fhCdnakTmbcbhHcehsawcjdfhminaral9Rax6mialTmdalaxfhlawaHfRbbhOcbhoamhiinaiawcj;cbfaofRbbgAce4cbaAceG9R7aOfgO86bbaiadfhiaocefgoak9hmbkamcefhmaHcefgHad6hsaHad9hmbkaChlxikcbhocehsinaral9Rax6mdalTmealaxfhlaocefgoad6hsadao9hmbkaChlxdkcbhlasceGTmekc9:hoxikabaqad2fawcjdfakad2z1jjjb8Aawawcjdfakcufad2fadz1jjjb8Aakaqfhqalmbkc9:hoxekcbc99aral9Radcaadca0ESEhokavcj;ebf8Kjjjjbaok;yzeHu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnaeci9UgrcHfal0mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecjez:jjjjb8AavcUf9cu83ibavc8Wf9cu83ibavcyf9cu83ibavcaf9cu83ibavcKf9cu83ibavczf9cu83ibav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhodnaeTmbcmcsaDceSEhkcbhxcbhmcbhDcbhicbhlindnaoaq9nmbc9:hoxikdndnawRbbgrc;Ve0mbavc;abfalarcl4cu7fcsGcitfgPydlhsaPydbhzdnarcsGgPak9pmbavaiarcu7fcsGcdtfydbaxaPEhraPThPdndnadcd9hmbabaDcetfgHaz87ebaHcdfas87ebaHclfar87ebxekabaDcdtfgHazBdbaHclfasBdbaHcwfarBdbkaxaPfhxavc;abfalcitfgHarBdbaHasBdlavaicdtfarBdbavc;abfalcefcsGglcitfgHazBdbaHarBdlaiaPfhialcefhlxdkdndnaPcsSmbamaPfaPc987fcefhmxekaocefhrao8SbbgPcFeGhHdndnaPcu9mmbarhoxekaocvfhoaHcFbGhHcrhPdninar8SbbgOcFbGaPtaHVhHaOcu9kmearcefhraPcrfgPc8J9hmbxdkkarcefhokaHce4cbaHceG9R7amfhmkdndnadcd9hmbabaDcetfgraz87ebarcdfas87ebarclfam87ebxekabaDcdtfgrazBdbarclfasBdbarcwfamBdbkavc;abfalcitfgramBdbarasBdlavaicdtfamBdbavc;abfalcefcsGglcitfgrazBdbaramBdlaicefhialcefhlxekdnarcpe0mbaxcefgOavaiaqarcsGfRbbgPcl49RcsGcdtfydbaPcz6gHEhravaiaP9RcsGcdtfydbaOaHfgsaPcsGgOEhPaOThOdndnadcd9hmbabaDcetfgzax87ebazcdfar87ebazclfaP87ebxekabaDcdtfgzaxBdbazclfarBdbazcwfaPBdbkavaicdtfaxBdbavc;abfalcitfgzarBdbazaxBdlavaicefgicsGcdtfarBdbavc;abfalcefcsGcitfgzaPBdbazarBdlavaiaHfcsGgicdtfaPBdbavc;abfalcdfcsGglcitfgraxBdbaraPBdlalcefhlaiaOfhiasaOfhxxekaxcbaoRbbgzEgAarc;:eSgrfhsazcsGhCazcl4hXdndnazcs0mbascefhOxekashOavaiaX9RcsGcdtfydbhskdndnaCmbaOcefhxxekaOhxavaiaz9RcsGcdtfydbhOkdndnarTmbaocefhrxekaocdfhrao8SbegHcFeGhPdnaHcu9kmbaocofhAaPcFbGhPcrhodninar8SbbgHcFbGaotaPVhPaHcu9kmearcefhraocrfgoc8J9hmbkaAhrxekarcefhrkaPce4cbaPceG9R7amfgmhAkdndnaXcsSmbarhPxekarcefhPar8SbbgocFeGhHdnaocu9kmbarcvfhsaHcFbGhHcrhodninaP8SbbgrcFbGaotaHVhHarcu9kmeaPcefhPaocrfgoc8J9hmbkashPxekaPcefhPkaHce4cbaHceG9R7amfgmhskdndnaCcsSmbaPhoxekaPcefhoaP8SbbgrcFeGhHdnarcu9kmbaPcvfhOaHcFbGhHcrhrdninao8SbbgPcFbGartaHVhHaPcu9kmeaocefhoarcrfgrc8J9hmbkaOhoxekaocefhokaHce4cbaHceG9R7amfgmhOkdndnadcd9hmbabaDcetfgraA87ebarcdfas87ebarclfaO87ebxekabaDcdtfgraABdbarclfasBdbarcwfaOBdbkavc;abfalcitfgrasBdbaraABdlavaicdtfaABdbavc;abfalcefcsGcitfgraOBdbarasBdlavaicefgicsGcdtfasBdbavc;abfalcdfcsGcitfgraABdbaraOBdlavaiazcz6aXcsSVfgicsGcdtfaOBdbaiaCTaCcsSVfhialcifhlkawcefhwalcsGhlaicsGhiaDcifgDae6mbkkcbc99aoaqSEhokavc;aef8Kjjjjbaok:llevu8Jjjjjbcz9Rhvc9:hodnaecvfal0mbcuhoaiRbbc;:eGc;qe9hmbav9cb83iwaicefhraialfc98fhwdnaeTmbdnadcdSmbcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcdtfaicd4cbaice4ceG9R7avcwfaiceGcdtVgoydbfglBdbaoalBdbaDcefgDae9hmbxdkkcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcetfaicd4cbaice4ceG9R7avcwfaiceGcdtVgoydbfgl87ebaoalBdbaDcefgDae9hmbkkcbc99arawSEhokaok:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk;siliui99iue99dnaeTmbcbhiabhlindndnJ;Zl81Zalcof8UebgvciV:Y:vgoal8Ueb:YNgrJb;:FSNJbbbZJbbb:;arJbbbb9GEMgw:lJbbb9p9DTmbaw:OhDxekcjjjj94hDkalclf8Uebhqalcdf8UebhkabavcefciGaiVcetfaD87ebdndnaoak:YNgwJb;:FSNJbbbZJbbb:;awJbbbb9GEMgx:lJbbb9p9DTmbax:Ohkxekcjjjj94hkkabavcdfciGaiVcetfak87ebdndnaoaq:YNgoJb;:FSNJbbbZJbbb:;aoJbbbb9GEMgx:lJbbb9p9DTmbax:Ohqxekcjjjj94hqkabavcufciGaiVcetfaq87ebdndnJbbjZararN:tawawN:taoaoN:tgrJbbbbarJbbbb9GE:rJb;:FSNJbbbZMgr:lJbbb9p9DTmbar:Ohqxekcjjjj94hqkabavciGaiVcetfaq87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2geTmbinababydbgdcwtcw91:Yadce91cjjj;8ifcjjj98G::NUdbabclfhbaecufgembkkk9teiucbcbydj1jjbgeabcifc98GfgbBdj1jjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaiczfhiaeczfheadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkkkebcjwklz9Kbb",e="b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuikqbbebeedddilve9Weeeviebeoweuec:q;Aekr;leDo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949Wbwl79IV9RbDq;t9tqlbzik9:evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaec:q:yjjbfai86bbaecitc:q1jjbfab8Piw83ibaecefgecjd9hmbkk;h8JlHud97euo978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnadcefal0mbcuhoaiRbbc:Ge9hmbavaialfgrad9Rad;8qbbcj;abad9UhoaicefhldnadTmbaoc;WFbGgocjdaocjd6EhwcbhDinaDae9pmeawaeaD9RaDawfae6Egqcsfgoc9WGgkci2hxakcethmaocl4cifcd4hPabaDad2fhscbhzdnincehHalhOcbhAdninaraO9RaP6miavcj;cbfaAak2fhCaOaPfhlcbhidnakc;ab6mbaral9Rc;Gb6mbcbhoinaCaofhidndndndndnaOaoco4fRbbgXciGPlbedibkaipxbbbbbbbbbbbbbbbbpklbxikaialpbblalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklbalclfaYpQbfaKc:q:yjjbfRbbfhlxdkaialpbbwalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklbalcwfaYpQbfaKc:q:yjjbfRbbfhlxekaialpbbbpklbalczfhlkdndndndndnaXcd4ciGPlbedibkaipxbbbbbbbbbbbbbbbbpklzxikaialpbblalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklzalclfaYpQbfaKc:q:yjjbfRbbfhlxdkaialpbbwalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklzalcwfaYpQbfaKc:q:yjjbfRbbfhlxekaialpbbbpklzalczfhlkdndndndndnaXcl4ciGPlbedibkaipxbbbbbbbbbbbbbbbbpklaxikaialpbblalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklaalclfaYpQbfaKc:q:yjjbfRbbfhlxdkaialpbbwalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklaalcwfaYpQbfaKc:q:yjjbfRbbfhlxekaialpbbbpklaalczfhlkdndndndndnaXco4Plbedibkaipxbbbbbbbbbbbbbbbbpkl8WxikaialpbblalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibaXc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spkl8WalclfaYpQbfaXc:q:yjjbfRbbfhlxdkaialpbbwalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibaXc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spkl8WalcwfaYpQbfaXc:q:yjjbfRbbfhlxekaialpbbbpkl8Walczfhlkaoc;abfhiaocjefak0meaihoaral9Rc;Fb0mbkkdndnaiak9pmbaici4hoinaral9RcK6mdaCaifhXdndndndndnaOaico4fRbbaocoG4ciGPlbedibkaXpxbbbbbbbbbbbbbbbbpklbxikaXalpbblalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklbalclfaYpQbfaKc:q:yjjbfRbbfhlxdkaXalpbbwalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklbalcwfaYpQbfaKc:q:yjjbfRbbfhlxekaXalpbbbpklbalczfhlkaocdfhoaiczfgiak6mbkkalTmbaAci6hHalhOaAcefgohAaoclSmdxekkcbhlaHceGmdkdnakTmbavcjdfazfhiavazfpbdbhYcbhXinaiavcj;cbfaXfgopblbgLcep9TaLpxeeeeeeeeeeeeeeeegQp9op9Hp9rgLaoakfpblbg8Acep9Ta8AaQp9op9Hp9rg8ApmbzeHdOiAlCvXoQrLgEaoamfpblbg3cep9Ta3aQp9op9Hp9rg3aoaxfpblbg5cep9Ta5aQp9op9Hp9rg5pmbzeHdOiAlCvXoQrLg8EpmbezHdiOAlvCXorQLgQaQpmbedibedibedibediaYp9UgYp9AdbbaiadfgoaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaoadfgoaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaoadfgoaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaoadfgoaYaEa8EpmwDKYqk8AExm35Ps8E8FgQaQpmbedibedibedibedip9UgYp9AdbbaoadfgoaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaoadfgoaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaoadfgoaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaoadfgoaYaLa8ApmwKDYq8AkEx3m5P8Es8FgLa3a5pmwKDYq8AkEx3m5P8Es8Fg8ApmbezHdiOAlvCXorQLgQaQpmbedibedibedibedip9UgYp9AdbbaoadfgoaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaoadfgoaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaoadfgoaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaoadfgoaYaLa8ApmwDKYqk8AExm35Ps8E8FgQaQpmbedibedibedibedip9UgYp9AdbbaoadfgoaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaoadfgoaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaoadfgoaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaoadfhiaXczfgXak6mbkkazclfgzad6mbkasavcjdfaqad2;8qbbavavcjdfaqcufad2fad;8qbbaqaDfhDc9:hoalmexikkc9:hoxekcbc99aral9Radcaadca0ESEhokavcj;kbf8Kjjjjbaokwbz:bjjjbk;uzeHu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnaeci9UgrcHfal0mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecje;8kbavcUf9cu83ibavc8Wf9cu83ibavcyf9cu83ibavcaf9cu83ibavcKf9cu83ibavczf9cu83ibav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhodnaeTmbcmcsaDceSEhkcbhxcbhmcbhDcbhicbhlindnaoaq9nmbc9:hoxikdndnawRbbgrc;Ve0mbavc;abfalarcl4cu7fcsGcitfgPydlhsaPydbhzdnarcsGgPak9pmbavaiarcu7fcsGcdtfydbaxaPEhraPThPdndnadcd9hmbabaDcetfgHaz87ebaHcdfas87ebaHclfar87ebxekabaDcdtfgHazBdbaHclfasBdbaHcwfarBdbkaxaPfhxavc;abfalcitfgHarBdbaHasBdlavaicdtfarBdbavc;abfalcefcsGglcitfgHazBdbaHarBdlaiaPfhialcefhlxdkdndnaPcsSmbamaPfaPc987fcefhmxekaocefhrao8SbbgPcFeGhHdndnaPcu9mmbarhoxekaocvfhoaHcFbGhHcrhPdninar8SbbgOcFbGaPtaHVhHaOcu9kmearcefhraPcrfgPc8J9hmbxdkkarcefhokaHce4cbaHceG9R7amfhmkdndnadcd9hmbabaDcetfgraz87ebarcdfas87ebarclfam87ebxekabaDcdtfgrazBdbarclfasBdbarcwfamBdbkavc;abfalcitfgramBdbarasBdlavaicdtfamBdbavc;abfalcefcsGglcitfgrazBdbaramBdlaicefhialcefhlxekdnarcpe0mbaxcefgOavaiaqarcsGfRbbgPcl49RcsGcdtfydbaPcz6gHEhravaiaP9RcsGcdtfydbaOaHfgsaPcsGgOEhPaOThOdndnadcd9hmbabaDcetfgzax87ebazcdfar87ebazclfaP87ebxekabaDcdtfgzaxBdbazclfarBdbazcwfaPBdbkavaicdtfaxBdbavc;abfalcitfgzarBdbazaxBdlavaicefgicsGcdtfarBdbavc;abfalcefcsGcitfgzaPBdbazarBdlavaiaHfcsGgicdtfaPBdbavc;abfalcdfcsGglcitfgraxBdbaraPBdlalcefhlaiaOfhiasaOfhxxekaxcbaoRbbgzEgAarc;:eSgrfhsazcsGhCazcl4hXdndnazcs0mbascefhOxekashOavaiaX9RcsGcdtfydbhskdndnaCmbaOcefhxxekaOhxavaiaz9RcsGcdtfydbhOkdndnarTmbaocefhrxekaocdfhrao8SbegHcFeGhPdnaHcu9kmbaocofhAaPcFbGhPcrhodninar8SbbgHcFbGaotaPVhPaHcu9kmearcefhraocrfgoc8J9hmbkaAhrxekarcefhrkaPce4cbaPceG9R7amfgmhAkdndnaXcsSmbarhPxekarcefhPar8SbbgocFeGhHdnaocu9kmbarcvfhsaHcFbGhHcrhodninaP8SbbgrcFbGaotaHVhHarcu9kmeaPcefhPaocrfgoc8J9hmbkashPxekaPcefhPkaHce4cbaHceG9R7amfgmhskdndnaCcsSmbaPhoxekaPcefhoaP8SbbgrcFeGhHdnarcu9kmbaPcvfhOaHcFbGhHcrhrdninao8SbbgPcFbGartaHVhHaPcu9kmeaocefhoarcrfgrc8J9hmbkaOhoxekaocefhokaHce4cbaHceG9R7amfgmhOkdndnadcd9hmbabaDcetfgraA87ebarcdfas87ebarclfaO87ebxekabaDcdtfgraABdbarclfasBdbarcwfaOBdbkavc;abfalcitfgrasBdbaraABdlavaicdtfaABdbavc;abfalcefcsGcitfgraOBdbarasBdlavaicefgicsGcdtfasBdbavc;abfalcdfcsGcitfgraABdbaraOBdlavaiazcz6aXcsSVfgicsGcdtfaOBdbaiaCTaCcsSVfhialcifhlkawcefhwalcsGhlaicsGhiaDcifgDae6mbkkcbc99aoaqSEhokavc;aef8Kjjjjbaok:llevu8Jjjjjbcz9Rhvc9:hodnaecvfal0mbcuhoaiRbbc;:eGc;qe9hmbav9cb83iwaicefhraialfc98fhwdnaeTmbdnadcdSmbcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcdtfaicd4cbaice4ceG9R7avcwfaiceGcdtVgoydbfglBdbaoalBdbaDcefgDae9hmbxdkkcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcetfaicd4cbaice4ceG9R7avcwfaiceGcdtVgoydbfgl87ebaoalBdbaDcefgDae9hmbkkcbc99arawSEhokaok:EPliuo97eue978Jjjjjbca9Rhidndnadcl9hmbdnaec98GglTmbcbhvabhdinadadpbbbgocKp:RecKp:Sep;6egraocwp:RecKp:Sep;6earp;Geaoczp:RecKp:Sep;6egwp;Gep;Kep;LegDpxbbbbbbbbbbbbbbbbp:2egqarpxbbbjbbbjbbbjbbbjgkp9op9rp;Kegrpxbb;:9cbb;:9cbb;:9cbb;:9cararp;MeaDaDp;Meawaqawakp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFbbbFbbbFbbbFbbbp9oaopxbbbFbbbFbbbFbbbFp9op9qarawp;Meaqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaDawp;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbadczfhdavclfgval6mbkkalae9pmeaiaeciGgvcdtgdVcbczad9R;8kbaiabalcdtfglad;8qbbdnavTmbaiaipblbgocKp:RecKp:Sep;6egraocwp:RecKp:Sep;6earp;Geaoczp:RecKp:Sep;6egwp;Gep;Kep;LegDpxbbbbbbbbbbbbbbbbp:2egqarpxbbbjbbbjbbbjbbbjgkp9op9rp;Kegrpxbb;:9cbb;:9cbb;:9cbb;:9cararp;MeaDaDp;Meawaqawakp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFbbbFbbbFbbbFbbbp9oaopxbbbFbbbFbbbFbbbFp9op9qarawp;Meaqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaDawp;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpklbkalaiad;8qbbskdnaec98GgxTmbcbhvabhdinadczfglalpbbbgopxbbbbbbFFbbbbbbFFgkp9oadpbbbgDaopmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eaDaopmbediwDqkzHOAKY8AEgoczp:Sep;6egrp;Geaoczp:Reczp:Sep;6egwp;Gep;Kep;Legopxb;:FSb;:FSb;:FSb;:FSawaopxbbbbbbbbbbbbbbbbp:2egqawpxbbbjbbbjbbbjbbbjgmp9op9rp;Kegwawp;Meaoaop;Mearaqaramp9op9rp;Kegoaop;Mep;Kep;Kep;Jep;Negrp;Mepxbbn0bbn0bbn0bbn0gqp;Keczp:Reawarp;Meaqp;KepxFFbbFFbbFFbbFFbbp9op9qgwaoarp;Meaqp;KepxFFbbFFbbFFbbFFbbp9ogopmwDKYqk8AExm35Ps8E8Fp9qpkbbadaDakp9oawaopmbezHdiOAlvCXorQLp9qpkbbadcafhdavclfgvax6mbkkaxae9pmbaiaeciGgvcitgdfcbcaad9R;8kbaiabaxcitfglad;8qbbdnavTmbaiaipblzgopxbbbbbbFFbbbbbbFFgkp9oaipblbgDaopmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eaDaopmbediwDqkzHOAKY8AEgoczp:Sep;6egrp;Geaoczp:Reczp:Sep;6egwp;Gep;Kep;Legopxb;:FSb;:FSb;:FSb;:FSawaopxbbbbbbbbbbbbbbbbp:2egqawpxbbbjbbbjbbbjbbbjgmp9op9rp;Kegwawp;Meaoaop;Mearaqaramp9op9rp;Kegoaop;Mep;Kep;Kep;Jep;Negrp;Mepxbbn0bbn0bbn0bbn0gqp;Keczp:Reawarp;Meaqp;KepxFFbbFFbbFFbbFFbbp9op9qgwaoarp;Meaqp;KepxFFbbFFbbFFbbFFbbp9ogopmwDKYqk8AExm35Ps8E8Fp9qpklzaiaDakp9oawaopmbezHdiOAlvCXorQLp9qpklbkalaiad;8qbbkk;4wllue97euv978Jjjjjbc8W9Rhidnaec98GglTmbcbhvabhoinaiaopbbbgraoczfgwpbbbgDpmlvorxmPsCXQL358E8Fgqczp:Segkclp:RepklbaopxbbjZbbjZbbjZbbjZpx;Zl81Z;Zl81Z;Zl81Z;Zl81Zakpxibbbibbbibbbibbbp9qp;6ep;NegkaraDpmbediwDqkzHOAKY8AEgrczp:Reczp:Sep;6ep;MegDaDp;Meakarczp:Sep;6ep;Megxaxp;Meakaqczp:Reczp:Sep;6ep;Megqaqp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jepxb;:FSb;:FSb;:FSb;:FSgkp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbgmp9oaxakp;Mearp;Keczp:Rep9qgxaqakp;Mearp;Keczp:ReaDakp;Mearp;Keamp9op9qgkpmbezHdiOAlvCXorQLgrp5baipblbpEb:T:j83ibaocwfarp5eaipblbpEe:T:j83ibawaxakpmwDKYqk8AExm35Ps8E8Fgkp5baipblbpEd:T:j83ibaocKfakp5eaipblbpEi:T:j83ibaocafhoavclfgval6mbkkdnalae9pmbaiaeciGgvcitgofcbcaao9R;8kbaiabalcitfgwao;8qbbdnavTmbaiaipblbgraipblzgDpmlvorxmPsCXQL358E8Fgqczp:Segkclp:RepklaaipxbbjZbbjZbbjZbbjZpx;Zl81Z;Zl81Z;Zl81Z;Zl81Zakpxibbbibbbibbbibbbp9qp;6ep;NegkaraDpmbediwDqkzHOAKY8AEgrczp:Reczp:Sep;6ep;MegDaDp;Meakarczp:Sep;6ep;Megxaxp;Meakaqczp:Reczp:Sep;6ep;Megqaqp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jepxb;:FSb;:FSb;:FSb;:FSgkp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbgmp9oaxakp;Mearp;Keczp:Rep9qgxaqakp;Mearp;Keczp:ReaDakp;Mearp;Keamp9op9qgkpmbezHdiOAlvCXorQLgrp5baipblapEb:T:j83ibaiarp5eaipblapEe:T:j83iwaiaxakpmwDKYqk8AExm35Ps8E8Fgkp5baipblapEd:T:j83izaiakp5eaipblapEi:T:j83iKkawaiao;8qbbkk:Pddiue978Jjjjjbc;ab9Rhidnadcd4ae2glc98GgvTmbcbhdabheinaeaepbbbgocwp:Recwp:Sep;6eaocep:SepxbbjZbbjZbbjZbbjZp:UepxbbjFbbjFbbjFbbjFp9op;Mepkbbaeczfheadclfgdav6mbkkdnaval9pmbaialciGgdcdtgeVcbc;abae9R;8kbaiabavcdtfgvae;8qbbdnadTmbaiaipblbgocwp:Recwp:Sep;6eaocep:SepxbbjZbbjZbbjZbbjZp:UepxbbjFbbjFbbjFbbjFp9op;Mepklbkavaiae;8qbbkk9teiucbcbydj1jjbgeabcifc98GfgbBdj1jjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkkebcjwklz9Tbb",t=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),n=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var i=WebAssembly.validate(t)?e:r,s,a=WebAssembly.instantiate(o(i),{}).then(function(b){s=b.instance,s.exports.__wasm_call_ctors()});function o(b){for(var x=new Uint8Array(b.length),v=0;v<b.length;++v){var y=b.charCodeAt(v);x[v]=y>96?y-97:y>64?y-39:y+4}for(var A=0,v=0;v<b.length;++v)x[A++]=x[v]<60?n[x[v]]:(x[v]-60)*64+x[++v];return x.buffer.slice(0,A)}function l(b,x,v,y,A,M){var C=s.exports.sbrk,D=v+3&-4,k=C(D*y),H=C(A.length),j=new Uint8Array(s.exports.memory.buffer);j.set(A,H);var B=b(k,v,y,H,A.length);if(B==0&&M&&M(k,D,y),x.set(j.subarray(k,k+v*y)),C(k-C(0)),B!=0)throw new Error("Malformed buffer data: "+B)}var c={NONE:"",OCTAHEDRAL:"meshopt_decodeFilterOct",QUATERNION:"meshopt_decodeFilterQuat",EXPONENTIAL:"meshopt_decodeFilterExp"},h={ATTRIBUTES:"meshopt_decodeVertexBuffer",TRIANGLES:"meshopt_decodeIndexBuffer",INDICES:"meshopt_decodeIndexSequence"},u=[],d=0;function p(b){var x={object:new Worker(b),pending:0,requests:{}};return x.object.onmessage=function(v){var y=v.data;x.pending-=y.count,x.requests[y.id][y.action](y.value),delete x.requests[y.id]},x}function f(b){for(var x="var instance; var ready = WebAssembly.instantiate(new Uint8Array(["+new Uint8Array(o(i))+"]), {}).then(function(result) { instance = result.instance; instance.exports.__wasm_call_ctors(); });self.onmessage = workerProcess;"+l.toString()+m.toString(),v=new Blob([x],{type:"text/javascript"}),y=URL.createObjectURL(v),A=0;A<b;++A)u[A]=p(y);URL.revokeObjectURL(y)}function g(b,x,v,y,A){for(var M=u[0],C=1;C<u.length;++C)u[C].pending<M.pending&&(M=u[C]);return new Promise(function(D,k){var H=new Uint8Array(v),j=d++;M.pending+=b,M.requests[j]={resolve:D,reject:k},M.object.postMessage({id:j,count:b,size:x,source:H,mode:y,filter:A},[H.buffer])})}function m(b){a.then(function(){var x=b.data;try{var v=new Uint8Array(x.count*x.size);l(s.exports[x.mode],v,x.count,x.size,x.source,s.exports[x.filter]),self.postMessage({id:x.id,count:x.count,action:"resolve",value:v},[v.buffer])}catch(y){self.postMessage({id:x.id,count:x.count,action:"reject",value:y})}})}return{ready:a,supported:!0,useWorkers:function(b){f(b)},decodeVertexBuffer:function(b,x,v,y,A){l(s.exports.meshopt_decodeVertexBuffer,b,x,v,y,s.exports[c[A]])},decodeIndexBuffer:function(b,x,v,y){l(s.exports.meshopt_decodeIndexBuffer,b,x,v,y)},decodeIndexSequence:function(b,x,v,y){l(s.exports.meshopt_decodeIndexSequence,b,x,v,y)},decodeGltfBuffer:function(b,x,v,y,A,M){l(s.exports[h[A]],b,x,v,y,s.exports[c[M]])},decodeGltfBufferAsync:function(b,x,v,y,A){return u.length>0?g(b,x,v,h[y],c[A]):a.then(function(){var M=new Uint8Array(b*x);return l(s.exports[h[y]],M,b,x,v,s.exports[c[A]]),M})}}}();var hc={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var Qn=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},pv=new Ri(-1,1,1,-1,0,1),$d=class extends it{constructor(){super(),this.setAttribute("position",new He([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new He([0,2,0,0,2,0],2))}},fv=new $d,Ir=class{constructor(e){this._mesh=new De(fv,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,pv)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var ha=class extends Qn{constructor(e,t){super(),this.textureID=t!==void 0?t:"tDiffuse",e instanceof Yt?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Rr.clone(e.uniforms),this.material=new Yt({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this.fsQuad=new Ir(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var uo=class extends Qn{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let i=e.getContext(),s=e.state;s.buffers.color.setMask(!1),s.buffers.depth.setMask(!1),s.buffers.color.setLocked(!0),s.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),s.buffers.stencil.setTest(!0),s.buffers.stencil.setOp(i.REPLACE,i.REPLACE,i.REPLACE),s.buffers.stencil.setFunc(i.ALWAYS,a,4294967295),s.buffers.stencil.setClear(o),s.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),s.buffers.color.setLocked(!1),s.buffers.depth.setLocked(!1),s.buffers.color.setMask(!0),s.buffers.depth.setMask(!0),s.buffers.stencil.setLocked(!1),s.buffers.stencil.setFunc(i.EQUAL,1,4294967295),s.buffers.stencil.setOp(i.KEEP,i.KEEP,i.KEEP),s.buffers.stencil.setLocked(!0)}},uc=class extends Qn{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var dc=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new se);this._width=n.width,this._height=n.height,t=new Sn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:bi}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new ha(hc),this.copyPass.material.blending=Zf,this.clock=new ea}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let i=0,s=this.passes.length;i<s;i++){let a=this.passes[i];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(i),a.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),a.needsSwap){if(n){let o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}uo!==void 0&&(a instanceof uo?n=!0:a instanceof uc&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new se);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,i=this._height*this._pixelRatio;this.renderTarget1.setSize(n,i),this.renderTarget2.setSize(n,i);for(let s=0;s<this.passes.length;s++)this.passes[s].setSize(n,i)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var pc=class extends Qn{constructor(e,t,n=null,i=null,s=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=i,this.clearAlpha=s,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new Re}render(e,t,n){let i=e.autoClear;e.autoClear=!1;let s,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(s=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(s),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=i}};var og={name:"LuminosityHighPassShader",shaderID:"luminosityHighPass",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Re(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var ua=class r extends Qn{constructor(e,t,n,i){super(),this.strength=t!==void 0?t:1,this.radius=n,this.threshold=i,this.resolution=e!==void 0?new se(e.x,e.y):new se(256,256),this.clearColor=new Re(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let s=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new Sn(s,a,{type:bi}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){let d=new Sn(s,a,{type:bi});d.texture.name="UnrealBloomPass.h"+u,d.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(d);let p=new Sn(s,a,{type:bi});p.texture.name="UnrealBloomPass.v"+u,p.texture.generateMipmaps=!1,this.renderTargetsVertical.push(p),s=Math.round(s/2),a=Math.round(a/2)}let o=og;this.highPassUniforms=Rr.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=i,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Yt({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let l=[3,5,7,9,11];s=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(l[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new se(1/s,1/a),s=Math.round(s/2),a=Math.round(a/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new w(1,1,1),new w(1,1,1),new w(1,1,1),new w(1,1,1),new w(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;let h=hc;this.copyUniforms=Rr.clone(h.uniforms),this.blendMaterial=new Yt({uniforms:this.copyUniforms,vertexShader:h.vertexShader,fragmentShader:h.fragmentShader,blending:ta,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new Re,this.oldClearAlpha=1,this.basic=new ln,this.fsQuad=new Ir(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),i=Math.round(t/2);this.renderTargetBright.setSize(n,i);for(let s=0;s<this.nMips;s++)this.renderTargetsHorizontal[s].setSize(n,i),this.renderTargetsVertical[s].setSize(n,i),this.separableBlurMaterials[s].uniforms.invSize.value=new se(1/n,1/i),n=Math.round(n/2),i=Math.round(i/2)}render(e,t,n,i,s){e.getClearColor(this._oldClearColor),this.oldClearAlpha=e.getClearAlpha();let a=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),s&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=n.texture,e.setRenderTarget(null),e.clear(),this.fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this.fsQuad.render(e);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this.fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=r.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this.fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=r.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this.fsQuad.render(e),o=this.renderTargetsVertical[l];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this.fsQuad.render(e),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,s&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(n),this.fsQuad.render(e)),e.setClearColor(this._oldClearColor,this.oldClearAlpha),e.autoClear=a}getSeperableBlurMaterial(e){let t=[];for(let n=0;n<e;n++)t.push(.39894*Math.exp(-.5*n*n/(e*e))/e);return new Yt({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new se(.5,.5)},direction:{value:new se(.5,.5)},gaussianCoefficients:{value:t}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`#include <common>
				varying vec2 vUv;
				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float gaussianCoefficients[KERNEL_RADIUS];

				void main() {
					float weightSum = gaussianCoefficients[0];
					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * weightSum;
					for( int i = 1; i < KERNEL_RADIUS; i ++ ) {
						float x = float(i);
						float w = gaussianCoefficients[i];
						vec2 uvOffset = direction * invSize * x;
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += (sample1 + sample2) * w;
						weightSum += 2.0 * w;
					}
					gl_FragColor = vec4(diffuseSum/weightSum, 1.0);
				}`})}getCompositeMaterial(e){return new Yt({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`varying vec2 vUv;
				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor(const in float factor) {
					float mirrorFactor = 1.2 - factor;
					return mix(factor, mirrorFactor, bloomRadius);
				}

				void main() {
					gl_FragColor = bloomStrength * ( lerpBloomFactor(bloomFactors[0]) * vec4(bloomTintColors[0], 1.0) * texture2D(blurTexture1, vUv) +
						lerpBloomFactor(bloomFactors[1]) * vec4(bloomTintColors[1], 1.0) * texture2D(blurTexture2, vUv) +
						lerpBloomFactor(bloomFactors[2]) * vec4(bloomTintColors[2], 1.0) * texture2D(blurTexture3, vUv) +
						lerpBloomFactor(bloomFactors[3]) * vec4(bloomTintColors[3], 1.0) * texture2D(blurTexture4, vUv) +
						lerpBloomFactor(bloomFactors[4]) * vec4(bloomTintColors[4], 1.0) * texture2D(blurTexture5, vUv) );
				}`})}};ua.BlurDirectionX=new se(1,0);ua.BlurDirectionY=new se(0,1);var lg={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};var fc=class extends Qn{constructor(){super();let e=lg;this.uniforms=Rr.clone(e.uniforms),this.material=new Nl({name:e.name,uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader}),this.fsQuad=new Ir(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},lt.getTransfer(this._outputColorSpace)===xt&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Qf?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===$f?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===em?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Xl?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===tm?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===nm&&(this.material.defines.NEUTRAL_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var hg="sim_profile_v1",cg=()=>({xp:0,coins:0,stars:{},up:{spd:0,ven:0,sta:0,met:0},skin:"python",stats:{},ach:{},daily:{date:"",list:[]}}),ye=(()=>{try{return Object.assign(cg(),JSON.parse(localStorage.getItem(hg))||{})}catch{return cg()}})();function Gn(){try{localStorage.setItem(hg,JSON.stringify(ye))}catch{}}var sr=r=>Math.floor(Math.sqrt(r/60))+1,ep=r=>60*(r-1)**2;function tp(r){let e=sr(ye.xp);return ye.xp+=r,Gn(),sr(ye.xp)>e?sr(ye.xp):0}var gc=()=>Object.values(ye.stars).reduce((r,e)=>r+e,0),ug=[{id:"spd",name:"Swift scales",desc:"+6% speed per level"},{id:"ven",name:"Venom strike",desc:"Longer strike reach, extra damage at level 3+"},{id:"sta",name:"Endurance",desc:"-12% stamina use per level"},{id:"met",name:"Slow metabolism",desc:"-10% hunger per level"}],xc=5,bc=r=>Math.round(80*(r+1)**1.6);function dg(r){let e=ye.up[r];return e>=xc||ye.coins<bc(e)?!1:(ye.coins-=bc(e),ye.up[r]++,Gn(),!0)}var np=[{id:"python",name:"Ball python",need:()=>!0,how:"Starter skin"},{id:"emerald",name:"Emerald boa",need:()=>sr(ye.xp)>=3,how:"Reach level 3"},{id:"coral",name:"Coral snake",need:()=>gc()>=12,how:"Earn 12 mission stars"},{id:"albino",name:"Albino",need:()=>Object.keys(ye.ach).length>=5,how:"Unlock 5 achievements"},{id:"mamba",name:"Black mamba",need:()=>sr(ye.xp)>=8,how:"Reach level 8"},{id:"golden",name:"Golden serpent",need:()=>gc()>=40,how:"Earn 40 mission stars"}],fo=[{id:"bite",name:"First bite",desc:"Eat your first prey",stat:"eat",n:1,coins:20},{id:"mice",name:"Mouse hunter",desc:"Catch 25 mice",stat:"eat_mouse",n:25,coins:60},{id:"rabbit",name:"Rabbit chaser",desc:"Catch 15 rabbits",stat:"eat_rabbit",n:15,coins:80},{id:"deer",name:"Big game",desc:"Swallow a deer",stat:"eat_deer",n:1,coins:100},{id:"fox",name:"Fox bane",desc:"Defeat 5 foxes",stat:"kill_fox",n:5,coins:100},{id:"snakeeater",name:"Snake eater",desc:"As a King Cobra, catch 3 rat snakes",stat:"eat_ratsnake",n:3,coins:150},{id:"mongoose",name:"Mongoose match",desc:"Defeat a mongoose",stat:"kill_mongoose",n:1,coins:120},{id:"wolf",name:"Wolf slayer",desc:"Defeat 3 wolves",stat:"kill_wolf",n:3,coins:150},{id:"eagle",name:"Sky guard",desc:"Drive off 2 eagles for good",stat:"kill_eagle",n:2,coins:150},{id:"parent",name:"Proud parent",desc:"Raise 5 young to adulthood",stat:"young",n:5,coins:150},{id:"runner",name:"Mission runner",desc:"Complete 10 missions",stat:"missions",n:10,coins:120},{id:"stars",name:"Star collector",desc:"Earn 30 stars",stat:"stars",n:30,coins:200},{id:"glutton",name:"Glutton",desc:"Eat 250 prey",stat:"eat",n:250,coins:250},{id:"titan",name:"Titanoboa",desc:"Grow to 40 m",stat:"maxLen",n:40,coins:300}],mc=[{id:"eat12",text:"Eat 12 prey",stat:"eat",n:12,coins:60},{id:"mice8",text:"Catch 8 mice",stat:"eat_mouse",n:8,coins:50},{id:"rab4",text:"Catch 4 rabbits",stat:"eat_rabbit",n:4,coins:60},{id:"quail3",text:"Catch 3 quail",stat:"eat_quail",n:3,coins:60},{id:"frog4",text:"Catch 4 frogs",stat:"eat_frog",n:4,coins:50},{id:"kill2",text:"Defeat 2 predators",stat:"kill",n:2,coins:90},{id:"deer1",text:"Hunt a deer",stat:"eat_deer",n:1,coins:90},{id:"mis2",text:"Complete 2 missions",stat:"missions",n:2,coins:80},{id:"star4",text:"Earn 4 stars",stat:"stars",n:4,coins:80}],Di=r=>ye.stats[r]||0;function pg(){let r=new Date().toDateString();if(ye.daily.date===r)return;let e=mc.slice(),t=[],n=[...r].reduce((i,s)=>i*31+s.charCodeAt(0)>>>0,7);for(;t.length<3;){n=n*1103515245+12345>>>0;let i=e.splice(n%e.length,1)[0];t.push({id:i.id,base:Di(i.stat),claimed:!1})}ye.daily={date:r,list:t},Gn()}var po=()=>ye.daily.list.map(r=>({...mc.find(e=>e.id===r.id),...r,have:Math.min(mc.find(e=>e.id===r.id).n,Di(mc.find(e=>e.id===r.id).stat)-r.base)}));function fg(r){let e=po().find(t=>t.id===r);return!e||e.claimed||e.have<e.n?0:(ye.daily.list.find(t=>t.id===r).claimed=!0,ye.coins+=e.coins,Gn(),e.coins)}function ar(r,e=1,t=!1){let n=Array.isArray(r)?r:[r],i=new Set(po().filter(o=>o.have>=o.n).map(o=>o.id));for(let o of n)ye.stats[o]=t?Math.max(Di(o),e):Di(o)+e;let s=[];for(let o of fo)!ye.ach[o.id]&&Di(o.stat)>=o.n&&(ye.ach[o.id]=Date.now(),ye.coins+=o.coins,s.push(o));let a=po().filter(o=>o.have>=o.n&&!i.has(o.id));return Gn(),{ach:s,daily:a}}function mg(){let r=null,e=-1;for(let t of fo){if(ye.ach[t.id])continue;let n=Math.min(.99,Di(t.stat)/t.n);n>e&&(e=n,r=t)}return r&&{...r,have:Math.floor(Di(r.stat))}}var mo=[{name:"King of the Ghats",blurb:"A season in the life of a King Cobra in the monsoon forests of India.",species:"cobra",missions:[{id:"k1",title:"Morning Sun",brief:"Dawn in the Western Ghats. You are cold and sluggish. Bask in a sunny clearing until you warm up, then catch your first meal.",species:"cobra",len:5,tod:.23,heat:22,goals:[{type:"heat",n:45,label:"Warm up in the sun"},{type:"eat",k:"any",n:1,label:"Catch a meal"}],par:150,xp:60,coins:60},{id:"k2",title:"Waterhole Ambush",brief:"Frogs gather at the water. Lie still until you coil, let them come close, then strike from the coil.",species:"cobra",len:6,startAt:"lake",spawnPrey:[["frog",4]],goals:[{type:"ambush",n:2,label:"Catch prey from a coiled ambush"}],par:180,xp:90,coins:80},{id:"k7",title:"Snake Eater",brief:"Your scientific name, Ophiophagus, means snake-eater. Rat snakes hunt rodents near the water and fields. Strike, hold on through the struggle, and swallow two.",species:"cobra",len:7,goals:[{type:"eat",k:"ratsnake",n:2,label:"Catch rat snakes"}],par:240,xp:110,coins:100},{id:"k3",title:"Hood Up",brief:"A grey mongoose, the one animal that hunts king cobras, is coming for you. Rear up, spread your hood, and strike when it lunges.",species:"cobra",len:8,spawn:[["mongoose",2]],goals:[{type:"ability",n:2,label:"Spread your hood at the mongoose"},{type:"kill",k:"mongoose",n:1,label:"Defeat a mongoose"}],par:180,xp:110,coins:100},{id:"k4",title:"Shed in Safety",brief:"Your eyes are clouding over: time to shed. Find a rock and rub against it, while an eagle circles above.",species:"cobra",len:9,shed:!0,eagles:!0,goals:[{type:"shed",n:1,label:"Rub against a rock to shed"}],par:120,xp:120,coins:110},{id:"k5",title:"Monsoon Night",brief:"The monsoon breaks after dark. Keep warm, keep fed, and survive until dawn.",species:"cobra",len:9,tod:.76,rain:!0,goals:[{type:"survive",label:"Survive the night"},{type:"eat",k:"frog",n:2,label:"Catch frogs in the rain"}],xp:150,coins:140},{id:"k6",title:"Guardian",brief:"King cobras are the only snakes that build nests. Guard yours from mongooses and an eagle until the eggs are safe.",species:"cobra",len:11,goals:[{type:"defend",sec:75,eggs:5,threats:["mongoose","eagle"],label:"Hold out"}],xp:200,coins:200}]},{name:"Hatchling Days",blurb:"Learn to hunt and find your way around the valley.",missions:[{id:"m1",title:"First Hunt",brief:"You are small and hungry. Mice scurry in the meadow grass. Catch three.",len:2.5,goals:[{type:"eat",k:"mouse",n:3,label:"Catch mice"}],par:70,xp:40,coins:40},{id:"m2",title:"Pond Life",brief:"Frogs gather by the water. Slither to the shore and catch them.",len:3,goals:[{type:"eat",k:"frog",n:3,label:"Catch frogs"}],par:100,xp:50,coins:50},{id:"m3",title:"Quick Tongue",brief:"Quail burst into the air when startled. Get close, then strike before they fly.",len:3.5,goals:[{type:"eat",k:"quail",n:2,label:"Catch quail"}],par:100,xp:60,coins:60},{id:"m4",title:"Know the Valley",brief:"Every hunter needs to know their land. Visit three landmarks: follow the beam.",len:4,goals:[{type:"reach",places:["lake","meadow","pines"],label:"Landmarks visited"}],par:160,xp:80,coins:70}]},{name:"Rule the Meadow",blurb:"Grow stronger and stand up to the fox.",missions:[{id:"m5",title:"Rabbit Run",brief:"Rabbits are fast and twitchy. Use Boost to close the gap.",len:5,goals:[{type:"eat",k:"rabbit",n:4,label:"Catch rabbits"}],par:120,xp:90,coins:80},{id:"m6",title:"Ring Race",brief:"Slither through every golden ring before time runs out.",len:5,goals:[{type:"rings",n:8,label:"Rings passed"}],limit:100,par:65,xp:100,coins:90},{id:"m7",title:"Fox Trouble",brief:"A fox has been raiding the meadow. Strike it until it gives up for good.",len:6,goals:[{type:"kill",k:"fox",n:1,label:"Defeat the fox"}],spawn:[["fox",1]],par:80,xp:110,coins:100},{id:"m8",title:"Growth Spurt",brief:"Eat whatever you can catch and grow to adult size.",len:5,goals:[{type:"grow",n:8,label:"Grow to 8 m"}],par:200,xp:120,coins:110}]},{name:"Predator Season",blurb:"Protect what is yours from foxes and wolves.",missions:[{id:"m9",title:"Nest Guard",brief:"Your eggs lie in the den. Foxes are coming. Keep them safe for 60 seconds.",len:9,goals:[{type:"defend",sec:60,eggs:4,threats:["fox"],label:"Hold out"}],xp:140,coins:130},{id:"m10",title:"Night Watch",brief:"Wolves hunt in the dark. Survive until dawn.",len:8,goals:[{type:"survive",label:"Survive the night"}],par:0,xp:150,coins:140},{id:"m11",title:"Big Game",brief:"You are big enough now. Bring down a deer.",len:10,goals:[{type:"eat",k:"deer",n:1,label:"Hunt a deer"}],par:150,xp:160,coins:150},{id:"m12",title:"Wolf Pack",brief:"Two wolves claim your valley. Drive them out.",len:11,goals:[{type:"kill",k:"wolf",n:2,label:"Defeat wolves"}],spawn:[["wolf",2]],par:150,xp:180,coins:170}]},{name:"Apex",blurb:"Become the legend of the valley.",missions:[{id:"m13",title:"Eyrie Raid",brief:"Eagles circle above the den, eyeing your eggs. Strike them when they swoop low.",len:14,goals:[{type:"defend",sec:75,eggs:5,threats:["eagle","fox"],label:"Hold out"}],xp:200,coins:190},{id:"m14",title:"The Feast",brief:"Eat fifteen prey before time runs out. Chain catches for combos.",len:12,goals:[{type:"eat",k:"any",n:15,label:"Prey eaten"}],limit:210,par:140,xp:210,coins:200},{id:"m15",title:"Grand Tour",brief:"Claim the whole valley: visit every landmark, including Eagle Peak.",len:14,goals:[{type:"reach",places:["peak","lake","boulder","pines"],label:"Landmarks visited"}],limit:360,par:240,xp:220,coins:220},{id:"m16",title:"Titan Rising",brief:"Feed, fight and grow until you are an Anaconda, the queen of the valley.",len:14,goals:[{type:"grow",n:24,label:"Grow to 24 m"}],par:420,xp:300,coins:300}]}],mv=0,or=mo.flatMap((r,e)=>r.missions.map((t,n)=>({...t,chapter:e,first:n===0,index:mv++}))),yc=r=>or.find(e=>e.id===r),vc=class{constructor(e){this.def=e,this.t=0,this.hurt=!1,this.over=!1,this.result=null,this.goals=e.goals.map(t=>({...t,have:0,need:t.n||t.sec||(t.places?t.places.length:1)}))}on(e,t){if(!this.over){for(let n of this.goals)n.type==="eat"&&e==="eat"&&(n.k==="any"||n.k===t)&&n.have++,n.type==="kill"&&e==="kill"&&n.k===t&&n.have++,["reach","rings","ambush","shed","ability"].includes(n.type)&&e===n.type&&n.have++;e==="hurt"&&(this.hurt=!0)}}set(e,t){for(let n of this.goals)n.type===e&&(n.have=t)}get done(){return this.goals.every(e=>e.have>=e.need)}step(e){return this.over?null:(this.t+=e,this.done?(this.over=!0,"win"):this.def.limit&&this.t>this.def.limit?(this.over=!0,"Out of time"):null)}stars(e={}){let t=this.def,n=1;return e.eggs!==void 0?(e.eggs>=e.eggTotal/2&&n++,e.eggs===e.eggTotal&&n++,n):((!t.par||this.t<=t.par)&&n++,this.hurt||n++,n)}};var go=[{id:"python",name:"Ball Python",sci:"Python regius",pal:"python",lvl:1,home:2,fact:"A calm West African constrictor that squeezes its prey.",spd:1,swim:.9,hp:1.25,ven:1,girth:1.05,grow:1,heat:0,ability:{id:"constrict",name:"Constrict",desc:"Coils around the target: double damage, and you can swallow deer while still a Juvenile.",cd:6}},{id:"rattler",name:"Western Diamondback",sci:"Crotalus atrox",pal:"rattler",lvl:2,home:1,fact:"A desert pit viper that senses body heat and warns with its rattle.",spd:1,swim:.7,hp:1,ven:2,girth:1,grow:.9,heat:12,sense:2,ability:{id:"rattle",name:"Rattle",desc:"A buzzing warning: predators nearby turn and flee.",cd:10}},{id:"cobra",name:"King Cobra",sci:"Ophiophagus hannah",pal:"cobra",lvl:4,home:0,fact:"The longest venomous snake, from the forests of India and Southeast Asia.",spd:1.08,swim:.9,hp:1.05,ven:2,girth:.95,grow:1.1,heat:4,hood:!0,ability:{id:"hood",name:"Hood display",desc:"Rear up and spread your hood: every predator within 18 m flees.",cd:12}},{id:"mamba",name:"Black Mamba",sci:"Dendroaspis polylepis",pal:"blackmamba",lvl:6,home:2,fact:"The fastest snake in Africa, with a deadly, fast-acting venom.",spd:1.25,swim:.8,hp:.85,ven:3,girth:.85,grow:.95,heat:10,ability:{id:"burst",name:"Burst",desc:"Four seconds of top speed that costs no stamina.",cd:14}},{id:"anaconda",name:"Green Anaconda",sci:"Eunectes murinus",pal:"anaconda",lvl:9,home:3,fact:"The heaviest snake on Earth, an ambush hunter of Amazon rivers.",spd:.9,swim:1.7,hp:1.5,ven:1,girth:1.3,grow:1.35,heat:2,ability:{id:"ambush",name:"Water ambush",desc:"While in water you are hidden, and your next strike grabs anything in reach.",cd:8}}],bo=r=>go.find(e=>e.id===r)||go[0];var ie=r=>document.getElementById(r),En={get(r,e){try{let t=localStorage.getItem("sim_"+r);return t===null?e:t}catch{return e}},set(r,e){try{localStorage.setItem("sim_"+r,e)}catch{}}},gv=(navigator.deviceMemory||8)<=4||(navigator.hardwareConcurrency||8)<=4,Vt={fps:En.get("fps","60"),perf:En.get("perf",/[?&]perf/.test(location.search)?"1":"0"),q:En.get("q",gv?"l":matchMedia("(pointer:coarse)").matches?"m":"h"),sound:En.get("sound","1"),buzz:En.get("buzz","1"),sens:En.get("sens","n"),ctrl:En.get("ctrl","joy"),diff:En.get("diff","n"),offdie:En.get("offdie","1"),shake:En.get("shake",matchMedia("(prefers-reduced-motion: reduce)").matches?"0":"1")},hp=()=>({e:{drain:.6,dmg:.6},n:{drain:1,dmg:1},h:{drain:1.35,dmg:1.4}})[Vt.diff],bt=go[0],Rg=ie("gl"),Si=new xl({canvas:Rg,antialias:Vt.q!=="l",powerPreference:"high-performance"});Si.toneMapping=Xl;Si.toneMappingExposure=1;Si.shadowMap.enabled=!0;Si.shadowMap.type=Jf;var vt=new Kr,Ut=new an(58,1,.1,1500),ze=Dm(vt,Si,Vt.q),yn=new ac(vt),ga=[[0,"Hatchling"],[4,"Juvenile"],[8,"Adult"],[14,"Python"],[24,"Anaconda"],[40,"Titanoboa"]],ki=r=>{let e=0;return ga.forEach(([t],n)=>{r>=t&&(e=n)}),e},gg=["Sasha","Nala","Kaa","Maya","Zuri","Asha","Kiara","Esme"],In="life",Gt="start",_,P,J=null,Vn=.27,dn=0,he=null,Lr=null,Ic=new w,_c=new w,Tn=new w,Mi=new De(new tn(.35,.35,60,12,1,!0),new ln({color:16761963,transparent:!0,opacity:.28,depthWrite:!1,blending:ta,side:Kt,fog:!1}));Mi.visible=!1;vt.add(Mi);var Cg=new Qe({map:Im(),roughness:.55}),Pg=new Xe(.22,16,12),pp=[],bv=new to(.1);for(let r=0;r<36;r++){let e=new De(bv,new Qe({color:r%2?15913866:16777215,emissive:5583616}));e.visible=!1,vt.add(e),pp.push({m:e,v:new w,l:0})}function fp(r,e,t,n=1){pp.forEach(i=>{i.m.position.set(r,e,t),i.v.set(de(-3,3)*n,de(2,6)*n,de(-3,3)*n),i.l=1,i.m.visible=!0})}var oi={};addEventListener("keydown",r=>{oi[r.code]=!0,(r.code==="Escape"||r.code==="KeyP")&&Bc(),r.code==="Space"&&(Lc=!0,r.preventDefault())});addEventListener("keyup",r=>oi[r.code]=!1);var Qt={id:null,ox:0,oy:0,x:0,y:0},mp=!1,Lc=!1,Rc=ie("joy"),Ig=ie("knob"),Fn={id:null,x:0,y:0,t:-9},Dc=0,cs=0,Uc=!1,Nc=!1,kc=!1,yi=null,ba=null,ip=new jl,bg=new se,yo=new De(new $r(.35,.5,28).rotateX(-Math.PI/2),new ln({color:15913866,transparent:!0,opacity:.8,depthWrite:!1}));yo.visible=!1;function Lg(r){bg.set(r.clientX/innerWidth*2-1,-(r.clientY/innerHeight)*2+1),ip.setFromCamera(bg,Ut);let e=ip.ray.origin,t=ip.ray.direction,n=0;for(let i=1;i<160;i+=1.5){let s=e.x+t.x*i,a=e.y+t.y*i,o=e.z+t.z*i;if(a<Math.max(We(s,o),xn))for(let l=n;l<=i;l+=.2){let c=e.x+t.x*l,h=e.z+t.z*l;if(e.y+t.y*l<Math.max(We(c,h),xn)){yi={x:c,z:h};return}}n=i}}Rg.addEventListener("pointerdown",r=>{if(Vt.ctrl==="point"&&Gt==="play"){ba===null&&(ba=r.pointerId,Lg(r));return}if(r.clientX>innerWidth*.55&&Fn.id===null&&Gt==="play"){Fn.id=r.pointerId,Fn.x=r.clientX,Fn.y=r.clientY;return}Qt.id===null&&(Qt.id=r.pointerId,Qt.ox=r.clientX,Qt.oy=r.clientY,Qt.x=Qt.y=0,Rc.style.display="block",Rc.style.left=r.clientX+"px",Rc.style.top=r.clientY+"px",Ig.style.transform="")});addEventListener("pointermove",r=>{if(r.pointerId===ba){Lg(r);return}if(r.pointerId===Fn.id){Dc-=(r.clientX-Fn.x)*.007,cs=Math.max(-.6,Math.min(1.2,cs+(r.clientY-Fn.y)*.006)),Fn.x=r.clientX,Fn.y=r.clientY,Fn.t=_?_.t:0;return}if(r.pointerId!==Qt.id)return;let e=r.clientX-Qt.ox,t=r.clientY-Qt.oy,n=Math.hypot(e,t),i=50;n>i&&(e*=i/n,t*=i/n),Qt.x=e/i,Qt.y=-t/i,Ig.style.transform=`translate(${e}px,${t}px)`});var Dg=r=>{if(r.pointerId===ba){ba=null;return}if(r.pointerId===Fn.id){Fn.id=null;return}r.pointerId===Qt.id&&(Qt.id=null,Qt.x=Qt.y=0,Rc.style.display="none")};addEventListener("pointerup",Dg);addEventListener("pointercancel",Dg);var Oc=ie("boost"),Ug=ie("strike");Oc.addEventListener("pointerdown",r=>{r.stopPropagation(),mp=!0,Oc.classList.add("on")});["pointerup","pointercancel","pointerleave"].forEach(r=>Oc.addEventListener(r,()=>{mp=!1,Oc.classList.remove("on")}));Ug.addEventListener("pointerdown",r=>{r.stopPropagation(),Lc=!0});ie("senseB").addEventListener("pointerdown",r=>{r.stopPropagation(),Uc=!0});ie("hideB").addEventListener("pointerdown",r=>{r.stopPropagation(),Nc=!0});ie("abilB").addEventListener("pointerdown",r=>{r.stopPropagation(),kc=!0});addEventListener("keydown",r=>{r.code==="KeyQ"&&(Uc=!0),r.code==="KeyE"&&(Nc=!0),r.code==="KeyR"&&(kc=!0)});var wt=null,hr=null,gp=()=>{try{wt=wt||new(window.AudioContext||window.webkitAudioContext),wt.state==="suspended"&&wt.resume(),hr||(hr=new cc(wt))}catch{}};function Nt(r,e,t,n="triangle",i=.14){if(!(Vt.sound!=="1"||!wt))try{let s=wt.createOscillator(),a=wt.createGain(),o=wt.currentTime;s.type=n,s.frequency.setValueAtTime(r,o),s.frequency.exponentialRampToValueAtTime(e,o+t),a.gain.setValueAtTime(i,o),a.gain.exponentialRampToValueAtTime(.001,o+t),s.connect(a).connect(wt.destination),s.start(o),s.stop(o+t+.02)}catch{}}function Ng(){if(!(Vt.sound!=="1"||!wt))try{let r=wt.currentTime,e=wt.createBuffer(1,wt.sampleRate*.35,wt.sampleRate),t=e.getChannelData(0);for(let a=0;a<t.length;a++)t[a]=(Math.random()*2-1)*(1-a/t.length);let n=wt.createBufferSource(),i=wt.createBiquadFilter(),s=wt.createGain();i.type="highpass",i.frequency.value=3e3,s.gain.value=.12,n.buffer=e,n.connect(i).connect(s).connect(wt.destination),n.start(r)}catch{}}var pn=r=>{if(Vt.buzz==="1"&&navigator.vibrate)try{navigator.vibrate(r)}catch{}},ls=null;async function Dr(r){try{if(r&&!ls&&"wakeLock"in navigator)ls=await navigator.wakeLock.request("screen"),ls.addEventListener("release",()=>ls=null);else if(!r&&ls){let e=ls;ls=null,await e.release()}}catch{}}var Cc=0;function It(r,e=""){let t=ie("msg");if(t.textContent=r,e){let n=document.createElement("small");n.textContent=e,t.append(n)}t.classList.add("on"),Cc=3}function xv(){let r=ie("hurt");r.classList.remove("on"),r.offsetWidth,r.classList.add("on")}var vv=ie("mm"),Ke=vv.getContext("2d"),Fc=document.createElement("canvas");Fc.width=Fc.height=200;{let r=Fc.getContext("2d"),e=r.createImageData(200,200);for(let t=0;t<200;t++)for(let n=0;n<200;n++){let i=(n/200-.5)*kn,s=(t/200-.5)*kn,a=We(i,s),o=(t*200+n)*4,l=si(i,s)>.52,c=a<0?[40,96,124]:a<1.1?[206,186,136]:a<18?l?[46,84,38]:[84+a*3,128+a*2,56]:a<28?[128,122,114]:[236,236,240];e.data.set([...c,255],o)}r.putImageData(e,0,0)}function Mc(r,e,t,n){Ke.fillStyle=t,Ke.beginPath(),Ke.arc(r-P.x,e-P.z,n,0,7),Ke.fill()}function yv(){let e=1.6615384615384616;Ke.save(),Ke.clearRect(0,0,216,216),Ke.beginPath(),Ke.arc(216/2,216/2,216/2,0,7),Ke.clip(),Ke.translate(216/2,216/2),Ke.rotate(dn-Math.PI),Ke.scale(e,e),Ke.drawImage(Fc,-Dt-P.x,-Dt-P.z,kn,kn);let t=ki(P.len);for(let s of yn.list)s.dead||Math.hypot(s.x-P.x,s.z-P.z)>70||Mc(s.x,s.z,s.S.kind==="pred"?"#ff3b2f":t>=s.S.min?"#ffd27a":"#bbbbbb",s.S.kind==="pred"?2.6:1.5);Ke.fillStyle="#fff",Ke.strokeStyle="#000",Ke.lineWidth=1,Ke.beginPath();let n=ze.den.x-P.x,i=ze.den.z-P.z;if(Ke.rect(n-3,i-3,6,6),Ke.fill(),Ke.stroke(),bt.id==="cobra")for(let s of Nr)!s.gone&&An(s,P)<70&&Mc(s.x,s.z,"#ffd27a",2);if(J){J.mate&&Mc(J.mate.x,J.mate.z,"#ff7ab8",3);for(let s of J.babies)s.alive&&Mc(s.x,s.z,"#9fe8ff",2)}{let s=J?J.stage==="mate"?J.mate:J.stage==="home"||_.carry>0||J.fam<35?ze.den:null:he?he.target:null;if(s){let a=s.x-P.x,o=s.z-P.z,l=Math.hypot(a,o),c=(216/2-9)/e;l>c&&(a*=c/l,o*=c/l),Ke.fillStyle=J&&s===J.mate?"#ff7ab8":"#ffc46b",Ke.strokeStyle="#000",Ke.lineWidth=1.2/e*2,Ke.beginPath(),Ke.arc(a,o,6/e,0,7),Ke.fill(),Ke.stroke()}}Ke.restore(),Ke.save(),Ke.translate(216/2,216/2),Ke.rotate(-(P.yaw-dn)),Ke.fillStyle="#f2d38a",Ke.beginPath(),Ke.moveTo(0,-11),Ke.lineTo(7,8),Ke.lineTo(0,4),Ke.lineTo(-7,8),Ke.fill(),Ke.restore(),Ke.strokeStyle="#0008",Ke.lineWidth=4,Ke.beginPath(),Ke.arc(216/2,216/2,216/2-2,0,7),Ke.stroke()}function _v(){J&&(J.mate&&J.mate.dispose(),J.babies.forEach(r=>r.dispose()),J.eggs.forEach(r=>vt.remove(r.m)),J=null)}function bp(){_v(),vp(),P&&P.dispose();let r=In==="life";bt=bo(In==="mission"&&Lr&&Lr.species?Lr.species:ye.species),ie("abilB").textContent={constrict:"SQUEEZE",rattle:"RATTLE",hood:"HOOD",burst:"BURST",ambush:"AMBUSH"}[bt.ability.id],P=new Cr(vt,{pal:ye.skin&&ye.skin!=="python"?ye.skin:bt.pal,girth:bt.girth,hood:!!bt.hood,rattle:bt.id==="rattler",head:bt.id,len:In==="mission"?Lr.len:r?9:2.5}),P.kind="player";let e=Jt(1.2,10,.5,ze.den,16,11)||[ze.den.x+12,ze.den.z,0];if(P.place(e[0],e[1],Math.atan2(ze.den.x-e[0],ze.den.z-e[1])),_={food:100,sta:100,hp:100,eaten:0,maxLen:P.len,t:0,rank:ki(P.len),strikeT:0,cd:0,carry:0,inv:0,xp:0,coins:0,combo:0,lastEat:-9,heat:58,water:100,nextShed:P.len+3,shed:0,rub:0,fresh:0,digest:0,sense:0,senseCd:0,hide:!1,abilCd:0,abilT:0,constrict:0,burst:0,ambush:0,region:-1,rT:0},Dc=0,cs=0,dn=P.yaw,Ic.set(P.x-Math.sin(dn)*8,We(P.x,P.z)+5,P.z-Math.cos(dn)*8),yn.spawnAll(P.x,P.z),Vn=.27,Nr.forEach(up),r){J={stage:"mate",mate:null,name:gg[Math.random()*gg.length|0],court:0,eggs:[],babies:[],fam:100,t:0,season:1,raised:0,lost:0};let t=Jt(1.2,12,.7,ze.den,110,60)||Jt(1.2,12,.7);J.mate=new Cr(vt,{pal:"mate",len:8,girth:.95}),J.mate.place(t[0],t[1],de(0,6)),J.mate.kind="mate",J.mate.wx=t[0],J.mate.wz=t[1]}}function hs(r){vn=null,ie("tut").hidden=!0,In=r,gp(),bp(),Gt="play",li(null),Dr(!0),ie("fam").hidden=In!=="life",ie("mis").hidden=!0,In==="life"?It("Find a mate","Follow the light beam. The pink dot on your map is "+J.name):It("Hatchling","Find something small to eat")}function li(r){for(let e of document.querySelectorAll(".ov"))e.hidden=e.id!==r}function Bc(){Gt==="play"?(Gt="pause",li("paused"),Dr(!1)):Gt==="pause"&&(Gt="play",li(null),Dr(!0))}document.addEventListener("visibilitychange",()=>{document.hidden&&(Mo(),Gt==="play"&&Bc())});addEventListener("pagehide",Mo);var xp="run_v1";function Mo(){if(!(In==="life"||In==="survival")||!_||!P||!P.alive||Gt!=="play"&&Gt!=="pause")return;let r={mode:In,at:Date.now(),x:P.x,z:P.z,yaw:P.yaw,len:P.len,tod:Vn,P:{food:_.food,sta:_.sta,hp:_.hp,eaten:_.eaten,maxLen:_.maxLen,t:_.t,heat:_.heat,water:_.water,nextShed:_.nextShed,carry:_.carry}};J&&(r.L={stage:J.stage,name:J.name,fam:J.fam,t:J.t,season:J.season,raised:J.raised,eggs:J.eggs.filter(e=>e.alive).length,babies:J.babies.filter(e=>e.alive).map(e=>e.len)}),En.set(xp,JSON.stringify(r))}var Mv=()=>En.set(xp,"");function kg(){try{let r=JSON.parse(En.get(xp,"")||"null");return r&&Date.now()-r.at<14*864e5?r:null}catch{return null}}function Og(){let r=kg();if(r){if(hs(r.mode),P.len=r.len,P.place(r.x,r.z,r.yaw),Object.assign(_,r.P),_.rank=ki(P.len),Vn=r.tod,dn=P.yaw,Ic.set(P.x-Math.sin(dn)*8,We(P.x,P.z)+5,P.z-Math.cos(dn)*8),J&&r.L){Object.assign(J,{stage:r.L.stage,name:r.L.name,fam:r.L.fam,t:r.L.t,season:r.L.season,raised:r.L.raised}),J.stage==="home"?J.mate.place(P.x-Math.sin(P.yaw)*4,P.z-Math.cos(P.yaw)*4,P.yaw):J.stage!=="mate"&&J.mate.place(ze.den.x+3,ze.den.z,0);for(let e=0;e<r.L.eggs;e++){let t=e/r.L.eggs*6.28;J.eggs.push(Gg(ze.den.x+Math.cos(t)*.5,ze.den.z+Math.sin(t)*.5))}for(let e of r.L.babies){let t=new Cr(vt,{pal:"baby",len:e,girth:.9});t.place(ze.den.x+de(-3,3),ze.den.z+de(-3,3),de(0,6)),t.kind="baby",J.babies.push(t)}}It("Welcome back","Your run was restored")}}function Sv(r){if(Mv(),Gt="over",P.alive=!1,Dr(!1),Nt(300,60,.8,"sawtooth"),pn([120,60,200]),In==="mission"&&he)return he.over=!0,setTimeout(()=>dp(r),1200);let e=+En.get("best","0");_.maxLen>e&&En.set("best",_.maxLen.toFixed(1)),ie("oT").textContent=r,ie("oS").textContent=In==="life"?`${J.raised} young raised over ${J.season} season${J.season>1?"s":""}.`:"You reached "+ga[ki(_.maxLen)][1]+"."+(_.maxLen>e?" New record!":""),ie("o1").textContent=_.eaten,ie("o2").textContent=_.maxLen.toFixed(1)+" m";let t=_.t|0;ie("o3").textContent=(t/60|0)+":"+String(t%60).padStart(2,"0"),setTimeout(()=>li("over"),1300)}var An=(r,e)=>Math.hypot(r.x-e.x,r.z-e.z);function wv(){let r=4+(J.season>1?2:0);for(let e=0;e<r;e++){let t=e/r*6.28,n=ze.den.x+Math.cos(t)*.5,i=ze.den.z+Math.sin(t)*.5,s=new De(Pg,Cg);s.scale.set(1,1.3,1),s.castShadow=!0,s.position.set(n,ze.den.y+.35,i),vt.add(s),J.eggs.push({x:n,z:i,alive:!0,kind:"egg",m:s})}J.stage="incubate",J.t=100,It(J.name+" laid "+r+" eggs","Guard the den and bring food until they hatch"),Nt(400,800,.6,"sine",.15)}function Tv(r){let e=J.mate;if(J.t-=r,J.stage==="mate"){let i={x:e.wx+Math.sin(_.t*.2)*8,z:e.wz+Math.cos(_.t*.2)*8};e.steer(r,i.x,i.z,1.5,ze.obstacles),An(P,e)<6?(J.court+=r,J.court>2.5&&(J.stage="home",It("You found "+J.name+"!","Lead your mate home to the den"),Nt(500,1e3,.8,"sine",.16),pn([30,40,30]))):J.court=Math.max(0,J.court-r)}else if(J.stage==="home"){let i=P.x-Math.sin(P.yaw)*4,s=P.z-Math.cos(P.yaw)*4,a=Math.hypot(i-e.x,s-e.z);e.steer(r,i,s,Math.min(12,a*1.6),ze.obstacles),An(e,ze.den)<7&&An(P,ze.den)<12&&(J.stage="nest",J.t=8,It("Home at last",J.name+" is settling into the den"))}else{let i=_.t*.25;e.steer(r,ze.den.x+Math.cos(i)*3,ze.den.z+Math.sin(i)*3,1.2,ze.obstacles);for(let s of J.babies)s.alive&&((!s.tg||Math.random()<r*.3)&&(s.tg={x:e.x+de(-6,6),z:e.z+de(-6,6)}),s.steer(r,s.tg.x,s.tg.z,An(s,e)>9?4:1.6,ze.obstacles),s.len=Math.min(4,s.len+r*.008));if(J.fam=Math.max(0,J.fam-r*(.45+J.babies.filter(s=>s.alive).length*.12)),An(P,ze.den)<7&&_.carry>0&&(J.fam=Math.min(100,J.fam+_.carry*22),It("You fed your family",_.carry+" meal"+(_.carry>1?"s":"")+" brought home"),_.carry=0,Nt(600,900,.3),pn(30)),J.stage==="nest"&&J.t<0&&wv(),J.stage==="incubate"){J.fam>0?J.t-=0:J.t+=r;for(let s of J.eggs)s.alive&&(s.m.rotation.z=J.t<10?Math.sin(_.t*18+s.x)*.25:0);if(J.t<0){let s=J.eggs.filter(a=>a.alive);J.eggs.forEach(a=>vt.remove(a.m)),J.eggs=[];for(let a of s){let o=new Cr(vt,{pal:"baby",len:1.2,girth:.9});o.place(a.x,a.z,de(0,6)),o.kind="baby",J.babies.push(o),fp(a.x,ze.den.y+.4,a.z,.5)}s.length?(J.stage="raise",J.t=150,It(s.length+" babies hatched!","Protect them from foxes and eagles"),Nt(500,1200,1,"sine",.16),pn([40,40,40,40,100])):(J.stage="nest",J.t=25,It("No eggs survived",J.name+" will lay again soon"))}}if(J.stage==="raise"){let s=J.babies.filter(a=>a.alive);s.length?J.t<0&&(J.raised+=s.length,ye.legacy=(ye.legacy||[]).concat([{mate:J.name,season:J.season,young:s.length,species:bt.name,at:Date.now()}]).slice(-40),Gn(),Ur(ar("young",s.length)),xa(40*s.length,10*s.length,"Young raised"),J.babies.forEach(a=>a.dispose()),J.babies=[],J.season++,J.stage="nest",J.t=20,It(s.length+" young grew up","They slither off to start their own lives. Season "+J.season+" begins"),Nt(330,990,1,"sine",.18)):(J.babies.forEach(a=>a.dispose()),J.babies=[],J.stage="nest",J.t=25,It("Your young were lost",J.name+" will lay again soon"))}J.fam<=0&&Math.random()<r*.02&&It("Your family is starving","Eat prey, then return to the den")}let t=null;J.stage==="mate"?t=e:(J.stage==="home"||_.carry>0||J.fam<35)&&(t=ze.den),Mi.visible=!!t&&(t!==ze.den||An(P,ze.den)>8),t&&(Mi.position.set(t.x,(t.y??We(t.x,t.z))+28,t.z),Mi.material.color.setHex(t===e?16743096:16761963));let n={mate:"Find a mate (pink beam)",home:"Lead "+J.name+" home to the den",nest:J.name+" is preparing a nest",incubate:"Guard the eggs \xB7 hatch in "+Math.max(0,J.t|0)+"s",raise:"Raise your young \xB7 grown in "+Math.max(0,J.t|0)+"s"}[J.stage];ie("fObj").textContent=n,ie("fInfo").textContent=`${J.name} \xB7 ${J.eggs.filter(i=>i.alive).length} eggs \xB7 ${J.babies.filter(i=>i.alive).length} young \xB7 carrying ${_.carry}`,ie("bFam").style.width=J.fam+"%"}function Ev(r,e){Vt.shake==="0"&&(_.hitStop=0,_i=0),_.hitStop>0&&(_.hitStop-=r,r*=.06),_.t+=r,Vn=(Vn+r/300)%1,_.saveT=(_.saveT||0)+r,_.saveT>20&&(_.saveT=0,Mo());let t=P.radius(),n=0,i=0,s=oi.ShiftLeft||oi.ShiftRight||mp;(oi.KeyW||oi.ArrowUp)&&(n=1),(oi.KeyA||oi.ArrowLeft)&&(i+=1),(oi.KeyD||oi.ArrowRight)&&(i-=1),(oi.KeyS||oi.ArrowDown)&&!n&&(n=.35),i&&!n&&(n=.6);let a=Math.min(1,Math.hypot(Qt.x,Qt.y));if(a>.12){let g=Math.sin(dn),m=Math.cos(dn),b=g*Qt.y-m*Qt.x,x=m*Qt.y+g*Qt.x,v=Math.atan2(b,x)-P.yaw;v=Math.atan2(Math.sin(v),Math.cos(v)),i=Math.max(-1,Math.min(1,v*3.2)),n=(a<.55?a*.55:a)*Math.max(.3,Math.cos(v)*.5+.5)}if(Vt.ctrl==="point"&&yi){let g=yi.x-P.x,m=yi.z-P.z,b=Math.hypot(g,m),x=Math.atan2(g,m)-P.yaw;x=Math.atan2(Math.sin(x),Math.cos(x)),b>t*2.5?(i=Math.max(-1,Math.min(1,x*3.2)),n=Math.min(1,b/7)*Math.max(.3,Math.cos(x)*.5+.5)):ba===null&&(yi=null)}yo.visible=!!yi,yi&&(yo.position.set(yi.x,Math.max(We(yi.x,yi.z),xn)+.06,yi.z),yo.scale.setScalar(1+Math.sin(_.t*6)*.12)),Cv(r,n),(_.holding||_.holdSnake)&&(n*=.2),_.hide&&(n>.2?_.hide=!1:n=0);let o=We(P.x,P.z)<xn-.15;_.swim=o,_.burst>0&&n>0?s=!0:s&&_.sta>2&&n>0?_.sta-=26*(1-.12*ye.up.sta)*r:(s=!1,_.sta=Math.min(100,_.sta+14*r*(_.heat>78+bt.heat?.5:1))),Lc&&_.cd<=0&&_.sta>8&&(_.strikeT=.42+(_.heat<35?.1:0),_.cd=.9,_.sta-=8,_.hitThis=!1,_.coiledStrike=P.coil>.5,Ng(),pn(15)),Lc=!1,_.cd-=r;let l=(5+Math.sqrt(P.len)*.9)*(s?1.75:1)*(o?.65*bt.swim:bt.spd)*(1+.06*ye.up.spd)*_.mul;if(P.yaw+=i*{l:2.4,n:3.3,h:4.4}[Vt.sens]*r*Math.min(1,.55+P.spd/5),_.lungeOn=!1,_.strikeT>0){_.strikeT-=r;let g=_.heat<35?.1:0,m=.42+g-_.strikeT-g*0;m<.12+g?(P.lunge=-.45*Math.min(1,m/(.12+g)),P.spd*=.8,n=0):m<.28+g?(_.lungeOn=!0,P.lunge=-.45+1.45*Math.sin((m-.12-g)/.16*Math.PI/2),P.spd=Math.max(P.spd,l*(_.coiledStrike?3.2:2.6))):P.lunge=Math.max(0,1-(m-.28-g)/.14),_.strikeT<=0&&!_.hitThis&&(_.cd+=.35,un("Missed"))}else P.lunge=0;if(P.move(r,n*l,ze.obstacles),_.idle=P.spd<.15&&!o?(_.idle||0)+r:0,P.coilT=!o&&_.strikeT<=0&&(_.idle>2.5||_.hide)?1:0,P.mode=o?"swim":P.spd<1.8?"creep":_.region===1?"sidewind":We(P.x+Math.sin(P.yaw),P.z+Math.cos(P.yaw))-We(P.x,P.z)>.55?"climb":"slither",_.food-=r*(1+P.len*.03+(s?1.4:0))*(1-.1*ye.up.met)*hp().drain,_.food<=0?(_.food=0,_.hp-=r*6):_.food>40&&(_.hp=Math.min(100,_.hp+r*3)),_.inv-=r,_.hp<=0)return Sv(_.food<=0?"You starved":_.water<=0?"You died of thirst":_.heat<12?"You froze":_.heat>92+bt.heat?"You overheated":"You were killed");let c=ki(P.len),h=P.x+Math.sin(P.yaw)*t,u=P.z+Math.cos(P.yaw)*t;for(let g of yn.list){if(g.dead||!g.g.visible||g.held>0)continue;let m=Math.hypot(g.x-h,g.z-u);if(g.S.kind==="prey"){if(g.y>1.2)continue;m<t*1.5+g.S.size*.6+(_.lungeOn?t*(1.8+.35*ye.up.ven)*(_.ambush>0?2.2:1)*(_.coiledStrike?1.5:1):0)&&(_.lungeOn&&(c>=g.S.min||g.k==="deer"&&_.constrict>0&&c>=1)&&(_.hitThis=!0,_.hitStop=.07,_i=1,_.coiledStrike&&(_.ambushHit=!0)),c>=g.S.min||g.k==="deer"&&_.constrict>0&&c>=1?xg(g):g.warn||(g.warn=1,It("Too big to swallow","Grow to "+ga[g.S.min][1]+" to hunt "+g.S.label)))}else if(_.lungeOn&&m<t*3*(_.coiledStrike?1.5:1)+1.2&&g.y<(g.S.air?3.5:9)&&!g.hitCd){_.hitThis=!0,_.hitStop=.09,_i=1.4;let b=bt.ven*(_.constrict>0?2:1)+(ye.up.ven>=3?1:0);for(let x=0;x<b&&!g.dead;x++)yn.hit(g);_.constrict=0,_.ambush=0,g.hitCd=1,setTimeout(()=>g.hitCd=0,600),Nt(200,120,.2,"square",.1),pn([20,20,40]),g.dead?(he&&he.on("kill",g.k),Ur(ar(["kill","kill_"+g.k])),xa(15,5,"Predator defeated"),It("The "+g.S.label+" is gone",c>=3?"And it made a fine meal":"It won't be back for a while"),c>=3&&(_.food=Math.min(100,_.food+40),P.len+=1)):It("You struck the "+g.S.label,"It retreats")}}_.threat=yn.list.find(g=>g.S.kind==="pred"&&!g.dead&&(g.st==="hunt"||g.st==="dive")&&g.tg&&g.tg.kind==="player"&&Math.hypot(g.x-P.x,g.z-P.z)<22)||null,Iv(r);let d=J?[...J.eggs,...J.babies]:he&&he.eggs?he.eggs:[];if(yn.update(r,e,{px:P.x,pz:P.z,rank:c,player:P,targets:d,exposed:!!_.basking&&!_.hide,shedding:!!_.shed,hidden:_.hide||bt.id==="anaconda"&&_.swim,noise:(vn?.4:1)*(_.hide||bt.id==="anaconda"&&_.swim?.15:P.coil>.5?.28:P.spd<.2?.3:P.spd<1.8?.45:s?1.35:1)*(Math.sin(Vn*Math.PI*2-Math.PI/2)<0?.75:1)*(_.region===1?1:.88),onCall(g,m){if(!hr)return;let b=m.x-Ut.position.x,x=m.z-Ut.position.z,v=Math.hypot(b,x)||1;hr.call(g,Math.hypot(m.x-P.x,m.z-P.z),(-b*Math.cos(dn)+x*Math.sin(dn))/v)},onTelegraph(g){this.onCall(g.k,g),g.tg&&g.tg.kind==="player"&&(un("Dodge or strike!"),Pc("dodge","Watch for the red !","A predator is about to bite: strike it first or slither out of reach"))},take(g,m){if(Vt.offdie==="0"){It("You chased the "+m.S.label+" away","Offspring cannot die (settings)");return}g.alive=!1,J&&J.lost++,g.kind==="egg"?(vt.remove(g.m),It("A "+m.S.label+" stole an egg!","Strike predators to drive them off")):(g.dispose(),It("A "+m.S.label+" took one of your young!","Stay close to protect them")),Nt(400,150,.6,"sawtooth",.1),pn([100,50,100])},hurt(g,m){_.inv>0||(_.inv=1.2,_.holdSnake&&(_.holdSnake.held=0,_.holdSnake.aw=1.3,_.holdSnake=null),_.holding&&(_.holding.held=0,_.holding.aw=1.3,_.holding=null,un("You dropped your prey")),_.hp-=g*hp().dmg/bt.hp,_.hide=!1,he&&he.on("hurt"),xv(),It("Attacked by a "+m.S.label+"!","Strike back with Space or the Strike button"),Nt(220,90,.3,"sawtooth",.12),pn([80,40,80]))}}),_.holding){let g=_.holding,m=P.radius();g.held-=r,g.x=P.x+Math.sin(P.yaw)*m*1.7,g.z=P.z+Math.cos(P.yaw)*m*1.7,g.dir+=Math.sin(_.t*25)*.25,P.gape=1,P.coilT=.6,g.held<=0&&(_.holding=null,g.held=0,g.swallowNow=!0,xg(g),g.swallowNow=!1)}if(fa-=r,fa<0&&(pa>0?(pa=0,fa=240+Math.random()*240):(pa=.6+Math.random()*.4,fa=50+Math.random()*70,ur("Rain is coming","It will cool you down. Frogs love it"))),Ni+=(pa-Ni)*Math.min(1,r*.15),ze.rain=Ni,hr){if(_.wT=(_.wT||0)-r,_.wT<0){_.wT=.5;let g=0;for(let[m,b]of[[9,0],[-9,0],[0,9],[0,-9],[0,0]])We(P.x+m,P.z+b)<.2&&(g+=.2);_.wNear=g}hr.update(r,{tod:Vn,biome:Math.max(0,_.region),speed:_.hide?0:P.spd,surface:_.swim?"water":_.region===1?"sand":"grass",water:_.wNear||0,rain:Ni,height:We(P.x,P.z)})}if(vn&&Pv(),J)Tv(r);else if(he){if(Dv(r))return}else Mi.visible=!1;P.len>_.maxLen&&(_.maxLen=P.len,_.maxLen>Di("maxLen")+.5&&Ur(ar("maxLen",+_.maxLen.toFixed(1),!0)));let p=ki(P.len);p>_.rank&&(_.rank=p,It("You evolved: "+ga[p][1],p===2?"Deer are now on the menu":p>=4?"Foxes now fear you":"Bigger, faster, hungrier"),Nt(330,990,.9,"sine",.18),pn([40,40,40,40,120])),Cc>0&&(Cc-=r,Cc<=0&&ie("msg").classList.remove("on")),ie("rank").textContent=ga[_.rank][1],ie("len").textContent="Length "+P.len.toFixed(1)+" m \xB7 "+_.eaten+" prey",ie("bF").style.width=_.food+"%",ie("bS").style.width=_.sta+"%",ie("bH").style.width=Math.max(0,_.hp)+"%",ie("bT").style.width=_.heat+"%",ie("bT").style.background=_.heat<35?"#5aa8ff":_.heat>78+bt.heat?"#ff6a3c":"#f2c14e",ie("bW").style.width=_.water+"%",kv.classList.toggle("calm",_.food>65&&_.sta>65&&_.hp>90&&_.water>55&&_.heat>35&&_.heat<78+bt.heat&&!_.shed);let f=(Vn*24+6)%24;ie("clock").textContent=String(f|0).padStart(2,"0")+":"+String(f%1*60|0).padStart(2,"0"),Ug.classList.toggle("cd",_.cd>0)}function xg(r){if(r.S.size>=.5&&!r.swallowNow){if(r.held>0)return;r.held=.8+r.S.size*.7,_.holding=r,un("Constricting\u2026"),pn([30,30,30,30,30]);return}r.S.food>=20&&(_.digest=Math.max(_.digest,r.k==="deer"?25:6)),P.swallow(r.S.size/(P.radius()*2.5)),P.len+=r.S.grow*bt.grow,_.food=Math.min(100,_.food+r.S.food),_.eaten++,_.hp=Math.min(100,_.hp+5),J&&J.stage!=="mate"&&J.stage!=="home"&&(_.carry=Math.min(3,_.carry+1),_.carry===1&&It("Meal for the family","Bring it back to the den")),fp(r.x,We(r.x,r.z)+.5,r.z,r.k==="deer"?1.6:1),Nt(500,180,.18,"square",.08),setTimeout(()=>Nt(260,520,.15),90),pn(r.k==="deer"?[40,30,80]:30);let e=_.t;_.combo=e-_.lastEat<4?_.combo+1:1,_.lastEat=e;let t=Math.max(1,Math.round(r.S.food/5))+(_.combo-1);xa(t,1),_.combo>=2&&un("Combo \xD7"+_.combo,!0),he&&he.on("eat",r.k),_.ambushHit&&(he&&he.on("ambush"),un("Ambush!",!0),_.ambushHit=!1),Ur(ar(["eat","eat_"+r.k])),r.warn=0,yn.spawn(r,P.x,P.z)}var vo=[];for(let r=0;r<24;r++){let e=new De(new Xe(.25,10,8),new ln({color:16747082,transparent:!0,opacity:.8,depthTest:!1,blending:ta}));e.visible=!1,e.renderOrder=5,vt.add(e),vo.push(e)}var Sc=[],Av=()=>{for(let r of ze.canopy)if(Math.abs(r.x-P.x)<r.r&&Math.hypot(r.x-P.x,r.z-P.z)<r.r)return!0;for(let r of ze.acacia||[])if(Math.hypot(r.x-P.x,r.z-P.z)<r.r)return!0;return!1};function Rv(){if(!(Vt.sound!=="1"||!wt))try{let r=wt.currentTime,e=wt.createBuffer(1,wt.sampleRate*.9,wt.sampleRate),t=e.getChannelData(0);for(let a=0;a<t.length;a++)t[a]=(Math.random()*2-1)*(Math.sin(a/wt.sampleRate*2*Math.PI*55)>0?1:.15)*(1-a/t.length);let n=wt.createBufferSource(),i=wt.createBiquadFilter(),s=wt.createGain();i.type="bandpass",i.frequency.value=4200,s.gain.value=.2,n.buffer=e,n.connect(i).connect(s).connect(wt.destination),n.start(r)}catch{}}function vg(r){let e=0;for(let t of yn.list)t.S.kind==="pred"&&!t.dead&&An(t,P)<r&&(t.st=t.S.air?"climb":"flee",t.t=7,t.wind=0,e++);return e}function Cv(r,e){let t=P.radius(),n=oa(P.x,P.z),i=md[n],s=Math.sin(Vn*Math.PI*2-Math.PI/2),a=s>0&&Av();_.rT-=r,_.rT<0&&(_.rT=1,n!==_.region&&(_.region>=0&&ur(i.name,i.sub),_.region=n,ie("region").textContent=i.name));let o=44+s*24+i.temp*(s>0?1:-.7)-Ni*10;if(a&&(o-=14),_.swim&&(o-=16),s>.15&&!a&&P.spd<.4&&(o+=12),_.heat+=(Math.max(0,Math.min(100,o))-_.heat)*r*.035,_.mul=1,_.heat<35&&(_.mul*=.6+.4*Math.max(0,_.heat/35)),_.heat<12&&(_.hp-=2*r),_.heat>92+bt.heat&&(_.hp-=3*r),_.water-=hp().drain*r*(.32+(n===1&&s>0?.3:0)+(_.heat>70?.15:0)),We(P.x,P.z)<.25&&P.spd<3&&(_.water<99&&Math.random()<r*2&&un("Drinking"),_.water=Math.min(100,_.water+22*r)),_.water<=0&&(_.water=0,_.hp-=2.5*r),!_.shed&&P.len>=_.nextShed&&(_.shed=1,P.cloud=1,ur("Your skin is clouding over","Time to shed: rub against a rock")),_.shed){_.mul*=.85;let h=!1;for(let u of ze.obstacles)if(u.r>=.8&&Math.abs(u.x-P.x)<u.r+t+1&&Math.hypot(u.x-P.x,u.z-P.z)<u.r+t+.8){h=!0;break}if(h&&P.spd>.5&&(_.rub+=r,Math.random()<r*3&&un("Rubbing\u2026")),_.rub>2.5){let u=P.shedCopy();Sc.push({m:u,t:40}),_.shed=0,_.rub=0,P.cloud=0,_.nextShed=P.len+3+P.len*.15,_.hp=100,_.fresh=45,ur("You shed your skin!","Fully healed and 12% faster for 45 s"),he&&he.on("shed"),xa(25,5),Ur(ar("shed")),Nt(400,1200,.7,"sine",.15),pn([30,30,60])}}_.fresh>0&&(_.fresh-=r,_.mul*=1.12);for(let h=Sc.length-1;h>=0;h--){let u=Sc[h];u.t-=r,u.m.material.opacity=Math.min(.55,u.t/10),u.t<=0&&(vt.remove(u.m),u.m.geometry.dispose(),Sc.splice(h,1))}_.digest>0&&(_.digest-=r,_.mul*=.75),_.senseCd-=r,Uc&&_.senseCd<=0&&(_.sense=5*(bt.sense||1),_.senseCd=8,P.tongueT=1,Nt(1800,2400,.15,"sine",.05),un("Sensing\u2026")),Uc=!1,_.sense-=r;{let h=0;if(_.sense>0)for(let u of yn.list){if(h>=vo.length)break;if(u.dead||u.S.kind!=="prey"||An(u,P)>45)continue;let d=vo[h++];d.visible=!0,d.position.set(u.x,(u.g.position.y||We(u.x,u.z))+1.2+Math.sin(_.t*4+h)*.15,u.z),d.material.color.setHex(ki(P.len)>=u.S.min?16747082:10132122)}for(;h<vo.length;h++)vo[h].visible=!1}{let h=null,u=45;if(_.sense>0&&bt.id==="cobra")for(let d of Nr){if(d.gone)continue;let p=An(d,P);p<u&&(u=p,h=d)}if(_.sense>0)for(let d of yn.list){if(d.dead||d.S.kind!=="prey"||ki(P.len)<d.S.min)continue;let p=An(d,P);p<u&&(u=p,h=d)}_g.forEach((d,p)=>{if(d.visible=!!h,!h)return;let f=(p+1)/(_g.length+1),g=P.x+(h.x-P.x)*f,m=P.z+(h.z-P.z)*f,b=Math.sin(_.t*5-p*.6);d.position.set(g+Math.sin(p*1.7)*.4,Math.max(We(g,m),xn)+.25,m+Math.cos(p*1.3)*.4),d.scale.setScalar(.6+Math.max(0,b)*.7),d.material.opacity=.25+Math.max(0,b)*.6}),ie("thermal").hidden=!(_.sense>0&&bt.sense)}if(Nc&&(_.hide=!_.hide,_.hide&&un("Hidden")),Nc=!1,_.abilCd-=r,_.abilT-=r,_.constrict-=r,_.burst-=r,_.ambush-=r,kc&&_.abilCd<=0){let h=bt.ability;_.abilCd=h.cd,_.abilT=2.5,h.id==="constrict"&&(_.constrict=3.5,un("Ready to constrict")),h.id==="rattle"&&(vg(14)&&he&&he.on("ability"),Rv(),un("Rattle!")),h.id==="hood"&&(vg(18)&&he&&he.on("ability"),Ng(),un("Hood display!")),h.id==="burst"&&(_.burst=4,un("Burst!")),h.id==="ambush"&&(_.ambush=5,un(_.swim?"Ambush ready":"Ambush ready: best from water")),pn(25)}kc=!1,P.hood=bt.ability.id==="hood"&&_.abilT>0?Math.min(1,P.hood+r*4):bt.ability.id==="rattle"&&_.abilT>1?1:Math.max(0,P.hood-r*3),P.rise=bt.ability.id==="hood"&&_.abilT>0?Math.min(1,P.rise+r*4):Math.max(0,P.rise-r*3),vt.fog.density=(_.shed?.011:.0052)+Ni*.006;let l=[];_.heat<35?l.push(["c","Cold: bask in the sun"]):_.heat>78+bt.heat&&l.push(["h","Too hot: find shade or water"]),_.basking=s>.15&&!a&&P.spd<.4,_.heat<35&&Pc("cold","You are cold","Snakes are cold-blooded: lie still in a sunny spot to warm up"),_.water<30&&Pc("thirst","You are thirsty","Rest in shallow water at a lake or stream to drink"),s<-.1&&Pc("night","Night has fallen","It is colder now, but prey find it harder to spot you"),_.water<25&&l.push(["w","Thirsty: drink at shallow water"]),_.shed&&l.push(["s","Shedding: rub against a rock"]),_.digest>0&&l.push(["d","Digesting"]),_.hide&&l.push(["g","Hidden"]),_.fresh>0&&l.push(["g","Fresh skin"]),_.sense>0&&l.push(["g","Sensing prey"]),_.basking&&_.heat<70&&l.push(["h","Basking: eagles can spot you"]);let c=l.map(([h,u])=>`<span class="chip ${h}">${u}</span>`).join("");c!==_.chips&&(ie("chips").innerHTML=c,_.chips=c),ie("senseB").classList.toggle("cd",_.senseCd>0),ie("abilB").classList.toggle("cd",_.abilCd>0),ie("hideB").classList.toggle("on",_.hide)}var vn=null,rp=matchMedia("(pointer:coarse)").matches;function Pc(r,e,t){ye.tips=ye.tips||{},!(ye.tips[r]||vn)&&(ye.tips[r]=1,Gn(),ur(e,t))}var da=[{t:()=>rp?"Drag on the left side of the screen to slither":"Use W A S D or the arrow keys to slither",ok:()=>Math.hypot(P.x-vn.x,P.z-vn.z)>6},{t:()=>(rp?"Tap SENSE":"Press Q")+" to flick your tongue and smell nearby prey",ok:()=>_.sense>0,enter:()=>{let r=yn.list.find(t=>t.k==="mouse"),e=Jt(1,12,.7,P,11,8);r&&e&&(r.x=e[0],r.z=e[1],r.dead=!1,r.aw=0,r.held=0,r.g.visible=!0)}},{t:()=>"Follow the glowing scent trail. When you are close, "+(rp?"tap STRIKE":"press Space"),ok:()=>_.eaten>=1},{t:()=>"Now stay completely still for a few seconds: you will coil up, ready to ambush",ok:()=>P.coil>.7}];function Fg(){hs("survival"),vn={step:0,x:P.x,z:P.z},ie("tut").hidden=!1,zg(),It("Your first hunt","Follow the steps at the bottom of the screen")}function zg(){let r=da[vn.step];ie("tutT").textContent=r.t(),ie("tutN").textContent="Step "+(vn.step+1)+" of "+da.length,ie("tutGo").hidden=!0}function Pv(){if(vn.done)return;if(da[vn.step].ok()){if(Nt(660,990,.25,"sine",.12),pn(20),vn.step++,vn.step>=da.length){vn.done=!0,ye.tut=1,ye.coins+=30,Gn(),ie("tutT").textContent="You are ready! Missions, family life and four regions await.",ie("tutN").textContent="Tutorial complete \xB7 +30 coins",ie("tutGo").hidden=!1,It("Well hunted","Open the menu any time with the pause button");return}da[vn.step].enter&&da[vn.step].enter(),zg()}}var Nr=[];for(let r=0;r<4;r++){let e=new Cr(vt,{pal:"ratsnake",len:2+Math.random()*1.4,girth:.72,head:"mamba"});e.kind="ratsnake",e.aw=0,e.held=0,e.gone=!0,e.respawn=0,Nr.push(e)}function up(r){let e=Jt(1,12,.8,P,75,22);if(!e){r.gone=!0,r.respawn=5;return}r.place(e[0],e[1],de(0,6)),r.gone=!1,r.aw=0,r.held=0,r.wt=null}function Iv(r){let e=P.radius(),t=P.x+Math.sin(P.yaw)*e,n=P.z+Math.cos(P.yaw)*e,i=_.hide?.15:P.coil>.5?.28:P.spd<.2?.3:P.spd<1.8?.45:1;for(let s of Nr){if(s.gone){s.respawn-=r,s.respawn<0&&up(s);continue}let a=An(s,P);if(a>140){up(s);continue}if(s.held>0)continue;let o=9*1.6*i;if(a<o?s.aw=Math.min(1.3,s.aw+r*(1.8-a/o)*1.3):s.aw=Math.max(0,s.aw-r*.3),s.aw>=1?s.steer(r,s.x+(s.x-P.x)/(a||1)*10,s.z+(s.z-P.z)/(a||1)*10,4.6,ze.obstacles):((!s.wt||An(s,s.wt)<1.5||Math.random()<r*.08)&&(s.wt={x:s.x+de(-9,9),z:s.z+de(-9,9)}),s.steer(r,s.wt.x,s.wt.z,1.3,ze.obstacles)),s.mode=s.aw>=1?"slither":"creep",_.lungeOn&&!_.holdSnake&&Math.hypot(s.x-t,s.z-n)<e*3*(_.coiledStrike?1.5:1)+.9){if(bt.id!=="cobra"){s.warned||(s.warned=1,It("Not on your menu","Only king cobras hunt other snakes"));continue}s.held=1.3,_.holdSnake=s,_.hitThis=!0,_.hitStop=.07,_i=1,un("Got it! Hold on\u2026"),pn([30,30,30,30])}}if(_.holdSnake){let s=_.holdSnake;s.held-=r,s.place(t+Math.sin(P.yaw)*e*.8,n+Math.cos(P.yaw)*e*.8,P.yaw+Math.PI+Math.sin(_.t*18)*.5),P.gape=1,s.held<=0&&(_.holdSnake=null,s.held=0,s.gone=!0,s.respawn=45,s.mesh.visible=s.head.visible=!1,P.swallow(1),P.len+=.9*bt.grow,_.food=Math.min(100,_.food+30),_.eaten++,_.digest=Math.max(_.digest,10),_.hp=Math.min(100,_.hp+8),fp(s.x,We(s.x,s.z)+.4,s.z,1.2),Nt(420,160,.3,"square",.08),pn([40,30,60]),xa(10,3),un("Snake eater!",!0),he&&he.on("eat","ratsnake"),Ur(ar(["eat","eat_ratsnake"])))}}function un(r,e=!1){let t=document.createElement("div");t.className="pop"+(e?" c":""),t.textContent=r,ie("pops").append(t),setTimeout(()=>t.remove(),1100)}function ur(r,e){let t=document.createElement("div");t.className="toast";let n=document.createElement("b");n.textContent=r,t.append(n,e),ie("toasts").append(t),setTimeout(()=>t.remove(),3800)}function xa(r,e,t){_.xp+=r,_.coins+=e,ye.coins+=e;let n=tp(r);un("+"+r+" XP"),n&&(ur("Level "+n+"!",Bg(n)),Nt(440,1320,.8,"sine",.16),pn([30,30,30,30,90]))}function Bg(){let r=np.filter(e=>e.id!=="python"&&e.need()&&!ye.seen?.[e.id]);return ye.seen=ye.seen||{},r.forEach(e=>ye.seen[e.id]=1),Gn(),r.length?"New skin unlocked: "+r.map(e=>e.name).join(", "):"Keep hunting to unlock more"}function Ur(r){for(let e of r.ach)ur("Achievement: "+e.name,e.desc+" \xB7 +"+e.coins+" coins"),Nt(660,1320,.5,"sine",.14);for(let e of r.daily)ur("Daily challenge done",e.text+" \xB7 claim "+e.coins+" coins in the menu")}var Hg={lake:"Mirror Lake",meadow:"Sunny Meadow",pines:"Whispering Pines",boulder:"Lone Boulder",peak:"Eagle Peak"},On={};{let r=ze.den,e=(c,h,u)=>{for(let d=0;d<400;d++){let p=Math.random()*6.283,f=h+Math.random()*(u-h),g=r.x+Math.cos(p)*f,m=r.z+Math.sin(p)*f;if(Math.abs(g)>Dt*.8||Math.abs(m)>Dt*.8)continue;let b=We(g,m);if(c(g,m,b))return{x:g,z:m,y:b}}return null},t=null,n=1e9,i=null,s=-1e9;for(let c=-150;c<=150;c+=5)for(let h=-150;h<=150;h+=5){let u=r.x+c,d=r.z+h;if(Math.abs(u)>Dt*.8||Math.abs(d)>Dt*.8)continue;let p=We(u,d),f=Math.hypot(c,h);p>.3&&p<1.2&&f>30&&f<n&&We(u+6,d)<-.5&&(n=f,t={x:u,z:d,y:p}),p>s&&p<34&&f<150&&(s=p,i={x:u,z:d,y:p})}On.lake=t||e((c,h,u)=>u>.2&&u<1.5,30,160),On.meadow=e((c,h,u)=>u>1.5&&u<8&&si(c,h)<.4&&vi(c,h)<.4,50,120),On.pines=e((c,h,u)=>u>2&&u<13&&si(c,h)>.6,40,140),On.boulder=e((c,h,u)=>u>1.5&&u<10&&vi(c,h)<.5&&Math.hypot(c-(On.meadow?.x??0),h-(On.meadow?.z??0))>40,70,150),On.peak=i;let a=rc(2),o=[];for(let c in On){let h=On[c];if(!h){delete On[c];continue}h.name=Hg[c],h.lm=1;let u=c==="boulder"?1:5;for(let d=0;d<u;d++){let p=d/u*6.283,f=c==="boulder"?0:3.4,g=h.x+Math.cos(p)*f,m=h.z+Math.sin(p)*f,b=new De(a,ze.rockMat),x=c==="boulder"?3.4:.55;b.scale.set(x,x*(c==="boulder"?.9:2.4),x),b.position.set(g,We(g,m)+x*.6,m),b.rotation.y=p,b.updateMatrix(),o.push(b.matrix.clone()),c==="boulder"&&ze.obstacles.push({x:g,z:m,r:3.2})}}let l=new Zn(a,ze.rockMat,o.length);o.forEach((c,h)=>l.setMatrixAt(h,c)),l.castShadow=l.receiveShadow=!0,vt.add(l)}var Lv=new $i(1.9,.17,10,36),yg={get x(){return P.x},get z(){return P.z},alive:!0,kind:"player"};function Gg(r,e){let t=new De(Pg,Cg);return t.scale.set(1,1.3,1),t.castShadow=!0,t.position.set(r,We(r,e)+.32,e),vt.add(t),{x:r,z:e,alive:!0,kind:"egg",m:t}}function vp(){he&&((he.rings||[]).forEach(r=>vt.remove(r)),(he.eggs||[]).forEach(r=>vt.remove(r.m)),he=null)}function Hc(r){Lr=r,In="mission",gp(),bp(),he=new vc(r);let e=r.goals[0];if(e.type==="reach"&&(he.places=e.places.filter(t=>On[t]),he.goals[0].need=he.places.length),e.type==="rings"){he.rings=[];let t=P.x,n=P.z,i=P.yaw;for(let s=0;s<e.n;s++){let a=!1;for(let l=0;l<30&&!a;l++){let c=i+(l?(Math.random()-.5)*2.4:(Math.random()-.5)*.9),h=t+Math.sin(c)*17,u=n+Math.cos(c)*17,d=We(h,u);d>.6&&d<14&&vi(h,u)<.9&&Math.abs(h)<Dt*.8&&Math.abs(u)<Dt*.8&&(t=h,n=u,i=c,a=!0)}let o=new De(Lv,new Qe({color:16762954,emissive:16751104,emissiveIntensity:.3,metalness:.4,roughness:.3}));o.position.set(t,We(t,n)+1.6,n),o.rotation.y=i,vt.add(o),he.rings.push(o)}he.ri=0}if(e.type==="defend"){let t=Jt(1.2,10,.5,ze.den,9,6)||[ze.den.x+7,ze.den.z];P.place(t[0],t[1],Math.atan2(ze.den.x-t[0],ze.den.z-t[1])),dn=P.yaw,he.eggs=[];for(let n=0;n<e.eggs;n++){let i=n/e.eggs*6.283;he.eggs.push(Gg(ze.den.x+Math.cos(i)*.55,ze.den.z+Math.sin(i)*.55))}he.eggTotal=e.eggs,he.spawnT=4}if(e.type==="survive"&&(Vn=.76,he.goals[0].need=100,he.spawnT=8),r.tod!==void 0&&(Vn=r.tod),r.heat!==void 0&&(_.heat=r.heat),r.rain?(pa=1,Ni=.8,fa=1e9):(pa=0,Ni=0,fa=200+Math.random()*200),r.startAt&&On[r.startAt]){let t=On[r.startAt],n=Jt(.6,6,.7,t,11,5)||[t.x+6,t.z];P.place(n[0],n[1],Math.atan2(t.x-n[0],t.z-n[1])),dn=P.yaw}r.shed&&(_.nextShed=P.len-.1);for(let[t,n]of r.spawnPrey||[])yn.list.filter(i=>i.k===t).slice(0,n).forEach(i=>{let s=Jt(-.3,3,1.2,P,20,7);s&&(i.x=s[0],i.z=s[1],i.dead=!1,i.g.visible=!0,i.aw=0,i.held=0)});he.eagleT=10;for(let[t,n]of r.spawn||[])yn.list.filter(i=>i.k===t).slice(0,n).forEach((i,s)=>{let a=Jt(1,14,.9,P,30,20);a&&(i.x=a[0],i.z=a[1],i.dead=!1,i.hp=i.S.hp,i.g.visible=!0,i.st="roam",i.t=0)});Gt="play",li(null),Dr(!0),ie("fam").hidden=!0,ie("mis").hidden=!1,It(r.title,r.brief)}function sp(r,e,t){let n=yn.list.filter(o=>o.k===r&&!o.dead&&o.st!=="hunt"&&o.st!=="dive");if(!n.length)return;let i=n[Math.random()*n.length|0],s=Math.random()*6.283,a=r==="eagle"?30:38;i.x=t.x+Math.cos(s)*a,i.z=t.z+Math.sin(s)*a,i.g.visible=!0,i.tg=e,r==="eagle"?(i.y=Math.max(0,We(i.x,i.z))+22,i.st="dive"):i.st="hunt"}function Dv(r){let e=he.goals[0],t=null,n=!1;e.type==="grow"&&he.set("grow",Math.min(e.need,+P.len.toFixed(1)));for(let l of he.goals)l.type==="heat"&&(l.have=Math.max(l.have,Math.min(l.need,_.heat|0)));if(he.def.eagles&&(he.eagleT-=r,he.eagleT<0&&(he.eagleT=18,sp("eagle",yg,P))),e.type==="reach"){let l=he.places[e.have];t=On[l],n=!0,t&&An(P,t)<9&&(he.on("reach"),ur("Landmark found",t.name),xa(20,5),Nt(520,1040,.4,"sine",.14))}if(e.type==="rings"){let l=he.rings[he.ri];he.rings.forEach((c,h)=>{c.visible=h>=he.ri,c.material.emissiveIntensity=h===he.ri?.9+Math.sin(_.t*6)*.3:.25,c.rotation.z=Math.sin(_.t*2+h)*.05}),l&&(t=l.position,n=!1,Math.hypot(P.x-l.position.x,P.z-l.position.z)<2.7&&(he.on("rings"),he.ri++,un("Ring "+he.ri+"/"+e.n),Nt(700+he.ri*60,1100+he.ri*60,.2,"sine",.12),pn(15)))}if(e.type==="eat"&&e.k==="ratsnake"){let l=1e9;for(let c of Nr)if(!c.gone){let h=An(c,P);h<l&&(l=h,t=c)}}else if(e.type==="eat"||e.type==="kill"||e.type==="ambush"){let l=1e9;for(let c of yn.list)if(!c.dead&&(c.k===e.k||(e.k==="any"||e.type==="ambush")&&c.S.kind==="prey"&&ki(P.len)>=c.S.min)){let h=An(c,P);h<l&&(l=h,t=c)}}if(e.type==="defend"){if(t=ze.den,n=An(P,ze.den)>10,he.set("defend",Math.min(e.sec,he.t|0)),he.spawnT-=r,he.spawnT<0){he.spawnT=Math.max(5,11-he.t/12);let l=he.eggs.filter(c=>c.alive);l.length&&sp(e.threats[Math.random()*e.threats.length|0],l[Math.random()*l.length|0],ze.den)}if(!he.eggs.some(l=>l.alive))return he.over=!0,dp("All the eggs were taken"),!0}if(e.type==="survive"){let l=Math.min(100,(Vn-.76+1)%1/.46*100);he.set("survive",l|0),he.spawnT-=r,he.spawnT<0&&(he.spawnT=16,sp("wolf",yg,P))}he.target=t,Mi.visible=!!t&&n,n&&t&&(Mi.position.set(t.x,(t.y??We(t.x,t.z))+28,t.z),Mi.material.color.setHex(16761963)),ie("mT").textContent=he.def.title;let i=he.goals.map(l=>{let c=l.type==="reach"?he.places[l.have]?"Go to "+On[he.places[l.have]].name:"All landmarks found":l.label,h=l.type==="heat"?"\xB0":l.type==="grow"?" m":l.type==="survive"?"%":l.type==="defend"?" s":"";return`<div class="g"><span>${c}</span><span>${l.have}${h} / ${l.need}${h}</span></div><div class="bar"><i style="width:${Math.min(100,l.have/l.need*100)}%"></i></div>`}).join("");i!==he.lastG&&(ie("mG").innerHTML=i,he.lastG=i);let s=he.def.limit?he.def.limit-he.t:he.t,a=l=>(Math.max(0,l)/60|0)+":"+String(Math.max(0,l)%60|0).padStart(2,"0");ie("mTime").textContent=(he.def.limit?"Time left ":"Time ")+a(s)+(he.def.par?" \xB7 \u2605 under "+a(he.def.par):"")+(he.eggs?" \xB7 eggs "+he.eggs.filter(l=>l.alive).length+"/"+he.eggTotal:"");let o=he.step(r);return o?(dp(o==="win"?null:o),!0):!1}function dp(r){Gt="over",Dr(!1),Mi.visible=!1;let e=he.def,t=n=>(n/60|0)+":"+String(n%60|0).padStart(2,"0");if(ie("r3").textContent=t(he.t),r)ie("rT").textContent="Mission failed",ie("rS").innerHTML="",ie("rM").textContent=r+". You keep the XP you earned.",ie("r1").textContent=_.xp,ie("r2").textContent=_.coins,ie("rNext").hidden=!0,ie("rRetry").textContent="Try again",ie("rL").hidden=!0,Nt(300,120,.6,"sawtooth",.1);else{let n=he.stars(he.eggs?{eggs:he.eggs.filter(d=>d.alive).length,eggTotal:he.eggTotal}:{}),i=ye.stars[e.id]||0,a=(!i?1:.35)*(1+.25*(n-1)),o=Math.round(e.xp*a),l=Math.round(e.coins*a);n>i&&(ye.stars[e.id]=n,Gn(),Ur(ar("stars",n-i))),Ur(ar("missions"));let c=sr(ye.xp);ye.coins+=l;let h=tp(o);ie("rT").textContent="Mission complete",ie("rS").innerHTML=[1,2,3].map(d=>`<span class="${d<=n?"":"off"}" style="animation-delay:${d*.25}s">\u2605</span>`).join(""),ie("rM").textContent=n===3?"Flawless. A perfect hunt.":n===2?"Great work. Replay for the third star: "+(he.eggs?"save every egg.":"finish without taking damage."):"Done! Beat "+(he.eggs?"it saving more eggs":"the par time")+" for more stars.",ie("r1").textContent="+"+(o+_.xp),ie("r2").textContent="+"+(l+_.coins),ie("rL").hidden=!h,h&&(ie("rL").textContent="Level up! You are now level "+h+". "+Bg(h));let u=or[e.index+1];ie("rNext").hidden=!u,u&&(ie("rNext").textContent="Next: "+u.title),ie("rRetry").textContent="Replay",Nt(523,1046,.5,"sine",.16),setTimeout(()=>Nt(659,1318,.6,"sine",.16),250),pn([40,40,40,40,120])}li("mres")}function Uv(r,e){let t=P.radius();P.render(e,P.alive?null:Tn.set(.45,.4,.38));for(let l of Nr){let c=!l.gone&&Math.hypot(l.x-P.x,l.z-P.z)<60;l.mesh.visible=l.head.visible=c,c&&l.render(e)}if(J){J.mate&&J.mate.render(e);for(let l of J.babies)l.alive&&l.render(e)}for(let l of pp)l.l>0&&(l.v.y-=12*r,l.m.position.addScaledVector(l.v,r),l.l-=r*1.3,l.m.scale.setScalar(Math.max(l.l,.01)),l.l<=0&&(l.m.visible=!1));Fn.id===null&&_&&_.t-Fn.t>1.5&&P.spd>.5&&(Dc*=1-Math.min(1,r*1.2),cs*=1-Math.min(1,r*1.2));let n=P.yaw+Dc;if(_&&_.threat&&Gt==="play"){let l=Math.atan2(_.threat.x-P.x,_.threat.z-P.z)-P.yaw;l=Math.atan2(Math.sin(l),Math.cos(l)),n+=l*.35}let i=n-dn;i=Math.atan2(Math.sin(i),Math.cos(i)),dn+=i*Math.min(1,r*(Gt==="start"?.3:Fn.id!==null?12:3)),Gt==="start"&&(dn+=r*.12);let s=Math.max(We(P.x,P.z),xn-.3),a=5+t*13+P.len*.1,o=2.6+t*8+P.len*.05;Tn.set(P.x-Math.sin(dn)*a*(1-cs*.25),0,P.z-Math.cos(dn)*a*(1-cs*.25)),Tn.y=Math.max(We(Tn.x,Tn.z)+1.2,s+o*(1+cs),xn+.8);{let l=P.x,c=P.z,h=s+t*2,u=ze.canopy.filter(p=>Math.abs(p.x-l)<a+4&&Math.abs(p.z-c)<a+4),d=1;for(let p=1;p<=10&&d===1;p++){let f=p/10,g=l+(Tn.x-l)*f,m=c+(Tn.z-c)*f,b=h+(Tn.y-h)*f;for(let x of u){let v=g-x.x,y=m-x.z;if(v*v+y*y<x.r*x.r&&b>x.y0-1&&b<x.y1){d=Math.max(.25,(p-1)/10);break}}}{let p=Tn.x-l,f=Tn.z-c,g=p*p+f*f||1;for(let m of ze.obstacles){if(Math.abs(m.x-l)>a+3||Math.abs(m.z-c)>a+3)continue;let b=Math.max(0,Math.min(1,((m.x-l)*p+(m.z-c)*f)/g)),x=l+p*b-m.x,v=c+f*b-m.z;b>.05&&x*x+v*v<(m.r+.35)**2&&(d=Math.min(d,Math.max(.22,b-.08)))}}d<1&&(Tn.set(l+(Tn.x-l)*d,0,c+(Tn.z-c)*d),Tn.y=Math.max(We(Tn.x,Tn.z)+.8,h+o*d))}Ic.lerp(Tn,Math.min(1,r*5)),Ut.position.copy(Ic),Vt.shake==="0"&&(_i=0),_i=Math.max(0,_i-r*4);{let l=58+Math.min(7,P.spd*.5)+_i*5;Math.abs(Ut.fov-l)>.05&&(Ut.fov+=(l-Ut.fov)*Math.min(1,r*4),Ut.updateProjectionMatrix())}if(_i>0&&(Ut.position.x+=(Math.random()-.5)*_i*.12,Ut.position.y+=(Math.random()-.5)*_i*.12),hr){let l=Gt==="play"&&Vt.sound==="1"?.9:0;hr.out.gain.value!==l&&(hr.out.gain.value=l)}{let l=0,c=0;for(let h of yn.list)if(!(h.dead||!h.g.visible)){if((h.alert||h.wind>0)&&l<wc.length&&Math.hypot(h.x-P.x,h.z-P.z)<40){let u=wc[l++];u.visible=!0,u.material.color.setHex(h.wind>0?16728112:16765562);let d=h.S.size*1.2+.5;u.scale.set(d*.6,d*.6,1),u.position.set(h.x,h.g.position.y+h.S.size*2.2+.6,h.z)}if(h.st==="dive"&&h.tg&&c<Tc.length){let u=Tc[c++];u.visible=!0,u.position.set(h.tg.x,Math.max(We(h.tg.x,h.tg.z),xn)+.05,h.tg.z),u.scale.setScalar(1+Math.sin(_?_.t*8:0)*.15)}}for(;l<wc.length;l++)wc[l].visible=!1;for(;c<Tc.length;c++)Tc[c].visible=!1}if(ma.visible=Ni>.03,ma.visible){ma.material.opacity=Ni*.45,ma.position.set(Ut.position.x,Ut.position.y-12,Ut.position.z);for(let l=0;l<_p;l++){let c=l*6,h=_o[c+1]-r*26;h<0&&(h+=30),_o[c+1]=h,_o[c+4]=h-.7}yp.attributes.position.needsUpdate=!0}if(op-=r,_&&_.swim&&P.spd>.4&&op<0){op=.28;let l=Mg.find(c=>c.l<=0);l&&(l.l=1,l.m.position.set(P.x,xn+.03,P.z),l.m.visible=!0)}for(let l of Mg)l.l>0&&(l.l-=r*.9,l.m.scale.setScalar(1+(1-l.l)*4*P.radius()*3),l.m.material.opacity=l.l*.5,l.l<=0&&(l.m.visible=!1));_c.set(P.x+Math.sin(P.yaw)*3,s+t*2+.4,P.z+Math.cos(P.yaw)*3),Ut.lookAt(_c);{let l=_c.x-Ut.position.x,c=_c.z-Ut.position.z,h=Math.hypot(l,c)||1,u=Math.atan(Math.tan(Zl.degToRad(Ut.fov/2))*Ut.aspect);ze.view={x:Ut.position.x,z:Ut.position.z,fx:l/h,fz:c/h,c:Math.cos(Math.min(Math.PI*.95,u+.7))}}ze.update(r,e,P.x,s,P.z,Vn),ze.sky.position.copy(Ut.position),Mi.material.opacity=.18+Math.sin(e*3)*.08,ap-=r,ap<=0&&Gt!=="start"&&(ap=.15,yv()),Ui?Ui.render():Si.render(vt,Ut)}var ap=0,_i=0,op=0,Ni=0,pa=0,fa=180+Math.random()*200,_g=[...Array(14)].map(()=>{let r=new De(new Xe(.12,8,6),new ln({color:16756848,transparent:!0,depthWrite:!1,blending:ta}));return r.visible=!1,vt.add(r),r}),Nv=(()=>{let r=document.createElement("canvas");r.width=r.height=64;let e=r.getContext("2d");return e.fillStyle="#fff",e.font="bold 54px sans-serif",e.textAlign="center",e.fillText("!",32,52),new Qi(r)})(),wc=[...Array(10)].map(()=>{let r=new yl(new Xa({map:Nv,depthTest:!1,transparent:!0}));return r.visible=!1,r.renderOrder=6,vt.add(r),r}),Tc=[...Array(2)].map(()=>{let r=new De(new $r(.9,1.2,32).rotateX(-Math.PI/2),new ln({color:16726831,transparent:!0,opacity:.7,depthWrite:!1}));return r.visible=!1,vt.add(r),r}),yp=new it,_p=700,_o=new Float32Array(_p*6);yp.setAttribute("position",new gt(_o,3));for(let r=0;r<_p;r++){let e=(Math.random()-.5)*60,t=Math.random()*30,n=(Math.random()-.5)*60;_o.set([e,t,n,e+.05,t-.7,n],r*6)}var ma=new Tr(yp,new Zi({color:12571878,transparent:!0,opacity:0,depthWrite:!1}));ma.frustumCulled=!1;vt.add(ma);var kv=document.querySelector(".stats"),Mg=[...Array(8)].map(()=>{let r=new De(new $r(.3,.36,28).rotateX(-Math.PI/2),new ln({color:16777215,transparent:!0,opacity:0,depthWrite:!1}));return r.visible=!1,vt.add(r),{m:r,l:0}});vt.add(yo);var Sg=()=>Math.min(devicePixelRatio,Vt.q==="h"?2:Vt.q==="m"?1.5:1),cr=1;function zc(){Si.setPixelRatio(Sg()*cr),Si.setSize(innerWidth,innerHeight,!1),Ut.aspect=innerWidth/innerHeight,Ut.updateProjectionMatrix(),Ui&&(Ui.setPixelRatio(Sg()*cr),Ui.setSize(innerWidth,innerHeight))}var Ui=null;Vt.q==="h"&&(Ui=new dc(Si),Ui.addPass(new pc(vt,Ut)),Ui.addPass(new ua(new se(innerWidth,innerHeight),.28,.55,.88)),Ui.addPass(new fc),Ui.addPass(new ha({uniforms:{tDiffuse:{value:null}},vertexShader:"varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"uniform sampler2D tDiffuse;varying vec2 vUv;void main(){vec4 c=texture2D(tDiffuse,vUv);float l=dot(c.rgb,vec3(.299,.587,.114));c.rgb=mix(vec3(l),c.rgb,1.08);c.rgb=(c.rgb-.5)*1.05+.5;c.rgb*=vec3(1.02,1.,.97);float v=smoothstep(.95,.35,length(vUv-.5));c.rgb*=mix(.78,1.,v);gl_FragColor=c;}"})));addEventListener("resize",zc);zc();var wg=new ea,lp=1/60,Ec=0,xo=0,Ac=0,lr={t:0,n:0,ms:0};function Vg(){requestAnimationFrame(Vg);let r=wg.getDelta();if(Ec+=r,Vt.fps==="30"&&Ec<1/31)return;let e=Math.min(Ec,.1);Ec=0,lp+=(Math.min(e,1/20)-lp)*.25;let t=lp,n=wg.elapsedTime,i=performance.now();Gt==="play"&&Ev(t,n),Uv(t,n);let s=performance.now()-i,a=Vt.fps==="30"?33:16.7;if(e*1e3>a*1.35?(xo+=e,Ac=0):(Ac+=e,xo=Math.max(0,xo-e*.5)),xo>2&&cr>.6&&(cr=Math.max(.6,cr-.1),xo=0,zc()),Ac>6&&cr<1&&(cr=Math.min(1,cr+.1),Ac=0,zc()),Vt.perf==="1"&&(lr.t+=e,lr.n++,lr.ms+=s,lr.t>.5)){let o=Si.info.render;ie("perf").textContent=`${(lr.n/lr.t).toFixed(0)} fps \xB7 ${(lr.ms/lr.n).toFixed(1)} ms \xB7 ${o.calls} draws \xB7 ${(o.triangles/1e3).toFixed(0)}k tris \xB7 ${cr*100|0}% res`,lr={t:0,n:0,ms:0}}}var Ov=[["shake","Camera shake",[["1","On"],["0","Off"]]],["diff","Difficulty",[["e","Relaxed"],["n","Normal"],["h","Harsh"]]],["offdie","Offspring can die",[["1","Yes"],["0","No"]]],["ctrl","Controls",[["joy","Joystick"],["point","Tap to go"]]],["sens","Steering",[["l","Smooth"],["n","Normal"],["h","Sharp"]]],["fps","Frame rate",[["60","60 fps"],["30","Battery saver"]]],["perf","Performance info",[["0","Off"],["1","On"]]],["q","Graphics",[["l","Low"],["m","Medium"],["h","High"]]],["sound","Sound",[["1","On"],["0","Off"]]],["buzz","Vibration",[["1","On"],["0","Off"]]]];ie("opts").innerHTML=Ov.map(([r,e,t])=>`<div class="row"><span>${e}</span><div class="seg">${t.map(([n,i])=>`<button data-k="${r}" data-v="${n}">${i}</button>`).join("")}</div></div>`).join("")+'<p style="font-size:13px;margin:10px 0 0">Graphics changes apply after a reload.</p>';var Wg=()=>{for(let r of document.querySelectorAll("#opts button"))r.setAttribute("aria-pressed",Vt[r.dataset.k]===r.dataset.v);ie("perf").hidden=Vt.perf!=="1"};Wg();ie("opts").addEventListener("click",r=>{let e=r.target.closest("button[data-k]");e&&(Vt[e.dataset.k]=e.dataset.v,En.set(e.dataset.k,e.dataset.v),Wg())});ie("goLife").onclick=()=>hs("life");ie("goSurv").onclick=()=>hs("survival");var jg=r=>r.first||!!ye.stars[or[r.index-1].id],Tg=()=>or.find(r=>!ye.stars[r.id]&&jg(r))||null,Eg=r=>{let e=vd[r],t=n=>`rgb(${n.join(",")})`;return`linear-gradient(90deg,${t(e.dark)},${t(e.base)} 30%,${t(e.mid)} 55%,${t(e.edge)} 70%,${t(e.base)})`},Ag="tPlay";function Wn(r=Ag){Ag=r,pg();for(let a of document.querySelectorAll(".tabs button"))a.setAttribute("aria-selected",a.dataset.t===r);for(let a of document.querySelectorAll(".tab"))a.hidden=a.id!==r;let e=sr(ye.xp),t=ep(e),n=ep(e+1);ie("hLv").textContent=e,ie("hXp").style.width=(ye.xp-t)/(n-t)*100+"%",ie("hXpT").textContent=ye.xp-t+" / "+(n-t)+" XP to level "+(e+1),ie("hCoins").textContent=ye.coins,ie("hStars").textContent=gc()+"/"+or.length*3;{let a=kg(),o=ie("resumeRun");o.hidden=!a,a&&(o.innerHTML=`Resume your run<small>${a.mode==="life"?"Snake Life":"Survival"} \xB7 ${a.len.toFixed(1)} m \xB7 saved ${new Date(a.at).toLocaleString(void 0,{weekday:"short",hour:"2-digit",minute:"2-digit"})}</small>`,o.onclick=Og)}{let a=ye.legacy||[];ie("legacy").textContent=a.length?`Your legacy: ${a.reduce((o,l)=>o+l.young,0)} young raised over ${a.length} season${a.length>1?"s":""}, last with ${a[a.length-1].mate}.`:""}let i=Tg(),s=ie("cont");s.innerHTML=i?`Continue: ${i.title}<small>Chapter ${i.chapter+1} \xB7 ${mo[i.chapter].name} \xB7 mission ${i.index+1} of ${or.length}</small>`:"All missions complete<small>Replay any mission for three stars</small>",s.onclick=()=>i?Mp(i):Wn("tMis"),ye.tut||(s.innerHTML="Start here: your first hunt<small>A one-minute guided tutorial</small>",s.onclick=Fg),ie("skipTut").hidden=!!ye.tut;{let a=bo(ye.species);ie("spLine").innerHTML=`Playing as <b>${a.name}</b> \xB7 skill: ${a.ability.name} \xB7 <a href="#" id="chSp" style="color:#f2d38a">change snake</a>`,ie("chSp").onclick=o=>{o.preventDefault(),Wn("tSkin")}}if(r==="tPlay"){let a=po(),o=24-new Date().getHours();ie("dReset").textContent="new in "+o+" h",ie("daily").innerHTML=a.map(c=>`<div class="item ${c.claimed?"done":""}"><span>${c.text} <small>\xB7 ${c.coins} coins</small></span>${c.claimed?"<small>Claimed</small>":c.have>=c.n?`<button class="sm" data-claim="${c.id}">Claim</button>`:`<small>${c.have}/${c.n}</small>`}<div class="bar"><i style="width:${c.have/c.n*100}%"></i></div></div>`).join("");let l=mg();ie("nextA").innerHTML=l?`<div class="item"><span><b>${l.name}</b> <small>\xB7 ${l.desc} \xB7 ${l.coins} coins</small></span><small>${Math.min(l.have,l.n)}/${l.n}</small><div class="bar"><i style="width:${Math.min(100,l.have/l.n*100)}%"></i></div></div>`:"<p>Every achievement unlocked. Legendary.</p>"}if(r==="tMis"&&(ie("tMis").innerHTML=mo.map((a,o)=>`<div class="chap"><h3>${o+1}. ${a.name} <small>${a.missions.reduce((l,c)=>l+(ye.stars[c.id]||0),0)}/${a.missions.length*3} \u2605</small></h3><p style="margin:0 0 8px;font-size:13px;opacity:.75">${a.blurb}</p><div class="mgrid">${a.missions.map(l=>{let c=yc(l.id),h=ye.stars[c.id]||0,u=jg(c);return`<button class="mc ${Tg()===c?"next":""}" data-m="${c.id}" ${u?"":"disabled"}><b>${c.index+1}. ${c.title}</b><span class="st">${"\u2605".repeat(h)}${"\u2606".repeat(3-h)}</span><br><small>${u?c.goals[0].label:"Locked: finish the previous mission"}</small></button>`}).join("")}</div></div>`).join("")),r==="tUp"&&(ie("tUp").innerHTML=`<p style="font-size:13px;opacity:.8;margin:0 0 6px">Spend coins from missions, challenges and achievements. You have <b>${ye.coins}</b> coins.</p>`+ug.map(a=>{let o=ye.up[a.id],l=bc(o);return`<div class="item"><span><b>${a.name}</b><br><small>${a.desc}</small></span>${o>=xc?"<small>Maxed</small>":`<button class="sm" data-up="${a.id}" ${ye.coins<l?"disabled":""}>${l} coins</button>`}<div class="pips">${[...Array(xc)].map((c,h)=>`<i class="${h<o?"on":""}"></i>`).join("")}</div></div>`}).join("")),r==="tSkin"){let a=sr(ye.xp),o=bo(ye.species).id,l=(c,h)=>`<div class="sb"><span>${c}</span><div class="bar"><i style="width:${Math.min(100,h*100)}%"></i></div></div>`;ie("tSkin").innerHTML='<div class="sps">'+go.map(c=>{let h=a>=c.lvl;return`<button class="spc ${o===c.id?"on":""}" data-sp="${c.id}" ${h?"":"disabled"}><i style="background:${Eg(c.pal)}"></i><b>${c.name}</b> <small><em>${c.sci}</em></small><p>${c.fact}</p>
        ${l("Speed",c.spd/1.3)}${l("Swimming",c.swim/1.8)}${l("Toughness",c.hp/1.6)}${l("Venom",c.ven/3)}
        <small><b>Skill: ${c.ability.name}.</b> ${c.ability.desc}</small><br><small>Native to: ${md[c.home].name}</small>
        <span class="tag">${h?o===c.id?"Selected":"Tap to play as":"Unlocks at level "+c.lvl}</span></button>`}).join("")+'</div><h3>Colour morph <small>applies to any species</small></h3><div class="skins">'+[{id:"python",name:"Natural",how:""},...np.slice(1)].map(c=>{let h=c.id==="python"||c.need();return`<button class="sk ${(ye.skin||"python")===c.id?"on":""}" data-skin="${c.id}" ${h?"":"disabled"}><i style="background:${Eg(c.id==="python"?bo(ye.species).pal:c.id)}"></i>${c.name}<br><small>${(ye.skin||"python")===c.id?"On":h?"Tap to use":c.how}</small></button>`}).join("")+"</div>"}r==="tAch"&&(ie("tAch").innerHTML=`<p style="font-size:13px;opacity:.8;margin:0 0 6px">${Object.keys(ye.ach).length} of ${fo.length} unlocked</p>`+fo.map(a=>{let o=Math.min(a.n,Math.floor(Di(a.stat))),l=!!ye.ach[a.id];return`<div class="item ${l?"done":""}"><span><b>${a.name}</b> <small>\xB7 ${a.desc}</small></span><small>${l?"Unlocked":o+"/"+a.n}</small><div class="bar"><i style="width:${o/a.n*100}%"></i></div></div>`}).join(""))}function Mp(r){ie("bCh").textContent="Chapter "+(r.chapter+1)+" \xB7 "+mo[r.chapter].name+" \xB7 mission "+(r.index+1),ie("bT").textContent=r.title,ie("bB").textContent=r.brief,ie("bG").innerHTML=r.goals.map(n=>`<div>\u25C6 ${n.label}${n.n&&n.type!=="grow"?" ("+n.n+")":""}${n.type==="reach"?": "+n.places.map(i=>Hg[i]).join(", "):""}${r.limit?" within "+(r.limit/60|0)+":"+String(r.limit%60).padStart(2,"0"):""}</div>`).join("");let e=r.goals[0].type==="defend";ie("bS2").textContent="\u2605 "+(e?"Save at least half the eggs":r.par?"Finish in under "+(r.par/60|0)+":"+String(r.par%60).padStart(2,"0"):"Finish the mission"),ie("bS3").textContent="\u2605 "+(e?"Save every egg":"Take no damage");let t=ye.stars[r.id]||0;ie("bR").textContent=(t?"Best: "+"\u2605".repeat(t)+" \xB7 replay reward ":"Reward ")+"up to "+Math.round(r.xp*(t?.35:1)*1.5)+" XP and "+Math.round(r.coins*(t?.35:1)*1.5)+" coins",ie("bGo").onclick=()=>Hc(r),li("brief")}document.querySelector(".tabs").addEventListener("click",r=>{let e=r.target.closest("button[data-t]");e&&Wn(e.dataset.t)});ie("start").addEventListener("click",r=>{let e=r.target.closest("[data-m]");if(e)return Mp(yc(e.dataset.m));let t=r.target.closest("[data-up]");if(t)return dg(t.dataset.up)&&Nt(520,880,.25,"sine",.14),Wn("tUp");let n=r.target.closest("[data-skin]");if(n)return ye.skin=n.dataset.skin,Gn(),Wn("tSkin");let i=r.target.closest("[data-sp]");if(i)return ye.species=i.dataset.sp,Gn(),Wn("tSkin");let s=r.target.closest("[data-claim]");if(s)return fg(s.dataset.claim)&&(gp(),Nt(660,1320,.4,"sine",.14)),Wn("tPlay")});ie("skipTutA").onclick=r=>{r.preventDefault(),ye.tut=1,Gn(),Wn("tPlay")};ie("tutGo").onclick=()=>{ie("tut").hidden=!0,vn=null,Gt="start",Dr(!1),li("start"),Wn("tMis")};ie("bBack").onclick=()=>{li("start"),Wn("tMis")};ie("rNext").onclick=()=>{let r=or[Lr.index+1];r?Mp(r):(li("start"),Wn("tMis"))};ie("rRetry").onclick=()=>Hc(Lr);ie("rBoard").onclick=()=>{vp(),Gt="start",li("start"),Wn("tMis")};Wn("tPlay");ie("again").onclick=()=>hs(In);ie("restart").onclick=()=>In==="mission"?Hc(Lr):hs(In);ie("resume").onclick=Bc;ie("pauseB").onclick=Bc;ie("menuB").onclick=ie("menuB2").onclick=()=>{Mo(),vp(),Gt="start",Dr(!1),li("start"),Wn()};var cp=+En.get("best","0");cp&&(ie("bestT").textContent="Your record: "+cp+" m ("+ga[ki(cp)][1]+")");{let r=ie("fsB"),e=document,t=e.documentElement,n=ie("fsI"),i=()=>!!(e.fullscreenElement||e.webkitFullscreenElement);(matchMedia("(display-mode: standalone)").matches||navigator.standalone)&&(r.hidden=!0);let s=()=>n.setAttribute("d",i()?"M9 4v5H4M15 4v5h5M9 20v-5H4M15 20v-5h5":"M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5");e.addEventListener("fullscreenchange",s),e.addEventListener("webkitfullscreenchange",s);let a=()=>It("Full screen not supported here","On iPhone: tap Share, then Add to Home Screen");r.onclick=()=>{try{if(i())return(e.exitFullscreen||e.webkitExitFullscreen).call(e);let o=t.requestFullscreen||t.webkitRequestFullscreen;if(!o)return a();let l=o.call(t,{navigationUI:"hide"});l&&l.catch&&l.catch(a)}catch{a()}}}In="survival";bp();requestAnimationFrame(Vg);{let r={nature:"assets/nature.glb",deer:"assets/Deer.glb",stag:"assets/Stag.glb",fox:"assets/Fox.glb",wolf:"assets/Wolf.glb"},e={nature:2240108,deer:181416,stag:192332,fox:200684,wolf:203112},t=Object.values(e).reduce((l,c)=>l+c),n={},i={},s=ie("loadT"),a=()=>{let l=Object.values(n).reduce((c,h)=>c+h,0);s.textContent="Loading 3D models\u2026 "+Math.min(100,Math.round(l/t*100))+"%"},o=new oc;o.setMeshoptDecoder(ag),a(),Promise.all(Object.entries(r).map(([l,c])=>o.loadAsync(c,h=>{n[l]=h.loaded,a()}).then(h=>{i[l]=h,n[l]=e[l],a()}).catch(h=>{console.warn("model failed",l,h),i[l]=null}))).then(()=>{try{i.nature&&ze.loadNature(i.nature),yn.useModels(i),s.textContent="Animals and nature models by Quaternius (CC0)"}catch(l){console.error(l),s.textContent="Using built-in models"}window.__models=i})}window.__sim={ratSnakes:Nr,startTutorial:Fg,get TUT(){return vn},missionIds:or.map(r=>r.id),R:Si,scene:vt,saveRun:Mo,resumeRun:Og,setTod:r=>{Vn=r},get state(){return Gt},startMission:r=>Hc(yc(r)),start:r=>hs(r),get M(){return he},get P(){return _},get L(){return J},get player(){return P},fauna:yn,W:ze};
