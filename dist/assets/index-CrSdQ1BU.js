(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const r of i)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function t(i){const r={};return i.integrity&&(r.integrity=i.integrity),i.referrerPolicy&&(r.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?r.credentials="include":i.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(i){if(i.ep)return;i.ep=!0;const r=t(i);fetch(i.href,r)}})();/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const ic="172",jd=0,Pc=1,$d=2,xh=1,Mh=2,di=3,ei=0,vn=1,zn=2,_i=0,Ns=1,Bi=2,Lc=3,Ic=4,Zd=5,Zi=100,Jd=101,Qd=102,ef=103,tf=104,nf=200,sf=201,rf=202,af=203,el=204,tl=205,of=206,lf=207,cf=208,uf=209,hf=210,df=211,ff=212,pf=213,mf=214,nl=0,il=1,sl=2,Gs=3,rl=4,al=5,ol=6,ll=7,yh=0,gf=1,_f=2,ki=0,Sh=1,bh=2,Th=3,sc=4,vf=5,Eh=6,wh=7,Dc="attached",xf="detached",Ah=300,Vs=301,Hs=302,Ga=303,cl=304,Za=306,zi=1e3,Ni=1001,Va=1002,zt=1003,Rh=1004,Ar=1005,bn=1006,Pa=1007,Hn=1008,xi=1009,Ch=1010,Ph=1011,Or=1012,rc=1013,ts=1014,Wn=1015,Qn=1016,ac=1017,oc=1018,Ws=1020,Lh=35902,Ih=1021,Dh=1022,Dn=1023,Uh=1024,Nh=1025,Fs=1026,Xs=1027,lc=1028,cc=1029,Fh=1030,uc=1031,hc=1033,La=33776,Ia=33777,Da=33778,Ua=33779,ul=35840,hl=35841,dl=35842,fl=35843,pl=36196,ml=37492,gl=37496,_l=37808,vl=37809,xl=37810,Ml=37811,yl=37812,Sl=37813,bl=37814,Tl=37815,El=37816,wl=37817,Al=37818,Rl=37819,Cl=37820,Pl=37821,Na=36492,Ll=36494,Il=36495,Oh=36283,Dl=36284,Ul=36285,Nl=36286,Br=2300,kr=2301,co=2302,Uc=2400,Nc=2401,Fc=2402,Mf=2500,yf=0,Bh=1,Fl=2,Sf=3200,bf=3201,kh=0,Tf=1,Di="",kt="srgb",xn="srgb-linear",Ha="linear",Ct="srgb",as=7680,Oc=519,Ef=512,wf=513,Af=514,zh=515,Rf=516,Cf=517,Pf=518,Lf=519,Ol=35044,Bc="300 es",mi=2e3,Wa=2001;class nr{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;const n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;const i=this._listeners[e];if(i!==void 0){const r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const n=this._listeners[e.type];if(n!==void 0){e.target=this;const i=n.slice(0);for(let r=0,a=i.length;r<a;r++)i[r].call(this,e);e.target=null}}}const ln=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let kc=1234567;const Lr=Math.PI/180,Ys=180/Math.PI;function Xn(){const s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(ln[s&255]+ln[s>>8&255]+ln[s>>16&255]+ln[s>>24&255]+"-"+ln[e&255]+ln[e>>8&255]+"-"+ln[e>>16&15|64]+ln[e>>24&255]+"-"+ln[t&63|128]+ln[t>>8&255]+"-"+ln[t>>16&255]+ln[t>>24&255]+ln[n&255]+ln[n>>8&255]+ln[n>>16&255]+ln[n>>24&255]).toLowerCase()}function gt(s,e,t){return Math.max(e,Math.min(t,s))}function dc(s,e){return(s%e+e)%e}function If(s,e,t,n,i){return n+(s-e)*(i-n)/(t-e)}function Df(s,e,t){return s!==e?(t-s)/(e-s):0}function Ir(s,e,t){return(1-t)*s+t*e}function Uf(s,e,t,n){return Ir(s,e,1-Math.exp(-t*n))}function Nf(s,e=1){return e-Math.abs(dc(s,e*2)-e)}function Ff(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*(3-2*s))}function Of(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*s*(s*(s*6-15)+10))}function Bf(s,e){return s+Math.floor(Math.random()*(e-s+1))}function kf(s,e){return s+Math.random()*(e-s)}function zf(s){return s*(.5-Math.random())}function Gf(s){s!==void 0&&(kc=s);let e=kc+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Vf(s){return s*Lr}function Hf(s){return s*Ys}function Wf(s){return(s&s-1)===0&&s!==0}function Xf(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function Yf(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function qf(s,e,t,n,i){const r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+n)/2),h=a((e+n)/2),d=r((e-n)/2),f=a((e-n)/2),p=r((n-e)/2),g=a((n-e)/2);switch(i){case"XYX":s.set(o*h,l*d,l*f,o*c);break;case"YZY":s.set(l*f,o*h,l*d,o*c);break;case"ZXZ":s.set(l*d,l*f,o*h,o*c);break;case"XZX":s.set(o*h,l*g,l*p,o*c);break;case"YXY":s.set(l*p,o*h,l*g,o*c);break;case"ZYZ":s.set(l*g,l*p,o*h,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function Gn(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function Pt(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}const Ae={DEG2RAD:Lr,RAD2DEG:Ys,generateUUID:Xn,clamp:gt,euclideanModulo:dc,mapLinear:If,inverseLerp:Df,lerp:Ir,damp:Uf,pingpong:Nf,smoothstep:Ff,smootherstep:Of,randInt:Bf,randFloat:kf,randFloatSpread:zf,seededRandom:Gf,degToRad:Vf,radToDeg:Hf,isPowerOfTwo:Wf,ceilPowerOfTwo:Xf,floorPowerOfTwo:Yf,setQuaternionFromProperEuler:qf,normalize:Pt,denormalize:Gn};class Ke{constructor(e=0,t=0){Ke.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=gt(this.x,e.x,t.x),this.y=gt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=gt(this.x,e,t),this.y=gt(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(gt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(gt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),i=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*i+e.x,this.y=r*i+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class ut{constructor(e,t,n,i,r,a,o,l,c){ut.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,a,o,l,c)}set(e,t,n,i,r,a,o,l,c){const h=this.elements;return h[0]=e,h[1]=i,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,i=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],d=n[7],f=n[2],p=n[5],g=n[8],x=i[0],m=i[3],u=i[6],_=i[1],M=i[4],v=i[7],A=i[2],P=i[5],C=i[8];return r[0]=a*x+o*_+l*A,r[3]=a*m+o*M+l*P,r[6]=a*u+o*v+l*C,r[1]=c*x+h*_+d*A,r[4]=c*m+h*M+d*P,r[7]=c*u+h*v+d*C,r[2]=f*x+p*_+g*A,r[5]=f*m+p*M+g*P,r[8]=f*u+p*v+g*C,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-n*r*h+n*o*l+i*r*c-i*a*l}invert(){const e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],d=h*a-o*c,f=o*l-h*r,p=c*r-a*l,g=t*d+n*f+i*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const x=1/g;return e[0]=d*x,e[1]=(i*c-h*n)*x,e[2]=(o*n-i*a)*x,e[3]=f*x,e[4]=(h*t-i*l)*x,e[5]=(i*r-o*t)*x,e[6]=p*x,e[7]=(n*l-c*t)*x,e[8]=(a*t-n*r)*x,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,r,a,o){const l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-i*c,i*l,-i*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(uo.makeScale(e,t)),this}rotate(e){return this.premultiply(uo.makeRotation(-e)),this}translate(e,t){return this.premultiply(uo.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const uo=new ut;function Gh(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function zr(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Kf(){const s=zr("canvas");return s.style.display="block",s}const zc={};function Cs(s){s in zc||(zc[s]=!0,console.warn(s))}function jf(s,e,t){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}function $f(s){const e=s.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function Zf(s){const e=s.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const Gc=new ut().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Vc=new ut().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Jf(){const s={enabled:!0,workingColorSpace:xn,spaces:{},convert:function(i,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Ct&&(i.r=vi(i.r),i.g=vi(i.g),i.b=vi(i.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Ct&&(i.r=Os(i.r),i.g=Os(i.g),i.b=Os(i.b))),i},fromWorkingColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},toWorkingColorSpace:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Di?Ha:this.spaces[i].transfer},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,a){return i.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[xn]:{primaries:e,whitePoint:n,transfer:Ha,toXYZ:Gc,fromXYZ:Vc,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:kt},outputColorSpaceConfig:{drawingBufferColorSpace:kt}},[kt]:{primaries:e,whitePoint:n,transfer:Ct,toXYZ:Gc,fromXYZ:Vc,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:kt}}}),s}const xt=Jf();function vi(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Os(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}let os;class Qf{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{os===void 0&&(os=zr("canvas")),os.width=e.width,os.height=e.height;const n=os.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=os}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=zr("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const i=n.getImageData(0,0,e.width,e.height),r=i.data;for(let a=0;a<r.length;a++)r[a]=vi(r[a]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(vi(t[n]/255)*255):t[n]=vi(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let ep=0;class Vh{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:ep++}),this.uuid=Xn(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?r.push(ho(i[a].image)):r.push(ho(i[a]))}else r=ho(i);n.url=r}return t||(e.images[this.uuid]=n),n}}function ho(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Qf.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let tp=0;class jt extends nr{constructor(e=jt.DEFAULT_IMAGE,t=jt.DEFAULT_MAPPING,n=Ni,i=Ni,r=bn,a=Hn,o=Dn,l=xi,c=jt.DEFAULT_ANISOTROPY,h=Di){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:tp++}),this.uuid=Xn(),this.name="",this.source=new Vh(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Ke(0,0),this.repeat=new Ke(1,1),this.center=new Ke(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ut,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Ah)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case zi:e.x=e.x-Math.floor(e.x);break;case Ni:e.x=e.x<0?0:1;break;case Va:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case zi:e.y=e.y-Math.floor(e.y);break;case Ni:e.y=e.y<0?0:1;break;case Va:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}jt.DEFAULT_IMAGE=null;jt.DEFAULT_MAPPING=Ah;jt.DEFAULT_ANISOTROPY=1;class yt{constructor(e=0,t=0,n=0,i=1){yt.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,i=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*i+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*i+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*i+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*i+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,r;const l=e.elements,c=l[0],h=l[4],d=l[8],f=l[1],p=l[5],g=l[9],x=l[2],m=l[6],u=l[10];if(Math.abs(h-f)<.01&&Math.abs(d-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(d+x)<.1&&Math.abs(g+m)<.1&&Math.abs(c+p+u-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const M=(c+1)/2,v=(p+1)/2,A=(u+1)/2,P=(h+f)/4,C=(d+x)/4,D=(g+m)/4;return M>v&&M>A?M<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(M),i=P/n,r=C/n):v>A?v<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(v),n=P/i,r=D/i):A<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(A),n=C/r,i=D/r),this.set(n,i,r,t),this}let _=Math.sqrt((m-g)*(m-g)+(d-x)*(d-x)+(f-h)*(f-h));return Math.abs(_)<.001&&(_=1),this.x=(m-g)/_,this.y=(d-x)/_,this.z=(f-h)/_,this.w=Math.acos((c+p+u-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=gt(this.x,e.x,t.x),this.y=gt(this.y,e.y,t.y),this.z=gt(this.z,e.z,t.z),this.w=gt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=gt(this.x,e,t),this.y=gt(this.y,e,t),this.z=gt(this.z,e,t),this.w=gt(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(gt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class np extends nr{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new yt(0,0,e,t),this.scissorTest=!1,this.viewport=new yt(0,0,e,t);const i={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:bn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const r=new jt(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];const a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,i=e.textures.length;n<i;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0,this.textures[n].renderTarget=this;const t=Object.assign({},e.texture.image);return this.texture.source=new Vh(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Un extends np{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class Hh extends jt{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=zt,this.minFilter=zt,this.wrapR=Ni,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class ip extends jt{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=zt,this.minFilter=zt,this.wrapR=Ni,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class ti{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,r,a,o){let l=n[i+0],c=n[i+1],h=n[i+2],d=n[i+3];const f=r[a+0],p=r[a+1],g=r[a+2],x=r[a+3];if(o===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=d;return}if(o===1){e[t+0]=f,e[t+1]=p,e[t+2]=g,e[t+3]=x;return}if(d!==x||l!==f||c!==p||h!==g){let m=1-o;const u=l*f+c*p+h*g+d*x,_=u>=0?1:-1,M=1-u*u;if(M>Number.EPSILON){const A=Math.sqrt(M),P=Math.atan2(A,u*_);m=Math.sin(m*P)/A,o=Math.sin(o*P)/A}const v=o*_;if(l=l*m+f*v,c=c*m+p*v,h=h*m+g*v,d=d*m+x*v,m===1-o){const A=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=A,c*=A,h*=A,d*=A}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,i,r,a){const o=n[i],l=n[i+1],c=n[i+2],h=n[i+3],d=r[a],f=r[a+1],p=r[a+2],g=r[a+3];return e[t]=o*g+h*d+l*p-c*f,e[t+1]=l*g+h*f+c*d-o*p,e[t+2]=c*g+h*p+o*f-l*d,e[t+3]=h*g-o*d-l*f-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,i=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(i/2),d=o(r/2),f=l(n/2),p=l(i/2),g=l(r/2);switch(a){case"XYZ":this._x=f*h*d+c*p*g,this._y=c*p*d-f*h*g,this._z=c*h*g+f*p*d,this._w=c*h*d-f*p*g;break;case"YXZ":this._x=f*h*d+c*p*g,this._y=c*p*d-f*h*g,this._z=c*h*g-f*p*d,this._w=c*h*d+f*p*g;break;case"ZXY":this._x=f*h*d-c*p*g,this._y=c*p*d+f*h*g,this._z=c*h*g+f*p*d,this._w=c*h*d-f*p*g;break;case"ZYX":this._x=f*h*d-c*p*g,this._y=c*p*d+f*h*g,this._z=c*h*g-f*p*d,this._w=c*h*d+f*p*g;break;case"YZX":this._x=f*h*d+c*p*g,this._y=c*p*d+f*h*g,this._z=c*h*g-f*p*d,this._w=c*h*d-f*p*g;break;case"XZY":this._x=f*h*d-c*p*g,this._y=c*p*d-f*h*g,this._z=c*h*g+f*p*d,this._w=c*h*d+f*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],i=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],d=t[10],f=n+o+d;if(f>0){const p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(h-l)*p,this._y=(r-c)*p,this._z=(a-i)*p}else if(n>o&&n>d){const p=2*Math.sqrt(1+n-o-d);this._w=(h-l)/p,this._x=.25*p,this._y=(i+a)/p,this._z=(r+c)/p}else if(o>d){const p=2*Math.sqrt(1+o-n-d);this._w=(r-c)/p,this._x=(i+a)/p,this._y=.25*p,this._z=(l+h)/p}else{const p=2*Math.sqrt(1+d-n-o);this._w=(a-i)/p,this._x=(r+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(gt(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,i=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+a*o+i*c-r*l,this._y=i*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-i*o,this._w=a*h-n*o-i*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const n=this._x,i=this._y,r=this._z,a=this._w;let o=a*e._w+n*e._x+i*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=i,this._z=r,this;const l=1-o*o;if(l<=Number.EPSILON){const p=1-t;return this._w=p*a+t*this._w,this._x=p*n+t*this._x,this._y=p*i+t*this._y,this._z=p*r+t*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,o),d=Math.sin((1-t)*h)/c,f=Math.sin(t*h)/c;return this._w=a*d+this._w*f,this._x=n*d+this._x*f,this._y=i*d+this._y*f,this._z=r*d+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class I{constructor(e=0,t=0,n=0){I.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Hc.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Hc.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*i,this.y=r[1]*t+r[4]*n+r[7]*i,this.z=r[2]*t+r[5]*n+r[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,i=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*i+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*i+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*i+r[14])*a,this}applyQuaternion(e){const t=this.x,n=this.y,i=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*i-o*n),h=2*(o*t-r*i),d=2*(r*n-a*t);return this.x=t+l*c+a*d-o*h,this.y=n+l*h+o*c-r*d,this.z=i+l*d+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i,this.y=r[1]*t+r[5]*n+r[9]*i,this.z=r[2]*t+r[6]*n+r[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=gt(this.x,e.x,t.x),this.y=gt(this.y,e.y,t.y),this.z=gt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=gt(this.x,e,t),this.y=gt(this.y,e,t),this.z=gt(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(gt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,i=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=i*l-r*o,this.y=r*a-n*l,this.z=n*o-i*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return fo.copy(this).projectOnVector(e),this.sub(fo)}reflect(e){return this.sub(fo.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(gt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const fo=new I,Hc=new ti;class ii{constructor(e=new I(1/0,1/0,1/0),t=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(On.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(On.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=On.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,On):On.fromBufferAttribute(r,a),On.applyMatrix4(e.matrixWorld),this.expandByPoint(On);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Yr.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Yr.copy(n.boundingBox)),Yr.applyMatrix4(e.matrixWorld),this.union(Yr)}const i=e.children;for(let r=0,a=i.length;r<a;r++)this.expandByObject(i[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,On),On.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(dr),qr.subVectors(this.max,dr),ls.subVectors(e.a,dr),cs.subVectors(e.b,dr),us.subVectors(e.c,dr),Ti.subVectors(cs,ls),Ei.subVectors(us,cs),Gi.subVectors(ls,us);let t=[0,-Ti.z,Ti.y,0,-Ei.z,Ei.y,0,-Gi.z,Gi.y,Ti.z,0,-Ti.x,Ei.z,0,-Ei.x,Gi.z,0,-Gi.x,-Ti.y,Ti.x,0,-Ei.y,Ei.x,0,-Gi.y,Gi.x,0];return!po(t,ls,cs,us,qr)||(t=[1,0,0,0,1,0,0,0,1],!po(t,ls,cs,us,qr))?!1:(Kr.crossVectors(Ti,Ei),t=[Kr.x,Kr.y,Kr.z],po(t,ls,cs,us,qr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,On).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(On).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ai[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ai[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ai[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ai[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ai[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ai[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ai[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ai[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ai),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const ai=[new I,new I,new I,new I,new I,new I,new I,new I],On=new I,Yr=new ii,ls=new I,cs=new I,us=new I,Ti=new I,Ei=new I,Gi=new I,dr=new I,qr=new I,Kr=new I,Vi=new I;function po(s,e,t,n,i){for(let r=0,a=s.length-3;r<=a;r+=3){Vi.fromArray(s,r);const o=i.x*Math.abs(Vi.x)+i.y*Math.abs(Vi.y)+i.z*Math.abs(Vi.z),l=e.dot(Vi),c=t.dot(Vi),h=n.dot(Vi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}const sp=new ii,fr=new I,mo=new I;class si{constructor(e=new I,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):sp.setFromPoints(e).getCenter(n);let i=0;for(let r=0,a=e.length;r<a;r++)i=Math.max(i,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;fr.subVectors(e,this.center);const t=fr.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(fr,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(mo.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(fr.copy(e.center).add(mo)),this.expandByPoint(fr.copy(e.center).sub(mo))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const oi=new I,go=new I,jr=new I,wi=new I,_o=new I,$r=new I,vo=new I;class Hr{constructor(e=new I,t=new I(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,oi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=oi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(oi.copy(this.origin).addScaledVector(this.direction,t),oi.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){go.copy(e).add(t).multiplyScalar(.5),jr.copy(t).sub(e).normalize(),wi.copy(this.origin).sub(go);const r=e.distanceTo(t)*.5,a=-this.direction.dot(jr),o=wi.dot(this.direction),l=-wi.dot(jr),c=wi.lengthSq(),h=Math.abs(1-a*a);let d,f,p,g;if(h>0)if(d=a*l-o,f=a*o-l,g=r*h,d>=0)if(f>=-g)if(f<=g){const x=1/h;d*=x,f*=x,p=d*(d+a*f+2*o)+f*(a*d+f+2*l)+c}else f=r,d=Math.max(0,-(a*f+o)),p=-d*d+f*(f+2*l)+c;else f=-r,d=Math.max(0,-(a*f+o)),p=-d*d+f*(f+2*l)+c;else f<=-g?(d=Math.max(0,-(-a*r+o)),f=d>0?-r:Math.min(Math.max(-r,-l),r),p=-d*d+f*(f+2*l)+c):f<=g?(d=0,f=Math.min(Math.max(-r,-l),r),p=f*(f+2*l)+c):(d=Math.max(0,-(a*r+o)),f=d>0?r:Math.min(Math.max(-r,-l),r),p=-d*d+f*(f+2*l)+c);else f=a>0?-r:r,d=Math.max(0,-(a*f+o)),p=-d*d+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),i&&i.copy(go).addScaledVector(jr,f),p}intersectSphere(e,t){oi.subVectors(e.center,this.origin);const n=oi.dot(this.direction),i=oi.dot(oi)-n*n,r=e.radius*e.radius;if(i>r)return null;const a=Math.sqrt(r-i),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,r,a,o,l;const c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,f=this.origin;return c>=0?(n=(e.min.x-f.x)*c,i=(e.max.x-f.x)*c):(n=(e.max.x-f.x)*c,i=(e.min.x-f.x)*c),h>=0?(r=(e.min.y-f.y)*h,a=(e.max.y-f.y)*h):(r=(e.max.y-f.y)*h,a=(e.min.y-f.y)*h),n>a||r>i||((r>n||isNaN(n))&&(n=r),(a<i||isNaN(i))&&(i=a),d>=0?(o=(e.min.z-f.z)*d,l=(e.max.z-f.z)*d):(o=(e.max.z-f.z)*d,l=(e.min.z-f.z)*d),n>l||o>i)||((o>n||n!==n)&&(n=o),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,oi)!==null}intersectTriangle(e,t,n,i,r){_o.subVectors(t,e),$r.subVectors(n,e),vo.crossVectors(_o,$r);let a=this.direction.dot(vo),o;if(a>0){if(i)return null;o=1}else if(a<0)o=-1,a=-a;else return null;wi.subVectors(this.origin,e);const l=o*this.direction.dot($r.crossVectors(wi,$r));if(l<0)return null;const c=o*this.direction.dot(_o.cross(wi));if(c<0||l+c>a)return null;const h=-o*wi.dot(vo);return h<0?null:this.at(h/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class st{constructor(e,t,n,i,r,a,o,l,c,h,d,f,p,g,x,m){st.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,a,o,l,c,h,d,f,p,g,x,m)}set(e,t,n,i,r,a,o,l,c,h,d,f,p,g,x,m){const u=this.elements;return u[0]=e,u[4]=t,u[8]=n,u[12]=i,u[1]=r,u[5]=a,u[9]=o,u[13]=l,u[2]=c,u[6]=h,u[10]=d,u[14]=f,u[3]=p,u[7]=g,u[11]=x,u[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new st().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,n=e.elements,i=1/hs.setFromMatrixColumn(e,0).length(),r=1/hs.setFromMatrixColumn(e,1).length(),a=1/hs.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,i=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){const f=a*h,p=a*d,g=o*h,x=o*d;t[0]=l*h,t[4]=-l*d,t[8]=c,t[1]=p+g*c,t[5]=f-x*c,t[9]=-o*l,t[2]=x-f*c,t[6]=g+p*c,t[10]=a*l}else if(e.order==="YXZ"){const f=l*h,p=l*d,g=c*h,x=c*d;t[0]=f+x*o,t[4]=g*o-p,t[8]=a*c,t[1]=a*d,t[5]=a*h,t[9]=-o,t[2]=p*o-g,t[6]=x+f*o,t[10]=a*l}else if(e.order==="ZXY"){const f=l*h,p=l*d,g=c*h,x=c*d;t[0]=f-x*o,t[4]=-a*d,t[8]=g+p*o,t[1]=p+g*o,t[5]=a*h,t[9]=x-f*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){const f=a*h,p=a*d,g=o*h,x=o*d;t[0]=l*h,t[4]=g*c-p,t[8]=f*c+x,t[1]=l*d,t[5]=x*c+f,t[9]=p*c-g,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){const f=a*l,p=a*c,g=o*l,x=o*c;t[0]=l*h,t[4]=x-f*d,t[8]=g*d+p,t[1]=d,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=p*d+g,t[10]=f-x*d}else if(e.order==="XZY"){const f=a*l,p=a*c,g=o*l,x=o*c;t[0]=l*h,t[4]=-d,t[8]=c*h,t[1]=f*d+x,t[5]=a*h,t[9]=p*d-g,t[2]=g*d-p,t[6]=o*h,t[10]=x*d+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(rp,e,ap)}lookAt(e,t,n){const i=this.elements;return Tn.subVectors(e,t),Tn.lengthSq()===0&&(Tn.z=1),Tn.normalize(),Ai.crossVectors(n,Tn),Ai.lengthSq()===0&&(Math.abs(n.z)===1?Tn.x+=1e-4:Tn.z+=1e-4,Tn.normalize(),Ai.crossVectors(n,Tn)),Ai.normalize(),Zr.crossVectors(Tn,Ai),i[0]=Ai.x,i[4]=Zr.x,i[8]=Tn.x,i[1]=Ai.y,i[5]=Zr.y,i[9]=Tn.y,i[2]=Ai.z,i[6]=Zr.z,i[10]=Tn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,i=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],d=n[5],f=n[9],p=n[13],g=n[2],x=n[6],m=n[10],u=n[14],_=n[3],M=n[7],v=n[11],A=n[15],P=i[0],C=i[4],D=i[8],b=i[12],y=i[1],R=i[5],w=i[9],U=i[13],N=i[2],z=i[6],G=i[10],X=i[14],k=i[3],$=i[7],Z=i[11],se=i[15];return r[0]=a*P+o*y+l*N+c*k,r[4]=a*C+o*R+l*z+c*$,r[8]=a*D+o*w+l*G+c*Z,r[12]=a*b+o*U+l*X+c*se,r[1]=h*P+d*y+f*N+p*k,r[5]=h*C+d*R+f*z+p*$,r[9]=h*D+d*w+f*G+p*Z,r[13]=h*b+d*U+f*X+p*se,r[2]=g*P+x*y+m*N+u*k,r[6]=g*C+x*R+m*z+u*$,r[10]=g*D+x*w+m*G+u*Z,r[14]=g*b+x*U+m*X+u*se,r[3]=_*P+M*y+v*N+A*k,r[7]=_*C+M*R+v*z+A*$,r[11]=_*D+M*w+v*G+A*Z,r[15]=_*b+M*U+v*X+A*se,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],i=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],d=e[6],f=e[10],p=e[14],g=e[3],x=e[7],m=e[11],u=e[15];return g*(+r*l*d-i*c*d-r*o*f+n*c*f+i*o*p-n*l*p)+x*(+t*l*p-t*c*f+r*a*f-i*a*p+i*c*h-r*l*h)+m*(+t*c*d-t*o*p-r*a*d+n*a*p+r*o*h-n*c*h)+u*(-i*o*h-t*l*d+t*o*f+i*a*d-n*a*f+n*l*h)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],d=e[9],f=e[10],p=e[11],g=e[12],x=e[13],m=e[14],u=e[15],_=d*m*c-x*f*c+x*l*p-o*m*p-d*l*u+o*f*u,M=g*f*c-h*m*c-g*l*p+a*m*p+h*l*u-a*f*u,v=h*x*c-g*d*c+g*o*p-a*x*p-h*o*u+a*d*u,A=g*d*l-h*x*l-g*o*f+a*x*f+h*o*m-a*d*m,P=t*_+n*M+i*v+r*A;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const C=1/P;return e[0]=_*C,e[1]=(x*f*r-d*m*r-x*i*p+n*m*p+d*i*u-n*f*u)*C,e[2]=(o*m*r-x*l*r+x*i*c-n*m*c-o*i*u+n*l*u)*C,e[3]=(d*l*r-o*f*r-d*i*c+n*f*c+o*i*p-n*l*p)*C,e[4]=M*C,e[5]=(h*m*r-g*f*r+g*i*p-t*m*p-h*i*u+t*f*u)*C,e[6]=(g*l*r-a*m*r-g*i*c+t*m*c+a*i*u-t*l*u)*C,e[7]=(a*f*r-h*l*r+h*i*c-t*f*c-a*i*p+t*l*p)*C,e[8]=v*C,e[9]=(g*d*r-h*x*r-g*n*p+t*x*p+h*n*u-t*d*u)*C,e[10]=(a*x*r-g*o*r+g*n*c-t*x*c-a*n*u+t*o*u)*C,e[11]=(h*o*r-a*d*r-h*n*c+t*d*c+a*n*p-t*o*p)*C,e[12]=A*C,e[13]=(h*x*i-g*d*i+g*n*f-t*x*f-h*n*m+t*d*m)*C,e[14]=(g*o*i-a*x*i-g*n*l+t*x*l+a*n*m-t*o*m)*C,e[15]=(a*d*i-h*o*i+h*n*l-t*d*l-a*n*f+t*o*f)*C,this}scale(e){const t=this.elements,n=e.x,i=e.y,r=e.z;return t[0]*=n,t[4]*=i,t[8]*=r,t[1]*=n,t[5]*=i,t[9]*=r,t[2]*=n,t[6]*=i,t[10]*=r,t[3]*=n,t[7]*=i,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),i=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-i*l,c*l+i*o,0,c*o+i*l,h*o+n,h*l-i*a,0,c*l-i*o,h*l+i*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,r,a){return this.set(1,n,r,0,e,1,a,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){const i=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,d=o+o,f=r*c,p=r*h,g=r*d,x=a*h,m=a*d,u=o*d,_=l*c,M=l*h,v=l*d,A=n.x,P=n.y,C=n.z;return i[0]=(1-(x+u))*A,i[1]=(p+v)*A,i[2]=(g-M)*A,i[3]=0,i[4]=(p-v)*P,i[5]=(1-(f+u))*P,i[6]=(m+_)*P,i[7]=0,i[8]=(g+M)*C,i[9]=(m-_)*C,i[10]=(1-(f+x))*C,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){const i=this.elements;let r=hs.set(i[0],i[1],i[2]).length();const a=hs.set(i[4],i[5],i[6]).length(),o=hs.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),e.x=i[12],e.y=i[13],e.z=i[14],Bn.copy(this);const c=1/r,h=1/a,d=1/o;return Bn.elements[0]*=c,Bn.elements[1]*=c,Bn.elements[2]*=c,Bn.elements[4]*=h,Bn.elements[5]*=h,Bn.elements[6]*=h,Bn.elements[8]*=d,Bn.elements[9]*=d,Bn.elements[10]*=d,t.setFromRotationMatrix(Bn),n.x=r,n.y=a,n.z=o,this}makePerspective(e,t,n,i,r,a,o=mi){const l=this.elements,c=2*r/(t-e),h=2*r/(n-i),d=(t+e)/(t-e),f=(n+i)/(n-i);let p,g;if(o===mi)p=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===Wa)p=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=h,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,i,r,a,o=mi){const l=this.elements,c=1/(t-e),h=1/(n-i),d=1/(a-r),f=(t+e)*c,p=(n+i)*h;let g,x;if(o===mi)g=(a+r)*d,x=-2*d;else if(o===Wa)g=r*d,x=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-f,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-p,l[2]=0,l[6]=0,l[10]=x,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}const hs=new I,Bn=new st,rp=new I(0,0,0),ap=new I(1,1,1),Ai=new I,Zr=new I,Tn=new I,Wc=new st,Xc=new ti;class ni{constructor(e=0,t=0,n=0,i=ni.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const i=e.elements,r=i[0],a=i[4],o=i[8],l=i[1],c=i[5],h=i[9],d=i[2],f=i[6],p=i[10];switch(t){case"XYZ":this._y=Math.asin(gt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-gt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(gt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-d,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-gt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(gt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-gt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Wc.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Wc,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Xc.setFromEuler(this),this.setFromQuaternion(Xc,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}ni.DEFAULT_ORDER="XYZ";class fc{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let op=0;const Yc=new I,ds=new ti,li=new st,Jr=new I,pr=new I,lp=new I,cp=new ti,qc=new I(1,0,0),Kc=new I(0,1,0),jc=new I(0,0,1),$c={type:"added"},up={type:"removed"},fs={type:"childadded",child:null},xo={type:"childremoved",child:null};class It extends nr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:op++}),this.uuid=Xn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=It.DEFAULT_UP.clone();const e=new I,t=new ni,n=new ti,i=new I(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new st},normalMatrix:{value:new ut}}),this.matrix=new st,this.matrixWorld=new st,this.matrixAutoUpdate=It.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=It.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new fc,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ds.setFromAxisAngle(e,t),this.quaternion.multiply(ds),this}rotateOnWorldAxis(e,t){return ds.setFromAxisAngle(e,t),this.quaternion.premultiply(ds),this}rotateX(e){return this.rotateOnAxis(qc,e)}rotateY(e){return this.rotateOnAxis(Kc,e)}rotateZ(e){return this.rotateOnAxis(jc,e)}translateOnAxis(e,t){return Yc.copy(e).applyQuaternion(this.quaternion),this.position.add(Yc.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(qc,e)}translateY(e){return this.translateOnAxis(Kc,e)}translateZ(e){return this.translateOnAxis(jc,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(li.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Jr.copy(e):Jr.set(e,t,n);const i=this.parent;this.updateWorldMatrix(!0,!1),pr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?li.lookAt(pr,Jr,this.up):li.lookAt(Jr,pr,this.up),this.quaternion.setFromRotationMatrix(li),i&&(li.extractRotation(i.matrixWorld),ds.setFromRotationMatrix(li),this.quaternion.premultiply(ds.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent($c),fs.child=e,this.dispatchEvent(fs),fs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(up),xo.child=e,this.dispatchEvent(xo),xo.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),li.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),li.multiply(e.parent.matrixWorld)),e.applyMatrix4(li),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent($c),fs.child=e,this.dispatchEvent(fs),fs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){const a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(pr,e,lp),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(pr,cp,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){const n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const d=l[c];r(e.shapes,d)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));i.material=o}else i.material=r(e.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];i.animations.push(r(e.animations,l))}}if(t){const o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),d=a(e.shapes),f=a(e.skeletons),p=a(e.animations),g=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),f.length>0&&(n.skeletons=f),p.length>0&&(n.animations=p),g.length>0&&(n.nodes=g)}return n.object=i,n;function a(o){const l=[];for(const c in o){const h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const i=e.children[n];this.add(i.clone())}return this}}It.DEFAULT_UP=new I(0,1,0);It.DEFAULT_MATRIX_AUTO_UPDATE=!0;It.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const kn=new I,ci=new I,Mo=new I,ui=new I,ps=new I,ms=new I,Zc=new I,yo=new I,So=new I,bo=new I,To=new yt,Eo=new yt,wo=new yt;class In{constructor(e=new I,t=new I,n=new I){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),kn.subVectors(e,t),i.cross(kn);const r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(e,t,n,i,r){kn.subVectors(i,t),ci.subVectors(n,t),Mo.subVectors(e,t);const a=kn.dot(kn),o=kn.dot(ci),l=kn.dot(Mo),c=ci.dot(ci),h=ci.dot(Mo),d=a*c-o*o;if(d===0)return r.set(0,0,0),null;const f=1/d,p=(c*l-o*h)*f,g=(a*h-o*l)*f;return r.set(1-p-g,g,p)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,ui)===null?!1:ui.x>=0&&ui.y>=0&&ui.x+ui.y<=1}static getInterpolation(e,t,n,i,r,a,o,l){return this.getBarycoord(e,t,n,i,ui)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ui.x),l.addScaledVector(a,ui.y),l.addScaledVector(o,ui.z),l)}static getInterpolatedAttribute(e,t,n,i,r,a){return To.setScalar(0),Eo.setScalar(0),wo.setScalar(0),To.fromBufferAttribute(e,t),Eo.fromBufferAttribute(e,n),wo.fromBufferAttribute(e,i),a.setScalar(0),a.addScaledVector(To,r.x),a.addScaledVector(Eo,r.y),a.addScaledVector(wo,r.z),a}static isFrontFacing(e,t,n,i){return kn.subVectors(n,t),ci.subVectors(e,t),kn.cross(ci).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return kn.subVectors(this.c,this.b),ci.subVectors(this.a,this.b),kn.cross(ci).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return In.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return In.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,r){return In.getInterpolation(e,this.a,this.b,this.c,t,n,i,r)}containsPoint(e){return In.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return In.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,i=this.b,r=this.c;let a,o;ps.subVectors(i,n),ms.subVectors(r,n),yo.subVectors(e,n);const l=ps.dot(yo),c=ms.dot(yo);if(l<=0&&c<=0)return t.copy(n);So.subVectors(e,i);const h=ps.dot(So),d=ms.dot(So);if(h>=0&&d<=h)return t.copy(i);const f=l*d-h*c;if(f<=0&&l>=0&&h<=0)return a=l/(l-h),t.copy(n).addScaledVector(ps,a);bo.subVectors(e,r);const p=ps.dot(bo),g=ms.dot(bo);if(g>=0&&p<=g)return t.copy(r);const x=p*c-l*g;if(x<=0&&c>=0&&g<=0)return o=c/(c-g),t.copy(n).addScaledVector(ms,o);const m=h*g-p*d;if(m<=0&&d-h>=0&&p-g>=0)return Zc.subVectors(r,i),o=(d-h)/(d-h+(p-g)),t.copy(i).addScaledVector(Zc,o);const u=1/(m+x+f);return a=x*u,o=f*u,t.copy(n).addScaledVector(ps,a).addScaledVector(ms,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const Wh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ri={h:0,s:0,l:0},Qr={h:0,s:0,l:0};function Ao(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}class Ee{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=kt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,xt.toWorkingColorSpace(this,t),this}setRGB(e,t,n,i=xt.workingColorSpace){return this.r=e,this.g=t,this.b=n,xt.toWorkingColorSpace(this,i),this}setHSL(e,t,n,i=xt.workingColorSpace){if(e=dc(e,1),t=gt(t,0,1),n=gt(n,0,1),t===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=Ao(a,r,e+1/3),this.g=Ao(a,r,e),this.b=Ao(a,r,e-1/3)}return xt.toWorkingColorSpace(this,i),this}setStyle(e,t=kt){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=i[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=kt){const n=Wh[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=vi(e.r),this.g=vi(e.g),this.b=vi(e.b),this}copyLinearToSRGB(e){return this.r=Os(e.r),this.g=Os(e.g),this.b=Os(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=kt){return xt.fromWorkingColorSpace(cn.copy(this),e),Math.round(gt(cn.r*255,0,255))*65536+Math.round(gt(cn.g*255,0,255))*256+Math.round(gt(cn.b*255,0,255))}getHexString(e=kt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=xt.workingColorSpace){xt.fromWorkingColorSpace(cn.copy(this),t);const n=cn.r,i=cn.g,r=cn.b,a=Math.max(n,i,r),o=Math.min(n,i,r);let l,c;const h=(o+a)/2;if(o===a)l=0,c=0;else{const d=a-o;switch(c=h<=.5?d/(a+o):d/(2-a-o),a){case n:l=(i-r)/d+(i<r?6:0);break;case i:l=(r-n)/d+2;break;case r:l=(n-i)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=xt.workingColorSpace){return xt.fromWorkingColorSpace(cn.copy(this),t),e.r=cn.r,e.g=cn.g,e.b=cn.b,e}getStyle(e=kt){xt.fromWorkingColorSpace(cn.copy(this),e);const t=cn.r,n=cn.g,i=cn.b;return e!==kt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(Ri),this.setHSL(Ri.h+e,Ri.s+t,Ri.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Ri),e.getHSL(Qr);const n=Ir(Ri.h,Qr.h,t),i=Ir(Ri.s,Qr.s,t),r=Ir(Ri.l,Qr.l,t);return this.setHSL(n,i,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,i=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*i,this.g=r[1]*t+r[4]*n+r[7]*i,this.b=r[2]*t+r[5]*n+r[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const cn=new Ee;Ee.NAMES=Wh;let hp=0;class Yn extends nr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:hp++}),this.uuid=Xn(),this.name="",this.type="Material",this.blending=Ns,this.side=ei,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=el,this.blendDst=tl,this.blendEquation=Zi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ee(0,0,0),this.blendAlpha=0,this.depthFunc=Gs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Oc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=as,this.stencilZFail=as,this.stencilZPass=as,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const i=this[t];if(i===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Ns&&(n.blending=this.blending),this.side!==ei&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==el&&(n.blendSrc=this.blendSrc),this.blendDst!==tl&&(n.blendDst=this.blendDst),this.blendEquation!==Zi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Gs&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Oc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==as&&(n.stencilFail=this.stencilFail),this.stencilZFail!==as&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==as&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){const a=[];for(const o in r){const l=r[o];delete l.metadata,a.push(l)}return a}if(t){const r=i(e.textures),a=i(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const i=t.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class At extends Yn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ee(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ni,this.combine=yh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Ht=new I,ea=new Ke;class pn{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Ol,this.updateRanges=[],this.gpuType=Wn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ea.fromBufferAttribute(this,t),ea.applyMatrix3(e),this.setXY(t,ea.x,ea.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Ht.fromBufferAttribute(this,t),Ht.applyMatrix3(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Ht.fromBufferAttribute(this,t),Ht.applyMatrix4(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Ht.fromBufferAttribute(this,t),Ht.applyNormalMatrix(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Ht.fromBufferAttribute(this,t),Ht.transformDirection(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Gn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Pt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Gn(t,this.array)),t}setX(e,t){return this.normalized&&(t=Pt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Gn(t,this.array)),t}setY(e,t){return this.normalized&&(t=Pt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Gn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Pt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Gn(t,this.array)),t}setW(e,t){return this.normalized&&(t=Pt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Pt(t,this.array),n=Pt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=Pt(t,this.array),n=Pt(n,this.array),i=Pt(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e*=this.itemSize,this.normalized&&(t=Pt(t,this.array),n=Pt(n,this.array),i=Pt(i,this.array),r=Pt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Ol&&(e.usage=this.usage),e}}class Xh extends pn{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class Yh extends pn{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class Ft extends pn{constructor(e,t,n){super(new Float32Array(e),t,n)}}let dp=0;const Rn=new st,Ro=new It,gs=new I,En=new ii,mr=new ii,Jt=new I;class sn extends nr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:dp++}),this.uuid=Xn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Gh(e)?Yh:Xh)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new ut().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Rn.makeRotationFromQuaternion(e),this.applyMatrix4(Rn),this}rotateX(e){return Rn.makeRotationX(e),this.applyMatrix4(Rn),this}rotateY(e){return Rn.makeRotationY(e),this.applyMatrix4(Rn),this}rotateZ(e){return Rn.makeRotationZ(e),this.applyMatrix4(Rn),this}translate(e,t,n){return Rn.makeTranslation(e,t,n),this.applyMatrix4(Rn),this}scale(e,t,n){return Rn.makeScale(e,t,n),this.applyMatrix4(Rn),this}lookAt(e){return Ro.lookAt(e),Ro.updateMatrix(),this.applyMatrix4(Ro.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(gs).negate(),this.translate(gs.x,gs.y,gs.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let i=0,r=e.length;i<r;i++){const a=e[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Ft(n,3))}else{const n=Math.min(e.length,t.count);for(let i=0;i<n;i++){const r=e[i];t.setXYZ(i,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ii);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){const r=t[n];En.setFromBufferAttribute(r),this.morphTargetsRelative?(Jt.addVectors(this.boundingBox.min,En.min),this.boundingBox.expandByPoint(Jt),Jt.addVectors(this.boundingBox.max,En.max),this.boundingBox.expandByPoint(Jt)):(this.boundingBox.expandByPoint(En.min),this.boundingBox.expandByPoint(En.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new si);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new I,1/0);return}if(e){const n=this.boundingSphere.center;if(En.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){const o=t[r];mr.setFromBufferAttribute(o),this.morphTargetsRelative?(Jt.addVectors(En.min,mr.min),En.expandByPoint(Jt),Jt.addVectors(En.max,mr.max),En.expandByPoint(Jt)):(En.expandByPoint(mr.min),En.expandByPoint(mr.max))}En.getCenter(n);let i=0;for(let r=0,a=e.count;r<a;r++)Jt.fromBufferAttribute(e,r),i=Math.max(i,n.distanceToSquared(Jt));if(t)for(let r=0,a=t.length;r<a;r++){const o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Jt.fromBufferAttribute(o,c),l&&(gs.fromBufferAttribute(e,c),Jt.add(gs)),i=Math.max(i,n.distanceToSquared(Jt))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,i=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new pn(new Float32Array(4*n.count),4));const a=this.getAttribute("tangent"),o=[],l=[];for(let D=0;D<n.count;D++)o[D]=new I,l[D]=new I;const c=new I,h=new I,d=new I,f=new Ke,p=new Ke,g=new Ke,x=new I,m=new I;function u(D,b,y){c.fromBufferAttribute(n,D),h.fromBufferAttribute(n,b),d.fromBufferAttribute(n,y),f.fromBufferAttribute(r,D),p.fromBufferAttribute(r,b),g.fromBufferAttribute(r,y),h.sub(c),d.sub(c),p.sub(f),g.sub(f);const R=1/(p.x*g.y-g.x*p.y);isFinite(R)&&(x.copy(h).multiplyScalar(g.y).addScaledVector(d,-p.y).multiplyScalar(R),m.copy(d).multiplyScalar(p.x).addScaledVector(h,-g.x).multiplyScalar(R),o[D].add(x),o[b].add(x),o[y].add(x),l[D].add(m),l[b].add(m),l[y].add(m))}let _=this.groups;_.length===0&&(_=[{start:0,count:e.count}]);for(let D=0,b=_.length;D<b;++D){const y=_[D],R=y.start,w=y.count;for(let U=R,N=R+w;U<N;U+=3)u(e.getX(U+0),e.getX(U+1),e.getX(U+2))}const M=new I,v=new I,A=new I,P=new I;function C(D){A.fromBufferAttribute(i,D),P.copy(A);const b=o[D];M.copy(b),M.sub(A.multiplyScalar(A.dot(b))).normalize(),v.crossVectors(P,b);const R=v.dot(l[D])<0?-1:1;a.setXYZW(D,M.x,M.y,M.z,R)}for(let D=0,b=_.length;D<b;++D){const y=_[D],R=y.start,w=y.count;for(let U=R,N=R+w;U<N;U+=3)C(e.getX(U+0)),C(e.getX(U+1)),C(e.getX(U+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new pn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,p=n.count;f<p;f++)n.setXYZ(f,0,0,0);const i=new I,r=new I,a=new I,o=new I,l=new I,c=new I,h=new I,d=new I;if(e)for(let f=0,p=e.count;f<p;f+=3){const g=e.getX(f+0),x=e.getX(f+1),m=e.getX(f+2);i.fromBufferAttribute(t,g),r.fromBufferAttribute(t,x),a.fromBufferAttribute(t,m),h.subVectors(a,r),d.subVectors(i,r),h.cross(d),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,p=t.count;f<p;f+=3)i.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),a.fromBufferAttribute(t,f+2),h.subVectors(a,r),d.subVectors(i,r),h.cross(d),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Jt.fromBufferAttribute(e,t),Jt.normalize(),e.setXYZ(t,Jt.x,Jt.y,Jt.z)}toNonIndexed(){function e(o,l){const c=o.array,h=o.itemSize,d=o.normalized,f=new c.constructor(l.length*h);let p=0,g=0;for(let x=0,m=l.length;x<m;x++){o.isInterleavedBufferAttribute?p=l[x]*o.data.stride+o.offset:p=l[x]*h;for(let u=0;u<h;u++)f[g++]=c[p++]}return new pn(f,h,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new sn,n=this.index.array,i=this.attributes;for(const o in i){const l=i[o],c=e(l,n);t.setAttribute(o,c)}const r=this.morphAttributes;for(const o in r){const l=[],c=r[o];for(let h=0,d=c.length;h<d;h++){const f=c[h],p=e(f,n);l.push(p)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const l in n){const c=n[l];e.data.attributes[l]=c.toJSON(e.data)}const i={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let d=0,f=c.length;d<f;d++){const p=c[d];h.push(p.toJSON(e.data))}h.length>0&&(i[l]=h,r=!0)}r&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone(t));const i=e.attributes;for(const c in i){const h=i[c];this.setAttribute(c,h.clone(t))}const r=e.morphAttributes;for(const c in r){const h=[],d=r[c];for(let f=0,p=d.length;f<p;f++)h.push(d[f].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let c=0,h=a.length;c<h;c++){const d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Jc=new st,Hi=new Hr,ta=new si,Qc=new I,na=new I,ia=new I,sa=new I,Co=new I,ra=new I,eu=new I,aa=new I;class de extends It{constructor(e=new sn,t=new At){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){const o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){const n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(i,e);const o=this.morphTargetInfluences;if(r&&o){ra.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const h=o[l],d=r[l];h!==0&&(Co.fromBufferAttribute(d,e),a?ra.addScaledVector(Co,h):ra.addScaledVector(Co.sub(t),h))}t.add(ra)}return t}raycast(e,t){const n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ta.copy(n.boundingSphere),ta.applyMatrix4(r),Hi.copy(e.ray).recast(e.near),!(ta.containsPoint(Hi.origin)===!1&&(Hi.intersectSphere(ta,Qc)===null||Hi.origin.distanceToSquared(Qc)>(e.far-e.near)**2))&&(Jc.copy(r).invert(),Hi.copy(e.ray).applyMatrix4(Jc),!(n.boundingBox!==null&&Hi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Hi)))}_computeIntersections(e,t,n){let i;const r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,f=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,x=f.length;g<x;g++){const m=f[g],u=a[m.materialIndex],_=Math.max(m.start,p.start),M=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));for(let v=_,A=M;v<A;v+=3){const P=o.getX(v),C=o.getX(v+1),D=o.getX(v+2);i=oa(this,u,e,n,c,h,d,P,C,D),i&&(i.faceIndex=Math.floor(v/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{const g=Math.max(0,p.start),x=Math.min(o.count,p.start+p.count);for(let m=g,u=x;m<u;m+=3){const _=o.getX(m),M=o.getX(m+1),v=o.getX(m+2);i=oa(this,a,e,n,c,h,d,_,M,v),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,x=f.length;g<x;g++){const m=f[g],u=a[m.materialIndex],_=Math.max(m.start,p.start),M=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let v=_,A=M;v<A;v+=3){const P=v,C=v+1,D=v+2;i=oa(this,u,e,n,c,h,d,P,C,D),i&&(i.faceIndex=Math.floor(v/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{const g=Math.max(0,p.start),x=Math.min(l.count,p.start+p.count);for(let m=g,u=x;m<u;m+=3){const _=m,M=m+1,v=m+2;i=oa(this,a,e,n,c,h,d,_,M,v),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}}}function fp(s,e,t,n,i,r,a,o){let l;if(e.side===vn?l=n.intersectTriangle(a,r,i,!0,o):l=n.intersectTriangle(i,r,a,e.side===ei,o),l===null)return null;aa.copy(o),aa.applyMatrix4(s.matrixWorld);const c=t.ray.origin.distanceTo(aa);return c<t.near||c>t.far?null:{distance:c,point:aa.clone(),object:s}}function oa(s,e,t,n,i,r,a,o,l,c){s.getVertexPosition(o,na),s.getVertexPosition(l,ia),s.getVertexPosition(c,sa);const h=fp(s,e,t,n,na,ia,sa,eu);if(h){const d=new I;In.getBarycoord(eu,na,ia,sa,d),i&&(h.uv=In.getInterpolatedAttribute(i,o,l,c,d,new Ke)),r&&(h.uv1=In.getInterpolatedAttribute(r,o,l,c,d,new Ke)),a&&(h.normal=In.getInterpolatedAttribute(a,o,l,c,d,new I),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const f={a:o,b:l,c,normal:new I,materialIndex:0};In.getNormal(na,ia,sa,f.normal),h.face=f,h.barycoord=d}return h}class De extends sn{constructor(e=1,t=1,n=1,i=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:r,depthSegments:a};const o=this;i=Math.floor(i),r=Math.floor(r),a=Math.floor(a);const l=[],c=[],h=[],d=[];let f=0,p=0;g("z","y","x",-1,-1,n,t,e,a,r,0),g("z","y","x",1,-1,n,t,-e,a,r,1),g("x","z","y",1,1,e,n,t,i,a,2),g("x","z","y",1,-1,e,n,-t,i,a,3),g("x","y","z",1,-1,e,t,n,i,r,4),g("x","y","z",-1,-1,e,t,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new Ft(c,3)),this.setAttribute("normal",new Ft(h,3)),this.setAttribute("uv",new Ft(d,2));function g(x,m,u,_,M,v,A,P,C,D,b){const y=v/C,R=A/D,w=v/2,U=A/2,N=P/2,z=C+1,G=D+1;let X=0,k=0;const $=new I;for(let Z=0;Z<G;Z++){const se=Z*R-U;for(let _e=0;_e<z;_e++){const Ne=_e*y-w;$[x]=Ne*_,$[m]=se*M,$[u]=N,c.push($.x,$.y,$.z),$[x]=0,$[m]=0,$[u]=P>0?1:-1,h.push($.x,$.y,$.z),d.push(_e/C),d.push(1-Z/D),X+=1}}for(let Z=0;Z<D;Z++)for(let se=0;se<C;se++){const _e=f+se+z*Z,Ne=f+se+z*(Z+1),K=f+(se+1)+z*(Z+1),ie=f+(se+1)+z*Z;l.push(_e,Ne,ie),l.push(Ne,K,ie),k+=6}o.addGroup(p,k,b),p+=k,f+=X}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new De(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function qs(s){const e={};for(const t in s){e[t]={};for(const n in s[t]){const i=s[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function _n(s){const e={};for(let t=0;t<s.length;t++){const n=qs(s[t]);for(const i in n)e[i]=n[i]}return e}function pp(s){const e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function qh(s){const e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:xt.workingColorSpace}const Ks={clone:qs,merge:_n};var mp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,gp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Kt extends Yn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=mp,this.fragmentShader=gp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=qs(e.uniforms),this.uniformsGroups=pp(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const i in this.uniforms){const a=this.uniforms[i].value;a&&a.isTexture?t.uniforms[i]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[i]={type:"m4",value:a.toArray()}:t.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}}class Kh extends It{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new st,this.projectionMatrix=new st,this.projectionMatrixInverse=new st,this.coordinateSystem=mi}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Ci=new I,tu=new Ke,nu=new Ke;class fn extends Kh{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Ys*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Lr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ys*2*Math.atan(Math.tan(Lr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Ci.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ci.x,Ci.y).multiplyScalar(-e/Ci.z),Ci.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ci.x,Ci.y).multiplyScalar(-e/Ci.z)}getViewSize(e,t){return this.getViewBounds(e,tu,nu),t.subVectors(nu,tu)}setViewOffset(e,t,n,i,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Lr*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,r=-.5*i;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*i/l,t-=a.offsetY*n/c,i*=a.width/l,n*=a.height/c}const o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const _s=-90,vs=1;class _p extends It{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new fn(_s,vs,e,t);i.layers=this.layers,this.add(i);const r=new fn(_s,vs,e,t);r.layers=this.layers,this.add(r);const a=new fn(_s,vs,e,t);a.layers=this.layers,this.add(a);const o=new fn(_s,vs,e,t);o.layers=this.layers,this.add(o);const l=new fn(_s,vs,e,t);l.layers=this.layers,this.add(l);const c=new fn(_s,vs,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,i,r,a,o,l]=t;for(const c of t)this.remove(c);if(e===mi)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Wa)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,l,c,h]=this.children,d=e.getRenderTarget(),f=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;const x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,i),e.render(t,r),e.setRenderTarget(n,1,i),e.render(t,a),e.setRenderTarget(n,2,i),e.render(t,o),e.setRenderTarget(n,3,i),e.render(t,l),e.setRenderTarget(n,4,i),e.render(t,c),n.texture.generateMipmaps=x,e.setRenderTarget(n,5,i),e.render(t,h),e.setRenderTarget(d,f,p),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class jh extends jt{constructor(e,t,n,i,r,a,o,l,c,h){e=e!==void 0?e:[],t=t!==void 0?t:Vs,super(e,t,n,i,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class vp extends Un{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new jh(i,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:bn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new De(5,5,5),r=new Kt({name:"CubemapFromEquirect",uniforms:qs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:vn,blending:_i});r.uniforms.tEquirect.value=t;const a=new de(i,r),o=t.minFilter;return t.minFilter===Hn&&(t.minFilter=bn),new _p(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,n,i){const r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,i);e.setRenderTarget(r)}}class pc{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ee(e),this.density=t}clone(){return new pc(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class xp extends It{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ni,this.environmentIntensity=1,this.environmentRotation=new ni,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class $h{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Ol,this.updateRanges=[],this.version=0,this.uuid=Xn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,r=this.stride;i<r;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Xn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Xn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const mn=new I;class Gr{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)mn.fromBufferAttribute(this,t),mn.applyMatrix4(e),this.setXYZ(t,mn.x,mn.y,mn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)mn.fromBufferAttribute(this,t),mn.applyNormalMatrix(e),this.setXYZ(t,mn.x,mn.y,mn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)mn.fromBufferAttribute(this,t),mn.transformDirection(e),this.setXYZ(t,mn.x,mn.y,mn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=Gn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Pt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=Pt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Pt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Pt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Pt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Gn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Gn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Gn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Gn(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=Pt(t,this.array),n=Pt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=Pt(t,this.array),n=Pt(n,this.array),i=Pt(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=Pt(t,this.array),n=Pt(n,this.array),i=Pt(i,this.array),r=Pt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return new pn(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new Gr(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class Zh extends Yn{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ee(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let xs;const gr=new I,Ms=new I,ys=new I,Ss=new Ke,_r=new Ke,Jh=new st,la=new I,vr=new I,ca=new I,iu=new Ke,Po=new Ke,su=new Ke;class Mp extends It{constructor(e=new Zh){if(super(),this.isSprite=!0,this.type="Sprite",xs===void 0){xs=new sn;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new $h(t,5);xs.setIndex([0,1,2,0,2,3]),xs.setAttribute("position",new Gr(n,3,0,!1)),xs.setAttribute("uv",new Gr(n,2,3,!1))}this.geometry=xs,this.material=e,this.center=new Ke(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Ms.setFromMatrixScale(this.matrixWorld),Jh.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),ys.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Ms.multiplyScalar(-ys.z);const n=this.material.rotation;let i,r;n!==0&&(r=Math.cos(n),i=Math.sin(n));const a=this.center;ua(la.set(-.5,-.5,0),ys,a,Ms,i,r),ua(vr.set(.5,-.5,0),ys,a,Ms,i,r),ua(ca.set(.5,.5,0),ys,a,Ms,i,r),iu.set(0,0),Po.set(1,0),su.set(1,1);let o=e.ray.intersectTriangle(la,vr,ca,!1,gr);if(o===null&&(ua(vr.set(-.5,.5,0),ys,a,Ms,i,r),Po.set(0,1),o=e.ray.intersectTriangle(la,ca,vr,!1,gr),o===null))return;const l=e.ray.origin.distanceTo(gr);l<e.near||l>e.far||t.push({distance:l,point:gr.clone(),uv:In.getInterpolation(gr,la,vr,ca,iu,Po,su,new Ke),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}}function ua(s,e,t,n,i,r){Ss.subVectors(s,t).addScalar(.5).multiply(n),i!==void 0?(_r.x=r*Ss.x-i*Ss.y,_r.y=i*Ss.x+r*Ss.y):_r.copy(Ss),s.copy(e),s.x+=_r.x,s.y+=_r.y,s.applyMatrix4(Jh)}const ru=new I,au=new yt,ou=new yt,yp=new I,lu=new st,ha=new I,Lo=new si,cu=new st,Io=new Hr;class Sp extends de{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Dc,this.bindMatrix=new st,this.bindMatrixInverse=new st,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const e=this.geometry;this.boundingBox===null&&(this.boundingBox=new ii),this.boundingBox.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,ha),this.boundingBox.expandByPoint(ha)}computeBoundingSphere(){const e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new si),this.boundingSphere.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,ha),this.boundingSphere.expandByPoint(ha)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){const n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Lo.copy(this.boundingSphere),Lo.applyMatrix4(i),e.ray.intersectsSphere(Lo)!==!1&&(cu.copy(i).invert(),Io.copy(e.ray).applyMatrix4(cu),!(this.boundingBox!==null&&Io.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Io)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const e=new yt,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);const r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Dc?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===xf?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){const n=this.skeleton,i=this.geometry;au.fromBufferAttribute(i.attributes.skinIndex,e),ou.fromBufferAttribute(i.attributes.skinWeight,e),ru.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){const a=ou.getComponent(r);if(a!==0){const o=au.getComponent(r);lu.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),t.addScaledVector(yp.copy(ru).applyMatrix4(lu),a)}}return t.applyMatrix4(this.bindMatrixInverse)}}class Qh extends It{constructor(){super(),this.isBone=!0,this.type="Bone"}}class ed extends jt{constructor(e=null,t=1,n=1,i,r,a,o,l,c=zt,h=zt,d,f){super(null,a,o,l,c,h,i,r,d,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const uu=new st,bp=new st;class mc{constructor(e=[],t=[]){this.uuid=Xn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){const e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new st)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){const n=new st;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){const e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let r=0,a=e.length;r<a;r++){const o=e[r]?e[r].matrixWorld:bp;uu.multiplyMatrices(o,t[r]),uu.toArray(n,r*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new mc(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);const t=new Float32Array(e*e*4);t.set(this.boneMatrices);const n=new ed(t,e,e,Dn,Wn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){const i=this.bones[t];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){const r=e.bones[n];let a=t[r];a===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),a=new Qh),this.bones.push(a),this.boneInverses.push(new st().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){const e={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;const t=this.bones,n=this.boneInverses;for(let i=0,r=t.length;i<r;i++){const a=t[i];e.bones.push(a.uuid);const o=n[i];e.boneInverses.push(o.toArray())}return e}}class Bl extends pn{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const bs=new st,hu=new st,da=[],du=new ii,Tp=new st,xr=new de,Mr=new si;class td extends de{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Bl(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,Tp)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ii),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,bs),du.copy(e.boundingBox).applyMatrix4(bs),this.boundingBox.union(du)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new si),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,bs),Mr.copy(e.boundingSphere).applyMatrix4(bs),this.boundingSphere.union(Mr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=i[a+o]}raycast(e,t){const n=this.matrixWorld,i=this.count;if(xr.geometry=this.geometry,xr.material=this.material,xr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Mr.copy(this.boundingSphere),Mr.applyMatrix4(n),e.ray.intersectsSphere(Mr)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,bs),hu.multiplyMatrices(n,bs),xr.matrixWorld=hu,xr.raycast(e,da);for(let a=0,o=da.length;a<o;a++){const l=da[a];l.instanceId=r,l.object=this,t.push(l)}da.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Bl(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){const n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new ed(new Float32Array(i*this.count),i,this.count,lc,Wn));const r=this.morphTexture.source.data.data;let a=0;for(let c=0;c<n.length;c++)a+=n[c];const o=this.geometry.morphTargetsRelative?1:1-a,l=i*e;r[l]=o,r.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}const Do=new I,Ep=new I,wp=new ut;class Ii{constructor(e=new I(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const i=Do.subVectors(n,t).cross(Ep.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const n=e.delta(Do),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const r=-(e.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||wp.getNormalMatrix(e),i=this.coplanarPoint(Do).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Wi=new si,fa=new I;class gc{constructor(e=new Ii,t=new Ii,n=new Ii,i=new Ii,r=new Ii,a=new Ii){this.planes=[e,t,n,i,r,a]}set(e,t,n,i,r,a){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(i),o[4].copy(r),o[5].copy(a),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=mi){const n=this.planes,i=e.elements,r=i[0],a=i[1],o=i[2],l=i[3],c=i[4],h=i[5],d=i[6],f=i[7],p=i[8],g=i[9],x=i[10],m=i[11],u=i[12],_=i[13],M=i[14],v=i[15];if(n[0].setComponents(l-r,f-c,m-p,v-u).normalize(),n[1].setComponents(l+r,f+c,m+p,v+u).normalize(),n[2].setComponents(l+a,f+h,m+g,v+_).normalize(),n[3].setComponents(l-a,f-h,m-g,v-_).normalize(),n[4].setComponents(l-o,f-d,m-x,v-M).normalize(),t===mi)n[5].setComponents(l+o,f+d,m+x,v+M).normalize();else if(t===Wa)n[5].setComponents(o,d,x,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Wi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Wi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Wi)}intersectsSprite(e){return Wi.center.set(0,0,0),Wi.radius=.7071067811865476,Wi.applyMatrix4(e.matrixWorld),this.intersectsSphere(Wi)}intersectsSphere(e){const t=this.planes,n=e.center,i=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const i=t[n];if(fa.x=i.normal.x>0?e.max.x:e.min.x,fa.y=i.normal.y>0?e.max.y:e.min.y,fa.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(fa)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class nd extends Yn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ee(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const Xa=new I,Ya=new I,fu=new st,yr=new Hr,pa=new si,Uo=new I,pu=new I;class _c extends It{constructor(e=new sn,t=new nd){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[0];for(let i=1,r=t.count;i<r;i++)Xa.fromBufferAttribute(t,i-1),Ya.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=Xa.distanceTo(Ya);e.setAttribute("lineDistance",new Ft(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const n=this.geometry,i=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),pa.copy(n.boundingSphere),pa.applyMatrix4(i),pa.radius+=r,e.ray.intersectsSphere(pa)===!1)return;fu.copy(i).invert(),yr.copy(e.ray).applyMatrix4(fu);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){const p=Math.max(0,a.start),g=Math.min(h.count,a.start+a.count);for(let x=p,m=g-1;x<m;x+=c){const u=h.getX(x),_=h.getX(x+1),M=ma(this,e,yr,l,u,_);M&&t.push(M)}if(this.isLineLoop){const x=h.getX(g-1),m=h.getX(p),u=ma(this,e,yr,l,x,m);u&&t.push(u)}}else{const p=Math.max(0,a.start),g=Math.min(f.count,a.start+a.count);for(let x=p,m=g-1;x<m;x+=c){const u=ma(this,e,yr,l,x,x+1);u&&t.push(u)}if(this.isLineLoop){const x=ma(this,e,yr,l,g-1,p);x&&t.push(x)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){const o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function ma(s,e,t,n,i,r){const a=s.geometry.attributes.position;if(Xa.fromBufferAttribute(a,i),Ya.fromBufferAttribute(a,r),t.distanceSqToSegment(Xa,Ya,Uo,pu)>n)return;Uo.applyMatrix4(s.matrixWorld);const l=e.ray.origin.distanceTo(Uo);if(!(l<e.near||l>e.far))return{distance:l,point:pu.clone().applyMatrix4(s.matrixWorld),index:i,face:null,faceIndex:null,barycoord:null,object:s}}const mu=new I,gu=new I;class Ap extends _c{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[];for(let i=0,r=t.count;i<r;i+=2)mu.fromBufferAttribute(t,i),gu.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+mu.distanceTo(gu);e.setAttribute("lineDistance",new Ft(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Rp extends _c{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}}class id extends Yn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ee(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const _u=new st,kl=new Hr,ga=new si,_a=new I;class Cp extends It{constructor(e=new sn,t=new id){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){const n=this.geometry,i=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ga.copy(n.boundingSphere),ga.applyMatrix4(i),ga.radius+=r,e.ray.intersectsSphere(ga)===!1)return;_u.copy(i).invert(),kl.copy(e.ray).applyMatrix4(_u);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,d=n.attributes.position;if(c!==null){const f=Math.max(0,a.start),p=Math.min(c.count,a.start+a.count);for(let g=f,x=p;g<x;g++){const m=c.getX(g);_a.fromBufferAttribute(d,m),vu(_a,m,l,i,e,t,this)}}else{const f=Math.max(0,a.start),p=Math.min(d.count,a.start+a.count);for(let g=f,x=p;g<x;g++)_a.fromBufferAttribute(d,g),vu(_a,g,l,i,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){const o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function vu(s,e,t,n,i,r,a){const o=kl.distanceSqToPoint(s);if(o<t){const l=new I;kl.closestPointToPoint(s,l),l.applyMatrix4(n);const c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}class nt extends It{constructor(){super(),this.isGroup=!0,this.type="Group"}}class Mi extends jt{constructor(e,t,n,i,r,a,o,l,c){super(e,t,n,i,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class sd extends jt{constructor(e,t,n,i,r,a,o,l,c,h=Fs){if(h!==Fs&&h!==Xs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Fs&&(n=ts),n===void 0&&h===Xs&&(n=Ws),super(null,i,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:zt,this.minFilter=l!==void 0?l:zt,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class Bs extends sn{constructor(e=1,t=1,n=1,i=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};const c=this;i=Math.floor(i),r=Math.floor(r);const h=[],d=[],f=[],p=[];let g=0;const x=[],m=n/2;let u=0;_(),a===!1&&(e>0&&M(!0),t>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new Ft(d,3)),this.setAttribute("normal",new Ft(f,3)),this.setAttribute("uv",new Ft(p,2));function _(){const v=new I,A=new I;let P=0;const C=(t-e)/n;for(let D=0;D<=r;D++){const b=[],y=D/r,R=y*(t-e)+e;for(let w=0;w<=i;w++){const U=w/i,N=U*l+o,z=Math.sin(N),G=Math.cos(N);A.x=R*z,A.y=-y*n+m,A.z=R*G,d.push(A.x,A.y,A.z),v.set(z,C,G).normalize(),f.push(v.x,v.y,v.z),p.push(U,1-y),b.push(g++)}x.push(b)}for(let D=0;D<i;D++)for(let b=0;b<r;b++){const y=x[b][D],R=x[b+1][D],w=x[b+1][D+1],U=x[b][D+1];(e>0||b!==0)&&(h.push(y,R,U),P+=3),(t>0||b!==r-1)&&(h.push(R,w,U),P+=3)}c.addGroup(u,P,0),u+=P}function M(v){const A=g,P=new Ke,C=new I;let D=0;const b=v===!0?e:t,y=v===!0?1:-1;for(let w=1;w<=i;w++)d.push(0,m*y,0),f.push(0,y,0),p.push(.5,.5),g++;const R=g;for(let w=0;w<=i;w++){const N=w/i*l+o,z=Math.cos(N),G=Math.sin(N);C.x=b*G,C.y=m*y,C.z=b*z,d.push(C.x,C.y,C.z),f.push(0,y,0),P.x=z*.5+.5,P.y=G*.5*y+.5,p.push(P.x,P.y),g++}for(let w=0;w<i;w++){const U=A+w,N=R+w;v===!0?h.push(N,N+1,U):h.push(N+1,N,U),D+=3}c.addGroup(u,D,v===!0?1:2),u+=D}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Bs(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Dr extends Bs{constructor(e=1,t=1,n=32,i=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,n,i,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new Dr(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class wn extends sn{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};const r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(i),c=o+1,h=l+1,d=e/o,f=t/l,p=[],g=[],x=[],m=[];for(let u=0;u<h;u++){const _=u*f-a;for(let M=0;M<c;M++){const v=M*d-r;g.push(v,-_,0),x.push(0,0,1),m.push(M/o),m.push(1-u/l)}}for(let u=0;u<l;u++)for(let _=0;_<o;_++){const M=_+c*u,v=_+c*(u+1),A=_+1+c*(u+1),P=_+1+c*u;p.push(M,v,P),p.push(v,A,P)}this.setIndex(p),this.setAttribute("position",new Ft(g,3)),this.setAttribute("normal",new Ft(x,3)),this.setAttribute("uv",new Ft(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new wn(e.width,e.height,e.widthSegments,e.heightSegments)}}class vc extends sn{constructor(e=.5,t=1,n=32,i=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:i,thetaStart:r,thetaLength:a},n=Math.max(3,n),i=Math.max(1,i);const o=[],l=[],c=[],h=[];let d=e;const f=(t-e)/i,p=new I,g=new Ke;for(let x=0;x<=i;x++){for(let m=0;m<=n;m++){const u=r+m/n*a;p.x=d*Math.cos(u),p.y=d*Math.sin(u),l.push(p.x,p.y,p.z),c.push(0,0,1),g.x=(p.x/t+1)/2,g.y=(p.y/t+1)/2,h.push(g.x,g.y)}d+=f}for(let x=0;x<i;x++){const m=x*(n+1);for(let u=0;u<n;u++){const _=u+m,M=_,v=_+n+1,A=_+n+2,P=_+1;o.push(M,v,P),o.push(v,A,P)}}this.setIndex(o),this.setAttribute("position",new Ft(l,3)),this.setAttribute("normal",new Ft(c,3)),this.setAttribute("uv",new Ft(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new vc(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class Ja extends sn{constructor(e=1,t=32,n=16,i=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const l=Math.min(a+o,Math.PI);let c=0;const h=[],d=new I,f=new I,p=[],g=[],x=[],m=[];for(let u=0;u<=n;u++){const _=[],M=u/n;let v=0;u===0&&a===0?v=.5/t:u===n&&l===Math.PI&&(v=-.5/t);for(let A=0;A<=t;A++){const P=A/t;d.x=-e*Math.cos(i+P*r)*Math.sin(a+M*o),d.y=e*Math.cos(a+M*o),d.z=e*Math.sin(i+P*r)*Math.sin(a+M*o),g.push(d.x,d.y,d.z),f.copy(d).normalize(),x.push(f.x,f.y,f.z),m.push(P+v,1-M),_.push(c++)}h.push(_)}for(let u=0;u<n;u++)for(let _=0;_<t;_++){const M=h[u][_+1],v=h[u][_],A=h[u+1][_],P=h[u+1][_+1];(u!==0||a>0)&&p.push(M,v,P),(u!==n-1||l<Math.PI)&&p.push(v,A,P)}this.setIndex(p),this.setAttribute("position",new Ft(g,3)),this.setAttribute("normal",new Ft(x,3)),this.setAttribute("uv",new Ft(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ja(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Ur extends sn{constructor(e=1,t=.4,n=12,i=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:r},n=Math.floor(n),i=Math.floor(i);const a=[],o=[],l=[],c=[],h=new I,d=new I,f=new I;for(let p=0;p<=n;p++)for(let g=0;g<=i;g++){const x=g/i*r,m=p/n*Math.PI*2;d.x=(e+t*Math.cos(m))*Math.cos(x),d.y=(e+t*Math.cos(m))*Math.sin(x),d.z=t*Math.sin(m),o.push(d.x,d.y,d.z),h.x=e*Math.cos(x),h.y=e*Math.sin(x),f.subVectors(d,h).normalize(),l.push(f.x,f.y,f.z),c.push(g/i),c.push(p/n)}for(let p=1;p<=n;p++)for(let g=1;g<=i;g++){const x=(i+1)*p+g-1,m=(i+1)*(p-1)+g-1,u=(i+1)*(p-1)+g,_=(i+1)*p+g;a.push(x,m,_),a.push(m,u,_)}this.setIndex(a),this.setAttribute("position",new Ft(o,3)),this.setAttribute("normal",new Ft(l,3)),this.setAttribute("uv",new Ft(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ur(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class Pp extends Kt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class lt extends Yn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ee(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ee(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=kh,this.normalScale=new Ke(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ni,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class An extends lt{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Ke(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return gt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Ee(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ee(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ee(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class Lp extends Yn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Sf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Ip extends Yn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}function va(s,e,t){return!s||!t&&s.constructor===e?s:typeof e.BYTES_PER_ELEMENT=="number"?new e(s):Array.prototype.slice.call(s)}function Dp(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function Up(s){function e(i,r){return s[i]-s[r]}const t=s.length,n=new Array(t);for(let i=0;i!==t;++i)n[i]=i;return n.sort(e),n}function xu(s,e,t){const n=s.length,i=new s.constructor(n);for(let r=0,a=0;a!==n;++r){const o=t[r]*e;for(let l=0;l!==e;++l)i[a++]=s[o+l]}return i}function rd(s,e,t,n){let i=1,r=s[0];for(;r!==void 0&&r[n]===void 0;)r=s[i++];if(r===void 0)return;let a=r[n];if(a!==void 0)if(Array.isArray(a))do a=r[n],a!==void 0&&(e.push(r.time),t.push.apply(t,a)),r=s[i++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[n],a!==void 0&&(e.push(r.time),a.toArray(t,t.length)),r=s[i++];while(r!==void 0);else do a=r[n],a!==void 0&&(e.push(r.time),t.push(a)),r=s[i++];while(r!==void 0)}class Wr{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){const t=this.parameterPositions;let n=this._cachedIndex,i=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<i)){for(let o=n+2;;){if(i===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=i,i=t[++n],e<i)break e}a=t.length;break t}if(!(e>=r)){const o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){const o=n+a>>>1;e<t[o]?a=o:n=o+1}if(i=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i;for(let a=0;a!==i;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}}class Np extends Wr{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Uc,endingEnd:Uc}}intervalChanged_(e,t,n){const i=this.parameterPositions;let r=e-2,a=e+1,o=i[r],l=i[a];if(o===void 0)switch(this.getSettings_().endingStart){case Nc:r=e,o=2*t-n;break;case Fc:r=i.length-2,o=t+i[r]-i[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Nc:a=e,l=2*n-t;break;case Fc:a=1,l=n+i[1]-i[0];break;default:a=e-1,l=t}const c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,i){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,d=this._offsetNext,f=this._weightPrev,p=this._weightNext,g=(n-t)/(i-t),x=g*g,m=x*g,u=-f*m+2*f*x-f*g,_=(1+f)*m+(-1.5-2*f)*x+(-.5+f)*g+1,M=(-1-p)*m+(1.5+p)*x+.5*g,v=p*m-p*x;for(let A=0;A!==o;++A)r[A]=u*a[h+A]+_*a[c+A]+M*a[l+A]+v*a[d+A];return r}}class Fp extends Wr{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(n-t)/(i-t),d=1-h;for(let f=0;f!==o;++f)r[f]=a[c+f]*d+a[l+f]*h;return r}}class Op extends Wr{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}}class ri{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=va(t,this.TimeBufferType),this.values=va(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){const t=e.constructor;let n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:va(e.times,Array),values:va(e.values,Array)};const i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Op(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Fp(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Np(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Br:t=this.InterpolantFactoryMethodDiscrete;break;case kr:t=this.InterpolantFactoryMethodLinear;break;case co:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){const n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Br;case this.InterpolantFactoryMethodLinear:return kr;case this.InterpolantFactoryMethodSmooth:return co}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){const t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){const t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){const n=this.times,i=n.length;let r=0,a=i-1;for(;r!==i&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==i){r>=a&&(a=Math.max(a,1),r=a-1);const o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0;const t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);const n=this.times,i=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){const l=n[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(i!==void 0&&Dp(i))for(let o=0,l=i.length;o!==l;++o){const c=i[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){const e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===co,r=e.length-1;let a=1;for(let o=1;o<r;++o){let l=!1;const c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(i)l=!0;else{const d=o*n,f=d-n,p=d+n;for(let g=0;g!==n;++g){const x=t[d+g];if(x!==t[f+g]||x!==t[p+g]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];const d=o*n,f=a*n;for(let p=0;p!==n;++p)t[f+p]=t[d+p]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){const e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}}ri.prototype.TimeBufferType=Float32Array;ri.prototype.ValueBufferType=Float32Array;ri.prototype.DefaultInterpolation=kr;class ir extends ri{constructor(e,t,n){super(e,t,n)}}ir.prototype.ValueTypeName="bool";ir.prototype.ValueBufferType=Array;ir.prototype.DefaultInterpolation=Br;ir.prototype.InterpolantFactoryMethodLinear=void 0;ir.prototype.InterpolantFactoryMethodSmooth=void 0;class ad extends ri{}ad.prototype.ValueTypeName="color";class js extends ri{}js.prototype.ValueTypeName="number";class Bp extends Wr{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(i-t);let c=e*o;for(let h=c+o;c!==h;c+=4)ti.slerpFlat(r,0,a,c-o,a,c,l);return r}}class $s extends ri{InterpolantFactoryMethodLinear(e){return new Bp(this.times,this.values,this.getValueSize(),e)}}$s.prototype.ValueTypeName="quaternion";$s.prototype.InterpolantFactoryMethodSmooth=void 0;class sr extends ri{constructor(e,t,n){super(e,t,n)}}sr.prototype.ValueTypeName="string";sr.prototype.ValueBufferType=Array;sr.prototype.DefaultInterpolation=Br;sr.prototype.InterpolantFactoryMethodLinear=void 0;sr.prototype.InterpolantFactoryMethodSmooth=void 0;class Zs extends ri{}Zs.prototype.ValueTypeName="vector";class kp{constructor(e="",t=-1,n=[],i=Mf){this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=Xn(),this.duration<0&&this.resetDuration()}static parse(e){const t=[],n=e.tracks,i=1/(e.fps||1);for(let a=0,o=n.length;a!==o;++a)t.push(Gp(n[a]).scale(i));const r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r}static toJSON(e){const t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode};for(let r=0,a=n.length;r!==a;++r)t.push(ri.toJSON(n[r]));return i}static CreateFromMorphTargetSequence(e,t,n,i){const r=t.length,a=[];for(let o=0;o<r;o++){let l=[],c=[];l.push((o+r-1)%r,o,(o+1)%r),c.push(0,1,0);const h=Up(l);l=xu(l,1,h),c=xu(c,1,h),!i&&l[0]===0&&(l.push(r),c.push(c[0])),a.push(new js(".morphTargetInfluences["+t[o].name+"]",l,c).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){const i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){const i={},r=/^([\w-]*?)([\d]+)$/;for(let o=0,l=e.length;o<l;o++){const c=e[o],h=c.name.match(r);if(h&&h.length>1){const d=h[1];let f=i[d];f||(i[d]=f=[]),f.push(c)}}const a=[];for(const o in i)a.push(this.CreateFromMorphTargetSequence(o,i[o],t,n));return a}static parseAnimation(e,t){if(!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;const n=function(d,f,p,g,x){if(p.length!==0){const m=[],u=[];rd(p,m,u,g),m.length!==0&&x.push(new d(f,m,u))}},i=[],r=e.name||"default",a=e.fps||30,o=e.blendMode;let l=e.length||-1;const c=e.hierarchy||[];for(let d=0;d<c.length;d++){const f=c[d].keys;if(!(!f||f.length===0))if(f[0].morphTargets){const p={};let g;for(g=0;g<f.length;g++)if(f[g].morphTargets)for(let x=0;x<f[g].morphTargets.length;x++)p[f[g].morphTargets[x]]=-1;for(const x in p){const m=[],u=[];for(let _=0;_!==f[g].morphTargets.length;++_){const M=f[g];m.push(M.time),u.push(M.morphTarget===x?1:0)}i.push(new js(".morphTargetInfluence["+x+"]",m,u))}l=p.length*a}else{const p=".bones["+t[d].name+"]";n(Zs,p+".position",f,"pos",i),n($s,p+".quaternion",f,"rot",i),n(Zs,p+".scale",f,"scl",i)}}return i.length===0?null:new this(r,l,i,o)}resetDuration(){const e=this.tracks;let t=0;for(let n=0,i=e.length;n!==i;++n){const r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){const e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());return new this.constructor(this.name,this.duration,e,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}}function zp(s){switch(s.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return js;case"vector":case"vector2":case"vector3":case"vector4":return Zs;case"color":return ad;case"quaternion":return $s;case"bool":case"boolean":return ir;case"string":return sr}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+s)}function Gp(s){if(s.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");const e=zp(s.type);if(s.times===void 0){const t=[],n=[];rd(s.keys,t,n,"value"),s.times=t,s.values=n}return e.parse!==void 0?e.parse(s):new e(s.name,s.times,s.values,s.interpolation)}const Fi={enabled:!1,files:{},add:function(s,e){this.enabled!==!1&&(this.files[s]=e)},get:function(s){if(this.enabled!==!1)return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}};class Vp{constructor(e,t,n){const i=this;let r=!1,a=0,o=0,l;const c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(h){o++,r===!1&&i.onStart!==void 0&&i.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,i.onProgress!==void 0&&i.onProgress(h,a,o),a===o&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){const d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,f=c.length;d<f;d+=2){const p=c[d],g=c[d+1];if(p.global&&(p.lastIndex=0),p.test(h))return g}return null}}}const Hp=new Vp;class rr{constructor(e){this.manager=e!==void 0?e:Hp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){const n=this;return new Promise(function(i,r){n.load(e,i,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}}rr.DEFAULT_MATERIAL_NAME="__DEFAULT";const hi={};class Wp extends Error{constructor(e,t){super(e),this.response=t}}class od extends rr{constructor(e){super(e)}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=Fi.get(e);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(hi[e]!==void 0){hi[e].push({onLoad:t,onProgress:n,onError:i});return}hi[e]=[],hi[e].push({onLoad:t,onProgress:n,onError:i});const a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),o=this.mimeType,l=this.responseType;fetch(a).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;const h=hi[e],d=c.body.getReader(),f=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),p=f?parseInt(f):0,g=p!==0;let x=0;const m=new ReadableStream({start(u){_();function _(){d.read().then(({done:M,value:v})=>{if(M)u.close();else{x+=v.byteLength;const A=new ProgressEvent("progress",{lengthComputable:g,loaded:x,total:p});for(let P=0,C=h.length;P<C;P++){const D=h[P];D.onProgress&&D.onProgress(A)}u.enqueue(v),_()}},M=>{u.error(M)})}}});return new Response(m)}else throw new Wp(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,o));case"json":return c.json();default:if(o===void 0)return c.text();{const d=/charset="?([^;"\s]*)"?/i.exec(o),f=d&&d[1]?d[1].toLowerCase():void 0,p=new TextDecoder(f);return c.arrayBuffer().then(g=>p.decode(g))}}}).then(c=>{Fi.add(e,c);const h=hi[e];delete hi[e];for(let d=0,f=h.length;d<f;d++){const p=h[d];p.onLoad&&p.onLoad(c)}}).catch(c=>{const h=hi[e];if(h===void 0)throw this.manager.itemError(e),c;delete hi[e];for(let d=0,f=h.length;d<f;d++){const p=h[d];p.onError&&p.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}}class Xp extends rr{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,a=Fi.get(e);if(a!==void 0)return r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0),a;const o=zr("img");function l(){h(),Fi.add(e,this),t&&t(this),r.manager.itemEnd(e)}function c(d){h(),i&&i(d),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),r.manager.itemStart(e),o.src=e,o}}class Yp extends rr{constructor(e){super(e)}load(e,t,n,i){const r=new jt,a=new Xp(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,i),r}}class Qa extends It{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ee(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class qp extends Qa{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(It.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ee(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const No=new st,Mu=new I,yu=new I;class xc{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ke(512,512),this.map=null,this.mapPass=null,this.matrix=new st,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new gc,this._frameExtents=new Ke(1,1),this._viewportCount=1,this._viewports=[new yt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,n=this.matrix;Mu.setFromMatrixPosition(e.matrixWorld),t.position.copy(Mu),yu.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(yu),t.updateMatrixWorld(),No.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(No),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(No)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class Kp extends xc{constructor(){super(new fn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){const t=this.camera,n=Ys*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height,r=e.distance||t.far;(n!==t.fov||i!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=i,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}}class ks extends Qa{constructor(e,t,n=0,i=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(It.DEFAULT_UP),this.updateMatrix(),this.target=new It,this.distance=n,this.angle=i,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new Kp}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}const Su=new st,Sr=new I,Fo=new I;class jp extends xc{constructor(){super(new fn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Ke(4,2),this._viewportCount=6,this._viewports=[new yt(2,1,1,1),new yt(0,1,1,1),new yt(3,1,1,1),new yt(1,1,1,1),new yt(3,0,1,1),new yt(1,0,1,1)],this._cubeDirections=[new I(1,0,0),new I(-1,0,0),new I(0,0,1),new I(0,0,-1),new I(0,1,0),new I(0,-1,0)],this._cubeUps=[new I(0,1,0),new I(0,1,0),new I(0,1,0),new I(0,1,0),new I(0,0,1),new I(0,0,-1)]}updateMatrices(e,t=0){const n=this.camera,i=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Sr.setFromMatrixPosition(e.matrixWorld),n.position.copy(Sr),Fo.copy(n.position),Fo.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Fo),n.updateMatrixWorld(),i.makeTranslation(-Sr.x,-Sr.y,-Sr.z),Su.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Su)}}class Js extends Qa{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new jp}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class eo extends Kh{constructor(e=-1,t=1,n=1,i=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let r=n-e,a=n+e,o=i+t,l=i-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class $p extends xc{constructor(){super(new eo(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class ld extends Qa{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(It.DEFAULT_UP),this.updateMatrix(),this.target=new It,this.shadow=new $p}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class Nr{static decodeText(e){if(console.warn("THREE.LoaderUtils: decodeText() has been deprecated with r165 and will be removed with r175. Use TextDecoder instead."),typeof TextDecoder<"u")return new TextDecoder().decode(e);let t="";for(let n=0,i=e.length;n<i;n++)t+=String.fromCharCode(e[n]);try{return decodeURIComponent(escape(t))}catch{return t}}static extractUrlBase(e){const t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}}class Zp extends rr{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(e){return this.options=e,this}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,a=Fi.get(e);if(a!==void 0){if(r.manager.itemStart(e),a.then){a.then(c=>{t&&t(c),r.manager.itemEnd(e)}).catch(c=>{i&&i(c)});return}return setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0),a}const o={};o.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",o.headers=this.requestHeader;const l=fetch(e,o).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(c){return Fi.add(e,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){i&&i(c),Fi.remove(e),r.manager.itemError(e),r.manager.itemEnd(e)});Fi.add(e,l),r.manager.itemStart(e)}}class Jp extends fn{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}class cd{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=bu(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const t=bu();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}}function bu(){return performance.now()}const Mc="\\[\\]\\.:\\/",Qp=new RegExp("["+Mc+"]","g"),yc="[^"+Mc+"]",em="[^"+Mc.replace("\\.","")+"]",tm=/((?:WC+[\/:])*)/.source.replace("WC",yc),nm=/(WCOD+)?/.source.replace("WCOD",em),im=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",yc),sm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",yc),rm=new RegExp("^"+tm+nm+im+sm+"$"),am=["material","materials","bones","map"];class om{constructor(e,t,n){const i=n||Lt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();const n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){const n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(e,t)}bind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}}class Lt{constructor(e,t,n){this.path=t,this.parsedPath=n||Lt.parseTrackName(t),this.node=Lt.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new Lt.Composite(e,t,n):new Lt(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Qp,"")}static parseTrackName(e){const t=rm.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);const n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){const r=n.nodeName.substring(i+1);am.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){const n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){const n=function(r){for(let a=0;a<r.length;a++){const o=r[a];if(o.name===t||o.uuid===t)return o;const l=n(o.children);if(l)return l}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node;const t=this.parsedPath,n=t.objectName,i=t.propertyName;let r=t.propertyIndex;if(e||(e=Lt.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}const a=e[i];if(a===void 0){const c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}Lt.Composite=om;Lt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Lt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Lt.prototype.GetterByBindingType=[Lt.prototype._getValue_direct,Lt.prototype._getValue_array,Lt.prototype._getValue_arrayElement,Lt.prototype._getValue_toArray];Lt.prototype.SetterByBindingTypeAndVersioning=[[Lt.prototype._setValue_direct,Lt.prototype._setValue_direct_setNeedsUpdate,Lt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Lt.prototype._setValue_array,Lt.prototype._setValue_array_setNeedsUpdate,Lt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Lt.prototype._setValue_arrayElement,Lt.prototype._setValue_arrayElement_setNeedsUpdate,Lt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Lt.prototype._setValue_fromArray,Lt.prototype._setValue_fromArray_setNeedsUpdate,Lt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];const Tu=new st;class lm{constructor(e,t,n=0,i=1/0){this.ray=new Hr(e,t),this.near=n,this.far=i,this.camera=null,this.layers=new fc,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Tu.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Tu),this}intersectObject(e,t=!0,n=[]){return zl(e,this,n,t),n.sort(Eu),n}intersectObjects(e,t=!0,n=[]){for(let i=0,r=e.length;i<r;i++)zl(e[i],this,n,t);return n.sort(Eu),n}}function Eu(s,e){return s.distance-e.distance}function zl(s,e,t,n){let i=!0;if(s.layers.test(e.layers)&&s.raycast(e,t)===!1&&(i=!1),i===!0&&n===!0){const r=s.children;for(let a=0,o=r.length;a<o;a++)zl(r[a],e,t,!0)}}function wu(s,e,t,n){const i=cm(n);switch(t){case Ih:return s*e;case Uh:return s*e;case Nh:return s*e*2;case lc:return s*e/i.components*i.byteLength;case cc:return s*e/i.components*i.byteLength;case Fh:return s*e*2/i.components*i.byteLength;case uc:return s*e*2/i.components*i.byteLength;case Dh:return s*e*3/i.components*i.byteLength;case Dn:return s*e*4/i.components*i.byteLength;case hc:return s*e*4/i.components*i.byteLength;case La:case Ia:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Da:case Ua:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case hl:case fl:return Math.max(s,16)*Math.max(e,8)/4;case ul:case dl:return Math.max(s,8)*Math.max(e,8)/2;case pl:case ml:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case gl:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case _l:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case vl:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case xl:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case Ml:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case yl:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case Sl:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case bl:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case Tl:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case El:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case wl:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case Al:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case Rl:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case Cl:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case Pl:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case Na:case Ll:case Il:return Math.ceil(s/4)*Math.ceil(e/4)*16;case Oh:case Dl:return Math.ceil(s/4)*Math.ceil(e/4)*8;case Ul:case Nl:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function cm(s){switch(s){case xi:case Ch:return{byteLength:1,components:1};case Or:case Ph:case Qn:return{byteLength:2,components:1};case ac:case oc:return{byteLength:2,components:4};case ts:case rc:case Wn:return{byteLength:4,components:1};case Lh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:ic}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=ic);/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function ud(){let s=null,e=!1,t=null,n=null;function i(r,a){t(r,a),n=s.requestAnimationFrame(i)}return{start:function(){e!==!0&&t!==null&&(n=s.requestAnimationFrame(i),e=!0)},stop:function(){s.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){s=r}}}function um(s){const e=new WeakMap;function t(o,l){const c=o.array,h=o.usage,d=c.byteLength,f=s.createBuffer();s.bindBuffer(l,f),s.bufferData(l,c,h),o.onUploadCallback();let p;if(c instanceof Float32Array)p=s.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?p=s.HALF_FLOAT:p=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=s.SHORT;else if(c instanceof Uint32Array)p=s.UNSIGNED_INT;else if(c instanceof Int32Array)p=s.INT;else if(c instanceof Int8Array)p=s.BYTE;else if(c instanceof Uint8Array)p=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:d}}function n(o,l,c){const h=l.array,d=l.updateRanges;if(s.bindBuffer(c,o),d.length===0)s.bufferSubData(c,0,h);else{d.sort((p,g)=>p.start-g.start);let f=0;for(let p=1;p<d.length;p++){const g=d[f],x=d[p];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++f,d[f]=x)}d.length=f+1;for(let p=0,g=d.length;p<g;p++){const x=d[p];s.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=e.get(o);l&&(s.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:i,remove:r,update:a}}var hm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,dm=`#ifdef USE_ALPHAHASH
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
#endif`,fm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,pm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,mm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,gm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,_m=`#ifdef USE_AOMAP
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
#endif`,vm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,xm=`#ifdef USE_BATCHING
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
#endif`,Mm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,ym=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Sm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Tm=`#ifdef USE_IRIDESCENCE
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
#endif`,Em=`#ifdef USE_BUMPMAP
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
#endif`,wm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Am=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Rm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Cm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Pm=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Lm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Im=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Dm=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Um=`#define PI 3.141592653589793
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
} // validated`,Nm=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Fm=`vec3 transformedNormal = objectNormal;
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
#endif`,Om=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Bm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,km=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,zm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Gm="gl_FragColor = linearToOutputTexel( gl_FragColor );",Vm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Hm=`#ifdef USE_ENVMAP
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
#endif`,Wm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Xm=`#ifdef USE_ENVMAP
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
#endif`,Ym=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,qm=`#ifdef USE_ENVMAP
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
#endif`,Km=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,jm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,$m=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Zm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Jm=`#ifdef USE_GRADIENTMAP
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
}`,Qm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,e0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,t0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,n0=`uniform bool receiveShadow;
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
#endif`,i0=`#ifdef USE_ENVMAP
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
#endif`,s0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,r0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,a0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,o0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,l0=`PhysicalMaterial material;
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
#endif`,c0=`struct PhysicalMaterial {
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
}`,u0=`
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
#endif`,h0=`#if defined( RE_IndirectDiffuse )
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
#endif`,d0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,f0=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,p0=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,m0=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,g0=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,_0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,v0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,x0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,M0=`#if defined( USE_POINTS_UV )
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
#endif`,y0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,S0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,b0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,T0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,E0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,w0=`#ifdef USE_MORPHTARGETS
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
#endif`,A0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,R0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,C0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,P0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,L0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,I0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,D0=`#ifdef USE_NORMALMAP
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
#endif`,U0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,N0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,F0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,O0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,B0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,k0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,z0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,G0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,V0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,H0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,W0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,X0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Y0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,q0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,K0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,j0=`float getShadowMask() {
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
}`,$0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Z0=`#ifdef USE_SKINNING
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
#endif`,J0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Q0=`#ifdef USE_SKINNING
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
#endif`,eg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,tg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,ng=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,ig=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,sg=`#ifdef USE_TRANSMISSION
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
#endif`,rg=`#ifdef USE_TRANSMISSION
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
#endif`,ag=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,og=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,lg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,cg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const ug=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,hg=`uniform sampler2D t2D;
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
}`,dg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,fg=`#ifdef ENVMAP_TYPE_CUBE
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
}`,pg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,mg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,gg=`#include <common>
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
}`,_g=`#if DEPTH_PACKING == 3200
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
}`,vg=`#define DISTANCE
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
}`,xg=`#define DISTANCE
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
}`,Mg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,yg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Sg=`uniform float scale;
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
}`,bg=`uniform vec3 diffuse;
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
}`,Tg=`#include <common>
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
}`,Eg=`uniform vec3 diffuse;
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
}`,wg=`#define LAMBERT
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
}`,Ag=`#define LAMBERT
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
}`,Rg=`#define MATCAP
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
}`,Cg=`#define MATCAP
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
}`,Pg=`#define NORMAL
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
}`,Lg=`#define NORMAL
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
}`,Ig=`#define PHONG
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
}`,Dg=`#define PHONG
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
}`,Ug=`#define STANDARD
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
}`,Ng=`#define STANDARD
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
}`,Fg=`#define TOON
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
}`,Og=`#define TOON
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
}`,Bg=`uniform float size;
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
}`,kg=`uniform vec3 diffuse;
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
}`,zg=`#include <common>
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
}`,Gg=`uniform vec3 color;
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
}`,Vg=`uniform float rotation;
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
}`,Hg=`uniform vec3 diffuse;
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
}`,dt={alphahash_fragment:hm,alphahash_pars_fragment:dm,alphamap_fragment:fm,alphamap_pars_fragment:pm,alphatest_fragment:mm,alphatest_pars_fragment:gm,aomap_fragment:_m,aomap_pars_fragment:vm,batching_pars_vertex:xm,batching_vertex:Mm,begin_vertex:ym,beginnormal_vertex:Sm,bsdfs:bm,iridescence_fragment:Tm,bumpmap_pars_fragment:Em,clipping_planes_fragment:wm,clipping_planes_pars_fragment:Am,clipping_planes_pars_vertex:Rm,clipping_planes_vertex:Cm,color_fragment:Pm,color_pars_fragment:Lm,color_pars_vertex:Im,color_vertex:Dm,common:Um,cube_uv_reflection_fragment:Nm,defaultnormal_vertex:Fm,displacementmap_pars_vertex:Om,displacementmap_vertex:Bm,emissivemap_fragment:km,emissivemap_pars_fragment:zm,colorspace_fragment:Gm,colorspace_pars_fragment:Vm,envmap_fragment:Hm,envmap_common_pars_fragment:Wm,envmap_pars_fragment:Xm,envmap_pars_vertex:Ym,envmap_physical_pars_fragment:i0,envmap_vertex:qm,fog_vertex:Km,fog_pars_vertex:jm,fog_fragment:$m,fog_pars_fragment:Zm,gradientmap_pars_fragment:Jm,lightmap_pars_fragment:Qm,lights_lambert_fragment:e0,lights_lambert_pars_fragment:t0,lights_pars_begin:n0,lights_toon_fragment:s0,lights_toon_pars_fragment:r0,lights_phong_fragment:a0,lights_phong_pars_fragment:o0,lights_physical_fragment:l0,lights_physical_pars_fragment:c0,lights_fragment_begin:u0,lights_fragment_maps:h0,lights_fragment_end:d0,logdepthbuf_fragment:f0,logdepthbuf_pars_fragment:p0,logdepthbuf_pars_vertex:m0,logdepthbuf_vertex:g0,map_fragment:_0,map_pars_fragment:v0,map_particle_fragment:x0,map_particle_pars_fragment:M0,metalnessmap_fragment:y0,metalnessmap_pars_fragment:S0,morphinstance_vertex:b0,morphcolor_vertex:T0,morphnormal_vertex:E0,morphtarget_pars_vertex:w0,morphtarget_vertex:A0,normal_fragment_begin:R0,normal_fragment_maps:C0,normal_pars_fragment:P0,normal_pars_vertex:L0,normal_vertex:I0,normalmap_pars_fragment:D0,clearcoat_normal_fragment_begin:U0,clearcoat_normal_fragment_maps:N0,clearcoat_pars_fragment:F0,iridescence_pars_fragment:O0,opaque_fragment:B0,packing:k0,premultiplied_alpha_fragment:z0,project_vertex:G0,dithering_fragment:V0,dithering_pars_fragment:H0,roughnessmap_fragment:W0,roughnessmap_pars_fragment:X0,shadowmap_pars_fragment:Y0,shadowmap_pars_vertex:q0,shadowmap_vertex:K0,shadowmask_pars_fragment:j0,skinbase_vertex:$0,skinning_pars_vertex:Z0,skinning_vertex:J0,skinnormal_vertex:Q0,specularmap_fragment:eg,specularmap_pars_fragment:tg,tonemapping_fragment:ng,tonemapping_pars_fragment:ig,transmission_fragment:sg,transmission_pars_fragment:rg,uv_pars_fragment:ag,uv_pars_vertex:og,uv_vertex:lg,worldpos_vertex:cg,background_vert:ug,background_frag:hg,backgroundCube_vert:dg,backgroundCube_frag:fg,cube_vert:pg,cube_frag:mg,depth_vert:gg,depth_frag:_g,distanceRGBA_vert:vg,distanceRGBA_frag:xg,equirect_vert:Mg,equirect_frag:yg,linedashed_vert:Sg,linedashed_frag:bg,meshbasic_vert:Tg,meshbasic_frag:Eg,meshlambert_vert:wg,meshlambert_frag:Ag,meshmatcap_vert:Rg,meshmatcap_frag:Cg,meshnormal_vert:Pg,meshnormal_frag:Lg,meshphong_vert:Ig,meshphong_frag:Dg,meshphysical_vert:Ug,meshphysical_frag:Ng,meshtoon_vert:Fg,meshtoon_frag:Og,points_vert:Bg,points_frag:kg,shadow_vert:zg,shadow_frag:Gg,sprite_vert:Vg,sprite_frag:Hg},Re={common:{diffuse:{value:new Ee(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ut},alphaMap:{value:null},alphaMapTransform:{value:new ut},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ut}},envmap:{envMap:{value:null},envMapRotation:{value:new ut},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ut}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ut}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ut},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ut},normalScale:{value:new Ke(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ut},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ut}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ut}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ut}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ee(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ee(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ut},alphaTest:{value:0},uvTransform:{value:new ut}},sprite:{diffuse:{value:new Ee(16777215)},opacity:{value:1},center:{value:new Ke(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ut},alphaMap:{value:null},alphaMapTransform:{value:new ut},alphaTest:{value:0}}},Jn={basic:{uniforms:_n([Re.common,Re.specularmap,Re.envmap,Re.aomap,Re.lightmap,Re.fog]),vertexShader:dt.meshbasic_vert,fragmentShader:dt.meshbasic_frag},lambert:{uniforms:_n([Re.common,Re.specularmap,Re.envmap,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.fog,Re.lights,{emissive:{value:new Ee(0)}}]),vertexShader:dt.meshlambert_vert,fragmentShader:dt.meshlambert_frag},phong:{uniforms:_n([Re.common,Re.specularmap,Re.envmap,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.fog,Re.lights,{emissive:{value:new Ee(0)},specular:{value:new Ee(1118481)},shininess:{value:30}}]),vertexShader:dt.meshphong_vert,fragmentShader:dt.meshphong_frag},standard:{uniforms:_n([Re.common,Re.envmap,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.roughnessmap,Re.metalnessmap,Re.fog,Re.lights,{emissive:{value:new Ee(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:dt.meshphysical_vert,fragmentShader:dt.meshphysical_frag},toon:{uniforms:_n([Re.common,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.gradientmap,Re.fog,Re.lights,{emissive:{value:new Ee(0)}}]),vertexShader:dt.meshtoon_vert,fragmentShader:dt.meshtoon_frag},matcap:{uniforms:_n([Re.common,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.fog,{matcap:{value:null}}]),vertexShader:dt.meshmatcap_vert,fragmentShader:dt.meshmatcap_frag},points:{uniforms:_n([Re.points,Re.fog]),vertexShader:dt.points_vert,fragmentShader:dt.points_frag},dashed:{uniforms:_n([Re.common,Re.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:dt.linedashed_vert,fragmentShader:dt.linedashed_frag},depth:{uniforms:_n([Re.common,Re.displacementmap]),vertexShader:dt.depth_vert,fragmentShader:dt.depth_frag},normal:{uniforms:_n([Re.common,Re.bumpmap,Re.normalmap,Re.displacementmap,{opacity:{value:1}}]),vertexShader:dt.meshnormal_vert,fragmentShader:dt.meshnormal_frag},sprite:{uniforms:_n([Re.sprite,Re.fog]),vertexShader:dt.sprite_vert,fragmentShader:dt.sprite_frag},background:{uniforms:{uvTransform:{value:new ut},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:dt.background_vert,fragmentShader:dt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ut}},vertexShader:dt.backgroundCube_vert,fragmentShader:dt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:dt.cube_vert,fragmentShader:dt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:dt.equirect_vert,fragmentShader:dt.equirect_frag},distanceRGBA:{uniforms:_n([Re.common,Re.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:dt.distanceRGBA_vert,fragmentShader:dt.distanceRGBA_frag},shadow:{uniforms:_n([Re.lights,Re.fog,{color:{value:new Ee(0)},opacity:{value:1}}]),vertexShader:dt.shadow_vert,fragmentShader:dt.shadow_frag}};Jn.physical={uniforms:_n([Jn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ut},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ut},clearcoatNormalScale:{value:new Ke(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ut},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ut},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ut},sheen:{value:0},sheenColor:{value:new Ee(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ut},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ut},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ut},transmissionSamplerSize:{value:new Ke},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ut},attenuationDistance:{value:0},attenuationColor:{value:new Ee(0)},specularColor:{value:new Ee(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ut},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ut},anisotropyVector:{value:new Ke},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ut}}]),vertexShader:dt.meshphysical_vert,fragmentShader:dt.meshphysical_frag};const xa={r:0,b:0,g:0},Xi=new ni,Wg=new st;function Xg(s,e,t,n,i,r,a){const o=new Ee(0);let l=r===!0?0:1,c,h,d=null,f=0,p=null;function g(M){let v=M.isScene===!0?M.background:null;return v&&v.isTexture&&(v=(M.backgroundBlurriness>0?t:e).get(v)),v}function x(M){let v=!1;const A=g(M);A===null?u(o,l):A&&A.isColor&&(u(A,1),v=!0);const P=s.xr.getEnvironmentBlendMode();P==="additive"?n.buffers.color.setClear(0,0,0,1,a):P==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(s.autoClear||v)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function m(M,v){const A=g(v);A&&(A.isCubeTexture||A.mapping===Za)?(h===void 0&&(h=new de(new De(1,1,1),new Kt({name:"BackgroundCubeMaterial",uniforms:qs(Jn.backgroundCube.uniforms),vertexShader:Jn.backgroundCube.vertexShader,fragmentShader:Jn.backgroundCube.fragmentShader,side:vn,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(P,C,D){this.matrixWorld.copyPosition(D.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),Xi.copy(v.backgroundRotation),Xi.x*=-1,Xi.y*=-1,Xi.z*=-1,A.isCubeTexture&&A.isRenderTargetTexture===!1&&(Xi.y*=-1,Xi.z*=-1),h.material.uniforms.envMap.value=A,h.material.uniforms.flipEnvMap.value=A.isCubeTexture&&A.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Wg.makeRotationFromEuler(Xi)),h.material.toneMapped=xt.getTransfer(A.colorSpace)!==Ct,(d!==A||f!==A.version||p!==s.toneMapping)&&(h.material.needsUpdate=!0,d=A,f=A.version,p=s.toneMapping),h.layers.enableAll(),M.unshift(h,h.geometry,h.material,0,0,null)):A&&A.isTexture&&(c===void 0&&(c=new de(new wn(2,2),new Kt({name:"BackgroundMaterial",uniforms:qs(Jn.background.uniforms),vertexShader:Jn.background.vertexShader,fragmentShader:Jn.background.fragmentShader,side:ei,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=A,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.toneMapped=xt.getTransfer(A.colorSpace)!==Ct,A.matrixAutoUpdate===!0&&A.updateMatrix(),c.material.uniforms.uvTransform.value.copy(A.matrix),(d!==A||f!==A.version||p!==s.toneMapping)&&(c.material.needsUpdate=!0,d=A,f=A.version,p=s.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null))}function u(M,v){M.getRGB(xa,qh(s)),n.buffers.color.setClear(xa.r,xa.g,xa.b,v,a)}function _(){h!==void 0&&(h.geometry.dispose(),h.material.dispose()),c!==void 0&&(c.geometry.dispose(),c.material.dispose())}return{getClearColor:function(){return o},setClearColor:function(M,v=1){o.set(M),l=v,u(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(M){l=M,u(o,l)},render:x,addToRenderList:m,dispose:_}}function Yg(s,e){const t=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=f(null);let r=i,a=!1;function o(y,R,w,U,N){let z=!1;const G=d(U,w,R);r!==G&&(r=G,c(r.object)),z=p(y,U,w,N),z&&g(y,U,w,N),N!==null&&e.update(N,s.ELEMENT_ARRAY_BUFFER),(z||a)&&(a=!1,v(y,R,w,U),N!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(N).buffer))}function l(){return s.createVertexArray()}function c(y){return s.bindVertexArray(y)}function h(y){return s.deleteVertexArray(y)}function d(y,R,w){const U=w.wireframe===!0;let N=n[y.id];N===void 0&&(N={},n[y.id]=N);let z=N[R.id];z===void 0&&(z={},N[R.id]=z);let G=z[U];return G===void 0&&(G=f(l()),z[U]=G),G}function f(y){const R=[],w=[],U=[];for(let N=0;N<t;N++)R[N]=0,w[N]=0,U[N]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:w,attributeDivisors:U,object:y,attributes:{},index:null}}function p(y,R,w,U){const N=r.attributes,z=R.attributes;let G=0;const X=w.getAttributes();for(const k in X)if(X[k].location>=0){const Z=N[k];let se=z[k];if(se===void 0&&(k==="instanceMatrix"&&y.instanceMatrix&&(se=y.instanceMatrix),k==="instanceColor"&&y.instanceColor&&(se=y.instanceColor)),Z===void 0||Z.attribute!==se||se&&Z.data!==se.data)return!0;G++}return r.attributesNum!==G||r.index!==U}function g(y,R,w,U){const N={},z=R.attributes;let G=0;const X=w.getAttributes();for(const k in X)if(X[k].location>=0){let Z=z[k];Z===void 0&&(k==="instanceMatrix"&&y.instanceMatrix&&(Z=y.instanceMatrix),k==="instanceColor"&&y.instanceColor&&(Z=y.instanceColor));const se={};se.attribute=Z,Z&&Z.data&&(se.data=Z.data),N[k]=se,G++}r.attributes=N,r.attributesNum=G,r.index=U}function x(){const y=r.newAttributes;for(let R=0,w=y.length;R<w;R++)y[R]=0}function m(y){u(y,0)}function u(y,R){const w=r.newAttributes,U=r.enabledAttributes,N=r.attributeDivisors;w[y]=1,U[y]===0&&(s.enableVertexAttribArray(y),U[y]=1),N[y]!==R&&(s.vertexAttribDivisor(y,R),N[y]=R)}function _(){const y=r.newAttributes,R=r.enabledAttributes;for(let w=0,U=R.length;w<U;w++)R[w]!==y[w]&&(s.disableVertexAttribArray(w),R[w]=0)}function M(y,R,w,U,N,z,G){G===!0?s.vertexAttribIPointer(y,R,w,N,z):s.vertexAttribPointer(y,R,w,U,N,z)}function v(y,R,w,U){x();const N=U.attributes,z=w.getAttributes(),G=R.defaultAttributeValues;for(const X in z){const k=z[X];if(k.location>=0){let $=N[X];if($===void 0&&(X==="instanceMatrix"&&y.instanceMatrix&&($=y.instanceMatrix),X==="instanceColor"&&y.instanceColor&&($=y.instanceColor)),$!==void 0){const Z=$.normalized,se=$.itemSize,_e=e.get($);if(_e===void 0)continue;const Ne=_e.buffer,K=_e.type,ie=_e.bytesPerElement,ne=K===s.INT||K===s.UNSIGNED_INT||$.gpuType===rc;if($.isInterleavedBufferAttribute){const he=$.data,Ue=he.stride,ze=$.offset;if(he.isInstancedInterleavedBuffer){for(let ke=0;ke<k.locationSize;ke++)u(k.location+ke,he.meshPerAttribute);y.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=he.meshPerAttribute*he.count)}else for(let ke=0;ke<k.locationSize;ke++)m(k.location+ke);s.bindBuffer(s.ARRAY_BUFFER,Ne);for(let ke=0;ke<k.locationSize;ke++)M(k.location+ke,se/k.locationSize,K,Z,Ue*ie,(ze+se/k.locationSize*ke)*ie,ne)}else{if($.isInstancedBufferAttribute){for(let he=0;he<k.locationSize;he++)u(k.location+he,$.meshPerAttribute);y.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let he=0;he<k.locationSize;he++)m(k.location+he);s.bindBuffer(s.ARRAY_BUFFER,Ne);for(let he=0;he<k.locationSize;he++)M(k.location+he,se/k.locationSize,K,Z,se*ie,se/k.locationSize*he*ie,ne)}}else if(G!==void 0){const Z=G[X];if(Z!==void 0)switch(Z.length){case 2:s.vertexAttrib2fv(k.location,Z);break;case 3:s.vertexAttrib3fv(k.location,Z);break;case 4:s.vertexAttrib4fv(k.location,Z);break;default:s.vertexAttrib1fv(k.location,Z)}}}}_()}function A(){D();for(const y in n){const R=n[y];for(const w in R){const U=R[w];for(const N in U)h(U[N].object),delete U[N];delete R[w]}delete n[y]}}function P(y){if(n[y.id]===void 0)return;const R=n[y.id];for(const w in R){const U=R[w];for(const N in U)h(U[N].object),delete U[N];delete R[w]}delete n[y.id]}function C(y){for(const R in n){const w=n[R];if(w[y.id]===void 0)continue;const U=w[y.id];for(const N in U)h(U[N].object),delete U[N];delete w[y.id]}}function D(){b(),a=!0,r!==i&&(r=i,c(r.object))}function b(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:D,resetDefaultState:b,dispose:A,releaseStatesOfGeometry:P,releaseStatesOfProgram:C,initAttributes:x,enableAttribute:m,disableUnusedAttributes:_}}function qg(s,e,t){let n;function i(c){n=c}function r(c,h){s.drawArrays(n,c,h),t.update(h,n,1)}function a(c,h,d){d!==0&&(s.drawArraysInstanced(n,c,h,d),t.update(h,n,d))}function o(c,h,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,d);let p=0;for(let g=0;g<d;g++)p+=h[g];t.update(p,n,1)}function l(c,h,d,f){if(d===0)return;const p=e.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<c.length;g++)a(c[g],h[g],f[g]);else{p.multiDrawArraysInstancedWEBGL(n,c,0,h,0,f,0,d);let g=0;for(let x=0;x<d;x++)g+=h[x]*f[x];t.update(g,n,1)}}this.setMode=i,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function Kg(s,e,t,n){let i;function r(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){const C=e.get("EXT_texture_filter_anisotropic");i=s.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function a(C){return!(C!==Dn&&n.convert(C)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(C){const D=C===Qn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(C!==xi&&n.convert(C)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==Wn&&!D)}function l(C){if(C==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const d=t.logarithmicDepthBuffer===!0,f=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),p=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),g=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=s.getParameter(s.MAX_TEXTURE_SIZE),m=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),u=s.getParameter(s.MAX_VERTEX_ATTRIBS),_=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),M=s.getParameter(s.MAX_VARYING_VECTORS),v=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),A=g>0,P=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reverseDepthBuffer:f,maxTextures:p,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:u,maxVertexUniforms:_,maxVaryings:M,maxFragmentUniforms:v,vertexTextures:A,maxSamples:P}}function jg(s){const e=this;let t=null,n=0,i=!1,r=!1;const a=new Ii,o=new ut,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,f){const p=d.length!==0||f||n!==0||i;return i=f,n=d.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,f){t=h(d,f,0)},this.setState=function(d,f,p){const g=d.clippingPlanes,x=d.clipIntersection,m=d.clipShadows,u=s.get(d);if(!i||g===null||g.length===0||r&&!m)r?h(null):c();else{const _=r?0:n,M=_*4;let v=u.clippingState||null;l.value=v,v=h(g,f,M,p);for(let A=0;A!==M;++A)v[A]=t[A];u.clippingState=v,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(d,f,p,g){const x=d!==null?d.length:0;let m=null;if(x!==0){if(m=l.value,g!==!0||m===null){const u=p+x*4,_=f.matrixWorldInverse;o.getNormalMatrix(_),(m===null||m.length<u)&&(m=new Float32Array(u));for(let M=0,v=p;M!==x;++M,v+=4)a.copy(d[M]).applyMatrix4(_,o),a.normal.toArray(m,v),m[v+3]=a.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,m}}function $g(s){let e=new WeakMap;function t(a,o){return o===Ga?a.mapping=Vs:o===cl&&(a.mapping=Hs),a}function n(a){if(a&&a.isTexture){const o=a.mapping;if(o===Ga||o===cl)if(e.has(a)){const l=e.get(a).texture;return t(l,a.mapping)}else{const l=a.image;if(l&&l.height>0){const c=new vp(l.height);return c.fromEquirectangularTexture(s,a),e.set(a,c),a.addEventListener("dispose",i),t(c.texture,a.mapping)}else return null}}return a}function i(a){const o=a.target;o.removeEventListener("dispose",i);const l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}const Ls=4,Au=[.125,.215,.35,.446,.526,.582],Ji=20,Oo=new eo,Ru=new Ee;let Bo=null,ko=0,zo=0,Go=!1;const $i=(1+Math.sqrt(5))/2,Ts=1/$i,Cu=[new I(-$i,Ts,0),new I($i,Ts,0),new I(-Ts,0,$i),new I(Ts,0,$i),new I(0,$i,-Ts),new I(0,$i,Ts),new I(-1,1,-1),new I(1,1,-1),new I(-1,1,1),new I(1,1,1)];class Gl{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,i=100){Bo=this._renderer.getRenderTarget(),ko=this._renderer.getActiveCubeFace(),zo=this._renderer.getActiveMipmapLevel(),Go=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,n,i,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Iu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Lu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Bo,ko,zo),this._renderer.xr.enabled=Go,e.scissorTest=!1,Ma(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Vs||e.mapping===Hs?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Bo=this._renderer.getRenderTarget(),ko=this._renderer.getActiveCubeFace(),zo=this._renderer.getActiveMipmapLevel(),Go=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:bn,minFilter:bn,generateMipmaps:!1,type:Qn,format:Dn,colorSpace:xn,depthBuffer:!1},i=Pu(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Pu(e,t,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Zg(r)),this._blurMaterial=Jg(r,e,t)}return i}_compileMaterial(e){const t=new de(this._lodPlanes[0],e);this._renderer.compile(t,Oo)}_sceneToCubeUV(e,t,n,i){const o=new fn(90,1,t,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,d=h.autoClear,f=h.toneMapping;h.getClearColor(Ru),h.toneMapping=ki,h.autoClear=!1;const p=new At({name:"PMREM.Background",side:vn,depthWrite:!1,depthTest:!1}),g=new de(new De,p);let x=!1;const m=e.background;m?m.isColor&&(p.color.copy(m),e.background=null,x=!0):(p.color.copy(Ru),x=!0);for(let u=0;u<6;u++){const _=u%3;_===0?(o.up.set(0,l[u],0),o.lookAt(c[u],0,0)):_===1?(o.up.set(0,0,l[u]),o.lookAt(0,c[u],0)):(o.up.set(0,l[u],0),o.lookAt(0,0,c[u]));const M=this._cubeSize;Ma(i,_*M,u>2?M:0,M,M),h.setRenderTarget(i),x&&h.render(g,o),h.render(e,o)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=f,h.autoClear=d,e.background=m}_textureToCubeUV(e,t){const n=this._renderer,i=e.mapping===Vs||e.mapping===Hs;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Iu()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Lu());const r=i?this._cubemapMaterial:this._equirectMaterial,a=new de(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=e;const l=this._cubeSize;Ma(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(a,Oo)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;const i=this._lodPlanes.length;for(let r=1;r<i;r++){const a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=Cu[(i-r-1)%Cu.length];this._blur(e,r-1,r,a,o)}t.autoClear=n}_blur(e,t,n,i,r){const a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,i,"latitudinal",r),this._halfBlur(a,e,n,n,i,"longitudinal",r)}_halfBlur(e,t,n,i,r,a,o){const l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,d=new de(this._lodPlanes[i],c),f=c.uniforms,p=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*Ji-1),x=r/g,m=isFinite(r)?1+Math.floor(h*x):Ji;m>Ji&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Ji}`);const u=[];let _=0;for(let C=0;C<Ji;++C){const D=C/x,b=Math.exp(-D*D/2);u.push(b),C===0?_+=b:C<m&&(_+=2*b)}for(let C=0;C<u.length;C++)u[C]=u[C]/_;f.envMap.value=e.texture,f.samples.value=m,f.weights.value=u,f.latitudinal.value=a==="latitudinal",o&&(f.poleAxis.value=o);const{_lodMax:M}=this;f.dTheta.value=g,f.mipInt.value=M-n;const v=this._sizeLods[i],A=3*v*(i>M-Ls?i-M+Ls:0),P=4*(this._cubeSize-v);Ma(t,A,P,3*v,2*v),l.setRenderTarget(t),l.render(d,Oo)}}function Zg(s){const e=[],t=[],n=[];let i=s;const r=s-Ls+1+Au.length;for(let a=0;a<r;a++){const o=Math.pow(2,i);t.push(o);let l=1/o;a>s-Ls?l=Au[a-s+Ls-1]:a===0&&(l=0),n.push(l);const c=1/(o-2),h=-c,d=1+c,f=[h,h,d,h,d,d,h,h,d,d,h,d],p=6,g=6,x=3,m=2,u=1,_=new Float32Array(x*g*p),M=new Float32Array(m*g*p),v=new Float32Array(u*g*p);for(let P=0;P<p;P++){const C=P%3*2/3-1,D=P>2?0:-1,b=[C,D,0,C+2/3,D,0,C+2/3,D+1,0,C,D,0,C+2/3,D+1,0,C,D+1,0];_.set(b,x*g*P),M.set(f,m*g*P);const y=[P,P,P,P,P,P];v.set(y,u*g*P)}const A=new sn;A.setAttribute("position",new pn(_,x)),A.setAttribute("uv",new pn(M,m)),A.setAttribute("faceIndex",new pn(v,u)),e.push(A),i>Ls&&i--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Pu(s,e,t){const n=new Un(s,e,t);return n.texture.mapping=Za,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Ma(s,e,t,n,i){s.viewport.set(e,t,n,i),s.scissor.set(e,t,n,i)}function Jg(s,e,t){const n=new Float32Array(Ji),i=new I(0,1,0);return new Kt({name:"SphericalGaussianBlur",defines:{n:Ji,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:Sc(),fragmentShader:`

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
		`,blending:_i,depthTest:!1,depthWrite:!1})}function Lu(){return new Kt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Sc(),fragmentShader:`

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
		`,blending:_i,depthTest:!1,depthWrite:!1})}function Iu(){return new Kt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Sc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:_i,depthTest:!1,depthWrite:!1})}function Sc(){return`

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
	`}function Qg(s){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){const l=o.mapping,c=l===Ga||l===cl,h=l===Vs||l===Hs;if(c||h){let d=e.get(o);const f=d!==void 0?d.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==f)return t===null&&(t=new Gl(s)),d=c?t.fromEquirectangular(o,d):t.fromCubemap(o,d),d.texture.pmremVersion=o.pmremVersion,e.set(o,d),d.texture;if(d!==void 0)return d.texture;{const p=o.image;return c&&p&&p.height>0||h&&p&&i(p)?(t===null&&(t=new Gl(s)),d=c?t.fromEquirectangular(o):t.fromCubemap(o),d.texture.pmremVersion=o.pmremVersion,e.set(o,d),o.addEventListener("dispose",r),d.texture):null}}}return o}function i(o){let l=0;const c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function r(o){const l=o.target;l.removeEventListener("dispose",r);const c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:a}}function e_(s){const e={};function t(n){if(e[n]!==void 0)return e[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const i=t(n);return i===null&&Cs("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function t_(s,e,t,n){const i={},r=new WeakMap;function a(d){const f=d.target;f.index!==null&&e.remove(f.index);for(const g in f.attributes)e.remove(f.attributes[g]);f.removeEventListener("dispose",a),delete i[f.id];const p=r.get(f);p&&(e.remove(p),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function o(d,f){return i[f.id]===!0||(f.addEventListener("dispose",a),i[f.id]=!0,t.memory.geometries++),f}function l(d){const f=d.attributes;for(const p in f)e.update(f[p],s.ARRAY_BUFFER)}function c(d){const f=[],p=d.index,g=d.attributes.position;let x=0;if(p!==null){const _=p.array;x=p.version;for(let M=0,v=_.length;M<v;M+=3){const A=_[M+0],P=_[M+1],C=_[M+2];f.push(A,P,P,C,C,A)}}else if(g!==void 0){const _=g.array;x=g.version;for(let M=0,v=_.length/3-1;M<v;M+=3){const A=M+0,P=M+1,C=M+2;f.push(A,P,P,C,C,A)}}else return;const m=new(Gh(f)?Yh:Xh)(f,1);m.version=x;const u=r.get(d);u&&e.remove(u),r.set(d,m)}function h(d){const f=r.get(d);if(f){const p=d.index;p!==null&&f.version<p.version&&c(d)}else c(d);return r.get(d)}return{get:o,update:l,getWireframeAttribute:h}}function n_(s,e,t){let n;function i(f){n=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function l(f,p){s.drawElements(n,p,r,f*a),t.update(p,n,1)}function c(f,p,g){g!==0&&(s.drawElementsInstanced(n,p,r,f*a,g),t.update(p,n,g))}function h(f,p,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,r,f,0,g);let m=0;for(let u=0;u<g;u++)m+=p[u];t.update(m,n,1)}function d(f,p,g,x){if(g===0)return;const m=e.get("WEBGL_multi_draw");if(m===null)for(let u=0;u<f.length;u++)c(f[u]/a,p[u],x[u]);else{m.multiDrawElementsInstancedWEBGL(n,p,0,r,f,0,x,0,g);let u=0;for(let _=0;_<g;_++)u+=p[_]*x[_];t.update(u,n,1)}}this.setMode=i,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=d}function i_(s){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case s.TRIANGLES:t.triangles+=o*(r/3);break;case s.LINES:t.lines+=o*(r/2);break;case s.LINE_STRIP:t.lines+=o*(r-1);break;case s.LINE_LOOP:t.lines+=o*r;break;case s.POINTS:t.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function s_(s,e,t){const n=new WeakMap,i=new yt;function r(a,o,l){const c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0;let f=n.get(o);if(f===void 0||f.count!==d){let y=function(){D.dispose(),n.delete(o),o.removeEventListener("dispose",y)};var p=y;f!==void 0&&f.texture.dispose();const g=o.morphAttributes.position!==void 0,x=o.morphAttributes.normal!==void 0,m=o.morphAttributes.color!==void 0,u=o.morphAttributes.position||[],_=o.morphAttributes.normal||[],M=o.morphAttributes.color||[];let v=0;g===!0&&(v=1),x===!0&&(v=2),m===!0&&(v=3);let A=o.attributes.position.count*v,P=1;A>e.maxTextureSize&&(P=Math.ceil(A/e.maxTextureSize),A=e.maxTextureSize);const C=new Float32Array(A*P*4*d),D=new Hh(C,A,P,d);D.type=Wn,D.needsUpdate=!0;const b=v*4;for(let R=0;R<d;R++){const w=u[R],U=_[R],N=M[R],z=A*P*4*R;for(let G=0;G<w.count;G++){const X=G*b;g===!0&&(i.fromBufferAttribute(w,G),C[z+X+0]=i.x,C[z+X+1]=i.y,C[z+X+2]=i.z,C[z+X+3]=0),x===!0&&(i.fromBufferAttribute(U,G),C[z+X+4]=i.x,C[z+X+5]=i.y,C[z+X+6]=i.z,C[z+X+7]=0),m===!0&&(i.fromBufferAttribute(N,G),C[z+X+8]=i.x,C[z+X+9]=i.y,C[z+X+10]=i.z,C[z+X+11]=N.itemSize===4?i.w:1)}}f={count:d,texture:D,size:new Ke(A,P)},n.set(o,f),o.addEventListener("dispose",y)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",a.morphTexture,t);else{let g=0;for(let m=0;m<c.length;m++)g+=c[m];const x=o.morphTargetsRelative?1:1-g;l.getUniforms().setValue(s,"morphTargetBaseInfluence",x),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(s,"morphTargetsTextureSize",f.size)}return{update:r}}function r_(s,e,t,n){let i=new WeakMap;function r(l){const c=n.render.frame,h=l.geometry,d=e.get(l,h);if(i.get(d)!==c&&(e.update(d),i.set(d,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),i.get(l)!==c&&(t.update(l.instanceMatrix,s.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,s.ARRAY_BUFFER),i.set(l,c))),l.isSkinnedMesh){const f=l.skeleton;i.get(f)!==c&&(f.update(),i.set(f,c))}return d}function a(){i=new WeakMap}function o(l){const c=l.target;c.removeEventListener("dispose",o),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:a}}const hd=new jt,Du=new sd(1,1),dd=new Hh,fd=new ip,pd=new jh,Uu=[],Nu=[],Fu=new Float32Array(16),Ou=new Float32Array(9),Bu=new Float32Array(4);function ar(s,e,t){const n=s[0];if(n<=0||n>0)return s;const i=e*t;let r=Uu[i];if(r===void 0&&(r=new Float32Array(i),Uu[i]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,s[a].toArray(r,o)}return r}function $t(s,e){if(s.length!==e.length)return!1;for(let t=0,n=s.length;t<n;t++)if(s[t]!==e[t])return!1;return!0}function Zt(s,e){for(let t=0,n=e.length;t<n;t++)s[t]=e[t]}function to(s,e){let t=Nu[e];t===void 0&&(t=new Int32Array(e),Nu[e]=t);for(let n=0;n!==e;++n)t[n]=s.allocateTextureUnit();return t}function a_(s,e){const t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function o_(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if($t(t,e))return;s.uniform2fv(this.addr,e),Zt(t,e)}}function l_(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if($t(t,e))return;s.uniform3fv(this.addr,e),Zt(t,e)}}function c_(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if($t(t,e))return;s.uniform4fv(this.addr,e),Zt(t,e)}}function u_(s,e){const t=this.cache,n=e.elements;if(n===void 0){if($t(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),Zt(t,e)}else{if($t(t,n))return;Bu.set(n),s.uniformMatrix2fv(this.addr,!1,Bu),Zt(t,n)}}function h_(s,e){const t=this.cache,n=e.elements;if(n===void 0){if($t(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),Zt(t,e)}else{if($t(t,n))return;Ou.set(n),s.uniformMatrix3fv(this.addr,!1,Ou),Zt(t,n)}}function d_(s,e){const t=this.cache,n=e.elements;if(n===void 0){if($t(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),Zt(t,e)}else{if($t(t,n))return;Fu.set(n),s.uniformMatrix4fv(this.addr,!1,Fu),Zt(t,n)}}function f_(s,e){const t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function p_(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if($t(t,e))return;s.uniform2iv(this.addr,e),Zt(t,e)}}function m_(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if($t(t,e))return;s.uniform3iv(this.addr,e),Zt(t,e)}}function g_(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if($t(t,e))return;s.uniform4iv(this.addr,e),Zt(t,e)}}function __(s,e){const t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function v_(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if($t(t,e))return;s.uniform2uiv(this.addr,e),Zt(t,e)}}function x_(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if($t(t,e))return;s.uniform3uiv(this.addr,e),Zt(t,e)}}function M_(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if($t(t,e))return;s.uniform4uiv(this.addr,e),Zt(t,e)}}function y_(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?(Du.compareFunction=zh,r=Du):r=hd,t.setTexture2D(e||r,i)}function S_(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||fd,i)}function b_(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTextureCube(e||pd,i)}function T_(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||dd,i)}function E_(s){switch(s){case 5126:return a_;case 35664:return o_;case 35665:return l_;case 35666:return c_;case 35674:return u_;case 35675:return h_;case 35676:return d_;case 5124:case 35670:return f_;case 35667:case 35671:return p_;case 35668:case 35672:return m_;case 35669:case 35673:return g_;case 5125:return __;case 36294:return v_;case 36295:return x_;case 36296:return M_;case 35678:case 36198:case 36298:case 36306:case 35682:return y_;case 35679:case 36299:case 36307:return S_;case 35680:case 36300:case 36308:case 36293:return b_;case 36289:case 36303:case 36311:case 36292:return T_}}function w_(s,e){s.uniform1fv(this.addr,e)}function A_(s,e){const t=ar(e,this.size,2);s.uniform2fv(this.addr,t)}function R_(s,e){const t=ar(e,this.size,3);s.uniform3fv(this.addr,t)}function C_(s,e){const t=ar(e,this.size,4);s.uniform4fv(this.addr,t)}function P_(s,e){const t=ar(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function L_(s,e){const t=ar(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function I_(s,e){const t=ar(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function D_(s,e){s.uniform1iv(this.addr,e)}function U_(s,e){s.uniform2iv(this.addr,e)}function N_(s,e){s.uniform3iv(this.addr,e)}function F_(s,e){s.uniform4iv(this.addr,e)}function O_(s,e){s.uniform1uiv(this.addr,e)}function B_(s,e){s.uniform2uiv(this.addr,e)}function k_(s,e){s.uniform3uiv(this.addr,e)}function z_(s,e){s.uniform4uiv(this.addr,e)}function G_(s,e,t){const n=this.cache,i=e.length,r=to(t,i);$t(n,r)||(s.uniform1iv(this.addr,r),Zt(n,r));for(let a=0;a!==i;++a)t.setTexture2D(e[a]||hd,r[a])}function V_(s,e,t){const n=this.cache,i=e.length,r=to(t,i);$t(n,r)||(s.uniform1iv(this.addr,r),Zt(n,r));for(let a=0;a!==i;++a)t.setTexture3D(e[a]||fd,r[a])}function H_(s,e,t){const n=this.cache,i=e.length,r=to(t,i);$t(n,r)||(s.uniform1iv(this.addr,r),Zt(n,r));for(let a=0;a!==i;++a)t.setTextureCube(e[a]||pd,r[a])}function W_(s,e,t){const n=this.cache,i=e.length,r=to(t,i);$t(n,r)||(s.uniform1iv(this.addr,r),Zt(n,r));for(let a=0;a!==i;++a)t.setTexture2DArray(e[a]||dd,r[a])}function X_(s){switch(s){case 5126:return w_;case 35664:return A_;case 35665:return R_;case 35666:return C_;case 35674:return P_;case 35675:return L_;case 35676:return I_;case 5124:case 35670:return D_;case 35667:case 35671:return U_;case 35668:case 35672:return N_;case 35669:case 35673:return F_;case 5125:return O_;case 36294:return B_;case 36295:return k_;case 36296:return z_;case 35678:case 36198:case 36298:case 36306:case 35682:return G_;case 35679:case 36299:case 36307:return V_;case 35680:case 36300:case 36308:case 36293:return H_;case 36289:case 36303:case 36311:case 36292:return W_}}class Y_{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=E_(t.type)}}class q_{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=X_(t.type)}}class K_{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const i=this.seq;for(let r=0,a=i.length;r!==a;++r){const o=i[r];o.setValue(e,t[o.id],n)}}}const Vo=/(\w+)(\])?(\[|\.)?/g;function ku(s,e){s.seq.push(e),s.map[e.id]=e}function j_(s,e,t){const n=s.name,i=n.length;for(Vo.lastIndex=0;;){const r=Vo.exec(n),a=Vo.lastIndex;let o=r[1];const l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===i){ku(t,c===void 0?new Y_(o,s,e):new q_(o,s,e));break}else{let d=t.map[o];d===void 0&&(d=new K_(o),ku(t,d)),t=d}}}class Fa{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){const r=e.getActiveUniform(t,i),a=e.getUniformLocation(t,r.name);j_(r,a,this)}}setValue(e,t,n,i){const r=this.map[t];r!==void 0&&r.setValue(e,n,i)}setOptional(e,t,n){const i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let r=0,a=t.length;r!==a;++r){const o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,i)}}static seqWithValue(e,t){const n=[];for(let i=0,r=e.length;i!==r;++i){const a=e[i];a.id in t&&n.push(a)}return n}}function zu(s,e,t){const n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),n}const $_=37297;let Z_=0;function J_(s,e){const t=s.split(`
`),n=[],i=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=i;a<r;a++){const o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}const Gu=new ut;function Q_(s){xt._getMatrix(Gu,xt.workingColorSpace,s);const e=`mat3( ${Gu.elements.map(t=>t.toFixed(4))} )`;switch(xt.getTransfer(s)){case Ha:return[e,"LinearTransferOETF"];case Ct:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function Vu(s,e,t){const n=s.getShaderParameter(e,s.COMPILE_STATUS),i=s.getShaderInfoLog(e).trim();if(n&&i==="")return"";const r=/ERROR: 0:(\d+)/.exec(i);if(r){const a=parseInt(r[1]);return t.toUpperCase()+`

`+i+`

`+J_(s.getShaderSource(e),a)}else return i}function ev(s,e){const t=Q_(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function tv(s,e){let t;switch(e){case Sh:t="Linear";break;case bh:t="Reinhard";break;case Th:t="Cineon";break;case sc:t="ACESFilmic";break;case Eh:t="AgX";break;case wh:t="Neutral";break;case vf:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const ya=new I;function nv(){xt.getLuminanceCoefficients(ya);const s=ya.x.toFixed(4),e=ya.y.toFixed(4),t=ya.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function iv(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Rr).join(`
`)}function sv(s){const e=[];for(const t in s){const n=s[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function rv(s,e){const t={},n=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const r=s.getActiveAttrib(e,i),a=r.name;let o=1;r.type===s.FLOAT_MAT2&&(o=2),r.type===s.FLOAT_MAT3&&(o=3),r.type===s.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:s.getAttribLocation(e,a),locationSize:o}}return t}function Rr(s){return s!==""}function Hu(s,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Wu(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const av=/^[ \t]*#include +<([\w\d./]+)>/gm;function Vl(s){return s.replace(av,lv)}const ov=new Map;function lv(s,e){let t=dt[e];if(t===void 0){const n=ov.get(e);if(n!==void 0)t=dt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Vl(t)}const cv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Xu(s){return s.replace(cv,uv)}function uv(s,e,t,n){let i="";for(let r=parseInt(e);r<parseInt(t);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function Yu(s){let e=`precision ${s.precision} float;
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
	`;return s.precision==="highp"?e+=`
#define HIGH_PRECISION`:s.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function hv(s){let e="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===xh?e="SHADOWMAP_TYPE_PCF":s.shadowMapType===Mh?e="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===di&&(e="SHADOWMAP_TYPE_VSM"),e}function dv(s){let e="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case Vs:case Hs:e="ENVMAP_TYPE_CUBE";break;case Za:e="ENVMAP_TYPE_CUBE_UV";break}return e}function fv(s){let e="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case Hs:e="ENVMAP_MODE_REFRACTION";break}return e}function pv(s){let e="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case yh:e="ENVMAP_BLENDING_MULTIPLY";break;case gf:e="ENVMAP_BLENDING_MIX";break;case _f:e="ENVMAP_BLENDING_ADD";break}return e}function mv(s){const e=s.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function gv(s,e,t,n){const i=s.getContext(),r=t.defines;let a=t.vertexShader,o=t.fragmentShader;const l=hv(t),c=dv(t),h=fv(t),d=pv(t),f=mv(t),p=iv(t),g=sv(r),x=i.createProgram();let m,u,_=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Rr).join(`
`),m.length>0&&(m+=`
`),u=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Rr).join(`
`),u.length>0&&(u+=`
`)):(m=[Yu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Rr).join(`
`),u=[Yu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+d:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ki?"#define TONE_MAPPING":"",t.toneMapping!==ki?dt.tonemapping_pars_fragment:"",t.toneMapping!==ki?tv("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",dt.colorspace_pars_fragment,ev("linearToOutputTexel",t.outputColorSpace),nv(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Rr).join(`
`)),a=Vl(a),a=Hu(a,t),a=Wu(a,t),o=Vl(o),o=Hu(o,t),o=Wu(o,t),a=Xu(a),o=Xu(o),t.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,u=["#define varying in",t.glslVersion===Bc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Bc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+u);const M=_+m+a,v=_+u+o,A=zu(i,i.VERTEX_SHADER,M),P=zu(i,i.FRAGMENT_SHADER,v);i.attachShader(x,A),i.attachShader(x,P),t.index0AttributeName!==void 0?i.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(x,0,"position"),i.linkProgram(x);function C(R){if(s.debug.checkShaderErrors){const w=i.getProgramInfoLog(x).trim(),U=i.getShaderInfoLog(A).trim(),N=i.getShaderInfoLog(P).trim();let z=!0,G=!0;if(i.getProgramParameter(x,i.LINK_STATUS)===!1)if(z=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,x,A,P);else{const X=Vu(i,A,"vertex"),k=Vu(i,P,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(x,i.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+w+`
`+X+`
`+k)}else w!==""?console.warn("THREE.WebGLProgram: Program Info Log:",w):(U===""||N==="")&&(G=!1);G&&(R.diagnostics={runnable:z,programLog:w,vertexShader:{log:U,prefix:m},fragmentShader:{log:N,prefix:u}})}i.deleteShader(A),i.deleteShader(P),D=new Fa(i,x),b=rv(i,x)}let D;this.getUniforms=function(){return D===void 0&&C(this),D};let b;this.getAttributes=function(){return b===void 0&&C(this),b};let y=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=i.getProgramParameter(x,$_)),y},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Z_++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=A,this.fragmentShader=P,this}let _v=0;class vv{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,n=e.fragmentShader,i=this._getShaderStage(t),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(i)===!1&&(a.add(i),i.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new xv(e),t.set(e,n)),n}}class xv{constructor(e){this.id=_v++,this.code=e,this.usedTimes=0}}function Mv(s,e,t,n,i,r,a){const o=new fc,l=new vv,c=new Set,h=[],d=i.logarithmicDepthBuffer,f=i.vertexTextures;let p=i.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(b){return c.add(b),b===0?"uv":`uv${b}`}function m(b,y,R,w,U){const N=w.fog,z=U.geometry,G=b.isMeshStandardMaterial?w.environment:null,X=(b.isMeshStandardMaterial?t:e).get(b.envMap||G),k=X&&X.mapping===Za?X.image.height:null,$=g[b.type];b.precision!==null&&(p=i.getMaxPrecision(b.precision),p!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",p,"instead."));const Z=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,se=Z!==void 0?Z.length:0;let _e=0;z.morphAttributes.position!==void 0&&(_e=1),z.morphAttributes.normal!==void 0&&(_e=2),z.morphAttributes.color!==void 0&&(_e=3);let Ne,K,ie,ne;if($){const pt=Jn[$];Ne=pt.vertexShader,K=pt.fragmentShader}else Ne=b.vertexShader,K=b.fragmentShader,l.update(b),ie=l.getVertexShaderID(b),ne=l.getFragmentShaderID(b);const he=s.getRenderTarget(),Ue=s.state.buffers.depth.getReversed(),ze=U.isInstancedMesh===!0,ke=U.isBatchedMesh===!0,Ze=!!b.map,we=!!b.matcap,je=!!X,F=!!b.aoMap,St=!!b.lightMap,We=!!b.bumpMap,Je=!!b.normalMap,xe=!!b.displacementMap,rt=!!b.emissiveMap,Ie=!!b.metalnessMap,L=!!b.roughnessMap,T=b.anisotropy>0,Y=b.clearcoat>0,te=b.dispersion>0,le=b.iridescence>0,ee=b.sheen>0,Ge=b.transmission>0,Te=T&&!!b.anisotropyMap,ye=Y&&!!b.clearcoatMap,He=Y&&!!b.clearcoatNormalMap,Q=Y&&!!b.clearcoatRoughnessMap,Se=le&&!!b.iridescenceMap,Ye=le&&!!b.iridescenceThicknessMap,Qe=ee&&!!b.sheenColorMap,Oe=ee&&!!b.sheenRoughnessMap,ae=!!b.specularMap,fe=!!b.specularColorMap,J=!!b.specularIntensityMap,O=Ge&&!!b.transmissionMap,ue=Ge&&!!b.thicknessMap,B=!!b.gradientMap,W=!!b.alphaMap,pe=b.alphaTest>0,ve=!!b.alphaHash,Xe=!!b.extensions;let ft=ki;b.toneMapped&&(he===null||he.isXRRenderTarget===!0)&&(ft=s.toneMapping);const Dt={shaderID:$,shaderType:b.type,shaderName:b.name,vertexShader:Ne,fragmentShader:K,defines:b.defines,customVertexShaderID:ie,customFragmentShaderID:ne,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:p,batching:ke,batchingColor:ke&&U._colorsTexture!==null,instancing:ze,instancingColor:ze&&U.instanceColor!==null,instancingMorph:ze&&U.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:he===null?s.outputColorSpace:he.isXRRenderTarget===!0?he.texture.colorSpace:xn,alphaToCoverage:!!b.alphaToCoverage,map:Ze,matcap:we,envMap:je,envMapMode:je&&X.mapping,envMapCubeUVHeight:k,aoMap:F,lightMap:St,bumpMap:We,normalMap:Je,displacementMap:f&&xe,emissiveMap:rt,normalMapObjectSpace:Je&&b.normalMapType===Tf,normalMapTangentSpace:Je&&b.normalMapType===kh,metalnessMap:Ie,roughnessMap:L,anisotropy:T,anisotropyMap:Te,clearcoat:Y,clearcoatMap:ye,clearcoatNormalMap:He,clearcoatRoughnessMap:Q,dispersion:te,iridescence:le,iridescenceMap:Se,iridescenceThicknessMap:Ye,sheen:ee,sheenColorMap:Qe,sheenRoughnessMap:Oe,specularMap:ae,specularColorMap:fe,specularIntensityMap:J,transmission:Ge,transmissionMap:O,thicknessMap:ue,gradientMap:B,opaque:b.transparent===!1&&b.blending===Ns&&b.alphaToCoverage===!1,alphaMap:W,alphaTest:pe,alphaHash:ve,combine:b.combine,mapUv:Ze&&x(b.map.channel),aoMapUv:F&&x(b.aoMap.channel),lightMapUv:St&&x(b.lightMap.channel),bumpMapUv:We&&x(b.bumpMap.channel),normalMapUv:Je&&x(b.normalMap.channel),displacementMapUv:xe&&x(b.displacementMap.channel),emissiveMapUv:rt&&x(b.emissiveMap.channel),metalnessMapUv:Ie&&x(b.metalnessMap.channel),roughnessMapUv:L&&x(b.roughnessMap.channel),anisotropyMapUv:Te&&x(b.anisotropyMap.channel),clearcoatMapUv:ye&&x(b.clearcoatMap.channel),clearcoatNormalMapUv:He&&x(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Q&&x(b.clearcoatRoughnessMap.channel),iridescenceMapUv:Se&&x(b.iridescenceMap.channel),iridescenceThicknessMapUv:Ye&&x(b.iridescenceThicknessMap.channel),sheenColorMapUv:Qe&&x(b.sheenColorMap.channel),sheenRoughnessMapUv:Oe&&x(b.sheenRoughnessMap.channel),specularMapUv:ae&&x(b.specularMap.channel),specularColorMapUv:fe&&x(b.specularColorMap.channel),specularIntensityMapUv:J&&x(b.specularIntensityMap.channel),transmissionMapUv:O&&x(b.transmissionMap.channel),thicknessMapUv:ue&&x(b.thicknessMap.channel),alphaMapUv:W&&x(b.alphaMap.channel),vertexTangents:!!z.attributes.tangent&&(Je||T),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!z.attributes.uv&&(Ze||W),fog:!!N,useFog:b.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:b.flatShading===!0,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:d,reverseDepthBuffer:Ue,skinning:U.isSkinnedMesh===!0,morphTargets:z.morphAttributes.position!==void 0,morphNormals:z.morphAttributes.normal!==void 0,morphColors:z.morphAttributes.color!==void 0,morphTargetsCount:se,morphTextureStride:_e,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:b.dithering,shadowMapEnabled:s.shadowMap.enabled&&R.length>0,shadowMapType:s.shadowMap.type,toneMapping:ft,decodeVideoTexture:Ze&&b.map.isVideoTexture===!0&&xt.getTransfer(b.map.colorSpace)===Ct,decodeVideoTextureEmissive:rt&&b.emissiveMap.isVideoTexture===!0&&xt.getTransfer(b.emissiveMap.colorSpace)===Ct,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===zn,flipSided:b.side===vn,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:Xe&&b.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Xe&&b.extensions.multiDraw===!0||ke)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return Dt.vertexUv1s=c.has(1),Dt.vertexUv2s=c.has(2),Dt.vertexUv3s=c.has(3),c.clear(),Dt}function u(b){const y=[];if(b.shaderID?y.push(b.shaderID):(y.push(b.customVertexShaderID),y.push(b.customFragmentShaderID)),b.defines!==void 0)for(const R in b.defines)y.push(R),y.push(b.defines[R]);return b.isRawShaderMaterial===!1&&(_(y,b),M(y,b),y.push(s.outputColorSpace)),y.push(b.customProgramCacheKey),y.join()}function _(b,y){b.push(y.precision),b.push(y.outputColorSpace),b.push(y.envMapMode),b.push(y.envMapCubeUVHeight),b.push(y.mapUv),b.push(y.alphaMapUv),b.push(y.lightMapUv),b.push(y.aoMapUv),b.push(y.bumpMapUv),b.push(y.normalMapUv),b.push(y.displacementMapUv),b.push(y.emissiveMapUv),b.push(y.metalnessMapUv),b.push(y.roughnessMapUv),b.push(y.anisotropyMapUv),b.push(y.clearcoatMapUv),b.push(y.clearcoatNormalMapUv),b.push(y.clearcoatRoughnessMapUv),b.push(y.iridescenceMapUv),b.push(y.iridescenceThicknessMapUv),b.push(y.sheenColorMapUv),b.push(y.sheenRoughnessMapUv),b.push(y.specularMapUv),b.push(y.specularColorMapUv),b.push(y.specularIntensityMapUv),b.push(y.transmissionMapUv),b.push(y.thicknessMapUv),b.push(y.combine),b.push(y.fogExp2),b.push(y.sizeAttenuation),b.push(y.morphTargetsCount),b.push(y.morphAttributeCount),b.push(y.numDirLights),b.push(y.numPointLights),b.push(y.numSpotLights),b.push(y.numSpotLightMaps),b.push(y.numHemiLights),b.push(y.numRectAreaLights),b.push(y.numDirLightShadows),b.push(y.numPointLightShadows),b.push(y.numSpotLightShadows),b.push(y.numSpotLightShadowsWithMaps),b.push(y.numLightProbes),b.push(y.shadowMapType),b.push(y.toneMapping),b.push(y.numClippingPlanes),b.push(y.numClipIntersection),b.push(y.depthPacking)}function M(b,y){o.disableAll(),y.supportsVertexTextures&&o.enable(0),y.instancing&&o.enable(1),y.instancingColor&&o.enable(2),y.instancingMorph&&o.enable(3),y.matcap&&o.enable(4),y.envMap&&o.enable(5),y.normalMapObjectSpace&&o.enable(6),y.normalMapTangentSpace&&o.enable(7),y.clearcoat&&o.enable(8),y.iridescence&&o.enable(9),y.alphaTest&&o.enable(10),y.vertexColors&&o.enable(11),y.vertexAlphas&&o.enable(12),y.vertexUv1s&&o.enable(13),y.vertexUv2s&&o.enable(14),y.vertexUv3s&&o.enable(15),y.vertexTangents&&o.enable(16),y.anisotropy&&o.enable(17),y.alphaHash&&o.enable(18),y.batching&&o.enable(19),y.dispersion&&o.enable(20),y.batchingColor&&o.enable(21),b.push(o.mask),o.disableAll(),y.fog&&o.enable(0),y.useFog&&o.enable(1),y.flatShading&&o.enable(2),y.logarithmicDepthBuffer&&o.enable(3),y.reverseDepthBuffer&&o.enable(4),y.skinning&&o.enable(5),y.morphTargets&&o.enable(6),y.morphNormals&&o.enable(7),y.morphColors&&o.enable(8),y.premultipliedAlpha&&o.enable(9),y.shadowMapEnabled&&o.enable(10),y.doubleSided&&o.enable(11),y.flipSided&&o.enable(12),y.useDepthPacking&&o.enable(13),y.dithering&&o.enable(14),y.transmission&&o.enable(15),y.sheen&&o.enable(16),y.opaque&&o.enable(17),y.pointsUvs&&o.enable(18),y.decodeVideoTexture&&o.enable(19),y.decodeVideoTextureEmissive&&o.enable(20),y.alphaToCoverage&&o.enable(21),b.push(o.mask)}function v(b){const y=g[b.type];let R;if(y){const w=Jn[y];R=Ks.clone(w.uniforms)}else R=b.uniforms;return R}function A(b,y){let R;for(let w=0,U=h.length;w<U;w++){const N=h[w];if(N.cacheKey===y){R=N,++R.usedTimes;break}}return R===void 0&&(R=new gv(s,y,b,r),h.push(R)),R}function P(b){if(--b.usedTimes===0){const y=h.indexOf(b);h[y]=h[h.length-1],h.pop(),b.destroy()}}function C(b){l.remove(b)}function D(){l.dispose()}return{getParameters:m,getProgramCacheKey:u,getUniforms:v,acquireProgram:A,releaseProgram:P,releaseShaderCache:C,programs:h,dispose:D}}function yv(){let s=new WeakMap;function e(a){return s.has(a)}function t(a){let o=s.get(a);return o===void 0&&(o={},s.set(a,o)),o}function n(a){s.delete(a)}function i(a,o,l){s.get(a)[o]=l}function r(){s=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:r}}function Sv(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.z!==e.z?s.z-e.z:s.id-e.id}function qu(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function Ku(){const s=[];let e=0;const t=[],n=[],i=[];function r(){e=0,t.length=0,n.length=0,i.length=0}function a(d,f,p,g,x,m){let u=s[e];return u===void 0?(u={id:d.id,object:d,geometry:f,material:p,groupOrder:g,renderOrder:d.renderOrder,z:x,group:m},s[e]=u):(u.id=d.id,u.object=d,u.geometry=f,u.material=p,u.groupOrder=g,u.renderOrder=d.renderOrder,u.z=x,u.group=m),e++,u}function o(d,f,p,g,x,m){const u=a(d,f,p,g,x,m);p.transmission>0?n.push(u):p.transparent===!0?i.push(u):t.push(u)}function l(d,f,p,g,x,m){const u=a(d,f,p,g,x,m);p.transmission>0?n.unshift(u):p.transparent===!0?i.unshift(u):t.unshift(u)}function c(d,f){t.length>1&&t.sort(d||Sv),n.length>1&&n.sort(f||qu),i.length>1&&i.sort(f||qu)}function h(){for(let d=e,f=s.length;d<f;d++){const p=s[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:i,init:r,push:o,unshift:l,finish:h,sort:c}}function bv(){let s=new WeakMap;function e(n,i){const r=s.get(n);let a;return r===void 0?(a=new Ku,s.set(n,[a])):i>=r.length?(a=new Ku,r.push(a)):a=r[i],a}function t(){s=new WeakMap}return{get:e,dispose:t}}function Tv(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new I,color:new Ee};break;case"SpotLight":t={position:new I,direction:new I,color:new Ee,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new I,color:new Ee,distance:0,decay:0};break;case"HemisphereLight":t={direction:new I,skyColor:new Ee,groundColor:new Ee};break;case"RectAreaLight":t={color:new Ee,position:new I,halfWidth:new I,halfHeight:new I};break}return s[e.id]=t,t}}}function Ev(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ke};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ke};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ke,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}let wv=0;function Av(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function Rv(s){const e=new Tv,t=Ev(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new I);const i=new I,r=new st,a=new st;function o(c){let h=0,d=0,f=0;for(let b=0;b<9;b++)n.probe[b].set(0,0,0);let p=0,g=0,x=0,m=0,u=0,_=0,M=0,v=0,A=0,P=0,C=0;c.sort(Av);for(let b=0,y=c.length;b<y;b++){const R=c[b],w=R.color,U=R.intensity,N=R.distance,z=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)h+=w.r*U,d+=w.g*U,f+=w.b*U;else if(R.isLightProbe){for(let G=0;G<9;G++)n.probe[G].addScaledVector(R.sh.coefficients[G],U);C++}else if(R.isDirectionalLight){const G=e.get(R);if(G.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){const X=R.shadow,k=t.get(R);k.shadowIntensity=X.intensity,k.shadowBias=X.bias,k.shadowNormalBias=X.normalBias,k.shadowRadius=X.radius,k.shadowMapSize=X.mapSize,n.directionalShadow[p]=k,n.directionalShadowMap[p]=z,n.directionalShadowMatrix[p]=R.shadow.matrix,_++}n.directional[p]=G,p++}else if(R.isSpotLight){const G=e.get(R);G.position.setFromMatrixPosition(R.matrixWorld),G.color.copy(w).multiplyScalar(U),G.distance=N,G.coneCos=Math.cos(R.angle),G.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),G.decay=R.decay,n.spot[x]=G;const X=R.shadow;if(R.map&&(n.spotLightMap[A]=R.map,A++,X.updateMatrices(R),R.castShadow&&P++),n.spotLightMatrix[x]=X.matrix,R.castShadow){const k=t.get(R);k.shadowIntensity=X.intensity,k.shadowBias=X.bias,k.shadowNormalBias=X.normalBias,k.shadowRadius=X.radius,k.shadowMapSize=X.mapSize,n.spotShadow[x]=k,n.spotShadowMap[x]=z,v++}x++}else if(R.isRectAreaLight){const G=e.get(R);G.color.copy(w).multiplyScalar(U),G.halfWidth.set(R.width*.5,0,0),G.halfHeight.set(0,R.height*.5,0),n.rectArea[m]=G,m++}else if(R.isPointLight){const G=e.get(R);if(G.color.copy(R.color).multiplyScalar(R.intensity),G.distance=R.distance,G.decay=R.decay,R.castShadow){const X=R.shadow,k=t.get(R);k.shadowIntensity=X.intensity,k.shadowBias=X.bias,k.shadowNormalBias=X.normalBias,k.shadowRadius=X.radius,k.shadowMapSize=X.mapSize,k.shadowCameraNear=X.camera.near,k.shadowCameraFar=X.camera.far,n.pointShadow[g]=k,n.pointShadowMap[g]=z,n.pointShadowMatrix[g]=R.shadow.matrix,M++}n.point[g]=G,g++}else if(R.isHemisphereLight){const G=e.get(R);G.skyColor.copy(R.color).multiplyScalar(U),G.groundColor.copy(R.groundColor).multiplyScalar(U),n.hemi[u]=G,u++}}m>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Re.LTC_FLOAT_1,n.rectAreaLTC2=Re.LTC_FLOAT_2):(n.rectAreaLTC1=Re.LTC_HALF_1,n.rectAreaLTC2=Re.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=f;const D=n.hash;(D.directionalLength!==p||D.pointLength!==g||D.spotLength!==x||D.rectAreaLength!==m||D.hemiLength!==u||D.numDirectionalShadows!==_||D.numPointShadows!==M||D.numSpotShadows!==v||D.numSpotMaps!==A||D.numLightProbes!==C)&&(n.directional.length=p,n.spot.length=x,n.rectArea.length=m,n.point.length=g,n.hemi.length=u,n.directionalShadow.length=_,n.directionalShadowMap.length=_,n.pointShadow.length=M,n.pointShadowMap.length=M,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=_,n.pointShadowMatrix.length=M,n.spotLightMatrix.length=v+A-P,n.spotLightMap.length=A,n.numSpotLightShadowsWithMaps=P,n.numLightProbes=C,D.directionalLength=p,D.pointLength=g,D.spotLength=x,D.rectAreaLength=m,D.hemiLength=u,D.numDirectionalShadows=_,D.numPointShadows=M,D.numSpotShadows=v,D.numSpotMaps=A,D.numLightProbes=C,n.version=wv++)}function l(c,h){let d=0,f=0,p=0,g=0,x=0;const m=h.matrixWorldInverse;for(let u=0,_=c.length;u<_;u++){const M=c[u];if(M.isDirectionalLight){const v=n.directional[d];v.direction.setFromMatrixPosition(M.matrixWorld),i.setFromMatrixPosition(M.target.matrixWorld),v.direction.sub(i),v.direction.transformDirection(m),d++}else if(M.isSpotLight){const v=n.spot[p];v.position.setFromMatrixPosition(M.matrixWorld),v.position.applyMatrix4(m),v.direction.setFromMatrixPosition(M.matrixWorld),i.setFromMatrixPosition(M.target.matrixWorld),v.direction.sub(i),v.direction.transformDirection(m),p++}else if(M.isRectAreaLight){const v=n.rectArea[g];v.position.setFromMatrixPosition(M.matrixWorld),v.position.applyMatrix4(m),a.identity(),r.copy(M.matrixWorld),r.premultiply(m),a.extractRotation(r),v.halfWidth.set(M.width*.5,0,0),v.halfHeight.set(0,M.height*.5,0),v.halfWidth.applyMatrix4(a),v.halfHeight.applyMatrix4(a),g++}else if(M.isPointLight){const v=n.point[f];v.position.setFromMatrixPosition(M.matrixWorld),v.position.applyMatrix4(m),f++}else if(M.isHemisphereLight){const v=n.hemi[x];v.direction.setFromMatrixPosition(M.matrixWorld),v.direction.transformDirection(m),x++}}}return{setup:o,setupView:l,state:n}}function ju(s){const e=new Rv(s),t=[],n=[];function i(h){c.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function a(h){n.push(h)}function o(){e.setup(t)}function l(h){e.setupView(t,h)}const c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:i,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function Cv(s){let e=new WeakMap;function t(i,r=0){const a=e.get(i);let o;return a===void 0?(o=new ju(s),e.set(i,[o])):r>=a.length?(o=new ju(s),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}const Pv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Lv=`uniform sampler2D shadow_pass;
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
}`;function Iv(s,e,t){let n=new gc;const i=new Ke,r=new Ke,a=new yt,o=new Lp({depthPacking:bf}),l=new Ip,c={},h=t.maxTextureSize,d={[ei]:vn,[vn]:ei,[zn]:zn},f=new Kt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ke},radius:{value:4}},vertexShader:Pv,fragmentShader:Lv}),p=f.clone();p.defines.HORIZONTAL_PASS=1;const g=new sn;g.setAttribute("position",new pn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const x=new de(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=xh;let u=this.type;this.render=function(P,C,D){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||P.length===0)return;const b=s.getRenderTarget(),y=s.getActiveCubeFace(),R=s.getActiveMipmapLevel(),w=s.state;w.setBlending(_i),w.buffers.color.setClear(1,1,1,1),w.buffers.depth.setTest(!0),w.setScissorTest(!1);const U=u!==di&&this.type===di,N=u===di&&this.type!==di;for(let z=0,G=P.length;z<G;z++){const X=P[z],k=X.shadow;if(k===void 0){console.warn("THREE.WebGLShadowMap:",X,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;i.copy(k.mapSize);const $=k.getFrameExtents();if(i.multiply($),r.copy(k.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/$.x),i.x=r.x*$.x,k.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/$.y),i.y=r.y*$.y,k.mapSize.y=r.y)),k.map===null||U===!0||N===!0){const se=this.type!==di?{minFilter:zt,magFilter:zt}:{};k.map!==null&&k.map.dispose(),k.map=new Un(i.x,i.y,se),k.map.texture.name=X.name+".shadowMap",k.camera.updateProjectionMatrix()}s.setRenderTarget(k.map),s.clear();const Z=k.getViewportCount();for(let se=0;se<Z;se++){const _e=k.getViewport(se);a.set(r.x*_e.x,r.y*_e.y,r.x*_e.z,r.y*_e.w),w.viewport(a),k.updateMatrices(X,se),n=k.getFrustum(),v(C,D,k.camera,X,this.type)}k.isPointLightShadow!==!0&&this.type===di&&_(k,D),k.needsUpdate=!1}u=this.type,m.needsUpdate=!1,s.setRenderTarget(b,y,R)};function _(P,C){const D=e.update(x);f.defines.VSM_SAMPLES!==P.blurSamples&&(f.defines.VSM_SAMPLES=P.blurSamples,p.defines.VSM_SAMPLES=P.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),P.mapPass===null&&(P.mapPass=new Un(i.x,i.y)),f.uniforms.shadow_pass.value=P.map.texture,f.uniforms.resolution.value=P.mapSize,f.uniforms.radius.value=P.radius,s.setRenderTarget(P.mapPass),s.clear(),s.renderBufferDirect(C,null,D,f,x,null),p.uniforms.shadow_pass.value=P.mapPass.texture,p.uniforms.resolution.value=P.mapSize,p.uniforms.radius.value=P.radius,s.setRenderTarget(P.map),s.clear(),s.renderBufferDirect(C,null,D,p,x,null)}function M(P,C,D,b){let y=null;const R=D.isPointLight===!0?P.customDistanceMaterial:P.customDepthMaterial;if(R!==void 0)y=R;else if(y=D.isPointLight===!0?l:o,s.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0){const w=y.uuid,U=C.uuid;let N=c[w];N===void 0&&(N={},c[w]=N);let z=N[U];z===void 0&&(z=y.clone(),N[U]=z,C.addEventListener("dispose",A)),y=z}if(y.visible=C.visible,y.wireframe=C.wireframe,b===di?y.side=C.shadowSide!==null?C.shadowSide:C.side:y.side=C.shadowSide!==null?C.shadowSide:d[C.side],y.alphaMap=C.alphaMap,y.alphaTest=C.alphaTest,y.map=C.map,y.clipShadows=C.clipShadows,y.clippingPlanes=C.clippingPlanes,y.clipIntersection=C.clipIntersection,y.displacementMap=C.displacementMap,y.displacementScale=C.displacementScale,y.displacementBias=C.displacementBias,y.wireframeLinewidth=C.wireframeLinewidth,y.linewidth=C.linewidth,D.isPointLight===!0&&y.isMeshDistanceMaterial===!0){const w=s.properties.get(y);w.light=D}return y}function v(P,C,D,b,y){if(P.visible===!1)return;if(P.layers.test(C.layers)&&(P.isMesh||P.isLine||P.isPoints)&&(P.castShadow||P.receiveShadow&&y===di)&&(!P.frustumCulled||n.intersectsObject(P))){P.modelViewMatrix.multiplyMatrices(D.matrixWorldInverse,P.matrixWorld);const U=e.update(P),N=P.material;if(Array.isArray(N)){const z=U.groups;for(let G=0,X=z.length;G<X;G++){const k=z[G],$=N[k.materialIndex];if($&&$.visible){const Z=M(P,$,b,y);P.onBeforeShadow(s,P,C,D,U,Z,k),s.renderBufferDirect(D,null,U,Z,P,k),P.onAfterShadow(s,P,C,D,U,Z,k)}}}else if(N.visible){const z=M(P,N,b,y);P.onBeforeShadow(s,P,C,D,U,z,null),s.renderBufferDirect(D,null,U,z,P,null),P.onAfterShadow(s,P,C,D,U,z,null)}}const w=P.children;for(let U=0,N=w.length;U<N;U++)v(w[U],C,D,b,y)}function A(P){P.target.removeEventListener("dispose",A);for(const D in c){const b=c[D],y=P.target.uuid;y in b&&(b[y].dispose(),delete b[y])}}}const Dv={[nl]:il,[sl]:ol,[rl]:ll,[Gs]:al,[il]:nl,[ol]:sl,[ll]:rl,[al]:Gs};function Uv(s,e){function t(){let O=!1;const ue=new yt;let B=null;const W=new yt(0,0,0,0);return{setMask:function(pe){B!==pe&&!O&&(s.colorMask(pe,pe,pe,pe),B=pe)},setLocked:function(pe){O=pe},setClear:function(pe,ve,Xe,ft,Dt){Dt===!0&&(pe*=ft,ve*=ft,Xe*=ft),ue.set(pe,ve,Xe,ft),W.equals(ue)===!1&&(s.clearColor(pe,ve,Xe,ft),W.copy(ue))},reset:function(){O=!1,B=null,W.set(-1,0,0,0)}}}function n(){let O=!1,ue=!1,B=null,W=null,pe=null;return{setReversed:function(ve){if(ue!==ve){const Xe=e.get("EXT_clip_control");ue?Xe.clipControlEXT(Xe.LOWER_LEFT_EXT,Xe.ZERO_TO_ONE_EXT):Xe.clipControlEXT(Xe.LOWER_LEFT_EXT,Xe.NEGATIVE_ONE_TO_ONE_EXT);const ft=pe;pe=null,this.setClear(ft)}ue=ve},getReversed:function(){return ue},setTest:function(ve){ve?he(s.DEPTH_TEST):Ue(s.DEPTH_TEST)},setMask:function(ve){B!==ve&&!O&&(s.depthMask(ve),B=ve)},setFunc:function(ve){if(ue&&(ve=Dv[ve]),W!==ve){switch(ve){case nl:s.depthFunc(s.NEVER);break;case il:s.depthFunc(s.ALWAYS);break;case sl:s.depthFunc(s.LESS);break;case Gs:s.depthFunc(s.LEQUAL);break;case rl:s.depthFunc(s.EQUAL);break;case al:s.depthFunc(s.GEQUAL);break;case ol:s.depthFunc(s.GREATER);break;case ll:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}W=ve}},setLocked:function(ve){O=ve},setClear:function(ve){pe!==ve&&(ue&&(ve=1-ve),s.clearDepth(ve),pe=ve)},reset:function(){O=!1,B=null,W=null,pe=null,ue=!1}}}function i(){let O=!1,ue=null,B=null,W=null,pe=null,ve=null,Xe=null,ft=null,Dt=null;return{setTest:function(pt){O||(pt?he(s.STENCIL_TEST):Ue(s.STENCIL_TEST))},setMask:function(pt){ue!==pt&&!O&&(s.stencilMask(pt),ue=pt)},setFunc:function(pt,rn,Mn){(B!==pt||W!==rn||pe!==Mn)&&(s.stencilFunc(pt,rn,Mn),B=pt,W=rn,pe=Mn)},setOp:function(pt,rn,Mn){(ve!==pt||Xe!==rn||ft!==Mn)&&(s.stencilOp(pt,rn,Mn),ve=pt,Xe=rn,ft=Mn)},setLocked:function(pt){O=pt},setClear:function(pt){Dt!==pt&&(s.clearStencil(pt),Dt=pt)},reset:function(){O=!1,ue=null,B=null,W=null,pe=null,ve=null,Xe=null,ft=null,Dt=null}}}const r=new t,a=new n,o=new i,l=new WeakMap,c=new WeakMap;let h={},d={},f=new WeakMap,p=[],g=null,x=!1,m=null,u=null,_=null,M=null,v=null,A=null,P=null,C=new Ee(0,0,0),D=0,b=!1,y=null,R=null,w=null,U=null,N=null;const z=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let G=!1,X=0;const k=s.getParameter(s.VERSION);k.indexOf("WebGL")!==-1?(X=parseFloat(/^WebGL (\d)/.exec(k)[1]),G=X>=1):k.indexOf("OpenGL ES")!==-1&&(X=parseFloat(/^OpenGL ES (\d)/.exec(k)[1]),G=X>=2);let $=null,Z={};const se=s.getParameter(s.SCISSOR_BOX),_e=s.getParameter(s.VIEWPORT),Ne=new yt().fromArray(se),K=new yt().fromArray(_e);function ie(O,ue,B,W){const pe=new Uint8Array(4),ve=s.createTexture();s.bindTexture(O,ve),s.texParameteri(O,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(O,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Xe=0;Xe<B;Xe++)O===s.TEXTURE_3D||O===s.TEXTURE_2D_ARRAY?s.texImage3D(ue,0,s.RGBA,1,1,W,0,s.RGBA,s.UNSIGNED_BYTE,pe):s.texImage2D(ue+Xe,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,pe);return ve}const ne={};ne[s.TEXTURE_2D]=ie(s.TEXTURE_2D,s.TEXTURE_2D,1),ne[s.TEXTURE_CUBE_MAP]=ie(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),ne[s.TEXTURE_2D_ARRAY]=ie(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),ne[s.TEXTURE_3D]=ie(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),he(s.DEPTH_TEST),a.setFunc(Gs),We(!1),Je(Pc),he(s.CULL_FACE),F(_i);function he(O){h[O]!==!0&&(s.enable(O),h[O]=!0)}function Ue(O){h[O]!==!1&&(s.disable(O),h[O]=!1)}function ze(O,ue){return d[O]!==ue?(s.bindFramebuffer(O,ue),d[O]=ue,O===s.DRAW_FRAMEBUFFER&&(d[s.FRAMEBUFFER]=ue),O===s.FRAMEBUFFER&&(d[s.DRAW_FRAMEBUFFER]=ue),!0):!1}function ke(O,ue){let B=p,W=!1;if(O){B=f.get(ue),B===void 0&&(B=[],f.set(ue,B));const pe=O.textures;if(B.length!==pe.length||B[0]!==s.COLOR_ATTACHMENT0){for(let ve=0,Xe=pe.length;ve<Xe;ve++)B[ve]=s.COLOR_ATTACHMENT0+ve;B.length=pe.length,W=!0}}else B[0]!==s.BACK&&(B[0]=s.BACK,W=!0);W&&s.drawBuffers(B)}function Ze(O){return g!==O?(s.useProgram(O),g=O,!0):!1}const we={[Zi]:s.FUNC_ADD,[Jd]:s.FUNC_SUBTRACT,[Qd]:s.FUNC_REVERSE_SUBTRACT};we[ef]=s.MIN,we[tf]=s.MAX;const je={[nf]:s.ZERO,[sf]:s.ONE,[rf]:s.SRC_COLOR,[el]:s.SRC_ALPHA,[hf]:s.SRC_ALPHA_SATURATE,[cf]:s.DST_COLOR,[of]:s.DST_ALPHA,[af]:s.ONE_MINUS_SRC_COLOR,[tl]:s.ONE_MINUS_SRC_ALPHA,[uf]:s.ONE_MINUS_DST_COLOR,[lf]:s.ONE_MINUS_DST_ALPHA,[df]:s.CONSTANT_COLOR,[ff]:s.ONE_MINUS_CONSTANT_COLOR,[pf]:s.CONSTANT_ALPHA,[mf]:s.ONE_MINUS_CONSTANT_ALPHA};function F(O,ue,B,W,pe,ve,Xe,ft,Dt,pt){if(O===_i){x===!0&&(Ue(s.BLEND),x=!1);return}if(x===!1&&(he(s.BLEND),x=!0),O!==Zd){if(O!==m||pt!==b){if((u!==Zi||v!==Zi)&&(s.blendEquation(s.FUNC_ADD),u=Zi,v=Zi),pt)switch(O){case Ns:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Bi:s.blendFunc(s.ONE,s.ONE);break;case Lc:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Ic:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}else switch(O){case Ns:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Bi:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case Lc:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Ic:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}_=null,M=null,A=null,P=null,C.set(0,0,0),D=0,m=O,b=pt}return}pe=pe||ue,ve=ve||B,Xe=Xe||W,(ue!==u||pe!==v)&&(s.blendEquationSeparate(we[ue],we[pe]),u=ue,v=pe),(B!==_||W!==M||ve!==A||Xe!==P)&&(s.blendFuncSeparate(je[B],je[W],je[ve],je[Xe]),_=B,M=W,A=ve,P=Xe),(ft.equals(C)===!1||Dt!==D)&&(s.blendColor(ft.r,ft.g,ft.b,Dt),C.copy(ft),D=Dt),m=O,b=!1}function St(O,ue){O.side===zn?Ue(s.CULL_FACE):he(s.CULL_FACE);let B=O.side===vn;ue&&(B=!B),We(B),O.blending===Ns&&O.transparent===!1?F(_i):F(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),a.setFunc(O.depthFunc),a.setTest(O.depthTest),a.setMask(O.depthWrite),r.setMask(O.colorWrite);const W=O.stencilWrite;o.setTest(W),W&&(o.setMask(O.stencilWriteMask),o.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),o.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),rt(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?he(s.SAMPLE_ALPHA_TO_COVERAGE):Ue(s.SAMPLE_ALPHA_TO_COVERAGE)}function We(O){y!==O&&(O?s.frontFace(s.CW):s.frontFace(s.CCW),y=O)}function Je(O){O!==jd?(he(s.CULL_FACE),O!==R&&(O===Pc?s.cullFace(s.BACK):O===$d?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Ue(s.CULL_FACE),R=O}function xe(O){O!==w&&(G&&s.lineWidth(O),w=O)}function rt(O,ue,B){O?(he(s.POLYGON_OFFSET_FILL),(U!==ue||N!==B)&&(s.polygonOffset(ue,B),U=ue,N=B)):Ue(s.POLYGON_OFFSET_FILL)}function Ie(O){O?he(s.SCISSOR_TEST):Ue(s.SCISSOR_TEST)}function L(O){O===void 0&&(O=s.TEXTURE0+z-1),$!==O&&(s.activeTexture(O),$=O)}function T(O,ue,B){B===void 0&&($===null?B=s.TEXTURE0+z-1:B=$);let W=Z[B];W===void 0&&(W={type:void 0,texture:void 0},Z[B]=W),(W.type!==O||W.texture!==ue)&&($!==B&&(s.activeTexture(B),$=B),s.bindTexture(O,ue||ne[O]),W.type=O,W.texture=ue)}function Y(){const O=Z[$];O!==void 0&&O.type!==void 0&&(s.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function te(){try{s.compressedTexImage2D.apply(s,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function le(){try{s.compressedTexImage3D.apply(s,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function ee(){try{s.texSubImage2D.apply(s,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Ge(){try{s.texSubImage3D.apply(s,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Te(){try{s.compressedTexSubImage2D.apply(s,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function ye(){try{s.compressedTexSubImage3D.apply(s,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function He(){try{s.texStorage2D.apply(s,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Q(){try{s.texStorage3D.apply(s,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Se(){try{s.texImage2D.apply(s,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Ye(){try{s.texImage3D.apply(s,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Qe(O){Ne.equals(O)===!1&&(s.scissor(O.x,O.y,O.z,O.w),Ne.copy(O))}function Oe(O){K.equals(O)===!1&&(s.viewport(O.x,O.y,O.z,O.w),K.copy(O))}function ae(O,ue){let B=c.get(ue);B===void 0&&(B=new WeakMap,c.set(ue,B));let W=B.get(O);W===void 0&&(W=s.getUniformBlockIndex(ue,O.name),B.set(O,W))}function fe(O,ue){const W=c.get(ue).get(O);l.get(ue)!==W&&(s.uniformBlockBinding(ue,W,O.__bindingPointIndex),l.set(ue,W))}function J(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),a.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),h={},$=null,Z={},d={},f=new WeakMap,p=[],g=null,x=!1,m=null,u=null,_=null,M=null,v=null,A=null,P=null,C=new Ee(0,0,0),D=0,b=!1,y=null,R=null,w=null,U=null,N=null,Ne.set(0,0,s.canvas.width,s.canvas.height),K.set(0,0,s.canvas.width,s.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:he,disable:Ue,bindFramebuffer:ze,drawBuffers:ke,useProgram:Ze,setBlending:F,setMaterial:St,setFlipSided:We,setCullFace:Je,setLineWidth:xe,setPolygonOffset:rt,setScissorTest:Ie,activeTexture:L,bindTexture:T,unbindTexture:Y,compressedTexImage2D:te,compressedTexImage3D:le,texImage2D:Se,texImage3D:Ye,updateUBOMapping:ae,uniformBlockBinding:fe,texStorage2D:He,texStorage3D:Q,texSubImage2D:ee,texSubImage3D:Ge,compressedTexSubImage2D:Te,compressedTexSubImage3D:ye,scissor:Qe,viewport:Oe,reset:J}}function Nv(s,e,t,n,i,r,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ke,h=new WeakMap;let d;const f=new WeakMap;let p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(L,T){return p?new OffscreenCanvas(L,T):zr("canvas")}function x(L,T,Y){let te=1;const le=Ie(L);if((le.width>Y||le.height>Y)&&(te=Y/Math.max(le.width,le.height)),te<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){const ee=Math.floor(te*le.width),Ge=Math.floor(te*le.height);d===void 0&&(d=g(ee,Ge));const Te=T?g(ee,Ge):d;return Te.width=ee,Te.height=Ge,Te.getContext("2d").drawImage(L,0,0,ee,Ge),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+le.width+"x"+le.height+") to ("+ee+"x"+Ge+")."),Te}else return"data"in L&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+le.width+"x"+le.height+")."),L;return L}function m(L){return L.generateMipmaps}function u(L){s.generateMipmap(L)}function _(L){return L.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?s.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function M(L,T,Y,te,le=!1){if(L!==null){if(s[L]!==void 0)return s[L];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let ee=T;if(T===s.RED&&(Y===s.FLOAT&&(ee=s.R32F),Y===s.HALF_FLOAT&&(ee=s.R16F),Y===s.UNSIGNED_BYTE&&(ee=s.R8)),T===s.RED_INTEGER&&(Y===s.UNSIGNED_BYTE&&(ee=s.R8UI),Y===s.UNSIGNED_SHORT&&(ee=s.R16UI),Y===s.UNSIGNED_INT&&(ee=s.R32UI),Y===s.BYTE&&(ee=s.R8I),Y===s.SHORT&&(ee=s.R16I),Y===s.INT&&(ee=s.R32I)),T===s.RG&&(Y===s.FLOAT&&(ee=s.RG32F),Y===s.HALF_FLOAT&&(ee=s.RG16F),Y===s.UNSIGNED_BYTE&&(ee=s.RG8)),T===s.RG_INTEGER&&(Y===s.UNSIGNED_BYTE&&(ee=s.RG8UI),Y===s.UNSIGNED_SHORT&&(ee=s.RG16UI),Y===s.UNSIGNED_INT&&(ee=s.RG32UI),Y===s.BYTE&&(ee=s.RG8I),Y===s.SHORT&&(ee=s.RG16I),Y===s.INT&&(ee=s.RG32I)),T===s.RGB_INTEGER&&(Y===s.UNSIGNED_BYTE&&(ee=s.RGB8UI),Y===s.UNSIGNED_SHORT&&(ee=s.RGB16UI),Y===s.UNSIGNED_INT&&(ee=s.RGB32UI),Y===s.BYTE&&(ee=s.RGB8I),Y===s.SHORT&&(ee=s.RGB16I),Y===s.INT&&(ee=s.RGB32I)),T===s.RGBA_INTEGER&&(Y===s.UNSIGNED_BYTE&&(ee=s.RGBA8UI),Y===s.UNSIGNED_SHORT&&(ee=s.RGBA16UI),Y===s.UNSIGNED_INT&&(ee=s.RGBA32UI),Y===s.BYTE&&(ee=s.RGBA8I),Y===s.SHORT&&(ee=s.RGBA16I),Y===s.INT&&(ee=s.RGBA32I)),T===s.RGB&&Y===s.UNSIGNED_INT_5_9_9_9_REV&&(ee=s.RGB9_E5),T===s.RGBA){const Ge=le?Ha:xt.getTransfer(te);Y===s.FLOAT&&(ee=s.RGBA32F),Y===s.HALF_FLOAT&&(ee=s.RGBA16F),Y===s.UNSIGNED_BYTE&&(ee=Ge===Ct?s.SRGB8_ALPHA8:s.RGBA8),Y===s.UNSIGNED_SHORT_4_4_4_4&&(ee=s.RGBA4),Y===s.UNSIGNED_SHORT_5_5_5_1&&(ee=s.RGB5_A1)}return(ee===s.R16F||ee===s.R32F||ee===s.RG16F||ee===s.RG32F||ee===s.RGBA16F||ee===s.RGBA32F)&&e.get("EXT_color_buffer_float"),ee}function v(L,T){let Y;return L?T===null||T===ts||T===Ws?Y=s.DEPTH24_STENCIL8:T===Wn?Y=s.DEPTH32F_STENCIL8:T===Or&&(Y=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===ts||T===Ws?Y=s.DEPTH_COMPONENT24:T===Wn?Y=s.DEPTH_COMPONENT32F:T===Or&&(Y=s.DEPTH_COMPONENT16),Y}function A(L,T){return m(L)===!0||L.isFramebufferTexture&&L.minFilter!==zt&&L.minFilter!==bn?Math.log2(Math.max(T.width,T.height))+1:L.mipmaps!==void 0&&L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?T.mipmaps.length:1}function P(L){const T=L.target;T.removeEventListener("dispose",P),D(T),T.isVideoTexture&&h.delete(T)}function C(L){const T=L.target;T.removeEventListener("dispose",C),y(T)}function D(L){const T=n.get(L);if(T.__webglInit===void 0)return;const Y=L.source,te=f.get(Y);if(te){const le=te[T.__cacheKey];le.usedTimes--,le.usedTimes===0&&b(L),Object.keys(te).length===0&&f.delete(Y)}n.remove(L)}function b(L){const T=n.get(L);s.deleteTexture(T.__webglTexture);const Y=L.source,te=f.get(Y);delete te[T.__cacheKey],a.memory.textures--}function y(L){const T=n.get(L);if(L.depthTexture&&(L.depthTexture.dispose(),n.remove(L.depthTexture)),L.isWebGLCubeRenderTarget)for(let te=0;te<6;te++){if(Array.isArray(T.__webglFramebuffer[te]))for(let le=0;le<T.__webglFramebuffer[te].length;le++)s.deleteFramebuffer(T.__webglFramebuffer[te][le]);else s.deleteFramebuffer(T.__webglFramebuffer[te]);T.__webglDepthbuffer&&s.deleteRenderbuffer(T.__webglDepthbuffer[te])}else{if(Array.isArray(T.__webglFramebuffer))for(let te=0;te<T.__webglFramebuffer.length;te++)s.deleteFramebuffer(T.__webglFramebuffer[te]);else s.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&s.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&s.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let te=0;te<T.__webglColorRenderbuffer.length;te++)T.__webglColorRenderbuffer[te]&&s.deleteRenderbuffer(T.__webglColorRenderbuffer[te]);T.__webglDepthRenderbuffer&&s.deleteRenderbuffer(T.__webglDepthRenderbuffer)}const Y=L.textures;for(let te=0,le=Y.length;te<le;te++){const ee=n.get(Y[te]);ee.__webglTexture&&(s.deleteTexture(ee.__webglTexture),a.memory.textures--),n.remove(Y[te])}n.remove(L)}let R=0;function w(){R=0}function U(){const L=R;return L>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+L+" texture units while this GPU supports only "+i.maxTextures),R+=1,L}function N(L){const T=[];return T.push(L.wrapS),T.push(L.wrapT),T.push(L.wrapR||0),T.push(L.magFilter),T.push(L.minFilter),T.push(L.anisotropy),T.push(L.internalFormat),T.push(L.format),T.push(L.type),T.push(L.generateMipmaps),T.push(L.premultiplyAlpha),T.push(L.flipY),T.push(L.unpackAlignment),T.push(L.colorSpace),T.join()}function z(L,T){const Y=n.get(L);if(L.isVideoTexture&&xe(L),L.isRenderTargetTexture===!1&&L.version>0&&Y.__version!==L.version){const te=L.image;if(te===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(te.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{K(Y,L,T);return}}t.bindTexture(s.TEXTURE_2D,Y.__webglTexture,s.TEXTURE0+T)}function G(L,T){const Y=n.get(L);if(L.version>0&&Y.__version!==L.version){K(Y,L,T);return}t.bindTexture(s.TEXTURE_2D_ARRAY,Y.__webglTexture,s.TEXTURE0+T)}function X(L,T){const Y=n.get(L);if(L.version>0&&Y.__version!==L.version){K(Y,L,T);return}t.bindTexture(s.TEXTURE_3D,Y.__webglTexture,s.TEXTURE0+T)}function k(L,T){const Y=n.get(L);if(L.version>0&&Y.__version!==L.version){ie(Y,L,T);return}t.bindTexture(s.TEXTURE_CUBE_MAP,Y.__webglTexture,s.TEXTURE0+T)}const $={[zi]:s.REPEAT,[Ni]:s.CLAMP_TO_EDGE,[Va]:s.MIRRORED_REPEAT},Z={[zt]:s.NEAREST,[Rh]:s.NEAREST_MIPMAP_NEAREST,[Ar]:s.NEAREST_MIPMAP_LINEAR,[bn]:s.LINEAR,[Pa]:s.LINEAR_MIPMAP_NEAREST,[Hn]:s.LINEAR_MIPMAP_LINEAR},se={[Ef]:s.NEVER,[Lf]:s.ALWAYS,[wf]:s.LESS,[zh]:s.LEQUAL,[Af]:s.EQUAL,[Pf]:s.GEQUAL,[Rf]:s.GREATER,[Cf]:s.NOTEQUAL};function _e(L,T){if(T.type===Wn&&e.has("OES_texture_float_linear")===!1&&(T.magFilter===bn||T.magFilter===Pa||T.magFilter===Ar||T.magFilter===Hn||T.minFilter===bn||T.minFilter===Pa||T.minFilter===Ar||T.minFilter===Hn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(L,s.TEXTURE_WRAP_S,$[T.wrapS]),s.texParameteri(L,s.TEXTURE_WRAP_T,$[T.wrapT]),(L===s.TEXTURE_3D||L===s.TEXTURE_2D_ARRAY)&&s.texParameteri(L,s.TEXTURE_WRAP_R,$[T.wrapR]),s.texParameteri(L,s.TEXTURE_MAG_FILTER,Z[T.magFilter]),s.texParameteri(L,s.TEXTURE_MIN_FILTER,Z[T.minFilter]),T.compareFunction&&(s.texParameteri(L,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(L,s.TEXTURE_COMPARE_FUNC,se[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===zt||T.minFilter!==Ar&&T.minFilter!==Hn||T.type===Wn&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){const Y=e.get("EXT_texture_filter_anisotropic");s.texParameterf(L,Y.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,i.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function Ne(L,T){let Y=!1;L.__webglInit===void 0&&(L.__webglInit=!0,T.addEventListener("dispose",P));const te=T.source;let le=f.get(te);le===void 0&&(le={},f.set(te,le));const ee=N(T);if(ee!==L.__cacheKey){le[ee]===void 0&&(le[ee]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,Y=!0),le[ee].usedTimes++;const Ge=le[L.__cacheKey];Ge!==void 0&&(le[L.__cacheKey].usedTimes--,Ge.usedTimes===0&&b(T)),L.__cacheKey=ee,L.__webglTexture=le[ee].texture}return Y}function K(L,T,Y){let te=s.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(te=s.TEXTURE_2D_ARRAY),T.isData3DTexture&&(te=s.TEXTURE_3D);const le=Ne(L,T),ee=T.source;t.bindTexture(te,L.__webglTexture,s.TEXTURE0+Y);const Ge=n.get(ee);if(ee.version!==Ge.__version||le===!0){t.activeTexture(s.TEXTURE0+Y);const Te=xt.getPrimaries(xt.workingColorSpace),ye=T.colorSpace===Di?null:xt.getPrimaries(T.colorSpace),He=T.colorSpace===Di||Te===ye?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,T.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,T.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,He);let Q=x(T.image,!1,i.maxTextureSize);Q=rt(T,Q);const Se=r.convert(T.format,T.colorSpace),Ye=r.convert(T.type);let Qe=M(T.internalFormat,Se,Ye,T.colorSpace,T.isVideoTexture);_e(te,T);let Oe;const ae=T.mipmaps,fe=T.isVideoTexture!==!0,J=Ge.__version===void 0||le===!0,O=ee.dataReady,ue=A(T,Q);if(T.isDepthTexture)Qe=v(T.format===Xs,T.type),J&&(fe?t.texStorage2D(s.TEXTURE_2D,1,Qe,Q.width,Q.height):t.texImage2D(s.TEXTURE_2D,0,Qe,Q.width,Q.height,0,Se,Ye,null));else if(T.isDataTexture)if(ae.length>0){fe&&J&&t.texStorage2D(s.TEXTURE_2D,ue,Qe,ae[0].width,ae[0].height);for(let B=0,W=ae.length;B<W;B++)Oe=ae[B],fe?O&&t.texSubImage2D(s.TEXTURE_2D,B,0,0,Oe.width,Oe.height,Se,Ye,Oe.data):t.texImage2D(s.TEXTURE_2D,B,Qe,Oe.width,Oe.height,0,Se,Ye,Oe.data);T.generateMipmaps=!1}else fe?(J&&t.texStorage2D(s.TEXTURE_2D,ue,Qe,Q.width,Q.height),O&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,Q.width,Q.height,Se,Ye,Q.data)):t.texImage2D(s.TEXTURE_2D,0,Qe,Q.width,Q.height,0,Se,Ye,Q.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){fe&&J&&t.texStorage3D(s.TEXTURE_2D_ARRAY,ue,Qe,ae[0].width,ae[0].height,Q.depth);for(let B=0,W=ae.length;B<W;B++)if(Oe=ae[B],T.format!==Dn)if(Se!==null)if(fe){if(O)if(T.layerUpdates.size>0){const pe=wu(Oe.width,Oe.height,T.format,T.type);for(const ve of T.layerUpdates){const Xe=Oe.data.subarray(ve*pe/Oe.data.BYTES_PER_ELEMENT,(ve+1)*pe/Oe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,B,0,0,ve,Oe.width,Oe.height,1,Se,Xe)}T.clearLayerUpdates()}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,B,0,0,0,Oe.width,Oe.height,Q.depth,Se,Oe.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,B,Qe,Oe.width,Oe.height,Q.depth,0,Oe.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else fe?O&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,B,0,0,0,Oe.width,Oe.height,Q.depth,Se,Ye,Oe.data):t.texImage3D(s.TEXTURE_2D_ARRAY,B,Qe,Oe.width,Oe.height,Q.depth,0,Se,Ye,Oe.data)}else{fe&&J&&t.texStorage2D(s.TEXTURE_2D,ue,Qe,ae[0].width,ae[0].height);for(let B=0,W=ae.length;B<W;B++)Oe=ae[B],T.format!==Dn?Se!==null?fe?O&&t.compressedTexSubImage2D(s.TEXTURE_2D,B,0,0,Oe.width,Oe.height,Se,Oe.data):t.compressedTexImage2D(s.TEXTURE_2D,B,Qe,Oe.width,Oe.height,0,Oe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):fe?O&&t.texSubImage2D(s.TEXTURE_2D,B,0,0,Oe.width,Oe.height,Se,Ye,Oe.data):t.texImage2D(s.TEXTURE_2D,B,Qe,Oe.width,Oe.height,0,Se,Ye,Oe.data)}else if(T.isDataArrayTexture)if(fe){if(J&&t.texStorage3D(s.TEXTURE_2D_ARRAY,ue,Qe,Q.width,Q.height,Q.depth),O)if(T.layerUpdates.size>0){const B=wu(Q.width,Q.height,T.format,T.type);for(const W of T.layerUpdates){const pe=Q.data.subarray(W*B/Q.data.BYTES_PER_ELEMENT,(W+1)*B/Q.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,W,Q.width,Q.height,1,Se,Ye,pe)}T.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,Q.width,Q.height,Q.depth,Se,Ye,Q.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,Qe,Q.width,Q.height,Q.depth,0,Se,Ye,Q.data);else if(T.isData3DTexture)fe?(J&&t.texStorage3D(s.TEXTURE_3D,ue,Qe,Q.width,Q.height,Q.depth),O&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,Q.width,Q.height,Q.depth,Se,Ye,Q.data)):t.texImage3D(s.TEXTURE_3D,0,Qe,Q.width,Q.height,Q.depth,0,Se,Ye,Q.data);else if(T.isFramebufferTexture){if(J)if(fe)t.texStorage2D(s.TEXTURE_2D,ue,Qe,Q.width,Q.height);else{let B=Q.width,W=Q.height;for(let pe=0;pe<ue;pe++)t.texImage2D(s.TEXTURE_2D,pe,Qe,B,W,0,Se,Ye,null),B>>=1,W>>=1}}else if(ae.length>0){if(fe&&J){const B=Ie(ae[0]);t.texStorage2D(s.TEXTURE_2D,ue,Qe,B.width,B.height)}for(let B=0,W=ae.length;B<W;B++)Oe=ae[B],fe?O&&t.texSubImage2D(s.TEXTURE_2D,B,0,0,Se,Ye,Oe):t.texImage2D(s.TEXTURE_2D,B,Qe,Se,Ye,Oe);T.generateMipmaps=!1}else if(fe){if(J){const B=Ie(Q);t.texStorage2D(s.TEXTURE_2D,ue,Qe,B.width,B.height)}O&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,Se,Ye,Q)}else t.texImage2D(s.TEXTURE_2D,0,Qe,Se,Ye,Q);m(T)&&u(te),Ge.__version=ee.version,T.onUpdate&&T.onUpdate(T)}L.__version=T.version}function ie(L,T,Y){if(T.image.length!==6)return;const te=Ne(L,T),le=T.source;t.bindTexture(s.TEXTURE_CUBE_MAP,L.__webglTexture,s.TEXTURE0+Y);const ee=n.get(le);if(le.version!==ee.__version||te===!0){t.activeTexture(s.TEXTURE0+Y);const Ge=xt.getPrimaries(xt.workingColorSpace),Te=T.colorSpace===Di?null:xt.getPrimaries(T.colorSpace),ye=T.colorSpace===Di||Ge===Te?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,T.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,T.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,ye);const He=T.isCompressedTexture||T.image[0].isCompressedTexture,Q=T.image[0]&&T.image[0].isDataTexture,Se=[];for(let W=0;W<6;W++)!He&&!Q?Se[W]=x(T.image[W],!0,i.maxCubemapSize):Se[W]=Q?T.image[W].image:T.image[W],Se[W]=rt(T,Se[W]);const Ye=Se[0],Qe=r.convert(T.format,T.colorSpace),Oe=r.convert(T.type),ae=M(T.internalFormat,Qe,Oe,T.colorSpace),fe=T.isVideoTexture!==!0,J=ee.__version===void 0||te===!0,O=le.dataReady;let ue=A(T,Ye);_e(s.TEXTURE_CUBE_MAP,T);let B;if(He){fe&&J&&t.texStorage2D(s.TEXTURE_CUBE_MAP,ue,ae,Ye.width,Ye.height);for(let W=0;W<6;W++){B=Se[W].mipmaps;for(let pe=0;pe<B.length;pe++){const ve=B[pe];T.format!==Dn?Qe!==null?fe?O&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+W,pe,0,0,ve.width,ve.height,Qe,ve.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+W,pe,ae,ve.width,ve.height,0,ve.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):fe?O&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+W,pe,0,0,ve.width,ve.height,Qe,Oe,ve.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+W,pe,ae,ve.width,ve.height,0,Qe,Oe,ve.data)}}}else{if(B=T.mipmaps,fe&&J){B.length>0&&ue++;const W=Ie(Se[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,ue,ae,W.width,W.height)}for(let W=0;W<6;W++)if(Q){fe?O&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+W,0,0,0,Se[W].width,Se[W].height,Qe,Oe,Se[W].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+W,0,ae,Se[W].width,Se[W].height,0,Qe,Oe,Se[W].data);for(let pe=0;pe<B.length;pe++){const Xe=B[pe].image[W].image;fe?O&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+W,pe+1,0,0,Xe.width,Xe.height,Qe,Oe,Xe.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+W,pe+1,ae,Xe.width,Xe.height,0,Qe,Oe,Xe.data)}}else{fe?O&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+W,0,0,0,Qe,Oe,Se[W]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+W,0,ae,Qe,Oe,Se[W]);for(let pe=0;pe<B.length;pe++){const ve=B[pe];fe?O&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+W,pe+1,0,0,Qe,Oe,ve.image[W]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+W,pe+1,ae,Qe,Oe,ve.image[W])}}}m(T)&&u(s.TEXTURE_CUBE_MAP),ee.__version=le.version,T.onUpdate&&T.onUpdate(T)}L.__version=T.version}function ne(L,T,Y,te,le,ee){const Ge=r.convert(Y.format,Y.colorSpace),Te=r.convert(Y.type),ye=M(Y.internalFormat,Ge,Te,Y.colorSpace),He=n.get(T),Q=n.get(Y);if(Q.__renderTarget=T,!He.__hasExternalTextures){const Se=Math.max(1,T.width>>ee),Ye=Math.max(1,T.height>>ee);le===s.TEXTURE_3D||le===s.TEXTURE_2D_ARRAY?t.texImage3D(le,ee,ye,Se,Ye,T.depth,0,Ge,Te,null):t.texImage2D(le,ee,ye,Se,Ye,0,Ge,Te,null)}t.bindFramebuffer(s.FRAMEBUFFER,L),Je(T)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,te,le,Q.__webglTexture,0,We(T)):(le===s.TEXTURE_2D||le>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&le<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,te,le,Q.__webglTexture,ee),t.bindFramebuffer(s.FRAMEBUFFER,null)}function he(L,T,Y){if(s.bindRenderbuffer(s.RENDERBUFFER,L),T.depthBuffer){const te=T.depthTexture,le=te&&te.isDepthTexture?te.type:null,ee=v(T.stencilBuffer,le),Ge=T.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Te=We(T);Je(T)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Te,ee,T.width,T.height):Y?s.renderbufferStorageMultisample(s.RENDERBUFFER,Te,ee,T.width,T.height):s.renderbufferStorage(s.RENDERBUFFER,ee,T.width,T.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Ge,s.RENDERBUFFER,L)}else{const te=T.textures;for(let le=0;le<te.length;le++){const ee=te[le],Ge=r.convert(ee.format,ee.colorSpace),Te=r.convert(ee.type),ye=M(ee.internalFormat,Ge,Te,ee.colorSpace),He=We(T);Y&&Je(T)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,He,ye,T.width,T.height):Je(T)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,He,ye,T.width,T.height):s.renderbufferStorage(s.RENDERBUFFER,ye,T.width,T.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Ue(L,T){if(T&&T.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(s.FRAMEBUFFER,L),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const te=n.get(T.depthTexture);te.__renderTarget=T,(!te.__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),z(T.depthTexture,0);const le=te.__webglTexture,ee=We(T);if(T.depthTexture.format===Fs)Je(T)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,le,0,ee):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,le,0);else if(T.depthTexture.format===Xs)Je(T)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,le,0,ee):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,le,0);else throw new Error("Unknown depthTexture format")}function ze(L){const T=n.get(L),Y=L.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==L.depthTexture){const te=L.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),te){const le=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,te.removeEventListener("dispose",le)};te.addEventListener("dispose",le),T.__depthDisposeCallback=le}T.__boundDepthTexture=te}if(L.depthTexture&&!T.__autoAllocateDepthBuffer){if(Y)throw new Error("target.depthTexture not supported in Cube render targets");Ue(T.__webglFramebuffer,L)}else if(Y){T.__webglDepthbuffer=[];for(let te=0;te<6;te++)if(t.bindFramebuffer(s.FRAMEBUFFER,T.__webglFramebuffer[te]),T.__webglDepthbuffer[te]===void 0)T.__webglDepthbuffer[te]=s.createRenderbuffer(),he(T.__webglDepthbuffer[te],L,!1);else{const le=L.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ee=T.__webglDepthbuffer[te];s.bindRenderbuffer(s.RENDERBUFFER,ee),s.framebufferRenderbuffer(s.FRAMEBUFFER,le,s.RENDERBUFFER,ee)}}else if(t.bindFramebuffer(s.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=s.createRenderbuffer(),he(T.__webglDepthbuffer,L,!1);else{const te=L.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,le=T.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,le),s.framebufferRenderbuffer(s.FRAMEBUFFER,te,s.RENDERBUFFER,le)}t.bindFramebuffer(s.FRAMEBUFFER,null)}function ke(L,T,Y){const te=n.get(L);T!==void 0&&ne(te.__webglFramebuffer,L,L.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),Y!==void 0&&ze(L)}function Ze(L){const T=L.texture,Y=n.get(L),te=n.get(T);L.addEventListener("dispose",C);const le=L.textures,ee=L.isWebGLCubeRenderTarget===!0,Ge=le.length>1;if(Ge||(te.__webglTexture===void 0&&(te.__webglTexture=s.createTexture()),te.__version=T.version,a.memory.textures++),ee){Y.__webglFramebuffer=[];for(let Te=0;Te<6;Te++)if(T.mipmaps&&T.mipmaps.length>0){Y.__webglFramebuffer[Te]=[];for(let ye=0;ye<T.mipmaps.length;ye++)Y.__webglFramebuffer[Te][ye]=s.createFramebuffer()}else Y.__webglFramebuffer[Te]=s.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){Y.__webglFramebuffer=[];for(let Te=0;Te<T.mipmaps.length;Te++)Y.__webglFramebuffer[Te]=s.createFramebuffer()}else Y.__webglFramebuffer=s.createFramebuffer();if(Ge)for(let Te=0,ye=le.length;Te<ye;Te++){const He=n.get(le[Te]);He.__webglTexture===void 0&&(He.__webglTexture=s.createTexture(),a.memory.textures++)}if(L.samples>0&&Je(L)===!1){Y.__webglMultisampledFramebuffer=s.createFramebuffer(),Y.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,Y.__webglMultisampledFramebuffer);for(let Te=0;Te<le.length;Te++){const ye=le[Te];Y.__webglColorRenderbuffer[Te]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,Y.__webglColorRenderbuffer[Te]);const He=r.convert(ye.format,ye.colorSpace),Q=r.convert(ye.type),Se=M(ye.internalFormat,He,Q,ye.colorSpace,L.isXRRenderTarget===!0),Ye=We(L);s.renderbufferStorageMultisample(s.RENDERBUFFER,Ye,Se,L.width,L.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Te,s.RENDERBUFFER,Y.__webglColorRenderbuffer[Te])}s.bindRenderbuffer(s.RENDERBUFFER,null),L.depthBuffer&&(Y.__webglDepthRenderbuffer=s.createRenderbuffer(),he(Y.__webglDepthRenderbuffer,L,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(ee){t.bindTexture(s.TEXTURE_CUBE_MAP,te.__webglTexture),_e(s.TEXTURE_CUBE_MAP,T);for(let Te=0;Te<6;Te++)if(T.mipmaps&&T.mipmaps.length>0)for(let ye=0;ye<T.mipmaps.length;ye++)ne(Y.__webglFramebuffer[Te][ye],L,T,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Te,ye);else ne(Y.__webglFramebuffer[Te],L,T,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0);m(T)&&u(s.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ge){for(let Te=0,ye=le.length;Te<ye;Te++){const He=le[Te],Q=n.get(He);t.bindTexture(s.TEXTURE_2D,Q.__webglTexture),_e(s.TEXTURE_2D,He),ne(Y.__webglFramebuffer,L,He,s.COLOR_ATTACHMENT0+Te,s.TEXTURE_2D,0),m(He)&&u(s.TEXTURE_2D)}t.unbindTexture()}else{let Te=s.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(Te=L.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(Te,te.__webglTexture),_e(Te,T),T.mipmaps&&T.mipmaps.length>0)for(let ye=0;ye<T.mipmaps.length;ye++)ne(Y.__webglFramebuffer[ye],L,T,s.COLOR_ATTACHMENT0,Te,ye);else ne(Y.__webglFramebuffer,L,T,s.COLOR_ATTACHMENT0,Te,0);m(T)&&u(Te),t.unbindTexture()}L.depthBuffer&&ze(L)}function we(L){const T=L.textures;for(let Y=0,te=T.length;Y<te;Y++){const le=T[Y];if(m(le)){const ee=_(L),Ge=n.get(le).__webglTexture;t.bindTexture(ee,Ge),u(ee),t.unbindTexture()}}}const je=[],F=[];function St(L){if(L.samples>0){if(Je(L)===!1){const T=L.textures,Y=L.width,te=L.height;let le=s.COLOR_BUFFER_BIT;const ee=L.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Ge=n.get(L),Te=T.length>1;if(Te)for(let ye=0;ye<T.length;ye++)t.bindFramebuffer(s.FRAMEBUFFER,Ge.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ye,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,Ge.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+ye,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,Ge.__webglMultisampledFramebuffer),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Ge.__webglFramebuffer);for(let ye=0;ye<T.length;ye++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(le|=s.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(le|=s.STENCIL_BUFFER_BIT)),Te){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Ge.__webglColorRenderbuffer[ye]);const He=n.get(T[ye]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,He,0)}s.blitFramebuffer(0,0,Y,te,0,0,Y,te,le,s.NEAREST),l===!0&&(je.length=0,F.length=0,je.push(s.COLOR_ATTACHMENT0+ye),L.depthBuffer&&L.resolveDepthBuffer===!1&&(je.push(ee),F.push(ee),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,F)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,je))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),Te)for(let ye=0;ye<T.length;ye++){t.bindFramebuffer(s.FRAMEBUFFER,Ge.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ye,s.RENDERBUFFER,Ge.__webglColorRenderbuffer[ye]);const He=n.get(T[ye]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,Ge.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+ye,s.TEXTURE_2D,He,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Ge.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.resolveDepthBuffer===!1&&l){const T=L.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[T])}}}function We(L){return Math.min(i.maxSamples,L.samples)}function Je(L){const T=n.get(L);return L.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function xe(L){const T=a.render.frame;h.get(L)!==T&&(h.set(L,T),L.update())}function rt(L,T){const Y=L.colorSpace,te=L.format,le=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||Y!==xn&&Y!==Di&&(xt.getTransfer(Y)===Ct?(te!==Dn||le!==xi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",Y)),T}function Ie(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(c.width=L.naturalWidth||L.width,c.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(c.width=L.displayWidth,c.height=L.displayHeight):(c.width=L.width,c.height=L.height),c}this.allocateTextureUnit=U,this.resetTextureUnits=w,this.setTexture2D=z,this.setTexture2DArray=G,this.setTexture3D=X,this.setTextureCube=k,this.rebindTextures=ke,this.setupRenderTarget=Ze,this.updateRenderTargetMipmap=we,this.updateMultisampleRenderTarget=St,this.setupDepthRenderbuffer=ze,this.setupFrameBufferTexture=ne,this.useMultisampledRTT=Je}function Fv(s,e){function t(n,i=Di){let r;const a=xt.getTransfer(i);if(n===xi)return s.UNSIGNED_BYTE;if(n===ac)return s.UNSIGNED_SHORT_4_4_4_4;if(n===oc)return s.UNSIGNED_SHORT_5_5_5_1;if(n===Lh)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===Ch)return s.BYTE;if(n===Ph)return s.SHORT;if(n===Or)return s.UNSIGNED_SHORT;if(n===rc)return s.INT;if(n===ts)return s.UNSIGNED_INT;if(n===Wn)return s.FLOAT;if(n===Qn)return s.HALF_FLOAT;if(n===Ih)return s.ALPHA;if(n===Dh)return s.RGB;if(n===Dn)return s.RGBA;if(n===Uh)return s.LUMINANCE;if(n===Nh)return s.LUMINANCE_ALPHA;if(n===Fs)return s.DEPTH_COMPONENT;if(n===Xs)return s.DEPTH_STENCIL;if(n===lc)return s.RED;if(n===cc)return s.RED_INTEGER;if(n===Fh)return s.RG;if(n===uc)return s.RG_INTEGER;if(n===hc)return s.RGBA_INTEGER;if(n===La||n===Ia||n===Da||n===Ua)if(a===Ct)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===La)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ia)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Da)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ua)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===La)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ia)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Da)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ua)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ul||n===hl||n===dl||n===fl)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===ul)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===hl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===dl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===fl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===pl||n===ml||n===gl)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===pl||n===ml)return a===Ct?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===gl)return a===Ct?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===_l||n===vl||n===xl||n===Ml||n===yl||n===Sl||n===bl||n===Tl||n===El||n===wl||n===Al||n===Rl||n===Cl||n===Pl)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===_l)return a===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===vl)return a===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===xl)return a===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ml)return a===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===yl)return a===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Sl)return a===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===bl)return a===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Tl)return a===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===El)return a===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===wl)return a===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Al)return a===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Rl)return a===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Cl)return a===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Pl)return a===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Na||n===Ll||n===Il)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Na)return a===Ct?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ll)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Il)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Oh||n===Dl||n===Ul||n===Nl)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Na)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Dl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ul)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Nl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ws?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:t}}const Ov={type:"move"};class Ho{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new nt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new nt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new nt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,r=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(const x of e.hand.values()){const m=t.getJointPose(x,n),u=this._getHandJoint(c,x);m!==null&&(u.matrix.fromArray(m.transform.matrix),u.matrix.decompose(u.position,u.rotation,u.scale),u.matrixWorldNeedsUpdate=!0,u.jointRadius=m.radius),u.visible=m!==null}const h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],f=h.position.distanceTo(d.position),p=.02,g=.005;c.inputState.pinching&&f>p+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=p-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Ov)))}return o!==null&&(o.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new nt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}const Bv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,kv=`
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

}`;class zv{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){const i=new jt,r=e.properties.get(i);r.__webglTexture=t.texture,(t.depthNear!==n.depthNear||t.depthFar!==n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new Kt({vertexShader:Bv,fragmentShader:kv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new de(new wn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Gv extends nr{constructor(e,t){super();const n=this;let i=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,d=null,f=null,p=null,g=null;const x=new zv,m=t.getContextAttributes();let u=null,_=null;const M=[],v=[],A=new Ke;let P=null;const C=new fn;C.viewport=new yt;const D=new fn;D.viewport=new yt;const b=[C,D],y=new Jp;let R=null,w=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let ie=M[K];return ie===void 0&&(ie=new Ho,M[K]=ie),ie.getTargetRaySpace()},this.getControllerGrip=function(K){let ie=M[K];return ie===void 0&&(ie=new Ho,M[K]=ie),ie.getGripSpace()},this.getHand=function(K){let ie=M[K];return ie===void 0&&(ie=new Ho,M[K]=ie),ie.getHandSpace()};function U(K){const ie=v.indexOf(K.inputSource);if(ie===-1)return;const ne=M[ie];ne!==void 0&&(ne.update(K.inputSource,K.frame,c||a),ne.dispatchEvent({type:K.type,data:K.inputSource}))}function N(){i.removeEventListener("select",U),i.removeEventListener("selectstart",U),i.removeEventListener("selectend",U),i.removeEventListener("squeeze",U),i.removeEventListener("squeezestart",U),i.removeEventListener("squeezeend",U),i.removeEventListener("end",N),i.removeEventListener("inputsourceschange",z);for(let K=0;K<M.length;K++){const ie=v[K];ie!==null&&(v[K]=null,M[K].disconnect(ie))}R=null,w=null,x.reset(),e.setRenderTarget(u),p=null,f=null,d=null,i=null,_=null,Ne.stop(),n.isPresenting=!1,e.setPixelRatio(P),e.setSize(A.width,A.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){r=K,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){o=K,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(K){c=K},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return d},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(K){if(i=K,i!==null){if(u=e.getRenderTarget(),i.addEventListener("select",U),i.addEventListener("selectstart",U),i.addEventListener("selectend",U),i.addEventListener("squeeze",U),i.addEventListener("squeezestart",U),i.addEventListener("squeezeend",U),i.addEventListener("end",N),i.addEventListener("inputsourceschange",z),m.xrCompatible!==!0&&await t.makeXRCompatible(),P=e.getPixelRatio(),e.getSize(A),i.enabledFeatures!==void 0&&i.enabledFeatures.includes("layers")){let ne=null,he=null,Ue=null;m.depth&&(Ue=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ne=m.stencil?Xs:Fs,he=m.stencil?Ws:ts);const ze={colorFormat:t.RGBA8,depthFormat:Ue,scaleFactor:r};d=new XRWebGLBinding(i,t),f=d.createProjectionLayer(ze),i.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),_=new Un(f.textureWidth,f.textureHeight,{format:Dn,type:xi,depthTexture:new sd(f.textureWidth,f.textureHeight,he,void 0,void 0,void 0,void 0,void 0,void 0,ne),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}else{const ne={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(i,t,ne),i.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),_=new Un(p.framebufferWidth,p.framebufferHeight,{format:Dn,type:xi,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await i.requestReferenceSpace(o),Ne.setContext(i),Ne.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function z(K){for(let ie=0;ie<K.removed.length;ie++){const ne=K.removed[ie],he=v.indexOf(ne);he>=0&&(v[he]=null,M[he].disconnect(ne))}for(let ie=0;ie<K.added.length;ie++){const ne=K.added[ie];let he=v.indexOf(ne);if(he===-1){for(let ze=0;ze<M.length;ze++)if(ze>=v.length){v.push(ne),he=ze;break}else if(v[ze]===null){v[ze]=ne,he=ze;break}if(he===-1)break}const Ue=M[he];Ue&&Ue.connect(ne)}}const G=new I,X=new I;function k(K,ie,ne){G.setFromMatrixPosition(ie.matrixWorld),X.setFromMatrixPosition(ne.matrixWorld);const he=G.distanceTo(X),Ue=ie.projectionMatrix.elements,ze=ne.projectionMatrix.elements,ke=Ue[14]/(Ue[10]-1),Ze=Ue[14]/(Ue[10]+1),we=(Ue[9]+1)/Ue[5],je=(Ue[9]-1)/Ue[5],F=(Ue[8]-1)/Ue[0],St=(ze[8]+1)/ze[0],We=ke*F,Je=ke*St,xe=he/(-F+St),rt=xe*-F;if(ie.matrixWorld.decompose(K.position,K.quaternion,K.scale),K.translateX(rt),K.translateZ(xe),K.matrixWorld.compose(K.position,K.quaternion,K.scale),K.matrixWorldInverse.copy(K.matrixWorld).invert(),Ue[10]===-1)K.projectionMatrix.copy(ie.projectionMatrix),K.projectionMatrixInverse.copy(ie.projectionMatrixInverse);else{const Ie=ke+xe,L=Ze+xe,T=We-rt,Y=Je+(he-rt),te=we*Ze/L*Ie,le=je*Ze/L*Ie;K.projectionMatrix.makePerspective(T,Y,te,le,Ie,L),K.projectionMatrixInverse.copy(K.projectionMatrix).invert()}}function $(K,ie){ie===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(ie.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(i===null)return;let ie=K.near,ne=K.far;x.texture!==null&&(x.depthNear>0&&(ie=x.depthNear),x.depthFar>0&&(ne=x.depthFar)),y.near=D.near=C.near=ie,y.far=D.far=C.far=ne,(R!==y.near||w!==y.far)&&(i.updateRenderState({depthNear:y.near,depthFar:y.far}),R=y.near,w=y.far),C.layers.mask=K.layers.mask|2,D.layers.mask=K.layers.mask|4,y.layers.mask=C.layers.mask|D.layers.mask;const he=K.parent,Ue=y.cameras;$(y,he);for(let ze=0;ze<Ue.length;ze++)$(Ue[ze],he);Ue.length===2?k(y,C,D):y.projectionMatrix.copy(C.projectionMatrix),Z(K,y,he)};function Z(K,ie,ne){ne===null?K.matrix.copy(ie.matrixWorld):(K.matrix.copy(ne.matrixWorld),K.matrix.invert(),K.matrix.multiply(ie.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(ie.projectionMatrix),K.projectionMatrixInverse.copy(ie.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=Ys*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return y},this.getFoveation=function(){if(!(f===null&&p===null))return l},this.setFoveation=function(K){l=K,f!==null&&(f.fixedFoveation=K),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=K)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(y)};let se=null;function _e(K,ie){if(h=ie.getViewerPose(c||a),g=ie,h!==null){const ne=h.views;p!==null&&(e.setRenderTargetFramebuffer(_,p.framebuffer),e.setRenderTarget(_));let he=!1;ne.length!==y.cameras.length&&(y.cameras.length=0,he=!0);for(let ze=0;ze<ne.length;ze++){const ke=ne[ze];let Ze=null;if(p!==null)Ze=p.getViewport(ke);else{const je=d.getViewSubImage(f,ke);Ze=je.viewport,ze===0&&(e.setRenderTargetTextures(_,je.colorTexture,f.ignoreDepthValues?void 0:je.depthStencilTexture),e.setRenderTarget(_))}let we=b[ze];we===void 0&&(we=new fn,we.layers.enable(ze),we.viewport=new yt,b[ze]=we),we.matrix.fromArray(ke.transform.matrix),we.matrix.decompose(we.position,we.quaternion,we.scale),we.projectionMatrix.fromArray(ke.projectionMatrix),we.projectionMatrixInverse.copy(we.projectionMatrix).invert(),we.viewport.set(Ze.x,Ze.y,Ze.width,Ze.height),ze===0&&(y.matrix.copy(we.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale)),he===!0&&y.cameras.push(we)}const Ue=i.enabledFeatures;if(Ue&&Ue.includes("depth-sensing")){const ze=d.getDepthInformation(ne[0]);ze&&ze.isValid&&ze.texture&&x.init(e,ze,i.renderState)}}for(let ne=0;ne<M.length;ne++){const he=v[ne],Ue=M[ne];he!==null&&Ue!==void 0&&Ue.update(he,ie,c||a)}se&&se(K,ie),ie.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ie}),g=null}const Ne=new ud;Ne.setAnimationLoop(_e),this.setAnimationLoop=function(K){se=K},this.dispose=function(){}}}const Yi=new ni,Vv=new st;function Hv(s,e){function t(m,u){m.matrixAutoUpdate===!0&&m.updateMatrix(),u.value.copy(m.matrix)}function n(m,u){u.color.getRGB(m.fogColor.value,qh(s)),u.isFog?(m.fogNear.value=u.near,m.fogFar.value=u.far):u.isFogExp2&&(m.fogDensity.value=u.density)}function i(m,u,_,M,v){u.isMeshBasicMaterial||u.isMeshLambertMaterial?r(m,u):u.isMeshToonMaterial?(r(m,u),d(m,u)):u.isMeshPhongMaterial?(r(m,u),h(m,u)):u.isMeshStandardMaterial?(r(m,u),f(m,u),u.isMeshPhysicalMaterial&&p(m,u,v)):u.isMeshMatcapMaterial?(r(m,u),g(m,u)):u.isMeshDepthMaterial?r(m,u):u.isMeshDistanceMaterial?(r(m,u),x(m,u)):u.isMeshNormalMaterial?r(m,u):u.isLineBasicMaterial?(a(m,u),u.isLineDashedMaterial&&o(m,u)):u.isPointsMaterial?l(m,u,_,M):u.isSpriteMaterial?c(m,u):u.isShadowMaterial?(m.color.value.copy(u.color),m.opacity.value=u.opacity):u.isShaderMaterial&&(u.uniformsNeedUpdate=!1)}function r(m,u){m.opacity.value=u.opacity,u.color&&m.diffuse.value.copy(u.color),u.emissive&&m.emissive.value.copy(u.emissive).multiplyScalar(u.emissiveIntensity),u.map&&(m.map.value=u.map,t(u.map,m.mapTransform)),u.alphaMap&&(m.alphaMap.value=u.alphaMap,t(u.alphaMap,m.alphaMapTransform)),u.bumpMap&&(m.bumpMap.value=u.bumpMap,t(u.bumpMap,m.bumpMapTransform),m.bumpScale.value=u.bumpScale,u.side===vn&&(m.bumpScale.value*=-1)),u.normalMap&&(m.normalMap.value=u.normalMap,t(u.normalMap,m.normalMapTransform),m.normalScale.value.copy(u.normalScale),u.side===vn&&m.normalScale.value.negate()),u.displacementMap&&(m.displacementMap.value=u.displacementMap,t(u.displacementMap,m.displacementMapTransform),m.displacementScale.value=u.displacementScale,m.displacementBias.value=u.displacementBias),u.emissiveMap&&(m.emissiveMap.value=u.emissiveMap,t(u.emissiveMap,m.emissiveMapTransform)),u.specularMap&&(m.specularMap.value=u.specularMap,t(u.specularMap,m.specularMapTransform)),u.alphaTest>0&&(m.alphaTest.value=u.alphaTest);const _=e.get(u),M=_.envMap,v=_.envMapRotation;M&&(m.envMap.value=M,Yi.copy(v),Yi.x*=-1,Yi.y*=-1,Yi.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(Yi.y*=-1,Yi.z*=-1),m.envMapRotation.value.setFromMatrix4(Vv.makeRotationFromEuler(Yi)),m.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=u.reflectivity,m.ior.value=u.ior,m.refractionRatio.value=u.refractionRatio),u.lightMap&&(m.lightMap.value=u.lightMap,m.lightMapIntensity.value=u.lightMapIntensity,t(u.lightMap,m.lightMapTransform)),u.aoMap&&(m.aoMap.value=u.aoMap,m.aoMapIntensity.value=u.aoMapIntensity,t(u.aoMap,m.aoMapTransform))}function a(m,u){m.diffuse.value.copy(u.color),m.opacity.value=u.opacity,u.map&&(m.map.value=u.map,t(u.map,m.mapTransform))}function o(m,u){m.dashSize.value=u.dashSize,m.totalSize.value=u.dashSize+u.gapSize,m.scale.value=u.scale}function l(m,u,_,M){m.diffuse.value.copy(u.color),m.opacity.value=u.opacity,m.size.value=u.size*_,m.scale.value=M*.5,u.map&&(m.map.value=u.map,t(u.map,m.uvTransform)),u.alphaMap&&(m.alphaMap.value=u.alphaMap,t(u.alphaMap,m.alphaMapTransform)),u.alphaTest>0&&(m.alphaTest.value=u.alphaTest)}function c(m,u){m.diffuse.value.copy(u.color),m.opacity.value=u.opacity,m.rotation.value=u.rotation,u.map&&(m.map.value=u.map,t(u.map,m.mapTransform)),u.alphaMap&&(m.alphaMap.value=u.alphaMap,t(u.alphaMap,m.alphaMapTransform)),u.alphaTest>0&&(m.alphaTest.value=u.alphaTest)}function h(m,u){m.specular.value.copy(u.specular),m.shininess.value=Math.max(u.shininess,1e-4)}function d(m,u){u.gradientMap&&(m.gradientMap.value=u.gradientMap)}function f(m,u){m.metalness.value=u.metalness,u.metalnessMap&&(m.metalnessMap.value=u.metalnessMap,t(u.metalnessMap,m.metalnessMapTransform)),m.roughness.value=u.roughness,u.roughnessMap&&(m.roughnessMap.value=u.roughnessMap,t(u.roughnessMap,m.roughnessMapTransform)),u.envMap&&(m.envMapIntensity.value=u.envMapIntensity)}function p(m,u,_){m.ior.value=u.ior,u.sheen>0&&(m.sheenColor.value.copy(u.sheenColor).multiplyScalar(u.sheen),m.sheenRoughness.value=u.sheenRoughness,u.sheenColorMap&&(m.sheenColorMap.value=u.sheenColorMap,t(u.sheenColorMap,m.sheenColorMapTransform)),u.sheenRoughnessMap&&(m.sheenRoughnessMap.value=u.sheenRoughnessMap,t(u.sheenRoughnessMap,m.sheenRoughnessMapTransform))),u.clearcoat>0&&(m.clearcoat.value=u.clearcoat,m.clearcoatRoughness.value=u.clearcoatRoughness,u.clearcoatMap&&(m.clearcoatMap.value=u.clearcoatMap,t(u.clearcoatMap,m.clearcoatMapTransform)),u.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=u.clearcoatRoughnessMap,t(u.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),u.clearcoatNormalMap&&(m.clearcoatNormalMap.value=u.clearcoatNormalMap,t(u.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(u.clearcoatNormalScale),u.side===vn&&m.clearcoatNormalScale.value.negate())),u.dispersion>0&&(m.dispersion.value=u.dispersion),u.iridescence>0&&(m.iridescence.value=u.iridescence,m.iridescenceIOR.value=u.iridescenceIOR,m.iridescenceThicknessMinimum.value=u.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=u.iridescenceThicknessRange[1],u.iridescenceMap&&(m.iridescenceMap.value=u.iridescenceMap,t(u.iridescenceMap,m.iridescenceMapTransform)),u.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=u.iridescenceThicknessMap,t(u.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),u.transmission>0&&(m.transmission.value=u.transmission,m.transmissionSamplerMap.value=_.texture,m.transmissionSamplerSize.value.set(_.width,_.height),u.transmissionMap&&(m.transmissionMap.value=u.transmissionMap,t(u.transmissionMap,m.transmissionMapTransform)),m.thickness.value=u.thickness,u.thicknessMap&&(m.thicknessMap.value=u.thicknessMap,t(u.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=u.attenuationDistance,m.attenuationColor.value.copy(u.attenuationColor)),u.anisotropy>0&&(m.anisotropyVector.value.set(u.anisotropy*Math.cos(u.anisotropyRotation),u.anisotropy*Math.sin(u.anisotropyRotation)),u.anisotropyMap&&(m.anisotropyMap.value=u.anisotropyMap,t(u.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=u.specularIntensity,m.specularColor.value.copy(u.specularColor),u.specularColorMap&&(m.specularColorMap.value=u.specularColorMap,t(u.specularColorMap,m.specularColorMapTransform)),u.specularIntensityMap&&(m.specularIntensityMap.value=u.specularIntensityMap,t(u.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,u){u.matcap&&(m.matcap.value=u.matcap)}function x(m,u){const _=e.get(u).light;m.referencePosition.value.setFromMatrixPosition(_.matrixWorld),m.nearDistance.value=_.shadow.camera.near,m.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function Wv(s,e,t,n){let i={},r={},a=[];const o=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function l(_,M){const v=M.program;n.uniformBlockBinding(_,v)}function c(_,M){let v=i[_.id];v===void 0&&(g(_),v=h(_),i[_.id]=v,_.addEventListener("dispose",m));const A=M.program;n.updateUBOMapping(_,A);const P=e.render.frame;r[_.id]!==P&&(f(_),r[_.id]=P)}function h(_){const M=d();_.__bindingPointIndex=M;const v=s.createBuffer(),A=_.__size,P=_.usage;return s.bindBuffer(s.UNIFORM_BUFFER,v),s.bufferData(s.UNIFORM_BUFFER,A,P),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,M,v),v}function d(){for(let _=0;_<o;_++)if(a.indexOf(_)===-1)return a.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(_){const M=i[_.id],v=_.uniforms,A=_.__cache;s.bindBuffer(s.UNIFORM_BUFFER,M);for(let P=0,C=v.length;P<C;P++){const D=Array.isArray(v[P])?v[P]:[v[P]];for(let b=0,y=D.length;b<y;b++){const R=D[b];if(p(R,P,b,A)===!0){const w=R.__offset,U=Array.isArray(R.value)?R.value:[R.value];let N=0;for(let z=0;z<U.length;z++){const G=U[z],X=x(G);typeof G=="number"||typeof G=="boolean"?(R.__data[0]=G,s.bufferSubData(s.UNIFORM_BUFFER,w+N,R.__data)):G.isMatrix3?(R.__data[0]=G.elements[0],R.__data[1]=G.elements[1],R.__data[2]=G.elements[2],R.__data[3]=0,R.__data[4]=G.elements[3],R.__data[5]=G.elements[4],R.__data[6]=G.elements[5],R.__data[7]=0,R.__data[8]=G.elements[6],R.__data[9]=G.elements[7],R.__data[10]=G.elements[8],R.__data[11]=0):(G.toArray(R.__data,N),N+=X.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,w,R.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function p(_,M,v,A){const P=_.value,C=M+"_"+v;if(A[C]===void 0)return typeof P=="number"||typeof P=="boolean"?A[C]=P:A[C]=P.clone(),!0;{const D=A[C];if(typeof P=="number"||typeof P=="boolean"){if(D!==P)return A[C]=P,!0}else if(D.equals(P)===!1)return D.copy(P),!0}return!1}function g(_){const M=_.uniforms;let v=0;const A=16;for(let C=0,D=M.length;C<D;C++){const b=Array.isArray(M[C])?M[C]:[M[C]];for(let y=0,R=b.length;y<R;y++){const w=b[y],U=Array.isArray(w.value)?w.value:[w.value];for(let N=0,z=U.length;N<z;N++){const G=U[N],X=x(G),k=v%A,$=k%X.boundary,Z=k+$;v+=$,Z!==0&&A-Z<X.storage&&(v+=A-Z),w.__data=new Float32Array(X.storage/Float32Array.BYTES_PER_ELEMENT),w.__offset=v,v+=X.storage}}}const P=v%A;return P>0&&(v+=A-P),_.__size=v,_.__cache={},this}function x(_){const M={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(M.boundary=4,M.storage=4):_.isVector2?(M.boundary=8,M.storage=8):_.isVector3||_.isColor?(M.boundary=16,M.storage=12):_.isVector4?(M.boundary=16,M.storage=16):_.isMatrix3?(M.boundary=48,M.storage=48):_.isMatrix4?(M.boundary=64,M.storage=64):_.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",_),M}function m(_){const M=_.target;M.removeEventListener("dispose",m);const v=a.indexOf(M.__bindingPointIndex);a.splice(v,1),s.deleteBuffer(i[M.id]),delete i[M.id],delete r[M.id]}function u(){for(const _ in i)s.deleteBuffer(i[_]);a=[],i={},r={}}return{bind:l,update:c,dispose:u}}class Xv{constructor(e={}){const{canvas:t=Kf(),context:n=null,depth:i=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reverseDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;const g=new Uint32Array(4),x=new Int32Array(4);let m=null,u=null;const _=[],M=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=kt,this.toneMapping=ki,this.toneMappingExposure=1;const v=this;let A=!1,P=0,C=0,D=null,b=-1,y=null;const R=new yt,w=new yt;let U=null;const N=new Ee(0);let z=0,G=t.width,X=t.height,k=1,$=null,Z=null;const se=new yt(0,0,G,X),_e=new yt(0,0,G,X);let Ne=!1;const K=new gc;let ie=!1,ne=!1;this.transmissionResolutionScale=1;const he=new st,Ue=new st,ze=new I,ke=new yt,Ze={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let we=!1;function je(){return D===null?k:1}let F=n;function St(E,V){return t.getContext(E,V)}try{const E={alpha:!0,depth:i,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${ic}`),t.addEventListener("webglcontextlost",W,!1),t.addEventListener("webglcontextrestored",pe,!1),t.addEventListener("webglcontextcreationerror",ve,!1),F===null){const V="webgl2";if(F=St(V,E),F===null)throw St(V)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(E){throw console.error("THREE.WebGLRenderer: "+E.message),E}let We,Je,xe,rt,Ie,L,T,Y,te,le,ee,Ge,Te,ye,He,Q,Se,Ye,Qe,Oe,ae,fe,J,O;function ue(){We=new e_(F),We.init(),fe=new Fv(F,We),Je=new Kg(F,We,e,fe),xe=new Uv(F,We),Je.reverseDepthBuffer&&f&&xe.buffers.depth.setReversed(!0),rt=new i_(F),Ie=new yv,L=new Nv(F,We,xe,Ie,Je,fe,rt),T=new $g(v),Y=new Qg(v),te=new um(F),J=new Yg(F,te),le=new t_(F,te,rt,J),ee=new r_(F,le,te,rt),Qe=new s_(F,Je,L),Q=new jg(Ie),Ge=new Mv(v,T,Y,We,Je,J,Q),Te=new Hv(v,Ie),ye=new bv,He=new Cv(We),Ye=new Xg(v,T,Y,xe,ee,p,l),Se=new Iv(v,ee,Je),O=new Wv(F,rt,Je,xe),Oe=new qg(F,We,rt),ae=new n_(F,We,rt),rt.programs=Ge.programs,v.capabilities=Je,v.extensions=We,v.properties=Ie,v.renderLists=ye,v.shadowMap=Se,v.state=xe,v.info=rt}ue();const B=new Gv(v,F);this.xr=B,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){const E=We.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){const E=We.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return k},this.setPixelRatio=function(E){E!==void 0&&(k=E,this.setSize(G,X,!1))},this.getSize=function(E){return E.set(G,X)},this.setSize=function(E,V,q=!0){if(B.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}G=E,X=V,t.width=Math.floor(E*k),t.height=Math.floor(V*k),q===!0&&(t.style.width=E+"px",t.style.height=V+"px"),this.setViewport(0,0,E,V)},this.getDrawingBufferSize=function(E){return E.set(G*k,X*k).floor()},this.setDrawingBufferSize=function(E,V,q){G=E,X=V,k=q,t.width=Math.floor(E*q),t.height=Math.floor(V*q),this.setViewport(0,0,E,V)},this.getCurrentViewport=function(E){return E.copy(R)},this.getViewport=function(E){return E.copy(se)},this.setViewport=function(E,V,q,j){E.isVector4?se.set(E.x,E.y,E.z,E.w):se.set(E,V,q,j),xe.viewport(R.copy(se).multiplyScalar(k).round())},this.getScissor=function(E){return E.copy(_e)},this.setScissor=function(E,V,q,j){E.isVector4?_e.set(E.x,E.y,E.z,E.w):_e.set(E,V,q,j),xe.scissor(w.copy(_e).multiplyScalar(k).round())},this.getScissorTest=function(){return Ne},this.setScissorTest=function(E){xe.setScissorTest(Ne=E)},this.setOpaqueSort=function(E){$=E},this.setTransparentSort=function(E){Z=E},this.getClearColor=function(E){return E.copy(Ye.getClearColor())},this.setClearColor=function(){Ye.setClearColor.apply(Ye,arguments)},this.getClearAlpha=function(){return Ye.getClearAlpha()},this.setClearAlpha=function(){Ye.setClearAlpha.apply(Ye,arguments)},this.clear=function(E=!0,V=!0,q=!0){let j=0;if(E){let H=!1;if(D!==null){const me=D.texture.format;H=me===hc||me===uc||me===cc}if(H){const me=D.texture.type,Ce=me===xi||me===ts||me===Or||me===Ws||me===ac||me===oc,Be=Ye.getClearColor(),Fe=Ye.getClearAlpha(),tt=Be.r,it=Be.g,$e=Be.b;Ce?(g[0]=tt,g[1]=it,g[2]=$e,g[3]=Fe,F.clearBufferuiv(F.COLOR,0,g)):(x[0]=tt,x[1]=it,x[2]=$e,x[3]=Fe,F.clearBufferiv(F.COLOR,0,x))}else j|=F.COLOR_BUFFER_BIT}V&&(j|=F.DEPTH_BUFFER_BIT),q&&(j|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),F.clear(j)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",W,!1),t.removeEventListener("webglcontextrestored",pe,!1),t.removeEventListener("webglcontextcreationerror",ve,!1),Ye.dispose(),ye.dispose(),He.dispose(),Ie.dispose(),T.dispose(),Y.dispose(),ee.dispose(),J.dispose(),O.dispose(),Ge.dispose(),B.dispose(),B.removeEventListener("sessionstart",yi),B.removeEventListener("sessionend",qn),be.stop()};function W(E){E.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),A=!0}function pe(){console.log("THREE.WebGLRenderer: Context Restored."),A=!1;const E=rt.autoReset,V=Se.enabled,q=Se.autoUpdate,j=Se.needsUpdate,H=Se.type;ue(),rt.autoReset=E,Se.enabled=V,Se.autoUpdate=q,Se.needsUpdate=j,Se.type=H}function ve(E){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function Xe(E){const V=E.target;V.removeEventListener("dispose",Xe),ft(V)}function ft(E){Dt(E),Ie.remove(E)}function Dt(E){const V=Ie.get(E).programs;V!==void 0&&(V.forEach(function(q){Ge.releaseProgram(q)}),E.isShaderMaterial&&Ge.releaseShaderCache(E))}this.renderBufferDirect=function(E,V,q,j,H,me){V===null&&(V=Ze);const Ce=H.isMesh&&H.matrixWorld.determinant()<0,Be=is(E,V,q,j,H);xe.setMaterial(j,Ce);let Fe=q.index,tt=1;if(j.wireframe===!0){if(Fe=le.getWireframeAttribute(q),Fe===void 0)return;tt=2}const it=q.drawRange,$e=q.attributes.position;let vt=it.start*tt,bt=(it.start+it.count)*tt;me!==null&&(vt=Math.max(vt,me.start*tt),bt=Math.min(bt,(me.start+me.count)*tt)),Fe!==null?(vt=Math.max(vt,0),bt=Math.min(bt,Fe.count)):$e!=null&&(vt=Math.max(vt,0),bt=Math.min(bt,$e.count));const ce=bt-vt;if(ce<0||ce===1/0)return;J.setup(H,j,Be,q,Fe);let oe,ge=Oe;if(Fe!==null&&(oe=te.get(Fe),ge=ae,ge.setIndex(oe)),H.isMesh)j.wireframe===!0?(xe.setLineWidth(j.wireframeLinewidth*je()),ge.setMode(F.LINES)):ge.setMode(F.TRIANGLES);else if(H.isLine){let re=j.linewidth;re===void 0&&(re=1),xe.setLineWidth(re*je()),H.isLineSegments?ge.setMode(F.LINES):H.isLineLoop?ge.setMode(F.LINE_LOOP):ge.setMode(F.LINE_STRIP)}else H.isPoints?ge.setMode(F.POINTS):H.isSprite&&ge.setMode(F.TRIANGLES);if(H.isBatchedMesh)if(H._multiDrawInstances!==null)ge.renderMultiDrawInstances(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount,H._multiDrawInstances);else if(We.get("WEBGL_multi_draw"))ge.renderMultiDraw(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount);else{const re=H._multiDrawStarts,Pe=H._multiDrawCounts,Le=H._multiDrawCount,ot=Fe?te.get(Fe).bytesPerElement:1,wt=Ie.get(j).currentProgram.getUniforms();for(let Mt=0;Mt<Le;Mt++)wt.setValue(F,"_gl_DrawID",Mt),ge.render(re[Mt]/ot,Pe[Mt])}else if(H.isInstancedMesh)ge.renderInstances(vt,ce,H.count);else if(q.isInstancedBufferGeometry){const re=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,Pe=Math.min(q.instanceCount,re);ge.renderInstances(vt,ce,Pe)}else ge.render(vt,ce)};function pt(E,V,q){E.transparent===!0&&E.side===zn&&E.forceSinglePass===!1?(E.side=vn,E.needsUpdate=!0,jn(E,V,q),E.side=ei,E.needsUpdate=!0,jn(E,V,q),E.side=zn):jn(E,V,q)}this.compile=function(E,V,q=null){q===null&&(q=E),u=He.get(q),u.init(V),M.push(u),q.traverseVisible(function(H){H.isLight&&H.layers.test(V.layers)&&(u.pushLight(H),H.castShadow&&u.pushShadow(H))}),E!==q&&E.traverseVisible(function(H){H.isLight&&H.layers.test(V.layers)&&(u.pushLight(H),H.castShadow&&u.pushShadow(H))}),u.setupLights();const j=new Set;return E.traverse(function(H){if(!(H.isMesh||H.isPoints||H.isLine||H.isSprite))return;const me=H.material;if(me)if(Array.isArray(me))for(let Ce=0;Ce<me.length;Ce++){const Be=me[Ce];pt(Be,q,H),j.add(Be)}else pt(me,q,H),j.add(me)}),M.pop(),u=null,j},this.compileAsync=function(E,V,q=null){const j=this.compile(E,V,q);return new Promise(H=>{function me(){if(j.forEach(function(Ce){Ie.get(Ce).currentProgram.isReady()&&j.delete(Ce)}),j.size===0){H(E);return}setTimeout(me,10)}We.get("KHR_parallel_shader_compile")!==null?me():setTimeout(me,10)})};let rn=null;function Mn(E){rn&&rn(E)}function yi(){be.stop()}function qn(){be.start()}const be=new ud;be.setAnimationLoop(Mn),typeof self<"u"&&be.setContext(self),this.setAnimationLoop=function(E){rn=E,B.setAnimationLoop(E),E===null?be.stop():be.start()},B.addEventListener("sessionstart",yi),B.addEventListener("sessionend",qn),this.render=function(E,V){if(V!==void 0&&V.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),V.parent===null&&V.matrixWorldAutoUpdate===!0&&V.updateMatrixWorld(),B.enabled===!0&&B.isPresenting===!0&&(B.cameraAutoUpdate===!0&&B.updateCamera(V),V=B.getCamera()),E.isScene===!0&&E.onBeforeRender(v,E,V,D),u=He.get(E,M.length),u.init(V),M.push(u),Ue.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),K.setFromProjectionMatrix(Ue),ne=this.localClippingEnabled,ie=Q.init(this.clippingPlanes,ne),m=ye.get(E,_.length),m.init(),_.push(m),B.enabled===!0&&B.isPresenting===!0){const me=v.xr.getDepthSensingMesh();me!==null&&Rt(me,V,-1/0,v.sortObjects)}Rt(E,V,0,v.sortObjects),m.finish(),v.sortObjects===!0&&m.sort($,Z),we=B.enabled===!1||B.isPresenting===!1||B.hasDepthSensing()===!1,we&&Ye.addToRenderList(m,E),this.info.render.frame++,ie===!0&&Q.beginShadows();const q=u.state.shadowsArray;Se.render(q,E,V),ie===!0&&Q.endShadows(),this.info.autoReset===!0&&this.info.reset();const j=m.opaque,H=m.transmissive;if(u.setupLights(),V.isArrayCamera){const me=V.cameras;if(H.length>0)for(let Ce=0,Be=me.length;Ce<Be;Ce++){const Fe=me[Ce];Kn(j,H,E,Fe)}we&&Ye.render(E);for(let Ce=0,Be=me.length;Ce<Be;Ce++){const Fe=me[Ce];an(m,E,Fe,Fe.viewport)}}else H.length>0&&Kn(j,H,E,V),we&&Ye.render(E),an(m,E,V);D!==null&&C===0&&(L.updateMultisampleRenderTarget(D),L.updateRenderTargetMipmap(D)),E.isScene===!0&&E.onAfterRender(v,E,V),J.resetDefaultState(),b=-1,y=null,M.pop(),M.length>0?(u=M[M.length-1],ie===!0&&Q.setGlobalState(v.clippingPlanes,u.state.camera)):u=null,_.pop(),_.length>0?m=_[_.length-1]:m=null};function Rt(E,V,q,j){if(E.visible===!1)return;if(E.layers.test(V.layers)){if(E.isGroup)q=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(V);else if(E.isLight)u.pushLight(E),E.castShadow&&u.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||K.intersectsSprite(E)){j&&ke.setFromMatrixPosition(E.matrixWorld).applyMatrix4(Ue);const Ce=ee.update(E),Be=E.material;Be.visible&&m.push(E,Ce,Be,q,ke.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||K.intersectsObject(E))){const Ce=ee.update(E),Be=E.material;if(j&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),ke.copy(E.boundingSphere.center)):(Ce.boundingSphere===null&&Ce.computeBoundingSphere(),ke.copy(Ce.boundingSphere.center)),ke.applyMatrix4(E.matrixWorld).applyMatrix4(Ue)),Array.isArray(Be)){const Fe=Ce.groups;for(let tt=0,it=Fe.length;tt<it;tt++){const $e=Fe[tt],vt=Be[$e.materialIndex];vt&&vt.visible&&m.push(E,Ce,vt,q,ke.z,$e)}}else Be.visible&&m.push(E,Ce,Be,q,ke.z,null)}}const me=E.children;for(let Ce=0,Be=me.length;Ce<Be;Ce++)Rt(me[Ce],V,q,j)}function an(E,V,q,j){const H=E.opaque,me=E.transmissive,Ce=E.transparent;u.setupLightsView(q),ie===!0&&Q.setGlobalState(v.clippingPlanes,q),j&&xe.viewport(R.copy(j)),H.length>0&&ht(H,V,q),me.length>0&&ht(me,V,q),Ce.length>0&&ht(Ce,V,q),xe.buffers.depth.setTest(!0),xe.buffers.depth.setMask(!0),xe.buffers.color.setMask(!0),xe.setPolygonOffset(!1)}function Kn(E,V,q,j){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;u.state.transmissionRenderTarget[j.id]===void 0&&(u.state.transmissionRenderTarget[j.id]=new Un(1,1,{generateMipmaps:!0,type:We.has("EXT_color_buffer_half_float")||We.has("EXT_color_buffer_float")?Qn:xi,minFilter:Hn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:xt.workingColorSpace}));const me=u.state.transmissionRenderTarget[j.id],Ce=j.viewport||R;me.setSize(Ce.z*v.transmissionResolutionScale,Ce.w*v.transmissionResolutionScale);const Be=v.getRenderTarget();v.setRenderTarget(me),v.getClearColor(N),z=v.getClearAlpha(),z<1&&v.setClearColor(16777215,.5),v.clear(),we&&Ye.render(q);const Fe=v.toneMapping;v.toneMapping=ki;const tt=j.viewport;if(j.viewport!==void 0&&(j.viewport=void 0),u.setupLightsView(j),ie===!0&&Q.setGlobalState(v.clippingPlanes,j),ht(E,q,j),L.updateMultisampleRenderTarget(me),L.updateRenderTargetMipmap(me),We.has("WEBGL_multisampled_render_to_texture")===!1){let it=!1;for(let $e=0,vt=V.length;$e<vt;$e++){const bt=V[$e],ce=bt.object,oe=bt.geometry,ge=bt.material,re=bt.group;if(ge.side===zn&&ce.layers.test(j.layers)){const Pe=ge.side;ge.side=vn,ge.needsUpdate=!0,cr(ce,q,j,oe,ge,re),ge.side=Pe,ge.needsUpdate=!0,it=!0}}it===!0&&(L.updateMultisampleRenderTarget(me),L.updateRenderTargetMipmap(me))}v.setRenderTarget(Be),v.setClearColor(N,z),tt!==void 0&&(j.viewport=tt),v.toneMapping=Fe}function ht(E,V,q){const j=V.isScene===!0?V.overrideMaterial:null;for(let H=0,me=E.length;H<me;H++){const Ce=E[H],Be=Ce.object,Fe=Ce.geometry,tt=j===null?Ce.material:j,it=Ce.group;Be.layers.test(q.layers)&&cr(Be,V,q,Fe,tt,it)}}function cr(E,V,q,j,H,me){E.onBeforeRender(v,V,q,j,H,me),E.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),H.onBeforeRender(v,V,q,j,E,me),H.transparent===!0&&H.side===zn&&H.forceSinglePass===!1?(H.side=vn,H.needsUpdate=!0,v.renderBufferDirect(q,V,j,H,E,me),H.side=ei,H.needsUpdate=!0,v.renderBufferDirect(q,V,j,H,E,me),H.side=zn):v.renderBufferDirect(q,V,j,H,E,me),E.onAfterRender(v,V,q,j,H,me)}function jn(E,V,q){V.isScene!==!0&&(V=Ze);const j=Ie.get(E),H=u.state.lights,me=u.state.shadowsArray,Ce=H.state.version,Be=Ge.getParameters(E,H.state,me,V,q),Fe=Ge.getProgramCacheKey(Be);let tt=j.programs;j.environment=E.isMeshStandardMaterial?V.environment:null,j.fog=V.fog,j.envMap=(E.isMeshStandardMaterial?Y:T).get(E.envMap||j.environment),j.envMapRotation=j.environment!==null&&E.envMap===null?V.environmentRotation:E.envMapRotation,tt===void 0&&(E.addEventListener("dispose",Xe),tt=new Map,j.programs=tt);let it=tt.get(Fe);if(it!==void 0){if(j.currentProgram===it&&j.lightsStateVersion===Ce)return $n(E,Be),it}else Be.uniforms=Ge.getUniforms(E),E.onBeforeCompile(Be,v),it=Ge.acquireProgram(Be,Fe),tt.set(Fe,it),j.uniforms=Be.uniforms;const $e=j.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&($e.clippingPlanes=Q.uniform),$n(E,Be),j.needsLights=ro(E),j.lightsStateVersion=Ce,j.needsLights&&($e.ambientLightColor.value=H.state.ambient,$e.lightProbe.value=H.state.probe,$e.directionalLights.value=H.state.directional,$e.directionalLightShadows.value=H.state.directionalShadow,$e.spotLights.value=H.state.spot,$e.spotLightShadows.value=H.state.spotShadow,$e.rectAreaLights.value=H.state.rectArea,$e.ltc_1.value=H.state.rectAreaLTC1,$e.ltc_2.value=H.state.rectAreaLTC2,$e.pointLights.value=H.state.point,$e.pointLightShadows.value=H.state.pointShadow,$e.hemisphereLights.value=H.state.hemi,$e.directionalShadowMap.value=H.state.directionalShadowMap,$e.directionalShadowMatrix.value=H.state.directionalShadowMatrix,$e.spotShadowMap.value=H.state.spotShadowMap,$e.spotLightMatrix.value=H.state.spotLightMatrix,$e.spotLightMap.value=H.state.spotLightMap,$e.pointShadowMap.value=H.state.pointShadowMap,$e.pointShadowMatrix.value=H.state.pointShadowMatrix),j.currentProgram=it,j.uniformsList=null,it}function Nn(E){if(E.uniformsList===null){const V=E.currentProgram.getUniforms();E.uniformsList=Fa.seqWithValue(V.seq,E.uniforms)}return E.uniformsList}function $n(E,V){const q=Ie.get(E);q.outputColorSpace=V.outputColorSpace,q.batching=V.batching,q.batchingColor=V.batchingColor,q.instancing=V.instancing,q.instancingColor=V.instancingColor,q.instancingMorph=V.instancingMorph,q.skinning=V.skinning,q.morphTargets=V.morphTargets,q.morphNormals=V.morphNormals,q.morphColors=V.morphColors,q.morphTargetsCount=V.morphTargetsCount,q.numClippingPlanes=V.numClippingPlanes,q.numIntersection=V.numClipIntersection,q.vertexAlphas=V.vertexAlphas,q.vertexTangents=V.vertexTangents,q.toneMapping=V.toneMapping}function is(E,V,q,j,H){V.isScene!==!0&&(V=Ze),L.resetTextureUnits();const me=V.fog,Ce=j.isMeshStandardMaterial?V.environment:null,Be=D===null?v.outputColorSpace:D.isXRRenderTarget===!0?D.texture.colorSpace:xn,Fe=(j.isMeshStandardMaterial?Y:T).get(j.envMap||Ce),tt=j.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,it=!!q.attributes.tangent&&(!!j.normalMap||j.anisotropy>0),$e=!!q.morphAttributes.position,vt=!!q.morphAttributes.normal,bt=!!q.morphAttributes.color;let ce=ki;j.toneMapped&&(D===null||D.isXRRenderTarget===!0)&&(ce=v.toneMapping);const oe=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,ge=oe!==void 0?oe.length:0,re=Ie.get(j),Pe=u.state.lights;if(ie===!0&&(ne===!0||E!==y)){const mt=E===y&&j.id===b;Q.setState(j,E,mt)}let Le=!1;j.version===re.__version?(re.needsLights&&re.lightsStateVersion!==Pe.state.version||re.outputColorSpace!==Be||H.isBatchedMesh&&re.batching===!1||!H.isBatchedMesh&&re.batching===!0||H.isBatchedMesh&&re.batchingColor===!0&&H.colorTexture===null||H.isBatchedMesh&&re.batchingColor===!1&&H.colorTexture!==null||H.isInstancedMesh&&re.instancing===!1||!H.isInstancedMesh&&re.instancing===!0||H.isSkinnedMesh&&re.skinning===!1||!H.isSkinnedMesh&&re.skinning===!0||H.isInstancedMesh&&re.instancingColor===!0&&H.instanceColor===null||H.isInstancedMesh&&re.instancingColor===!1&&H.instanceColor!==null||H.isInstancedMesh&&re.instancingMorph===!0&&H.morphTexture===null||H.isInstancedMesh&&re.instancingMorph===!1&&H.morphTexture!==null||re.envMap!==Fe||j.fog===!0&&re.fog!==me||re.numClippingPlanes!==void 0&&(re.numClippingPlanes!==Q.numPlanes||re.numIntersection!==Q.numIntersection)||re.vertexAlphas!==tt||re.vertexTangents!==it||re.morphTargets!==$e||re.morphNormals!==vt||re.morphColors!==bt||re.toneMapping!==ce||re.morphTargetsCount!==ge)&&(Le=!0):(Le=!0,re.__version=j.version);let ot=re.currentProgram;Le===!0&&(ot=jn(j,V,H));let wt=!1,Mt=!1,Gt=!1;const et=ot.getUniforms(),qe=re.uniforms;if(xe.useProgram(ot.program)&&(wt=!0,Mt=!0,Gt=!0),j.id!==b&&(b=j.id,Mt=!0),wt||y!==E){xe.buffers.depth.getReversed()?(he.copy(E.projectionMatrix),$f(he),Zf(he),et.setValue(F,"projectionMatrix",he)):et.setValue(F,"projectionMatrix",E.projectionMatrix),et.setValue(F,"viewMatrix",E.matrixWorldInverse);const Nt=et.map.cameraPosition;Nt!==void 0&&Nt.setValue(F,ze.setFromMatrixPosition(E.matrixWorld)),Je.logarithmicDepthBuffer&&et.setValue(F,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(j.isMeshPhongMaterial||j.isMeshToonMaterial||j.isMeshLambertMaterial||j.isMeshBasicMaterial||j.isMeshStandardMaterial||j.isShaderMaterial)&&et.setValue(F,"isOrthographic",E.isOrthographicCamera===!0),y!==E&&(y=E,Mt=!0,Gt=!0)}if(H.isSkinnedMesh){et.setOptional(F,H,"bindMatrix"),et.setOptional(F,H,"bindMatrixInverse");const mt=H.skeleton;mt&&(mt.boneTexture===null&&mt.computeBoneTexture(),et.setValue(F,"boneTexture",mt.boneTexture,L))}H.isBatchedMesh&&(et.setOptional(F,H,"batchingTexture"),et.setValue(F,"batchingTexture",H._matricesTexture,L),et.setOptional(F,H,"batchingIdTexture"),et.setValue(F,"batchingIdTexture",H._indirectTexture,L),et.setOptional(F,H,"batchingColorTexture"),H._colorsTexture!==null&&et.setValue(F,"batchingColorTexture",H._colorsTexture,L));const Ve=q.morphAttributes;if((Ve.position!==void 0||Ve.normal!==void 0||Ve.color!==void 0)&&Qe.update(H,q,ot),(Mt||re.receiveShadow!==H.receiveShadow)&&(re.receiveShadow=H.receiveShadow,et.setValue(F,"receiveShadow",H.receiveShadow)),j.isMeshGouraudMaterial&&j.envMap!==null&&(qe.envMap.value=Fe,qe.flipEnvMap.value=Fe.isCubeTexture&&Fe.isRenderTargetTexture===!1?-1:1),j.isMeshStandardMaterial&&j.envMap===null&&V.environment!==null&&(qe.envMapIntensity.value=V.environmentIntensity),Mt&&(et.setValue(F,"toneMappingExposure",v.toneMappingExposure),re.needsLights&&ur(qe,Gt),me&&j.fog===!0&&Te.refreshFogUniforms(qe,me),Te.refreshMaterialUniforms(qe,j,k,X,u.state.transmissionRenderTarget[E.id]),Fa.upload(F,Nn(re),qe,L)),j.isShaderMaterial&&j.uniformsNeedUpdate===!0&&(Fa.upload(F,Nn(re),qe,L),j.uniformsNeedUpdate=!1),j.isSpriteMaterial&&et.setValue(F,"center",H.center),et.setValue(F,"modelViewMatrix",H.modelViewMatrix),et.setValue(F,"normalMatrix",H.normalMatrix),et.setValue(F,"modelMatrix",H.matrixWorld),j.isShaderMaterial||j.isRawShaderMaterial){const mt=j.uniformsGroups;for(let Nt=0,yn=mt.length;Nt<yn;Nt++){const Qt=mt[Nt];O.update(Qt,ot),O.bind(Qt,ot)}}return ot}function ur(E,V){E.ambientLightColor.needsUpdate=V,E.lightProbe.needsUpdate=V,E.directionalLights.needsUpdate=V,E.directionalLightShadows.needsUpdate=V,E.pointLights.needsUpdate=V,E.pointLightShadows.needsUpdate=V,E.spotLights.needsUpdate=V,E.spotLightShadows.needsUpdate=V,E.rectAreaLights.needsUpdate=V,E.hemisphereLights.needsUpdate=V}function ro(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return P},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return D},this.setRenderTargetTextures=function(E,V,q){Ie.get(E.texture).__webglTexture=V,Ie.get(E.depthTexture).__webglTexture=q;const j=Ie.get(E);j.__hasExternalTextures=!0,j.__autoAllocateDepthBuffer=q===void 0,j.__autoAllocateDepthBuffer||We.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),j.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(E,V){const q=Ie.get(E);q.__webglFramebuffer=V,q.__useDefaultFramebuffer=V===void 0};const ao=F.createFramebuffer();this.setRenderTarget=function(E,V=0,q=0){D=E,P=V,C=q;let j=!0,H=null,me=!1,Ce=!1;if(E){const Fe=Ie.get(E);if(Fe.__useDefaultFramebuffer!==void 0)xe.bindFramebuffer(F.FRAMEBUFFER,null),j=!1;else if(Fe.__webglFramebuffer===void 0)L.setupRenderTarget(E);else if(Fe.__hasExternalTextures)L.rebindTextures(E,Ie.get(E.texture).__webglTexture,Ie.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){const $e=E.depthTexture;if(Fe.__boundDepthTexture!==$e){if($e!==null&&Ie.has($e)&&(E.width!==$e.image.width||E.height!==$e.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");L.setupDepthRenderbuffer(E)}}const tt=E.texture;(tt.isData3DTexture||tt.isDataArrayTexture||tt.isCompressedArrayTexture)&&(Ce=!0);const it=Ie.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(it[V])?H=it[V][q]:H=it[V],me=!0):E.samples>0&&L.useMultisampledRTT(E)===!1?H=Ie.get(E).__webglMultisampledFramebuffer:Array.isArray(it)?H=it[q]:H=it,R.copy(E.viewport),w.copy(E.scissor),U=E.scissorTest}else R.copy(se).multiplyScalar(k).floor(),w.copy(_e).multiplyScalar(k).floor(),U=Ne;if(q!==0&&(H=ao),xe.bindFramebuffer(F.FRAMEBUFFER,H)&&j&&xe.drawBuffers(E,H),xe.viewport(R),xe.scissor(w),xe.setScissorTest(U),me){const Fe=Ie.get(E.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+V,Fe.__webglTexture,q)}else if(Ce){const Fe=Ie.get(E.texture),tt=V;F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,Fe.__webglTexture,q,tt)}else if(E!==null&&q!==0){const Fe=Ie.get(E.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Fe.__webglTexture,q)}b=-1},this.readRenderTargetPixels=function(E,V,q,j,H,me,Ce){if(!(E&&E.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Be=Ie.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Ce!==void 0&&(Be=Be[Ce]),Be){xe.bindFramebuffer(F.FRAMEBUFFER,Be);try{const Fe=E.texture,tt=Fe.format,it=Fe.type;if(!Je.textureFormatReadable(tt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Je.textureTypeReadable(it)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}V>=0&&V<=E.width-j&&q>=0&&q<=E.height-H&&F.readPixels(V,q,j,H,fe.convert(tt),fe.convert(it),me)}finally{const Fe=D!==null?Ie.get(D).__webglFramebuffer:null;xe.bindFramebuffer(F.FRAMEBUFFER,Fe)}}},this.readRenderTargetPixelsAsync=async function(E,V,q,j,H,me,Ce){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Be=Ie.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Ce!==void 0&&(Be=Be[Ce]),Be){const Fe=E.texture,tt=Fe.format,it=Fe.type;if(!Je.textureFormatReadable(tt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Je.textureTypeReadable(it))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(V>=0&&V<=E.width-j&&q>=0&&q<=E.height-H){xe.bindFramebuffer(F.FRAMEBUFFER,Be);const $e=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,$e),F.bufferData(F.PIXEL_PACK_BUFFER,me.byteLength,F.STREAM_READ),F.readPixels(V,q,j,H,fe.convert(tt),fe.convert(it),0);const vt=D!==null?Ie.get(D).__webglFramebuffer:null;xe.bindFramebuffer(F.FRAMEBUFFER,vt);const bt=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await jf(F,bt,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,$e),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,me),F.deleteBuffer($e),F.deleteSync(bt),me}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(E,V=null,q=0){E.isTexture!==!0&&(Cs("WebGLRenderer: copyFramebufferToTexture function signature has changed."),V=arguments[0]||null,E=arguments[1]);const j=Math.pow(2,-q),H=Math.floor(E.image.width*j),me=Math.floor(E.image.height*j),Ce=V!==null?V.x:0,Be=V!==null?V.y:0;L.setTexture2D(E,0),F.copyTexSubImage2D(F.TEXTURE_2D,q,0,0,Ce,Be,H,me),xe.unbindTexture()};const ss=F.createFramebuffer(),Xt=F.createFramebuffer();this.copyTextureToTexture=function(E,V,q=null,j=null,H=0,me=null){E.isTexture!==!0&&(Cs("WebGLRenderer: copyTextureToTexture function signature has changed."),j=arguments[0]||null,E=arguments[1],V=arguments[2],me=arguments[3]||0,q=null),me===null&&(H!==0?(Cs("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),me=H,H=0):me=0);let Ce,Be,Fe,tt,it,$e,vt,bt,ce;const oe=E.isCompressedTexture?E.mipmaps[me]:E.image;if(q!==null)Ce=q.max.x-q.min.x,Be=q.max.y-q.min.y,Fe=q.isBox3?q.max.z-q.min.z:1,tt=q.min.x,it=q.min.y,$e=q.isBox3?q.min.z:0;else{const Ve=Math.pow(2,-H);Ce=Math.floor(oe.width*Ve),Be=Math.floor(oe.height*Ve),E.isDataArrayTexture?Fe=oe.depth:E.isData3DTexture?Fe=Math.floor(oe.depth*Ve):Fe=1,tt=0,it=0,$e=0}j!==null?(vt=j.x,bt=j.y,ce=j.z):(vt=0,bt=0,ce=0);const ge=fe.convert(V.format),re=fe.convert(V.type);let Pe;V.isData3DTexture?(L.setTexture3D(V,0),Pe=F.TEXTURE_3D):V.isDataArrayTexture||V.isCompressedArrayTexture?(L.setTexture2DArray(V,0),Pe=F.TEXTURE_2D_ARRAY):(L.setTexture2D(V,0),Pe=F.TEXTURE_2D),F.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,V.flipY),F.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),F.pixelStorei(F.UNPACK_ALIGNMENT,V.unpackAlignment);const Le=F.getParameter(F.UNPACK_ROW_LENGTH),ot=F.getParameter(F.UNPACK_IMAGE_HEIGHT),wt=F.getParameter(F.UNPACK_SKIP_PIXELS),Mt=F.getParameter(F.UNPACK_SKIP_ROWS),Gt=F.getParameter(F.UNPACK_SKIP_IMAGES);F.pixelStorei(F.UNPACK_ROW_LENGTH,oe.width),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,oe.height),F.pixelStorei(F.UNPACK_SKIP_PIXELS,tt),F.pixelStorei(F.UNPACK_SKIP_ROWS,it),F.pixelStorei(F.UNPACK_SKIP_IMAGES,$e);const et=E.isDataArrayTexture||E.isData3DTexture,qe=V.isDataArrayTexture||V.isData3DTexture;if(E.isDepthTexture){const Ve=Ie.get(E),mt=Ie.get(V),Nt=Ie.get(Ve.__renderTarget),yn=Ie.get(mt.__renderTarget);xe.bindFramebuffer(F.READ_FRAMEBUFFER,Nt.__webglFramebuffer),xe.bindFramebuffer(F.DRAW_FRAMEBUFFER,yn.__webglFramebuffer);for(let Qt=0;Qt<Fe;Qt++)et&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Ie.get(E).__webglTexture,H,$e+Qt),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Ie.get(V).__webglTexture,me,ce+Qt)),F.blitFramebuffer(tt,it,Ce,Be,vt,bt,Ce,Be,F.DEPTH_BUFFER_BIT,F.NEAREST);xe.bindFramebuffer(F.READ_FRAMEBUFFER,null),xe.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(H!==0||E.isRenderTargetTexture||Ie.has(E)){const Ve=Ie.get(E),mt=Ie.get(V);xe.bindFramebuffer(F.READ_FRAMEBUFFER,ss),xe.bindFramebuffer(F.DRAW_FRAMEBUFFER,Xt);for(let Nt=0;Nt<Fe;Nt++)et?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Ve.__webglTexture,H,$e+Nt):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Ve.__webglTexture,H),qe?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,mt.__webglTexture,me,ce+Nt):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,mt.__webglTexture,me),H!==0?F.blitFramebuffer(tt,it,Ce,Be,vt,bt,Ce,Be,F.COLOR_BUFFER_BIT,F.NEAREST):qe?F.copyTexSubImage3D(Pe,me,vt,bt,ce+Nt,tt,it,Ce,Be):F.copyTexSubImage2D(Pe,me,vt,bt,tt,it,Ce,Be);xe.bindFramebuffer(F.READ_FRAMEBUFFER,null),xe.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else qe?E.isDataTexture||E.isData3DTexture?F.texSubImage3D(Pe,me,vt,bt,ce,Ce,Be,Fe,ge,re,oe.data):V.isCompressedArrayTexture?F.compressedTexSubImage3D(Pe,me,vt,bt,ce,Ce,Be,Fe,ge,oe.data):F.texSubImage3D(Pe,me,vt,bt,ce,Ce,Be,Fe,ge,re,oe):E.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,me,vt,bt,Ce,Be,ge,re,oe.data):E.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,me,vt,bt,oe.width,oe.height,ge,oe.data):F.texSubImage2D(F.TEXTURE_2D,me,vt,bt,Ce,Be,ge,re,oe);F.pixelStorei(F.UNPACK_ROW_LENGTH,Le),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,ot),F.pixelStorei(F.UNPACK_SKIP_PIXELS,wt),F.pixelStorei(F.UNPACK_SKIP_ROWS,Mt),F.pixelStorei(F.UNPACK_SKIP_IMAGES,Gt),me===0&&V.generateMipmaps&&F.generateMipmap(Pe),xe.unbindTexture()},this.copyTextureToTexture3D=function(E,V,q=null,j=null,H=0){return E.isTexture!==!0&&(Cs("WebGLRenderer: copyTextureToTexture3D function signature has changed."),q=arguments[0]||null,j=arguments[1]||null,E=arguments[2],V=arguments[3],H=arguments[4]||0),Cs('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(E,V,q,j,H)},this.initRenderTarget=function(E){Ie.get(E).__webglFramebuffer===void 0&&L.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?L.setTextureCube(E,0):E.isData3DTexture?L.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?L.setTexture2DArray(E,0):L.setTexture2D(E,0),xe.unbindTexture()},this.resetState=function(){P=0,C=0,D=null,xe.reset(),J.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return mi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorspace=xt._getDrawingBufferColorSpace(e),t.unpackColorSpace=xt._getUnpackColorSpace()}}const md={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class or{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const Yv=new eo(-1,1,1,-1,0,1);class qv extends sn{constructor(){super(),this.setAttribute("position",new Ft([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Ft([0,2,0,0,2,0],2))}}const Kv=new qv;class bc{constructor(e){this._mesh=new de(Kv,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,Yv)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class jv extends or{constructor(e,t){super(),this.textureID=t!==void 0?t:"tDiffuse",e instanceof Kt?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Ks.clone(e.uniforms),this.material=new Kt({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this.fsQuad=new bc(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class $u extends or{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){const i=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(i.REPLACE,i.REPLACE,i.REPLACE),r.buffers.stencil.setFunc(i.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(i.EQUAL,1,4294967295),r.buffers.stencil.setOp(i.KEEP,i.KEEP,i.KEEP),r.buffers.stencil.setLocked(!0)}}class $v extends or{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class Zv{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){const n=e.getSize(new Ke);this._width=n.width,this._height=n.height,t=new Un(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Qn}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new jv(md),this.copyPass.material.blending=_i,this.clock=new cd}swapBuffers(){const e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){const t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());const t=this.renderer.getRenderTarget();let n=!1;for(let i=0,r=this.passes.length;i<r;i++){const a=this.passes[i];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(i),a.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),a.needsSwap){if(n){const o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}$u!==void 0&&(a instanceof $u?n=!0:a instanceof $v&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){const t=this.renderer.getSize(new Ke);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;const n=this._width*this._pixelRatio,i=this._height*this._pixelRatio;this.renderTarget1.setSize(n,i),this.renderTarget2.setSize(n,i);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,i)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class Jv extends or{constructor(e,t,n=null,i=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=i,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new Ee}render(e,t,n){const i=e.autoClear;e.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=i}}const Qv={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Ee(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class Qs extends or{constructor(e,t,n,i){super(),this.strength=t!==void 0?t:1,this.radius=n,this.threshold=i,this.resolution=e!==void 0?new Ke(e.x,e.y):new Ke(256,256),this.clearColor=new Ee(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new Un(r,a,{type:Qn}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let d=0;d<this.nMips;d++){const f=new Un(r,a,{type:Qn});f.texture.name="UnrealBloomPass.h"+d,f.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(f);const p=new Un(r,a,{type:Qn});p.texture.name="UnrealBloomPass.v"+d,p.texture.generateMipmaps=!1,this.renderTargetsVertical.push(p),r=Math.round(r/2),a=Math.round(a/2)}const o=Qv;this.highPassUniforms=Ks.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=i,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Kt({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];const l=[3,5,7,9,11];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let d=0;d<this.nMips;d++)this.separableBlurMaterials.push(this.getSeparableBlurMaterial(l[d])),this.separableBlurMaterials[d].uniforms.invSize.value=new Ke(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;const c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new I(1,1,1),new I(1,1,1),new I(1,1,1),new I(1,1,1),new I(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;const h=md;this.copyUniforms=Ks.clone(h.uniforms),this.blendMaterial=new Kt({uniforms:this.copyUniforms,vertexShader:h.vertexShader,fragmentShader:h.fragmentShader,blending:Bi,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new Ee,this.oldClearAlpha=1,this.basic=new At,this.fsQuad=new bc(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),i=Math.round(t/2);this.renderTargetBright.setSize(n,i);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,i),this.renderTargetsVertical[r].setSize(n,i),this.separableBlurMaterials[r].uniforms.invSize.value=new Ke(1/n,1/i),n=Math.round(n/2),i=Math.round(i/2)}render(e,t,n,i,r){e.getClearColor(this._oldClearColor),this.oldClearAlpha=e.getClearAlpha();const a=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=n.texture,e.setRenderTarget(null),e.clear(),this.fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this.fsQuad.render(e);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this.fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=Qs.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this.fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=Qs.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this.fsQuad.render(e),o=this.renderTargetsVertical[l];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this.fsQuad.render(e),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(n),this.fsQuad.render(e)),e.setClearColor(this._oldClearColor,this.oldClearAlpha),e.autoClear=a}getSeparableBlurMaterial(e){const t=[];for(let n=0;n<e;n++)t.push(.39894*Math.exp(-.5*n*n/(e*e))/e);return new Kt({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new Ke(.5,.5)},direction:{value:new Ke(.5,.5)},gaussianCoefficients:{value:t}},vertexShader:`varying vec2 vUv;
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
				}`})}getCompositeMaterial(e){return new Kt({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}}Qs.BlurDirectionX=new Ke(1,0);Qs.BlurDirectionY=new Ke(0,1);const ex={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};class tx extends or{constructor(){super();const e=ex;this.uniforms=Ks.clone(e.uniforms),this.material=new Pp({name:e.name,uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader}),this.fsQuad=new bc(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},xt.getTransfer(this._outputColorSpace)===Ct&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Sh?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===bh?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Th?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===sc?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Eh?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===wh&&(this.material.defines.NEUTRAL_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}const at=1/16,Ut=64,Sa=4e-4;function Pi(s,e,t,n,i,r,a=!1,o=!1){let l=(t+Sa)/Ut,c=(t+i-Sa)/Ut,h=1-(n+Sa)/Ut,d=1-(n+r-Sa)/Ut;a&&([l,c]=[c,l]),o&&([h,d]=[d,h]);const f=e*4;s.setXY(f+0,l,h),s.setXY(f+1,c,h),s.setXY(f+2,l,d),s.setXY(f+3,c,d)}function nx(s,e=1,t=.86){const n=s.attributes.position,i=new Float32Array(n.count*3);s.computeBoundingBox();const r=s.boundingBox.min.y,a=s.boundingBox.max.y,o=Math.max(1e-4,a-r);for(let l=0;l<n.count;l++){const c=(n.getY(l)-r)/o,h=t+(e-t)*c;i[l*3+0]=h,i[l*3+1]=h,i[l*3+2]=h}s.setAttribute("color",new pn(i,3))}function ix(s,e,t,n,i,r=0,a=null,o=[1,.88]){const l=new De((s+r*2)*at,(e+r*2)*at,(t+r*2)*at),c=l.attributes.uv,h=a?a.yOffset:0,d=a?a.h:e;return Pi(c,0,n+t+s,i+t+h,t,d),Pi(c,1,n,i+t+h,t,d),!a||a.useTop?Pi(c,2,n+t,i,s,t):Pi(c,2,n+t,i+t+h,s,1),!a||a.useBottom?Pi(c,3,n+t+s,i,s,t,!1,!0):Pi(c,3,n+t,i+t+h+d-1,s,1),Pi(c,4,n+t,i+t+h,s,d),Pi(c,5,n+t+s+t,i+t+h,s,d),c.needsUpdate=!0,nx(l,o[0],o[1]),l}function gd(s){const t=Ut*4,n=Ut*4,i=document.createElement("canvas");i.width=t,i.height=n;const r=i.getContext("2d"),a=document.createElement("canvas");a.width=t,a.height=n;const o=a.getContext("2d"),l=s.data,c=(f,p)=>{const g=Math.max(0,Math.min(Ut-1,f)),m=(Math.max(0,Math.min(Ut-1,p))*Ut+g)*4;return l[m+3]<20?.5:(.299*l[m]+.587*l[m+1]+.114*l[m+2])/255};for(let f=0;f<Ut;f++)for(let p=0;p<Ut;p++){const g=(f*Ut+p)*4,x=l[g],m=l[g+1],u=l[g+2],_=l[g+3],M=c(p,f),v=(Math.max(x,m,u)-Math.min(x,m,u))/255,A=Math.round(112+M*68+v*26),C=p>=8&&p<=15&&f>=11&&f<=14&&(M>.72||v>.32||M<.18);let D=178;if(C?D=42:v>.34?D=115:M<.18?D=148:M>.74&&(D=165),o.fillStyle=`rgb(${D},${D},${D})`,o.fillRect(p*4,f*4,4,4),r.fillStyle=`rgb(${A},${A},${A})`,r.fillRect(p*4,f*4,4,4),_>20){const b=Math.abs(M-c(p+1,f)),y=Math.abs(M-c(p,f+1));if(b>.08){const R=Math.max(40,A-Math.round(b*95));r.fillStyle=`rgb(${R},${R},${R})`,r.fillRect(p*4+4-1,f*4,1,4)}if(y>.08){const R=Math.max(40,A-Math.round(y*95));r.fillStyle=`rgb(${R},${R},${R})`,r.fillRect(p*4,f*4+4-1,4,1)}}}const h=new Mi(i);h.magFilter=bn,h.minFilter=Hn;const d=new Mi(a);return d.magFilter=zt,d.minFilter=zt,{bumpMap:h,roughnessMap:d}}function sx(s,e,t,n,i,r,a=.42,o=null){const l=s.data,c=[],h=[],d=[],f=[],p=new Ee;let g=0;const x=(y,R,w,U,N,z,G,X,k=1)=>{p.setRGB(z/255,G/255,X/255,kt);const $=p.r*k,Z=p.g*k,se=p.b*k;c.push(...y,...R,...w,...U);for(let _e=0;_e<4;_e++)h.push(N[0],N[1],N[2]),d.push($,Z,se);f.push(g,g+1,g+2,g,g+2,g+3),g+=4},m=(y,R,w,U,N,z,G,X,k,$=1)=>{x([y,R,z],[U,R,z],[U,N,z],[y,N,z],[0,0,1],G,X,k,$),x([U,R,w],[y,R,w],[y,N,w],[U,N,w],[0,0,-1],G,X,k,$),x([U,R,z],[U,R,w],[U,N,w],[U,N,z],[1,0,0],G,X,k,$*.94),x([y,R,w],[y,R,z],[y,N,z],[y,N,w],[-1,0,0],G,X,k,$*.94),x([y,N,z],[U,N,z],[U,N,w],[y,N,w],[0,1,0],G,X,k,Math.min(1.04,$*1.04)),x([y,R,w],[U,R,w],[U,R,z],[y,R,z],[0,-1,0],G,X,k,$*.84)},u=(y,R)=>{if(y<0||y>=Ut||R<0||R>=Ut)return null;const w=(R*Ut+y)*4;return l[w+3]<40?null:[l[w],l[w+1],l[w+2]]},_=e*at/2,M=t*at/2,v=n*at/2,A=a*at,P=.04*at,C=o?o.yOffset:0,D=o?o.h:t;for(let y=0;y<D;y++){const R=.92+(1-y/Math.max(1,D))*.08;for(let w=0;w<e;w++){const U=u(i+n+w,r+n+C+y);if(!U)continue;const N=-_+w*at,z=M-y*at;m(N,z-at,v-P,N+at,z,v+A,U[0],U[1],U[2],R)}}for(let y=0;y<D;y++){const R=.92+(1-y/Math.max(1,D))*.08;for(let w=0;w<e;w++){const U=u(i+n+e+n+w,r+n+C+y);if(!U)continue;const N=_-w*at,z=M-y*at;m(N-at,z-at,-v-A,N,z,-v+P,U[0],U[1],U[2],R)}}for(let y=0;y<D;y++){const R=.92+(1-y/Math.max(1,D))*.08;for(let w=0;w<n;w++){const U=u(i+n+e+w,r+n+C+y);if(!U)continue;const N=v-w*at,z=M-y*at;m(_-P,z-at,N-at,_+A,z,N,U[0],U[1],U[2],R)}}for(let y=0;y<D;y++){const R=.92+(1-y/Math.max(1,D))*.08;for(let w=0;w<n;w++){const U=u(i+w,r+n+C+y);if(!U)continue;const N=-v+w*at,z=M-y*at;m(-_-A,z-at,N,-_+P,z,N+at,U[0],U[1],U[2],R)}}if(!o||o.useTop)for(let y=0;y<n;y++)for(let R=0;R<e;R++){const w=u(i+n+R,r+y);if(!w)continue;const U=-_+R*at,N=-v+y*at;m(U,M-P,N,U+at,M+A,N+at,w[0],w[1],w[2],1)}if(!o||o.useBottom)for(let y=0;y<n;y++)for(let R=0;R<e;R++){const w=u(i+n+e+R,r+y);if(!w)continue;const U=-_+R*at,N=v-y*at;m(U,-M-A,N-at,U+at,-M+P,N,w[0],w[1],w[2],.88)}if(c.length===0)return null;const b=new sn;return b.setAttribute("position",new Ft(c,3)),b.setAttribute("normal",new Ft(h,3)),b.setAttribute("color",new Ft(d,3)),b.setIndex(f),b}function qa(s,e,t,n,i,r,a,o,l,c,h=null,d=.42,f=[1,.88]){const p=new nt,g=ix(s,e,t,n,i,0,h,f),x=new de(g,o);if(x.castShadow=!0,x.receiveShadow=!0,p.add(x),c&&l){const m=sx(c,s,e,t,r,a,d,h);if(m){const u=new de(m,l);u.castShadow=!0,u.receiveShadow=!0,p.add(u)}}return p}function ba(s,e,t,n,i,r,a){const o=new nt,l=qa(4,6,4,s,e,t,n,i,r,a,{yOffset:0,h:6,useTop:!0,useBottom:!1},.34,[.98,.9]);l.position.y=-3*at,o.add(l);const c=new nt;c.position.y=-5.85*at,o.add(c);const h=qa(4,6,4,s,e,t,n,i,r,a,{yOffset:6,h:6,useTop:!1,useBottom:!0},.34,[.95,.86]);return h.position.y=-3.15*at,c.add(h),{root:o,joint:c}}function Zu(s){return new Promise((e,t)=>{const n=new Image;n.crossOrigin="anonymous",n.onload=()=>{const i=document.createElement("canvas");i.width=Ut,i.height=Ut;const r=i.getContext("2d",{willReadFrequently:!0});r.imageSmoothingEnabled=!1,r.drawImage(n,0,0,Ut,Ut);const a=r.getImageData(0,0,Ut,Ut),o=new Mi(i);o.magFilter=zt,o.minFilter=zt,o.generateMipmaps=!1,o.colorSpace=kt,o.needsUpdate=!0;const{bumpMap:l,roughnessMap:c}=gd(a);e({map:o,bumpMap:l,roughnessMap:c,imageData:a})},n.onerror=t,n.src=s})}function rx(s){const{skin:e="#e5b899",skinShade:t="#cfa082",hair:n="#26201c",hairHi:i="#3b322c",eye:r="#243040",jacket:a="#3c4c5c",jacketTrim:o="#5a6e82",shirt:l="#d6d4ce",pants:c="#252932",shoes:h="#1a1c21"}=s,d=document.createElement("canvas");d.width=Ut,d.height=Ut;const f=d.getContext("2d",{willReadFrequently:!0});f.clearRect(0,0,Ut,Ut);const p=(v,A,P,C,D)=>{f.fillStyle=D,f.fillRect(v,A,P,C)};p(0,8,32,8,n),p(8,0,8,8,n),p(16,0,8,8,t),p(8,8,8,8,e),p(8,8,8,2,n),p(8,10,1,2,n),p(15,10,1,2,n),p(9,12,1,1,"#f4f4f2"),p(10,12,1,1,r),p(13,12,1,1,r),p(14,12,1,1,"#f4f4f2"),p(11,14,2,1,t),p(40,8,8,2,i),p(41,10,2,1,i),p(45,10,2,1,i),p(32,8,8,3,i),p(48,8,8,3,i),p(16,16,24,16,a),p(22,20,4,10,l),p(21,20,1,12,o),p(26,20,1,12,o),p(20,30,8,2,c);const g=(v,A)=>{p(v,A,16,16,a),p(v,A+12,16,4,e),p(v+4,A+11,8,1,o),p(v+8,A,4,4,t)};g(40,16),g(32,48);const x=(v,A)=>{p(v,A,16,16,c),p(v,A+13,16,3,h),p(v+4,A+14,4,1,"#d8d8d5")};x(0,16),x(16,48);const m=f.getImageData(0,0,Ut,Ut),u=new Mi(d);u.magFilter=zt,u.minFilter=zt,u.generateMipmaps=!1,u.colorSpace=kt,u.needsUpdate=!0;const{bumpMap:_,roughnessMap:M}=gd(m);return{map:u,bumpMap:_,roughnessMap:M,imageData:m}}function Hl(s,e={}){const{extrudeOverlay:t=!0,bumpScale:n=.018,envMapIntensity:i=.9}=e,r=new lt({map:s.map,bumpMap:s.bumpMap,bumpScale:n,roughnessMap:s.roughnessMap,roughness:1,metalness:.06,vertexColors:!0,envMapIntensity:i}),a=t?new lt({vertexColors:!0,roughness:.62,metalness:.08,envMapIntensity:i*1.1}):null,o=t?s.imageData:null,l=new nt,c=new nt;c.position.y=12*at,l.add(c);const h=new nt;c.add(h);const d=qa(8,12,4,16,16,16,32,r,a,o,null,.36,[.98,.84]);d.position.y=6*at,h.add(d);const f=new nt;f.position.y=12*at,h.add(f);const p=qa(8,8,8,0,0,32,0,r,a,o,null,.48,[1.02,.88]);p.position.y=4*at,f.add(p);const g=ba(40,16,40,32,r,a,o);g.root.position.set(-6*at,11.2*at,0),h.add(g.root);const x=ba(32,48,48,48,r,a,o);x.root.position.set(6*at,11.2*at,0),h.add(x.root);const m=ba(0,16,0,32,r,a,o);m.root.position.set(-2*at,0,0),c.add(m.root);const u=ba(16,48,0,48,r,a,o);return u.root.position.set(2*at,0,0),c.add(u.root),{root:l,pelvis:c,torso:h,head:f,rightArm:g.root,rightElbow:g.joint,leftArm:x.root,leftElbow:x.joint,rightLeg:m.root,rightKnee:m.joint,leftLeg:u.root,leftKnee:u.joint}}const Vn={standoff:{label:"Stand-Off",blue:{pos:[-.31,0,.02],rotY:-1.26,pelvisY:.74,torso:[-.06,.12,.03],head:[.05,.92,-.05],rightArm:[-.36,.28,.28],rightElbow:[-.88,0,0],leftArm:[.16,-.06,-.22],leftElbow:[-.42,0,0],rightLeg:[-.2,.08,.09],rightKnee:[.24,0,0],leftLeg:[.16,-.06,-.06],leftKnee:[.1,0,0]},purple:{pos:[.31,0,-.02],rotY:1.26,pelvisY:.74,torso:[-.06,-.12,-.03],head:[.04,-.92,.05],rightArm:[-.46,.2,.26],rightElbow:[-.95,0,0],leftArm:[.2,-.08,-.24],leftElbow:[-.48,0,0],rightLeg:[.16,.06,.06],rightKnee:[.1,0,0],leftLeg:[-.22,-.08,-.09],leftKnee:[.26,0,0]}},guard:{label:"Guard",blue:{pos:[-.32,0,.03],rotY:-1.36,pelvisY:.67,torso:[.14,.16,.03],head:[-.04,1,-.06],rightArm:[-.92,.16,.3],rightElbow:[-1.05,0,0],leftArm:[-.62,-.24,-.38],leftElbow:[-1.18,0,0],rightLeg:[-.44,.12,.14],rightKnee:[.62,0,0],leftLeg:[.34,-.1,-.1],leftKnee:[.26,0,0]},purple:{pos:[.32,0,-.03],rotY:1.36,pelvisY:.67,torso:[.14,-.16,-.03],head:[-.04,-1,.06],rightArm:[-.66,.24,.38],rightElbow:[-1.18,0,0],leftArm:[-.9,-.16,-.3],leftElbow:[-1.02,0,0],rightLeg:[.34,.1,.1],rightKnee:[.26,0,0],leftLeg:[-.44,-.12,-.14],leftKnee:[.62,0,0]}},chill:{label:"Chill",blue:{pos:[-.29,0,.01],rotY:-1.14,pelvisY:.73,torso:[-.1,.1,.05],head:[.08,.78,.06],rightArm:[.14,.05,.18],rightElbow:[-.36,0,0],leftArm:[-.28,-.28,-.22],leftElbow:[-.92,0,0],rightLeg:[-.26,.12,.1],rightKnee:[.34,0,0],leftLeg:[.08,-.04,-.04],leftKnee:[.06,0,0]},purple:{pos:[.29,0,-.01],rotY:1.14,pelvisY:.73,torso:[-.1,-.1,-.05],head:[.07,-.78,-.06],rightArm:[-.3,.28,.22],rightElbow:[-.94,0,0],leftArm:[.16,-.06,-.18],leftElbow:[-.34,0,0],rightLeg:[.08,.04,.04],rightKnee:[.06,0,0],leftLeg:[-.24,-.12,-.1],leftKnee:[.32,0,0]}}};function Ui(s,e,t){return s+(e-s)*t}function Zn(s,e,t){s.rotation.x=Ui(s.rotation.x,e[0],t),s.rotation.y=Ui(s.rotation.y,e[1],t),s.rotation.z=Ui(s.rotation.z,e[2],t)}function pi(s,e,t,n,i){s.root.position.x=Ui(s.root.position.x,e.pos[0],t),s.root.position.y=Ui(s.root.position.y,e.pos[1],t),s.root.position.z=Ui(s.root.position.z,e.pos[2],t),s.root.rotation.y=Ui(s.root.rotation.y,e.rotY,t);const r=i?Math.sin(n*1.6)*.015:0,a=i?Math.sin(n*.95)*.032:0,o=i?Math.sin(n*1.6+.5)*.022:0;s.pelvis.position.y=Ui(s.pelvis.position.y,e.pelvisY+r*.35,t),Zn(s.torso,[e.torso[0]+r,e.torso[1],e.torso[2]],t),Zn(s.head,[e.head[0]-r*.7,e.head[1]+a,e.head[2]],t),Zn(s.rightArm,[e.rightArm[0]+o,e.rightArm[1],e.rightArm[2]],t),Zn(s.rightElbow,e.rightElbow,t),Zn(s.leftArm,[e.leftArm[0]-o,e.leftArm[1],e.leftArm[2]],t),Zn(s.leftElbow,e.leftElbow,t),Zn(s.rightLeg,e.rightLeg,t),Zn(s.rightKnee,e.rightKnee,t),Zn(s.leftLeg,e.leftLeg,t),Zn(s.leftKnee,e.leftKnee,t)}const Ta=64,Ea=5e-4;function Es(s,e,t,n,i,r){const a=(t+Ea)/Ta,o=(t+i-Ea)/Ta,l=1-(n+Ea)/Ta,c=1-(n+r-Ea)/Ta,h=e*4;s.setXY(h+0,a,l),s.setXY(h+1,o,l),s.setXY(h+2,a,c),s.setXY(h+3,o,c)}function Ju(s,e,t,n,i){const r=new De(s,e,t),a=r.attributes.uv;return Es(a,0,n+8,i+4,4,12),Es(a,1,n,i+4,4,12),Es(a,2,n+4,i,4,4),Es(a,3,n+8,i,4,4),Es(a,4,n+4,i+4,4,12),Es(a,5,n+12,i+4,4,12),a.needsUpdate=!0,r}function wa(s,e){const t=new lt({map:s.map,bumpMap:s.bumpMap,bumpScale:.014,roughnessMap:s.roughnessMap,roughness:.86,metalness:.04,envMapIntensity:.42}),n=new lt({map:s.map,transparent:!0,alphaTest:.45,roughness:.82,metalness:.06,envMapIntensity:.45}),i=e?32:40,r=e?48:16,a=e?48:40,o=e?48:32,l=new nt,c=Ju(.11,.56,.11,i,r);c.rotateX(-Math.PI/2);const h=Ju(.124,.576,.124,a,o);h.rotateX(-Math.PI/2);const d=new de(c,t),f=new de(h,n);return d.position.z=-.26,f.position.z=-.26,l.add(d,f),l}function ax(s){const e=new nt;e.name="car_bolted_cockpit",e.visible=!1;const t=new Js("#cddfff",.65,2.8,1.2);t.position.set(0,.34,-.25),e.add(t);const n=new An({color:"#16181f",roughness:.84,metalness:.06,envMapIntensity:.5}),i=new An({color:"#1d212b",roughness:.34,metalness:.42,clearcoat:.7,clearcoatRoughness:.14,envMapIntensity:1}),r=new lt({color:"#aeb8c8",roughness:.25,metalness:.88,envMapIntensity:1.25}),a=new At({color:new Ee("#ff7a2e").multiplyScalar(1.3),toneMapped:!1}),o=new de(new Bs(.042,.052,.28,14),n);o.rotation.x=Math.PI/2+.24,o.position.set(0,-.025,.12),e.add(o);const l=new nt;l.rotation.x=.24,e.add(l);const c=.205,h=new de(new Ur(c,.024,14,38),n);l.add(h);const d=new de(new De(.024,.054,.054),a);d.position.set(0,c,0),l.add(d);const f=new de(new Bs(.068,.072,.048,18),i);f.rotation.x=Math.PI/2,f.position.z=.01,l.add(f);const p=new de(new Ur(.034,.0045,8,20),r);p.position.z=-.016,l.add(p);const g=new de(new De(.155,.034,.02),i);g.position.set(.098,-.012,.006),g.rotation.z=-.12;const x=new de(new De(.155,.034,.02),i);x.position.set(-.098,-.012,.006),x.rotation.z=.12;const m=new de(new De(.045,.15,.02),i);m.position.set(0,-.112,.006),l.add(g,x,m);const u=[],_=["#35e0ff","#35e0ff","#4eff88","#4eff88","#ffb830","#ff4d2e","#ff1f1f"];for(let xe=0;xe<7;xe++){const rt=new At({color:"#1b202a",toneMapped:!1});u.push({mat:rt,activeColor:new Ee(_[xe]).multiplyScalar(1.6)});const Ie=new de(new De(.016,.01,.012),rt),L=(3-xe)/3*.36;Ie.position.set(Math.sin(L)*(c-.015),Math.cos(L)*(c-.015)-.01,-.024),Ie.rotation.z=-L,l.add(Ie)}const M=new nt;M.position.set(-.34,-.22,.04),e.add(M);const v=new de(new De(.14,.035,.18),i),A=new de(new De(.032,.04,.11),n);M.add(v,A);const P=new nt;P.position.set(0,.015,0),M.add(P);const C=new de(new Bs(.011,.014,.15,10),r);C.position.y=.075;const D=new de(new Ja(.031,14,12),i);D.position.y=.155;const b=new At({color:new Ee("#ff7a2e").multiplyScalar(1.35),toneMapped:!1}),y=new de(new Ur(.026,.005,8,18),b);y.rotation.x=Math.PI/2,y.position.y=.162,P.add(C,D,y);const R={cobalt:{left:wa(s.cobalt,!0),right:wa(s.cobalt,!1)},violet:{left:wa(s.violet,!0),right:wa(s.violet,!1)}},w=new nt,U=new nt;w.add(R.cobalt.left,R.violet.left),U.add(R.cobalt.right,R.violet.right),e.add(w,U);let N="cobalt",z=!0,G=0,X=.72,k=1;const $=new I(.32,-.14,-.54),Z=new I(-.32,-.14,-.54),se=new I,_e=new I,Ne=new I,K=new I,ie=new I,ne=new I,he=new I(0,1,0),Ue=new st,ze=new ti,ke=new ti,Ze=new I(0,0,1);function we(xe){N=xe==="violet"?"violet":"cobalt",R.cobalt.left.visible=N==="cobalt",R.cobalt.right.visible=N==="cobalt",R.violet.left.visible=N==="violet",R.violet.right.visible=N==="violet"}function je(xe){z=!!xe,M.position.set(z?-.34:.34,-.22,.04)}function F(xe){a.color.set(xe).multiplyScalar(1.45),b.color.set(xe).multiplyScalar(1.55)}function St(xe=!0){X=.72,G=X,k=xe?1:-1}function We(xe,rt,Ie,L=0){xe.position.copy(rt),ne.copy(rt).sub(Ie).normalize(),Ue.lookAt(rt.clone().add(ne),rt,he),ze.setFromRotationMatrix(Ue),ke.setFromAxisAngle(Ze,L),xe.quaternion.copy(ze).multiply(ke)}function Je(xe,rt,Ie,L,T,Y,te){t.intensity=te==="night"?.85:.45;const le=-Ie*.88,ee=Y?Math.sin(rt*38)*.008*T:0;l.rotation.z=le+ee;const Ge=Math.floor(Math.max(0,Math.min(1,(L-.25)/.72))*7.4),Te=L>.91&&Math.sin(rt*28)>0;u.forEach((Q,Se)=>{Te||Se<Ge?Q.mat.color.copy(Q.activeColor):Q.mat.color.set("#1b202a")}),l.updateMatrix(),se.set(c*.96,.01,-.025).applyMatrix4(l.matrix),_e.set(-c*.96,.01,-.025).applyMatrix4(l.matrix);let ye=0,He=0;if(G>0){Y&&(G=Math.max(0,G-xe));const Q=1-G/X;if(Q<.22){const Se=Q/.22;ye=Se*Se*(3-2*Se)}else if(Q<.72){ye=1;const Se=(Q-.22)/.5;He=Math.sin(Se*Math.PI)*.38*k}else{const Se=1-(Q-.72)/.28;ye=Se*Se*(3-2*Se)}}P.rotation.x=Ae.lerp(P.rotation.x,He,Math.min(1,xe*18)),M.updateMatrix(),P.updateMatrix(),Ne.set(0,.16,-.02).applyMatrix4(P.matrix).applyMatrix4(M.matrix),z?(We(w,se,$,le*.35),ie.lerpVectors(_e,Ne,ye),ie.y-=Math.sin(ye*Math.PI)*.035,We(U,ie,Z,Ae.lerp(le*.35,-.32,ye))):(We(U,_e,Z,le*.35),K.lerpVectors(se,Ne,ye),K.y-=Math.sin(ye*Math.PI)*.035,We(w,K,$,Ae.lerp(le*.35,.32,ye)))}return we("cobalt"),je(!0),{root:e,setCharacter:we,setDriveSide:je,setCarAccent:F,triggerGearShift:St,update:Je}}class no extends de{constructor(e,t={}){super(e),this.isReflector=!0,this.type="Reflector",this.camera=new fn;const n=this,i=t.color!==void 0?new Ee(t.color):new Ee(8355711),r=t.textureWidth||512,a=t.textureHeight||512,o=t.clipBias||0,l=t.shader||no.ReflectorShader,c=t.multisample!==void 0?t.multisample:4,h=new Ii,d=new I,f=new I,p=new I,g=new st,x=new I(0,0,-1),m=new yt,u=new I,_=new I,M=new yt,v=new st,A=this.camera,P=new Un(r,a,{samples:c,type:Qn}),C=new Kt({name:l.name!==void 0?l.name:"unspecified",uniforms:Ks.clone(l.uniforms),fragmentShader:l.fragmentShader,vertexShader:l.vertexShader});C.uniforms.tDiffuse.value=P.texture,C.uniforms.color.value=i,C.uniforms.textureMatrix.value=v,this.material=C,this.onBeforeRender=function(D,b,y){if(f.setFromMatrixPosition(n.matrixWorld),p.setFromMatrixPosition(y.matrixWorld),g.extractRotation(n.matrixWorld),d.set(0,0,1),d.applyMatrix4(g),u.subVectors(f,p),u.dot(d)>0)return;u.reflect(d).negate(),u.add(f),g.extractRotation(y.matrixWorld),x.set(0,0,-1),x.applyMatrix4(g),x.add(p),_.subVectors(f,x),_.reflect(d).negate(),_.add(f),A.position.copy(u),A.up.set(0,1,0),A.up.applyMatrix4(g),A.up.reflect(d),A.lookAt(_),A.far=y.far,A.updateMatrixWorld(),A.projectionMatrix.copy(y.projectionMatrix),v.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),v.multiply(A.projectionMatrix),v.multiply(A.matrixWorldInverse),v.multiply(n.matrixWorld),h.setFromNormalAndCoplanarPoint(d,f),h.applyMatrix4(A.matrixWorldInverse),m.set(h.normal.x,h.normal.y,h.normal.z,h.constant);const R=A.projectionMatrix;M.x=(Math.sign(m.x)+R.elements[8])/R.elements[0],M.y=(Math.sign(m.y)+R.elements[9])/R.elements[5],M.z=-1,M.w=(1+R.elements[10])/R.elements[14],m.multiplyScalar(2/m.dot(M)),R.elements[2]=m.x,R.elements[6]=m.y,R.elements[10]=m.z+1-o,R.elements[14]=m.w,n.visible=!1;const w=D.getRenderTarget(),U=D.xr.enabled,N=D.shadowMap.autoUpdate;D.xr.enabled=!1,D.shadowMap.autoUpdate=!1,D.setRenderTarget(P),D.state.buffers.depth.setMask(!0),D.autoClear===!1&&D.clear(),D.render(b,A),D.xr.enabled=U,D.shadowMap.autoUpdate=N,D.setRenderTarget(w);const z=y.viewport;z!==void 0&&D.state.viewport(z),n.visible=!0},this.getRenderTarget=function(){return P},this.dispose=function(){P.dispose(),n.material.dispose()}}}no.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
		uniform mat4 textureMatrix;
		varying vec4 vUv;

		#include <common>
		#include <logdepthbuf_pars_vertex>

		void main() {

			vUv = textureMatrix * vec4( position, 1.0 );

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

			#include <logdepthbuf_vertex>

		}`,fragmentShader:`
		uniform vec3 color;
		uniform sampler2D tDiffuse;
		varying vec4 vUv;

		#include <logdepthbuf_pars_fragment>

		float blendOverlay( float base, float blend ) {

			return( base < 0.5 ? ( 2.0 * base * blend ) : ( 1.0 - 2.0 * ( 1.0 - base ) * ( 1.0 - blend ) ) );

		}

		vec3 blendOverlay( vec3 base, vec3 blend ) {

			return vec3( blendOverlay( base.r, blend.r ), blendOverlay( base.g, blend.g ), blendOverlay( base.b, blend.b ) );

		}

		void main() {

			#include <logdepthbuf_fragment>

			vec4 base = texture2DProj( tDiffuse, vUv );
			gl_FragColor = vec4( blendOverlay( base.rgb, color ), 1.0 );

			#include <tonemapping_fragment>
			#include <colorspace_fragment>

		}`};const qi=1e3,Wt=56,ws=4;function Aa(s,e,t=0){let n=Math.imul(s,374761393)+Math.imul(e,668265263)+Math.imul(t,1442695041);return n=(n^n>>>13)>>>0,n=Math.imul(n,1274126177)>>>0,((n^n>>>16)>>>0)/4294967295}function Wl(s){let e=s;return()=>(e=e*16807%2147483647,(e-1)/2147483646)}function gn(s,e=1,t=1){const n=document.createElement("canvas");n.width=16,n.height=16;const i=n.getContext("2d");s(i,16);const r=new Mi(n);return r.magFilter=zt,r.minFilter=Hn,r.wrapS=zi,r.wrapT=zi,r.repeat.set(e,t),r.colorSpace=kt,r}function ox(){const s=Wl(7331),e=(u,_,M,v,A)=>{for(let P=0;P<16;P++)for(let C=0;C<16;C++){const D=Math.round((s()-.5)*A);u.fillStyle=`rgb(${Math.max(0,Math.min(255,_+D))},${Math.max(0,Math.min(255,M+D))},${Math.max(0,Math.min(255,v+D))})`,u.fillRect(C,P,1,1)}},t=gn(u=>{e(u,96,100,108,16),u.fillStyle="rgba(22, 24, 30, 0.55)",u.fillRect(0,0,16,1),u.fillRect(0,8,16,1),u.fillRect(0,0,1,8),u.fillRect(8,8,1,8),u.fillStyle="rgba(225, 232, 244, 0.16)",u.fillRect(1,1,15,1),u.fillRect(1,9,15,1)},12,12),n=gn(u=>{e(u,138,142,150,14),u.fillStyle="rgba(38, 42, 50, 0.34)",u.fillRect(0,0,16,1),u.fillRect(0,0,1,16)},10,10),i=gn(u=>{for(let _=0;_<16;_++)for(let M=0;M<16;M++){const v=s();v<.25?u.fillStyle="#335a30":v<.65?u.fillStyle="#44723c":v<.9?u.fillStyle="#568848":u.fillStyle="#2a4a28",u.fillRect(M,_,1,1)}},12,12),r=gn(u=>{e(u,40,44,52,16)},160,160),a=gn(u=>{e(u,224,221,214,10),u.fillStyle="rgba(165, 162, 154, 0.35)",u.fillRect(0,15,16,1),u.fillRect(15,0,1,16)},3,6),o=gn(u=>{e(u,54,58,68,14),u.fillStyle="rgba(22, 24, 30, 0.38)",u.fillRect(0,15,16,1)},3,6),l=gn(u=>{e(u,146,78,64,18),u.fillStyle="rgba(218, 208, 196, 0.36)";for(let _=0;_<16;_+=4)u.fillRect(0,_,16,1);for(let _=0;_<16;_+=8)u.fillRect(7,_,1,4),u.fillRect(15,_,1,4),u.fillRect(3,_+4,1,4),u.fillRect(11,_+4,1,4)},4,5),c=gn(u=>{e(u,206,188,148,12),u.fillStyle="rgba(136, 118, 86, 0.35)",u.fillRect(0,15,16,1),u.fillRect(0,7,16,1)},3,6),h=gn(u=>{e(u,160,118,76,18),u.fillStyle="rgba(84, 56, 32, 0.5)";for(let _=0;_<16;_+=4)u.fillRect(0,_,16,1);u.fillRect(6,0,1,4),u.fillRect(12,4,1,4),u.fillRect(4,8,1,4),u.fillRect(10,12,1,4)},2,2),d=gn(u=>{e(u,88,66,46,22),u.fillStyle="rgba(48, 34, 22, 0.45)";for(let _=2;_<16;_+=4)u.fillRect(_,0,1,16)},1,2),f=gn(u=>{for(let _=0;_<16;_++)for(let M=0;M<16;M++){const v=s();v<.28?u.fillStyle="#2d4f2c":v<.65?u.fillStyle="#3f6e37":v<.88?u.fillStyle="#558745":u.fillStyle="#223a22",u.fillRect(M,_,1,1)}},2,2),p=gn(u=>{u.fillStyle="#222a36",u.fillRect(0,0,16,16);for(let _=0;_<2;_++)for(let M=0;M<2;M++){const v=M*8+1,A=_*8+1,P=s();P>.55?(u.fillStyle=P>.78?"#ffd894":"#c2dffb",u.fillRect(v,A,6,6),u.fillStyle="rgba(255,255,255,0.35)",u.fillRect(v,A,6,2)):(u.fillStyle="#32455a",u.fillRect(v,A,6,6),u.fillStyle="#48627d",u.fillRect(v,A,2,6))}},3,7),g=gn(u=>{const _=Wl(9921);u.fillStyle="#000000",u.fillRect(0,0,16,16);for(let M=0;M<2;M++)for(let v=0;v<2;v++){const A=_();A>.54&&(u.fillStyle=A>.76?"#ffcb74":"#94c6fa",u.fillRect(v*8+1,M*8+1,6,6))}},3,7),x=gn(u=>{for(let _=0;_<16;_++)u.fillStyle=Math.floor(_/4)%2===0?"#a84434":"#e8e0d4",u.fillRect(_,0,1,16);u.fillStyle="rgba(0,0,0,0.18)",u.fillRect(0,14,16,2)},3,1),m=gn(u=>{for(let _=0;_<16;_++)u.fillStyle=Math.floor(_/4)%2===0?"#2e5d68":"#e6e2da",u.fillRect(_,0,1,16);u.fillStyle="rgba(0,0,0,0.18)",u.fillRect(0,14,16,2)},3,1);return{stoneTile:t,sidewalkSlab:n,grassBlock:i,asphalt:r,quartz:a,darkConcrete:o,brickWall:l,sandstone:c,oakPlank:h,bark:d,leaves:f,windowGrid:p,windowEmissive:g,awning:x,awningTeal:m}}function Qu(s,e){const i=document.createElement("canvas");i.width=1024,i.height=512;const r=i.getContext("2d"),a=r.createLinearGradient(0,0,0,512);e==="night"?(a.addColorStop(0,"#050a18"),a.addColorStop(.28,"#10203d"),a.addColorStop(.47,"#284570"),a.addColorStop(.51,"#4c6d99"),a.addColorStop(.55,"#121724"),a.addColorStop(1,"#07080d")):(a.addColorStop(0,"#182b54"),a.addColorStop(.24,"#4e6796"),a.addColorStop(.44,"#e58e52"),a.addColorStop(.5,"#ffd699"),a.addColorStop(.55,"#3b3342"),a.addColorStop(1,"#11131a")),r.fillStyle=a,r.fillRect(0,0,1024,512);const o=e==="night"?92:108,l=r.createLinearGradient(0,o-38,0,o+38),c=e==="night"?"155, 200, 255":"255, 232, 196";l.addColorStop(0,`rgba(${c}, 0)`),l.addColorStop(.5,`rgba(${c}, ${e==="night"?.34:.42})`),l.addColorStop(1,`rgba(${c}, 0)`),r.fillStyle=l,r.fillRect(0,o-38,1024,76);const h=740,d=e==="night"?195:228,f=e==="night"?70:120,p=r.createRadialGradient(h,d,4,h,d,f);e==="night"?(p.addColorStop(0,"rgba(230, 245, 255, 1.0)"),p.addColorStop(.25,"rgba(145, 198, 255, 0.72)"),p.addColorStop(1,"rgba(70, 115, 190, 0)")):(p.addColorStop(0,"rgba(255, 250, 228, 1.0)"),p.addColorStop(.22,"rgba(255, 212, 140, 0.88)"),p.addColorStop(.6,"rgba(240, 145, 76, 0.32)"),p.addColorStop(1,"rgba(240, 130, 70, 0)")),r.fillStyle=p,r.beginPath(),r.arc(h,d,f,0,Math.PI*2),r.fill();const g=Wl(e==="night"?4421:8841);for(let _=0;_<1024;_+=22){const M=14+Math.floor(g()*14),v=24+Math.floor(g()*72),A=264-v;r.fillStyle=e==="night"?"#090d17":"#181c28",r.fillRect(_,A,M,v);for(let P=A+5;P<258;P+=7)g()>.36&&(r.fillStyle=g()>.42?e==="night"?"rgba(255, 214, 138, 0.92)":"rgba(255, 224, 165, 0.82)":e==="night"?"rgba(130, 205, 255, 0.90)":"rgba(175, 222, 255, 0.75)",r.fillRect(_+2,P,M-4,3))}for(let _=18;_<1024;_+=52){const M=r.createRadialGradient(_,272,1,_,272,16);M.addColorStop(0,"rgba(255, 224, 155, 0.92)"),M.addColorStop(1,"rgba(255, 190, 110, 0)"),r.fillStyle=M,r.beginPath(),r.arc(_,272,16,0,Math.PI*2),r.fill()}const x=new Mi(i);x.mapping=Ga,x.colorSpace=kt;const m=new Gl(s);m.compileEquirectangularShader();const u=m.fromEquirectangular(x);return x.dispose(),m.dispose(),u}function lx(){const s=new Kt({side:vn,depthWrite:!1,uniforms:{uTopColor:{value:new Ee("#1a2b52")},uMidColor:{value:new Ee("#4f5e86")},uHorizonColor:{value:new Ee("#e6955a")},uSunDir:{value:new I(.55,.2,-.82).normalize()},uSunColor:{value:new Ee("#ffe2a8")},uStarIntensity:{value:.14}},vertexShader:`
      varying vec3 vWorldDir;
      void main() {
        vWorldDir = normalize(position);
        vec4 wp = modelMatrix * vec4(position, 1.0);
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,fragmentShader:`
      uniform vec3 uTopColor;
      uniform vec3 uMidColor;
      uniform vec3 uHorizonColor;
      uniform vec3 uSunDir;
      uniform vec3 uSunColor;
      uniform float uStarIntensity;
      varying vec3 vWorldDir;

      float hash21(vec2 p) {
        p = fract(p * vec2(234.34, 435.345));
        p += dot(p, p + 34.23);
        return fract(p.x * p.y);
      }

      void main() {
        vec3 dir = normalize(vWorldDir);
        float h = clamp(dir.y, 0.0, 1.0);
        vec3 col = mix(uHorizonColor, uMidColor, smoothstep(0.0, 0.25, h));
        col = mix(col, uTopColor, smoothstep(0.24, 0.78, h));

        float sunDot = max(dot(dir, normalize(uSunDir)), 0.0);
        col += uSunColor * pow(sunDot, 9.0) * 0.48;
        col += uSunColor * pow(sunDot, 110.0) * 0.95;

        if (uStarIntensity > 0.02 && h > 0.10) {
          vec2 grid = floor(dir.xz / max(0.15, dir.y) * 30.0);
          float star = step(0.985, hash21(grid));
          col += vec3(0.9, 0.94, 1.0) * star * uStarIntensity * smoothstep(0.10, 0.36, h);
        }

        gl_FragColor = vec4(col, 1.0);
      }
    `});return{mesh:new de(new Ja(420,32,20),s),material:s}}function Wo(s,e,t,n){const i=document.createElement("canvas");i.width=160,i.height=48;const r=i.getContext("2d");r.fillStyle=e,r.fillRect(0,0,160,48),r.strokeStyle=n,r.lineWidth=4,r.strokeRect(4,4,152,40),r.fillStyle=t,r.font='700 20px "Barlow", "Segoe UI", sans-serif',r.textAlign="center",r.textBaseline="middle",r.fillText(s,80,25);const a=new Mi(i);return a.magFilter=zt,a.colorSpace=kt,a}function Ki(s,e){s.traverse(t=>{t.userData.propId=e})}function cx(s,e){const t=new nt,n=new de(new De(1.85,.14,.6),s);n.position.y=.46,n.castShadow=!0,n.receiveShadow=!0;const i=new de(new De(1.85,.44,.12),s);i.position.set(0,.78,-.24),i.castShadow=!0;const r=new de(new De(.14,.46,.52),e);r.position.set(-.76,.23,0);const a=r.clone();return a.position.x=.76,t.add(n,i,r,a),t}function ux(s,e){const t=new nt,n=new de(new De(1.05,1.9,.74),new lt({color:"#2b4d78",roughness:.42,metalness:.35}));n.position.y=.95,n.castShadow=!0;const i=new de(new De(.7,.94,.08),e);i.position.set(-.08,1.2,.35);const r=new de(new De(.68,.24,.08),s);return r.position.set(-.08,.36,.35),t.add(n,i,r),t}function hx(s){const e=new nt,t=new de(new De(.92,1.88,.84),new lt({color:"#242038",roughness:.48,metalness:.3}));t.position.y=.94,t.castShadow=!0;const n=new At({color:new Ee("#5ef0ff").multiplyScalar(1.35),toneMapped:!1}),i=new de(new De(.68,.54,.06),n);i.position.set(0,1.32,.41),i.rotation.x=-.18;const r=new de(new De(.76,.22,.08),new At({color:new Ee("#ff8c42").multiplyScalar(1.45),toneMapped:!1}));r.position.set(0,1.76,.42);const a=new de(new De(.86,.14,.32),s);return a.position.set(0,.92,.48),e.add(t,i,r,a),{group:e,screenMat:n}}function dx(s){const e=new nt,t=new de(new De(.72,.52,.52),s);t.position.y=.26,t.castShadow=!0;const n=new de(new De(.96,.46,.38),new lt({color:"#2a2e38",roughness:.5,metalness:.55}));n.position.y=.75,n.castShadow=!0;const i=new At({color:new Ee("#525866")}),r=new de(new De(.26,.1,.06),i);return r.position.set(0,.84,.18),e.add(t,n,r),{group:e,ledMat:i}}function fx(s){const e=new nt,t=new de(new De(.2,3.6,.2),s);t.position.y=1.8,t.castShadow=!0;const n=new de(new De(.42,.96,.34),s);n.position.set(0,3.25,.14);const i=new At({color:new Ee("#ff4040").multiplyScalar(1.7),toneMapped:!1}),r=new At({color:new Ee("#224234")}),a=new de(new De(.22,.22,.08),i);a.position.set(0,3.45,.3);const o=new de(new De(.22,.22,.08),r);o.position.set(0,3.04,.3);const l=new de(new De(.18,.28,.16),new lt({color:"#d99b43",roughness:.45}));return l.position.set(0,1.2,.14),e.add(t,n,a,o,l),{group:e,redMat:i,greenMat:r}}function px(s){const e=new nt,t=new de(new De(4.8,.54,4.8),s);t.position.y=.27,t.castShadow=!0,t.receiveShadow=!0;const n=new de(new De(4,.48,4),new lt({color:"#328cb8",roughness:.12,metalness:.28,transparent:!0,opacity:.86}));n.position.y=.32;const i=new de(new De(1,2,1),s);i.position.y=1.05,i.castShadow=!0;const r=new de(new De(.48,1.25,.48),new At({color:new Ee("#9ce8ff").multiplyScalar(1.25),transparent:!0,opacity:.8,toneMapped:!1}));return r.position.y=2.6,e.add(t,n,i,r),{group:e,jet:r}}function _d(s,e){return Math.hypot(s,e)<24?{name:"Times Plaza Center",id:"hero"}:e<-160&&Math.abs(s)<220?{name:"Central Park North",id:"park"}:e>220?{name:"Financial Glass Canyon",id:"financial"}:s<-190?{name:"SoHo Brick District",id:"soho"}:s>190?{name:"East River Promenade",id:"east"}:s<0&&e<0?{name:"Midtown West & Block Cafe",id:"midtown-nw"}:s>=0&&e<0?{name:"Midtown East & Metro 02",id:"midtown-ne"}:s<0&&e>=0?{name:"Bryant Park & Voxel Books",id:"midtown-sw"}:{name:"24H Mart & Herald Quarter",id:"midtown-se"}}function Xo(s,e){const t=s*Wt,n=e*Wt;if(s===0&&e===0)return{kind:"hero",buildings:[],trees:[],benches:[]};const i=_d(t,n),r=Aa(s,e,1),a=Aa(s,e,2),o=Aa(s,e,3),l=Aa(s,e,4);if(i.id==="park"&&r<.78||Math.abs(s)+Math.abs(e)>=2&&r<.14){const m=[[t-11,n-11],[t+11,n-11],[t-11,n+11],[t+11,n+11],[t,n-12],[t,n+12]],u=[{id:`bench_${s}_${e}_a`,x:t-6.5,z:n,rotY:Math.PI/2},{id:`bench_${s}_${e}_b`,x:t+6.5,z:n,rotY:-Math.PI/2}];return{kind:"park",buildings:[],trees:m,benches:u}}const h=m=>i.id==="soho"?m<.65?"brick":m<.85?"sandstone":"dark":i.id==="financial"?m<.55?"dark":"quartz":i.id==="east"?m<.55?"quartz":m<.8?"sandstone":"dark":m<.42?"dark":m<.74?"quartz":m<.88?"sandstone":"brick",d=i.id==="financial"?42:i.id==="soho"?16:i.id==="east"?24:28,f=i.id==="financial"?52:i.id==="soho"?16:i.id==="east"?26:38,p=[];if(a<.58){const m=o<.5,u=d+o*f,_=d+l*f;m?(p.push({cx:t-9.2,cz:n,w:14.5,d:28,h:u,style:h(o),spire:u>54}),p.push({cx:t+9.2,cz:n,w:14.5,d:28,h:_,style:h(l),spire:_>54})):(p.push({cx:t,cz:n-9.2,w:28,d:14.5,h:u,style:h(o),spire:u>54}),p.push({cx:t,cz:n+9.2,w:28,d:14.5,h:_,style:h(l),spire:_>54}))}else{const m=d+10+o*f;p.push({cx:t,cz:n-2.5,w:26,d:23,h:m,style:h(o),spire:m>46})}const g=[[t-16.5,n-16.5],[t+16.5,n-16.5],[t-16.5,n+16.5],[t+16.5,n+16.5]],x=[{id:`bench_${s}_${e}_s`,x:t,z:n+16.2,rotY:0}];return{kind:"urban",buildings:p,trees:g,benches:x}}function mx(s,e){const t=new nt;s.add(t);const n=ox(),i=new lt({map:n.stoneTile,roughness:.3,metalness:.18,transparent:!0,opacity:.7}),r=new lt({map:n.stoneTile,roughness:.62,metalness:.08}),a=new lt({map:n.sidewalkSlab,roughness:.74,metalness:.06}),o=new lt({map:n.grassBlock,roughness:.92,metalness:.02}),l=new lt({map:n.asphalt,roughness:.34,metalness:.22}),c=new lt({map:n.asphalt,roughness:.28,metalness:.24,transparent:!0,opacity:.74}),h=new lt({map:n.quartz,roughness:.62,metalness:.06}),d=new lt({map:n.darkConcrete,roughness:.74,metalness:.12}),f=new lt({map:n.brickWall,roughness:.84,metalness:.04}),p=new lt({map:n.sandstone,roughness:.76,metalness:.04}),g=new lt({map:n.oakPlank,roughness:.82,metalness:.04}),x=new lt({map:n.bark,roughness:.92}),m=new lt({map:n.leaves,roughness:.88}),u=new lt({color:"#454a54",roughness:.85}),_=new lt({map:n.awning,roughness:.85});new lt({map:n.awningTeal,roughness:.85});const M=new lt({color:"#242830",roughness:.45,metalness:.75}),v=new lt({color:"#eceef2",roughness:.65}),A=new lt({color:"#e5b94c",roughness:.65}),P=new lt({map:n.windowGrid,emissiveMap:n.windowEmissive,emissive:new Ee("#ffcf86"),emissiveIntensity:.8,roughness:.16,metalness:.58,envMapIntensity:1.3}),C=new At({color:new Ee("#ffe2a8").multiplyScalar(2),toneMapped:!1}),D=new At({color:new Ee("#ffcb7d").multiplyScalar(1.38),toneMapped:!1}),b=new At({color:new Ee("#9cd6ff").multiplyScalar(1.3),toneMapped:!1}),y=new de(new wn(760,760),l);y.rotation.x=-Math.PI/2,y.position.y=-.025,y.receiveShadow=!0,t.add(y);const R=[],w=(ce,oe,ge,re)=>{R.push({minX:ce-ge/2,maxX:ce+ge/2,minZ:oe-re/2,maxZ:oe+re/2})},U=[],N=ce=>(U.push(ce),ce),z=new no(new wn(46,46),{clipBias:.004,textureWidth:512,textureHeight:512,color:6779526});z.rotation.x=-Math.PI/2,z.position.y=-.008,t.add(z);const G=new de(new wn(46,46),c);G.rotation.x=-Math.PI/2,G.position.y=-.002,G.receiveShadow=!0,t.add(G);const X=new de(new De(16,.14,16),i);X.position.set(0,-.07,0),X.receiveShadow=!0,t.add(X),[[0,-8,16.3,.26],[0,8,16.3,.26],[-8,0,.26,16.3],[8,0,.26,16.3]].forEach(([ce,oe,ge,re])=>{const Pe=new de(new De(ge,.16,re),a);Pe.position.set(ce,-.06,oe),Pe.receiveShadow=!0,t.add(Pe)}),[[-16.2,-16.2,11.6,11.6],[16.2,-16.2,11.6,11.6],[-16.2,16.2,11.6,11.6],[16.2,16.2,11.6,11.6]].forEach(([ce,oe,ge,re])=>{const Pe=new de(new De(ge,.14,re),a);Pe.position.set(ce,-.06,oe),Pe.receiveShadow=!0,t.add(Pe)});const k=new de(new De(10.8,.08,10.8),o);k.position.set(-16.2,-.015,16.2),k.receiveShadow=!0,t.add(k);for(let ce=-2.1;ce<=2.1;ce+=.7)[-4.2,4.2].forEach(oe=>{const ge=new de(new wn(1.5,.34),v);ge.rotation.x=-Math.PI/2,ge.position.set(oe,.009,-10.5+ce);const re=ge.clone();re.position.z=10.5+ce;const Pe=new de(new wn(.34,1.5),v);Pe.rotation.x=-Math.PI/2,Pe.position.set(-10.5+ce,.009,oe);const Le=Pe.clone();Le.position.x=10.5+ce,t.add(ge,re,Pe,Le)});const $=(ce,oe,ge,re,Pe)=>{const Le=new nt,ot=new de(new De(ce,oe,ge),re);ot.position.y=oe/2,ot.castShadow=!0,ot.receiveShadow=!0;const wt=new de(new De(ce-.3,oe-1.2,ge+.08),P);wt.position.y=oe/2+.2;const Mt=new de(new De(ce+.08,oe-1.2,ge-.3),P);Mt.position.y=oe/2+.2,Le.add(ot,wt,Mt);for(let Gt=3.8;Gt<oe;Gt+=3.8){const et=new de(new De(ce+.22,.24,ge+.22),Pe);et.position.y=Gt,Le.add(et)}return Le},Z=new nt;Z.position.set(-17.4,0,-17.4);const se=new de(new De(7.6,3.8,7.6),h);se.position.y=1.9,se.castShadow=!0,se.receiveShadow=!0;const _e=$(7.2,16.5,7.2,d,h);_e.position.y=3.8;const Ne=new de(new De(.18,2.3,5.4),D);Ne.position.set(3.82,1.5,0);const K=new de(new De(5.4,2.3,.18),D);K.position.set(0,1.5,3.82);const ie=new de(new De(1.4,.22,6),_);ie.position.set(4.4,2.9,0),ie.rotation.z=-.22;const ne=new de(new De(6,.22,1.4),_);ne.position.set(0,2.9,4.4),ne.rotation.x=.22;const he=new de(new De(3.1,.8,.16),new At({map:Wo("BLOCK CAFE","#181c24","#ffe2a8","#d99b43"),toneMapped:!1}));he.position.set(0,3.55,3.92),Z.add(se,_e,Ne,K,ie,ne,he),t.add(Z),w(-17.4,-17.4,8,8);const Ue=new nt;Ue.position.set(-13.8,0,-12.6);const ze=new de(new De(2.1,1,.85),g);ze.position.y=.5,ze.castShadow=!0;const ke=new de(new De(.62,.5,.46),M);ke.position.set(-.35,1.25,0);const Ze=new de(new De(.24,.32,.24),h);Ze.position.set(.5,1.16,0),Ue.add(ze,ke,Ze),Ki(Ue,"cafe-counter"),t.add(Ue),w(-13.8,-12.6,2.2,1),N({id:"cafe-counter",type:"coffee",label:"Grab hot coffee",pos:new I(-13.8,0,-12.6),radius:2.8});const we=$(7.8,24,7.8,d,h);we.position.set(17.4,0,-17.4);const je=new de(new De(3.2,.85,.16),new At({map:Wo("METRO 02","#101622","#cde6ff","#4da3ff"),toneMapped:!1}));je.position.set(17.4,3.7,-13.38);const F=new de(new De(5.6,2.4,.18),b);F.position.set(17.4,1.45,-13.45),t.add(we,je,F),w(17.4,-17.4,8.2,8.2);const St=hx(M);St.group.position.set(12.6,0,-13.5),St.group.rotation.y=.28,Ki(St.group,"metro-arcade"),t.add(St.group),w(12.6,-13.5,1.1,1.1),N({id:"metro-arcade",type:"arcade",label:"Play Metro Arcade",pos:new I(12.6,0,-13.5),radius:2.7,screenMat:St.screenMat});const We=px(r);We.group.position.set(-16.2,0,16.2),Ki(We.group,"park-fountain"),t.add(We.group),w(-16.2,16.2,5,5),N({id:"park-fountain",type:"fountain",label:"Toss coin in fountain",pos:new I(-16.2,0,16.2),radius:4.1,jet:We.jet});const Je=dx(M);Je.group.position.set(-12.4,0,14.6),Je.group.rotation.y=.65,Ki(Je.group,"park-boombox"),t.add(Je.group),w(-12.4,14.6,1,.8);const xe=N({id:"park-boombox",type:"boombox",label:"Play lo-fi street beat",pos:new I(-12.4,0,14.6),radius:2.9,ledMat:Je.ledMat,active:!1}),rt=$(7.6,20,7.6,d,h);rt.position.set(17.4,0,17.4);const Ie=new de(new De(3,.82,.16),new At({map:Wo("24H MART","#121b22","#fff0c4","#48c48c"),toneMapped:!1}));Ie.position.set(17.4,3.6,13.48),Ie.rotation.y=Math.PI;const L=new de(new De(5.2,2.3,.18),D);L.position.set(17.4,1.4,13.55);const T=ux(M,b);T.position.set(13,0,13.8),T.rotation.y=Math.PI,Ki(T,"mart-vending"),t.add(rt,Ie,L,T),w(17.4,17.4,8,8),w(13,13.8,1.2,.95),N({id:"mart-vending",type:"vending",label:"Buy cold soda",pos:new I(13,0,13.8),radius:2.7}),[{id:"bench-toby",x:5.4,z:-1.6,rotY:-Math.PI/2,sittable:!1},{id:"bench-plaza-west",x:-5.4,z:1.6,rotY:Math.PI/2,sittable:!0,label:"Sit on plaza bench"},{id:"bench-plaza-south",x:-1.8,z:5.8,rotY:Math.PI,sittable:!0,label:"Sit on south bench"},{id:"bench-plaza-north",x:1.8,z:-5.8,rotY:0,sittable:!0,label:"Sit on north bench"},{id:"bench-fountain",x:-16.2,z:12,rotY:0,sittable:!0,label:"Sit by the fountain"}].forEach(ce=>{const oe=cx(g,M);oe.position.set(ce.x,0,ce.z),oe.rotation.y=ce.rotY,ce.sittable&&Ki(oe,ce.id),t.add(oe);const ge=Math.abs(Math.sin(ce.rotY))>.7;if(w(ce.x,ce.z,ge?.78:1.95,ge?1.95:.78),ce.sittable){const re=new I(0,0,.08).applyAxisAngle(new I(0,1,0),ce.rotY);N({id:ce.id,type:"bench",label:ce.label,pos:new I(ce.x,0,ce.z),seatPos:new I(ce.x+re.x,0,ce.z+re.z),seatYaw:ce.rotY,radius:2.4})}}),[{id:"signal-north",x:6.8,z:-7.5,rotY:0},{id:"signal-south",x:-6.8,z:7.5,rotY:Math.PI}].forEach(ce=>{const oe=fx(M);oe.group.position.set(ce.x,0,ce.z),oe.group.rotation.y=ce.rotY,Ki(oe.group,ce.id),t.add(oe.group),w(ce.x,ce.z,.45,.45),N({id:ce.id,type:"crosswalk",label:"Press crosswalk signal",pos:new I(ce.x,0,ce.z),radius:2.6,redMat:oe.redMat,greenMat:oe.greenMat,isWalkGreen:!1})}),[[-2,-7.6],[2,-7.6],[-2,7.6],[2,7.6],[-7.6,-2],[-7.6,2],[7.6,-2],[7.6,2]].forEach(([ce,oe])=>{const ge=new de(new De(.24,.76,.24),M);ge.position.set(ce,.38,oe),ge.castShadow=!0;const re=new de(new De(.2,.1,.2),C);re.position.set(ce,.8,oe),t.add(ge,re),w(ce,oe,.38,.38)});const te=260,le=120,ee=500,Ge=360,Te=160,ye=900,He=new De(1,1,1),Q=(ce,oe,ge,re=!0,Pe=!0)=>{const Le=new td(ce,oe,ge);return Le.castShadow=re,Le.receiveShadow=Pe,Le.frustumCulled=!1,Le.count=0,t.add(Le),Le},Se=Q(He,d,te,!0,!0),Ye=Q(He,h,te,!0,!0),Qe=Q(He,f,te,!0,!0),Oe=Q(He,p,te,!0,!0),ae=Q(He,P,te*2,!1,!1),fe=Q(He,h,te,!1,!0),J=Q(He,M,140,!1,!1),O=Q(He,a,le,!1,!0),ue=Q(He,o,le,!1,!0),B=Q(He,u,ee,!0,!0),W=Q(He,x,ee,!0,!0),pe=Q(He,m,ee,!0,!0),ve=Q(He,m,ee,!1,!1),Xe=Q(He,M,Ge,!0,!1),ft=Q(He,M,Ge,!1,!1),Dt=Q(He,C,Ge,!1,!1),pt=Q(He,g,Te,!0,!0),rn=Q(He,g,Te,!0,!1),Mn=Q(He,M,Te*2,!1,!1),yi=Q(He,v,ye,!1,!1),qn=Q(He,A,ye,!1,!1);let be=[],Rt=99999,an=99999;const Kn=new It,ht=(ce,oe,ge,re,Pe,Le,ot,wt,Mt=0)=>oe>=ce.instanceMatrix.count?oe:(Kn.position.set(ge,re,Pe),Kn.rotation.set(0,Mt,0),Kn.scale.set(Le,ot,wt),Kn.updateMatrix(),ce.setMatrixAt(oe,Kn.matrix),oe+1);function cr(ce,oe){Rt=ce,an=oe;let ge=0,re=0,Pe=0,Le=0,ot=0,wt=0,Mt=0,Gt=0,et=0,qe=0,Ve=0,mt=0,Nt=0,yn=0,Qt=0;be=[],Math.abs(ce)<=ws&&Math.abs(oe)<=ws&&([[-6.4,-6.4],[6.4,-6.4],[-6.4,6.4],[6.4,6.4]].forEach(([en,on])=>{qe=ht(B,qe,en,.21,on,1.45,.42,1.45),ht(W,qe-1,en,1.95,on,.54,3.1,.54),ht(pe,qe-1,en,3.65,on,2.25,1.1,2.25),ht(ve,qe-1,en,4.55,on,1.5,.85,1.5)}),[[-7.2,-7.2,.4],[7.2,-7.2,Math.PI-.4],[-7.2,7.2,-.4],[7.2,7.2,Math.PI+.4]].forEach(([en,on,Fn])=>{Ve=ht(Xe,Ve,en,2.1,on,.2,4.2,.2,Fn);const hr=en+Math.cos(Fn)*.45,Si=on-Math.sin(Fn)*.45;ht(ft,Ve-1,hr,4.25,Si,1,.16,.18,Fn),ht(Dt,Ve-1,en+Math.cos(Fn)*.82,4.08,on-Math.sin(Fn)*.82,.36,.22,.26,Fn)}));for(let en=-ws;en<=ws;en++)for(let on=-ws;on<=ws;on++){const Fn=ce+on,hr=oe+en,Si=Fn*Wt,rs=hr*Wt,oo=rs-Wt/2,lo=Si-Wt/2;for(let Ot=-18;Ot<=18;Ot+=6)Qt=ht(qn,Qt,Si+Ot,.008,oo,2.6,.02,.18),Qt=ht(qn,Qt,lo,.008,rs+Ot,.18,.02,2.6);if(Math.abs(on)<=2&&Math.abs(en)<=2)for(let Ot=-3;Ot<=3;Ot+=1.2)yn=ht(yi,yn,lo+10.5,.01,oo+Ot,2.2,.02,.46),yn=ht(yi,yn,lo+Ot,.01,oo+10.5,.46,.02,2.2);if(Fn===0&&hr===0)continue;const bi=Xo(Fn,hr);Gt=ht(O,Gt,Si,-.06,rs,40,.14,40),bi.kind==="park"&&(et=ht(ue,et,Si,.015,rs,34,.06,34));for(let Ot=0;Ot<bi.buildings.length;Ot++){const Me=bi.buildings[Ot];Me.style==="dark"?ge=ht(Se,ge,Me.cx,Me.h/2,Me.cz,Me.w,Me.h,Me.d):Me.style==="quartz"?re=ht(Ye,re,Me.cx,Me.h/2,Me.cz,Me.w,Me.h,Me.d):Me.style==="brick"?Pe=ht(Qe,Pe,Me.cx,Me.h/2,Me.cz,Me.w,Me.h,Me.d):Le=ht(Oe,Le,Me.cx,Me.h/2,Me.cz,Me.w,Me.h,Me.d),ot=ht(ae,ot,Me.cx,Me.h/2+.5,Me.cz,Me.w-.5,Me.h-2.6,Me.d+.12),ot=ht(ae,ot,Me.cx,Me.h/2+.5,Me.cz,Me.w+.12,Me.h-2.6,Me.d-.5),wt=ht(fe,wt,Me.cx,Me.h+.75,Me.cz,Me.w*.55,1.5,Me.d*.55),Me.spire&&(Mt=ht(J,Mt,Me.cx,Me.h+5.5,Me.cz,.42,9.5,.42))}if(Math.abs(on)<=2&&Math.abs(en)<=2){for(let Ot=0;Ot<bi.trees.length;Ot++){const[Me,Sn]=bi.trees[Ot];qe=ht(B,qe,Me,.21,Sn,1.45,.42,1.45),ht(W,qe-1,Me,1.95,Sn,.54,3.1,.54),ht(pe,qe-1,Me,3.65,Sn,2.3,1.15,2.3),ht(ve,qe-1,Me,4.6,Sn,1.5,.85,1.5)}[[Si-18.8,rs-18.8,.6],[Si+18.8,rs+18.8,-2.5]].forEach(([Ot,Me,Sn])=>{Ve=ht(Xe,Ve,Ot,2.1,Me,.2,4.2,.2,Sn),ht(ft,Ve-1,Ot+Math.cos(Sn)*.45,4.25,Me-Math.sin(Sn)*.45,1,.16,.18,Sn),ht(Dt,Ve-1,Ot+Math.cos(Sn)*.82,4.08,Me-Math.sin(Sn)*.82,.36,.22,.26,Sn)});for(let Ot=0;Ot<bi.benches.length;Ot++){const Me=bi.benches[Ot];mt=ht(pt,mt,Me.x,.46,Me.z,1.85,.14,.6,Me.rotY);const Sn=-Math.sin(Me.rotY)*.24,Yd=-Math.cos(Me.rotY)*.24;ht(rn,mt-1,Me.x+Sn,.78,Me.z+Yd,1.85,.44,.12,Me.rotY);const Rc=Math.cos(Me.rotY)*.74,Cc=-Math.sin(Me.rotY)*.74;Nt=ht(Mn,Nt,Me.x-Rc,.23,Me.z-Cc,.14,.46,.52,Me.rotY),Nt=ht(Mn,Nt,Me.x+Rc,.23,Me.z+Cc,.14,.46,.52,Me.rotY);const qd=Math.sin(Me.rotY)*.08,Kd=Math.cos(Me.rotY)*.08;be.push({id:Me.id,type:"bench",label:bi.kind==="park"?"Sit on park bench":"Sit on street bench",pos:new I(Me.x,0,Me.z),seatPos:new I(Me.x+qd,0,Me.z+Kd),seatYaw:Me.rotY,radius:2.5})}}}const Bt=(en,on)=>{en.count=on,en.instanceMatrix.needsUpdate=!0};Bt(Se,ge),Bt(Ye,re),Bt(Qe,Pe),Bt(Oe,Le),Bt(ae,ot),Bt(fe,wt),Bt(J,Mt),Bt(O,Gt),Bt(ue,et),Bt(B,qe),Bt(W,qe),Bt(pe,qe),Bt(ve,qe),Bt(Xe,Ve),Bt(ft,Ve),Bt(Dt,Ve),Bt(pt,mt),Bt(rn,mt),Bt(Mn,Nt),Bt(yi,yn),Bt(qn,Qt)}const jn=new Kt({transparent:!0,depthWrite:!1,side:zn,blending:Bi,uniforms:{uOpacity:{value:0},uHitPos:{value:new I},uTime:{value:0}},vertexShader:`
      varying vec3 vWorldPos;
      varying vec2 vUv;
      void main() {
        vUv = uv;
        vec4 wp = modelMatrix * vec4(position, 1.0);
        vWorldPos = wp.xyz;
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,fragmentShader:`
      uniform float uOpacity;
      uniform vec3 uHitPos;
      uniform float uTime;
      varying vec3 vWorldPos;
      varying vec2 vUv;
      void main() {
        float d = distance(vWorldPos.xz, uHitPos.xz);
        float spot = exp(-d * d * 0.14);
        float hFade = smoothstep(0.0, 0.15, vUv.y) * (1.0 - smoothstep(0.55, 1.0, vUv.y));
        float grid = step(0.88, fract(vWorldPos.x * 2.0 + vWorldPos.z * 2.0)) + step(0.88, fract(vWorldPos.y * 2.0 - uTime * 0.8));
        float alpha = spot * hFade * (0.28 + 0.38 * clamp(grid, 0.0, 1.0)) * uOpacity;
        gl_FragColor = vec4(0.85, 0.65, 0.32, alpha);
      }
    `}),Nn=new de(new wn(36,5),jn);Nn.visible=!1,t.add(Nn);const $n=lx();s.add($n.mesh);const is=new nt,ur=new At({color:"#ffd9bc",transparent:!0,opacity:.44});[[-85,92,-110,32,2.2,14],[35,102,-130,38,2.4,16],[110,88,70,30,2,12],[-90,96,95,36,2.2,14],[10,108,12,26,2,12]].forEach(([ce,oe,ge,re,Pe,Le])=>{const ot=new de(new De(re,Pe,Le),ur);ot.position.set(ce,oe,ge),is.add(ot)}),t.add(is);const ro=Qu(e,"dusk"),ao=Qu(e,"night"),ss=new qp("#88a8e8","#2a2636",1.2);s.add(ss);const Xt=new ld("#ffba6b",3.4);Xt.position.set(28,30,18),Xt.castShadow=!0,Xt.shadow.mapSize.set(2048,2048),Xt.shadow.camera.near=2,Xt.shadow.camera.far=115,Xt.shadow.camera.left=-30,Xt.shadow.camera.right=30,Xt.shadow.camera.top=30,Xt.shadow.camera.bottom=-30,Xt.shadow.bias=-5e-4,Xt.shadow.normalBias=.025,s.add(Xt,Xt.target);const E=[[-6.6,3.85,-6.6],[6.6,3.85,-6.6],[-6.6,3.85,6.6],[6.6,3.85,6.6]].map(([ce,oe,ge])=>{const re=new Js("#ffcf86",9.5,22,1.4);return re.position.set(ce,oe,ge),s.add(re),re}),V=new Js("#ffbd72",11,18,1.45);V.position.set(-13.4,2.5,-13),s.add(V);const q=new ks("#3b9eff",12,11,Math.PI/3.4,.85,1.4);q.position.set(-2.6,2.4,-1.7),q.target.position.set(-.32,1.1,0),s.add(q,q.target);const j=new ks("#a078ff",12,11,Math.PI/3.4,.85,1.4);j.position.set(2.6,2.4,-1.7),j.target.position.set(.32,1.1,0),s.add(j,j.target);let H="dusk";const me=new I(28,28,18),Ce=new I(-22,34,16);function Be(ce){H=ce==="night"?"night":"dusk";const oe=H==="night";s.environment=oe?ao.texture:ro.texture,s.fog=new pc(oe?"#0a1224":"#3a374c",oe?.0056:.0044),s.background=new Ee(oe?"#080e1d":"#2b2e44"),$n.material.uniforms.uTopColor.value.set(oe?"#050916":"#1b2c54"),$n.material.uniforms.uMidColor.value.set(oe?"#101d38":"#52628b"),$n.material.uniforms.uHorizonColor.value.set(oe?"#213354":"#e69458"),$n.material.uniforms.uSunColor.value.set(oe?"#a2c6ff":"#ffe3a8"),$n.material.uniforms.uStarIntensity.value=oe?.88:.14,Xt.color.set(oe?"#8fb6ff":"#ffba6b"),Xt.intensity=oe?1.6:3.4,ss.color.set(oe?"#4968a6":"#8eaee8"),ss.groundColor.set(oe?"#171924":"#322d3a"),ss.intensity=oe?.92:1.22,E.forEach(ge=>{ge.intensity=oe?15.5:9.5}),V.intensity=oe?15:11,P.emissiveIntensity=oe?1.38:.72,q.intensity=oe?16:11,j.intensity=oe?16:11,ur.color.set(oe?"#3a4b6e":"#ffd8b8"),ur.opacity=oe?.3:.48}Be("dusk"),cr(0,0);function Fe(ce,oe,ge,re,Pe,Le,ot){const wt=Math.max(re,Math.min(ce,Pe)),Mt=Math.max(Le,Math.min(oe,ot)),Gt=ce-wt,et=oe-Mt,qe=Gt*Gt+et*et;if(qe<ge*ge){if(qe>1e-5){const Xr=Math.sqrt(qe),Bt=ge-Xr;return[ce+Gt/Xr*Bt,oe+et/Xr*Bt]}const Ve=Math.abs(ce-re),mt=Math.abs(Pe-ce),Nt=Math.abs(oe-Le),yn=Math.abs(ot-oe),Qt=Math.min(Ve,mt,Nt,yn);return Qt===Ve?[re-ge,oe]:Qt===mt?[Pe+ge,oe]:Qt===Nt?[ce,Le-ge]:[ce,ot+ge]}return[ce,oe]}function tt(ce,oe,ge=.38){let re=ce,Pe=oe;if(Math.abs(re)<28&&Math.abs(Pe)<28){for(let qe=0;qe<R.length;qe++){const Ve=R[qe];[re,Pe]=Fe(re,Pe,ge,Ve.minX,Ve.maxX,Ve.minZ,Ve.maxZ)}const et=[[-6.4,-6.4],[6.4,-6.4],[-6.4,6.4],[6.4,6.4]];for(let qe=0;qe<et.length;qe++){const[Ve,mt]=et[qe];[re,Pe]=Fe(re,Pe,ge,Ve-.74,Ve+.74,mt-.74,mt+.74)}}const Le=Math.round(re/Wt),ot=Math.round(Pe/Wt);if(Le!==0||ot!==0){const et=Xo(Le,ot);for(let qe=0;qe<et.buildings.length;qe++){const Ve=et.buildings[qe];[re,Pe]=Fe(re,Pe,ge,Ve.cx-Ve.w/2,Ve.cx+Ve.w/2,Ve.cz-Ve.d/2,Ve.cz+Ve.d/2)}for(let qe=0;qe<et.trees.length;qe++){const[Ve,mt]=et.trees[qe];[re,Pe]=Fe(re,Pe,ge,Ve-.74,Ve+.74,mt-.74,mt+.74)}for(let qe=0;qe<et.benches.length;qe++){const Ve=et.benches[qe],mt=Math.abs(Math.sin(Ve.rotY))>.7,Nt=mt?.38:.96,yn=mt?.96:.38;[re,Pe]=Fe(re,Pe,ge,Ve.x-Nt,Ve.x+Nt,Ve.z-yn,Ve.z+yn)}}const wt=qi-ge;let Mt=!1;re<-wt?(re=-wt,Mt=!0):re>wt&&(re=wt,Mt=!0),Pe<-wt?(Pe=-wt,Mt=!0):Pe>wt&&(Pe=wt,Mt=!0);const Gt=Math.min(wt-Math.abs(re),wt-Math.abs(Pe));return{x:re,z:Pe,groundY:0,hitBarrier:Mt,distToEdge:Gt}}function it(ce,oe){if(ce>=-21.6&&ce<=-10.8&&oe>=10.8&&oe<=21.6)return"grass";const ge=Math.round(ce/Wt),re=Math.round(oe/Wt),Pe=Math.abs(ce-ge*Wt),Le=Math.abs(oe-re*Wt);return ge===0&&re===0?Pe<=8.2&&Le<=8.2||Pe>=10.4&&Le>=10.4?"stone":"asphalt":Pe<=20&&Le<=20?Xo(ge,re).kind==="park"&&Pe<=17&&Le<=17?"grass":"stone":"asphalt"}function $e(ce,oe){return _d(ce,oe).name}function vt(){return U.concat(be)}function bt(ce,oe,ge,re=null,Pe=99){const Le=re?re.x:0,ot=re?re.z:0,wt=Math.round(Le/Wt),Mt=Math.round(ot/Wt);(wt!==Rt||Mt!==an)&&cr(wt,Mt),$n.mesh.position.set(Le,0,ot),y.position.set(Math.round(Le/16)*16,-.025,Math.round(ot/16)*16);const Gt=Math.round(Le/2)*2,et=Math.round(ot/2)*2,qe=H==="night"?Ce:me;if(Xt.target.position.set(Gt,0,et),Xt.position.set(Gt+qe.x,qe.y,et+qe.z),jn.uniforms.uTime.value=oe,re&&Pe<2.2){Nn.visible=!0,jn.uniforms.uHitPos.value.copy(re),jn.uniforms.uOpacity.value=(1-Pe/2.2)*.95;const Ve=qi-Math.abs(Le),mt=qi-Math.abs(ot);Ve<mt?(Nn.position.set(Le>0?qi:-qi,2.2,ot),Nn.rotation.y=Math.PI/2):(Nn.position.set(Le,2.2,ot>0?qi:-qi),Nn.rotation.y=0)}else Nn.visible=!1,jn.uniforms.uOpacity.value=0;if(ge){if(We.jet.scale.y=.88+Math.sin(oe*5.2)*.14,We.jet.rotation.y=oe*.8,xe.active&&xe.ledMat){const Ve=.7+.3*Math.sin(oe*8.5);xe.ledMat.color.setRGB(.95*Ve,.65*Ve,.25*Ve)}is.position.set(Le,0,ot),is.children.forEach((Ve,mt)=>{Ve.position.x+=ce*(.45+mt*.06),Ve.position.x>160&&(Ve.position.x=-160)})}}return{group:t,boomboxProp:xe,addHeroCollider:w,getAllInteractProps:vt,setMood:Be,update:bt,resolveMovement:tt,getSurfaceType:it,getDistrictZoneName:$e,getMood:()=>H}}function eh(s,e){if(e===yf)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),s;if(e===Fl||e===Bh){let t=s.getIndex();if(t===null){const a=[],o=s.getAttribute("position");if(o!==void 0){for(let l=0;l<o.count;l++)a.push(l);s.setIndex(a),t=s.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),s}const n=t.count-2,i=[];if(e===Fl)for(let a=1;a<=n;a++)i.push(t.getX(0)),i.push(t.getX(a)),i.push(t.getX(a+1));else for(let a=0;a<n;a++)a%2===0?(i.push(t.getX(a)),i.push(t.getX(a+1)),i.push(t.getX(a+2))):(i.push(t.getX(a+2)),i.push(t.getX(a+1)),i.push(t.getX(a)));i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");const r=s.clone();return r.setIndex(i),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),s}class gx extends rr{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new yx(t)}),this.register(function(t){return new Sx(t)}),this.register(function(t){return new Lx(t)}),this.register(function(t){return new Ix(t)}),this.register(function(t){return new Dx(t)}),this.register(function(t){return new Tx(t)}),this.register(function(t){return new Ex(t)}),this.register(function(t){return new wx(t)}),this.register(function(t){return new Ax(t)}),this.register(function(t){return new Mx(t)}),this.register(function(t){return new Rx(t)}),this.register(function(t){return new bx(t)}),this.register(function(t){return new Px(t)}),this.register(function(t){return new Cx(t)}),this.register(function(t){return new vx(t)}),this.register(function(t){return new Ux(t)}),this.register(function(t){return new Nx(t)})}load(e,t,n,i){const r=this;let a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){const c=Nr.extractUrlBase(e);a=Nr.resolveURL(c,this.path)}else a=Nr.extractUrlBase(e);this.manager.itemStart(e);const o=function(c){i?i(c):console.error(c),r.manager.itemError(e),r.manager.itemEnd(e)},l=new od(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{r.parse(c,a,function(h){t(h),r.manager.itemEnd(e)},o)}catch(h){o(h)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,i){let r;const a={},o={},l=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===vd){try{a[_t.KHR_BINARY_GLTF]=new Fx(e)}catch(d){i&&i(d);return}r=JSON.parse(a[_t.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}const c=new jx(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){const d=this.pluginCallbacks[h](c);d.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[d.name]=d,a[d.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){const d=r.extensionsUsed[h],f=r.extensionsRequired||[];switch(d){case _t.KHR_MATERIALS_UNLIT:a[d]=new xx;break;case _t.KHR_DRACO_MESH_COMPRESSION:a[d]=new Ox(r,this.dracoLoader);break;case _t.KHR_TEXTURE_TRANSFORM:a[d]=new Bx;break;case _t.KHR_MESH_QUANTIZATION:a[d]=new kx;break;default:f.indexOf(d)>=0&&o[d]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+d+'".')}}c.setExtensions(a),c.setPlugins(o),c.parse(n,i)}parseAsync(e,t){const n=this;return new Promise(function(i,r){n.parse(e,t,i,r)})}}function _x(){let s={};return{get:function(e){return s[e]},add:function(e,t){s[e]=t},remove:function(e){delete s[e]},removeAll:function(){s={}}}}const _t={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class vx{constructor(e){this.parser=e,this.name=_t.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){const e=this.parser,t=this.parser.json.nodes||[];for(let n=0,i=t.length;n<i;n++){const r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){const t=this.parser,n="light:"+e;let i=t.cache.get(n);if(i)return i;const r=t.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e];let c;const h=new Ee(16777215);l.color!==void 0&&h.setRGB(l.color[0],l.color[1],l.color[2],xn);const d=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new ld(h),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new Js(h),c.distance=d;break;case"spot":c=new ks(h),c.distance=d,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),c.decay=2,fi(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),i=Promise.resolve(c),t.cache.add(n,i),i}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){const t=this,n=this.parser,r=n.json.nodes[e],o=(r.extensions&&r.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(l){return n._getNodeRef(t.cache,o,l)})}}class xx{constructor(){this.name=_t.KHR_MATERIALS_UNLIT}getMaterialType(){return At}extendParams(e,t,n){const i=[];e.color=new Ee(1,1,1),e.opacity=1;const r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){const a=r.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],xn),e.opacity=a[3]}r.baseColorTexture!==void 0&&i.push(n.assignTexture(e,"map",r.baseColorTexture,kt))}return Promise.all(i)}}class Mx{constructor(e){this.parser=e,this.name=_t.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){const i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=i.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}}class yx{constructor(e){this.parser=e,this.name=_t.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:An}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],a=i.extensions[this.name];if(a.clearcoatFactor!==void 0&&(t.clearcoat=a.clearcoatFactor),a.clearcoatTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatMap",a.clearcoatTexture)),a.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=a.clearcoatRoughnessFactor),a.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatRoughnessMap",a.clearcoatRoughnessTexture)),a.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(t,"clearcoatNormalMap",a.clearcoatNormalTexture)),a.clearcoatNormalTexture.scale!==void 0)){const o=a.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new Ke(o,o)}return Promise.all(r)}}class Sx{constructor(e){this.parser=e,this.name=_t.KHR_MATERIALS_DISPERSION}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:An}extendMaterialParams(e,t){const i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=i.extensions[this.name];return t.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}}class bx{constructor(e){this.parser=e,this.name=_t.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:An}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],a=i.extensions[this.name];return a.iridescenceFactor!==void 0&&(t.iridescence=a.iridescenceFactor),a.iridescenceTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceMap",a.iridescenceTexture)),a.iridescenceIor!==void 0&&(t.iridescenceIOR=a.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),a.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=a.iridescenceThicknessMinimum),a.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=a.iridescenceThicknessMaximum),a.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceThicknessMap",a.iridescenceThicknessTexture)),Promise.all(r)}}class Tx{constructor(e){this.parser=e,this.name=_t.KHR_MATERIALS_SHEEN}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:An}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[];t.sheenColor=new Ee(0,0,0),t.sheenRoughness=0,t.sheen=1;const a=i.extensions[this.name];if(a.sheenColorFactor!==void 0){const o=a.sheenColorFactor;t.sheenColor.setRGB(o[0],o[1],o[2],xn)}return a.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=a.sheenRoughnessFactor),a.sheenColorTexture!==void 0&&r.push(n.assignTexture(t,"sheenColorMap",a.sheenColorTexture,kt)),a.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"sheenRoughnessMap",a.sheenRoughnessTexture)),Promise.all(r)}}class Ex{constructor(e){this.parser=e,this.name=_t.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:An}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],a=i.extensions[this.name];return a.transmissionFactor!==void 0&&(t.transmission=a.transmissionFactor),a.transmissionTexture!==void 0&&r.push(n.assignTexture(t,"transmissionMap",a.transmissionTexture)),Promise.all(r)}}class wx{constructor(e){this.parser=e,this.name=_t.KHR_MATERIALS_VOLUME}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:An}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],a=i.extensions[this.name];t.thickness=a.thicknessFactor!==void 0?a.thicknessFactor:0,a.thicknessTexture!==void 0&&r.push(n.assignTexture(t,"thicknessMap",a.thicknessTexture)),t.attenuationDistance=a.attenuationDistance||1/0;const o=a.attenuationColor||[1,1,1];return t.attenuationColor=new Ee().setRGB(o[0],o[1],o[2],xn),Promise.all(r)}}class Ax{constructor(e){this.parser=e,this.name=_t.KHR_MATERIALS_IOR}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:An}extendMaterialParams(e,t){const i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=i.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}}class Rx{constructor(e){this.parser=e,this.name=_t.KHR_MATERIALS_SPECULAR}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:An}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],a=i.extensions[this.name];t.specularIntensity=a.specularFactor!==void 0?a.specularFactor:1,a.specularTexture!==void 0&&r.push(n.assignTexture(t,"specularIntensityMap",a.specularTexture));const o=a.specularColorFactor||[1,1,1];return t.specularColor=new Ee().setRGB(o[0],o[1],o[2],xn),a.specularColorTexture!==void 0&&r.push(n.assignTexture(t,"specularColorMap",a.specularColorTexture,kt)),Promise.all(r)}}class Cx{constructor(e){this.parser=e,this.name=_t.EXT_MATERIALS_BUMP}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:An}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],a=i.extensions[this.name];return t.bumpScale=a.bumpFactor!==void 0?a.bumpFactor:1,a.bumpTexture!==void 0&&r.push(n.assignTexture(t,"bumpMap",a.bumpTexture)),Promise.all(r)}}class Px{constructor(e){this.parser=e,this.name=_t.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:An}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],a=i.extensions[this.name];return a.anisotropyStrength!==void 0&&(t.anisotropy=a.anisotropyStrength),a.anisotropyRotation!==void 0&&(t.anisotropyRotation=a.anisotropyRotation),a.anisotropyTexture!==void 0&&r.push(n.assignTexture(t,"anisotropyMap",a.anisotropyTexture)),Promise.all(r)}}class Lx{constructor(e){this.parser=e,this.name=_t.KHR_TEXTURE_BASISU}loadTexture(e){const t=this.parser,n=t.json,i=n.textures[e];if(!i.extensions||!i.extensions[this.name])return null;const r=i.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,a)}}class Ix{constructor(e){this.parser=e,this.name=_t.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(e){const t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;const a=r.extensions[t],o=i.images[a.source];let l=n.textureLoader;if(o.uri){const c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return n.loadTextureImage(e,a.source,l);if(i.extensionsRequired&&i.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){const t=new Image;t.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}}class Dx{constructor(e){this.parser=e,this.name=_t.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(e){const t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;const a=r.extensions[t],o=i.images[a.source];let l=n.textureLoader;if(o.uri){const c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return n.loadTextureImage(e,a.source,l);if(i.extensionsRequired&&i.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){const t=new Image;t.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}}class Ux{constructor(e){this.name=_t.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){const t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){const i=n.extensions[this.name],r=this.parser.getDependency("buffer",i.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(o){const l=i.byteOffset||0,c=i.byteLength||0,h=i.count,d=i.byteStride,f=new Uint8Array(o,l,c);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(h,d,f,i.mode,i.filter).then(function(p){return p.buffer}):a.ready.then(function(){const p=new ArrayBuffer(h*d);return a.decodeGltfBuffer(new Uint8Array(p),h,d,f,i.mode,i.filter),p})})}else return null}}class Nx{constructor(e){this.name=_t.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){const t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;const i=t.meshes[n.mesh];for(const c of i.primitives)if(c.mode!==Pn.TRIANGLES&&c.mode!==Pn.TRIANGLE_STRIP&&c.mode!==Pn.TRIANGLE_FAN&&c.mode!==void 0)return null;const a=n.extensions[this.name].attributes,o=[],l={};for(const c in a)o.push(this.parser.getDependency("accessor",a[c]).then(h=>(l[c]=h,l[c])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(c=>{const h=c.pop(),d=h.isGroup?h.children:[h],f=c[0].count,p=[];for(const g of d){const x=new st,m=new I,u=new ti,_=new I(1,1,1),M=new td(g.geometry,g.material,f);for(let v=0;v<f;v++)l.TRANSLATION&&m.fromBufferAttribute(l.TRANSLATION,v),l.ROTATION&&u.fromBufferAttribute(l.ROTATION,v),l.SCALE&&_.fromBufferAttribute(l.SCALE,v),M.setMatrixAt(v,x.compose(m,u,_));for(const v in l)if(v==="_COLOR_0"){const A=l[v];M.instanceColor=new Bl(A.array,A.itemSize,A.normalized)}else v!=="TRANSLATION"&&v!=="ROTATION"&&v!=="SCALE"&&g.geometry.setAttribute(v,l[v]);It.prototype.copy.call(M,g),this.parser.assignFinalMaterial(M),p.push(M)}return h.isGroup?(h.clear(),h.add(...p),h):p[0]}))}}const vd="glTF",br=12,th={JSON:1313821514,BIN:5130562};class Fx{constructor(e){this.name=_t.KHR_BINARY_GLTF,this.content=null,this.body=null;const t=new DataView(e,0,br),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==vd)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");const i=this.header.length-br,r=new DataView(e,br);let a=0;for(;a<i;){const o=r.getUint32(a,!0);a+=4;const l=r.getUint32(a,!0);if(a+=4,l===th.JSON){const c=new Uint8Array(e,br+a,o);this.content=n.decode(c)}else if(l===th.BIN){const c=br+a;this.body=e.slice(c,c+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}}class Ox{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=_t.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){const n=this.json,i=this.dracoLoader,r=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},l={},c={};for(const h in a){const d=Xl[h]||h.toLowerCase();o[d]=a[h]}for(const h in e.attributes){const d=Xl[h]||h.toLowerCase();if(a[h]!==void 0){const f=n.accessors[e.attributes[h]],p=zs[f.componentType];c[d]=p.name,l[d]=f.normalized===!0}}return t.getDependency("bufferView",r).then(function(h){return new Promise(function(d,f){i.decodeDracoFile(h,function(p){for(const g in p.attributes){const x=p.attributes[g],m=l[g];m!==void 0&&(x.normalized=m)}d(p)},o,c,xn,f)})})}}class Bx{constructor(){this.name=_t.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}}class kx{constructor(){this.name=_t.KHR_MESH_QUANTIZATION}}class xd extends Wr{constructor(e,t,n,i){super(e,t,n,i)}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i*3+i;for(let a=0;a!==i;a++)t[a]=n[r+a];return t}interpolate_(e,t,n,i){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=o*2,c=o*3,h=i-t,d=(n-t)/h,f=d*d,p=f*d,g=e*c,x=g-c,m=-2*p+3*f,u=p-f,_=1-m,M=u-f+d;for(let v=0;v!==o;v++){const A=a[x+v+o],P=a[x+v+l]*h,C=a[g+v+o],D=a[g+v]*h;r[v]=_*A+M*P+m*C+u*D}return r}}const zx=new ti;class Gx extends xd{interpolate_(e,t,n,i){const r=super.interpolate_(e,t,n,i);return zx.fromArray(r).normalize().toArray(r),r}}const Pn={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6},zs={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},nh={9728:zt,9729:bn,9984:Rh,9985:Pa,9986:Ar,9987:Hn},ih={33071:Ni,33648:Va,10497:zi},Yo={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Xl={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Li={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},Vx={CUBICSPLINE:void 0,LINEAR:kr,STEP:Br},qo={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function Hx(s){return s.DefaultMaterial===void 0&&(s.DefaultMaterial=new lt({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:ei})),s.DefaultMaterial}function ji(s,e,t){for(const n in t.extensions)s[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function fi(s,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(s.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function Wx(s,e,t){let n=!1,i=!1,r=!1;for(let c=0,h=e.length;c<h;c++){const d=e[c];if(d.POSITION!==void 0&&(n=!0),d.NORMAL!==void 0&&(i=!0),d.COLOR_0!==void 0&&(r=!0),n&&i&&r)break}if(!n&&!i&&!r)return Promise.resolve(s);const a=[],o=[],l=[];for(let c=0,h=e.length;c<h;c++){const d=e[c];if(n){const f=d.POSITION!==void 0?t.getDependency("accessor",d.POSITION):s.attributes.position;a.push(f)}if(i){const f=d.NORMAL!==void 0?t.getDependency("accessor",d.NORMAL):s.attributes.normal;o.push(f)}if(r){const f=d.COLOR_0!==void 0?t.getDependency("accessor",d.COLOR_0):s.attributes.color;l.push(f)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l)]).then(function(c){const h=c[0],d=c[1],f=c[2];return n&&(s.morphAttributes.position=h),i&&(s.morphAttributes.normal=d),r&&(s.morphAttributes.color=f),s.morphTargetsRelative=!0,s})}function Xx(s,e){if(s.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)s.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){const t=e.extras.targetNames;if(s.morphTargetInfluences.length===t.length){s.morphTargetDictionary={};for(let n=0,i=t.length;n<i;n++)s.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function Yx(s){let e;const t=s.extensions&&s.extensions[_t.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Ko(t.attributes):e=s.indices+":"+Ko(s.attributes)+":"+s.mode,s.targets!==void 0)for(let n=0,i=s.targets.length;n<i;n++)e+=":"+Ko(s.targets[n]);return e}function Ko(s){let e="";const t=Object.keys(s).sort();for(let n=0,i=t.length;n<i;n++)e+=t[n]+":"+s[t[n]]+";";return e}function Yl(s){switch(s){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function qx(s){return s.search(/\.jpe?g($|\?)/i)>0||s.search(/^data\:image\/jpeg/)===0?"image/jpeg":s.search(/\.webp($|\?)/i)>0||s.search(/^data\:image\/webp/)===0?"image/webp":s.search(/\.ktx2($|\?)/i)>0||s.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}const Kx=new st;class jx{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new _x,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=-1,r=!1,a=-1;if(typeof navigator<"u"){const o=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(o)===!0;const l=o.match(/Version\/(\d+)/);i=n&&l?parseInt(l[1],10):-1,r=o.indexOf("Firefox")>-1,a=r?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&i<17||r&&a<98?this.textureLoader=new Yp(this.options.manager):this.textureLoader=new Zp(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new od(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){const n=this,i=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(a){const o={scene:a[0][i.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:i.asset,parser:n,userData:{}};return ji(r,o,i),fi(o,i),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(o)})).then(function(){for(const l of o.scenes)l.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){const e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let i=0,r=t.length;i<r;i++){const a=t[i].joints;for(let o=0,l=a.length;o<l;o++)e[a[o]].isBone=!0}for(let i=0,r=e.length;i<r;i++){const a=e[i];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(n[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;const i=n.clone(),r=(a,o)=>{const l=this.associations.get(a);l!=null&&this.associations.set(o,l);for(const[c,h]of a.children.entries())r(h,o.children[c])};return r(n,i),i.name+="_instance_"+e.uses[t]++,i}_invokeOne(e){const t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){const i=e(t[n]);if(i)return i}return null}_invokeAll(e){const t=Object.values(this.plugins);t.unshift(this);const n=[];for(let i=0;i<t.length;i++){const r=e(t[i]);r&&n.push(r)}return n}getDependency(e,t){const n=e+":"+t;let i=this.cache.get(n);if(!i){switch(e){case"scene":i=this.loadScene(t);break;case"node":i=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":i=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":i=this.loadAccessor(t);break;case"bufferView":i=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":i=this.loadBuffer(t);break;case"material":i=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":i=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":i=this.loadSkin(t);break;case"animation":i=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":i=this.loadCamera(t);break;default:if(i=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!i)throw new Error("Unknown type: "+e);break}this.cache.add(n,i)}return i}getDependencies(e){let t=this.cache.get(e);if(!t){const n=this,i=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(i.map(function(r,a){return n.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){const t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[_t.KHR_BINARY_GLTF].body);const i=this.options;return new Promise(function(r,a){n.load(Nr.resolveURL(t.uri,i.path),r,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){const t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){const i=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+i)})}loadAccessor(e){const t=this,n=this.json,i=this.json.accessors[e];if(i.bufferView===void 0&&i.sparse===void 0){const a=Yo[i.type],o=zs[i.componentType],l=i.normalized===!0,c=new o(i.count*a);return Promise.resolve(new pn(c,a,l))}const r=[];return i.bufferView!==void 0?r.push(this.getDependency("bufferView",i.bufferView)):r.push(null),i.sparse!==void 0&&(r.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(r).then(function(a){const o=a[0],l=Yo[i.type],c=zs[i.componentType],h=c.BYTES_PER_ELEMENT,d=h*l,f=i.byteOffset||0,p=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,g=i.normalized===!0;let x,m;if(p&&p!==d){const u=Math.floor(f/p),_="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+u+":"+i.count;let M=t.cache.get(_);M||(x=new c(o,u*p,i.count*p/h),M=new $h(x,p/h),t.cache.add(_,M)),m=new Gr(M,l,f%p/h,g)}else o===null?x=new c(i.count*l):x=new c(o,f,i.count*l),m=new pn(x,l,g);if(i.sparse!==void 0){const u=Yo.SCALAR,_=zs[i.sparse.indices.componentType],M=i.sparse.indices.byteOffset||0,v=i.sparse.values.byteOffset||0,A=new _(a[1],M,i.sparse.count*u),P=new c(a[2],v,i.sparse.count*l);o!==null&&(m=new pn(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let C=0,D=A.length;C<D;C++){const b=A[C];if(m.setX(b,P[C*l]),l>=2&&m.setY(b,P[C*l+1]),l>=3&&m.setZ(b,P[C*l+2]),l>=4&&m.setW(b,P[C*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=g}return m})}loadTexture(e){const t=this.json,n=this.options,r=t.textures[e].source,a=t.images[r];let o=this.textureLoader;if(a.uri){const l=n.manager.getHandler(a.uri);l!==null&&(o=l)}return this.loadTextureImage(e,r,o)}loadTextureImage(e,t,n){const i=this,r=this.json,a=r.textures[e],o=r.images[t],l=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[l])return this.textureCache[l];const c=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=a.name||o.name||"",h.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(h.name=o.uri);const f=(r.samplers||{})[a.sampler]||{};return h.magFilter=nh[f.magFilter]||bn,h.minFilter=nh[f.minFilter]||Hn,h.wrapS=ih[f.wrapS]||zi,h.wrapT=ih[f.wrapT]||zi,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==zt&&h.minFilter!==bn,i.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){const n=this,i=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(d=>d.clone());const a=i.images[e],o=self.URL||self.webkitURL;let l=a.uri||"",c=!1;if(a.bufferView!==void 0)l=n.getDependency("bufferView",a.bufferView).then(function(d){c=!0;const f=new Blob([d],{type:a.mimeType});return l=o.createObjectURL(f),l});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");const h=Promise.resolve(l).then(function(d){return new Promise(function(f,p){let g=f;t.isImageBitmapLoader===!0&&(g=function(x){const m=new jt(x);m.needsUpdate=!0,f(m)}),t.load(Nr.resolveURL(d,r.path),g,void 0,p)})}).then(function(d){return c===!0&&o.revokeObjectURL(l),fi(d,a),d.userData.mimeType=a.mimeType||qx(a.uri),d}).catch(function(d){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),d});return this.sourceCache[e]=h,h}assignTexture(e,t,n,i){const r=this;return this.getDependency("texture",n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),r.extensions[_t.KHR_TEXTURE_TRANSFORM]){const o=n.extensions!==void 0?n.extensions[_t.KHR_TEXTURE_TRANSFORM]:void 0;if(o){const l=r.associations.get(a);a=r.extensions[_t.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),r.associations.set(a,l)}}return i!==void 0&&(a.colorSpace=i),e[t]=a,a})}assignFinalMaterial(e){const t=e.geometry;let n=e.material;const i=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){const o="PointsMaterial:"+n.uuid;let l=this.cache.get(o);l||(l=new id,Yn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(o,l)),n=l}else if(e.isLine){const o="LineBasicMaterial:"+n.uuid;let l=this.cache.get(o);l||(l=new nd,Yn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(o,l)),n=l}if(i||r||a){let o="ClonedMaterial:"+n.uuid+":";i&&(o+="derivative-tangents:"),r&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let l=this.cache.get(o);l||(l=n.clone(),r&&(l.vertexColors=!0),a&&(l.flatShading=!0),i&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(o,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return lt}loadMaterial(e){const t=this,n=this.json,i=this.extensions,r=n.materials[e];let a;const o={},l=r.extensions||{},c=[];if(l[_t.KHR_MATERIALS_UNLIT]){const d=i[_t.KHR_MATERIALS_UNLIT];a=d.getMaterialType(),c.push(d.extendParams(o,r,t))}else{const d=r.pbrMetallicRoughness||{};if(o.color=new Ee(1,1,1),o.opacity=1,Array.isArray(d.baseColorFactor)){const f=d.baseColorFactor;o.color.setRGB(f[0],f[1],f[2],xn),o.opacity=f[3]}d.baseColorTexture!==void 0&&c.push(t.assignTexture(o,"map",d.baseColorTexture,kt)),o.metalness=d.metallicFactor!==void 0?d.metallicFactor:1,o.roughness=d.roughnessFactor!==void 0?d.roughnessFactor:1,d.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(o,"metalnessMap",d.metallicRoughnessTexture)),c.push(t.assignTexture(o,"roughnessMap",d.metallicRoughnessTexture))),a=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(e,o)})))}r.doubleSided===!0&&(o.side=zn);const h=r.alphaMode||qo.OPAQUE;if(h===qo.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,h===qo.MASK&&(o.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&a!==At&&(c.push(t.assignTexture(o,"normalMap",r.normalTexture)),o.normalScale=new Ke(1,1),r.normalTexture.scale!==void 0)){const d=r.normalTexture.scale;o.normalScale.set(d,d)}if(r.occlusionTexture!==void 0&&a!==At&&(c.push(t.assignTexture(o,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&a!==At){const d=r.emissiveFactor;o.emissive=new Ee().setRGB(d[0],d[1],d[2],xn)}return r.emissiveTexture!==void 0&&a!==At&&c.push(t.assignTexture(o,"emissiveMap",r.emissiveTexture,kt)),Promise.all(c).then(function(){const d=new a(o);return r.name&&(d.name=r.name),fi(d,r),t.associations.set(d,{materials:e}),r.extensions&&ji(i,d,r),d})}createUniqueName(e){const t=Lt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){const t=this,n=this.extensions,i=this.primitiveCache;function r(o){return n[_t.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(l){return sh(l,o,t)})}const a=[];for(let o=0,l=e.length;o<l;o++){const c=e[o],h=Yx(c),d=i[h];if(d)a.push(d.promise);else{let f;c.extensions&&c.extensions[_t.KHR_DRACO_MESH_COMPRESSION]?f=r(c):f=sh(new sn,c,t),i[h]={primitive:c,promise:f},a.push(f)}}return Promise.all(a)}loadMesh(e){const t=this,n=this.json,i=this.extensions,r=n.meshes[e],a=r.primitives,o=[];for(let l=0,c=a.length;l<c;l++){const h=a[l].material===void 0?Hx(this.cache):this.getDependency("material",a[l].material);o.push(h)}return o.push(t.loadGeometries(a)),Promise.all(o).then(function(l){const c=l.slice(0,l.length-1),h=l[l.length-1],d=[];for(let p=0,g=h.length;p<g;p++){const x=h[p],m=a[p];let u;const _=c[p];if(m.mode===Pn.TRIANGLES||m.mode===Pn.TRIANGLE_STRIP||m.mode===Pn.TRIANGLE_FAN||m.mode===void 0)u=r.isSkinnedMesh===!0?new Sp(x,_):new de(x,_),u.isSkinnedMesh===!0&&u.normalizeSkinWeights(),m.mode===Pn.TRIANGLE_STRIP?u.geometry=eh(u.geometry,Bh):m.mode===Pn.TRIANGLE_FAN&&(u.geometry=eh(u.geometry,Fl));else if(m.mode===Pn.LINES)u=new Ap(x,_);else if(m.mode===Pn.LINE_STRIP)u=new _c(x,_);else if(m.mode===Pn.LINE_LOOP)u=new Rp(x,_);else if(m.mode===Pn.POINTS)u=new Cp(x,_);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(u.geometry.morphAttributes).length>0&&Xx(u,r),u.name=t.createUniqueName(r.name||"mesh_"+e),fi(u,r),m.extensions&&ji(i,u,m),t.assignFinalMaterial(u),d.push(u)}for(let p=0,g=d.length;p<g;p++)t.associations.set(d[p],{meshes:e,primitives:p});if(d.length===1)return r.extensions&&ji(i,d[0],r),d[0];const f=new nt;r.extensions&&ji(i,f,r),t.associations.set(f,{meshes:e});for(let p=0,g=d.length;p<g;p++)f.add(d[p]);return f})}loadCamera(e){let t;const n=this.json.cameras[e],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new fn(Ae.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(t=new eo(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),fi(t,n),Promise.resolve(t)}loadSkin(e){const t=this.json.skins[e],n=[];for(let i=0,r=t.joints.length;i<r;i++)n.push(this._loadNodeShallow(t.joints[i]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){const r=i.pop(),a=i,o=[],l=[];for(let c=0,h=a.length;c<h;c++){const d=a[c];if(d){o.push(d);const f=new st;r!==null&&f.fromArray(r.array,c*16),l.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new mc(o,l)})}loadAnimation(e){const t=this.json,n=this,i=t.animations[e],r=i.name?i.name:"animation_"+e,a=[],o=[],l=[],c=[],h=[];for(let d=0,f=i.channels.length;d<f;d++){const p=i.channels[d],g=i.samplers[p.sampler],x=p.target,m=x.node,u=i.parameters!==void 0?i.parameters[g.input]:g.input,_=i.parameters!==void 0?i.parameters[g.output]:g.output;x.node!==void 0&&(a.push(this.getDependency("node",m)),o.push(this.getDependency("accessor",u)),l.push(this.getDependency("accessor",_)),c.push(g),h.push(x))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l),Promise.all(c),Promise.all(h)]).then(function(d){const f=d[0],p=d[1],g=d[2],x=d[3],m=d[4],u=[];for(let _=0,M=f.length;_<M;_++){const v=f[_],A=p[_],P=g[_],C=x[_],D=m[_];if(v===void 0)continue;v.updateMatrix&&v.updateMatrix();const b=n._createAnimationTracks(v,A,P,C,D);if(b)for(let y=0;y<b.length;y++)u.push(b[y])}return new kp(r,void 0,u)})}createNodeMesh(e){const t=this.json,n=this,i=t.nodes[e];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(r){const a=n._getNodeRef(n.meshCache,i.mesh,r);return i.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let l=0,c=i.weights.length;l<c;l++)o.morphTargetInfluences[l]=i.weights[l]}),a})}loadNode(e){const t=this.json,n=this,i=t.nodes[e],r=n._loadNodeShallow(e),a=[],o=i.children||[];for(let c=0,h=o.length;c<h;c++)a.push(n.getDependency("node",o[c]));const l=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([r,Promise.all(a),l]).then(function(c){const h=c[0],d=c[1],f=c[2];f!==null&&h.traverse(function(p){p.isSkinnedMesh&&p.bind(f,Kx)});for(let p=0,g=d.length;p<g;p++)h.add(d[p]);return h})}_loadNodeShallow(e){const t=this.json,n=this.extensions,i=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];const r=t.nodes[e],a=r.name?i.createUniqueName(r.name):"",o=[],l=i._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&o.push(l),r.camera!==void 0&&o.push(i.getDependency("camera",r.camera).then(function(c){return i._getNodeRef(i.cameraCache,r.camera,c)})),i._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){o.push(c)}),this.nodeCache[e]=Promise.all(o).then(function(c){let h;if(r.isBone===!0?h=new Qh:c.length>1?h=new nt:c.length===1?h=c[0]:h=new It,h!==c[0])for(let d=0,f=c.length;d<f;d++)h.add(c[d]);if(r.name&&(h.userData.name=r.name,h.name=a),fi(h,r),r.extensions&&ji(n,h,r),r.matrix!==void 0){const d=new st;d.fromArray(r.matrix),h.applyMatrix4(d)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);return i.associations.has(h)||i.associations.set(h,{}),i.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){const t=this.extensions,n=this.json.scenes[e],i=this,r=new nt;n.name&&(r.name=i.createUniqueName(n.name)),fi(r,n),n.extensions&&ji(t,r,n);const a=n.nodes||[],o=[];for(let l=0,c=a.length;l<c;l++)o.push(i.getDependency("node",a[l]));return Promise.all(o).then(function(l){for(let h=0,d=l.length;h<d;h++)r.add(l[h]);const c=h=>{const d=new Map;for(const[f,p]of i.associations)(f instanceof Yn||f instanceof jt)&&d.set(f,p);return h.traverse(f=>{const p=i.associations.get(f);p!=null&&d.set(f,p)}),d};return i.associations=c(r),r})}_createAnimationTracks(e,t,n,i,r){const a=[],o=e.name?e.name:e.uuid,l=[];Li[r.path]===Li.weights?e.traverse(function(f){f.morphTargetInfluences&&l.push(f.name?f.name:f.uuid)}):l.push(o);let c;switch(Li[r.path]){case Li.weights:c=js;break;case Li.rotation:c=$s;break;case Li.position:case Li.scale:c=Zs;break;default:switch(n.itemSize){case 1:c=js;break;case 2:case 3:default:c=Zs;break}break}const h=i.interpolation!==void 0?Vx[i.interpolation]:kr,d=this._getArrayFromAccessor(n);for(let f=0,p=l.length;f<p;f++){const g=new c(l[f]+"."+Li[r.path],t.array,d,h);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(g),a.push(g)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){const n=Yl(t.constructor),i=new Float32Array(t.length);for(let r=0,a=t.length;r<a;r++)i[r]=t[r]*n;t=i}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){const i=this instanceof $s?Gx:xd;return new i(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function $x(s,e,t){const n=e.attributes,i=new ii;if(n.POSITION!==void 0){const o=t.json.accessors[n.POSITION],l=o.min,c=o.max;if(l!==void 0&&c!==void 0){if(i.set(new I(l[0],l[1],l[2]),new I(c[0],c[1],c[2])),o.normalized){const h=Yl(zs[o.componentType]);i.min.multiplyScalar(h),i.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;const r=e.targets;if(r!==void 0){const o=new I,l=new I;for(let c=0,h=r.length;c<h;c++){const d=r[c];if(d.POSITION!==void 0){const f=t.json.accessors[d.POSITION],p=f.min,g=f.max;if(p!==void 0&&g!==void 0){if(l.setX(Math.max(Math.abs(p[0]),Math.abs(g[0]))),l.setY(Math.max(Math.abs(p[1]),Math.abs(g[1]))),l.setZ(Math.max(Math.abs(p[2]),Math.abs(g[2]))),f.normalized){const x=Yl(zs[f.componentType]);l.multiplyScalar(x)}o.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(o)}s.boundingBox=i;const a=new si;i.getCenter(a.center),a.radius=i.min.distanceTo(i.max)/2,s.boundingSphere=a}function sh(s,e,t){const n=e.attributes,i=[];function r(a,o){return t.getDependency("accessor",a).then(function(l){s.setAttribute(o,l)})}for(const a in n){const o=Xl[a]||a.toLowerCase();o in s.attributes||i.push(r(n[a],o))}if(e.indices!==void 0&&!s.index){const a=t.getDependency("accessor",e.indices).then(function(o){s.setIndex(o)});i.push(a)}return xt.workingColorSpace!==xn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${xt.workingColorSpace}" not supported.`),fi(s,e),$x(s,e,t),Promise.all(i).then(function(){return e.targets!==void 0?Wx(s,e.targets,t):s})}const Oa=[{id:"aventador",name:"Lamborghini Aventador Roadster",shortName:"Aventador V12",url:"./cars/aventador-roadster.glb",targetLength:6.9,accentColor:"#ff7a2e",engineSpec:"6.5L NA L539 V12 | 8,500 RPM | 7-Speed ISR Crackle",idleRate:.44,cruiseRate:1,driverSeat:[.54,.42,.05],cockpit:{wheelPos:[.54,1.05,.53],eyePos:[.54,1.32,-.02],staticWheelKeywords:["steer_circle","steer_fengxian","51.001","199.001","201.001","202.001","203.001","204.001"]},driving:{maxSpeed:68,sportSpeed:96,accel:34.5,brake:58,reverseMax:16,turnRate:2.1,gears:7,redlineRpm:8500},headlightMounts:[[-1.04,.81,2.86],[1.04,.81,2.86]],exhaustOffsets:[[-.31,.49,-3.4],[.31,.49,-3.4]],flameTimings:[[.72,.92],[2.26,2.58],[2.72,2.86]]},{id:"audi-r8",name:"Audi R8 V10",shortName:"Audi R8 V10",url:"./cars/audi-r8.glb",targetLength:6.45,accentColor:"#66b8ff",engineSpec:"5.2L NA FSI V10 | 8,700 RPM | S-Tronic Tenor Howl",idleRate:.46,cruiseRate:1,driverSeat:[.6,.44,-.05],cockpit:{wheelPos:[.63,1.18,.42],eyePos:[.63,1.44,-.1],staticWheelKeywords:["circle.006"]},driving:{maxSpeed:65,sportSpeed:91,accel:32.5,brake:56,reverseMax:15,turnRate:2.18,gears:7,redlineRpm:8700},headlightMounts:[[-1.02,.81,2.58],[1.02,.81,2.58]],exhaustOffsets:[[-.92,.46,-3.16],[.92,.46,-3.16]],flameTimings:[[.74,.88],[2.28,2.48]]},{id:"supra-2024",name:"2024 KUHL GR Supra 90R-GTWR Spec-D",shortName:"2024 KUHL Supra",url:"./cars/supra-2024.glb",targetLength:6.4,accentColor:"#48c4ff",engineSpec:"3.0L B58 Turbo I6 | Twin-Scroll Spool & BOV Flutter",idleRate:.48,cruiseRate:1,driverSeat:[.55,.44,-.58],cockpit:{wheelPos:[.55,1.16,.06],eyePos:[.55,1.44,-.46],staticWheelKeywords:[]},driving:{maxSpeed:61.5,sportSpeed:85,accel:30.5,brake:54,reverseMax:14.5,turnRate:2.32,gears:6,redlineRpm:7e3},headlightMounts:[[-.96,.78,2.66],[.96,.78,2.66]],exhaustOffsets:[[-.8,.4,-3.16],[.8,.4,-3.16]],flameTimings:[[.74,.86],[2.28,2.46]]},{id:"supra-2025",name:"2025 KUHL Racing A90 GR Supra Spec-D",shortName:"2025 KUHL A90 Supra",url:"./cars/supra-2025.glb",targetLength:6.4,accentColor:"#b580ff",engineSpec:"3.0L B58 Titanium Spec-D | High-Boost Flutter & Pops",idleRate:.5,cruiseRate:1,driverSeat:[.55,.44,-.58],cockpit:{wheelPos:[.55,1.18,.06],eyePos:[.55,1.46,-.46],staticWheelKeywords:[]},driving:{maxSpeed:63,sportSpeed:88,accel:31.5,brake:55,reverseMax:14.5,turnRate:2.36,gears:6,redlineRpm:7200},headlightMounts:[[-.96,.78,2.66],[.96,.78,2.66]],exhaustOffsets:[[-.8,.4,-3.16],[.8,.4,-3.16]],flameTimings:[[.72,.9],[2.28,2.55]]}],jo=Object.fromEntries(Oa.map(s=>[s.id,s]));let Ra=null,Tr=null;function Zx(){if(Ra)return Ra;const s=document.createElement("canvas");s.width=128,s.height=256;const e=s.getContext("2d"),t=e.createRadialGradient(64,128,18,64,128,62);return t.addColorStop(0,"rgba(3, 5, 9, 0.88)"),t.addColorStop(.58,"rgba(5, 7, 13, 0.56)"),t.addColorStop(1,"rgba(5, 7, 13, 0.0)"),e.fillStyle=t,e.fillRect(0,0,128,256),Ra=new Mi(s),Ra}function Jx(){if(Tr)return Tr;const s=256,e=document.createElement("canvas");e.width=s,e.height=s;const t=e.getContext("2d"),n=s/2,i=t.createRadialGradient(n,n,2,n,n,n*.92);i.addColorStop(0,"rgba(255, 255, 255, 0.95)"),i.addColorStop(.12,"rgba(232, 246, 255, 0.62)"),i.addColorStop(.34,"rgba(170, 214, 255, 0.22)"),i.addColorStop(.68,"rgba(135, 192, 255, 0.045)"),i.addColorStop(1,"rgba(120, 180, 255, 0.0)"),t.fillStyle=i,t.fillRect(0,0,s,s),t.save(),t.translate(n,n),t.scale(1,.14);const r=t.createRadialGradient(0,0,2,0,0,n*.95);return r.addColorStop(0,"rgba(245, 252, 255, 0.72)"),r.addColorStop(.35,"rgba(190, 228, 255, 0.26)"),r.addColorStop(1,"rgba(150, 200, 255, 0.0)"),t.fillStyle=r,t.beginPath(),t.arc(0,0,n*.95,0,Math.PI*2),t.fill(),t.restore(),Tr=new Mi(e),Tr.colorSpace=kt,Tr}function Qx(s=.14){return new Kt({transparent:!0,depthWrite:!1,blending:Bi,side:ei,uniforms:{uColor:{value:new Ee("#dceeff")},uOpacity:{value:s}},vertexShader:`
      varying vec2 vUv;
      varying vec3 vNormalView;
      varying vec3 vViewDir;
      void main() {
        vUv = uv;
        vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
        vNormalView = normalize(normalMatrix * normal);
        vViewDir = normalize(-mvPos.xyz);
        gl_Position = projectionMatrix * mvPos;
      }
    `,fragmentShader:`
      uniform vec3 uColor;
      uniform float uOpacity;
      varying vec2 vUv;
      varying vec3 vNormalView;
      varying vec3 vViewDir;
      void main() {
        // vUv.y = 1.0 at lens apex, 0.0 at far open mouth of Three.js ConeGeometry
        float along = 1.0 - vUv.y;
        float startFade = smoothstep(0.0, 0.14, along);
        float endFade = pow(clamp(1.0 - along, 0.0, 1.0), 2.5);
        // Edge-softening Fresnel: fades cleanly to 0.0 at silhouette edges -> zero hard polygon lines!
        float ndotv = abs(dot(normalize(vNormalView), normalize(vViewDir)));
        float softEdge = pow(ndotv, 2.8);
        float alpha = startFade * endFade * softEdge * uOpacity;
        if (alpha < 0.002) discard;
        gl_FragColor = vec4(uColor, alpha);
      }
    `})}function Md(s){return s.includes("red_lights")||s.includes("r_light_int")||s.includes("r_turn")||s.includes("red_glass")||s.includes("taillight")||s.includes("brake_light")}function yd(s){return s.includes("white_lights")||s.includes("f_light")||s.includes("headlight")||s.includes("lighta_material")}function eM(s,e){const t=`${s} ${e}`.toLowerCase();return t.includes("light")||t.includes("red_glass")?!1:t.includes("wind")||t.includes("window")||s==="glass"||s.includes("glass_surr")}function tM(s,e=8){if(!s)return s;const t=(s.name||"").toLowerCase();if(["map","normalMap","roughnessMap","metalnessMap","aoMap","emissiveMap"].forEach(c=>{s[c]&&(s[c].anisotropy=Math.min(e,16),s[c].needsUpdate=!0)}),!s.isMeshStandardMaterial&&!s.isMeshPhysicalMaterial)return s;const n=t.includes("body")||t.includes("paint")||t.includes("carpaint")||t.includes("kit2_paint")||t.includes("hood"),i=(t.includes("glass")||t.includes("window")||t.includes("wind"))&&!t.includes("light"),r=t.includes("chrome")||t.includes("rim")||t.includes("caliper")||t.includes("disc")||t.includes("metal"),a=t.includes("tire")||t.includes("tyre")||t.includes("rubber"),o=t.includes("carbon")||t.includes("grille");let l=s;return(n||i)&&!s.isMeshPhysicalMaterial&&(l=new An,lt.prototype.copy.call(l,s),l.name=s.name),l.envMapIntensity=Math.max(l.envMapIntensity||1,1.55),n?(l.roughness=Math.min(l.roughness,.19),l.metalness=Math.max(l.metalness,.42),l.envMapIntensity=2.35,l.isMeshPhysicalMaterial&&(l.clearcoat=1,l.clearcoatRoughness=.045,l.reflectivity=1)):i?(l.roughness=.05,l.metalness=Math.max(l.metalness,.15),l.envMapIntensity=2.4,l.isMeshPhysicalMaterial&&(l.clearcoat=1,l.clearcoatRoughness=.02)):r?(l.roughness=Math.min(l.roughness,.18),l.metalness=Math.max(l.metalness,.86),l.envMapIntensity=2.45):o?(l.roughness=Math.min(l.roughness,.3),l.metalness=Math.max(l.metalness,.35),l.envMapIntensity=1.85):a&&(l.roughness=.88,l.metalness=.04,l.envMapIntensity=.72),yd(t)?(l.emissive=new Ee("#eef6ff"),l.emissiveIntensity=Math.max(l.emissiveIntensity||0,3)):Md(t)&&(l.emissive=new Ee("#ff221a"),l.emissiveIntensity=Math.max(l.emissiveIntensity||0,2.9)),l.needsUpdate=!0,l}function nM(s,e,t=8){s.updateMatrixWorld(!0);const n=new Map,i=g=>g&&(n.has(g)||n.set(g,tM(g,t)),n.get(g));s.traverse(g=>{if(!g.isMesh)return;const x=(g.name||"").toLowerCase(),m=(g.material?.name||"").toLowerCase();if(x.includes("shadow_plane")||x.includes("ground_ao")||m.includes("ground_ao")||m.includes("shadowplane")){g.visible=!1;return}g.castShadow=!1,g.receiveShadow=!0,Array.isArray(g.material)?g.material=g.material.map(i):g.material=i(g.material)});const r=new ii().setFromObject(s),a=new I,o=new I;r.getSize(a),r.getCenter(o);const l=Math.max(a.z,1e-4),c=e.targetLength/l,h=new nt;h.name=`car_template_${e.id}`,s.scale.multiplyScalar(c),s.position.set(-o.x*c,-r.min.y*c,-o.z*c),h.add(s);const d=Math.max(2.6,Math.min(3.55,a.x*c)),f=Math.max(1.45,Math.min(2.05,a.y*c)),p=e.targetLength;return{spec:e,visualTemplate:h,dimensions:{width:d,height:f,length:p}}}function iM(s,e={}){const{spec:t,visualTemplate:n,dimensions:i}=s,{isParked:r=!1,showcaseIndex:a=-1}=e,o=new nt;o.name=`car_${t.id}_${r?"driveable":"cruise"}`;const l=new nt,c=n.clone(!0);l.add(c),o.add(l);const h=new nt;h.position.set(t.driverSeat[0],t.driverSeat[1],t.driverSeat[2]),l.add(h);const d=new nt;d.position.set(t.cockpit.eyePos[0],t.cockpit.eyePos[1],t.cockpit.eyePos[2]),l.add(d);const f=[],p=[],g=[],x=[],m=t.cockpit.staticWheelKeywords||[];if(r){const X=new Map;c.traverse(k=>{if(!k.isMesh||!k.material)return;const $=(k.name||"").toLowerCase(),Z=(Array.isArray(k.material)?k.material[0]?.name:k.material?.name||"").toLowerCase();m.length>0&&m.some(_e=>$.includes(_e)||Z.includes(_e))&&x.push({mesh:k,origVisible:k.visible});const se=_e=>{const Ne=(_e.name||"").toLowerCase(),K=Md(Ne),ie=yd(Ne),ne=eM(Ne,$);if((K||ie||ne)&&(_e.isMeshStandardMaterial||_e.isMeshPhysicalMaterial)){if(!X.has(_e)){const he=_e.clone();X.set(_e,he),K&&f.push(he),ie&&p.push(he)}return ne&&g.push({mesh:k,origVisible:k.visible}),X.get(_e)}return _e};Array.isArray(k.material)?k.material=k.material.map(se):k.material=se(k.material)})}const u=new de(new wn(i.width*1.18,i.length*1.1),new At({map:Zx(),transparent:!0,depthWrite:!1,opacity:.94}));u.rotation.x=-Math.PI/2,u.position.y=.016,o.add(u);const _=new At({colorWrite:!1,depthWrite:!1}),M=new de(new De(i.width*.84,i.height*.42,i.length*.88),_);M.position.y=i.height*.34,M.castShadow=!0;const v=new de(new De(i.width*.64,i.height*.38,i.length*.42),_);v.position.set(0,i.height*.72,-i.length*.05),v.castShadow=!0,o.add(M,v);const A=Qx(r?.14:.2),P=new Dr(1.45,9.2,24,1,!0);P.translate(0,-4.6,0),P.rotateX(-Math.PI/2);const C=new Zh({map:Jx(),color:new Ee("#eef7ff"),transparent:!0,opacity:r?.58:.78,blending:Bi,depthWrite:!1}),D=[],b=[];t.headlightMounts.forEach(([X,k,$])=>{const Z=new de(P,A);Z.position.set(X,k,$),Z.rotation.x=.04,l.add(Z),D.push(Z);const se=new Mp(C);se.position.set(X,k,$+.14),se.scale.set(1.55,.92,1),l.add(se),b.push(se)});const y=[],R=new Dr(.14,.92,7);R.rotateX(-Math.PI/2);const w=new Dr(.072,.58,6);w.rotateX(-Math.PI/2);const U=new At({color:new Ee("#ff7b1c").multiplyScalar(3),toneMapped:!1,transparent:!0,opacity:.94,blending:Bi,depthWrite:!1}),N=new At({color:new Ee("#70d4ff").multiplyScalar(3.4),toneMapped:!1,transparent:!0,opacity:.96,blending:Bi,depthWrite:!1});t.exhaustOffsets.forEach(([X,k,$])=>{const Z=new nt,se=new de(R,U);se.position.z=-.42;const _e=new de(w,N);_e.position.z=-.28,Z.add(se,_e),Z.position.set(X,k,$),Z.visible=!1,l.add(Z),y.push(Z)});let z=null,G=null;if(r){const X=i.width+.62,k=i.length+.72,$=new wn(X,.09),Z=new wn(.09,k);G=new At({color:new Ee(t.accentColor).multiplyScalar(1.35),toneMapped:!1,transparent:!0,opacity:.42,depthWrite:!1}),z=new nt;const se=new de($,G);se.rotation.x=-Math.PI/2,se.position.set(0,.019,k/2);const _e=se.clone();_e.position.z=-k/2;const Ne=new de(Z,G);Ne.rotation.x=-Math.PI/2,Ne.position.set(-X/2,.019,0);const K=Ne.clone();K.position.x=X/2,z.add(se,_e,Ne,K),o.add(z)}return{id:t.id,spec:t,root:o,bodyPivot:l,driverSeatMount:h,fpCameraMount:d,brakeMaterials:f,headMaterials:p,windshieldMeshes:g,staticWheelMeshes:x,volumetricCones:D,fresnelBeamMat:A,flareMat:C,headFlares:b,flames:y,padRingGroup:z,padRingMat:G,dimensions:i,isParked:r,showcaseIndex:a,revTimer:0,revDuration:t.id==="aventador"?4.5:4.3,shiftFlameTimer:0}}function Ka(s,e){s&&(s.windshieldMeshes&&s.windshieldMeshes.forEach(t=>{t.mesh.visible=e?!1:t.origVisible}),s.staticWheelMeshes&&s.staticWheelMeshes.forEach(t=>{t.mesh.visible=e?!1:t.origVisible}))}function sM(s){const e=new nt;e.visible=!1,s.add(e);const t=new ks("#eef6ff",0,88,.56,.9,1.5),n=new It;e.add(t,n),t.target=n;const i=new ks("#eef6ff",0,88,.56,.9,1.5),r=new It;e.add(i,r),i.target=r;const a=new ks("#dcecff",0,32,.95,1,1.6),o=new It;e.add(a,o),a.target=o;const l=new Js("#ff2018",0,15,1.6);e.add(l);const c=new Js("#dbe8ff",0,11,1.8);e.add(c);function h(d,f,p,g=!1){if(!d){e.visible=!1,t.intensity=0,i.intensity=0,a.intensity=0,l.intensity=0,c.intensity=0;return}e.visible=!0;const x=f==="night",m=d.instance.spec.headlightMounts,u=d.instance.dimensions.length;e.position.copy(d.pos),e.rotation.y=d.rotY+d.driftSlip*.36;const _=p?x?135:75:x?78:42,M=p?112:76,v=p?.64:.54;if(t.position.set(m[0][0],m[0][1]+.08,m[0][2]),n.position.set(m[0][0]*1.15,-.45,m[0][2]+(p?36:24)),t.intensity=_,t.distance=M,t.angle=v,i.position.set(m[1][0],m[1][1]+.08,m[1][2]),r.position.set(m[1][0]*1.15,-.45,m[1][2]+(p?36:24)),i.intensity=_,i.distance=M,i.angle=v,a.position.set(0,m[0][1]+.12,m[0][2]-.15),o.position.set(0,-1.2,m[0][2]+9.5),a.intensity=p?x?58:34:x?36:20,l.position.set(0,.78,-u*.5-.55),l.intensity=d.braking?x?26:14:x?7:2.6,c.position.set(0,3.2,.8),c.intensity=g?0:x?1.8:1.1,d.instance.fresnelBeamMat&&(d.instance.fresnelBeamMat.uniforms.uOpacity.value=g?.06:p?x?.28:.15:x?.17:.09),d.instance.volumetricCones){const A=p?1.35:1;d.instance.volumetricCones.forEach(P=>{P.scale.set(p?1.18:1,p?1.18:1,A)})}d.instance.flareMat&&(d.instance.flareMat.opacity=g?0:p?x?.95:.72:x?.78:.52)}return{group:e,syncToCar:h}}async function rM(s=null,e=8){const t=new gx;let n=0;const i=Oa.length,r=await Promise.allSettled(Oa.map(o=>new Promise((l,c)=>{t.load(o.url,h=>{n+=1,typeof s=="function"&&s(n,i,o.name),l(nM(h.scene,o,e))},void 0,h=>c(new Error(`Failed to load ${o.name}: ${h?.message||h}`)))}))),a={};return r.forEach((o,l)=>{const c=Oa[l];o.status==="fulfilled"?a[c.id]=o.value:console.warn(o.reason)}),a}function aM(s){const e=new nt,t=new lt({color:s,roughness:.3,metalness:.5}),n=new lt({color:"#1f2b3a",roughness:.14,metalness:.72}),i=new lt({color:"#16181d",roughness:.88}),r=new de(new De(2.8,.88,6.2),t);r.position.y=.72;const a=new de(new De(2.3,.72,2.8),n);a.position.set(0,1.44,-.2),[[-1.25,1.9],[1.25,1.9],[-1.25,-1.9],[1.25,-1.9]].forEach(([h,d])=>{const f=new de(new De(.38,.82,.82),i);f.position.set(h,.41,d),e.add(f)}),e.add(r,a);const o=new nt;o.add(e);const l=new nt;l.position.set(.55,.35,-.15),o.add(l);const c=new nt;return c.add(o),{root:c,bodyPivot:o,driverSeatMount:l,brakeMaterials:[],flames:[],beamMat:null,padRingGroup:null,padRingMat:null,dimensions:{width:2.9,height:1.8,length:6.3},revTimer:0,revDuration:4.3,shiftFlameTimer:0}}function Sd(){const s=new nt,e=new de(new De(.14,.2,.14),new lt({color:"#e6dfd4",roughness:.7})),t=new de(new De(.15,.08,.15),new lt({color:"#8f5f3c",roughness:.85})),n=new de(new De(.16,.04,.16),new lt({color:"#2a2624",roughness:.6}));return n.position.y=.11,s.add(e,t,n),s}function oM(){const s=new nt,e=new de(new De(.12,.22,.12),new lt({color:"#2ea8d9",roughness:.25,metalness:.55})),t=new de(new De(.126,.06,.126),new lt({color:"#f2f6fa",roughness:.35})),n=new de(new De(.11,.03,.11),new lt({color:"#bfc6d0",roughness:.2,metalness:.8}));return n.position.y=.12,s.add(e,t,n),s}function lM(s,e){s.traverse(t=>{t.userData.interactId=e})}function cM(s,e){s.traverse(t=>{t.userData.carShowcaseId=e})}function Er(s,e,t){let n=e-s;for(;n>Math.PI;)n-=Math.PI*2;for(;n<-Math.PI;)n+=Math.PI*2;return s+n*t}function uM(s,e={}){const t=new nt;s.add(t);const i=[{id:"mina",name:"Mina",role:"Block Cafe Barista",behavior:"chatterA",pos:new I(-12,0,-13),rotY:.85,hasCup:!0,palette:{skin:"#e8bc9d",hair:"#4a3224",hairHi:"#6b4a36",eye:"#2e4036",jacket:"#3d342f",jacketTrim:"#9e744e",shirt:"#ede8df",pants:"#242730"},lines:["Welcome to Block Cafe! Step up to the espresso counter right beside me and press E for a hot cup.","You and your partner really own the center plaza. Half my regulars thought it was a photo shoot.","Switch the city to Night if you want to see the wet plaza tiles light up like mirrors."]},{id:"devon",name:"Devon",role:"Street Photographer",behavior:"chatterB",pos:new I(-11.2,0,-13.8),rotY:-2.25,palette:{skin:"#dfad8c",hair:"#231f28",hairHi:"#3d3647",eye:"#352b4a",jacket:"#37616b",jacketTrim:"#528794",shirt:"#e0e2e6",pants:"#232730"},lines:["That rain left the whole boulevard glossy. Best reflections in District 02.","Head down to Fountain Park on the southwest block. Someone left a boombox playing chill beats there!","You can sit on any empty wooden bench across the city to take in the skyline."]},{id:"toby",name:"Toby",role:"Plaza Regular",behavior:"sitter",pos:new I(5.35,0,-1.6),rotY:-Math.PI/2,palette:{skin:"#e6b898",hair:"#2a201a",hairHi:"#4a382e",eye:"#2a3342",jacket:"#a68238",jacketTrim:"#c7a052",shirt:"#e8e4dc",pants:"#2b3240"},lines:["Best bench in Central Plaza. Feel free to take the empty bench across from me anytime!","Try hitting the crosswalk signal button by the street corners to flip the traffic lights.","I love listening to the evening cars hum down North and South Avenue."]},{id:"sora",name:"Sora",role:"West Walk Commuter",behavior:"walker",waypoints:[new I(-11.2,0,-9.5),new I(-11.2,0,10.5),new I(-11.2,0,-9.5)],speed:1.35,progress:.2,phaseOffset:0,palette:{skin:"#e6ba9a",hair:"#2c221c",hairHi:"#45362c",eye:"#243548",jacket:"#4d6b57",jacketTrim:"#72947d",shirt:"#e2dfd8",pants:"#272c36"},lines:["Heading down to Voxel Books and Fountain Park before dusk turns to midnight!","Hold Shift to sprint across the boulevards. The district goes way further out now.","Grass in the park feels way softer underfoot than the plaza stone tiles."]},{id:"marcus",name:"Marcus",role:"Night-Shift Engineer",behavior:"walker",waypoints:[new I(11.4,0,11),new I(11.4,0,-11),new I(11.4,0,11)],speed:1.4,progress:.35,phaseOffset:1.9,palette:{skin:"#c48f6e",hair:"#18181c",hairHi:"#2f3038",eye:"#1e242e",jacket:"#314461",jacketTrim:"#4c678f",shirt:"#d8dde6",pants:"#21242b"},lines:["Just wired up the retro arcade cabinet outside Metro 02 Tower. Give it a play!","The invisible district barrier sits way out past the outer avenues, keeping the megacity skyline intact.","Good jacket weather out here tonight."]},{id:"hana",name:"Hana",role:"Plaza Stroller",behavior:"walker",waypoints:[new I(-4.2,0,-4.4),new I(4,0,-4.4),new I(4,0,4.4),new I(-4.2,0,4.4),new I(-4.2,0,-4.4)],speed:1.15,progress:.12,phaseOffset:3.1,palette:{skin:"#eac2a4",hair:"#3b2820",hairHi:"#5c4034",eye:"#23362e",jacket:"#8c3b3b",jacketTrim:"#b55656",shirt:"#d9d8d4",pants:"#252830"},lines:["Doing my evening lap around Central Plaza. Every block has something cool to interact with!","Grab a cold soda from 24H Mart or hot coffee at Block Cafe so you can walk around holding a drink.","Click your partner or use the top bar anytime to switch between Cobalt and Violet."]},{id:"leo",name:"Leo",role:"South Avenue Walker",behavior:"walker",waypoints:[new I(-10.5,0,11.4),new I(10.5,0,11.4),new I(-10.5,0,11.4)],speed:1.32,progress:.58,phaseOffset:4.5,palette:{skin:"#d8a684",hair:"#1d1c22",hairHi:"#34323d",eye:"#2b241f",jacket:"#9a7a56",jacketTrim:"#b8966e",shirt:"#2b2e38",pants:"#1f232c"},lines:["Hey! Are you two shooting a music video in the plaza or just exploring the city?","South Gate Promenade opens right onto the outer ring boulevard if you keep walking south.","24H Mart on the southeast corner has the coldest voxel soda in town."]},{id:"kira",name:"Kira",role:"Fountain Park Browser",behavior:"idle",pos:new I(-19.2,0,12.6),rotY:.35,palette:{skin:"#e8c2a6",hair:"#282538",hairHi:"#484366",eye:"#3d335c",jacket:"#57466b",jacketTrim:"#7e6999",shirt:"#ebe7e0",pants:"#23242c"},lines:["Voxel Books always keeps its warm lanterns glowing well past dusk.","Right behind this shop is Fountain Park. Toss a coin in the fountain for good luck!","It feels peaceful standing on this corner while the skyline stretches to the horizon."]},{id:"arlo",name:"Arlo",role:"24H Mart Visitor",behavior:"idle",pos:new I(14.5,0,12.6),rotY:-.45,palette:{skin:"#d49d7a",hair:"#241e18",hairHi:"#3d3228",eye:"#212c38",jacket:"#395e52",jacketTrim:"#578c7b",shirt:"#e6e3dc",pants:"#22262e"},lines:["Go ahead and use the blue vending machine right next to me! Press E for a chilled soda.","East Courtyard Garden is just north of here if you want a quiet bench under the trees.","Nice outfit by the way. Matches the evening lights out here."]},{id:"kai",name:"Kai",role:"Fountain Park Beatmaker",behavior:"idle",pos:new I(-13.4,0,13.6),rotY:.72,palette:{skin:"#dca886",hair:"#1c202a",hairHi:"#343c4f",eye:"#2c425c",jacket:"#7d4b3a",jacketTrim:"#b0715b",shirt:"#e8e4da",pants:"#242730"},lines:["Brought my boombox out to Fountain Park! Press E on the speaker to toggle the lo-fi beat.","Notice how the music fades gently as you walk away down the street.","Grab a bench by the water and chill for a minute."]},{id:"nina",name:"Nina",role:"Arcade Challenger",behavior:"idle",pos:new I(14,0,-13),rotY:-.65,palette:{skin:"#e8c0a2",hair:"#382236",hairHi:"#5e3b5b",eye:"#422c4a",jacket:"#404f78",jacketTrim:"#667db8",shirt:"#f0ece6",pants:"#20242e"},lines:["Trying to beat the high score on the Metro 02 street arcade cabinet!","Step up to the arcade machine and press E if you want to hear the retro 8-bit synth.","North Gallery is just west of here if you are exploring the whole block."]},{id:"owen",name:"Owen",role:"Midtown Avenue Stroller",behavior:"walker",waypoints:[new I(38,0,-16),new I(38,0,16),new I(38,0,-16)],speed:1.24,progress:.25,phaseOffset:2.4,palette:{skin:"#cf9b7c",hair:"#26221e",hairHi:"#423b34",eye:"#26303b",jacket:"#575c46",jacketTrim:"#7e8566",shirt:"#e2dfd7",pants:"#24272e"},lines:["East Courtyard Garden is my favorite hidden spot in Block District 02.","Walk all the way out to the outer avenue if you want to see how huge the skyline really is.","Nice evening for a walk around town!"]}].map(_=>{const M=rx(_.palette),v=Hl(M,{extrudeOverlay:!0,bumpScale:.012,envMapIntensity:.78});if(lM(v.root,_.id),_.pos&&v.root.position.copy(_.pos),typeof _.rotY=="number"&&(v.root.rotation.y=_.rotY),_.hasCup){const A=Sd();A.position.set(0,-.36,.14),v.rightElbow.add(A)}return _.behavior==="sitter"&&(v.pelvis.position.y=.56,v.leftLeg.rotation.x=-1.42,v.leftKnee.rotation.x=1.38,v.rightLeg.rotation.x=-1.36,v.rightKnee.rotation.x=1.28,v.leftArm.rotation.set(-.35,0,-.18),v.leftElbow.rotation.x=-.55,v.rightArm.rotation.set(-.28,0,.18),v.rightElbow.rotation.x=-.48),t.add(v.root),{..._,rig:v,baseRotY:_.rotY||0,lineIndex:0}}),r=(_,M={})=>{const v=e[_];if(v)return iM(v,M);const A=jo[_];return aM(A?.accentColor||"#3b5169")},o=[{id:"showcase-aventador",carId:"aventador",pos:new I(-5.4,0,-17.4),rotY:.24},{id:"showcase-supra2024",carId:"supra-2024",pos:new I(5.4,0,-17.4),rotY:-.24},{id:"showcase-audir8",carId:"audi-r8",pos:new I(-5.4,0,17.4),rotY:Math.PI-.24},{id:"showcase-supra2025",carId:"supra-2025",pos:new I(5.4,0,17.4),rotY:Math.PI+.24}].map((_,M)=>{const v=jo[_.carId],A=r(_.carId,{isParked:!0,showcaseIndex:M});return A.root.position.copy(_.pos),A.root.rotation.y=_.rotY,cM(A.root,_.id),t.add(A.root),{id:_.id,carId:_.carId,name:v.name,shortName:v.shortName,engineSpec:v.engineSpec,drivingSpec:v.driving,label:`Drive ${v.shortName}`,pos:_.pos.clone(),rotY:_.rotY,spawnPos:_.pos.clone(),spawnRotY:_.rotY,radius:5.4,instance:A,isDriven:!1,speed:0,steerAngle:0,driftSlip:0,pitch:0,roll:0,gear:1,rpmNorm:.14,braking:!1}}),c=[{carId:"audi-r8",mode:"gridX",offsetBlock:-.5,laneOff:3.8,t:-28,speed:14.5,dir:1},{carId:"supra-2025",mode:"gridX",offsetBlock:.5,laneOff:-3.8,t:32,speed:14,dir:-1},{carId:"aventador",mode:"gridZ",offsetBlock:-.5,laneOff:3.8,t:-38,speed:15.2,dir:1},{carId:"supra-2024",mode:"gridZ",offsetBlock:.5,laneOff:-3.8,t:42,speed:13.8,dir:-1}].map(_=>{const M=r(_.carId,{isParked:!1});return t.add(M.root),{..._,instance:M,mesh:M.root,vx:0,vz:0}});function h(_){const M=o.find(v=>v.id===_);return M?(M.instance.revTimer=M.instance.revDuration,M):null}function d(_,M=.18){const v=o.find(A=>A.id===_);v&&(v.instance.shiftFlameTimer=Math.max(v.instance.shiftFlameTimer||0,M))}function f(_){o.forEach(M=>{const v=M.id===_;M.isDriven=v,M.instance.padRingGroup&&(M.instance.padRingGroup.visible=!v&&M.pos.distanceTo(M.spawnPos)<2.2)})}function p(){o.forEach(_=>{!_.isDriven&&Math.hypot(_.pos.x,_.pos.z)<10.5&&(_.pos.copy(_.spawnPos),_.rotY=_.spawnRotY,_.speed=0,_.instance.root.position.copy(_.pos),_.instance.root.rotation.y=_.rotY,_.instance.padRingGroup&&(_.instance.padRingGroup.visible=!0))})}function g(_,M,v,A=null){let P=_,C=M,D=!1;for(let b=0;b<o.length;b++){const y=o[b];if(y.id===A)continue;const R=P-y.pos.x,w=C-y.pos.z,U=Math.cos(-y.rotY),N=Math.sin(-y.rotY),z=R*U+w*N,G=-R*N+w*U,X=y.instance.dimensions.width*.48+v,k=y.instance.dimensions.length*.48+v;if(Math.abs(z)<X&&Math.abs(G)<k){D=!0;const $=X-Math.abs(z),Z=k-Math.abs(G);let se=z,_e=G;$<Z?se=z>=0?X:-X:_e=G>=0?k:-k;const Ne=Math.cos(y.rotY),K=Math.sin(y.rotY);P=y.pos.x+se*Ne+_e*K,C=y.pos.z-se*K+_e*Ne}}return{x:P,z:C,hit:D}}function x(_){const M=_==="night";o.forEach(v=>{v.instance.fresnelBeamMat&&(v.instance.fresnelBeamMat.uniforms.uOpacity.value=M?.18:.08),v.instance.flareMat&&(v.instance.flareMat.opacity=M?.76:.48),v.instance.padRingMat&&(v.instance.padRingMat.opacity=M?.68:.36),v.instance.headMaterials&&v.instance.headMaterials.forEach(A=>{A.emissiveIntensity=M?4.2:2.6})}),c.forEach(v=>{v.instance.fresnelBeamMat&&(v.instance.fresnelBeamMat.uniforms.uOpacity.value=M?.22:.11),v.instance.flareMat&&(v.instance.flareMat.opacity=M?.85:.56)})}function m(_,M,v,A,P,C){const D=_.waypoints,b=D.length-1,y=D.reduce(($,Z,se)=>se===0?0:$+Z.distanceTo(D[se-1]),0);if(P&&C){const $=Math.atan2(C.x-_.rig.root.position.x,C.z-_.rig.root.position.z);_.rig.root.rotation.y=Er(_.rig.root.rotation.y,$,Math.min(1,M*8)),_.rig.pelvis.position.y=Ae.lerp(_.rig.pelvis.position.y,.75,M*8),_.rig.leftLeg.rotation.x=Ae.lerp(_.rig.leftLeg.rotation.x,0,M*8),_.rig.rightLeg.rotation.x=Ae.lerp(_.rig.rightLeg.rotation.x,0,M*8);const Z=Math.sin(v*4.2)*.22;_.rig.rightArm.rotation.set(-.42+Z,.16,.18),_.rig.rightElbow.rotation.x=-.68-Math.abs(Z)*.4,_.rig.leftArm.rotation.set(-.18-Z*.5,-.1,-.12),_.rig.leftElbow.rotation.x=-.35,_.rig.head.rotation.set(.04+Math.sin(v*3.8)*.07,0,0);return}const R=o.find($=>$.isDriven);if(R){const $=_.rig.root.position.x-R.pos.x,Z=_.rig.root.position.z-R.pos.z,se=Math.hypot($,Z);if(se<4.8){const _e=se>.05?$/se:1,Ne=se>.05?Z/se:0;_.rig.root.position.x+=_e*M*6.5,_.rig.root.position.z+=Ne*M*6.5,_.rig.root.rotation.y=Er(_.rig.root.rotation.y,Math.atan2(-$,-Z),Math.min(1,M*8));return}}A&&(_.progress=(_.progress+M*_.speed/Math.max(.1,y))%1);let w=_.progress*y,U=D[0],N=D[1];for(let $=0;$<b;$++){const Z=D[$].distanceTo(D[$+1]);if(w<=Z||$===b-1){U=D[$],N=D[$+1];const se=Z>0?w/Z:0;_.rig.root.position.lerpVectors(U,N,se);break}w-=Z}const z=Math.atan2(N.x-U.x,N.z-U.z);_.rig.root.rotation.y=Er(_.rig.root.rotation.y,z,Math.min(1,M*8));const G=v*_.speed*4.4+_.phaseOffset,X=A?Math.sin(G):.3,k=A?Math.abs(Math.cos(G))*.035:0;_.rig.pelvis.position.y=.75+k,_.rig.leftLeg.rotation.x=X*.58,_.rig.leftKnee.rotation.x=Math.max(0,-X*.38),_.rig.rightLeg.rotation.x=-X*.58,_.rig.rightKnee.rotation.x=Math.max(0,X*.38),_.rig.leftArm.rotation.set(-X*.46,0,-.06),_.rig.leftElbow.rotation.x=-.18-Math.max(0,X*.25),_.rig.rightArm.rotation.set(X*.46,0,.06),_.rig.rightElbow.rotation.x=-.18-Math.max(0,-X*.25),_.rig.head.rotation.set(.04,A?Math.sin(v*.7+_.phaseOffset)*.22:0,0)}function u(_,M,v,A=null,P=null){const C=v?M:1.2;i.forEach((w,U)=>{const N=A===w.id;if(w.behavior==="walker"){m(w,_,M,v,N,P);return}if(N&&P&&w.behavior!=="sitter"){const z=Math.atan2(P.x-w.rig.root.position.x,P.z-w.rig.root.position.z);w.rig.root.rotation.y=Er(w.rig.root.rotation.y,z,Math.min(1,_*8))}else w.behavior!=="sitter"&&(w.rig.root.rotation.y=Er(w.rig.root.rotation.y,w.baseRotY,Math.min(1,_*4)));if(w.behavior==="chatterA"){const z=Math.sin(C*2.2);w.rig.head.rotation.set(.08+Math.sin(C*3.1)*.09,Math.sin(C*.9)*.14,.04),w.rig.rightArm.rotation.set(-.72+Math.sin(C*1.6)*.08,.18,.15),w.rig.rightElbow.rotation.x=-.82,w.rig.leftArm.rotation.set(-.22+Math.max(0,z)*.34,-.12,-.16),w.rig.leftElbow.rotation.x=-.45-Math.max(0,z)*.35,w.rig.torso.rotation.y=Math.sin(C*.8)*.06}else if(w.behavior==="chatterB"){const z=Math.sin(C*2.2),G=Math.sin(C*1.4+1.1);w.rig.head.rotation.set(.05+Math.cos(C*2.6)*.08,-Math.sin(C*.85)*.16,-.04),w.rig.rightArm.rotation.set(-.48+Math.max(0,-z)*.42,.2,.22),w.rig.rightElbow.rotation.x=-.78-Math.max(0,-z)*.38,w.rig.leftArm.rotation.set(-.32+Math.max(0,G)*.26,-.18,-.18),w.rig.leftElbow.rotation.x=-.62,w.rig.torso.rotation.y=-Math.sin(C*.9)*.07}else if(w.behavior==="sitter"){let z=Math.sin(C*.55)*.42;if(N&&P){const G=Math.atan2(P.x-w.rig.root.position.x,P.z-w.rig.root.position.z);z=Ae.clamp(G-w.baseRotY,-.95,.95)}w.rig.head.rotation.set(.05+(N?Math.sin(C*4)*.07:0),z,Math.sin(C*.4)*.05),w.rig.torso.rotation.x=-.08+Math.sin(C*1.2)*.02,w.rig.rightKnee.rotation.x=1.28+Math.sin(C*1.9)*.08}else{const z=Math.sin(C*1.6+U);w.rig.head.rotation.set(.04+(N?Math.sin(C*4.2)*.08:0),N?0:z*.28,0),w.rig.rightArm.rotation.set(N?-.45+Math.sin(C*4)*.18:-.16,.08,.14),w.rig.rightElbow.rotation.x=N?-.75:-.35,w.rig.leftArm.rotation.set(.1,-.05,-.14),w.rig.leftElbow.rotation.x=-.25}}),o.forEach((w,U)=>{const N=w.instance;N.root.position.copy(w.pos),N.root.rotation.y=w.rotY+(w.isDriven?w.driftSlip*.36:0);const z=w.isDriven&&w.braking?8.2:2.9;for(let G=0;G<N.brakeMaterials.length;G++)N.brakeMaterials[G].emissiveIntensity=z;if(w.isDriven){const G=v?Math.sin(M*28+U)*Math.min(.012,Math.abs(w.speed)*4e-4):0;N.bodyPivot.rotation.x=Ae.lerp(N.bodyPivot.rotation.x,w.pitch,Math.min(1,_*9)),N.bodyPivot.rotation.z=Ae.lerp(N.bodyPivot.rotation.z,w.roll,Math.min(1,_*9)),N.bodyPivot.position.y=Math.abs(G),N.shiftFlameTimer>0&&(N.shiftFlameTimer=Math.max(0,N.shiftFlameTimer-_));const X=N.shiftFlameTimer>0;N.flames.forEach((k,$)=>{if(k.visible=X,X){const Z=.78+Math.abs(Math.sin(M*105+$*2.1))*.65;k.scale.set(.95+Z*.2,.95+Z*.2,.85+Z*.55)}})}else if(N.revTimer>0){N.revTimer=Math.max(0,N.revTimer-_);const G=N.revDuration-N.revTimer,X=jo[w.carId],k=Math.exp(-Math.pow((G-.56)/.18,2)),$=Math.exp(-Math.pow((G-1.95)/.34,2)),Z=Math.min(1,k*.85+$*1.1),se=v?Math.sin(M*58+U)*.005*Z:0;N.bodyPivot.rotation.x=Ae.lerp(N.bodyPivot.rotation.x,0,Math.min(1,_*8)),N.bodyPivot.rotation.z=Z*.022+se,N.bodyPivot.position.y=v?Math.abs(Math.sin(M*42+U))*.009*Z:0;const Ne=(X?.flameTimings||[]).some(([K,ie])=>G>=K&&G<=ie);N.flames.forEach((K,ie)=>{if(K.visible=Ne,Ne){const ne=.72+Math.abs(Math.sin(M*95+ie*2.1))*.65;K.scale.set(.9+ne*.2,.9+ne*.2,.8+ne*.55)}})}else{N.bodyPivot.rotation.x=Ae.lerp(N.bodyPivot.rotation.x,w.pitch||0,Math.min(1,_*8)),N.bodyPivot.rotation.z=Ae.lerp(N.bodyPivot.rotation.z,w.roll||0,Math.min(1,_*8)),N.bodyPivot.position.y=v?Math.sin(M*24+U*1.7)*.0024:0,N.shiftFlameTimer>0&&(N.shiftFlameTimer=Math.max(0,N.shiftFlameTimer-_));const G=N.shiftFlameTimer>0;N.flames.forEach((X,k)=>{if(X.visible=G,G){const $=.78+Math.abs(Math.sin(M*105+k*2.1))*.65;X.scale.set(.95+$*.2,.95+$*.2,.85+$*.55)}})}});const D=P?P.x:0,b=P?P.z:0,y=Math.round(D/Wt),R=Math.round(b/Wt);c.forEach((w,U)=>{const N=v?Math.abs(Math.sin(M*14+U*1.4))*.008:0;if(w.mode==="gridX"){v&&(w.t+=_*w.speed*w.dir,w.t>130&&(w.t=-130),w.t<-130&&(w.t=130));const z=(R+w.offsetBlock)*Wt+w.laneOff;w.mesh.position.set(y*Wt+w.t,N,z),w.mesh.rotation.y=w.dir===1?Math.PI/2:-Math.PI/2,w.vx=v?w.speed*w.dir:0,w.vz=0}else if(w.mode==="gridZ"){v&&(w.t+=_*w.speed*w.dir,w.t>130&&(w.t=-130),w.t<-130&&(w.t=130));const z=(y+w.offsetBlock)*Wt+w.laneOff;w.mesh.position.set(z,N,R*Wt+w.t),w.mesh.rotation.y=w.dir===1?0:Math.PI,w.vx=0,w.vz=v?w.speed*w.dir:0}})}return{group:t,npcs:i,cars:c,parkedCars:o,triggerCarRev:h,triggerShiftFlame:d,setDrivenSlot:f,clearCenterPlazaCars:p,resolveCarObstacles:g,setMood:x,update:u}}const rh=["aventador","audi-r8","supra-2024","supra-2025"],wr={aventador:{idleRate:.44,cruiseBaseRate:.98,maxGain:.34,idleGain:.14,driveMinRate:.42,driveMaxRate:1.72},"audi-r8":{idleRate:.46,cruiseBaseRate:1,maxGain:.32,idleGain:.13,driveMinRate:.44,driveMaxRate:1.68},"supra-2024":{idleRate:.48,cruiseBaseRate:.96,maxGain:.3,idleGain:.13,driveMinRate:.45,driveMaxRate:1.56},"supra-2025":{idleRate:.5,cruiseBaseRate:1.04,maxGain:.31,idleGain:.13,driveMinRate:.47,driveMaxRate:1.62}};class hM{constructor(){this.ctx=null,this.masterGain=null,this.breezeFilter=null,this.carTireGain=null,this.boomboxGain=null,this.noiseBuffer=null,this.enabled=!1,this.userMuted=!1,this.lastHornTime=0,this.boomboxOn=!1,this.boomboxStep=0,this.boomboxTimer=0,this.voiceAudio=null,this.voiceCache=new Map,this.onVoiceStateChange=null,this.carAudioLoading=!1,this.carCruiseBuffers=new Map,this.carRevBuffers=new Map,this.carChannels=new Map,this.activeRevSource=null,this.revvingCarId=null,this.revEndTime=0,this.drivingCarId=null,this.driveChannel=null,this.driveScreechGain=null,this.driveScreechFilter=null,this.driveWindGain=null,this.driveWindFilter=null,this.driveDipUntil=0,this.cinematicBuffer=null,this.cinematicLoading=null,this.cinematicSource=null,this.cinematicGain=null,this.cinematicStartCtxTime=0,this.cinematicPlaying=!1}init(){if(this.ctx)return;const e=window.AudioContext||window.webkitAudioContext;if(!e)return;this.ctx=new e,this.masterGain=this.ctx.createGain(),this.masterGain.gain.value=1e-4,this.masterGain.connect(this.ctx.destination);const t=this.ctx.sampleRate*2;this.noiseBuffer=this.ctx.createBuffer(1,t,this.ctx.sampleRate);const n=this.noiseBuffer.getChannelData(0);let i=0;for(let p=0;p<t;p++){const g=Math.random()*2-1;n[p]=(i+.06*g)/1.06,i=n[p],n[p]*=2.8}const r=this.ctx.createBiquadFilter();r.type="lowpass",r.frequency.value=210;const a=this.ctx.createGain();a.gain.value=.036,r.connect(a),a.connect(this.masterGain),[73.42,110].forEach(p=>{const g=this.ctx.createOscillator();g.type="sine",g.frequency.value=p,g.connect(r),g.start()});const o=this.ctx.createBufferSource();o.buffer=this.noiseBuffer,o.loop=!0,this.breezeFilter=this.ctx.createBiquadFilter(),this.breezeFilter.type="lowpass",this.breezeFilter.frequency.value=340;const l=this.ctx.createGain();l.gain.value=.095,o.connect(this.breezeFilter),this.breezeFilter.connect(l),l.connect(this.masterGain),o.start();const c=this.ctx.createBufferSource();c.buffer=this.noiseBuffer,c.loop=!0;const h=this.ctx.createBiquadFilter();h.type="bandpass",h.frequency.value=540,h.Q.value=.9,this.carTireGain=this.ctx.createGain(),this.carTireGain.gain.value=1e-4,c.connect(h),h.connect(this.carTireGain),this.carTireGain.connect(this.masterGain),c.start();const d=this.ctx.createBufferSource();d.buffer=this.noiseBuffer,d.loop=!0,this.driveScreechFilter=this.ctx.createBiquadFilter(),this.driveScreechFilter.type="bandpass",this.driveScreechFilter.frequency.value=1380,this.driveScreechFilter.Q.value=6.2,this.driveScreechGain=this.ctx.createGain(),this.driveScreechGain.gain.value=1e-4,d.connect(this.driveScreechFilter),this.driveScreechFilter.connect(this.driveScreechGain),this.driveScreechGain.connect(this.masterGain),d.start();const f=this.ctx.createBufferSource();f.buffer=this.noiseBuffer,f.loop=!0,this.driveWindFilter=this.ctx.createBiquadFilter(),this.driveWindFilter.type="bandpass",this.driveWindFilter.frequency.value=680,this.driveWindFilter.Q.value=.65,this.driveWindGain=this.ctx.createGain(),this.driveWindGain.gain.value=1e-4,f.connect(this.driveWindFilter),this.driveWindFilter.connect(this.driveWindGain),this.driveWindGain.connect(this.masterGain),f.start(),this.boomboxGain=this.ctx.createGain(),this.boomboxGain.gain.value=1e-4,this.boomboxGain.connect(this.masterGain),this.cinematicGain=this.ctx.createGain(),this.cinematicGain.gain.value=.88,this.cinematicGain.connect(this.ctx.destination),this.preloadSportsCarAudio()}async preloadSportsCarAudio(){if(!this.ctx||this.carAudioLoading)return;this.carAudioLoading=!0;const e=async t=>{const n=await fetch(t);if(!n.ok)throw new Error(`HTTP ${n.status} for ${t}`);const i=await n.arrayBuffer();return await this.ctx.decodeAudioData(i)};await Promise.allSettled(rh.map(async t=>{try{const[n,i]=await Promise.all([e(`./cars/audio/${t}_cruise.wav`),e(`./cars/audio/${t}_rev.wav`)]);this.carCruiseBuffers.set(t,n),this.carRevBuffers.set(t,i),this.setupCarChannel(t,n),this.drivingCarId===t&&!this.driveChannel&&this.attachDrivingSource(t,n)}catch(n){console.warn(`Sports car audio skipped for ${t}:`,n)}}))}setupCarChannel(e,t){if(!this.ctx||this.carChannels.has(e))return;const n=this.ctx.createBufferSource();n.buffer=t,n.loop=!0,n.playbackRate.value=1;const i=this.ctx.createBiquadFilter();i.type="lowpass",i.frequency.value=1600,i.Q.value=.7;const r=typeof this.ctx.createStereoPanner=="function"?this.ctx.createStereoPanner():null,a=this.ctx.createGain();a.gain.value=1e-4,n.connect(i),r?(i.connect(r),r.connect(a)):i.connect(a),a.connect(this.masterGain),n.start(0,Math.random()*Math.max(.1,t.duration-.1)),this.carChannels.set(e,{source:n,filter:i,panner:r,gain:a})}attachDrivingSource(e,t){if(!this.ctx||!t)return;this.detachDrivingSource();const n=wr[e]||wr.aventador,i=this.ctx.createBufferSource();i.buffer=t,i.loop=!0,i.playbackRate.value=n.driveMinRate;const r=this.ctx.createBiquadFilter();r.type="lowpass",r.frequency.value=650,r.Q.value=.8;const a=this.ctx.createGain();a.gain.value=1e-4,i.connect(r),r.connect(a),a.connect(this.masterGain),i.start(0),this.driveChannel={source:i,filter:r,gain:a}}detachDrivingSource(){if(this.driveChannel){try{this.driveChannel.source.stop(),this.driveChannel.source.disconnect(),this.driveChannel.filter.disconnect(),this.driveChannel.gain.disconnect()}catch{}this.driveChannel=null}this.ctx&&this.driveScreechGain&&this.driveScreechGain.gain.setTargetAtTime(1e-4,this.ctx.currentTime,.08),this.ctx&&this.driveWindGain&&this.driveWindGain.gain.setTargetAtTime(1e-4,this.ctx.currentTime,.1)}startDrivingAudio(e){if(this.drivingCarId=e,this.stopCarRev(),!this.enabled||(this.init(),!this.ctx))return;this.ctx.state==="suspended"&&this.ctx.resume();const t=this.carCruiseBuffers.get(e);t&&this.attachDrivingSource(e,t),this.playEngineStartBark(e)}stopDrivingAudio(){this.drivingCarId=null,this.detachDrivingSource()}playEngineStartBark(e){if(!this.enabled||!this.ctx)return;const t=this.ctx.currentTime,n=this.carRevBuffers.get(e);if(n){const i=this.ctx.createBufferSource();i.buffer=n;const r=this.ctx.createGain();r.gain.setValueAtTime(.001,t),r.gain.linearRampToValueAtTime(.55,t+.08),r.gain.setValueAtTime(.55,t+.45),r.gain.exponentialRampToValueAtTime(.001,t+.74),i.connect(r),r.connect(this.masterGain),i.start(t,.16,.76)}}updateDrivingAudio(e,t,n,i,r,a,o){if(!this.enabled||!this.ctx||!this.drivingCarId)return;const l=this.ctx.currentTime;if(!this.driveChannel){const m=this.carCruiseBuffers.get(e);if(m)this.attachDrivingSource(e,m);else return}if(!o){this.driveChannel.gain.gain.setTargetAtTime(1e-4,l,.12),this.driveScreechGain&&this.driveScreechGain.gain.setTargetAtTime(1e-4,l,.08),this.driveWindGain&&this.driveWindGain.gain.setTargetAtTime(1e-4,l,.08);return}const c=wr[e]||wr.aventador,h=Math.max(0,Math.min(1.08,t)),d=c.driveMinRate+h*(c.driveMaxRate-c.driveMinRate),f=a?1.28:1,p=Math.min(7200,(540+h*4200+n*1600)*f),g=l<this.driveDipUntil?.24:1,x=(.2+h*.22+n*.18)*(a?1.15:1)*g;if(this.driveChannel.source.playbackRate.setTargetAtTime(d,l,.045),this.driveChannel.filter.frequency.setTargetAtTime(p,l,.06),this.driveChannel.gain.gain.setTargetAtTime(Math.min(.62,x),l,.05),this.carTireGain){const m=Math.min(1,i/68);this.carTireGain.gain.setTargetAtTime(1e-4+m*m*.25,l,.08)}if(this.driveWindGain&&this.driveWindFilter){const m=Math.max(0,Math.min(1,(i-34)/56));this.driveWindFilter.frequency.setTargetAtTime(520+m*980,l,.1),this.driveWindGain.gain.setTargetAtTime(1e-4+m*m*.28,l,.1)}if(this.driveScreechGain&&this.driveScreechFilter){const m=Math.max(0,Math.min(1,(r-.18)*1.45))*Math.min(1,i/10);this.driveScreechFilter.frequency.setTargetAtTime(1240+Math.min(480,i*11),l,.06),this.driveScreechGain.gain.setTargetAtTime(1e-4+m*.19,l,.05)}}playGearShift(e,t=!0,n=!1){if(!this.enabled||!this.ctx||!this.noiseBuffer)return;const i=this.ctx.currentTime,r=n?1.25:.95;if(e==="aventador"){this.driveDipUntil=i+.045;const c=this.ctx.createOscillator();c.type="triangle",c.frequency.setValueAtTime(155,i+.03),c.frequency.exponentialRampToValueAtTime(42,i+.19);const h=this.ctx.createGain();h.gain.setValueAtTime(.001,i+.028),h.gain.linearRampToValueAtTime(.42*r,i+.036),h.gain.exponentialRampToValueAtTime(.001,i+.21),c.connect(h),h.connect(this.masterGain),c.start(i+.028),c.stop(i+.22);const d=this.ctx.createBufferSource();d.buffer=this.noiseBuffer;const f=this.ctx.createBiquadFilter();f.type="bandpass",f.frequency.value=1550,f.Q.value=.85;const p=this.ctx.createGain();p.gain.setValueAtTime(.001,i+.03),p.gain.linearRampToValueAtTime(.54*r,i+.036),p.gain.exponentialRampToValueAtTime(.001,i+.22),d.connect(f),f.connect(p),p.connect(this.masterGain),d.start(i+.03,Math.random()*.8,.24);return}if(e==="supra-2024"||e==="supra-2025"){const c=e==="supra-2025",h=c?4:3,d=c?.056:.068;for(let g=0;g<h;g++){const x=i+g*d,m=(.28-g*.055)*r,u=this.ctx.createBufferSource();u.buffer=this.noiseBuffer;const _=this.ctx.createBiquadFilter();_.type="bandpass",_.frequency.value=(c?3600:2950)-g*240,_.Q.value=2.6;const M=this.ctx.createGain();M.gain.setValueAtTime(.001,x),M.gain.linearRampToValueAtTime(Math.max(.04,m),x+.012),M.gain.exponentialRampToValueAtTime(.001,x+d*.92),u.connect(_),_.connect(M),M.connect(this.masterGain),u.start(x,Math.random()*.9,d)}const f=this.ctx.createOscillator();f.type="sine",f.frequency.setValueAtTime(165,i+.02),f.frequency.exponentialRampToValueAtTime(52,i+.12);const p=this.ctx.createGain();p.gain.setValueAtTime(.24*r,i+.02),p.gain.exponentialRampToValueAtTime(.001,i+.13),f.connect(p),p.connect(this.masterGain),f.start(i+.02),f.stop(i+.14);return}this.driveDipUntil=i+.028;const a=this.ctx.createBufferSource();a.buffer=this.noiseBuffer;const o=this.ctx.createBiquadFilter();o.type="bandpass",o.frequency.value=t?1850:1280,o.Q.value=1.25;const l=this.ctx.createGain();l.gain.setValueAtTime(.001,i+.015),l.gain.linearRampToValueAtTime(.36*r,i+.024),l.gain.exponentialRampToValueAtTime(.001,i+.16),a.connect(o),o.connect(l),l.connect(this.masterGain),a.start(i+.015,Math.random()*.8,.18)}playCarBump(e=.5){if(!this.enabled||!this.ctx)return;const t=this.ctx.currentTime,n=this.ctx.createOscillator();n.type="sine",n.frequency.setValueAtTime(115,t),n.frequency.exponentialRampToValueAtTime(38,t+.14);const i=this.ctx.createGain();i.gain.setValueAtTime(Math.min(.36,.14+e*.22),t),i.gain.exponentialRampToValueAtTime(.001,t+.16),n.connect(i),i.connect(this.masterGain),n.start(t),n.stop(t+.17)}unlockOnInteraction(){return this.userMuted?!1:this.enabled?(this.ctx&&this.ctx.state==="suspended"&&this.ctx.resume(),!1):(this.setEnabled(!0,!1),!0)}setMood(e){!this.ctx||!this.breezeFilter||this.breezeFilter.frequency.setTargetAtTime(e==="night"?230:370,this.ctx.currentTime,.3)}setEnabled(e,t=!0){if(this.enabled=e,t&&(this.userMuted=!e),e){if(this.init(),this.ctx&&this.ctx.state==="suspended"&&this.ctx.resume(),this.masterGain&&this.ctx&&(this.masterGain.gain.cancelScheduledValues(this.ctx.currentTime),this.masterGain.gain.setTargetAtTime(.62,this.ctx.currentTime,.12)),this.drivingCarId&&!this.driveChannel){const n=this.carCruiseBuffers.get(this.drivingCarId);n&&this.attachDrivingSource(this.drivingCarId,n)}}else this.masterGain&&this.ctx&&(this.masterGain.gain.cancelScheduledValues(this.ctx.currentTime),this.masterGain.gain.setTargetAtTime(1e-4,this.ctx.currentTime,.09),this.stopVoiceLine(),this.stopCarRev())}playCarRev(e,t=null,n=null){if(!this.enabled||(this.init(),!this.ctx))return!1;this.ctx.state==="suspended"&&this.ctx.resume(),this.stopCarRev();const i=this.carRevBuffers.get(e);if(!i){const d=new Audio(`./cars/audio/${e}_rev.wav`);return d.volume=.72,d.play().catch(()=>{}),!0}const r=this.ctx.currentTime,a=this.ctx.createBufferSource();a.buffer=i;const o=this.ctx.createGain();let l=1,c=0;if(t&&n){const d=t.x-n.x,f=t.z-n.z,p=Math.hypot(d,f);l=Math.max(.32,Math.min(1,1-Math.max(0,p-6)/30)),c=Math.max(-.65,Math.min(.65,d/12))}o.gain.setValueAtTime(.68*l,r);const h=typeof this.ctx.createStereoPanner=="function"?this.ctx.createStereoPanner():null;return h?(h.pan.value=c,a.connect(h),h.connect(o)):a.connect(o),o.connect(this.masterGain),this.activeRevSource=a,this.revvingCarId=e,this.revEndTime=r+i.duration,a.onended=()=>{this.activeRevSource===a&&(this.activeRevSource=null,this.revvingCarId=null)},a.start(r),!0}stopCarRev(){if(this.activeRevSource){try{this.activeRevSource.stop()}catch{}this.activeRevSource=null,this.revvingCarId=null,this.revEndTime=0}}playFootstep(e="stone",t=!1){if(!this.enabled||!this.ctx||!this.noiseBuffer)return;this.ctx.state==="suspended"&&this.ctx.resume();const n=this.ctx.currentTime,i=t?.36:.24,r=this.ctx.createBufferSource();r.buffer=this.noiseBuffer;const a=this.ctx.createBiquadFilter();a.type="bandpass";const o=e==="stone"?1150:e==="grass"?420:660;a.frequency.value=o*(.9+Math.random()*.22),a.Q.value=e==="stone"?2.1:1.1;const l=this.ctx.createGain();l.gain.setValueAtTime(.001,n),l.gain.linearRampToValueAtTime(i,n+.008),l.gain.exponentialRampToValueAtTime(8e-4,n+(e==="grass"?.11:.085)),r.connect(a),a.connect(l),l.connect(this.masterGain),r.start(n,Math.random()*1.2,.12);const c=this.ctx.createOscillator();c.type="sine";const h=e==="stone"?175:e==="grass"?95:130;c.frequency.setValueAtTime(h*(.94+Math.random()*.12),n),c.frequency.exponentialRampToValueAtTime(48,n+.06);const d=this.ctx.createGain();d.gain.setValueAtTime(i*.6,n),d.gain.exponentialRampToValueAtTime(8e-4,n+.065),c.connect(d),d.connect(this.masterGain),c.start(n),c.stop(n+.072)}playJump(){if(!this.enabled||!this.ctx)return;const e=this.ctx.currentTime,t=this.ctx.createOscillator();t.type="triangle",t.frequency.setValueAtTime(175,e),t.frequency.exponentialRampToValueAtTime(360,e+.12);const n=this.ctx.createGain();n.gain.setValueAtTime(.18,e),n.gain.exponentialRampToValueAtTime(.001,e+.14),t.connect(n),n.connect(this.masterGain),t.start(e),t.stop(e+.15)}playLand(e="stone"){this.playFootstep(e,!0)}playVoiceLine(e,t,n=""){if(this.stopVoiceLine(),!this.enabled)return;const i=`./voices/${e}_${t}.mp3`;let r=this.voiceCache.get(i);r||(r=new Audio(i),r.preload="auto",this.voiceCache.set(i,r)),r.currentTime=0,r.volume=.96,this.voiceAudio=r;const a=l=>{typeof this.onVoiceStateChange=="function"&&this.onVoiceStateChange(l)};r.onplay=()=>a(!0),r.onended=()=>{this.voiceAudio===r&&(this.voiceAudio=null,a(!1))},r.onerror=()=>{a(!1),this.speakFallback(n)};const o=r.play();o&&typeof o.catch=="function"&&o.catch(()=>{a(!1)})}stopVoiceLine(){if(this.voiceAudio){try{this.voiceAudio.pause(),this.voiceAudio.currentTime=0}catch{}this.voiceAudio=null}"speechSynthesis"in window&&window.speechSynthesis.cancel(),typeof this.onVoiceStateChange=="function"&&this.onVoiceStateChange(!1)}speakFallback(e){if(!(!this.enabled||!e||!("speechSynthesis"in window)))try{window.speechSynthesis.cancel();const t=new SpeechSynthesisUtterance(e);t.lang="en-US",t.rate=1,window.speechSynthesis.speak(t)}catch{}}playPropSfx(e){if(!this.enabled||!this.ctx)return;this.ctx.state==="suspended"&&this.ctx.resume();const t=this.ctx.currentTime;if(e==="sit"){const r=this.ctx.createOscillator();r.type="triangle",r.frequency.setValueAtTime(160,t),r.frequency.exponentialRampToValueAtTime(105,t+.14);const a=this.ctx.createGain();a.gain.setValueAtTime(.24,t),a.gain.exponentialRampToValueAtTime(.001,t+.16),r.connect(a),a.connect(this.masterGain),r.start(t),r.stop(t+.17);return}if(e==="vending"){const r=this.ctx.createOscillator();r.type="sine",r.frequency.setValueAtTime(1180,t),r.frequency.setValueAtTime(1560,t+.06);const a=this.ctx.createGain();a.gain.setValueAtTime(.18,t),a.gain.exponentialRampToValueAtTime(.001,t+.18),r.connect(a),a.connect(this.masterGain),r.start(t),r.stop(t+.2);const o=this.ctx.createOscillator();o.type="square",o.frequency.setValueAtTime(140,t+.16),o.frequency.exponentialRampToValueAtTime(62,t+.28);const l=this.ctx.createGain();l.gain.setValueAtTime(.001,t+.15),l.gain.linearRampToValueAtTime(.22,t+.17),l.gain.exponentialRampToValueAtTime(.001,t+.3),o.connect(l),l.connect(this.masterGain),o.start(t+.15),o.stop(t+.31);return}if(e==="coffee"){const r=this.ctx.createOscillator();r.type="sine",r.frequency.setValueAtTime(880,t);const a=this.ctx.createGain();if(a.gain.setValueAtTime(.22,t),a.gain.exponentialRampToValueAtTime(.001,t+.35),r.connect(a),a.connect(this.masterGain),r.start(t),r.stop(t+.36),this.noiseBuffer){const o=this.ctx.createBufferSource();o.buffer=this.noiseBuffer;const l=this.ctx.createBiquadFilter();l.type="highpass",l.frequency.value=1800;const c=this.ctx.createGain();c.gain.setValueAtTime(.001,t+.06),c.gain.linearRampToValueAtTime(.16,t+.14),c.gain.exponentialRampToValueAtTime(.001,t+.42),o.connect(l),l.connect(c),c.connect(this.masterGain),o.start(t+.06,0,.38)}return}if(e==="crosswalk"){[0,.13].forEach(r=>{const a=this.ctx.createOscillator();a.type="sine",a.frequency.setValueAtTime(1046,t+r);const o=this.ctx.createGain();o.gain.setValueAtTime(.18,t+r),o.gain.exponentialRampToValueAtTime(.001,t+r+.09),a.connect(o),o.connect(this.masterGain),a.start(t+r),a.stop(t+r+.1)});return}if(e==="arcade"){[523.25,659.25,783.99,1046.5].forEach((a,o)=>{const l=this.ctx.createOscillator();l.type="square",l.frequency.value=a;const c=this.ctx.createBiquadFilter();c.type="lowpass",c.frequency.value=2200;const h=this.ctx.createGain(),d=t+o*.07;h.gain.setValueAtTime(.14,d),h.gain.exponentialRampToValueAtTime(.001,d+.085),l.connect(c),c.connect(h),h.connect(this.masterGain),l.start(d),l.stop(d+.09)});return}if(e==="fountain"){const r=this.ctx.createOscillator();r.type="sine",r.frequency.setValueAtTime(980,t),r.frequency.exponentialRampToValueAtTime(420,t+.14);const a=this.ctx.createGain();a.gain.setValueAtTime(.18,t),a.gain.exponentialRampToValueAtTime(.001,t+.16),r.connect(a),a.connect(this.masterGain),r.start(t),r.stop(t+.17);return}const n=this.ctx.createOscillator();n.type="triangle";const i=this.ctx.createGain();e==="barrier"?(n.frequency.setValueAtTime(145,t),n.frequency.exponentialRampToValueAtTime(92,t+.14),i.gain.setValueAtTime(.22,t),i.gain.exponentialRampToValueAtTime(.001,t+.16)):(n.frequency.setValueAtTime(420,t),n.frequency.setValueAtTime(560,t+.055),i.gain.setValueAtTime(.18,t),i.gain.exponentialRampToValueAtTime(.001,t+.2)),n.connect(i),i.connect(this.masterGain),n.start(t),n.stop(t+.22)}playUiChime(e="select"){this.playPropSfx(e)}setBoomboxEnabled(e){this.boomboxOn=e,this.ctx&&this.boomboxGain&&!e&&this.boomboxGain.gain.setTargetAtTime(1e-4,this.ctx.currentTime,.12)}updateBoombox(e,t,n,i){if(!this.enabled||!this.ctx||!this.boomboxGain||!this.boomboxOn||!i||!n)return;const r=this.ctx.currentTime,a=Math.hypot(t.x-n.x,t.z-n.z),o=Math.max(0,1-a/26);if(this.boomboxGain.gain.setTargetAtTime(1e-4+o*o*.42,r,.1),o<=.02)return;this.boomboxTimer+=e;const l=.28;if(this.boomboxTimer>=l){this.boomboxTimer-=l;const c=this.boomboxStep%16;this.boomboxStep++;const h=[[220,261.63,329.63],[174.61,220,261.63],[196,246.94,293.66],[164.81,196,246.94]];if((c===0||c===6||c===8||c===14)&&h[Math.floor(this.boomboxStep/16)%h.length].forEach(f=>{const p=this.ctx.createOscillator();p.type="triangle",p.frequency.value=f;const g=this.ctx.createBiquadFilter();g.type="lowpass",g.frequency.value=900;const x=this.ctx.createGain();x.gain.setValueAtTime(.001,r),x.gain.linearRampToValueAtTime(.14,r+.02),x.gain.exponentialRampToValueAtTime(.001,r+.42),p.connect(g),g.connect(x),x.connect(this.boomboxGain),p.start(r),p.stop(r+.45)}),c===0||c===8||c===10){const d=this.ctx.createOscillator();d.type="sine",d.frequency.setValueAtTime(118,r),d.frequency.exponentialRampToValueAtTime(42,r+.11);const f=this.ctx.createGain();f.gain.setValueAtTime(.32,r),f.gain.exponentialRampToValueAtTime(.001,r+.14),d.connect(f),f.connect(this.boomboxGain),d.start(r),d.stop(r+.15)}if((c===4||c===12)&&this.noiseBuffer){const d=this.ctx.createBufferSource();d.buffer=this.noiseBuffer;const f=this.ctx.createBiquadFilter();f.type="bandpass",f.frequency.value=1400;const p=this.ctx.createGain();p.gain.setValueAtTime(.14,r),p.gain.exponentialRampToValueAtTime(.001,r+.09),d.connect(f),f.connect(p),p.connect(this.boomboxGain),d.start(r,Math.random()*.8,.1)}}}updateTrafficAudio(e,t,n=[],i=!0,r=null){if(!this.enabled||!this.ctx||!e)return;const a=this.ctx.currentTime;if(!i){this.carChannels.forEach(c=>{c.gain.gain.setTargetAtTime(1e-4,a,.15)}),this.carTireGain&&!this.drivingCarId&&this.carTireGain.gain.setTargetAtTime(1e-4,a,.15);return}let o=999,l=!1;if(rh.forEach(c=>{const h=this.carChannels.get(c);if(!h)return;const d=wr[c];if(this.revvingCarId===c&&a<this.revEndTime||this.drivingCarId===c){h.gain.gain.setTargetAtTime(1e-4,a,.06);return}let f=1e-4,p=d.cruiseBaseRate,g=1200,x=0;for(let _=0;_<t.length;_++){const M=t[_];if(M.carId!==c)continue;const v=M.mesh.position,A=v.x-e.x,P=v.z-e.z,C=Math.hypot(A,P),D=M.vx||0,b=M.vz||0,y=C>.05?-(A*D+P*b)/C:0;C<o&&(o=C,l=y>1.5);const R=Math.max(0,1-C/42),w=R*R,U=1e-4+w*d.maxGain;if(U>f){f=U;const N=Math.max(.72,Math.min(1.38,(M.speed||12)/12.2)),z=Math.max(-.18,Math.min(.22,y/58));p=d.cruiseBaseRate*N*(1+z),g=480+w*4600,x=Math.max(-.72,Math.min(.72,A/14))}}for(let _=0;_<n.length;_++){const M=n[_];if(M.carId!==c||M.id===r)continue;const v=M.pos,A=v.x-e.x,P=v.z-e.z,C=Math.hypot(A,P);if(C<9.5){const D=Math.max(0,1-C/9.5),b=1e-4+D*D*d.idleGain;b>f&&(f=b,p=d.idleRate,g=420+D*620,x=Math.max(-.55,Math.min(.55,A/7)))}}const m=this.voiceAudio?.36:1,u=this.drivingCarId?.45:1;h.gain.gain.setTargetAtTime(f*m*u,a,.09),h.source.playbackRate.setTargetAtTime(p,a,.11),h.filter.frequency.setTargetAtTime(g,a,.1),h.panner&&h.panner.pan.setTargetAtTime(x,a,.1)}),this.carTireGain&&!this.drivingCarId){const c=Math.max(0,1-o/20);this.carTireGain.gain.setTargetAtTime(1e-4+c*c*.22,a,.08)}!this.drivingCarId&&o<4.2&&l&&a-this.lastHornTime>7.5&&(this.lastHornTime=a,this.playSoftHorn())}async preloadCinematicTrack(){return this.init(),this.ctx?this.cinematicBuffer?this.cinematicBuffer:(this.cinematicLoading||(this.cinematicLoading=(async()=>{const e=await fetch("./audio/cinematic-track.mp3");if(!e.ok)throw new Error(`HTTP ${e.status} for cinematic-track.mp3`);const t=await e.arrayBuffer(),n=await this.ctx.decodeAudioData(t);return this.cinematicBuffer=n,n})().catch(e=>(console.warn("Cinematic track preload failed:",e),this.cinematicLoading=null,null))),this.cinematicLoading):null}async startCinematicTrack(e=null){if(this.stopCinematicTrack(),this.stopVoiceLine(),this.stopCarRev(),this.init(),!this.ctx)return!1;if(this.ctx.state==="suspended")try{await this.ctx.resume()}catch{}const t=await this.preloadCinematicTrack();if(!t||!this.ctx)return!1;const n=this.ctx.currentTime;this.masterGain&&this.masterGain.gain.setTargetAtTime(1e-4,n,.08);const i=this.ctx.createBufferSource();return i.buffer=t,i.connect(this.cinematicGain),this.cinematicSource=i,this.cinematicPlaying=!0,this.cinematicStartCtxTime=n+.03,i.onended=()=>{this.cinematicSource===i&&(this.cinematicSource=null,this.cinematicPlaying=!1,e&&e())},i.start(this.cinematicStartCtxTime),!0}stopCinematicTrack(){if(this.cinematicSource){const e=this.cinematicSource;this.cinematicSource=null,e.onended=null;try{e.stop(),e.disconnect()}catch{}}if(this.cinematicPlaying=!1,this.ctx&&this.masterGain){const e=this.enabled?.56:1e-4;this.masterGain.gain.setTargetAtTime(e,this.ctx.currentTime,.14)}}getCinematicTime(){return!this.cinematicPlaying||!this.ctx?null:Math.max(0,this.ctx.currentTime-this.cinematicStartCtxTime)}playSoftHorn(){if(!this.enabled||!this.ctx)return;const e=this.ctx.currentTime;[415.3,523.25].forEach(t=>{const n=this.ctx.createOscillator();n.type="sawtooth",n.frequency.value=t;const i=this.ctx.createBiquadFilter();i.type="lowpass",i.frequency.value=1280;const r=this.ctx.createGain();r.gain.setValueAtTime(.001,e),r.gain.linearRampToValueAtTime(.085,e+.018),r.gain.exponentialRampToValueAtTime(.001,e+.18),n.connect(i),i.connect(r),r.connect(this.masterGain),n.start(e),n.stop(e+.2)})}}const As=23.32,$o=[{t:5.7,strength:1,flash:.42},{t:7.16,strength:.95,flash:.36},{t:7.92,strength:.55,flash:.08},{t:8.16,strength:.92,flash:.28},{t:8.67,strength:.72,flash:.14},{t:9.68,strength:.85,flash:.22},{t:10.45,strength:.82,flash:.24},{t:10.69,strength:.9,flash:.28},{t:10.95,strength:.84,flash:.24},{t:11.2,strength:.94,flash:.32},{t:11.96,strength:.68,flash:.14},{t:12.2,strength:1,flash:.5},{t:12.71,strength:.65,flash:.1},{t:12.97,strength:.86,flash:.24},{t:13.72,strength:.7,flash:.12},{t:14.22,strength:.94,flash:.36},{t:14.49,strength:.65,flash:.1},{t:14.73,strength:.92,flash:.26},{t:14.99,strength:.68,flash:.12},{t:15.24,strength:.94,flash:.32},{t:16,strength:.72,flash:.14},{t:16.24,strength:.92,flash:.34},{t:17.78,strength:.74,flash:.14},{t:18.53,strength:1,flash:.42},{t:18.77,strength:.86,flash:.22},{t:19.03,strength:.88,flash:.24},{t:19.28,strength:.92,flash:.28},{t:20.04,strength:.95,flash:.38},{t:20.79,strength:.78,flash:.16},{t:21.05,strength:.7,flash:.12},{t:21.8,strength:.9,flash:.34}],Zo=[{t:5.7,src:"./cinematic/c4.jpg",layout:"strip-1",caption:"AVENTADOR V12"},{t:5.9,src:"./cinematic/c3.jpg",layout:"strip-2",caption:"AUDI R8 V10"},{t:6.07,src:"./cinematic/c8.jpg",layout:"strip-3",caption:"KUHL GR SUPRA"},{t:6.24,src:"./cinematic/c5.jpg",layout:"strip-4",caption:"NIGHT XENON"},{t:6.39,src:"./cinematic/c7.jpg",layout:"card-tl",caption:"COCKPIT VIEW"},{t:6.54,src:"./cinematic/c2.jpg",layout:"card-tr",caption:"DUAL STANCE"},{t:6.7,src:"./cinematic/c9.jpg",layout:"card-bl",caption:"340 KM/H RUN"},{t:6.84,src:"./cinematic/c6.jpg",layout:"card-br",caption:"MIDTOWN GRID"},{t:6.98,src:"./cinematic/c1.jpg",layout:"card-center",caption:"UP!"}],Jo=[{t:18.53,src:"./cinematic/c5.jpg",layout:"strip-1",caption:"MIDNIGHT RUN"},{t:18.77,src:"./cinematic/c7.jpg",layout:"strip-2",caption:"V12 COCKPIT"},{t:19.03,src:"./cinematic/c8.jpg",layout:"strip-3",caption:"GEAR SHIFT"},{t:19.28,src:"./cinematic/c9.jpg",layout:"strip-4",caption:"FULL THROTTLE"},{t:19.52,src:"./cinematic/c4.jpg",layout:"card-tl",caption:"TIMES PLAZA"},{t:19.74,src:"./cinematic/c2.jpg",layout:"card-br",caption:"DUO METROPOLIS"}],Rs=[{start:.3,end:1.56,kicker:"CHAPTER 01",main:"A CITY IN MOTION",sub:"TIMES PLAZA / BLOCK 02"},{start:1.59,end:3.06,kicker:"COBALT & VIOLET",main:"EXPLORE THE CITY",sub:"12 VOICED CITIZENS / 4 SUPERCARS"},{start:3.11,end:5.56,kicker:"2000x2000 BLOCKS",main:"MIDTOWN METROPOLIS",sub:"AVENTADOR V12 / AUDI R8 / KUHL SUPRA"},{start:12.22,end:13.95,kicker:"MIDNIGHT SWITCH",main:"NEON HORIZON",sub:"WET ASPHALT / XENON HIGH BEAMS"},{start:21.8,end:23.32,kicker:"PLAYABLE 3D SHOWCASE",main:"DUO METROPOLIS",sub:"EXPLORE / INTERACT / DRIVE"}],Qo=[{t:0,label:"01 / INTRO SILHOUETTE"},{t:5.68,label:"02 / UP CASCADE"},{t:7.16,label:"03 / SKYLINE DROP"},{t:8.16,label:"04 / SUPERCAR ROW"},{t:9.68,label:"05 / STREET LIFE"},{t:10.45,label:"06 / 4-CAR STROBE"},{t:11.2,label:"07 / R8 V10 CHASE"},{t:12.2,label:"08 / NIGHT DROP"},{t:14.22,label:"09 / COCKPIT SHIFT"},{t:15.24,label:"10 / XENON DRIFT"},{t:16.24,label:"11 / AERIAL GRID"},{t:18.53,label:"12 / FINALE CASCADE"},{t:20.04,label:"13 / DUO RESOLVE"}];function Cn(s){const e=Math.max(0,Math.min(1,s));return 1-Math.pow(1-e,3)}function Ca(s){const e=Math.max(0,Math.min(1,s));return e<.5?2*e*e:1-Math.pow(-2*e+2,2)/2}function Yt(s,e,t,n){return s.set(Ae.lerp(e[0],t[0],n),Ae.lerp(e[1],t[1],n),Ae.lerp(e[2],t[2],n)),s}function dM(s){const{overlayEl:e,collageEl:t,flashEl:n,titleWrapEl:i,titleKickerEl:r,titleMainEl:a,titleSubEl:o,progressFillEl:l,timecodeEl:c,chapterEl:h,replayBtn:d,cleanBtn:f,exitBtn:p,speedLinesEl:g,camera:x,bloomPass:m,cityRef:u,lifeRef:_,cobaltRig:M,violetRig:v,fpCockpit:A,activeCarLightRig:P,audio:C,prefersReducedMotion:D,onSetMood:b,onExitComplete:y}=s;let R=!1,w=!1,U=!1,N=!1,z=!1,G=0,X=-1,k=-1,$=-1,Z=0,se=0,_e="dusk",Ne="standoff",K=null,ie=new Set,ne=0,he=0,Ue=0,ze=null;const ke=new I,Ze=new I,we=new I,je=new I,F=[];function St(){if(F.length>0)return;new Set([...Zo.map(fe=>fe.src),...Jo.map(fe=>fe.src)]).forEach(fe=>{const J=new Image;J.decoding="async",J.src=fe,F.push(J)})}function We(ae){return _?.parkedCars?.find(fe=>fe.id===ae)||null}function Je(){K&&(Ka(K.instance,!1),K=null),A&&(A.root.visible=!1,A.root.parent&&A.root.parent.remove(A.root))}function xe(ae){if(!ae||!A||K===ae)return;Je(),Ka(ae.instance,!0);const fe=ae.instance.spec.cockpit.wheelPos;ae.instance.bodyPivot.add(A.root),A.root.position.set(fe[0],fe[1],fe[2]),A.root.rotation.set(0,0,0),A.setCharacter("cobalt"),A.setDriveSide(fe[0]>=0),A.setCarAccent(ae.instance.spec.accentColor),A.root.visible=!0,K=ae}function rt(){t&&(t.innerHTML="",t.classList.remove("is-active")),Z=0,se=0}function Ie(ae){if(!t)return;let fe=null,J=0;if(ae>=5.66&&ae<7.16?(fe=Zo,J=1):ae>=18.5&&ae<20.04&&(fe=Jo,J=2),J===0){Z!==0&&rt();return}for(J!==Z&&(t.innerHTML="",t.classList.add("is-active"),Z=J,se=0);se<fe.length&&ae>=fe[se].t;){const O=fe[se],ue=document.createElement("figure");ue.className=`cine-card cine-${O.layout}`,ue.dataset.appearAt=String(O.t),ue.innerHTML=`<img src="${O.src}" alt="" loading="eager" /><figcaption>${O.caption}</figcaption>`,t.appendChild(ue),se++}if(z){const O=t.children;for(let ue=0;ue<O.length;ue++){const B=O[ue],W=Number(B.dataset.appearAt||0),pe=Math.max(0,ae-W),ve=Cn(Math.min(1,pe/.21)),Xe=B.classList.contains("cine-card-center"),ft=getComputedStyle(B).getPropertyValue("--cine-rot").trim()||"0deg";if(B.style.animation="none",B.style.opacity=String(Math.min(1,ve*1.4)),Xe){const Dt=Ae.lerp(1.18,1,ve);B.style.transform=`translate(-50%, -50%) scale(${Dt.toFixed(4)})`}else{const Dt=Ae.lerp(1.14,1,ve),pt=Ae.lerp(22,0,ve);B.style.transform=`scale(${Dt.toFixed(4)}) translateY(${pt.toFixed(2)}px) rotate(${ft})`}}}}function L(ae){if(!i)return;let fe=-1;for(let O=0;O<Rs.length;O++)if(ae>=Rs[O].start&&ae<=Rs[O].end){fe=O;break}if(fe===k)return;if(k=fe,fe===-1){i.classList.remove("is-visible"),z&&(i.style.opacity="0");return}const J=Rs[fe];r.textContent=J.kicker,a.textContent=J.main,o.textContent=J.sub,i.classList.remove("is-visible"),i.offsetWidth,i.classList.add("is-visible")}function T(ae){if(!z||!i||k===-1)return;const fe=Rs[k],J=Cn(Math.min(1,Math.max(0,(ae-fe.start)/.24))),O=fe.end>=As-.05?1:Cn(Math.min(1,Math.max(0,(fe.end-ae)/.18))),ue=Math.min(J,O),B=Ae.lerp(.95,1,J);i.style.transition="none",i.style.opacity=ue.toFixed(4),i.style.transform=`scale(${B.toFixed(4)})`}function Y(ae){if(!h)return;let fe=0;for(let J=Qo.length-1;J>=0;J--)if(ae>=Qo[J].t){fe=J;break}fe!==$&&($=fe,h.textContent=Qo[fe].label)}function te(ae){_e!==ae&&(_e=ae,b(ae))}function le(){_&&_.parkedCars.forEach(ae=>{ae.pos.copy(ae.spawnPos),ae.rotY=ae.spawnRotY,ae.speed=0,ae.steerAngle=0,ae.driftSlip=0,ae.pitch=0,ae.roll=0,ae.braking=!1,ae.instance.root.position.copy(ae.pos),ae.instance.root.rotation.y=ae.rotY,ae.instance.padRingGroup&&(ae.instance.padRingGroup.visible=!0)})}function ee(ae){N=!!ae,e&&e.classList.toggle("is-clean-frame",N),f&&(f.textContent=N?"Show Bar [H]":"Clean Frame [H]",f.setAttribute("aria-pressed",String(N)),f.classList.toggle("is-active",N))}function Ge(){U=!1,G=0,X=-1,k=-1,$=-1,ne=0,he=0,Ue=0,Ne="standoff",ie.clear(),rt(),Je(),le(),M&&v&&(M.root.visible=!0,v.root.visible=!0,M.root.scale.setScalar(1),v.root.scale.setScalar(1),pi(M,Vn.standoff.blue,1,0,!1),pi(v,Vn.standoff.purple,1,0,!1)),_e="dusk",b("dusk"),e&&e.classList.remove("is-finished"),i&&i.classList.remove("is-visible"),n&&(n.style.opacity="0"),g&&(g.style.opacity="0")}async function Te(ae){if(R){ye();return}St();const fe=(_?.parkedCars||[]).map(J=>({id:J.id,pos:J.pos.clone(),rotY:J.rotY,padVisible:J.instance.padRingGroup?J.instance.padRingGroup.visible:!0}));ze={...ae,savedCars:fe},R=!0,w=!1,ee(!1),Ge(),h&&(h.textContent="SYNCING AUDIO TRACK..."),e&&(e.hidden=!1,requestAnimationFrame(()=>e.classList.add("is-open"))),C&&await C.startCinematicTrack(()=>{R&&(U=!0,e&&e.classList.add("is-finished"))}),R&&(G=0,w=!0)}async function ye(){R&&(w=!1,Ge(),C&&await C.startCinematicTrack(()=>{R&&(U=!0,e&&e.classList.add("is-finished"))}),R&&(G=0,w=!0))}function He(){if(!R)return;R=!1,w=!1,U=!1,C&&C.stopCinematicTrack(),rt(),Je(),P&&P.syncToCar(null,ze?.mood||"dusk",!1,!1),g&&(g.style.opacity="0"),n&&(n.style.opacity="0"),i&&i.classList.remove("is-visible"),e&&(e.classList.remove("is-open","is-finished","is-clean-frame"),e.hidden=!0),ze?.savedCars&&_&&ze.savedCars.forEach(fe=>{const J=We(fe.id);J&&(J.pos.copy(fe.pos),J.rotY=fe.rotY,J.speed=0,J.steerAngle=0,J.driftSlip=0,J.pitch=0,J.roll=0,J.braking=!1,J.instance.root.position.copy(J.pos),J.instance.root.rotation.y=J.rotY,J.instance.padRingGroup&&(J.instance.padRingGroup.visible=fe.padVisible))}),M&&(M.root.visible=!0),v&&(v.root.visible=!0),x.rotation.z=0;const ae=ze;ze=null,y&&y(ae)}function Q(ae,fe){ie.has(ae)||(ie.add(ae),fe())}function Se(ae,fe){if(!R)return!1;if(w&&!U){const be=C?C.getCinematicTime():null;typeof be=="number"?G=be:G+=ae}G>=As&&(G=As,U||(U=!0,e&&e.classList.add("is-finished")));const J=G;for(;X+1<$o.length&&J>=$o[X+1].t;){X++;const be=$o[X];ne=Math.max(ne,be.strength),he=Math.max(he,D?be.flash*.25:be.flash),Ue=(X%2===0?1:-1)*be.strength*(D?.004:.022)}if(ne=Math.max(0,ne-ae*4.8),he=Math.max(0,he-ae*3.4),Ue=Ae.lerp(Ue,0,Math.min(1,ae*10)),n&&(n.style.opacity=he.toFixed(3)),Ie(J),L(J),T(J),Y(J),l&&(l.style.width=`${Math.min(100,J/As*100).toFixed(2)}%`),c){const be=Math.floor(J/60),Rt=(J%60).toFixed(1).padStart(4,"0");c.textContent=`${String(be).padStart(2,"0")}:${Rt} / 00:23.3`}const O=We("showcase-aventador"),ue=We("showcase-supra2024"),B=We("showcase-audir8"),W=We("showcase-supra2025");let pe=44,ve=0,Xe=null,ft=!1,Dt=!1;if(J>=12.2&&J<20.04?Ne="guard":Ne="standoff",J<12.2?te("dusk"):J<21.8?te("night"):te("dusk"),M&&v){const be=Vn[Ne],Rt=1-Math.exp(-ae*10);pi(M,be.blue,Rt,fe,!0),pi(v,be.purple,Rt,fe+1.2,!0)}const pt=J>=14.22&&J<15.24&&!!W;if(!pt&&K&&Je(),J<5.68){const be=Ca(J/5.68);if(Yt(ke,[-1.4,1.38,7.6],[1.25,1.52,4.45],be),Yt(Ze,[0,1.32,-4],[0,1.28,-.4],be),pe=Ae.lerp(42,46,be),B&&J>=1.9&&J<=5.4){const Rt=(J-1.9)/3.5;B.pos.set(Ae.lerp(-52,52,Rt),0,-28),B.rotY=Math.PI/2,B.speed=32,B.instance.root.position.copy(B.pos),B.instance.root.rotation.y=B.rotY,B.instance.padRingGroup&&(B.instance.padRingGroup.visible=!1),Xe=B,ft=!0}je.set(0,1.2,0)}else if(J<7.16){const be=Cn((J-5.68)/1.48);Yt(ke,[.4,1.2,5.2],[9.5,14.5,16],be),Yt(Ze,[0,3.2,-16],[0,11,-34],be),pe=54+ne*6,je.set(0,4,-10)}else if(J<8.16){const be=Cn((J-7.16)/1);Yt(ke,[-14,17.5,22],[-4.8,2.6,8.8],be),Yt(Ze,[0,4.5,-6],[0,1.5,-12],be),pe=50-be*6+ne*8,ve=.28*(1-be),je.set(0,2,-4)}else if(J<9.68){Q("reset-show-3",()=>{B&&(B.pos.copy(B.spawnPos),B.rotY=B.spawnRotY,B.speed=0,B.instance.root.position.copy(B.pos),B.instance.root.rotation.y=B.rotY,B.instance.padRingGroup&&(B.instance.padRingGroup.visible=!0))}),J>=8.66&&Q("flame-867",()=>{O&&(_.triggerCarRev(O.id),_.triggerShiftFlame(O.id,.42)),ue&&(_.triggerCarRev(ue.id),_.triggerShiftFlame(ue.id,.38))});const be=Ca((J-8.16)/1.52);Yt(ke,[-11.5,1.38,-7.8],[10.8,1.48,-8.2],be),Yt(Ze,[-3.4,.96,-17.4],[3.6,.96,-17.4],be),pe=42+ne*7,je.set(0,1,-17.4)}else if(J<10.45){const be=Cn((J-9.68)/.77);Yt(ke,[-16.8,1.55,-8.5],[-8.8,1.48,-11.6],be),Yt(Ze,[-11.5,1.25,-13.4],[-11.6,1.32,-13.4],be),pe=42+ne*6,je.set(-11.5,1.2,-13.4)}else if(J<11.2){if(J<10.69){const be=(J-10.45)/.24;Yt(ke,[-8.9,.96,-13.2],[-8.2,.98,-13.8],be),Ze.set(-5.4,.86,-17.4),Xe=O,ft=!0,pe=36+ne*8}else if(J<10.95){Q("flame-1069",()=>{ue&&_.triggerShiftFlame(ue.id,.28)});const be=(J-10.69)/.26;Yt(ke,[9.2,1.02,-13.4],[8.5,1.05,-14.1],be),Ze.set(5.4,.88,-17.4),Xe=ue,ft=!0,pe=36+ne*8}else{Q("flame-1095",()=>{B&&_.triggerShiftFlame(B.id,.28)});const be=(J-10.95)/.25;Yt(ke,[-8.9,.98,13.4],[-8.2,1.02,14],be),Ze.set(-5.4,.86,17.4),Xe=B,ft=!0,pe=36+ne*8}je.copy(Ze)}else if(J<12.2){const be=(J-11.2)/1;if(B){const Rt=Ae.lerp(24,-44,be);B.pos.set(-28,0,Rt),B.rotY=Math.PI,B.speed=68,B.roll=-.024,B.pitch=-.025,B.instance.root.position.copy(B.pos),B.instance.root.rotation.y=B.rotY,B.instance.padRingGroup&&(B.instance.padRingGroup.visible=!1),J>=11.94&&Q("flame-1196",()=>_.triggerShiftFlame(B.id,.3)),ke.set(-28+3.2-be*.8,1.32,Rt+7.4),Ze.set(-28,1.05,Rt-8),Xe=B,ft=!0,je.copy(B.pos)}pe=58+ne*7,ve=.44}else if(J<13.03){Q("restore-r8-1220",()=>{B&&(B.pos.copy(B.spawnPos),B.rotY=B.spawnRotY,B.speed=0,B.pitch=0,B.roll=0,B.instance.root.position.copy(B.pos),B.instance.root.rotation.y=B.rotY,B.instance.padRingGroup&&(B.instance.padRingGroup.visible=!0))});const be=Cn((J-12.2)/.83),Rt=Ae.lerp(-.42,.36,be),an=Ae.lerp(4.6,3.6,be);ke.set(Math.sin(Rt)*an,1.15+be*.25,Math.cos(Rt)*an),Ze.set(0,1.24,0),pe=42+ne*9,je.set(0,1.2,0)}else if(J<14.22){const be=Ca((J-13.03)/1.19);Yt(ke,[5.6,.82,11.2],[-3.8,3.4,15.8],be),Yt(Ze,[0,1.8,-6],[0,14.5,-28],be),pe=48+ne*6,je.set(0,3,-6)}else if(J<15.24){const be=(J-14.22)/1.02;if(W){const Rt=Ae.lerp(56,-34,be),an=Math.sin(be*Math.PI*2.1)*.42;W.pos.set(28+Math.sin(be*Math.PI)*1.4,0,Rt),W.rotY=Math.PI+an*.08,W.speed=86,W.steerAngle=an,W.rpmNorm=.58+be*.42,W.pitch=-.024,W.roll=-an*.03,W.instance.root.position.copy(W.pos),W.instance.root.rotation.y=W.rotY,W.instance.padRingGroup&&(W.instance.padRingGroup.visible=!1),xe(W),J>=14.68&&Q("fp-shift-1473",()=>{A?.triggerGearShift(!0),_.triggerShiftFlame(W.id,.35)}),A?.update(ae,fe,an,W.rpmNorm,.92,!D,"night"),W.instance.root.updateMatrixWorld(!0),W.instance.fpCameraMount.getWorldPosition(we);const Kn=D?0:Math.sin(fe*48)*.005;ke.set(we.x,we.y+Kn,we.z);const ht=W.rotY;Ze.set(we.x+Math.sin(ht)*20,we.y-2.1,we.z+Math.cos(ht)*20),Xe=W,ft=!0,Dt=!0,je.copy(W.pos)}pe=70+ne*7,ve=.55}else if(J<16.24){const be=(J-15.24)/1;if(W){const Rt=Ae.lerp(-34,-106,be);W.pos.set(28,0,Rt),W.rotY=Math.PI+Math.sin(be*Math.PI)*.14,W.speed=76,W.driftSlip=Math.sin(be*Math.PI)*.45,W.instance.root.position.copy(W.pos),W.instance.root.rotation.y=W.rotY,J>=15.96&&Q("flame-1600",()=>_.triggerShiftFlame(W.id,.34)),ke.set(28-3.6+be*1.4,1.38,Rt+7.2),Ze.set(28,1.02,Rt-9),Xe=W,ft=!0,je.copy(W.pos)}pe=60+ne*7,ve=.48}else if(J<18.53){Q("restore-supra25-1624",()=>{W&&(W.pos.copy(W.spawnPos),W.rotY=W.spawnRotY,W.speed=0,W.driftSlip=0,W.pitch=0,W.roll=0,W.instance.root.position.copy(W.pos),W.instance.root.rotation.y=W.rotY,W.instance.padRingGroup&&(W.instance.padRingGroup.visible=!0))});const be=Ca((J-16.24)/2.29);Yt(ke,[-34,29,34],[24,18,28],be),Yt(Ze,[0,3.5,-14],[0,2,-4],be),pe=50+ne*6,je.set(0,4,0)}else if(J<20.04){const be=Cn((J-18.53)/1.51),Rt=Ae.lerp(.65,-.35,be),an=Ae.lerp(18,6.2,be);ke.set(Math.sin(Rt)*an,Ae.lerp(11,1.9,be),Math.cos(Rt)*an),Ze.set(0,1.3,0),pe=54+ne*7,je.set(0,1.2,0)}else{const be=Cn(Math.min(1,(J-20.04)/3.28));J>=20.78&&Q("finale-flame-1",()=>{O&&_.triggerShiftFlame(O.id,.35),ue&&_.triggerShiftFlame(ue.id,.35)}),J>=21.78&&Q("finale-flame-2",()=>{O&&_.triggerCarRev(O.id),ue&&_.triggerCarRev(ue.id)}),Yt(ke,[-.55,1.42,4.15],[.48,2.15,7.25],be),Yt(Ze,[0,1.25,0],[0,1.32,-4.5],be),pe=Ae.lerp(42,45,be)+ne*5,je.set(0,1.2,0)}u.update(ae,fe,!0,je,99),_.update(ae,fe,!0,null,je),P&&P.syncToCar(Xe,_e,ft,Dt);const rn=_e==="night"?.44:.34;if(m.strength=rn+ne*(D?.12:.36),g){const be=D?0:ve;g.style.opacity=be.toFixed(3)}const yi=x.aspect<.85?pt?16:21:0,qn=pe+yi;return z?(x.fov=qn,x.updateProjectionMatrix()):Math.abs(x.fov-qn)>.04&&(x.fov=Ae.lerp(x.fov,qn,Math.min(1,ae*16)),x.updateProjectionMatrix()),x.position.copy(ke),x.lookAt(Ze),x.rotateZ(Ue),!0}function Ye(){St(),z=!0,R=!0,w=!0,ee(!0),Ge(),e&&(e.hidden=!1,e.classList.add("is-open","is-clean-frame","is-tiktok-export"))}function Qe(ae,fe=1/30){z||Ye(),G=Math.max(0,Math.min(As,ae)),w=!1,Se(fe,G)}d?.addEventListener("click",()=>ye()),f?.addEventListener("click",()=>ee(!N)),p?.addEventListener("click",()=>He());function Oe(){const ae=G;let fe=null;if(k!==-1){const ue=Rs[k],B=Cn(Math.min(1,Math.max(0,(ae-ue.start)/.24))),W=ue.end>=As-.05?1:Cn(Math.min(1,Math.max(0,(ue.end-ae)/.18)));fe={kicker:ue.kicker,main:ue.main,sub:ue.sub,alpha:Math.min(B,W),scale:Ae.lerp(.95,1,B)}}let J=[],O=null;if(ae>=5.66&&ae<7.16?O=Zo:ae>=18.5&&ae<20.04&&(O=Jo),O)for(let ue=0;ue<O.length;ue++){const B=O[ue];if(ae<B.t)break;const W=Cn(Math.min(1,(ae-B.t)/.21));J.push({src:B.src,layout:B.layout,caption:B.caption,progress:W})}return{t:ae,flashAlpha:he,streakAlpha:g?parseFloat(g.style.opacity||"0"):0,title:fe,cards:J}}return{start:Te,replay:ye,stop:He,update:Se,enterOfflineRenderMode:Ye,stepOfflineFrame:Qe,getExportOverlayState:Oe,toggleCleanFrame:()=>ee(!N),isActive:()=>R}}const io=document.getElementById("app"),Is=document.getElementById("stage-canvas"),ql=document.getElementById("brand-zone"),Ds=document.getElementById("loading-overlay"),ah=document.getElementById("loading-desc"),Kl=document.getElementById("error-overlay"),oh=document.getElementById("error-message"),fM=document.getElementById("retry-btn"),jl=document.getElementById("menu-toggle"),Qi=document.getElementById("mobile-drawer"),lh=document.getElementById("pose-group"),ja=document.getElementById("stage-hint"),ch=document.getElementById("editorial-note"),es=document.getElementById("status-notice"),Oi=document.getElementById("interact-prompt"),uh=document.getElementById("interact-prompt-text"),bd=document.getElementById("dialogue-panel"),pM=document.getElementById("dialogue-speaker"),mM=document.getElementById("dialogue-role"),hh=document.getElementById("dialogue-speaking"),gM=document.getElementById("dialogue-counter"),Tc=document.getElementById("dialogue-text"),Td=document.getElementById("dialogue-next"),_M=document.getElementById("dialogue-close"),vM=document.getElementById("touch-controls"),Ln=document.getElementById("touch-jump"),ns=document.getElementById("drive-hud"),er=document.getElementById("drive-top-pill"),Ed=document.getElementById("drive-pill-kmh"),wd=document.getElementById("drive-pill-gear"),Ad=document.getElementById("drive-pill-rpm-fill"),Rd=document.getElementById("drive-pill-sport"),Cr=document.getElementById("drive-hud-toggle"),xM=document.getElementById("drive-car-name"),Cd=document.getElementById("drive-sport-badge"),Pd=document.getElementById("drive-speed"),Ld=document.getElementById("drive-gear"),Id=document.getElementById("drive-rpm-fill"),Dd=document.getElementById("drive-rpm-text"),Pr=document.getElementById("drive-cam-btn"),gi=document.getElementById("drive-beams-btn"),MM=document.getElementById("drive-horn-btn"),yM=document.getElementById("drive-exit-btn"),Fr=document.getElementById("speed-lines"),SM=document.getElementById("cinematic-overlay"),bM=document.getElementById("cine-collage"),TM=document.getElementById("cine-flash"),EM=document.getElementById("cine-title-wrap"),wM=document.getElementById("cine-title-kicker"),AM=document.getElementById("cine-title-main"),RM=document.getElementById("cine-title-sub"),CM=document.getElementById("cine-progress-fill"),PM=document.getElementById("cine-timecode"),LM=document.getElementById("cine-chapter"),IM=document.getElementById("cine-replay-btn"),DM=document.getElementById("cine-clean-btn"),UM=document.getElementById("cine-exit-btn"),Ec=[document.getElementById("cinematic-btn"),document.getElementById("mobile-cinematic-btn")],$l=[document.getElementById("motion-btn"),document.getElementById("mobile-motion-btn")],Ud=[document.getElementById("sound-btn"),document.getElementById("mobile-sound-btn")],Nd=Array.from(document.querySelectorAll("button[data-select]")),Fd=Array.from(document.querySelectorAll("button[data-pose]")),Od=Array.from(document.querySelectorAll("button[data-mood]")),NM=Array.from(document.querySelectorAll("button[data-move]")),Zl=window.matchMedia("(prefers-reduced-motion: reduce)").matches,Jl={cobalt:{id:"cobalt",name:"Cobalt",role:"Duo Partner",voice:{baseFreq:275,wave:"sawtooth",pitchSpread:.07},lines:["Holding down Central Plaza while you explore the expanded district. Check out Fountain Park to the southwest!","Try sitting on any empty wooden bench, or grab a hot coffee at Block Cafe.","Whenever you want to swap back to me, pick Play Cobalt up top."],lineIndex:0},violet:{id:"violet",name:"Violet",role:"Duo Partner",voice:{baseFreq:375,wave:"triangle",pitchSpread:.08},lines:["Take a stroll past Block Cafe, Metro 02 Arcade, Voxel Books, and 24H Mart. The whole district is open!","Press E near benches to sit down, or flip the crosswalk signals and park boombox.","Ready to strike the back-to-back pose again? Tap Duo Pose whenever you like."],lineIndex:0}},S={activeChar:"duo",poseKey:"standoff",mood:"dusk",motionEnabled:!Zl,soundEnabled:!1,orbitYaw:.06,targetYaw:.06,orbitPitch:.16,targetPitch:.16,orbitDist:5.4,targetDist:5.4,pointerX:0,pointerY:0,isOrbiting:!1,pointerDownX:0,pointerDownY:0,pointerMoved:!1,lastPointerX:0,lastPointerY:0,playerPos:new I(-.95,0,.85),playerYaw:0,playerVelY:0,isGrounded:!0,walkCycle:0,lastStepHalf:0,sittingProp:null,drivingCar:null,driveViewMode:"third",driveHudMinimized:!1,highBeams:!1,fpLookYaw:0,fpLookPitch:0,currentFov:44,heldItemType:null,noticeTimer:0,barrierCooldown:0,bumpCooldown:0,currentZone:"Central Plaza",keys:{forward:!1,backward:!1,left:!1,right:!1,sprint:!1,handbrake:!1},nearbyTarget:null,activeDialogue:null},ct=new hM;ct.onVoiceStateChange=s=>{hh&&(hh.hidden=!s)};let Vt=null,Et=null,un=null,hn=null,Ba=null,ka=null,qt=null,Ql=null,Vr=null,Tt=null,Us=null,ec=null,dn=null;function za(s,e,t){let n=e-s;for(;n>Math.PI;)n-=Math.PI*2;for(;n<-Math.PI;)n+=Math.PI*2;return s+n*t}function dh(s,e){s.root.traverse(t=>{t.userData.heroId=e,t.userData.interactId=e})}function nn(s,e=2.4){es.textContent=s,es.hidden=!1,S.noticeTimer=e}function Bd(){const s=S.soundEnabled?"Sound on":"Sound off";Ud.forEach(e=>{e&&(e.textContent=s,e.setAttribute("aria-pressed",String(S.soundEnabled)),e.classList.toggle("is-active",S.soundEnabled))})}function tn(){ct.unlockOnInteraction()&&(S.soundEnabled=!0,ct.setMood(S.mood),Bd())}function wc(){Ba&&ka&&ka.rightElbow.remove(Ba),Ba=null,ka=null,S.heldItemType=null}function fh(s,e){wc();const t=e==="soda"?oM():Sd();t.position.set(0,-.36,.14),s.rightElbow.add(t),Ba=t,ka=s,S.heldItemType=e}function lr(){if(!S.sittingProp)return;const s=S.sittingProp,e=new I(0,0,.95).applyAxisAngle(new I(0,1,0),s.seatYaw);S.playerPos.set(s.pos.x+e.x,0,s.pos.z+e.z),S.sittingProp=null,ct.playPropSfx("sit")}function kd(s){if(!s)return;tn();const e=S.activeChar==="cobalt"?un:hn;if(s.type==="bench"){S.sittingProp&&S.sittingProp.id===s.id?(lr(),nn("Stood up from bench.",1.5)):(S.sittingProp=s,S.playerPos.copy(s.seatPos),S.playerYaw=s.seatYaw,S.playerVelY=0,S.isGrounded=!0,ct.playPropSfx("sit"),nn("Relaxing on the bench. Press E or move WASD to stand up.",2.8));return}if(s.type==="coffee"){e&&fh(e,"coffee"),ct.playPropSfx("coffee"),nn("Grabbed a hot espresso from Block Cafe!",2.6);return}if(s.type==="vending"){e&&fh(e,"soda"),ct.playPropSfx("vending"),nn("Bought a chilled voxel soda from 24H Mart!",2.6);return}if(s.type==="boombox"){s.active=!s.active,s.label=s.active?"Stop lo-fi street beat":"Play lo-fi street beat",ct.setBoomboxEnabled(s.active),ct.playPropSfx("select"),s.active||s.ledMat.color.set("#525866"),nn(s.active?"Park boombox playing chill lo-fi street beat!":"Park boombox paused.",2.6);return}if(s.type==="crosswalk"){s.isWalkGreen=!s.isWalkGreen,s.isWalkGreen?(s.redMat.color.set("#4a1c1c"),s.greenMat.color.set("#3dff9e").multiplyScalar(1.7),nn("Crosswalk signal turned GREEN. Safe to cross!",2.4)):(s.redMat.color.set("#ff4040").multiplyScalar(1.7),s.greenMat.color.set("#224234"),nn("Crosswalk signal switched back to RED.",2.2)),ct.playPropSfx("crosswalk");return}if(s.type==="arcade"){const t=["#5ef0ff","#ff70d9","#ffe159","#6eff8d"],n=t[Math.floor(Math.random()*t.length)];s.screenMat.color.set(n).multiplyScalar(1.35),ct.playPropSfx("arcade"),nn("Metro Arcade: New high-score chime unlocked!",2.4);return}s.type==="fountain"&&(ct.playPropSfx("fountain"),s.jet&&(s.jet.scale.y=1.6),nn("Tossed a lucky coin into Fountain Park!",2.4))}function zd(s){Vn[s]&&(S.poseKey=s,Fd.forEach(e=>{const t=e.dataset.pose===s;e.classList.toggle("is-active",t),e.setAttribute("aria-pressed",String(t))}))}function tc(s){const e=s==="night"?"night":"dusk";S.mood=e,io.dataset.mood=e,Vt&&Vt.setMood(e),Et&&Et.setMood(e),ec&&(ec.toneMappingExposure=e==="night"?1.08:1.14),ct.setMood(e),Od.forEach(t=>{const n=t.dataset.mood===e;t.classList.toggle("is-active",n),t.setAttribute("aria-pressed",String(n))})}function tr(){ct.stopVoiceLine(),S.activeDialogue=null,bd.hidden=!0}function Ac(s){if(!s||!s.lines||s.lines.length===0)return;tn();const e=s.lineIndex%s.lines.length,t=s.lines[e];ct.playVoiceLine(s.id,e,t),S.activeDialogue={actor:s,fullText:t,shownChars:0,charTimer:0},pM.textContent=s.name,mM.textContent=s.role,gM.textContent=`${e+1} / ${s.lines.length}`,Tc.textContent="",Td.textContent=e+1<s.lines.length?"Next [E]":"Done [E]",bd.hidden=!1,Oi.hidden=!0}function nc(){const s=S.activeDialogue;if(s){if(s.shownChars<s.fullText.length){s.shownChars=s.fullText.length,Tc.textContent=s.fullText;return}s.actor.lineIndex=(s.actor.lineIndex+1)%s.actor.lines.length,s.actor.lineIndex===0?tr():Ac(s.actor)}}function Gd(s){if(!s||!Et)return;tn(),Et.triggerCarRev(s.id);const e=S.activeChar==="duo"?new I(0,1.2,0):S.playerPos;ct.playCarRev(s.carId,s.pos,e),nn(`${s.name} (${s.engineSpec})`,3.6)}function Vd(s){const e=s==="first"?"first":"third";S.driveViewMode=e,S.fpLookYaw=0,S.fpLookPitch=0;const t=e==="first";if(Pr&&(Pr.textContent=t?"3rd Person [C]":"1st Person [C]",Pr.setAttribute("aria-pressed",String(t)),Pr.classList.toggle("is-active",t)),S.drivingCar){const n=S.drivingCar,i=S.activeChar==="cobalt"?un:hn;if(i&&(i.root.visible=!t),Ka(n.instance,t),Tt)if(t){const r=n.instance.spec.cockpit.wheelPos;n.instance.bodyPivot.add(Tt.root),Tt.root.position.set(r[0],r[1],r[2]),Tt.root.rotation.set(0,0,0),Tt.setCharacter(S.activeChar),Tt.setDriveSide(r[0]>=0),Tt.setCarAccent(n.instance.spec.accentColor),Tt.root.visible=!0}else Tt.root.visible=!1,Tt.root.parent&&Tt.root.parent.remove(Tt.root)}else Tt&&(Tt.root.visible=!1,Tt.root.parent&&Tt.root.parent.remove(Tt.root))}function ph(){S.drivingCar&&(Vd(S.driveViewMode==="first"?"third":"first"),ct.playUiChime("select"),nn(S.driveViewMode==="first"?"First-Person Cockpit view active. Drag to glance around, press C for 3rd person.":"Third-Person Chase view active. Press C for cockpit view.",2.2))}function Hd(s){S.driveHudMinimized=!!s,ns&&S.drivingCar&&(ns.hidden=S.driveHudMinimized),Cr&&(Cr.textContent=S.driveHudMinimized?"Show UI [U]":"Hide UI [U]",Cr.setAttribute("aria-expanded",String(!S.driveHudMinimized)),Cr.classList.toggle("is-active",S.driveHudMinimized))}function mh(){S.drivingCar&&(Hd(!S.driveHudMinimized),ct.playUiChime("select"))}function gh(){S.drivingCar&&(tn(),S.highBeams=!S.highBeams,gi&&(gi.textContent=S.highBeams?"High Beams [L]":"Beams [L]",gi.setAttribute("aria-pressed",String(S.highBeams)),gi.classList.toggle("is-active",S.highBeams)),ct.playUiChime("select"),nn(S.highBeams?"Xenon High Beams ON.":"Low Beams active.",1.8))}function Wd(s){if(!s||!Et||S.activeChar==="duo")return;const e=S.activeChar==="cobalt"?un:hn;if(!e)return;tn(),tr(),S.sittingProp&&lr(),wc(),S.drivingCar=s,S.highBeams=S.mood==="night",s.speed=0,s.steerAngle=0,s.driftSlip=0,s.pitch=0,s.roll=0,s.gear=1,s.rpmNorm=.14,s.braking=!1,Et.setDrivenSlot(s.id),s.instance.driverSeatMount.add(e.root),e.root.position.set(0,0,0),e.root.rotation.set(0,0,0),e.root.scale.setScalar(.64),e.root.visible=!0,qt&&(qt.visible=!1),Oi.hidden=!0,er&&(Ed.textContent="0",wd.textContent="N",Ad.style.width="14%",Rd.hidden=!0,er.hidden=!1),ns&&(xM.textContent=`${s.name} (${s.engineSpec.split("|")[0].trim()})`,Pd.textContent="0",Ld.textContent="N",Id.style.width="14%",Dd.textContent="900 RPM",Cd.hidden=!0),Hd(window.innerWidth<=1140?!0:S.driveHudMinimized),gi&&(gi.textContent=S.highBeams?"High Beams [L]":"Beams [L]",gi.setAttribute("aria-pressed",String(S.highBeams)),gi.classList.toggle("is-active",S.highBeams)),Ln&&(Ln.textContent="Drift",Ln.setAttribute("aria-label","Handbrake drift")),S.targetYaw=s.rotY+Math.PI,S.orbitYaw=za(S.orbitYaw,S.targetYaw,.45),S.targetDist=8.9,S.targetPitch=.22,Vd(S.driveViewMode);const t=S.activeChar==="cobalt"?"Cobalt":"Violet";ja.textContent=`Driving ${s.shortName} as ${t}: W/S gas, A/D steer, Shift Sport+, Space drift, C 1st person, L beams, E exit`,ct.startDrivingAudio(s.carId),nn(`Driving ${s.name}. Press C for 1st-Person Cockpit, Shift for Sport+, L for High Beams.`,3.4)}function so(s=!1){if(!S.drivingCar)return;const e=S.drivingCar,t=S.activeChar==="cobalt"?un:hn;if(Ka(e.instance,!1),Tt&&(Tt.root.visible=!1,Tt.root.parent&&Tt.root.parent.remove(Tt.root)),Us&&Us.syncToCar(null,S.mood,!1),Fr&&(Fr.style.opacity="0"),e.speed=0,e.steerAngle=0,e.driftSlip=0,e.pitch=0,e.roll=0,e.braking=!1,S.drivingCar=null,S.keys.handbrake=!1,Et&&Et.setDrivenSlot(null),ct.stopDrivingAudio(),ns&&(ns.hidden=!0),er&&(er.hidden=!0),Ln&&(Ln.textContent="Jump",Ln.setAttribute("aria-label","Jump")),t&&Vr){Vr.add(t.root),t.root.scale.setScalar(1),t.root.visible=!0;const n=e.instance.dimensions.width*.5+1.05,i=[[Math.cos(e.rotY)*n,-Math.sin(e.rotY)*n],[-Math.cos(e.rotY)*n,Math.sin(e.rotY)*n],[-Math.sin(e.rotY)*(e.instance.dimensions.length*.5+1.2),-Math.cos(e.rotY)*(e.instance.dimensions.length*.5+1.2)]];let r={x:e.pos.x+i[0][0],z:e.pos.z+i[0][1]};for(let a=0;a<i.length;a++){const o=e.pos.x+i[a][0],l=e.pos.z+i[a][1],c=Vt?Vt.resolveMovement(o,l,.42):{x:o,z:l},h=Et?Et.resolveCarObstacles(c.x,c.z,.42,null):c;if(Math.hypot(h.x-o,h.z-l)<.35){r=h;break}r=h}S.playerPos.set(r.x,0,r.z),S.playerYaw=e.rotY,S.playerVelY=0,S.isGrounded=!0,t.root.position.copy(S.playerPos),t.root.rotation.y=S.playerYaw}if(S.activeChar!=="duo"){qt&&(qt.visible=!0),S.targetDist=5.4,S.targetPitch=.24;const n=S.activeChar==="cobalt"?"Cobalt":"Violet";ja.textContent=`Playing ${n}: WASD move, Shift sprint, Space jump, E drive car or interact, R rev nearby car`}s||(ct.playPropSfx("select"),nn(`Parked ${e.shortName}. Press E nearby to drive again.`,2.2))}function _h(){if(S.drivingCar){so(!1);return}if(S.activeDialogue){nc();return}if(S.sittingProp){lr(),nn("Stood up from bench.",1.5);return}S.nearbyTarget&&(S.nearbyTarget.kind==="npc"?Ac(S.nearbyTarget.data):S.nearbyTarget.kind==="prop"?kd(S.nearbyTarget.data):S.nearbyTarget.kind==="car"&&Wd(S.nearbyTarget.data))}function $a(s){tn(),tr(),S.drivingCar&&so(!0),S.sittingProp=null,wc(),S.activeChar=s;const e=s==="cobalt"||s==="violet";if(io.dataset.mode=e?"explore":"showcase",Nd.forEach(t=>{const n=t.dataset.select===s;t.classList.toggle("is-active",n),t.setAttribute("aria-pressed",String(n))}),lh&&lh.classList.toggle("is-dimmed",e),vM.hidden=!e,e){const t=s==="cobalt"?un:hn,n=s==="cobalt"?hn:un;if(t){const r=s==="cobalt"?-.95:.95;S.playerPos.set(r,0,.85),S.playerYaw=0,S.playerVelY=0,S.isGrounded=!0,t.root.position.copy(S.playerPos),t.root.rotation.y=S.playerYaw}if(n){const r=s==="cobalt"?Vn[S.poseKey].purple:Vn[S.poseKey].blue;n.root.position.set(r.pos[0],0,r.pos[2])}S.targetDist=5.2,S.targetPitch=.24,S.targetYaw=Math.PI,S.orbitYaw=S.targetYaw,qt&&(qt.visible=!0,qt.material.color.set(s==="cobalt"?"#3b9eff":"#a078ff"));const i=s==="cobalt"?"Cobalt":"Violet";S.currentZone="Times Plaza Center",ql.innerHTML=`Times Plaza Center (0, 0)<br />Exploring as ${i}`,ja.textContent=`Playing ${i}: WASD move, Shift sprint, Space jump, E drive car or interact, R rev nearby car`,ch.textContent=`Explore or drive Aventador V12, Audi R8 V10, and KUHL GR Supras across the 2000x2000 Manhattan metropolis as ${i}.`,ct.playUiChime("select")}else Et&&Et.clearCenterPlazaCars(),S.targetYaw=.06,S.targetPitch=.16,S.targetDist=5.4,qt&&(qt.visible=!1),Oi.hidden=!0,es.hidden=!0,ql.innerHTML="Midtown Metropolis 2000x2000<br />Select Cobalt or Violet to explore",ja.textContent="Drag to orbit 360 deg, click Cobalt or Violet to explore & drive, or click a parked supercar to rev it",ch.textContent="Manhattan-inspired 2000x2000 metropolis with driveable Aventador V12, Audi R8 V10, and KUHL GR Supras plus authentic engine acoustics.",ct.playUiChime("select")}function FM(){S.motionEnabled=!S.motionEnabled;const s=S.motionEnabled?"Pause motion":"Resume motion";$l.forEach(e=>{e&&(e.textContent=s,e.setAttribute("aria-pressed",String(!S.motionEnabled)),e.classList.toggle("is-active",!S.motionEnabled))})}function OM(){S.soundEnabled=!S.soundEnabled,ct.setEnabled(S.soundEnabled,!0),ct.setMood(S.mood),Bd()}function Ps(s){Qi.hidden=!s,jl.setAttribute("aria-expanded",String(s))}function vh(){if(!(S.activeChar==="duo"||S.activeDialogue)){if(S.sittingProp){lr();return}S.isGrounded&&(tn(),S.playerVelY=6.2,S.isGrounded=!1,ct.playJump())}}function BM(s){return s==="cobalt"&&un?{...Jl.cobalt,rig:un}:s==="violet"&&hn?{...Jl.violet,rig:hn}:Et&&Et.npcs.find(e=>e.id===s)||null}function kM(s,e){if(!Ql||!Vr||dn?.isActive())return;const t=Is.getBoundingClientRect(),n=new Ke((s-t.left)/t.width*2-1,-((e-t.top)/t.height)*2+1),i=new lm;i.setFromCamera(n,Ql);const r=i.intersectObjects(Vr.children,!0);for(let a=0;a<r.length;a++){const o=r[a].object,l=o.userData?.heroId,c=o.userData?.interactId,h=o.userData?.propId,d=o.userData?.carShowcaseId;if(d&&Et){const f=Et.parkedCars.find(p=>p.id===d);if(f){S.activeChar!=="duo"&&!S.drivingCar&&f.pos.distanceTo(S.playerPos)<6.8?Wd(f):S.drivingCar||Gd(f);return}}if(S.activeChar==="duo"&&(l==="cobalt"||l==="violet")){$a(l);return}if(S.activeChar!=="duo"&&c&&c!==S.activeChar){const f=BM(c);if(f&&f.rig.root.position.distanceTo(S.playerPos)<5){Ac(f);return}}if(S.activeChar!=="duo"&&h&&Vt){const f=Vt.getAllInteractProps().find(p=>p.id===h);if(f&&f.pos.distanceTo(S.playerPos)<f.radius+1.5){kd(f);return}}}}function zM(){if(!dn)return;Qi.hidden||Ps(!1),tr(),S.sittingProp&&lr();const s=S.activeChar,e=S.mood,t=S.poseKey;S.drivingCar&&so(!0),qt&&(qt.visible=!1),io.dataset.mode="cinematic",Ec.forEach(n=>{n&&(n.classList.add("is-active"),n.setAttribute("aria-pressed","true"))}),dn.start({activeChar:s,mood:e,poseKey:t})}function GM(){Nd.forEach(e=>{e.addEventListener("click",()=>{$a(e.dataset.select),Qi.hidden||Ps(!1)})}),Fd.forEach(e=>{e.addEventListener("click",()=>{zd(e.dataset.pose),S.activeChar!=="duo"&&$a("duo"),Qi.hidden||Ps(!1)})}),Od.forEach(e=>{e.addEventListener("click",()=>{tc(e.dataset.mood),Qi.hidden||Ps(!1)})}),Ec.forEach(e=>e?.addEventListener("click",zM)),$l.forEach(e=>e?.addEventListener("click",FM)),Ud.forEach(e=>e?.addEventListener("click",OM)),S.motionEnabled||$l.forEach(e=>{e&&(e.textContent="Resume motion",e.setAttribute("aria-pressed","true"),e.classList.add("is-active"))}),jl.addEventListener("click",e=>{e.stopPropagation(),Ps(Qi.hidden)}),Oi.addEventListener("click",_h),Td.addEventListener("click",nc),_M.addEventListener("click",tr),Pr?.addEventListener("click",ph),gi?.addEventListener("click",gh),Cr?.addEventListener("click",mh),yM?.addEventListener("click",()=>so(!1)),MM?.addEventListener("click",()=>{tn(),ct.playSoftHorn()}),NM.forEach(e=>{const t=e.dataset.move,n=i=>{tn(),S.keys[t]=i,e.classList.toggle("is-pressed",i)};e.addEventListener("pointerdown",i=>{i.preventDefault(),e.setPointerCapture(i.pointerId),n(!0)}),e.addEventListener("pointerup",()=>n(!1)),e.addEventListener("pointercancel",()=>n(!1))}),Ln.addEventListener("pointerdown",e=>{e.preventDefault(),S.drivingCar?(tn(),S.keys.handbrake=!0,Ln.classList.add("is-pressed")):vh()}),Ln.addEventListener("pointerup",()=>{S.keys.handbrake=!1,Ln.classList.remove("is-pressed")}),Ln.addEventListener("pointercancel",()=>{S.keys.handbrake=!1,Ln.classList.remove("is-pressed")}),window.addEventListener("keydown",e=>{const t=e.code;if(t==="Escape"){if(dn?.isActive()){dn.stop();return}if(S.activeDialogue){tr();return}Qi.hidden||(Ps(!1),jl.focus());return}if(dn?.isActive()){t==="KeyR"?(e.preventDefault(),dn.replay()):t==="KeyH"&&(e.preventDefault(),dn.toggleCleanFrame());return}if(t==="KeyE"||t==="KeyF"&&S.drivingCar){(S.drivingCar||S.activeDialogue||S.sittingProp||S.activeChar!=="duo"&&S.nearbyTarget)&&(e.preventDefault(),_h());return}if(t==="KeyR"&&!S.drivingCar&&!S.activeDialogue&&S.nearbyTarget?.kind==="car"){e.preventDefault(),Gd(S.nearbyTarget.data);return}if(t==="KeyH"&&S.drivingCar){e.preventDefault(),tn(),ct.playSoftHorn();return}if(t==="KeyC"&&S.drivingCar){e.preventDefault(),ph();return}if(t==="KeyL"&&S.drivingCar){e.preventDefault(),gh();return}if(t==="KeyU"&&S.drivingCar){e.preventDefault(),mh();return}if(t==="KeyG"&&S.drivingCar){e.preventDefault(),tn(),Tt&&Tt.triggerGearShift(!0),ct.playGearShift(S.drivingCar.carId,!0,S.keys.sprint),Et&&Et.triggerShiftFlame(S.drivingCar.id,.22);return}if(t==="Space"){if(S.drivingCar){e.preventDefault(),tn(),S.keys.handbrake=!0;return}if(S.activeDialogue){e.preventDefault(),nc();return}S.activeChar!=="duo"&&(e.preventDefault(),vh());return}t==="KeyW"||t==="ArrowUp"?(tn(),S.keys.forward=!0):t==="KeyS"||t==="ArrowDown"?(tn(),S.keys.backward=!0):t==="KeyA"||t==="ArrowLeft"?(tn(),S.keys.left=!0):t==="KeyD"||t==="ArrowRight"?(tn(),S.keys.right=!0):(t==="ShiftLeft"||t==="ShiftRight")&&(S.keys.sprint=!0)}),window.addEventListener("keyup",e=>{const t=e.code;t==="KeyW"||t==="ArrowUp"?S.keys.forward=!1:t==="KeyS"||t==="ArrowDown"?S.keys.backward=!1:t==="KeyA"||t==="ArrowLeft"?S.keys.left=!1:t==="KeyD"||t==="ArrowRight"?S.keys.right=!1:t==="ShiftLeft"||t==="ShiftRight"?S.keys.sprint=!1:t==="Space"&&(S.keys.handbrake=!1)}),window.addEventListener("blur",()=>{S.keys.forward=!1,S.keys.backward=!1,S.keys.left=!1,S.keys.right=!1,S.keys.sprint=!1,S.keys.handbrake=!1}),Is.addEventListener("pointerdown",e=>{dn?.isActive()||(S.isOrbiting=!0,S.pointerDownX=e.clientX,S.pointerDownY=e.clientY,S.lastPointerX=e.clientX,S.lastPointerY=e.clientY,S.pointerMoved=!1,Is.setPointerCapture(e.pointerId))}),window.addEventListener("pointermove",e=>{if(S.pointerX=e.clientX/window.innerWidth*2-1,S.pointerY=e.clientY/window.innerHeight*2-1,!S.isOrbiting)return;const t=e.clientX-S.lastPointerX,n=e.clientY-S.lastPointerY;Math.hypot(e.clientX-S.pointerDownX,e.clientY-S.pointerDownY)>6&&(S.pointerMoved=!0),S.lastPointerX=e.clientX,S.lastPointerY=e.clientY,S.drivingCar&&S.driveViewMode==="first"?(S.fpLookYaw=Ae.clamp(S.fpLookYaw-t*.006,-1.45,1.45),S.fpLookPitch=Ae.clamp(S.fpLookPitch-n*.0045,-.58,.42)):(S.targetYaw-=t*.0075,S.targetPitch=Ae.clamp(S.targetPitch+n*.005,.04,.72))});const s=e=>{S.isOrbiting&&!S.pointerMoved&&e&&typeof e.clientX=="number"&&kM(e.clientX,e.clientY),S.isOrbiting=!1};Is.addEventListener("pointerup",s),Is.addEventListener("pointercancel",()=>{S.isOrbiting=!1}),window.addEventListener("wheel",e=>{S.targetDist=Ae.clamp(S.targetDist+e.deltaY*.003,2.8,16)},{passive:!0}),fM.addEventListener("click",()=>{Kl.hidden=!0,Ds.classList.remove("is-hidden"),Ds.hidden=!1,Xd()})}function VM(s,e,t,n,i){const r=Math.min(1,e*12),a=!!S.heldItemType;if(S.sittingProp){const o=S.motionEnabled?Math.sin(t*1.3)*.025:0,l=S.motionEnabled?Math.sin(t*.65)*.25:0;s.pelvis.position.y=Ae.lerp(s.pelvis.position.y,.56,r),s.torso.rotation.set(Ae.lerp(s.torso.rotation.x,-.08+o,r),0,0),s.head.rotation.set(.04,l,0),s.leftLeg.rotation.x=Ae.lerp(s.leftLeg.rotation.x,-1.42,r),s.leftKnee.rotation.x=Ae.lerp(s.leftKnee.rotation.x,1.38,r),s.rightLeg.rotation.x=Ae.lerp(s.rightLeg.rotation.x,-1.36,r),s.rightKnee.rotation.x=Ae.lerp(s.rightKnee.rotation.x,1.28+o*2,r),s.leftArm.rotation.set(-.32,0,-.18),s.leftElbow.rotation.x=-.52,s.rightArm.rotation.set(a?-.78:-.28,a?.16:0,.18),s.rightElbow.rotation.x=a?-.82:-.48;return}if(!S.isGrounded){s.pelvis.position.y=Ae.lerp(s.pelvis.position.y,.78,r),s.torso.rotation.set(Ae.lerp(s.torso.rotation.x,.08,r),0,0),s.head.rotation.set(.04,0,0),s.leftLeg.rotation.x=Ae.lerp(s.leftLeg.rotation.x,-.42,r),s.leftKnee.rotation.x=Ae.lerp(s.leftKnee.rotation.x,.65,r),s.rightLeg.rotation.x=Ae.lerp(s.rightLeg.rotation.x,.28,r),s.rightKnee.rotation.x=Ae.lerp(s.rightKnee.rotation.x,.32,r),s.leftArm.rotation.set(Ae.lerp(s.leftArm.rotation.x,-.55,r),0,-.25),s.rightArm.rotation.set(a?-.75:Ae.lerp(s.rightArm.rotation.x,-.55,r),0,.22),s.leftElbow.rotation.x=-.35,s.rightElbow.rotation.x=a?-.82:-.35;return}if(n>.05){const o=i?11.4:8;S.walkCycle+=e*o;const l=Math.sin(S.walkCycle),c=i?.85:.62,h=Math.abs(Math.cos(S.walkCycle))*(i?.055:.032),d=Math.floor(S.walkCycle/Math.PI);if(d!==S.lastStepHalf){S.lastStepHalf=d;const f=Vt?Vt.getSurfaceType(S.playerPos.x,S.playerPos.z):"stone";ct.playFootstep(f,i)}s.pelvis.position.y=Ae.lerp(s.pelvis.position.y,.75+h,r),s.torso.rotation.set(Ae.lerp(s.torso.rotation.x,i?.14:.05,r),l*.06,0),s.head.rotation.set(.02,-l*.04,0),s.leftLeg.rotation.x=l*c,s.leftKnee.rotation.x=Math.max(0,-l*c*.72),s.rightLeg.rotation.x=-l*c,s.rightKnee.rotation.x=Math.max(0,l*c*.72),s.leftArm.rotation.set(-l*c*.85,0,-.08),s.leftElbow.rotation.x=-.2-Math.max(0,l*.35),a?(s.rightArm.rotation.set(-.62+l*.12,.12,.14),s.rightElbow.rotation.x=-.82):(s.rightArm.rotation.set(l*c*.85,0,.08),s.rightElbow.rotation.x=-.2-Math.max(0,-l*.35))}else{const o=S.motionEnabled?Math.sin(t*1.7)*.014:0;s.pelvis.position.y=Ae.lerp(s.pelvis.position.y,.75+o*.3,r),s.torso.rotation.set(Ae.lerp(s.torso.rotation.x,o,r),Ae.lerp(s.torso.rotation.y,0,r),0),s.head.rotation.set(.02,S.motionEnabled?Math.sin(t*.8)*.08:0,0),s.leftLeg.rotation.x=Ae.lerp(s.leftLeg.rotation.x,-.04,r),s.leftKnee.rotation.x=Ae.lerp(s.leftKnee.rotation.x,.06,r),s.rightLeg.rotation.x=Ae.lerp(s.rightLeg.rotation.x,.04,r),s.rightKnee.rotation.x=Ae.lerp(s.rightKnee.rotation.x,.06,r),s.leftArm.rotation.set(Ae.lerp(s.leftArm.rotation.x,.04+o,r),0,-.1),s.leftElbow.rotation.x=Ae.lerp(s.leftElbow.rotation.x,-.22,r),a?(s.rightArm.rotation.set(-.68-o,.14,.14),s.rightElbow.rotation.x=-.84):(s.rightArm.rotation.set(Ae.lerp(s.rightArm.rotation.x,-.04-o,r),0,.1),s.rightElbow.rotation.x=Ae.lerp(s.rightElbow.rotation.x,-.22,r))}}async function Xd(){const s=new URLSearchParams(window.location.search).get("tiktok")==="1";let e;try{e=new Xv({canvas:Is,antialias:!0,powerPreference:"high-performance",preserveDrawingBuffer:s})}catch{oh.textContent="WebGL is unavailable or blocked in this browser.",Ds.hidden=!0,Kl.hidden=!1;return}e.setPixelRatio(s?1:Math.min(window.devicePixelRatio,2)),e.setSize(window.innerWidth,window.innerHeight),e.shadowMap.enabled=!0,e.shadowMap.type=Mh,e.toneMapping=sc,e.toneMappingExposure=1.14,ec=e;const t=new xp;Vr=t;const n=new fn(44,window.innerWidth/window.innerHeight,.03,560);n.position.set(.3,1.9,5.4),t.add(n),Ql=n;const i=new Zv(e);i.addPass(new Jv(t,n));const r=new Qs(new Ke(window.innerWidth,window.innerHeight),.34,.5,.92);i.addPass(r),i.addPass(new tx),Vt=mx(t,e),Vt.setMood(S.mood),Us=sM(t);let a,o,l={};const c=e.capabilities.getMaxAnisotropy();try{[a,o,l]=await Promise.all([Zu("./skins/character-blue.png"),Zu("./skins/character-purple.png"),rM((u,_,M)=>{ah&&(ah.textContent=`Loading sports cars (${u}/${_}): ${M}`)},c)])}catch{oh.textContent="Could not load one or both character skin PNG files.",Ds.hidden=!0,Kl.hidden=!1;return}Tt=ax({cobalt:a,violet:o}),un=Hl(a,{extrudeOverlay:!0,bumpScale:.022,envMapIntensity:1.05}),hn=Hl(o,{extrudeOverlay:!0,bumpScale:.022,envMapIntensity:1.05}),dh(un,"cobalt"),dh(hn,"violet"),t.add(un.root,hn.root),pi(un,Vn.standoff.blue,1,0,!1),pi(hn,Vn.standoff.purple,1,0,!1);const h=new vc(.46,.56,28);h.rotateX(-Math.PI/2),qt=new de(h,new At({color:"#3b9eff",transparent:!0,opacity:.65,depthWrite:!1})),qt.position.y=.02,qt.visible=!1,t.add(qt),Et=uM(t,l),Et.setMood(S.mood),dn=dM({overlayEl:SM,collageEl:bM,flashEl:TM,titleWrapEl:EM,titleKickerEl:wM,titleMainEl:AM,titleSubEl:RM,progressFillEl:CM,timecodeEl:PM,chapterEl:LM,replayBtn:IM,cleanBtn:DM,exitBtn:UM,speedLinesEl:Fr,camera:n,bloomPass:r,cityRef:Vt,lifeRef:Et,cobaltRig:un,violetRig:hn,fpCockpit:Tt,activeCarLightRig:Us,audio:ct,prefersReducedMotion:Zl,onSetMood:u=>tc(u),onExitComplete:u=>{Ec.forEach(_=>{_&&(_.classList.remove("is-active"),_.setAttribute("aria-pressed","false"))}),tc(u?.mood||"dusk"),zd(u?.poseKey||"standoff"),$a(u?.activeChar||"duo")}}),Ds.classList.add("is-hidden"),setTimeout(()=>{Ds.hidden=!0},360);const d=()=>{const u=window.innerWidth,_=window.innerHeight;n.aspect=u/_,n.updateProjectionMatrix(),e.setSize(u,_),i.setSize(u,_),r.setSize(u,_)};window.addEventListener("resize",d);const f=new cd,p=new I;function g(u,_,M,v){u.pelvis.position.y=.52,u.torso.rotation.set(-.14,0,-_*.08),u.head.rotation.set(.02,_*.24+(S.motionEnabled?Math.sin(v*1.1)*.04:0),-_*.05),u.leftLeg.rotation.x=-1.35,u.leftKnee.rotation.x=1.18,u.rightLeg.rotation.x=-1.32,u.rightKnee.rotation.x=1.14,u.leftArm.rotation.set(-1.12-_*.16,.18,-.14),u.leftElbow.rotation.x=-.32,u.rightArm.rotation.set(-1.12+_*.16,-.18,.14),u.rightElbow.rotation.x=-.32}function x(u,_,M,v){const A=u.drivingSpec,P=S.keys.forward?1:0,C=S.keys.backward?1:0,D=(S.keys.left?1:0)-(S.keys.right?1:0),b=S.keys.sprint,y=S.keys.handbrake,R=b?A.sportSpeed:A.maxSpeed,w=A.accel*(b?1.28:1);if(u.braking=!1,S.motionEnabled){if(P>0)if(u.speed<-.6)u.speed=Math.min(0,u.speed+A.brake*M),u.braking=!0;else{const we=Math.max(.28,1-Math.max(0,u.speed)/(R*1.32));u.speed=Math.min(R,u.speed+w*(b?1.38:1.08)*we*M)}else if(C>0)u.speed>.8?(u.speed=Math.max(0,u.speed-A.brake*M),u.braking=!0):u.speed=Math.max(-A.reverseMax,u.speed-w*.65*M);else{const we=(4.6+Math.abs(u.speed)*.14)*M;Math.abs(u.speed)<=we?u.speed=0:u.speed-=Math.sign(u.speed)*we}if(y){u.braking=!0;const we=(16.5+Math.abs(u.speed)*.28)*M;Math.abs(u.speed)<=we?u.speed=0:u.speed-=Math.sign(u.speed)*we}u.steerAngle=Ae.lerp(u.steerAngle,D,Math.min(1,M*8.5));const U=Math.abs(u.speed),N=Math.min(1,U/6)*(1-Math.min(.55,U/135)),z=y&&U>8?1.52:1,G=u.speed>=-.15?1:-1;u.rotY+=u.steerAngle*A.turnRate*N*z*G*M;const X=y&&U>7.5?u.steerAngle*.84:u.steerAngle*Math.min(.24,U/125);u.driftSlip=Ae.lerp(u.driftSlip,X,Math.min(1,M*6.5));const k=U>42?2:1,$=M/k;let Z=99,se=!1,_e=!1;for(let we=0;we<k;we++){const je=u.rotY-u.driftSlip*.28;let F=u.pos.x+Math.sin(je)*u.speed*$,St=u.pos.z+Math.cos(je)*u.speed*$;const We=Vt.resolveMovement(F,St,1.55);Z=Math.min(Z,We.distToEdge),We.hitBarrier&&(_e=!0),Math.hypot(We.x-F,We.z-St)>.03&&(se=!0),F=We.x,St=We.z;const Je=u.instance.dimensions.length*.34,xe=Math.sin(u.rotY),rt=Math.cos(u.rotY);for(const L of[1,-1]){const T=F+xe*Je*L,Y=St+rt*Je*L,te=Vt.resolveMovement(T,Y,1.15);Z=Math.min(Z,te.distToEdge);const le=te.x-T,ee=te.z-Y;Math.hypot(le,ee)>.025&&(F+=le*.72,St+=ee*.72,se=!0)}const Ie=Et.resolveCarObstacles(F,St,1.55,u.id);Ie.hit&&(F=Ie.x,St=Ie.z,se=!0),u.pos.set(F,0,St)}_e&&(nn("District perimeter reached. Turn back into Midtown avenues.",1.8),S.barrierCooldown<=0&&(ct.playUiChime("barrier"),S.barrierCooldown=.7)),se&&(Math.abs(u.speed)>8&&S.bumpCooldown<=0&&(ct.playCarBump(Math.min(1,Math.abs(u.speed)/48)),S.bumpCooldown=.45),u.speed*=.64);const Ne=u.braking&&u.speed>2?.036:P>0&&u.speed>.5?-.026*(b?1.25:1):0,K=-u.steerAngle*Math.min(1,U/34)*.046;u.pitch=Ne,u.roll=K;const ie=u.gear;let ne=ie,he=.12;if(u.speed<-.5)ne=-1,he=Math.min(.85,.18+Math.abs(u.speed)/A.reverseMax*.65);else if(U<.4&&P===0)ne=0,he=.11+Math.sin(v*4.5)*.015;else{const je=Math.min(.999,U/R)*A.gears;ne=Math.max(1,Math.min(A.gears,Math.floor(je)+1));const F=je-Math.floor(je);he=Math.min(1,.24+F*.72+(P>0?.06:-.05))}if(ne!==ie){const we=ne>ie;Tt&&(ne>=1||ne===-1)&&Tt.triggerGearShift(we),we&&ie>=1&&P>0?(ct.playGearShift(u.carId,!0,b),Et.triggerShiftFlame(u.id,u.carId==="aventador"?.24:.16)):!we&&ne>=1&&U>14&&(ct.playGearShift(u.carId,!1,b),(u.carId==="aventador"||u.carId==="supra-2025")&&Et.triggerShiftFlame(u.id,.14))}if(u.gear=ne,u.rpmNorm=Ae.lerp(u.rpmNorm,Math.max(.1,he),Math.min(1,M*11)),!S.isOrbiting&&U>4.5)if(S.driveViewMode==="first")S.fpLookYaw=Ae.lerp(S.fpLookYaw,0,Math.min(1,M*2.4)),S.fpLookPitch=Ae.lerp(S.fpLookPitch,0,Math.min(1,M*2.4));else{const we=u.speed>=0?u.rotY+Math.PI:u.rotY;S.targetYaw=za(S.targetYaw,we,Math.min(1,M*4.2))}else if(!S.isOrbiting&&U>1.2&&S.driveViewMode==="third"){const we=u.speed>=0?u.rotY+Math.PI:u.rotY;S.targetYaw=za(S.targetYaw,we,Math.min(1,M*4.2))}const Ue=Math.min(1,U/A.sportSpeed);!S.isOrbiting&&S.driveViewMode==="third"&&(S.targetDist=Ae.lerp(S.targetDist,8.6+Ue*2.2,Math.min(1,M*3.8)));const ze=Math.round(U*3.62),ke=u.gear===-1?"R":u.gear===0?"N":String(u.gear),Ze=`${Math.round(Math.max(8,Math.min(100,u.rpmNorm*100)))}%`;if(er&&!er.hidden&&(Ed.textContent=String(ze),wd.textContent=ke,Ad.style.width=Ze,Rd.hidden=!b),ns&&!ns.hidden){const we=Math.round(850+u.rpmNorm*(A.redlineRpm-850));Pd.textContent=String(ze),Ld.textContent=ke,Id.style.width=Ze,Dd.textContent=`${we.toLocaleString()} RPM`,Cd.hidden=!b}if(Fr){const we=S.motionEnabled&&!Zl?Math.max(0,Math.min(.62,(U-42)/52*.62)):0;Fr.style.opacity=we.toFixed(3)}return ct.updateDrivingAudio(u.carId,u.rpmNorm,P,U,Math.abs(u.driftSlip),b,S.motionEnabled),S.playerPos.copy(u.pos),S.driveViewMode==="third"&&g(_,u.steerAngle,Ue,v),Tt&&S.driveViewMode==="first"&&Tt.update(M,v,u.steerAngle,u.rpmNorm,Ue,S.motionEnabled,S.mood),Z}return ct.updateDrivingAudio(u.carId,.1,0,0,0,!1,!1),g(_,0,0,v),Tt&&S.driveViewMode==="first"&&Tt.update(0,v,0,.12,0,!1,S.mood),99}function m(){requestAnimationFrame(m);const u=Math.min(f.getDelta(),.05),_=f.elapsedTime;if(dn&&dn.isActive()){dn.update(u,_),i.render();return}const M=S.activeChar==="cobalt"||S.activeChar==="violet";if(S.activeDialogue){const b=S.activeDialogue;if(b.shownChars<b.fullText.length){b.charTimer+=u*28;const y=Math.min(b.fullText.length,Math.floor(b.charTimer));y>b.shownChars&&(b.shownChars=y,Tc.textContent=b.fullText.slice(0,b.shownChars))}}let v=99;if(M){const b=S.activeChar==="cobalt"?un:hn,y=S.activeChar==="cobalt"?hn:un,R=S.activeChar==="cobalt"?Vn[S.poseKey].purple:Vn[S.poseKey].blue;if(pi(y,R,1-Math.exp(-u*7),_+1.2,S.motionEnabled),S.drivingCar)v=x(S.drivingCar,b,u,_),Oi.hidden=!0,p.set(S.drivingCar.pos.x,1.45,S.drivingCar.pos.z);else{let k=0;const $=S.keys.sprint;if(!S.activeDialogue){const _e=(S.keys.forward?1:0)-(S.keys.backward?1:0),Ne=(S.keys.right?1:0)-(S.keys.left?1:0);if(Ne!==0||_e!==0){S.sittingProp&&lr();const K=-Math.sin(S.orbitYaw),ie=-Math.cos(S.orbitYaw),ne=Math.cos(S.orbitYaw),he=-Math.sin(S.orbitYaw);let Ue=K*_e+ne*Ne,ze=ie*_e+he*Ne;const ke=Math.hypot(Ue,ze)||1;Ue/=ke,ze/=ke;const Ze=$?11.5:4.6,we=Vt.resolveMovement(S.playerPos.x+Ue*Ze*u,S.playerPos.z+ze*Ze*u,.38),je=Et.resolveCarObstacles(we.x,we.z,.38,null);S.playerPos.x=je.x,S.playerPos.z=je.z,v=we.distToEdge,we.hitBarrier&&(nn("District perimeter reached. The outer skyline continues beyond this block.",1.8),S.barrierCooldown<=0&&(ct.playUiChime("barrier"),S.barrierCooldown=.7));const F=Math.atan2(Ue,ze);S.playerYaw=za(S.playerYaw,F,Math.min(1,u*12)),k=1}else S.sittingProp||(v=Vt.resolveMovement(S.playerPos.x,S.playerPos.z,.38).distToEdge)}if(!S.isGrounded&&!S.sittingProp){S.playerVelY-=17.5*u,S.playerPos.y+=S.playerVelY*u;const _e=Vt.resolveMovement(S.playerPos.x,S.playerPos.z,.36,S.playerPos.x,S.playerPos.z,S.playerPos.y),Ne=typeof _e.groundY=="number"?_e.groundY:0;S.playerPos.y<=Ne&&(S.playerPos.y=Ne,S.playerVelY=0,S.isGrounded=!0,ct.playLand(Vt.getSurfaceType(S.playerPos.x,S.playerPos.z,Ne)))}b.root.position.copy(S.playerPos),b.root.rotation.y=S.playerYaw,VM(b,u,_,k,$),qt&&(qt.visible=!S.sittingProp,qt.position.x=S.playerPos.x,qt.position.z=S.playerPos.z);let Z=null,se=3.2;if(S.sittingProp)uh.textContent="Stand up",Oi.hidden=!!S.activeDialogue,S.nearbyTarget={kind:"prop",data:S.sittingProp};else{for(let ie=0;ie<Et.npcs.length;ie++){const ne=Et.npcs[ie],he=ne.rig.root.position.distanceTo(S.playerPos);he<se&&(se=he,Z={kind:"npc",data:ne,label:`Talk to ${ne.name}`})}const _e=S.activeChar==="cobalt"?"violet":"cobalt",Ne=y.root.position.distanceTo(S.playerPos);if(Ne<se){se=Ne;const ie={...Jl[_e],rig:y};Z={kind:"npc",data:ie,label:`Talk to ${ie.name}`}}const K=Vt.getAllInteractProps();for(let ie=0;ie<K.length;ie++){const ne=K[ie],he=ne.pos.distanceTo(S.playerPos);he<ne.radius&&he<se&&(se=he,Z={kind:"prop",data:ne,label:ne.label})}for(let ie=0;ie<Et.parkedCars.length;ie++){const ne=Et.parkedCars[ie],he=ne.pos.distanceTo(S.playerPos);he<ne.radius&&(!Z||he<se+2.2)&&(se=he,Z={kind:"car",data:ne,label:`${ne.label} (R to rev)`})}S.nearbyTarget=Z,Z&&!S.activeDialogue?(uh.textContent=Z.label,Oi.hidden=!1):Oi.hidden=!0}p.set(S.playerPos.x,S.playerPos.y+(S.sittingProp?1.05:1.28),S.playerPos.z)}const w=Vt.getDistrictZoneName(S.playerPos.x,S.playerPos.z),U=Math.round(S.playerPos.x),N=Math.round(S.playerPos.z),z=S.activeChar==="cobalt"?"Cobalt":"Violet",G=S.drivingCar?`Driving ${S.drivingCar.shortName}`:`Exploring as ${z}`,X=`${w} (${U}, ${N})|${G}`;X!==S.currentZone&&(S.currentZone=X,ql.innerHTML=`${w} (${U}, ${N})<br />${G}`),S.barrierCooldown>0&&(S.barrierCooldown-=u),S.bumpCooldown>0&&(S.bumpCooldown-=u),S.noticeTimer>0?(S.noticeTimer-=u,es.hidden=!1):es.hidden=!0}else{const b=Vn[S.poseKey],y=1-Math.exp(-u*7.5);pi(un,b.blue,y,_,S.motionEnabled),pi(hn,b.purple,y,_+1.35,S.motionEnabled),p.set(0,1.16,0),S.noticeTimer>0?(S.noticeTimer-=u,es.hidden=!1):es.hidden=!0}Vt.update(u,_,S.motionEnabled,M?S.playerPos:null,v);const A=S.activeDialogue?S.activeDialogue.actor.id:null;Et.update(u,_,S.motionEnabled,A,M?S.playerPos:null),ct.updateTrafficAudio(M?S.playerPos:p,Et.cars,Et.parkedCars,S.motionEnabled,S.drivingCar?S.drivingCar.id:null),ct.updateBoombox(u,M?S.playerPos:p,Vt.boomboxProp.pos,S.motionEnabled),r.strength=S.mood==="night"?.42:.32;const P=!!(S.drivingCar&&S.driveViewMode==="first");Us&&Us.syncToCar(S.drivingCar,S.mood,S.highBeams,P);const C=S.drivingCar?Math.min(1,Math.abs(S.drivingCar.speed)/S.drivingCar.drivingSpec.sportSpeed):0,D=P?62+C*16:S.drivingCar?45+C*20:44;if(S.currentFov=Ae.lerp(S.currentFov,D,Math.min(1,u*6.5)),Math.abs(n.fov-S.currentFov)>.03&&(n.fov=S.currentFov,n.updateProjectionMatrix()),P){const b=S.drivingCar;b.instance.root.updateMatrixWorld(!0);const y=new I;b.instance.fpCameraMount.getWorldPosition(y);const R=S.motionEnabled&&C>.35?Math.sin(_*46)*.005*C:0,U=b.rotY+b.driftSlip*.36+S.fpLookYaw,N=-.11-b.pitch*.65+S.fpLookPitch;n.position.set(y.x,y.y+R,y.z);const z=18,G=y.x+Math.sin(U)*Math.cos(N)*z,X=y.y+Math.sin(N)*z,k=y.z+Math.cos(U)*Math.cos(N)*z;n.lookAt(G,X,k)}else{const b=1-Math.exp(-u*7.5);S.orbitYaw=Ae.lerp(S.orbitYaw,S.targetYaw,b),S.orbitPitch=Ae.lerp(S.orbitPitch,S.targetPitch,b),S.orbitDist=Ae.lerp(S.orbitDist,S.targetDist,b);const y=!M&&S.motionEnabled&&!S.isOrbiting?S.pointerX*.08:0,R=!M&&S.motionEnabled&&!S.isOrbiting?S.pointerY*.035:0,w=S.orbitYaw+y,U=Ae.clamp(S.orbitPitch-R,.04,.72),N=Math.cos(U)*S.orbitDist,z=S.drivingCar&&S.motionEnabled&&C>.45?Math.sin(_*42)*.014*C:0;n.position.set(p.x+Math.sin(w)*N,p.y+Math.sin(U)*S.orbitDist+z,p.z+Math.cos(w)*N),n.lookAt(p)}i.render()}if(window.__TIKTOK_RENDER__={ready:!0,start(){io.dataset.mode="cinematic",dn.enterOfflineRenderMode()},step(u,_=1/30){return dn.stepOfflineFrame(u,_),i.render(),dn.getExportOverlayState()}},s){window.__TIKTOK_RENDER__.start(),window.__TIKTOK_RENDER__.step(0,1/30);return}m()}GM();Xd();
