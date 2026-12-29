(()=>{var bi="170";var yn=0,Ni=1,Ti=2;var Wn=1;var Xn=100;var qn=204,Zn=205;var jn=0,$n=1,ti=2,qe=3,ei=4,ni=5,ii=6,si=7,Oi=0;var Ui=300;var ri=1e3,Re=1001,oi=1002;var Yi=1006;var Ki=1008;var Vi=1009;var zi=1015;var Wi=1023;var Ze=2300,In=2301,nn=2302,ai=2400,Ai=2401,ci=2402;var Fi="",Ct="srgb",Gi="srgb-linear",Hi="linear",Sn="srgb";var ne=7680;var li=519;var hi=35044;var be=2e3,ui=2001,pe=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let i=this._listeners[t];if(i!==void 0){let s=i.indexOf(e);s!==-1&&i.splice(s,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let i=n.slice(0);for(let s=0,r=i.length;s<r;s++)i[s].call(this,t);t.target=null}}},j=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var la=Math.PI/180,ha=180/Math.PI;function ve(){let d=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(j[d&255]+j[d>>8&255]+j[d>>16&255]+j[d>>24&255]+"-"+j[t&255]+j[t>>8&255]+"-"+j[t>>16&15|64]+j[t>>24&255]+"-"+j[e&63|128]+j[e>>8&255]+"-"+j[e>>16&255]+j[e>>24&255]+j[n&255]+j[n>>8&255]+j[n>>16&255]+j[n>>24&255]).toLowerCase()}function ot(d,t,e){return Math.max(t,Math.min(e,d))}function Xi(d,t){return(d%t+t)%t}function sn(d,t,e){return(1-e)*d+e*t}function we(d,t){switch(t.constructor){case Float32Array:return d;case Uint32Array:return d/4294967295;case Uint16Array:return d/65535;case Uint8Array:return d/255;case Int32Array:return Math.max(d/2147483647,-1);case Int16Array:return Math.max(d/32767,-1);case Int8Array:return Math.max(d/127,-1);default:throw new Error("Invalid component type.")}}function st(d,t){switch(t.constructor){case Float32Array:return d;case Uint32Array:return Math.round(d*4294967295);case Uint16Array:return Math.round(d*65535);case Uint8Array:return Math.round(d*255);case Int32Array:return Math.round(d*2147483647);case Int16Array:return Math.round(d*32767);case Int8Array:return Math.round(d*127);default:throw new Error("Invalid component type.")}}var tt=class d{constructor(t=0,e=0){d.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ot(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),i=Math.sin(e),s=this.x-t.x,r=this.y-t.y;return this.x=s*n-r*i+t.x,this.y=s*i+r*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},v=class d{constructor(t,e,n,i,s,r,o,a,A){d.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,s,r,o,a,A)}set(t,e,n,i,s,r,o,a,A){let c=this.elements;return c[0]=t,c[1]=i,c[2]=o,c[3]=e,c[4]=s,c[5]=a,c[6]=n,c[7]=r,c[8]=A,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,s=this.elements,r=n[0],o=n[3],a=n[6],A=n[1],c=n[4],l=n[7],h=n[2],u=n[5],f=n[8],p=i[0],m=i[3],C=i[6],y=i[1],I=i[4],E=i[7],x=i[2],R=i[5],M=i[8];return s[0]=r*p+o*y+a*x,s[3]=r*m+o*I+a*R,s[6]=r*C+o*E+a*M,s[1]=A*p+c*y+l*x,s[4]=A*m+c*I+l*R,s[7]=A*C+c*E+l*M,s[2]=h*p+u*y+f*x,s[5]=h*m+u*I+f*R,s[8]=h*C+u*E+f*M,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],r=t[4],o=t[5],a=t[6],A=t[7],c=t[8];return e*r*c-e*o*A-n*s*c+n*o*a+i*s*A-i*r*a}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],r=t[4],o=t[5],a=t[6],A=t[7],c=t[8],l=c*r-o*A,h=o*a-c*s,u=A*s-r*a,f=e*l+n*h+i*u;if(f===0)return this.set(0,0,0,0,0,0,0,0,0);let p=1/f;return t[0]=l*p,t[1]=(i*A-c*n)*p,t[2]=(o*n-i*r)*p,t[3]=h*p,t[4]=(c*e-i*a)*p,t[5]=(i*s-o*e)*p,t[6]=u*p,t[7]=(n*a-A*e)*p,t[8]=(r*e-n*s)*p,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,s,r,o){let a=Math.cos(s),A=Math.sin(s);return this.set(n*a,n*A,-n*(a*r+A*o)+r+t,-i*A,i*a,-i*(-A*r+a*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(rn.makeScale(t,e)),this}rotate(t){return this.premultiply(rn.makeRotation(-t)),this}translate(t,e){return this.premultiply(rn.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},rn=new v;function qi(d){for(let t=d.length-1;t>=0;--t)if(d[t]>=65535)return!0;return!1}function di(d){return document.createElementNS("http://www.w3.org/1999/xhtml",d)}var dt={enabled:!0,workingColorSpace:Gi,spaces:{},convert:function(d,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===Sn&&(d.r=Rt(d.r),d.g=Rt(d.g),d.b=Rt(d.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(d.applyMatrix3(this.spaces[t].toXYZ),d.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===Sn&&(d.r=fe(d.r),d.g=fe(d.g),d.b=fe(d.b))),d},fromWorkingColorSpace:function(d,t){return this.convert(d,this.workingColorSpace,t)},toWorkingColorSpace:function(d,t){return this.convert(d,t,this.workingColorSpace)},getPrimaries:function(d){return this.spaces[d].primaries},getTransfer:function(d){return d===Fi?Hi:this.spaces[d].transfer},getLuminanceCoefficients:function(d,t=this.workingColorSpace){return d.fromArray(this.spaces[t].luminanceCoefficients)},define:function(d){Object.assign(this.spaces,d)},_getMatrix:function(d,t,e){return d.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(d){return this.spaces[d].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(d=this.workingColorSpace){return this.spaces[d].workingColorSpaceConfig.unpackColorSpace}};function Rt(d){return d<.04045?d*.0773993808:Math.pow(d*.9478672986+.0521327014,2.4)}function fe(d){return d<.0031308?d*12.92:1.055*Math.pow(d,.41666)-.055}var fi=[.64,.33,.3,.6,.15,.06],pi=[.2126,.7152,.0722],gi=[.3127,.329],mi=new v().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),wi=new v().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);dt.define({[Gi]:{primaries:fi,whitePoint:gi,transfer:Hi,toXYZ:mi,fromXYZ:wi,luminanceCoefficients:pi,workingColorSpaceConfig:{unpackColorSpace:Ct},outputColorSpaceConfig:{drawingBufferColorSpace:Ct}},[Ct]:{primaries:fi,whitePoint:gi,transfer:Sn,toXYZ:mi,fromXYZ:wi,luminanceCoefficients:pi,outputColorSpaceConfig:{drawingBufferColorSpace:Ct}}});var ie,vn=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{ie===void 0&&(ie=di("canvas")),ie.width=t.width,ie.height=t.height;let n=ie.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=ie}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=di("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let i=n.getImageData(0,0,t.width,t.height),s=i.data;for(let r=0;r<s.length;r++)s[r]=Rt(s[r]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Rt(e[n]/255)*255):e[n]=Rt(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Zi=0,_n=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Zi++}),this.uuid=ve(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let r=0,o=i.length;r<o;r++)i[r].isDataTexture?s.push(on(i[r].image)):s.push(on(i[r]))}else s=on(i);n.url=s}return e||(t.images[this.uuid]=n),n}};function on(d){return typeof HTMLImageElement<"u"&&d instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&d instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&d instanceof ImageBitmap?vn.getDataURL(d):d.data?{data:Array.from(d.data),width:d.width,height:d.height,type:d.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var ji=0,Me=class d extends pe{constructor(t=d.DEFAULT_IMAGE,e=d.DEFAULT_MAPPING,n=Re,i=Re,s=Yi,r=Ki,o=Wi,a=Vi,A=d.DEFAULT_ANISOTROPY,c=Fi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ji++}),this.uuid=ve(),this.name="",this.source=new _n(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=r,this.anisotropy=A,this.format=o,this.internalFormat=null,this.type=a,this.offset=new tt(0,0),this.repeat=new tt(1,1),this.center=new tt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new v,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Ui)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ri:t.x=t.x-Math.floor(t.x);break;case Re:t.x=t.x<0?0:1;break;case oi:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ri:t.y=t.y-Math.floor(t.y);break;case Re:t.y=t.y<0?0:1;break;case oi:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Me.DEFAULT_IMAGE=null;Me.DEFAULT_MAPPING=Ui;Me.DEFAULT_ANISOTROPY=1;var ye=class d{constructor(t=0,e=0,n=0,i=1){d.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,s=this.w,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i+r[12]*s,this.y=r[1]*e+r[5]*n+r[9]*i+r[13]*s,this.z=r[2]*e+r[6]*n+r[10]*i+r[14]*s,this.w=r[3]*e+r[7]*n+r[11]*i+r[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,s,a=t.elements,A=a[0],c=a[4],l=a[8],h=a[1],u=a[5],f=a[9],p=a[2],m=a[6],C=a[10];if(Math.abs(c-h)<.01&&Math.abs(l-p)<.01&&Math.abs(f-m)<.01){if(Math.abs(c+h)<.1&&Math.abs(l+p)<.1&&Math.abs(f+m)<.1&&Math.abs(A+u+C-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let I=(A+1)/2,E=(u+1)/2,x=(C+1)/2,R=(c+h)/4,M=(l+p)/4,_=(f+m)/4;return I>E&&I>x?I<.01?(n=0,i=.707106781,s=.707106781):(n=Math.sqrt(I),i=R/n,s=M/n):E>x?E<.01?(n=.707106781,i=0,s=.707106781):(i=Math.sqrt(E),n=R/i,s=_/i):x<.01?(n=.707106781,i=.707106781,s=0):(s=Math.sqrt(x),n=M/s,i=_/s),this.set(n,i,s,e),this}let y=Math.sqrt((m-f)*(m-f)+(l-p)*(l-p)+(h-c)*(h-c));return Math.abs(y)<.001&&(y=1),this.x=(m-f)/y,this.y=(l-p)/y,this.z=(h-c)/y,this.w=Math.acos((A+u+C-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};var Lt=class{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,s,r,o){let a=n[i+0],A=n[i+1],c=n[i+2],l=n[i+3],h=s[r+0],u=s[r+1],f=s[r+2],p=s[r+3];if(o===0){t[e+0]=a,t[e+1]=A,t[e+2]=c,t[e+3]=l;return}if(o===1){t[e+0]=h,t[e+1]=u,t[e+2]=f,t[e+3]=p;return}if(l!==p||a!==h||A!==u||c!==f){let m=1-o,C=a*h+A*u+c*f+l*p,y=C>=0?1:-1,I=1-C*C;if(I>Number.EPSILON){let x=Math.sqrt(I),R=Math.atan2(x,C*y);m=Math.sin(m*R)/x,o=Math.sin(o*R)/x}let E=o*y;if(a=a*m+h*E,A=A*m+u*E,c=c*m+f*E,l=l*m+p*E,m===1-o){let x=1/Math.sqrt(a*a+A*A+c*c+l*l);a*=x,A*=x,c*=x,l*=x}}t[e]=a,t[e+1]=A,t[e+2]=c,t[e+3]=l}static multiplyQuaternionsFlat(t,e,n,i,s,r){let o=n[i],a=n[i+1],A=n[i+2],c=n[i+3],l=s[r],h=s[r+1],u=s[r+2],f=s[r+3];return t[e]=o*f+c*l+a*u-A*h,t[e+1]=a*f+c*h+A*l-o*u,t[e+2]=A*f+c*u+o*h-a*l,t[e+3]=c*f-o*l-a*h-A*u,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,i=t._y,s=t._z,r=t._order,o=Math.cos,a=Math.sin,A=o(n/2),c=o(i/2),l=o(s/2),h=a(n/2),u=a(i/2),f=a(s/2);switch(r){case"XYZ":this._x=h*c*l+A*u*f,this._y=A*u*l-h*c*f,this._z=A*c*f+h*u*l,this._w=A*c*l-h*u*f;break;case"YXZ":this._x=h*c*l+A*u*f,this._y=A*u*l-h*c*f,this._z=A*c*f-h*u*l,this._w=A*c*l+h*u*f;break;case"ZXY":this._x=h*c*l-A*u*f,this._y=A*u*l+h*c*f,this._z=A*c*f+h*u*l,this._w=A*c*l-h*u*f;break;case"ZYX":this._x=h*c*l-A*u*f,this._y=A*u*l+h*c*f,this._z=A*c*f-h*u*l,this._w=A*c*l+h*u*f;break;case"YZX":this._x=h*c*l+A*u*f,this._y=A*u*l+h*c*f,this._z=A*c*f-h*u*l,this._w=A*c*l-h*u*f;break;case"XZY":this._x=h*c*l-A*u*f,this._y=A*u*l-h*c*f,this._z=A*c*f+h*u*l,this._w=A*c*l+h*u*f;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+r)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],i=e[4],s=e[8],r=e[1],o=e[5],a=e[9],A=e[2],c=e[6],l=e[10],h=n+o+l;if(h>0){let u=.5/Math.sqrt(h+1);this._w=.25/u,this._x=(c-a)*u,this._y=(s-A)*u,this._z=(r-i)*u}else if(n>o&&n>l){let u=2*Math.sqrt(1+n-o-l);this._w=(c-a)/u,this._x=.25*u,this._y=(i+r)/u,this._z=(s+A)/u}else if(o>l){let u=2*Math.sqrt(1+o-n-l);this._w=(s-A)/u,this._x=(i+r)/u,this._y=.25*u,this._z=(a+c)/u}else{let u=2*Math.sqrt(1+l-n-o);this._w=(r-i)/u,this._x=(s+A)/u,this._y=(a+c)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ot(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,i=t._y,s=t._z,r=t._w,o=e._x,a=e._y,A=e._z,c=e._w;return this._x=n*c+r*o+i*A-s*a,this._y=i*c+r*a+s*o-n*A,this._z=s*c+r*A+n*a-i*o,this._w=r*c-n*o-i*a-s*A,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,i=this._y,s=this._z,r=this._w,o=r*t._w+n*t._x+i*t._y+s*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=r,this._x=n,this._y=i,this._z=s,this;let a=1-o*o;if(a<=Number.EPSILON){let u=1-e;return this._w=u*r+e*this._w,this._x=u*n+e*this._x,this._y=u*i+e*this._y,this._z=u*s+e*this._z,this.normalize(),this}let A=Math.sqrt(a),c=Math.atan2(A,o),l=Math.sin((1-e)*c)/A,h=Math.sin(e*c)/A;return this._w=r*l+this._w*h,this._x=n*l+this._x*h,this._y=i*l+this._y*h,this._z=s*l+this._z*h,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},g=class d{constructor(t=0,e=0,n=0){d.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Ci.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Ci.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6]*i,this.y=s[1]*e+s[4]*n+s[7]*i,this.z=s[2]*e+s[5]*n+s[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,s=t.elements,r=1/(s[3]*e+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*e+s[4]*n+s[8]*i+s[12])*r,this.y=(s[1]*e+s[5]*n+s[9]*i+s[13])*r,this.z=(s[2]*e+s[6]*n+s[10]*i+s[14])*r,this}applyQuaternion(t){let e=this.x,n=this.y,i=this.z,s=t.x,r=t.y,o=t.z,a=t.w,A=2*(r*i-o*n),c=2*(o*e-s*i),l=2*(s*n-r*e);return this.x=e+a*A+r*l-o*c,this.y=n+a*c+o*A-s*l,this.z=i+a*l+s*c-r*A,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[4]*n+s[8]*i,this.y=s[1]*e+s[5]*n+s[9]*i,this.z=s[2]*e+s[6]*n+s[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,i=t.y,s=t.z,r=e.x,o=e.y,a=e.z;return this.x=i*a-s*o,this.y=s*r-n*a,this.z=n*o-i*r,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return an.copy(this).projectOnVector(t),this.sub(an)}reflect(t){return this.sub(an.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ot(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},an=new g,Ci=new Lt,Xt=class{constructor(t=new g(1/0,1/0,1/0),e=new g(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(gt.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(gt.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=gt.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let s=n.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0)for(let r=0,o=s.count;r<o;r++)t.isMesh===!0?t.getVertexPosition(r,gt):gt.fromBufferAttribute(s,r),gt.applyMatrix4(t.matrixWorld),this.expandByPoint(gt);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Te.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Te.copy(n.boundingBox)),Te.applyMatrix4(t.matrixWorld),this.union(Te)}let i=t.children;for(let s=0,r=i.length;s<r;s++)this.expandByObject(i[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,gt),gt.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Ce),Ue.subVectors(this.max,Ce),se.subVectors(t.a,Ce),re.subVectors(t.b,Ce),oe.subVectors(t.c,Ce),Tt.subVectors(re,se),Ut.subVectors(oe,re),Yt.subVectors(se,oe);let e=[0,-Tt.z,Tt.y,0,-Ut.z,Ut.y,0,-Yt.z,Yt.y,Tt.z,0,-Tt.x,Ut.z,0,-Ut.x,Yt.z,0,-Yt.x,-Tt.y,Tt.x,0,-Ut.y,Ut.x,0,-Yt.y,Yt.x,0];return!An(e,se,re,oe,Ue)||(e=[1,0,0,0,1,0,0,0,1],!An(e,se,re,oe,Ue))?!1:(Fe.crossVectors(Tt,Ut),e=[Fe.x,Fe.y,Fe.z],An(e,se,re,oe,Ue))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,gt).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(gt).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(St[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),St[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),St[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),St[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),St[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),St[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),St[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),St[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(St),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},St=[new g,new g,new g,new g,new g,new g,new g,new g],gt=new g,Te=new Xt,se=new g,re=new g,oe=new g,Tt=new g,Ut=new g,Yt=new g,Ce=new g,Ue=new g,Fe=new g,Kt=new g;function An(d,t,e,n,i){for(let s=0,r=d.length-3;s<=r;s+=3){Kt.fromArray(d,s);let o=i.x*Math.abs(Kt.x)+i.y*Math.abs(Kt.y)+i.z*Math.abs(Kt.z),a=t.dot(Kt),A=e.dot(Kt),c=n.dot(Kt);if(Math.max(-Math.max(a,A,c),Math.min(a,A,c))>o)return!1}return!0}var $i=new Xt,Be=new g,cn=new g,je=class{constructor(t=new g,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):$i.setFromPoints(t).getCenter(n);let i=0;for(let s=0,r=t.length;s<r;s++)i=Math.max(i,n.distanceToSquared(t[s]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Be.subVectors(t,this.center);let e=Be.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(Be,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(cn.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Be.copy(t.center).add(cn)),this.expandByPoint(Be.copy(t.center).sub(cn))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},vt=new g,ln=new g,Ge=new g,Ft=new g,hn=new g,He=new g,un=new g,Dn=class{constructor(t=new g,e=new g(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,vt)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=vt.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(vt.copy(this.origin).addScaledVector(this.direction,e),vt.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){ln.copy(t).add(e).multiplyScalar(.5),Ge.copy(e).sub(t).normalize(),Ft.copy(this.origin).sub(ln);let s=t.distanceTo(e)*.5,r=-this.direction.dot(Ge),o=Ft.dot(this.direction),a=-Ft.dot(Ge),A=Ft.lengthSq(),c=Math.abs(1-r*r),l,h,u,f;if(c>0)if(l=r*a-o,h=r*o-a,f=s*c,l>=0)if(h>=-f)if(h<=f){let p=1/c;l*=p,h*=p,u=l*(l+r*h+2*o)+h*(r*l+h+2*a)+A}else h=s,l=Math.max(0,-(r*h+o)),u=-l*l+h*(h+2*a)+A;else h=-s,l=Math.max(0,-(r*h+o)),u=-l*l+h*(h+2*a)+A;else h<=-f?(l=Math.max(0,-(-r*s+o)),h=l>0?-s:Math.min(Math.max(-s,-a),s),u=-l*l+h*(h+2*a)+A):h<=f?(l=0,h=Math.min(Math.max(-s,-a),s),u=h*(h+2*a)+A):(l=Math.max(0,-(r*s+o)),h=l>0?s:Math.min(Math.max(-s,-a),s),u=-l*l+h*(h+2*a)+A);else h=r>0?-s:s,l=Math.max(0,-(r*h+o)),u=-l*l+h*(h+2*a)+A;return n&&n.copy(this.origin).addScaledVector(this.direction,l),i&&i.copy(ln).addScaledVector(Ge,h),u}intersectSphere(t,e){vt.subVectors(t.center,this.origin);let n=vt.dot(this.direction),i=vt.dot(vt)-n*n,s=t.radius*t.radius;if(i>s)return null;let r=Math.sqrt(s-i),o=n-r,a=n+r;return a<0?null:o<0?this.at(a,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,s,r,o,a,A=1/this.direction.x,c=1/this.direction.y,l=1/this.direction.z,h=this.origin;return A>=0?(n=(t.min.x-h.x)*A,i=(t.max.x-h.x)*A):(n=(t.max.x-h.x)*A,i=(t.min.x-h.x)*A),c>=0?(s=(t.min.y-h.y)*c,r=(t.max.y-h.y)*c):(s=(t.max.y-h.y)*c,r=(t.min.y-h.y)*c),n>r||s>i||((s>n||isNaN(n))&&(n=s),(r<i||isNaN(i))&&(i=r),l>=0?(o=(t.min.z-h.z)*l,a=(t.max.z-h.z)*l):(o=(t.max.z-h.z)*l,a=(t.min.z-h.z)*l),n>a||o>i)||((o>n||n!==n)&&(n=o),(a<i||i!==i)&&(i=a),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,vt)!==null}intersectTriangle(t,e,n,i,s){hn.subVectors(e,t),He.subVectors(n,t),un.crossVectors(hn,He);let r=this.direction.dot(un),o;if(r>0){if(i)return null;o=1}else if(r<0)o=-1,r=-r;else return null;Ft.subVectors(this.origin,t);let a=o*this.direction.dot(He.crossVectors(Ft,He));if(a<0)return null;let A=o*this.direction.dot(hn.cross(Ft));if(A<0||a+A>r)return null;let c=-o*Ft.dot(un);return c<0?null:this.at(c/r,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},It=class d{constructor(t,e,n,i,s,r,o,a,A,c,l,h,u,f,p,m){d.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,s,r,o,a,A,c,l,h,u,f,p,m)}set(t,e,n,i,s,r,o,a,A,c,l,h,u,f,p,m){let C=this.elements;return C[0]=t,C[4]=e,C[8]=n,C[12]=i,C[1]=s,C[5]=r,C[9]=o,C[13]=a,C[2]=A,C[6]=c,C[10]=l,C[14]=h,C[3]=u,C[7]=f,C[11]=p,C[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new d().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,i=1/ae.setFromMatrixColumn(t,0).length(),s=1/ae.setFromMatrixColumn(t,1).length(),r=1/ae.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*s,e[5]=n[5]*s,e[6]=n[6]*s,e[7]=0,e[8]=n[8]*r,e[9]=n[9]*r,e[10]=n[10]*r,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,i=t.y,s=t.z,r=Math.cos(n),o=Math.sin(n),a=Math.cos(i),A=Math.sin(i),c=Math.cos(s),l=Math.sin(s);if(t.order==="XYZ"){let h=r*c,u=r*l,f=o*c,p=o*l;e[0]=a*c,e[4]=-a*l,e[8]=A,e[1]=u+f*A,e[5]=h-p*A,e[9]=-o*a,e[2]=p-h*A,e[6]=f+u*A,e[10]=r*a}else if(t.order==="YXZ"){let h=a*c,u=a*l,f=A*c,p=A*l;e[0]=h+p*o,e[4]=f*o-u,e[8]=r*A,e[1]=r*l,e[5]=r*c,e[9]=-o,e[2]=u*o-f,e[6]=p+h*o,e[10]=r*a}else if(t.order==="ZXY"){let h=a*c,u=a*l,f=A*c,p=A*l;e[0]=h-p*o,e[4]=-r*l,e[8]=f+u*o,e[1]=u+f*o,e[5]=r*c,e[9]=p-h*o,e[2]=-r*A,e[6]=o,e[10]=r*a}else if(t.order==="ZYX"){let h=r*c,u=r*l,f=o*c,p=o*l;e[0]=a*c,e[4]=f*A-u,e[8]=h*A+p,e[1]=a*l,e[5]=p*A+h,e[9]=u*A-f,e[2]=-A,e[6]=o*a,e[10]=r*a}else if(t.order==="YZX"){let h=r*a,u=r*A,f=o*a,p=o*A;e[0]=a*c,e[4]=p-h*l,e[8]=f*l+u,e[1]=l,e[5]=r*c,e[9]=-o*c,e[2]=-A*c,e[6]=u*l+f,e[10]=h-p*l}else if(t.order==="XZY"){let h=r*a,u=r*A,f=o*a,p=o*A;e[0]=a*c,e[4]=-l,e[8]=A*c,e[1]=h*l+p,e[5]=r*c,e[9]=u*l-f,e[2]=f*l-u,e[6]=o*c,e[10]=p*l+h}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(ts,t,es)}lookAt(t,e,n){let i=this.elements;return at.subVectors(t,e),at.lengthSq()===0&&(at.z=1),at.normalize(),Gt.crossVectors(n,at),Gt.lengthSq()===0&&(Math.abs(n.z)===1?at.x+=1e-4:at.z+=1e-4,at.normalize(),Gt.crossVectors(n,at)),Gt.normalize(),Le.crossVectors(at,Gt),i[0]=Gt.x,i[4]=Le.x,i[8]=at.x,i[1]=Gt.y,i[5]=Le.y,i[9]=at.y,i[2]=Gt.z,i[6]=Le.z,i[10]=at.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,s=this.elements,r=n[0],o=n[4],a=n[8],A=n[12],c=n[1],l=n[5],h=n[9],u=n[13],f=n[2],p=n[6],m=n[10],C=n[14],y=n[3],I=n[7],E=n[11],x=n[15],R=i[0],M=i[4],_=i[8],O=i[12],J=i[1],V=i[5],et=i[9],T=i[13],nt=i[2],q=i[6],kt=i[10],Pt=i[14],Jt=i[3],Nt=i[7],ee=i[11],w=i[15];return s[0]=r*R+o*J+a*nt+A*Jt,s[4]=r*M+o*V+a*q+A*Nt,s[8]=r*_+o*et+a*kt+A*ee,s[12]=r*O+o*T+a*Pt+A*w,s[1]=c*R+l*J+h*nt+u*Jt,s[5]=c*M+l*V+h*q+u*Nt,s[9]=c*_+l*et+h*kt+u*ee,s[13]=c*O+l*T+h*Pt+u*w,s[2]=f*R+p*J+m*nt+C*Jt,s[6]=f*M+p*V+m*q+C*Nt,s[10]=f*_+p*et+m*kt+C*ee,s[14]=f*O+p*T+m*Pt+C*w,s[3]=y*R+I*J+E*nt+x*Jt,s[7]=y*M+I*V+E*q+x*Nt,s[11]=y*_+I*et+E*kt+x*ee,s[15]=y*O+I*T+E*Pt+x*w,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],i=t[8],s=t[12],r=t[1],o=t[5],a=t[9],A=t[13],c=t[2],l=t[6],h=t[10],u=t[14],f=t[3],p=t[7],m=t[11],C=t[15];return f*(+s*a*l-i*A*l-s*o*h+n*A*h+i*o*u-n*a*u)+p*(+e*a*u-e*A*h+s*r*h-i*r*u+i*A*c-s*a*c)+m*(+e*A*l-e*o*u-s*r*l+n*r*u+s*o*c-n*A*c)+C*(-i*o*c-e*a*l+e*o*h+i*r*l-n*r*h+n*a*c)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],r=t[4],o=t[5],a=t[6],A=t[7],c=t[8],l=t[9],h=t[10],u=t[11],f=t[12],p=t[13],m=t[14],C=t[15],y=l*m*A-p*h*A+p*a*u-o*m*u-l*a*C+o*h*C,I=f*h*A-c*m*A-f*a*u+r*m*u+c*a*C-r*h*C,E=c*p*A-f*l*A+f*o*u-r*p*u-c*o*C+r*l*C,x=f*l*a-c*p*a-f*o*h+r*p*h+c*o*m-r*l*m,R=e*y+n*I+i*E+s*x;if(R===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let M=1/R;return t[0]=y*M,t[1]=(p*h*s-l*m*s-p*i*u+n*m*u+l*i*C-n*h*C)*M,t[2]=(o*m*s-p*a*s+p*i*A-n*m*A-o*i*C+n*a*C)*M,t[3]=(l*a*s-o*h*s-l*i*A+n*h*A+o*i*u-n*a*u)*M,t[4]=I*M,t[5]=(c*m*s-f*h*s+f*i*u-e*m*u-c*i*C+e*h*C)*M,t[6]=(f*a*s-r*m*s-f*i*A+e*m*A+r*i*C-e*a*C)*M,t[7]=(r*h*s-c*a*s+c*i*A-e*h*A-r*i*u+e*a*u)*M,t[8]=E*M,t[9]=(f*l*s-c*p*s-f*n*u+e*p*u+c*n*C-e*l*C)*M,t[10]=(r*p*s-f*o*s+f*n*A-e*p*A-r*n*C+e*o*C)*M,t[11]=(c*o*s-r*l*s-c*n*A+e*l*A+r*n*u-e*o*u)*M,t[12]=x*M,t[13]=(c*p*i-f*l*i+f*n*h-e*p*h-c*n*m+e*l*m)*M,t[14]=(f*o*i-r*p*i-f*n*a+e*p*a+r*n*m-e*o*m)*M,t[15]=(r*l*i-c*o*i+c*n*a-e*l*a-r*n*h+e*o*h)*M,this}scale(t){let e=this.elements,n=t.x,i=t.y,s=t.z;return e[0]*=n,e[4]*=i,e[8]*=s,e[1]*=n,e[5]*=i,e[9]*=s,e[2]*=n,e[6]*=i,e[10]*=s,e[3]*=n,e[7]*=i,e[11]*=s,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),i=Math.sin(e),s=1-n,r=t.x,o=t.y,a=t.z,A=s*r,c=s*o;return this.set(A*r+n,A*o-i*a,A*a+i*o,0,A*o+i*a,c*o+n,c*a-i*r,0,A*a-i*o,c*a+i*r,s*a*a+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,s,r){return this.set(1,n,s,0,t,1,r,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){let i=this.elements,s=e._x,r=e._y,o=e._z,a=e._w,A=s+s,c=r+r,l=o+o,h=s*A,u=s*c,f=s*l,p=r*c,m=r*l,C=o*l,y=a*A,I=a*c,E=a*l,x=n.x,R=n.y,M=n.z;return i[0]=(1-(p+C))*x,i[1]=(u+E)*x,i[2]=(f-I)*x,i[3]=0,i[4]=(u-E)*R,i[5]=(1-(h+C))*R,i[6]=(m+y)*R,i[7]=0,i[8]=(f+I)*M,i[9]=(m-y)*M,i[10]=(1-(h+p))*M,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){let i=this.elements,s=ae.set(i[0],i[1],i[2]).length(),r=ae.set(i[4],i[5],i[6]).length(),o=ae.set(i[8],i[9],i[10]).length();this.determinant()<0&&(s=-s),t.x=i[12],t.y=i[13],t.z=i[14],mt.copy(this);let A=1/s,c=1/r,l=1/o;return mt.elements[0]*=A,mt.elements[1]*=A,mt.elements[2]*=A,mt.elements[4]*=c,mt.elements[5]*=c,mt.elements[6]*=c,mt.elements[8]*=l,mt.elements[9]*=l,mt.elements[10]*=l,e.setFromRotationMatrix(mt),n.x=s,n.y=r,n.z=o,this}makePerspective(t,e,n,i,s,r,o=be){let a=this.elements,A=2*s/(e-t),c=2*s/(n-i),l=(e+t)/(e-t),h=(n+i)/(n-i),u,f;if(o===be)u=-(r+s)/(r-s),f=-2*r*s/(r-s);else if(o===ui)u=-r/(r-s),f=-r*s/(r-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return a[0]=A,a[4]=0,a[8]=l,a[12]=0,a[1]=0,a[5]=c,a[9]=h,a[13]=0,a[2]=0,a[6]=0,a[10]=u,a[14]=f,a[3]=0,a[7]=0,a[11]=-1,a[15]=0,this}makeOrthographic(t,e,n,i,s,r,o=be){let a=this.elements,A=1/(e-t),c=1/(n-i),l=1/(r-s),h=(e+t)*A,u=(n+i)*c,f,p;if(o===be)f=(r+s)*l,p=-2*l;else if(o===ui)f=s*l,p=-1*l;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return a[0]=2*A,a[4]=0,a[8]=0,a[12]=-h,a[1]=0,a[5]=2*c,a[9]=0,a[13]=-u,a[2]=0,a[6]=0,a[10]=p,a[14]=-f,a[3]=0,a[7]=0,a[11]=0,a[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},ae=new g,mt=new It,ts=new g(0,0,0),es=new g(1,1,1),Gt=new g,Le=new g,at=new g,Bi=new It,Ei=new Lt,Ie=class d{constructor(t=0,e=0,n=0,i=d.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let i=t.elements,s=i[0],r=i[4],o=i[8],a=i[1],A=i[5],c=i[9],l=i[2],h=i[6],u=i[10];switch(e){case"XYZ":this._y=Math.asin(ot(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-c,u),this._z=Math.atan2(-r,s)):(this._x=Math.atan2(h,A),this._z=0);break;case"YXZ":this._x=Math.asin(-ot(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(o,u),this._z=Math.atan2(a,A)):(this._y=Math.atan2(-l,s),this._z=0);break;case"ZXY":this._x=Math.asin(ot(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-l,u),this._z=Math.atan2(-r,A)):(this._y=0,this._z=Math.atan2(a,s));break;case"ZYX":this._y=Math.asin(-ot(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(h,u),this._z=Math.atan2(a,s)):(this._x=0,this._z=Math.atan2(-r,A));break;case"YZX":this._z=Math.asin(ot(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-c,A),this._y=Math.atan2(-l,s)):(this._x=0,this._y=Math.atan2(o,u));break;case"XZY":this._z=Math.asin(-ot(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(h,A),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-c,u),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Bi.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Bi,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Ei.setFromEuler(this),this.setFromQuaternion(Ei,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ie.DEFAULT_ORDER="XYZ";var Qn=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},ns=0,xi=new g,Ae=new Lt,_t=new It,ke=new g,Ee=new g,is=new g,ss=new Lt,Mi=new g(1,0,0),yi=new g(0,1,0),Ii=new g(0,0,1),Si={type:"added"},rs={type:"removed"},ce={type:"childadded",child:null},dn={type:"childremoved",child:null},qt=class d extends pe{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ns++}),this.uuid=ve(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=d.DEFAULT_UP.clone();let t=new g,e=new Ie,n=new Lt,i=new g(1,1,1);function s(){n.setFromEuler(e,!1)}function r(){e.setFromQuaternion(n,void 0,!1)}e._onChange(s),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new It},normalMatrix:{value:new v}}),this.matrix=new It,this.matrixWorld=new It,this.matrixAutoUpdate=d.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=d.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Qn,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ae.setFromAxisAngle(t,e),this.quaternion.multiply(Ae),this}rotateOnWorldAxis(t,e){return Ae.setFromAxisAngle(t,e),this.quaternion.premultiply(Ae),this}rotateX(t){return this.rotateOnAxis(Mi,t)}rotateY(t){return this.rotateOnAxis(yi,t)}rotateZ(t){return this.rotateOnAxis(Ii,t)}translateOnAxis(t,e){return xi.copy(t).applyQuaternion(this.quaternion),this.position.add(xi.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Mi,t)}translateY(t){return this.translateOnAxis(yi,t)}translateZ(t){return this.translateOnAxis(Ii,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(_t.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?ke.copy(t):ke.set(t,e,n);let i=this.parent;this.updateWorldMatrix(!0,!1),Ee.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?_t.lookAt(Ee,ke,this.up):_t.lookAt(ke,Ee,this.up),this.quaternion.setFromRotationMatrix(_t),i&&(_t.extractRotation(i.matrixWorld),Ae.setFromRotationMatrix(_t),this.quaternion.premultiply(Ae.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Si),ce.child=t,this.dispatchEvent(ce),ce.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(rs),dn.child=t,this.dispatchEvent(dn),dn.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),_t.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),_t.multiply(t.parent.matrixWorld)),t.applyMatrix4(_t),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Si),ce.child=t,this.dispatchEvent(ce),ce.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){let r=this.children[n].getObjectByProperty(t,e);if(r!==void 0)return r}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let i=this.children;for(let s=0,r=i.length;s<r;s++)i[s].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ee,t,is),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ee,ss,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let i=this.children;for(let s=0,r=i.length;s<r;s++)i[s].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function s(o,a){return o[a.uuid]===void 0&&(o[a.uuid]=a.toJSON(t)),a.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let a=o.shapes;if(Array.isArray(a))for(let A=0,c=a.length;A<c;A++){let l=a[A];s(t.shapes,l)}else s(t.shapes,a)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let a=0,A=this.material.length;a<A;a++)o.push(s(t.materials,this.material[a]));i.material=o}else i.material=s(t.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){let a=this.animations[o];i.animations.push(s(t.animations,a))}}if(e){let o=r(t.geometries),a=r(t.materials),A=r(t.textures),c=r(t.images),l=r(t.shapes),h=r(t.skeletons),u=r(t.animations),f=r(t.nodes);o.length>0&&(n.geometries=o),a.length>0&&(n.materials=a),A.length>0&&(n.textures=A),c.length>0&&(n.images=c),l.length>0&&(n.shapes=l),h.length>0&&(n.skeletons=h),u.length>0&&(n.animations=u),f.length>0&&(n.nodes=f)}return n.object=i,n;function r(o){let a=[];for(let A in o){let c=o[A];delete c.metadata,a.push(c)}return a}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let i=t.children[n];this.add(i.clone())}return this}};qt.DEFAULT_UP=new g(0,1,0);qt.DEFAULT_MATRIX_AUTO_UPDATE=!0;qt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var wt=new g,Dt=new g,fn=new g,Qt=new g,le=new g,he=new g,vi=new g,pn=new g,gn=new g,mn=new g,wn=new ye,Cn=new ye,Bn=new ye,Wt=class d{constructor(t=new g,e=new g,n=new g){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),wt.subVectors(t,e),i.cross(wt);let s=i.lengthSq();return s>0?i.multiplyScalar(1/Math.sqrt(s)):i.set(0,0,0)}static getBarycoord(t,e,n,i,s){wt.subVectors(i,e),Dt.subVectors(n,e),fn.subVectors(t,e);let r=wt.dot(wt),o=wt.dot(Dt),a=wt.dot(fn),A=Dt.dot(Dt),c=Dt.dot(fn),l=r*A-o*o;if(l===0)return s.set(0,0,0),null;let h=1/l,u=(A*a-o*c)*h,f=(r*c-o*a)*h;return s.set(1-u-f,f,u)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,Qt)===null?!1:Qt.x>=0&&Qt.y>=0&&Qt.x+Qt.y<=1}static getInterpolation(t,e,n,i,s,r,o,a){return this.getBarycoord(t,e,n,i,Qt)===null?(a.x=0,a.y=0,"z"in a&&(a.z=0),"w"in a&&(a.w=0),null):(a.setScalar(0),a.addScaledVector(s,Qt.x),a.addScaledVector(r,Qt.y),a.addScaledVector(o,Qt.z),a)}static getInterpolatedAttribute(t,e,n,i,s,r){return wn.setScalar(0),Cn.setScalar(0),Bn.setScalar(0),wn.fromBufferAttribute(t,e),Cn.fromBufferAttribute(t,n),Bn.fromBufferAttribute(t,i),r.setScalar(0),r.addScaledVector(wn,s.x),r.addScaledVector(Cn,s.y),r.addScaledVector(Bn,s.z),r}static isFrontFacing(t,e,n,i){return wt.subVectors(n,e),Dt.subVectors(t,e),wt.cross(Dt).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return wt.subVectors(this.c,this.b),Dt.subVectors(this.a,this.b),wt.cross(Dt).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return d.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return d.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,s){return d.getInterpolation(t,this.a,this.b,this.c,e,n,i,s)}containsPoint(t){return d.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return d.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,i=this.b,s=this.c,r,o;le.subVectors(i,n),he.subVectors(s,n),pn.subVectors(t,n);let a=le.dot(pn),A=he.dot(pn);if(a<=0&&A<=0)return e.copy(n);gn.subVectors(t,i);let c=le.dot(gn),l=he.dot(gn);if(c>=0&&l<=c)return e.copy(i);let h=a*l-c*A;if(h<=0&&a>=0&&c<=0)return r=a/(a-c),e.copy(n).addScaledVector(le,r);mn.subVectors(t,s);let u=le.dot(mn),f=he.dot(mn);if(f>=0&&u<=f)return e.copy(s);let p=u*A-a*f;if(p<=0&&A>=0&&f<=0)return o=A/(A-f),e.copy(n).addScaledVector(he,o);let m=c*f-u*l;if(m<=0&&l-c>=0&&u-f>=0)return vi.subVectors(s,i),o=(l-c)/(l-c+(u-f)),e.copy(i).addScaledVector(vi,o);let C=1/(m+p+h);return r=p*C,o=h*C,e.copy(n).addScaledVector(le,r).addScaledVector(he,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Li={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ht={h:0,s:0,l:0},Pe={h:0,s:0,l:0};function En(d,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?d+(t-d)*6*e:e<1/2?t:e<2/3?d+(t-d)*6*(2/3-e):d}var H=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ct){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,dt.toWorkingColorSpace(this,e),this}setRGB(t,e,n,i=dt.workingColorSpace){return this.r=t,this.g=e,this.b=n,dt.toWorkingColorSpace(this,i),this}setHSL(t,e,n,i=dt.workingColorSpace){if(t=Xi(t,1),e=ot(e,0,1),n=ot(n,0,1),e===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+e):n+e-n*e,r=2*n-s;this.r=En(r,s,t+1/3),this.g=En(r,s,t),this.b=En(r,s,t-1/3)}return dt.toWorkingColorSpace(this,i),this}setStyle(t,e=Ct){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let s,r=i[1],o=i[2];switch(r){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,e);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){let s=i[1],r=s.length;if(r===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(r===6)return this.setHex(parseInt(s,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ct){let n=Li[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Rt(t.r),this.g=Rt(t.g),this.b=Rt(t.b),this}copyLinearToSRGB(t){return this.r=fe(t.r),this.g=fe(t.g),this.b=fe(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ct){return dt.fromWorkingColorSpace($.copy(this),t),Math.round(ot($.r*255,0,255))*65536+Math.round(ot($.g*255,0,255))*256+Math.round(ot($.b*255,0,255))}getHexString(t=Ct){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=dt.workingColorSpace){dt.fromWorkingColorSpace($.copy(this),e);let n=$.r,i=$.g,s=$.b,r=Math.max(n,i,s),o=Math.min(n,i,s),a,A,c=(o+r)/2;if(o===r)a=0,A=0;else{let l=r-o;switch(A=c<=.5?l/(r+o):l/(2-r-o),r){case n:a=(i-s)/l+(i<s?6:0);break;case i:a=(s-n)/l+2;break;case s:a=(n-i)/l+4;break}a/=6}return t.h=a,t.s=A,t.l=c,t}getRGB(t,e=dt.workingColorSpace){return dt.fromWorkingColorSpace($.copy(this),e),t.r=$.r,t.g=$.g,t.b=$.b,t}getStyle(t=Ct){dt.fromWorkingColorSpace($.copy(this),t);let e=$.r,n=$.g,i=$.b;return t!==Ct?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(Ht),this.setHSL(Ht.h+t,Ht.s+e,Ht.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Ht),t.getHSL(Pe);let n=sn(Ht.h,Pe.h,e),i=sn(Ht.s,Pe.s,e),s=sn(Ht.l,Pe.l,e);return this.setHSL(n,i,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,i=this.b,s=t.elements;return this.r=s[0]*e+s[3]*n+s[6]*i,this.g=s[1]*e+s[4]*n+s[7]*i,this.b=s[2]*e+s[5]*n+s[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},$=new H;H.NAMES=Li;var os=0,Rn=class extends pe{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:os++}),this.uuid=ve(),this.name="",this.blending=Wn,this.side=yn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=qn,this.blendDst=Zn,this.blendEquation=Xn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new H(0,0,0),this.blendAlpha=0,this.depthFunc=qe,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=li,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ne,this.stencilZFail=ne,this.stencilZPass=ne,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Wn&&(n.blending=this.blending),this.side!==yn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==qn&&(n.blendSrc=this.blendSrc),this.blendDst!==Zn&&(n.blendDst=this.blendDst),this.blendEquation!==Xn&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==qe&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==li&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ne&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ne&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ne&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(s){let r=[];for(let o in s){let a=s[o];delete a.metadata,r.push(a)}return r}if(e){let s=i(t.textures),r=i(t.images);s.length>0&&(n.textures=s),r.length>0&&(n.images=r)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let i=e.length;n=new Array(i);for(let s=0;s!==i;++s)n[s]=e[s].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Se=class extends Rn{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new H(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ie,this.combine=Oi,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var N=new g,Je=new tt,Bt=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=hi,this.updateRanges=[],this.gpuType=zi,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Je.fromBufferAttribute(this,e),Je.applyMatrix3(t),this.setXY(e,Je.x,Je.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)N.fromBufferAttribute(this,e),N.applyMatrix3(t),this.setXYZ(e,N.x,N.y,N.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)N.fromBufferAttribute(this,e),N.applyMatrix4(t),this.setXYZ(e,N.x,N.y,N.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)N.fromBufferAttribute(this,e),N.applyNormalMatrix(t),this.setXYZ(e,N.x,N.y,N.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)N.fromBufferAttribute(this,e),N.transformDirection(t),this.setXYZ(e,N.x,N.y,N.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=we(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=st(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=we(e,this.array)),e}setX(t,e){return this.normalized&&(e=st(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=we(e,this.array)),e}setY(t,e){return this.normalized&&(e=st(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=we(e,this.array)),e}setZ(t,e){return this.normalized&&(e=st(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=we(e,this.array)),e}setW(t,e){return this.normalized&&(e=st(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=st(e,this.array),n=st(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=st(e,this.array),n=st(n,this.array),i=st(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,s){return t*=this.itemSize,this.normalized&&(e=st(e,this.array),n=st(n,this.array),i=st(i,this.array),s=st(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==hi&&(t.usage=this.usage),t}};var bn=class extends Bt{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Tn=class extends Bt{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Zt=class extends Bt{constructor(t,e,n){super(new Float32Array(t),e,n)}},as=0,ut=new It,xn=new qt,ue=new g,At=new Xt,xe=new Xt,W=new g,jt=class d extends pe{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:as++}),this.uuid=ve(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(qi(t)?Tn:bn)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new v().getNormalMatrix(t);n.applyNormalMatrix(s),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return ut.makeRotationFromQuaternion(t),this.applyMatrix4(ut),this}rotateX(t){return ut.makeRotationX(t),this.applyMatrix4(ut),this}rotateY(t){return ut.makeRotationY(t),this.applyMatrix4(ut),this}rotateZ(t){return ut.makeRotationZ(t),this.applyMatrix4(ut),this}translate(t,e,n){return ut.makeTranslation(t,e,n),this.applyMatrix4(ut),this}scale(t,e,n){return ut.makeScale(t,e,n),this.applyMatrix4(ut),this}lookAt(t){return xn.lookAt(t),xn.updateMatrix(),this.applyMatrix4(xn.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ue).negate(),this.translate(ue.x,ue.y,ue.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let i=0,s=t.length;i<s;i++){let r=t[i];n.push(r.x,r.y,r.z||0)}this.setAttribute("position",new Zt(n,3))}else{for(let n=0,i=e.count;n<i;n++){let s=t[n];e.setXYZ(n,s.x,s.y,s.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Xt);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new g(-1/0,-1/0,-1/0),new g(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){let s=e[n];At.setFromBufferAttribute(s),this.morphTargetsRelative?(W.addVectors(this.boundingBox.min,At.min),this.boundingBox.expandByPoint(W),W.addVectors(this.boundingBox.max,At.max),this.boundingBox.expandByPoint(W)):(this.boundingBox.expandByPoint(At.min),this.boundingBox.expandByPoint(At.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new je);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new g,1/0);return}if(t){let n=this.boundingSphere.center;if(At.setFromBufferAttribute(t),e)for(let s=0,r=e.length;s<r;s++){let o=e[s];xe.setFromBufferAttribute(o),this.morphTargetsRelative?(W.addVectors(At.min,xe.min),At.expandByPoint(W),W.addVectors(At.max,xe.max),At.expandByPoint(W)):(At.expandByPoint(xe.min),At.expandByPoint(xe.max))}At.getCenter(n);let i=0;for(let s=0,r=t.count;s<r;s++)W.fromBufferAttribute(t,s),i=Math.max(i,n.distanceToSquared(W));if(e)for(let s=0,r=e.length;s<r;s++){let o=e[s],a=this.morphTargetsRelative;for(let A=0,c=o.count;A<c;A++)W.fromBufferAttribute(o,A),a&&(ue.fromBufferAttribute(t,A),W.add(ue)),i=Math.max(i,n.distanceToSquared(W))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,i=e.normal,s=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Bt(new Float32Array(4*n.count),4));let r=this.getAttribute("tangent"),o=[],a=[];for(let _=0;_<n.count;_++)o[_]=new g,a[_]=new g;let A=new g,c=new g,l=new g,h=new tt,u=new tt,f=new tt,p=new g,m=new g;function C(_,O,J){A.fromBufferAttribute(n,_),c.fromBufferAttribute(n,O),l.fromBufferAttribute(n,J),h.fromBufferAttribute(s,_),u.fromBufferAttribute(s,O),f.fromBufferAttribute(s,J),c.sub(A),l.sub(A),u.sub(h),f.sub(h);let V=1/(u.x*f.y-f.x*u.y);isFinite(V)&&(p.copy(c).multiplyScalar(f.y).addScaledVector(l,-u.y).multiplyScalar(V),m.copy(l).multiplyScalar(u.x).addScaledVector(c,-f.x).multiplyScalar(V),o[_].add(p),o[O].add(p),o[J].add(p),a[_].add(m),a[O].add(m),a[J].add(m))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let _=0,O=y.length;_<O;++_){let J=y[_],V=J.start,et=J.count;for(let T=V,nt=V+et;T<nt;T+=3)C(t.getX(T+0),t.getX(T+1),t.getX(T+2))}let I=new g,E=new g,x=new g,R=new g;function M(_){x.fromBufferAttribute(i,_),R.copy(x);let O=o[_];I.copy(O),I.sub(x.multiplyScalar(x.dot(O))).normalize(),E.crossVectors(R,O);let V=E.dot(a[_])<0?-1:1;r.setXYZW(_,I.x,I.y,I.z,V)}for(let _=0,O=y.length;_<O;++_){let J=y[_],V=J.start,et=J.count;for(let T=V,nt=V+et;T<nt;T+=3)M(t.getX(T+0)),M(t.getX(T+1)),M(t.getX(T+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Bt(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let h=0,u=n.count;h<u;h++)n.setXYZ(h,0,0,0);let i=new g,s=new g,r=new g,o=new g,a=new g,A=new g,c=new g,l=new g;if(t)for(let h=0,u=t.count;h<u;h+=3){let f=t.getX(h+0),p=t.getX(h+1),m=t.getX(h+2);i.fromBufferAttribute(e,f),s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,m),c.subVectors(r,s),l.subVectors(i,s),c.cross(l),o.fromBufferAttribute(n,f),a.fromBufferAttribute(n,p),A.fromBufferAttribute(n,m),o.add(c),a.add(c),A.add(c),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(m,A.x,A.y,A.z)}else for(let h=0,u=e.count;h<u;h+=3)i.fromBufferAttribute(e,h+0),s.fromBufferAttribute(e,h+1),r.fromBufferAttribute(e,h+2),c.subVectors(r,s),l.subVectors(i,s),c.cross(l),n.setXYZ(h+0,c.x,c.y,c.z),n.setXYZ(h+1,c.x,c.y,c.z),n.setXYZ(h+2,c.x,c.y,c.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)W.fromBufferAttribute(t,e),W.normalize(),t.setXYZ(e,W.x,W.y,W.z)}toNonIndexed(){function t(o,a){let A=o.array,c=o.itemSize,l=o.normalized,h=new A.constructor(a.length*c),u=0,f=0;for(let p=0,m=a.length;p<m;p++){o.isInterleavedBufferAttribute?u=a[p]*o.data.stride+o.offset:u=a[p]*c;for(let C=0;C<c;C++)h[f++]=A[u++]}return new Bt(h,c,l)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new d,n=this.index.array,i=this.attributes;for(let o in i){let a=i[o],A=t(a,n);e.setAttribute(o,A)}let s=this.morphAttributes;for(let o in s){let a=[],A=s[o];for(let c=0,l=A.length;c<l;c++){let h=A[c],u=t(h,n);a.push(u)}e.morphAttributes[o]=a}e.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;for(let o=0,a=r.length;o<a;o++){let A=r[o];e.addGroup(A.start,A.count,A.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let a=this.parameters;for(let A in a)a[A]!==void 0&&(t[A]=a[A]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let a in n){let A=n[a];t.data.attributes[a]=A.toJSON(t.data)}let i={},s=!1;for(let a in this.morphAttributes){let A=this.morphAttributes[a],c=[];for(let l=0,h=A.length;l<h;l++){let u=A[l];c.push(u.toJSON(t.data))}c.length>0&&(i[a]=c,s=!0)}s&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);let r=this.groups;r.length>0&&(t.data.groups=JSON.parse(JSON.stringify(r)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let i=t.attributes;for(let A in i){let c=i[A];this.setAttribute(A,c.clone(e))}let s=t.morphAttributes;for(let A in s){let c=[],l=s[A];for(let h=0,u=l.length;h<u;h++)c.push(l[h].clone(e));this.morphAttributes[A]=c}this.morphTargetsRelative=t.morphTargetsRelative;let r=t.groups;for(let A=0,c=r.length;A<c;A++){let l=r[A];this.addGroup(l.start,l.count,l.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let a=t.boundingSphere;return a!==null&&(this.boundingSphere=a.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},_i=new It,Vt=new Dn,Ne=new je,Di=new g,Oe=new g,Ye=new g,Ke=new g,Mn=new g,Ve=new g,Qi=new g,ze=new g,$e=class extends qt{constructor(t=new jt,e=new Se){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=i.length;s<r;s++){let o=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(t,e){let n=this.geometry,i=n.attributes.position,s=n.morphAttributes.position,r=n.morphTargetsRelative;e.fromBufferAttribute(i,t);let o=this.morphTargetInfluences;if(s&&o){Ve.set(0,0,0);for(let a=0,A=s.length;a<A;a++){let c=o[a],l=s[a];c!==0&&(Mn.fromBufferAttribute(l,t),r?Ve.addScaledVector(Mn,c):Ve.addScaledVector(Mn.sub(e),c))}e.add(Ve)}return e}raycast(t,e){let n=this.geometry,i=this.material,s=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ne.copy(n.boundingSphere),Ne.applyMatrix4(s),Vt.copy(t.ray).recast(t.near),!(Ne.containsPoint(Vt.origin)===!1&&(Vt.intersectSphere(Ne,Di)===null||Vt.origin.distanceToSquared(Di)>(t.far-t.near)**2))&&(_i.copy(s).invert(),Vt.copy(t.ray).applyMatrix4(_i),!(n.boundingBox!==null&&Vt.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Vt)))}_computeIntersections(t,e,n){let i,s=this.geometry,r=this.material,o=s.index,a=s.attributes.position,A=s.attributes.uv,c=s.attributes.uv1,l=s.attributes.normal,h=s.groups,u=s.drawRange;if(o!==null)if(Array.isArray(r))for(let f=0,p=h.length;f<p;f++){let m=h[f],C=r[m.materialIndex],y=Math.max(m.start,u.start),I=Math.min(o.count,Math.min(m.start+m.count,u.start+u.count));for(let E=y,x=I;E<x;E+=3){let R=o.getX(E),M=o.getX(E+1),_=o.getX(E+2);i=We(this,C,t,n,A,c,l,R,M,_),i&&(i.faceIndex=Math.floor(E/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{let f=Math.max(0,u.start),p=Math.min(o.count,u.start+u.count);for(let m=f,C=p;m<C;m+=3){let y=o.getX(m),I=o.getX(m+1),E=o.getX(m+2);i=We(this,r,t,n,A,c,l,y,I,E),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}else if(a!==void 0)if(Array.isArray(r))for(let f=0,p=h.length;f<p;f++){let m=h[f],C=r[m.materialIndex],y=Math.max(m.start,u.start),I=Math.min(a.count,Math.min(m.start+m.count,u.start+u.count));for(let E=y,x=I;E<x;E+=3){let R=E,M=E+1,_=E+2;i=We(this,C,t,n,A,c,l,R,M,_),i&&(i.faceIndex=Math.floor(E/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{let f=Math.max(0,u.start),p=Math.min(a.count,u.start+u.count);for(let m=f,C=p;m<C;m+=3){let y=m,I=m+1,E=m+2;i=We(this,r,t,n,A,c,l,y,I,E),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}}};function As(d,t,e,n,i,s,r,o){let a;if(t.side===Ni?a=n.intersectTriangle(r,s,i,!0,o):a=n.intersectTriangle(i,s,r,t.side===yn,o),a===null)return null;ze.copy(o),ze.applyMatrix4(d.matrixWorld);let A=e.ray.origin.distanceTo(ze);return A<e.near||A>e.far?null:{distance:A,point:ze.clone(),object:d}}function We(d,t,e,n,i,s,r,o,a,A){d.getVertexPosition(o,Oe),d.getVertexPosition(a,Ye),d.getVertexPosition(A,Ke);let c=As(d,t,e,n,Oe,Ye,Ke,Qi);if(c){let l=new g;Wt.getBarycoord(Qi,Oe,Ye,Ke,l),i&&(c.uv=Wt.getInterpolatedAttribute(i,o,a,A,l,new tt)),s&&(c.uv1=Wt.getInterpolatedAttribute(s,o,a,A,l,new tt)),r&&(c.normal=Wt.getInterpolatedAttribute(r,o,a,A,l,new g),c.normal.dot(n.direction)>0&&c.normal.multiplyScalar(-1));let h={a:o,b:a,c:A,normal:new g,materialIndex:0};Wt.getNormal(Oe,Ye,Ke,h.normal),c.face=h,c.barycoord=l}return c}function cs(d){let t={};for(let e in d){t[e]={};for(let n in d[e]){let i=d[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone():Array.isArray(i)?t[e][n]=i.slice():t[e][n]=i}}return t}function rt(d){let t={};for(let e=0;e<d.length;e++){let n=cs(d[e]);for(let i in n)t[i]=n[i]}return t}var ls=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,hs=`#ifdef USE_ALPHAHASH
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
#endif`,us=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,ds=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,fs=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,ps=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,gs=`#ifdef USE_AOMAP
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
#endif`,ms=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,ws=`#ifdef USE_BATCHING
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
#endif`,Cs=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Bs=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Es=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,xs=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Ms=`#ifdef USE_IRIDESCENCE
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
#endif`,ys=`#ifdef USE_BUMPMAP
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
#endif`,Is=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Ss=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,vs=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,_s=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Ds=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Qs=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Rs=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,bs=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Ts=`#define PI 3.141592653589793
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
} // validated`,Us=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Fs=`vec3 transformedNormal = objectNormal;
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
#endif`,Gs=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Hs=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Ls=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,ks=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Ps="gl_FragColor = linearToOutputTexel( gl_FragColor );",Js=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Ns=`#ifdef USE_ENVMAP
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
#endif`,Os=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Ys=`#ifdef USE_ENVMAP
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
#endif`,Ks=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Vs=`#ifdef USE_ENVMAP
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
#endif`,zs=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Ws=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Xs=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,qs=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Zs=`#ifdef USE_GRADIENTMAP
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
}`,js=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,$s=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,tr=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,er=`uniform bool receiveShadow;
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
#endif`,nr=`#ifdef USE_ENVMAP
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
#endif`,ir=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,sr=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,rr=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,or=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,ar=`PhysicalMaterial material;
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
#endif`,Ar=`struct PhysicalMaterial {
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
}`,cr=`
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
#endif`,lr=`#if defined( RE_IndirectDiffuse )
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
#endif`,hr=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,ur=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,dr=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,fr=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,pr=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,gr=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,mr=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,wr=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Cr=`#if defined( USE_POINTS_UV )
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
#endif`,Br=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Er=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,xr=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Mr=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,yr=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ir=`#ifdef USE_MORPHTARGETS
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
#endif`,Sr=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,vr=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,_r=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Dr=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Qr=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Rr=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,br=`#ifdef USE_NORMALMAP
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
#endif`,Tr=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Ur=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Fr=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Gr=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Hr=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Lr=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,kr=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Pr=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Jr=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Nr=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Or=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Yr=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Kr=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Vr=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,zr=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Wr=`float getShadowMask() {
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
}`,Xr=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,qr=`#ifdef USE_SKINNING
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
#endif`,Zr=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,jr=`#ifdef USE_SKINNING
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
#endif`,$r=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,to=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,eo=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,no=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,io=`#ifdef USE_TRANSMISSION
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
#endif`,so=`#ifdef USE_TRANSMISSION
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
#endif`,ro=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,oo=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ao=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ao=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,co=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,lo=`uniform sampler2D t2D;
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
}`,ho=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,uo=`#ifdef ENVMAP_TYPE_CUBE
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
}`,fo=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,po=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,go=`#include <common>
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
}`,mo=`#if DEPTH_PACKING == 3200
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
}`,wo=`#define DISTANCE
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
}`,Co=`#define DISTANCE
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
}`,Bo=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Eo=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,xo=`uniform float scale;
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
}`,Mo=`uniform vec3 diffuse;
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
}`,yo=`#include <common>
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
}`,Io=`uniform vec3 diffuse;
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
}`,So=`#define LAMBERT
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
}`,vo=`#define LAMBERT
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
}`,_o=`#define MATCAP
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
}`,Do=`#define MATCAP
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
}`,Qo=`#define NORMAL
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
}`,Ro=`#define NORMAL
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
}`,bo=`#define PHONG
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
}`,To=`#define PHONG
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
}`,Uo=`#define STANDARD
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
}`,Fo=`#define STANDARD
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
}`,Go=`#define TOON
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
}`,Ho=`#define TOON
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
}`,Lo=`uniform float size;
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
}`,ko=`uniform vec3 diffuse;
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
}`,Po=`#include <common>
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
}`,Jo=`uniform vec3 color;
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
}`,No=`uniform float rotation;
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
}`,Oo=`uniform vec3 diffuse;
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
}`,Q={alphahash_fragment:ls,alphahash_pars_fragment:hs,alphamap_fragment:us,alphamap_pars_fragment:ds,alphatest_fragment:fs,alphatest_pars_fragment:ps,aomap_fragment:gs,aomap_pars_fragment:ms,batching_pars_vertex:ws,batching_vertex:Cs,begin_vertex:Bs,beginnormal_vertex:Es,bsdfs:xs,iridescence_fragment:Ms,bumpmap_pars_fragment:ys,clipping_planes_fragment:Is,clipping_planes_pars_fragment:Ss,clipping_planes_pars_vertex:vs,clipping_planes_vertex:_s,color_fragment:Ds,color_pars_fragment:Qs,color_pars_vertex:Rs,color_vertex:bs,common:Ts,cube_uv_reflection_fragment:Us,defaultnormal_vertex:Fs,displacementmap_pars_vertex:Gs,displacementmap_vertex:Hs,emissivemap_fragment:Ls,emissivemap_pars_fragment:ks,colorspace_fragment:Ps,colorspace_pars_fragment:Js,envmap_fragment:Ns,envmap_common_pars_fragment:Os,envmap_pars_fragment:Ys,envmap_pars_vertex:Ks,envmap_physical_pars_fragment:nr,envmap_vertex:Vs,fog_vertex:zs,fog_pars_vertex:Ws,fog_fragment:Xs,fog_pars_fragment:qs,gradientmap_pars_fragment:Zs,lightmap_pars_fragment:js,lights_lambert_fragment:$s,lights_lambert_pars_fragment:tr,lights_pars_begin:er,lights_toon_fragment:ir,lights_toon_pars_fragment:sr,lights_phong_fragment:rr,lights_phong_pars_fragment:or,lights_physical_fragment:ar,lights_physical_pars_fragment:Ar,lights_fragment_begin:cr,lights_fragment_maps:lr,lights_fragment_end:hr,logdepthbuf_fragment:ur,logdepthbuf_pars_fragment:dr,logdepthbuf_pars_vertex:fr,logdepthbuf_vertex:pr,map_fragment:gr,map_pars_fragment:mr,map_particle_fragment:wr,map_particle_pars_fragment:Cr,metalnessmap_fragment:Br,metalnessmap_pars_fragment:Er,morphinstance_vertex:xr,morphcolor_vertex:Mr,morphnormal_vertex:yr,morphtarget_pars_vertex:Ir,morphtarget_vertex:Sr,normal_fragment_begin:vr,normal_fragment_maps:_r,normal_pars_fragment:Dr,normal_pars_vertex:Qr,normal_vertex:Rr,normalmap_pars_fragment:br,clearcoat_normal_fragment_begin:Tr,clearcoat_normal_fragment_maps:Ur,clearcoat_pars_fragment:Fr,iridescence_pars_fragment:Gr,opaque_fragment:Hr,packing:Lr,premultiplied_alpha_fragment:kr,project_vertex:Pr,dithering_fragment:Jr,dithering_pars_fragment:Nr,roughnessmap_fragment:Or,roughnessmap_pars_fragment:Yr,shadowmap_pars_fragment:Kr,shadowmap_pars_vertex:Vr,shadowmap_vertex:zr,shadowmask_pars_fragment:Wr,skinbase_vertex:Xr,skinning_pars_vertex:qr,skinning_vertex:Zr,skinnormal_vertex:jr,specularmap_fragment:$r,specularmap_pars_fragment:to,tonemapping_fragment:eo,tonemapping_pars_fragment:no,transmission_fragment:io,transmission_pars_fragment:so,uv_pars_fragment:ro,uv_pars_vertex:oo,uv_vertex:ao,worldpos_vertex:Ao,background_vert:co,background_frag:lo,backgroundCube_vert:ho,backgroundCube_frag:uo,cube_vert:fo,cube_frag:po,depth_vert:go,depth_frag:mo,distanceRGBA_vert:wo,distanceRGBA_frag:Co,equirect_vert:Bo,equirect_frag:Eo,linedashed_vert:xo,linedashed_frag:Mo,meshbasic_vert:yo,meshbasic_frag:Io,meshlambert_vert:So,meshlambert_frag:vo,meshmatcap_vert:_o,meshmatcap_frag:Do,meshnormal_vert:Qo,meshnormal_frag:Ro,meshphong_vert:bo,meshphong_frag:To,meshphysical_vert:Uo,meshphysical_frag:Fo,meshtoon_vert:Go,meshtoon_frag:Ho,points_vert:Lo,points_frag:ko,shadow_vert:Po,shadow_frag:Jo,sprite_vert:No,sprite_frag:Oo},B={common:{diffuse:{value:new H(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new v},alphaMap:{value:null},alphaMapTransform:{value:new v},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new v}},envmap:{envMap:{value:null},envMapRotation:{value:new v},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new v}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new v}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new v},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new v},normalScale:{value:new tt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new v},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new v}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new v}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new v}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new H(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new H(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new v},alphaTest:{value:0},uvTransform:{value:new v}},sprite:{diffuse:{value:new H(16777215)},opacity:{value:1},center:{value:new tt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new v},alphaMap:{value:null},alphaMapTransform:{value:new v},alphaTest:{value:0}}},Ri={basic:{uniforms:rt([B.common,B.specularmap,B.envmap,B.aomap,B.lightmap,B.fog]),vertexShader:Q.meshbasic_vert,fragmentShader:Q.meshbasic_frag},lambert:{uniforms:rt([B.common,B.specularmap,B.envmap,B.aomap,B.lightmap,B.emissivemap,B.bumpmap,B.normalmap,B.displacementmap,B.fog,B.lights,{emissive:{value:new H(0)}}]),vertexShader:Q.meshlambert_vert,fragmentShader:Q.meshlambert_frag},phong:{uniforms:rt([B.common,B.specularmap,B.envmap,B.aomap,B.lightmap,B.emissivemap,B.bumpmap,B.normalmap,B.displacementmap,B.fog,B.lights,{emissive:{value:new H(0)},specular:{value:new H(1118481)},shininess:{value:30}}]),vertexShader:Q.meshphong_vert,fragmentShader:Q.meshphong_frag},standard:{uniforms:rt([B.common,B.envmap,B.aomap,B.lightmap,B.emissivemap,B.bumpmap,B.normalmap,B.displacementmap,B.roughnessmap,B.metalnessmap,B.fog,B.lights,{emissive:{value:new H(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Q.meshphysical_vert,fragmentShader:Q.meshphysical_frag},toon:{uniforms:rt([B.common,B.aomap,B.lightmap,B.emissivemap,B.bumpmap,B.normalmap,B.displacementmap,B.gradientmap,B.fog,B.lights,{emissive:{value:new H(0)}}]),vertexShader:Q.meshtoon_vert,fragmentShader:Q.meshtoon_frag},matcap:{uniforms:rt([B.common,B.bumpmap,B.normalmap,B.displacementmap,B.fog,{matcap:{value:null}}]),vertexShader:Q.meshmatcap_vert,fragmentShader:Q.meshmatcap_frag},points:{uniforms:rt([B.points,B.fog]),vertexShader:Q.points_vert,fragmentShader:Q.points_frag},dashed:{uniforms:rt([B.common,B.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Q.linedashed_vert,fragmentShader:Q.linedashed_frag},depth:{uniforms:rt([B.common,B.displacementmap]),vertexShader:Q.depth_vert,fragmentShader:Q.depth_frag},normal:{uniforms:rt([B.common,B.bumpmap,B.normalmap,B.displacementmap,{opacity:{value:1}}]),vertexShader:Q.meshnormal_vert,fragmentShader:Q.meshnormal_frag},sprite:{uniforms:rt([B.sprite,B.fog]),vertexShader:Q.sprite_vert,fragmentShader:Q.sprite_frag},background:{uniforms:{uvTransform:{value:new v},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Q.background_vert,fragmentShader:Q.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new v}},vertexShader:Q.backgroundCube_vert,fragmentShader:Q.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Q.cube_vert,fragmentShader:Q.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Q.equirect_vert,fragmentShader:Q.equirect_frag},distanceRGBA:{uniforms:rt([B.common,B.displacementmap,{referencePosition:{value:new g},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Q.distanceRGBA_vert,fragmentShader:Q.distanceRGBA_frag},shadow:{uniforms:rt([B.lights,B.fog,{color:{value:new H(0)},opacity:{value:1}}]),vertexShader:Q.shadow_vert,fragmentShader:Q.shadow_frag}};Ri.physical={uniforms:rt([Ri.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new v},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new v},clearcoatNormalScale:{value:new tt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new v},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new v},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new v},sheen:{value:0},sheenColor:{value:new H(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new v},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new v},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new v},transmissionSamplerSize:{value:new tt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new v},attenuationDistance:{value:0},attenuationColor:{value:new H(0)},specularColor:{value:new H(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new v},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new v},anisotropyVector:{value:new tt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new v}}]),vertexShader:Q.meshphysical_vert,fragmentShader:Q.meshphysical_frag};var zt=(1+Math.sqrt(5))/2,de=1/zt,ua=[new g(-zt,de,0),new g(zt,de,0),new g(-de,0,zt),new g(de,0,zt),new g(0,zt,-de),new g(0,zt,de),new g(-1,1,-1),new g(1,1,-1),new g(-1,1,1),new g(1,1,1)];var da=new Float32Array(16),fa=new Float32Array(9),pa=new Float32Array(4);var ga={[jn]:$n,[ti]:ii,[ei]:si,[qe]:ni,[$n]:jn,[ii]:ti,[si]:ei,[ni]:qe};function Xe(d,t,e){return!d||!e&&d.constructor===t?d:typeof t.BYTES_PER_ELEMENT=="number"?new t(d):Array.prototype.slice.call(d)}function Yo(d){return ArrayBuffer.isView(d)&&!(d instanceof DataView)}var ge=class{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,i=e[n],s=e[n-1];n:{t:{let r;e:{i:if(!(t<i)){for(let o=n+2;;){if(i===void 0){if(t<s)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(s=i,i=e[++n],t<i)break t}r=e.length;break e}if(!(t>=s)){let o=e[1];t<o&&(n=2,s=o);for(let a=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(i=s,s=e[--n-1],t>=s)break t}r=n,n=0;break e}break n}for(;n<r;){let o=n+r>>>1;t<e[o]?r=o:n=o+1}if(i=e[n],s=e[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=t*i;for(let r=0;r!==i;++r)e[r]=n[s+r];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Un=class extends ge{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ai,endingEnd:ai}}intervalChanged_(t,e,n){let i=this.parameterPositions,s=t-2,r=t+1,o=i[s],a=i[r];if(o===void 0)switch(this.getSettings_().endingStart){case Ai:s=t,o=2*e-n;break;case ci:s=i.length-2,o=e+i[s]-i[s+1];break;default:s=t,o=n}if(a===void 0)switch(this.getSettings_().endingEnd){case Ai:r=t,a=2*n-e;break;case ci:r=1,a=n+i[1]-i[0];break;default:r=t-1,a=e}let A=(n-e)*.5,c=this.valueSize;this._weightPrev=A/(e-o),this._weightNext=A/(a-n),this._offsetPrev=s*c,this._offsetNext=r*c}interpolate_(t,e,n,i){let s=this.resultBuffer,r=this.sampleValues,o=this.valueSize,a=t*o,A=a-o,c=this._offsetPrev,l=this._offsetNext,h=this._weightPrev,u=this._weightNext,f=(n-e)/(i-e),p=f*f,m=p*f,C=-h*m+2*h*p-h*f,y=(1+h)*m+(-1.5-2*h)*p+(-.5+h)*f+1,I=(-1-u)*m+(1.5+u)*p+.5*f,E=u*m-u*p;for(let x=0;x!==o;++x)s[x]=C*r[c+x]+y*r[A+x]+I*r[a+x]+E*r[l+x];return s}},Fn=class extends ge{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let s=this.resultBuffer,r=this.sampleValues,o=this.valueSize,a=t*o,A=a-o,c=(n-e)/(i-e),l=1-c;for(let h=0;h!==o;++h)s[h]=r[A+h]*l+r[a+h]*c;return s}},Gn=class extends ge{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}},Et=class{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Xe(e,this.TimeBufferType),this.values=Xe(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Xe(t.times,Array),values:Xe(t.values,Array)};let i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Gn(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Fn(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Un(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Ze:e=this.InterpolantFactoryMethodDiscrete;break;case In:e=this.InterpolantFactoryMethodLinear;break;case nn:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ze;case this.InterpolantFactoryMethodLinear:return In;case this.InterpolantFactoryMethodSmooth:return nn}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t}return this}trim(t,e){let n=this.times,i=n.length,s=0,r=i-1;for(;s!==i&&n[s]<t;)++s;for(;r!==-1&&n[r]>e;)--r;if(++r,s!==0||r!==i){s>=r&&(r=Math.max(r,1),s=r-1);let o=this.getValueSize();this.times=n.slice(s,r),this.values=this.values.slice(s*o,r*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,i=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let r=null;for(let o=0;o!==s;o++){let a=n[o];if(typeof a=="number"&&isNaN(a)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,a),t=!1;break}if(r!==null&&r>a){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,a,r),t=!1;break}r=a}if(i!==void 0&&Yo(i))for(let o=0,a=i.length;o!==a;++o){let A=i[o];if(isNaN(A)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,A),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===nn,s=t.length-1,r=1;for(let o=1;o<s;++o){let a=!1,A=t[o],c=t[o+1];if(A!==c&&(o!==1||A!==t[0]))if(i)a=!0;else{let l=o*n,h=l-n,u=l+n;for(let f=0;f!==n;++f){let p=e[l+f];if(p!==e[h+f]||p!==e[u+f]){a=!0;break}}}if(a){if(o!==r){t[r]=t[o];let l=o*n,h=r*n;for(let u=0;u!==n;++u)e[h+u]=e[l+u]}++r}}if(s>0){t[r]=t[s];for(let o=s*n,a=r*n,A=0;A!==n;++A)e[a+A]=e[o+A];++r}return r!==t.length?(this.times=t.slice(0,r),this.values=e.slice(0,r*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,i=new n(this.name,t,e);return i.createInterpolant=this.createInterpolant,i}};Et.prototype.TimeBufferType=Float32Array;Et.prototype.ValueBufferType=Float32Array;Et.prototype.DefaultInterpolation=In;var $t=class extends Et{constructor(t,e,n){super(t,e,n)}};$t.prototype.ValueTypeName="bool";$t.prototype.ValueBufferType=Array;$t.prototype.DefaultInterpolation=Ze;$t.prototype.InterpolantFactoryMethodLinear=void 0;$t.prototype.InterpolantFactoryMethodSmooth=void 0;var Hn=class extends Et{};Hn.prototype.ValueTypeName="color";var Ln=class extends Et{};Ln.prototype.ValueTypeName="number";var kn=class extends ge{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let s=this.resultBuffer,r=this.sampleValues,o=this.valueSize,a=(n-e)/(i-e),A=t*o;for(let c=A+o;A!==c;A+=4)Lt.slerpFlat(s,0,r,A-o,r,A,a);return s}},tn=class extends Et{InterpolantFactoryMethodLinear(t){return new kn(this.times,this.values,this.getValueSize(),t)}};tn.prototype.ValueTypeName="quaternion";tn.prototype.InterpolantFactoryMethodSmooth=void 0;var te=class extends Et{constructor(t,e,n){super(t,e,n)}};te.prototype.ValueTypeName="string";te.prototype.ValueBufferType=Array;te.prototype.DefaultInterpolation=Ze;te.prototype.InterpolantFactoryMethodLinear=void 0;te.prototype.InterpolantFactoryMethodSmooth=void 0;var Pn=class extends Et{};Pn.prototype.ValueTypeName="vector";var Jn=class{constructor(t,e,n){let i=this,s=!1,r=0,o=0,a,A=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(c){o++,s===!1&&i.onStart!==void 0&&i.onStart(c,r,o),s=!0},this.itemEnd=function(c){r++,i.onProgress!==void 0&&i.onProgress(c,r,o),r===o&&(s=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(c){i.onError!==void 0&&i.onError(c)},this.resolveURL=function(c){return a?a(c):c},this.setURLModifier=function(c){return a=c,this},this.addHandler=function(c,l){return A.push(c,l),this},this.removeHandler=function(c){let l=A.indexOf(c);return l!==-1&&A.splice(l,2),this},this.getHandler=function(c){for(let l=0,h=A.length;l<h;l+=2){let u=A[l],f=A[l+1];if(u.global&&(u.lastIndex=0),u.test(c))return f}return null}}},Ko=new Jn,Nn=class{constructor(t){this.manager=t!==void 0?t:Ko,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(i,s){n.load(t,i,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};Nn.DEFAULT_MATERIAL_NAME="__DEFAULT";var Yn="\\[\\]\\.:\\/",Vo=new RegExp("["+Yn+"]","g"),Kn="[^"+Yn+"]",zo="[^"+Yn.replace("\\.","")+"]",Wo=/((?:WC+[\/:])*)/.source.replace("WC",Kn),Xo=/(WCOD+)?/.source.replace("WCOD",zo),qo=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Kn),Zo=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Kn),jo=new RegExp("^"+Wo+Xo+qo+Zo+"$"),$o=["material","materials","bones","map"],On=class{constructor(t,e,n){let i=n||G.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=n.length;i!==s;++i)n[i].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},G=class d{constructor(t,e,n){this.path=e,this.parsedPath=n||d.parseTrackName(e),this.node=d.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new d.Composite(t,e,n):new d(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Vo,"")}static parseTrackName(t){let e=jo.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let s=n.nodeName.substring(i+1);$o.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(s){for(let r=0;r<s.length;r++){let o=s[r];if(o.name===e||o.uuid===e)return o;let a=n(o.children);if(a)return a}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,i=e.propertyName,s=e.propertyIndex;if(t||(t=d.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let A=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let c=0;c<t.length;c++)if(t[c].name===A){A=c;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(A!==void 0){if(t[A]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[A]}}let r=t[i];if(r===void 0){let A=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+A+"."+i+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let a=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[s]!==void 0&&(s=t.morphTargetDictionary[s])}a=this.BindingType.ArrayElement,this.resolvedProperty=r,this.propertyIndex=s}else r.fromArray!==void 0&&r.toArray!==void 0?(a=this.BindingType.HasFromToArray,this.resolvedProperty=r):Array.isArray(r)?(a=this.BindingType.EntireArray,this.resolvedProperty=r):this.propertyName=i;this.getValue=this.GetterByBindingType[a],this.setValue=this.SetterByBindingTypeAndVersioning[a][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};G.Composite=On;G.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};G.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};G.prototype.GetterByBindingType=[G.prototype._getValue_direct,G.prototype._getValue_array,G.prototype._getValue_arrayElement,G.prototype._getValue_toArray];G.prototype.SetterByBindingTypeAndVersioning=[[G.prototype._setValue_direct,G.prototype._setValue_direct_setNeedsUpdate,G.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[G.prototype._setValue_array,G.prototype._setValue_array_setNeedsUpdate,G.prototype._setValue_array_setMatrixWorldNeedsUpdate],[G.prototype._setValue_arrayElement,G.prototype._setValue_arrayElement_setNeedsUpdate,G.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[G.prototype._setValue_fromArray,G.prototype._setValue_fromArray_setNeedsUpdate,G.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var ma=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:bi}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=bi);var ki=[{},{temples:-8,browHeight:19,browArch:12,eyeSize:24,eyeSpace:8,eyeTilt:18,bridge:-17,noseWidth:-24,noseLength:-15,tipAngle:12,cheekbone:31,cheekVolume:6,mouthWidth:-4,upperLip:26,lowerLip:21,jawWidth:-31,chinLength:-11,chinWidth:-14},{faceWidth:17,forehead:9,eyeSpace:-12,eyeTilt:-16,eyeOpen:14,noseWidth:11,noseLength:-26,cheekVolume:38,cheekbone:13,mouthWidth:20,upperLip:13,lowerLip:17,mouthHeight:5,chinLength:-26,jawWidth:-8},{temples:9,browHeight:18,browArch:18,eyeSize:12,eyeSpace:21,eyeTilt:31,noseWidth:36,bridge:-32,noseLength:-8,noseDepth:-20,tipAngle:11,cheekbone:28,cheekVolume:11,mouthWidth:28,upperLip:37,lowerLip:31,chinDepth:19,jawWidth:-7},{faceWidth:-21,forehead:8,temples:-13,browHeight:-5,eyeSize:7,eyeTilt:9,eyeDepth:-18,noseWidth:-18,bridge:18,noseLength:16,noseDepth:14,cheekbone:14,cheekVolume:-17,lowerLip:9,mouthWidth:-11,jawWidth:-8,chinDepth:9,chinLength:19},{faceWidth:22,temples:19,browHeight:-22,browDepth:35,browArch:-11,eyeSize:-6,eyeSpace:-7,eyeDepth:-16,bridge:23,noseWidth:17,noseDepth:22,noseLength:16,cheekbone:7,cheekVolume:-21,jawWidth:36,jawHeight:-26,chinLength:15,chinWidth:27,chinDepth:25,mouthWidth:11},{faceWidth:11,browHeight:-18,browArch:-21,eyeSize:5,eyeTilt:19,eyeOpen:-14,eyeSpace:17,noseWidth:9,bridge:-22,cheekbone:24,cheekVolume:-7,mouthWidth:10,lowerLip:13,chinWidth:18,jawWidth:22,chinLength:10},{faceWidth:-4,temples:-9,browHeight:-13,browDepth:19,eyeSpace:3,eyeOpen:-14,bridge:21,noseLength:32,noseDepth:26,tipAngle:-14,cheekbone:24,cheekVolume:-13,mouthWidth:13,chinWidth:12,chinLength:7,chinDepth:24,earSize:13}];var Pi=[{Right_eye:["fAABAAMABAAFAAEAFgADAAkACgB8AHsADgAPAAQAEQAWABAAHAAdAAoAHQAgAAoAIwAkAA4AJAAPAA4AJAAmAA8AJgAnAA8AJgAoACkAJgApACcAKAAqABAAKAAQACkAKgARABAAEQArABYAKwAVABYALAAYABUAGAAuABsALgAcABsALgAdABwAHQAyACAAMgAzACEAMgAhACAAMwAjADYAMwA2ACEAIwAOADYARAAmADcAPAAuAFkAQQA3AD4AQwBEADcAQwA3AEEARQBIAEQASQBIAEUASQBMAEgASwBMAEkASwBQAEwAUQBQAEsAUQBTAFAAWABZAFMAWABTAFQAWwBZAFgAWwA8AFkAXQA8AFsAXQBgADwAYQBgAF0AYQBkAGAAZQBoAGQAZQBkAGEAaQBoAGUAaQBuAGgAbwBuAGkAbwByAG4APgByAG8AQQA+AHMARQBEAEMAVABTAFEAcwA+AG8ACQADAAUABQADAAEAewB8AAMAGAB7AAMAGAAbAHsAIAAhAHwABQAQAAkAEAAWAAkAGwAKAHsACgAgAHwAIQA2AAEANgAEAAEAIQABAHwADwAFAAQADwAnAAUAJwApAAUAKQAQAAUAFgAVAAMAFQAYAAMAGwAcAAoANgAOAAQAPgAkACMAPgA3ACYAPgAmACQARAAoACYARABIACgASAAqACgASABMACoATAARACoATABQABEAUAArABEAUABTACsAUwAVACsAUwAsABUAUwBZACwAWQAYACwAWQAuABgAPABgAC4AYAAdAC4AYABkAB0AZABoADIAZAAyAB0AaABuADMAaAAzADIAbgByACMAbgAjADMAcgA+ACMAgQBBAHMAgwBBAIEAgwBDAEEAhQBFAEMAhQBDAIMAhwBJAEUAhwBFAIUAiQBLAEkAiQBJAIcAiwBRAEsAiwBLAIkAjQBUAFEAjQBRAIsAjwBYAFQAjwBUAI0AkQBbAFgAkQBYAI8AkwBdAFsAkwBbAJEAlQBhAF0AlQBdAJMAlwBhAJUAlwBlAGEAmQBlAJcAmQBpAGUAmwBpAJkAmwBvAGkAnQBvAJsAcwBvAJ0AgQBzAJ8AnwBzAJ0AsQCBAJ8AsQCfALAAsQCDAIEAswCFAIMAswCDALEAswCHAIUAtQCJAIcAtQCHALMAtQCLAIkAtwCNAIsAtwCLALUAtwCPAI0AuQCRAI8AuQCPALcAuQCTAJEAugCVAJMAugCTALkAvACXAJUAvACVALoAvACZAJcAvACbAJkAsACdAJsAsACbALwAsACfAJ0AvwCxALAAwACxAL8AwACzALEAwQCzAMAAwQC1ALMAwgC1AMEAwgC3ALUAwwC3AMIAwwC5ALcAugC5AMMAxwC8ALoAxwCwALwAvwCwAMcAxwDAAL8AxwDBAMAAxwDCAMEAxwDDAMIAxwC6AMMA","HQABAAMAPgAPADYAKQBIABEAEQBQAAkAUAAVAAkAIABuADYAkwAYAFQAkwAuABgAkwBhAC4ACQADAAEAGAAuAAMAIAA2AAEAAQARAAkALgAdAAMAHQAgAAEANgAPAAEADwApAAEAKQARAAEACQAVAAMAFQAYAAMAPgBDAA8AQwApAA8AQwBIACkASABQABEAVAAVAFAAVAAYABUAYQAdAC4AYQBpACAAYQAgAB0AaQBuACAAbgA+ADYAgQBDAD4AhwBIAEMAhwBDAIEAiwBQAEgAiwBIAIcAtwBUAFAAtwBQAIsAkwBUALcAmwBpAGEAmwBuAGkAngBuAJsAngA+AG4AgQA+AJ4AugBhAJMAngCbALwAvwCBAJ4AwQCHAIEAwQCBAL8AwQCLAIcAtwCLAMEAugCTALcAvABhALoAvACbAGEAvwCeALwAxwDBAL8AxwC3AMEAxwC6ALcAxwC8ALoAxwC/ALwA"],Left_eye:["AQACAAMABAADAHwABAAgAAsABAALAAMAFgAqAH4AGwAvAAQALwAfAAQAHwAgAAQAfwAjAAsAJAAmAAwAJgAQAAwAJgAnABAAJwAoABIAJwASABAAKAAWABIAKgArACwAKgAsAH4AKwAtABoAKwAaACwALQAuABsALQAbABoALgAvABsAHwAyACAAMgB/ACAAMgAzAH8AMwAjAH8AMwA0ACMANAA3ACQANAAkACMANwAmACQAOgAvADkAOgAfAC8AZAAfADoAQwBEAD4AQwA+AD0ARwBIAEQARwBEAEMASwBIAEcASwBOAEgATwBOAEsATwBUAE4AUwBUAE8AUwBYAFQAWQBYAFMAWQBcAFgAXQBcAFkAXQA5AFwAXwA6ADkAYQA6AF8AYwBkADoAYwA6AGEAZQBoAGQAZQBkAGMAawBsAGgAawBoAGUAcQB0AG8APQA+AHQAPQB0AHEAXwA5AF0AdwBsAGsAdwBvAGwAcQBvAHcAfgB8AAIACwABAAMAfAADAAIADAAQAAEAEAASAAEAEgAWAAIAFgB+AAIAfgAaAHwAIAB/AAsACwAMAAEAEgACAAEAfgAsABoAGgAbAHwAGwAEAHwAIwAkAAsAJAAMAAsAPgAnACYAPgBEACcARAAoACcARABIACgASAAWACgASABOABYATgAqABYATgBUACoAVAArACoAVABYACsAWAAtACsAWABcAC0AXAAuAC0AXAA5AC4AOQAvAC4AZAAyAB8AZABoADIAaAAzADIAaABsADMAbAA0ADMAbABvADcAbAA3ADQAbwB0ACYAbwAmADcAdAA+ACYAggBDAD0AggA9AIEAhABHAEMAhABDAIIAhgBLAEcAhgBHAIQAiABPAEsAiABLAIYAigBPAIgAigBTAE8AjABTAIoAjABZAFMAjgBZAIwAjgBdAFkAkABdAI4AkABfAF0AkgBfAJAAkgBhAF8AlABhAJIAlABjAGEAlgBjAJQAlgBlAGMAmABlAJYAmABrAGUAmgBrAJgAmgB3AGsAnAB3AJoAnABxAHcAngBxAJwAgQA9AHEAgQBxAJ4AsgCCAIEAsgCBALEAsgCEAIIAtACGAIQAtACEALIAtACIAIYAtgCKAIgAtgCIALQAtgCMAIoAuACOAIwAuACMALYAuACQAI4AugCSAJAAugCQALgAugCUAJIAugCWAJQAvACWALoAvACYAJYAvACaAJgAvgCaALwAvgCcAJoAvgCeAJwAsQCeAL4AsQCBAJ4AvwCyALEAwACyAL8AwAC0ALIAwQC0AMAAwQC2ALQAwgC2AMEAwgC4ALYAwwC4AMIAwwC6ALgAxAC6AMMAxAC8ALoAxgC+ALwAxgCxAL4AvwCxAMYAyQDAAL8AyQDBAMAAyQDCAMEAyQDDAMIAyQDEAMMAyQC8AMQAyQDGALwAyQC/AMYA","CwACAAYAGgAvAAYALwALAAYARAAWABAAXAAvABoALwBkAAsAZAA0AAsAXwAvAFwAZAAvAF8APQBEAHQARwBEAD0AZQBkAF8AawA0AGQAawBkAGUAawA3ADQAdAA3AGsAGQAGAAIANwAQAAIAEAAWAAIAFgAZAAIAGQAaAAYACwA3AAIANAA3AAsAdAAQADcAdABEABAARwAWAEQARwBPABYATwAZABYATwBUABkAVAAaABkAVABcABoAhAA9AIEAhABHAD0AiABHAIQAiABPAEcAjABPAIgAjABUAE8AjABcAFQAkABcAIwAkABfAFwAlABfAJAAlABlAF8AvgBrAGUAvgB0AGsAgQB0AL4AgQA9AHQAvABlAJQAvgBlALwAvwCEAIEAvwCBAL4AwQCIAIQAwQCEAL8AwQCMAIgAwwCQAIwAwwCMAMEAlACQAMMAvACUAMMAvwDDAMEAvwC8AMMAvwC+ALwA"],Individual_brow_hairs:["AAABAAIAAwAEAAUAEgATABUAFwAYABkAKgArACwALQAuAC8ATABNAE4AWQBaAFsAeAB5AHoAewB8AH0AgACBAIIAhwCIAIkAlgCXAJgAnwCgAKEAoACiAKEAoQCiAKQApQCmAKcArACtAK4AswC0ALUAvgC/AMAAyQDKAMsAzQDOAM8AzwDOANAA0QDSANMA1ADVANYA1QDXANYA2ADZANoA6ADnAOkA8wD0APUA/gD/AAABBgEHAQkBCwEMAQ0BEAERARMBFQEWARcBFwEWARgBLwEuATABPAE9AT4BPwFAAUEBSgFLAUwBTQFOAU8BUAFRAVIBWwFcAV0BawFsAW0BbgFvAXABbwFxAXABcwF0AXUBfgF/AYABgAF/AYEBggGDAYUBhwGIAYkBigGLAYwBiwGNAYwBjgGPAZABkAGPAZEBkgGTAZQBlAGTAZUBkwGWAZUBngGfAaABpQGmAacBqwGsAa0BsgGzAbQBtQG2AbcBugG5AbsBvgG/AcABxwHGAcgBxgHJAcgB0gHTAdQB1wHZAdgB2AHZAdoB2wHcAd0B3QHcAd4B4gHjAeQB5AHjAeUB4wHmAeUB5wHoAekB6QHoAeoB6wHsAe0B8wH0AfUB/wEAAgECAAICAgECAwIEAgUCBwIIAgkCCQIIAgoCDwIQAhECEgITAhQCEwIVAhQCFAIVAhYCFwIYAhkCIwIkAiUCJQIkAiYCJwIoAikCKAIqAikCPwJAAkICRQJEAkcCSAJJAkoCTAJNAk4CTwJQAlECUwJUAlUCVgJXAlgCWQJaAlsCWgJcAlsCZQJmAmcCaAJpAmoCagJpAmsCbAJtAm4CbgJtAm8CdgJ3AngCewJ8An0CfAJ+An0CgwKEAoUCigKLAowCjgKPApACjwKRApACkAKRApIClwKYApoCngKgAp8CpQKmAqcCpwKmAqgCpgKpAqgCrwKwArECugK7ArwCuwK9ArwCvgK/AsACwAK/AsECvwLCAsECyALJAsoCygLJAssCyQLMAssCzQLOAs8C0gLRAtMC3ALdAt4C3wLgAuEC6ALpAuoC7ALtAu8C/AL9Av8CEwMUAxYDGQMaAxsDIAMhAyIDIgMhAyMDLAMtAy4DQgNDA0QDWANZA1sDYQNiA2MDZgNnA2gDZwNpA2gDagNrA2wDfQN+A4ADggODA4QDhwOIA4kDigOLA4wDiwONA4wDjAONA44DkwOUA5UDlgOXA5gDmQOaA5wDogOjA6QDrQOuA68DsAOxA7IDtwO4A7kDwgPDA8QDywPMA80D0gPTA9QD3APdA94D3wPgA+ED9wP4A/kD/gP/AwAEDQQOBA8EEAQRBBIEGQQaBBsEHQQeBB8EJAQlBCYELwQwBDEEPwRABEEEQgRDBEUESgRLBEwESwRNBEwEWwRcBF0EYARhBGIEYQRjBGIEcQRyBHMEiwSMBI0ErQSuBK8EtAS1BLYEuAS5BLoEwwTEBMUEygTLBMwE2QTaBNsE9QT2BPcE+AT5BPoEBgUHBQgFCQUKBQsFDAUNBQ4FDwUQBREFHgUfBSAFLAUtBS8FNAU1BTYFUQVSBVMFVwVYBVkFZAVlBWYFawVsBW0FdgV3BXgFfQV+BX8FiAWJBYoFmgWbBZwFnQWeBZ8FoAWhBaIFowWkBaUFpQWkBaYFrwWxBbAFwAXCBcEFxAXGBcUFzAXOBc0F0AXRBdIF0gXRBdMF2QXaBdsF5AXlBeYF5gXlBecF5QXpBecF7gXvBfAF8QXyBfMF9AX1BfYF9gX1BfcF+QX6BfsF+wX6BfwF+gX+BfwFAAYCBgEGAwYEBgUGFQYWBhcGHwYgBiEGIQYgBiIGKAYpBioGKwYuBi0GNAY1BjYGNwY4BjkGOgY7BjwGPAY7Bj0GPwZABkEGRAZGBkUGRQZGBkcGSAZJBkoGSwZMBk0GTQZMBk4GTAZQBk4GUgZTBlQGVAZTBlUGWwZeBlwGYAZjBmEGZAZlBmYGdQZ2BncGdwZ2BngGdgZ5BngGewZ+BnwGfwaABoEGjgaPBpAGjwaRBpAGkAaRBpIGmAaZBpoGmQabBpoGnAadBp4GnQafBp4GoAahBqIGoQajBqIGqAapBqoGqQasBqoGwQbCBsMGwwbCBsQGyQbKBssGygbMBssG0QbSBtMG2QbcBtsG3gbfBuAG4AbfBuEG6gbrBuwG7QbuBu8G/wYABwEHAQcABwIHAAcDBwIHBAcFBwYHBQcHBwYHCAcLBwoHFQcXBxYHFgcXBxgHHgcfByAHIgclByMHKgcrBywHLAcrBy0HMgczBzQHNgc3BzgHNwc5BzgHOAc5BzoHOwc8Bz0HPQc8Bz4HRAdFB0YHSgdNB0wHVQdUB1YHVAdXB1YHWQdcB1oHbQduB28HbgdwB28HbwdwB3EHcwd0B3UHdQd0B3YHgQeCB4MHhQeGB4cHkAeRB5IHkQeUB5IHlweZB5gHmAeZB5oHmQecB5oHnQeeB58HoAejB6IHpQemB6cHpwemB6gHpgepB6gHvAe9B74HvwfCB8EHxAfFB8YHxwfIB8kHyQfIB8oHzAfNB84HzgfNB88H0AfTB9IH2QfaB9sH5AfnB+YH6QfqB+sH8AfxB/IH8QfzB/IH9Qf4B/YH+gf9B/wH/wcACAEIAQgACAIIAAgDCAIIBAgFCAYICwgMCA0IEwgUCBUIFQgUCBYIGAgZCBoIGwgcCB0IHQgcCB4IHggcCB8IIwgkCCUIJAgmCCUIJwgoCCkIKAgqCCkIMQgwCDIIMAgzCDIIPAg9CD4IQAhBCEIIUghTCFQIVAhTCFUIZQhkCGYIZghkCGcIaQhrCGoIaghrCGwIcQhyCHMIdAh1CHYIdQh3CHYIeQh7CHoIegh7CHwIfAh7CH0Iewh+CH0IfwiACIEIggiDCIQIhQiGCIcIjQiQCI4IkQiSCJMIoQiiCKMIpginCKgIqQiqCKsIsAixCLIItgi3CLgIxQjGCMcIxwjGCMgI1gjYCNcI4wjmCOUI8wj0CPUI+gj7CPwI/Aj7CP0I/gj/CAAJAQkCCQMJBAkFCQYJCwkOCQ0JEAkRCRIJGwkeCR0JIgklCSQJLgkvCTAJMgk1CTQJRglJCUgJSglNCUwJYwllCWQJZwloCWkJaQloCWsJcAlzCXIJdQl4CXcJegl7CXwJgQmECYMJhgmJCYgJiwmOCY0JowmmCaUJqAmpCaoJqgmpCasJqQmtCasJrgmvCbAJsQmyCbMJvAm9Cb4JywnOCc0J0AnRCdIJ1gnZCdcJ2wneCd0J5AnlCeYJ6wnsCe0J7QnsCe4J7wnwCfEJ8QnwCfIJ8An0CfIJAQoCCgMKAwoCCgQKAgoGCgQKCAoLCgoKFAoXChYKIAohCiIKIgohCiMKLQowCi8KMQoyCjMKMwoyCjQKNwo2CjgKNgo5CjgKOgo9CjwKPwpACkEKTApLCk4KTwpQClEKUQpQClIKUApTClIKcApxCnIKdwp6CnkKfAp9Cn4KgwqECoUKigqLCowKpAqlCqYKpwqoCqkKqgqtCqwKsQqzCrIKuwq8Cr0K0ArRCtIK5QrmCucK6ArpCuoK/Ar9Cv4K/woACwELAgsDCwQLFwsYCxkL","FwAYABkAWQBaAFsAvgC/AMAA1ADVANYASgFLAUwBawFsAW0BcwF0AXUBhwGIAYkBsgGzAbQB1wHZAdoBFwIYAhkCUwJUAlUCZQJmAmcCkAKRApICGQMaAxsDLAMtAy4DQgNDA0QDZgNnA2gDhwOIA4kDogOjA6QD0gPTA9QD3wPgA+ED/gP/AwAEcQRyBHMErQSuBK8EygTLBMwE2QTaBNsE+AT5BPoEDAUNBQ4FNAU1BTYFwAXCBcEF7gXvBfAF+wX+BfwFAwYEBgUGKAYpBioGTQZMBk4GTAZQBk4GUgZTBlQGfwaABoEG6gbrBuwG7QbuBu8GCAcLBwoHvAe9B74HcQhyCHMIfwiACIEIhQiGCIcIsAixCLII8wj0CPUI+gj7CPwI/gj/CAAJGwkeCR0JdQl4CXcJegl7CXwJqgmpCasJrgmvCbAJ5AnlCeYJAwoCCgQKAgoGCgQKLQowCi8KPwpACkEKcApxCnIKpwqoCqkK/Ar9Cv4K/woACwEL"],Articulated_lashes:["CAAJAAoACwAMAA0ADgAPABAAEQASABMAGAAZABoAHwAgACEAJgAnACgARQBGAEcAUABRAFIAYwBkAGUAagBtAGwAcwB0AHUAdQB0AHYAdAB4AHYAhgCJAIgAjQCPAI4AlACVAJYAqQCsAKsArwCxALAA5QDmAOcA6gDtAOwA7wDwAPEA+QD6APsAAAEBAQIBAwEEAQUBBgEHAQgBEAESAREBHQEfAR4BNgE3ATgBOQE6ATsBPAE9AT4BPwFAAUEBTgFPAVABUQFSAVMBWAFZAVoBawFsAW0BfgF/AYABgQGCAYMBiAGJAYoBpAGlAaYBpwGoAakBqgGrAawBuQG6AbsBvAG9Ab4BwgHDAcQBxQHGAccByAHJAcoBywHMAc0B2wHcAd0B3gHfAeAB4QHiAeMB6wHsAe0B7gHvAfAB9QH2AfcB+AH5AfoBBwIIAgkCCgILAgwCYQJiAmMCaAJpAmoCeAJ5AnoChAKFAoYChQKHAoYCiAKJAooCjAKNAo4CmwKcAp0CywLMAs0CzgLPAtAC0QLSAtMC2ALZAtoC5QLmAucC6gLrAu0C8wL0AvUCAQMCAwMDAgMEAwMDBwMIAwkDGAMZAxoDHQMeAx8DKAMpAyoDLQMvAzADNQM2AzcDWgNbA1wDZgNnA2gDeQN6A3sDfAN9A38DjAOLA40DjgOPA5ADkQOSA5MDlAOVA5YDmwOcA50DngOfA6EDrQOuA68DuAO5A7oDuwO8A70DzwPQA9ED2gPbA9wD3QPeA98D4APhA+ID4wPkA+UD6gPrA+wD6wPtA+wD",""],Hairline_and_crown:["CgArACAAIAAxABUABAAJAAoAFQAhACMAJgAjACUAJgAlABgAHAA0AB8AHAAfAAAAAAAfAAIACQArAAoAMQAhABUAAgAuAAQABAAuADYABAA2AAkAIwBLACUACQA3ACsAIAArADEAJQBLABgAHwBGAAIANAA8AB8AAgBGAC4ACQBIADcAGABBABoARgA9AC4ACQA2AEgAKwBDADEAMQBEACEAIQBeACMAPABGAB8AKwA3AGMAIwBeAEsASwBBABgANABMADwAMQBoAEQANwBvAGMAKwBjAEMAMQBDAGgAIQBwAF4ASwBeAFIATABXADwALgBZADYANgBZAEgARABwACEASwBWAEEAPABlAEYARgBlAD0ASABvADcAYwBsAEMAVwBlADwAPQBuAC4AUgBWAEsALgBuAFkAbwBzAGMAcwBsAGMAbABoAEMAVwBxAGUAPQCMAG4AaACmAEQAUgB3AFYAPQBlAIwAbAB7AGgAWQCRAEgASACRAG8AcwB/AGwApgCBAEQARACBAHAAkQBzAG8AewChAGgAXgCeAFIAVgAeAUEAbgCXAFkAbAB/AHsAowCeAF4AngB3AFIAdwC/AFYAXgBwAKMAcQDBAGUAjACXAG4AlwCRAFkAkQCZAHMAcwCZAJsAoQCsAGgAVgC/AB4BZQCfAIwAjACfAJcAcwCbAH8AaACsAKYAwQCfAGUAlwCqAJEAfwDJAHsAkQCqAJkAmwDDAH8AfwDDAMkAewCyAKEAoQCyAKwAqgDIAJkAcACBANkAcADZALwAcAC8AKMAyQDWAHsAewDWALIAmwCZAMMArADXAKYAngAvAXcA1gDfALIAsgDfAKwArADfANcAwQDwAJ8AnwDwAJcA1wDtAKYApgDtAIEA4gCqAJcAwwCZAP4AyQD5ANYA3wDzANcA8ADiAJcAvADoAKMAowDoAJ4AyAD+AJkAwwD+AMkA1wDzAO0A7QDuAIEA+QALAdYA1gALAd8AgQDuANkA2QAoAbwAqgDiAAkBqgAJAcgA/gD3AMkA3wALAfoAngDoAC8ByQD3APkA3wADAfMA8wADAe0A8AATAeIACQEKAcgAKAHoALwA4gATAQkByAAKAf4A9wALAfkA+gADAd8A9wAzAQsBAwElAe0A7gAmAdkA/gAiAfcA+gA1AQMBNQElAQMBQQAeARoA/gA3ASIBIgEzAfcA2QAmASgBvwBzAR4BEwExAQkBCgE3Af4ACwE5AfoA7QAlAe4AJgFVASgBLwE2AXcACgEJATcBMwE5AQsB+gA5ATUB7gAlASYBCQExATcBdwBzAb8ANwE8ASIBIgE8AUwBIgFMATMBNQFAASUBMQE8ATcB6ABgAS8BdwA2AXMBMwFRATkBOQFRATUBJQFjASYBKAFgAegAMwFMAVEBNQFRAUABJQFAAWMBUQFXAUABJgFjAW0BJgFtAVUBYAFxAS8BPAFbAUwBKAFVAWABWwFhAUwBTAFnAVEBZwFXAVEBLwFvATYBVwF1AUABQAFpAWMBWwFsAWEBdQFpAUABVQF+AWABNgGeAXMBbQF+AVUBLwFxAW8BaQFtAWMBTAFhAWcBZwF1AVcBYQGaAWcBaQGDAW0BYQGHAZoBaQF1AYMBYAF+AXEBZwGkAXUBbQGYAX4BbwGeATYBHgGGARoAGgCGARsApAGSAXUBbQGDAZgBhwGOAZoBmgG7AWcBkgGDAXUBfgGdAXEBlgGOAZUBZwG7AaQBlgGmAY4BjgGmAZoBmAGdAX4BcQG4AW8BkgGkAaUBkgGlAYMBnQG4AXEBmgGmAbsBpQGoAYMBgwGoAZgBpAG0AaUBngG6AXMBtAG1AaUBpQG1AagBmAGwAZ0BmAGoAbABsAHAAZ0BbwG6AZ4BqAG1AbwBqAG8AbABwAG4AZ0BugEeAXMBbwG4AboBuwHBAaQBtQHNAbwBsAHEAcABwQG0AaQBtAHBAbUBvAHEAbABvAHNAcQBxAHJAcABwAHJAbgBuAHJAdUBuAHVAboBxAHTAckBwQHwAbUBtQHwAc0BzQHfAcQBugHVAeoB3wHlAcQBxAHlAdMB0wHdAckByQHdAdUB5QHtAdMB0wHtAd0BugHqAeQB7QH3Ad0B9wHoAd0B3QHoAdUB1QHoAeoB7QH7AfcB5QEBAu0BAQL7Ae0B6AH8AeoB8AENAs0BzQENAt8B3wENAuUBAQICAvsB+wELAvcB9wEOAvwB9wH8AegB6gH8Af0BAgILAvsB6gH9AeQBAgIQAgsCDQIBAuUBCwIOAvcBugHkAR4BHgFNAoYBCwIQAg4CAQIQAgICDQITAgECAQITAhACEAIVAg4CDgIWAvwBDgIVAhYC/AEWAhwC/AEcAv0B5AH9AU0CEAIZAhUC5AFNAh4BEwIZAhACFQIhAhYCGQIvAhUCFQImAiECIQIcAhYCGQIkAi8CFQIvAisCKwImAhUC/QEcAk0CJAItAi8CIQIsAhwCHAIsAjACLwItAjgCJgIrAiECKwJMAiECIQJMAiwCHAIwAk0CLAJJAjACOAI+Ai8CLwI+AkYCLwJGAisCKwJUAkwCLAJQAkkCRgJUAisCPgJIAkYCTAJQAiwCMAJJAk0CRgJIAlQChgFNAhsASAJOAlQCTgJWAlQCXgJNAkkCVAJoAlkCVAJZAlsCVAJbAkwCTAJbAlACUAJkAl4CUAJeAkkCVAJWAmgCWwJrAmQCWwJkAlACZAJyAl4CWwJjAmsCWQJpAlsCWwJqAmMCZAJrAnICaAJsAlkCWQJsAmkCXgJ9Ak0CbAJuAmkCTQJ9AhsAYwJzAmsCbgJ0AmkCbgJ2AnQCcwJ4AmsCaQJ0AlsCWwJ0AmoCagJ7AmMCdgJ+AnQCdAJ7AmoCewJzAmMCdAJ+AoMCdAKTAnsCewKHAnMCcgKSAl4CiQKRAn4CcwKoAngCeAKoAmsCXgKSAn0CgwKTAnQChwKhAnMCawKSAnICiQKVApECfgKRAoMCqAKSAmsCcwKhAqgCkgK0An0CewKTAocCkQKXApgCkQKYAoMCgwKYApMClQKXApECkwKnAocChwKeAqEChwKnAp4ClQKmAqQCmAKnApMClQKkApcCpgKpAqQCmAKXAqsCmAKrAqcCngKuAqECqQKwAqQClwK6AqsCqQKyArACpAK6ApcCqwKzAqcCoQKuAqgCqALFApICpwKzAp4CugKzAqsCpAKwAroCswLNAp4CsgK+ArwCugK/ArMCtALpAn0CvgLBArwCsALDAroCrgLFAqgCwQLIArwCsAKyAsMCkgLFArQCngLNAq4CrgLUAsUCvALlArICsgLlAtACsgLQAsMCvwLRArMCyALSArwC2ALfArMCswLfAs0CzQLUAq4CugLoAtcCugLXAr8CswLRAtgCugLDAugC1wLRAr8CzQLbAtQC0gLmArwCvALmAuUC0ALoAsMC1wL1AtEC0QLzAtgCtAIzA+kC2ALzAt8C0ALlAgMD0AIDA+gC3wLtAs0CxQIzA7QC5gLwAvEC5gLxAuUC1wLoAvUC0QL1AvMC6AIDA/QC6AL0AvUCzQLtAtsC8AIEA/EC8QL4AuUC5QL4AgMD7QL6AtsC2wL6AtQC8wL+At8C9AIKA/UC9QL+AvMC1AIzA8UC8QIeA/gC3wL+Au0C+AIeAxoD+AIaAwMD+gI7A9QC9AIDAwoD9QIiA/4C7QIoA/oC/gIoA+0CBAMVAyYDBAMmA/EC1AI7AzMD8QImAx0D8QIdAx4DHgMfAxoDCgMDAyAD/gIjAygDGgMgAwMD9QIKAyIDFQMpAyoDFQMqAyYDGgM0AyADIgMjA/4CKgNMAyYDHgMxAx8DCgNJAyIDHwNWAxoDGgNWAzQDKAM6A/oCJgNGAx0DHgMdAzEDOgM7A/oCJgNMA0YDHQNQAzEDMQNWAx8DCgMgA0kDfQLpAhsAKQNFAyoDKgNFA1sDIgNKAyMDRQNnA1sDHQNcA1ADUgNWAzEDNANeAyADKgNbA0wDHQNGA1wDMQNQA1IDIANeA0kDIgNJA0oDIwNUAygDRQNVA2cDSQOCA0oDSgNUAyMDNANWA1cDNANXA14DggNUA0oDVANfAygDKANfAzoDRgNMA1wDUANjA1IDUgNlA1YDVQN7A2cDUgNjA2UDZQNwA1YDVgNwA1cDWwN/A0wDTANvA1wDUANcA2MDVwNzA14DXgNzA0kDWwNnA38DSQNzA4IDVQN2A3sDTAN/A28DYwNwA2UDcAN8A1cDVQONA3YDXAOKA2MDggODA1QDVAODA18DZwOFA38DbwOGA1wDXAOGA4oDXwOHAzoDOwOEAzMDZwN7A4UDVwN8A3MDhwM7AzoDdgOOA3sDYwORA3ADdgONA44DewOTA4UDfAOCA3MDgwOHA18DhwPIAzsDjQOYA44DhQOTA6sDhQOrA38DfwOZA28DbwOZA4YDhgObA4oDigORA2MDcAORA5wDnAN8A3ADggOmA4MDfwOrA5kDMwOEA+kCewOOA5MDhgOZA5sDigOyA5EDOwPIA4QDmwOyA4oDsgOcA5EDfAOmA4IDmAO2A44DkwOOA7gDmQOrA8EDmQPBA5sDnAOmA3wDkwO4A6sDmwPBA7IDgwOmA4cDhAO+A+kCtgO/A44DqwO4A8IDqwPCA8MDqwPYA8EDsgPBA8UDsgPHA5wDnAPHA6YDqwPDA9gDwQPYA8UDpgPMA4cDhwPMA8gDvwPdA44DsgPFA8cDxwPPA6YDjgPSA7gDuAPSA8IDpgPPA8wDvwPVA90D3QPSA44DwwPCA+cDwwPnA9gD2APeA8UD6QLcA6gDxQPeA8cDzwPuA8wDyAMBBL4DyAO+A4QD1QPhA90DwgPSA+YDzAPuA8gDvgPjA+kC1QPkA+EDwgPmA+cD4wPcA+kC0gPdA/ID0gPyA+UD0gPlA+YD5wP/A9gD2AP/A94D7gPsA8gDyAPsAwEExwPuA88DvgMBBOMD4QP+A90D5gP/A+cD3gP2A8cD4QP7A/4D5QPyA/wD5QP8A+YD5gP8A/8D3QP+A/ID3gP/A/YD9gPuA8cD","HAA9AAIAAgA9AAoAIwC/ABgAHABXAD0AIwBwAL8ACgA9AEgACgBsACAAIACBACMACgBIAGwAIABsAIEAPQBuAEgAgQBwACMAVwDBAD0APQCMAG4APQDBAIwAbADWAIEAbgBsAEgAcACjAL8AbgDIAGwAgQDZAHAAjADIAG4AbADIANYAcADZAKMA1gADAYEAowAvAb8AwQATAYwAEwHIAIwAgQADAdkAyAAzAdYA1gAzAQMBAwFjAdkAyAATATMBEwE8ATMBowBgAS8BMwFnAQMB2QBgAaMAYAGdAS8BPAFbATMBZwFjAQMBLwGeAb8AYwFgAdkAZwGSAWMBMwFbAWcBWwGmAWcBWwGHAaYBYwGYAWABYwGSAZgBZwGmAZIBlQGmAYcBmAGdAWABkgHNAZgBLwHJAZ4BngEYAL8ALwGdAckBkgGmAc0BmAHJAZ0ByQH9AZ4BpgHwAc0BzQECApgBmAECAskB8AENAs0BzQENAgICAgImAskBngH9ARgAGABJAhsAJgIcAskByQEcAv0BAgIZAiYC/QFJAhgADQIZAgIC/QEcAkkCGQItAiYCJgJQAhwCJgJbAlACLQJIAiYCJgJIAlsCHAJQAkkCWwJIAmwCWwJrAlACUAJrAkkCWwJ0AmsCbAJ0AlsCbAJ+AnQCdAJ+AoMCdAKHAmsCawKSAkkCgwKTAnQCfgKVApcCfgKXAoMCdAKTAocClwKTAoMCkwKzAocChwKuAmsChwKzAq4ClQKmAqQCkgIbAEkClQKkApcCkwKXArMClwKkArMCpgKyAqQCawKuApICpALXArMCpAL4AtcCwQLIArICpAKyAvgCswLfAq4CswLXAt8CyALwArICsgLwAvgC1wL+At8CkgIzAxsA8AIEA/gC1wL1Av4C1wL4AvUC3wIoA64C+AI0A/UCrgIzA5ICKAOHA64C9QJKA/4C/gIoA98CrgKHAzMDBAMxA/gC+AIxAzQD9QI0A0oDNANXA0oDMQNlAzQDKQNGAwQDKQONA38DBANGAzEDKQN/A0YD/gJKAygDNANlA1cDSgOHAygDMQNGA2UDMwPjAxsARgOKA2UDfwOKA0YDfwPDA4oDZQOKA5wDnANXA2UDSgOmA4cDMwOHA+MDVwOmA0oDfwONA+YDfwPmA8MDwwPBA4oDigPBA5wDnAOmA1cDwQP2A5wDnAP2A6YDvwPmA40DwwP/A8EDwQP/A/YDhwPsA+MDpgPsA4cDwwPmA/8D5gO/A/ID9gPsA6YD5gPyA/8DvwP7A/ID"],Hairline:["",""],Fitted_body:["FgAXAOAAHAAdAB8AIAAfAB0AIgAjACQAIwAlACYAJQAnACYAJAAjACgAIwAmACgAKQAtAB8AKQAfACAALQA9AR8AHwA9AWEKMQAyADMAMQAzADQAMgA1ADYAMgA2ADMAMwA2ADcAMwA3ADgANAAzADgANAA4ADkAHAAfADsAOwAfADwAbgpvCggACwBSAJsAUgBiAJsAAgABAFMAbAELAIMAiAALAI8AUwABAFkAiACPAFkAjwCQAKMAQgGtAJsAoQCvAKIAswC8AGIABQDPALMAzwDbALMAFQDYAAUA2QDeABUAFQDeANgACADtCt4AvACzAOMA5ADlAOAA5ADeAO8A2wDyALMA7wD7AOQA5AD7AOUACwCbAJAACwCQAI8A/AD/AP0AAAEDAQIBBgEHAQgBCQEDAQUBIgAKAQsBIgALASMACgEMAQsBDAEHAQsBCwEHAQYBIwALAQYBIwAGASUAFwEJAQUBFwEFARkBFwEZAUYB/QAZAR8BGQEFAR4BGQEeAR8BMQA0ACABNAAhASABNAA5ACEBOQAiASEBIQEiASMBIQEjASQBIAEhASQBIAEkASUBAAEmAQMBJgEoASkBJgEpAQMBAwEpAR4BAwEeAQUBJwAlAD4BLwFCAeAAQgENAa0AmwAzAaEAoQAzAa8AFgA0ARcAFwA3AeAAMwGbADgBNgEXADQBJQAGASoBJQAqAT4B/QD/ABkBGQH/AEYBLQBBAT0BQgE+ASoBLwE+AUIBAQACAKoBCAAGAEoBEgBOAbMACABWAW4KrwFKARUAUwBZAF4BAgCpAaoBrwEVAAUAgAF0AakBeAGAAf0EmQGTAZQBbwGbAXcEVgGvAbUBlBG1AaAHuwG6AbYHogNCBMgBdwQqBW8B1wHYAdkBAgU8BAICCAIQAhECEAITAhECEAIuAhMCCAIaAhwCPQI1AhwCKQIqAjUCKQIoAioCLgJiB0YC/wFKAk0CSgL5AVACRgI+BC4CRgJiBygCLgINAkAEXALsBCgCdwIVBDgDegIVBHwCfQJ+AmwCMQORApMCxAKWApgCmAKaApsCMwOpAqQCqQKmAjoHDQMMAzQHpgI0BzoH6AJpBd0COAMVBLsCNAcMA+YDyAJVA9gC2gI4A9wCcgLoAuAC0wP/AokCgAOkA6kDkgOAA6kDiQIMAw0DKwMRAxgDcgIgA+gCiQINAycDJwMNAyQDMgMxA4kC3AKRAjQDNQN6Ap0CNAPaAtwCiQKSA5oDWAPWA0MDSQNNA04DQwPWA0kD7wJVA0oDSQNWA00DWANOA00D4AJgA2QDcgLiAmQDxAJyAmcDbgPcAjgDMQNtA18DfAKdAnoCSQPWA6MDSQOjA4QDVQPIAlgDVQPnAtgCfgJ7A3wDMwOkAnoCSgOKA+8CgwOKA0oDxAJfA20DeQOKA4MDMwN6AjUD8wLEAvUC9QKMA/MCMgORAjEDKAObApoCjAMtA/MCjAMsAy0DGAMqAysDkgMYA5QDewOKA3kD5wJVA+YCxAJnA+8C7wKKA8QCmAPaA5oDmgOSA5gDQgSiA1QEqgOSA/gC9gKqA/gCbAJ+AnUEhAPMA7IDzAN3A7IDmAKWAvwDtwOYAvwDfAN7A3kDigN7A/0DfgJ9AnsDewN9Av0D2gMXBJoDpAKpAjoH0ALDA8gCwgPSAsoD0gIeA8oDPAM9A0wFVASiA9cD1gNYA0wE/wLTA+YD0wPkA+YDvgPvA2sG9APeCO8D2gOYA8YBqgP2As0B0wMXBOQDbAKnA6YDfQIBBP0DmgL9AygDKAP9A4AD/QMBBIADfQJsAqYDFwQGBOEDBgQzB+EDPQM8AwcEPAO+AwcEDAQJBAoEDgQNBLoCEgQQBBEEFAQSBBEEnAPaA8YBqAQbBB0EJwS6Ag0EKwQoAvsE+QH2Af8BJgI9AhwCJgIoAj0C2QFGAigC2AE6BEkCSgJQAk0CEwI8BBECLgI+BBMCPwQCAjwEWAPtA8UETQS+BFAE1gNMBFQEVARfBFgEVARYBEIEWgScA8YB3QNYBF8EUwRWBLoEUwS6BF8EfAN5A8gBZAR1BNADQgRpBMgByAFpBHwDxgFqBFoExwF8A2kExgHHAWoEbwHdBKkBhQfjATwFBwS+A2sGPQMHBAYElgGGAYgBBgQHBIoEMwcGBIoEugKLBA4EDgSMBI0EDgSNBAoECgSNBAwEjQSOBAwEmgSSBCMEVAegBJwECgQNBA4ENgeiBBEEVAekBKUEGwSoBKkEogQ/B64EogSuBBEEbALHAcYBUAS+BFoFFASuBCEEqAQhBK4EvAS6BGIFTATDBMEERgRaBcUERgRKB1oFqQECAP0EzwTQBNEE0gSAAWkHKgXdBG8B3gSNAZQBUAL5AS8EUAIvBBgC+QQIAlwCCAL6BCsE7ARcAggCKwT7BAgCqQH9BIABAgBTAP0EUwBeAf0EPAQCBRECBAIIBQYFBgUIBQkF7wMUBRYFHwUgBTIFMgUgBZAFtAXcBGoF3QQoBakBbgXUATIF4wGtATgFPAV9BogHPQMGBEQE7QNGBMUEPQNEBEwFdAVTBaEFugTDBGIFVgNYA00D0ALIAmAD4ALQAmADaQXSAt0CUwW0BWoFbgVvBdQB1AFvBQYIdwSOBSoF3AS0BSgFHgUgBR8FKgWOBdwE3ASOBWoF2QEoAtcB1wGDBdgBKAKbBdcB2AGDBT8EJgKOBSgCJgIJBY4FIwIcAgkFBAICBQgFKAKQBZIFHgWSBSAFHgWTBZIFAgKUBQIF1wGbBZcFIAWSBZAFlwWbBZkFgwXXAZcFlAUCAp0FpAWoBYoEdAWhBbUFoQWtBbUFPwSDBQICAgKDBZ0FvAWDBZcF5QWxBbcFtwWxBQIFlwWZBbwFvAXeBeEF5QW3Bd8FvAXhBYMFnQWDBeEFtwW9BeMFvQUcBuMFmQXtD7wFvAXtD94FJAYRBsAICgYLEAEGAQYGEBEGJAYqBiEG5QXfBSIGqAXmBTEG5gUuBjEG+QWWBjEGrQU0BjIGdAW1BTcGtQUyBjcGtQWtBTIGdAU3BgoFCgU3Br8BZwYyBjQGvwE3BuYB9wUBBhEGJAb3BREGIQYqBiIGIgYqBk8G+QUxBi4GigQHBKQFawakBQcEawZnBqgFpAVrBqgF9wUkBr0FCgYBBvcFYwY3BjIGNwaJBuYBYwaJBjcG7wMWBRgFFgVuBm8GGAUWBXEGFgVvBnEGbwZzBnsGcQZvBnsGcQZ6BmcGewZ6BnEGPAV6Bn0GOwXmAXoGGAVxBmcGTwYqBsoIJAbACMoIIRAwBw0GJAbKCCoG+QWVBpYGMQaKBKgFLQeWBpgGowahBvAGowbwBqgGqQaqBq0GqgasBq0GqQatBq4GsAa6BrsGvQa1BsYGtQa4BsYGuAaJCMYGxgaJCMsGxgbLBg4HzQbQBqIIogiYCNsG5QbeEOoG5AblBuoGjgTwBu0GjgTvBvAG7wbxBvAG8QbvBowE8QaMBPIGjAT0BvIGggj4BoYI+Ab6BoYIhgj6BnAH+gb9BnAH/wamCAIHDASOBAMHjQTvBo4EjATvBo0EiwT0Bg4E9AaMBA4E+Ab1BgUH+AYFB/oG+gYFB/0GBQeYBv0GzQaiCNsGDgfNBnkHDgd5B+QGDgfkBuoGxgYOB70GvQYOB+oGFQcTB/kJsAYTBxUHsAYVBxoHGwcaBx4HHwcbBx4HHwceB/8JHwf/CSIHogYjBwEKogYBCqEGlgaaBpgGLQeYBgUHBQeLBC0HugItB4sEMwctB7gCuAItB7oCTwbKCCUHMAchEC8HrgQUBBEEwwRMBFgDFwREBAYEIwSiBDYHIwQ/B6IEmgSzBEAHmgSbBLMEmwREB7MEmwScBEQHnARFB6kEnASpBKgEqQRHBxsERQekBKkEqQSkBEcHEAQ2BxEE3AcxCU0HTgfcB1AHpAQeA0cHGwRHBx4DVgf0A1gHpARfBx4D7gQIAvkE9gQrBPoEHAI1AggC9gT6BAgC+QRcAu4E/QaYBm4H/QZuB3cH/QZ3B3AHywbQBs0GDgfLBs0GigQtBzMHbgeYBpoGAgdyB/8G2wZ5B80G2wZuEXkHbhHkBnkH9AaLBPUG9QaLBAUH8gb0BnwH9Ab1BvgGfAf0BoII9Ab4BoIIqQauBn0Hrga1Bn0HGwewBhoHlgYtBzEGMQYtB4oElgaVBpoGhQeIB4cHiAeKB5MHiAeTB4cHigdNB5MHhQeiB7oBhwelB8AHhweuB6UHhweTB64Hrgd4EaUHtgeiB8QHogfFB8QH4wGFB7IBpQd4EcAHhwfAB4UHiAd9BooHfQZ2BooHjAd2BvsHPAWIB4UHigfcB00HpwcBCJMRpwfyBwEIcwZvBvsH9gdNBzEJ9gf5B00HBggFCNQBGAgRCBcIEggRCBMIEggXCBEIhgEaCB4IJQgnCBIIJwgXCBIIbAcyCGEIFAgnCNgRjQGZAZQBgAGZAY0BPggaCH0BbwWbAUYITgjeBJQBRgibAd4E1gTUBFQI1ARpB1QIHghZCFsIaQdgCFQIYAhnCFQIHghnCGAI1gRUCGcImQF9AZMBEQiTAX0BrwGgB7UBBQC6AbsB4wFOAQsAeAFpB4ABeAEyCGkHMQh2CCUIhgFbCIQBhgFYCFsIhgF9ARoIjwE+CH0BjwHPBNEErQbxBvIGgQitBvIGrQaBCK4GgQjyBnwHgQh8B64GfAeCCK4GuAa1BoIItQauBoIIggiGCLgGhghwB4oIighyB40IjQhyBwIHIgf/CY4IrQasBqgGqAaPCK0GrQaPCPEGkwgwBzoSkwg6EpUIlgiZCJgIwwicCKcIlgiYCKIIpwimCMMIjQgCB6cIAgemCKcI/waqCKYImgavCAcH/wYHB6oIBwevCKoIpgivCK4IqgivCKYIJQfKCLsIDQa8CL4IDQYwB7wIpgiuCMMIkwjGCLwIxgi+CLwIuwizCMYIMAeTCLwIvgjGCLMICQQMBFYHugGiB7YHTgHjAbIBCwBqAeMBagGtAeMBagG/Aa0BbwGpAdUIlAGTAU4IkwFNCE4IkwFLCE0ISwiTAREIGAhLCBEIbgZQB28GUAf7B28GFAXfCBYF3whuBhYFbgbgCFAH3ggMBAMHIweOCAEKIwciB44I4wjiCOQI4wjkCLwJ5gjkCOII7AjqCOsI7AjrCO0I4wjuCOII7gjjCO8I7AjtCPAI8Qi8CfMI8Qj0CLwJ4wi8CfUIvAn0CPUIAQn3CPgI/Aj6CPsI+Aj3CPoI9wj7CPoIAQlnCQYJAQkGCfcIZwkMCQYJBgkICQkJBgkJCfcIDAkICQYJDAkwChAJLwolChoKEQkaChMJGAkZCXAJKgkfCR0JHQkfCeEJIAnhCR8JIgkgCR8JKAklCSYJHQknCSoJKAkmCSkJ7AjwCCwJ8AgtCSwJLwlFCTEJQAlOBzgJ4Ag5CToJQAlHCT4JQAlICTwJOQnfCEkJ3wgUBUkJ4AjfCDkJTAlNCU4JTAlOCU8JUQlTCVAJTQkjCk4JFAVYCUkJWQk8CQIJXglbCVkJXQleCVkJZwloCQwJDAloCTAKMApoCW4JGAlwCXEJGAlxCRoTLwqTCSUKggmDCYUJAgk8CQMJPAk4CQMJOAmLCQMJiwmNCQMJAwmNCWcJSQlYCWcJaAmPCW4JlgmXCZgJmAmbCXcJggmFCaAJWQlbCTwJTwmRCWgJlwmaCZgJmglQCZsJmAmaCZsJQAmgCUcJRwmgCYUJPAmgCUAJOAk6CTkJTwlOCZEJTgkjCpEJUQmXCVMJUQlQCZoJUQmaCZcJVAmbCVAJTwlYCRQFTwloCVgJZwlYCWgJ7QioCfAI6givCesI7gjvCLMJ7gizCbEJ6giyCa8J4wi1Ce8Itgm3CfcI9wi3CfsI/Aj7CLgJEAkICQwJCAm5CQkJCQm7CfcI9wi7CbYJvAm3Cb0JLQnVCbcJvAm9CcAJLwkxCdwHUAc6CTgJUAc4CU4H4Ag6CVAHbgbfCOAIjgTFCQMHjgTtBsUJTQnHCSMKTAlPCRQF5ggtCbcJ5gi3CeQItwm8CeQIzgnzCMAJ8wi8CcAJ+wi3CdUJvQm3CbYJtgm7Cb0Jzwm9CbsJ0gnXCYIJggnXCYMJLQmmEwYKwAm9Cc8JCQnPCbsJuQn1CQkJ9QndCQkJCQndCd4JCQneCc8J3wndCfUJHQkQCicJHQnhCRAK4gnhCSAJGAnkCRkJ5gkNChAJ6wkLCuwJCwriCewJ6wntCe8J6wnvCQsK8AkJCvIJ8gkJCvMJ9Qn3CfAJEAn3CQgJCAn3CbkJ+QmgE/wJ+Qn8CRUH/AmABxUHFQeABxoHGgeABx4HgAf9CR4HHgf+Cf8JHgf9Cf4JoQYBCgMKjgj/CQAKjggACgEKGhOzEgQKGhMEChgJuAn7CNUJBwoICiUJ9Qm5CfcJEAkJCvcJCQrwCfcJCgoLCu8JDQoJChAJ7QkOCu8JEAoPCicJKAkHCiUJBwoQChQK4gkLChUK4gkVCuEJBwrkCQgK5AkECggKBAqLEwgKGAkECuQJCgoZChUKCgoVCgsKFQoZCuEJEArhCRkKCgoTCRkKGQoaChAKFAoQChoK8AahBu0GUAlTCSAKlwkiClMJIwokCpEJlgkiCpcJJQqTCSYK8AbxBo8IqAbwBo8IEwkKCg4JEwkaChkKkwkvCi4KjwloCZEJEQkTCQ4JMArmCRAJ9ANWB94IVgcMBN4INwpYC+UKYws1ClgLvQtDCjIKSQoCC1AKTApNCkILTwpQCkALUgpVClQKVwpUClUKWApZCloKWQpbCloKWwpcCloKWgpcCl0KXApeCl0KXwpXClUKXwpVCmEKXwphCkQLYQpVCh8ANwBlCmQKNwBkCjgAZQpmCmQKZApmCmcKZApnCmgKOABkCmgKOABoCjkAHwBVClIKHwBSCjwANQqKClgLWAuKCnwKfAqKCpIKkgqKCpMKQwpFCmsKQwprCjIKMgqXCooKigqjAJMKnAqPAIoKjwCcClkApwoMC60KrQqzCrEKogCvALoKNwrlCm8Kcgq9CuQKvQrbCuQKhgrJCsYKvQr1CuEK5ArjCuoK4wr9CuoK5QrxCu0K7QrxCt4A3gDqCu8A/QrvAOoKvQoDC/UKAwsGC/YK9goGC+8A7wAGCzQBigqSAKMArQqiALMK/QARC/wAEwsUCxYLFwsWCxQLWApaChoLWAoaCxsLWgpdChwLWgocCxoLGgscCx0LGwsaCx4LGgsdCx4LKQtMCyoLKgsZCxYLKQsqCxYLKQsWCxcLTAsRCxkLTAsZCyoLHgEZCx8BHwEZCxELHwERC/0AOQBoCi8LOQAvCyIBaApnCjALaAowCy8LLwswCzELMAsyCzELIgEvCyMBLwsxCyMBKAEzCykBMwsWCykBMwsTCxYLKQEWCxkLKQEZCx4BTwpdCl4KyQoDC70KxgqtCoYKTAo0AU0KNgE0AUoLrQpMC0ALTQoDC0ILAgs/C1AKXwpEC1AKXQpPCjULXQo1CxwLSAthCj0BYQpIC0QLNQtAC0wLUAo/C0ALTwpACzULbgpVC28KNwpbC1gLMgomEr0LVgFVC24KYgtjC1gLVQtdC28K1Q5yDmYLaAt2C2oLcg5vC3ALUxF1C2oLdgtTEWoLyRHHDn0LABKQC5ELkQuQC5ILZgtyDnALvgvVDmYLQwpqC0UKpgulC8wONwrMDqULNwq1AYoRvQu+C5gLBQgcBdQB3gvjC+QL6QsiDOoLNQ4tDhoMAQwADAIMAwwBDOkLNQ4CDAAMAQwDDAAMEwwaDC0OHQwcDA0MAQwiDOkL3QsZDjEMLAwtDt0LFQ4iDPcOLAwTDC0OUww1DhwMWQxqDFgMXQxeDF8MXQxfDIMMXQyDDGIMWQxmDGoMhAxvDIMMhwxjDIYMjgwjEY8M6wyWDN4MjwwjEZsMrgygDKMMXQylDKYMXQxiDNIM/wyyDMYM/wzGDP4MyAzaDKUNXQymDMoMzAxjDGQMzQzODFIN0gzaDMgM3gznDO8M8QzyDG8M7wz0DN4MZwxqDGYMjgyPDHkM2AwADQENcQzYDAENAQ0CDXEM3gzPDbgN3gxFDesMRQ15DOsMlgzPDd4McQylDF0M3AyBDRQNGA26DTwNGA0fDYsNGA2LDboN3gwsDS0NIw0uDR8NHw0wDTENPA0uDSMNuwwuDTwNsQ3XDT8NsQ0/DUANtAxKDUcNfgxdDEwNfgxMDdgMYwyHDGQMzQxUDWENzQxhDc4MHw1sDYsNWw1cDV0NZwxeDV8NZgxaDmcMhgyODHENaQ1qDWgNag1fDWgNZg1qDWkNZg0fDTENeQxhDVQNcQ2HDIYMnQ2DDHINcw1fDHUNewxhDXkMLQ0sDV8MdQ1fDAoNdQ0KDQkN7wxvDPQM3gx5DecMeQ2NDecMZwxfDWoN0gzTDNoM0gxiDGYNZg1iDGoNfQ0UDX4NgQ1+DRQNgg1FDsYLeQ2JDYoNjQ2TDecMig3iDXkNXQ1cDWwNnA2DDJ0NbwxyDYMMZwxqDZ8NXg1nDFoOgQ3MDX4NwAyrDf0MwAymDasNagxnDJ8NRQ7ADcYLzA3GDX4NyQ3HDU8OzA3wDf4NzA3+DcYNuA3PDcEN1w3aDdsN2g07EdsNfg2ADX0NiQ2ADYoNuA3BDeENkw2ODVkMnw3nDWoMbwzyDOcNnw1vDOcNWAyTDVkM7Q3nDfIM7Q3rDecN5w3rDWoM8A2jDP4N/g2jDBcNowzwDa4MFw3XDbENhgz2DfUN9w32DYYM9w2nDvYN+g2nDvcN+w1ZDP0NyQuKDYANAw4BDqIOBg4DDqIO+g0HDqcOKhEJDgoOTAwiDPUOFQ4UDiIM5AvjC8wPLQwhDhkOLAwVDvcOEwwsDPcOLQ4nDt4L+QveC90Lgg02DkUOxwuCDcYLOw7UDR8Rug1FDkEOug1BDjwNSw7DC4ANwwtLDl8OwwtfDsULyQ1PDjYORQ42Dk8OxgteDVoO+w39DVgOxgtaDscLxwtcDoINWg5cDscLYA5kDloOZA5cDloOWQxkDv0NFw1xENcNowygDEwPfg58DqAMfQ6BDoAOgg6DDoEOjA6LDqQO8g1+DqAMhw59DvINfQ5+DvINgQ6DDjsRjw6iDj0Rjw49ETwRLBGnDgoOwwvFC1kMog6gDgYOBw6sDqcOQg4fEbcOuA5mDzwNQwq/DmoLvw5DCr0L7xFTEXYLvAvMDrsL4A4FEooLuAu+CzMP9Q41Du0O7g7tDjUOUhH3Du4O7g5MDO0O7Q5MDPUOEw4iDDUONQ4iDP8Oagu/DmgLagt1C2IBRQpqC2IBYgF1CwcPkAv3EQoP3gsLD+MLCw8MDw4PCAwbD+EOGw8MD+EOvgshDzMPJA8bD9UOowwnDxcN1w0rDyoPcxArD9cN1wuQD28O1Q4bD2sODg8bDyQP1Q5rDm0OzA6aEY4QRg91EY4QOA3+DRcNOA03Df4NsQ03DTgNsQ04DRcNFw0nD3EQTA9NDwEQHxFhD7cOSg5JDrEOSg6xDmYPMA27DDENpQ3aDLsMtAxHDcAMwAxHDaUNPA9vC3IOcg9wD28LPA9yD28LJA8jDw4Pcg9vDnUPGw/qC2sOaw7qC4wP6QvqCxsPIgwUDowPjA9tDmsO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lxWWFW4Vth+cFXIVixWiFX4VkxW9FZUVlxWZFZYVnRWeFckVlxWaFZkVgBWTFZUViBWeFZ0VlxV7FZoVnBV+FaIVgBWVFbEVsRW4FaIVixWQFaIVgBWQFYMVvRXFFbEVvRWxFZUVmhWiFcQVohXFFcQVvRXEFcUVyRWeFcoVyxWfH2cVWRV6FfsV3xWGFeIV5BVzFVkVXxXrFeQV3BXdFewV7BXdFfYV8BXUFfEV1BXVFfEVyxWGFfMVXxX2FesVyxWLHfAV8BVbFdQVyxXzFQcW4hX/Fd8V5BVZFV8V1BVWFVkV/xXaHd8V/xUCFg8WXxVhFfYVARaOHQIWWxXwFYsdQRX7FVsVXRVfFVkVWxWLHRcWjh2lHQIW/xUPFtodNhZOFhsWHBY1Fh4WMBYbFk4WHBYeFiAWIBYNHw4fIBYOH0EWJRZEFicWJxZEFg4fmBZEFiUWLBY4FkQWLBY3FjgWMBZOFm0WIBZBFmYWOBZJFkQWHBZmFjUWSxZMFk0WbRZOFm4WHBYgFmYWQBZVFlMWjRZfFm8WbxZfFmEWTBZmFowWUBZlFl0WZRZfFl0WRBZJFlcWOxZlFlAWbRZuFmwWZhZMFksWRBZXFhgfdxZ4FogWdxaIFmcWZxZAFlMWEB9GFoQWRhYTH4QWiBZ4FooWiBaKFosWZhaFFowWjhY5FpEWkRY3FiwWphaTFhsWlBaVFpYWlRYnFpYWlxaYFpUWHhaZFiAWmRYMHyAWnBafFqMevR+jHqYWlBanFpUWlRasFpcWlRanFqwWkxamFp8ewR2vFh4WHhavFpkWrxawFpkWmRawFrEWmRaxFgwfsxa0Fh0dHR20FrYWuBalH9UWpR8kHdUW5xYJF8UWCRfOFsUW6xa/Fs8W0Ba2FrQW0Ba0FrMW0RazFgEXzxa2FtAWCRcIF9IWCRfSFuQW0BbtFs8W0RYDF+0WJxf6FigX+hbVFvwW+hb8Fv0WsxbRFtAW0RYBFwMX0BbRFu0WBBf8FtUWDBcJF+cWDBckFwgXEBcIFxIXHRcMF/AWHxckFwwX8BYMF+8W/Rb8FiIX7BYnFx8XHxcoFyQXHxcnFygXKRcqFy0XKRctFywXLhcvFzAXLxc7Fz4X5hxLFzgXKhdUF0gXLxczFzAXPhc7FzwXSxdMF2QXOBdPF18XNRcdHFIXSBdkF0wXMxdWFzAXMBdWF1cXNRdZF3EXNRdbF1kXXhdfF2AXPhc8F10XZhdeF2AXOBdfF14XSBdUF2QXahdvF2wXZBdUF28Xcxd0F3UXdhd3F3gXdhcVHHcX2ByaF38XgBd4F4IXFRyIF5gXixeMF40XoBeMF60XlBeCF3gXlBd4F5MXkxd6F5QXqxeZF5oXqxeaF5wXnReYF5YXnRcVHJgXoRelF6AXqBeUF7oXnReWF7oXdBelF3UXdRelF6EXlBeoF4IXoBeuF4wXrRefF6AXsxe0F7UXuxe2F7EXsxe1F5YXtBe4F7UXlhe1F7gXvBe9FyogvxfAF8EXwRfAF8IXwxfBF8IXyxfaF80XzhfLF80XzRfPF9AXzRfaF88X0BfPF+we0hfTFyUg1RfYF9YX1RfWF9oX2hfZF+we2RfbF+we2BfcF9YX1hfZF9oX3BfeF9YX1hfeF9kX2RffF9sX3hfgF9kX4BfhF9kX4RfiF9kX4hfjF98X2RfiF98X5BflF+YX5BfmF+cX6xfxF+kX7BfvF+UX7xfwF+UX5RfwF+YX8RfyF+kX7xfzF/AX8Bf0F+YX9Rf2F/EX9hf3F/EX8Rf3F/IX8xf4F/AX+Bf7F/QX8Bf4F/QX9xcAGPIX8xf7F/gX8xf9F/sX/RcDGP8X/Rf/F/sX/xcIGPsXBBgFGAcYCxgMGA0YDBgOGA0YDhgQGA0YDRgQGBEYExgVGBIYEhgVGBYYMRgaGBkYGhgbGBkYGRgbGBwYGxgdGBwYHBgdGB4YHBgeGNYeIRgmGCMYIxgmGCQYJBgmGCUYJRgmGCcYKBhLGCoYFhgVGC8YCxgzGAwYDBgzGDQYDBg1GA4YNRg2GA4YDhg2GBAYNhg3GBAYExg4GDkYExg5GBUYFRg5GFcYPRg+GD8YPxg+GEAYIRhBGCYYJhhvGCcYQxhyGEUYQxhuGHIYcxhIGEkYShhzGEkYSRhIGEsYSRhLGCgYTBhQGE4YFRhXGC8YMRhdGFgYMRhYGD0YDBhVGDUYNhhWGDcYPRhYGD4YQBg+GFkYQBhZGFoYThhQGFsYXRheGFgYNRhfGDYYXxhWGDYYVhh/GGEYVhhhGDcYOBhiGDkYYhiFGDkYORiFGFcYWBhlGD4YPhhlGGcYPhhnGFkYaBiOGGsYXRiHGF4YNRhVGF8YXxh8GFYYVhh8GH0YVhh9GH8YgRiFGGIYXhiIGFgYiBiJGFgYWBiJGGUYZRiJGJ0YZRiMGGcYaBiNGI4YaxiOGI8YbBiQGG4YbhiQGHIYkBiRGHIYchiRGJIYkhiTGHUYdRiTGBAbWxiVGFUYlRiXGFUYhxiIGF4YXxhVGJkYXxiZGHwYVRiXGJkYfBiZGKwYiRibGJ0YmxicGJ0YnRieGGUYiBifGIkYnxibGIkYhximGIgYphifGIgYgRhlGoUYZRqkGIUYfRipGH8YfBisGKkYfBipGH0YZRieGIwYjRiuGI4YrhivGI8YjhiuGI8YkBiwGJEYkRixGJIYkhixGJMYlxiVGLMYrBiZGLQYmRiXGLMYmRizGLUYtBiZGLUYthgFILcYuhjAGBEbDhrEGMMYxBiwGMMYxBjGGLAYyxhMH8oYzxjNGNIYzxjSGLMY1xjUGNUY1BjWGNUY1xjZGNgY1xjYGNQY2RjaGNgY2hjcGNgY3xjgGOIY4hjkGFsZDxnmGOcY6BjpGOoY7BjuGOsY6xjuGO8Y8BjxGPMY9RjzGPYY9xj4GPkY+Rj8GG4Z4BhwGf8YABkBGWsZ9xgEGfgYBRkGGfEY8RgGGQcZCBnaGN0YDRncGAgZCBncGNoYDhngGP8YEBkRGe4YERnvGO4YBRnxGBIZEhnxGPAYBxn2GPMYBxnzGPEYChkMGfUYChn1GPYYJBngGS8fLhkyGTAZ+xk8GT0ZOxmVH0MZmR5QGVEZUhlRGVAZUhlQGS4ZeR5UGYwe3RjaGFcZ2RhoGdoY2RhZGWgZ1xhZGdkY+Rj6GPcY+RhuGfoY4hhbGd8Y5xj8Hg8Z6hheGXIZ6hhyGegY7xhgGesY8BjzGGIZ8xhjGWIZ9RhnGWMZ9RhjGfMYDBlnGfUYVxnaGGgZaBlZGXkZ1xjVGFkZABlrGXsZbhl+GfoYcBngGG8Z4BjfGG8Z6BhyGXEZXhlzGXIZcxl0GXIZcxnrGHQZ6xh1GXQZ6xhgGXUZYBl2GXUZWRl4GXkZ1Rh6GVkZWRl6GXgZ1RhqGXoZ+hh+GfcYfhluGX8ZcBlvGYAZbxnfGK4Z/B7nGJcfchl0GXEZdBlKGXEZdRl2GXQZYhmKGXcZYhljGYoZYxlnGYoZZxmMGYoZaBmNGVcZahl7GXoZgBlvGa4Z3xhbGa4ZaBl5GY0ZoBmeGZ8ZoRn3GOIZdBm0GUoZdBl2GbQZdhm5GboZvBmhGc4ZvBnOGZ4Z9xi/GYwegBmuGdMZlxmEHnYZyRnKGZoZoBnKGckZoBmfGcwZ4hn3GIwepBmAGdAZpBnQGZke0BmAGdMZ0xmuGTIZ+R6vGa4Z2hlKGcQZuRl2GUoZdhmVHkoZmhnKGf0Zmhn9GYQeoBnMGcoZnxmeGSYZnhnOGSYZrhmvGekZzBkVGcoZzBmfGSYZ4BlUGXkerhnpGTIZyhkVGU4ZthgAGgUgBBoFGgYauhgEGgYauhgGGsAYwBgGGggaChotGgwaChoMGg0aDhoPGsQYxBgPGhAaxBgQGsYYDxoRGhAaEBoRGhMaEBoTGhQaxhgQGhQaxhgUGscYxxgUGssYxxjLGMoYFBoTGhcaFBoXGssYzxgcGrcezxi3Hs0YGRq5HiUaKBopGiwaKBosGi0aLBouGi8aLRosGi8aLRovGgwaMRoyGjQaDBovGjUaDBo1GjYaNho1GhcaORoyGkcfQho1GkcfBCBLGkMaSxpPGrseSxq7HjIaSxoyGkMatRhRGrQYrBi0GKsYthi3GFIazRiQGtIYGRolGm0aWhpzGsEeux5PGrkeuR5PGl0aJRq5Hl0awR5LGgQgwR50GksanxhfGpsYnxikGHoapBhhGnoarBirGKkYmxhfGpwYnBhfGmkabRqQGhkaJRpdGm8abRolGm8athhwGgAaWhpxGnMadBp1GksapBhlGmEaZRqCGoMaqRirGIcaqxiFGocaqxiqGoUanxh6Gl8aiRqKGlIajBoJG44aNB8xH3MaMx91GnMamxp6GoMagxqCGsMahxqFGqcaFRtfGnoaiRomHIoaJhysGooabxqZGswaTxpLGrAagxrDGuoaehqbGhUbhRqqGr8ahRq/GqcaFxubGhobpxq/GsoazBqZGssa1hrXGtoa2hrbGtka3xrdGt4a3xrgGt0a1x/YH+Qa1x/kGuUa5xrpGt4a6hrnGt4a5xqCG+ka8Rp5G/Ma8RrlGnkbaBvLGvkamRr5Gssa5Rr6Gtcf+xr8Guoa/BrnGuoa8xr+GvEa/xp/GwEbfxs6GwEb5RrxGtYfGhubGtcagxrqGt4awxrHGuoaxxoHG/saxxr7GuoayxrQGswaCBvkGgkbzxoKGyQbzxoGGwwbqhoNG78aqhqQGg0btRizGFEasxiVGA8bsBjGGJEYkRjGGLEYrhgRGxIbrhgSG68YjRgRG64YjBieGLcYnRhSGp4YnBhSGp0YnBhpGlIaFRuJGl8a5xr8Gh0bHRv8GiAbIBshGx0bHRshGyIbJBsmGycbKBvnGh0bHRspGygbKhvFG8QbKhvEGy0bJhsuGzAbJhskGy4bIhspGx0bARs6GzkbORs6G0UbOhs+G0UbPxtDG0EbPxtBG0IbRxtIG8sbRxvLG0wbPxtCG9Yf1h9CG04bTxtHG0wbTxtMG1Ab1h9VGz8bPxtVG0MbNxtDG1Ub2hrZGlcb2RpYG1cbVxtYG10bWhuiG10bjxv5Gl8bYBuJG2EbjxtoG/kaXxv5Gm0b+RqwGm0b3RrbGt4aDBsJGwobzxoMGwobeRthG/MaYRt8G30b3hrpGt8a3RqEG9sahBspHNsa2RrbGikchhuHG4gbYRuJG38biRuLG38bXxuVG48bWhtdG5MbXRuWG5MbgxraGpsamxraGtcaXxttG58bnxttG50bDRzzG6obshsNHOMcDRyqG+McsBp2F20bExwNHLIbGhsWHCwX3xpnG+Aafxu6G4cbUxspG0UbKRvKG0UbyxtEGzAbRBtFG8obMBtEG8obJBtMGy4bJBsKG0wbChvVG0wb5BrVGwobCRvkGgobDRuQGsAakBqqGrMYsxiqGlEa0hiQGrMYsxgPG88YzxgPGxwasRjHGMoYsRjKGJMYkxjKGEwfkxhMHxAbsRjGGMcY3BvDGLAY3hsFIN0bEhsRG8AYUhq3GJ4YJhyJGhUbmxuWG10b1hoNHPIb1xrWGvIb9hsYHNgcFRz9G/Yb/RsdHPYbsBoAHHoXsBp6F3YXgxreGtsagxrbGtoaABwGHB0cCRwGHAgcCBwGHAAc1xryGwocDRwTHA4cGhvXGo0X9hvYHH8X9ht/FxUcLBcWHCkXGhwdHC8X5hw4Fz8XLBc1HxobKRw0HNka2Ro0HFgbNBxfHFgbhxs7HNkfhxvZH4gbuhs7HIcbVRxdHJsbmxtdHJYbkxuWG10cThxPHCkcjxtSHGUcjxuNG1IcjRtTHFIcXRxVHHQcixtkHD8cixuPG2Qcahw/HGscdhxwHHkcchxzHHQccxx1HHQcPxxkHGscThw/HGocZRxSHHYcUhxTHHAcUhxwHHYcXRx0HHUcVRxyHHQcaBxPHE4caBx+HE8cfhx8HE8cfBxfHE8cbRxuHIAcgRyAHHkcbhx5HIAckRysHJIcnxuDHJUcpxumG5YcixynG5YcixyWHLsc4xyeHJscqBypG6AcpRyVHIMcgxybHKUcpRybHJ4cphynHJ0cqByFHNYalRywHK4cpxy1HLMctxy1HLwcuxy4HM0cuxyWHLgcpRywHJUcpRyeHLAcnhy/HLAcphy1HKccpxyzHJ0cjhysHKAcrBzJHKAcoBzJHKgcqBzKHIUczRzHHKwcyhyoHMkcvBy1HMsczxy8HMsczxy4HLwcLRc1HywXLRdLFzUfixeNF9caixfXGgocnBfYHNcccxfcHHQXdBfcHN4c2hqOHKkb2hqpG9YaqhvzG4Uc6BuRHOQc6BvkG5Ec5hw/FzMf5xwxH8Ea5xzBGksXmRqwGvkasBoIHAAcCBwzHwkc7BztHBgdsxYdHQMd1RYkHdIW0hb9HCkd7RwpHRgdAB2/FlUdCh3nFsUWSh3nFgodDx3SFhEdEh0rHRQdFB3SFg8dCh3FFhcdNx0cHR0dHR0cHSAdIB1XHSQdMh0xHQodDx0nHRQdJx0SHRQdCh0XHSkdHB1XHSAdAB1VHTcdCh0xHUodCh0pHTIdHB1SHTsdHB07HVcdER1YHQ8dDx1YHScdEh0nHSsdTR1OHSkdUh1THTsdVR1UHTcdNx1UHVYdWB1wHScdcB1eHScdTR1eHU4dYR0pHWIdKR1OHWIdYR1iHXgdUx17FDsdUx1kHXsUSh0xHWYdMR1nHWYdSh1mHWgdUx1oHSUVOx1vHVcdcB1zHV4dOx17FG8dXh1zHXIdXh12HU4deB15HVwVeB1iHXkdYxR/HXIUexRkHX4faRSCHX8UZB1OFagdMRWFHU0VUxWaHVIVUhWaHWIVAhalHQ8WTh2QHWIdTh12HZAdeR2RHVwVfB3dHZUdfB2VHZMdgh2YHX8UqB1OFRcWhR2RHZ0dYhWfHY4dmh2fHWIVix2jHRcWfh9kHagdrR1/FHYddh1/FJgddh2YHZAdeR2QHZEdYh2QHXkdchSxHZYdox6fFrIdoRaiFrYdtx24HbkdsRYEHwwfwB2vFsEdox6yHeMf4x+yHbMdwB3KHbAWwB2wFq8Wnh6mHs0dvx2eHs0dox7jH84d0x3UHacWwB3aHQ8WwB0PFsodDxbbHcodvx2VHcAd3R3AHZUdvx3NHZUdFxajHeEdkx2VHaEd4x+zHeYd4x/mHecdchR/Ha8d6x9rFOodgh3rHZgdjh2fHaUdkB2YHfAdkR2QHZ0daxSWHeodgh3yHesdDxalHdsdnx32HaUdmx0lHp8drx1/Hf0d/R1/HQMe9h0FHtsd9h0lHgce8h0KHgse8h0MHgoe8h0LHg0e/R0UHhUeHB4dHpYdDB6WHR0e5h2zHSAeuB0hHjgeuB23HSEetx2nFtQdTB6wFsodyh3bHUwe2x0FHkwe9h0HHgUe8B1rHp0dCh4MHh0eDx4vHjAeDx4wHi0eIB5kHucd5h0gHucdKR84Hjcetx3UHSEesBY5HqIeBx4lHmYenR1rHj4eCx4KHj8eCh5AHj8eCh4dHkAeCx5DHmseRB4PHi0eRB4tHkUeHB5GHh0eIR5JHjgeIR7UHUke0x1KHtQd1B1KHkkeOx5LHgQfsBZMHjkeTB4FHk0eBR4HHk0eQB4dHlweRR4tHl0eLR4wHl4eXx5JHmAeYR5KHtMdYB5JHkoeax5DHmweQB5cHj8eRR5dHm0eLR5eHl0eMB4qH18eMB5fHl4eRh5tHh0eXB4dHm0eYR5gHkoeQxmBHnsefB5OGT8eYR49GWAeex6BHoMefB5tHoQehR6GHtYYahmGHgAZahnVGIYe1RjWGIYeABl7GWoZ4hngGaEZeR4vH+AZjR4/Hk4ZJBmPHswZLRlsHpIejR4tGZIejR6SHj8eLhkwGVIZMBkyGXMeMBlzHlIZThl8HoQesRawFqIesRaiHgQfmh6dHjkeOB5JHl8eOx5SGUseUhl4Hkseoh45Hp0elRiuHg8brh60Hg8bDxu0HhwaHBpLH7cetx5LH7YeuR66HrsexB4GIAAaABoGIAUgtxgRG8weERvPHs0etxjMHowYzB7RHmcY0R7SHmcYjBjMHmcYZxjSHlkYWRjSHloY0h7UHloYHhjVHtYe2R7aHtwe2R7cHt8eCBjZHt8eCBjfHvsX3x7cHhgg+xffHvQX3x4YIOAe3x7gHuIe9BffHuIe4B7jHuIe9BfiHuYX4h7jHucX4x7kHucX4h7nF+YX4xflHt8X5h7nHuge5h7oHuke3xflHuoe3xfqHtsX6R7oHiUg2xfqHuwe6R4lIOse7h7rHtMX6x4lINMX7B7tHtAX7h7TF+8e0BftHvAe8R5bGfMeWxnkGPMe8R78HlsZshk7Ga8ZOxnpGa8ZPRk1GfsZYR54HjUZYR41GT0ZYR7THXgeAh9LHngeAh8EH0seqhYEHwIflBYEH6oWJxYOH5YWEB+EFkAWEx9VFkAWEx9AFoQWihZ4FhgfHx8hHxgfIR+LFooWGB8hH4oWXRZfFiIfIh9fFo0WZRZhFl8WMxZhFmUWOxYzFmUWORYzFjsWMxY5FjEWjha9HzkWoRa2HZ8Wth2zHbIdnxa2HbIduR24HSkfuB04HikfXx4qHzgeOB4qHysfOB4rHzcekh5sHkMekh5DHj8ejx4+HmkeJBkvH48eLx8+Ho8eTR5/Hkwemh5MHn8esBqZGk8aNB/BGjEfMx8IHHUaNB+KGqwaNB+sGsEaCBxLGnUaFxsaGzUfSxesGiYcwRqsGksXsBpLGggcUhqKGrYYNB+2GIoaNB9zGnAaNB9wGrYYXxqJGmkaaRqJGlIaBx5mHk0eOR5MHpoetBhRGqsYURqqGqsYCRttGswabxrMGm0aXRqZGm8aXRpPGpka1RfaF8sXRB/VF8sX2hfsHs8XTBg0GDMYTBhOGDQYThgMGDQYThhbGAwYWxhVGAwYWxirHpUYRh9CGkcfSR/LGEsfTx9CGkYfUB9PH0YfSx+0HkkfUR9JH7Qerh5YH1ofrh5kH1gfWB9kH0sY7B9LGGIfZh8qGEsYZx9mH+wfZh9LGOwfQRVbFU4Vah9oH2sfaB9sH2sfLRViFUcVMRVcFYUdXBWRHYUdJRVoHUIVbh9oHXAfcR9vHXsUZRRzH28ddR9zHXYfcx9/FK0dmB3rHfAdWxUXFk4VKh8wHi8egx5dHl4ePx5DHgsePx5cHnweXB5tHnweXR6DHoEeXR6BHm0eDR4LHmseAx4WHogfLx6IHyofmh2bHZ8d4x/nHYsfix/nHQMegx5fHnsegx5eHl8eFh4rHyofiB8WHiofPBlgHj0Zkh+RH+YY5xjmGJEfkx+RH48fkx+VH5EfkR+VH+cYlR+XH+cYlR87GbIZPBlDGWAeYB57Hl8eYB5DGXsegBXiFYYV3RXcFWMVYxXjFeIV3RW5H/YV6xX2FZsfcxXkFZsf5BXrFZsf5xZVHb8WQhSpH0QU8xNRFDcUQhRBFN8TbBXdFWMVyxVuFYYVyxVnFW4Vnx/7FXoVnx96Fc0VcxW3H34VuR9sFX0V3RVsFbkfJRaVFpgWORa9HzEWMBa9H6YWMBamFhsWGxaTFjYWIBYMHw0fJRYnFpUWJhURFQ4VJhUSFREVHBUhFQsVPhXJH4wUPhWMFEcVQBUOFckfABUJFUcVDBULFSEVKR3tHNIW4BT1FJ8UDRX8FJ8U4BP6EwgU+RP6E98T3xP6E+AT3xPtE/kT8RMQFOkT6BMBFOUTMxv8Gvsa5xooG4IbLRvEG4IbxBt/G4IbNxvxGv4aNxtVG/EaVRvWH/EaKRxPHDQcNBxPHF8chBtOHCkc5ByRHJIcnxuZHJscnxubHIMchRydHKobqhudHOMcqRuoHNYajhygHKkbnBeaF9gcjReMF64XnBfXHKsXChytF4sXrReMF4sXHRwGHFIXBhwJHFIXUhcJHOAfPxc4F14XLRdMF0sXLRdIF0wXKhdIFy0XzR2hHZUdzR3hHaEdLx4DHogf/R0DHhQeFR6vHf0dFR4THq8dEx6WHbEd8h3wHesdnR2QHfAd9h2fHSUe2x2lHfYdZx/sH+0f7R9QGCsY8B9bGFAY8B+rHlsYSx8cGrQe+x+2HksfRh9HH/wfRx/9H/wfRx8yGv8fKBoCICkaBiDEHgcgERu3GN4b3hu3GAUgjRjPHhEbCiDPHmgYaBjPHo0Y1B7SHhUgIRgUIAwgIRgMIEEYFSDWHtUeHSAYIBogGiAYINweHyAcIB0gHCAYIB0gHCDgHhggISAcIB8g4x7gHhwg5B7jHiAgICDjHhwgICAcICEgJCAlIOgevRcnICogJyAoICogKiAoICkgKiApIL8XKSDAF78XyhctIMMXLSAuIMMXLyDCF8AXMCDCFy8gVCA7IDwgMSBMIDYgQCBfIGkgNiBdIEAgRiBEIFQguSBOIE8gUCBMIDEgNiBMIF0gOCBpIEcgRCBRIHAgTCBbIF0gXiBfIGIgXyB9IGIgVCBXIE4gTiBXIE8gUCBXIEwgWyBMIFcgUSBEIGkgRCBwIFQgaSBiIFEgfSBuIHcgeSBwIHogcCB9IHogbiB9IHAggCBEIEYgNyA4IEcgjyCRIJAgkCCRIKQgkCCkIEksNiCVIJYgiSBILJsgiyCcIGUsZSycIKogSCxJLB0qlSDPIJYgSCzIIJsgSCwdKsggqiCcIL0guSAWLIsgiyAWLJwgSSylIH8skSDNIKQguSCWIBUsvSCcINcgFizXIJwgSSy+IB0qpSDNIMMgFSyWIMUgliDPIMUgSSx/LL4gxSDPINMgFSzRINIg0iDRINQgpSDDIH8s/iDhIFss6SAjIVIh6SD2ICMhYyHrIOwgSiHwIP8gSiH8IPAg+SD6IP4gAyEEIfog+iAEIf4gBCELIf4gBiEJIR8hJyEOISghCSEUIRUhFiEDIRghGCEDIe4gAyH6IPkgGyH+IAshHiEGIR8hFSEfIQkhKCEWISchESElIRIhIyElIREhAyEWISghNyE4ISghPyESIUEhPyE+IRIhPiEpIRIhKCE+ITchNyE+IT8hNyE/IUUhSiH/IEkh+SD+IE0h/iBbLE0hTyHuIFwh7iBRIVwhIyF2IVUhNiFXIXYhSiFJIVssUSGUIVwhdyFhIWIhVyFjIXYhWyxpIWghaCFpIWohaiFpIWshbSFpIWIhbSFiIXMhcyFiIWEhdSF2IWMhcyFhIXchkSFoIXshaCFqIWshsSF/IbIhsiF/IXchdyGKIaQhaCFrIXshayGYIXshmSGbIZohnSGbIZkhbSFzIZYhcyGfIZYhoSGkIYohdyGkIbIheyGlIaYhkSF7IaYhECyoIakhECypIbMhqSGEIrMhmiGbIbUhmiG1IaIhtiG3ITkityHDITkitiHAIbchtiHBIcAhyyHHIdohyyHaIcoh+SHZIc8hNizRIcEh0SHAIcEhyyHKId8h3yHKId0h5iETIugh2SHqIR0i0yHmIegh+SHqIdkh2iEeIsohyiEeIu0hyiHtId0h3SHyIfQhvCH9IdIh4iHTIdQh8CHiIQ8i8CEPItIhBSLmIdMhBSLwIQ0i0iH9IfAhEyLmIQUiEyIFIhUiFiIXIvQhFyLwIfQhFyIVIvAhFSIXIhMiTSw3LDAiTSwwIiIi3yGoITcswyEqIk0iNyyoIaohMiKqITMiOSI6IrYhtiE6Ij8itiE/IlAsMCIyIjMiMCJAIkoiQCJLIkoiLSJTIqghUyI/IqkhXSKqIWgiTSJ9InAiQCIwInciQCJ3InwiMCIzImgiMCJoInciQCJ8IksiUyKpIaghcCJ0InYipiFoIqohcCKAInQiaCKBInciPyKEIqkhBCO2Io0ikSLcIpAikSKQIpQiryKHIrErhyKvIpwihyKcIpginiKfIqAinyKhIqAi/yKhIrYimSKcIqUipyKpIqYioCKhIv8ijSLcIpEinyLXIqEiuiLOIrgijSK2ItwirCLAIr4isiK/K8IixivLIs0iziLTIrgi1SKyIsIiwiLGK6kipyLCIqkioSLXIssiqyLAIqwiqyLcIsAitCusIq8iryKsIrcr0yLwIuMi8SLmIvMi8yLmIuMi0yL2IvAi8yL3Ivgi8yL4IvEixiv5Issi9iLTIs4ioCL7Ip4ipSIJI5kioCL/IhUjoCIVI/sihyIBI4UiHSMBI4cijSIDIwQjjSKRIgMjkSIFIwMjpiIHIwkjBCMDIyIjCyNOKxAjEyMQIxIj+yIVI04rhSIBIxgjhSIYI6grHSMYIwEj/yJFKhUjBCMiI0UqAyMhIyIjAyMFIyEjBSOoKyEjJiMoIyUjJSMoI4kpPiwrI3sjKCM1I3sjfCk5IzEjPiM/I4QjVCNEIy8jNSNGI3sjMSM5I0cjMiOCI3MpMSNHIzIjMiNHI4IjSiNRI4QjZSNjI2gjaCNpI58jaCOfI30jRyOdI5AjJiNaIzUjNSNaI1kjNSNZI0YjeyNGI3gjeyNoI30jUSNKI4IjUSObI5YjUSOWI4QjUSOII5sjVyNVI5YjVyOXI2EjmyNjI5cjYSNjI2UjYSOXI2MjoiOgI6MjfSjYI6ojqyOsI60jjiisI6sjtyPHI6QjpCO5I30osyPdI7wjwSPCI94jwiO8I90jwiPdI94jxyO5I6QjqiPYI8UjrSOsI8Yj1SOtI8YjuSPHI8ojxiPSI+QjzyPkI9UjuSPKI30o0iPGI6wj5CPgI9Uj4CPiI8ojzCPKI+Yj6iMYJO0jYCkEJH8oeyj1I/Yj/SMtJP8j/yMtJBckYCkCJAQkYCkJJAIkHiT7I38o/SMiJC0kEiQiJP0jCCT1IyIkGCQtJCUkAiQcJDAkAiQwJAQkICQwJCIkECQjJPsjCSQcJAIkHiQwJBAkGCQlJO0jHiQQJPsjIiQwJDEkLSQuJDckPCQ6JD0kOiQ7JD0kPiTDFz8kPiQ/JEAkQiRDJEYkQiRGJEckSSRKJEskTCRNJE4kUCRSJE8kUCRTJFIkUyRYJFIkTyRSJFskViRZJFgkUyRWJFgkWCRfJFIkUiRfJF4kWCRZJF8kWSRgJF8kYSRiJIQrYSSEK2QkaCRpJGokaCRqJGskZSRkJGckZCSEK20kZyRkJG0kbSSEK4IrayRxJHAkayRqJHEkcCRxJHIkbSR0JHMkbSSCK3QkgiuBK3QkcSR6JHckcSR3JHIkcyR0JHwkdCR5JHwkdCSBK3kkfCR7JIAkfCR5JHskeSR+JHskeSSBK34kgSR/K4MkhSSGJIckgSSDJIgkiSSKJIskiiSMJIskjSSOJI8kiiSPJIwkjySOJIwkkySUJJAkkCSUJJIklSSWJJckliSZJJckliSaJJkkmiSbJJkknCSfJJ4knySgJJ4koSSiJKMkoSSkJKIkoySiJKUkpiSnJKgkpySpJKgkqiSrJKwkrSSuJLAkrCSxJLgkkySzJJQklSSXJLUkiySsJLgkiSSLJLgkiySMJLokjiS7JIwkjCS7JLoklCTRJL0kkiSUJL0kkiS9JL4kwiTAJNgkwCTDJMQkwyTFJHQrpCTvJKIkyCTJJPUkyySmJPckpiTNJPckyST3JPUkpiSoJM0ktSTCJNAklCSzJNEkiyS6JNIkiyTSJNMkiyTTJKwkuiTUJNUkuiS7JNQk2CTAJNkkwCTEJNkkwyTaJMQkwyR0K9okpSSiJNskpSTbJNwkqCT7JM0kqCQDLPskqiTfJKsk0CTCJNgk0CTYJOIkuyTjJNQk1CTjJAMlviS9JOUkvSTRJOUk0SQMJeUkxCTaJNkk2STaJOkk7CQVJaYs3yT8JFUr0CTiJAsluiTVJNIk1STUJAEl1CQCJQEl1CQDJQIl5SQMJQUl4iTYJA0l2CTZJA4l2CQOJQ0l2SQfJQ4l2STpJBElFSUTJaYs8CTxJBQl8SQWJRQl+iQGLJQn0iQYJfwk0iQZJRgl4iQNJQsl1SQBJRwl1SQcJdIkASUbJRwl0iQcJRklDiUfJR0lHyXZJB4lHSUfJSAlDSUOJSElDiUdJSElCyUNJSYlDSUhJSYlBiUMJSklBiUpJSolAiUDJSslAiUrJSwlASUCJSwlASUsJS0lGyUBJS0lGyUtJS4l2SQRJR4lFSUvJRMlLyUVJTElFCUWJTIlFiUzJTQlFiU0JTIlFCUyJTUlMyX6JDYlMyU2JTQl+iSUJzYlGCUZJTglGSU5JTglGyUZJRwlnyw+JT8lSSVBJUclSSVHJUglSyU1JU0ljiZLJU0lNSUyJVElNSVRJU0lMiVTJVElVCVVJVYlWCVaJVwlWCVcJdUmXyVgJWElYSVgJWIlYSVjJV8lXyVjJWQlYyVlJWclYyVnJWQlaiWRK2wlbSWZK28lcCVzJXIldCV1JXYldSV3JXYldiV3JXgleiV8JXklfiV5JXwljiWBJYIlgiWBJYMlgyX6JYUlhiWHJYklhiWJJfsliyWMJY0ljyV5JZAlkCV5JZElaCVnJZYlZSWXJZYlZSWWJWclhyWYJYklbSVvJZkldiV4JZoldiWaJZsleiV5JY8lfSWRJX4lfiWRJXklfiWSJZQlfiWUJX0lfCa7JdwlwyXFJScs3CXbJdol3SURK98laCX1JWclZCVnJeIlXyVkJeMlXyXjJWAlgSX6JYMlaiWHJZkrhyWGJZkraiWZK5ErbyWZK+gl7CVzJeslcyVwJesl7CXtJXUldSXtJXcldyXuJXgleiXvJXwlfiV8JfIlkiV+JfMlfiXyJfMlZyX1JeIl4iUBJuMl4iXjJWQljiX4JYElgSUGJvolcCUiJusl6yVRJu0l7CXrJe0l7SVRJncl7yUAJnwlfCUAJvIlAiYDJmAl4yUCJmAlYCUDJvcl9yUDJo0ljSUFJosl+CUGJoElBiYHJvol+yUIJhcm+yUXJoYlhiUZJpkr6CWZKwwm6yUiJsslUSYQJncldyUQJu4lESZkJgAm7yURJgAmACYUJvIlACZkJhQm8yXyJRQmASYCJuMlhiUXJhkm4iX1JSQm4iUkJgEm8yUUJiUmWSauJSgmLCYtJi4m6yXLJVEmLibfJUImQibfJdglLybaJQgmCCbaJUcmCCZHJkgmTCZLJiEmZCZXJj8mWCY/JlcmWSZYJlcmWSZXJq4lriWlJSgmKCalJaYlKCamJSkmLSbfJS4m2CXaJS8mSCZHJrslSSa7JRsmyyViJksmriWtJaUluyVuJhsmUSbLJSUrUSYlKxAmECYlK9UlJSsvK9UlpCWuJVcm3CW7JdslnSVXJmQmnSWkJVcmPiWfLIQmhCaHJt8mSSWKJkEliiaJJkEliiaLJokmSSWMJoomjiZNJY0mjyaQJpEmjyaRJq0mTSVRJZQmTSWUJo0mUSVTJZUmUSWVJpQmlCaVJpYmlCaWJpgmjSaUJpgmUyVUJVYlUyVWJZUmlSZWJZsmlSabJpYmqiauJqwmqiatJq4mrSaRJrAmrSawJq4mkSayJrMmkSazJrAmtCa1JrYmsCa2Jq4msiabJrMmvCbsK7MmwyaWLMQmoSapJmMrqSbJJmMr3yaHJpwsnCzNJvQmtiZjK80m9CbNJmMrGyUuJRklGSUuJTwlpSbYJu4mpSapJqEmpSbuJqkmySbeJmMrnCz0Jt8mYyveJvQmHSXgJiElISXgJv8mISX/JiklKSXkJiolKSUAJ+QmLCUEJy0lHSUgJeAmICXoJukmICXpJuAmXCXqJtUm7ibvJqkmqSbvJskmhCbwJj4l3SbcJvEmKSX8JgAnBCczJy0lMycLJy4lLSUzJy4lLiULJwwnDScMJ0snDycNJ0snECfsJhIn8CYZJ0Qn4CYdJ/8mKicfJ/8m/yYfJwEnCydLJwwn4CbpJh0n6SabJx0n7ibqJk0nGSc9J0QnJycoJ94m3iYpJ/Qm3iYoJyknHyd9JwEnASd9JzAnSydMJw8nPSegJzwnPCdEJz0nRycwJ0gnKic3J/AnQydSJycnUCdSJ0MnUCdDJ00nVydYJ1knWSdYJ1onWSdbJ1wnXSdcJ1snXSdbJ14nWydfJ14nXSh1J1AndSdlJ2QnZieiJ2gnZicFKKInAihlJ3InKCdSJ+onJydSJygndSd5J2UnfCd9J34nfSdoJ34ngicCKIMnZSd4J3InHydZJ1wnHydcJ30nMCd9J0gnSCd9J3wnSCd8J4onjSeOJ48njyeOJ10oiiePJ5EnTCeSJ+omPCUNJzklDScPJzklGSU8JTklEyUvJUglLyUxJUglSCWjLBMlESVpKB4lHyUeJT8lHyU/JSAlICU/JegmPyWaJ+gm6SaaJ5snoyOfJ6AnPiifJ6MjaCeiJ6MnaCejJ34noyemJ34npiejJ6cnoyeiJ6cnryewJ6InsSeyJ7MnpienJ1YoqyeOJ40nqyd8J34noiewJ6cnvifBJ0woTCjBJ9MnxCfUJ9cnxyfIJ1goWCjIJ80nxCfXJ84n1yfUJ9gnVyfZJ1gndCjcJ94nJigoJxMo5CfjJw4oDygoJ+onDygTKCgnJiglKO8nJijvJygn7ycpJygnWydZJ1on8SfwJ/In8CefJ/Inlyj0J3coiieNJ48ngifjJwIoXSdeJ2YnXSdmJ1wnXCdmJ2gnXCdoJ30nWicHKFsnCCgJKAooCSgLKAoo4yewKA4o3ifcJxoo3icaKBso3icbKB0o8CdXJyonKidXJx8nJigkKCUodCgsKCYoLigvKDAodyj0J3ooJShlKTkoOShlKfknlyg5KPknNyegJ58n8Cc3J58nPiijI6MoCigLKOMnXidfJ+Mn4yf+J14nsSdKKLInsSdeJ0oosydMKFEoTCjTJ1EoVChRKFUoUSjTJ1UoVihXKKsnWCjNJ10oWChdKI4nqydYKI4nYSiPJ10oUCdgKF0oUCeRJ2AoUCdVJ5EnYSiRJ48nTSfqJpInDydMJ+omXCUPJ+omXCU5JQ8nWiU4JVwlXCU4JTklUyU0JVQlNCU2JVQlVCU2JZQnVCWUJ1UlMiU0JVMlSyVmKDUlSCVHJaMsaSg/JR4lPiU8Jz8lPCeaJz8lPCegJ5onMCgvKG0oICh0KN4n2ifZJ3IoICjeJx0o8SfyJ3co9iOjKHsoeyijKH0ofyh9KIUoKSfvJ38oKSd/KIkooCeiI6MjHydXJ1knfSiqI4kocCmTKKojqiOTKIko8if/I3conydbKfIn7ydgKX8ooCdrKbMjWieuKK8oByhaJ68oEygOKNkoWidYJ64oWCfZJ64o2Se5KK4o2ScgKL0ovyjlKAkoCSjlKAsoHSjcKOcoGyjcKB0oHSj+KCAoICj+KLko5SjRKAsosCjXKA4o3yiuKP8orii5KP8ouSj+KP8o2SjGKOYosCjSKNco2SjmKNoo6CgBKeoo7yjwKNIo9Cj5KPYo+Sj3KPYo+yjvKNIo0ijwKNco5ijGKPEo5ijxKPMo5ij9KNoo5ijzKP0o3Cj0KPYo5yjcKPYo5yj2KPco3ygBKeMoASnfKP8o6ygCKfkoBCn5KAIp6yj5KO4oLigGKS8oBykgKXQodCggKSwoBikxKS8oGSkbKRwpHCkbKR0pDSkeKQ8pHSkkKWUpESklKT8pJSkmKT8pFik/KTEpLygxKSApGykkKR0pGSkyKUQpNSk2KSQpNylNKTkpOilPKT0pOik9KSApGykZKUQpGylEKSQpLCkkKTYpPykmKUYpMSk/KUYpMSlGKU8pNylTKU0pUylEKTIpoCOiI6AnoCezI6AjrSPAI1gprSNYKasjWSlwKaojnyc+KFspWyn/I/In7SOXKOojVyfwJxEpVycRKRYp8SclKREp8CfxJxEpeigPKWQp9CcNKXoo9Cc2KA0peigNKQ8payk9J20pbSk9J24pkygpJ4kocSmcKXMpLyN1KY8peyN8KT4shSmgKTEjhSlzKaApcymcKaApjynhKS8jhCOTKT4jLyPhKYQjoCmXKa4pPiOTKZopjCmLKaEpjCmhKcEpiyniKaQpwSnhKY8pPix8KeIpkymEI9IprSmuKa8primXKekpkymzKbwpkym8KZopiymkKaEpsymTKegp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tyy1LLosuiy1LIQrtSyDK4QruSy3LLosuiyEK4YrvCyJK4srvyy8LIsrvyyLK0kkSyS/LEkkOiTALDskPSQ7JMEsOiQ+JEAkOiRAJMMsOiTDLMAswxcuIMQswxfELD8kxSzDLEAkxSxAJD8kxSw/JMQs","KQBBAR0AHQBBAVQKMwA1ADcAHAAdADwAbAHgAJAAbAGQAFkA4ACtAKEAoQCvAKIA4AAVAOoK6gpKC+AAKAAMAQcBKAAHASYA/ABGARkLRgECARkLNQAzACUBMwAiASUBIgEjASUBAAEoAQIBAgEoARkLoQA4Aa8A4ABKCxcAJgAHAUYBJgBGAT4B4AA+AUYBQQE+AeAAmQHeBKoBBgCvAbUBlBG1AaAHuwGFB7YHNwaFB2oBegIVBBsEhwIyA3oC6AKWAnoC6ALKA90CyAJYA+ACMwOGAjQHWAPWA4oD4AJYA4oDigPWA6MDLAOHAnoC4AKKA+gCqgOHAvgCegKWAigDaQSqA4oDigOqAygDyALSAsoD1gNYA0wEhwKYAzQHqgOpAygDKAOpA4cCmAM8A7gCiwQNBLgCJwS4Ag0E2AE+BD4C1wNaBVgE1wNYBKIDmANYBFoFaQSKA6IDnANqBKIDiwTxBg0EDQTxBgkE8QYDBwkENAcjBBIEIwSaBBIEqgNpBJwDFASaBBsEWgXXA1YETARYA2IFWAOYA1oFqgFZANgRqgHYEZkBPgQ0BhECvgP0A28GBgiTBT4CbwEGCD4CagFvATcG0ALIAuACygPSAt0CbwE+AhwCPgLhBdgB2AHhBT4EBAI0BhwCPgScBTQG4QU+ApkFnAU+BOEFHAI0BjcGmQXtD+EFNAbABSIGHAI3Bm8B9wXtDxsGGwbACPcFvgO4AjwDuAK+A6gF9wXACL8FggY3BjQGNwaCBoUHqAW+A28GqAVvBoIGIga/BS4H+QW4AqgFuAL5BQUHqAahBvEGqQaoBq0GqQatBq4GeQfXEN4QAwfxBqEG8QaLBK0G+AYFB8YGxgYFB40I+AaLBAUHqgiNCC4H0AaiCHkHxgbQBnkHxgZ5B94QxgbeEBIHfQfGBhIHsAYUB/0JGwf9CaITGweiEyMHIwcBCqEG+QUuBwUHBQeLBLgCmgQUBBIEmgScBBsEMwM0BxIEnATKAxsEHAI+AhECEQI+Aj4EBQcuB40IrQaLBK4GrgaLBPgGqQauBn0HGwewBv0JhQeuB7YHhQdNB64HhQeCBk0HTQcBCJMRggZvBk0H+QdNBy8JbQceCJkBGAjeBJkBrwGgB7UBFQCFB7sBhQcVAOAA2BFtB5kB2BEeCG0HGAgeCNgRGAiZAR4IxgZ9B/gGfQeuBvgGIweiEwEKqAbxBq0GxQhoEkASxAhAEqcIpwiqCMQIjQiqCKcIxAiqCC4HaBLFCAYGwAgGBsUIvwXACC4HLge+CMUI4ABqAYUHSwjeBBgI4AhOB28GTgdNB28G9APgCG8G9AMJBAMH9QjiCLwJ4gj1CLMJ7AjrCEUT8Qi8CfMI8Qj0CLwJvAn0CPUI1Qn6CPsI+Ai7CfoIuwn7CPoI+AhnCRAJ+AgQCbsJZQkwChAJIgkgCSoJKQnkCSYJ7AhFEwYK4AhnCU4H4Aj0A2cJWQlOBwIJ1QleCVkJZQmPCTAKTgdnCQIJWQleCU4HmAlQCXcJLwmCCQEITAlQCY8JdBN3CVAJTAlnCfQDTAmPCWcJ7AivCesI4gizCbEJ7AiyCa8J9Qi1CbMJvAn7CLsJvAm7Cc4JBgr7COII+wi8CeII8wi8Cc4J1QkAE4IJzgm7Cd0JEAndCbsJ3wndCRAJIAkaCioJcQnkCRkJMArzCRAJ3wkQCfIJoBP9CRQHoQYBChQRAQqiE6MTGhPkCXEJ8wnyCRAJGgrkCSoJDgkaCuIJDgniCe0J4gkaCiAJmAmPCVAJGgqPCZgJjwkaCg4JbwpjC+oKTAqSCl8KXwpUCkgLNwBlCmQKNwBkCjMAMwBkCiIBHQBUClIKHQBSCjwARQqjAGMLYwujAJIKRQqQAKMArQqvACkLYwuSCuoK7QrxChUAkgpKC+oKrQqiAK8AWwpcCh0LWwodCx4LKQsZCxQLKQv8ABkLZAplCjILZAoyCyIBIgEyCyMBEwsUCygBKAEUCxkLXApPCjULXAo1Cx0LSAtUCkEBXwqSCjULBgBVC28KaAsUEnULyREUEo0Lbwq1AaMRwRGTBQYIJw6jD34PXQxjDC0NjgwjEewMXQylDGMMtAw8DaUN7AxFDY4Mag26DTwNAg1dDNgMWQxcDmoNtAxqDTwNRQ1jDI4MnQ1dDIQMXQwtDXUN7AyEDC0Nig3sDMYNxw3ADWoNtAxdDJ0NWQxqDYQM7AwjEcYNhAzsDFkMxg0BEEANARDGDaAMwA3HDbYOag1cDscNQA1xENcNARCgDEwPfg71EKAMjw6LDgYOhw5+DqAMIxEHDosOxg1fDlkMug2yDjwNRQpoC3ULaAtFCiYSJhKuD2YLARBAEEAN1w1zEP4SZgsBDGsONQ4BDGYLZgtrDpMFJhJ1EY4QQA1AEHEQwhFmC5MFZguvDzUOAQxMDGsOTAyTBWsOJw5+DxYO9w4WDs4P9w7OD5EPNQ6uD6MPFg5+D84Pfg8FEO0Pow80EH4PNBAFEH4P8w8BEAIQow+uD0UQrg8mEo4Q7Q8bEBsGARDzD0AQQBCuD44QcxBxEv4ScRJzEI4QcxBFEI4QGwYFEGgSFBGwEOMQshC1ELAQtRCyEMAQogjOENcQogjXEHkHtRB+DuMQtRDpEH4O9RB+DukQ9RDqEPYQ6hBoEfYQyxDeENcQwBDeEMsQuxAHEaATCxETEaITCxGiE/0JFBGjExMRTA/2EAEQTA/1EPYQoAz1EEwPQg48DbYO9Q33DSMRjw60DKYNNQ4YDkwMDQw1DkwMAhABEPYQZBECEPYQ1xDOEMsQ6RDqEPUQCxH9CQcRuxALEQcRdRGTEQEIdREBCDgRtgeuB5QRoxGHEa4HjxB1ETgReguNC8oRegvKEdgRFBJoC40LyhGNC74RFBLeEXULIxH3DQcOtAyPDgYOwBDpELUQwBDqEOkQwBA0EuoQNBJoEeoQzhBoEcsQExGjE6ITtRDjELAQoghBEs4QzhBQEmQRQRJQEs4QZBFZEjQQNBBZEgUQPRJnElkSZxIFEFkStQGHEaMRbwqjESYSlwsmEmYLigvgDpILkgvgDr4RGAjBEQYIcRKOEGMTkRJWE30SgRKREn0SeRKDEk8TgRJ9ElATgRJQE1MTkRKQElYTkRKBEpISVROsEqESGRPkCRoTxhLHEs0SJgnkCcwSBgpFE3kSggnYEgEIcRKcEv0ScRJjE5wSgw40E/QSnBLYEgATnBKhEv0SoRK0EiwTNBMaE/QSnBJjE9gSggkAE9gSdBP0EncJ/hL9EoMOgw79EiwToRIsE/0SgxJ5EkcTgxJLE08TUxNUE4ESVROUElYTlBKWElYTlBLVCZYSVRNWE6wSlhLVCX0SXBNWE3wTOBEBCNgScRL9Ev4SVhOWEn0SVhOQEnwTfBOQEn0TrBJWE1wT5AmHE8wSzRKIE8YS5AkZE4cToRKsEpoTrBJcE5kToBMHEf0JoxMUEQEKXBOFE5kTrBKZE5oTxhKHE7QSiRPGEssTxhK0EssTmBOJE8sTGRMfE4cTFBHjEMETfg6DDsETgw4sEzQTNBMsEx8TtBKhEssToRKaE6YSfg7BE+MQ1w10EoMOgw5+DocO6RMBFAsU4RN0FOITARR0FN8TYxR0FAEUrR0BFE0UARStHW8d6RN4FFEUARRvHWMUlh14FOITURSCHa0djxQDFcAUtBTDH7gUtxTDH48U+RTAFLcU7BTwFMAUtBQJFcMfnBQfFcAUHxUNFcAUjxRIFQwVSBUhFQwVTRUNFR8VQRVTHcMfCRVNFWIVXBVNFR8VlhXxFZoVkBWcFX4VlhWcFbIVlhWxFZMVfhWcFVgVyxWGFeMVYBUCFn4VfhVYFWAV/xUCFqUdWBXLFeEdYhWlHQIWIBaWFmYWHhYgFmYWTRZmFiEfGB84FiEfZhZNFh4WZxYdHyEfth04FpYWkxalHsAdHhbAHSAWIBbAHZYWAB1wHdUW7RYAHQEX7RbVFgkXLhc7F1cXMx9LF14XXhdPF1QXVxcdHOAfKRerFxUc3Bx2F6EX8huuFykXdhcVHKsXdherF6EXvBfAF8EXwRfAFzAgwxfBFzAgyxfaF84XzhfaF9AX0BfaF+weRB/cF9oX3BfeF9oX3hfgF9oX2hfgF+MX5BflF+Ie5BfiHuQe6xfxF+kX7BfvF+UX5RfvF+Ie7xffHuIe9Rf2F/EX9hf3F/EX8Rf3F+kX9xcAGOkX7xf9F98e/RcDGP8X/Rf/F98e/xcIGN8eBBgFGAcYMRgaGBkYGRgaGBwYGhgdGBwYHBgdGNIeHBjSHhUgIRiQGCcYKBhLGGYfCxg1GBEYNRhXGBEYEhhXGC8YPRhYGEAYIRgMIJAYQxiQGEUYkBhLGCgYShiQGCgYMRhdGFgYMRhYGD0YQBhYGNIeTBjwH1sYNRh/GFcYNRirGH8YXRifGFgYWBifGJ4YdRiTGFofWxiVGDUYgRifGF0YNRiVGKsYnxhwGp4YgRimGJ8YqRikGIEYqxipGH8YWBieGNIedRiQGJMYcBoGIJ4YBBrAGBEbERrGGMMYFxr7H8cY1RjaGNwY1RjcGNQY6BjpGOoY6xgQGWAZZxnzGPYYoRkEGfkY+Rj8GG4ZDhlwGf8Y8xgFGQcZDRncGAgZCBncGNoYERlgGRAZBRnzGBIZEhnzGGIZBxn2GPMYChlnGfYY+xk8GWAeeR6hGVEZCBnaGFcZ5BiuGQ4Zkh+uGQ8Z6hhyGegY2hjVGI8e6BhyGTsZ6hjrGHIZ6xhgGXIZ1RgvH48e1RiFHi8f+RhuGaEZcBkOGa4ZrhmSHzsZchmVHjsZYhnzGIQe8xhnGYQehR57GS8f2hiPHlcZchlgGZUeLx+hGXkeoRluGVEZcBmuGVIZVxkVGYQejx4VGVcZURlwGVIZUhmuGekZcBrEHgYgBBoRGsAYxhgRGhcaxhgXGscYBBoCICwaBBosGgwaDBpDGhcaFxpDGkcfwR51GkMadRpdGkcfdRpHH0Ma+x+QGs8YRx9dGkYfkBpGH10anxgVG3AawR5xGnYaqxiFGqkYnxikGBUbFRs0H3AaNB8xH3YapBhlGgcbqRiFGr8aFRsxHzQfkBpdGswaXRp1Gh0cpBgHG+oaFxukGCkXzBpdGtgfHRvgGuoaNxvYH3kbXRpoG9gfBxsxG+oaMRsdG+oaKRekGPIbBhvVGy8bhRrVG78ahRqQGtUblRjPGKsYwxjGGJAYjxgRG8AYCiARG48YMRvFGx0bTBtTG80b2B83G0wbTBs3Gz4bnxtoG3YXaBsdHHYX4BrbGuoapBhYG/Ibnxt2F50bdhfcHOMcLxvVG0wb1RuQGswakBqFGs8YzxiFGqsYkBjHGJMYkxjHGPsfkxj7H1ofkBjGGMcYHRx6F3YXpBjqGtsapBjbGlgbHRwpFxUceRufG2gceRtoHIcbchxdHJsbohubG10caBx8HNsanxtTHGgcUxyBHGgcWBumG5IckhymG7AcnhywHJ8btRy8HJ0csBzKHKkcKRdLFxUbWBuOHMocWBvKHPIbXRodHGgbAB3tFkgVMh3tFgkXSBXtFjIdrR3VFnAdrR0yHdUWAB1IFVYdHR1WHW8drR1OHTIdYR1OHVwVUx17FG8dYxQPHnQUexRTHecfTh2tHfAdTh1NFVwVgh3wHa0d5x9THeEdUxWlHWIVDx57FOcfTh3wHU0Vox62HeMfvh2mHuEdwB3jFaUdvh3hHeMVyxXjFeEdUxVmHqUdgh18Hmwegh1sHg0egh2WHUYeuR2WFtMdwB2lHZoepR1NHpoefB6CHUYeth1kHuMfuR04HisfuR3THTgeTRXwHWYewB2aHp0eRR4PHl0eXx44HmAeYB44HtMd8B2PHmYeDx4rH18eDx5fHl0eeB5gHtMdfB5FHoQe1RjUGIUeARl7GYUejR5sHnwe6RlzHlIZFRl8HoQewB2dHpYWlRhkH88YZB+0Hs8YnhgRG9Ie2R7aHtwe2R7cHt8eCBjZHt8e3x7cHh0g3x4dIOIe5h7nHuge5h7oHuse4xflHuwe4xfsHtoX6x7oHtIX7h7rHtMX6x7SF9MX7B7tHtAX7h7TF+8e0BftHvAe8R6uGeQYOxnpGa4ZeB7pGWAeAh9SGXgeAh+WFlIZlhYYH2cWOxZOFiIfth2jHjsWXx4rHzgeSxcxHxUbHRx1GjMfNB92GnAapR1mHk0eRB/aF8sXTBhbGAsYWxg1GAsYWxjwH5UYRh9CGkcfWh9kH0sY7R9mH2IfZh9LGGIfWBXhHVMdXR6BHkUeDx6HHysfhx/jHysfkx+SH48fkx87GZIfPBmBHmAeYB5dHl8eYB6BHl0e7BXcFZMVkBXsFZMVyxWWFYYV8RVYFZoV7BWQFX0VGB+WFjgWOxajHk4WThalHpMWUx0RFcMfUx1IFREVQRXDH2IVwx8JFWIVMh0JF9UWDRW0FMAU3xMLFAEU3xPiEwsUTRQBFOkTHRvFG+AaxRs5G+AaORt5G+Aa2xp8HFgb4BpoHNsanxuZHJ4c3BydHOMctRydHNwcnxeuF/IbHRwzH+AfKRdUF0sXFR5GHpYd7R/wHysY+x/PGLQeERueGAYgIRgUIAwgGiAdINweISDiHh0g5B7iHiEgJCDSF+geJyDAF7wXLSAuIMMXLyAwIMAXQCBfIFEgpCBRIIAggCBRIFcgVyBdIMUgbiBdIHogXSBILMUgSCwbKsUgxSAWLFcgVyAWLGUspSBlLB0sFiwdLGUsSCylIB0q6SAlIXYh6SDwICUhtSEDIRshOCFBIRshGyFbLLUhAyG1IVwhJSEDIXYh8CBJIVssAyFjIXYhWyxpIXsheyFpIZghliFpIXchliF3IZ8hpCF2IWMhpCGxIXchOSINIrkhaCLaIe0h2SENIu0hwiENItkhaCJ8Itoh8iGRIWgiOSKzIQ0i7SFTIpEhUyKzIZEhTSKAIrUhBCPzIo0ijSLzIrEr/yKhIvMi+CLzIqEioSL/Ig0jsSsYI6srwiIHI2EqBCONIkQq/yJEKg0jjSKoK0QqWiNGI48pjylGI+UpRiNRI30jUSNGI1cjjijGI8AjPSjHI30o3iOzI8YjcCl9KMYjfSjHI8YjYCkcJH0ofSj1Iz8oWyktJHcoHCT7I30o6iMtJCUkHCQtJPsjPiQ7JDwkPiTDF8UsPiTFLMAsQiRDJEYkQiRGJEckvyxKJEskTyRgJFIkTyRSJFskTyRHJGAkUiRgJF4kYSSGK4QrYSSEK2QkaCRqJGskZSRkJG0kZCSEK20kayRqJHAkcCRqJHIkbSSEK3kkaiR6JHckaiR3JHIkbSR5JHwkfCR7JIAkfCR5JHskeSSHJHskiSSNJLoktSSWJNAkliSaJNAknyTbJJwkpCQVJdwkyyQJLPsk3ySFLLEkjSS7JLoksyTRJL4kkCSzJL4k0CScJNgkyCTJJBUlyyT7JBUliSS6JBglnCStLOkk3CQVJdskuiS7JAMl0SQGJb4knCTpJNgk3yQYJfokuiQcJRgluiQDJRwl0CTYJCEl2CQeJSEl2CTpJG4rFSWjLKYs0CQhJQUlISUeJT8lBSUhJSYlHCUDJSklHCUpJS4l2CRuKx4lFCX6JDUl+iSUJzUlGCUcJVwlnyzwJj8ljCZBJaMsjiY1JVEl7iaVLFwlYSVlJWAlYCVlJWclhyWZK2wlmStLJpklcCVzJXIldCV1JZsldSXuJZsl7yV+JZAlgyX6JYUlZSWXJZYlZSWWJWclhyWYJYklmyXuJZol7yWQJY8lfSWRJX4lfiWRJZAlfiWUJX0lfCbzKicsliUUJmclhyWJJZkrdSVzJeslcyVwJesldSXrJe4llCV+JRQmjiWNJYMlcCVLJusl6yUlK+4l7yUUJn4lZyXlKmAlYCXlKo0ljSX6JYMl+yV8Jokl6yVLJiUr7yWdJRQmrSXlKmcliSV8Jpkr7iUlK50lZyUUJq0lLCYgK/ol+yXcJXwmrSUUJp0lESsgKywm2CXcJfsl8CacLN8mjiZRJZgmUSWzJpgmUSVWJbMmQSWPJqwmjyaRJqwmkSa1Jqwm9SuZLLMmlSzuJmMr7ibJJmMr3yacLGMrHCUuJTwlYyvJJt8mISWaJyklISU/JZonKSVMJy4lySbvJ98mySbqJ+8nKSVWKIonbimzIz8lPyXwJm4pKSWcJ1cnTSfOJ8kmWidfJ2YnZidfJ6cnySbOJ+onKSVaJ2YnKSVmJ1YoVihdKIonTCddKO4mPCUPJ1wlHCU8JVwloywVJYwmFSUxJYwmbitrKx4lxyfYJ84nFCjqJw8oFCjvJ+onVyc9KHcolyg5KHcoZienJ1Yo5CcKKA4oFCg6KTkoLig6KRQonCezIz0oVyecJz0oTCjBJ1EoUSjBJ1QoxyfNJ10ozidVJ10oTSfuJl0oDydMJ+4mXCUPJ+4mUSU1JVYlNSWUJ1Ylays/JR4lPyWzI5onKSVXJ1onfShwKe8nPShbKXco7ydgKX0oLij/KFonLijcKPcoGSjcKC4oCijvKA4o7yhaJ/8oGSjvKNoo2ijvKPcoOilEKTkoVyd3KEYpVydGKTEpNyk6KU0pJSSXKOojdyg5KEQpRyPlKUYjRyNRI6ApjynuKUQjRCOTKVEjUSOTKZ8pmCHuKY8pkylEI+4p5SlHI/opRyOgKfopkynuKbwpjCnlKZgh5Sn6KRgsmCHiKXsh4ikVLHsh+imfKQYqFSzRIHshxSAbKqQqpSAdLAYqeyFoIpEhoiG1ISIsfCJEKk0ieyGvKmgijippKmgipCEULLEhfCJoImkq0SCvKnshnymxIQYqfCIyKkQqECO3KmEqRippKg0jRCqoK2YqqCthKqMrYSrfKqMrBiqBLKUgIiy1IYAiTSJEKoAiFCwGKrEhBioULIEsRCpmKoAiFCybKoEsZiqWKoAilirsKoAigCLsKiIspSAPKx0qpSChKg8rGyrEKqQqqCsgK2YqZiogK5YqDyvuKh0qHSruKsUqYSq3Kt8qpSoIK68qECOvKrcqqCskKyArpSrGKs8rxSruKiUrtyqvKggrtyoIK98q3yrzKqMrmyoPK6EqxioTK88rPSsPK7AlPSslK+4qPSvuKg8rYSUzKzQrYSVgJTMrMytgJYslYCWNJYsl5SoRKywmmyqwJQ8r3CWlK3wmfCajK/MqJyzzKiUrECMNI44qGCX7K/okGCVcJfsr8CafLJwsPyVrK58s6SStLG4reit7K30reSR9K4ckeSR6K30rhCu1LHkktSx6K3kkvyyJK2AkiSuKK2AkRyS/LGAkRySNK78sRyRGJI0rvyyNK0okRiSOK40rjSuPK0okbCWZK5IrTCZuJksmpSvcJagrsSvzIsIi+CLCIvMioSLCIsYrFiMHI8Ii3ybvJ3Ap8CbcJnApLiVMJw8nLiUPJzwl7iZNJ8km5ytOJOgrQiRHJE8ksSSJJN8kiSQYJd8k9SvrK5ksViX4K5UsCSwKLPsk0SClKq8qpSrPKwgrEysIK88rmSUtLCksLSwrLCksmSUpLCwsmSVLJi0s8yoIKxMr3yoIK/MqDSKzIVMiDSJTIu0hwiHaIXwiwiF8Ik0isSvCIhgjoSIWI8IisSuoK40iXCG1IaQhWyyTIbUhZSF7IZEhQCBRIKQgXyeyJ6cnXyfkJ7InTCjkJ8EnAijOJ9gnDijvKBkoXydaJ+8oRClGKXcoXCk/KPUj9SMtJFwpPSizI94jaSqOKg0jhSz7JAos3yT6JIUsXCWVLPsrtSZjK5wspiyjLHIr3CTbJK4srizbJJ8ksix6K7UsuSyyLLUsuSy1LIQruSyEK4YrvCyJK78sPiTALDskPCQ7JMEswxcuIMQswxfELMUs"],Tapered_track_trousers:["AAAXAAIAAwAmAAUANgAIAAUACwAOABIAJgAZAAIAJgADABkACAA2ABsAHAAbADYACwAMAB4ACwAfAA4ADgAuABIAEwAjAAAAFwAjACUABQAmACgAJgAnACgANQAoACcABQAoADYAKgAfACwAHwAtAC4AEwAuAC8AIwATAC8AJgA0ACcAKAA1ADYAOgA7ACUANAAlADsAPgBAAEEAQgBRAEQAaAFNAE4APQBVAE8APQBUAFUAPQA+AFQAPgBBAFQATwBVAE4AlwBoAVcAVwBoAU4AVwBOAFUALwBVAFQAWQBaAFsAXwBdAIoAXwBhAE0AcgBkAGYAZgBkAD4AZABnAD4APgBnAEAAZwBoAEAARwCkAHgBbwFvAHAATwBhAHIAdABUAXIBigCeAF8AXwCeAGEAZACLAGcAQgCGAEcApAB9AHgBeAF9AIMBgwF9AFkAfQCAAFkAiQB0AI0AZACqAIsAZwCRAGgAhgCkAEcAfQCuAIAAcgCqAGQAMACWAJcAmACWAJwAlgBkAZwAbwFwAG4BLwAtAFUAngCfAGEAnwCgAGEAYQCgAHIAiwChAKIAiwCiAGcAZwCiAJEApACuAH0ApgCJAI0AigCyAJ4AsgCfAJ4AiwCqAKEAcgCgAKoArgCvAIAApgCNALEAsgCzAJ8AnwC2AKAAoQDHAKIApAC4AK4AgACvAIEAoAC2AKoAnwCzAM4AqgC/AKEAvwDHAKEAhgCtAKQArQDAAKQApADAALgAuACvAK4A2ADDAK8AgQCvAMMAqwCBAMMAtgC/AKoAsgDEALMAnwDOALYAvwDRAMcAqwDDANoA2gDKAKsAtgDFAL8AxACxAMsAzQCzAMQAzQDOALMAuADjAK8A4wDYAK8A2ADaAMMA0QDuAN0A3QDgAK0ArQDgAMAAwADgALgA4wDwANgA2AABAdoAAgEDAdoAxQDtANEA0QDtAO4A4AD4ALgA+ADjALgA2gABAQIBzQD/AM4AzgDyAMUAxQDyAO0A4AD2APcA4AD3APgA4wD4APsA4wD7APAA8AD7AAEB8AABAdgAywDaAAMB7QAAAe4A/wDyAM4AxADLAAMBxAD/AM0A8gAFAe0A7QAFAQAB+AAmAfsA+wAmARoBAgEBAQgBxAADARUBFQENAcQAxAANAf8ABQEXAQABFwEjAQABGgEUAfsA+wAUAQEBAQEUAQgB/wAOAfIAFgEXAfIA8gAXAQUB9gAmAfcA9wAmAfgACAEUARgBCAEYAQIBDgEWAfIAGgEeARQBFAEeARgBDgEfARYBIQH/AA0B/wAhAQ4BIQEfAQ4BFgEfARcBHwEiARcBFwEiARkBFwEZASMB9gAlASYBHgEaATcBHgE3ARgBDQEuASEBIgEzARkBGQEzASMBJQEzASYBMwE0ASYBJgE1ARoBJgE0ATUBGgE1ATYBGgE2ATcBFQE6ATkBDQEVAS4BLgE+ASEBIQE+AR8BIgE+AUABIgFAATMBNgFDATcBHwE+ASIBRQFGAS4BLgFGAUcBLgFHAT4BPgFIAUABQAFMATMBQAFIAUwBMwFMATQBNAFMAU0BNAFNATUBNQFNATYBTQFDATYBUQFPATkBPgFHAUgBnABkAVMBUwFkAVQBMwElASMBIwElAVYBIwFWAQABAAFWAe4A7gBXAd0AxwBYAaIAogBYAZEAkQCGAGgAaABEAEAAQABEAFEAQABRAEEAJQAjADoAigCmALIAiQCmAIoAXQCJAIoAXQEeAJgBmAEeAAwAXQFeAR4AYgGWADAA6AJkAZYANAAmAAIAAAAjABcAEgAuABMADgAfAC4ACwAeAB8AHgAsAB8ANAACACUAAgAXACUALAAwACoAXwBNAGgBYQBOAE0AYQBPAE4AcgA9AE8AcgBmAD0AZgA+AD0AWQCAAFoAgACBAFoAXgFfASwAXgEsAB4AVQAtAFcANwAvAFQAOgAjADcAUwFoAZgAUwFfAGgBxwDdAFgB0QDdAMcAxQDRAL8AtgDOAMUAMACXAFcAXwBUAV0AUwFUAV8AMABXACoAKgAtAB8AKgBXAC0ALwAuAC0ANwAjAC8AnABTAZgAOwBtATQAiQBUAXQAiQBdAFQBsQCyAKYAiACBAKsAbwCBAIgAbwGBAG8AbwFaAIEAxACyALEAFQE5AS4BOQFPAUUBOQFFAS4BWwBvAXcBcQFyAVQBbwFuAXMBNABtAScAcwF3AW8BbQF4AScAJwB4AX4BJwB+ATUAdQF+AXsBdQF7AXQBfwE1AH4BfwF+AXUBgQEcADYANQCBATYANwFDAVEBWwBaAG8BcAByAW4BcAB0AHIBcABvAHQAbwCIAHQAiACNAHQAiACrAI0AjQCrALEAqwDKAMsAqwDLALEAygDaAMsAAgEYARUBAwECARUBGAE6ARUBNwE6ARgBOgE3ATkBNwFRATkB9gBWASUBVwHuAFYBVwFWAfYA4ABXAfYA3QBXAeAArQBYAd0ArQCGAFgBhgCRAFgBQgBoAIYAQgBEAGgAQgA7AFEAQgBHADsAbQE7AEcAbQFHAHgBeAF7AX4BOgA3AEEANwBUAEEAYgEwAGEBYgHoApYAlgCYAJcAmABoAZcAQQBRADoAUQA7ADoAgwF7AXgBWQBbAHQBWQB0AXsBWQB7AYMBdwF0AVsAfwGBATUAiwGMAY0BiwGNAY4BjwGTAYwBjwGMAZEBlAGVAaIBlAGiAZcBmAGZAaQBmQGbAaQBiAGbAZkBlwGgAZMBlwGiAaABlQEcAKIBmwGlAaQBiAGOAZsBvQGqAY0BqwGsAb0BkwGsAasBkwG3AawBkwGgAbcBoAGvAbcBoAGiAa8BpQGwAaQBpAGwAV8BpQGoARgCpQEYArABjQGqAY4BrwGiAboBogF/AboBrAHAAb0BtwHAAawB3QHGAccBxwHGAcgBxwHIAeICzgHPAdABwQGqAcYBxgGqAdIBqgG9AdIB1wHsAdkBxwHwAd0B4AHhAeEC+QHmAuUB5gHpAfUC6wFyAXEB1wHtAewB7QHuAewB3gHdAf0B3QHwAf0BxwHiAvEBxwHxAfAB4AHzAeEB9QH4AfMB5QHpAfsB5QH7AfkB7QHeAe4B3gH9Ae4B8QEGAvAB+QH7AfgB1QHZAQIC2QHsAQMC7AHuAQQC7AEEAgMC8wH4AQcC+AEJAgcC+AH7AQkC+wHpARwC6QHmAQAC6wELAgwC2QEDAhkC8AEbAv0B4QHzAREC8wEHAhEC+wEUAgkC6QEAAhwC7gH9AQQCygH1Am4BAgLZARkCAwIEAi8CFAL7ARwCBAL9ARsCCwIjAgwCGQIDAi0CBgIfAvAB8AEfAhsCHAIAAiMCGQItAisCAwIvAi0CCQIUAjoCFAIcAjwCGwIfAjICHwInAjICEQIHAjMCEQIzAjkCBwI1AjMCCQI1AgcCCQI6AjUCOgIUAjwCBAIbAjICBAIyAi8CHAI7AjwCHAIjAjsCKwItAiwCLwJFAi0CJwJIAjICJwJJAkgCMwI1AksCLwIyAkUCMgJGAkUCLQJMAiwCUAI7AlECRQJGAlICLQJTAkwCLQJFAlUCLQJVAlMCUgJGAlYCRgIyAlYCSAJJAnACSAJwAjICSwJaAtwCOgJoAmYCOgI8AmgCPAJfAmgCPAJQAl8CRQJSAlUCVgIyAnACWgJLAmYCWgJmAmcCUAJ9Al8CUAJRAn0CUQJ+An0CYgKJAlECYQJtAmICTAJTAnkCWgJnAnIC3AJaAnIC3AJyAnMCZgJoAnYCZgJ2AmcCXwJ9AncCaAJfAncCaAJ3AnYCUQKJAn4CTAJ5AmECUwJVAnkCVQKWAnkCcgJnApICcgKSAnMCVQJSApYCYQJ5AqACUgJWAqMC2wKPAnACcwKSAtYCZwJ2ApMCfQJ+AogCfQKIAncCbQKKAokCYQKgAooCUgKjApYCVgJwAo0CcAKPAo0CiAJ+Ao4C1gKSAqQCZwKTApICdgJ3ApMCdwKVApMCdwKIApUCiAKOApUCVgKNAqMCjwKXAo0CjwKYApcCjQKXAqMCkgKaAqQCmgKSApMCkwKVApsCkwKbApoCigKgAp4CeQKqAqACeQKuAqoCeQKWAq4CmgK7AqQCmgK8ArsCmgKbArwClgKjAq4CoAKpAp4CqgK2AqkCoAKqAqkCrgK2AqoCowKXAq4CvgKOAp4CqQKzAp4CqQK0ArMCtgK1AqkCqQK1ArQClwK4Aq4CmAK4ApcCmALUArgCvAKbAr0CrgK4ArYCtAK/AsACtALBAr8CtQLBArQCtgLCArUCtQLCAsECuALDAsICuALUAsUCuALFAsMCxgLHArsCuwK8AsYCyALGArwCyQLIArwCvAK9AskCtgK4AsICtALAArMCZAHOAnEB0QLQAWEBZAHoAtMC1wLUApgCmAKPAtcCjwLWAtcC2wJzAo8CcwLWAo8CcAJJAtsCSQLcAtsCSQLeAtwCHwLeAicC4AIfAgYC4AIRAh8C8QHgAgYC4gLhAvEB4QLgAvEByAHSAeIC4gLSAcABiwGRAYwBbQJhAooCLAI+AisCGQIrAuMCAgIZAuMCAgLjAgsC1QECAusBigKeAokCmAGkAV0BpAFeAV0BZAFxAVQBjAGTAasBjAGrAb0BjAG9AY0BmwGOAaUBjgGoAaUBXwGwAdECXwHRAmEBLABhATAAXwFhASwAxAHtAc8B7QHXAc8BxAHeAe0BxAHdAd4B6QLzAeAB6QLnAvMB5wL1AfMB5wLmAvUB5gL4AfUB5gL5AfgB5gLtAuUB9QLKAeYBXgGkAV8BjgEYAqgBzgHRAhgCvQHAAdIBzgHQAdEC1wHZAfAC1wHwAvMCzwHXAfMCOwIjAlECPAI7AlACNQI6AmYCNQJmAksCJwLeAkkCZAHTAs4C1QFxAdkBcQHwAtkBzgLwAnEBzwHzAtABjgHBARgCqgHBAY4BsAEYAtECzgLTAvAC8ALTAvQC6AL0AtMCcQHVAesB6wECAgsCCwLjAiMC4wI+AiMC5QH1AukB7QL1AuUB4wIrAj4CPgIsAmICYgIsAkwCTAJhAmICngKzAr4CswLAAr4CdwH1Au0CdwFzAfUCtwH6AsABdAF3Af0C/wLpAvoCdAH9Av8CfwF1AQIDdQH/AgIDAgO6AX8BrwH6ArcBogEcAH8BGwAcAJUBgQF/ARwAvgLJAr0CmwK+Ar0CmwKOAr4CjgKbApUCcwFuAfUCcgHKAW4B5gHKAesBygFyAesB5gHrAQACAALrAQwCAAIMAiMCPgJiAiMCIwJiAlECYgJtAokCfgKJAp4CfgKeAo4CwALJAr4CuwLHAtQCxQLUAscCpAK7AtQCpALUAtcCpALXAtYCcwLbAtwCSwLcAt4CMwJLAt4COQIzAt4COQLeAh8CEQI5Ah8C4QERAuAC4QHgAuECwAHhAuIC4QLAAeAB+gLgAcAB/wL6AgIDdAH/AnUBxgHSAcgBxAEYAsEBxAHOARgCYQHQAfMCYQHzAmIBYgHzAugC8wL0AugC9ALzAvACxAHPAc4BxAHBAd0B3QHBAcYB5wLpAv8C6QLgAfoC5gLnAv8C7QLmAv0C5gL/Av0C7QL9AncB+gKvAQIDAgOvAboB","GQAcAAUAHAAbAAUADAAuABIAEgA3AAAAAAA3ADQAlwAuAF8BEgAuADcAGQA0ACcAGQAnABwAOgBHADQAZgBEADoAZgAtAE4AlwBOAC0ANwAtAGYAUwF0AJ4AUwFyAE4AZgBoAEQARwDAAHsBUwGeAHIAZgCqAGgAwAB9AHsBewF9AFkAfQCAAFkArQDAAEcAfQDAAIAAcgCqAGYAYgFkAVMBngDOAHIAqgCRAGgAcgDOAKoAwACvAIAAngDEAM4A0QCRAKoA2gCAAK8AzgDRAKoAwADwAK8ArQBXAfgArQD4AMAArwACAdoAAgEDAdoA0QAAAVcB+ADwAMAAzgDyANEA0QDyAAABVwElAfgA8AACAa8AywDaAAMBIQHyAM4AxADLAAMBxAAhAc4A+AAmAfAA8AAmARoBAwEhAcQAIgEjAQAB8AAaAQIB8gAiAQABJQEmAfgAIQEiAfIAJQEzASYBMwEaASYBGgFRAQIBIgEzASMBMwE1ARoBGgE1AVEBAwECAVEBIQEDAS4BLgE+ASEBIQE+ASIBIgE+AUgBIgFIATMBNQFDAVEBLgFFAUgBLgFIAT4BSAFMATMBMwFMAU0BMwFNATUBTQFDATUBUwFkAXIBMwElASMBIwElAQABAAElAVcBkQCtAGgANAA3ADoAngB0AMQAXQEMAJkBXQFfAQwANAAZAAAADABfAS4AcgBmAE4A0QBXAZEAUwFyAXQAlwAtAC4ANwAuAC0ARwAnADQAywDEAHQAbwCAANoAcwGAAG8AcwFZAIAAAwFRAS4BUQFFAS4BWQBzAXQBdQF7AXQBdQEnAHsBJwB1ARwAbwByAXMBbwB0AHIBbwDaAHQAdADaAMsArQCRAFcBRwBoAK0ARwBEAGgAJwBHAHsBNwBmADoAYgGXAGEBYgFTAZcAUwFOAJcARABHADoAWQB0AXsBlQEcAJcBmQGwAV8BkwG3AawBkwGXAbcBiwGqAY4BrAHAAaoBtwHAAawBGALPAdEC1gHPAewB6wHpAXMB6wFyAc4C3QHIAeEC3QHhAvABzwHdAewB3QHwAewB4QIfAvAB1gHsAQMC7AEEAgMC8wH4AToC+AH7AToC+wHpAVEC4AHzATMC8wE6AjMC+wE8AjoC6QHrAVEC7AHwAQQC4wLWAQMCPAL7AVEC4wIjAusB8AEfAgQCUQLrASMCAwIEAisCBAIfAkYCHwJJAkYCBAJGAlICKwIEAmECSQJwAkYCOgI8AmgCPAJ3AmgCUgJGAnACWgIzAmgCWgJoAmcCPAJRAncCUQJ+AncCYgJ+AlECWgJnAnMCYQIEAqACBAKuAqACcwJnAqQCBAJSAq4CZwJoApoCYgLAAn4CYQKgAsACUgKXAq4CUgJwApcCcAKYApcCdwJ+AskCZwKaAqQCaAJ3ApoCdwKbApoCdwLJApsCmgLUAqQCmgKbAtQCrgK1AqAClwKYAq4CoAK/AsACoAK1Ar8CmALUAq4CtQLCAr8CrgLDAsICrgLUAscCrgLHAsMCyALHAtQC1AKbAsgCyQLIApsCtQKuAsICpALUApgCcAJzApgCcwKkApgCSQJaAnAC4QIzAh8CyAGqAcABYgJhAsACAwIrAuMCmQFfAV0BZAHOAnIBiwGTAawBiwGsAaoBmQGOAbABjgEYArABXwGwAdECXwHRAmEBXwFhAZcA/wLzAeAB/wLnAvMB5wL4AfMB5wL7AfgB5wLtAvsB1gHOAvQCzwHWAfQCOgJoAjMC4wLOAtYBzwH0AtECjgGqARgCsAEYAtECZAH0As4CzgLjAusB4wJiAiMC+wFzAekB7QJzAfsB4wIrAmICYgIrAmECdAFzAe0CtwH6AsABdAHnAv8CdQH/AgIDAgOXAXUBlwEcAHUBGwAcAJUBcgHrAXMBIwJiAlECfgLAAskCcwJwAloCMwJaAkkCMwJJAh8C4AEzAuECwAHhAsgB4QLAAeAB+gLgAcAB/wL6AgIDdAH/AnUB3QEYAqoBYQHRAvQCYQH0AmIBYgH0AmQB3QHPARgC3QGqAcgB/wLgAfoC7QLnAnQB+gK3AQIDAgO3AZcB"],"Studio_warm-up_jacket":["DAAsAAIAAQBrAgkAEgARABMAfwIYABYAOgAaABYAQAAYAB8AHwAJBEAAQwBAAAkEAQAJAHkAEgATAEMAawIqAAkAAQACAGsCAgAsAHUCfAIMBCwALAAMAHwCLgAwAA8ADwAwADIAAgA1ADQAAQB5ADUAAgA0ADAAEQACADAAAQA1AAIADAACABEANAA1ADIAMgAwADQAEgB8AgwAEgAMABEAEQAwADgAEwARADgAEwA4AEMAOwA8AC4AOwA+ADwAPAAwAC4AMABAAEMAQwA4ADAAPABAADAAPAA+AEAAFgBFADoAGABGABYARgBFABYAQAA+ABgAPgA7ABgAGAA7AEYACQBNAEgASABNAE4ASABOAE8ATwBOAFIATgBpAFIAVgBXAGMAYwBXAFIAOgBaABoAXwBgAFsAVgCgAGYAVgBjAKAAXwCAAGAAgABmAGAAYwBpAKAAaQBtAKAAaQBOAG0AcgBwAHEATwBXAHcASABPAHcASAB3AHgAeAB5AEgAeQAJAEgAVwBPAFIAdABXAHIAdwBXAHQAUgBpAGMAcgCEAHAAcgBXAIQAWgCIAFsAWgBbAGUCcQCFAH8AWwCAAF8AZgCAAIQAZgCEAFYAVwBWAIQAcQBwAIUAcACEAIUAgACFAIQAOgCIAFoAiQCFAIAAWwCJAIAAWwCIAIkAiACLAIkAhQCJAH8AfwCJAIsALAJNACoAkgCdAJwAlACdAJIATQCcAJ8AWgBlAhoApQAUAqAAkgCpAKoAkgCqAJQAlACqAKsAJAKuAK8AlwAnAsQAswD9ALUAtQC2ALcAtwC2ALwA6gCrAL0AqwC8AL0AwgDEAMwAwgDMAA0CxADyAMsAxAAnAvIAywDMAMQAywDOAMwA0ADRANIA1ADVAN8A1ADfANkAJwLtAO4A7gDtAPEA7gDxAPIA8wD0APUA7QAbAfgA7QD4APEA9QBIAvoAswD7AP0A+wD8AP0AtQD9ALYAvAC2AL0AvQAMAeoA6gAMAQ0BFAFIAhMBSAIUAR4BSAIeARcBSAIXAfoA/AAYARkB/AAZAf0A/QAZAbYAtgAZAb0AGwEdAfgA+AAdARABEAEdARMBEwEdARQBvQAjAQwBKAEEASkBBQHMACsBzAALATgBLgELAS8BMAEvATEBKgEFATQBBQErATQBOAELAS4BMAEuAS8B4wADAVYB4wBWATYBLgEwATgBPAHmADoBPAE6AUUBrwBWAQMBNAErAT8BKwHMAEEBzAA4AUEB5AA2AUMBMAFFATgBPAFFATABYAFfAa8AXwFWAa8AKgE0AUkBSQE0AT8BKwFBAVMBKwFTAT8BNgFNAUMBRQFnATgBQQE4AWcBQQFnAWYBNgFaAU0BNgFWAVoBRQE6AWoBXwGdAVYBYAFJAV8BPwFTAXkBQQFlAVMBQQFmAWUBagFzAUUBRQFzAWcBWgFWAWsBSQFsAV8BZgFnAXIBZgFyAZUBcwFyAWcBdAEYAjoBWgFrAXYBdgFrARoCUwGSAXkBUwFlAZIBagFyAXMB3AF+AX8BgAEFAs4ByQGWAcAByQF/AZYB3AGQAX4BlAGVAZYBlgGVAa0BrQGVAXIBmwEaApwBnQFsAZ8BoAGSAX4BlAF+AZIBfgGUAZYBBQIYAqkBqQEYAqoB1gGqAZsBhgGbAYcBjQGfAY8BlgF/AX4BrQGAAcABrQEFAoABqgHWAakBmwGGAdYBrwF+AZABtwG4AbkBugGNAf8BBQKpAc4B1gGGAeIBhwHEAYYBxAHiAYYBhwGdAcQBrwGQAY8BkAHHAY8BkAHcAccBfwHJAdwBgAHNAcABgAHOAc0BqQHQAc4BjwHHAf8ByQHUAdwByQHAAdQBwAHNAdQBzgHQAc0BqQHWAdAB3AHUAegB1AHeAegB1AHNAd4B0AHeAc0B3AHoAeYB3gH3AfUB3gH1AegB9wHQAe4B0AHWAe4B1gHiAe4BjwH/AY0B3AHyAccB3AHmAfIB6AHyAeYB4gHEAbgB7gHiAbgBuAHEAfABxwHyAf8B9QGzAegB9wHuAfwBugHwAdgBsQG2AegB6AGzAbEB9QH3AbMB/AEAAvcBAAL8Ab0B/AHuAb0B7gG4Ab0B8AG6AbkBuAG3Ab0B/wHyAQIC6AG2AQIC6AECAvIB5AA6AeYA5ABDAToBQwF0AToBQwFNAXQBTQFaAXQBWgF2AXQBGAIFAq0B0AH3Ad4BAAKzAfcB6gAbAe0A6gANARsBJwLqAO0ABQEqAQQBBAEqASkBKgFJASkBeQFsAT8BPwFsAUkBnQGNAcQBjQHYAcQB2AHwAcQBuQG4AfABAwHjAAoCAwEKAq8ABQENAswAEwIUAukA5gDpABYC5ADmABYCcgFqAa0BagEYAq0BGgKqARgCnQGfAY0BoAGPAZ8BoAGvAY8BoAF+Aa8BGwL7ALMA+wAYAfwACgIfAiACTgCfAG0AIgI1ApIATgBNAJ8AKgBNAAkAeQGgAZ8BeQGSAaABZQFmAZIBagE6ARgCawGcARoCmAAmApcA6gAnAiYC7gDyACcC8wDQAPQAJgInApcAmACXAJ0AjwCcACwCGQEjAb0AzADhAAsBBAENAgUBBAEMAg0CKAEMAgQBdAEaAhgCdAF2ARoCawGdAZwBawFWAZ0BXwFsAZ0BeQGfAWwBkgFmAZQBZgGVAZQBhwGcAZ0BmwGcAYcBqgEaApsBlgGtAcABlwAgAp0AIgKSAJwAwgANAgwCzgDhAMwAMQFgAC4CEwIxAS4CEwIuAhQC6QAUAqUAFgLpAKUAnACPACICNQKzAJIAswCpAJIAOgLZAN8A1ADZANEA2QDdANEANwI5AjoCOQLOADoC3wA3AjoC3QBBAtIAOgLdANkA3QA6AkECOgJMAkEC9ADQAD4C0ADSAD4CQAJBAkICQgJBAkwC9AA+AhMB9AATAUcC9ABHAvUA9QBHAkgCSgJAAkIC0gBBAkAC0gBAAj4CQAJKAj4CSgJcAhMBPgJKAhMBSAJHAhMBQgJMAl0CzgA5AuEAUAI6As4AywBQAs4AUwJWAl0CUwLLAFYCVgLLAPIA8gDxAFYC8QD4AFkCWQL4ABABWQJcAvEAVgLxAFwCEwFZAhABXAJZAhMBXQJcAkoCSgJCAl0CXQJWAlwCOgJQAlMCOgJTAkwCrwCuACgBGwKzADUCtQCpALMAtQC3AKkAtwCqAKkAtwC8AKoAvACrAKoAxADCAJcAwgCuAJcAwgAMAq4AKAGuAAwCKAEpAa8AKQFgAa8AKQFJAWABjQG6AdgB6gAmAqsAJgKUAKsAmACUACYCmACdAJQAnQAfAp8AnQAgAh8CCgIgAiQCJAIgApcACgIkAq8AJAKXAK4A4wA2AeQAMQE8ATABywBTAlACXQJMAlMC0QDdANIACgLjAB8C4wDkAB8C5AAWAh8CnwAfAhYCLAKcAE0AnQCfAJwAFgJtAJ8AFgKlAG0ApQCgAG0A5gA8AekAPAETAukAFAJgAqAAFAIuAmACoABgAmYAPAExARMCLgJgAGACZgBgAmAALwHhADEBMQHhAGAAYABiAlsAWwBiAjkCOQI3AlsAWwA3AmUCGgBlAtUACwHhAC8B4QBiAmAA4QA5AmIC3wBlAjcC1QBlAt8AKgBrAmoCKgBqAiwC/wMBBHACkQJyAncCagJrAnUCLAAMBHUCcAJ3AngCcAJ4Av8DdwJyAngCdQJ6AgYEegJ1AgwEEgBDAAoEfwISBBgAfwIWAIECFgAaAIECQwD5AwoEhgJ3ApcCdwJwApcCAQSKAosCjgKRAtICjgLSAhsCkQKZApMCkQKTAtYClgKYApkClgKZApcCoALCAsMCnQLzA6QCnQKkAqACoAKkAsICpAKmAsICwgKmAqMC8wPeAqQC3gKpAqYCpALeAqYCqwKsAtAA1ACtAtUA1ACxAq0CrQKxArQCrQK0AhUEqQLeArYCqQK2AjwEHgP7A74ClwLAApYCwgLEAsMCwwLEAo0CxgLIAsICwgLIAsQC5QLzAPUAwALLApgCwALEAssC9QD6ANAC9QDQAuUCkQLWAtICmQKYApMCkwKYAuwClgLAApgC/gLcAtoC2gLcAt4C3gLfArYC7gKYAssCyALxAsQCNgQmBPUCJgTlAvUC5QLQAvUC+gAXAfcC+gD3AtAC0gLWAugC+ALoAtYC7AL6AvgC1gLsAvgCxALxAu4C8QLIAvMCyAI2BPMC8wL0AvEC9ALzAjYE9QL0AjYE7gL6ApgCmAL6AuwC3AICA94CugISA/wC/AIhA4oCAAP+AiID3AIIAwID3gIdA98C3wIdAw0D/AISAyEDHQMTAw0DDQMTAw8DCAMYAwID3gICAx0DEgO6Ah4DigIhAz8DPwMiA4oCCAMAAyMDCAMjAxgDAgMYAyQDNAMzAxIDEgMnAyEDEgMeAzQDEwMpAyoDHgMPAywDDwMqAywDEwMqAw8DAgNXA0UDAgNFAx0DEwMdAykDKQMdA0UDNAM5AzMDMwM7AycDIwMiAz8DGANCAyQDQgNDAyQDJANXAwIDKQNFAzUDKgMpAzUDNQNIA0kDNQNJAyoDKgNJAywDSQNTAywDLANTAzkDMwNMAzsDJwM/AyEDIwM/A00DQwNXAyQDVwNPA0UDRQNPA1EDRQNRAzUDOwNUAycDQgMYA1UDQwNCA1cDNQNRA0gDSANRA1oDWwNcA2YDYQNkA60DdgN1A2cDbAOiA4QDWwOEA6IDWwOiA1wDcQN1A3YDAwRaA3wDZANhA+gDkwNxA1MDdgNnA48DTQNsA4QDhANbA3gDkQN4A1sDWwNmA5EDqQNsA00DXAO4A2YDuAOtA2YDZANmA60DcQOTA5wDZwN1A70DZwO9A58DbAOpA6ADbAOgA6IDrQOuA2EDnAOxA3EDcQOxA3UDsQOmA3UDpgO9A3UDugOcA64DsQOyA6YDpgOyA70DoAPAA6IDwAO3A6IDogO3A7gDogO4A1wDrQO4A8QDxAO6A60DrQO6A64DqQO9A9oDxAPFA7oDsQPWA7IDqQPbA6ADoAPfA8ADwAPDA7cDtwPDA7gDuAPDA8QDxQPWA7EDsgPaA70D3gPbA6kDwAPfA8MDxAPDA+UD1gPXA7IDsgPXA9oDoAPbA98DxAPlA5cDxAOXA8UD1gPjA9cD4QPWA5cD4QPjA9YD3QPaA9cD3QPXA+MD3gPaA+QD5QPDA98D5gM0Ax4DHgMsA+YDLAM5A+YD5gM5AzQDOQNTAzMDUwNMAzMD6ANhA1MDYQOTA1MDYQOcA5MDYQOuA5wDugOxA5wDugPFA7EDxQOXA9YDywLEAu4CwAKNAsQCjQKgAsMCiwKdAqAC/gIAAwgD/gIIA9wCAAMiAyMDTQNVAyMDIwNVAxgDZwOfA48DnwNNA48DnwOpA00DnwO9A6kD2gPdA+QD7AMMBLoC/AKKAuwD8gPaAvMD9gP6A/kD+QP6A74CugIMBPsDAwR4A5EDAwSRA2YDUwNxA0wDcAIBBIsCjQKLAqACGwLSAvsA+wDSAhgB0gLoAhgBAQTsA4oCdwKGApECawICAHUCVAOPAycDJwOPAz8DQgNVA4QDhANXA0IDVwMDBE8DTwMDBFEDUQMDBHwDWgNRA3wDSANaA0kDTANUAzsDjQLAApcCwgKjAgQEBATGAsIC8wAeBNAAjwAGBHICeAJyAgYEjwAsAgYEkwLsAtYCugL8AuwD2gLeAvMD/gLaAvID/gLyA4sC6ANTA0kDWgPoA0kDdgNUA0wDTQOEA1UDhAN4A1cDeAMDBFcDVAN2A48DcQN2A0wDZAPoA1oDZANaAwMEZgNkAwMEBgR6AngC/wN4AnoCiwLyA50C8wOdAvID9QP2Ax8A9gMJBB8A+QO+AgoE9gP5AwkEvgINBAoEvgL7Aw0E+wMMBA0EcgKOAjUCjwByAiICcgI1AiIC1ADRALECFQSpAhIEFQQSBK0CtAIYBBUE0AL3AvUCqwIbBKwC0AAeBKsCqwIeBBsEGwQYBB0EGwQdBKwC8wDlAh4EHwQYBBsEGwQeBCEEGwQhBB8EIQQiBB8EIgQhBCUEJQQhBCYEHgTlAiYEHgQmBCEEFQQnBKkCPAQSBKkCpgKpAicEGAQfBCsEHwQiBCsEJwQrBKMCpgInBKMCBASjAjAExgIEBDAEMATIAsYCyAIwBDYEKwQiBKMCMASjAiIEMAQiBCUEMAQlBDUEMAQ1BDYENQQlBDYENgQlBCYEigL+AosCGwI1Ao4CkQKOAnIChgKXApkChgKZApECiwKNAnACigIiA/4CjwNNAz8D2gPeA6kDcAKNApcCDAT/A3oC/wPsAwEEDATsA/8DEgMzAycDDQMPA/UD9QMPA/YDGAQrBBUEFQQrBCcEtAIdBBgEsQKsAh0EsQIdBLQCrAKxAtEA0ACsAtEAagIGBCwCdQIGBGoC+wMeA7oCDQQMBHwCCgQNBHwCEgAKBHwC+gMPAx4DHgO+AvoDQwAJBPkD9gMPA/oDDQP1A98C9QM8BN8C9QMfADwEHwASBDwEGAASBB8AfwKBAhIEGgDVAIECtgLfAjwErQISBIECrQKBAtUA","DAB1AgIAAgB1AncAfAIuAEAAgQIYAEUAiAAaAEUA9QP2A0AAAgB3ADUAdQJqAncAfAIMBHUCdQIMAHwCDwAuADUADAACAC4ANQAuAAIAfAIMAC4ARgBAAC4AGABGAEUAQABGABgAdwBNAFIAYwCEAFIAgABgAFsAgABgAmAAUgCEAHcAdwCEAHIAUgBtAGMAcgCEAH8AiABbAN8AYAKAAIQAYAKEAGMAfwCEAIAAWwCIAIAAiAB/AIAAnABNAGoCTQCcABYCiADfABoAnAC3AJgAmAC3ALwAlwDqAMIANQIZAbcAtwAZAbwA6gC8AAwBwgDuAM4AzgAJAcIACQEMAsIA0QAaAN8ANQL7ABkBvAAZAQwBFAFIAksCSAIUARcBSAIXAfUASwIdARQBLgEJAeEALgHhADEBCgJWATYBNAErAXkBKwEJAWUBCQEuAWUBYAFWAQoCbAE0AXkBKwFlAXkBNgFaAToBPAFnAS4BZQEuAWcBNgFWAVoBPAE6ARkCYAGdAVYBGQJnATwBWgFWAWsBdAEZAjoBZQGSAXkB3AGSAckByQFnAc0BjQFsAY8B1gGpAcQBZwHJAZIBbAGSAdwBuQGNAf8BGQKpAdABbAHcAY8BGQLQAc0ByQHNAdwBqQHWAdAB3AHNAegBzQH8AegB0AHWAfwB3AHyAY8B6AHyAdwB1gHEAfAB/AHWAfABjwH/AY0BjwHyAf8B6AH8AbEB/AHwAb0B8AG5Ab0B/wHyAQIC6AGxAQIC6AECAvIBOgFaAXQBWgFrAXQB0AH8Ac0BvQGxAfwB6gAbAe4A6gAMARsBKwE0ASkBNAFsASkBnQGNAcQBjQHwAcQBKwEMAgkBOgGlABYCNgE6ARYCawGpARkCnQFsAY0BCgIWApgAUgAWAm0AUgBNABYCagJNAHcAeQGSAWwBmADqAJcA9QDQAD4C6gDuAMIAKQEMAisBdAFrARkCawFWAZ0BYAFsAZ0BZQFnAZIBxAFrAZ0BqQFrAcQBZwEZAs0BzgDhAAkBMQFgAGACpQAxAWACnAAGBDUCNQK3AJwA3wDdANEA3wDhADoC4QDOADoCOgLdAN8AOgJKAt0APgJLAkgCPgJIAvUA0ADdAEoC0ABKAj4CPgJKAksCSwLOAO4A7gAbAUsCSwIbAR0BOgLOAEsCOgJLAkoCwgAKApcAwgAMAgoCKQEKAgwCKQFgAQoCKQFsAWABjQG5AfAB6gCYALwACgKYAJcAMQE8AS4B0QDdANAACgI2ARYCmAAWApwAFgKlAG0ApQBjAG0AOgE8AaUApQBgAmMAPAExAaUAMQHhAGAAYADhAFsA4QDfAFsAkQIGBIYCBgR3AoYCdQJ3AgYEdwJ1AgwEfAJAAAoEQAAYABIEgQISBBgARQAaAIEChgJ3ApkCkQLoAjUCkQKZAtYCpgLGAsMC8gPeAqYC3gK2AqYC0QCBAhoA0QC0AoECgQK0AhUEHgMMBPoDxgLEAsMCxgI1BMQCwwLuApkCwwLEAu4CkQLWAugCAAPcAvID8gPcAt4CNQT0AsQCNQQmBPcCJgTQAvcC9QAXAfcC9QD3AtAC1gL6AugCxAL0Au4C9wL0AjUE7gL6ApkCmQL6AtYC/AInA4sC3gIdA7YC/AISAycDtgIdAw8D3gLcAh0DiwInA48DjwMAA4sC3AIAA0IDEgMeAzQDHgMPAywDDwM1AywDHQM1Aw8D3AJXA0UD3AJFAx0DNANMAycDQgMAA48DQgNXA9wCHQNFAzUDNQNaAywDRQNXAzUDNQNXA1oDeAO3AwMEoAO3A0IDeANCA7cDrgNhA1oDkwN1AywDdQO9A48DjwOgA0IDtwOuAwMEkwOxA3UDsQO9A3UDrgO3A8QDoAO9A9oDoAPDA7cDxAPWA64DoAPfA8MDtwPDA8QDsQPaA70D5APfA6ADxAPDA98D1gPXA7EDsQPXA9oDxAPfA5cDxAOXA9YD1gPjA9cD4QPWA5cD4QPjA9YD4wPaA9cDHgMsAzQDLANMAzQDWgNhAywDYQOTAywDYQOuA5MDrgOxA5MDrgPWA7EDiwLyA6YCvQOgA48D2gPjA+QD/AIMBBID9gP6AwoELAN1A0wDwwKLAqYCNQLoAvsA+wDoAhkBTAOPAycDVwMDBFoD9QAhBNAAAAPyA4sCQgN4A1cDeAMDBFcDTAN1A48DrgNaAwME+gMMBAoEBgSRAjUCFQS2AhIEFQQSBIEC0AAhBKwCIQS0AqwC9QDQAiEEIgS0AiEEIgQhBDUENQQhBCYEIQTQAiYE9QMSBLYCpgK2AhUEFQQiBMYCpgIVBMYCNQTGAiIEhgKZApECiwLDAncC2gPkA6ADdwLDApkCdwL8AosCDAT8AncCEgM0AycDtgIPA/UD9QMPA/YDtAIiBBUErAK0AtEA0ACsAtEAagIGBJwAdQIGBGoCDAQeAxIDCgQMBHwC+gMPAx4DQAD2AwoE9gMPA/oDQAASBPUD"]},{Right_eye:["AQADAAQAIAAiAHYAIgALAHYACwAkAHYAJAAlAHwAJQARAHwALwAYAHoAMwAdAAUAHQAgAAUANAAiACAAIgAjAAsAIwAkAAsAJQAmABEAJgAnABIAJgASABEAJwAoACkAJwApABIAKAAqABQAKAAUACkAKgAsABUAKgAVABQALAAvABUALwAyABgAMgAzABgAHQA0ACAARQAkADUAOwBBADwAQgBBADsAQgA1AEEARQA1AEIASABFAEQASABLAEUASgBLAEgASgBPAEsAUABPAEoAUABSAE8AUwBWAFIAVwBWAFMAWgA4AFYAWgBWAFcAXAA4AFoAXABfADgAYABfAFwAYABjAF8AYgBjAGAAYgBnAGMAZgBnAGIAaQBsAGcAbQBsAGkAbQBwAGwAPABwAG0ARABFAEIAUwBSAFAAaQBnAGYAOwA8AG0AdQB2AAEAfAB+AAEAdQABAAQAfgADAAEAegAEAAMAKQAVAAMAGAAFAAQABQAgAHUAIAB2AHUAEgApAH4AFQB6AAMAegAYAAQAfAABAHYAEgB+AHwAKQADAH4ABQB1AAQAJAB8AHYAEQASAHwAFAAVACkAFQAvAHoAGAAzAAUAPAAiADQAPABBACIAQQAjACIAQQA1ACMANQAkACMARQAlACQARQBLACUASwAmACUASwBPACYATwAnACYATwBSACcAUgAoACcAUgBWACgAVgAqACgAVgA4ACwAVgAsACoAOABfAC8AOAAvACwAXwBjADIAXwAyAC8AYwBnADMAYwAzADIAZwBsAB0AZwAdADMAbABwADQAbAA0AB0AcAA8ADQAgQA7AIAAgQBCADsAgwBCAIEAhQBEAEIAhQBCAIMAhwBIAEQAhwBEAIUAiQBKAEgAiQBIAIcAiwBQAEoAiwBKAIkAjQBTAFAAjQBQAIsAjwBXAFMAjwBTAI0AkQBaAFcAkQBXAI8AkwBcAFoAkwBaAJEAlQBgAFwAlQBcAJMAlwBiAGAAlwBgAJUAmQBmAGIAmQBiAJcAmQBpAGYAmwBpAJkAmwBtAGkAnQBtAJsAOwBtAJ0AgAA7AJ0AsQCBAIAAsQCAALAAsQCDAIEAswCFAIMAswCDALEAswCHAIUAtQCJAIcAtQCHALMAtQCLAIkAtwCNAIsAtwCLALUAtwCPAI0AuQCRAI8AuQCPALcAuQCTAJEAugCVAJMAugCTALkAvACXAJUAvACVALoAvACZAJcAvQCbAJkAvQCZALwAsACdAJsAsACbAL0AsACAAJ0AvwCxALAAwACxAL8AwACzALEAwQCzAMAAwQC1ALMAwgC1AMEAwgC3ALUAwwC3AMIAwwC5ALcAugC5AMMAxwC8ALoAxwC9ALwAxwCwAL0AvwCwAMcAyAC/AMcAyADAAL8AyADBAMAAyADCAMEAyADDAMIAxwC6AMMAxwDDAMgA","JAAlAAEAFwBgAHoAYAAdAHoAHQA0AAgARAAkAEIAjwAqAFAAWgAqAI8AmwA0AGcAPAA0AJsAKQAVAHoAHQAIAAEAKQB6AAEAHQABAHoACAAkAAEAJQApAAEAKgAVACkAFwB6ABUAPAAIADQAPABCAAgAQgAkAAgARAAlACQARABLACUASwApACUASwBQACkAUAAqACkAKgBaABUAWgBgABcAWgAXABUAYABnAB0AZwA0AB0AgQBCADwAhQBCAIEAhQBEAEIAhQBLAEQAiwBLAIUAiwBQAEsAjwBQAIsAkwBaAI8AlwBgAFoAlwBaAJMAmwBnAGAAmwBgAJcAsAA8AJsAgQA8ALAAugCXAJMAsACFAIEAwACFALAAtQCLAIUAtQCFAMAAtwCPAIsAtwCLALUAtwCTAI8AugCTALcAugCbAJcAyAC1AMAAyAC3ALUAyACbALoAyACwAJsAyADAALAAyAC6ALcA"],Left_eye:["AAATAAMAFQAFAAMAFgAIAAkAHAALAAkACwAhABAAFgAYAAgAGAAcAAgAMAAdABwAHgAhAB0AIQAjABAAKwAsABUALAAtABUALQAuABYALQAWABUALgAYABYAGAAvABwALwAwABwAMAAeAB0AHgAxACEAMQAyACMAMQAjACEAMgA1ACMANQAkACMANQA2ACYANQAmACQANgAoACYAKAA4AH8AOAA6ACsAOAArAH8AOgAsACsAPQAyAGAAPQA1ADIAZgA1AD0ARgBBAEAASQBKAEYASQBGAEUATQBOAEoATQBKAEkAUQBOAE0AUQBUAE4AVQBUAFEAWQBaAFQAWQBUAFUAXQBaAFkAXQBgAFoAYQA9AGAAYwA9AGEAZQBmAD0AZQA9AGMAZQBpAGYAagBtAGkAcgB1AHAAQABBAHUAQAB1AHIARQBGAEAAYQBgAF0AagBpAGUAegBtAGoAegBwAG0AcgBwAHoACQALAAAACwAQAAAACQAAAAUAEAATAAAABQAAAAMACAAcAAkAHAAdAAsAHQAhAAsAIwAkABMAJgAoABMAKAB/ABMAfwArAAMAKwAVAAMAFQAWAAUAJAAmABMAEwB/AAMAFgAJAAUAIwATABAAQQAtACwAQQBGAC0ARgAuAC0ARgBKAC4ASgAYAC4ASgBOABgATgAvABgATgBUAC8AVAAwAC8AVABaADAAWgAeADAAWgBgADEAWgAxAB4AYAAyADEAZgA2ADUAZgBpADYAaQAoADYAaQBtACgAbQA4ACgAbQBwADgAcAA6ADgAcAB1ADoAdQAsADoAdQBBACwAgwBFAEAAgwBAAIIAhQBJAEUAhQBFAIMAhwBNAEkAhwBJAIUAiQBRAE0AiQBNAIcAiwBVAFEAiwBRAIkAjQBZAFUAjQBVAIsAjwBdAFkAjwBZAI0AkQBdAI8AkQBhAF0AkwBhAJEAkwBjAGEAlQBjAJMAlQBlAGMAlwBlAJUAmQBqAGUAmQBlAJcAmwBqAJkAmwB6AGoAnQB6AJsAnQByAHoAnwByAJ0AggBAAHIAggByAJ8AsQCDAIIAsQCCALIAsQCFAIMAtACHAIUAtACFALEAtACJAIcAtgCLAIkAtgCJALQAtgCNAIsAuACPAI0AuACNALYAuACRAI8AuQCTAJEAuQCRALgAuQCVAJMAuwCVALkAuwCXAJUAuwCZAJcAvQCZALsAvQCbAJkAvQCdAJsAvgCdAL0AvgCfAJ0AsgCfAL4AsgCCAJ8AvwCxALIAwACxAL8AwAC0ALEAwQC0AMAAwQC2ALQAwgC2AMEAwgC4ALYAwwC4AMIAwwC5ALgAxAC5AMMAxAC7ALkAxQC7AMQAxQC9ALsAvgC9AMUAvwCyAL4AxwDAAL8AxwDBAMAAxwDCAMEAxwDDAMIAxwDEAMMAxwDFAMQAxwC+AMUAxwC/AL4A","CQATAH4AFQAJAH4AFQAXAAkACQAhABMARgAXABUAFwAvAAkALwAdAAkAZgA5ACQAcAAVADkAYQAhAGAAYQAkACEAZgAkAGEAnQBwAGoAdQBwAJ0AHQAhAAkAIQAkABMAJAA5ABMAOQB+ABMAOQAVAH4AdQBGABUARgBNABcATQAvABcATQBRAC8AUQAdAC8AUQBaAB0AWgAhAB0AWgBgACEAZgBqADkAagBwADkAdQAVAHAAgwBGAHUAhwBGAIMAhwBNAEYAhwBRAE0AjQBRAIcAjQBaAFEAuABgAFoAuABaAI0AuABhAGAAlQBhALgAlQBmAGEAmQBmAJUAmQBqAGYAnQBqAJkAgwB1AJ0AugCVALgAugCZAJUAvACZALoAvACdAJkAsgCdALwAsgCDAJ0AxwCDALIAxwCHAIMAtACHAMcAtACNAIcAuACNALQAxwC4ALQAxwC6ALgAxwC8ALoAxwCyALwA"],Individual_brow_hairs:["AAABAAIAAwAEAAUAFgAXABgAGQAaABsAHAAdAB4AHwAgACEALgAvADAAOQA6ADsAQgBDAEQARwBIAEkASgBLAEwATQBOAE8AUABRAFIAVwBYAFkAXgBfAGEAYwBkAGUAagBrAGwAeQB6AHsAgwCEAIUAhgCHAIgAjQCOAI8AlACVAJYAlwCYAJkApAClAKYAqQCoAKoAtQC2ALcAxADFAMYA0QDSANMA1gDXANgA2wDcAN4A4ADhAOIA4wDkAOUA8ADxAPIA9QD2APcA9gD4APcA+gD7APwABQEGAQcBDgEPARABGQEaARsBHQEeAR8BIAEhASIBKAEpASoBMAExATIBMwE0ATUBRgFHAUgBSwFMAU0BUAFPAVIBVAFVAVYBVgFVAVcBWAFZAVoBYQFiAWMBYgFkAWMBYwFkAWUBZgFnAWgBbQFuAW8BbwFuAXABcQFyAXMBeQF6AXwBfgF/AYABgAF/AYEBjgGPAZABkQGSAZMBlAGVAZYBlwGYAZkBmAGaAZkBpAGlAacBqwGqAa0BtwG4AbkBvgG/AcABwAG/AcEBxgHHAcgByAHHAckBxwHKAckBywHMAc0BzQHMAc4BzwHQAdEB3gHfAeAB3wHhAeAB4gHjAeQB5QHmAecB6QHqAesB6wHqAewB7QHuAe8B8AHxAfIB9QH2AfcB+AH5AfoB+gH5AfsB/AH9Af4B/QH/Af4BBAIFAgYCBwIIAgkCEgITAhQCGQIaAhsCHQIeAh8CIQIiAiMCIwIiAiQCKQIqAisCLAItAi4CLgItAi8CNAI1AjYCNQI3AjYCRQJGAkcCRwJGAkgCSQJKAksCSwJKAkwCTQJOAk8CTwJOAlACVwJYAlkCWAJaAlkCWQJaAlsCXAJdAl4CXQJfAl4CbQJuAm8CbgJwAm8CcgJzAnQCcwJ1AnQCdwJ4AnkCeQJ4AnoCgQKDAoICiAKJAooCiQKLAooCkAKRApIClwKYApkCmgKbApwCmwKdApwCngKfAqACnwKhAqACogKjAqQCqQKqAqsCqwKqAqwCrQKuAq8CtgK3ArgCvQK+Ar8CwALBAsICwgLBAsMCzALNAs4C0ALRAtIC0wLUAtUC5QLmAucC8ALxAvIC8QLzAvIC8gLzAvQC+QL6AvwC/gL/AgADAAP/AgEDAgMDAwQDBwMIAwoDEAMRAxIDEgMRAxMDFAMVAxYDFwMYAxkDLgMvAzADLwMxAzADPwNAA0EDRANFA0YDRgNFA0cDSANJA0oDUQNSA1MDXANdA14DYANhA2IDZQNmA2cDagNrA2wDbwNwA3EDcANyA3EDdAN1A3YDdQN3A3YDfQN+A38DfwN+A4ADgQOCA4MDhAOFA4YDiQOKA4sDlgOXA5gDnQOeA58DsgOzA7QDuwO8A70DxAPDA8UD0APRA9ID0QPTA9ID1APVA9YD1QPXA9YD1gPXA9gD2QPaA9sD5APlA+YD5wPoA+kD7gPvA/AD8APvA/ED7wPyA/ED/wMABAEEAgQDBAQEBQQGBAcECAQJBAoEDQQOBA8EEAQRBBIEEgQRBBMEFgQXBBgEGAQXBBkEIgQjBCQEJwQoBCkEOAQ5BDoEOgQ5BDsEPAQ9BD8ESQRKBEsEUARRBFIEVQRWBFcEXgRdBGAEZgRnBGgEaQRqBGsEbARtBG4EfwSABIEEkASPBJEEjwSSBJEEmwScBJ0EnQScBJ4EnwSgBKEEpgSnBKgErQSuBK8EtAS1BLYEtwS4BLkEvgS/BMAEyQTKBMsE1ATVBNYE5wToBOkE+gT7BPwE/QT+BP8EAAUBBQIFEwUUBRUFGgUbBRwFLQUuBS8FMAUxBTIFNwU4BTkFOgU7BTwFQQVCBUMFYAVhBWIFYwVkBWUFZgVnBWgFbQVuBW8FcAVxBXIFdwV4BXkFegV7BXwFfgWBBX8FlQWYBZcFnAWbBZ0FngWhBaAFrwWwBbEFvAW9Bb4FvgW9Bb8FwQXCBcMFxAXFBcYFxgXFBccFzQXPBc4F0AXRBdIF0gXRBdMF2QXaBdsF7AXvBe4F9QX2BfcF+AX5BfoF/AX/Bf0FAwYFBgQGDAYLBg0GFQYYBhYGJwYpBigGMgYzBjQGMwY1BjQGPgY/BkAGPwZBBkAGRgZHBkgGSgZLBkwGTQZOBk8GUAZRBlIGUwZUBlUGWAZZBloGXAZeBl0GYQZkBmMGZgZnBmgGZwZpBmgGbgZvBnAGcAZvBnEGbwZyBnEGdQZ2BncGeAZ5BnoGfAZ/Bn4GgQaCBoMGgwaCBoQGggaGBoQGiAaJBooGigaJBosGiQaMBosGjQaOBo8GjwaOBpAGkQaSBpMGlAaVBpYGlwaaBpkGngadBp8GnQagBp8GoQaiBqMGowaiBqQGogalBqQGpgapBqgGqwasBq0GrQasBq4Gswa2BrUGtwa4BrkGuga7BrwGvgbBBr8GwwbEBsUG0gbTBtQG4QbiBuMG5QbmBucG6AbpBuoG6QbrBuoG7AbvBu4G8QbyBvMG+gb7BvwG/Ab7Bv0GAwcGBwUHCAcJBwoHFwcYBxkHGAcaBxkHGwccBx0HLgcvBzAHMAcvBzEHMwc0BzUHNgc3BzgHPQc+Bz8HRAdFB0YHRQdHB0YHSQdLB0oHSgdLB0wHTQdOB08HTwdOB1AHWgdbB1wHWwddB1wHXgdfB2AHaQdqB2sHagdsB2sHbQduB28HbwduB3AHmgebB5wHnAebB50HpQeoB6cHqgerB6wHrAerB60HrwewB7EHswe1B7QHwwfGB8QHyAfJB8oHywfMB80HzAfOB80H0gfVB9QH2wfcB90H3QfcB94H5AfmB+UH7QfuB+8H8AfxB/IH+wf8B/0HAAgBCAIIBQgGCAcIDAgNCA4IDQgPCA4IFAgXCBYIGQgcCBsIHgghCCAIMwg0CDUINAg2CDUIOwg+CD0IQAhBCEIISwhMCE0IbghvCHAIbwhxCHAIdgh3CHgIeQh6CHsIegh8CHsIfQiACH8IggiDCIQIhAiDCIUIhwiKCIkIlwiaCJkIsAixCLIIswi0CLUIugi7CLwIvQi+CL8IwgjFCMQIyAjLCMkIzQjQCM8I0wjVCNQI2AjZCNoI3wjgCOEI5AjlCOYI5gjlCOcI5QjoCOcI6QjqCOsI7QjuCO8I7gjwCO8I8QjyCPMI9Aj3CPYI/Qj+CP8IAAkBCQIJBwkICQkJFgkXCRgJJQkmCScJKQkqCSsJMAkzCTIJNQk2CTcJOAk5CToJPwlACUEJRglHCUgJSAlHCUkJSglNCUwJTwlQCVEJWAlZCVoJWQlbCVoJXAldCV4JXgldCV8JXQlgCV8JaQlqCWsJcglzCXQJiQmMCYsJjgmPCZAJkwmWCZUJmAmbCZoJoQmiCaMJqAmpCaoJqgmpCawJrgmvCbAJuQm8CbsJxgnHCcgJ1QnWCdcJ1gnYCdcJ4QnkCeMJ+gn7CfwJAwoECgUKBwoICgkKCAoKCgkKFwoYChkKJAolCiYKJwooCikKLgovCjAKOQo6CjsKVApVClYKVwpaClkKYAphCmIKYwpkCmUKbgpvCnAKcQpyCnMKdAp1CnYKfwqACoEKggqFCoQKlwqYCpkKsgqzCrQK5QrmCucK","HAAdAB4AUABRAFIAYwBkAGUAtQC2ALcADgEPARABHQEeAR8BjgGPAZABkQGSAZMBlAGVAZYBzwHQAdEBBwIIAgkCEgITAhQCvQK+Ar8C5QLmAucCFAMVAxYDlgOXA5gD2QPaA9sD5APlA+YD5wPoA+kDDQQOBA8EJwQoBCkEVQRWBFcEZgRnBGgEbARtBG4EfwSABIEEnwSgBKEErQSuBK8EtAS1BLYEvgS/BMAEyQTKBMsE5wToBOkEEwUUBRUFNwU4BTkF+AX5BfoFSgZLBkwGTQZOBk8GlAaVBpYGswa2BrUGtwa4BrkG0gbTBtQG5QbmBucGAwcGBwUHNgc3BzgHXgdfB2AHyAfJB8oH8AfxB/IHSwhMCE0Idgh3CHgIswi0CLUI8QjyCPMIAAkBCQIJBwkICQkJFgkXCRgJOAk5CToJPwlACUEJoQmiCaMJrgmvCbAJxgnHCcgJ4QnkCeMJJAolCiYKLgovCjAKOQo6CjsKbgpvCnAKsgqzCrQK"],Articulated_lashes:["DAANAA4AFwAYABkAGgAbABwAJAAlACYAJwAqACkAKwAsAC0ANQA2ADcAPwBAAEEAQgBDAEQASQBKAEsATABNAE4ATwBQAFEAVgBXAFgAXgBhAGAAYwBkAGUAegB7AHwAfQB+AH8AgACDAIIAiACGAIkAjACLAI8AlgCXAJgApQCmAKcArgCwAK8AswC1ALQAvwDCAMEAxADFAMcAzwDRANAA8wD0APUA9gD3APgA/wACAQEBBwEIAQkBCgELAQwBDQEOAQ8BEAERARMBFQEYARcBIwElASQBJgEpASgBOwE8AT0BPgE/AUABQQFCAUMBYgFjAWQBiQGKAYsBrAGtAa4BuQG6AbsBwAHBAcIBwwHEAcUB6wHtAewB7gHvAfAB8QHyAfMBAAIBAgICAwIEAgUCFAIVAhYCFwIYAhkCHgIfAiACJQImAicCNAI2AjUCVgJXAlgCWQJaAlsCYwJkAmUCbQJsAm4CdQJ2AncCeQJ7AnwCfQJ+An8CgAKBAoICmAKZApoCogKjAqUCrgKvArECwwLEAsUCzQLOAs8C0ALRAtIC1QLWAtcC5wLoAukC6gLrAuwCAQMCAwQDBgMHAwgDEAMRAxIDEQMTAxIDHgMfAyADPAM9Az4DQQNAA0IDUQNSA1QDZgNnA2kDdAN1A3YDdwN4A3kDfgN/A4ADgQOCA4MDjAONA44DkgOTA5QDkwOVA5QDnwOgA6EDtgO3A7gDxQPGA8cDyAPJA8oD3wPgA+ED4gPjA+QD6QPqA+sD8APxA/ID+gP7A/wD/QP+A/8DAAQBBAIE",""],Hairline_and_crown:["BQA2AAsADwAQABIAFgAuABgAGAAZACYAGwAkAAMALgAZABgAAwBIAB8AHwBIAAUADgAoAA8ADwA3ABAAEgA+ACEACwAoAA4ADwAoADcAEgAQAD4ANgAoAAsAJAAzAAMAAwA5AEgABQBIADYANwA+ABAAPgBFACEAJgAZAGIANwBYAD4APgBaAEUAIQBFABYAFgBFAC4AJgDvADEAMwA5AAMANwAoAFgAMwBHAFEANgBXACgAWABaAD4ASABWADYAVwBlACgAMwBRAFUAMwBVADkANgBWAFcAKABlAFgAWgBwAEUAWABgAFoARQBwAIkARQCJAC4ASAB5AFYAVQBRAGcAOQBVAHkAOQB5AEgAVwBoAGUAWAB1AGAAiQBrAC4AMQDvAGwAZQBuAFgAWABuAHUAWgBgAHAAawBxAC4ALgBxABkAGQBxAGIAVwBWAHoAYgB3ACYAZQBoAG4AdQB8AGAAYAB8AHAAZwCYAFUAVgB5AHoAVwB6AGgAaAB1AG4AfACCAHAAmACDAFUAJgB3AO8AegCHAGgAaACHAHUAcACeAIkAeQCKAHoAdQCTAHwAfACXAIIAVQCDAHkAeQCDAIoAegCkAIcAhwCTAHUAcACCAJ4AigCkAHoAigCjAKQAkwClAHwApQCXAHwAggCXAJ4AYgDHAHcAmACiAIMAgwCjAIoApACTAIcAcQDqAGIAgwC8AKMApQC3AJcAngC4AIkAiQDaAGsAgwCiALwApACwAJMAlwDMAJ4AYgDqAMcApAC1ALAAkwCwAKUAsQBxAGsApACjALUApQDKALcAlwC3AMwAuADaAIkAsADKAKUAngDMALgAawDaALEAugDbAKIAowDJALUAsAC1AMoAtwDlAMwAzADnALgAwwDaALgAsQDtAHEAxwDQAHcAvADJAKMAtwDKAOUAogDbAPYAogD2ALwAvAD3AMkAzADmAOcAuADnAMMAwwDoANoA7QDhAHEA2gDpALEAcQDhAOoA7QAjAeEAyQD+ALUAtQD+AMoAzADlAOYA5wD7AMMA6ADpANoAdwDQADwB9gD3ALwAygAUAeUA5gD7AOcAdwA8Ae8A9gARAfcA5QALAeYA+wDoAMMA9wADAckAyQADAf4A/gAUAcoA5QAUAQsB+wAOAegA6QAJAbEA5gALAfsA6AAcAekACQHtALEA4QAjAeoA/gAlARQBFAEVAQsB9wARAQMBDgEcAegA6QAcAQkB/gADASUBEQEuAQMBFQE+AQsBCwE+AfsAAwEuASUBFAElARUBPgEOAfsACQE6Ae0A6gAtAccALgE2ASUBDgEyARwB7QA6ASMBIwFGAeoANgE3ASUBPgEyAQ4BHAE5AQkBRgEtAeoALQHQAMcAJQE3AVQBJQFUARUBNgFAATcBFQFPAT4BOgFlASMBPgFEATIBMgE5ARwBOQE6AQkBFQFUAU8B0AB2ATwBTwFEAT4BOQFgAToBMgFEATkBQAFRATcBRAFgATkBIwFnAUYBUQFZATcBYAFlAToBIwFlAWcBRgFnAS0BWQFhATcBNwFrAVQBTwFaAUQBRAFpAWABRAFaAWkBNwFhAWsBVAFrAU8BWgFsAWkBaQGAAWABYAGAAWUBZQGAAXsBZQF7AWcBTwFsAVoBZwGBAS0BLQF2AdAAcgF9AYQBcgGEAWEBYQGEAWsBlAF5AU8BdgGmATwBawGUAU8BTwF5AWwBaQFsAYABZwF7AYEBfQGDAYQBhAGGAWsBgwGJAYQBgAGYAXsBLQGBAXYBhgGUAWsBkQGmAXYBhAGJAYYBbAF5AY8BbAGPAYABgQGRAXYBhgGTAZQBiQGSAZMBiQGTAYYBgAGbAZgBeQGUAY8BjwGbAYABewGYAaQBewGkAYEBkgGgAZMBmwGkAZgBjwGvAZsBmwG5AaQBoAGqAZMBlAGvAY8BkwGuAZQBqgGwAZMBmwG4AbkBpAGzAYEBswGRAYEBsAHGAZMBkwHGAa4BlAGuAa8BrwG4AZsBuQGzAaQBswHDAZEBrgHGAcsBrgHLAa8BswG5AcMBkQHDAaYBPAGmAe8ArwHLAbgBuQG4AdUBuQHVAcMBwwHJAaYBuAHLAdIBxgHPAcsBuAHTAdUBzwHdAcsBuAHSAdMB0wHXAdUB0gHgAdMBwwHVAckB0gHLAecB0gHnAeABywHdAeYBywHmAecB0wHtAdcB1wHtAeMB1wHkAdUB1QHkAckB1wHjAeQBpgHyAe8A5gHpAecB5gHrAekB5wHpAeAB4AHtAdMB6wHvAekB6QHxAeAB4AHxAe0ByQHyAaYB7wH6AekByQHkAfIB+gEBAukB4wECAuQB6QEBAvEB+gH9AQECAQIIAvEB8QEIAu0B5AECAhAC5AEQAvIB7QECAuMB8gEDAu8A/QEEAgEC7QEFAgIC7wAGAmwAAQIVAggC7QEIAgUC8gEQAgMCBAIaAgECAQIaAhUCCAIVAhwCCAIcAgUCBQIXAgICAgIXAhgCAgIYAhMCAgITAhACBQIcAhcCEwIdAhAC7wADAgYCGgImAhUCGgIgAiYCFQImAhwCFwIcAiICGAIjAhMCEAIdAgMCJgInAhwCFwIiAiMCFwIjAhgCIAIpAiYCJwIiAhwCEwIjAjECEwIxAh0CJgI3AicCKQI2AiYCIgIwAiMCJgI2AjcCIwIwAjECIgI4AjACAwIdAkkCJwI4AiICAwJJAgYCNwI4AicCNgI8AjcCOAJNAjACMAJNAjECMQJnAh0CHQJnAkkCOAJUAk0CPAJBAjcCMQI7AmcCQQJMAjcCNwJGAjgCQQJHAkwCTAJGAjcCRgJUAjgCTQJeAjECMQJeAjsCZwKdAkkCRwJQAlwCRwJcAkwCTAJcAkYCUAJYAlwCVAJeAk0CRgJcAmoCRgJqAlQCWAJhAlwCXgJnAjsCYQJlAlwCZQJqAlwCagJjAlQCVAJjAncCVAJ3Al4CXgJsAmcCYQJxAmgCaAJlAmECXgJ3AmwCcQJyAmgCagJ2AmMCZQJ2AmoCZQJoAn4CZQJ+AnYCbAJ3AoACcgKIAmgCdgKNAmMCYwKDAncCjQKCAmMCYwKCAoMCdwKDAoACaAKIAn4CiAKPAn4CfgKYAnYCgAJnAmwCjwKXAn4CfgKXApgCmAKuAnYCdgKuAo0CZwKAAqYCgAKDAqYCrgLAAo0CgwKCAsICgwKcAqYCjwKpApcClwKpApgCjwKfAqkCjQLAAoICnwKqAqsCnwKrAqkCqQKvApgCgwLCApwCmAKvAq4CrgLFAsACqgKyAqsCqwKyAr4CqwK+AqkCZwKmAp0CsgK8Ar4CqQK+AtwCqQLcAq8CggLJAsICrwLPAq4CrgLPAsUCggLAAskCwgLVApwCpgK2Ap0CnQK2AkkCvALGAr4CvgLQAtwCpgLKArYCvgLGAtACwALFAskCrwLcAs8CxQLrAskCyQLrAuMCyQLjAsIC0ALGAukCxgLWAukC4wLVAsICnALVAqYCSQLeAwYC3ALdAs8C1QLgAqYCzwLuAsUCxQLuAusCpgLgAsoC1gLkAukCzwLdAuYC5ALoAukC0AL/AtwCzwLmAu4C6wIOA+MC4wLwAtUC6QL/AtAC3QLcAuYC4wIOA/AC/wIQA9wC6QLoAv4C3AIEAwoD3AIKA+YC4AL8AsoCygL8ArYCtgJtA0kC/gL/AukCEAMnA9wC3AInAwQD1QIBA+ACCgMGA+YC5gIGA+4C/gIHAw0D/gINA/8CDQMQA/8CBAM0AwoDBwMiAw0DCgM0AxgDCgMYAwYD7gIGAw4D7gIOA+sCBwMcAyIDDQM8AxAD1QLwAgEDAQP8AuACHAMkAysDHAMrAyIDBAMnAzQD/AJtA7YCSQK5A94DDQMiAzwDPAMvAxADBgMwAw4DDgM4A/ACbQO5A0kCEAMvAycDGAM2AwYDBgM2AzAD8AI4AwEDKwNHAyIDNANAAxgDMANMAw4DKwMkA0cDIgNOAzwDGANAAzYDDgNMAzgDRwNOAyIDPANOAy8DNANIA0ADJwNLAzQDNgNMAzADAQNNA/wCJANZA0cDTgNPAy8DLwNPAycDOANNAwEDTgNpA08DJwNPA0sDSwNIAzQDQANrAzYDTQNtA/wCSANrA0ADTANfAzgDRwNbA04DNgNsA0wDWQNgA0cDTwNpA4EDTwOBA3ADTwNwA0sDSwNlA0gDSANlA2sDawN8AzYDWwN0A04DSwNwA2UDNgN8A2wDTANsA18DRwN0A1sDRwNgA3MDTgN0A2kDaQN0A5YDRwNzA3QDYAOLA3MDcAN7A2UDZQOOA2sDOANfA00DaQOWA4EDgQODA3ADcAODA3sDXwO/A00DTQO/A20DiwOHA3MDiwObA4cDZQN7A44DjgN8A2sDcwOHA5QDcwOUA3QDdAOUA5UDlQOWA3QDlgOfA4EDgQOlA4MDewODA44DmwO1A4cDgQOfA6UDjgOgA3wDlgOsA58DgwOlA44DmwO6A7UDnwOsA60DnwOtA6UDlQPAA5YDtQOvA4cDhwOvA5QDlAOvA6kDlAOpA5UDlgPAA6wDrQO8A6UDpQO8A7cDpQOgA44DoAOzA3wDfAO+A2wDlQOpA8ADrAO2A60DpQO3A6ADbAO+A18DbQO/A7kDvgO/A18DrQO2A7wDvAPZA7cDoAO3A70DoAO9A7MDswO+A3wDugPCA7UDrAPkA7YDtgPIA7wDwAPkA6wDvAPIA9kDvQPKA7MDswPKA74DqQPiA8ADtgPkA8gDtwPZA70DwgPfA7UDqQOvA88DqQPPA+IDvgP4A78DwgPWA98DtQPfA8sDtQPLA68D4gPkA8ADywPPA68DyAPkA/EDyAPxA9kDywPtA88DCQT4A74D1gP5A98DywPfA+0DzwPtA+IDygMJBL4D1gPrA/kD8QMIBNkD2QMIBL0D+AP0A78DvwP0A7kD7QP8A+IDCAT3A70D3wP5A/oD3wP7A+0D5AP9A/ED8QP9A/4DvQP3A8oD7QP7A/wD4gP8AwYE4gMGBOQDygP3AwkE+QMKBPoD3wP6A/sDBgT9A+QD8QP+AwgE","DgBYABIAGwA2AAUABQAoAA4ADgAoAFgANgAoAAUAGwAzADYAJgAWAHcAEgBwABYAWABwABIANgBoACgAKABoAFgAFgBwAIkAFgCJAHEAMwBRAFYAMwBWADYAFgBxAHcANgBWAGgAJgB3AGwAVgCfAGgAWAC3AHAAVgBRAJ8AaAC3AFgAcAC3AIkAnwC3AGgAUQD3AJ8AiQAOAXEAUQC6APcAnwDKALcAtwDnAIkAcQAOAe0AnwD3AMoAtwDKAOcA5wAOAYkAugD2APcA9wAlAcoAygAVAecAJQEVAcoA5wAVAQ4B9wD2ACUB9gAuASUBFQE+AQ4BcQBGAXcA7QBGAXEAJQFUARUBDgFgAe0ALgFAASUBFQFUAT4BDgE+AWAB7QBgAUYBQAFyASUBVAFgAT4BJQFyAVQBYAGkAUYBcgF9AYQBcgGEAVQBVAGTAWABRgGkAdUBhAGTAVQBfQGgAYQBRgHVAXcAhAGgAZMBYAG5AaQBkwHLAWABoAHGAZMBkwHGAcsBywG5AWAB1QFsAHcApAG5AdUBxgHdAcsBuQHgAdUBuQHLAeABywHdAeAB1QHgARAC3QH6AeAB1QEQAmwA+gEIAuAB4AEIAhAC+gEaAggCGgJBAggCCAJNAhACCAJUAk0CQQJUAggCEAKdAmwAEAJNAp0CQQJYAmUCQQJlAlQCZQJ5AlQCVAJ5Ak0CcQJlAlgCZQKNAnkCZQJxApcCZQKXAo0CcQKIApcCeQKdAk0ClwLFAo0CjQKaAnkCeQKaAp0CiAKfApcCnwKyAqsCnwKrApcCsgK8AqsClwKrAtwCjQLFApoC3ALFApcCqwK8AtwCxQLfApoC3AK8AugC3wLwApoCmgLwAp0CxQIYA98CxQLcAgQDxQIEAxgD6AL/AtwCnQJtA2wAAwP/AugC/wInA9wC3AInAwQD3wIYA/ACAwMiA/8CBAMnAxgDAwMkAyID8AJtA50C/wIiAzwD/wI8AycDJANHAyIDJwNIAxgDGANfA/ACIgNHAzwDGANIA18D8AJfA20DJAOLA0cDPANPAycDTwNIAycDSAN8A18DRwN0AzwDPAN0A08DRwOLA3QDTwN7A0gDXwP0A20DewN8A0gDiwOUA3QDdAO2A08DTwO2A3sDlAPiA3QDugOUA4sDdAPiA7YDtgO9A3sDewO9A3wDfAMJBF8DbQP0A94DCQT0A18DvQMJBHwD4gP9A7YDugMKBJQDCgTiA5QDtgP9A70D/QMIBL0DCgT8A+IDvQMIBAkE4gP8A/0D"],Hairline:["",""],Gathered_chignon:["",""],Fitted_body:["EQAWABQAZQsZAGALHgAfACEAIgAhAB8AJAAlACYAJQAnACgAJwApACgAJgAlACoAJQAoACoAKwA9ASEAKwAhACIAPQFOCiEAMQAyADMAMQAzADQAMgA1ADYAMgA2ADMAMwA2ADcAMwA3ADgANAAzADgANAA4ADkAHgAhADoAOgAhAE4KOgBOCjwARQBDAAUAUwEKAHwACgBeAI8ACgCPAHYAPwBTAXwACgB2AHwADwB8AIsAEQAPABYAiQAPAIsAkgCQAJMAkwCUAJIAlACTALcKgACWAKYKgAB/AJYAPgGiAI8AjwCfAKAAoACfALcKSwBMAa0AXgCrAO8ABQCjAEwBTAHMAK0ArQDMANIA0gDiAK0ABQBDAKMAzgDPANEA2ABwCs8AzwBwCtEA0gADC+UArQDiAOwA7wDAAOwASwDAAO8A8wDiACELAQEEAQMBBwEIAQkBJAALAQwBJAAMASUACwENAQwBDQEIAQwBDAEIAQcBJQAMAQcBJQAHAScAFwEZAUQBFwEKAQQBFwEEARkBGQEEAQUB/QAZARsBBQEbARkBGwEFARwBGwEcAUkL/QAbAUkL/QBJCywLMQA0AB8BNAAgAR8BNAA5ACABOQAhASABIAEhASIBIAEiASMBHwEgASMBHwEjASQBAQElASYBAQEmAQQBJQEnASYBBAEmAQUBJgEcAQUBKQAnABwA8wAxAe8AMQHzABkA7wAtARwAjwA0AZ8A8wBgCxkAHAA+Ae8A+gCiAD4BKwA6AT0BJwAHAfoAJwD6ABwA/QBEARkB+gA+ARwARQASAEoBDwARAFwBEQBeAVwBCgBTAWcBXgERCHsBbQFeAXsBggEpCDoIiAGGAc8EjwGKAYsBjwGLAa8EDwBcAWoBUQGbAUwBmwGgAUwBTAGgAQUASgGeATsKpAGhAX0HOwqeAXoHqAHPBIoBigHPBIsBkgNZBLUBAwLtAe4BFQL+AfwBtwH8Af4BAwIeAgQC6wEeAgMCFgI4AhUC7QQ9AhMCFgI7AjUC5wHdATACMALdASMEFgI1AjgC3wEBAjgCYgL4A2QC+ANmAmcCgwJyAoUCcwJ0AnYCYAKBAq8ChgKIAmcCkALvAx0HnwIBA6ICZAL4A6MCdgKrAiADogKzAq0CuAICA7ECvwLAAiADwALCAiADtgLKAn4CYAJ+AoECfgLJAoECfgLKAskCywJrA4ECYALZAtoC4gLjAjIDkAIdB48CMgPtAu4CbQLyAvcCaQJoAv0CFQOQAo8CnwKiAq0CzwIGAwcDdgIGA88CdgJ0AgYDEQMSA3UDMgPuAg4D5gIdA+gD7gLtAu8D9wKNA10CPgO5AyUDJQO5AygDNAM1AzIDKAM3AyYDKAM5AzoDewJLA0wDMgMOA04DTwN+AtICwAJWA8ICSwNgAkwD+ANnAogCbQMoA4ADaAJpAmEDYwNWA8ACFQOPAoYCFgNyAhsDawNqA4EClQNqA2sDcQM5AygDFQOGAmcCYwN4AlYDrwKaA3QDdQN2A9oC2gJ2A2ACdwJ4AmMDNAN7AjUDewJMAzUDdQMSA3YD9wJ4A20C9wLmAo0D5gKMA40DlQNpAmoD3QLhAoQD4QKFA4QDhAOFA4YD5gLoA4wDXANgA18DrwKXA5oDlwOYA5oDgwKvAnQDYQNpApUD0gKzAk8DsQICA6gDRwNBA64D4gLvA+MCKAO5A4ADvQOIA7sDvQO7A74DwwNDBAEE4gLFA8sD4gLLA+8DXQJ/A8UDxQN/A98DhAPgA90CgwL9AnICcgL9AhsD4ALfAu0DaALrA/0C/QLrAxsD4ALtA2gC7wPIAxIFhgLxA/QD9QOGAvQD9wP1A/QD/APFA/0D/QPFA98DBAQFBAcEBAQKBAUECQQFBAoEDQQOBBAE5wEzAiwCNQI7AkQCIAQLBSIERAI7AlMC/gEVAjgC5AElBLcB7QEDAvMBvgPDA70DiAO9A1EERwMvBKYEOgQ8BLkDOgQ+BDwEPwS1AVMEkgO1Af0DtQE/BP0D/QM/BPwDPARDBMMDUQRhA4gDYQNOBGgCaAJOBOACYQNRBE8EUQRQBE8EtQFSBFME4AJPBFAE4AJQBFYEtQFZBFIEzwQQBYsBhgHVAc8ERwNGA2cE1wNoBEYD7wMSBWoEiQRtBG4EdwRuBHIEbgRxBHIEcgRzBHQEcgR0BHUEcgR1BHcEdQSLBHcEdwSLBHkEgwSQBBAEgwQQBA4EMweIBIQEfQSJBG4EfQRuBHcE8QMiB/QDMwc1B44E9AMiB5AEhAQFBAkEkgPgAlkEpQROBQEE9wOQBAwEDASQBJ0EPgSjBDwEPASjBKQEpgQvBFEF0wNOBVEFKgQBBE4FsQRHCHAFsQRhCP0HugS7BLwErAGiBVEBOALdAd8B8QTtAd8E4AThBO4E4ATtAeEEHgI9Au4E6wTpBD0C7gThBBkC8QTfBOkEPQLpBN8E7gQ9AuAEHgLrAT0CbQFcAV4BEQAUAPgEXgERAPgEtwH9BPwBtwGtBf0EBwULBSAEIgQLBQkFDQWiBawBEgUkBmoERgMWBRcFDQXPBJ4FQQM1BRIFNQVnBBIFQQPFAz8DQQM/A64DRwM1BUEDRwNnBDUFEAc+BT8FPgVABT8FQQVRAaIFLQVBBXUGHgVKBQEFowRVBaQEOARHAzMERwM4BLkDNwM+AyYDsQI+A8oCPgM6AzkDsQLKArYCswKxAk8DogIBA7MCSAWeBV8F1QHnBxgFzwQZBZ4FGAUpBcMBwwEpBX4FzwTVAX0FfQXrAc8EzwTrARkFUwJ9BUQCAwIJBesBBwUBBQsFGAVkBX8F5wElBOQBJQSqBbcBfgUpBX8FfQWGBUQCRAKHBYgFhwWLBesPiwWHBYYFhgWHBUQCKQUYBX8FJQTnAYgF5wFEAogFJQS3BaoFtwGqBa0FJAaRBWoEAQWCBZAFggWUBZAFXwUZBesBGQVfBZ4FAQWQBR4FHgWQBaIFiAW3BSUEhwXrD4gFlAWCBa8FiAXDBbgFrQWqBcEFtwWIBbgFwAW9Bb4FtwW4BRsGEga+Bb0F0AXSBZEFiAXrD8MFqgUVBsEF3AUJBuwFOwYJBoYGGQYdBh4GjAbSBUQGogWQBSgGkAWUBSgGDQUeBaIFMgYoBpQF7AUJBjsGGwbsBTsGPAZABhsGHQYZBkAGqgUdBhUGagTSBUAFEgVnBCQGRgMkBmcEMgZgBnkGkQXSBWoE0AVEBtIFqgUeBh0GMgY5BigGOQaiBSgGogU5BkEFFgVcBl0GXAZeBl0GFgVfBhcFFgVdBl8GRgMXBWAGFwVfBmAGXwZhBroHXwZyBmAGYAZyBnkGXwa6B3IGLQV1Bm4GQQU5BnUGMgZGA2AG0gV7BkAFHQamCI0GCganCH8GQAY8BgAGCQZ/BoYGHQZABqYIAAamCEAG0gWMBnsGFQYdBo0GPgVqBEAFPwVABXsGmAaSBpMGmAaTBpcGmAaXBpoGmAaaBpsGnAadBp4GngahBpwGoQZkCFoHWgdkCLMGZAiqBrMGogayBq0GtAa1BrsGsga7BrkGuwa9BrkGwAbBBscG8gbJEMsGyRDPBssGywbPBtIGzwbUBtIG0gbUBvUGcwTYBtcG1wbYBpMG2AZxBNkG2QZxBNoGcQTbBtoG2gbbBt4G3gbbBt0GZAjhBuIG4QbjBuIG4wbkBuIG4gbkBuYGcwTXBnQEcQTYBnIEcgTYBnMEbQTbBm4E2wZxBG4E4QbqBuMG4wbqBuwG4wbsBuQG7AbtBuQGuQbyBvQG9AbyBssGsga5BvQG9AbLBtIG9AbSBvUGrwayBvUG9gb3BvgGsgb0BvUGogb2BvgGogb4BvwG/Ab4Bv0G/gb/BgAH/wb9BgEHAAf/BgEH/gYABwIHAAcBB/4JAAf+CQIHlgYGBwcHBgcIBwcHewbtBuwGPwV7BuwGEAc/BewG7AbqBhAH7wMQB4kEiQQQB20E7wM+BRAH9AOQBPcDKgROBdMDxQNBAxIFxQMSBcgDhAQJBIMEgwQJBJcEhAQqBwUE8QMNBCIHLAcHBAUEKgc1BywHKgcsBwUEyAniBzAHdQQyBzEHNQcHBCwH1wM3B3UEiwR1BDcHiwQ3BzUHqAMCAzsHNQc7BwcEBwQ7BwID7QHxBEEHHgLuBBkCGQLhBAMCQQfxBOsE8QTpBOsEEwJBB+sEewFGB74ERgcRCEgHRgdIB74EewaMBu0G5AbtBlMH5AZTB+YGuQa9BvIGagQ+Be8DkAZTB+0GjAaQBu0GwAbyBlUH8ga9BlUHwAbHBvIGxwbJEPIG2wZtBN0G3QZtBOoG3QbqBuEG3gbdBuEG3gbhBmQInAahBloH/QZbB1wH/gaiBv8Gogb8Bv8G/wb8Bv0GEAfqBm0EqAdmB6IHqAdlB2YHZQdsB2YHZgdsB4MHfwd9B6EBogdmB58HZgdpB58HZgd0B2kHZgeDB3QHaQdqEZ8HfQd/B6AHoQGsB38HoAGsB6kIBQCgAakIoAdqEXoHqActBWUHLQW6B2UHugdsB2UHugdkBm4HbgdkBt0HXwZeBmEGbgfdB4MHdweiES8RYQZeBrMIXQZeBl8G3QcwB4MHdweDB6IRMAfiB4MH5wekEb8B6QfqB+sH5wftB6QR6QfrB/kH6wfyB/kHKQhxAesHEwiuEfYHcQETCPIH8gcTCPkHcQEpCG8BDQgTCFgIEwheAa4RHggfCCEIYAXnB9UBJQgpCIIBewEpCCUIuwT3BH0BuwS6BPcE/QcFCLYE6wfqBzoI6wc6CCkI2ASCAToIGAXnB78BYAWIATcIYAU3COcH2AQ3CIgBwQS/BEAIRAj9B0cIQAhICP8H/QdICEcIHggcCB8IwQRACP8HcQHyB+sHawGhAaQBBQChAWsBEQhGB3sBEQheAVgIWAgcCB4IFggYCFsIYQixBHAFdAEFCP0HfQG1BAUIBQi1BLYEngbZBmIIYgjZBtoGngZiCKEGYgjaBt4GYgjeBqEGZAihBt4GZAjiBqoGqgbiBmYI4gbmBmYIaQhtCGsIbQhRB24IbQhuCGsI6QZuCFEHAgf+CQgHngadBpoGngaaBtkGmgbYBtkGcAinCBUSdQgcEn8IwAZ/CBwSwAYcEsEGgwigCHsIewiFCIMIVQd/CMAGbgjpBoUI6QaKCIMIhQjpBoMI6QZRB4oIgwiKCKAIDAeNBpoIDAeaCFEHUQeaCIoIigiWCKAIjQalCJoIFRJ7CJ4IcAgVEp4IngiiCHAIngiaCKIImgilCKIIfwanCHAIfwZwCIYGcAiiCIYGogilCIYGiwFRAa8EJQiCAdgE1wNcBhYF1wMxB9EJtQi2CFYJXAa1CFYJmwaaBp0GBgcCBwgHvAi6CLsIvQjACbsIvwi7CMAJuwjGCLwIyQjKCL8IvwjKCLsIvwjGCckI0AjRCNIIzwjTCNQI1QjWCNEI1gjSCNEI1QhmCdwIxgneCN8IyQjGCd8IJwnhCOII4QjeCOMI4QjjCOII4gjjCOQI4gjkCOUIZgnmCNwIZgmqCeYIqglpCeYIaQnvCOYI5gjvCPAI8Qi7CW0JbQm7CSwK9QgpCvsI/Qj+CP8I/Qj/CAAJCwkACQIJAAn/CAIJBAkFCQcJBAkHCQgJ/QgJCf4ICwkCCQwJCwkMCe4JEAnuCQwJEQkfCRcJHwl0KxcJFwl0KxkJGwkXCRkJyQgiCSMJwQhXEiQJJAniCcEI4gjlCBsJGwkoCeIISAk9CT4JPQmXET4JPQlACZcRKQlDCUEJQwlECUEJOAlFCcgJRQlHCUgJyAlFCUgJPQlTCUAJOAlUCUUJQQlECVUJXgZWCUQJtghYCVkJWwlcCV4JXglfCVsJzwhgCc4IYglgCdQIzwjUCGAJzghkCUcJzwjOCEcJzwhnCWYJawlsCe0I9Qh4CSkKZwl9CX4JggmECYYJYgmHCWAJYAlkCc4IzwhHCWcJjAmPCX0JkQmPCZIJjwmTCZIJcAmaCfEImgmbCfEImwmcCXQJhgmECVMJhwlkCWAJRwlFCWcJVglZCY8JmgmiCZsJogmcCZsJSAmHCagJZAmHCUgJRwlkCUgJVQlECYwJVgmMCUQJVgmPCYwJWQlYCakJWQmpCZMJWwmiCVwJWwmcCaIJWwmkCZwJjwlZCZMJkQl9CY8JwQigHqQewQitCaAewQjHCK8JwQivCa0JiCqvCccIuwjKCMYIIwm2CcoIIwnKCMkItwm4CdYItwnWCNUIuAm5CdYI1gi5CdII0gi6CdAIuwm8CSwK8Ai+CeYI5gi+CdwI9gm3CdwI3Ai3CdUIugi5Cb0IugjWCQcKuggHCrkJ5AjECcUJ5AjGCcQJwAm4CcQJuAnFCcQJwAnECcYJMAcpCcgJ3QcpCTAH4gfICZ0RswhDCSkJswheBkMJRAlDCV4GXAZWCV4GdQR0BDIHlgbPCc4J0AlfCV4JtghZCVYJvQi7CLoIwAnGCb8I3AnGCeQI3AneCMYJugm5CQcK0gi5CboJvQi5CbgJuAnACb0IuAm3CcUJ3QnFCbcJ5AjjCNwJ3AnjCN4I4QjeCd4I1AjgCYIJwQjiCdoJ4gnWCdoJ1AiCCYYJ9gndCbcJ5AjFCeQJxQndCfIJ5AnFCfIJ5QjkCOQJ5QjkCRcJ5QgXCRsJBAnmCQUJ5wnmCQQJ/QgACegJCwnpCQAJ6QnoCQAJvAnqCSwK6wnsCfAI7AntCfAIEAnvCe4JEAkdCfAJEAnwCe8JEQnyCfMJ9AnwCR0JEQkXCeQJEQnkCfIJ9Qn2Cb4Jvgn2CdwI8AjtCb4J7Qn1Cb4J9wb4CfgG+AlbB/gG+An7CVsH+wlcB1sH+AZbB/0G/QZcBwEHXAf8CQEHAQf8Cf0JAQf9Cf4J/Qn/Cf4JCAf/CQcHlgYHB88J/gn/CQgH8QiYErsJuwmYErwJ0AkECl8J0Ai6CQUKBgoHCggKCQoKCgsK9gnyCd0J9QnyCfYJ8wnyCfUJ8wn1Ce0J8AkQCu8JEAoOCu8JvAnnCeoJCwnuCRsK7gnvCQ4K7gkOChsK6QkbCugJGwrpCQsJDgodChsKGwoeCugJGgroCR4KGgoeCvsIlwaTBtgGlwbYBpoGkgYjCtcGkgbXBpMGXglcCSQKKQp4CSoKGwodCh4KHgodCu0I+Aj7CB4KIwoyB3QELwpYCbYIKgqpCSgKKAqpCVgJlAmTCSoKKgqTCakJkgmTCZQJ+AjtCGwJ9QgyCngJ+AgeCu0I8AjvCOsJdATXBiMK1wN1BDEHzQp+C0YKSApJCjMKSwpOCk0KUApNCk4KUQpSClMKUgpUClMKVApVClMKUwpVClYKVQpXClYKWwpOCmgLWwpQCk4KaAtOCmsLPQFrC04KNwBiCmMKNwBjCjgAYgpkCmUKYgplCmMKYwplCmYKYwpmCmcKOABjCmcKOABnCjkATgpLCmgKTgpoCjwARQA5CnIKzQpGCj0KSQoTADMKjgqPCnwKewucCkQKfAqcCo4KnAqaCr8KnAqmCpoKMwqcCokLMwqLAKoKqgqLACcLMwqJAIsAfAAnC4sAtwonC5QAkQq/CsMKtwrHCrIKkQrDCiULsgpjC78KcwqRCtgK2Ao9CnMK/Ar3CgMLAAtwCjkKAAsCC3AKcAoCC9EA4gAMCyELAwsMC+UAAwv3CgwLkQoKC/cKWQocC5EKkQocCwwLDAscCx4LsgonC7kKnwDHCrcKLgsvCzELMgsxCy8LUQpTCjULUQo1CzYLUwpWCjcLUwo3CzULNQs3CzgLNgs1CzkLNQs4CzkLRAtvC0ILQgs0CzELRAtCCzELRAsxCzILLAtJC0ILNAtCC0kLHAE0C0kLOQBnCkoLOQBKCyEBZwpmCksLZwpLC0oLSgtLC0wLSwtNC0wLIQFKCyIBSgtMCyIBJwFOCyYBTgsxCyYBTgsuCzELJgExCzQLJgE0CxwBbAslC1YKbAtWClcKVAscC1kKWQthC10LWQpsC1QLsgoqC2MLWQtYC2ELVgolCzcLLAtCC28LJQtZCpEKbAtZCiULSgE7CkUAOQpFADsKSQpIClsBSAozCnwLSAp8C40LiAt7C0QKRgp+C3kLMwqJC8ILOwqBCzkKoAuhC40LowvSEawL5hGuC6wLkAsHDLQLvgu/CwMSvwu+C8ILiQvKC8ILzQrTC34LywvNC84LywvOC8QL0wuBEX4L0wvSC4ERegfWCzsKkAu3CwcMwgsqD78L4Qu/CzgPiA4YBfcLWQ/CC0oPShEeDBwMShEsDB4MLAxKES0MLAwYDHUPfw+ADD0MPgxGEUYMSAxJDGMMGAwsDC0MGAwtDFYMSAxjDEoORg5ODkQOPQyADEoOSw6ADP4ORA51DAwMSAxHDEkMDAx1DBQMRhEcDEYMlgyXDJgMIA1cDaUMpgylDDcNqgy7DKUMkgyPDPgMjwyRDPgMtAwSDpEMuAy6DLkMvgzBDMIMvgzCDMcMkgyNDOAM4Qx0D+gM6QwrDusM7AywDEYNjwywDJEM6AzwDOEM8Az3DOEMkgz3DDEN9wz/DAMN/wwBDQMNCQ33DGQNow0LDZEMIA3MDA8NiAxcDSANug0WDSQNxwweER4NvgzHDB4NmwzfDYcM8gwxDfcMMQ0yDZIMFBEPDcwMpgw3DcwMuAy5DEQNsQyqDLAMHhEUEcwM7AyxDLAMkgxIDZcMlwxIDZgMbg1KDVgNSg1SDVgNiAyrDVwNTw1UDVINTw1uDVQNxg1UDW4Nbw1wDXMNaQ12DWgNeg10D34NkgyBDfcMhA1GDbAMKw66DOsMugy4DOsMUg3WDVgNUg2IDdYNmwyZDIsNjw06DSINlA2VDZcNmg37DJwNsAx3DZEM+wyVDZQNRA25DLsMkQz7DPgMpQywDKoMEg60DDoNOw0LDaMNpQx3DbAMOw2jDaUMngwkDSINngylDCQNZA2UDWINFg2oDSQNug0XDRYNiw2XDakNZA0BDZQNrA2IDPQNtw0XDbkNlQ2pDZcNiA2/DdYNnA2gDZoNnA3ADaANEQ7ADZwNwg2XDYsNwg2LDZkMqQ3DDYsNmwyLDd8N9wx+DfUMfg3GDXoNyQ3QDeYM5gzQDS8N1A3CDVUO1w1vDXMN3w2LDcMNbg2vDeoNrw2xDeoN6w3UDWgOVQ5oDtQNDw31DfQNHQ7yDfQNFBH1DQ8Nbg1dDloOjw4ADgEO9A3uC6wNuQ3uC7cNiAysDasNFw0KDrkNFA6zDYcMhwzfDRQOEg46DcMNOg0TDsMNOg2PDRMOGQ0XDo8Njw0XDhMOww0TDt8NEw4XDt8NHQ7dDBwOJQ4mDicOJQ4oDiYOKg4oDiUO3g2HDHwO9A3yDTAONQ42DigOLw0zDvIMZQxjDEYOYww9DEoORA5ODnUMFAxJDBwMHAxJDEcMbg3qDV0O6g1oDl0OVQ5uDmgOVQ5qDm4ObA5uDmoOcg53DsINcg7eDXcO3g18DncOwg13DlUO7gtmDngO7gt4Dn8OKg84D78LHA5vDXYNcA1vDWQQcA1kEI4Ojg6PDgEO3QyWDhwOHg4jDpcOHg6XDtYMIw6bDpoOmw43EZ0ONxGeDp0OJA4iDjcROQ6hDqcOHg4kDiMOmw4jDiQOIg6xDjcRqg6tDjoRqg45ETgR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xxVUFaoVqBU3FUMVNRUvFbsVqBXfFTcVVRXDFd8VvBXOFb4V2BU0FUMVvhXdFaoVLxXOFbwVvhXjFd0V3RUXHaoVqhUXHccVNxXfFTkVvhXQFeMVLxU6Fc4V7hXxFRgW7hUYFvQV6RX6FfkV+xX8FfcV/RUwFv8V/RX/FQAW6RXqFfoV/RUJFggW/RUIFjAW9xX2FVUe9xX8FfYVMBYPFv8V7hX0FQUW6xUSFvoV6xUzFhIWGBYbFjkWIxY5FksWWR4sFi0WLhYOFh4WDhYhFh4WDhYNFiEWEhYzFiEWMRZoHjMWFxYWFiMWFxYjFksW9BUjFhYW9BU5FiMWGBY1FhsWPxYYFjkWWR4tFjUWUBZRFu4VURbxFe4V/RVNFlMW7BVXFk0WUxZYFgkWWRZbFvcV9xVbFvsV+xVbFl4W6RX7FV4WURZfFvEV8RVfFlkWYRZiFgUeYhZkFgUeWBZnFgkWUBZpFlEWbBygFpgWfxyYFpMWhRaEFpEWoBaeFp8WoBajFsQWoBbEFqYWpxaoFoIWfxyTFpEWpxaCFooWpxaKFrgWyBanFpUWyhbBFqcWkRbQFsoWwRbKFp4WyhbQFp8WnxaeFsoWRhvTFtQW2hbbFtwW0xb5FuEW4Rb5FuIWRhvxFuUWRhvlFtcWBxfqFusW3BbsFu0W2xbhFuIW2xbiFgoX2xYKF+wW+RYKF+IW7BYKF+0W+BbxFvAW5RYPF/wW6Bb+FhgX1xblFvwW8BYPF/gW7RYKFwkXAhf5FhUXCRcKFxUXfxscFx0XmRssFyAXJBchFxsbIRcjFxsbMxc6F1scOxc2FzcXNhc4FzcXMhcdF1UXMhdVF1QXPhdVFxwXPxcgF0AXQBcsF0QXURc6FzMXRRc7FzcXNBcyF1QXPxdJF1UXQBdEFz8XPxdEF0kXRRc4F0wXThdRF1gXOBdFFzcXVhdOF1gXWhdEF0wXWhdMF1sXXRdeF2QXZRdoF2cXahdtF2wXbRduF2wXbhdwF2wXbBdwF3MXcxd0F3UXgRd/F4IXgheDF4QXhRe0F4cXhxe0F4gXiReKF4sXjBeNF44XjBeOF48XjxeOF5EXkReTF5IXkheTF5UXlReXF5YXlheXF5kXmRebF5oXmhebF5wXmhecF50XnReeF58XnRecF54XoBehF6IXoxegF6IXpBeiF6EXpRekF6cXpBehF6cXpRenF6kXrherF6wXsRccGLQXsRe0F4UXtBe1F4gXthcpGLgXuBcpGLoXuhe7F7wXvBe7F70XuxfWF70XiRfWF4oXjReXH44XjheXH8EXjhfBF5EXkRfBF5MXkxfCF5UXlRfCF5cXwhfDF5cXlxfDF8QXlxfEF5kXmRfEF5sXxBfFF5sXmxfFF5wXoBfHF6EXpxehF8gXiBcOGMoXiBe1Fw4YyxcOGLYXDhgpGLYXzxdiH2MfKRi7F7oX1hfXF4oXwRfZF5MXkxfZF8IXwhfZF8MXwxfbF8QXxBfbF8UXxRf7GZwXnBf7GZ4Xnhf7Gd4XoRfHFw0YoRcNGMgXlx/nF9kXlx/ZF8EXyBcNGOkXyBfpF6cX1Bf0F+MX4xf0F+UXzxdhH+kXzxdnH+EeKRj0F9QX9BcrGOUXBhgtGA0YHBh2HjIYHhgzGB8YHxgzGCIY+RldGC0Y+RktGAYYKBg7GDwYEBg1GDQYHhgxGEAYHhhAGDMYMxhBGCIYIhhBGEIYIhhCGCgYKBhDGDsYRhhFGEcYRRhIGEcY9xdJGPgZ+BlJGPwXSRhKGPwX/BdKGP4XShiFGP4X/xeFGFwYTRhsH08YTRhPGFAYEBheGDUYUxhUGDMYMxhUGEEYYhhWGDsYQxhiGDsYNRhXGDQYNBhXGEYYRhhXGEUYXhhfGDUYMxhAGGAYMxhgGFMYVBhhGEEYQRhhGEIYYhh9GFYYNRhmGFcYVxhnGEUYRRhoGEgYRRhnGGgYjB+CGGsYaxiCGG0YUBhPGHUYXxhmGDUYUxh2GFQYUxh3GHYYVBh2GGEYdhh5GGEYYhh7GH0YZhiAGFcYVxiAGGcYZxiAGIEYghiDGG0YbRiDGIQYoBiGGHQYdRiHGFMYhxiJGFMYXxh/GGYYfxiKGGYYihiAGGYYgBiLGIEYixiMGIEYjRiLGIAYkRiNGIoYihiNGIAYfxiQGIoYdhiVGHkYexiWGH0YlhiRGH0Ydxj/GZgYdxiYGHYYmBiVGHYYZxiBGJkYZxiZGGgYghiaGJsYghibGIMYmxicGIQYgxibGIQYhRidGFwYhRieGJ0YXBidGJ8YXBifGKAYoBifGLgaoBi4GoYYdxhTGIkYrhieGK0YsRiyGJ0YshifGJ0YrhixGJ4YsRidGJ4YtRi2GLcYtxi2GJ8Yshi3GJ8YuBi7GLoYuhi8GLcazBi/GNgYwRjCGMMYwhjEGMMYxhjHGMgYyBjJGBQZFBnJGMsYzBjNGL8YzhjPGNAY0BjRGNIY0BjPGNEY0xjUGNUY1hjXGNgY2hjBGMMY2hjbGMEYxxjJGMgY1hjYGL8Y1hi/GNwY4hj4HeMY/h3yGPQYzR30GPYYzR32GIsZ3R35GPoY3R36GPIdxBjCGP0YwRj/GMIYwRjbGP8Y2xgAGf8Y1RgBGdMYAhnQGAMZAhnOGNAY0RgEGdIYxhgFGQYZBxkIGQkZCBkKGQsZCBkLGQkZzBgMGQ0Z2BgOGcwY/RjCGBAZBBkRGdIYBRnGGBIZxhjIGBIZCRkLGRQZDBkVGRYZDBnMGBUZDhkVGcwY/RgQGRgZwhj/GBAZ0BjSGE4Z0hhQGU4Z0hgRGVAZFBkLGR4ZIRkfGSIZDhklGRUZ0BhOGQMZThkoGQMZEhnIGC4ZEhkuGSwZyBgwGS4ZyBgUGTAZPRk/GTwZPRlAGT8ZIhl3GUMZIhkfGXcZRxlIGUkZShnvHWoZLhkwGZcZQBl2GT8ZQBlaGXYZWhlDGXYZHxlgGXcZHxlkGWAZRxlJGaUZRxmlGUQZSBlKGWgZShlpGWgZShlqGWkZUhlQGWsZUBlsGYQZbBmXGYQZOhkUGZcZBx9XGXQZRBmiGWIZRBmlGaIZgRkDGXwZAxkoGXwZVxl2GfgdVxn4HXQZdxliGaIZSBloGUkZgRl8GYMZUBmEGWsZdxmiGfgdaRlqGZIZkhlqGZQZaRmSGWgZKBlOGXwZ+hhOGfId8hj2GPQYixmXGc0dnRmeGZ8ZnhmgGZ8ZdBn4HaAZphkiGiUeqRmqGasZpBipGasZpBirGawYrBirGa0ZrBitGaoYrxnSGbEZrxmxGbIZrRizGbQZrRi0Ga4Yrhi0GbUZrhi1GbEYtBm2GbUZtRm2GbgZtRm4GbkZsRi1GbkZsRi5GbIYshi5GboZshi6GbcYuRm4GbsZuRm7GboZuhm7GbwZuxm9GbwZtxi6GbwZtxi8GbUYyhm/GcgZyBnMGcoZzRnOGdEZzhkcHtEZzRnRGdIZ0hnRGdQZ0hnUGbEZ1BnRGdYZ1xnYGdoZsRnUGdsZsRnbGdwZ3BnbGd4Z3xnYGekZ3xnpGb4e5RnbGb4e5Rm+HugZ7RnpGdgZyBnwGcwZ8BkKGswZIhp/HyUefx/1GRweHB79GRoedxiJGP8Zuhi7GLwYyhnMGQYaIhr1GX8fGh79GQoajRgMGosYDBoNGosYlRgUGi0alhgsGpEYmBgUGpUYmBj/GRQaixgNGowYBhoWGhcaBhoXGrsYuxgZGhoauxgaGrwYBhrMGRsaBhobGhYaHBodGqYZBxoeGiAazBkKGhsaChohGhsa9Rn9GRwejRiRGCkajRgpGgwaMRoUGlsaFBr/GTQaFBo0Gloa/xk3GjQaNxo4GhoaORp6GjwaahobGiEaChr9GSEaRRpDGpEYkRgxGkUaRRoxGloaDBpiGg0aHBpOGh0aThpQGh0aHRpRGiAaIRpSGmoaUxohGv0ZNxpjGjQaNxoaGmMaGhq2GmMaZRq2G2caaRoaGhkaHBpsGmcaHBpnGk4aVxptGmAaRRoUG0MaNBpjGloaWhpjGnYaeBp5GnoaUhp7GmoaUhpTGnsadBp9Gn4afxqAGoEaiBptGvgaihqLGowaixqQGpEaixqRGowakhpKH5QakhqUGpUalhqXGooamBqWGooaoBqiGqEaohp7GqEalxqnGlEbqBqpGqoanBqeGqsaqRqsGqoaqBqqGq0aqBqtGq4akhqVGq8aRRqKGhQbRRpaGnQaRRp0GooadhpjGrAaYxq2GrEaYxqxGrAaahqCGncaeBqUGnkaahp7GqIaahqiGoIafxqzGrQafxq0GswaiRg4Gv8Ztxq8GIkYvBg4GokYiRiHGLcamxi5GpwYmxiaGLkagRi8Gm8bgRhvG74agRi+GpkYjBi8GoEYDRplGowYYhrBGg0amBrEGpYamBrIGsQazxrMGs0axhrIGpgalhrEGpcalxrEGqcaxBrQGqca0RpWG9QazRrVGuoayBrqGsQazRrMGtUaxBrqGtAaqhqsGtwarBrgGtwa4RrgGuka4BrRGuka6BrpGuoa6xrsGu0a6xrtGu4a5RrvGvAa8hrwGu8a8hrvGvUaqhrcGvAa8BrcGuca5RrwGuca+Rr7Gvga+Br7Gv8a/RoxG/8aARsCGzEboBonGyEbDhugGqEaoRoCGw4bMRsCGxAbAhuMGxAbAhuKG4wbEBuMGxMbjBoUG4oa+BptGvkaiBqPGm0abRqPGo0aPRsaGxsbgRodG7MagRqzGn8aqBohG6kalxqQGosadBqYGooaihqXGosadBp+GpgaJxspGyEbAhsBGw4b+RrHG/saxxsvG/saQxoUG20aVxpDGm0aFBv5Gm0aMRsQGzMbNxs4Gzob+Bo7G4gaPBs9G0AbEBtAGzMbPRsVG0AbDBtJG0obkBoMG5EaURsjGyQbUxsjG1EbVBvUGlYb0RrqGukazBpdG9Ua7hpeG+satBpdG8waXxvrGl0bsxpfG7QasxpmG18bSh9mG5QasxodG2YbZht5GpQathppGmcbZxtpGmkbGhppGrYavBgaGjganxi2GLgauRqsGKoYaxutGJ4YuRqaGKwYmhikGKwYvBocGm8bvBqMGBwajBhlGhwaZRpsGhwawRq2G2Uaext8G3gbfBv9GngbgBsVG38bghtGG1schxuuG4IbRhuCG64bihsmF4wbjRpGG9QW5haKG+oWihuXG+oWaBzqFpcbGxsaG50biBp/G48aghtbHC4XoxsuF4cbjxvdFtsWjxvbFq8btRvcFpMbsBvaFrUbtRvaFtwW1BaPG40ajBq4GxQbFBu4G7obFBu6G/kauxtKG7wbLBv9GsEbJxvGGykb+Rq6G8cbwRv9GtAbwxv9GtMb/Rp8G9MbvBtKG+8b0BvqG9ob2xt8G90b0BvfG+obxxu6G+AbAhzHG+AbAxy4G+4b7xtKG0kb7xtJG+QbARzaG+Yb5hvaG+ob5xvdG3wb6RtJG94b4Bu6GwMc9Rv3G/8b9xv5G/8b+hv7G+cb/Bv6G+cb6RvxG+8b6RveG/EbARzmG/Ub5hv3G/Ub6hv5G/cb5hvqG/cb5xv7G90b7hsGHAMcAxwHHOAbBxwCHOAb8xsIHAkcAxwGHAcc8xv0GwgcChwJHAgcChwIHP8b9Bv/GwgcDhwiHGUcZRwiHAwcGRw4GyIcDBwiHCkcFRwTHD4cFRw+HCEcFhwkHGQcUR87G0ocKBwMHCkcKhxGHCwcLBxGHBIcKhwsHC0cKhwtHCQcLxwkHD4cLRwRHCQcNRxKHDsbNhw3HEscKhw8HDscLxw+HD8cNRwdHDQcRRw3HDYcRhw7HEIcRBwiHEIcKhw7HEYcKhwkHDwcJBwvHD8cHRxLHDQcNBxLHDUcSxxKHDUcTxxQHFEcVhxSHFccUhxTHFcc3RaPG9QW2hawG9sWHRcyF48aMheNGo8aHRePGn8bMxdbHFwcWxw6Fy4XIRckFyYXJBeMGyYXmRsbGywX+BoMHGEc+BphHDsbiBo7G1EfgBsTHBUbQBsVGxUcFRsTHBUcOhs4GxkccxsOHGUckBtmHGcaZxxoHJcbZxyXG1MaexoCG6EaexpTGgIbAhtTGoobUxqXG4obthuQG2camBZ/HGwcfRyWHGschhxqHIgciBxqHIkcuhyDHBIfjRyCFqAWjRygFoUcqBySHI0cjRySHIIWiRxqHJYcnRy5HJ8cuRyiHJ8coxyIHIkc3RyGHIgciRyWHKMcnBzOHJ0cnBydHJ8cuRzVHKIcoxzJHIgcjRzmHKgcfxyDHNAcgxy6HNAciBzJHN0chRzMHI0czBzmHI0cnRzjHLkcuRzjHNUc3RzJHO0eqxzYHMUcHhXjHJ0czhweFZ0c2hzYHKscyRzcHO0ezBzkHOYc5Bz5HuYc4xzoHGUU7BztHCgVxRzYHOwc3xXuHPIc7hzwHPIc8xxxFG8U9xz4HPkeXx0pFfkc0BX+HOMV4xweFegc2BwCHewc8xwIHQAfWB8tFVodWh0tFTkVOxVbHzwV3xXmFQ8d3xUPHTkV8hzwHBEdPBX+HNAVHhVYH+gc7BwCHe0c2BwWHQIdZBYcHRkdaRYkHVEWJB1fFlEWXxYlHVkWMR1kFjMdNR1pFikdNx0kHWkWKR1YFjAdKR0wHTUdMx1kFhkdHB2HHRkdPR0+HTwdXhY9HTwdXhY8HT8dQB1fFiQd3RVAHRcd8BwwHREdER0wHUcd5hVDHUQdRB1DHTMdMx0ZHUsdSx2gHU8d9xxTHXgd9xx4HfgcVR1jFFYd4xX+HN0V2BzaHBYd2hz4HBYdFh34HHgdFh1fHQIdYxR0FFYd/hx0Hd0VFh1cH18dcRTzHKEdFh3DHVwfqh1THX0doR2CHXEUXhY/HR8dXxaxHSUdQB2NHV8WWx+PHf4cWx91HY8ddR2zHY8dUx2UHdYdfR1THdYdlx2bHZwdnR2bHZ4dGR2fHaAdlB10FKIdPB2jHT8d/hyPHXQddR3DHbMdeB24HZEdmB2XHawdmB2sHa0dlB2iHdYdQB10HY0dih0fHa8dPh2jHTwdsB2xHY0djR2xHV8WdB2PHbIdlx2cHawdhR3YHXQU2B2iHXQUjR10HeQdyR0/HaMdyR2jHcodyx2jHT4dzB3NHaYdph3NHc4dih2vHdAdGR2HHZ8dnB2bHZ0djx2zHbIdvB2qHX0drR2sHekdnR2vHZwdyx3KHaMd3R3eHd8d4hjKHeAd4R3WHeId1h3jHeId5h3jHdYd5h3WHdgd2x3gHcsdyx3gHcod5RjmHegd6B3mHekd0xgAGdQYABnTGP8YAxmBGe8dgRmDGYIZ+RjdHfEd3x3eHfQd3x30HWgZ1B3hHfYd4h32HeEd8R3dHd8d5R0AHrAdzR2XGc4dWBYoHQMeBR5kFjEdhxgMHmobhxhqG7catxpqGxMetxoTHroYuhgTHrgYuBh4H8gZyBm8HhkeyBkZHvAZ8BkZHhoe8BkaHgoaGh7pGRweJR4mHqYZphkmHhwaJh4nHhwaHBonHm8bJx6AH28bbxsoHr4avhooHpkYKB4pHpkYmRgpHioeLR4vHiwemRgqHmgYKh4yHmgYKh4xHjIeaBgyHkgYMh6OH0gYSBiOH0cYhh83HisYKxg3HuUXOB45Hjoe1xc4Hjoe1xc6HooXOh45HosXihc6HosXixc5HjseQB4UGT0eFBnLGD0eCRkUGT8eRR6eGRQZnhmXGRQZnhmdGZcZ4B3bHeAY2x3dGOAYyx0+HdsdSx6mHc4dWxanHaYdWxamHUseWxZZFqcd9xVVHlgeWR4YFvEVWR41FhgWLRYbFjUWNxYeFjkWZR5HFh4WZR5MFkcWMxZoHicW6xUBFjMWBBYBFusV6xXsFQQWYhYcHWQWXhYfHYodPx2vHR8dyR2vHT8d6R2sHegd1h2iHdgd4R19HdYd1B28HX0d4R3UHX0d3h25Hbwd3h28HfQd3R1tHt4d3h1tHrkdsB3kHeUdzxfhHnEesRfqFxwYfB7qF7EXIRpTGlIaYBptGo0aYBqNGo8bYBqPG4cegx5OGmYcZhxOGmcaZxwgGmgcIBqCHmgcgx5QGk4aZxxTGvUZZxz1GSAaZRpnGmwaDRrBGmUaUxr9GfUZdB2yHeQdjR3kHbAdGxpqGnca/xk4GjcaehoWGncadxoWGhsa9xP4E+gT9xPoE+UTkR70E/cT7xPwE2ATmR7vE2ATnB7pE50enR7pE+sToh6cHqMeox6cHp0esB+xH6cepx6xH6geqB6pHqoeqx6nHqgeqx6oHqoegxetHoQXhBetHrAfhBewH6cedh58HrAerhd2HqsXtR52Hq4XcR61Hq4XtR4yGHYeTRhAGDEYTRhQGEAYUBhgGEAYdRhTGGAYUBh1GGAYdRhPGLcedRi3HgwedRgMHocYvB6+Hr8evB7oGb4ewR7CHukZwR7pGewZxh61GMcetRi8GcceyB7JHugZyB7oGbwewx7LHswexh62GLUYzR7MHssedx/QHsse1R7WHrce1h7QHrcetx7QHncf1R7aHtYe4R7cHtUe4x4NGNweDRgtGNweDRjkHukXARU4FS0VARXoHuceDxUmFeoeJhU8FeoeWx/+HDwV+RwCHV8d7RwCHfkcKRUoFe0cKRXtHPkc8B4nFSUVHhXOHOwezhzdHOwe8h7jHGUU8h72Hvce+R74HNocWB8AHwgdAR/oHawdAR/lGOgdTx2gHVodAR/JHeMYAR+sHckdrB2cHckdnB2vHckdnR3QHa8dnR2eHdAddBmgGZ4ZBh8HHwsZCxkHHx4ZBx+eGUUedBmeGQcf4xjlGAEfyh3iGOMYyh3jGMkduxUvFbwVaxyWHGocbByFHKAWIhRRFE0U/hNoFEQUZRR3FB4fHh93FP4TTRRlFB4fgBWjFU8VnRUiH5wVQxU1FbEVJB8mH0oVShUmH4AVJx+jFYAVqhVPFaMV7BVNFgQWABZNFv0V/RVTFgkWBRZQFu4VWB5ZFvcV9BTsHikfJRUQFe4UKxXyFPMU/xQrFfAU+xTyFCsVBhUzH4AUBhWAFPsUohSAFDMfohT6FIoU7xQQFfAU7hQQFe8UdRaRFoQWahZ/HJEWeByRFnUWfRxrHIIWaxyFFoIWahyFFmscgBSiFJIUghSXFIQUPB/zFKcUDhQfFEMfXRu0Gl8bxhqYGn4azhrGGn4a1BpUG1EbVhtTG1QbVBtTG1EbqxqeGuAa8BqtGqoa8hqtGvAaRx+SGq8aRx9KH5IaSRtMH94bwRvQG9obwRvaGwEcfBvHGwIcuBsDHLobEhwRHC0cEhwtHCwcDBwdHGEcHRw1HGEcYRw1HDsbLBdAFyAXJhc4FzYXLhdOF1YXHBdVFx0X5hbqFgcX5hYHF+gW2xbsFtwW3RbhFtsW0xbhFtQW1BbhFt0WNR0wHfAcGR2gHUsdmx0EH54doR3zHGkdwx0WHXgdQB3dFXQdNx0XHSQdJB0XHUAdqRenF10fXh9fH64XYB+uF6wXpxdhH10fpxfpF2Ef6RfkHuEe3B7hHuMebB9xH08YcR+3Hk8Ydx8OHrceyx4THmobwx4THssewx7EHhMexB54H7gYEx7EHrgY6RntGXsfzRl9H84ZgB8nHoEfJx4mHoEfgR8mHoIfJh4lHoIfmhhvG4AfLx4tHoIYghgtHpoYhR8vHoIYjB+FH4IY9xeGH0kY9xeTH4YflB83HoYfmB85HpQfOR44HpQfmB+aHzkemx+aH5gfmh87HjkeZxdoF5wfZxecH50fnh+fH6AfoB+jH6Qfnh+gH6Qfnh+kH70SvRKkH6Yfph+kH7QfqB+wH24XbhewH3AXsB+tHnAXcBetHqofcBeqH3MXcxeqH6sfcxerH3QXdBerH6wfdBesH3UXdResH3YXdheuH68fsR+wH6gfgxeqH60eqx+qH4MXgherH4MXfxerH4IXfxesH6sfsh+vH34Xrx+uH34Xph+0H7Ufuh+7H7wfvR++H7wfvh+/H7wfHyDBH8Ifyx8iK+8fHyDPH8EfwR/gH8Ifwh/gHwMg0h/THxcgwR/PH+Af4R/3H+Mf8R/TH9If4x8DIOEf7R/vHyIr6x/tHyIr8h/3H/wf8h/8H9wf6x8AKwMgCyAZIAwgDiADICogEiAYIBwrDCA2IAArGSAzIAwgNiAMIDMgHyAOIDggAyAhIDsgGCASIC0gAyAAKyYgGCAtIDEgHyA4ICwgFyAsIBIgLCAtIBIgDiAqIDggACs+ICYgOyA/IEAgACtEKT4gACs2IEQpRSBGIEcgSCBJIFUgSyBOIKIgoiBRIGYgsiCGIEUgXiBbIIYgUSBhIGwgUSBsIGYgbCBvIH4gcSChIIYgcSCGIHQgaCB1IGUgfiBvIHEgcSBvIKEgdyBoIHkgeSBoIFUgaCBlIFcgfiBxIHQggCB3IIYgaCB3IIkgmCCJIIYgiSCYIJwgnCCYIJ8gnyCYIKAgVSBlIKQgRSBHIMggSCBVIKkgSyCkIGUgZiCmIKIgqSCxIEggzSC4ILogSyDQIKQg0CASK6Qg0yDCIMMg3CC/IMQgxCC2IAwr0yD2IMgg9iCyIMggzSC6IM4g3CDEIAwr4CDfILYgziDcIO4g1iDwINUg8CDTINUgDCvxINwg3yDgIPQgtiD2IOAg+SD6IPsg+SACIfog9yAAIf8g+SD7IAYhCCHTIAkhDSEOISYhayEiIRIhHyEoIUEhNiEaIRwhJiEOISUhJiElISshICEzITQhMyE1ITQhNyE4ITYhJSFiIUEhNiE4IRohJSEOIWIhDiFFIWIhJSFBISshLiEvIUohLyEgIUshLiFKIR8hHyFBIS4hVSEzIS4hXyEuIVohLiFfIVUhNyFgITghfCGkIWUhZSGkIQshCyGbISAhICGbIXMhKyH6ICYhJiGQIX0hhCH7IPogfSGQIQAhfCF9IQAhpCGbIQshJiH/IJMhJiH6IP8gcyGlIZghhCGJIfsgoyF8If8oACGQIf8g+yCJIbUhACH/KHwhiSG5IecocyG5IYkh+yC1IQYhLSq7IbwhvCG7Ib0hwSH9Ib8hwSG/ISsiwyEDIh8iAyLGIR8ivSG7IfYhvSH2ISwiLCL2IdYh2iH9IcEhIiLaIcEhwyHVIQMi6SEYIush7yHjIegh6CFQKvAh4CHzIUoq8yHgIfgh8yH4IdYhUSrvIegh2iHbIf0h/yHpIeshDCILIg0iEyILIgUi6yELIhMiGCIcIushICJTKiIiwSErIiMivCEJKS0qwyElIi4iHyInIsMhwyEnIiUiHyIRKSciICLBISMiLCItIrwhLyIwIuwpLyLsKTIiIyIrIuwpvCEtIgspLiIlIjgiKyLoKewpOyJ2Ij8iQyKSIn8oQiJNIpIifyiSIloiWCJaIpoidiJ7IkkiQiJrKHoiSSJ6ImsodyJ4InsieiKDIk0iiSKKIqMiiSKjIo0iTSKKIokiQiJ6Ik0imiJaIpsieCJ3IpoimiKjIrAioyKDIrAisyKaInoimiKwInoieiKwIoMitCK1Ij4nuiLaIrwivCLaItwiviK/IsAivCLcIsQiRijGIsAiyyLfIrUizSLpIr8ivyLpIu8i3CLRIsQi0iLNIr8iyyLAIvEiPifhIt0iyyLxIt8i2iL8IuQi5yL6Iuki6iLrIuwiuCLhIj4n5yLpIs0i3yLxIvIi4SK4IvQi9SL2Ivci+iL2Iusi6iL6Iusi5CL8Iv0i/yImIwEjBSMGIwIjCSMNIwoj/yIUIxUjDSMYIxkjGCMaIxkjGSMaIxAjHSMeIxEjFSM+Iz8jISM2I0coFCM+IxUjJiM/IyQjJiMkIyUjJyMoIwUjBSMoIxwjDSMrIxgjGCMrIxojISMsIzYjRyMoIycjMyM0IxojPCM2Ix4jMSM4IxwjOSNOIzsjKyMzIxojHSM8Ix4jJCNHIyUjKCM/I00jKCNNI0wjTyNQI1EjUCNTI1EjVCNbI3srVCN7K1ojWyNcI10jXCNeI10jYCNhI2IjYyNkI+8jZiNnI8cjZiPHI2ojayNsI8cjbyNwI3EjbyNxI3IjcCNzI3EjcSNzI3gjdSN2I3gjcyN1I3gjeSN6I3wjdiN5I3wjfSN+I38jfSN/I4AjeiN9I4AjfiOBI4IjgyOEI4UjhSOEI4ojfiOCI38jhyOII4ojhCOHI4ojiCOLI4wjiCOMI4ojYyPvI44jjyOlI5EjkyOUI74jlCOWI74jlCOXI5YjlyOYI5YjaiPCI2QjaiPHI8IjcSN4I80jcSPNI3IjeCN2I5sjdiN8I5sjfCN6I5wjfCOcI50jmyN8I50jeiOAI5wjhSOKI7ojoSPvI5gjkyO+I2IqZCMFJO8jZCPCIwUkbCO0I8cjzSN4I+0leCObI50jeCOdI+0lgCN/I7YjgiO4I7kjfyOCI7kjfyO5I7YjmCO/I5YjnSOcI84jgCO2I88jnCOAI88jnCPPI84juiOKI+0jjCPRI4ojiiPRI+0jmCPvI78jyiPfI+Ej3yPiI+Ej4yPkI+Uj6yPtI14kIiTxI6UjyiMeJMIj5SPkI1wr5SNcKwgkDSTpI0Ak6SPrI0Ak6yNeJEAkYir5IxckFiQcJB0k5yMfJOMjDSRAJCAkFiQUJBwkAyQqJCgkKiQpJCgkKiQrJCkkHSQcJCwkOSQuJC8kMSQyJDMkLiQxJDMkLiQzJC8kMSQ0JDIkJSQ1JDYkEiQ5JEYkAyQoJDwkAyQ8JBkkGSQ8JCUkLCQcJEwk4yNxJOQj4yMfJHEkRiQ5JEUkKCRHJDwkKCRIJEckKCQpJEgkKSRJJEgkKSQrJEkkHCRNJEwkTCRNJGskOSQvJEUkLyQzJE8kMyRQJE8kMiRRJDMkMiQ0JFEkMyRRJFAkUiRvJF0rRiRFJF8kSCRgJEckSCRJJGEkSCRhJGIkSCRiJGMkTCRrJGckSSRoJGEkRSQvJGwkLyRPJGwkbCRPJG0kTyRQJG0kUiRuJG8kUiRxJG4kQSRyJHAkciRdJHQkYCR3JHYkRSRsJF8kXyRsJGkkSCRjJGAkbCRtJHkkeSRtJHokaSRsJH0kbCR5JH0kfSR5JHwkfSR8JIIkaSR9JH8kYSRoJIUkZyRrJIQkaySCJIQkYyRiJPQlYSSFJGIkYiSFJIck9CViJIckUCRRJIgkUCSIJG0kbyRuJIskbiRxJIskiyRxJIwkbySLJIkkcCRyJI0kciR0JI0kjSR0JKIkcCSNJI8kXSRcJHQkdCRcJJAkYySRJGAkkSSSJHckYCSRJHcknySPJJ4kjySNJKEkjyShJJ4kjSSiJKMkjSSjJKEkoiSkJKMkoiSlJKQkpCSlJKckqySwKqokryS/JMckvyQHJccksyS0JLcktCS2JLckuyQPJb0kryS+JL8kwCTBJMIkwyTEJA0lxyTIJMkksyTKJLQksyTLJMokuyS9JMwkuyTMJM0kvSQPJc4kryTHJMkkryTJJM8k3yTgJOEk4STgJOIk4STkJOUk5STkJOYkjCXiKfYk9iTiKfgk+CT5JPYkFyX6JLYktiT6JLckyySzJPskwCT8JP0k/CT+JP0kwCT9JP8kwCT/JMEkACUBJc0kAiUDJQQlvyQFJQYl+iQJJbcktyQKJbMkCiULJfsksyQKJfsk/iQNJf0k/SQNJf8kASUnJbskASW7JM0kECUEJRElBCUjKhMlBCUTJRElFCVBJQYlBiVBJb8kvyRBJQcl+iQXJQklCSUKJbckCyUZJfskDSUaJf8k/yQaJcEkGiUnJcEkHyUgJSElJyUoJbskuyQoJS0luyQtJQ8lNiU3JTolOyU2JTolPCVrJT4lPiVrJSAlRiXaJEglSyVMJU0lOyU6JTwlOiVrJTwlICVrJSElISVVJVYlFyVEJXslWSVcJdQpTCVfJU0lTiVfJU8lTyVfJWAlYCVzJS0l6SpnJWglaCVpJWslbSXsJCElISXsJFUl2iTUJEglSCXUJFklWSXUJFwlSiVMJUslXyVzJWAlUyVSJYglaSVoJWclVSXCKVYlRCXCKXslRiUXJXsl2iRGJXslSiV8JUwlcyWSJTElZyXoJGkl6CTsJGslaSXoJGslkiX5JI8lwilVJewkmCWbJQQmmSSeJZQkniWdJZQkniWfJZ0lmSSbJKAlmSSgJZ4lnySeJKElnyShJaIloyWkJaUloyWlJcMlniShJKglniSoJaEloSSjJKkloSSpJaglqCWpJaolqCWqJawloSWoJawloySkJK0loyStJaklpCSnJK4lpCSuJa0lrSWuJa8lriWwJa8lqSWtJa8lqSWvJaolviW2JbElviW/JbYlwCXEJcIlwCXDJcQlwyWlJcYlwyXGJcQlpSXJJcolpSXKJcYlyyXMJc4lxiXPJcQlySXQJcol0iXTJaYq0iWmKsol2iWmKtgl2iXYJc4lziXYJU8r4CXOJU8rtiW/JeMlBCbrJVErBCZRKwMq8SUDKvIlYyT0JZEkkST0JZIkqySqJK4kFCa/Jb4l/CWYJQImACb/JQEmvyUDJuMlAyrxJQQm4yXxJfIlgiQnJoQkhSQrJockeiQNJnkk9CUOJg8mqiQRJq4kriQTJhQmFCYVJr8lvyUVJgMmfCQfJiEmfCQhJoIkKyZEJockRCYxJockhyQxJvQl9CUxJg4meSQfJnwkeSQNJh8mDyYOJjImMyY0JvwlNiY3JmEmAybxJeMlgiRBJigmMSZFJjImMSYyJg4mHyYNJrMmbyZLJgMmAyZLJvElTyZaJiUmJSZBJoIkKCZBJlImKCZSJkMmRCZFJjEmRCZWJkUmRSaoJjImMyaeJzQmYSYRJg8mFSZiJgMmYiZvJgMmAiZkJjMmBCZlJmwqJSZaJlEmUiZoJmkmbCZtJm4mcyZ0JnUmdiZ3Jm0meCZ5JnwmfCZ7JngmeCZ7JvcmjSZ/JnYmVyeNJnYmeSaBJoImeSaDJoEmiiZvJnQmiiZ0JosmjiaPJsImgyaRJoEmhibEJpEmlCaVJpYmlCaWJpcmiCaHJpgmlSaZJpomlSaaJpYmjSabJn8mQSZRJnwmQSZ8JnkmQSZ5JmgmQSZoJlImayaPJkUmRSaPJqkmRSapJqgmbSZ3Jm4moyZ1JmImdSZ0JmImYiZ0Jm8mpCbAJlgnpCZYJ6cmpCanJnEm9CUPJpIkkiSqJKomkiSqJnckdCSQJKIkoiSQJKUkiySMJIkkiSRYK28kbSSIJK0mbSStJq4meiRtJK4mriY0JnokeiQ0Jg0mDSZmJ7Mmgia7JromgiaRJrsmuia7Jr0mwSa/JsAmuia4JoImkSbEJrsmuybEJk4nxSZLJ04nvya9JtwmvybcJsAmuyZOJ70mziaYJtAmlyaWJtEmlybRJtAm1CbXJtAm0CbXJtYm2SbeJtwm3CbeJuEm3CbgJuIm3ibRJuYm0SaWJuYm2SbXJt4m3ibXJtEm5yboJukm6CbqJusm6CbrJukm7CbtJu4mbCfsJu4m8SYjJ/MmlSb3Jvwm/SaKJosmiib9JvMmIyf/JvMm8yb/JnwnBCfnJukmBScEJ1EmBCfpJlEmWiYBIwUnWia0JgEjlCb3JpUmeCb3JoMmeCaDJnkmaCZ5JoImaCaCJo8mcCakJnEmCycXJ/wm8yb9JvEm6SbrJrEnHycgJ7EnJSZRJkEmWiYFJ1EmIyclJ/8mJScmJ/8mKSdsJyUnBCcFJ/wnCScvJ3In/yYmJzEnMycxJzYnCScxJy8nOiczJzYnQCdDJwsnCycMJ4YmhiYMJ0knhiZJJ0onxSZKJ0snTiflJlAnUCflJlInUCdSJ9wmwCZWJ1gnVidXJ1gnpyZYJ1cnVyd2JlondiZbJ1ondiZtJlsnXCdxJqcmXSeoJqkmXSepJl4nXydxJlwnYSYPJqgmYSaoJl0nYSZdJ14nMiaoJg8mqiSSJA8mESaqJA8mmSSJJJsknyRgJ48kmSSUJFgrmSRYK4kkriatJmQnriZkJwcqByr8Ja4m/CU0Jq4mNCaeJ2YnNCZmJw0mbCfuJh8nHyfuJiAn7ibtJiAnBScBIwknPieYJ3YnSCg+J3YndieYJ3on/yZ+J3wnfCd+JxAjdid8JxAjtCa0Ij4nvCKDJ4InvCKCJ3wnvCJ8J7oiNieIJzonASO0JhQjSCh2JxEjaCrGIkYoyiJXKMAiVyhYKL4iVyi+IsAitCZoKrQiaCozJqAnfCZRJqEnfCahJ6MnpCelJ0AnpSfjJ0AnQCfjJ0Mn/SarJ6wn/SasJ/Em7SauJ68nFyeqJ/wmUSbpJqEn6SaxJ6EnICftJronICe6J80nrye6J+0mvSfNJ7En4yfEJ0MnFyfFJ8YnqyfyJ8knySfKJ6snqyfKJ6wnrCfKJ8snFyfGJ6onrCfLJyYrJivSJ8wnsSf3J9Un3iejJ9UnySfyJ8on0ifNJ8wn5ifoJ+cn5yfoJ+kn6SftJ80nxSfjJ+QnxSfkJ8YnyifyJ+YnyifmJ+cnyifnJ+knyifpJ8sn0ifpJ80n3ifzJ/Un8yfVJ/Un1Sf2J/Un9yf2J9Un1SfzJ94n7if4J/kn3yf4J/on3yf6J+En7if6J/gn/CcIKAQnBCcIKOcm/ycOKGwn/CcGKDQoCSgKKAsoLycfKCsoDigPKCsnbCcOKCsnUigfKFAo/yc0KBco/ycXKA4oCygaKBEoGigbKBEoHygcKCsoESgbKBAoICguKCIoCigkKBooGigkKCYoJygoKCkoHCgqKCsoLygkKAooNCgGKDEoMigzKDEoNiguKA4oNygvKAooCygKKBooGigmKBsoHygqKBwoNCgxKDMoMigxKAYoLiggKDMoMyhAKC4oJyhFKCgoRii0ImgqvyK+ItIixCKDJ7wi/yIBIxQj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UCNwK1MjdCsfCXMrHwl3K3Mrcyt3K3grHwl5K3creSt6K3crWyOVKnsrWyNdI5UqXSNeI30rXiN+K30rfiuvH30rdhevH34rkCqRKoErgSt7K5UqkCqBK5UqYSOVKl0jYiNhI30rYSNdI30rsh9iI68fYiN9K68f","ZQsxAeIAOgFrCx8AMwA1ADcAHgAfAE0KHgBNCjwAZwHsAFgAWADsAKYK7ACfACcLqQjQAEwBZwHKAOwAygDiAOwAqQhFANAA2AA5CtAAKgANAQgBKgAIASgAFwEDARkB/QAZATQLNQAzACQBMwAhASQBIQEiASQBAQEnAQMBAwEnARkB8wDiADEB7AAXAZ8AKAAIAfoAKAD6AC0BGQH9ABcB+gDsAC0BWAAUAHsBFAChC3sBoQshCHsBWAB7AUwBTAG4B6kI1QuhAZ8HAwJTAj0CkALvAxAEbQLoAzQDaQLgAnICdgKoA60CrgO5AygDKAPSAq4DiAJ+AncDaQIoA7kDTgOQAogCaQJ+AmsDfgLSAigDEQN3A34CNAPoA+4CcgJ+ApoDwwNOBSoEPwPuAuEC4QLuAugD4ALrA3IC7wPuAj8D/AM/A+ECuwPDA1AEuQNOBcMDUARpArsDaQJQBOACrgNGA+8DEAQQB9sGdwTYBjIHMgeLBHcEgwSQBBAEEATbBncEkAIiB/UD9QMiB5AE/APgAlIE9QOQBHYCLwRVBbkDewEeBUwBPQLtAQMC5wHtAT0C/AGqBZQFRgORBe8DRgPXA3IGewGoAZ4FrgPvAz8DEAcgBuwGqAdMAR4FHgUiBJQFsQKuA9ICqAOxAtICIgSeBV8FqAFTAp4FqAFkBVMCAwIJBesBBwWUBSIE5wGqBfwBUwKLBTsCOwKLBcMF5wE7AsMFUwJfBZ4FwwWqBecBqgXDBQAG3AUJBgAGQgbABQAGkQUgBu8DlAXABSAGdQYeBZQFHgV1BqgHkQVGA3IG1wNBCXIGugeoB3UGCQanCIYGEAfvAyAGmAaTBpsGnAbhBloHWgfhBvUG4QZrCPUGYhHNENAG0AbNENIQ2AbbBtoG2gbbBuEG4QbsBmsI2AaTBjIH2wbYBncE9Qa9BtAG0AbSEPUGogb3BlsH/gZbBwEH/gYBBwYHlgYGBwcH7AbhBhAH7wMQBxAEKgROBdMDgwR2ApcEgwQzB3YCiwQyB9cDMweoA3YC7AZTB2sIIAZTB+wGfwjQBr0GfwhiEdAG2wYQB+EGogZbB/4GqAdmB6AHqAe6B2YHZge6B8gJZgdqEZ8HZgeXEWoRZgfICZcRoQGsB6AHcgZBCboHugdBCcgJbwH2B+oHewFvAYgB6geIAW8BZAXnB6URZAWIAecHBQhACPYHIQihC/YHBQi7BEgH2gbhBpwGhQhrCFEHBgcBBwcHnAabBtoGmwbYBtoGhQhRB6AIQgYABlEHUQcABqAIFRKFCJ4IpwgVEp4IpwieCIYG1wO2CJMJvAjiCb0IyQi8CL0I1QjWCNAI1QiACeYIyQjeCN8IKAnhCOQIKAnkCPIJqgmSCeYI5giSCewJ6AkMCekJEQl0K/IJ8gl0KxsJyQgiCSMJvAhYEuIJKAnyCRsJPQnICVQJPQmdET4JPQlACZ0RVAnPCD0JtggoCpMJpAmiCZYGlgYECqQJkgmiCZgSogmkCZgS1AiECT0JqAnPCNQIzwhUCX0Jkwl9CUEJkgl9CZMJIwm2CbwIIwm8CMkI1ghnE9AImBJpE5IJ7An2CeYI9gnWCOYI5gjWCNUI5Ai9CMUJ5AjJCL0I1gjFCb0I1wOTCUEJ5AjeCMkI1gjiCWcTvQjiCdYI9gnFCdYI5AjhCN4I4QjeCd4I5AjFCfIJxQn2CfIJEAn0CQwJrRNbB/cGWwf7EAEHlgYHBwMKEQnyCfYJEQn2CewJ9AkOCgwJ5wmSCWkT6QkOCugJDgrpCQwJDgqSCegJkwbYBpsGmAYoCrYIkgmTCaIJMgeTBpgGWwpNCmsLawtNCh8ANwBkCmMKNwBjCjMAMwBjCiEBTQpLCjwAygumCo4KFACmCogLWAAnC0kKJwslC78KvwriAMoLygvlAM0KOQrlANAAvwprC+IAVApVCjgLVAo4CzkLRAs0Cy8LYwpkCk0LYwpNCyEBIQFNCyIBLgsvCycBJwEvCzQLJwE0CxkBbAslC1UKvwpsC2sLJwufACULVQolCzgL/QA0CyULbAu/CiULqQjVC0UAOQpFANULoQsUAI0LOQrVC8oLygt/Ec4LygvVC38RVA6gD2MMew8sDP4ODAxODqAPKw6wDKAMNw0UEQ8Nvgw5DhQRKw67DLAMbg2VDeoNlQ1uDVQNsAw3DYgM6AyVDWIN6AygDJUNlQ13DuoNkgywDJoNdw6VDdoNlQ2wDNoN6AxuDXoNDw0UEfQN9A3qDYgMiAzqDdoNiAzaDbAMVA4sDKAPbA5mD+oN6g14DgYO3QxzDXYNJA4iDjcRHg4kDlQPmw5UDyQOIg45ETcRqg6SDDoRkgyqDqcOvgwoDjkOKA6nDjkOkgynDigOzw5mD14O0hHcDlIRYwz+DvcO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2hjbGMMY1hjYGNwY3R2CGU4ZwxjbGGgZAhnOGIIZ0RgRGc4YxhgSGQYZChkLGQcZxBjDGGgZxhgwGRIZBxkLGTAZDBkVGRYZDBnNGBUZ2BgVGc0YzhgRGU4ZzhhOGYIZEhkwGc0dPRlAGTwZIhkfGfgdQBn4HTwZQBkiGfgdHxlkGfgdxBhoGaIZxBiiGUQZBx/4HaAZ+B1EGaIZERnNHVIZpBiqGaoYqhjNGbEZrRi2GbEYsRi2GdsZsRjbGbcYtxjbGb4etxi+HscezRnRGbEZsRnRGdoZ7Rm+HtoZzRmXG9EZ0RmXG74evxnMGRcaHRqXG80Zvh6XG8wZlBgtGpEYlBj/GS0ajRhgGrwajRiRGGAaMRpgGpEYZhyDHh0aMRr/GX0a/xkZGrAaGRq2GrAaZRrbFmYcHRplGmYcMRqMGmAafxtgGvsaRx9KH5QaoBqCGg4bghpqGg4bjBrQGlEbqBqsGvIaqBryGpQaMRp9GowaahqCGnkauBgZGv8Z/xmHGLgYvBqAHyoeYBplGrwayBrQGowaqxrRGuka6xrpGsga5xrvGvIa8hrvGvUarBrnGvIaMxsOGyQXDhvmFiQXfxsyF2AaYBoyF9cWgBodG18bgBpfG80afRrIGowaJxuQGqgajBr7GmAa+xo7G38bqxqoGlEb0RrIGukaXxvrGs0aSh9oG5QaXxsdG2gbGRppG7YavBodGoAfvBplGh0aexssGzMb5hYmFyQX5haXG2gcrhvXFi4XWRyTG7UbjBq6G/sauxuQGu8bLBvqGwEcLBt7G90b+xq6G/ob7xuQGt4b+hvdG3sb+hu6G+4bARz/G+8bARzqG/8bMxtCHPsafxs+HDwcfxs8HCQXfxs7G0ocPBxCHBIcPBwSHCQXVhxCHFcc+xo3HDsbahqXGw4bDhuXG+YWkRaoFokc5hzEFokW5hyJFrkc5hyoHMQWiRyoFpYc7B6RFokclhzcHIkciRzcHOwe7B7yHrkcuRxbFOYcqxzaHCgV9xz4HFsU8h7sHmUUWh04FTEd7B4EH2UUNx0kHVUeJB0lHVUeNx1NFjAdXhY9HeIY0BUkHeYV9xy4Hfgc2hz4HLgdcRTzHKEd2hy8HV8dvB33HOEdWx+yHdAV9xyUHaId4R33HKId8xwEH5wdYhafHVodlB10FKIdWx+8HbIdJB2yHSUd0B1eFpwd4BjiGD0d8xycHZgdmB3lGHQU5RiiHXQUJR2yHVIZpx3NHeAY3R1oGfEd4R2iHfYdoh3mHfYd5h2iHeUYghnbGNUY2xiCGWgZYhYcHZ8dhxi3Hs0ehxjNHrgYuBjNHsQevxm+HswZzRmAHx0agB+qGCoeKh6OH2gYaBiOHzce9Bc4HjseMBnLGEAeBxkwGT8enRnNHTAZWxanHeAYWxZVHqcdMxY5Fh4W4hicHV4W9h28HeEdaBndHbwdsRd8Hi8YzBmXG2oaYBrXFtsWaByXGx4aYBrbFmUaJR1SGQAezBlqGnkaeRoXGswZVhL0E+cTVhLnE+UT7xPwE1YSmR7vE1YSjyrpE+sTqB6pHqoeqx6nHqgeqx6oHqoehBerH6gehBeoHqceXh98HqsXLxh8Hl4f6RcvGF4f6Re3HjAY3B7QHrcexxe4GtweWx/QFTwVKBXaHF8dWxT4HNocnB3lGJgdnB0EH9AdCxkHHzAZBx+dGTAZoBmdGQcf4hj4HZwdHRQoFFsUZRR0FB8UWxRlFB8UbxU1FXEVMRXOFYMVqhVoFc4VVxZNFjMWDxZNFggWCBZNFgkWBRZQFu4VJxXvFLoUXx3yFDwf6B6KFP0U/RTpFLMUmBSzFIoU0RqrGlEbkBosG94bjBruG7obNxxKHDsb5hZoHOsW5hbrFugWNR0wHeYVYhZaHTEdJB3QFbIdNx3mFSQdpRfpF6kX3B7pF8cX6RfcHrcexB6+HrgYhBgsHqoYjB8sHoQY9xeGH4UY9xc3HoYfmx84HvcXmx87HjgeZRdoF5wfnx+kH8QSxBKkH7UftR+kH7QfqB+oHm4XbheoHqsfqx9/F6gSfxerH4IXuh+8CL8fvR++H78f3R/yH+Mf3R/rHyEg7x82IOsf8R/CKNoo3x84IMIo3R8hIDgg6x82ICYgsiCGIGggriCcIGYgfiCcIIYgwiBoIP4gSyD+IGggZiDxIK4g0yDCIPAg9SCyIMggtiBHKfQgtiD1IEcp/iDOIP8g+SACIbUhayEuITUh/yA3IUEhLiFaIVUhNSHxKHMhLiG1IQIhcyEsKZghCSk5KvYhICL9Ib8hICK/ISsi1SELIh8i8yFCKikiVipKKvAh/yHpIRwiHyILIkIqHyInItUh1SEnIi4iHyIJKSciwSiDImYogyK9KHoiZiiDIpoimiKDInoixCJ8J+kityL0InonwCLpIt8ifCffIukiFCMlIwUnJyOIJwUniCc0IxAjESM/I0coiCcnIzQjPCM/IxEjJyM/I00jVCPnCWIjjiNqIwQkbyNzI3gjcyN5I3gjeSOBI4IjhSODI4ojgyOII4ojiCOLI4ojkyOXI74jaiNrIwQkbyN4I+0leCN5I50jkyO+I2YqeCOdI+0llyOhI74jeSOCI88jeSPPI50jiyMjJIojiiMjJIUj4yNxJOUj6SOFI14kayMeJAQk5SNxJFornSPpI3Ak6SNeJHAkoSMEJE0kZir5I58qoSNNJL4jAyRJJEgkviNNJEwkLSQxJDIkLSQyJC8kMSQ0JDIkGySgKjYkAyRIJBskXyQtJC8kTCRNJGskMiQKKi8kMiQ0JAoqcSRvJForSCRJJIUkSCSFJIckTCRrJIQkXyQvJG0kLyQKKm0kcSSMJG8kSCR3JKAqXyRtJGkkbySMJJskcCRdJI0kcCSNJI8kSCSHJHcknySPJKEkjySNJKEkjSSkJKEkjSSlJKQkpCSlJK0qqySwKqokzyS+JMckviQHJcckuyQmKs4k/CTBJMIkxyTIJMkkyyTKJLQkuyTOJMwkuyTMJM0kzyTHJMkk3yQpKuEkVSXhKcMpfCXiKfgkFyW0JLYkACUBJc0kAiUDJRAltCTaJMskyyTaJNQk/iR8Jfwk/CR8JcEkASW7JM0kECUmKhElFCUHJQYlBiUHJb4ktCQXJdokESUmKukqwST4JLskuyT4JJIluySSJSYqOyU2JTclOyXhKSAlNyXhKTslICXhKSElISVVJQclfCX4JMEk4SlVJSElUiWIJekq4SnpKoglVSXDKQclFyXDKdokmCVVKwQmmySfJZQknyShJKwlmySlJcAloSSkJMoloSTKJawlpCStKsolqyS/Jf8pwCWlJcQlpSXMJcQl4CXMJf8pBCZVK+AlfCfgJf8pEya/JaskvyUDJv8p4CV8JwQmbSQNJmkkqiQRJqskaSQfJoQkhCQyJockaSQNJh8mAyZ8J/8pYiZ8JwMmHyZSJoQkhCRSJjImUiapJjImVihmJ/wlXicRJjImvyViJgMmQyeDJnwmjSaLJm0m8SZiJosmhiZOJ7smUiboJnwmUiZ8JoMmbSaLJmImcSa/Jo0mhyQyJnckXSSlJI0kbST8JQ0mDSZmJx8muyZOJ7om1ibmJtwm3CbmJiQr1iaXJuYmFyfxJosm8SYlJ3wnTya3IgUnQyeVJoMmUiaDJromUia6JqkmHyboJlImTyYFJ+gmiCclJ3InhiaVJpgmuibjJtwmvyZWJ40mXydxJo0mXicyJqkmqiR3JDImESaqJDImViv8JW0k/CVmJw0mKyftJugmJScJI3wnfCcJIxAjBSe3IhQjtyJ6JxEjVyjSIsAibipWKMAifCboJqEnpCfjJ0MnFyfjJ+QnFyfpJ/Em8SbpJ+gm3id8JvYnFyfmJ+kn6SftJ+gm3yf5J+En7ifhJ/kn/Cc0KAUnBSc0KOgmJScqKHInNCgmKCsnwCK2Im4qESNHKLciKydTKDQoVyh8J8QifCdiJvEmmiKFKHMoeyLxIIUogyLCKL0ocyizKMEorijEKHMorij0IMQo2ijCKN8oziB/Kf8g/yA1KfEo5yhzIZghfyk1Kf8g0yDnKPwo5yiYIRkpRynEKPQgFSkvIisiBSmbKScpLiInIhkpKyIZKSwpmCEsKRkpNSkrIvEoFSl/KS8iOiBrKUAgwijEKN8oRynfKMQoGSlyKeco5yhyKfwoRynAKd8oNiDEKTog/ChyKcApuynlKQkpxCmWKTogJymbKeEkJynhJCkqCSnlKRkpcikZKVkqaSmzKTYgsynEKTYgmykvIn0pdCk6IMkpOiCWKeEpxCmzKdwp2CnYJMApxCnhKZYpyyTUJMMk1CR8JcMk2CnxJNgk2CTcKbMp+CS7KZIl8STYKcUpJyIJKRkpdySqJKUkdySlJKAqqyT/KbAq/CVWK5glmCVWK1UrCiqbJG0k4SMbKlorayMbKuEjJiogKs4kHyomKgMlJioQJQMlkiWIJVIlHyJKKvYhQiocIukh8CEgIlYqLyKbKQUp/CWYJVYoTyZuKrcimCUEJlcoBCZ8J1coGSnlKVkqXidiJr8lEyZeJ78lvAh8Kr0ffCp9Kr0fvAi9H78fuB+8CLofvAiIKokqvAiJKosqvAiLKo0qYCOTKmIjMiuZKmYqZiqfKjIrnyojJDIrGyRIJKAqsSqoKsolIyReJIUjziC7KH8p0yDwIOcoziDxILsowihDILsouyhAIJspQCB0KZspuyibKX0pdCnJKZsp4SSbKckpLiFrIbUhvSjxIHsi3x/CKPEfNyH/IPEoQSEuIQIhCSn2ISkiuCDxIM4guCDOIP4ghiC2IPEgeyKFKJoi8SCnIIYgyCCyIGgggya7JromhiaYJk4nlyaVJuYmnSbmJpUmoSfoJvYnfCahJ/Yn/CdyJzQocicqKDQoFCM/IyUjwCLSIuoitiLAIt8iNiSgKl0koCqlJF0kqiSwKvkpVittJJskbySbJBAqbyQQKlorbSvtJVorbStaKxsqEQl3K3QrEQl5K3crVCNiI1oj5wl+F2IjgStaI2IjkyqBK2Ijsh9iI34X"],Fluted_satin_skirt:["AwAEAAUAFgAXABgAHAAYABsAJQAmACgALAABAAAAAAABAC8AAAAvAAMAAwAvAAQAFgAUABcAHAAbAB0AIQA7ACAAJQAjACYALABcAAEALwBDAAQABABDAHgADgALAFUAEQAOAEcAFwAUAHMAMwAfAGsANgBMADgAIQBNADsAIwAgAFAAIwBRACYAKAAmAFsABAB4AGgABABoAAUABQBoAAcARwBWABEAEwARAFcAEwBXABQAFwB0ABgAGAB0ABsAHQAbAB8AMwBLADYAJgBRAFsAAQBcAG4ABwBoAEUABwBFAAsACwBFAFUAVQBHAA4AEQBWAFcAVwBpABQAFABpAHMAFwBzAHQAGwB0AGEAGwBhAGoAGwBqAB8AHwBqAGsAawBLADMANgBLAEwAOABMAE0AOABNACEAOwBNAFAAOwBQACAAIwBQAFEAKABbAGwAKABsACsAKwBsAD4APgBsAGYAWwB+AGwAaQBXAHMAQwCBAHgAVQBFAKsAYQB0AJAAeACGAGgAaADTAEUARQDTAKsAVQCDAIoAVQCKAEcARwCKAIsARwCLAFYAVgCLAIwAVgCMAFcAVwCMAI0AVwCNAI4AVwCOAHMAcwCOAHQAYQCQAGoAagCQAJEAagCRAGsAawCRAJMAawCTAEsASwCTAJQASwCUAEwATACUAE0ATQCUAJUATQCWAFAAUACWAFEAXACXAG4AAQBuAKIAeACBAIYAVQCbAIMAjgCcAHQAdACcAJAATQCVAJ0ATQCdAJYAWwBRAJ8AWwCfAKAAWwCgAH4AbACqAGYAbgCXAKIAAQCiAC8ALwCiAEMAqwCbAFUAjQCMAKUAjQClAI4AkACcAKcAkACoAJEAkQCoAKkAkQCpAJMAfgCgAIUAfgCFAGwAQwCiAIEAgwCbAK0AgwCtAIoAigCtAKQAjACLAK8AjACvAKUAjgClAKYAjgCmAJwAnACmALAAnACwAKcAkACnAKgAkwCyAJQAlACyAJUAlQCzAJ0AnQCzALQAnQC0AJYAlgC+AFEAnwBRAM4AhQC3AGwAbAC3AKoAiwCKAK8ApQCvAMoApgClAMoAsAC6AKcAqACnALsAkwCpALwAkwC8ALIAlQCyALMAtAC+AJYAnwDOABwBnwAcAaAAigCkAMEAigDBAK8ApgDKAMsAqAC7AMQAqADEAKkAqQDEALwAhQCgALcAwQCkAMkAwQDJAK8ApgDLALAAugC7AKcAoAAcAc8AtwCgAOAAlwAFAaIAqwDTAO4ApADVAMkAygCvANcAsADLANkAsADZALoAuwDaAMQAxADbALwAvADbANwAvADcALIAsgDdALMAtACzAN4AtADeAL4AvgDfAFEAtwDgABMBqgC3ABMBlwDjAAUBogAGAYEAgQAGAYYAqwDuAJsAmwDlAK0AygDXAMsAywDXANgAywDYANkAxADaAOYAxADmANsA3ADdALIAswDdAOgAvgDeAN8AUQDfAM4AoADPAOAABQHrAKIAogDrAAYBhgAtAWgAaAAtAe0AaADtANMAmwDuAOUA1QD8AMkAyQDwAK8ArwDwANcA1wDxANgA2ADzANkA2QDzALoAuwC6APQAuwD0ANoA2gD2AOYA5gD2ANsAhgAGAT0BrQAHAaQApAAHAS8BpAAvAdUAyQD8APAA1wDwAPEA8QD9ANgA2AD9APMAugDzAP8AugD/APQA9AAAAdoA2gAAAfYAzwAcAQIBqgATAdEArQDlAAcB8AD8AAgB9gANAdsA2wANAdwA3QDcAOgAswA5Ad4A3gAkAd8A3wBbAc4A6wAVAQYB7QAWAdMA7gByAeUA/QAYAfMA/wDzADMBswDoADkB3wAkARsB3wAbAVsB0QATAUMB4wAfAQUBhgA9AS0B0wAWAe4A1QAvAfwA8wAYASEB/wAiAfQA3AANASMB3gA5ASQBzwACASUBEwFPAUMBBQEfASgBBQEoASkB6wAFARUBBgEVASwBBgEsAT0B7QAtARYB5QByAQcB/AAxAQgBGAH9ADIBMwE0Af8AAAH0ADUB9gAAATYB3AAjAWoB6ADcAFYBzwA6AeAA4AAmAVwB4ABcARMBEwFcAU8B4wA8AR8B/AAvAUoB/ABKATEBCAExAT8B8wAhATMB/wA0ASIB6ABWATkBWwEbAUABzgBbARwBAgEcAUEBAgFBASUBzwAlAToB4AA6AU0BFQFGASwBLAFHAT0BBwFJAS8B/QALATIBJAE5AUsBOgElAUwB4ABNASYBJgFOAVwBBQEpAVABBQFQARUBFQFFAUYBLAFGAVEBLAFRAUcBBwFyAUkBLwFJAVMBAAE1AVQBVgFXATkBOQFYAUsBJAFLAVkBJAFZARsBWwFAAZ8BHAFbAUEBQwFPAV4BHwFfASgBKAFfAWABKAFgASkBFQFQAUUBPQFHAWIB7gAWAWQBCAE/AWUBCAFmAfAAGAEyASEB9AAiAWgB9ABoATUBNgGGAfYA3ABqAVYBOQFXAVgBGwFZAW0BJQFBAW4BOgFMAU0BPAFfAR8B7gBkAXIBSgFzATEBCAFlAWYB/QDxAHQB/QB0AQsBVgFqAXUBQAEbAW0BJQFuAUwBTQFMAZIBTQGSASYBJgGSAcIBJgHCAU4BTwGTAV4BPAF7AV8BKQFgAYsBUQF/AUcBRwF/AYABRwGAAWIBLQE9AYEBLQGBARYBFgG1AWQBSQGDAVMBLwFTAYQBLwGEAUoBIgGZAWgBDQH2ACMBSwFYAYcBSwGHAVkBQwFeAYoBYAFfAYsBRgGMAVEBcgGNAUkBUwGDAY4B8ABmAR8C8AAfAvEAWQGqAW0BQQGRAW4BTwFcAZMBUAEpAZUBUAGVAUUBRQGVAYwBRQGMAUYBSQGNAYMBUwGOAYQBMQGWAT8BNAEzAZcBaAGZATUBagHLAXUBVgF1AZsBWAGeAYcBQAFtAZ8BQQFbAZEBbgGrAUwBXAFOAbMBUQGMAX8BPQFiAYEBagEjAQACkgFMAasBFgGBAawBcgFkAa0BIwGvAQACVgGwAVcBVwGwAbEBWQGHAaoBXAGzAZMBXgGTAYoBFgGsAbUBtQG2AWQBjgGDAbgBjgG4AbkBjgG5AYQBcwHUATEBMQHUAZYBZgFlAR8CAAFUAbwBIwH2AK8BdQHLAZsBVgGbAbABVwEjAlgBbQEkAp8BqwHBAZIBTgHCAbMBlQHEAYwBjAHEAcUBjAHFAX8BdAHGAQsBCwHHATIBlwHIATQBIgHJAZkBmQHKATUBagEAAssBWAEjAp4BWwGfAc4BWwHOAZEBewHPAV8BKQGLAQUCYgHTAYEBcwFKAdQBCwHGAccBMgHVAacBMgGnASEBhwHXAaoBkgHBAdkBXwHmAYsBIQGnAfsBIQH7ATMBNQHKAd8BbgGRAUUCqwFuAUUCkgHZAdoBkgHaAcIBwgHwAbMBkwGzAeMBkwHjAYoBXwHPAeYBgAHoAWIBmwHLASICVwGxASMChwGeASwChwEsAtcBbQHNASQCswHwAeMB5gHxAYsBKQEFApUBlQHyAcQBYgHoAdMBgQHTAUACgQFAAqwBjQFyAfUBjQH1AYMBlgH3AT8BPwFYAmUB8QAfAuQC8QDkAnQBdAHkAsYBMgHHAdUBNAHIASIBNgErAoYBhgErAvAC9gCGAf8B9gD/Aa8BnwEkAhoCqwFFAsEB2QHBAXUC8AHCAT0CgAEGAugBrAFAArUBgwEHArgB2QF1AgsCtgFBAmQBuAEHArkBhAG5AVcChAFXAkoB1AEPApYBpwEQAvsBIgHIAckBmQHJAVkCsQGwARIClQEFAvIBfwFJAoABgAFJAgYCxwEXAhgCMwH7AZcBrwH/AQgCqgHXARkCqgEZAm0BnwEaAs4BxQF3An8BrQFqAnIBSgFXAnsCrwEIAgACAAIIAkICngEjAiwCBgJJAiYCZAFBAq0BgwH1AScCgwEnAgcC1AFKAQ8CDwL3AZYBVAE1ATsCAAG8ASsCAAErAjYBkQHOAS0C2QELAhsD2QEbA9oBwgFHAj0C4wEIA4oBxQHEAXcCtQFAAjQCtQE0ArYB9QFyAWoCxwHGARcCmQFZAjkCmQE5AsoBVAE7ArwBLAIjAt0CkQEtAkUCiwHoAgUCtgE0AkECpwHVARACAAJCAssBywFCAiICbQEZAs0BGgJEAs4BwQFFAnUC2gFHAsIB4wHwAUgCfwF3AkkCBgImAugBSgF7Ag8C9wHUAj8BHwJlAVgC+wEQAv8CmwEiAk8CmwFPArABIwL0At0C2gEbA0cCBQLoAlYCxwEYAtUBygHXAt8BNQHfATsCLAL1AtcB4wFIAggDzwE1A+YB8QEjA4sB0wHoASUD9QFqAi0DvAE7AisChgHwAv8BsQESAgEDsQEBAwIDsQECAyMCLALdAvUCPQJHAmYC8AE9AkgCZwKKAQgD9QEtAycCBwIuA7kBWAI/AR0DGAIXAv4C1QEYAm4CWQLmAjkCIwICA/QC1wEoAxkCzgFEAroCzgG6Ai0CLQK6AkUCSQJ3Al8CSQJfAiYC6AF4AiUD0wElAwkD0wEJA0ACuQEvA1cC1QFuAhACEAJuAv8C1wH1AvYCCwJ1AvgCCwL4AhoDBQI5A/IBBwInAi4D+wH/AtYC+wHWAm8C3wE7AzsC/wEmAwgCsAFPAgADsAEAAxICzQEZAgUDSAI9AhID8QHmAdEC8QHRAiMDiwEjA+gCDwJ7AjMDGAL+AokCGAKJAm4CbgLrAv8ClwGuAsgBygE5AtcCQgIIAtoC1wH2AigDzQEFAyQCCwIaAxsDRwI/A2YCxAHyASwDJgKQAugBNAJAAtMCNALTAkECQQLTAgoDrQHpAmoCJwItA0EDLwO5ATcDVwIyA3sCewIyAzADHwJYAuoClwH7Aa4CyAHtAskB3wHXAjsDCAIOA9oCQgLaAiICJAIFA/cCRAIQA7oC5gE1AxMDBQJWAjkDxAEsA3cC6AGlAngCVwIvAzIDewIwAzMD9wEVA9QCPwHUAh0DWAIdA+oCHwLqAqoCHwKqAhcDHwIXA+QC+wFvAq4CyAGuAh8DyAEfA+0CyQHtAu4COwK0AisCGQIoA94CGQIEAwUDJAL3AhoCGgLgAkQCRQK6Aj4DRQI+A3UCdQK8AvgCCANIAhIDVgLoAjkD8gEcAywDXwJ3AuECJgJfApACJwJBAy4DuQEuAzcDDwIzA/cBxgHkAhgDyQHuAlkCOQLmAtcCOwI7A7QCKwK0AjwDKwI8A+cCKwLnAvACJgP/AfECCAImAw4DIgLaAtsCIgLbAk8CTwLbAicDTwInAwADEgIAAwEDGgL3AuAC8gE5AxwDXwLhApAC6AGQAqUCQAIJA0ADQAJAA9MCQQIKA60BrQEKA+kC9wEzAxUD/wHwAvECGQLeAgQDRALgAhADPQJmAisDPQIrAxID9wIPA+ACiQLrAm4CagLpAi0DiQL+AusCxgEYAxcCtAINAzwDvAJ1AhEDvAIRA/gC5gETA9ECtAI7Aw0DEAMpA7oCdwIkA+ECRwIbA0MDdwIsAyQDPgO6AjEDugIpAzEDWQLuAuYCdQI+AxEDRwJDAz8D9wIFAw8DqgLqAhcDFwIYA/4CGwMaA0MD","AABDAAUAEQALAEcANgAfAGsAKwAjAFsABQBDAGgABQBoAAcARwBXABEAEQBXABYAFgB0ABwABwBoAAsACwBoAFUAVQBHAAsAVwBzABYAFgBzAHQAHACRAB8AHwCRAGsANgBrAE0ANgBNACEAIQBNAH0AIQB9ACMAKwBbAGwAKwBsAD4AHAB0AKgAQwCGAGgAVwBHAIwAVwCMAI4AVwCOAHMAcwCOAHQAHACoAJEAawCRAJMAawCTAE0AAAAsAOMAjgCwAHQAdACwAKgAbADRAD4AAADjAEMAaADuAFUAVQDuAK0AVQCtAEcARwCtAKQAjABHAK8AjACvAI4AkwC8AE0ATQCzAH0AfQC+ACMAWwAjABwBWwC3AGwAbAC3ANEAjgCvAMoAsADzAKgAkwCRALwATQC8ALMAswC+AH0ARwCkAK8AqADEAJEAkQDEALwApADJAK8AjgDKALAA8wDEAKgAWwAcASUBtwBbAOAAaADTAO4ArwDJAPEArwDxAMoAsADKAPMAxAD2ALwAvAD2ANwAvADdALMAvgDfACMAtwDgABMB0QC3ABMB4wDrAEMAQwDrAIYA7gAHAa0A3ADdALwAIwDfABwBWwAlAeAAKQHrAOMAhgAtAWgAaAAtAdMAxADzAP8AhgDrAC0BrQAHAaQApAAHAckAygDxAPMA/wAAAcQAxAAAAfYA8QDJAD8BswAkAb4AvgAkAd8A3wBbARwB7gBkAQcB8QAYAfMAswDdACQB3wAkAVsB0QATAUMB4wA8ASkB0wAWAe4A8wAYAacB6wApAUUB0wAtARYBGAHxANUB8wAiAf8AAAH/ADUB3ACvAcsB3QDcAFYBJQE6AeAA4ABOARMByQAHAUoB3QBWASQBJQEcAVsB4AA6AU0B8QALAdUB4ABNAU4B6wBFAVEB6wBRAS0BVgGxASQBPAFfASkBKQFfAQUC7gAWAWQBPwFmAfEAGAHVAacB/wAiATUB3ADLAVYBJAGxAYcBSgHUAckAPwFYAmYB8QB0AQsBTgFNAcIBEwGTAUMBLQFRAQYCLQEGAtMBLQHTARYBFgG1AWQBBwGNAY4BBwGOAUoBIgGZATUB3AD2AK8BJAGHAW0BZAGNAQcBTQHZAcIBIgHzAG8CJAFtAVsBEwFOAZMBFgHTAbUBAAHxAvYAVgGwAbEBAAE1ASsCsQH0AocBbQEZAlsBTgHCAZMBRQHEAVEBCwEYAtUBbwLJASIBIgHJAZkBPAE1A18BCwF0ARgChwHXAW0BTQE6AdkBpwFvAvMAJQFbAUUCOgElAUUCXwE1AxMDVgHLAUIChwEsAtcBKQEFAkUB0wFAArUByQDUAj8B8QBmARcD8QAXA3QBAAErAvEC9gDxAq8BWwEZAkQC2QE6AUUCSgGOAXsCmQHJAeYCRQEFAsQBUQFfAgYCbQHXARkCWwFEAs4BxAFfAlEBywGvAUIChwH0AiwCjQEuA44B1AHUAskAkwEIA0MBjQFkAS0DGAJ0AQwDLAL0At0CWwHOAUUCkwHCARIDSgF7AtQBbwKnAesCVgFCAicDVgEnA7ABLAL2AtcBkwESAwgDXwEjAwUC0wEGAngCsQEBAwIDsQECA/QCLALdAvYCwgErAxIDjQEtAy4DWAI/AR0DGAIMA/4C1QEYAusC1wH2AhkCzgFEAikDzgEpA0UC0wF4AtIC0wHSAkACjgEyA3sC1QHrAqcB2QFFAhED2QERAxoDBQI5A8QBNQE7AysC8QImA68BsAEnAwEDsAEBA7EBXwETAyMDBQIjAzkD1AF7AjMDGAL+AusCNQGZATsDQgKvAdsCwgE/AysDXwLhAgYCtQFAAtMCtQHTAgoDZAEKAy0DZgFYAh0DrwEmA9sCGQIEAw8DRAIPAykDxAEsA18CewIyAzMDPwHUAh0DZgEdAxcDyQFvAu4CGQL2AgQDGQIPA0QCRQIpAxEDjgEuAzID1AEzA9QCdAEXAwwDyQHuAuYCmQHmAjsDKwI7Aw0DKwINAzwDKwI8A/ECQgLbAicDxAE5AywDBgLhAngCQALSAtMCtQEKA2QB2QEaA8IBwgEaAz8DXwIsA+EC"],"Studio_warm-up_jacket":["AAABAAIACwAHAAEABwACAAEAsACQAjkAOQCQAhMAEwAXABgAFwA2BBgAGAA2BD4ACwAOAO0DAAACAE4ADgA/ABsADgAbACMAAgAkAE4AAgAHACQACwDtAwcALAAuAC0ARwAqAC0AKgAsAC0AAAAuAAEACwABAC4ACwAxAA4AMQALAC4ALAAxAC4AIwAzAA4ADgAzAO0DAACEAC4ADgAxAD8ALAA/ADEAKgBHAD0AQQA9ABMAGABBABMAPgBBABgAGgA/AD4AGgAbAD8AKgA/ACwAPgA/AEEAQQA/ACoAKgA9AEEARABFADkAEwBEADkAPQBEABMAPQBGAEQARwBGAD0ATgBJAAAAAABJAHcAUABOAE0AUABJAE4AUQBQAFIAUgBQAE0ATQBUAFIAUgBUAFUAUgBVAFcAUgBXAFEARQBaAK4AWgBcAK4AXABfAF4AJgJeAF8AZgBjAIUAXwCAACYCgABYAiYChQBYAoAAVwBmAFEAJACKAE4AigBrAE4ATQBOAFQATgBrAFQAVQBUAGwAdACHAHMAdwB0AHMAdwCEAAAAUQB8AFAAfAB3AFAAdwBJAFAAVwBVAGYAZgBVAKkAdAB3AHwAhQB8AFEAUQBmAIUAsAA5AEUAWgBFAH8AXwBcAIAAfwBcAFoAdAB8AIIAhwB0AIIAggB8AIUAggCAAH8AgACCAIUAfwCAAFwARQCGAH8AhwCCAH8AhgCHAH8AkACRAJIAtACUAJAAlAC0AJUAigCZAGsAowAaAp8AGgKgAJ8AowCfAKUAkACUAJEAawCnAFQAVQCoAHsAVQB7AKkAZgCpAGMAXgCuAFwAXgCrAK4ArgCwAEUAsgBjAKkAkgCzAJAAtwDLALoAtwC8AMsAvgDAAMEAwQDAAMIAwQDCAFICUgLCAMQAvADGAMkA+QDLAM4A1wCyAtYA1gCyAmECYQJdAtYAMwLeAM4AzgDeAN8AvADJAOQA5AD+AFAC8QDpAPAAyQD4AOQA7gD+AOQAUAL+AAABxgDEAPgAxAAKAfgAxgD4AMkAAAETAUgCAAEQARMBSAITAfAA8QDwAAQBBAEFAfEABgEIAcAACAEJAcAACgELAfgA7gAMAQ4B7gAOAf4AAAH+ABAB/gAOARAB+AALARQB+AAUAQwB+QD6AC4BGQEaAfwAGwH1AVUCFwE0AeAALgH6ACIB+gD8ACIBJAEyARkB9QEbATgBNAFDAeAAIgH8ABoBGQEwARoBMgEwARkBMgFbATABUQE0ARcBIgFjAS4BIgEaAT4BGgEwAVkBGwFDAUUBGwH9ATgBQwE0AVEBUQEXAeUBFQEuAWIBIgE+AWMBWwFZATABQwFRAUUBFwFiAeUBLgFjAWEBPgFVAZEBGgFVAT4BGgFZAVUBMgFdAVsBMgE4AV0B/QFFAV4BRQFRAYIBLgFhAWIBPgGRAWMBZQFmAX4BrgFtAW4BZQF+AW0BZQFtAa4BdAF1AWEBdAFhAakBcgG4AXwBcgF8AXAB+wEMAoEBbQF+AfoBawH8AZMBfAGNAYIBcAHlAXIBeQGRAWYB/AFrAW4BbgFrAa4BjQF8AZMBggFwAXwB5QF1AXIBeQGpAWEBrgFrAbABkwG2AWsBkwF8AbYBZgG7AXkBeQG7AakBZQG7AWYBZQGuAbsBsAFrAbEBawG2AbEBuAFyAcYBrgG+AbsBuwG+AbQBrgGwAb4BfAG3AbYBfAG4AbcBsAHBAb4BsAGxAcEBtgG3AbEBxgFyAeEBdAGpAcgBqQG7AdIBuwG0AcoBvgHVAbQBvgHMAdUBvgHBAcwBtwHOAbEBtwG4Ac4BqQHdAcgBuwHKAdIBygG0AdIB1QHSAbQB2AGxAc4B2AHOAZkBuAHGAc4BzgHGAeEBdAHIAZ4BdAGeAeEBqQHSAd0BzAGXAdUB2AGZAcwBzgHhAeAB1QGXAeIBmQHOAaIB1QHiAdIBzgHgAaIB4AGcAaIB4AHhAZwB4QGeAZwB3QHSAeMB4gHjAdIBRQH9ARsBsQHYAcEB2AHMAcEBmQGXAcwB7gD4AAwB5AD4AO4A+QC6AMsALgEVAfkA4QFyAXUB7QHmAeoB6gEKAu0B+gD5AM4A8AHfAPEB8AHOAN8AVQL1AbEAVQKxAHsADAL7AfoB+wFuAfoB/QH8AfsBXgGTAf0B/QGTAfwBXgGCAY0BggHlAXABAQLOAMsAyQIGAcAAbACoAFUAVQJDARsBBQIcAlMCtwCWAAgClgC3AFMCCgJTArcACgK3ALoAYwGRAWEBkQFVAX4BVQFZAQwCWQGBAQwCXQGBAVsBWwGBAVkBXQE4AfsBOAH9AfsBRQGCAV4BlgCbAJUAEAIIApYAEAK8AAgC5AABArwA6QARAhICIQKgAI4AIQKSAKAAkgCfAKAAkQCfAJIAkQClAJ8AvAABAssAlgBTAhwClgAcApsAmwAcAhgCowCnABoCowAYAqcAGAIcAqcAbABUABwCowClAB4CowAeAhgCGAIeApsAkQCUAKUAlAAeAqUAlQCbAB4CwgDAAAoBwgAKAcQACwEKAQkBwAAJAQoB4ABVAuYB/ADOAPAB+gDOAPwA4ADmARcB5gHtARcBXQH7AYEBUQHlAYIBVQEMAn4BfgEMAvoBkQF+AWYBYQGRAXkBkwFeAY0B/AFuAfsBbQH6AW4BBQKoAGwAjgCgAIoAoAAaApkAGgKnAGsAUwIKAuoBCgK6AO0B8QEkAiUCJQIkAiYC8wElAlgCJQImAlgC9QHzASoC8wFYAioC9QEqArEA5gFVAqgAVQJ7AKgAvgCzAJIALwK+ACECIQK+AJIA1wDWANoAMQJdAjMCMQIzAjYC1gBdAjEC1gDZANoAMQLZANYA2QAxAjkCMQJFAjkC8AATAQQB2QDQANoA0AASAhECEgLQADwCRgI8AkUCPAI5AkUC2QA5AtAAOQI8AtAAQAJCAkYCQgI8AkYCPAJCAhICEgJCAkACEgJAAukAQALwAOkAMQI2AkUCQAJIAvAANgIzAs4AQAJGAk8C5ABQAgECUAJLAgECRgJLAk8CSwJQAk8CSAJQAgABTwJQAkACUAJIAkACzgBLAjYCFwHtARUBwQCzAL4AwQBSArMAUgK0AJAAUgKQALMAxADGAFICxgAQArQAxgC0AFICtwAIArwAugD5AO0BFQHtAfkAFQFiARcBYgFhAeUB5QFhAXUBdQF0AeEBvAAQAsYAEAKWALQAlgCVALQAlQAeApQA6gGoAFMC4ABDAVUCOAEyASQBAQJLAs4ARQI2AkYCRgI2AksC6gHmAagAqAAFAlMCbAAcAgUCigCgAJkAGgJrAJkApwAcAlQAsQCpAHsAKgKyAKkAKgKpALEA9QE4AfMBKgJYArIAsgBYAmMAYwBYAoUAOAElAvMBOAEkASUCJQIkAfEBJgIkAl4AGQHxASQB8QHeACQC3gCrACQCJAKrAF4AXQKuAKsAsACuAGAC8AEZAfwAGQHwAfEB3wDeAPEB3gAzAqsAMwJdAqsArgBdAmECsgJgAmECYQJgAq4AZQJiAooAaQJqAmsClwKYAnACcwIHAHQCZwKBAoAC/gMABIUC/gOFAn8CAAR6AoUCawJqApgCeQKIAnoCZQJzAv4DcwJ0AosCIwAbAI8CFwATABQEkAKwAJICjwIOBCMAmAKXAqsCmgLVA58CogLKAqACogKoAsoCpwKoAqsCnwKsAq0CrQKuArAC1wC5ArIC1wC1ArkC2gC2ArgCuQK1AroCuwLHAyoDwALVAsMCpwK/AsUCwwLVAsUCwALWAtUCwACgAskCoALKAskCzQKoAs4CzQLOAt8CpwLFAqgCqALFAs4CHgTpAuYCHgTmAtYCyQLKAtwCygLfAtwCxQLjAs4C1QLkAuIC1QLWAuQC1gLmAuQC3wLsAtwCzgLsAt8C7gLsAs4C4wLuAs4C7wLwAg4D0wL0AvUCuwIOA/ACDgP2Au8C9QIMA/sCuwIqAw4D+wIMAw0DrAL3AwcDrAIHA64CBwMIA64CrgIIA9MC0wIIAwkD0wIJA/QCKgMRAykD9QITAwwDDAMTAyUDDQMnAxEDDQMMAycDDgP3A/YCBwP3A8sDCQM5AxMD9QL0AhMD9AIJAxMDBwM+Az8DBwM/AwgDPwMJAwgDCQM/Ay0DCQMtAzkDJQNmAwwDDANmAycDJwNmA2kDJwNpAygDKAM1AykDKQM1AyoDKgM1Aw4DJQMTA2QDJQNkA2YDDgM9A/cDLQNAA0EDLQNBAzkDEwM5A2QDQwOgA0UDSAOOA3cDSANiA44DYgPkA44DVAO1A1cDQwNXA6ADiQNdA1wDiwN4A1wDiwNcA10DYANfA/gDYgNmA2QDZwNoA2kDQwNFA18DRQPkA18DYgNIA2YDdwNoA2cDaANcA+YD5gNcA3gD5gN4Az0DeANUAz0DVwN0A8sDiANoA3cDiAOJA2gDiQNcA2gDVANXA8sDVwNDA3QDRQOOA+QDiwOMA3gDoANXA40DjgOPA3cDkAOmA4gDiAOmA4kDpwOJA6YDiQOnA10DXQOnA4wDXQOMA4sDjAOpA3gDeAOVA7UDtQOCA1cDVwOCA40DjgNFA5kDmQNFA6ADjgOZA48DjAOnA6kDoAOsA5kDmQOQA48DmQOkA5ADjQO3A6ADoAO3A6wDrAOtA5kDmQOtA6QDrQPBA6QDwQOwA6QDpgPDA6cDrAO3A60DuQPBA60DugOwA8EDpgOwA7oDpgO6A8MDqQOnA8IDqQPCA5UDjQOCA7cDtwPEA60DxAO5A60DfAPBA7kDpwPDA8IDxAO3A4IDxAN7A7kDugPFA4UDugOFA8MDwwOFA4YDwwOGA8IDggN7A8QDewN8A7kDugPBA8UDxQPBA3wDfgPCA4YDJwMoAxEDEQMoAykDSANnA2YDZgNnA2kDdwOQA4gDdwOPA5ADpAOmA5ADpAOwA6YD4wLVAuICxQLVAuMCvwLDAsUCnwLVA6wCywM+AwcDDgPmAz0DeAOpA5UDlQN+A7UDlQPCA34D0gPVA88D1wOuAtgD1wPYA9kD+wIHBNsD4QPHAzMA+ANfA+QDYAN0A18D6gN5ApoC6gOaAp8C7AOdAp8CvgCgAsAA3AIGAckC7QMzAIwCKgPHAxEDjAI0BO0DNATwA+0DaQJrAvMDmgL2A9UDBwDtA3QCZQIHAHMCJAAHAGUCJABlAooAywN0Az4DPwM+A3QDPwN0Ay0DLQNgA0ADQANgA0EDQQP4AzkD+APkAzkDaQNoAygDNQMoA+YDNQPmAw4DLwKAAmkCeQLqA5cCpwKdAr8CwwK/Ap0C7APDAp0C6QAhBBECZwKAAi8CfwJqAmkCgAJ/AmkCfwKFAmoCeQJ6AjMEZwJlAoECfwKAAoECfwKBAv4DAASLAnoCegKLAgUEiAJwAnoCegJwAoUCcAJqAoUCqALNAsoCygLNAt8CuwLwAtIDxwO7AtID0wLYA64C0gPwAtUDYgNkA+QD5ANkAzkD5gMoA2gDPQPLA/cDYAMtA3QDYAP4A0EDQwNfA3QDSAN3A2cDZwJiAmUCZQL+A4EC/gNzAgAEAARzAosCMwR6AgUE9gPPA9UDrQKsAq4CrgLXAwYEBwTdAzYE3QPgAwsENgTdAwsE4APhAw4ECwTgAw4ENASMAscDxwOMAjMAjgBnAi8C8wMvAmkCjgAvAiECawKYAvMDLwLzA74AuQK6AhYEuQIWBBIE1wDaALgC1wC4ArUCEgQVBBQEEgQWBBUEEgQUBLkCtQK4AroCuAIYBLoCugIYBBYEBQHpAvEA8QDpAh4EHwS2AhECEQK2AtAAHwQRAiEEHwQYBLYC6QAeBCEE6QDxAB4EGAQfBCoEIQQqBB8EKgQhBC8ELwQhBB4EHgQlBC8EFgQnBBUEFgQYBCcEGAQqBCcEJwQqBLACrgIpBBUEFQQpBBQEKgQsBLACsAIsBOwD7AMsBMMCwwIsBC8EwwIvBMACwAIvBNYCKgQvBCwE1gIvBCUEJQQeBNYCrgIVBLAC8AKsAtUDvgDzA6ACmAKiAvMD8wOiAqACqwKoApgCmAKoAqIC6gOdApcC6gOfAp0C7wL2AqwC9gL3A6wCPQNUA8sDVAN4A7UD8ALvAqwCmAJqAnAClwKdAqcCqwKXAqcClwKIAnkClwJwAogC8AMzBAUEmgJ5AjMEmgIzBPYDnwKtAuwDzwP2AzMEzwMzBDQErQKwAuwDJwSwAhUEtgIYBLgC0AC2AtoAzwM0BNID0gM0BMcD8AM0BDME7QMFBHQC7QPwAwUEigBiAo4AjgBiAmcCdAIFBIsCDgThAyMAIwDhAzMAEQPHA+EDEQPhA+ADCwQOBI8CEQPgAw0D4APdAw0DGgA2BAsEjwIaAAsEGwAaAI8CBwT7At0D+wINA90DGgA+ADYEBwQXADcENgQXAAcE9QL7AtkD2wPZA/sC2wMGBNkDBwQ3BNsD2wM3BAYEFwAUBDcEEwCQAhQEkAKSAhQEkgJgArICsABgApIC2APTAvUC9QLZA9gD1wPZAwYEKQSuAgYEKQQGBDcEKQQ3BBQEuQIUBJICuQKSArIC","DgAHAC4AsgKSAkQARACSAhMAQQA2BCMAEwA2BEEADgBBACMALgCKAGsALgAHAIoADgCMAgcAKgAuAC0ARwAqAC0AKgAOAC4AIwCMAg4ADgAqAEEAQQBHABMAKgBHAEEARwBEABMAawB3AC4AdwBrAFIAhgBeAGECXgCAACYCgABYAiYCUgBrAGwAdACHAHMAdwB0AHMAdwCEAC4AUgB0AHcAgAB0AFIAUgBmAIAAsgJEAIYAhwB0AIAAhwCAAIYAhgCAAF4AUgIeApIAUgB7AGYAXgAzAmECYQKyAoYAUwL6AOsBUwLkAPoAwAAKAVICUgIKAcYA1wCyAtYA1gCyAmECMwLeAPoA5AAOAU8C8QASAvAATwIOAQABxgAKARQBxgAUAeQAAAEQARMBAAETAfAA8QDwABMBBgELAcAACgELARQBAAEOARABXgHzAeAAFwFDAeAA8wFeATgB8QEMAvwAOAEMAvEBOAFaAQwC+gD8AFUBXgH+ATgB4ABDAV4BQwEXAWIB6wH6AGIB+gBVAXkB+gB5AWIB/AAMAlUBXgFDAYIBZQFVAQwCZQEMAr4ByAFiAXkBcgHGAYIBcgGCAWIB/gGTAQwCDAKTAb4BkwGCAbYBZQHKAXkBeQHKAdIBZQG+AcoBvgGTAbYBggHGAbYBeQHSAcgBxgFyAZwBvgHVAcoBvgHMAdUBtgHGAeAB1QHSAcoBzAG2AeABzAHgAZkBxgGcAeABzAGZAdUB1QGZAeIBmQHgAaIB1QHiAdIB4AGcAaIByAHSAeIBtgHMAb4B5AAUAQ4BnAFyAWIB6wEXAQoC8AH6APEB4ADzAbEA4ACxAHsAXgGTAf4ByQIGAcAAbAB7AFIAUwKWAMYACgJTAusBWgE4Af4BIQKSAKAAkgClAKAAlgBTAmwApQCnAKAApQBsAKcApQAeAmwAbAAeApYAkgAeAqUAwAALAQoB/AD6APABWgH+AQwCYgGCAUMBeQFVAWUBkwFeAYIBIQKgAIoAoACnAGsA8QEmAvMB8wEmAlgC8wFYArEAFwHgAHsAvgBSApIAIQK+AJIAOQJhAjMC1gBhAjkCOQISAtYAQAI8AjkCOQI8AhICPAJAAhICQALwABICQAIAAfAATwJAAuQATwIAAUAC+gBAAjMCwABSAr4AUwLGAOQA6wFiARcBYgHIAZwBxgCWAFIClgAeAlICCgJ7AFMC5ABAAvoAOQIzAkACCgIXAXsAewBsAFMCoABrAIoApwBsAGsAsQBmAHsAsQBYAmYAZgBYAoAAOAHxAfMB8QHeACYC3gAzAiYCJgIzAl4A8AHxAfwA+gDeAPEBlwJrAogCigAHAGQC/gN6An8C6gOIAnoCZAIHAP4DawKXAqgCMwT2A78CogKoAskCvwKsAq4C1wCSArIC1wC6ApICwALiAr8CwACiAskCqAK/At8CHgTpAuYCHgTmAsACyQLfAtwCvwLiAt8CwALmAuIC3wLuAtwC4gLuAt8CuwIOA/YDDgP3A/YDEwMlA/sCuwIqAw4D+wIlAycDuwInAyoDJwMlA2YD1wNBAxMDrAI+A64CPgPXA64C1wM+A0EDJwNmA2gDJQMTA+QDJQPkA2YDKgM9Aw4DDgM9A/cDEwNBA+QDZgOZA3cDZgPkA5kD9wO1A1cDXwNXA6ADdwNoA2YDaANdA+YD5gNdAz0DVwM+A/cDiANoA3cDiANdA2gDVwNfAz4DXwOZA+QDiAOnA10DXQOpAz0DPQOpA7UDmQNfA6ADXQOnA6kDmQO6A4gDVwO4A6ADoAOtA5kDmQOtA7oDoAO4A60DpwO6A8MDqQOnA8MDVwO1A7gDuAN7A60DugOFA8MDwwOFA4YDtQN7A7gDewN8A60DugOtA4UDhQOtA3wD4AMnA7sCJwNoAyoDdwOZA4gDugOnA4gDvwL2A6wC9wM+A6wCKgPmAz0DqQOGA7UDqQPDA4YD+wIHBAYEDgS7AowC6gMzBL8CvgCiAsAA3AIGAckCBwCMAosCPgNfA0EDKgNoA+YDIQJ/AmoCLATAAr8C/gN/AiEC6gN6AjME/gOLAnoCegKIAn8CiAJqAn8CqALfAskCXwPkA0ED/gOKAGQC/gMHAIsCMwR6AosCrgLXAwYEBwTgAzYENgTgAw4EawIhAmoCIQJrAr4AkgK6AhQE1wDWALoCEwHpAvEA8QDpAh4EIQS6AhICEgIeBCEEEgLxAB4EugIhBC8ELwQhBB4EFAS6Ai8ErgIGBBQEwAIsBC8EwAIvBB4ErgIUBCwEvgBrAqICawKoAqIC6gO/ApcC9gP3A6wC9wM9A7UDawJqAogCqAKXAr8ClwKIAuoDjAIzBIsCvwKuAiwE9gMzBIwCLwQsBBQEEgK6AtYA9gOMArsCIQKKAP4DIwAOBIwC4AO7Ag4EIwA2BA4EBwT7AuAD+wInA+ADNgQTAAcEEwP7AgYEEwAUBAcEEwCSAhQEEwMGBNcDBgQHBBQE"]}];var na=[["Polo ray\xE9","Cardigan"],["Chemise de bureau","Robe fleurie"],["Blouson","Ensemble \xE0 pois"],["Pull \xE0 losanges","Jupe pliss\xE9e"],["Denim","Marini\xE8re"],["Chemise \xE0 carreaux","Tailleur"],["Veste de ville","Blouse \xE0 carreaux"],["Surv\xEAtement","Robe ray\xE9e"]],ia=[["Brosse","Raie de c\xF4t\xE9","Boucles","Rideau","Golfes","Banane","Casquette","Coupe courte"],["Chignon","Carr\xE9","Queue basse","Frange","Boucles","Demi-queue","Casquette","Cheveux longs"]],sa=["Baskets","Mocassins","Ville","Sandales","Escarpins"],ct=d=>Math.max(0,Math.min(1,d)),_e=d=>d*d;function ra(d,t=0){let e=d%2,n=(Math.floor(d/2)+t*3)%8,i=Math.imul(t+1,2654435761)>>>0,s=(d+i%20)%20===0,r=[18,26,39,52,61,71,80,33][(n+e*3+t)%8],o=(d*3+t+1)%5,a=(n*3+e+t)%8,A=(5*n+2*e+t)%8,c=(e?[1.64,1.55,1.68,1.6,1.48,1.71,1.58,1.66]:[1.77,1.88,1.74,1.7,1.79,1.65,1.59,1.82])[n];return{f:e,k:n,age:r,build:o,style:a,cut:A,foreign:s,height:c,shoe:(n+e+t)%(e?5:4),specs:(n+e)%3===1,watch:n%2===1,bag:(n+e)%4===2}}function oa(d,t){if(!t)return null;let e=new Uint16Array(Uint8Array.from(atob(t),s=>s.charCodeAt(0)).buffer),n=new Map,i=new jt;for(let s=0;s<e.length;s++){let r=e[s];n.has(r)||n.set(r,n.size),e[s]=n.get(r)}for(let[s,r]of Object.entries(d.attributes)){let o=r.itemSize,a=new r.array.constructor(o*n.size);for(let[A,c]of n)for(let l=0;l<o;l++)a[c*o+l]=r.array[A*o+l];i.setAttribute(s,new Bt(a,o,r.normalized))}return i.setIndex(new Bt(e,1)),i}var aa=[16113571,15854820,9123392,3306089,4549777,11819625,3423060,9929900],bt;function Aa(d,t){if(!bt){let e=document.createElement("canvas"),n=e.getContext("2d",{willReadFrequently:!0});bt=new WeakMap,bt.canvas=e,bt.ctx=n}if(!bt.has(t)){let e=t.image,n=bt.canvas,i=bt.ctx;n.width=e.width,n.height=e.height,i.drawImage(e,0,0);let s=i.getImageData(0,0,e.width,e.height).data,r=d.attributes.uv,o=new Float32Array(r.count*3),a=new H;for(let A=0;A<r.count;A++){let c=Math.min(e.width-1,Math.floor(ct(r.getX(A))*e.width)),l=Math.min(e.height-1,Math.floor(ct(r.getY(A))*e.height)),h=(l*e.width+c)*4;a.setRGB(s[h]/255,s[h+1]/255,s[h+2]/255).convertSRGBToLinear().toArray(o,A*3)}bt.set(t,o),n.width=n.height=1}d.setAttribute("color",new Zt(bt.get(t),3))}function ca(d){let{k:t,f:e,age:n,build:i,style:s,cut:r,height:o,shoe:a}=d,A=window.walk71.make(e),c=[.82,.94,1.02,1.16,1.33][i],l=[.83,.95,1,1.24,1.48][i],h=e?1.585:1.692,u=e?1.72:1.81,f=ct((n-46)/34),p=ki[(t+(e?2:0))%8],m=w=>(p[w]||0)/35,C=new H(aa[(s+e*2)%8]),y=new H(e&&[1,7].includes(s)?C:[3486787,5258294,2508651,6707286][t%4]),I=n>74?13288633:n>64?7697005:n>54?5656137:t%3?2366233:3877155,E=[],x=[],R=[],M=new Set,_=[],O;A.traverse(w=>{w.isMesh&&_.push(w)});function J(w){return R.push([w,w.color.clone()]),w}let V=1-f*.26-Math.abs(i-1)*.044;A.userData.stride74=V,A.userData.lean74=.11*f+.019*(i-2);for(let w of _){let S=w.name,D=S.includes("jacket"),U=S.includes("trousers")||S.includes("skirt"),Y=S==="Fitted_body",L=S.includes("crown"),K=S.includes("chignon");if(S==="Right_eye"&&(O=w),K&&r!==0){w.visible=!1;continue}let P=w.material.clone(),lt=w.material.onBeforeCompile;if(P.onBeforeCompile=lt,P.color.setScalar(1),(L||K||S==="Hairline")&&(P.color.setHex(I),P.vertexColors=!1,P.map=null),Y&&P.color.setHex(d.foreign?12023900:[16774118,15255213,16112062,16772062][t%4]),D||U){P.color.copy(D?C:y),P.vertexColors=!1;let z=D||e&&[1,7].includes(s)?(e?[0,4,3,0,1,0,2,1]:[1,0,0,5,0,2,0,6])[s]:0;P.customProgramCacheKey=()=>"hk74cloth"+z,P.onBeforeCompile=F=>{lt(F),F.vertexShader=`varying vec3 clothPt;
`+F.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
clothPt=position;`),F.fragmentShader=`varying vec3 clothPt;
`+F.fragmentShader.replace("#include <map_fragment>",`
 #ifdef USE_MAP
 vec3 c74=texture2D(map,vMapUv).rgb;
 diffuseColor.rgb*=.60+.41*max(c74.r,max(c74.g,c74.b));
 #endif
 vec2 uv74=vec2(clothPt.x+.43*clothPt.z,clothPt.y);
 vec2 grid74=fract(uv74*22.)-.5;
 float mask74=0.;
 ${["","mask74=step(.78,fract(uv74.y*22.));","mask74=step(.38,max(abs(grid74.x),abs(grid74.y)));","mask74=1.-step(.13,length(grid74));","mask74=1.-step(.14+.055*cos(5.*atan(grid74.y,grid74.x)),length(grid74));","mask74=1.-step(.32,abs(grid74.x)+abs(grid74.y));","mask74=step(.16,abs(clothPt.x))*step(.7,fract(clothPt.y*11.));"][z]}
 diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.9,.77,.58),mask74*.62);`)}}w.material=J(P);let X=w.geometry.clone();M.add(X);let it=X.attributes.position;for(let z=0;z<it.count;z++){let F=it.getX(z),b=it.getY(z),k=it.getZ(z),Mt=b-h,Ot=Math.abs(F);if(Y&&Mt>-.148&&Ot<.12){let Z=Math.exp(-_e((Mt+.038)/.035)),yt=Math.exp(-_e((Mt+.084)/.032)),pt=Math.exp(-_e((Mt+.033)/.021)-_e(F/.017))*ct((k-.054)*30),me=Math.exp(-_e((Mt+.068)/.014))*ct((k-.04)*30);F*=1+.055*m("faceWidth")+.14*m("jawWidth")*yt+.107*(m("cheekVolume")+(.23*i-.48))*Z+.15*m("noseWidth")*pt+.1*m("mouthWidth")*me,b-=yt*(.009*m("chinLength")+.005*f)+.003*m("noseLength")*pt,k+=pt*(.009*m("bridge")+.004*m("noseDepth")+(d.foreign?.011:0))+.006*Z*m("cheekbone")+.003*yt*m("chinDepth")}if(Y&&b<.14){let Z=ct((.14-b)/.05)*(a===3?.35:.75);F+=(Math.sign(F)*(e?.143:.15)-F)*Z*.54,k+=((e?.063:.084)-k)*Z*.37,b+=.016*Z}if(D&&Ot>.175){let Z=ct((Ot-.175)/.05)*ct((1.4-b)/.2);k+=(k+.024)*Z*[-.04,-.16,.12,-.12,.04,-.14,-.1,-.06][s]}if(U&&!e){let Z=ct((.89-b)/.28)*ct((b-.13)/.15);k+=(k-.02)*Z*[-.16,-.23,-.14,-.24,-.06,-.12,-.19,-.1][s]}if(D||U||Y){let Z=ct((b-.12)*3)*ct((h-.133-b)*9);F*=1+Z*(c-1),k=.035+(k-.035)*(1+Z*(l-1)),U&&e&&(b+=ct((.98-b)/.72)*[.04,.17,.01,.23,.1,.2,0,.14][s])}it.setXYZ(z,F,b,k)}let xt=Pi[e][S],ht=P;Y&&P.map&&(ht=J(P.clone()),ht.onBeforeCompile=lt,ht.vertexColors=!0,ht.map=null,Aa(X,P.map));let ft=[X,...(xt||["",""]).map(z=>oa(X,z))];Y&&X.deleteAttribute("color"),ft.filter(Boolean).forEach(z=>M.add(z)),E.push([w,ft,P,ht])}let et=new Map;function T(w,S,D,U,Y,L,K,P,lt=0,X=0,it=2){let xt=w+it;et.has(xt)||et.set(xt,{bone:w,detail:it,pos:[],rgb:[],idx:[],rings:[]});let{pos:ht,rgb:ft,idx:z}=et.get(xt),F=new H(S),b=lt===1?4:8,k=lt===1?[[-1,1],[1,1]]:lt===2?[[-1,.84],[-.72,1],[.28,1],[1,.64]]:[[-1,.02],[-.65,.78],[0,1],[.74,.73],[1,.03]],Mt=ht.length/3;et.get(xt).rings.push([Mt,b,k.length]),k.forEach(([Ot,Z],yt)=>{for(let pt=0;pt<b;pt++){let me=(pt+(lt===1?.5:0))*Math.PI*2/b,Vn=lt===1?1.414*Z:Z,zn=L*Math.cos(me)*Vn,Ji=P*Math.sin(me)*Vn;ht.push(D+zn*Math.cos(X)-Ot*K*Math.sin(X),U+Ot*K*Math.cos(X)+zn*Math.sin(X),Y+Ji);let en=.62+.22*Ot+.15*Math.sin(me);ft.push(F.r*en,F.g*en,F.b*en);let De=Mt+yt*b+pt,Qe=Mt+yt*b+(pt+1)%b;yt&&z.push(De-b,De,Qe,Qe,Qe-b,De-b),pt>0&&pt<b-1&&(yt===0||yt===k.length-1)&&z.push(Mt+yt*b,De,Qe)}})}let nt=(...w)=>T("head",...w),q=(w,S,D,U,Y,L,K=0)=>nt(I,w,h+S,D,U,Y,L,0,K),kt=e?.074:.082;if(r===6)nt(t%2?9973294:2246233,0,h+.083,.038,kt+.025,.059,.117,2),nt(t%2?9973294:2246233,0,h+.049,.125,.091,.008,.075,2);else if(e){if([1,3,4,5,7].includes(r)){let w=[0,.108,0,.08,.079,.102,0,.173][r];for(let S of[-1,1])q(S*kt,.047-w,.008,.029,w+.03,.066,.075*S);q(0,.05-w,-.038,.093,w+.04,.052)}if((r===2||r===5)&&(q(0,.016,-.067,.049,.055,.046),q(.013,-.093,-.096,.041,.133,.042,.12)),(r===3||r===7)&&q(-.01,.047,.078,.076,.028,.029,.09),r===4)for(let w=0;w<9;w++)q(Math.cos(w*.7)*.081,.061+.012*(w%2),.022+.066*Math.sin(w*.7),.032,.035,.036)}else{if((r===1||r===5)&&q(-.009,.083,.088,.092,r===5?.053:.032,.054,.18),r===2)for(let w=0;w<11;w++)q(Math.cos(w*.57)*.067,.075+.011*(w%3),.035+.064*Math.sin(w*.57),.039,.034,.047);if(r===3)for(let w of[-1,1])q(.045*w,.055,.096,.044,.033,.033,-.43*w);if(r===4||r===7)for(let w of[-1,1])q(.081*w,r===4?.03:.005,.02,.017,r===4?.038:.065,.061);r===0&&q(0,.077,.038,.091,.036,.098)}if(d.specs){let w=e?.107:.13;for(let S of[-1,1]){for(let D=0;D<8;D++){let U=Math.PI*D/4;nt(2432537,S*.034+.028*Math.cos(U),h+.019*Math.sin(U),w,.011,.0019,.002,1,U+Math.PI/2,1)}nt(3419171,S*.064,h,.066,.002,.002,w-.067,1,0,1)}nt(3352864,0,h,w,.009,.002,.002,1,0,1)}if(d.watch&&T("hand_l",12098401,(e?.226:.275)*c,e?.94:.9,-.004,.047,.014,.048,2,0,1),d.bag){let w=-(e?.233:.279)*c,S=e?.88:.85;T("hand_r",6632732,w,S-.26,0,.06,.12,.16,2);for(let D of[-1,1])T("hand_r",4531476,w,S-.12,.058*D,.012,.1,.014,1)}if([1,5,6].includes(s))for(let w of[-1,1])T("spine_04",s===6?15259324:16116950,w*.055*c,e?1.331:1.424,.155*l,.026,.072,.011,1,-w*.55);!e&&s===6&&T("spine_04",7743528,0,1.318,.19*l,.021,.132,.012,1);for(let w of[-1,1]){let S="foot_"+(w>0?"l":"r"),D=(e?.144:.15)*w,U=e?.063:.084,Y=e?.117:.134,L=[15524557,6962473,1644569,10048566,8660285][a];if(T(S,a===0?7567224:1840918,D,.014,U,.064,.013,Y,2),a===3)for(let K of[-.044,.057])T(S,L,D,.046,U+K,.067,.033,.023,2);else{if(T(S,L,D,.055,U,.063,.041,Y,2),T(S,L,D-w*.017,.097,-.003,.056,.041,.068,2),a===0||a===2)for(let K=0;K<3;K++)T(S,a?5656132:15526625,D,.104,U+K*.014-.018,.037,.003,.003,1,0,0);a===4&&T(S,L,D,.044,-.042,.036,.042,.034,1)}}A.updateMatrixWorld(!0);for(let{bone:w,detail:S,pos:D,rgb:U,idx:Y}of et.values()){let L=new jt;L.setAttribute("position",new Zt(D,3)),L.setAttribute("color",new Zt(U,3)),L.setIndex(Y),M.add(L);let K=new jt;K.setAttribute("position",L.attributes.position),K.setAttribute("color",L.attributes.color);let P=[];for(let[X,it,xt]of et.get(w+S).rings){xt===5&&(X+=it,xt=3);let ht=it===8?2:1;for(let ft=0;ft<it;ft+=ht){let z=(ft+ht)%it,F=X+ft,b=X+z,k=(xt-1)*it;P.push(F,F+k,b,b,F+k,b+k),ft>0&&ft<it-ht&&P.push(X,F,b,X+k,b+k,F+k)}}K.setIndex(P),M.add(K);let lt=new $e(L,J(new Se({vertexColors:!0,side:Ti})));A.getObjectByName(w).attach(lt),x.push([lt,S,L,K])}A.scale.setScalar(o/u);let Pt=-1,Jt=-1;function Nt(w,S){if(Pt!==w){for(let[D,U,Y,L]of E)D.material=w?L:Y,D.visible=!!U[w],D.visible&&(D.geometry=U[w]);for(let[D,U,Y,L]of x)D.visible=w<=U,D.geometry=w===2?L:Y;Pt=w}if(Jt!==S){for(let[D,U]of R)D.color.copy(U).multiplyScalar(S);Jt=S}}A.dispose74=()=>{M.forEach(w=>w.dispose()),R.forEach(([w])=>w.dispose()),A.traverse(w=>w.skeleton?.dispose())};let ee=A.step;return A.step=(w,S,D)=>{let U=D<5?0:D<12?1:2;Nt(U,S),ee(w,S)},A.userData.profile74=d,Nt(0,1),A}window.hk74={profile:ra,create:ca,hair:ia,outfits:na,shoes:sa};})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
